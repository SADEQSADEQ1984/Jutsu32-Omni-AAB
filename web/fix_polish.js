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

(function(){


// Smart Two-Way Voice with Pause/Resume & Anti-Echo
(function() {
  const inp = document.getElementById("userInput");
  if (inp) { inp.removeAttribute("readonly"); inp.removeAttribute("disabled"); }

  const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
  if (!SR) return;
  const rec = new SR();
  rec.lang = "ar-IQ";
  rec.interimResults = false;
  rec.continuous = false;

  let state = "OFF"; // OFF, LISTENING, PAUSED, SPEAKING
  const bar = document.createElement("div");
  bar.style.cssText = "position:fixed;top:105px;right:12px;z-index:9995;display:flex;gap:6px;";

  const mainBtn = document.createElement("button");
  mainBtn.style.cssText = "background:#0f172a;color:#38bdf8;border:1.5px solid #38bdf8;border-radius:20px;padding:6px 12px;font-size:13px;font-weight:bold;";
  mainBtn.textContent = "🎧 بدء الحوار";

  const pauseBtn = document.createElement("button");
  pauseBtn.style.cssText = "display:none;background:#f59e0b;color:#000;border:none;border-radius:20px;padding:6px 12px;font-size:13px;font-weight:bold;";
  pauseBtn.textContent = "⏸️ إيقاف مؤقت";

  bar.appendChild(mainBtn);
  bar.appendChild(pauseBtn);
  document.body.appendChild(bar);

  function safeStartRec() {
    if (state !== "LISTENING" || window.speechSynthesis.speaking) return;
    try { rec.abort(); } catch(e) {}
    setTimeout(() => { if (state === "LISTENING") try { rec.start(); } catch(e) {} }, 250);
  }

  function speakReply(txt) {
    if (state === "OFF" || state === "PAUSED") return;
    state = "SPEAKING";
    try { rec.abort(); } catch(e) {}
    window.speechSynthesis.cancel();
    const u = new SpeechSynthesisUtterance(txt.replace(/[*#_`]/g, ""));
    u.lang = "ar-SA";
    u.onend = () => {
      if (state === "SPEAKING") { state = "LISTENING"; mainBtn.textContent = "🔴 يسمعك..."; safeStartRec(); }
    };
    window.speechSynthesis.speak(u);
  }

  rec.onresult = (e) => {
    if (state !== "LISTENING") return;
    const text = e.results[0][0].transcript.trim();
    if (text && inp) {
      inp.value = text;
      const send = document.getElementById("sendBtn");
      if (send) send.click();
    }
  };

  rec.onend = () => { if (state === "LISTENING") safeStartRec(); };

  let lastMsg = "";
  setInterval(() => {
    if (state !== "LISTENING") return;
    const msgs = document.querySelectorAll("#chatBox .msg, #chatBox div");
    if (msgs.length > 0) {
      const last = msgs[msgs.length - 1].textContent.trim();
      if (last && last !== lastMsg && last !== inp.value && last.length > 3 && !last.includes("أهلاً بك، كيف")) {
        lastMsg = last;
        speakReply(last);
      }
    }
  }, 900);

  mainBtn.onclick = () => {
    if (state === "OFF") {
      state = "LISTENING";
      mainBtn.textContent = "🔴 يسمعك...";
      mainBtn.style.background = "#dc2626";
      pauseBtn.style.display = "inline-block";
      safeStartRec();
    } else {
      state = "OFF";
      mainBtn.textContent = "🎧 بدء الحوار";
      mainBtn.style.background = "#0f172a";
      pauseBtn.style.display = "none";
      pauseBtn.textContent = "⏸️ إيقاف مؤقت";
      try { rec.abort(); } catch(e) {}
      window.speechSynthesis.cancel();
    }
  };

  pauseBtn.onclick = () => {
    if (state !== "PAUSED") {
      state = "PAUSED";
      pauseBtn.textContent = "▶️ استئناف";
      mainBtn.textContent = "⏸️ متوقف مؤقتاً";
      try { rec.abort(); } catch(e) {}
      window.speechSynthesis.cancel();
    } else {
      state = "LISTENING";
      pauseBtn.textContent = "⏸️ إيقاف مؤقت";
      mainBtn.textContent = "🔴 يسمعك...";
      safeStartRec();
    }
  };
})();


// Direct Pause/Resume next to Voice Call button
(function(){
  if (document.getElementById("nawaPauseCallBtn")) return;
  const pBtn = document.createElement("button");
  pBtn.id = "nawaPauseCallBtn";
  pBtn.style.cssText = "position:fixed;top:105px;left:135px;z-index:9999;background:#f59e0b;color:#000;border:none;border-radius:20px;padding:7px 14px;font-size:13px;font-weight:bold;box-shadow:0 2px 6px rgba(0,0,0,0.3);";
  pBtn.textContent = "⏸️ إيقاف مؤقت";
  let paused = false;
  pBtn.onclick = () => {
    paused = !paused;
    if (paused) {
      pBtn.textContent = "▶️ استئناف";
      pBtn.style.background = "#10b981";
      pBtn.style.color = "#fff";
      if (window.speechSynthesis) window.speechSynthesis.cancel();
      const mic = document.getElementById("micBtn");
      if (mic && mic.classList.contains("active")) mic.click();
    } else {
      pBtn.textContent = "⏸️ إيقاف مؤقت";
      pBtn.style.background = "#f59e0b";
      pBtn.style.color = "#000";
      const mic = document.getElementById("micBtn");
      if (mic && !mic.classList.contains("active")) mic.click();
    }
  };
  document.body.appendChild(pBtn);
})();
