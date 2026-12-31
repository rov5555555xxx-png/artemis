import subprocess,glob,os
from PIL import Image
S=[("1 · คูปองมาแล้ว (0–5.5 วิ)","“คูปอง 30 นาทีมาแล้วนะ สำหรับแอสตาของ INGU ในราคานี้คุณจะได้วิตามินอีที่เป็นตัวคุณภาพ”",[(0,"หน้าร้านจริงของคุณ เห็นตั้งแต่เฟรมแรก"),(1.55,"แถบเวลาเด้งออกมาใหญ่ วงที่เวลานับถอยหลัง"),(4.4,"ซูมเข้าไป วงที่คำว่า ให้วิตามินอี")]),
("2 · วิตามินอีแบบตัวหลักพัน (5.5–11.8 วิ)","“ที่อยู่ในตัวราคาแพงๆ คล้ายๆ กับตัวที่ใส่ในราคาหลักพันเลย เป็นวิตามินอี 2 ฟอร์มที่ดีมาก พร้อมด้วยแอสตาแซนธิน”",[(8.4,"กระปุกไม่มียี่ห้อ เทียบกับ INGU หยดวิตามินอีแบบเดียวกัน"),(9.95,"2 หยด 2 ฟอร์ม ชื่อตามฉลาก"),(11.6,"เม็ดจริงจากในแผง ตามมาสมทบ")]),
("3 · เกิดในทะเลทราย (11.8–16.4 วิ)","“ที่เกิดและเติบโตในทะเลทรายที่ขึ้นชื่อว่าแห้งแล้งที่สุด อย่างทะเลทรายอาตากามาของประเทศชิลี”",[(12.75,"รูปทะเลทรายจริง สาหร่ายค่อยๆ โตขึ้น"),(14.2,"โตเต็มที่ กลางที่แห้งแล้ง"),(15.98,"แผนที่จริง ซูมเข้าไปปักหมุดที่อาตากามา")]),
("4 · ยิ่งโหด ยิ่งดี (16.4–20.5 วิ)","“อุณหภูมิยิ่งโหดร้าย แอสตายิ่งมีคุณภาพ ยิ่งผลิตสารที่ให้ประโยชน์เยอะขึ้น”",[(17.2,"แดดแรง ปรอทพุ่ง สาหร่ายยังเขียว"),(18.5,"ร้อนจัด สาหร่ายเปลี่ยนเป็นสีแดง"),(20.3,"สารสีแดงเพิ่มจนเต็มเซลล์")]),
("5 · ราคาไม่เท่ากัน (20.5–26 วิ)","“ใครที่อยากลองแอสตาของ INGU ในราคาที่ไม่ใช่ราคาเต็ม ลองกดตรงนี้กันเลยครับ ราคาแต่ละคนจะไม่เท่ากันนะ”",[(23.1,"หน้าร้านจริงอีกรอบ แถบราคาเด้งออกมา วงที่ 366"),(24.2,"ลูกศรชี้ตะกร้าเหลือง"),(25.8,"3 เครื่อง 3 ราคา")]),
("6 · ต้องลองกดดู (26–29.2 วิ)","“เป็นคูปอง 30 นาทีของทางแบรนด์ ต้องลองกดดูครับ”",[(27.2,"คูปองกลับมา เวลาเดินไปแล้ว"),(28.9,"ปุ่มกดเลย จบ")])]
T=[t for _,_,f in S for t,_ in f]
subprocess.run('H= bash st.sh sbr '+' '.join(map(str,T)),shell=True)
fs=sorted(glob.glob('sbr/p*/*'));assert len(fs)==len(T)
os.makedirs('sb',exist_ok=True)
for i,f in enumerate(fs):Image.open(f).convert('RGB').resize((640,640),Image.LANCZOS).save(f'sb/s{i:02d}.jpg',quality=90)
h='''<html><head><meta charset="utf-8"><style>@font-face{font-family:K;src:url(kanit-thai-800-normal.woff2)}@font-face{font-family:L;src:url(kanit-latin-800-normal.woff2)}
body{margin:0;background:#15171c;color:#fff;font-family:L,K,sans-serif;padding:24px;width:1340px}h1{font-size:38px;margin:0}h2{font-size:32px;color:#F6C343;margin:26px 0 2px}
.v{font-size:23px;color:#b9bcc4;margin-bottom:10px}.r{display:flex;gap:14px}.p{width:432px}.p img{width:432px;border-radius:10px;display:block}.t{color:#5EE0C8;font-size:21px;margin-top:4px}.n{font-size:24px;line-height:1.35}</style></head><body><h1>สตอรี่บอร์ด INGU AstaDaily คูปอง 30 นาที · 29.2 วิ · รอบ 2</h1>'''
k=0
for a,v,f in S:
    h+=f'<h2>{a}</h2><div class="v">{v}</div><div class="r">'
    for t,n in f:h+=f'<div class="p"><img src="sb/s{k:02d}.jpg"><div class="t">{t} วิ</div><div class="n">{n}</div></div>';k+=1
    h+='</div>'
open('sb.html','w').write(h+'</body></html>')
open('shot.js','w').write("const {chromium}=require('playwright');(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1388,height:900}});await p.goto('file://'+process.cwd()+'/sb.html');await p.evaluate(()=>document.fonts.ready);await p.screenshot({path:'../../output/0101-ingu-astadaily-storyboard-v2.jpg',type:'jpeg',quality:88,fullPage:true});await b.close()})()")
subprocess.run('NODE_PATH=$(npm root -g) node shot.js',shell=True)
