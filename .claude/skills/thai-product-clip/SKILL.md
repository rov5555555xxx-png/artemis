---
name: thai-product-clip
description: Make Thai product explainer / ad clips (supplements: zinc, magnesium, probiotics...) from the user's voiceover video (upload, Google Drive file name, or link) in the user's approved styles — default is the bright cartoon style with big bouncy Thai captions, 4:3 landscape, original ukulele music and cartoon SFX; also makes cover images. Use when the user sends a voiceover/clip or a Drive file name and asks for a clip ("ทำคลิป", "ทำอันนี้ให้หน่อย", "ทำแบบที่ชอบ", "สไตล์สดใส", "ขอหน้าปก").
---

# Thai product clip

The user (Thai, casual, writes on a phone) sells supplements on TikTok. They send a voiceover video (often a CapCut export with a presenter in a green fish mask) and want a motion-graphics clip that matches the narration. They place our clip on the top half of their 9:16 edit. Reply in Thai, casual and short. Don't ask about things already decided below; just build and deliver.

## Defaults the user already chose (don't ask again)

- **Never use the INGU / IN*U AstaDaily clip (`output/src/0101-ingu-astadaily`, v1–v11) as a model (user, 01/01/27: "อย่าเอาไอ่ตัวงานแอสต้าอิงกุเป็นต้นแบบ").** It needed far too many rounds. For every new clip, whatever the product, work the way the earlier approved clips were made (`1912e-zinc-icap`, `2112-zinc-promo`, `2712-zinc-icap-6h`, `2912-zinc-1-or-2`, `3112-zinc-75mg`, …): do not copy its layout, scenes, code, helpers or opening. Its notes are at the end of this file and apply only to edits of that same clip.
- **Background tone is fixed (user, 16/12/26):** even when asked for a "different style", keep the dark charcoal studio background with gold accents and white/gold/red caption text like the dark-gold clips ("อย่างน้อยต้องคุมโทนพื้นหลังให้เหมือนเดิม"). Vary the characters, explanations, camera (single zooms, multi-point camera tours) and magnifier-lens reveals instead. User feedback 16/12/26 on that kit: centre the opening product; lens must look at whoever the voice names first; make counts big and countable (rows of icons above heads); "build muscle" = show a muscle picture, not bricks; the flexed arm must read as 💪 (upper arm + bicep, raised forearm, fist — `arm()` in 1612-v2/lib.js); for normal/low hormone keep the original gauge (red low / gold normal / hatched over-normal) and just add zooms. Example kit: `output/src/1612-v2` (lib.js: person(), lens() magnifier, multi-key camera, grapheme captions).
- **Style = "bright" (the one they said they love):** pastel backgrounds (peach / sky / mint / sun / lilac / pink), flat cartoon kids with navy outlines (`kid()` helper), sticker pills (`.stk`), stars/confetti, pop/bounce/drop/jelly animations, gentle camera zoom-in/out per scene. Never "grand"/dark unless asked.
- **Format = 1:1 square (user, 16/12/26: "หลังจากนี้ทุกคลิปจะเป็นอัตราส่วน1:1")** — every clip from now on, any style. Render 2160×2160, 30 fps. New bright clips: `templates/bright_1x1_template.html`. Porting a 4:3 page (dark_motion etc.): page 1440×1440, `#stage{height:1334px;transform:translateX(-57.6px) scale(1.08);transform-origin:0 0}`, `.scene{top:225px;bottom:auto;height:1080px;overflow:visible}`, `.sbg{inset:-280px -60px}`, render `VW=1440 VH=1440 DPR=1.5` (example `output/src/1612-1x1`). Deliver `-1x1.mp4` / `-1x1-music-sfx-only.mp4`; covers 1:1 too. (Old 4:3 notes below still apply to layout ideas.)
- **Safe zone:** keep every text, product and important visual inside 130 px margins (box 130–1310 × 130–950). Camera zooms ≤ ~1.06 so things don't leave it.
- **Captions:** few words, BIG, playful kinetic text (`.kt` with `data-fx` bounce | drop | jelly | shake), split into Thai grapheme clusters with `Intl.Segmenter`. 1 short phrase per beat, synced to the spoken word. No full subtitles. Stickers for lists/claims.
- **Every beat gets a picture that acts out the line** (glass filling 4%→70%, balance scale tipping, battery %, race where the product overtakes, magnifier, graph with a smiling rider, molecule, crowd of people, checklist cards, crown...). If a beat looks static for >1 s, add motion (counter, arrows, sparkles, dancing kid, extra caption) — the user complains about "ค้าง".
- **Comparisons with other products:** never show another brand. Use an unbranded white jar (`jarSvg(label,cap)`) for "old/ordinary" products.
- **When told not to use their images:** draw everything; use an icon (glossy element ball `heroSvg('Mg','MAGNESIUM')` / `heroSvg('Zn','ZINC')`) instead of a bottle.
- **When they allow footage images:** cut products from frames with `scripts/cut.py` (rembg) — then remove stray blobs (keep largest alpha component) and check on green; crop photos/charts from frames as `.photo` panels. Never use the masked presenter.
- **Product box on dark backgrounds** must be a full rectangle (check corners!) — build the mask from a low threshold + convex hull, add a thin white rim.
- **Audio:** original music `scripts/music_bright.py` (ukulele strum, bass, claps, whistle/glock hook — vary key/BPM/hook per clip if they ask for something new), SFX from the cartoon palette in `scripts/sfx_bright.py` (pop, boing, slide whistle, squeak, bike bell, party horn, tada, drum roll, sad trombone, plinks…). Don't reuse the exact same sound within a few seconds. Mix: music ≈ 13–14 dB under voice, SFX quieter. You can't listen — say so and give the measured RMS.
- **Deliver:** `output/<name>-4x3.mp4` (voice+music+SFX) and `output/<name>-4x3-music-sfx-only.mp4`, send both with SendUserFile, plus a short Thai table of scenes. Make a cover (`templates/cover_4x3_template.html`, big readable title + product/icon, PNG 2880×2160) when asked or when frame 0 is empty. Copy sources to `output/src/<name>/`, commit and push to the session branch.
- **Openings:** the title/topic must be readable on frame 0 (no slow build-up — viewers swipe away). Start with everything already on screen and animate it (slam/pulse), not fade in from nothing.
- **Facts:** numbers/claims only from the voiceover or their images; list words Whisper got unclear and ask them to check (don't put uncertain claims on screen).

## Getting the voiceover

- **Upload:** use the path given.
- **Google Drive by name:** find it with the Google Drive `search_files` tool (`title contains '9/11/26'`), then download directly (works for link-shared files, no size limit):
  `curl -sSL -o in.mp4 "https://drive.google.com/uc?export=download&id=<FILE_ID>"` (put downloads in their own folder). Don't use `download_file_content` for big videos.
- **TikTok/IG links:** need network access to those hosts; IG often needs login — ask for the file instead.

## Workflow

1. **Setup** (skip if `/tmp/whisper-small/model.bin` exists): `bash .claude/skills/thai-product-clip/scripts/setup.sh` (or `~/.claude/skills/thai-product-clip/...` when installed at user level).
2. **Inspect & transcribe:** ffprobe; 0.5-fps contact sheet; `ffmpeg -i in.mp4 -vn -ac 1 -ar 44100 audio.wav` and `-ar 16000 -f f32le a16.raw`; `python3 -I scripts/transcribe.py /tmp/whisper-small a16.raw ""` (use an EMPTY prompt first — a vocab prompt can make Whisper loop; re-run unclear spans with `start end`, optionally with a short phrase prompt). Print word times grouped every ~0.45 s to place beats.
3. **Plan scenes** from the transcript (one picture per beat, text only on emphasis words).
4. **Build** from `templates/bright_4x3_template.html` (engine: scenes with `data-s/data-e/data-bg/data-tr/data-cam`, items `.a` with `data-at/data-an/data-out/data-float/data-bob/data-spin`, kinetic `.kt`, helpers `kid()`, `jarSvg()`, `heroSvg()`, rings, confetti, stripe/iris/zoom/slideup transitions; scene-specific JS goes in `window.render`). Replace the template's scenes and its product images (`p17.png`, `ph.png`, photos) with the new clip's. Keep `window.render(t)`.
5. **Check:** render stills with `#safe` at many times (`VW=1440 VH=1080 NODE_PATH=$(npm root -g) node scripts/render.js "/abs/page.html#safe" stills outdir t1 t2 …`), tile them, look, fix overlaps / edge crowding / empty frames / script errors (check `pageerror` with a tiny playwright snippet if stills fail).
6. **Render** in the foreground (≈2–3 min for 50 s): `VW=1440 VH=1080 DPR=2 NODE_PATH=$(npm root -g) node scripts/render.js /abs/page.html video video.mp4 <dur>`. Background renders can be killed by container restarts.
7. **Audio:** `python3 -I scripts/music_bright.py music.wav <dur>`; copy `scripts/sfx_bright.py`, rewrite its `cues` list for the new timings, run `python3 -I sfx.py audio.wav music.wav mix_full.wav mix_novoice.wav`.
8. **Mux** each mix: `ffmpeg -i video.mp4 -i mix.wav -map 0:v -map 1:a -c:v copy -c:a aac -b:a 192k -shortest -movflags +faststart out.mp4`; contact-sheet the final, then deliver.

Grand / cinematic style — the user tried it and did NOT like it (slow ~25-30 min renders, result judged poor). Stick to the bright style; only use this if they explicitly ask again, and warn about render time first: `templates/grand_cinematic_4x3_template.html` (dark void, aurora, perspective grid floor, glowing orbs, holographic HUD tags, metallic kinetic text `cine`/`slam`, flash/glitch/zoomblur transitions, shockwaves, light streaks) with `scripts/music_epic.py out.wav <dur> <hit times>` and `scripts/sfx_epic.py`. It renders slowly (blur/glow): render in 3 parallel parts with `scripts/render_part.js page.html partN.mp4 f0 f1` (each as its own background process) and concat; never one background render (30-min limit). AI stills: ElevenLabs `creative_generate_image` (gpt-image-2.6-sunburst, ~190 credits) works on the free plan but is often 'busy' (only one attempt per turn); AI video needs a paid plan. Download results from elevenlabsusercontent.com.

Other templates: `templates/dark_premium_4x3_template.html` (dark/gold comparison style, only if asked), `templates/square_template.html` (original 1:1 keyword style).

## Attention boosters the user adds in their own edit (do these by default)

From their re-edit of the 11/12 zinc clip — they layered these on top of our clip, so build them in next time:
- **Red hand-drawn annotations on the key number/word**, popping in on the spoken word: thick red (#E8231F) circle or rounded box around it + a short red arrow pointing down at it (slight wobble/draw-on, ~0.25 s), or a red dashed box around a sticker. Used on: the opening title, the peak point of a graph ("2 ชม."), the "แค่ 2 ชม." sticker, the old bar in a before/after chart. 1 annotation per beat, never more than 2 on screen.
- **Real-photo proof inserts for trust claims** (Thai-owned, Thai factory, อย.): use their footage frames/screenshots as a photo panel (rounded, white border) over a blurred, enlarged copy of the same photo filling the background, with a big caption label ("ของคนไทย", "โรงงานไทย", "มี อย.") at the bottom. For the อย. screenshot keep the product registration visible but blur unrelated personal data. Prefer these over drawn icon cards when footage has them.
- **Opening title**: big red text with navy stroke on a yellow comic burst ("ถ้าคุณ... กินซิงค์ปกติ"), pulsing, readable on frame 0.

## Known products (don't ask again)

- **INZENT Zinc Bisglycinate iCAP (Pellet Technology), black/brown jar, silver cap, "6 hrs"** — the user's zinc. Whisper hears "iCAP" as "ไอ้แข็บ/ไอแคป". Clean cutout: `assets/products/inzent_zinc_icap.png` (add white rim drop-shadow on light backgrounds). Use it whenever the voiceover says "ตัวนี้"/the product name, unless told to draw everything.

- **INZENT Magnesium Bisglycinate (iFLOW), brown jar, blue hex label, 800 mg/tablet, 30 tablets** — cutout `assets/products/inzent_magnesium.png`. The user wants the product shown at the start and again on the "ผลิตที่ไทย โรงงานไทย" line.


- **Dr.Aum Ubiquinol CoQ10 (cream box, red label, 30 capsules, 36.14 mg = CoQ10 30 mg):** clean box `assets/products/draum_ubiquinol_coq10_box.png`. Whisper hears ubiquinol as 'อยู่วิคุยน้อง', cell as 'เซียว', yellow as 'เรือง'. Clips: `2612-coq10-ubiquinol` (v9) and `0101-coq10-rare-form` (01/01/27, storyboard approved first time: real pale-yellow powder cut from footage in a lab dish, two bodies, plug and lamp, coin stacks, cell charging a battery, cells filling with Q10; 60 fps). v2: the user disliked the powder CUT-OUT ('จะเป็นผงก็ไม่เชิง'): never cut powder from its background, show the whole photo in a white-bordered card (`pa.jpg`), with the subject CENTRED and filling the frame (v3: it sat in the lower half and he found it hard to see). Real ordinary CoQ10 (orange-yellow) photo = `pb.jpg`, needs its small on-screen credit (see CREDITS.md). For real-world comparisons look for a real licensed photo first, don't tint.

- **INZENT Vitamin D3+K2 (orange/yellow label, brown jar, 30 capsules)** — cutout `assets/products/inzent_d3k2.png`; 1 capsule = 15 mcg = 600 IU (from the user's footage).

- Zinc iCAP boxes (black/silver box, 30 and 60 capsules; 60 launched 15/11/26): `assets/products/inzent_zinc_icap_box30.png`, `..._box60.png`. The boxes look identical apart from the small count — always pair them with a '30 เม็ด/60 เม็ด' pill.

- **Probio-H (CEO Factory) probiotic for H.pylori, green/white bottle** — photo `assets/products/ceo_probio_h_photo.jpg` (from footage; no clean cutout). Whisper hears it as 'ไบโอเฮส/โปรเบลติ'. User wanted it in the dark/gold zinc style too (16/11/26); source `output/src/1611-probio`. Footage has a burned-in title around y 640–720 of the 1080×1918 frame — crop photo panels above it.


## Current default for INZENT zinc iCAP clips (17–24/11/26) — use this first

- Style: dark-gold motion graphics (black/charcoal studio background, gold accents) where EVERY line of narration gets its own literal visual (no generic stock filler): e.g. "ไขมันเฉพาะจุด" → body with red rings on belly/sides/chest; "ล็อกได้ 6 ชม." → padlock on a blood vessel + gold chart; "ขับทิ้ง" → zinc dots flushed down a toilet; "ดูดซึมดีกว่า" → two body silhouettes, zinc dots fall in, old formula leaks out, iCAP stays.
- Kit + example: `templates/dark_motion/` (README explains each lib). Build by concatenation with build.py.
- Comparisons: show both sides first, then dim the loser and draw a red ring on the iCAP side (`focus()`). User: "เราจะรู้ได้ไงว่าควรมองจุดไหน" when this was missing.
- When comparing against another INZENT zinc, compare with the blue Zinc Vitamins Biotin jar (`assets/products/inzent_zinc_vitamins_biotin.png`) and show its jar next to its line/side.
- The release chart the user chose: blue = ordinary bisglycinate peaks ~2–3 h then declines gradually; gold = iCAP rises, flat plateau to 6 h, then a clear (not steep) decline; x axis 0–8 h; "6 ชม." marker. Keep charts centred and large, not squeezed to one side.
- iCAP capsule visual: half clear packed FULL of white pellets, half cream with "Zn". Ordinary capsule = plain white. Silver Zn coin icon, not gold, for "ซิงค์คุณภาพ".
- Price scenes: big flat (not tilted) labels, different colours per size (30 = grey/blue, 60 = gold), "+20 บาท" badge; 30 = ฿159, 60 = ฿179 (24/11/26). Don't add per-capsule maths unless asked.
- Icons must be recognisable: hair = long dark hair; include every word said (e.g. ผิว ผม เล็บ สิว). Re-listen to unclear words (Whisper heard "สิว" as "อสุจิ"; ask if unsure).
- Workflow: send a storyboard sheet (stills + Thai notes) and wait for "ทำเลย" before rendering, unless the user says to skip it. Do NOT render on an ambiguous "แก้ใหม่".
- Deliver `-4x3.mp4` + `-music-sfx-only.mp4`; offer a music-only version (no SFX) if asked.
- Covers: everything centred with margins, black background, no extra pills unless asked; respect the TikTok profile-grid safe zone (top ~30% background only) and send the 9:16 preview.
- Box cutouts: the cleaned 30/60 boxes are in `assets/products/` (white top-edge line removed, original bottom edge). Don't re-run fringe fixes on them.

- Men's sexual-health scripts (e.g. 'น้ำน้อย ไม่พุ่ง', 'แฟนบ่นไม่อึด'): keep visuals tasteful — water drops, dripping faucet vs stream, couple standing by a bed with a low battery, hearts; never explicit anatomy. Example: templates/dark_motion/example_0312 (user approved, 02/12/26).
- New-session quick start: copy templates/dark_motion/* + assets/products PNGs + assets/fonts kanit woff2 into work/<ddmm>/, transcribe, then follow the README.

## User feedback log (apply by default)

- "ตากาสายล้าง" in Whisper = **ตะกร้าสีเหลือง** (yellow basket), not orange. Yellow basket on a non-yellow background.
- Put the opening product/title group dead centre (product centred on the x axis, extra icons to the side).
- Never show another colour for the hero element ball than its real one: Mg ball = blue (like the product's Mg badge), not grey (grey reads as oxide). Zn = silver is fine.
- Red annotation circle goes on the thing being praised (e.g. the Bisglycinate bar), not on the competitor.
- Motion must be smooth: constant speeds in races/chases, no slow-then-sudden jumps.
- Real-photo inserts: hide anything that shows whose hands they are (painted/long nails, rings). Remove fingers on the background by inpainting the tile/floor; rebuild the bottle silhouette along its true edge line; recolour remaining nails to a natural tone. Keep annotation positions exactly.
- Label/ingredient photos: use the widest version that shows the whole panel; zoom the camera in on the circled number instead of cropping it tight.
- Dose line on screen: just "1–2 เม็ด" (big text), no tablet diagrams.
- Cover: one product on the right, plain jar crossed out on the left, arrow, number badge (small form note under it if asked, e.g. "BISGLYCINATE (20%)"), red headline on yellow comic burst.
- Highlight caption style (asked for in 14/11/26): words rise in one by one, key words get a yellow (or pink for warnings) marker swipe behind them; see `output/src/1411` (`.hl` captions, `hlRender`). Pair with moving simulations (dose gauge, body tank filling, day/night office, calendar ticks).
- Single-focus style (user preferred over the busy highlight version, 14/11/26): everything happens at screen centre in one spot (object ~y 380, caption right under it ~y 700), static calm background with a soft vignette, no moving patterns/particles/side stickers, centred zoom transitions, only the essential word coloured red and slightly larger. Too many simultaneous motions = viewer doesn't know where to look. Source: `output/src/1411-focus`. Note: set `.cam{transform-origin:0 0}` so camera zooms land on the intended point.
- Backgrounds: the user wants each scene on a gently animated landscape that fits the mood (city day/dusk/night with twinkling windows, sunset mountains, cloud sky, meadow, sunny mountains, beach waves) with a soft white spotlight at centre so focus stays on the middle. Builders `buildLand()`/`landRender()` in `output/src/1411-focus/extra.js`. Not a static plain background.
- For 'how much vitamin you get' use a progress ring around a character's face filling up (sun fills part, capsule completes it) — the user rejected the body-shaped liquid tank.
- CSS gotchas: class `.ring` is taken by the template (opacity 0) and `data-kid` is parsed as kid JSON — use other names.
- Dark/gold premium style (`templates/dark_premium_4x3_template.html`) is also approved for the zinc iCAP: user liked it (06/11 clip) and asked for it again on 15/11. Use `new_bottle.png` = `assets/products/inzent_zinc_icap.png`; the split capsule with pellets is `CAPSVG` in the template; small matching capsules `CAPSM` in `output/src/1511`. For 'absorbed normally' use the gut-wall → blood diagram with separate Zn/Cu channels (1511 S4). Gradient ids inside a hidden scene don't render in other scenes — give each SVG its own ids.
- 16/11/26 Probio-H was rejected ('ภาพกาก วงเล็บไม่ตรง'): footage crops were low-res/blurry and red circles missed their targets. Next time: only use footage frames that stay sharp at the panel size (upscale/sharpen or pick a sharper frame, never enlarge a 480p-looking crop to 860px), and verify every red mark at full resolution by cropping the rendered still around it before rendering the video.
- Cartoon storybook style (new on 16/11/26, astaxanthin 8 s): one cute character at centre acts out the story (green algae cell sweats in the sun, raises a red shield, morphs green→red), the whole background gradient changes colour with the story beat (dark red title → cool green pond → orange heat → red sunset), white pill captions with one coloured keyword. Standalone SVG page, source `output/src/1611-asta`.
- Keep video files under ~45 MB (re-encode crf 21) so GitHub doesn't warn.

## Gotchas

- **Jerky joint between two scenes** (user noticed 'ยึกๆ'): the next scene must start from the exact pose, place and size the last one ended on, and props must fade out before the cut instead of vanishing. Measure hand movement per frame (`output/src/0101-zinc-kungfu/jerk.js`) and render fast action at 60 fps.
- **"อนิเมชั่นจัดเต็ม / ลื่นไหลขั้นสุด"** (zinc kung fu v6, 01/01/27): recipe in `output/src/0101-zinc-kungfu/v6-max/` (`mkmax.py` patches the plain version). Spring poses with wind-up, lag and settle per joint; constant small idle movement; cloth that follows past poses; squash and stretch from speed; camera drift, punch and damped shake on beats; parallax hills; speed lines and dust kept off the captions; water-wave wipes. 60 fps with real motion blur: average 4 samples per frame over half a frame, 16 for full-screen wipes (4 shows as bands). About 300 captures a minute with 4 workers, so 32 s takes about 30 minutes: tell the user first.
- **Capture can drop part of a picture for one frame** (zinc kung fu v3: half the hero missing at 3 frames, page code was fine). Before delivering, capture every frame in two separate passes (`output/src/0101-zinc-kungfu/shoot.js`), compare (`cmp.py`), re-shoot mismatches (`fix.js`), then compare the finished mp4 with the clean stills (`ver.py`, must list no frames). An id check on the page alone is not enough.
- SVG redrawn every frame: give clipPath/gradient ids an ever-growing counter, never `n%40`. A repeated id that also sits in a hidden scene switches the clip off for one frame (white bar flash, user caught it 01/01/27). Before every render run `output/src/0101-zinc-kungfu/ids.js` (checks all frames; must say 0 bad frames).
- Opening must be understood in one glance: two people and a known prop (water gun + friend getting wet) beat one person throwing something abstract. The kung fu water clip (`output/src/0101-zinc-kungfu/`, jointed hero in rig.js) is one the user loved.

- Emoji don't render; draw SVG icons.
- `.kt` uses `-webkit-text-stroke` + `paint-order:stroke fill` for thick outlines.
- When templating `heroSvg` text, don't blanket-replace `>Mg</text>` (jar labels use it too).
- Define `$` before any init code that uses it.
- faster-whisper + this PyAV: pass float32 numpy (transcribe.py does).
- Rendering ≈ 0.15 s/frame at 2880×2160.
- Product cutouts: crop WIDE around the product (never clip its edges), try `birefnet-general`; keep the largest component and fill only interior holes — do NOT convex-hull a bottle (it adds background triangles at the shoulders). Check on green AND cream; the user spots leftover background and half-cut bottles immediately.
- If the user says to use the bottle "from the clip", take a clean frame without overlay text (product on a table) and cut it; warm the colour slightly if the room light is blue.
- Mystery opening that worked: title on frame 0 + black silhouette of the real bottle (made from the clean cutout, so cap/neck/shoulders read as a jar, not a spray can) with a "?", revealed with rays on the "this one" line.

- Cover safe zone for TikTok (user 21/11): the 4:3 cover sits at the top of a 9:16 post (face video below). The profile grid crops the post to 3:4, which cuts the top ~240 px of 1920 = the top ~30% of the cover (y < ~330 of 1080). Keep ALL text, product and icons at y 340–1050 (x 60–1380) of the 1440×1080 cover; the top band is background/rays only. Send a 9:16 + grid preview with the cover (see output/2111-cover-tiktok-preview.jpg).

- กล้ามเนื้อ (16/12/26): ใช้แขนเบ่งด้านข้างแบบสมจริง — ไหล่/เดลทอยด์อยู่ปลายหนึ่ง ต้นแขนแนวนอนมีกล้ามไบเซ็ปส์นูนสูง ปลายแขนตั้งขึ้น กำปั้นอยู่บนสุดหันเข้าหาหัว มีแสงเงา (ดู arm() ใน output/src/1612-v2/lib.js) ห้ามใช้ทรงการ์ตูนเหลี่ยมๆ ที่ดูเหมือนไดโนเสาร์
- จุดไขมัน: ใช้จุดจากต้นฉบับเสมอ — ผู้หญิง หน้าอก/ต้นแขน/สะโพก-ต้นขา, ผู้ชาย พุง/ข้างเอว 2 ข้าง/หน้าอก (วงแดง + ป้าย + เส้นชี้)
- กล้ามที่ผู้ใช้อนุมัติ (16/12/26): แขนนักเพาะกาย ไหล่ลูกกลมใหญ่ ไบเซ็ปส์โตชนปลายแขน ปลายแขน/กำปั้นหนา สีผิวขาวอมชมพู — ใช้ arm() ใน output/src/1612-v2/lib.js เสมอ
- องค์ประกอบ 2 ชิ้นซ้าย-ขวา (เช่น การ์ด | ขวด) ต้องห่างขอบซ้ายขวาเท่ากันและขนาดใกล้เคียงกัน
- ฉากเปิดคำถาม: ใช้ ? ตัวใหญ่ + คนเอานิ้วจับคางทำหน้าสงสัย + ซูมเข้านิดๆ
- ห้ามเรนเดอร์คลิปเต็มก่อนผู้ใช้ยืนยันดีไซน์ที่ส่งไปให้เลือก

## บทเรียนจากคลิปซิงค์ × ฮอร์โมน (16/12/26) และเหตุผล

ผู้ชมเลื่อนคลิปผ่านเร็วบนจอมือถือเล็ก ภาพจึงต้องอ่านออกในเสี้ยววินาที ผิดนิดเดียวคนจะจำแต่ความแปลก ไม่จำสินค้า ทุกข้อด้านล่างมาจากหลักนี้

- **ทำสตอรี่บอร์ดก่อนเสมอ แล้วรอให้ผู้ใช้ยืนยัน ค่อยเรนเดอร์คลิปจริง** เรนเดอร์ 1 รอบใช้ ~8 นาที แก้สตอรี่บอร์ดใช้ไม่กี่วินาที ผู้ใช้ตรวจภาพนิ่งได้ทันทีจากมือถือ
  - สตอรี่บอร์ดต้องมีหลายภาพต่อฉาก (6–9 ภาพ) บอกเวลาและคำอธิบายทุกภาพ
  - ใส่ภาพซูมใกล้จุดที่เพิ่งแก้ไว้ด้านบน
- **ทำตามคำสั่งให้ครบทุกส่วน อย่าแก้ข้อหนึ่งจนเสียอีกข้อ** ตัวอย่าง: "นมใหญ่ แต่ไม่ลามก" มีสองเงื่อนไข ฉันกลับลบหน้าอกออกทั้งหมด ซึ่งผิด
  - วิธีที่ถูก: ขยายทรงเสื้อทั้งตัวให้กว้างขึ้น ไม่มีเส้นร่อง ไม่มีเส้นโค้งเน้น
  - อ่านคำสั่งล่าสุดคู่กับคำสั่งก่อนหน้าเสมอ
- **ของที่มีจำนวนต้องนับจริงจากภาพที่เรนเดอร์แล้ว** (นิ้ว ตา ขา ฯลฯ) ซูมดูให้ชัด
  - "นิ้วที่ 6" ไม่ได้มาจากมือ แต่เป็นคอที่โผล่ออกมาใต้นิ้วชี้ ให้ดูทุกชิ้นที่อยู่รอบจุดนั้น ไม่ใช่แค่ชิ้นที่กำลังแก้
  - ถ้าย้ายหรือซ่อนชิ้นส่วนไหน (เช่น คอ) ต้องเช็กว่าส่วนนั้นยังอยู่ครบ ไม่งั้นคนจะดูแล้วแปลก ("ผีไม่มีคอ")
- **ท่าทางหรือของที่คนรู้จักอยู่แล้ว ให้วาดตามต้นฉบับ อย่าคิดขึ้นเอง**
  - คนจำภาพแบบนี้ได้ทันที ถ้าต่างไปจากที่คุ้นนิดเดียวก็ดูผิด
  - ท่าสงสัย = 🤔 (Twemoji): นิ้วโป้งอ้วนตั้งข้างปาก นิ้วชี้ยาวชี้เฉียงขึ้นขวาใต้ปาก อีก 3 นิ้วกำเป็นปุ่มเล็ก ไม่มีเส้นแบ่งนิ้ว มือวางทับหน้า คอโผล่ใต้มือ (thinkerHand ใน output/src/1612-v2/lib.js)
  - กล้าม = รูปถ่ายนักเพาะกายจริง ภาพ public domain จาก Wikimedia
  - ทำภาพเทียบ "ต้นฉบับ | ของเรา" ข้างกันทุกครั้ง แล้วส่งให้ผู้ใช้ดู
- **ค้นหาข้อมูลอ้างอิงจากเว็บได้เต็มที่** อย่าเดาจากความจำ ผู้ใช้บอกเอง: "หาได้ทุกที่"
- **ฉากเปิด: ภาพต้องพร้อมตั้งแต่เฟรมแรก** (มือจับคางตั้งแต่ 0:00 ไม่ต้องรอยกมือ) ถ้าฉากเปิดยังเล่นไม่เสร็จ คนจะเลื่อนผ่านไปก่อน และหน้าปกก็ต้องสื่อได้ตั้งแต่เฟรมแรก
- **อย่าใส่การเคลื่อนไหวที่เร็วเกินกว่าจะดูทัน** เช่น แว่นขยายกระโดดไปหลายจุด ให้ใช้วงแดง + ป้ายที่ค้างให้อ่านทันแทน
- **เกจ "ไม่ดันเกินปกติ"**
  - เข็มต้องฝืนให้เห็น: สั่น จอสั่น มีเหงื่อ แล้วไปแตะขอบโซนสูงเกินแวบนึง จากนั้นมี ✕ ขึ้น แล้วเข็มตกกลับที่เดิม
  - ไม่ใช้คำว่า STOP เพราะภาพเล่าเรื่องได้เองแล้ว และคำภาษาอังกฤษทำให้คนดูสะดุด
- **ภาพผู้หญิงต้องสุภาพเสมอ** คลิปขายของบน TikTok ถ้าดูลามกอาจโดนลดการมองเห็นหรือแบน
- **ผู้ใช้ตอบคำถามไม่ครบ ไม่เป็นไร** ให้คงแบบเดิมไว้ แล้วบอกตอนส่งงานว่าคงอะไรไว้บ้าง ไม่ต้องถามซ้ำหลายรอบ
- **ผู้ใช้หงุดหงิดเมื่อผิดซ้ำ** ให้ขอโทษสั้นๆ บอกสาเหตุจริงที่ผิด แก้ แล้วโชว์หลักฐาน (ภาพซูม หรือภาพเทียบต้นฉบับ)
- **หน้าปก 1:1 (output/src/1612-v2/cover.html)**
  - ใช้โทนเดียวกับคลิป
  - หัวข้อใหญ่อยู่บน ภาพหลักอยู่กลาง ป้ายแดงสรุปผลอยู่ล่าง
  - ข้อความต้องอยู่ต่ำกว่า y≈250 จาก 1080 เพราะกริดโปรไฟล์จะตัดส่วนบนทิ้ง
  - ส่งตัวอย่างหน้าจอ 9:16 + ภาพกริดไปพร้อมกัน
- **รูปสินค้าที่ตัดพื้นหลัง (user 16/12/26):** มุมทุกมุมต้องโค้งเท่ากัน (อาร์กิวเมนต์ที่ 5 ของ clean_cut.py = รัศมีมุม ถุงซองใช้ 18) ห้ามใช้ภาพที่ rembg ตัดออกมาตรงๆ เพราะขอบจะแหว่งเป็นหยัก มีขอบขาวติด และพื้นผิวเป็นด่าง ซึ่งจะเห็นชัดตอนซูม ให้ใช้ `scripts/clean_cut.py <src> <out.png> 2 2.0` ทุกครั้ง สคริปต์นี้ทำ 4 อย่าง:
  - ทำขอบใหม่เป็นเส้นเวกเตอร์ (approxPolyDP) แล้ววาดแบบ antialias
  - หดขอบเข้า 1–2 px และเติมสีขอบจากเนื้อในของสินค้า ขอบขาวจะได้หายไป
  - ขยายภาพ 2 เท่าด้วย Lanczos
  - เกลี่ยพื้นผิวด้วย bilateral + edgePreserving แล้วคมตัวหนังสือกลับนิดหน่อย

  หลังตัดเสร็จ ให้ซูมเช็กขอบซ้าย ขอบขวา มุมบน และพื้นผิว บนพื้นมืด แล้วส่งภาพ before/after ให้ผู้ใช้ดู
- **ภาพหน้าจอจริงจากผู้ใช้ (user 17/12/26):** ถ้าผู้ใช้ส่งคลิปอัดหน้าจอมา (เช่น ค้นหาใน Google หรือที่ผู้ใช้เรียกว่า "อากู๋") ให้ใช้ภาพจริงแทนภาพที่วาดจำลอง
  - ตัดเฟรมเป็นภาพนิ่งด้วย ffmpeg แล้วสลับรูปตามเวลาใน `fn` เพราะ `<video>` จะไม่ตรงจังหวะตอนเรนเดอร์
  - ตัดแถบสถานะ แถบเมนูล่าง ชื่อร้านหรือแหล่งที่มา (เช่น Watsons.co.th) และ "สินค้าที่ได้รับการสนับสนุน" ซึ่งเป็นแบรนด์อื่นออกทั้งหมด
  - ใส่กรอบทองไฮไลต์บรรทัดสำคัญ แล้วซูมเข้าไปที่บรรทัดนั้น
  - ตัวอย่างอยู่ใน output/src/1612b-lutein (S7)

## บทเรียน 17–18/12/26 (หน้าปก Lutein+, คลิปซิงค์ × สายเล่นน้ำ)

- **เพลงตั้งต้น = อูคูเลเล่สดใส** (`music_bright.py` ปรับเป็น BPM 124, seed 13 ตัวอย่างอยู่ใน `output/src/1812-zinc-water/music_b.py`) ผู้ใช้ขอเปลี่ยนจากเพลง epic มาเป็นแบบนี้ แล้วก็ชอบ ใช้แบบนี้ก่อนเลย ยกเว้นผู้ใช้ขออย่างอื่น
- **แสงสีฟ้าบนหน้าปก:** อย่าใช้ตัวแสงหยึกหยักที่มีหน้า (`ray()`) เพราะเห็นแวบแรกเหมือนรอยสักยันต์ ให้ใช้แบบนี้แทน
  - ลำแสงตรง หนา เรืองแสง ไม่มีลูกศร
  - ทุกเส้นพุ่งไปทางเดียวกัน แล้วชนโล่/เส้นโค้งสีทอง มีแสงวาบตรงจุดที่ชน แล้วสะท้อนออก
  - ถ้าลำแสงแต่ละเส้นไปคนละทิศ จะดูไม่ออก
- **แบบที่ผู้ใช้เลือก:** แสงจากมือถือที่ดูสมจริง พุ่งเข้าหาดวงตาแล้วโดนบล็อก (`output/src/1612b-lutein/mkscr.py`, `cover-screen-v2.html`)
  - มือถือ: กรอบโลหะมีเงา มีปุ่มข้าง กล้องหน้าเป็นจุดกลม (ไม่ใช่แถบยาวแบบไอโฟน) หน้าจอเป็นหน้าล็อก
  - เวลาทำหน้าปก ให้ส่งหลายแบบในแผ่นเดียวที่ใส่เลขกำกับ (เช่น 6 แบบ) ให้ผู้ใช้เลือกเบอร์
- **เรื่อง "เล่นน้ำ / ปล่อยน้ำ" (สุขภาพทางเพศชาย):**
  - หยดน้ำเป็นสีขาวขุ่น ไม่ใช่ฟ้า (`drop()` ใน `output/src/1812-zinc-water/scenes.js`)
  - อธิบายด้วยภาพเปรียบเทียบที่สุภาพ เช่น ถังซิงค์ → โรงงาน → หยดน้ำ หรือตาชั่ง "ใช้ | กิน"
  - ห้ามมีภาพโป๊
- **ผู้ใช้พิมพ์ว่า "ซิงค์อันเดิม"** หมายถึงทำคลิปของซิงค์ iCAP ตัวเดิม สไตล์เดียวกับคลิปซิงค์ × ฮอร์โมน (ดูชุดเครื่องมือใน `output/src/1812-zinc-water`)
  - iCAP 1 เม็ด = 15 มก. (จากเสียงพากย์ 18/12/26)

- 19/12/26: when asked "which graph do I like", compare old clips on the ccr-* branches (git show origin/<branch>:output/...). The dark-gold release chart (1911/2211/2311/2411/3011: blue smooth peak at 2 h with long tail, gold filled plateau to 6 h then clear decline, dashed 6 h line, red box on plateau, axis 0-8 "ชั่วโมง", no % labels) is the one used most; reused in `output/src/1912b-zinc-icap/scenes.js` (vBlue/vGold/chartAxes). The bright 1311-2 version (red line + 2 h vs 6 h pill bars) is what the user re-posted on 19/12/69/2.

## บทเรียน 19–20/12/26 (คลิปซิงค์ iCAP 19/12/69/2 → `output/src/1912e-zinc-icap`, ผู้ใช้ชอบมาก)

- **"เอาสไตล์ช่วงแรกที่สอน" = สไตล์คลิป 16/12, 18/12 ในเซสชันนี้** (พื้นดำเทา-ทอง, ตัวการ์ตูน, ภาพตรงตามคำพูดทุกประโยค, วงแดง, ซูมกล้อง) ไม่ใช่สไตล์พาสเทลเดือนพฤศจิกายน
- **ชอบสไตล์ ≠ ให้ก๊อปของเก่า:** ห้ามเอาตัวละคร/รูปร่าง/ภาพจากงานเก่ามาใช้ซ้ำ (person(), thinker, coin, บันได, ตะกร้า ฯลฯ) ต้องวาดใหม่ทุกครั้ง ใช้ของจริงได้แค่ กระปุก, รูปเม็ดจริง, ภาพโรงงานจากคลิป
  - ตัวละครใหม่ `guy()`, ผลึก Zn หกเหลี่ยม `gem()`, เม็ดผ่าครึ่ง `cutaway()` อยู่ใน 1912e/scenes.js
- **รูปเม็ดซิงค์จริงต้องอยู่เฟรมแรก** ไม่มีป้าย NEW
- **วงแดงรอบของในรูปจริง:** วงรีเรียบๆ ครอบรอบแคปซูลทั้งเม็ดโดยไม่ทับตัวแคปซูล เอียงตามแนวเม็ด ห้ามวงกว้างเกิน/เยื้อง/ขีดวนเกิน วัดจากเฟรมที่กล้องซูมแล้วจริง (ทำกริดบนภาพนิ่งแล้วเช็กซูม) ก่อนส่ง
- **ตัวเคลือบเม็ด = สีขาว** (เม็ดจริงสีขาว) ไม่ใช่น้ำตาล
- **กราฟปล่อยซิงค์:** ลดความสูงลง (CYH 300 แทน 380) ฐานเดิม
- **"นิยมในต่างประเทศ":** ลูกโลกจริง (world-atlas + d3-geo, `mkgeo.js` → `geo.js`) โทนฟ้า ใหญ่ ละเอียด หมุนช้าๆ หมุดแดงเยอะ มีตั้งแต่เริ่มฉาก ห้ามหมุดเด้งเพิ่ม/หายระหว่างหมุน (โชว์เฉพาะหมุดที่อยู่ด้านหน้าตลอดช่วงหมุน) ห้ามหมุดกระจุก ไม่มีหัวใจ ภาพต้องขึ้นก่อนเสียงพูด
- **"เคลือบหลายๆ ชั้น":** ชั้นสีขาวค่อยๆ ห่อรอบผลึก Zn ทีละชั้น + ตัวนับชั้น
- **"ค่อยๆ ปล่อย" (แบบที่ผู้ใช้เลือก = v6/v8):** ชั้นในเม็ดผ่าครึ่งค่อยๆ จางหายทีละชั้น ไม่มีเอฟเฟกต์ ผิวนอกของเม็ดหดลงตามชั้นที่หายไป (ห้ามหดแบบต่อเนื่องเฉยๆ และห้ามผิวนอกค้างขนาดเดิม) หาย 3 ชั้น เหลือชั้นในสุดหุ้ม Zn
- **หน้าปก:** ทำหลายแบบใส่เลขให้เลือก แล้วค่อยทำหลายข้อความให้เลือก ผู้ใช้ชอบข้อความแบบชวนสงสัย (เลือก "ข้างใน**มีอะไรซ้อนอยู่?**") สีไฮไลต์ต้องครอบทั้งกลุ่มคำที่อ่านรวมกัน เช่น "มีอะไร" อย่าตัดกลางวลี (`output/src/1912e-zinc-icap/cover.html`, ไฟล์ `output/1912e-zinc-icap-cover-final-1x1.png`)

## บทเรียน 21–23/12/26 (คลิปโปรซิงค์ iCAP `output/src/2112-zinc-promo`)

- **ภาพราคา/แคปหน้าจอจากผู้ใช้:** ใช้รูปการ์ดจริงตามแคปเลย ห้ามเอาตัวเลขราคามาขยายเขียนทับ ห้ามวาดป้ายราคาใหม่แทนรูป วางรูป 2 รูปเทียบกันในกรอบ safe zone ไม่ซูมจนล้นจอ ใส่แค่ลูกศรแดง + วงแดงที่ราคา ผู้ใช้บอกว่าแบบการ์ดเล็กหลายชิ้นมี chip/ดาวเยอะ "ดูยาก"
- **แก้ป้ายบนแคปได้ตามที่ขอ:** เช่น เอา "ลด 20% + นาฬิกานับถอยหลัง" ออกแล้วแปะป้าย "ส่งฟรี" สีเขียวจากการ์ดข้างๆ แทน (ก๊อปพิกเซลจาก raw crop)
- **"ราคาเต็ม" = ราคาที่ผู้ใช้บอก (229)** ห้ามเอาราคาขีดฆ่าในหน้าสินค้า (฿259) มาใช้เอง ถ้าไม่แน่ใจให้ถาม
- **ท่ามือตัวการ์ตูน:** ห้ามใช้ท่ายกนิ้วเดี่ยว (นิ้วโป้ง/ชี้) ที่วาดเป็นแท่งเดียว เพราะดูเหมือนชูนิ้วกลาง ใช้ท่าชูสองมือแทน
- **หน้าการ์ตูนในไอคอน:** ใช้วงกลมกลม ห้ามทรงไข่/หยดน้ำ (ผู้ใช้ว่า "หน้าเหลี่ยม")
- มือ/นิ้วที่กดมือถือห้ามบังคำบรรยาย (caption อยู่ที่ y ~836)

## ขอบหน้าปก 1:1 (ผู้ใช้ส่งภาพอ้างอิง 27/12/26 — ใช้กับหน้าปกทุกงาน)

- ข้อความ สินค้า และป้ายทั้งหมดต้องอยู่ในกรอบ **x 112–968, y 268–973** (จาก 1080×1080) คือเว้นบน ~25% ล่าง ~10% ซ้ายขวา ~10% เพื่อไม่ให้ชนเพดานแอป TikTok ผู้ใช้บอกว่าขอบแบบนี้ "ดีมาก"
- ของที่ล้นกรอบได้มีแค่พื้นหลังกับแขนที่ยื่นเข้ามาจากขอบจอ
- ก่อนส่งให้วาดเส้นกรอบทับภาพเช็กทุกแบบ ตัวอย่าง: `output/src/2712-iso-soy-promo-over/mkcover.py`
- **หน้าปกต้องเล่าใจความคลิป** (27/12/26): ผู้ใช้ตีกลับปกที่มีแค่ชื่อสินค้า + "หมดโปร" ว่าไม่สื่อเนื้อหาและไม่ชวนสงสัยพอ ให้หาประเด็นหลักของคลิปก่อน แล้วทำภาพที่เห็นปุ๊บเข้าใจเรื่อง (เช่น ถังเดียวกัน 3 ถัง 3 ราคา) คู่กับประโยคที่คนพูดกันจริง 2 บรรทัด คำตอบต้องมีอยู่ในคลิปจริง
- **เลข อย. (27/12/26):** ห้ามขยายเลขสารบบออกมาเป็นกล่องนอกใบ อย. เพราะ TikTok อาจมองว่าเป็นเบอร์โทรติดต่อ ให้โชว์เลขเฉพาะในใบจริง (ไม่ต้องเบลอ) วงแดงที่เลขได้

## สไตล์ขาวคลีน (28/12/26 คลิปน้ำมันมะกอก Dr.PONG → `output/src/2812-drpong-olive`, ผู้ใช้บอกว่า "ทำออกมาได้ดีมาก")

- ใช้เมื่อผู้ใช้ขอ "ขาวๆ คลีนๆ": พื้นขาวขอบเขียวอ่อน ตัวหนังสือเขียวเข้ม + ขีดไฮไลต์สีเขียวมะนาว รูปจริงตัดพื้นหลัง (ขวด ช้อน ลูกมะกอก)
- **เม็ดยาต้องเหมือนของจริง** ห้ามวาดแคปซูลแบบการ์ตูน ให้ทำจากรูปสินค้าจริง (`capsule.py`: เก็บรูปทรงกับสีจริง ทำขอบและแสงใหม่ให้คม)
  - ทรงต้องตรงและสมมาตร (ขอบบนล่างขนาน ปลายมนเท่ากันสองข้าง) วางแนวนอน ผู้ใช้ไม่ชอบทรงเบี้ยวตามมุมกล้องในรูป
- **ฉากเปิดต้องบอกใจความของคลิปตั้งแต่เฟรมแรก** เช่น ขวด + เม็ด = 26 ช้อนชา พร้อมช้อนครบ 26 คัน ไม่ใช่แค่ "เม็ดเดียว !"

## วิดีโอสินค้าจริงของ BAAM ISO SOY (28/12/26)

- อยู่ใน Drive ไฟล์ `27/11/26.mp4` (id `1-1TbIKyHor9Cg0SUQjr8CmVCIxcu47gM`) มีถัง ฝา ผง ช้อน ช่วงที่ไม่มีตัวหนังสือทับดูที่ `output/src/2812-iso-soy-bestseller/README.md`
- ข้อมูลบนฉลาก: 10 LB, โปรตีน 30 g ต่อครั้ง, 113 ครั้งต่อถัง (2 ช้อนต่อครั้ง = 226 ช้อน)

- 28/12/26 ISO SOY bestseller v2 feedback: no coin stacks for "10 กว่าบาท" (use a glass with a hanging price tag). "2 ช้อน" = pour both scoops into one glass, then "= เฉลี่ย 10 กว่าบาท". Big numbers (226 ช้อน / 113 ครั้ง) must be understood at first look: say what they belong to and keep the chain on screen (1 ถัง → 226 ช้อน → 2 ช้อน = 1 ครั้ง → 113 ครั้ง), not a lone number over footage. On the brand shelf don't show a second pack of the hero product. Helpers `glassSvg`, `setGlass`, `scoopSvg` are in `output/src/2812-iso-soy-bestseller/main.js`.
- 28/12/26 openings: don't put the product in a framed photo panel with a crown/pill over it ("ดูสินค้าได้ไม่เต็มหน้าจอ… ไม่มีอิมแพค"). The product fills the screen (~75% of the width, whole pack visible, label uncovered), slams in within 0.2 s with shake/shock ring over bright rays; price in one seal on an empty corner of the pack.
- 29/12/26 real photos from the web: use CC0 sources that serve plain requests: `https://wordpress.org/photos/?s=<word>` (image URLs on pd.w.org) and goodfreephotos.com. Unsplash/Pexels/Pixabay refuse automated requests, Wikimedia/Openverse rate-limit; skip foodiesfeed `generated/` files (AI). Record the URLs in the clip's README. Viewer comments: redraw the card sharp with the exact wording.
- 29/12/26: user is tired of `cap1.jpg` (capsule lying between fingers), don't reuse it. Alternatives: `own2.jpg` (real jar + capsule in hand, from Drive 13/11/26/2.mp4, nail polish toned to nude) and `cap3.jpg` (capsule upright between two fingers), both in `output/src/2912-zinc-1-or-2/`. Keep the top item in an opening at least ~100 px from the top edge of the 1080 page.
- **29/12/26 TikTok top bar (every scene of NEW clips; in a finished clip move only the scenes the user names):** the user's clip sits at the top of the 9:16 post, so TikTok's bar covers the first ~150 px of the 1080 page. Keep all text, products and icons at y >= 160; captions `.cap{top:878px}`. Full-screen photos may bleed, but nothing to read up there. Quick fix for a finished clip: `low()` in `output/src/2912-zinc-1-or-2/scenes.js` maps y -> .92y+108.
- **Zinc iCAP real photo library:** `assets/products/zinc_icap_photos/` (user's own, 29/12/26, may be used freely): lid with 3 capsules, capsule between fingers, open hand, jar in hand on wall/door. Vary the photo per clip; files named `OVERUSED` are the ones the user is tired of. `capsule-cutout.png` = real capsule on transparent background: use it instead of drawn capsules.
- "Can take it every day": the user asked for a different telling than 7 day cards around the jar; replaced by a tear-off calendar (จันทร์ → อาทิตย์ → ทุกวัน) with 7 dots ticking below.
- **29/12/26 user praised the storytelling of `2912-zinc-1-or-2` v2 ("ตีความออกมาได้ดีมาก"): reference for explainer clips.** What it does: opens on the viewer's real comment; one simple visual idea carried through the whole clip (dial ขาด/พอดี/เกิน); each line acted out literally (extra zinc → toilet, tear-off calendar → every day); real product and food photos mixed with simple drawings; one idea per scene.
- **ISO SOY bestseller opening (29/12/26):** after rejecting three openings the user picked the podium: real tub lands on step 1, a gold crown drops on its lid (user asked, v6), black jar silhouettes on 2 and 3, caption readable on frame 0. Good opening for "ขายดีที่สุด" clips. Source `output/src/2812*iso-soy*`, v5. In v4 all scenes were lowered although the user only meant the opening, and they asked to undo it: when they point at one scene, change that scene only and offer the rest.
- **BAAM ISO SOY sizes:** `assets/products/baam_iso_soy_1lb.png`, `baam_iso_soy_5lb.png` (the 3 lb jar has the same design: draw it smaller), `baam_iso_soy_10lb_tub.png`. 5 lb = 57 servings, 10 lb = 113. Every size and flavour is pictured on fitwhey.com/product/SOY-HIGH-PROTEIN (bucket.fitwhey.com, transparent). Flavour cards for 9 flavours: `output/src/3112-iso-soy-5lb-vs-10lb/fl_*.jpg`.
- **Flavour scenes (31/12/26):** the first time flavours appear, the brand cards with the jar are fine; the second time the user wants no jar, just the flavour itself big (a full glass of Thai tea etc.). Ready-made cards `fd_*.jpg` and cutouts `d_*.png` (thai, matcha, milk, dark, plain) in `output/src/3112-iso-soy-5lb-vs-10lb/`.
- **Zinc iCAP facts (brand picture from the user, 31/12/26):** Zinc Bisglycinate 75 mg, provides zinc 20% (= 15 mg, printed "High Zinc 15 mg" in the shop picture), 1 capsule a day after any meal. Picture: `assets/products/inzent_zinc_icap_ingredients.jpg`. "สังกะสี" = show a real corrugated zinc roof (`output/src/3112-zinc-75mg/roof.jpg`), not a lump of metal. Zinc bound to glycine = simplified ball-and-stick molecule (`hug()`/`unit()` in the same folder), not abstract arcs.
- **Openings and limits (user 31/12/26 to 01/01/27):** a product photo beside a plain "75?" was "not intriguing enough"; the user wants the real back of the box with the printed 75 mg clearly readable (magnifier filled with the real photo). A green/red bar with a limit line was rejected ("think what people should focus on"): show one thing at a time, first the round "40" sign alone, then a truck with the jar tagged "75 มก." hitting the height bar. Cards need at least ~65 px of side margin on the 1080 page ("ติดขอบเกินไป"). See `output/src/3112-zinc-75mg/main.js` scenes 1-3.
- **Zinc box photos (user said keep for next time):** `assets/products/zinc_icap_photos/box60_front.jpg`, `box60_back_full.jpg`, `box60_back_75mg_closeup_a.jpg` (sharpest), `box60_back_75mg_closeup_b.jpg`. The back ones look like shop review photos: never show the reviewer's name or picture, and crop the hand where possible.
- **Magnifier and spoken numbers (user 01/01/27):** a magnifier must travel first (product name, along the ingredient line) and then stop on the number, showing the real photo under it the whole way (scene 1 of `output/src/3112-zinc-75mg/main.js`). When a number is spoken ("20%"), show it big in the picture on that word, not only in the caption.
- **Opening speed (user 01/01/27):** the travelling magnifier was then rejected as "too slow and not interesting". The key number must be giant on frame 0 (v5: real box beside a red burst with a huge yellow "75", hit again on the spoken word). A number printed small in a photo ("75 มก.") is never enough: repeat it as a giant numeral (about 300 px on the 1080 page) under the photo.
- v5 (burst, rays, debris, box and number together) was then called "เละกว่าเดิม" (messier): keep one focal object on a plain dark background, no comic burst or debris in this style. After two rejected versions of a scene, send still options (A/B/C) before rendering.
- **What the user asked for instead (01/01/27, v6):** simple wins. Real photo with the product name first, quick zoom (0.5 to 1.1 s) into the number, red ring. For a label card, delete everything except the product name and the number (enlarged), then a red ring.
- **Same scene, final direction (01/01/27, v8):** the user rejected both the retyped card (v6) and the flip (v7). "Cut the unneeded part" means: keep the FIRST version's layout (front photo left, label right, pills "หน้าปก 15" / "ด้านหลัง 75") and only crop the label, starting at "ส่วนประกอบสำคัญ", so the real 75 มก./mg line gets bigger. Do the literal edit asked for; do not redesign the scene.
- **Smooth photo zoom (user 01/01/27, v9: "มีกระตุกนิดหน่อย"):** use one smootherstep move over ~1.15 s in log scale, any drift must start from zero speed, and never add `pop()` to a zoomed photo on the spoken word (it reads as a stutter; let the red ring mark the word). Keep the photo edge outside the frame during the whole move, and hide a round-capped ring until it starts drawing. Encode the opening as one piece, no segment join inside it.
- **No stutter anywhere (user 01/01/27, v10, second complaint):** the old `pop()` jumps to full size in ONE frame, which reads as a stutter on photos. Use the soft version in `output/src/3112-zinc-75mg/main.js` (sin² bump over 0.5 s) in every new clip, no pop at all on photo cards, and move/shrink photos with a smootherstep of ~0.8 s (not 0.36 s). Render all parts, then encode the whole film once.
- **INGU (IN U) AstaDaily, red box, 30 capsules (01/01/27):** straightened pack pictures in `assets/products/ingu_astadaily/` (`box.png`, `blister.png`, `backbox2.png`, `cap.png` = real capsule cutout). 6 mg astaxanthin (NatAxtin, Atacama, Chile) + vitamin E in two forms. Whisper hears "แอสตา ของ INGU" as "อัตตาของอิงกู".
- **Better transcription:** Hugging Face is reachable now; `deepdml/faster-whisper-large-v3-turbo-ct2` in `/tmp/whisper-turbo` is much more accurate for Thai than the small model.

- "เสียงระทึกเหมือนก่อนหน้านู้น" (zinc 75 mg clip, 01/01/27): the user means a sound reused in many old zinc clips. Most reused suspense sound (1711, 1911, 2311, 2411, 3011, 0312*, 1612): UNMODIFIED `music_epic.py music.wav <dur> 0.05` (one hit at the start only) + the light `templates/dark_motion/sfx.py` palette. The v11 remix with added strings, heartbeats and big impacts was rejected. v12 uses the original; the user confirmed "ใช่อันนี้แหละ".
- "เสียงสดใสเหมือนที่เคยใช้ก่อนหน้านู้น" (INGU v8, 01/01/27): the user wants the ORIGINAL bright track, not a new variation per clip. Use unmodified `scripts/music_bright.py` (118 BPM, most zinc clips Nov-Dec) or `output/src/1812-zinc-water/music_b.py` (124 BPM); do not change key, chords or hook.

## INGU AstaDaily notes: ONLY for editing that clip again, NOT a model for other clips

- **Shop-page screenshots (user preference, 01/01/27):** show the WHOLE page uncropped, **dead centre** of the frame (~690 px tall, y ≈ 117–807), normal caption UNDER it, thin gold ring on the price/timer and one red arrow + small pill from the side, like the promo clip `2112-zinc-promo`. Rejected: price band popped out; page on the left with words on the right. Code: `shop()` in `output/src/0101-ingu-astadaily/main.js`.
- **AstaDaily v3 feedback (01/01/27):** on a shop page ring the PRICE, not the timer. On a label ring the whole ingredient name + its amount (big box), not a small phrase. Write the brand **IN*U**, never INGU. In "same as the expensive one" comparisons our product comes first on the LEFT, then link to the other one on the right. Capsule: the cutout from the real (low-res) photo was rejected as not realistic; use the simulated softgel `cap.png` (made by `output/src/0101-ingu-astadaily/capsim.py`, dark maroon, glossy). Put comparison name tags ABOVE the products, not under them (too close to the caption).
- Opening / shop-page scenes (AstaDaily v6): NEVER zoom into the price; the product leaves the frame, a viewer scrolling past cannot tell what is sold and swipes away. Keep it still: page cropped from the product picture to the price band (~713 px wide), product-name tag on top, big price tag ("366 บาท!") with arrow, all readable on frame 0; only the ring and the person's photo animate. For a known person, use the look people remember (their own channel's covers), not a formal magazine photo. Keep top tags at y >= ~230 of 1080, not near the top edge.
- INGU AstaDaily v7 (01/01/27): when the user asks to enlarge a screenshot ("ขยายขึ้นนิดนึง ขอบใกล้ชนเพดาน") just scale the WHOLE page up, still, until its top edge almost touches the frame top (about 18 px), with the caption right below. No zoom, no crop, no redesign, no extra price tags. When only a small change is asked, do that change and do not send redesign options.
- When ringing a fact on a label, ring the WHOLE band (all languages + the amount), not only the English name.
