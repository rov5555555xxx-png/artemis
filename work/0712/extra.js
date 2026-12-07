// 03/12 (f) native 1:1 — product-colour themes: old = blue, iCAP = black + silver. Flat infographic style.
const SIL='#E9B949',SIL2='#A97A1E',BLU='#3FA2E8',BLD='#1F4FA8';
function halo(cx,cy,r,t,col){let s=`<circle cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke="${col}" stroke-width="5" opacity=".35"/>`;
 s+=`<circle cx="${cx}" cy="${cy}" r="${r+34}" fill="none" stroke="${col}" stroke-width="10" stroke-dasharray="30 26" opacity=".55" transform="rotate(${t*25} ${cx} ${cy})"/>`;
 s+=`<circle cx="${cx}" cy="${cy}" r="${r-40}" fill="${col}" opacity=".08"/>`;return s}
function chip(x,y,txt,p,bg,fg,fs,stroke){if(p<=0)return '';const k=eOB(cl(p));fs=fs||40;const w=txt.length*fs*0.56+70,h=fs*1.75;
 return `<g transform="translate(${x} ${y}) scale(${k})"><rect x="${-w/2}" y="${-h/2}" width="${w}" height="${h}" rx="${h*0.3}" fill="${bg}" ${stroke?`stroke="${stroke}" stroke-width="5"`:''}/><text y="${fs*0.36}" text-anchor="middle" font-family="K" font-weight="900" font-size="${fs}" fill="${fg}">${txt}</text></g>`}
function vsBadge(x,y,t){return `<g transform="translate(${x} ${y}) scale(${1+0.05*Math.sin(t*5)})"><circle r="78" fill="#fff" stroke="#141414" stroke-width="8"/><text y="26" text-anchor="middle" font-family="K" font-weight="900" font-size="74" fill="#E5484D">VS</text></g>`}
function meter(x,y,w,v,col,lab){return `<g><rect x="${x}" y="${y}" width="${w}" height="64" rx="32" fill="rgba(255,255,255,.14)" stroke="rgba(255,255,255,.45)" stroke-width="4"/><rect x="${x+8}" y="${y+8}" width="${Math.max(0,(w-16)*v)}" height="48" rx="24" fill="${col}"/><text x="${x+w/2}" y="${y-22}" text-anchor="middle" font-family="K" font-weight="900" font-size="40" fill="#fff">${lab}</text></g>`}
function bars(x0,y0,W,H,fn,prog,col,hl,n){n=n||9;let s=`<rect x="${x0-50}" y="${y0-H-80}" width="${W+100}" height="${H+170}" rx="34" fill="rgba(0,0,0,.28)"/><path d="M${x0-10} ${y0} H${x0+W+10}" stroke="rgba(255,255,255,.6)" stroke-width="5"/>`;
 const bw=W/n*0.62;for(let i=0;i<n;i++){const x=x0+W*(i+0.5)/n;const p=cl(prog*n-i);const h=H*fn(i)*eOC(p);
  s+=`<rect x="${x-bw/2}" y="${y0-h}" width="${bw}" height="${h}" rx="14" fill="${hl&&hl.includes(i)?col:col}" opacity="${hl&&!hl.includes(i)?0.45:1}"/>`;
  s+=`<text x="${x}" y="${y0+46}" text-anchor="middle" font-family="K" font-weight="800" font-size="32" fill="rgba(255,255,255,.75)">${i}</text>`}
 s+=`<text x="${x0+W+10}" y="${y0+46}" text-anchor="start" font-family="K" font-weight="800" font-size="30" fill="rgba(255,255,255,.75)"> ชม.</text>`;return s}
