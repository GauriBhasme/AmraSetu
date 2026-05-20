import app from './app.js'
import express from "express";
import dotenv from "dotenv";
// import cors from 'cors';

dotenv.config();

process.on("uncaughtException", (error) => {
  console.error("Uncaught exception:", error);
});

process.on("unhandledRejection", (reason) => {
  console.error("Unhandled rejection:", reason);
});

const port = process.env.PORT || 5000;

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
