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
  var revs = all('.reveal');
  if (revs.length) {
    if (still || !('IntersectionObserver' in window)) {
      revs.forEach(function (el) { el.classList.add('is-in'); });
    } else {
      var revObs = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) { entry.target.classList.add('is-in'); revObs.unobserve(entry.target); }
        });
      }, { rootMargin: '0px 0px 40px 0px', threshold: 0.01 });
      revs.forEach(function (el) { revObs.observe(el); });
    }
  }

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
    ['2024', 'B.Tech Begins', 'B.Tech Artificial Intelligence and Data Science', 'Started undergraduate engineering in Artificial Intelligence and Data Science at Kings Engineering College (2024 – 2028).'],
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

  /* ---------- Certificate book (auto-loaded from assets/certificates/) ---------- */
  var CERT_DIR = 'assets/certificates/';
  var CERT_EXT_RE = /\.(png|jpe?g|webp|pdf)$/i;
  var KNOWN_CERTS = {
    'full-stack-developer-1.jpeg': {
      type: 'Certificate of Completion',
      date: 'Apr 2026',
      org: 'CodeAlpha',
      title: 'Full Stack Development Virtual Internship',
      text: 'Completed the CodeAlpha Virtual Internship Program in Full Stack Development (10 Mar 2026 – 10 Apr 2026, Student ID: CA/DF1/6610).',
      tags: ['Full Stack Development', 'CodeAlpha', 'Internship']
    },
    'full-stack-developer-2.jpeg': {
      type: 'Certificate of Internship',
      date: 'Dec 2025',
      org: 'Codec Technologies Pvt. Ltd.',
      title: 'Full Stack Developer Intern',
      text: 'Completed the 1-month AICTE & ICAC approved internship program as Full Stack Developer Intern at Codec Technologies Pvt. Ltd. (30/11/2025 – 30/12/2025).',
      tags: ['Full Stack', 'Codec Technologies', 'AICTE Approved']
    },
    'web-development.jpeg': {
      type: 'Certificate of Internship',
      date: 'Dec 2025',
      org: 'Codec Technologies Pvt. Ltd.',
      title: 'Web Developer Intern',
      text: 'Completed the 2-month AICTE & ICAC approved internship program as Web Developer Intern at Codec Technologies Pvt. Ltd. (15/10/2025 – 15/12/2025).',
      tags: ['Web Development', 'Codec Technologies', 'AICTE Approved']
    },
    'bootstrap.jpeg': {
      type: 'Certificate of Achievement',
      date: 'Dec 2025',
      org: 'CCBP 4.0 Academy · NxtWave',
      title: 'Build Your Own Responsive Website',
      text: 'Successfully completed the Build Your Own Responsive Website course covering Bootstrap and Flexbox (Issued Dec 24, 2025).',
      tags: ['Bootstrap', 'Flexbox', 'Responsive Web']
    },
    'java-developer.jpeg': {
      type: 'Certificate of Completion',
      date: 'Apr 2026',
      org: 'CodeAlpha',
      title: 'Java Programming Virtual Internship',
      text: 'Completed the CodeAlpha Virtual Internship Program in Java Programming (10 Mar 2026 – 10 Apr 2026, Student ID: CA/DF1/32919).',
      tags: ['Java Programming', 'CodeAlpha', 'Internship']
    },
    'certificate-12.png': {
      type: 'Internship Experience',
      date: 'Jan 2027',
      org: 'Codtech IT Solutions Pvt. Ltd.',
      title: 'Java Programming Internship',
      text: 'Successfully completed a 4-week Java Programming internship at Codtech IT Solutions Private Limited (18 Dec 2026 – 15 Jan 2027, Intern ID: CIS1138).',
      tags: ['Java Programming', 'Codtech IT Solutions', '4 Weeks']
    },
    'python-developer.jpeg': {
      type: 'Certificate of Completion',
      date: 'Nov 2025',
      org: 'CodeAlpha',
      title: 'Python Programming Virtual Internship',
      text: 'Completed the CodeAlpha Virtual Internship Program in Python Programming (1 Oct 2025 – 30 Oct 2025, Student ID: CA/SE1/14033).',
      tags: ['Python', 'CodeAlpha', 'Internship']
    },
    'data-science.jpeg': {
      type: 'Certificate of Completion',
      date: 'Dec 2025',
      org: 'CodeAlpha',
      title: 'Data Science Virtual Internship',
      text: 'Completed the CodeAlpha Virtual Internship Program in Data Science (10 Nov 2025 – 10 Dec 2025, Student ID: CA/SE1/4854).',
      tags: ['Data Science', 'CodeAlpha', 'Internship']
    },
    'data-analytics.jpeg': {
      type: 'Certificate of Completion',
      date: 'Jan 2026',
      org: 'CodeAlpha',
      title: 'Data Analytics Virtual Internship',
      text: 'Completed the CodeAlpha Virtual Internship Program in Data Analytics (10 Nov 2025 – 10 Dec 2025, Student ID: CA/SE1/4854).',
      tags: ['Data Analytics', 'CodeAlpha', 'Internship']
    },
    'certificate-11.jpeg': {
      type: 'Certificate of Completion',
      date: 'Mar 2026',
      org: 'CDAC, Chennai · FutureSkills PRIME',
      title: 'Bootcamp on Cloud Computing',
      text: 'Completed the Bootcamp on Cloud Computing conducted by CDAC, Chennai in association with Kings Engineering College under MeitY FutureSkills PRIME (09–13 Mar 2026).',
      tags: ['Cloud Computing', 'CDAC', 'FutureSkills PRIME']
    },
    'codefest-2026.jpeg': {
      type: 'Certificate of Participation',
      date: '2026',
      org: 'Dept. of CSE, IIT (BHU) Varanasi',
      title: 'Codefest’26 — Vista Event',
      text: 'Awarded for participation and performance in the Vista Event of Codefest’26, the annual fest of the Department of Computer Science and Engineering, IIT (BHU) Varanasi.',
      tags: ['Codefest’26', 'Vista Event', 'IIT (BHU) Varanasi']
    },
    'ai-for-education.jpeg': {
      type: 'Certificate of Participation',
      date: 'Jan 2026',
      org: 'Tamizhan Skills',
      title: 'Ideathon 2026 — AI for Education',
      text: 'Participated in Ideathon 2026 held on 24 January 2026, organized by Tamizhan Skills, submitting an innovative idea under the domain of AI for Education.',
      tags: ['Ideathon 2026', 'AI for Education', 'Tamizhan Skills']
    },
    'certificate-13.jpeg': {
      type: 'Certificate of Participation',
      date: 'Oct 2026',
      org: 'CERT-In & ISEA · MeitY',
      title: 'Cyber Hygiene Practices (NCSAM 2026)',
      text: 'Participated in the online quiz on Cyber Hygiene Practices under National Cybersecurity Awareness Month 2026 (Cert No: ISEA/NCSAM/2026/824503).',
      tags: ['Cyber Hygiene', 'CERT-In', 'ISEA · MeitY']
    }
  };
  var KNOWN_ORDER = Object.keys(KNOWN_CERTS);
  var ACRONYMS = { aws: 'AWS', sql: 'SQL', ai: 'AI', ml: 'ML', ui: 'UI', ux: 'UX', api: 'API', pdf: 'PDF', js: 'JS', ts: 'TS', css: 'CSS', html: 'HTML', it: 'IT', erp: 'ERP', db: 'DB', ci: 'CI', cd: 'CD', iot: 'IoT' };

  function titleFromFilename(name) {
    var base = name.replace(/\.[^.]+$/, '').replace(/[_-]+/g, ' ').replace(/\s+/g, ' ').trim();
    return base.split(' ').map(function (w) {
      var low = w.toLowerCase();
      if (ACRONYMS[low]) return ACRONYMS[low];
      return w.charAt(0).toUpperCase() + w.slice(1).toLowerCase();
    }).join(' ') || 'Certificate';
  }

  function buildCertRecord(rawName) {
    var cleanName = rawName.split('/').pop().split('?')[0].split('#')[0];
    try { cleanName = decodeURIComponent(cleanName); } catch (err) {}
    var extMatch = cleanName.match(CERT_EXT_RE);
    if (!extMatch) return null;
    var ext = extMatch[1].toLowerCase();
    var kind = ext === 'pdf' ? 'pdf' : 'image';
    var meta = KNOWN_CERTS[cleanName.toLowerCase()];
    var yearMatch = cleanName.match(/\b(20\d{2})\b/);
    return {
      filename: cleanName,
      type: (meta && meta.type) || (kind === 'pdf' ? 'PDF Certificate' : 'Certificate'),
      date: (meta && meta.date) || (yearMatch ? yearMatch[1] : ext.toUpperCase()),
      org: (meta && meta.org) || 'Saravanan A · Certificates',
      title: (meta && meta.title) || titleFromFilename(cleanName),
      text: (meta && meta.text) || ('Certificate document loaded from assets/certificates/ (' + cleanName + ').'),
      tags: (meta && meta.tags) || [ext.toUpperCase(), 'Certificate'],
      file: CERT_DIR + encodeURIComponent(cleanName),
      kind: kind
    };
  }

  function mergeCertFiles(filenames) {
    var seenFiles = {}, list = [];
    filenames.forEach(function (name) {
      if (typeof name !== 'string' || name.indexOf('..') > -1) return;
      var rec = buildCertRecord(name);
      if (!rec) return;
      var key = rec.filename.toLowerCase();
      if (seenFiles[key]) return;
      seenFiles[key] = true;
      list.push(rec);
    });
    list.sort(function (a, b) {
      var ai = KNOWN_ORDER.indexOf(a.filename.toLowerCase());
      var bi = KNOWN_ORDER.indexOf(b.filename.toLowerCase());
      if (ai !== -1 && bi !== -1) return ai - bi;
      if (ai !== -1) return -1;
      if (bi !== -1) return 1;
      return a.title.localeCompare(b.title);
    });
    return list;
  }

  var certs = mergeCertFiles(KNOWN_ORDER);
  var pg = 0;

  function parseDirectoryListing(htmlText) {
    var doc = new DOMParser().parseFromString(htmlText, 'text/html');
    var links = Array.prototype.slice.call(doc.querySelectorAll('a[href]'));
    var names = [];
    links.forEach(function (a) {
      var href = (a.getAttribute('href') || '').split('?')[0].split('#')[0];
      if (!href || href.endsWith('/') || href.indexOf('..') > -1) return;
      var tail = href.split('/').pop();
      if (CERT_EXT_RE.test(tail)) names.push(tail);
    });
    return names;
  }

  function discoverCertificates() {
    if (typeof fetch !== 'function' || location.protocol === 'file:') return;
    fetch(CERT_DIR, { cache: 'no-store' })
      .then(function (res) {
        if (!res.ok) throw new Error('no-dir');
        var ct = (res.headers.get('content-type') || '').toLowerCase();
        return res.text().then(function (txt) { return { ct: ct, txt: txt }; });
      })
      .then(function (payload) {
        var found = [];
        if (payload.ct.indexOf('json') > -1) {
          var arr = JSON.parse(payload.txt);
          if (Array.isArray(arr)) found = arr;
        } else {
          found = parseDirectoryListing(payload.txt);
        }
        if (found.length) {
          certs = mergeCertFiles(found);
          page(pg);
          return;
        }
        throw new Error('empty-dir');
      })
      .catch(function () {
        fetch(CERT_DIR + 'manifest.json', { cache: 'no-store' })
          .then(function (res) { return res.ok ? res.json() : null; })
          .then(function (data) {
            if (data && Array.isArray(data.files) && data.files.length) {
              certs = mergeCertFiles(data.files);
              page(pg);
            }
          })
          .catch(function () {});
      });
  }

  function setZoom(zoomed) {
    var body = $('cm-body'), zBtn = $('cm-zoom');
    body.classList.toggle('is-zoomed', zoomed);
    if (zBtn) {
      zBtn.setAttribute('aria-pressed', zoomed);
      zBtn.textContent = zoomed ? 'Fit' : 'Zoom';
    }
  }

  function openModal(cert) {
    $('cm-title').textContent = cert.title + ' · ' + cert.org;
    if ($('cm-open')) $('cm-open').href = cert.file;
    var body = $('cm-body'); body.textContent = '';
    setZoom(false);
    if (cert.kind === 'pdf') {
      if ($('cm-zoom')) $('cm-zoom').hidden = true;
      var frame = document.createElement('iframe');
      frame.src = cert.file;
      frame.title = cert.title;
      body.appendChild(frame);
    } else {
      if ($('cm-zoom')) $('cm-zoom').hidden = false;
      var im = new Image();
      im.src = cert.file;
      im.alt = cert.title + ' — ' + cert.org;
      im.onclick = function () { setZoom(!body.classList.contains('is-zoomed')); };
      body.appendChild(im);
    }
    $('cert-modal').hidden = false;
    $('cm-close').focus();
  }
  function closeModal() {
    setZoom(false);
    $('cert-modal').hidden = true;
    $('cm-body').textContent = '';
  }
  if ($('cm-zoom')) $('cm-zoom').onclick = function () { setZoom(!$('cm-body').classList.contains('is-zoomed')); };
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
    var docBtn = $('c-doc-btn'), imgEl = $('c-img'), pdfEl = $('c-pdf-badge'), pdfName = $('c-pdf-name');
    if (c.file) {
      docBtn.hidden = false;
      if (c.kind === 'image') {
        imgEl.hidden = false;
        imgEl.src = c.file;
        imgEl.alt = c.title + ' preview';
        if (pdfEl) pdfEl.hidden = true;
      } else {
        imgEl.hidden = true;
        imgEl.removeAttribute('src');
        if (pdfEl) pdfEl.hidden = false;
        if (pdfName) pdfName.textContent = c.filename;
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
    var next = pg + step;
    if (next < 0 || next > certs.length) return;
    page(next);
    var p = all('.page')[step > 0 ? 1 : 0];
    if (p) { p.classList.remove('turn'); void p.offsetWidth; p.classList.add('turn'); }
  }
  $('cover').onclick = function () { page(1); ($('c-next').disabled ? $('c-prev') : $('c-next')).focus({ preventScroll: true }); };
  $('c-prev').onclick = function () { turn(-1); }; $('c-next').onclick = function () { turn(1); };
  $('certificates').addEventListener('keydown', function (e) {
    if (!$('cert-modal').hidden || !pg) return;
    if (e.key === 'ArrowRight') turn(1);
    else if (e.key === 'ArrowLeft') turn(-1);
  });
  page(0);
  discoverCertificates();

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


  /* ---------- Portfolio AI Assistant (Streaming LLM Backend) ---------- */
  var CHAT_STORAGE_KEY = 'saravanan_ai_chat_v2';
  var WELCOME_MSG = 'Hello! I am Saravanan A.’s portfolio AI assistant. Feel free to ask about his education, technical skills, professional experience, services, Involtrix Technologies, or contact details.';
  var STARTERS = [
    'Who is Saravanan?',
    'What are his technical skills?',
    'Tell me about his professional experience.',
    'What is his role at Involtrix Technologies?',
    'What services does he offer?',
    'How can I contact him?'
  ];

  var chatLog = $('log'), quickBox = $('quick'), chatStatus = $('chat-status'), sendBtn = $('q-send');
  var activeController = null, isStreaming = false, workingApiUrl = null;
  var chatState = loadChatState();

  function loadChatState() {
    try {
      var raw = sessionStorage.getItem(CHAT_STORAGE_KEY);
      if (raw) {
        var parsed = JSON.parse(raw);
        if (parsed && Array.isArray(parsed.messages)) {
          return {
            messages: parsed.messages.slice(-16),
            interactionId: typeof parsed.interactionId === 'string' ? parsed.interactionId : null
          };
        }
      }
    } catch (err) {}
    return { messages: [], interactionId: null };
  }

  function saveChatState() {
    try {
      sessionStorage.setItem(CHAT_STORAGE_KEY, JSON.stringify({
        messages: chatState.messages.slice(-16),
        interactionId: chatState.interactionId || null
      }));
    } catch (err) {}
  }

  function safeUrl(raw) {
    var clean = raw.replace(/[),.;!?]+$/, '');
    if (/^mailto:[^\s@]+@[^\s@]+\.[^\s@]+$/i.test(clean)) return clean;
    if (/^tel:\+?[\d\s()-]{6,}$/i.test(clean)) return clean;
    if (/^https?:\/\/[^\s]+$/i.test(clean)) return clean;
    return null;
  }

  function appendInlineNodes(parent, line) {
    var tokenRe = /(\[([^\]]+)\]\(([^)\s]+)\)|`([^`]+)`|\*\*([^*]+)\*\*|(https?:\/\/[^\s<>"']+|mailto:[^\s<>"']+|tel:\+?[\d()-]+)|([a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}))/g;
    var cursor = 0, m;
    while ((m = tokenRe.exec(line)) !== null) {
      if (m.index > cursor) parent.appendChild(document.createTextNode(line.slice(cursor, m.index)));
      if (m[2] && m[3]) {
        var href = safeUrl(m[3]);
        if (href) {
          var a = make('a', m[2]);
          a.href = href;
          if (/^https?:/i.test(href)) { a.target = '_blank'; a.rel = 'noopener noreferrer'; }
          parent.appendChild(a);
        } else {
          parent.appendChild(document.createTextNode(m[0]));
        }
      } else if (m[4]) {
        parent.appendChild(make('code', m[4]));
      } else if (m[5]) {
        parent.appendChild(make('strong', m[5]));
      } else if (m[6]) {
        var urlHref = safeUrl(m[6]);
        if (urlHref) {
          var trailing = m[6].slice(urlHref.length);
          var link = make('a', urlHref.replace(/^mailto:/i, ''));
          link.href = urlHref;
          if (/^https?:/i.test(urlHref)) { link.target = '_blank'; link.rel = 'noopener noreferrer'; }
          parent.appendChild(link);
          if (trailing) parent.appendChild(document.createTextNode(trailing));
        } else {
          parent.appendChild(document.createTextNode(m[0]));
        }
      } else if (m[7]) {
        var mailLink = make('a', m[7]);
        mailLink.href = 'mailto:' + m[7];
        parent.appendChild(mailLink);
      }
      cursor = m.index + m[0].length;
    }
    if (cursor < line.length) parent.appendChild(document.createTextNode(line.slice(cursor)));
  }

  function renderMarkdown(container, text) {
    container.textContent = '';
    var lines = String(text || '').replace(/\r/g, '').split('\n');
    var listEl = null, paraEl = null;

    function flushPara() { paraEl = null; }
    function flushList() { listEl = null; }

    lines.forEach(function (rawLine) {
      var trimmed = rawLine.trim();
      if (!trimmed) { flushPara(); flushList(); return; }
      var bullet = trimmed.match(/^(?:[-*•]|\d+\.)\s+(.*)$/);
      if (bullet) {
        flushPara();
        if (!listEl) { listEl = document.createElement('ul'); container.appendChild(listEl); }
        var li = document.createElement('li');
        appendInlineNodes(li, bullet[1]);
        listEl.appendChild(li);
        return;
      }
      flushList();
      var heading = trimmed.match(/^#{1,4}\s+(.*)$/);
      var content = heading ? '**' + heading[1] + '**' : trimmed;
      if (!paraEl) {
        paraEl = document.createElement('p');
        container.appendChild(paraEl);
      } else {
        paraEl.appendChild(document.createElement('br'));
      }
      appendInlineNodes(paraEl, content);
    });
  }

  function createBubble(role, text, opts) {
    opts = opts || {};
    var wrap = make('div', '', 'msg ' + (role === 'user' ? 'me' : 'bot') + (opts.error ? ' is-error' : ''));
    wrap.appendChild(make('span', role === 'user' ? 'YOU' : 'AI ASSISTANT', 'msg-meta mono'));
    var body = make('div', '', 'msg-body');
    if (opts.typing) {
      var statusNote = make('span', 'Thinking…', 'typing');
      statusNote.setAttribute('aria-label', 'Generating response');
      body.appendChild(statusNote);
    } else if (role === 'user') {
      body.textContent = text;
    } else {
      renderMarkdown(body, text);
    }
    wrap.appendChild(body);
    chatLog.appendChild(wrap);
    chatLog.scrollTop = chatLog.scrollHeight;
    return { wrap: wrap, body: body };
  }

  function setStatus(label, busy) {
    isStreaming = Boolean(busy);
    if (chatStatus) chatStatus.textContent = label;
    if (sendBtn) sendBtn.textContent = busy ? 'Stop' : 'Send';
  }

  function renderHistory() {
    chatLog.textContent = '';
    createBubble('assistant', WELCOME_MSG);
    chatState.messages.forEach(function (m) {
      createBubble(m.role, m.content);
    });
    if (quickBox) quickBox.hidden = chatState.messages.length > 0;
  }

  function candidateEndpoints() {
    if (workingApiUrl) return [workingApiUrl];
    var list = ['/api/chat'];
    var h = location.hostname;
    if ((h === '127.0.0.1' || h === 'localhost') && location.port && location.port !== '3000') {
      list.push('http://127.0.0.1:3000/api/chat');
    }
    return list;
  }

  async function postToChatEndpoint(payload, signal) {
    var urls = candidateEndpoints();
    var lastErr = null;
    for (var i = 0; i < urls.length; i++) {
      try {
        var res = await fetch(urls[i], {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(payload),
          signal: signal
        });
        if ((res.status === 404 || res.status === 405 || res.status === 501) && i + 1 < urls.length) {
          continue;
        }
        workingApiUrl = urls[i];
        return res;
      } catch (err) {
        lastErr = err;
        if (err && err.name === 'AbortError') throw err;
      }
    }
    throw lastErr || new Error('Unable to reach the AI backend server.');
  }

  async function sendQuestion(questionText, isRetry) {
    var text = String(questionText || '').trim();
    if (!text || isStreaming) return;

    if (!isRetry) {
      chatState.messages.push({ role: 'user', content: text });
      saveChatState();
      createBubble('user', text);
    }
    if (quickBox) quickBox.hidden = true;

    var botBubble = createBubble('assistant', '', { typing: true });
    activeController = new AbortController();
    setStatus('Thinking…', true);

    var accumulated = '';
    var completedNormally = false;

    try {
      var res = await postToChatEndpoint({
        messages: chatState.messages.slice(-16),
        interactionId: chatState.interactionId
      }, activeController.signal);

      if (!res.ok) {
        var errPayload = null;
        try { errPayload = await res.json(); } catch (e) {}
        var msg = (errPayload && errPayload.error) || ('Request failed (' + res.status + ').');
        throw new Error(msg);
      }

      var contentType = (res.headers.get('content-type') || '').toLowerCase();
      if (!res.body || contentType.indexOf('text/event-stream') === -1) {
        var json = await res.json();
        accumulated = (json && (json.reply || json.text)) || '';
        renderMarkdown(botBubble.body, accumulated, false);
        completedNormally = Boolean(accumulated);
      } else {
        var reader = res.body.getReader();
        var decoder = new TextDecoder();
        var sseBuffer = '';
        var currentEvent = 'message';

        setStatus('Responding…', true);
        while (true) {
          var part = await reader.read();
          if (part.done) break;
          sseBuffer += decoder.decode(part.value, { stream: true });
          var lines = sseBuffer.split('\n');
          sseBuffer = lines.pop() || '';
          for (var j = 0; j < lines.length; j++) {
            var line = lines[j].replace(/\r$/, '');
            if (!line) { currentEvent = 'message'; continue; }
            if (line.indexOf('event:') === 0) {
              currentEvent = line.slice(6).trim();
            } else if (line.indexOf('data:') === 0) {
              var rawData = line.slice(5).trim();
              if (!rawData) continue;
              var parsed;
              try { parsed = JSON.parse(rawData); } catch (e) { continue; }
              if (currentEvent === 'delta' && parsed.text) {
                accumulated += parsed.text;
                renderMarkdown(botBubble.body, accumulated, true);
                chatLog.scrollTop = chatLog.scrollHeight;
              } else if (currentEvent === 'done') {
                completedNormally = true;
                if (parsed.interactionId) chatState.interactionId = parsed.interactionId;
              } else if (currentEvent === 'error') {
                throw new Error(parsed.error || 'AI service returned an error.');
              }
            }
          }
        }
        if (accumulated) {
          renderMarkdown(botBubble.body, accumulated, false);
          completedNormally = true;
        }
      }

      if (!accumulated) {
        throw new Error('The AI assistant returned an empty response. Please try again.');
      }

      if (completedNormally) {
        chatState.messages.push({ role: 'assistant', content: accumulated });
        saveChatState();
      }
      setStatus('Ready', false);
    } catch (err) {
      if (err && err.name === 'AbortError') {
        if (accumulated) {
          renderMarkdown(botBubble.body, accumulated);
          chatState.messages.push({ role: 'assistant', content: accumulated });
          saveChatState();
        } else {
          botBubble.wrap.remove();
        }
        setStatus('Ready', false);
        return;
      }
      botBubble.wrap.classList.add('is-error');
      var errText = (err && err.message) || 'Unable to connect to the AI assistant server. Start the backend server (`npm start`) and try again.';
      renderMarkdown(botBubble.body, errText);
      var retryBtn = make('button', 'Retry last question', 'retry-btn mono');
      retryBtn.type = 'button';
      retryBtn.onclick = function () {
        botBubble.wrap.remove();
        sendQuestion(text, true);
      };
      botBubble.wrap.appendChild(retryBtn);
      chatLog.scrollTop = chatLog.scrollHeight;
      setStatus('Unavailable', false);
    } finally {
      activeController = null;
      chatLog.scrollTop = chatLog.scrollHeight;
    }
  }

  function chat(open) {
    $('chat').hidden = !open;
    $('fab').setAttribute('aria-expanded', open);
    (open ? $('q') : $('fab')).focus();
    if (open) chatLog.scrollTop = chatLog.scrollHeight;
  }

  renderHistory();
  STARTERS.forEach(function (t) {
    var b = make('button', t);
    b.type = 'button';
    b.onclick = function () { sendQuestion(t, false); };
    quickBox.appendChild(b);
  });

  if ($('chat-clear')) {
    $('chat-clear').onclick = function () {
      if (activeController) activeController.abort();
      chatState = { messages: [], interactionId: null };
      saveChatState();
      setStatus('Ready', false);
      renderHistory();
      $('q').focus();
    };
  }
  $('fab').onclick = function () { chat($('chat').hidden); };
  $('chat-x').onclick = function () { chat(false); };
  $('ask').addEventListener('submit', function (e) {
    e.preventDefault();
    if (isStreaming && activeController) {
      activeController.abort();
      return;
    }
    var t = $('q').value.trim();
    if (t) {
      $('q').value = '';
      sendQuestion(t, false);
    }
  });
  document.addEventListener('keydown', function (e) {
    if (e.key !== 'Escape') return;
    if (!$('cert-modal').hidden) closeModal();
    else if (!$('chat').hidden) chat(false);
    else if (nav.classList.contains('is-open')) { setMenu(false); menu.focus(); }
  });
})();
