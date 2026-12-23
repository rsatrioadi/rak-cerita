/* ---------- Topi Ungu Nenek: pictures ----------
   Nenek's house in the paper-theatre style: a warm wall with a cut-paper border, a window with curtains,
   a wooden floor. Cast in chars.js: Dodi and Nenek are anak(); the hat is topi(); out of it come bebek(),
   sepatu(), kambing() and gurita(). Every hat is data-w="topi", so tapping it shakes it (the book's own
   tap code). Page 15 is the evening. */
const S=[];
const L1=c=>`<g filter="url(#lay1)">${c}</g>`,L2=c=>`<g filter="url(#lay2)">${c}</g>`;
reg('gTpWall','<linearGradient id="gTpWall" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fbe6c4"/><stop offset="1" stop-color="#f2cf9c"/></linearGradient>');
reg('gTpEve','<linearGradient id="gTpEve" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f4bd8e"/><stop offset="1" stop-color="#e8a06c"/></linearGradient>');
reg('gTpSky','<linearGradient id="gTpSky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#6ec2f2"/><stop offset="1" stop-color="#d8f0ff"/></linearGradient>');
reg('gTpDusk','<linearGradient id="gTpDusk" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f08a5d"/><stop offset="1" stop-color="#ffd9a0"/></linearGradient>');
reg('gTpLamp','<radialGradient id="gTpLamp"><stop offset="0" stop-color="#fff3b0" stop-opacity=".8"/><stop offset="1" stop-color="#fff3b0" stop-opacity="0"/></radialGradient>');
const word=(t,x,y,c,sz=34,cls='pulse',d=0)=>`<g transform="translate(${x} ${y})"><g class="${cls}" style="animation-delay:${d}s"><text text-anchor="middle" font-family="Andika,sans-serif" font-weight="700" font-size="${sz}" fill="${c}" stroke="#fff" stroke-width="6" paint-order="stroke">${t}</text></g></g>`;
const blub=(x,y,d=0)=>word('Blub!',x,y,'#8e5bb5',34,'bob',d);
const dodi=o=>anak(Object.assign({who:'dodi'},o));
const nenek=o=>anak(Object.assign({who:'nenek'},o));
/* Dodi wearing the hat: it sits over his eyes; the brim follows his scale */
const dodiHat=(x,y,s)=>topi({x,y:y-150*s,s:.8*s});
/* Nenek wearing the hat */
const nenekHat=(x,y,s,o={})=>topi(Object.assign({x:x+2*s,y:y-240*s,s:.86*s},o));

/* ---------- the house ---------- */
const room=(o={})=>{const {eve=false,win=[560,104],door=null}=o;
 let s=`<rect width="800" height="500" fill="url(#${eve?'gTpEve':'gTpWall'})"/>`;
 /* a cut-paper border under the ceiling */
 let b='M0 0 H800 V46 ';for(let x=800;x>0;x-=40)b+=`Q${x-20} 66 ${x-40} 46 `;s+=L1(path(b+'Z',eve?'#d98a5c':'#e8b77e'));
 s+=[...Array(20)].map((_,i)=>circ(20+i*40,40,4,eve?'#f6c69a':'#fbe0b4')).join('');
 if(win)s+=window_(...win,eve);
 if(door)s+=door;
 /* floor */
 s+=L2(path('M0 392 H800 V500 H0Z','#c99868')+path('M0 392 H800 V402 H0Z','#a8774c'));
 s+=[1,2,3,4,5,6,7].map(i=>line(`M${i*110-20} 402 L${i*110-60} 500`,'#b5855a',2.6,' opacity=".8"')).join('')+line('M0 446 H800','#b5855a',2,' opacity=".5"');
 return s};
