'use strict';
const one = selector => document.querySelector(selector);
const all = selector => Array.from(document.querySelectorAll(selector));
const html = document.documentElement;
const menu = one('.toggle');
const nav = one('#nav');
const theme = one('.theme');
const icon = name => '<svg aria-hidden="true" class="icon" viewBox="0 0 24 24"><use href="#i-'+name+'"/></svg>';
function themeLabel() {
  const dark = html.dataset.theme === 'dark';
  theme.setAttribute('aria-label', 'Switch to '+(dark?'light':'dark')+' theme');
  one('meta[name="theme-color"]').content = dark?'#15171c':'#faf9f6';
}
theme.hidden = menu.hidden = false;
themeLabel();
theme.onclick = () => {
  html.dataset.theme = html.dataset.theme === 'dark'?'light':'dark';
  try { localStorage.setItem('arsalan-theme', html.dataset.theme); } catch {}
  themeLabel();
};
function setMenu(open) {
  menu.setAttribute('aria-expanded',String(open));
  nav.classList.toggle('open',open);
}
menu.onclick = () => {
  const open = !nav.classList.contains('open');
  setMenu(open);
  if (open) nav.querySelector('a').focus({preventScroll:true});
};
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && nav.classList.contains('open')) {
    setMenu(false);
    menu.focus();
  }
});
document.addEventListener('click', event => {
  if (!menu.contains(event.target)) setMenu(false);
});
document.addEventListener('focusin', event => {
  if (!event.target.closest('header')) setMenu(false);
});
one('#year').textContent = new Date().getFullYear();

// A public copy can link to the live contact page instead of storing an address.
// Set the contact link to a mailto URL to enable local draft and copy controls.
const contactLink = one('.mail-row a');
if (contactLink?.protocol === 'mailto:' && contactLink.pathname) {
  const email = decodeURIComponent(contactLink.pathname);
  contactLink.textContent = email;
  const copy = one('.copy');
  const notice = one('.notice');
  let timer;
  copy.hidden=false;
  copy.onclick=async()=>{
    clearTimeout(timer);
    try {
      await navigator.clipboard.writeText(email);
      copy.innerHTML=icon('check');
      notice.textContent='Email address copied';
    } catch {
      const range=document.createRange();
      range.selectNodeContents(one('.mail-row a'));
      const sel=window.getSelection();
      sel.removeAllRanges();
      sel.addRange(range);
      notice.textContent='Email selected. Use your device’s Copy command.';
    }
    timer=setTimeout(()=>{notice.textContent='';copy.innerHTML=icon('copy');},4000);
  };
  one('.compose').hidden=false;
  const fields=all('form input,form textarea');
  for (const field of fields) field.oninput=()=>field.setCustomValidity('');
  one('form').onsubmit=e=>{
    e.preventDefault();
    for (const field of fields) {
      if (!field.value.trim()) {
        field.setCustomValidity('Please enter some text.');
        field.reportValidity();
        return;
      }
    }
    const [name,subject,message]=fields.map(field=>field.value.trim());
    const body=message+'\r\n\r\n'+name;
    one('.after').textContent='No email app opened? Copy my email address and paste your message into your usual inbox.';
    window.location.href='mailto:'+email+'?subject='+encodeURIComponent(subject)+'&body='+encodeURIComponent(body);
  };
}

