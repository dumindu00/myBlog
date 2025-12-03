const express = require('express');
const router = express.Router();
const Post = require('../models/Post');


// GET /api/posts - list posts, newest first
router.get('/', async (req, res) => {
try {
const posts = await Post.find().sort({ createdAt: -1 }).limit(100);
res.json(posts);
} catch (err) {
res.status(500).json({ error: 'Server error' });
}
});


// POST /api/posts - create post (simple endpoint for seeding/testing)
router.post('/', async (req, res) => {
try {
const { title, excerpt, content, author, coverImage } = req.body;
const post = new Post({ title, excerpt, content, author, coverImage });
await post.save();
res.status(201).json(post);
} catch (err) {
res.status(400).json({ error: 'Bad request' });
}
});


module.exports = router;