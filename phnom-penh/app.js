{
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
/* Turning table */
const hero=$('#hero'),disc=$('#disc'),plates=$$('.plate'),n=plates.length,step=2*Math.PI/n,calm=matchMedia('(prefers-reduced-motion: reduce)').matches;
let rot=calm?0:-2.4,goal=0,drag=null,moved=0,raf=0,shown=-1,G;
function size(){
  const W=hero.clientWidth,H=hero.clientHeight;
  if(W>860){const R=Math.min(W*.31,H*.56),d=Math.min(H*.54,W*.33);G={R,d,cx:Math.max(W*.985,W-R*.25),cy:H*.52,a:Math.PI,s:.47}}
  else{const top=$('.cta').getBoundingClientRect().bottom-hero.getBoundingClientRect().top+18,d=Math.max(180,Math.min(W*.74,H-top-150)),R=Math.max(W*.66,d*1.12);G={R,d,cx:W/2,cy:top+d/2+R,a:-Math.PI/2,s:.5}}
  hero.style.setProperty('--d',G.d+'px');disc.style.width=disc.style.height=G.R*2.1+'px';paint()}
const wrap=a=>Math.atan2(Math.sin(a),Math.cos(a));
function paint(){
  disc.style.transform=`translate(${G.cx-G.R*1.05}px,${G.cy-G.R*1.05}px) rotate(${rot}rad)`;
  plates.forEach((p,i)=>{const off=wrap(i*step+rot),near=Math.max(0,1-Math.abs(off)/step),k=G.s+(1-G.s)*near*near*(3-2*near),a=G.a+off;
    p.style.transform=`translate(${G.cx+G.R*Math.cos(a)-G.d/2}px,${G.cy+G.R*Math.sin(a)-G.d/2}px) scale(${k}) rotate(${off*.6}rad)`;p.style.zIndex=near>.5?3:2});
  const cur=((Math.round(-goal/step)%n)+n)%n;
  if(cur!==shown){shown=cur;const p=plates[cur];$('#dish b').textContent=p.dataset.n;$('#dish span').textContent=p.dataset.p}}
function tick(){rot+=(goal-rot)*.09;if(Math.abs(goal-rot)<.0006){rot=goal;raf=0;paint();return}paint();raf=requestAnimationFrame(tick)}
let spinning=0;
function spin(){if(spinning)return;const to=Math.round(goal/step)-(n*3+1+Math.floor(Math.random()*(n-1))),from=rot,t0=performance.now(),ms=calm?0:3600;spinning=1;cancelAnimationFrame(raf);raf=1;$('#lead').textContent='The table is choosing';
  const go=t=>{const k=ms?Math.min(1,Math.max(0,(t-t0)/ms)):1;goal=rot=from+(to*step-from)*(1-Math.pow(1-k,3.4));paint();if(k<1)requestAnimationFrame(go);else{goal=to*step;raf=0;spinning=0;$('#lead').textContent='The table picked your dish'}};requestAnimationFrame(go)}
$('#spin').onclick=spin;
$('#share').onclick=async()=>{const p=plates[shown],url=location.origin+location.pathname+'?dish='+p.dataset.k,text=`The table picked ${p.dataset.n} for me at Phnom Penh Restaurant. Spin it and see what you get:`;
  try{if(navigator.share)await navigator.share({title:'Phnom Penh Restaurant',text,url});else{await navigator.clipboard.writeText(text+' '+url);$('#share').textContent='Link copied';setTimeout(()=>$('#share').textContent='Send to a friend',2500)}}catch(e){}};
const asked=plates.findIndex(p=>p.dataset.k===new URLSearchParams(location.search).get('dish'));if(asked>0){goal=-asked*step;rot=calm?goal:goal-2.4}
const run=()=>{if(calm){rot=goal;paint()}else if(!raf)raf=requestAnimationFrame(tick)};
const turn=k=>{if(spinning)return;$('#lead').textContent='On the table';goal=(Math.round(goal/step)+k)*step;run()};
$('#next').onclick=()=>turn(-1);$('#prev').onclick=()=>turn(1);
hero.addEventListener('pointerdown',e=>{if(spinning||e.target.closest('a,.turn,.say'))return;drag={x:e.clientX,y:e.clientY,g:goal};moved=0});
addEventListener('pointermove',e=>{if(!drag)return;const wide=innerWidth>860,m=wide?-(e.clientY-drag.y)+(e.clientX-drag.x)*.4:e.clientX-drag.x;moved=Math.abs(m);goal=drag.g+m/G.R*1.3;run()});
const drop=()=>{if(drag){drag=null;turn(0)}};addEventListener('pointerup',drop);addEventListener('pointercancel',drop);
plates.forEach((p,i)=>p.onclick=()=>{if(moved>8||spinning)return;if(i===shown)open($('#d-'+p.dataset.k));else{goal-=wrap(i*step+goal);run()}});
addEventListener('resize',size);size();run();if(document.fonts)document.fonts.ready.then(size);

/* Menu */
const its=$$('.it'),cats=$$('.cat'),tags=new Set;let loc='w';
function filter(){
  const q=$('#q').value.toLowerCase().trim();let any=0;
  its.forEach(e=>{const ok=e.dataset.l.includes(loc)&&(!q||e.textContent.toLowerCase().includes(q))&&[...tags].every(t=>e.dataset.t.includes(t));e.hidden=!ok});
  cats.forEach(c=>{const vis=[...c.querySelectorAll('.it')].filter(e=>!e.hidden).length,only=c.querySelector('.only'),msg=only&&loc==='w'&&!q&&!tags.size;
    if(only)only.hidden=!msg;c.querySelectorAll('.grp').forEach(g=>g.hidden=!g.querySelector('.it:not([hidden])'));
    c.hidden=!vis&&!msg;$(`#cats a[href="#${c.id}"]`).hidden=c.hidden;any+=vis});
  $('#none').hidden=any>0}
function setLoc(l){loc=l;$$('[data-loc]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.loc===l));filter()}
$$('[data-loc]').forEach(b=>b.onclick=()=>setLoc(b.dataset.loc));
$$('[data-see]').forEach(b=>b.addEventListener('click',()=>setLoc(b.dataset.see)));
$$('[data-tag]').forEach(b=>b.onclick=()=>{const t=b.dataset.tag,on=!tags.has(t);on?tags.add(t):tags.delete(t);b.setAttribute('aria-pressed',on);filter()});
const reset=()=>{$('#q').value='';tags.clear();$$('[data-tag]').forEach(b=>b.setAttribute('aria-pressed',false));filter()};
$('#clear').onclick=reset;$('#q').oninput=filter;filter();
const bar=$('#cats');
const spy=new IntersectionObserver(es=>es.forEach(e=>{if(!e.isIntersecting)return;const a=$(`#cats a[href="#${e.target.id}"]`);$$('#cats a').forEach(x=>x.classList.toggle('on',x===a));bar.scrollTo({left:a.offsetLeft-bar.clientWidth/2+a.offsetWidth/2,behavior:calm?'auto':'smooth'})}),{rootMargin:'-18% 0px -76% 0px'});
cats.forEach(c=>spy.observe(c));

/* Photo window */
const dlg=$('#dlg');
function show(src,name,desc,rows){$('#di').src='img/'+src+'.webp';$('#di').alt=name;$('#dn').textContent=name;$('#dd').textContent=desc||'';const box=$('#dp');box.textContent='';
  rows.forEach(([a,b])=>{const d=document.createElement(b?'div':'h4');if(b){const s=document.createElement('span'),t=document.createElement('b');s.textContent=a;t.textContent=b;d.append(s,t)}else d.textContent=a;box.append(d)});
  dlg.classList.toggle('solo',!rows.length);dlg.showModal();dlg.scrollTop=0}
function open(e){if(e)show(e.dataset.k,e.querySelector('b').textContent.replace(/^[A-Z]*\.?\d+[A-Z]?\. /,''),e.dataset.d,JSON.parse(e.dataset.o))}
its.forEach(e=>{if(e.dataset.k)e.onclick=()=>open(e)});
$$('#grid button').forEach(b=>b.onclick=()=>show(b.dataset.k,b.textContent,'',[]));
$('#dx').onclick=()=>dlg.close();dlg.onclick=e=>{if(e.target===dlg)dlg.close()};
$('#more').hidden=false;$('#more').onclick=()=>{$('#grid').classList.add('all');$('#more').hidden=true};

/* Open now, in Ohio time */
function clock(){const f=new Intl.DateTimeFormat('en-US',{timeZone:'America/New_York',weekday:'short',hour:'numeric',minute:'numeric',hourCycle:'h23'}).formatToParts(new Date),g=t=>f.find(p=>p.type===t).value;
  const days=['Sun','Mon','Tue','Wed','Thu','Fri','Sat'],d=days.indexOf(g('weekday')),h=+g('hour')+g('minute')/60,t=x=>(x%12||12)+(x<12?'am':'pm');
  $$('.loc').forEach(l=>{const H=JSON.parse(l.dataset.h),o=l.querySelector('.now'),x=H[d];let s,ok=x&&h>=x[0]&&h<x[1];
    if(ok)s='Open now until '+t(x[1]);else if(x&&h<x[0])s='Closed now. Opens today at '+t(x[0]);else{let k=1;while(!H[(d+k)%7])k++;s=`Closed now. Opens ${k===1?'tomorrow':days[(d+k)%7]} at ${t(H[(d+k)%7][0])}`}
    o.textContent=s;o.classList.toggle('shut',!ok);
    l.querySelectorAll('[data-days]').forEach(e=>e.classList.toggle('td',e.dataset.days.includes(d)))})}
clock();setInterval(clock,60000);
}
