/* ---------- pages ---------- */
const S=[];
const L1=c=>`<g filter="url(#lay1)">${c}</g>`,L2=c=>`<g filter="url(#lay2)">${c}</g>`,L3=c=>`<g filter="url(#lay3)">${c}</g>`;
const F1=c=>`<g filter="url(#layF1)">${c}</g>`,F2=c=>`<g filter="url(#layF2)">${c}</g>`,F3=c=>`<g filter="url(#layF3)">${c}</g>`;

/* 0. Cover: the night world, the smiling moon, and the four friends */
S[0]=()=>{
 const N=NIGHT;let s=nightSky(7,{n:95,ymax:330,glowX:470,glowY:390,tr:[[236,150,.8,0],[724,64,.8,-1.1],[540,40,.6,-.5],[640,190,.5,-2]]});
 s+=crescent(452,98,30,.30);
 s+=L1(path(ridge(12,338,20,6),N.far)+caveHill({x0:560,peak:[716,282],x1:840,fill:N.far2,mouth:[704,316],ms:.7}));
 s+=L2(path(hillPath([[-40,394],[140,376],[330,390],[520,374],[680,394],[840,382]]),N.mid1));
 const crest=[[-40,446],[120,430],[300,424],[470,434],[640,446],[840,440]];
 s+=L3(path(hillPath(crest),N.near)+fringe(crest,5,N.near,11,8));
 const nc=coil(626,[[128,30,456],[96,24,420]],150,1.55,[[574,334],[576,296]],1,1);
 s+=naga({P:nc.P,dense:true,segs:nc.segs,hx:560,hy:268,hflip:true,hrot:-16,mood:'up',look:[-.7,-.8],wmax:31,fx:'chrNight'});
 s+=owl({x:690,y:400,s:0.97,look:[-.9,-.6],fx:'chrNight'});
 s+=kancil({x:196,y:446,s:1.14,mood:'up',arms:'clasp',look:[.6,-1],fx:'chrNight'});
 s+=tika({x:300,y:440,s:1.12,arms:'clasp',mood:'big',turn:.4,look:[.7,-1.2],tilt:7,fx:'chrNight'});
 s+=L3(banyanFrame({side:-1,x:28,base:470,reachX:300,dip:200}));
 s+=fireflies(11,8,[60,180,420,380]);
 s+=fern(812,516,1,-40,N.fore,3);
 return s+grain(.9)};

/* The naga's cave, lit by a small fire at (fx,fy): the back wall, the night outside the mouth (left), the
   side wall, ceiling and floor. Drawn behind everyone; caveFront() adds the dark edges on top. */
function caveBack(fx,fy,o={}){const {shadow=null}=o;
 const wall=rgrad([[0,'#d08540'],[.22,'#9a5530'],[.55,'#4e2b35'],[1,'#1b1324']],fx,fy-60,560,'userSpaceOnUse');
 let s=defs(wall)+`<rect width="800" height="500" fill="url(#${wall.id})"/>`;
 /* soft rock shapes on the back wall */
 const wr=rgrad([[0,'#b0663a'],[.45,'#5a3233'],[1,'#20172a']],fx,fy-80,520,'userSpaceOnUse');
 s+=defs(wr)+F1(path(rocky([[300,120],[420,96],[560,112],[640,180],[620,280],[540,330],[420,340],[330,300],[290,210]],31,28),`url(#${wr.id})`)+path(rocky([[600,60],[760,40],[840,120],[840,300],[760,330],[680,290],[640,180]],32,24),`url(#${wr.id})`));
 /* outside, seen through the mouth of the cave */
 const out=lgrad([[0,'#141c4a'],[.7,'#33407f'],[1,'#4a5594']]);
 s+=defs(out)+path('M-20 520 L-20 40 L320 40 L320 520Z',`url(#${out.id})`)+starfield(19,30,330,4,[0,40,300,330]);
 s+=path(hillPath([[-40,404],[90,388],[200,398],[330,414]]),'#1d2b55')+path(hillPath([[-40,430],[120,424],[330,436]]),'#172645');
 /* the far right wall */
 const r1=rgrad([[0,'#8c4e30'],[.45,'#4a2b30'],[1,'#1f1624']],fx,fy,420,'userSpaceOnUse');
 s+=defs(r1)+F2(path(rocky([[860,-20],[860,540],[700,540],[742,440],[780,330],[770,210],[716,120],[640,60]],7,18),`url(#${r1.id})`));
 if(shadow)s+=shadow;
 /* the inner edge of the cave mouth */
 s+=F2(path(rocky([[296,40],[360,60],[372,150],[344,250],[350,330],[330,420],[300,452],[286,300],[280,150]],17,14),`url(#${r1.id})`));
 const r2=rgrad([[0,'#6c3c2a'],[.4,'#2f1f29'],[1,'#120d18']],fx,fy,620,'userSpaceOnUse');
 const ceil=x=>54+Math.sin(x/90)*8;
 s+=defs(r2)+F3(path(rocky([[-40,-40],[860,-40],[860,46],[700,62],[540,52],[400,60],[300,66],[220,92],[150,74],[70,70],[20,96],[-40,110]],11,12),`url(#${r2.id})`)+drips(250,760,x=>ceil(x)+4,5,`url(#${r2.id})`,9,30)
  +path(rocky([[-40,540],[-40,452],[30,446],[110,470],[150,540]],13,8),'#140e1a'));
 /* floor with a pool of firelight */
 const fl=rgrad([[0,'#ab6430'],[.35,'#5c3529'],[1,'#1b1421']],fx,fy,360,'userSpaceOnUse');
 s+=defs(fl)+F1(path(rocky([[90,454],[300,446],[460,440],[640,444],[860,458],[860,540],[90,540]],3,6),`url(#${fl.id})`));
 const pool=rgrad([[0,'#ffc673',.55],[.5,'#ff9a3c',.18],[1,'#ff8a2a',0]],.5,.5,.5);
 s+=defs(pool)+ell(fx,fy+8,270,40,`url(#${pool.id})`,' pointer-events="none"');
 return s}
