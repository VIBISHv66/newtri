// ============ MOBILE NAV ============
// ============ PROGRAMS DROPDOWN ============
const progDd = document.getElementById('programsDropdown');
if (progDd) {
  const toggle = progDd.querySelector('.nav-dropdown-toggle');
  const closeDd = () => {
    progDd.classList.remove('open');
    toggle.setAttribute('aria-expanded', 'false');
  };
  toggle.addEventListener('click', (e) => {
    e.stopPropagation();
    const open = progDd.classList.toggle('open');
    toggle.setAttribute('aria-expanded', open);
  });
  progDd.querySelectorAll('.nav-dropdown-menu a').forEach(a => {
    a.addEventListener('click', () => {
      closeDd();
      a.blur();   // stops :focus-within from keeping the menu open
    });
  });
  document.addEventListener('click', (e) => {
    if (!e.target.closest('#programsDropdown')) closeDd();
  });
  progDd.addEventListener('mouseleave', closeDd);
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeDd();
  });
}
const hb = document.getElementById('hamburgerBtn');
const mp = document.getElementById('mobilePanel');
if (hb && mp) {
  hb.addEventListener('click', () => {
    const open = mp.classList.toggle('open');
    hb.classList.toggle('open', open);
    hb.setAttribute('aria-expanded', open);
  });
  mp.querySelectorAll('a').forEach(a => a.addEventListener('click', () => {
    mp.classList.remove('open');
    hb.classList.remove('open');
    hb.setAttribute('aria-expanded', 'false');
  }));
}

// ============ WHATSAPP MENU ============
const waBtn = document.getElementById('waBtn');
const waMenu = document.getElementById('waMenu');
if (waBtn && waMenu) {
  waBtn.addEventListener('click', () => {
    const open = waMenu.classList.toggle('open');
    waBtn.setAttribute('aria-expanded', open);
  });
  document.addEventListener('click', (e) => {
    if (!e.target.closest('.wa-float')) {
      waMenu.classList.remove('open');
      waBtn.setAttribute('aria-expanded', 'false');
    }
  });
}

// ============ FAQ ACCORDION ============
document.querySelectorAll('.faq-item').forEach(item => {
  const q = item.querySelector('.faq-q');
  const a = item.querySelector('.faq-a');
  if (!q || !a) return;
  q.addEventListener('click', () => {
    const isOpen = item.classList.contains('open');
    document.querySelectorAll('.faq-item').forEach(i => {
      i.classList.remove('open');
      const ans = i.querySelector('.faq-a');
      if (ans) ans.style.maxHeight = null;
    });
    if (!isOpen) { item.classList.add('open'); a.style.maxHeight = a.scrollHeight + 'px'; }
  });
});

// ============================================================
// TRAINER PROFILE & TRAINING PORTFOLIO SYSTEM
// ============================================================
// Everything below is driven by the single `trainers` array.
// To add a new trainer, add a new object to this array.
// To add a training engagement, add an object to that trainer's
// `portfolio.institutions` array.
// ============================================================

// Make sure the "hidden" attribute always works, even if some CSS
// gives these views a display value.
(function injectHiddenRule() {
  const st = document.createElement('style');
  st.textContent = '[hidden]{display:none !important;}';
  document.head.appendChild(st);
})();

// Lightweight styling for the "prior experience" (previous company) notes
// and institution source tags, so they look right even before any CSS file
// is updated with matching rules.
(function injectPriorExperienceStyles() {
  const st = document.createElement('style');
  st.textContent = `
    .prior-experience-note{
      margin-top:10px;
      padding:10px 14px;
      background:#FFF6E9;
      border:1px solid #F0D9A8;
      border-radius:8px;
      font-size:13.5px;
      color:#6B4E1C;
      line-height:1.5;
    }
    .institution-source-tag{
      display:inline-block;
      margin:6px 0 10px;
      padding:3px 10px;
      background:#EAF1FB;
      border:1px solid #C7D9F2;
      border-radius:20px;
      font-size:12px;
      font-weight:600;
      color:#2E5FA3;
    }
    .online-internship-badge{
      display:inline-block;
      margin:8px 0 4px;
      padding:3px 10px;
      background:#EAFBF0;
      border:1px solid #B9E8CB;
      border-radius:20px;
      font-size:11.5px;
      font-weight:600;
      color:#1E7A46;
    }
    .online-internship-note{
      background:#EAFBF0;
      border:1px solid #B9E8CB;
      border-radius:8px;
      padding:10px 14px;
    }
    .online-internship-note h5{
      margin:0 0 4px;
      color:#1E7A46;
    }
  `;
  document.head.appendChild(st);
})();

// Grid layout + link styling for the "Meet Your Trainers" row inside the
// course details modal.
(function injectModalTrainerGridStyles() {
  const st = document.createElement('style');
  st.textContent = `
    .modal-trainer-row{
      display:grid;
      grid-template-columns:repeat(auto-fill, minmax(96px, 1fr));
      gap:16px 10px;
      margin-top:10px;
    }
    .modal-trainer{
      display:flex;
      flex-direction:column;
      align-items:center;
      text-align:center;
      gap:6px;
      text-decoration:none;
      color:inherit;
      cursor:pointer;
      padding:8px 4px;
      border-radius:10px;
      transition:background 0.15s ease, transform 0.15s ease;
    }
    .modal-trainer:hover,
    .modal-trainer:focus-visible{
      background:#F2F6FC;
      transform:translateY(-2px);
      outline:none;
    }
    .modal-trainer span{
      font-size:12.5px;
      line-height:1.3;
      color:inherit;
    }
  `;
  document.head.appendChild(st);
})();

function slugify(str) {
  return String(str).toLowerCase().trim()
    .replace(/&/g, ' and ')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '');
}

function initials(name) {
  return name.split(' ').filter(Boolean).slice(0, 2).map(w => w[0]).join('').toUpperCase();
}

