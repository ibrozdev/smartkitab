import express from "express";
import dotenv from "dotenv";
import { connectDB } from "./config/db.js";
dotenv.config();

const app = express();
const port = process.env.PORT | 3000;
app.use(express.json());

app.get("/helthy", (req, res) => {
  res.status(200).json({
    status: "success",
    message: "ok"
  })
});

connectDB(process.env.MONGO_URL);

app.use((req, res) => {
  res.status(404).json({
    status: "failed",
    message: `The requested resource was not found ${req.originalUrl}`,
  });
});

app.listen(port, () => {
  console.log(`server runing on this url http://localhost:${port}`);
});
