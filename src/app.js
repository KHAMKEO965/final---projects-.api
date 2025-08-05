// src/app.js
const express = require('express');
const app = express();
const trainRoutes = require('./routes/trainRoutes');
app.use('/api/trains', trainRoutes);
const trainRoutes = require('./routes/trainRoutes');
app.use('/api/trains', trainRoutes);

app.get('/', (req, res) => {
  res.send('Train Ticket API is running');
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});