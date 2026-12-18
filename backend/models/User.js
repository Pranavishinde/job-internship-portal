// // backend/models/User.js
// const mongoose = require("mongoose"); // ✅ Only once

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
// backend/models/User.js
// backend/models/User.js
// backend/models/User.js
// const mongoose = require("mongoose");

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

//     // 👇 STUDENT DETAILS
//     studentDetails: {
//         name: String,
//         location: String,
//         education: String,
//         skills: String,
//         photo: String,
//         resume: String
//     },

//     // 👇 COMPANY DETAILS
//     companyDetails: {
//         companyName: String,
//         website: String,
//         location: String,
//         description: String,
//         logo: String
//     },

//     // ⭐ NEW: FAVORITES
//     favorites: [{
//         postId: {
//             type: String,
//             required: true
//         },
//         type: {
//             type: String,
//             enum: ["internship", "job"],
//             required: true
//         }
//     }]

// }, { timestamps: true });

// module.exports = mongoose.model("User", userSchema);


const mongoose = require("mongoose");

const userSchema = new mongoose.Schema({
    username: {
        type: String,
        required: true,
        unique: true
    },
    email: {
        type: String,
        required: true,
        unique: true
    },
    password: {
        type: String,
        required: true
    },
    role: {
        type: String,
        enum: ["student", "company"],
        required: true
    },
    lastLoginAt: {
        type: Date,
        default: null
    },
    loginCount: {
        type: Number,
        default: 0
    },
    studentDetails: {
        name: String,
        location: String,
        education: String,
        skills: String,
        photo: String,
        resume: String
    },
    companyDetails: {
        companyName: String,
        website: String,
        location: String,
        description: String,
        logo: String
    },
    favorites: [{
        postId: {
            type: String,
            required: true
        },
        type: {
            type: String,
            enum: ["internship", "job"],
            required: true
        }
    }]
}, { timestamps: true });

module.exports = mongoose.model("User", userSchema);