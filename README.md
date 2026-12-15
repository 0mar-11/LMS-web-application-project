# EduHaven — LMS Web Application (Phase1 & Phase 2: Full-Stack)

**Web Programming · Fall 2026 · Faculty of Computers & Data Science, Alexandria University**

A university Learning Management System. Phase 1 delivered the front-end rebuilt from the
Premium Stays Figma reference; Phase 2 adds a real back-end (Node.js + Express + MongoDB)
so courses and reviews are stored permanently and survive a server restart.

---

## 👥 Team Members

| # | Full Name | Student ID | Main Contribution |
|---|-----------|------------|-------------------|
| 1 | Omar Mohammed Fathy               | *2406246399* | Team lead · Back-end architecture, API design, Mongoose models |
| 2 | Youseef Mahmoud gamal             | *2406249374* | Landing page · Figma implementation + API-connected testimonials |
| 3 | Mina Rouben                       | *(ID)*       | Courses catalog · filters, search, fetch integration |
| 4 | Noureldin mohamed hassan elshamy  | *2402245508* | Course details · curriculum, reviews, review POST form |



---

## 🧱 Tech Stack

**Front-end:** HTML5 · CSS3 (custom properties, light + dark themes) · Vanilla JavaScript (Fetch API)
**Back-end:** Node.js · Express · Mongoose · MongoDB (local `mongod` service) · dotenv · cors

No frameworks, no page builders, no ready-made back-ends.

---

## 🚀 How to Run

**Requirements:** Node.js 18+ and MongoDB installed locally.

```bash
# 1. Install dependencies (inside backend/)
cd backend
npm install

# 2. Create backend/.env with:
#    MONGODB_URI=mongodb://127.0.0.1:27017/eduhaven
#    PORT=5000

# 3. Fill the database with seed data
npm run seed

# 4. Start the server
npm run dev

Open http://localhost:5000 — the Express server serves both the API and the front-end.
Demo account: student@eduhaven.edu / learn1234
