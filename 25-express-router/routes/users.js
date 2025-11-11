const express = require('express');
const router = express.Router();

// GET all users
router.get('/', (req, res) => {
  res.send('List of all users');
});

// GET a specific user
router.get('/:id', (req, res) => {
  res.send(`Details of user ${req.params.id}`);
});

module.exports = router;
