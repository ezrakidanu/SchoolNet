'use strict';
/* ============================================================
   SchoolNet — Universal School Workspace (All-in-One build)
   Five role portals: Administrator, Teacher, Student,
   Guidance & Counseling (optional module), General User.
   All state persisted in localStorage. No server required.
   ============================================================ */

const LS_KEY   = 'schoolnet_state_v1';
const SES_KEY  = 'schoolnet_session_v1';

/* ---------------- Store ---------------- */
function load(){ try{ const r = localStorage.getItem(LS_KEY); return r ? JSON.parse(r) : null; }catch(e){ return null; } }
function save(){ localStorage.setItem(LS_KEY, JSON.stringify(state)); }
function uid(){ return 'id_' + Math.random().toString(36).slice(2, 10); }
function esc(s){ return String(s == null ? '' : s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c])); }
function today(){ return new Date().toISOString().slice(0, 10); }
function niceDate(d){ if(!d) return ''; const dt = new Date(d); return isNaN(dt) ? d : dt.toLocaleDateString(undefined, {year:'numeric', month:'short', day:'numeric'}); }
function fullName(u){ return u ? u.name : 'Unknown'; }

/* ---------------- Seed / Demo Data ---------------- */
function seed(){
  const t = today();
  return {
    school: {
      name: 'Sunrise International School',
      location: '14 Harmony Avenue, Greenfield District',
      term: 'Term 2 · 2026/2027 Academic Session',
      motto: 'Knowledge · Character · Service'
    },
    modules: { gc: true },
    users: [
      { id:'u_admin',    name:'Dr. Amina Okoro',    email:'admin@schoolnet.app',    password:'admin123',    role:'admin',     status:'active' },
      { id:'u_teacher1', name:'Mr. David Chen',     email:'teacher@schoolnet.app',  password:'teacher123', role:'teacher',  status:'active' },
      { id:'u_teacher2', name:'Ms. Fatima Bello',   email:'teacher2@schoolnet.app', password:'teacher123', role:'teacher',  status:'active' },
      { id:'u_student1', name:'Ada Nwosu',          email:'student@schoolnet.app',  password:'student123', role:'student',  status:'active' },
      { id:'u_student2', name:'Liam Carter',        email:'student2@schoolnet.app', password:'student123', role:'student',  status:'active' },
      { id:'u_student3', name:'Priya Sharma',       email:'student3@schoolnet.app', password:'student123', role:'student',  status:'active' },
      { id:'u_counselor',name:'Mrs. Grace Adeyemi', email:'counselor@schoolnet.app',password:'counselor123',role:'counselor',status:'active' },
      { id:'u_general',  name:'Mr. Samuel Eze',     email:'general@schoolnet.app',  password:'general123', role:'general',  status:'active' },
      { id:'u_pending1', name:'Mr. Tunde Bakare',   email:'tunde.bakare@mail.com',  password:'pass1234',   role:'teacher',  status:'pending' }
    ],
    classes: [
      { id:'c_math10', name:'Grade 10 — Mathematics', subject:'Mathematics', teacherId:'u_teacher1', studentIds:['u_student1','u_student2'] },
      { id:'c_math11', name:'Grade 11 — Mathematics', subject:'Mathematics', teacherId:'u_teacher1', studentIds:['u_student3'] },
      { id:'c_phys10', name:'Grade 10 — Physics',     subject:'Physics',     teacherId:'u_teacher2', studentIds:['u_student1','u_student2','u_student3'] }
    ],
    assignments: [
      { id:'a1', title:'Quadratic Equations Problem Set', classId:'c_math10', subject:'Mathematics', dueDate:offset(5),  teacherId:'u_teacher1', details:'Solve problems 1–20 on page 84 of the workbook. Show all working steps.', created:t },
      { id:'a2', title:'Kinematics Lab Report',         classId:'c_phys10', subject:'Physics',     dueDate:offset(9),  teacherId:'u_teacher2', details:'Write up the velocity/acceleration lab. Include your raw data tables and graphs.', created:t },
      { id:'a3', title:'Trigonometry Revision Sheet',   classId:'c_math11', subject:'Mathematics', dueDate:offset(12), teacherId:'u_teacher1', details:'Complete the mixed trig revision sheet handed out in class.', created:t }
    ],
    attendance: {},
    progressNotes: [
      { id:'pn1', studentId:'u_student1', classId:'c_math10', note:'Strong improvement in algebra; encourage participation in class discussions.', date:offset(-3), teacherId:'u_teacher1' },
      { id:'pn2', studentId:'u_student2', classId:'c_math10', note:'Missing homework twice this week — follow up with guardian.', date:offset(-1), teacherId:'u_teacher1' }
    ],
    announcements: [
      { id:'an1', title:'Welcome to the New Term!', body:'We are delighted to welcome all students, staff and parents back to campus. Let us make this term a great one.', audience:'public',  date:t, authorId:'u_admin' },
      { id:'an2', title:'Open Day & Parents Forum', body:'Parents and guardians are invited to our Open Day on the 20th. Meet teachers, tour facilities and review student progress.', audience:'public',  date:offset(2), authorId:'u_admin' },
      { id:'an3', title:'Mid-Term Examination Timetable Released', body:'The mid-term exam timetable has been published. Check your class notice boards and prepare accordingly.', audience:'all', date:offset(-1), authorId:'u_admin' },
      { id:'an4', title:'Inter-House Sports Practice', body:'All students participating in inter-house sports must attend practice sessions by 4 PM on weekdays.', audience:'students', date:t, authorId:'u_admin' },
      { id:'an5', title:'Staff Meeting — Curriculum Review', body:'All teaching staff are expected in the conference room Friday by 2 PM for the curriculum review session.', audience:'teachers', date:offset(1), authorId:'u_admin' }
    ],
    timetable: [
      { id:'tt1', day:'Monday',    time:'08:00 – 08:45', subject:'Mathematics', className:'Grade 10', teacher:'Mr. David Chen' },
      { id:'tt2', day:'Monday',    time:'09:00 – 09:45', subject:'Physics',     className:'Grade 10', teacher:'Ms. Fatima Bello' },
      { id:'tt3', day:'Monday',    time:'10:15 – 11:00', subject:'English',     className:'Grade 10', teacher:'Mrs. K. Adeyemi' },
      { id:'tt4', day:'Tuesday',   time:'08:00 – 08:45', subject:'Chemistry',   className:'Grade 10', teacher:'Dr. J. Mensah' },
      { id:'tt5', day:'Tuesday',   time:'09:00 – 09:45', subject:'Mathematics', className:'Grade 10', teacher:'Mr. David Chen' },
      { id:'tt6', day:'Wednesday', time:'08:00 – 08:45', subject:'Physics',     className:'Grade 10', teacher:'Ms. Fatima Bello' },
      { id:'tt7', day:'Wednesday', time:'09:00 – 09:45', subject:'Biology',     className:'Grade 10', teacher:'Ms. R. Osei' },
      { id:'tt8', day:'Thursday',  time:'08:00 – 08:45', subject:'English',     className:'Grade 10', teacher:'Mrs. K. Adeyemi' },
      { id:'tt9', day:'Thursday',  time:'09:00 – 09:45', subject:'Mathematics', className:'Grade 10', teacher:'Mr. David Chen' },
      { id:'tt10',day:'Friday',    time:'08:00 – 08:45', subject:'Chemistry',   className:'Grade 10', teacher:'Dr. J. Mensah' },
      { id:'tt11',day:'Friday',    time:'09:00 – 09:45', subject:'Physics',     className:'Grade 10', teacher:'Ms. Fatima Bello' }
    ],
    messages: [
      { id:'m1', fromId:'u_student1', toId:'u_teacher1', subject:'Help with quadratic formula', body:'Sir, I am struggling with question 8 on the problem set. Could we go over it during break?', date:offset(-2), read:true },
      { id:'m2', fromId:'u_teacher1', toId:'u_student1', subject:'RE: Help with quadratic formula', body:'Of course, Ada. See me in the staff room during the long break on Tuesday.', date:offset(-1), read:true }
    ],
    requests: [
      { id:'r1', studentId:'u_student2', category:'Academic Stress', message:'I feel overwhelmed balancing physics and math assignments and would like strategies to manage my workload.', status:'in-progress',
        notes:[{ id:uid(), text:'Initial meeting held. Student responds well to structured study planners.', date:offset(-2), authorId:'u_counselor' }],
        checkins:[{ id:uid(), date:t, note:'Follow-up scheduled for next week.' }] }
    ],
    ratings: [
      { id:'rt1', userId:'u_general',  role:'Parent',     communication:4, teaching:5, environment:4, overall:5, feedback:'The new communication channel with teachers has been excellent.', date:offset(-6) },
      { id:'rt2', userId:'u_student1', role:'Student',    communication:4, teaching:5, environment:5, overall:5, feedback:'Teachers are very supportive and approachable.', date:offset(-5) },
      { id:'rt3', userId:'u_student2', role:'Student',    communication:3, teaching:4, environment:4, overall:4, feedback:'Would love more lab equipment for physics practicals.', date:offset(-4) },
      { id:'rt5', userId:'u_student3', role:'Student',    communication:4, teaching:4, environment:3, overall:4, feedback:'Good experience overall. The library hours could be longer.', date:offset(-2) },
      { id:'rt6', userId:'u_teacher2', role:'Teacher',    communication:4, teaching:5, environment:4, overall:4, feedback:'Administration is responsive and the staff welfare program is appreciated.', date:offset(-1) }
    ]
  };
  function offset(n){ const d = new Date(); d.setDate(d.getDate() + n); return d.toISOString().slice(0, 10); }
}

