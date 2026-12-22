// Cloudflare Pages Function: functions/api/chat.js
// Add OPENAI_API_KEY as a secret in the Cloudflare Pages project settings.
export async function onRequestPost({ request, env }) {
  if (!env.OPENAI_API_KEY) {
    return Response.json({ error: "Server setup needed: OPENAI_API_KEY is not configured." }, { status: 503 });
  }
  let body;
  try { body = await request.json(); }
  catch { return Response.json({ error: "Invalid request body." }, { status: 400 }); }

  const messages = Array.isArray(body.messages) ? body.messages : [];
  if (!messages.length || messages.length > 16) {
    return Response.json({ error: "Send between 1 and 16 recent messages." }, { status: 400 });
  }
  const input = messages
    .filter(m => ["user", "assistant"].includes(m.role) && typeof m.content === "string")
    .map(m => ({ role: m.role, content: m.content.slice(0, 6000) }));

  try {
    const upstream = await fetch("https://api.openai.com/v1/responses", {
      method: "POST",
      headers: {
        "Authorization": `Bearer ${env.OPENAI_API_KEY}`,
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        model: env.OPENAI_MODEL || "gpt-4.1-mini",
        instructions: "You are ONYX-7, a helpful, clear, friendly AI chatbot. Be honest about uncertainty. Do not claim to have abilities or memory you do not have.",
        input,
        max_output_tokens: 900
      })
    });
    const result = await upstream.json();
    if (!upstream.ok) {
      return Response.json({ error: result.error?.message || "The AI provider returned an error." }, { status: upstream.status });
    }
    const reply = (result.output || [])
      .flatMap(item => item.content || [])
      .filter(part => part.type === "output_text")
      .map(part => part.text)
      .join("\n").trim();
    if (!reply) return Response.json({ error: "The AI provider returned an empty response." }, { status: 502 });
    return Response.json({ reply });
  } catch {
    return Response.json({ error: "Could not contact the AI provider." }, { status: 502 });
  }
}
