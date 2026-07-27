const express = require('express');
const router = express.Router();
const Alert = require('../models/Alert');

router.get('/', async (req, res) => {
    try {
        const alert = await Alert.find()
        res.json(alert);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

router.get('/:id', async (req, res) => {
    try {
        const alert = await Alert.findById(req.params.id);
        res.json(alert);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

router.post('/', async (req, res) => {
    try {
        const newAlert = await Alert.create(req.body);
        res.status(201).json(newAlert);
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
});

router.put('/:id', async (req, res) => {
    try {
        const updatedAlert = await Alert.findByIdAndUpdate(
            req.params.id,
            req.body,
            { new: true }
        );
        if (!updatedAlert) return res.status(404).json({ message: 'Alert tidak ditemukan' });
        res.json(updatedAlert);
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
});

module.exports = router;