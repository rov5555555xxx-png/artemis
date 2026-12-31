import subprocess,glob,os
from PIL import Image
S=[("1 · 75 มก. คืออะไร (0–6.3 วิ)","“ยังมีใครสงสัยอยู่ไหมครับว่าซิงค์ 75 มิลลิกรัมคืออะไร หน้าปกเขียนว่า 15 แต่ด้านหลังกลับให้มาถึง 75 มิลลิกรัม”",[(0,"รูปจริงของคุณ คำถามอยู่ตั้งแต่เฟรมแรก"),(4.15,"รูปหน้าร้านจริงที่เขียน 15 mg วงแดงให้"),(6.0,"เทียบกับฉลากจริงที่ส่งมา วงแดงที่ 75 มก.")]),
("2 · เกิน 40 ไหม? (6.3–11.3 วิ)","“ซึ่งเราไม่ควรทานเกิน 40 มิลลิกรัมไม่ใช่หรอ คุณลองดูข้างหลังครับ ตัวนี้ให้ซิงค์ 75 มิลลิกรัม”",[(8.6,"แถบทะลุเส้น 40 กลายเป็นแดง เกินไหม?"),(9.4,"รูปฉลากจริงเต็มใบ"),(10.9,"ซูมเข้าบรรทัด 75 มก.")]),
("3 · 80% หายไปไหน (11.3–17.2 วิ)","“ให้ซิงค์จริง 20% แล้วอีก 80% ที่เหลือมันหายไปไหนล่ะ มันก็คือโปรตีนที่จับกับซิงค์ เรียกว่าไกลซีนครับ”",[(12.4,"วงคำว่า ให้ซิงก์ 20% บนฉลากจริง"),(14.4,"ช่อง 80% ว่าง มีแต่ ?"),(17.0,"โมเลกุลแบบย่อ ไกลซีน 2 ข้างจับซิงค์ตรงกลาง")]),
("4 · ซิงค์คือสังกะสี (17.2–22.4 วิ)","“80% มันคือโปรตีนทั้งหมด เพราะซิงค์มันคือสังกะสี ถ้ากินเดี่ยวๆ มันก็เหมือนเรากินสังกะสีนั่นแหละ”",[(18.6,"ช่องว่างเติมเต็มเป็นโปรตีน"),(19.9,"หลังคาบ้านสังกะสีของจริง"),(21.9,"แผ่นสังกะสีลอนวางบนจาน")]),
("5 · ต้องมีคนพาเข้า (22.4–26.6 วิ)","“ร่างกายเราดูดซึมไม่ค่อยดี มันก็เลยต้องจับกับโปรตีน เพื่อให้โปรตีนพามันเข้าไป”",[(23.45,"ก้อนเปล่าๆ ชนผนังแล้วเด้งออก"),(24.95,"โมเลกุลแบบเดียวกัน โปรตีนเข้ามาจับ"),(26.5,"ประตูเปิด เข้าไปได้")]),
("6 · สรุป (26.6–34.5 วิ)","“นั่นคือเหตุผลว่าทำไมเขาถึงให้ซิงค์มา 75 มิลลิกรัม เพราะ 80% ไม่ใช่ซิงค์ แต่คือโปรตีนที่จะพาซิงค์อีก 20% เข้าสู่ร่างกายครับ”",[(28.6,"รูปเม็ดจริงในฝา + หลอดเดิม"),(31.0,"75 แต่ซิงค์จริงมี 15 ตรงกับหน้าปก"),(33.9,"โปรตีนพาซิงค์เข้าร่างกาย จบ")])]
T=[t for _,_,f in S for t,_ in f]
subprocess.run('H= bash st.sh sbr '+' '.join(map(str,T)),shell=True)
fs=sorted(glob.glob('sbr/p*/*'));assert len(fs)==len(T)
os.makedirs('sb',exist_ok=True)
for i,f in enumerate(fs):Image.open(f).convert('RGB').resize((640,640),Image.LANCZOS).save(f'sb/s{i:02d}.jpg',quality=90)
h='''<html><head><meta charset="utf-8"><style>@font-face{font-family:K;src:url(kanit-thai-800-normal.woff2)}@font-face{font-family:L;src:url(kanit-latin-800-normal.woff2)}
body{margin:0;background:#15171c;color:#fff;font-family:L,K,sans-serif;padding:24px;width:1340px}h1{font-size:38px;margin:0}h2{font-size:32px;color:#F6C343;margin:26px 0 2px}
.v{font-size:23px;color:#b9bcc4;margin-bottom:10px}.r{display:flex;gap:14px}.p{width:432px}.p img{width:432px;border-radius:10px;display:block}.t{color:#5EE0C8;font-size:21px;margin-top:4px}.n{font-size:24px;line-height:1.35}</style></head><body><h1>สตอรี่บอร์ด ซิงค์ 75 มก. คืออะไร · 34.5 วิ · รอบ 2</h1>'''
k=0
for a,v,f in S:
    h+=f'<h2>{a}</h2><div class="v">{v}</div><div class="r">'
    for t,n in f:h+=f'<div class="p"><img src="sb/s{k:02d}.jpg"><div class="t">{t} วิ</div><div class="n">{n}</div></div>';k+=1
    h+='</div>'
open('sb.html','w').write(h+'</body></html>')
open('shot.js','w').write("const {chromium}=require('playwright');(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1388,height:900}});await p.goto('file://'+process.cwd()+'/sb.html');await p.evaluate(()=>document.fonts.ready);await p.screenshot({path:'../../output/3112-zinc-75mg-storyboard-v2.jpg',type:'jpeg',quality:88,fullPage:true});await b.close()})()")
subprocess.run('NODE_PATH=$(npm root -g) node shot.js',shell=True)
