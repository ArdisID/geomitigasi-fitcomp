const express = require('express');
const router = express.Router();
const CitizenReport = require('../models/CitizenReport');

router.get('/', async (req, res) => {
    try {
        const citizenReport = await CitizenReport.find()
        res.json(citizenReport);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

router.get('/:id', async (req, res) => {
    try {
        const citizenReport = await CitizenReport.findById(req.params.id);
        res.json(citizenReport);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

router.post('/', async (req, res) => {
    try {
        const newReport = await CitizenReport.create(req.body);
        res.status(201).json(newReport);
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
});

router.put('/:id', async (req, res) => {
    try {
        const updatedReport = await CitizenReport.findByIdAndUpdate(
            req.params.id,
            req.body,
            { new: true }
        );
        if (!updatedReport) return res.status(404).json({ message: 'Laporan tidak ditemukan' });
        res.json(updatedReport);
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
});

module.exports = router;