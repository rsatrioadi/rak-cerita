/* ---------- scenery ---------- */
const NIGHT={top:'#0b1134',mid:'#1d2865',low:'#434e90',glow:'#8a86c8',far:'#2a3673',far2:'#233067',mid1:'#1a2b58',near:'#143a40',near2:'#0f2d33',fore:'#0a1c22',grass:'#1d4a4a'};
function nightSky(seed=7,o={}){const {n=90,ymax=340,tw=7,glowX=420,glowY=400,glowO=.5,top=NIGHT.top,mid=NIGHT.mid,low=NIGHT.low,tr=[]}=o;
 let s=skyRect([[0,top],[.55,mid],[1,low]],[glowX,glowY,NIGHT.glow,glowO,560,240]);
 s+=starfield(seed,n,ymax,tw);
 for(const [x,y,sc,d] of tr)s+=truntum(x,y,sc,d);
 return s}
/* Scalloped canopy with leaf-shaped holes cut through it (evenodd), so the sky shows through. */
function canopyD(cx,cy,rx,ry,seed,o={}){const {nb=15,holes=26,leaf=8,flat=.55}=o;const R=rng(seed);
 const pts=[];for(let i=0;i<nb;i++){const a=(i+R()*.3)/nb*Math.PI*2;let x=cx+Math.cos(a)*rx*(1+(R()-.5)*.14),y=cy+Math.sin(a)*ry*(1+(R()-.5)*.14);if(y>cy)y=cy+(y-cy)*flat;pts.push([x,y])}
 let d=`M${pt(pts[0][0],pts[0][1])}`;
 for(let i=0;i<nb;i++){const p=pts[(i+1)%nb],q=pts[i];const ch=Math.hypot(p[0]-q[0],p[1]-q[1]);d+=`A${f1(ch*.6)} ${f1(ch*.6)} 0 0 1 ${pt(p[0],p[1])}`}
 d+='Z';
 let h='';for(let i=0;i<holes;i++){const a=R()*Math.PI*2,r=Math.sqrt(R())*.72;const x=cx+Math.cos(a)*rx*r,y=cy+Math.sin(a)*ry*r*(Math.sin(a)>0?flat:1);
  const l=leaf*(.7+R()*.6),w=l*.38,an=R()*180;const c=Math.cos(rad(an)),s=Math.sin(rad(an));
  const P1=[x-c*l,y-s*l],P2=[x+c*l,y+s*l],Q1=[x-s*w,y+c*w],Q2=[x+s*w,y-c*w];
  h+=`M${pt(P1[0],P1[1])}Q${pt(Q1[0],Q1[1])} ${pt(P2[0],P2[1])}Q${pt(Q2[0],Q2[1])} ${pt(P1[0],P1[1])}Z`}
 return d+h}
function canopy(cx,cy,rx,ry,seed,o={}){const d=canopyD(cx,cy,rx,ry,seed,o);const f=o.fill||'#123a32';
 return (o.sh?`<path d="${d}" fill="#0a0712" opacity="${o.sh}" fill-rule="evenodd" transform="translate(2.5 3.5)"/>`:'')+`<path d="${d}" fill="${f}" fill-rule="evenodd"/>`}

/* Beringin (banyan): a trunk of fused strands, buttress roots, hanging aerial roots, and a wide crown
   in three sheets: a lighter one behind, darker ones in front with leaf shapes cut out of them. */
