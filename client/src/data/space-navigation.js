export const navigationCopy = {
  zh: {
    intro: '飞船飞向另一颗行星时，地面团队持续估算它的位置和速度，再判断是否需要调整航线。无线电信号、相机和轨道模型各提供一部分线索。',
    tracking: '地面怎样跟踪飞船',
    measurements: [
      { title: '测距', text: '地面天线发出信号，飞船应答。用扣除设备延迟后的往返时间乘以光速，再除以二，可估算飞船到测站的距离。' },
      { title: '测速', text: '无线电频率的多普勒变化能测出飞船沿视线接近或远离地球的速度。' },
      { title: '测方向', text: '相距很远的两座天线比较信号到达的时间差，再用已知位置的类星体校准，可以测出飞船在天空中的方向。' },
    ],
    ranging: '用信号往返时间测距',
    roundTrip: '信号往返时间',
    minutes: '分钟',
    range: '估算距离',
    km: '千米',
    rangingNote: '示例采用光速，忽略设备延迟以及信号传输期间测站和飞船的运动。',
    orientation: '飞船怎样知道朝向',
    orientationText: '星敏感器拍摄恒星并与星表匹配，确定飞船的朝向。飞船也可以用相机观察目标行星、卫星或小行星相对背景恒星的位置，为估算自己的飞行轨迹提供数据。',
    correction: '什么时候修正航线',
    correctionText: '工程师把多次测量和引力模型合在一起，更新飞船的位置与速度，再预测它到达目标时的位置。如果预报的到达点偏离目标，飞船会在计划的时刻短暂点火，改变速度的大小或方向。点火后，团队再跟踪飞船，核对修正结果。',
    nasaNavigation: 'NASA · 深空导航与轨道修正',
    nasaOrientation: 'NASA · 飞船制导、导航与控制',
  },
  en: {
    intro: 'As a spacecraft heads toward another planet, its ground team estimates its position and velocity and decides when to correct its course. Radio signals, cameras and orbital models each provide part of the answer.',
    tracking: 'Tracking a spacecraft from Earth',
    measurements: [
      { title: 'Range', text: 'A ground antenna sends a signal and the spacecraft responds. After accounting for equipment delays, half the round-trip time multiplied by the speed of light gives an estimate of the distance to the station.' },
      { title: 'Speed', text: 'The Doppler shift in the radio signal reveals how fast the spacecraft is moving toward or away from Earth along the line of sight.' },
      { title: 'Direction', text: 'Two widely separated antennas compare when the signals arrive. Calibrating against a quasar of known position helps locate the spacecraft in the sky.' },
    ],
    ranging: 'Estimate range from signal travel time',
    roundTrip: 'Round-trip signal time',
    minutes: 'min',
    range: 'Estimated range',
    km: 'km',
    rangingNote: 'This example uses the speed of light and omits equipment delays and the motion of the station and spacecraft during the exchange.',
    orientation: 'Finding the spacecraft’s orientation',
    orientationText: 'A star tracker matches images of stars against a catalog to determine which way the spacecraft is pointing. Cameras can also measure where a target planet, moon or asteroid appears against background stars, helping the team estimate the flight path.',
    correction: 'Correcting the flight path',
    correctionText: 'Engineers combine repeated measurements with a model of gravity to update the spacecraft’s position and velocity and predict its arrival. If it is on course to miss the target, a short engine burn at a planned time changes its speed or direction. Tracking resumes after the burn to check the result.',
    nasaNavigation: 'NASA · Deep-space navigation and trajectory corrections',
    nasaOrientation: 'NASA · Spacecraft guidance, navigation and control',
  },
};

