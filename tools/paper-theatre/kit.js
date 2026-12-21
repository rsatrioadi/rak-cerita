/* ---------- paper-theatre art kit ----------
   The pictures are built like a paper theatre: sheets of cut paper in layers, lit from behind
   (the sky) and from inside the scene (fire, moon). Each layer casts a soft shadow on the one
   behind it; characters are jointed paper puppets. Everything is vector; only the soft shadows and
   the paper grain become 300 dpi pixels when Chromium prints the PDF. */
const f1=n=>Math.round(n*10)/10;
const pt=(x,y)=>`${f1(x)} ${f1(y)}`;
const rad=a=>a*Math.PI/180;
function rng(seed){let s=(seed*2654435761)>>>0||1;return()=>(s=(s*1664525+1013904223)>>>0)/4294967296}
const lerp=(a,b,t)=>a+(b-a)*t;
/* Smooth path through points (Catmull-Rom as cubic Béziers). */
function smooth(P,closed=false,k=1){
 const n=P.length;if(n<2)return'';
 const g=i=>closed?P[(i+n)%n]:P[Math.max(0,Math.min(n-1,i))];
 let d=`M${pt(P[0][0],P[0][1])}`;
 const segs=closed?n:n-1;
 for(let i=0;i<segs;i++){
  const p0=g(i-1),p1=g(i),p2=g(i+1),p3=g(i+2);
  const c1=[p1[0]+(p2[0]-p0[0])/6*k,p1[1]+(p2[1]-p0[1])/6*k],c2=[p2[0]-(p3[0]-p1[0])/6*k,p2[1]-(p3[1]-p1[1])/6*k];
  d+=`C${pt(c1[0],c1[1])} ${pt(c2[0],c2[1])} ${pt(p2[0],p2[1])}`;
 }
 return closed?d+'Z':d;
}
/* Dense samples along a Catmull-Rom spline through control points. */
function spline(P,per=12){
 const n=P.length,out=[];const g=i=>P[Math.max(0,Math.min(n-1,i))];
 for(let i=0;i<n-1;i++){const p0=g(i-1),p1=g(i),p2=g(i+1),p3=g(i+2);
  for(let j=0;j<per;j++){const t=j/per,t2=t*t,t3=t2*t;
   out.push([0,1].map(c=>.5*((2*p1[c])+(-p0[c]+p2[c])*t+(2*p0[c]-5*p1[c]+4*p2[c]-p3[c])*t2+(-p0[c]+3*p1[c]-3*p2[c]+p3[c])*t3)))}}
 out.push(P[n-1].slice());return out;
}
/* A tube of varying half-width along a dense centre line: snake bodies, tails, branches.
   w is a function of t (0..1) or an array of half-widths, one per point. */
