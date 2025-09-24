import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import chatRoutes from "./routes/chatroutes.js";
import { ensureSessionId } from "./middlewares/sessionMiddleware.js";

dotenv.config();
connectDB();
const app = express();
app.use(cors());
app.use(express.json());

// Attach session middleware globally
app.use(ensureSessionId);

// Routes
app.use("/api/", chatRoutes);
import connectDB from "./utils/dbConnect.js";

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`🚀 Server running on port ${PORT}`));
