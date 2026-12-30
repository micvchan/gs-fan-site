# 心跳回忆 GS 同人站 · GS FAN ATLAS

《心跳回忆 Girl's Side》GS1–GS4 的个人同人站，纯静态页面，托管在 GitHub Pages。

- 线上地址：<https://micvchan.github.io/gs-fan-site/>
- 作者：micvchan
- 性质：非官方粉丝站，不作商业用途

## 结构

```
/
├── index.html           首页：主视觉 + 四册整幅入口 + 资料馆 / 创作归档
├── gs1/index.html       GS1 · 四叶草（绿 #5e9c3f）
├── gs2/index.html       GS2 · 海螺（蓝 #1d6f9c）
├── gs3/index.html       GS3 · 樱草（粉 #cf5a86）
├── gs4/index.html       GS4 · 风车（橙 #e8830f）
├── archive/index.html   资料馆：六柜，悬停展开柜内分区
├── creation/index.html  创作归档：四卷 × 连载 / 短篇 / 未采用稿
├── assets/
│   ├── css/theme.css    四套主题变量 + 全部样式
│   ├── js/site.js       明暗切换 / 阅读进度 / 入场 / 锚点高亮 / 筛选
│   ├── fonts/           自托管衬线子集 woff2（500 / 700）+ OFL 许可证
│   └── favicon.svg
├── tools/make-fonts.py  重新生成字体子集（页面新增用字后重跑）
├── .nojekyll            让 GitHub Pages 不跑 Jekyll
└── README.md
```

## 技术栈

- **Bootstrap 5.3.3**（jsDelivr CDN）：只取 Offcanvas 等组件与少量工具类
- **原生 JS**：无框架、无构建、无 npm 依赖
- **自绘 SVG**：四叶草 / 海螺 / 樱草 / 风车及全部图标，海螺由参数化螺旋生成
- **自托管衬线字体**：`assets/fonts/` 内是 Noto Serif SC 的子集 woff2（常规 500、粗体 700），手机与电脑加载同一套，不依赖设备本地字体；未收录的字再回退系统衬线
- 主题色由 `assets/css/theme.css` 顶部的 CSS 变量控制，按 `<body data-series="gs1">` 切换
- 淡色底 `--accent-soft` 由 `color-mix()` 从主题色自动派生，暗色下自动变深
- 明暗模式写在 `<html data-mode="dark">`，选择记在 `localStorage`

## 改内容

- **换主题色**：改 `theme.css` 里对应 `body[data-series="..."]` 的 `--accent` / `--accent-deep`；淡色底不用手填
- **加目录条目**：在系列页对应 `.toc` 里复制一行 `.toc-row`，改 `.no` 与 `.nm`
- **加资料柜**：在 `archive/index.html` 里复制一个 `.case`，`.case-main` 写柜名与英文，`.case-sub` 放分区标签
- **加作品**：在 `creation/index.html` 对应 `.vol` 里把 `.vol-item` 的 `—` 换成标题 + 链接
- **新增用字**：页面出现子集没收录的汉字、假名或标点时，跑 `tools/make-fonts.py` 重新生成 woff2，一并提交
- 新增页面时，桌面导航、offcanvas 菜单、页脚三处链接要一起补

## 约会对话表口径

- 评级六档加一档：◎ 最契合、○ 合拍、△ 勉强、▼ 印象差、× 最糟、XX 更糟一档、★ 好感喜欢以上才出的特别台词
- 表格固定三列：评级 / 日文原句 / 中文意思；带 ※ 的选项后面跟着触发条件，例如（※运动 40 以上）
- 数据源以 mono-iki 各作的日期页为主，silver-intention 与 atwiki 交叉核对；抓不到三选一表的角色只写一条事实说明，不编台词
- 源站不给具体好感加减点数，页面也就不写点数，档位判定以实机为准

## 生成流程

页面由仓库外的生成器出图（`D:\Doubao\工作\_tmp\generate.py`），生成完必须再跑一遍后处理，否则表格固定列宽和角色页 CG 图鉴块会被盖掉。

```
cd D:\Doubao\工作\_tmp
python _build.py          # 生成 + 后处理，可带卷名只跑某卷
python _postfix.py        # 只补后处理，幂等，可反复跑
```

- `_postfix.py` 干两件事：给全站表格补 `table-layout: fixed` 与 `<colgroup>`，按表头签名套统一的列宽比例；把四卷角色页的 CG 区块换成按图鉴格排的表格。
- 只跑 `generate.py` 不跑后处理，页面会退回自动布局，CG 块也会变回旧样子。重新生成后记得看一眼页面里有没有 `colgroup`。
- `_postfix.py` 还会按角色类型裁剪栏位（`_tmp/role_fields.py`）：非攻略角色不留「触摸互动」「约会地点与对话选择」，「告白条件与朋友情报」改称「朋友情报」，校方档案表「学年」槽换「年龄」，CG 图鉴统一排在最后一块。
- 页面里的 `theme.css?v=` 版本戳由后处理统一改写，改了 CSS 就重跑一次，破浏览器缓存。

## 部署

仓库推送到 `main` 后，Pages 会按 `main` 分支根目录自动构建。

```bash
git add -A
git commit -m "更新内容"
git push
```

## 声明

《心跳回忆 Girl's Side》系列角色与设定版权归 KONAMI 所有。站内不放游戏原始素材（CG、立绘、语音、数据文件），图形均为自制。
