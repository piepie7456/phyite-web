// 统一的模型坐标。海面 y=0，观察者朝向剖面的 +z 一侧。
const { sin, cos, exp, abs, max, min } = Math;
export const halfDepth = 2.6;
export const bottom = -1.4;
export const initialView = { yaw: .30, pitch: .395 };
export const clamp = t => min(1, max(0, t));
export const smooth = t => clamp(t)**2 * (3 - 2*clamp(t));
const bell = t => exp(-t*t);

export function riverZ(x) {
  return .56 + .50*sin(1.85*x-.4) + .22*sin(3.1*x+.8) - 1.63*smooth((-x-2.52)/2);
}
// 山间湖泊水面等高，出湖以后河面持续下降，直至入海。
export const riverY = x => .48*smooth((1.5-x)/3.96) + .83*smooth((-x-3.72)/1.68);
export const shore = z => 1.65 + .27*cos(2.3*z+.7) + .22*sin(4*z) + .07*sin(8*z);
export function ground(x,z) {
  const coast = shore(z)-x;
  const dist = abs(z-riverZ(x));
  const mountain = (u,v,rx,rz) => bell((x-u)/rx) * bell((z-v)/rz);
  const ridge = 1.46*mountain(-4.28,-1.72,1.07,.84)
    + 1.25*mountain(-2.34,-1.84,.95,.85) + .63*mountain(-5.79,.58,.86,1.05)
    + .71*mountain(-.94,-1.5,1,.7) + .16*mountain(-3,1.95,1.36,.85);
  const texture = .46*sin(4*x+1.8*z)*cos(z*4.3)+.29*sin(z*8.2-5.2*x)
    + .17*cos(x*14+z*16) + .08*sin(z*29-36*x);
  const plain = .105*coast + .16*smooth(coast/.62) + .11*sin(z*3+x)*smooth(coast/1.2)
    + ridge + (.04 + ridge*.144)*texture;
  const width = .155 + .09*smooth((x+3)/3) + .79*bell((x+3.12)/.57) + .22*smooth((x-.6)/1.31);
  const valley = riverY(x) + .16*(dist-width)/width;
  const channel = smooth((dist-width*.88)/(.68+width*.36));
  const land = valley*(1-channel) + max(plain,riverY(x)+.025)*channel;
  const sea = -.075 - .6*smooth(-coast/2.7) + .04*texture;
  return sea + (land-sea)*smooth((coast+.25)/.48);
}

// 与 Three.js 正交相机共用的投影，供文字、流线和无 WebGL 设备使用。
export function frame({yaw, pitch}) {
  const depth = 6*abs(sin(yaw)) + halfDepth*abs(cos(yaw));
  const width = max(14.4, (2.57*cos(pitch) + depth*sin(pitch) + .26)/.284,
    (3.25*cos(pitch) + (5*abs(sin(yaw))+1.6*abs(cos(yaw)))*sin(pitch)+.12)/.284);
  return { width, height: width * .568, center: 1.17 };
}
export function project([x,y,z], view) {
  const {width,center} = frame(view);
  const {yaw, pitch} = view;
  return [
    500 + 1000/width*(x*cos(yaw)-z*sin(yaw)),
    284 - 1000/width*((y-center)*cos(pitch)-(x*sin(yaw)+z*cos(yaw))*sin(pitch)),
  ];
}

export const flows = [
  { step: 0, label: ['海面蒸发','Evaporation'], offset: [62, 0], tag: [4.94,1.57,1.22],
    points: [[4.66,.13,.96],[5.18,1.18,1.11],[4.68,2.34,.82],[4.28,2.82,.38]] },
  { step: 1, label: ['水汽输送','Water vapor transport'], short: 'Vapor transport', offset: [0, -12], tag: [.08,4.27,-.55],
    points: [[2.38,3.61,-.41],[.87,4.07,-.51],[-1,3.91,-.54],[-2.14,3.66,-.6]] },
  { step: 2, label: ['降水','Rain'], offset: [-37, 0], tag: [-4.93,2.89,.02],
    points: [[-4.62,3.16,-.14],[-4.8,2.75,-.08],[-4.95,2.27,.03],[-5.05,1.86,.1]] },
  { step: 2, label: ['海上降水','Rain at sea'], offset: [-55, 0], tag: [2.96,1.29,-1.14],
    points: [[3.25,2.8,-.8],[3.12,1.86,-.85],[2.93,.91,-.94],[2.8,.15,-1]] },
  { step: 3, label: ['地表径流','Runoff'], offset: [14, -23], tag: [-.94,.72,.43],
    points: [[-2.42,.59,1.12],[-1.48,.46,.37],[-.37,.28,-.55],[1.38,.09,.76]] },
  { step: 4, label: ['下渗','Infiltration'], short: 'Soaking in', offset: [-31, -2], tag: [-4,.04,2.67],
    points: [[-4.03,.77,2.61],[-4.05,.51,2.62],[-4.03,.1,2.62],[-4,-.32,2.63]] },
  { step: 4, label: ['地下径流','Groundwater flow'], short: 'Groundwater', offset: [0, 26], tag: [-1.12,-.64,2.67],
    points: [[-3.65,-.34,2.63],[-2,-.41,2.63],[.48,-1,2.63],[2.13,-.22,2.63]] },
  { step: 0, label: ['湖面蒸发','Lake evaporation'], short: 'Lake vapor', offset: [-55, 3], tag: [-3.22,1.33,.52],
    points: [[-3.19,.55,.41],[-3.34,.96,.4],[-3.1,1.49,.32],[-3.22,2.05,.23]] },
  { step: 5, label: ['植物蒸腾','Transpiration'], short: 'Leaf vapor', offset: [47, -21], tag: [-1.72,1.98,1.54],
    points: [[-1.87,1.19,1.95],[-1.31,1.77,1.58],[-1.96,2.47,.96],[-2.49,3.11,.31]] },
];
