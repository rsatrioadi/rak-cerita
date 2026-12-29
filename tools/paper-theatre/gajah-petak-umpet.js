/* ---------- Gajah Main Petak Umpet: pictures ----------
   A sunny meadow in the paper-theatre style: sky, sun and paper clouds; two layers of green hills with trees;
   a lamp post, a big sunflower, a pond, a mouse hole, a rock and a leaf. Cast in chars.js: gajah(), katak()
   as Kodok, tikus(), semut(). Gajah is found again and again (#g4 … #g10); on page 15 the ant on his trunk
   is #ant15. Evening pages (17, 18) use the dusk sky. */
const S=[];
const L1=c=>`<g filter="url(#lay1)">${c}</g>`,L2=c=>`<g filter="url(#lay2)">${c}</g>`;
reg('gGjSky','<linearGradient id="gGjSky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#78c1ee"/><stop offset=".7" stop-color="#cbeefb"/><stop offset="1" stop-color="#eef9fd"/></linearGradient>');
reg('gGjDusk','<linearGradient id="gGjDusk" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#e8835f"/><stop offset=".6" stop-color="#ffc28c"/><stop offset="1" stop-color="#ffe6c2"/></linearGradient>');
reg('gGjSun','<radialGradient id="gGjSun"><stop offset="0" stop-color="#fff3b0" stop-opacity=".9"/><stop offset="1" stop-color="#fff3b0" stop-opacity="0"/></radialGradient>');
reg('gGjWater','<linearGradient id="gGjWater" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#5fb4e0"/><stop offset="1" stop-color="#2f86bd"/></linearGradient>');
const word=(t,x,y,c,sz=34,cls='pulse',d=0)=>`<g transform="translate(${x} ${y})"><g class="${cls}" style="animation-delay:${d}s"><text text-anchor="middle" font-family="Andika,sans-serif" font-weight="700" font-size="${sz}" fill="${c}" stroke="#fff" stroke-width="6" paint-order="stroke">${t}</text></g></g>`;
const nums=(arr,y=90)=>arr.map(([t,x],i)=>word(t,x,y+(i%2)*26,'#e63946',44,'bob',i*.3)).join('');
const kodok=o=>katak(Object.assign({w:'Kodok',s:2.1},o));
const tik=o=>tikus(Object.assign({w:'Tikus'},o,{s:(o.s||1)*1.45}));
const gj=o=>gajah(Object.assign({w:'Gajah'},o));
const ant=(x,y,s=1.6,o={})=>semut(Object.assign({x,y,s,w:'Semut',fx:'chr'},o));

