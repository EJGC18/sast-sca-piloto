const express = require('express');
const db = require('./db');

const app = express();

app.get('/health', (req, res) => {
  res.json({ ok: true });
});

if (require.main === module) {
  app.listen(3000);
}

module.exports = app;
