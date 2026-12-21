/* ---------- Batu Bersinar: pictures ----------
   A fairy-tale night forest in the paper-theatre style. The Moon is asleep behind a batik cloud, so the
   forest is dark and the shining stone matters. Cast (chars.js): Cil = kancil with a leaf scarf,
   Lala = lala(). Characters stand at one camera scale per depth (CAST sets their sizes). */
const S=[];
const L1=c=>`<g filter="url(#lay1)">${c}</g>`,L2=c=>`<g filter="url(#lay2)">${c}</g>`,L3=c=>`<g filter="url(#lay3)">${c}</g>`;
const cil=o=>kancil(Object.assign({outfit:'scarf',w:'Cil'},o));
reg('gStone','<radialGradient id="gStone"><stop offset="0" stop-color="#e6fbff" stop-opacity=".9"/><stop offset=".4" stop-color="#9fe6ff" stop-opacity=".35"/><stop offset="1" stop-color="#9fe6ff" stop-opacity="0"/></radialGradient>');
reg('gMush','<radialGradient id="gMush"><stop offset="0" stop-color="#bff3ff" stop-opacity=".55"/><stop offset="1" stop-color="#bff3ff" stop-opacity="0"/></radialGradient>');

/* ---------- props ---------- */
/* The shining stone: a cut crystal with facets; glow = size of its light. */
function stone(x,y,s=1,o={}){const {id='',glow=1,halo=true}=o;
 let g='';
 if(halo&&glow)g+=`<g pointer-events="none">${circ(0,0,86*glow,'url(#gStone)')}</g>`;
 g+=piece('M0 -15 L13 -6 L11 9 L0 15 L-11 9 L-13 -6Z','#c9f6ff',.25);
 g+=path('M0 -15 L13 -6 L0 0Z','#ffffff',' opacity=".85"')+path('M0 0 L11 9 L0 15Z','#7fdcf3',' opacity=".75"')+path('M-13 -6 L0 0 L-11 9Z','#a8ecfb')+path('M0 0 L-11 9 L0 15Z','#8fe0f5');
 g+=line('M0 -15 L13 -6 L11 9 L0 15 L-11 9 L-13 -6Z','#5fc6e4',1.4)+path('M-6 -10 l3 -3 l3 3 l-3 3z','#fff');
 return `<g ${at(x,y,s)}><g${id?` id="${id}"`:''} data-w="batu">${g}</g></g>`}
const stoneLight=(x,y,r=150,o=.8)=>`<g pointer-events="none">${ell(x,y,r,r*.9,'url(#gStone)',` opacity="${o}"`)}</g>`;
const stonePool=(x,y,rx=170,ry=34,o=.7)=>`<g pointer-events="none">${ell(x,y,rx,ry,'url(#gStone)',` opacity="${o}"`)}</g>`;
/* The Moon with a face, cut from pale paper; asleep (closed eyes, a soft snore) or awake and smiling. */
function bulan(x,y,r=40,awake=false){
 let g=`<g pointer-events="none">${circ(0,0,r*(awake?3.2:2.2),'url(#gHalo)',` opacity="${awake?1:.5}"`)}</g>`;
 g+=piece(`M${-r} 0a${r} ${r} 0 1 0 ${2*r} 0a${r} ${r} 0 1 0 ${-2*r} 0Z`,awake?'#fff2c4':'#e6dcb6',.2,2,3);
 g+=circ(r*.42,-r*.42,r*.13,'#000',' opacity=".07"')+circ(-r*.5,r*.42,r*.1,'#000',' opacity=".07"')+circ(r*.1,r*.55,r*.08,'#000',' opacity=".06"');
 const e=r*.32,ey=-r*.06;
 if(awake)g+=ell(-e,ey,r*.07,r*.09,'#3b2f2a')+ell(e,ey,r*.07,r*.09,'#3b2f2a')+line(`M${f1(-r*.28)} ${f1(r*.26)} Q0 ${f1(r*.48)} ${f1(r*.28)} ${f1(r*.26)}`,'#3b2f2a',2.4);
 else g+=line(`M${f1(-e-r*.13)} ${f1(ey)} Q${f1(-e)} ${f1(ey+r*.12)} ${f1(-e+r*.13)} ${f1(ey)} M${f1(e-r*.13)} ${f1(ey)} Q${f1(e)} ${f1(ey+r*.12)} ${f1(e+r*.13)} ${f1(ey)}`,'#5a4c40',2.2)+ell(0,r*.3,r*.07,r*.05,'#5a4c40',' opacity=".8"');
 g+=ell(-r*.55,r*.18,r*.12,r*.08,'#ff9e8a',' opacity=".35"')+ell(r*.55,r*.18,r*.12,r*.08,'#ff9e8a',' opacity=".35"');
 return `<g ${at(x,y,1)}><g data-w="bulan">${g}</g></g>`}
