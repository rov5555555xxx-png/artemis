# 2412 magnesium mystery cover (no product reveal, curiosity); run from repo root
import subprocess,pathlib
from PIL import Image
W=pathlib.Path('work/2412').resolve()
f=''.join(f"@font-face{{font-family:K;font-weight:900;src:url('file://{W}/kanit-{s}-900-normal.woff2')}}" for s in ('thai','latin'))
def q(x,y,c,r):
    return f'<g transform="translate({x} {y}) rotate({r})"><rect x="-38" y="-88" width="76" height="34" rx="9" fill="#AEB6C8"/><rect x="-58" y="-60" width="116" height="150" rx="24" fill="#59627C"/><rect x="-58" y="-26" width="116" height="82" fill="{c}"/><text y="42" text-anchor="middle" font-size="72" fill="#1B2142">?</text></g>'
P=['#F4A9B8','#F7C98B','#B9E3A0','#C7B5F2','#9FDCD6','#F3E08E','#B7C9F5','#F2B69C','#CFD5E0']
L=[(150,880,-8),(330,960,5),(175,1100,4),(350,1190,-6),(175,1320,-4)]
R=[(1110,960,-5),(1290,880,8),(1090,1190,6),(1265,1100,-4)]
jars=''.join(q(x,y,P[i],a) for i,(x,y,a) in enumerate(L+R))
def page(name,bg,head,chip_text,jars_on):
    body=f"""<meta charset="utf-8"><style>{f}body{{margin:0;width:1440px;height:1440px;font-family:K;font-weight:900}}svg{{display:block}}</style>
<svg width="1440" height="1440" viewBox="0 0 1440 1440" font-family="K" font-weight="900">
<defs><radialGradient id="bg" cx="50%" cy="52%" r="68%"><stop offset="0" stop-color="{bg[0]}"/><stop offset=".6" stop-color="{bg[1]}"/><stop offset="1" stop-color="{bg[2]}"/></radialGradient></defs>
<rect width="1440" height="1440" fill="url(#bg)"/>
<g opacity=".8">{jars if jars_on else ''}</g>
<ellipse cx="720" cy="1392" rx="210" ry="22" fill="#000" opacity=".5"/>
<image href="file://{W}/mg.png" x="554" y="722" width="332" height="671"/>
{head}
<g transform="translate(1010 784) rotate(-5)"><rect x="-150" y="-50" width="300" height="112" rx="56" fill="#000" opacity=".3"/><rect x="-150" y="-58" width="300" height="112" rx="56" fill="#2ECC71"/><text x="-10" y="22" text-anchor="middle" font-size="60" fill="#fff">{chip_text}</text><circle cx="100" cy="-2" r="34" fill="#12763F"/><path d="M84 -2l12 13 22-25" fill="none" stroke="#fff" stroke-width="11" stroke-linecap="round" stroke-linejoin="round"/></g>
</svg>"""
    p=W/f'cover/{name}.html';p.write_text(body)
    js=f"""const {{chromium}}=require('playwright');(async()=>{{const b=await chromium.launch();const g=await b.newPage({{viewport:{{width:1440,height:1440}},deviceScaleFactor:1.5}});await g.goto('file://{p}');await g.evaluate(()=>document.fonts.ready);await g.waitForTimeout(400);await g.screenshot({{path:'output/{name}.png'}});await b.close()}})()"""
    subprocess.run(['node','-e',js],check=True)
def jar(x,y,c,r):
    return f'<g transform="translate({x} {y+52}) rotate({r})"><rect x="-44" y="-98" width="88" height="40" rx="10" fill="#C9D0DF"/><rect x="-66" y="-66" width="132" height="170" rx="28" fill="#fff"/><rect x="-66" y="-30" width="132" height="94" fill="{c}"/><text y="46" text-anchor="middle" font-size="84" fill="#1B2142">?</text></g>'
