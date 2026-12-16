(function() {
  // 1. إخفاء أوامر النظام من فقاعات المحادثة وإظهار كلام المستخدم فقط
  const cleanObserver = new MutationObserver(() => {
    document.querySelectorAll("#chatBox div, .msg, .message").forEach(el => {
      if (el.textContent.includes("[أنت الآن في وضع") || el.textContent.includes("[أنت الآن مرشد")) {
        const parts = el.textContent.split("رسالة المستخدم الصوتية:");
        if (parts.length > 1) el.textContent = "🎙️ " + parts[1].trim();
      }
    });
    // إصلاح الصور المكسورة في القائمة الجانبية
    document.querySelectorAll("img").forEach(img => {
      img.onerror = () => { img.style.display = "none"; };
      if (img.complete && img.naturalWidth === 0) img.style.display = "none";
    });
  });
  cleanObserver.observe(document.body, { childList: true, subtree: true });

  // 2. ربط زر "التطبيقات" الأزرق الجانبي ببوابة الـ 24 خانة فوراً
  setInterval(() => {
    document.querySelectorAll("button, div, span, a").forEach(el => {
      const txt = el.textContent.trim();
      if ((txt.includes("التطبيقات") || txt === "تطبيقاتي") && el.children.length <= 1 && !el.dataset.hubLinked) {
        el.dataset.hubLinked = "1";
        el.style.cursor = "pointer";
        el.addEventListener("click", (e) => {
          e.preventDefault();
          e.stopPropagation();
          if (window.openMyAppsModal) window.openMyAppsModal();
        }, true);
      }
    });
  }, 1000);

  // 3. ضبط المسافة العلوية حتى ما يتداخل زر الاتصال الصوتي ويا الرسائل
  const style = document.createElement("style");
  style.textContent = `
    #chatBox { padding-top: 64px !important; }
    #nawaVoiceCallBar { top: 54px !important; left: 12px !important; z-index: 9990 !important; }
  `;
  document.head.appendChild(style);
})();

// 4. إبعاد شريط الإدخال عن أزرار الهاتف السفلية وضبط الحواف العلوية
const safeStyle = document.createElement("style");
safeStyle.textContent = `
  body { padding-top: 28px !important; padding-bottom: 54px !important; box-sizing: border-box !important; }
  .input-bar, #unifiedDock, footer, form { bottom: 48px !important; z-index: 9995 !important; }
  #chatBox { padding-bottom: 130px !important; }
`;
document.head.appendChild(safeStyle);

// 5. إغلاق الستارة الجانبية عند الضغط خارجها
document.addEventListener("click", (e) => {
  document.querySelectorAll("aside, .drawer, [id*='drawer'], [id*='Drawer']").forEach(d => {
    if (d.offsetWidth > 100 && !d.contains(e.target) && !e.target.closest("button")) {
      d.style.transform = "translateX(100%)";
      d.classList.remove("open", "active");
    }
  });
});

(function(){
  var s = document.createElement("style");
  s.textContent = ".input-dock { bottom: 56px !important; z-index: 99999 !important; } #chatArea { padding-bottom: 140px !important; }";
  document.head.appendChild(s);
  var btn = document.getElementById("sendBtn");
  if (btn) {
    btn.addEventListener("touchend", function(e){ e.preventDefault(); if (typeof handleSend === "function") handleSend(); });
  }
})();

(function(){
  var c = document.createElement("style");
  c.textContent = "#chatArea, #chatArea div, .ai, .msg.ai, .bot { color: #f8fafc !important; }";
  document.head.appendChild(c);
})();

