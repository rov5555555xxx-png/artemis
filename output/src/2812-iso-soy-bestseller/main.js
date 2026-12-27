// ===== BAAM ISO SOY "bestseller 2026" 28/12/26 (47.1 s) — same dark studio as 2712, plus the user's own footage (27/11/26.mp4) =====
const VF={};for(const k in VI){VF[k]=[];for(let i=0;i<VI[k][0];i++){const m=new Image();m.src=`f/${k}/${String(i).padStart(3,'0')}.jpg`;VF[k].push(m)}}
// real footage as an item; o: x,y,w,h,t0,sp (speed),pp (ping-pong),rx,from
function vid(sc,k,o){const [n,sw,sh]=VI[k],w=o.w,h=o.h||w*sh/sw,q=1440/1080,it=A(sc,`<foreignObject x="${-w/2}" y="${-h/2}" width="${w}" height="${h}"><canvas xmlns="http://www.w3.org/1999/xhtml" width="${Math.round(w*q)}" height="${Math.round(h*q)}" style="width:${w}px;height:${h}px;display:block;border-radius:${o.rx||0}px"></canvas></foreignObject>${o.rx?`<rect x="${-w/2}" y="${-h/2}" width="${w}" height="${h}" rx="${o.rx}" fill="none" stroke="#fff" stroke-width="9"/>`:''}`,o);
 const c=it.inner.querySelector('canvas'),g=c.getContext('2d');let last=-1;const f0=it.fn;
 it.fn=(i,t)=>{let f=Math.max(0,Math.floor((t-o.t0)*30*(o.sp||1)+(o.from||0)));if(o.pp){const m=2*(n-1);f%=m;if(f>=n)f=m-f}f=Math.min(n-1,f);
  if(f!==last&&VF[k][f].complete){const s=Math.max(w/sw,h/sh),cw=w/s,ch=h/s;g.drawImage(VF[k][f],(sw-cw)*(o.fx??.5),(sh-ch)*(o.fy??.5),cw,ch,0,0,c.width,c.height);last=f}if(f0)f0(i,t)};return it}
const full=(sc,k,o)=>vid(sc,k,{x:540,y:o.y||540,w:o.w||1080,...o});
function shade(sc){const d=document.createElement('div');d.style.cssText='position:absolute;inset:0;pointer-events:none;background:linear-gradient(rgba(11,12,15,.55) 0,rgba(11,12,15,0) 26%,rgba(11,12,15,0) 63%,rgba(11,12,15,.9) 76%,rgba(11,12,15,1) 84%)';sc.el.insertBefore(d,sc.el.querySelector('.cap'))}
const pimg=(k,h)=>{const r={max:497/792,clear:498/792,zero:486/792,babe:717/792,casein:511/792,pea:817/792,plant:524/792,isosoy:497/792,masssoy:788/792,ultra:738/792}[k];return `<image href="p/${k}.png" x="${-h*r/2}" y="${-h}" width="${h*r}" height="${h}" style="filter:drop-shadow(0 14px 14px rgba(0,0,0,.5))"/>`};
const crown=()=>`<g ${SH}><path d="M-92 44L-112 -48L-48 -4L0 -76L48 -4L112 -48L92 44Z" fill="${GLD}" ${K6}/><rect x="-94" y="36" width="188" height="30" rx="12" fill="${ORG}" ${K6}/><circle cx="-112" cy="-52" r="15" fill="#fff" ${K6}/><circle cy="-82" r="15" fill="#fff" ${K6}/><circle cx="112" cy="-52" r="15" fill="#fff" ${K6}/></g>`;
const coin=(r,t)=>`<g ${SH}><circle r="${r}" fill="${GLD}" ${K6}/><circle r="${r*.78}" fill="none" stroke="#B87512" stroke-width="5"/></g><text y="${r*.36}" text-anchor="middle" font-family="K" font-weight="900" font-size="${r*(t.length>2?.8:1.0)}" fill="#7A4A12">${t}</text>`;
const burst=(sc,x,y,t0,r1,r2,c)=>{for(let i=0;i<10;i++){const a=i*.628,p=A(sc,`<path d="M0 0H32" stroke="${c||'#FFE27A'}" stroke-width="10" stroke-linecap="round"/>`,{x,y,r:a*57.3,at:t0,out:t0+.2});p.fn=(it,t)=>{const k=eOC(cl((t-t0)/.35));it.X=x+(r1+r2*k)*Math.cos(a);it.Y=y+(r1+r2*k)*Math.sin(a)}}};
const thump=(it,t,t0,a)=>{const k=t-t0;it.S=1+(k>0?(a||.08)*Math.exp(-k*5)*Math.cos(k*16):0)};