const caveFront=(fx,fy)=>{const vg=rgrad([[0,'#000',0],[.55,'#000',0],[1,'#0a0510',.6]],fx+40,fy-120,560,'userSpaceOnUse');
 return defs(vg)+`<rect width="800" height="500" fill="url(#${vg.id})" pointer-events="none"/>`};
/* Body colours lit by the fire: a radial light centred on the fire. */
function fireLit(fx,fy,r=330){const L=(a,b,c)=>{const g=rgrad([[0,a],[.45,b],[1,c]],fx,fy-20,r,'userSpaceOnUse');return {g,u:`url(#${g.id})`}};
 const P={body:L('#4fb59a','#2b8676','#1c5650'),dark2:L('#3c9a85','#237060','#173f3c'),belly:L('#fff0c4','#e9cf96','#a88f62'),light:L('#8ee0c4','#4fa894','#2d6a60'),fin:L('#ffa060','#ec7a44','#9e4a2c')};
 const fills={},d=[];for(const k in P){fills[k]=P[k].u;d.push(P[k].g)}
 return {fills,defs:defs(...d)}}

/* 9. Inside the cave: a huge naga, curled up and scared, beside a very small fire */
S[9]=()=>{const fx=470,fy=446;
 let s=caveBack(fx,fy,{shadow:nagaShadow({x:584,y:222,s:2.45,op:.74,hump:[46,74,108,46],neck:[[60,58],[44,40],[32,24],[22,12]]})});
 s+=rock(330,466,46,20,'#4a2c2a',3)+rock(392,478,22,10,'#3a2426',8);
 /* the naga, curled up tight, peeking out */
 const nc=coil(634,[[148,32,464],[116,27,426],[82,22,394]],160,2.17,[[573,372],[576,362]],1,1);
 const L=fireLit(fx,fy);s+=L.defs;
 s+=naga({id:'ngCave',P:nc.P,dense:true,segs:nc.segs,hx:556,hy:352,hflip:true,hrot:4,hs:1.12,mood:'scared',look:[-1,.4],wmax:36,fx:'chrCaveL',fills:L.fills});
 s+=campfire(fx,fy,1,{r:330});
 /* Tika and Kancil in the mouth of the cave */
 s+=groundShadow(146,458,34)+tinted(kancil({x:150,y:458,s:0.91,mood:'scared',arms:'scared',cls:'shake',fx:'',look:[1,0]}),TINT.cave);
 s+=tika({x:226,y:460,s:.92,mood:'o',turn:.55,look:[1,0],arms:'clasp',fx:'chrCaveR'});
 return s+caveFront(fx,fy)+grain(.9)};

/* 1. Home, just after the rain: a puddle in the yard shows a night sky full of stars */
S[1]=()=>{const D=DAY;
 let s=skyRect([[0,'#8ea8c6'],[.62,'#c6cfd6'],[1,'#f3dfba']],[120,120,'#fff3d2',.8,300,200]);
 s+=`<g class="pulse" style="animation-duration:5s">${circ(122,112,36,'url(#gHalo)')}</g>`+circ(122,112,22,'#fff1c8',' opacity=".9"');
 s+=megaMendung(170,104,1.05)+`<g class="drift slow">${megaMendung(560,64,.85,{lobes:[[-50,4,22],[-20,-14,30],[16,-18,30],[48,0,22]]})}</g>`;
 /* the neighbours: roofs and treetops far away, pale in the wet air */
 s+=L1(path('M-40 520 L-40 318 Q-10 284 30 300 Q60 262 104 290 L150 290 L196 258 L242 290 Q262 270 290 282 Q320 250 356 276 Q380 262 404 282 L430 300 L470 300 L470 520Z','#a3b2b5')+path('M178 290 L196 276 L214 290Z M226 290 L242 278 L258 290Z','#b99a8e'));
 s+=L1(path('M-40 520 L-40 352 Q20 330 70 346 Q120 326 170 344 Q230 326 280 346 Q340 330 400 350 L470 356 L470 520Z','#7f9a86'));
 s+=rumah(456,392,.94,{drips:true});
 /* the yard: wet earth, a grass verge, shining wet patches */
 const yard=[[-40,382],[160,376],[400,384],[620,394],[840,392]];
 s+=L2(path(hillPath(yard),D.ground)+fringe(yard,4,D.grass,9,7,0,.45));
 s+=ell(560,452,120,14,D.groundL,' opacity=".35"')+ell(140,470,90,10,D.groundL,' opacity=".3"')+ell(250,412,70,7,D.groundD,' opacity=".35"');
 s+=pisang(84,420,1.12,{seed:5});
 s+=genangan(380,448,132,34,nightPool(132,34,3),{seed:7});
 s+=tika({x:232,y:478,s:1.02,mood:'o',turn:.55,look:[1,1],arms:'clasp',tilt:6});
 s+=L3(path('M-40 520 L-40 488 Q60 470 130 492 Q170 500 190 520Z',D.groundD)+fringe([[-40,488],[60,476],[130,490]],6,D.grassD,12,6));
 return s+grain(.8)};