let state = load();
if(!state){ state = seed(); save(); }
let session = localStorage.getItem(SES_KEY) || null;
let view = { page: 'home', params: {} };

function resetDemo(){
  if(!confirm('Reset all data to the original demo dataset? Current changes will be lost.')) return;
  state = seed(); save(); session = null; localStorage.removeItem(SES_KEY);
  view = { page:'home', params:{} }; toast('Demo data restored.'); render();
}

/* ---------------- Session / Auth ---------------- */
function currentUser(){ return session ? state.users.find(u => u.id === session && u.status === 'active') || null : null; }
function doLogin(email, password){
  const u = state.users.find(x => x.email.toLowerCase() === String(email).trim().toLowerCase());
  if(!u || u.password !== password){ toast('Invalid email or password.'); return; }
  if(u.status === 'pending'){ toast('Your registration is awaiting Administrator approval.'); return; }
  if(u.status === 'rejected'){ toast('Your registration was rejected. Contact the school office.'); return; }
  session = u.id; localStorage.setItem(SES_KEY, u.id);
  view = { page: homeFor(u.role), params:{} }; render();
}
function doLogout(){ session = null; localStorage.removeItem(SES_KEY); view = { page:'home', params:{} }; render(); }
function homeFor(role){
  return { admin:'a-home', teacher:'t-home', student:'s-home', counselor:'c-home', general:'g-home' }[role] || 'home';
}
function register(name, email, password, role){
  const validRoles = ['teacher','student','general', ...(state.modules.gc ? ['counselor'] : [])];
  if(!validRoles.includes(role)){ toast('Please select an available registration role.'); return; }
  name = String(name).trim();
  email = String(email).trim().toLowerCase();
  if(!name || !email || !password || String(password).length < 6){ toast('Enter your name, a valid email, and a password of at least 6 characters.'); return; }
  if(state.users.some(u => u.email.toLowerCase() === email)){ toast('An account with this email already exists.'); return; }
  const u = { id:uid(), name:String(name).trim(), email, password, role, status:'pending' };
  state.users.push(u); save();
  view = { page:'register-done', params:{ name:u.name } }; render();
}

/* ---------------- Navigation model ----------------
   G&C entries are filtered out everywhere when the module is OFF. */
function navFor(role){
  const base = {
    admin: [
      ['a-home','Dashboard'], ['a-approvals','Pending Approvals'], ['a-users','Users & Roles'],
      ['a-announce','Announcements'], ['a-ratings','Rating Analytics'], ['a-settings','Settings']
    ],
    teacher: [
      ['t-home','Dashboard'], ['t-classes','My Classes'], ['t-assignments','Assignments'],
      ['t-attendance','Attendance'], ['t-notes','Progress Notes'], ['t-messages','Messages'], ['t-notices','Class Notices']
    ],
    student: [
      ['s-home','Dashboard'], ['s-timetable','Timetable'], ['s-assignments','Assignments'],
      ['s-messages','Messages'], ['s-rate','Rate My School'], ['s-gc','Guidance & Counseling']
    ],
    counselor: [ ['c-home','Counseling Dashboard'] ],
    general: [ ['g-home','Home'], ['g-ratings','Community Ratings'], ['g-rate','Rate the School'] ]
  };
  let items = (base[role] || []).slice();
  if(!state.modules.gc){
    items = items.filter(p => !['s-gc','c-home'].includes(p[0]));
  }
  return items;
}
function allowedPages(){
  const u = currentUser();
  if(!u) return ['home','login','register','register-done'];
  if(u.role === 'counselor' && !state.modules.gc) return ['c-disabled'];
  const pages = navFor(u.role).map(p => p[0]);
  if(u.role === 'counselor') pages.push('c-request');
  return pages.length ? pages : ['home'];
}

/* ---------------- Derived helpers ---------------- */
function classById(id){ return state.classes.find(c => c.id === id); }
function userById(id){ return state.users.find(u => u.id === id); }
function teacherClasses(uid_){ return state.classes.filter(c => c.teacherId === uid_); }
function studentClasses(uid_){ return state.classes.filter(c => c.studentIds.includes(uid_)); }
function ratingAvg(key){
  if(!state.ratings.length) return 0;
  return state.ratings.reduce((s,r) => s + Number(r[key] || 0), 0) / state.ratings.length;
}
function ratingCount(){ return state.ratings.length; }
function star(n){ return '★'.repeat(Math.round(n)) + '☆'.repeat(5 - Math.round(n)); }
function visibleAnnouncements(u){
  if(!u) return state.announcements.filter(a => a.audience === 'public');
  if(u.role === 'admin') return state.announcements;
  const ok = a => a.audience === 'all' || a.audience === 'public' ||
    (u.role === 'student' && a.audience === 'students') ||
    (u.role === 'teacher' && a.audience === 'teachers');
  return state.announcements.filter(ok);
}
function wireLabels(root){
  root.querySelectorAll('label:not([for])').forEach((label, i) => {
    const control = label.nextElementSibling;
    if(control && /^(INPUT|SELECT|TEXTAREA)$/.test(control.tagName)){
      if(!control.id) control.id = 'schoolnet-field-' + i;
      label.htmlFor = control.id;
    }
  });
}
function toast(msg){
  let el = document.getElementById('toast');
  if(!el){ el = document.createElement('div'); el.id = 'toast'; document.body.appendChild(el); }
  el.textContent = msg; el.classList.add('show');
  clearTimeout(el._t); el._t = setTimeout(() => el.classList.remove('show'), 2600);
}
function go(page, params){ view = { page, params: params || {} }; render(); window.scrollTo(0,0); }


/* ============================================================
   SHELL
   ============================================================ */
function render(){
  const root = document.getElementById('app');
  const u = currentUser();
  const pages = allowedPages();
  if(!pages.includes(view.page)) view = { page: pages[0], params:{} };

  const brandSub = esc(state.school.name) + ' · ' + esc(state.school.term);
  let topbar = `
    <div class="topbar">
      <div class="brand"><img src="assets/schoolnet-mark-192.png" alt="" class="brand-mark"> <span class="brand-copy">SchoolNet<span>${brandSub}</span></span></div>
      <div class="spacer"></div>
      ${ u
        ? `<span class="pill" style="background:rgba(255,255,255,.2);color:#fff;">${esc(u.name)} — ${esc(u.role[0].toUpperCase()+u.role.slice(1))}</span>
           <button class="btn ghost sm" data-action="logout">Sign out</button>`
        : `<button class="btn ghost sm" data-nav="login">Sign in</button>` }
    </div>`;

  if(!u){
    root.innerHTML = topbar + `<div class="container" style="padding-bottom:40px;">${publicView(view.page)}</div>`;
    wireLabels(root);
    return;
  }

  const items = navFor(u.role);
  const navBtn = p => `<button class="nav-item ${view.page===p[0]?'active':''}" data-nav="${p[0]}">${p[1]}</button>`;
  root.innerHTML = topbar + `
    <div class="layout">
      <nav class="sidebar">${items.map(navBtn).join('')}</nav>
      <main class="main"><div class="container">${roleView(u, view.page)}</div></main>
    </div>
    <nav class="mobilenav">${items.map(navBtn).join('')}</nav>`;
  wireLabels(root);
}

