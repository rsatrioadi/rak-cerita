/* ---------- Giliran Kiki: pictures ----------
   A sunny playground in the paper-theatre style: sky, sun and paper clouds; green hills; a white fence;
   the red swing set in the middle. Cast (anak() in chars.js): Kiki, Ibu, teman, anak besar, adik kecil.
   The swing rocks with SMIL (it has an id, so it stays drawn in the browser); the rider sits on its seat. */
const S=[];
const L1=c=>`<g filter="url(#lay1)">${c}</g>`,L2=c=>`<g filter="url(#lay2)">${c}</g>`,L3=c=>`<g filter="url(#lay3)">${c}</g>`;
const kid=(who,o)=>anak(Object.assign({who},o));
reg('gKiSky','<linearGradient id="gKiSky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#7cc3ef"/><stop offset=".7" stop-color="#cdeefb"/><stop offset="1" stop-color="#eaf8fd"/></linearGradient>');
reg('gKiDusk','<linearGradient id="gKiDusk" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f08a5d"/><stop offset=".6" stop-color="#ffc58f"/><stop offset="1" stop-color="#ffe7c4"/></linearGradient>');
reg('gKiSun','<radialGradient id="gKiSun"><stop offset="0" stop-color="#fff3b0" stop-opacity=".9"/><stop offset="1" stop-color="#fff3b0" stop-opacity="0"/></radialGradient>');
const word=(t,x,y,c,sz=34,cls='pulse',d=0)=>`<g transform="translate(${x} ${y})"><g class="${cls}" style="animation-delay:${d}s"><text text-anchor="middle" font-family="Andika,sans-serif" font-weight="700" font-size="${sz}" fill="${c}" stroke="#fff" stroke-width="6" paint-order="stroke">${t}</text></g></g>`;
const star=(x,y,s=1,d=0,c='#fff6b0')=>`<g transform="translate(${x} ${y}) scale(${s})"><g class="tw" style="animation-delay:${d}s">${path('M0 -10 L2.6 -2.6 L10 0 L2.6 2.6 L0 10 L-2.6 2.6 L-10 0 L-2.6 -2.6Z',c)}</g></g>`;
const heart=(x,y,s=1,d=0)=>`<g transform="translate(${x} ${y}) scale(${s})"><g class="tw" style="animation-delay:${d}s">${path('M0 7 C-15 -4 -11 -17 0 -9 C11 -17 15 -4 0 7Z','#ff8fa3')}</g></g>`;

