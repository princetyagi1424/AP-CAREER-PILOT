(function () {
  'use strict';

  const KEY = 'ap-career-pilot-v1';
  const ACTION_VERBS = {
    made: 'Built', worked: 'Delivered', did: 'Executed', helped: 'Supported',
    created: 'Engineered', developed: 'Developed', designed: 'Architected',
    used: 'Applied', learned: 'Applied', fixed: 'Resolved', improved: 'Optimized',
    managed: 'Led', wrote: 'Authored', tested: 'Validated', implemented: 'Implemented',
    built: 'Engineered', coded: 'Developed', handled: 'Owned', participated: 'Contributed'
  };
  const TECH = new Set(
    ('java python javascript typescript c++ c# go rust kotlin swift scala php ruby react angular vue node express django flask fastapi spring boot spring postgresql mysql mongodb redis elasticsearch docker kubernetes aws azure gcp git linux sql nosql html css rest graphql kafka spark hadoop tensorflow pytorch machine learning deep learning data structures algorithms system design oops dbms operating systems computer networks ci/cd terraform ansible jenkins next.js nestjs .net flutter dart react native firebase supabase graphql microservices').split(/\s+/)
  );
  const SYN = {
    js: 'javascript', 'c++': 'c++', reactjs: 'react', nodejs: 'node',
    postgres: 'postgresql', k8s: 'kubernetes', ml: 'machine learning',
    dsa: 'data structures', algo: 'algorithms', oop: 'oops', os: 'operating systems',
    cn: 'computer networks', ts: 'typescript'
  };
  const ROLE_PRESETS = {
    'Software Development Engineer': ['java', 'python', 'data structures', 'algorithms', 'system design', 'sql', 'git', 'oops'],
    'SDE Intern': ['data structures', 'algorithms', 'java', 'python', 'sql', 'git'],
    'Frontend Developer': ['javascript', 'typescript', 'react', 'html', 'css', 'git'],
    'Backend Developer': ['java', 'python', 'node', 'sql', 'postgresql', 'rest', 'docker', 'git'],
    'Full Stack Developer': ['javascript', 'react', 'node', 'sql', 'git', 'rest'],
    'Data Analyst': ['python', 'sql', 'excel', 'tableau', 'power bi', 'statistics'],
    'Data Scientist': ['python', 'machine learning', 'sql', 'tensorflow', 'pandas', 'statistics'],
    'Java / Enterprise Developer': ['java', 'spring', 'spring boot', 'sql', 'oops', 'rest'],
    'Core Engineering / GET': ['c++', 'python', 'matlab', 'cad', 'manufacturing'],
    'Campus Fresher / Graduate': ['data structures', 'algorithms', 'oops', 'dbms', 'operating systems', 'computer networks']
  };

  const empty = {
    schemaVersion: 4,
    profile: {
      name: '', email: '', phone: '', location: '', linkedin: '', github: '', portfolio: '',
      target: '', university: '', course: '', branch: '', currentYear: '', graduationYear: '',
      tenth: '', twelfth: '', cgpa: '', cgpaScale: '10', percentage: '', backlogs: '0',
      summary: '', skills: '', experience: '', certs: ''
    },
    education: [],
    projects: [],
    resume: { company: '', targetRole: '', jobDescription: '', compact: false },
    snapshots: []
  };

  const sample = {
    schemaVersion: 4,
    profile: {
      name: 'Aarav Sharma',
      email: 'aarav.sharma@example.edu',
      phone: '+91 98765 43210',
      location: 'Bengaluru, Karnataka',
      linkedin: 'https://linkedin.com/in/aaravsharma',
      github: 'https://github.com/aaravsharma',
      portfolio: '',
      target: 'Software Development Engineer',
      university: 'Indian Institute of Technology, Delhi',
      course: 'B.Tech',
      branch: 'Computer Science & Engineering',
      currentYear: '4th Year',
      graduationYear: '2026',
      tenth: '96',
      twelfth: '94.2',
      cgpa: '8.42',
      cgpaScale: '10',
      percentage: '79.99',
      backlogs: '0',
      summary: 'Final-year CSE student with strong foundations in data structures, algorithms and full-stack development. Seeking SDE roles at product companies.',
      skills: 'Java, Python, C++, JavaScript, TypeScript, React, Node.js, Express, PostgreSQL, MongoDB, Git, Docker, REST APIs, Data Structures, Algorithms, SQL, HTML, CSS, System Design basics',
      experience: 'Teaching Assistant — Data Structures (Aug 2025 – Present)\n• Conducted weekly lab sessions for 60+ second-year students\n• Designed 12 practice problem sets covering trees, graphs and dynamic programming\n\nSummer Intern — Campus Tech Club (May–Jul 2025)\n• Built internal event management portal used by 400+ students\n• Reduced event registration time by about 40% with automated waitlist logic',
      certs: 'NPTEL — Data Structures and Algorithms (Elite, 2025)\nGoogle Cloud Digital Leader (2024)'
    },
    education: [
      { id: 'e1', school: 'IIT Delhi', degree: 'B.Tech CSE', period: '2022 – 2026', score: 'CGPA 8.42 / 10', details: 'DSA, OS, DBMS, CN, Compilers, ML' },
      { id: 'e2', school: 'DPS R.K. Puram', degree: 'Class XII CBSE', period: '2022', score: '94.2%', details: 'PCM + CS' },
      { id: 'e3', school: 'DPS R.K. Puram', degree: 'Class X CBSE', period: '2020', score: '96%', details: '' }
    ],
    projects: [
      {
        id: 'p1', title: 'CampusConnect', period: 'Jan–Apr 2025',
        tech: 'React, Node.js, Express, PostgreSQL, JWT',
        url: 'https://github.com/aaravsharma/campusconnect',
        bullets: '• Built full-stack event management platform for campus clubs with role-based access\n• Implemented real-time waitlist and seat allocation reducing registration conflicts\n• Designed REST APIs and PostgreSQL schema supporting concurrent users in load tests'
      },
      {
        id: 'p2', title: 'AlgoViz', period: 'Sep–Nov 2024',
        tech: 'TypeScript, React, D3.js',
        url: 'https://github.com/aaravsharma/algoviz',
        bullets: '• Created interactive visualizations for sorting, graph and DP algorithms\n• Used by 200+ peers for exam preparation; open-sourced on GitHub\n• Wrote step-by-step complexity analysis for each algorithm'
      },
      {
        id: 'p3', title: 'ExpenseSplit', period: 'May–Jul 2024',
        tech: 'React Native, Firebase',
        url: '',
        bullets: '• Mobile app for splitting group expenses with offline-first sync\n• Implemented debt simplification reducing settlement steps'
      }
    ],
    resume: {
      company: 'Google',
      targetRole: 'Software Development Engineer',
      jobDescription: 'We are looking for a Software Development Engineer skilled in data structures, algorithms, Java or Python, system design basics, SQL, and Git. Experience with React or Node.js is a plus. Strong problem-solving and communication skills required.',
      compact: false
    },
    snapshots: []
  };

  let state = load();

  function load() {
    try {
      const raw = localStorage.getItem(KEY);
      return raw ? normalize(JSON.parse(raw)) : structuredClone(empty);
    } catch (e) {
      return structuredClone(empty);
    }
  }

  function normalize(s) {
    const p = Object.assign({}, empty.profile, (s && s.profile) ? s.profile : {});
    Object.keys(empty.profile).forEach(function (k) {
      p[k] = typeof p[k] === 'string' ? p[k] : '';
    });
    return {
      schemaVersion: 4,
      profile: p,
      education: Array.isArray(s.education) ? s.education.slice(0, 20) : [],
      projects: Array.isArray(s.projects) ? s.projects.slice(0, 30) : [],
      resume: Object.assign({}, empty.resume, s.resume || {}),
      snapshots: Array.isArray(s.snapshots) ? s.snapshots.slice(0, 30) : []
    };
  }

  function save() {
    try {
      localStorage.setItem(KEY, JSON.stringify(state));
      setSave(true);
      return true;
    } catch (e) {
      setSave(false);
      return false;
    }
  }

  function setSave(ok) {
    const el = document.getElementById('saveDot');
    if (!el) return;
    el.textContent = ok ? 'Saved' : '';
    el.className = 'save-dot' + (ok ? ' on' : '');
  }

  function toast(msg) {
    const t = document.getElementById('toast');
    if (!t) return;
    t.textContent = msg;
    t.classList.add('show');
    setTimeout(function () { t.classList.remove('show'); }, 2200);
  }

  function esc(s) {
    return String(s || '').replace(/&/g, '&').replace(/</g, '<').replace(/>/g, '>').replace(/"/g, '"');
  }

  function readiness() {
    const p = state.profile;
    const checks = [
      p.name, p.email, p.university, p.course || p.branch, p.cgpa,
      p.skills, state.education.length, state.projects.length,
      p.summary || p.experience, p.target || state.resume.targetRole
    ];
    return Math.round(checks.filter(Boolean).length / checks.length * 100);
  }

  function sectionOrder(role) {
    const r = (role || '').toLowerCase();
    if (/analyst|data scien|business analyst/.test(r)) return ['summary', 'skills', 'projects', 'certs', 'experience', 'education'];
    if (/intern|fresher|graduate|campus|ninja|digital|mass/.test(r)) return ['summary', 'education', 'skills', 'projects', 'experience', 'certs'];
    if (/frontend|ui|react/.test(r)) return ['summary', 'skills', 'projects', 'experience', 'education', 'certs'];
    return ['summary', 'skills', 'projects', 'experience', 'education', 'certs'];
  }

  function tokens(text) {
    return String(text || '').toLowerCase().replace(/[^a-z0-9+#. ]/g, ' ').split(/\s+/).filter(Boolean);
  }

  function extractKeywords(jd, role) {
    const found = new Set();
    const words = tokens(jd);
    for (let i = 0; i < words.length; i++) {
      let w = words[i];
      if (SYN[w]) w = SYN[w];
      const big = i + 1 < words.length ? w + ' ' + words[i + 1] : '';
      if (TECH.has(w)) found.add(w);
      if (TECH.has(big)) found.add(big);
    }
    const low = String(jd || '').toLowerCase();
    TECH.forEach(function (t) {
      if (t.includes(' ') && low.includes(t)) found.add(t);
    });
    if (!found.size && role && ROLE_PRESETS[role]) {
      ROLE_PRESETS[role].forEach(function (k) { found.add(k); });
    }
    return Array.from(found);
  }

  function profileCorpus() {
    const p = state.profile;
    return [
      p.skills, p.summary, p.experience, p.certs,
      state.projects.map(function (x) { return [x.title, x.tech, x.bullets].join(' '); }).join(' '),
      state.education.map(function (x) { return [x.degree, x.details].join(' '); }).join(' ')
    ].join(' ').toLowerCase();
  }

  function matchScore(jd, role) {
    const keys = extractKeywords(jd, role);
    if (!keys.length) return { score: null, matched: [], missing: [], keys: [] };
    const corp = profileCorpus();
    const matched = [];
    const missing = [];
    keys.forEach(function (k) {
      if (corp.includes(k) || corp.includes(k.replace(/\s+/g, ''))) matched.push(k);
      else missing.push(k);
    });
    return { score: Math.round(matched.length / keys.length * 100), matched: matched, missing: missing, keys: keys };
  }

  function rankProjects(jd, role) {
    const keys = extractKeywords(jd, role);
    if (!keys.length) return state.projects.slice();
    return state.projects.slice().sort(function (a, b) {
      const ta = [a.title, a.tech, a.bullets].join(' ').toLowerCase();
      const tb = [b.title, b.tech, b.bullets].join(' ').toLowerCase();
      const sa = keys.reduce(function (n, k) { return n + (ta.includes(k) ? 1 : 0); }, 0);
      const sb = keys.reduce(function (n, k) { return n + (tb.includes(k) ? 1 : 0); }, 0);
      return sb - sa;
    });
  }

  function skillList(jd, role) {
    const raw = (state.profile.skills || '').split(/[,;]/).map(function (s) { return s.trim(); }).filter(Boolean);
    const keys = extractKeywords(jd, role);
    if (!keys.length) return raw;
    return raw.slice().sort(function (a, b) {
      const al = a.toLowerCase();
      const bl = b.toLowerCase();
      const sa = keys.some(function (k) { return al.includes(k) || k.includes(al); }) ? 1 : 0;
      const sb = keys.some(function (k) { return bl.includes(k) || k.includes(bl); }) ? 1 : 0;
      return sb - sa;
    });
  }

  function eligibility() {
    const p = state.profile;
    const tenth = parseFloat(p.tenth);
    const twelfth = parseFloat(p.twelfth);
    const pct = parseFloat(p.percentage) || (parseFloat(p.cgpa) * (p.cgpaScale === '10' ? 9.5 : 25));
    const backlogs = parseInt(p.backlogs, 10) || 0;
    const checks = [];
    if (!isNaN(tenth)) checks.push({ label: '10th ≥ 60%', ok: tenth >= 60 });
    if (!isNaN(twelfth)) checks.push({ label: '12th ≥ 60%', ok: twelfth >= 60 });
    if (!isNaN(pct)) {
      checks.push({ label: 'Degree % ≥ 60%', ok: pct >= 60 });
      checks.push({ label: 'Degree % ≥ 65%', ok: pct >= 65 });
      checks.push({ label: 'Degree % ≥ 70%', ok: pct >= 70 });
    }
    checks.push({ label: '0 active backlogs', ok: backlogs === 0 });
    return checks;
  }

  function lintResume() {
    const p = state.profile;
    const issues = [];
    if (!p.linkedin) issues.push({ level: 'warn', text: 'Add LinkedIn URL for recruiter checks' });
    if (!p.github) issues.push({ level: 'warn', text: 'Add GitHub URL if you have public projects' });
    if (!state.projects.length) issues.push({ level: 'warn', text: 'Add at least one project' });
    const weak = /\b(made|worked on|did|helped|used)\b/i;
    state.projects.forEach(function (pr) {
      if (weak.test(pr.bullets || '')) {
        issues.push({ level: 'warn', text: 'Weak verbs in project "' + (pr.title || '') + '" — use STAR' });
      }
    });
    const hasNumber = /\d/;
    if (state.projects.some(function (pr) { return pr.bullets && !hasNumber.test(pr.bullets); })) {
      issues.push({ level: 'warn', text: 'Some bullets lack numbers — add only real metrics' });
    }
    if (!p.summary && !p.experience) issues.push({ level: 'warn', text: 'Add a short summary or experience' });
    return issues;
  }

  function enhanceBullet(text) {
    let out = String(text || '');
    Object.keys(ACTION_VERBS).forEach(function (weak) {
      const re = new RegExp('\\b' + weak + '\\b', 'gi');
      out = out.replace(re, ACTION_VERBS[weak]);
    });
    return out;
  }

  function buildResume() {
    const p = state.profile;
    const companyEl = document.getElementById('rsCompany');
    const roleEl = document.getElementById('rsRole');
    const jdEl = document.getElementById('rsJD');
    const company = companyEl ? companyEl.value.trim() : '';
    const role = (roleEl ? roleEl.value.trim() : '') || p.target || '';
    const jd = jdEl ? jdEl.value.trim() : '';
    const compact = !!(document.getElementById('rsCompact') && document.getElementById('rsCompact').checked);

    state.resume = { company: company, targetRole: role, jobDescription: jd, compact: compact };
    save();

    const order = sectionOrder(role + ' ' + company);
    const projects = rankProjects(jd, role);
    const skills = skillList(jd, role);
    const m = matchScore(jd, role);

    const panel = document.getElementById('matchPanel');
    if (panel) {
      panel.style.display = 'block';
      if (m.keys.length) {
        const sc = document.getElementById('matchScore');
        sc.textContent = m.score + '%';
        sc.className = 'score-num ' + (m.score >= 70 ? 'high' : m.score >= 40 ? 'mid' : 'low');
        document.getElementById('matchNote').textContent =
          (company ? company + ' · ' : '') + (role || 'role') + ' · ' +
          m.matched.length + '/' + m.keys.length + ' keywords in profile';
        document.getElementById('matchedTags').innerHTML =
          m.matched.map(function (k) { return '<span class="chip matched">' + esc(k) + '</span>'; }).join('') ||
          '<span class="tiny">None</span>';
        document.getElementById('missingTags').innerHTML =
          m.missing.map(function (k) {
            return '<span class="chip missing" data-skill="' + esc(k) + '">' + esc(k) + ' +</span>';
          }).join('') || '<span class="tiny">None</span>';
      } else {
        document.getElementById('matchScore').textContent = '—';
        document.getElementById('matchScore').className = 'score-num';
        document.getElementById('matchNote').textContent = 'Paste a JD or pick a role for keyword match';
        document.getElementById('matchedTags').innerHTML = '';
        document.getElementById('missingTags').innerHTML = '';
      }
    }

    const eligBox = document.getElementById('eligBox');
    if (eligBox) {
      const checks = eligibility();
      eligBox.innerHTML = checks.length
        ? checks.map(function (c) {
            return '<span class="badge ' + (c.ok ? 'ok' : 'no') + '">' + (c.ok ? '✓' : '✗') + ' ' + esc(c.label) + '</span> ';
          }).join('')
        : '<span class="tiny">Add 10th / 12th / CGPA in Profile for eligibility</span>';
    }

    const lintBox = document.getElementById('lintBox');
    if (lintBox) {
      const issues = lintResume();
      lintBox.innerHTML = issues.length
        ? issues.map(function (i) { return '<div class="lint-item warn">' + esc(i.text) + '</div>'; }).join('')
        : '<div class="lint-item" style="color:var(--good)">No major issues flagged</div>';
    }

    const name = p.name || 'Your Name';
    const contact = [p.email, p.phone, p.location, p.linkedin, p.github, p.portfolio].filter(Boolean).join('  ·  ');

    const blocks = {};
    blocks.summary = p.summary ? '<h3>Summary</h3><p>' + esc(p.summary) + '</p>' : '';
    blocks.skills = skills.length ? '<h3>Skills</h3><p>' + skills.map(esc).join(' · ') + '</p>' : '';
    blocks.projects = projects.length
      ? '<h3>Projects</h3>' + projects.map(function (pr) {
          const bullets = String(pr.bullets || '').split(/\n/).filter(function (l) { return l.trim(); })
            .map(function (l) { return '<li>' + esc(l.replace(/^[•\-]\s*/, '')) + '</li>'; }).join('');
          return '<p><b>' + esc(pr.title) + '</b>' +
            (pr.period ? ' (' + esc(pr.period) + ')' : '') +
            (pr.tech ? '<br><i>' + esc(pr.tech) + '</i>' : '') +
            (pr.url ? '<br>' + esc(pr.url) : '') +
            '</p><ul>' + bullets + '</ul>';
        }).join('')
      : '';
    blocks.experience = p.experience
      ? '<h3>Experience</h3>' + String(p.experience).split(/\n\n+/).map(function (block) {
          const lines = block.split(/\n/);
          const head = lines[0] || '';
          const rest = lines.slice(1).filter(function (l) { return l.trim(); })
            .map(function (l) { return '<li>' + esc(l.replace(/^[•\-]\s*/, '')) + '</li>'; }).join('');
          return '<p><b>' + esc(head) + '</b></p>' + (rest ? '<ul>' + rest + '</ul>' : '');
        }).join('')
      : '';
    blocks.education = (state.education.length ? state.education : []).map(function (e) {
      return '<p><b>' + esc(e.degree) + '</b> — ' + esc(e.school) + ' (' + esc(e.period) + ')' +
        (e.score ? '<br>' + esc(e.score) : '') +
        (e.details ? '<br>' + esc(e.details) : '') + '</p>';
    }).join('');
    if (blocks.education) blocks.education = '<h3>Education</h3>' + blocks.education;
    blocks.certs = p.certs ? '<h3>Certifications</h3><p>' + esc(p.certs).replace(/\n/g, '<br>') + '</p>' : '';

    const preview = document.getElementById('preview');
    if (preview) {
      preview.className = 'resume-sheet' + (compact ? ' compact' : '');
      preview.innerHTML =
        '<h1>' + esc(name) + '</h1><div class="meta">' + esc(contact) + '</div>' +
        order.map(function (k) { return blocks[k] || ''; }).join('');
    }

    renderSnapshots();
    toast('Resume updated' + (company ? ' for ' + company : ''));
  }

  function renderProfile() {
    const p = state.profile;
    document.querySelectorAll('[data-k]').forEach(function (el) {
      el.value = p[el.dataset.k] || '';
    });
    updatePct();
    renderLists();
    const badge = document.getElementById('readyBadge');
    if (badge) badge.textContent = readiness() + '% filled';
  }

  function updatePct() {
    const cgpa = parseFloat(document.getElementById('pfCgpa') && document.getElementById('pfCgpa').value);
    const scale = parseFloat(document.getElementById('pfScale') && document.getElementById('pfScale').value) || 10;
    const pctEl = document.getElementById('pfPct');
    if (pctEl && !isNaN(cgpa) && scale > 0) {
      const pct = scale === 10 ? (cgpa * 9.5).toFixed(1) : ((cgpa / scale) * 100).toFixed(1);
      pctEl.value = pct;
      state.profile.percentage = pct;
    }
  }

  function renderLists() {
    const pl = document.getElementById('projList');
    if (pl) {
      pl.innerHTML = state.projects.length
        ? state.projects.map(function (pr, i) {
            return '<div class="card" style="padding:10px;margin-bottom:8px">' +
              '<div style="display:flex;justify-content:space-between;gap:8px">' +
              '<div style="min-width:0"><b style="font-size:13px">' + esc(pr.title) + '</b>' +
              '<div class="tiny">' + esc(pr.period) + ' · ' + esc(pr.tech) + '</div>' +
              '<pre style="margin:6px 0 0;white-space:pre-wrap;font:12px var(--font);color:var(--text2)">' +
              esc(pr.bullets) + '</pre></div>' +
              '<div style="display:flex;flex-direction:column;gap:4px">' +
              '<button class="btn btn-ghost btn-sm" data-enhance="' + i + '" type="button">STAR</button>' +
              '<button class="btn btn-ghost btn-sm" data-rm-proj="' + i + '" type="button">✕</button>' +
              '</div></div></div>';
          }).join('')
        : '<p class="tiny">No projects yet.</p>';
    }
    const el = document.getElementById('eduList');
    if (el) {
      el.innerHTML = state.education.length
        ? state.education.map(function (e, i) {
            return '<div class="card" style="padding:10px;margin-bottom:8px">' +
              '<div style="display:flex;justify-content:space-between">' +
              '<div><b style="font-size:13px">' + esc(e.degree) + '</b>' +
              '<div class="tiny">' + esc(e.school) + ' · ' + esc(e.period) + ' · ' + esc(e.score) + '</div></div>' +
              '<button class="btn btn-ghost btn-sm" data-rm-edu="' + i + '" type="button">✕</button></div></div>';
          }).join('')
        : '';
    }
  }

  function renderHome() {
    const s = readiness();
    const hs = document.getElementById('homeScore');
    const hb = document.getElementById('homeBar');
    if (hs) hs.textContent = s + '%';
    if (hb) hb.style.width = s + '%';
    const p = state.profile;
    const snap = document.getElementById('homeSnap');
    if (snap) {
      snap.innerHTML = [
        ['Name', p.name], ['College', p.university],
        ['CGPA', p.cgpa ? p.cgpa + ' / ' + (p.cgpaScale || 10) : ''],
        ['Target', p.target], ['Projects', String(state.projects.length)],
        ['Skills', p.skills ? p.skills.split(/[,;]/).filter(function (x) { return x.trim(); }).length + ' listed' : '']
      ].map(function (row) {
        return '<div style="display:flex;justify-content:space-between;padding:6px 0;border-bottom:1px solid var(--border);font-size:13px">' +
          '<span class="muted">' + row[0] + '</span><b>' + esc(row[1] || '—') + '</b></div>';
      }).join('');
    }
  }

  function renderSnapshots() {
    const box = document.getElementById('snapList');
    if (!box) return;
    if (!state.snapshots.length) {
      box.innerHTML = '<p class="tiny">No saved company versions yet.</p>';
      return;
    }
    box.innerHTML = state.snapshots.map(function (s, i) {
      return '<div class="snap-item"><span><b>' + esc(s.name) + '</b> <span class="tiny">' +
        esc(s.company) + ' · ' + esc(s.role) + '</span></span>' +
        '<span><button class="btn btn-ghost btn-sm" data-load-snap="' + i + '" type="button">Load</button>' +
        '<button class="btn btn-ghost btn-sm" data-del-snap="' + i + '" type="button">✕</button></span></div>';
    }).join('');
  }

  function go(page) {
    document.querySelectorAll('.page').forEach(function (p) {
      p.classList.toggle('active', p.dataset.page === page);
    });
    document.querySelectorAll('.tab').forEach(function (t) {
      t.classList.toggle('active', t.dataset.page === page);
    });
    const mob = document.getElementById('mobileNav');
    if (mob) mob.classList.remove('open');
    if (page === 'profile') renderProfile();
    if (page === 'home') renderHome();
    if (page === 'resume') {
      const c = document.getElementById('rsCompany');
      const r = document.getElementById('rsRole');
      const j = document.getElementById('rsJD');
      const k = document.getElementById('rsCompact');
      if (c) c.value = state.resume.company || '';
      if (r) r.value = state.resume.targetRole || state.profile.target || '';
      if (j) j.value = state.resume.jobDescription || '';
      if (k) k.checked = !!state.resume.compact;
      renderSnapshots();
    }
  }

  function loadSample() {
    if (state.profile.name && !confirm('Replace current profile with the sample student?')) return;
    state = structuredClone(sample);
    save();
    toast('Sample profile loaded');
    go('resume');
    buildResume();
  }

  document.addEventListener('click', function (e) {
    const pageBtn = e.target.closest('[data-page]');
    if (pageBtn) { go(pageBtn.dataset.page); return; }

    const acc = e.target.closest('.acc-head');
    if (acc) {
      const item = acc.closest('.acc-item');
      const open = item.classList.contains('open');
      item.parentElement.querySelectorAll('.acc-item').forEach(function (i) { i.classList.remove('open'); });
      if (!open) item.classList.add('open');
      return;
    }

    if (e.target.closest('#btnBuild')) { buildResume(); return; }
    if (e.target.closest('#btnPrint')) { window.print(); return; }
    if (e.target.closest('#btnSample') || e.target.closest('#btnSample2')) { loadSample(); return; }

    if (e.target.closest('#btnSaveSnap')) {
      const company = (document.getElementById('rsCompany') || {}).value || '';
      const role = (document.getElementById('rsRole') || {}).value || '';
      const name = prompt('Snapshot name', (company || 'Company') + ' ' + (role || 'Role'));
      if (!name) return;
      state.snapshots.unshift({
        id: crypto.randomUUID(),
        name: name,
        company: company,
        role: role,
        jobDescription: (document.getElementById('rsJD') || {}).value || '',
        compact: !!(document.getElementById('rsCompact') || {}).checked
      });
      state.snapshots = state.snapshots.slice(0, 30);
      save();
      renderSnapshots();
      toast('Snapshot saved');
      return;
    }

    const loadSnap = e.target.closest('[data-load-snap]');
    if (loadSnap) {
      const s = state.snapshots[+loadSnap.dataset.loadSnap];
      if (!s) return;
      document.getElementById('rsCompany').value = s.company || '';
      document.getElementById('rsRole').value = s.role || '';
      document.getElementById('rsJD').value = s.jobDescription || '';
      if (document.getElementById('rsCompact')) document.getElementById('rsCompact').checked = !!s.compact;
      buildResume();
      return;
    }
    const delSnap = e.target.closest('[data-del-snap]');
    if (delSnap) {
      state.snapshots.splice(+delSnap.dataset.delSnap, 1);
      save();
      renderSnapshots();
      return;
    }

    if (e.target.closest('#addProj')) {
      const title = prompt('Project title');
      if (!title) return;
      state.projects.push({
        id: crypto.randomUUID(),
        title: title,
        period: prompt('Period (e.g. Jan–Apr 2025)') || '',
        tech: prompt('Tech stack') || '',
        url: prompt('GitHub / live URL (optional)') || '',
        bullets: prompt('Bullets (one per line)') || ''
      });
      save();
      renderLists();
      toast('Project added');
      return;
    }

    const enhance = e.target.closest('[data-enhance]');
    if (enhance) {
      const i = +enhance.dataset.enhance;
      if (!state.projects[i]) return;
      state.projects[i].bullets = enhanceBullet(state.projects[i].bullets);
      save();
      renderLists();
      toast('Bullets enhanced (verbs only)');
      return;
    }

    if (e.target.closest('#addEdu')) {
      const school = prompt('School / University');
      if (!school) return;
      state.education.push({
        id: crypto.randomUUID(),
        school: school,
        degree: prompt('Degree') || '',
        period: prompt('Period') || '',
        score: prompt('Score / CGPA') || '',
        details: ''
      });
      save();
      renderLists();
      return;
    }

    const rp = e.target.closest('[data-rm-proj]');
    if (rp) { state.projects.splice(+rp.dataset.rmProj, 1); save(); renderLists(); return; }
    const re = e.target.closest('[data-rm-edu]');
    if (re) { state.education.splice(+re.dataset.rmEdu, 1); save(); renderLists(); return; }

    const miss = e.target.closest('.chip.missing');
    if (miss) {
      const skill = miss.dataset.skill;
      if (!skill) return;
      if (!confirm('Add "' + skill + '" only if you actually know it?')) return;
      const cur = (state.profile.skills || '').trim();
      state.profile.skills = cur ? cur.replace(/[,;\s]+$/, '') + ', ' + skill : skill;
      save();
      buildResume();
      toast('Skill added');
      return;
    }

    if (e.target.closest('#btnOutreach')) {
      const p = state.profile;
      const co = (document.getElementById('outCompany') || {}).value || '[Company]';
      const role = p.target || state.resume.targetRole || 'SDE';
      const proj = state.projects[0] ? state.projects[0].title : 'my project';
      const draft = document.getElementById('outDraft');
      if (draft) {
        draft.value =
          'Hi,\n\nI\'m ' + (p.name || '[Name]') + ', a ' + (p.currentYear || 'final-year') + ' ' +
          (p.course || 'B.Tech') + ' student at ' + (p.university || '[College]') +
          '. I\'m preparing for ' + role + ' roles and noticed openings at ' + co +
          '.\n\nI recently worked on ' + proj +
          '. I would appreciate a referral or any guidance if you think I am a fit.\n\nHappy to share my resume.\n\nThanks,\n' +
          (p.name || '') + (p.linkedin ? '\n' + p.linkedin : '');
      }
      return;
    }

    if (e.target.closest('#btnPitch')) {
      const p = state.profile;
      const skills = (p.skills || '').split(/[,;]/).map(function (s) { return s.trim(); }).filter(Boolean).slice(0, 4).join(', ');
      const p1 = state.projects[0];
      const p2 = state.projects[1];
      const draft = document.getElementById('pitchDraft');
      if (draft) {
        draft.value =
          'Tell me about yourself (60–90 sec)\n\n' +
          'I\'m ' + (p.name || '[Name]') + ', a ' + (p.currentYear || 'final-year') + ' ' +
          (p.course || 'B.Tech') + ' ' + (p.branch || 'CSE') + ' student at ' +
          (p.university || '[College]') +
          (p.cgpa ? ' with a CGPA of ' + p.cgpa + '/' + (p.cgpaScale || 10) : '') + '.\n\n' +
          'I focus on ' + (skills || '[your skills]') + '.\n\n' +
          (p1 ? 'In ' + p1.title + ', I ' + String(p1.bullets || '').split('\n')[0].replace(/^[•\-]\s*/, '') + '.\n' : '') +
          (p2 ? 'I also worked on ' + p2.title + ' using ' + (p2.tech || 'relevant tech') + '.\n' : '') +
          '\nI\'m looking for a ' + (p.target || 'SDE') + ' role where I can contribute and keep learning.\n\n' +
          '(Edit this. Use only facts you can defend in an interview.)';
      }
      return;
    }

    if (e.target.closest('#btnPortfolio')) {
      const p = state.profile;
      const projects = state.projects.map(function (pr) {
        return '<article style="border:1px solid #e5e7eb;padding:14px;margin:10px 0;border-radius:8px">' +
          '<h3 style="margin:0 0 4px;font-size:16px">' + esc(pr.title) + '</h3>' +
          '<p style="color:#6b7280;font-size:13px;margin:0">' + esc(pr.period) +
          (pr.tech ? ' · ' + esc(pr.tech) : '') + '</p>' +
          '<pre style="white-space:pre-wrap;font:13px system-ui;margin:8px 0 0">' + esc(pr.bullets) + '</pre>' +
          (pr.url ? '<a href="' + esc(pr.url) + '">' + esc(pr.url) + '</a>' : '') +
          '</article>';
      }).join('');
      const html = '<!doctype html><html lang="en"><head><meta charset="UTF-8">' +
        '<meta name="viewport" content="width=device-width,initial-scale=1">' +
        '<title>' + esc(p.name || 'Portfolio') + '</title></head>' +
        '<body style="font-family:system-ui;max-width:680px;margin:40px auto;padding:0 16px;color:#111827;line-height:1.5">' +
        '<h1 style="font-size:1.75rem;margin-bottom:4px">' + esc(p.name || 'Portfolio') + '</h1>' +
        '<p style="color:#6b7280">' + esc([p.target, p.university, p.location].filter(Boolean).join(' · ')) + '</p>' +
        (p.summary ? '<h2 style="font-size:1.1rem;margin-top:24px">About</h2><p>' + esc(p.summary) + '</p>' : '') +
        (p.skills ? '<h2 style="font-size:1.1rem;margin-top:24px">Skills</h2><p>' + esc(p.skills) + '</p>' : '') +
        '<h2 style="font-size:1.1rem;margin-top:24px">Projects</h2>' + (projects || '<p>No projects listed.</p>') +
        '<p style="margin-top:40px;font-size:12px;color:#9ca3af">Generated with AP CareerPilot</p></body></html>';
      const a = document.createElement('a');
      a.href = URL.createObjectURL(new Blob([html], { type: 'text/html' }));
      a.download = 'portfolio.html';
      a.click();
      return;
    }

    if (e.target.closest('#btnExport')) {
      const a = document.createElement('a');
      a.href = URL.createObjectURL(new Blob([JSON.stringify(state, null, 2)], { type: 'application/json' }));
      a.download = 'careerpilot-backup.json';
      a.click();
      return;
    }

    if (e.target.closest('#btnClear')) {
      if (!confirm('Delete all local CareerPilot data on this device?')) return;
      state = structuredClone(empty);
      save();
      toast('Cleared');
      go('home');
      return;
    }

    if (e.target.closest('#menuBtn')) {
      document.getElementById('mobileNav').classList.toggle('open');
    }
  });

  const importFile = document.getElementById('importFile');
  if (importFile) {
    importFile.addEventListener('change', function (e) {
      const f = e.target.files && e.target.files[0];
      if (!f) return;
      const reader = new FileReader();
      reader.onload = function () {
        try {
          state = normalize(JSON.parse(reader.result));
          save();
          toast('Imported');
          go('home');
        } catch (err) {
          toast('Invalid file');
        }
      };
      reader.readAsText(f);
      e.target.value = '';
    });
  }

  document.querySelectorAll('[data-k]').forEach(function (el) {
    el.addEventListener('input', function () {
      state.profile[el.dataset.k] = el.value;
      if (el.dataset.k === 'cgpa' || el.dataset.k === 'cgpaScale') updatePct();
      save();
      const badge = document.getElementById('readyBadge');
      if (badge) badge.textContent = readiness() + '% filled';
    });
  });

  go('resume');
})();
