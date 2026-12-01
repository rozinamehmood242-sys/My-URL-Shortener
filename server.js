const express = require('express');
const sqlite3 = require('sqlite3').verbose();
const app = express();
const PORT = 3000;

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

const db = new sqlite3.Database('urls.db');
db.run('CREATE TABLE IF NOT EXISTS urls (id INTEGER PRIMARY KEY, short_code TEXT UNIQUE, long_url TEXT)');

app.get('/', (req, res) => {
  res.send(`
    <h2>My URL Shortener</h2>
    <form action="/shorten" method="POST">
      <input type="text" name="long_url" placeholder="Long URL paste karo" style="width:300px" required />
      <button type="submit">Shorten</button>
    </form>
  `);
});

app.post('/shorten', (req, res) => {
  const long_url = req.body.long_url;
  const short_code = Math.random().toString(36).substring(2, 8);
  db.run('INSERT INTO urls (short_code, long_url) VALUES (?, ?)', [short_code, long_url], (err) => {
    if (err) return res.send('Error aa gaya');
    res.send(`<h3>Tumhara Short URL:</h3> <a href="http://localhost:3000/${short_code}">http://localhost:3000/${short_code}</a>`);
  });
});

app.get('/:code', (req, res) => {
  db.get('SELECT long_url FROM urls WHERE short_code = ?', [req.params.code], (err, row) => {
    if (!row) return res.send('Link nahi mila');
    res.redirect(row.long_url);
  });
});

app.listen(PORT, () => {
  console.log(`Server chal raha hai: http://localhost:${PORT}`);
});