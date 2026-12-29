# -*- coding: utf-8 -*-
"""重新生成站点衬线子集 woff2（regular 500 / bold 700）。

用法：
    Python314 python tools/make-fonts.py

依赖 fonttools 与 brotli；源字体为本机 Noto Serif SC 可变字体。
页面新增汉字、假名或标点后，重跑一次本脚本，再提交 assets/fonts/ 下的 woff2。
"""
import os
import re
import subprocess
import sys

from fontTools.ttLib import TTFont

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SRC = r"C:\Windows\Fonts\NotoSerifSC-VF.ttf"
FONTS = os.path.join(ROOT, "assets", "fonts")
TMP = os.path.join(os.environ.get("TEMP", FONTS), "gs-serif-inst")
WEIGHTS = {"regular": 500, "bold": 700}

PUNCT = "·、。，：；（）《》「」『』！？—…・　"


def collect_chars():
    chars = {chr(c) for c in range(0x20, 0x7F)}
    for dirpath, _, files in os.walk(ROOT):
        for f in files:
            if not f.lower().endswith(".html"):
                continue
            text = open(os.path.join(dirpath, f), encoding="utf-8").read()
            text = re.sub(r"<!--.*?-->", "", text, flags=re.S)
            text = re.sub(r"<(script|style).*?</\1>", "", text, flags=re.S)
            text = re.sub(r"<[^>]+>", "", text)
            for ch in text:
                if ord(ch) > 0x7E:
                    chars.add(ch)
    for ch in PUNCT:
        chars.add(ch)
    return sorted(chars, key=lambda c: ord(c))


def main():
    chars = collect_chars()
    os.makedirs(TMP, exist_ok=True)
    chars_file = os.path.join(TMP, "chars.txt")
    open(chars_file, "w", encoding="utf-8").write("\n".join(chars))

    for name, weight in WEIGHTS.items():
        inst = os.path.join(TMP, "inst-%s.ttf" % name)
        out = os.path.join(FONTS, "gs-serif-%s.woff2" % name)
        subprocess.run(
            [sys.executable, "-m", "fontTools.varLib.instancer", SRC,
             "wght=%d" % weight, "-o", inst],
            check=True,
        )
        subprocess.run(
            [sys.executable, "-m", "fontTools.subset", inst,
             "--text-file=" + chars_file,
             "--flavor=woff2",
             "--output-file=" + out,
             "--layout-features=*",
             "--no-hinting",
             "--desubroutinize"],
            check=True,
        )
        print("wrote", out)

    for name in WEIGHTS:
        ft = TTFont(os.path.join(FONTS, "gs-serif-%s.woff2" % name))
        cmap = ft.getBestCmap()
        missing = [c for c in chars if ord(c) not in cmap]
        print(name, "glyphs", len(cmap), "missing", len(missing))


if __name__ == "__main__":
    main()