const window_=(x,y,eve=false,w=160,h=130)=>`<g data-w="jendela">${L1(piece(`M${x-10} ${y-10} H${x+w+10} V${y+h+10} H${x-10}Z`,'#fff4e2',.22)+`<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="url(#${eve?'gTpDusk':'gTpSky'})"/>`+(eve?circ(x+w*.3,y+h*.7,18,'#fff0a0'):path(`M${x+30} ${y+48} q-12 0 -10 -10 q2 -12 16 -8 q6 -12 20 -6 q12 0 10 12 q10 4 2 12Z`,'#ffffff'))+line(`M${x+w/2} ${y} V${y+h} M${x} ${y+h/2} H${x+w}`,'#fff4e2',7))}${L2(piece(`M${x-24} ${y-16} Q${x+12} ${y+40} ${x-4} ${y+h+20} L${x-30} ${y+h+20} L${x-30} ${y-16}Z M${x+w+24} ${y-16} Q${x+w-12} ${y+40} ${x+w+4} ${y+h+20} L${x+w+30} ${y+h+20} L${x+w+30} ${y-16}Z`,'#e0627a',.25)+line(`M${x-36} ${y-16} H${x+w+36}`,'#8a5a3b',6))}</g>`;
const meja=(x,y,w=280,cloth=true)=>`<g data-w="meja">${L2(piece(`M${x-w/2+18} ${y} H${x-w/2+34} V${y+72} H${x-w/2+18}Z M${x+w/2-34} ${y} H${x+w/2-18} V${y+72} H${x+w/2-34}Z`,'#7a4e2d',.25)+piece(`M${x-w/2} ${y-14} H${x+w/2} V${y+4} H${x-w/2}Z`,'#9a643a',.25)+(cloth?piece(`M${x-w/2-6} ${y-16} H${x+w/2+6} V${y+30} Q${x+w/4} ${y+38} ${x} ${y+30} Q${x-w/4} ${y+38} ${x-w/2-6} ${y+30}Z`,'#fbfbf6',.2)+[...Array(Math.floor(w/40))].map((_,i)=>path(`M${x-w/2+14+i*40} ${y-16} h10 v${44} h-10Z`,'#7fb6e0',' opacity=".7"')).join(''):''))}</g>`;
const pintu=(x,open=true)=>`<g data-w="pintu">${L1(piece(`M${x-70} 140 H${x+70} V394 H${x-70}Z`,'#8a5a3b',.25)+(open?`<rect x="${x-60}" y="150" width="120" height="244" fill="url(#gTpSky)"/>`+path(`M${x-60} 320 Q${x} 300 ${x+60} 316 V394 H${x-60}Z`,'#79bd5c')+path(`M${x-34} 312 q6 -26 12 0Z M${x+20} 306 q6 -22 12 0Z`,'#5fa046')+piece(`M${x+60} 150 L${x+108} 132 V412 L${x+60} 394Z`,'#b07440',.25)+circ(x+98,280,4,'#f2c14e'):path(`M${x-60} 150 H${x+60} V394 H${x-60}Z`,'#b07440')+circ(x+44,280,5,'#f2c14e')))}</g>`;
const keranjang=(x,y,s=1)=>`<g transform="translate(${x} ${y}) scale(${s})"><g data-w="keranjang">${line('M-30 -34 Q0 -72 30 -34','#8a5a3b',5)}${piece('M-36 -36 H36 L28 0 H-28Z','#c8954f',.22)}${line('M-32 -24 H32 M-30 -12 H30','#a8763a',2)}${circ(-12,-40,9,'#e63946')+ell(10,-40,12,7,'#7cc46a')}</g></g>`;
const lampu=(x,s=1)=>`<g data-w="lampu"><g pointer-events="none">${circ(x,130,120,'url(#gTpLamp)')}</g>${line(`M${x} 0 V70`,'#6b4a2e',4)}${piece(`M${x-52} 112 Q${x} 52 ${x+52} 112Z`,'#f2c14e',.22)}${ell(x,114,15,8,'#fff3b0')}</g>`;
const kasur=(x,y)=>`<g transform="translate(${x} ${y})"><g data-w="kasur">${L2(piece('M-160 -130 H-138 V0 H-160Z M140 -70 H158 V0 H140Z','#8a5a3b',.25)+piece('M-150 -64 H150 V-14 H-150Z','#fbfbf6',.2)+piece('M-10 -70 H152 V-12 H-10Z','#3a86d4',.2)+line('M10 -70 V-12 M60 -70 V-12 M110 -70 V-12','#2d6aaa',2,' opacity=".6"')+piece('M-138 -84 H-70 V-62 H-138Z','#f6b6c6',.2))}</g></g>`;
const bak=(x,y)=>`<g transform="translate(${x} ${y})"><g data-w="bak mandi">${L2(piece('M-110 -92 H110 V0 H-110Z','#8fd0ec',.25)+path('M-110 -92 H110 V-76 H-110Z','#d4eef8')+line('M-96 -70 Q-60 -78 -24 -70 T48 -70 T100 -70','#ffffff',3,' opacity=".8"'))}</g></g>`;
const kompor=(x,y)=>`<g transform="translate(${x} ${y})"><g data-w="dapur">${L2(piece('M-90 -104 H90 V0 H-90Z','#dcdfe4',.25)+path('M-90 -112 H90 V-100 H-90Z','#b9bfc6')+circ(-40,-64,9,'#6d6d7a')+circ(40,-64,9,'#6d6d7a')+path('M-30 -140 H30 L24 -112 H-24Z','#5a6270')+line('M-22 -140 Q0 -152 22 -140','#5a6270',3))}</g></g>`;
/* small things */
const apel=(x,y,s=1,bite=false)=>`<g transform="translate(${x} ${y}) scale(${s})"><g data-w="apel">${piece('M0 -18 Q18 -22 20 0 Q20 20 0 20 Q-20 20 -20 0 Q-18 -22 0 -18Z','#e63946',.2)}${ell(-7,-6,4,6,'#fff',' opacity=".35"')}${line('M0 -16 q1 -8 5 -12','#6b4a2e',3)}${path('M4 -24 q10 -6 14 2 q-8 4 -14 -2Z','#4f9a3e')}${bite?path('M20 -6 q-8 4 -6 10 q-6 4 -2 10 l8 0Z','#fbf0d8'):''}</g></g>`;
const sendok=(x,y,r=0,s=1)=>`<g transform="translate(${x} ${y}) rotate(${r}) scale(${s})"><g data-w="sendok">${piece('M0 -48 Q12 -46 12 -30 Q12 -16 0 -16 Q-12 -16 -12 -30 Q-12 -46 0 -48Z','#c9ced6',.2)}${path('M-3 -18 H3 V24 Q3 28 0 28 Q-3 28 -3 24Z','#aeb5bf')}${ell(-4,-36,3,6,'#fff',' opacity=".5"')}</g></g>`;
const bola=(x,y,s=1)=>`<g transform="translate(${x} ${y}) scale(${s})"><g data-w="bola">${piece('M-20 0 A20 20 0 1 1 20 0 A20 20 0 1 1 -20 0Z','#fbfbf6',.2)}${line('M-20 0 Q0 -10 20 0 M0 -20 Q-8 0 0 20','#e63946',4)}</g></g>`;
const kauskaki=(x,y,r=0,c='#3a86d4')=>`<g transform="translate(${x} ${y}) rotate(${r})"><g data-w="kaus kaki">${piece('M-8 -30 H8 V-4 Q26 -4 26 6 Q26 16 8 16 H-8Z',c,.2)}${path('M-8 -30 H8 V-22 H-8Z','#fff')}</g></g>`;
const PC=['#ffc83d','#3a86d4','#e63946','#3fae6a','#8e5bb5','#ff9f1c'];
const pencil=(x,y,r=0,c='#ffc83d',s=1)=>`<g transform="translate(${x} ${y}) rotate(${r}) scale(${s})">${path('M-4 -34 H4 V0 H-4Z',c)}${path('M-4 0 L4 0 L0 10Z','#e8c9a0')}${path('M-1.4 6 L1.4 6 L0 10Z','#2b2220')}${path('M-4 -38 H4 V-34 H-4Z','#f2a7b3')}</g>`;
const pencils=(n,seed,box,cls='')=>{const R=rng(seed);let s='';for(let i=0;i<n;i++){const p=pencil(f1(box[0]+R()*(box[2]-box[0])),f1(box[1]+R()*(box[3]-box[1])),f1(R()*360),PC[i%6]);s+=cls?`<g class="${cls}" style="animation-delay:${f1(-R()*2.6)}s">${p}</g>`:p}return `<g data-w="pensil">${s}</g>`};
const fizz=(x,y)=>`<g class="bob">${line(`M${x-14} ${y} v-24 M${x} ${y-6} v-30 M${x+14} ${y} v-24`,'#8e5bb5',4,' opacity=".6"')}</g>`;
const notes=(x,y)=>word('♪',x,y,'#5b4bc4',44,'bob')+word('♫',x+40,y-30,'#5b4bc4',36,'bob',.5);
const swoosh=(d)=>`<g class="pulse" pointer-events="none">${line(d,'#d6b8f0',10,' stroke-dasharray="4 18"')}</g>`;