/* ============================================================
   PUBLIC / GENERAL USER PORTAL  (guests, parents, visitors)
   Strictly limited to public info, public announcements,
   public ratings. No private records anywhere here.
   ============================================================ */
function publicView(page){
  if(page === 'login') return loginView();
  if(page === 'register') return registerView();
  if(page === 'register-done') return registerDoneView();
  return publicHomeView();
}

function publicHomeView(){
  const pub = visibleAnnouncements(null);
  const avg = ratingAvg('overall');
  const roles = [
    ['admin','Administrator','Manage the school workspace','◎'],
    ['teacher','Teacher','Classes, assignments & attendance','✎'],
    ['student','Student','Timetable, learning & support','▣'],
    ...(state.modules.gc ? [['counselor','Counselor','Confidential student support','♡']] : []),
    ['general','General user','School updates & community voice','◉']
  ];
  return `
    <section class="welcome-hero">
      <div class="hero-copy">
        <span class="eyebrow"><span class="eyebrow-dot"></span> YOUR SCHOOL, IN SYNC</span>
        <h1>A brighter way to<br><em>learn together.</em></h1>
        <p>${esc(state.school.name)} brings students, teachers and families closer to the moments that matter.</p>
        <div class="hero-actions"><button class="btn primary" data-nav="register">Get started <span aria-hidden="true">→</span></button><button class="btn hero-secondary" data-nav="login">Sign in</button></div>
        <div class="hero-trust"><span>✦</span> One connected school community <span class="trust-sep">·</span> Thoughtfully made for learning</div>
      </div>
      <div class="hero-art" role="img" aria-label="Illustration of a connected school community"><div class="hero-art-shade"></div><div class="hero-art-caption"><span class="live-dot"></span> A community that grows together</div></div>
    </section>
    <section class="role-section">
      <div class="section-heading"><div><span class="eyebrow">STEP INTO YOUR SPACE</span><h2>Choose a demo portal</h2></div><span class="muted">Explore with a single tap</span></div>
      <div class="role-grid">${roles.map((r,i)=>`<button class="role-card role-tone-${i%5}" data-demo-role="${r[0]}"><span class="role-icon">${r[3]}</span><span class="role-text"><b>${r[1]}</b><small>${r[2]}</small></span><span class="role-arrow" aria-hidden="true">↗</span></button>`).join('')}</div>
      <p class="demo-hint">Demo access is preloaded on this device. Changes are saved locally and can be restored from Administrator → Settings.</p>
    </section>
    <div class="grid mt public-details">
      <div class="card rating-card"><div class="eyebrow">COMMUNITY VOICE</div><h2>Good schools listen.</h2><div class="rating-highlight"><div class="rate-avg">${avg.toFixed(1)}</div><div><div class="stars">${star(avg)}</div><div class="muted">${ratingCount()} community reviews</div></div></div>
        ${ratingCatRow('Communication','communication')}${ratingCatRow('Teaching & Support','teaching')}${ratingCatRow('School Environment','environment')}
        <h3 class="mt">Recent feedback</h3>${state.ratings.slice(-3).reverse().map(r=>`<div class="feedback-quote"><b>“${esc(r.feedback)}”</b><small>${esc(r.role)} · ${niceDate(r.date)}</small></div>`).join('')||'<div class="empty">No ratings yet.</div>'}
      </div>
      <div class="card announcements-card"><div class="eyebrow">FROM THE SCHOOL</div><h2>Latest announcements</h2>${pub.map(a=>`<div class="list-item"><div class="grow"><h4>${esc(a.title)}</h4><p>${esc(a.body)}</p><div class="muted mt">Published ${niceDate(a.date)}</div></div></div>`).join('')||'<div class="empty">No public announcements yet.</div>'}<button class="btn" data-action="visitor-login">Explore as a visitor</button></div>
    </div>`;
}

function ratingCatRow(label, key){
  const v = ratingAvg(key);
  return `<div style="margin-top:8px;">
    <div class="row" style="justify-content:space-between;">
      <span class="muted">${label}</span><b>${v.toFixed(1)}/5</b></div>
    <div class="score-bar"><i style="width:${(v/5)*100}%"></i></div></div>`;
}

function loginView(){
  return `
  <div class="auth-wrap">
    <div class="auth-card">
      <h2>Sign in to SchoolNet</h2>
      <p class="muted">Access your school portal.</p>
      <form data-form="login">
        <label>Email</label><input name="email" type="email" required autocomplete="username">
        <label>Password</label><input name="password" type="password" required autocomplete="current-password">
        <div class="mt"><button class="btn primary block" type="submit">Sign in</button></div>
      </form>
      <div class="demo-accounts">
        <b>Demo accounts</b>
        <code>admin@schoolnet.app / admin123</code>
        <code>teacher@schoolnet.app / teacher123</code>
        <code>student@schoolnet.app / student123</code>
        ${state.modules.gc ? '<code>counselor@schoolnet.app / counselor123</code>' : ''}
        <code>general@schoolnet.app / general123</code>
      </div>
      <p class="mt muted">No account yet? <a href="#" data-nav="register">Register here</a></p>
      <p class="mt"><button class="btn block" data-action="visitor-login">Continue as General Visitor</button></p>
    </div>
  </div>`;
}

function registerView(){
  const roleOpts = [
    ['teacher','Teacher'], ['student','Student'],
    ...(state.modules.gc ? [['counselor','Counselor']] : []),
    ['general','General User (Parent / Visitor)']
  ];
  return `
  <div class="auth-wrap">
    <div class="auth-card">
      <h2>Create your SchoolNet account</h2>
      <p class="muted">New registrations are reviewed and approved by the school Administrator before activation.</p>
      <form data-form="register">
        <label>Full name</label><input name="name" required>
        <label>Email</label><input name="email" type="email" required>
        <label>Password</label><input name="password" type="password" required minlength="6">
        <label>I am a…</label>
        <select name="role">${roleOpts.map(o => `<option value="${o[0]}">${o[1]}</option>`).join('')}</select>
        <div class="mt"><button class="btn primary block" type="submit">Submit registration</button></div>
      </form>
      <p class="mt muted">Already approved? <a href="#" data-nav="login">Sign in</a></p>
    </div>
  </div>`;
}

function registerDoneView(){
  return `
  <div class="auth-wrap">
    <div class="auth-card" style="text-align:center;">
      <h2>Registration submitted 🎉</h2>
      <p class="mt">Thank you, <b>${esc(view.params.name || '')}</b>. Your registration is now in the
      Administrator's <b>Pending Approvals</b> queue. You will be able to sign in once it is approved.</p>
      <div class="mt"><button class="btn primary block" data-nav="login">Back to sign in</button></div>
    </div>
  </div>`;
}

/* ============================================================
   ROLE ROUTER
   ============================================================ */
function roleView(u, page){
  switch(page){
    /* --- Administrator --- */
    case 'a-home':        return adminHome();
    case 'a-approvals':   return adminApprovals();
    case 'a-users':       return adminUsers();
    case 'a-announce':    return adminAnnounce();
    case 'a-ratings':     return adminRatings();
    case 'a-settings':    return adminSettings();
    /* --- Teacher --- */
    case 't-home':        return teacherHome(u);
    case 't-classes':     return teacherClassesView(u);
    case 't-assignments': return teacherAssignments(u);
    case 't-attendance':  return teacherAttendance(u);
    case 't-notes':       return teacherNotes(u);
    case 't-messages':    return messagesView(u);
    case 't-notices':     return teacherNotices(u);
    /* --- Student --- */
    case 's-home':        return studentHome(u);
    case 's-timetable':   return studentTimetable();
    case 's-assignments': return studentAssignments(u);
    case 's-messages':    return messagesView(u);
    case 's-rate':        return studentRate(u);
    case 's-gc':          return studentGC(u);
    /* --- Counselor --- */
    case 'c-home':        return counselorHome();
    case 'c-disabled':   return '<div class="alert warn">Guidance &amp; Counseling is disabled by the Administrator. Your counselor account remains active, but case access is unavailable until the module is re-enabled.</div>';
    case 'c-request':     return counselorRequest();
    /* --- General user (logged in) --- */
    case 'g-home':        return generalHome();
    case 'g-ratings':     return generalRatings();
    case 'g-rate':        return studentRate(u);
    default:              return '<div class="empty">Page not found.</div>';
  }
}


