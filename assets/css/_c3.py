# -*- coding: utf-8 -*-
import io, re
t=io.open("theme.css",encoding="utf-8").read()
for m in re.finditer(r"@media[^{]*\{", t):
    ln=t.count("\n",0,m.start())+1
    print(ln, t[m.start():m.start()+160].replace("\n"," "))
print("---- ward/meta 相关规则 ----")
for m in re.finditer(r"\.(char-meta div|skin-list-item|ward-item|ward-meta|skin-q)\s*\{[^}]*\}", t):
    ln=t.count("\n",0,m.start())+1
    print(ln, t[m.start():m.end()].replace("\n"," "))
