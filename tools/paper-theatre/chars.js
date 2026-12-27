/* ---------- shared gradients, registered once ---------- */
const REG=new Map();
const reg=(key,def)=>{if(!REG.has(key))REG.set(key,def);return key};
/* A hard two-tone split, like a second sheet of darker paper laid over one side. */
function split(a,b,at=.66,side=1,vertical=false){
 const id=`sp${a.slice(1)}${b.slice(1)}${Math.round(at*100)}${side>0?'r':'l'}${vertical?'v':''}`;
 const [x1,x2]=side>0?[0,1]:[1,0];
 reg(id,`<linearGradient id="${id}" x1="${vertical?0:x1}" y1="${vertical?x1:0}" x2="${vertical?0:x2}" y2="${vertical?x2:0}"><stop offset="0" stop-color="${a}"/><stop offset="${at}" stop-color="${a}"/><stop offset="${at}" stop-color="${b}"/><stop offset="1" stop-color="${b}"/></linearGradient>`);
 return `url(#${id})`;
}


/* ---------- the size lineup ----------
   One cast, one set of sizes. A page's s is the camera scale (how near the character is), the same for
   everyone standing at the same depth; each character's own size relative to Tika is set here, once, so
   Kancil can never end up taller than Tika by accident. Heights at s=1: Tika 194, Kancil 140, owl 97,
   slow loris 78, porcupine 42, frog 39 (in picture units, 500 = the picture's height). */
const CAST={raka:1,rakaSD:1,dimas:1,ayah:1.3,guru:1.25,bimo:1,siti:1.25,darto:1.3,kucing:1,dodi:1,nenek:1.25,bebek:1,kambing:1,gurita:1,tika:1,kancil:.9,owl:.72,kukang:.81,katak:.7,landak:.72,lala:.62,nara:1,sari:1,kiki:1,teman:1,besar:1.22,adik:.78,ibu:1.3,gajah:1,tikus:.62};
const sized=(n,o)=>Object.assign({},o,{s:(o.s==null?1:o.s)*CAST[n]});

/* ---------- connected limbs ----------
   Cut-out puppets look broken when every part has its own outline and shadow. As in cut-out animation
   (Toon Boom's "patch articulation"), a limb starts inside the part it hangs from, has no shadow or edge
   across the joint, and the joint is covered by its parent's colour. A limb is one smooth tube through
   shoulder (or hip), elbow (or knee) and wrist (or ankle); only the part past the elbow casts a shadow. */
function limb(P,w0,w1,fill,o={}){const {sh=.18,shFrom=.45,tip=null,tipLen=0}=o;
 const C=spline(P,6),n=C.length;const T=tube(C,t=>lerp(w0,w1,t));let s='';
 if(sh){const k=Math.floor(n*shFrom);if(n-k>2)s+=path(tube(C.slice(k),t=>lerp(lerp(w0,w1,shFrom),w1,t)).d,'#120c18',` opacity="${sh}" transform="translate(1.4 2)"`)}
 s+=path(T.d,fill);
 if(tip&&tipLen){/* a hoof or a cuff: the last bit of the same tube in another colour */
  let L=0,k=n-1;for(;k>0&&L<tipLen;k--)L+=Math.hypot(C[k][0]-C[k-1][0],C[k][1]-C[k-1][1]);
  const t0=k/(n-1);s+=path(tube(C.slice(k),t=>lerp(lerp(w0,w1,t0),w1,t)+.3,false,true).d,tip)}
 return s}
/* Angle (degrees, for rotate()) that turns a shape drawn pointing down (+y) to point from a to b. */
const aimDown=(a,b)=>Math.atan2(-(b[0]-a[0]),b[1]-a[1])*180/Math.PI;
/* A mitten hand pointing down its local +y axis, thumb towards +x (mirrored with side). */
const mitten=(x,y,ang,side,fill,line)=>`<g transform="translate(${f1(x)} ${f1(y)}) rotate(${f1(ang)}) scale(${side} 1)">${path('M-5.6 -2 Q-6.6 6 -3.6 9.6 Q0 12 3.6 9.6 Q6.4 6.4 5.6 -2Z',fill)}${path('M4.6 1 Q9.4 1.6 8.6 5.6 Q7.6 8 4.4 6.6Z',fill)}${line?`<path d="M4.4 2.6 Q3.4 5 4.2 6.8" fill="none" stroke="${line}" stroke-width="1" opacity=".5"/>`:''}</g>`;

/* ---------- Tika: girl in a yellow raincoat, a jointed paper puppet ---------- */
const TK={coat:'#f4c232',coatD:'#d99a1e',coatL:'#ffdf72',tog:'#6a3b20',boot:'#d2442e',bootD:'#a3301f',sole:'#3b2420',skin:'#b07650',skinD:'#8e5a3a',hair:'#231713',hairL:'#4d3428',ink:'#231512',cheek:'#ff7f6e'};
/* Arms: [upper, fore] angles in degrees (0 down, 90 outwards, 180 up, negative = across the body). */
const ARMSET={down:[[8,4],[8,4]],up:[[8,4],[158,172]],both:[[150,168],[150,168]],wide:[[105,120],[105,120]],chin:[[8,4],[18,-152]],
 reach:[[8,4],[62,48]],wave:[[8,4],[128,172]],hold:[[14,-96],[14,-96]],write:[[14,-96],[22,-118]],fall:[[140,175],[118,160]],
 hug:[[30,-70],[30,-70]],point:[[8,4],[96,104]],pointUp:[[14,-60],[148,150]],clasp:[[16,-70],[16,-70]],sit:[[22,-40],[22,-40]],swing:[[40,20],[-24,-10]],cheer:[[108,142],[108,142]]};
function tika(o={}){o=sized('tika',o);
 const {x=0,y=0,s=1,flip=false,rot=0,turn=0,look=[0,0],mood='happy',arms='down',legs='stand',w='Tika',lt=1,front=null,hold='',cls='',fx='chr',hairUp=0}=o;
 const K=TK,A=typeof arms==='string'?ARMSET[arms]:arms;
 const shade=(a,b)=>split(a,b,.64,flip?-lt:lt);
 const by=legs==='sila'?44:legs==='squat'?50:legs==='jump'?-6:0; /* how far the body drops */
 let g='';
 /* legs and boots */
 const boot=(bx,byy,ang=0,sc=1)=>`<g transform="translate(${f1(bx)} ${f1(byy)}) rotate(${ang}) scale(${sc})">${piece('M-8.5 -27 L8.5 -27 L9.5 -6 Q10 0 5 0 L-7 0 Q-10.5 0 -10 -5Z',K.boot)}${path('M-8.5 -27 L8.5 -27 L8.7 -22.5 L-8.7 -22.5Z','#ef6a4f')}${path('M-10.4 -3 L10 -3 Q10 0.6 5 0.6 L-7 0.6 Q-10.6 0.6 -10.4 -3Z',K.sole)}${path('M3 -26 L8.5 -26 L9.4 -6 Q9.6 -2 6 -2 L4 -2Z',K.bootD,' opacity=".55"')}</g>`;
 /* legs start inside the coat; the boot top covers the ankle */
 const leg=(hx,fx,fy,knee=0)=>limb([[hx,-62],[lerp(hx,fx,.5)+knee,lerp(-62,fy-22,.5)],[fx,fy-20]],5.6,5,K.skin,{sh:0});
 if(legs==='stand'||legs==='walk'){
  const lift=legs==='walk'?9:0;
  g+=leg(-8.5,-9.5,0)+leg(8.5,legs==='walk'?11:9.5,-lift,legs==='walk'?3:0);
  g+=boot(-9.5,0)+boot(legs==='walk'?11:9.5,-lift,legs==='walk'?-8:0);
 }else if(legs==='jump'){
  g+=leg(-8.5,-18,-6,-6)+leg(8.5,19,-8,6);
  g+=boot(-18,-6,18)+boot(19,-8,-20);
 }else if(legs==='sila'){
  /* sitting cross-legged on the ground: knees out to the sides, boots crossed in front */
  g+=piece('M-40 -8 Q-44 -26 -22 -30 L22 -30 Q44 -26 40 -8 Q30 2 0 -2 Q-30 2 -40 -8Z',K.skin);
  g+=`<g transform="translate(-13 0) rotate(-74) scale(.92)">${boot(0,0).replace(/^<g transform="[^"]*"/,'<g')}</g>`;
  g+=`<g transform="translate(13 0) rotate(74) scale(.92)">${boot(0,0).replace(/^<g transform="[^"]*"/,'<g')}</g>`;
 }else if(legs==='squat'){
  g+=limb([[-6,-56],[-18,-40],[-14,-16]],6.2,5.6,K.skin,{sh:0})+limb([[6,-56],[18,-40],[14,-16]],6.2,5.6,K.skin,{sh:0});
  g+=boot(-13,0)+boot(13,0);
 }
 /* coat */
 const coat=`M-9 -121 Q-17 -121 -19 -114 Q-25 -90 -31 -50 Q-15 -43 0 -44 Q15 -43 31 -50 Q25 -90 19 -114 Q17 -121 9 -121Z`;
 let up='';
 up+=path('M-7 -134 L7 -134 L8 -114 L-8 -114Z',K.skin)+path('M-7 -129 Q0 -122 7 -129 L7 -125 Q0 -119 -7 -125Z',K.skinD,' opacity=".55"');
 up+=piece(coat,shade(K.coat,K.coatD),.22,1.6,2);
 up+=path('M-31 -50 Q-15 -43 0 -44 Q15 -43 31 -50 L31.6 -46 Q15 -39 0 -40 Q-15 -39 -31.6 -46Z',K.coatD,' opacity=".9"');
 up+=path('M-12 -121 L-2 -110 L-6 -103 L-17 -114Z M12 -121 L2 -110 L6 -103 L17 -114Z',K.coatD);
 up+=path('M-1 -110 L1 -110 L1 -47 L-1 -47Z',K.coatD,' opacity=".5"');
 for(const ty of [-98,-82,-66])up+=`<rect x="-3.4" y="${ty}" width="6.8" height="3" rx="1.5" fill="${K.tog}"/>`;
 up+=path('M-24 -70 L-11 -70 L-11 -64 L-24 -64Z M11 -70 L24 -70 L24 -64 L11 -64Z',K.coatD,' opacity=".8"');
 /* arms */
 const arm=(side,[a1,a2],hand=true)=>{const sx=side*16,sy=-112;
  const e=[sx+side*Math.sin(rad(a1))*23,sy+Math.cos(rad(a1))*23];const wv=[e[0]+side*Math.sin(rad(a2))*21,e[1]+Math.cos(rad(a2))*21];
  /* the sleeve grows out of the coat's shoulder: it starts inside the coat, so there is no seam */
  let a=limb([[side*8,-115],[sx,sy],e,wv],7.4,6.2,K.coat,{sh:.2,shFrom:.5});
  /* a crease along the sleeve so it reads against the coat, and the cuff */
  a+=line(`M${pt(lerp(sx,e[0],.35),lerp(sy,e[1],.35)+2)}Q${pt(e[0],e[1]+1)} ${pt(lerp(e[0],wv[0],.7),lerp(e[1],wv[1],.7))}`,K.coatD,1.4,' opacity=".55"');
  a+=path(capsule(lerp(e[0],wv[0],.8),lerp(e[1],wv[1],.8),wv[0],wv[1],6.4,6.4),K.coatD);
  if(hand)a+=mitten(wv[0],wv[1],aimDown(e,wv),side,K.skin,K.skinD);
  return a};
 const head=()=>{let h=`<g transform="translate(0 -152) rotate(${o.tilt||0})">`;
  const tx=turn*7,ty=(look[1]||0)*5;
  /* hair (back), lifting when falling */
  h+=piece(`M-37 24 Q-40 ${-4-hairUp*10} -33 -24 Q-20 -40 0 -41 Q20 -40 33 -24 Q40 ${-4-hairUp*10} 37 24 Q30 ${28-hairUp*14} 22 ${24-hairUp*10} L-22 ${24-hairUp*10} Q-30 ${28-hairUp*14} -37 24Z`,K.hair,.25,1.4,2);
  h+=piece(`M${-28+tx*.2} -8 Q${-31+tx*.2} 14 ${-16+tx*.3} 27 Q${tx*.4} 33 ${16+tx*.3} 27 Q${31+tx*.2} 14 ${28+tx*.2} -8 Q${30+tx*.2} -27 ${tx*.2} -30 Q${-30+tx*.2} -27 ${-28+tx*.2} -8Z`,K.skin,.15);
  /* fringe: a blunt cut with two little notches */
  h+=path(`M-34 -2 Q-36 -24 -22 -35 Q0 -45 22 -35 Q36 -24 34 -2 Q31 -9 26 -10 Q${18+tx} -13 ${12+tx} -12 L${9+tx} -16 L${6+tx} -12 Q${-2+tx} -13 ${-8+tx} -12 L${-11+tx} -16 L${-14+tx} -11 Q${-24+tx*.5} -11 -29 -8 Q-32 -6 -34 -2Z`,K.hair);
  h+=line(`M${-20+tx*.4} -33 Q${-4+tx*.4} -40 ${14+tx*.4} -36`,K.hairL,2.2,' opacity=".9"');
  /* star clip */
  h+=`<g transform="translate(${-23+tx*.3} -21) rotate(12)">${path('M0 -6 L1.8 -1.8 L6 0 L1.8 1.8 L0 6 L-1.8 1.8 L-6 0 L-1.8 -1.8Z','#ffd84a')}${circ(0,0,1.4,'#e59a1c')}</g>`;
  /* face */
  const ex=tx+(look[0]||0)*1.6,ey=2+ty+(look[1]||0)*1.4;
  h+=ell(-19+tx*.7,13+ty*.5,5.2,3.3,K.cheek,' opacity=".38"')+ell(19+tx*.7,13+ty*.5,5.2,3.3,K.cheek,' opacity=".38"');
  const eye=(cx)=>{if(mood==='calm'||mood==='joy')return line(`M${f1(cx-4)} ${f1(ey+1)} Q${f1(cx)} ${f1(ey-3.5)} ${f1(cx+4)} ${f1(ey+1)}`,K.ink,2.4);
   if(mood==='sleep')return line(`M${f1(cx-4)} ${f1(ey)} Q${f1(cx)} ${f1(ey+3.5)} ${f1(cx+4)} ${f1(ey)}`,K.ink,2.2);
   const big=mood==='o'||mood==='scared'?1.2:1;
   return ell(cx,ey,3.4*big,4.5*big,K.ink)+circ(cx+1.2,ey-1.7,1.25,'#fff')};
  h+=eye(-11+tx)+eye(11+tx);
  const bw={worried:[3,-1.5],think:[-1,2],o:[-2,-2],scared:[3,-3],sad:[3,0],determined:[-2.5,1]}[mood]||[0,0];
  h+=line(`M${f1(-15+tx)} ${f1(-7+ty+bw[1])} Q${f1(-11+tx)} ${f1(-9+ty+bw[1])} ${f1(-7+tx)} ${f1(-7+ty+bw[1]-bw[0])}`,K.hair,1.8);
  h+=line(`M${f1(15+tx)} ${f1(-7+ty+bw[1])} Q${f1(11+tx)} ${f1(-9+ty+bw[1])} ${f1(7+tx)} ${f1(-7+ty+bw[1]-bw[0])}`,K.hair,1.8);
  h+=line(`M${f1(-1.6+tx*1.1)} ${f1(9+ty)} q1.8 1.6 3.6 0`,K.skinD,1.6);
  const mx=tx*1.05,my=17+ty;
  const M={happy:`M${f1(mx-6)} ${f1(my-1)} Q${f1(mx)} ${f1(my+5)} ${f1(mx+6)} ${f1(my-1)}`,calm:`M${f1(mx-4.5)} ${f1(my)} Q${f1(mx)} ${f1(my+3)} ${f1(mx+4.5)} ${f1(my)}`,
   think:`M${f1(mx-5)} ${f1(my+1)} Q${f1(mx+1)} ${f1(my-1)} ${f1(mx+6)} ${f1(my)}`,neutral:`M${f1(mx-4)} ${f1(my+.5)} L${f1(mx+4)} ${f1(my+.5)}`,
   worried:`M${f1(mx-5)} ${f1(my+1.5)} Q${f1(mx-2.5)} ${f1(my-1)} ${f1(mx)} ${f1(my+1)} Q${f1(mx+2.5)} ${f1(my+3)} ${f1(mx+5)} ${f1(my+.5)}`,sad:`M${f1(mx-5)} ${f1(my+2)} Q${f1(mx)} ${f1(my-2)} ${f1(mx+5)} ${f1(my+2)}`,
   determined:`M${f1(mx-5)} ${f1(my)} Q${f1(mx)} ${f1(my+2.5)} ${f1(mx+5)} ${f1(my-.5)}`,sleep:`M${f1(mx-3)} ${f1(my+.5)} Q${f1(mx)} ${f1(my+2)} ${f1(mx+3)} ${f1(my+.5)}`};
  if(mood==='o'||mood==='scared')h+=ell(mx,my+1,3.4,4.4,'#6b231f');
  else if(mood==='big'||mood==='joy')h+=path(`M${f1(mx-8)} ${f1(my-2)} Q${f1(mx)} ${f1(my+11)} ${f1(mx+8)} ${f1(my-2)} Q${f1(mx)} ${f1(my+1)} ${f1(mx-8)} ${f1(my-2)}Z`,'#6b231f')+path(`M${f1(mx-4)} ${f1(my+4.6)} Q${f1(mx)} ${f1(my+2.4)} ${f1(mx+4)} ${f1(my+4.6)} Q${f1(mx)} ${f1(my+7.6)} ${f1(mx-4)} ${f1(my+4.6)}Z`,'#e8776b');
  else h+=line(M[mood]||M.happy,K.ink,2.2);
  return h+'</g>'};
 const AL=arm(-1,A[0]),AR=arm(1,A[1]);
 if(front==='r')up+=AL+head()+AR;else if(front==='l')up+=AR+head()+AL;else up+=head()+AL+AR;
 up+=hold;
 g+=`<g transform="translate(0 ${by})">${up}</g>`;
 return `<g ${at(x,y,s,flip,rot)}><g data-w="${w}" ${fx?`filter="url(#${fx})"`:''}${cls?` class="${cls}"`:''}>${g}</g></g>`;
}

