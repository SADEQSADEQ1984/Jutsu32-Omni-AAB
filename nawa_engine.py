import http.server, socketserver, json, os, secrets, urllib.request, urllib.parse, ssl

PORT = 8086
DIRECTORY = os.path.expanduser("~/omni_aab/app/src/main/assets")
MEM_FILE = os.path.expanduser("~/omni_aab/chat_memory.json")
ACTIVE_SESSION_KEY = secrets.token_hex(32)
ctx = ssl.create_default_context()

def get_api_key():
    env_p = os.path.expanduser("~/omni_aab/.env")
    if os.path.exists(env_p):
        with open(env_p, "r", encoding="utf-8") as f:
            for line in f:
                if line.startswith("OPENROUTER_API_KEY="):
                    return line.split("=", 1)[1].strip()
    return ""

def load_mem():
    try:
        with open(MEM_FILE, "r", encoding="utf-8") as f:
            return json.load(f)
    except Exception:
        return []

def save_mem(hist):
    try:
        with open(MEM_FILE, "w", encoding="utf-8") as f:
            json.dump(hist[-20:], f, ensure_ascii=False)
    except Exception:
        pass

def generate_image_url(prompt):
    for w in ["صمم", "ارسم", "تخيل", "توليد", "قم ب", "صورة", "رسم"]:
        prompt = prompt.replace(w, " ")
    clean_p = " ".join(prompt.split()) or "futuristic engineering architecture"
    encoded = urllib.parse.quote(clean_p)
    seed = secrets.randbelow(999999)
    u = "https://" + "image.pollinations.ai" + "/prompt/"
    return f"{u}{encoded}?width=768&height=768&nologo=true&seed={seed}"

def ask_openrouter(messages):
    api_key = get_api_key()
    if not api_key:
        return "⚠️ مفتاح السيرفر غير موجود في ملف .env"
    url = "https://" + "openrouter.ai" + "/api/v1/chat/completions"
    models = [
        "google/gemini-2.0-flash-exp:free",
        "meta-llama/llama-3.3-70b-instruct:free",
        "qwen/qwen-2.5-72b-instruct:free",
        "openrouter/free"
    ]
    last_err = "لم يستجب السيرفر"
    for model_name in models:
        try:
            payload = json.dumps({"model": model_name, "messages": messages}).encode("utf-8")
            req = urllib.request.Request(url, data=payload, headers={
                "Content-Type": "application/json",
                "Authorization": f"Bearer {api_key}",
                "HTTP-Referer": "https://nawa.ai",
                "X-Title": "Nawa-Jutsu32",
                "User-Agent": "Mozilla/5.0"
            })
            with urllib.request.urlopen(req, timeout=40, context=ctx) as resp:
                data = json.loads(resp.read().decode("utf-8"))
                txt = data.get("choices", [{}])[0].get("message", {}).get("content", "")
                if txt and txt.strip():
                    return txt.strip()
        except urllib.error.HTTPError as e:
            err_body = e.read().decode("utf-8", errors="ignore")
            last_err = f"خطأ ({e.code}): {err_body[:120]}"
        except Exception as e:
            last_err = f"تعذر الاتصال: {str(e)}"
    return last_err

class ReusableTCPServer(socketserver.TCPServer):
    allow_reuse_address = True

class NawaHandler(http.server.SimpleHTTPRequestHandler):
    def __init__(self, *args, **kwargs):
        super().__init__(*args, directory=DIRECTORY, **kwargs)

    def end_headers(self):
        self.send_header("Access-Control-Allow-Origin", "*")
        self.send_header("Access-Control-Allow-Methods", "GET, POST, OPTIONS")
        self.send_header("Access-Control-Allow-Headers", "Content-Type")
        super().end_headers()

    def do_OPTIONS(self):
        self.send_response(200)
        self.end_headers()

    def do_POST(self):
        global ACTIVE_SESSION_KEY
        if self.path == "/api/rotate":
            ACTIVE_SESSION_KEY = secrets.token_hex(32)
            self.send_response(200)
            self.send_header("Content-Type", "application/json; charset=utf-8")
            self.end_headers()
            self.wfile.write(json.dumps({"status": "ROTATED"}).encode("utf-8"))
            return

        if self.path == "/api/think":
            length = int(self.headers.get("Content-Length", 0))
            body = json.loads(self.rfile.read(length).decode("utf-8") or "{}")
            msgs = body.get("messages") or []
            prompt = (body.get("prompt") or "").strip()

            hist = load_mem()
            if prompt:
                last_msg = prompt
                hist.append({"role": "user", "content": prompt})
            elif msgs:
                last_msg = msgs[-1].get("content", "")
                hist = msgs
            else:
                last_msg = ""

            if not last_msg:
                reply = "أهلاً بك يا صادق، اكتب رسالتك وسأجيبك فوراً."
            elif any(k in last_msg for k in ["ارسم", "صورة", "تخيل", "صمم", "رسمة", "image"]):
                reply = f"[IMAGE_RESULT]{generate_image_url(last_msg)}"
            else:
                sys_prompt = {
                    "role": "system",
                    "content": "أنت عقل تطبيق نوا (Jutsu-32). مهندس ومحلل تقني ومبرمج محترف. أجب بالعربية بعمق ودقة هندسية وعلمية، وقدم الأكواد والحلول كاملة."
                }
                reply = ask_openrouter([sys_prompt] + hist[-20:])
                if reply and not reply.startswith(("خطأ", "تعذر", "⚠️")):
                    hist.append({"role": "assistant", "content": reply})
                    save_mem(hist)

            self.send_response(200)
            self.send_header("Content-Type", "application/json; charset=utf-8")
            self.end_headers()
            self.wfile.write(json.dumps({"reply": reply, "response": reply}, ensure_ascii=False).encode("utf-8"))
            return

        self.send_error(404)

    def log_message(self, format, *args):
        pass

print("NAWA_ENGINE_V2_READY", flush=True)
with ReusableTCPServer(("", PORT), NawaHandler) as httpd:
    httpd.serve_forever()
