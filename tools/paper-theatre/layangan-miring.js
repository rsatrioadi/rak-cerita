/* ---------- Layangan Miring: pictures ----------
   The kite field, Raka's house (terrace room, dining table, sofa, desk), the school wall and the classroom, in the
   paper-theatre style. Cast (anak() in chars.js): Raka (at home in blue, at school in his SD uniform), Dimas, Ayah
   and Bu Guru. Kept for the taps: #b2 with its .st1/.st2/.st3 stages (page 2 builds the kite), #k12 (the kite on
   page 12; the tap code sets its transform to translate(x y) scale(.9)) and #s12 (its string, from Raka's hand at
   270,304). */
const S=[];
const L1=c=>`<g filter="url(#lay1)">${c}</g>`,L2=c=>`<g filter="url(#lay2)">${c}</g>`,L3=c=>`<g filter="url(#lay3)">${c}</g>`;
reg('gLmDay','<linearGradient id="gLmDay" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#6ec2f2"/><stop offset="1" stop-color="#d8f0ff"/></linearGradient>');
reg('gLmAft','<linearGradient id="gLmAft" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#86c3ef"/><stop offset="1" stop-color="#ffe2b3"/></linearGradient>');
reg('gLmSun','<linearGradient id="gLmSun" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ff8f6b"/><stop offset="1" stop-color="#ffd98a"/></linearGradient>');
reg('gLmGrey','<linearGradient id="gLmGrey" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#8a95a5"/><stop offset="1" stop-color="#c6ccd4"/></linearGradient>');
reg('gLmDusk','<linearGradient id="gLmDusk" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#363c7a"/><stop offset="1" stop-color="#f2a57a"/></linearGradient>');
reg('gLmNight','<linearGradient id="gLmNight" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#111737"/><stop offset="1" stop-color="#2d3876"/></linearGradient>');
reg('gLmWall','<linearGradient id="gLmWall" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fbe4c0"/><stop offset="1" stop-color="#f0cd98"/></linearGradient>');
reg('gLmEve','<linearGradient id="gLmEve" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f0c08f"/><stop offset="1" stop-color="#e2a46c"/></linearGradient>');
reg('gLmGlow','<radialGradient id="gLmGlow"><stop offset="0" stop-color="#fff3b0" stop-opacity=".75"/><stop offset="1" stop-color="#fff3b0" stop-opacity="0"/></radialGradient>');
reg('gLmSunGlow','<radialGradient id="gLmSunGlow"><stop offset="0" stop-color="#fff3b0" stop-opacity=".9"/><stop offset="1" stop-color="#fff3b0" stop-opacity="0"/></radialGradient>');
const word=(t,x,y,c,sz=34,cls='pulse',d=0)=>`<g transform="translate(${x} ${y})"><g class="${cls}" style="animation-delay:${d}s"><text text-anchor="middle" font-family="Andika,sans-serif" font-weight="700" font-size="${sz}" fill="${c}" stroke="#fff" stroke-width="6" paint-order="stroke">${t}</text></g></g>`;
const raka=o=>anak(Object.assign({who:'raka'},o));
const rakaSD=o=>anak(Object.assign({who:'rakaSD'},o));
const dimas=o=>anak(Object.assign({who:'dimas'},o));
const ayah=o=>anak(Object.assign({who:'ayah'},o));
const guru=o=>anak(Object.assign({who:'guru'},o));
const KA=[[10,6],[120,130]];
const twinkle=(x,y,s=1,d=0,c='#fff6b0')=>`<g transform="translate(${x} ${y}) scale(${s})"><g class="tw" style="animation-delay:${d}s">${path('M0 -10 L2.6 -2.6 L10 0 L2.6 2.6 L0 10 L-2.6 2.6 L-10 0 L-2.6 -2.6Z',c)}</g></g>`;

