# -*- coding: utf-8 -*-
import io
p="theme.css"; t=io.open(p,encoding="utf-8").read()
bad = "@media (max-width: 640px) { .skin-list-item { grid-template-columns: 1fr; gap: 1px; } .skin-q { grid-template-columns: minmax(56px, 20%) 1fr; } .ward-item { grid-template-columns: 1fr; gap: 2px; } .ward-meta { align-items: flex-start; } }\n"
assert bad in t
t = t.replace(bad, "")
# 百分比加 gap 会超出容器，改成 fr 比例，gap 由栅格自己吃掉
t = t.replace(".char-meta div { display: grid; grid-template-columns: 26% 74%; gap: 12px; font-size: 13px; }",
              ".char-meta div { display: grid; grid-template-columns: .351fr 1fr; gap: 12px; font-size: 13px; }")
t = t.replace(".char-meta div { font-size: 12.5px; grid-template-columns: 26% 74%; gap: 10px; }",
              ".char-meta div { font-size: 12.5px; grid-template-columns: .351fr 1fr; gap: 10px; }")
t = t.replace(".skin-list-item { display: grid; grid-template-columns: 16% 26% 1fr; gap: 2px 12px;",
              ".skin-list-item { display: grid; grid-template-columns: .276fr .448fr 1fr; gap: 2px 12px;")
t = t.replace(".ward-item { display: grid; grid-template-columns: 62% 38%; gap: 12px;",
              ".ward-item { display: grid; grid-template-columns: 1.632fr 1fr; gap: 12px;")
# 窄屏规则放到文件末尾，靠后覆盖基础规则
tail = """
/* ---------- 窄屏：触碰行与服装条目改上下堆叠 ---------- */
@media (max-width: 640px) {
  .skin-list-item { grid-template-columns: 1fr; gap: 1px; }
  .skin-when { margin-bottom: 1px; }
  .skin-q { grid-template-columns: minmax(56px, 20%) 1fr; }
  .ward-item { grid-template-columns: 1fr; gap: 2px; }
  .ward-meta { align-items: flex-start; }
}
"""
t = t.rstrip() + "\n" + tail
io.open(p,"w",encoding="utf-8").write(t)
print("ok", "1fr 堆叠块位置", t.find("窄屏：触碰行"))
