# 心跳回忆 GS 同人站 · GS FAN ATLAS

《心跳回忆 Girl's Side》GS1–GS4 的个人同人站，纯静态页面，托管在 GitHub Pages。

- 线上地址：<https://micvchan.github.io/gs-fan-site/>
- 作者：micvchan
- 性质：非官方粉丝站，不作商业用途

## 结构

```
/
├── index.html          首页：四系列入口 + 资料馆 / 创作归档入口
├── gs1/index.html      GS1 · 幸运草（绿 #4b8b3b）
├── gs2/index.html      GS2 · 海螺（蓝 #16688f）
├── gs3/index.html      GS3 · 樱草（粉 #c0557e）
├── gs4/index.html      GS4 · 风车（橙 #dd8a2c）
├── archive/index.html  资料馆：六柜，按系列筛选 + 搜索
├── creation/index.html 创作归档：四卷，按系列筛选
├── assets/
│   ├── css/theme.css   四套主题变量 + 全部样式
│   ├── js/site.js      明暗切换 / 阅读进度 / 入场动画 / 锚点高亮 / 目录弹层
│   └── favicon.svg
├── .nojekyll           让 GitHub Pages 不跑 Jekyll
└── README.md
```

## 技术栈

- **Bootstrap 5.3.3**（jsDelivr CDN）：只取栅格、Modal、Offcanvas 等组件
- **原生 JS**：无框架、无构建、无 npm 依赖
- **自绘 SVG**：四叶草 / 海螺 / 樱草 / 风车及全部图标
- 主题色由 `assets/css/theme.css` 顶部的 CSS 变量控制，按 `<body data-series="gs1">` 切换
- 明暗模式写在 `<html data-mode="dark">`，选择记在 `localStorage`

## 改内容

- **换主题色**：改 `theme.css` 里对应 `body[data-series="..."]` 的变量块；暗色在同名 `html[data-mode="dark"] body[...]` 块
- **加目录条目**：在系列页复制一个 `.toc-card`，改 `data-toc` / `data-toc-desc` / `data-toc-plan`
- **加资料条目**：在 `archive/index.html` 对应柜子里复制一个 `.cab-row`，`data-series` 填系列，链接指向具体页
- **加作品**：在 `creation/index.html` 对应 `.vol-block` 里复制一个 `.work-card`
- 新增系列页时，导航（桌面 + offcanvas）和页脚的链接要一起补

## 部署

仓库推送到 `main` 后，在 Settings → Pages 里选 `main` 分支根目录即可。

```bash
git add -A
git commit -m "更新内容"
git push
```

## 声明

《心跳回忆 Girl's Side》系列角色与设定版权归 KONAMI 所有。站内不放游戏原始素材（CG、立绘、语音、游戏内文件），图形均为自制。