/* 0. Cover: everything pops out of the upside-down hat; Dodi cheers. */
S[0]=()=>room()+pencils(12,3,[40,40,760,250])+meja(420,330,300)+topi({x:430,y:318,s:1.05,up:true,sparkle:true})+bebek({x:384,y:226,s:1.05,cls:'bob'})+gurita({x:482,y:200,s:.55,cls:'wob'})
 +dodi({x:190,y:472,s:1.05,mood:'big',arms:'cheer'})+grain(.6);

/* 1. Nenek goes to the market; her hat stays on the table. */
S[1]=()=>room({door:pintu(190)})+meja(570,330,240)+topi({x:570,y:316,s:.9})+nenek({x:214,y:440,s:.9,mood:'happy',arms:'wave',turn:.3})+keranjang(150,446,.9)+grain(.6);

/* 2. Dodi tries the hat on: too big, he can't see a thing. */
S[2]=()=>room()+meja(640,330,200)+dodi({x:360,y:466,s:1.25,mood:'o',arms:'lift'})+dodiHat(360,466,1.25)+word('Hmm?',530,190,'#8e5bb5',34,'bob')+grain(.6);

/* 3. An apple goes in; the hat wobbles (tap: Blub, blub, blub!). */
S[3]=()=>room()+meja(440,330,300)+topi({x:450,y:318,s:1.05,up:true,cls:'shake'})+apel(450,200,1.1)+dodi({x:220,y:472,s:1.05,mood:'o',arms:'reach'})+blub(600,190)+blub(660,240,.5)+grain(.6);

