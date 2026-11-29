<p align="center">
  <img src="logo-wordmark.svg" alt="SVGStudio" width="320">
</p>

<p align="center">在线 Logo 设计与 SVG 编辑工具 · <a href="https://svgstudio.pages.dev">svgstudio.pages.dev</a></p>

## 功能

- 5000+ 分类矢量图形素材（`graphic-pro/min/`），按分类分页加载
- 文字排版、颜色方案、自定义图片导入
- 撤销 / 重做、图层顺序、对齐、镜像、锁定
- 场景预览（名片、T 恤、笔记本等），导出 PNG / JPG

## 目录结构

| 路径 | 说明 |
| --- | --- |
| `index.html` | 入口页（SEO / 分享 meta、加载层） |
| `static/js/*.prod.js` | 已编译的 Vue 2 应用（无源码，直接部署） |
| `static/css/app.css` | 原始样式 |
| `static/css/theme.css` | 设计系统变量与 UI 覆盖层（品红主色、交互状态、移动端适配） |
| `static/css/icons.css` | 内联 SVG 图标（替代缺失的 iconfont 字体） |
| `lib/canvas.lib.min.js` | Fabric.js 画布库 |
| `graphic-pro/min/<分类>/*.svg` | 素材库 |
| `db.json` | 素材索引，由 `node build-db.js` 生成 |
| `functions/logo/svg/get.js` | Cloudflare Pages Function：`/logo/svg/get?k=分类&p=页码` |
| `_headers` | 缓存与安全响应头 |
| `logo.svg` / `logo-wordmark.svg` / `favicon.svg` | 品牌标识 |

## 部署

Cloudflare Pages，连接 GitHub 自动部署：无构建命令，输出目录为仓库根目录。

新增或删除素材后重新生成索引：

```bash
node build-db.js
```

## 品牌

标志是一个品红圆角方块，里面是一条带锚点和控制柄的贝塞尔曲线，也就是矢量编辑里最基本的"钢笔路径"，代表 SVG 编辑。主色 `#D61F73`，渐变 `#F0478F → #B8125F`。
