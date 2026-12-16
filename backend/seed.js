require('dotenv').config();
const mongoose = require('mongoose');
const Course = require('./models/Course');
const Review = require('./models/Review');
const coursesData = require('./data');

async function seed() {
  try {
    // 1. اتصل بالـ Database
    await mongoose.connect(process.env.MONGODB_URI);
    console.log('✅ Connected to MongoDB');

    // 2. امسح أي بيانات قديمة (عشان متتكررش كل ما تشغل الـ seed)
    await Course.deleteMany({});
    await Review.deleteMany({});
    console.log('🧹 Cleared existing data');

    // 3. احقن الـ 13 كورس
    const insertedCourses = await Course.insertMany(coursesData);
    console.log(`📚 Inserted ${insertedCourses.length} courses`);

    // 4. احقن شوية Reviews تجريبية مربوطة بأول كورسات
    const reviewsData = [
      { courseId: insertedCourses[0]._id, name: 'Omar Mohamed', stars: 5, text: 'The labs are the difference. I finished the capstone at 1 AM and it actually worked!', date: 'Nov 2026', mine: false },
      { courseId: insertedCourses[0]._id, name: 'Nour El-Shamey', stars: 5, text: 'Mentor office hours are real. I brought a broken project, got a proper review.', date: 'Oct 2026', mine: false },
      { courseId: insertedCourses[1]._id, name: 'Youssef Mahmoud ', stars: 4, text: 'Dense in the best way. A couple of lessons assume more than they say.', date: 'Sep 2026', mine: false },
      { courseId: insertedCourses[3]._id, name: 'Mina Rouben', stars: 5, text: 'I compared three platforms before choosing this track. The pacing here respects your time.', date: 'Nov 2026', mine: false },
      { courseId: insertedCourses[8]._id, name: 'Kareem Mohamed', stars: 4, text: 'Solid structure, honest difficulty labels.', date: 'Aug 2026', mine: false },
    ];
    await Review.insertMany(reviewsData);
    console.log(`⭐ Inserted ${reviewsData.length} reviews`);

    console.log('🎉 Seed completed successfully!');
    process.exit(0);
  } catch (err) {
    console.error('❌ Seed failed:', err.message);
    process.exit(1);
  }
}

seed();