(function() {
  const DECKS = [
    { key: "daily_life", title: "التاكسي والمطاعم والتسوق", cards: [
      { label: "تاكسي", bg: "linear-gradient(135deg,#facc15,#ca8a04)", art: '<rect x="10" y="24" width="44" height="16" rx="5" fill="#fff"/><path d="M16,24 L21,14 H43 L48,24 Z" fill="#fef08a"/><circle cx="19" cy="40" r="5.5" fill="#0f172a"/><circle cx="45" cy="40" r="5.5" fill="#0f172a"/>' },
      { label: "مطاعم", bg: "linear-gradient(135deg,#f87171,#dc2626)", art: '<path d="M14,26 C14,14 50,14 50,26 Z" fill="#fde047"/><rect x="12" y="27" width="40" height="4" rx="2" fill="#4ade80"/><rect x="13" y="32" width="38" height="5" rx="2" fill="#451a03"/><path d="M14,38 H50 C50,44 14,44 14,38 Z" fill="#facc15"/>' },
      { label: "تسوق", bg: "linear-gradient(135deg,#60a5fa,#2563eb)", art: '<path d="M12,16 H20 L25,36 H45 L49,21 H22" fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round"/><circle cx="26" cy="43" r="4" fill="#fde047"/><circle cx="43" cy="43" r="4" fill="#fde047"/>' }
    ]},
    { key: "health", title: "الطبابة والصحة", cards: [
      { label: "دكتور", bg: "linear-gradient(135deg,#38bdf8,#0284c7)", art: '<path d="M20,14 V26 A12,12 0 0,0 44,26 V14" fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round"/><circle cx="46" cy="32" r="6" fill="#fde047"/>' },
      { label: "صيدلية", bg: "linear-gradient(135deg,#34d399,#059669)", art: '<rect x="14" y="22" width="36" height="16" rx="8" transform="rotate(-25 32 30)" fill="#fff"/><path d="M30,22 L44,15 A8,8 0 0,1 51,29 L37,36 Z" fill="#fde047"/>' },
      { label: "مختبر", bg: "linear-gradient(135deg,#a78bfa,#7c3aed)", art: '<path d="M32,12 L42,22 L30,34 L20,24 Z" fill="#fff"/><rect x="16" y="42" width="32" height="5" rx="2.5" fill="#fde047"/>' }
    ]},
    { key: "biz_estate", title: "العقارات والمقاولون والاستثمار", cards: [
      { label: "عقارات", bg: "linear-gradient(135deg,#38bdf8,#0369a1)", art: '<rect x="16" y="12" width="18" height="36" rx="2" fill="#fff"/><rect x="34" y="22" width="14" height="26" rx="2" fill="#bae6fd"/>' },
      { label: "مقاولون", bg: "linear-gradient(135deg,#fb923c,#ea580c)", art: '<path d="M14,34 A18,16 0 0,1 50,34 Z" fill="#fde047"/><rect x="10" y="34" width="44" height="5" rx="2" fill="#fff"/>' },
      { label: "استثمار", bg: "linear-gradient(135deg,#4ade80,#15803d)", art: '<circle cx="32" cy="30" r="16" fill="#fde047" stroke="#fff" stroke-width="3"/><text x="32" y="36" font-size="20" font-weight="900" fill="#14532d" text-anchor="middle">$</text>' }
    ]},
    { key: "gps_nav", title: "الملاحة ودليل الزائر", cards: [
      { label: "تجول صوتي", bg: "linear-gradient(135deg,#38bdf8,#1d4ed8)", art: '<circle cx="32" cy="30" r="16" fill="none" stroke="#fff" stroke-width="3"/><polygon points="32,17 40,35 32,30 24,35" fill="#fde047"/>' },
      { label: "فنادق", bg: "linear-gradient(135deg,#fbbf24,#b45309)", art: '<rect x="16" y="14" width="32" height="32" rx="4" fill="#fff"/><text x="32" y="36" font-size="20" font-weight="900" fill="#b45309" text-anchor="middle">H</text>' },
      { label: "مستشفيات", bg: "linear-gradient(135deg,#f87171,#b91c1c)", art: '<rect x="14" y="12" width="36" height="36" rx="7" fill="#fff"/><path d="M29,19 H35 V27 H43 V33 H35 V41 H29 V33 H21 V27 H29 Z" fill="#dc2626"/>' }
    ]},
    { key: "education", title: "الأساتذة والتعليم", cards: [
      { label: "مدارس", bg: "linear-gradient(135deg,#38bdf8,#0284c7)", art: '<polygon points="32,12 50,24 14,24" fill="#fde047"/><rect x="18" y="24" width="28" height="22" fill="#fff"/>' },
      { label: "جامعات", bg: "linear-gradient(135deg,#818cf8,#4338ca)", art: '<polygon points="32,12 52,22 32,32 12,22" fill="#fff"/><path d="M20,27 V36 C20,40 44,40 44,36 V27" fill="#c7d2fe"/>' },
      { label: "مكتبة علمية", bg: "linear-gradient(135deg,#fbbf24,#d97706)", art: '<path d="M14,18 Q32,13 32,20 Q32,13 50,18 V42 Q32,37 32,44 Q32,37 14,42 Z" fill="#fff"/>' }
    ]},
    { key: "media_ads", title: "الإعلام وحوكمة الإعلانات", cards: [
      { label: "حوكمة", bg: "linear-gradient(135deg,#f87171,#dc2626)", art: '<path d="M32,11 L48,18 V29 C48,39 32,48 32,48 C32,48 16,39 16,29 V18 Z" fill="#fff"/><polyline points="24,29 30,35 40,23" fill="none" stroke="#dc2626" stroke-width="4"/>' },
      { label: "حماية", bg: "linear-gradient(135deg,#334155,#0f172a)", art: '<rect x="18" y="26" width="28" height="20" rx="4" fill="#38bdf8"/><path d="M23,26 V20 A9,9 0 0,1 41,20 V26" fill="none" stroke="#fff" stroke-width="3.5"/>' },
      { label: "نشر", bg: "linear-gradient(135deg,#60a5fa,#2563eb)", art: '<path d="M16,26 H24 L40,16 V42 L24,32 H16 Z" fill="#fff"/>' }
    ]},
    { key: "smart_video", title: "الوسائط والفيديو الذكي", cards: [
      { label: "فيديو AI", bg: "linear-gradient(135deg,#f87171,#dc2626)", art: '<rect x="12" y="16" width="40" height="28" rx="6" fill="#fff"/><polygon points="27,23 39,30 27,37" fill="#dc2626"/>' },
      { label: "صوتيات", bg: "linear-gradient(135deg,#a78bfa,#7c3aed)", art: '<circle cx="22" cy="40" r="6" fill="#fde047"/><path d="M28,40 V17 L44,13 V36" fill="none" stroke="#fff" stroke-width="4"/>' },
      { label: "بث مباشر", bg: "linear-gradient(135deg,#38bdf8,#0284c7)", art: '<circle cx="32" cy="30" r="6" fill="#fde047"/><circle cx="32" cy="30" r="15" fill="none" stroke="#fff" stroke-width="3"/>' }
    ]},
    { key: "sports_world", title: "عالم الرياضة", cards: [
      { label: "بطولات", bg: "linear-gradient(135deg,#4ade80,#16a34a)", art: '<path d="M20,14 H44 V25 A12,12 0 0,1 20,25 Z" fill="#fde047"/><rect x="29" y="37" width="6" height="7" fill="#fff"/><rect x="23" y="44" width="18" height="4" fill="#fff"/>' },
      { label: "نتائج", bg: "linear-gradient(135deg,#f87171,#dc2626)", art: '<circle cx="32" cy="30" r="16" fill="#fff"/><polygon points="32,21 40,27 37,37 27,37 24,27" fill="#0f172a"/>' },
      { label: "أخبار", bg: "linear-gradient(135deg,#60a5fa,#2563eb)", art: '<rect x="16" y="13" width="32" height="34" rx="4" fill="#fff"/><rect x="21" y="19" width="22" height="7" fill="#2563eb"/>' }
    ]}
  ];
  window.flipNawaFan = function(id, e) {
    if (e) e.stopPropagation();
    const box = document.getElementById(id);
    if (!box) return;
    let idx = (parseInt(box.dataset.idx || "0", 10) + 1) % 3;
    box.dataset.idx = idx;
    const cards = box.querySelectorAll(".nawa-fcard");
    const tf = ["translateX(0px) rotate(0deg) scale(1)", "translateX(-32px) rotate(-13deg) scale(0.92)", "translateX(32px) rotate(13deg) scale(0.92)"];
    const zi = [30, 20, 10];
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
