/* ---------- Biru Langit: pictures ----------
   A Grade 1 classroom on a Monday morning, in the paper-theatre style: back wall, chalkboard, window,
   bookshelf and clock are scenery; the table is the stage front; Nara and Sari (murid() in chars.js)
   are puppets that sit behind it or stand in front of the shelf. Sky blue is the crayon's colour. */
const S=[];
const SKY='#5fb8f0',SKYD='#3a9be8';
const nara=o=>murid(Object.assign({who:'nara'},o)),sari=o=>murid(Object.assign({who:'sari'},o));
reg('gWall','<linearGradient id="gWall" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f6e7c9"/><stop offset="1" stop-color="#ecd5ab"/></linearGradient>');
reg('gSun','<radialGradient id="gSun"><stop offset="0" stop-color="#fff6d6" stop-opacity=".75"/><stop offset="1" stop-color="#fff6d6" stop-opacity="0"/></radialGradient>');
reg('gWood','<linearGradient id="gWood" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#d9a066"/><stop offset="1" stop-color="#c98d52"/></linearGradient>');

/* ---------- props ---------- */
/* one crayon: body, paper wrapper with two stripes, a cone tip (or a jagged break) */
const crayon=(x,y,r=0,l=30,c=SKY,end='tip',sc=1)=>{const cd=c===SKY?SKYD:c;
 let g=`<rect x="-4.6" y="${-l}" width="9.2" height="${l}" rx="2" fill="${c}"/>`;
 g+=`<rect x="-4.6" y="${-l*.72}" width="9.2" height="${l*.44}" fill="#fff" opacity=".6"/>`+line(`M-4.6 ${f1(-l*.68)} H4.6 M-4.6 ${f1(-l*.32)} H4.6`,cd,1.2);
 g+=`<rect x="1.6" y="${-l}" width="3" height="${l}" fill="${cd}" opacity=".45"/>`;
 g+=end==='tip'?path(`M-4.6 ${-l} L-1.4 ${-l-8} Q0 ${-l-10} 1.4 ${-l-8} L4.6 ${-l}Z`,c)+path(`M1.4 ${-l-8} L4.6 ${-l} L2 ${-l}Z`,cd,' opacity=".5"')
  :end==='break'?path(`M-4.6 ${-l} L-2.4 ${-l-3} L-.4 ${-l} L1.8 ${-l-3.4} L4.6 ${-l}Z`,c):'';
 return `<g transform="translate(${f1(x)} ${f1(y)}) rotate(${f1(r)}) scale(${sc})">${g}</g>`};
const half=(x,y,r,top)=>crayon(x,y,r,15,SKY,top?'tip':'break');
const COLS=['#e63946','#f3722c','#f9c74f','#90be6d','#43aa8b',SKY,'#277da1','#7b5ea7','#f78fb3','#8d5a3b','#2b2b33','#ffffff'];
/* the crayon box: open lid behind, 12 crayons in a row, the front panel with its label.
   kind: 'full' | 'gap' (sky blue missing) ; the sky blue stands a little taller */
const box=(x,y,s=1,kind='full',sparkle=false)=>{let g='';
 g+=piece('M-62 -40 L62 -40 L58 -78 L-58 -78Z','#f4c430',.2);
 g+=path('M-58 -78 L58 -78 L57 -72 L-57 -72Z','#e0a91c');
 COLS.forEach((c,i)=>{if(kind==='gap'&&c===SKY)return;if(kind==='halves'&&c===SKY){const bx=-50.6+i*9.2;g+=crayon(bx-1.4,-30,-4,13,c,'tip',.8)+crayon(bx+2.4,-30,6,12,c,'break',.8);return}const bx=-50.6+i*9.2;g+=crayon(bx,-30,0,c===SKY?30:24,c,'tip',.92)});
 g+=piece('M-64 -38 L64 -38 L60 0 L-60 0Z','#ffd166',.22);
 g+=path('M-64 -38 L64 -38 L63.5 -33 L-63.5 -33Z','#e0a91c');
 g+=`<text x="0" y="-13" text-anchor="middle" font-family="Andika,sans-serif" font-weight="700" font-size="12" fill="#c0392b">KRAYON 12 WARNA</text>`;
 g+=line('M-40 -7 H40','#f4c430',2);
 if(sparkle)g+=`<g pointer-events="none">${star(3,-80,.9,0)}${star(-14,-70,.6,.7)}${star(16,-70,.55,1.3)}</g>`;
 return `<g ${at(x,y,s)}><g data-w="krayon">${g}</g></g>`};
