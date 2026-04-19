# Tricia Slides Toolkit

小红书视频配套 HTML Slides 工具库，配合 Claude Code 使用。

包含：8 套暗色主题系统、10 个可复用动效组件、Premium 视觉素材（App Icon/Neon Glow/自定义 SVG 插图）、可视化 Slide 编辑器。

**在线预览（无需下载）：**
- [🎬 动效组件库](https://xiaonizhou-crypto.github.io/tricia-slides-toolkit/demos/interactions-demo.html)
- [🎨 8套主题展示](https://xiaonizhou-crypto.github.io/tricia-slides-toolkit/demos/premium-themes-demo.html)
- [✨ Premium 视觉素材](https://xiaonizhou-crypto.github.io/tricia-slides-toolkit/demos/premium-visuals-demo.html)
- [🖊 可视化编辑器](https://xiaonizhou-crypto.github.io/tricia-slides-toolkit/slide-editor.html)

---

## 文件说明

| 文件 | 功能 |
|------|------|
| `demos/interactions-demo.html` | 10 个动效组件展示（数字滚动、进度条、3D 翻转、打字机等） |
| `demos/premium-themes-demo.html` | 8 套暗色主题展示（深海蓝/暗紫/黄橙/薄荷/雾霾紫/玫瑰/莫兰迪/撞色） |
| `demos/premium-visuals-demo.html` | Premium 视觉系统（6 种 Emoji 容器 + 8 套自定义 SVG 插图） |
| `demos/stripe-demo.html` | Stripe 风格参考 Demo |
| `demos/linear-demo.html` | Linear 风格参考 Demo |
| `slide-editor.html` | 可视化 Slide 编辑器（点文字直接改，Ctrl+S 导出） |
| `edit-kit.js` | 通用编辑套件（嵌入任意 HTML，按 E 进入编辑模式） |
| `DESIGN-LIBRARY.md` | 5 套风格 + 10 个动效组件速查手册 |

---

## 用法

**直接用 Demo 文件：**

下载后用浏览器打开，不需要安装任何东西。

```bash
# 克隆整个库
git clone https://github.com/xiaonizhou-crypto/tricia-slides-toolkit.git

# 打开任意 demo
open demos/interactions-demo.html
open demos/premium-themes-demo.html
open slide-editor.html
```

**把 edit-kit 嵌入你自己的 HTML：**

在任意 HTML 的 `</body>` 前加入 `edit-kit.js` 的完整内容，之后按 `E` 即可进入编辑模式。

---

## 主题速查

| # | 主题名 | 底色 | 强调色 | 适合内容 |
|---|--------|------|--------|----------|
| 1 | 深海蓝 | `#0C1120` | `#3A82FF` + `#7C3AED` | AI · 科技 · 数据 |
| 2 | 暗紫星云 | `#0F0A1A` | `#8B5CF6` + `#E879F9` | 创意 · 炸裂封面 |
| 3 | 暖炭黄橙 | `#111111` | `#FFD600` + `#FF5F1F` | 干货 · 数据对比 |
| 4 | 薄荷深绿 | `#091510` | `#34D399` + `#6EE7B7` | 效率 · 成长 |
| 5 | 雾霾淡紫 | `#1C1928` | `#C4B5FD` + `#818CF8` | 时尚 · Lifestyle |
| 6 | 深玫珊瑚 | `#180E13` | `#F43F5E` + `#FB923C` | 职场 · 情感 |
| 7 | 莫兰迪灰绿 | `#141A1E` | `#7FBFAA` + `#94A3B8` | 极简 · 高端 |
| 8 | 撞色海报 | 深色+暖色分割 | `#FFD600` / `#FF5F1F` | 封面 · 高传播 |

---

## 动效组件

| 组件 | 触发方式 | 适用场景 |
|------|---------|----------|
| 数字滚动计数器 | JS + easeOutQuart | 数据展示页 |
| 进度条（4 种） | CSS transition | 完成度 · 对比 |
| 3D 翻转卡片 | click | 问答 · 前后对比 |
| 打字机效果 | JS 逐字 | 代码演示 · 引用 |
| 渐变背景呼吸 | CSS animation | 封面 · 背景装饰 |
| 卡片错位入场 | IntersectionObserver | 列举要点 |
| Hover 放大发光 | CSS hover | 可点击元素 |
| 环形图 | SVG stroke-dashoffset | 多维度数据 |
| Glitch 故障文字 | CSS pseudo | 科技感标题 |
| 悬停对比展开 | CSS flex hover | Before/After |

---

## Premium 视觉系统

**Emoji 六种容器处理**（让 emoji 看起来不廉价）：

- **App Icon** — iOS 渐变磁贴，内部高光 + 彩色投影
- **Neon Glow** — `drop-shadow` 双层发光，暗色专属
- **Glass Badge** — emoji + 文字的玻璃胶囊
- **Gradient Ring** — 旋转渐变光圈（`@property + conic-gradient`）
- **Ambient Circle** — 柔和环境光晕圆
- **Frosted Hex** — 磨砂六边形，hover 旋转

**8 套自定义 SVG 插图**：AI 机器人 · 智能大脑 · 发射火箭 · 数据流转 · 省钱闪电 · 策略棋子 · 灵光灯泡 · 增长曲线

---

## 关于背景技术

所有效果均为纯 CSS/SVG/JS，无外部依赖，单 HTML 文件可独立运行。

主要技术来源：
- Grain 纹理：[ibelick.com](https://ibelick.com/blog/create-grainy-backgrounds-with-css)
- Aurora/Glow：Vercel · Stripe 公开设计规范
- Border Beam：CSS `@property` + `conic-gradient`
- 缓动曲线：`cubic-bezier(0.16, 1, 0.3, 1)` (easeOutExpo)

---

## 配合 Claude Code 使用

这套工具库是配合 Claude Code 的 `/xhs-video` 命令使用的。该命令会自动选择主题、生成 slides、嵌入 edit-kit。

命令不在本 repo 内（属于个人 Claude Code 配置），感兴趣可以参考 `DESIGN-LIBRARY.md` 自行搭建。

---

Made with Claude Code · Tricia Notes