function placeholderImg(label, w = 640, h = 420, bg = '0B1F2A', fg = 'E2963A') {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}">
    <rect width="100%" height="100%" fill="#${bg}"/>
    <text x="50%" y="50%" fill="#${fg}" font-family="Space Grotesk, sans-serif" font-size="${Math.round(h * 0.07)}" font-weight="700" text-anchor="middle" dominant-baseline="middle">${label}</text>
  </svg>`;
  return "data:image/svg+xml;base64," + btoa(unescape(encodeURIComponent(svg)));
}

// Shared builder for the three TNSTC polytechnic UI/UX programmes,
// so the same text is not copy-pasted three times.
function polytechnicUIUX({ slug, collegeName, students, photos, geoPhoto, sessionVideo, feedbackVideo }) {
  return {
    slug,
    collegeName,
    category: "polytechnic",
    programme: "UI/UX Design Training",
    department: "Polytechnic Students",
    topics: ["UI/UX Design", "Figma", "Wireframing", "User Research", "Persona", "Empathy Mapping", "Prototyping"],
    students,
    duration: "10 Weeks",
    dates: "10 Weeks",
    year: 2026,
    overview: `Conducted UI/UX Design training at ${collegeName} as part of the TNSTC project. Provided students with hands-on training using Figma and guided them through practical UI/UX design activities.`,
    sessionsConducted: "Conducted hands-on UI/UX Design sessions for Polytechnic students and guided them through Figma-based design activities, user research exercises, wireframing, UI design and prototype development.",
    practicalActivities: [
      "Figma tool training", "User research activities", "Persona creation", "Empathy mapping",
      "Customer journey mapping", "Wireframe design", "UI design", "Prototype development"
    ],
    studentProjects: ["Figma UI/UX projects", "Wireframe projects", "Interactive prototypes", "Student interface design projects"],
    photos: photos.map((src, i) => ({
      src,
      caption: i === 0 ? `UI/UX Design training at ${collegeName}`
        : i === 1 ? `Students working with Figma at ${collegeName}`
        : "Students participating in UI/UX practical activities"
    })),
    geotaggedPhotos: [{
      src: geoPhoto,
      caption: `TNSTC UI/UX training programme at ${collegeName}`,
      location: "Coimbatore, Tamil Nadu"
    }],
    sessionVideos: sessionVideo ? [{ file: sessionVideo, title: `${collegeName} UI/UX Training Highlights` }] : [],
    feedbackVideos: feedbackVideo ? [{ file: feedbackVideo, title: `${collegeName} Student Feedback` }] : [],
    testimonials: [],
    documents: []
  };
}

// ---------- TRAINER DATA ----------
// NOTE: Your large commented-out trainer list (Vibish, Rashika, BalaMurugan,
// Gayathri, Bhargavi, Gopi Krishnan, Parimala, Charumathi, Sedhuram, Siva Raman,
// Nandhini, Mukilan, Selva Kumar, Karthik Raja) was commented out in your
// original file, so it was not active. If you want to keep it as a backup,
// paste that commented block back in right here, below this line.
const trainers = [];

// Safety net: if the same trainer (same slug) was pasted twice, keep the most
// complete entry instead of the first one.
(function dedupeTrainers() {
  const score = (t) =>
    Object.values(t).reduce((n, v) => n + (Array.isArray(v) ? (v.length ? 1 : 0) : (typeof v === 'string' && v ? 1 : 0)), 0)
    + ((t.portfolio && t.portfolio.institutions) || []).length * 10;
  const best = new Map();
  trainers.forEach((t) => {
    const cur = best.get(t.slug);
    if (!cur || score(t) >= score(cur)) best.set(t.slug, t);
  });
  if (best.size !== trainers.length) {
    console.warn('Duplicate trainer entries found in script.js — using the most complete one for each slug.');
    const keep = [...best.values()];
    trainers.length = 0;
    keep.forEach((t) => trainers.push(t));
  }
})();

// Category labels used by the portfolio filter row
const CATEGORY_LABELS = {
  all: "All",
  engineering: "Engineering",
  polytechnic: "Polytechnic",
  "arts-science": "Arts & Science",
  technical: "Technical Training",
  communication: "Communication",
  aptitude: "Aptitude",
  uiux: "UI/UX",
  webdev: "Web Development",
  other: "Other"
};

function findTrainer(slug) { return trainers.find(t => t.slug === slug); }
function findInstitution(trainer, collegeSlug) {
  return ((trainer.portfolio && trainer.portfolio.institutions) || []).find(i => i.slug === collegeSlug);
}

// ---------- TRAINER CARDS (homepage grid) ----------
const trainerGrid = document.getElementById('trainerGrid');
function renderTrainers() {
  if (!trainerGrid) return;
  // Homepage cards show ONLY photo, name and role.
  trainerGrid.innerHTML = trainers.map(t => `
    <div class="trainer-card">
      <img class="trainer-photo" src="${t.photo}" alt="${t.name}"
           onerror="this.replaceWith(Object.assign(document.createElement('div'),{className:'trainer-photo trainer-photo-fallback',textContent:'${initials(t.name)}'}))">
      <h4>${t.name}</h4>
      <div class="trainer-role">${t.designation}</div>
      <a class="btn btn-outline btn-sm trainer-view-btn" href="#/trainers/${t.slug}">View Profile</a>
    </div>`).join('');
}
renderTrainers();

// ============ COURSES DATA ============
const courses = [
  {
    t: "Communication Skills", lvl: "Intermediate", dur: "Custom",
    tags: ["Spoken English", "Confidence", "Presentation"],
    d: "Build clear, confident spoken and written communication for interviews and college life.",
    who: "Engineering, Polytechnic and Arts & Science students.",
    learn: ["Everyday professional communication", "Confident spoken English", "Presentation and group discussion skills"],
    modules: ["Grammar and vocabulary basics", "Public speaking practice", "Group discussions", "Mock interviews"],
    activity: "Peer-to-peer mock interview and group discussion rounds.",
    project: "A short recorded self-introduction and interview response.",
    mode: "In-person/online mode, at your college campus.",
    pdf: "communication.pdf"
  },
  {
    t: "Aptitude & Logical Reasoning", lvl: "Intermediate", dur: "Custom",
    tags: ["Quantitative", "Reasoning", "Placement Prep"],
    d: "Practical aptitude and reasoning practice for placement and entrance tests.",
    who: "Final year students preparing for placements and competitive exams.",
    learn: ["Quantitative aptitude basics", "Logical reasoning patterns", "Time management for tests"],
    modules: ["Number systems and percentages", "Logical puzzles", "Data interpretation", "Timed practice tests"],
    activity: "Timed group practice tests with instant feedback.",
    project: "A personal aptitude score tracker and improvement plan.",
    mode: "In-person/online mode, at your college campus.",
    pdf: "apti.pdf"
  },
  {
    t: "Web Development Basics", lvl: "Intermediate", dur: "Custom",
    tags: ["HTML", "CSS", "JavaScript"],
    d: "Learn to build and publish a simple, real website from scratch.",
    who: "Students with no prior coding experience.",
    learn: ["HTML structure and CSS styling", "Basic JavaScript interactivity", "Responsive layouts"],
    modules: ["HTML fundamentals", "CSS styling and layout", "JavaScript basics", "Publishing a website"],
    activity: "Building a webpage section by section during class.",
    project: "A personal portfolio webpage.",
    mode: "In-person/online mode, at your college campus.",
    pdf: "web.pdf"
  },
  {
    t: " Data Analysis for Python ", lvl: "Intermediate", dur: "Custom",
    tags: ["Python", "Logic Building", "Problem Solving"],
    d: "Learn programming fundamentals through simple, practical Python exercises.",
    who: "Students with no prior programming background.",
    learn: ["Python syntax and logic", "Loops, functions and data structures", "Solving small real problems"],
    modules: ["Python basics", "Conditionals and loops", "Functions", "Mini logic-building exercises"],
    activity: "Solving logic problems together as a class.",
    project: "A simple Python command-line tool or calculator.",
    mode: "In-person/online mode, at your college campus.",
    pdf: "python.pdf"
  },
  {
    t: "UI/UX Design Basics", lvl: "Intermediate", dur: "Custom",
    tags: ["Figma", "Wireframing", "Design Thinking"],
    d: "Learn how to design simple, usable interfaces people can actually use.",
    who: "Students interested in design, product or web development.",
    learn: ["Design thinking basics", "Wireframing and prototyping", "Designing for real users"],
    modules: ["Design fundamentals", "Wireframing in Figma", "Prototyping", "Basic usability testing"],
    activity: "Designing a screen for a given student scenario.",
    project: "A simple app or website screen design.",
    mode: "In-person/online mode, at your college campus.",
    pdf: "uiux.pdf"
  },
  {
    t: "AI Tools for Students", lvl: "Intermediate", dur: "Custom",
    tags: ["AI Awareness", "Productivity", "Practical Use"],
    d: "Understand and practically use everyday AI tools for study and projects.",
    who: "All students, no technical background required.",
    learn: ["What AI tools can and can't do", "Using AI tools responsibly", "Applying AI tools to college work"],
    modules: ["AI tools overview", "Practical use cases", "Hands-on practice session"],
    activity: "Using an AI tool live to complete a small task.",
    project: "A short project or assignment completed using AI tools.",
    mode: "In-person/online mode, at your college campus.",
    pdf: "aitools.pdf"
  },
  {
    t: "Interview Skills", lvl: "Intermediate", dur: "Custom",
    tags: ["Mock Interviews", "HR Round", "Technical Round"],
    d: "Practice real interview rounds so the first live interview isn't the first practice one.",
    who: "Pre-final and final year Engineering,Polytechnic, Arts & Science and Engineering students.",
    learn: ["How HR and technical rounds differ", "Answering common interview questions", "Handling nervousness and follow-up questions"],
    modules: ["Common HR questions", "Technical round basics", "Mock interview practice", "Feedback and improvement"],
    activity: "One-on-one mock interview with a trainer, recorded for review.",
    project: "A personal interview answer bank for common questions.",
    mode: "In-person/online mode, at your college campus.",
    pdf: "interview.pdf"
  },
  {
    t: "Java Programming Basics", lvl: "Intermediate", dur: "Custom",
    tags: ["Java", "OOP Concepts", "Problem Solving"],
    d: "Learn core Java and object-oriented programming through simple, hands-on exercises.",
    who: "Engineering,Arts & Science  and Polytechnic students with no prior Java experience.",
    learn: ["Java syntax and program structure", "Object-oriented programming basics", "Solving small problems with Java"],
    modules: ["Java basics and data types", "Conditionals and loops", "Classes and objects", "Mini logic-building exercises"],
    activity: "Writing and running small Java programs together as a class.",
    project: "A simple Java console application, such as a basic calculator.",
    mode: "In-person/online mode, at your college campus.",
    pdf: "java.pdf"
  },
  {
    t: "SQL & Database Basics", lvl: "Intermediate", dur: "Custom",
    tags: ["SQL", "Databases", "MySQL"],
    d: "Learn to store, query and manage data using SQL — a skill almost every tech role expects.",
    who: "Engineering, Polytechnic and Arts & Science students with no prior database experience.",
    learn: ["Database and table basics", "Writing SQL queries", "Filtering, sorting and joining data"],
    modules: ["Database fundamentals", "SELECT, WHERE and ORDER BY", "Joins and relationships", "Hands-on query practice"],
    activity: "Querying a sample student database together during class.",
    project: "A small database with working queries for a simple use case.",
    mode: "In-person/online mode, at your college campus.",
    pdf: "sql.pdf"
  },
  {
    t: "C Programming Basics", lvl: "Intermediate", dur: "Custom",
    tags: ["C Language", "Logic Building", "Problem Solving"],
    d: "Build strong programming fundamentals with C — the base language most engineering syllabi start with.",
    who: "Engineering, Polytechnic and Arts & Science students with no prior experience.",
    learn: ["C syntax and program structure", "Loops, functions and arrays", "Solving problems step by step in C"],
    modules: ["C basics and variables", "Conditionals and loops", "Functions and arrays", "Mini logic-building exercises"],
    activity: "Solving logic problems together and tracing program output.",
    project: "A simple C program, such as a number pattern or basic calculator.",
    mode: "In-person/online mode, at your college campus.",
    pdf: "c.pdf"
  },
  {
    t: "Computer Fundamentals & MS Office", lvl: "Intermediate", dur: "Custom",
    tags: ["MS Office", "Computer Basics", "Digital Literacy"],
    d: "Everyday computer and office skills for students who haven't used them much before.",
    who: "First year students of any stream — Engineering,Polytechnic, Arts & Science or Engineering.",
    learn: ["Computer basics and file handling", "Word, Excel and PowerPoint essentials", "Everyday digital literacy"],
    modules: ["Computer basics", "MS Word essentials", "MS Excel essentials", "MS PowerPoint essentials"],
    activity: "Building a sample document, spreadsheet and presentation in class.",
    project: "A completed set of a resume (Word), a marks tracker (Excel) and a short presentation.",
    mode: "In-person/online mode, at your college campus.",
    pdf: "ms.pdf"
  },
  {
    t: "AutoCAD",
    lvl: "Intermediate",
    dur: "Custom",
    tags: ["AutoCAD", "2D Drafting", "3D Modelling"],
    d: "Learn advanced 2D drafting, annotation, plotting and basic 3D modelling through practical drawing exercises.",
    who: "Engineering and Polytechnic students who know basic AutoCAD drawing and editing commands.",
    learn: ["Drawing organisation with layers, blocks and references", "Dimensioning, annotation and scaled plotting", "Basic 3D modelling and 2D views from 3D"],
    modules: ["Advanced 2D drafting", "Annotation and dimensioning", "Layouts and plotting", "3D modelling and capstone drawing set"],
    activity: "Drafting and plotting drawings step by step together as a class.",
    project: "A complete drawing set for a chosen building plan or machine part, plotted to PDF.",
    mode: "In-person/online mode, at your college campus.",
    pdf: "autocad.pdf"
  },
  {
    t: "Power BI for Beginners", lvl: "Intermediate", dur: "Custom",
    tags: ["Power BI", "Data Visualization", "Dashboards"],
    d: "Turn spreadsheet data into clear, visual dashboards using Power BI.",
    who: "Students of any stream who want practical data visualization skills.",
    learn: ["Importing and shaping data in Power BI", "Building charts and dashboards", "Telling a story with data"],
    modules: ["Power BI interface basics", "Connecting and cleaning data", "Charts and visuals", "Building a simple dashboard"],
    activity: "Building a live dashboard from a sample dataset in class.",
    project: "A one-page Power BI dashboard on a topic of the student's choice.",
    mode: "In-person/online mode, at your college campus.",
    pdf: "powerbi.pdf"
  },
  {
    t: "Machine Learning Basics", lvl: "Intermediate", dur: "Custom",
    tags: ["Machine Learning", "Python", "AI Concepts"],
    d: "Understand how machine learning actually works, and build one simple model yourself.",
    who: "Engineering and Polytechnic students who have completed Python or Data Science basics.",
    learn: ["What machine learning is (and isn't)", "The basic model training process", "Building one simple prediction model"],
    modules: ["Machine learning concepts overview", "Data preparation basics", "Training a simple model", "Checking how well it works"],
    activity: "Training a basic prediction model together step by step.",
    project: "A simple, working machine learning model on a beginner-friendly dataset.",
    mode: "In-person/online mode, at your college campus.",
    pdf: "ml.pdf"
  },
  {
    t: "Deep Learning Basics", lvl: "Intermediate", dur: "Custom",
    tags: ["Deep Learning", "Neural Networks", "Python"],
    d: "Understand how neural networks work, and build a simple one from scratch.",
    who: "Engineering and Polytechnic students who have completed Machine Learning Basics.",
    learn: ["What a neural network actually does", "The basic training process", "Building one simple neural network"],
    modules: ["Neural network concepts overview", "Layers, weights and activation basics", "Training a simple network", "Checking model accuracy"],
    activity: "Building and training a basic neural network together step by step.",
    project: "A simple, working neural network on a beginner-friendly dataset, such as digit or image recognition.",
    mode: "In-person/online mode, at your college campus.",
    pdf: "dpl.pdf"
  },
  {
    t: "Generative AI Basics", lvl: "Intermediate", dur: "Custom",
    tags: ["Generative AI", "Prompt Engineering", "AI Tools"],
    d: "Understand how generative AI tools actually work, and use them effectively and responsibly.",
    who: "All students, no technical background required.",
    learn: ["How generative AI models create text, images and code", "Writing effective prompts", "Using generative AI responsibly in coursework"],
    modules: ["Generative AI overview", "Prompt engineering basics", "Text and image generation tools", "Hands-on practice session"],
    activity: "Writing and refining prompts live to complete a small task.",
    project: "A short project completed using a generative AI tool, with the student's own prompts documented.",
    mode: "In-person/online mode, at your college campus.",
    pdf: "genai.pdf"
  }
];

// ============ COURSE CARD LOOK (image + category + duration) ============
// Edit category, art style and duration for each course here.
// art options: ai, data, db, code, design, people, career, cad, office
const COURSE_META = {
  "Communication Skills":              { cat: "Career Skills",        art: "people", dur: "30 hours", accent: "#F0A84A" },
  "Aptitude & Logical Reasoning":      { cat: "Career Skills",        art: "career", dur: "30 hours", accent: "#F0A84A" },
  "Web Development Basics":            { cat: "Software Development", art: "code",   dur: "30 hours", accent: "#22C7F0" },
  "Data Analysis for Python":          { cat: "AI & Data",            art: "data",   dur: "30 hours", accent: "#8B7BE8" },
  "UI/UX Design Basics":               { cat: "Design",               art: "design", dur: "35 hours", accent: "#F06FA8" },
  "AI Tools for Students":             { cat: "AI & Data",            art: "ai",     dur: "45 hours",  accent: "#8B7BE8" },
  "Interview Skills":                  { cat: "Career Skills",        art: "people", dur: "30 hours", accent: "#F0A84A" },
  "Java Programming Basics":           { cat: "Software Development", art: "code",   dur: "30 hours", accent: "#22C7F0" },
  "SQL & Database Basics":             { cat: "Software Development", art: "db",     dur: "41 hours", accent: "#22C7F0" },
  "C Programming Basics":              { cat: "Software Development", art: "code",   dur: "30 hours", accent: "#22C7F0" },
  "Computer Fundamentals & MS Office": { cat: "Digital Skills",       art: "office", dur: "30 hours", accent: "#3DD6A0" },
  "AutoCAD":                           { cat: "Engineering",          art: "cad",    dur: "40 hours", accent: "#3DD6A0" },
  "Power BI for Beginners":            { cat: "AI & Data",            art: "data",   dur: "45 hours", accent: "#8B7BE8" },
  "Machine Learning Basics":           { cat: "AI & Data",            art: "ai",     dur: "30 hours", accent: "#8B7BE8" },
  "Deep Learning Basics":              { cat: "AI & Data",            art: "ai",     dur: "30 hours", accent: "#8B7BE8" },
  "Generative AI Basics":              { cat: "AI & Data",            art: "ai",     dur: "50 hours",  accent: "#8B7BE8" }
};

function getCourseMeta(c) {
  const m = COURSE_META[String(c.t).trim()] || {};
  return {
    cat: m.cat || "Training",
    art: m.art || "code",
    dur: m.dur || (c.dur && c.dur !== "Custom" ? c.dur : "Flexible"),
    accent: m.accent || "#22C7F0"
  };
}

// Dark illustrated banner (inline SVG, no image files needed).
// To use your own picture for a course, add  img: "yourfile.png"  to that course.
function courseArt(kind, a) {
  const stroke = `fill="none" stroke="${a}" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"`;
  const soft = `fill="${a}" fill-opacity=".18" stroke="${a}" stroke-opacity=".8" stroke-width="2"`;
  const art = {
    ai: `<ellipse cx="200" cy="112" rx="130" ry="60" ${stroke} stroke-dasharray="6 6" opacity=".5"/>
         <rect x="160" y="72" width="80" height="80" rx="18" ${soft}/>
         <circle cx="200" cy="112" r="20" fill="${a}"/>
         <path d="M180 60v12M200 60v12M220 60v12M180 152v12M200 152v12M220 152v12M148 92h12M148 112h12M148 132h12M240 92h12M240 112h12M240 132h12" ${stroke}/>
         <circle cx="80" cy="60" r="9" ${soft}/><circle cx="330" cy="70" r="9" ${soft}/><circle cx="90" cy="165" r="9" ${soft}/><circle cx="320" cy="160" r="9" ${soft}/>`,
    data: `<rect x="70" y="40" width="190" height="140" rx="14" ${soft}/>
           <rect x="90" y="120" width="22" height="42" rx="3" fill="${a}" fill-opacity=".55"/>
           <rect x="124" y="98" width="22" height="64" rx="3" fill="${a}" fill-opacity=".55"/>
           <rect x="158" y="112" width="22" height="50" rx="3" fill="${a}" fill-opacity=".55"/>
           <rect x="192" y="76" width="22" height="86" rx="3" fill="${a}" fill-opacity=".55"/>
           <rect x="226" y="62" width="22" height="100" rx="3" fill="${a}" fill-opacity=".55"/>
           <path d="M101 112l34-24 34 14 34-34 34-14" ${stroke}/>
           <circle cx="320" cy="85" r="42" ${soft}/><circle cx="320" cy="85" r="15" fill="#0A1426"/>
           <rect x="285" y="150" width="34" height="9" rx="4" fill="${a}" fill-opacity=".6"/><rect x="326" y="150" width="50" height="9" rx="4" fill="${a}"/>`,
    db: `<ellipse cx="105" cy="70" rx="48" ry="16" ${soft}/>
         <path d="M57 70v70c0 9 22 16 48 16s48-7 48-16V70" ${soft}/>
         <path d="M57 105c0 9 22 16 48 16s48-7 48-16" ${stroke}/>
         <path d="M170 95h60" ${stroke}/><path d="M222 87l10 8-10 8" ${stroke}/>
         <path d="M232 130h-60" ${stroke} stroke-dasharray="5 5"/><path d="M180 122l-10 8 10 8" ${stroke}/>
         <rect x="245" y="50" width="120" height="115" rx="12" ${soft}/>
         <rect x="260" y="68" width="60" height="7" rx="3" fill="${a}"/><rect x="260" y="88" width="90" height="7" rx="3" fill="${a}" fill-opacity=".6"/>
         <rect x="260" y="108" width="75" height="7" rx="3" fill="${a}" fill-opacity=".6"/><rect x="260" y="128" width="50" height="7" rx="3" fill="${a}"/>`,
    code: `<rect x="80" y="38" width="240" height="140" rx="14" ${soft}/>
           <path d="M80 66h240" ${stroke} opacity=".6"/>
           <circle cx="98" cy="52" r="4" fill="${a}"/><circle cx="114" cy="52" r="4" fill="${a}" fill-opacity=".6"/><circle cx="130" cy="52" r="4" fill="${a}" fill-opacity=".3"/>
           <path d="M150 104l-24 20 24 20" ${stroke}/><path d="M250 104l24 20-24 20" ${stroke}/><path d="M218 96l-36 56" ${stroke}/>`,
    design: `<rect x="110" y="30" width="110" height="160" rx="16" ${soft}/>
             <rect x="124" y="46" width="82" height="50" rx="8" fill="${a}" fill-opacity=".35"/>
             <rect x="124" y="108" width="50" height="8" rx="4" fill="${a}"/><rect x="124" y="126" width="82" height="8" rx="4" fill="${a}" fill-opacity=".5"/>
             <rect x="124" y="156" width="82" height="22" rx="11" fill="${a}"/>
             <rect x="250" y="50" width="100" height="70" rx="10" ${stroke} stroke-dasharray="6 6"/>
             <circle cx="285" cy="150" r="24" ${soft}/><path d="M318 140l30 30" ${stroke}/>`,
    people: `<path d="M70 50h150a14 14 0 0 1 14 14v52a14 14 0 0 1-14 14h-80l-30 24v-24H70a14 14 0 0 1-14-14V64a14 14 0 0 1 14-14z" ${soft}/>
             <rect x="82" y="72" width="100" height="8" rx="4" fill="${a}"/><rect x="82" y="92" width="70" height="8" rx="4" fill="${a}" fill-opacity=".6"/>
             <path d="M250 96h90a14 14 0 0 1 14 14v40a14 14 0 0 1-14 14h-10v22l-28-22h-52a14 14 0 0 1-14-14v-40a14 14 0 0 1 14-14z" ${soft}/>
             <circle cx="270" cy="130" r="5" fill="${a}"/><circle cx="292" cy="130" r="5" fill="${a}"/><circle cx="314" cy="130" r="5" fill="${a}"/>`,
    career: `<circle cx="200" cy="108" r="76" ${soft}/><circle cx="200" cy="108" r="50" ${stroke} opacity=".7"/><circle cx="200" cy="108" r="24" fill="${a}" fill-opacity=".55"/>
             <circle cx="200" cy="108" r="7" fill="${a}"/><path d="M200 108l62-52" ${stroke}/><path d="M250 52l16 2-2 16" ${stroke}/>`,
    cad: `<path d="M200 40l78 40v80l-78 40-78-40V80z" ${soft}/>
          <path d="M122 80l78 40 78-40M200 120v80" ${stroke}/>
          <path d="M60 170h50M60 186h30" ${stroke} opacity=".6"/><path d="M300 50h50M320 66h30" ${stroke} opacity=".6"/>`,
    office: `<rect x="95" y="36" width="120" height="150" rx="12" ${soft}/>
             <rect x="112" y="58" width="60" height="8" rx="4" fill="${a}"/><rect x="112" y="78" width="86" height="7" rx="3" fill="${a}" fill-opacity=".5"/>
             <rect x="112" y="96" width="86" height="7" rx="3" fill="${a}" fill-opacity=".5"/><rect x="112" y="114" width="70" height="7" rx="3" fill="${a}" fill-opacity=".5"/>
             <rect x="235" y="70" width="110" height="90" rx="10" ${soft}/>
             <path d="M235 100h110M235 130h110M272 70v90M309 70v90" ${stroke} opacity=".6"/>`
  };
  return `<svg viewBox="0 0 400 220" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <defs>
      <linearGradient id="bg-${kind}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#0B1426"/><stop offset="1" stop-color="#101C38"/></linearGradient>
      <radialGradient id="gl-${kind}" cx=".5" cy=".5" r=".6"><stop offset="0" stop-color="${a}" stop-opacity=".28"/><stop offset="1" stop-color="${a}" stop-opacity="0"/></radialGradient>
      <pattern id="gr-${kind}" width="28" height="28" patternUnits="userSpaceOnUse"><path d="M28 0H0V28" fill="none" stroke="#fff" stroke-opacity=".04"/></pattern>
    </defs>
    <rect width="400" height="220" fill="url(#bg-${kind})"/>
    <rect width="400" height="220" fill="url(#gr-${kind})"/>
    <rect width="400" height="220" fill="url(#gl-${kind})"/>
    ${art[kind] || art.code}
  </svg>`;
}