function tube(C,w,capS=true,capE=true){
 const n=C.length,L=[],R=[];
 for(let i=0;i<n;i++){const a=C[Math.max(0,i-1)],b=C[Math.min(n-1,i+1)];let tx=b[0]-a[0],ty=b[1]-a[1];const m=Math.hypot(tx,ty)||1;tx/=m;ty/=m;
  const r=typeof w==='function'?w(i/(n-1)):w[i];L.push([C[i][0]-ty*r,C[i][1]+tx*r]);R.push([C[i][0]+ty*r,C[i][1]-tx*r])}
 const thin=A=>A.filter((p,i)=>i%2===0||i===A.length-1);
 const l=thin(L),r=thin(R).reverse();
 let d=smooth(l);
 const e=C[n-1],s=C[0],e2=C[n-2],s2=C[1];
 d+=capE?`Q${pt(e[0]+(e[0]-e2[0])*1.6,e[1]+(e[1]-e2[1])*1.6)} ${pt(r[0][0],r[0][1])}`:`L${pt(r[0][0],r[0][1])}`;
 d+=smooth(r).replace(/^M[^C]*/,'');
 d+=capS?`Q${pt(s[0]-(s2[0]-s[0])*1.6,s[1]-(s2[1]-s[1])*1.6)} ${pt(l[0][0],l[0][1])}Z`:'Z';
 return {d,L,R};
}
/* A tapered limb between two points, rounded at both ends. */
function capsule(x1,y1,x2,y2,r1,r2){
 const dx=x2-x1,dy=y2-y1,m=Math.hypot(dx,dy)||1,nx=-dy/m,ny=dx/m;
 return `M${pt(x1+nx*r1,y1+ny*r1)}L${pt(x2+nx*r2,y2+ny*r2)}A${f1(r2)} ${f1(r2)} 0 0 0 ${pt(x2-nx*r2,y2-ny*r2)}L${pt(x1-nx*r1,y1-ny*r1)}A${f1(r1)} ${f1(r1)} 0 0 0 ${pt(x1+nx*r1,y1+ny*r1)}Z`;
}
/* Point at distance len from (x,y), angle a in degrees: 0 = straight down, 90 = to the right, 180 = up. */
const reach=(x,y,a,len)=>[x+Math.sin(rad(a))*len,y+Math.cos(rad(a))*len];
const ell=(cx,cy,rx,ry,fill,ex='')=>`<ellipse cx="${f1(cx)}" cy="${f1(cy)}" rx="${f1(rx)}" ry="${f1(ry)}" fill="${fill}"${ex}/>`;
const circ=(cx,cy,r,fill,ex='')=>`<circle cx="${f1(cx)}" cy="${f1(cy)}" r="${f1(r)}" fill="${fill}"${ex}/>`;
const path=(d,fill,ex='')=>`<path d="${d}" fill="${fill}"${ex}/>`;
const line=(d,stroke,sw,ex='')=>`<path d="${d}" fill="none" stroke="${stroke}" stroke-width="${sw}" stroke-linecap="round" stroke-linejoin="round"${ex}/>`;
const G=(inner,attrs='')=>`<g${attrs?' '+attrs:''}>${inner}</g>`;
const at=(x,y,s=1,flip=false,rot=0)=>`transform="translate(${f1(x)} ${f1(y)})${rot?` rotate(${f1(rot)})`:''} scale(${flip?-s:s} ${s})"`;
/* A paper piece with a crisp little shadow under it (pieces glued close together). */
const piece=(d,fill,o=.2,dx=1.3,dy=1.8)=>`<path d="${d}" fill="#120c18" opacity="${o}" transform="translate(${dx} ${dy})"/><path d="${d}" fill="${fill}"/>`;

