const express = require('express');
const router = express.Router();
const Job = require('../models/Job');

// Post Job
router.post('/', async(req, res) => {
    try {
        if (!req.body.companyEmail) {
            return res.status(400).json({ message: "Company email is required. Please login as a company first." });
        }

        const job = new Job({
            ...req.body,
            companyEmail: req.body.companyEmail
        });
        await job.save();
        res.status(201).json({ message: "Job posted!", job });
    } catch (err) {
        res.status(500).json({ message: "Failed to post job", error: err.message });
    }
});

// Get All Jobs
router.get('/', async(req, res) => {
    try {
        const filter = req.query.companyEmail ? { companyEmail: req.query.companyEmail } : {};
        const jobs = await Job.find(filter).sort({ createdAt: -1 });
        res.json(jobs);
    } catch (err) {
        res.status(500).json({ message: "Failed to load jobs", error: err.message });
    }
});

module.exports = router;
