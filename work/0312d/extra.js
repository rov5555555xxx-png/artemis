function priceTag2(x,y,txt,p,big,flat){if(p<=0)return '';const k=eOB(cl(p));const w=big?260:220,h=big?110:90;return `<g transform="translate(${x} ${y}) scale(${k}) rotate(${flat?0:(big?-6:4)})"><path d="M${-w/2} ${-h/2} H${w/2-30} L${w/2} 0 L${w/2-30} ${h/2} H${-w/2}Z" fill="${big?'#F3D9A4':'#16171B'}" stroke="${big?'#7A5B2E':'#D9B98A'}" stroke-width="6" stroke-linejoin="round"/><circle cx="${w/2-34}" cy="0" r="9" fill="${big?'#7A5B2E':'#D9B98A'}"/><text x="-14" y="${big?22:18}" text-anchor="middle" font-family="K" font-weight="900" font-size="${big?66:54}" fill="${big?'#16171B':'#F3D9A4'}">${txt}</text></g>`}
// 03/12 (d) — simple big comparison cards, like the version the user liked
function cardC(cx,img,lab,blue,p,dim,t,jh){jh=jh||370;if(p<=0)return '';const k=eOB(cl(p));const w=470,h=600,y=90;
 return `<g opacity="${1-0.6*(dim||0)}" transform="translate(${cx} ${y+h/2}) scale(${k}) translate(${-cx} ${-(y+h/2)})"><rect x="${cx-w/2}" y="${y}" width="${w}" height="${h}" rx="40" fill="${blue?'url(#gB)':'url(#gD)'}" stroke="${blue?'#4F86F0':'#D9B98A'}" stroke-width="7"/>${jarAt(img,cx,y+(jh<370?470:440),jh)}<text x="${cx}" y="${y+540}" text-anchor="middle" font-family="K" font-weight="900" font-size="62" fill="${blue?'#fff':'#F3D9A4'}">${lab}</text></g>`}
const GR=`<defs><linearGradient id="gB" x1="0" y1="0" x2=".6" y2="1"><stop offset="0" stop-color="#2A5BC0"/><stop offset="1" stop-color="#123478"/></linearGradient><linearGradient id="gD" x1="0" y1="0" x2=".6" y2="1"><stop offset="0" stop-color="#3A3D44"/><stop offset="1" stop-color="#121317"/></linearGradient></defs>`;
function badgeUp(x,y,p){if(p<=0)return '';return `<g transform="translate(${x} ${y}) scale(${eOB(cl(p))})"><circle r="44" fill="#F3D9A4" stroke="#16171B" stroke-width="6"/><path d="M0 24 V-22 M-20 -2 L0 -24 L20 -2" stroke="#16171B" stroke-width="10" fill="none" stroke-linecap="round" stroke-linejoin="round"/></g>`}
function iconPill(x,y,txt,ico,p,col){if(p<=0)return '';const k=eOB(cl(p));const w=txt.length*26+130;
 const ic=ico==='drop'?`<path d="M0 -20 C10 -6 15 2 15 8 A15 15 0 0 1 -15 8 C-15 2 -10 -6 0 -20Z" fill="${col}"/>`:`<circle r="17" fill="none" stroke="${col}" stroke-width="5"/><path d="M0 0 V-10 M0 0 H8" stroke="${col}" stroke-width="5" stroke-linecap="round"/>`;
 return `<g transform="translate(${x} ${y}) scale(${k})"><rect x="${-w/2}" y="-42" width="${w}" height="84" rx="22" fill="#16171B" stroke="${col}" stroke-width="5"/><g transform="translate(${-w/2+44} 2)"><circle r="28" fill="rgba(255,255,255,.08)"/>${ic}</g><text x="${-w/2+88}" y="16" font-family="K" font-weight="900" font-size="42" fill="#fff">${txt}</text></g>`}
