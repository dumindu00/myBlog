require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');


const postsRoute = require('./routes/posts');
const subscribeRoute = require('./routes/subscribe');


const app = express();
const PORT = process.env.PORT || 4000;


app.use(express.json());
app.use(cors({ origin: process.env.FRONTEND_URL || 'http://localhost:5173' }));


app.use('/api/posts', postsRoute);
app.use('/api/subscribe', subscribeRoute);


app.get('/', (req, res) => res.send('Blog API running'));


mongoose
.connect(process.env.MONGO_URI, { useNewUrlParser: true, useUnifiedTopology: true })
.then(() => {
console.log('MongoDB connected');
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
})
.catch((err) => {
console.error('MongoDB connection error', err);
});