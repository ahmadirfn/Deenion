#!/usr/bin/env python3
"""
Build deenion-pitch.mp4 from voiceover.mp4 + presentation.html.

Steps:
  1. Check ffmpeg, playwright (Chromium) and faster-whisper.
  2. Extract the audio from voiceover.mp4 (temp WAV).
  3. Transcribe with word timestamps and find when each spoken cue starts.
  4. Record presentation.html at 1920x1080, pressing ArrowRight at those times.
  5. Merge slides + audio into deenion-pitch.mp4 (H.264 + AAC, 1920x1080).

Usage:
  python build_pitch_video.py
  python build_pitch_video.py --model medium
  python build_pitch_video.py --set 4=61.5 --set 6=140      # override a timestamp (seconds)
  python build_pitch_video.py --lead 0.3                    # switch slides 0.3s before the cue

Only files created: this script and deenion-pitch.mp4 (temp files go to the OS temp folder).
"""
import argparse
import difflib
import re
import shutil
import subprocess
import sys
import tempfile
import time
from pathlib import Path

ROOT = Path(__file__).resolve().parent
VOICEOVER = ROOT / "voiceover.mp4"
PRESENTATION = ROOT / "presentation.html"
OUTPUT = ROOT / "deenion-pitch.mp4"

WIDTH, HEIGHT = 1920, 1080

# Slide number -> spoken cue. Slide 1 always starts at 0:00.
CUES = {
    2: "learning Islamic knowledge often feels passive or solo",
    3: "That's why I built DEENION",
    4: "Let's see it in action",
    5: "To recap the key features",
    # Alternates are tried too; the best match wins (handy if you say it differently).
    6: ["Under the hood", "built for the tech stack", "is a full stack real time web app"],
    7: "Looking ahead",
}
MATCH_THRESHOLD = 0.72  # 0..1, lower = more forgiving


# --------------------------------------------------------------------------- checks
def check_requirements():
    missing = []

    if not shutil.which("ffmpeg") or not shutil.which("ffprobe"):
        missing.append(("ffmpeg / ffprobe", "winget install Gyan.FFmpeg   (macOS: brew install ffmpeg | Linux: sudo apt install ffmpeg)"))

    try:
        import playwright  # noqa: F401
    except ImportError:
        missing.append(("playwright (Python package)", f'"{sys.executable}" -m pip install playwright'))
    else:
        # Is the Chromium browser downloaded?
        try:
            from playwright.sync_api import sync_playwright
            with sync_playwright() as p:
                if not Path(p.chromium.executable_path).exists():
                    raise FileNotFoundError
        except Exception:
            missing.append(("Playwright Chromium browser", f'"{sys.executable}" -m playwright install chromium'))

    try:
        import faster_whisper  # noqa: F401
    except ImportError:
        missing.append(("faster-whisper (speech-to-text)", f'"{sys.executable}" -m pip install faster-whisper'))

    if not VOICEOVER.exists():
        missing.append((f"{VOICEOVER.name} in {ROOT}", "put your recording next to this script"))
    if not PRESENTATION.exists():
        missing.append((f"{PRESENTATION.name} in {ROOT}", "put presentation.html next to this script"))

    if missing:
        print("\nMissing requirements:\n")
        for name, fix in missing:
            print(f"  - {name}\n      fix: {fix}")
        print("\nInstall them, then run this script again.")
        sys.exit(1)
    print("[ok] ffmpeg, playwright + Chromium, faster-whisper, input files found")


def run(cmd):
    result = subprocess.run(cmd, capture_output=True, text=True)
    if result.returncode != 0:
        print("Command failed:", " ".join(map(str, cmd)))
        print(result.stderr[-2000:])
        sys.exit(1)
    return result.stdout


def audio_duration(path):
    out = run(["ffprobe", "-v", "error", "-show_entries", "format=duration",
               "-of", "default=nw=1:nk=1", str(path)])
    return float(out.strip())


# --------------------------------------------------------------------------- audio
def extract_audio(tmp):
    wav = tmp / "voiceover.wav"
    print("[1/4] Extracting audio from voiceover.mp4 ...")
    run(["ffmpeg", "-y", "-i", str(VOICEOVER), "-vn", "-acodec", "pcm_s16le",
         "-ar", "48000", str(wav)])
    return wav


# --------------------------------------------------------------------------- transcription
def norm(word):
    return re.sub(r"[^a-z0-9]", "", word.lower().replace("’", "'").replace("'", ""))


def transcribe(wav, model_name):
    from faster_whisper import WhisperModel
    print(f"[2/4] Transcribing with faster-whisper ({model_name}, CPU) - first run downloads the model ...")
    model = WhisperModel(model_name, device="cpu", compute_type="int8")
    segments, _info = model.transcribe(str(wav), word_timestamps=True, language="en",
                                       vad_filter=False, beam_size=5)
    words = []
    for seg in segments:
        for w in seg.words or []:
            token = norm(w.word)
            if token:
                words.append((token, w.start, w.end))
    return words


def find_cue(words, cue, start_index):
    """Return (index, score) of the best fuzzy match for `cue` at or after start_index."""
    target = [norm(t) for t in cue.split() if norm(t)]
    n = len(target)
    target_str = " ".join(target)
    best = (None, 0.0)
    for i in range(start_index, len(words) - n + 1):
        window = " ".join(w[0] for w in words[i:i + n])
        score = difflib.SequenceMatcher(None, target_str, window).ratio()
        if score > best[1]:
            best = (i, score)
        if score >= 0.97:  # near-exact, stop at first
            break
    return best


