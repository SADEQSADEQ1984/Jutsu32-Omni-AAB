// Jutsu-32 Sovereign Edge Proxy (Cloudflare Worker)
// يحفظ مفاتيح Gemini و Groq و Azure في السحابة ويوزع الحصص للمستخدمين بأمان
export default {
  async fetch(request, env) {
    if (request.method === "OPTIONS") {
      return new Response(null, { headers: { "Access-Control-Allow-Origin": "*", "Access-Control-Allow-Headers": "*" } });
    }
    if (request.method !== "POST") return new Response("Jutsu-32 Edge Proxy Active", { status: 200 });

    try {
      const { prompt, taskType = "GENERAL", userTier = "FREE", deviceId = "anon" } = await request.json();
      if (!prompt) return Response.json({ error: "EMPTY_PROMPT" }, { status: 400 });

      // التحقق من حصة المستخدم (15 طلب مجاني يومياً، مفتوح للمشتركين)
      const today = new Date().toISOString().slice(0, 10);
      const quotaKey = `Q_${deviceId}_${today}`;
      if (userTier === "FREE" && env.QUOTA_KV) {
        const used = parseInt((await env.QUOTA_KV.get(quotaKey)) || "0");
        if (used >= 15) return Response.json({ error: "DAILY_QUOTA_EXCEEDED", limit: 15 }, { status: 429 });
        await env.QUOTA_KV.put(quotaKey, String(used + 1), { expirationTtl: 86400 });
      }

            // 0. التوجيه عبر OpenRouter إذا توفر المفتاح
      if (env.OPENROUTER_API_KEY) {
        const r = await fetch("https://openrouter.ai", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            "Authorization": `Bearer ${env.OPENROUTER_API_KEY}`,
            "HTTP-Referer": "https://jutsu32.com",
            "X-Title": "Nawa AI Jutsu-32"
          },
          body: JSON.stringify({ model: "google/gemini-2.0-flash-001", messages: [{ role: "user", content: prompt }] })
        });
        const d = await r.json();
        const txt = d?.choices?.[0]?.message?.content;
        if (txt) return Response.json({ engine: "edge_openrouter", response: txt }, { headers: { "Access-Control-Allow-Origin": "*" } });
      }

      // 1. المحاولة عبر Groq السريع للمحادثات والترجمة
      if ((taskType === "FAST_CHAT" || !env.GEMINI_API_KEY) && env.GROQ_API_KEY) {
        const r = await fetch("https://groq.com", {
          method: "POST",
          headers: { "Content-Type": "application/json", "Authorization": `Bearer ${env.GROQ_API_KEY}` },
          body: JSON.stringify({ model: "llama-3.3-70b-versatile", messages: [{ role: "user", content: prompt }] })
        });
        const d = await r.json();
        const txt = d?.choices?.[0]?.message?.content;
        if (txt) return Response.json({ engine: "edge_groq", response: txt }, { headers: { "Access-Control-Allow-Origin": "*" } });
      }

      // 2. المحاولة عبر Google Gemini للتحليل العميق والمهام العامة
      if (env.GEMINI_API_KEY) {
        const r = await fetch(`https://googleapis.com{env.GEMINI_API_KEY}`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ contents: [{ parts: [{ text: prompt }] }] })
        });
        const d = await r.json();
        const txt = d?.candidates?.[0]?.content?.parts?.[0]?.text;
        if (txt) return Response.json({ engine: "edge_gemini", response: txt }, { headers: { "Access-Control-Allow-Origin": "*" } });
      }

      return Response.json({ error: "NO_UPSTREAM_AVAILABLE" }, { status: 503 });
    } catch (e) {
      return Response.json({ error: "PROXY_INTERNAL_ERROR" }, { status: 500 });
    }
  }
};
