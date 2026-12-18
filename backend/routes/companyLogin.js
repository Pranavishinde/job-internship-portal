const express = require('express');
const router = express.Router();
const Company = require('../models/Company');
const Application = require('../models/Application');
const User = require('../models/User');
const Profile = require('../models/Profile');
const Job = require('../models/Job');
const Internship = require('../models/Internship');
const bcrypt = require('bcrypt');

function normalizeEmail(email) {
    return typeof email === 'string' ? email.trim().toLowerCase() : '';
}

async function buildCompanyApplications(email) {
    const normalizedEmail = normalizeEmail(email);
    const applications = await Application.find({ companyEmail: normalizedEmail })
        .sort({ dateApplied: -1 })
        .lean();

    return Promise.all(applications.map(async application => {
        let studentName = '';
        let education = '';
        let skills = '';
        let resume = application.resume || null;
        let postTitle = '';

        const user = await User.findOne({ email: application.studentEmail }).select('_id').lean();

        if (user) {
            const profile = await Profile.findOne({ userId: user._id }).lean();

            if (profile) {
                studentName = profile.name || '';
                education = profile.education || '';
                skills = profile.skills || '';
                resume = resume || profile.resume || null;
            }
        }

        if (application.postType === 'internship') {
            const internship = await Internship.findById(application.postId).select('title').lean();
            postTitle = internship && internship.title ? internship.title : '';
        } else if (application.postType === 'job') {
            const job = await Job.findById(application.postId).select('title').lean();
            postTitle = job && job.title ? job.title : '';
        }

        return {
            ...application,
            studentName,
            education,
            skills,
            resume,
            postTitle
        };
    }));
}

// Company login - supports companies stored in `Company` collection or as `User` with role 'company'
router.post('/', async(req, res) => {
    const email = normalizeEmail(req.body.email);
    const { password } = req.body;
    try {
        // 1) Try Company collection (legacy/plaintext)
        let company = await Company.findOne({ email });

        if (company) {
            // If company password is stored plaintext, match directly
            if (company.password === password) {
                const applications = await buildCompanyApplications(email);
                return res.json({ message: 'Login successful', applications });
            }
            // Otherwise fallthrough to check User collection for hashed password
        }

        // 2) Try User collection with role 'company' (passwords hashed)
        const user = await User.findOne({ email, role: 'company' });
        if (!user) return res.status(400).json({ message: 'Invalid credentials' });

        const match = await bcrypt.compare(password, user.password);
        if (!match) return res.status(400).json({ message: 'Invalid credentials' });

        // Fetch applications for this company
        const applications = await buildCompanyApplications(email);
        return res.json({ message: 'Login successful', applications });

    } catch (err) {
        res.status(500).json({ message: 'Server error', error: err.message });
    }
});

router.get('/:email/applications', async(req, res) => {
    try {
        const email = normalizeEmail(req.params.email);

        if (!email) {
            return res.status(400).json({ message: 'Company email is required' });
        }

        const company = await Company.findOne({ email }).lean();
        const user = await User.findOne({ email, role: 'company' }).lean();

        if (!company && !user) {
            return res.status(404).json({ message: 'Company not found' });
        }

        const applications = await buildCompanyApplications(email);
        res.json({ applications });
    } catch (err) {
        res.status(500).json({ message: 'Server error', error: err.message });
    }
});

module.exports = router;
