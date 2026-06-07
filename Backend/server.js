const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
require('dotenv').config();

const app = express();
app.use(cors());
app.use(express.json());

// MongoDB Connection
mongoose.connect(process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/supermarket_billing')
    .then(() => console.log("MongoDB Connected"))
    .catch(err => console.log(err));

// Model
const BillSchema = new mongoose.Schema({
    userId: String,
    billNo: String,
    customer: String,
    phone: Number,
    date: { type: Date, default: Date.now },
    items: [{ name: String, qty: Number, price: Number }],
    total: Number,
    note: String
});

const Bill = mongoose.model('Bill', BillSchema);

// Routes
app.post('/api/bills', async (req, res) => {
    try {
        const newBill = new Bill(req.body);
        console.log(req.body)
        console.log(newBill)
        await newBill.save();
        res.status(201).json(newBill);
    } catch (err) {
        res.status(400).json({ error: err.message });
    }
});

app.get('/api/bills/detail/:id', async (req, res) => {
    try {
        const bill = await Bill.findById(req.params.id);
        if (!bill) return res.status(404).json({ message: "Bill not found" });
        res.json(bill);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

app.get('/api/bills/:userId', async (req, res) => {
    try {
        const bills = await Bill.find({ userId: req.params.userId });
        res.json(bills);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

app.delete('/api/bills/:id', async (req, res) => {
    try {
        await Bill.findByIdAndDelete(req.params.id);
        res.json({ message: "Deleted" });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));