// ===================== 1 0–2.4 the brand's bestseller (real footage, crown from frame 0) =====================
scene({s:0,e:2.4,cam:[[0,1,540,540],[2.8,1.03,540,545]],
 caps:[{at:-1,html:`ขายดีที่สุดของ${hy('ฟิตเวย์')}`,size:82}],
 build(sc){ // sharp footage panel over a dimmed, enlarged copy of itself
  const bg=vid(sc,'tub',{x:540,y:420,w:1400,t0:-.1,sp:.55});bg.inner.style.filter='blur(20px) brightness(.42)';
  vid(sc,'tub',{x:540,y:438,w:606,h:640,rx:36,t0:-.1,sp:.55,fy:.45});
  const c=A(sc,crown(),{x:540,y:104,s:1.05});c.fn=(it,t)=>{it.Y=122+8*Math.sin(t*5);it.R=-4+4*Math.sin(t*3)};
  const b=A(sc,pill('ครั้งละ 10 กว่าบาท',RED,'#fff',64,640),{x:540,y:706,r:-2});b.fn=(it,t)=>{it.S=1+.1*Math.exp(-t*6)*Math.cos(t*18)};burst(sc,540,104,.12,130,60);fade(sc)}});

// ===================== 2 2.4–5.02 in 2026 it is ISO SOY, 30 g =====================
scene({s:2.4,e:5.02,tr:'zoom',cam:[[2.4,1,540,540],[3.45,1,540,540],[3.9,1.04,540,520],[5.4,1.07,540,520]],
 caps:[{at:2.46,out:3.42,html:`ในปี ${hy('2026')}`,cls:'big'},{at:3.48,html:`ซอยโปรตีน ${hy('30 กรัม')}`,cls:'big'}],
 build(sc){glow(sc,400,450,330);
  A(sc,tub(520),{x:400,y:455}).fn=(it,t)=>{it.X=540-150*eIO(cl((t-3.35)/.4));it.R=1.5*Math.sin(t*2)};
  const c=A(sc,`<g transform="scale(.62)">${calendar(400,330,'ปี',74)}<text y="112" text-anchor="middle" font-family="K" font-weight="900" font-size="150" fill="${INK}" class="yr">2026</text></g>`,{x:850,y:270,at:2.5,an:'drop',r:5});
  c.fn=(it,t)=>{it.inner.querySelector('.yr').textContent=t<2.85?'2024':t<3.05?'2025':'2026'};
  lens(sc,{at:3.55,k:2.6,r:150,path:[[3.55,760,640],[3.95,266,578],[5.4,266,578]]});
  A(sc,big('30 g',150),{x:812,y:560,at:4.42,an:'stamp',r:-4});A(sc,txt('โปรตีนต่อครั้ง',44,'#fff',10),{x:812,y:628,at:4.6,an:'pop'});
  fade(sc)}});

// ===================== 3 5.02–6.64 about ten-something baht each time =====================
scene({s:5.02,e:6.64,tr:'slide',cam:[[5.02,1,540,540],[5.7,1,540,540],[6.2,...Z(1.1,540,455)],[7.1,...Z(1.13,540,455)]],
 caps:[{at:5.1,html:`ครั้งละ${hy('10 กว่าบาท')}`,cls:'big'}],
 build(sc){glow(sc,540,450,340);
  vid(sc,'scoop',{x:290,y:440,w:400,rx:200,t0:5.02,sp:.5,pp:1,fx:.5});
  A(sc,txt('=',150,'#fff',14),{x:560,y:490,at:5.4,an:'pop'});
  [[810,565,96,'10',5.3],[735,415,66,'1',5.42],[885,415,66,'1',5.52],[810,295,66,'1',5.62]].forEach(([x,y,r,t,a])=>A(sc,coin(r,t),{x,y,at:a,an:'drop'}));
  A(sc,pill('1 ครั้ง',CRM,INK,42,200),{x:290,y:680});A(sc,pill('10 กว่าบาท',ORG,INK,42,280),{x:810,y:695,at:6.0,an:'pop'});fade(sc)}});

