"""จำลองลูกค้า 100 คนดูสคริปต์ TikTok ทีละประโยค

แต่ละคนมีความต้องการ ความอดทน ความทนศัพท์เทคนิค ความขี้สงสัย และความไวต่อราคาต่างกัน
แต่ละประโยคในสคริปต์ถูกให้คะแนนว่าพูดถึงเรื่องอะไร (topics), ฮุกแรงแค่ไหน, ศัพท์ยากแค่ไหน,
มีหลักฐาน/ตัวเลขไหม, ขายแข็งไหม — แล้วคำนวณว่าแต่ละคนจะดูต่อหรือเลื่อนทิ้งตรงไหน
และดูจบแล้วอยากซื้อไหม

หมายเหตุ: เป็นแบบจำลองเพื่อหาจุดอ่อนของสคริปต์ ไม่ใช่ยอดวิว/ยอดขายจริง
ค่าพื้นฐานปรับให้สอดคล้องกับที่เห็นในช่อง: ฮุกเปิดโปง/ฟันธง/ตัวเลขดึงคนได้ดี,
ฮุกเชิงกลไก/ศัพท์เทคนิคคนเลื่อนทิ้ง
"""
import json
import math
import random
import sys

TOPICS = ["skin", "sun", "eye", "aging", "fitness", "value", "compare", "science"]

# segment: (สัดส่วน, ชื่อ, ความต้องการ, ช่วงอายุ, เพศ, รู้จักแอสต้าแล้วไหม(prob), jargon_tol, skeptic, price_sens, patience, buy_power)
SEGMENTS = [
    (0.20, "สาวออฟฟิศดูแลผิว", {"skin": 1.0, "sun": .6, "aging": .5, "eye": .4, "value": .4}, (24, 38), "F", .5, .4, .4, .5, .45, .6),
    (0.10, "คนทำงานหน้าจอทั้งวัน", {"eye": 1.0, "skin": .4, "aging": .3, "value": .4}, (22, 40), "M/F", .3, .4, .4, .5, .4, .55),
    (0.12, "วัย 40+ อยากชะลอวัย", {"aging": 1.0, "skin": .6, "eye": .5, "science": .3}, (40, 58), "M/F", .5, .5, .6, .35, .55, .7),
    (0.10, "คนกินแอสต้าอยู่แล้ว หาตัวที่ดีกว่า", {"compare": 1.0, "science": .6, "value": .6, "skin": .4}, (25, 45), "M/F", 1.0, .8, .7, .5, .7, .7),
    (0.10, "สายฟิต/ตากแดดออกกำลัง", {"fitness": 1.0, "sun": .7, "skin": .3}, (20, 38), "M", .3, .5, .5, .5, .4, .5),
    (0.10, "นักล่าของคุ้ม", {"value": 1.0, "compare": .4, "skin": .3}, (20, 45), "M/F", .4, .3, .5, 1.0, .35, .35),
    (0.08, "สายวิทย์ ชอบอ่านส่วนผสม", {"science": 1.0, "compare": .6, "aging": .3}, (25, 50), "M/F", .7, 1.0, .9, .3, .75, .55),
    (0.08, "ขี้สงสัย กลัวของปลอม/โดนหลอก", {"compare": .6, "science": .5, "skin": .3}, (25, 55), "M/F", .5, .5, 1.0, .5, .45, .45),
    (0.12, "เลื่อนผ่าน ไม่ได้สนใจอาหารเสริม", {"skin": .2, "value": .2}, (16, 40), "M/F", .1, .2, .6, .7, .15, .25),
]


def make_people(n=100, seed=7):
    rnd = random.Random(seed)
    people = []
    counts = [round(s[0] * n) for s in SEGMENTS]
    counts[0] += n - sum(counts)
    pid = 1
    for seg, c in zip(SEGMENTS, counts):
        _, name, needs, (a0, a1), sex, p_know, jt, sk, ps, pat, bp = seg
        for _ in range(c):
            j = lambda v: min(1, max(0, v + rnd.uniform(-.15, .15)))
            people.append({
                "id": pid, "segment": name, "age": rnd.randint(a0, a1),
                "sex": rnd.choice(["F", "M"]) if sex == "M/F" else sex,
                "needs": {t: j(needs.get(t, 0)) if needs.get(t) else 0 for t in TOPICS},
                "knows_asta": rnd.random() < p_know,
                "jargon_tol": j(jt), "skeptic": j(sk), "price_sens": j(ps),
                "patience": j(pat), "buy_power": j(bp),
            })
            pid += 1
    return people


def sig(x):
    return 1 / (1 + math.exp(-x))


