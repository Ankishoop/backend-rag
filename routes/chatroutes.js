import express from "express";
import redisClient from "../utils/redisClient.js";

const router = express.Router();

// POST /chat - store a new user message (for now, just echo back)
router.post("/chat", async (req, res) => {
  const { message } = req.body;
  console.log("🚀 ~ message:", message);
  const sessionId = req.sessionId;
  console.log("🚀 ~ sessionId:", sessionId);

  if (!message) {
    return res.status(400).json({ error: "Message is required" });
  }

  // Save to Redis chat history
  const entry = { role: "user", content: message, timestamp: Date.now() };
  console.log("🚀 ~ entry:", entry);
  await redisClient.rPush(`chat:${sessionId}`, JSON.stringify(entry));

  return res.json({
    sessionId,
    reply: `Echo: ${message}`,
  });
});

// GET /history/:id - fetch chat history
router.get("/history/:id", async (req, res) => {
  const { id } = req.params;
  const history = await redisClient.lRange(`chat:${id}`, 0, -1);
  console.log("🚀 ~ history:", history);
  const parsed = history.map((msg) => JSON.parse(msg));
  console.log("🚀 ~ parsed:", parsed);
  res.json({ sessionId: id, history: parsed });
});

// DELETE /reset/:id - clear chat history
router.delete("/reset/:id", async (req, res) => {
  const { id } = req.params;
  await redisClient.del(`chat:${id}`);
  res.json({ sessionId: id, message: "Session cleared" });
});

export default router;