/* ---------- the meadow ---------- */
const cloud=(x,y,s=1)=>`<g transform="translate(${x} ${y}) scale(${s})"><g>${path('M-52 14 Q-62 -6 -38 -12 Q-32 -36 -6 -32 Q8 -50 32 -36 Q56 -38 56 -14 Q74 -6 62 14Z','#ffffff')}${path('M-52 14 Q-10 8 62 14 Q60 18 -50 18Z','#dbeef8')}</g></g>`;
const sunD=(x,y,r=32)=>`<g pointer-events="none">${circ(x,y,r*3,'url(#gGjSun)')}</g><g transform="translate(${x} ${y})"><g data-w="matahari">${[0,30,60,90,120,150,180,210,240,270,300,330].map(a=>line(`M0 ${-r-8} V${-r-18}`,'#ffd23f',5,` transform="rotate(${a})"`)).join('')}${circ(0,0,r,'#ffd23f')}${circ(-6,-6,r*.55,'#ffe680',' opacity=".7"')}</g></g>`;
const tree=(x,y,s=1,seed=3)=>`<g transform="translate(${x} ${y}) scale(${s})"><g data-w="pohon">${piece('M-9 0 Q-11 -44 -5 -74 L5 -74 Q11 -44 9 0Z','#7a5535',.25)}${canopy(0,-100,62,50,seed,{fill:'#4f9a46',holes:10,leaf:7,sh:.22})}</g></g>`;
const flower=(x,y,c,s=1)=>`<g transform="translate(${x} ${y}) scale(${s})">${line('M0 0 V-16','#3f8a33',2.4)}${[0,72,144,216,288].map(a=>ell(0,-23,3.4,5.4,c,` transform="rotate(${a} 0 -18)"`)).join('')}${circ(0,-18,3,'#ffd23f')}</g>`;
const meadow=(o={})=>{const {dusk=false,trees=[[46,352,1,5],[758,354,.95,9]],sun=[680,82]}=o;
 let s=`<rect width="800" height="500" fill="url(#${dusk?'gGjDusk':'gGjSky'})"/>`;
 s+=dusk?`<g pointer-events="none">${circ(150,250,150,'url(#gGjSun)')}</g>`+circ(150,250,42,'#fff0a0'):sunD(sun[0],sun[1]);
 s+=L1(cloud(180,78,1)+cloud(470,56,.75)+cloud(330,130,.45));
 s+=L1(path(hillPath([[-40,296],[160,258],[340,284],[540,252],[700,278],[840,264]]),dusk?'#a9b86a':'#a8d98a'));
 s+=L2(path(hillPath([[-40,330],[200,304],[420,320],[640,298],[840,316]]),dusk?'#8fa55c':'#8cc96f'));
 if(trees.length)s+=L2(trees.map(t=>tree(...t)).join(''));
 s+=path('M0 356 Q400 344 800 356 V500 H0Z',dusk?'#7d9a4e':'#79bd5c')+path('M0 418 Q400 408 800 420 V500 H0Z',dusk?'#728f46':'#6fb352',' opacity=".8"');
 const R=rng(23);for(let i=0;i<40;i++){const x=R()*800,y=368+R()*124;s+=line(`M${f1(x)} ${f1(y)} l-3 -9 M${f1(x+4)} ${f1(y)} l2 -10`,dusk?'#5f7a3a':'#5fa046',2,' opacity=".6"')}
 s+=[[60,372,'#ff8fb8'],[236,384,'#ffd23f'],[520,374,'#ffffff'],[690,388,'#ff8fb8'],[770,370,'#ffd23f']].map(([x,y,c])=>flower(x,y,c)).join('');
 return s};
/* props */
const tiang=(x,y,s=1)=>`<g transform="translate(${x} ${y}) scale(${s})"><g data-w="tiang">${piece('M-5 -322 H5 V0 H-5Z','#3d5a4c',.25)}${path('M-12 0 H12 V-10 Q12 -16 6 -16 H-6 Q-12 -16 -12 -10Z','#2f4a3e')}${line('M0 -322 Q0 -342 22 -342','#3d5a4c',6)}${piece('M12 -344 H34 L38 -330 H8Z','#2f4a3e',.25)}${path('M12 -330 H34 L30 -322 H16Z','#fff3b0')}</g></g>`;
const bunga=(x,y,s=1)=>{let p='';for(let a=0;a<360;a+=24)p+=ell(0,-50,13,26,a%48?'#ffb92e':'#ffc83d',` transform="rotate(${a})"`);
 return `<g transform="translate(${x} ${y}) scale(${s})"><g data-w="bunga matahari">${piece('M-5 300 Q-8 120 -4 20 H6 Q4 120 6 300Z','#3f8a33',.2)}${piece('M2 180 Q40 140 84 154 Q50 190 2 196Z','#4f9a3e',.2)}${piece('M0 120 Q-40 84 -84 98 Q-50 132 0 136Z','#4f9a3e',.2)}<g filter="url(#lay1)">${p}</g>${circ(0,0,36,'#7a4a22')}${circ(0,0,28,'#5c3517')}${[...Array(14)].map((_,i)=>circ(Math.cos(i*2.4)*Math.sqrt(i)*6.4,Math.sin(i*2.4)*Math.sqrt(i)*6.4,2,'#8f5a2c')).join('')}</g></g>`};
