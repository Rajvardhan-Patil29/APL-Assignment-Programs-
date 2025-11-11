const express = require('express');
const app = express();
const port = 3000;

// Middleware to parse JSON bodies
app.use(express.json());

app.post('/', (req, res) => {
  res.send('This is a POST request.');
});

app.post('/data', (req, res) => {
    const data = req.body;
    res.json({
        message: 'Data received!',
        data: data
    });
});

app.listen(port, () => {
  console.log(`Server listening at http://localhost:${port}`);
});