(function(){
  var ts = document.createElement("style");
  ts.id = "nawaDynamicTheme";
  document.head.appendChild(ts);

  window.setNawaTheme = function(mode) {
    var bg = "#ffffff", fg = "#0f172a";
    if (mode === "yellow") { bg = "#fef08a"; fg = "#0f172a"; }
    else if (mode === "red") { bg = "#991b1b"; fg = "#ffffff"; }
    else if (mode === "green") { bg = "#bbf7d0"; fg = "#0f172a"; }
    else if (mode === "black") { bg = "#0b0f19"; fg = "#f8fafc"; }
    ts.textContent = "html, body, #chatArea { background: " + bg + " !important; background-color: " + bg + " !important; } " +
                     "#chatArea, #chatArea div, .ai, .msg.ai, .bot { color: " + fg + " !important; }";
    localStorage.setItem("NAWA_THEME", mode);
  };

  var saved = localStorage.getItem("NAWA_THEME");
  if (saved) window.setNawaTheme(saved);

  function detectMode(txt) {
    if (!txt) return null;
    if (/(\u0623\u0635\u0641\u0631|\u0627\u0635\u0641\u0631|yellow)/i.test(txt)) return "yellow";
    if (/(\u0623\u062d\u0645\u0631|\u0627\u062d\u0645\u0631|red)/i.test(txt)) return "red";
    if (/(\u0623\u062e\u0636\u0631|\u0627\u062e\u0636\u0631|green)/i.test(txt)) return "green";
    if (/(\u0623\u0628\u064a\u0636|\u0627\u0628\u064a\u0636|white)/i.test(txt)) return "white";
    if (/(\u0623\u0633\u0648\u062f|\u0627\u0633\u0648\u062f|black|dark)/i.test(txt)) return "black";
    return null;
  }

  function bindDrawerColors() {
    var drawer = document.getElementById("sideDrawer") || document.querySelector("[id*='Drawer'], .side-drawer");
    if (!drawer) return;
    drawer.querySelectorAll("div, button, span, li").forEach(function(el) {
      var m = detectMode(el.textContent);
      if (m && el.children.length === 0) {
        el.style.cursor = "pointer";
        el.onclick = function(e) { e.stopPropagation(); window.setNawaTheme(m); };
        el.addEventListener("touchend", function(e) { e.preventDefault(); e.stopPropagation(); window.setNawaTheme(m); });
      }
    });
  }
  setTimeout(bindDrawerColors, 600);

  var origSend = window.handleSend;
  window.handleSend = async function() {
    var inp = document.getElementById("userInput");
    var q = inp ? inp.value.trim() : "";
    var m = detectMode(q);
    if (m && /(\u062e\u0644\u0641\u064a|\u0644\u0648\u0646|\u062b\u064a\u0645|\u063a\u064a\u0631|theme|color|bg)/i.test(q)) {
      window.setNawaTheme(m);
      if (inp) inp.value = "";
      return;
    }
    if (typeof origSend === "function") return origSend.apply(this, arguments);
  };
})();