/* ============================================================
   ADMINISTRATOR PORTAL
   ============================================================ */
function adminHome(){
  const pending = state.users.filter(u => u.status === 'pending');
  return `
    <div class="section-title">Administrator Dashboard</div>
    <div class="grid">
      <div class="stat"><div class="num">${pending.length}</div><div class="lbl">Pending approvals</div></div>
      <div class="stat"><div class="num">${state.users.filter(u=>u.status==='active').length}</div><div class="lbl">Active users</div></div>
      <div class="stat"><div class="num">${state.announcements.length}</div><div class="lbl">Announcements</div></div>
      <div class="stat"><div class="num">${ratingAvg('overall').toFixed(1)} ★</div><div class="lbl">Avg. overall rating (${ratingCount()} reviews)</div></div>
      <div class="stat"><div class="num">${state.modules.gc ? 'ON' : 'OFF'}</div><div class="lbl">Guidance & Counseling module</div></div>
      <div class="stat"><div class="num">${state.requests.filter(r=>r.status!=='resolved').length}</div><div class="lbl">Open counseling cases</div></div>
    </div>
    ${pending.length ? `<div class="alert warn mt"><b>${pending.length} registration(s) awaiting approval.</b>
      <button class="btn sm warn" data-nav="a-approvals">Review now</button></div>` : ''}
    <div class="card mt">
      <h2>School Workspace</h2>
      <p class="muted">${esc(state.school.name)} · ${esc(state.school.location)} · ${esc(state.school.term)}</p>
      <p class="muted">This workspace is fully configurable under Settings — no single-school branding is hardcoded.</p>
    </div>`;
}

function adminApprovals(){
  const pending = state.users.filter(u => u.status === 'pending');
  return `
    <div class="section-title">Pending Registrations</div>
    ${pending.length ? pending.map(u => `
      <div class="list-item">
        <div class="grow">
          <h4>${esc(u.name)} <span class="badge blue">${esc(u.role)}</span></h4>
          <div class="muted">${esc(u.email)}</div>
        </div>
        <button class="btn success sm" data-action="approve-user" data-id="${u.id}">Approve</button>
        <button class="btn danger sm" data-action="reject-user" data-id="${u.id}">Reject</button>
      </div>`).join('')
    : '<div class="empty">No registrations waiting for approval.</div>'}
    <p class="muted mt">New sign-ups appear here automatically and can only sign in after approval.</p>`;
}

function adminUsers(){
  const roles = ['admin','teacher','student','counselor','general'];
  return `
    <div class="section-title">Users & Roles</div>
    <div class="tbl-wrap"><table class="tbl">
      <thead><tr><th>Name</th><th>Email</th><th>Role</th><th>Status</th><th></th></tr></thead>
      <tbody>${state.users.map(u => `
        <tr>
          <td><b>${esc(u.name)}</b></td>
          <td class="muted">${esc(u.email)}</td>
          <td>
            <select data-role-for="${u.id}" ${u.id===session?'disabled':''}>
              ${roles.map(r => `<option value="${r}" ${u.role===r?'selected':''}>${r[0].toUpperCase()+r.slice(1)}</option>`).join('')}
            </select>
          </td>
          <td><span class="badge ${u.status==='active'?'green':u.status==='pending'?'amber':'red'}">${u.status}</span></td>
          <td class="row">
            ${u.status==='pending' ? `<button class="btn success sm" data-action="approve-user" data-id="${u.id}">Approve</button>` : ''}
            ${u.id!==session && u.status!=='rejected' ? `<button class="btn danger sm" data-action="deactivate-user" data-id="${u.id}">Deactivate</button>` : ''}
            ${u.id!==session ? `<button class="btn sm" data-action="delete-user" data-id="${u.id}">Delete</button>` : ''}
          </td>
        </tr>`).join('')}
      </tbody></table></div>
    <p class="muted mt">Changing a role takes effect on the user's next page visit. Counselor access additionally requires the G&C module to be ON.</p>`;
}

function adminAnnounce(){
  const aud = { public:'Public (General users & visitors)', all:'All school members', students:'Students only', teachers:'Teachers only' };
  return `
    <div class="section-title">School Announcements</div>
    <div class="card">
      <h3>Publish new announcement</h3>
      <form data-form="announce">
        <label>Title</label><input name="title" required>
        <label>Message</label><textarea name="body" required></textarea>
        <label>Audience</label>
        <select name="audience">
          <option value="all">All school members</option>
          <option value="public">Public (General users & visitors)</option>
          <option value="students">Students only</option>
          <option value="teachers">Teachers only</option>
        </select>
        <div class="mt"><button class="btn primary" type="submit">Publish</button></div>
      </form>
    </div>
    ${state.announcements.slice().reverse().map(a => `
      <div class="list-item">
        <div class="grow">
          <h4>${esc(a.title)} <span class="badge gray">${aud[a.audience] || a.audience}</span></h4>
          <p>${esc(a.body)}</p>
          <div class="muted mt">${niceDate(a.date)} · by ${esc(fullName(userById(a.authorId)))}</div>
        </div>
        <button class="btn danger sm" data-action="delete-announce" data-id="${a.id}">Delete</button>
      </div>`).join('')}`;
}

function adminRatings(){
  const cats = [['communication','Communication'],['teaching','Teaching & Support'],['environment','School Environment'],['overall','Overall Experience']];
  return `
    <div class="section-title">Rating Analytics</div>
    <div class="grid">
      ${cats.map(c => `<div class="stat"><div class="num">${ratingAvg(c[0]).toFixed(1)}</div><div class="lbl">${c[1]} (avg)</div></div>`).join('')}
      <div class="stat"><div class="num">${ratingCount()}</div><div class="lbl">Total reviews</div></div>
    </div>
    <div class="card mt">
      <h3>All reviews</h3>
      ${state.ratings.slice().reverse().map(r => `
        <div class="list-item">
          <div class="grow">
            <b>${esc(r.feedback)}</b>
            <div class="muted">${esc(r.role)} · ${niceDate(r.date)}</div>
            <div class="mt">
              <span class="pill">Comm ${r.communication}/5</span>
              <span class="pill">Teaching ${r.teaching}/5</span>
              <span class="pill">Env ${r.environment}/5</span>
              <span class="pill">Overall ${r.overall}/5</span>
            </div>
          </div>
          <button class="btn danger sm" data-action="delete-rating" data-id="${r.id}">Remove</button>
        </div>`).join('') || '<div class="empty">No ratings yet.</div>'}
    </div>`;
}

function adminSettings(){
  const gcOn = state.modules.gc;
  return `
    <div class="section-title">Administrator Settings</div>
    <div class="card">
      <h2>School Profile & Workspace</h2>
      <p class="muted">Configure SchoolNet for <b>any school</b> — branding is never hardcoded.</p>
      <form data-form="school">
        <label>School name</label><input name="name" value="${esc(state.school.name)}" required>
        <label>Location</label><input name="location" value="${esc(state.school.location)}" required>
        <label>Academic term</label><input name="term" value="${esc(state.school.term)}" required>
        <label>Motto</label><input name="motto" value="${esc(state.school.motto)}">
        <div class="mt"><button class="btn primary" type="submit">Save school profile</button></div>
      </form>
    </div>
    <div class="card">
      <h2>Modules</h2>
      <div class="list-item">
        <div class="grow">
          <h4>Guidance & Counseling</h4>
          <p class="muted">When OFF, Guidance & Counseling is hidden from navigation, role switchers, student
          request forms and all routes across the entire app. When ON, counselor case notes and student
          support requests are fully restored.</p>
          <p class="mt"><span class="badge ${gcOn?'green':'red'}">${gcOn ? 'MODULE ON' : 'MODULE OFF'}</span></p>
        </div>
        <label class="switch"><input type="checkbox" data-action="toggle-gc" ${gcOn?'checked':''}><span class="slider"></span></label>
      </div>
    </div>
    <div class="card">
      <h2>Demo Data</h2>
      <p class="muted">Restore the original pre-populated demo dataset (users, classes, announcements, ratings, requests).</p>
      <div class="mt"><button class="btn danger" data-action="reset-demo">Reset Demo Data</button></div>
    </div>`;
}


/* ============================================================
   TEACHER PORTAL
   ============================================================ */