// ===================== 4 6.64–8.34 you heard right: 30 g (lid comes off) =====================
scene({s:6.64,e:8.34,tr:'zoom',cam:[[6.64,1,540,540],[8.8,1.08,540,500]],
 caps:[{at:6.72,out:7.42,html:`ฟังไม่ผิดครับ`,cls:'big'},{at:7.48,html:`โปรตีน ${hy('30 กรัม')}`,cls:'big'}],
 build(sc){full(sc,'lid',{t0:6.6,sp:1,from:5});shade(sc);
  A(sc,big('30 g',230),{x:540,y:560,at:7.72,an:'stamp',r:-4});burst(sc,540,480,7.74,270,90)}});

// ===================== 5 8.34–11.86 two scoops = one time = ten-something baht =====================
scene({s:8.34,e:11.86,tr:'slide',cam:[[8.34,1,540,540],[9.6,1,540,540],[10.1,1.03,540,540],[12.3,1.07,540,530]],
 caps:[{at:8.42,out:9.5,html:`กินครั้งละ ${hy('2 ช้อน')}`,cls:'big'},{at:9.6,out:10.5,html:`แล้ว 2 ช้อนนี้`,cls:'big'},{at:10.58,html:`ตกครั้งละ${hy('10 กว่าบาท')}`,size:84}],
 build(sc){glow(sc,540,400,340);
  [[285,8.42,'ช้อนที่ 1'],[795,8.86,'ช้อนที่ 2']].forEach(([x,a,n],i)=>{const v=vid(sc,'scoop',{x,y:345,w:400,rx:34,t0:8.34,sp:.5,pp:1,from:i*9,at:a,an:i?'right':'left',fn:(it,t)=>{it.S=1-.16*eIO(cl((t-9.55)/.4));it.Y=345-45*eIO(cl((t-9.55)/.4))}});
   A(sc,pill(n,CRM,INK,42,230),{x,y:560,at:a+.2,an:'pop'}).fn=(it,t)=>{it.Y=560-78*eIO(cl((t-9.55)/.4))}});
  A(sc,txt('+',150,GLD,14),{x:540,y:400,at:8.9,an:'pop'}).fn=(it,t)=>{it.Y=400-45*eIO(cl((t-9.55)/.4))};
  A(sc,`<path d="M-370 -26V-6Q-370 14 -350 14H-24L0 38L24 14H350Q370 14 370 -6V-26" fill="none" stroke="#fff" stroke-width="10" stroke-linecap="round" stroke-linejoin="round"/>`,{x:540,y:575,at:9.9,an:'fade'});
  A(sc,pill('ครั้งละ 10 กว่าบาท',ORG,INK,62,620),{x:540,y:685,at:10.62,an:'stamp'});fade(sc)}});

// ===================== 6 11.86–14.32 price short, protein tall =====================
scene({s:11.86,e:14.32,tr:'zoom',cam:[[11.86,1,540,540],[12.9,1,540,540],[13.4,1.05,540,520],[14.8,1.08,540,520]],
 caps:[{at:11.94,out:13.05,html:`ราคา${tl('ไม่แพง')}`,cls:'big'},{at:13.14,html:`แต่${hy('โปรตีนสูง')}`,cls:'big'}],
 build(sc){glow(sc,540,450,340);
  A(sc,`<path d="M-420 0H420" stroke="#8C93A0" stroke-width="9" stroke-linecap="round"/>`,{x:540,y:712});
  A(sc,tub(300),{x:540,y:548});
  const bar=(x,h,c,t0,n,ic,o)=>{const b=A(sc,`<g ${SH}><rect class="b" x="-95" width="190" rx="20" fill="${c}" ${K6}/></g>`,{x,y:708});b.fn=(it,t)=>{const k=Math.max(.05,eOB(cl((t-t0)/.5)));const r=it.inner.querySelector('.b');r.setAttribute('y',-h*k);r.setAttribute('height',h*k)};
   A(sc,txt(n,52,c===GLD?INK:'#fff',c===GLD?0:9),{x,y:686,at:t0+.1,an:'pop'});A(sc,ic,{x,y:708-h-(o||80),at:t0+.32,an:'stamp'})};
  bar(200,140,GR2,12.1,'ราคา',tag('฿',GR2,'#fff',150,80),100);bar(880,440,GLD,13.3,'โปรตีน',big('30 g',96),24);
  fade(sc)}});

