import mongoose from "../utils/dbConnect";

const chatTranscriptSchema = new mongoose.Schema({
  sessionId: {
    type: String,
    required: true,
    unique: true, // Each session has only one transcript
  },
  messages: {
    type: [
      {
        role: { type: String, required: true },
        content: { type: String, required: true },
        timestamp: { type: Date, default: Date.now },
      },
    ],
    default: [],
  },
  createdAt: {
    type: Date,
    default: Date.now,
  },
});

const ChatTranscript = mongoose.model("ChatTranscript", chatTranscriptSchema);

export default ChatTranscript;