function teacherHome(u){
  const classes = teacherClasses(u.id);
  const myAssigns = state.assignments.filter(a => a.teacherId === u.id);
  const inbox = state.messages.filter(m => m.toId === u.id && !m.read).length;
  return `
    <div class="section-title">Teacher Dashboard</div>
    <div class="grid">
      <div class="stat"><div class="num">${classes.length}</div><div class="lbl">My classes</div></div>
      <div class="stat"><div class="num">${myAssigns.length}</div><div class="lbl">Assignments posted</div></div>
      <div class="stat"><div class="num">${inbox}</div><div class="lbl">Unread messages</div></div>
      <div class="stat"><div class="num">${state.progressNotes.filter(n=>n.teacherId===u.id).length}</div><div class="lbl">Progress notes</div></div>
    </div>
    <div class="card mt">
      <h2>Latest announcements for staff</h2>
      ${visibleAnnouncements(u).slice(-3).reverse().map(a => `
        <div class="list-item"><div class="grow">
          <h4>${esc(a.title)}</h4><p>${esc(a.body)}</p>
          <div class="muted mt">${niceDate(a.date)}</div>
        </div></div>`).join('') || '<div class="empty">No announcements.</div>'}
    </div>`;
}

function teacherClassesView(u){
  const classes = teacherClasses(u.id);
  return `
    <div class="section-title">My Classes & Subjects</div>
    ${classes.map(c => `
      <div class="card">
        <h2>${esc(c.name)}</h2>
        <p class="muted">Subject: ${esc(c.subject)} · ${c.studentIds.length} enrolled student(s)</p>
        <h3 class="mt">Roster</h3>
        ${c.studentIds.map(sid => { const s = userById(sid); return `
          <div class="list-item">
            <div class="grow"><b>${esc(s ? s.name : sid)}</b> <span class="muted">${esc(s ? s.email : '')}</span></div>
            <button class="btn danger sm" data-action="unenroll" data-class="${c.id}" data-id="${sid}">Remove</button>
          </div>`; }).join('') || '<div class="empty">No students enrolled yet.</div>'}
        <form data-form="enroll" data-class="${c.id}" class="row mt">
          <select name="studentId" style="flex:1;min-width:200px;">
            <option value="">Add a student…</option>
            ${state.users.filter(x => x.role==='student' && x.status==='active' && !c.studentIds.includes(x.id))
              .map(x => `<option value="${x.id}">${esc(x.name)}</option>`).join('')}
          </select>
          <button class="btn primary" type="submit">Enroll</button>
        </form>
      </div>`).join('') || '<div class="empty">No classes assigned to you yet. Ask the Administrator to create classes.</div>'}`;
}

function teacherAssignments(u){
  const classes = teacherClasses(u.id);
  const mine = state.assignments.filter(a => a.teacherId === u.id);
  return `
    <div class="section-title">Assignments</div>
    <div class="card">
      <h3>Post a new assignment</h3>
      <form data-form="assignment">
        <label>Title</label><input name="title" required>
        <label>Class</label>
        <select name="classId" ${classes.length?'':'disabled'} required>${classes.map(c => `<option value="${c.id}">${esc(c.name)}</option>`).join('')}</select>
        <label>Due date</label><input name="dueDate" type="date" required>
        <label>Details</label><textarea name="details" required></textarea>
        <div class="mt"><button class="btn primary" type="submit">Post assignment</button></div>
      </form>
    </div>
    ${mine.slice().reverse().map(a => { const c = classById(a.classId); return `
      <div class="list-item">
        <div class="grow">
          <h4>${esc(a.title)} <span class="badge ${a.dueDate < today() ? 'red' : 'blue'}">due ${niceDate(a.dueDate)}</span></h4>
          <p class="muted">${esc(c ? c.name : '')} · ${esc(a.subject)}</p>
          <p>${esc(a.details)}</p>
        </div>
        <button class="btn danger sm" data-action="delete-assignment" data-id="${a.id}">Delete</button>
      </div>`; }).join('') || '<div class="empty">No assignments posted yet.</div>'}`;
}

function teacherAttendance(u){
  const classes = teacherClasses(u.id);
  const sel = view.params.classId && classes.some(c => c.id === view.params.classId) ? view.params.classId : (classes[0] ? classes[0].id : null);
  const date = view.params.date || today();
  if(!sel) return '<div class="section-title">Attendance</div><div class="empty">No classes assigned yet.</div>';
  const c = classById(sel);
  const key = sel + '_' + date;
  const rec = state.attendance[key] || {};
  return `
    <div class="section-title">Attendance — ${esc(c.name)}</div>
    <div class="card row">
      <select data-att-class>${classes.map(x => `<option value="${x.id}" ${x.id===sel?'selected':''}>${esc(x.name)}</option>`).join('')}</select>
      <input type="date" data-att-date value="${date}">
    </div>
    ${c.studentIds.length ? `
    <div class="card">
      <h3>Mark attendance for ${niceDate(date)}</h3>
      ${c.studentIds.map(sid => { const s = userById(sid); const v = rec[sid] || 'present'; return `
        <div class="list-item">
          <div class="grow"><b>${esc(s ? s.name : sid)}</b></div>
          <select data-att-student="${sid}">
            <option value="present" ${v==='present'?'selected':''}>Present</option>
            <option value="absent" ${v==='absent'?'selected':''}>Absent</option>
            <option value="late" ${v==='late'?'selected':''}>Late</option>
          </select>
        </div>`; }).join('')}
      <div class="mt"><button class="btn primary" data-action="save-attendance" data-class="${sel}" data-date="${date}">Save attendance</button></div>
    </div>` : '<div class="empty">No students enrolled in this class.</div>'}`;
}

function teacherNotes(u){
  const classes = teacherClasses(u.id);
  const roster = [];
  classes.forEach(c => c.studentIds.forEach(sid => { if(!roster.some(r => r.sid === sid)) roster.push({ sid, c }); }));
  const mine = state.progressNotes.filter(n => n.teacherId === u.id);
  return `
    <div class="section-title">Student Progress Notes</div>
    <div class="card">
      <h3>Add a progress note</h3>
      <form data-form="note">
        <label>Student</label>
        <select name="studentId">${roster.map(r => { const s = userById(r.sid); return `<option value="${r.sid}">${esc(s ? s.name : r.sid)}</option>`; }).join('')}</select>
        <label>Class</label>
        <select name="classId" ${classes.length?'':'disabled'} required>${classes.map(c => `<option value="${c.id}">${esc(c.name)}</option>`).join('')}</select>
        <label>Note</label><textarea name="note" required placeholder="e.g. Strong participation this week; needs homework follow-up."></textarea>
        <div class="mt"><button class="btn primary" type="submit">Save note</button></div>
      </form>
    </div>
    ${mine.slice().reverse().map(n => { const s = userById(n.studentId); const c = classById(n.classId); return `
      <div class="list-item"><div class="grow">
        <b>${esc(s ? s.name : '')}</b> <span class="muted">${esc(c ? c.name : '')} · ${niceDate(n.date)}</span>
        <p>${esc(n.note)}</p>
      </div>
      <button class="btn danger sm" data-action="delete-note" data-id="${n.id}">Delete</button></div>`; }).join('') || '<div class="empty">No progress notes yet.</div>'}`;
}

function teacherNotices(u){
  return `
    <div class="section-title">Class Notices</div>
    <div class="card">
      <h3>Post a notice to your students</h3>
      <form data-form="notice">
        <label>Title</label><input name="title" required>
        <label>Message</label><textarea name="body" required></textarea>
        <div class="mt"><button class="btn primary" type="submit">Post notice to students</button></div>
      </form>
    </div>
    ${state.announcements.filter(a => a.audience === 'students' && a.authorId === u.id).slice().reverse().map(a => `
      <div class="list-item"><div class="grow">
        <h4>${esc(a.title)}</h4><p>${esc(a.body)}</p>
        <div class="muted mt">${niceDate(a.date)}</div>
      </div>
      <button class="btn danger sm" data-action="delete-announce" data-id="${a.id}">Delete</button></div>`).join('') || '<div class="empty">You have not posted any class notices yet.</div>'}`;
}

/* ============================================================
   MESSAGES (shared by Teacher & Student)
   ============================================================ */
