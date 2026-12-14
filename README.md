# PhyitE · Physics is too Easy

[![Vue 3](https://img.shields.io/badge/Vue-3.5-42b883)](https://vuejs.org)
[![Vite](https://img.shields.io/badge/Vite-6-646cff)](https://vite.dev)
[![Node](https://img.shields.io/badge/Node-%E2%89%A518.17-339933)](https://nodejs.org)
[![License: PolyForm Noncommercial 1.0.0](https://img.shields.io/badge/License-PolyForm_Noncommercial_1.0.0-b8913a)](LICENSE)
[![PRs Welcome](https://img.shields.io/badge/PRs-welcome-b8913a)](CONTRIBUTING.md)

**该网站目前还不完善，由个人开发，欢迎广大开发者批评指导**

理科交互可视化主站（[phyite.cn](https://phyite.cn)）。覆盖数学 / 物理 / 化学 / 生物 × 初中 / 高中 / 大学，并包含「课外探索」专题（宇宙 / 地质 / 海洋 / 生态），用可以拖动的交互动画、三维模拟与图文专题看懂科学概念。

**纯静态网站**：无后端、无数据库、无需登录。构建产物为纯 HTML / CSS / JS 与静态媒体资源，可部署到任意静态托管或离线运行。

- GitHub：[https://github.com/piepie7456/phyite-web](https://github.com/piepie7456/phyite-web)
- Gitee：[https://gitee.com/piepie7456/phyite-web](https://gitee.com/piepie7456/phyite-web)

## 特性

- **四学科 × 三学段动画库**：按学科、学段、关键词与标签筛选交互动画，筛选条件保存在 URL query 中便于分享与返回，包含 12 个学科/学段合集页与独立播放页
- **课外探索专题（含深空「宇宙」长卷与三维太阳系）**：提供独立的「宇宙」暗色主题专题，涵盖可交互 **3D 太阳系模拟**、太阳系天体对照、行星运动定律演化图解、深空航天导航计算与哈勃星空画廊；另有地质、海洋、生态三个观察专题页
- **自包含动画与模拟沙箱**：每个学科动画是零依赖的单文件 HTML，主站通过 `<iframe sandbox="allow-scripts">` 隔离加载，也可独立窗口打开
- **公式预排版**：构建时由 KaTeX 排版目录、界面和太阳系专题中的固定公式，页面按需加载去重后的结果与样式。新增动态公式仍可按需加载 KaTeX
- **中英双语**：全部界面文案、学科/学段名称、动画元数据与课外探索专题支持中英一键切换并持久化
- **双视觉主题**：主站采用方格纸手稿视觉（纸张底纹、描线公式、胶带卡片、罗马数字学段）；宇宙专题自动切换为深空暗色主题（`.cosmos-theme`）
- **零运行时外部请求**：所有字体、AVIF/WebP 影像、SVG 与交互模拟均自托管或内联打包，离线可用
- **生产级静态服务**：配套零依赖 Node 服务、nginx 示例与 Cloudflare Pages 响应头配置，支持 Brotli/gzip、分级缓存、CSP 安全策略与严格 404

## 技术栈

| 层       | 选型                               | 说明                                                               |
| -------- | ---------------------------------- | ------------------------------------------------------------------ |
| 构建     | Vite 6                             | 开发服务器、依赖分包（`vendor` / `katex`）、WOFF2 字体过滤与生产构建 |
| 框架     | Vue 3.5（`<script setup>`）        | 组合式 API，纯 JavaScript（不使用 TypeScript）                     |
| 路由     | vue-router 4                       | 首页同步加载，其余视图按路由代码分割、按需导入                     |
| 状态     | Pinia 2                            | 仅承载界面语言状态（`zh` / `en`）                                  |
| 数学排版 | KaTeX                              | 异步按需加载，仅保留 WOFF2 字体分片                                |
| 样式     | 原生 CSS                           | `tokens.css` 设计变量、`.cosmos-theme` 暗色覆写与 Scoped SFC 样式  |
| 交互动画 | 原生 Canvas 2D                     | 每个学科动画为零依赖的自包含 HTML                                  |
| 三维模拟 | Three.js + OrbitControls            | `client/public/simulations/`（HTML + 可长期缓存的 `assets/` 脚本、贴图、字体） |

## 快速开始

要求 Node.js ≥ 18.17（建议 22+）。

```bash
npm install
npm run dev          # 开发服务器 http://localhost:5173
npm run check        # 内容完整性检查（id / 路径 / 双语文案 / 动画质量 / sitemap）
node scripts/check-orbits.mjs  # 校验等距点几何、火星视黄经变化率和两次留
npm run build        # 通过 prebuild 自动执行 check，再构建到 client/dist
npm run serve        # 本地生产预览 http://127.0.0.1:3000（压缩 / 缓存 / 安全响应头）
npm run serve:lan    # 同上，但监听 0.0.0.0，供局域网或容器访问
```

`npm run build` 会通过 `prebuild` 自动运行 [`scripts/check.mjs`](scripts/check.mjs)，任何目录配置或动画文件错误都会中止构建，质量建议会以警告输出。

### Windows 一键启动与离线分发

1. 打包前，在装有 Node.js 的电脑上运行 `start-site.bat -Build`，生成最新的 `client/dist/`。
2. 分发文件夹时保留 `start-site.bat`、`scripts/start-site.ps1`、`scripts/serve-local.cs` 与完整的 `client/dist/`（可省略 `.git` 与 `node_modules`）。
3. 在目标 Windows 10/11 电脑完整解压后双击 `start-site.bat`，脚本会调用系统自带的 PowerShell 与 .NET 编译运行 [`scripts/serve-local.cs`](scripts/serve-local.cs) 本地静态服务并打开浏览器，**无需安装 Node.js 或联网**。

启动器优先绑定 `127.0.0.1:3000`，端口被占用时自动分配空闲端口；关闭独立应用窗口即可退出服务（回退到默认浏览器时按回车停止）。

### 本地生产服务器（`scripts/serve.mjs`）

`npm run serve` 使用仓库自带的零依赖 HTTP 服务器 [`scripts/serve.mjs`](scripts/serve.mjs)：支持 Brotli/gzip 压缩、ETag/304 协商、分级缓存、分路由 CSP 与严格 404（白名单以外的前端路径返回 HTTP 404 与 `X-Robots-Tag: noindex`，仍返回 SPA 壳交由 `NotFoundView` 渲染）。默认仅监听回环地址；容器或反向代理部署请使用 `npm run serve:lan`（或 `--host=0.0.0.0`），切勿将无 TLS 的端口直接暴露到公网。

## 项目结构

```text
phyite-web/
├─ client/                           # 全部前端源码与静态资源
│  ├─ index.html                     # SPA 入口 HTML（含首屏字体 preload 与默认 Meta）
│  ├─ package.json                   # 客户端依赖（vue / vue-router / pinia / katex / vite）
│  ├─ vite.config.js                 # Vite 配置（@ 别名、KaTeX WOFF2 过滤、vendor/katex 分包）
│  ├─ public/                        # 构建时原样拷贝的静态资源
│  │  ├─ animations/                 # 自包含学科动画 HTML（按 <subject>/<stage>/<slug>.html 存放）
│  │  ├─ simulations/                # 独立交互模拟（三维太阳系：solar-system.html + assets/）
│  │  ├─ fonts/                      # Inter / Caveat / Cormorant Garamond WOFF2 与字体许可
│  │  ├─ icons/discovery/            # 课外探索专题图标（cosmos / geology / ocean / ecology）
│  │  ├─ images/cosmos/              # 宇宙专题多分辨率响应图（AVIF/WebP：行星/矮行星/星系/航天）
│  │  ├─ logo/                       # 品牌 SVG（字形已转路径）、favicon 与 Open Graph 分享图
│  │  ├─ _headers                    # Cloudflare Pages 响应头、CSP 与缓存配置
│  │  ├─ robots.txt                  # 爬虫规则
│  │  ├─ sitemap.xml                 # 站点地图（主站 / 探索 / 专题 / 12 个合集 / 25 个动画）
│  │  └─ site.webmanifest            # PWA 清单
│  └─ src/
│     ├─ main.js                     # 应用入口，挂载 Pinia 与路由
│     ├─ App.vue                     # 全局布局骨架与 .cosmos-theme 暗色主题变量
│     ├─ assets/
│     │  ├─ fonts/                   # 思源宋体及页面专用字形子集
│     │  └─ language-switch.svg      # 语言切换图标
│     ├─ router/index.js             # 路由表、参数校验（非法路径 → 404）、首图预加载与滚动恢复
│     ├─ stores/i18n.js              # Pinia 语言状态（zh/en）与全站界面文案字典
│     ├─ utils/
│     │  ├─ math.js                  # KaTeX 异步按需加载与公式渲染缓存
│     │  ├─ meta-text.js             # 剥离文本中的 LaTeX 定界符，供页面 Meta 与标题使用
│     │  ├─ seo.js                   # 路由切换时同步更新 title / description / canonical / OG
│     │  └─ solar-history-diagrams.js# 太阳系历史模型与定律示意几何计算
│     ├─ data/
│     │  ├─ taxonomy.js              # 四学科与三学段定义（颜色、中英文名、格言、罗马数字）
│     │  ├─ catalog.js               # 动画目录单一数据源（元数据、预建索引、双语取值）
│     │  ├─ discovery.js             # 课外探索专题元数据（宇宙 / 地质 / 海洋 / 生态）
│     │  ├─ cosmos.js                # 宇宙专题图文卡片与参考图源
│     │  ├─ cosmos-hero.js           # 宇宙首图（Earthset）响应式配置
│     │  ├─ solar-system.js          # 三维太阳系预设视角（overview / orbits / sizes）
│     │  ├─ solar-bodies.js          # 太阳、八大行星与五颗矮行星物理数据及说明
│     │  ├─ solar-history.js         # 行星运动模型史、开普勒定律与引力专题数据
│     │  ├─ space-navigation.js      # 宇宙航行测距、定姿与脉冲星导航双语文案
│     │  └─ space-gallery.js         # 哈勃星系与 N44 超级气泡画廊数据
│     ├─ views/
│     │  ├─ HomeView.vue             # 首页（同步导入：Hero / 学科卡片 / 精选动画 / 关于 / 名言）
│     │  ├─ ExploreView.vue          # 学科筛选与全站检索页（状态同步至 URL query）
│     │  ├─ CollectionView.vue       # 学科 × 学段合集页（/explore/:subject/:stage）
│     │  ├─ PlayerView.vue           # 动画播放器（/a/:id，HEAD 探测 + 全屏 + 相关推荐）
│     │  ├─ DiscoveryView.vue        # 课外探索通用页（地质 / 海洋 / 生态）
│     │  ├─ CosmosView.vue           # 宇宙探索主专题页（/discover/space）
│     │  ├─ SolarSystemViewer.vue    # 三维太阳系全屏嵌入页（/discover/space/solar-system/viewer）
│     │  ├─ SolarBodiesView.vue      # 太阳系星球对比页（/discover/space/solar-system/planets）
│     │  ├─ SolarHistoryView.vue     # 五组行星运动演示（/discover/space/solar-system/how-it-works）
│     │  ├─ SpaceNavigationView.vue  # 宇宙航行如何导航专题页（/discover/space/navigation）
│     │  ├─ SpaceGalleryView.vue     # 星空画廊页（/discover/space/gallery）
│     │  └─ NotFoundView.vue         # 404 页面
│     ├─ components/
│     │  ├─ SiteHeader.vue           # 顶部导航、探索下拉菜单、语言切换与移动抽屉
│     │  ├─ SiteFooter.vue           # 主站页脚（学科与学段快速入口）
│     │  ├─ CosmosFooter.vue         # 宇宙专题页脚（韦布望远镜宇宙悬崖背景）
│     │  ├─ AnimationCard.vue        # 胶带手稿卡片（支持筹备中占位态与 KaTeX）
│     │  ├─ AnimationResults.vue     # 搜索、标签筛选与结果网格
│     │  ├─ MathText.vue             # 文本内联 LaTeX 渲染组件
│     │  ├─ ResponsiveImage.vue      # AVIF/WebP 响应式图片组件
│     │  ├─ SaturnArtwork.vue        # 太阳系区块土星展示组件
│     │  ├─ OrbitStage.vue           # 天球排布、本轮、等距点和火星逆行的交互画布
│     │  ├─ OrbitReading.vue         # 按需展开的天文学史、开普勒定律与引力
│     │  ├─ SolarHistoryDiagram.vue  # 延伸阅读的交互图解
│     │  ├─ SpaceImageDetails.vue    # 天体影像分辨率与署名浮层
│     │  └─ deco/                    # 纯装饰组件（手稿背景、学科 SVG 插图、探索图标）
│     └─ styles/
│        ├─ tokens.css               # 全局设计变量（色板、字体栈、字号、间距、阴影、断点）
│        ├─ base.css                 # 方格纸纹理背景与全局基础样式
│        ├─ fonts.css                # 自托管西文分片与中文字体子集 @font-face 声明
│        └─ space-button.css         # 宇宙专题交互按钮样式
├─ deploy/
│  └─ nginx.conf                     # 生产 nginx 配置（TLS、HTTP/2、gzip、分级缓存、CSP、严格 404）
├─ scripts/
│  ├─ check.mjs                      # 内容与动画质量检查（prebuild 自动执行）
│  ├─ serve.mjs                      # 零依赖生产静态服务器
│  ├─ start-site.ps1                 # Windows 启动器脚本（按需构建、本地托管、拉起浏览器）
│  ├─ serve-local.cs                 # Windows 离线内置 C# 静态服务器
│  └─ subset-fonts.py                # 依据站内字符重新生成中文字体 WOFF2 子集
├─ start-site.bat                    # Windows 双击启动入口
├─ CONTRIBUTING.md                   # 贡献指南与动画开发规范
├─ LICENSE                           # PolyForm Noncommercial License 1.0.0
└─ package.json                      # 根目录脚本与工作区配置
```

## 架构说明

**单一数据源与内容目录**：[`client/src/data/catalog.js`](client/src/data/catalog.js) 是全部交互动画的唯一目录，并在模块加载时预建索引（`byId`、`byCell`、`countsBySubject`、`featured`）。首页精选、学科合集、搜索与标签筛选全部基于该目录生成；`file: null` 的条目会渲染为「筹备中」不可点击卡片。

**沙箱隔离**：
- 学科动画运行在 `<iframe sandbox="allow-scripts" referrerpolicy="no-referrer">` 中，不授予 `allow-same-origin`，动画获得 opaque origin，无法访问主站 DOM、Cookie 或 `localStorage`；播放器在加载前先通过 `HEAD` 请求探测文件状态，避免 404 页面触发 `iframe` `load` 误判或重复下载。
- 三维太阳系运行在 [`SolarSystemViewer.vue`](client/src/views/SolarSystemViewer.vue) 的 `<iframe sandbox="allow-scripts allow-same-origin allow-popups allow-popups-to-escape-sandbox" referrerpolicy="no-referrer">` 中，指向 `/simulations/solar-system.html`。脚本、贴图与字体放在 `/simulations/assets/`（手机窄屏自动改用 `assets/m/` 半分辨率贴图，首屏少传约 570 KB），缓存一天后走 304 协商；这里必须授予 `allow-same-origin`，否则沙箱文档是不透明源，CSP 的 `'self'` 匹配不到自己的同源资源。本站是纯静态、无后端、无账号，演示页参数走白名单、外链均带 `rel="noopener noreferrer"`，因此接受同源访问以换取复访缓存；若将来引入登录或第三方内容，应把三维演示迁到独立子域而不是继续放宽沙箱。

**路由与主题切换**：
- 首页（`HomeView`）同步打包保证首屏渲染，其余页面全部路由级懒加载。进入 `/discover/space` 前通过 `beforeEnter` 预加载首图 `earthset`。
- [`App.vue`](client/src/App.vue) 根据路由自动为宇宙专题（`discovery-space`、`space-solar-viewer`、`space-planets`、`space-how-it-works`、`space-navigation`、`space-gallery`）挂载 `.cosmos-theme` CSS 变量并切换为 [`CosmosFooter.vue`](client/src/components/CosmosFooter.vue)。
- [`utils/seo.js`](client/src/utils/seo.js) 在路由与语言切换时同步更新 `document.title`、`meta description`、`robots`、`canonical` 与 Open Graph / Twitter 卡片（先通过 `stripMathForMeta` 清理 LaTeX 标记）。

**国际化（zh / en）**：
- 界面文案集中在 [`client/src/stores/i18n.js`](client/src/stores/i18n.js) 的 `messages`；学科与学段名称位于 [`taxonomy.js`](client/src/data/taxonomy.js)（`localName`）；动画元数据内联于 [`catalog.js`](client/src/data/catalog.js) 的 `en` 字段（`localized`）；课外探索专题位于对应的 `data/*.js`。
- 语言偏好保存在 `localStorage`（`phyite_locale`，不可用时静默降级），切换时同步更新 `<html lang>`。

**无障碍与动态减弱**：全站使用语义化地标与标题层级、跳转主内容链接（`.skip-link`）、全局 `:focus-visible`、表单关联 `<label>`、筛选按钮 `aria-pressed`、当前导航 `aria-current`、下拉菜单 `Esc` 与焦点离开收起；交互动画遵守 `prefers-reduced-motion`（默认暂停自动动画）并在页面不可见时（`visibilitychange`）暂停绘制。

**自动化校验**：[`scripts/check.mjs`](scripts/check.mjs) 在每次 `npm run build` 前自动校验：`id` 唯一性与 kebab-case 格式、`subject`/`stage` 合法性、中英文案完整性、动画路径与文件存在性、禁止外部 `http(s):` 资源引用、滑块 `<label for>` 绑定、`prefers-reduced-motion` / `visibilitychange` 处理，以及 `sitemap.xml` 与可播放动画清单的双向一致性。

## 内容目录与完成情况

当前共收录 **25 个交互动画主题，全部 25 个可播放**（单元格格式：`主题总数 / 可播放数`）：

| 学科 | 初中（I） | 高中（II） | 大学（III） | 合计  |
| ---- | --------- | ---------- | ----------- | ----- |
| 数学 | 2 / 2     | 2 / 2      | 2 / 2       | 6 / 6 |
| 物理 | 2 / 2     | 3 / 3      | 2 / 2       | 7 / 7 |
| 化学 | 2 / 2     | 2 / 2      | 2 / 2       | 6 / 6 |
| 生物 | 2 / 2     | 2 / 2      | 2 / 2       | 6 / 6 |

此外，「课外探索」已上线完整「宇宙」专题（包含 3D 太阳系模拟器、太阳系星球、太阳系运行原理、宇宙航行导航与星空画廊），以及地质、海洋、生态三个观察引导页。

**欢迎贡献新动画**，这是本项目最有价值的贡献方式，完整开发规范见 [CONTRIBUTING.md](CONTRIBUTING.md)。

### 添加动画速览

1. 将零依赖、自包含的动画 HTML 放入 `client/public/animations/<subject>/<stage>/<slug>.html`。
2. 在 [`client/src/data/catalog.js`](client/src/data/catalog.js) 中登记双语条目（`featured: true` 会展示在首页精选；`file: null` 为筹备占位）。
3. 同步更新 [`client/public/sitemap.xml`](client/public/sitemap.xml) 与 [`deploy/nginx.conf`](deploy/nginx.conf) 中的 `/a/` 路由白名单，运行 `npm run check && npm run build` 验证。

## 设计系统

### 1. 主站手稿视觉（`tokens.css`）

方格纸底纹、SVG 纤维噪声、公式批注、胶带卡片与罗马数字学段标记。品牌徽标位于 [`client/public/logo/`](client/public/logo/)，字形已转为路径。

| 语义             | CSS 变量      | 色值      | 用途                 |
| ---------------- | ------------- | --------- | -------------------- |
| 纸张             | `--paper`     | `#F4EFE4` | 页面背景             |
| 纸张浅底         | `--paper-2`   | `#ECE5D6` | 次级底色             |
| 卡片             | `--card`      | `#FBF8F1` | 卡片与面板背景       |
| 墨               | `--ink`       | `#1E2638` | 正文与强调           |
| 数学 · 朱砂     | `--math`      | `#B4472E` | 数学学科主色         |
| 物理 · 普鲁士蓝 | `--physics`   | `#2D5B8A` | 物理学科主色         |
| 化学 · 紫藤     | `--chemistry` | `#7A4F8C` | 化学学科主色         |
| 生物 · 铜绿     | `--biology`   | `#3E7E68` | 生物学科主色         |
| 点缀金           | `--gold`      | `#B8913A` | 焦点框、罗马数字、引号 |

### 2. 宇宙专题暗色主题（`.cosmos-theme`）

定义于 [`client/src/App.vue`](client/src/App.vue)，以深空黑 `#020406` 为底、亮灰白 `#F4F6F8` 为正文、`#FC3D21` 为航天强调色，仅在 `/discover/space*` 路由生效。

### 3. 自托管字体

英文通用文字使用自托管的 `Inter` 西文可变子集，展示与手写字体沿用 `Cormorant Garamond` 和 `Caveat`。中文界面使用系统字体，衬线标题、引文及部分正文使用思源宋体（`Noto Serif SC`）。
- 西文展示与手写字体分片存放在 [`client/public/fonts/`](client/public/fonts/)，首屏标题字体在 `index.html` 预加载。
- 三维太阳系复用站内的 Inter 文件。独立动画内嵌同一西文字体与许可，运行 `python scripts/embed-animation-font.py` 可重新生成。
- 思源宋体只打包站内使用的字形，其余字符回退至系统字体。新增文案后，可安装 Python 依赖 `fonttools[woff]` 并运行：
  ```bash
  python scripts/subset-fonts.py
  ```
- 宇宙专题的两句中文引用使用独立的思源宋体 WOFF2 子集，字体仅包含引用中的字符，按需加载。更新引用文案或重新生成中文字体后，再运行 `python scripts/subset-cosmos-quotes.py`，并提交生成的字体文件。字体许可沿用 `client/public/fonts/noto-serif-sc-OFL.txt`。
- 首页、标题、课程简介和长文按字形拆分，浏览器按需加载。更新文案并重新生成中文字体后，运行 `python scripts/subset-home-serif.py`，提交生成的 WOFF2 文件和 `client/src/styles/serif-ranges.css`。
- 行星运动专题与模型二级页共用 `orbit-serif.woff2`。修改标题或《天问》后运行 `python scripts/subset-orbit-serif.py`，也可以用 `--source 文件路径` 指定本地原版可变字体 Noto Serif SC。页面的普通中文正文仍跟随系统字体。

## 部署

```bash
npm run build        # 自动执行 check 并产出 client/dist
```

将 `client/dist/` 上传到任意静态托管即可（SPA 需将无扩展名页面回退至 `index.html`）：

- **nginx 自建服务器**：使用 [`deploy/nginx.conf`](deploy/nginx.conf)（已配置 TLSv1.2/1.3、HTTP/2、gzip、分级缓存、HSTS、分路径 CSP 与严格 404 白名单）。
- **Cloudflare Pages**：随 `client/dist/` 自动发布 [`client/public/_headers`](client/public/_headers)，已配置与 nginx 一致的安全响应头、CSP 与长缓存策略。
- **Node 托管 / 容器**：运行 `npm run serve:lan`（建议前方挂载 TLS 反向代理）。
- **对象存储 / GitHub Pages**：开启 SPA 404 回退到 `index.html` 即可（无自定义响应头时，未知路径客户端仍渲染 `NotFoundView`，且主站无内联脚本、动画已沙箱隔离，可正常使用）。

## 性能与安全

- **加载性能**：路由按需分割，`vendor`（Vue/Router/Pinia）与 `katex` 独立分包。[`vite.config.js`](client/vite.config.js) 生成 `virtual:formulas`，页面首次排版时才加载。[`ResponsiveImage`](client/src/components/ResponsiveImage.vue) 为懒加载图片保留尺寸，距视口 400 px 时交给浏览器选择 AVIF 或 WebP 档位，开启省流量模式时缩至 120 px。首图仍可立即加载。
- **动画开销**：学科动画保留独立 HTML，画布以约 210 万像素为上限，连续播放时以每秒 60 次绘制为目标。暂停后按输入和尺寸变化刷新，离屏或隐藏时停止请求帧，重新可见后重置计时基准。泰勒级数只在加项或操作时重绘。
- **缓存与压缩**：西文标题字体只保留 Latin 子集。静态服务支持 Brotli/gzip 与 ETag/304 缓存协商（`/assets/` 与 `.woff2` 缓存一年 `immutable`，图片与三维资源缓存一天后走 304 协商，HTML 每次协商验证）。
- **安全加固**：
  - 全站响应头启用 `X-Content-Type-Options: nosniff`、`X-Frame-Options: SAMEORIGIN`、`Referrer-Policy`、`Permissions-Policy`、COOP/CORP 与分级 `Content-Security-Policy`。
  - 动画页 CSP 允许内嵌字体，禁绝外链字体、媒体、对象与表单提交（`default-src 'none'; script-src 'unsafe-inline'; style-src 'unsafe-inline'; img-src data:; font-src data:; ...`），`solar-system.html` 单独使用 `default-src 'none'; script-src 'self'; style-src 'unsafe-inline'; img-src 'self' data:; font-src 'self'`。
  - 服务器仅放行 `GET` / `HEAD`，拒绝隐藏文件与目录穿越；无用户输入 `v-html` 注入与动态代码执行。

## 参与贡献

欢迎提交 Issue 与 PR！贡献前请先阅读 [CONTRIBUTING.md](CONTRIBUTING.md) 了解环境准备、动画开发规范、PowerShell 脚本 UTF-8 BOM 编码约定及提交流程。

安全漏洞请通过 [GitHub Security Advisories](https://github.com/piepie7456/phyite-web/security/advisories/new) 私下报告。

## 许可协议与致谢

本项目以 [PolyForm Noncommercial License 1.0.0](LICENSE) 发布：可自由用于个人学习、教学科研、公益或教育机构等**非商业用途**，允许在非商业目的下修改与分发，禁止用于商业用途（分发时须保留协议及 `Required Notice: Copyright (c) 2026 piepie (PhyitE) (https://phyite.cn)`）。

- **站点源码与自研动画**：PolyForm Noncommercial License 1.0.0（`PolyForm-Noncommercial-1.0.0`）
- **自托管字体**：Cormorant Garamond、Caveat、Inter、Noto Serif SC（及三维太阳系字体）—— SIL Open Font License 1.1
- **三维太阳系引擎**：[Three.js](https://threejs.org/)（位于 `simulations/assets/`）—— MIT License
- **天文影像与科普资料**：致谢 NASA / ESA / CSA / STScI / JPL-Caltech 等机构公开发布的影像与资料（站内均已逐一标注图源与署名链接）