const star=(x,y,s=1,d=0)=>`<g transform="translate(${x} ${y}) scale(${s})"><g class="tw" style="animation-delay:${d}s">${path('M0 -10 L2.6 -2.6 L10 0 L2.6 2.6 L0 10 L-2.6 2.6 L-10 0 L-2.6 -2.6Z','#fff6b0')}</g></g>`;
const word=(t,x,y,c,sz=34,cls='bob',d=0)=>`<g transform="translate(${x} ${y})"><g class="${cls}" style="animation-delay:${d}s"><text text-anchor="middle" font-family="Andika,sans-serif" font-weight="700" font-size="${sz}" fill="${c}" stroke="#ffffff" stroke-width="6" paint-order="stroke">${t}</text></g></g>`;
/* paper on the table, in perspective; inner is drawn in the paper's own flat coordinates (w x h) */
const paper=(x,y,w,h,inner='',id='')=>`<g transform="translate(${x} ${y})"><g data-w="kertas">${piece(`M0 0 L${w} 0 L${w+8} ${h} L-8 ${h}Z`,'#fffdf6',.18)}<g transform="matrix(1 0 -.16 1 0 0)"${id?` id="${id}"`:''}>${inner}</g></g></g>`;
const waves=(n,w=150,cls='')=>[...Array(n)].map((_,i)=>`<path${cls?` class="${cls}${i+1}" opacity="0"`:''} d="M10 ${12+i*13} q12 -8 24 0 t24 0 t24 0 t24 0 t24 0" fill="none" stroke="${i%2?SKYD:SKY}" stroke-width="4.5" stroke-linecap="round"/>`).join('');
const heart=(x,y,s=1,cls='bob')=>`<g transform="translate(${x} ${y}) scale(${s})"><g class="${cls}">${path('M0 7 C-15 -4 -11 -17 0 -9 C11 -17 15 -4 0 7Z','#e63946')}${line('M0 7 C-15 -4 -11 -17 0 -9 C11 -17 15 -4 0 7Z','#fff',1.6)}</g></g>`;

/* ---------- the classroom ---------- */
const clock=(x,y,r=24,live=false)=>`<g transform="translate(${x} ${y})"><g data-w="jam">${piece(`M${-r} 0 a${r} ${r} 0 1 0 ${2*r} 0 a${r} ${r} 0 1 0 ${-2*r} 0Z`,'#fffdf6',.2)}${line(`M${-r} 0 a${r} ${r} 0 1 0 ${2*r} 0 a${r} ${r} 0 1 0 ${-2*r} 0Z`,'#7a5a3e',4)}${[0,90,180,270].map(a=>line(`M0 ${-r+5} V${-r+9}`,'#7a5a3e',2,` transform="rotate(${a})"`)).join('')}${line(`M0 0 L${r*.42} ${-r*.3}`,'#2b2220',3.4)}</g><g${live?' class="spin"':''}>${line(`M0 0 V${-r*.74}`,'#e63946',2.6)}</g>${circ(0,0,2.8,'#2b2220')}</g>`;
const board=(day='Senin')=>{let g=piece('M44 46 L346 46 L346 196 L44 196Z','#8a5a36',.25)+path('M54 56 L336 56 L336 186 L54 186Z','#2f5e4a')+path('M54 56 L336 56 L336 70 L54 70Z','#3a6f58',' opacity=".6"');
 g+=`<text x="74" y="94" font-family="Patrick Hand,Andika,sans-serif" font-size="28" fill="#f1f1e6">${day}</text>`;
 g+=line('M74 112 H200 M74 130 H170','#e8e8dc',2.4,' opacity=".75"');
 g+=`<g transform="translate(276 120)" opacity=".8">${line('M-18 0 a18 18 0 1 0 36 0 a18 18 0 1 0 -36 0','#f6e8a4',2.4)}${[0,45,90,135,180,225,270,315].map(a=>line('M0 -24 V-30','#f6e8a4',2.4,` transform="rotate(${a})"`)).join('')}</g>`;
 g+=path('M44 196 L346 196 L350 204 L40 204Z','#6f4528')+`<rect x="110" y="196" width="18" height="5" rx="2" fill="#fff"/><rect x="138" y="197" width="12" height="4" rx="2" fill="#f9c74f"/>`;
 return `<g data-w="papan tulis">${g}</g>`};
