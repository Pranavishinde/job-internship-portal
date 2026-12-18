const express = require('express');
const router = express.Router();
const Application = require('../models/Application');

// Student applies for a Job or Internship
router.post('/', async(req, res) => {
    try {
        const application = new Application(req.body);
        await application.save();
        res.status(201).json({ message: "Application submitted!" });
    } catch (err) {
        res.status(500).json({ message: "Failed to submit application", error: err.message });
    }
});

module.exports = router;