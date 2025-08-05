const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');
const connectDB = require('./config/db'); // ✅ ประกาศครั้งเดียว

dotenv.config();
connectDB(); // ✅ เชื่อม MongoDB

const app = express();
app.use(cors());
app.use(express.json());

app.get('/', (req, res) => {
  res.send('Train Ticket API is running!');
});

const PORT = process.env.PORT || 5001; // ลองเปลี่ยนพอร์ต
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
