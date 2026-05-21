<<<<<<< HEAD
import app from './app.js'
=======
>>>>>>> 383492633126854561a547339d164b3c29897e82
import express from "express";
import dotenv from "dotenv";
<<<<<<< HEAD
// import cors from 'cors';
=======
import authRouter from "./routes/auth/Auth.js";
import resourceRouter from "./routes/resources.js";
>>>>>>> 383492633126854561a547339d164b3c29897e82

dotenv.config();

const port = process.env.PORT || 5000;

<<<<<<< HEAD
=======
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

>>>>>>> 383492633126854561a547339d164b3c29897e82
app.get("/health", (_req, res) => {
  res.status(200).json({ status: "ok", database: "supabase" });
});

app.get("/", (_req, res) => {
  res.send("AmraSetu Backend API Started");
});

app.listen(port, () => {
  console.log(`Server listening on port ${port}`);
  console.log(`Visit: http://localhost:${port}`);
});
