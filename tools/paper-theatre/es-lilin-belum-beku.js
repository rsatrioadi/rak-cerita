/* ---------- Es Lilin Belum Beku: pictures ----------
   Raka's kitchen with the fridge, the hot street, the kite field and the porch, in the paper-theatre style.
   Cast (anak() in chars.js, as in Layangan Miring): Raka, Dimas and Ayah. The ice pops (es lilin) are long
   plastic tubes of mango juice: runny (a wavy top and a bubble), soft, or frozen (frost and a glint).
   Kept for the taps: #pop8 (the one at the back that froze first), #note10 (the note on the door),
   #clock11 (the clock Raka draws). */
const S=[];
const L1=c=>`<g filter="url(#lay1)">${c}</g>`,L2=c=>`<g filter="url(#lay2)">${c}</g>`,L3=c=>`<g filter="url(#lay3)">${c}</g>`;
reg('gElHot','<linearGradient id="gElHot" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffd36b"/><stop offset="1" stop-color="#fff1c4"/></linearGradient>');
reg('gElDay','<linearGradient id="gElDay" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#6ec2f2"/><stop offset="1" stop-color="#d8f0ff"/></linearGradient>');
reg('gElAft','<linearGradient id="gElAft" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ff9e6b"/><stop offset="1" stop-color="#ffe0a3"/></linearGradient>');
reg('gElDawn','<linearGradient id="gElDawn" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#9cc8ef"/><stop offset="1" stop-color="#ffe4b8"/></linearGradient>');
reg('gElNight','<linearGradient id="gElNight" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#151b42"/><stop offset="1" stop-color="#2f3a7a"/></linearGradient>');
reg('gElWall','<linearGradient id="gElWall" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#e9f3e4"/><stop offset="1" stop-color="#cfe2c8"/></linearGradient>');
reg('gElWallAft','<linearGradient id="gElWallAft" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f6dcc0"/><stop offset="1" stop-color="#e8bf98"/></linearGradient>');
reg('gElWallN','<linearGradient id="gElWallN" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3b4677"/><stop offset="1" stop-color="#2b3460"/></linearGradient>');
reg('gElIce','<linearGradient id="gElIce" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#eaf8ff"/><stop offset="1" stop-color="#bfe3f5"/></linearGradient>');
reg('gElSunGlow','<radialGradient id="gElSunGlow"><stop offset="0" stop-color="#fff3b0" stop-opacity=".95"/><stop offset="1" stop-color="#fff3b0" stop-opacity="0"/></radialGradient>');
reg('gElCold','<radialGradient id="gElCold"><stop offset="0" stop-color="#e8f7ff" stop-opacity=".9"/><stop offset="1" stop-color="#e8f7ff" stop-opacity="0"/></radialGradient>');
reg('gElMoon','<radialGradient id="gElMoon"><stop offset="0" stop-color="#dfe8ff" stop-opacity=".55"/><stop offset="1" stop-color="#dfe8ff" stop-opacity="0"/></radialGradient>');
const raka=o=>anak(Object.assign({who:'raka'},o));
const dimas=o=>anak(Object.assign({who:'dimas'},o));
const ayah=o=>anak(Object.assign({who:'ayah'},o));
const twinkle=(x,y,s=1,d=0,c='#fff6b0')=>`<g transform="translate(${x} ${y}) scale(${s})"><g class="tw" style="animation-delay:${d}s">${path('M0 -10 L2.6 -2.6 L10 0 L2.6 2.6 L0 10 L-2.6 2.6 L-10 0 L-2.6 -2.6Z',c)}</g></g>`;

