const mongoose = require('mongoose');

const reviewSchema = new mongoose.Schema({
  courseId: { type: mongoose.Schema.Types.ObjectId, ref: 'Course', required: true },
  name:     { type: String, required: true },
  avatar:   String,
  stars:    { type: Number, required: true, min: 1, max: 5 },
  text:     { type: String, required: true },
  date:     String,
  mine:     { type: Boolean, default: false }
}, { timestamps: true });

module.exports = mongoose.model('Review', reviewSchema);