/* ---------- the playground ---------- */
const cloud=(x,y,s=1)=>`<g transform="translate(${x} ${y}) scale(${s})">${path('M-52 14 Q-62 -6 -38 -12 Q-32 -36 -6 -32 Q8 -50 32 -36 Q56 -38 56 -14 Q74 -6 62 14Z','#ffffff')}${path('M-52 14 Q-10 8 62 14 Q60 18 -50 18Z','#dbeef8')}</g>`;
const sunD=(x,y,r=30)=>`<g pointer-events="none">${circ(x,y,r*3,'url(#gKiSun)')}</g>`+`<g transform="translate(${x} ${y})">${[0,30,60,90,120,150,180,210,240,270,300,330].map(a=>line(`M0 ${-r-8} V${-r-18}`,'#ffd23f',5,` transform="rotate(${a})"`)).join('')}${circ(0,0,r,'#ffd23f')}${circ(-6,-6,r*.55,'#ffe680',' opacity=".7"')}</g>`;
const tree=(x,y,s=1,seed=3)=>`<g transform="translate(${x} ${y}) scale(${s})">${piece('M-8 0 Q-10 -40 -5 -70 L5 -70 Q10 -40 8 0Z','#7a5535',.25)}${canopy(0,-96,62,50,seed,{fill:'#4f9a46',holes:10,leaf:7,sh:.22})}</g>`;
const fence=(y=318)=>{let s=path(`M0 ${y} H800 V${y+7} H0Z M0 ${y+20} H800 V${y+27} H0Z`,'#fffaf0');for(let x=6;x<800;x+=34)s+=path(`M${x} ${y+42} V${y-8} L${x+4} ${y-14} L${x+8} ${y-8} V${y+42}Z`,'#fffaf0');return `<g data-w="pagar">${s}</g>`};
const bench=(x,y,s=1)=>`<g transform="translate(${x} ${y}) scale(${s})"><g data-w="bangku">${piece('M-70 -50 H70 V-38 H-70Z','#b07440',.25)}${piece('M-72 -30 H72 V-18 H-72Z','#c98b55',.25)}${path('M-60 -18 H-52 V0 H-60Z M52 -18 H60 V0 H52Z M-56 -50 H-50 V-30 H-56Z M50 -50 H56 V-30 H50Z','#6b4a32')}</g></g>`;
/* the park: o.dusk for the evening page, o.noFence to open the middle */
const park=(o={})=>{const {dusk=false,sunAt=[90,74]}=o;
 let s=`<rect width="800" height="500" fill="url(#${dusk?'gKiDusk':'gKiSky'})"/>`;
 s+=dusk?`<g pointer-events="none">${circ(640,236,150,'url(#gKiSun)')}</g>`+circ(640,236,44,'#fff0a0'):sunD(sunAt[0],sunAt[1]);
 s+=L1(cloud(280,74,.9)+cloud(640,56,.7)+cloud(470,120,.45));
 s+=L1(path(hillPath([[-40,300],[150,262],[330,286],[520,256],[700,282],[840,268]]),dusk?'#a9b86a':'#a8d98a'));
 s+=L2(path(hillPath([[-40,330],[200,306],[420,322],[640,300],[840,318]]),dusk?'#8fa55c':'#8cc96f'));
 s+=L2(tree(42,350,1.05,5)+tree(756,352,.95,9));
 s+=L2(fence());
 s+=path('M0 360 Q400 348 800 360 V500 H0Z',dusk?'#7d9a4e':'#79bd5c')+path('M0 420 Q400 410 800 422 V500 H0Z',dusk?'#728f46':'#6fb352',' opacity=".8"');
 const R=rng(17);for(let i=0;i<40;i++){const x=R()*800,y=372+R()*120;s+=line(`M${f1(x)} ${f1(y)} l-3 -9 M${f1(x+4)} ${f1(y)} l2 -10`,dusk?'#5f7a3a':'#5fa046',2,' opacity=".6"')}
 return s};
/* the swing set: frame drawn behind, the swing (ropes + seat + rider) rocks from the top bar */
const FX=470,FT=128,FB=440,LEN=200;
const frame=(x=FX,top=FT,bot=FB,s=1)=>`<g data-w="ayunan">${L2(`<g transform="translate(${x} 0)">${line(`M-104 ${top} L-140 ${bot} M-104 ${top} L-72 ${bot} M104 ${top} L72 ${bot} M104 ${top} L140 ${bot}`,'#c8553d',11)}${piece(`M-118 ${top-9} H118 V${top+7} H-118Z`,'#e63946',.2)}</g>`)}</g>`;
const rider=(who,o={})=>kid(who,Object.assign({x:0,y:LEN-6,s:1.05,legs:'swing',arms:[[45,176],[45,176]],fx:'chr'},o));
const swing=(amp=0,dur=2.6,who=null,o={},id='sw')=>{
 const r=who?rider(who,o):'';
 const anim=amp?`<animateTransform attributeName="transform" type="rotate" values="${-amp};${amp};${-amp}" keyTimes="0;.5;1" calcMode="spline" keySplines=".45 0 .55 1;.45 0 .55 1" dur="${dur}s" repeatCount="indefinite"/>`:'';
 return `<g transform="translate(${FX} ${FT+4})"><g id="${id}">${line(`M-33 0 V${LEN}`,'#6d6d7a',3)+line(`M33 0 V${LEN}`,'#6d6d7a',3)}<g data-w="ayunan">${piece(`M-44 ${LEN} H44 V${LEN+10} H-44Z`,'#8a5a3b',.25)}</g>${r}${anim}</g></g>`};