export const interstellarCopy = {
  zh: {
    title: '星际航行如何导航',
    intro: '飞往另一颗恒星时，探测器需要在船上估算三维位置、速度和时钟误差，并根据测量的不确定性决定何时修正航线。地面仍可提供初始轨道和后续校核，巡航和抵达阶段则主要靠自主导航。',
    delayTitle: '以比邻星为例',
    delay: [
      { label: '距太阳约', value: '4.24 光年' },
      { label: '信号单程约', value: '4.24 年' },
      { label: '信号往返约', value: '8.48 年' },
    ],
    delayNote: '以探测器位于比邻星附近、收到指令后立即应答估算。光行时随探测器的位置变化。',
    methodsTitle: '可以用哪些方法',
    methods: [
      {
        title: '惯性推算与船载时钟',
        status: '已有航天应用',
        text: '出发时，用地面跟踪确定位置和速度。航行中，陀螺仪跟踪姿态变化，加速度计记录推力等非引力加速度，计算机结合引力模型外推航迹。船载时钟为观测标记时间。传感器偏差、微小扰动和钟差会随时间积累，所以要定期用外部观测重新校准。',
      },
      {
        title: '恒星视差与光行差',
        status: '已有外太阳系观测，星际自主定位仍在研究',
        text: '相机测量多颗恒星之间的角距离，并与含有距离和自行信息的三维星表比较。位置变化使近星相对远星偏移，这是视差。飞船速度也会改变入射光的表观方向，这是光行差。用分布在不同方向、距离各异的恒星联合拟合，可以估算位置和速度。若飞船以接近光速航行，还需用相对论模型处理光行差和时钟读数。研究者已用新视野号拍摄的比邻星和沃尔夫 359 图像，在事后估算探测器的三维位置。',
      },
      {
        title: 'X 射线脉冲星计时',
        status: '已在近地轨道验证',
        text: '毫秒脉冲星的脉冲可以预测。探测器记录 X 射线脉冲的到达时间，与模型比较，从时间偏差推算位置沿该方向的偏移。用方向分散的多颗脉冲星交叉定位。如果还要同时求出钟差，通常至少需要四个方向分布合适的脉冲星。脉冲会周期性重复，先用惯性和光学位置估计缩小范围，可减少把不同周期认错的机会。实际精度还受计时模型、时钟和可收集到的光子数限制。',
      },
      {
        title: '地面无线电与激光链路',
        status: '已有太阳系应用，星际距离下可用于延迟校核',
        text: '离开太阳系前，可用地面测距和多普勒观测校准船载估计。距离增大后，信号变弱，回执等待时间也变长。窄束激光能把发射能量集中在较小的角度内，要求精确瞄准接收端在信号抵达时的位置。若功率、接收口径和指向精度足以维持通信，地面可用带时间戳的数据作独立校核。关键机动由探测器在当地决定。',
      },
      {
        title: '接近目标时的本地光学导航',
        status: '行星与小天体任务已有应用',
        text: '接近目标恒星系统后，反复拍摄目标天体相对背景星的位置，求出相对航迹。若能看清行星边缘或小天体表面的地标，就用这些特征细化位置、朝向和接近速度。任务还可在足够近、回波可测时加入激光测距。此时应直接更新预计最近距离和飞越时刻。若任务要入轨，还要估算减速所需的速度变化。',
      },
    ],
    strategyTitle: '怎样组合这些方法',
    phases: [
      { title: '离开太阳系', text: '让多次地面跟踪和船载观测同时运行，标定钟差、惯性器件偏差和推进器的实际效果。为巡航预装三维星表、脉冲星计时模型和目标星系的轨道预报。' },
      { title: '星际巡航', text: '平时用惯性数据和动力学模型外推位置，误差范围随时间扩大。定期用恒星角距和脉冲到达时间收紧估计。两套观测出现明显分歧时，先复测并排查时钟或识别错误。预测的到达偏差持续超过门限时，再评估修正所需的推进剂，并在点火后复测。' },
      { title: '接近与抵达', text: '逐步增加目标观测频率，从太阳系参考坐标切换到目标附近的局部坐标。飞越任务重点控制最近距离和经过时间，入轨任务还要把速度调整到可被目标引力捕获的范围。将关键机动的判断条件预存在船上，以便及时执行。' },
    ],
  },
  en: {
    title: 'How interstellar spacecraft could navigate',
    intro: 'A probe bound for another star needs onboard estimates of its three-dimensional position, velocity and clock error. It also needs to decide when the uncertainty warrants a course correction. Earth can supply the initial trajectory and later checks, while cruise and arrival depend mainly on onboard navigation.',
    delayTitle: 'Proxima Centauri as an example',
    delay: [
      { label: 'Approximate distance from the Sun', value: '4.24 light-years' },
      { label: 'One-way signal time', value: '4.24 years' },
      { label: 'Round-trip signal time', value: '8.48 years' },
    ],
    delayNote: 'These estimates place the probe near Proxima Centauri and assume it replies immediately. Signal time changes as the probe travels.',
    methodsTitle: 'Navigation methods',
    methods: [
      {
        title: 'Inertial estimation and onboard clocks',
        status: 'Used in spaceflight',
        text: 'Ground tracking establishes the starting position and velocity. Gyroscopes track changes in orientation, accelerometers measure non-gravitational acceleration such as thrust, and a gravity model helps propagate the trajectory. The onboard clock timestamps observations. Sensor bias, small disturbances and clock drift accumulate over time, so external measurements periodically recalibrate the estimate.',
      },
      {
        title: 'Stellar parallax and aberration',
        status: 'Outer solar system observations available. Autonomous interstellar use is under study.',
        text: 'A camera measures angular separations between stars and compares them with a three-dimensional catalog containing distances and proper motions. Changes in position shift nearby stars relative to more distant ones through parallax. The probe’s velocity also changes apparent directions through aberration. Fitting both effects across stars at different angles and distances yields estimates of position and velocity. Near light speed, relativistic models are needed for aberration and clock readings. Researchers have used New Horizons images of Proxima Centauri and Wolf 359 to reconstruct the probe’s approximate 3D position after the observations.',
      },
      {
        title: 'X-ray pulsar timing',
        status: 'Demonstrated in Earth orbit',
        text: 'The probe compares the arrival times of predictable X-ray pulses from millisecond pulsars with a timing model. The difference constrains its position along each source direction. Several well-separated directions give a position fix. Estimating the clock offset as well usually takes at least four suitably spaced sources. Inertial and optical estimates help identify the correct pulse cycle. Timing models, clock quality and the number of detected photons limit accuracy.',
      },
      {
        title: 'Radio and laser links to Earth',
        status: 'Used in the solar system, with delayed checks possible over longer distances',
        text: 'Ground ranging and Doppler data can calibrate the onboard solution during departure. Signals weaken with distance and replies take longer. A narrow laser beam concentrates transmitted power but demands precise pointing toward where the receiver will be when the signal arrives. An adequate link can return timestamped data for an independent ground check. The probe makes time-critical decisions locally.',
      },
      {
        title: 'Local optical navigation on approach',
        status: 'Used on planetary and small-body missions',
        text: 'Near the destination, repeated images measure the target’s motion against background stars. Once the camera resolves a planetary limb or surface landmarks, it can refine position, orientation and approach speed. Laser ranging can help at close distances where a return signal is detectable. The probe then updates its predicted closest approach and flyby time or estimates the braking needed for orbit insertion.',
      },
    ],
    strategyTitle: 'Combining methods over the flight',
    phases: [
      { title: 'Leaving the solar system', text: 'Run ground tracking and onboard observations together to calibrate clock offset, inertial bias and actual thruster performance. Load the probe with a 3D star catalog, pulsar timing models and predictions for the destination system.' },
      { title: 'Interstellar cruise', text: 'Propagate the trajectory and let its uncertainty grow between measurements. Narrow it with periodic stellar and pulsar fixes. If the estimates disagree, collect more observations and check the clock and source identifications. If the predicted miss distance consistently exceeds the limit, assess the fuel cost of a correction and verify the trajectory after the burn.' },
      { title: 'Approach and arrival', text: 'Increase the observing cadence and switch from a solar-system frame to one local to the target. A flyby needs a controlled closest distance and encounter time. Orbit insertion also requires slowing relative to the target. Store criteria for critical maneuvers onboard so they can be executed on time.' },
    ],
  },
};

