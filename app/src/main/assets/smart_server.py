import http.server, socketserver, json, urllib.request, os, glob, math, re
from urllib.parse import unquote

LIB_BASE = os.path.expanduser("~/omni_aab/libraries")
ASSETS_DIR = os.path.expanduser("~/omni_aab/app/src/main/assets")
MEDIA_WEB_DIR = os.path.join(ASSETS_DIR, "uploaded_media")
os.makedirs(MEDIA_WEB_DIR, exist_ok=True)

def search_libraries(query):
    results = []
    words = [w for w in re.findall(r'\w+', query.lower()) if len(w) > 2]
    if not words:
        return ""
    for lib_type in ["private", "public", "random"]:
        folder = os.path.join(LIB_BASE, lib_type)
        for filepath in glob.glob(os.path.join(folder, "*")):
            if filepath.lower().endswith(('.txt', '.py', '.md', '.json', '.csv', '.js', '.html')):
                try:
                    with open(filepath, "r", encoding="utf-8", errors="ignore") as f:
                        content = f.read()
                        if any(w in content.lower() for w in words):
                            results.append(f"[{lib_type.upper()} - {os.path.basename(filepath)}]: {content[:400]}")
                except Exception:
                    pass
    return "\n".join(results[:3])

def try_math_sim(query):
    clean = re.sub(r'[^0-9+\-*/().^ ]', '', query).strip()
    if len(clean) >= 3 and any(op in clean for op in ['+', '-', '*', '/', '^']):
        try:
            expr = clean.replace('^', '**')
            res = eval(expr, {"__builtins__": None}, {"math": math})
            return f"نتيجة المحاكاة الحسابية الدقيقة ({clean}) = {res}"
        except Exception:
            pass
    return ""

class SmartHandler(http.server.SimpleHTTPRequestHandler):
    def do_POST(self):
        length = int(self.headers.get("Content-Length", 0))

        if self.path == "/api/upload_raw":
            raw_bytes = self.rfile.read(length)
            lib_type = self.headers.get("X-Lib-Type", "private")
            filename = os.path.basename(unquote(self.headers.get("X-File-Name", "video.mp4")))
            if lib_type not in ["public", "private", "random"]:
                lib_type = "private"

            target_dir = os.path.join(LIB_BASE, lib_type)
            with open(os.path.join(target_dir, filename), "wb") as f:
                f.write(raw_bytes)
            with open(os.path.join(MEDIA_WEB_DIR, filename), "wb") as f:
                f.write(raw_bytes)

            self.send_response(200)
            self.send_header("Content-Type", "application/json; charset=utf-8")
            self.end_headers()
            self.wfile.write(json.dumps({"status": "saved", "library": lib_type, "file": filename, "url": f"uploaded_media/{filename}"}).encode("utf-8"))
            return

        raw_data = self.rfile.read(length).decode("utf-8", errors="ignore")
        if self.path == "/api/smart_chat":
            body = json.loads(raw_data)
            msgs = body.get("messages", [])
            user_q = msgs[-1].get("content", "") if msgs else ""

            lib_context = search_libraries(user_q)
            math_res = try_math_sim(user_q)

            sys_prompt = "أنت نظام نوا AI الذكي للتحليل العلمي والهندسي. أجب بدقة واختصار وسرعة."
            if lib_context:
                sys_prompt += f"\nاستعن بهذه البيانات من مكتبات النظام:\n{lib_context}"
            if math_res:
                sys_prompt += f"\nمعلومة حسابية مؤكدة: {math_res}"

            final_msgs = [{"role": "system", "content": sys_prompt}] + msgs[-4:]
            reply = ""
            try:
                payload = json.dumps({
                    "messages": final_msgs,
                    "temperature": 0.5,
                    "max_tokens": 350,
                    "repeat_penalty": 1.12
                }).encode("utf-8")
                req = urllib.request.Request("http://localhost:8088/v1/chat/completions", data=payload, headers={"Content-Type": "application/json"})
                with urllib.request.urlopen(req, timeout=45) as r:
                    res = json.loads(r.read().decode("utf-8"))
                    reply = res.get("choices", [{}])[0].get("message", {}).get("content", "").strip()
            except Exception:
                reply = math_res if math_res else ""

            try:
                self.send_response(200)
                self.send_header("Content-Type", "application/json; charset=utf-8")
                self.end_headers()
                self.wfile.write(json.dumps({"reply": reply}, ensure_ascii=False).encode("utf-8"))
            except BrokenPipeError:
                pass
        else:
            self.send_error(404)

    def log_message(self, format, *args):
        pass

socketserver.TCPServer.allow_reuse_address = True
with socketserver.ThreadingTCPServer(("", 8087), SmartHandler) as httpd:
    httpd.serve_forever()