const SW=(amp,dur,who,o)=>frame()+swing(amp,dur,who,o);
/* the angry cloud above Kiki's head (#c6 scales it from its middle) */
const storm=(x,y,s,id='')=>`<g transform="translate(${x} ${y})"><g ${id?`id="${id}" `:''}data-w="marah"><g transform="scale(${s})"><g class="drift">${path('M-54 12 Q-62 -8 -38 -12 Q-30 -36 -4 -30 Q12 -48 34 -32 Q58 -30 54 -6 Q66 8 54 18 Q0 26 -54 12Z','#5d6472')}${path('M-50 14 Q0 22 54 16 Q50 22 -48 20Z','#474d59')}${line('M-4 20 L-14 42 L0 38 L-8 62','#ffd23f',5)}</g></g></g></g>`;
const sandbox=()=>`<g data-w="bak pasir">${piece('M150 400 H650 Q660 400 660 410 V476 Q660 486 650 486 H150 Q140 486 140 476 V410 Q140 400 150 400Z','#b07440',.25)}${path('M158 410 H642 V474 H158Z','#f2d38b')}${line('M200 440 q20 -6 40 0 M520 452 q24 -6 48 0 M330 462 q16 -4 32 0','#e2bd6c',3)}</g>`;
const bucket=(x,y,s=1)=>`<g transform="translate(${x} ${y}) scale(${s})"><g data-w="ember">${piece('M-22 -30 L22 -30 L16 0 L-16 0Z','#3a7bd5',.22)}${path('M-22 -30 L22 -30 L21 -25 L-21 -25Z','#2d5fa8')}${line('M-20 -30 Q0 -56 20 -30','#2d5fa8',3)}</g></g>`;
const castle=(done=true)=>`<g data-w="istana pasir">${path('M-80 0 Q-70 -28 -40 -30 L40 -30 Q70 -28 80 0Z','#e8b960')}${done?`<g>${path('M-56 -78 H-22 V-28 H-56Z M22 -78 H56 V-28 H22Z','#e8b960')}${path('M-18 -100 H18 V-28 H-18Z','#f0c674')}${path('M-56 -86 h8 v8 h-8z M-39 -86 h8 v8 h-8z M22 -86 h8 v8 h-8z M39 -86 h8 v8 h-8z','#e8b960')}${path('M-7 -58 h14 v30 h-14z','#b07440')}${line('M0 -100 V-136','#6b5a4a',3)}${path('M0 -136 L26 -128 L0 -120Z','#e63946')}</g>`:''}</g>`;

/* 0. Cover: Kiki swings high. */
S[0]=()=>park()+SW(24,2.4,'kiki',{mood:'big'})+word('Wiii!',650,190,'#e63946',44,'bob')+grain(.6);

/* 1. Kiki wants the swing; a friend is on it; Ibu on the bench. */
S[1]=()=>park()+bench(116,458,1)+kid('ibu',{x:96,y:470,s:.95,arms:'clasp',mood:'happy',turn:.4,look:[1,0]})
 +SW(16,2.6,'teman',{mood:'big'})+kid('kiki',{x:288,y:476,s:1.15,arms:'pointUp',mood:'big',turn:.5,look:[1,-1]})+grain(.6);

/* 2. Kiki waits and counts. Tap: Satu, dua, tiga. */
S[2]=()=>park()+SW(16,2.6,'teman',{mood:'big'})+kid('kiki',{x:250,y:476,s:1.15,arms:'clasp',mood:'happy',turn:.5,look:[1,-.6]})+grain(.6);

/* 3. The friend gets off: now it's Kiki's turn. */
S[3]=()=>park()+SW(6,2.4)+kid('teman',{x:676,y:472,s:1.05,flip:true,legs:'walk',mood:'happy',arms:'wave'})+kid('kiki',{x:330,y:476,s:1.15,arms:'cheer',mood:'big',turn:.4})+star(420,250,.9,0)+grain(.6);

