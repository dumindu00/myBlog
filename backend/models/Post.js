const mongoose = require('mongoose');


const PostSchema = new mongoose.Schema({
title: { type: String, required: true },
excerpt: { type: String },
content: { type: String },
author: { type: String, default: 'Admin' },
createdAt: { type: Date, default: Date.now },
coverImage: { type: String } // optional URL
});


module.exports = mongoose.model('Post', PostSchema);