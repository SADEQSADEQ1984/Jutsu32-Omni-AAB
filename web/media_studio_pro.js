(function() {
  const MAX_FREE_VIDEOS = 2, MAX_FREE_IMAGES = 5;
  function getQuota() {
    const today = new Date().toISOString().slice(0, 10);
    let q = JSON.parse(localStorage.getItem("NAWA_QUOTA") || "{}");
    if (q.date !== today) { q = { date: today, v: 0, i: 0 }; localStorage.setItem("NAWA_QUOTA", JSON.stringify(q)); }
    return q;
  }
  function isPro() { return localStorage.getItem("NAWA_PRO") === "1"; }

  window.openMediaStudioModal = function(initText = "") {
    let m = document.getElementById("nawaMediaModal");
    if (m) m.remove();
    const pro = isPro(), q = getQuota();
    m = document.createElement("div");
    m.id = "nawaMediaModal";
    m.style.cssText = "position:fixed; inset:0; z-index:10003; background:rgba(3,7,18,0.92); backdrop-filter:blur(16px); display:flex; align-items:center; justify-content:center; padding:14px; direction:rtl; font-family:sans-serif; color:#fff;";
    m.innerHTML = `<div style="background:#0f172a; border:1px solid #38bdf8; border-radius:20px; width:100%; max-width:440px; padding:16px;">
      <div style="display:flex; justify-content:space-between; margin-bottom:10px;"><b style="color:#38bdf8;">🎬 استوديو الفيديو والصور</b><button id="clsMed" style="background:#ef4444; border:none; color:#fff; border-radius:50%; width:26px; height:26px;">✕</button></div>
      <div style="font-size:11px; margin-bottom:10px; color:#f59e0b;">${pro ? "👑 اشتراك شمولي مفتوح بلا حدود" : `الحد المجاني اليوم: ${MAX_FREE_VIDEOS - q.v} فيديو | ${MAX_FREE_IMAGES - q.i} صور`} ${!pro ? `<button id="upPro" style="background:#f59e0b; border:none; border-radius:8px; padding:2px 8px; font-weight:bold; margin-right:6px;">ترقية</button>` : ""}</div>
      <div style="display:flex; gap:10px; margin-bottom:8px; font-size:13px;"><label><input type="radio" name="mType" value="video" checked> 🎬 فيديو</label><label><input type="radio" name="mType" value="image"> 🖼️ صورة</label></div>
      <textarea id="mPrompt" rows="2" placeholder="اكتب وصف الفيديو أو الصورة..." style="width:100%; border-radius:10px; padding:8px; background:#1e293b; color:#fff; border:1px solid #334155;">${initText}</textarea>
      <button id="goMed" style="width:100%; margin-top:8px; padding:10px; border-radius:10px; border:none; background:#10b981; color:#fff; font-weight:bold;">✨ إنشاء الآن</button>
      <div id="mOut" style="margin-top:10px;"></div></div>`;
    document.body.appendChild(m);
    document.getElementById("clsMed").onclick = () => m.remove();
    if (document.getElementById("upPro")) {
      document.getElementById("upPro").onclick = () => {
        const c = prompt("أدخل رمز الاشتراك الشمولي (NAWA-VIP):");
        if (c && c.trim().toUpperCase() === "NAWA-VIP") { localStorage.setItem("NAWA_PRO", "1"); m.remove(); window.openMediaStudioModal(); }
      };
    }
    document.getElementById("goMed").onclick = () => {
      const txt = document.getElementById("mPrompt").value.trim();
      if (!txt) return;
      const type = document.querySelector('input[name="mType"]:checked').value;
      const u = getQuota();
      if (!isPro()) {
        if (type === "video" && u.v >= MAX_FREE_VIDEOS) { alert("انتهى الحد المجاني للفيديو اليوم. فعّل الاشتراك الشمولي."); return; }
        if (type === "image" && u.i >= MAX_FREE_IMAGES) { alert("انتهى الحد المجاني للصور اليوم. فعّل الاشتراك الشمولي."); return; }
      }
      if (type === "video") u.v++; else u.i++;
      localStorage.setItem("NAWA_QUOTA", JSON.stringify(u));
      const url = `https://pollinations.ai{encodeURIComponent(txt)}?width=768&height=432&nologo=true&seed=${Date.now()}`;
      document.getElementById("mOut").innerHTML = type === "image"
        ? `<img src="${url}" style="width:100%; border-radius:12px;">`
        : `<div style="overflow:hidden; border-radius:12px; height:180px; border:1px solid #10b981;"><img src="${url}" style="width:100%; height:100%; object-fit:cover; animation:panV 7s infinite alternate;"></div><style>@keyframes panV{from{transform:scale(1)}to{transform:scale(1.16)}}</style>`;
    };
  };
})();
