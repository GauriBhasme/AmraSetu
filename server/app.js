import express from 'express';
import cors from 'cors';
import authRouter from "./routes/auth/Auth.js";
import resourceRouter from "./routes/resources.js";
import chatRouter from './routes/chatRoutes.js';
import officeRouter from "./routes/officeRoutes.js";
import schemeRouter from "./routes/schemeRoutes.js";
import complaintRouter from "./routes/complaintRoutes.js";
import userRouter from "./routes/userRoutes.js";
import notificationRouter from "./routes/notificationRoutes.js";
import feedbackRouter from "./routes/feedbackRoutes.js";

const app = express()

const allowedOrigins = new Set(
  (process.env.CLIENT_ORIGINS || process.env.CLIENT_ORIGIN || "http://localhost:5173")
    .split(",")
    .map((origin) => origin.trim())
    .filter(Boolean)
);

const isAllowedOrigin = (origin = "") => {
  if (allowedOrigins.has(origin)) return true;
  return /^http:\/\/(localhost|127\.0\.0\.1):\d+$/.test(origin);
};

app.use(
  cors({
    origin(origin, callback) {
      if (!origin || isAllowedOrigin(origin)) {
        callback(null, true);
        return;
      }

      callback(new Error(`CORS blocked origin: ${origin}`));
    },
    credentials: true,
  })
);
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use("/api/auth", authRouter);
app.use('/api/chat', chatRouter);
app.use("/api/offices", officeRouter);
app.use("/api/schemes", schemeRouter);
app.use("/api/complaints", complaintRouter);
app.use("/api/users", userRouter);
app.use("/api/notifications", notificationRouter);
app.use("/api/feedback", feedbackRouter);
app.use("/api", resourceRouter);

export default app
