export const discoveryTopics = [
  {
    id: 'cosmos',
    name: '宇宙',
    en: 'Cosmos',
    color: 'var(--chemistry)',
    description: '浏览八大行星，学习如何观测夜空，回顾人类载人航天的重要时刻。',
    descriptionEn: 'Explore the eight planets, learn to observe the night sky, and revisit milestones in human spaceflight.',
  },
  {
    id: 'geology',
    name: '地质',
    en: 'Geology',
    color: 'var(--math)',
    description: '从岩石纹理、地层和山谷中寻找地表变化的线索。',
    descriptionEn: 'Look for clues to changes in Earth’s surface in rock textures, layers and valleys.',
    questions: [
      { zh: '比较两块岩石的颗粒、颜色和层理，它们有哪些不同？', en: 'Compare the grains, colors and layers of two rocks. How do they differ?' },
      { zh: '看看河流弯道两侧的照片，岸边的形状和沉积物有什么差别？', en: 'Compare photographs of the two banks of a river bend. How do their shapes and sediments differ?' },
    ],
  },
  {
    id: 'ocean',
    name: '海洋',
    en: 'Ocean',
    color: 'var(--physics)',
    description: '从海浪、潮汐和洋流出发，观察海水如何运动。',
    descriptionEn: 'Explore how seawater moves through waves, tides and ocean currents.',
    questions: [
      { zh: '比较同一地点涨潮和退潮时的照片，水线移动到了哪里？', en: 'Compare photos of the same place at high and low tide. Where does the waterline move?' },
      { zh: '观察海浪的录像，连续几道浪抵达岸边的间隔相同吗？', en: 'Watch a recording of waves. Do successive waves reach the shore at equal intervals?' },
    ],
  },
  {
    id: 'ecology',
    name: '生态',
    en: 'Ecology',
    color: 'var(--biology)',
    description: '从身边的生境出发，观察生物之间以及生物与环境的关系。',
    descriptionEn: 'Explore nearby habitats and observe how organisms interact with one another and their surroundings.',
    questions: [
      { zh: '比较阳光下和阴凉处的小块地面，记录你看到的植物和昆虫。', en: 'Compare small sunny and shaded patches of ground. Record the plants and insects you see.' },
      { zh: '从一个熟悉的生物出发，画出它与食物、栖息地的关系。', en: 'Pick a familiar organism and sketch its links to its food and habitat.' },
    ],
  },
];
