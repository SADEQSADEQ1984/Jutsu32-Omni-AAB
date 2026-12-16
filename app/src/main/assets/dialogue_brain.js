window.NawaDialogueBrain = {
  storageKey: "J32_CHAT_MEMORY",
  getHistory() {
    try { return JSON.parse(localStorage.getItem(this.storageKey) || "[]"); }
    catch (e) { return []; }
  },
  addTurn(role, text) {
    if (!text || text.trim().length < 1) return;
    const h = this.getHistory();
    h.push({ role, content: text.trim().slice(0, 3500) });
    localStorage.setItem(this.storageKey, JSON.stringify(h.slice(-14)));
  },
  async askLiveDialogue(userMsg) {
    this.addTurn("user", userMsg);
    if (window.NawaKnowledgeBase) {
      const mem = window.NawaKnowledgeBase.remember(userMsg);
      if (mem) { this.addTurn("assistant", mem); return mem; }
    }
    const userName = localStorage.getItem("J32_USER_NAME") || "صادق";
    const sysText = "أنت مساعد ذكي، فاهم، وخفيف الظل تتحدث العربية بطلاقة ووضوح وبأسلوب بشري طبيعي بدون مقدمات مكررة. اسم المستخدم هو " + userName + ".";
    const msgs = [{ role: "system", content: sysText }].concat(this.getHistory().slice(-8));

    try {
      const res = await fetch("/api/smart_chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ messages: msgs, prompt: userMsg })
      });
      if (res.ok) {
        const data = await res.json();
        if (data.reply && data.reply.length > 1) {
          this.addTurn("assistant", data.reply);
          return data.reply;
        }
      }
    } catch (e) {}

    if (window.NawaKnowledgeBase) {
      const localAns = window.NawaKnowledgeBase.findReply(userMsg);
      if (localAns) { this.addTurn("assistant", localAns); return localAns; }
    }
    return "يرجى التأكد من اتصال الإنترنت لإجراء الحوار المفتوح.";
  }
};