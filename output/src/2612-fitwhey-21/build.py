import json
S=json.load(open('sizes.json'))
G=[["เวย์",5,[["max","My Whey Max"],["real","Real Whey"],["her","My Whey Her"],["hydro","Hydro Whey"],["clear","ISO Clear"]]],
["ไอโซเลท",3,[["zero","ISO Absolute Zero"],["isopro","ISO-PRO"],["babe","ISO Babe"]]],
["เคซีน + รสอาหารไทย",2,[["casein","Casein"],["danny","Danny Thai Kitchen"]]],
["โปรตีนพืช",4,[["soyher","Soy Isolate"],["isosoy","ISO-SOY"],["plant","ISO Plant 7"],["pea","ISO Pea"]]],
["เพิ่มน้ำหนัก",5,[["masssoy","Mass Soy XXXXL"],["ultra","Ultra Mass"],["mega","Mega Mass"],["clean","Clean Mass"],["hulk","Hulk Mass"]]],
["เครื่องดื่มเวย์",2,[["isobeer","ISO Beer"],["beer","Whey Beer"]]]]
fonts=''.join(f"@font-face{{font-family:K;font-weight:{w};src:url(kanit-{k}-{w}-normal.woff2){u}}}" for w in(600,800,900) for k,u in(('latin',''),('thai',';unicode-range:U+0E01-0E5B,U+200C-200D,U+25CC')))
open('index.html','w').write('''<!DOCTYPE html><html lang="th"><head><meta charset="utf-8"><style>'''+fonts+'''
*{margin:0;padding:0;box-sizing:border-box}html,body{width:1080px;height:1080px;overflow:hidden}
#s{position:relative;width:1080px;height:1080px;overflow:hidden;font-family:K;background:radial-gradient(circle at 50% 52%,#4a4c55 0,#26282e 48%,#0E0F12 100%)}
.p,.n,#t,#c,#cnt,#fin{position:absolute;left:0;top:0;white-space:nowrap;transform-origin:50% 50%}
.p{transform-origin:0 0}.n{font-weight:600;color:#fff;font-size:40px;line-height:1.2;transform-origin:0 0;text-shadow:0 3px 6px #000}
#t{width:1080px;text-align:center;top:48px;font-weight:900;font-size:80px;line-height:1.25;color:#fff;text-shadow:0 5px 0 #000,0 10px 26px rgba(0,0,0,.6)}
#t b,#c b{color:#F6C65A;font-weight:900}
#c{width:1080px;text-align:center;top:84px;font-weight:900;font-size:92px;line-height:1.25;color:#fff;text-shadow:0 5px 0 #000,0 10px 26px rgba(0,0,0,.6)}
#cnt{width:1080px;top:905px;text-align:center}#cnt span{display:inline-block;background:#F6C65A;color:#17181c;font-weight:800;font-size:44px;border-radius:40px;padding:4px 36px}
svg{position:absolute;left:0;top:0}</style></head><body><div id="s"><div id="t"></div><div id="c"></div><div id="cnt"><span></span></div>
<svg id="ring" width="1080" height="1080"><ellipse id="e" cx="628" cy="101" rx="98" ry="62" fill="none" stroke="#E8231F" stroke-width="9" stroke-linecap="round" transform="rotate(-4 628 101)" pathLength="100" stroke-dasharray="100"/></svg></div>
<script>const G='''+json.dumps(G,ensure_ascii=False)+',S='+json.dumps(S)+''';
const $=i=>document.getElementById(i),st=$('s'),cl=(x,a=0,b=1)=>Math.min(b,Math.max(a,x)),
io=x=>{x=cl(x);return x<.5?4*x*x*x:1-Math.pow(-2*x+2,3)/2},back=x=>{x=cl(x)-1;return 1+2.2*x*x*x+1.2*x*x},L=(a,b,k)=>a+(b-a)*k;
const B=[2.2,4.8,6.8,8.6,10.9,13.4,15.2],D=.5,END=18.5;
const rows=[[0],[1,2],[3,5],[4]],it=[];let acc=0;const tot=[];
G.forEach((g,gi)=>{acc+=g[1];tot[gi]=acc;g[2].forEach((q,j)=>it.push({k:q[0],nm:q[1],g:gi,j}))});
// overview grid
rows.forEach((r,ri)=>{const l=it.filter(o=>r.includes(o.g)).sort((a,b)=>r.indexOf(a.g)-r.indexOf(b.g));const cw=960/l.length;
 l.forEach((o,i)=>{o.gx=60+cw*(i+.5);o.gy=338+ri*212;o.gw=cw-14;o.gh=158})}); // gy = product bottom
// spotlight: big, 5 -> 3+2
G.forEach((g,gi)=>{const l=it.filter(o=>o.g==gi),n=l.length,R=n==5?[3,2]:n==4?[2,2]:[n];let a=0;
 R.forEach((m,ri)=>{const cw=(m==1?500:900)/m;for(let i=0;i<m;i++){const o=l[a++];o.sx=540+(i-(m-1)/2)*Math.min(cw,R.length>1?300:400);o.sw=Math.min(cw,R.length>1?300:400)-22;
  o.sh=R.length>1?270:n==3?390:470;o.sy=R.length>1?510+ri*335:n==3?720:760}})});
it.forEach(o=>{o.el=new Image;o.el.src='p/'+o.k+'.png';o.el.className='p';st.appendChild(o.el);o.nl=document.createElement('div');o.nl.className='n';o.nl.textContent=o.nm;st.appendChild(o.nl);o.nw=0});
st.appendChild($('ring'));
function act(t){for(let i=0;i<6;i++)if(t>=B[i]&&t<B[i+1])return i;return -1}
window.render=t=>{const a=act(t);
 it.forEach((o,i)=>{if(!o.nw)o.nw=o.nl.offsetWidth;const s=B[o.g],e=B[o.g+1],d=o.j*.07;
  let k=t<s?0:t<e-.1?back((t-s-d)/D):1-io((t-e+.1)/D); if(t>=s&&t<s+d)k=0;
  // others fade while a group is on
  const on=cl(Math.min((t-B[0])/.3,(B[6]+.05-t)/.4)), mine=cl(Math.min((t-s)/.15,(e+.3-t)/.4));
  const op=L(1,Math.max(mine,.0),on);
  const [W,H]=S[o.k],g0=Math.min(o.gw/W,o.gh/H),g1=Math.min(o.sw/W,o.sh/H);
  let sc=L(g0,g1,k),x=L(o.gx,o.sx,k),y=L(o.gy,o.sy,k);
  // gentle life: overview wave, spotlight float
  const wave=Math.max(0,Math.sin((t*2.4-o.gx/330-o.gy/500)*Math.PI/1.2)); y-=(1-cl(k))*wave*9+cl(k)*Math.sin(t*3+i)*5;
  if(t>B[6])sc*=1+.1*Math.max(0,Math.sin(cl((t-B[6]-.5-i*.035)/.35)*Math.PI));
  o.el.style.opacity=op;o.el.style.zIndex=k>.02?5:1;o.el.style.transform=`translate(${x-W*sc/2}px,${y-H*sc}px) scale(${sc})`;
  const ns=Math.min(L(.5,.82,k),L(o.gw+10,o.sw+20,k)/o.nw);o.nl.style.opacity=op;o.nl.style.zIndex=6;
  o.nl.style.transform=`translate(${x-o.nw*ns/2}px,${L(o.gy,o.sy,k)+L(3,8,k)}px) scale(${ns})`});
 const T=$('t'),fin=t>=B[6];T.innerHTML=fin?'ครบทั้งแบรนด์ <b style="margin:0 14px">21</b> ตัว':'ฟิตเวย์ มีโปรตีน<b>กี่ตัว?</b>';
 T.style.opacity=fin?cl((t-B[6]-.15)/.15):1-cl((t-B[0]+.15)/.15);T.style.transform=`scale(${fin?L(1.35,1,back((t-B[6]-.15)/.4)):1+.025*Math.sin(t*5)})`;
 const C=$('c'),N=$('cnt');if(a>=0){const u=t-B[a],o=Math.min(cl(u/.12),cl((B[a+1]-t)/.12));C.innerHTML=G[a][0]+' <b>'+G[a][1]+' ตัว</b>';C.style.opacity=o;const f=Math.min(1,960/(C.firstChild?C.textContent.length*44:1));C.style.transform=`scale(${f*L(1.3,1,back(u/.35))})`;
  const pv=a?tot[a-1]:0;N.style.opacity=o;N.firstChild.textContent='รวมแล้ว '+Math.round(L(pv,tot[a],cl((u-.3)/.6)))+' ตัว'}else{C.style.opacity=0;N.style.opacity=0}
 $('ring').style.opacity=t>B[6]+.8?1:0;if(t>B[6]+.8){const r=T.querySelector('b').getBoundingClientRect(),e=$('e'),cx=r.x+r.width/2,cy=r.y+r.height/2;e.setAttribute('cx',cx);e.setAttribute('cy',cy);e.setAttribute('rx',r.width/2+20);e.setAttribute('ry',52);e.setAttribute('transform',`rotate(-4 ${cx} ${cy})`)}$('e').style.strokeDashoffset=100*(1-io((t-B[6]-.8)/.35))};
render(0);</script></body></html>''')
