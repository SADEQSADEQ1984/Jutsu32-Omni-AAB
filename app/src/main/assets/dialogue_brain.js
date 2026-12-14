// Nawa AI • Jutsu-32 Contextual Dialogue & Scientific Reasoning Brain
window.NawaDialogueBrain = {
  history: [],
  systemPersona: "أنت عقل تحليلي وعلمي متقدم داخل منظومة Jutsu-32. ناقش المستخدم بذكاء وعمق، اربط إجاباتك بسياق الحوار السابق، وقدم حقائق علمية وخطوات عملية مباشرة باللغة العربية الواضحة دون تكرار سؤاله أو استخدام كليشات جامدة.",

  addTurn(role, text) {
    if (!text || text.trim().length < 2) return;
    this.history.push({ role, content: text.trim() });
    if (this.history.length > 8) this.history = this.history.slice(-8);
  },

  buildContextualPrompt(userMsg) {
    this.addTurn("user", userMsg);
    const contextLines = this.history.map(m => `${m.role === "user" ? "المستخدم" : "النظام"}: ${m.content}`).join("\n");
    return `${this.systemPersona}\n\nسياق الحوار الأخير:\n${contextLines}\n\nأجب الآن بذكاء وعمق على آخر رسالة للمستخدم:`;
  },

  async askLiveDialogue(userMsg) {
    const fullPrompt = this.buildContextualPrompt(userMsg);

    // 1. المحاولة أولاً عبر الخوادم المربوطة في NawaProGateway (إذا توفر مفتاح أو وسيط)
    if (window.NawaProGateway) {
      const gw = await window.NawaProGateway.executeSmart(fullPrompt, "DEEP_LOGIC");
      if (gw && gw.response && !gw.response.startsWith("[JUTSU-32 OFFLINE")) {
        this.addTurn("assistant", gw.response);
        return gw.response;
      }
    }

    // 2. الاتصال المباشر بمحرك الحوار السحابي المفتوح (بدون حاجة لمفتاح API)
    try {
      const res = await fetch("https://pollinations.ai", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          messages: [
            { role: "system", content: this.systemPersona },
            ...this.history
          ],
          model: "openai"
        })
      });
      if (res.ok) {
        const reply = (await res.text()).trim();
        if (reply && reply.length > 5 && !reply.includes("<!DOCTYPE")) {
          this.addTurn("assistant", reply);
          return reply;
        }
      }
    } catch (e) {}

    // 3. البحث العلمي المباشر من ويكيبيديا العربية كخط دفاع معرفي
    try {
      const qEnc = encodeURIComponent(userMsg.slice(0, 60));
      const wRes = await fetch(`https://wikipedia.org{qEnc}&format=json&origin=*`);
      const wData = await wRes.json();
      const snippet = wData?.query?.search?.[0]?.snippet?.replace(/<[^>]+>/g, "");
      if (snippet) {
        const wikiReply = `استناداً إلى القاعدة المعرفية حول هذا الموضوع: ${snippet}... هل نناقش الجانب التطبيقي أم التفاصيل العلمية لهذه النقطة؟`;
        this.addTurn("assistant", wikiReply);
        return wikiReply;
      }
    } catch (e) {}

    return null;
  }
};
