#!/data/data/com.termux/files/usr/bin/bash
VER=${1:-"1.0.1"}
python3 - << PY
import os, json, hashlib

base = "/data/data/com.termux/files/home/omni_aab"
backend = os.path.join(base, "backend")
assets = os.path.join(base, "web")
repo_raw = "https://githubusercontent.com"

targets = [
    ("nawa_master_library.json", os.path.join(backend, "nawa_master_library.json"), "backend", f"{repo_raw}/backend/nawa_master_library.json"),
    ("smart_server.py", os.path.join(backend, "smart_server.py"), "backend", f"{repo_raw}/backend/smart_server.py"),
    ("jutsu32_universal.py", os.path.join(backend, "jutsu32_universal.py"), "backend", f"{repo_raw}/backend/jutsu32_universal.py"),
    ("index.html", os.path.join(assets, "index.html"), "assets", f"{repo_raw}/web/index.html"),
    ("voice_call_mentor.js", os.path.join(assets, "voice_call_mentor.js"), "assets", f"{repo_raw}/web/voice_call_mentor.js")
]

files_list = []
for name, path, zone, url in targets:
    if os.path.exists(path):
        h = hashlib.blake2b(digest_size=16)
        with open(path, "rb") as f:
            for chunk in iter(lambda: f.read(4096), b""):
                h.update(chunk)
        files_list.append({
            "name": name,
            "zone": zone,
            "url": url,
            "blake2b": h.hexdigest()
        })

manifest = {
    "version": "$VER",
    "core": "JUTSU32-OTA-GUARD",
    "files": files_list
}

out_path = os.path.join(base, "ota_manifest.json")
with open(out_path, "w", encoding="utf-8") as f:
    json.dump(manifest, f, ensure_ascii=False, indent=2)

print(f"=== GENERATED ota_manifest.json (v$VER) WITH {len(files_list)} SIGNED FILES ===")
PY
