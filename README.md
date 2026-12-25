# PhyitE · Physics is too Easy

[逛逛网站](https://phyite.cn/) · [全部实验](https://phyite.cn/explore) · [GitHub](https://github.com/piepie7456/phyite-web) · [Gitee](https://gitee.com/piepie7456/phyite-web)

摆长减半，单摆来回一次的时间也会减半吗？

打开[单摆实验](https://phyite.cn/a/pendulum)，把初始摆角调到 5°，先看摆长 1.2 米时的周期，再把摆长拖到 0.6 米。试完别急着关，把摆角拉到 80°，看看「理论周期（小角）」和「已测周期」还差多少。

我想让课本里的图都能这样试一试。网站叫 Physics is too Easy，里面也有数学、化学和生物。现在有 25 个实验，打开就能用，不用注册。

## 还有什么可以玩？

- [勾股定理](https://phyite.cn/a/pythagoras)里有四块直角三角形。换个拼法，看看中间空出来的面积变没变。
- [化学平衡](https://phyite.cn/a/equilibrium)里可以试试升温和加压，比较两次的变化。
- [孟德尔杂交](https://phyite.cn/a/mendel-cross)里可以试着配一配亲本，看看子代会出现哪些性状。

课外的内容放在导航栏的「探索」里。可以去[宇宙](https://phyite.cn/discover/space)看行星，去[地理](https://phyite.cn/discover/geography/earth)转动地球仪，或者在[海洋](https://phyite.cn/discover/ocean/waves)里量两道浪峰之间隔了多久。[生态手记](https://phyite.cn/discover/ecology/field-notes)倒是适合带到户外，找一块向阳的地、一块背阴的地，各看五分钟。

手记存在当前浏览器里。换设备、清浏览器数据或关闭临时浏览窗口前，记得点「下载手记」。

## 带到没网的教室

如果只讲一节课，可以直接拷走一个 HTML 文件。比如上面的[单摆实验](client/public/animations/physics/senior/pendulum.html)，下载到电脑上，双击就能用。其他实验也放在 [animations](client/public/animations/) 里，按学科和学段分目录。

要带走整个网站，先在装有 Node.js 的 Windows 电脑上运行：

```powershell
.\start-site.bat -Build
```

把下面这些文件按原来的目录结构放进 U 盘。到了教室，双击 `start-site.bat` 就能打开，教室电脑不用装 Node.js。

```text
start-site.bat
scripts/
  start-site.ps1
  serve-local.cs
client/
  dist/             ← 整个文件夹一起复制
```

整站需要本地服务来处理页面地址，直接双击 `dist/index.html` 会缺资源。启动器会帮你开好服务，关掉独立窗口就能退出。如果它打开的是普通浏览器，回到命令行按回车停止。

## 在本地改代码

用 Node.js 18.17 或更高版本，在仓库根目录运行：

```sh
npm ci
npm run dev
```

打开终端里显示的地址，通常是 [localhost:5173](http://localhost:5173)。前端用 Vue 3 和 Vite，整站没有后端和数据库。

想加一个实验，可以照着[单摆的源文件](client/public/animations/physics/senior/pendulum.html)写。把文件放进对应的学科和学段目录，再到 [catalog.js](client/src/data/catalog.js) 登记中英文标题、简介、标签和文件路径。列表和搜索会自动收录。卡片的小图画在 [LessonGlyph.vue](client/src/components/deco/LessonGlyph.vue) 里，没画时会沿用学科图标。

改专题页可以从 [路由表](client/src/router/index.js) 找到对应的 Vue 文件。比如要改海浪实验，章节介绍在 [ocean-chapters.js](client/src/data/ocean-chapters.js)，波形和滑块在 [OceanLab.vue](client/src/components/OceanLab.vue)。加了新页面，也记得更新 [站点地图](client/public/sitemap.xml) 和 [本地服务器的路由列表](scripts/serve.mjs)，试一次直接刷新。

提交前可以按改动范围跑这几项：

```sh
npm run check                   # 核对实验目录和 HTML 文件
node scripts/check-geography.mjs # 地理模型
node scripts/check-orbits.mjs    # 行星轨道
npm run build                   # 先检查实验目录，再生成 client/dist
npm run serve                   # 在 http://127.0.0.1:3000 预览构建结果
```

如果改完源码，双击启动器却还是旧页面，再跑一次 `start-site.bat -Build`。平时开发直接用 `npm run dev`，改完就能看到效果。

## 发布网站

把 `client/dist/` 里的内容放到域名根目录。站内页面用浏览器的 History 路由，像 `/a/pendulum` 这样的地址要交给 `index.html` 处理。图片、脚本、字体和动画 HTML 按原路径提供，文件不存在就返回 404。

上线后可以直接打开一条实验链接，刷新，再试一下全屏。若首页正常、刷新实验页却报 404，先检查上面的路由配置。

网站构建时会去掉每个动画里重复嵌入的 Inter 字体，改用系统字体。单独分发实验时，建议用 `client/public/animations/` 里的原件。字体文件已经放在仓库里，日常开发不用跑 Python 脚本。

## 反馈与使用许可

如果发现公式算错了，或者某个滑块拖不动，欢迎[提一个 Issue](https://github.com/piepie7456/phyite-web/issues)。附上页面链接、设备和复现步骤就很有帮助。想直接改代码可以看[贡献指南](CONTRIBUTING.md)。安全问题请[私下报告](https://github.com/piepie7456/phyite-web/security/advisories/new)。

项目代码和自制动画采用 [PolyForm Noncommercial 1.0.0](LICENSE)。分发时请保留许可文件和这行署名：

```text
Required Notice: Copyright (c) 2026 piepie (PhyitE) (https://phyite.cn)
```

[站内字体](client/public/fonts/)和 [Three.js](https://threejs.org/) 各有自己的许可证。天文影像和资料来自 NASA、ESA、CSA、STScI、JPL-Caltech 等机构，引用时请看相应页面的图源和署名。
