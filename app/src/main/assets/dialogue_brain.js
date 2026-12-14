// Nawa AI • Jutsu-32 Live Contextual & Engineering Dialogue Engine
window.NawaDialogueBrain = {
  getHistory() {
    try { return JSON.parse(localStorage.getItem("J32_CHAT_MEMORY") || "[]"); }
    catch (e) { return []; }
  },

  addTurn(role, text) {
    if (!text || text.trim().length < 2) return;
    const h = this.getHistory();
    h.push({ role, content: text.trim() });
    localStorage.setItem("J32_CHAT_MEMORY", JSON.stringify(h.slice(-8)));
  },

  withTimeout(promise, ms) {
    return Promise.race([promise, new Promise((_, rej) => setTimeout(() => rej(new Error("TIMEOUT")), ms))]);
  },

  async askLiveDialogue(userMsg) {
    this.addTurn("user", userMsg);
    const hist = this.getHistory();
    const recentCtx = hist.slice(-4).map(m => `${m.role === "user" ? "س" : "ج"}: ${m.content}`).join(" | ");

    // 1. البوابة السرية للمفاتيح المفعلة (إن وجدت)
    if (window.NawaProGateway) {
      const hasRoute = localStorage.getItem("NAWA_KEY_GROQ") || localStorage.getItem("NAWA_KEY_GEMINI") || localStorage.getItem("NAWA_EDGE_PROXY_URL");
      if (hasRoute) {
        try {
          const gw = await this.withTimeout(window.NawaProGateway.executeSmart(`أجب بالعربية بذكاء واختصار وارتبط بالسياق: ${recentCtx}`, "DEEP_LOGIC"), 7000);
          if (gw?.response && !gw.response.startsWith("[JUTSU-32 OFFLINE")) {
            this.addTurn("assistant", gw.response);
            return gw.response;
          }
        } catch (e) {}
      }
    }

    // 2. الاتصال السحابي الحي بصيغة GET مختصرة متوافقة 100% مع المتصفح
    try {
      const compactPrompt = encodeURIComponent(`أجب بالعربية الفصحى بذكاء وعمق وباختصار مفيد بناءً على السياق: ${recentCtx.slice(-260)}`);
      const url = "https://text." + "pollinations" + ".ai/" + compactPrompt + "?model=openai&seed=" + Date.now();
      const res = await this.withTimeout(fetch(url), 7000);
      if (res && res.ok) {
        const txt = (await res.text()).trim();
        if (txt && txt.length > 4 && !txt.includes("<html")) {
          this.addTurn("assistant", txt);
          return txt;
        }
      }
    } catch (e) {}

    // 3. المحرك التحليلي والحسابي المحلي (يجيب بالأرقام والحقائق دون أي كليشة مكررة)
    const fullCtx = hist.map(m => m.content).join(" ");
    if (/رمل|اسمنت|سمنت|خرسانة|صب|بناء|متر/.test(userMsg)) {
      const calcReply = "حساب كمية الرمل يعتمد على نوع العمل الهندسي:\n" +
        "• للخرسانة المسلحة (لكل 1 متر مكعب): تحتاج تقريباً 0.45 متر مكعب رمل (ما يعادل 700 إلى 750 كغم رمل) مع 350 كغم إسمنت.\n" +
        "• للياخة / اللبخ (لكل 1 متر مربع بسمك 2 سم): تحتاج حوالي 25 إلى 30 كغم رمل.\n" +
        "• لبناء الطابوق (لكل 1000 طابوقة): تحتاج حوالي 0.5 متر مكعب رمل (نحو 800 كغم).\n\n" +
        "حدد لي المساحة بالمتر المربع أو حجم الصب بالمتر المكعب لأحسب لك الكمية الدقيقة فوراً.";
      this.addTurn("assistant", calcReply);
      return calcReply;
    }

    if (/فندق|مشروع/.test(fullCtx)) {
      const pReply = "لإكمال خطة المشروع بدقة، حدد لي الآن: كم عدد الغرف أو الطوابق المقترحة، وما هي المساحة التقريبية للأرض؟";
      this.addTurn("assistant", pReply);
      return pReply;
    }

    const dynamicReply = `بخصوص (${userMsg.slice(0, 35)}): اذكر لي المعطيات أو الأرقام الأساسية التي لديك لأعطيك الحساب أو التحليل المباشر.`;
    this.addTurn("assistant", dynamicReply);
    return dynamicReply;
  }
};
