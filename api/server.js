import dotenv from "dotenv";
dotenv.config();

import "./services/langfuse.js";

import app from './app.js'

const port = process.env.PORT || 5000;

app.listen(port, () => {
  console.log(`Server listening on port ${port}`);
  console.log(`Visit: http://localhost:${port}`);
});
export default app;
