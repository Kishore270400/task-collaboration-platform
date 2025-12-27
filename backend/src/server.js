
import http from "http";
import dotenv from "dotenv";
import { Server } from "socket.io";
import app from "./app.js";
import connectDB from "./config/db.js";
import { taskSocket } from "./sockets/taskSocket.js";

dotenv.config();
connectDB();

const server = http.createServer(app);
const io = new Server(server, { cors: { origin: "*" } });
taskSocket(io);

server.listen(process.env.PORT, () =>
  console.log("Server running on port", process.env.PORT)
);
