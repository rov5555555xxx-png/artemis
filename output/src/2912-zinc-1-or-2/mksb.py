import subprocess,glob,os
from PIL import Image
S=[("1 · แปะคอมเมนต์เปิดคลิป (0–4.5 วิ)","“ซิงค์ iCAP ควรทานกี่เม็ดดี วันละเม็ดดีไหม แล้วทานวันละ 2 เม็ดจะเป็นอะไรไหม”",[(0,"คอมเมนต์จริงจากคลิปคุณ ขึ้นตั้งแต่เฟรมแรก"),(2.5,"ฝั่ง 1 เม็ดเด้งขึ้น"),(4.2,"ขีดแดงที่ 2 เม็ด + ฝั่งขวาเด้ง")]),
("2 · วันละเม็ดก็พอ (4.5–8.1 วิ)","“เอาจริงตัวนี้แค่วันละเม็ดก็พอครับ ร่างกายเราไม่ต้องการเยอะขนาดนั้น”",[(5.9,"รูปเม็ดจริงของคุณ + 1 เม็ด/วัน"),(6.9,"เม็ดหล่นลงหน้าปัดซิงค์"),(7.9,"เข็มชี้ที่ พอดี")]),
("3 · ถ้ากิน 2 เม็ด (8.1–11.6 วิ)","“ถ้าคุณทาน 2 เม็ด ซิงค์จะเยอะเกินความจำเป็น ยิ่งโดนขับออกเยอะ”",[(8.75,"หล่นทีละเม็ด"),(10.2,"เข็มดีดไปฝั่ง เกิน"),(11.3,"ส่วนเกินไหลลงชักโครก")]),
("4 · ภาพจริงจากเว็บ (11.6–15.8 วิ)","“หรือถ้าคุณชอบกินเนื้อวัว ชอบกินอาหารทะเล แบบกินเยอะๆ เป็นประจำ”",[(12.95,"ภาพจริง เนื้อวัวเต็มจอ"),(14.1,"ภาพจริง ซีฟู้ดเต็มจอ"),(15.6,"ภาพจริง 4 จานเรียงขึ้นมา")]),
("5 · อาหาร + 2 เม็ด = อาจเกิน (15.8–22.4 วิ)","“กินซิงค์วันละ 2 เม็ดก็อาจทำให้เกินได้ คนทั่วไปแค่วันละเม็ดก็พอ ไม่ขาดแล้วก็ไม่เกิน”",[(18.0,"อาหารบวก 2 เม็ด เข็มไปฝั่งเกิน"),(20.4,"คนทั่วไป คนละ 1 เม็ด"),(22.2,"เข็มแกว่งแล้วหยุดที่ พอดี")]),
("6 · คนขาด กับ คนไม่ค่อยขาด (22.4–28.7 วิ)","“คนที่ขาด ตัวนี้ก็จะช่วยเสริม หรือคนที่ไม่ขาดมาก กินเข้าไปก็ไม่เกิน 1 เม็ดคือตอบโจทย์สุด”",[(24.7,"คนที่ขาด เติมจนถึงโซนพอดี"),(26.9,"คนไม่ค่อยขาด เติมแล้วยังไม่เกิน"),(28.4,"สินค้าจริง 1 เม็ด")]),
("7 · อย. อนุญาต กินได้ทุกวัน (28.7–36.8 วิ)","“เป็นปริมาณที่ อย. อนุญาต คนทั่วไปทานได้ คำนวณมาแล้ว ไม่ขาดไม่เกิน ทานได้ทุกวันเลยครับ”",[(30.25,"หน้าเช็ก อย. จริง"),(33.2,"1 เม็ด = พอดี"),(36.6,"จันทร์ถึงอาทิตย์ ติ๊กครบ 7 วัน")])]
T=[t for _,_,f in S for t,_ in f]
subprocess.run('H= bash st.sh sbr '+' '.join(map(str,T)),shell=True)
fs=sorted(glob.glob('sbr/p*/*'));assert len(fs)==len(T)
os.makedirs('sb',exist_ok=True)
for i,f in enumerate(fs):Image.open(f).convert('RGB').resize((640,640),Image.LANCZOS).save(f'sb/s{i:02d}.jpg',quality=90)
h='''<html><head><meta charset="utf-8"><style>@font-face{font-family:K;src:url(kanit-thai-800-normal.woff2)}@font-face{font-family:L;src:url(kanit-latin-800-normal.woff2)}
body{margin:0;background:#15171c;color:#fff;font-family:L,K,sans-serif;padding:24px;width:1340px}h1{font-size:38px;margin:0}h2{font-size:32px;color:#F6C343;margin:26px 0 2px}
.v{font-size:23px;color:#b9bcc4;margin-bottom:10px}.r{display:flex;gap:14px}.p{width:432px}.p img{width:432px;border-radius:10px;display:block}.t{color:#5EE0C8;font-size:21px;margin-top:4px}.n{font-size:24px;line-height:1.35}</style></head><body><h1>สตอรี่บอร์ด ซิงค์ iCAP กินกี่เม็ดดี · 37 วิ</h1>'''
k=0
for a,v,f in S:
    h+=f'<h2>{a}</h2><div class="v">{v}</div><div class="r">'
    for t,n in f:h+=f'<div class="p"><img src="sb/s{k:02d}.jpg"><div class="t">{t} วิ</div><div class="n">{n}</div></div>';k+=1
    h+='</div>'
open('sb.html','w').write(h+'</body></html>')
open('shot.js','w').write("const {chromium}=require('playwright');(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1388,height:900}});await p.goto('file://'+process.cwd()+'/sb.html');await p.evaluate(()=>document.fonts.ready);await p.screenshot({path:'../../output/2912-zinc-1-or-2-storyboard.jpg',type:'jpeg',quality:88,fullPage:true});await b.close()})()")
subprocess.run('NODE_PATH=$(npm root -g) node shot.js',shell=True)
