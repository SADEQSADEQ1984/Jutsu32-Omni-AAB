// Nawa AI • Jutsu-32 Core DNA & Harmonized Executive UI
(function() {
  const style = document.createElement("style");
  style.textContent = `
    @keyframes dnaPulse { 0%,100% { transform: scale(1); opacity: 0.85; } 50% { transform: scale(1.18); opacity: 1; } }
    .j32-dna-ring { width: 12px; height: 12px; border-radius: 50%; background: #1d4ed8; box-shadow: 0 0 8px rgba(29,78,216,0.6); animation: dnaPulse 2s infinite; }
    .j32-quick-bar { position: fixed; bottom: 68px; left: 12px; right: 12px; max-width: 616px; margin: 0 auto; display: flex; gap: 6px; overflow-x: auto; padding: 4px 2px; z-index: 29; scrollbar-width: none; }
    .j32-qchip { background: rgba(255,255,255,0.92); border: 1px solid #cbd5e1; color: #0f172a; border-radius: 99px; padding: 5px 11px; font-size: 11px; font-weight: 700; white-space: nowrap; cursor: pointer; box-shadow: 0 2px 6px rgba(15,23,42,0.06); }
    .j32-qchip:active { background: #1d4ed8; color: #fff; }
  `;
  document.head.appendChild(style);

  // 1. شريط الهوية العلوية الموحد المتناغم مع الواجهة الفاتحة
  const topBar = document.createElement("div");
  Object.assign(topBar.style, {
    position: "fixed", top: "0", left: "0", right: "0", height: "46px", zIndex: "9998",
    background: "rgba(255,255,255,0.88)", backdropFilter: "blur(14px)",
    borderBottom: "1px solid rgba(15,23,42,0.08)", display: "flex",
    alignItems: "center", justifyContent: "space-between", padding: "0 14px",
    fontFamily: "sans-serif", direction: "rtl"
  });

  const plan = window.NawaSubscription ? window.NawaSubscription.getPlanSummary() : { badge: "JUTSU-32", deviceId: "J32-CORE" };
  topBar.innerHTML = `
    <div style="display:flex;align-items:center;gap:8px;">
      <div class="j32-dna-ring"></div>
      <span style="color:#0f172a;font-weight:800;font-size:13px;">نواة JUTSU-32</span>
      <span style="font-size:10px;background:rgba(29,78,216,0.1);color:#1d4ed8;border:1px solid rgba(29,78,216,0.25);padding:2px 8px;border-radius:99px;font-weight:700;">${plan.deviceId}</span>
    </div>
    <div style="display:flex;gap:6px;">
      <button id="dockToolsBtn" style="background:#eff6ff;color:#1d4ed8;border:1px solid #bfdbfe;border-radius:99px;padding:4px 11px;font-size:11px;font-weight:700;cursor:pointer;">⚡ المحركات</button>
      <button id="dockVaultBtn" style="background:#f8fafc;color:#0f172a;border:1px solid #cbd5e1;border-radius:99px;padding:4px 11px;font-size:11px;font-weight:700;cursor:pointer;">🛡️ الخزنة</button>
    </div>
  `;
  document.body.style.paddingTop = "48px";
  document.body.style.paddingBottom = "108px";
  document.body.appendChild(topBar);

  // 2. شريط الأيقونات السريعة الذكية فوق مربع الكتابة
  const qBar = document.createElement("div");
  qBar.className = "j32-quick-bar";
  qBar.style.direction = "rtl";
  const actions = [
    { icon: "🌐", label: "ترجمة فورية", mode: "TRANSLATE" },
    { icon: "🎯", label: "محاكاة قرار", mode: "DECISION_SIM" },
    { icon: "📢", label: "صياغة إعلان", mode: "AD_STUDIO" },
    { icon: "💼", label: "تحليل سيرة", mode: "JOB_MATCH" },
    { icon: "🛡️", label: "ختم بصمة", mode: "CYBER_SEAL" }
  ];
  qBar.innerHTML = actions.map(a => `<button class="j32-qchip" data-mode="${a.mode}">${a.icon} ${a.label}</button>`).join("");
  document.body.appendChild(qBar);

  qBar.querySelectorAll(".j32-qchip").forEach(chip => {
    chip.onclick = () => {
      const m = chip.getAttribute("data-mode");
      document.getElementById("dockToolsBtn")?.click();
      const sel = document.getElementById("nawaToolMode");
      if (sel) sel.value = m;
    };
  });

  setTimeout(() => {
    document.querySelectorAll("button").forEach(b => {
      if (b.innerHTML === "⚙️") { b.style.display = "none"; document.getElementById("dockVaultBtn").onclick = () => b.click(); }
      if (b.innerHTML === "⚡") { b.style.display = "none"; document.getElementById("dockToolsBtn").onclick = () => b.click(); }
    });
  }, 300);
})();