/* ---------- ice pops ---------- */
/* One es lilin standing up, base at (x,y): st 'runny' | 'soft' | 'frozen'. Length 64 at s=1. */
const pop=(x,y,o={})=>{const {s=1,st='runny',r=0,id='',w='es lilin',c='#ffa62b',cD='#e8831a'}=o;
 let g=piece('M-9 0 Q-11 -2 -11 -6 V-58 Q-11 -62 -7 -62 H7 Q11 -62 11 -58 V-6 Q11 -2 9 0Z','#ffffff',.18);
 const top=st==='runny'?-50:-56;
 if(st!=='empty')g+=path(`M-9 -3 V${top} Q-4 ${top-3} 0 ${top} Q4 ${top+3} 9 ${top} V-3 Q0 0 -9 -3Z`,st==='frozen'?'#ffc46b':c);
 if(st!=='empty')g+=path(`M2 -4 V${top+2} Q6 ${top+3} 8 ${top+1} V-4Z`,st==='frozen'?'#f7a947':cD,' opacity=".7"');
 if(st==='runny')g+=circ(-3,top+9,2.2,'#fff',' opacity=".7"')+circ(2,top+18,1.4,'#fff',' opacity=".6"');
 if(st==='soft')g+=path(`M-9 ${top+1} Q0 ${top-4} 9 ${top+1}`,'#fff',' opacity=".25"');
 if(st==='frozen'){const R=rng(7);let d='';for(let i=0;i<14;i++){const xx=-8+R()*16,yy=-6-R()*48;d+=`M${f1(xx)} ${f1(yy)}h1.6v1.6h-1.6Z`}
  g+=path(d,'#ffffff',' opacity=".85"')+line(`M-8 ${top+2} V-6`,'#fff',2,' opacity=".6"')}
 g+=path('M-6 -62 Q-8 -70 -4 -74 Q0 -70 4 -74 Q8 -70 6 -62Z','#ffffff')+line('M-7 -63 H7','#d8d8d8',1.6);
 const body=`<g filter="url(#chr)">${g}</g>`;
 const inner=id?`<g id="${id}" data-w="${w}">${body}</g>`:`<g data-w="${w}">${body}</g>`;
 return `<g transform="translate(${f1(x)} ${f1(y)}) rotate(${r}) scale(${s})">${inner}</g>`};
/* A tray of pops lying down (seen from the front, slightly from above): n pops, st per pop */
const tray=(x,y,sts,s=1,o={})=>{const n=sts.length,W=n*24+20;let g=piece(`M${-W/2} 0 L${W/2} 0 L${W/2-8} -14 L${-W/2+8} -14Z`,'#d9e4ea',.2);
 sts.forEach((st,i)=>{g+=pop(-W/2+22+i*24,-6,{s:.62,st,r:0})});
 return `<g transform="translate(${x} ${y}) scale(${s})">${g}</g>`};
/* cold air spilling out of an open freezer */
const mist=(x,y,n=4,dir=1)=>{let s='';for(let i=0;i<n;i++)s+=`<g transform="translate(${x+dir*i*26} ${y+i*30})"><g class="drift${i%2?' slow':''}" style="animation-delay:${-i*1.3}s">${path('M-56 0 Q-42 -22 -12 -14 Q8 -34 36 -16 Q64 -20 62 2 Q28 14 -56 0Z','#cfeaf8',' opacity=".85"')+path('M-40 -2 Q-20 -12 0 -6 Q20 -16 40 -4','none',' stroke="#ffffff" stroke-width="2" opacity=".8"')}</g></g>`;
 return `<g data-w="udara dingin" pointer-events="visiblePainted">${s}</g>`};

/* ---------- kitchen ---------- */
const clock=(x,y,r=30,h=2,m=0,o={})=>{const {id='',w='jam',paper=false}=o;const ah=rad(h*30+m*.5-90),am=rad(m*6-90);
 let g=paper?'':piece(`M${-r-5} 0 A${r+5} ${r+5} 0 1 0 ${r+5} 0 A${r+5} ${r+5} 0 1 0 ${-r-5} 0Z`,'#e85d4a',.2);
 g+=circ(0,0,r,paper?'none':'#fffdf6',paper?' stroke="#3a7bd5" stroke-width="3.5"':'');
 for(let i=0;i<12;i++){const a=rad(i*30);g+=line(`M${f1(Math.cos(a)*r*.78)} ${f1(Math.sin(a)*r*.78)} L${f1(Math.cos(a)*r*.9)} ${f1(Math.sin(a)*r*.9)}`,paper?'#3a7bd5':'#3a2f3a',i%3?1.6:3)}
 if(paper)g+=`<text x="0" y="${f1(r*.62)}" text-anchor="middle" font-family="Patrick Hand,Andika,sans-serif" font-size="${f1(r*.42)}" fill="#3a7bd5">7</text>`;
 g+=line(`M0 0 L${f1(Math.cos(ah)*r*.5)} ${f1(Math.sin(ah)*r*.5)}`,paper?'#e85d4a':'#3a2f3a',4)+line(`M0 0 L${f1(Math.cos(am)*r*.75)} ${f1(Math.sin(am)*r*.75)}`,paper?'#e85d4a':'#3a2f3a',2.6)+circ(0,0,3,paper?'#e85d4a':'#3a2f3a');
 return `<g transform="translate(${x} ${y})"><g${id?` id="${id}"`:''} data-w="${w}">${g}</g></g>`};
