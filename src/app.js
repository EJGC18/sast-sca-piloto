const express = require('express');
const db = require('./db');
const crypto = require('crypto');
const { exec } = require('child_process');
const path = require('path');
const fs = require('fs');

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

app.get('/archivo', (req, res) => {
  const ruta = path.join(__dirname, '..', 'files', req.query.nombre);
  res.send(fs.readFileSync(ruta, 'utf8'));
});

app.get('/ping', (req, res) => {
  exec('ping -c 1 ' + req.query.host, (err, salida) => {
    res.send(salida);
  });
});

app.get('/hash', (req, res) => {
  const hash = crypto.createHash('md5').update(String(req.query.clave)).digest('hex');
  res.json({ hash });
});

if (require.main === module) {
  app.listen(3000);
}

module.exports = app;