def watch(person, script, rnd):
    """คืนค่า (ดูถึงบรรทัดที่, interest สะสม, trust, เหตุผลที่หลุด)"""
    interest, trust, seen = 0.0, 0.0, 0
    for i, ln in enumerate(script):
        rel = sum(person["needs"][t] * w for t, w in ln.get("topics", {}).items())
        rel += ln.get("novelty", 0) * .35
        if person["knows_asta"]:
            rel += ln.get("new_to_expert", 0) * .5
        jar = ln.get("jargon", 0) * (1 - person["jargon_tol"])
        sales = ln.get("salesy", 0) * person["skeptic"]
        proof = ln.get("proof", 0) * (.3 + person["skeptic"])
        line_score = rel + proof * .5 - jar * 1.1 - sales * .8
        if i == 0:
            # 3 วิแรก: ฮุกตัดสินเกือบทั้งหมด
            x = 2.6 * ln.get("hook", 0) + 1.2 * rel - 1.6 * jar + 1.4 * person["patience"] - 1.7
        else:
            # หลังจากนั้น ยิ่งดูมานานยิ่งไม่อยากทิ้ง (sunk cost) แต่ประโยคน่าเบื่อทำให้หลุด
            x = 2.4 + 1.4 * line_score + .45 * interest + 1.2 * person["patience"] - .5 * ln.get("sec", 3) / 3
        if rnd.random() > sig(x):
            reason = "ฮุกไม่ดึง" if i == 0 else ("ศัพท์ยาก/งง" if jar > .35 else "ไม่เกี่ยวกับฉัน/เบื่อ")
            return seen, interest, trust, reason, i
        seen = i + 1
        interest += line_score
        trust += ln.get("trust", 0) + proof * .3 - sales * .3
    return seen, interest, trust, None, None


def decide(person, script, interest, trust, rnd):
    """ซื้อจริงต้องผ่าน 3 ด่าน: ตรงปัญหาหลักของฉันไหม / เชื่อไหม / จ่ายไหวและคุ้มไหม"""
    need_hit = max(sum(person["needs"][t] * w for t, w in l.get("topics", {}).items()) for l in script)
    need_hit = min(need_hit, 1.2)
    proof = min(1, sum(l.get("proof", 0) for l in script) / 1.5)
    trust_eff = min(1, trust / 1.5) - person["skeptic"] * (1 - proof) * .9
    has_price = any(l.get("price") for l in script)
    value_fit = (min(1, sum(l.get("value_pitch", 0) for l in script)) * person["price_sens"]
                 - person["price_sens"] * script_meta(script)["price_level"] * .8
                 - (0 if has_price else .4 * person["price_sens"]))
    cta = max(l.get("cta", 0) for l in script)
    x = (2.6 * need_hit + 1.4 * trust_eff + 1.0 * value_fit + .5 * cta
         + 1.6 * person["buy_power"] + .25 * interest / len(script) - 3.9)
    p_buy = sig(x)
    r = rnd.random()
    if r < p_buy:
        return "อยากซื้อ"
    if r < p_buy + (1 - p_buy) * sig(1.5 * need_hit + .3 * interest / len(script) - 1.2):
        return "สนใจ แต่ยังไม่ซื้อ"
    return "ดูจบแต่ไม่สนใจ"


def script_meta(script):
    for l in script:
        if "price_level" in l:
            return l
    return {"price_level": .6}


def run(script, people, seed):
    rnd = random.Random(seed)
    res = []
    for p in people:
        seen, interest, trust, reason, drop_at = watch(p, script, rnd)
        if reason:
            res.append({**p, "result": "เลื่อนทิ้ง", "drop_line": drop_at + 1, "reason": reason})
        else:
            res.append({**p, "result": decide(p, script, interest, trust, rnd), "drop_line": None, "reason": None})
    return res


def summarize(res, n_lines):
    from collections import Counter
    c = Counter(r["result"] for r in res)
    drops = Counter(r["drop_line"] for r in res if r["drop_line"])
    not_int = c["เลื่อนทิ้ง"] + c["ดูจบแต่ไม่สนใจ"]
    return {
        "ดูจบ": len(res) - c["เลื่อนทิ้ง"], "เลื่อนทิ้ง": c["เลื่อนทิ้ง"],
        "ดูจบแต่ไม่สนใจ": c["ดูจบแต่ไม่สนใจ"], "สนใจ แต่ยังไม่ซื้อ": c["สนใจ แต่ยังไม่ซื้อ"],
        "อยากซื้อ": c["อยากซื้อ"], "ไม่สนใจรวม": not_int,
        "หลุดที่บรรทัด": {k: drops[k] for k in sorted(drops)},
        "เหตุผลที่หลุด": dict(Counter(r["reason"] for r in res if r["reason"])),
    }


if __name__ == "__main__":
    script = json.load(open(sys.argv[1]))["lines"]
    people = make_people()
    res = run(script, people, seed=1)
    s = summarize(res, len(script))
    # ความนิ่งของผล: รันซ้ำ 30 ครั้ง (ลูกค้าชุดเดิม สุ่มการตัดสินใจใหม่)
    avg = {k: 0 for k in ["ดูจบ", "อยากซื้อ", "ไม่สนใจรวม"]}
    for sd in range(30):
        ss = summarize(run(script, people, seed=100 + sd), len(script))
        for k in avg:
            avg[k] += ss[k] / 30
    s["เฉลี่ย 30 รอบ"] = {k: round(v, 1) for k, v in avg.items()}
    seg = {}
    for r in res:
        d = seg.setdefault(r["segment"], {"คน": 0, "ดูจบ": 0, "อยากซื้อ": 0})
        d["คน"] += 1
        d["ดูจบ"] += r["result"] != "เลื่อนทิ้ง"
        d["อยากซื้อ"] += r["result"] == "อยากซื้อ"
    s["แยกกลุ่ม"] = seg
    print(json.dumps(s, ensure_ascii=False, indent=1))
    if len(sys.argv) > 2:
        json.dump(res, open(sys.argv[2], "w"), ensure_ascii=False, indent=1)
