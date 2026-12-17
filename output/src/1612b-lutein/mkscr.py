import sys,json,re
o=json.loads(sys.argv[1]);out=sys.argv[2]
s=open('cover.html').read()
a=s.index("let rays='';");b=s.index("document.getElementById('s')")
js=r'''
const O=__OPTS__;const rad=x=>x*Math.PI/180;let beams='',defs='',fl='',cone='';
const M=O.mir?-1:1,AX=O.mir?900:570,AY=690,AR=150,PHX=O.mir?(O.phx||475):(O.dev=='mon'?945:975),PHY=690,SX=O.mir?PHX+70:(O.dev=='mon'?PHX-120:PHX-58);
function beam(i,P,d,r,L1,L2){const S=[P[0]-d[0]*L1,P[1]-d[1]*L1],E=[P[0]+r[0]*L2,P[1]+r[1]*L2];
 defs+=`<linearGradient id="bi${i}" gradientUnits="userSpaceOnUse" x1="${S[0]}" y1="${S[1]}" x2="${P[0]}" y2="${P[1]}"><stop offset="0" stop-color="#4FC3F7" stop-opacity=".6"/><stop offset=".6" stop-color="#4FC3F7" stop-opacity=".95"/><stop offset="1" stop-color="#E1F5FE"/></linearGradient>
 <linearGradient id="bo${i}" gradientUnits="userSpaceOnUse" x1="${P[0]}" y1="${P[1]}" x2="${E[0]}" y2="${E[1]}"><stop offset="0" stop-color="#E1F5FE"/><stop offset=".45" stop-color="#4FC3F7" stop-opacity=".85"/><stop offset="1" stop-color="#4FC3F7" stop-opacity="0"/></linearGradient>`;
 const ln=(A,B,st,w,op)=>`<line x1="${A[0]}" y1="${A[1]}" x2="${B[0]}" y2="${B[1]}" stroke="${st}" stroke-width="${w}" stroke-linecap="round" opacity="${op||1}"/>`;
 beams+=`<g style="filter:drop-shadow(0 0 ${O.glow||12}px rgba(79,195,247,.95))">${ln(S,P,`url(#bi${i})`,O.wi)}${O.splash?'':ln(P,E,`url(#bo${i})`,O.wo)}</g>${O.splash?[-65,-30,0,30,65].map((g,k)=>{const c=Math.cos(rad(g)),z=Math.sin(rad(g)),a0=O.wi*.9,a1=a0+(k%2?26:40);return ln([P[0]+c*a0,P[1]+z*a0],[P[0]+c*a1,P[1]+z*a1],'#BFEBFF',7)}).join(''):''}${ln([S[0]*.5+P[0]*.5,S[1]*.5+P[1]*.5],P,'#fff',O.wi*.35,.75)}`;
 if(O.arrows!==false){const ah=(M,dd,sc)=>`<path d="M-13 -13L4 0L-13 13" transform="translate(${M[0]} ${M[1]}) rotate(${Math.atan2(dd[1],dd[0])*180/Math.PI}) scale(${sc})" stroke="#DFF5FF" stroke-width="6" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`;
 beams+=ah([S[0]*.5+P[0]*.5,S[1]*.5+P[1]*.5],d,O.wi/18)+(O.ao?ah([P[0]+r[0]*L2*.62,P[1]+r[1]*L2*.62],r,O.wo/11):'');}
 fl+=`<g transform="translate(${P[0]} ${P[1]})"><circle r="${O.fr||48}" fill="url(#flash)"/>${sparkle(O.sp||26)}</g>`;}
const angs=O.angs;
if(O.cone){const t=angs[0],bt=angs[angs.length-1];const P1=[AX+AR*Math.cos(rad(t)),AY+AR*Math.sin(rad(t))],P2=[AX+AR*Math.cos(rad(bt)),AY+AR*Math.sin(rad(bt))];
 cone=`<path d="M${SX} ${PHY-95}L${P1[0]} ${P1[1]-30}L${P2[0]} ${P2[1]+30}L${SX} ${PHY+95}z" fill="url(#cg)"/>`;
 defs+=`<linearGradient id="cg" x1="1" x2="0"><stop offset="0" stop-color="#4FC3F7" stop-opacity=".45"/><stop offset="1" stop-color="#4FC3F7" stop-opacity=".12"/></linearGradient>`;}
angs.forEach((ph,i)=>{const P=[AX+M*AR*Math.cos(rad(ph)),AY+AR*Math.sin(rad(ph))];
 const ro=O.fan?rad(O.fan[i]):rad(35);const r=[M*Math.cos(ro),-Math.sin(ro)];beam(i,P,[-M,0],r,M*(SX-P[0]),O.lo||100)});

function realPhone(){const w=136,h=286,rx=30;return `<defs><linearGradient id="fr" x1="0" x2="1"><stop offset="0" stop-color="#8A8F99"/><stop offset=".12" stop-color="#3A3E46"/><stop offset=".5" stop-color="#23262C"/><stop offset=".88" stop-color="#3A3E46"/><stop offset="1" stop-color="#9AA0AA"/></linearGradient>
<linearGradient id="scr" x1="0" y1="0" x2=".4" y2="1"><stop offset="0" stop-color="#7FD6FF"/><stop offset=".5" stop-color="#2F9BEF"/><stop offset="1" stop-color="#1565C0"/></linearGradient>
<linearGradient id="gl" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".38"/><stop offset=".45" stop-color="#fff" stop-opacity=".06"/><stop offset=".46" stop-color="#fff" stop-opacity="0"/></linearGradient>
<clipPath id="scl"><rect x="${-w/2+8}" y="${-h/2+8}" width="${w-16}" height="${h-16}" rx="${rx-7}"/></clipPath></defs>
<rect x="${w/2-1}" y="${-h/2+70}" width="5" height="42" rx="2" fill="#5A5F68"/><rect x="${-w/2-4}" y="${-h/2+58}" width="5" height="26" rx="2" fill="#5A5F68"/><rect x="${-w/2-4}" y="${-h/2+92}" width="5" height="26" rx="2" fill="#5A5F68"/>
<rect x="${-w/2}" y="${-h/2}" width="${w}" height="${h}" rx="${rx}" fill="url(#fr)" stroke="#0E0F12" stroke-width="4"/>
<rect x="${-w/2+5}" y="${-h/2+5}" width="${w-10}" height="${h-10}" rx="${rx-4}" fill="#07080A"/>
<g clip-path="url(#scl)"><rect x="${-w/2}" y="${-h/2}" width="${w}" height="${h}" fill="url(#scr)"/>
<circle cx="30" cy="-60" r="90" fill="#B3E5FC" opacity=".35"/><circle cx="-40" cy="80" r="70" fill="#0D47A1" opacity=".35"/>
<text x="0" y="-78" text-anchor="middle" font-family="K" font-weight="900" font-size="36" fill="#fff" opacity=".95">21:30</text>
${[0,1,2,3].map(c=>[0,1,2].map(rw=>`<rect x="${-50+c*26}" y="${-30+rw*30}" width="20" height="20" rx="6" fill="#fff" opacity="${.55+((c+rw)%3)*.12}"/>`).join('')).join('')}
<rect x="-52" y="${h/2-58}" width="104" height="30" rx="15" fill="#fff" opacity=".28"/>
<circle cx="0" cy="${-h/2+22}" r="7" fill="#07080A"/><circle cx="0" cy="${-h/2+22}" r="2.5" fill="#2A3550"/>
<rect x="${-w/2}" y="${-h/2}" width="${w}" height="${h}" fill="url(#gl)"/></g>
<rect x="-26" y="${h/2-18}" width="52" height="4" rx="2" fill="#fff" opacity=".7"/>`}
const dev=O.dev=='real'?`<g transform="translate(${PHX} ${PHY}) rotate(${O.mir?6:-6})" style="filter:drop-shadow(0 20px 24px rgba(0,0,0,.6)) drop-shadow(0 0 30px rgba(79,195,247,.55))">${realPhone()}</g>`:O.dev=='mon'?`<g transform="translate(${PHX} ${PHY})"><rect x="-120" y="-95" width="240" height="160" rx="16" fill="#1B1D22" ${OL}/><rect x="-108" y="-83" width="216" height="136" rx="8" fill="${CY}"/><rect x="-92" y="-68" width="120" height="30" rx="6" fill="#fff" opacity=".55"/><rect x="-92" y="-28" width="180" height="22" rx="6" fill="#fff" opacity=".35"/><rect x="-92" y="4" width="140" height="22" rx="6" fill="#fff" opacity=".35"/><path d="M-30 65L-40 110H40L30 65z" fill="#1B1D22" ${OL}/><rect x="-70" y="106" width="140" height="16" rx="8" fill="#1B1D22" ${OL}/></g>`
 :`<g transform="translate(${PHX} ${PHY}) rotate(-6)">${phone(125)}</g>`;
'''.replace('__OPTS__',json.dumps(o))
t=s[:a]+js+s[b:]
t=t.replace("const PX=290,EX=765,EY=730;","const PX=235,EX=%d,EY=690;"%(900 if o.get("mir") else 570))
t=t.replace("${pouch(270)}","${pouch(235)}").replace("translate(${PX} 668)","translate(${PX} 680)").replace('cx="${PX}" cy="668"','cx="${PX}" cy="680"')
t=t.replace("${eyeFront(250)}","${eyeFront(215)}")
t=re.sub(r'<path d="M\$\{EX-175\}[^>]*/>',
 '<path d="M${AX+M*AR*Math.cos(rad(-75))} ${AY+AR*Math.sin(rad(-75))}A${AR} ${AR} 0 0 ${O.mir?0:1} ${AX+M*AR*Math.cos(rad(75))} ${AY+AR*Math.sin(rad(75))}" fill="none" stroke="${GOLD}" stroke-width="${O.aw||20}" stroke-linecap="round" style="filter:drop-shadow(0 0 18px rgba(246,195,67,.95))"/>'
 '<circle cx="${PHX}" cy="${PHY}" r="180" fill="url(#eg)"/>${cone}',t)
t=t.replace('<radialGradient id="eg">','<radialGradient id="flash"><stop offset="0" stop-color="#fff" stop-opacity=".95"/><stop offset=".4" stop-color="#4FC3F7" stop-opacity=".6"/><stop offset="1" stop-color="#4FC3F7" stop-opacity="0"/></radialGradient>${defs}<radialGradient id="eg">')
t=t.replace("${rays}${sp}","${beams}${dev}${fl}")
open(out,'w').write(t)