function courseMedia(c, m) {
  return c.img
    ? `<img src="${c.img}" alt="${c.t}" loading="lazy">`
    : courseArt(m.art, m.accent);
}

const courseGrid = document.getElementById('courseGrid');
if (courseGrid) {
  courseGrid.innerHTML = courses.map((c, i) => {
    const m = getCourseMeta(c);
    return `
    <button class="course-card" data-index="${i}" style="--accent:${m.accent}">
      <div class="course-media">
        ${courseMedia(c, m)}
        <span class="course-level">${c.lvl}</span>
      </div>
      <div class="course-body">
        <div class="course-cat"><i></i>${m.cat}</div>
        <h4>${c.t.trim()}</h4>
        <div class="course-meta">
          <span>
            <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></svg>
            ${m.dur}
          </span>
        </div>
        <div class="course-link">Explore course <span>→</span></div>
      </div>
    </button>`;
  }).join('');
}

// ============ COURSE MODAL ============
const modalOverlay = document.getElementById('courseModal');
const modalBox = document.getElementById('modalBox');

function openCourseModal(course) {
  if (!modalOverlay || !modalBox) return;
  const m = getCourseMeta(course);
  modalBox.className = 'modal-box dark';
  modalBox.style.setProperty('--accent', m.accent);
  modalBox.innerHTML = `
    <button class="modal-close" id="modalCloseBtn" aria-label="Close">&times;</button>

    <div class="modal-banner">
      ${courseMedia(course, m)}
      <span class="modal-level">${course.lvl}</span>
    </div>

    <div class="modal-content">
      <div class="course-cat"><i></i>${m.cat}</div>
      <h3>${course.t.trim()}</h3>
      <div class="modal-pills">
        <span>🕒 ${m.dur}</span>
        <span>🎓 Online/Offline</span>
      </div>
      <p class="modal-desc">${course.d}</p>

      <div class="modal-section">
        <h5>Who Can Join</h5>
        <p class="modal-plain">${course.who}</p>
      </div>

      <div class="modal-section">
        <h5>What Students Learn</h5>
        <ul>${course.learn.map(x => `<li>${x}</li>`).join('')}</ul>
      </div>

      <div class="modal-section">
        <h5>Modules</h5>
        <ul>${course.modules.map(x => `<li>${x}</li>`).join('')}</ul>
      </div>

      <div class="modal-meta">
        <div><b>Practical Activity</b><span>${course.activity}</span></div>
        <div><b>Mini Project</b><span>${course.project}</span></div>
        <div><b>Duration</b><span>${m.dur}</span></div>
        <div><b>Training Mode</b><span>${course.mode}</span></div>
      </div>

      ${course.pdf ? `
      <div class="modal-section">
        <a href="${course.pdf}" target="_blank" rel="noopener" class="modal-pdf-btn">📄 View Course Agenda PDF →</a>
      </div>` : ''}

     
    </div>
  `;
  modalOverlay.classList.add('open');
  document.body.style.overflow = 'hidden';
  document.getElementById('modalCloseBtn').addEventListener('click', closeCourseModal);
  modalBox.querySelectorAll('.modal-trainer').forEach(a => {
    a.addEventListener('click', () => { closeCourseModal(); });
  });
}

