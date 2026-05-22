const express = require('express');
const { exec } = require('child_process');

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware para JSON
app.use(express.json());

// Servir archivos estáticos desde la carpeta public
app.use(express.static('public'));

// Endpoint para apagar
app.post('/shutdown', (req, res) => {
  res.send('Apagando servidor...');

  exec('sudo /sbin/shutdown now', (error, stdout, stderr) => {
    if (error) {
      console.error('Error:', error);
    }
  });
});

app.listen(PORT, '0.0.0.0', () => {
  console.info(`Servidor corriendo en http://localhost:${PORT}`);
});