(function(){
  // 1. إظهار أزرار الاتصال الصوتي واللغات والتطبيقات بوضوح تحت شريط المتصفح
  var barStyle = document.createElement("style");
  barStyle.textContent = "#nawaVoiceCallBar { top: 8px !important; left: 10px !important; right: auto !important; z-index: 99999 !important; display: flex !important; gap: 6px !important; }";
  document.head.appendChild(barStyle);

  // 2. إجبار المحرك على الرد بالعربية الصافية فقط
  var origFetch = window.fetch;
  window.fetch = function(url, opts) {
    if (typeof url === "string" && url.includes("chat/completions") && opts && opts.body) {
      try {
        var b = JSON.parse(opts.body);
        if (Array.isArray(b.messages)) {
          b.messages.unshift({ role: "system", content: "أنت نوى (Nawa AI)، مساعد ذكي. أجب باللغة العربية الواضحة والمباشرة فقط. يُمنع منعاً باتاً استخدام أي حروف أو كلمات صينية أو أجنبية." });
          opts.body = JSON.stringify(b);
        }
      } catch(e){}
    }
    return origFetch.apply(this, arguments);
  };

  // 3. تفعيل نافذة الاتصال الصوتي التفاعلي مع حركة الروبوت
  window.openNawaRobotCall = function() {
    var old = document.getElementById("nawaCallModal");
    if (old) { old.remove(); window.speechSynthesis && window.speechSynthesis.cancel(); return; }

    var modal = document.createElement("div");
    modal.id = "nawaCallModal";
    modal.style.cssText = "position:fixed;inset:0;background:rgba(11,15,25,0.96);z-index:999999;display:flex;flex-direction:column;align-items:center;justify-content:center;color:#fff;font-family:sans-serif;direction:rtl;padding:20px;text-align:center;";
    modal.innerHTML = '<div id="robotFace" style="width:140px;height:140px;border-radius:50%;background:radial-gradient(circle,#38bdf8,#1d4ed8);display:flex;align-items:center;justify-content:center;font-size:68px;box-shadow:0 0 35px #38bdf8;transition:transform 0.2s;">🤖</div>' +
      '<h2 style="margin:18px 0 8px;">مكالمة صوتية مع نوى</h2>' +
      '<p id="callStatus" style="color:#93c5fd;font-size:16px;min-height:24px;">اضغط «تحدث الآن» وابدأ الكلام...</p>' +
      '<div style="display:flex;gap:14px;margin-top:24px;">' +
      '<button id="startTalkBtn" style="padding:14px 24px;border:none;border-radius:30px;background:#22c55e;color:#fff;font-size:17px;font-weight:bold;">🎙️ تحدث الآن</button>' +
      '<button id="endCallBtn" style="padding:14px 24px;border:none;border-radius:30px;background:#ef4444;color:#fff;font-size:17px;font-weight:bold;">✖ إنهاء</button>' +
      '</div>';
    document.body.appendChild(modal);

    var face = document.getElementById("robotFace");
    var status = document.getElementById("callStatus");

    document.getElementById("endCallBtn").onclick = function() {
      window.speechSynthesis && window.speechSynthesis.cancel();
      modal.remove();
    };

    document.getElementById("startTalkBtn").onclick = function() {
      var SR = window.SpeechRecognition || window.webkitSpeechRecognition;
      if (!SR) { status.textContent = "المتصفح لا يدعم التقاط الصوت، افتحه في Chrome."; return; }
      var rec = new SR();
      rec.lang = "ar-IQ";
      status.textContent = "أستمع إليك الآن...";
      face.style.transform = "scale(1.12)";
      rec.onresult = async function(ev) {
        var said = ev.results[0][0].transcript;
        status.textContent = "أنت: " + said;
        face.style.transform = "scale(1)";
        var inp = document.getElementById("userInput");
        if (inp && typeof handleSend === "function") {
          inp.value = said;
          await handleSend();
          setTimeout(function(){
            var msgs = document.querySelectorAll("#chatArea div");
            var last = msgs.length ? msgs[msgs.length - 1].innerText : "";
            if (last && window.speechSynthesis) {
              var u = new SpeechSynthesisUtterance(last);
              u.lang = "ar-SA";
              var anim = setInterval(function(){ face.style.transform = face.style.transform === "scale(1.1)" ? "scale(0.95)" : "scale(1.1)"; }, 220);
              u.onend = function(){ clearInterval(anim); face.style.transform = "scale(1)"; status.textContent = "اضغط «تحدث الآن» للمتابعة"; };
              status.textContent = "نوى يتحدث...";
              window.speechSynthesis.speak(u);
            }
          }, 1500);
        }
      };
      rec.onerror = function(){ face.style.transform = "scale(1)"; status.textContent = "لم أسمع بوضوح، حاول مرة أخرى."; };
      rec.start();
    };
  };

  setTimeout(function(){
    document.querySelectorAll("button, div, span").forEach(function(el){
      if (el.children.length === 0 && el.textContent.includes("اتصال صوتي")) {
        el.onclick = function(e){ e.stopPropagation(); window.openNawaRobotCall(); };
      }
    });
  }, 800);
})();

(function(){
  var fixC = document.createElement("style");
  fixC.textContent = "html, body, #chatArea, #chatArea div, .ai, .msg.ai, .bot { color: #0f172a !important; } " +
                     "#drawerToggle, .drawer-toggle, [onclick*='Drawer'], [onclick*='drawer'] { position: fixed !important; top: 10px !important; right: 12px !important; z-index: 999999 !important; background: #1e293b !important; color: #ffffff !important; border-radius: 10px !important; padding: 6px 10px !important; }";
  document.head.appendChild(fixC);
  if (window.setNawaTheme) window.setNawaTheme(localStorage.getItem("NAWA_THEME") || "white");
})();

(function(){
  var s = document.createElement("style");
  s.textContent = ".input-dock { bottom: 18px !important; z-index: 99999 !important; } #chatArea { padding-bottom: 110px !important; } #nawaVoiceCallBar { top: 4px !important; }";
  document.head.appendChild(s);
})();

(function(){
  var cjkRegex = /[\u3040-\u30ff\u3400-\u4dbf\u4e00-\u9fff\uac00-\ud7af]+/g;
  function cleanNode(node) {
    if (node.nodeType === 3 && cjkRegex.test(node.nodeValue)) {
      node.nodeValue = node.nodeValue.replace(cjkRegex, "");
    } else if (node.nodeType === 1) {
      node.childNodes.forEach(cleanNode);
    }
  }
  var obs = new MutationObserver(function(muts){
    muts.forEach(function(m){
      m.addedNodes.forEach(cleanNode);
      if (m.target) cleanNode(m.target);
    });
  });
  var area = document.getElementById("chatArea") || document.body;
  obs.observe(area, { childList: true, subtree: true, characterData: true });
})();
