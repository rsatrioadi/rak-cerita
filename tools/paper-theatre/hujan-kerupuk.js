/* ---------- Hujan Kerupuk: pictures ----------
   Bimo's kampung in the paper-theatre style (houses with red tile roofs, a road, a guava tree) under a sky of
   paper clouds, and the giant's table above the clouds. Cast in chars.js: Bimo, Bu Siti and Pak Darto are
   anak(); raksasa() and kucing() (Si Oyen) are new. Kept for the taps: #cat4 (Si Oyen jumping), #b9 (Bimo in
   the tree), data-w="serbet" on page 12. */
const S=[];
const L1=c=>`<g filter="url(#lay1)">${c}</g>`,L2=c=>`<g filter="url(#lay2)">${c}</g>`,L3=c=>`<g filter="url(#lay3)">${c}</g>`;
reg('gHkDay','<linearGradient id="gHkDay" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#6ec2f2"/><stop offset="1" stop-color="#d8f0ff"/></linearGradient>');
reg('gHkGrey','<linearGradient id="gHkGrey" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#6f7a8c"/><stop offset="1" stop-color="#b9c2cd"/></linearGradient>');
reg('gHkDusk','<linearGradient id="gHkDusk" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f08a5d"/><stop offset="1" stop-color="#ffd59a"/></linearGradient>');
reg('gHkNight','<linearGradient id="gHkNight" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#1c2350"/><stop offset="1" stop-color="#46508f"/></linearGradient>');
reg('gHkGlow','<radialGradient id="gHkGlow"><stop offset="0" stop-color="#ffe7a0" stop-opacity=".85"/><stop offset="1" stop-color="#ffe7a0" stop-opacity="0"/></radialGradient>');
const word=(t,x,y,c,sz=34,cls='pulse',d=0)=>`<g transform="translate(${x} ${y})"><g class="${cls}" style="animation-delay:${d}s"><text text-anchor="middle" font-family="Andika,sans-serif" font-weight="700" font-size="${sz}" fill="${c}" stroke="#fff" stroke-width="6" paint-order="stroke">${t}</text></g></g>`;
const bimo=o=>anak(Object.assign({who:'bimo'},o));
const siti=o=>anak(Object.assign({who:'siti'},o));
const darto=o=>anak(Object.assign({who:'darto'},o));
const oyen=o=>kucing(o);
const spoon=`<g transform="translate(30 -206) rotate(-40)">${piece('M-6 -10 Q-8 -26 0 -28 Q8 -26 6 -10 Q4 -4 0 -4 Q-4 -4 -6 -10Z','#c9ced6',.2)}${path('M-2 -4 H2 V40 H-2Z','#aeb5bf')}</g>`;

/* ---------- things ---------- */
const KRC=['#fff6e0','#f6a07a','#f7a8c8'];
const kerupuk=(x,y,s=1,c='#fff6e0',r=0)=>{let d='';for(let i=0;i<14;i++){const a=i/14*Math.PI*2,a2=(i+.5)/14*Math.PI*2;d+=`${i?'L':'M'}${pt(Math.cos(a)*16,Math.sin(a)*16)} Q${pt(Math.cos(a2)*20,Math.sin(a2)*20)} ${pt(Math.cos((i+1)/14*Math.PI*2)*16,Math.sin((i+1)/14*Math.PI*2)*16)}`}
 return `<g transform="translate(${f1(x)} ${f1(y)}) rotate(${f1(r)}) scale(${s})"><g data-w="kerupuk">${piece(d+'Z',c,.2)}${circ(-5,-4,2,'#e8cf9e',' opacity=".8"')+circ(4,3,2.2,'#e8cf9e',' opacity=".8"')+circ(6,-6,1.6,'#e8cf9e',' opacity=".8"')+circ(-4,7,1.6,'#e8cf9e',' opacity=".8"')}</g></g>`};