/* ---------- shared <defs>: shadows, light, grain ---------- */
const DEFS=`
<filter id="lay1" x="-6%" y="-14%" width="114%" height="134%" color-interpolation-filters="sRGB"><feGaussianBlur in="SourceAlpha" stdDeviation="3" result="b"/><feOffset in="b" dx="3" dy="5" result="so"/><feComponentTransfer in="so" result="sh"><feFuncA type="linear" slope="0.45"/></feComponentTransfer><feOffset in="b" dy="-3" result="go"/><feFlood flood-color="#a7b2ff" flood-opacity="0.32"/><feComposite in2="go" operator="in" result="glow"/><feMerge><feMergeNode in="glow"/><feMergeNode in="sh"/><feMergeNode in="SourceGraphic"/></feMerge></filter>
<filter id="lay2" x="-6%" y="-14%" width="114%" height="134%" color-interpolation-filters="sRGB"><feGaussianBlur in="SourceAlpha" stdDeviation="5" result="b"/><feOffset in="b" dx="5" dy="8" result="so"/><feComponentTransfer in="so" result="sh"><feFuncA type="linear" slope="0.5"/></feComponentTransfer><feOffset in="b" dy="-4" result="go"/><feFlood flood-color="#a7b2ff" flood-opacity="0.32"/><feComposite in2="go" operator="in" result="glow"/><feMerge><feMergeNode in="glow"/><feMergeNode in="sh"/><feMergeNode in="SourceGraphic"/></feMerge></filter>
<filter id="lay3" x="-6%" y="-14%" width="114%" height="134%" color-interpolation-filters="sRGB"><feGaussianBlur in="SourceAlpha" stdDeviation="7" result="b"/><feOffset in="b" dx="7" dy="11" result="so"/><feComponentTransfer in="so" result="sh"><feFuncA type="linear" slope="0.55"/></feComponentTransfer><feOffset in="b" dy="-5" result="go"/><feFlood flood-color="#a7b2ff" flood-opacity="0.32"/><feComposite in2="go" operator="in" result="glow"/><feMerge><feMergeNode in="glow"/><feMergeNode in="sh"/><feMergeNode in="SourceGraphic"/></feMerge></filter>
<filter id="layF1" x="-6%" y="-14%" width="114%" height="134%" color-interpolation-filters="sRGB"><feGaussianBlur in="SourceAlpha" stdDeviation="3" result="b"/><feOffset in="b" dx="3" dy="5" result="so"/><feComponentTransfer in="so" result="sh"><feFuncA type="linear" slope="0.45"/></feComponentTransfer><feOffset in="b" dy="-3" result="go"/><feFlood flood-color="#ffb766" flood-opacity="0.38"/><feComposite in2="go" operator="in" result="glow"/><feMerge><feMergeNode in="glow"/><feMergeNode in="sh"/><feMergeNode in="SourceGraphic"/></feMerge></filter>
<filter id="layF2" x="-6%" y="-14%" width="114%" height="134%" color-interpolation-filters="sRGB"><feGaussianBlur in="SourceAlpha" stdDeviation="5" result="b"/><feOffset in="b" dx="5" dy="8" result="so"/><feComponentTransfer in="so" result="sh"><feFuncA type="linear" slope="0.5"/></feComponentTransfer><feOffset in="b" dy="-4" result="go"/><feFlood flood-color="#ffb766" flood-opacity="0.38"/><feComposite in2="go" operator="in" result="glow"/><feMerge><feMergeNode in="glow"/><feMergeNode in="sh"/><feMergeNode in="SourceGraphic"/></feMerge></filter>
<filter id="layF3" x="-6%" y="-14%" width="114%" height="134%" color-interpolation-filters="sRGB"><feGaussianBlur in="SourceAlpha" stdDeviation="7" result="b"/><feOffset in="b" dx="7" dy="11" result="so"/><feComponentTransfer in="so" result="sh"><feFuncA type="linear" slope="0.55"/></feComponentTransfer><feOffset in="b" dy="-5" result="go"/><feFlood flood-color="#ffb766" flood-opacity="0.38"/><feComposite in2="go" operator="in" result="glow"/><feMerge><feMergeNode in="glow"/><feMergeNode in="sh"/><feMergeNode in="SourceGraphic"/></feMerge></filter>
<filter id="layD1" x="-6%" y="-14%" width="114%" height="134%" color-interpolation-filters="sRGB"><feGaussianBlur in="SourceAlpha" stdDeviation="3" result="b"/><feOffset in="b" dx="3" dy="5" result="so"/><feComponentTransfer in="so" result="sh"><feFuncA type="linear" slope="0.45"/></feComponentTransfer><feMerge><feMergeNode in="sh"/><feMergeNode in="SourceGraphic"/></feMerge></filter>
<filter id="layD2" x="-6%" y="-14%" width="114%" height="134%" color-interpolation-filters="sRGB"><feGaussianBlur in="SourceAlpha" stdDeviation="5" result="b"/><feOffset in="b" dx="5" dy="8" result="so"/><feComponentTransfer in="so" result="sh"><feFuncA type="linear" slope="0.5"/></feComponentTransfer><feMerge><feMergeNode in="sh"/><feMergeNode in="SourceGraphic"/></feMerge></filter>
<filter id="layD3" x="-6%" y="-14%" width="114%" height="134%" color-interpolation-filters="sRGB"><feGaussianBlur in="SourceAlpha" stdDeviation="7" result="b"/><feOffset in="b" dx="7" dy="11" result="so"/><feComponentTransfer in="so" result="sh"><feFuncA type="linear" slope="0.55"/></feComponentTransfer><feMerge><feMergeNode in="sh"/><feMergeNode in="SourceGraphic"/></feMerge></filter>
<filter id="cast" x="-20%" y="-20%" width="140%" height="140%" color-interpolation-filters="sRGB"><feFlood flood-color="#1a0c16"/><feComposite in2="SourceAlpha" operator="in"/><feGaussianBlur stdDeviation="2.2"/></filter>
<filter id="chr" x="-30%" y="-20%" width="160%" height="150%" color-interpolation-filters="sRGB"><feGaussianBlur in="SourceAlpha" stdDeviation="3.5"/><feOffset dx="5" dy="6"/><feComponentTransfer><feFuncA type="linear" slope=".42"/></feComponentTransfer><feMerge><feMergeNode/><feMergeNode in="SourceGraphic"/></feMerge></filter>
<filter id="chrSky" x="-30%" y="-20%" width="160%" height="150%" color-interpolation-filters="sRGB"><feGaussianBlur in="SourceAlpha" stdDeviation="3.5"/><feOffset dx="5" dy="6"/><feComponentTransfer result="sh"><feFuncA type="linear" slope=".45"/></feComponentTransfer>
 <feOffset in="SourceAlpha" dy="2.4" result="o"/><feComposite in="SourceAlpha" in2="o" operator="out" result="e"/><feGaussianBlur in="e" stdDeviation=".5" result="eb"/><feFlood flood-color="#bcd2ff" flood-opacity=".75"/><feComposite in2="eb" operator="in" result="rim"/>
 <feMerge><feMergeNode in="sh"/><feMergeNode in="SourceGraphic"/><feMergeNode in="rim"/></feMerge></filter>
<filter id="chrFireR" x="-30%" y="-20%" width="160%" height="150%" color-interpolation-filters="sRGB"><feGaussianBlur in="SourceAlpha" stdDeviation="4"/><feOffset dx="-8" dy="5"/><feComponentTransfer result="sh"><feFuncA type="linear" slope=".5"/></feComponentTransfer>
 <feOffset in="SourceAlpha" dx="-3.2" dy=".6" result="o"/><feComposite in="SourceAlpha" in2="o" operator="out" result="e"/><feGaussianBlur in="e" stdDeviation=".7" result="eb"/><feFlood flood-color="#ffc169"/><feComposite in2="eb" operator="in" result="rim"/>
 <feMerge><feMergeNode in="sh"/><feMergeNode in="SourceGraphic"/><feMergeNode in="rim"/></feMerge></filter>
<filter id="chrFireL" x="-30%" y="-20%" width="160%" height="150%" color-interpolation-filters="sRGB"><feGaussianBlur in="SourceAlpha" stdDeviation="4"/><feOffset dx="8" dy="5"/><feComponentTransfer result="sh"><feFuncA type="linear" slope=".5"/></feComponentTransfer>
 <feOffset in="SourceAlpha" dx="3.2" dy=".6" result="o"/><feComposite in="SourceAlpha" in2="o" operator="out" result="e"/><feGaussianBlur in="e" stdDeviation=".7" result="eb"/><feFlood flood-color="#ffc169"/><feComposite in2="eb" operator="in" result="rim"/>
 <feMerge><feMergeNode in="sh"/><feMergeNode in="SourceGraphic"/><feMergeNode in="rim"/></feMerge></filter>
<filter id="chrNight" x="-30%" y="-20%" width="160%" height="150%" color-interpolation-filters="sRGB"><feGaussianBlur in="SourceAlpha" stdDeviation="3.5"/><feOffset dx="4" dy="6"/><feComponentTransfer result="sh"><feFuncA type="linear" slope=".5"/></feComponentTransfer>
 <feColorMatrix in="SourceGraphic" type="matrix" values=".84 0 0 0 0  0 .88 0 0 0  0 0 1 0 .03  0 0 0 1 0" result="tg"/>
 <feOffset in="SourceAlpha" dy="2.6" result="o"/><feComposite in="SourceAlpha" in2="o" operator="out" result="e"/><feGaussianBlur in="e" stdDeviation=".55" result="eb"/><feFlood flood-color="#c4d6ff" flood-opacity=".8"/><feComposite in2="eb" operator="in" result="rim"/>
 <feMerge><feMergeNode in="sh"/><feMergeNode in="tg"/><feMergeNode in="rim"/></feMerge></filter>
<filter id="chrCaveR" x="-30%" y="-20%" width="160%" height="150%" color-interpolation-filters="sRGB"><feGaussianBlur in="SourceAlpha" stdDeviation="4"/><feOffset dx="-9" dy="5"/><feComponentTransfer result="sh"><feFuncA type="linear" slope=".55"/></feComponentTransfer>
 <feColorMatrix in="SourceGraphic" type="matrix" values=".95 0 0 0 .02  0 .8 0 0 0  0 0 .62 0 0  0 0 0 1 0" result="tg"/>
 <feOffset in="SourceAlpha" dx="-3.4" dy=".8" result="o"/><feComposite in="SourceAlpha" in2="o" operator="out" result="e"/><feGaussianBlur in="e" stdDeviation=".7" result="eb"/><feFlood flood-color="#ffc56e"/><feComposite in2="eb" operator="in" result="rim"/>
 <feMerge><feMergeNode in="sh"/><feMergeNode in="tg"/><feMergeNode in="rim"/></feMerge></filter>
<filter id="chrCaveL" x="-30%" y="-20%" width="160%" height="150%" color-interpolation-filters="sRGB"><feGaussianBlur in="SourceAlpha" stdDeviation="4"/><feOffset dx="9" dy="5"/><feComponentTransfer result="sh"><feFuncA type="linear" slope=".55"/></feComponentTransfer>
 <feColorMatrix in="SourceGraphic" type="matrix" values=".95 0 0 0 .02  0 .8 0 0 0  0 0 .62 0 0  0 0 0 1 0" result="tg"/>
 <feOffset in="SourceAlpha" dx="3.4" dy=".8" result="o"/><feComposite in="SourceAlpha" in2="o" operator="out" result="e"/><feGaussianBlur in="e" stdDeviation=".7" result="eb"/><feFlood flood-color="#ffc56e"/><feComposite in2="eb" operator="in" result="rim"/>
 <feMerge><feMergeNode in="sh"/><feMergeNode in="tg"/><feMergeNode in="rim"/></feMerge></filter>
<filter id="chrDuskR" x="-30%" y="-20%" width="160%" height="150%" color-interpolation-filters="sRGB"><feGaussianBlur in="SourceAlpha" stdDeviation="3.5"/><feOffset dx="-6" dy="5"/><feComponentTransfer result="sh"><feFuncA type="linear" slope=".5"/></feComponentTransfer>
 <feColorMatrix in="SourceGraphic" type="matrix" values=".88 0 0 0 .02  0 .86 0 0 0  0 0 .98 0 .03  0 0 0 1 0" result="tg"/>
 <feOffset in="SourceAlpha" dx="-3" dy=".8" result="o"/><feComposite in="SourceAlpha" in2="o" operator="out" result="e"/><feGaussianBlur in="e" stdDeviation=".6" result="eb"/><feFlood flood-color="#ffc0a0" flood-opacity=".9"/><feComposite in2="eb" operator="in" result="rim"/>
 <feMerge><feMergeNode in="sh"/><feMergeNode in="tg"/><feMergeNode in="rim"/></feMerge></filter>
<filter id="silh" x="-30%" y="-20%" width="160%" height="150%" color-interpolation-filters="sRGB"><feFlood flood-color="#120f24"/><feComposite in2="SourceAlpha" operator="in" result="s"/>
 <feOffset in="SourceAlpha" dy="-2" dx="-1" result="o"/><feComposite in="SourceAlpha" in2="o" operator="out" result="e"/><feGaussianBlur in="e" stdDeviation=".5" result="eb"/><feFlood flood-color="#9fb4ff" flood-opacity=".7"/><feComposite in2="eb" operator="in" result="rim"/>
 <feMerge><feMergeNode in="s"/><feMergeNode in="rim"/></feMerge></filter>
<filter id="mist" x="-20%" y="-20%" width="140%" height="140%" color-interpolation-filters="sRGB"><feFlood flood-color="#c9d2ff"/><feComposite in2="SourceAlpha" operator="in"/><feGaussianBlur stdDeviation="5"/></filter>
<filter id="soft" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="6"/></filter>
<filter id="softer" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="14"/></filter>
<radialGradient id="gHalo"><stop offset="0" stop-color="#fff6d0" stop-opacity=".55"/><stop offset=".35" stop-color="#fff6d0" stop-opacity=".18"/><stop offset="1" stop-color="#fff6d0" stop-opacity="0"/></radialGradient>
<radialGradient id="gStar"><stop offset="0" stop-color="#fffbe8" stop-opacity=".9"/><stop offset=".25" stop-color="#fff2c0" stop-opacity=".35"/><stop offset="1" stop-color="#fff2c0" stop-opacity="0"/></radialGradient>
<radialGradient id="gFireGlow"><stop offset="0" stop-color="#ffcf73" stop-opacity=".85"/><stop offset=".3" stop-color="#ff9a3c" stop-opacity=".4"/><stop offset="1" stop-color="#ff7a2a" stop-opacity="0"/></radialGradient>
<radialGradient id="gFly"><stop offset="0" stop-color="#eaff9e" stop-opacity=".8"/><stop offset=".3" stop-color="#d8f57a" stop-opacity=".25"/><stop offset="1" stop-color="#d8f57a" stop-opacity="0"/></radialGradient>
<radialGradient id="gShade"><stop offset="0" stop-color="#0a0612" stop-opacity=".9"/><stop offset=".6" stop-color="#0a0612" stop-opacity=".4"/><stop offset="1" stop-color="#0a0612" stop-opacity="0"/></radialGradient>
<radialGradient id="gEmber"><stop offset="0" stop-color="#ffe7a8"/><stop offset="1" stop-color="#ff9a3c" stop-opacity="0"/></radialGradient>
<pattern id="grain" patternUnits="userSpaceOnUse" width="200" height="200"><image id="grainImg" width="200" height="200" href="data:image/gif;base64,R0lGODlhAQABAAAAACw="/></pattern>
`;
/* Paper grain: made once on a canvas at start-up, so it costs nothing in the file. */
function makeGrain(){
 try{
  const c=document.createElement('canvas');c.width=c.height=400;const x=c.getContext('2d');if(!x)return;
  const R=rng(77),im=x.createImageData(400,400),D=im.data;
  for(let i=0;i<D.length;i+=4){const v=R();const dark=v<.5;D[i]=D[i+1]=D[i+2]=dark?20:255;D[i+3]=Math.round((dark?.5-v:v-.5)*2*(dark?34:26))}
  x.putImageData(im,0,0);
  x.lineCap='round';
  for(let i=0;i<150;i++){const a=R()*6.283,l=8+R()*26,px=R()*400,py=R()*400;
   x.strokeStyle=i%3?'rgba(255,255,255,.10)':'rgba(30,20,10,.07)';x.lineWidth=.6+R()*.8;
   x.beginPath();x.moveTo(px,py);x.quadraticCurveTo(px+Math.cos(a+.6)*l*.6,py+Math.sin(a+.6)*l*.6,px+Math.cos(a)*l,py+Math.sin(a)*l);x.stroke()}
  const u=c.toDataURL('image/png');
  document.querySelectorAll('#grainImg').forEach(e=>{e.setAttribute('href',u);e.setAttributeNS('http://www.w3.org/1999/xlink','href',u)});
 }catch(e){}
}
const grain=(o=1)=>`<rect width="800" height="500" fill="url(#grain)" opacity="${o}" pointer-events="none"/>`;

