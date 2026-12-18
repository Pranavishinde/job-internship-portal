const mongoose = require('mongoose');

const jobSchema = new mongoose.Schema({
    companyName: String,
    companyEmail: String,
    logo: String,
    title: String,
    location: String,
    deadline: String,
    skills: String,
    experience: String,
    paidStatus: String,
    salary: String,
    openings: Number,
    duration: String,
    category: String,
    perks: String,
    workHours: String,
    contactPerson: String,
    contactEmail: String,
    companyWebsite: String,
    jobType: String,
    mode: String,
    description: String,
    status: {
        type: String,
        enum: ["Pending", "Open", "Closed"],
        default: "Open"
    },
    createdAt: {
        type: Date,
        default: Date.now
    }
});

module.exports = mongoose.model('Job', jobSchema);