/* ---------- Kancil: lesser mouse-deer in a red vest ---------- */
const KC={fur:'#a9592c',furD:'#713617',furL:'#c9773f',cream:'#f3dcb6',white:'#fbf4e6',vest:'#c9332a',vestD:'#962119',btn:'#f2c043',hoof:'#3a2420',ink:'#1f1310',nose:'#2a1a16'};
const KARMS={back:[[24,60],[-30,-60]],offer:[[-40,-70],[64,80]],lap:[[18,-60],[18,-60]],pointUp:[[10,4],[128,134]],clasp:[[22,-84],[22,-84]],down:[[10,4],[10,4]],up:[[10,4],[150,170]],both:[[140,160],[140,160]],head:[[10,4],[150,-150]],point:[[10,4],[95,100]],
 hold:[[20,-80],[20,-80]],bow:[[-10,-30],[-10,-30]],wave:[[130,176],[10,4]],run:[[60,110],[-50,-10]],scared:[[40,150],[40,150]],cover:[[30,-150],[30,-150]],cheer:[[118,150],[118,150]]};
function kancil(o={}){o=sized('kancil',o);
 const {x=0,y=0,s=1,flip=false,rot=0,mood='happy',arms='down',legs='stand',w='Kancil',cls='',hold='',fx='chr',look=[0,0],ears=0,lt=1,outfit='vest',back='',chest=''}=o; /* chest (e.g. a beating heart) is drawn on top, so a page can animate it without splitting the baked picture */
 const K=KC,A=typeof arms==='string'?KARMS[arms]:arms;
 const bow=arms==='bow'?28:0;
 let g='';
 /* tiny tail */
 g+=piece('M-14 -66 Q-28 -70 -25 -60 Q-22 -55 -13 -58Z',K.fur)+path('M-24 -62 Q-23 -57 -15 -58 L-15 -61Z',K.white);
 /* legs: slim, with a backward knee and little hooves */
 const leg=(lx,run=0)=>{const k=[lx-3+run*8,-30-run*6],a=[lx+2+run*14,-10-run*10];
  return path(`M${pt(lx-5,-56)}Q${pt(k[0]-6,k[1])} ${pt(a[0]-3,a[1])}L${pt(a[0]-2,1-run*10)}L${pt(a[0]+3.5,1-run*10)}L${pt(a[0]+3,a[1])}Q${pt(k[0]+5,k[1])} ${pt(lx+5,-56)}Z`,K.fur)+path(`M${pt(a[0]-3,-5-run*10)}L${pt(a[0]+4,-5-run*10)}L${pt(a[0]+4.5,1-run*10)}L${pt(a[0]-3.4,1-run*10)}Z`,K.hoof)};
 if(legs==='run'){g+=leg(-6,-0.6)+leg(7,0.7)+ell(0,-56,17,11,K.fur)}
 else if(legs==='sit'){g+=piece('M-22 -4 Q-28 -26 -8 -30 Q14 -32 22 -20 Q28 -10 20 -2 Q0 2 -22 -4Z',split(K.fur,K.furD,.7,flip?-lt:lt))+piece('M10 -8 L34 -8 Q38 -6 36 -2 L10 -2Z',K.fur)+path('M30 -8 L37 -8 L38 -2 L30 -2Z',K.hoof)+piece('M-18 -2 L-2 -2 L-2 3 L-18 3Z',K.furD)+path('M-22 -2 L-15 -2 L-15 3 L-22 3Z',K.hoof)}
 else g+=leg(-7)+leg(7)+ell(0,-56,17,11,K.fur);
 const body=()=>{let b='';
  b+=piece('M-20 -98 Q-28 -78 -22 -56 Q-12 -42 4 -44 Q22 -46 22 -66 Q24 -92 10 -106 Q-10 -114 -20 -98Z',split(K.fur,K.furD,.7,flip?-lt:lt),.22);
  b+=path('M2 -104 Q16 -96 16 -74 Q15 -54 2 -50 Q8 -74 2 -104Z',K.cream);
  /* vest */
  if(outfit==='vest'){
  b+=piece('M-21 -96 Q-26 -76 -21 -58 Q-14 -50 -6 -52 L-4 -100 Q-14 -106 -21 -96Z',K.vest,.2)+piece('M8 -104 Q19 -94 19 -72 Q19 -60 13 -54 L8 -55 Q12 -80 8 -104Z',K.vest,.2);
  b+=path('M-21 -60 Q-14 -52 -6 -53 L-6 -57 Q-14 -56 -21 -63Z',K.vestD);
  b+=circ(-8,-88,2.4,K.btn)+circ(-8,-74,2.4,K.btn);}
  return b};
 const arm=(side,[a1,a2],front)=>{const sx=side*9,sy=-96;const e=[sx+side*Math.sin(rad(a1))*20,sy+Math.cos(rad(a1))*20];const h=[e[0]+side*Math.sin(rad(a2))*19,e[1]+Math.cos(rad(a2))*19];
  /* the foreleg grows out of the shoulder (starts inside the body) and ends in a little dark hoof */
  return limb([[side*4,-100],[sx,sy],e,h],6.4,3.6,front?K.furL:K.furD,{sh:front?.2:0,shFrom:.5,tip:K.hoof,tipLen:5})};
 /* the neck joins body and head, so the head never floats */
 const neck=()=>path('M-12 -100 Q-12 -116 0 -120 Q12 -121 16 -110 L14 -94 Q2 -88 -10 -94Z',K.fur);
 const head=()=>{let h='';
  const ea=ears||({scared:-34,shy:-22,up:10}[mood]||0);
  /* small, rounded ears set far back */
  const ear=(cx,cy,r0,fill)=>`<g transform="rotate(${-ea} ${cx} ${cy+8})">${piece(`M${cx-4.6} ${cy+7}Q${cx-7} ${cy-8} ${cx} ${cy-10}Q${cx+7} ${cy-8} ${cx+4.6} ${cy+7}Z`,fill)}${path(`M${cx-2.4} ${cy+5}Q${cx-4} ${cy-4} ${cx} ${cy-6}Q${cx+4} ${cy-4} ${cx+2.4} ${cy+5}Z`,'#d99a7f')}</g>`;
  h+=ear(-6,-144,0,K.furD);
  /* round head, short tapering muzzle, dark nose */
  h+=path('M-8 -118 Q-12 -138 2 -143 Q15 -146 21 -137 Q25 -130 30 -126 Q33.5 -122.5 30.5 -118.5 Q24 -114 14 -113 Q4 -111 -4 -112 Q-8 -114 -8 -118Z',K.fur);
  h+=path('M-8 -118 Q-12 -138 2 -143 Q-4 -132 -2 -118Z',K.furD,' opacity=".55"');
  h+=path('M15 -116 Q23 -116 30.5 -119 Q30.5 -115 25 -114 Q19 -113 13 -114Z',K.cream);
  h+=ell(30.4,-122.4,3.2,2.8,K.nose);
  h+=ear(5,-146,0,K.fur);
  /* throat chevrons: the mouse-deer's white bib */
  h+=path('M-2 -112 Q6 -107 14 -112 L12 -104 Q6 -100 0 -104Z',K.white)+path('M0 -104 Q6 -99.5 12 -104 L10.5 -97 Q6 -94.5 1.5 -97Z',K.furD)+path('M1.5 -97 Q6 -94.5 10.5 -97 L8.6 -91 Q6 -89.6 3.4 -91Z',K.white);
  /* big dark eye */
  const ex=11+(look[0]||0)*1.6,ey=-130+(look[1]||0)*1.6;
  if(mood==='shy'||mood==='calm')h+=line(`M${ex-4.6} ${ey+1} Q${ex} ${ey+(mood==='calm'?-3.6:3.6)} ${ex+4.6} ${ey+1}`,K.ink,2.3);
  else if(mood==='scared')h+=ell(ex,ey,6,6.6,'#fff')+ell(ex+.8,ey+.6,2.8,3.2,K.ink)+line(`M${ex-6} ${ey-9.5} L${ex+6} ${ey-7}`,K.furD,2.2);
  else h+=ell(ex,ey,5.4,6.4,K.ink)+circ(ex+1.8,ey-2.2,1.9,'#fff')+circ(ex-1.6,ey+2.2,.8,'#fff',' opacity=".6"');
  if(mood==='happy'||mood==='up')h+=line(`M${ex-6} ${ey-9} Q${ex} ${ey-11} ${ex+5} ${ey-9}`,K.furD,1.8);
  /* mouth */
  h+=mood==='scared'?ell(25,-115.5,2,2.6,'#6b231f'):mood==='happy'||mood==='up'?line('M20 -116 Q24.5 -112.5 29 -116.5',K.ink,1.7):line('M21 -115.5 L28 -115.5',K.ink,1.5);
  h+=ell(8,-122,4.4,2.8,'#ff7f6e',` opacity="${mood==='shy'?.6:.3}"`);
  return `<g transform="rotate(${bow?18:0} 0 -112)">${h}</g>`};
 let up='';
 /* a leaf scarf: Cil's mark in Batu Bersinar */
 const scarf=()=>outfit!=='scarf'?'':`<g transform="rotate(${bow?18:0} 0 -112)">${piece('M-12 -106 Q2 -100 16 -108 L17 -100 Q2 -92 -12 -98Z','#4f9a3e',.22)}${piece('M-8 -100 Q-20 -92 -18 -74 Q-10 -84 -4 -98Z','#3f8a33',.22)}${line('M-16 -78 Q-12 -88 -6 -98','#2f6a27',1.2,' opacity=".7"')}</g>`;
 if(arms==='back')up+=arm(1,A[1],false)+back+arm(-1,A[0],false)+body()+neck()+head()+scarf()+chest+hold;
 else up+=arm(-1,A[0],false)+body()+neck()+head()+scarf()+arm(1,A[1],true)+chest+hold;
 g+=`<g transform="translate(0 ${legs==='sit'?32:0}) rotate(${bow} 0 -50)">${up}</g>`;
 return `<g ${at(x,y,s,flip,rot)}><g data-w="${w}" ${fx?`filter="url(#${fx})"`:''}${cls?` class="${cls}"`:''}>${g}</g></g>`;
}


/* ---------- Lala: a little hedgehog (landak) with a pink flower in her spines ---------- */
const LL={sp:'#5a3d2e',spD:'#3d281e',tip:'#e9d6b8',fur:'#8a6046',face:'#f1d9b6',faceD:'#d9b98f',nose:'#3a2420',ink:'#1d130f',flower:'#ff8fb8',flowerD:'#e0628f',heart:'#ffd23f',foot:'#7a4f36'};
const LARMS={down:[[14,6],[14,6]],hold:[[30,-70],[30,-70]],knock:[[30,-70],[120,150]],pat:[[30,-70],[70,40]],reach:[[60,80],[70,90]],wave:[[14,6],[140,170]],hug:[[40,-90],[40,-90]]};
function lala(o={}){o=sized('lala',o);
 const {x=0,y=0,s=1,flip=false,rot=0,mood='happy',arms='down',sit=false,w='Lala',cls='',hold='',fx='chr',look=[0,0],tears=false,shiver=false}=o;
 const K=LL,A=typeof arms==='string'?LARMS[arms]:arms;let g='';
 const R=rng(57);
 /* feet */
 if(sit)g+=path(capsule(4,-8,34,-6,7,6.5),K.foot)+path(capsule(-6,-6,24,-2,7,6.5),K.foot);
 else g+=path(capsule(-10,-14,-8,-2,7,6.5),K.foot)+path(capsule(14,-14,18,-2,7,6.5),K.foot)+ell(-6,-1,9,4,K.foot)+ell(21,-1,9,4,K.foot);
 const oy=sit?10:0;
 let b='';
 /* spines: a fan of cut paper quills over the back and head, pale tips */
 let qd='',td='';for(let i=0;i<34;i++){const a=88+i*(170/33)+(R()-.5)*5,L=26+R()*12,bx=-2+Math.cos(rad(a))*40,by=-62-Math.sin(rad(a))*44;
  const ex=bx+Math.cos(rad(a))*L,ey=by-Math.sin(rad(a))*L,nx=-Math.sin(rad(a))*5,ny=-Math.cos(rad(a))*5;
  qd+=`M${pt(bx+nx,by+ny)}L${pt(ex,ey)}L${pt(bx-nx,by-ny)}Z`;const tx=lerp(bx,ex,.74),ty=lerp(by,ey,.74);td+=`M${pt(tx+nx*.3,ty+ny*.3)}L${pt(ex,ey)}L${pt(tx-nx*.3,ty-ny*.3)}Z`}
 b+=piece(qd,K.spD,.22)+path(td,K.tip,' opacity=".85"');
 /* body: one round shape, spiny coat over it, soft face and belly in front */
 b+=path('M0 -114 Q38 -112 44 -70 Q48 -26 14 -14 Q-18 -8 -36 -30 Q-48 -54 -38 -86 Q-26 -114 0 -114Z',split(K.sp,K.spD,.7,flip?-1:1));
 /* little arms grow out of the sides (behind the belly for the far arm) */
 const arm=(side,[a1,a2],front)=>{const sx=8+side*14,sy=-62;const e=[sx+side*Math.sin(rad(a1))*17,sy+Math.cos(rad(a1))*17];const h=[e[0]+side*Math.sin(rad(a2))*16,e[1]+Math.cos(rad(a2))*16];
  return limb([[sx-side*6,sy-2],[sx,sy],e,h],7.2,5.6,front?K.fur:'#6e4a35',{sh:front?.2:0,shFrom:.5})+circ(h[0],h[1],5.8,front?K.fur:'#6e4a35')};
 b=arm(-1,A[0],false)+b;
 b+=path('M8 -102 Q36 -100 40 -70 Q42 -40 20 -26 Q2 -18 -10 -30 Q-20 -50 -12 -80 Q-4 -100 8 -102Z',K.face);
 b+=path('M8 -102 Q36 -100 40 -70 Q42 -40 20 -26 Q30 -50 28 -72 Q24 -94 8 -102Z',K.faceD,' opacity=".55"');
 /* snout pointing right, nose, ear */
 b+=path('M30 -88 Q46 -88 54 -80 Q56 -74 50 -72 Q40 -70 30 -74Z',K.face)+ell(54,-79,4.2,3.6,K.nose);
 b+=circ(10,-104,6.4,K.faceD)+circ(10,-104,3.2,'#e9a6a0');
 /* face */
 const ex=30+(look[0]||0)*1.4,ey=-90+(look[1]||0)*1.4;
 if(mood==='calm')b+=line(`M${ex-5} ${ey} Q${ex} ${ey-4} ${ex+5} ${ey}`,K.ink,2.4);
 else b+=ell(ex,ey,4.4,5,K.ink)+circ(ex+1.4,ey-1.8,1.5,'#fff');
 const br={sad:`M${ex-7} ${ey-8} L${ex+4} ${ey-11}`,pout:`M${ex-7} ${ey-12} L${ex+5} ${ey-8}`,worried:`M${ex-6} ${ey-9} L${ex+4} ${ey-11}`}[mood];
 if(br)b+=line(br,K.ink,2.2);
 const M={happy:'M36 -76 Q41 -71 46 -75',big:'M35 -77 Q41 -66 47 -76Z',sad:'M36 -72 Q41 -76 46 -72',pout:'M37 -73 Q41 -76 45 -73',neutral:'M37 -74 L45 -74',calm:'M37 -75 Q41 -72 45 -75',o:''};
 b+=mood==='o'?ell(41,-73,2.6,3.4,'#6b231f'):mood==='big'?path(M.big,'#6b231f'):line(M[mood]||M.happy,K.ink,2);
 b+=ell(26,-79,4.6,3,'#ff7f6e',' opacity=".35"');
 /* the pink flower in her spines */
 let fl='';for(let k=0;k<5;k++){const a=rad(k*72-90);fl+=ell(Math.cos(a)*6.5,Math.sin(a)*6.5,5.2,4,K.flower,` transform="rotate(${k*72} ${f1(Math.cos(a)*6.5)} ${f1(Math.sin(a)*6.5)})"`)}
 b+=`<g transform="translate(-24 -110) rotate(-14)">${fl}${circ(0,0,4,K.heart)}</g>`;
 b+=arm(1,A[1],true);
 if(tears)b+=`<g class="tear"><path d="M${ex+2} ${ey+6} q-3 6 0 9 q3 -3 0 -9Z" fill="#8fd3ff"/></g><g class="tear" style="animation-delay:1.1s"><path d="M${ex+5} ${ey+5} q-3 6 0 9 q3 -3 0 -9Z" fill="#8fd3ff"/></g>`;
 b+=hold;
 g+=`<g transform="translate(0 ${oy})">${b}</g>`;
 let out=`<g ${at(x,y,s,flip,rot)}><g data-w="${w}" ${fx?`filter="url(#${fx})"`:''}${cls?` class="${cls}"`:''}>${g}</g></g>`;
 if(shiver)out+=`<g ${at(x,y,s,flip)} pointer-events="none"><g class="wob">${line('M-58 -96 q-6 6 0 12 q6 6 0 12 M-64 -56 q-6 6 0 12 q6 6 0 12 M64 -40 q6 6 0 12 q-6 6 0 12','#cfe3ff',2.6,' opacity=".8"')}</g></g>`;
 return out}

