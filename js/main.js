(function () {
  'use strict';
  var $ = function (id) { return document.getElementById(id); };
  var all = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var still = matchMedia('(prefers-reduced-motion: reduce)').matches;
  function make(tag, text, cls) { var e = document.createElement(tag); if (text) e.textContent = text; if (cls) e.className = cls; return e; }

  /* ---------- Menu and current section ---------- */
  var nav = $('nav'), menu = $('menu');
  function setMenu(open) { nav.classList.toggle('is-open', open); menu.setAttribute('aria-expanded', open); menu.textContent = open ? 'Close' : 'Menu'; }
  menu.onclick = function () { setMenu(!nav.classList.contains('is-open')); };
  nav.addEventListener('click', function (e) { if (e.target.closest('a')) setMenu(false); });
  document.addEventListener('click', function (e) {
    if (nav.classList.contains('is-open') && !e.target.closest('.bar')) setMenu(false);
  });
  var marks = all('#nav a, .dots a');
  var seen = new IntersectionObserver(function (list) {
    list.forEach(function (i) {
      if (i.isIntersecting) marks.forEach(function (a) {
        if (a.hash === '#' + i.target.id) a.setAttribute('aria-current', 'true'); else a.removeAttribute('aria-current');
      });
    });
  }, { rootMargin: '-45% 0px -54% 0px' });
  all('main > section').forEach(function (s) { seen.observe(s); });

  /* ---------- Typing effect ---------- */
  var roles = ['Aspiring Full Stack Developer', 'React & Node.js Builder', 'Python & SQL Developer', 'B.Tech AI & Data Science'], r = 0, n = roles[0].length, del = true;
  function type() {
    n += del ? -1 : 1; $('role').textContent = roles[r].slice(0, n);
    var wait = del ? 36 : 75;
    if (!del && n === roles[r].length) { del = true; wait = 2200; }
    else if (del && n === 0) { del = false; r = (r + 1) % roles.length; wait = 250; }
    setTimeout(type, wait);
  }
  if (!still) setTimeout(type, 2500);

  /* ---------- Project 01: STAR Enterprises Billing Preview ---------- */
  function money(v) { return '₹' + Math.round(v).toLocaleString('en-IN'); }
  function runErp() {
    var qty = Math.max(1, parseInt($('c-qty').value, 10) || 1);
    var rate = Math.max(0, parseFloat($('c-rate').value) || 0);
    var gstRate = parseFloat($('c-gst').value) || 0;
    var sub = qty * rate, tax = sub * gstRate / 100, total = sub + tax;
    var stockMap = { O2: 42, CO2: 28, N2: 35, AR: 19 };
    var ctype = $('c-type-sel').value;
    var remaining = Math.max(0, (stockMap[ctype] || 30) - qty);
    $('erp-total').textContent = money(total);
    $('erp-sub').textContent = 'Subtotal ' + money(sub) + ' + GST (' + gstRate + '%) ' + money(tax);
    $('erp-checks').textContent = '';
    [
      ['Cylinder SKU', ctype + ' Cylinder'],
      ['Units billed', qty + ' Nos'],
      ['Remaining stock (sample)', remaining + ' Nos']
    ].forEach(function (row) {
      var li = make('li', row[0]); li.appendChild(make('b', row[1], 'yes')); $('erp-checks').appendChild(li);
    });
  }
  var erpForm = $('erp-demo');
  if (erpForm) {
    erpForm.reset(); runErp();
    erpForm.addEventListener('input', runErp);
    erpForm.addEventListener('submit', function (e) { e.preventDefault(); });
  }

  /* ---------- Project 02: CertVault Preview ---------- */
  var vaultItems = [
    ['Involtrix Offer Letter', 'PDF / IMG', 'Involtrix Technology · 2027'],
    ['Full Stack Certificate', 'PDF', 'Sample Collection Item'],
    ['Cloud Foundations Badge', 'IMG', 'Sample Collection Item']
  ];
  var vFilter = 'all';
  function renderVault() {
    var list = $('vault-list'); if (!list) return;
    list.textContent = '';
    vaultItems.filter(function (item) {
      return vFilter === 'all' || item[1].indexOf(vFilter) > -1;
    }).forEach(function (item) {
      var li = make('li', item[0]);
      li.appendChild(make('b', item[1] + ' · ' + item[2], 'yes'));
      list.appendChild(li);
    });
  }
  all('#vault-demo [data-vfilter]').forEach(function (btn) {
    btn.onclick = function () {
      vFilter = btn.getAttribute('data-vfilter');
      all('#vault-demo [data-vfilter]').forEach(function (b) { b.classList.toggle('active', b === btn); });
      renderVault();
    };
  });
  if ($('vault-backup')) {
    $('vault-backup').onclick = function () {
      $('vault-status').textContent = 'Backup snapshot verified: ' + vaultItems.length + ' metadata records ready for export or restore.';
    };
  }
  renderVault();

  /* ---------- Skill wheel: name, short label, category, text, simpleicon slug ---------- */
  var skills = [
    ['Python', 'PY', 'Programming Languages', 'Backend logic, Flask billing workflows, scripting, and problem solving.', 'python'],
    ['Java', 'JAVA', 'Programming Languages', 'Object-oriented programming and structured software design.', 'openjdk'],
    ['C++', 'C++', 'Programming Languages', 'Core algorithms, data structures, and systems programming.', 'cplusplus'],
    ['JavaScript', 'JS', 'Programming Languages', 'Interactive browser interfaces and full-stack application logic.', 'javascript'],
    ['TypeScript', 'TS', 'Programming Languages', 'Type-safe React and Next.js web application development.', 'typescript'],
    ['HTML5', 'HTML', 'Frontend Development', 'Accessible, semantic document structure for modern web apps.', 'html5'],
    ['CSS3', 'CSS', 'Frontend Development', 'Responsive layouts, Grid, Flexbox, animations, and custom themes.', 'css'],
    ['React.js', 'REACT', 'Frontend Development', 'Component-driven UI architecture and interactive web applications.', 'react'],
    ['Tailwind CSS', 'TW', 'Frontend Development', 'Utility-first styling for fast, consistent responsive interfaces.', 'tailwindcss'],
    ['Vite', 'VITE', 'Frontend Development', 'Fast modern frontend build tooling and development server.', 'vite'],
    ['Node.js', 'NODE', 'Backend Development', 'Server-side JavaScript runtime for scalable APIs and services.', 'nodedotjs'],
    ['Express.js', 'EXP', 'Backend Development', 'Lightweight REST API routing, middleware, and backend endpoints.', 'express'],
    ['MySQL', 'MY', 'Database', 'Relational schema modeling, queries, and backend data persistence.', 'mysql'],
    ['PostgreSQL', 'PG', 'Database', 'Structured relational databases for scalable full-stack apps.', 'postgresql'],
    ['Supabase', 'SUPA', 'Database', 'Managed Postgres, authentication, and real-time backend sync.', 'supabase'],
    ['Git', 'GIT', 'Tools & Platforms', 'Branching, version history, and collaborative source management.', 'git'],
    ['GitHub', 'GH', 'Tools & Platforms', 'Repository hosting, workflows, and project collaboration.', 'github'],
    ['VS Code', 'VS', 'Tools & Platforms', 'Primary development environment for full-stack engineering.', ''],
    ['Linux', 'LNX', 'Tools & Platforms', 'Command-line workflows, environments, and server fundamentals.', 'linux'],
    ['AWS', 'AWS', 'Tools & Platforms', 'Cloud infrastructure fundamentals and deployment services.', ''],
    ['Vercel', 'VCL', 'Tools & Platforms', 'Modern frontend and full-stack web deployment platform.', 'vercel']
  ];
  var at = 0, N = skills.length, orbs = [], cats = [], timer;
  var gridTags = all('.skill-cat-card .tags li');
  function show(i) {
    at = (i + N) % N; var s = skills[at];
    $('s-name').textContent = s[0]; $('s-cat').textContent = s[2]; $('s-text').textContent = s[3];
    orbs.forEach(function (o, k) {
      var d = ((k - at) % N + N) % N; if (d > N / 2) d -= N;
      var a = d * 19 * Math.PI / 180, vis = Math.abs(d) <= 4;
      o.style.setProperty('--x', Math.sin(a).toFixed(3)); o.style.setProperty('--y', (-Math.cos(a)).toFixed(3)); o.style.setProperty('--s', d === 0 ? 1.2 : 1 - Math.abs(d) * 0.06);
      o.style.opacity = vis ? 1 : 0; o.style.visibility = vis ? 'visible' : 'hidden'; o.setAttribute('aria-pressed', d === 0);
    });
    cats.forEach(function (c) { c.setAttribute('aria-pressed', c.textContent === s[2]); });
    gridTags.forEach(function (li) { li.classList.toggle('is-active', li.textContent === s[0]); });
  }
  function stop() { clearInterval(timer); }
  function pick(i) { stop(); show(i); }
  skills.forEach(function (s, i) {
    var o = make('button', '', 'orb'); o.type = 'button'; o.setAttribute('aria-label', s[0]); o.title = s[0];
    if (s[4]) {
      var img = new Image(); img.alt = ''; img.onerror = function () { img.replaceWith(s[1]); };
      img.src = 'https://cdn.simpleicons.org/' + s[4] + '/f5f2ed'; o.appendChild(img);
    } else o.textContent = s[1];
    o.onclick = function () { pick(i); }; $('orbs').appendChild(o); orbs.push(o);
    if (!cats.some(function (c) { return c.textContent === s[2]; })) {
      var c = make('button', s[2]); c.type = 'button'; c.onclick = function () { pick(i); }; $('cats').appendChild(c); cats.push(c);
    }
  });
  gridTags.forEach(function (li) {
    li.setAttribute('tabindex', '0');
    li.setAttribute('role', 'button');
    function selectByName() {
      var idx = skills.findIndex(function (s) { return s[0] === li.textContent; });
      if (idx > -1) pick(idx);
    }
    li.onclick = selectByName;
    li.onkeydown = function (e) { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); selectByName(); } };
  });
  $('s-prev').onclick = function () { pick(at - 1); }; $('s-next').onclick = function () { pick(at + 1); };
  var sx = null; $('wheel').addEventListener('touchstart', function (e) { sx = e.touches[0].clientX; }, { passive: true });
  $('wheel').addEventListener('touchend', function (e) { var d = e.changedTouches[0].clientX - sx; if (Math.abs(d) > 40) pick(at + (d < 0 ? 1 : -1)); });
  $('wheel').addEventListener('pointerenter', stop); $('wheel').addEventListener('focusin', stop);
  show(0); if (!still) timer = setInterval(function () { show(at + 1); }, 2800);

  /* ---------- Education & Journey ---------- */
  var miles = [
    ['2024', 'B.Tech Begins', 'B.Tech Artificial Intelligence and Data Science', 'Started undergraduate engineering in Artificial Intelligence and Data Science at Kings Engineering College, Tamil Nadu, India (2024 – 2028).'],
    ['Code', 'Core Languages', 'Programming & Problem Solving', 'Strengthened fundamentals across Python, Java, C++, JavaScript, and TypeScript while sharpening analytical problem-solving skills.'],
    ['Web', 'Full Stack', 'Frontend, Backend & Databases', 'Built responsive interfaces with HTML5, CSS3, React.js, Tailwind CSS, and Vite alongside Node.js, Express.js, MySQL, PostgreSQL, and Supabase.'],
    ['Builds', 'Projects', 'Practical Software Solutions', 'Created STAR Enterprises (cylinder billing ERP), CertVault (personal certificate manager), and Mayus Boutique (modern e-commerce platform).'],
    ['Involtrix', 'Platform', 'Involtrix Technologies', 'Contributed to the Involtrix Technologies website and business platform and received a Full Stack Development Internship Offer (Jan 2027).'],
    ['2028', 'Graduation', 'Expected Graduation & Career', 'Completing B.Tech AI & Data Science at Kings Engineering College in 2028, actively seeking Full Stack & Software Development internships.']
  ];
  var nodes = miles.map(function (m, i) {
    var b = make('button', '', 'node'); b.type = 'button'; b.appendChild(make('b', m[0])); b.appendChild(document.createTextNode(m[1]));
    b.style.left = (8.3 + i * 16.68) + '%'; b.style.top = (i % 2 ? 9.15 : 4.85) + 'rem';
    b.onclick = function () { mile(i); }; $('nodes').appendChild(b); return b;
  });
  function mile(i) { $('m-year').textContent = miles[i][0]; $('m-title').textContent = miles[i][2]; $('m-text').textContent = miles[i][3]; nodes.forEach(function (b, k) { b.setAttribute('aria-pressed', k === i); }); }
  mile(0);

  /* ---------- Certificate book (only documents supported by uploaded files) ---------- */
  var certs = [
    {
      type: 'Internship Offer Letter',
      date: 'Jan 2027',
      org: 'Involtrix Technology',
      title: 'Full Stack Development Internship',
      text: 'Selected for the Full Stack Development Internship at Involtrix Technology (1 Jan 2027 – 30 Jan 2027, Student ID: INV-INT-2027-0081).',
      tags: ['Full Stack Development', 'Involtrix Technology', 'Verified Document'],
      file: 'assets/certs/involtrix-fullstack-offer.png',
      kind: 'image'
    }
  ];
  var pg = 0;
  function openModal(cert) {
    $('cm-title').textContent = cert.title + ' · ' + cert.org;
    var body = $('cm-body'); body.textContent = '';
    if (cert.kind === 'pdf') {
      var frame = document.createElement('iframe');
      frame.src = cert.file;
      frame.title = cert.title;
      body.appendChild(frame);
    } else {
      var im = new Image();
      im.src = cert.file;
      im.alt = cert.title + ' — ' + cert.org;
      body.appendChild(im);
    }
    $('cert-modal').hidden = false;
    $('cm-close').focus();
  }
  function closeModal() {
    $('cert-modal').hidden = true;
    $('cm-body').textContent = '';
  }
  $('cm-close').onclick = closeModal;
  $('cert-modal').addEventListener('click', function (e) { if (e.target === $('cert-modal')) closeModal(); });

  function page(i) {
    pg = Math.max(0, Math.min(certs.length, i));
    $('cover').hidden = pg > 0; $('spread').hidden = pg === 0; $('c-prev').disabled = pg === 0; $('c-next').disabled = pg === certs.length;
    $('c-next').textContent = pg ? 'Next' : 'Open'; $('c-count').textContent = pg + ' / ' + certs.length;
    if (!pg) return;
    var c = certs[pg - 1];
    $('c-type').textContent = c.type;
    $('c-year').textContent = c.date;
    $('c-org').textContent = c.org;
    $('c-num').textContent = (pg < 10 ? '0' : '') + pg;
    $('c-title').textContent = c.title;
    $('c-text').textContent = c.text;
    $('c-tags').textContent = '';
    c.tags.forEach(function (t) { $('c-tags').appendChild(make('li', t)); });
    var docBtn = $('c-doc-btn'), imgEl = $('c-img');
    if (c.file) {
      docBtn.hidden = false;
      if (c.kind === 'image') {
        imgEl.hidden = false;
        imgEl.src = c.file;
        imgEl.alt = c.title + ' preview';
      } else {
        imgEl.hidden = true;
      }
      docBtn.onclick = function () { openModal(c); };
    } else {
      docBtn.hidden = true;
    }
    var acts = $('c-actions'); acts.textContent = '';
    if (c.file) {
      var prevBtn = make('button', 'Preview Document', 'btn mono');
      prevBtn.type = 'button';
      prevBtn.onclick = function () { openModal(c); };
      acts.appendChild(prevBtn);
      var dl = make('a', 'Open File ↗', 'btn mono');
      dl.href = c.file; dl.target = '_blank'; dl.rel = 'noopener';
      acts.appendChild(dl);
    }
  }
  function turn(step) {
    page(pg + step); var p = all('.page')[step > 0 ? 1 : 0]; p.classList.remove('turn'); void p.offsetWidth; p.classList.add('turn');
  }
  $('cover').onclick = function () { page(1); ($('c-next').disabled ? $('c-prev') : $('c-next')).focus({ preventScroll: true }); };
  $('c-prev').onclick = function () { turn(-1); }; $('c-next').onclick = function () { turn(1); }; page(0);

  /* ---------- Contact ---------- */
  var mail = 'saravanananand326@gmail.com';
  $('copy').onclick = function () {
    var b = this, say = function (t) { b.textContent = t; setTimeout(function () { b.textContent = 'Copy'; }, 2000); };
    if (navigator.clipboard) navigator.clipboard.writeText(mail).then(function () { say('Copied'); }, function () { say('Blocked'); }); else say('Blocked');
  };
  $('mailform').addEventListener('submit', function (e) {
    e.preventDefault();
    var name = $('f-name').value.trim(), sub = $('f-subject').value.trim() || 'Message from your portfolio', body = $('f-msg').value.trim() + '\n\n' + name;
    var q = 'subject=' + encodeURIComponent(sub) + '&body=' + encodeURIComponent(body);
    var s = $('f-status'), a = make('a', 'write it in Gmail');
    a.href = 'https://mail.google.com/mail/?view=cm&fs=1&to=' + mail + '&su=' + encodeURIComponent(sub) + '&body=' + encodeURIComponent(body); a.target = '_blank'; a.rel = 'noopener';
    s.textContent = 'Your email app should open now. Press send there to finish. If nothing opened, '; s.appendChild(a); s.appendChild(document.createTextNode('.'));
    location.href = 'mailto:' + mail + '?' + q;
  });

  /* ---------- Quick answers: fixed replies, no AI service ---------- */
  var answers = [
    [/star|cylinder|billing|erp/i, 'STAR Enterprises is a cylinder billing, inventory, and business management ERP system built with Python, Flask, SQLite, and ReportLab for customer management, stock tracking, and PDF invoicing.'],
    [/certvault|vault|backup/i, 'CertVault is a personal certificate management app featuring organized certificate storage, PDF and image management, metadata tracking, and backup/restore functionality.'],
    [/mayus|boutique|ecommerce|shop/i, 'Mayus Boutique is a modern e-commerce platform with product browsing, an online shopping interface, product management, and responsive design.'],
    [/involtrix|company|hardware|intern|experience/i, 'Involtrix Technologies is a technology company website & business platform (built with Next.js, React, TypeScript, Tailwind CSS, and MySQL) presenting hardware and software services. Saravanan also holds a verified Full Stack Development Internship Offer from Involtrix Technology (Jan 2027).'],
    [/project|work|built|portfolio/i, 'Featured projects: 1) STAR Enterprises (Cylinder Billing ERP), 2) CertVault (Certificate Manager), 3) Mayus Boutique (E-Commerce Platform), and 4) Involtrix Technologies (Company Website & Business Platform).'],
    [/skill|tech|stack|language|react|python|node|sql|aws/i, 'Core skills: Python, Java, C++, JavaScript, TypeScript; HTML5, CSS3, React.js, Tailwind CSS, Vite; Node.js, Express.js; MySQL, PostgreSQL, Supabase; and Git, GitHub, VS Code, Linux, AWS, and Vercel.'],
    [/educat|college|kings|degree|study|2024|2028/i, 'Pursuing B.Tech in Artificial Intelligence and Data Science at Kings Engineering College, Tamil Nadu, India (2024 – 2028).'],
    [/certif|credential|offer/i, 'The interactive Certificate Book displays Saravanan’s uploaded Full Stack Development Internship Offer Letter from Involtrix Technology (Jan 2027), with support for additional certificates as documents are added.'],
    [/contact|email|mail|hire|reach|linkedin|github|instagram|available|job|role/i, 'Saravanan is looking for Full Stack & Software Development internships. Reach out at saravanananand326@gmail.com or connect via GitHub, LinkedIn, or Instagram (@mr_fearlez_22).'],
    [/resume|cv/i, 'You can download or preview Saravanan’s resume PDF from the Hero section or the Contact section.'],
    [/^\s*(hi|hello|hey)\b/i, 'Hello! Ask me about Saravanan’s projects, technical skills, education, Involtrix experience, or contact details.']
  ];
  function add(t, me) { $('log').appendChild(make('p', t, me ? 'me' : '')); $('log').scrollTop = 1e6; }
  function ask(t) {
    var hit = answers.filter(function (a) { return a[0].test(t); })[0]; add(t, true);
    add(hit ? hit[1] : 'Try asking about STAR Enterprises, CertVault, Mayus Boutique, Involtrix Technologies, skills, education, or contact — or email saravanananand326@gmail.com.');
  }
  function chat(open) { $('chat').hidden = !open; $('fab').setAttribute('aria-expanded', open); (open ? $('q') : $('fab')).focus(); }
  add('Hi! Ask me about Saravanan’s projects, skills, education, or contact details.');
  ['What are your top skills?', 'Tell me about STAR Enterprises', 'What is your education?', 'How can I contact you?'].forEach(function (t) { var b = make('button', t); b.type = 'button'; b.onclick = function () { ask(t); }; $('quick').appendChild(b); });
  $('fab').onclick = function () { chat($('chat').hidden); }; $('chat-x').onclick = function () { chat(false); };
  $('ask').addEventListener('submit', function (e) { e.preventDefault(); var t = $('q').value.trim(); if (t) { ask(t); $('q').value = ''; } });
  document.addEventListener('keydown', function (e) {
    if (e.key !== 'Escape') return;
    if (!$('cert-modal').hidden) closeModal();
    else if (!$('chat').hidden) chat(false);
    else if (nav.classList.contains('is-open')) { setMenu(false); menu.focus(); }
  });
})();
