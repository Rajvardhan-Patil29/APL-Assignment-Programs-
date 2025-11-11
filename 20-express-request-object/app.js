const express = require('express');
const app = express();
const port = 3000;

// Middleware to parse JSON bodies
app.use(express.json());

// 1. req.params
app.get('/user/:id', (req, res) => {
  res.send(`User ID: ${req.params.id}`);
});

// 2. req.query
app.get('/search', (req, res) => {
  res.send(`Search query: ${req.query.q}`);
});

// 3. req.body
app.post('/login', (req, res) => {
  const { username, password } = req.body;
  res.send(`Username: ${username}, Password: ${password}`);
});

// 4. req.method
app.all('/info', (req, res) => {
  res.send(`Request method: ${req.method}`);
});

// 5. req.headers
app.get('/headers', (req, res) => {
  res.json(req.headers);
});

app.listen(port, () => {
  console.log(`Server listening at http://localhost:${port}`);
});
