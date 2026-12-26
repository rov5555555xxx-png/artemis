import subprocess,glob,os
from PIL import Image
S=[("1 · ราคาเดิมไม่มีแล้ว (0–2.6 วิ)","“ใครจะกดตัวนี้ ราคาพันนิดๆ ไม่มีแล้วนะ”",[(0,"เฟรมแรกครบเลย: ชื่อ + ถัง + ราคา"),(1.9,"ซูมเข้าราคา 1,208"),(2.38,"กากบาทแดง ป้ายราคาหลุดร่วง")]),
("2 · หมดโปร ราคาดีดขึ้น (2.6–5.5 วิ)","“ตอนนี้หมดโปรโมชั่นแล้ว ราคาจะดีดขึ้นตามระเบียบ”",[(3.75,"ป้ายโปรโมชั่นพลิกเป็น หมดแล้ว!"),(4.45,"สปริงกดป้ายราคาไว้"),(5.4,"ปล่อยเด้งขึ้น ลูกศรวิ่งตาม")]),
("3 · ยังดีที่ต้นเดือน (5.5–8.3 วิ)","“แต่ก็ยังดีที่เป็นช่วงต้นเดือน ราคายังไม่สูงมาก”",[(6.05,"ปฏิทินต้นเดือน"),(7.05,"ซูมวันที่ 1–7 วงแดง"),(8.0,"เข็มราคาหยุดแถวกลาง ยังไม่ถึงแดง")]),
("4 · ยังถูกกว่าปกติ (8.3–12.5 วิ)","“ราคามันก็ไม่แตะ 2 พัน ยังสามารถซื้อในราคาถูกกว่าปกติได้อยู่”",[(10.0,"ป้าย 1,669 ชนไม่ถึงเส้น 2,000"),(11.3,"เทียบราคาปกติ 2,188"),(12.35,"ซูมลงมาที่ 1,669")]),
("5 · ให้ลองเช็กราคา (12.5–16.7 วิ)","“ใครที่คิดจะซื้อ ลองเช็กราคาดูว่ามันคุ้มไหม ราคาแต่ละช่วงไม่เท่ากันนะ”",[(14.2,"ซูมตะกร้าซ้ายล่าง วงแดง + ลูกศร"),(15.0,"ป้ายเครื่องหมายคำถาม คุ้มไหม ?"),(16.6,"กราฟราคา 3 ช่วง สูงไม่เท่ากัน")]),
("6 · สรุปให้ตัดสินใจง่าย (16.7–21.6 วิ)","“ได้ราคาถูกก็ดีไป แต่ถ้ามันเกิน 2,000 อย่าเพิ่งกดครับ รอช่วงแคมเปญอื่นนะ”",[(17.9,"ไฟเขียว = ราคาถูก กดได้"),(19.8,"ไฟแดง = เกิน 2,000 อย่าเพิ่งกด"),(21.4,"ปฏิทินพลิกไปแคมเปญหน้า")])]
T=[t for _,_,f in S for t,_ in f]
subprocess.run('H= bash st.sh sbr '+' '.join(map(str,T)),shell=True)
fs=sorted(glob.glob('sbr/p*/*'));assert len(fs)==len(T)
os.makedirs('sb',exist_ok=True)
for i,f in enumerate(fs):Image.open(f).convert('RGB').resize((640,640),Image.LANCZOS).save(f'sb/s{i:02d}.jpg',quality=90)
h='''<html><head><meta charset="utf-8"><style>@font-face{font-family:K;src:url(kanit-thai-800-normal.woff2)}@font-face{font-family:L;src:url(kanit-latin-800-normal.woff2)}
body{margin:0;background:#15171c;color:#fff;font-family:L,K,sans-serif;padding:24px;width:1340px}h1{font-size:38px;margin:0}h2{font-size:32px;color:#F6C343;margin:26px 0 2px}
.v{font-size:23px;color:#b9bcc4;margin-bottom:10px}.r{display:flex;gap:14px}.p{width:432px}.p img{width:432px;border-radius:10px;display:block}.t{color:#5EE0C8;font-size:21px;margin-top:4px}.n{font-size:24px;line-height:1.35}</style></head><body><h1>สตอรี่บอร์ด ISO SOY หมดโปร · 21.6 วิ</h1>'''
k=0
for a,v,f in S:
    h+=f'<h2>{a}</h2><div class="v">{v}</div><div class="r">'
    for t,n in f:h+=f'<div class="p"><img src="sb/s{k:02d}.jpg"><div class="t">{t} วิ</div><div class="n">{n}</div></div>';k+=1
    h+='</div>'
open('sb.html','w').write(h+'</body></html>')
open('shot.js','w').write("const {chromium}=require('playwright');(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1388,height:900}});await p.goto('file://'+process.cwd()+'/sb.html');await p.evaluate(()=>document.fonts.ready);await p.screenshot({path:'../../output/2712-iso-soy-promo-over-storyboard.jpg',type:'jpeg',quality:88,fullPage:true});await b.close()})()")
subprocess.run('NODE_PATH=$(npm root -g) node shot.js',shell=True)