/* 4. Out comes a duck! Kwek, kwek! */
S[4]=()=>room()+meja(440,330,300)+topi({x:450,y:318,s:1.05,up:true,sparkle:true})+bebek({x:450,y:228,s:1.35,cls:'bob'})+dodi({x:210,y:472,s:1.05,mood:'big',arms:'cheer'})+word('Kwek!',620,170,'#ff9f1c',46,'pulse')+grain(.6);

/* 5. A spoon goes in; a pair of boots walks out on its own. */
S[5]=()=>room()+meja(340,330,260)+topi({x:340,y:318,s:1,up:true,sparkle:true})+fizz(340,200)+sendok(340,170,25,1.4)+dodi({x:130,y:474,s:1,mood:'o',arms:'scared'})
 +`<g class="drift">${sepatu({x:620,y:468,s:1.3})}</g>`+grain(.6);

/* 6. A ball goes in; out comes a goat, chewing the tablecloth. */
S[6]=()=>room()+meja(580,330,300)+topi({x:470,y:318,s:.95,up:true,sparkle:true})+fizz(470,200)+bola(470,168,1.2)
 +`<g data-w="taplak">${path('M640 344 Q610 400 560 420 L548 404 Q596 384 622 346Z','#fbfbf6')}</g>`+kambing({x:470,y:472,s:1.15,chew:true})+dodi({x:150,y:474,s:1,mood:'o',arms:'scared'})+grain(.6);

/* 7. Socks go in; out comes an octopus with a sock on every foot. */
S[7]=()=>room()+meja(440,330,300,false)+topi({x:340,y:318,s:.95,up:true,sparkle:true})+gurita({x:500,y:200,s:1.05,socks:true,cls:'bob'})+kauskaki(190,170,-20)+kauskaki(250,128,30,'#e63946')
 +dodi({x:170,y:474,s:1.05,mood:'big',arms:'cheer'})+grain(.6);

/* 8. A pencil goes in; a hundred pencils rain down. */
S[8]=()=>room()+meja(440,330,300,false)+topi({x:440,y:318,s:1.05,up:true,sparkle:true})+pencils(40,7,[20,20,780,360],'fall')+dodi({x:190,y:474,s:1.05,mood:'big',arms:'lift'})+grain(.6);

