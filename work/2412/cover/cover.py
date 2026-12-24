# 2412 magnesium cover: "10 forms - which one?" ; run from repo root
import subprocess,pathlib
W=pathlib.Path('work/2412').resolve()
f=''.join(f"@font-face{{font-family:K;font-weight:900;src:url('file://{W}/kanit-{s}-900-normal.woff2')}}" for s in ('thai','latin'))
def q(x,y,c,r):
    return f'<g transform="translate({x} {y}) rotate({r})"><rect x="-38" y="-88" width="76" height="34" rx="9" fill="#AEB6C8"/><rect x="-58" y="-60" width="116" height="150" rx="24" fill="#59627C"/><rect x="-58" y="-26" width="116" height="82" fill="{c}"/><text y="42" text-anchor="middle" font-size="72" fill="#1B2142">?</text></g>'
P=['#F4A9B8','#F7C98B','#B9E3A0','#C7B5F2','#9FDCD6','#F3E08E','#B7C9F5','#F2B69C','#CFD5E0']
L=[(150,880,-8),(330,960,5),(175,1100,4),(350,1190,-6),(175,1320,-4)]
R=[(1110,960,-5),(1290,880,8),(1090,1190,6),(1265,1100,-4)]
jars=''.join(q(x,y,P[i],a) for i,(x,y,a) in enumerate(L+R))
html=f"""<meta charset="utf-8"><style>{f}body{{margin:0;width:1440px;height:1440px;font-family:K;font-weight:900}}svg{{display:block}}</style>
<svg width="1440" height="1440" viewBox="0 0 1440 1440" font-family="K" font-weight="900">
<defs><radialGradient id="bg" cx="50%" cy="52%" r="68%"><stop offset="0" stop-color="#2E3557"/><stop offset=".6" stop-color="#1A1E30"/><stop offset="1" stop-color="#101116"/></radialGradient>
<radialGradient id="gl"><stop offset="0" stop-color="#FFE9B0" stop-opacity=".34"/><stop offset="1" stop-color="#FFE9B0" stop-opacity="0"/></radialGradient></defs>
<rect width="1440" height="1440" fill="url(#bg)"/><ellipse cx="720" cy="1080" rx="470" ry="440" fill="url(#gl)"/>
<g opacity=".8">{jars}</g>
<ellipse cx="720" cy="1392" rx="210" ry="22" fill="#000" opacity=".5"/>
<image href="file://{W}/mg.png" x="554" y="722" width="332" height="671"/>
<text x="720" y="465" text-anchor="middle" font-size="112" fill="#fff" style="filter:drop-shadow(0 8px 0 #0A0D1E)">แมกนีเซียมมี 10 ฟอร์ม</text>
<g transform="translate(720 606) rotate(-2)"><rect x="-500" y="-90" width="1000" height="192" rx="34" fill="#B98A12"/><rect x="-500" y="-100" width="1000" height="192" rx="34" fill="#FFC531"/><text y="46" text-anchor="middle" font-size="136" fill="#1B2142">เลือกตัวไหนดี?</text></g>
<g transform="translate(1010 784) rotate(-5)"><rect x="-140" y="-50" width="280" height="112" rx="56" fill="#000" opacity=".3"/><rect x="-140" y="-58" width="280" height="112" rx="56" fill="#2ECC71"/><text x="-28" y="22" text-anchor="middle" font-size="60" fill="#fff">ตัวนี้</text><circle cx="82" cy="-2" r="34" fill="#12763F"/><path d="M66 -2l12 13 22-25" fill="none" stroke="#fff" stroke-width="11" stroke-linecap="round" stroke-linejoin="round"/></g>
</svg>"""
p=W/'cover/cover.html'; p.write_text(html)
js=f"""const {{chromium}}=require('playwright');(async()=>{{const b=await chromium.launch();const g=await b.newPage({{viewport:{{width:1440,height:1440}},deviceScaleFactor:1.5}});await g.goto('file://{p}');await g.evaluate(()=>document.fonts.ready);await g.waitForTimeout(400);await g.screenshot({{path:'output/2412-cover-1x1.png'}});await b.close()}})()"""
subprocess.run(['node','-e',js],check=True)
from PIL import Image,ImageDraw
c=Image.open('output/2412-cover-1x1.png').convert('RGB')
post=Image.new('RGB',(1080,1920),(20,20,20));post.paste(c.resize((1080,1080)),(0,0))
g=ImageDraw.Draw(post);g.rectangle((0,240,1079,1679),outline=(0,255,255),width=3)
post.save('output/2412-cover-tiktok-preview.jpg',quality=90)