/* 4. Wus! A big kid dashes past and grabs the swing (#d4 dashes in). */
S[4]=()=>park()+SW(4,1.2)+kid('kiki',{x:200,y:478,s:1.15,mood:'o',arms:'scared',turn:.4})
 +`<g id="d4" class="dash"><g class="zip">${line('M250 330 H320 M240 360 H330 M262 390 H322 M150 345 H230 M170 375 H240','#fff',6)}</g>${kid('besar',{x:410,y:476,s:1.05,legs:'walk',arms:'run',mood:'big',turn:.6,fx:''})}</g>`
 +word('Wus!',306,282,'#3a7bd5',40,'bob')+grain(.6);

/* 5. "Itu giliranku!" Kiki is angry; a storm cloud over her head. The big kid swings. */
S[5]=()=>park()+SW(14,2.6,'besar',{mood:'happy',s:.92})+kid('kiki',{x:224,y:486,s:1.32,mood:'mad',arms:[[20,-30],[20,-30]],turn:.5,look:[1,0]})+storm(224,140,.85)+grain(.6);

/* 6. Kiki stomps: Dug, dug, dug! (#k5 stomps) */
S[6]=()=>park()+`<g transform="translate(400 478)"><g id="k5">${kid('kiki',{s:1.45,mood:'mad',legs:'stomp',arms:[[24,-10],[24,-10]]})}</g></g>`
 +line('M300 488 l-22 6 M292 470 l-22 -4 M500 488 l22 6 M508 470 l22 -4','#8a5a3b',5)
 +word('Dug!',250,430,'#c8553d',36,'pulse',0)+word('Dug!',556,400,'#c8553d',36,'pulse',.5)+word('Dug!',254,330,'#c8553d',30,'pulse',1)+storm(400,108,.8)+grain(.6);

/* 7. Kiki breathes in and out (#k6); the storm (#c6) shrinks with each breath. */
S[7]=()=>park()+`<g transform="translate(400 478)"><g id="k6">${kid('kiki',{s:1.45,mood:'calm',arms:'clasp'})}</g></g>`+storm(400,104,.55,'c6')
 +[0,.8,1.6].map((d,i)=>`<g transform="translate(${452+i*16} ${246-i*8})"><g class="rise" style="animation-delay:${d}s">${line('M0 0 q10 -8 0 -16 q-10 -8 0 -16','#fff',4)}</g></g>`).join('')+grain(.6);

/* 8. Ibu hugs Kiki: "Iya, itu tidak adil." */
S[8]=()=>park()+bench(640,460,1)
 +kid('kiki',{x:360,y:480,s:1.12,mood:'calm',arms:'hug',turn:.5})+kid('ibu',{x:436,y:478,s:1.02,mood:'calm',arms:[[40,-60],[60,-80]],turn:-.6,look:[-1,1],tilt:-8,flip:true})
 +storm(352,196,.3)+heart(296,250,1.1,0)+heart(510,220,.9,.6)+grain(.6);