function messagesView(u){
  const threadId = view.params.with;
  const partners = state.users.filter(x => x.status === 'active' && x.id !== u.id &&
    ((u.role === 'student' && (x.role === 'teacher' || x.role === 'admin')) ||
     (u.role === 'teacher' && x.role === 'student')));
  if(threadId){
    const msgs = state.messages.filter(m => (m.fromId === u.id && m.toId === threadId) || (m.fromId === threadId && m.toId === u.id));
    state.messages.forEach(m => { if(m.toId === u.id && m.fromId === threadId) m.read = true; }); save();
    const other = userById(threadId);
    return `
      <div class="section-title">Conversation with ${esc(other ? other.name : '')}</div>
      <div class="card">
        ${msgs.map(m => `
          <div class="list-item" style="${m.fromId===u.id?'background:#eef2ff;':''}">
            <div class="grow"><b>${esc(fullName(userById(m.fromId)))}</b>
              <span class="muted">· ${niceDate(m.date)}</span>
              <p>${esc(m.body)}</p></div>
          </div>`).join('') || '<div class="empty">No messages yet — say hello below.</div>'}
        <form data-form="reply" data-to="${threadId}">
          <textarea name="body" required placeholder="Write a reply…"></textarea>
          <div class="mt row">
            <button class="btn primary" type="submit">Send</button>
            <button class="btn" data-nav="s-messages" data-alt="t-messages" type="button">Back to inbox</button>
          </div>
        </form>
      </div>`;
  }
  const inbox = state.messages.filter(m => m.toId === u.id || m.fromId === u.id)
    .sort((a,b) => b.date.localeCompare(a.date));
  return `
    <div class="section-title">Academic Messages</div>
    <div class="card">
      <h3>New message</h3>
      <form data-form="message">
        <label>To</label>
        <select name="toId">${partners.map(p => `<option value="${p.id}">${esc(p.name)} (${esc(p.role)})</option>`).join('')}</select>
        <label>Subject</label><input name="subject">
        <label>Message</label><textarea name="body" required></textarea>
        <div class="mt"><button class="btn primary" type="submit">Send message</button></div>
      </form>
    </div>
    <div class="card">
      <h3>Inbox</h3>
      ${inbox.map(m => { const otherId = m.fromId === u.id ? m.toId : m.fromId; const unread = m.toId === u.id && !m.read; return `
        <div class="list-item">
          <div class="grow">
            <h4>${unread ? '<span class="badge blue">NEW</span> ' : ''}<a href="#" data-open-thread="${otherId}">${esc(m.subject || '(no subject)')}</a></h4>
            <p>${esc(m.body.slice(0, 120))}${m.body.length > 120 ? '…' : ''}</p>
            <div class="muted mt">${m.fromId === u.id ? 'To' : 'From'} ${esc(fullName(userById(otherId)))} · ${niceDate(m.date)}</div>
          </div>
        </div>`; }).join('') || '<div class="empty">No messages yet.</div>'}
    </div>`;
}


/* ============================================================
   STUDENT PORTAL
   ============================================================ */
function studentHome(u){
  const classes = studentClasses(u.id);
  const assigns = state.assignments.filter(a => classes.some(c => c.id === a.classId));
  return `
    <div class="section-title">Student Dashboard</div>
    <div class="grid">
      <div class="stat"><div class="num">${classes.length}</div><div class="lbl">My classes</div></div>
      <div class="stat"><div class="num">${assigns.length}</div><div class="lbl">Open assignments</div></div>
      <div class="stat"><div class="num">${state.messages.filter(m=>m.toId===u.id && !m.read).length}</div><div class="lbl">Unread messages</div></div>
      ${state.modules.gc ? `<div class="stat"><div class="num">${state.requests.filter(r=>r.studentId===u.id).length}</div><div class="lbl">My support requests</div></div>` : ''}
    </div>
    <div class="card mt">
      <h2>Announcements</h2>
      ${visibleAnnouncements(u).slice().reverse().map(a => `
        <div class="list-item"><div class="grow">
          <h4>${esc(a.title)}</h4><p>${esc(a.body)}</p>
          <div class="muted mt">${niceDate(a.date)}</div>
        </div></div>`).join('') || '<div class="empty">No announcements.</div>'}
    </div>
    <div class="card">
      <h2>Upcoming assignments</h2>
      ${assigns.filter(a => a.dueDate >= today()).map(a => `
        <div class="list-item"><div class="grow">
          <h4>${esc(a.title)}</h4>
          <p class="muted">${esc(a.subject)} · due ${niceDate(a.dueDate)}</p>
          <p>${esc(a.details)}</p>
        </div></div>`).join('') || '<div class="empty">Nothing due. Enjoy! 🎉</div>'}
    </div>`;
}

function studentTimetable(){
  const days = ['Monday','Tuesday','Wednesday','Thursday','Friday'];
  return `
    <div class="section-title">Weekly Timetable</div>
    <div class="tt-grid">
      ${days.map(d => `
        <div class="tt-day">
          <h4>${d}</h4>
          ${state.timetable.filter(t => t.day === d).map(t => `
            <div class="tt-slot"><b>${esc(t.subject)}</b> ${esc(t.time)}<br><span class="muted">${esc(t.teacher)}</span></div>`).join('')
            || '<div class="tt-slot muted">No lessons</div>'}
        </div>`).join('')}
    </div>`;
}

function studentAssignments(u){
  const classes = studentClasses(u.id);
  const assigns = state.assignments.filter(a => classes.some(c => c.id === a.classId)).sort((a,b) => a.dueDate.localeCompare(b.dueDate));
  return `
    <div class="section-title">My Assignments</div>
    ${assigns.map(a => `
      <div class="list-item">
        <div class="grow">
          <h4>${esc(a.title)} <span class="badge ${a.dueDate < today() ? 'red' : a.dueDate === today() ? 'amber' : 'blue'}">due ${niceDate(a.dueDate)}</span></h4>
          <p class="muted">${esc(a.subject)} · ${esc(fullName(userById(a.teacherId)))}</p>
          <p>${esc(a.details)}</p>
        </div>
        <button class="btn sm" data-action="ask-teacher" data-id="${a.teacherId}" data-title="${esc(a.title)}">Ask teacher</button>
      </div>`).join('') || '<div class="empty">No assignments for your classes yet.</div>'}`;
}

function studentRate(u){
  const existing = state.ratings.find(r => r.userId === u.id);
  return `
    <div class="section-title">${u.role==='general'?'Rate the School':'Rate My School'}</div>
    <div class="grid">
      <div class="card">
        <h2>Submit your feedback</h2>
        <form data-form="rating">
          ${[['communication','Communication'],['teaching','Teaching & Support'],['environment','School Environment'],['overall','Overall Experience']].map(c => `
            <label>${c[1]}</label>
            <select name="${c[0]}">${[5,4,3,2,1].map(n => `<option value="${n}" ${existing && Number(existing[c[0]])===n?'selected':''}>${n} — ${['','Poor','Fair','Good','Very good','Excellent'][n]}</option>`).join('')}</select>`).join('')}
          <label>Written feedback</label>
          <textarea name="feedback" required placeholder="Share your experience with the school…">${esc(existing ? existing.feedback : '')}</textarea>
          <div class="mt"><button class="btn primary block" type="submit">${existing?'Update rating':'Submit rating'}</button></div>
        </form>
      </div>
      <div class="card">
        <h2>Current school averages</h2>
        <div class="row" style="align-items:flex-end;">
          <div class="rate-avg">${ratingAvg('overall').toFixed(1)}</div>
          <div><div class="stars">${star(ratingAvg('overall'))}</div>
          <div class="muted">${ratingCount()} reviews</div></div>
        </div>
        ${ratingCatRow('Communication','communication')}
        ${ratingCatRow('Teaching & Support','teaching')}
        ${ratingCatRow('School Environment','environment')}
      </div>
    </div>`;
}

/* ============================================================
   GUIDANCE & COUNSELING — Student side
   ============================================================ */