// ===================== 7 14.32–15.2 customers love it =====================
scene({s:14.32,e:15.2,tr:'iris',cam:[[14.32,1,540,540],[15.6,1.07,540,520]],caps:[{at:14.36,html:`ลูกค้าเลย${rd('ชอบ')}`,cls:'big'}],
 build(sc){glow(sc,540,450,360);
  [[180,{shirt:BLUE,armL:'up',armR:'up',mood:'happy'}],[900,{g:'f',shirt:PINK,armL:'up',armR:'up',mood:'happy'}]].forEach(([x,o],i)=>{A(sc,person(o),{x,y:760,s:1.12}).fn=(it,t)=>{it.Y=760-34*Math.abs(Math.sin((t-14.3)*8+i))}});
  A(sc,tub(390),{x:540,y:500}).fn=(it,t)=>{it.S=1+.03*Math.sin(t*16)};
  for(let i=0;i<8;i++){const x=[330,440,560,680,760,385,620,500][i],h=A(sc,heart(RED,.55+.12*(i%3)),{x,y:0,at:14.36+i*.06,an:'pop'});h.fn=(it,t)=>{it.Y=330-(t-14.36)*150-(i%3)*34;it.X=x+12*Math.sin(t*6+i)}}
  fade(sc)}});

// ===================== 8 15.2–19.04 the brand's own range, this one steps up =====================
const SHELF=[['max',110],['pea',292],['zero',455],['clear',625],['babe',800],['casein',975]];
const shelfRow=(sc,ks,y,h,s)=>ks.map(([k,x])=>A(sc,pimg(k,h),{x,y}));
const plank=(sc,y)=>A(sc,`<g ${SH}><rect x="-560" y="0" width="1120" height="26" rx="8" fill="#5A4024" ${K6}/></g>`,{x:540,y});
scene({s:15.2,e:19.04,tr:'slide',cam:[[15.2,1,540,540],[16.0,1,540,540],[16.6,1.04,540,520],[19.4,1.08,540,520]],
 caps:[{at:15.28,out:17.12,html:`เลย${hy('ขายดีที่สุด')}`,cls:'big'},{at:17.18,out:18.2,html:`ในปี ${hy('2026')}`,cls:'big'},{at:18.26,html:`ของแบรนด์${hy('ฟิตเวย์')}`,cls:'big'}],
 build(sc){const D=eIO,k=t=>D(cl((t-15.95)/.4));
  shelfRow(sc,SHELF,360,190).forEach(i=>i.fn=(it,t)=>{it.O=1-.72*k(t)});plank(sc,360);
  shelfRow(sc,[['ultra',150],['plant',345],['masssoy',745],['isosoy',930]],680,190).forEach(i=>i.fn=(it,t)=>{it.O=1-.72*k(t)});plank(sc,680);
  glow(sc,540,470,330,'rgba(246,150,30,.34)',{at:15.95,an:'fade'});
  A(sc,tub(440),{x:540,y:580}).fn=(it,t)=>{const q=eOB(cl((t-15.95)/.5));it.S=.44+.56*q;it.Y=578-88*q};
  A(sc,crown(),{x:540,y:222,at:16.75,an:'drop',s:1.1,r:-3});burst(sc,540,230,17.0,140,70);
  A(sc,pill('ขายดีที่สุด 2026',RED,'#fff',58,560),{x:540,y:712,at:17.3,an:'stamp',r:-2});fade(sc)}});