/* ---------- kites ---------- */
/* Raka's kite: a little lopsided on purpose (layangan miring) */
const KITE='M3 -66 L54 -4 L-2 72 L-44 4Z';
const kiteBody=(c='#ff8a1f',c2='#ffd166',tail=true)=>`<g filter="url(#chr)">${tail?line('M-2 72 q-14 22 5 44 t-4 46',c,3)+path('M-9 112 l9 5 -9 5z M-8 150 l9 5 -9 5z',c2):''}${piece(KITE,c,.22)}${path('M3 -66 L54 -4 L-2 72Z',c2)}${line('M3 -66 L-2 72 M-44 4 L54 -4','#7a5230',3)}</g>`;
const kite=(o={})=>{const {x=0,y=0,s=1,r=0,c='#ff8a1f',c2='#ffd166',id='',cls='',w='layangan'}=o;
 const body=kiteBody(c,c2);
 if(id)return `<g id="${id}" data-w="${w}" transform="translate(${x} ${y})${r?` rotate(${r})`:''} scale(${s})">${body}</g>`;
 return `<g transform="translate(${x} ${y}) rotate(${r}) scale(${s})"><g data-w="${w}"${cls?` class="${cls}"`:''}>${body}</g></g>`};
const str=(x1,y1,x2,y2,id='')=>`<path${id?` id="${id}"`:''} d="M${x1} ${y1} Q${(x1+x2)/2+18} ${(y1+y2)/2+34} ${x2} ${y2+2}" fill="none" stroke="#fffdf6" stroke-width="2" stroke-linecap="round" opacity=".9" pointer-events="none"/>`;
/* Dimas's dragon kite (his father made it): a red naga face with gold horns and a long tail */
const dragon=(x,y,s=1)=>{let t='';const C=spline([[0,56],[-20,96],[16,140],[-14,184],[8,226]],6);for(let i=2;i<C.length;i+=3)t+=circ(C[i][0],C[i][1],9-i*.12,i%2?'#f2c14e':'#e63946');
 return `<g transform="translate(${x} ${y}) scale(${s})"><g data-w="layangan naga"><g filter="url(#chr)">${t}${piece('M0 -60 L-26 -82 L-20 -50Z M0 -60 L26 -82 L20 -50Z','#f2c14e',.2)}${piece('M0 -62 L60 0 L0 62 L-60 0Z','#e63946',.22)}${path('M0 -62 L60 0 L0 62Z','#c52f3a')}${path('M-60 0 L-84 -10 L-76 4 L-90 16 L-62 10Z M60 0 L84 -10 L76 4 L90 16 L62 10Z','#f2c14e')}${circ(-18,-10,11,'#fff')+circ(18,-10,11,'#fff')+circ(-16,-8,5,'#1a1310')+circ(20,-8,5,'#1a1310')}${path('M-22 22 Q0 38 22 22 L16 30 Q0 40 -16 30Z','#7a1c22')}${path('M-14 22 l4 8 4 -7 4 7 4 -8Z','#fff')}</g></g></g>`};

