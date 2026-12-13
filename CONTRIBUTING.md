# 参与贡献

感谢关注 PhyitE！本项目最需要也最有价值的贡献是**新的交互动画**，其次是大大小小的界面与文档改进。开始前请先读完本文。

## 环境准备

- Node ≥ 18.17（建议 22+），npm
- 编辑器建议启用 ESLint 式的 Vue SFC 高亮（Volar / Vue - Official）

```bash
git clone https://github.com/piepie7456/phyite-web.git
cd phyite-web
npm install
npm run dev        # http://localhost:5173
npm run check      # 内容与动画质量检查
```

## 添加一个动画（主要贡献方式）

动画是**零依赖、自包含的单个 HTML 文件**：原生 Canvas 2D + requestAnimationFrame，使用内联脚本、样式和字体。

### 1. 放置文件

路径规则：`client/public/animations/<subject>/<stage>/<slug>.html`

- `<subject>`：`math` | `physics` | `chemistry` | `biology`
- `<stage>`：`junior` | `senior` | `university`
- `<slug>`：小写 kebab-case，如 `double-slit`

### 2. 登记目录

在 [client/src/data/catalog.js](client/src/data/catalog.js) 的对应学科区块加一条记录：

```js
{
  id: 'double-slit',            // 与 slug 一致，全站唯一
  subject: 'physics',
  stage: 'university',
  featured: false,              // true 时出现在首页精选（可省略）
  title: '双缝干涉',
  summary: '改变波长与缝距，观察干涉条纹的疏密。',   // 一句话，结尾带句号
  tags: ['波动光学', '量子'],    // 2-3 个
  file: '/animations/physics/university/double-slit.html',
  en: {                         // 英文界面文案，三样都要
    title: 'Double-Slit Interference',
    summary: 'Change the wavelength and slit separation; watch the fringes compress and spread.',
    tags: ['Wave Optics', 'Quantum'],
  },
},
```

`file: null` 的条目会显示为「筹备中」占位卡片——可以先占位，再做动画。

### 3. 动画制作规范

- **自包含**：所有 CSS/JS 内联，不请求外部资源；主站字体不会跨 iframe 继承。中文界面跟随系统字体，英文使用内嵌的 Inter。新增动画后运行 `python scripts/embed-animation-font.py`，以更新内嵌字体。动画运行在仅 `allow-scripts` 的 sandbox 中，不要依赖 localStorage、Cookie 或网络请求
- **画布适配**：处理 `devicePixelRatio`（建议上限 2）与窗口 `resize`；容器宽约 ≤700px 时改为上下分栏布局；Canvas 加 `role="img"`、`aria-label` 与回退文字
- **交互**：参数用滑块/按钮暴露，操作立即生效；有默认参数，一键可恢复；滑块必须写成 `<label for="id">` + `<input id="id">`
- **物理正确性**：数值方法写明（如 RK4），近似与局限要在页面上标注（如小角近似、层式电子排布示意）
- **无障碍**：每个滑块有关联 `<label>`；Canvas 附近给出文字说明；`prefers-reduced-motion` 下默认暂停自动运动（用户仍可手动播放）；按钮使用 `type="button"`，状态用 `aria-pressed`
- **性能**：持续绘制用 `requestAnimationFrame`；页面不可见时暂停或跳过更新（监听 `visibilitychange`），恢复时重置时间基准避免跳帧
- **检查脚本**：动画会被 `scripts/check.mjs` 扫描，外部资源引用、缺失 label、未处理减弱动效/可见性都会产生错误或警告

### 4. 自查清单

- [ ] `npm run check` 与 `npm run build` 通过，动画在播放页（`/a/<id>`）与独立新窗口打开均正常
- [ ] 中英文界面切换后标题、简介、标签正确
- [ ] 手机宽度（390px）下可用
- [ ] 键盘可操作滑块与按钮；开启系统“减少动态效果”后自动运动默认暂停
- [ ] 筹备占位与精选标记（如适用）已设置

## 修改界面代码

约定如下，改动请保持一致：

- **Vue SFC + `<script setup>`**，纯 JavaScript，不引入 TypeScript、UI 框架或工具库
- **文案**：界面字符串一律进 `stores/i18n.js` 的 `messages`（中英两份都要），不要在模板里写死中文
- **学科/学段数据**只改 `data/taxonomy.js`；动画元数据只改 `data/catalog.js`；视图不硬编码这两类数据
- **样式**：颜色、字体、阴影、缓动一律引用 `styles/tokens.css` 的变量；组件内用 Scoped 样式
- **注释**：只写代码本身表达不了的约束与意图（为什么这样做、数据从哪来），不复述代码
- **PowerShell 编码**：`scripts/*.ps1` 必须保存为 **UTF-8 with BOM**（Windows PowerShell 5.1 才能正确解析中文）；`.editorconfig` 已为 `*.ps1` 设置 `charset = utf-8-bom`，请勿用会剥离 BOM 的编辑器保存

## 提交与 PR

- 分支：从 `main` 拉功能分支，如 `feat/double-slit`、`fix/mobile-header`
- 提交信息：英文或中文均可，祈使句概述 + 必要的正文说明，如 `feat: add double-slit interference animation`
- 一个 PR 聚焦一件事；新增动画请附截图或录屏链接
- 提交前本地跑一遍 `npm run check` 与 `npm run build` 确认通过

## 报告问题

提 Issue 时请说明：操作系统与浏览器、复现步骤、期望与实际表现；涉及动画的尽量附截图。
