# -*- coding: utf-8 -*-
import io
p="theme.css"; t=io.open(p,encoding="utf-8").read()
old=".date-table td:first-child { white-space: nowrap; text-align: center; }\n"
print("出现", t.count(old))
t=t.replace(old,"",1)
io.open(p,"w",encoding="utf-8").write(t)
print("剩余", t.count(".date-table td:first-child"))
