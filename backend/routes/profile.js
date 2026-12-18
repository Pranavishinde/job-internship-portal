const express = require('express');
const router = express.Router();
const Profile = require('../models/Profile.js');
const User = require('../models/User.js');
const bcrypt = require('bcrypt');

// CREATE or UPDATE PROFILE
router.post('/', async(req, res) => {
    try {
        const { email, name, location, education, skills, photo, resume } = req.body;
        if (!email) return res.status(400).json({ success: false, message: "Email is required" });

        let user = await User.findOne({ email });
        if (!user) {
            // Auto-create user if doesn't exist
            const hashedPassword = await bcrypt.hash('temp1234', 10);
            user = new User({
                username: email.split('@')[0],
                email,
                password: hashedPassword,
                role: 'student'
            });
            await user.save();
        }

        let profile = await Profile.findOne({ userId: user._id });

        if (!profile) {
            profile = new Profile({
                userId: user._id,
                name,
                location,
                education,
                skills,
                photo,
                resume
            });
        } else {
            profile.name = name || profile.name;
            profile.location = location || profile.location;
            profile.education = education || profile.education;
            profile.skills = skills || profile.skills;
            profile.photo = photo || profile.photo;
            profile.resume = resume || profile.resume;
        }

        await profile.save();
        res.json({ success: true, message: "Profile saved successfully!", profile });

    } catch (error) {
        console.error(error);
        res.status(500).json({ success: false, message: "Server error" });
    }
});

// GET PROFILE BY EMAIL
router.get('/:email', async(req, res) => {
    try {
        const { email } = req.params;

        const user = await User.findOne({ email });
        if (!user) return res.status(404).json({ success: false, message: "User not found" });

        const profile = await Profile.findOne({ userId: user._id });
        if (!profile) return res.status(404).json({ success: false, message: "Profile not found" });

        res.json({ success: true, profile });

    } catch (err) {
        console.error(err);
        res.status(500).json({ success: false, message: "Server error" });
    }
});

module.exports = router;