// ===================== 9 19.04–22.88 looking for the best value in this brand =====================
scene({s:19.04,e:22.88,tr:'zoom',cam:[[19.04,1,540,540],[21.0,1,540,540],[22.0,1.04,540,520],[23.3,1.07,540,520]],
 caps:[{at:19.12,out:20.96,html:`ใครจะเปลี่ยนมากิน${hy('ฟิตเวย์')}`,size:76},{at:21.04,html:`หาตัวที่${hy('คุ้มที่สุด')}`,cls:'big'}],
 build(sc){
  shelfRow(sc,[['max',110],['pea',290],['zero',455],['clear',620],['babe',795],['casein',975]],400,220);plank(sc,400);
  shelfRow(sc,[['ultra',150],['plant',355]],715,220);A(sc,tub(230),{x:590,y:592});shelfRow(sc,[['masssoy',840],['isosoy',1005]],715,220);plank(sc,715);
  lens(sc,{at:19.3,k:1.75,r:140,path:[[19.3,150,300],[20.0,455,300],[20.7,850,300],[21.4,840,610],[22.0,590,592],[23.4,590,592]]});
  burst(sc,590,592,22.1,190,70);A(sc,check(GR2),{x:735,y:470,at:22.2,an:'stamp',s:1.3});fade(sc)}});

// ===================== 10 22.88–26 this one: lasts long, high protein, not expensive =====================
scene({s:22.88,e:26,tr:'slide',cam:[[22.88,1,540,540],[26.4,1.05,540,520]],
 caps:[{at:22.94,out:23.66,html:`ต้อง${hy('ตัวนี้เลย')}`,cls:'big'},{at:23.72,out:24.36,html:hy('กินได้นาน'),cls:'big'},{at:24.42,out:25.18,html:hy('โปรตีนสูง'),cls:'big'},{at:25.24,html:hy('ราคาไม่แพง'),cls:'big'}],
 build(sc){glow(sc,300,440,320);
  vid(sc,'pan',{x:290,y:440,w:470,h:640,rx:34,t0:22.88,sp:.55,fx:.6});
  [['กินได้นาน',23.72],['โปรตีนสูง',24.42],['ราคาไม่แพง',25.24]].forEach(([n,a],i)=>{const y=235+i*200;A(sc,`<g ${SH}><rect x="-235" y="-72" width="470" height="144" rx="30" fill="${CRM}" ${K6}/></g><text x="38" y="21" text-anchor="middle" font-family="K" font-weight="900" font-size="56" fill="${INK}">${n}</text>`,{x:800,y});
   A(sc,`<circle r="36" fill="#fff" ${K6}/>`,{x:622,y});A(sc,check(GR2),{x:622,y,at:a,an:'stamp',s:1.12})});fade(sc)}});

// ===================== 11 26–30.74 226 scoops = 113 times =====================
scene({s:26,e:30.74,tr:'zoom',cam:[[26,1,540,540],[29.5,1.06,540,500],[31.2,1.08,540,500]],
 caps:[{at:26.08,out:27.34,html:`2 ช้อน = ${hy('1 ครั้ง')}`,cls:'big'},{at:27.42,out:29.52,html:`กินได้ถึง ${hy('226 ช้อน')}`,cls:'big'},{at:29.6,html:`หรือ ${hy('113 ครั้ง')}`,cls:'big'}],
 build(sc){full(sc,'pow',{t0:26,sp:.85});shade(sc);
  const p=A(sc,pill('2 ช้อน = 1 ครั้ง',CRM,INK,58,520),{x:540,y:200,at:26.2,an:'down',out:29.4});
  const n=A(sc,`<g class="n"></g>`,{x:540,y:570,at:27.5,an:'pop',out:29.52});n.fn=(it,t)=>{const v=Math.round(226*eOC(cl((t-27.5)/1.05)));it.inner.querySelector('.n').innerHTML=big(v,250);thump(it,t,28.6,.1)};
  A(sc,txt('ช้อน',76,'#fff',14),{x:540,y:672,at:27.6,an:'pop',out:29.52});
  A(sc,big('113',270),{x:540,y:570,at:29.72,an:'stamp'});A(sc,txt('ครั้ง',80,'#fff',14),{x:540,y:676,at:29.85,an:'pop'});burst(sc,540,480,29.76,270,90)}});

