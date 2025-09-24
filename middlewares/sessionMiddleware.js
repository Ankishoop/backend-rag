import { v4 as uuidv4 } from "uuid";

// Middleware to ensure a sessionId exists
export function ensureSessionId(req, res, next) {
  let sessionId = req.headers["x-session-id"] || req.query.sessionId;

  if (!sessionId) {
    sessionId = uuidv4();
    res.setHeader("x-session-id", sessionId); // return to frontend
  }

  req.sessionId = sessionId;
  next();
}
