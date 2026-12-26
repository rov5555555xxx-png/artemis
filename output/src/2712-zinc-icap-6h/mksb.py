import subprocess,glob,os
from PIL import Image
S=[("1 · ซิงค์ปกติอยู่ได้ไม่นาน (0–7.4 วิ)","“ถ้าคุณกินซิงค์ปกติ จะดูดซึมได้แค่ 2 ชั่วโมง หลังจากนั้นก็ค่อยๆ ลดลง… ผ่านไป 8 ชั่วโมงในเลือดก็แทบไม่เหลือ”",[(0,"เฟรมแรกครบ: ชื่อ + แคปซูล + นาฬิกา"),(2.8,"ซูมนาฬิกา เข็มหยุดที่ 2 ชม."),(4.9,"แบตซิงค์ในเลือดค่อยๆ ลด"),(7.3,"ซูมขีดสุดท้าย แดงกะพริบ")]),
("2 · ทำไมถึงหมดเร็ว (7.4–11.5 วิ)","“นั่นเพราะซิงค์ปกติปลดปล่อยเร็วมาก ดูดซึมเร็ว และออกจากกระแสเลือดเร็วเกินไป”",[(7.85,"แคปซูลสั่น"),(9.0,"แตกออก ซิงค์พุ่งออกมาหมดทีเดียว"),(9.95,"ซิงค์กรูเข้าเส้นเลือด"),(10.75,"แล้วไหลออกไปจนหมด")]),
("3 · จึงเป็นที่มาของ iCAP (11.5–18.3 วิ)","“จึงเป็นที่มาของตัวนี้ ซิงค์ iCAP เทคโนโลยีใหม่ เอาซิงค์ไปเคลือบหลายชั้น ไม่ให้ปลดปล่อยออกมารวดเดียว”",[(12.4,"เปิดตัวขวด"),(14.3,"ซูมเม็ดจริง เห็นเม็ดเล็กๆ ข้างใน"),(16.1,"เคลือบทีละชั้นจนครบ"),(18.1,"ซิงค์ออกมาทีละนิด")]),
("4 · จาก 2 เป็น 6 ชั่วโมง (18.3–25.3 วิ)","“แต่ก่อนสูงได้แค่ 2 ชั่วโมง ตอนนี้เพิ่มเป็น 6 ชั่วโมง… ช่วยให้ซิงค์อยู่ในกระแสเลือดได้นานกว่าเดิม”",[(19.9,"กราฟฟ้า ขึ้นแล้วลง"),(21.8,"กราฟทอง สูงยาวถึง 6 ชม."),(23.3,"เทียบเส้นเลือด 2 เส้น"),(25.1,"ซูมเส้น iCAP ซิงค์ยังเต็ม")]),
("5 · ปิดท้าย (25.3–32.3 วิ)","“ใครสนใจซิงค์ iCAP นวัตกรรมใหม่ เป็นของคนไทย โรงงานไทย มี อย. ครบถ้วน… กดในตะกร้าซ้ายล่างได้เลย”",[(26.3,"ขวดเด่นๆ แล้วซูมเข้า"),(28.75,"ธงไทย + ภาพโรงงาน"),(30.0,"เลข อย. ตัวใหญ่"),(32.0,"วงแดง + ลูกศรชี้ตะกร้า")])]
T=[t for _,_,f in S for t,_ in f]
subprocess.run('H= bash st.sh sbr '+' '.join(map(str,T)),shell=True)
fs=sorted(glob.glob('sbr/p*/*'));assert len(fs)==len(T)
os.makedirs('sb',exist_ok=True)
for i,f in enumerate(fs):Image.open(f).convert('RGB').resize((640,640),Image.LANCZOS).save(f'sb/s{i:02d}.jpg',quality=90)
h='''<html><head><meta charset="utf-8"><style>@font-face{font-family:K;src:url(kanit-thai-800-normal.woff2)}@font-face{font-family:L;src:url(kanit-latin-800-normal.woff2)}
body{margin:0;background:#15171c;color:#fff;font-family:L,K,sans-serif;padding:24px;width:1340px}h1{font-size:38px;margin:0}h2{font-size:32px;color:#F6C343;margin:26px 0 2px}
.v{font-size:23px;color:#b9bcc4;margin-bottom:10px}.r{display:flex;gap:14px}.p{width:322px}.p img{width:322px;border-radius:10px;display:block}.t{color:#5EE0C8;font-size:21px;margin-top:4px}.n{font-size:24px;line-height:1.35}</style></head><body><h1>สตอรี่บอร์ด ซิงค์ iCAP 2 ชม. → 6 ชม. · 32.3 วิ</h1>'''
k=0
for a,v,f in S:
    h+=f'<h2>{a}</h2><div class="v">{v}</div><div class="r">'
    for t,n in f:h+=f'<div class="p"><img src="sb/s{k:02d}.jpg"><div class="t">{t} วิ</div><div class="n">{n}</div></div>';k+=1
    h+='</div>'
open('sb.html','w').write(h+'</body></html>')
open('shot.js','w').write("const {chromium}=require('playwright');(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1388,height:900}});await p.goto('file://'+process.cwd()+'/sb.html');await p.evaluate(()=>document.fonts.ready);await p.screenshot({path:'../../output/2712-zinc-icap-6h-storyboard.jpg',type:'jpeg',quality:88,fullPage:true});await b.close()})()")
subprocess.run('NODE_PATH=$(npm root -g) node shot.js',shell=True)
