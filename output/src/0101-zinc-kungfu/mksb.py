import subprocess,glob,os
from PIL import Image
S=[("1 · เปิด แปลงร่าง (0–3.8 วิ)","“โปรโมชั่นสำหรับคนชอบเล่นน้ำ ชอบปล่อยน้ำ เล่นน้ำเป็นประจำจนออกแต่ลม”",[(0.3,"หนุ่มธรรมดาสาดน้ำ เห็นสินค้าตั้งแต่เฟรมแรก"),(1.7,"แปลงร่างเป็นจอมยุทธ ปล่อยฝ่ามือน้ำ"),(3.55,"ปล่อยอีกที ออกแต่ลม เหลือหยดเดียว")]),
("2 · ทำไมต้องซิงค์ (3.8–8.4 วิ)","“ปล่อยเยอะจนผลิตไม่ทัน ซิงค์คือจำเป็นเลยครับ เพราะร่างกายใช้เป็นวัตถุดิบในการสร้างมันขึ้นมา”",[(4.85,"โอ่งพลังน้ำแห้ง"),(5.9,"กระปุกโผล่ จอมยุทธคำนับ"),(8.1,"ซิงค์ลงหม้อปรุง กลายเป็นน้ำเติมโอ่ง")]),
("3 · เล่นวันละกี่รอบ (8.4–14 วิ)","“วันละครั้งไม่เป็นไร แต่ถ้าวันละสองสามครั้ง สาดเอาสาดเอา จนมือเปียกมือแฉะ แล้วกลัวผลิตไม่ทัน”",[(9.6,"ท่ากระเรียน ชิลๆ"),(11.05,"แยกร่าง 3 คน 3 ท่า"),(11.95,"สาดรัวๆ ด้วยขัน"),(12.8,"เปียกทั้งตัว"),(13.85,"น้ำในโอ่งใกล้หมด หมดแรง")]),
("4 · ตัวนี้ตอบโจทย์ (14–18.5 วิ)","“ตัวนี้ตอบโจทย์มาก สำหรับผู้ชายชอบเล่นน้ำ ใครเล่นน้ำบ่อย ชอบปล่อยน้ำ”",[(14.95,"สินค้าใหญ่กลางจอ คำนับ 2 ข้าง"),(16.3,"แล้วเฮพร้อมกัน"),(17.6,"ท่าย่อต่ำ น้ำหมุนรอบตัว"),(18.3,"ฉีกขา น้ำหมุนเต็มเกลียว")]),
("5 · ต้องใช้น้ำเยอะ (18.5–23.4 วิ)","“มีเหตุผลที่ต้องใช้น้ำเยอะ วันนึงสาดน้ำ 2–3 รอบ เอาตัวนี้ไปกินเลยครับ วันละเม็ด”",[(19.6,"ยกลูกบอลน้ำยักษ์เหนือหัว"),(21.7,"เช้า เย็น ดึก คนละท่า"),(23.2,"ถือเม็ดจริงคู่กระปุก")]),
("6 · เติมแล้วลุยต่อ (23.4–31.8 วิ)","“เป็นแร่ธาตุที่ร่างกายใช้เป็นวัตถุดิบ ในกิจกรรมที่ผู้ชายชอบเล่นกัน เติมซิงค์แค่วันละเม็ดหลังอาหารก็พอ ร่างกายก็จะได้เอาไปใช้ต่อ”",[(25.9,"นั่งสมาธิ ซิงค์ลอยรอบตัว โอ่งเต็ม"),(27.4,"เพื่อนๆ สาดน้ำกัน"),(28.45,"เม็ดจริงใหญ่ๆ"),(29.5,"กินหลังอาหาร"),(31.6,"ท่าไม้ตาย มังกรน้ำ จบ")])]
T=[t for _,_,f in S for t,_ in f]
subprocess.run('bash mk.sh sbr '+' '.join(map(str,T)),shell=True)
fs=sorted(glob.glob('sbr/p*/*'));assert len(fs)==len(T)
os.makedirs('sb',exist_ok=True)
for i,f in enumerate(fs):Image.open(f).convert('RGB').resize((640,640),Image.LANCZOS).save(f'sb/s{i:02d}.jpg',quality=90)
h='''<html><head><meta charset="utf-8"><style>@font-face{font-family:K;src:url(kanit-thai-800-normal.woff2)}@font-face{font-family:L;src:url(kanit-latin-800-normal.woff2)}
body{margin:0;background:#15171c;color:#fff;font-family:L,K,sans-serif;padding:24px;width:1340px}h1{font-size:38px;margin:0}h2{font-size:32px;color:#F6C343;margin:26px 0 2px}
.v{font-size:23px;color:#b9bcc4;margin-bottom:10px}.r{display:flex;gap:14px;flex-wrap:wrap}.p{width:432px}.p img{width:432px;border-radius:10px;display:block}.t{color:#5EE0C8;font-size:21px;margin-top:4px}.n{font-size:24px;line-height:1.35}</style></head><body><h1>สตอรี่บอร์ด ซิงค์ × วิทยายุทธปล่อยน้ำ · 31.8 วิ</h1>'''
k=0
for a,v,f in S:
    h+=f'<h2>{a}</h2><div class="v">{v}</div><div class="r">'
    for t,n in f:h+=f'<div class="p"><img src="sb/s{k:02d}.jpg"><div class="t">{t} วิ</div><div class="n">{n}</div></div>';k+=1
    h+='</div>'
open('sb.html','w').write(h+'</body></html>')
open('shot.js','w').write("const {chromium}=require('playwright');(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1388,height:900}});await p.goto('file://'+process.cwd()+'/sb.html');await p.evaluate(()=>document.fonts.ready);await p.screenshot({path:'../../output/0101-zinc-kungfu-storyboard.jpg',type:'jpeg',quality:86,fullPage:true});await b.close()})()")
subprocess.run('NODE_PATH=$(npm root -g) node shot.js',shell=True)
