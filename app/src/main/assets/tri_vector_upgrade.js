(function() {
  const FULL_SLICE_ART = {
    health: ["🩺", "💊", "🔬"],
    biz_estate: ["🏙️", "🏗️", "💵"],
    gps_nav: ["🚗", "🏨", "🏥"],
    education: ["🏫", "🎓", "📚"],
    media_ads: ["🛡️", "🔐", "📣"],
    smart_video: ["▶️", "🎵", "📺"],
    sports_world: ["🏆", "⚽", "📰"]
  };

  setInterval(() => {
    const grid = document.getElementById("tri_icons_grid");
    if (!grid || grid.dataset.fullArt === "1") return;
    const cards = grid.children;
    const keys = Object.keys(FULL_SLICE_ART);

    for (let i = 0; i < cards.length && i < keys.length; i++) {
      const svg = cards[i].querySelector("svg");
      const art = FULL_SLICE_ART[keys[i]];
      if (!svg || !art) continue;

      const paths = svg.querySelectorAll("path");
      if (paths.length < 3) continue;
      const c0 = paths[0].getAttribute("fill");
      const c1 = paths[1].getAttribute("fill");
      const c2 = paths[2].getAttribute("fill");
      const uid = "tri_clip_" + i;

      svg.setAttribute("viewBox", "0 0 120 120");
      svg.setAttribute("width", "76");
      svg.setAttribute("height", "76");

      svg.innerHTML = `
        <defs>
          <clipPath id="${uid}_0"><path d="M60,60 L60,4 A56,56 0 0,1 108.5,88 Z"/></clipPath>
          <clipPath id="${uid}_1"><path d="M60,60 L108.5,88 A56,56 0 0,1 11.5,88 Z"/></clipPath>
          <clipPath id="${uid}_2"><path d="M60,60 L11.5,88 A56,56 0 0,1 60,4 Z"/></clipPath>
        </defs>
        <!-- مثلث 1 مملوء بالكامل -->
        <g clip-path="url(#${uid}_0)">
          <rect width="120" height="120" fill="${c0}"/>
          <text x="84" y="48" font-size="38" text-anchor="middle" dominant-baseline="middle">${art[0]}</text>
        </g>
        <!-- مثلث 2 مملوء بالكامل -->
        <g clip-path="url(#${uid}_1)">
          <rect width="120" height="120" fill="${c1}"/>
          <text x="60" y="96" font-size="38" text-anchor="middle" dominant-baseline="middle">${art[1]}</text>
        </g>
        <!-- مثلث 3 مملوء بالكامل -->
        <g clip-path="url(#${uid}_2)">
          <rect width="120" height="120" fill="${c2}"/>
          <text x="36" y="48" font-size="38" text-anchor="middle" dominant-baseline="middle">${art[2]}</text>
        </g>
        <!-- خطوط الفصل البيضاء الحادة -->
        <path d="M60,60 L60,4 M60,60 L108.5,88 M60,60 L11.5,88" stroke="#ffffff" stroke-width="3" stroke-linecap="round"/>
        <circle cx="60" cy="60" r="10" fill="#ffffff" stroke="#cbd5e1" stroke-width="2"/>
      `;
    }
    grid.dataset.fullArt = "1";
  }, 250);
})();
