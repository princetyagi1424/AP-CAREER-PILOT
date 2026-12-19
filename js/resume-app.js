(function(){
const KEY='ap-career-pilot-v1';
const empty={
  schemaVersion:3,
  profile:{name:'',email:'',phone:'',location:'',linkedin:'',github:'',target:'',university:'',course:'',branch:'',currentYear:'',graduationYear:'',cgpa:'',cgpaScale:'10',percentage:'',backlogs:'0',summary:'',skills:'',experience:'',certs:''},
  education:[],projects:[],
  resume:{company:'',targetRole:'',jobDescription:''}
};
const sample={
  schemaVersion:3,
  profile:{
    name:'Aarav Sharma',email:'aarav.sharma@example.edu',phone:'+91 98765 43210',location:'Bengaluru, Karnataka',
    linkedin:'https://linkedin.com/in/aaravsharma',github:'https://github.com/aaravsharma',
    target:'Software Development Engineer',university:'Indian Institute of Technology, Delhi',
    course:'B.Tech',branch:'Computer Science & Engineering',currentYear:'4th Year',graduationYear:'2026',
    cgpa:'8.42',cgpaScale:'10',percentage:'79.99',backlogs:'0',
    summary:'Final-year CSE student. Strong in DSA and full-stack web. Looking for SDE roles.',
    skills:'Java, Python, C++, JavaScript, TypeScript, React, Node.js, Express, PostgreSQL, MongoDB, Git, Docker, REST APIs, Data Structures, Algorithms, SQL, HTML, CSS',
    experience:'Teaching Assistant — Data Structures (Aug 2025 – Present)\n• Lab sessions for 60+ students\n• 12 practice sets on trees, graphs, DP\n\nSummer Intern — Campus Tech Club (May–Jul 2025)\n• Event portal used by 400+ students\n• Cut registration time with waitlist logic',
    certs:'NPTEL DSA (Elite, 2025)\nGoogle Cloud Digital Leader (2024)'
  },
  education:[
    {id:'e1',school:'IIT Delhi',degree:'B.Tech CSE',period:'2022 – 2026',score:'CGPA 8.42 / 10',details:'DSA, OS, DBMS, CN, Compilers, ML'},
    {id:'e2',school:'DPS R.K. Puram',degree:'Class XII CBSE',period:'2022',score:'94.2%',details:'PCM + CS'},
    {id:'e3',school:'DPS R.K. Puram',degree:'Class X CBSE',period:'2020',score:'96%',details:''}
  ],
  projects:[
    {id:'p1',title:'CampusConnect',period:'Jan–Apr 2025',tech:'React, Node.js, Express, PostgreSQL, JWT',
     bullets:'• Full-stack event platform for campus clubs with role-based access\n• Waitlist and seat allocation; fewer registration conflicts\n• REST APIs and schema tested under concurrent load'},
    {id:'p2',title:'AlgoViz',period:'Sep–Nov 2024',tech:'TypeScript, React, D3.js',
     bullets:'• Visualizations for sorting, graph and DP algorithms\n• Used by peers for exam prep; open source\n• Complexity notes for each algorithm'},
    {id:'p3',title:'ExpenseSplit',period:'May–Jul 2024',tech:'React Native, Firebase',
     bullets:'• Group expense app with offline sync\n• Debt simplification for fewer settlement steps'}
  ],
  resume:{company:'',targetRole:'Software Development Engineer',jobDescription:''}
};

let state=load();
function load(){
  try{const r=localStorage.getItem(KEY);return r?normalize(JSON.parse(r)):structuredClone(empty)}
  catch{return structuredClone(empty)}
}
function normalize(s){
  const p={...empty.profile,...(s.profile||{})};
  for(const k of Object.keys(empty.profile))p[k]=typeof p[k]==='string'?p[k]:'';
  return{
    schemaVersion:3,profile:p,
    education:Array.isArray(s.education)?s.education.slice(0,20):[],
    projects:Array.isArray(s.projects)?s.projects.slice(0,30):[],
    resume:{...empty.resume,...(s.resume||{})}
  };
}
function save(){
  try{localStorage.setItem(KEY,JSON.stringify(state));setSave(true);return true}
  catch{setSave(false);return false}
}
function setSave(ok){
  const el=document.getElementById('saveDot');
  if(!el)return;
  el.textContent=ok?'Saved':'';
  el.className='save-dot'+(ok?' on':'');
}
function toast(m){
  const t=document.getElementById('toast');
  if(!t)return;
  t.textContent=m;t.classList.add('show');
  setTimeout(()=>t.classList.remove('show'),2200);
}
function esc(s){return String(s||'').replace(/&/g,'&').replace(/</g,'<').replace(/>/g,'>')}

function readiness(){
  const p=state.profile;
  const c=[p.name,p.email,p.university,p.course||p.branch,p.cgpa,p.skills,state.education.length,state.projects.length,p.summary||p.experience,p.target||state.resume.targetRole];
  return Math.round(c.filter(Boolean).length/c.length*100);
}

function sectionOrder(role){
  const r=(role||'').toLowerCase();
  if(/analyst|data scien|business analyst/.test(r)) return ['summary','skills','projects','certs','experience','education'];
  if(/intern|fresher|graduate|campus/.test(r)) return ['summary','education','skills','projects','experience','certs'];
  if(/frontend|ui|react/.test(r)) return ['summary','skills','projects','experience','education','certs'];
  if(/backend|sde|software|full.?stack|devops|qa/.test(r)) return ['summary','skills','projects','experience','education','certs'];
  return ['summary','skills','projects','experience','education','certs'];
}

const TECH=new Set(('java python javascript typescript c++ c# go rust kotlin swift react angular vue node express django flask spring boot postgresql mysql mongodb redis docker kubernetes aws azure gcp git linux sql nosql html css rest graphql kafka spark hadoop tensorflow pytorch machine learning deep learning data structures algorithms system design oops dbms os networking ci/cd terraform ansible kubernetes jenkins').split(/\s+/));
const SYN={js:'javascript','c++':'cpp',reactjs:'react',nodejs:'node',postgres:'postgresql',k8s:'kubernetes',ml:'machine learning',ds:'data structures',algo:'algorithms',oop:'oops'};

function tokens(text){
  return String(text||'').toLowerCase().replace(/[^a-z0-9+#. ]/g,' ').split(/\s+/).filter(Boolean);
}
function extractKeywords(jd){
  const words=tokens(jd);
  const found=new Set();
  for(let i=0;i<words.length;i++){
    let w=words[i];
    if(SYN[w])w=SYN[w];
    const big=i+1<words.length?w+' '+words[i+1]:'';
    if(TECH.has(w))found.add(w);
    if(TECH.has(big))found.add(big);
  }
  const low=jd.toLowerCase();
  TECH.forEach(t=>{if(t.includes(' ')&&low.includes(t))found.add(t)});
  return [...found];
}

function profileCorpus(){
  const p=state.profile;
  return [p.skills,p.summary,p.experience,p.certs,
    ...state.projects.map(x=>[x.title,x.tech,x.bullets].join(' ')),
    ...state.education.map(x=>[x.degree,x.details].join(' '))
  ].join(' ').toLowerCase();
}

function matchScore(jd){
  const keys=extractKeywords(jd);
  if(!keys.length)return {score:null,matched:[],missing:[],keys:[]};
  const corp=profileCorpus();
  const matched=[],missing=[];
  keys.forEach(k=>{
    if(corp.includes(k)||corp.includes(k.replace(/\s+/g,''))) matched.push(k);
    else missing.push(k);
  });
  const score=Math.round(matched.length/keys.length*100);
  return {score,matched,missing,keys};
}

function rankProjects(jd){
  const keys=extractKeywords(jd);
  if(!keys.length)return state.projects.slice();
  return state.projects.slice().sort((a,b)=>{
    const ta=[a.title,a.tech,a.bullets].join(' ').toLowerCase();
    const tb=[b.title,b.tech,b.bullets].join(' ').toLowerCase();
    const sa=keys.reduce((n,k)=>n+(ta.includes(k)?1:0),0);
    const sb=keys.reduce((n,k)=>n+(tb.includes(k)?1:0),0);
    return sb-sa;
  });
}

function skillList(jd){
  const raw=(state.profile.skills||'').split(/[,;]/).map(s=>s.trim()).filter(Boolean);
  if(!jd)return raw;
  const keys=extractKeywords(jd);
  return raw.slice().sort((a,b)=>{
    const al=a.toLowerCase(),bl=b.toLowerCase();
    const sa=keys.some(k=>al.includes(k)||k.includes(al))?1:0;
    const sb=keys.some(k=>bl.includes(k)||k.includes(bl))?1:0;
    return sb-sa;
  });
}

function buildResume(){
  const p=state.profile;
  const company=(document.getElementById('rsCompany')||{}).value?.trim()||'';
  const role=(document.getElementById('rsRole')||{}).value?.trim()||p.target||'';
  const jd=(document.getElementById('rsJD')||{}).value?.trim()||'';
  state.resume={company,targetRole:role,jobDescription:jd};
  save();

  const order=sectionOrder(role);
  const projects=rankProjects(jd);
  const skills=skillList(jd);
  const m=jd?matchScore(jd):{score:null,matched:[],missing:[],keys:[]};

  const panel=document.getElementById('matchPanel');
  if(panel && jd && m.keys && m.keys.length){
    panel.style.display='block';
    const sc=document.getElementById('matchScore');
    sc.textContent=m.score+'%';
    sc.className='score-num '+(m.score>=70?'high':m.score>=40?'mid':'low');
    document.getElementById('matchNote').textContent=
      (company?company+' · ':'')+(role||'role')+' · '+m.matched.length+'/'+m.keys.length+' keywords in your profile';
    document.getElementById('matchedTags').innerHTML=m.matched.map(k=>'<span class="chip matched">'+esc(k)+'</span>').join('')||'<span class="tiny">None</span>';
    document.getElementById('missingTags').innerHTML=m.missing.map(k=>'<span class="chip missing" data-skill="'+esc(k)+'">'+esc(k)+' +</span>').join('')||'<span class="tiny">None</span>';
  } else if(panel) {
    panel.style.display='none';
  }

  const name=p.name||'Your Name';
  const contact=[p.email,p.phone,p.location,p.linkedin,p.github].filter(Boolean).join('  ·  ');

  const blocks={};
  blocks.summary=p.summary?'<h3>Summary</h3><p>'+esc(p.summary)+'</p>':'';
  blocks.skills=skills.length?'<h3>Skills</h3><p>'+skills.map(esc).join(' · ')+'</p>':'';
  blocks.projects=projects.length?'<h3>Projects</h3>'+projects.map(pr=>{
    const bullets=String(pr.bullets||'').split(/\n/).filter(l=>l.trim())
      .map(l=>'<li>'+esc(l.replace(/^[•\-]\s*/,''))+'</li>').join('');
    return '<p><b>'+esc(pr.title)+'</b>'+(pr.period?' ('+esc(pr.period)+')':'')+
      (pr.tech?'<br><i>'+esc(pr.tech)+'</i>':'')+'</p><ul>'+bullets+'</ul>';
  }).join(''):'';
  blocks.experience=p.experience?'<h3>Experience</h3>'+String(p.experience).split(/\n\n+/).map(block=>{
    const lines=block.split(/\n/);
    const head=lines[0]||'';
    const rest=lines.slice(1).filter(l=>l.trim()).map(l=>'<li>'+esc(l.replace(/^[•\-]\s*/,''))+'</li>').join('');
    return '<p><b>'+esc(head)+'</b></p>'+(rest?'<ul>'+rest+'</ul>':'');
  }).join(''):'';
  blocks.education=(state.education.length?state.education:[]).map(e=>
    '<p><b>'+esc(e.degree)+'</b> — '+esc(e.school)+' ('+esc(e.period)+')'+
    (e.score?'<br>'+esc(e.score):'')+(e.details?'<br>'+esc(e.details):'')+'</p>'
  ).join('');
  if(blocks.education)blocks.education='<h3>Education</h3>'+blocks.education;
  blocks.certs=p.certs?'<h3>Certifications</h3><p>'+esc(p.certs).replace(/\n/g,'<br>')+'</p>':'';

  const preview=document.getElementById('preview');
  if(preview) preview.innerHTML=
    '<h1>'+esc(name)+'</h1><div class="meta">'+esc(contact)+'</div>'+
    order.map(k=>blocks[k]||'').join('');

  toast('Resume updated'+(company?' for '+company:''));
}

function renderProfile(){
  const p=state.profile;
  document.querySelectorAll('[data-k]').forEach(el=>{
    el.value=p[el.dataset.k]||'';
  });
  updatePct();
  renderLists();
  const badge=document.getElementById('readyBadge');
  if(badge) badge.textContent=readiness()+'% filled';
}

function updatePct(){
  const cgpa=parseFloat(document.getElementById('pfCgpa')?.value);
  const scale=parseFloat(document.getElementById('pfScale')?.value)||10;
  const pctEl=document.getElementById('pfPct');
  if(pctEl && !isNaN(cgpa)&&scale>0){
    const pct=scale===10?(cgpa*9.5).toFixed(1):((cgpa/scale)*100).toFixed(1);
    pctEl.value=pct;state.profile.percentage=pct;
  }
}

function renderLists(){
  const pl=document.getElementById('projList');
  if(!pl)return;
  pl.innerHTML=state.projects.length?state.projects.map((pr,i)=>
    '<div class="card" style="padding:10px;margin-bottom:8px"><div style="display:flex;justify-content:space-between"><div><b style="font-size:13px">'+esc(pr.title)+'</b><div class="tiny">'+esc(pr.period)+' · '+esc(pr.tech)+'</div></div><button class="btn btn-ghost btn-sm" data-rm-proj="'+i+'">✕</button></div></div>'
  ).join(''):'<p class="tiny">No projects yet.</p>';

  const el=document.getElementById('eduList');
  if(!el)return;
  el.innerHTML=state.education.length?state.education.map((e,i)=>
    '<div class="card" style="padding:10px;margin-bottom:8px"><div style="display:flex;justify-content:space-between"><div><b style="font-size:13px">'+esc(e.degree)+'</b><div class="tiny">'+esc(e.school)+' · '+esc(e.period)+' · '+esc(e.score)+'</div></div><button class="btn btn-ghost btn-sm" data-rm-edu="'+i+'">✕</button></div></div>'
  ).join(''):'';
}

function renderHome(){
  const s=readiness();
  const hs=document.getElementById('homeScore');
  const hb=document.getElementById('homeBar');
  if(hs) hs.textContent=s+'%';
  if(hb) hb.style.width=s+'%';
  const p=state.profile;
  const snap=document.getElementById('homeSnap');
  if(snap) snap.innerHTML=
    [['Name',p.name],['College',p.university],['CGPA',p.cgpa?p.cgpa+' / '+(p.cgpaScale||10):''],['Target',p.target],['Projects',String(state.projects.length)],['Skills',p.skills?p.skills.split(/[,;]/).filter(x=>x.trim()).length+' listed':'']]
    .map(([k,v])=>'<div style="display:flex;justify-content:space-between;padding:6px 0;border-bottom:1px solid var(--border);font-size:13px"><span class="muted">'+k+'</span><b>'+esc(v||'—')+'</b></div>').join('');
}

function go(page){
  document.querySelectorAll('.page').forEach(p=>p.classList.toggle('active',p.dataset.page===page));
  document.querySelectorAll('.tab').forEach(t=>t.classList.toggle('active',t.dataset.page===page));
  document.getElementById('mobileNav')?.classList.remove('open');
  if(page==='profile')renderProfile();
  if(page==='home')renderHome();
  if(page==='resume'){
    const c=document.getElementById('rsCompany');
    const r=document.getElementById('rsRole');
    const j=document.getElementById('rsJD');
    if(c) c.value=state.resume.company||'';
    if(r) r.value=state.resume.targetRole||state.profile.target||'';
    if(j) j.value=state.resume.jobDescription||'';
  }
}

function loadSample(){
  if(state.profile.name&&!confirm('Replace current profile with sample?'))return;
  state=structuredClone(sample);
  state.profile.experience=state.profile.experience.replace(/\\n/g,'\n');
  state.profile.certs=state.profile.certs.replace(/\\n/g,'\n');
  state.projects.forEach(p=>{p.bullets=p.bullets.replace(/\\n/g,'\n')});
  save();toast('Sample loaded');go('resume');buildResume();
}

document.addEventListener('click',e=>{
  const pageBtn=e.target.closest('[data-page]');
  if(pageBtn){go(pageBtn.dataset.page);return}

  const acc=e.target.closest('.acc-head');
  if(acc){
    const item=acc.closest('.acc-item');
    const open=item.classList.contains('open');
    item.parentElement.querySelectorAll('.acc-item').forEach(i=>i.classList.remove('open'));
    if(!open)item.classList.add('open');
    return;
  }

  if(e.target.closest('#btnBuild')){buildResume();return}
  if(e.target.closest('#btnPrint')){window.print();return}
  if(e.target.closest('#btnSample')||e.target.closest('#btnSample2')){loadSample();return}

  if(e.target.closest('#addProj')){
    const title=prompt('Project title');if(!title)return;
    state.projects.push({id:crypto.randomUUID(),title,period:prompt('Period')||'',tech:prompt('Tech stack')||'',bullets:prompt('Bullets (one per line)')||''});
    save();renderLists();toast('Project added');return;
  }
  if(e.target.closest('#addEdu')){
    const school=prompt('School');if(!school)return;
    state.education.push({id:crypto.randomUUID(),school,degree:prompt('Degree')||'',period:prompt('Period')||'',score:prompt('Score')||'',details:''});
    save();renderLists();return;
  }
  const rp=e.target.closest('[data-rm-proj]');
  if(rp){state.projects.splice(+rp.dataset.rmProj,1);save();renderLists();return}
  const re=e.target.closest('[data-rm-edu]');
  if(re){state.education.splice(+re.dataset.rmEdu,1);save();renderLists();return}

  const miss=e.target.closest('.chip.missing');
  if(miss){
    const skill=miss.dataset.skill;
    if(!skill)return;
    if(!confirm('Add "'+skill+'" to your skills only if you actually know it?'))return;
    const cur=(state.profile.skills||'').trim();
    state.profile.skills=cur?(cur.replace(/[,;\s]+$/,'')+', '+skill):skill;
    save();buildResume();toast('Skill added');return;
  }

  if(e.target.closest('#btnOutreach')){
    const p=state.profile;
    const co=document.getElementById('outCompany')?.value||'[Company]';
    const role=p.target||'SDE';
    const proj=state.projects[0]?.title||'my project';
    const draft=document.getElementById('outDraft');
    if(draft) draft.value=
'Hi,\n\nI\'m '+(p.name||'[Name]')+', '+(p.currentYear||'final-year')+' '+(p.course||'B.Tech')+' student at '+(p.university||'[College]')+'. I\'m preparing for '+role+' roles and saw openings at '+co+'.\n\nI recently worked on '+proj+'. Happy to share my resume if a referral is possible.\n\nThanks,\n'+(p.name||'');
    return;
  }

  if(e.target.closest('#btnPortfolio')){
    const p=state.profile;
    const projects=state.projects.map(pr=>'<article style="border:1px solid #ddd;padding:12px;margin:8px 0;border-radius:6px"><h3 style="margin:0 0 4px">'+esc(pr.title)+'</h3><p style="color:#666;font-size:13px;margin:0">'+esc(pr.period)+' · '+esc(pr.tech)+'</p><pre style="white-space:pre-wrap;font:13px system-ui">'+esc(pr.bullets)+'</pre></article>').join('');
    const html='<!doctype html><html><head><meta charset="UTF-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>'+esc(p.name)+'</title></head><body style="font-family:system-ui;max-width:640px;margin:40px auto;padding:0 16px;color:#111"><h1>'+esc(p.name||'Portfolio')+'</h1><p style="color:#555">'+esc([p.target,p.university,p.location].filter(Boolean).join(' · '))+'</p>'+(p.summary?'<p>'+esc(p.summary)+'</p>':'')+(p.skills?'<p><b>Skills:</b> '+esc(p.skills)+'</p>':'')+'<h2>Projects</h2>'+projects+'</body></html>';
    const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([html],{type:'text/html'}));a.download='portfolio.html';a.click();
    return;
  }

  if(e.target.closest('#btnExport')){
    const a=document.createElement('a');
    a.href=URL.createObjectURL(new Blob([JSON.stringify(state,null,2)],{type:'application/json'}));
    a.download='careerpilot-backup.json';a.click();return;
  }
  if(e.target.closest('#btnClear')){
    if(!confirm('Delete all local data?'))return;
    state=structuredClone(empty);save();toast('Cleared');go('home');return;
  }
  if(e.target.closest('#menuBtn')){
    document.getElementById('mobileNav')?.classList.toggle('open');
  }
});

document.getElementById('importFile')?.addEventListener('change',async e=>{
  const f=e.target.files?.[0];if(!f)return;
  try{state=normalize(JSON.parse(await f.text()));save();toast('Imported');go('home')}
  catch{toast('Invalid file')}
  e.target.value='';
});

document.querySelectorAll('[data-k]').forEach(el=>{
  el.addEventListener('input',()=>{
    state.profile[el.dataset.k]=el.value;
    if(el.dataset.k==='cgpa'||el.dataset.k==='cgpaScale')updatePct();
    save();
    const badge=document.getElementById('readyBadge');
    if(badge) badge.textContent=readiness()+'% filled';
  });
});

go('resume');
})();
