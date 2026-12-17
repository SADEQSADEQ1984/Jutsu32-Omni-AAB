(function() {
  window.openNawaSimulator = function(defaultTab = "montecarlo") {
    let modal = document.getElementById("nawaSimModal");
    if (modal) modal.remove();
    modal = document.createElement("div");
    modal.id = "nawaSimModal";
    modal.style.cssText = "position:fixed; inset:0; z-index:10001; background:rgba(3,7,18,0.92); backdrop-filter:blur(18px); display:flex; align-items:center; justify-content:center; padding:12px; direction:rtl; font-family:sans-serif; color:#f8fafc;";
    modal.innerHTML = `
      <div style="background:#0f172a; border:1px solid #38bdf8; border-radius:20px; width:100%; max-width:460px; padding:16px;">
        <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:10px;">
          <h3 style="margin:0; color:#38bdf8; font-size:16px;">🔬 مختبر Monte Carlo والهندسة CAD</h3>
          <button id="closeSimModalBtn" style="background:#ef4444; border:none; color:#fff; border-radius:50%; width:28px; height:28px; cursor:pointer;">✕</button>
        </div>
        <div style="display:flex; gap:8px; margin-bottom:10px;">
          <button id="tabMCBtn" style="flex:1; padding:8px; border-radius:10px; border:none; background:#0284c7; color:#fff; font-weight:bold;">🎲 Monte Carlo</button>
          <button id="tabCADBtn" style="flex:1; padding:8px; border-radius:10px; border:none; background:#1e293b; color:#cbd5e1; font-weight:bold;">📐 مخطط CAD</button>
        </div>
        <div id="simBodyMC">
          <button id="runMCBtn" style="width:100%; padding:10px; border-radius:10px; border:none; background:#10b981; color:#fff; font-weight:bold; margin-bottom:8px;">▶ تشغيل 10,000 تجربة عشوائية</button>
          <canvas id="mcCanvas" width="400" height="150" style="width:100%; background:#020617; border-radius:10px;"></canvas>
          <div id="mcStatsOut" style="margin-top:6px; font-size:12px; color:#34d399;">جاهز...</div>
        </div>
        <div id="simBodyCAD" style="display:none;">
          <canvas id="cadCanvas" width="400" height="180" style="width:100%; background:#020617; border-radius:10px; border:1px solid #38bdf8; touch-action:none;"></canvas>
          <div style="font-size:11px; color:#94a3b8; margin-top:4px;">ارسم بإصبعك مباشرة على الشبكة الهندسية.</div>
        </div>
      </div>`;
    document.body.appendChild(modal);
    document.getElementById("closeSimModalBtn").onclick = () => modal.remove();
    document.getElementById("tabMCBtn").onclick = () => { document.getElementById("simBodyMC").style.display="block"; document.getElementById("simBodyCAD").style.display="none"; };
    document.getElementById("tabCADBtn").onclick = () => { document.getElementById("simBodyMC").style.display="none"; document.getElementById("simBodyCAD").style.display="block"; };
    document.getElementById("runMCBtn").onclick = () => {
      const bins = new Array(20).fill(0); let sum = 0, pass = 0;
      for (let i = 0; i < 10000; i++) {
        const u1 = Math.random() || 1e-6, u2 = Math.random();
        const z = Math.sqrt(-2 * Math.log(u1)) * Math.cos(2 * Math.PI * u2);
        const val = 100 + z * 6; sum += val; if (val >= 85) pass++;
        bins[Math.min(19, Math.max(0, Math.floor((val - 75) / 2.5)))]++;
      }
      const c = document.getElementById("mcCanvas"), ctx = c.getContext("2d");
      ctx.clearRect(0, 0, c.width, c.height);
      const maxB = Math.max(...bins) || 1;
      bins.forEach((b, idx) => { ctx.fillStyle = "#10b981"; ctx.fillRect(10 + idx * 19, c.height - (b/maxB)*130 - 10, 15, (b/maxB)*130); });
      document.getElementById("mcStatsOut").textContent = `✅ المتوسط: ${(sum/10000).toFixed(2)}% | نسبة الاستقرار: ${(pass/100).toFixed(1)}%`;
    };
    const cad = document.getElementById("cadCanvas"), cctx = cad.getContext("2d");
    let drw = false;
    cad.onpointerdown = (e) => { drw = true; const r = cad.getBoundingClientRect(); cctx.beginPath(); cctx.moveTo((e.clientX-r.left)*(400/r.width), (e.clientY-r.top)*(180/r.height)); };
    cad.onpointermove = (e) => { if(!drw) return; const r = cad.getBoundingClientRect(); cctx.strokeStyle="#38bdf8"; cctx.lineWidth=2; cctx.lineTo((e.clientX-r.left)*(400/r.width), (e.clientY-r.top)*(180/r.height)); cctx.stroke(); };
    cad.onpointerup = () => drw = false;
    if (defaultTab === "cad") document.getElementById("tabCADBtn").click();
    else document.getElementById("runMCBtn").click();
  };
})();
