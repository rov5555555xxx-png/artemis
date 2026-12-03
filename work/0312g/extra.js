// 03/12 (f) native 1:1 — product-colour themes: old = blue, iCAP = black + silver. Flat infographic style.
const SIL='#C9CED8',SIL2='#8E949F',BLU='#3FA2E8',BLD='#1F4FA8';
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
function annot(cx,cy,rx,ry,p){if(p<=0)return '';const k=eOC(cl(p)),L=Math.PI*(rx+ry)*1.1;return `<ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}" fill="none" stroke="#FF3B3F" stroke-width="10" stroke-linecap="round" stroke-dasharray="${L}" stroke-dashoffset="${L*(1-k)}" transform="rotate(-5 ${cx} ${cy})"/>`}
function tile(x,y,w,h,head,val,dark,p,big,fs){if(p<=0)return '';const k=eOB(cl(p));return `<g transform="translate(${x+w/2} ${y+h/2}) scale(${k}) translate(${-x-w/2} ${-y-h/2})"><rect x="${x}" y="${y}" width="${w}" height="${h}" rx="30" fill="${dark?'#141414':'#fff'}" stroke="${dark?SIL:'#BFD6F5'}" stroke-width="6"/><text x="${x+w/2}" y="${y+62}" text-anchor="middle" font-family="K" font-weight="800" font-size="36" fill="${dark?SIL:'#5B7BB0'}">${head}</text><text x="${x+w/2}" y="${y+h-44}" text-anchor="middle" font-family="K" font-weight="900" font-size="${fs||(big?86:70)}" fill="${dark?'#fff':BLD}">${val}</text></g>`}
function podium(cx,by,w,h,col,num,p){if(p<=0)return '';const k=eOC(cl(p));const hh=h*k;return `<rect x="${cx-w/2}" y="${by-hh}" width="${w}" height="${hh}" rx="14" fill="${col}"/><text x="${cx}" y="${by-hh+90}" text-anchor="middle" font-family="K" font-weight="900" font-size="90" fill="rgba(0,0,0,.35)">${num}</text>`}
function medal(x,y,s,p){if(p<=0)return '';return `<g transform="translate(${x} ${y}) scale(${s*eOB(cl(p))})"><path d="M-40 -110 L-10 -30 M40 -110 L10 -30" stroke="#E5484D" stroke-width="26"/><circle r="62" fill="#E7EAF0" stroke="${SIL2}" stroke-width="8"/><circle r="44" fill="none" stroke="${SIL2}" stroke-width="4"/><text y="18" text-anchor="middle" font-family="K" font-weight="900" font-size="52" fill="#141414">1</text></g>`}
function tickRow(x,y,txt,p){if(p<=0)return '';const k=eOB(cl(p));return `<g transform="translate(${x} ${y}) scale(${k})"><rect x="-20" y="-50" width="${txt.length*26+150}" height="100" rx="26" fill="#fff"/><circle cx="40" cy="0" r="32" fill="#2EC4B6"/><path d="M24 2 l11 11 22 -24" stroke="#fff" stroke-width="9" fill="none" stroke-linecap="round" stroke-linejoin="round"/><text x="92" y="16" font-family="K" font-weight="900" font-size="46" fill="#141414">${txt}</text></g>`}
function shine(x,y,s,p){return sparkle(x,y,s,p).replace(/fill="#F[0-9A-F]+"/,'fill="#fff"')}
function arw(x1,y1,x2,y2,col,p){if(p<=0)return '';const k=eOC(cl(p));const ex=x1+(x2-x1)*k,ey=y1+(y2-y1)*k,a=Math.atan2(y2-y1,x2-x1)*57.3;
 return `<path d="M${x1} ${y1} L${ex} ${ey}" stroke="rgba(0,0,0,.35)" stroke-width="22" stroke-linecap="round" transform="translate(0 6)"/><path d="M${x1} ${y1} L${ex} ${ey}" stroke="${col}" stroke-width="16" stroke-linecap="round"/><g transform="translate(${ex} ${ey}) rotate(${a})"><path d="M14 0 L-34 -30 L-24 0 L-34 30Z" fill="${col}" stroke="${col}" stroke-width="6" stroke-linejoin="round"/></g>`}
