---
name: tiktok-clip-check
description: Check the user's TikTok Shop clips (ปักตะกร้า) against their TikTok/อย. rules checklist before posting. Transcribes the Thai voiceover with free local Whisper (faster-whisper, no paid service or credits), looks at frames, on-screen text, cover and caption, then grades every sentence and visual แดง/เหลือง/เขียว with safer replacement wording. Use when the user sends a clip, script, caption or Drive file name and asks to check it ("ตรวจคลิป", "ตรวจตามเช็กลิสต์ TikTok", "คลิปนี้โดนไหม", "เช็กก่อนโพสต์", "ปักตะกร้าได้ไหม").
---

# TikTok clip check (ตรวจคลิปปักตะกร้า)

The user is Thai, sells supplements (INZENT zinc/magnesium/D3K2, BAAM whey…) on TikTok Shop, and writes casually on a phone.
Reply in Thai, short and casual. The source rules are their Claude Doc checklist
https://claude.ai/artifact/TxjedybH2Nm3fEbiC4PWZL (read it with the Claude Docs tools if it may have changed;
a copy is in `references/rules.md`). **Never use a paid or credit-spending transcription service** (no ElevenLabs transcribe, no cloud STT).

## 1. Setup (free, local, ~1 min, skip if `/tmp/whisper-small/model.bin` exists)

`bash <skill_dir>/scripts/setup.sh` — installs faster-whisper and a Whisper-small CTranslate2 model from npm mirror packages
(Hugging Face is blocked here). Fallback if that fails: `pip install sherpa-onnx` + a Thai Whisper ONNX model from GitHub releases
(k2-fsa/sherpa-onnx `asr-models`). Never fall back to a paid API.

## 2. Get the clip

- Upload/path: use it.
- Google Drive by name: `search_files` (`title contains '…'` or `mimeType contains 'video/'`, newest first), then
  `curl -sSL -o in.mp4 "https://drive.google.com/uc?export=download&id=<ID>&confirm=t"` in its own folder.
  If the result is HTML (not shared by link), ask the user to set the file to "ทุกคนที่มีลิงก์" or upload it — don't pull a large video through `download_file_content`.
- Text only (script/caption) is fine too: skip transcription.
- Always ask for (or check) the caption, cover text, the product in the basket and its current price if not given.

## 3. Transcribe + look

`bash <skill_dir>/scripts/prep.sh in.mp4 outdir` → `outdir/transcript.txt` (segments + word times), `outdir/sheet_*.jpg`
(contact sheets, 1 frame/2 s, timestamped), `outdir/cover.jpg` (frame 0), `outdir/flags.txt` (automatic keyword hits).
- Read every contact sheet with the Read tool: on-screen text, stickers, price tags, what the presenter wears/holds, whether a face shows.
- Re-transcribe unclear spans: `python3 -I scripts/transcribe.py /tmp/whisper-small outdir/a16.raw "" START END`.
  Whisper-small mishears Thai brand words (iCAP → "ไอ้แข็บ/ไอแคป", สิว → "อสุจิ", Probio-H → "ไบโอเฮส"). Do not grade a sentence red on a word you are not sure was said — mark it "ฟังไม่ชัด" and ask.
- `flags.txt` is only a helper (keyword match). Judge meaning yourself: claims can be red without a listed word ("กินแล้วไม่ค่อยป่วย").

## 4. Grade

Go sentence by sentence (voice), then each on-screen text / sticker, the cover, caption, and the whole-clip format.
Read the UPDATE block at the top of `references/rules.md` first (law is stricter than TikTok; grade by the stricter). Use it for the colour of each kind of claim and `references/replacements.md` for safer wording.
Write replacements that keep the selling point but drop the disease/body-effect claim, and that the user can say naturally.

Output (in chat; publish as a Claude Doc only if the user asks or the clip has many lines):
1. One-line verdict: e.g. "โดนแน่ — แดง 5 จุด เหลือง 3" and the 1–3 fixes that matter most.
2. Table: `เวลา | ประโยค/ข้อความ (ที่ได้ยิน/เห็น) | สี | เหตุผลสั้น | ใช้แทนได้`. Use 🔴🟡🟢 in the สี column.
3. Visual / format table (เสื้อกาวน์, หน้ากาก, สินค้าในมือ, ภาพนิ่ง, ราคา, ปก).
4. Words Whisper heard unclearly — ask the user to confirm.
5. Remind: เปิด "เนื้อหาเชิงพาณิชย์", check caption/cover/Bio.

## Channel-specific risks (check every clip)

- **เสื้อกาวน์ / ดูเหมือนแพทย์ เภสัช** → 🔴: อย. 2569 ข้อ 4(6) bans endorsement by medical staff or anyone appearing to be one. Fix: normal clothes.
- **Mandatory supplement warnings missing** → 🔴 (อย. บัญชี 4): check voice or ≥5 s on-screen text for all three warnings.
- **Any benefit claim** (even label text) → ask whether the brand has an ฆอ. advertising licence; without it 🔴 under อย.
- **หน้ากากปลาปิดหน้า (presenter masked)** → 🟡: TikTok Shop's "do" examples all show the creator's face; a fully covered face + pre-recorded voice
  matches the low-quality/non-interactive pattern. Fix: show the face at least in part of the clip, or hands using the real product throughout.
- **ไม่ถือสินค้าจริง / ใช้แต่กราฟิก** → 🟡: "วางสินค้าเฉยๆ ไม่สาธิต" and graphics-only clips are listed as low quality. Fix: hold, open, take the real jar/box shown in the basket.
- **Motion-graphic clips made with the thai-product-clip skill**: drawn charts (release curve "6 ชม."), body silhouettes with red rings, "ไขมันเฉพาะจุด"
  → treat drawn body effects like claims (🔴 if they show a body/disease effect). Product facts on the label (Bisglycinate, pellet, 30/60 เม็ด, price) are 🟢.
- **Zinc (INZENT iCAP)**: 🔴 sex/สมรรถภาพ/ฮอร์โมนเพศ/อสุจิ, กล้ามเนื้อเพิ่ม, หายสิว/ลดสิว, อารมณ์ดีขึ้น/ลดเครียด as an effect, ภูมิคุ้มกัน/ไม่ป่วยง่าย,
  ผมไม่ร่วง. Already found in 2 earlier zinc clips (visual check only).
- **BAAM ISO SOY whey**: price/promo on screen or in voice must equal the live basket price at posting time (red if not); no fake "ราคาเต็ม";
  "โปรตีนสูง X g" only per the label; 🔴 "เพิ่มกล้าม/ลดไขมัน/ผอม" from the product alone; weight-control products are restricted; "ไม่อ้วน" 🔴.
- Prices known for INZENT zinc iCAP (24/11/26): 30 = ฿159, 60 = ฿179 — still ask the user to confirm the live price.

## Notes

- Nothing guarantees a clip won't be flagged; green = has policy text to cite in an appeal.
- Keep transcripts and results in the scratchpad; nothing needs committing unless the user asks.
