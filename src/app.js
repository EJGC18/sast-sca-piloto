const express = require('express');
const db = require('./db');

const app = express();

app.get('/health', (req, res) => {
  res.json({ ok: true });
});

app.get('/usuarios', (req, res) => {
  const consulta = "SELECT id, name FROM users WHERE name = '" + req.query.nombre + "'";
  db.all(consulta, (err, filas) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json(filas);
  });
});

app.get('/saludo', (req, res) => {
  res.send('<h1>Hola ' + req.query.nombre + '</h1>');
});

if (require.main === module) {
  app.listen(3000);
}

module.exports = app;
