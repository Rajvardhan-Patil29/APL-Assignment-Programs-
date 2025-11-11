const express = require('express');
const app = express();
const port = 3000;

// Set the view engine to ejs
app.set('view engine', 'ejs');

// 1. res.send()
app.get('/send', (req, res) => {
  res.send('This is a simple text response.');
});

// 2. res.json()
app.get('/json', (req, res) => {
  res.json({ message: 'This is a JSON response.' });
});

// 3. res.status()
app.get('/status', (req, res) => {
  res.status(404).send('Page not found.');
});

// 4. res.redirect()
app.get('/redirect', (req, res) => {
  res.redirect('https://www.google.com');
});

// 5. res.render()
app.get('/render', (req, res) => {
  res.render('index', {
    title: 'EJS Template',
    message: 'This page was rendered using res.render()',
  });
});

app.listen(port, () => {
  console.log(`Server listening at http://localhost:${port}`);
});
