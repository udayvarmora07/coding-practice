// const express = require("express");
// const http = require("http");
// const socketIO = require("socket.io");
import express from "express";
import http from "http";
import { Server as socketIO } from "socket.io";

const app = express();
const server = http.createServer(app);
const io = new socketIO(server); // Socket.io initialized

app.set("view engine", "ejs");

// Serve your views and static files
app.use(express.static("public"));

io.on("connection", (socket) => {
  console.log("User connected: " + socket.id);

  socket.on("screen-data", (data) => {
    // forward screen data to admin clients
    console.log("data: ", data);
    socket.broadcast.emit("admin-receive-stream", data);
  });

  socket.on("disconnect", () => {
    console.log("User disconnected: " + socket.id);
  });
});

app.get("/exam", (req, res) => {
  res.render("student"); // student screen
});

app.get("/admin", (req, res) => {
  res.render("admin"); // admin screen
});

server.listen(3000, () => {
  console.log("Server running on http://localhost:3000");
});
