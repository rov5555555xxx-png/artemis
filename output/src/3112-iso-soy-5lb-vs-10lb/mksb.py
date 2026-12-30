import subprocess,glob,os
from PIL import Image
S=[("1 · 2 ตัวนี้ต่างกันยังไง (0–3.9 วิ)","“ตัวนี้กับตัวนี้ต่างกันยังไง เอาจริงมันก็คือตัวเดียวกันนี่แหละ แค่คนละขนาด”",[(0,"เฟรมแรกเห็นกระปุก 5 ปอนด์ คู่กับถังใหญ่"),(2.6,"วงชื่อเดียวกันทั้งสองตัว แล้วขึ้น ="),(3.75,"เส้นวัดความสูง คนละขนาด")]),
("2 · 57 ครั้ง กับ 113 ครั้ง (3.9–12 วิ)","“ตัวกระปุก 5 ปอนด์ กินได้ 57 ครั้ง อีกตัว 10 ปอนด์ กินได้ถึง 113 ครั้ง ต่างกันครึ่งนึง”",[(6.75,"เลขวิ่งขึ้นถึง 57"),(9.4,"จัดวางแบบเดียวกัน เทียบง่าย เลขวิ่งถึง 113"),(11.85,"5 + 5 = 10 เห็นเลยว่าครึ่งนึง")]),
("3 · ยังไม่มั่นใจรส (12–15.7 วิ)","“ใครที่ยังไม่มั่นใจว่ารสชาติที่ตัวเองเลือกอร่อยไหม ให้เลือกขนาดเล็กๆ ไปก่อน”",[(12.6,"รูปรสชาติที่ส่งมา หมุนผ่านทีละรส"),(14.25,"หยุดแล้วมี ? เด้งขึ้น"),(15.45,"กระปุกจริง 1 / 3 / 5 ปอนด์ เรียงเล็กไปใหญ่")]),
("4 · มั่นใจแล้ว (15.7–19.2 วิ)","“แต่ใครมั่นใจแล้วว่ารสชาตินี้อร่อยแน่ๆ เป็นรสชาติที่ถูกปากตัวเอง”",[(17.3,"รสที่ใช่ขึ้นกรอบเขียว รสอื่นมืดลง"),(18.8,"ลูกค้าดีใจ หัวใจลอย")]),
("5 · กดถังใหญ่ไปเลย (19.2–24.8 วิ)","“แนะนำให้กดถังใหญ่ไปเลยครับ คุ้มสุด กินได้เยอะสุด ราคาดีสุด เป็นตัวที่หลายคนเลือก เพราะมันกินได้นานจริงตัวนี้”",[(20.1,"ถังใหญ่หล่นลงมากลางจอ"),(22.2,"ติ๊กทีละข้อตามที่พูด"),(24.75,"113 ครั้ง วันละครั้ง = เกือบ 4 เดือน")])]
T=[t for _,_,f in S for t,_ in f]
subprocess.run('H= bash st.sh sbr '+' '.join(map(str,T)),shell=True)
fs=sorted(glob.glob('sbr/p*/*'));assert len(fs)==len(T)
os.makedirs('sb',exist_ok=True)
for i,f in enumerate(fs):Image.open(f).convert('RGB').resize((640,640),Image.LANCZOS).save(f'sb/s{i:02d}.jpg',quality=90)
h='''<html><head><meta charset="utf-8"><style>@font-face{font-family:K;src:url(kanit-thai-800-normal.woff2)}@font-face{font-family:L;src:url(kanit-latin-800-normal.woff2)}
body{margin:0;background:#15171c;color:#fff;font-family:L,K,sans-serif;padding:24px;width:1340px}h1{font-size:38px;margin:0}h2{font-size:32px;color:#F6C343;margin:26px 0 2px}
.v{font-size:23px;color:#b9bcc4;margin-bottom:10px}.r{display:flex;gap:14px}.p{width:432px}.p img{width:432px;border-radius:10px;display:block}.t{color:#5EE0C8;font-size:21px;margin-top:4px}.n{font-size:24px;line-height:1.35}</style></head><body><h1>สตอรี่บอร์ด ISO SOY 5 ปอนด์ กับ 10 ปอนด์ · 24.8 วิ</h1>'''
k=0
for a,v,f in S:
    h+=f'<h2>{a}</h2><div class="v">{v}</div><div class="r">'
    for t,n in f:h+=f'<div class="p"><img src="sb/s{k:02d}.jpg"><div class="t">{t} วิ</div><div class="n">{n}</div></div>';k+=1
    h+='</div>'
open('sb.html','w').write(h+'</body></html>')
open('shot.js','w').write("const {chromium}=require('playwright');(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1388,height:900}});await p.goto('file://'+process.cwd()+'/sb.html');await p.evaluate(()=>document.fonts.ready);await p.screenshot({path:'../../output/3112-iso-soy-5lb-vs-10lb-storyboard.jpg',type:'jpeg',quality:88,fullPage:true});await b.close()})()")
subprocess.run('NODE_PATH=$(npm root -g) node shot.js',shell=True)
