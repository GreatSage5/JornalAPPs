require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const Journal = require('../models/Journal');

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Connect to MongoDB
mongoose.connect(process.env.MONGODB_URI)
    .then(() => console.log('Connected to MongoDB'))
    .catch(err => console.error('MongoDB connection error:', err));

// --- API Routes ---

// Get all entries
app.get('/api/entries', async (req, res) => {
    try {
        // Sort by newest first
        const entries = await Journal.find().sort({ date: -1 }); 
        res.json(entries);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

// Create a new entry
app.post('/api/entries', async (req, res) => {
    const newEntry = new Journal({
        title: req.body.title,
        content: req.body.content
    });

    try {
        const savedEntry = await newEntry.save();
        res.status(201).json(savedEntry);
    } catch (err) {
        res.status(400).json({ message: err.message });
    }
});

// Start Server
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));