/* EduHaven — landing runtime · frame stays 1280, only shrinks on narrow screens */
(function () {
  "use strict";
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  if (!$("#page")) return;
  var reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
  var PAGE_W = 1280, PAGE_H = 4888, HERO_H = 785;
  var page = $("#page"), fit = $("#fit"), scale = 1;

  function applyFit() {
    scale = Math.min(1, window.innerWidth / PAGE_W);
    page.style.transform = scale < 1 ? "scale(" + scale + ")" : "none";
    fit.style.height = Math.round(PAGE_H * scale) + "px";
  }
  applyFit();
  var rz; addEventListener("resize", function () { clearTimeout(rz); rz = setTimeout(applyFit, 120); });

  var KEY = "eduhaven:theme";
  function paintTheme() {
    var d = document.documentElement.dataset.theme === "dark";
    var l = $("#themeLabel"); if (l) l.textContent = d ? "Light" : "Dark";
    $("#themeToggle").setAttribute("aria-pressed", String(d));
  }
  function toggleTheme() {
    var t = document.documentElement.dataset.theme === "dark" ? "light" : "dark";
    document.documentElement.dataset.theme = t;
    try { localStorage.setItem(KEY, t); } catch (e) {}
    paintTheme();
  }
  $("#themeToggle").addEventListener("click", toggleTheme);
  $("#chromeTheme").addEventListener("click", toggleTheme);
  paintTheme();

/* ================= SERVICES (11 Cards matching Figma Spec) ================= */
var ICON = {
  users:  '<path d="M17 21v-2a4 4 0 0 0-4-4H7a4 4 0 0 0-4 4v2"/><circle cx="10" cy="7" r="4"/><path d="M21 21v-2a4 4 0 0 0-3-3.87"/>',
  video:  '<rect x="2" y="5" width="14" height="14" rx="2"/><path d="M22 7l-6 5 6 5z"/>',
  brief:  '<rect x="2" y="7" width="20" height="14" rx="2"/><path d="M16 7V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v2"/>',
  cpu:    '<rect x="5" y="5" width="14" height="14" rx="2"/><rect x="9.5" y="9.5" width="5" height="5"/><path d="M9 2v3M15 2v3M9 19v3M15 19v3M2 9h3M2 15h3M19 9h3M19 15h3"/>',
  msg:    '<path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/>',
  award:  '<circle cx="12" cy="8" r="6"/><path d="M8.2 13.9L7 22l5-3 5 3-1.2-8.1"/>',
  book:   '<path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20V2H6.5A2.5 2.5 0 0 0 4 4.5z"/><path d="M4 19.5A2.5 2.5 0 0 0 6.5 22H20v-5"/>',
  target: '<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1.2"/>',
  zap:    '<path d="M13 2L3 14h7l-1 8 11-13h-7z"/>',
  clock:  '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3.5 2"/>',
  shield: '<path d="M12 2l8 4v6c0 5-3.5 8.5-8 10-4.5-1.5-8-5-8-10V6z"/>'
};

var SERVICES = [
  [ "Expert Mentors",  "users",  "Learn from engineers and researchers who ship real systems every single day." ],
  [ "Live Sessions",   "video",  "Two live classes each week, recorded and searchable the moment they end." ],
  [ "Career Support",  "brief",  "CV clinics, mock interviews and referrals to our forty hiring partners." ],
  [ "Smart Labs",      "cpu",    "Browser sandboxes for security, cloud and data — nothing to install, ever." ],
  [ "Study Community", "msg",    "Circles, peer reviews and a discussion room where answers arrive in hours." ],
  [ "Certificates",    "award",  "A verifiable public certificate for every track you actually complete." ],
  [ "Private Tutoring","book",   "Book a one-on-one session with your mentor whenever a concept still feels fuzzy." ],
  [ "Project Reviews", "target", "Every capstone is reviewed line by line — kind feedback, never a rubber stamp." ],
  [ "Internship Hub",  "zap",    "Forty hiring partners across MENA actively recruit from our graduating cohorts." ],
  [ "24/7 Support",    "clock",  "Community TAs and senior students answer questions around the clock." ],
  [ "Alumni Network",  "shield", "Graduates who refer, mentor and hire each other long after the certificate." ]
];

var SVC_POS = [
  /* صف 1: 3 كروت — Left 357 (gap 6px) */
  { t: 0,   l: 357 }, { t: 0,   l: 641 }, { t: 0,   l: 925 },
  /* صف 2: 4 كروت — Left 70 (gap 9px) */
  { t: 227, l: 70  }, { t: 227, l: 357 }, { t: 227, l: 644 }, { t: 227, l: 931 },
  /* صف 3: 4 كروت — Left 70 (gap 9px) */
  { t: 473, l: 70  }, { t: 473, l: 357 }, { t: 473, l: 644 }, { t: 473, l: 931 }
];

$("#svcGrid").innerHTML = SERVICES.map(function (s, i) {
  var p = SVC_POS[i];
  return '<div class="s rv" style="top:' + p.t + 'px;left:' + p.l + 'px;--d:' + (i % 4) * 0.06 + 's">' +
    '<span class="ico"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + ICON[s[1]] + '</svg></span>' +
    '<h4>' + s[0] + '</h4><p>' + s[2] + '</p></div>';
}).join(" ");

  var FAQ = [
    ["What makes EduHaven different?", "Every track is a partnership: an industry mentor, a faculty teaching assistant and a cohort of peers. You build, get reviewed and iterate until the work is genuinely yours."],
    ["Are certificates included?", "Yes. Finish the lessons and the capstone of any track and you receive a verifiable certificate with a public link — free, permanent, and never behind an upsell."],
    ["Can I get a refund?", "Paid courses carry a fourteen-day, no-questions refund window. One click returns your money and keeps every note you wrote during the course."],
    ["How do I contact my mentor?", "Each course has a private discussion room plus two live office-hour slots every week. Median response time last semester was under three hours, weekends included."]
  ];
  var TOP = [2596, 2668, 2740, 2812];
  $("#faqList").innerHTML = FAQ.map(function (f, i) {
    return '<button class="faq a rv' + (i === 3 ? " open" : "") + '" type="button" data-f="' + i + '" aria-expanded="' + (i === 3) + '" style="--t:' + TOP[i] + 'px;--l:588px;--d:' + (i * .05) + 's"><b>' + f[0] + '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 9l6 6 6-6"/></svg></b><p>' + f[1] + '</p></button>';
  }).join("");
  $("#faqList").addEventListener("click", function (e) {
    var b = e.target.closest("[data-f]"); if (!b) return;
    var was = b.classList.contains("open");
    $$("#faqList .faq").forEach(function (n) { n.classList.remove("open"); n.setAttribute("aria-expanded", "false"); });
    if (!was) { b.classList.add("open"); b.setAttribute("aria-expanded", "true"); }
  });

  var STAR = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2.6l2.9 5.9 6.5.9-4.7 4.6 1.1 6.5-5.8-3-5.8 3 1.1-6.5L2.6 9.4l6.5-.9z"/></svg>';
  var G = '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="#EA4335" d="M12 6c1.5 0 2.8.5 3.8 1.5l2.9-2.9A10 10 0 0 0 3.1 7.6l3.3 2.6C7.2 7.8 9.4 6 12 6z"/><path fill="#4285F4" d="M21.6 12.2c0-.7-.1-1.4-.2-2H12v3.9h5.4a4.6 4.6 0 0 1-2 3v2.5h3.2c1.9-1.7 3-4.3 3-7.4z"/><path fill="#FBBC05" d="M6.4 14a6 6 0 0 1 0-3.8V7.6H3.1a10 10 0 0 0 0 8.9z"/><path fill="#34A853" d="M12 22c2.7 0 5-.9 6.6-2.4l-3.2-2.5c-.9.6-2 1-3.4 1-2.6 0-4.8-1.8-5.6-4.1H3.1v2.6A10 10 0 0 0 12 22z"/></svg>';
  var PEOPLE = [
    ["Omar mohamed fathy", "Cyber Security · 3rd year", "men/85", "The ethical hacking lab is hosted, legal and genuinely hard. I walked into my internship interview with a real penetration-test report from the capstone."],
    ["Habiba Adel", "Web Development graduate", "women/65", "Mariam's code reviews changed how I write software. Kind, specific, never letting a sloppy fix slide. I shipped my first client site before finishing the track."],
    ["Karim Fouad", "Data Science learner", "men/52", "Every dataset here is real and messy, which is exactly why it works. The analysis memo I wrote for the capstone became the template my team uses at work."],
    ["Aya Mostafa", "AI track · career switcher", "women/26", "I came from accounting with zero maths confidence. The intuition-first teaching had me training models within a month. The maths came later and felt earned."],
    ["Ziad Hassan", "Cloud & DevOps student", "men/36", "The failure drills are genius. Something breaks, you fix it against a clock, and suddenly production incidents at my job feel like homework instead of panic."],
    ["Menna Sherif", "Foundations graduate", "women/17", "I failed programming twice at university before this course. Drawings before code finally made it click, and I passed my makeup exam with a distinction."]
  ];
  function card(p) {
    return '<article class="t-card"><span class="gicon">' + G + '</span><div class="who"><img loading="lazy" src="https://randomuser.me/api/portraits/' + p[2] + '.jpg" alt="' + p[0] + '"><span class="nm"><h5>' + p[0] + '</h5><small>' + p[1] + '</small><span class="st" aria-label="5 out of 5">' + STAR + STAR + STAR + STAR + STAR + '</span></span></div><p>' + p[3] + '</p></article>';
  }
  var tTrack = $("#tTrack"), tDots = $("#tDots"), tView = $(".t-view"), tPage = 0, tPages = 3, tTimer;
  var th = ""; for (var i = 0; i < tPages; i++) th += '<div class="t-page">' + card(PEOPLE[i * 2]) + card(PEOPLE[i * 2 + 1]) + '</div>';
  tTrack.innerHTML = th;
  tDots.innerHTML = Array.from({ length: tPages }, function (_, k) { return '<button type="button" role="tab" aria-label="Page ' + (k + 1) + '" class="' + (k === 0 ? "on" : "") + '"></button>'; }).join("");
  function goT(k) {
    tPage = (k + tPages) % tPages;
    tTrack.style.transform = "translateX(-" + tPage * 1120 + "px)";
    $$("button", tDots).forEach(function (d, j) { d.classList.toggle("on", j === tPage); d.setAttribute("aria-selected", String(j === tPage)); });
  }
  function restartT() { clearInterval(tTimer); if (!reduced) tTimer = setInterval(function () { if (!document.hidden && !tView.matches(":hover")) goT(tPage + 1); }, 7000); }
  $("#tPrev").addEventListener("click", function () { goT(tPage - 1); restartT(); });
  $("#tNext").addEventListener("click", function () { goT(tPage + 1); restartT(); });
  tDots.addEventListener("click", function (e) { var b = e.target.closest("button"); if (b) { goT($$("button", tDots).indexOf(b)); restartT(); } });
  goT(0); restartT();

  /* ================= Phase 2: Testimonials from the API ================= */
  fetch('/api/reviews').then(function (r) { return r.json(); }).then(function (reviews) {
    if (!reviews || reviews.length < 2) return; /* لو الـ API فاضي، سيب الـ hardcoded */
    PEOPLE = reviews.slice(0, 6).map(function (rv) {
      var av = (rv.avatar || '').match(/portraits\/(men|women)\/(\d+)/);
      var hash = 0;
      for (var c = 0; c < rv.name.length; c++) hash = (hash * 31 + rv.name.charCodeAt(c)) % 99;
      return [rv.name, 'EduHaven student', av ? av[1] + '/' + av[2] : (hash % 2 ? 'men/' : 'women/') + hash, rv.text];
    });
    tPages = Math.ceil(PEOPLE.length / 2);
    var th2 = "";
    for (var i2 = 0; i2 < tPages; i2++) th2 += '<div class="t-page">' + card(PEOPLE[i2 * 2]) + (PEOPLE[i2 * 2 + 1] ? card(PEOPLE[i2 * 2 + 1]) : '') + '</div>';
    tTrack.innerHTML = th2;
    tDots.innerHTML = Array.from({ length: tPages }, function (_, k) { return '<button type="button" role="tab" aria-label="Page ' + (k + 1) + '" class="' + (k === 0 ? "on" : "") + '"></button>'; }).join("");
    tPage = 0;
    goT(0); restartT();
  }).catch(function (e) { console.warn('Testimonials API unavailable, using fallback.', e); });



  var HUBS = [
    ["Alexandria · Faculty Lab", "photo-1562774053-701939374585", "Faculty of Computers & Data Science · 4 labs · 12 mentors"],
    ["Cairo · Smart Village", "photo-1497366216548-37526070297c", "Smart Village hub · 3 labs · weekend cohorts"],
    ["Alexandria · Library Wing", "photo-1507842217343-583bb7270b66", "Bibliotheca study wing · quiet rooms · nightly circles"],
    ["Cairo · New Capital", "photo-1541339907198-e08756dedf3f", "New Capital campus · 5 labs · enterprise projects"],
["Mansoura · Delta Hub", "photo-1522202176988-66273c2fd55f", "Delta hub · 2 labs · foundations & web tracks"],
    ["Remote · Live Studio", "photo-1522071820081-009f0129c71c", "Fully remote · same mentors · same review queue"]
  ];
  var gallery = $("#gallery"), gIdx = 0, gTimer;
  gallery.innerHTML = HUBS.map(function (h, k) {
    return '<button class="g-slide" type="button" data-g="' + k + '" aria-label="' + h[0] + '"><img loading="lazy" src="https://images.unsplash.com/' + h[1] + '?auto=format&fit=crop&w=1000&q=80" alt="' + h[0] + '"><span class="cap">' + h[0] + '</span></button>';
  }).join("");
  var slides = $$(".g-slide", gallery);
  function goG(k) {
    gIdx = (k + HUBS.length) % HUBS.length;
    slides.forEach(function (s, j) {
      var d = j - gIdx;
      if (d > HUBS.length / 2) d -= HUBS.length;
      if (d < -HUBS.length / 2) d += HUBS.length;
      s.setAttribute("data-p", Math.abs(d) <= 2 ? String(d) : "2");
      s.setAttribute("aria-hidden", d === 0 ? "false" : "true");
    });
    $("#gMeta").textContent = HUBS[gIdx][2];
  }
  slides.forEach(function (s) {
    s.addEventListener("click", function () {
      var k = +s.getAttribute("data-g");
      if (k === gIdx) location.href = "courses.html"; else { goG(k); restartG(); }
    });
  });
  function restartG() { clearInterval(gTimer); if (!reduced) gTimer = setInterval(function () { if (!document.hidden && !gallery.matches(":hover")) goG(gIdx + 1); }, 6000); }
  $("#gPrev").addEventListener("click", function () { goG(gIdx - 1); restartG(); });
  $("#gNext").addEventListener("click", function () { goG(gIdx + 1); restartG(); });
  goG(0); restartG();

  var heroImg = $("#heroImg");
  if (!reduced && heroImg) {
    var tick = false;
    addEventListener("scroll", function () {
      if (tick) return; tick = true;
      requestAnimationFrame(function () {
        heroImg.style.transform = "scale(1.06) translateY(" + Math.min(scrollY / scale, HERO_H) * .14 + "px)";
        tick = false;
      });
    }, { passive: true });
  }

  function onScroll() { document.body.classList.toggle("scrolled", scrollY > HERO_H * scale * .72); }
  addEventListener("scroll", onScroll, { passive: true }); onScroll();

  var IDS = ["top", "about", "tracks", "services", "why", "voices", "areas"];
  function topOf(el) { return parseFloat(getComputedStyle(el).getPropertyValue("--t")) || el.offsetTop || 0; }
  function scrollToId(id) {
    var el = document.getElementById(id); if (!el) return;
    var base = fit.getBoundingClientRect().top + scrollY;
    window.scrollTo({ top: Math.max(0, base + topOf(el) * scale - 78), behavior: reduced ? "auto" : "smooth" });
  }
  document.addEventListener("click", function (e) {
    var a = e.target.closest('a[href^="#"]'); if (!a) return;
    var id = a.getAttribute("href").slice(1);
    if (!id || !document.getElementById(id)) return;
    e.preventDefault(); scrollToId(id);
  });
  var st = false;
  addEventListener("scroll", function () {
    if (st) return; st = true;
    requestAnimationFrame(function () {
      var line = (scrollY + 140 - (fit.getBoundingClientRect().top + scrollY)) / scale, cur = "top";
      IDS.forEach(function (id) { var el = document.getElementById(id); if (el && line >= topOf(el)) cur = id; });
      $$("#chrome nav a").forEach(function (a) { a.classList.toggle("on", a.getAttribute("data-s") === cur); });
      st = false;
    });
  }, { passive: true });

  var io = new IntersectionObserver(function (es) { es.forEach(function (en) { if (en.isIntersecting) { en.target.classList.add("on"); io.unobserve(en.target); } }); }, { threshold: .05, rootMargin: "0px 0px -30px" });
  $$(".rv").forEach(function (el) { io.observe(el); });
  if (reduced) $$(".rv").forEach(function (el) { el.classList.add("on"); });

  document.addEventListener("error", function (e) {
    var t = e.target;
    if (t && t.tagName === "IMG" && !t.dataset.fbk) { t.dataset.fbk = "1"; t.src = "assets/images/fallback.svg"; }
  }, true);

  var y = $("#year"); if (y) y.textContent = new Date().getFullYear();
})();