/* ---------- places ---------- */
const sun=(x,y,r=34)=>`<g pointer-events="none">${circ(x,y,r*3,'url(#gLmSunGlow)')}</g><g data-w="matahari">${circ(x,y,r,'#ffd23f')}${circ(x-6,y-6,r*.55,'#ffe680',' opacity=".7"')}</g>`;
const cloud=(x,y,s=1,c='#ffffff')=>`<g transform="translate(${x} ${y}) scale(${s})">${path('M-52 14 Q-62 -6 -38 -12 Q-32 -36 -6 -32 Q8 -50 32 -36 Q56 -38 56 -14 Q74 -6 62 14Z',c)}${path('M-52 14 Q-10 8 62 14 Q60 18 -50 18Z','#000',' opacity=".06"')}</g>`;
const tree=(x,y,s=1,seed=3)=>`<g transform="translate(${x} ${y}) scale(${s})"><g data-w="pohon">${piece('M-8 0 Q-10 -40 -5 -70 L5 -70 Q10 -40 8 0Z','#7a5535',.25)}${canopy(0,-96,62,50,seed,{fill:'#4f9a46',holes:10,leaf:7,sh:.22})}</g></g>`;
const birds=(x,y)=>`<g class="drift">${line(`M${x} ${y} q8 -8 16 0 q8 -8 16 0 M${x+40} ${y-20} q6 -6 12 0 q6 -6 12 0`,'#3a2f3a',2.2)}</g>`;
/* the kite field: o.sky picks the time; o.tone 'grey' for the sad page, 'dusk' for sunset */
const field=(o={})=>{const {sky='gLmDay',tone='',sunAt=null,trees=[[110,352,1,3],[720,334,.8,9]],clouds=[[160,90,1.1],[470,60,.8]]}=o;
 const far=tone==='grey'?'#b9c4b0':tone==='dusk'?'#d79a7c':tone==='gold'?'#c9a86a':'#a8d98a',near=tone==='grey'?'#9fb096':tone==='dusk'?'#7fae5a':tone==='gold'?'#8fbf5a':'#79bd5c';
 let s=`<rect width="800" height="500" fill="url(#${sky})"/>`;
 if(sunAt)s+=sun(...sunAt);
 s+=L1(clouds.map(c=>cloud(c[0],c[1],c[2],tone==='grey'?'#a5afba':tone==='dusk'||tone==='gold'?'#ffe6d6':'#ffffff')).join(''));
 s+=L1(path(hillPath([[-40,300],[160,268],[340,292],[540,262],[700,288],[840,272]]),far));
 if(trees.length)s+=L2(trees.map(t=>tree(...t)).join(''));
 s+=L2(path(hillPath([[-40,372],[260,350],[520,368],[840,358]]),near));
 const R=rng(31);for(let i=0;i<30;i++){const x=R()*800,y=384+R()*110;s+=line(`M${f1(x)} ${f1(y)} l-3 -9 M${f1(x+4)} ${f1(y)} l2 -10`,'#000',2,' opacity=".12"')}
 return s};
const grass=(y=412)=>{let d='';for(let x=0;x<820;x+=14)d+=`L${x} ${y+8} L${x+7} ${y-10} `;return L3(path(`M0 500 ${d}L820 ${y+8} L820 500Z`,'#5aa84e'))};
const room=(o={})=>{const {wall='gLmWall',win=[520,70,200,150,'gLmAft'],sunIn=true}=o;
 let s=`<rect width="800" height="500" fill="url(#${wall})"/>`;
 if(win){const [x,y,w,h,g]=win;s+=`<g data-w="jendela">${L1(piece(`M${x-10} ${y-10} H${x+w+10} V${y+h+10} H${x-10}Z`,'#fff4e2',.22)+`<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="url(#${g})"/>`+(sunIn?circ(x+w*.75,y+h*.7,20,'#ffd23f'):'')+line(`M${x+w/2} ${y} V${y+h} M${x} ${y+h/2} H${x+w}`,'#fff4e2',7))}</g>`}
 s+=L2(path('M0 392 H800 V500 H0Z','#c99868')+path('M0 392 H800 V402 H0Z','#a8774c'));
 s+=[1,2,3,4,5,6,7].map(i=>line(`M${i*110-20} 402 L${i*110-60} 500`,'#b5855a',2.6,' opacity=".8"')).join('');
 return s};
