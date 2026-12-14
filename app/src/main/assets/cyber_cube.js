// Nawa AI • Jutsu-32 Interactive 6-Face 3D Command Cube
(function() {
  const st = document.createElement("style");
  st.textContent = `
    .j32-cube-wrap { position: fixed; bottom: 112px; left: 16px; width: 76px; height: 76px; z-index: 9990; display: flex; align-items: center; justify-content: center; }
    .j32-orbit { position: absolute; inset: -6px; border-radius: 50%; border: 2px dashed rgba(29,78,216,0.45); pointer-events: none; transition: transform 0.5s ease; }
    .j32-scene { width: 54px; height: 54px; perspective: 240px; cursor: pointer; }
    .j32-cube { width: 100%; height: 100%; position: relative; transform-style: preserve-3d; transition: transform 0.55s cubic-bezier(.2,.8,.2,1); }
    .j32-face { position: absolute; width: 54px; height: 54px; border-radius: 12px; background: linear-gradient(135deg, #ffffff, #eff6ff); border: 1.5px solid #1d4ed8; box-shadow: 0 4px 12px rgba(29,78,216,0.18); display: flex; flex-direction: column; align-items: center; justify-content: center; font-family: sans-serif; color: #0f172a; backface-visibility: hidden; user-select: none; }
    .j32-face b { font-size: 16px; line-height: 1.1; }
    .j32-face span { font-size: 9px; font-weight: 800; color: #1d4ed8; margin-top: 2px; }
    .j32-spin-btn { position: absolute; right: -10px; bottom: -4px; width: 24px; height: 24px; border-radius: 50%; background: #1d4ed8; color: #fff; border: 2px solid #fff; font-size: 12px; display: flex; align-items: center; justify-content: center; cursor: pointer; box-shadow: 0 2px 6px rgba(0,0,0,0.2); z-index: 9992; }
  `;
  document.head.appendChild(st);

  const faces = [
    { icon: "🌐", label: "ترجمة", mode: "TRANSLATE", rot: "rotateY(0deg) translateZ(27px)", view: "rotateX(0deg) rotateY(0deg)" },
    { icon: "🎯", label: "قرار", mode: "DECISION_SIM", rot: "rotateY(90deg) translateZ(27px)", view: "rotateX(0deg) rotateY(-90deg)" },
    { icon: "🔍", label: "تحليل", mode: "RESEARCH", rot: "rotateY(180deg) translateZ(27px)", view: "rotateX(0deg) rotateY(-180deg)" },
    { icon: "📢", label: "إعلان", mode: "AD_STUDIO", rot: "rotateY(-90deg) translateZ(27px)", view: "rotateX(0deg) rotateY(90deg)" },
    { icon: "💼", label: "وظيفة", mode: "JOB_MATCH", rot: "rotateX(90deg) translateZ(27px)", view: "rotateX(-90deg) rotateY(0deg)" },
    { icon: "🛡️", label: "ختم", mode: "CYBER_SEAL", rot: "rotateX(-90deg) translateZ(27px)", view: "rotateX(90deg) rotateY(0deg)" }
  ];

  let idx = 0, orbitDeg = 0;
  const wrap = document.createElement("div");
  wrap.className = "j32-cube-wrap";
  wrap.innerHTML = `
    <div class="j32-orbit" id="j32Orbit"></div>
    <div class="j32-scene" id="j32Scene" title="اضغط لتشغيل الأمر الحالي">
      <div class="j32-cube" id="j32Cube">
        ${faces.map(f => `<div class="j32-face" style="transform:${f.rot}"><b>${f.icon}</b><span>${f.label}</span></div>`).join("")}
      </div>
    </div>
    <button class="j32-spin-btn" id="j32Spin" title="تدوير المكعب">↻</button>
  `;
  document.body.appendChild(wrap);

  const cube = document.getElementById("j32Cube");
  const orbit = document.getElementById("j32Orbit");

  const rotateNext = (e) => {
    if (e) e.stopPropagation();
    idx = (idx + 1) % faces.length;
    orbitDeg += 60;
    cube.style.transform = faces[idx].view;
    orbit.style.transform = `rotate(${orbitDeg}deg)`;
  };

  document.getElementById("j32Spin").onclick = rotateNext;

  // دعم السحب بالإصبع لتدوير المكعب
  let startX = 0;
  wrap.addEventListener("touchstart", e => { startX = e.touches[0].clientX; }, { passive: true });
  wrap.addEventListener("touchend", e => {
    if (Math.abs(e.changedTouches[0].clientX - startX) > 20) rotateNext();
  });

  // فتح المحرك المختص عند النقر على الوجه الظاهر
  document.getElementById("j32Scene").onclick = () => {
    document.getElementById("dockToolsBtn")?.click();
    const sel = document.getElementById("nawaToolMode");
    if (sel) sel.value = faces[idx].mode;
  };
})();
