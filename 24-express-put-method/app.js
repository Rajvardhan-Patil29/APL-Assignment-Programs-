const express = require('express');
const app = express();
const port = 3000;

// Middleware to parse JSON bodies
app.use(express.json());

app.put('/user/:id', (req, res) => {
    const userId = req.params.id;
    const updatedData = req.body;
    res.json({
        message: `User with ID ${userId} updated.`,
        data: updatedData
    });
});

app.listen(port, () => {
  console.log(`Server listening at http://localhost:${port}`);
});
