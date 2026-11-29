const express = require("express");
const http = require("http");
const path = require("path");
const { Server } = require("socket.io");

const app = express();
const server = http.createServer(app);
const io = new Server(server);
const PORT = process.env.PORT || 3015;

app.use(express.static(path.join(__dirname, "public")));

const activeUsers = new Map();

io.on("connection", (socket) => {
  socket.on("join", (username) => {
    const cleanName = String(username || "Anonymous").trim().slice(0, 32);
    activeUsers.set(socket.id, cleanName);
    io.emit("system", `${cleanName} joined the chat`);
    io.emit("users", Array.from(activeUsers.values()));
  });

  socket.on("chat_message", (text) => {
    const sender = activeUsers.get(socket.id) || "Anonymous";
    io.emit("chat_message", {
      sender,
      text: String(text || "").slice(0, 500),
      time: new Date().toLocaleTimeString()
    });
  });

  socket.on("disconnect", () => {
    const name = activeUsers.get(socket.id);
    if (name) {
      activeUsers.delete(socket.id);
      io.emit("system", `${name} left the chat`);
      io.emit("users", Array.from(activeUsers.values()));
    }
  });
});

if (require.main === module) {
  server.listen(PORT, () => console.log(`Exp 15 Socket.IO Chat running on http://localhost:${PORT}`));
}

module.exports = { app, server, io };
