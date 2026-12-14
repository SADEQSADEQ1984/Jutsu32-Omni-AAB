// Nawa AI • Jutsu-32 Instant POST Contextual Dialogue Engine
window.NawaDialogueBrain = {
  history: [],
  persona: "أنت محاور علمي وعملي ذكي في منظومة Jutsu-32. أجب بالعربية الفصحى الواضحة، واربط إجابتك دائماً بسياق الحوار السابق بدقة وعمق دون تكرار أو حشو.",

  withTimeout(promise, ms) {
    return Promise.race([
      promise,
      new Promise((_, rej) => setTimeout(() => rej(new Error("TIMEOUT")), ms))
    ]);
  },

  addTurn(role, text) {
    if (!text || text.trim().length < 2) return;
    this.history.push({ role, content: text.trim() });
    if (this.history.length > 8) this.history = this.history.slice(-8);
  },

  async askLiveDialogue(userMsg) {
    this.addTurn("user", userMsg);

    // 1. إذا أدخل المستخدم مفتاح Groq أو Gemini في الخزنة، نستخدمه فوراً بأقصى سرعة
    if (window.NawaProGateway) {
      const hasKey = localStorage.getItem("NAWA_KEY_GROQ") || localStorage.getItem("NAWA_KEY_GEMINI") || localStorage.getItem("NAWA_EDGE_PROXY_URL");
      if (hasKey) {
        try {
          const ctx = this.history.map(m => `${m.role === "user" ? "س" : "ج"}: ${m.content}`).join("\n");
          const gw = await this.withTimeout(window.NawaProGateway.executeSmart(`${this.persona}\n\n${ctx}`, "DEEP_LOGIC"), 7000);
          if (gw?.response && !gw.response.startsWith("[JUTSU-32 OFFLINE")) {
            this.addTurn("assistant", gw.response);
            return gw.response;
          }
        } catch (e) {}
      }
    }

    // 2. المحرك السحابي الحر بصيغة POST JSON نظيفة (سريعة ومستقرة)
    try {
      const url = "https://text." + "pollinations" + ".ai/";
      const res = await this.withTimeout(fetch(url, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          messages: [
            { role: "system", content: this.persona },
            ...this.history
          ],
          model: "openai",
          seed: Math.floor(Math.random() * 9999)
        })
      }), 8000);

      if (res && res.ok) {
        const txt = (await res.text()).trim();
        if (txt && txt.length > 4 && !txt.includes("<html")) {
          this.addTurn("assistant", txt);
          return txt;
        }
      }
    } catch (e) {}

    // 3. قاعدة المعرفة العلمية (ويكيبيديا العربية)
    try {
      const k = encodeURIComponent(userMsg.replace(/[؟?]/g, "").trim().slice(0, 50));
      const wUrl = "https://ar." + "wikipedia" + ".org/w/api.php?action=query&list=search&srsearch=" + k + "&format=json&origin=*";
      const wRes = await this.withTimeout(fetch(wUrl), 4000);
      if (wRes && wRes.ok) {
        const wData = await wRes.json();
        const snip = wData?.query?.search?.[0]?.snippet?.replace(/<[^>]+>/g, "");
        if (snip) {
          const ans = `${snip}. تحب نتعمق بالتفاصيل العملية لهذه النقطة؟`;
          this.addTurn("assistant", ans);
          return ans;
        }
      }
    } catch (e) {}

    return "تعذر الوصول للخادم السحابي في هذه اللحظة؛ تحقق من اتصال الإنترنت أو أضف مفتاح Groq/Gemini السريع من خزنة الإعدادات في القائمة اليمنى.";
  }
};
