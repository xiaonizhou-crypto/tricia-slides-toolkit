# Tricia Notes — Design Library

5 套设计系统 + 10 个交互组件。做内容时直接告诉 Claude "用 [风格名]"即可。

---

## 风格速查表

| 风格 | 关键词 | 底色 | 主色 | 字体 | 适合 |
|------|--------|------|------|------|------|
| **Parchment** | 羊皮纸、编辑感 | #F4EFE6 | #C2410C terracotta | PingFang SC | 图文画布、长内容 |
| **Clean Typography** | 极简白、专业 | #FAFBFC | #0D9488 teal | PingFang SC | 教程、深度洞察 |
| **Bold** | 大字黑白、视频 | #1A1A1A | #FFD600 / #FF5F1F | Archivo Black + Space Grotesk | 视频slides、口播 |
| **Stripe** | 紫色渐变、高端 | #0A2540 | #635BFF + #00D4AA | Inter 300/700 | 金融、API、SaaS |
| **Linear** | 极暗极简、精确 | #000000 | #5E6AD2 | Inter 500 + JetBrains Mono | 开发工具、效率类 |

---

## 1. Parchment 羊皮纸

```
底色: #F4EFE6
顶条: 6px solid #1C1917
强调: #C2410C (terracotta)
链接: #1D4ED8
成功: #166534
卡片: #FFFDF8, border #E5DDD0
正文: PingFang SC, 15px, #1C1917
标题: 24-32px, 800
Footer: "Tricia Notes" 左 / "XX/YY" 右
```

**用法**：信息型图文、画布长页面、编辑感内容
**Demo**：现有模板 `/xhs-harness/`, `/xhs-feishu-post/`

---

## 2. Clean Typography 极简白

```
底色: #FAFBFC
顶条: 4px gradient(90deg, #0D9488, #14B8A6)
强调: #0D9488 (teal)
正文: #334155
卡片: #FFFFFF, border #E2E8F0
shadow: 0 2px 16px rgba(0,0,0,0.05)
标题左线: 4px solid #0D9488
正文: 38px, PingFang SC
页码: 22px, #CCC, 右下角
```

**用法**：教程、深度洞察图文、信息密度高的内容
**Demo**：`/xhs-hermes/`

---

## 3. Bold 视频 Slides

```
画布: 430×538, body #1A1A1A
slide: #FFFFFF, border-radius:6px
顶条: 5px, 可选色: #111(默认) / gradient(#FFD600,#FF5F1F) / gradient(#A855F7,#6366F1)

配色:
  主文字: #111111
  强调黄: #FFD600
  强调橙: #FF5F1F
  强调紫: #A855F7 (可选)
  暗色块: #111111

字体:
  Display: Archivo Black, 38-46px
  Body: Space Grotesk, 13px, 400-600
  
高亮: .hl { background:#FFD600; padding:1px 6px }
暗卡: .dark-card { background:#111; color:#FFF }

交互:
  Reveal: .r { opacity:0 → 1, translateY(8px → 0) }
  点击翻页 / 空格reveal / 箭头导航
  截图: ?slide=N (URL param)
```

**用法**：视频口播配套slides，每页一个重点
**Demo**：`/advisor-slides/`, `/ai-concepts-slides/`

---

## 4. Stripe 紫色渐变

```
底色:
  暗色区: #0A2540
  亮色区: #F6F9FC
  渐变: linear-gradient(135deg, #0A2540, #1B1B5E, #635BFF)

配色:
  Blurple: #635BFF (主色)
  Dark Navy: #0A2540
  Cyan: #00D4AA (辅助)
  Light Blue: #80E9FF
  正文深: #425466
  边框: #E3E8EE

字体: Inter
  标题: 700, 36-42px, letter-spacing:-0.03em
  正文轻: 300, 24px (Stripe 签名)
  Body: 400, 14px
  Label: 600, 11px, uppercase, spacing:0.12em

特色组件:
  Glass card: rgba(255,255,255,0.08), border rgba(255,255,255,0.1), backdrop-filter:blur(10px)
  Gradient card: rgba(#635BFF,0.15) → rgba(#00D4AA,0.1)
  Gradient text: background-clip:text
  Floating orb: 模糊光球动画 (blur:60px, float 8s infinite)
  Stripe lines: repeating-linear-gradient -45deg 装饰条纹

按钮:
  Primary: #635BFF, hover #7A73FF
  Outline: transparent, border rgba(255,255,255,0.25)
  
Tag: border-radius:20px, 小药丸
```

**用法**：金融科技、API 产品、付费工具、高端 SaaS
**Demo**：`/design-library/demos/stripe-demo.html`

---

## 5. Linear 极简暗色