function beringin(x,y,s=1,o={}){const {seed=4,c1='#2a5a47',c2='#163d33',c3='#0f2d27',bark='#1d2c2c',barkL='#30443f',w='pohon besar',cw=1}=o;const R=rng(seed);
 let g='';
 g+=canopy(-10,-262,205*cw,118,seed+1,{fill:c1,holes:0,nb:17});
 /* aerial roots behind the trunk */
 const root=(rx,top,len,wd,fill)=>tube(spline([[rx,top],[rx+(R()-.5)*12,top+len*.5],[rx+(R()-.5)*10,top+len]],6),t=>wd*(1-t*.5)).d;
 let rd='';for(let i=0;i<16;i++){const rx=(-175+R()*350)*cw;if(Math.abs(rx)<44)continue;const top=-205+R()*24,len=R()<.35?205-R()*10:60+R()*120;rd+=root(rx,top,len,1.2+R()*1.8)}
 g+=path(rd,bark);
 /* branches */
 let br='';for(const [bx,by,ex,ey,wd] of [[-14,-150,-120*cw,-214,9],[12,-150,128*cw,-218,9],[0,-160,-50*cw,-240,7],[6,-160,64*cw,-246,7]])
  br+=tube(spline([[bx,by],[lerp(bx,ex,.5),lerp(by,ey,.5)-10],[ex,ey]],8),t=>wd*(1-t*.6)).d;
 g+=piece(br,bark,.3,2,3);
 /* trunk: four fused strands and flaring roots */
 let tr='';for(const [x0,w0,x1] of [[-30,13,-12],[-8,15,-2],[14,13,8],[30,11,16]])
  tr+=tube(spline([[x0,6],[x0*.7+(R()-.5)*6,-50],[x1+(R()-.5)*8,-110],[x1*.6,-162]],10),t=>w0*(1-t*.35)).d;
 for(const [x0,x1,wd] of [[-30,-78,9],[30,82,8],[-8,-46,7],[16,52,7]])tr+=tube(spline([[x0*.8,-24],[lerp(x0,x1,.5),-6],[x1,4]],6),t=>wd*(1-t*.6)).d;
 g+=piece(tr,bark,.3,2,3);
 g+=line('M-22 -20 Q-18 -70 -14 -130 M2 -14 Q0 -80 2 -140 M22 -16 Q18 -76 12 -130',barkL,2.2,' opacity=".8"');
 /* front sheets of the crown, cut with leaf shapes */
 g+=canopy(-70*cw,-236,118*cw,74,seed+2,{fill:c2,holes:26,leaf:9,sh:.3});
 g+=canopy(80*cw,-246,110*cw,70,seed+3,{fill:c2,holes:24,leaf:9,sh:.3});
 g+=canopy(-8,-300,128*cw,66,seed+5,{fill:c3,holes:30,leaf:8,sh:.3});
 return `<g ${at(x,y,s)}><g data-w="${w}">${g}</g></g>`}
/* A hill with a cave mouth near its top; a warm glow inside when someone keeps a fire. */
function caveHill(o={}){const {x0=470,peak=[690,240],x1=840,base=420,fill='#17274a',glow=true,mouth=[668,300],ms=1,w='gua'}=o;
 const d=smooth([[x0,base],[x0+90,base-60],[peak[0]-70,peak[1]+24],peak,[peak[0]+80,peak[1]+14],[x1,peak[1]+60]])+`L${x1} 520L${x0} 520Z`;
 let g=path(d,fill);
 const [mx,my]=mouth;
 let m=`<g transform="translate(${mx} ${my}) scale(${ms})">`;
 if(glow)m+=`<g class="pulse">${ell(0,-6,60,46,'url(#gFireGlow)')}</g>`;
 m+=path('M-22 6 Q-24 -16 -10 -24 Q2 -30 12 -22 Q24 -12 22 6Z','#08070e')+(glow?ell(0,2,9,6,'#ff9a3c',' opacity=".9"')+ell(0,2,4,3,'#ffe2a0'):'')+'</g>';
 return g+`<g data-w="${w}">${m}</g>`}
/* A small campfire: crossed sticks, three layers of flame, a warm glow. */
function campfire(x,y,s=1,o={}){const {glow=true,w='api',r=210}=o;
 let g='';
 if(glow)g+=fireGlow(0,-20,r/s,.95);
 g+=ell(0,4,46,9,'#ffb05a',' opacity=".25"');
 g+=piece(capsule(-30,2,26,-10,5.5,5),'#5a3a24')+piece(capsule(-26,-10,30,2,5.5,5),'#6b4529');
 g+=circ(-30,2,3.6,'#3a2516')+circ(30,2,3.6,'#3a2516');
 g+=`<g data-w="${w}"><g class="flick">${path('M0 -66 Q22 -36 15 -12 Q10 2 0 2 Q-13 2 -16 -12 Q-22 -38 -4 -52 Q-2 -40 2 -38 Q6 -50 0 -66Z','#ff7d2e')}${path('M0 -44 Q13 -26 9 -9 Q6 0 0 0 Q-8 0 -10 -9 Q-12 -24 0 -44Z','#ffb43c')}${path('M0 -26 Q7 -15 5 -6 Q3 0 0 0 Q-4 0 -5 -6 Q-6 -15 0 -26Z','#fff0b8')}</g></g>`;
 g+=`<g class="rise">${circ(-8,-60,1.8,'#ffd27a')}${circ(10,-74,1.4,'#ffb347')}</g><g class="rise" style="animation-delay:-1.3s">${circ(6,-56,1.5,'#ffd27a')}</g>`;
 return `<g ${at(x,y,s)}>${g}</g>`}
