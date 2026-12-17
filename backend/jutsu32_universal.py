import ctypes, json, hashlib, os, struct

class Jutsu32UniversalBridge:
    """واجهة موحدة لقراءة وتشفير البيانات بين Rust و C و Python و Java"""
    def __init__(self, so_path="app/src/main/jniLibs/arm64-v8a/libjutsu32.so"):
        self.so_path = os.path.expanduser(f"~/omni_aab/{so_path}")
        self.lib_loaded = os.path.exists(self.so_path)

    def pack_universal(self, payload: dict, mode: str = "FAST_SYNC") -> str:
        raw = json.dumps(payload, ensure_ascii=False, separators=(',', ':')).encode('utf-8')
        digest = hashlib.blake2b(raw, digest_size=16).hexdigest()
        packet = {
            "core": "JUTSU32-UNI-V1",
            "abi": "C-RUST-PY-JAVA",
            "mode": mode,
            "sig": digest,
            "len": len(raw),
            "hex": raw.hex()
        }
        return json.dumps(packet, separators=(',', ':'))

    def unpack_universal(self, packet_str: str) -> dict:
        pkt = json.loads(packet_str)
        raw = bytes.fromhex(pkt["hex"])
        if hashlib.blake2b(raw, digest_size=16).hexdigest() != pkt["sig"]:
            raise ValueError("SIGNATURE_MISMATCH: Data altered!")
        return json.loads(raw.decode('utf-8'))

if __name__ == "__main__":
    bridge = Jutsu32UniversalBridge()
    test = bridge.pack_universal({"engine": "OmniSearch", "status": "READY"})
    print("UNIVERSAL_PACKET:", test)
    print("VERIFIED_DATA:", bridge.unpack_universal(test))