/* ---------- Burung Hantu: a buffy fish owl (beluk ketupa) who keeps a notebook ---------- */
const OW={body:'#b07f4b',dark:'#6d4626',light:'#d9b583',face:'#ecd5a8',brow:'#f6ead0',eye:'#f6c21c',ink:'#1d140f',bill:'#3b3a40',leg:'#c8b689',bar:'#e2c58a'};
function owl(o={}){o=sized('owl',o);
 const {x=0,y=0,s=1,flip=false,rot=0,wings='fold',mood='calm',w='Burung Hantu',cls='',hold='',fx='chr',look=[0,0]}=o;
 const K=OW;let g='';
 const wing=side=>{if(wings==='fold')return '';
  const up=wings==='open'?1:wings==='point'?0:0;
  if(wings==='point'&&side<0)return piece('M-24 -30 Q-46 -14 -40 18 Q-30 6 -22 2Z',K.dark);
  /* an open, rounded wing with yellowish and dark bands */
  const sx=side;let d=`M${24*sx} -38 Q${70*sx} ${-86+up*8} ${112*sx} -58 Q${104*sx} -48 ${100*sx} -40 Q${92*sx} -34 ${86*sx} -28 Q${76*sx} -24 ${70*sx} -16 Q${56*sx} -12 ${44*sx} -2 Q${34*sx} -4 ${24*sx} -6Z`;
  if(wings==='point'&&side>0)d=`M24 -36 Q66 -76 118 -94 Q108 -80 104 -74 Q94 -66 88 -58 Q76 -50 68 -40 Q52 -30 40 -16 Q30 -16 24 -12Z`;
  let wg=piece(d,K.body,.25);
  for(let i=1;i<=4;i++){const t=i/5;wg+=line(wings==='point'&&side>0?`M${f1(24+t*20)} ${f1(-36+t*24)} Q${f1(50+t*30)} ${f1(-58+t*36)} ${f1(80+t*30)} ${f1(-80+t*34)}`:`M${f1((24+t*14)*sx)} ${f1(-36+t*30)} Q${f1((54+t*18)*sx)} ${f1(-64+t*38)} ${f1((92+t*12)*sx)} ${f1(-56+t*34)}`,K.dark,3.2,' opacity=".75"')}
  return wg};
 g+=wing(-1)+wing(1);
 /* legs: long and bare */
 g+=line('M-9 24 L-11 44 M9 24 L11 44',K.leg,4.4)+line('M-17 46 L-11 44 L-12 49 M-11 44 L-5 47 M17 46 L11 44 L12 49 M11 44 L5 47',K.leg,2.6);
 /* body */
 g+=piece('M0 -52 Q30 -50 34 -14 Q36 18 18 30 Q0 38 -18 30 Q-36 18 -34 -14 Q-30 -50 0 -52Z',split(K.body,K.dark,.74,flip?-1:1),.24);
 g+=path('M0 -26 Q20 -24 22 2 Q22 24 0 30 Q-22 24 -22 2 Q-20 -24 0 -26Z',K.light);
 const R=rng(9);let st='';for(let i=0;i<9;i++){const sx=-14+R()*28,sy=-16+R()*38;st+=`M${f1(sx)} ${f1(sy)} q${f1(R()*1.6-.8)} 5 0 ${f1(6+R()*4)}`}
 g+=line(st,K.dark,2.4,' opacity=".8"');
 if(wings==='fold')g+=piece('M-30 -24 Q-40 0 -30 24 Q-22 20 -20 -6Z',K.dark)+piece('M30 -24 Q40 0 30 24 Q22 20 20 -6Z',K.dark);
 /* head */
 let h='';
 h+=piece('M-40 -78 Q-30 -70 -24 -66 L-20 -74Z M40 -78 Q30 -70 24 -66 L20 -74Z',K.dark);
 h+=piece('M-30 -64 Q-32 -84 0 -86 Q32 -84 30 -64 Q30 -46 0 -42 Q-30 -46 -30 -64Z',K.body,.2);
 h+=path('M-24 -62 Q-24 -76 0 -76 Q24 -76 24 -62 Q22 -48 0 -46 Q-22 -48 -24 -62Z',K.face);
 const ex=(look[0]||0)*2,ey=(look[1]||0)*2;
 for(const sx of [-1,1]){const cx=sx*11.5;
  h+=circ(cx,-62,8.6,K.eye)+circ(cx+ex,-62+ey,4.4,K.ink)+circ(cx+ex+1.6,-63.8+ey,1.4,'#fff');
  if(mood==='calm')h+=path(`M${cx-9.4} -64 Q${cx} -73 ${cx+9.4} -64 Q${cx} -67 ${cx-9.4} -64Z`,K.body);
  h+=line(`M${f1(cx-sx*1)} -71 Q${f1(cx+sx*6)} -76 ${f1(cx+sx*13)} -73`,K.brow,2.6)}
 h+=path('M-3.6 -60 Q0 -63 3.6 -60 L0 -50Z',K.bill);
 g+=`<g>${h}</g>`+hold;
 return `<g ${at(x,y,s,flip,rot)}><g data-w="${w}" ${fx?`filter="url(#${fx})"`:''}${cls?` class="${cls}"`:''}>${g}</g></g>`;
}

/* ---------- Naga: a long, timid Javanese naga with a little gold crown ---------- */
const NG={body:'#2f9483',dark:'#1d6c60',dark2:'#267a6c',light:'#5fc0aa',belly:'#f2dfac',bellyD:'#d9bf84',fin:'#ef7d47',finD:'#c95a2c',crown:'#eab33b',crownD:'#b97a1c',ink:'#132322',white:'#fffaf0'};
/* body: the centre line from tail tip to neck; width grows towards the neck.
   segs = list of {a,b,side,fins,belly} (a,b in 0..1 along the body), drawn in that order, so a later
   part lies over an earlier one like jointed paper; a gold band hides each joint.
   side +1/-1 picks which edge carries the fins (the belly band goes on the other edge). */
function nagaBody(P,o={}){const {wmax=30,wtail=3,segs=[{a:0,b:1}],side=1,pat=true,dense=false}=o;const K=NG;const F=Object.assign({body:K.body,dark2:K.dark2,belly:K.belly,light:K.light,fin:K.fin},o.fills||{});
 const C=dense?P.map(p=>p.slice()):spline(P,16),n=C.length;
 const W=t=>wtail+(wmax-wtail)*Math.pow(Math.sin(Math.min(1,t*1.3)*Math.PI/2),1.2);
 const Wa=C.map((p,i)=>W(i/(n-1)));
 const nrm=i=>{const a=C[Math.max(0,i-1)],b=C[Math.min(n-1,i+1)];let tx=b[0]-a[0],ty=b[1]-a[1];const m=Math.hypot(tx,ty)||1;return [tx/m,ty/m]};
 let s='';
 const band=i=>{i=Math.max(1,Math.min(n-2,i));const [tx,ty]=nrm(i),[cx,cy]=C[i],r=Wa[i]+1.6;
  return piece(`M${pt(cx-ty*r-tx*3.6,cy+tx*r-ty*3.6)}L${pt(cx+ty*r-tx*3.6,cy-tx*r-ty*3.6)}L${pt(cx+ty*r+tx*3.6,cy-tx*r+ty*3.6)}L${pt(cx-ty*r+tx*3.6,cy+tx*r+ty*3.6)}Z`,K.crown,.25)+line(`M${pt(cx-ty*r*.8,cy+tx*r*.8)}L${pt(cx+ty*r*.8,cy-tx*r*.8)}`,K.crownD,1.4)};
 for(const sg of segs){const sd=sg.side||side,fins=sg.fins!==false,belly=sg.belly!==false;
  const a=Math.round(sg.a*(n-1)),b=Math.round(sg.b*(n-1));const Cs=C.slice(a,b+1),Ws=Wa.slice(a,b+1);
  if(Cs.length<3)continue;
  /* fins along the back, like a little flame crest */
  if(fins){let fd='';for(let i=a+4;i<b-2;i+=6){const [tx,ty]=nrm(i),[cx,cy]=C[i],r=Wa[i]*sd,bx=cx-ty*r*.8,by=cy+tx*r*.8,h=(Wa[i]*.7+5)*sd,ww=Wa[i]*.5+2;
    fd+=`M${pt(bx-tx*ww,by-ty*ww)}Q${pt(bx-ty*h*1.15-tx*ww*.2,by+tx*h*1.15-ty*ww*.2)} ${pt(bx-ty*h+tx*ww*.9,by+tx*h+ty*ww*.9)}Q${pt(bx-ty*h*.3+tx*ww*.4,by+tx*h*.3+ty*ww*.4)} ${pt(bx+tx*ww,by+ty*ww)}Z`}
   if(fd)s+=piece(fd,F.fin,.25)}
  const T=tube(Cs,Ws,a===0||!!sg.capS,b===n-1);
  const tone=sg.tone==='dark2'?F.dark2:sg.tone||F.body;
  s+=sg.shadow===false?path(T.d,tone):piece(T.d,tone,.3,2.2,2.8);
  /* a lighter stripe where the light catches the back */
  s+=path(tube(Cs.map((p,i)=>{const [tx,ty]=nrm(a+i);const r=Ws[i]*.6*sd;return [p[0]-ty*r,p[1]+tx*r]}),Ws.map(r=>r*.2),a===0||!!sg.capS,b===n-1).d,F.light,' opacity=".5"');
  /* belly band on the other edge, with scale lines */
  if(belly){const bw=sg.bw||.4;s+=path(tube(Cs.map((p,i)=>{const [tx,ty]=nrm(a+i);const r=Ws[i]*(1-bw*1.1)*sd;return [p[0]+ty*r,p[1]-tx*r]}),Ws.map(r=>r*bw),a===0||!!sg.capS,b===n-1).d,F.belly);
   let sc='';for(let i=a+3;i<b-1;i+=4){const [tx,ty]=nrm(i),[cx,cy]=C[i],r=Wa[i]*sd;
    sc+=`M${pt(cx+ty*r*.14,cy-tx*r*.14)}Q${pt(cx+ty*r*.5+tx*Wa[i]*.25,cy-tx*r*.5+ty*Wa[i]*.25)} ${pt(cx+ty*r*.92,cy-tx*r*.92)}`}
   if(sc)s+=line(sc,K.bellyD,1.8)}
  /* wayang-style cut pattern down the back: little kawung ovals */
  if(pat&&sg.pat!==false){let pd='';for(let i=a+3;i<b-2;i+=5){const [tx,ty]=nrm(i),[cx,cy]=C[i],r=Wa[i],px=cx-ty*r*.36*sd,py=cy+tx*r*.36*sd,q=r*.15+1;
    pd+=`M${pt(px-tx*q*1.5,py-ty*q*1.5)}Q${pt(px-ty*q,py+tx*q)} ${pt(px+tx*q*1.5,py+ty*q*1.5)}Q${pt(px+ty*q,py-tx*q)} ${pt(px-tx*q*1.5,py-ty*q*1.5)}Z`}
   if(pd)s+=path(pd,K.dark,' opacity=".7"')}
  if(a>0&&sg.joint!==false)s+=band(a+1);
 }
 return s}
/* A coiled body: rings stacked like a coiled rope, then a neck rising to the head.
   rings: [[rx,ry,cy],...] bottom to top around centre x cx; a0 = start angle of the tail (degrees,
   0 = right, 90 = front, 180 = left, 270 = back); turns = how far it winds; neck = points to the head.
   Returns the dense centre line and the drawing order (back arcs, then front arcs top-down, then neck). */
function coil(cx,rings,a0,turns,neck,dir=1,neckSide=1){
 const C=[],tag=[],cyA=[];const nR=rings.length;const step=6;
 for(let d=0;d<=turns*360;d+=step){const th=a0+d*dir,f=d/(turns*360)*(nR-1);const k=Math.min(nR-2,Math.floor(f)),u=f-k;
  const [rx,ry,cy]=[0,1,2].map(j=>lerp(rings[k][j],rings[k+1][j],u));
  C.push([cx+Math.cos(rad(th))*rx,cy+Math.sin(rad(th))*ry]);cyA.push(cy);tag.push(Math.sin(rad(th))>0?'f':'b')}
 const nC=spline([C[C.length-1],...neck],8).slice(1);
 const all=C.concat(nC),N=all.length;
 const runs=[];let st=0;for(let i=1;i<=C.length;i++){if(i===C.length||tag[i]!==tag[st]){runs.push({a:st,b:Math.min(i,C.length-1),t:tag[st]});st=i}}
 /* +1 when the tube's left normal points away from the ring's own centre */
 const outer=r=>{const i=Math.floor((r.a+r.b)/2),p=all[i],q=all[Math.min(N-1,i+1)];const tx=q[0]-p[0],ty=q[1]-p[1];return Math.sign(-ty*(p[0]-cx)+tx*(p[1]-cyA[i]))||1};
 const segs=[];
 for(const r of runs)if(r.t==='b')segs.push({a:r.a/(N-1),b:Math.min(1,(r.b+1)/(N-1)),side:outer(r),fins:true,belly:false,joint:false,tone:'dark2',pat:false});
 for(const r of runs.slice().reverse())if(r.t==='f')segs.push({a:Math.max(0,(r.a-1)/(N-1)),b:Math.min(1,(r.b+1)/(N-1)),side:-outer(r),fins:false,belly:true,joint:false,shadow:false});
 segs.push({a:(C.length-9)/(N-1),b:1,side:neckSide,fins:true,belly:true,joint:false,shadow:false,bw:.3,capS:true});
 return {P:all,segs};
}
/* head: faces right (flip for left); mood changes eyes, brows and mouth */
function nagaHead(o={}){const {mood='happy',look=[0,0],blink=false}=o;const K=NG;let h='';
 /* little whisker-tendrils and beard */
 h+=line('M50 -6 Q66 -12 70 -2 Q72 6 64 6 M46 2 Q58 6 58 16 Q57 22 51 20',K.fin,2.2);
 h+=piece('M-6 18 Q2 34 -4 44 Q8 36 10 22Z',K.belly);
 /* head shape: rounded skull and soft snout */
 h+=piece('M-30 8 Q-34 -22 -10 -32 Q14 -40 30 -26 Q40 -20 52 -18 Q66 -14 64 0 Q62 12 46 14 Q30 22 10 22 Q-22 24 -30 8Z',K.body,.25);
 h+=path('M20 10 Q40 16 58 6 Q60 10 50 14 Q32 22 16 18Z',K.belly);
 h+=ell(58,-12,3,2.2,K.dark)+ell(48,-14,1.8,1.4,K.dark,' opacity=".7"');
 /* crown (makutha): a tall gold crown in tiers, a red jewel, and a wing ornament (sumping) behind */
 h+=piece('M-26 -24 Q-50 -40 -58 -20 Q-50 -26 -44 -16 Q-52 -14 -54 -4 Q-42 -12 -30 -12Z',K.crown,.25)+path('M-30 -20 Q-44 -30 -50 -20 Q-44 -22 -38 -15Z',K.crownD);
 h+=piece('M-22 -28 Q-20 -40 -10 -42 L-8 -54 Q-2 -48 2 -52 L6 -70 Q12 -54 16 -52 Q20 -56 24 -50 L26 -40 Q30 -36 28 -28 Q4 -32 -22 -28Z',K.crown,.25);
 h+=path('M-20 -31 Q4 -36 27 -31 L27.5 -27 Q4 -31 -21 -27Z',K.crownD)+path('M-10 -42 Q6 -46 24 -42 L24 -39 Q6 -43 -10 -39Z',K.crownD,' opacity=".8"');
 h+=circ(6,-38,3.2,'#e5403a')+circ(6,-38,1.2,'#ffb3a8')+circ(-6,-34.5,1.7,K.crownD)+circ(18,-35,1.7,K.crownD)+circ(6,-58,1.8,K.crownD);
 /* eye */
 const ex=14+(look[0]||0)*2,ey=-12+(look[1]||0)*2;
 if(mood==='calm'||blink)h+=line(`M${ex-8} ${ey+1} Q${ex} ${ey-6} ${ex+8} ${ey+1}`,K.ink,2.8);
 else if(mood==='sleep')h+=line(`M${ex-8} ${ey} Q${ex} ${ey+5} ${ex+8} ${ey}`,K.ink,2.6);
 else{const sc=mood==='scared'?1.15:1;h+=ell(ex,ey,9*sc,10.5*sc,K.white)+ell(ex+2+(look[0]||0)*1.5,ey+1+(look[1]||0)*1.5,mood==='scared'?3.6:5.4,mood==='scared'?4.2:6.2,K.ink)+circ(ex+4,ey-2.6,1.8,'#fff')}
 const br={scared:'M2 -27 Q12 -32 24 -24',happy:'M2 -28 Q14 -33 26 -27',up:'M2 -30 Q14 -36 26 -30',worried:'M2 -26 Q12 -31 24 -30'}[mood]||'M2 -28 Q14 -32 26 -28';
 h+=line(br,K.dark,2.8);
 /* mouth */
 const M={happy:'M34 6 Q44 12 54 6',joy:'M32 4 Q44 18 56 4 Q44 9 32 4Z',scared:'M36 8 q4 -3 7 0 t7 0 t7 0',calm:'M36 6 Q45 10 54 6',up:'M38 6 Q45 9 52 6',worried:'M36 8 Q44 4 52 8',sleep:'M38 7 Q45 9 52 7'};
 h+=mood==='joy'?path(M.joy,'#6b231f'):line(M[mood]||M.happy,K.ink,2.6);
 h+=ell(0,4,7,4.4,'#ff8f8f',' opacity=".35"');
 return h}
/* The naga's neck must run into its head. NAGA_NAPE is where the neck enters (the back of the jaw) in the
   head's own coordinates (head facing right); nagaNape() gives that point on the page for a head placed with
   translate(hx hy) rotate(hrot) scale(hs), flipped if hflip. nagaJoin() carries a body's centre line on to it,
   leaving the old end along its own direction, so neck and head are one piece. */
const NAGA_NAPE=[-8,6];
function nagaNape(hx,hy,hrot=0,hs=1,hflip=false){const lx=NAGA_NAPE[0]*(hflip?-hs:hs),ly=NAGA_NAPE[1]*hs,c=Math.cos(rad(hrot)),sn=Math.sin(rad(hrot));
 return [hx+lx*c-ly*sn,hy+lx*sn+ly*c]}
function nagaJoin(P,to,dense=false,segs=null){const n=P.length,L=P[n-1],Q=P[n-2],d=Math.hypot(to[0]-L[0],to[1]-L[1]);
 if(d<2)return {P,segs};
 if(!dense)return {P:P.concat([to]),segs};
 const m=Math.hypot(L[0]-Q[0],L[1]-Q[1])||1,c=[L[0]+(L[0]-Q[0])/m*d*.5,L[1]+(L[1]-Q[1])/m*d*.5],k=Math.max(2,Math.round(d/5)),add=[];
 for(let i=1;i<=k;i++){const t=i/k,u=1-t;add.push([u*u*L[0]+2*u*t*c[0]+t*t*to[0],u*u*L[1]+2*u*t*c[1]+t*t*to[1]])}
 const P2=P.concat(add),f=(n-1)/(P2.length-1);
 return {P:P2,segs:segs&&segs.map(g=>Object.assign({},g,{a:g.a*f,b:g.b>=1?1:g.b*f}))}}
function naga(o={}){
 /* P = body centre line (tail tip first), head at (hx,hy) facing right unless hflip */
 let {x=0,y=0,s=1,flip=false,P,hx,hy,hrot=0,hs=1,hflip=false,mood='happy',look=[0,0],w='Naga',cls='',hcls='',fx='chr',wmax=30,segs,side=1,tailTip=true,front='',dense=false,id='',fills,noHead=false,nape=null}=o;
 /* run the neck into the head (or to a nape given for a head drawn elsewhere) */
 const to=nape||(noHead?null:nagaNape(hx,hy,hrot,hs,hflip));
 if(to){const j=nagaJoin(P,to,dense,segs);P=j.P;if(segs)segs=j.segs}
 const K=NG;let g='';
 const body=nagaBody(P,{wmax,segs,side,dense,fills});
 /* the tail ends in a leafy flourish */
 let tip='';if(tailTip){const [tx,ty]=P[0],[nx,ny]=P[1];const a=Math.atan2(ty-ny,tx-nx)*180/Math.PI;
  tip=`<g transform="translate(${f1(tx)} ${f1(ty)}) rotate(${f1(a)})">${piece('M-3 -1 Q6 -16 24 -14 Q15 -7 22 1 Q12 0 8 6 Q2 3 -3 3Z',K.fin)}${line('M0 0 Q8 -6 16 -9',K.finD,1.4)}</g>`}
 const head=`<g transform="translate(${f1(hx)} ${f1(hy)}) rotate(${hrot}) scale(${hflip?-hs:hs} ${hs})"><g${hcls?` class="${hcls}"`:''}>${nagaHead({mood,look})}</g></g>`;
 g+=tip+body+(noHead?'':head)+front;
 return `<g ${at(x,y,s,flip)}><g${id?` id="${id}"`:''} data-w="${w}" ${fx?`filter="url(#${fx})"`:''}${cls?` class="${cls}"`:''}>${g}</g></g>`;
}

