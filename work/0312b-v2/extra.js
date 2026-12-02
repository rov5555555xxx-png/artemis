function gear(x,y,r,a,col){let d="";for(let i=0;i<8;i++)d+=`<rect x="${-r*0.18}" y="${-r*1.22}" width="${r*0.36}" height="${r*0.4}" rx="4" transform="rotate(${i*45})"/>`;return `<g transform="translate(${x} ${y}) rotate(${a})" fill="${col}">${d}<circle r="${r}"/><circle r="${r*0.4}" fill="#16171B"/></g>`}
function drop(x,y,s,col,o){return `<g transform="translate(${x} ${y}) scale(${s})" opacity="${o==null?1:o}"><path d="M0 -60 C30 -20 44 4 44 24 A44 44 0 0 1 -44 24 C-44 4 -30 -20 0 -60Z" fill="${col||'#7FD6F0'}" stroke="#fff" stroke-width="4"/><ellipse cx="-14" cy="14" rx="9" ry="15" fill="#fff" opacity=".55"/></g>`}
function faucet(x,y,s,flow,t){let g=`<g transform="translate(${x} ${y}) scale(${s})"><rect x="-200" y="-40" width="170" height="60" rx="14" fill="#C9CED8" stroke="#7C838F" stroke-width="5"/><path d="M-40 -40 H30 Q80 -40 80 10 V40 H40 V10 Q40 0 30 0 H-40Z" fill="#E7E9EE" stroke="#7C838F" stroke-width="5"/><rect x="-90" y="-90" width="40" height="50" rx="8" fill="#C9CED8" stroke="#7C838F" stroke-width="5"/><rect x="-130" y="-104" width="120" height="22" rx="11" fill="#E5484D"/>`;
 if(flow<0.5){for(let i=0;i<3;i++){const p=((t*0.9+i/3)%1);g+=`<g transform="translate(60 ${60+p*260})" opacity="${1-p}"><path d="M0 -18 C10 -6 14 2 14 8 A14 14 0 0 1 -14 8 C-14 2 -10 -6 0 -18Z" fill="#7FD6F0"/></g>`}}
 else{g+=`<path d="M44 40 Q60 200 ${70+flow*40} 330 L${110+flow*60} 330 Q90 200 76 40Z" fill="#7FD6F0" opacity=".85"/>`}
 return g+'</g>'}
