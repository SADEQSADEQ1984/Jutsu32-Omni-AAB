(function() {
  const DATA = [
    { k: "daily", t: "التاكسي والمطاعم والتسوق", c: ["#eab308", "#ef4444", "#2563eb"], l: ["تاكسي", "مطاعم", "تسوق"], i: ["🚕", "🍔", "🛒"] },
    { k: "health", t: "الطبابة والصحة", c: ["#0284c7", "#059669", "#7c3aed"], l: ["دكتور", "صيدلية", "مختبر"], i: ["🩺", "💊", "🔬"] },
    { k: "estate", t: "العقارات والمقاولون والاستثمار", c: ["#0369a1", "#ea580c", "#15803d"], l: ["عقارات", "مقاولون", "استثمار"], i: ["🏢", "🏗️", "💰"] },
    { k: "nav", t: "الملاحة ودليل الزائر", c: ["#1d4ed8", "#b45309", "#dc2626"], l: ["تجول", "فنادق", "مستشفيات"], i: ["🧭", "🏨", "🏥"] },
    { k: "edu", t: "الأساتذة والتعليم", c: ["#0284c7", "#4338ca", "#d97706"], l: ["مدارس", "جامعات", "مكتبة"], i: ["🏫", "🎓", "📚"] },
    { k: "ads", t: "الإعلام وحوكمة الإعلانات", c: ["#dc2626", "#0f172a", "#2563eb"], l: ["حوكمة", "حماية", "نشر"], i: ["🛡️", "🔐", "📢"] },
    { k: "vid", t: "الوسائط والفيديو الذكي", c: ["#dc2626", "#7c3aed", "#0284c7"], l: ["فيديو", "صوتيات", "بث"], i: ["🎬", "🎵", "📡"] },
    { k: "sport", t: "عالم الرياضة", c: ["#16a34a", "#dc2626", "#2563eb"], l: ["بطولات", "نتائج", "أخبار"], i: ["🏆", "⚽", "📰"] }
  ];

  window.rotateFan = function(id, ev) {
    if (ev) ev.stopPropagation();
    const el = document.getElementById(id);
    if (!el) return;
    const step = (Number(el.dataset.s || 0) + 1) % 3;
    el.dataset.s = step;
    const cards = el.children;
    const styles = [
      "translateX(0px) rotate(0deg) scale(1)",
      "translateX(-30px) rotate(-13deg) scale(0.92)",
      "translateX(30px) rotate(13deg) scale(0.92)"
    ];
    for (let idx = 0; idx < 3; idx++) {
      const pos = (idx - step + 3) % 3;
      cards[idx].style.transform = styles[pos];
      cards[idx].style.zIndex = String(30 - pos * 10);
    }
  };

  setInterval(() => {
    const hdr = Array.from(document.querySelectorAll("*")).find(e => e.children.length === 0 && e.textContent.includes("تطبيقات Nawa AI"));
    if (!hdr || document.getElementById("nawa_fan_box")) return;

    const parent = hdr.closest("div[style*='fixed'], aside, .drawer, #sideDrawer") || hdr.parentElement.parentElement;
    Array.from(parent.querySelectorAll("button, .drawer-item, div")).forEach(row => {
      if (row !== hdr && !row.contains(hdr) && row.children.length <= 3 && row.textContent.trim().length > 2) {
        if (!row.closest("#nawa_fan_box")) row.style.display = "none";
      }
    });

    const box = document.createElement("div");
    box.id = "nawa_fan_box";
    box.style.cssText = "display:flex;flex-direction:column;gap:10px;padding:10px 6px;direction:rtl;";

    DATA.forEach((d, idx) => {
      const fid = "fan_" + idx;
      const item = document.createElement("div");
      item.style.cssText = "background:#f8fafc;border:1px solid #cbd5e1;border-radius:16px;padding:8px 10px;display:flex;align-items:center;justify-content:space-between;min-height:74px;cursor:pointer;";
      item.onclick = () => { if (window.openTriModal) window.openTriModal(d.k); };

      const info = document.createElement("div");
      info.style.cssText = "flex:1;padding-left:6px;";
      info.innerHTML = `<div style="font-size:12.5px;font-weight:900;color:#0f172a;line-height:1.3;">${d.t}</div><span style="display:inline-block;margin-top:5px;font-size:10px;color:#2563eb;background:#eff6ff;padding:2px 8px;border-radius:8px;font-weight:bold;">↻ قلّب البطاقات</span>`;
      info.querySelector("span").onclick = (e) => window.rotateFan(fid, e);

      const deck = document.createElement("div");
      deck.id = fid;
      deck.dataset.s = "0";
      deck.style.cssText = "position:relative;width:132px;height:66px;display:flex;align-items:center;justify-content:center;";
      deck.ontouchend = (e) => window.rotateFan(fid, e);

      const initPos = [
        "translateX(0px) rotate(0deg) scale(1)",
        "translateX(-30px) rotate(-13deg) scale(0.92)",
        "translateX(30px) rotate(13deg) scale(0.92)"
      ];

      for (let c = 0; c < 3; c++) {
        const card = document.createElement("div");
        card.style.cssText = `position:absolute;width:62px;height:62px;border-radius:14px;background:${d.c[c]};border:2px solid #fff;box-shadow:0 4px 10px rgba(0,0,0,0.2);display:flex;flex-direction:column;align-items:center;justify-content:center;transition:all 0.3s ease;transform:${initPos[c]};z-index:${30 - c * 10};`;
        card.innerHTML = `<span style="font-size:24px;line-height:1;">${d.i[c]}</span><span style="font-size:9px;font-weight:900;color:#fff;margin-top:2px;">${d.l[c]}</span>`;
        deck.appendChild(card);
      }

      item.appendChild(info);
      item.appendChild(deck);
      box.appendChild(item);
    });

    hdr.parentElement.insertAdjacentElement("afterend", box);
  }, 250);
})();