/* ---------- the crowd: Indonesian night animals ---------- */
/* Kukang (slow loris): round, woolly, with big eyes in dark patches. */
function kukang(o={}){o=sized('kukang',o);const {x=0,y=0,s=1,flip=false,mood='happy',w='kukang',cls='',fx='chr',arms='down',look=[0,0]}=o;
 const c='#a98d72',d='#6e5442',m='#3e2c22',wt='#f0e6d6',ink='#160e0b';let g='';
 g+=piece('M-12 -4 Q-14 4 -4 2 L-2 -8Z M12 -4 Q14 4 4 2 L2 -8Z',d);
 g+=piece('M0 -60 Q26 -58 27 -30 Q28 -4 0 -2 Q-28 -4 -27 -30 Q-26 -58 0 -60Z',split(c,d,.72,flip?-1:1),.24);
 g+=path('M0 -40 Q14 -38 14 -22 Q12 -8 0 -8 Q-12 -8 -14 -22 Q-14 -38 0 -40Z','#cdb79c');
 const armP=arms==='up'?['M-20 -38 Q-34 -54 -30 -66','M20 -38 Q34 -54 30 -66']:arms==='hug'?['M-20 -38 Q-18 -22 -4 -22','M20 -38 Q18 -22 4 -22']:['M-20 -38 Q-28 -24 -22 -12','M20 -38 Q28 -24 22 -12'];
 g+=line(armP[0],d,8)+line(armP[1],d,8);
 /* head */
 g+=piece('M0 -96 Q24 -94 24 -74 Q24 -54 0 -54 Q-24 -54 -24 -74 Q-24 -94 0 -96Z',c,.22);
 g+=circ(-17,-92,5.4,d)+circ(17,-92,5.4,d);
 g+=path('M-20 -78 Q-20 -92 -8 -90 Q-3 -80 -6 -68 Q-16 -64 -20 -78Z M20 -78 Q20 -92 8 -90 Q3 -80 6 -68 Q16 -64 20 -78Z',m);
 g+=path('M-2.6 -96 L2.6 -96 L3.4 -66 L-3.4 -66Z',wt);
 const ex=(look[0]||0)*1.5,ey=(look[1]||0)*1.5;
 if(mood==='calm'||mood==='sleep')g+=line(`M-17 -78 Q-12 ${mood==='sleep'?-75:-82} -7 -78 M7 -78 Q12 ${mood==='sleep'?-75:-82} 17 -78`,'#e9d9c0',2.2);
 else g+=circ(-12,-78,mood==='scared'?6.2:5.6,'#f3e7cf')+circ(12,-78,mood==='scared'?6.2:5.6,'#f3e7cf')+circ(-12+ex,-78+ey,mood==='scared'?2.6:4.2,ink)+circ(12+ex,-78+ey,mood==='scared'?2.6:4.2,ink)+circ(-10.6+ex,-79.8+ey,1.3,'#fff')+circ(13.4+ex,-79.8+ey,1.3,'#fff');
 g+=ell(0,-64,3.2,2.4,ink)+(mood==='scared'?ell(0,-58.5,2,2.4,'#6b231f'):line('M-4 -59 Q0 -56 4 -59',ink,1.6));
 return `<g ${at(x,y,s,flip)}><g data-w="${w}" ${fx?`filter="url(#${fx})"`:''}${cls?` class="${cls}"`:''}>${g}</g></g>`}
/* Katak (tree frog): bright green, gold eyes, orange toes. */
function katak(o={}){o=sized('katak',o);const {x=0,y=0,s=1,flip=false,mood='happy',w='katak',cls='',fx='chr',arms='down'}=o;
 const c='#62b84a',d='#3f8a33',b='#dcefae',toe='#f39a3a',ink='#14100c';let g='';
 g+=piece('M-30 -4 Q-34 -22 -18 -26 L-10 -8Z M30 -4 Q34 -22 18 -26 L10 -8Z',d);
 g+=piece('M0 -44 Q26 -42 28 -18 Q28 -2 0 -1 Q-28 -2 -28 -18 Q-26 -42 0 -44Z',split(c,d,.74,flip?-1:1),.24);
 g+=path('M0 -26 Q16 -24 16 -12 Q14 -3 0 -3 Q-14 -3 -16 -12 Q-16 -24 0 -26Z',b);
 g+=circ(-26,-2,3,toe)+circ(-20,0,3,toe)+circ(26,-2,3,toe)+circ(20,0,3,toe);
 const KA={up:['M-16 -26 Q-30 -40 -30 -52','M16 -26 Q30 -40 30 -52',[-30,-53],[30,-53]],point:['M-16 -26 Q-22 -14 -16 -4','M16 -26 Q34 -30 44 -40',[-15,-2],[45,-41]]};
 const ar=KA[arms]||['M-16 -26 Q-22 -14 -16 -4','M16 -26 Q22 -14 16 -4',[-15,-2],[15,-2]];
 if(arms!=='eyes'){g+=line(ar[0],c,6.4)+line(ar[1],c,6.4);
 if(arms==='up')g+=circ(-30,-53,3,toe)+circ(30,-53,3,toe);else g+=circ(ar[2][0],ar[2][1],2.8,toe)+circ(ar[3][0],ar[3][1],arms==='point'?3:2.8,toe);}
 for(const sx of [-1,1]){g+=piece(`M${sx*14-9} -42 Q${sx*14} -56 ${sx*14+9} -42Z`,c,.2);
  g+=circ(sx*14,-44,6.2,'#f4cb3a')+(mood==='calm'||mood==='sleep'||mood==='laugh'?line(`M${sx*14-5} -44 Q${sx*14} ${mood==='sleep'?-41:-48} ${sx*14+5} -44`,ink,2):ell(sx*14,-44,mood==='scared'?1.6:3.2,mood==='scared'?3.2:4.6,ink)+circ(sx*14+1.4,-46,1,'#fff'))}
 g+=mood==='scared'?ell(0,-30,3,3.4,'#6b231f'):mood==='laugh'?path('M-11 -33 Q0 -18 11 -33Z','#7a2a35'):mood==='o'?ell(0,-30,3.4,4,'#7a2a35'):line(mood==='happy'||mood==='joy'?'M-10 -32 Q0 -25 10 -32':'M-8 -30 L8 -30',ink,2);
 g+=ell(-17,-32,3.4,2.2,'#ff8f8f',' opacity=".35"')+ell(17,-32,3.4,2.2,'#ff8f8f',' opacity=".35"');
 /* hands over both eyes, for counting */
 if(arms==='eyes')g+=line('M-16 -26 Q-30 -34 -18 -44','#62b84a',6.4)+line('M16 -26 Q30 -34 18 -44','#62b84a',6.4)+ell(-14,-45,8,6,c)+ell(14,-45,8,6,c)+circ(-20,-50,2.6,toe)+circ(-14,-52,2.6,toe)+circ(-8,-50,2.6,toe)+circ(20,-50,2.6,toe)+circ(14,-52,2.6,toe)+circ(8,-50,2.6,toe);
 return `<g ${at(x,y,s,flip)}><g data-w="${w}" ${fx?`filter="url(#${fx})"`:''}${cls?` class="${cls}"`:''}>${g}</g></g>`}
/* Landak (porcupine): a round little brush of quills, soft face. */
function landak(o={}){o=sized('landak',o);const {x=0,y=0,s=1,flip=false,mood='happy',w='landak',cls='',fx='chr',raised=0}=o;
 const c='#5a4436',d='#3a2a22',q='#2b201a',tip='#eee4d2',face='#9a7862',ink='#140d0a';let g='';
 const R=rng(31);let qd='',td='';
 for(let i=0;i<26;i++){const a=-170+i*(150/25)+(R()-.5)*6,L=(30+R()*14)*(1+raised*.35),bx=-6+Math.cos(rad(a))*18,by=-26+Math.sin(rad(a))*16;
  const ex=bx+Math.cos(rad(a))*L,ey=by+Math.sin(rad(a))*L;const nx=-Math.sin(rad(a))*3,ny=Math.cos(rad(a))*3;
  qd+=`M${pt(bx+nx,by+ny)}L${pt(ex,ey)}L${pt(bx-nx,by-ny)}Z`;
  const tx=lerp(bx,ex,.72),ty=lerp(by,ey,.72);td+=`M${pt(tx+nx*.32,ty+ny*.32)}L${pt(ex,ey)}L${pt(tx-nx*.32,ty-ny*.32)}Z`}
 g+=piece(qd,q,.2)+path(td,tip);
 g+=piece('M-30 -4 Q-40 -30 -10 -40 Q20 -44 28 -22 Q32 -2 14 0 L-24 0Z',c,.22);
 g+=piece('M-12 -2 L-14 4 L-6 4 L-6 -2Z M10 -2 L8 4 L16 4 L16 -2Z',d);
 g+=piece('M10 -30 Q30 -34 38 -18 Q40 -8 28 -6 Q16 -6 10 -14Z',face,.2);
 g+=ell(39,-16,3,2.4,ink)+circ(20,-30,4.4,'#c49a82');
 g+=mood==='calm'||mood==='sleep'?line(`M22 -22 Q26 ${mood==='sleep'?-19:-25} 30 -22`,ink,2):ell(26,-21,mood==='scared'?3.6:2.8,mood==='scared'?3.8:3.2,ink)+circ(27,-22.4,.9,'#fff');
 g+=mood==='scared'?ell(33,-10,1.6,2,'#6b231f'):line('M29 -10 Q32 -8 35 -10',ink,1.6);
 return `<g ${at(x,y,s,flip)}><g data-w="${w}" ${fx?`filter="url(#${fx})"`:''}${cls?` class="${cls}"`:''}>${g}</g></g>`}

/* The naga as a shadow (or as the scary story about it): head, crown, whiskers and a finned neck over a
   hump of coils, all in one flat colour. Head faces left. Local origin = the head. */
function nagaShadow(o={}){const {x=0,y=0,s=1,neck=[[96,104],[70,62],[44,32],[22,12]],hump=[14,104,100,52],wmax=30,op=.62,fx='cast',cls='',style=''}=o;
 let g=ell(hump[0],hump[1],hump[2],hump[3],'#000');
 g+=nagaBody(neck,{wmax,wtail:wmax*.7,segs:[{a:0,b:1,side:-1,fins:true,belly:false,pat:false,joint:false,shadow:false}]});
 g+=`<g transform="scale(-1 1)">${nagaHead({mood:'happy'})}</g>`;
 return `<g opacity="${op}" pointer-events="none"><g${cls?` class="${cls}"`:''}${style?` style="transform-box:view-box;${style}"`:''}><g ${fx?`filter="url(#${fx})"`:''}><g ${at(x,y,s)}>${g}</g></g></g></g>`}

/* ---------- cheap colouring for things that move ----------
   A filter on a moving group is drawn again every frame, which is slow on tablets. So a character that
   moves gets its night or firelight tint baked into its colours (tinted), or is cut as one flat colour
   (flat, for silhouettes), and no filter. */
const tintHex=(h,m)=>{if(h.length===4)h='#'+h[1]+h[1]+h[2]+h[2]+h[3]+h[3];return '#'+[1,3,5].map((k,i)=>Math.min(255,Math.round(parseInt(h.slice(k,k+2),16)*m[i])).toString(16).padStart(2,'0')).join('')};
/* ---------- Nara and Sari: Grade 1 pupils in SD uniform (Biru Langit) ---------- */
const MURID={
 nara:{skin:'#9a6142',skinD:'#7a4630',hair:'#1c1311',hairL:'#3d2a22',brow:'#1c1311',shirt:'#f7f5ef',shirtD:'#d8d4c8',red:'#c7362b',redD:'#982519',shoe:'#26201d',sock:'#f2f0ea',ink:'#1e1210',cheek:'#ff7f6e'},
 sari:{skin:'#b47a52',skinD:'#8e5a3a',jil:'#fbfaf5',jilD:'#d9d5ca',brow:'#3a2620',shirt:'#f7f5ef',shirtD:'#d8d4c8',red:'#c7362b',redD:'#982519',shoe:'#26201d',sock:'#f2f0ea',ink:'#1e1210',cheek:'#ff7f6e'}};
const MARMS={...ARMSET,down:[[10,6],[10,6]],offer:[[20,-84],[20,-84]],give:[[8,4],[64,74]],show:[[30,-110],[120,160]],draw:[[10,-60],[16,-104]],cross:[[30,-74],[30,-74]],lap:[[18,-40],[18,-40]],table:[[20,-40],[20,-40]],run:[[60,110],[-50,-10]],scared:[[40,150],[40,150]],lift:[[140,175],[140,175]],eyes:[[165,-146],[165,-146]],belly:[[24,-50],[24,-50]]};
/* the face, shared by both pupils: eyes, brows, nose, mouth and cheeks (tx turns the face, ty tilts it) */
function kidFace(K,mood,look,tx,ty){let h='';
 const ex=tx+(look[0]||0)*1.6,ey=2+ty+(look[1]||0)*1.4;
 h+=ell(-18+tx*.7,13+ty*.5,5,3.2,K.cheek,' opacity=".34"')+ell(18+tx*.7,13+ty*.5,5,3.2,K.cheek,' opacity=".34"');
 const eye=(cx)=>{if(mood==='calm'||mood==='joy')return line(`M${f1(cx-4)} ${f1(ey+1)} Q${f1(cx)} ${f1(ey-3.5)} ${f1(cx+4)} ${f1(ey+1)}`,K.ink,2.4);
  if(mood==='down')return line(`M${f1(cx-4)} ${f1(ey+1)} Q${f1(cx)} ${f1(ey+3.5)} ${f1(cx+4)} ${f1(ey+1)}`,K.ink,2.3);
  const big=mood==='o'||mood==='scared'?1.2:1;
  return ell(cx,ey,3.4*big,4.5*big,K.ink)+circ(cx+1.2,ey-1.7,1.25,'#fff')};
 h+=eye(-11+tx)+eye(11+tx);
 const bw={worried:[3,-1.5],think:[-1,2],o:[-2,-2],scared:[3,-3],sad:[3,0],down:[3,0],pout:[-2.5,2],determined:[-2.5,1],mad:[-4.5,2.5]}[mood]||[0,0];
 h+=line(`M${f1(-15+tx)} ${f1(-7+ty+bw[1])} Q${f1(-11+tx)} ${f1(-9+ty+bw[1])} ${f1(-7+tx)} ${f1(-7+ty+bw[1]-bw[0])}`,K.brow,1.9);
 h+=line(`M${f1(15+tx)} ${f1(-7+ty+bw[1])} Q${f1(11+tx)} ${f1(-9+ty+bw[1])} ${f1(7+tx)} ${f1(-7+ty+bw[1]-bw[0])}`,K.brow,1.9);
 h+=line(`M${f1(-1.6+tx*1.1)} ${f1(9+ty)} q1.8 1.6 3.6 0`,K.skinD,1.6);
 const mx=tx*1.05,my=17+ty;
 const M={happy:`M${f1(mx-6)} ${f1(my-1)} Q${f1(mx)} ${f1(my+5)} ${f1(mx+6)} ${f1(my-1)}`,calm:`M${f1(mx-4.5)} ${f1(my)} Q${f1(mx)} ${f1(my+3)} ${f1(mx+4.5)} ${f1(my)}`,
  think:`M${f1(mx-5)} ${f1(my+1)} Q${f1(mx+1)} ${f1(my-1)} ${f1(mx+6)} ${f1(my)}`,neutral:`M${f1(mx-4)} ${f1(my+.5)} L${f1(mx+4)} ${f1(my+.5)}`,
  worried:`M${f1(mx-5)} ${f1(my+1.5)} Q${f1(mx-2.5)} ${f1(my-1)} ${f1(mx)} ${f1(my+1)} Q${f1(mx+2.5)} ${f1(my+3)} ${f1(mx+5)} ${f1(my+.5)}`,sad:`M${f1(mx-5)} ${f1(my+2)} Q${f1(mx)} ${f1(my-2)} ${f1(mx+5)} ${f1(my+2)}`,
  mad:`M${f1(mx-6)} ${f1(my+3)} Q${f1(mx)} ${f1(my-2.5)} ${f1(mx+6)} ${f1(my+3)}`,down:`M${f1(mx-4)} ${f1(my+2)} Q${f1(mx)} ${f1(my-.5)} ${f1(mx+4)} ${f1(my+2)}`,pout:`M${f1(mx-4.5)} ${f1(my+2.5)} Q${f1(mx)} ${f1(my-1.5)} ${f1(mx+4.5)} ${f1(my+2.5)}`,
  determined:`M${f1(mx-5)} ${f1(my)} Q${f1(mx)} ${f1(my+2.5)} ${f1(mx+5)} ${f1(my-.5)}`};
 if(mood==='o'||mood==='scared')h+=ell(mx,my+1,3.4,4.4,'#6b231f');
 else if(mood==='big'||mood==='joy')h+=path(`M${f1(mx-8)} ${f1(my-2)} Q${f1(mx)} ${f1(my+11)} ${f1(mx+8)} ${f1(my-2)} Q${f1(mx)} ${f1(my+1)} ${f1(mx-8)} ${f1(my-2)}Z`,'#6b231f')+path(`M${f1(mx-4)} ${f1(my+4.6)} Q${f1(mx)} ${f1(my+2.4)} ${f1(mx+4)} ${f1(my+4.6)} Q${f1(mx)} ${f1(my+7.6)} ${f1(mx-4)} ${f1(my+4.6)}Z`,'#e8776b');
 else h+=line(M[mood]||M.happy,K.ink,2.2);
 return h}
