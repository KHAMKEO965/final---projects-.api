const express = require('express');
const router = express.Router();
const Train = require('../models/Train');

// GET: ดูรายการรถไฟทั้งหมด
router.get('/', async (req, res) => {
  try {
    const trains = await Train.find();
    res.json(trains);
  } catch (error) {
    res.status(500).json({ message: 'เกิดข้อผิดพลาด', error });
  }
});

// POST: เพิ่มรถไฟใหม่
router.post('/', async (req, res) => {
  const { name, from, to, departureTime, seatsAvailable } = req.body;
  const newTrain = new Train({ name, from, to, departureTime, seatsAvailable });

  try {
    await newTrain.save();
    res.status(201).json({ message: 'เพิ่มรถไฟเรียบร้อยแล้ว', train: newTrain });
  } catch (error) {
    res.status(400).json({ message: 'เพิ่มรถไฟไม่สำเร็จ', error });
  }
});

// PUT: แก้ไขข้อมูลรถไฟ
router.put('/:id', async (req, res) => {
  try {
    const updatedTrain = await Train.findByIdAndUpdate(req.params.id, req.body, { new: true });
    res.json({ message: 'อัปเดตรถไฟสำเร็จ', train: updatedTrain });
  } catch (error) {
    res.status(400).json({ message: 'แก้ไขไม่สำเร็จ', error });
  }
});

// DELETE: ลบรถไฟ
router.delete('/:id', async (req, res) => {
  try {
    await Train.findByIdAndDelete(req.params.id);
    res.json({ message: 'ลบรถไฟเรียบร้อยแล้ว' });
  } catch (error) {
    res.status(400).json({ message: 'ลบไม่สำเร็จ', error });
  }
});

module.exports = router;
