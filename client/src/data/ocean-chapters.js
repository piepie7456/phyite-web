export const motionChapters = [
  {
    id: 'waves', name: ['海浪', 'Waves'],
    intro: ['追踪经过观测点的浪峰，看看波浪的周期和波长有什么关系。', 'Follow crests past a fixed point and see how wave period relates to wavelength.'],
    alt: ['卷起白色浪花的海浪', 'A curling wave breaks into white foam'],
  },
  {
    id: 'tides', name: ['潮汐', 'Tides'],
    intro: ['从一次高潮走到下一次高潮，看海水如何淹没又露出沙滩。', 'Watch the sea cover and uncover a beach between two high tides.'],
    alt: ['满月下的岩岸与潮池', 'Rocky shore and tide pools under a full moon'],
  },
  {
    id: 'currents', name: ['洋流', 'Currents'],
    intro: ['投下一枚浮标，改变洋流的速度，预测六小时后它会漂到哪里。', 'Release a buoy, change the speed of the current and predict where it will drift in six hours.'],
    alt: ['从上空俯瞰海面的涡旋和帆船', 'Eddies and a sailboat seen from above'],
  },
];

export const features = [
  {
    id: 'zones', name: ['海洋光照带', 'Ocean light zones'],
    intro: ['从鲸游弋的浅海到终年黑暗的海底，阳光能走多远？沿着水深刻度，看看生活在不同光照带的生物。', 'How far does sunlight travel? Follow the depth scale from whale feeding grounds to the dark seafloor and meet the life in each zone.'],
    image: 'twilight', alt: ['蓝色弱光中的橙色水母', 'An orange jellyfish in faint blue light'],
    action: ['探索光照带', 'Explore the zones'],
  },
  {
    id: 'dive', name: ['深海探测', 'Deep-sea exploration'],
    intro: ['下潜到海面以下 3,000 米，潜水器要承受近 300 个标准大气压。拖动深度滑块，看看沿途的光照和压强如何变化。', 'Pilot a submersible to 3,000 metres. Watch sunlight fade and the pressure outside approach 300 atmospheres.'],
    image: 'dive', alt: ['黄色科研潜水器用探照灯照亮海底', 'A yellow research submersible lights up the seafloor'],
    action: ['模拟下潜', 'Simulate a dive'],
  },
];

export const oceanChapters = [...motionChapters, ...features];