const NIGHTCLOUD=['#2b3770','#34427f','#3f4d8e','#4b5a9c','#5867aa','#6878b8'];
/* Giant mushroom: a pale stalk and a domed cap with faintly glowing spots (too weak to see by). */
function jamur(x,y,s=1,o={}){const {cap='#5a63c9',capD='#434aa4',spot='#bff3ff',seed=1,tilt=0}=o;const R=rng(seed);
 let g=piece('M-10 0 Q-14 -40 -8 -66 L8 -66 Q14 -40 10 0Z','#eee0c2',.25);
 g+=path('M2 -66 L8 -66 Q14 -40 10 0 L4 0 Q8 -36 2 -66Z','#d4c3a0');
 g+=path('M-11 -64 Q0 -58 11 -64 L11 -60 Q0 -54 -11 -60Z','#d4c3a0');
 g+=piece('M-58 -62 Q-56 -120 0 -124 Q56 -120 58 -62 Q30 -54 0 -56 Q-30 -54 -58 -62Z',split(cap,capD,.68),.3,2,3);
 g+=path('M-58 -62 Q-30 -54 0 -56 Q30 -54 58 -62 L56 -58 Q30 -50 0 -52 Q-30 -50 -56 -58Z',capD);
 for(const [sx,sy,sr] of [[-30,-96,8],[6,-108,10],[34,-86,7],[-6,-78,6],[22,-112,5]]){const xx=sx+(R()-.5)*4;g+=circ(xx,sy,sr*2.4,'url(#gMush)')+circ(xx,sy,sr,spot,' opacity=".9"')}
 return `<g ${at(x,y,s,false,tilt)}><g data-w="jamur">${g}</g></g>`}
/* A dark bush: a scalloped clump with a few leaf holes. */
const semak=(x,y,s=1,seed=3,fill='#13303a')=>`<g ${at(x,y,s)}><g data-w="semak">${canopy(0,-40,86,46,seed,{fill,holes:10,leaf:7,nb:13,sh:.35})}</g></g>`;
/* A night tree: trunk and a scalloped crown with leaf holes. */
function pohon(x,y,s=1,seed=4,o={}){const {c='#163844',c2='#112c36',bark='#241d2e'}=o;
 let g=piece('M-12 0 Q-10 -60 -6 -120 L6 -120 Q10 -60 12 0Z',bark,.3);
 g+=canopy(0,-170,96,74,seed,{fill:c,holes:14,leaf:8,sh:.3})+canopy(-30,-140,60,40,seed+7,{fill:c2,holes:8,leaf:7,sh:.3});
 return `<g ${at(x,y,s)}>${g}</g>`}
/* The log Cil and Lala sit on. */
function kayu(x,y,w=320){const h=w/2;
 let g=piece(`M${-h} -30 L${h} -30 Q${h+16} -8 ${h} 14 L${-h} 14 Q${-h-14} -8 ${-h} -30Z`,'#7a4e33',.3,2,4);
 g+=path(`M${-h} -30 L${h} -30 L${h} -20 L${-h} -20Z`,'#946043');
 g+=ell(h,-8,15,22,'#c49a6c')+line(`M${h-8} -8 A8 12 0 1 0 ${h+8} -8 A8 12 0 1 0 ${h-8} -8`,'#946043',2.6)+circ(h,-8,2,'#946043');
 g+=line(`M${-h+40} -2 h70 M${h-150} 6 h56 M${-h+120} -14 h40`,'#5e3a26',3);
 return `<g ${at(x,y,1)}><g data-w="batang kayu">${g}</g></g>`}