const ember=(x,y,s=1)=>`<g transform="translate(${x} ${y}) scale(${s})"><g data-w="ember">${piece('M-58 -66 H58 L46 0 H-46Z','#3a7bd5',.25)}${path('M-60 -72 H60 V-62 H-60Z','#2d5fa8')}${line('M-46 -40 H46','#2d5fa8',3,' opacity=".5"')}${line('M-56 -70 Q-74 -30 -40 -20 M56 -70 Q74 -30 40 -20','#2d5fa8',3)}</g></g>`;
const kolam=(x,y,rx=200,ry=40,dusk=false)=>`<g transform="translate(${x} ${y})"><g data-w="kolam">${path(`M${-rx-14} 0 Q${-rx-10} ${-ry-10} 0 ${-ry-12} Q${rx+10} ${-ry-10} ${rx+14} 0 Q${rx+10} ${ry+10} 0 ${ry+12} Q${-rx-10} ${ry+10} ${-rx-14} 0Z`,'#a08a60')}${ell(0,0,rx,ry,'url(#gGjWater)')}${ell(-rx*.3,-ry*.4,rx*.35,ry*.18,'#fff',' opacity=".3"')}${[[-rx-6,-8,9],[-rx+30,ry+4,8],[rx-20,-ry-2,7],[rx+4,10,10]].map(([a,b,r])=>ell(a,b,r,r*.7,'#b9ad96')).join('')}</g></g>`;
const batu=(x,y,s=1)=>`<g transform="translate(${x} ${y}) scale(${s})"><g data-w="batu">${piece('M-52 0 Q-58 -40 -22 -54 Q20 -66 46 -36 Q60 -14 52 0Z','#9a958c',.25)}${path('M-22 -54 Q20 -66 46 -36 Q20 -46 -8 -44 Q-30 -44 -46 -26 Q-46 -46 -22 -54Z','#b8b2a6')}</g></g>`;
const daun=(x,y,s=1,r=0)=>`<g transform="translate(${x} ${y}) rotate(${r}) scale(${s})"><g data-w="daun">${line('M0 0 Q-4 -30 -10 -50','#3f8a33',4)}${piece('M-10 -50 Q-70 -60 -84 -112 Q-30 -120 -10 -50Z','#5bab48',.22)}${path('M-10 -50 Q-50 -76 -76 -108 Q-30 -116 -10 -50Z','#4b9a3c',' opacity=".55"')}${line('M-12 -54 Q-44 -78 -72 -106','#3a7a2c',1.6)}</g></g>`;
/* the ant on a leaf: the leaf's tip is at (-84,-112) in its own frame */
const lubang=(x,y)=>`<g transform="translate(${x} ${y})"><g data-w="lubang">${piece('M-78 0 Q-70 -66 0 -70 Q70 -66 78 0Z','#9c7a52',.25)}${path('M-30 0 Q-30 -40 0 -42 Q30 -40 30 0Z','#3a2a1e')}${line('M-60 -14 q8 -4 16 0 M40 -26 q8 -4 16 0','#7d5f3e',2.4)}</g></g>`;
const bubbles=(x,y)=>`<g class="rise">${circ(x,y,7,'none',' stroke="#fff" stroke-width="2.5"')}${circ(x+14,y-24,5,'none',' stroke="#fff" stroke-width="2.5"')}${circ(x-6,y-44,4,'none',' stroke="#fff" stroke-width="2"')}</g>`;
const leaves=(x,y)=>`<g class="rise">${['M0 0 q8 -8 16 0 q-8 8 -16 0Z','M30 26 q7 -7 14 0 q-7 7 -14 0Z','M-24 34 q7 -7 14 0 q-7 7 -14 0Z'].map(d=>path(d,'#66b85f')).map((p,i)=>`<g transform="translate(${x} ${y})">${p}</g>`).join('')}</g>`;
/* the trunk alone, rising out of the pond (page 9) */
const snorkel=(x,y)=>{const C=spline([[0,10],[4,-40],[14,-104],[30,-150],[50,-160],[62,-150]],8),n=C.length;let s='';
 s+=path(tube(C,t=>lerp(16,8,t),false,true).d,GJ.c);
 for(let k=6;k<n-4;k+=5){const a=C[k-1],b=C[k+1],tx=b[0]-a[0],ty=b[1]-a[1],m=Math.hypot(tx,ty)||1,r=lerp(16,8,k/(n-1))*.7;s+=line(`M${pt(C[k][0]-ty/m*r,C[k][1]+tx/m*r)} L${pt(C[k][0]+ty/m*r,C[k][1]-tx/m*r)}`,GJ.d,1.8,' opacity=".8"')}
 const E=C[n-1];s+=ell(E[0]+1,E[1]+3,2.8,4.4,'#4f566a',` transform="rotate(-30 ${f1(E[0]+1)} ${f1(E[1]+3)})"`);
 return `<g transform="translate(${x} ${y})"><g id="g9" data-w="belalai" filter="url(#chr)">${s}</g></g>`};