function studentGC(u){
  if(!state.modules.gc) return '<div class="empty">Guidance & Counseling is currently unavailable. Please contact the school office.</div>';
  const mine = state.requests.filter(r => r.studentId === u.id);
  const cats = ['Academic Stress','Bullying','Personal / Family','Career Guidance','Health & Wellbeing','Other'];
  return `
    <div class="section-title">Guidance & Counseling</div>
    <div class="alert ok">Confidential: only you and the school counselor can see these requests.</div>
    <div class="card">
      <h3>Request support</h3>
      <form data-form="request">
        <label>Category</label>
        <select name="category">${cats.map(c => `<option>${c}</option>`).join('')}</select>
        <label>What's on your mind?</label>
        <textarea name="message" required placeholder="Describe your situation. Everything you write here stays confidential."></textarea>
        <div class="mt"><button class="btn primary" type="submit">Submit confidential request</button></div>
      </form>
    </div>
    <div class="card">
      <h3>My requests</h3>
      ${mine.slice().reverse().map(r => `
        <div class="list-item"><div class="grow">
          <h4>${esc(r.category)} <span class="badge ${r.status==='new'?'blue':r.status==='in-progress'?'amber':'green'}">${r.status}</span></h4>
          <p>${esc(r.message)}</p>
          <div class="muted mt">Submitted ${niceDate(r.date || today())}</div>
          ${r.notes.length ? `<div class="mt"><b>Counselor notes:</b>${r.notes.map(n => `
            <div class="list-item" style="margin-top:6px;"><div class="grow">${esc(n.text)}<div class="muted">${niceDate(n.date)}</div></div></div>`).join('')}</div>` : ''}
          ${r.checkins.length ? `<div class="mt muted"><b>Check-ins:</b> ${r.checkins.map(c => niceDate(c.date)).join(', ')}</div>` : ''}
        </div></div>`).join('') || '<div class="empty">You have not submitted any requests.</div>'}
    </div>`;
}

/* ============================================================
   GUIDANCE & COUNSELING — Counselor side
   ============================================================ */
function counselorHome(){
  if(!state.modules.gc) return '<div class="empty">The Guidance & Counseling module is currently disabled by the Administrator.</div>';
  const reqs = state.requests.slice().reverse();
  const open = reqs.filter(r => r.status !== 'resolved').length;
  return `
    <div class="section-title">Counseling Dashboard</div>
    <div class="grid">
      <div class="stat"><div class="num">${state.requests.length}</div><div class="lbl">Total cases</div></div>
      <div class="stat"><div class="num">${open}</div><div class="lbl">Open cases</div></div>
      <div class="stat"><div class="num">${reqs.filter(r=>r.status==='resolved').length}</div><div class="lbl">Resolved</div></div>
    </div>
    ${reqs.map(r => { const s = userById(r.studentId); return `
      <div class="list-item mt">
        <div class="grow">
          <h4>${esc(r.category)} <span class="badge ${r.status==='new'?'blue':r.status==='in-progress'?'amber':'green'}">${r.status}</span></h4>
          <p><b>Student:</b> ${esc(s ? s.name : 'Unknown')} · Submitted ${niceDate(r.date || today())}</p>
          <p class="muted">${esc(r.message.slice(0, 140))}${r.message.length > 140 ? '…' : ''}</p>
        </div>
        <button class="btn primary sm" data-nav="c-request" data-id="${r.id}">Open case</button>
      </div>`; }).join('') || '<div class="empty">No counseling requests yet.</div>'}`;
}

function counselorRequest(){
  if(!state.modules.gc) return '<div class="empty">The Guidance & Counseling module is currently disabled.</div>';
  const r = state.requests.find(x => x.id === view.params.id);
  if(!r) return '<div class="empty">Case not found.</div>';
  const s = userById(r.studentId);
  return `
    <div class="section-title">Case: ${esc(r.category)}</div>
    <div class="card">
      <p><b>Student:</b> ${esc(s ? s.name + ' (' + s.email + ')' : 'Unknown')}</p>
      <p class="mt"><b>Status:</b> <span class="badge ${r.status==='new'?'blue':r.status==='in-progress'?'amber':'green'}">${r.status}</span></p>
      <label class="mt">Change status</label>
      <select data-req-status="${r.id}">
        ${['new','in-progress','resolved'].map(sv => `<option value="${sv}" ${r.status===sv?'selected':''}>${sv}</option>`).join('')}
      </select>
      <hr class="hr">
      <h3>Student's message</h3>
      <p>${esc(r.message)}</p>
    </div>
    <div class="card">
      <h3>Case notes</h3>
      ${r.notes.map(n => `<div class="list-item"><div class="grow">${esc(n.text)}<div class="muted">${niceDate(n.date)}</div></div></div>`).join('') || '<div class="empty">No notes yet.</div>'}
      <form data-form="case-note" data-id="${r.id}">
        <textarea name="text" required placeholder="Add a confidential case note…"></textarea>
        <div class="mt"><button class="btn primary" type="submit">Add note</button></div>
      </form>
    </div>
    <div class="card">
      <h3>Check-ins</h3>
      ${r.checkins.map(c => `<div class="list-item"><div class="grow"><b>${niceDate(c.date)}</b><p class="muted">${esc(c.note)}</p></div></div>`).join('') || '<div class="empty">No check-ins scheduled yet.</div>'}
      <form data-form="checkin" data-id="${r.id}">
        <label>Date</label><input type="date" name="date" value="${today()}" required>
        <label>Note</label><input name="note" required placeholder="e.g. Follow-up meeting in counselor's office">
        <div class="mt"><button class="btn primary" type="submit">Schedule check-in</button></div>
      </form>
    </div>
    <button class="btn" data-nav="c-home">← Back to dashboard</button>`;
}

/* ============================================================
   GENERAL USER PORTAL (logged-in parents / community)
   ============================================================ */
function generalHome(){
  return `
    <div class="section-title">Welcome to ${esc(state.school.name)}</div>
    <div class="card">
      <h2>Public Information</h2>
      <p><b>Location:</b> ${esc(state.school.location)}</p>
      <p><b>Session:</b> ${esc(state.school.term)}</p>
      <p class="mt"><em>${esc(state.school.motto)}</em></p>
      <p class="mt muted">As a General User you can view public announcements and community ratings.
      Private student records, internal messages and counseling services are restricted to authorized staff and students.</p>
    </div>
    <div class="card">
      <h2>General Updates</h2>
      ${state.announcements.filter(a => a.audience === 'public').slice().reverse().map(a => `
        <div class="list-item"><div class="grow">
          <h4>${esc(a.title)}</h4><p>${esc(a.body)}</p>
          <div class="muted mt">${niceDate(a.date)}</div>
        </div></div>`).join('') || '<div class="empty">No public updates yet.</div>'}
    </div>`;
}

function generalRatings(){
  const avg = ratingAvg('overall');
  return `
    <div class="section-title">Community Ratings</div>
    <div class="card">
      <div class="row" style="align-items:flex-end;">
        <div class="rate-avg">${avg.toFixed(1)}</div>
        <div><div class="stars">${star(avg)}</div>
        <div class="muted">${ratingCount()} community reviews</div></div>
      </div>
      ${ratingCatRow('Communication','communication')}
      ${ratingCatRow('Teaching & Support','teaching')}
      ${ratingCatRow('School Environment','environment')}
    </div>
    <div class="card">
      <h3>What the community says</h3>
      ${state.ratings.slice().reverse().map(r => `
        <div class="list-item"><div class="grow">
          <div class="stars">${star(r.overall)}</div>
          <p class="mt">"${esc(r.feedback)}"</p>
          <div class="muted mt">— ${esc(r.role)} · ${niceDate(r.date)}</div>
        </div></div>`).join('') || '<div class="empty">No ratings yet.</div>'}
    </div>`;
}


/* ============================================================
   EVENT HANDLERS (delegation)
   ============================================================ */