/* Cil's home: a round door under the roots of a big tree. */
function rumahCil(x,y){
 let g=piece('M-190 0 Q-180 -190 0 -214 Q180 -190 190 0Z','#2e2534',.3,3,4);
 g+=path(tube(spline([[-236,4],[-170,-40],[-150,-130]],8),t=>14*(1-t*.5)).d,'#2e2534');
 g+=path(tube(spline([[226,4],[166,-60],[150,-150]],8),t=>14*(1-t*.5)).d,'#2e2534');
 g+=`<g id="door15" data-w="pintu">${piece('M-62 0 V-86 A62 62 0 0 1 62 -86 V0Z','#d1562f',.3)}${line('M-62 0 V-86 A62 62 0 0 1 62 -86 V0','#8a3a22',5)}${line('M-20 -6 V-120 M20 -6 V-120','#a8432a',2.4,' opacity=".7"')}${circ(40,-62,6,'#ffd23f')}</g>`;
 g+=`<g data-w="jendela">${circ(110,-112,22,'#ffd98a')}${line('M110 -134 V-90 M88 -112 H132','#2e2534',5)}</g>`;
 return `<g ${at(x,y,1)}>${g}</g>`}
const heartP=id=>`<g transform="translate(-2 -86)"><g id="${id}" class="pulse">${path('M0 7 C-15 -4 -11 -17 0 -9 C11 -17 15 -4 0 7Z','#e63946')}${line('M0 7 C-15 -4 -11 -17 0 -9 C11 -17 15 -4 0 7Z','#fff',1.6)}</g></g>`;
const word=(t,x,y,c,sz=34,cls='pulse',d=0)=>`<g transform="translate(${x} ${y})"><g class="${cls}" style="animation-delay:${d}s"><text text-anchor="middle" font-family="Andika,sans-serif" font-weight="700" font-size="${sz}" fill="${c}" stroke="#1b1f45" stroke-width="5" paint-order="stroke">${t}</text></g></g>`;
const zap=(x,y,s=1)=>`<g ${at(x,y,s)}>${path('M0 -10 L2.6 -2.6 L10 0 L2.6 2.6 L0 10 L-2.6 2.6 L-10 0 L-2.6 -2.6Z','#e6fbff')}</g>`;
const ground=[[-40,446],[160,436],[400,444],[620,436],[840,444]];

/* The forest: night sky, the Moon (asleep behind a mega mendung cloud unless awake), far hills,
   two rows of trees and the mossy ground. dark = how much darker the left side is (Lala's side). */
function hutan(seed,o={}){const {awake=false,mx=640,my=92,dark=0,trees=true}=o;
 let s=nightSky(seed,{n:120,ymax:330,glowX:mx,glowY:my+60,glowO:awake?.5:.25,tr:[[170,70,.6,0],[470,46,.5,-.8],[80,160,.45,-1.6],[760,210,.4,-2.2]]});
 s+=bulan(mx,my,40,awake);
 if(!awake)s+=megaMendung(mx-14,my+52,.78,{cols:NIGHTCLOUD,lobes:[[-62,4,24],[-32,-14,32],[6,-22,36],[44,-10,28],[70,6,20]]});
 s+=L1(path(ridge(seed+3,326,16,7),'#1d2a5c'));
 if(trees)s+=L1(pohon(70,350,.95,seed+5,{c:'#1a3550',c2:'#162d46'})+pohon(300,330,.7,seed+6,{c:'#1a3550',c2:'#162d46'})+pohon(560,336,.75,seed+7,{c:'#1a3550',c2:'#162d46'})+pohon(770,352,1,seed+8,{c:'#1a3550',c2:'#162d46'}));
 s+=L2(path(hillPath([[-40,392],[200,378],[460,390],[700,380],[840,388]]),'#1c3d4a'));
 s+=L3(path(hillPath(ground),'#1f4a48')+fringe(ground,seed+9,'#1f4a48',11,8));
 if(dark){const g=lgrad([[0,'#05081c',.75*dark],[.5,'#05081c',.3*dark],[1,'#05081c',0]],0,0,1,0);s+=defs(g)+`<rect width="800" height="500" fill="url(#${g.id})" pointer-events="none"/>`}
 return s}