/* Pakis (fern) fronds as a dark foreground silhouette. */
function fern(x,y,s=1,ang=0,fill=NIGHT.fore,seed=1){const R=rng(seed);let d='';
 for(let f=0;f<3;f++){const a=ang+(f-1)*26+(R()-.5)*10,L=120+R()*40;
  const C=[];for(let i=0;i<=10;i++){const t=i/10;C.push([Math.sin(rad(a))*L*t+Math.sin(rad(a+60))*12*t*t,-Math.cos(rad(a))*L*t+20*t*t*t])}
  d+=tube(C,t=>4*(1-t)+.6).d;
  for(let i=1;i<10;i++){const t=i/10,[px,py]=C[i];const ll=(1-t)*26+5;for(const sd of [-1,1]){const aa=rad(a+sd*70);const ex=px+Math.sin(aa)*ll,ey=py-Math.cos(aa)*ll;
   d+=`M${pt(px,py)}Q${pt((px+ex)/2+Math.cos(aa)*4,(py+ey)/2+Math.sin(aa)*4)} ${pt(ex,ey)}Q${pt((px+ex)/2-Math.cos(aa)*3,(py+ey)/2-Math.sin(aa)*3)} ${pt(px,py)}Z`}}}
 return `<g ${at(x,y,s)}>${path(d,fill)}</g>`}
/* Pebbles and small rocks */
function rock(x,y,w,h,fill,seed=1){const R=rng(seed);const P=[[-w/2,0],[-w*.45,-h*.55],[-w*.1,-h*(.9+R()*.1)],[w*.3,-h*.8],[w/2,-h*.2],[w*.45,0]];
 return `<g transform="translate(${f1(x)} ${f1(y)})">${piece(smooth(P,true),fill,.3,2,3)}</g>`}

/* An irregular rocky outline through rough control points (closed). */
function rocky(P,seed,jit=10,k=1){const R=rng(seed),Q=[];
 for(let i=0;i<P.length;i++){const a=P[i],b=P[(i+1)%P.length];Q.push(a);
  const m=Math.max(1,Math.round(Math.hypot(b[0]-a[0],b[1]-a[1])/38));
  for(let j=1;j<m;j++){const t=j/m;Q.push([lerp(a[0],b[0],t)+(R()-.5)*jit,lerp(a[1],b[1],t)+(R()-.5)*jit])}}
 return smooth(Q,true,k)}
/* Rounded stalactites hanging from a ceiling line y(x). */
function drips(x0,x1,yf,seed,fill,n=7,len=30){const R=rng(seed);let d='';
 for(let i=0;i<n;i++){const x=lerp(x0,x1,(i+.5)/n)+(R()-.5)*20,y=yf(x)-4,l=len*(.5+R()),w=6+R()*7;
  d+=`M${pt(x-w,y)}Q${pt(x-w*.5,y+l*.7)} ${pt(x,y+l)}Q${pt(x+w*.5,y+l*.7)} ${pt(x+w,y)}Z`}
 return path(d,fill)}
/* The edge of a beringin framing a picture: fused trunk strands on one side, a curtain of aerial
   roots, and the underside of the crown across the top, its dark sheet cut with leaf shapes over a
   lighter sheet. side = -1 (left edge) or 1 (right edge). */