/* ---------- sky, stars, moon, light ---------- */
let GID=0;
function lgrad(stops,x1=0,y1=0,x2=0,y2=1,units=''){const id='lg'+(++GID);
 return {id,def:`<linearGradient id="${id}" x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}"${units?` gradientUnits="${units}"`:''}>${stops.map(([o,c,a=1])=>`<stop offset="${o}" stop-color="${c}"${a<1?` stop-opacity="${a}"`:''}/>`).join('')}</linearGradient>`}}
function rgrad(stops,cx=.5,cy=.5,r=.5,units='',fx,fy){const id='rg'+(++GID);
 return {id,def:`<radialGradient id="${id}" cx="${cx}" cy="${cy}" r="${r}"${fx!=null?` fx="${fx}" fy="${fy}"`:''}${units?` gradientUnits="${units}"`:''}>${stops.map(([o,c,a=1])=>`<stop offset="${o}" stop-color="${c}"${a<1?` stop-opacity="${a}"`:''}/>`).join('')}</radialGradient>`}}
const defs=(...g)=>`<defs>${g.map(x=>x.def).join('')}</defs>`;
/* A sky that glows from behind, lighter at the horizon. */
function skyRect(stops,glow){const g=lgrad(stops);let s=defs(g)+`<rect width="800" height="500" fill="url(#${g.id})"/>`;
 if(glow){const r=rgrad([[0,glow[2],glow[3]||.55],[1,glow[2],0]],.5,.5,.5);s+=defs(r)+ell(glow[0],glow[1],glow[4]||520,glow[5]||220,`url(#${r.id})`)}
 return s}
