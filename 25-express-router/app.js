const express = require('express');
const app = express();
const port = 3000;

const usersRouter = require('./routes/users');

app.use('/users', usersRouter);

app.get('/', (req, res) => {
  res.send('Homepage');
});

app.listen(port, () => {
  console.log(`Server listening at http://localhost:${port}`);
});