C=['#FF9DB2','#FFC07A','#A9E58C','#BCA6FF','#7FE0D6','#FFE36E','#9DB6FF','#FFAD8F','#C6CFDF','#F59BE0']
pos=[(195,790,-9),(385,900,6),(170,1010,5),(350,1135,-6),(190,1255,-4),(1245,790,9),(1055,900,-6),(1270,1010,-5),(1090,1135,6),(1250,1255,4)]
small=''.join(jar(x,y,C[i],a) for i,(x,y,a) in enumerate(pos))
svg=f"""<meta charset="utf-8"><style>{f}body{{margin:0;width:1440px;height:1440px;font-family:K;font-weight:900}}svg{{display:block}}</style>
<svg width="1440" height="1440" viewBox="0 0 1440 1440" font-family="K" font-weight="900">
<defs><radialGradient id="bg" cx="50%" cy="68%" r="70%"><stop offset="0" stop-color="#3B4470"/><stop offset=".6" stop-color="#1A1E30"/><stop offset="1" stop-color="#101116"/></radialGradient>
<radialGradient id="gl"><stop offset="0" stop-color="#FFE08A" stop-opacity=".75"/><stop offset=".55" stop-color="#FFD050" stop-opacity=".28"/><stop offset="1" stop-color="#FFD050" stop-opacity="0"/></radialGradient></defs>
<rect width="1440" height="1440" fill="url(#bg)"/><ellipse cx="720" cy="1055" rx="420" ry="460" fill="url(#gl)"/>{small}
<ellipse cx="720" cy="1376" rx="240" ry="26" fill="#000" opacity=".5"/>
<defs><filter id="sil" x="-10%" y="-10%" width="120%" height="120%"><feMorphology in="SourceAlpha" operator="dilate" radius="9" result="d0"/><feGaussianBlur in="d0" stdDeviation="3"/><feComponentTransfer result="d"><feFuncA type="linear" slope="6" intercept="-2.5"/></feComponentTransfer><feFlood flood-color="#FFC531"/><feComposite in2="d" operator="in" result="rim"/><feFlood flood-color="#0B0E1C"/><feComposite in2="SourceAlpha" operator="in" result="body"/><feMerge><feMergeNode in="rim"/><feMergeNode in="body"/></feMerge></filter><clipPath id="cap"><rect x="540" y="700" width="360" height="107"/></clipPath></defs>
<image href="file://{W}/mg.png" x="534" y="710" width="372" height="752" filter="url(#sil)" transform="translate(720 755) scale(.83) translate(-720 -710)"/>
<g transform="translate(720 755) scale(.83) translate(-720 -710)"><image href="file://{W}/mg.png" x="534" y="710" width="372" height="752" clip-path="url(#cap)" style="filter:grayscale(1) brightness(.75)"/></g>
<text x="720" y="1230" text-anchor="middle" font-size="290" fill="#FFC531">?</text>
<text x="720" y="450" text-anchor="middle" font-size="104" fill="#fff" style="filter:drop-shadow(0 8px 0 #0A0D1E)">แมกนีเซียมมี 10 กว่าฟอร์ม</text>
<g transform="translate(720 603) rotate(-2)"><rect x="-550" y="-92" width="1100" height="200" rx="36" fill="#B98A12"/><rect x="-550" y="-104" width="1100" height="200" rx="36" fill="#FFC531"/><text y="46" text-anchor="middle" font-size="136" fill="#1B2142">เลือกฟอร์มไหนดี?</text></g>
</svg>"""
p=W/'cover/m.html';p.write_text(svg)
js=f"""const {{chromium}}=require('playwright');(async()=>{{const b=await chromium.launch();const g=await b.newPage({{viewport:{{width:1440,height:1440}},deviceScaleFactor:1.5}});await g.goto('file://{p}');await g.evaluate(()=>document.fonts.ready);await g.waitForTimeout(400);await g.screenshot({{path:'output/2412-cover-mystery-1x1.png'}});await b.close()}})()"""
subprocess.run(['node','-e',js],check=True);p.unlink()
