const express = require('express');
const router = express.Router();
const Application = require('../models/Application');
const Post = require('../models/Post');

router.post('/apply', async(req, res) => {
    const { email, type, postId, resume } = req.body;

    try {
        const post = await Post.findById(postId);
        if (!post) return res.status(404).json({ message: "Post not found" });

        // check if student already applied
        const existing = await Application.findOne({ studentEmail: email, postId });
        if (existing) return res.status(400).json({ message: "Already applied" });

        const application = new Application({
            studentEmail: email,
            postId,
            postType: type,
            companyEmail: post.companyEmail,
            resume
        });

        await application.save();
        res.json({ success: true, message: "Applied successfully" });
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

module.exports = router;