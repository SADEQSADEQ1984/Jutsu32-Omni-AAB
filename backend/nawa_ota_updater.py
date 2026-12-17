import os
import json
import time
import shutil
import hashlib
import threading
import urllib.request
from jutsu32_universal import Jutsu32UniversalBridge

BACKEND_DIR = "/data/data/com.termux/files/home/omni_aab/backend"
ASSETS_DIR = "/data/data/com.termux/files/home/omni_aab/web"
STAGING_DIR = os.path.join(BACKEND_DIR, "_staging")
INTEGRITY_DB = os.path.join(BACKEND_DIR, "core_integrity.json")

# GitHub Raw Manifest URL (Update repo path when pushing releases)
REMOTE_MANIFEST_URL = "https://githubusercontent.com"
LOCAL_VERSION_FILE = os.path.join(BACKEND_DIR, "local_version.json")

bridge = Jutsu32UniversalBridge()

def compute_blake2b(filepath):
    h = hashlib.blake2b(digest_size=16)
    with open(filepath, "rb") as f:
        for chunk in iter(lambda: f.read(4096), b""):
            h.update(chunk)
    return h.hexdigest()

def verify_core_self_integrity():
    protected_files = [
        os.path.join(BACKEND_DIR, "smart_server.py"),
        os.path.join(BACKEND_DIR, "nawa_cyber_vault.py"),
        os.path.join(BACKEND_DIR, "jutsu32_universal.py"),
    ]
    current_hashes = {}
    for fp in protected_files:
        if os.path.exists(fp):
            current_hashes[os.path.basename(fp)] = compute_blake2b(fp)

    if not os.path.exists(INTEGRITY_DB):
        with open(INTEGRITY_DB, "w", encoding="utf-8") as f:
            json.dump(current_hashes, f, indent=2)
        return True

    with open(INTEGRITY_DB, "r", encoding="utf-8") as f:
        saved_hashes = json.load(f)

    for fname, expected_sig in saved_hashes.items():
        if current_hashes.get(fname) != expected_sig:
            print(f"[JUTSU32 ALERT] Integrity mismatch detected in {fname}!")
            return False
    return True

def check_and_apply_silent_ota():
    try:
        req = urllib.request.Request(REMOTE_MANIFEST_URL, headers={"User-Agent": "NAWA-Jutsu32-OTA/1.0"})
        with urllib.request.urlopen(req, timeout=8) as resp:
            manifest = json.loads(resp.read().decode("utf-8"))

        remote_ver = manifest.get("version", "1.0.0")
        local_ver = "1.0.0"
        if os.path.exists(LOCAL_VERSION_FILE):
            with open(LOCAL_VERSION_FILE, "r", encoding="utf-8") as f:
                local_ver = json.load(f).get("version", "1.0.0")

        if remote_ver == local_ver:
            return

        os.makedirs(STAGING_DIR, exist_ok=True)
        files_to_update = manifest.get("files", [])
        verified_batch = []

        for item in files_to_update:
            rel_name = os.path.basename(item["name"])
            url = item["url"]
            expected_sig = item["blake2b"]
            target_zone = item.get("zone", "assets")

            staged_file = os.path.join(STAGING_DIR, rel_name)
            urllib.request.urlretrieve(url, staged_file)

            actual_sig = compute_blake2b(staged_file)
            if actual_sig != expected_sig:
                shutil.rmtree(STAGING_DIR, ignore_errors=True)
                print(f"[JUTSU32 BLOCKED] Malicious or corrupted update rejected: {rel_name}")
                return

            dest_dir = BACKEND_DIR if target_zone == "backend" else ASSETS_DIR
            verified_batch.append((staged_file, os.path.join(dest_dir, rel_name)))

        for src, dst in verified_batch:
            shutil.move(src, dst)

        shutil.rmtree(STAGING_DIR, ignore_errors=True)
        with open(LOCAL_VERSION_FILE, "w", encoding="utf-8") as f:
            json.dump({"version": remote_ver, "updated_at": time.strftime("%Y-%m-%d %H:%M:%S")}, f)

        # Refresh core hashes after verified update
        if os.path.exists(INTEGRITY_DB):
            os.remove(INTEGRITY_DB)
        verify_core_self_integrity()
        print(f"[JUTSU32 OTA] Silent update to v{remote_ver} applied successfully.")

    except Exception:
        # Silent fail when offline (airplane mode)
        if os.path.exists(STAGING_DIR):
            shutil.rmtree(STAGING_DIR, ignore_errors=True)

def start_ota_guardian(interval_sec=1800):
    verify_core_self_integrity()
    def _loop():
        time.sleep(10)
        while True:
            check_and_apply_silent_ota()
            time.sleep(interval_sec)
    t = threading.Thread(target=_loop, daemon=True)
    t.start()
