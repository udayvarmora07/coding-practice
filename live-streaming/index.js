import http from "http";
import express from "express";
import path from "path";
import { Server as SocketIO } from "socket.io";
import { spawn } from "child_process";

const app = express();

// const options = [
//   "-i",
//   "-",
//   "-c:v",
//   "libx264",
//   "-preset",
//   "ultrafast",
//   "-tune",
//   "zerolatency",
//   "-r",
//   `${25}`,
//   "-g",
//   `${25 * 2}`,
//   "-keyint_min",
//   25,
//   "-crf",
//   "25",
//   "-pix_fmt",
//   "yuv420p",
//   "-sc_threshold",
//   "0",
//   "-profile:v",
//   "main",
//   "-level",
//   "3.1",
//   "-c:a",
//   "aac",
//   "-b:a",
//   "128k",
//   "-ar",
//   128000 / 4,
//   "-f",
//   "flv",
//   `rtmp://localhost/live/test`,
// ];

const options = [
  "-re",
  "-i",
  "-",
  "-c:v",
  "libx264",
  "-preset",
  "veryfast",
  "-crf",
  "18",
  "-r",
  "30",
  "-b:v",
  "4000k",
  "-maxrate",
  "4000k",
  "-bufsize",
  "8000k",
  "-vf",
  "scale=1280:720",
  "-an",
  "-f",
  "flv",
  "rtmp://localhost/live/test",
];

const ffmpegProcess = spawn("ffmpeg", options);

ffmpegProcess.stdout.on("data", (data) => {
  console.log(`ffmpeg stdout: ${data}`);
});

ffmpegProcess.stderr.on("data", (data) => {
  console.error(`ffmpeg stderr: ${data}`);
});

ffmpegProcess.on("close", (code) => {
  console.log(`ffmpeg process exited with code ${code}`);
});

const server = http.createServer(app);
const io = new SocketIO(server);

app.use(express.static(path.resolve("./public")));

io.on("connection", (socket) => {
  console.log("socket connected: ", socket.id);

  socket.on("binarystream", (stream) => {
    console.log("binary stream incoming: ", stream);

    ffmpegProcess.stdin.write(stream, (err) => {
      console.log("Err", err);
    });
  });
});

server.listen(3000, () => {
  console.log(`Server Listening on port: 3000`);
});