/* 9. Kiki plays in the sand first. Tap builds the castle (#c8 .st1-.st3). The big kid swings far off. */
S[9]=()=>park()+`<g transform="translate(660 200) scale(.48)">${frame(0,0,280).replace('data-w="ayunan"','data-w="ayunan"')}</g>`+`<g transform="translate(660 200) scale(.48)"><g transform="translate(0 4)"><g id="sw9">${line('M-30 0 V170','#6d6d7a',3)}${line('M30 0 V170','#6d6d7a',3)}${piece('M-40 170 H40 V180 H-40Z','#8a5a3b',.25)}${kid('besar',{x:0,y:164,s:.92,legs:'swing',arms:[[45,176],[45,176]],mood:'happy'})}<animateTransform attributeName="transform" type="rotate" values="-12;12;-12" keyTimes="0;.5;1" calcMode="spline" keySplines=".45 0 .55 1;.45 0 .55 1" dur="2.6s" repeatCount="indefinite"/></g></g></g>`
 +sandbox()+kid('kiki',{x:262,y:470,s:1.12,legs:'squat',arms:'hold',mood:'happy',turn:.5,look:[1,.6]})+bucket(212,472)
 +`<g transform="translate(480 452)"><g id="c8" data-w="istana pasir">${line('M-80 0 Q-70 -24 -40 -26 L40 -26 Q70 -24 80 0','#c99a48',2,' stroke-dasharray="6 6" opacity=".6"')}`
 +`<path class="st1" opacity="0" d="M-80 0 Q-70 -28 -40 -30 L40 -30 Q70 -28 80 0Z" fill="#e8b960"/>`
 +`<g class="st2" opacity="0">${path('M-56 -78 H-22 V-28 H-56Z M22 -78 H56 V-28 H22Z','#e8b960')}${path('M-18 -100 H18 V-28 H-18Z','#f0c674')}${path('M-56 -86 h8 v8 h-8z M-39 -86 h8 v8 h-8z M22 -86 h8 v8 h-8z M39 -86 h8 v8 h-8z','#e8b960')}${path('M-7 -58 h14 v30 h-14z','#b07440')}</g>`
 +`<g class="st3" opacity="0">${line('M0 -100 V-136','#6b5a4a',3)}${path('M0 -136 L26 -128 L0 -120Z','#e63946')}</g></g></g>`+grain(.6);

/* 10. At last the big kid gets off and leaves; the castle stands by the sandbox. */
S[10]=()=>park()+SW(10,2.6)+kid('besar',{x:690,y:474,s:1.0,legs:'walk',mood:'happy',arms:'wave'})
 +`<g transform="translate(150 476)">${castle(true)}</g>`+kid('kiki',{x:276,y:478,s:1.15,mood:'o',turn:.6,look:[1,0]})+grain(.6);

/* 11. The swing is free! Kiki gets on. Wiii! */
S[11]=()=>park()+SW(28,2.1,'kiki',{mood:'big'})+word('Wiii!',650,170,'#e63946',46,'bob')+line('M250 200 q30 -10 60 0 M240 240 q30 -10 60 0','#fff',5)+grain(.6);

/* 12. A little kid is waiting. */
S[12]=()=>park()+SW(9,2.8,'kiki',{mood:'happy',turn:-.4,look:[-1,.6]})+kid('adik',{x:250,y:476,s:1.1,mood:'happy',arms:'clasp',turn:.5,look:[1,-.6]})+grain(.6);

/* 13. Kiki counts as she swings slowly: one, two... ten. */
S[13]=()=>park()+SW(4,3,'kiki',{mood:'calm',turn:-.4})+kid('adik',{x:250,y:476,s:1.1,mood:'happy',arms:'clasp',turn:.5,look:[1,-.6]})+grain(.6);

/* 14. Kiki gets off: "Your turn!" The little kid smiles. So does Kiki. */
S[14]=()=>park()+SW(10,2.8,'adik',{mood:'big',s:1})+kid('kiki',{x:262,y:478,s:1.15,arms:'cheer',mood:'big',turn:.5})+star(380,190,1,0)+star(560,150,.8,.5)+star(320,280,.7,1)+grain(.6);

/* 15. Tamat: evening; Ibu and Kiki go home hand in hand; the little kid waves from the swing. */
S[15]=()=>park({dusk:true})+frame()+swing(3,3.4,'adik',{mood:'big',s:1,arms:[[45,176],[150,172]]})
 +kid('ibu',{x:190,y:478,s:1.02,mood:'happy',arms:[[8,4],[30,10]],turn:.4})+kid('kiki',{x:262,y:480,s:1.05,mood:'big',arms:[[20,20],[8,4]],turn:-.3,flip:true})+grain(.6);
