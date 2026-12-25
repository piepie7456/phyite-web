// A simplified forest profile. R is the underlying rock, not a soil horizon.
export const horizons = [
  {
    code: 'O', color: '#644333',
    name: ['有机层', 'Organic layer'], feature: ['枯枝落叶', 'Leaf litter'],
    body: ['草丛下的落叶、枯枝逐渐分解，形成富含有机质的薄层。它像一层松软的毯子，能截留一部分雨水，减轻雨滴对土面的冲击。', 'Fallen leaves and twigs decay beneath the grass. This soft blanket holds some rain and cushions the impact of drops on the ground.'],
  },
  {
    code: 'A', color: '#8f5232',
    name: ['表土层', 'Topsoil'], feature: ['腐殖质与根系', 'Humus and roots'],
    body: ['腐殖质和矿物颗粒混在一起，土色较深。根系和土壤动物留下的通道让雨水进入土中。较小的孔隙能留住水，根可以吸收其中一部分。', 'Humus mixes with mineral grains, darkening the soil. Channels left by roots and soil animals let rain in. Smaller pores hold water, some of which roots can absorb.'],
  },
  {
    code: 'B', color: '#c16c38',
    name: ['底土层', 'Subsoil'], feature: ['黏粒与铁氧化物', 'Clay and iron oxides'],
    body: ['上层淋下的黏粒、铁的化合物等可在这里积聚，铁氧化物能让土壤呈红褐色。黏粒多时，细孔能留住较多水，但水往下走得较慢，有些水根也吸不到。', 'Clay and iron compounds can accumulate here. Iron oxides give this layer a rusty color. Fine pores in clay hold water and slow drainage, sometimes binding water too tightly for roots.'],
  },
  {
    code: 'C', color: '#d2985f',
    name: ['母质层', 'Parent material'], feature: ['风化碎岩', 'Weathered rock'],
    body: ['这里的岩石已经风化破碎，仍能看见大块岩屑。岩屑之间连通的空隙可以导水，细碎物质填满空隙时，水就不容易通过。', 'The rock here has weathered into fragments. Water can travel through connected gaps, but fine sediment can fill those gaps and slow the flow.'],
  },
  {
    code: 'R', color: '#596474',
    name: ['基岩', 'Bedrock'], feature: ['岩体与裂隙', 'Rock fractures'],
    body: ['土壤下方是坚硬的岩体。完整致密的岩石透水性低，连通的裂隙却能让水继续下渗，补给地下水。地下水也可能沿坡缓慢流向溪流。', 'Below the soil lies solid rock. Dense rock transmits little water, but connected fractures can carry it deeper to recharge groundwater. Groundwater can slowly feed streams downslope.'],
  },
];

export const paths = [
  { key: 'intercept', color: '#567947', name: ['枝叶截留', 'Interception'] },
  { key: 'stored', color: '#158681', name: ['土壤储水', 'Soil storage'] },
  { key: 'drain', color: '#3967a3', name: ['深层下渗', 'Deep drainage'] },
  { key: 'runoff', color: '#b05928', name: ['地表径流', 'Surface runoff'] },
];

// One-hour event, mm. Illustrative capacities, not measured soil parameters.
// Bare surface is compacted. The root-zone bucket starts with the same deficit.
export function waterBudget(rain, forest, wet, time = 1) {
  const total = rain * time;
  const intercept = forest ? Math.min(3, total) : 0;
  const throughfall = total - intercept;
  const room = wet ? 4 : 24;
  // Both surface intake and the space available above a slow-draining layer
  // constrain how much of the rain can enter. Excess leaves as runoff.
  const infiltrated = Math.min(throughfall, (forest ? 50 : 18) * time, room + 16 * time);
  const stored = Math.min(room, infiltrated);
  return { intercept, stored, drain: infiltrated - stored, runoff: throughfall - infiltrated };
}
