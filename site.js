{
const cv=document.getElementById('e8'),cap=document.getElementById('cap'),x=cv.getContext('2d'),first=cap.textContent;
const dot=(a,b)=>{let s=0;for(let i=0;i<8;i++)s+=a[i]*b[i];return s};
const nb=E8.map(a=>E8.flatMap((b,j)=>dot(a,b)===4?[j]:[]));
const col=['#0B62AD','#B57A08'];let on=-1,R=0;
const px=i=>[R+E8[i][8]*R*.95,R+E8[i][9]*R*.95];
function draw(){
  const w=cv.clientWidth,d=devicePixelRatio||1;if(!w)return;
  cv.width=cv.height=w*d;x.setTransform(d,0,0,d,0,0);R=w/2;
  x.lineWidth=.5;x.strokeStyle=on<0?'rgba(11,98,173,.13)':'rgba(11,98,173,.05)';x.beginPath();
  nb.forEach((l,i)=>l.forEach(j=>{if(j>i){x.moveTo(...px(i));x.lineTo(...px(j))}}));x.stroke();
  if(on>=0){x.lineWidth=1.4;x.strokeStyle='#B57A08';x.beginPath();nb[on].forEach(j=>{x.moveTo(...px(on));x.lineTo(...px(j))});x.stroke()}
  const near=new Set(on<0?[]:nb[on]);
  E8.forEach((r,i)=>{x.globalAlpha=on<0||i===on||near.has(i)?1:.25;x.fillStyle=col[r[10]];x.beginPath();x.arc(...px(i),i===on?7:Math.max(2.4,R/85),0,7);x.fill()});x.globalAlpha=1;
}
function pick(e){
  const b=cv.getBoundingClientRect(),X=e.clientX-b.left,Y=e.clientY-b.top;let m=26*26,k=-1;
  E8.forEach((r,i)=>{const p=px(i),q=(p[0]-X)**2+(p[1]-Y)**2;if(q<m){m=q;k=i}});
  if(k===on)return;on=k;draw();
  cap.textContent=k<0?first:'Root ('+E8[k].slice(0,8).map(v=>v%2?(v<0?'−½':'½'):String(v/2).replace('-','−')).join(', ')+') and its '+nb[k].length+' nearest neighbours, at an angle of 60 degrees.';
}
cv.addEventListener('pointermove',pick);cv.addEventListener('pointerdown',pick);
cv.addEventListener('pointerleave',e=>{if(e.pointerType==='mouse'){on=-1;cap.textContent=first;draw()}});
const ro=new ResizeObserver(draw);ro.observe(cv);

const bs=[...document.querySelectorAll('[data-f]')],li=[...document.querySelectorAll('[data-t]')],n=document.getElementById('n');
function show(f){
  bs.forEach(b=>b.setAttribute('aria-pressed',b.dataset.f===f));
  li.forEach(l=>l.hidden=!!f&&!l.dataset.t.split(' ').includes(f));
  document.querySelectorAll('.grp').forEach(g=>g.hidden=!g.querySelector('li:not([hidden])'));
  n.textContent=f?li.filter(l=>!l.hidden).length+' of '+li.length+' works':'';
}
bs.forEach(b=>b.addEventListener('click',()=>show(b.dataset.f)));
document.querySelectorAll('[data-go]').forEach(a=>a.addEventListener('click',()=>show(a.dataset.go)));
}
