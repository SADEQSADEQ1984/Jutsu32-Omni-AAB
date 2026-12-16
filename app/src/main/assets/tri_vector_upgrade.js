(function() {
  const B = "https://https://https://unsplash.com";
  const P = "?w=240&q=80";
  const SECTORS = [
    { key: "daily_life", title: "التاكسي والمطاعم والتسوق", items: [
      { label: "تاكسي", img: B + "1549317661-bd32c8ce0db2" + P, fb: "#ca8a04" },
      { label: "مطاعم", img: B + "1550547660-d9450f859349" + P, fb: "#dc2626" },
      { label: "تسوق", img: B + "1607082348824-0a96f2a4b9da" + P, fb: "#2563eb" }
    ]},
    { key: "health", title: "الطبابة والصحة", items: [
      { label: "دكتور", img: B + "1576091160399-112ba8d25d1d" + P, fb: "#0284c7" },
      { label: "صيدلية", img: B + "1587854692152-cbe660dbde88" + P, fb: "#059669" },
      { label: "مختبر", img: B + "1579154204601-01588f351e67" + P, fb: "#7c3aed" }
    ]},
    { key: "biz_estate", title: "العقارات والمقاولون والاستثمار", items: [
      { label: "عقارات", img: B + "1560518883-ce09059eeffa" + P, fb: "#0369a1" },
      { label: "مقاولون", img: B + "1504307651254-35680f356dfd" + P, fb: "#ea580c" },
      { label: "استثمار", img: B + "1611974789855-9c2a0a7236a3" + P, fb: "#15803d" }
    ]},
    { key: "gps_nav", title: "الملاحة ودليل الزائر", items: [
      { label: "تجول", img: B + "1524661135-423995f22d0b" + P, fb: "#1d4ed8" },
      { label: "فنادق", img: B + "1566073771259-6a8506099945" + P, fb: "#b45309" },
      { label: "مستشفيات", img: B + "1519494026892-80bbd2d6fd0d" + P, fb: "#b91c1c" }
    ]},
    { key: "education", title: "الأساتذة والتعليم", items: [
      { label: "مدارس", img: B + "1580582932707-520aed937b7b" + P, fb: "#0284c7" },
      { label: "جامعات", img: B + "1523050854058-8df90110c9f1" + P, fb: "#4338ca" },
      { label: "مكتبة", img: B + "1507842217343-583bb7270b66" + P, fb: "#d97706" }
    ]},
    { key: "media_ads", title: "الإعلام وحوكمة الإعلانات", items: [
      { label: "حوكمة", img: B + "1460925895917-afdab827c52f" + P, fb: "#dc2626" },
      { label: "أمن سيبراني", img: B + "1550751827-4bd374c3f58b" + P, fb: "#0f172a" },
      { label: "إعلانات", img: B + "1533750349088-cd871a92f312" + P, fb: "#2563eb" }
    ]},
    { key: "smart_video", title: "الوسائط والفيديو الذكي", items: [
      { label: "فيديو AI", img: B + "1536240478700-b869070f9279" + P, fb: "#dc2626" },
      { label: "صوتيات", img: B + "1511671782779-c97d3d27a1d4" + P, fb: "#7c3aed" },
      { label: "بث مباشر", img: B + "1598488035139-bdbb2231ce04" + P, fb: "#0284c7" }
    ]},
    { key: "sports_world", title: "عالم الرياضة", items: [
      { label: "بطولات", img: B + "1579952363873-27f3bade9f55" + P, fb: "#16a34a" },
      { label: "مباريات", img: B + "1508098682722-e99c43a406b2" + P, fb: "#dc2626" },
      { label: "أخبار", img: B + "1504711434969-e33886168f5c" + P, fb: "#2563eb" }
    ]}
  ];
  window.toggleHorizontalSquares = function(rowId, ev) {
    if (ev) ev.stopPropagation();
    const row = document.getElementById(rowId);
    if (!row) return;
    const titleBox = row.querySelector(".sec-title-box");
    const stage = row.querySelector(".fan-stage");
    const cards = stage.querySelectorAll(".morph-card");
    const inners = stage.querySelectorAll(".morph-inner");
    const isOpen = row.dataset.open === "1";

    if (!isOpen) {
      row.dataset.open = "1";
      titleBox.style.display = "none";
      stage.style.width = "100%";
      stage.style.height = "78px";
      const xOffsets = [78, 0, -78];
      cards.forEach((c, i) => {
        c.style.width = "70px";
        c.style.height = "70px";
        c.style.borderRadius = "14px";
        c.style.transform = "translateX(" + xOffsets[i] + "px) rotate(0deg) scale(1)";
        c.style.zIndex = "30";
        inners[i].style.width = "100%";
        inners[i].style.height = "100%";
        inners[i].style.margin = "0";
        inners[i].style.transform = "rotate(0deg)";
      });
    } else {
      row.dataset.open = "0";
      titleBox.style.display = "block";
      stage.style.width = "162px";
      stage.style.height = "68px";
      const folded = [
        "translateX(22px) rotate(58deg) scale(0.92)",
        "translateX(0px) rotate(45deg) scale(1)",
        "translateX(-22px) rotate(32deg) scale(0.92)"
      ];
      cards.forEach((c, i) => {
        c.style.width = "50px";
        c.style.height = "50px";
        c.style.borderRadius = "11px";
        c.style.transform = folded[i];
        c.style.zIndex = String(30 - i * 10);
        inners[i].style.width = "142%";
        inners[i].style.height = "142%";
        inners[i].style.margin = "-21% 0 0 -21%";
        inners[i].style.transform = "rotate(-45deg)";
      });
    }
  };

  setInterval(() => {
    const grid = document.getElementById("tri_icons_grid");
    if (!grid || grid.dataset.realPhotos === "1") return;
    grid.style.cssText = "display:flex;flex-direction:column;gap:11px;padding:6px 4px;direction:rtl;";
    grid.innerHTML = SECTORS.map((sec, idx) => {
      const rowId = "prow_" + idx;
      const folded = [
        "transform:translateX(22px) rotate(58deg) scale(0.92);z-index:10;",
        "transform:translateX(0px) rotate(45deg) scale(1);z-index:30;",
        "transform:translateX(-22px) rotate(32deg) scale(0.92);z-index:20;"
      ];
      const cardsHtml = sec.items.map((it, i) => `
        <div class="morph-card"
          onclick="if(document.getElementById('${rowId}').dataset.open==='1'){event.stopPropagation();if(window.openTriModal){openTriModal('${sec.key}');setTimeout(()=>selectTriSlice('${sec.key}',${i}),60);}}"
          style="position:absolute;width:50px;height:50px;border-radius:11px;background:${it.fb};border:2px solid #ffffff;box-shadow:0 4px 12px rgba(15,23,42,0.25);overflow:hidden;transition:all 0.35s ease;${folded[i]}">
          <div class="morph-inner" style="width:142%;height:142%;margin:-21% 0 0 -21%;transform:rotate(-45deg);position:relative;display:flex;align-items:flex-end;justify-content:center;transition:all 0.35s ease;">
            <img src="${it.img}" style="position:absolute;inset:0;width:100%;height:100%;object-fit:cover;">
            <span style="position:relative;z-index:2;width:100%;background:linear-gradient(transparent,rgba(0,0,0,0.85));color:#fff;font-size:8.5px;font-weight:900;text-align:center;padding:6px 2px 8px;">${it.label}</span>
          </div>
        </div>`).join("");
      return `
        <div id="${rowId}" data-open="0" onclick="toggleHorizontalSquares('${rowId}', event)"
          style="background:#f8fafc;border:1px solid #cbd5e1;border-radius:18px;padding:10px 12px;display:flex;align-items:center;justify-content:space-between;min-height:86px;cursor:pointer;overflow:hidden;">
          <div class="sec-title-box" style="flex:1;padding-left:6px;">
            <div style="font-size:12.5px;font-weight:900;color:#0f172a;line-height:1.3;">${sec.title}</div>
            <div style="font-size:10px;color:#2563eb;margin-top:4px;font-weight:bold;">المس لفتح المربعات ❖</div>
          </div>
          <div class="fan-stage" style="position:relative;width:162px;height:68px;display:flex;align-items:center;justify-content:center;transition:all 0.3s ease;">
            ${cardsHtml}
          </div>
        </div>`;
    }).join("");
    grid.dataset.realPhotos = "1";
  }, 250);
})();