function banyanFrame(o={}){const {side=-1,x=40,base=470,reachX=380,dip=210,seed=8,c1='#2c5c4a',c2='#11322b',bark='#1b2a2b',barkL='#2e423e',w='pohon besar'}=o;const R=rng(seed);
 const X=v=>side<0?v:800-v;
 let back='',front='';
 /* crown underside: a band hanging from the top edge, scalloped along its lower edge */
 const edge=[];const n=9;for(let i=0;i<=n;i++){const t=i/n;edge.push([X(-40+t*(reachX+40)),lerp(dip,24,Math.pow(t,1.3))+(R()-.5)*16])}
 let d=`M${pt(X(-40),-40)}L${pt(X(reachX+60),-40)}L${pt(edge[n][0],edge[n][1])}`;
 for(let i=n;i>0;i--){const p=edge[i-1],q=edge[i];const ch=Math.hypot(p[0]-q[0],p[1]-q[1]);d+=`A${f1(ch*.62)} ${f1(ch*.62)} 0 0 ${side<0?1:0} ${pt(p[0],p[1])}`}
 d+='Z';
 back+=`<path d="${d}" fill="${c1}" transform="translate(0 10)"/>`;
 let h='';for(let i=0;i<46;i++){const t=R(),x0=X(-30+t*(reachX+20)),ymax=lerp(dip,24,Math.pow(t,1.3))-14;if(ymax<10)continue;const y0=-20+R()*(ymax+20);
  const l=9+R()*7,ww=l*.4,an=R()*180,c=Math.cos(rad(an)),sn=Math.sin(rad(an));
  h+=`M${pt(x0-c*l,y0-sn*l)}Q${pt(x0-sn*ww,y0+c*ww)} ${pt(x0+c*l,y0+sn*l)}Q${pt(x0+sn*ww,y0-c*ww)} ${pt(x0-c*l,y0-sn*l)}Z`}
 front+=`<path d="${d}${h}" fill="#05080c" opacity=".3" fill-rule="evenodd" transform="translate(3 4)"/><path d="${d}${h}" fill="${c2}" fill-rule="evenodd"/>`;
 /* curtain of aerial roots */
 let rd='';for(let i=0;i<18;i++){const t=R(),rx=X(10+t*(reachX-40)),top=lerp(dip,24,Math.pow(t,1.3))-10,len=40+R()*(base-top-40)*(R()<.4?1:.6),wd=1+R()*1.7;
  rd+=tube(spline([[rx,top],[rx+(R()-.5)*10,top+len*.5],[rx+(R()-.5)*8,top+len]],6),q=>wd*(1-q*.5)).d}
 back+=path(rd,bark);
 /* trunk strands */
 let tr='';for(const [x0,w0,x1] of [[x-34,15,x-20],[x-6,17,x-4],[x+20,14,x+10],[x+42,10,x+26]])
  tr+=tube(spline([[X(x0),base+20],[X(x0*.9+(R()-.5)*8),base-120],[X(x1+(R()-.5)*10),base-260],[X(x1-20),-40]],10),q=>w0*(1-q*.25)).d;
 for(const [x0,x1,wd] of [[x-30,x-80,10],[x+40,x+96,9],[x+10,x+60,7]])tr+=tube(spline([[X(x0),base-30],[X(lerp(x0,x1,.55)),base-8],[X(x1),base+10]],6),q=>wd*(1-q*.6)).d;
 const trunk=piece(tr,bark,.35,3,4)+line(`M${pt(X(x-24),base)}Q${pt(X(x-20),base-140)} ${pt(X(x-26),base-300)}M${pt(X(x+2),base)}Q${pt(X(x-2),base-160)} ${pt(X(x+4),base-330)}`,barkL,2.4,' opacity=".8"');
 return `<g data-w="${w}">${back}${trunk}${front}</g>`}

/* ---------- daytime: the yard at home ---------- */
const DAY={skyT:'#8fa9c7',skyM:'#bcc9d6',skyL:'#f2dfbd',sun:'#fff1c8',ground:'#9a8370',groundD:'#7a6553',groundL:'#b59e86',grass:'#5f8f45',grassD:'#466e35',leaf:'#5d9b48',leafD:'#447a37',leafL:'#86bf62'};
/* Mega mendung: the Cirebon batik cloud, rounded lobes in bands from dark (outside) to light (inside). */
function megaMendung(x,y,s=1,o={}){const {lobes=[[-62,4,24],[-32,-14,32],[6,-22,36],[44,-10,28],[70,6,20]],base=16,cols=['#5a76a0','#7591b7','#94accd','#b6cae2','#d8e4f2','#f1f5fb'],cls='',w='awan'}=o;
 const xs=lobes.map(l=>l[0]-l[2]),xe=lobes.map(l=>l[0]+l[2]);const X0=Math.min(...xs),X1=Math.max(...xe),cx=(X0+X1)/2,cy=base*.6;
 let shape='';for(const [lx,ly,r] of lobes)shape+=circ(lx,ly,r,'inherit');
 shape+=`<rect x="${f1(X0+base*.5)}" y="0" width="${f1(X1-X0-base)}" height="${f1(base*2)}" rx="${f1(base)}"/>`;
 shape=shape.replace(/ fill="inherit"/g,'');
 /* each band is the same cloud, shrunk towards its base: nested contours like the batik */
 const band=(k,fill,ex='')=>{const kx=1-k*.115,ky=1-k*.15;return `<g fill="${fill}" transform="translate(${f1(cx)} ${f1(cy)}) scale(${f1(kx*100)/100} ${f1(ky*100)/100}) translate(${f1(-cx)} ${f1(-cy)})"${ex}>${shape}</g>`};
 let g=`<g fill="#2a2a44" opacity=".16" transform="translate(3 5)">${shape}</g>`;
 cols.forEach((c,k)=>g+=band(k,c));
 return `<g ${at(x,y,s)}><g data-w="${w}"${cls?` class="${cls}"`:''}>${g}</g></g>`}
