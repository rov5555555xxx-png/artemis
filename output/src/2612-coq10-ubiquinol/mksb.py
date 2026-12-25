import subprocess,glob,os
from PIL import Image
S=[("ขั้น 1 · รู้จักฟอร์ม (0–3.0 วิ)","“เป็นโคคิวเทนฟอร์มที่หลายคนต้องการ เพราะเป็นฟอร์มยูบิควินอล”",[(0,"เฟรมแรกพร้อมเลย: กล่อง + มือหลายคนเอื้อมหา"),(2.85,"ซูมเข้าฉลาก วงแดงคำว่า UBIQUINOL ให้รู้ว่าต้องมองหาคำนี้")]),
("ขั้น 2 · เข้าเซลล์ (3.0–6.4 วิ)","“ฟอร์มที่เข้าสู่เซลล์ได้ดีกว่า ดีต่อสมอง ดีต่อหัวใจมากกว่า”",[(4.25,"ยูบิควินอลผ่านประตูเซลล์ได้ ฟอร์มทั่วไปติดอยู่ข้างนอก"),(5.1,"ซูมที่สมอง"),(6.1,"กล้องเลื่อนลงมาที่หัวใจ เต้นตุบๆ")]),
("ขั้น 3 · อนุมูลอิสระ (6.4–10.6 วิ)","“ช่วยเรื่องอนุมูลอิสระ จัดการได้ดีกว่าฟอร์มธรรมดาทั่วไปด้วย”",[(7.75,"ซูมให้เห็นว่าอนุมูลอิสระคือตัวที่ขาดคู่ เลยไปแย่งจากเซลล์"),(8.95,"เทียบสองฝั่ง: ตัวแดงโดนจัดการกลายเป็นหน้ายิ้มเขียว"),(10.4,"ซูมฝั่งยูบิควินอล: จัดการได้ครบ")]),
("ขั้น 4 · เลือกตัวไหน (10.6–16.5 วิ)","“ใครที่อยากกินฟอร์มนี้ Dr.Aum จัดให้แล้ว เป็นยูบิควินอลล้วนเลย ไม่มียูบิควิโนนผสม”",[(11.3,"แว่นขยายส่องหาบนชั้นวาง"),(13.0,"เจอกล่อง Dr.Aum แล้วซูมเข้า"),(14.8,"ซูมดูในแคปซูล: ทองล้วนทุกเม็ด"),(16.3,"ยูบิควิโนนจะเข้ามา โดนดีดออก + ✕")]),
("ขั้น 5 · กินแล้วไปไหน (16.5–20.3 วิ)","“กินแป๊บเดียว เข้าสู่เซลล์ได้เลย เข้าไปฟื้นฟู เข้าไปให้พลังงาน”",[(17.05,"แคปซูลไหลลงคอ + นาฬิกาจับเวลา"),(18.4,"กล้องดำดิ่งจากตัวคนเข้าไปถึงในเซลล์"),(19.15,"รอยร้าวของเซลล์ค่อยๆ หาย"),(20.1,"ซูมโรงไฟฟ้าของเซลล์ ปล่อยพลังงาน")]),
("ขั้น 6 · ทำไมใช้ง่าย (20.3–23.9 วิ)","“ยิ่งตัวนี้เป็นฟอร์มแอคทีฟด้วย ร่างกายก็จะเรียกใช้งานได้ง่ายกว่าฟอร์มทั่วไป”",[(21.55,"ฟอร์มแอคทีฟ = กุญแจที่ตัดมาพร้อม ซูมตอนไขประตู"),(22.85,"ไขแล้วเปิดทันที ส่วนฟอร์มทั่วไปต้องไปแปลงก่อน")]),
("ปิดท้าย (23.9–27.1 วิ)","“ใครที่อยากดูราคา สามารถกดดูราคาได้ที่ซ้ายล่างนะ”",[(24.9,"ครบ 6 ขั้น + กล่อง + มือถือ"),(26.6,"ซูมมุมซ้ายล่าง วงแดง + ลูกศรชี้ตะกร้าเหลือง")])]
T=[t for _,_,f in S for t,_ in f]
subprocess.run('H= bash st.sh sbr '+' '.join(map(str,T)),shell=True)
fs=sorted(glob.glob('sbr/p*/*'));assert len(fs)==len(T),(len(fs),len(T))
os.makedirs('sb',exist_ok=True)
for i,f in enumerate(fs):Image.open(f).convert('RGB').resize((640,640),Image.LANCZOS).save(f'sb/s{i:02d}.jpg',quality=90)
h='''<html><head><meta charset="utf-8"><style>@font-face{font-family:K;src:url(kanit-thai-800-normal.woff2)}@font-face{font-family:L;src:url(kanit-latin-800-normal.woff2)}
body{margin:0;background:#15171c;color:#fff;font-family:L,K,sans-serif;padding:24px;width:1770px}h1{font-size:38px;margin:0 0 4px}h2{font-size:32px;color:#F6C343;margin:26px 0 2px}
.v{font-size:23px;color:#b9bcc4;margin-bottom:10px}.r{display:flex;gap:14px}.p{width:428px}.p img{width:428px;border-radius:10px;display:block}.t{color:#5EE0C8;font-size:21px;margin-top:4px}.n{font-size:23px;line-height:1.35}</style></head><body><h1>สตอรี่บอร์ด CoQ10 ยูบิควินอล Dr.Aum · 6 ขั้น · 27 วิ</h1><div class="v">ยังไม่ได้เรนเดอร์คลิปจริง</div>'''
k=0
for a,v,f in S:
    h+=f'<h2>{a}</h2><div class="v">{v}</div><div class="r">'
    for t,n in f:h+=f'<div class="p"><img src="sb/s{k:02d}.jpg"><div class="t">{t} วิ</div><div class="n">{n}</div></div>';k+=1
    h+='</div>'
open('sb.html','w').write(h+'</body></html>')
open('shot.js','w').write("const {chromium}=require('playwright');(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1818,height:900}});await p.goto('file://'+process.cwd()+'/sb.html');await p.evaluate(()=>document.fonts.ready);await p.screenshot({path:'../../output/2612-coq10-ubiquinol-storyboard.jpg',type:'jpeg',quality:88,fullPage:true});await b.close()})()")
subprocess.run('NODE_PATH=$(npm root -g) node shot.js',shell=True)