const windowW=(x=410,y=44)=>{let g=piece(`M${x} ${y} h170 v150 h-170Z`,'#b8875a',.22);
 g+=path(`M${x+10} ${y+10} h150 v130 h-150Z`,'#a9dcf7')+path(`M${x+10} ${y+100} q40 -26 80 -6 t70 -4 v50 h-150Z`,'#7fbf63')+path(`M${x+10} ${y+118} q50 -16 150 -6 v28 h-150Z`,'#6aa951');
 g+=`<g transform="translate(${x+120} ${y+40})">${path('M-22 6 a14 14 0 0 1 14 -14 a16 16 0 0 1 28 6 a11 11 0 0 1 2 22 h-40 a10 10 0 0 1 -4 -14Z','#ffffff')}</g>`;
 g+=path(`M${x+83} ${y+10} h4 v130 h-4Z M${x+10} ${y+73} h150 v4 h-150Z`,'#b8875a');
 g+=path(`M${x-6} ${y+150} h182 l-4 8 h-174Z`,'#9a6c44');
 return `<g data-w="jendela">${g}</g>`};
const shelf=(x=640,y=130)=>{let g=piece(`M${x} ${y} h130 v206 h-130Z`,'#9a6238',.25)+path(`M${x+8} ${y+8} h114 v190 h-114Z`,'#6e4224');
 const R=rng(7),cols=['#e63946','#f3722c','#f9c74f','#43aa8b','#277da1','#7b5ea7','#f78fb3','#90be6d'];
 for(let r=0;r<3;r++){const by=y+8+(r+1)*63;let bx=x+12;
  while(bx<x+112){const bw=8+R()*8,bh=36+R()*18,c=cols[Math.floor(R()*cols.length)];
   if(R()<.12&&bx<x+96){g+=`<rect x="${f1(bx)}" y="${f1(by-14)}" width="${f1(bh)}" height="12" rx="1.5" fill="${c}"/>`;bx+=bh+2;continue}
   g+=`<rect x="${f1(bx)}" y="${f1(by-bh)}" width="${f1(bw)}" height="${f1(bh)}" rx="1.5" fill="${c}"/>`+`<rect x="${f1(bx)}" y="${f1(by-bh+6)}" width="${f1(bw)}" height="3" fill="#fff" opacity=".35"/>`;bx+=bw+1.5}
  g+=path(`M${x+8} ${by} h114 v5 h-114Z`,'#9a6238')}
 return `<g data-w="rak buku">${g}</g>`};
/* the room: wall, skirting, floor, light from the window; opts: day, shelf, clock, board */
const room=(o={})=>{const {day='Senin',noShelf=false,clockAt=null,live=false,noBoard=false}=o;
 let s=`<rect width="800" height="500" fill="url(#gWall)"/>`;
 s+=path('M0 300 H800 V336 H0Z','#e2c08e')+path('M0 300 H800 V305 H0Z','#cfa874');
 s+=path('M0 336 H800 V500 H0Z','#d9c4a0');
 for(let i=0;i<9;i++)s+=line(`M${-200+i*130} 500 L${150+i*80} 336`,'#c8b18a',1.4,' opacity=".7"');
 s+=line('M0 372 H800 M0 420 H800','#c8b18a',1.4,' opacity=".6"');
 s+=`<g pointer-events="none">${ell(495,260,260,130,'url(#gSun)')}</g>`;
 s+=L1((noBoard?'':board(day))+windowW()+(noShelf?'':shelf())+(clockAt?'':clock(612,70)));
 if(clockAt)s+=L1(clock(clockAt[0],clockAt[1],24,live));
 return s};
