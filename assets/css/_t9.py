# -*- coding: utf-8 -*-
import io, re
t = io.open("theme.css", encoding="utf-8").read().split("\n")
want = ("wiki-entry", "char-meta", "skin-", "ward-", "date-", "wiki-list", "char-spoiler", "char-cont")
for i,l in enumerate(t,1):
    if any(w in l for w in want) and ("{" in l or l.strip().startswith(".")):
        print(i, l[:200])
