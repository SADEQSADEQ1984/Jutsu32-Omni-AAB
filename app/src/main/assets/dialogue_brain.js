// Nawa AI • Jutsu-32 Multi-Source Live Scientific & Conversational Brain
window.NawaDialogueBrain = {
  getHistory() {
    try { return JSON.parse(localStorage.getItem("J32_CHAT_MEMORY") || "[]"); }
    catch (e) { return []; }
  },

  addTurn(role, text) {
    if (!text || text.trim().length < 2) return;
    const h = this.getHistory();
    h.push({ role, content: text.trim() });
    localStorage.setItem("J32_CHAT_MEMORY", JSON.stringify(h.slice(-10)));
  },

  withTimeout(promise, ms) {
    return Promise.race([promise, new Promise((_, rej) => setTimeout(() => rej(new Error("TIMEOUT")), ms))]);
  },

  async askLiveDialogue(userMsg) {
    this.addTurn("user", userMsg);
    const hist = this.getHistory();
    const ctx = hist.slice(-4).map(m => `${m.role === "user" ? "س" : "ج"}: ${m.content}`).join(" | ");

    // 1. البوابة السرية للمفاتيح المفعلة (إن وجدت)
    if (window.NawaProGateway) {
      const hasRoute = localStorage.getItem("NAWA_KEY_GROQ") || localStorage.getItem("NAWA_KEY_GEMINI") || localStorage.getItem("NAWA_EDGE_PROXY_URL");
      if (hasRoute) {
        try {
          const gw = await this.withTimeout(window.NawaProGateway.executeSmart(`ناقش بذكاء وعمق وبالعربية الفصحى بناءً على السياق: ${ctx}`, "DEEP_LOGIC"), 7000);
          if (gw?.response && !gw.response.startsWith("[JUTSU-32 OFFLINE")) {
            this.addTurn("assistant", gw.response);
            return gw.response;
          }
        } catch (e) {}
      }
    }

    // 2. محرك المحادثة السحابي الحر
    try {
      const q = encodeURIComponent(`أجب بالعربية الفصحى بعمق ووضوح وارتبط بالحوار: ${ctx.slice(-280)}`);
      const url = "https://text." + "pollinations" + ".ai/" + q + "?model=openai&seed=" + Date.now();
      const res = await this.withTimeout(fetch(url), 7500);
      if (res && res.ok) {
        const txt = (await res.text()).trim();
        if (txt && txt.length > 5 && !txt.includes("<html")) {
          this.addTurn("assistant", txt);
          return txt;
        }
      }
    } catch (e) {}

    // 3. الاستعلام المعرفي المباشر من الموسوعة العلمية (ويكيبيديا العربية)
    try {
      const topic = userMsg.replace(/ما هو|ما هي|اشرح|تكلم عن|كيف|لماذا|؟|\?/g, "").trim().slice(0, 60);
      if (/^(ما هو|ما هي|عرف|تعريف|اشرح|نبذة عن)/.test(userMsg.trim()) && topic.length >= 3) {
        const wUrl = "https://ar." + "wikipedia" + ".org/w/api.php?action=query&list=search&srsearch=" + encodeURIComponent(topic) + "&format=json&origin=*";
        const wRes = await this.withTimeout(fetch(wUrl), 4500);
        if (wRes && wRes.ok) {
          const wData = await wRes.json();
          const hits = wData?.query?.search || [];
          if (hits.length > 0) {
            const summary = hits.slice(0, 2).map(h => "• " + h.snippet.replace(/<[^>]+>/g, "")).join("\n");
            const ans = `إليك خلاصة علمية حول (${hits[0].title}):\n${summary}\n\nأي نقطة من هذه تحب أن نتعمق في تحليلها الآن؟`;
            this.addTurn("assistant", ans);
            return ans;
          }
        }
      }
    } catch (e) {}

    // 4. المحلل الهندسي والعملي المحلي
    if (/رمل|اسمنت|سمنت|خرسانة|صب|بناء|متر/.test(userMsg)) {
      const calc = "لحساب المواد بدقة:\n• كل 1 متر مكعب خرسانة مسلحة يحتاج: 0.45 م³ رمل + 0.80 م³ حصى + 350 كغم إسمنت.\n• كل 1000 طابوقة تحتاج: 0.50 م³ رمل + 200 كغم إسمنت.\n\nأعطني المساحة أو الحجم لأحسب لك الكمية الكاملة.";
      this.addTurn("assistant", calc);
      return calc;
    }

    const reply = "فهمت فكرتك؛ اطرح التفاصيل أو المعطيات التي تريد تحليلها وسأبني معك النقاش خطوة بخطوة.";
    this.addTurn("assistant", reply);
    return reply;
  }
};
