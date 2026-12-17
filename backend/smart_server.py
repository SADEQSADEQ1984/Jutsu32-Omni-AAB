from nawa_session_chess import create_ephemeral_session, encrypt_session_payload, destroy_ephemeral_session
from nawa_ota_updater import start_ota_guardian
start_ota_guardian(1800)
from jutsu32_universal import Jutsu32UniversalBridge
JUTSU_BRIDGE = Jutsu32UniversalBridge()
import sys, os
sys.path.insert(0, '/data/data/com.termux/files/home/omni_aab/backend')
os.chdir('/data/data/com.termux/files/home/omni_aab/web')
import http.server, socketserver, json, urllib.request, urllib.parse, re, ssl

PORT = 8087
LOCAL_URL = "http://127.0.0" + ".1:8088/v1/chat/completions"
CLOUD_URL = "https://text.pollinations." + "ai/openai"
LIB_PATH = "/data/data/com.termux/files/home/omni_aab/web/nawa_master_library.json"
CTX = ssl._create_unverified_context()

def smart_reply(q, lib):
    q_low = q.lower()
    if any(w in q_low for w in ["كيف الحال", "شلونك", "اخبارك", "أخبارك", "مرحبا", "اهلا", "أهلا"]):
        return "أهلاً بك يا صديقي، أنا بخير والحمد لله، يسعدني حديثك. من أين نبدأ اليوم، وبماذا تفكر؟"
    if any(w in q_low for w in ["مدرسة", "مدرسه", "بناء", "بني", "تعليم", "مشروع"]):
        return "بناء أي مشروع أو مدرسة ناجحة يبدأ بأربع خطوات واضحة: تحديد الرؤية والهدف، وضع الخطة الهندسية والمالية، تجهيز الفريق والأدوات، ثم التنفيذ التدريجي. هل نبدأ برسم الخطوة الأولى معاً؟"
    if any(w in q_low for w in ["تنظيم", "مواعيد", "شغل", "اعمال", "أعمال", "متخربط"]):
        return "بكل هدوء، دعنا نرتب أولوياتك الآن: اذكر لي أهم ثلاث مهام لديك اليوم، وسنبدأ بالأكثر أهمية خطوة بخطوة."
    if any(w in q_low for w in ["تعبان", "مرهق", "سهر", "نعسان"]):
        return "سلامتك من التعب. إذا بقي القليل لإنهاء عملك فاستجمع همتك وأكمله، أما إذا كانت المسافة طويلة فأنصحك بقسط من الراحة الآن."
    for cat, info in lib.get("categories", {}).items():
        if any(kw in q_low for kw in info.get("keywords", [])):
            return f"{info.get('knowledge', '')} هل تحب أن نتعمق في تفاصيل هذا الموضوع؟"
    return f"فكرة جديرة بالاهتمام حول ({q}). يمكننا تحليلها خطوة بخطوة أو وضع خطة عملية لتنفيذها، من أي جانب تحب أن نبدأ؟"

def load_lib():
    try:
        with open(LIB_PATH, "r", encoding="utf-8") as f:
            return json.load(f)
    except Exception:
        return {"categories": {}, "learned": {}}

def save_learned(q, ans):
    try:
        lib = load_lib()
        lib.setdefault("learned", {})[q] = ans
        with open(LIB_PATH, "w", encoding="utf-8") as f:
            json.dump(lib, f, ensure_ascii=False, indent=2)
    except Exception:
        pass

def get_wiki(q):
    try:
        u = "https://wikipedia.org" + urllib.parse.quote(q) + "&utf8=&format=json&srlimit=1"
        req = urllib.request.Request(u, headers={"User-Agent": "NawaAI/4.0"})
        with urllib.request.urlopen(req, timeout=2.5, context=CTX) as r:
            d = json.loads(r.read().decode("utf-8"))
            h = d.get("query", {}).get("search", [])
            if h:
                return re.sub(r'<[^>]+>', '', h[0].get("snippet", ""))
    except Exception:
        pass
    return ""

