// 0712 square 1:1 (1080x1080) — two strengths of iCAP zinc
const PDEF=`<defs><radialGradient id="gPq" cx=".35" cy=".3" r=".75"><stop offset="0" stop-color="#FFFFFF"/><stop offset=".55" stop-color="#F3EEE3"/><stop offset="1" stop-color="#BFB6A3"/></radialGradient><radialGradient id="glq"><stop offset="0" stop-color="#FFECC8" stop-opacity=".45"/><stop offset="1" stop-color="#D9B98A" stop-opacity="0"/></radialGradient></defs>`;
const glow=(x,y,r)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="url(#glq)"/>`;
// iCAP capsule: clear half full of white pellets + Zn half
function icapCaps(x,y,s,rot,id){let c=`<g transform="translate(${x} ${y}) scale(${s}) rotate(${rot})"><path d="M0 -55 H-90 A55 55 0 0 0 -90 55 H0Z" fill="rgba(255,255,255,.15)" stroke="#fff" stroke-width="4"/><clipPath id="cpq${id}"><path d="M0 -53 H-90 A53 53 0 0 0 -90 53 H0Z"/></clipPath><g clip-path="url(#cpq${id})">`;
 let kk=5;const rr=()=>{kk=(kk*16807)%2147483647;return (kk-1)/2147483646};
 for(let row=0;row<7;row++)for(let col=0;col<9;col++){const px=-8-col*17-(row%2)*8.5+(rr()-.5)*3,py=-48+row*16+(rr()-.5)*3;c+=`<circle cx="${px.toFixed(1)}" cy="${py.toFixed(1)}" r="${(8.5+rr()*1.8).toFixed(1)}" fill="url(#gPq)" stroke="#BFB6A3" stroke-width="1"/>`}
 return c+`</g><path d="M0 -55 H-90 A55 55 0 0 0 -90 55 H0" fill="none" stroke="#fff" stroke-width="4"/><path d="M-2 -57 H88 A57 57 0 0 1 88 57 H-2Z" fill="#F4EFE4" stroke="#B9AF9B" stroke-width="4"/><text x="46" y="14" text-anchor="middle" font-family="Arial" font-weight="700" font-size="38" fill="#4A4A4A">Zn</text></g>`}
// icons
const icAbs=(c)=>`<path d="M-46 -40 Q-46 40 0 40 Q46 40 46 -40" fill="none" stroke="${c}" stroke-width="10" stroke-linecap="round"/><path d="M0 -58 V8 M-22 -14 L0 10 L22 -14" stroke="${c}" stroke-width="11" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`;
const icClock=(c)=>`<circle r="50" fill="none" stroke="${c}" stroke-width="10"/><path d="M0 0 V-32 M0 0 H24" stroke="${c}" stroke-width="10" stroke-linecap="round"/><circle r="7" fill="${c}"/>`;
function card(x,y,w,h,num,col,p,icon,lab,ip){if(p<=0)return '';const k=eOB(cl(p));let g=`<g transform="translate(${x} ${y}) scale(${k})"><rect x="${-w/2}" y="${-h/2}" width="${w}" height="${h}" rx="30" fill="rgba(22,23,27,.92)" stroke="${col}" stroke-width="6"/><circle cx="${-w/2+18}" cy="${-h/2+18}" r="40" fill="${col}" stroke="#16171B" stroke-width="6"/><text x="${-w/2+18}" y="${-h/2+34}" text-anchor="middle" font-family="K" font-weight="900" font-size="46" fill="#16171B">${num}</text>`;
 if(ip>0){const q=eOB(cl(ip));g+=`<g transform="translate(0 ${-h*0.12}) scale(${q*1.1})">${icon}</g><text y="${h/2-34}" text-anchor="middle" font-family="K" font-weight="900" font-size="46" fill="${col}" opacity="${cl(ip*2)}">${lab}</text>`}
 return g+'</g>'}
function bar(x,base,w,h,col,p,lab,val){const hh=h*eOC(cl(p));return `<rect x="${x-w/2}" y="${base-hh}" width="${w}" height="${hh}" rx="18" fill="${col}"/><text x="${x}" y="${base+52}" text-anchor="middle" font-family="K" font-weight="900" font-size="40" fill="#fff">${lab}</text>`+(p>0.6&&val?`<text x="${x}" y="${base-hh-22}" text-anchor="middle" font-family="K" font-weight="900" font-size="46" fill="${col}">${val}</text>`:'')}
function medal(x,y,s,p){if(p<=0)return '';const k=eOB(cl(p));return `<g transform="translate(${x} ${y}) scale(${k*s})"><path d="M-60 40 L-90 200 L-40 170 L-20 230 L10 70Z" fill="#B23A3D"/><path d="M60 40 L90 200 L40 170 L20 230 L-10 70Z" fill="#D6474B"/><circle r="110" fill="#F3D9A4" stroke="#B8862F" stroke-width="10"/><circle r="84" fill="none" stroke="#B8862F" stroke-width="5" stroke-dasharray="6 8"/><path d="M0 -52 L15 -16 L54 -14 L24 10 L34 48 L0 26 L-34 48 L-24 10 L-54 -14 L-15 -16Z" fill="#7A5B2E"/></g>`}

window.extra=function(t){
 const on=(a,b)=>t>=a-0.05&&t<b+0.45;
 // S1 two strengths: jar + card 1 (absorb) + card 2 (lasts)
 if(on(0,4.35)){const lt=t;let s=PDEF+glow(540,230,260);
  s+=jarAt('jar.png',540,420,380);
  s+=card(285,600,400,300,'1','#2EC4B6',(lt-0.7)/0.35,icAbs('#2EC4B6'),'ดูดซึมดี',(lt-1.75)/0.35);
  s+=card(795,600,400,300,'2','#F3D9A4',(lt-0.95)/0.35,icClock('#F3D9A4'),'อยู่นาน',(lt-2.95)/0.35);
  if(lt>1.75&&lt<2.95)s+=focus(11,285,600,230,180,(lt-1.85)/0.25);
  if(lt>=2.95)s+=focus(12,795,600,230,180,(lt-3.05)/0.25);
  $('v1').innerHTML=s}
 // S2 6 h longer than ordinary: centred chart, blue = Zinc Biotin
 if(on(4.35,6.0)){const lt=t-4.35;const pr=eIO(cl((lt-0.05)/0.9));
  let s=miniChart(150,700,800,440,pr,pr,[6,'#F3D9A4','6 ชม.',cl((lt-0.9)/0.3)]);
  s+=jarAt('biotin.png',330,150,120)+`<rect x="380" y="98" width="90" height="10" rx="5" fill="#7FA8E0"/><text x="480" y="112" font-family="K" font-weight="800" font-size="28" fill="#9CC0FF">ซิงค์ทั่วไป</text>`;
  s+=jarAt('jar.png',680,150,120)+`<rect x="725" y="98" width="90" height="12" rx="6" fill="#F3D9A4"/><text x="825" y="112" font-family="K" font-weight="800" font-size="30" fill="#F3D9A4">iCAP</text>`;
  s+=focus(21,700,470,280,200,(lt-1.15)/0.3);
  $('v2').innerHTML=s}
 // S3 many people already know bisglycinate absorbs well
 if(on(6.0,8.45)){const lt=t-6.0;let s='';
  const ppl=[[250,'m','#3B4F7A'],[540,'f','#7A3B5A'],[830,'m','#3B6B5A']];
  ppl.forEach(([x,g,sh],i)=>{const p=cl((lt-0.1-i*0.12)/0.35);if(p<=0)return;const nod=lt>1.6?Math.sin((lt-1.6)*9)*3:0;
   s+=`<g transform="translate(${x} ${760+(1-eOB(p))*80}) scale(1.05)" opacity="${p}">${person({g,shirt:sh,mood:'happy'})}</g>`;
   if(lt>1.6)s+=check(x+70,450+nod,34,(lt-1.65-i*0.1)/0.3)});
  s+=bubble(540,180,620,150,'ซิงค์บิสไกลซิเนต',cl((lt-0.5)/0.35));
  $('v3').innerHTML=s}
 // S4 absorbs better than ordinary forms: bar compare
 if(on(8.45,10.15)){const lt=t-8.45;let s=`<path d="M150 640 H930" stroke="#9AA0AC" stroke-width="5"/>`;
  s+=bar(360,640,220,230,'#6B7280',(lt-0.1)/0.6,'ฟอร์มทั่วไป','')+bar(720,640,220,470,'#2EC4B6',(lt-0.35)/0.8,'บิสไกลซิเนต','');
  s+=`<text x="540" y="110" text-anchor="middle" font-family="K" font-weight="800" font-size="34" fill="#C9CED8">การดูดซึม</text>`;
  s+=check(720,120,46,(lt-1.1)/0.3);
  $('v4').innerHTML=s}
 // S5 developed further: step up
 if(on(10.15,11.6)){const lt=t-10.15;let s=PDEF;
  const st=(x,y,w,h,col,p)=>p<=0?'':`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="18" fill="${col}" opacity="${cl(p)}"/>`;
  s+=st(70,560,420,200,'#2A2D35',cl((lt)/0.2))+st(590,380,420,380,'#3A3D44',cl((lt-0.35)/0.25));
  s+=`<g transform="translate(280 440)"><circle r="90" fill="#16171B" stroke="#2EC4B6" stroke-width="6"/><g transform="scale(.9)">${icAbs('#2EC4B6')}</g></g>`+pill(280,620,'ดูดซึมดี',1,'#2EC4B6','#0B2240',36);
  const a=cl((lt-0.2)/0.4);if(a>0)s+=`<path d="M380 360 Q500 200 640 220" stroke="#F3D9A4" stroke-width="14" fill="none" stroke-dasharray="${380*a} 400"/><path d="M630 190 L680 225 L625 255Z" fill="#F3D9A4" opacity="${cl((a-0.8)/0.2)}"/>`;
  const p2=cl((lt-0.5)/0.3);if(p2>0)s+=glow(800,230,230*eOB(p2))+`<g transform="translate(800 250) scale(${eOB(p2)})"><circle r="100" fill="#16171B" stroke="#F3D9A4" stroke-width="6"/>${icClock('#F3D9A4')}</g>`+pill(800,440,'+ อยู่นานขึ้น',p2,'#F3D9A4','#16171B',38);
  $('v5').innerHTML=s}
 // S6 iCAP innovation: big pellet capsule + gears
 if(on(11.6,13.9)){const lt=t-11.6;let s=PDEF+glow(540,380,330);
  s+=`<g opacity=".55">${gear(250,200,80,t*40,'#3A3D44')}${gear(860,560,100,-t*32,'#3A3D44')}${gear(840,170,60,-t*50,'#2E3138')}</g>`;
  const k=eOB(cl((lt-0.1)/0.45));s+=`<g transform="translate(540 380) scale(${k})">${icapCaps(0,0,2.6,-18,6)}</g>`;
  s+=pill(540,640,'นวัตกรรม iCAP',cl((lt-0.6)/0.3),'#F3D9A4','#16171B',44);
  for(let i=0;i<4;i++)s+=sparkle(540+Math.cos(i*1.7)*260,380+Math.sin(i*1.7)*170,1,((lt-0.6-i*0.2)%1.2)/0.6);
  $('v6').innerHTML=s}
 // S7 stays long — ordinary zinc can't
 if(on(13.9,17.4)){const lt=t-13.9;let s='';
  const B=(cx,good)=>{const col=good?'#F3D9A4':'#7FA8E0';let g=`<g transform="translate(${cx} 0) scale(.95) translate(${-cx} 0)">`+bodyS(cx,col,0.08);
   let k=good?41:7;const rr=()=>{k=(k*16807)%2147483647;return (k-1)/2147483646};
   for(let i=0;i<12;i++){const x=cx+(rr()-.5)*150,y=360+rr()*230;const leave=good?99:0.6+rr()*1.6;const p=cl((lt-leave)/0.8);
    g+=zdot(x,y+p*260,13,good,1-p)}
   const hrs=good?'6 ชม.':'2 ชม.';g+=clockTag(cx+150,330,hrs,col);
   if(good&&lt>0.8)g+=`<g transform="translate(${cx} 110) scale(${eOB(cl((lt-0.8)/0.35))*0.5})">${lock(0,0,1,false)}</g>`;
   g+=jarAt(good?'jar.png':'biotin.png',cx-175,420,170);
   return g+'</g>'};
  s+=B(290,false)+B(790,true);
  s+=`<text x="290" y="740" text-anchor="middle" font-family="K" font-weight="900" font-size="38" fill="#9CC0FF">ซิงค์ทั่วไป</text><text x="790" y="740" text-anchor="middle" font-family="K" font-weight="900" font-size="40" fill="#F3D9A4">iCAP</text>`;
  s+=cross(290,460,56,(lt-1.75)/0.3);
  s+=focus(71,790,470,250,300,(lt-2.0)/0.3);
  $('v7').innerHTML=s}
 // S8 longer = body uses more: zinc flows to icons
 if(on(17.4,20.5)){const lt=t-17.4;let s=`<circle cx="540" cy="450" r="${190+8*Math.sin(t*3)}" fill="#F3D9A4" opacity=".13"/>`+bodyS(540,'#F3D9A4',0.25);
  const its=[[190,250,'ผิว',IC.skin],[890,250,'ผม',IC.hair],[170,580,'เล็บ',IC.nail],[910,580,'ภูมิคุ้มกัน',IC.shield]];
  its.forEach(([x,y,l,ic],i)=>{const d=0.3+i*0.35,p=cl((lt-d)/0.35);s+=`<g transform="translate(${x} ${y}) scale(.72) translate(${-x} ${-y})">`+icoTile(x,y,p,l,ic)+`</g>`;
   for(let j=0;j<3;j++){const q=((lt-d+0.2+j*0.33)%1);if(lt<d+0.1)continue;s+=zdot(lerp(540,x,q),lerp(430,y,q),10,true,1-q*0.5)}});
  const g=eOC(cl((lt-0.4)/2.4));s+=`<rect x="390" y="700" width="300" height="34" rx="17" fill="rgba(255,255,255,.1)"/><rect x="394" y="704" width="${292*g}" height="26" rx="13" fill="#F3D9A4"/><text x="540" y="770" text-anchor="middle" font-family="K" font-weight="800" font-size="28" fill="#C9CED8">ร่างกายได้ใช้ประโยชน์</text>`;
  $('v8').innerHTML=s}
 // S9 not wasted: zinc not flushed
 if(on(20.5,22.4)){const lt=t-20.5;let s=toilet(540,470,1.3,t,false);
  for(let i=0;i<5;i++){const q=cl((lt-0.1-i*0.12)/0.6);const y=lerp(90,300,eIO(q));s+=silverCoin(380+i*80,lt>0.9?lerp(y,170,eOC(cl((lt-0.9)/0.4))):y,30).replace(/sg7/g,'sgq'+i)}
  s+=cross(820,230,70,(lt-0.7)/0.3)+pill(540,720,'ไม่ถูกขับทิ้งเปล่าๆ',cl((lt-0.9)/0.3),'#F3D9A4','#16171B',40);
  $('v9').innerHTML=s}
 // S10 better than other formulas: Zinc Biotin vs iCAP
 if(on(22.4,24.5)){const lt=t-22.4;let s=PDEF;
  s+=`<g opacity="${1-0.35*cl((lt-0.9)/0.3)}">${jarAt('biotin.png',300,640,400)}</g>`;
  s+=glow(760,420,300)+jarAt('jar.png',760,690,520);
  const a=cl((lt-0.4)/0.4);s+=`<g opacity="${a}"><path d="M500 560 Q520 380 560 330" stroke="#F3D9A4" stroke-width="16" fill="none" stroke-linecap="round"/><path d="M535 320 L575 300 L580 345Z" fill="#F3D9A4"/></g>`;
  s+=focus(10,760,430,230,300,(lt-0.9)/0.3);
  s+=pill(760,120,'ดีกว่า',cl((lt-1.1)/0.3),'#F3D9A4','#16171B',44);
  $('v10').innerHTML=s}
 // S11 quality of the zinc: silver coin + medal
 if(on(24.5,26.3)){const lt=t-24.5;let s=PDEF+glow(540,400,320);
  const k=eOB(cl((lt-0.05)/0.4));s+=`<g transform="translate(540 400) scale(${k})">${silverCoin(0,0,170).replace(/sg7/g,'sgQ')}</g>`;
  s+=medal(800,250,0.8,(lt-0.5)/0.35);
  for(let i=0;i<5;i++)s+=sparkle(540+Math.cos(i*1.3)*260,400+Math.sin(i*1.3)*220,1.1,((lt-0.4-i*0.17)%1)/0.6);
  s+=pill(540,690,'คุณภาพซิงค์',cl((lt-0.7)/0.3),'#F3D9A4','#16171B',44);
  $('v11').innerHTML=s}
 // S12 checklist: absorbs better + lasts longer
 if(on(26.3,29.8)){const lt=t-26.3;let s=PDEF+glow(540,190,200)+jarAt('jar.png',540,330,300);
  const row=(y,txt,col,d)=>{const p=cl((lt-d)/0.35);if(p<=0)return '';return `<g opacity="${p}" transform="translate(${(1-eOC(p))*-60} 0)"><rect x="140" y="${y-62}" width="800" height="124" rx="30" fill="rgba(22,23,27,.92)" stroke="${col}" stroke-width="5"/><text x="560" y="${y+18}" text-anchor="middle" font-family="K" font-weight="900" font-size="54" fill="${col}">${txt}</text></g>`+check(225,y,42,(lt-d-0.2)/0.3)};
  s+=row(450,'ดูดซึมดีกว่า','#2EC4B6',0.3)+row(620,'อยู่ในร่างกายนานกว่า','#F3D9A4',1.85);
  $('v12').innerHTML=s}
 // S13 both merge into one capsule
 if(on(29.8,99)){const lt=t-29.8;let s=PDEF;const m=eIO(cl((lt-2.6)/0.5));
  const c1=card(lerp(285,540,m),lerp(420,400,m),360,300,'1','#2EC4B6',(lt-0.05)/0.35,icAbs('#2EC4B6'),'ดูดซึมดี',(lt-0.1)/0.3);
  const c2=card(lerp(795,540,m),lerp(420,400,m),360,300,'2','#F3D9A4',(lt-0.5)/0.35,icClock('#F3D9A4'),'อยู่นาน',(lt-0.55)/0.3);
  if(lt<3.1)s+=`<g opacity="${1-cl((lt-2.9)/0.2)}">${c1+c2}</g>`;
  if(lt<2.6)s+=`<text x="540" y="440" text-anchor="middle" font-family="K" font-weight="900" font-size="90" fill="#fff" opacity="${cl((lt-0.8)/0.3)}">+</text>`;
  const k=eOB(cl((lt-3.0)/0.45));if(k>0){s+=glow(540,380,340*k)+`<g transform="translate(540 380) scale(${k})">${jarAt('jar.png',-130,300,560)}${icapCaps(250,140,1.2,-18,13)}</g>`+pill(740,560,'1 เม็ด',cl((lt-3.5)/0.3),'#F3D9A4','#16171B',44);
   for(let i=0;i<5;i++)s+=sparkle(540+Math.cos(i*1.3)*330,380+Math.sin(i*1.3)*260,1.1,((lt-3.3-i*0.17)%1.1)/0.6)}
  $('v13').innerHTML=s}
};
