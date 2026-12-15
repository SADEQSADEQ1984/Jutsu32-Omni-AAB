(function() {
  const SECTORS_DATA = {
    health: {
      title: "الطبابة والصحة",
      oldLabels: ["الطبابة والصحة"],
      slices: [
        { label: "دكتور", color: "#2563eb", apps: [
          { name: "دليل العراق الطبي", scheme: "daliliraq://doctors", web: "https://dalil-iraq.com" },
          { name: "طبيب العراق (Tabib IQ)", scheme: "tabibiq://open", web: "https://tabib-iq.com" }
        ]},
        { label: "صيدلية", color: "#059669", apps: [
          { name: "طبيبي (فحص وطلب دواء)", scheme: "tabibi://pharmacy", web: "https://tabibi.clinic" }
        ]},
        { label: "مختبر", color: "#7c3aed", apps: [
          { name: "مختبرات دليل العراق", scheme: "daliliraq://labs", web: "https://dalil-iraq.com" }
        ]}
      ]
    },
    biz_estate: {
      title: "العقارات والمقاولون والاستثمار",
      oldLabels: ["الهندسة والطاقة"],
      slices: [
        { label: "مكاتب عقارات", color: "#0284c7", apps: [
          { name: "تطبيق بيتي (Baity)", scheme: "baity://open", web: "https://ibaity.com" },
          { name: "منصة هوملي (Homele)", scheme: "homele://open", web: "https://homele.com" }
        ]},
        { label: "مقاولون ومطورون", color: "#ea580c", apps: [
          { name: "تطبيق مسلّة للبناء", scheme: "masalla://open", web: "https://google.com" },
          { name: "اتحاد المقاولين", scheme: "iqmuqawalat://open", web: "https://icf.org.iq" }
        ]},
        { label: "مستثمرون وتمويل", color: "#16a34a", apps: [
          { name: "تطبيق الاستثمار العراقي", scheme: "iqinvest://open", web: "https://google.com" },
          { name: "شبكة المستثمرين (Kapita)", scheme: "kapita://invest", web: "https://kapita.iq" }
        ]}
      ]
    },
    gps_nav: {
      title: "الملاحة ودليل الزائر",
      oldLabels: ["الملاحة والـ GPS الصوتي"],
      slices: [
        { label: "التجول والناطق", color: "#0284c7", apps: [
          { name: "خرائط جوجل الصوتية", scheme: "google.navigation:q=nearby", web: "https://google.com" }
        ]},
        { label: "الفنادق والسكن", color: "#d97706", apps: [
          { name: "أقرب الفنادق حولي", scheme: "geo:0,0?q=hotels+near+me", web: "https://google.com" },
          { name: "حجز فنادق (Booking)", scheme: "booking://search", web: "https://booking.com" }
        ]},
        { label: "المستشفيات", color: "#dc2626", apps: [
          { name: "أقرب مستشفى وطوارئ", scheme: "geo:0,0?q=hospital+near+me", web: "https://google.com" }
        ]}
      ]
    },
    education: {
      title: "الأساتذة والتعليم",
      oldLabels: ["الأساتذة والتعليم", "المكتبة العامة والكتب"],
      slices: [
        { label: "مدارس ومعاهد", color: "#0284c7", apps: [
          { name: "منصة رافدين التعليمية", scheme: "rafidain://open", web: "https://rafidain.live" },
          { name: "تطبيق تدريس (Tadrees)", scheme: "tadrees://open", web: "https://ostazi.net" }
        ]},
        { label: "جامعات وباحثون", color: "#4f46e5", apps: [
          { name: "التعليم العالي (HEPIQ)", scheme: "hepiq://open", web: "https://mohesr.gov.iq" },
          { name: "ResearchGate", scheme: "researchgate://open", web: "https://researchgate.net" }
        ]},
        { label: "مكتبة علمية", color: "#d97706", apps: [
          { name: "Google Scholar", scheme: "scholar://open", web: "https://google.com" },
          { name: "المكتبة الرقمية", scheme: "openlib://open", web: "https://archive.org" }
        ]}
      ]
    },
    media_ads: {
      title: "الإعلام وحوكمة الإعلانات",
      oldLabels: ["الإعلام والإعلانات"],
      slices: [
        { label: "حوكمة الإعلانات", color: "#dc2626", apps: [
          { name: "تدقيق الإعلانات (8080)", scheme: "http://127.0.0.1:8080", web: "http://127.0.0.1:8080" },
          { name: "إعلانات ميتا (Meta)", scheme: "fbadsmanager://open", web: "https://facebook.com" }
        ]},
        { label: "الحماية السيبرانية", color: "#0f172a", apps: [
          { name: "فحص الروابط (أمان)", scheme: "aman://check", web: "https://ur.gov.iq" }
        ]},
        { label: "النشر والإعلام", color: "#2563eb", apps: [
          { name: "إعلانات تيك توك", scheme: "tiktokads://open", web: "https://tiktok.com" },
          { name: "لينكدإن للأعمال", scheme: "linkedin://open", web: "https://linkedin.com" }
        ]}
      ]
    },
    smart_video: {
      title: "الوسائط والفيديو الذكي",
      oldLabels: ["مقاطع الفيديو الذكية", "الموسيقى والصوتيات"],
      slices: [
        { label: "فيديو وتحليل AI", color: "#dc2626", apps: [
          { name: "لصق رابط فيديو للتحليل", scheme: "nawa://ai-cowatch", web: "#ai_cowatch" },
          { name: "يوتيوب (YouTube)", scheme: "vnd.youtube://", web: "https://youtube.com" }
        ]},
        { label: "صوتيات ونغمات", color: "#7c3aed", apps: [
          { name: "يوتيوب ميوزك", scheme: "vnd.youtube.music://", web: "https://youtube.com" },
          { name: "أنغامي (Anghami)", scheme: "anghami://", web: "https://anghami.com" }
        ]},
        { label: "البث المباشر", color: "#0284c7", apps: [
          { name: "البث المباشر (Live)", scheme: "vnd.youtube://live", web: "https://youtube.com" }
        ]}
      ]
    },
    sports_world: {
      title: "عالم الرياضة",
      oldLabels: ["الرياضة والمباريات"],
      slices: [
        { label: "بطولات وجداول", color: "#16a34a", apps: [
          { name: "كووورة (Kooora)", scheme: "kooora://open", web: "https://kooora.com" }
        ]},
        { label: "نتائج مباشرة", color: "#dc2626", apps: [
          { name: "سوفاسكور (Sofascore)", scheme: "sofascore://open", web: "https://sofascore.com" }
        ]},
        { label: "أخبار رياضية", color: "#2563eb", apps: [
          { name: "365Scores", scheme: "scores365://open", web: "https://365scores.com" }
        ]}
      ]
    }
  };
  window.openSmartDeepLink = function(scheme, fallbackUrl) {
    if (fallbackUrl === "#ai_cowatch") {
      const box = document.getElementById("tri_active_apps");
      box.innerHTML = '<div style="text-align:right;background:#f8fafc;padding:10px;border-radius:12px;border:1px solid #cbd5e1;"><div style="font-size:12px;font-weight:bold;margin-bottom:6px;">الصق رابط الفيديو للتحليل:</div><input id="nawa_vid_url" type="text" placeholder="https://youtu.be..." style="width:100%;padding:8px;border-radius:8px;border:1px solid #94a3b8;margin-bottom:8px;box-sizing:border-box;direction:ltr;"><button onclick="startAiVideoSession()" style="width:100%;padding:8px;background:#dc2626;color:#fff;border:none;border-radius:8px;font-weight:bold;">بدء التحليل</button></div>';
      return;
    }
    const start = Date.now();
    window.location.href = scheme;
    setTimeout(() => {
      if (Date.now() - start < 1500 && fallbackUrl && !fallbackUrl.startsWith("#")) {
        window.open(fallbackUrl, "_blank", "noopener,noreferrer");
      }
    }, 800);
  };

  window.startAiVideoSession = function() {
    const url = document.getElementById("nawa_vid_url").value.trim();
    if (!url) return;
    document.getElementById("tri_wheel_modal").style.display = "none";
    const inp = document.querySelector("textarea, input[type=text]");
    if (inp) {
      inp.value = "حلل لي محتوى هذا الفيديو ولخص أهم نقاطه: " + url;
      inp.dispatchEvent(new Event("input", { bubbles: true }));
    }
  };

  window.openTriModal = function(key) {
    const data = SECTORS_DATA[key];
    if (!data) return;
    let modal = document.getElementById("tri_wheel_modal");
    if (!modal) {
      modal = document.createElement("div");
      modal.id = "tri_wheel_modal";
      modal.style.cssText = "position:fixed;inset:0;background:rgba(15,23,42,0.65);z-index:99999;display:flex;align-items:center;justify-content:center;padding:16px;";
      modal.innerHTML = '<div style="background:#fff;border-radius:22px;width:100%;max-width:340px;padding:16px;position:relative;"><button onclick="document.getElementById(\'tri_wheel_modal\').style.display=\'none\'" style="position:absolute;top:12px;left:12px;border:none;background:#f1f5f9;border-radius:50%;width:30px;height:30px;font-weight:bold;">✕</button><div id="tri_wheel_box"></div></div>';
      document.body.appendChild(modal);
    }
    modal.style.display = "flex";
    const s0 = data.slices[0], s1 = data.slices[1], s2 = data.slices[2];
    document.getElementById("tri_wheel_box").innerHTML = `
      <div style="text-align:center;padding:8px;font-family:sans-serif;direction:rtl;">
        <div style="font-weight:bold;margin-bottom:10px;font-size:16px;color:#0f172a;">${data.title}</div>
        <svg viewBox="0 0 220 220" width="195" height="195" style="cursor:pointer;">
          <path d="M110,110 L110,10 A100,100 0 0,1 196.6,160 Z" fill="${s0.color}" stroke="#fff" stroke-width="3" onclick="selectTriSlice('${key}', 0)"/>
          <text x="150" y="88" fill="#fff" font-size="11.5" font-weight="bold" text-anchor="middle" pointer-events="none">${s0.label}</text>
          <path d="M110,110 L196.6,160 A100,100 0 0,1 23.4,160 Z" fill="${s1.color}" stroke="#fff" stroke-width="3" onclick="selectTriSlice('${key}', 1)"/>
          <text x="110" y="175" fill="#fff" font-size="11.5" font-weight="bold" text-anchor="middle" pointer-events="none">${s1.label}</text>
          <path d="M110,110 L23.4,160 A100,100 0 0,1 110,10 Z" fill="${s2.color}" stroke="#fff" stroke-width="3" onclick="selectTriSlice('${key}', 2)"/>
          <text x="70" y="88" fill="#fff" font-size="11.5" font-weight="bold" text-anchor="middle" pointer-events="none">${s2.label}</text>
          <circle cx="110" cy="110" r="24" fill="#fff"/>
        </svg>
        <div id="tri_active_apps" style="margin-top:12px;display:flex;flex-direction:column;gap:8px;">
          <div style="font-size:12px;color:#64748b;">اضغط على أحد المثلثات لعرض التطبيقات</div>
        </div>
        <div style="margin-top:12px;padding-top:10px;border-top:1px dashed #cbd5e1;">
          <div style="font-size:11px;font-weight:bold;color:#dc2626;margin-bottom:6px;">طوارئ سريعة (أوفلاين):</div>
          <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:6px;">
            <a href="tel:emergency_services" style="background:#dc2626;color:#fff;text-decoration:none;padding:6px 4px;border-radius:8px;font-size:11px;font-weight:bold;">الموحد emergency_services</a>
            <a href="tel:122" style="background:#0284c7;color:#fff;text-decoration:none;padding:6px 4px;border-radius:8px;font-size:11px;font-weight:bold;">إسعاف 122</a>
            <a href="tel:115" style="background:#ea580c;color:#fff;text-decoration:none;padding:6px 4px;border-radius:8px;font-size:11px;font-weight:bold;">إطفاء 115</a>
          </div>
        </div>
      </div>`;
  };

  window.selectTriSlice = function(key, idx) {
    const slice = SECTORS_DATA[key].slices[idx];
    const appsBox = document.getElementById("tri_active_apps");
    appsBox.innerHTML = `<div style="font-size:13px;font-weight:bold;color:${slice.color};">قسم: ${slice.label}</div>` +
      slice.apps.map(app => `<button onclick="openSmartDeepLink('${app.scheme}', '${app.web}')" style="padding:10px 14px;border-radius:12px;border:1px solid #cbd5e1;background:#f8fafc;font-weight:bold;font-size:13px;cursor:pointer;display:flex;justify-content:space-between;align-items:center;"><span>${app.name}</span><span style="color:${slice.color};">فتح ↗</span></button>`).join("");
  };

  function buildDrawerTriGrid() {
    const drawer = document.getElementById("sideDrawer") || document.getElementById("extraAppsSlot");
    if (!drawer || document.getElementById("tri_icons_grid")) return;
    const allOld = Object.values(SECTORS_DATA).flatMap(s => s.oldLabels);
    drawer.querySelectorAll(".drawer-item, button, div").forEach(el => {
      if (el.children.length === 0 && allOld.some(lbl => el.textContent.includes(lbl))) {
        const row = el.closest(".drawer-item") || el;
        row.style.display = "none";
      }
    });
    const grid = document.createElement("div");
    grid.id = "tri_icons_grid";
    grid.style.cssText = "display:grid;grid-template-columns:repeat(2,1fr);gap:8px;padding:8px 0;direction:rtl;";
const ICONS = {
      health: ["🩺", "💊", "🔬"],
      biz_estate: ["🏢", "🏗️", "💰"],
      gps_nav: ["🧭", "🏨", "🏥"],
      education: ["🏫", "🎓", "📚"],
      media_ads: ["🛡️", "🔐", "📢"],
      smart_video: ["🎬", "🎵", "📡"],
      sports_world: ["🏆", "⏱️", "📰"]
    };
    grid.innerHTML = Object.entries(SECTORS_DATA).map(([key, val]) => {
      const c0 = val.slices[0].color, c1 = val.slices[1].color, c2 = val.slices[2].color;
      const ic = ICONS[key] || ["⚡", "🔷", "✨"];
      return `<div onclick="openTriModal('${key}')" style="background:linear-gradient(145deg,#ffffff,#f1f5f9);border:1px solid #cbd5e1;border-radius:18px;padding:12px 6px;display:flex;flex-direction:column;align-items:center;justify-content:center;cursor:pointer;text-align:center;box-shadow:0 4px 10px rgba(15,23,42,0.05);">
        <svg viewBox="0 0 100 100" width="68" height="68" style="margin-bottom:6px;filter:drop-shadow(0 3px 6px rgba(0,0,0,0.12));">
          <path d="M50,50 L50,4 A46,46 0 0,1 89.8,73 Z" fill="${c0}" stroke="#ffffff" stroke-width="2.5"/>
          <text x="69" y="43" font-size="18" text-anchor="middle" dominant-baseline="middle">${ic[0]}</text>
          <path d="M50,50 L89.8,73 A46,46 0 0,1 10.2,73 Z" fill="${c1}" stroke="#ffffff" stroke-width="2.5"/>
          <text x="50" y="80" font-size="18" text-anchor="middle" dominant-baseline="middle">${ic[1]}</text>
          <path d="M50,50 L10.2,73 A46,46 0 0,1 50,4 Z" fill="${c2}" stroke="#ffffff" stroke-width="2.5"/>
          <text x="31" y="43" font-size="18" text-anchor="middle" dominant-baseline="middle">${ic[2]}</text>
          <circle cx="50" cy="50" r="10" fill="#ffffff" stroke="#e2e8f0" stroke-width="1.5"/>
        </svg>
        <span style="font-size:11.5px;font-weight:800;color:#0f172a;line-height:1.3;">${val.title}</span>
      </div>`;
    }).join("");
    const slot = document.getElementById("extraAppsSlot");
    if (slot) slot.prepend(grid);
    else drawer.prepend(grid);
  }
  setInterval(buildDrawerTriGrid, 400);
})();
