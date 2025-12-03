require('dotenv').config();
const mongoose = require('mongoose');
const Post = require('./models/Post');


const data = [
{
title: 'Welcome to the Blog',
excerpt: 'This is the first sample post',
content: 'Full content goes here. This is a seeded post for the demo.',
author: 'Admin'
},
{
title: 'Second Post',
excerpt: 'Another example post',
content: 'More content',
author: 'Editor'
},
{
title: 'How to use this blog',
excerpt: 'A short guide',
content: 'Details on how to run and modify the blog.'
},
{
title: 'Tech Stack',
excerpt: 'React + Tailwind + Node + MongoDB',
content: 'Why we chose the stack.'
}
];


mongoose
.connect(process.env.MONGO_URI)
.then(async () => {
await Post.deleteMany({});
await Post.insertMany(data);
console.log('Seeded posts');
process.exit(0);
})
.catch((err) => {
console.error(err);
process.exit(1);
});