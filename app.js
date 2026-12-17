'use strict';

const $ = selector => document.querySelector(selector);
const main = $('#main');
const modal = $('dialog');
const items = content.resources;
const kinds = ['Lesson', 'Study notes', 'E-books', 'ECZ past papers', 'Video'];
const levels = ['Form 1','Form 2','Form 3','Form 4','Form 5','Form 6','Natural Sciences','Medicine & Surgery'];
const escapeHTML = value => String(value ?? '').replaceAll('&','&amp;')
  .replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');
const link = (url, text, css='') => `<a class="${css}" href="#${url}">${text}</a>`;
const options = list => list.map(x => `<option>${escapeHTML(x)}</option>`).join('');
const section = html => `<section class="wrap section">${html}</section>`;
const heading = (name, action='') => `<div class="sectionTitle"><h2>${name}</h2>${action}</div>`;
const labels = ['Secondary','Secondary','Secondary','O-Level','A-Level','A-Level'];

// Line drawings use an imperfect gold fill like a marker on paper.
const drawings = [
  '<path fill="#f8cf66" stroke="none" d="M6 12Q16 9 27 16V37Q17 31 6 33Z"/><path d="M3 9Q16 6 28 13Q40 5 53 9V35Q40 32 28 39Q17 32 3 35ZM28 13V39M8 15Q16 14 23 18M8 21Q16 20 23 24M34 18L47 14M34 24L47 20"/>',
  '<path fill="#f8cf66" d="M8 37L40 5L49 14L17 45L5 48Z"/><path d="M8 37L17 45M34 11L43 20M14 37L36 15M6 44L9 47M34 36H53M28 43H47"/>',
  '<path fill="#f8cf66" stroke="none" d="M15 29Q24 24 32 29L39 26L49 44H7Z"/><path d="M19 4H37M22 4V18L7 41Q5 45 10 45H46Q51 45 48 40L34 18V4M15 29Q21 24 28 29T41 28M34 11H29M34 16H31"/><circle cx="24" cy="35" r="2"/><circle cx="31" cy="25" r="1"/>',
  '<path fill="#f8cf66" d="M2 18L28 6L55 17L28 30Z"/><path d="M11 23V35Q27 46 45 34V22M28 18L50 23V36M47 42L50 34L53 42Z"/>',
  '<circle cx="28" cy="25" r="12" fill="#fad16a" stroke="none"/><ellipse cx="28" cy="25" rx="26" ry="9"/><ellipse cx="28" cy="25" rx="26" ry="9" transform="rotate(60 28 25)"/><ellipse cx="28" cy="25" rx="26" ry="9" transform="rotate(-60 28 25)"/><circle cx="28" cy="25" r="3"/>',
  '<path fill="#f8cf66" d="M10 21L43 5L50 20L16 31Z"/><path d="M36 9L42 23M8 23L3 26L6 32L13 29M28 27L16 46M28 27L40 46M28 27V43M42 3L51 22"/>'
];
function forms(selected) {
  return '<div class="forms">'+syllabus.map((_, i) =>
    link('form/'+i,`<svg aria-hidden="true" viewBox="0 0 56 50">${drawings[i]}</svg>
      <b>${levels[i]}</b><small>${labels[i]}</small>`,selected===i?'current':'')).join('')+'</div>';
}