window.extra=function(t){
 const on=(a,b)=>t>=a-0.05&&t<b+0.45;
 // S1 hero jar
 if(on(0,2.7)){const k=1+0.025*Math.sin(t*4);$('v1').innerHTML=`<g transform="translate(720 690) scale(${k}) translate(-720 -690)">${jarAt('jar.png',720,700,600)}</g>`+sparkle(470,200,1.1,(t*0.8)%1)+sparkle(980,520,1,(t*0.8+0.5)%1)}
 // S2 old vs new cards
 if(on(2.7,4.9)){const lt=t-2.7;let s=GR+cardC(400,'biotin.png','สูตรเก่า',1,lt/0.35,cl((lt-1.2)/0.3),t)+cardC(1040,'jar.png','สูตรใหม่',0,(lt-0.1)/0.35,0,t);
  s+=check(580,140,40,(lt-0.4)/0.3).replace(/opacity/,'o');if(lt>1.2)s=s.replace(check(580,140,40,(lt-0.4)/0.3).replace(/opacity/,'o'),`<g opacity=".4">${check(580,140,40,1)}</g>`);
  s+=badgeUp(1220,140,(lt-1.25)/0.3)+focus(2,1040,390,250,320,(lt-1.5)/0.3);
  $('v2').innerHTML=s}
 // S3 chart: old formula peaks at 2 h then drops
 if(on(4.9,7.0)){const lt=t-4.9;const bp=eIO(cl((lt-0.1)/1.4));let s=miniChart(330,660,780,460,bp,0,[2,'#E5484D','2 ชม.',cl((lt-0.5)/0.3)]);
  if(bp>0.95){s+=jarAt('biotin.png',1150,690,130)+pill(890,300,'ค่อยๆ ลดลง',cl((lt-1.5)/0.3),'#16171B','#7FA8E0',40)}
  $('v3').innerHTML=s}
 // S4 chart: iCAP stays to 6 h
 if(on(7.0,9.3)){const lt=t-7.0;const gp=eIO(cl((lt-0.1)/1.3));let s=miniChart(330,660,780,460,1,gp,[6,'#F3D9A4','',0]);
  s+=jarAt('biotin.png',1160,690,110);if(gp>0.95)s+=jarAt('jar.png',1165,500,140);
  s+=focus(4,720,385,250,95,(lt-1.6)/0.3);
  s+=pill(470,110,'2 ชม.',1,'#E5484D','#fff',36)+pill(880,110,'อยู่ต่อเนื่อง 6 ชม.',cl((lt-1.3)/0.3),'#F3D9A4','#16171B',36);
  $('v4').innerHTML=s}
 // S5 compare table: absorb + duration
 if(on(9.3,12.8)){const lt=t-9.3;let s=GR;
  s+=`<rect x="200" y="80" width="1040" height="640" rx="36" fill="rgba(22,23,27,.9)" stroke="rgba(255,255,255,.18)" stroke-width="4"/>`;
  s+=`<rect x="600" y="80" width="300" height="640" fill="url(#gB)" opacity=".85"/><rect x="900" y="80" width="340" height="640" rx="0" fill="url(#gD)"/>`;
  s+=jarAt('biotin.png',750,300,190)+jarAt('jar.png',1070,300,200);
  s+=`<text x="750" y="350" text-anchor="middle" font-family="K" font-weight="900" font-size="40" fill="#fff">สูตรเก่า</text><text x="1070" y="350" text-anchor="middle" font-family="K" font-weight="900" font-size="40" fill="#F3D9A4">สูตรใหม่</text>`;
  s+=`<path d="M200 380 H1240 M200 550 H1240" stroke="rgba(255,255,255,.2)" stroke-width="3"/>`;
  const row=(y,lab,a,b,d,ico)=>{const p=cl((lt-d)/0.3);if(p<=0)return '';return `<g opacity="${p}"><g transform="translate(260 ${y})">${ico}</g><text x="310" y="${y+16}" font-family="K" font-weight="900" font-size="44" fill="#fff">${lab}</text><text x="750" y="${y+18}" text-anchor="middle" font-family="K" font-weight="900" font-size="50" fill="#C9D6F0">${a}</text><text x="1070" y="${y+20}" text-anchor="middle" font-family="K" font-weight="900" font-size="58" fill="#F3D9A4">${b}</text></g>`};
  s+=row(465,'ดูดซึม','ดี','ดีกว่า',0.3,`<path d="M0 -22 C11 -6 16 2 16 9 A16 16 0 0 1 -16 9 C-16 2 -11 -6 0 -22Z" fill="#7FD6F0"/>`);
  s+=row(635,'อยู่นาน','2 ชม.','6 ชม.',1.3,`<circle r="18" fill="none" stroke="#F3D9A4" stroke-width="5"/><path d="M0 0 V-10 M0 0 H8" stroke="#F3D9A4" stroke-width="5" stroke-linecap="round"/>`);
  s+=focus(5,1070,400,190,330,(lt-2.3)/0.3);
  $('v5').innerHTML=s}
 // S6 quality: magnifier over the pellet capsule
 if(on(12.8,16.1)){const lt=t-12.8;let s='';const mx=650+Math.sin(lt*1.3)*90,my=270+Math.cos(lt*1.7)*40;
  s+=magnifier(mx,my,0.9,-20);s+=silverCoin(1110,200,70);
  for(let i=0;i<4;i++)s+=sparkle(500+i*150,150+(i%2)*400,1,((t*0.7+i/4)%1));
  $('v6').innerHTML=s}
 // S7 high quality: jar + box, then new-formula card wins
 if(on(16.1,19.4)){const lt=t-16.1;let s=GR;
  if(lt<2.2){s+=jarAt('jar.png',610,690,480)+jarAt('box60.png',900,690,440)+pill(740,760,'คุณภาพสูง',cl((lt-1.4)/0.3),'#F3D9A4','#16171B',44)}
  else{s+=cardC(400,'biotin.png','สูตรเก่า',1,1,1,t)+cardC(1040,'jar.png','สูตรใหม่',0,(lt-2.2)/0.35,0,t)+check(1220,140,44,(lt-2.4)/0.3)+focus(7,1040,390,250,320,(lt-2.5)/0.3)}
  $('v7').innerHTML=s}
 // S8 price a bit higher -> but quality: cards with ticks
 if(on(19.4,23.8)){const lt=t-19.4;let s=GR;
  if(lt<1.5){s+=jarAt('jar.png',640,660,460)+priceTag2(900,300,'฿ ↑',cl((lt-0.2)/0.35),true,true)}
  else{s+=cardC(400,'biotin.png','สูตรเก่า',1,1,0.6,t)+cardC(1040,'jar.png','สูตรใหม่',0,(lt-1.5)/0.35,0,t,250);
   s+=iconPill(1040,175,'ดูดซึมดีกว่า','drop',(lt-2.4)/0.3,'#7FD6F0').replace('scale(','scale(0.85*');
   s+=iconPill(1040,265,'อยู่นานกว่า','clock',(lt-3.4)/0.3,'#F3D9A4').replace('scale(','scale(0.85*');
   s=s.replace(/scale\(0\.85\*([0-9.e-]+)\)/g,(m,a)=>`scale(${0.85*parseFloat(a)})`)}
  $('v8').innerHTML=s}
 // S9 finale: jar + box + two claims
 if(on(23.8,99)){const lt=t-23.8;const k=eOB(cl(lt/0.4));let s=`<g transform="translate(720 680) scale(${k}) translate(-720 -680)">${jarAt('jar.png',640,690,470)}${jarAt('box60.png',900,690,430)}</g>`;
  s+=iconPill(260,300,'ดูดซึมดีกว่า','drop',(lt-0.4)/0.3,'#7FD6F0')+iconPill(1100,500,'อยู่นาน 6 ชม.','clock',(lt-0.7)/0.3,'#F3D9A4');
  for(let i=0;i<6;i++)s+=sparkle(500+i*90,140+(i%2)*500,1,((t*0.9+i/6)%1));
  $('v9').innerHTML=s}
};
function magnifier(x,y,s,a){return `<g transform="translate(${x} ${y}) rotate(${a}) scale(${s})"><circle r="120" fill="rgba(255,255,255,.10)" stroke="#D9B98A" stroke-width="18"/><path d="M-70 -50 A90 90 0 0 1 -20 -95" stroke="#fff" stroke-width="10" fill="none" opacity=".6" stroke-linecap="round"/><rect x="100" y="-20" width="170" height="40" rx="20" fill="#7A5B2E" transform="rotate(40)"/></g>`}