function closeCourseModal() {
  if (!modalOverlay) return;
  modalOverlay.classList.remove('open');
  document.body.style.overflow = '';
}

if (courseGrid) {
  courseGrid.addEventListener('click', (e) => {
    const card = e.target.closest('.course-card');
    if (!card) return;
    openCourseModal(courses[Number(card.dataset.index)]);
  });
}
if (modalOverlay) {
  modalOverlay.addEventListener('click', (e) => {
    if (e.target === modalOverlay) closeCourseModal();
  });
}
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') closeCourseModal();
});

// ============ INTERNSHIP PROGRAMS ============
// Edit, add or remove items here. Colour = accent of the badge.
const internships = [
  { badge: "MERN",  t: "MERN Stack Internship",          stack: ["MongoDB", "Express", "React", "Node.js"],        dur: "1 Month",  proj: "2 Projects", color: "#22C7F0" },
  { badge: "MEAN",  t: "MEAN Stack Internship",          stack: ["MongoDB", "Express", "Angular", "Node.js"],      dur: "1 Month",  proj: "2 Projects", color: "#F06FA8" },
  { badge: "JAVA",  t: "Java Full Stack Internship",     stack: ["Java", "Spring Boot", "MySQL", "React"],         dur: "2 Months", proj: "2 Projects", color: "#F0A84A" },
  { badge: "PY",    t: "Python Full Stack Internship",   stack: ["Python", "Flask / Django", "SQL", "JavaScript"], dur: "2 Months", proj: "2 Projects", color: "#3DD6A0" },
  { badge: "DS",    t: "Data Science Internship",        stack: ["Python", "Pandas", "NumPy", "Visualization"],    dur: "1 Month",  proj: "1 Project",  color: "#8B7BE8" },
  { badge: "ML",    t: "Machine Learning & AI Internship", stack: ["Python", "Scikit-learn", "Models", "Deployment"], dur: "2 Months", proj: "2 Projects", color: "#8B7BE8" },
  { badge: "GenAI", t: "Generative AI Internship",       stack: ["Prompting", "LLM Tools", "NLP", "AI Apps"],      dur: "1 Month",  proj: "1 Project",  color: "#F06FA8" },
  { badge: "UI/UX", t: "UI/UX Design Internship",        stack: ["Figma", "Wireframes", "Prototype", "Research"],  dur: "1 Month",  proj: "2 Designs",  color: "#F0A84A" },
  { badge: "DevOps",t: "Cloud & DevOps Internship",      stack: ["Git", "CI/CD", "Docker", "Cloud"],               dur: "1 Month",  proj: "1 Project",  color: "#22C7F0" },
  { badge: "BI",    t: "Power BI & Data Analytics Internship", stack: ["Power BI", "Excel", "SQL", "Dashboards"],  dur: "1 Month",  proj: "1 Dashboard", color: "#3DD6A0" }
];

const internGrid = document.getElementById('internGrid');
if (internGrid) {
  internGrid.innerHTML = internships.map((x, i) => `
    <article class="intern-card" style="--c:${x.color}">
      <div class="intern-top">
        <div class="intern-badge">${x.badge}</div>
        <span class="intern-tag">Internship</span>
      </div>
      <h4>${x.t}</h4>
      <div class="intern-stack">${x.stack.map(s => `<span>${s}</span>`).join('')}</div>
      <ul class="intern-info">
        <li><i>🕒</i>${x.dur}</li>
        <li><i>🛠️</i>${x.proj}</li>
        <li><i>🎓</i>Certificate provided</li>
        <li><i>💻</i>Online / Offline</li>
      </ul>
      <button type="button" class="intern-btn" data-index="${i}">Enquire Now <span>→</span></button>
    </article>`).join('');

  // Enquire Now: fills the contact form and scrolls to it
  internGrid.addEventListener('click', (e) => {
    const btn = e.target.closest('.intern-btn');
    if (!btn) return;
    const item = internships[Number(btn.dataset.index)];
    const field = document.getElementById('f-course');
    if (field) field.value = item.t;
    window.location.hash = '#contact';
  });
}