/* 2. Tika touches the water: wusss, the puddle pulls her into the sky */
S[2]=()=>{const D=DAY;
 let s=`<rect width="800" height="500" fill="${D.ground}"/>`;
 /* the edge of the house and the step, top right; banana leaves, top left */
 s+=rock(700,96,34,14,'#8a7462',2)+rock(736,108,16,8,'#7a6553',4)+rock(96,420,26,10,'#8a7462',6)+rock(712,452,30,12,'#806a58',8);
 const leafD='M0 0 Q8 -9 20 -2 Q10 4 0 0Z';
 for(const [lx,ly,la,lc] of [[590,140,20,'#c98b3c'],[630,170,-30,'#a8b65a'],[160,120,60,'#d9a441'],[690,320,10,'#b9733a'],[60,330,-50,'#a8b65a']])s+=`<g transform="translate(${lx} ${ly}) rotate(${la})">${piece(leafD,lc,.25)}${line('M1 0 Q10 -3 19 -2','#7a5a2a',1,' opacity=".6"')}</g>`;
 s+=fringe([[480,-6],[640,10],[840,0]],12,DAY.grass,14,6)+L2(path('M560 -40 L840 -40 L840 40 Q760 20 700 30 Q620 34 560 -40Z',DAY.grassD));
 s+=ell(190,170,120,16,D.groundL,' opacity=".3"')+ell(660,200,90,12,D.groundD,' opacity=".3"')+ell(120,460,110,12,D.groundL,' opacity=".25"');
 s+=`<g transform="translate(-60 260) rotate(28)">${pisang(0,0,1,{seed:9,angles:[-40,-10,20],L0:170})}</g>`;
 /* the big puddle: a window into the night sky, swirling */
 const inner=nightPool(282,86,13)+`<g class="dash">${line('M-240 8 A240 66 0 1 1 236 -6 A196 52 0 1 1 -180 10 A150 40 0 1 1 132 -4 A100 26 0 1 1 -80 6',  '#cfe0ff',3,' stroke-dasharray="14 12" opacity=".7"')}</g>`;
 s+=`<g id="pd2">${genangan(420,402,282,86,inner,{seed:11})}<g id="rp2" transform="translate(420 402)"></g></g>`;
 /* Tika, already sinking in: hair and coat lifting, stars spinning up round her */
 s+=tika({x:420,y:430,s:1.08,rot:-6,mood:'o',arms:'both',hairUp:1,look:[0,-.4]});
 const lip=rgrad([[0,'#33408a'],[1,'#141a4c']],.5,.3,.7),cid='cp'+(++GID);
 s+=defs(lip)+`<clipPath id="${cid}"><rect x="200" y="408" width="440" height="120"/></clipPath><g clip-path="url(#${cid})">${ell(420,404,118,30,`url(#${lip.id})`)}${starfield(41,10,430,2,[330,408,510,430])}</g>${line('M318 410 Q420 440 522 410','#cfe0ff',2.4,' opacity=".7"')}`;
 s+=truntum(330,330,.8,0,'#cfe3ff')+truntum(520,300,.7,-.6,'#cfe3ff')+truntum(476,250,.5,-1.1,'#fff4c8')+truntum(356,236,.45,-.3,'#fff4c8');
 s+=`<g transform="translate(646 206) rotate(-8)"><g class="wob"><text text-anchor="middle" font-family="Andika,sans-serif" font-weight="700" font-size="62" fill="#1d2a5c" opacity=".35" transform="translate(4 6)">Wusss!</text><text text-anchor="middle" font-family="Andika,sans-serif" font-weight="700" font-size="62" fill="#fff8e6" stroke="#2c3f86" stroke-width="2.5" paint-order="stroke">Wusss!</text></g></g>`;
 return s+grain(.8)};

/* 3. A dark hill in the night world: Tika lands, and a kancil comes running */
S[3]=()=>{const N=NIGHT;
 let s=nightSky(11,{n:120,ymax:360,glowX:420,glowY:420,tr:[[640,80,.7,-.4],[120,190,.55,-1.3],[460,60,.5,-2]]});
 s+=L1(path(ridge(21,350,18,6),N.far));
 s+=L2(path(hillPath([[-40,392],[200,380],[420,392],[640,372],[840,366]]),N.mid1));
 const crest=[[-40,454],[160,440],[380,430],[600,410],[840,398]];
 s+=L3(path(hillPath(crest),N.near)+fringe(crest,9,N.near,11,8));
 /* the trail of stars she fell down */
 let tr='';const C=spline([[90,30],[150,200],[230,330],[268,392]],8);C.forEach(([x,y],i)=>{const t=i/C.length;if(i%2)tr+=circ(x+(i%4?5:-5),y,1.4+t*1.6,'#fff4c8',` opacity="${f1(.35+t*.6)}"`);if(i%6===3)tr+=truntum(x-8,y,.3+t*.3,-i*.2)});
 tr=`<g opacity=".9">${line(smooth(C.filter((_,i)=>i%3===0)),'#fff4c8',1.4,' opacity=".25" stroke-dasharray="2 7"')}${tr}</g>`;
 s+=tr+truntum(286,384,.55,-.2)+truntum(222,410,.45,-.9)+truntum(310,420,.4,-1.5);
 s+=tika({x:262,y:448,s:1.04,legs:'sila',arms:'wide',mood:'o',hairUp:.3,turn:.6,look:[1,-.2],fx:'chrNight'});
 s+=speedLines(650,350,1,4,76,3);
 s+=groundShadow(586,432,40)+tinted(kancil({x:584,y:432,s:0.98,flip:true,legs:'run',arms:'run',mood:'scared',cls:'bob',fx:''}),TINT.night);
 s+=fern(-10,520,1.1,40,N.fore,5)+fern(820,520,1,-40,N.fore,7);
 return s+grain(.9)};

/* 4. Under the big beringin the animals huddle; Kancil points at the cave where the naga lives */
S[4]=()=>{const N=NIGHT;
 let s=nightSky(5,{n:100,ymax:320,glowX:640,glowY:380,tr:[[560,60,.6,-.8],[760,140,.5,-1.6]]});
 /* the scary story hangs over the cave like mist: a huge naga that nobody has seen */
 s+=nagaShadow({x:640,y:136,s:1.5,fx:'mist',op:.28,hump:[40,96,110,36]});
 s+=L1(path(ridge(17,350,14,6),N.far)+caveHill({x0:520,peak:[730,244],x1:840,fill:N.far2,mouth:[716,300],ms:.95}));
 s+=L2(path(hillPath([[-40,404],[220,394],[480,410],[700,398],[840,404]]),N.mid1));
 s+=beringin(170,452,1.02,{seed:4});
 const crest=[[-40,456],[200,446],[460,452],[700,458],[840,450]];
 s+=L3(path(hillPath(crest),N.near)+fringe(crest,13,N.near,10,8));
 s+=fireflies(23,7,[40,160,380,360]);
 s+=kukang({x:250,y:456,s:0.91,mood:'scared',arms:'hug',fx:'chrNight'});
 s+=landak({x:318,y:470,s:0.96,mood:'scared',raised:1,fx:'chrNight'});
 s+=katak({x:206,y:474,s:0.97,mood:'scared',fx:'chrNight'});
 s+=kukang({x:392,y:466,s:0.95,flip:true,mood:'scared',arms:'up',look:[1,-1],fx:'chrNight'});
 s+=katak({x:450,y:478,s:0.99,flip:true,mood:'scared',arms:'up',fx:'chrNight'});
 s+=tika({x:510,y:476,s:.98,mood:'worried',turn:.3,look:[.8,-.2],arms:'clasp',fx:'chrNight'});
 s+=kancil({x:604,y:478,s:0.99,flip:true,mood:'scared',arms:[[124,138],[14,-60]],look:[.4,-.2],fx:'chrNight'});
 return s+grain(.9)};

/* 5. Tika looks up: no moon. But who saw the naga take it? Nobody. A big, quiet sky. */
S[5]=()=>{const N=NIGHT;
 let s=nightSky(17,{n:150,ymax:390,glowX:400,glowY:470,glowO:.6,tr:[[180,110,.6,-.3],[600,70,.7,-1.4],[420,210,.5,-.8],[720,240,.45,-2.1],[90,300,.4,-1.7]]});
 s+=L1(path(ridge(33,404,10,7),N.far)+caveHill({x0:600,peak:[760,370],x1:840,base:420,fill:N.far2,mouth:[752,392],ms:.5}));
 s+=`<g opacity=".9">${beringin(54,420,.42,{seed:6,c1:'#1f3c45',c2:'#16303a',c3:'#122833',bark:'#152431'})}</g>`;
 const crest=[[-40,446],[200,438],[420,442],[640,436],[840,444]];
 s+=L3(path(hillPath(crest),N.near)+fringe(crest,15,N.near,10,8));
 s+=tika({x:300,y:452,s:1,arms:'chin',front:'l',mood:'think',turn:.15,look:[.3,-1.4],tilt:-4,fx:'chrNight'});
 s+=kancil({x:420,y:452,s:1.0,flip:true,mood:'neutral',look:[.2,.6],fx:'chrNight'});
 s+=kukang({x:500,y:450,s:0.99,flip:true,mood:'neutral',arms:'hug',look:[-1,.4],fx:'chrNight'});
 s+=landak({x:572,y:452,s:1.0,flip:true,mood:'neutral',fx:'chrNight'});
 s+=katak({x:640,y:456,s:1.01,flip:true,mood:'neutral',fx:'chrNight'});
 s+=kukang({x:700,y:450,s:0.99,flip:true,mood:'neutral',arms:'down',look:[1,.6],fx:'chrNight'});
 return s+grain(.9)};

/* 6. Close up: Kancil scratches his head. He only guessed; he never saw the naga. */
S[6]=()=>{const N=NIGHT;
 let s=nightSky(23,{n:80,ymax:300,glowX:520,glowY:360,glowO:.55,tr:[[700,90,.7,-.6],[120,60,.5,-1.5]]});
 s+=L1(path(ridge(29,330,16,5),N.far));
 s+=L2(path(hillPath([[-40,396],[260,384],[520,396],[840,380]]),N.mid1));
 s+=fireflies(29,5,[480,160,780,330]);
 s+=L3(path('M-40 520 L-40 470 Q200 452 420 466 Q620 478 840 462 L840 520Z',N.near));
 s+=tika({x:190,y:560,s:1.5,mood:'happy',turn:.45,look:[1,-.6],arms:'clasp',fx:'chrNight'});
 s+=kancil({x:470,y:552,s:1.46,mood:'shy',arms:[[10,4],[-140,189]],fx:'chrNight'});
 s+=line('M418 214 q-8 -6 -4 -14 M404 232 q-10 -2 -10 -10 M430 196 q-2 -9 5 -13','#f3dcb6',3,' opacity=".8"');
 s+=landak({x:720,y:500,s:1.27,flip:true,mood:'neutral',fx:'chrNight'});
 return s+grain(.9)};

/* 7. The owl flies down with her notebook: every night she drew the moon, thinner and thinner, then gone */
S[7]=()=>{const N=NIGHT;
 let s=nightSky(29,{n:100,ymax:330,glowX:420,glowY:380,tr:[[620,60,.6,-.4],[760,200,.5,-1.2]]});
 s+=L1(path(ridge(41,372,14,6),N.far));
 s+=L2(path(hillPath([[-40,418],[240,408],[520,420],[840,410]]),N.mid1));
 /* a beringin branch reaching in from the top left, where the owl was sitting */
 s+=L3(piece(tube(spline([[-40,70],[120,92],[250,118],[330,132]],8),t=>16*(1-t*.6)).d,'#1b2a2b',.35,3,4)+canopy(60,40,150,70,44,{fill:'#123a32',holes:24,leaf:9,sh:.3})+canopy(230,74,90,40,45,{fill:'#163f36',holes:14,leaf:8,sh:.3}));
 const crest=[[-40,458],[200,450],[420,456],[640,448],[840,456]];
 s+=L3(path(hillPath(crest),N.near)+fringe(crest,19,N.near,10,8));
 /* a flat rock with the notebook open on it */
 s+=L2(path(rocky([[300,470],[310,430],[400,418],[520,424],[548,446],[540,474]],51,8),'#3b4660'));
 s+=buku(424,400,.56,owlPage(),'',{rot:-3});
 s+=`<g transform="translate(424 186)"><g class="bob">${owl({x:0,y:0,s:1.0,wings:'open',look:[0,.8],fx:'chrNight'})}</g></g>`;
 s+=tika({x:176,y:476,s:1,mood:'o',turn:.5,look:[1,-1.2],tilt:-6,arms:'clasp',fx:'chrNight'});
 s+=kancil({x:666,y:476,s:1.0,flip:true,mood:'up',look:[.6,-1],arms:'clasp',fx:'chrNight'});
 return s+grain(.9)};

/* 8. Up the hill to the naga's cave, slowly; Kancil's legs are shaking. Puppets on a lit screen. */
S[8]=()=>{const N=NIGHT;
 let s=nightSky(31,{n:110,ymax:300,glowX:520,glowY:300,glowO:.9,top:'#0d1238',mid:'#2a3574',low:'#7c80c4',tr:[[140,70,.6,-.7],[330,130,.5,-1.8]]});
 s+=`<g class="pulse" pointer-events="none">${ell(700,196,130,90,'url(#gFireGlow)',' opacity=".55"')}</g>`;
 const ridgeP=[[-40,470],[120,446],[300,396],[470,330],[600,262],[700,214],[780,190],[840,186]];
 s+=L1(path(hillPath([[-40,440],[260,420],[560,412],[840,400]]),'#2c3672'));
 s+=path(hillPath(ridgeP),'#120f24')+fringe(ridgeP,23,'#120f24',9,7,0,.82);
 /* the cave mouth at the top, with the little fire inside */
 s+=`<g data-w="gua"><g transform="translate(718 214)">${path('M-30 6 Q-32 -24 -12 -34 Q4 -40 16 -30 Q32 -18 30 6Z','#05040a')}${ell(0,0,12,7,'#ff9a3c',' opacity=".9"')}${ell(0,0,5,3.4,'#ffe2a0')}</g></g>`;
 const silh={fx:''},Y=x=>yAt(ridgeP,x)+3,K='#120f24';
 s+=`<g transform="translate(626 150)"><g class="bob">${flat(owl({x:0,y:0,s:.5,wings:'open',...silh}),K)}</g></g>`;
 s+=flat(tika({x:540,y:Y(540),s:.62,legs:'walk',arms:'wave',turn:.5,rot:-8,...silh}),K);
 s+=flat(kancil({x:460,y:Y(460),s:.64,mood:'scared',arms:'clasp',rot:-6,cls:'shake',...silh}),K);
 s+=flat(kukang({x:392,y:Y(392),s:.5,rot:-8,...silh})+landak({x:332,y:Y(332),s:.48,rot:-10,...silh})+katak({x:278,y:Y(278),s:.5,rot:-10,...silh})+kukang({x:222,y:Y(222),s:.44,arms:'hug',...silh}),K);
 s+=fern(-20,520,1.2,50,'#0a0816',9)+fern(840,520,1.1,-30,'#0a0816',11);
 return s+grain(.9)};

/* 10. The naga did not steal the moon; it misses the moon too. Kancil says sorry; the naga nods and smiles. */
S[10]=()=>{const fx=420,fy=452;
 let s=caveBack(fx,fy,{shadow:`<g opacity=".4">${nagaShadow({x:640,y:170,s:1.7,op:.8,hump:[10,150,120,40],neck:[[40,120],[44,80],[34,40],[22,12]]})}</g>`});
 s+=rock(300,472,40,16,'#4a2c2a',5);
 const L=fireLit(fx,fy);s+=L.defs;
 /* the coil ends at its front left, already heading up, so the neck rises out of it in one S-curve */
 const nc=coil(664,[[138,30,468],[102,25,430]],150,1.0,[[552,392],[570,336]],1,1);
 s+=naga({P:nc.P,dense:true,segs:nc.segs,noHead:true,nape:nagaNape(588,280,-14,1.1,true),wmax:34,fx:'chrCaveL',fills:L.fills});
 s+=`<g transform="translate(588 280) rotate(-14) scale(-1.1 1.1)"><g data-w="Naga" class="nod">${tinted(nagaHead({mood:'happy',look:[-1,.6]}),TINT.cave)}</g></g>`;
 s+=campfire(fx,fy,.9,{r:300});
 s+=tika({x:150,y:470,s:.96,mood:'happy',turn:.5,look:[1,0],arms:'clasp',fx:'chrCaveR'});
 s+=kancil({x:290,y:468,s:0.95,mood:'shy',arms:'bow',fx:'chrCaveR'});
 return s+caveFront(fx,fy)+grain(.9)};

/* 11. So where did the moon go? Nobody knows yet. But they can wait and watch. Everyone sits on the hilltop. */
S[11]=()=>{const N=NIGHT;
 let s=nightSky(37,{n:170,ymax:400,glowX:400,glowY:470,glowO:.55,tr:[[150,90,.6,-.3],[420,50,.7,-1.1],[640,130,.55,-1.9],[300,230,.45,-.7],[740,280,.4,-2.4]]});
 s+=L1(path(ridge(43,410,6,8),N.far));
 const top=[[-40,446],[200,438],[440,440],[640,436],[840,442]];
 s+=L2(path(hillPath(top),N.near)+fringe(top,25,N.near,9,8));
 /* the cave behind them, on the right */
 s+=L1(path(rocky([[700,440],[716,392],[760,370],[840,372],[840,450]],61,10),'#1a2440'))+`<g transform="translate(776 420) scale(.7)">${path('M-22 6 Q-24 -16 -10 -24 Q2 -30 12 -22 Q24 -12 22 6Z','#08070e')}<g class="pulse">${ell(0,2,7,5,'#ff9a3c',' opacity=".8"')}</g></g>`;
 s+=fireflies(37,5,[100,300,700,420]);
 /* the naga lies along the hilltop, chin on the grass, looking up; the owl sits on its back */
 s+=naga({P:[[900,470],[846,440],[790,462],[732,436],[680,452],[650,440]],hx:622,hy:424,hflip:true,hrot:-10,hs:.9,mood:'up',look:[-.4,-1],wmax:28,fx:'chrNight'});
 s+=owl({x:762,y:420,s:0.89,look:[-.4,-1],fx:'chrNight'});
 s+=katak({x:150,y:452,s:1.0,mood:'neutral',fx:'chrNight'});
 s+=kukang({x:212,y:448,s:0.99,mood:'neutral',arms:'hug',look:[.5,-1],fx:'chrNight'});
 s+=tika({x:320,y:452,s:1,legs:'sila',arms:'chin',front:'l',mood:'think',turn:.2,look:[.4,-1.4],tilt:-5,fx:'chrNight'});
 s+=kancil({x:440,y:446,s:0.98,legs:'sit',mood:'up',look:[.3,-1],arms:'clasp',fx:'chrNight'});
 s+=landak({x:520,y:452,s:1.0,mood:'neutral',fx:'chrNight'});
 return s+grain(.9)};

/* 12. The first night, dark. The second night, still dark. They keep waiting together, warm by the naga's fire. */
S[12]=()=>{const N=NIGHT,fx=400,fy=420;
 let s=nightSky(41,{n:110,ymax:340,glowX:400,glowY:420,glowO:.4,tr:[[160,80,.55,-.5],[640,60,.6,-1.3]]});
 s+=L1(path(ridge(47,360,12,6),N.far));
 const top=[[-40,420],[200,410],[600,414],[840,420]];
 s+=L2(path(hillPath(top),'#1b2f3a'));
 s+=`<g pointer-events="none">${ell(fx,fy-20,330,200,'url(#gFireGlow)',' opacity=".7"')}</g>`;
 /* the naga, curled round the back of the fire like a sofa */
 const P=[];for(let a=28;a>=-208;a-=6){P.push([fx+Math.cos(rad(a))*292,fy+30+Math.sin(rad(a))*84])}
 /* the head sits at the left end, turned back towards the fire: carry the neck into it */
 const hX=fx-292*Math.cos(rad(20))-30,hY=fy+28-74*Math.sin(rad(-20))-20;
 P.push(...nagaJoin(P,nagaNape(hX,hY,-8,1,false),true).P.slice(P.length));
 const L=fireLit(fx,fy+10,360);s+=L.defs;
 s+=`<g filter="url(#chr)" data-w="Naga">${nagaBody(P,{wtail:4,dense:true,fills:L.fills,segs:[{a:0,b:1,side:1,fins:true,belly:true,joint:false,bw:.32}],wmax:40})}</g>`;
 /* the owl on the naga's back, drawing two empty nights */
 const note=`<g transform="translate(0 -18)">${buku(0,0,.2,mphase(-60,-30,26,0,'#f2c443',3)+mphase(-60,40,26,0,'#f2c443',4),'',{w:'buku catatan'})}</g>`;
 s+=owl({x:410,y:318,s:0.92,fx:'chrFireL',hold:note,mood:'calm'});
 s+=`<g transform="translate(${fx-292*Math.cos(rad(20))-30} ${fy+28-74*Math.sin(rad(-20))-20})">${`<g transform="scale(-1 1) rotate(-8)">${nagaHead({mood:'calm'})}</g>`}</g>`.replace('<g transform="scale(-1 1)','<g filter="url(#chrFireL)" data-w="Naga"><g transform="scale(1 1)')+'</g>';
 s+=campfire(fx,fy+14,.78,{r:260});
 s+=tika({x:262,y:446,s:.92,legs:'sila',arms:'sit',mood:'calm',turn:.4,look:[1,0],fx:'chrFireR'});
 s+=kukang({x:186,y:448,s:0.93,mood:'calm',arms:'hug',fx:'chrFireR'});
 s+=katak({x:328,y:462,s:0.97,mood:'calm',fx:'chrFireR'});
 s+=kancil({x:540,y:442,s:0.91,flip:true,legs:'sit',mood:'calm',arms:'clasp',fx:'chrFireL'});
 s+=landak({x:470,y:462,s:0.97,flip:true,mood:'calm',fx:'chrFireL'});
 return s+grain(.9)};

/* 13. The third night: the owl looks up. A thin line at the edge of the sky, like a smile. The moon is back! */
S[13]=()=>{
 let s=skyRect([[0,'#0e1540'],[.5,'#27306e'],[.78,'#6a5f9e'],[1,'#e89a6c']],[610,470,'#ffb27a',.75,420,170]);
 s+=starfield(43,90,300,6);
 s+=truntum(140,80,.55,-.4)+truntum(400,50,.6,-1.2)+truntum(700,90,.5,-2);
 s+=crescent(600,330,26,.28,{tilt:0});
 s+=L1(path(hillPath([[-40,392],[160,380],[380,396],[560,388],[700,396],[840,386]]),'#3a3466'));
 s+=L2(path(hillPath([[-40,416],[240,404],[480,414],[700,404],[840,412]]),'#252552'));
 const top=[[-40,452],[160,444],[380,450],[560,458],[840,466]];
 s+=L3(path(hillPath(top),'#15283a')+fringe(top,29,'#15283a',10,8));
 const f='chrDuskR';
 s+=naga({P:[[-60,470],[-10,452],[30,440],[60,400],[70,360]],hx:92,hy:330,hrot:-20,hs:.95,mood:'joy',look:[1,-.5],wmax:28,fx:f});
 s+=rock(168,452,54,22,'#2a2f52',7)+owl({x:166,y:404,s:0.85,wings:'point',look:[1,-.4],fx:f});
 s+=kukang({x:226,y:448,s:0.99,mood:'happy',arms:'up',look:[1,-1],fx:f});
 s+=tika({x:310,y:452,s:1,arms:'cheer',legs:'jump',mood:'big',turn:.5,look:[1,-1],fx:f});
 s+=kancil({x:410,y:452,s:1.0,arms:'cheer',mood:'up',look:[1,-1],fx:f});
 s+=katak({x:480,y:458,s:1.02,arms:'up',mood:'joy',fx:f});
 s+=landak({x:536,y:462,s:1.03,mood:'happy',raised:.5,fx:f});
 return s+grain(.9)};

/* 14. The notebook up close: thinner, gone, then back again. Maybe the moon always does that. Kancil draws too (tap). */
S[14]=()=>{
 let s=`<rect width="800" height="500" fill="#1a2140"/>`+starfield(53,40,160,4,[0,0,800,160]);
 s+=`<g pointer-events="none">${ell(400,560,420,260,'url(#gFireGlow)',' opacity=".75"')}</g>`;
 /* the naga's tail curling past at the bottom, the owl on the left */
 const L=fireLit(400,560,520);s+=L.defs;
 s+=`<g filter="url(#chrFireL)" data-w="Naga">${nagaBody([[860,470],[700,482],[520,500],[300,520],[100,560]],{wmax:40,wtail:6,fills:L.fills,segs:[{a:0,b:1,side:1,fins:true,belly:false,joint:false}]})}</g>`;
 const right=mphase(84,-44,30,.15,'#f2c443',7)+line('M-30 22 Q20 60 70 -2','#c27a3a',2,' stroke-dasharray="5 6" opacity=".8"')+path('M64 -10 L74 -3 L62 2Z','#c27a3a',' opacity=".8"')
  +scribble(26,48,[96,60],8)
  +`<g class="tapshow" id="ts14" style="opacity:0"><g transform="rotate(-9 84 44)">${mphase(84,44,24,.22,'#ff9f43',11)}</g></g>`;
 s+=buku(404,236,1.52,owlPage(),right,{rot:-1.5});
 s+=owl({x:96,y:146,s:1.03,look:[1,.6],mood:'calm',fx:'chrFireL'});
 s+=kancil({x:690,y:532,s:1.3,flip:true,arms:'hold',mood:'happy',look:[1,.4],hold:pensil(-4,-74,24,1.1),fx:'chrFireL'});
 return s+grain(.85)};

/* 15. At the foot of the hill, a puddle shows Tika's house. She waves to her friends, then jumps home. */
S[15]=()=>{const N=NIGHT;
 let s=nightSky(47,{n:100,ymax:330,glowX:640,glowY:420,glowO:.5,tr:[[160,70,.55,-.5],[420,40,.5,-1.5]]});
 s+=crescent(630,96,20,.28);
 s+=L1(path(ridge(53,344,16,6),N.far)+caveHill({x0:420,peak:[690,244],x1:840,fill:N.far2,mouth:[724,288],ms:.7}));
 s+=L2(path(hillPath([[-40,412],[240,400],[520,414],[840,402]]),N.mid1));
 const top=[[-40,454],[200,446],[420,452],[640,446],[840,456]];
 s+=L3(path(hillPath(top),N.near)+fringe(top,31,N.near,10,8));
 s+=genangan(420,458,150,36,homePool(150,36),{seed:17});
 const f='chrNight';
 s+=katak({x:96,y:478,s:1.0,arms:'up',mood:'happy',fx:f});
 s+=kukang({x:164,y:474,s:1.0,arms:'up',mood:'happy',look:[1,-.5],fx:f});
 s+=kancil({x:250,y:476,s:1.0,arms:'wave',mood:'happy',look:[1,-.6],fx:f});
 s+=groundShadow(420,458,46,10,.3)+`<g class="bob">${tinted(tika({x:420,y:396,s:1,legs:'jump',arms:'cheer',mood:'big',hairUp:.4,look:[0,-.2],fx:''}),TINT.night)}</g>`;
 s+=landak({x:566,y:476,s:1.0,mood:'happy',flip:true,fx:f});
 const nc=coil(690,[[96,22,480],[70,18,456]],150,1.5,[[650,420],[648,392]],1,1);
 s+=naga({P:nc.P,dense:true,segs:nc.segs,hx:634,hy:366,hflip:true,hrot:-8,hs:.8,mood:'happy',look:[-1,0],wmax:26,fx:f});
 s+=owl({x:740,y:404,s:1.03,wings:'open',look:[-1,0],fx:f});
 return s+grain(.9)};

/* 16. Home at dusk: a thin moon like a smile. Tika gets her notebook and draws it (tap). */
S[16]=()=>{const D=DAY;
 let s=skyRect([[0,'#1c2457'],[.45,'#4a4a8a'],[.75,'#c77b78'],[1,'#f3ad6e']],[200,330,'#ffbe7a',.7,360,170]);
 s+=starfield(12,30,200,4);
 s+=crescent(240,148,24,.28);
 s+=L1(path('M-40 520 L-40 336 Q20 306 70 322 Q100 286 150 312 L196 300 L240 318 Q280 296 330 312 Q380 290 430 320 L470 330 L470 520Z','#4b4566')+path('M-40 520 L-40 360 Q30 344 90 356 Q160 340 230 356 Q320 342 400 360 L470 364 L470 520Z','#3a4a4e'));
 s+=rumah(456,392,.94,{lit:true,roof:'#9c4a36',roofD:'#7a3526',wall:'#d9c7b0',wallD:'#b39f86'});
 const yard=[[-40,382],[160,376],[400,384],[620,394],[840,392]];
 s+=L2(path(hillPath(yard),'#6f6158')+fringe(yard,4,'#3f5a3a',9,7,0,.45));
 s+=pisang(84,420,1.12,{seed:5,c1:'#3f6e3a',c2:'#30592f',rib:'#6f9a5a',trunk:'#617a4c',trunkD:'#4a5f3b'});
 const sky=lgrad([[0,'#4a4a8a'],[1,'#e39a70']]);
 s+=genangan(170,462,64,16,defs(sky)+`<rect x="-80" y="-30" width="160" height="60" fill="url(#${sky.id})"/>`,{seed:21,rim:'#54483f',rim2:'#64574c'});
 const book=buku(0,0,.24,doodleStar(-90,-30,16,'#f2c443',8)+doodleStar(-50,30,10,'#ff9f43'),`<g class="tapshow" id="ts16" style="opacity:0">${mphase(84,-6,42,.22,'#f2c443',5)}</g>`,{w:'buku'});
 s+=tika({x:330,y:484,s:1.28,arms:'write',mood:'happy',turn:-.2,look:[-.8,-1],tilt:-6,hold:`<g transform="translate(-4 -94) rotate(-4)">${book}</g>${pensil(24,-88,34,.9)}`,fx:'chrDuskR'});
 return s+grain(.85)};

/* 17. The end: Tika's own notebook, a moon that grows a little each night, and her doodles. */
S[17]=()=>{
 let s=`<rect width="800" height="500" fill="#262d5c"/>`+starfield(59,70,500,6)+truntum(90,70,.6,-.4)+truntum(720,420,.6,-1.3)+truntum(700,80,.45,-2);
 const left=mphase(-120,-50,18,.12,'#f2c443',21)+mphase(-70,-50,18,.24,'#f2c443',22)+mphase(-120,12,18,.38,'#f2c443',23)+scribble(-146,58,[96,60],6);
 const right=doodleStar(50,-50,18,'#f2c443',10)+doodleStar(110,-10,12,'#ff9f43',-8)+doodleStar(56,40,10,'#4f8fe0',20)
  +line('M96 34 L102 20 L110 30 L118 16 L124 30 L132 20 L136 34Z','#e8a92c',2.4)+circ(116,32,2.4,'#e5403a')
  +line('M30 74 Q60 88 92 70','#f2c443',3)+line('M20 -84 q8 -6 16 0 t16 0','#8b8fa6',1.6);
 s+=buku(400,246,1.6,left,right,{w:'buku Tika',rot:1.5});
 s+=pensil(648,392,-62,1.3)+`<g transform="translate(150 410) rotate(24)">${piece('M-4 -26 L4 -26 L4 6 L-4 6Z','#4f8fe0',.25)}${path('M-4 6 L4 6 L0 14Z','#3a6fc0')}</g>`;
 return s+grain(.85)};
