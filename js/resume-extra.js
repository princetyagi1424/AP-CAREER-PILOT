(function () {
  'use strict';

  const DSA_TOPICS = [
    'Arrays & Hashing', 'Two Pointers', 'Sliding Window', 'Stack', 'Binary Search',
    'Linked List', 'Trees', 'Tries', 'Heap / Priority Queue', 'Backtracking',
    'Graphs (BFS/DFS)', 'Dynamic Programming (1D)', 'Dynamic Programming (2D)',
    'Greedy', 'Intervals', 'Bit Manipulation', 'Math & Geometry', 'System Design basics'
  ];
  const INTERVIEW_QA = [
    { q: 'Tell me about yourself', a: 'Use the Pitch tool. Structure: education → skills → 1–2 projects → goal. Under 90 seconds. Only profile facts.' },
    { q: 'Why this company?', a: '1–2 real reasons: product, stack, role fit. Avoid generic praise.' },
    { q: 'Explain a project', a: 'STAR: Situation, Task, Action, Result. Cover stack, your part, one challenge, real outcome.' },
    { q: 'Where do you see yourself in 5 years?', a: 'Honest growth: stronger engineering, ownership, mentoring. Tie to the role family.' },
    { q: 'Strengths and weaknesses', a: 'Strength from projects. Weakness you are improving with concrete practice.' },
    { q: 'Any questions for us?', a: 'Team structure, onboarding, stack choices, or success in 6 months.' }
  ];
  const COMPANY_TIPS = [
    { name: 'TCS / Infosys / Wipro (mass)', tip: 'Education early. One page. Clear CGPA. Aptitude + basic coding.' },
    { name: 'TCS Digital / Ninja', tip: 'Stronger coding focus. DSA projects help. Education → Skills → Projects order.' },
    { name: 'Google / Microsoft / Amazon', tip: 'DSA depth + design awareness. Lead with Skills and Projects. Real metrics only.' },
    { name: 'Amazon', tip: 'Leadership Principles in behavioral. Prepare STAR stories. Ownership focus.' },
    { name: 'Flipkart / Zomato / Swiggy', tip: 'Product sense helps. Backend/scale projects score well.' },
    { name: 'Accenture / Cognizant / Capgemini', tip: 'Clean academics, communication, basic technicals.' }
  ];
  const JOB_STAGES = ['Wishlist', 'Applied', 'OA / Test', 'Interview', 'Offer', 'Rejected'];

  function copyText(text) {
    if (!text) { if (typeof toast === 'function') toast('Nothing to copy'); return; }
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(function () { toast('Copied'); }).catch(function () { fallbackCopy(text); });
    } else fallbackCopy(text);
  }
  function fallbackCopy(text) {
    const ta = document.createElement('textarea');
    ta.value = text; document.body.appendChild(ta); ta.select();
    try { document.execCommand('copy'); toast('Copied'); } catch (e) { toast('Copy failed'); }
    document.body.removeChild(ta);
  }

  function showPrep(name) {
    document.querySelectorAll('[data-prep]').forEach(function (t) {
      t.classList.toggle('active', t.dataset.prep === name);
    });
    document.querySelectorAll('[data-prep-panel]').forEach(function (p) {
      p.style.display = p.getAttribute('data-prep-panel') === name ? 'block' : 'none';
    });
    if (name === 'interview') renderInterview();
    if (name === 'dsa') renderDsa();
    if (name === 'tracker') renderJobs();
    if (name === 'companies') renderCompanyTips();
  }

  function renderInterview() {
    const box = document.getElementById('interviewBank');
    if (!box) return;
    box.innerHTML = INTERVIEW_QA.map(function (item, i) {
      return '<div class="qa-item"><button class="qa-q" type="button" data-qa-toggle="' + i + '">' + esc(item.q) + '</button><div class="qa-a">' + esc(item.a) + '</div></div>';
    }).join('');
  }
  function renderDsa() {
    const box = document.getElementById('dsaList');
    if (!box || typeof state === 'undefined') return;
    if (!state.dsaChecks) state.dsaChecks = {};
    box.innerHTML = DSA_TOPICS.map(function (t) {
      return '<label class="check-row"><input type="checkbox" data-dsa="' + esc(t) + '"' + (state.dsaChecks[t] ? ' checked' : '') + '><span>' + esc(t) + '</span></label>';
    }).join('');
  }
  function renderCompanyTips() {
    const box = document.getElementById('companyTips');
    if (!box) return;
    box.innerHTML = COMPANY_TIPS.map(function (c) {
      return '<div class="tip-card"><b>' + esc(c.name) + '</b>' + esc(c.tip) + '</div>';
    }).join('');
  }
  function renderJobs() {
    const board = document.getElementById('jobBoard');
    if (!board || typeof state === 'undefined') return;
    if (!state.applications) state.applications = [];
    board.innerHTML = JOB_STAGES.map(function (stage) {
      const jobs = state.applications.filter(function (j) { return j.stage === stage; });
      return '<div class="kanban-col"><h4>' + esc(stage) + ' (' + jobs.length + ')</h4>' +
        jobs.map(function (j) {
          return '<div class="job-chip"><b>' + esc(j.company) + '</b>' + esc(j.role) +
            '<select data-job-stage="' + esc(j.id) + '">' +
            JOB_STAGES.map(function (s) {
              return '<option value="' + esc(s) + '"' + (s === j.stage ? ' selected' : '') + '>' + esc(s) + '</option>';
            }).join('') + '</select>' +
            '<button class="btn btn-ghost btn-sm" data-del-job="' + esc(j.id) + '" type="button" style="margin-top:4px">Remove</button></div>';
        }).join('') + '</div>';
    }).join('');
  }
  function renderHomeChecklist() {
    const box = document.getElementById('homeChecklist');
    if (!box || typeof state === 'undefined') return;
    const p = state.profile;
    const items = [
      { ok: !!p.name && !!p.email, text: 'Add name and email' },
      { ok: !!p.university && !!p.cgpa, text: 'Add college and CGPA' },
      { ok: !!(p.skills && p.skills.length > 10), text: 'List your real skills' },
      { ok: state.projects.length > 0, text: 'Add at least one project' },
      { ok: !!p.linkedin || !!p.github, text: 'Add LinkedIn or GitHub' },
      { ok: !!state.resume.company || state.snapshots.length > 0, text: 'Build a company-specific resume' }
    ];
    box.innerHTML = items.map(function (it) {
      return '<div class="check-row"><span>' + (it.ok ? '✓' : '○') + '</span><span style="' + (it.ok ? 'color:var(--good)' : '') + '">' + esc(it.text) + '</span></div>';
    }).join('');
  }

  document.addEventListener('click', function (e) {
    const prepTab = e.target.closest('[data-prep]');
    if (prepTab && prepTab.dataset.prep) { showPrep(prepTab.dataset.prep); return; }

    if (e.target.closest('#btnCopyText')) {
      const el = document.getElementById('preview');
      copyText(el ? (el.innerText || '') : '');
      return;
    }
    if (e.target.closest('#btnCopyOutreach')) { copyText((document.getElementById('outDraft') || {}).value || ''); return; }
    if (e.target.closest('#btnCopyPitch')) { copyText((document.getElementById('pitchDraft') || {}).value || ''); return; }
    if (e.target.closest('#btnCopyCover')) { copyText((document.getElementById('coverDraft') || {}).value || ''); return; }

    if (e.target.closest('#btnCover')) {
      const p = state.profile;
      const co = (document.getElementById('coverCompany') || {}).value || state.resume.company || '[Company]';
      const role = (document.getElementById('coverRole') || {}).value || state.resume.targetRole || p.target || 'the role';
      const proj = state.projects[0] ? state.projects[0].title : 'my academic projects';
      const draft = document.getElementById('coverDraft');
      if (draft) {
        draft.value = 'Dear Hiring Manager,\n\nI am writing to apply for the ' + role + ' position at ' + co +
          '. I am a ' + (p.currentYear || 'final-year') + ' ' + (p.course || 'B.Tech') + ' student at ' +
          (p.university || '[College]') + (p.cgpa ? ' with a CGPA of ' + p.cgpa + '/' + (p.cgpaScale || 10) : '') +
          '.\n\nThrough coursework and projects such as ' + proj + ', I have built practical experience with ' +
          ((p.skills || '').split(/[,;]/).slice(0, 5).map(function (s) { return s.trim(); }).filter(Boolean).join(', ') || 'core CS topics') +
          '. I am keen to contribute to ' + co + ' and grow as an engineer.\n\nI have attached my resume for your review. Thank you for your time.\n\nSincerely,\n' +
          (p.name || '[Your Name]') + (p.email ? '\n' + p.email : '') + (p.phone ? '\n' + p.phone : '') +
          (p.linkedin ? '\n' + p.linkedin : '');
      }
      toast('Cover letter draft ready — edit before sending');
      return;
    }

    const qaToggle = e.target.closest('[data-qa-toggle]');
    if (qaToggle) {
      const item = qaToggle.closest('.qa-item');
      if (item) item.classList.toggle('open');
      return;
    }

    if (e.target.closest('#btnAddJob')) {
      const company = prompt('Company name'); if (!company) return;
      const role = prompt('Role') || '';
      if (!state.applications) state.applications = [];
      state.applications.push({ id: crypto.randomUUID(), company: company, role: role, stage: 'Wishlist', createdAt: Date.now() });
      save(); renderJobs(); toast('Application added'); return;
    }
    const delJob = e.target.closest('[data-del-job]');
    if (delJob) {
      state.applications = state.applications.filter(function (j) { return j.id !== delJob.dataset.delJob; });
      save(); renderJobs(); return;
    }
  });

  document.addEventListener('change', function (e) {
    const dsa = e.target.closest('[data-dsa]');
    if (dsa) {
      if (!state.dsaChecks) state.dsaChecks = {};
      state.dsaChecks[dsa.dataset.dsa] = !!dsa.checked;
      save(); return;
    }
    const stage = e.target.closest('[data-job-stage]');
    if (stage) {
      const job = state.applications.find(function (j) { return j.id === stage.dataset.jobStage; });
      if (job) { job.stage = stage.value; save(); renderJobs(); }
    }
  });

  document.addEventListener('click', function (e) {
    const pageBtn = e.target.closest('[data-page="home"]');
    if (pageBtn) setTimeout(renderHomeChecklist, 50);
  });
})();