/* 0. Cover: Cil and Lala on the log, the stone between them lights both faces */
const sitScene=(awake,seed)=>{let s=hutan(seed,{awake,mx:awake?640:640});
 s+=jamur(110,452,1.25,{seed:2})+jamur(712,448,1.05,{cap:'#c8603a',capD:'#a14a2c',spot:'#ffe6a8',seed:3});
 s+=stonePool(400,452,260,60,.85)+stoneLight(402,330,200,.7);
 s+=kayu(400,446,400);
 s+=lala({x:300,y:416,s:1.45,sit:true,mood:'happy',arms:'pat',fx:'chrNight'});
 s+=cil({x:510,y:416,s:1.45,flip:true,legs:'sit',arms:'lap',mood:awake?'happy':'calm',fx:'chrNight'});
 s+=stone(404,400,1.2,{glow:.45});
 s+=fireflies(seed+11,6,[160,200,640,360]);
 return s+grain(.85)};
S[0]=()=>sitScene(false,7);

/* 1. The night forest wide: big mushrooms, the sleeping Moon behind a cloud, "Zzz". Cil small on the path. */
S[1]=()=>{let s=hutan(11);
 s+=word('Zzz',716,84,'#fff3c4',28,'rise');
 s+=jamur(150,452,1.45,{seed:4})+jamur(624,446,1.1,{seed:5})+jamur(706,458,.7,{cap:'#c8603a',capD:'#a14a2c',spot:'#ffe6a8',seed:6})+jamur(258,460,.6,{seed:7});
 s+=cil({x:420,y:458,s:.78,legs:'walk',mood:'happy',fx:'chrNight'});
 s+=fireflies(13,5,[280,240,560,340]);
 return s+grain(.85)};

/* 2. Cil bends toward a glow in the grass */
S[2]=()=>{let s=hutan(17);
 s+=jamur(96,452,1.25,{seed:8});
 s+=stonePool(510,448,130,26,.9);
 s+=cil({x:340,y:462,s:1.15,mood:'up',arms:'point',look:[1,1],fx:'chrNight'});
 s+=stone(510,442,.9,{glow:1.1})+zap(476,406,.7)+zap(540,416,.5)+zap(514,388,.6);
 s+=fireflies(19,3,[600,220,760,320]);
 return s+grain(.85)};

/* 3. Cil holds the stone up in both hands, light on his face. Tap: the stone sparkles (#sp3). */
S[3]=()=>{let s=hutan(23);
 s+=jamur(118,452,1.25,{seed:9})+jamur(694,450,1,{seed:10});
 s+=stonePool(400,470,200,38,.85)+stoneLight(426,250,170,.8);
 s+=cil({x:392,y:476,s:1.8,mood:'happy',arms:'both',look:[.4,-1.2],fx:'chrNight',hold:stone(4,-150,.85,{glow:.45})});
 s+=`<g id="sp3" opacity="0">${zap(380,170,1.4)}${zap(470,140,1.1)}${zap(500,230,1.2)}${zap(350,250,1)}</g>`;
 return s+grain(.85)};

/* 4. Cil with the stone, ears turned; "Hu, hu" from the dark bushes on the left */
S[4]=()=>{let s=hutan(29,{dark:1});
 s+=semak(130,456,1.35,5)+semak(26,430,1,6);
 s+=stonePool(560,470,140,30,.8)+stoneLight(552,380,110,.7);
 s+=cil({x:572,y:478,s:1.61,flip:true,mood:'scared',ears:-20,arms:'hold',look:[-1,0],fx:'chrNight',hold:stone(6,-84,.8,{glow:.4})});
 s+=word('Hu, hu…',170,296,'#cfe3ff',36,'pulse',0)+word('hu…',104,356,'#cfe3ff',26,'pulse',.6);
 return s+grain(.85)};

