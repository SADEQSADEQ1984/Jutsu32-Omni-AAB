// Nawa AI • Jutsu-32 Zero-Knowledge Encrypted Personal Library (AES-256-GCM)
window.NawaVaultUI = {
  modalId: "nawaVaultModal",
  sessionPass: null,

  async deriveKey(passphrase, salt) {
    const enc = new TextEncoder();
    const baseKey = await crypto.subtle.importKey("raw", enc.encode(passphrase), "PBKDF2", false, ["deriveKey"]);
    return crypto.subtle.deriveKey(
      { name: "PBKDF2", salt, iterations: 100000, hash: "SHA-256" },
      baseKey,
      { name: "AES-GCM", length: 256 },
      false,
      ["encrypt", "decrypt"]
    );
  },

  async encryptText(plainText, passphrase) {
    const enc = new TextEncoder();
    const salt = crypto.getRandomValues(new Uint8Array(16));
    const iv = crypto.getRandomValues(new Uint8Array(12));
    const key = await this.deriveKey(passphrase, salt);
    const cipher = await crypto.subtle.encrypt({ name: "AES-GCM", iv }, key, enc.encode(plainText));
    return JSON.stringify({
      s: btoa(String.fromCharCode(...salt)),
      i: btoa(String.fromCharCode(...iv)),
      c: btoa(String.fromCharCode(...new Uint8Array(cipher)))
    });
  },

  async decryptText(payloadStr, passphrase) {
    const { s, i, c } = JSON.parse(payloadStr);
    const salt = Uint8Array.from(atob(s), ch => ch.charCodeAt(0));
    const iv = Uint8Array.from(atob(i), ch => ch.charCodeAt(0));
    const cipher = Uint8Array.from(atob(c), ch => ch.charCodeAt(0));
    const key = await this.deriveKey(passphrase, salt);
    const plain = await crypto.subtle.decrypt({ name: "AES-GCM", iv }, key, cipher);
    return new TextDecoder().decode(plain);
  },

  init() {
    if (document.getElementById(this.modalId)) return;
    const modal = document.createElement("div");
    modal.id = this.modalId;
    modal.style.cssText = "display:none;position:fixed;inset:0;background:rgba(15,23,42,0.8);z-index:9999;align-items:center;justify-content:center;padding:16px;direction:rtl;font-family:system-ui,-apple-system,sans-serif;";
    modal.innerHTML = `
      <div style="background:#ffffff;width:100%;max-width:440px;max-height:88vh;border-radius:20px;display:flex;flex-direction:column;overflow:hidden;box-shadow:0 20px 40px rgba(0,0,0,0.35);">
        <div style="padding:14px 18px;background:#0f172a;color:#fff;display:flex;align-items:center;justify-content:space-between;">
          <span style="font-weight:900;font-size:15px;">🛡️ مكتبة المستخدم المشفرة (Jutsu-32)</span>
          <button id="closeVaultBtn" style="background:none;border:none;color:#fff;font-size:20px;cursor:pointer;">✕</button>
        </div>

        <div id="vaultLockScreen" style="padding:20px;display:flex;flex-direction:column;gap:12px;">
          <div style="font-size:13px;color:#334155;line-height:1.6;">
            🔒 <b>بيئة سيادية خاصة:</b> جميع مستنداتك ومعاملاتك تُشفّر محلياً داخل جهازك بتقنية <b>AES-256</b> ولا يمكن لأي جهة أو خادم الاطلاع عليها.
          </div>
          <input id="vMasterPass" type="password" placeholder="أدخل رمز قفل مكتبتك السري..." style="width:100%;padding:11px;border:1px solid #94a3b8;border-radius:10px;font-size:14px;">
          <button id="unlockVaultBtn" style="width:100%;padding:11px;background:#1d4ed8;color:#fff;border:none;border-radius:10px;font-weight:900;font-size:14px;cursor:pointer;">🔓 فتح المكتبة المشفرة</button>
          <div id="vLockErr" style="font-size:12px;color:#dc2626;font-weight:700;"></div>
        </div>

        <div id="vaultMainScreen" style="display:none;padding:16px;overflow-y:auto;flex-direction:column;gap:14px;">
          <div style="background:#f8fafc;padding:12px;border-radius:12px;border:1px solid #e2e8f0;">
            <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px;">
              <span style="font-weight:800;font-size:13px;color:#0f172a;">📄 إضافة وثيقة أو معاملة مشفرة</span>
              <button id="lockVaultNowBtn" style="background:#fee2e2;color:#b91c1c;border:none;border-radius:6px;padding:4px 8px;font-size:11px;font-weight:800;cursor:pointer;">قفل الآن 🔒</button>
            </div>
            <input id="vDocTitle" type="text" placeholder="عنوان الوثيقة / العقد / المراسلة..." style="width:100%;padding:9px;border:1px solid #cbd5e1;border-radius:8px;font-size:13px;margin-bottom:6px;">
            <textarea id="vDocBody" rows="3" placeholder="اكتب المحتوى السري (سيُشفّر قبل الحفظ)..." style="width:100%;padding:9px;border:1px solid #cbd5e1;border-radius:8px;font-size:13px;margin-bottom:8px;"></textarea>
            <button id="saveDocBtn" style="width:100%;padding:10px;background:#0f172a;color:#fff;border:none;border-radius:10px;font-weight:800;font-size:13px;cursor:pointer;">🛡️ تشفير وحفظ في المكتبة</button>
          </div>
          <div id="vDocsList" style="display:flex;flex-direction:column;gap:8px;"></div>
        </div>
      </div>
    `;
    document.body.appendChild(modal);

    document.getElementById("closeVaultBtn").onclick = () => this.close();
    document.getElementById("unlockVaultBtn").onclick = () => this.unlock();
    document.getElementById("lockVaultNowBtn").onclick = () => this.lock();
    document.getElementById("saveDocBtn").onclick = () => this.saveDoc();
  },

  open() {
    this.init();
    document.getElementById(this.modalId).style.display = "flex";
    if (this.sessionPass) {
      document.getElementById("vaultLockScreen").style.display = "none";
      document.getElementById("vaultMainScreen").style.display = "flex";
      this.renderDocs();
    } else {
      document.getElementById("vaultLockScreen").style.display = "flex";
      document.getElementById("vaultMainScreen").style.display = "none";
    }
  },

  close() {
    const m = document.getElementById(this.modalId);
    if (m) m.style.display = "none";
  },

  lock() {
    this.sessionPass = null;
    document.getElementById("vMasterPass").value = "";
    document.getElementById("vaultMainScreen").style.display = "none";
    document.getElementById("vaultLockScreen").style.display = "flex";
  },

  async unlock() {
    const pass = document.getElementById("vMasterPass").value.trim();
    const err = document.getElementById("vLockErr");
    if (pass.length < 4) { err.textContent = "يرجى إدخال رمز لا يقل عن 4 أحرف أو أرقام."; return; }
    err.textContent = "";
    this.sessionPass = pass;
    document.getElementById("vaultLockScreen").style.display = "none";
    document.getElementById("vaultMainScreen").style.display = "flex";
    await this.renderDocs();
  },

  async saveDoc() {
    if (!this.sessionPass) return;
    const title = document.getElementById("vDocTitle").value.trim();
    const body = document.getElementById("vDocBody").value.trim();
    if (!title || !body) return;

    const cipherBlob = await this.encryptText(JSON.stringify({ title, body, date: new Date().toLocaleDateString("ar-IQ") }), this.sessionPass);
    const vault = JSON.parse(localStorage.getItem("J32_ENCRYPTED_LIBRARY") || "[]");
    vault.unshift({ id: Date.now(), blob: cipherBlob });
    localStorage.setItem("J32_ENCRYPTED_LIBRARY", JSON.stringify(vault));

    document.getElementById("vDocTitle").value = "";
    document.getElementById("vDocBody").value = "";
    await this.renderDocs();
  },

  async deleteDoc(id) {
    const vault = JSON.parse(localStorage.getItem("J32_ENCRYPTED_LIBRARY") || "[]").filter(d => d.id !== id);
    localStorage.setItem("J32_ENCRYPTED_LIBRARY", JSON.stringify(vault));
    await this.renderDocs();
  },

  async renderDocs() {
    const list = document.getElementById("vDocsList");
    if (!list || !this.sessionPass) return;
    const vault = JSON.parse(localStorage.getItem("J32_ENCRYPTED_LIBRARY") || "[]");
    if (!vault.length) {
      list.innerHTML = '<div style="font-size:12px;color:#64748b;text-align:center;">المكتبة المشفرة فارغة حالياً.</div>';
      return;
    }
    let html = "";
    for (const item of vault) {
      try {
        const dec = JSON.parse(await this.decryptText(item.blob, this.sessionPass));
        html += `
          <div style="background:#f8fafc;padding:10px;border-radius:10px;border:1px solid #cbd5e1;font-size:12px;">
            <div style="display:flex;justify-content:space-between;font-weight:900;color:#0f172a;">
              <span>🔐 ${dec.title}</span>
              <button onclick="window.NawaVaultUI.deleteDoc(${item.id})" style="background:none;border:none;color:#dc2626;cursor:pointer;font-weight:800;">حذف</button>
            </div>
            <div style="color:#334155;margin-top:5px;white-space:pre-wrap;">${dec.body}</div>
          </div>`;
      } catch (e) {
        html += `<div style="background:#fef2f2;padding:8px;border-radius:8px;font-size:11px;color:#991b1b;">🔒 وثيقة مشفرة برمز مختلف (لا يمكن فك تشفيرها بهذا الرمز)</div>`;
      }
    }
    list.innerHTML = html;
  }
};
