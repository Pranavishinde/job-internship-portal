// const mongoose = require("mongoose"); // only once

// const userSchema = new mongoose.Schema({
//     username: {
//         type: String,
//         required: true,
//         unique: true
//     },
//     email: {
//         type: String,
//         required: true,
//         unique: true
//     },
//     password: {
//         type: String,
//         required: true
//     },
//     role: {
//         type: String,
//         enum: ["student", "company"],
//         required: true
//     },
//     studentDetails: {
//         name: String,
//         location: String,
//         education: String,
//         skills: String,
//         photo: String,
//         resume: String
//     },
//     companyDetails: {
//         companyName: String,
//         website: String,
//         location: String,
//         description: String,
//         logo: String
//     }
// }, { timestamps: true });

// module.exports = mongoose.model("User", userSchema);

const express = require("express");
const router = express.Router();
const bcrypt = require("bcrypt");

const User = require("../models/User");


// ================= SIGNUP =================
router.post("/signup", async(req, res) => {
    try {
        console.log("Signup request received");

        let { username, email, password, role } = req.body;

        username = username.trim().toLowerCase();
        email = email.trim().toLowerCase();

        // Check existing user
        const existingUser = await User.findOne({
            $or: [{ username }, { email }]
        });

        if (existingUser) {
            return res.status(400).json({
                message: "Username or Email already exists"
            });
        }

        // Hash password
        const hashedPassword = await bcrypt.hash(password, 10);

        // Create user
        const newUser = new User({
            username,
            email,
            password: hashedPassword,
            role
        });

        await newUser.save();

        console.log("✅ User Saved");

        res.status(201).json({
            message: "Signup successful!"
        });

    } catch (error) {
        console.error("❌ Signup Error:", error);
        res.status(500).json({
            message: "Server error"
        });
    }
});


// ================= LOGIN =================
router.post("/login", async(req, res) => {
    try {
        console.log("Login request received");

        let { username, password, role } = req.body;

        username = username.trim().toLowerCase();

        if (process.env.ADMIN_USERNAME && username === process.env.ADMIN_USERNAME.trim().toLowerCase() && process.env.ADMIN_PASSWORD && password === process.env.ADMIN_PASSWORD && role === "admin") {
            return res.json({
                message: "Admin login successful!",
                user: {
                    id: "admin",
                    username: "admin",
                    email: "admin@interconnect.local",
                    role: "admin"
                }
            });
        }

        const user = await User.findOne({ username });

        if (!user) {
            return res.status(400).json({
                message: "Invalid username or password"
            });
        }

        const isMatch = await bcrypt.compare(password, user.password);

        if (!isMatch) {
            return res.status(400).json({
                message: "Invalid username or password"
            });
        }

        if (user.role !== role) {
            return res.status(400).json({
                message: "Invalid role selection"
            });
        }

        res.json({
            message: "Login successful!",
            user: {
                id: user._id,
                username: user.username,
                email: user.email,
                role: user.role,
                studentDetails: user.studentDetails || null,
                companyDetails: user.companyDetails || null
            }
        });

    } catch (error) {
        console.error("❌ Login Error:", error);
        res.status(500).json({
            message: "Server error"
        });
    }
});


module.exports = router;
