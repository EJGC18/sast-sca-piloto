const sqlite3 = require('sqlite3');

const db = new sqlite3.Database(':memory:');

db.serialize(() => {
  db.run('CREATE TABLE users (id INTEGER PRIMARY KEY, name TEXT, password TEXT)');
  db.run("INSERT INTO users (name, password) VALUES ('ana', 'x'), ('luis', 'y')");
});

module.exports = db;
