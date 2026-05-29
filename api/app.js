import express from "express";
import cors from "cors";
import authRouter from "./routes/auth/Auth.js";
import resourceRouter from "./routes/resources.js";
import chatRouter from "./routes/chatRoutes.js";
import officesRoutes from "./routes/offices.js";
import geoRoutes from "./routes/geoRoutes.js";
import transportRouter from "./routes/transportRoutes.js";


const app = express();

const clientOrigin = process.env.CLIENT_ORIGIN 
  ? process.env.CLIENT_ORIGIN.replace(/\/$/, "") 
  : "https://amra-setu-j4no.vercel.app";

  //test connection to DB
app.get("/health", (_req, res) => {
  res.status(200).json({ status: "ok", database: "supabase" });
});

app.get("/", (_req, res) => {
  res.send("AmraSetu Backend API Started");
});

app.use(
  cors({
    origin: (origin, callback) => {
      if (!origin || /^http:\/\/localhost:\d+$/.test(origin) || origin === "https://amra-setu-j4no.vercel.app" || origin === clientOrigin) {
        callback(null, true);
      } else {
        callback(new Error("Not allowed by CORS"));
      }
    },
    credentials: true,
  })
);

app.use(express.json());
app.use(
  express.urlencoded({
    extended: true,
  })
);

app.use("/api/auth", authRouter);
app.use("/api/chat", chatRouter);
app.use("/api/offices", officesRoutes);
app.use("/api/geo", geoRoutes);
app.use("/api/transport", transportRouter);
app.use("/api", resourceRouter);

app.use("/api", (_req, res) => {
  res.status(404).json({
    success: false,
    type: "error",
    reply: "API route not found",
  });
});

app.use((error, _req, res, _next) => {
  console.error("Unhandled API error:", error);
  res.status(500).json({
    success: false,
    type: "error",
    reply: "Internal Server Error",
  });
});

export default app;