const fOld=h=>[0.12,0.7,1.0,0.72,0.48,0.3,0.18,0.1,0.05][h], fNew=h=>[0.1,0.62,0.82,0.85,0.86,0.86,0.86,0.66,0.46,0.3,0.17][h];
function annot(cx,cy,rx,ry,p,rot){rot=rot==null?-5:rot;if(p<=0)return '';const k=eOC(cl(p)),L=Math.PI*(3*(rx+ry)-Math.sqrt((3*rx+ry)*(rx+3*ry)))*1.06;return `<ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}" fill="none" stroke="#FF3B3F" stroke-width="10" stroke-linecap="round" stroke-dasharray="${L}" stroke-dashoffset="${L*(1-k)}" transform="rotate(${rot} ${cx} ${cy})"/>`}
function tile(x,y,w,h,head,val,dark,p,big,fs){if(p<=0)return '';const k=eOB(cl(p));return `<g transform="translate(${x+w/2} ${y+h/2}) scale(${k}) translate(${-x-w/2} ${-y-h/2})"><rect x="${x}" y="${y}" width="${w}" height="${h}" rx="30" fill="${dark?'#141414':'#fff'}" stroke="${dark?SIL:'#BFD6F5'}" stroke-width="6"/><text x="${x+w/2}" y="${y+62}" text-anchor="middle" font-family="K" font-weight="800" font-size="36" fill="${dark?SIL:'#5B7BB0'}">${head}</text><text x="${x+w/2}" y="${y+h-44}" text-anchor="middle" font-family="K" font-weight="900" font-size="${fs||(big?86:70)}" fill="${dark?'#fff':BLD}">${val}</text></g>`}
function podium(cx,by,w,h,col,num,p){if(p<=0)return '';const k=eOC(cl(p));const hh=h*k;return `<rect x="${cx-w/2}" y="${by-hh}" width="${w}" height="${hh}" rx="14" fill="${col}"/><text x="${cx}" y="${by-hh+90}" text-anchor="middle" font-family="K" font-weight="900" font-size="90" fill="rgba(0,0,0,.35)">${num}</text>`}
function medal(x,y,s,p){if(p<=0)return '';return `<g transform="translate(${x} ${y}) scale(${s*eOB(cl(p))})"><path d="M-40 -110 L-10 -30 M40 -110 L10 -30" stroke="#E5484D" stroke-width="26"/><circle r="62" fill="#E7EAF0" stroke="${SIL2}" stroke-width="8"/><circle r="44" fill="none" stroke="${SIL2}" stroke-width="4"/><text y="18" text-anchor="middle" font-family="K" font-weight="900" font-size="52" fill="#141414">1</text></g>`}
function tickRow(x,y,txt,p){if(p<=0)return '';const k=eOB(cl(p));return `<g transform="translate(${x} ${y}) scale(${k})"><rect x="-20" y="-50" width="${txt.length*26+150}" height="100" rx="26" fill="#fff"/><circle cx="40" cy="0" r="32" fill="#2EC4B6"/><path d="M24 2 l11 11 22 -24" stroke="#fff" stroke-width="9" fill="none" stroke-linecap="round" stroke-linejoin="round"/><text x="92" y="16" font-family="K" font-weight="900" font-size="46" fill="#141414">${txt}</text></g>`}
function shine(x,y,s,p){return sparkle(x,y,s,p).replace(/fill="#F[0-9A-F]+"/,'fill="#fff"')}
function arw(x1,y1,x2,y2,col,p){if(p<=0)return '';const k=eOC(cl(p));const ex=x1+(x2-x1)*k,ey=y1+(y2-y1)*k,a=Math.atan2(y2-y1,x2-x1)*57.3;
 return `<path d="M${x1} ${y1} L${ex} ${ey}" stroke="rgba(0,0,0,.35)" stroke-width="22" stroke-linecap="round" transform="translate(0 6)"/><path d="M${x1} ${y1} L${ex} ${ey}" stroke="${col}" stroke-width="16" stroke-linecap="round"/><g transform="translate(${ex} ${ey}) rotate(${a})"><path d="M14 0 L-34 -30 L-24 0 L-34 30Z" fill="${col}" stroke="${col}" stroke-width="6" stroke-linejoin="round"/></g>`}
const bx=(i,n=9)=>250+940*(i+0.5)/n, by=(f,i)=>940-560*f(i)-55;

