const express = require('express');
const app = express();
const port = 3000;

app.get('/', (req, res) => {
  res.send('This is a GET request.');
});

app.listen(port, () => {
  console.log(`Server listening at http://localhost:${port}`);
});
