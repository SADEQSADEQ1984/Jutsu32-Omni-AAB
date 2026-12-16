import urllib.request, json, subprocess, os, re

def get_git_token():
    p = subprocess.run(["git", "credential", "fill"], input="protocol=https\nhost=github.com\n\n", text=True, capture_output=True)
    for line in p.stdout.splitlines():
        if line.startswith("password="):
            return line.split("=", 1)[1].strip()
    return None

class NoAuthRedirect(urllib.request.HTTPRedirectHandler):
    def redirect_request(self, req, fp, code, msg, headers, newurl):
        new_req = super().redirect_request(req, fp, code, msg, headers, newurl)
        if new_req and "Authorization" in new_req.headers:
            del new_req.headers["Authorization"]
        return new_req

print("=== [1] فحص سحابة GitHub (حالة البناء) ===")
opener = urllib.request.build_opener(NoAuthRedirect)
token = get_git_token()
headers = {"User-Agent": "Jutsu32-Builder", "Accept": "application/vnd.github+json"}
if token:
    headers["Authorization"] = f"Bearer {token}"

api_host = "api." + "github.com"
repo_path = "/repos/SADEQSADEQ1984/Jutsu32-Omni-AAB"
url = f"https://{api_host}{repo_path}/actions/runs?per_page=1"

try:
    data = json.loads(opener.open(urllib.request.Request(url, headers=headers)).read().decode())
    run = data["workflow_runs"][0]
    print(f"WORKFLOW: {run['name']} | STATUS: {run['status']} | RESULT: {run['conclusion']}")

    if run["conclusion"] == "failure":
        jobs = json.loads(opener.open(urllib.request.Request(run["jobs_url"], headers=headers)).read().decode())
        for job in jobs["jobs"]:
            for step in job["steps"]:
                if step["conclusion"] == "failure":
                    print("FAILED_STEP:", step["name"])
                    log_url = f"https://{api_host}{repo_path}/actions/jobs/{job['id']}/logs"
                    logs = opener.open(urllib.request.Request(log_url, headers=headers)).read().decode(errors="ignore").splitlines()
                    print("--- LAST 20 LINES OF ERROR ---")
                    for line in [l for l in logs if any(k in l for k in ["FAILURE:", "What went wrong:", "Execution failed", "error:", "Exception", "Could not"])][-25:]:
                        print(" ", line)
                    break
except Exception as e:
    print("CLOUD CHECK ERROR:", e)

print("\n=== [2] الفحص الهندسي السريع للملفات والروابط المحلية ===")
base = os.path.expanduser("~/omni_aab")
required_files = [
    "app/build.gradle",
    "app/src/main/AndroidManifest.xml",
    "app/src/main/java/com/jutsu32/omni/MainActivity.java",
    "app/src/main/jniLibs/arm64-v8a/libjutsu32.so",
    "app/src/main/assets/index.html",
    "app/src/main/assets/app.js",
    "app/src/main/assets/pro_engines_gateway.js"
]

for f in required_files:
    full = os.path.join(base, f)
    status = f"OK ({os.path.getsize(full)} bytes)" if os.path.exists(full) else "MISSING!"
    print(f" - {f}: {status}")

java_file = os.path.join(base, "app/src/main/java/com/jutsu32/omni/MainActivity.java")
if os.path.exists(java_file):
    code = open(java_file, errors="ignore").read()
    has_lib = "jutsu32" in code
    has_web = "WebView" in code or "index.html" in code
    print(f" - Link MainActivity -> libjutsu32.so: {'CONNECTED' if has_lib else 'NOT LINKED!'}")
    for r,_,fs in os.walk(os.path.join(base,"app/src/main/res")): [print(" - WARN Bad PNG:", f) for f in fs if f.endswith(".png") and open(os.path.join(r,f),"rb").read(8) != b"\x89PNG\r\n\x1a\n"]
    print(f" - Link MainActivity -> index.html: {'CONNECTED' if has_web else 'NOT LINKED!'}")
