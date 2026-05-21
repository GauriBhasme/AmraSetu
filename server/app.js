import express from 'express';
import cors from 'cors';
import authRouter from "./routes/auth/Auth.js";
import resourceRouter from "./routes/resources.js";
import chatRouter from './routes/chatRoutes.js';

const app = express()

app.use(
  cors({
    origin: process.env.CLIENT_ORIGIN || "http://localhost:5173",
    credentials: true,
  })
);
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use("/api/auth", authRouter);
app.use('/api/chat', chatRouter);
app.use("/api", resourceRouter);

export default app