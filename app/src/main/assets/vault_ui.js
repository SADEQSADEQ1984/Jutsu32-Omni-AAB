// Nawa AI • Vault & Multi-Server Key Manager UI
(function() {
  const btn = document.createElement("button");
  btn.innerHTML = "⚙️";
  btn.title = "إعدادات الخوادم والنواة";
  Object.assign(btn.style, {
    position: "fixed", top: "14px", left: "12px", zIndex: "9999",
    width: "32px", height: "32px", borderRadius: "50%", border: "1px solid #00f0ff",
    background: "rgba(10,15,28,0.85)", color: "#00f0ff", fontSize: "14px", cursor: "pointer"
  });

  const modal = document.createElement("div");
  Object.assign(modal.style, {
    display: "none", position: "fixed", inset: "0", zIndex: "10000",
    background: "rgba(5,10,20,0.92)", color: "#fff", padding: "20px",
    fontFamily: "sans-serif", direction: "rtl", overflowY: "auto"
  });

  const servers = [
    { id: "edge_proxy", label: "🌐 رابط الخادم الوسيط (Cloudflare URL)", hint: "https://workers.dev" },
    { id: "gemini_pro", label: "Google Gemini API Key", hint: "AIzaSy..." },
    { id: "groq_fast", label: "Groq Ultra-Fast Key", hint: "gsk_..." },
    { id: "cloudflare_ai", label: "Cloudflare (AccountID:Token)", hint: "acc_id:token" },
    { id: "azure_vision", label: "Microsoft Azure (Endpoint|Key)", hint: "https://...|key" }
  ];

  modal.innerHTML = `
    <div style="max-width:420px;margin:20px auto;background:#0f172a;border:1px solid #00f0ff;border-radius:14px;padding:18px;">
      <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:14px;">
        <h3 style="margin:0;color:#00f0ff;">🛡️ خزنة مفاتيح الخوادم المتعددة</h3>
        <button id="nawaCloseVault" style="background:none;border:none;color:#f87171;font-size:20px;cursor:pointer;">✕</button>
      </div>
      <div id="nawaCoreBadge" style="font-size:12px;color:#34d399;margin-bottom:12px;"></div>
      <div id="nawaInputs"></div>
      <button id="nawaSaveKeys" style="width:100%;padding:12px;margin-top:10px;background:#00f0ff;color:#050a14;font-weight:bold;border:none;border-radius:8px;cursor:pointer;">حفظ وتفعيل الشبكة</button>
    </div>
  `;

  btn.style.display="none";document.body.appendChild(btn);
  document.body.appendChild(modal);

  btn.onclick = () => {
    const st = window.NawaProGateway ? window.NawaProGateway.getStatus() : {};
    document.getElementById("nawaCoreBadge").innerText = `النواة: ${st.cyberShield || "ACTIVE"} | المحلي: ${st.sovereignLocalModel || "READY"} | التحديث: ${JSON.parse(localStorage.getItem("NAWA_OTA_HEALTH")||"{\"status\":\"SYNCED\"}").status}`;
    const box = document.getElementById("nawaInputs");
    box.innerHTML = servers.map(s => {
      const storageKey = s.id === "edge_proxy" ? "NAWA_EDGE_PROXY_URL" : (window.NawaProGateway?.engines?.[s.id]?.keyStorage || "");
      const saved = localStorage.getItem(storageKey) || "";
      return `
        <div style="margin-bottom:10px;">
          <label style="display:block;font-size:12px;color:#94a3b8;margin-bottom:4px;">${s.label} ${saved ? "✅" : "⚪"}</label>
          <input data-eng="${s.id}" value="${saved}" placeholder="${s.hint}" type="password"
            style="width:100%;box-sizing:border-box;padding:9px;border-radius:6px;border:1px solid #334155;background:#1e293b;color:#fff;direction:ltr;" />
        </div>`;
    }).join("");
    modal.style.display = "block";
  };

  document.getElementById("nawaCloseVault").onclick = () => modal.style.display = "none";
  document.getElementById("nawaSaveKeys").onclick = () => {
    modal.querySelectorAll("input[data-eng]").forEach(inp => {
      const eng = inp.getAttribute("data-eng");
      const val = inp.value.trim();
      if (val) { if (eng === "edge_proxy") localStorage.setItem("NAWA_EDGE_PROXY_URL", val); else if (window.NawaProGateway) window.NawaProGateway.setApiKey(eng, val); }
    });
    modal.style.display = "none";
  };
})();