/* Rumah: a small kampung house, front view: tiled roof, whitewashed walls, wooden door and shutters,
   a step, two potted plants. lit = lamps on inside (dusk). drips = rain still dripping from the eaves. */
function rumah(x,y,s=1,o={}){const {lit=false,drips=false,wall='#f2e4c8',wallD='#d8c29e',roof='#c25a3c',roofD='#99412b',roofL='#d9775a',wood='#8a5a3b',woodD='#64402a',w='rumah'}=o;
 let g='';
 /* wall, shaded on the right */
 g+=piece('M0 0 L0 -152 L330 -152 L330 0Z',split(wall,wallD,.86),.25,2,3);
 g+=path('M0 -8 L330 -8 L330 0 L0 0Z','#cbb18a');
 /* windows: frame, panes, open shutters */
 const win=(wx)=>{let h='';const glass=lit?'#ffd27a':'#6f8db0';
  if(lit)h+=ell(wx+35,-86,70,56,'url(#gHalo)');
  h+=piece(`M${wx} -124 L${wx+70} -124 L${wx+70} -52 L${wx} -52Z`,wood,.25);
  h+=path(`M${wx+6} -118 L${wx+64} -118 L${wx+64} -58 L${wx+6} -58Z`,glass);
  if(!lit)h+=path(`M${wx+10} -114 L${wx+30} -114 L${wx+14} -64 L${wx+8} -64Z`,'#9fb8d2',' opacity=".7"');
  h+=path(`M${wx+33} -118 L${wx+37} -118 L${wx+37} -58 L${wx+33} -58Z M${wx+6} -90 L${wx+64} -90 L${wx+64} -86 L${wx+6} -86Z`,wood);
  /* shutters: slatted, swung open */
  for(const sd of [-1,1]){const hx=sd<0?wx:wx+70,ox=sd*30;h+=piece(`M${hx} -124 L${hx+ox} -128 L${hx+ox} -48 L${hx} -52Z`,'#4f7c6a',.25);
   let sl='';for(let k=0;k<7;k++){const yy=-118+k*10;sl+=`M${hx+sd*3} ${yy} L${hx+ox-sd*3} ${yy-3}`}h+=line(sl,'#3c6253',1.6)}
  h+=path(`M${wx-4} -50 L${wx+74} -50 L${wx+74} -45 L${wx-4} -45Z`,woodD);
  return h};
 g+=win(42)+win(218);
 /* door */
 g+=piece('M142 0 L142 -118 L190 -118 L190 0Z',wood,.25)+path('M148 -110 L184 -110 L184 -64 L148 -64Z M148 -56 L184 -56 L184 -8 L148 -8Z',woodD,' opacity=".55"');
 g+=circ(181,-60,2.8,'#e8b43a');
 if(lit)g+=path('M142 0 L190 0 L200 14 L132 14Z','#ffd27a',' opacity=".35"');
 /* step and posts */
 g+=piece('M-26 0 L356 0 L362 12 L-32 12Z','#b9a68c',.3);
 g+=piece('M-18 -150 L-8 -150 L-8 0 L-18 0Z M338 -150 L348 -150 L348 0 L338 0Z',wood,.3);
 /* roof: overhanging eaves, rows of clay tiles, a ridge with little end ornaments */
 const rf='M-44 -142 L374 -142 L300 -238 L30 -238Z';
 g+=`<path d="${rf}" fill="#140c10" opacity=".28" transform="translate(0 7)"/>`;
 g+=path(rf,split(roof,roofD,.82));
 let tl='';for(let r=0;r<6;r++){const yy=-152-r*15,t=(yy+142)/(-96),xa=-44+74*t,xb=374-74*t;
  let d=`M${f1(xa)} ${yy}`;for(let xx=xa;xx<xb-6;xx+=12)d+=`q6 5 12 0`;tl+=d}
 g+=line(tl,roofD,2,' opacity=".75"');
 g+=path('M-44 -142 L374 -142 L370 -136 L-40 -136Z',roofD);
 g+=piece('M24 -244 L306 -244 L302 -236 L28 -236Z',roofD,.3);
 g+=piece('M20 -246 Q14 -262 24 -266 Q22 -256 30 -250Z M310 -246 Q316 -262 306 -266 Q308 -256 300 -250Z',roofL);
 /* potted plants by the door */
 const pot=(px,sc)=>`<g transform="translate(${px} 0) scale(${sc})">${piece('M-14 0 L-17 -24 L17 -24 L14 0Z','#b8613d',.3)}${path('M-18 -26 L18 -26 L17 -21 L-17 -21Z','#9a4d30')}${piece('M0 -24 Q-22 -46 -26 -64 Q-10 -54 -2 -30Z M0 -24 Q4 -58 10 -74 Q14 -50 4 -26Z M0 -26 Q20 -40 28 -56 Q24 -34 4 -24Z','#4f8a3c',.25)}${path('M0 -26 Q-6 -44 -16 -56 M2 -28 Q6 -50 9 -64 M3 -27 Q16 -36 22 -48','#7fb860',' fill="none" stroke="#7fb860" stroke-width="1.6"')}</g>`;
 g+=pot(116,1)+pot(218,.85);
 let dr='';if(drips){for(const [dx,dl] of [[-20,0],[66,.8],[150,1.6],[250,.4],[352,1.2]])dr+=`<g transform="translate(${dx} -136)"><g class="tear" style="animation-delay:${dl}s">${path('M0 0 Q3 5 0 8 Q-3 5 0 0Z','#d9e8f5')}</g></g>`}
 return `<g ${at(x,y,s)}><g data-w="${w}">${g}</g>${dr}</g>`}
