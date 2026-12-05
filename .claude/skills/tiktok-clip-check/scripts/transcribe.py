"""Free local Thai transcription (faster-whisper) with word timestamps.
usage: python3 -I transcribe.py <whisper_dir> <audio_16k_f32.raw> "<prompt or empty>" [start end]
make the raw file: ffmpeg -i in.mp4 -vn -ac 1 -ar 16000 -f f32le a16.raw
VAD skips music/silence so Whisper doesn't loop; looping segments are marked [LOOP?]."""
import sys, re, numpy as np
from faster_whisper import WhisperModel
m = WhisperModel(sys.argv[1], device="cpu", compute_type="int8")
aud = np.fromfile(sys.argv[2], dtype=np.float32)
prompt = (sys.argv[3] or None) if len(sys.argv) > 3 else None
a, b = (float(sys.argv[4]), float(sys.argv[5])) if len(sys.argv) > 5 else (0, len(aud) / 16000)
seg = aud[int(a * 16000):int(b * 16000)]
s, _ = m.transcribe(seg, language="th", beam_size=5, temperature=[0, 0.2, 0.4], word_timestamps=True,
                    condition_on_previous_text=False, initial_prompt=prompt, vad_filter=True,
                    vad_parameters={"min_silence_duration_ms": 400}, compression_ratio_threshold=2.2,
                    no_speech_threshold=0.6)
loop = re.compile(r"(.{2,20}?)\1{4,}")
for x in s:
    t = x.text.strip()
    if loop.search(t):
        print(f"[{x.start+a:.2f}-{x.end+a:.2f}] [LOOP?] {loop.sub(lambda g: g.group(1)+'…', t)[:120]}  (re-run this span)")
        continue
    print(f"[{x.start+a:.2f}-{x.end+a:.2f}] {t}")
    print("   " + " ".join(f"{w.word.strip()}@{w.start+a:.2f}" for w in x.words), flush=True)