// ===================== 12 30.74–33.78 cheap and true to the label =====================
scene({s:30.74,e:33.78,tr:'slide',cam:[[30.74,1,540,540],[32.2,1,540,540],[32.8,1.04,540,520],[34.2,1.07,540,520]],
 caps:[{at:30.82,out:32.2,html:`หาโปรตีน${tl('ราคาถูก')}`,cls:'big'},{at:32.3,html:`และ${hy('ไม่ตกฉลาก')}`,cls:'big'}],
 build(sc){glow(sc,540,400,340);
  A(sc,tub(500),{x:540,y:350}).fn=(it,t)=>{it.R=1.2*Math.sin(t*2)};
  A(sc,tag('ราคาถูก',GR2,'#fff',270,60),{x:880,y:250,at:31.3,an:'stamp',r:8,out:32.2});
  lens(sc,{at:32.2,k:2.4,r:128,path:[[32.2,820,560],[32.6,416,478],[34.2,416,478]]});
  A(sc,`<g ${SH}><clipPath id="lab"><rect x="-430" y="-68" width="860" height="136" rx="26"/></clipPath><image href="lab.png" x="-430" y="-68" width="860" height="136" preserveAspectRatio="xMidYMid slice" clip-path="url(#lab)"/><rect x="-430" y="-68" width="860" height="136" rx="26" fill="none" stroke="#fff" stroke-width="8"/></g>`,{x:540,y:714,at:32.75,an:'up'});fade(sc)}});

// ===================== 13 33.78–36.84 the sum =====================
scene({s:33.78,e:36.84,tr:'zoom',cam:[[33.78,1,540,540],[35.2,1,540,540],[35.8,1.05,540,540],[37.3,1.08,540,540]],
 caps:[{at:33.86,out:34.62,html:`ต้อง${hy('ตัวนี้เลย')}`,cls:'big'},{at:34.7,out:35.82,html:`หารเฉลี่ยมาแล้ว`,cls:'big'},{at:35.9,html:`ครั้งละ${hy('10 กว่าบาท')}`,cls:'big'}],
 build(sc){glow(sc,540,430,340);
  A(sc,tub(300),{x:250,y:330}).fn=(it,t)=>{const u=eIO(cl((t-34.3)/.4));it.X=540-290*u;it.Y=450-120*u;it.S=1.6-.6*u};
  A(sc,s1669(470),{x:720,y:240,at:34.6,an:'right'});
  A(sc,txt('÷  113 ครั้ง',92,'#fff',14),{x:720,y:450,at:35.0,an:'pop'});
  A(sc,`<path class="drw" d="M-420 0H420" stroke="#fff" stroke-width="11" stroke-linecap="round"/>`,{x:540,y:530,at:35.5}).fn=(it,t)=>drawOn(it.inner,eIO(cl((t-35.5)/.3)));
  A(sc,big('= 10 กว่าบาท',128),{x:540,y:672,at:35.95,an:'stamp'});fade(sc)}});

// ===================== 14 36.84–38.5 price differs over time =====================
scene({s:36.84,e:38.5,tr:'slide',cam:[[36.84,1,540,540],[38.9,1.06,540,500]],caps:[{at:36.92,html:`ราคาแต่ละช่วง<span class="bx">ไม่เท่ากัน</span>`,size:75}],
 build(sc){glow(sc,540,450,340);const f=x=>450-150*Math.sin((x-120)/840*Math.PI*2.5+.6)*(1-.15*(x-120)/840);
  let d='';for(let x=130;x<=950;x+=10)d+=(d?'L':'M')+x+' '+f(x);
  A(sc,`<path d="M110 170V700H980" fill="none" stroke="#8C93A0" stroke-width="9" stroke-linecap="round" stroke-linejoin="round"/>`,{});
  const l=A(sc,`<path class="drw" d="${d}" fill="none" stroke="${GLD}" stroke-width="16" stroke-linecap="round" stroke-linejoin="round"/>`,{});const u=t=>eIO(cl((t-37)/1.25));l.fn=(it,t)=>drawOn(it.inner,u(t));
  A(sc,tag('ราคา',RED,'#fff',210,68),{x:0,y:0}).fn=(it,t)=>{const x=130+820*u(t);it.X=Math.min(870,Math.max(200,x));it.Y=f(x)-8;it.R=5*Math.sin(t*7)};fade(sc)}});