/* Pin-prick stars: tiny holes in the sky paper, a few with a halo; tw = how many twinkle. */
function starfield(seed,n,ymax,tw=6,box=[0,0,800,500]){const R=rng(seed);let s='',t='';
 for(let i=0;i<n;i++){const x=box[0]+R()*(box[2]-box[0]),y=box[1]+R()*(ymax-box[1]),r=R()<.85?.5+R()*.9:1.3+R()*.8,o=.45+R()*.55;
  if(i<tw)t+=`<g transform="translate(${f1(x)} ${f1(y)})"><g class="tw" style="animation-delay:${f1(-R()*3)}s">${circ(0,0,r*5,'url(#gStar)')}${circ(0,0,r,'#fffbea')}</g></g>`;
  else s+=circ(x,y,r,'#fff8e0',` opacity="${f1(o*10)/10}"`)}
 return `<g>${s}</g>${t}`}
/* Truntum star: the batik star-flower (four round petals, four seed dots between), cut out of the sky. */
function truntum(x,y,s=1,d=0,c='#fff4c8'){
 const petal='M0 -9.5 Q5 -6 1.4 -2 L0 -1.4 L-1.4 -2 Q-5 -6 0 -9.5Z';
 let p='';for(let k=0;k<4;k++)p+=`<path d="${petal}" transform="rotate(${k*90})" fill="${c}"/>`;
 for(let k=0;k<4;k++)p+=circ(Math.cos(rad(k*90+45))*6.2,Math.sin(rad(k*90+45))*6.2,1.3,c);
 return `<g transform="translate(${f1(x)} ${f1(y)}) scale(${s})"><g class="tw" style="animation-delay:${d}s">${circ(0,0,22,'url(#gStar)')}${p}${circ(0,0,2.2,'#ffe08a')}</g></g>`}
