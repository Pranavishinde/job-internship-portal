const mongoose = require('mongoose');

const postSchema = new mongoose.Schema({
    companyEmail: String,
    postType: String, // "internship" or "job"
    title: String,
    location: String,
    skills: String,
    deadline: Date,
    paidStatus: String,
    salary: String,
    experience: String,
    openings: Number,
    description: String,
    logo: String
});

module.exports = mongoose.model('Post', postSchema);