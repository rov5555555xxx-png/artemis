import subprocess,glob,os
from PIL import Image
S=[("1 · เม็ดเดียว = 26 ช้อนชา (0–5.9 วิ)","“ตัวนี้เม็ดเดียวให้สารสำคัญเทียบเท่ากับน้ำมันมะกอก 26 ช้อน เป็นตัวน้ำมันมะกอกที่สกัดมาแล้วของ Dr.PONG”",[(0.0,"เปิดมาเห็นขวด + เม็ดทันที"),(3.5,"ช้อนเด้งขึ้นทีละคันจนครบ 26 คัน"),(4.6,"น้ำมันหยดจากลูกมะกอกลงเม็ด"),(5.8,"ขวดเลื่อนเข้ามาคู่กัน")]),
("2 · เข้มข้นกว่า ไม่ต้องเทหลายช้อน (5.9–10.5 วิ)","“ตัวนี้สกัดสารสำคัญมาแล้ว ความเข้มข้นก็จะสูงกว่า ได้ประโยชน์แบบไม่ต้องเทหลายช้อน”",[(7.1,"ส่องดูสาร HT: น้ำมันทั่วไป vs แบบสกัด"),(8.5,"ฝั่งสกัดแน่นเต็มวง + วงแดง"),(9.5,"เทใส่ช้อนไม่จบสักที"),(10.4,"เหลือเม็ดเดียวพอ")]),
("3 · เรื่อง LDL (10.5–16.5 วิ)","“ใครที่ต้องการเรื่อง LDL ไม่อยากให้ไขมันไม่ดีมันไป… หลอดเลือดหัวใจ ตัวนี้คือตรงจุดเลย ถ้าเป็นเรื่อง LDL”",[(11.7,"ใบผลตรวจไขมัน วงแดงที่ LDL"),(12.7,"ก้อนไขมันไม่ดีไหลมา"),(14.3,"ไปออกันหน้าหัวใจ"),(16.3,"เม็ดพุ่งเข้าเป้าตรงจุด")]),
("4 · วันละเม็ด (16.5–20.4 วิ)","“ทานวันนึงเม็ด พร้อมมื้ออาหาร เทียบเท่ากับการกินน้ำมันมะกอก 26 ช้อนเลย”",[(17.2,"วันละ 1 เม็ด"),(18.05,"ซูมออกเห็นจานข้าวเต็มๆ"),(19.0,"ตาชั่ง: ช้อนเพิ่มทีละคัน"),(20.2,"ครบ 26 ตาชั่งเท่ากันพอดี")]),
("5 · กินง่าย (20.4–24 วิ)","“แถมยังกินง่ายกว่าด้วย เป็นแคปซูลกลิ่นเลมอนที่กินง่ายมากครับ”",[(20.85,"กินเป็นช้อน หน้าเหยเก"),(21.5,"กินเป็นเม็ด ยิ้มเลย"),(22.5,"เม็ดกับเลมอนหมุนรอบๆ"),(23.7,"ปิดท้ายด้วยขวด")])]
T=[t for _,_,f in S for t,_ in f]
subprocess.run('H= bash st.sh sbr '+' '.join(map(str,T)),shell=True)
fs=sorted(glob.glob('sbr/p*/*'));assert len(fs)==len(T)
os.makedirs('sb',exist_ok=True)
for i,f in enumerate(fs):Image.open(f).convert('RGB').resize((640,640),Image.LANCZOS).save(f'sb/s{i:02d}.jpg',quality=90)
h='''<html><head><meta charset="utf-8"><style>@font-face{font-family:K;src:url(kanit-thai-800-normal.woff2)}@font-face{font-family:L;src:url(kanit-latin-800-normal.woff2)}
body{margin:0;background:#F6F9EC;color:#26331C;font-family:L,K,sans-serif;padding:24px;width:1340px}h1{font-size:38px;margin:0}h2{font-size:32px;color:#6E8F0E;margin:26px 0 2px}
.v{font-size:23px;color:#66705A;margin-bottom:10px}.r{display:flex;gap:14px}.p{width:322px}.p img{width:322px;border-radius:10px;display:block}.t{color:#8AA02C;font-size:21px;margin-top:4px}.n{font-size:24px;line-height:1.35}</style></head><body><h1>สตอรี่บอร์ด น้ำมันมะกอก Dr.PONG · ธีมขาวคลีน · 24 วิ</h1>'''
k=0
for a,v,f in S:
    h+=f'<h2>{a}</h2><div class="v">{v}</div><div class="r">'
    for t,n in f:h+=f'<div class="p"><img src="sb/s{k:02d}.jpg"><div class="t">{t} วิ</div><div class="n">{n}</div></div>';k+=1
    h+='</div>'
open('sb.html','w').write(h+'</body></html>')
open('shot.js','w').write("const {chromium}=require('playwright');(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1388,height:900}});await p.goto('file://'+process.cwd()+'/sb.html');await p.evaluate(()=>document.fonts.ready);await p.screenshot({path:'../../output/2812-drpong-olive-storyboard.jpg',type:'jpeg',quality:88,fullPage:true});await b.close()})()")
subprocess.run('NODE_PATH=$(npm root -g) node shot.js',shell=True)
