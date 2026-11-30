/**
 * 学科与阶段定义。颜色与 tokens.css 中 --math / --physics / --chemistry 保持一致。
 * name/motto/desc 为中文；en 为英文名，mottoEn/descEn 为英文文案。
 */
export const subjects = [
  {
    id: 'math',
    name: '数学',
    en: 'Mathematics',
    glyph: '∫',
    color: 'var(--math)',
    motto: '在形与数之间，看见结构。',
    mottoEn: 'See structure between shape and number.',
  },
  {
    id: 'physics',
    name: '物理',
    en: 'Physics',
    glyph: 'ψ',
    color: 'var(--physics)',
    motto: '让定律动起来，让直觉追上公式。',
    mottoEn: 'Set the laws in motion; let intuition catch up with formulas.',
  },
  {
    id: 'chemistry',
    name: '化学',
    en: 'Chemistry',
    glyph: '⌬',
    color: 'var(--chemistry)',
    motto: '从原子到分子，观察变化的发生。',
    mottoEn: 'From atoms to molecules — watch change happen.',
  },
  {
    id: 'biology',
    name: '生物',
    en: 'Biology',
    glyph: '❦',
    color: 'var(--biology)',
    motto: '从细胞到种群，看见生命的运行规律。',
    mottoEn: 'From cells to populations — see how life runs.',
  },
];

export const stages = [
  { id: 'junior', name: '初中', en: 'Junior High', roman: 'I', desc: '直观感受，建立概念', descEn: 'Build intuition and grasp concepts' },
  { id: 'senior', name: '高中', en: 'Senior High', roman: 'II', desc: '定量分析，掌握规律', descEn: 'Analyze quantitatively, master the laws' },
  { id: 'university', name: '大学', en: 'University', roman: 'III', desc: '抽象建模，深入原理', descEn: 'Model abstractly, dig into principles' },
];

export const subjectById = Object.fromEntries(subjects.map((s) => [s.id, s]));
export const stageById = Object.fromEntries(stages.map((s) => [s.id, s]));

/** 按界面语言取学科/学段名称（name 为中文，en 为英文） */
export const localName = (item, isEn) => (isEn ? item.en : item.name);
