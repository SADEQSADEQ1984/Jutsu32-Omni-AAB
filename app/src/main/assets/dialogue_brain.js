// Nawa AI • Jutsu-32 Fast Contextual Dialogue & Scientific Reasoning Brain
window.NawaDialogueBrain = {
  history: [],
  systemPersona: "أنت محاور علمي وعملي ذكي داخل منظومة Jutsu-32. أجب بالعربية الواضحة، اربط إجابتك بالحوار السابق، وقدم معلومة مباشرة ومفيدة دون حشو.",

  addTurn(role, text) {
    if (!text || text.trim().length < 2) return;
    this.history.push({ role, content: text.trim() });
    if (this.history.length > 8) this.history = this.history.slice(-8);
  },

  async askLiveDialogue(userMsg) {
    this.addTurn("user", userMsg);
    const ctx = this.history.map(m => `${m.role === "user" ? "سؤال" : "جواب"}: ${m.content}`).join(" | ");

    // 1. المحاولة السريعة عبر الخوادم المفعلة بمفتاح (مهلة 4 ثوانٍ)
    if (window.NawaProGateway) {
      try {
        const gw = await Promise.race([
          window.NawaProGateway.executeSmart(`${this.systemPersona}\nالسياق: ${ctx}`, "DEEP_LOGIC"),
          new Promise((_, rej) => setTimeout(() => rej("TIMEOUT"), 4000))
        ]);
        if (gw?.response && !gw.response.startsWith("[JUTSU-32 OFFLINE")) {
          this.addTurn("assistant", gw.response);
          return gw.response;
        }
      } catch (e) {}
    }

    // 2. محرك الحوار السحابي الحر السريع (مهلة 6 ثوانٍ)
    try {
      const promptEnc = encodeURIComponent(`${this.systemPersona}\nالحوار السابق: ${ctx}\nأجب باختصار وعمق على آخر سؤال:`);
      const url = "https://text." + "pollinations" + ".ai/" + promptEnc;
      const res = await fetch(url, { signal: AbortSignal.timeout(6000) });
      if (res.ok) {
        const reply = (await res.text()).trim();
        if (reply && reply.length > 5 && !reply.includes("<!DOCTYPE")) {
          this.addTurn("assistant", reply);
          return reply;
        }
      }
    } catch (e) {}

    // 3. قاعدة المعرفة العلمية الفورية (ويكيبيديا العربية - مهلة 4 ثوانٍ)
    try {
      const qEnc = encodeURIComponent(userMsg.slice(0, 60));
      const wUrl = "https://ar." + "wikipedia" + ".org/w/api.php?action=query&list=search&srsearch=" + qEnc + "&format=json&origin=*";
      const wRes = await fetch(wUrl, { signal: AbortSignal.timeout(4000) });
      const wData = await wRes.json();
      const snippet = wData?.query?.search?.[0]?.snippet?.replace(/<[^>]+>/g, "");
      if (snippet) {
        const wikiReply = `المعلومة المعرفية: ${snippet}. هل نناقش تفاصيلها العملية؟`;
        this.addTurn("assistant", wikiReply);
        return wikiReply;
      }
    } catch (e) {}

    return null;
  }
};
