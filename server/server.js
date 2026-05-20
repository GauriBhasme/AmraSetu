import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import authRouter from "./routes/auth/Auth.js";
import resourceRouter from "./routes/resources.js";

dotenv.config();

const app = express();
const port = process.env.PORT || 5000;

const corsOptions = {
  origin: [
    "http://localhost:5173",
    "http://localhost:5174",
    "http://localhost:5175",
    "http://localhost:5176",
  ],
  credentials: true,
  methods: ["GET", "POST", "PUT", "DELETE", "OPTIONS"],
  allowedHeaders: ["Content-Type", "Authorization"],
};

app.use(cors(corsOptions));

// Explicit OPTIONS handler for preflight requests
app.options(/.*/, cors(corsOptions));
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
