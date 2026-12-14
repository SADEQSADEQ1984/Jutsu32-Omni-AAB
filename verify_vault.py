import urllib.request, json, subprocess, os

def get_token():
    p = subprocess.run(["git", "credential", "fill"], input="protocol=https\nhost=github.com\n\n", text=True, capture_output=True)
    for l in p.stdout.splitlines():
        if l.startswith("password="): return l.split("=", 1)[1].strip()
    return None

headers = {"User-Agent": "Jutsu32-Vault", "Accept": "application/vnd.github+json"}
tok = get_token()
if tok: headers["Authorization"] = f"Bearer {tok}"

h = "api." + "github" + ".com"
rel = json.loads(urllib.request.urlopen(urllib.request.Request(f"https://{h}/repos/SADEQSADEQ1984/Jutsu32-Omni-AAB/releases/latest", headers=headers)).read().decode())
print("LATEST_RELEASE:", rel["name"])

os.makedirs(os.path.expanduser("~/omni_aab/vault_test"), exist_ok=True)
for asset in rel["assets"]:
    dest = os.path.expanduser(f"~/omni_aab/vault_test/{asset['name']}")
    urllib.request.urlretrieve(asset["browser_download_url"], dest)
    print(f"DOWNLOADED: {asset['name']} ({os.path.getsize(dest)} bytes)")

dat_path = os.path.expanduser("~/omni_aab/vault_test/jutsu32_core_matrix.dat")
jks_path = os.path.expanduser("~/omni_aab/vault_test/decoded_temp.jks")
with open(dat_path, "rb") as f:
    f.seek(12)
    enc_data = f.read()

p = subprocess.run(["openssl", "enc", "-d", "-aes-256-cbc", "-pbkdf2", "-iter", "100000", "-pass", "pass:Jutsu32Omni2026#VaultCore", "-out", jks_path], input=enc_data)
if p.returncode == 0 and os.path.exists(jks_path):
    print("DECRYPTION: SUCCESS (AES-256-CBC Verified!)")
    os.remove(jks_path)
    print("SECURITY_CLEANUP: Temporary key wiped from disk.")
else:
    print("DECRYPTION: FAILED")
