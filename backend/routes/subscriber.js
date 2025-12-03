const express = require('express');
const router = express.Router();
const Subscriber = require('../models/Subscriber');


// POST /api/subscribe
router.post('/', async (req, res) => {
try {
const { email } = req.body;
if (!email) return res.status(400).json({ error: 'Email required' });


const existing = await Subscriber.findOne({ email });
if (existing) return res.status(200).json({ message: 'Already subscribed' });


const s = new Subscriber({ email });
await s.save();
res.status(201).json({ message: 'Subscribed' });
} catch (err) {
res.status(500).json({ error: 'Server error' });
}
});


module.exports = router;