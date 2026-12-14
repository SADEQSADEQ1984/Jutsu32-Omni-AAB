// Nawa AI • Jutsu-32 Ultra-Fast Contextual Dialogue Engine (Universal Compatibility)
window.NawaDialogueBrain = {
  history: [],
  persona: "أنت محاور علمي وعملي ذكي. أجب بالعربية الواضحة والمباشرة واربط إجابتك بالحوار السابق دون حشو:",

  withTimeout(promise, ms) {
    return Promise.race([
      promise,
      new Promise((_, rej) => setTimeout(() => rej(new Error("TIMEOUT")), ms))
    ]);
  },

  addTurn(role, text) {
    if (!text || text.trim().length < 2) return;
    this.history.push({ role, content: text.trim() });
    if (this.history.length > 6) this.history = this.history.slice(-6);
  },

  async askLiveDialogue(userMsg) {
    this.addTurn("user", userMsg);
    const ctx = this.history.map(m => `${m.role === "user" ? "س" : "ج"}: ${m.content}`).join(" | ");

    // 1. محرك الحوار السحابي الحر السريع (مهلة 4 ثوانٍ)
    try {
      const q = encodeURIComponent(`${this.persona} [${ctx}]`);
      const url = "https://text." + "pollinations" + ".ai/" + q;
      const res = await this.withTimeout(fetch(url), 4000);
      if (res && res.ok) {
        const txt = (await res.text()).trim();
        if (txt && txt.length > 4 && !txt.includes("<html")) {
          this.addTurn("assistant", txt);
          return txt;
        }
      }
    } catch (e) {}

    // 2. قاعدة المعرفة العلمية الفورية (ويكيبيديا العربية - مهلة 3 ثوانٍ)
    try {
      const k = encodeURIComponent(userMsg.replace(/[؟?]/g, "").trim().slice(0, 50));
      const wUrl = "https://ar." + "wikipedia" + ".org/w/api.php?action=query&list=search&srsearch=" + k + "&format=json&origin=*";
      const wRes = await this.withTimeout(fetch(wUrl), 3000);
      if (wRes && wRes.ok) {
        const wData = await wRes.json();
        const snip = wData?.query?.search?.[0]?.snippet?.replace(/<[^>]+>/g, "");
        if (snip) {
          const ans = `${snip}. تحب نتعمق بالتفاصيل العملية لو ننتقل لنقطة ثانية؟`;
          this.addTurn("assistant", ans);
          return ans;
        }
      }
    } catch (e) {}

    // 3. رد حواري محلي ذكي يضمن توقف الدوار فوراً وعدم بقاء الشاشة معلقة
    const localAns = typeof buildSmartFallback === "function"
      ? buildSmartFallback(userMsg).main
      : "تم استلام سؤالك؛ الشبكة بطيئة حالياً، اكتب تفاصيل أكثر حول هدفك وسأرتب لك خطة العمل.";
    this.addTurn("assistant", localAns);
    return localAns;
  }
};
