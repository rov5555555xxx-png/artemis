import sys
s=open('cover.html').read()
a=s.index("let rays='';");b=s.index("document.getElementById('s')")
common=r'''
const rad=x=>x*Math.PI/180;let beams='',defs='',fl='';
function beam(i,P,d,r,L1,L2){const S=[P[0]-d[0]*L1,P[1]-d[1]*L1],E=[P[0]+r[0]*L2,P[1]+r[1]*L2];
 defs+=`<linearGradient id="bi${i}" gradientUnits="userSpaceOnUse" x1="${S[0]}" y1="${S[1]}" x2="${P[0]}" y2="${P[1]}"><stop offset="0" stop-color="#4FC3F7" stop-opacity="${FADEIN}"/><stop offset=".55" stop-color="#4FC3F7" stop-opacity=".9"/><stop offset="1" stop-color="#E1F5FE"/></linearGradient>
 <linearGradient id="bo${i}" gradientUnits="userSpaceOnUse" x1="${P[0]}" y1="${P[1]}" x2="${E[0]}" y2="${E[1]}"><stop offset="0" stop-color="#E1F5FE"/><stop offset=".4" stop-color="#4FC3F7" stop-opacity=".85"/><stop offset="1" stop-color="#4FC3F7" stop-opacity="0"/></linearGradient>`;
 const ln=(A,B,st,w,o)=>`<line x1="${A[0]}" y1="${A[1]}" x2="${B[0]}" y2="${B[1]}" stroke="${st}" stroke-width="${w}" stroke-linecap="round" opacity="${o||1}"/>`;
 beams+=`<g style="filter:drop-shadow(0 0 10px rgba(79,195,247,.9))">${ln(S,P,`url(#bi${i})`,16)}${ln(P,E,`url(#bo${i})`,11)}</g>${ln([S[0]*.4+P[0]*.6,S[1]*.4+P[1]*.6],P,'#fff',5,.6)}`;
 const ah=(M,dd)=>`<path d="M-13 -13L4 0L-13 13" transform="translate(${M[0]} ${M[1]}) rotate(${Math.atan2(dd[1],dd[0])*180/Math.PI})" stroke="#BFEBFF" stroke-width="6" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`;
 beams+=ah([S[0]*.45+P[0]*.55,S[1]*.45+P[1]*.55],d)+ah([P[0]+r[0]*L2*.6,P[1]+r[1]*L2*.6],r);
 fl+=`<g transform="translate(${P[0]} ${P[1]})"><circle r="40" fill="url(#flash)"/><g transform="scale(.9)">${sparkle(24)}</g></g>`;}
'''
if sys.argv[1]=='A':
    body=r'''const FADEIN=0;const CX=EX,CY0=EY+10,RAD=180;
const d=[Math.sin(rad(20)),Math.cos(rad(20))],r=[Math.sin(rad(42)),-Math.cos(rad(42))];
[140,95,50].forEach((th,i)=>{const P=[CX+RAD*Math.cos(rad(th)),CY0-RAD*Math.sin(rad(th))];beam(i,P,d,r,170,100)});
'''
    t=s[:a]+common+body+s[b:]
else:
    body=r'''const FADEIN=.5;const AX=600,AY=690,AR=150,PHX=955,PHY=690;
const d=[-1,0],r=[Math.cos(rad(35)),-Math.sin(rad(35))];
[-40,0,40].forEach((ph,i)=>{const P=[AX+AR*Math.cos(rad(ph)),AY+AR*Math.sin(rad(ph))];beam(i,P,d,r,PHX-60-P[0],95)});
'''
    t=s[:a]+common+body+s[b:]
    t=t.replace("const PX=290,EX=765,EY=730;","const PX=235,EX=600,EY=690;")
    t=t.replace("${pouch(270)}","${pouch(235)}").replace("translate(${PX} 668)","translate(${PX} 680)").replace('cx="${PX}" cy="668"','cx="${PX}" cy="680"')
    t=t.replace("${eyeFront(250)}","${eyeFront(215)}")
    import re
    t=re.sub(r'<path d="M\$\{EX-175\}[^>]*/>',
      '<path d="M${AX+AR*Math.cos(rad(-75))} ${AY+AR*Math.sin(rad(-75))}A${AR} ${AR} 0 0 1 ${AX+AR*Math.cos(rad(75))} ${AY+AR*Math.sin(rad(75))}" fill="none" stroke="${GOLD}" stroke-width="20" stroke-linecap="round" style="filter:drop-shadow(0 0 16px rgba(246,195,67,.9))"/>'
      '<circle cx="${PHX}" cy="${PHY}" r="170" fill="url(#eg)"/><g transform="translate(${PHX} ${PHY}) rotate(-6)">${phone(125)}</g>',t)
t=t.replace('<radialGradient id="eg">','<radialGradient id="flash"><stop offset="0" stop-color="#fff" stop-opacity=".95"/><stop offset=".4" stop-color="#4FC3F7" stop-opacity=".6"/><stop offset="1" stop-color="#4FC3F7" stop-opacity="0"/></radialGradient>${defs}<radialGradient id="eg">')
t=t.replace("${rays}${sp}","${beams}${fl}")
open(sys.argv[2],'w').write(t)