// ============================================================
// LIGHTBOX (shared by every photo gallery on the site)
// ============================================================
(function buildLightbox() {
  const oldOverlay = document.getElementById('lightboxOverlay');
  if (oldOverlay) oldOverlay.remove();   // remove the old HTML version (avoids duplicate ids)

  const st = document.createElement('style');
  st.textContent = `
    #nwLightbox{position:fixed;inset:0;z-index:99999;display:none;align-items:center;justify-content:center;
      background:rgba(6,14,20,.92);padding:24px;}
    #nwLightbox.open{display:flex;}
    #nwLightbox .nw-fig{margin:0;max-width:min(92vw,1100px);max-height:88vh;display:flex;flex-direction:column;align-items:center;gap:12px;}
    #nwLightbox img{max-width:100%;max-height:78vh;width:auto;height:auto;object-fit:contain;border-radius:10px;background:#0B1F2A;}
    #nwLightbox .nw-cap{color:#fff;font-size:14px;text-align:center;font-family:Inter,system-ui,sans-serif;}
    #nwLightbox .nw-count{color:#E2963A;font-size:12px;margin-left:8px;}
    #nwLightbox button{position:absolute;background:rgba(255,255,255,.14);color:#fff;border:0;cursor:pointer;
      width:46px;height:46px;border-radius:50%;font-size:28px;line-height:1;display:flex;align-items:center;justify-content:center;}
    #nwLightbox button:hover{background:rgba(255,255,255,.28);}
    #nwLightbox .nw-close{top:18px;right:18px;}
    #nwLightbox .nw-prev{left:18px;top:50%;transform:translateY(-50%);}
    #nwLightbox .nw-next{right:18px;top:50%;transform:translateY(-50%);}
    @media (max-width:600px){#nwLightbox .nw-prev{left:6px}#nwLightbox .nw-next{right:6px}#nwLightbox button{width:40px;height:40px}}
  `;
  document.head.appendChild(st);

  const el = document.createElement('div');
  el.id = 'nwLightbox';
  el.setAttribute('role', 'dialog');
  el.setAttribute('aria-modal', 'true');
  el.innerHTML = `
    <button class="nw-close" aria-label="Close">&times;</button>
    <button class="nw-prev" aria-label="Previous photo">&#8249;</button>
    <figure class="nw-fig">
      <img alt="">
      <figcaption class="nw-cap"></figcaption>
    </figure>
    <button class="nw-next" aria-label="Next photo">&#8250;</button>`;
  document.body.appendChild(el);

  const img = el.querySelector('img');
  const cap = el.querySelector('.nw-cap');
  const prev = el.querySelector('.nw-prev');
  const next = el.querySelector('.nw-next');
  const state = { photos: [], index: 0 };

  function update() {
    const p = state.photos[state.index];
    if (!p) return;
    img.src = p.src;
    img.alt = p.caption || '';
    const text = [p.caption, p.location ? `📍 ${p.location}` : ''].filter(Boolean).join(' · ');
    cap.innerHTML = '';
    cap.append(document.createTextNode(text));
    if (state.photos.length > 1) {
      const c = document.createElement('span');
      c.className = 'nw-count';
      c.textContent = `${state.index + 1} / ${state.photos.length}`;
      cap.appendChild(c);
    }
    const multi = state.photos.length > 1;
    prev.style.display = next.style.display = multi ? 'flex' : 'none';
  }
  function go(step) {
    if (!state.photos.length) return;
    state.index = (state.index + step + state.photos.length) % state.photos.length;
    update();
  }
  function close() {
    el.classList.remove('open');
    document.body.style.overflow = '';
    img.removeAttribute('src');
  }

  window.openLightbox = function (photos, index) {
    state.photos = photos || [];
    state.index = index || 0;
    if (!state.photos.length) return;
    update();
    el.classList.add('open');
    document.body.style.overflow = 'hidden';
  };

  el.querySelector('.nw-close').addEventListener('click', close);
  prev.addEventListener('click', (e) => { e.stopPropagation(); go(-1); });
  next.addEventListener('click', (e) => { e.stopPropagation(); go(1); });
  el.addEventListener('click', (e) => { if (e.target === el || e.target.classList.contains('nw-fig')) close(); });
  document.addEventListener('keydown', (e) => {
    if (!el.classList.contains('open')) return;
    if (e.key === 'Escape') close();
    if (e.key === 'ArrowLeft') go(-1);
    if (e.key === 'ArrowRight') go(1);
  });

  // swipe on phones
  let sx = null;
  el.addEventListener('touchstart', (e) => { sx = e.touches[0].clientX; }, { passive: true });
  el.addEventListener('touchend', (e) => {
    if (sx === null) return;
    const dx = e.changedTouches[0].clientX - sx;
    if (Math.abs(dx) > 50) go(dx < 0 ? 1 : -1);
    sx = null;
  });

  // if a file is missing, show a clear message instead of a blank box
  img.addEventListener('error', () => {
    cap.textContent = 'Image could not be loaded: ' + (img.getAttribute('src') || '');
  });
})();

function galleryHTML(photos, galleryId) {
  if (!photos || !photos.length) {
    return `<div class="empty-note">No photos added for this yet.</div>`;
  }
  return `<div class="gallery-grid" data-gallery="${galleryId}">
    ${photos.map((p, i) => `
      <button class="gallery-thumb" data-index="${i}" aria-label="Open photo">
        <img src="${p.src}" alt="${p.caption || ''}" loading="lazy">
        ${p.location ? `<span class="geo-badge">📍 ${p.location}</span>` : ''}
      </button>`).join('')}
  </div>`;
}
function wireGalleries(root) {
  root.querySelectorAll('[data-gallery]').forEach(grid => {
    const galleryId = grid.dataset.gallery;
    const photos = (root._galleryData && root._galleryData[galleryId]) || [];
    grid.querySelectorAll('.gallery-thumb').forEach(btn => {
      btn.addEventListener('click', () => openLightbox(photos, Number(btn.dataset.index)));
    });
  });
}

// ============================================================
// VIDEO EMBEDS (click-to-load)
// ============================================================
function videoGridHTML(videos, kind) {
  if (!videos || !videos.length) {
    return `<div class="empty-note">No ${kind} added yet.</div>`;
  }
  return `<div class="video-grid">
    ${videos.map((v) => {
      if (v.file) {
        return `<div class="video-card" data-video-file="${v.file}" data-video-title="${(v.title || '').replace(/"/g, '&quot;')}">
          <video src="${v.file}" preload="metadata" muted playsinline></video>
          <button class="video-play" aria-label="Play video">▶</button>
          <span class="video-title">${v.title || ''}</span>
        </div>`;
      }
      if (v.id) {
        const thumb = `https://img.youtube.com/vi/${v.id}/hqdefault.jpg`;
        return `<div class="video-card" data-video-id="${v.id}" data-video-title="${(v.title || '').replace(/"/g, '&quot;')}">
          <img src="${thumb}" alt="${v.title || ''}" loading="lazy">
          <button class="video-play" aria-label="Play video">▶</button>
          <span class="video-title">${v.title || ''}</span>
        </div>`;
      }
      return `<div class="video-card video-placeholder">
        <div class="video-placeholder-inner">🎬<span>${v.title || 'Video coming soon'}</span></div>
      </div>`;
    }).join('')}
  </div>`;
}
function wireVideos(root) {
  root.querySelectorAll('.video-card[data-video-id]').forEach(card => {
    card.addEventListener('click', function handler() {
      const id = card.dataset.videoId;
      const title = card.dataset.videoTitle || '';
      card.innerHTML = `<iframe width="100%" height="100%"
        src="https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0"
        title="${title}" frameborder="0"
        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
        allowfullscreen loading="lazy"></iframe>`;
      card.classList.add('playing');
      card.removeEventListener('click', handler);
    });
  });
  root.querySelectorAll('.video-card[data-video-file]').forEach(card => {
    card.addEventListener('click', function handler() {
      const file = card.dataset.videoFile;
      const title = card.dataset.videoTitle || '';
      card.innerHTML = `<video width="100%" height="100%" controls autoplay playsinline title="${title}">
        <source src="${file}" type="video/mp4">
        Your browser doesn't support embedded video.
      </video>`;
      card.classList.add('playing');
      card.removeEventListener('click', handler);
    });
  });
}

// ============================================================
// SEO helpers
// ============================================================
function setMeta(title, description) {
  document.title = title;
  const tag = document.querySelector('meta[name="description"]');
  if (tag && description) tag.setAttribute('content', description);
}

// ============================================================
// ROUTER
// ============================================================
const homeView = document.getElementById('homeView');

// Finds (or creates) a view container and guarantees it is NOT nested
// inside #homeView — a nested view would be hidden together with home,
// which is the classic cause of a blank profile page.
function ensureView(id) {
  let el = document.getElementById(id);
  if (!el) {
    el = document.createElement('div');
    el.id = id;
    el.hidden = true;
    if (homeView && homeView.parentNode) homeView.insertAdjacentElement('afterend', el);
    else (document.querySelector('main') || document.body).appendChild(el);
  } else if (homeView && homeView.contains(el)) {
    homeView.insertAdjacentElement('afterend', el);
  }
  return el;
}

const trainerProfileView = ensureView('trainerProfileView');
const trainerPortfolioView = ensureView('trainerPortfolioView');
const institutionDetailView = ensureView('institutionDetailView');
const allViews = [trainerProfileView, trainerPortfolioView, institutionDetailView];

function showView(view) {
  if (homeView) homeView.hidden = true;
  allViews.forEach(v => { v.hidden = (v !== view); });
  view.hidden = false;
  window.scrollTo(0, 0);
}
function showHome(scrollToId) {
  allViews.forEach(v => { v.hidden = true; });
  if (homeView) homeView.hidden = false;
  setMeta(
    "Newtri Technologies | Industrial Training & Technology Courses|It Solutions|",
    "Newtri Technologies provides Industrial Training & IT solutions, custom software development, website development and industry-oriented professional training courses for students, businesses and institutions."
  );
  if (scrollToId) {
    const el = document.getElementById(scrollToId);
    if (el) el.scrollIntoView();
  } else {
    window.scrollTo(0, 0);
  }
}

function breadcrumbHTML(items) {
  return `<nav class="breadcrumb" aria-label="Breadcrumb">
    ${items.map((it, i) => i < items.length - 1
      ? `<a href="${it.href}">${it.label}</a><span class="crumb-sep">/</span>`
      : `<span class="crumb-current">${it.label}</span>`
    ).join('')}
  </nav>`;
}

function route() {
  try {
    const hash = window.location.hash;
    const m = hash.match(/^#\/trainers\/([^\/]+)(?:\/portfolio(?:\/([^\/]+))?)?\/?$/);

    if (!m) {
      const plainId = hash.startsWith('#') ? hash.slice(1) : '';
      showHome(plainId || null);
      return;
    }

    const trainerSlug = m[1];
    const collegeSlug = m[2];
    const trainer = findTrainer(trainerSlug);
    if (!trainer) { showHome(null); return; }

    const isPortfolio = hash.includes('/portfolio');

    if (isPortfolio && collegeSlug) {
      const institution = findInstitution(trainer, collegeSlug);
      if (!institution) { window.location.hash = `#/trainers/${trainer.slug}/portfolio`; return; }
      renderInstitutionDetail(trainer, institution);
      showView(institutionDetailView);
    } else if (isPortfolio) {
      renderTrainerPortfolio(trainer);
      showView(trainerPortfolioView);
    } else {
      renderTrainerProfile(trainer);
      showView(trainerProfileView);
    }
  } catch (err) {
    // Never leave the visitor on a blank page — show what went wrong.
    console.error('Route error:', err);
    if (homeView) homeView.hidden = true;
    allViews.forEach(v => { v.hidden = true; });
    trainerProfileView.hidden = false;
    trainerProfileView.innerHTML = `
      <div class="container view-container" style="padding:80px 20px;">
        <h2>Something went wrong loading this page</h2>
        <p style="margin:12px 0;color:#b00020;">${String(err && err.message ? err.message : err)}</p>
        <a class="btn btn-primary" href="#home">← Back to Home</a>
      </div>`;
  }
}

