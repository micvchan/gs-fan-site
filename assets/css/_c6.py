# -*- coding: utf-8 -*-
import io, re
t=io.open("theme.css",encoding="utf-8").read()
for pat in ("100vw","max-width","min-width","char-cont","char-body","char-page"):
    print("==",pat)
    for m in re.finditer(r"[^{}\n]*%s[^{}\n]*\{[^}]*\}"%pat, t):
        ln=t.count("\n",0,m.start())+1
        print(" ", ln, m.group(0)[:150].replace("\n"," "))
