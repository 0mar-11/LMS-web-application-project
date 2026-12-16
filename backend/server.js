require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const path = require('path');
const Course = require('./models/Course');
const Review = require('./models/Review');

const app = express();
app.use(cors());
app.use(express.json());

// Serve frontend static files
app.use(express.static(path.join(__dirname, '../frontend')));

// Connect DB
mongoose.connect(process.env.MONGODB_URI)
  .then(() => console.log('✅ MongoDB connected'))
  .catch(err => console.error('❌ DB error:', err.message));

/* ================= COURSES API (Main Collection) ================= */

// GET /api/courses — get all, with optional filters
app.get('/api/courses', async (req, res) => {
  try {
    const filter = {};
    if (req.query.track) filter.track = req.query.track;
    if (req.query.level) filter.level = req.query.level;
    if (req.query.search) {
      filter.title = { $regex: req.query.search, $options: 'i' };
    }
    const courses = await Course.find(filter).sort({ students: -1 });
    res.json(courses);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// GET /api/courses/:id — get one
app.get('/api/courses/:id', async (req, res) => {
  try {
    const id = req.params.id;
    let course = null;
    if (mongoose.Types.ObjectId.isValid(id)) course = await Course.findById(id);
    if (!course) course = await Course.findOne({ id: id });
    if (!course) return res.status(404).json({ error: 'Course not found' });
    res.json(course);
  } catch (err) { res.status(400).json({ error: err.message }); }
});

// POST /api/courses — add
app.post('/api/courses', async (req, res) => {
  try {
    const { title, track, level, price } = req.body;
    if (!title || !track || !level || price === undefined) {
      return res.status(400).json({ error: 'Missing required fields: title, track, level, price' });
    }
    const course = new Course(req.body);
    await course.save();
    res.status(201).json(course);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

// PUT /api/courses/:id — edit
app.put('/api/courses/:id', async (req, res) => {
  try {
    const id = req.params.id;
    let query = mongoose.Types.ObjectId.isValid(id) ? { _id: id } : { id: id };
    const course = await Course.findOneAndUpdate(query, req.body, { new: true });
    if (!course) return res.status(404).json({ error: 'Course not found' });
    res.json(course);
  } catch (err) { res.status(400).json({ error: err.message }); }
});

// DELETE /api/courses/:id — delete
app.delete('/api/courses/:id', async (req, res) => {
  try {
    const id = req.params.id;
    let query = mongoose.Types.ObjectId.isValid(id) ? { _id: id } : { id: id };
    const course = await Course.findOneAndDelete(query);
    if (!course) return res.status(404).json({ error: 'Course not found' });
    res.json({ message: 'Course deleted', id: id });
  } catch (err) { res.status(400).json({ error: err.message }); }
});

/* ================= REVIEWS API (Second Collection) ================= */

// GET /api/reviews?courseId=xxx
app.get('/api/reviews', async (req, res) => {
  try {
    const filter = {};
    if (req.query.courseId) {
      if (!mongoose.Types.ObjectId.isValid(req.query.courseId)) {
        return res.status(400).json({ error: 'Invalid courseId' });
      }
      filter.courseId = req.query.courseId;
    }
    const reviews = await Review.find(filter).sort({ date: -1 });
    res.json(reviews);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// POST /api/reviews — create one (the form the visitor fills)
app.post('/api/reviews', async (req, res) => {
  try {
    const { courseId, name, stars, text } = req.body;
    if (!courseId || !name || !stars || !text) {
      return res.status(400).json({ error: 'Missing required fields: courseId, name, stars, text' });
    }
    if (!mongoose.Types.ObjectId.isValid(courseId)) {
      return res.status(400).json({ error: 'Invalid courseId' });
    }
    const review = new Review(req.body);
    await review.save();
    res.status(201).json(review);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

// Fallback: serve frontend for any non-API route
app.get('*', (req, res) => {
  res.sendFile(path.join(__dirname, '../frontend/index.html'));
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`🚀 Server running on http://localhost:${PORT}`));