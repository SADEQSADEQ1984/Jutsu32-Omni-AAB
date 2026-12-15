export default async (req) => {
  if (req.method === "OPTIONS") {
    return new Response(null, { headers: { "Access-Control-Allow-Origin": "*", "Access-Control-Allow-Headers": "*" } });
  }
  try {
    const body = await req.json();
    const prompt = body.prompt || "";
    const orKey = process.env.OPENROUTER_API_KEY;
    const gemKey = process.env.GEMINI_API_KEY;

    if (orKey) {
      const r = await fetch("https://openrouter.ai", {
        method: "POST",
        headers: { "Content-Type": "application/json", "Authorization": `Bearer ${orKey}` },
        body: JSON.stringify({ model: "google/gemini-2.0-flash-001", messages: [{ role: "user", content: prompt }] })
      });
      const d = await r.json();
      const txt = d?.choices?.[0]?.message?.content;
      if (txt) return Response.json({ engine: "openrouter_cloud", response: txt }, { headers: { "Access-Control-Allow-Origin": "*" } });
    }

    if (gemKey) {
      const r = await fetch(`https://googleapis.com{gemKey}`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ contents: [{ parts: [{ text: prompt }] }] })
      });
      const d = await r.json();
      const txt = d?.candidates?.[0]?.content?.parts?.[0]?.text;
      if (txt) return Response.json({ engine: "gemini_cloud", response: txt }, { headers: { "Access-Control-Allow-Origin": "*" } });
    }

    return Response.json({ error: "No cloud key set" }, { status: 400, headers: { "Access-Control-Allow-Origin": "*" } });
  } catch (e) {
    return Response.json({ error: e.message }, { status: 500, headers: { "Access-Control-Allow-Origin": "*" } });
  }
};