const kRain=(n,seed,y0,y1,cls='',box=[20,780])=>{const R=rng(seed);let s='';for(let i=0;i<n;i++){const k=kerupuk(box[0]+R()*(box[1]-box[0]),y0+R()*(y1-y0),.7+R()*.5,KRC[i%3],R()*360);s+=cls?`<g class="${cls}" style="animation-delay:${f1(-R()*2.6)}s">${k}</g>`:k}return s};
const kGround=(n,seed)=>{const R=rng(seed);let s='';for(let i=0;i<n;i++)s+=kerupuk(20+R()*760,448+R()*44,.55+R()*.3,KRC[i%3],R()*360);return s};
const house=(x,y,s=1,wall='#fff8ec',roof='#c8553d')=>`<g transform="translate(${x} ${y}) scale(${s})"><g data-w="rumah">${piece('M-90 -120 H90 V0 H-90Z',wall,.22)}${piece('M-108 -114 L0 -186 L108 -114Z',roof,.22)}${line('M-80 -128 L0 -180 L80 -128','#a8402e',2.4,' opacity=".6"')}${path('M-60 -90 H-20 V-50 H-60Z','#6aa8d8')+line('M-40 -90 V-50 M-60 -70 H-20','#fff8ec',4)}${path('M24 -72 H58 V0 H24Z','#7a4e2d')+circ(52,-36,3,'#f2c14e')}</g></g>`;
const cloudBank=(y=80,c='#7d8796',d='#6b7584')=>{let p=`M0 0 H800 V${y} `;for(let x=800;x>0;x-=100)p+=`Q${x-25} ${y+40} ${x-50} ${y+8} Q${x-75} ${y+46} ${x-100} ${y} `;
 let q=`M0 0 H800 V${y-30} `;for(let x=800;x>0;x-=80)q+=`Q${x-40} ${y+10} ${x-80} ${y-30} `;return L1(path(q+'Z',d))+L2(path(p+'Z',c))};
const floorClouds=(y=420,c='#eef2f7',d='#d4dce6')=>{let p=`M0 500 V${y} `;for(let x=0;x<800;x+=100)p+=`Q${x+25} ${y-40} ${x+50} ${y-6} Q${x+75} ${y-46} ${x+100} ${y} `;return L2(path(p+'V500Z',c)+path(`M0 500 V${y+40} Q400 ${y+20} 800 ${y+40} V500Z`,d))};
const road=(c='#b8a68a')=>path('M0 400 H800 V500 H0Z',c)+path('M0 400 H800 V408 H0Z','#9a8a70')+line('M0 450 H800','#a8967a',2,' opacity=".6"');
/* the kampung: sky, clouds, houses, road. o.dark: rain clouds */
const kampung=(o={})=>{const {sky='gHkGrey',dark=true,houses=true}=o;
 let s=`<rect width="800" height="500" fill="url(#${sky})"/>`;
 if(dark)s+=cloudBank(90);
 if(houses)s+=L2(house(110,402,1)+house(400,402,.95,'#fbe7bd')+house(690,402,1,'#e3f0e0'));
 s+=road();return s};