const L1=c=>`<g filter="url(#lay1)">${c}</g>`;
/* the table: the stage front. Top at y=372, front panel to the bottom. */
const table=(x0=70,x1=730)=>`<g data-w="meja">${piece(`M${x0+50} 372 L${x1-50} 372 L${x1} 432 L${x0} 432Z`,'url(#gWood)',.25)}${path(`M${x0} 432 L${x1} 432 L${x1} 500 L${x0} 500Z`,'#a8703f')}${path(`M${x0} 432 L${x1} 432 L${x1} 438 L${x0} 438Z`,'#8f5c31')}${line(`M${x0+90} 392 L${x1-90} 392`,'#e6b47c',1.6,' opacity=".6"')}</g>`;
/* seated pupils: their legs are under the table */
const atTable=(who,x,o={})=>murid(Object.assign({who,x,y:440,s:1.75,legs:'sit'},o));

/* small helpers for hands and pictures on paper */
const handAt=(x,y,ang,who,side=1)=>{const K=MURID[who];return mitten(x,y,ang,side,K.skin,K.skinD)};
/* a forearm reaching over the table from a seated pupil to a point on it (drawn after the table) */
const reachArm=(who,from,to,side=1,hold='')=>{const K=MURID[who],girl=who==='sari';const m=[lerp(from[0],to[0],.5),lerp(from[1],to[1],.5)-6];
 let a=girl?limb([from,m,to],12,10.5,K.shirt,{sh:.15}):limb([from,m,to],10,8.6,K.skin,{sh:.15});
 if(girl)a+=path(capsule(lerp(m[0],to[0],.7),lerp(m[1],to[1],.7),to[0],to[1],11,11),K.shirtD);
 a+=hold+`<g transform="translate(${f1(to[0])} ${f1(to[1])}) scale(1.75)">${mitten(0,0,aimDown(m,to),side,K.skin,K.skinD)}</g>`;
 return `<g data-w="${girl?'Sari':'Nara'}" filter="url(#chr)">${a}</g>`};
const skyArt=(w,h,cls)=>{const c=n=>cls?` class="k${n}" opacity="0"`:'';
 return `<rect${c(1)} x="8" y="5" width="${w-16}" height="${h*.42}" rx="7" fill="${SKY}"/><rect${c(1)} x="8" y="${h*.42+3}" width="${w-16}" height="${h*.42}" rx="7" fill="${SKYD}"/>`+
  `<g${c(2)}>${ell(w*.27,h*.36,w*.09,h*.15,'#fff')}${ell(w*.21,h*.4,w*.06,h*.11,'#fff')}${ell(w*.65,h*.56,w*.07,h*.13,'#fff')}</g>`+
  `<circle${c(3)} cx="${w*.86}" cy="${h*.3}" r="${h*.17}" fill="#ffd23f"/>`+
  `<path${c(4)} d="M${w*.45} ${h*.26} q5 -5 10 0 q5 -5 10 0" fill="none" stroke="#2b2b33" stroke-width="2.4" stroke-linecap="round"/>`};
const seaArt=(w=150)=>waves(3,w);
const SHELF_SARI=o=>sari(Object.assign({x:706,y:404,s:1.12,turn:1,look:[1,-.6],mood:'happy',arms:'reach'},o));

/* 0. Cover: Nara and Sari draw one big sky together with the two short blue crayons. */
S[0]=()=>{let s=room({noShelf:true});
 s+=atTable('nara',290,{arms:'lap',mood:'big',turn:.5,look:[1,1]})+atTable('sari',510,{arms:'lap',mood:'big',turn:-.5,look:[-1,1],flip:true});
 s+=table();
 s+=paper(240,380,320,46,skyArt(320,46));
 s+=reachArm('nara',[318,372],[356,404],1,half(362,404,36,true))+reachArm('sari',[482,372],[444,404],-1,half(438,404,-36,false));
 return s+grain(.7)};