// Keep old shared section links useful after the move to separate documents.
if (document.body.classList.contains('index')) {
  const section=location.hash.slice(1);
  if (['skills','about','projects'].includes(section)) location.replace(section+'.html');
  if (['languages','backend','vision','agents'].includes(section)) location.replace('skills.html#'+section);
}
const reduce=matchMedia('(prefers-reduced-motion: reduce)');
const tau=2*Math.PI;
const surfaces=all('.depth');
const renderers=[];
function animate(draw,ms=1550) {
  let frame=0;
  const run=()=>{
    cancelAnimationFrame(frame);
    const start=performance.now();
    function step(time){
      const t=reduce.matches?1:Math.min(1,Math.max(0,(time-start)/ms));
      draw(1-Math.pow(1-t,3));
      if(t<1) frame=requestAnimationFrame(step);
    }
    step(start);
  };
  renderers.push(run);
  run();
  return run;
}
function line(c,points,color,width) {
  c.strokeStyle=color;c.lineWidth=width;c.beginPath();
  points.forEach(([x,y],i)=>i?c.lineTo(x,y):c.moveTo(x,y));
  c.stroke();
}
function bead(c,x,y,r,blue=false){
  const grad=c.createRadialGradient(x-r*.37,y-r*.58,r*.03,x,y,r);
  const palette=blue?['#fff','#b7dcff','#5388fa','#1233ac','#07165b','#709dff']:['#fff','#fff','#c4d0df','#4a5b75','#17233a','#94a7c8'];
  [0,.2,.46,.73,.89,1].forEach((v,i)=>grad.addColorStop(v,palette[i]));
  c.fillStyle=grad;c.beginPath();c.arc(x,y,r,0,tau);c.fill();
}
const portrait=one('.portrait');
if(portrait) {
  const ctx=all('.orb').map(el=>el.getContext('2d'));
  if(ctx.every(Boolean)) {
    ctx.forEach(c=>c.scale(2,2));
    portrait.classList.add('js-ready');
    const replay=animate(t=>{
      const [back,front]=ctx;
      ctx.forEach(c=>c.clearRect(0,0,520,472));
      const dark=html.dataset.theme==='dark';
      const ink=dark?'#d7e5ff':'#213153';
      const k=1-t;
      function project(a,b) {
        const tilt=.29+.18*k;
        const q=Math.sin(a);
        const z=Math.cos(tilt)*q,scale=1/(1-.085*z);
        let x=256*Math.cos(a),y=255*Math.sin(tilt)*q;
        return [260+(x*Math.cos(b)-y*Math.sin(b))*scale,238+(x*Math.sin(b)+y*Math.cos(b))*scale,z];
      }
      const angle=-.43+.45*k;
      function ring(c,start,stop,color,width) {
        let pts=[];
        for(let j=0;j<=140;j++)pts.push(project(start+(stop-start)*j/140,angle));
        line(c,pts,color,width);
      }
      const shade=back.createRadialGradient(178,106,10,254,231,211);
      [[0,'#6196ff'],[.38,'#356bff'],[.78,'#1544d5'],[.95,'#0d2897'],[1,'#345aff']].forEach(([n,col])=>shade.addColorStop(n,col));
      back.save();back.beginPath();back.arc(260,240,197,0,tau);back.fillStyle=shade;back.fill();back.clip();
      for(let j=0;j<29;j++){
        let a=(j-14)*.105,pts=[];
        for(let i=-50;i<=50;i++){
          const b=i*.031,x=197*Math.cos(b)*Math.sin(a+.58*k),y=197*Math.sin(b);
          pts.push([260+x*.92-y*.39,240+x*.39+y*.92]);
        }
        line(back,pts,'rgba(226,242,255,.23)',.82);
      }
      back.restore();
      ring(back,Math.PI,tau,ink,1.35);
      ring(front,0,Math.PI,dark?'#7383a3':'#213153',1.8);
      ring(front,0,Math.PI,'#ebf3ff',.62);
      [0.28,2.24,3.44,5.54].forEach((a,i)=>{
        let [x,y,z]=project(a-1.85*k,angle);
        bead(z>=0?front:back,x,y,[12,16,8,10][i]*(1+.15*z),i===1||i===2);
      });
      [[59,110],[452,366]].forEach(([x,y])=>{line(back,[[x-7,y],[x+7,y]],ink,1.6);line(back,[[x,y-7],[x,y+7]],ink,1.6)});
    },1800);
    portrait.addEventListener('pointerenter',replay,{once:true});
    portrait.addEventListener('pointerdown',e=>{if(e.pointerType==='touch')replay()});
  }
}
const mesh=one('.mesh');
if(mesh && mesh.getContext('2d')){
  const c=mesh.getContext('2d');c.scale(2,2);
  const list=all('.skills details');
  const target=document.getElementById(location.hash.slice(1));
  if(list.includes(target)) {list.forEach(el=>el.open=el===target);}
  let select=Math.max(0,list.indexOf(target)),old=select-1;
  const spin=animate(t=>{
    c.clearRect(0,0,440,340);
    const yAngle=.45+(old+(select-old)*t)*1.08;
    const coords=[];
    const dark=html.dataset.theme==='dark';
    for(let i=0;i<92;i++){
      const y=1-2*(i+.5)/92;
      const a=i*2.399963+yAngle;
      const x=Math.sqrt(1-y*y)*Math.cos(a),z=Math.sqrt(1-y*y)*Math.sin(a);
      const s=143/(1-z*.2);
      coords.push({x,y,z,u:220+(x*.92-y*.39)*s,v:168+(x*.39+y*.92)*s,i});
    }
    coords.sort((a,b)=>a.z-b.z);
    coords.forEach((p,i)=>{
      const alpha=.16+.24*(p.z+1);
      for(let j=i+1;j<coords.length;j++) {
        const q=coords[j];
        if(Math.hypot(p.x-q.x,p.y-q.y,p.z-q.z)<.46)
          line(c,[[p.u,p.v],[q.u,q.v]],(dark?'rgba(164,197,255,':'rgba(35,75,199,')+alpha+')',.9);
      }
      bead(c,p.u,p.v,(p.i%9===select?8:3.2)*(1+p.z*.42),p.i%4!==1);
    });
  },950);
  list.forEach((el,i)=>el.addEventListener('toggle',()=>{
    if(el.open && select!==i){old=select;select=i;spin();}
  }));
}
const touchless=matchMedia('(hover:hover) and (pointer:fine)');
surfaces.forEach(el=>{
  const reset=()=>{el.style.removeProperty('--rx');el.style.removeProperty('--ry')};
  el.addEventListener('pointermove',e=>{
    if(reduce.matches||!touchless.matches||e.pointerType==='touch')return;
    const box=el.getBoundingClientRect();
    el.style.setProperty('--ry',((e.clientX-box.left)/box.width-.5)*14+'deg');
    el.style.setProperty('--rx',(.5-(e.clientY-box.top)/box.height)*12+'deg');
  });
  el.addEventListener('pointerleave',reset);
  el.addEventListener('pointercancel',reset);
});
theme.addEventListener('click',()=>renderers.forEach(draw=>draw()));
reduce.addEventListener('change',()=>renderers.forEach(draw=>draw()));

const viewer=one('.viewer');
if(viewer?.showModal){
  const viewport=viewer.querySelector('.scroll-image');
  for (const image of all('.case figure img:not(.backdrop)')){
    const figure=image.closest('figure');
    const open=document.createElement('button');
    open.className='expand';
    open.type='button';
    open.innerHTML='Enlarge image '+icon('out');
    open.setAttribute('aria-label','Enlarge image, '+image.alt);
    open.setAttribute('aria-haspopup','dialog');
    figure.appendChild(open);
    function show(){
      const picture=new Image();
      picture.src=image.src;
      picture.alt=image.alt;
      viewport.replaceChildren(picture);
      viewer.showModal();
      viewport.scrollTo(0,0);
    }
    open.onclick=show;
    (image.closest('.exhibit')||image).onclick=show;
  }
  viewer.querySelector('button').onclick=()=>viewer.close();
  viewer.onclick=e=>{if(e.target===viewer)viewer.close()};
}
