import express from "express";
import cors from "cors";
import authRouter from "./routes/auth/Auth.js";
import resourceRouter from "./routes/resources.js";
import chatRouter from "./routes/chatRoutes.js";
import officesRoutes from "./routes/offices.js";
import geoRoutes from "./routes/geoRoutes.js";


const app = express();

const clientOrigin = process.env.CLIENT_ORIGIN 
  ? process.env.CLIENT_ORIGIN.replace(/\/$/, "") 
  : "http://localhost:5173";

app.use(
  cors({
    origin: true,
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
