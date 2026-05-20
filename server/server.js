import express from "express";
require("dotenv").config();
import cors from "cors";
import innitRouter from "./src/routes";
import { connectDatabase } from "./src/config/connectDatabase";
import { createServer } from "http"; // Tạo server HTTP

const app = express();

app.use(
  cors({
    origin: process.env.CLIENT_URL,
    methods: ["POST", "PUT", "DELETE", "GET"],
  })
);
app.use(express.json({ limit: "10mb" }));
app.use(express.urlencoded({ extended: true, limit: "10mb" }));

connectDatabase();
innitRouter(app);

// Tạo server HTTP
const httpServer = createServer(app);

// Khởi tạo WebSocket server

const port = process.env.PORT || 5000;
const listenner = httpServer.listen(port, () => {
  console.log(`Server is running on port ${listenner.address().port}`);
});