// ===================== 15 38.5–40.54 coupons rain at the start of the month =====================
const coupon=(w,c)=>`<g ${SH}><path d="M${-w/2} ${-w*.24}H${w/2}V${-w*.08}A${w*.08} ${w*.08} 0 0 0 ${w/2} ${w*.08}V${w*.24}H${-w/2}V${w*.08}A${w*.08} ${w*.08} 0 0 0 ${-w/2} ${-w*.08}Z" fill="${c||RED}" ${K6}/><path d="M${w*.2} ${-w*.18}V${w*.18}" stroke="#fff" stroke-width="5" stroke-dasharray="9 9"/></g><text x="${-w*.1}" y="${w*.075}" text-anchor="middle" font-family="K" font-weight="900" font-size="${w*.2}" fill="#fff">คูปอง</text>`;
scene({s:38.5,e:40.54,tr:'zoom',cam:[[38.5,1,540,540],[40.9,1.07,540,500]],caps:[{at:38.58,out:39.76,html:`บางช่วง${hy('คูปองเยอะ')}`,cls:'big'},{at:39.84,html:`เป็นช่วง${hy('ต้นเดือน')}`,cls:'big'}],
 build(sc){glow(sc,540,450,340);const W=640,H=480;A(sc,calendar(W,H,'ต้นเดือน'),{x:540,y:470});
  for(let i=0;i<10;i++){const x=540+(i%5-2)*122,y=470-H/2+190+(i/5|0)*150;A(sc,`<rect class="bg" x="-54" y="-62" width="108" height="124" rx="18" fill="${GLD}" opacity="0"/><text y="25" text-anchor="middle" font-family="K" font-weight="900" font-size="70" fill="${INK}">${i+1}</text>`,{x,y}).fn=(it,t)=>it.inner.querySelector('.bg').setAttribute('opacity',cl((t-39.8-i*.03)/.14))}
  for(let i=0;i<12;i++){const x=[80,1000,330,860,985,440,95,130,960,760,60,1010][i],v=520+70*(i%4),a=38.55+(i*.13);A(sc,coupon(170+(i%3)*24,[RED,ORG,GR2][i%3]),{x,y:0,r:-20+i*13%40}).fn=(it,t)=>{it.Y=-120+(t-a)*v;it.R=(-20+i*13%40)+14*Math.sin(t*4+i);it.O=t<a?0:1-(x>200&&x<900?cl((t-39.75)/.2):0)}}
  fade(sc)}});

// ===================== 16 40.54–42.36 2,188 → 1,669 =====================
scene({s:40.54,e:42.36,tr:'slide',cam:[[40.54,1,540,540],[42.8,1.06,540,520]],caps:[{at:40.6,out:41.3,html:`จาก 2,000 กว่า`,cls:'big'},{at:41.36,html:`เหลือ ${hy('1,600 กว่า')}`,cls:'big'}],
 build(sc){glow(sc,540,450,340);const W=600,H=W*174/520;
  A(sc,card(W,H,`<image href="p2188a.png" x="-278" y="-84" width="478" height="${478*98/398}"/><image href="p2188b.png" x="-284" y="38" width="196" height="40"/>`),{x:540,y:298}).fn=(it,t)=>thump(it,t,40.75);
  A(sc,s1669(W),{x:540,y:622}).fn=(it,t)=>thump(it,t,41.4);
  A(sc,pill('ช่วงปกติ',RED,'#fff',46,280),{x:350,y:168});A(sc,pill('ต้นเดือน',ORG,INK,46,280),{x:350,y:492});
  A(sc,`<g ${SH}><path d="M-30 -46H30V4H64L0 58L-64 4H-30Z" fill="${GR2}" ${K6}/></g>`,{x:660,y:460,at:41.1,an:'down'});
  ring(sc,549,275,134,54,40.85,-2,null,10);ring(sc,622,594,130,54,41.5,-2,null,10,'#FFD766');fade(sc)}});