const slides = [
  ['Welcome to','Big Jack','Institute','Online tuition for Zambian learners, from Form 1 to university.','Choose your level','levels'],
  ['School courses','Form 1 to','Form 6','Choose your form and find the subject you’re studying today.','Browse subjects','levels'],
  ['University courses','Tertiary','studies','Find your course in Natural Sciences or Medicine & Surgery.','View courses','university']
];
let slide=0;
let paused=matchMedia('(prefers-reduced-motion: reduce)').matches;
function banner() {
  const [tag,title,accent,description,action,target]=slides[slide];
  return `<div class="eyebrow">${tag}</div>
    <h1>${title}<br><em>${accent}</em></h1>
    <p>${description}</p>
    <div class="line">
      <button class="btn" onclick="document.getElementById('${target}').scrollIntoView()">${action}</button>
      <a class="play" href="#videos"><svg viewBox="0 0 26 26"><circle cx="13" cy="13" r="11"/><path fill="currentColor" d="M11 9L17 13L11 17Z"/></svg>Video lessons</a>
    </div>
    <div class="slides">${slides.map((_,i)=>`<button aria-label="Slide ${i+1}" aria-pressed="${slide===i}" onclick="changeSlide(${i})"></button>`).join('')}</div>`;
}
function changeSlide(i) {
  slide=i;
  $('#copy').innerHTML=banner();
}
function updateMotion() {
  const atom=$('#atom');
  if(!atom) return;
  $('#motion').setAttribute('aria-label',paused?'Play animation':'Pause animation');
  $('#motion').textContent=paused?'▶':'Ⅱ';
  $('#still').hidden=!paused;
  atom.hidden=paused;
  if(paused) {
    const draw=()=>$('#still')?.getContext('2d').drawImage(atom,0,0,300,300);
    if(atom.complete) draw(); else atom.onload=draw;
  }
}
setInterval(()=>{
  if(!paused && $('#copy') && !document.hidden && !modal.open && !$('.hero:hover') && !$('.hero:focus-within')) {
    changeSlide((slide+1)%slides.length);
  }
},14000);

function university() {
  return `<div id="university">${heading('University courses')}
    <div class="links">
      <a href="#science"><b>Natural Sciences</b><small>Mathematics, physics, biology and chemistry</small></a>
      <a href="#medicine"><b>Medicine &amp; Surgery</b><small>MBChB courses and study materials</small></a>
      <a href="#library"><b>Study library</b><small>Notes, e-books and past papers</small></a>
    </div></div>`;
}
function home() {
  slide=0;
  return `<section class="hero">
    <div class="wrap"><div id="copy" class="heroCopy">${banner()}</div></div>
    <div class="board">
      <span class="chalk">E = mc²</span>
      <img id="atom" src="atom.gif" alt="Animated model of an atom">
      <canvas hidden width="300" height="300" id="still"></canvas>
      <span class="chalk last">F = ma</span>
      <button id="motion" onclick="paused=!paused;updateMotion()">Ⅱ</button>
    </div></section>`+
    (content.announcement?`<div class="notice text">${escapeHTML(content.announcement)}</div>`:'')+
    section(`<div id="levels">${heading('Choose your form',link('courses','All courses','under'))}${forms()}</div>`)+
    section(university())+(items.length?section(heading('Recently added')+rows(items.slice(0,4))):'')+webLinks();
}
function webLinks() {
  if(!content.websites.length) return '';
  return section(heading('Useful educational websites')+content.websites.map(site=>
    `<a class="row" target="_blank" rel="noopener" href="${escapeHTML(site.url)}">${escapeHTML(site.name)}</a>`).join(''));
}
function school(i) {
  return section(heading('Choose your form')+forms(i))+section(
    heading(levels[i]+' subjects')+'<div class="subjects">'+syllabus[i].map((s,j)=>
      link('subject/'+i+'/'+j,escapeHTML(s))).join('')+'</div>');
}
function dialog(title,html) {
  modal.innerHTML=`<button class="close" aria-label="Close" onclick="modal.close()">×</button>
    <h2 id="dialog-title">${escapeHTML(title)}</h2>${html}`;
  if(!modal.open) modal.showModal();
  modal.scrollTop=0;
}
function searchBox() {
  dialog('Search the library','<form id="query" class="filters"><input autofocus type="search" aria-label="Search" placeholder="Subject, form or title" required><button class="dark">Search</button></form>');
  $('#query').onsubmit=e=>{
    e.preventDefault();
    modal.close();
    location.hash='search/'+encodeURIComponent($('#query input').value.trim());
  };
}