```
表面层级 (由暗到亮):
  Void: #000000
  Surface: #0A0A0A
  Elevated: #111111
  Card: #151515
  Border: #1F1F1F
  Hover border: #2A2A2A

配色:
  主色: #5E6AD2 (唯一)
  绿: #4ADE80 (done/success)
  橙: #F59E0B (progress/warning)
  红: #EF4444 (urgent/error)
  文字: #E8E8E8
  次要: #8A8F98
  暗淡: #555
  最暗: #333

字体:
  正文: Inter 400-500, 14px
  标题: Inter 500, 24-36px, letter-spacing:-0.03em
  代码: JetBrains Mono 400, 12px

Glow line: height:1px, gradient(transparent → #5E6AD2 → transparent)
Glow dot: 4px circle, #5E6AD2, box-shadow:0 0 12px rgba
Command palette: #151515, border #2A2A2A, shadow 0 16px 48px rgba(0,0,0,0.5)
Keyboard hint: .kbd { min-width:22px, #151515, border #2A2A2A, JetBrains Mono 10px }
Issue row: border-bottom:1px solid #1A1A1A, status circle + ID + title + priority

Motion: 150ms ease (极短极锐)
Blur reveal: filter:blur(4px) → blur(0)

深度来源: 只靠 1px border，不用 shadow
```

**用法**：开发工具、项目管理、效率类产品、暗色 dashboard
**Demo**：`/design-library/demos/linear-demo.html`

---

## 交互组件库

所有组件跨风格通用，只需换颜色。

| # | 组件 | CSS/JS | 适合场景 |
|---|------|--------|----------|
| 01 | **Number Counter** | requestAnimationFrame + easeOutCubic | 数据页、统计展示 |
| 02 | **Progress Bar** | width transition 1.5s, 4种样式(gradient/solid/green/striped) | 完成度、对比 |
| 03 | **Card Flip 3D** | perspective:600px + rotateY(180deg) | 翻转揭秘、对比 |
| 04 | **Typewriter** | char-by-char + cursor blink | 代码演示、AI输出 |
| 05 | **Gradient Shift** | background-size:400% + animation 6s | 背景装饰、hero |
| 06 | **Staggered Entry** | translateY + scale + transition-delay per card | 卡片组出场 |
| 07 | **Hover Scale + Glow** | scale(1.05) + box-shadow glow | 按钮、可点击元素 |
| 08 | **Ring/Donut Chart** | SVG circle stroke-dashoffset | 百分比展示 |
| 09 | **Glitch Text** | clip-path + pseudo-element offset | 科技感标题 |
| 10 | **Hover Comparison** | flex:1 → 1.5 on hover | Before/After 对比 |

**Demo**：`/design-library/demos/interactions-demo.html`

### 核心动效代码（复制即用）

```javascript
// Number Counter
function animateNumber(el, from, to, dur, fmt) {
  const start = performance.now();
  function tick(now) {
    const t = Math.min((now - start) / dur, 1);
    const ease = 1 - Math.pow(1 - t, 3);
    el.textContent = fmt(from + (to - from) * ease);
    if (t < 1) requestAnimationFrame(tick);
  }
  requestAnimationFrame(tick);
}
// 用法: animateNumber(el, 0, 2847, 1500, v => Math.round(v).toLocaleString())
```

```css
/* Reveal (通用) */
.r { opacity:0; transform:translateY(8px); transition:opacity 0.4s ease, transform 0.4s ease; }
.r.on { opacity:1; transform:none; }

/* Blur Reveal (Linear 风格) */
.r-blur { opacity:0; filter:blur(4px); transition:opacity 0.5s, filter 0.5s; }
.r-blur.on { opacity:1; filter:none; }

/* Scale Reveal (Stripe 风格) */
.r-scale { opacity:0; transform:scale(0.9); transition:opacity 0.5s, transform 0.5s; }
.r-scale.on { opacity:1; transform:none; }

/* Stagger: 给每个 card 加 transition-delay:0.1s * i */
```

---

## 用法

对 Claude 说：

- "用 **Stripe 风格**做一个 API 产品介绍的 slides"
- "用 **Linear 风格**做一个项目进度 dashboard"
- "**Bold** slides，加上 **数字滚动** 和 **进度条** 动效"
- "做一个**羊皮纸**画布，用 **卡片翻转** 组件展示对比"
- "**Clean Typography** 教程，结尾用 **环形图** 展示完成度"

---

## 文件目录

```
design-library/
├── DESIGN-LIBRARY.md          ← 你在这里
└── demos/
    ├── stripe-demo.html       ← Stripe 风格完整 demo (6 slides)
    ├── linear-demo.html       ← Linear 风格完整 demo (6 slides)
    └── interactions-demo.html ← 10 个交互组件 demo (可滚动)
```
