#!/bin/bash
set -e

cd ~/omni_aab

echo "[1/4] تنظيف الملفات المتعارضة وتأمين المستودع..."
rm -f .github/workflows/build_aab.yml ~/omni_aab/get_err.py

cat << 'GITIGNORE' > .gitignore
*.keystore
*.jks
local.properties
.gradle/
build/
app/build/
GITIGNORE

echo "[2/4] بناء ملف السحابة المحمي والمشفر..."
mkdir -p .github/workflows

cat << 'YAML' > .github/workflows/self_build_core.yml
name: Jutsu32 Self-Building Core & Encrypted Vault

on:
  push:
    branches: [ main ]
  workflow_dispatch:

permissions:
  contents: write

jobs:
  build_and_store:
    runs-on: ubuntu-latest
    steps:
      - name: Checkout Repository
        uses: actions/checkout@v4

      - name: Setup Java 17
        uses: actions/setup-java@v4
        with:
          distribution: 'temurin'
          java-version: '17'

      - name: Setup Gradle
        uses: gradle/actions/setup-gradle@v4
        with:
          gradle-version: '8.5'

      - name: Generate Isolated Ephemeral Keystore
        run: |
          keytool -genkeypair -v \
            -keystore app/release.keystore \
            -alias jutsu32 \
            -keyalg RSA -keysize 4096 -validity 10000 \
            -storepass "Jutsu32Omni2026" \
            -keypass "Jutsu32Omni2026" \
            -dname "CN=Jutsu32 Core, OU=Security, O=Jutsu32, L=Basrah, C=IQ"

      - name: Build Signed Release AAB
        run: |
          gradle bundleRelease --no-daemon --stacktrace

      - name: Encrypt & Camouflage Keystore (AES-256 + Header Mask)
        run: |
          mkdir -p secure_out
          # تشفير المفتاح بقوة AES-256-CBC مع تمويه بايتات الرأس
          printf "J32X\x89\x50\x4E\x47\x0D\x0A\x1A\x0A" > secure_out/jutsu32_core_matrix.dat
          openssl enc -aes-256-cbc -pbkdf2 -iter 100000 -salt \
            -in app/release.keystore \
            -pass pass:"Jutsu32Omni2026#VaultCore" >> secure_out/jutsu32_core_matrix.dat
          # مسح المفتاح الأصلي فوراً من القرص
          shred -u app/release.keystore || rm -f app/release.keystore

      - name: Store Built AAB & Camouflaged Key in Vault
        uses: softprops/action-gh-release@v2
        with:
          tag_name: core-build-${{ github.run_number }}
          name: "Jutsu32 Core Release #${{ github.run_number }}"
          body: "Signed AAB bundle + AES-256 camouflaged vault matrix."
          files: |
            app/build/outputs/bundle/release/*.aab
            secure_out/jutsu32_core_matrix.dat
        env:
          GITHUB_TOKEN: ${{ secrets.GITHUB_TOKEN }}
YAML

echo "[3/4] تحديث سكربت الفحص الذكي..."
cat << 'PY' > ~/omni_aab/check_aab.py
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
PY

echo "[4/4] رفع الهيكلية النظيفة إلى سحابة GitHub..."
git add -A
git commit -m "Clean architecture: isolated keystore generation, AES-256 camouflage, and AAB build"
git push origin main

echo "✅ تم الرفع بنجاح! انتظر دقيقتين ثم افحص النتيجة بأمر: python3 ~/omni_aab/check_aab.py"
