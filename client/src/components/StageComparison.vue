<script setup>
import { useI18n } from '@/stores/i18n';

const i18n = useI18n();
const t = (zh, en) => i18n.isEn ? en : zh;
const first = 3 * Math.log(12 / 6);
const cases = [
  { separated: false, start: 6, end: 4 },
  { separated: true, start: 4, end: 2 },
].map(row => {
  const second = 3 * Math.log(row.start / row.end);
  return { ...row, second, total: first + second };
});
const gain = cases[1].total - cases[0].total;
</script>

<template>
  <div class="example">
    <h3>{{ t('同样的推进剂，分离能多获得多少速度？', 'How much does separation change Δv with the same propellant?') }}</h3>
    <p>{{ t(
      '用一个简化的算例来比较。假设两级沿同一方向加速，有效排气速度都是 3 km/s。运载火箭的初始质量为 12 吨，第一级消耗 6 吨推进剂后还剩 6 吨，其中 2 吨是已用完的第一级。两种情况下，第一级贡献的速度增量都是 3 × ln(12/6) ≈ 2.08 km/s。',
      'Consider a simplified example. Both stages accelerate in the same direction with an effective exhaust velocity of 3 km/s. The vehicle starts at 12 tonnes. After burning 6 tonnes of propellant, it has 6 tonnes left, including the 2-tonne empty first stage. The first burn gives the same change in velocity in both cases, 3 × ln(12/6) ≈ 2.08 km/s.'
    ) }}</p>
    <p>{{ t(
      '无论第一级是否分离，第二级都消耗 2 吨推进剂。分别用第二级点火前和燃烧结束时的总质量计算质量比，再把两段的速度增量相加。',
      'The second stage burns 2 tonnes of propellant either way. Use the total mass before and after that burn to find its mass ratio, then add the velocity changes from the two burns.'
    ) }}</p>
    <figure>
      <figcaption>
        <span>{{ t('第一级 Δv', 'Stage I Δv') }}</span>
        <span>{{ t('第二级 Δv', 'Stage II Δv') }}</span>
      </figcaption>
      <div v-for="row in cases" :key="row.start" class="scenario">
        <div class="label">
          <strong>{{ row.separated ? t('分离第一级', 'Release stage I') : t('保留第一级', 'Keep stage I') }}</strong>
          <b>{{ row.total.toFixed(2) }} km/s</b>
        </div>
        <div class="track">
          <span :style="{ width: 100 * first / cases[1].total + '%' }">{{ first.toFixed(2) }}</span>
          <span :style="{ width: 100 * row.second / cases[1].total + '%' }">{{ row.second.toFixed(2) }}</span>
        </div>
        <small>{{ t('第二级燃烧期间的总质量', 'Total mass during the second burn') }} {{ row.start }} t → {{ row.end }} t
          · Δv₂ = 3 × ln({{ row.start }}/{{ row.end }}) ≈ {{ row.second.toFixed(2) }} km/s</small>
      </div>
    </figure>
    <p>{{ t(
      '分离后，第二段的质量比从 1.5 提高到 2，总速度增量多了约 ',
      'Separation raises the mass ratio for the second burn from 1.5 to 2. The total velocity gain increases by about '
    ) }}<b>{{ gain.toFixed(2) }} km/s</b>{{ t(
      '。差别全部来自第二级。这里的 Δv 是推进产生的理想速度增量，实际入轨还要考虑重力、空气阻力和飞行方向的变化。',
      '. The entire difference comes from the second burn. This is the ideal change in velocity due to propulsion. Reaching orbit also involves gravity, drag and changes in direction.'
    ) }}</p>
  </div>
</template>

<style scoped>
.example { margin-top: 24px; }
h3 { font-size: clamp(19px, 1.45vw, 23px); line-height: 1.45; margin-bottom: 12px; }
p { font-size: clamp(16px, 1.15vw, 18px); line-height: 1.9; color: #d3dbe5; margin-bottom: .85em; }
figure { background: #071321; padding: clamp(16px, 2vw, 28px); margin: 20px 0; font-variant-numeric: tabular-nums; }
figcaption, .label, .track { display: flex; align-items: center; }
figcaption { flex-wrap: wrap; gap: 6px 20px; font-size: 14px; color: var(--space-muted); }
figcaption span::before { content: ''; display: inline-block; width: .8em; height: .8em; margin-right: 8px; }
figcaption span:first-child::before, .track span:first-child { background: var(--physics); }
figcaption span:last-child::before, .track span:last-child { background: #ff947b; }
.scenario { margin-top: 18px; }
.label { justify-content: space-between; gap: 6px; flex-wrap: wrap; }
.track { margin: 6px 0; background: #17283a; color: #071321; line-height: 2; text-align: center; font-weight: 700; font-size: 15px; }
small { display: block; color: var(--space-muted); font-size: 14px; }
p b { color: var(--physics); white-space: nowrap; }
</style>