/* Pohon pisang: a banana plant; each leaf is cut into strips along its veins, like real torn banana leaves. */
function pisang(x,y,s=1,o={}){const {seed=3,c1=DAY.leaf,c2=DAY.leafD,rib='#a9d17f',trunk='#87a463',trunkD='#6a8550',w='pohon pisang',angles=[-78,-46,-18,12,40,70],L0=130}=o;const R=rng(seed);
 let back='',front='';
 back+=piece('M-13 0 Q-11 -80 -8 -168 L8 -168 Q11 -80 13 0Z',split(trunk,trunkD,.7),.3);
 back+=line('M-6 -10 Q-4 -80 -3 -160 M4 -6 Q5 -90 3 -164',trunkD,1.6,' opacity=".6"');
 angles.forEach((a0,li)=>{const a=a0+(R()-.5)*10,L=L0*(.8+R()*.4);
  const P0=[0,-162],P1=[P0[0]+Math.sin(rad(a))*L*.5,P0[1]-Math.cos(rad(a))*L*.5-14],P2=[P0[0]+Math.sin(rad(a))*L,P0[1]-Math.cos(rad(a))*L*.25+L*.22];
  const C=spline([P0,P1,P2],14),n=C.length;
  const W=t=>26*Math.pow(Math.sin(Math.PI*Math.min(1,t*1.05)),.8)*(t<.1?t*10:1);
  const nr=i=>{const p=C[Math.max(0,i-1)],q=C[Math.min(n-1,i+1)];const dx=q[0]-p[0],dy=q[1]-p[1],m=Math.hypot(dx,dy)||1;return [-dy/m,dx/m]};
  const fill=li%2?c1:c2;let d='';
  for(const sd of [-1,1]){let i=2;while(i<n-2){const j=Math.min(n-1,i+2+Math.floor(R()*3));
    let poly=`M${pt(C[i][0],C[i][1])}`;for(let k=i+1;k<=j;k++)poly+=`L${pt(C[k][0],C[k][1])}`;
    for(let k=j;k>=i;k--){const kk=Math.min(n-1,k+1),[nx,ny]=nr(kk),ww=W(kk/(n-1))*sd;poly+=`L${pt(C[kk][0]+nx*ww,C[kk][1]+ny*ww)}`}
    d+=poly+'Z';i=j+(R()<.5?1:0)}}
  const leaf=piece(d,fill,.25)+line(smooth(C.filter((_,k)=>k%3===0)),rib,1.8,' opacity=".8"');
  if(Math.abs(a0)<30)front+=leaf;else back+=leaf});
 return `<g ${at(x,y,s)}><g data-w="${w}">${back}${front}</g></g>`}
