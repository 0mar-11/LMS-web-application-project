const mongoose = require('mongoose');

const lessonSchema = new mongoose.Schema({
  t: String,        // عنوان الـ lesson
  type: String,     // video / file / quiz
  d: Number,        // المدة بالدقايق
  preview: Boolean  // مجانية للمعاينة؟
}, { _id: false });

const sectionSchema = new mongoose.Schema({
  title: String,
  lessons: [lessonSchema]
}, { _id: false });

const instructorSchema = new mongoose.Schema({
  name: String,
  role: String,
  avatar: String,
  bio: String,
  rating: Number,
  reviews: Number,
  students: Number,
  courses: Number
}, { _id: false });

const courseSchema = new mongoose.Schema({
   id:           { type: String, index: true },
  title:        { type: String, required: true },
  track:        { type: String, required: true },
  level:        { type: String, required: true },
  price:        { type: Number, required: true },
  trackName:    String,
  hue:          String,
  icon:         String,
  rating:       Number,
  rc:           Number,
  students:     Number,
  hours:        Number,
  img:          String,
  short:        String,
  desc:         [String],
  learn:        [String],
  requirements: [String],
  curriculum:   [sectionSchema],
  lessonsCount: Number,
  instructor:   instructorSchema,
  updated:      String
}, { timestamps: true });

module.exports = mongoose.model('Course', courseSchema);
