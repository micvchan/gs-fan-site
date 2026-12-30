# -*- coding: utf-8 -*-
import io
p="theme.css"; t=io.open(p,encoding="utf-8").read()
# 1 服装条目改比例栅格
old = ".ward-item { display: flex; justify-content: space-between; gap: 12px; font-size: 13px; line-height: 1.8; }"
new = ".ward-item { display: grid; grid-template-columns: 62% 38%; gap: 12px; font-size: 13px; line-height: 1.8; }"
assert old in t; t = t.replace(old, new)
# 2 窄屏触碰行堆叠
anchor = "@media (max-width: 640px) { .date-table td:first-child { text-align: center; } .date-rate { padding: 2px 8px; font-size: 11.5px; } }"
assert anchor in t
add = anchor + "\n@media (max-width: 640px) { .skin-list-item { grid-template-columns: 1fr; gap: 1px; } .skin-q { grid-template-columns: minmax(56px, 20%) 1fr; } .ward-item { grid-template-columns: 1fr; gap: 2px; } .ward-meta { align-items: flex-start; } }"
t = t.replace(anchor, add)
io.open(p,"w",encoding="utf-8").write(t)
print("ok")