/* A puddle: a wobbly wet edge, and a picture inside it (clipped), with a streak of reflected light. */
function genangan(x,y,rx,ry,inner,o={}){const {w='genangan',rim='#6b5a4c',rim2='#857262',seed=5,id=''}=o;const R=rng(seed);
 const P=[];for(let i=0;i<14;i++){const a=i/14*Math.PI*2;const k=1+(R()-.5)*.16;P.push([Math.cos(a)*rx*k,Math.sin(a)*ry*k])}
 const d=smooth(P,true);const cid='cp'+(++GID);
 let g=`<path d="${d}" fill="${rim}" transform="scale(1.06 1.12)"/><path d="${d}" fill="${rim2}" transform="translate(0 2) scale(1.03 1.06)"/>`;
 g+=`<clipPath id="${cid}"><path d="${d}"/></clipPath><g clip-path="url(#${cid})">${inner}</g>`;
 g+=path(`M${f1(-rx*.62)} ${f1(-ry*.42)} Q${f1(-rx*.2)} ${f1(-ry*.7)} ${f1(rx*.18)} ${f1(-ry*.56)}`,'none',` stroke="#fff" stroke-width="${f1(Math.max(2,ry*.07))}" stroke-linecap="round" opacity=".35"`);
 return `<g transform="translate(${f1(x)} ${f1(y)})"${id?` id="${id}"`:''}><g data-w="${w}">${g}</g></g>`}
/* What the magic puddle shows: the night sky of the other world (no moon). */
function nightPool(rx,ry,seed=3){const g=rgrad([[0,'#33408a'],[.6,'#1a2360'],[1,'#0d1238']],.5,.4,.6);
 let s=defs(g)+`<rect x="${-rx-10}" y="${-ry-10}" width="${2*rx+20}" height="${2*ry+20}" fill="url(#${g.id})"/>`;
 s+=starfield(seed,Math.round(rx*ry/260),ry,4,[-rx,-ry,rx,ry]);
 s+=truntum(rx*.28,-ry*.16,Math.min(1,ry/40)*.8,-.4)+truntum(-rx*.42,ry*.2,Math.min(1,ry/40)*.6,-1.2);
 return s}
/* Speed lines: torn paper strips trailing behind someone who runs. */
function speedLines(x,y,dir=1,n=4,len=60,seed=2,fill='#9fb4d8'){const R=rng(seed);let d='';
 for(let i=0;i<n;i++){const yy=y+i*16-((n-1)*8),l=len*(.6+R()*.6),x0=x+dir*(R()*14);
  d+=`M${pt(x0,yy-2.2)}L${pt(x0+dir*l,yy-.6)}L${pt(x0+dir*l,yy+.6)}L${pt(x0,yy+2.2)}Z`}
 return path(d,fill,' opacity=".7"')}

/* ---------- the owl's notebook ---------- */
/* One moon drawing: k = how much is lit (1 full, 0 none), lit side down; a pencil outline that wobbles a little. */
function mphase(x,y,r,k,c='#f2c443',seed=1){const R=rng(seed);let p='';
 if(k>=1)p=circ(x,y,r,c);
 else if(k>0){const ry=f1(Math.abs(2*k-1)*r);p=path(`M${f1(x-r)} ${f1(y)}A${r} ${r} 0 0 0 ${f1(x+r)} ${f1(y)}A${r} ${ry} 0 0 ${k>=.5?0:1} ${f1(x-r)} ${f1(y)}Z`,c)}
 const P=[];for(let i=0;i<9;i++){const a=i/9*Math.PI*2;const rr=r*(1+(R()-.5)*.08);P.push([x+Math.cos(a)*rr,y+Math.sin(a)*rr])}
 return p+line(smooth(P,true),'#4d4f63',1.8,k<=0?' stroke-dasharray="3.5 3.5"':'')}