document.addEventListener('click', e => {
  const nav = e.target.closest('[data-nav]');
  if(nav){
    e.preventDefault();
    let page = nav.dataset.nav;
    if(nav.dataset.alt && currentUser() && currentUser().role === 'teacher') page = nav.dataset.alt;
    go(page, nav.dataset.id ? { id: nav.dataset.id } : {});
    return;
  }
  const thread = e.target.closest('[data-open-thread]');
  if(thread){
    e.preventDefault();
    const u = currentUser();
    go(u.role === 'teacher' ? 't-messages' : 's-messages', { with: thread.dataset.openThread });
    return;
  }
  const demo = e.target.closest('[data-demo-role]');
  if(demo){ const role=demo.dataset.demoRole; const email={admin:'admin@schoolnet.app',teacher:'teacher@schoolnet.app',student:'student@schoolnet.app',counselor:'counselor@schoolnet.app',general:'general@schoolnet.app'}[role]; const account=state.users.find(x=>x.email===email&&x.status==='active'); if(account){session=account.id;localStorage.setItem(SES_KEY,account.id);view={page:homeFor(account.role),params:{}};render();} else toast('This demo role is currently unavailable.'); return; }
  const btn = e.target.closest('[data-action]');
  if(!btn) return;
  const a = btn.dataset.action, id = btn.dataset.id;

  switch(a){
    case 'logout': doLogout(); break;
    case 'visitor-login': {
      let g = state.users.find(u => u.role === 'general' && u.status === 'active');
      if(!g){ g = { id:uid(), name:'Guest Visitor', email:'guest@schoolnet.local', password:'', role:'general', status:'active' }; state.users.push(g); save(); }
      session = g.id; localStorage.setItem(SES_KEY, g.id);
      view = { page:'g-home', params:{} }; render(); break;
    }
    case 'approve-user': { const u = userById(id); if(u){ u.status = 'active'; save(); toast(u.name + ' approved and activated.'); render(); } break; }
    case 'reject-user':   { const u = userById(id); if(u){ u.status = 'rejected'; save(); toast('Registration rejected.'); render(); } break; }
    case 'deactivate-user': { const u = userById(id); if(u){ u.status = 'rejected'; save(); toast(u.name + ' deactivated.'); render(); } } break;
    case 'delete-user':
      if(confirm('Delete this user permanently?')){
        state.users = state.users.filter(u => u.id !== id);
        state.classes.forEach(c => c.studentIds = c.studentIds.filter(s => s !== id));
        save(); toast('User deleted.'); render();
      } break;
    case 'delete-announce': state.announcements = state.announcements.filter(x => x.id !== id); save(); toast('Announcement deleted.'); render(); break;
    case 'delete-rating':   state.ratings = state.ratings.filter(x => x.id !== id); save(); toast('Review removed.'); render(); break;
    case 'delete-assignment': state.assignments = state.assignments.filter(x => x.id !== id); save(); toast('Assignment deleted.'); render(); break;
    case 'delete-note':     state.progressNotes = state.progressNotes.filter(x => x.id !== id); save(); toast('Note deleted.'); render(); break;
    case 'unenroll': {
      const c = classById(btn.dataset.class);
      if(c){ c.studentIds = c.studentIds.filter(s => s !== id); save(); toast('Student removed from class.'); render(); }
      break;
    }
    case 'save-attendance': {
      const key = btn.dataset.class + '_' + btn.dataset.date;
      const rec = {};
      document.querySelectorAll('[data-att-student]').forEach(sel => rec[sel.dataset.attStudent] = sel.value);
      state.attendance[key] = rec; save(); toast('Attendance saved for ' + niceDate(btn.dataset.date) + '.');
      break;
    }
    case 'ask-teacher': {
      const u = currentUser();
      go('s-messages', { with: id });
      setTimeout(() => { const ta = document.querySelector('form[data-form="reply"] textarea'); if(ta) ta.value = 'Regarding: ' + (btn.dataset.title || ''); }, 50);
      break;
    }
    case 'reset-demo': resetDemo(); break;
  }
});

/* Change events: selects, toggles, attendance inputs */
document.addEventListener('change', e => {
  const el = e.target;
  if(el.matches('[data-role-for]')){
    const u = userById(el.dataset.roleFor);
    if(u){ u.role = el.value; save(); toast(u.name + ' is now a ' + u.role + '.'); }
    return;
  }
  if(el.matches('[data-action="toggle-gc"]')){
    state.modules.gc = el.checked; save();
    toast('Guidance & Counseling module turned ' + (el.checked ? 'ON' : 'OFF') + '.');
    render(); return;
  }
  if(el.matches('[data-att-class]')){ view.params.classId = el.value; render(); return; }
  if(el.matches('[data-att-date]')){ view.params.date = el.value; render(); return; }
  if(el.matches('[data-att-student]')){ return; /* saved via Save button */ }
  if(el.matches('[data-req-status]')){
    const r = state.requests.find(x => x.id === el.dataset.reqStatus);
    if(r){ r.status = el.value; save(); toast('Case status updated to "' + el.value + '".'); render(); }
  }
});

/* Form submissions */
document.addEventListener('submit', e => {
  const f = e.target.closest('[data-form]');
  if(!f) return;
  e.preventDefault();
  const kind = f.dataset.form;
  const fd = new FormData(f);
  const u = currentUser();

  switch(kind){
    case 'login':
      doLogin(fd.get('email'), fd.get('password')); break;

    case 'register':
      register(fd.get('name'), fd.get('email'), fd.get('password'), fd.get('role')); break;

    case 'school':
      state.school.name = fd.get('name').trim();
      state.school.location = fd.get('location').trim();
      state.school.term = fd.get('term').trim();
      state.school.motto = fd.get('motto').trim();
      save(); toast('School profile saved.'); render(); break;

    case 'announce': {
      state.announcements.push({ id:uid(), title:fd.get('title').trim(), body:fd.get('body').trim(), audience:fd.get('audience'), date:today(), authorId:u.id });
      save(); toast('Announcement published.'); render(); break;
    }
    case 'notice': {
      state.announcements.push({ id:uid(), title:fd.get('title').trim(), body:fd.get('body').trim(), audience:'students', date:today(), authorId:u.id });
      save(); toast('Class notice posted to all students.'); render(); break;
    }
    case 'assignment': {
      const c = classById(fd.get('classId'));
      if(!c || c.teacherId !== u.id){ toast('Select one of your assigned classes first.'); break; }
      state.assignments.push({ id:uid(), title:fd.get('title').trim(), classId:c.id, subject:c.subject, dueDate:fd.get('dueDate'), teacherId:u.id, details:fd.get('details').trim(), created:today() });
      save(); toast('Assignment posted.'); render(); break;
    }
    case 'enroll': {
      const c = classById(f.dataset.class);
      const sid = fd.get('studentId');
      if(c && sid && !c.studentIds.includes(sid)){ c.studentIds.push(sid); save(); toast('Student enrolled.'); render(); }
      else toast('Pick a student to enroll.');
      break;
    }
    case 'note': {
      state.progressNotes.push({ id:uid(), studentId:fd.get('studentId'), classId:fd.get('classId'), note:fd.get('note').trim(), date:today(), teacherId:u.id });
      save(); toast('Progress note saved.'); render(); break;
    }
    case 'message': {
      state.messages.push({ id:uid(), fromId:u.id, toId:fd.get('toId'), subject:(fd.get('subject') || '').trim(), body:fd.get('body').trim(), date:today(), read:false });
      save(); toast('Message sent.'); render(); break;
    }
    case 'reply': {
      const toId = f.dataset.to;
      state.messages.push({ id:uid(), fromId:u.id, toId, subject:'', body:fd.get('body').trim(), date:today(), read:false });
      save(); toast('Reply sent.'); render(); break;
    }
    case 'rating': {
      if(!u || !['student','general'].includes(u.role)){ toast('Rating submission is not available for this account.'); break; }
      const roleLabel = { student:'Student', general:'Parent / Community' }[u.role];
      const rating = { role:roleLabel, communication:+fd.get('communication'), teaching:+fd.get('teaching'), environment:+fd.get('environment'), overall:+fd.get('overall'), feedback:fd.get('feedback').trim(), date:today() };
      const previous = state.ratings.find(r => r.userId === u.id);
      if(previous) Object.assign(previous, rating);
      else state.ratings.push({ id:uid(), userId:u.id, ...rating });
      save(); toast('Thank you! Your rating has been recorded.'); render(); break;
    }
    case 'request': {
      if(!state.modules.gc){ toast('Guidance & Counseling is currently unavailable.'); break; }
      state.requests.push({ id:uid(), studentId:u.id, category:fd.get('category'), message:fd.get('message').trim(), status:'new', notes:[], checkins:[], date:today() });
      save(); toast('Confidential request submitted. The counselor will reach out to you.'); render(); break;
    }
    case 'case-note': {
      const r = state.requests.find(x => x.id === f.dataset.id);
      if(r){ r.notes.push({ id:uid(), text:fd.get('text').trim(), date:today(), authorId:u.id }); save(); toast('Case note added.'); render(); }
      break;
    }
    case 'checkin': {
      const r = state.requests.find(x => x.id === f.dataset.id);
      if(r){ r.checkins.push({ id:uid(), date:fd.get('date'), note:fd.get('note').trim() }); save(); toast('Check-in scheduled.'); render(); }
      break;
    }
  }
});

/* ---------------- Boot ---------------- */
render();
