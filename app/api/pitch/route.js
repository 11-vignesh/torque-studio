// Runs on the server, so the API key never reaches the browser
const MODEL = "gemini-3.8-flash";

export async function POST(request) {
  const { idea } = await request.json().catch(() => ({}));
  if (typeof idea !== "string" || !idea.trim() || idea.length > 200) {
    return Response.json({ error: "Describe your car business in 1 to 200 characters." }, { status: 400 });
  }
  if (!process.env.GEMINI_API_KEY) {
    return Response.json({ error: "AI is not set up yet. Add GEMINI_API_KEY." }, { status: 500 });
  }

  const prompt = `You work at a design agency for car brands. For the business below, give a tagline, two suggested services (from UI/UX design, web development, branding, digital marketing) and a first step. Plain text, under 80 words.\nBusiness: ${idea}`;

  try {
    const res = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/${MODEL}:generateContent`, {
      method: "POST",
      headers: { "Content-Type": "application/json", "x-goog-api-key": process.env.GEMINI_API_KEY },
      body: JSON.stringify({ contents: [{ parts: [{ text: prompt }] }] }),
    });
    if (!res.ok) {
      console.error("Gemini error", res.status, await res.text());
      return Response.json({ error: "The AI is busy. Try again in a minute." }, { status: 502 });
    }
    const data = await res.json();
    const pitch = data.candidates?.[0]?.content?.parts?.map((p) => p.text).join("");
    if (!pitch) return Response.json({ error: "No answer came back. Try again." }, { status: 502 });
    return Response.json({ pitch });
  } catch {
    return Response.json({ error: "Could not reach the AI. Try again." }, { status: 502 });
  }
}