const skyTop=(g='gHkDay')=>`<rect width="800" height="500" fill="url(#${g})"/>`+L1(path('M70 90 q-14 0 -12 -12 q2 -14 20 -10 q8 -14 24 -6 q14 0 12 14 q12 4 2 14Z M690 70 q-14 0 -12 -12 q2 -14 20 -10 q8 -14 24 -6 q14 0 12 14 q12 4 2 14Z','#ffffff'));
const mejaR=(x,y,w=560)=>`<g data-w="meja raksasa">${L3(piece(`M${x-w/2} ${y-6} H${x+w/2} V${y+16} H${x-w/2}Z`,'#9a643a',.3)+path(`M${x-w/2+40} ${y+16} H${x-w/2+62} V${y+140} H${x-w/2+40}Z M${x+w/2-62} ${y+16} H${x+w/2-40} V${y+140} H${x+w/2-62}Z`,'#7a4e2d'))}</g>`;
const stoples=(x,y,s=1,r=0,spill=false)=>`<g transform="translate(${x} ${y}) rotate(${r}) scale(${s})"><g data-w="stoples">${piece('M-30 -86 H30 V-4 Q30 0 26 0 H-26 Q-30 0 -30 -4Z','#dff2fb',.2)}${kRain(7,9,-74,-14,'',[-20,20]).replace(/data-w="kerupuk"/g,'')}${path('M-30 -86 H30 V0 H-30Z','#ffffff',' opacity=".25"')}${piece('M-34 -100 H34 V-84 H-34Z','#e63946',.2)}</g></g>`;
const kecap=(x,y,s=1)=>`<g transform="translate(${x} ${y}) scale(${s})"><g data-w="kecap">${piece('M-16 0 V-60 Q-16 -76 -6 -84 V-104 H6 V-84 Q16 -76 16 -60 V0Z','#2a1a14',.22)}${path('M-14 -54 H14 V-26 H-14Z','#f2c14e')+path('M-6 -46 H6 V-34 H-6Z','#e63946')}${path('M-7 -110 H7 V-102 H-7Z','#e63946')}</g></g>`;
const piring=(x,y,s=1,o={})=>`<g transform="translate(${x} ${y}) scale(${s})"><g data-w="${o.egg?'nasi dan telur':o.rice?'nasi':'piring'}">${piece('M-48 -8 Q0 -22 48 -8 Q40 4 0 6 Q-40 4 -48 -8Z','#fbfbf6',.22)}${o.rice?piece('M-30 -12 Q-26 -40 0 -42 Q26 -40 30 -12Z','#ffffff',.15)+[[-14,-24],[-2,-32],[10,-22],[-6,-16],[16,-14]].map(([a,b])=>ell(a,b,2.6,1.6,'#e9e4d8')).join(''):''}${o.egg?`<g transform="translate(26 -26)">${path('M-16 0 Q-18 -14 -4 -14 Q8 -20 16 -8 Q20 6 4 8 Q-14 10 -16 0Z','#ffffff')+circ(0,-3,6,'#f6b21a')}</g>`:''}</g></g>`;
const telur=(x,y,s=1)=>`<g transform="translate(${x} ${y}) scale(${s})"><g data-w="telur ceplok">${piece('M-26 0 Q-30 -16 -10 -18 Q8 -26 22 -12 Q32 4 8 8 Q-20 10 -26 0Z','#ffffff',.2)+circ(0,-6,8,'#f6b21a')+circ(-2,-8,2.4,'#fff',' opacity=".6"')}</g></g>`;
const gelas=(x,y,s=1,r=0)=>`<g transform="translate(${x} ${y}) rotate(${r}) scale(${s})"><g data-w="es teh">${line('M8 -70 L18 -104 L30 -108','#e63946',4)}${piece('M-22 -80 H22 L18 0 H-18Z','#c8742f',.2)}${path('M-22 -80 H22 L21 -66 H-21Z','#e8a05a')}${path('M-14 -60 h12 v12 h-12Z M2 -46 h12 v12 h-12Z','#ffffff',' opacity=".55"')}${path('M-22 -80 H22 L18 0 H-18Z','#ffffff',' opacity=".18"')}</g></g>`;
const baskom=(x,y,s=1)=>`<g transform="translate(${x} ${y}) scale(${s})"><g data-w="baskom">${piece('M-46 -26 H46 L34 0 H-34Z','#e63946',.22)}${path('M-48 -30 H48 V-24 H-48Z','#b52833')}${kerupuk(-14,-34,.6)+kerupuk(10,-38,.6,'#f6a07a')}</g></g>`;
const payung=(x,y,s=1)=>`<g transform="translate(${x} ${y}) scale(${s})"><g data-w="payung">${line('M0 40 V-30 M0 40 q0 10 -8 8','#3a2a24',4)}${piece('M-56 -74 Q-28 -40 0 -30 Q28 -40 56 -74 Q28 -60 0 -62 Q-28 -60 -56 -74Z','#3a86d4',.22)}${line('M-56 -74 Q-24 -46 0 -30 M56 -74 Q24 -46 0 -30 M0 -62 V-30','#2d6aaa',1.6)}${kerupuk(-18,-56,.5)+kerupuk(14,-58,.5,'#f7a8c8')}</g></g>`;
const jemuran=(x)=>`<g data-w="jemuran">${line(`M${x-160} 404 V250 M${x+160} 404 V250`,'#6b4a2e',5)}${line(`M${x-160} 256 Q${x} 274 ${x+160} 256`,'#5a5a66',2)}${[[-110,'#3a86d4'],[-50,'#f2c14e'],[10,'#f7a8c8'],[70,'#3fae6a']].map(([dx,c])=>piece(`M${x+dx} 264 h40 l-4 46 h-32Z`,c,.2)).join('')}</g>`;
const jambu=(x,y,s=1)=>`<g transform="translate(${x} ${y}) scale(${s})"><g data-w="pohon jambu">${piece('M-14 0 Q-18 -90 -8 -160 L8 -160 Q18 -90 14 0Z M0 -120 Q30 -150 56 -160 L60 -152 Q34 -140 8 -110Z','#7a5535',.25)}${canopy(0,-200,110,70,11,{fill:'#4f9a46',holes:16,leaf:8,sh:.24})}${[[-60,-200],[-20,-230],[40,-210],[70,-180],[-80,-170],[10,-170]].map(([a,b])=>circ(a,b,8,'#f48aa6')+circ(a-2,b-3,2.4,'#fff',' opacity=".5"')).join('')}</g></g>`;
const serbet=(x,y,s=1,r=0)=>{let c='';for(let i=0;i<8;i++)c+=path(`M${-120+i*30} -80 h15 v160 h-15Z M-120 ${-80+i*20} h240 v10 h-240Z`,'#e14b4b',' opacity=".55"');
 return `<g transform="translate(${x} ${y}) rotate(${r}) scale(${s})"><g data-w="serbet">${piece('M-120 -80 H120 V80 H-120Z','#fff6f0',.22)}${c}</g></g>`};
