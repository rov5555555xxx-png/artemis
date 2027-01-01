import subprocess,glob,os
from PIL import Image
S=[("1 · เปิดเรื่อง (0–5.3 วิ)","“เป็นโคคิวเท็นฟอร์มที่หายากมากในไทย สังเกตฟอร์มนี้จะเป็นสีเหลืองอ่อน ไม่ใช่สีเหลืองเข้มนะ”",[(0,"เฟรมแรก: ผงของจริงจากคลิป + กล่อง"),(3.9,"ซูมเข้าผง เห็นสีเหลืองอ่อนชัดๆ"),(5.25,"เทียบสี: เหลืองอ่อน ✓ เหลืองเข้ม ✕")]),
("2–3 · ชื่อฟอร์ม (5.3–8.8 วิ)","“อันนี้คือฟอร์มยูบิควินอล หลายคนอาจจะเคยเห็นว่ามันมี 2 ฟอร์ม”",[(6.7,"ซูมฉลาก วงแดงคำว่า UBIQUINOL"),(7.35,"โคคิวเท็น 1 ลูก..."),(8.55,"แยกออกเป็น 2 ฟอร์ม")]),
("4 · ดูดซึม (8.8–11.3 วิ)","“ตัวนี้เป็นฟอร์มที่ดีกว่า ทั้งด้านการดูดซึม”",[(9.75,"สองคนกินเท่ากัน"),(10.35,"ฟอร์มทั่วไปหลุดออก ยูบิควินอลอยู่ครบ"),(11.1,"ซูมฝั่งที่ต้องมอง")]),
("5–6 · เอาไปใช้ + ราคา (11.3–15.4 วิ)","“ทั้งด้านที่ร่างกายต้องเอาไปใช้ ดีกว่าหมด ติดปัญหาที่ว่าแพงกว่านิดหน่อย”",[(12.8,"ปลั๊กตรงรู ไฟติดเลย อีกอันต้องแปลงก่อน"),(13.65,"สวมมงกุฎ = ดีกว่าหมด"),(15.25,"แพงกว่าแค่เหรียญเดียว")]),
("7 · ไม่เกี่ยงราคา (15.4–18.4 วิ)","“ถ้าใครไม่เกี่ยงเรื่องราคา ก็สามารถเอาฟอร์มนี้ไปกินได้”",[(15.95,"ถือป้ายราคาอยู่"),(16.3,"โยนป้ายราคาทิ้ง"),(17.55,"กินแคปซูลแทน")]),
("8 · Dr.Aum (18.4–20.5 วิ)","“เช่นของ Dr.Aum ที่ใช้ฟอร์มนี้ในการผลิต”",[(18.95,"กล่องจริง"),(19.4,"ซูมโลโก้ Dr.Aum"),(20.4,"กล้องเลื่อนขึ้นไปที่ชื่อฟอร์ม")]),
("9 · พลังงาน (20.5–22.8 วิ)","“เป็นตัวที่ช่วยบูสต์เอเนอร์จี้ให้เซลล์ได้ดีมาก”",[(21.3,"ยูบิควินอลวิ่งเข้าเซลล์"),(21.65,"เซลล์ชาร์จแบตขึ้นเรื่อยๆ"),(22.55,"แบตเต็ม")]),
("10 · ระดับในเซลล์ (22.8–26.8 วิ)","“ยิ่งใช้ฟอร์มนี้ ยิ่งทำให้โคคิวเท็นเพิ่มระดับในเซลล์ได้ดีกว่าฟอร์มทั่วไป”",[(23.7,"เริ่มเติมพร้อมกัน"),(25.3,"ฝั่งยูบิควินอลเพิ่มเร็วกว่า"),(26.6,"เต็มกว่าเห็นๆ")]),
("11 · ตอบโจทย์ (26.8–30.9 วิ)","“ใครที่กำลังต้องการโคคิวเท็นที่ใช้ฟอร์มยูบิควินอล ของ Dr.Aum ตอบโจทย์เลยครับ”",[(28.6,"คนกำลังหายูบิควินอล"),(29.95,"กล่องหล่นลงมาตอบ"),(30.75,"ติ๊กถูก")]),
("12–13 · ปิดการขาย (30.9–35.2 วิ)","“หนึ่งกล่องจะได้มา 30 เม็ดนะ ใครที่สนใจสามารถกดสั่งที่ตะกร้าซ้ายล่างได้เลยครับ”",[(32.1,"ภาพแผงยาจริงจากคลิป"),(33.3,"มือถือ + กล่อง"),(34.9,"ซูมตะกร้าเหลืองซ้ายล่าง")])]
T=[t for _,_,f in S for t,_ in f]
subprocess.run('H= bash st.sh sbr '+' '.join(map(str,T)),shell=True)
fs=sorted(glob.glob('sbr/p*/*'));assert len(fs)==len(T),(len(fs),len(T))
os.makedirs('sb',exist_ok=True)
[print(l) for l in glob.glob('sbr/l*') if 'rror' in open(l).read()]
for i,f in enumerate(fs):Image.open(f).convert('RGB').resize((640,640),Image.LANCZOS).save(f'sb/s{i:02d}.jpg',quality=90)
h='''<html><head><meta charset="utf-8"><style>@font-face{font-family:K;src:url(kanit-thai-800-normal.woff2)}@font-face{font-family:L;src:url(kanit-latin-800-normal.woff2)}
body{margin:0;background:#15171c;color:#fff;font-family:L,K,sans-serif;padding:24px;width:1338px}h1{font-size:38px;margin:0 0 4px}h2{font-size:32px;color:#F6C343;margin:26px 0 2px}
.v{font-size:23px;color:#b9bcc4;margin-bottom:10px}.r{display:flex;gap:14px}.p{width:428px}.p img{width:428px;border-radius:10px;display:block}.t{color:#5EE0C8;font-size:21px;margin-top:4px}.n{font-size:23px;line-height:1.35}</style></head><body><h1>สตอรี่บอร์ด โคคิวเท็นฟอร์มหายาก · Dr.Aum · 35 วิ</h1><div class="v">ยังไม่ได้เรนเดอร์คลิปจริง</div>'''
k=0
for a,v,f in S:
    h+=f'<h2>{a}</h2><div class="v">{v}</div><div class="r">'
    for t,n in f:h+=f'<div class="p"><img src="sb/s{k:02d}.jpg"><div class="t">{t} วิ</div><div class="n">{n}</div></div>';k+=1
    h+='</div>'
open('sb.html','w').write(h+'</body></html>')
open('shot.js','w').write("const {chromium}=require('playwright');(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1386,height:900}});await p.goto('file://'+process.cwd()+'/sb.html');await p.evaluate(()=>document.fonts.ready);await p.screenshot({path:'../../output/0101-coq10-rare-form-storyboard.jpg',type:'jpeg',quality:88,fullPage:true});await b.close()})()")
subprocess.run('NODE_PATH=$(npm root -g) node shot.js',shell=True)
