  window.flipNawaFan = function(id, e) {
    if (e) e.stopPropagation();
    const box = document.getElementById(id);
    if (!box) return;
    let idx = (parseInt(box.dataset.idx || "0", 10) + 1) % 3;
    box.dataset.idx = idx;
    const cards = box.querySelectorAll(".nawa-fcard");
    const tf = ["translateX(0px) rotate(0deg) scale(1)", "translateX(-32px) rotate(-13deg) scale(0.92)", "translateX(32px) rotate(13deg) scale(0.92)"];
    const zi =;
    for (let i = 0; i < 3; i++) {
      const s = (i - idx + 3) % 3;
      cards[i].style.transform = tf[s];
      cards[i].style.zIndex = zi[s];
      cards[i].style.opacity = s === 0 ? "1" : "0.88";
    }
  };

  setInterval(() => {
    const targetHeader = Array.from(document.querySelectorAll("div, span, h3")).find(el => el.textContent && el.textContent.includes("تطبيقات Nawa AI"));
    if (!targetHeader) return;
    const container = targetHeader.closest("div[style*='fixed'], aside, .drawer, #sideDrawer") || targetHeader.parentElement.parentElement;
    if (!container || document.getElementById("nawa_chinese_fan_list")) return;

    container.querySelectorAll("button, .drawer-item, div").forEach(el => {
      if (el !== targetHeader && !el.contains(targetHeader) && el.textContent && (
        el.textContent.includes("الملاحة والـ GPS") || el.textContent.includes("الطبابة والصحة") ||
        el.textContent.includes("المحاكم والمحاماة") || el.textContent.includes("الأساتذة والتعليم") ||
        el.textContent.includes("الرياضة والمباريات") || el.textContent.includes("مقاطع الفيديو") ||
        el.textContent.includes("الموسيقى والصوتيات") || el.textContent.includes("المكتبة العامة") ||
        el.textContent.includes("منبه المواعيد") || el.textContent.includes("الموجه العام")
      )) {
        const row = el.closest("button, .drawer-item") || el;
        if (row.id !== "nawa_chinese_fan_list") row.style.display = "none";
      }
    });

    const list = document.createElement("div");
    list.id = "nawa_chinese_fan_list";
    list.style.cssText = "display:flex;flex-direction:column;gap:10px;padding:10px 6px;direction:rtl;";
    list.innerHTML = DECKS.map((d, i) => {
      const fid = "nfan_" + i;
      const poses = [
        "transform:translateX(0px) rotate(0deg) scale(1);z-index:30;opacity:1;",
        "transform:translateX(-32px) rotate(-13deg) scale(0.92);z-index:20;opacity:0.88;",
        "transform:translateX(32px) rotate(13deg) scale(0.92);z-index:10;opacity:0.88;"
      ];
      const ch = d.cards.map((c, ci) => `
        <div class="nawa-fcard" style="position:absolute;width:66px;height:64px;border-radius:14px;background:${c.bg};box-shadow:0 4px 12px rgba(15,23,42,0.22);border:2px solid #fff;display:flex;flex-direction:column;align-items:center;justify-content:center;transition:all 0.3s ease;${poses[ci]}">
          <svg viewBox="0 0 64 56" width="42" height="36">${c.art}</svg>
          <span style="font-size:9px;font-weight:900;color:#fff;margin-top:-2px;">${c.label}</span>
        </div>`).join("");
      return `
        <div onclick="if(window.openTriModal)openTriModal('${d.key}')" style="background:#f8fafc;border:1px solid #cbd5e1;border-radius:16px;padding:8px 10px;display:flex;align-items:center;justify-content:space-between;cursor:pointer;min-height:74px;">
          <div style="flex:1;padding-left:6px;">
            <div style="font-size:12.5px;font-weight:900;color:#0f172a;line-height:1.3;">${d.title}</div>
            <div onclick="flipNawaFan('${fid}', event)" style="display:inline-block;margin-top:5px;font-size:10px;color:#2563eb;background:#eff6ff;padding:2px 8px;border-radius:8px;font-weight:bold;">↻ قلّب البطاقات</div>
          </div>
          <div id="${fid}" data-idx="0" ontouchend="flipNawaFan('${fid}', event)" style="position:relative;width:136px;height:68px;display:flex;align-items:center;justify-content:center;">
            ${ch}
          </div>
        </div>`;
    }).join("");
    targetHeader.parentElement.insertAdjacentElement("afterend", list);
  }, 300);
})();