def detect_timestamps(words, overrides, lead):
    print("[3/4] Matching spoken cues ...")
    transcript = " ".join(w[0] for w in words)
    times = {1: 0.0}
    cursor = 0
    for slide, cue in CUES.items():
        if slide in overrides:
            times[slide] = overrides[slide]
            continue
        phrases = cue if isinstance(cue, list) else [cue]
        idx, score = None, 0.0
        for phrase in phrases:
            i, sc = find_cue(words, phrase, cursor)
            if i is not None and sc > score:
                idx, score = i, sc
        if idx is None or score < MATCH_THRESHOLD:
            print(f"\nCould not find the cue for slide {slide}: \"{phrases[0]}\" (best score {score:.2f}).")
            print("Transcript heard:\n")
            print(transcript[:3000])
            print(f"\nRe-run with an explicit time, e.g.:  --set {slide}=SECONDS")
            sys.exit(1)
        times[slide] = max(0.0, words[idx][1] - lead)
        cursor = idx + 1
        print(f"      slide {slide}: matched (score {score:.2f})")
    return times


def print_timestamps(times):
    names = {1: "Title", 2: "Problem", 3: "Solution", 4: "Live Demo",
             5: "Key Features", 6: "Tech Stack", 7: "What's Next & Closing"}
    print("\nDetected slide start times")
    print("--------------------------")
    for s in sorted(times):
        t = times[s]
        print(f"  Slide {s}  {int(t // 60)}:{t % 60:05.2f}  ({t:7.2f}s)  {names[s]}")
    print("  Tweak any of them with e.g.  --set 4=61.5\n")
    ordered = [times[s] for s in sorted(times)]
    if ordered != sorted(ordered):
        print("WARNING: timestamps are not in increasing order. Check the cues or use --set.")


# --------------------------------------------------------------------------- recording
def record_slides(tmp, times, total):
    from playwright.sync_api import sync_playwright
    print("[4/4] Recording slides in headless Chromium at 1920x1080 ...")
    video_dir = tmp / "video"
    with sync_playwright() as p:
        browser = p.chromium.launch(headless=True)
        context = browser.new_context(
            viewport={"width": WIDTH, "height": HEIGHT},
            record_video_dir=str(video_dir),
            record_video_size={"width": WIDTH, "height": HEIGHT},
        )
        page = context.new_page()
        created = time.perf_counter()
        page.goto(PRESENTATION.as_uri(), wait_until="load")
        # Give the live-app background iframe on slide 1 time to render.
        try:
            page.wait_for_function(
                "() => document.getElementById('bgFrame') && document.getElementById('bgFrame').src", timeout=5000)
            page.frame_locator("#bgFrame").locator("body").wait_for(timeout=20000)
        except Exception:
            pass
        page.wait_for_timeout(3000)
        page.mouse.click(5, 5)  # make sure the page (not an iframe) has keyboard focus

        t0 = time.perf_counter()
        offset = t0 - created  # how much video precedes the timeline start
        for slide in range(2, 8):
            target = t0 + times[slide]
            wait = target - time.perf_counter()
            if wait > 0:
                time.sleep(wait)
            page.keyboard.press("ArrowRight")
        end = t0 + total + 0.5
        wait = end - time.perf_counter()
        if wait > 0:
            time.sleep(wait)
        context.close()
        browser.close()

    webms = list(video_dir.glob("*.webm"))
    if not webms:
        print("Playwright produced no video file.")
        sys.exit(1)
    return webms[0], offset


# --------------------------------------------------------------------------- merge
def merge(webm, offset, wav, total):
    print("Merging video + audio into deenion-pitch.mp4 ...")
    run([
        "ffmpeg", "-y",
        "-ss", f"{offset:.3f}", "-i", str(webm),
        "-i", str(wav),
        "-map", "0:v:0", "-map", "1:a:0",
        "-vf", f"scale={WIDTH}:{HEIGHT}:flags=lanczos,fps=30,format=yuv420p",
        "-c:v", "libx264", "-preset", "medium", "-crf", "18",
        "-c:a", "aac", "-b:a", "192k",
        "-t", f"{total:.3f}",
        "-movflags", "+faststart",
        str(OUTPUT),
    ])


# --------------------------------------------------------------------------- main
def main():
    ap = argparse.ArgumentParser(description="Build deenion-pitch.mp4")
    ap.add_argument("--model", default="small", help="faster-whisper model: tiny, base, small, medium, large-v3 (default: small)")
    ap.add_argument("--set", action="append", default=[], metavar="SLIDE=SECONDS",
                    help="override a slide start time, e.g. --set 4=61.5 (repeatable)")
    ap.add_argument("--lead", type=float, default=0.0,
                    help="switch slides this many seconds BEFORE the cue is spoken (default 0)")
    ap.add_argument("--dry-run", action="store_true", help="only detect and print timestamps")
    args = ap.parse_args()

    overrides = {}
    for item in args.set:
        try:
            s, t = item.split("=")
            overrides[int(s)] = float(t)
        except ValueError:
            ap.error(f"bad --set value: {item} (use SLIDE=SECONDS)")

    check_requirements()

    with tempfile.TemporaryDirectory(prefix="deenion-pitch-") as tmp_name:
        tmp = Path(tmp_name)
        wav = extract_audio(tmp)
        total = audio_duration(wav)
        words = transcribe(wav, args.model)
        times = detect_timestamps(words, overrides, args.lead)
        print_timestamps(times)
        if args.dry_run:
            return
        webm, offset = record_slides(tmp, times, total)
        merge(webm, offset, wav, total)

    print(f"\nDone: {OUTPUT}  ({total:.1f}s, 1920x1080, H.264 + AAC)")


if __name__ == "__main__":
    main()
