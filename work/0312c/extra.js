function priceTag2(x,y,txt,p,big,flat){if(p<=0)return '';const k=eOB(cl(p));const w=big?260:220,h=big?110:90;return `<g transform="translate(${x} ${y}) scale(${k}) rotate(${flat?0:(big?-6:4)})"><path d="M${-w/2} ${-h/2} H${w/2-30} L${w/2} 0 L${w/2-30} ${h/2} H${-w/2}Z" fill="${big?'#F3D9A4':'#16171B'}" stroke="${big?'#7A5B2E':'#D9B98A'}" stroke-width="6" stroke-linejoin="round"/><circle cx="${w/2-34}" cy="0" r="9" fill="${big?'#7A5B2E':'#D9B98A'}"/><text x="-14" y="${big?22:18}" text-anchor="middle" font-family="K" font-weight="900" font-size="${big?66:54}" fill="${big?'#16171B':'#F3D9A4'}">${txt}</text></g>`}
// 03/12 (c) iCAP vs old formula — new visuals
const PR=(n)=>{let k=n*7919+13;return()=>{k=(k*16807)%2147483647;return (k-1)/2147483646}};
function burstBadge(x,y,s,txt,t){const pts=[...Array(24)].map((_,i)=>{const a=i/24*6.283,r=i%2?0.8:1;return (Math.cos(a)*100*r).toFixed(0)+','+(Math.sin(a)*100*r).toFixed(0)}).join(' ');
 return `<g transform="translate(${x} ${y}) scale(${s*(1+0.05*Math.sin(t*6))}) rotate(${-10+Math.sin(t*3)*4})"><polygon points="${pts}" fill="#E5484D" stroke="#fff" stroke-width="6"/><text y="16" text-anchor="middle" font-family="K" font-weight="900" font-size="46" fill="#fff">${txt}</text></g>`}