// Student profiles hold bookmarks on this browser only.
let profiles={}, active='';
try {
  profiles=JSON.parse(localStorage.getItem('bigjack-profiles')||'{}');
  active=sessionStorage.getItem('bigjack-active')||'';
} catch {}
function student() {return Object.hasOwn(profiles,active)?profiles[active]:null}
function persist() {
  try {
    localStorage.setItem('bigjack-profiles',JSON.stringify(profiles));
    sessionStorage.setItem('bigjack-active',active);
  } catch {$('#profile').title='Changes last until this page closes.'}
}
function account(register=false) {
  dialog(register?'Create a profile':'Log in locally',`
    <p>Use a nickname for bookmarks on this device. These profiles have no passwords and are visible to anyone using this browser.</p>
    <form id="login"><label>Nickname<input required maxlength="24" autocomplete="off"></label>
      <p id="error" role="status"></p>
      <div class="line"><button class="dark">${register?'Create profile':'Log in'}</button>
      <button type="button" onclick="account(${!register})">${register?'Log in':'Register'}</button></div>
    </form>`);
  $('#login').onsubmit=e=>{
    e.preventDefault();
    const name=$('#login input').value.trim(), key='user:'+name.toLowerCase();
    if(!name || register===Object.hasOwn(profiles,key)) {
      $('#error').textContent=register?'Choose a new nickname.':'Register this nickname on this device first.';
      return;
    }
    if(register) profiles[key]={name,saved:[],recent:[]};
    active=key;
    persist();
    modal.close();
    render();
  };
}
function bookmark(i) {
  if(!student()) return account();
  const saved=student().saved, id=items[i].id;
  if(saved.includes(id)) saved.splice(saved.indexOf(id),1); else saved.push(id);
  persist();
  if($('#results')) filterResources(); else render();
}
function dashboard() {
  if(!student()) return section('<h1>Student dashboard</h1><p>Create a local profile to keep your bookmarks here.</p><button class="dark" onclick="account(true)">Register</button>');
  const list=ids=>rows(ids.map(id=>items.find(x=>x.id===id)).filter(Boolean));
  return section(`<h1>Hello, ${escapeHTML(student().name)}</h1><p>Saved on this browser only.</p>
    <div class="line">${link('registered','Registered videos','under')}${link('paid','Paid materials','under')}
    <button onclick="active='';persist();render()">Log out</button></div>`)+
    section(heading('Saved materials')+list(student().saved))+section(heading('Recently opened')+list(student().recent));
}
function rows(list) {
  if(!list.length) return '<p>No materials here yet.</p>'+link('courses','Explore courses','under');
  return list.map(r=>{
    const i=items.indexOf(r);
    return `<div class="row"><button class="grow" onclick="openItem(${i})"><b>${escapeHTML(r.title)}</b>
      <small>${escapeHTML([r.level,r.subject,r.kind,r.access].join(' · '))}</small></button>
      <button class="under" onclick="bookmark(${i})">${student()?.saved.includes(r.id)?'Unsave':'Save'}</button></div>`;
  }).join('');
}
function openItem(i) {
  const r=items[i];
  if(r.access==='Paid') return dialog(r.title,`<p>K${escapeHTML(r.price)} · Contact the institute for access.</p>${link('contact','Contact & payment','dark')}`);
  if(r.access==='Registered'&&!student()) return account();
  if(student()){
    student().recent=[r.id,...student().recent.filter(id=>id!==r.id)].slice(0,10);
    persist();
  }
  const url=escapeHTML(r.url);
  let html='<p class="text">'+escapeHTML(r.body)+'</p>';
  if(url) {
    html+=`<a href="${url}" class="dark" target="_blank" rel="noopener">${r.kind==='Video'?'Watch video':'Open resource'}</a>`;
    if(['Study notes','E-books','ECZ past papers'].includes(r.kind))
      html+=`<iframe title="PDF reader" src="${url}"></iframe>`;
  }
  dialog(r.title,html);
}
let collection=[];
function library(title,list,term='') {
  collection=list;
  return section(`<h1>${escapeHTML(title)}</h1>
    <div class="filters">
      <input id="term" type="search" aria-label="Find materials" placeholder="Find materials" value="${escapeHTML(term)}">
      <select id="level" aria-label="Level"><option value="">All levels</option>${options(levels)}</select>
      <select id="kind" aria-label="Type"><option value="">All types</option>${options(kinds)}</select>
    </div>
    <div id="results" aria-live="polite"></div>`)+
    section(`<div class="line">${link('notes','Study notes','under')}${link('books','E-books','under')}${link('papers','ECZ past papers','under')}${link('registered','Registered videos','under')}${link('paid','Paid materials','under')}</div>`);
}
function filterResources() {
  const term=$('#term').value.toLowerCase().trim(),level=$('#level').value,kind=$('#kind').value;
  const list=collection.filter(r=>(!level||r.level===level)&&(!kind||r.kind===kind)&&
    [r.title,r.subject,r.level,r.kind].join(' ').toLowerCase().includes(term));
  const subjects=[];
  if(term) syllabus.forEach((group,i)=>group.forEach((name,j)=>{
    const title=levels[i]+' · '+name;
    if((!level||level===levels[i])&&title.toLowerCase().includes(term)) subjects.push(link('subject/'+i+'/'+j,escapeHTML(title)));
  }));
  $('#results').innerHTML=(list.length||!subjects.length?rows(list):'')+
    (subjects.length?'<div class="subjects">'+subjects.join('')+'</div>':'');
}
function page(route,i,j) {
  switch(route){
    case 'courses': return section(heading('School courses')+forms())+section(university());
    case 'form': if(syllabus[i]) return school(i); break;
    case 'subject': {
      const name=syllabus[i]?.[j];
      if(name) return section(link('form/'+i,levels[i]+' subjects','under'))+
        library(name,items.filter(r=>r.level===levels[i]&&r.subject===name));
      break;
    }
    case 'library': return library('Study library',items)+webLinks();
    case 'search': {
      let term=location.hash.slice(8);
      try{term=decodeURIComponent(term)}catch{}
      return library('Search results',items,term);
    }
    case 'notes': return library('Study notes',items.filter(r=>r.kind===kinds[1]));
    case 'books': return library('E-books',items.filter(r=>r.kind===kinds[2]));
    case 'papers': return library('ECZ past papers',items.filter(r=>r.kind===kinds[3]));
    case 'videos': return library('Video lessons',items.filter(r=>r.kind==='Video'));
    case 'registered': return library('Registered videos',items.filter(r=>r.kind==='Video'&&r.access==='Registered'));
    case 'paid': return library('Paid materials',items.filter(r=>r.access==='Paid'));
    case 'science': return library(levels[6],items.filter(r=>r.level===levels[6]));
    case 'medicine': return library(levels[7],items.filter(r=>r.level===levels[7]));
    case 'dashboard': return dashboard();
    case 'contact': return section('<h1>Contact Big Jack Institute</h1><p class="text">'+escapeHTML(content.contact||'Contact details will appear here when available.')+'</p>')+
      section(heading('Payment information')+'<p class="text">'+escapeHTML(content.payment||'Online payments are unavailable.')+'</p>'+link('paid','Paid materials','under'));
  }
  return home();
}
function render(){
  const [route,i,j]=(location.hash.slice(1)||'home').split('/');
  $('#profile').innerHTML=student()?link('dashboard','My studies','dark'):
    '<button onclick="account()">Log in</button><button class="dark" onclick="account(true)">Register</button>';
  main.innerHTML=page(route,Number(i),Number(j));
  updateMotion();
  const group=['form','subject','science','medicine'].includes(route)?'courses':
    ['books','notes','papers','search','paid'].includes(route)?'library':route==='registered'?'videos':route;
  document.querySelectorAll('nav a').forEach(a=>{
    if(a.hash==='#'+group) a.setAttribute('aria-current','page'); else a.removeAttribute('aria-current');
  });
  if($('#results')){
    document.querySelectorAll('.filters input,.filters select').forEach(el=>el.oninput=filterResources);
    filterResources();
  }
}
function menu(open){
  $('#nav').classList.toggle('open',open);
  $('#menu').setAttribute('aria-expanded',String(open));
}
$('#menu').onclick=()=>menu(!$('#nav').classList.contains('open'));
document.addEventListener('click',e=>{
  if(!e.target.closest('#menu')) menu(false);
  if(e.target.closest('.skip')){e.preventDefault();main.focus();return}
  if(e.target.closest('a[href^="#"]')) modal.close();
});
window.onhashchange=()=>{modal.close();render();scrollTo(0,0)};
render();
