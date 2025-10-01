const express = require("express");
const http = require("http");
const { Server } = require("socket.io");

const app = express();
const server = http.createServer(app);
const io = new Server(server);

// Servir os arquivos estáticos do cliente
app.use(express.static("public"));

// Evento de conexão de um cliente
io.on("connection", (socket) => {
  console.log("Usuário conectado:", socket.id);

  // Receber mensagem de um cliente
  socket.on("chatMessage", (msg) => {
    console.log("Mensagem recebida:", msg);
    // Enviar para todos os clientes conectados
    io.emit("chatMessage", msg);
  });

  socket.on("disconnect", () => {
    console.log("Usuário desconectado:", socket.id);
  });
});

server.listen(3000, () => {
  console.log("Servidor rodando em http://localhost:3000");
});