function murid(o={}){const who=o.who||'nara';o=sized(who,o);
 const {x=0,y=0,s=1,flip=false,rot=0,turn=0,look=[0,0],mood='happy',arms='down',legs='stand',w=who==='sari'?'Sari':'Nara',lt=1,front=null,hold='',cls='',fx='chr',chest='',tilt=0}=o;
 const K=MURID[who],A=typeof arms==='string'?MARMS[arms]:arms,girl=who==='sari';
 const shade=(a,b)=>split(a,b,.64,flip?-lt:lt);
 const by=legs==='sit'?40:0;
 let g='';
 /* legs: shoes, socks and (for Nara) bare legs under the shorts; Sari's long skirt covers hers */
 const shoe=(bx,byy,ang=0)=>`<g transform="translate(${f1(bx)} ${f1(byy)}) rotate(${ang})">${piece('M-8 -7 Q-8 -10 -4 -10 L6 -10 Q11 -9 12 -3 Q12 1 8 1 L-7 1 Q-9 1 -8 -3Z',K.shoe,.25)}${path('M-3 -9 Q3 -10 7 -8',K.shoe)}${line('M-2 -8 Q3 -9 7 -7','#4a403b',1.2)}</g>`;
 const leg=(hx,fx2,fy,knee=0)=>limb([[hx,-62],[lerp(hx,fx2,.5)+knee,lerp(-62,fy-12,.5)],[fx2,fy-10]],5.4,4.6,K.skin,{sh:0})+path(capsule(fx2,fy-20,fx2,fy-9,4.8,4.8),K.sock);
 if(legs==='stand'||legs==='walk'){const wl=legs==='walk',lift=wl?8:0;
  if(!girl)g+=leg(-8,-9,0)+leg(8,wl?12:9,-lift,wl?3:0);
  else g+=path(capsule(-8,-24,-8,-9,4.6,4.6),K.sock)+path(capsule(wl?12:8,-24-lift,wl?12:8,-9-lift,4.6,4.6),K.sock);
  g+=shoe(-9,0,0)+shoe(wl?12:9,-lift,wl?-10:0)}
 let up='';
 /* seated behind a table: the lap and seat go on down, out of sight behind the table */
 if(legs==='sit')up+=path('M-24 -82 L24 -82 L27 2 L-27 2Z',K.red);
 /* neck, then the shirt (the shirt grows from inside the neck, no seam) */
 up+=path('M-6.5 -134 L6.5 -134 L7.5 -114 L-7.5 -114Z',K.skin);
 if(!girl){
  /* red shorts, then the shirt tucked in */
  if(legs!=='sit')up+=piece('M-22 -80 L22 -80 L25 -50 Q14 -47 3 -50 L0 -58 L-3 -50 Q-14 -47 -25 -50Z',shade(K.red,K.redD),.22);
  up+=piece('M-9 -121 Q-17 -121 -19 -114 Q-23 -98 -23 -78 Q0 -74 23 -78 Q23 -98 19 -114 Q17 -121 9 -121Z',shade(K.shirt,K.shirtD),.18,1.4,2);
  up+=path('M-23 -80 Q0 -76 23 -80 L23 -76 Q0 -72 -23 -76Z',K.redD);
  /* collar and buttons */
  up+=path('M-10 -121 L0 -112 L-3 -104 L-14 -115Z M10 -121 L0 -112 L3 -104 L14 -115Z',K.shirt)+line('M-10 -121 L0 -112 L-3 -104 M10 -121 L0 -112 L3 -104',K.shirtD,1.2);
  for(const ty of [-100,-90])up+=circ(0,ty,1.3,K.shirtD);
  up+=path('M8 -104 L17 -104 L17 -96 Q12.5 -94 8 -96Z',K.shirtD,' opacity=".45"');
 }else{
  /* long red skirt, then a long white top over it */
  if(legs!=='sit')up+=piece('M-21 -76 L21 -76 Q27 -40 31 -6 Q0 -2 -31 -6 Q-27 -40 -21 -76Z',shade(K.red,K.redD),.22);
  if(legs!=='sit')up+=line('M-9 -66 Q-12 -36 -14 -8 M9 -66 Q12 -36 14 -8',K.redD,1.4,' opacity=".7"');
  up+=piece('M-9 -121 Q-17 -121 -19 -114 Q-24 -96 -26 -68 Q0 -62 26 -68 Q24 -96 19 -114 Q17 -121 9 -121Z',shade(K.shirt,K.shirtD),.18,1.4,2);
 }
 /* arms: one tube from inside the shoulder to the wrist. Sari's sleeves are long; Nara's are short over bare arms. */
 const arm=(side,[a1,a2])=>{const sx=side*16,sy=-112,L1=20,L2=18;
  const e=[sx+side*Math.sin(rad(a1))*L1,sy+Math.cos(rad(a1))*L1];const wv=[e[0]+side*Math.sin(rad(a2))*L2,e[1]+Math.cos(rad(a2))*L2];
  const P=[[side*9,-114],[sx,sy],e,wv];
  let a='';
  if(girl){
   /* a long white sleeve with a soft grey edge, so it reads against the white top */
   a+=limb(P,8.6,7.6,K.shirtD,{sh:.14,shFrom:.5})+limb(P,7.2,6.2,K.shirt,{sh:0});
   a+=line(`M${pt(lerp(sx,e[0],.4),lerp(sy,e[1],.4))}Q${pt(e[0],e[1])} ${pt(lerp(e[0],wv[0],.55),lerp(e[1],wv[1],.55))}`,K.shirtD,1.1,' opacity=".8"');
   a+=path(capsule(lerp(e[0],wv[0],.82),lerp(e[1],wv[1],.82),lerp(e[0],wv[0],.97),lerp(e[1],wv[1],.97),7,7),K.shirtD);
  }else{
   /* a bare arm, then a short white sleeve over the shoulder with a visible hem */
   a+=limb(P,7,6.2,K.skin,{sh:.14,shFrom:.5});
   const sl=[lerp(sx,e[0],.5),lerp(sy,e[1],.5)];
   a+=limb([[side*9,-115],[sx,sy],sl],10.6,10.2,K.shirtD,{sh:0})+limb([[side*9,-115],[sx,sy],sl],9.4,9,K.shirt,{sh:0});
  }
  /* a round little hand */
  a+=circ(wv[0],wv[1],6,K.skin)+path(`M${pt(wv[0]-4,wv[1]+2.6)}Q${pt(wv[0],wv[1]+6.4)} ${pt(wv[0]+4,wv[1]+2.6)}`,'none',` stroke="${K.skinD}" stroke-width="1.3" stroke-linecap="round" opacity=".7"`);
  return a};
 const head=()=>{let h=`<g transform="translate(0 -152) rotate(${tilt})">`;
  const tx=turn*7,ty=(look[1]||0)*4;
  if(girl){
   /* jilbab: falls over the shoulders and frames the face */
   h+=piece('M-37 8 Q-42 -34 0 -41 Q42 -34 37 8 Q40 30 34 44 Q0 54 -34 44 Q-40 30 -37 8Z',shade(K.jil,K.jilD),.22,1.4,2);
   h+=path(`M${-24+tx*.3} -6 Q${-26+tx*.3} 16 ${-13+tx*.35} 26 Q${tx*.4} 32 ${13+tx*.35} 26 Q${26+tx*.3} 16 ${24+tx*.3} -6 Q${24+tx*.3} -24 ${tx*.3} -26 Q${-24+tx*.3} -24 ${-24+tx*.3} -6Z`,K.skin);
   h+=line(`M${-24+tx*.3} -6 Q${-24+tx*.3} -24 ${tx*.3} -26 Q${24+tx*.3} -24 ${24+tx*.3} -6`,K.jilD,1.6,' opacity=".8"');
   h+=line(`M${-25+tx*.3} -4 Q${-26+tx*.3} 18 ${-12+tx*.35} 28 Q${tx*.4} 34 ${12+tx*.35} 28 Q${26+tx*.3} 18 ${25+tx*.3} -4`,K.jil,3.4);
  }else{
   h+=circ(-27+tx*.2,3,5,K.skin)+circ(27+tx*.2,3,5,K.skin)+circ(-27+tx*.2,3,2.4,K.skinD,' opacity=".5"')+circ(27+tx*.2,3,2.4,K.skinD,' opacity=".5"');
   h+=piece(`M${-27+tx*.2} -6 Q${-30+tx*.2} 14 ${-15+tx*.3} 27 Q${tx*.4} 33 ${15+tx*.3} 27 Q${30+tx*.2} 14 ${27+tx*.2} -6 Q${29+tx*.2} -27 ${tx*.2} -30 Q${-29+tx*.2} -27 ${-27+tx*.2} -6Z`,K.skin,.15);
   /* short hair with a side parting */
   h+=path(`M-29 -2 Q-33 -30 -12 -37 Q2 -41 16 -37 Q33 -30 29 -2 Q27 -12 22 -15 Q${12+tx} -19 ${2+tx} -17 L${-2+tx} -21 Q${-6+tx} -17 ${-14+tx} -17 Q-24 -15 -29 -2Z`,K.hair);
   h+=line(`M${-16+tx*.4} -31 Q${-2+tx*.4} -37 ${12+tx*.4} -33`,K.hairL,2,' opacity=".9"');
  }
  h+=kidFace(K,mood,look,tx,ty);
  if(K.glasses){const gy=2+ty;h+=line(`M${f1(-4+tx)} ${f1(gy-1)} Q${f1(tx)} ${f1(gy-3)} ${f1(4+tx)} ${f1(gy-1)} M${f1(-18+tx)} ${f1(gy-1)} L${f1(-25+tx*.4)} ${f1(gy-4)} M${f1(18+tx)} ${f1(gy-1)} L${f1(25+tx*.4)} ${f1(gy-4)}`,K.glasses,1.8)+circ(-11+tx,gy,7.4,'#ffffff',` fill-opacity=".18" stroke="${K.glasses}" stroke-width="2"`)+circ(11+tx,gy,7.4,'#ffffff',` fill-opacity=".18" stroke="${K.glasses}" stroke-width="2"`)}
  return h+'</g>'};
 const AL=arm(-1,A[0]),AR=arm(1,A[1]);
 /* Sari's jilbab drapes over her shoulders and chest, in front of the top and behind the arms */
 const cape=girl?piece('M-31 -128 Q-35 -112 -30 -96 Q0 -82 30 -96 Q35 -112 31 -128 Q0 -118 -31 -128Z',shade(K.jil,K.jilD),.16)+line('M-24 -104 Q0 -94 24 -104',K.jilD,1.2,' opacity=".7"'):'';
 if(front==='r')up+=cape+AL+head()+AR;else if(front==='l')up+=cape+AR+head()+AL;else up+=cape+head()+AL+AR;
 up+=hold+chest;   /* chest (a beating heart) on top, so a page can animate it */
 g+=`<g transform="translate(0 ${by})">${up}</g>`;
 return `<g ${at(x,y,s,flip,rot)}><g data-w="${w}" ${fx?`filter="url(#${fx})"`:''}${cls?` class="${cls}"`:''}>${g}</g></g>`;
}

/* ---------- More children (and Ibu) in everyday clothes: Giliran Kiki ----------
   The same build as murid(): one-piece arms with round hands, the same face. st picks the clothes and hair:
   top 'tee' | 'dress', bottom 'shorts' | null, hair 'long' | 'short' | 'pigtails' | 'bun', sleeve 'short'.
   leg = extra leg length (Ibu is a grown-up), headS = head size. */
const ANAK={
 kiki:{skin:'#9a6142',skinD:'#7a4630',hair:'#1c1311',hairL:'#43302a',brow:'#1c1311',top:'#e04a3f',topD:'#b5332a',bot:'#3c6fb6',botD:'#2b528a',clip:'#ffd23f',shoe:'#3a2a24',sock:'#f2f0ea',ink:'#1e1210',cheek:'#ff7f6e',st:{top:'tee',bottom:'shorts',hair:'long'}},
 teman:{skin:'#c08a5f',skinD:'#966542',hair:'#2a1c16',hairL:'#4a362c',brow:'#2a1c16',top:'#3f86d6',topD:'#2d66a8',bot:'#2f3b4f',botD:'#1f2838',shoe:'#3a2a24',sock:'#f2f0ea',ink:'#1e1210',cheek:'#ff7f6e',st:{top:'tee',bottom:'shorts',hair:'short'}},
 besar:{skin:'#b07650',skinD:'#8e5a3a',hair:'#3a2418',hairL:'#5a3c2a',brow:'#3a2418',top:'#7a4fa8',topD:'#5b3a82',bot:'#2f3b4f',botD:'#1f2838',shoe:'#26201d',sock:'#f2f0ea',ink:'#1e1210',cheek:'#ff7f6e',st:{top:'tee',bottom:'shorts',hair:'short'}},
 adik:{skin:'#c99266',skinD:'#a06d48',hair:'#241713',hairL:'#46322a',brow:'#241713',top:'#f4c430',topD:'#d29e1a',bot:'#f08aa8',botD:'#c9668a',clip:'#f08aa8',shoe:'#e0567a',sock:'#f2f0ea',ink:'#1e1210',cheek:'#ff7f6e',st:{top:'tee',bottom:'shorts',hair:'pigtails'}},
 ibu:{skin:'#9a6142',skinD:'#7a4630',hair:'#1c1311',hairL:'#43302a',brow:'#1c1311',top:'#2a9d8f',topD:'#1f776c',shoe:'#5a3a2a',sock:'#9a6142',ink:'#1e1210',cheek:'#ff7f6e',st:{top:'dress',bottom:null,hair:'bun'},leg:34,headS:.84},
 dodi:{skin:'#94603d',skinD:'#744629',hair:'#1a1311',hairL:'#3e2c26',brow:'#1a1311',top:'#3fae6a',topD:'#2d8a50',bot:'#2f4a8a',botD:'#22376a',shoe:'#2a2422',sock:'#f2f0ea',ink:'#1e1210',cheek:'#ff7f6e',st:{top:'tee',bottom:'shorts',hair:'short'}},
 nenek:{skin:'#c08660',skinD:'#97603f',hair:'#d8d4cc',hairL:'#f4f1ea',brow:'#a8a29a',top:'#8e5bb5',topD:'#6c3f92',shoe:'#4a3428',sock:'#c08660',ink:'#1e1210',cheek:'#ff8f7e',st:{top:'dress',bottom:null,hair:'bun'},leg:30,headS:.84,glasses:'#5a3a2a'},
 bimo:{skin:'#8f5a38',skinD:'#6f4226',hair:'#18110f',hairL:'#3a2a24',brow:'#18110f',top:'#f28c28',topD:'#d06a12',bot:'#2f4a8a',botD:'#22376a',shoe:'#2a2422',sock:'#f2f0ea',ink:'#1e1210',cheek:'#ff7f6e',st:{top:'tee',bottom:'shorts',hair:'short'}},
 siti:{skin:'#c08660',skinD:'#97603f',jil:'#3fae6a',jilD:'#2d8a50',brow:'#3a2620',top:'#f2c14e',topD:'#d29e2c',shoe:'#5a3a2a',sock:'#c08660',ink:'#1e1210',cheek:'#ff8f7e',st:{top:'dress',bottom:null,hair:'hijab'},leg:30,headS:.84},
 darto:{skin:'#8a5634',skinD:'#6a3e22',hair:'#1a1311',hairL:'#3a2a24',brow:'#1a1311',top:'#8a5a34',topD:'#6a4224',dots:'#e2b66a',bot:'#2f3b4f',botD:'#1f2838',shoe:'#2a2422',sock:'#8a5634',ink:'#1e1210',cheek:'#ff7f6e',stache:'#1a1311',st:{top:'tee',bottom:'shorts',hair:'short'},leg:30,headS:.84},
 raka:{skin:'#9a6142',skinD:'#7a4630',hair:'#1a1311',hairL:'#3e2c26',brow:'#1a1311',top:'#3a86d4',topD:'#2a66a8',bot:'#2f3b4f',botD:'#1f2838',shoe:'#2a2422',sock:'#f2f0ea',ink:'#1e1210',cheek:'#ff7f6e',st:{top:'tee',bottom:'shorts',hair:'short'}},
 rakaSD:{skin:'#9a6142',skinD:'#7a4630',hair:'#1a1311',hairL:'#3e2c26',brow:'#1a1311',top:'#f7f5ef',topD:'#d8d4c8',bot:'#c7362b',botD:'#982519',shoe:'#26201d',sock:'#f2f0ea',ink:'#1e1210',cheek:'#ff7f6e',st:{top:'tee',bottom:'shorts',hair:'short'}},
 dimas:{skin:'#c48a5e',skinD:'#9a6640',hair:'#2a1d16',hairL:'#4a362c',brow:'#2a1d16',top:'#f4c430',topD:'#d29e1a',bot:'#34495e',botD:'#243444',shoe:'#3a2a24',sock:'#f2f0ea',ink:'#1e1210',cheek:'#ff7f6e',glasses:'#3a2a24',st:{top:'tee',bottom:'shorts',hair:'short'}},
 ayah:{skin:'#94603d',skinD:'#744629',hair:'#1a1311',hairL:'#3a2a24',brow:'#1a1311',top:'#8b4a2b',topD:'#6a3418',dots:'#f2c14e',bot:'#3a3a48',botD:'#2a2a36',shoe:'#2a2422',sock:'#94603d',ink:'#1e1210',cheek:'#ff7f6e',stache:'#1a1311',st:{top:'tee',bottom:'shorts',hair:'short'},leg:30,headS:.84},
 guru:{skin:'#c48a5e',skinD:'#9a6640',jil:'#e05d8b',jilD:'#b8406a',brow:'#3a2620',top:'#2d6a8f',topD:'#1f4f6c',shoe:'#3a2a24',sock:'#c48a5e',ink:'#1e1210',cheek:'#ff8f7e',st:{top:'dress',bottom:null,hair:'hijab'},leg:30,headS:.84}};