/* The thin moon lying like a smile, with the faint rest of the disc (earthshine). */
function crescent(x,y,r=24,th=.30,o={}){const {halo=true,earth=true,w='bulan',tilt=0}=o;
 const inner=f1(r*(1-th*2));
 let s=`<g transform="translate(${f1(x)} ${f1(y)}) rotate(${tilt})"><g data-w="${w}">`;
 if(halo)s+=`<g class="pulse">${circ(0,4,r*4.2,'url(#gHalo)')}</g>`;
 if(earth)s+=circ(0,0,r,'#5d6aa6',' opacity=".35"');
 s+=path(`M${-r} 0A${r} ${r} 0 0 0 ${r} 0A${r} ${inner} 0 0 1 ${-r} 0Z`,'#fff4cc');
 return s+`</g></g>`}
/* Warm firelight: a glow plus a ring of light on the ground. */
/* The wide glow stays still (repainting a big area every frame is slow on tablets); a small one flickers. */
const fireGlow=(x,y,r=180,o=1)=>`<g pointer-events="none">${ell(x,y,r,r*.82,'url(#gFireGlow)',` opacity="${f1(o*.85)}"`)}<g class="pulse" style="animation-duration:1.6s">${ell(x,y+8,Math.min(r*.3,90),Math.min(r*.24,70),'url(#gFireGlow)',' opacity=".6"')}</g></g>`;

