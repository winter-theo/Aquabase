import express from "express";
import cors from "cors";
import authRoutes from "./routes/authRoutes";
import userRoutes from "./routes/userRoutes";
import fishRoutes from "./routes/fishRoutes";
import articleRoutes from "./routes/articleRoutes";
import messageRoutes from "./routes/messageRoutes";
import adminRoutes from "./routes/adminRoutes";
import { attachCurrentUser } from "./controllers/middleware";

const app = express();

app.use(cors({
  origin: "https://aquabase.vercel.app"
}));

app.use(express.json());
app.use(attachCurrentUser);

app.get("/health", (_req, res) => {
  res.status(200).json({ status: "ok" });
});

app.use("/api/auth", authRoutes);
app.use("/api/users", userRoutes);
app.use("/api/fish", fishRoutes);
app.use("/api/articles", articleRoutes);
app.use("/api", messageRoutes);
app.use("/api/admin", adminRoutes);

const port = process.env.PORT ? Number(process.env.PORT) : 3000;
app.listen(port, () => {
  console.log(`API listening on port ${port}`);
});