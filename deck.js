'use strict';
const $ = s=>document.querySelector(s);
const stage=$('#stage'), panel=$('#panel'), inside=$('#inside');
const n=slides.length, fmt=i=>String(i).padStart(2,'0');
const clamp=i=>Math.max(0,Math.min(n-1,i));
const fromURL=()=>clamp((Number.parseInt(location.hash.slice(1),10)||1)-1);
let current=fromURL(), speaker=null;
const presenting=new URLSearchParams(location.search).has('presenter') && window.opener;
const btn=a=>$('[data-action="'+a+'"]');
const art=[];
slides.forEach((s,i)=>{
  const el=document.createElement('section');
  el.className=s.layout;
  el.setAttribute('aria-roledescription','slide');
  el.setAttribute('aria-label',`${i+1} of ${n}. ${s.title}`);
  el.innerHTML=`<header><span>${s.section}</span></header>${s.body}`;
  art.push([...el.querySelectorAll('[data-credit]')].map(img=>img.dataset.credit));
  el.hidden=true;
  stage.append(el);
});
function link(label,url) {
  return `<a href="${url}" rel="noopener noreferrer" target="_blank">${label}</a>`;
}
function notes(i){
  const s=slides[i];
  return `<h3>Speaker notes</h3><ul>${s.cues.map(t=>'<li>'+t+'</li>').join('')}</ul>
    <h3>Sources</h3><ul class="sources">${s.refs.map(k=>'<li>'+link(...sources[k])+'</li>').join('')}</ul>
    ${art[i].length?`<h3>Artwork</h3><ul class="sources">${art[i].map(k=>{
      const [by,url,lic,l]=credits[k];
      return '<li>'+link(by,url)+' ('+(l?link(lic,l):lic)+')</li>';
    }).join('')}</ul><p class="sources">Images via Wikimedia Commons. Crops, cutouts, tonal edits and photomontage for this presentation.</p>`:''}`;
}
function send(target,action,i) {
  if(target&&!target.closed) target.postMessage({deck:'factory',action,i},location.protocol==='file:'?'*':location.origin);
}
function display(i){
  current=clamp(i);
  if(presenting){
    const sheet=$('.sheet');
    sheet.innerHTML=`<b>${fmt(current+1)} / ${fmt(n)} &nbsp; ${slides[current].section}</b>
      <h2>${slides[current].title}</h2>${notes(current)}
      <footer><button data-action="back" ${current===0?'disabled':''}>← Back</button>
      <button data-action="next" ${current===n-1?'disabled':''}>Next →</button></footer>`;
    window.scrollTo(0,0);
    return;
  }
  for(const [j,el] of [...stage.children].entries()){
    el.hidden=current!==j;
    el.classList.toggle('active',j===current);
    if(!el.hidden) {el.scrollTop=0;el.querySelector('.table-wrap')?.scrollTo(0,0)}
  }
  btn('back').disabled=current===0;
  btn('next').disabled=current===n-1;
  $('#count').innerHTML=fmt(current+1)+' <span>/</span> <span>'+fmt(n)+'</span>';
  $('#progress').style.width=((current+1)*100/n)+'%';
  $('#announce').textContent=`Slide ${current+1}. ${slides[current].title}`;
  send(speaker,'display',current);
}
function go(i){
  if(panel.open)panel.close();
  if(presenting){send(window.opener,'goto',clamp(i));return}
  if(current===clamp(i))return;
  history.replaceState(null,'','#'+(clamp(i)+1));
  display(i);
}
function drawer(type){
  let title='',html='';
  if(type==='index'){
    title='Slide index';
    html=slides.map((s,i)=>`${s.section!==slides[i-1]?.section?'<h3>'+s.section+'</h3>':''}
      <button data-slide="${i}" class="slide-link" ${i===current?'aria-current="page"':''}><span>${fmt(i+1)}</span>${s.title}</button>`).join('');
  }else if(type==='notes'){
    title='Notes & sources';
    html='<button data-action="presenter" class="feature">Open presenter window ↗</button>'+notes(current);
  }else{
    title='Keyboard shortcuts';
    html=[['Next slide','→ / Space / Page Down'],['Previous slide','← / Page Up'],['First or last slide','Home / End'],['Slide index','I'],['Notes and sources','N'],['Presenter window','P'],['Fullscreen','F'],['Shortcuts','?'],['Close panel','Esc']].map(([label,key])=>`<div class="shortcut">${label}<kbd>${key}</kbd></div>`).join('')+'<h3>Touch</h3><p>Swipe left or right to change slides. Scroll inside the comparison table to see every column.</p>';
  }
  inside.innerHTML=`<div class="drawer-head"><h2 id="panelTitle">${title}</h2><button data-action="dismiss" aria-label="Close">×</button></div>${html}`;
  panel.dataset.type=type;
  if(!panel.open)panel.showModal();
  panel.scrollTop=0;
  panel.querySelector('[aria-current]')?.scrollIntoView({block:'nearest'});
}
function perform(a){
  if(a==='next'||a==='back')return go(current+(a==='next'?1:-1));
  if(a==='dismiss')return panel.close();
  if(a==='full'){
    if(document.fullscreenElement)document.exitFullscreen();
    else document.documentElement.requestFullscreen?.().catch(()=>{});
  }else if(a==='presenter'){
    const url=new URL(location.href);
    url.searchParams.set('presenter','1');
    speaker=window.open(url.href,'factory-speaker','popup,width=700,height=850');
    if(speaker){if(panel.open)panel.close();speaker.focus();send(speaker,'display',current)}
    else{drawer('notes');btn('presenter').textContent='Allow pop-ups to open presenter view'}
  }else if(['notes','help','index'].includes(a)){
    if(panel.open&&panel.dataset.type===a)panel.close();
    else drawer(a);
  }
}
document.addEventListener('click',e=>{
  const b=e.target.closest('button');
  if(b?.dataset.action)perform(b.dataset.action);
  if(b?.dataset.slide)go(Number(b.dataset.slide));
  if(e.target===panel&&e.clientX<panel.getBoundingClientRect().left)panel.close();
});
window.addEventListener('keydown',e=>{
  if(e.defaultPrevented||e.metaKey||e.ctrlKey||e.altKey)return;
  const k=e.key.toLowerCase();
  if((k===' '||k==='enter')&&e.target.closest('button,a')&&(!e.target.closest('.turn')||k==='enter'))return;
  if(!presenting&&['i','n','?','p','f'].includes(k)){
    e.preventDefault();perform(({i:'index',n:'notes','?':'help',p:'presenter',f:'full'})[k]);return;
  }
  if(panel.open||(e.target.closest('.table-wrap')&&e.target.scrollWidth>e.target.clientWidth&&k.startsWith('arrow')))return;
  const to={arrowright:current+1,pagedown:current+1,' ':current+(e.shiftKey?-1:1),arrowleft:current-1,pageup:current-1,home:0,end:n-1}[k];
  if(typeof to==='number'){e.preventDefault();go(to)}
});
let touch=null;
stage.addEventListener('touchstart',e=>{
  touch=e.targetTouches.length===1&&!e.target.closest('.table-wrap')?e.touches[0]:null;
},{passive:true});
stage.addEventListener('touchend',e=>{
  if(!touch)return;
  const dx=e.changedTouches[0].clientX-touch.clientX,dy=e.changedTouches[0].clientY-touch.clientY;
  if(Math.abs(dx)>50&&Math.abs(dx)>Math.abs(dy)*1.6)go(current+(dx<0?1:-1));
  touch=null;
},{passive:true});
window.addEventListener('hashchange',()=>display(fromURL()));
window.addEventListener('message',e=>{
  if((location.protocol!=='file:'&&e.origin!==location.origin)||e.data?.deck!=='factory')return;
  const {action,i}=e.data;
  if(presenting&&e.source===window.opener&&action==='display'&&Number.isInteger(i))display(i);
  if(speaker&&e.source===speaker){
    if(action==='ready')send(speaker,'display',current);
    if(action==='goto'&&Number.isInteger(i))go(i);
  }
});
if(presenting){
  document.body.classList.add('speaking');
  document.body.insertAdjacentHTML('beforeend','<article class="sheet"></article>');
  document.title='Presenter notes — Who owns the factory?';
  send(window.opener,'ready',0);
}
if(!document.fullscreenEnabled)btn('full').style.display='none';
display(current);
