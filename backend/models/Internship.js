// const mongoose = require('mongoose');

// const internshipSchema = new mongoose.Schema({
//     companyName: String,
//     companyEmail: String,
//     logo: String,
//     title: String,
//     location: String,
//     deadline: String,
//     skills: String,
//     experience: String,
//     paidStatus: String,
//     salary: String,
//     openings: Number,
//     duration: String,
//     category: String,
//     perks: String,
//     workHours: String,
//     contactPerson: String,
//     contactEmail: String,
//     companyWebsite: String,
//     jobType: String,
//     mode: String,
//     description: String
// });

// module.exports = mongoose.model('Internship', internshipSchema);
const mongoose = require('mongoose');

const internshipSchema = new mongoose.Schema({
    companyName: {
        type: String,
        required: true
    },
    companyEmail: {
        type: String
    },
    logo: {
        type: String
    },
    title: {
        type: String,
        required: true
    },
    location: {
        type: String
    },
    deadline: {
        type: String
    },
    skills: {
        type: String
    },
    experience: {
        type: String
    },
    paidStatus: {
        type: String
    },
    salary: {
        type: String
    },
    openings: {
        type: Number
    },
    duration: {
        type: String
    },
    category: {
        type: String
    },
    perks: {
        type: String
    },
    workHours: {
        type: String
    },
    contactPerson: {
        type: String
    },
    contactEmail: {
        type: String
    },
    companyWebsite: {
        type: String
    },
    jobType: {
        type: String
    },
    mode: {
        type: String
    },
    description: {
        type: String
    },

    // ✅ IMPORTANT FIELD
    status: {
        type: String,
        enum: ["Pending", "Open", "Closed"],
        default: "Pending"
    },

    // (optional but professional)
    createdAt: {
        type: Date,
        default: Date.now
    }
});

module.exports = mongoose.model('Internship', internshipSchema);