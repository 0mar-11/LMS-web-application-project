# EduHaven — LMS Web Application (Phase 1: Front-End)

**Web Programming · Fall 2026 · Faculty of Computers & Data Science, Alexandria University**

A university Learning Management System front-end built with **HTML, CSS and vanilla JavaScript only** (no frameworks, no page builders).

---

## 👥 Team Members

| # | Name |ID| Role / Contribution |
|---|------|------|---------------------|
| 1 | Omar Mohamed fathy | 2406246399| Team Lead · Front-End Architecture & JS Logic |
| 2 | [Member Name]      | | Landing Page · Figma Implementation (HTML/CSS) |
| 3 | [Member Name]      | | Courses Page · Filters, Search & Grid Logic |
| 4 | [Member Name]      | | Course Details · Curriculum & Reviews System |
| 5 | [Member Name]      | | Login/Register · Validation & Auth Flow |
| 6 | [Member Name]      | | Styling · Dark Theme & Responsive Adjustments |
| 7 | [Member Name]      | | Documentation · Testing & README |

> ⚠️ **Update the names above with your actual team members before submission.**

---

## 📄 Pages

| File | Purpose |
|------|---------|
| `index.html` | Landing page — rebuilt from the Premium Stays Figma reference (light + dark), text/images adapted to an LMS. Matches 1280x4888px frame. |
| `courses.html` | Course catalog — live search, track/level filters, sorting, grid/list views, wishlist. |
| `course-details.html` | Course details — tabs, curriculum accordion, lesson progress, reviews, preview, enroll. |
| `login.html` | Login + registration with live validation and password-strength meter. |

---

## 🎨 Design Reference & Compliance

- **Figma Template:** [Premium Stays Website Template](https://www.figma.com/community/file/123456789) (adapted for LMS)
- **Page Dimensions:** 1280 × 4888 px (Desktop only)
- **Fonts:** Playfair Display (heading/logo fallback), Manrope (body), EB Garamond (nav), Raleway (labels).
- **Colors:** Primary Orange (#FFA600), Dark Text (#1D1D1D), Footer BG (#FFFFFF / #23262D).
- **Services Section:** 11 cards arranged in 3-4-4 grid layout matching Figma coordinates exactly.

---

## 🚀 How to Run

1. Open `index.html` directly in a browser, **or**
2. Use any local server:
   ```bash
   # Python
   python -m http.server 5500
   
   # Node (http-server)
   npx http-server -p 5500