export const interstellarSources = [
  { url: 'https://science.nasa.gov/sun/facts/', zh: 'NASA · 比邻星距离', en: 'NASA · Distance to Proxima Centauri' },
  { url: 'https://arxiv.org/abs/2506.21666', zh: '新视野号 · 用近星视差重建位置', en: 'New Horizons · Position from nearby-star parallax' },
  { url: 'https://arxiv.org/abs/2103.10389', zh: '恒星视差、光行差与星际自主定位', en: 'Stellar parallax, aberration and autonomous interstellar navigation' },
  { url: 'https://www.nasa.gov/centers-and-facilities/goddard/nasa-team-first-to-demonstrate-x-ray-navigation-in-space/', zh: 'NASA · SEXTANT 脉冲星导航试验', en: 'NASA · SEXTANT pulsar navigation demonstration' },
  { url: 'https://www.jpl.nasa.gov/press-kits/psyche/dsoc/', zh: 'NASA JPL · 深空激光通信试验', en: 'NASA JPL · Deep Space Optical Communications' },
  { url: 'https://www.nasa.gov/missions/bennus-boulders-shine-as-beacons-for-nasas-osiris-rex/', zh: 'NASA · 贝努小行星的地标导航', en: 'NASA · Optical landmark navigation at Bennu' },
];
