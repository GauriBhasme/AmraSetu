<<<<<<< HEAD
import app from 'app'
const port = 3000
=======
import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import authRouter from "./routes/auth/Auth.js";
import resourceRouter from "./routes/resources.js";
>>>>>>> 8809bc7 (auth)

dotenv.config();

const app = express();
const port = process.env.PORT || 5000;

app.use(
  cors({
    origin: process.env.CLIENT_ORIGIN || "http://localhost:5173",
    credentials: true,
  })
);
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.get("/health", (_req, res) => {
  res.status(200).json({ status: "ok", database: "supabase" });
});

app.use("/api/auth", authRouter);
app.use("/api", resourceRouter);

app.get("/", (_req, res) => {
  res.send("AmraSetu Backend API Started");
});

app.listen(port, () => {
  console.log(`Server listening on port ${port}`);
  console.log(`Visit: http://localhost:${port}`);
});
