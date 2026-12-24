# 2412 magnesium cover alternatives A/B; run from repo root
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
yellow=lambda y,txt,fs=128: f'<g transform="translate(720 {y}) rotate(-2)"><rect x="-500" y="-90" width="1000" height="192" rx="34" fill="#B98A12"/><rect x="-500" y="-100" width="1000" height="192" rx="34" fill="#FFC531"/><text y="46" text-anchor="middle" font-size="{fs}" fill="#1B2142">{txt}</text></g>'
white=lambda y,txt: f'<text x="720" y="{y}" text-anchor="middle" font-size="112" fill="#fff" style="filter:drop-shadow(0 8px 0 #0A0D1E)">{txt}</text>'
# A: same dark navy, headline asks the viewer's pain; jars kept
page('2412-cover-alt-A-1x1',('#2E3557','#1A1E30','#101116'),white(465,'ไม่รู้จะเลือกตัวไหน?')+yellow(606,'แมกนีเซียม 10 ฟอร์ม',104),'ตัวนี้',True)
# B: clean, no jars, just product + one line (fewer elements)
page('2412-cover-alt-B-1x1',('#2E3557','#1A1E30','#101116'),white(465,'แมกนีเซียมตัวไหนดี?')+yellow(606,'บิสไกลซิเนต'),'ตัวนี้',False)
for n in ('2412-cover-alt-A-1x1','2412-cover-alt-B-1x1'):
    (W/f'cover/{n}.html').unlink()
ims=[Image.open(f'output/{n}.png').convert('RGB').resize((600,600)) for n in ('2412-cover-alt-A-1x1','2412-cover-alt-B-1x1')]
o=Image.new('RGB',(1200,600));o.paste(ims[0],(0,0));o.paste(ims[1],(600,0));o.save('/tmp/claude-0/-home-user-artemis/08ef35b5-bf27-5f83-b8ae-fe27ab0c1626/scratchpad/alt.jpg',quality=92)