const glue=(x,y,s=1)=>`<g transform="translate(${x} ${y}) scale(${s})"><g data-w="lem">${piece('M-14 0 V-30 H14 V0Z','#fffdf6',.2)}${path('M-15 -38 H15 V-30 H-15Z','#e63946')}${path('M-10 -22 H10 V-12 H-10Z','#e63946',' opacity=".7"')}</g></g>`;
const bamboo=(x,y,s=1)=>`<g transform="translate(${x} ${y}) scale(${s})"><g data-w="bambu">${line('M-80 -6 L80 -18 M-70 4 L90 -4 M-60 -14 L70 -30','#d9b36b',6)}${line('M-20 -9 l0 6 M40 -12 l0 6','#b8913f',2)}</g></g>`;
const paper=(x,y,s=1,c='#ff8a1f')=>`<g transform="translate(${x} ${y}) scale(${s})"><g data-w="kertas">${piece('M-40 -26 L36 -34 L44 0 L-34 6Z','#ffd166',.2)}${piece('M-34 -20 L40 -28 L48 4 L-28 10Z',c,.2)}</g></g>`;
const spool=(x,y,s=1)=>`<g transform="translate(${x} ${y}) scale(${s})"><g data-w="benang">${piece('M-16 0 V-28 H16 V0Z','#8a5a3b',.2)}${path('M-12 -4 V-24 H12 V-4Z','#fffdf6')}${line('M16 -14 Q50 -10 70 -18','#fffdf6',1.6)}</g></g>`;
const trophy=(x,y,s=1)=>`<g transform="translate(${x} ${y}) scale(${s})"><g data-w="piala">${piece('M-18 -60 H18 Q18 -30 0 -26 Q-18 -30 -18 -60Z','#f2c14e',.2)}${line('M-18 -54 q-14 0 -12 12 q2 8 12 6 M18 -54 q14 0 12 12 q-2 8 -12 6','#d29e2c',3)}${path('M-4 -26 H4 V-12 H-4Z M-12 -12 H12 V-4 H-12Z','#d29e2c')}</g></g>`;
const bunting=(y=28)=>{let s=line(`M0 ${y} Q400 ${y+28} 800 ${y}`,'#3a2f3a',1.6);const C=['#e63946','#f2c14e','#3a86d4','#ff8a1f','#ffffff'];for(let i=0;i<17;i++){const x=20+i*47,yy=y+Math.sin(i/16*Math.PI)*14;s+=path(`M${x-12} ${yy} L${x+12} ${yy} L${x} ${yy+22}Z`,C[i%5])}return L1(`<g data-w="bendera">${s}</g>`)};
const crowd=(list)=>`<g opacity=".72">${list.map(([who,x])=>anak({who,x,y:378,s:.48,mood:'happy',fx:'',w:'teman'})).join('')}</g>`;
const lamp=(x,y=0,len=70)=>`<g data-w="lampu">${line(`M${x} ${y} V${y+len}`,'#6b5a4a',3)}${piece(`M${x-34} ${y+len+26} Q${x} ${y+len-14} ${x+34} ${y+len+26}Z`,'#ff8a1f',.22)}<g pointer-events="none" class="pulse">${circ(x,y+len+40,120,'url(#gLmGlow)')}</g></g>`;
const sofaBack=()=>L2(`<g data-w="sofa">${piece('M150 300 Q150 272 180 272 H620 Q650 272 650 300 V380 H150Z','#4f78b0',.25)}</g>`);
const sofaFront=()=>`<g data-w="sofa">${L3(piece('M130 370 Q130 350 160 350 H640 Q670 350 670 370 V420 H130Z','#5d88c4',.25)+piece('M108 330 Q108 308 132 308 Q156 308 156 330 V430 H108Z M644 330 Q644 308 668 308 Q692 308 692 330 V430 H644Z','#4a72aa',.25)+path('M120 430 H680 V440 H120Z','#3a5a8a'))}</g>`;
const living=()=>room({win:null})+`<g data-w="lukisan">${L1(piece('M560 110 H680 V190 H560Z','#fff4e2',.22)+path('M570 120 H670 V180 H570Z','#9fd3f2')+path('M570 180 L610 140 L640 170 L655 155 L670 180Z','#5fa046')+circ(600,135,9,'#ffd23f'))}</g>`+`<g data-w="lampu">${L2(line('M740 380 V160','#6b5a4a',4)+piece('M716 168 L764 168 L754 130 L726 130Z','#ffd166',.22))}<g pointer-events="none" class="pulse">${circ(740,160,110,'url(#gLmGlow)')}</g></g>`+sofaBack();
const steam=(x,y)=>[0,1,2].map(i=>`<g transform="translate(${x+i*14-14} ${y})"><g class="rise" style="animation-delay:${i*.7}s">${line('M0 0 q-4 -6 0 -11 q4 -6 0 -11','#fff',2.5,' opacity=".8"')}</g></g>`).join('');

/* 0. Cover: Raka flies his orange kite over the field. */
S[0]=()=>field({sunAt:[660,80]})+str(291,318,520,152)+kite({x:520,y:150,s:1.05,cls:'sway'})+raka({x:244,y:452,arms:KA,mood:'big'})+birds(600,190)+grain(.6);