/* 0. Cover: Gajah "hides" behind a thin lamp post. Kodok covers his eyes, Tikus giggles, an ant rides the trunk. */
S[0]=()=>meadow()+gj({x:400,y:462,s:1.05,mood:'grin',ant:true})+tiang(470,470)+kodok({x:132,y:462,arms:'eyes'})+tik({x:700,y:464,flip:true,mood:'laugh',arms:'hide'})+grain(.6);

/* 1. Ayo main petak umpet! Everyone cheers. */
S[1]=()=>meadow()+gj({x:420,y:452,s:1,mood:'laugh',trunk:'up'})+kodok({x:150,y:456,arms:'up',mood:'laugh'})+tik({x:262,y:458,arms:'up',mood:'laugh'})
 +daun(680,462,.9,12)+ant(608,355,1.8,{wave:true})+grain(.6);

/* 2. Kodok counts (tap: Satu, dua, tiga). Gajah and Tikus tiptoe away. */
S[2]=()=>meadow({trees:[[200,382,1.6,5],[758,354,.95,9]]})+kodok({x:250,y:458,arms:'eyes'})+nums([['Satu',440],['dua',550],['tiga…',660]],150)
 +gj({x:540,y:474,s:.8,mood:'grin',legs:'tiptoe',cls:'bob'})+tik({x:740,y:474,s:.8,mood:'happy',cls:'bob'})+grain(.6);

/* 3. Tikus into the hole, Semut onto a leaf, Gajah looks for a place. */
S[3]=()=>meadow()+lubang(130,444)+tik({x:128,y:440,s:.8,mood:'happy',arms:'hide'})+daun(330,458,1.1,8)+ant(250,327,1.7,{rot:-24})
 +gj({x:540,y:462,s:1,mood:'o'})+word('?',720,200,'#5b4bc4',60,'bob')+word('?',760,250,'#5b4bc4',40,'bob',.4)+grain(.6);

/* 4. …balik tiang! Ketahuan! (tap #g4) */
S[4]=()=>meadow()+gj({x:390,y:466,s:1.15,mood:'grin',id:'g4'})+tiang(452,472)+kodok({x:118,y:462,arms:'point',mood:'laugh'})+grain(.6);

/* 5. Main lagi! Kodok counts again; Gajah tiptoes off smiling. */
S[5]=()=>meadow({trees:[[200,382,1.6,5],[758,354,.95,9]]})+kodok({x:250,y:458,arms:'eyes'})+nums([['Satu',440],['dua',550],['tiga…',660]],150)
 +gj({x:590,y:474,s:.85,mood:'grin',legs:'tiptoe',cls:'bob'})+grain(.6);

/* 6. Behind a sunflower; his ears show (tap #g6). */
S[6]=()=>meadow()+`<g id="g6">${gj({x:370,y:466,s:1.1,mood:'happy'})}${bunga(488,292,.82)}</g>`+kodok({x:110,y:462,arms:'point',mood:'laugh'})+grain(.6);

/* 7. In a bucket that is far too small (tap #g7). */
S[7]=()=>meadow()+`<g id="g7">${gj({x:420,y:452,s:1,mood:'grin'})}${ember(410,470,1.25)}</g>`+kodok({x:110,y:462,arms:'point',mood:'laugh'})+tik({x:702,y:462,flip:true,mood:'laugh'})+grain(.6);