/* 1. Sari opens her new box; Nara looks. Tap the box: "krayon". */
S[1]=()=>{let s=room();
 s+=atTable('nara',270,{mood:'o',turn:.6,look:[1,.8],arms:'lap'})+atTable('sari',520,{mood:'big',arms:'lap',turn:-.3,look:[-1,.8]});
 s+=table()+box(410,414,1.05,'full')+reachArm('sari',[506,372],[484,404],-1);
 return s+grain(.7)};

/* 2. Close-up of the box, twelve colours; the sky blue is a bit taller and sparkles. Sari points at it. */
S[2]=()=>{let s=`<rect width="800" height="500" fill="url(#gWood)"/>`+path('M0 0 H800 V64 H0Z','#f0dcb4')+path('M0 64 H800 V70 H0Z','#c98d52');
 s+=line('M0 150 Q400 140 800 156 M0 300 Q400 290 800 310 M0 440 Q400 430 800 452','#e6b47c',2,' opacity=".5"');
 s+=box(400,420,2.7,'full',true);
 const K=MURID.sari;s+=`<g data-w="Sari" filter="url(#chr)">${limb([[840,120],[640,150],[436,204]],22,16,K.shirt,{sh:.15})}<g transform="translate(440 204) scale(2.6)">${mitten(0,0,62,-1,K.skin,K.skinD)}</g></g>`;
 return s+grain(.7)};

/* 3. Nara draws the sea with the blue crayon; Sari is at the bookshelf. Tap: waves (#sea .sw1-3). */
S[3]=()=>{let s=room();
 s+=SHELF_SARI();
 s+=atTable('nara',290,{arms:'lap',mood:'happy',look:[.6,1.2],turn:.3});
 s+=table(40,600);
 s+=paper(300,382,180,46,waves(3,150,'sw'),'sea');
 s+=reachArm('nara',[316,372],[352,406],1,crayon(358,404,30,30,SKY,'tip'));
 return s+grain(.7)};

/* 4. Close-up of Nara's hand: the crayon snaps in two. "Krek!" */
S[4]=()=>{let s=`<rect width="800" height="500" fill="url(#gWood)"/>`;
 s+=`<g transform="translate(150 120)">${piece('M0 0 L500 0 L520 330 L-20 330Z','#fffdf6',.2)}<g transform="matrix(1 0 -.06 1 0 0)">${[0,1,2].map(i=>line(`M40 ${70+i*70} q30 -22 60 0 t60 0 t60 0 t60 0 t60 0 t60 0 t60 0`,i%2?SKYD:SKY,10)).join('')}</g></g>`;
 const K=MURID.nara;
 s+=`<g data-w="Nara" filter="url(#chr)">${limb([[470,520],[440,400],[410,300]],40,34,K.skin,{sh:.12})}${ell(410,284,54,44,K.skin)}${path('M362 262 q-18 -12 -8 -30 q16 -4 28 14Z',K.skin)}${line('M384 300 q16 6 34 0 M392 314 q14 4 28 -2',K.skinD,2.6,' opacity=".7"')}</g>`;
 s+=`<g class="wob">${crayon(372,246,-44,40,SKY,'break',2.4)}</g>${crayon(446,236,40,40,SKY,'break',2.4).replace('rotate(40)','rotate(220)')}`;
 s+=line('M410 150 l-6 -24 M436 156 l14 -20 M386 160 l-22 -14','#e63946',5);
 s+=word('Krek!',410,110,'#e63946',58,'wob');
 return s+grain(.7)};

/* 5. Nara's face: mouth an O, a swirl at his tummy (#spin). */
S[5]=()=>{let s=room({noShelf:true});
 s+=nara({x:400,y:700,s:2.7,mood:'o',arms:'down',look:[0,0]});
 s+=`<g transform="translate(392 442) scale(1.8)" pointer-events="none"><g class="spin">${line('M0 0 m-2 0 a2 2 0 1 1 4 0 a5 5 0 1 1 -10 0 a8 8 0 1 1 16 0 a11 11 0 1 1 -22 0','#7b5ea7',3.2)}</g></g>`;
 return s+grain(.7)};

