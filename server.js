
const express = require("express");
const helmet = require("helmet");
const rateLimit = require("express-rate-limit");
const path = require("path");

const app = express();
const PORT = Number(process.env.PORT || 3040);

const MODEL = "qwen2.5:3b";
const OLLAMA_URL = "http://127.0.0.1:11434";

app.disable("x-powered-by");

app.use(helmet({
  contentSecurityPolicy: {
    directives: {
      defaultSrc: ["'self'"],
      scriptSrc: ["'self'", "'unsafe-inline'", "https://unpkg.com", "https://cdn.jsdelivr.net"],
      styleSrc: ["'self'", "'unsafe-inline'", "https://fonts.googleapis.com", "https://unpkg.com"],
      fontSrc: ["'self'", "https://fonts.gstatic.com", "data:"],
      imgSrc: ["'self'", "data:", "blob:", "https://*.tile.openstreetmap.org"],
      connectSrc: ["'self'", "http://127.0.0.1:11434", "https://overpass-api.de", "https://*.tile.openstreetmap.org", "https://cdn.jsdelivr.net"],
      workerSrc: ["'self'", "blob:"],
      objectSrc: ["'none'"],
      baseUri: ["'self'"],
      frameAncestors: ["'none'"]
    }
  }
}));

app.use(express.json({ limit: "32kb" }));
app.use(express.static(path.join(__dirname, "public")));

const aiLimiter = rateLimit({
  windowMs: 60000,
  limit: 10,
  standardHeaders: "draft-7",
  legacyHeaders: false
});

app.get("/api/status", async (_req, res) => {
  try {
    const response = await fetch(`${OLLAMA_URL}/api/tags`);
    if (!response.ok) throw new Error("Ollama unavailable");

    const data = await response.json();

    const modelAvailable = data.models?.some(
      model => model.name === MODEL ||
               model.name.startsWith(MODEL + ":")
    );

    res.json({
      ok: true,
      aiReady: Boolean(modelAvailable),
      provider: "Ollama",
      model: MODEL
    });
  } catch (error) {
    res.status(503).json({
      ok: false,
      aiReady: false,
      provider: "Ollama",
      error: "Ollama is not responding"
    });
  }
});

app.post("/api/ai", aiLimiter, async (req, res) => {
  const text = typeof req.body?.text === "string"
    ? req.body.text.trim()
    : "";

  const language = req.body?.language === "en"
    ? "English"
    : "Arabic";

  const history = Array.isArray(req.body?.history)
    ? req.body.history.slice(-6)
    : [];

  if (!text || text.length > 4000) {
    return res.status(400).json({
      error: "Please enter a message (maximum 4000 characters)."
    });
  }

  try {
    const messages = [
      {
        role: "system",
        content: `You are Dawaya, a friendly general health information assistant.
Reply in ${language}.
Provide general educational health information only.
Never diagnose, prescribe, or recommend starting or stopping medicines or changing doses.
Encourage users to consult a qualified doctor or pharmacist.
For emergencies in Egypt, advise calling ambulance number 123 immediately.
Encourage minors to involve a trusted adult.
Be kind, clear, and concise.`
      },
      ...history
        .filter(item =>
          item &&
          ["user", "assistant"].includes(item.role) &&
          typeof item.content === "string"
        )
        .map(item => ({
          role: item.role,
          content: item.content.slice(0, 1600)
        })),
      { role: "user", content: text }
    ];

    const response = await fetch(`${OLLAMA_URL}/api/chat`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        model: MODEL,
        messages,
        stream: false,
        options: { temperature: 0.3 }
      }),
      signal: AbortSignal.timeout(120000)
    });

    if (!response.ok) {
      throw new Error(`Ollama returned ${response.status}`);
    }

    const result = await response.json();
    const answer = result.message?.content?.trim();

    if (!answer) throw new Error("Empty AI response");

    res.json({ answer });

  } catch (error) {
    console.error("Ollama error:", error.message);
    res.status(502).json({
      error: "Dawaya AI could not connect. Check that Ollama is running."
    });
  }
});

app.get("*", (_req, res) => {
  res.sendFile(path.join(__dirname, "public", "index.html"));
});

app.listen(PORT, () => {
  console.log(`Dawaya running at http://localhost:${PORT}`);
  console.log("AI provider: Ollama");
  console.log(`AI model: ${MODEL}`);
});
