const $ = selector => document.querySelector(selector);
const body = document.body;
const motion = !matchMedia('(prefers-reduced-motion: reduce)').matches;
const toggle = $('#toggle'), menu = $('#menu'), hero = $('.hero');
body.classList.toggle('home', !!hero);
function clock(){
  $('time').innerHTML = new Date().toLocaleTimeString('en-US',{timeZone:'Africa/Lagos',hour:'numeric',minute:'2-digit'})+'<br>WAT';
}
clock();
setInterval(clock,15000);

function setMenu(open){
  body.classList.toggle('open',open);
  toggle.setAttribute('aria-expanded',open);
  toggle.setAttribute('aria-label',open?'Close menu':'Open menu');
  menu.inert = !open;
  $('main').inert = $('footer').inert = open;
  if(!open) toggle.focus({preventScroll:true});
}
toggle.onclick = () => setMenu(menu.inert);
document.addEventListener('keydown',e=>{
  if(e.key==='Escape'&&!menu.inert) setMenu(false);
});
$('#scroll').onclick = () => {
  if(!menu.inert) setMenu(false);
  window.scrollBy({top:innerHeight*.87,behavior:motion?'smooth':'instant'});
};
document.querySelectorAll('a').forEach(a=>{
  if(a.origin!==location.origin)return;
  if(a.pathname===location.pathname&&!a.hash) a.setAttribute('aria-current','page');
  a.addEventListener('click',e=>{
    if(!motion||e.ctrlKey||e.metaKey||e.shiftKey||e.altKey||a.hash||e.button) return;
    e.preventDefault();
    body.classList.add('leaving');
    setTimeout(()=>location.assign(a.href),460);
  });
});
window.addEventListener('pageshow',e=>{
  body.classList.remove('leaving');
  if(e.persisted) setMenu(false);
});

const dialog = $('dialog'), reel = $('dialog video'), loop = $('.loop');
document.querySelectorAll('.play,.watch').forEach(btn=>btn.onclick=()=>{
  if(btn.matches('.play')){location.assign('/the-issues/');return;}
  loop?.pause();
  dialog.showModal();
  reel.currentTime=0;
  reel.play().catch(()=>{});
});
$('dialog button').onclick=()=>dialog.close();
dialog.onclose=()=>{reel.pause();if(motion) loop?.play().catch(()=>{});};
if(loop){
  if(!motion){loop.autoplay=false;loop.pause();}
  else new IntersectionObserver(([e])=>{
    if(e.isIntersecting&&!dialog.open) loop.play().catch(()=>{});
    else loop.pause();
  }).observe(loop);
}
const pointer={x:0,y:0};
document.addEventListener('pointermove',e=>{
  pointer.x=e.clientX;pointer.y=e.clientY;
  if(innerWidth>1024&&motion&&$('.play span')){
    const dot=$('.play span');
    dot.style.left=e.clientX+'px';
    dot.style.top=e.clientY+'px';
  }
  schedule();
});