function anak(o={}){const who=o.who||'kiki';o=sized(who,o);
 const {x=0,y=0,s=1,flip=false,rot=0,turn=0,look=[0,0],mood='happy',arms='down',legs='stand',w={kiki:'Kiki',teman:'teman',besar:'anak besar',adik:'adik kecil',ibu:'Ibu',dodi:'Dodi',nenek:'Nenek',bimo:'Bimo',siti:'Bu Siti',darto:'Pak Darto',raka:'Raka',rakaSD:'Raka',dimas:'Dimas',ayah:'Ayah',guru:'Bu Guru'}[who],lt=1,front=null,hold='',cls='',fx='chr',chest='',tilt=0,back=''}=o;
 const K=ANAK[who],ST=K.st,A=typeof arms==='string'?MARMS[arms]:arms,L=K.leg||0,HS=K.headS||1;
 const shade=(a,b)=>split(a,b,.64,flip?-lt:lt);
 const by=legs==='sit'||legs==='swing'||legs==='sofa'?40:legs==='squat'?36:0;
 let g='',lap='';
 const shoe=(bx,byy,ang=0)=>`<g transform="translate(${f1(bx)} ${f1(byy)}) rotate(${ang})">${piece('M-8 -7 Q-8 -10 -4 -10 L6 -10 Q11 -9 12 -3 Q12 1 8 1 L-7 1 Q-9 1 -8 -3Z',K.shoe,.25)}${line('M-2 -8 Q3 -9 7 -7','#ffffff',1,' opacity=".25"')}</g>`;
 const hip=-62-L;
 const leg=(hx,fx2,fy,knee=0)=>limb([[hx,hip],[lerp(hx,fx2,.5)+knee,lerp(hip,fy-12,.5)],[fx2,fy-10]],5.6,4.8,K.skin,{sh:0})+path(capsule(fx2,fy-17,fx2,fy-9,4.9,4.9),K.sock);
 if(legs==='stand'||legs==='walk'||legs==='stomp'){const wl=legs==='walk',st=legs==='stomp',lift=wl?8:st?12:0;
  g+=leg(-8,-9,0)+leg(8,wl?12:9,-lift,wl||st?3:0);
  g+=shoe(-9,0,0)+shoe(wl?12:9,-lift,wl?-10:st?-6:0)}
 else if(legs==='squat'){g+=limb([[-7,-56+36],[-20,-40+36],[-14,-10]],6.4,5.6,K.skin,{sh:0})+limb([[7,-56+36],[20,-40+36],[14,-10]],6.4,5.6,K.skin,{sh:0})+shoe(-15,0,0)+shoe(15,0,0)}
 else if(legs==='swing'){/* sitting on a swing seat at y=0: thighs forward, shins down */
  g+=limb([[-7,-56+40],[-2,-2],[-4,26]],5.8,5,K.skin,{sh:0})+limb([[7,-56+40],[12,-2],[16,24]],5.8,5,K.skin,{sh:0})+shoe(-3,36,0)+shoe(17,34,-10)}
 else if(legs==='sofa'){/* sitting on a sofa or a bench, seen from the front: the seat is at y=-L (the bottom of the hips).
  feet 'hang': knees at the seat edge, shins down; feet 'out' (a child on a deep seat): legs straight out at the viewer, soles showing */
  const Y0=-L,sh=24+L*.9,out=o.feet==='out';
  g+=ell(0,Y0+3,36,6,'#0c0614',' opacity=".2"');
  if(!out)for(const sx of [-1,1])g+=limb([[sx*11,Y0+4],[sx*11.5,Y0+4+sh*.5],[sx*12,Y0+4+sh]],5.8,5,K.skin,{sh:0})+path(capsule(sx*12,Y0+sh-3,sx*12,Y0+sh+5,4.9,4.9),K.sock);
  if(!out)g+=shoe(-12,Y0+sh+14,0)+shoe(12,Y0+sh+14,0);
  lap+=piece(`M-25 ${Y0-9} L25 ${Y0-9} L28 ${Y0+3} Q21 ${Y0+8} 13 ${Y0+5} Q0 ${Y0+2} -13 ${Y0+5} Q-21 ${Y0+8} -28 ${Y0+3}Z`,ST.bottom?shade(K.bot,K.botD):shade(K.top,K.topD),.2);
  for(const sx of [-1,1])lap+=ell(sx*13,Y0+7,8.5,6.5,K.skin)+ell(sx*13,Y0+5,6,2.6,K.skinD,' opacity=".4"');
  if(out)for(const sx of [-1,1])lap+=ell(sx*15,Y0+15,7.5,9.5,K.shoe)+ell(sx*15,Y0+16,5,6.8,'#4a403c')+ell(sx*15,Y0+9,6.5,2.4,K.sock);
 }
 let up='';
 if(legs==='sit'||legs==='swing'||legs==='squat'||legs==='sofa')up+=path('M-24 -82 L24 -82 L27 -40 L-27 -40Z',ST.bottom?K.bot:K.top);
 up+=path('M-6.5 -134 L6.5 -134 L7.5 -114 L-7.5 -114Z',K.skin);
 const T0=`M-9 -121 Q-17 -121 -19 -114 Q-23 -98 -24 -72 Q0 -66 24 -72 Q23 -98 19 -114 Q17 -121 9 -121Z`;
 if(ST.top==='tee'){
  if(ST.bottom==='shorts')up+=piece(`M-22 -80 L22 -80 L25 -${legs==='swing'||legs==='sit'||legs==='squat'||legs==='sofa'?44:50} Q14 -47 3 -50 L0 -58 L-3 -50 Q-14 -47 -25 -50Z`,shade(K.bot,K.botD),.22);
  up+=piece(T0,shade(K.top,K.topD),.18,1.4,2);
  if(K.dots)for(const [dx,dy] of [[-14,-108],[0,-102],[14,-108],[-16,-90],[-2,-86],[12,-92],[-12,-76],[6,-76],[18,-80]])up+=circ(dx,dy,2.6,K.dots)+circ(dx,dy,1,K.topD);
  up+=path('M-8 -121 Q0 -114 8 -121 L9 -119 Q0 -110 -9 -119Z',K.topD);
 }else{
  /* a long dress from the shoulders to the ankles */
  up+=piece(`M-9 -121 Q-17 -121 -19 -114 Q-24 -96 -24 -80 Q-30 -40 -34 ${-6+L} Q0 ${-1+L} 34 ${-6+L} Q30 -40 24 -80 Q24 -96 19 -114 Q17 -121 9 -121Z`,shade(K.top,K.topD),.2,1.4,2);
  up+=path('M-24 -84 Q0 -78 24 -84 L24 -79 Q0 -73 -24 -79Z',K.topD)+line(`M-10 -76 Q-14 -40 -18 ${-8+L} M10 -76 Q14 -40 18 ${-8+L}`,K.topD,1.4,' opacity=".6"');
  up+=path('M-8 -121 Q0 -112 8 -121 L9 -119 Q0 -108 -9 -119Z',K.topD);
 }
 up+=back;
 const arm=(side,[a1,a2])=>{const AK=1+L/80,sx=side*16,sy=-112,L1=20*AK,L2=18*AK;
  const e=[sx+side*Math.sin(rad(a1))*L1,sy+Math.cos(rad(a1))*L1];const wv=[e[0]+side*Math.sin(rad(a2))*L2,e[1]+Math.cos(rad(a2))*L2];
  const P=[[side*9,-114],[sx,sy],e,wv];
  let a=limb(P,7,6.2,K.skin,{sh:.14,shFrom:.5});
  const sl=[lerp(sx,e[0],.5),lerp(sy,e[1],.5)];
  a+=limb([[side*9,-115],[sx,sy],sl],10.6,10.2,K.topD,{sh:0})+limb([[side*9,-115],[sx,sy],sl],9.4,9,K.top,{sh:0});
  a+=circ(wv[0],wv[1],6,K.skin)+path(`M${pt(wv[0]-4,wv[1]+2.6)}Q${pt(wv[0],wv[1]+6.4)} ${pt(wv[0]+4,wv[1]+2.6)}`,'none',` stroke="${K.skinD}" stroke-width="1.3" stroke-linecap="round" opacity=".7"`);
  return a};
 const head=()=>{let h=`<g transform="translate(0 ${-152+(1-HS)*30}) rotate(${tilt}) scale(${HS})">`;
  const tx=turn*7,ty=(look[1]||0)*4;
  if(ST.hair==='hijab'){
   h+=piece('M-37 8 Q-42 -34 0 -41 Q42 -34 37 8 Q40 30 34 44 Q0 54 -34 44 Q-40 30 -37 8Z',shade(K.jil,K.jilD),.22,1.4,2);
   h+=path(`M${-24+tx*.3} -6 Q${-26+tx*.3} 16 ${-13+tx*.35} 26 Q${tx*.4} 32 ${13+tx*.35} 26 Q${26+tx*.3} 16 ${24+tx*.3} -6 Q${24+tx*.3} -24 ${tx*.3} -26 Q${-24+tx*.3} -24 ${-24+tx*.3} -6Z`,K.skin);
   h+=line(`M${-24+tx*.3} -6 Q${-24+tx*.3} -24 ${tx*.3} -26 Q${24+tx*.3} -24 ${24+tx*.3} -6`,K.jilD,1.6,' opacity=".8"');
   h+=line(`M${-25+tx*.3} -4 Q${-26+tx*.3} 18 ${-12+tx*.35} 28 Q${tx*.4} 34 ${12+tx*.35} 28 Q${26+tx*.3} 18 ${25+tx*.3} -4`,K.jil,3.4);
   h+=kidFace(K,mood,look,tx,ty);
   return h+'</g>'}
  /* hair behind the head */
  if(ST.hair==='long')h+=piece(`M-33 -6 Q-38 -36 0 -40 Q38 -36 33 -6 Q36 20 31 36 Q20 42 12 34 L-12 34 Q-20 42 -31 36 Q-36 20 -33 -6Z`,K.hair,.22,1.4,2);
  if(ST.hair==='bun')h+=circ(0,-38,13,K.hair)+line('M-9 -38 Q0 -44 9 -38',K.hairL,1.6,' opacity=".8"');
  if(ST.hair==='pigtails')h+=`<g>${ell(-33,4,8,11,K.hair)}${ell(33,4,8,11,K.hair)}${circ(-28,-4,3.4,K.clip)}${circ(28,-4,3.4,K.clip)}</g>`;
  if(ST.hair==='short'||ST.hair==='pigtails')h+=circ(-27+tx*.2,3,5,K.skin)+circ(27+tx*.2,3,5,K.skin)+circ(-27+tx*.2,3,2.4,K.skinD,' opacity=".5"')+circ(27+tx*.2,3,2.4,K.skinD,' opacity=".5"');
  h+=piece(`M${-27+tx*.2} -6 Q${-30+tx*.2} 14 ${-15+tx*.3} 27 Q${tx*.4} 33 ${15+tx*.3} 27 Q${30+tx*.2} 14 ${27+tx*.2} -6 Q${29+tx*.2} -27 ${tx*.2} -30 Q${-29+tx*.2} -27 ${-27+tx*.2} -6Z`,K.skin,.15);
  if(ST.hair==='short')h+=path(`M-29 -2 Q-33 -30 -12 -37 Q2 -41 16 -37 Q33 -30 29 -2 Q27 -12 22 -15 Q${12+tx} -19 ${2+tx} -17 L${-2+tx} -21 Q${-6+tx} -17 ${-14+tx} -17 Q-24 -15 -29 -2Z`,K.hair)+line(`M${-16+tx*.4} -31 Q${-2+tx*.4} -37 ${12+tx*.4} -33`,K.hairL,2,' opacity=".9"');
  else{/* a fringe over the forehead; long hair falls past the cheeks */
   h+=path(`M-31 4 Q-35 -26 -14 -36 Q2 -42 18 -35 Q34 -26 31 4 Q28 -8 24 -12 Q${12+tx} -16 ${4+tx} -13 Q${-6+tx} -17 ${-16+tx} -13 Q-26 -10 -31 4Z`,K.hair);
   if(ST.hair==='long')h+=path('M-31 0 Q-33 14 -27 24 L-24 10Z M31 0 Q33 14 27 24 L24 10Z',K.hair);
   h+=line(`M${-18+tx*.4} -30 Q${-2+tx*.4} -37 ${14+tx*.4} -31`,K.hairL,2,' opacity=".9"');
   if(ST.hair==='long')h+=`<g transform="translate(${-20+tx*.3} -24) rotate(-14)">${path('M-6 -3 L6 -3 L6 3 L-6 3Z',K.clip)}${path('M-6 -3 L-2 0 L-6 3Z M6 -3 L2 0 L6 3Z',K.topD,' opacity=".35"')}</g>`;}
  h+=kidFace(K,mood,look,tx,ty);
  if(K.stache)h+=path(`M${f1(-11+tx*1.05)} ${f1(14+ty)} Q${f1(-6+tx)} ${f1(9+ty)} ${f1(tx)} ${f1(12+ty)} Q${f1(6+tx)} ${f1(9+ty)} ${f1(11+tx*1.05)} ${f1(14+ty)} Q${f1(6+tx)} ${f1(13+ty)} ${f1(tx)} ${f1(15+ty)} Q${f1(-6+tx)} ${f1(13+ty)} ${f1(-11+tx*1.05)} ${f1(14+ty)}Z`,K.stache);
  if(K.glasses){const gy=2+ty;h+=line(`M${f1(-4+tx)} ${f1(gy-1)} Q${f1(tx)} ${f1(gy-3)} ${f1(4+tx)} ${f1(gy-1)} M${f1(-18+tx)} ${f1(gy-1)} L${f1(-25+tx*.4)} ${f1(gy-4)} M${f1(18+tx)} ${f1(gy-1)} L${f1(25+tx*.4)} ${f1(gy-4)}`,K.glasses,1.8)+circ(-11+tx,gy,7.4,'#ffffff',` fill-opacity=".18" stroke="${K.glasses}" stroke-width="2"`)+circ(11+tx,gy,7.4,'#ffffff',` fill-opacity=".18" stroke="${K.glasses}" stroke-width="2"`)}
  return h+'</g>'};
 const AL=arm(-1,A[0]),AR=arm(1,A[1]);
 if(ST.hair==='hijab')up+=piece('M-31 -128 Q-35 -112 -30 -96 Q0 -82 30 -96 Q35 -112 31 -128 Q0 -118 -31 -128Z',shade(K.jil,K.jilD),.16)+line('M-24 -104 Q0 -94 24 -104',K.jilD,1.2,' opacity=".7"');
 if(front==='r')up+=AL+head()+AR;else if(front==='l')up+=AR+head()+AL;else up+=head()+AL+AR;
 up+=hold+chest;
 g+=`<g transform="translate(0 ${by-L})">${up}</g>`+lap;
 return `<g ${at(x,y,s,flip,rot)}><g data-w="${w}" ${fx?`filter="url(#${fx})"`:''}${cls?` class="${cls}"`:''}>${g}</g></g>`;
}

