// const express = require('express');
// const router = express.Router();
// const Internship = require('../models/Internship');

// // ✅ Post Internship
// router.post('/', async(req, res) => {
//     try {
//         const internship = new Internship({
//             ...req.body,
//             companyEmail: req.body.contactEmail || req.body.companyEmail
//         });
//         await internship.save();
//         res.status(201).json({ message: "Internship posted successfully!", internship });
//     } catch (err) {
//         console.error(err);
//         res.status(500).json({ message: "Failed to post internship", error: err.message });
//     }
// });

// // ✅ Get All Internships
// router.get('/', async(req, res) => {
//     try {
//         const internships = await Internship.find();
//         res.json(internships);
//     } catch (err) {
//         console.error(err);
//         res.status(500).json({ message: "Failed to load internships", error: err.message });
//     }
// });

// // ✅ Delete Internship (used by Admin)
// router.delete('/:id', async(req, res) => {
//     try {
//         await Internship.findByIdAndDelete(req.params.id);
//         res.json({ message: 'Internship deleted successfully!' });
//     } catch (err) {
//         console.error(err);
//         res.status(500).json({ message: 'Server error', error: err.message });
//     }
// });

// module.exports = router;
const express = require('express');
const router = express.Router();
const Internship = require('../models/Internship');

// ✅ Post Internship
router.post('/', async(req, res) => {
    try {
        if (!req.body.companyEmail) {
            return res.status(400).json({ message: "Company email is required. Please login as a company first." });
        }

        // Use companyEmail sent from frontend (logged-in company)
        const internship = new Internship({
            ...req.body,
            companyEmail: req.body.companyEmail // <-- FIXED: don't use contactEmail
        });

        await internship.save();
        res.status(201).json({ message: "Internship posted successfully!", internship });
    } catch (err) {
        console.error(err);
        res.status(500).json({ message: "Failed to post internship", error: err.message });
    }
});

// ✅ Get All Internships
router.get('/', async(req, res) => {
    try {
        const filter = req.query.companyEmail ? { companyEmail: req.query.companyEmail } : {};
        const internships = await Internship.find(filter).sort({ createdAt: -1 });
        res.json(internships);
    } catch (err) {
        console.error(err);
        res.status(500).json({ message: "Failed to load internships", error: err.message });
    }
});

// ✅ Delete Internship (used by Admin)
router.delete('/:id', async(req, res) => {
    try {
        await Internship.findByIdAndDelete(req.params.id);
        res.json({ message: 'Internship deleted successfully!' });
    } catch (err) {
        console.error(err);
        res.status(500).json({ message: 'Server error', error: err.message });
    }
});

module.exports = router;
