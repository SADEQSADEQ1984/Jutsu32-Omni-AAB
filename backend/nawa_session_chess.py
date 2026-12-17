import os
import time
import hmac
import hashlib
import secrets

# RAM-only volatile vault (Never written to disk)
_VOLATILE_SESSION_KEYS = {}

def create_ephemeral_session(ttl_seconds=3600):
    session_id = secrets.token_hex(16)
    # Generate true CSPRNG 256-bit key in memory
    raw_key = bytearray(secrets.token_bytes(32))
    _VOLATILE_SESSION_KEYS[session_id] = {
        "key": raw_key,
        "expires_at": time.time() + ttl_seconds,
        "queries": 0
    }
    return session_id

def encrypt_session_payload(session_id: str, plaintext: str) -> str:
    entry = _VOLATILE_SESSION_KEYS.get(session_id)
    if not entry or time.time() > entry["expires_at"]:
        destroy_ephemeral_session(session_id)
        return ""
    entry["queries"] += 1
    data = plaintext.encode("utf-8")
    key = bytes(entry["key"])
    # Stream keystream via BLAKE2b keyed hashing
    out = bytearray(len(data))
    for i in range(0, len(data), 32):
        counter = (i // 32).to_bytes(8, "big")
        stream = hashlib.blake2b(counter, key=key, digest_size=32).digest()
        for j in range(min(32, len(data) - i)):
            out[i + j] = data[i + j] ^ stream[j]
    mac = hmac.new(key, bytes(out), hashlib.sha256).hexdigest()[:16]
    return f"{out.hex()}.{mac}"

def destroy_ephemeral_session(session_id: str):
    entry = _VOLATILE_SESSION_KEYS.pop(session_id, None)
    if entry and "key" in entry:
        # Zeroize key bytes in RAM before garbage collection
        for i in range(len(entry["key"])):
            entry["key"][i] = 0
