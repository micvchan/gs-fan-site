# -*- coding: utf-8 -*-
import io, re
t=io.open(r"D:\Doubao\工作\gs-fan-site\gs4\characters\ryota.html",encoding="utf-8").read()
i=t.find('<table')
print(t[i:i+300])
