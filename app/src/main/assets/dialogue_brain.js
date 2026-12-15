window.NawaDialogueBrain = {
  // رابط دالة التعشيق السحابية على Netlify (يعمل على كل الأجهزة والـ APK)
  cloudEndpoint: "https://netlify.app",

  getHistory() {
    try { return JSON.parse(sessionStorage.getItem("J32_EPHEMERAL_MEM") || "[]"); }
    catch (e) { return []; }
  },
  addTurn(role, text) {
    if (!text || text.trim().length < 1) return;
    const h = this.getHistory();
    h.push({ role, content: text.trim() });
    sessionStorage.setItem("J32_EPHEMERAL_MEM", JSON.stringify(h.slice(-16)));
  },
  async askLiveDialogue(userMsg) {
    this.addTurn("user", userMsg);
    const hist = this.getHistory();

    // 1. المحاولة الأولى: بوابة التعشيق السحابية الموحدة (Groq + Gemini + Vision)
    const endpoints = ["/.netlify/functions/chat", this.cloudEndpoint, "/api/think"];
    for (const ep of endpoints) {
      try {
        const ctrl = new AbortController();
        const t = setTimeout(() => ctrl.abort(), 12000);
        const res = await fetch(ep, {
          method: "POST",
          signal: ctrl.signal,
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ messages: hist, prompt: userMsg })
        });
        clearTimeout(t);
        if (res.ok) {
          const d = await res.json();
          const ans = d.response || d.reply;
          if (ans && ans.trim().length > 1) {
            this.addTurn("assistant", ans);
            return ans;
          }
        }
      } catch (e) {}
    }

    const fallback = `فهمت فكرتك بخصوص "${userMsg}". كيف تحب أن نبدأ في تحليلها أو تنفيذها خطوة بخطوة؟`;
    this.addTurn("assistant", fallback);
    return fallback;
  }
};