const lanterns=()=>{let s=line('M0 96 Q200 130 400 104 T800 110','#2a2a3a',2);const C=['#e63946','#f2c14e','#3fae6a','#e63946','#f2c14e','#3fae6a','#e63946'];
 [[60,104],[180,122],[300,118],[420,106],[540,104],[660,112],[760,110]].forEach(([x,y],i)=>{s+=`<g pointer-events="none">${circ(x,y+20,40,'url(#gHkGlow)')}</g>`+piece(`M${x-12} ${y+4} Q${x-16} ${y+20} ${x-12} ${y+36} H${x+12} Q${x+16} ${y+20} ${x+12} ${y+4}Z`,C[i],.2)+path(`M${x-6} ${y} h12 v4 h-12Z M${x-6} ${y+36} h12 v4 h-12Z`,'#2a2a3a')});return `<g data-w="lampion">${s}</g>`};
const puddle=(x,y,r)=>`<g data-w="kecap">${ell(x,y,r,r*.2,'#2a1a14')}${ell(x-r*.3,y-r*.05,r*.3,r*.05,'#6a4a3a',' opacity=".6"')}</g>`;
const spill=(x,y)=>`<g data-w="kecap">${path(`M${x-12} 0 Q${x-20} 120 ${x-6} 240 Q${x+4} 340 ${x-4} 440 L${x+16} 440 Q${x+24} 340 ${x+14} 240 Q${x} 120 ${x+12} 0Z`,'#2a1a14')}${line(`M${x-2} 20 Q${x-8} 140 ${x+4} 260`,'#5a3a2a',3,' opacity=".6"')}</g>`;
const wind=(x,y)=>`<g class="drift">${line(`M${x} ${y} h120 q20 0 20 -14 M${x+30} ${y+20} h140 M${x} ${y+40} h90 q18 0 18 12`,'#ffffff',4,' opacity=".85"')}</g>`;
const drops=(n,seed)=>{const R=rng(seed);let s='';for(let i=0;i<n;i++){const x=20+R()*760,y=40+R()*360;s+=`<g class="fall" style="animation-delay:${f1(-R()*2.6)}s">${path(`M${f1(x)} ${f1(y-8)} Q${f1(x+5)} ${f1(y)} ${f1(x)} ${f1(y+3)} Q${f1(x-5)} ${f1(y)} ${f1(x)} ${f1(y-8)}Z`,'#c8742f')}</g>`}return `<g data-w="es teh">${s}</g>`};

/* 0. Cover: kerupuk rain over the kampung; the giant waves from above the clouds. */
S[0]=()=>kampung({sky:'gHkDay',dark:false})+raksasa({x:560,y:150,s:.32,arms:'wave',mood:'big'})+L2(path('M0 132 Q60 104 120 126 Q180 98 250 124 Q320 96 400 122 Q480 94 560 120 Q640 92 720 118 Q770 102 800 116 V160 Q700 200 600 162 Q500 200 400 164 Q300 204 200 162 Q100 200 0 164Z','#eef2f7'))
 +kRain(22,3,170,380)+bimo({x:300,y:478,s:1.05,mood:'big',arms:'cheer'})+oyen({x:480,y:480,s:1,jump:true,cls:'bob'})+kGround(10,2)+grain(.6);

/* 1. A grey afternoon: everyone takes the washing in; rain is coming. */
S[1]=()=>kampung()+jemuran(560)+siti({x:640,y:472,s:.84,mood:'neutral',arms:'hold'})+bimo({x:280,y:474,s:1.02,mood:'o',look:[0,-1],arms:'down'})+oyen({x:150,y:476,s:.8})+grain(.6);