/* 1. A kite contest at school. Raka really wants to join. */
S[1]=()=>`<rect width="800" height="500" fill="url(#gLmDay)"/>`+L1(cloud(120,60,.9)+cloud(640,50,.7))
 +L2(`<g data-w="sekolah">${path('M0 156 H800 V430 H0Z','#f3dcb4')+path('M0 128 H800 V160 H0Z','#c8553d')+[40,130].map(x=>piece(`M${x} 200 H${x+70} V286 H${x}Z`,'#fff8ec',.2)+path(`M${x+6} 206 H${x+64} V280 H${x+6}Z`,'#9fd3f2')+line(`M${x+35} 206 V280`,'#fff8ec',4)).join('')+piece('M680 230 H770 V430 H680Z','#8a5a3b',.22)+circ(756,330,5,'#ffd23f')}</g>`)
 +path('M0 424 H800 V500 H0Z','#d9c29a')+line('M0 430 H800','#c4ab80',3)
 +`<g transform="translate(470 196)"><g data-w="poster" class="flap">${piece('M-112 0 H112 V178 H-112Z','#fffdf6',.2)}${path('M-96 -8 h40 v16 h-40Z','#ffe08a',' opacity=".85" transform="rotate(-8 -76 0)"')}${path('M56 -8 h40 v16 h-40Z','#ffe08a',' opacity=".85" transform="rotate(8 76 0)"')}<text x="0" y="40" text-anchor="middle" font-family="Andika,sans-serif" font-weight="700" font-size="30" fill="#e63946">LOMBA</text><text x="0" y="72" text-anchor="middle" font-family="Andika,sans-serif" font-weight="700" font-size="28" fill="#3a7bd5">LAYANGAN</text><g transform="translate(-60 118) scale(.45)">${path(KITE,'#ff8a1f')}${line('M-2 72 q-12 20 4 36','#ff8a1f',5)}</g><text x="22" y="122" text-anchor="middle" font-family="Andika,sans-serif" font-size="16" fill="#4a3f36">Sabtu,</text><text x="22" y="144" text-anchor="middle" font-family="Andika,sans-serif" font-size="16" fill="#4a3f36">di lapangan</text></g></g>`
 +rakaSD({x:260,y:466,arms:[[10,6],[130,150]],mood:'big',turn:.4})+grain(.6);

/* 2. Every afternoon Raka works on his kite (tap: frame, then paper, then tail). */
S[2]=()=>room()+glue(160,452)+raka({x:310,y:452,arms:'hold',mood:'happy',hold:path('M-48 -94 H48 V-87 H-48Z','#d9b36b')})+bamboo(480,440,.8)+paper(600,446,.8)+spool(712,458,.9)
 +`<g transform="translate(520 250)"><g data-w="layangan" id="b2">${path(KITE,'none',' stroke="#b07440" stroke-width="2" stroke-dasharray="6 6" opacity=".7"')}`
 +`<path class="st1" d="M3 -66 L-2 72 M-44 4 L54 -4" stroke="#c9a259" stroke-width="5" stroke-linecap="round" opacity="0"/><path class="st1" d="${KITE}" fill="none" stroke="#fffdf6" stroke-width="1.6" opacity="0"/>`
 +`<path class="st2" d="${KITE}" fill="#ff8a1f" opacity="0"/><path class="st2" d="M3 -66 L54 -4 L-2 72Z" fill="#ffd166" opacity="0"/><path class="st2" d="M3 -66 L-2 72 M-44 4 L54 -4" stroke="#7a5230" stroke-width="3" opacity="0"/>`
 +`<path class="st3" d="M-2 72 q-14 22 5 44 t-4 46" fill="none" stroke="#ff8a1f" stroke-width="3" opacity="0"/><path class="st3" d="M-9 112 l9 5 -9 5z M-8 150 l9 5 -9 5z" fill="#ffd166" opacity="0"/></g></g>`+grain(.6);