/* the fridge: freezer on top (y0..y0+110), fridge below, standing on the floor at y=420. open: 0 shut, 1 freezer open */
const FX=560,FW=150,FY=96;
const fridge=(o={})=>{const {open=0,inside='',note=false,drawn=false,glow=true,night=false}=o;
 const body=night?'#9fb1d6':'#f4f7f8',edge=night?'#7f90b8':'#d4dde2';
 let s=L2(`<g data-w="kulkas">${piece(`M${FX} ${FY} Q${FX} ${FY-8} ${FX+10} ${FY-8} H${FX+FW-10} Q${FX+FW} ${FY-8} ${FX+FW} ${FY} V420 H${FX}Z`,body,.25)}${line(`M${FX} ${FY+112} H${FX+FW}`,edge,4)}${path(`M${FX+4} 420 H${FX+FW-4} V428 H${FX+4}Z`,'#8a97a0')}</g>`);
 /* lower door handle and a magnet */
 s+=path(`M${FX+FW-22} ${FY+130} h8 v60 h-8Z`,edge)+`<g data-w="magnet">${circ(FX+30,FY+132,8,'#e63946')+circ(FX+56,FY+140,7,'#3a7bd5')}</g>`;
 if(!open){s+=path(`M${FX+FW-22} ${FY+30} h8 v50 h-8Z`,edge);
  if(note)s+=`<g transform="translate(${FX+FW/2-6} ${FY+180}) rotate(-4)"><g id="note10" data-w="kertas">${piece('M-46 -30 H46 V30 H-46Z','#fffbe6',.2)}${path('M-14 -36 h28 v12 h-28Z','#ffe08a',' opacity=".85"')}<text x="0" y="-3" text-anchor="middle" font-family="Patrick Hand,Andika,sans-serif" font-weight="700" font-size="19" fill="#e63946">JANGAN</text><text x="0" y="20" text-anchor="middle" font-family="Patrick Hand,Andika,sans-serif" font-weight="700" font-size="19" fill="#e63946">DIBUKA</text></g></g>`;
  if(drawn)s+=`<g transform="translate(${FX+FW/2+6} ${FY+262}) rotate(5)">${piece('M-34 -36 H34 V36 H-34Z','#fffdf6',.2)}${path('M-10 -42 h20 v12 h-20Z','#ffe08a',' opacity=".85"')}${clock(0,0,24,7,0,{paper:true,id:'clock11',w:'jam tujuh'})}</g>`}
 else{/* freezer open: the cold blue inside, the door swung out to the right */
  s+=`<rect x="${FX+8}" y="${FY+2}" width="${FW-16}" height="104" rx="6" fill="url(#gElIce)"/>`+line(`M${FX+12} ${FY+58} H${FX+FW-12}`,'#a9cfe2',3);
  if(glow)s+=`<g pointer-events="none">${ell(FX+FW/2,FY+50,110,70,'url(#gElCold)')}</g>`;
  s+=inside;
  s+=L2(piece(`M${FX+FW} ${FY-8} L${FX+FW+70} ${FY+6} V${FY+100} L${FX+FW} ${FY+110}Z`,body,.25)+path(`M${FX+FW+52} ${FY+30} l8 2 v40 l-8 -1Z`,edge)+path(`M${FX+FW+6} ${FY+4} L${FX+FW+62} ${FY+15} V${FY+92} L${FX+FW+6} ${FY+100}Z`,'#e3ebef'))}
 return s};