/* 9. A very busy house: duck in the bath, boots dancing in the kitchen, octopus on the lamp, goat in Nenek's bed. */
S[9]=()=>room({win:null})+lampu(400)+`<g transform="translate(400 164)">${gurita({s:.7,hang:true,socks:true,cls:'flap'})}</g>`+bak(130,470)+bebek({x:124,y:392,s:.8,swim:true,cls:'bob'})
 +kompor(700,402)+sepatu({x:612,y:468,s:.85,cls:'bob'})+word('♪',560,300,'#5b4bc4',40,'bob')+kasur(410,470)+kambing({x:430,y:430,s:.72,sleep:true})+word('Zzz',520,340,'#5b4bc4',30,'rise')
 +pencil(300,470,80)+pencil(560,484,-60,'#3a86d4')+pencil(240,440,20,'#e63946')+grain(.6);

/* 10. The door opens: Nenek is home. */
S[10]=()=>room({win:null,door:pintu(160)})+nenek({x:180,y:440,s:.92,mood:'o',arms:'scared'})+keranjang(110,420,.9)+lampu(500)+`<g transform="translate(500 164)">${gurita({s:.58,hang:true,socks:true})}</g>`
 +kambing({x:560,y:472,s:.8})+bebek({x:706,y:472,s:.75,flip:true})+sepatu({x:400,y:470,s:.7,step:false})+pencil(340,482,70)+pencil(640,488,-40,'#3a86d4')+pencil(300,444,10,'#e63946')+pencil(760,432,40,'#3fae6a')+grain(.6);

/* 11. Dodi shuts his eyes. Nenek laughs and laughs. */
S[11]=()=>room()+dodi({x:230,y:472,s:1.15,mood:'neutral',arms:'eyes'})+nenek({x:520,y:472,s:.95,mood:'big',arms:'belly'})+word('Ha ha ha!',660,170,'#8e5bb5',40,'bob')+grain(.6);

/* 12. Nenek turns the hat over and whistles. */
S[12]=()=>room()+nenek({x:420,y:472,s:.95,mood:'o',arms:'hold'})+topi({x:420,y:404,s:.82,up:true,sparkle:true})+notes(530,190)+dodi({x:180,y:474,s:1,mood:'o'})+grain(.6);

/* 13. Everything flies back into the hat (tap: Blub, blub, blub!). */
S[13]=()=>room()+meja(420,330,300,false)+topi({x:420,y:318,s:1.05,up:true,cls:'shake'})+swoosh('M420 230 Q300 150 380 90 Q460 40 540 120')
 +bebek({x:300,y:200,s:.6,cls:'wob'})+sepatu({x:540,y:160,s:.5,cls:'wob',step:false})+`<g transform="translate(400 100)">${gurita({s:.36,socks:true,cls:'wob'})}</g>`+kambing({x:640,y:250,s:.5})
 +pencil(250,120,40)+pencil(580,86,-30,'#3a86d4')+pencil(680,170,60,'#e63946')+blub(140,200)+blub(700,330,.5)+grain(.6);

/* 14. Only an apple comes out: Dodi's apple. They share it. */
S[14]=()=>room()+meja(560,330,300)+topi({x:640,y:318,s:.9,up:true})+dodi({x:250,y:472,s:1.05,mood:'happy',arms:'hold',hold:apel(0,-96,.8,true)})+nenek({x:420,y:472,s:.92,mood:'happy',arms:'hold',hold:apel(0,-90,.6,true)})+grain(.6);

/* 15. Evening: Nenek wears her hat again. It wobbles. Kwek! */
S[15]=()=>room({eve:true,win:[70,104]})+nenek({x:420,y:472,s:1,mood:'happy',turn:.2})+nenekHat(420,472,1,{cls:'shake',beak:true})+word('Kwek!',600,150,'#ff9f1c',46,'pulse')+dodi({x:640,y:474,s:1,mood:'big',arms:'cheer'})+grain(.6);

/* 16. Tamat: the hat on its hook, a beak peeking out. */
S[16]=()=>room()+line('M400 120 v26','#6b4a2e',6)+circ(400,118,6,'#8a5a3b')+topi({x:400,y:262,s:1.3,beak:true})+word('Kwek!',580,160,'#ff9f1c',40,'pulse')+grain(.6);