/* Scribbled lines of writing. */
const scribble=(x,y,ws,seed=2)=>{const R=rng(seed);let d='';ws.forEach((w,i)=>{let xx=x;const yy=y+i*14;d+=`M${f1(xx)} ${f1(yy)}`;while(xx<x+w-6){const st=5+R()*5;d+=`q${f1(st/2)} ${f1(-2-R()*2)} ${f1(st)} 0`;xx+=st}});return line(d,'#8b8fa6',1.6,' opacity=".8"')};
/* An open notebook (left and right pages), cream paper, cloth spine, a ribbon. */
function buku(x,y,s,left,right,o={}){const {w='buku catatan',rot=0}=o;
 let g=`<path d="M-170 -104 Q-84 -122 0 -100 Q84 -122 170 -104 L172 108 Q84 92 0 112 Q-84 92 -172 108Z" fill="#120c18" opacity=".3" transform="translate(6 9)"/>`;
 g+=path('M-170 -104 Q-84 -122 0 -100 Q84 -122 170 -104 L172 108 Q84 92 0 112 Q-84 92 -172 108Z','#7a4a35');
 g+=path('M-162 -100 Q-80 -116 0 -96 L0 106 Q-80 88 -164 102Z','#fbf5e6')+path('M162 -100 Q80 -116 0 -96 L0 106 Q80 88 164 102Z','#f4ecd9');
 g+=path('M0 -96 Q-14 -102 -30 -104 L-30 104 Q-14 102 0 106Z','#000',' opacity=".06"')+path('M0 -96 Q14 -102 30 -104 L30 104 Q14 102 0 106Z','#000',' opacity=".09"');
 let rl='';for(let i=0;i<9;i++){const yy=-78+i*20;rl+=`M-150 ${yy+(-.1*Math.abs(-150))*0}Q-76 ${yy-12} -8 ${yy+2}M8 ${yy+2}Q76 ${yy-12} 150 ${yy}`}
 g+=line(rl,'#c9d6ea',1.2,' opacity=".7"');
 g+=line('M0 -96 L0 106','#d8ccb2',2);
 g+=path('M60 -112 L74 -112 L74 -60 L67 -68 L60 -60Z','#c9332a');
 return `<g transform="translate(${f1(x)} ${f1(y)}) rotate(${rot}) scale(${s})"><g data-w="${w}">${g}${left}${right}</g></g>`}
/* The owl's left page: five nights, the moon getting thinner until it is gone. */
const owlPage=()=>{const ks=[1,.75,.5,.25,0],P=[[-126,-56],[-80,-56],[-34,-56],[-104,4],[-58,4]];
 return ks.map((k,i)=>mphase(P[i][0],P[i][1],17,k,'#f2c443',i+3)).join('')+scribble(-146,56,[110,74],4)};
/* A pencil, held or lying down. */
const pensil=(x,y,r=30,s=1)=>`<g transform="translate(${f1(x)} ${f1(y)}) rotate(${r}) scale(${s})"><g data-w="pensil">${piece('M-3.4 -34 L3.4 -34 L3.4 0 L-3.4 0Z','#ffc83d',.25)}${path('M-3.4 0 L3.4 0 L0 9Z','#e8c9a0')}${path('M-1.2 6 L1.2 6 L0 9Z','#3a3232')}${path('M-3.4 -40 L3.4 -40 L3.4 -34 L-3.4 -34Z','#e56b8a')}${path('M-3.4 -34 L3.4 -34 L3.4 -32 L-3.4 -32Z','#c9c9c9')}</g></g>`;
/* What the puddle at the foot of the hill shows: home, on the same afternoon. */
function homePool(rx,ry){const g=lgrad([[0,'#9fb6cf'],[.7,'#e9dcc0'],[1,'#f3dfba']]);
 let s=defs(g)+`<rect x="${-rx-10}" y="${-ry-10}" width="${2*rx+20}" height="${2*ry+20}" fill="url(#${g.id})"/>`;
 s+=megaMendung(-rx*.55,-ry*.45,.32)+megaMendung(rx*.6,-ry*.6,.24);
 s+=path(`M${-rx-10} ${ry*.55} Q0 ${ry*.4} ${rx+10} ${ry*.6} L${rx+10} ${ry+10} L${-rx-10} ${ry+10}Z`,DAY.ground);
 s+=rumah(-rx*.18,ry*.58,.27)+pisang(-rx*.62,ry*.62,.3,{seed:5});
 return s}
/* Crayon doodles for Tika's own notebook. */
const doodleStar=(x,y,r,c,rot=0)=>{let d='';for(let i=0;i<=5;i++){const a=rad(rot-90+i*144);d+=(i?'L':'M')+pt(x+Math.cos(a)*r,y+Math.sin(a)*r)}return line(d,c,2.6)};
