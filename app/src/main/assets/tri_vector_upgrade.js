(function() {
  const ART_SLICES = {
    daily_life: [
      '<g transform="translate(65,24)"><rect x="2" y="14" width="32" height="13" rx="4" fill="#fef08a"/><path d="M7,14 L11,6 H25 L29,14 Z" fill="#ffffff"/><circle cx="9" cy="27" r="4.5" fill="#0f172a"/><circle cx="27" cy="27" r="4.5" fill="#0f172a"/></g>',
      '<g transform="translate(42,74)"><path d="M4,12 C4,4 32,4 32,12 Z" fill="#fde047"/><rect x="2" y="13" width="32" height="3" rx="1.5" fill="#4ade80"/><rect x="3" y="17" width="30" height="4" rx="2" fill="#78350f"/><path d="M4,22 H32 C32,26 4,26 4,22 Z" fill="#facc15"/></g>',
      '<g transform="translate(18,24)"><path d="M4,6 H10 L14,22 H29 L32,10 H12" fill="none" stroke="#ffffff" stroke-width="3" stroke-linecap="round"/><circle cx="15" cy="27" r="3" fill="#fde047"/><circle cx="27" cy="27" r="3" fill="#fde047"/></g>'
    ],
    health: [
      '<g transform="translate(66,22)"><path d="M8,6 V15 A8,8 0 0,0 24,15 V6" fill="none" stroke="#ffffff" stroke-width="3"/><circle cx="26" cy="19" r="4.5" fill="#fde047"/></g>',
      '<g transform="translate(44,74)"><rect x="4" y="8" width="28" height="13" rx="6.5" transform="rotate(-28 18 14)" fill="#ffffff"/><path d="M16,8 L26,2 A6.5,6.5 0 0,1 32,13 L22,19 Z" fill="#fde047"/></g>',
      '<g transform="translate(18,22)"><path d="M18,5 L24,11 L16,19 L10,13 Z" fill="#ffffff"/><rect x="8" y="27" width="20" height="4" rx="2" fill="#fde047"/></g>'
    ],
    biz_estate: [
      '<g transform="translate(66,20)"><rect x="6" y="4" width="16" height="28" rx="2" fill="#ffffff"/><rect x="22" y="12" width="10" height="20" rx="1.5" fill="#bae6fd"/></g>',
      '<g transform="translate(43,74)"><path d="M5,20 A12,11 0 0,1 29,20 Z" fill="#fde047"/><rect x="3" y="20" width="28" height="3.5" rx="1.5" fill="#ffffff"/></g>',
      '<g transform="translate(18,22)"><circle cx="17" cy="17" r="12" fill="#fde047" stroke="#ffffff" stroke-width="2"/><text x="17" y="22" font-size="15" font-weight="900" fill="#14532d" text-anchor="middle">$</text></g>'
    ],
    gps_nav: [
      '<g transform="translate(66,22)"><circle cx="17" cy="17" r="12" fill="none" stroke="#ffffff" stroke-width="2.5"/><polygon points="17,8 22,19 17,16 12,19" fill="#fde047"/></g>',
      '<g transform="translate(44,73)"><rect x="6" y="6" width="22" height="22" rx="2" fill="#ffffff"/><text x="17" y="21" font-size="13" font-weight="900" fill="#b45309" text-anchor="middle">H</text></g>',
      '<g transform="translate(18,22)"><rect x="5" y="5" width="24" height="24" rx="5" fill="#ffffff"/><path d="M15,10 H19 V15 H24 V19 H19 V24 H15 V19 H10 V15 H15 Z" fill="#dc2626"/></g>'
    ],
    education: [
      '<g transform="translate(65,22)"><polygon points="17,4 31,13 3,13" fill="#fde047"/><rect x="6" y="13" width="22" height="16" fill="#ffffff"/></g>',
      '<g transform="translate(42,74)"><polygon points="18,4 33,11 18,18 3,11" fill="#ffffff"/><path d="M9,14 V21 C9,24 27,24 27,21 V14" fill="#c7d2fe"/></g>',
      '<g transform="translate(18,22)"><path d="M4,8 Q17,5 17,10 Q17,5 30,8 V26 Q17,23 17,28 Q17,23 4,26 Z" fill="#ffffff"/></g>'
    ],
    media_ads: [
      '<g transform="translate(66,21)"><path d="M17,3 L29,8 V16 C29,23 17,29 17,29 C17,29 5,23 5,16 V8 Z" fill="#ffffff"/><polyline points="12,16 16,20 23,12" fill="none" stroke="#dc2626" stroke-width="3"/></g>',
      '<g transform="translate(44,74)"><rect x="7" y="13" width="20" height="14" rx="3" fill="#38bdf8"/><path d="M11,13 V9 A6,6 0 0,1 23,9 V13" fill="none" stroke="#ffffff" stroke-width="2.8"/></g>',
      '<g transform="translate(18,22)"><path d="M6,14 H12 L24,7 V25 L12,18 H6 Z" fill="#ffffff"/></g>'
    ],
    smart_video: [
      '<g transform="translate(65,22)"><rect x="3" y="6" width="28" height="20" rx="5" fill="#ffffff"/><polygon points="14,11 23,16 14,21" fill="#dc2626"/></g>',
      '<g transform="translate(44,74)"><circle cx="11" cy="23" r="4.5" fill="#fde047"/><path d="M15,23 V8 L28,5 V20" fill="none" stroke="#ffffff" stroke-width="3"/></g>',
      '<g transform="translate(18,22)"><circle cx="17" cy="17" r="4.5" fill="#fde047"/><circle cx="17" cy="17" r="11" fill="none" stroke="#ffffff" stroke-width="2.5"/></g>'
    ],
    sports_world: [
      '<g transform="translate(66,21)"><path d="M9,6 H25 V14 A8,8 0 0,1 9,14 Z" fill="#fde047"/><rect x="15" y="22" width="4" height="5" fill="#ffffff"/><rect x="11" y="27" width="12" height="3" fill="#ffffff"/></g>',
      '<g transform="translate(44,74)"><circle cx="17" cy="17" r="12" fill="#ffffff"/><polygon points="17,11 22,15 20,21 14,21 12,15" fill="#0f172a"/></g>',
      '<g transform="translate(18,22)"><rect x="6" y="5" width="22" height="24" rx="2.5" fill="#ffffff"/><rect x="10" y="9" width="14" height="5" fill="#2563eb"/></g>'
    ]
  };
  setInterval(() => {
    const grid = document.getElementById("tri_icons_grid");
    if (!grid || grid.dataset.storeArt === "1") return;
    const cards = grid.children;
    const keys = Object.keys(ART_SLICES);
    for (let i = 0; i < cards.length && i < keys.length; i++) {
      const svg = cards[i].querySelector("svg");
      const art = ART_SLICES[keys[i]];
      if (!svg || !art) continue;
      const paths = svg.querySelectorAll("path");
      if (paths.length < 3) continue;
      const c0 = paths[0].getAttribute("fill");
      const c1 = paths[1].getAttribute("fill");
      const c2 = paths[2].getAttribute("fill");
      svg.setAttribute("viewBox", "0 0 120 120");
      svg.setAttribute("width", "78");
      svg.setAttribute("height", "78");
      svg.innerHTML = `<path d="M60,60 L60,4 A56,56 0 0,1 108.5,88 Z" fill="${c0}" stroke="#fff" stroke-width="3"/><path d="M60,60 L108.5,88 A56,56 0 0,1 11.5,88 Z" fill="${c1}" stroke="#fff" stroke-width="3"/><path d="M60,60 L11.5,88 A56,56 0 0,1 60,4 Z" fill="${c2}" stroke="#fff" stroke-width="3"/>${art[0]}${art[1]}${art[2]}<circle cx="60" cy="60" r="9" fill="#fff" stroke="#cbd5e1" stroke-width="2"/>`;
    }
    grid.dataset.storeArt = "1";
  }, 250);
})();