/* 5. Lala in the dark between the trees, crying. Cil far right with the stone's light. */
S[5]=()=>{let s=hutan(31,{dark:1});
 s+=semak(70,456,1.05,7);
 s+=lala({x:236,y:472,s:1.67,mood:'sad',tears:true,arms:'down',fx:'chrNight'});
 s+=stonePool(640,470,120,26,.7)+stoneLight(632,392,90,.6);
 s+=cil({x:650,y:470,s:1.05,flip:true,mood:'scared',arms:'hold',look:[-1,0],fx:'chrNight',hold:stone(6,-84,.8,{glow:.4})});
 return s+grain(.85)};

/* 6-7. Lala asks; Cil already has the stone behind his back (its glow peeks out) */
const pair=(cilMood,cls,seed)=>{let s=hutan(seed,{dark:.8});
 s+=semak(64,456,1,8);
 s+=lala({x:272,y:474,s:1.8,mood:'sad',arms:'reach',look:[1,-.6],fx:'chrNight'});
 const back=stone(-34,-84,.75,{glow:1});
 const c=cil({x:548,y:478,s:1.74,flip:true,mood:cilMood,arms:'back',back,look:[-1,0],cls,fx:cls?'':'chrNight'});
 s+=cls?groundShadow(548,478,40)+tinted(c,TINT.night):c;
 return s};
S[6]=()=>pair('shy','',37)+grain(.85);
S[7]=()=>pair('scared','shake',41)+`<g pointer-events="none">${line('M610 290 q12 -10 0 -20 M624 310 q16 -14 0 -30 M470 290 q-12 -10 0 -20 M456 310 q-16 -14 0 -30','#fff',3,' opacity=".7"')}</g>`+grain(.85);

/* 8. Cil close-up, heart thumping on his chest. Tap: "Dag! Dig! Dug!" (#ht8). */
S[8]=()=>{let s=hutan(43,{trees:false});
 s+=cil({x:430,y:610,s:3.1,flip:true,mood:'scared',arms:'back',back:stone(-34,-84,.7,{glow:1}),look:[-.6,0],fx:'chrNight',chest:heartP('ht8')});
 s+=word('Dag!',170,230,'#ff8fa3',40,'pulse',0)+word('Dig!',640,200,'#ff8fa3',40,'pulse',.4)+word('Dug!',190,360,'#ff8fa3',40,'pulse',.8);
 return s+grain(.85)};

/* 9. Lala searching under a dark bush, shivering; Cil behind, watching, glow behind his back */
S[9]=()=>{let s=hutan(47,{dark:1});
 s+=semak(150,462,1.45,9);
 s+=lala({x:290,y:476,s:1.61,flip:true,mood:'sad',arms:'reach',shiver:true,look:[1,.6],fx:'chrNight'});
 s+=cil({x:600,y:478,s:1.55,flip:true,mood:'shy',arms:'back',back:stone(-34,-84,.75,{glow:1}),look:[-1,.4],fx:'chrNight'});
 return s+grain(.85)};

/* 10. Cil looks down at the stone in his hands. Behind him, across the dark, Lala still shivers by the bush. */
S[10]=()=>{let s=hutan(53,{dark:1});
 s+=semak(120,456,1.2,10);
 s+=lala({x:236,y:462,s:.9,flip:true,mood:'sad',arms:'reach',shiver:true,fx:'chrNight'});
 s+=stonePool(560,484,170,34,.8)+stoneLight(560,370,130,.7);
 s+=cil({x:566,y:488,s:1.8,flip:true,mood:'shy',arms:'hold',look:[-.2,1.2],fx:'chrNight',hold:stone(6,-84,.8,{glow:.4})});
 return s+grain(.85)};

