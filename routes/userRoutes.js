const express = require('express');
const router = express.Router();

// ตัวอย่าง route
router.post('/register', (req, res) => {
  res.send('Register user');
});

module.exports = router;
