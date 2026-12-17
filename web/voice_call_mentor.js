(function() {
  const MODES = {
    general: {
      label: "🗣️ حوار عام",
      prompt: "أنت الآن في وضع مكالمة صوتية. أجب باختصار ووضوح وبلغة عربية طبيعية سهلة النطق بدون رموز أو تنسيق معقد."
    },
    teacher: {
      label: "🎓 مُعلّم وتحفيظ",
      prompt: "أنت الآن في وضع التدريس والتحفيظ الصوتي. اشرح المعلومة ببساطة، أو اقرأ التعريف/الشريحة ثم اطلب من المستخدم تسميعها وصحح له بلطف وتشجيع. اجعل ردودك قصيرة ومناسبة للاستماع."
    },
    step_by_step: {
      label: "👨‍🍳 طبخ ومهن (خطوة بخطوة)",
      prompt: "أنت الآن مرشد عملي صوتي للطبخ والمهن. أعطِ المستخدم خطوة واحدة فقط قصيرة وواضحة، ثم توقف وانتظر حتى يقول (التالي) أو يسألك عن تفاصيلها."
    },
    project: {
      label: "🚀 مدير المشاريع",
      prompt: "أنت مساعد تطوير المشاريع في مكالمة صوتية. لخص النقاط، تابع الإنجاز، وسجل الأفكار التي يمليها المستخدم باختصار وتركيز."
    }
  };

  let isCallActive = false;
  let currentMode = "general";
  let recognition = null;
  let audioCtx = null;
  let silentOsc = null;
  let isSpeaking = false;
  let isProcessing = false;

  function startBackgroundKeepAlive() {
    try {
      const AudioContext = window.AudioContext || window.webkitAudioContext;
      if (!audioCtx) audioCtx = new AudioContext();
      if (audioCtx.state === "suspended") audioCtx.resume();
      silentOsc = audioCtx.createOscillator();
      const gain = audioCtx.createGain();
      gain.gain.value = 0.0001;
      silentOsc.connect(gain);
      gain.connect(audioCtx.destination);
      silentOsc.start();
    } catch (e) {}

    if ("mediaSession" in navigator) {
      navigator.mediaSession.metadata = new MediaMetadata({
        title: "Nawa AI • مكالمة صوتية نشطة",
        artist: MODES[currentMode].label,
        album: "المُرافق الذكي"
      });
      navigator.mediaSession.playbackState = "playing";
      navigator.mediaSession.setActionHandler("pause", () => stopCall());
      navigator.mediaSession.setActionHandler("stop", () => stopCall());
    }
  }

  function stopBackgroundKeepAlive() {
    try {
      if (silentOsc) { silentOsc.stop(); silentOsc.disconnect(); silentOsc = null; }
      if ("mediaSession" in navigator) navigator.mediaSession.playbackState = "none";
    } catch (e) {}
  }

  function cleanForSpeech(text) {
    return text.replace(/[#*`_~\[\]()<>]/g, " ").replace(/\s+/g, " ").trim();
  }

  function speakText(text, onDone) {
    if (!("speechSynthesis" in window)) { if (onDone) onDone(); return; }
    window.speechSynthesis.cancel();
    isSpeaking = true;
    updateUI("🔊 يتحدث الآن...");
    const utter = new SpeechSynthesisUtterance(cleanForSpeech(text));
    utter.lang = "ar-SA";
    utter.rate = 1.02;
    utter.onend = () => {
      isSpeaking = false;
      updateUI("🎙️ أستمع إليك...");
      if (onDone) onDone();
    };
    utter.onerror = () => {
      isSpeaking = false;
      updateUI("🎙️ أستمع إليك...");
      if (onDone) onDone();
    };
    window.speechSynthesis.speak(utter);
  }

  function initAndStartContinuousRecognition() {
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SpeechRecognition) return;

    try { if (recognition) recognition.abort(); } catch (e) {}

    recognition = new SpeechRecognition();
    recognition.lang = "ar-IQ";
    recognition.continuous = true;
    recognition.interimResults = false;

    recognition.onstart = () => {
      if (isCallActive && !isSpeaking && !isProcessing) {
        updateUI("🎙️ أستمع إليك الآن...");
      }
    };

    recognition.onresult = async (event) => {
      if (isSpeaking || isProcessing) return; // تجاهل الصوت أثناء نطق المساعد

      const lastIdx = event.results.length - 1;
      const transcript = event.results[lastIdx][0].transcript.trim();
      if (!transcript || transcript.length < 2) return;

      if (transcript.includes("إنهاء المكالمة") || transcript.includes("اغلق المكالمة") || transcript.includes("أغلق المكالمة")) {
        speakText("تم إنهاء المكالمة، بالتوفيق يا صادق.", () => stopCall());
        return;
      }

      isProcessing = true;
      appendBubble("user", "🎙️ " + transcript);
      updateUI("🧠 يفكر...");

      const enrichedPrompt = `[${MODES[currentMode].prompt}]\nرسالة المستخدم الصوتية: ${transcript}`;
      let reply = "";
      try {
        if (window.NawaDialogueBrain && typeof window.NawaDialogueBrain.askLiveDialogue === "function") {
          reply = await window.NawaDialogueBrain.askLiveDialogue(enrichedPrompt);
        } else {
          reply = "تم استلام رسالتك: " + transcript;
        }
      } catch (err) {
        reply = "عذراً، حدث خطأ بسيط في المعالجة، حاول مرة أخرى.";
      }

      isProcessing = false;
      appendBubble("assistant", reply);
      if (isCallActive) {
        speakText(reply);
      }
    };

    recognition.onerror = (e) => {
      if (e.error === "not-allowed") {
        updateUI("⚠️ يرجى السماح بالمايكروفون");
        return;
      }
      if (isCallActive) {
        setTimeout(() => { if (isCallActive) initAndStartContinuousRecognition(); }, 600);
      }
    };

    recognition.onend = () => {
      if (isCallActive) {
        setTimeout(() => { if (isCallActive) initAndStartContinuousRecognition(); }, 300);
      }
    };

    try { recognition.start(); } catch (e) {}
  }

  function startCall() {
    if (!("SpeechRecognition" in window || "webkitSpeechRecognition" in window)) {
      alert("متصفحك الحالي لا يدعم التعرف الصوتي، يرجى استخدام Chrome.");
      return;
    }
    isCallActive = true;
    isProcessing = false;
    startBackgroundKeepAlive();
    renderPanel();
    initAndStartContinuousRecognition();
    speakText("أهلاً بك يا صادق، أنا أستمع إليك الآن. تفضل.");
  }

  function stopCall() {
    isCallActive = false;
    isSpeaking = false;
    isProcessing = false;
    if ("speechSynthesis" in window) window.speechSynthesis.cancel();
    try { if (recognition) recognition.abort(); } catch (e) {}
    stopBackgroundKeepAlive();
    renderPanel();
  }

  function appendBubble(role, text) {
    const chatBox = document.getElementById("chatBox");
    if (!chatBox) return;
    const div = document.createElement("div");
    div.style.cssText = role === "user"
      ? "margin:8px 0; padding:10px 14px; background:#e3f2fd; border-radius:14px; text-align:right; direction:rtl;"
      : "margin:8px 0; padding:10px 14px; background:#f5f5f5; border-radius:14px; text-align:right; direction:rtl;";
    div.textContent = text;
    chatBox.appendChild(div);
    chatBox.scrollTop = chatBox.scrollHeight;
  }

  function updateUI(statusText) {
    const el = document.getElementById("nawaCallStatus");
    if (el) el.textContent = statusText;
  }

  function renderPanel() {
    let bar = document.getElementById("nawaVoiceCallBar");
    if (!bar) {
      bar = document.createElement("div");
      bar.id = "nawaVoiceCallBar";
      bar.style.cssText = "position:fixed; top:56px; left:10px; z-index:9999; background:#111827; color:#fff; padding:8px 12px; border-radius:24px; display:flex; align-items:center; gap:8px; box-shadow:0 4px 12px rgba(0,0,0,0.25); font-family:sans-serif; font-size:13px; direction:rtl;";
      document.body.appendChild(bar);
    }

    if (!isCallActive) {
      bar.style.background = "#1e3a8a";
      bar.innerHTML = `
        <button id="nawaStartCallBtn" style="background:none; border:none; color:#fff; font-weight:bold; cursor:pointer; display:flex; align-items:center; gap:5px;">
          📞 اتصال صوتي
        </button>
      `;
      document.getElementById("nawaStartCallBtn").onclick = startCall;
    } else {
      bar.style.background = "#065f46";
      let optionsHtml = Object.keys(MODES).map(k =>
        `<option value="${k}" ${k === currentMode ? "selected" : ""}>${MODES[k].label}</option>`
      ).join("");
      bar.innerHTML = `
        <span id="nawaCallStatus" style="font-weight:bold;">🎙️ أستمع...</span>
        <button id="nawaMicKickBtn" title="تنشيط المايكروفون" style="background:#059669; border:1px solid #34d399; color:#fff; border-radius:50%; width:26px; height:26px; cursor:pointer;">🎙️</button>
        <select id="nawaCallModeSelect" style="background:#047857; color:#fff; border:1px solid #34d399; border-radius:12px; padding:2px 6px; font-size:12px;">
          ${optionsHtml}
        </select>
        <button id="nawaEndCallBtn" style="background:#dc2626; border:none; color:#fff; border-radius:14px; padding:3px 9px; cursor:pointer; font-weight:bold;">إنهاء</button>
      `;
      document.getElementById("nawaMicKickBtn").onclick = () => {
        isSpeaking = false;
        isProcessing = false;
        window.speechSynthesis.cancel();
        initAndStartContinuousRecognition();
      };
      document.getElementById("nawaCallModeSelect").onchange = (e) => {
        currentMode = e.target.value;
        speakText("تم التحويل إلى وضع " + MODES[currentMode].label);
      };
      document.getElementById("nawaEndCallBtn").onclick = stopCall;
    }
  }

  window.addEventListener("DOMContentLoaded", renderPanel);
  if (document.readyState !== "loading") renderPanel();
})();
