/* EduHaven — Manage Courses (CRUD) */
(function () {
  "use strict";
  const $ = (s) => document.querySelector(s);
  const $$ = (s) => Array.from(document.querySelectorAll(s));
  const API = '/api';

  const form = $('#courseForm');
  const editId = $('#editId');
  const formTitle = $('#formTitle');
  const submitBtn = $('#submitBtn');
  const cancelBtn = $('#cancelBtn');
  const tableBody = $('#tableBody');
  const courseCount = $('#courseCount');

  const TRACK_NAMES = {
    cyber: 'Cyber Security',
    web: 'Web Development',
    data: 'Data Science',
    ai: 'AI & Machine Learning',
    cloud: 'Cloud & DevOps',
    found: 'Programming Foundations'
  };

  const TRACK_HUES = {
    cyber: '#E5484D',
    web: '#3E63DD',
    data: '#30A46C',
    ai: '#8E4EC6',
    cloud: '#00A2C7',
    found: '#E8A33D'
  };

  /* Load all courses */
  async function loadCourses() {
    try {
      const res = await fetch(`${API}/courses`);
      if (!res.ok) throw new Error('Failed to load');
      const courses = await res.json();
      renderTable(courses);
    } catch (e) {
      console.error('Load failed:', e);
      tableBody.innerHTML = '<div class="empty-state"><h3>Failed to load courses</h3><p>Make sure the server is running.</p></div>';
    }
  }

  /* Render table */
  function renderTable(courses) {
    courseCount.textContent = courses.length + ' course' + (courses.length === 1 ? '' : 's');
    if (courses.length === 0) {
      tableBody.innerHTML = '<div class="empty-state"><svg class="ic"><use href="#i-book"/></svg><h3>No courses yet</h3><p>Add your first course using the form above.</p></div>';
      return;
    }
    tableBody.innerHTML = `
      <table>
        <thead>
          <tr>
            <th>Title</th>
            <th>Track</th>
            <th>Level</th>
            <th>Price</th>
            <th>Hours</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          ${courses.map(c => `
            <tr>
              <td><strong>${esc(c.title)}</strong></td>
              <td><span class="track-badge" style="--h:${TRACK_HUES[c.track] || '#FFA600'}">${TRACK_NAMES[c.track] || c.track}</span></td>
              <td>${c.level}</td>
              <td>${c.price === 0 ? '<span style="color:var(--success);font-weight:700">Free</span>' : c.price.toLocaleString('en-EG') + ' EGP'}</td>
              <td>${c.hours || 0}h</td>
              <td class="actions">
                <button class="btn btn-ghost" data-edit="${c._id}">Edit</button>
                <button class="btn btn-ghost" data-del="${c._id}" style="color:var(--danger)">Delete</button>
              </td>
            </tr>
          `).join('')}
        </tbody>
      </table>
    `;

    /* Bind edit/delete buttons */
    $$('[data-edit]').forEach(btn => {
      btn.addEventListener('click', () => editCourse(btn.dataset.edit));
    });
    $$('[data-del]').forEach(btn => {
      btn.addEventListener('click', () => deleteCourse(btn.dataset.del));
    });
  }

  /* Edit course */
  async function editCourse(id) {
    try {
      const res = await fetch(`${API}/courses/${id}`);
      if (!res.ok) throw new Error('Not found');
      const c = await res.json();
      editId.value = c._id;
      $('#fTitle').value = c.title || '';
      $('#fTrack').value = c.track || 'cyber';
      $('#fLevel').value = c.level || 'Beginner';
      $('#fPrice').value = c.price || 0;
      $('#fHours').value = c.hours || 0;
      $('#fImg').value = c.img || '';
      $('#fDesc').value = c.short || '';
      formTitle.textContent = 'Edit Course';
      submitBtn.textContent = 'Update Course';
      cancelBtn.style.display = 'inline-flex';
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } catch (e) {
      alert('Failed to load course for editing');
    }
  }

  /* Delete course */
  async function deleteCourse(id) {
    if (!confirm('Are you sure you want to delete this course?')) return;
    try {
      const res = await fetch(`${API}/courses/${id}`, { method: 'DELETE' });
      if (!res.ok) throw new Error('Delete failed');
      await loadCourses();
    } catch (e) {
      alert('Failed to delete course');
    }
  }

  /* Form submit */
  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    const id = editId.value;
    const data = {
      title: $('#fTitle').value.trim(),
      track: $('#fTrack').value,
      level: $('#fLevel').value,
      price: +$('#fPrice').value || 0,
      hours: +$('#fHours').value || 0,
      img: $('#fImg').value.trim(),
      short: $('#fDesc').value.trim(),
      rating: 4.5,
      rc: 0,
      students: 0,
      lessonsCount: 12,
      updated: new Date().toISOString().split('T')[0],
      instructor: { name: 'EduHaven Faculty', role: 'Instructor', avatar: '', bio: '' },
      curriculum: [{ title: 'Getting Started', lessons: [{ t: 'Welcome & setup', type: 'video', d: 10, preview: true }] }],
      learn: ['Complete this course'],
      requirements: ['A laptop and a browser'],
      desc: ['Course description']
    };

    try {
      const url = id ? `${API}/courses/${id}` : `${API}/courses`;
      const method = id ? 'PUT' : 'POST';
      const res = await fetch(url, {
        method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data)
      });
      if (!res.ok) throw new Error('Save failed');
      form.reset();
      editId.value = '';
      formTitle.textContent = 'Add New Course';
      submitBtn.textContent = 'Add Course';
      cancelBtn.style.display = 'none';
      await loadCourses();
    } catch (e) {
      alert('Failed to save course');
    }
  });

  /* Cancel edit */
  cancelBtn.addEventListener('click', () => {
    form.reset();
    editId.value = '';
    formTitle.textContent = 'Add New Course';
    submitBtn.textContent = 'Add Course';
    cancelBtn.style.display = 'none';
  });

  /* Utility */
  function esc(s) {
    return String(s).replace(/[&<>"']/g, m => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[m]));
  }

  /* Theme toggle */
  const themeBtn = $('#themeBtn');
  if (themeBtn) {
    themeBtn.addEventListener('click', () => {
      const t = document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark';
      document.documentElement.dataset.theme = t;
      try { localStorage.setItem('eduhaven:theme', t); } catch (e) {}
    });
    const saved = localStorage.getItem('eduhaven:theme');
    if (saved) document.documentElement.dataset.theme = saved;
  }

  /* Load on start */
  loadCourses();
})();