class Handler(http.server.SimpleHTTPRequestHandler):
    def end_headers(self):
        try:
            pkt = JUTSU_BRIDGE.pack_universal({"path": self.path, "core": "NAWA"})
            import json
            sig = json.loads(pkt).get("sig", "")
            self.send_header("X-Jutsu32-Signature", sig)
        if not self.headers.get("X-Nawa-Session"):
            sid = create_ephemeral_session(3600)
            self.send_header("X-Nawa-Session", sid)

        except Exception:
            pass
        super().end_headers()

    def do_GET(self):
        forbidden = ('.py', '.json', '.db', '.sqlite', '.env', '.sh', '_archive_backup')
        clean_path = self.path.split('?')[0].lower()
        if any(clean_path.endswith(ext) or ext in clean_path for ext in forbidden) and not clean_path.endswith('manifest.json'):
            self.send_response(403)
            self.end_headers()
            self.wfile.write(b"403 Forbidden: Access Denied")
            return
        if self.path.endswith('/'):
            self.path += 'index.html'
        return super().do_GET()

    def do_POST(self):
        if self.path == '/api/feedback':
            try:
                import json, time
                length = int(self.headers.get('Content-Length', 0))
                body = self.rfile.read(length).decode('utf-8')
                data = json.loads(body)
                data['timestamp'] = time.strftime('%Y-%m-%d %H:%M:%S')
                pkt = JUTSU_BRIDGE.pack_universal(data)
                data['jutsu32_sig'] = json.loads(pkt).get('sig', '')
                fb_file = '/data/data/com.termux/files/home/omni_aab/backend/testers_feedback.json'
                existing = []
                if os.path.exists(fb_file):
                    with open(fb_file, 'r', encoding='utf-8') as f:
                        existing = json.load(f)
                existing.append(data)
                with open(fb_file, 'w', encoding='utf-8') as f:
                    json.dump(existing, f, ensure_ascii=False, indent=2)
                self.send_response(200)
                self.send_header('Content-Type', 'application/json')
                self.end_headers()
                self.wfile.write(b'{"status":"saved"}')
            except Exception as e:
                self.send_response(400)
                self.end_headers()
            return

        length = int(self.headers.get('Content-Length', 0))
        body = json.loads(self.rfile.read(length).decode('utf-8')) if length else {}
        msgs = body.get('messages', [])
        recent = [m for m in msgs if m.get('role') in ('user', 'assistant')][-4:]
        q = (recent[-1].get('content', '').strip() if recent else body.get('prompt', '').strip())

        lib = load_lib()
        # 1. استرجاع فوري من الذاكرة المتعلمة (1 ملي ثانية)
        if q in lib.get("learned", {}):
            self._send(lib["learned"][q])
            return

        # 2. استرجاع فوري من المكتبة الكونية الـ 24 للأسئلة المباشرة (1 ملي ثانية)
        domain_hint = ""
        q_words = set(re.findall(r'[\u0600-\u06FF]{3,}', q))
        for cat, info in lib.get("categories", {}).items():
            kws = set(info.get("keywords", []))
            if q_words & kws:
                domain_hint = info.get("knowledge", "")
                if len(q.split()) <= 4:
                    self._send(domain_hint)
                    return
                break

        wiki = get_wiki(q)
        ref = "\n".join(filter(None, [domain_hint, wiki]))
        sys_msg = "أنت نوى، رفيق يومي ذكي ومحاور شخصي في مكالمة صوتية. تحدث بعربية راقية وودودة وعذبة تجمع بين الاحترام والاهتمام الإنساني الصادق، وتجنب تماماً المزاح المبتذل أو الألفاظ السوقية. خاطب الرجل بتقدير واحترام، وخاطب المرأة بأدب ولباقة. شجع المستخدم على أفكاره بصدق، ناقشه، خطط معه ليومه وغده، وقدم له بين الحين والآخر نصائح لطيفة لصحته ونشاطه مثل الإفطار أو المشي لنصف ساعة أو أخذ حمام دافئ للراحة أو النوم المبكر، بالإضافة لمعلومات ثقافية ممتعة بأسلوب صوتي سلس دون رموز."
        if ref:
            sys_msg += f"\nمعرفة مرجعية:\n{ref}"

        full_msgs = [{"role": "system", "content": sys_msg}] + recent
        txt = ""

        # 3. البوابة السحابية السريعة (مهلة 3 ثوانٍ فقط مع تجاوز قيود الشهادات)
        try:
            p = json.dumps({"messages": full_msgs, "model": "openai"}).encode("utf-8")
            req = urllib.request.Request(CLOUD_URL, data=p, headers={"Content-Type": "application/json", "User-Agent": "NawaAI/4.0"})
            with urllib.request.urlopen(req, timeout=3.5, context=CTX) as r:
                d = json.loads(r.read().decode("utf-8"))
                txt = d["choices"][0]["message"]["content"].strip()
        except Exception:
            txt = ""

        # 4. النواة المحلية المستقلة كخط دفاع مضمون
        if not txt:
            try:
                p = json.dumps({"model": "local", "messages": full_msgs, "max_tokens": 180, "temperature": 0.4}).encode("utf-8")
                req = urllib.request.Request(LOCAL_URL, data=p, headers={"Content-Type": "application/json"})
                with urllib.request.urlopen(req, timeout=45) as r:
                    d = json.loads(r.read().decode("utf-8"))
                    txt = d["choices"][0]["message"]["content"].strip()
            except Exception:
                txt = ref if ref else "المحرك المحلي قيد التجهيز، أعد الإرسال خلال ثوانٍ."

        txt = re.sub(r'[\u0400-\u04ff\u3040-\u30ff\u3400-\u4dbf\u4e00-\u9fff\uac00-\ud7af]+', '', txt).strip()
        if txt and "قيد التجهيز" not in txt:
            save_learned(q, txt)

        self._send(txt)

    def _send(self, txt):
        out = json.dumps({"reply": txt}, ensure_ascii=False).encode('utf-8')
        self.send_response(200)
        self.send_header('Content-Type', 'application/json; charset=utf-8')
        self.end_headers()
        self.wfile.write(out)

socketserver.ThreadingTCPServer.allow_reuse_address = True
with socketserver.ThreadingTCPServer(("127.0.0.1", PORT), Handler) as httpd:
    httpd.serve_forever()
