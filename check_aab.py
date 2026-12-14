import urllib.request, json, subprocess, time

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

opener = urllib.request.build_opener(NoAuthRedirect)
token = get_git_token()
headers = {"User-Agent": "Jutsu32-Builder", "Accept": "application/vnd.github+json"}
if token:
    headers["Authorization"] = f"Bearer {token}"

url = "https://github.com"
data = json.loads(opener.open(urllib.request.Request(url, headers=headers)).read().decode())
run = data["workflow_runs"][0]
print(f"WORKFLOW: {run['name']} | STATUS: {run['status']} | RESULT: {run['conclusion']}")

if run["conclusion"] == "failure":
    jobs = json.loads(opener.open(urllib.request.Request(run["jobs_url"], headers=headers)).read().decode())
    for job in jobs["jobs"]:
        for step in job["steps"]:
            if step["conclusion"] == "failure":
                print("FAILED_STEP:", step["name"])
                log_url = f"https://github.com{job['id']}/logs"
                logs = opener.open(urllib.request.Request(log_url, headers=headers)).read().decode(errors="ignore").splitlines()
                print("--- LAST 25 LINES OF LOG ---")
                for line in logs[-25:]:
                    print(" ", line)
                break
