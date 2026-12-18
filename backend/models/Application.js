const mongoose = require('mongoose');

const applicationSchema = new mongoose.Schema({
    studentEmail: String,
    postId: String,
    postType: String, // Internship / Job
    companyEmail: String,
    resume: String,
    dateApplied: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Application', applicationSchema);
// const mongoose = require('mongoose'); // Import mongoose first — this is required!