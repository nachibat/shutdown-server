const express = require('express');
const { exec } = require('child_process');
const http = require('http');
const { Server } = require('socket.io');

const app = express();
const server = http.createServer(app);
const io = new Server(server);

const PORT = process.env.PORT || 3000;

// Middleware para JSON
app.use(express.json());

// Servir archivos estáticos desde la carpeta public
app.use(express.static('public'));

// Endpoint para apagar
app.post('/shutdown', (req, res) => {
  res.send('Apagando servidor...');

  // Notificar a todos los clientes antes de apagar
  io.emit('servidor-apagando');

  setTimeout(() => {
    exec('sudo /sbin/shutdown now', (error, stdout, stderr) => {
      if (error) {
        console.error('Error:', error);
      }
    });
  }, 1000);

});

server.listen(PORT, '0.0.0.0', () => {
  console.info(`Servidor corriendo en http://localhost:${PORT}`);
});