/* 8. A tree that sneezes. Hacii! (tap #g8) */
S[8]=()=>meadow({trees:[[160,382,1.4,5],[700,380,1.5,9]]})+gj({x:400,y:468,s:1,mood:'sneeze',trunk:'sneeze',branch:true,id:'g8'})
 +word('Hacii!',640,196,'#e63946',48,'pulse')+leaves(590,250)+grain(.6);

/* 9. Under the pond; only the trunk sticks up (tap #g9). */
S[9]=()=>meadow()+kolam(430,446,250,46)+snorkel(410,444)+`<g pointer-events="none">${ell(420,448,46,9,'#2f86bd')}${line('M376 448 q44 -10 88 0','#bfe6f8',2.4,' opacity=".8"')}</g>`
 +bubbles(470,404)+kodok({x:110,y:470,arms:'point',mood:'laugh'})+grain(.6);

/* 10. A hat, dark glasses and a moustache. Still found! (tap #g10) */
S[10]=()=>meadow({trees:[[46,352,1,5],[700,362,1.1,9]]})+kodok({x:150,y:462,mood:'o'})+gj({x:430,y:464,s:1.1,mood:'happy',hat:true,stache:true,glasses:true,id:'g10'})+grain(.6);

/* 11. Hiding is hard! Now Gajah is "it". Everyone laughs. */
S[11]=()=>meadow()+gj({x:400,y:462,s:1.05,mood:'laugh',trunk:'up'})+kodok({x:130,y:462,arms:'up',mood:'laugh'})+tik({x:690,y:462,flip:true,arms:'up',mood:'laugh'})+ant(262,456,1.9,{wave:true})+grain(.6);

/* 12. Gajah counts with his face to a tree (tap: Satu… Sepuluh!). The ant is already on his trunk. */
const countG=()=>meadow({trees:[[46,352,1,5]]})+gj({x:420,y:474,s:1,mood:'shut',trunk:'curl',ant:true})+L2(tree(588,390,1.75,7))
 +nums([['Satu',80],['dua',190],['tiga…',300]],170)+word('sepuluh!',200,256,'#e63946',52,'pulse',.6)+grain(.6);
S[12]=countG;

/* 13. Tikus found! Kodok found! Where is Semut? */
S[13]=()=>meadow()+lubang(120,444)+tik({x:118,y:440,s:.8,arms:'up',mood:'laugh'})+kolam(660,452,110,26)+kodok({x:660,y:454,arms:'up',mood:'laugh'})
 +gj({x:350,y:470,s:.95,mood:'happy',trunk:'curl',ant:true})+grain(.6);

/* 14. Not behind the rock, not under the leaf. */
S[14]=()=>meadow()+batu(112,458,1.2)+daun(700,462,1.1,14)+gj({x:370,y:470,s:1.05,mood:'o',trunk:'up',ant:true})+word('?',600,210,'#5b4bc4',56,'bob')+grain(.6);

/* 15. Where is Semut? Help Gajah look: the ant on the trunk tip is #ant15. */
S[15]=()=>meadow({trees:[[758,354,.95,9]]})+gj({x:300,y:520,s:1.6,mood:'o',trunk:'up',ant:'ant15'})+word('?',110,150,'#5b4bc4',60,'bob')+word('?',176,104,'#5b4bc4',40,'bob',.4)+grain(.6);

/* 16. On his own trunk, all along! Gajah goes cross-eyed. */
S[16]=()=>meadow({trees:[]})+gj({x:-50,y:820,s:3,mood:'cross',trunk:'up',ant:true})+word('Hihi!',660,300,'#e63946',44,'bob')+grain(.6);

/* 17. Evening: everyone laughs. */
S[17]=()=>meadow({dusk:true})+tiang(660,456)+gj({x:420,y:462,s:1,mood:'laugh',trunk:'up',ant:true})+kodok({x:110,y:462,arms:'up',mood:'laugh'})+tik({x:220,y:464,arms:'up',mood:'laugh'})+grain(.6);

/* 18. Tamat: Gajah behind the thin post again. */
S[18]=()=>meadow({dusk:true})+gj({x:400,y:458,s:1,mood:'grin',ant:true})+tiang(470,464)+grain(.6);
