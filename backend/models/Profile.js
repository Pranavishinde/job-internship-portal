const mongoose = require('mongoose');

const profileSchema = new mongoose.Schema({
    userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    name: { type: String },
    location: { type: String },
    education: { type: String },
    skills: { type: String },
    photo: { type: String }, // Base64 or URL
    resume: { type: String } // Base64 or URL
}, { timestamps: true });

module.exports = mongoose.model('Profile', profileSchema);