/* 6. Nara alone at the table with the broken crayon; Sari's back is turned. The open pencil case glows. */
S[6]=()=>{let s=room();
 s+=SHELF_SARI({mood:'calm'});
 s+=atTable('nara',260,{arms:'hold',mood:'worried',look:[1,.6],turn:.2});
 s+=table(40,600);
 s+=paper(130,384,130,40,seaArt(120));
 s+=half(250,406,80,true)+half(278,410,100,false);
 s+=`<g data-w="kotak pensil"><g class="pulse" pointer-events="none">${ell(420,396,90,50,'url(#gSun)')}</g>${piece('M372 412 L468 412 L462 392 L378 392Z','#3a7bd5',.25)}${path('M378 392 L462 392 L470 372 L386 372Z','#2f62ad')}${path('M384 394 L456 394 L452 404 L388 404Z','#1d3f75')}</g>`;
 return s+grain(.7)};

/* 7. Nara thinks: in the bubble, Sari searches the box, puzzled. */
S[7]=()=>{let s=room();
 s+=atTable('nara',250,{arms:'cross',mood:'think',look:[1,-1.2],turn:.4});
 s+=table(40,600)+paper(120,384,130,40,seaArt(120))+half(300,406,80,true)+half(326,410,100,false);
 let b=path('M440 70 Q450 30 510 36 Q560 6 610 34 Q680 24 690 80 Q740 110 700 160 Q700 214 630 206 Q590 240 530 212 Q470 230 446 186 Q394 166 420 120 Q400 86 440 70Z','#ffffff');
 b+=circ(392,214,12,'#fff')+circ(366,240,8,'#fff')+circ(346,258,5,'#fff');
 b+=sari({x:530,y:202,s:.62,mood:'worried',arms:'reach',turn:.3,fx:'',w:'Sari'})+box(620,178,.62,'gap');
 b+=`<text x="590" y="96" font-family="Andika,sans-serif" font-weight="700" font-size="40" fill="${SKYD}">?</text>`;
 s+=`<g class="bob"><g filter="url(#chr)">${b}</g></g>`;
 return s+grain(.7)};

/* 8. Nara walks toward Sari with both halves; his heart beats. */
S[8]=()=>{let s=room();
 s+=`<g data-w="meja">${piece('M-60 380 L190 380 L220 436 L-80 436Z','url(#gWood)',.25)}${path('M-80 436 L220 436 L220 500 L-80 500Z','#a8703f')}</g>`;
 s+=sari({x:700,y:420,s:1.2,mood:'neutral',turn:-.6,look:[-1,0],arms:'down'});
 s+=nara({x:430,y:480,s:1.5,legs:'walk',arms:'offer',mood:'worried',turn:.6,look:[1,0],chest:heart(-10,-108,1.3),hold:half(-6,-84,-24,true)+half(8,-84,24,false)});
 return s+grain(.7)};

/* 9. Nara holds the two halves out to Sari, head down. */
S[9]=()=>{let s=room();
 s+=nara({x:330,y:480,s:1.55,arms:'offer',mood:'down',look:[0,1.2],turn:.6,tilt:8,hold:half(-6,-84,-24,true)+half(8,-84,24,false)});
 s+=sari({x:530,y:480,s:1.55,mood:'o',turn:-.5,look:[-1,.6]});
 return s+grain(.7)};

/* 10. Sari is sad, arms crossed. Nara stays. */
S[10]=()=>{let s=room();
 s+=nara({x:320,y:480,s:1.55,arms:'hold',mood:'worried',turn:.6,look:[1,0],hold:half(-4,-88,-70,true)+half(6,-84,-110,false)});
 s+=sari({x:530,y:480,s:1.55,arms:'cross',mood:'sad',turn:-.3,look:[-.4,.8],tilt:-4});
 return s+grain(.7)};

