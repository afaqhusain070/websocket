import { WebSocketServer } from "ws";
import express from "express";

const app = express();
const port = 3000;

const server = app.listen(port, () => {
  console.log(`Server is listening on http://localhost:${port}`);
});

const wss = new WebSocketServer({ server });

wss.on("connection", (ws) => {
  console.log("New client connected");
  ws.send("Welcome new client!");
  ws.on("message", (message) => {
    console.log(`Received: ${message}`);
    ws.send(`Echo: ${message}`);
  });
  ws.on("close", () => {
    console.log("Client disconnected");
  });
});
