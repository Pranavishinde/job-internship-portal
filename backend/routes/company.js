const express = require('express');
const router = express.Router();
const Company = require('../models/Company');
const Application = require('../models/Application');

router.post('/company-login', async(req, res) => {
    const { email, password } = req.body;

    try {
        const company = await Company.findOne({ email, password });
        if (!company) return res.status(400).json({ message: "Invalid email or password" });

        // Fetch all applications for this company
        const applications = await Application.find({ companyEmail: email });

        res.json({ message: "Login successful", applications });
    } catch (err) {
        res.status(500).json({ message: "Server error", error: err.message });
    }
});

module.exports = router;