// ============ SKILL ICON TILES ============
// Icons load from the free Devicon library. If an icon is missing or fails to load,
// an emoji (or the first letters of the skill) is shown instead.
const DEVICON = (path) => `https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/${path}.svg`;

const SKILL_ICON_RULES = [
  [/^html$/i,            { img: DEVICON('html5/html5-original') }],
  [/^css$/i,             { img: DEVICON('css3/css3-original') }],
  [/^java\s?script$/i,   { img: DEVICON('javascript/javascript-original') }],
  [/^python$/i,          { img: DEVICON('python/python-original') }],
  [/^react(\.?js)?$/i,   { img: DEVICON('react/react-original') }],
  [/^node(\.?js)?$/i,    { img: DEVICON('nodejs/nodejs-original') }],
  [/^express(\.?js)?$/i, { img: DEVICON('express/express-original') }],
  [/^mysql$/i,           { img: DEVICON('mysql/mysql-original') }],
  [/^sql$/i,             { img: DEVICON('azuresqldatabase/azuresqldatabase-original'), emoji: '🗄️' }],
  [/git/i,               { img: DEVICON('github/github-original') }],
  [/^figma$/i,           { img: DEVICON('figma/figma-original') }],
  [/^flask$/i,           { img: DEVICON('flask/flask-original') }],
  [/^numpy$/i,           { img: DEVICON('numpy/numpy-original') }],
  [/^pandas$/i,          { img: DEVICON('pandas/pandas-original') }],
  [/^matplotlib$/i,      { img: DEVICON('matplotlib/matplotlib-original') }],
  [/^bootstrap$/i,       { img: DEVICON('bootstrap/bootstrap-original') }],
  [/c\+\+/i,             { img: DEVICON('cplusplus/cplusplus-original') }],
  [/^java$/i,            { img: DEVICON('java/java-original') }],
  [/autocad/i,           { img: DEVICON('autocad/autocad-original'), emoji: '📐' }],
  [/solidworks/i,        { emoji: '⚙️' }],
  [/machine learning/i,  { emoji: '🤖' }],
  [/generative ai|^ai$|artificial/i, { emoji: '✨' }],
  [/nlp/i,               { emoji: '💬' }],
  [/devops|ci\/cd/i,     { emoji: '♾️' }],
  [/visuali[sz]ation/i,  { emoji: '📊' }],
  [/cognos|watson/i,     { emoji: '🧠' }],
  [/data/i,              { emoji: '📈' }],
  [/ui\/ux|design/i,     { emoji: '🎨' }],
  [/embedded|microcontroller|circuit|sensor|electronics/i, { emoji: '🔌' }],
  [/microservices/i,     { emoji: '🧩' }]
];

// Splits "HTML / CSS / JS" or "HTML, CSS & JavaScript" into separate tiles
function expandSkills(list) {
  const out = [];
  (list || []).forEach(s => {
    if (/html.*css.*(js|javascript)/i.test(s)) out.push('HTML', 'CSS', 'JavaScript');
    else if (/^html\s*(&|and)\s*css$/i.test(s)) out.push('HTML', 'CSS');
    else out.push(s);
  });
  return [...new Set(out)];
}

function skillTilesHTML(skills) {
  return `<div class="skill-grid">${expandSkills(skills).map(name => {
    const rule = SKILL_ICON_RULES.find(r => r[0].test(name.trim()));
    const icon = rule ? rule[1] : {};
    const fallback = icon.emoji || initials(name);
    return `
      <div class="skill-tile" title="${name}">
        <div class="skill-icon">
          ${icon.img ? `<img src="${icon.img}" alt="${name}" loading="lazy"
              onerror="this.style.display='none';this.nextElementSibling.style.display='flex'">` : ''}
          <span class="skill-fallback" style="${icon.img ? 'display:none' : 'display:flex'}">${fallback}</span>
        </div>
        <span class="skill-name">${name}</span>
      </div>`;
  }).join('')}</div>`;
}

// ---------- TRAINER PROFILE PAGE ----------
function renderTrainerProfile(t) {
  setMeta(
    `${t.name} — ${t.designation} | Newtri Technologies`,
    `${t.name}, ${t.designation} at Newtri Technologies. ${t.shortBio || ''}`
  );

  const institutions = (t.portfolio && t.portfolio.institutions) || [];
  const totalSessions = institutions.length;
  const hasPortfolio = totalSessions > 0;
  const totalStudents = institutions.reduce((sum, i) => sum + (Number(i.students) || 0), 0);
  const list = (arr) => Array.isArray(arr) && arr.length > 0;

  trainerProfileView.innerHTML = `
    <div class="container view-container">
      ${breadcrumbHTML([
        { label: "Home", href: "#home" },
        { label: "Trainers", href: "#trainers" },
        { label: t.name }
      ])}

      <div class="profile-hero">
        <img class="profile-photo" src="${t.photo}" alt="${t.name}"
             onerror="this.replaceWith(Object.assign(document.createElement('div'),{className:'profile-photo profile-photo-fallback',textContent:'${initials(t.name)}'}))">
        <div class="profile-heading">
          <div class="section-kicker">${t.company || ''}</div>
          <h1>${t.name}</h1>
          <div class="profile-designation">${t.designation || ''}</div>
          ${t.shortBio ? `<p class="profile-shortbio">${t.shortBio}</p>` : ''}
          <div class="profile-cta-row">
            ${t.resume ? `<a class="btn btn-outline" href="${t.resume}" target="_blank" rel="noopener">View / Download Resume</a>` : ''}
            ${hasPortfolio ? `<a class="btn btn-gold" href="#/trainers/${t.slug}/portfolio">View Training Portfolio →</a>` : ''}
            <a class="btn btn-primary" href="${t.contactHash || '#contact'}">Enquire / Contact</a>
          </div>
        </div>
      </div>

      <div class="profile-info-grid">
        <div class="info-card"><div class="info-label">Qualification</div><div class="info-value">${t.qualification || '—'}</div></div>
        <div class="info-card"><div class="info-label">Experience</div><div class="info-value">${t.experience || '—'}</div></div>
        <div class="info-card"><div class="info-label">Current Role</div><div class="info-value">${t.currentRole || '—'}</div></div>
        <div class="info-card"><div class="info-label">Training Sessions</div><div class="info-value">${totalSessions}${totalStudents ? ` · ${totalStudents}+ students` : ''}</div></div>
        ${t.priorCorporateRole ? `<div class="info-card"><div class="info-label">Prior Experience</div><div class="info-value">${t.priorRoleTitle || 'Corporate Trainer'} (Previous Company)</div></div>` : ''}
      </div>

      ${list(t.technicalSkills) ? `
      <div class="profile-section">
        <h3 class="sub-heading">Technical Skills</h3>
        ${skillTilesHTML(t.technicalSkills)}
      </div>` : ''}

      ${t.trainingExperience ? `
      <div class="profile-section">
        <h3 class="sub-heading">Training Experience</h3>
        <p class="profile-text">${t.trainingExperience}</p>
      </div>` : ''}

      ${list(t.certifications) ? `
      <div class="profile-section">
        <h3 class="sub-heading">Certifications</h3>
        <ul class="plain-list">${t.certifications.map(x => `<li>${x}</li>`).join('')}</ul>
      </div>` : ''}

      ${t.bio ? `
      <div class="profile-section">
        <h3 class="sub-heading">About ${t.name.split(' ')[0]}</h3>
        <p class="profile-text">${t.bio}</p>
      </div>` : ''}

      ${hasPortfolio ? `
      <div class="profile-section">
        <h3 class="sub-heading">Training Portfolio</h3>
        <p class="profile-text">${totalSessions} training engagement${totalSessions > 1 ? 's' : ''} across ${new Set(institutions.map(i => i.collegeName)).size} institution${new Set(institutions.map(i => i.collegeName)).size > 1 ? 's' : ''}.</p>
        ${t.priorCorporateRole ? `<div class="prior-experience-note">📌 ${t.priorExperienceNote || `Delivered as a ${t.priorRoleTitle || 'Corporate Trainer'} at a previous company, prior to joining Newtri Technologies.`}</div>` : ''}
        <div class="institution-grid" style="margin-top:16px;">
          ${institutions.map(i => `
            <div class="institution-card">
              <div class="institution-top">
                <h4>${i.collegeName}</h4>
                <span class="category-tag">${CATEGORY_LABELS[i.category] || i.category || 'Other'}</span>
              </div>
              ${t.priorCorporateRole ? `<div class="institution-source-tag">Delivered via a previous company (Corporate Training Project)</div>` : ''}
              <div class="institution-meta-list">
                <div><b>Programme</b><span>${i.programme || '—'}</span></div>
                <div><b>Duration</b><span>${i.duration || '—'}</span></div>
                <div><b>Students</b><span>${i.students || '—'}</span></div>
              </div>
              <a class="btn btn-outline btn-sm institution-view-btn" href="#/trainers/${t.slug}/portfolio/${i.slug}">View Details →</a>
            </div>`).join('')}
        </div>
      </div>` : ''}

      <div class="profile-cta-row" style="margin-top:24px;">
        <a class="btn btn-outline" href="#trainers">← Back to Trainers</a>
      </div>
    </div>
  `;
}