/* 3. Sticky fingers, a lopsided kite, but all his own work. */
S[3]=()=>room({win:[520,70,200,150,'gLmAft']})+raka({x:330,y:458,arms:'cheer',mood:'big'})+kite({x:330,y:196,s:.8,r:-10,cls:'wob'})
 +circ(296,330,4,'#fffdf6')+circ(364,330,4,'#fffdf6')+twinkle(230,170,1.2,0)+twinkle(440,150,1,.6)+twinkle(430,260,.8,1.1)+twinkle(240,260,.7,.3)+glue(130,456)+bamboo(600,450,.6)+grain(.6);

/* 4. Contest day. Dimas brings a big shiny dragon kite: "Ayahku yang buat." */
S[4]=()=>field({trees:[],clouds:[[650,110,.8]]})+bunting(28)+crowd([['teman',90],['adik',150],['kiki',630],['besar',700],['teman',750]])
 +dragon(500,206,.78)+dimas({x:500,y:462,arms:'cheer',mood:'big'})+raka({x:260,y:462,arms:'hold',mood:'neutral',turn:.4})+kite({x:262,y:372,s:.55,r:-8})+grain(.6);

/* 5. The dragon flies highest. The judge gives Dimas the cup. Raka claps. */
S[5]=()=>field({clouds:[[200,80,.9],[420,150,.6]]})+str(612,333,590,112)+dragon(590,110,.62)
 +dimas({x:560,y:466,s:.86,arms:'cheer',mood:'big'})+guru({x:668,y:466,s:.8,flip:true,arms:'offer',mood:'happy'})+trophy(618,368,.8)
 +twinkle(560,300,.9,0,'#ffd23f')+twinkle(670,250,.8,.5,'#ff8a1f')+twinkle(520,250,.7,1,'#3a7bd5')
 +raka({x:200,y:476,s:.78,arms:'clasp',mood:'neutral'})+kite({x:120,y:462,s:.4,r:70})+grain(.6);

/* 6. A tight chest. "Itu tidak adil," he whispers. */
S[6]=()=>field({sky:'gLmGrey',tone:'grey',trees:[],clouds:[[400,70,1.7],[150,120,.9]]})+raka({x:380,y:640,s:2.1,mood:'sad',arms:'clasp'})
 +`<g transform="translate(406 330)"><g class="tear">${path('M0 0 Q5 8 0 12 Q-5 8 0 0Z','#7fc4ff')}</g></g>`
 +`<g transform="translate(600 170)"><g data-w="berbisik">${path('M-120 -34 H120 Q150 -34 150 -2 Q150 30 120 30 H-56 L-110 56 L-80 30 H-120 Q-150 30 -150 -2 Q-150 -34 -120 -34Z','#ffffff',' opacity=".92"')}<text x="0" y="8" text-anchor="middle" font-family="Andika,sans-serif" font-size="24" font-style="italic" fill="#4a4f5a">Itu tidak adil…</text></g></g>`+grain(.6);

/* 7. At home Raka won't eat. Ayah sits next to him. */
S[7]=()=>room({wall:'gLmEve',win:[560,60,180,140,'gLmDusk'],sunIn:false})+lamp(400)
 +raka({x:310,y:448,mood:'sad',arms:'table'})+ayah({x:500,y:476,s:.82,mood:'neutral',arms:'table',turn:-.4})
 +`<g data-w="meja">${L3(piece('M110 372 H690 V500 H110Z','#a86b3c',.3)+piece('M100 366 H700 V384 H100Z','#f6efe0',.25))}</g>`
 +`<g transform="translate(310 372)"><g data-w="nasi">${ell(0,0,50,13,'#fff')+path('M-26 -2 Q-22 -26 0 -28 Q22 -26 26 -2Z','#fffdf6')+path('M18 -10 h22 v10 h-22Z','#b07a3a')}</g></g>`+steam(310,352)+path('M530 330 h22 v38 h-22Z','#cfe8f7',' opacity=".85"')+grain(.6);

/* 8. Raka tells it all. Ayah listens to the end: "Iya, itu memang tidak adil." */
S[8]=()=>living()+sofaFront()+raka({x:380,y:352,legs:'sofa',feet:'out',mood:'neutral',turn:.4})+ayah({x:480,y:391,s:1,legs:'sofa',mood:'happy',turn:-.4,arms:[[52,86],[10,6]]})+grain(.6);

