# -*- coding: utf-8 -*-
import io, re, collections
t = io.open("ryota.html", encoding="utf-8").read()
secs = re.findall(r'<h[23][^>]*>(.*?)</h[23]>', t, re.S)
print("小节:", [re.sub(r"<[^>]+>","",s).strip()[:22] for s in secs])
cls = collections.Counter(re.findall(r'class="([a-z0-9\- ]+)"', t))
print()
for k,v in cls.most_common(40): print(v, k)