// ---------- phone ----------
const phone=(tx,c)=>`<g ${SH}><rect x="-150" y="-270" width="300" height="540" rx="42" fill="#0B0C0F" stroke="#8C93A0" stroke-width="7"/><rect x="-134" y="-254" width="268" height="508" rx="30" fill="#2B303B"/><path d="M-134 0V-224A30 30 0 0 1 -104 -254H104A30 30 0 0 1 134 -224V0Z" fill="#4A3A22"/></g><image href="tub.png" x="-92" y="-228" width="184" height="${184*TR0}"/><rect x="-118" y="26" width="236" height="104" rx="22" fill="${c}" ${K6}/><text y="99" text-anchor="middle" font-family="K" font-weight="900" font-size="62" fill="#fff">${tx}</text><path d="M-104 176H60M-104 212H10" stroke="rgba(255,255,255,.35)" stroke-width="11" stroke-linecap="round"/>`;
// ===================== 17 42.36–43.92 two people, two prices =====================
scene({s:42.36,e:43.92,tr:'zoom',cam:[[42.36,1,540,540],[44.4,1.06,540,500]],caps:[{at:42.44,html:`แต่ละคน<span class="bx">อาจไม่เท่ากัน</span>`,size:80}],
 build(sc){glow(sc,540,450,350);
  [[300,'฿16XX',GR2,'คนที่ 1'],[780,'฿ ? ? ?',ORG,'คนที่ 2']].forEach(([x,t0,c,n],i)=>{A(sc,phone(t0,c),{x,y:440,at:42.4+i*.12,an:i?'right':'left',r:i?3:-3});A(sc,pill(n,CRM,INK,42,210),{x,y:148,at:42.7+i*.12,an:'pop'})});
  A(sc,`<circle r="72" fill="${RED}" ${K6}/><path d="M-32 -16H32M-32 16H32M18 -38L-18 38" stroke="#fff" stroke-width="13" stroke-linecap="round"/>`,{x:540,y:510,at:43.1,an:'stamp'});fade(sc)}});

// ===================== 18 43.92–47.1 try it; not over 2,000 → order =====================
scene({s:43.92,e:47.3,tr:'slide',cam:[[43.92,1,540,540],[44.9,1,540,540],[45.4,1.03,540,530],[47.4,1.07,540,530]],
 caps:[{at:44.0,out:44.86,html:`ลอง${hy('กดดู')}ครับ`,cls:'big'},{at:44.94,out:45.72,html:`ถ้า${tl('ไม่เกิน 2,000')}`,cls:'big'},{at:45.8,html:hy('สั่งได้เลย !'),cls:'big'}],
 build(sc){glow(sc,540,450,360,'rgba(53,196,106,.2)');
  A(sc,tub(440),{x:320,y:440,float:1});
  A(sc,card(420,150,`<text y="38" text-anchor="middle" font-family="K" font-weight="900" font-size="104" fill="${RED}">฿2,000</text>`),{x:795,y:230,at:44.5,an:'down'});
  A(sc,`<path d="M-230 0H230" stroke="${RED}" stroke-width="12" stroke-linecap="round" stroke-dasharray="34 24"/>`,{x:795,y:345,at:44.6,an:'fade'});
  A(sc,s1669(420),{x:795,y:450}).fn=(it,t)=>{const u=eOC(cl((t-45)/.5));it.Y=580-125*u;thump(it,t,45.5,.05)};
  A(sc,check(GR2),{x:985,y:385,at:45.6,an:'stamp',s:1.2});
  const b=A(sc,`<g ${SH}><rect x="-200" y="-58" width="400" height="116" rx="58" fill="#fff" ${K6}/></g><g transform="translate(-122 4) scale(1.05)">${basket()}</g><text x="46" y="20" text-anchor="middle" font-family="K" font-weight="900" font-size="60" fill="${INK}">สั่งเลย</text>`,{x:795,y:660,at:45.85,an:'pop'});
  b.pulse=10;fade(sc)}});