const kitchen=(o={})=>{const {wall='gElWall',win='gElDay',sun=true,night=false,clk=null,counter=true}=o;
 let s=`<rect width="800" height="500" fill="url(#${wall})"/>`;
 /* tiles behind the counter */
 let t='';for(let y=230;y<300;y+=22)for(let x=0;x<520;x+=30)t+=`M${x} ${y}h30v22h-30Z`;
 s+=line(t,night?'#4a5688':'#ffffff',1.4,' opacity=".55"');
 s+=`<g data-w="jendela">${L1(piece('M70 70 H250 V200 H70Z','#fff4e2',.22)+`<rect x="80" y="80" width="160" height="110" fill="url(#${win})"/>`+(sun?circ(200,160,16,'#ffd23f'):'')+(night?circ(196,112,13,'#f5f1d8')+circ(201,108,11,'url(#gElWallN)'):'')+line('M160 80 V190 M80 135 H240','#fff4e2',6))}</g>`;
 if(clk)s+=clock(370,110,28,clk[0],clk[1]);
 s+=L2(path('M0 392 H800 V500 H0Z',night?'#4f4a6e':'#c99868')+path('M0 392 H800 V402 H0Z',night?'#3f3a5c':'#a8774c'));
 s+=[1,2,3,4,5,6,7].map(i=>line(`M${i*110-20} 402 L${i*110-60} 500`,night?'#5d5880':'#b5855a',2.6,' opacity=".8"')).join('');
 if(counter)s+=L2(`<g data-w="meja dapur">${piece('M0 300 H500 V392 H0Z',night?'#6b5d7e':'#b9824f',.22)+path('M0 296 H504 V308 H0Z',night?'#8d84a8':'#e9d9c0')+line('M120 316 V384 M250 316 V384 M380 316 V384',night?'#5a4e6e':'#9a6a3e',2.4)+circ(110,350,3,'#7a5230')+circ(130,350,3,'#7a5230')}</g>`);
 return s};
const table=()=>L2(`<g data-w="meja">${piece('M150 366 H650 V382 H150Z','#a86a3c',.22)+piece('M176 382 H192 V462 H176Z M608 382 H624 V462 H608Z','#8a5530',.2)}</g>`);
const mango=(x,y,s=1,cut=false)=>`<g transform="translate(${x} ${y}) scale(${s})"><g data-w="mangga">${cut?piece('M-20 0 Q-22 -16 0 -18 Q22 -16 20 0Z','#ffc233',.2)+line('M-12 -6 h24 M-10 -12 h20','#f29e1f',1.6):piece('M-22 0 Q-30 -30 0 -32 Q28 -30 22 0Z','#f6b532',.2)+path('M-6 -32 Q8 -30 22 -6 Q12 -28 -6 -32Z','#7fb24a',' opacity=".8"')+line('M0 -32 l3 -7','#6b4a2b',2.4)}</g></g>`;
const bowl=(x,y,s=1)=>`<g transform="translate(${x} ${y}) scale(${s})"><g data-w="mangkuk">${piece('M-42 -24 H42 Q40 4 0 6 Q-40 4 -42 -24Z','#f2f2f2',.22)}${ell(0,-24,42,7,'#ffb340')}${line('M-42 -18 H42','#3a86d4',3)}</g></g>`;
const sugar=(x,y)=>`<g transform="translate(${x} ${y})"><g data-w="gula">${piece('M-16 0 V-36 Q-16 -44 -8 -44 H8 Q16 -44 16 -36 V0Z','#fffdf6',.2)}${path('M-16 -30 H16 V-14 H-16Z','#3a86d4')}</g></g>`;
const knife=(x,y,r=0)=>`<g transform="translate(${x} ${y}) rotate(${r})"><g data-w="pisau">${path('M0 0 L44 -4 Q48 0 44 4 L0 4Z','#cfd8dc')+path('M-30 -3 H0 V5 H-30Z','#7a5230')}</g></g>`;
const sun=(x,y,r=40)=>`<g pointer-events="none">${circ(x,y,r*3.4,'url(#gElSunGlow)')}</g><g data-w="matahari" class="pulse">${circ(x,y,r,'#ffd23f')}${circ(x-6,y-6,r*.55,'#ffe680',' opacity=".7"')}</g>`;
const cloud=(x,y,s=1,c='#ffffff')=>`<g transform="translate(${x} ${y}) scale(${s})">${path('M-52 14 Q-62 -6 -38 -12 Q-32 -36 -6 -32 Q8 -50 32 -36 Q56 -38 56 -14 Q74 -6 62 14Z',c)}${path('M-52 14 Q-10 8 62 14 Q60 18 -50 18Z','#000',' opacity=".06"')}</g>`;
const tree=(x,y,s=1,seed=3)=>`<g transform="translate(${x} ${y}) scale(${s})"><g data-w="pohon">${piece('M-8 0 Q-10 -40 -5 -70 L5 -70 Q10 -40 8 0Z','#7a5535',.25)}${canopy(0,-96,62,50,seed,{fill:'#4f9a46',holes:10,leaf:7,sh:.22})}</g></g>`;
const heat=(y)=>[0,1,2,3,4].map(i=>`<g transform="translate(${90+i*160} ${y+(i%2)*14})"><g class="rise" style="animation-delay:${i*.5}s">${line('M0 0 q-6 -8 0 -16 q6 -8 0 -16','#fff',2.4,' opacity=".75"')}</g></g>`).join('');
/* Raka's orange lopsided kite and Dimas's blue one, from Layangan Miring */
const KITE='M3 -66 L54 -4 L-2 72 L-44 4Z';
const kite=(x,y,s=1,r=0,c='#ff8a1f',c2='#ffd166',cls='sway')=>`<g transform="translate(${x} ${y}) rotate(${r}) scale(${s})"><g data-w="layangan" class="${cls}"><g filter="url(#chr)">${line('M-2 72 q-14 22 5 44 t-4 46',c,3)}${path('M-9 112 l9 5 -9 5z M-8 150 l9 5 -9 5z',c2)}${piece(KITE,c,.22)}${path('M3 -66 L54 -4 L-2 72Z',c2)}${line('M3 -66 L-2 72 M-44 4 L54 -4','#7a5230',3)}</g></g></g>`;
const str=(x1,y1,x2,y2)=>`<path d="M${x1} ${y1} Q${(x1+x2)/2+18} ${(y1+y2)/2+34} ${x2} ${y2+2}" fill="none" stroke="#fffdf6" stroke-width="2" stroke-linecap="round" opacity=".9" pointer-events="none"/>`;
const field=(sky='gElAft',tone='')=>{let s=`<rect width="800" height="500" fill="url(#${sky})"/>`;
 s+=L1(cloud(170,90,1)+cloud(560,70,.8,'#ffe9dc'));
 s+=L1(path(hillPath([[-40,300],[160,268],[340,292],[540,262],[700,288],[840,272]]),'#c9b36a'));
 s+=L2(tree(110,352,1,3)+tree(720,334,.8,9));
 s+=L2(path(hillPath([[-40,372],[260,350],[520,368],[840,358]]),'#8fbf5a'));
 const R=rng(31);for(let i=0;i<30;i++){const x=R()*800,y=384+R()*110;s+=line(`M${f1(x)} ${f1(y)} l-3 -9 M${f1(x+4)} ${f1(y)} l2 -10`,'#000',2,' opacity=".12"')}
 return s};
