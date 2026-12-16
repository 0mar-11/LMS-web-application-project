/* EduHaven — data + shared runtime + page controllers (courses / course / login).
   Phase 2: courses & reviews now come from the API — no hard-coded COURSES array. */
(function () {
  "use strict";
  const NS = "eduhaven:";
  const $ = (s, r) => (r || document).querySelector(s);
  const $$ = (s, r) => Array.from((r || document).querySelectorAll(s));
  const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ================= DATA ================= */
  const TRACKS = [
    { id: "cyber", name: "Cyber Security", hue: "#E5484D", icon: "shield", img: "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&w=1400&q=80", blurb: "Defend systems, break them ethically, think like an attacker." },
    { id: "web", name: "Web Development", hue: "#3E63DD", icon: "code", img: "https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=1400&q=80", blurb: "From your first tag to full-stack products people use." },
    { id: "data", name: "Data Science", hue: "#30A46C", icon: "chart", img: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=1400&q=80", blurb: "Turn messy datasets into decisions and stories." },
    { id: "ai", name: "AI & Machine Learning", hue: "#8E4EC6", icon: "cpu", img: "https://images.unsplash.com/photo-1485827404703-89b55fcc595e?auto=format&fit=crop&w=1400&q=80", blurb: "Models that learn — intuition first, math when it helps." },
    { id: "cloud", name: "Cloud & DevOps", hue: "#00A2C7", icon: "cloud", img: "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?auto=format&fit=crop&w=1400&q=80", blurb: "Ship, scale and automate like a platform team." },
    { id: "found", name: "Programming Foundations", hue: "#E8A33D", icon: "grad", img: "https://images.unsplash.com/photo-1515879218367-8466d910aaa4?auto=format&fit=crop&w=1400&q=80", blurb: "The base every other track builds on. Start free." }
  ];

  const TESTIMONIALS = [
    { name: "Omar Khaled", role: "Cyber Security student · 3rd year", avatar: "https://randomuser.me/api/portraits/men/85.jpg", stars: 5, text: "The ethical hacking lab is hosted, legal and genuinely hard. I walked into my internship interview with a real pentest report from the capstone." },
    { name: "Habiba Adel", role: "Web Development graduate", avatar: "https://randomuser.me/api/portraits/women/65.jpg", stars: 5, text: "Mariam's code reviews changed how I write software. Kind, specific, and never letting a sloppy fix slide. I shipped my first client site before finishing the track." },
    { name: "Karim Fouad", role: "Data Science learner", avatar: "https://randomuser.me/api/portraits/men/52.jpg", stars: 5, text: "Every dataset here is real and messy, which is exactly why it works. My analysis memo from the capstone became the template my team uses at work." },
    { name: "Aya Mostafa", role: "AI track · career switcher", avatar: "https://randomuser.me/api/portraits/women/26.jpg", stars: 4, text: "I came from accounting with zero math confidence. The intuition-first teaching got me training models in a month. The math came later, and it felt earned." },
    { name: "Ziad Hassan", role: "Cloud & DevOps student", avatar: "https://randomuser.me/api/portraits/men/36.jpg", stars: 5, text: "The failure drills are genius. Something breaks, you fix it under a clock, and suddenly production incidents at my job feel like homework." },
    { name: "Menna Sherif", role: "Foundations graduate", avatar: "https://randomuser.me/api/portraits/women/17.jpg", stars: 5, text: "I failed programming twice at uni before this course. Dr. Salma's drawings-before-code approach finally made it click. I passed my makeup exam with a distinction." }
  ];

  /* ================= API LOADER (Phase 2) ================= */
  const API = '/api';
  let COURSES = [];
  let API_LOADED = false;

  async function loadFromAPI() {
    if (API_LOADED) return;
    try {
      const res = await fetch(`${API}/courses`);
      if (!res.ok) throw new Error('Failed to fetch courses');
      const data = await res.json();
      /* FIX: ضمان وجود id دايمًا — لو الـ schema فيه slug استخدمه، وإلا استخدم _id.
         كده الكروت واللينكات والـ enroll مش بتطلع undefined أبدًا. */
      COURSES = (Array.isArray(data) ? data : []).map(c => ({ ...c, id: c.id || c._id }));
      API_LOADED = true;
    } catch (e) {
      console.error('API unreachable:', e);
      toast('Could not reach the server — is `npm run dev` running?', 'warn');
    }
  }

  window.EH_DATA = { TRACKS, TESTIMONIALS };

  /* ================= ICON SPRITE ================= */
  const S = (id, b, f) => `<symbol id="i-${id}" viewBox="0 0 24 24"${f ? ' data-fill' : ''}>${b}</symbol>`;
  const sprite = document.createElementNS("http://www.w3.org/2000/svg", "svg");
  sprite.setAttribute("style", "display:none"); sprite.setAttribute("aria-hidden", "true");
  sprite.innerHTML =
    S("logo", '<path d="M3 5.5c3-1.4 6-1.4 9 0v14c-3-1.4-6-1.4-9 0z"/><path d="M12 5.5c3-1.4 6-1.4 9 0v14c-3-1.4-6-1.4-9 0z"/><path d="M12 5.5v14"/>') +
    S("sun", '<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/>') +
    S("moon", '<path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z"/>') +
    S("menu", '<path d="M4 6h16M4 12h16M4 18h16"/>') + S("x", '<path d="M6 6l12 12M18 6L6 18"/>') +
    S("search", '<circle cx="11" cy="11" r="7"/><path d="M21 21l-4.5-4.5"/>') +
    S("star", '<path d="M12 2.6l2.9 5.9 6.5.9-4.7 4.6 1.1 6.5-5.8-3-5.8 3 1.1-6.5L2.6 9.4l6.5-.9z"/>', true) +
    S("star-o", '<path d="M12 2.6l2.9 5.9 6.5.9-4.7 4.6 1.1 6.5-5.8-3-5.8 3 1.1-6.5L2.6 9.4l6.5-.9z"/>') +
    S("chev-d", '<path d="M6 9l6 6 6-6"/>') + S("chev-l", '<path d="M15 6l-6 6 6 6"/>') + S("chev-r", '<path d="M9 6l6 6-6 6"/>') +
    S("arrow-r", '<path d="M4 12h15M13 6l6 6-6 6"/>') + S("play", '<path d="M8 5.5v13l11-6.5z"/>', true) +
    S("check", '<path d="M4.5 12.5l5 5L19.5 7"/>') + S("clock", '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3.5 2"/>') +
    S("book", '<path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20V2H6.5A2.5 2.5 0 0 0 4 4.5z"/><path d="M4 19.5A2.5 2.5 0 0 0 6.5 22H20v-5"/>') +
    S("users", '<path d="M17 21v-2a4 4 0 0 0-4-4H7a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75"/>') +
    S("award", '<circle cx="12" cy="8" r="6"/><path d="M8.2 13.9L7 22l5-3 5 3-1.2-8.1"/>') +
    S("shield", '<path d="M12 2l8 4v6c0 5-3.5 8.5-8 10-4.5-1.5-8-5-8-10V6z"/>') +
    S("code", '<path d="M8 6l-6 6 6 6M16 6l6 6-6 6"/>') + S("chart", '<path d="M3 21h18M7 21V9M12 21V3M17 21v-8"/>') +
    S("cpu", '<rect x="5" y="5" width="14" height="14" rx="2"/><rect x="9.5" y="9.5" width="5" height="5"/><path d="M9 2v3M15 2v3M9 19v3M15 19v3M2 9h3M2 15h3M19 9h3M19 15h3"/>') +
    S("cloud", '<path d="M17.5 19a4.5 4.5 0 0 0 .4-9A7 7 0 0 0 4 12.5 4.5 4.5 0 0 0 6.5 19z"/>') +
    S("grad", '<path d="M22 9L12 4 2 9l10 5 10-5z"/><path d="M6 11.5V16c0 1.5 2.7 3 6 3s6-1.5 6-3v-4.5M22 9v6"/>') +
    S("heart", '<path d="M12 21s-7.5-4.7-9.7-9A5.6 5.6 0 0 1 12 6.3 5.6 5.6 0 0 1 21.7 12c-2.2 4.3-9.7 9-9.7 9z"/>') +
    S("bag", '<path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"/><path d="M3 6h18M16 10a4 4 0 0 1-8 0"/>') +
    S("phone", '<path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 2 .7 2.9a2 2 0 0 1-.5 2.1L8 10a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.5c.9.3 1.9.6 2.9.7a2 2 0 0 1 1.7 2z"/>') +
    S("mail", '<rect x="2" y="4" width="20" height="16" rx="2"/><path d="M22 6l-10 7L2 6"/>') +
    S("pin", '<path d="M20 10c0 6-8 12-8 12S4 16 4 10a8 8 0 0 1 16 0z"/><circle cx="12" cy="10" r="3"/>') +
    S("fb", '<path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/>') +
    S("x", '<path d="M17.5 3h3l-7.1 8.1L21.7 21h-6l-4.4-5.7L6.2 21h-3l7.6-8.7L2.5 3h6.1l4 5.2z"/>', true) +
    S("in", '<path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-4 0v7h-4V9h4v1.5A6 6 0 0 1 16 8z"/><rect x="2" y="9" width="4" height="12"/><circle cx="4" cy="4" r="2"/>') +
    S("ig", '<rect x="2" y="2" width="20" height="20" rx="5"/><circle cx="12" cy="12" r="4.5"/><path d="M17.5 6.5h.01"/>') +
    S("gh", '<path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.9a3.4 3.4 0 0 0-1-2.6c3.2-.4 6.5-1.6 6.5-7A5.4 5.4 0 0 0 20 4.8 5 5 0 0 0 19.9 1S18.7.6 16 2.5a13.4 13.4 0 0 0-7 0C6.3.6 5.1 1 5.1 1A5 5 0 0 0 5 4.8a5.4 5.4 0 0 0-1.5 3.7c0 5.4 3.3 6.6 6.5 7a3.4 3.4 0 0 0-1 2.6V22"/>') +
    S("google", '<path fill="#EA4335" stroke="none" d="M12 6c1.5 0 2.8.5 3.8 1.5l2.9-2.9A10 10 0 0 0 3.1 7.6l3.3 2.6C7.2 7.8 9.4 6 12 6z"/><path fill="#4285F4" stroke="none" d="M21.6 12.2c0-.7-.1-1.4-.2-2H12v3.9h5.4a4.6 4.6 0 0 1-2 3v2.5h3.2c1.9-1.7 3-4.3 3-7.4z"/><path fill="#FBBC05" stroke="none" d="M6.4 14a6 6 0 0 1 0-3.8V7.6H3.1a10 10 0 0 0 0 8.9z"/><path fill="#34A853" stroke="none" d="M12 22c2.7 0 5-.9 6.6-2.4l-3.2-2.5c-.9.6-2 1-3.4 1-2.6 0-4.8-1.8-5.6-4.1H3.1v2.6A10 10 0 0 0 12 22z"/>') +
    S("eye", '<path d="M1 12s4-7.5 11-7.5S23 12 23 12s-4 7.5-11 7.5S1 12 1 12z"/><circle cx="12" cy="12" r="3"/>') +
    S("eye-off", '<path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19m-6.72-1.07a3 3 0 1 1-4.24-4.24"/><path d="M1 1l22 22"/>') +
    S("trash", '<path d="M3 6h18M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6M10 11v6M14 11v6"/>') +
    S("grid", '<rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/><rect x="3" y="14" width="7" height="7" rx="1.5"/><rect x="14" y="14" width="7" height="7" rx="1.5"/>') +
    S("list", '<path d="M8 6h13M8 12h13M8 18h13M3.5 6h.01M3.5 12h.01M3.5 18h.01"/>') +
    S("logout", '<path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4M16 17l5-5-5-5M21 12H9"/>') +
    S("user", '<path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/>') +
    S("spark", '<path d="M12 2l1.8 6.2L20 10l-6.2 1.8L12 18l-1.8-6.2L4 10l6.2-1.8z"/>', true) +
    S("quote", '<path d="M7.2 6C4.9 7.4 3.5 9.6 3.5 12.6V18h6.4v-6.4H6.6c0-1.9 1-3.3 2.9-4.2zM17.2 6c-2.3 1.4-3.7 3.6-3.7 6.6V18h6.4v-6.4h-3.3c0-1.9 1-3.3 2.9-4.2z"/>', true) +
    S("video", '<rect x="2" y="5" width="14" height="14" rx="2"/><path d="M22 7l-6 5 6 5z"/>') +
    S("file", '<path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><path d="M14 2v6h6M9 13h6M9 17h6"/>') +
    S("quiz", '<circle cx="12" cy="12" r="9"/><path d="M9.5 9a2.5 2.5 0 1 1 3.4 2.3c-.8.3-1.4 1-1.4 1.9v.3M12 17h.01"/>') +
    S("lock", '<rect x="4" y="11" width="16" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/>') +
    S("ext", '<path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6M15 3h6v6M10 14L21 3"/>') +
    S("zap", '<path d="M13 2L3 14h7l-1 8 11-13h-7z"/>') +
    S("target", '<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1.2"/>') +
    S("brief", '<rect x="2" y="7" width="20" height="14" rx="2"/><path d="M16 7V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v2"/>') +
    S("msg", '<path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/>');
  document.body.prepend(sprite);

  /* ================= STORAGE ================= */
  const load = (k, d) => { try { const v = JSON.parse(localStorage.getItem(NS + k)); return v == null ? d : v; } catch (e) { return d; } };
  const save = (k, v) => { try { localStorage.setItem(NS + k, JSON.stringify(v)); } catch (e) {} };
  /* FIX: شلنا reviews من الـ state — الريفيوهات بقت في Mongo بس، مفيش نسخة محلية تتكرر */
  const state = { enroll: load("enroll", {}), wish: load("wish", []), user: load("user", null), users: load("users", []) };
  const emit = () => document.dispatchEvent(new CustomEvent("eh:state"));
  const courseById = id => COURSES.find(c => c.id === id || c._id === id);
  const trackById = id => TRACKS.find(t => t.id === id);
  const isEnrolled = id => !!state.enroll[id];
  const isWished = id => state.wish.includes(id);
  const progressOf = id => { const e = state.enroll[id], c = courseById(id); return !e || !c ? 0 : Math.round((e.done.length / c.lessonsCount) * 100); };
  const fmtPrice = p => p === 0 ? "Free" : p.toLocaleString("en-EG") + " EGP";
  const esc = s => String(s).replace(/[&<>"']/g, m => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[m]));

  function starsHTML(r) {
    let h = '<span class="stars" aria-label="' + r + ' out of 5 stars">';
    for (let i = 1; i <= 5; i++) {
      if (r >= i - .25) h += '<svg class="ic" data-fill><use href="#i-star"/></svg>';
      else if (r >= i - .75) h += '<span class="half"><svg class="ic"><use href="#i-star-o"/></svg><span class="fill"><svg class="ic" data-fill><use href="#i-star"/></svg></span></span>';
      else h += '<svg class="ic"><use href="#i-star-o"/></svg>';
    }
    return h + "</span>";
  }
  function avatarFallback(name, hue) {
    const ini = String(name || "?").split(" ").map(w => w[0]).slice(0, 2).join("").toUpperCase();
    const svg = `<svg xmlns='http://www.w3.org/2000/svg' width='96' height='96'><rect width='96' height='96' fill='${hue || "#E8A33D"}'/><text x='48' y='60' font-family='Arial' font-size='36' font-weight='bold' fill='#fff' text-anchor='middle'>${ini}</text></svg>`;
    return "data:image/svg+xml," + encodeURIComponent(svg);
  }
  document.addEventListener("error", e => {
    const t = e.target;
    if (t && t.tagName === "IMG" && !t.dataset.fbk) { t.dataset.fbk = "1"; t.src = "assets/images/fallback.svg"; }
  }, true);

  /* ================= TOASTS ================= */
  const toasts = document.createElement("div"); toasts.className = "toasts"; toasts.setAttribute("aria-live", "polite"); document.body.appendChild(toasts);
  const T_ICON = { success: "check", info: "spark", warn: "quiz", danger: "trash" };
  const T_HUE = { success: "var(--success)", info: "var(--amber)", warn: "var(--warn)", danger: "var(--danger)" };
  function toast(msg, type, action) {
    type = type || "info";
    const el = document.createElement("div"); el.className = "toast"; el.style.setProperty("--tc", T_HUE[type]);
    el.innerHTML = `<svg class="ic"><use href="#i-${T_ICON[type]}"/></svg><span>${msg}</span>` + (action ? `<button class="t-act" type="button">${esc(action.label)}</button>` : "") + `<button class="t-x" type="button" aria-label="Dismiss"><svg class="ic"><use href="#i-x"/></svg></button>`;
    toasts.appendChild(el);
    let killed = false;
    const kill = () => { if (killed) return; killed = true; el.classList.add("out"); setTimeout(() => el.remove(), 300); };
    const timer = setTimeout(kill, 5200);
    el.addEventListener("mouseenter", () => clearTimeout(timer));
    el.querySelector(".t-x").addEventListener("click", kill);
    if (action) el.querySelector(".t-act").addEventListener("click", () => { action.fn(); kill(); });
    while (toasts.children.length > 4) toasts.firstChild.remove();
  }

  /* ================= MUTATIONS ================= */
  function requireAuth(intent, id) {
    if (state.user) return true;
    const ret = encodeURIComponent(location.pathname.split("/").pop() + location.search);
    toast("Login to " + intent + " — it takes 10 seconds.", "info", { label: "Login", fn: () => location.href = `login.html?return=${ret}&intent=enroll&id=${id || ""}` });
    return false;
  }
  function burst(el, hue) {
    if (reduced || !el) return;
    const r = el.getBoundingClientRect();
    for (let i = 0; i < 10; i++) {
      const s = document.createElement("span"); s.className = "spark";
      const a = (Math.PI * 2 * i) / 10 + Math.random() * .5, d = 34 + Math.random() * 30;
      s.style.cssText = `left:${r.left + r.width / 2}px;top:${r.top + r.height / 2}px;background:${i % 3 ? "var(--amber)" : hue || "var(--success)"};--sx:${Math.cos(a) * d}px;--sy:${Math.sin(a) * d}px`;
      document.body.appendChild(s); setTimeout(() => s.remove(), 750);
    }
  }
  function enroll(id, srcEl) {
    if (!courseById(id) || isEnrolled(id)) return;
    if (!requireAuth("enroll", id)) return;
    state.enroll[id] = { done: [], at: Date.now() }; save("enroll", state.enroll);
    burst(srcEl, courseById(id).hue);
    toast("Enrolled! Find it in <b>My Learning</b> anytime.", "success", { label: "Open", fn: openDrawer });
    emit();
  }
  function unenroll(id) {
    const prev = state.enroll[id]; if (!prev) return;
    delete state.enroll[id]; save("enroll", state.enroll); emit();
    toast("Removed from your learning.", "danger", { label: "Undo", fn: () => { state.enroll[id] = prev; save("enroll", state.enroll); emit(); } });
  }
  function toggleWish(id, srcEl) {
    const i = state.wish.indexOf(id);
    if (i > -1) { state.wish.splice(i, 1); toast("Removed from wishlist.", "info"); }
    else { state.wish.push(id); burst(srcEl, "#E5484D"); toast("Saved to wishlist ♥", "success"); }
    save("wish", state.wish); emit();
  }
  function toggleLesson(id, key) {
    const e = state.enroll[id]; if (!e) return;
    const i = e.done.indexOf(key);
    if (i > -1) e.done.splice(i, 1); else e.done.push(key);
    save("enroll", state.enroll); emit();
  }
  /* FIX: بنبعت الـ _id (ObjectId) للسيرفر — مش الـ slug.
     مفيش تخزين محلي، وبنرمي الخطأ للـ caller عشان التوست يطلع صح. */
  async function addReview(id, r) {
    const c = courseById(id);
    const res = await fetch(`${API}/reviews`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ courseId: c ? c._id : id, ...r })
    });
    if (!res.ok) throw new Error('Failed to save review');
    return await res.json();
  }

  /* ================= COURSE CARD ================= */
  function courseCard(c) {
    const enrolled = isEnrolled(c.id), wished = isWished(c.id), pct = progressOf(c.id);
    return `<article class="card" style="--h:${c.hue}" data-id="${c.id}">
      <a class="card-media" href="course-details.html?id=${c.id}" aria-label="${esc(c.title)}">
        <img loading="lazy" src="${c.img}" alt="${esc(c.title)}">
        <span class="track-badge" style="--h:${c.hue}"><svg class="ic"><use href="#i-${c.icon}"/></svg>${esc(c.trackName)}</span>
      </a>
      <button class="wish ${wished ? "on" : ""}" type="button" data-wish="${c.id}" aria-label="Toggle wishlist" aria-pressed="${wished}"><svg class="ic"><use href="#i-heart"/></svg></button>
      <div class="card-body">
        <div class="card-top"><span class="card-rate"><svg class="ic"><use href="#i-star"/></svg>${c.rating} <span>(${c.rc})</span></span><span class="level-pill">${c.level}</span></div>
        <h3 class="card-title"><a href="course-details.html?id=${c.id}">${esc(c.title)}</a></h3>
        <div class="card-inst"><img loading="lazy" src="${c.instructor.avatar}" alt="">${esc(c.instructor.name)}</div>
        <div class="card-meta"><span><svg class="ic"><use href="#i-clock"/></svg>${c.hours}h</span><span><svg class="ic"><use href="#i-file"/></svg>${c.lessonsCount} lessons</span><span><svg class="ic"><use href="#i-users"/></svg>${(c.students / 1000).toFixed(1)}k</span></div>
        ${enrolled ? `<div class="prog-mini" title="${pct}% complete"><i style="width:${pct}%"></i></div>` : ""}
        <div class="card-foot"><span class="card-price ${c.price === 0 ? "free" : ""}">${fmtPrice(c.price)}<small>${enrolled ? pct + "% complete" : "Lifetime access"}</small></span>
        <button class="btn ${enrolled ? "enrolled" : "btn-amber"} enroll-btn" type="button" data-enroll="${c.id}">${enrolled ? '<svg class="ic"><use href="#i-check"/></svg>Enrolled' : "Enroll now"}</button></div>
      </div></article>`;
  }
  document.addEventListener("click", e => {
    const en = e.target.closest("[data-enroll]");
    if (en) { const id = en.dataset.enroll; if (isEnrolled(id)) openDrawer(); else enroll(id, en); return; }
    const w = e.target.closest("[data-wish]");
    if (w) toggleWish(w.dataset.wish, w);
  });

  /* ================= DRAWER ================= */
  const drOv = document.createElement("div"); drOv.className = "drawer-ov";
  const dr = document.createElement("aside"); dr.className = "drawer"; dr.setAttribute("role", "dialog"); dr.setAttribute("aria-modal", "true"); dr.setAttribute("aria-label", "My learning");
  dr.innerHTML = `<div class="dr-head"><h3>My Learning</h3><span class="dr-n" id="drN">0</span><button class="icon-btn" id="drClose" type="button" aria-label="Close"><svg class="ic"><use href="#i-x"/></svg></button></div>
    <div class="dr-list" id="drList"></div>
    <div class="dr-empty" id="drEmpty"><svg class="ic"><use href="#i-bag"/></svg><h4>Nothing here yet</h4><p>Enroll in a course and it lands here with your progress saved.</p><a class="btn btn-amber sm" href="courses.html">Browse courses</a></div>
    <div class="dr-foot"><div class="dr-total"><span>Enrolled value</span><b id="drTotal">0 EGP</b></div><a class="btn btn-dark block" href="courses.html">Keep exploring<svg class="ic"><use href="#i-arrow-r"/></svg></a></div>`;
  document.body.append(drOv, dr);
  let drOpen = false, lastFocus = null;
  function renderDrawer() {
    const ids = Object.keys(state.enroll).sort((a, b) => state.enroll[b].at - state.enroll[a].at);
    $("#drN").textContent = ids.length;
    $("#drEmpty").style.display = ids.length ? "none" : "flex";
    $("#drList").style.display = ids.length ? "flex" : "none";
    $("#drList").innerHTML = ids.map(id => {
      const c = courseById(id); if (!c) return "";
      const pct = progressOf(id);
      return `<div class="dr-item"><img src="${c.img}" alt=""><div class="dr-b"><span class="dr-track">${esc(c.trackName)}</span><a href="course-details.html?id=${c.id}">${esc(c.title)}</a><div class="dr-prog"><i style="width:${pct}%"></i></div><span class="dr-pct">${pct}% complete · ${state.enroll[id].done.length}/${c.lessonsCount} lessons</span></div><button class="dr-rm" type="button" data-rm="${c.id}" aria-label="Remove ${esc(c.title)}"><svg class="ic"><use href="#i-trash"/></svg></button></div>`;
    }).join("");
    $("#drTotal").textContent = fmtPrice(ids.reduce((s, id) => s + (courseById(id) ? courseById(id).price : 0), 0));
  }
  function openDrawer() { renderDrawer(); drOpen = true; lastFocus = document.activeElement; drOv.classList.add("open"); dr.classList.add("open"); document.body.style.overflow = "hidden"; $("#drClose").focus(); }
  function closeDrawer() { drOpen = false; drOv.classList.remove("open"); dr.classList.remove("open"); document.body.style.overflow = ""; if (lastFocus) lastFocus.focus(); }
  drOv.addEventListener("click", closeDrawer);
  $("#drClose").addEventListener("click", closeDrawer);
  $("#drList").addEventListener("click", e => { const b = e.target.closest("[data-rm]"); if (b) unenroll(b.dataset.rm); });

  /* ================= MODAL ================= */
  const mo = document.createElement("div"); mo.className = "modal-ov"; mo.innerHTML = '<div class="modal" role="dialog" aria-modal="true"></div>'; document.body.appendChild(mo);
  let moOpen = false;
  function openModal(html) { mo.firstElementChild.innerHTML = html; mo.classList.add("open"); moOpen = true; document.body.style.overflow = "hidden"; const x = mo.querySelector(".mo-x"); if (x) x.focus(); }
  function closeModal() { mo.classList.remove("open"); moOpen = false; if (!drOpen) document.body.style.overflow = ""; }
  mo.addEventListener("click", e => { if (e.target === mo || e.target.closest(".mo-x")) closeModal(); });

  /* ================= NAVBAR / THEME / MENU ================= */
  const nav = $("#navbar");
  const onScroll = () => nav.classList.toggle("scrolled", scrollY > 24);
  addEventListener("scroll", onScroll, { passive: true }); onScroll();
  function updateBadge() { const n = Object.keys(state.enroll).length, b = $("#bagCount"); b.textContent = n; b.classList.toggle("zero", n === 0); b.classList.remove("pop"); void b.offsetWidth; b.classList.add("pop"); }
  $("#bagBtn").addEventListener("click", openDrawer);
  function renderAuth() {
    const slot = $("#authSlot");
    slot.innerHTML = state.user
      ? `<button class="user-btn" id="userBtn" type="button" aria-haspopup="true" aria-expanded="false"><img src="${state.user.avatar || avatarFallback(state.user.name)}" alt=""><span>${esc(state.user.name.split(" ")[0])}</span></button>`
      : `<a class="btn btn-ghost sm" href="login.html">Login</a><a class="btn btn-amber sm" href="login.html#register">Enroll Now</a>`;
  }
  const um = document.createElement("div"); um.className = "user-menu"; um.id = "userMenu"; document.body.appendChild(um);
  function closeUserMenu() { um.classList.remove("open"); const b = $("#userBtn"); if (b) b.setAttribute("aria-expanded", "false"); }
  document.addEventListener("click", e => {
    const ub = e.target.closest("#userBtn");
    if (ub) {
      const open = !um.classList.contains("open");
      um.innerHTML = `<div class="um-head"><b>${esc(state.user.name)}</b><span>${esc(state.user.email)}</span></div>
        <a href="courses.html"><svg class="ic"><use href="#i-book"/></svg>All courses</a>
        <button type="button" id="umLearn"><svg class="ic"><use href="#i-bag"/></svg>My learning</button>
        <a href="courses.html?view=saved"><svg class="ic"><use href="#i-heart"/></svg>Wishlist</a>
        <button type="button" class="um-danger" id="umOut"><svg class="ic"><use href="#i-logout"/></svg>Logout</button>`;
      um.classList.toggle("open", open); ub.setAttribute("aria-expanded", String(open));
      $("#umLearn").addEventListener("click", () => { closeUserMenu(); openDrawer(); });
      $("#umOut").addEventListener("click", () => { closeUserMenu(); EH.logout(); });
      return;
    }
    if (!e.target.closest("#userMenu")) closeUserMenu();
  });
  $("#themeBtn").addEventListener("click", () => {
    const t = document.documentElement.dataset.theme === "dark" ? "light" : "dark";
    document.documentElement.dataset.theme = t; try { localStorage.setItem(NS + "theme", t); } catch (e) {}
  });
  const mm = document.createElement("div"); mm.className = "mmenu";
  mm.innerHTML = `<div class="mmenu-panel"><div class="mmenu-top"><a class="brand" href="index.html"><svg class="ic logo"><use href="#i-logo"/></svg><span>Edu<b>Haven</b></span></a><button class="icon-btn" id="mmClose" type="button" aria-label="Close menu"><svg class="ic"><use href="#i-x"/></svg></button></div>
    <a class="mlink" href="index.html">Home</a><a class="mlink" href="courses.html">Courses</a><a class="mlink" href="index.html#about">About Us</a><a class="mlink" href="index.html#services">Services</a><a class="mlink" href="index.html#contact">Contact</a><div class="mmenu-act" id="mmAct"></div></div>`;
  document.body.appendChild(mm);
  let mmOpen = false;
  function openMenu() {
    $("#mmAct").innerHTML = state.user
      ? `<button class="btn btn-dark block" id="mmLearn" type="button"><svg class="ic"><use href="#i-bag"/></svg>My Learning (${Object.keys(state.enroll).length})</button><button class="btn btn-ghost block" id="mmOut" type="button">Logout</button>`
      : `<a class="btn btn-amber block" href="login.html#register">Enroll Now</a><a class="btn btn-ghost block" href="login.html">Login</a>`;
    const l = $("#mmLearn"), o = $("#mmOut");
    if (l) l.addEventListener("click", () => { closeMenu(); openDrawer(); });
    if (o) o.addEventListener("click", () => { closeMenu(); EH.logout(); });
    mm.classList.add("open"); mmOpen = true; document.body.style.overflow = "hidden";
  }
  function closeMenu() { if (!mmOpen) return; mm.classList.remove("open"); mmOpen = false; document.body.style.overflow = ""; }
  $("#menuBtn").addEventListener("click", openMenu);
  mm.addEventListener("click", e => { if (e.target === mm || e.target.closest("#mmClose") || e.target.closest(".mlink")) closeMenu(); });
  document.addEventListener("keydown", e => { if (e.key === "Escape") { if (moOpen) closeModal(); else if (drOpen) closeDrawer(); else closeMenu(); } });

  /* reveal */
  const io = new IntersectionObserver(es => es.forEach(en => { if (en.isIntersecting) { en.target.classList.add("on"); io.unobserve(en.target); } }), { threshold: .12, rootMargin: "0px 0px -30px" });
  function watchReveals(root) { $$(".rv", root).forEach(el => io.observe(el)); }
  watchReveals(document);
  if (reduced) $$(".rv").forEach(el => el.classList.add("on"));
  const y = $("#year"); if (y) y.textContent = new Date().getFullYear();
  document.addEventListener("eh:state", () => { updateBadge(); renderAuth(); if (drOpen) renderDrawer(); });
  updateBadge(); renderAuth();

  /* ================= PUBLIC API ================= */
  const EH = window.EH = {
    $, $$, state, save, load, emit, toast, esc, starsHTML, courseCard, courseById, trackById,
    isEnrolled, isWished, progressOf, fmtPrice, enroll, unenroll, toggleWish, toggleLesson, addReview,
    openDrawer, closeDrawer, openModal, closeModal, watchReveals, avatarFallback, reduced,
    logout() { state.user = null; save("user", null); emit(); toast("Logged out. See you soon!", "info"); },
    login(u) { state.user = u; save("user", u); emit(); }
  };

  /* ================= CONTROLLER: COURSES ================= */
  if (document.body.dataset.page === "courses") (async function () {
    await loadFromAPI();
    const grid = $("#grid"), q = $("#q"), levelSel = $("#levelSel"), sortSel = $("#sortSel"), chips = $("#chips"), count = $("#count"), empty = $("#empty");
    const params = new URLSearchParams(location.search);
    let f = { q: params.get("q") || "", track: params.get("track") || (params.get("view") === "saved" ? "saved" : ""), level: params.get("level") || "", sort: params.get("sort") || "popular", view: "grid" };
    q.value = f.q; levelSel.value = f.level; sortSel.value = f.sort;
    $("#statCourses").textContent = COURSES.length || '...';
    function renderChips() {
      let html = `<button class="chip amberchip ${f.track === "" ? "on" : ""}" type="button" data-t="">All <span class="n">${COURSES.length}</span></button>`;
      html += TRACKS.map(t => `<button class="chip ${f.track === t.id ? "on" : ""}" style="--h:${t.hue}" type="button" data-t="${t.id}"><svg class="ic"><use href="#i-${t.icon}"/></svg>${t.name} <span class="n">${COURSES.filter(c => c.track === t.id).length}</span></button>`).join("");
      html += `<button class="chip ${f.track === "saved" ? "on" : ""}" style="--h:#E5484D" type="button" data-t="saved"><svg class="ic"><use href="#i-heart"/></svg>Saved <span class="n">${state.wish.length}</span></button>`;
      chips.innerHTML = html;
    }
    chips.addEventListener("click", e => { const c = e.target.closest(".chip"); if (!c) return; f.track = c.dataset.t; renderChips(); render(); syncURL(); });
    function apply() {
      let list = COURSES.slice();
      if (f.track === "saved") list = list.filter(c => state.wish.includes(c.id));
      else if (f.track) list = list.filter(c => c.track === f.track);
      if (f.level) list = list.filter(c => c.level === f.level);
      if (f.q) { const s = f.q.toLowerCase(); list = list.filter(c => (c.title + " " + c.short + " " + c.instructor.name + " " + c.trackName + " " + (c.learn || []).join(" ")).toLowerCase().includes(s)); }
      const by = { popular: (a, b) => b.students - a.students, rating: (a, b) => b.rating - a.rating || b.rc - a.rc, newest: (a, b) => b.updated.localeCompare(a.updated), price: (a, b) => a.price - b.price, az: (a, b) => a.title.localeCompare(b.title) };
      return list.sort(by[f.sort] || by.popular);
    }
    function render() {
      const list = apply();
      count.textContent = list.length + (list.length === 1 ? " course" : " courses");
      empty.hidden = list.length > 0; grid.style.display = list.length ? "" : "none";
      grid.innerHTML = list.map(courseCard).join("");
      grid.classList.toggle("list", f.view === "list");
    }
    function syncURL() {
      const p = new URLSearchParams();
      if (f.q) p.set("q", f.q);
      if (f.track && f.track !== "saved") p.set("track", f.track);
      if (f.track === "saved") p.set("view", "saved");
      if (f.level) p.set("level", f.level);
      if (f.sort !== "popular") p.set("sort", f.sort);
      history.replaceState(null, "", location.pathname + (p.toString() ? "?" + p : ""));
    }
    let deb;
    q.addEventListener("input", () => { clearTimeout(deb); deb = setTimeout(() => { f.q = q.value.trim(); render(); syncURL(); }, 160); });
    levelSel.addEventListener("change", () => { f.level = levelSel.value; render(); syncURL(); });
    sortSel.addEventListener("change", () => { f.sort = sortSel.value; render(); syncURL(); });
    $("#viewGrid").addEventListener("click", () => { f.view = "grid"; $("#viewGrid").classList.add("on"); $("#viewList").classList.remove("on"); render(); });
    $("#viewList").addEventListener("click", () => { f.view = "list"; $("#viewList").classList.add("on"); $("#viewGrid").classList.remove("on"); render(); });
    $("#resetFilters").addEventListener("click", () => { f = { q: "", track: "", level: "", sort: "popular", view: f.view }; q.value = ""; levelSel.value = ""; sortSel.value = "popular"; renderChips(); render(); syncURL(); toast("Filters cleared — showing everything.", "info"); });
    document.addEventListener("eh:state", () => { renderChips(); render(); });
    grid.innerHTML = Array.from({ length: 6 }, () => '<div class="skel"><div class="sm"></div><div class="sb"><div class="sl w60"></div><div class="sl"></div><div class="sl w40"></div></div></div>').join("");
    renderChips();
    render(); watchReveals(grid);
  })();

  /* ================= CONTROLLER: COURSE DETAILS ================= */
  if (document.body.dataset.page === "course") (async function () {
    await loadFromAPI();
    const id = new URLSearchParams(location.search).get("id") || "cyber-101";
    const c = courseById(id);
    if (!c) { location.replace("courses.html"); return; }
    document.title = c.title + " — EduHaven";
    $("#cHero").style.setProperty("--h", c.hue); $("#cBlob").style.setProperty("--h", c.hue);
    $("#crumbTrack").textContent = c.trackName;
    const tb = $("#cTrack"); tb.style.setProperty("--h", c.hue); tb.innerHTML = `<svg class="ic"><use href="#i-${c.icon}"/></svg>${esc(c.trackName)}`;
    $("#cLevel").textContent = c.level; $("#cTitle").textContent = c.title; $("#cShort").textContent = c.short;
    $("#cMeta").innerHTML = `<span class="rate"><svg class="ic" data-fill style="fill:currentColor;stroke:none"><use href="#i-star"/></svg>${c.rating} (${c.rc} ratings)</span><span><svg class="ic"><use href="#i-users"/></svg>${c.students.toLocaleString("en-EG")} learners</span><span><svg class="ic"><use href="#i-clock"/></svg>${c.hours} hours</span><span><svg class="ic"><use href="#i-file"/></svg>${c.lessonsCount} lessons</span><span><svg class="ic"><use href="#i-spark"/></svg>Updated ${new Date(c.updated).toLocaleDateString("en-GB", { month: "short", year: "numeric" })}</span>`;
    $("#cInst").innerHTML = `<img src="${c.instructor.avatar}" alt=""><div>${esc(c.instructor.name)}<br><span>${esc(c.instructor.role)}</span></div>`;
    $("#cImg").src = c.img; $("#cImg").alt = c.title;
    const priceEl = $("#cPrice"); priceEl.textContent = fmtPrice(c.price); priceEl.classList.toggle("free", c.price === 0);
    $("#cPriceNote").textContent = c.price === 0 ? "Free forever" : "One-time · lifetime";
    $("#incHours").textContent = c.hours + " hours of video"; $("#incLessons").textContent = c.lessonsCount + " lessons & labs";
    $("#learnGrid").innerHTML = (c.learn || []).map(l => `<li><svg class="ic"><use href="#i-check"/></svg>${esc(l)}</li>`).join("");
    $("#descParas").innerHTML = "<h2>About this course</h2>" + (c.desc || []).map(p => `<p>${esc(p)}</p>`).join("");
    $("#reqList").innerHTML = (c.requirements || []).map(r => `<li>${esc(r)}</li>`).join("");

    const tabs = $$(".tab"), ink = $("#tabInk");
    function moveInk(b) { ink.style.left = b.offsetLeft + "px"; ink.style.width = b.offsetWidth + "px"; }
    function showTab(name) {
      tabs.forEach(t => { const on = t.dataset.tab === name; t.classList.toggle("on", on); t.setAttribute("aria-selected", String(on)); if (on) moveInk(t); });
      $$(".tab-panel").forEach(p => { const on = p.id === "tab-" + name; p.classList.toggle("on", on); p.hidden = !on; });
      if (name === "reviews") requestAnimationFrame(drawHist);
      if (name === "curriculum") renderCurr();
    }
    $("#tabs").addEventListener("click", e => { const t = e.target.closest(".tab"); if (t) showTab(t.dataset.tab); });
    addEventListener("resize", () => { const on = $(".tab.on"); if (on) moveInk(on); });
    requestAnimationFrame(() => moveInk(tabs[0]));

    const totalMin = (c.curriculum || []).reduce((s, sec) => s + sec.lessons.reduce((a, l) => a + l.d, 0), 0);
    $("#currTotals").textContent = `${(c.curriculum || []).length} sections · ${c.lessonsCount} lessons · ${Math.floor(totalMin / 60)}h ${totalMin % 60}m total`;
    let openSecs = new Set([0]);
    function nextKey() {
      const e = state.enroll[c.id]; if (!e) return null;
      for (let s = 0; s < c.curriculum.length; s++) for (let l = 0; l < c.curriculum[s].lessons.length; l++) { const k = s + ":" + l; if (!e.done.includes(k)) return k; }
      return null;
    }
    function renderCurr() {
      const enrolled = isEnrolled(c.id), nk = nextKey();
      $("#currHint").innerHTML = enrolled ? 'Tick lessons as you finish them — your progress syncs to <b>My Learning</b> instantly.' : 'Enroll to unlock every lesson and track progress. Lessons marked <b>Preview</b> are free to open.';
      $("#currList").innerHTML = c.curriculum.map((sec, s) => {
        const mins = sec.lessons.reduce((a, l) => a + l.d, 0);
        const doneN = enrolled ? sec.lessons.filter((_, l) => state.enroll[c.id].done.includes(s + ":" + l)).length : 0;
        return `<div class="sec ${openSecs.has(s) ? "open" : ""}" data-s="${s}"><button class="sec-q" type="button" aria-expanded="${openSecs.has(s)}"><b>${esc(sec.title)}</b><span class="sec-n">${enrolled ? doneN + "/" + sec.lessons.length + " · " : ""}${sec.lessons.length} lessons · ${mins} min</span><svg class="ic chev"><use href="#i-chev-d"/></svg></button>
        <div class="sec-body"><div class="sec-inner">${sec.lessons.map((l, li) => {
          const k = s + ":" + li, done = enrolled && state.enroll[c.id].done.includes(k);
          const icon = l.type === "video" ? "video" : l.type === "quiz" ? "quiz" : "file";
          return `<div class="les ${done ? "done" : ""} ${nk === k ? "next" : ""}" data-k="${k}">${enrolled ? `<button class="l-check" type="button" data-les="${k}" aria-label="Mark ${esc(l.t)} ${done ? "incomplete" : "complete"}" aria-pressed="${done}"><svg class="ic"><use href="#i-check"/></svg></button>` : (l.preview ? "" : '<svg class="ic lock"><use href="#i-lock"/></svg>')}<svg class="ic l-ic"><use href="#i-${icon}"/></svg><span class="l-t">${esc(l.t)}</span>${l.preview && !enrolled ? `<button class="pv" type="button" data-pv>Preview</button>` : ""}<span class="l-d">${l.d} min</span></div>`;
        }).join("")}</div></div></div>`;
      }).join("");
    }
    $("#currList").addEventListener("click", e => {
      const q = e.target.closest(".sec-q");
      if (q) { const s = +q.parentElement.dataset.s; openSecs.has(s) ? openSecs.delete(s) : openSecs.add(s); renderCurr(); return; }
      const les = e.target.closest("[data-les]");
      if (les) { toggleLesson(c.id, les.dataset.les); return; }
      if (e.target.closest("[data-pv]")) openPreview();
    });
    $("#expandAll").addEventListener("click", () => {
      const all = openSecs.size === c.curriculum.length;
      openSecs = all ? new Set() : new Set(c.curriculum.map((_, i) => i));
      $("#expandAll").textContent = all ? "Expand all" : "Collapse all"; renderCurr();
    });

    const m = c.instructor;
    $("#instCard").innerHTML = `<div class="inst-card"><div class="inst-top"><img src="${m.avatar}" alt="${esc(m.name)}"><div><h3>${esc(m.name)}</h3><p>${esc(m.role)}</p></div></div>
      <div class="inst-stats"><span><svg class="ic" data-fill style="fill:currentColor;stroke:none"><use href="#i-star"/></svg>${m.rating} rating</span><span><svg class="ic"><use href="#i-msg"/></svg>${(m.reviews || 0).toLocaleString("en-EG")} reviews</span><span><svg class="ic"><use href="#i-users"/></svg>${(m.students || 0).toLocaleString("en-EG")} students</span><span><svg class="ic"><use href="#i-book"/></svg>${m.courses || 0} courses</span></div>
      <p class="bio">${esc(m.bio || "")}</p></div>`;

    let courseReviews = [];
    /* FIX: تحقق من res.ok + إن الرد array — عشان error object ما يكسرش التاب */
    async function loadReviews() {
      try {
        const res = await fetch(`${API}/reviews?courseId=${c._id || c.id}`);
        if (!res.ok) throw new Error('Failed to load reviews');
        const data = await res.json();
        courseReviews = Array.isArray(data) ? data : [];
      } catch (e) {
        courseReviews = [];
      }
    }
    /* FIX: المصدر الوحيد للعرض هو الـ API — مفيش concat مع localStorage فمفيش تكرار */
    function allReviews() { return courseReviews; }
    function drawHist() {
      const rs = allReviews(), n = rs.length, counts = [0, 0, 0, 0, 0];
      rs.forEach(r => counts[Math.min(4, Math.max(0, Math.round(r.stars) - 1))]++);
      $("#hist").innerHTML = [5, 4, 3, 2, 1].map(star => { const k = counts[star - 1], pct = n ? Math.round(k / n * 100) : 0; return `<div class="h-row"><span class="h-l">${star}<svg class="ic"><use href="#i-star"/></svg></span><div class="h-bar"><i data-w="${pct}"></i></div><span class="h-n">${k}</span></div>`; }).join("");
      requestAnimationFrame(() => $$("#hist .h-bar i").forEach(i => i.style.width = i.dataset.w + "%"));
    }
    function renderReviews() {
      const rs = allReviews();
      /* FIX: حماية من القسمة على صفر — كورس من غير ريفيوهات يعرض 0.0 بدل NaN */
      const avg = rs.length ? rs.reduce((s, r) => s + r.stars, 0) / rs.length : 0;
      $("#avgNum").textContent = avg.toFixed(1); $("#avgStars").innerHTML = starsHTML(avg); $("#revCount").textContent = rs.length + " reviews";
      $("#revList").innerHTML = rs.slice().reverse().map(r => `<article class="rev ${r.mine ? "mine" : ""}"><div class="rev-top"><img src="${r.avatar || avatarFallback(r.name)}" alt=""><div><b>${esc(r.name)} ${r.mine ? '<span class="mine-tag">· you</span>' : ""}</b><span class="r-date">${esc(r.date)}</span></div>${starsHTML(r.stars)}</div><p>${esc(r.text)}</p></article>`).join("");
      drawHist(); renderGate();
    }
    let pickedStars = 0;
    function renderGate() {
      const gate = $("#revGate");
      if (!state.user) { gate.innerHTML = `<div class="rev-gate"><svg class="ic"><use href="#i-lock"/></svg><span>Login to share your own review of this course.</span><a class="btn btn-amber sm" href="login.html?return=course-details.html%3Fid%3D${c.id}">Login</a></div>`; return; }
      gate.innerHTML = `<form class="rev-form" id="revForm" novalidate><h3>Review this course, ${esc(state.user.name.split(" ")[0])}</h3>
        <div class="star-pick" id="starPick" role="radiogroup" aria-label="Your rating">${[1, 2, 3, 4, 5].map(i => `<button type="button" data-star="${i}" role="radio" aria-checked="false" aria-label="${i} star${i > 1 ? "s" : ""}"><svg class="ic"><use href="#i-star"/></svg></button>`).join("")}</div>
        <textarea id="revText" placeholder="What worked? What surprised you? Be specific — future students rely on this."></textarea><small class="err" id="revErr"></small><button class="btn btn-amber" type="submit">Publish review</button></form>`;
      pickedStars = 0;
      const pick = $("#starPick");
      const paint = n => $$("button", pick).forEach((b, i) => { b.classList.toggle("lit", i < n); b.setAttribute("aria-checked", String(i + 1 === pickedStars)); });
      pick.addEventListener("click", e => { const b = e.target.closest("[data-star]"); if (b) { pickedStars = +b.dataset.star; paint(pickedStars); } });
      pick.addEventListener("mouseover", e => { const b = e.target.closest("[data-star]"); if (b) paint(+b.dataset.star); });
      pick.addEventListener("mouseleave", () => paint(pickedStars));
      /* FIX: async + await — بنستنى الحفظ يخلص، بنعيد التحميل من الداتابيز،
         والتوست النجاح بيطلع فقط لو الحفظ نجح فعلًا */
      $("#revForm").addEventListener("submit", async e => {
        e.preventDefault();
        const text = $("#revText").value.trim(), err = $("#revErr");
        if (!pickedStars) { err.textContent = "Pick a star rating first."; return; }
        if (text.length < 12) { err.textContent = "Give future students a little more — at least 12 characters."; return; }
        err.textContent = "";
        const btn = e.target.querySelector('button[type="submit"]');
        btn.disabled = true;
        try {
          await addReview(c.id, { name: state.user.name, avatar: state.user.avatar || null, stars: pickedStars, text, mine: true, date: new Date().toLocaleDateString("en-GB", { month: "short", year: "numeric" }) });
          await loadReviews();
          renderReviews();
          toast("Review published — thank you!", "success");
        } catch (ex) {
          console.error('Review save failed:', ex);
          toast("Could not save your review.", "danger");
          btn.disabled = false;
        }
      });
    }
    await loadReviews();
    renderReviews();

    function renderBuy() {
      const enrolled = isEnrolled(c.id), wished = isWished(c.id);
      const en = $("#enrollBtn"), cont = $("#contBtn"), un = $("#unenrollBtn"), pw = $("#progWrap");
      en.hidden = enrolled; cont.hidden = !enrolled; un.hidden = !enrolled; pw.hidden = !enrolled;
      en.innerHTML = c.price === 0 ? "Enroll for free" : `Enroll now · ${fmtPrice(c.price)}`;
      const wb = $("#wishBtn"); wb.classList.toggle("on", wished);
      wb.querySelector("span").textContent = wished ? "Saved ♥" : "Wishlist";
      wb.style.color = wished ? "var(--red)" : ""; wb.style.borderColor = wished ? "var(--red)" : "";
      if (enrolled) {
        const pct = progressOf(c.id);
        $("#ringPct").textContent = pct + "%"; $("#ringFg").style.strokeDashoffset = 188.5 * (1 - pct / 100);
        cont.innerHTML = (pct === 100 ? "Review your certificate path" : pct === 0 ? "Start first lesson" : "Continue learning") + '<svg class="ic"><use href="#i-arrow-r"/></svg>';
      }
      renderCurr();
    }
    $("#enrollBtn").addEventListener("click", e => enroll(c.id, e.currentTarget));
    $("#unenrollBtn").addEventListener("click", () => unenroll(c.id));
    $("#wishBtn").addEventListener("click", e => toggleWish(c.id, e.currentTarget));
    $("#contBtn").addEventListener("click", () => {
      showTab("curriculum");
      const nk = nextKey(); if (nk) openSecs.add(+nk.split(":")[0]);
      renderCurr();
      $("#tab-curriculum").scrollIntoView({ behavior: reduced ? "auto" : "smooth", block: "start" });
      if (nk) setTimeout(() => { const el = $(`.les[data-k="${nk}"]`); if (el) el.scrollIntoView({ behavior: "smooth", block: "center" }); }, 350);
      if (progressOf(c.id) === 100) toast("Track complete! Your certificate unlocks after the mentor reviews your capstone.", "success");
    });
    $("#shareBtn").addEventListener("click", async () => {
      const url = location.href;
      try { await navigator.clipboard.writeText(url); toast("Course link copied to clipboard.", "success"); }
      catch (e) { const ta = document.createElement("textarea"); ta.value = url; document.body.appendChild(ta); ta.select(); try { document.execCommand("copy"); toast("Course link copied to clipboard.", "success"); } catch (e2) { toast("Copy this link: " + esc(url), "info"); } ta.remove(); }
    });
    function openPreview() {
      const previews = []; c.curriculum.forEach(sec => sec.lessons.forEach(l => { if (l.preview) previews.push(l); }));
      openModal(`<div class="mo-head"><img src="${c.img}" alt=""><div class="mo-scrim"></div><h3>Preview: ${esc(c.title)}</h3><button class="mo-x" type="button" aria-label="Close preview"><svg class="ic"><use href="#i-x"/></svg></button></div>
        <div class="mo-body">${previews.map(l => `<div class="mo-les"><svg class="ic"><use href="#i-${l.type === "quiz" ? "quiz" : l.type === "file" ? "file" : "video"}"/></svg><b>${esc(l.t)}</b><span>${l.d} min · free</span></div>`).join("")}
        <p class="mo-note">These ${previews.length} lessons are open to everyone. Enroll to unlock all ${c.lessonsCount} lessons, labs and the mentor-reviewed capstone.</p>
        <button class="btn btn-amber block" type="button" id="pvEnroll">${isEnrolled(c.id) ? "You're enrolled — open curriculum" : c.price === 0 ? "Enroll for free" : "Enroll now · " + fmtPrice(c.price)}</button></div>`);
      $("#pvEnroll").addEventListener("click", e => { closeModal(); if (isEnrolled(c.id)) { showTab("curriculum"); $("#tab-curriculum").scrollIntoView({ behavior: "smooth" }); } else enroll(c.id, e.currentTarget); });
    }
    $("#pvOpen").addEventListener("click", openPreview);
    let rel = COURSES.filter(x => x.track === c.track && x.id !== c.id);
    if (rel.length < 3) rel = rel.concat(COURSES.filter(x => x.track !== c.track).slice(0, 3 - rel.length));
    $("#relGrid").innerHTML = rel.slice(0, 3).map(courseCard).join("");
    document.addEventListener("eh:state", renderBuy);
    renderBuy(); watchReveals(document);
  })();

  /* ================= CONTROLLER: LOGIN ================= */
  if (document.body.dataset.page === "login") (function () {
    const DEMO = { name: "Omar Adel", email: "student@eduhaven.edu", pass: "learn1234", avatar: "https://randomuser.me/api/portraits/men/85.jpg" };
    const params = new URLSearchParams(location.search);
    const ret = params.get("return"), intent = params.get("intent"), intentId = params.get("id");
    const emailOK = v => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v);
    TRACKS.forEach(t => { const o = document.createElement("option"); o.value = t.id; o.textContent = t.name; $("#rgTrack").appendChild(o); });
    const tabsWrap = $(".auth-tabs");
    function showAuth(which) {
      const reg = which === "register";
      tabsWrap.classList.toggle("reg", reg);
      $("#tabLogin").classList.toggle("on", !reg); $("#tabLogin").setAttribute("aria-selected", String(!reg));
      $("#tabRegister").classList.toggle("on", reg); $("#tabRegister").setAttribute("aria-selected", String(reg));
      $("#loginForm").classList.toggle("on", !reg); $("#loginForm").hidden = reg;
      $("#regForm").classList.toggle("on", reg); $("#regForm").hidden = !reg;
    }
    $("#tabLogin").addEventListener("click", () => { showAuth("login"); history.replaceState(null, "", location.pathname + location.search); });
    $("#tabRegister").addEventListener("click", () => { showAuth("register"); history.replaceState(null, "", location.pathname + location.search + "#register"); });
    addEventListener("hashchange", () => showAuth(location.hash === "#register" ? "register" : "login"));
    showAuth(location.hash === "#register" ? "register" : "login");
    function renderAlready() { const b = $("#alreadyIn"); b.hidden = !state.user; if (state.user) $("#alreadyName").textContent = state.user.name; }
    document.addEventListener("eh:state", renderAlready); renderAlready();
    $$("[data-eye]").forEach(btn => btn.addEventListener("click", () => {
      const inp = document.getElementById(btn.dataset.eye), show = inp.type === "password";
      inp.type = show ? "text" : "password";
      btn.innerHTML = `<svg class="ic"><use href="#i-${show ? "eye-off" : "eye"}"/></svg>`;
      btn.setAttribute("aria-label", show ? "Hide password" : "Show password"); inp.focus();
    }));
    function setErr(id, msg) { const s = $(`[data-err="${id}"]`), f = document.getElementById(id).closest(".field"); if (s) s.textContent = msg || ""; if (f) f.classList.toggle("bad", !!msg); }
    function shake(el) { el.classList.remove("shake"); void el.offsetWidth; el.classList.add("shake"); }
    function busy(btn, on, label) { if (on) { btn.dataset.orig = btn.innerHTML; btn.disabled = true; btn.innerHTML = `<span class="spin"></span><span>${label}</span>`; } else { btn.disabled = false; btn.innerHTML = btn.dataset.orig || btn.innerHTML; } }
    function finish(user, greet) {
      EH.login(user); toast(greet, "success");
      setTimeout(() => {
        if (intent === "enroll" && intentId && courseById(intentId)) {
          if (!isEnrolled(intentId)) { state.enroll[intentId] = { done: [], at: Date.now() }; save("enroll", state.enroll); emit(); toast("Enrolled in <b>" + esc(courseById(intentId).title) + "</b> 🎉", "success"); }
          location.href = "course-details.html?id=" + intentId;
        } else location.href = ret ? decodeURIComponent(ret) : "courses.html";
      }, 900);
    }
    $("#demoFill").addEventListener("click", () => { $("#liEmail").value = DEMO.email; $("#liPass").value = DEMO.pass; setErr("liEmail"); setErr("liPass"); toast("Demo credentials filled — hit Login.", "info"); });
    $("#forgot").addEventListener("click", () => toast("In this demo, use the demo account above — no email is sent.", "info"));
    $$("[data-sso]").forEach(b => b.addEventListener("click", () => toast(b.dataset.sso + " SSO is disabled in this demo — use email login.", "warn")));
    $("#termsBtn").addEventListener("click", () => openModal(`<div class="mo-body" style="padding-top:26px"><button class="mo-x" type="button" aria-label="Close" style="position:absolute;top:12px;right:12px;background:var(--surface-2);color:var(--text)"><svg class="ic"><use href="#i-x"/></svg></button><h3 style="font-family:var(--serif);font-size:22px">Community guidelines</h3><p style="font-size:14px;color:var(--text-2)">Be kind in reviews. Share knowledge, never share exam answers. Practice security skills only inside our labs or on systems you own. Keep discussions on-topic and credit other people's work.</p><p style="font-size:13px;color:var(--text-3)">This is a student demo project — accounts live only in your browser's local storage.</p></div>`));
    $("#loginForm").addEventListener("submit", e => {
      e.preventDefault();
      const email = $("#liEmail").value.trim().toLowerCase(), pass = $("#liPass").value;
      let ok = true;
      if (!emailOK(email)) { setErr("liEmail", "Enter a valid email address."); ok = false; } else setErr("liEmail");
      if (pass.length < 6) { setErr("liPass", "Password must be at least 6 characters."); ok = false; } else setErr("liPass");
      if (!ok) { shake($("#authCard")); return; }
      const btn = $("#loginBtn"); busy(btn, true, "Signing in…");
      setTimeout(() => {
        const reg = state.users.find(u => u.email === email);
        const match = (email === DEMO.email && pass === DEMO.pass) ? DEMO : (reg && reg.pass === pass) ? reg : null;
        if (!match) { busy(btn, false); shake($("#authCard")); setErr("liPass", "Wrong email or password. Try the demo account above."); return; }
        btn.classList.add("success"); btn.innerHTML = '<svg class="ic"><use href="#i-check"/></svg><span>Welcome back!</span>';
        finish({ name: match.name, email: match.email, avatar: match.avatar || null }, "Welcome back, <b>" + esc(match.name.split(" ")[0]) + "</b>!");
      }, 650);
    });
    const meterBar = $("#meterBar"), meterLabel = $("#meterLabel");
    function strength(p) { let s = 0; if (p.length >= 8) s++; if (p.length >= 12) s++; if (/[a-z]/.test(p) && /[A-Z]/.test(p)) s++; if (/\d/.test(p)) s++; if (/[^A-Za-z0-9]/.test(p)) s++; return Math.min(4, s); }
    $("#rgPass").addEventListener("input", () => {
      const p = $("#rgPass").value, s = p ? strength(p) : 0;
      const conf = [{ w: "8%", c: "var(--danger)", l: "Too short" }, { w: "30%", c: "var(--danger)", l: "Weak" }, { w: "55%", c: "var(--warn)", l: "Fair" }, { w: "78%", c: "var(--info)", l: "Good" }, { w: "100%", c: "var(--success)", l: "Strong" }][s];
      meterBar.style.width = p ? conf.w : "0"; meterBar.style.background = conf.c;
      meterLabel.textContent = p ? "Strength: " + conf.l : "Password strength"; meterLabel.style.color = p ? conf.c : "";
    });
    $("#regForm").addEventListener("submit", e => {
      e.preventDefault();
      const name = $("#rgName").value.trim(), email = $("#rgEmail").value.trim().toLowerCase(), pass = $("#rgPass").value, pass2 = $("#rgPass2").value, terms = $("#rgTerms").checked;
      let ok = true;
      if (name.length < 3) { setErr("rgName", "Tell us your full name (3+ characters)."); ok = false; } else setErr("rgName");
      if (!emailOK(email)) { setErr("rgEmail", "Enter a valid email address."); ok = false; }
      else if (email === DEMO.email || state.users.some(u => u.email === email)) { setErr("rgEmail", "This email already has an account — login instead."); ok = false; }
      else setErr("rgEmail");
      if (pass.length < 8 || !/[a-zA-Z]/.test(pass) || !/\d/.test(pass)) { setErr("rgPass", "8+ characters with at least one letter and one number."); ok = false; } else setErr("rgPass");
      if (pass2 !== pass || !pass2) { setErr("rgPass2", "Passwords don't match."); ok = false; } else setErr("rgPass2");
      $('[data-err="rgTerms"]').textContent = terms ? "" : "Please accept the community guidelines.";
      if (!terms) ok = false;
      if (!ok) { shake($("#authCard")); return; }
      const btn = $("#regBtn"); busy(btn, true, "Creating account…");
      setTimeout(() => {
        const user = { name, email, pass, track: $("#rgTrack").value || null, avatar: null };
        state.users.push(user); save("users", state.users);
        btn.classList.add("success"); btn.innerHTML = '<svg class="ic"><use href="#i-check"/></svg><span>Account created!</span>';
        finish({ name, email, avatar: null }, "Welcome to the haven, <b>" + esc(name.split(" ")[0]) + "</b> 🎓");
      }, 750);
    });
  })();
})();
