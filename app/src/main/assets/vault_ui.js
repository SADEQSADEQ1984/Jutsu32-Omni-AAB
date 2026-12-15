// Nawa AI • Jutsu-32 Sovereign Vault & Keys Manager
window.NawaVaultUI = {
  modalId: "nawaVaultModal",

  init() {
    if (document.getElementById(this.modalId)) return;
    const modal = document.createElement("div");
    modal.id = this.modalId;
    modal.style.cssText = "display:none;position:fixed;inset:0;background:rgba(15,23,42,0.75);z-index:9999;align-items:center;justify-content:center;padding:16px;direction:rtl;font-family:system-ui,-apple-system,sans-serif;";
    modal.innerHTML = `
      <div style="background:#ffffff;width:100%;max-width:440px;max-height:88vh;border-radius:20px;display:flex;flex-direction:column;overflow:hidden;box-shadow:0 20px 40px rgba(0,0,0,0.3);">
        <div style="padding:14px 18px;background:#0f172a;color:#fff;display:flex;align-items:center;justify-content:space-between;">
          <span style="font-weight:900;font-size:15px;">🔐 خزنة Jutsu-32 والمفاتيح السحابية</span>
          <button id="closeVaultBtn" style="background:none;border:none;color:#fff;font-size:20px;cursor:pointer;">✕</button>
        </div>
        <div style="padding:16px;overflow-y:auto;display:flex;flex-direction:column;gap:14px;">
          <div style="background:#f8fafc;padding:12px;border-radius:12px;border:1px solid #e2e8f0;">
            <div style="font-weight:800;font-size:13px;color:#1e293b;margin-bottom:8px;">🌐 رابط الوسيط السحابي (Cloudflare Edge Proxy)</div>
            <input id="vProxyUrl" type="url" placeholder="https://workers.dev" style="width:100%;padding:9px;border:1px solid #cbd5e1;border-radius:8px;font-size:13px;direction:ltr;margin-bottom:8px;">
            <div style="font-weight:800;font-size:13px;color:#1e293b;margin-bottom:6px;">🔑 مفاتيح المحركات الاحتياطية (اختياري)</div>
            <select id="vEngineSelect" style="width:100%;padding:9px;border:1px solid #cbd5e1;border-radius:8px;font-size:13px;margin-bottom:6px;background:#fff;">
              <option value="gemini_pro">Google Gemini Pro</option>
              <option value="groq_fast">Groq Ultra-Fast</option>
              <option value="openai_gpt">OpenAI GPT-4o</option>
              <option value="deepseek_r1">DeepSeek Reasoning</option>
              <option value="cloudflare_ai">Cloudflare Workers AI</option>
            </select>
            <input id="vEngineKey" type="password" placeholder="أدخل مفتاح API هنا..." style="width:100%;padding:9px;border:1px solid #cbd5e1;border-radius:8px;font-size:13px;direction:ltr;margin-bottom:8px;">
            <button id="saveKeysBtn" style="width:100%;padding:10px;background:#1d4ed8;color:#fff;border:none;border-radius:10px;font-weight:800;font-size:13px;cursor:pointer;">💾 حفظ إعدادات الاتصال</button>
            <div id="vKeyStatus" style="font-size:11px;color:#059669;font-weight:700;margin-top:6px;"></div>
          </div>

          <div style="background:#f8fafc;padding:12px;border-radius:12px;border:1px solid #e2e8f0;">
            <div style="font-weight:800;font-size:13px;color:#1e293b;margin-bottom:8px;">📄 خزنة المستندات والعقود المحفوظة</div>
            <input id="vDocTitle" type="text" placeholder="عنوان المستند أو العقد..." style="width:100%;padding:8px;border:1px solid #cbd5e1;border-radius:8px;font-size:13px;margin-bottom:6px;">
            <textarea id="vDocBody" rows="2" placeholder="اكتب النص أو الملاحظة لحفظها بأمان..." style="width:100%;padding:8px;border:1px solid #cbd5e1;border-radius:8px;font-size:13px;margin-bottom:6px;"></textarea>
            <button id="saveDocBtn" style="width:100%;padding:9px;background:#0f172a;color:#fff;border:none;border-radius:10px;font-weight:800;font-size:13px;cursor:pointer;">➕ حفظ في الخزنة</button>
            <div id="vDocsList" style="margin-top:10px;display:flex;flex-direction:column;gap:6px;"></div>
          </div>
        </div>
      </div>
    `;
    document.body.appendChild(modal);

    document.getElementById("closeVaultBtn").onclick = () => this.close();
    document.getElementById("saveKeysBtn").onclick = () => this.saveKeys();
    document.getElementById("saveDocBtn").onclick = () => this.saveDoc();
    this.loadState();
  },

  open() {
    this.init();
    this.loadState();
    document.getElementById(this.modalId).style.display = "flex";
  },

  close() {
    const m = document.getElementById(this.modalId);
    if (m) m.style.display = "none";
  },

  saveKeys() {
    const proxy = document.getElementById("vProxyUrl").value.trim();
    const eng = document.getElementById("vEngineSelect").value;
    const key = document.getElementById("vEngineKey").value.trim();
    if (proxy) localStorage.setItem("NAWA_EDGE_PROXY_URL", proxy);
    else localStorage.removeItem("NAWA_EDGE_PROXY_URL");

    if (key && window.NawaProGateway) {
      window.NawaProGateway.setApiKey(eng, key);
      document.getElementById("vEngineKey").value = "";
    }
    document.getElementById("vKeyStatus").textContent = "✅ تم حفظ الإعدادات بنجاح.";
    setTimeout(() => { document.getElementById("vKeyStatus").textContent = ""; }, 2500);
  },

  saveDoc() {
    const title = document.getElementById("vDocTitle").value.trim();
    const body = document.getElementById("vDocBody").value.trim();
    if (!title || !body) return;
    const docs = JSON.parse(localStorage.getItem("J32_VAULT_DOCS") || "[]");
    docs.unshift({ id: Date.now(), title, body, date: new Date().toLocaleDateString("ar-IQ") });
    localStorage.setItem("J32_VAULT_DOCS", JSON.stringify(docs));
    document.getElementById("vDocTitle").value = "";
    document.getElementById("vDocBody").value = "";
    this.renderDocs();
  },

  deleteDoc(id) {
    const docs = JSON.parse(localStorage.getItem("J32_VAULT_DOCS") || "[]").filter(d => d.id !== id);
    localStorage.setItem("J32_VAULT_DOCS", JSON.stringify(docs));
    this.renderDocs();
  },

  renderDocs() {
    const list = document.getElementById("vDocsList");
    if (!list) return;
    const docs = JSON.parse(localStorage.getItem("J32_VAULT_DOCS") || "[]");
    if (!docs.length) {
      list.innerHTML = '<div style="font-size:12px;color:#64748b;text-align:center;">لا توجد مستندات محفوظة حالياً.</div>';
      return;
    }
    list.innerHTML = docs.map(d => `
      <div style="background:#fff;padding:8px 10px;border-radius:8px;border:1px solid #cbd5e1;font-size:12px;">
        <div style="display:flex;justify-content:space-between;font-weight:800;color:#0f172a;">
          <span>${d.title}</span>
          <button onclick="window.NawaVaultUI.deleteDoc(${d.id})" style="background:none;border:none;color:#dc2626;cursor:pointer;font-weight:900;">حذف</button>
        </div>
        <div style="color:#475569;margin-top:4px;white-space:pre-wrap;">${d.body}</div>
      </div>
    `).join("");
  },

  loadState() {
    const proxyInput = document.getElementById("vProxyUrl");
    if (proxyInput) proxyInput.value = localStorage.getItem("NAWA_EDGE_PROXY_URL") || "";
    this.renderDocs();
  }
};
