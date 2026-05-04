require('dotenv').config();

const express = require('express');
const mongoose = require('mongoose');
const postsRoutes = require('./routes/posts.routes');

const app = express();

app.use(express.json());

app.use('/api/v1/posts', postsRoutes);

app.get('/', (req, res) => {
  res.send('Blogify API is running!');
});

const PORT = process.env.PORT || 3000;

mongoose.connect('mongodb://127.0.0.1:27017/blogify')
  .then(() => {
    console.log("✅ DB connected");

    app.listen(PORT, () => {
      console.log(`🚀 Server running on port ${PORT}`);
    });
  })
  .catch(err => console.log("❌ DB error:", err.message));