/* 11. Both back at the table; Nara waits next to Sari. The clock's hand goes round (#spin). */
S[11]=()=>{let s=room({clockAt:[612,70],live:true});
 s+=atTable('nara',300,{mood:'neutral',arms:'lap',turn:.5,look:[1,0]})+atTable('sari',480,{mood:'sad',arms:'lap',turn:-.2,look:[0,.8]});
 s+=table()+paper(120,384,130,40,seaArt(120))+half(386,412,80,true)+half(410,416,100,false);
 return s+grain(.7)};

/* 12. Sari holds up the two halves: "Aha! Now there are two blue crayons!" */
S[12]=()=>{let s=room();
 s+=atTable('nara',280,{mood:'o',turn:.6,look:[1,-1],arms:'lap'});
 s+=atTable('sari',500,{arms:'both',mood:'big',turn:-.2,look:[0,-1],hold:half(-30,-146,-10,true)+half(30,-146,10,false)});
 s+=table()+paper(120,384,130,40,seaArt(120));
 s+=star(440,190,1,0)+star(560,186,.9,.5)+star(500,150,1.1,1);
 s+=word('Aha!',700,108,SKYD,44,'bob');
 return s+grain(.7)};

/* 13. Sari takes one half, Nara takes one. Tap moves #h13a / #h13b (screen coordinates). */
S[13]=()=>{let s=room();
 s+=atTable('nara',300,{mood:'happy',arms:'lap',turn:.4,look:[1,1]})+atTable('sari',500,{mood:'happy',arms:'lap',turn:-.4,look:[-1,1]});
 s+=table();
 s+=`<g id="h13a" transform="translate(392 410)">${half(0,0,70,true)}</g><g id="h13b" transform="translate(410 414)">${half(0,0,110,false)}</g>`;
 return s+grain(.7)};

/* 14. They draw a sky together. Tap adds to the sky (#sky .k1-.k4). */
S[14]=()=>{let s=room({noShelf:true});
 s+=atTable('nara',250,{arms:'lap',mood:'big',turn:.4,look:[1,1]})+atTable('sari',550,{arms:'lap',mood:'big',turn:-.4,look:[-1,1],flip:true});
 s+=table();
 s+=paper(260,378,280,50,skyArt(280,50,true),'sky');
 s+=reachArm('nara',[278,372],[322,404],1,half(328,404,36,true))+reachArm('sari',[522,372],[478,404],-1,half(472,404,-36,false));
 return s+grain(.7)};

/* 15. The next day (Selasa): Sari holds the box out to Nara; the two halves sit in the gap. */
S[15]=()=>{let s=room({day:'Selasa'});
 s+=atTable('nara',270,{mood:'big',arms:'lap',turn:.5,look:[1,.6]})+atTable('sari',510,{mood:'happy',arms:'lap',turn:-.4,look:[-1,.4]});
 s+=table()+box(400,414,1.05,'halves')+reachArm('sari',[496,372],[474,404],-1);
 return s+grain(.7)};

/* end. The finished sky drawing taped to the wall. */
S[16]=()=>{let s=`<rect width="800" height="500" fill="url(#gWall)"/>`+path('M0 420 H800 V500 H0Z','#e2c08e')+path('M0 420 H800 V426 H0Z','#cfa874');
 s+=`<g transform="translate(400 230) rotate(-3)"><g data-w="gambar langit" filter="url(#lay2)">${path('M-200 -140 H200 V140 H-200Z','#fffdf6')}<g transform="translate(-186 -126)">${skyArt(372,200)}</g>`+
  `<text x="0" y="118" text-anchor="middle" font-family="Patrick Hand,Andika,sans-serif" font-size="26" fill="#4a3b30">Nara dan Sari</text></g>`+
  `<rect x="-224" y="-156" width="70" height="22" fill="#fff3b0" opacity=".85" transform="rotate(-24 -190 -146)"/><rect x="154" y="-156" width="70" height="22" fill="#fff3b0" opacity=".85" transform="rotate(20 190 -146)"/></g>`;
 return s+grain(.7)};