const fan=(c='#f2c14e')=>path('M0 0 L-22 -30 Q0 -42 22 -30Z',c)+line('M0 0 L-16 -30 M0 0 L0 -36 M0 0 L16 -30','#b8862a',1.4);
const RAKA_HAND_UP=[[10,6],[150,168]];

/* 0. Cover: Raka and Dimas hold up frozen ice pops in front of the fridge with its note. */
S[0]=()=>kitchen({clk:[7,0]})+fridge({note:true})
 +raka({x:300,y:462,arms:[[10,6],[150,170]],mood:'big',hold:pop(40,-176,{s:.9,st:'frozen',r:12})})
 +dimas({x:440,y:462,arms:[[150,170],[10,6]],mood:'big',turn:-.3,hold:pop(-40,-176,{s:.9,st:'frozen',r:-12})})
 +twinkle(330,250,1,0)+twinkle(410,240,.8,.6)+twinkle(270,320,.7,1.1)+grain(.6);

/* 1. A very hot afternoon. Raka and Dimas are hot and want ice. */
S[1]=()=>`<rect width="800" height="500" fill="url(#gElHot)"/>`+sun(640,90,46)
 +L1(path(hillPath([[-40,290],[200,270],[460,292],[840,276]]),'#e9c98a'))
 +L2(`<g data-w="rumah">${piece('M40 190 H300 V400 H40Z','#f3dcb4',.22)+path('M24 196 L170 120 L316 196Z','#c8553d')+piece('M140 300 H200 V400 H140Z','#8a5a3b',.2)+piece('M64 236 H118 V290 H64Z','#fff8ec',.2)+path('M70 242 H112 V284 H70Z','#9fd3f2')}</g>`)
 +L2(tree(700,380,1.1,5))+path('M0 400 H800 V500 H0Z','#e3c58f')+line('M0 410 H800','#d1ad6f',3)+heat(380)
 +raka({x:390,y:470,mood:'o',arms:[[10,6],[150,-150]],hold:`<g transform="translate(30 -150) rotate(-20)"><g class="wob">${fan()}</g></g>`})
 +dimas({x:530,y:470,mood:'down',arms:'down',turn:-.4})+`<g transform="translate(520 330)"><g class="tear">${path('M0 0 Q4 7 0 10 Q-4 7 0 0Z','#7fc4ff')}</g></g>`+grain(.6);