// ---------- TRAINER PORTFOLIO PAGE ----------
function renderTrainerPortfolio(t) {
  const institutions = (t.portfolio && t.portfolio.institutions) || [];
  const totalSessions = institutions.length;
  const totalStudents = institutions.reduce((sum, i) => sum + (Number(i.students) || 0), 0);
  const areas = [...new Set(institutions.map(i => i.category).filter(Boolean))];
  const uniqueInstitutions = new Set(institutions.map(i => i.collegeName)).size;

  setMeta(
    `${t.name} — Training Portfolio | Newtri Technologies`,
    `Training history and institutions covered by ${t.name} at Newtri Technologies.`
  );

  trainerPortfolioView.innerHTML = `
    <div class="container view-container">
      ${breadcrumbHTML([
        { label: "Home", href: "#home" },
        { label: "Trainers", href: "#trainers" },
        { label: t.name, href: `#/trainers/${t.slug}` },
        { label: "Portfolio" }
      ])}

      <div class="portfolio-header">
        <h1>${t.name}</h1>
        <div class="profile-designation">${t.designation}</div>
        ${t.priorCorporateRole ? `<div class="prior-experience-note">📌 ${t.priorExperienceNote || `Delivered as a ${t.priorRoleTitle || 'Corporate Trainer'} at a previous company, prior to joining Newtri Technologies.`}</div>` : ''}
      </div>

      <div class="stats-row">
        <div class="stat-card"><div class="stat-num">${totalSessions}</div><div class="stat-label">Training Engagements</div></div>
        <div class="stat-card"><div class="stat-num">${uniqueInstitutions}</div><div class="stat-label">Institutions Covered</div></div>
        <div class="stat-card"><div class="stat-num">${totalStudents || '—'}</div><div class="stat-label">Students Trained</div></div>
        <div class="stat-card"><div class="stat-num">${areas.length || '—'}</div><div class="stat-label">Training Areas</div></div>
        ${t.priorCorporateRole ? `<div class="stat-card"><div class="stat-num" style="font-size:16px;">${t.priorRoleTitle || 'Corporate Trainer'}</div><div class="stat-label">Previous Company Role</div></div>` : ''}
      </div>

      ${institutions.length === 0 ? `
        <div class="empty-note big">No training history has been added for this trainer yet. Add entries to
        <code>portfolio.institutions</code> in script.js and they'll appear here automatically.</div>
      ` : `

      <h3 class="sub-heading" style="margin-top:44px;">Training Sessions &amp; Institutions</h3>

      <div class="portfolio-controls">
        <div class="filter-row" id="pfFilterRow">
          ${["all", ...areas].map(cat => `<button class="filter-btn ${cat === 'all' ? 'active' : ''}" data-cat="${cat}">${CATEGORY_LABELS[cat] || cat}</button>`).join('')}
        </div>
        <input type="text" id="pfSearch" class="pf-search" placeholder="Search institutions or topics…">
      </div>

      <div class="institution-grid" id="pfInstitutionGrid"></div>

      <h3 class="sub-heading" style="margin-top:56px;">Training Journey</h3>
      <div class="timeline">
        ${institutions.slice().sort((a, b) => (a.year || 0) - (b.year || 0)).map(i => `
          <div class="timeline-item">
            <div class="timeline-year">${i.year || ''}</div>
            <div class="timeline-dot"></div>
            <div class="timeline-body">
              <b>${i.collegeName}</b>
              <span>${i.programme || ''}${i.topics && i.topics.length ? ' · ' + i.topics[0] : ''}</span>
            </div>
          </div>
        `).join('')}
      </div>
      `}
    </div>
  `;

  if (institutions.length) {
    const grid = document.getElementById('pfInstitutionGrid');
    const search = document.getElementById('pfSearch');
    const filterRow = document.getElementById('pfFilterRow');
    let activeCat = 'all';

    function renderGrid() {
      const q = search.value.trim().toLowerCase();
      const filtered = institutions.filter(i => {
        const matchesCat = activeCat === 'all' || i.category === activeCat;
        const haystack = [i.collegeName, i.programme, ...(i.topics || [])].join(' ').toLowerCase();
        const matchesSearch = !q || haystack.includes(q);
        return matchesCat && matchesSearch;
      });
      grid.innerHTML = filtered.length ? filtered.map(i => `
        <div class="institution-card">
          <div class="institution-top">
            <h4>${i.collegeName}</h4>
            <span class="category-tag">${CATEGORY_LABELS[i.category] || i.category || 'Other'}</span>
          </div>
          ${t.priorCorporateRole ? `<div class="institution-source-tag">Delivered via a previous company (Corporate Training Project)</div>` : ''}
          <div class="institution-meta-list">
            <div><b>Programme</b><span>${i.programme || '—'}</span></div>
            <div><b>Department</b><span>${i.department || '—'}</span></div>
            <div><b>Topics</b><span>${(i.topics || []).join(', ') || '—'}</span></div>
            <div><b>Duration</b><span>${i.duration || '—'}</span></div>
            <div><b>Dates</b><span>${i.dates || '—'}</span></div>
            <div><b>Students</b><span>${i.students || '—'}</span></div>
          </div>
          <a class="btn btn-outline btn-sm institution-view-btn" href="#/trainers/${t.slug}/portfolio/${i.slug}">View Details →</a>
        </div>
      `).join('') : `<div class="empty-note">No institutions match that search or filter.</div>`;
    }

    filterRow.addEventListener('click', (e) => {
      const btn = e.target.closest('.filter-btn');
      if (!btn) return;
      filterRow.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      activeCat = btn.dataset.cat;
      renderGrid();
    });
    search.addEventListener('input', renderGrid);
    renderGrid();
  }
}

// ---------- INSTITUTION DETAIL PAGE ----------
function renderInstitutionDetail(t, inst) {
  setMeta(
    `${inst.collegeName} — ${t.name} | NewtriI Technologies`,
    `Training details for ${inst.collegeName}: ${inst.programme || ''} delivered by ${t.name}.`
  );

  institutionDetailView.innerHTML = `
    <div class="container view-container">
      ${breadcrumbHTML([
        { label: "Home", href: "#home" },
        { label: "Trainers", href: "#trainers" },
        { label: t.name, href: `#/trainers/${t.slug}` },
        { label: "Portfolio", href: `#/trainers/${t.slug}/portfolio` },
        { label: inst.collegeName }
      ])}

      <div class="institution-header">
        <div class="section-kicker">${CATEGORY_LABELS[inst.category] || 'Training Engagement'}</div>
        <h1>${inst.collegeName}</h1>
        <div class="profile-designation">${inst.programme || ''}${inst.department ? ' · ' + inst.department : ''}</div>
        ${t.priorCorporateRole ? `<div class="institution-source-tag" style="margin-top:10px;">Delivered by ${t.name} as a ${t.priorRoleTitle || 'Corporate Trainer'} at a previous company (Corporate Training Project)</div>` : ''}
      </div>

      <div class="stats-row">
        <div class="stat-card"><div class="stat-num">${inst.duration || '—'}</div><div class="stat-label">Duration</div></div>
        <div class="stat-card"><div class="stat-num">${inst.students || '—'}</div><div class="stat-label">Students</div></div>
        <div class="stat-card"><div class="stat-num">${(inst.topics || []).length || '—'}</div><div class="stat-label">Topics Covered</div></div>
        <div class="stat-card"><div class="stat-num">${inst.year || '—'}</div><div class="stat-label">Year</div></div>
      </div>

      <div class="profile-section">
        <h3 class="sub-heading">Training Overview</h3>
        <p class="profile-text">${inst.overview || 'Not added yet.'}</p>
      </div>

      <div class="two-col-section">
        <div class="profile-section">
          <h3 class="sub-heading">Sessions Conducted</h3>
          <p class="profile-text">${inst.sessionsConducted || 'Not added yet.'}</p>
        </div>
        <div class="profile-section">
          <h3 class="sub-heading">Training Dates</h3>
          <p class="profile-text">${inst.dates || 'Not added yet.'}</p>
        </div>
      </div>

      <div class="profile-section">
        <h3 class="sub-heading">Topics Covered</h3>
        <div class="chip-row">${(inst.topics || []).map(x => `<span class="chip">${x}</span>`).join('') || '<span class="empty-note">Not added yet.</span>'}</div>
      </div>

      ${inst.practicalActivities && inst.practicalActivities.length ? `
      <div class="profile-section">
        <h3 class="sub-heading">Practical Activities</h3>
        <ul class="plain-list">${inst.practicalActivities.map(x => `<li>${x}</li>`).join('')}</ul>
      </div>` : ''}

      ${inst.studentProjects && inst.studentProjects.length ? `
      <div class="profile-section">
        <h3 class="sub-heading">Student Projects</h3>
        <ul class="plain-list">${inst.studentProjects.map(x => `<li>${x}</li>`).join('')}</ul>
      </div>` : ''}

      <div class="profile-section">
        <h3 class="sub-heading">Photos</h3>
        ${galleryHTML(inst.photos, 'photos')}
      </div>

      <div class="profile-section">
        <h3 class="sub-heading">Geotagged Photos</h3>
        ${galleryHTML(inst.geotaggedPhotos, 'geo')}
      </div>

      <div class="profile-section">
        <h3 class="sub-heading">Training Session Videos</h3>
        ${videoGridHTML(inst.sessionVideos, 'session videos')}
      </div>

      <div class="profile-section">
        <h3 class="sub-heading">Student Feedback Videos</h3>
        ${videoGridHTML(inst.feedbackVideos, 'feedback videos')}
      </div>

      ${inst.testimonials && inst.testimonials.length ? `
      <div class="profile-section">
        <h3 class="sub-heading">Student Feedback &amp; Testimonials</h3>
        <div class="testimonial-grid">
          ${inst.testimonials.map(x => `
            <div class="testimonial-card">
              <p>&ldquo;${x.quote}&rdquo;</p>
              <span>— ${x.name || 'Student'}</span>
            </div>`).join('')}
        </div>
      </div>` : ''}

      ${inst.documents && inst.documents.length ? `
      <div class="profile-section">
        <h3 class="sub-heading">Training Documents</h3>
        <ul class="doc-list">
          ${inst.documents.map(d => `<li><a href="${d.href}" target="_blank" rel="noopener">📄 ${d.label}</a></li>`).join('')}
        </ul>
      </div>` : ''}

      <div class="profile-cta-row" style="margin-top:12px;">
        <a class="btn btn-outline" href="#/trainers/${t.slug}/portfolio">← Back to Portfolio</a>
        <a class="btn btn-primary" href="${t.contactHash || '#contact'}">Enquire About a Similar Program</a>
      </div>
    </div>
  `;

  institutionDetailView._galleryData = { photos: inst.photos || [], geo: inst.geotaggedPhotos || [] };
  wireGalleries(institutionDetailView);
  wireVideos(institutionDetailView);
}

window.addEventListener('hashchange', route);
// If the script runs after the page has already loaded, DOMContentLoaded
// will not fire again — so run route() immediately in that case.
if (document.readyState === 'loading') {
  window.addEventListener('DOMContentLoaded', route);
} else {
  route();
}

// Plain in-page anchors (#courses, #contact, #home, etc.) are handled by our
// router so the browser's native jump and our scrollIntoView don't fight.
// Trainer routes (href starting with "#/") are left alone.
document.addEventListener('click', (e) => {
  const a = e.target.closest('a[href^="#"]');
  if (!a) return;
  const href = a.getAttribute('href');
  if (href === '#' || href.startsWith('#/')) return;
  e.preventDefault();
  if (window.location.hash === href) { route(); }
  else { window.location.hash = href; }
});

// ============ CONTACT FORM (sends with EmailJS) ============
// The EmailJS keys come from email-config.js, which must be loaded BEFORE this file in index.html.
const form = document.getElementById('enquiryForm');
const formMsg = document.getElementById('formMsg');
const submitBtn = document.getElementById('submitBtn');

// ---------- validators ----------
function checkEmail(v) {
  v = v.trim();
  if (!v) return 'Please enter your email.';
  const ok = /^[A-Za-z0-9]+([._%+-][A-Za-z0-9]+)*@[A-Za-z0-9]+([.-][A-Za-z0-9]+)*\.[A-Za-z]{2,}$/.test(v);
  if (!ok) return 'Invalid email. Example: name@gmail.com';
  const domain = v.split('@')[1].toLowerCase();
  const typos = ['gmial.com','gmai.com','gamil.com','gmail.co','gmail.con','gnail.com','yahoo.con','yaho.com','hotmial.com','outlok.com'];
  if (typos.includes(domain) || domain.endsWith('.con')) return 'Invalid email. Please check the spelling after the @ sign.';
  return '';
}
function normalizePhone(v) {
  let d = v.replace(/\D/g, '');
  if (d.length === 12 && d.startsWith('91')) d = d.slice(2);
  else if (d.length === 11 && d.startsWith('0')) d = d.slice(1);
  return d;
}
function checkPhone(v) {
  if (!v.trim()) return 'Please enter your phone number.';
  const d = normalizePhone(v);
  if (!/^[6-9]\d{9}$/.test(d)) return 'Invalid phone number. Enter a 10-digit mobile number starting with 6, 7, 8 or 9.';
  return '';
}

if (form && formMsg && submitBtn) {
  formMsg.setAttribute('role', 'status');
  formMsg.setAttribute('aria-live', 'polite');
  const label = submitBtn.querySelector('.btn-label');

  // Remove any leftover WhatsApp card from the page
  document.querySelectorAll('.ct-wa').forEach(el => el.remove());

  // Show the message directly BELOW the Submit button
  submitBtn.insertAdjacentElement('afterend', formMsg);

  function setFieldError(input, text) {
    const f = input.closest('.field');
    const err = f.querySelector('.err');
    if (text) { f.classList.add('invalid'); if (err) err.textContent = text; }
    else { f.classList.remove('invalid'); }
  }

  form.querySelectorAll('.field input, .field select, .field textarea').forEach(inp => {
    const clear = () => inp.closest('.field').classList.remove('invalid');
    inp.addEventListener('input', clear);
    inp.addEventListener('change', clear);
  });
  document.getElementById('f-email').addEventListener('blur', e => setFieldError(e.target, checkEmail(e.target.value)));
  document.getElementById('f-phone').addEventListener('blur', e => setFieldError(e.target, checkPhone(e.target.value)));

  function showMsg(type, text) {
    formMsg.className = 'form-msg ' + type;
    formMsg.textContent = text;
    formMsg.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  }

  function validateForm() {
    let firstInvalid = null;
    form.querySelectorAll('.field').forEach(f => {
      const input = f.querySelector('input, select, textarea');
      if (!input || !input.hasAttribute('required')) return;
      let msg = '';
      if (input.id === 'f-email') msg = checkEmail(input.value);
      else if (input.id === 'f-phone') msg = checkPhone(input.value);
      else if (!input.value.trim()) msg = f.querySelector('.err') ? f.querySelector('.err').textContent : 'This field is required.';
      setFieldError(input, msg);
      if (msg && !firstInvalid) firstInvalid = input;
    });
    if (firstInvalid) firstInvalid.focus();
    return !firstInvalid;
  }

  form.addEventListener('submit', async function (e) {
    e.preventDefault();
    formMsg.className = 'form-msg';
    formMsg.textContent = '';

    if (!validateForm()) {
      showMsg('error', 'Please correct the highlighted fields before sending.');
      return;
    }

    const data = Object.fromEntries(new FormData(form).entries());
    data.phone = '+91' + normalizePhone(data.phone);
    data.email = data.email.trim();

    submitBtn.classList.add('is-loading');
    submitBtn.disabled = true;
    label.textContent = 'Submitting…';

    try {
      if (typeof emailjs === 'undefined') throw new Error('EmailJS did not load. Check the EmailJS script line in index.html');
      if (typeof EMAILJS_PUBLIC_KEY === 'undefined' || /PASTE|your /i.test(EMAILJS_PUBLIC_KEY + EMAILJS_TEMPLATE_ID)) {
        throw new Error('EmailJS keys are not filled in yet (email-config.js)');
      }
      await emailjs.send(EMAILJS_SERVICE_ID, EMAILJS_TEMPLATE_ID, {
        name: data.name,
        organization: data.organization,
        department: data.department || '-',
        phone: data.phone,
        email: data.email,
        students: data.students || '-',
        interested_course: data.interested_course || '-',
        training_type: data.training_type,
        message: data.message,
        reply_to: data.email
      });

      form.reset();
      showMsg('success', 'Thank you! Your enquiry was emailed to Newtri Technologies.');
    } catch (err) {
      console.error(err);
      const reason = (err && (err.text || err.message)) ? (err.text || err.message) : 'unknown error';
      showMsg('error', 'Email could not be sent: ' + reason + '. Please try again.');
    } finally {
      submitBtn.classList.remove('is-loading');
      submitBtn.disabled = false;
      label.textContent = 'Submit Enquiry';
    }
  });
}

// ============ HERO REVEAL ============
function runHeroReveal() {
  document.querySelectorAll('.hero-kicker,.hero h1,.hero-sub,.hero-ctas').forEach((el, i) => {
    el.classList.add('reveal');
    setTimeout(() => el.classList.add('in'), 100 + i * 90);
  });
}
if (document.readyState === 'loading') {
  window.addEventListener('DOMContentLoaded', runHeroReveal);
} else {
  runHeroReveal();
}

// ============ NAV: lock flush to the top when scrolling ============
(function () {
  const hdr = document.querySelector('header');
  if (!hdr) return;
  const onScroll = () => hdr.classList.toggle('scrolled', window.scrollY > 20);
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();
})();

// ============ PARTNER / JOIN BUTTONS: pre-fill the enquiry form ============
document.addEventListener('click', (e) => {
  const a = e.target.closest('a[data-message], a[data-type]');
  if (!a) return;

  const msg  = document.getElementById('f-message');
  const type = document.getElementById('f-type');

  if (msg && a.dataset.message && !msg.value.trim()) msg.value = a.dataset.message;
  if (type && a.dataset.type) type.value = a.dataset.type;

  // after the page has scrolled to the form, put the cursor in the Name box
  setTimeout(() => {
    const name = document.getElementById('f-name');
    if (name) name.focus({ preventScroll: true });
  }, 700);
});

// ============ FOOTER: close the Programs dropdown automatically ============
(function () {
  const closeAll = () =>
    document.querySelectorAll('.footer-dd.open').forEach(dd => dd.classList.remove('open'));

  // 1. choosing Courses or Internship closes it
  document.querySelectorAll('.footer-dd-menu a').forEach(a => {
    a.addEventListener('click', closeAll);
  });

  // 2. clicking anywhere outside the dropdown closes it
  document.addEventListener('click', (e) => {
    if (!e.target.closest('.footer-dd')) closeAll();
  });

  // 3. pressing Esc closes it
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeAll();
  });
})();
// ====== OWNER-ONLY ADMIN LINK ============
// Open  yourdomain.com/#owner-YOUR-SECRET  once to show the Admin link in this browser.
// Open  yourdomain.com/#owner-off  to hide it again.
(function ownerAccess() {
  const KEY = 'newtri_owner';
  const SECRET = 'Newtriravi05102026'; // new secret

  function apply() {
    try {
      const h = window.location.hash;
      if (h === '#owner-' + SECRET) {
        localStorage.setItem(KEY, '1');
        history.replaceState(null, '', window.location.pathname + window.location.search);
      } else if (h === '#owner-off') {
        localStorage.removeItem(KEY);
        history.replaceState(null, '', window.location.pathname + window.location.search);
      }
    } catch (e) {}

    let isOwner = false;
    try { isOwner = localStorage.getItem(KEY) === '1'; } catch (e) {}

    document.querySelectorAll('[data-admin-link]').forEach(el => { el.hidden = !isOwner; });
  }

  apply();
  window.addEventListener('hashchange', apply);
})();