/* 9. "What can you still change?" Raka thinks for a long time. */
S[9]=()=>living()+sofaFront()+raka({x:380,y:352,legs:'sofa',feet:'out',mood:'think',arms:'chin'})+ayah({x:490,y:391,s:1,legs:'sofa',mood:'happy',turn:-.4,arms:'clasp'})
 +circ(356,262,6,'#fff')+circ(340,238,10,'#fff')+`<g transform="translate(290 168)"><g data-w="berpikir"><g class="bob">${ell(0,0,78,48,'#fff')+circ(-46,-24,30,'#fff')+circ(40,-28,32,'#fff')}<text x="-22" y="16" text-anchor="middle" font-family="Andika,sans-serif" font-weight="700" font-size="48" fill="#ff8a1f">?</text><text x="24" y="10" text-anchor="middle" font-family="Andika,sans-serif" font-weight="700" font-size="38" fill="#3a7bd5">?</text></g></g></g>`+grain(.6);

/* 10. He writes a letter to Bu Guru. */
S[10]=()=>room({wall:'gLmEve',win:[50,50,170,130,'gLmNight'],sunIn:false})+path('M0 0 H800 V500 H0Z','#1d2340',' opacity=".28"')+circ(190,80,14,'#fff6d0')+circ(80,74,2,'#fff')+circ(120,140,2,'#fff')
 +raka({x:290,y:448,arms:'write',mood:'think',hold:path('M17 -112 h5 v28 h-5Z','#ffc83d',' transform="rotate(28 20 -92)"')})
 +`<g data-w="meja belajar">${L3(piece('M100 368 H520 V388 H100Z','#8a5a3b',.3)+path('M120 388 H500 V500 H120Z','#73492f'))}</g>`
 +`<g data-w="lampu meja">${path('M150 300 h8 v68 h-8Z','#555')+piece('M128 300 L180 300 L166 268 L142 268Z','#3a7bd5',.22)}<g pointer-events="none" class="pulse">${circ(154,320,90,'url(#gLmGlow)')}</g></g>`
 +`<g transform="translate(600 240) rotate(-4)"><g data-w="surat">${piece('M-150 -158 H150 V154 H-150Z','#fffdf6',.25)}${[-102,-52,-12,28].map(y=>line(`M-128 ${y+8}H128`,'#d6e4f5',2)).join('')}${[['Bu Guru yang baik,',-102,-128,'start'],['Tahun depan, bolehkah',-52,-128,'start'],['ada lomba layangan',-12,-128,'start'],['buatan sendiri?',28,-128,'start'],['Salam, Raka',104,128,'end']].map(([t,y,x,a],i)=>`<g class="ln" style="animation-delay:${.3+i*.7}s"><text x="${x}" y="${y}" text-anchor="${a}" font-family="'Patrick Hand',cursive" font-size="27" fill="#2a3d66">${t}</text></g>`).join('')}</g></g>`+grain(.6);

/* 11. Bu Guru reads it: "Ide bagus." Not certain yet, but Raka feels lighter. */
S[11]=()=>`<rect width="800" height="500" fill="url(#gLmWall)"/>`+path('M0 420 H800 V500 H0Z','#d8b98a')
 +`<g data-w="papan tulis">${L1(piece('M70 50 H470 V230 H70Z','#8a5a3b',.25)+path('M80 60 H460 V220 H80Z','#2f4a43'))}<text x="110" y="104" font-family="'Patrick Hand',cursive" font-size="30" fill="#e8efe9">Senin</text>${line('M330 90 L360 124 L332 170 L306 128Z M332 170 q-8 14 4 26','#e8efe9',3)}</g>`
 +L1(piece('M580 60 H750 V210 H580Z','#fff4e2',.22)+'<rect x="590" y="70" width="150" height="130" fill="url(#gLmDay)"/>'+line('M665 70 V200 M590 135 H740','#fff4e2',6))
 +rakaSD({x:320,y:470,mood:'happy',arms:'down'})
 +`<g transform="translate(320 252)"><g class="lift">${ell(0,0,34,14,'#8792a0')+circ(-12,-8,14,'#8792a0')+circ(10,-10,16,'#8792a0')}</g></g>`
 +`<g data-w="meja">${L3(piece('M230 408 H410 V424 H230Z','#b07440',.3)+path('M246 424 H394 V500 H246Z','#a0683a'))}</g>`
 +guru({x:540,y:470,s:.82,arms:'hold',mood:'happy',turn:-.3,hold:`<g data-w="surat">${piece('M-24 -100 H24 V-66 H-24Z','#fff',.2)}${line('M-16 -92h32M-16 -84h28M-16 -76h20','#7d8fb0',2)}</g>`})+grain(.6);

