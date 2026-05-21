import express from "express";
import cors from "cors";
import authRouter from "./routes/auth/Auth.js";
import resourceRouter from "./routes/resources.js";
import chatRouter from "./routes/chatRoutes.js";
import officesRoutes from "./routes/offices.js";
import geoRoutes from "./routes/geoRoutes.js";


const app = express();
// https://amra-setu-j4no.vercel.app/
app.use(
  cors({
    origin: process.env.CLIENT_ORIGIN || "http://localhost:5173/",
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
app.use("/api", resourceRouter);
app.use("/api/geo", geoRoutes);

export default app;
