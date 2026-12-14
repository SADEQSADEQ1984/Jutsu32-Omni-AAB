// Nawa AI • Jutsu-32 Unified Executive Dock (Replaces floating buttons with clean bar)
(function() {
  const dock = document.createElement("div");
  Object.assign(dock.style, {
    position: "fixed", top: "0", left: "0", right: "0", height: "46px", zIndex: "9998",
    background: "linear-gradient(90deg, #050a14 0%, #0f172a 100%)",
    borderBottom: "1px solid rgba(0,240,255,0.25)", display: "flex",
    alignItems: "center", justifyContent: "space-between", padding: "0 12px",
    fontFamily: "sans-serif", direction: "rtl"
  });

  const plan = window.NawaSubscription ? window.NawaSubscription.getPlanSummary() : { badge: "JUTSU-32" };
  dock.innerHTML = `
    <div style="display:flex;align-items:center;gap:8px;">
      <span style="color:#00f0ff;font-weight:bold;font-size:13px;">🛡️ JUTSU-32</span>
      <span style="font-size:11px;background:#1e293b;color:#34d399;padding:2px 8px;border-radius:10px;">${plan.badge}</span>
    </div>
    <div style="display:flex;gap:8px;">
      <button id="dockToolsBtn" style="background:#0f2922;color:#34d399;border:1px solid #34d399;border-radius:8px;padding:4px 10px;font-size:12px;cursor:pointer;">⚡ الأدوات</button>
      <button id="dockVaultBtn" style="background:#0c2233;color:#00f0ff;border:1px solid #00f0ff;border-radius:8px;padding:4px 10px;font-size:12px;cursor:pointer;">⚙️ الخزنة</button>
    </div>
  `;
  document.body.style.paddingTop = "48px";
  document.body.appendChild(dock);

  // إخفاء الأزرار الدائرية القديمة وربط الشريط الموحد بها
  setTimeout(() => {
    document.querySelectorAll("button").forEach(b => {
      if (b.innerHTML === "⚙️") { b.style.display = "none"; document.getElementById("dockVaultBtn").onclick = () => b.click(); }
      if (b.innerHTML === "⚡") { b.style.display = "none"; document.getElementById("dockToolsBtn").onclick = () => b.click(); }
    });
  }, 300);
})();