function tinted(svg,m){
 return svg.replace(/url\(#sp([0-9a-f]{6})([0-9a-f]{6})(\d+)([rl])(v?)\)/g,(_,a,b,at,sd,v)=>split(tintHex('#'+a,m),tintHex('#'+b,m),at/100,sd==='r'?1:-1,!!v))
  .replace(/#[0-9a-fA-F]{6}\b|#[0-9a-fA-F]{3}\b/g,h=>tintHex(h,m))}
const flat=(svg,c)=>svg.replace(/url\(#sp[0-9a-f]{12}\d+[rl]v?\)/g,c).replace(/#[0-9a-fA-F]{6}\b|#[0-9a-fA-F]{3}\b/g,c);
/* A soft shadow on the ground under someone (drawn once, does not move). */
const groundShadow=(x,y,rx,ry=rx*.22,o=.45)=>`<ellipse cx="${f1(x)}" cy="${f1(y)}" rx="${f1(rx)}" ry="${f1(ry)}" fill="url(#gShade)" opacity="${o}" pointer-events="none"/>`;
const TINT={night:[.84,.88,1],cave:[.95,.8,.62]};
/* ---------- Gajah Main Petak Umpet: Gajah, Tikus and Semut (Kodok is katak()) ----------
   Gajah is a big, gentle Sumatran elephant drawn side-on, facing right, feet on y=0. One body piece with
   four column legs tucked into it, a head that overlaps the body, a big ear laid over the join, and a trunk
   that is one tube from the face (trunk: down, up, curl, sneeze, or a list of points). An ant can ride the trunk tip
   (ant:true, or ant:'id' to make it tappable). Disguises: hat, glasses, stache, branch. */
const GJ={c:'#a3abbd',d:'#7a8399',l:'#c2c9d6',ear:'#949db1',earIn:'#eeb0bb',nail:'#f1e7d3',ink:'#1b1820',tusk:'#f7f1e2',cheek:'#ff8f9f'};
const GTRUNK={down:[[116,-138],[132,-118],[138,-90],[136,-62],[142,-42],[156,-38]],up:[[116,-140],[136,-150],[152,-176],[156,-204],[148,-222],[134,-220]],
 curl:[[116,-138],[134,-122],[142,-98],[136,-78],[120,-74],[114,-86],[122,-96]],
 sneeze:[[116,-140],[140,-156],[160,-186],[172,-220]]};
function semut(o={}){const {x=0,y=0,s=1,rot=0,flip=false,id='',w='semut',cls='',fx='',wave=false}=o;
 const c='#d63a2f',d='#9c2219',ink='#1a1010';let g='';
 g+=line('M-4 -6 L-10 0 M0 -6 L-2 1 M4 -6 L8 1',ink,1.4);
 g+=ell(-9,-7,6,4.6,d)+ell(0,-8,3.6,3.2,c)+ell(8,-11,4.6,4.2,c);
 g+=line(wave?'M9 -14 Q12 -22 18 -24 M11 -14 Q16 -18 20 -16':'M9 -14 Q11 -20 16 -21 M11 -14 Q15 -17 19 -15',ink,1.2);
 g+=circ(10,-12,1.2,'#fff')+circ(10.3,-12,.7,ink);
 return `<g ${at(x,y,s,flip,rot)}><g ${id?`id="${id}" `:''}data-w="${w}"${fx?` filter="url(#${fx})"`:''}${cls?` class="${cls}"`:''}>${g}</g></g>`}
function gajah(o={}){o=sized('gajah',o);
 const {x=0,y=0,s=1,flip=false,rot=0,mood='happy',trunk='down',legs='stand',w='gajah',cls='',fx='chr',id='',ant=false,hat=false,glasses=false,stache=false,branch=false,look=[0,0],head=true,body=true,lt=1}=o;
 const K=GJ;let g='';
 /* tail first, so the body covers its root */
 if(body){g+=line('M-92 -128 Q-112 -112 -110 -84','#7a8399',4)+path('M-114 -90 Q-110 -76 -104 -86 Q-106 -92 -110 -92Z','#4f566a');
 /* legs: far pair darker, near pair in front; each starts inside the body */
 const step=legs==='walk'?1:legs==='tiptoe'?.5:0;
 const leg=(lx,fill,ang,near)=>{let l=path(`M${lx-15} -96 L${lx-15} -8 Q${lx-15} 0 ${lx-7} 0 L${lx+7} 0 Q${lx+15} 0 ${lx+15} -8 L${lx+15} -96Z`,fill);
  if(near)l+=ell(lx-7,-3,3.4,3,K.nail)+ell(lx,-2.6,3.4,3,K.nail)+ell(lx+7,-3,3.4,3,K.nail);
  return ang?`<g transform="rotate(${ang} ${lx} -90)">${l}</g>`:l};
 g+=leg(-54,K.d,step*10,false)+leg(46,K.d,-step*10,false);
 g+=piece('M-98 -112 Q-102 -170 -30 -178 Q44 -182 66 -142 Q74 -100 58 -66 Q2 -52 -70 -60 Q-100 -70 -98 -112Z',split(K.c,K.d,.74,1,true),.22);
 g+=path('M-98 -112 Q-102 -170 -30 -178 Q-70 -160 -80 -112 Q-82 -80 -70 -60 Q-100 -70 -98 -112Z',K.d,' opacity=".35"');
 g+=line('M-56 -164 Q-20 -174 18 -167',K.l,3,' opacity=".7"');
 g+=leg(-72,K.c,-step*10,true)+leg(28,K.c,step*10,true);}
 if(head){
 /* branches stuck on for the tree disguise (behind the head, poking up from the back) */
 if(branch){g+=line('M-40 -170 L-56 -236 M-52 -214 L-80 -238 M-10 -174 L-4 -250 M-6 -226 L18 -246 M40 -160 L60 -230 M54 -206 L80 -220','#7a5535',7);
  for(const [cx,cy,r] of [[-60,-246,22],[-84,-244,16],[-4,-262,24],[22,-250,16],[62,-240,22],[84,-224,15]])g+=circ(cx,cy,r,'#5aa64a')+circ(cx-r*.3,cy-r*.3,r*.45,'#78c060',' opacity=".8"')}
 g+=piece('M40 -170 Q58 -202 96 -194 Q128 -186 126 -150 Q124 -126 108 -118 Q86 -106 62 -114 Q40 -124 40 -150Z',K.c,.2);
 g+=path('M60 -116 Q86 -108 108 -118 Q118 -124 122 -134 Q100 -120 70 -124Z',K.d,' opacity=".55"');
 /* a small tusk under the trunk root */
 g+=piece('M104 -122 Q112 -110 124 -110 Q118 -116 112 -124Z',K.tusk,.15);
 /* trunk: one tube out of the face, with a few wrinkle rings */
 const P=Array.isArray(trunk)?trunk:GTRUNK[trunk]||GTRUNK.down,C=spline(P,8),n=C.length;
let tr='';
 const T=tube(C,t=>lerp(15,7.5,t),false,true);
 tr+=path(tube(C.slice(Math.floor(n*.4)),t=>lerp(11,7.5,t),false,true).d,'#120c18',' opacity=".18" transform="translate(1.4 2)"');
tr+=path(T.d,K.c);
 for(let k=Math.floor(n*.25);k<n-3;k+=Math.max(3,Math.floor(n/9))){const a=C[k-1],b=C[k+1],tx=b[0]-a[0],ty=b[1]-a[1],m=Math.hypot(tx,ty)||1,r=lerp(15,7.5,k/(n-1))*.7;
  tr+=line(`M${pt(C[k][0]-ty/m*r,C[k][1]+tx/m*r)} L${pt(C[k][0]+ty/m*r,C[k][1]-tx/m*r)}`,K.d,1.8,' opacity=".8"')}
 const E=C[n-1],E2=C[n-3],ang=Math.atan2(E[1]-E2[1],E[0]-E2[0]);
 tr+=ell(E[0]+Math.cos(ang)*2,E[1]+Math.sin(ang)*2,4.2,2.6,'#4f566a',` transform="rotate(${f1(ang*180/Math.PI+90)} ${f1(E[0]+Math.cos(ang)*2)} ${f1(E[1]+Math.sin(ang)*2)})"`);
 if(trunk==='sneeze')tr+=circ(E[0]+8,E[1]-14,5,'#dff4ff')+circ(E[0]+20,E[1]-6,4,'#dff4ff')+circ(E[0]-2,E[1]-24,3.4,'#dff4ff')+circ(E[0]+16,E[1]-26,3,'#dff4ff');
 g+=tr;
 /* mouth under the trunk */
 const mouth={laugh:path('M90 -118 Q100 -104 112 -116 Q102 -112 90 -118Z','#7a2a35'),grin:line('M90 -119 Q100 -110 110 -117',K.ink,2),o:ell(100,-115,4,4.6,'#7a2a35'),
  sneeze:line('M92 -118 Q100 -114 108 -118',K.ink,2),cross:line('M92 -117 Q100 -112 108 -117',K.ink,2),shut:line('M92 -118 Q100 -113 108 -118',K.ink,2)}[mood]||line('M92 -118 Q100 -112 108 -117',K.ink,2);
 g+=mouth;
 /* eye and brow */
 const ex=94+(look[0]||0)*1.6,ey=-160+(look[1]||0)*1.6;
 if(mood==='shut'||mood==='laugh')g+=line(`M${ex-6} ${ey} Q${ex} ${ey+(mood==='laugh'?-6:5)} ${ex+6} ${ey}`,K.ink,2.6);
 else if(mood==='sneeze')g+=line(`M${ex-6} ${ey-4} L${ex+5} ${ey} L${ex-6} ${ey+4}`,K.ink,2.4);
 else if(mood==='cross')g+=ell(ex,ey,6.4,7,'#fff')+circ(ex+2.8,ey-3,3,K.ink)+circ(ex+3.4,ey-4,1,'#fff')+line(`M${ex-6} ${ey-12} Q${ex} ${ey-15} ${ex+6} ${ey-11}`,K.d,2);
 else if(mood==='o')g+=ell(ex,ey,6,7,'#fff')+circ(ex+.6,ey+.4,3.4,K.ink)+circ(ex+1.6,ey-1,1.1,'#fff')+line(`M${ex-6} ${ey-12} Q${ex} ${ey-16} ${ex+6} ${ey-12}`,K.d,2);
 else g+=ell(ex,ey,5,6.2,K.ink)+circ(ex+1.7,ey-2.2,1.8,'#fff')+line(`M${ex-6} ${ey-11} Q${ex} ${ey-14} ${ex+5} ${ey-11}`,K.d,2);
 g+=ell(104,-138,6,3.6,K.cheek,` opacity="${mood==='laugh'||mood==='grin'?.45:.3}"`);
 /* the big ear, laid over the join of head and body */
 g+=piece('M54 -178 Q22 -190 8 -164 Q-2 -132 16 -106 Q32 -92 50 -108 Q62 -128 60 -160Z',K.ear,.22);
 g+=path('M50 -170 Q26 -180 16 -160 Q8 -134 22 -114 Q34 -104 46 -116 Q54 -132 54 -158Z',K.earIn,' opacity=".75"');
 /* disguises */
 if(stache)g+=piece('M100 -132 Q88 -134 80 -124 Q90 -126 98 -124 Q106 -120 112 -126 Q122 -122 130 -128 Q122 -136 112 -132Z','#3a2a22',.2);
 if(glasses)g+=line('M70 -162 L86 -164',K.ink,2.4)+piece(`M${ex-12} -168 H${ex+12} Q${ex+12} -150 ${ex} -150 Q${ex-12} -150 ${ex-12} -168Z`,'#22202a',.2)+path(`M${ex-8} -165 L${ex-2} -165 L${ex-6} -158Z`,'#fff',' opacity=".4"');
 if(hat)g+=piece('M36 -184 Q80 -200 132 -186 Q118 -178 84 -180 Q54 -178 36 -184Z','#d9a441',.22)+piece('M58 -184 Q60 -220 86 -222 Q110 -220 108 -186 Q84 -180 58 -184Z','#e8b94e',.22)+path('M59 -192 Q84 -186 108 -194 L108 -186 Q84 -180 58 -186Z','#c9332a');
 if(ant)g+=semut({x:E[0]-2,y:E[1]-6,s:1.5,id:typeof ant==='string'?ant:'',rot:0});}
 return `<g ${at(x,y,s,flip,rot)}><g ${id?`id="${id}" `:''}data-w="${w}" ${fx?`filter="url(#${fx})"`:''}${cls?` class="${cls}"`:''}>${g}</g></g>`}
/* Tikus: a little grey mouse who stands on her hind legs, big round ears, a long tail. */
function tikus(o={}){o=sized('tikus',o);const {x=0,y=0,s=1,flip=false,mood='happy',w='tikus',cls='',fx='chr',arms='down',look=[0,0]}=o;
 const c='#9a9aa6',d='#6f6f7d',b='#e6e0d8',pk='#f2a7b3',ink='#16131a';let g='';
 g+=line('M-14 -12 Q-44 -6 -50 -30 Q-54 -48 -40 -52',pk,3.2);
 g+=piece('M-16 -2 Q-20 6 -6 4 L-4 -6Z M16 -2 Q20 6 6 4 L4 -6Z',d);
 g+=piece('M0 -62 Q22 -60 22 -32 Q22 -4 0 -2 Q-22 -4 -22 -32 Q-22 -60 0 -62Z',split(c,d,.72,flip?-1:1),.22);
 g+=path('M0 -46 Q13 -44 13 -26 Q12 -8 0 -8 Q-12 -8 -13 -26 Q-13 -44 0 -46Z',b);
 const ar=arms==='up'?['M-14 -46 Q-28 -60 -26 -74','M14 -46 Q28 -60 26 -74']:arms==='hide'?['M-14 -46 Q-10 -34 -2 -34','M14 -46 Q10 -34 2 -34']:['M-14 -46 Q-22 -34 -16 -22','M14 -46 Q22 -34 16 -22'];
 g+=line(ar[0],c,5.4)+line(ar[1],c,5.4);
 const hd=arms==='up'?[[-26,-75],[26,-75]]:arms==='hide'?[[-2,-34],[2,-34]]:[[-16,-21],[16,-21]];g+=circ(hd[0][0],hd[0][1],3,pk)+circ(hd[1][0],hd[1][1],3,pk);
 /* head with round ears */
 for(const sx of [-1,1])g+=piece(`M${sx*18} -104 m-13 0 a13 13 0 1 0 26 0 a13 13 0 1 0 -26 0`,c,.2)+circ(sx*18,-104,8,pk);
 g+=piece('M0 -100 Q20 -98 20 -80 Q20 -62 0 -58 Q-20 -62 -20 -80 Q-20 -98 0 -100Z',c,.2);
 g+=path('M-9 -70 Q0 -62 9 -70 Q8 -60 0 -59 Q-8 -60 -9 -70Z',b);
 const ex=(look[0]||0)*1.4,ey=(look[1]||0)*1.4;
 for(const sx of [-1,1])g+=mood==='laugh'||mood==='shut'?line(`M${sx*8-4} -82 Q${sx*8} ${mood==='laugh'?-86:-79} ${sx*8+4} -82`,ink,2):ell(sx*8+ex,-82+ey,2.8,3.4,ink)+circ(sx*8+1+ex,-83.4+ey,.9,'#fff');
 g+=ell(0,-71,2.8,2.2,'#e0707f');
 for(const sx of [-1,1])g+=line(`M${sx*6} -70 L${sx*20} -73 M${sx*6} -68 L${sx*20} -66`,'#5a5a66',1,' opacity=".7"');
 g+=mood==='laugh'?path('M-5 -66 Q0 -58 5 -66Z','#7a2a35'):mood==='o'?ell(0,-64.5,2,2.4,'#7a2a35'):line('M-4 -66 Q0 -63 4 -66',ink,1.5);
 g+=ell(-12,-74,3,2,'#ff8f9f',' opacity=".4"')+ell(12,-74,3,2,'#ff8f9f',' opacity=".4"');
 return `<g ${at(x,y,s,flip)}><g data-w="${w}" ${fx?`filter="url(#${fx})"`:''}${cls?` class="${cls}"`:''}>${g}</g></g>`}
/* ---------- Topi Ungu Nenek: the magic hat and what comes out of it (Dodi and Nenek are anak()) ----------
   topi(): Nenek's big purple hat. Worn or standing, the brim's centre is at (0,0). up:true turns it over:
   it rests on the crown's tip at (0,0) with the opening on top at y≈-96, ready for things to come out. */
const TP={c:'#8e5bb5',d:'#6c3f92',l:'#a97bd0',in:'#3a1f52',band:'#f2c14e',bandD:'#d29e2c',fl:'#ff8fb8',flD:'#e0628f'};
function topi(o={}){const {x=0,y=0,s=1,rot=0,flip=false,up=false,sparkle=false,beak=false,id='',cls='',w='topi',fx='chr'}=o;const K=TP;let g='';
 const flower=(fx0,fy)=>[0,72,144,216,288].map(a=>ell(fx0,fy-7,4.6,7,K.fl,` transform="rotate(${a} ${fx0} ${fy})"`)).join('')+circ(fx0,fy,4,K.band);
 if(!up){
  g+=piece('M-74 -2 Q-74 -18 0 -20 Q74 -18 74 -2 Q74 12 0 14 Q-74 12 -74 -2Z',split(K.c,K.d,.62,1,true),.22);
  g+=piece('M-38 -12 Q-44 -64 -18 -92 Q2 -112 26 -106 Q46 -100 50 -84 Q36 -92 24 -84 Q34 -50 40 -12 Q0 -4 -38 -12Z',split(K.c,K.d,.66,1),.22);
  g+=path('M-38 -12 Q-44 -64 -18 -92 Q-30 -60 -26 -12Z',K.l,' opacity=".5"');
  g+=path('M-39 -16 Q0 -8 40 -16 L39 -30 Q0 -22 -40 -30Z',K.band)+path('M-39 -16 Q0 -8 40 -16 L40 -20 Q0 -12 -39 -20Z',K.bandD);
  g+=flower(28,-26);
  if(beak)g+=piece('M42 -96 Q60 -98 66 -92 Q58 -86 44 -88Z','#ff9f1c',.2)+circ(36,-100,3,'#1a1310');
 }else{
  g+=piece('M-46 -88 Q-48 -40 -20 -12 Q-6 2 4 0 Q16 -2 26 -14 Q48 -42 46 -88Z',split(K.c,K.d,.62,1),.22);
  g+=path('M-46 -88 Q-48 -40 -20 -12 Q-34 -46 -34 -88Z',K.l,' opacity=".5"');
  g+=path('M-45 -74 Q0 -66 45 -74 L45 -60 Q0 -52 -45 -60Z',K.band)+path('M-45 -62 Q0 -54 45 -62 L45 -60 Q0 -52 -45 -60Z',K.bandD);
  g+=flower(24,-64);
  g+=piece('M-80 -92 Q-80 -108 0 -110 Q80 -108 80 -92 Q80 -78 0 -76 Q-80 -78 -80 -92Z',split(K.l,K.c,.5,1,true),.22);
  g+=ell(0,-93,52,10,K.in)+path('M-50 -95 Q0 -106 50 -95 Q0 -100 -50 -95Z','#5a3478',' opacity=".8"');
  if(sparkle)for(const [sx,sy,r] of [[-66,-130,8],[70,-140,10],[-30,-160,6],[40,-176,7]])g+=`<g transform="translate(${sx} ${sy})"><g class="tw">${path(`M0 ${-r} L${r*.26} ${-r*.26} L${r} 0 L${r*.26} ${r*.26} L0 ${r} L${-r*.26} ${r*.26} L${-r} 0 L${-r*.26} ${-r*.26}Z`,'#fff3b0')}</g></g>`;
 }
 return `<g ${at(x,y,s,flip,rot)}><g ${id?`id="${id}" `:''}data-w="${w}"${fx?` filter="url(#${fx})"`:''}${cls?` class="${cls}"`:''}>${g}</g></g>`}
/* Bebek: a white duck, side-on, facing right; feet on y=0 (swim: sits on water, no feet). */
function bebek(o={}){o=sized('bebek',o);const {x=0,y=0,s=1,flip=false,rot=0,mood='happy',swim=false,cls='',w='bebek',fx='chr',wing=false}=o;
 const c='#fbf8f0',d='#d9d3c4',or='#ff9f1c',orD='#d97f0a',ink='#1a1310';let g='';
 if(!swim)g+=line('M-6 -16 L-8 -2 M8 -16 L8 -2',orD,3)+path('M-16 0 Q-10 -5 -2 -2 L-2 0Z M0 0 Q6 -5 16 -2 L16 0Z',or);
 g+=piece('M-36 -36 Q-46 -50 -40 -54 Q-30 -46 -24 -44 Q-8 -50 14 -44 Q30 -38 30 -24 Q28 -10 4 -10 Q-26 -10 -36 -36Z',split(c,d,.7,1,true),.2);
 g+=wing?piece('M-14 -38 Q-26 -66 -6 -70 Q-2 -52 6 -38Z',d,.2):path('M-18 -34 Q-4 -40 12 -30 Q0 -20 -14 -24Z',d);
 g+=piece('M14 -42 Q8 -60 14 -72 Q22 -84 36 -80 Q46 -76 44 -62 Q42 -50 30 -40Z',c,.2);
 g+=piece('M42 -68 Q56 -70 60 -64 Q56 -58 42 -60Z',or,.15)+line('M43 -64 L57 -64',orD,1.2);
 g+=mood==='happy'||mood==='big'?line('M29 -70 Q32 -73 35 -70',ink,2):circ(32,-70,2.6,ink)+circ(33,-71,.8,'#fff');
 g+=ell(36,-62,3,2,'#ff8f9f',' opacity=".4"');
 if(swim)g+=path('M-46 -12 Q-30 -18 -14 -12 T18 -12 T50 -12 L50 -4 L-46 -4Z','#7fc8e8',' opacity=".8"');
 return `<g ${at(x,y,s,flip,rot)}><g data-w="${w}"${fx?` filter="url(#${fx})"`:''}${cls?` class="${cls}"`:''}>${g}</g></g>`}
/* Kambing: a cream goat with small horns and a beard, side-on, facing right; hooves on y=0. chew: a corner of
   cloth in its mouth (the page draws the rest); sleep: lying down, eyes shut. */
function kambing(o={}){o=sized('kambing',o);const {x=0,y=0,s=1,flip=false,rot=0,chew=false,sleep=false,cls='',w='kambing',fx='chr',look=[0,0]}=o;
 const c='#f1e9d8',d='#cbbfa6',hoof='#4a3a30',horn='#9a8a72',ink='#1a1310',pk='#f0a6a6';let g='';
 const leg=(lx,fill)=>path(`M${lx-6} -50 L${lx-5} -6 L${lx+5} -6 L${lx+6} -50Z`,fill)+path(`M${lx-5} -7 L${lx+5} -7 L${lx+5.5} 0 L${lx-5.5} 0Z`,hoof);
 const yb=sleep?36:0;
 if(!sleep)g+=leg(-34,d)+leg(26,d);
 else g+=path('M8 -12 Q28 -12 42 -4 Q44 0 40 0 L8 0Z',d)+path('M36 -5 L44 -4 L44 0 L36 0Z',hoof);
 g+=`<g transform="translate(0 ${yb})">`;
 g+=line('M-52 -70 Q-62 -80 -58 -88',d,5);
 g+=piece('M-54 -64 Q-58 -92 -24 -96 Q16 -100 34 -84 Q44 -66 34 -48 Q0 -40 -40 -46 Q-54 -50 -54 -64Z',split(c,d,.72,1,true),.22);
 g+='</g>';
 if(!sleep)g+=leg(-46,c)+leg(16,c);
 const hy=sleep?30:0;
 g+=`<g transform="translate(0 ${hy})">`;
 g+=path('M14 -88 Q22 -98 36 -96 Q48 -90 46 -74 L40 -58 Q24 -56 14 -64Z',c);
 g+=piece('M24 -86 Q22 -104 36 -112 Q52 -118 62 -108 Q72 -96 74 -84 Q74 -76 66 -74 Q54 -74 44 -76 Q30 -76 24 -86Z',c,.2);
 g+=line('M38 -112 Q34 -126 24 -130 M48 -114 Q48 -128 40 -134',horn,5);
 g+=piece('M30 -106 Q14 -110 10 -100 Q20 -98 30 -100Z',d,.2)+path('M28 -104 Q18 -106 15 -101 Q22 -100 28 -101Z',pk,' opacity=".7"');
 g+=path('M60 -76 Q60 -62 54 -58 Q52 -68 52 -76Z',d);
 g+=ell(70,-84,3,2.2,'#8a6a5a');
 const ex=50+(look[0]||0)*1.4,ey=-96+(look[1]||0)*1.4;
 g+=sleep?line(`M${ex-4} ${ey} Q${ex} ${ey+3} ${ex+4} ${ey}`,ink,2):ell(ex,ey,3,3.6,ink)+line(`M${ex-3.4} ${ey} L${ex+3.4} ${ey}`,'#f6e7a0',1.2)+circ(ex+1,ey-1.6,.9,'#fff');
 g+=chew?path('M60 -78 Q70 -78 74 -76 L76 -64 Q66 -62 60 -68Z','#fff')+line('M62 -74 L74 -72 M61 -70 L75 -68','#3a86d4',1.6):line('M62 -78 Q67 -76 72 -78',ink,1.6);
 g+='</g>';
 return `<g ${at(x,y,s,flip,rot)}><g data-w="${w}"${fx?` filter="url(#${fx})"`:''}${cls?` class="${cls}"`:''}>${g}</g></g>`}
/* Gurita: a round orange octopus; its eight legs are tubes from under the head. socks: a sock on each foot;
   hang: the legs reach up (hanging from a lamp). The head's centre is at (0,0). */
function gurita(o={}){o=sized('gurita',o);const {x=0,y=0,s=1,flip=false,rot=0,mood='happy',socks=false,hang=false,cls='',w='gurita',fx='chr'}=o;
 const c='#ff7f5e',d='#e0583a',l='#ffa486',ink='#1a1310',SC=['#3a86d4','#e63946','#3fae6a','#f2c14e','#8e5bb5','#ff9f1c','#3a86d4','#e63946'];let g='';
 const legs=[];for(let i=0;i<8;i++){const a=-70+i*20,sx=Math.sin(rad(a))*30,dir=Math.sign(a)||(i<4?-1:1);
  const P=hang?[[sx*.8,20],[sx*1.4,0],[sx*1.9+dir*8,-34],[sx*2.2+dir*4,-62]]:[[sx*.8,20],[sx*1.3,46],[sx*1.8+dir*10,72],[sx*1.8+dir*22,86]];
  legs.push(spline(P,6))}
 const order=[0,7,1,6,2,5,3,4];
 for(const i of order){const C=legs[i],n=C.length;g+=path(tube(C,t=>lerp(9,4.6,t)).d,i%2?d:c);
  for(let k=4;k<n-2;k+=4)g+=circ(C[k][0]+(i<4?3:-3),C[k][1],1.8,l,' opacity=".9"');
  if(socks){g+=path(tube(C.slice(n-8),t=>lerp(6.4,5.2,t)+.6).d,SC[i])+path(tube(C.slice(n-8,n-6),()=>7).d,'#ffffff',' opacity=".9"')}}
 g+=piece('M-36 4 Q-42 -40 0 -44 Q42 -40 36 4 Q30 26 0 26 Q-30 26 -36 4Z',split(c,d,.7,1),.22);
 g+=ell(-14,-26,9,6,l,' opacity=".7"');
 if(mood==='o')g+=ell(-11,-4,6,7,'#fff')+ell(11,-4,6,7,'#fff')+circ(-10,-3,3.4,ink)+circ(12,-3,3.4,ink)+ell(0,12,4,5,'#7a2a35');
 else g+=ell(-11,-4,5.6,6.6,'#fff')+ell(11,-4,5.6,6.6,'#fff')+circ(-10,-3,3.2,ink)+circ(12,-3,3.2,ink)+circ(-9,-4.4,1,'#fff')+circ(13,-4.4,1,'#fff')+line('M-8 10 Q0 17 8 10',ink,2.2);
 g+=ell(-22,6,5,3,'#ff4f5e',' opacity=".35"')+ell(22,6,5,3,'#ff4f5e',' opacity=".35"');
 return `<g ${at(x,y,s,flip,rot)}><g data-w="${w}"${fx?` filter="url(#${fx})"`:''}${cls?` class="${cls}"`:''}>${g}</g></g>`}
/* Sepatu bot: a pair of red rain boots walking on their own; soles on y=0, toes to the right. */
function sepatu(o={}){const {x=0,y=0,s=1,flip=false,rot=0,cls='',w='sepatu',fx='chr',step=true}=o;
 const c='#e63946',d='#b52833',sole='#3a2420';let g='';
 const boot=(bx,lift,fill)=>`<g transform="translate(${bx} ${-lift}) rotate(${lift?-8:0} 0 0)">${piece('M-12 -64 L12 -64 L12 -18 Q30 -18 34 -8 L34 0 L-14 0 L-14 -60Z',fill,.22)}${path('M-14 -4 L34 -4 L34 0 L-14 0Z',sole)}${path('M-14 -64 L12 -64 L12 -56 L-14 -56Z',d)}</g>`;
 g+=boot(-18,0,d)+boot(18,step?12:0,c);
 if(step)g+=line('M-52 -20 h-18 M-50 -34 h-12','#ffffff',3,' opacity=".7"');
 return `<g ${at(x,y,s,flip,rot)}><g data-w="${w}"${fx?` filter="url(#${fx})"`:''}${cls?` class="${cls}"`:''}>${g}</g></g>`}
/* ---------- Hujan Kerupuk: the giant above the clouds and Si Oyen (Bimo, Bu Siti, Pak Darto are anak()) ----------
   raksasa(): a friendly green giant, drawn from the waist up; (0,0) is the middle of his waist, where the
   table edge hides the rest. Arms are given as hand targets and bend at the elbow by themselves (two-bone IK),
   so a hand always stays joined to its arm. */
const RK={skin:'#7cc06a',skinD:'#5a9a4c',hair:'#2e2018',hairL:'#4a3428',shirt:'#e14b4b',shirtD:'#b5333a',stripe:'#ffd9d0',ink:'#1a1310',cheek:'#ff7f6e'};
const RPOSE={rest:[[-44,-14],[44,-14]],eat:[[-44,-14],[26,-214]],wave:[[-44,-14],[176,-300]],knock:[[-222,-8],[44,-14]],scratch:[[-44,-14],[66,-312]],
 napkin:[[-110,60],[110,60]],point:[[-44,-14],[200,30]],up:[[-176,-300],[176,-300]]};
function ik(S,T,L1,L2,side){const dx=T[0]-S[0],dy=T[1]-S[1];let d=Math.hypot(dx,dy);d=Math.min(d,L1+L2-1);d=Math.max(d,Math.abs(L1-L2)+1);
 const a=Math.atan2(dy,dx),al=Math.acos((L1*L1+d*d-L2*L2)/(2*L1*d));
 const c1=[S[0]+Math.cos(a+al)*L1,S[1]+Math.sin(a+al)*L1],c2=[S[0]+Math.cos(a-al)*L1,S[1]+Math.sin(a-al)*L1];
 /* elbow goes outwards (away from the body), then downwards */
 const score=c=>c[0]*side+c[1]*.35;const E=score(c1)>=score(c2)?c1:c2;
 const k=Math.hypot(dx,dy)>d?d/Math.hypot(dx,dy):1;return [E,[S[0]+dx*k,S[1]+dy*k]]}
function raksasa(o={}){const {x=0,y=0,s=1,flip=false,rot=0,mood='happy',arms='rest',blush=false,hold='',cls='',w='raksasa',fx='chr',look=[0,0],legs=true}=o;
 const K=RK,A=typeof arms==='string'?RPOSE[arms]||RPOSE.rest:arms;let g='';
 /* below the waist: he sits on a cloud behind the table, knees apart, shins down to the clouds */
 if(legs){const P='#3a5a9a',PD='#2b4578';
  for(const sd of [-1,1]){g+=limb([[sd*46,44],[sd*84,92],[sd*92,190]],26,22,sd>0?PD:P,{sh:.16,shFrom:.5});g+=piece(`M${sd*92-28} 186 Q${sd*92-30} 168 ${sd*92} 168 Q${sd*92+34} 168 ${sd*92+34} 186Z`,'#3a2a24',.2)}
  g+=piece('M-86 30 Q-96 66 -104 92 Q-60 112 -24 84 L24 84 Q60 112 104 92 Q96 66 86 30Z',split(P,PD,.66,flip?-1:1),.22);}
 const arm=(side,T)=>{const S=[side*86,-150],[E,H]=ik(S,T,82,78,side);let a='';
  a+=limb([[side*60,-156],S,E,H],15,12.6,K.skin,{sh:.14,shFrom:.5});
  const sl=[lerp(S[0],E[0],.7),lerp(S[1],E[1],.7)];
  a+=limb([[side*56,-158],S,sl],21,19,K.shirtD,{sh:0})+limb([[side*56,-158],S,sl],19.4,17.6,K.shirt,{sh:0});
  for(const t of [.3,.55])a+=circ(lerp(S[0],sl[0],t),lerp(S[1],sl[1],t),3,K.stripe,' opacity=".9"');
  a+=circ(H[0],H[1],21,K.skin)+circ(H[0]-side*14,H[1]-8,8,K.skin)+path(`M${pt(H[0]-10,H[1]+8)}Q${pt(H[0],H[1]+16)} ${pt(H[0]+10,H[1]+8)}`,'none',` stroke="${K.skinD}" stroke-width="2.4" stroke-linecap="round"`);
  return a};
 /* torso */
 g+=piece('M-86 40 Q-98 -90 -92 -150 Q-86 -176 -40 -182 L40 -182 Q86 -176 92 -150 Q98 -90 86 40Z',split(K.shirt,K.shirtD,.66,flip?-1:1),.22);
 for(const sx of [-60,-30,0,30,60])g+=path(`M${sx-4} -178 L${sx+4} -178 L${sx*1.08+4} 40 L${sx*1.08-4} 40Z`,K.stripe,' opacity=".75"');
 if(legs)g+=path('M-88 32 H88 V44 H-88Z','#6b4a2e')+path('M-10 31 H10 V45 H-10Z','#f2c14e');
 g+=path('M-30 -182 Q0 -160 30 -182 L32 -176 Q0 -150 -32 -176Z',K.shirtD);
 g+=path('M-20 -196 L20 -196 L22 -176 L-22 -176Z',K.skin);
 /* head */
 const head=()=>{let h='';const tx=(look[0]||0)*4,ty=(look[1]||0)*3;
  for(const [hx,hy,r] of [[-64,-262,22],[-50,-296,26],[-18,-314,28],[18,-314,28],[50,-296,26],[64,-262,22],[-72,-232,18],[72,-232,18]])h+=circ(hx,hy,r,K.hair);
  h+=circ(-74,-236,14,K.skin)+circ(74,-236,14,K.skin)+circ(-74,-236,7,K.skinD,' opacity=".5"')+circ(74,-236,7,K.skinD,' opacity=".5"');
  h+=piece('M-66 -240 Q-70 -300 0 -304 Q70 -300 66 -240 Q66 -190 0 -186 Q-66 -190 -66 -240Z',K.skin,.15);
  for(const [hx,hy,r] of [[-40,-292,16],[-12,-300,18],[16,-300,18],[42,-290,15]])h+=circ(hx,hy,r,K.hair);
  h+=line('M-22 -302 Q0 -310 22 -302',K.hairL,3,' opacity=".9"');
  const ey=-246+ty,cheekO=blush?.75:.35;
  h+=ell(-36+tx,-222+ty,13,8,blush?'#e8474f':K.cheek,` opacity="${cheekO}"`)+ell(36+tx,-222+ty,13,8,blush?'#e8474f':K.cheek,` opacity="${cheekO}"`);
  const eye=(cx,closed)=>closed?line(`M${cx-8} ${ey} Q${cx} ${ey-7} ${cx+8} ${ey}`,K.ink,4):ell(cx,ey,7.4*(mood==='o'?1.2:1),9.4*(mood==='o'?1.2:1),K.ink)+circ(cx+2.6,ey-3.4,2.6,'#fff');
  h+=eye(-24+tx,mood==='big')+eye(24+tx,mood==='wink'||mood==='big');
  const bw=mood==='sorry'?[[-34,-266],[-14,-262],[14,-262],[34,-266]]:[[-34,-264],[-14,-266],[14,-266],[34,-264]];
  h+=line(`M${-34+tx} ${(mood==='sorry'?-262:-266)+ty} L${-14+tx} ${(mood==='sorry'?-268:-268)+ty} M${14+tx} ${-268+ty} L${34+tx} ${(mood==='sorry'?-262:-266)+ty}`,K.hair,5);
  h+=ell(tx,-228+ty,11,9,K.skinD);
  const my=-208+ty;
  h+=mood==='o'?ell(tx,my,9,11,'#6b231f'):mood==='big'?path(`M${-20+tx} ${my-4} Q${tx} ${my+22} ${20+tx} ${my-4} Q${tx} ${my+2} ${-20+tx} ${my-4}Z`,'#6b231f'):mood==='sorry'?line(`M${-14+tx} ${my+2} Q${-7+tx} ${my-4} ${tx} ${my+1} Q${7+tx} ${my+6} ${14+tx} ${my}`,K.ink,3.4):line(`M${-16+tx} ${my-2} Q${tx} ${my+10} ${16+tx} ${my-2}`,K.ink,3.6);
  if(mood==='sorry')h+=path('M58 -282 q6 10 0 14 q-6 -4 0 -14Z','#bfe6f8');
  return h};
 const AL=arm(-1,A[0]),AR=arm(1,A[1]);
 g+=head()+AL+AR+hold;
 return `<g ${at(x,y,s,flip,rot)}><g data-w="${w}"${fx?` filter="url(#${fx})"`:''}${cls?` class="${cls}"`:''}>${g}</g></g>`}
/* Si Oyen: an orange tabby cat, side-on, facing right; paws on y=0. jump: stretched in a leap; fat: sitting, round. */
function kucing(o={}){o=sized('kucing',o);const {x=0,y=0,s=1,flip=false,rot=0,mood='happy',jump=false,fat=false,cls='',w='Si Oyen',fx='chr',id=''}=o;
 const c='#f39a3c',d='#d27420',l='#fcd9a8',ink='#1a1310',pk='#f2a7b3';let g='';
 const head=(hx,hy)=>{let h='';
  h+=piece(`M${hx-16} ${hy-14} L${hx-12} ${hy-34} L${hx-2} ${hy-20}Z M${hx+6} ${hy-20} L${hx+16} ${hy-34} L${hx+20} ${hy-12}Z`,c,.18)+path(`M${hx-13} ${hy-18} L${hx-11} ${hy-28} L${hx-6} ${hy-20}Z M${hx+9} ${hy-20} L${hx+15} ${hy-28} L${hx+16} ${hy-17}Z`,pk);
  h+=piece(`M${hx-22} ${hy} Q${hx-24} ${hy-24} ${hx+2} ${hy-24} Q${hx+28} ${hy-24} ${hx+26} ${hy} Q${hx+24} ${hy+18} ${hx+2} ${hy+18} Q${hx-20} ${hy+18} ${hx-22} ${hy}Z`,c,.18);
  h+=line(`M${hx-6} ${hy-22} L${hx-4} ${hy-14} M${hx+2} ${hy-23} L${hx+2} ${hy-15} M${hx+10} ${hy-22} L${hx+8} ${hy-14}`,d,2.4);
  h+=ell(hx+6,hy+8,10,7,l);
  for(const ex of [hx-6,hx+14])h+=mood==='happy'||mood==='full'?line(`M${ex-4} ${hy-2} Q${ex} ${hy-6} ${ex+4} ${hy-2}`,ink,2.2):ell(ex,hy-2,3.4,4.4,'#4f8a3a')+ell(ex,hy-2,1.4,3.8,ink);
  h+=path(`M${hx+3} ${hy+5} L${hx+9} ${hy+5} L${hx+6} ${hy+8}Z`,'#e0707f')+line(`M${hx+6} ${hy+8} Q${hx+2} ${hy+13} ${hx-1} ${hy+11} M${hx+6} ${hy+8} Q${hx+10} ${hy+13} ${hx+13} ${hy+11}`,ink,1.4);
  h+=line(`M${hx+16} ${hy+6} L${hx+32} ${hy+2} M${hx+16} ${hy+9} L${hx+32} ${hy+10} M${hx-4} ${hy+6} L${hx-20} ${hy+2}`,'#6a3a14',1,' opacity=".7"');
  return h};
 if(fat){
  g+=line('M-30 -8 Q-52 -10 -48 -34',d,7);
  g+=piece('M-34 0 Q-44 -50 -4 -56 Q32 -56 34 -20 Q36 0 18 0Z',split(c,d,.7,1),.22)+ell(6,-18,18,16,l,' opacity=".9"');
  g+=line('M-24 -44 Q-16 -40 -10 -46 M-30 -30 Q-22 -26 -16 -32',d,3);
  g+=ell(14,-2,9,5,c)+ell(-14,-2,9,5,d);
  g+=head(14,-66);
 }else if(jump){
  g+=line('M-34 -60 Q-60 -64 -70 -40',d,7);
  g+=line('M-26 -52 L-54 -24 M-18 -50 L-44 -18',d,8)+line('M20 -70 L44 -92 M26 -66 L52 -82',c,8);
  g+=piece('M-36 -48 Q-40 -70 -6 -76 Q24 -82 30 -64 Q30 -48 0 -44 Q-26 -40 -36 -48Z',split(c,d,.72,1,true),.22);
  g+=line('M-18 -70 L-14 -60 M-6 -74 L-4 -64 M6 -76 L6 -66',d,2.6);
  g+=head(40,-90);
 }else{
  g+=line('M-34 -30 Q-56 -36 -54 -60 Q-52 -70 -44 -66',d,7);
  g+=line('M-24 -28 L-26 -2 M18 -28 L18 -2',d,8)+ell(-26,-2,6,3.4,d)+ell(18,-2,6,3.4,d);
  g+=piece('M-38 -30 Q-42 -56 -6 -58 Q28 -62 34 -40 Q36 -22 10 -20 Q-26 -18 -38 -30Z',split(c,d,.72,1,true),.22);
  g+=line('M-20 -54 L-16 -44 M-8 -56 L-6 -46 M4 -58 L4 -48',d,2.6);
  g+=line('M-14 -24 L-12 -2 M28 -26 L30 -2',c,8)+ell(-12,-2,6,3.4,l)+ell(30,-2,6,3.4,l);
  g+=head(34,-62);
 }
 return `<g ${at(x,y,s,flip,rot)}><g ${id?`id="${id}" `:''}data-w="${w}"${fx?` filter="url(#${fx})"`:''}${cls?` class="${cls}"`:''}>${g}</g></g>`}