/* 2. Ayah's idea: mango ice pops. Ayah cuts mango, Raka stirs the sugar, Dimas pours juice into the plastic tubes. */
S[2]=()=>kitchen({counter:false,clk:[2,0]})+table()
 +ayah({x:250,y:452,arms:'table',mood:'happy',turn:.3})+mango(214,366,.9)+mango(262,366,.8,true)+knife(290,360,-10)
 +raka({x:400,y:452,arms:'table',mood:'happy'})+bowl(432,366,.75)+sugar(486,366)
 +dimas({x:540,y:452,arms:'table',mood:'happy',turn:-.3})+[0,1,2,3].map(i=>pop(586+i*16,366,{s:.6,st:i<2?'runny':'empty'})).join('')+grain(.6);

/* 3. Ten ice pops, all still runny. Ayah puts them in the freezer: frozen by tomorrow morning. */
S[3]=()=>kitchen({clk:[2,30]})+fridge({open:1,inside:tray(FX+FW/2,FY+98,Array(5).fill('runny'),.95)})
 +ayah({x:470,y:464,arms:[[10,6],[112,130]],mood:'happy',turn:.4})
 +raka({x:240,y:462,mood:'happy',arms:'clasp',turn:.3})+dimas({x:340,y:462,mood:'happy',arms:'clasp',turn:.3})+grain(.6);

/* 4. Tomorrow morning? So long! The boys crouch in front of the fridge. */
S[4]=()=>kitchen({clk:[2,45]})+fridge({})
 +raka({x:430,y:462,legs:'squat',arms:'sit',mood:'cross'})+dimas({x:330,y:462,legs:'squat',arms:'sit',mood:'down',turn:.4})+grain(.6);

/* 5. Raka opens the freezer and holds one ice pop. Still runny. */
S[5]=()=>kitchen({clk:[3,0]})+fridge({open:1,inside:tray(FX+FW/2+12,FY+98,['runny','runny','runny','runny'],.95)})
 +raka({x:460,y:462,arms:[[10,6],[120,150]],mood:'o',turn:.3,hold:`<g id="pop5">${pop(64,-148,{s:.9,st:'runny',r:30})}</g>`})+dimas({x:330,y:462,mood:'happy',turn:.4,arms:'clasp'})+grain(.6);

/* 6. A little later Dimas opens it and holds two. Still runny too. */
S[6]=()=>kitchen({clk:[3,30]})+fridge({open:1,inside:tray(FX+FW/2+24,FY+98,['runny','runny','runny'],.95)})
 +dimas({x:460,y:462,arms:[[120,150],[120,150]],mood:'o',turn:.3,hold:pop(-50,-148,{s:.85,st:'runny',r:-30})+pop(56,-148,{s:.85,st:'runny',r:30})})
 +raka({x:320,y:462,mood:'down',arms:'down',turn:.4})+grain(.6);

/* 7. Afternoon. Open again, and again. Cold air spills out. The pops at the front are still soft. */
S[7]=()=>kitchen({wall:'gElWallAft',win:'gElAft',sun:false,clk:[5,0]})+fridge({open:1,inside:tray(FX+FW/2,FY+98,['soft','soft','soft','soft','soft'],.95)})
 +mist(FX+30,FY+120,5,-1)+raka({x:420,y:462,mood:'o',arms:[[10,6],[100,120]]})+dimas({x:310,y:462,mood:'o',arms:'reach',turn:.4})+grain(.6);