/* 11. Cil holds the stone out to Lala. Tap: the stone moves to Lala (#c11a/#c11b, #l11a/#l11b). */
S[11]=()=>{let s=hutan(59);
 s+=stonePool(400,478,240,40,.8)+stoneLight(400,360,200,.6);
 s+=`<g id="l11a">${lala({x:272,y:484,s:1.8,mood:'o',arms:'down',fx:'chrNight'})}</g>`;
 s+=`<g id="l11b" opacity="0">${lala({x:272,y:484,s:1.8,mood:'o',arms:'hug',fx:'chrNight',hold:stone(24,-52,.85,{glow:.4})})}</g>`;
 s+=`<g id="c11a">${cil({x:540,y:486,s:1.74,flip:true,mood:'shy',arms:'offer',fx:'chrNight',hold:stone(46,-94,.8,{glow:.4})})}</g>`;
 s+=`<g id="c11b" opacity="0">${cil({x:540,y:486,s:1.74,flip:true,mood:'shy',arms:'down',fx:'chrNight'})}</g>`;
 return s+grain(.85)};

/* 12. Lala holds the stone, frowning. Cil, head down. */
S[12]=()=>{let s=hutan(61);
 s+=stonePool(330,478,220,40,.8)+stoneLight(300,420,150,.7);
 s+=lala({x:280,y:484,s:1.8,mood:'pout',arms:'hug',look:[0,.6],fx:'chrNight',hold:stone(24,-52,.85,{glow:.4})});
 s+=cil({x:540,y:486,s:1.74,flip:true,mood:'shy',arms:'clasp',look:[0,1.2],fx:'chrNight'});
 return s+grain(.85)};

/* 13. Both in the stone's light. Cil stays next to Lala; a firefly circles, counting the time. */
S[13]=()=>{let s=hutan(67);
 s+=jamur(104,450,1.1,{seed:11})+jamur(708,452,1,{cap:'#c8603a',capD:'#a14a2c',spot:'#ffe6a8',seed:12});
 s+=stonePool(400,478,240,40,.85)+stoneLight(370,410,190,.75);
 s+=lala({x:316,y:484,s:1.8,mood:'neutral',arms:'hug',fx:'chrNight',hold:stone(24,-52,.85,{glow:.4})});
 s+=cil({x:480,y:486,s:1.74,flip:true,mood:'calm',arms:'clasp',fx:'chrNight'});
 s+=`<g transform="translate(400 210)"><g class="orbit">${fireflies(71,1,[0,0,1,1])}</g></g><g transform="translate(330 170)"><g class="orbit b">${fireflies(73,1,[0,0,1,1])}</g></g>`;
 return s+grain(.85)};

/* 14. Lala on the log pats the space beside her; Cil sits. The glow is a circle round both. */
S[14]=()=>{let s=hutan(79);
 s+=jamur(110,450,1.2,{seed:13})+jamur(706,446,1,{seed:14});
 s+=stonePool(400,446,300,90,1)+stoneLight(400,330,220,.8);
 s+=kayu(400,446,400);
 s+=lala({x:300,y:416,s:1.45,sit:true,mood:'big',arms:'pat',fx:'chrNight'});
 s+=cil({x:510,y:416,s:1.45,flip:true,legs:'sit',arms:'lap',mood:'happy',fx:'chrNight'});
 s+=stone(404,400,1.2,{glow:.45});
 s+=fireflies(83,4,[200,200,620,340]);
 return s+grain(.85)};

/* 15. Next night: Lala knocks at Cil's door under the roots, holding the stone. The Moon is awake. Tap the door. */
S[15]=()=>{let s=hutan(89,{awake:true,mx:150,my:96,trees:false});
 s+=L2(pohon(640,250,1.5,91,{c:'#183a4a',c2:'#14303e'}));
 s+=rumahCil(640,440);
 s+=jamur(64,452,.9,{cap:'#c8603a',capD:'#a14a2c',spot:'#ffe6a8',seed:15});
 s+=stonePool(548,470,130,28,.8)+stoneLight(560,400,110,.6);
 s+=lala({x:548,y:476,s:1.4,mood:'big',arms:'knock',fx:'chrNight',hold:stone(-4,-50,.8,{glow:.4})});
 s+=fireflies(97,3,[260,220,760,300]);
 return s+grain(.85)};

/* 16. The end: Cil and Lala on the log under the smiling Moon */
S[16]=()=>sitScene(true,101);