function plainJar(cx,by,h,op){const w=h*0.72,x=cx-w/2,y=by-h;op=op==null?1:op;return `<g opacity="${op}"><rect x="${x+w*0.18}" y="${y}" width="${w*0.64}" height="${h*0.16}" rx="10" fill="#F2F4F7" stroke="#B9C0CC" stroke-width="5"/><rect x="${x}" y="${y+h*0.15}" width="${w}" height="${h*0.85}" rx="${w*0.16}" fill="#FFFFFF" stroke="#B9C0CC" stroke-width="5"/><rect x="${x+8}" y="${y+h*0.42}" width="${w-16}" height="${h*0.3}" fill="#DDE2EA"/><text x="${cx}" y="${y+h*0.62}" text-anchor="middle" font-family="K" font-weight="900" font-size="${h*0.12}" fill="#5E6B80">ZINC</text></g>`}
function coin(x,y,r,top,bot,dark){return `<g><circle cx="${x}" cy="${y+8}" r="${r}" fill="rgba(0,0,0,.3)"/><circle cx="${x}" cy="${y}" r="${r}" fill="${dark?'#E7EAF0':'#B9C2D0'}" stroke="${dark?'#8E949F':'#7D889A'}" stroke-width="8"/><circle cx="${x}" cy="${y}" r="${r*0.78}" fill="none" stroke="${dark?'#8E949F':'#7D889A'}" stroke-width="4"/><text x="${x}" y="${y+r*0.2}" text-anchor="middle" font-family="K" font-weight="900" font-size="${r*0.62}" fill="#2B2F38">${top}</text><text x="${x}" y="${y+r*0.55}" text-anchor="middle" font-family="K" font-weight="800" font-size="${r*0.2}" fill="#2B2F38">${bot}</text></g>`}
function numB(x,y,n,s,p){if(p<=0)return '';const k=eOB(cl(p))*s;return `<g transform="translate(${x} ${y}) scale(${k})"><circle r="70" fill="#E5484D" stroke="#fff" stroke-width="8"/><text y="30" text-anchor="middle" font-family="K" font-weight="900" font-size="90" fill="#fff">${n}</text></g>`}
function body(cx,cy,s,fill){return `<g transform="translate(${cx} ${cy}) scale(${s})"><circle cx="0" cy="-250" r="80" fill="${fill}"/><path d="M-150 -140 Q0 -180 150 -140 L175 160 Q0 190 -175 160Z" fill="${fill}"/><rect x="-130" y="150" width="105" height="230" rx="40" fill="${fill}"/><rect x="25" y="150" width="105" height="230" rx="40" fill="${fill}"/></g>`}
window.extra=function(t){
 const on=(a,b)=>t>=a-0.05&&t<b+0.45;
 // S1 title: iCAP jar centred + big "2" badge
 if(on(0,1.75)){let s=halo(720,620,380,t,SIL)+jarAt('jar.png',720,960,700);
  s+=numB(1120,330,'2',1.25+0.06*Math.sin(t*7),1)+chip(1120,470,'จุดเด่น',1,'#fff','#141414',46);
  for(let i=0;i<5;i++)s+=shine(380+i*170,240+(i%2)*720,1.2,((t*0.8+i/5)%1));
  $('v1').innerHTML=s}
 // S2 point 1: absorption meter generic vs iCAP (big)
 if(on(1.75,3.0)){const lt=t-1.75;let s=numB(720,200,'1',1,1);
  s+=plainJar(380,780,560,0.9)+chip(380,150,'ซิงค์ทั่วไป',1,'#8A93A3','#fff',50);
  s+=jarAt('jar.png',1060,780,600)+chip(1060,150,'iCAP',1,SIL,'#141414',54);
  s+=meter(130,880,500,0.45*eOC(cl((lt-0.1)/0.6)),'#9AA6B8','การดูดซึม')+meter(810,880,500,0.92*eOC(cl((lt-0.2)/0.7)),SIL,'การดูดซึม');
  s+=vsBadge(720,520,t)+annot(1060,892,315,95,(lt-0.8)/0.25,0);
  $('v2').innerHTML=s}
 // S3a point 2: zinc locked in a vault (door swings shut, wheel spins)
 if(on(3.0,4.3)){const lt=t-3.0;let s=numB(170,200,'2',1,1)+halo(620,600,340,t,SIL);
  const cx=620,cy=600,R=230;
  s+=`<rect x="${cx-290}" y="${cy-290}" width="580" height="580" rx="60" fill="#2A2620" stroke="${SIL}" stroke-width="12"/><rect x="${cx-262}" y="${cy-262}" width="524" height="524" rx="44" fill="none" stroke="rgba(233,185,73,.35)" stroke-width="4"/>`;
  s+=`<circle cx="${cx}" cy="${cy}" r="${R}" fill="#0E0C09" stroke="#5A4A2A" stroke-width="8"/>`;
  [[-70,-40],[70,-40],[0,70]].forEach(([dx,dy],i)=>{s+=`<g transform="translate(${cx+dx} ${cy+dy+Math.sin(t*4+i)*6})"><circle r="68" fill="${SIL}" stroke="#FFF1C4" stroke-width="5"/><text y="20" text-anchor="middle" font-family="K" font-weight="900" font-size="56" fill="#4A3409">Zn</text></g>`});
  const d=eIO(cl((lt-0.25)/0.4)),sx=Math.max(0.04,d),rot=eOC(cl((lt-0.7)/0.45))*180;
  s+=`<g transform="translate(${cx-R} ${cy}) scale(${sx} 1) translate(${R} 0)"><circle r="${R}" fill="url(#vd3)" stroke="#FFF1C4" stroke-width="8"/><circle r="${R-34}" fill="none" stroke="rgba(74,52,9,.5)" stroke-width="6"/>${[...Array(12)].map((_,i)=>{const a=i/12*6.283;return `<circle cx="${Math.cos(a)*(R-17)}" cy="${Math.sin(a)*(R-17)}" r="8" fill="#7A5B1E"/>`}).join('')}<g transform="rotate(${rot})"><circle r="40" fill="#7A5B1E"/>${[0,60,120].map(a=>`<g transform="rotate(${a})"><rect x="-130" y="-11" width="260" height="22" rx="11" fill="#7A5B1E"/><circle cx="-130" r="20" fill="#7A5B1E"/><circle cx="130" r="20" fill="#7A5B1E"/></g>`).join('')}</g></g>`;
  s=`<defs><radialGradient id="vd3" cx=".4" cy=".35"><stop offset="0" stop-color="#FFE7A8"/><stop offset=".6" stop-color="#E9B949"/><stop offset="1" stop-color="#A97A1E"/></radialGradient></defs>`+s;
  if(lt>1.0){const q=cl((lt-1.0)/0.3);s+=`<circle cx="${cx}" cy="${cy}" r="${260+180*q}" fill="none" stroke="#FFE29A" stroke-width="${12*(1-q)}" opacity="${1-q}"/>`}
  s+=chip(cx,250,'ล็อกไว้!',cl((lt-0.95)/0.2),'#E5484D','#fff',52)+jarAt('jar.png',1150,1010,400);
  $('v3').innerHTML=s}
 // S3b clock ring filling to 6 h
 if(on(4.3,6.0)){const lt=t-4.3;let s=numB(170,200,'2',1,1);
  const p=eOC(cl((lt-0.05)/1.2)),R=300,cx=720,cy=600,a=p*6/12*6.283;
  s+=`<circle cx="${cx}" cy="${cy}" r="${R}" fill="rgba(255,255,255,.06)" stroke="rgba(255,255,255,.18)" stroke-width="40"/>`;
  s+=`<path d="M${cx} ${cy-R} A${R} ${R} 0 ${a>Math.PI?1:0} 1 ${cx+R*Math.sin(a)} ${cy-R*Math.cos(a)}" fill="none" stroke="${SIL}" stroke-width="40" stroke-linecap="round"/>`;
  for(let h=0;h<12;h++){const b=h/12*6.283;s+=`<text x="${cx+(R-80)*Math.sin(b)}" y="${cy-(R-80)*Math.cos(b)+14}" text-anchor="middle" font-family="K" font-weight="800" font-size="40" fill="${h<=6&&h>0&&h<=p*6+0.01?'#fff':'rgba(255,255,255,.35)'}">${h||12}</text>`}
  s+=`<text x="${cx}" y="${cy+40}" text-anchor="middle" font-family="K" font-weight="900" font-size="150" fill="#fff">${Math.round(p*6)}</text><text x="${cx}" y="${cy+110}" text-anchor="middle" font-family="K" font-weight="900" font-size="54" fill="${SIL}">ชม.</text>`;
  if(lt>1.25){const q=cl((lt-1.25)/0.4);s+=`<circle cx="${cx}" cy="${cy}" r="${R+30+120*q}" fill="none" stroke="#FFE29A" stroke-width="${14*(1-q)}" opacity="${1-q}"/>`}
  s+=jarAt('jar.png',1200,1010,300);
  $('v3b').innerHTML=s}
 // S4 bisglycinate vs normal form (coins + meters)
 if(on(6.0,10.15)){const lt=t-6.0;const dm=cl((lt-2.5)/0.3);let s='';
  s+=`<g opacity="${1-0.5*dm}">`+coin(380,500,170,'Zn','ฟอร์มปกติ',0)+meter(160,800,440,0.4*eOC(cl((lt-0.3)/0.8)),'#9AA6B8','การดูดซึม')+'</g>';
  s+=coin(1060,500,190,'Zn','BISGLYCINATE',1)+meter(840,800,440,0.78*eOC(cl((lt-0.5)/0.8)),SIL,'การดูดซึม');
  s+=vsBadge(720,500,t)+annot(1060,500,240,240,(lt-2.6)/0.3);
  s+=chip(1060,230,'ดูดซึมดี',cl((lt-1.2)/0.3),'#fff','#141414',46);
  $('v4').innerHTML=s}
 // S5 bisglycinate -> upgraded to iCAP (arrow), then real capsule photo big
 if(on(10.15,13.85)){const lt=t-10.15;let s='';const ph=eIO(cl((lt-1.55)/0.4));
  s+=`<g opacity="${1-ph}">`+coin(330,600,190,'Zn','BISGLYCINATE',1)+chip(330,860,'ดีอยู่แล้ว',1,'#fff','#141414',46);
  s+=arw(560,600,800,600,'#2EE59D',(lt-0.15)/0.4)+chip(680,500,'อัปเกรด!',cl((lt-0.35)/0.3),'#2EE59D','#141414',46);
  if(lt>0.5){const k=eOB(cl((lt-0.5)/0.4));s+=`<g transform="translate(1060 880) scale(${k}) translate(-1060 -880)">${jarAt('jar.png',1060,880,620)}</g>`}
  s+='</g>';
  if(ph>0){const k=0.6+0.4*eOB(ph);s+=halo(720,580,400,t,SIL)+`<g transform="translate(720 580) scale(${k})" opacity="${ph}"><rect x="-360" y="-360" width="720" height="790" rx="26" fill="#fff" stroke="${SIL}" stroke-width="8"/><image href="ph1.jpg" x="-332" y="-332" width="664" height="664" preserveAspectRatio="xMidYMid slice"/><text y="400" text-anchor="middle" font-family="K" font-weight="900" font-size="48" fill="#141414">iCAP Pellet Technology</text></g>`;
   s+=annot(700,640,190,140,(lt-2.4)/0.3)}
  for(let i=0;i<4;i++)s+=shine(250+i*320,180+(i%2)*700,1.1,((t*0.8+i/4)%1));
  $('v5').innerHTML=s}
 // S6 timeline bars: generic short, iCAP long with lock
 if(on(13.85,17.3)){const lt=t-13.85;let s='';const x0=300,W=960,X=h=>x0+W*h/8;
  s+=`<rect x="140" y="230" width="1180" height="760" rx="34" fill="rgba(0,0,0,.28)"/>`;
  for(let h=0;h<=8;h++)s+=`<path d="M${X(h)} 330 V880" stroke="rgba(255,255,255,.12)" stroke-width="3"/><text x="${X(h)}" y="935" text-anchor="middle" font-family="K" font-weight="800" font-size="34" fill="rgba(255,255,255,.75)">${h}</text>`;
  s+=`<text x="${X(8)+60}" y="935" font-family="K" font-weight="800" font-size="30" fill="rgba(255,255,255,.75)">ชม.</text>`;
  s+=plainJar(215,520,190,0.95)+jarAt('jar.png',215,820,210)+chip(X(1.15),340,'ซิงค์ทั่วไป',1,'#8A93A3','#fff',40)+chip(X(0.6),630,'iCAP',1,SIL,'#141414',44);
  const g=eOC(cl((lt-0.2)/0.6))*2.3,n=eOC(cl((lt-0.3)/1.3))*6;
  s+=`<rect x="${x0}" y="400" width="${W*g/8}" height="90" rx="45" fill="#9AA6B8"/>`;
  s+=`<rect x="${x0}" y="690" width="${W*n/8}" height="90" rx="45" fill="${SIL}"/>`;
  if(lt>1.6){const k=eOB(cl((lt-1.6)/0.3));s+=`<g transform="translate(${X(2.3)+70} 445) scale(${k})"><circle r="44" fill="#E5484D"/><path d="M-18 -18 L18 18 M18 -18 L-18 18" stroke="#fff" stroke-width="11" stroke-linecap="round"/></g>`}
  s+=`<g transform="translate(${X(n)+75} 735)">${lock(0,0,0.65,false,SIL)}</g>`;
  s+=chip(X(6),620,'6 ชม.',cl((lt-1.4)/0.3),'#E5484D','#fff',46);
  $('v6').innerHTML=s}
 // S7 longer stay -> body uses more: body filling + counter
 if(on(17.3,19.6)){const lt=t-17.3;let s='';const f=eOC(cl((lt-0.2)/2.0));
  s+=`<defs><mask id="bm7">${body(560,640,1.15,'#fff')}</mask></defs>`+body(560,640,1.15,'rgba(255,255,255,.12)');
  s+=`<g mask="url(#bm7)"><rect x="300" y="${1080-f*820}" width="520" height="900" fill="${SIL}"/></g>`;
  for(let i=0;i<7;i++){const q=((lt*0.9+i/7)%1);s+=`<circle cx="${560+Math.sin(i*2.3)*120}" cy="${200+q*600}" r="18" fill="#fff" opacity="${(1-q)*0.9}"/>`}
  s+=`<text x="1060" y="560" text-anchor="middle" font-family="K" font-weight="900" font-size="140" fill="#fff">${1+Math.round(f*5)} ชม.</text><text x="1060" y="640" text-anchor="middle" font-family="K" font-weight="800" font-size="44" fill="${SIL}">ร่างกายได้ใช้ต่อเนื่อง</text>`;
  s+=arw(1060,880,1060,720,'#2EE59D',(lt-0.4)/0.4)+jarAt('jar.png',1240,1060,260);
  $('v7').innerHTML=s}
 // S8 good absorption = zinc not wasted (generic leaks into toilet, iCAP keeps)
 if(on(19.6,22.45)){const lt=t-19.6;let s='';const BY=520,S=0.8;
  const tx=380,TY=990,tk=eOB(cl((lt-0.3)/0.35));
  s+=`<g transform="translate(${tx} ${TY}) scale(${tk})"><rect x="-75" y="-125" width="150" height="100" rx="16" fill="#F4F6F9" stroke="#B9C0CC" stroke-width="6"/><rect x="-30" y="-110" width="60" height="14" rx="7" fill="#B9C0CC"/><path d="M-112 2 Q-100 92 -48 112 L-54 160 H54 L48 112 Q100 92 112 2Z" fill="#FFFFFF" stroke="#B9C0CC" stroke-width="6"/><ellipse cx="0" cy="0" rx="118" ry="30" fill="#FFFFFF" stroke="#B9C0CC" stroke-width="6"/><ellipse cx="0" cy="2" rx="88" ry="19" fill="#5B9BD5"/></g>`;
  s+=body(tx,BY,S,'rgba(255,255,255,.2)');
  for(let i=0;i<6;i++){const q=((lt*0.7+i/6)%1);const y=260+q*740,x0=tx+Math.sin(i*1.7)*60,x=y>820?tx+(x0-tx)*Math.max(0,1-(y-820)/170):x0;s+=`<circle cx="${x}" cy="${y}" r="15" fill="#C9D2DE" opacity="${y>930?Math.max(0,1-(y-930)/60):1}"/>`}
  s+=chip(tx+205,890,'หลุดออก',cl((lt-1.2)/0.3),'#E5484D','#fff',40);
  s+=body(1060,BY,S,'rgba(233,185,73,.45)');
  for(let i=0;i<10;i++){const a=i*0.63+t*0.8,r=50+((i*37)%75);s+=`<circle cx="${1060+Math.cos(a)*r*0.9}" cy="${BY+Math.sin(a)*r*1.3}" r="15" fill="#fff"/>`}
  s+=chip(380,150,'ซิงค์ทั่วไป',1,'#8A93A3','#fff',44)+chip(1060,150,'iCAP',1,SIL,'#141414',48);
  if(lt>1.1){s+=`<g transform="translate(1060 960) scale(${eOB(cl((lt-1.3)/0.3))})"><circle r="44" fill="#2EC4B6"/><path d="M-20 2 l13 13 26 -28" stroke="#fff" stroke-width="11" fill="none" stroke-linecap="round" stroke-linejoin="round"/></g>`;
   s+=annot(1060,540,210,300,(lt-1.5)/0.3,0)}
  $('v8').innerHTML=s}
 // S9 developed better than other formulas: iCAP on top step, plain jars dimmed
 if(on(22.45,24.5)){const lt=t-22.45;let s=halo(720,560,300,t,SIL);
  s+=`<g opacity=".5">${plainJar(330,960,300,1)}${plainJar(1110,960,300,1)}</g>`;
  s+=`<rect x="520" y="900" width="400" height="140" rx="18" fill="${SIL}"/><text x="720" y="1000" text-anchor="middle" font-family="K" font-weight="900" font-size="90" fill="rgba(0,0,0,.4)">1</text>`;
  const k=eOB(cl((lt-0.1)/0.4));s+=`<g transform="translate(720 900) scale(${k}) translate(-720 -900)">${jarAt('jar.png',720,900,520)}</g>`;
  s+=medal(960,330,1,(lt-0.6)/0.35)+arw(720,330,720,200,'#2EE59D',(lt-0.4)/0.3);
  $('v9').innerHTML=s}
 // S10 quality focus: capsule photo + gold quality seal
 if(on(24.5,26.3)){const lt=t-24.5;let s=halo(640,560,330,t,SIL);
  const k=eOB(cl((lt-0.05)/0.4));s+=`<g transform="translate(640 560) scale(${k}) rotate(-4)"><rect x="-300" y="-300" width="600" height="660" rx="22" fill="#fff" stroke="${SIL}" stroke-width="6"/><image href="ph2.jpg" x="-276" y="-276" width="552" height="552" preserveAspectRatio="xMidYMid slice"/><text y="330" text-anchor="middle" font-family="K" font-weight="900" font-size="40" fill="#141414">Zn · iCAP</text></g>`;
  const q=eOB(cl((lt-0.6)/0.4));s+=`<g transform="translate(1110 830) scale(${q}) rotate(${Math.sin(t*2)*6})"><path d="M-70 60 L-90 170 L-40 140 L-10 190 L10 80Z M70 60 L90 170 L40 140 L10 190 L-10 80Z" fill="#E5484D"/>${[...Array(16)].map((_,i)=>{const a=i/16*6.283;return `<circle cx="${Math.cos(a)*112}" cy="${Math.sin(a)*112}" r="26" fill="${SIL}"/>`}).join('')}<circle r="112" fill="${SIL}" stroke="${SIL2}" stroke-width="6"/><circle r="88" fill="#141414"/><text y="-6" text-anchor="middle" font-family="K" font-weight="900" font-size="46" fill="#fff">คุณภาพ</text><text y="44" text-anchor="middle" font-family="K" font-weight="900" font-size="36" fill="${SIL}">ZINC</text></g>`;
  for(let i=0;i<4;i++)s+=shine(300+i*280,220+(i%2)*600,1.1,((t*0.8+i/4)%1));
  $('v10').innerHTML=s}
 // S11 checklist vs other formula
 if(on(26.3,29.7)){const lt=t-26.3;let s='';
  s+=`<g opacity=".55">${plainJar(330,560,330,1)}</g>`+jarAt('jar.png',1110,580,380)+vsBadge(720,400,t);
  const row=(y,txt,p0)=>{let r=`<rect x="160" y="${y-60}" width="1120" height="120" rx="30" fill="rgba(255,255,255,.08)" stroke="rgba(233,185,73,.4)" stroke-width="3"/><text x="720" y="${y+18}" text-anchor="middle" font-family="K" font-weight="900" font-size="52" fill="#fff">${txt}</text>`;
   const a=eOB(cl((lt-p0)/0.3)),b=eOB(cl((lt-p0-0.25)/0.3));
   r+=`<g transform="translate(330 ${y}) scale(${a})"><circle r="40" fill="#8A93A3"/><path d="M-16 0 H16" stroke="#fff" stroke-width="11" stroke-linecap="round"/></g>`;
   r+=`<g transform="translate(1110 ${y}) scale(${b})"><circle r="44" fill="#2EC4B6"/><path d="M-20 2 l13 13 26 -28" stroke="#fff" stroke-width="11" fill="none" stroke-linecap="round" stroke-linejoin="round"/></g>`;return r};
  s+=row(720,'ดูดซึมดีกว่า',0.7)+row(900,'อยู่ในร่างกายนานกว่า',1.9);
  s+=annot(1110,810,110,190,(lt-2.5)/0.3);
  $('v11').innerHTML=s}

 // S12 two chips merge into jar
 if(on(29.7,32.8)){const lt=t-29.7;let s=halo(720,640,330,t,SIL)+jarAt('jar.png',720,900,520);
  const m=eIO(cl((lt-1.6)/0.6));
  s+=`<g transform="translate(${180*m} ${200*m})" opacity="${1-m}">`+tickRow(200,330,'ดูดซึมดี',(lt-0.1)/0.3)+'</g>';
  s+=`<g transform="translate(${-180*m} ${200*m})" opacity="${1-m}">`+tickRow(860,330,'อยู่นาน',(lt-1.0)/0.3)+'</g>';
  if(m>0.6)s+=chip(720,250,'ครบในเม็ดเดียว',cl((m-0.6)/0.3),'#fff','#141414',48,SIL);
  for(let i=0;i<5;i++)s+=shine(380+i*170,420+(i%2)*420,1.2,((t*0.9+i/5)%1));
  $('v12').innerHTML=s}
 // S13 finale: real capsule photo hero + jar, two ticks
 if(on(32.8,99)){const lt=t-32.8;const k=eOB(cl(lt/0.4));let s=halo(720,560,420,t,SIL);
  s+=`<g transform="translate(560 560) scale(${k}) rotate(-3)"><rect x="-330" y="-330" width="660" height="720" rx="24" fill="#fff" stroke="${SIL}" stroke-width="8"/><image href="ph3.jpg" x="-304" y="-304" width="608" height="608" preserveAspectRatio="xMidYMid slice"/><text y="368" text-anchor="middle" font-family="K" font-weight="900" font-size="46" fill="#141414">1 เม็ด iCAP</text>${annot(-34,34,112,205,(lt-1.3)/0.3,-25.3)}</g>`;
  const j=eOB(cl((lt-0.3)/0.4));s+=`<g transform="translate(1110 900) scale(${j}) translate(-1110 -900)">${jarAt('jar.png',1110,900,440)}</g>`;
  s+=numB(1180,240,'2',1+0.05*Math.sin(t*7),(lt-0.2)/0.3);
  s+=tickRow(170,1060,'ดูดซึมดี',(lt-0.4)/0.3)+tickRow(790,1060,'อยู่นาน 6 ชม.',(lt-0.7)/0.3);
  for(let i=0;i<6;i++)s+=shine(300+i*170,250+(i%2)*600,1.2,((t*0.9+i/6)%1));
  $('v13').innerHTML=s}
};