/* 2. Tuk! Something lands on Bimo's head. He bites it. Kriuk! It's a kerupuk. (tap: Kriuk!) */
S[2]=()=>`<rect width="800" height="500" fill="url(#gHkGrey)"/>`+cloudBank(80)+L2(house(650,432,1.2))+road()
 +bimo({x:360,y:540,s:1.75,mood:'big',arms:'up',hold:kerupuk(26,-170,1.1)})+`<g id="k2">${kerupuk(352,158,1.4)}</g>`+word('Tuk!',220,130,'#5b4bc4',44,'bob')+word('Kriuk!',600,170,'#e63946',48,'pulse')+grain(.6);

/* 3. More and more kerupuk: white, prawn, pink. The roofs are noisy. (tap: Kriuk!) */
S[3]=()=>kampung()+kRain(46,11,40,380)+word('Kriuk!',170,200,'#e63946',40,'bob')+word('kriuk!',420,170,'#e63946',34,'bob',.5)+word('kriuk!',650,210,'#e63946',30,'bob',1)+kGround(16,5)+grain(.6);

/* 4. Bu Siti catches them in a basin, Pak Darto opens his umbrella upside down, Si Oyen jumps (#cat4). */
S[4]=()=>kampung()+kRain(26,13,40,300)+siti({x:170,y:476,s:.86,mood:'big',arms:'lift',hold:baskom(0,-216,.9)})
 +darto({x:610,y:476,s:.82,mood:'happy',arms:'up',hold:payung(30,-196,.95)})+oyen({x:390,y:420,s:1.1,jump:true,cls:'bob',id:'cat4'})+kerupuk(452,316,1)+kGround(12,6)+grain(.6);

/* 5. Above the clouds: a giant eating lunch at a giant table. Bimo looks up. */
S[5]=()=>skyTop()+raksasa({x:400,y:330,s:1,arms:'eat',mood:'happy',hold:spoon})+mejaR(400,330)+stoples(220,324,1)+kecap(310,324,.9)+piring(520,324,1,{rice:true,egg:true})+gelas(630,324,.9)
 +floorClouds(456)+bimo({x:90,y:560,s:.9,mood:'o',look:[0,-1]})+grain(.6);

/* 6. He knocks the jar of kerupuk over. */
S[6]=()=>skyTop()+raksasa({x:400,y:330,s:1,arms:'knock',mood:'o'})+mejaR(400,330)+stoples(150,324,1,-100)+kecap(310,324,.9)+piring(520,324,1,{rice:true,egg:true})+gelas(630,324,.9)
 +floorClouds(456)+kRain(18,17,300,500,'fall',[40,320])+grain(.6);

/* 7. The soy sauce pours down from the sky. Everyone runs under the roofs. */
S[7]=()=>kampung()+spill(470,0)+puddle(480,440,120)+puddle(220,470,60)+puddle(700,462,70)+bimo({x:120,y:472,s:.95,mood:'o',arms:'lift'})+siti({x:300,y:476,s:.78,mood:'o',arms:'lift'})
 +darto({x:680,y:476,s:.74,mood:'o',arms:'lift'})+oyen({x:580,y:480,s:.8,flip:true,mood:'o'})+grain(.6);

/* 8. A plate of rice, then a fried egg: it lands on Pak Darto's head like a hat. */
S[8]=()=>kampung()+puddle(480,440,120)+piring(300,170,1.1,{rice:true})+darto({x:520,y:476,s:.88,mood:'o'})+telur(524,252,1.1)+bimo({x:220,y:476,s:1,mood:'big',arms:'point'})+grain(.6);

/* 9. Bimo climbs the tallest guava tree and shouts (#b9). */
S[9]=()=>kampung()+jambu(470,472,1.3)+`<g id="b9">${bimo({x:470,y:240,s:.8,mood:'big',arms:'cheer'})}</g>`+`<g class="flap">${word('Hoooi!',640,170,'#e63946',40,'bob')}</g>`+grain(.6);

/* 10. The giant leans down until his cloud tilts; Bimo points at the mess. */
S[10]=()=>skyTop()+`<g transform="rotate(-6 400 330)">${raksasa({x:400,y:370,s:1.05,arms:'rest',mood:'o'})}${mejaR(400,370)}${floorClouds(440)}</g>`+jambu(140,640,1)+bimo({x:140,y:430,s:.7,mood:'big',arms:'point'})+grain(.6);

