/**
 * 动画目录（元数据）。
 *
 * 新增一个动画：
 *   1. 把自包含的 HTML 文件放到 public/animations/<subject>/<stage>/<slug>.html
 *   2. 在下方数组中加一条记录，file 写成 '/animations/<subject>/<stage>/<slug>.html'
 *   3. file 为 null 的条目会显示为「筹备中」，不可打开。
 *   4. en 字段为英文展示文案（标题/简介/标签），用于英文界面。
 *
 * subject: 'math' | 'physics' | 'chemistry' | 'biology'
 * stage:   'junior' | 'senior' | 'university'
 */
export const catalog = [
  // ───────── 数学 ─────────
  {
    id: 'pythagoras', subject: 'math', stage: 'junior',
    title: '勾股定理的拼图证明', summary: '拖动三角形，看四块直角三角形如何拼出 $a^2 + b^2 = c^2$。', tags: ['几何', '证明'], 
    file: '/animations/math/junior/pythagoras.html',
    en: { title: 'Puzzle Proof of the Pythagorean Theorem', summary: 'Drag the triangles and watch four right triangles assemble $a^2 + b^2 = c^2$.', tags: ['Geometry', 'Proof'] },
  },
  {
    id: 'linear-function', subject: 'math', stage: 'junior',
    title: '一次函数 $y = kx + b$', summary: '调节斜率与截距，观察直线的旋转与平移。', tags: ['函数', '图像'], 
    file: '/animations/math/junior/linear-function.html',
    en: { title: 'Linear Function $y = kx + b$', summary: 'Adjust the slope and intercept; watch the line rotate and translate.', tags: ['Functions', 'Graphs'] },
  },
  {
    id: 'sine-wave', subject: 'math', stage: 'senior', featured: true,
    title: '正弦型函数 $y = A\\sin(\\omega x + \\varphi)$', summary: '单位圆上的旋转如何展开成正弦曲线？拖动滑块调节振幅、频率与相位。', tags: ['三角函数', '图像变换', '单位圆'],
    file: '/animations/math/senior/sine-wave.html',
    en: { title: 'Sinusoid $y = A\\sin(\\omega x + \\varphi)$', summary: 'How does rotation on the unit circle unfold into a sine curve? Drag the sliders to change amplitude, frequency and phase.', tags: ['Trigonometry', 'Transforms', 'Unit Circle'] },
  },
  {
    id: 'conic-sections', subject: 'math', stage: 'senior',
    title: '圆锥曲线的统一定义', summary: '改变离心率 $e$，椭圆、抛物线与双曲线依次出现。', tags: ['解析几何', '圆锥曲线'], 
    file: '/animations/math/senior/conic-sections.html',
    en: { title: 'A Unified Definition of Conic Sections', summary: 'Change the eccentricity $e$ — ellipse, parabola and hyperbola appear in turn.', tags: ['Analytic Geometry', 'Conics'] },
  },
  {
    id: 'taylor', subject: 'math', stage: 'university',
    title: '泰勒级数逼近', summary: '逐项叠加多项式，观察它如何贴近 $\\sin x$ 与 $e^x$。', tags: ['微积分', '级数'], 
    file: '/animations/math/university/taylor.html',
    en: { title: 'Taylor Series Approximation', summary: 'Stack polynomial terms one by one and watch them close in on $\\sin x$ and $e^x$.', tags: ['Calculus', 'Series'] },
  },
  {
    id: 'linear-map', subject: 'math', stage: 'university',
    title: '线性变换与特征向量', summary: '拖动矩阵元素，看平面如何被拉伸、剪切与旋转。', tags: ['线性代数', '矩阵'], 
    file: '/animations/math/university/linear-map.html',
    en: { title: 'Linear Maps & Eigenvectors', summary: 'Drag the matrix entries and watch the plane stretch, shear and rotate.', tags: ['Linear Algebra', 'Matrices'] },
  },

  // ───────── 物理 ─────────
  {
    id: 'lever', subject: 'physics', stage: 'junior',
    title: '杠杆平衡条件', summary: '移动支点与砝码，体会 $F_1 l_1 = F_2 l_2$。', tags: ['力学', '简单机械'], 
    file: '/animations/physics/junior/lever.html',
    en: { title: 'Law of the Lever', summary: 'Move the fulcrum and the weights; feel $F_1 l_1 = F_2 l_2$ at work.', tags: ['Mechanics', 'Simple Machines'] },
  },
  {
    id: 'refraction', subject: 'physics', stage: 'junior',
    title: '光的折射', summary: '改变入射角与介质，观察光线偏折。', tags: ['光学', '折射'], 
    file: '/animations/physics/junior/refraction.html',
    en: { title: 'Refraction of Light', summary: 'Change the angle of incidence and the medium; watch the ray bend.', tags: ['Optics', 'Refraction'] },
  },
  {
    id: 'pendulum', subject: 'physics', stage: 'senior', featured: true,
    title: '单摆的运动', summary: '调节摆长、重力加速度与阻尼，实时绘制 $\\theta\\text{–}t$ 图像，验证 $T = 2\\pi\\sqrt{L/g}$。', tags: ['力学', '简谐运动', '周期'],
    file: '/animations/physics/senior/pendulum.html',
    en: { title: 'The Simple Pendulum', summary: 'Adjust length, gravity and damping; a $\\theta\\text{–}t$ graph is drawn in real time, verifying $T = 2\\pi\\sqrt{L/g}$.', tags: ['Mechanics', 'SHM', 'Period'] },
  },
  {
    id: 'projectile', subject: 'physics', stage: 'senior',
    title: '平抛与斜抛运动', summary: '分解速度，追踪轨迹，比较不同抛射角的射程。', tags: ['运动学', '抛体运动'], 
    file: '/animations/physics/senior/projectile.html',
    en: { title: 'Horizontal & Angled Projectile Motion', summary: 'Decompose the velocity, trace the trajectory, compare ranges at different launch angles.', tags: ['Kinematics', 'Projectile Motion'] },
  },
  {
    id: 'em-induction', subject: 'physics', stage: 'senior',
    title: '电磁感应', summary: '磁铁穿过线圈，感应电流方向一目了然。', tags: ['电磁学', '法拉第定律'], 
    file: '/animations/physics/senior/em-induction.html',
    en: { title: 'Electromagnetic Induction', summary: 'Pass a magnet through a coil — the direction of the induced current is unmistakable.', tags: ['Electromagnetism', 'Faraday’s Law'] },
  },
  {
    id: 'double-slit', subject: 'physics', stage: 'university',
    title: '双缝干涉', summary: '改变波长与缝距，观察干涉条纹的疏密。', tags: ['波动光学', '量子'], 
    file: '/animations/physics/university/double-slit.html',
    en: { title: 'Double-Slit Interference', summary: 'Change the wavelength and slit separation; watch the fringes compress and spread.', tags: ['Wave Optics', 'Quantum'] },
  },
  {
    id: 'schrodinger-well', subject: 'physics', stage: 'university',
    title: '无限深势阱中的粒子', summary: '本征态的叠加与概率密度的时间演化。', tags: ['量子力学', '波函数'], 
    file: '/animations/physics/university/schrodinger-well.html',
    en: { title: 'Particle in an Infinite Potential Well', summary: 'Superpositions of eigenstates and the time evolution of the probability density.', tags: ['Quantum Mechanics', 'Wavefunction'] },
  },

  // ───────── 化学 ─────────
  {
    id: 'bohr-atom', subject: 'chemistry', stage: 'junior', featured: true,
    title: '原子结构与核外电子排布', summary: '选择 $1\\sim 20$ 号元素，观察质子、中子与分层排布的电子。', tags: ['原子结构', '元素周期表'],
    file: '/animations/chemistry/junior/bohr-atom.html',
    en: { title: 'Atomic Structure & Electron Shells', summary: 'Pick elements $1\\sim 20$ and watch protons, neutrons and the shell-by-shell electrons.', tags: ['Atomic Structure', 'Periodic Table'] },
  },
  {
    id: 'states-of-matter', subject: 'chemistry', stage: 'junior',
    title: '物质的三态', summary: '升高温度，看分子如何从振动到自由运动。', tags: ['分子运动', '物态变化'], 
    file: '/animations/chemistry/junior/states-of-matter.html',
    en: { title: 'States of Matter', summary: 'Raise the temperature and watch molecules go from vibrating to moving freely.', tags: ['Molecular Motion', 'Phase Changes'] },
  },
  {
    id: 'equilibrium', subject: 'chemistry', stage: 'senior',
    title: '化学平衡的移动', summary: '改变浓度、温度与压强，验证勒夏特列原理。', tags: ['化学平衡', '勒夏特列原理'], 
    file: '/animations/chemistry/senior/equilibrium.html',
    en: { title: 'Shifting Chemical Equilibrium', summary: 'Change concentration, temperature and pressure — Le Chatelier’s principle in action.', tags: ['Chemical Equilibrium', 'Le Chatelier’s Principle'] },
  },
  {
    id: 'electrolysis', subject: 'chemistry', stage: 'senior',
    title: '电解池与原电池', summary: '离子迁移、电极反应与电子流向。', tags: ['电化学', '电解'], 
    file: '/animations/chemistry/senior/electrolysis.html',
    en: { title: 'Electrolytic & Galvanic Cells', summary: 'Ion migration, electrode reactions and the flow of electrons.', tags: ['Electrochemistry', 'Electrolysis'] },
  },
  {
    id: 'orbitals', subject: 'chemistry', stage: 'university',
    title: '原子轨道的形状', summary: '旋转 $s$、$p$、$d$ 轨道的三维电子云。', tags: ['结构化学', '量子化学'], 
    file: '/animations/chemistry/university/orbitals.html',
    en: { title: 'Shapes of Atomic Orbitals', summary: 'Rotate the 3D electron clouds of the $s$, $p$ and $d$ orbitals.', tags: ['Structural Chemistry', 'Quantum Chemistry'] },
  },
  {
    id: 'kinetics', subject: 'chemistry', stage: 'university',
    title: '反应速率与活化能', summary: '玻尔兹曼分布与阿伦尼乌斯方程。', tags: ['化学动力学', '活化能'], 
    file: '/animations/chemistry/university/kinetics.html',
    en: { title: 'Reaction Rates & Activation Energy', summary: 'The Boltzmann distribution and the Arrhenius equation.', tags: ['Chemical Kinetics', 'Activation Energy'] },
  },
  // ───────── 生物 ─────────
  {
    id: 'cell-structure', subject: 'biology', stage: 'junior',
    title: '动植物细胞的结构', summary: '切换动物与植物细胞，点选细胞器，认识各自的结构与功能。', tags: ['细胞', '细胞器'],
    file: '/animations/biology/junior/cell-structure.html',
    en: { title: 'Structure of Animal & Plant Cells', summary: 'Switch between animal and plant cells and select organelles to learn their structure and function.', tags: ['Cell', 'Organelles'] },
  },
  {
    id: 'photosynthesis', subject: 'biology', stage: 'junior',
    title: '光合作用', summary: '调节光照、$\\mathrm{CO}_2$ 与温度，观察氧气与有机物的产生速率。', tags: ['光合作用', '限制因子'],
    file: '/animations/biology/junior/photosynthesis.html',
    en: { title: 'Photosynthesis', summary: 'Adjust light, $\\mathrm{CO}_2$ and temperature; watch how fast oxygen and sugar are produced.', tags: ['Photosynthesis', 'Limiting Factors'] },
  },
  {
    id: 'mendel-cross', subject: 'biology', stage: 'senior', featured: true,
    title: '孟德尔杂交与遗传定律', summary: '用棋盘格推演后代基因型，再随机抽样检验 $3:1$ 与 $9:3:3:1$。', tags: ['遗传', '分离定律', '自由组合'],
    file: '/animations/biology/senior/mendel-cross.html',
    en: { title: 'Mendelian Crosses & Laws of Inheritance', summary: 'Work out offspring genotypes on a Punnett square, then sample randomly to test $3:1$ and $9:3:3:1$.', tags: ['Genetics', 'Segregation', 'Independent Assortment'] },
  },
  {
    id: 'mitosis', subject: 'biology', stage: 'senior',
    title: '有丝分裂的过程', summary: '逐期观察染色体的复制、排列与分离，同步查看数量变化。', tags: ['细胞分裂', '染色体'],
    file: '/animations/biology/senior/mitosis.html',
    en: { title: 'The Process of Mitosis', summary: 'Step through each phase and watch chromosomes replicate, align and separate, with live counts.', tags: ['Cell Division', 'Chromosomes'] },
  },
  {
    id: 'enzyme-kinetics', subject: 'biology', stage: 'university',
    title: '酶促反应与米氏方程', summary: '改变底物浓度与抑制剂，比较米氏曲线和双倒数图。', tags: ['酶动力学', '米氏方程'],
    file: '/animations/biology/university/enzyme-kinetics.html',
    en: { title: 'Enzyme Kinetics & the Michaelis–Menten Equation', summary: 'Vary substrate and inhibitor; compare the Michaelis–Menten curve with the Lineweaver–Burk plot.', tags: ['Enzyme Kinetics', 'Michaelis–Menten'] },
  },
  {
    id: 'population-growth', subject: 'biology', stage: 'university',
    title: '种群增长与捕食者—猎物模型', summary: '从指数增长、逻辑斯谛增长到 Lotka–Volterra 振荡。', tags: ['种群生态', '微分方程'],
    file: '/animations/biology/university/population-growth.html',
    en: { title: 'Population Growth & Predator–Prey Models', summary: 'From exponential and logistic growth to Lotka–Volterra oscillations.', tags: ['Population Ecology', 'Differential Equations'] },
  },
];

// 预建索引，避免每次查找或统计都线性扫描
const byId = new Map();
const byCell = new Map();
const featuredList = [];
export const countsBySubject = {};

for (const a of catalog) {
  byId.set(a.id, a);
  const key = `${a.subject}/${a.stage}`;
  let list = byCell.get(key);
  if (!list) {
    list = [];
    byCell.set(key, list);
  }
  list.push(a);
  countsBySubject[a.subject] = (countsBySubject[a.subject] ?? 0) + 1;
  if (a.featured) featuredList.push(a);
}

export const findAnimation = (id) => byId.get(id);
export const inCell = (subject, stage) => byCell.get(`${subject}/${stage}`) ?? [];
export const featured = () => featuredList;

/** 按界面语言取动画的展示元数据（en 字段为英文文案，条目本身为中文） */
export const localized = (a, isEn) => (isEn ? a.en : a);
