"""Generate the Word of the Day pronunciation clips in assets/words/.

The voice is the Gronings VITS model bartelds/gos_tts (Apache-2.0,
https://huggingface.co/bartelds/gos_tts), speaker 1 of 3, which its training
data labels "Hoogelaandsters" (the Hogeland). It is a computer voice: have a
Gronings speaker listen to a new clip before it ships.

Setup (one-off, outside the repo; ESPnet 202402 needs Python 3.11 or older):
    python -m venv tts-venv
    tts-venv/Scripts/python -m pip install torch==2.2.2 torchaudio==2.2.2 \
        --index-url https://download.pytorch.org/whl/cpu
    tts-venv/Scripts/python -m pip install --no-deps espnet==202402
    then the modules ESPnet's tts_inference imports (numpy<2, scipy, librosa,
    soundfile, PyYAML, typeguard==2.13.3, ...) until it imports cleanly.
    Download config.yaml, train.total_count.ave.pth and
    tts_stats_raw_char/train/feats_stats.npz from the model repo, keeping its
    exp/ layout. ffmpeg must be on PATH.

Run:
    tts-venv/Scripts/python -I scripts/word-audio.py <model exp/ dir> [word-id ...]

With no ids it writes a clip for every word in js/words.js that has none yet.
Set `audio: true` on the word's entry once its clip is in.
"""
import os
import re
import subprocess
import sys
import tempfile

import numpy as np
import soundfile as sf
import torch
import yaml

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
OUT = os.path.join(ROOT, "assets", "words")
SPEAKER = 1  # utt2sid numbers the sorted speaker names from 1: Hoogelaandsters

# The checkpoint is a pickle: refuse anything in it that is not plain tensors.
_load = torch.load
torch.load = lambda *a, **k: _load(*a, **{**k, "weights_only": True})
from espnet2.bin.tts_inference import Text2Speech  # noqa: E402


def words():
    src = open(os.path.join(ROOT, "js", "words.js"), encoding="utf-8").read()
    pairs = re.findall(r"id: '([^']+)',(?:\s+\w+: [^\n]*\n)*?\s+word: (['\"])(.+?)\2,", src)
    return {wid: text for wid, _, text in pairs}


def spoken(text):
    # The model knows lower-case letters only, and was trained on sentences.
    text = text.lower()
    return text if text[-1] in ".?!" else text + "."


def main(exp_dir, ids):
    with open(os.path.join(exp_dir, "tts_vits", "config.yaml"), encoding="utf-8") as f:
        cfg = yaml.safe_load(f)
    cfg["normalize_conf"]["stats_file"] = os.path.join(exp_dir, "tts_stats_raw_char", "train", "feats_stats.npz")
    cfg["init_param"] = []
    tmp = tempfile.mkdtemp()
    cfg_path = os.path.join(tmp, "config.yaml")
    with open(cfg_path, "w", encoding="utf-8") as f:
        yaml.safe_dump(cfg, f, allow_unicode=True)

    tts = Text2Speech(
        train_config=cfg_path,
        model_file=os.path.join(exp_dir, "tts_vits", "train.total_count.ave.pth"),
        device="cpu", noise_scale=0.333, noise_scale_dur=0.333, always_fix_seed=True, seed=7,
    )
    all_words = words()
    todo = ids or [w for w in all_words if not os.path.exists(os.path.join(OUT, f"{w}.mp3"))]
    os.makedirs(OUT, exist_ok=True)
    for wid in todo:
        wav = tts(spoken(all_words[wid]), sids=np.array([SPEAKER]))["wav"].numpy()
        raw = os.path.join(tmp, f"{wid}.wav")
        sf.write(raw, wav, tts.fs)
        # Trim the silence at both ends, even out loudness, mono 64 kbit/s MP3
        # (plays everywhere, Safari included), and no metadata.
        trim = "silenceremove=start_periods=1:start_threshold=-45dB"
        subprocess.run([
            "ffmpeg", "-y", "-loglevel", "error", "-i", raw,
            "-af", f"{trim},areverse,{trim},areverse,loudnorm=I=-16:TP=-1.5,adelay=60,apad=pad_dur=0.1",
            "-ar", "22050", "-ac", "1", "-b:a", "64k", "-map_metadata", "-1",
            os.path.join(OUT, f"{wid}.mp3"),
        ], check=True)
        print(f"{wid:14s} {spoken(all_words[wid])}", flush=True)


if __name__ == "__main__":
    if len(sys.argv) < 2:
        sys.exit(__doc__)
    main(sys.argv[1], sys.argv[2:])