// Broken lines converge towards the pointer, like a folded sheet.
const grids=Array.from(document.querySelectorAll('.grid'),el=>{
  const canvas=document.createElement('canvas');
  el.prepend(canvas);
  return {el,canvas,ctx:canvas.getContext('2d')};
});
function paint(){
  for(const {el,canvas,ctx} of grids){
    if(el.closest('[inert]'))continue;
    const {width:w,height:h,top}=el.getBoundingClientRect();
    if(top>innerHeight||top+h<0) continue;
    if(canvas.width!==Math.round(w)||canvas.height!==Math.round(h)){
      canvas.width=w;canvas.height=h;
    }
    ctx.clearRect(0,0,w,h);
    ctx.strokeStyle=el.matches('footer')?'#eee3d132':el.matches('.orange,.links')?'#ce1f1a94':'#f85e3457';
    ctx.lineWidth=.8;
    const dx=Math.max(14,innerWidth*.024);
    const fold=motion&&pointer.x?pointer.x:w*.58;
    ctx.beginPath();
    for(let x=-w*.2;x<w*1.22;x+=dx){
      const a=x-85*Math.tanh((x-fold)/150);
      const v=Math.sin(x/w*7+pointer.y*.001)*h*.073;
      ctx.moveTo(a,0);
      ctx.lineTo(a+w*.04,h*.28+v);
      ctx.lineTo(a-w*.012,h*.625+v);
      ctx.lineTo(a+w*.028,h);
    }
    ctx.stroke();
  }
}
const clamp=n=>Math.max(0,Math.min(1,n));
const scenes=document.querySelectorAll('.feature,.place');
document.querySelectorAll('nav a').forEach((a,i)=>a.style.setProperty('--delay',210+i*37+'ms'));
let progress=scrollY;
function scrollMotion(){
  if(hero&&innerWidth<=1024){
    const phone=innerWidth<600;
    const height=$('.stage').offsetHeight;
    const depth=$('.note').offsetHeight+innerWidth*(phone ? .097 : .06);
    const top=Math.min(innerWidth*(phone ? .8 : .32),height*.4);
    $('.red').style.setProperty('--depth',depth+'px');
    const center=(top+height-depth+innerWidth*.01)/2;
    const reveal=motion ? clamp(scrollY/(height*.68)) : 0;
    const videoCenter=center+(height/2-center)*reveal;
    loop.style.setProperty('--screen-center',videoCenter+'px');
    const videoBottom=videoCenter+loop.offsetHeight/2;
    const panelTop=height-depth+height*1.05*reveal;
    const inset=innerWidth>height ? 10 : Math.min(32,Math.max(16,innerWidth*.05));
    const bottom=height-Math.min(height,videoBottom,panelTop)+inset;
    $('.play').style.setProperty('--play-bottom',bottom+'px');
  }
  if(!motion)return;
  const distance=scrollY-progress;
  if(Math.abs(distance)>innerHeight||innerWidth<=1024||Math.abs(distance)<.6)progress=scrollY;
  else{progress+=distance*.24;schedule();}
  for(const scene of scenes){
    const box=scene.getBoundingClientRect();
    if(box.bottom<0||box.top>innerHeight)continue;
    scene.style.setProperty('--drift',(-box.top/innerHeight*3.8)+'%');
    scene.style.setProperty('--lift',Math.max(0,box.top*.14)+'px');
  }
  if(!hero)return;
  const h=$('.stage').offsetHeight;
  const y=progress/h, desktop=innerWidth>1024;
  const p=clamp(y/(desktop?1.12:.68));
  if(desktop){
    $('.red').style.clipPath='polygon(0 0,'+(35-41*p)+'% 0,'+(33-37*p)+'% 30%,'+(54-55*p)+'% 100%,0 100%)';
    $('.orange').style.clipPath='polygon('+(60+41*p)+'% 0,100% 0,100% 100%,'+(80+29*p)+'% 100%)';
    document.querySelectorAll('.title').forEach(el=>el.style.translate='0 '+(-p*33)+'vw');
    document.querySelectorAll('.title .arrow').forEach(el=>el.style.translate=p*26+'vw '+p*32+'vw');
    $('.note').style.translate=-p*45+'vw 0';
  }else{
    $('.orange').style.translate='0 '+(-p*105)+'%';
    $('.red').style.translate='0 '+p*105+'%';
  }
  const start=hero.offsetHeight/h-2-(desktop?.62:0);
  const q=clamp((y-start)/(desktop?1.62:1));
  $('.statement').style.clipPath='polygon('+100*(1-q)+'% 0,100% 0,100% 100%,'+Math.min(100,130*(1-q))+'% 100%)';
  $('.statement h2').style.translate=86*(1-q)+'vw 0';
  $('.ticker').style.translate=-46*clamp((y-start)/2.2)+'vw 0';
}
let queued=false;
function schedule(){
  if(queued)return;
  queued=true;
  requestAnimationFrame(()=>{queued=false;scrollMotion();paint();});
}
addEventListener('scroll',schedule,{passive:true});
addEventListener('resize',()=>{
  document.querySelectorAll('.panel,.title,.title .arrow,.note').forEach(el=>el.removeAttribute('style'));
  schedule();
});
toggle.addEventListener('click',schedule);
if(hero) document.fonts.ready.then(schedule);
schedule();
if(motion){
  const observer=new IntersectionObserver(entries=>entries.forEach(({target,isIntersecting})=>{
    if(!isIntersecting)return;
    target.animate([{clipPath:'polygon(0 100%,70% 85%,100% 100%,100% 100%,0 100%)'},{clipPath:'polygon(0 0,70% 0,100% 0,100% 100%,0 100%)'}],{duration:800,easing:'cubic-bezier(.2,.7,.2,1)'});
    observer.unobserve(target);
  }));
  document.querySelectorAll('.place,.chapter,.collection,.split,.feature,.bands,footer').forEach(el=>observer.observe(el));
}
const form=$('form');
if(form)form.onsubmit=async e=>{
  e.preventDefault();
  const status=$('[role=status]'), send=$('form button');
  send.disabled=true;
  status.textContent='Saving…';
  try{
    const res=await fetch(form.action,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(Object.fromEntries(new FormData(form)))});
    if(!res.ok)throw Error();
    status.textContent='Request received. Your reference is '+(await res.json()).id+'.';
    form.reset();
  }catch{status.textContent='Could not save your request. Check the fields and try again.';}
  finally{send.disabled=false;}
};
if(loop){
  // Sample the playing frame at low resolution so the fill tracks the
  // interview without downloading or decoding another video.
  const fill=document.createElement('canvas');
  fill.className='ambient';
  fill.width=128;
  fill.height=52;
  fill.setAttribute('aria-hidden','true');
  loop.before(fill);
  const ctx=fill.getContext('2d');
  function drawFill(){
    if(!ctx || loop.readyState<2 || !loop.videoWidth)return;
    // Extend just the edges so faces and graphics never repeat above the shot.
    const strip=Math.max(1,Math.floor(loop.videoHeight*.035));
    const half=fill.height/2;
    ctx.drawImage(loop,0,0,loop.videoWidth,strip,0,0,fill.width,half);
    ctx.drawImage(loop,0,loop.videoHeight-strip,loop.videoWidth,strip,0,half,fill.width,half);
  }
  const showFrame=()=>{
    drawFill();
    loop.classList.add('started');
  };
  if(motion && loop.requestVideoFrameCallback){
    const update=()=>{
      drawFill();
      loop.requestVideoFrameCallback(update);
    };
    loop.requestVideoFrameCallback(update);
  }else loop.addEventListener('timeupdate',drawFill);
  if(loop.readyState>=2) showFrame();
  else loop.addEventListener('loadeddata',showFrame,{once:true});
}
