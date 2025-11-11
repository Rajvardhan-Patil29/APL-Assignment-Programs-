const express = require('express');
const app = express();
const port = 3000;

// Logger middleware
const logger = (req, res, next) => {
  console.log(`${req.method} ${req.url}`);
  next();
};

// Use the logger middleware for all routes
app.use(logger);

app.get('/', (req, res) => {
  res.send('Homepage');
});

app.get('/about', (req, res) => {
  res.send('About page');
});

app.listen(port, () => {
  console.log(`Server listening at http://localhost:${port}`);
});
