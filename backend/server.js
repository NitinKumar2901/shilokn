import express from "express";
import dotenv from "dotenv";
import cookieParser from "cookie-parser";
import cors from "cors";
import chatbotRoutes from "./routes/chatbot.js";
import { connectDB } from "./config/db.js";
import authRoutes from "./routes/auth.js";
import userRoutes from "./routes/users.js";

dotenv.config();
connectDB();

const app = express();
const PORT = process.env.PORT || 5000;
console.log("GEMINI KEY:", process.env.GEMINI_API_KEY);

app.use(express.json());
app.use(cookieParser());
app.use(cors({
  origin: "http://localhost:5173",
  credentials: true
}));

app.use("/api/auth", authRoutes);
app.use("/api/users", userRoutes);
app.use("/api/chatbot", chatbotRoutes);
app.get("/", (req, res) => res.send("hello world"));

app.listen(PORT,() => console.log(`Server running on http://localhost:${PORT}`));