/* 12. That evening Raka flies his lopsided kite. It wobbles… then up, up, up! (tap: pull the string) */
S[12]=()=>field({sky:'gLmSun',tone:'gold',sunAt:[640,330,46],trees:[[720,340,.7,9]],clouds:[[200,90,1],[560,70,.8]]})
 +str(270,304,520,260,'s12')+kite({x:520,y:260,s:.9,id:'k12'})+raka({x:223,y:438,arms:KA,mood:'big'})+birds(360,160)+grain(.6);

/* 13. Dimas sits next to Raka: "Kamu buat sendiri, ya? Aku tidak boleh pegang lem." */
S[13]=()=>field({sky:'gLmAft',trees:[],clouds:[[600,90,.9]]})+str(377,356,240,112)+kite({x:240,y:110,s:.6})
 +raka({x:330,y:450,legs:'sit',arms:KA,mood:'happy'})+dimas({x:460,y:450,legs:'sit',mood:'neutral',turn:-.4,arms:'lap'})+grass(444)+grain(.6);

/* 14. Raka looks at Dimas: "Mau kuajari?" */
S[14]=()=>field({sky:'gLmAft',trees:[],clouds:[[150,80,.9],[620,60,.7]]})
 +raka({x:300,y:490,arms:'give',mood:'happy',turn:.4,hold:`<g data-w="bambu">${path('M48 -150 h8 v84 h-8Z','#d9b36b')}</g>`})+dimas({x:490,y:490,flip:true,arms:'give',mood:'big',turn:.4})
 +grass(432)+glue(380,486,.9)+paper(450,484,.6)+spool(540,492,.7)+twinkle(395,250,1,0)+twinkle(430,210,.8,.7)+grain(.6);

/* 15. The next afternoon: two lopsided kites in the sky. */
S[15]=()=>field({sky:'gLmSun',tone:'dusk',sunAt:[400,380,56],trees:[],clouds:[[150,120,1],[660,90,.9]]})
 +str(353,403,320,142)+str(493,403,480,122)+kite({x:320,y:140,s:.85,cls:'sway'})+kite({x:480,y:120,s:.8,r:10,c:'#3a7bd5',c2:'#9cc9ff',cls:'sway b'})
 +raka({x:330,y:470,s:.5,arms:KA,mood:'big'})+dimas({x:470,y:470,s:.5,arms:KA,mood:'big'})+birds(560,200)+birds(170,230)+grain(.6);

/* 16. Tamat: two kites hang on the bedroom wall at night. */
S[16]=()=>`<rect width="800" height="500" fill="#3a3566"/>`+L1(piece('M290 50 H510 V220 H290Z','#fff4e2',.22)+'<rect x="300" y="60" width="200" height="150" fill="url(#gLmNight)"/>'+line('M400 60 V210 M300 135 H500','#fff4e2',6))+circ(460,96,18,'#fff6d0')+twinkle(340,90,.6,0)+twinkle(380,170,.5,.8)+twinkle(430,140,.4,1.4)
 +path('M0 410 H800 V500 H0Z','#2a2648')+circ(180,140,4,'#8a7a6a')+circ(620,140,4,'#8a7a6a')+kite({x:180,y:220,s:.95,r:-12})+kite({x:620,y:220,s:.9,r:12,c:'#3a7bd5',c2:'#9cc9ff'})+grain(.4);
