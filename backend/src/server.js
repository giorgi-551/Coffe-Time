import express from "express";
import cors from "cors";
import postsRouter from "./routes/posts.js";
import authRoutes from "./routes/auth.js";


const app = express();

app.use(cors({ origin: true, credentials: true }));
app.use(express.json({ limit: "2mb" }));

app.get("/", (req, res) => res.json({ ok: true, service: "imaji-blog-api" }));
app.use("/posts", postsRouter);
app.use("/auth", authRoutes);

const PORT = process.env.PORT || 4000;
app.listen(PORT, () => console.log(`API running on http://localhost:${PORT}`));
