const express = require("express");
const router = express.Router();
const Bill = require("../models/Bill");

// Create Bill
router.post("/", async (req, res) => {
  try {
    const bill = new Bill(req.body);
    await bill.save();
    res.status(201).json(bill);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Get All Bills for User
router.get("/:userId", async (req, res) => {
  try {
    const bills = await Bill.find({ userId: req.params.userId });
    res.json(bills);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Delete Bill
router.delete("/:id", async (req, res) => {
  try {
    await Bill.findByIdAndDelete(req.params.id);
    res.json({ message: "Bill deleted" });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;