/* ---------- land ---------- */
/* A ridge line from the left edge to the right edge, then down to the bottom. */
function ridge(seed,y0,amp,n=7,ybot=520,jit=.5){const R=rng(seed),P=[];
 for(let i=0;i<=n;i++){P.push([-40+i*(880/n)+(R()-.5)*(880/n)*jit,y0+(R()-.5)*2*amp])}
 return smooth(P)+`L840 ${ybot}L-40 ${ybot}Z`}
function hillPath(P,ybot=520){return smooth(P)+`L${P[P.length-1][0]} ${ybot}L${P[0][0]} ${ybot}Z`}
/* Grass fringe cut along a ridge: tufts of blades standing on the top edge. */
function fringe(P,seed,fill,h=10,step=9,from=0,to=1){const R=rng(seed),C=spline(P,10);let d='';
 const n=C.length,a=Math.floor(from*(n-1)),b=Math.floor(to*(n-1));
 for(let i=a;i<b;i++){const [x0,y0]=C[i],[x1,y1]=C[i+1];const L=Math.hypot(x1-x0,y1-y0);const k=Math.max(1,Math.round(L/step));
  for(let j=0;j<k;j++){if(R()<.35)continue;const t=j/k,x=lerp(x0,x1,t),y=lerp(y0,y1,t)+1.5,hh=h*(.5+R()*.8),lean=(R()-.5)*h*.9;
   d+=`M${pt(x-2.2,y)}Q${pt(x+lean*.3,y-hh*.55)} ${pt(x+lean,y-hh)}Q${pt(x+lean*.2+1,y-hh*.45)} ${pt(x+2.2,y)}Z`}}
 return d?path(d,fill):''}
