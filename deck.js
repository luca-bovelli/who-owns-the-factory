'use strict';
const $ = s=>document.querySelector(s);
const stage=$('#stage'), panel=$('#panel'), inside=$('#inside');
const n=slides.length, fmt=i=>String(i).padStart(2,'0');
const clamp=i=>Math.max(0,Math.min(n-1,i));
const fromURL=()=>clamp((Number.parseInt(location.hash.slice(1),10)||1)-1);
let current=fromURL(), speaker=null;
const presenting=new URLSearchParams(location.search).has('presenter') && window.opener;
const btn=a=>$('[data-action="'+a+'"]');
// The same section stays mounted. Only the parts that change are replaced.
const surface=document.createElement('section');
surface.className='screen';
stage.append(surface);
const art=slides.map(s=>[...new Set(Object.values(s.parts).flatMap(html=>
  Array.from(html.matchAll(/data-credit="([^"]+)"/g),m=>m[1])))]);
const reduce=matchMedia('(prefers-reduced-motion: reduce)');
const mounted=new Map();
const ease='cubic-bezier(.22,.74,.19,1)';
const find=state=>slides.findIndex(s=>s.state===state);
const chapters=[
  {start:'opening',label:'Political economy'},
  {start:'day',label:'Marx and capitalism',tabs:[
    ['day','Working hours'],['twelve','Surplus value'],['many','Competition']]},
  {start:'cooperative',label:'Social ownership',tabs:[
    ['cooperative','The cooperative'],['owen','Early socialists']]},
  {start:'method',label:'Political change'},
  {start:'lower',label:'Political change',tabs:[
    ['lower','Revolution'],['workers','Reform']]},
  {start:'spd',label:'Markets and welfare',tabs:[
    ['spd','Social democracy'],['erhard','Social market economy'],['policy','Comparison']]},
  {start:'all',label:'Summary'}
];
function chapter(i){
  return chapters.filter(c=>find(c.start)<=i).at(-1);
}
function pieces(i) {
  const s=slides[i], group=chapter(i);
  const items=[];
  function add(id, style, text, tag='div') { items.push({id,style,text,tag}) }
  add('mast','mast',group.label);
  if(group.tabs) {
    add('nav','context',group.tabs.map(([key,label])=>
      `<button data-go="${key}"><span>${label}</span></button>`).join('')+'<i></i>','nav');
  }
  if(i) add('heading','heading',s.title,'h2');
  for(const [key,html] of Object.entries(s.parts)) {
    if(key==='revolution'||key==='reform'){
      add(key,key,html,'button');
    }else add(key,key,html);
  }
  return items;
}
function make(item) {
  const node=document.createElement(item.tag);
  node.className=item.style;
  node.innerHTML=item.text;
  if(item.style==='hours') node.setAttribute('aria-hidden','true');
  if(item.style==='context') node.setAttribute('aria-label','Topics in this section');
  if(item.id==='revolution'||item.id==='reform'){
    node.dataset.go=item.id==='revolution'?'lower':'workers';
  }
  return node;
}
function setScene(el,i) {
  const s=slides[i];
  el.className='screen '+s.scene+' '+s.state;
  const start=chapter(i).start;
  el.dataset.tone=({cooperative:'red',method:'red',spd:'blue'})[start] ||
    (start==='lower' && i<find('workers') ? 'dark':'paper');
  el.setAttribute('aria-label',`${i+1} of ${n}. ${s.title}`);
  el.setAttribute('aria-roledescription','slide');
}
// Measure once per navigation, so the underline follows the active word at
// any uniform scale. Percentages keep it aligned after entering fullscreen.
function markTab(el,i) {
  const nav=el.querySelector('.context');
  if(!nav)return;
  const tabs=[...nav.querySelectorAll('button')];
  const active=tabs.filter(t=>find(t.dataset.go)<=i).at(-1);
  for(const t of tabs)t.setAttribute('aria-current',t===active?'page':'false');
  if(!nav.clientWidth)return;
  const track=nav.getBoundingClientRect(),tab=active.getBoundingClientRect();
  nav.style.setProperty('--pos',100*(tab.left-track.left)/track.width+'%');
  nav.style.setProperty('--length',100*tab.width/track.width+'%');
}
function reconcile(i,previous) {
  const items=pieces(i),target=new Map(items.map(item=>[item.id,item]));
  const animate=!reduce.matches && previous!==null;
  const entering=[],back=previous>i;
  stage.querySelector('.departing')?.remove();
  stage.querySelectorAll('.moving-label').forEach(el=>el.remove());
  surface.querySelectorAll('.context span').forEach(el=>el.getAnimations().forEach(a=>a.cancel()));
  // Preserve the previous palette and grid until outgoing text has faded.
  const exitLayer=surface.cloneNode(false);
  exitLayer.classList.add('departing');
  exitLayer.inert=true;
  exitLayer.setAttribute('aria-hidden','true');
  for(const [id,part] of mounted) {
    const next=target.get(id),el=part.node;
    if(next && next.text===part.text) {
      el.getAnimations().filter(a=>a.id==='entrance').forEach(a=>a.cancel());
      continue;
    }
    mounted.delete(id);
    if(animate) exitLayer.append(el);
    else el.remove();
  }
  if(exitLayer.childElementCount) {
    stage.append(exitLayer);
    const fade=exitLayer.animate([{opacity:1},{opacity:0}],{duration:148,fill:'forwards'});
    fade.onfinish=()=>exitLayer.remove();
  }
  setScene(surface,i);
  if(!animate)surface.classList.add('instant');
  for(const item of items) {
    if(mounted.has(item.id))continue;
    const el=make(item);
    surface.append(el);
    mounted.set(item.id,{node:el,text:item.text});
    entering.push(el);
  }
  markTab(surface,i);
  if(animate){
    for(const el of entering) {
      const photo=el.classList.contains('exhibit');
      const delay=photo?0:el.matches('.heading,.context,.mast')?115:185;
      const a=el.animate([
        {opacity:0,translate:'0 '+(photo?0:(back?-7:7))+'px'},
        {opacity:1,translate:'0 0'}
      ],{delay,duration:photo?475:300,easing:ease,fill:'backwards'});
      a.id='entrance';
    }
    // Move the two labels between the debate and the running header.
    if(slides[previous].scene==='debate'||slides[i].scene==='debate'){
      for(const key of ['lower','workers']){
        const selector=`[data-go="${key}"] :is(strong,span)`;
        const from=exitLayer.querySelector(selector), to=surface.querySelector(selector);
        if(!from||!to)continue;
        const a=from.getBoundingClientRect(), b=to.getBoundingClientRect();
        const origin=stage.getBoundingClientRect();
        const label=from.cloneNode(true);
        const style=getComputedStyle(from);
        Object.assign(label.style,{position:'absolute',zIndex:25,whiteSpace:'nowrap',
          left:(a.left-origin.left)+'px',top:(a.top-origin.top)+'px',color:style.color,
          font:style.font,textTransform:style.textTransform,letterSpacing:style.letterSpacing,
          transformOrigin:'top left',pointerEvents:'none'});
        label.setAttribute('aria-hidden','true');
        label.className='moving-label';
        from.style.visibility='hidden';
        stage.append(label);
        const end=`translate(${b.left-a.left}px,${b.top-a.top}px) scale(${b.width/a.width},${b.height/a.height})`;
        const flight=label.animate([{transform:'none'},{transform:end,opacity:1,offset:.77},
          {transform:end,opacity:0}],{duration:480,easing:ease,fill:'forwards'});
        flight.onfinish=()=>label.remove();
        to.animate([{opacity:0},{opacity:1}],{delay:300,duration:180,fill:'backwards'}).id='entrance';
      }
    }
  }else{
    surface.getBoundingClientRect();
    surface.classList.remove('instant');
  }
}
surface.addEventListener('click',e=>{
  const target=e.target.closest('[data-go]');
  if(target){
    if(e.detail)target.blur();
    go(find(target.dataset.go));
  }else if(!e.target.closest('a,button') && !window.getSelection().toString()){
    go(current+1);
  }
});
window.addEventListener('beforeprint',()=>{
  const sheets=document.createElement('div');
  sheets.id='print';
  document.body.append(sheets);
  slides.forEach((_,i)=>{
    const sheet=document.createElement('section');
    setScene(sheet,i);
    pieces(i).forEach(item=>sheet.append(make(item)));
    sheets.append(sheet);
    markTab(sheet,i);
  });
});
window.addEventListener('afterprint',()=>$('#print')?.remove());
document.fonts.ready.then(()=>markTab(surface,current));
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
const canSkip=i=>i>=find('ussr')&&i<find('workers');
let lastSlide=null;
function display(i){
  if(!presenting && i===lastSlide)return;
  current=clamp(i);
  if(presenting){
    const sheet=$('.sheet');
    sheet.innerHTML=`<b>${fmt(current+1)} / ${fmt(n)} &nbsp; ${slides[current].section}</b>
      <select aria-label="Jump to slide">${slides.map((s,i)=>
        `<option value="${i}" ${i===current?'selected':''}>${fmt(i+1)} · ${s.title}</option>`).join('')}</select>
      <h2>${slides[current].title}</h2>${notes(current)}
      <footer><button data-action="back" ${current===0?'disabled':''}>← Back</button>
      ${canSkip(current)?'<button data-action="skip">Skip to reform</button>':''}
      <button data-action="next" ${current===n-1?'disabled':''}>Next →</button></footer>`;
    window.scrollTo(0,0);
    return;
  }
  reconcile(current,lastSlide);
  lastSlide=current;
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
    html=[['Next slide','→ / Space / Page Down'],['Previous slide','← / Page Up'],['First or last slide','Home / End'],['Skip Soviet and Chinese cases','S'],['Slide index','I'],['Notes and sources','N'],['Presenter window','P'],['Fullscreen','F'],['Shortcuts','?'],['Close panel','Esc']].map(([label,key])=>`<div class="shortcut">${label}<kbd>${key}</kbd></div>`).join('')+'<h3>Touch</h3><p>Tap or click to advance. Swipe left or right to change slides.</p>';
  }
  inside.innerHTML=`<div class="drawer-head"><h2 id="panelTitle">${title}</h2><button data-action="dismiss" aria-label="Close">×</button></div>${html}`;
  panel.dataset.type=type;
  if(!panel.open)panel.showModal();
  panel.scrollTop=0;
  panel.querySelector('[aria-current]')?.scrollIntoView({block:'nearest'});
}
function perform(a){
  if(a==='next'||a==='back')return go(current+(a==='next'?1:-1));
  if(a==='skip')return go(find('workers'));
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
  if(e.target.closest('select'))return;
  if((k===' '||k==='enter')&&e.target.closest('button,a'))return;
  if(!panel.open&&k==='s'&&canSkip(current)){e.preventDefault();perform('skip');return}
  if(!presenting&&['i','n','?','p','f'].includes(k)){
    e.preventDefault();perform(({i:'index',n:'notes','?':'help',p:'presenter',f:'full'})[k]);return;
  }
  if(panel.open)return;
  const to={arrowright:current+1,pagedown:current+1,' ':current+(e.shiftKey?-1:1),arrowleft:current-1,pageup:current-1,home:0,end:n-1}[k];
  if(typeof to==='number'){e.preventDefault();go(to)}
});
let touch=null;
stage.addEventListener('touchstart',e=>{
  touch=e.targetTouches.length===1?e.touches[0]:null;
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
  $('.sheet').addEventListener('change',e=>{if(e.target.matches('select'))go(Number(e.target.value))});
  send(window.opener,'ready',0);
}
document.addEventListener('fullscreenchange',()=>{
  document.body.classList.toggle('fullscreen',Boolean(document.fullscreenElement));
});
let idle;
document.addEventListener('pointermove',()=>{
  document.body.classList.remove('idle');
  clearTimeout(idle);
  idle=setTimeout(()=>document.body.classList.add('idle'),1800);
});
display(current);
if(!presenting){
  // Fetch later illustrations quietly while the first slide is being read.
  window.addEventListener('load',async()=>{
    for(const key of new Set(art.slice(current+1).flat())){
      const image=new Image();
      image.fetchPriority='low';
      image.src='assets/'+key+'.webp';
      await image.decode().catch(()=>{});
    }
  });
}
