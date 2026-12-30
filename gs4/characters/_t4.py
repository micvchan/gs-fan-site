# -*- coding: utf-8 -*-
import io, re
t = io.open("ryota.html", encoding="utf-8").read()
i = t.find('<table')
print(repr(t[i-200:i+260]))
print("--- 包裹层出现次数", t.count('table-wrap'), t.count('table-scroll'))