function clockFace(x,y,r,hr,col,lab){const a=hr/12*360;return `<g transform="translate(${x} ${y})"><circle r="${r}" fill="#16171B" stroke="${col}" stroke-width="8"/>${[...Array(12)].map((_,i)=>`<path d="M0 ${-r+12} V${-r+28}" stroke="${col}" stroke-width="5" transform="rotate(${i*30})" opacity=".7"/>`).join('')}<path d="M0 0 V${-r*0.55}" stroke="#fff" stroke-width="9" stroke-linecap="round" transform="rotate(${a})"/><path d="M0 0 V${-r*0.78}" stroke="${col}" stroke-width="6" stroke-linecap="round" transform="rotate(${a*12})"/><circle r="10" fill="${col}"/>`+(lab?`<path d="M0 0 L0 ${-r+6} A${r-6} ${r-6} 0 ${a>180?1:0} 1 ${(Math.sin(a*Math.PI/180)*(r-6)).toFixed(1)} ${(-Math.cos(a*Math.PI/180)*(r-6)).toFixed(1)}Z" fill="${col}" opacity=".22"/>`:'')+`</g>`}
function magnifier(x,y,s,a){return `<g transform="translate(${x} ${y}) rotate(${a}) scale(${s})"><circle r="120" fill="rgba(255,255,255,.08)" stroke="#D9B98A" stroke-width="18"/><path d="M-70 -50 A90 90 0 0 1 -20 -95" stroke="#fff" stroke-width="10" fill="none" opacity=".6" stroke-linecap="round"/><rect x="100" y="-20" width="170" height="40" rx="20" fill="#7A5B2E" transform="rotate(40)"/></g>`}
function star5(x,y,r,fill){let d='';for(let i=0;i<10;i++){const a=-Math.PI/2+i*Math.PI/5,rr=i%2?r*0.45:r;d+=(i?'L':'M')+(x+Math.cos(a)*rr).toFixed(1)+' '+(y+Math.sin(a)*rr).toFixed(1)}return `<path d="${d}Z" fill="${fill?'#F3D9A4':'rgba(255,255,255,.12)'}" stroke="${fill?'#7A5B2E':'rgba(255,255,255,.3)'}" stroke-width="4" stroke-linejoin="round"/>`}
window.extra=function(t){
 const on=(a,b)=>t>=a-0.05&&t<b+0.45;
 // S1 new innovation: hero jar + NEW badge + pellets sparkle
 if(on(0,2.7)){let s='';const k=1+0.03*Math.sin(t*4);
  s+=`<g transform="translate(720 640) scale(${k}) translate(-720 -640)">${jarAt('jar.png',720,650,520)}</g>`;
  s+=burstBadge(980,210,0.95,'NEW',t);
  for(let i=0;i<6;i++)s+=sparkle(560+(i%3)*150+(i>2?80:0),180+Math.floor(i/3)*330,0.9,((t*0.8+i/6)%1));
  $('v1').innerHTML=s}
 // S2 old vs new absorbed: two bodies, dots fill in
 if(on(2.7,4.9)){const lt=t-2.7;let s='';
  s+=bodyS(430,'#7FA8E0',0.10)+bodyS(1010,'#F3D9A4',0.10);
  s+=jarAt('biotin.png',250,330,190)+jarAt('jar.png',1190,330,190);
  const R=PR(2);const nb=Math.floor(7*cl((lt-0.2)/0.9)),ng=Math.floor(16*cl((lt-1.25)/0.8));
  for(let i=0;i<16;i++){const x=(i%4)*50-75,y=Math.floor(i/4)*52;if(i<nb)s+=zdot(430+x,400+y+(i%2)*6,15,false);if(i<ng)s+=zdot(1010+x,400+y+(i%2)*6,15,true)}
  s+=pill(430,712,'สูตรเก่า',1,'#2A5BC0','#fff',38)+pill(1010,712,'สูตรใหม่ iCAP',1,'#F3D9A4','#16171B',38);
  s+=focus(2,1010,420,200,250,(lt-1.75)/0.3);
  $('v2').innerHTML=s}
 // S3 old formula flushed from 2 h: clock 0->2 then toilet
 if(on(4.9,7.0)){const lt=t-4.9;let s='';const hr=2*eOC(cl((lt-0.2)/1.1));
  s+=clockFace(420,370,170,hr,'#7FA8E0',1)+pill(420,600,hr.toFixed(1).replace('.0','')+' ชม.',1,'#16171B','#7FA8E0',46);
  s+=jarAt('biotin.png',600,250,150);
  const p=cl((lt-0.9)/0.3);if(p>0){s+=`<g opacity="${p}">${toilet(1010,580,0.85,t,true)}</g>`;
   const R=PR(3);for(let i=0;i<8;i++){const q=((lt*0.9+i/8)%1);const a=q*7+i;s+=zdot(1010+Math.cos(a)*120*(1-q),330+q*170+Math.sin(a)*30*(1-q),12,false,p*(1-q))}
   s+=pill(1010,150,'ขับออก',cl((lt-1.1)/0.3),'#E5484D','#fff',44)}
  if(lt>1.4)s+=focus(3,420,600,120,58,(lt-1.4)/0.3).replace(/<rect x="-200"[^>]*opacity[^>]*>/,'');
  $('v3').innerHTML=s}
 // S4 new formula locked in the vessel for 6 h
 if(on(7.0,9.3)){const lt=t-7.0;let s=vessel(250,200);
  for(let i=0;i<14;i++){const ph=((t*0.12+i/14)%1);s+=zdot(180+ph*1080,300+((i*37)%100),16,true)}
  s+=`<g transform="translate(720 350)">${lock(0,0,1.15,lt<0.7,'#F3D9A4')}</g>`;
  s+=jarAt('jar.png',230,690,190);
  const hr=6*eOC(cl((lt-1.3)/0.9));s+=clockFace(1200,600,95,hr,'#F3D9A4',1);
  s+=pill(970,600,hr.toFixed(0)+' ชม.',cl((lt-1.3)/0.3),'#F3D9A4','#16171B',48);
  $('v4').innerHTML=s}
 // S5 chart: better absorbed AND stays longer
 if(on(9.3,12.8)){const lt=t-9.3;let s=miniChart(330,640,780,430,eIO(cl((lt-0.1)/1.0)),eIO(cl((lt-0.5)/1.3)),[6,'#F3D9A4','6 ชม.',cl((lt-1.7)/0.3)]);
  s+=focus(5,800,330,340,190,(lt-2.2)/0.3);
  $('v5').innerHTML=s}
 // S6 who cares about zinc quality: magnifier on a silver coin, sparkle + stars
 if(on(12.8,16.1)){const lt=t-12.8;let s='';
  s+=`<circle cx="720" cy="380" r="${190+8*Math.sin(t*3)}" fill="#E8ECF2" opacity=".10"/>`+silverCoin(720,380,150);
  const mx=720+Math.sin(lt*1.6)*140,my=360+Math.cos(lt*2.1)*40;s+=magnifier(mx,my,1,-10+Math.sin(lt)*8);
  for(let i=0;i<5;i++)s+=star5(480+i*120,640,40,lt>0.8+i*0.35);
  for(let i=0;i<4;i++)s+=sparkle(520+i*130,200+(i%2)*330,1,((t*0.7+i/4)%1));
  $('v6').innerHTML=s}
 // S7 must be high quality: quality bar fills to HIGH, then jar + check
 if(on(16.1,19.4)){const lt=t-16.1;let s='';
  if(lt<2.2){const v=eOC(cl((lt-0.1)/1.4));
   s+=`<rect x="320" y="300" width="800" height="110" rx="55" fill="rgba(255,255,255,.08)" stroke="rgba(255,255,255,.3)" stroke-width="5"/><rect x="332" y="312" width="${776*v}" height="86" rx="43" fill="#F3D9A4"/>`;
   ['ต่ำ','กลาง','สูง'].forEach((l,i)=>s+=`<text x="${400+i*320}" y="480" text-anchor="middle" font-family="K" font-weight="900" font-size="40" fill="${i==2&&v>0.95?'#F3D9A4':'rgba(255,255,255,.5)'}">${l}</text>`);
   s+=silverCoin(332+776*v,355,62).replace(/sg7/g,'sg77');
   if(v>0.95)s+=pill(1050,200,'คุณภาพสูง',cl((lt-1.5)/0.3),'#F3D9A4','#16171B',44)}
  else{const k=eOB(cl((lt-2.2)/0.4));s+=`<g transform="translate(720 640) scale(${k}) translate(-720 -640)">${jarAt('jar.png',720,660,480)}</g>`+check(930,240,60,(lt-2.5)/0.3)}
  $('v7').innerHTML=s}
 // S8 price a bit higher, but quality wins: balance scale tips to quality
 if(on(19.4,23.8)){const lt=t-19.4;let s='';
  const tip=eIO(cl((lt-1.5)/0.7));const a=-10+22*tip+Math.sin(t*2)*1.5;
  s+=`<rect x="708" y="230" width="24" height="420" rx="10" fill="#D9B98A"/><rect x="600" y="640" width="240" height="30" rx="14" fill="#D9B98A"/>`;
  const L=[-330,0],Rr=[330,0];const rot=(p)=>{const r=a*Math.PI/180;return [720+p[0]*Math.cos(r),240+p[0]*Math.sin(r)]};
  const pl=rot(L),pr=rot(Rr);
  s+=`<g transform="rotate(${a} 720 240)"><rect x="380" y="230" width="680" height="20" rx="10" fill="#F3D9A4"/></g><circle cx="720" cy="240" r="22" fill="#F3D9A4"/>`;
  const pan=(x,y)=>`<path d="M${x-110} ${y+150} L${x} ${y} L${x+110} ${y+150}" stroke="#D9B98A" stroke-width="4" fill="none"/><path d="M${x-130} ${y+150} H${x+130} Q${x+120} ${y+190} ${x} ${y+190} Q${x-120} ${y+190} ${x-130} ${y+150}Z" fill="#D9B98A"/>`;
  s+=pan(pl[0],pl[1])+pan(pr[0],pr[1]);
  s+=`<g transform="translate(${pl[0]} ${pl[1]+110})">${priceTag2(0,0,'฿ ↑',1,false,true)}</g>`;
  s+=jarAt('jar.png',pr[0],pr[1]+150,190);
  if(lt>1.5)s+=pill(pr[0],pr[1]+250,'คุณภาพ',cl((lt-1.6)/0.3),'#F3D9A4','#16171B',40);
  s+=`<g transform="translate(205 715)">${check(0,0,34,(lt-2.4)/0.3)}</g>`+pill(420,715,'ดูดซึมดีกว่า',cl((lt-2.45)/0.3),'#16171B','#F3D9A4',36);
  s+=`<g transform="translate(805 715)">${check(0,0,34,(lt-3.4)/0.3)}</g>`+pill(1020,715,'อยู่นานกว่า',cl((lt-3.45)/0.3),'#16171B','#F3D9A4',36);
  $('v8').innerHTML=s}
 // S9 finale
 if(on(23.8,99)){const lt=t-23.8;let s='';const k=eOB(cl(lt/0.4));
  s+=`<g transform="translate(720 640) scale(${k}) translate(-720 -640)">${jarAt('jar.png',720,650,500)}</g>`;
  s+=`<g transform="translate(720 120) scale(${eOB(cl((lt-0.3)/0.35))})"><path d="M-90 50 L-76 -36 L-40 12 L0 -54 L40 12 L76 -36 L90 50Z" fill="#F3D9A4" stroke="#7A5B2E" stroke-width="7" stroke-linejoin="round"/></g>`;
  s+=check(360,320,54,(lt-0.5)/0.3)+pill(330,430,'ดูดซึมดีกว่า',cl((lt-0.55)/0.3),'#16171B','#F3D9A4',36)+check(1080,320,54,(lt-0.7)/0.3)+pill(1110,430,'อยู่นาน 6 ชม.',cl((lt-0.75)/0.3),'#16171B','#F3D9A4',36);
  for(let i=0;i<6;i++)s+=sparkle(500+i*90,140+(i%2)*500,1,((t*0.9+i/6)%1));
  $('v9').innerHTML=s}
};
