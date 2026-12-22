const still=matchMedia('(prefers-reduced-motion: reduce)').matches;
const c=document.getElementById('fx'),x=c.getContext('2d');let W,H,px,py,col='#ffd98a';
const size=()=>{W=c.width=innerWidth;H=c.height=innerHeight;px??=W/2;py??=H/3};size();addEventListener('resize',size);
const dots=Array.from({length:60},()=>({x:Math.random(),y:Math.random(),r:Math.random()*2+.4,v:Math.random()*.0006+.0002}));
function draw(){x.clearRect(0,0,W,H);
const g=x.createRadialGradient(px,py,0,px,py,260);g.addColorStop(0,col+'2e');g.addColorStop(1,col+'00');x.fillStyle=g;x.fillRect(0,0,W,H);
x.fillStyle=col;for(const d of dots){if(!still)d.y=(d.y-d.v+1)%1;x.globalAlpha=.25+d.r/6;x.beginPath();x.arc(d.x*W,d.y*H,d.r,0,7);x.fill()}
x.globalAlpha=1;if(!still)requestAnimationFrame(draw)}
const root=document.body;const own=root.style.getPropertyValue('--b').trim();if(own)col=own;draw();
addEventListener('pointermove',e=>{px=e.clientX;py=e.clientY});
if(!still)document.querySelectorAll('.book').forEach(b=>{
b.parentElement.addEventListener('pointermove',e=>{const r=b.getBoundingClientRect(),u=(e.clientX-r.left)/r.width-.5,v=(e.clientY-r.top)/r.height-.5;
b.style.setProperty('--ry',u*26+'deg');b.style.setProperty('--rx',-v*16+'deg');b.style.setProperty('--g',50+u*50+'%')});
b.parentElement.addEventListener('pointerleave',()=>b.removeAttribute('style'))});
const io=new IntersectionObserver(es=>es.forEach(e=>{if(!e.isIntersecting)return;const k=e.target.dataset.c;
if(k){const[bg,,l]=k.split('|');root.style.setProperty('--bg',bg);col=l}else{root.style.removeProperty('--bg');col='#ffd98a'}if(still)draw()}),{threshold:.45});
document.querySelectorAll('.world[data-c],.hero').forEach(s=>io.observe(s));
const scrollBox=document.querySelector('.scroll');
if(scrollBox){
const paper=scrollBox.querySelector('.paper');
scrollBox.addEventListener('toggle',()=>{if(scrollBox.open&&!still)paper.animate([{height:'0px'},{height:paper.scrollHeight+'px'}],{duration:1100,easing:'cubic-bezier(.3,.7,.2,1)'})});
const openScroll=()=>{scrollBox.open=true};
document.querySelectorAll('a[href="#about"]').forEach(a=>a.addEventListener('click',openScroll));
if(location.hash==='#about')openScroll();
}
