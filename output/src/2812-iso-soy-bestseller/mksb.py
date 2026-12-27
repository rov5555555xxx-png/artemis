import subprocess,glob,os
from PIL import Image
S=[("1 · ขายดีที่สุดของฟิตเวย์ (0–5 วิ)","“นี่คือโปรตีนชนิดที่ขายดีที่สุดของฟิตเวย์ ในปี 2026 มันคือซอยโปรตีน 30 กรัม”",[(0,"วิดีโอจริงของคุณ + มงกุฎ เฟรมแรกบอกครบ"),(3.2,"ปฏิทินพลิกเป็นปี 2026"),(4.95,"แว่นขยายส่อง 30G บนฉลาก")]),
("2 · ครั้งละ 10 กว่าบาท (5–8.3 วิ)","“ในราคาเฉลี่ยครั้งละ 10 กว่าบาท ฟังไม่ผิดครับ โปรตีน 30 กรัม”",[(6.55,"ผงจริง 1 ครั้ง = เหรียญ 10 กว่าบาท"),(7.05,"วิดีโอจริง เปิดฝาถัง"),(8.2,"เห็นผงแล้ว 30 g เด้งขึ้น")]),
("3 · กินครั้งละ 2 ช้อน (8.3–15.2 วิ)","“ต้องกินครั้งละ 2 ช้อน ก็ตกครั้งละ 10 กว่าบาท ราคาไม่แพง โปรตีนสูง ลูกค้าเลยชอบ”",[(11.7,"วิดีโอตักผงจริง 2 ช้อนรวมเป็นราคา"),(14.2,"แท่งราคาเตี้ย แท่งโปรตีนสูง"),(15.0,"ลูกค้ากระโดดดีใจ หัวใจลอย")]),
("4 · เลือกตัวที่คุ้มที่สุด (15.2–26 วิ)","“เลยขายดีที่สุดในปี 2026… ใครจะเปลี่ยนมากินฟิตเวย์ หาตัวที่คุ้มที่สุด ต้องตัวนี้เลย”",[(18.0,"ขยับออกมาจากชั้นของแบรนด์"),(22.7,"แว่นไล่หาทั้งชั้น มาหยุดที่ตัวนี้"),(25.8,"วิดีโอถังจริง + ติ๊กทีละข้อ")]),
("5 · 226 ช้อน = 113 ครั้ง (26–33.8 วิ)","“กินได้ถึง 226 ช้อน หรือ 113 ครั้ง ใครหาโปรตีนราคาถูก และไม่ตกฉลาก”",[(29.0,"วิดีโอผงจริงในถัง เลขวิ่งถึง 226"),(30.5,"เปลี่ยนเป็น 113 ครั้ง"),(33.5,"ส่องฉลาก + ป้าย Lab Tested จากหน้าร้านจริง")]),
("6 · คิดราคาให้ดู (33.8–40.5 วิ)","“หารเฉลี่ยแล้วตกครั้งละ 10 กว่าบาท ราคาแต่ละช่วงไม่เท่ากัน บางช่วงคูปองเยอะ ต้นเดือน”",[(36.6,"1,669 ÷ 113 ครั้ง"),(38.2,"ป้ายราคาวิ่งขึ้นลงตามกราฟ"),(40.35,"คูปองโปรยลงปฏิทินต้นเดือน")]),
("7 · ลองกดดูราคา (40.5–47.1 วิ)","“จาก 2,000 กว่าเหลือ 1,600 กว่า แต่ละคนไม่เท่ากัน ถ้าไม่เกิน 2,000 สั่งได้เลย”",[(42.2,"ป้ายราคาจริง 2 ช่วง"),(43.7,"2 คน ราคาไม่เท่ากัน"),(46.8,"ไม่ถึงเส้น 2,000 = สั่งเลย")])]
T=[t for _,_,f in S for t,_ in f]
subprocess.run('H= bash st.sh sbr '+' '.join(map(str,T)),shell=True)
fs=sorted(glob.glob('sbr/p*/*'));assert len(fs)==len(T)
os.makedirs('sb',exist_ok=True)
for i,f in enumerate(fs):Image.open(f).convert('RGB').resize((640,640),Image.LANCZOS).save(f'sb/s{i:02d}.jpg',quality=90)
h='''<html><head><meta charset="utf-8"><style>@font-face{font-family:K;src:url(kanit-thai-800-normal.woff2)}@font-face{font-family:L;src:url(kanit-latin-800-normal.woff2)}
body{margin:0;background:#15171c;color:#fff;font-family:L,K,sans-serif;padding:24px;width:1340px}h1{font-size:38px;margin:0}h2{font-size:32px;color:#F6C343;margin:26px 0 2px}
.v{font-size:23px;color:#b9bcc4;margin-bottom:10px}.r{display:flex;gap:14px}.p{width:432px}.p img{width:432px;border-radius:10px;display:block}.t{color:#5EE0C8;font-size:21px;margin-top:4px}.n{font-size:24px;line-height:1.35}</style></head><body><h1>สตอรี่บอร์ด ISO SOY ขายดีที่สุด 2026 · 47 วิ</h1>'''
k=0
for a,v,f in S:
    h+=f'<h2>{a}</h2><div class="v">{v}</div><div class="r">'
    for t,n in f:h+=f'<div class="p"><img src="sb/s{k:02d}.jpg"><div class="t">{t} วิ</div><div class="n">{n}</div></div>';k+=1
    h+='</div>'
open('sb.html','w').write(h+'</body></html>')
open('shot.js','w').write("const {chromium}=require('playwright');(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1388,height:900}});await p.goto('file://'+process.cwd()+'/sb.html');await p.evaluate(()=>document.fonts.ready);await p.screenshot({path:'../../output/2812-iso-soy-bestseller-storyboard.jpg',type:'jpeg',quality:88,fullPage:true});await b.close()})()")
subprocess.run('NODE_PATH=$(npm root -g) node shot.js',shell=True)
