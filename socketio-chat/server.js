import express from "express";
import path from "path";
import { fileURLToPath } from "url";
import { Server } from "socket.io";
import http from "http";
import sqlite3 from "sqlite3"
import { open } from "sqlite"
const app = express();
const httpServer = http.createServer(app);
const PORT = 3000;
const io = new Server(httpServer);
const db = await open({
    filename: "chat.db",
    driver: sqlite3.Database
})

await db.exec(
    `create table if not exists messages(
        
    )`
)

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

app.use(express.static(path.join(__dirname, "/public")));

io.on("connection", async (socket) => {
  console.log("socket connection successfully: ", socket.id);

  socket.on("chat-message", (msg) => {
    // console.log("message: ", msg);
    io.emit("chat-message", msg);
  });

  socket.on("hello", (arg1, arg2, arg3) => {
    console.log("arg1: ", arg1);
    console.log("arg2: ", arg2);
    console.log("arg3: ", arg3);
  });

  socket.emit("hello", "hiiiiiii", (err, res) => {
    if (err) {
      console.log("Error: ", err);
    } else {
      console.log(res.status);
    }
  });

  try {
    const response = await socket.emitWithAck("uv", "uday varmora");
    console.log(response.status);
  } catch (error) {
    console.log("error: ", error);
  }

  socket.join("join-room");
  socket.to("join-room").emit("room1", "room1");
  socket.except("join-room").emit("room2", "room2");
  socket.leave();

  socket.onAny((eventName, ...eventArgs) => {
    console.log("eventName: ", eventName);
    console.log("eventArgs: ", eventArgs);
  })

//   socket.onAnyOutgoing(((eventName, ...eventArgs) => {
//     console.log("outgoing eventName: ", eventName);
//     console.log("outgoing eventArgs: ", eventArgs);
//   }))

  socket.on("disconnect", () => {
    console.log("socket disconnected");
  });
});

app.get("/", (req, res) => {
  res.render("index");
});

httpServer.listen(PORT, () => {
  console.log(`Server Listening on http://localhost:${PORT}`);
});
