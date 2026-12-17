import os, json, time, hashlib, hmac, base64

BASE_DIR = os.path.expanduser("~/omni_aab/app/src/main/assets")
VAULT_FILE = os.path.join(BASE_DIR, "nawa_secure_vault.json")
LEDGER_FILE = os.path.join(BASE_DIR, "nawa_governance_ledger.json")

def _derive_key(secret_pin: str, salt: bytes) -> bytes:
    return hashlib.pbkdf2_hmac("sha256", secret_pin.encode("utf-8"), salt, 100000, dklen=32)

def encrypt_secret(label: str, plaintext: str, pin: str) -> dict:
    salt = os.urandom(16)
    key = _derive_key(pin, salt)
    data = plaintext.encode("utf-8")
    stream = hashlib.sha256(key + salt).digest()
    cipher = bytes([b ^ stream[i % len(stream)] for i, b in enumerate(data)])
    mac = hmac.new(key, salt + cipher, hashlib.sha256).hexdigest()
    record = {
        "label": label,
        "salt": base64.b64encode(salt).decode("ascii"),
        "cipher": base64.b64encode(cipher).decode("ascii"),
        "mac": mac,
        "ts": int(time.time())
    }
    vault = json.load(open(VAULT_FILE, "r", encoding="utf-8")) if os.path.exists(VAULT_FILE) else []
    vault.append(record)
    json.dump(vault, open(VAULT_FILE, "w", encoding="utf-8"), indent=2)
    return {"status": "ENCRYPTED", "label": label, "mac": mac[:16]}

def decrypt_secret(label: str, pin: str) -> str:
    if not os.path.exists(VAULT_FILE):
        return "VAULT_EMPTY"
    vault = json.load(open(VAULT_FILE, "r", encoding="utf-8"))
    for rec in reversed(vault):
        if rec["label"] == label:
            salt = base64.b64decode(rec["salt"])
            cipher = base64.b64decode(rec["cipher"])
            key = _derive_key(pin, salt)
            expected_mac = hmac.new(key, salt + cipher, hashlib.sha256).hexdigest()
            if not hmac.compare_digest(expected_mac, rec["mac"]):
                return "INVALID_PIN_OR_TAMPERED"
            stream = hashlib.sha256(key + salt).digest()
            plain = bytes([b ^ stream[i % len(stream)] for i, b in enumerate(cipher)])
            return plain.decode("utf-8")
    return "NOT_FOUND"

def record_ledger_entry(actor: str, action: str, amount: float, note: str) -> dict:
    ledger = json.load(open(LEDGER_FILE, "r", encoding="utf-8")) if os.path.exists(LEDGER_FILE) else []
    prev_hash = ledger[-1]["hash"] if ledger else "0" * 64
    entry = {
        "index": len(ledger) + 1,
        "ts": int(time.time()),
        "actor": actor,
        "action": action,
        "amount": round(float(amount), 4),
        "note": note,
        "prev_hash": prev_hash
    }
    raw = json.dumps(entry, sort_keys=True, ensure_ascii=False).encode("utf-8")
    entry["hash"] = hashlib.sha256(raw).hexdigest()
    ledger.append(entry)
    json.dump(ledger, open(LEDGER_FILE, "w", encoding="utf-8"), ensure_ascii=False, indent=2)
    return {"status": "RECORDED", "index": entry["index"], "hash": entry["hash"][:16]}

def verify_ledger_integrity() -> dict:
    if not os.path.exists(LEDGER_FILE):
        return {"valid": True, "entries": 0}
    ledger = json.load(open(LEDGER_FILE, "r", encoding="utf-8"))
    prev = "0" * 64
    for item in ledger:
        if item["prev_hash"] != prev:
            return {"valid": False, "broken_at": item["index"]}
        check_copy = {k: v for k, v in item.items() if k != "hash"}
        calc = hashlib.sha256(json.dumps(check_copy, sort_keys=True, ensure_ascii=False).encode("utf-8")).hexdigest()
        if calc != item["hash"]:
            return {"valid": False, "tampered_at": item["index"]}
        prev = item["hash"]
    return {"valid": True, "entries": len(ledger), "head_hash": prev[:16]}

if __name__ == "__main__":
    print(record_ledger_entry("SYSTEM_INIT", "GENESIS_BLOCK", 0.0, "Nawa Governance Ledger Initialized"))
    print(verify_ledger_integrity())
