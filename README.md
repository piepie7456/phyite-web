# PhyitE · Physics is too Easy

[![Vue 3](https://img.shields.io/badge/Vue-3-42b883)](https://vuejs.org)
[![Vite](https://img.shields.io/badge/Vite-6-646cff)](https://vite.dev)
[![Node](https://img.shields.io/badge/Node-%E2%89%A518.17-339933)](https://nodejs.org)
[![License: PolyForm Noncommercial 1.0.0](https://img.shields.io/badge/License-PolyForm_Noncommercial_1.0.0-b8913a)](LICENSE)
[![PRs Welcome](https://img.shields.io/badge/PRs-welcome-b8913a)](CONTRIBUTING.md)

**该网站目前还不完善，由个人开发，欢迎广大开发者批评指导**

理科交互可视化主站（phyite.cn）。数学 / 物理 / 化学 / 生物 × 初中 / 高中 / 大学，用可以拖动的动画看懂每一个概念。

**纯静态网站**：无后端、无数据库、无需登录。构建产物是纯 HTML/CSS/JS，可部署到任意静态托管。

- GitHub：<https://github.com/piepie7456/phyite-web>
- Gitee：<https://gitee.com/piepie7456/phyite-web>

## 特性

- **四学科 × 三学段** 的动画浏览，可按学科、学段、关键词和标签筛选，学科和学段保存在 URL 中
- **自包含动画**：每个动画是一个独立 HTML，主站通过沙箱 iframe 嵌入，也可单独打开
- **中英双语**：界面文案、学科名称、动画标题/简介/标签全部双语，一键切换并持久化
- **纸张手稿视觉**：方格纸底纹、描线公式、胶带卡片，配色与排版见[设计系统](#设计系统)
- **零运行时依赖**（除 Vue 全家桶外）：无 UI 框架、无图表库、字体自托管，离线可用
- **生产级静态服务**：Brotli/gzip、分级缓存、CSP 等安全响应头；也可部署到任意静态托管

## 技术栈

| 层 | 选型 | 说明 |
| --- | --- | --- |
| 构建 | Vite 6 | 开发服务器 + 生产构建 |
| 框架 | Vue 3.5（`<script setup>`） | 组合式 API，JavaScript 不用 TypeScript |
| 路由 | vue-router 4 | 首页预加载，其余视图按需导入 |
| 状态 | Pinia 2 | 仅承载界面语言（zh/en） |
| 样式 | 原生 CSS | `tokens.css` 设计变量 + Scoped SFC 样式 |
| 动画 | 原生 Canvas 2D | 每个动画是零依赖的自包含 HTML |

## 快速开始

要求 Node ≥ 18.17（建议 22+）。

```bash
npm install
npm run dev          # 开发服务器 http://localhost:5173
npm run check        # 内容完整性检查（id/路径/双语文案/动画质量）
npm run build        # 先自动 check，再产出 client/dist
npm run serve        # 本地生产预览 http://127.0.0.1:3000（压缩 / 缓存 / 安全响应头）
npm run serve:lan    # 同上，但监听 0.0.0.0，供局域网或容器访问
```

`npm run build` 通过 `prebuild` 自动执行 [`scripts/check.mjs`](scripts/check.mjs)，任何内容或动画文件的错误都会阻止构建，质量建议以警告输出。

Windows 一键启动：双击 `start-site.bat`（按需构建 + 在 3000 端口起生产静态服务器 + 打开浏览器，关闭浏览器窗口后服务进程自动结束）。代码改动后重建：`start-site.bat -Build`。端口被其它程序占用时脚本会停止并提示，不会误杀无关进程。

`npm run serve` 使用仓库自带的零依赖服务器 [`scripts/serve.mjs`](scripts/serve.mjs)：Brotli/gzip、ETag、分级缓存与安全响应头。默认只监听回环地址；容器或反向代理场景用 `npm run serve:lan`（或 `--host=0.0.0.0`），不要把无 TLS 的端口直接暴露到公网。未知前端路由返回真正的 HTTP 404（仍带 SPA 壳，由 NotFoundView 渲染）并附 `noindex`。

## 项目结构

```
phyite-web/
├─ client/                    # 全部前端代码
│  ├─ index.html              # SPA 入口 HTML
│  ├─ vite.config.js          # Vite 配置（路径别名 @ → src）
│  ├─ public/                 # 原样拷贝的静态资源
│  │  ├─ animations/          # 自包含动画 HTML（按 学科/学段 存放）
│  │  ├─ fonts/               # 自托管字体分片 + fonts.css（由 fetch-fonts.mjs 生成）
│  │  ├─ logo/                # 品牌 SVG（字形已转路径，无字体依赖）
│  │  ├─ robots.txt           # 爬虫规则
│  │  ├─ sitemap.xml          # 站点地图（首页 / 探索 / 12 个合集 / 25 个可播放动画）
│  │  └─ site.webmanifest     # PWA 清单
│  └─ src/
│     ├─ main.js              # 应用入口
│     ├─ App.vue              # 布局骨架：Header / RouterView / Footer
│     ├─ router/index.js      # 路由表、参数校验（非法 id/学科/学段 → 404）
│     ├─ stores/i18n.js       # Pinia：语言状态与全部界面文案
│     ├─ utils/seo.js         # 标题/描述/canonical/Open Graph 统一写回
│     ├─ data/
│     │  ├─ taxonomy.js       # 学科与学段定义（颜色、中英文名、格言）
│     │  └─ catalog.js        # 动画目录：元数据、索引、本地化取值
│     ├─ views/               # 路由级页面：首页 / 探索 / 合集 / 播放器 / 404
│     ├─ components/          # 复用组件：头部、页脚、动画卡片
│     │  └─ deco/             # 纯装饰组件：手稿背景、学科插图
│     └─ styles/              # tokens.css 设计变量 + base.css 全局样式
├─ deploy/
│  └─ nginx.conf              # 生产 nginx 示例：TLS、HTTP/2、压缩、缓存、严格 404
├─ scripts/
│  ├─ start-site.ps1          # 一键启动脚本（校验端口 → 构建 → 生产服务器 → 开浏览器）
│  ├─ serve.mjs               # 零依赖生产静态服务器（压缩 / 缓存 / 安全 / 严格 404）
│  ├─ check.mjs               # 内容完整性检查（构建前自动执行）
│  └─ fetch-fonts.mjs         # 下载并生成分片式自托管字体
├─ start-site.bat             # 双击入口 → scripts/start-site.ps1
└─ package.json               # npm scripts 与仓库元信息
```

## 架构说明

**数据流（单一数据源）**：`client/src/data/catalog.js` 是全站内容的唯一目录。合集中的动画、搜索、标签和首页精选都由浏览器根据这份静态目录生成。添加动画时，在目录中登记条目并放入对应的 HTML 文件。

**动画沙箱**：动画是自包含 HTML，在 `<iframe sandbox="allow-scripts">` 中运行。刻意不授予 `allow-same-origin`：动画获得的是 opaque origin，即使某个动画被篡改，也无法读取主站 DOM、Cookie 或 localStorage。动画与主站之间没有 postMessage、共享状态或参数传递。`file: null` 的条目显示为「筹备中」，卡片不可点入。

**路由策略**：首页同步导入保证首屏，其余页面按路由代码分割。路由切换有淡入淡出，滚动恢复支持历史位置与锚点（减弱动效时改为瞬时跳转）；合集页和播放页动态设置标题与描述。探索页筛选状态保存在 query 中（如 `/explore?subject=physics&stage=senior`），点同一筛选项取消。服务端只对白名单路由回退 SPA，未知路径返回 404。

**元信息与 SEO**：[`utils/seo.js`](client/src/utils/seo.js) 在路由切换时统一更新 `document.title`、`meta description`、`canonical` 与 Open Graph/Twitter 卡片；`robots.txt`、`sitemap.xml` 与 `site.webmanifest` 随构建产物一起发布。

**国际化**：界面文案集中在 `stores/i18n.js` 的 `messages`；学科/学段名称在 `taxonomy.js`（`localName` 取值）；动画文案内联在 `catalog.js` 每条的 `en` 字段（`localized` 取值）。语言选择持久化到 localStorage（存储不可用时静默降级），切换时同步 `<html lang>`。

**无障碍与适配**：语义标题、表单 label、筛选按钮 `aria-pressed`、当前导航 `aria-current`、装饰元素 `aria-hidden`、全局 `:focus-visible`。头部下拉支持 Esc、焦点离开与点击外部关闭；动画滑块均有关联 `<label>`，并在 `prefers-reduced-motion` 下默认暂停、页面不可见时停止绘制。关键断点：1000 / 960 / 860 / 760 / 560px。

**质量检查**：[`scripts/check.mjs`](scripts/check.mjs) 校验 id 唯一性、subject/stage 合法性、中英文案完整性、动画文件存在性与目录规则、外部资源引用、滑块 label 关联与减弱动效/可见性处理；构建前自动运行。

## 内容目录与完成情况

当前 25 个主题，25 个可播放（单元格格式：主题总数 / 可播放数）：

| 学科 | 初中 | 高中 | 大学 | 合计 |
| --- | --- | --- | --- | --- |
| 数学 | 2 / 2 | 2 / 2 | 2 / 2 | 6 / 6 |
| 物理 | 2 / 2 | 3 / 3 | 2 / 2 | 7 / 7 |
| 化学 | 2 / 2 | 2 / 2 | 2 / 2 | 6 / 6 |
| 生物 | 2 / 2 | 2 / 2 | 2 / 2 | 6 / 6 |

权威清单见 [client/src/data/catalog.js](client/src/data/catalog.js)，每个条目带中英文标题、简介与标签。**欢迎贡献新动画**，这是本项目最有价值的贡献方式，教程见 [CONTRIBUTING.md](CONTRIBUTING.md)。

## 添加动画（速览）

1. 把自包含的 HTML 放到 `client/public/animations/<subject>/<stage>/<slug>.html`
2. 在 `client/src/data/catalog.js` 加一条记录（`file` 指向上面的路径；`featured: true` 会出现在首页精选；`file: null` 为筹备占位）

完整规范（文件命名、画布适配、无障碍要求）见 [CONTRIBUTING.md](CONTRIBUTING.md)。

## 设计系统

纸张/手稿风格：方格纸底纹、SVG 噪声、公式批注、胶带卡片、罗马数字学段。品牌资源在 `client/public/logo/`（徽标、横版组合、favicon），字形已转为路径。

| 颜色 | 值 | 用途 |
| --- | --- | --- |
| 纸张 | `#F4EFE4` | 页面背景 |
| 卡片 | `#FBF8F1` | 卡片/面板 |
| 墨 | `#1E2638` | 正文与强调 |
| 数学 · 朱砂 | `#B4472E` | 学科主色 |
| 物理 · 普鲁士蓝 | `#2D5B8A` | 学科主色 |
| 化学 · 铜绿 | `#3E7E68` | 学科主色 |
| 生物 · 紫藤 | `#7A4F8C` | 学科主色 |
| 点缀金 | `#B8913A` | 焦点/罗马数字/引号 |

全部变量定义在 [`client/src/styles/tokens.css`](client/src/styles/tokens.css)，组件一律引用变量而非硬编码色值。

字体全部自托管在 `client/public/fonts/`，不依赖 Google Fonts：Cormorant Garamond（西文展示）、Noto Serif SC（中文衬线）、Noto Sans SC（正文）、Caveat（手写批注）。CJK 按 unicode-range 分片，浏览器只加载页面用到的分片。调整字体清单见 `scripts/fetch-fonts.mjs`。

## 部署

```bash
npm run build        # 产出 client/dist
```

把 `client/dist/` 上传到任意静态托管；SPA 需要把所有路径回退到 `index.html`。自建服务器可直接用 [`deploy/nginx.conf`](deploy/nginx.conf)（TLS / HTTP2 / gzip / 缓存 / CSP / 严格 404），Cloudflare Pages 可直接使用随构建产物发布的 [`client/public/_headers`](client/public/_headers)（安全响应头、CSP 与长缓存），本地或容器内用 `npm run serve`。

对象存储 / GitHub Pages 开启 SPA 回退即可。这类托管无法自定义响应头，未知路径会以 200 返回 SPA 壳（客户端仍显示 404 页），且无法发送 CSP；主站没有内联脚本、动画已沙箱隔离，仍可正常工作。

## 性能与安全

- 路由按需加载；首屏标题字体 `<link rel="preload">` 提前加载；vue/pinia/router 与 katex 依赖独立分包，业务改动不失效长缓存；字体按 `unicode-range` 分片并 `font-display: swap`；非首屏图片懒加载。
- [`scripts/serve.mjs`](scripts/serve.mjs)：Brotli 优先 / gzip 兜底（正确解析 q 值，异步压缩不阻塞事件循环），`fonts.css` 622 KB → 31 KB；哈希资源一年 `immutable`，HTML `no-cache`，ETag/304 免正文。
- 安全：CSP、`X-Frame-Options`、`Referrer-Policy`、`Permissions-Policy`、COOP/CORP；动画 iframe 仅 `allow-scripts`，播放页以 HEAD 探测源文件避免重复下载；服务器只允许 GET/HEAD，拒绝隐藏文件与目录穿越；未知路由 404 + `noindex`；nginx 配置另带 HSTS。
- 依赖最小；无 `v-html` 注入用户输入、无动态代码执行；构建前有内容与动画质量检查（含 sitemap 与可播放清单双向核对）。

## 参与贡献

欢迎 Issue 与 PR！开始前请读 [CONTRIBUTING.md](CONTRIBUTING.md)：环境准备、添加动画的完整教程、代码约定与提交规范。

安全问题请通过 [GitHub Security Advisories](https://github.com/piepie7456/phyite-web/security/advisories/new) 私下报告。

## 许可协议

本项目以 [PolyForm Noncommercial License 1.0.0](LICENSE) 发布：可自由用于个人学习、教学科研、公益或教育机构等**非商业用途**，允许在非商业目的下修改与分发，禁止用于商业用途（分发时需保留协议及 `Required Notice` 版权声明）。

- 站点代码：PolyForm Noncommercial License 1.0.0（`PolyForm-Noncommercial-1.0.0`）
- 品牌字形：Cormorant Garamond，SIL Open Font License
- 自托管字体：Caveat / Cormorant Garamond / Noto Sans SC / Noto Serif SC，均为 SIL Open Font License 1.1