/* 11. His cheeks go red as a sunset. He nods, and takes a giant napkin. */
S[11]=()=>skyTop('gHkDusk')+raksasa({x:400,y:330,s:1,arms:'scratch',mood:'sorry',blush:true})+mejaR(400,330)+serbet(250,300,.55,-8)+floorClouds(456)+grain(.6);

/* 12. Wus! The napkin wipes the kampung clean. (tap the napkin) */
S[12]=()=>kampung({sky:'gHkDay',dark:false})+serbet(400,130,1.5,-10)+`<g data-w="raksasa" filter="url(#chr)">${path(tube(spline([[250,-20],[262,30],[244,58]],8),t=>lerp(26,20,t)).d,'#7cc06a')+circ(244,62,30,'#7cc06a')+path(tube(spline([[560,-20],[566,26],[556,52]],8),t=>lerp(26,20,t)).d,'#7cc06a')+circ(556,58,30,'#7cc06a')}</g>`+wind(80,220)+wind(520,260)
 +darto({x:640,y:476,s:.84,mood:'big',arms:'cheer'})+bimo({x:200,y:476,s:1,mood:'big',arms:'cheer'})+kGround(14,8)+grain(.6);

/* 13. The kerupuk are left: he points at them, then at Bimo's mouth, and winks. */
S[13]=()=>skyTop()+raksasa({x:400,y:340,s:1.05,arms:'point',mood:'wink'})+mejaR(400,340)+floorClouds(462)+kerupuk(300,470,1.2)+kerupuk(560,480,1.2,'#f6a07a')+grain(.6);

/* 14. That night the kampung eats together under lanterns. Si Oyen is full. */
S[14]=()=>`<rect width="800" height="500" fill="url(#gHkNight)"/>`+lanterns()+L2(house(680,402,1,'#e3f0e0'))+road('#8a7a68')
 +`<g data-w="tikar">${piece('M120 402 H540 V448 H120Z','#e8d8b8',.2)}</g>`+piring(200,414,1,{rice:true})+kerupuk(300,406,1.1)+kerupuk(340,400,1,'#f6a07a')+piring(450,414,1,{rice:true})
 +siti({x:150,y:480,s:.76,mood:'happy',arms:'hold'})+darto({x:520,y:480,s:.72,mood:'big',arms:'hold',hold:kerupuk(0,-90,.7)})+bimo({x:330,y:486,s:.9,mood:'big',arms:'hold',hold:kerupuk(0,-96,.7,'#f7a8c8')})
 +oyen({x:660,y:484,s:1,fat:true,mood:'full'})+grain(.6);

/* 15. The giant eats slowly this time. But his iced tea is at the edge of the table… */
S[15]=()=>skyTop('gHkDusk')+raksasa({x:380,y:330,s:1,arms:'eat',mood:'happy',hold:spoon})+mejaR(400,330)+piring(330,324,1,{rice:true})+gelas(650,324,.9,14)+floorClouds(456)+word('?',720,160,'#5b4bc4',56,'bob')+grain(.6);

/* 16. Tes. Tes. Bimo sticks out his tongue. The rain is sweet! (tap: the drops) */
S[16]=()=>kampung({sky:'gHkDay',dark:false})+drops(36,4)+gelas(560,40,.9,150)+bimo({x:380,y:478,s:1.35,mood:'o',look:[0,-1],arms:'cheer',hold:ell(0,-130.4,3.2,4.6,'#e8776b')})+oyen({x:560,y:484,s:1})
 +word('Tes!',200,180,'#c8742f',40,'bob')+word('Tes!',640,230,'#c8742f',32,'bob',.6)+grain(.6);

/* 17. Tamat: Bimo with a kerupuk; the giant waves small from behind a cloud. */
S[17]=()=>`<rect width="800" height="500" fill="url(#gHkDusk)"/>`+L2(house(150,402,1)+house(680,402,1,'#e3f0e0'))+road()+raksasa({x:440,y:130,s:.3,arms:'wave',mood:'big'})
 +L2(path('M360 150 Q370 120 400 128 Q420 100 452 116 Q480 104 500 130 Q530 132 522 158 Z','#ffffff'))+bimo({x:380,y:478,s:1.05,mood:'happy',arms:'hold',hold:kerupuk(0,-96,.8)})+oyen({x:500,y:484,s:1,fat:true,mood:'full'})+grain(.6);