function arc(x0,y0,dist,h,p,col){const n=14;let s='';for(let i=0;i<n;i++){const q=i/(n-1);if(q>p)break;const x=x0+dist*q,y=y0-h*4*q*(1-q);s+=`<circle cx="${x}" cy="${y}" r="${9-q*3}" fill="${col}" opacity="${0.9-q*0.4}"/>`}return s}
function bubble(x,y,w,h,txt,p){if(p<=0)return '';const k=eOB(cl(p));return `<g transform="translate(${x} ${y}) scale(${k})"><rect x="${-w/2}" y="${-h/2}" width="${w}" height="${h}" rx="30" fill="#fff"/><path d="M${-w/2+40} ${h/2-4} l-20 40 l50 -40Z" fill="#fff"/><text y="14" text-anchor="middle" font-family="K" font-weight="900" font-size="40" fill="#16171B">${txt}</text></g>`}
function cal2(x,y,m,p){if(p<=0)return '';const k=eOB(cl(p));return `<g transform="translate(${x} ${y}) scale(${k})"><rect x="-130" y="-120" width="260" height="245" rx="26" fill="#16171B" stroke="#D9B98A" stroke-width="6"/><rect x="-130" y="-120" width="260" height="66" rx="26" fill="#D9B98A"/><text y="-74" text-anchor="middle" font-family="K" font-weight="900" font-size="34" fill="#16171B">เดือนที่ ${m}</text><text y="70" text-anchor="middle" font-family="K" font-weight="900" font-size="110" fill="#fff">30</text></g>`}
function basket(x,y,s,t){const b=Math.sin(t*6)*8;return `<g transform="translate(${x} ${y+b}) scale(${s})"><path d="M-110 -50 H110 L85 75 H-85Z" fill="#FFD23F" stroke="#16171B" stroke-width="8" stroke-linejoin="round"/><path d="M-66 -50 Q-66 -125 0 -125 Q66 -125 66 -50" fill="none" stroke="#16171B" stroke-width="10"/><path d="M-50 -15 V50 M0 -15 V50 M50 -15 V50" stroke="#16171B" stroke-width="6"/></g>`}
window.extra=function(t){
 const on=(a,b)=>t>=a-0.05&&t<b+0.45;
 // S1 (v2) couple under the blanket, blanket rocking
 if(on(0,2.2)){const ph=Math.sin(t*2*Math.PI*1.7),ph2=Math.sin(t*2*Math.PI*1.7-0.6);let s='';
  const dx=7*ph,dy=5*ph,hu=12*ph2;
  s+=`<ellipse cx="720" cy="700" rx="470" ry="26" fill="rgba(0,0,0,.45)"/>`;
  // bed frame
  s+=`<rect x="290" y="250" width="44" height="440" rx="14" fill="#6B4A2E"/><rect x="1110" y="430" width="36" height="260" rx="12" fill="#6B4A2E"/>`;
  s+=`<rect x="300" y="600" width="840" height="70" rx="16" fill="#8A6240"/><rect x="318" y="556" width="810" height="56" rx="26" fill="#ECE6DA"/>`;
  s+=`<ellipse cx="430" cy="548" rx="96" ry="34" fill="#fff"/>`;
  // woman: nicer frontal face, tilted toward him
  s+=`<g transform="translate(436 512) rotate(${window.WROT==null?14:window.WROT})">`+
   `<path d="M-58 -8 Q-62 -60 0 -62 Q62 -60 58 -8 Q62 30 50 50 Q20 40 0 44 Q-20 40 -50 50 Q-62 30 -58 -8Z" fill="${HAIR}"/>`+
   `<path d="M-50 30 Q-90 40 -96 60 Q-70 58 -40 50Z M48 34 Q80 50 84 62 Q60 60 38 50Z" fill="${HAIR}"/>`+
   `<ellipse cx="0" cy="4" rx="41" ry="47" fill="${SK}"/>`+
   `<path d="M-45 0 Q-48 -50 0 -54 Q48 -50 45 0 Q40 -26 12 -34 Q4 -24 -2 -36 Q-30 -30 -45 0Z" fill="${HAIR}"/>`+
   `<path d="M-27 6 q10 9 20 0 M7 6 q10 9 20 0" stroke="#2B1E19" stroke-width="4.5" fill="none" stroke-linecap="round"/>`+
   `<path d="M-27 7 l-6 -3 M7 7 l-1 0 M27 7 l6 -3" stroke="#2B1E19" stroke-width="3.5" stroke-linecap="round"/>`+
   `<path d="M-26 -8 q10 -5 18 -1 M8 -9 q10 -4 18 1" stroke="#3A2A22" stroke-width="3.5" fill="none" stroke-linecap="round" opacity=".8"/>`+
   `<path d="M1 14 q-4 9 3 11" stroke="${SKD}" stroke-width="3.5" fill="none" stroke-linecap="round"/>`+
   `<ellipse cx="-24" cy="22" rx="10" ry="6" fill="#F29A9A" opacity=".75"/><ellipse cx="24" cy="22" rx="10" ry="6" fill="#F29A9A" opacity=".75"/>`+
   `<path d="M-9 32 Q-4 29 0 31 Q4 29 9 32 Q4 39 0 39 Q-4 39 -9 32Z" fill="#E0566B"/>`+
   `</g>`;
  // man: shoulder/back + head (above her, facing left)
  s+=`<g transform="translate(${dx} ${dy})"><path d="M548 470 Q600 430 680 440 Q740 448 760 480 L760 540 L560 540Z" fill="${SK}"/>`;
  s+=`<rect x="540" y="438" width="34" height="40" rx="10" fill="${SKD}" transform="rotate(-30 557 458)"/>`;
  s+=`<ellipse cx="540" cy="418" rx="50" ry="54" fill="${SK}"/><path d="M490 406 Q484 354 540 352 Q600 354 596 420 Q588 400 570 394 Q560 384 536 386 Q512 386 498 400Z" fill="${HAIR}"/><path d="M500 402 q10 -6 22 -2" stroke="${HAIR}" stroke-width="4" fill="none" stroke-linecap="round"/>`;
  s+=`<path d="M512 416 q-8 6 -14 2" stroke="#3A2A22" stroke-width="4" fill="none" stroke-linecap="round"/><ellipse cx="510" cy="436" rx="9" ry="5" fill="#F29A9A" opacity=".8"/><path d="M582 424 a8 10 0 1 0 0.1 0" fill="${SKD}"/></g>`;
  // blanket hump (covers both bodies), top contour rocks
  const T=(x,y)=>`${x} ${y}`;
  s+=`<path d="M330 600 L330 572 Q400 548 470 ${566} Q520 ${520+dy} ${560+dx} ${490+dy} Q${640+dx} ${452+hu} ${740+dx} ${450+hu} Q${860+dx*0.6} ${452+hu*0.8} 930 ${500+hu*0.4} Q1020 540 1110 548 L1120 600Z" fill="#3B4F7A" stroke="#2A3A5E" stroke-width="6" stroke-linejoin="round"/>`;
  s+=`<path d="M${620+dx} ${500+hu} Q${700+dx} ${480+hu} ${780+dx*0.7} ${510+hu*0.8}" stroke="#4F6699" stroke-width="7" fill="none" stroke-linecap="round"/><path d="M${820+dx*0.5} ${530+hu*0.5} Q900 520 960 560" stroke="#4F6699" stroke-width="6" fill="none" stroke-linecap="round"/><path d="M520 570 Q560 556 600 572" stroke="#4F6699" stroke-width="6" fill="none" stroke-linecap="round"/>`;
  // motion marks next to the blanket
  const mo=0.5+0.5*Math.abs(ph);
  s+=`<g opacity="${mo}" stroke="#D9B98A" stroke-width="7" stroke-linecap="round" fill="none"><path d="M${790+dx} 392 q14 -16 30 -4"/><path d="M${830+dx} 412 q18 -18 38 -6"/><path d="M${640+dx} 380 q-10 -18 -28 -12"/></g>`;
  // hearts rising
  for(let i=0;i<4;i++){const p=((t*0.55+i/4)%1);s+=`<g opacity="${Math.sin(Math.PI*p)}">${heart(500+i*80+Math.sin(t*3+i)*14,360-p*190,0.42+0.1*(i%2),i%2?'#FF7BB0':'#E5484D')}</g>`}
  $('v1').innerHTML=`<g transform="${window.MIRROR?'translate(1440 0) scale(-1 1) ':''}translate(720 470) scale(1.12) translate(-720 -470)">${s}</g>`}
 // S2 couple: she complains, his battery low
 if(on(2.2,4.6)){const lt=t-2.2;let s=bed(720,600,1.0);
  s+=person({x:520,y:640,s:0.82,g:'m',mood:'tired'})+person({x:940,y:640,s:0.8,g:'f',mood:'sad'});
  s+=bubble(1050,170,360,100,'แป๊บเดียวเองอะ…',cl((lt-0.4)/0.3));
  const bl=0.7-0.6*cl((lt-0.6)/1.0);s+=`<g transform="translate(330 200)">${battery(0,0,bl,bl<0.35?'#E5484D':'#2EC4B6')}</g>`;
  $('v2').innerHTML=s}
 // S3 low volume: meter + dripping faucet
 if(on(4.6,6.3)){const lt=t-4.6;let s='';
  s+=`<rect x="250" y="160" width="140" height="440" rx="70" fill="rgba(255,255,255,.08)" stroke="rgba(255,255,255,.35)" stroke-width="5"/><rect x="262" y="${588-0.2*416*eOC(cl(lt/0.5))}" width="116" height="${0.2*416*eOC(cl(lt/0.5))}" rx="58" fill="#7FD6F0"/>`+drop(320,110,0.8,'#7FD6F0')+pill(320,660,'น้อย',cl((lt-0.4)/0.3),'#E5484D','#fff',40);
  s+=faucet(860,250,1.3,0,t)+pill(1000,640,'ไม่ค่อยพุ่ง',cl((lt-0.6)/0.3),'#E5484D','#fff',44);
  $('v3').innerHTML=s}
 // S4 one capsule after meals
 if(on(6.3,8.4)){const lt=t-6.3;let s='';const p=cl((lt-1.1)/0.35);
  if(p>0){const k=eOB(p);s+=`<g transform="translate(860 300) scale(${k}) rotate(-25)"><path d="M0 -40 H-60 A40 40 0 0 0 -60 40 H0Z" fill="#fff" stroke="#B9BEC8" stroke-width="4"/><path d="M-2 -42 H60 A42 42 0 0 1 60 42 H-2Z" fill="#F4EFE4" stroke="#B9AF9B" stroke-width="4"/></g>`+pill(860,420,'1 เม็ด',p,'#F3D9A4','#16171B',50);
   const q=cl((lt-1.4)/0.35);if(q>0)s+=`<g transform="translate(1150 320) scale(${eOB(q)})"><circle r="110" fill="#16171B" stroke="#D9B98A" stroke-width="6"/><ellipse rx="70" ry="22" cy="30" fill="#F3EEE3"/><path d="M-50 20 Q0 -40 50 20Z" fill="#C9874A"/></g>`+pill(1150,470,'หลังอาหาร',q,'#16171B','#F3D9A4',40)}
  $('v4').innerHTML=s}
 // S5 acne skin hair
 if(on(8.4,10.6)){const lt=t-8.4;let s='';
  const HAIR2=`<g><path d="M-30 -48 Q-56 -20 -50 30 Q-46 56 -60 70 L60 70 Q46 56 50 30 Q56 -20 30 -48 Q0 -66 -30 -48Z" fill="#7A5230"/><ellipse cx="0" cy="-4" rx="30" ry="36" fill="${SK}"/><path d="M-32 -30 Q0 -62 32 -30 Q20 -44 0 -44 Q-20 -44 -32 -30Z" fill="#7A5230"/><path d="M-44 0 Q-40 30 -50 56 M44 0 Q40 30 50 56" stroke="#C9A06A" stroke-width="4" fill="none"/></g>`;
  [['สิว',0.2,IC.acne],['ผิว',0.6,IC.skin],['ผม',1.0,HAIR2]].forEach(([l,d,ic],i)=>{const x=420+i*300;s+=`<g transform="translate(${x} 360) scale(1.4) translate(${-x} -360)">`+icoTile(x,360,cl((lt-d)/0.35),l,ic)+`</g>`});
  $('v5').innerHTML=s}
 // S6 Zn -> body -> water drops
 if(on(10.6,12.9)){const lt=t-10.6;let s=ZG+bodyS(720,'#7FD6F0',0.18);
  for(let i=0;i<6;i++){const p=((lt*0.8+i/6)%1);s+=`<g opacity="${Math.sin(Math.PI*p)}">${silverCoin(lerp(260,640,p),lerp(260,420,p),26)}</g>`}
  for(let i=0;i<5;i++){const p=((lt*0.7+i/5)%1);s+=drop(lerp(800,1180,p),lerp(450,330,p),0.6,'#7FD6F0',Math.sin(Math.PI*p))}
  $('v6').innerHTML=s.replace(/id="sg7"/g,'id="sg6"').replace(/url\(#sg7\)/g,'url(#sg6)')}
 // S7 weak -> she is impressed
 if(on(12.9,17.3)){const lt=t-12.9;let s='';
  if(lt<1.5){s+=faucet(700,250,1.3,0,t)+cross(1000,280,60,cl((lt-0.4)/0.3))}
  else{s+=person({x:560,y:680,s:0.9,g:'m',mood:'happy'})+person({x:880,y:680,s:0.88,g:'f',mood:'happy'});
   const h=cl((lt-1.7)/0.35);if(h>0)s+=`<g transform="translate(720 230) scale(${eOB(h)*(1+0.06*Math.sin(t*8))})">${heart(0,0,1.8,'#E5484D')}</g>`;
   for(let i=0;i<4;i++){const p=((lt*0.6+i/4)%1);s+=`<g opacity="${(1-p)*cl((lt-1.9)/0.3)}">${heart(720+(i-1.5)*120,230-p*140,0.5,'#FF7BB0')}</g>`}
   if(lt>3.2)s+=`<g transform="translate(1150 380) scale(${eOB(cl((lt-3.2)/0.4))})">${jarAt('jar.png',0,180,330)}</g>`}
  $('v7').innerHTML=s}
 // S8 raw material -> factory -> water
 if(on(17.3,22.0)){const lt=t-17.3;let s='';
  for(let i=0;i<3;i++){const p=cl((lt-0.2-i*0.2)/0.35);if(p<=0)continue;s+=`<g transform="translate(${230+i*10} ${520-i*120}) scale(${eOB(p)})"><rect x="-90" y="-60" width="180" height="120" rx="12" fill="#8A6240" stroke="#5A3E26" stroke-width="5"/><path d="M-90 -20 H90 M-90 20 H90" stroke="#5A3E26" stroke-width="4"/>${silverCoin(0,0,36).replace(/sg7/g,'sg8'+i)}</g>`}
  s+=pill(240,660,'วัตถุดิบ',cl((lt-0.9)/0.3),'#F3D9A4','#16171B',40);
  const a=cl((lt-1.1)/0.5);s+=`<path d="M380 400 H${380+170*eOC(a)}" stroke="#E8C26A" stroke-width="20" stroke-linecap="round"/>`;
  const f=cl((lt-1.5)/0.4);if(f>0)s+=`<g transform="translate(730 420) scale(${eOB(f)})"><path d="M-170 120 V-20 L-90 -70 V-20 L-10 -70 V-20 L70 -70 V-130 H120 V120Z" fill="#2A2D35" stroke="#D9B98A" stroke-width="6"/>${gear(-80,50,30,t*90,'#D9B98A')}${gear(10,50,30,-t*90,'#F3D9A4')}</g>`;
  if(lt>2.2){for(let i=0;i<5;i++){const p=((lt*0.7+i/5)%1);s+=drop(lerp(930,1250,p),lerp(420,360,p),0.7,'#7FD6F0',Math.sin(Math.PI*p))}s+=pill(1110,560,'น้ำ',cl((lt-2.3)/0.3),'#7FD6F0','#0B2240',44)}
  $('v8').innerHTML=s}
 if(on(25.0,26.6)){const lt=t-25.0;$('v10').innerHTML=jarAt('box60.png',380,600,380)+cal2(860,340,1,cl((lt-0.1)/0.35))+cal2(1160,340,2,cl((lt-0.35)/0.35))}
 // S11 FDA safe
 if(on(26.6,27.8)){const lt=t-26.6;const k=eOB(cl(lt/0.35));$('v11').innerHTML=jarAt('jar.png',450,620,440)+`<g transform="translate(980 360) scale(${k})"><path d="M0 -150 L120 -100 V10 Q120 110 0 160 Q-120 110 -120 10 V-100Z" fill="#2EC4B6" stroke="#fff" stroke-width="8"/><text y="10" text-anchor="middle" font-family="K" font-weight="900" font-size="90" fill="#fff">อย.</text><path d="M-40 60 l26 26 52 -56" stroke="#fff" stroke-width="14" fill="none" stroke-linecap="round" stroke-linejoin="round"/></g>`}
 // S12 basket + drops
 if(on(27.8,99)){const lt=t-27.8;let s='';const p=cl((lt-0.4)/0.35);
  if(p>0){s+=`<g transform="scale(1)">${basket(1000,330,eOB(p),t)}</g><g transform="translate(1000 ${540+Math.abs(Math.sin(t*5))*16})"><path d="M-30 -30 H30 V0 H52 L0 52 L-52 0 H-30Z" fill="#F3D9A4" stroke="#7A5B2E" stroke-width="5"/></g>`}
  for(let i=0;i<4;i++){const q=((lt*0.5+i/4)%1);s+=drop(1200+Math.sin(i)*40,lerp(160,520,q),0.5,'#7FD6F0',Math.sin(Math.PI*q)*cl((lt-1)/0.3))}
  $('v12').innerHTML=s}
};