/* 8. Close up inside the freezer: one ice pop sits in the back corner. Nobody touched it. It's going hard! */
S[8]=()=>`<rect width="800" height="500" fill="url(#gElIce)"/>`
 +L1(path('M0 0 H800 V40 H0Z M0 460 H800 V500 H0Z','#d4e6ef')+line('M40 330 H760','#a9cfe2',5)+line('M60 140 H740','#cfe6f1',3))
 +`<g pointer-events="none">${ell(400,200,380,200,'url(#gElCold)')}</g>`
 +`<g transform="translate(640 210) rotate(-90)">${pop(0,0,{s:1.5,st:'frozen',id:'pop8'})}</g>`+twinkle(640,140,1.2,0,'#ffffff')+twinkle(560,250,.8,.7,'#ffffff')
 +[0,1,2,3].map(i=>`<g transform="translate(${130+i*110} 330) rotate(-90)">${pop(0,0,{s:1.5,st:'soft'})}</g>`).join('')
 +`<g data-w="tangan Raka" filter="url(#chr)">${path('M760 540 L700 520 L640 290 L670 282Z','#3a86d4')+path(capsule(700,470,628,286,26,22),'#9a6040')+circ(616,262,30,'#9a6040')+path(capsule(606,252,594,214,9,8),'#9a6040')+line('M628 250 q-6 10 -18 10 M632 262 q-8 8 -20 8','#7a4630',2.2)}</g>`
 +grain(.5);

/* 9. Raka and Dimas think it through: the one at the back was left alone and froze first; the ones at the front kept coming out. */
S[9]=()=>kitchen({wall:'gElWallAft',win:'gElAft',sun:false,clk:[5,30]})+fridge({open:1,inside:tray(FX+FW/2,FY+98,['soft','soft','soft','soft','frozen'],.95)})
 +mist(FX+30,FY+140,3,-1)+twinkle(FX+FW/2+52,FY+66,.8,0,'#ffffff')
 +raka({x:440,y:462,arms:'chin',mood:'down',turn:.3})+dimas({x:320,y:462,arms:'cross',mood:'down',turn:.4})+grain(.6);

/* 10. Waiting is hard. Dimas writes JANGAN DIBUKA; Raka tapes the note on the fridge door. */
S[10]=()=>kitchen({wall:'gElWallAft',win:'gElAft',sun:false,clk:[6,0]})+fridge({note:true})
 +raka({x:500,y:462,arms:[[10,6],[100,112]],mood:'happy',turn:.4})
 +dimas({x:320,y:462,arms:'write',mood:'happy',turn:.3,hold:`<g transform="translate(22 -112) rotate(-8)">${piece('M-20 -14 H20 V14 H-20Z','#fffbe6',.2)}${line('M-12 -4 h20 M-12 4 h14','#e63946',2)}</g>`})+grain(.6);

/* 11. Raka draws a clock with its hand at seven. Ayah says by seven in the morning they will be frozen. */
S[11]=()=>kitchen({wall:'gElWallAft',win:'gElAft',sun:false,clk:[6,15]})+fridge({note:true,drawn:true})
 +raka({x:460,y:462,arms:[[10,6],[100,128]],mood:'big',turn:.4})+ayah({x:300,y:464,arms:'point',mood:'happy',turn:.4})+grain(.6);

/* 12. Off to the field. They fly their lopsided kites and forget the fridge. */
S[12]=()=>field()+str(272,328,240,132)+str(492,328,520,112)+kite(240,130,.7,-8)+kite(520,110,.62,10,'#3a86d4','#9fd3f2','sway b')
 +raka({x:230,y:456,arms:[[10,6],[120,130]],mood:'big'})+dimas({x:450,y:456,arms:[[10,6],[120,130]],mood:'laugh'})+grain(.6);

/* 13. Night. Raka wants to open the freezer again, but the note is on the door. He smiles and goes to bed. */
S[13]=()=>kitchen({wall:'gElWallN',win:'gElNight',sun:false,night:true,clk:[9,0]})+`<g pointer-events="none">${ell(160,300,200,120,'url(#gElMoon)')}</g>`+fridge({note:true,drawn:true,night:true})
 +raka({x:400,y:462,arms:'clasp',mood:'calm',turn:-.3,fx:'chrNight'})+twinkle(FX+68,FY+40,.7,0,'#fff6b0')+grain(.7);

/* 14. Early morning, seven o'clock. Dimas has already come. The note is still on the fridge. */
S[14]=()=>kitchen({wall:'gElWall',win:'gElDawn',sun:true,clk:[7,0]})+fridge({note:true,drawn:true})
 +raka({x:420,y:462,arms:'up',mood:'big',turn:.3})+dimas({x:300,y:462,arms:'wave',mood:'happy',turn:.4})+grain(.6);