/* Wayang-style perforation: rows of little cut shapes, used to let light through dark paper. */
function perf(x,y,w,h,step,shape='drop',fill='#000',seed=5){const R=rng(seed);let d='';
 for(let yy=y;yy<y+h;yy+=step)for(let xx=x+((yy-y)/step%2?step/2:0);xx<x+w;xx+=step){
  const s=step*.22;
  if(shape==='drop')d+=`M${pt(xx,yy-s*1.6)}Q${pt(xx+s,yy)} ${pt(xx,yy+s*.9)}Q${pt(xx-s,yy)} ${pt(xx,yy-s*1.6)}Z`;
  else d+=`M${pt(xx-s,yy)}a${f1(s)} ${f1(s)} 0 1 0 ${f1(2*s)} 0a${f1(s)} ${f1(s)} 0 1 0 ${f1(-2*s)} 0Z`}
 return path(d,fill)}

/* Kunang-kunang: fireflies, soft dots of light that drift. */
function fireflies(seed,n,box,c='#e8ff9a'){const R=rng(seed);let s='';
 for(let i=0;i<n;i++){const x=box[0]+R()*(box[2]-box[0]),y=box[1]+R()*(box[3]-box[1]);
  s+=`<g transform="translate(${f1(x)} ${f1(y)})"><g class="drift${R()<.5?' slow':''}" style="animation-delay:${f1(-R()*6)}s"><g class="tw" style="animation-delay:${f1(-R()*3)}s;animation-duration:${f1(1.6+R()*1.4)}s">${circ(0,0,9,'url(#gFly)')}${circ(0,0,1.6,c)}</g></g></g>`}
 return s}

/* Height of a smooth ridge (through points P, left to right) at x: to stand someone on it. */
function yAt(P,x){const C=spline(P,16);for(let i=1;i<C.length;i++){if(C[i][0]>=x){const a=C[i-1],b=C[i];return lerp(a[1],b[1],(x-a[0])/((b[0]-a[0])||1))}}return C[C.length-1][1]}