const bx=(i,n=9)=>250+940*(i+0.5)/n, by=(f,i)=>940-560*f(i)-55;
window.extra=function(t){
 const on=(a,b)=>t>=a-0.05&&t<b+0.45;
 // S1 iCAP hero on black/silver, silver halo + NEW chip
 if(on(0,2.7)){let s=halo(720,620,380,t,SIL)+jarAt('jar.png',720,960,700);
  s+=chip(1120,300,'NEW',1,'#fff','#141414',58,'#141414');
  for(let i=0;i<5;i++)s+=shine(380+i*170,240+(i%2)*720,1.2,((t*0.8+i/5)%1));
  $('v1').innerHTML=s}
 // S2 split VS: absorption meters, then old dims + red ring on new
 if(on(2.7,4.9)){const lt=t-2.7;const dim=cl((lt-1.2)/0.3);let s='';
  s+=`<g opacity="${1-0.55*dim}">${jarAt('biotin.png',380,790,680)}${meter(140,880,480,0.55*eOC(cl((lt-0.2)/0.8)),BLU,'การดูดซึม')}</g>`;
  s+=jarAt('jar.png',1060,790,680)+meter(820,880,480,0.92*eOC(cl((lt-1.2)/0.7)),SIL,'การดูดซึม');
  s+=vsBadge(720,470,t)+annot(1060,915,270,44,(lt-1.7)/0.3);
  $('v2').innerHTML=s}
 // S3 old (blue theme): hourly bars, peak at 2 h then leaves the body
 if(on(4.9,7.0)){const lt=t-4.9;let s=bars(250,940,940,560,fOld,cl((lt-0.1)/1.0),'#7FC4FF');
  s+=jarAt('biotin.png',1180,330,200);
  const x2=bx(2);s+=arw(bx(0),by(fOld,0)-10,bx(2)-20,by(fOld,2)+5,'#2EE59D',(lt-0.45)/0.35);
  s+=chip(245,560,'ขึ้น ↑',cl((lt-0.5)/0.3),'#2EE59D','#0B2A55',40);
  s+=chip(x2,250,'2 ชม.',cl((lt-0.85)/0.3),'#E5484D','#fff',46);
  s+=arw(bx(2)+25,by(fOld,2)+5,bx(8),by(fOld,8)-15,'#FF5A5F',(lt-1.1)/0.5);
  $('v3').innerHTML=s}
 // S4 iCAP (black theme): 0-10 h, stays high to 6 h, then eases down 6-10 h
 if(on(7.0,9.3)){const lt=t-7.0,N=11,X=i=>bx(i,N);let s=bars(250,940,940,560,fNew,cl((lt-0.1)/1.0),SIL,lt>1.2?[1,2,3,4,5,6]:null,N);
  s+=jarAt('jar.png',1180,330,200);
  const lk=lt<0.8;s+=`<g transform="translate(300 230)">${lock(0,0,0.9,lk,SIL)}</g>`;
  s+=arw(X(0),by(fNew,0)-10,X(2)-15,by(fNew,2)+5,'#2EE59D',(lt-0.45)/0.35);
  s+=chip(245,560,'ขึ้น ↑',cl((lt-0.5)/0.3),'#2EE59D','#141414',40);
  s+=arw(X(2),by(fNew,4)-10,X(6)+15,by(fNew,4)-10,'#fff',(lt-0.8)/0.4);
  s+=chip(X(4),by(fNew,4)-90,'คงที่ถึง 6 ชม.',cl((lt-0.9)/0.3),'#fff','#141414',40);
  $('v4').innerHTML=s}
 // S5 split scoreboard tiles: old left, new right; 6-10 h hero tile
 if(on(9.3,12.8)){const lt=t-9.3;const dm=cl((lt-1.7)/0.3);let s=`<g opacity="${1-0.5*dm}">`+jarAt('biotin.png',380,400,280);
  s+=tile(190,460,380,230,'ดูดซึม','ดี',0,(lt-0.2)/0.3)+tile(190,740,380,230,'อยู่ในร่างกาย','2–8 ชม.',0,(lt-1.2)/0.3,0,60)+'</g>';
  s+=jarAt('jar.png',1060,400,280)+vsBadge(720,300,t)+tile(870,460,380,230,'ดูดซึม','ดีกว่า',1,(lt-0.4)/0.3,1);
  const hp=cl((lt-1.4)/0.35);if(hp>0){const k=eOB(hp)*(1+0.035*Math.sin(t*7)*cl((lt-1.8)/0.2));const g=0.5+0.5*Math.sin(t*6);
   s+=`<g transform="translate(1060 885) scale(${k*1.1})"><rect x="-235" y="-150" width="470" height="300" rx="40" fill="none" stroke="#FFD23F" stroke-width="${10+8*g}" opacity="${0.35+0.4*g}"/><rect x="-215" y="-130" width="430" height="260" rx="32" fill="#E5484D" stroke="#fff" stroke-width="8"/><text y="-62" text-anchor="middle" font-family="K" font-weight="800" font-size="38" fill="#FFE3E3">อยู่ในร่างกาย</text><text y="70" text-anchor="middle" font-family="K" font-weight="900" font-size="94" fill="#fff">6–10 ชม.</text></g>`;
   for(let i=0;i<4;i++)s+=shine([830,1290,850,1280][i],[700,720,1030,1040][i],1.3,((t*0.9+i/4)%1));
   s+=chip(1290,690,'นานกว่า!',cl((lt-1.9)/0.3),'#FFD23F','#141414',44)}
  $('v5').innerHTML=s}
 // S6 quality: capsule (pellets) + silver quality seal
 if(on(12.8,16.1)){const lt=t-12.8;let s=halo(720,470,330,t,SIL);
  const k=eOB(cl((lt-0.9)/0.4));s+=`<g transform="translate(1120 860) scale(${k}) rotate(${Math.sin(t*2)*6})"><path d="M-70 60 L-90 170 L-40 140 L-10 190 L10 80Z M70 60 L90 170 L40 140 L10 190 L-10 80Z" fill="#E5484D"/>${[...Array(16)].map((_,i)=>{const a=i/16*6.283;return `<circle cx="${Math.cos(a)*112}" cy="${Math.sin(a)*112}" r="26" fill="#E7EAF0"/>`}).join('')}<circle r="112" fill="#E7EAF0" stroke="${SIL2}" stroke-width="6"/><circle r="88" fill="#141414"/><text y="-6" text-anchor="middle" font-family="K" font-weight="900" font-size="46" fill="#fff">คุณภาพ</text><text y="44" text-anchor="middle" font-family="K" font-weight="900" font-size="36" fill="${SIL}">ZINC</text></g>`;
  s+=silverCoin(320,860,90);
  for(let i=0;i<4;i++)s+=shine(420+i*200,180+(i%2)*560,1.1,((t*0.7+i/4)%1));
  $('v6').innerHTML=s}
 // S7 real capsule photos (polaroid stack) -> iCAP answers it
 if(on(16.1,19.4)){const lt=t-16.1;let s='';const mv=eIO(cl((lt-2.15)/0.45));
  const gx=720-260*mv,gy=560+40*mv,gs=1-0.38*mv;
  let g='';[['ph3.jpg',-9,-70,0.05],['ph1.jpg',7,60,0.45],['ph2.jpg',-2,0,0.85]].forEach(([f,r,dx,st])=>{const p=cl((lt-st)/0.35);if(p<=0)return;const k=eOB(p);
   g+=`<g transform="translate(${dx*k} ${(1-k)*500}) rotate(${r*k})" opacity="${cl(p*3)}"><rect x="-300" y="-300" width="600" height="660" rx="22" fill="#fff" stroke="${SIL}" stroke-width="4"/><rect x="-300" y="-300" width="600" height="660" rx="22" fill="none" filter="none"/><image href="${f}" x="-276" y="-276" width="552" height="552" preserveAspectRatio="xMidYMid slice"/><text y="330" text-anchor="middle" font-family="K" font-weight="900" font-size="40" fill="#141414">Zn · iCAP</text></g>`});
  s+=`<g transform="translate(${gx} ${gy}) scale(${gs})"><ellipse cx="0" cy="390" rx="320" ry="30" fill="rgba(0,0,0,.35)"/>${g}</g>`;
  s+=chip(720-260*mv,150+40*mv,'ซิงค์คุณภาพสูง',cl((lt-1.25)/0.3),'#fff','#141414',50,SIL);
  if(lt>2.25){const k=eOB(cl((lt-2.25)/0.4));s+=`<g transform="translate(1040 960) scale(${k}) translate(-1040 -960)">${jarAt('jar.png',1040,960,560)}</g>`;
   s+=medal(1250,360,1,(lt-2.55)/0.35)+chip(1040,1060,'ตอบโจทย์กว่า ✓',cl((lt-2.6)/0.3),'#2EC4B6','#fff',46)}
  $('v7').innerHTML=s}
 // S8 price a bit higher -> quality ticks
 if(on(19.4,23.8)){const lt=t-19.4;let s='';
  if(lt<1.5){s+=`<g opacity=".5">${jarAt('biotin.png',380,860,430)}</g>`+jarAt('jar.png',1060,860,500);
   s+=`<g transform="translate(1250 420) rotate(8) scale(${eOB(cl((lt-0.2)/0.35))})"><path d="M-110 -60 H80 L130 0 L80 60 H-110Z" fill="#fff" stroke="#141414" stroke-width="6"/><circle cx="85" cy="0" r="12" fill="#141414"/><text x="-20" y="22" text-anchor="middle" font-family="K" font-weight="900" font-size="64" fill="#E5484D">฿ ↑</text></g>`}
  else{s+=`<g opacity=".45">${jarAt('biotin.png',380,760,420)}</g>`+jarAt('jar.png',1060,620,420)+vsBadge(720,470,t);
   s+=tickRow(760,780,'ดูดซึมดีกว่า',(lt-2.4)/0.3)+tickRow(760,910,'อยู่นานกว่า',(lt-3.4)/0.3)}
  $('v8').innerHTML=s}
 // S9 finale
 if(on(23.8,99)){const lt=t-23.8;const k=eOB(cl(lt/0.4));let s=halo(720,620,420,t,SIL);
  s+=`<g transform="translate(720 900) scale(${k}) translate(-720 -900)">${jarAt('box60.png',880,920,520)}${jarAt('jar.png',560,930,560)}</g>`;
  s+=tickRow(170,1060,'ดูดซึมดีกว่า',(lt-0.4)/0.3)+tickRow(790,1060,'อยู่นาน 6 ชม.',(lt-0.7)/0.3);
  for(let i=0;i<6;i++)s+=shine(300+i*170,420+(i%2)*450,1.2,((t*0.9+i/6)%1));
  $('v9').innerHTML=s}
};