/* 15. Ayah opens the freezer. All the ice pops are frozen, hard and cold. Ayah kept his word. */
S[15]=()=>kitchen({clk:[7,5]})+fridge({open:1,inside:tray(FX+FW/2,FY+98,Array(5).fill('frozen'),.95)})
 +twinkle(FX+40,FY+40,1,0,'#ffffff')+twinkle(FX+110,FY+60,.8,.5,'#ffffff')+twinkle(FX+76,FY+20,.7,1,'#ffffff')
 +ayah({x:520,y:464,arms:[[10,6],[100,130]],mood:'happy',turn:.4})
 +raka({x:280,y:462,arms:'cheer',mood:'big'})+dimas({x:390,y:462,arms:'cheer',mood:'laugh',turn:.2})+grain(.6);

/* 16. On the porch: sweet and cold. They keep the note. Tomorrow: orange flavour! */
S[16]=()=>`<rect width="800" height="500" fill="url(#gElDay)"/>`+L1(cloud(130,80,.9)+cloud(620,60,.7))
 +L1(path(hillPath([[-40,260],[260,240],[560,262],[840,246]]),'#a8d98a'))+L2(tree(700,300,.9,4))
 +L2(`<g data-w="teras">${piece('M0 180 H800 V292 H0Z','#f3dcb4',.22)+piece('M60 200 H150 V292 H60Z','#8a5a3b',.2)+piece('M560 206 H660 V266 H560Z','#fff8ec',.2)+path('M566 212 H654 V260 H566Z','#9fd3f2')+path('M0 170 H800 V186 H0Z','#c8553d')}</g>`)
 +L2(`<g data-w="teras">${path('M0 292 H800 V336 H0Z','#e9dcc6')+line([1,2,3,4,5,6,7].map(i=>`M${i*110-40} 292 L${i*110-60} 336`).join('')+'M0 314 H800','#cdbb9c',1.6)+piece('M0 336 H800 V440 H0Z','#9a6a3e',.25)+line('M0 370 H800 M0 404 H800','#7e5430',2)+line('M0 337 H800','#c49a6a',3)}</g>`)+path('M0 440 H800 V500 H0Z','#8fbf5a')
 +`<g transform="translate(600 326) rotate(-6)"><g data-w="kertas">${piece('M-30 -12 H30 V12 H-30Z','#fffbe6',.2)}<text x="0" y="5" text-anchor="middle" font-family="Patrick Hand,Andika,sans-serif" font-weight="700" font-size="11" fill="#e63946">JANGAN DIBUKA</text></g></g>`
 +`<g transform="translate(690 330)"><g data-w="jeruk">${circ(0,-12,13,'#ff9a1f')+circ(24,-10,11,'#ffa83a')+path('M-2 -25 q4 -6 9 -4 q-4 4 -9 4Z','#5fa046')}</g></g>`
 +raka({x:300,y:336,legs:'swing',arms:[[10,6],[150,-150]],mood:'joy',hold:pop(26,-128,{s:.8,st:'frozen',r:-10})})
 +dimas({x:420,y:336,legs:'swing',arms:[[150,-150],[10,6]],mood:'laugh',turn:-.3,hold:pop(-26,-128,{s:.8,st:'frozen',r:10})})+grain(.6);

/* 17. The end: the note and two frozen ice pops. */
S[17]=()=>`<rect width="800" height="500" fill="url(#gElDay)"/>`+L2(path('M0 330 H800 V500 H0Z','#cdb388'))
 +`<g transform="translate(400 250) rotate(-4)"><g data-w="kertas">${piece('M-150 -70 H150 V70 H-150Z','#fffbe6',.2)}${path('M-30 -80 h60 v18 h-60Z','#ffe08a',' opacity=".85"')}<text x="0" y="-8" text-anchor="middle" font-family="Patrick Hand,Andika,sans-serif" font-weight="700" font-size="44" fill="#e63946">JANGAN</text><text x="0" y="40" text-anchor="middle" font-family="Patrick Hand,Andika,sans-serif" font-weight="700" font-size="44" fill="#e63946">DIBUKA</text></g></g>`
 +pop(250,420,{s:1.1,st:'frozen',r:-14})+pop(560,420,{s:1.1,st:'frozen',r:14,c:'#ff8a1f',cD:'#e0661a'})+grain(.6);
