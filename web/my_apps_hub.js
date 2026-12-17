(function() {
  const CATALOG = [
    { name: "Onshape 3D CAD", url: "https://onshape.com", icon: "🧊" },
    { name: "AutoCAD Web", url: "https://autocad.com", icon: "📐" },
    { name: "Tinkercad 3D", url: "https://tinkercad.com", icon: "⚙️" },
    { name: "GeoGebra 3D", url: "https://geogebra.org", icon: "🌐" },
    { name: "Falstad Circuit", url: "https://falstad.com", icon: "⚡" },
    { name: "WolframAlpha", url: "https://wolframalpha.com", icon: "⚛️" }
  ];

  window.openMyAppsModal = function() {
    let modal = document.getElementById("nawaMyAppsModal");
    if (modal) { modal.remove(); return; }
    const saved = JSON.parse(localStorage.getItem("NAWA_24_SLOTS") || "[]");
    const base = [
      { name: "استوديو الفيديو", icon: "🎬", fn: () => window.openMediaStudioModal && window.openMediaStudioModal() },
      { name: "المُعلّم الصوتي", icon: "📞", fn: () => document.getElementById("nawaStartCallBtn")?.click() },
      { name: "Monte Carlo", icon: "🎲", fn: () => window.openNawaSimulator && window.openNawaSimulator("montecarlo") },
      { name: "مختبر CAD", icon: "📐", fn: () => window.openNawaSimulator && window.openNawaSimulator("cad") }
    ];
    const slots = [...base, ...saved];
    while (slots.length < 24) slots.push({ empty: true });

    modal = document.createElement("div");
    modal.id = "nawaMyAppsModal";
    modal.style.cssText = "position:fixed; inset:0; z-index:10000; background:rgba(3,7,18,0.9); backdrop-filter:blur(16px); display:flex; align-items:center; justify-content:center; padding:12px; direction:rtl; font-family:sans-serif; color:#fff;";
    const grid = slots.slice(0, 24).map((s, i) => s.empty
      ? `<div class="addSlotBtn" style="background:rgba(30,41,59,0.5); border:1px dashed #38bdf8; border-radius:12px; height:68px; display:flex; flex-direction:column; align-items:center; justify-content:center; cursor:pointer; color:#38bdf8;"><b>+</b><span style="font-size:10px;">إضافة</span></div>`
      : `<div class="runSlotBtn" data-i="${i}" style="background:#0f172a; border:1px solid #38bdf8; border-radius:12px; height:68px; display:flex; flex-direction:column; align-items:center; justify-content:center; cursor:pointer; padding:4px; text-align:center;"><span style="font-size:20px;">${s.icon}</span><span style="font-size:10px; margin-top:3px;">${s.name}</span></div>`
    ).join("");

    modal.innerHTML = `<div style="background:#0f172a; border:1px solid #38bdf8; border-radius:20px; width:100%; max-width:440px; max-height:85vh; overflow-y:auto; padding:14px;"><div style="display:flex; justify-content:space-between; margin-bottom:10px;"><b style="color:#38bdf8;">💠 بوابة التطبيقات (24 خانة)</b><button id="cls24" style="background:#ef4444; border:none; color:#fff; border-radius:50%; width:26px; height:26px;">✕</button></div><div style="display:grid; grid-template-columns:repeat(4,1fr); gap:7px;">${grid}</div></div>`;
    document.body.appendChild(modal);
    document.getElementById("cls24").onclick = () => modal.remove();
    modal.querySelectorAll(".runSlotBtn").forEach(el => el.onclick = () => {
      const item = slots[parseInt(el.dataset.i)]; modal.remove();
      if (item.fn) item.fn(); else if (item.url) window.open(item.url, "_blank");
    });
    modal.querySelectorAll(".addSlotBtn").forEach(el => el.onclick = () => {
      const choice = prompt("اختر رقم البرنامج أو اكتب اسمه ورابطه:\n1- Onshape 3D CAD\n2- AutoCAD Web\n3- Tinkercad 3D\n4- GeoGebra 3D\n5- Falstad Circuit\n6- WolframAlpha");
      const idx = parseInt(choice) - 1;
      const s = JSON.parse(localStorage.getItem("NAWA_24_SLOTS") || "[]");
      if (CATALOG[idx]) s.push(CATALOG[idx]);
      else if (choice && choice.includes("http")) s.push({ name: "أداة خارجية", url: choice.trim(), icon: "🌐" });
      else return;
      localStorage.setItem("NAWA_24_SLOTS", JSON.stringify(s));
      modal.remove(); window.openMyAppsModal();
    });
  };
})();

setTimeout(() => {
  document.querySelectorAll("button, div").forEach(el => {
    if (el.innerText && el.innerText.includes("التطبيقات") && el.offsetWidth < 60) {
      el.onclick = (e) => { e.stopPropagation(); window.openMyAppsModal && window.openMyAppsModal(); };
    }
  });
}, 800);
