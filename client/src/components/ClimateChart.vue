<script setup>
import { computed, ref } from 'vue';
import { useI18n } from '@/stores/i18n';
import { climates } from '@/data/geography';

const i18n = useI18n();
const t = (zh, en) => i18n.isEn ? en : zh;
const active = ref(1);
const month = ref(6);
const sample = computed(() => climates[active.value]);
const total = computed(() => sample.value.rain.reduce((sum, mm) => sum + mm, 0));
const range = computed(() => Math.max(...sample.value.temp) - Math.min(...sample.value.temp));
const monthName = (i) => t((i + 1) + ' 月', ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'][i]);
// 坐标轴范围固定，切换样本时图形可以直接比较。
const x = i => 65 + i * 42;
const y = temp => 262 - (temp + 10) * 6;
const line = computed(() => sample.value.temp.map((temp, i) => x(i) + ',' + y(temp)).join(' '));
</script>

<template>
  <div class="climate">
    <div class="tabs">
      <button v-for="(c, i) in climates" :key="i" :aria-pressed="active === i" @click="active = i">{{ t(...c.name) }}</button>
    </div>
    <div class="layout">
      <div class="plot">
        <div class="legend">
          <span>{{ t('月均温', 'Temperature') }} (°C)</span>
          <span>{{ t('月降水量', 'Precipitation') }} (mm)</span>
        </div>
        <div class="chart">
          <svg viewBox="0 0 598 300" role="img" :aria-label="t(...sample.name) + ' · ' + t('月均温与降水量', 'Monthly temperature and precipitation')">
            <g v-for="i in [0,1,2,3,4]" :key="i">
              <path :d="'M44 ' + (262 - i*60) + 'h504'" stroke="#d2d9cd" stroke-width="1.5"/>
              <text x="36" :y="268 - i*60" fill="#a24120" text-anchor="end">{{ i*10 - 10 }}</text>
              <text x="556" :y="268 - i*60" fill="#225b81">{{ i*75 }}</text>
            </g>
            <rect :x="x(month)-20" y="12" width="40" height="254" rx="5" fill="#ecdfb9" opacity=".75"/>
            <g v-for="(rain, i) in sample.rain" :key="i">
              <rect :x="x(i)-12" :y="262-rain*.8" width="24" :height="rain*.8" rx="2" :fill="month === i ? '#245d82' : '#79adbf'"/>
              <text :x="x(i)" y="288" fill="#244938" text-anchor="middle" :font-weight="i === month ? 700 : 400">{{ i+1 }}</text>
            </g>
            <polyline :points="line" stroke="#c0592d" stroke-width="3.5" fill="none"/>
            <circle v-for="(temp, i) in sample.temp" :key="i" :cx="x(i)" :cy="y(temp)" :r="month === i ? 8 : 5" fill="#b54921" stroke="white" stroke-width="2"/>
          </svg>
          <div class="columns">
            <button v-for="(temp, i) in sample.temp" :key="i"
              :aria-label="monthName(i) + ', ' + temp + '°C, ' + sample.rain[i] + ' mm'"
              :aria-pressed="i === month" @click="month = i"></button>
          </div>
        </div>
        <div class="readout">
          <button :aria-label="t('上个月', 'Previous month')" @click="month = (month + 11) % 12">←</button>
          <output>{{ monthName(month) }} <b>{{ sample.temp[month] }}°C</b> <b>{{ sample.rain[month] }} mm</b></output>
          <button :aria-label="t('下个月', 'Next month')" @click="month = (month + 1) % 12">→</button>
        </div>
        <small>{{ t('点击月份读数 · 北半球教学样本，非气象站实测数据', 'Choose a month · Illustrative Northern Hemisphere data, not station records') }}</small>
      </div>
      <div class="explain">
        <h3>{{ t(...sample.name) }}</h3>
        <dl>
          <div><dt>{{ t('气温年较差', 'Annual range') }}</dt><dd>{{ range }}°C</dd></div>
          <div><dt>{{ t('年降水量', 'Annual precipitation') }}</dt><dd>{{ total }} mm</dd></div>
        </dl>
        <p>{{ t(...sample.clue) }}</p>
        <details :key="active">
          <summary>{{ t(...sample.task) }}</summary>
          <p>{{ t(...sample.answer) }}</p>
        </details>
      </div>
    </div>
  </div>
</template>

<style scoped>
.climate { background: var(--card); border: 1px solid var(--rule); border-radius: 10px; overflow: hidden; color: var(--geo-ink); }
button, summary { cursor: pointer; }
button { border: 0; padding: 0; min-height: 44px; background: transparent; font-weight: 600; }
button:focus-visible { outline-offset: -3px; }
.tabs { display: grid; grid-template-columns: repeat(3,1fr); background: var(--geo-panel); }
.tabs button { padding: 14px 6px; }
.tabs button[aria-pressed=true] { background: var(--geo-ink); color: white; }
.tabs button:hover, summary:hover { text-decoration: underline; text-underline-offset: 4px; }
.layout { display: grid; grid-template-columns: 1.4fr 1fr; align-items: center; }
.plot { padding: clamp(20px, 2.5vw, 40px); background: var(--geo-paper); align-self: stretch; display: flex; flex-direction: column; justify-content: center; }
.legend, .readout, output, dl { display: flex; align-items: center; justify-content: space-between; }
.legend { font-size: 14px; }
.legend span { display: flex; align-items: center; gap: 6px; }
.legend span::before { content: ''; width: 16px; height: 3px; background: #c0592d; }
.legend span + span::before { height: 13px; width: 10px; background: #79adbf; }
.legend span:first-child, output b:first-child { color: #a24120; }
.legend span:last-child, output b:last-child { color: #225b81; }
.chart { position: relative; margin: 16px 0; }
svg { width: 100%; font-size: 17px; }
.columns { position: absolute; inset: 0 8.36% 0 7.36%; display: grid; grid-template-columns: repeat(12,1fr); }
.columns button:hover { background: #3939350f; }
.readout { background: #fffaf0; border-radius: 6px; }
.readout button { width: 44px; font-size: 21px; }
.readout button:hover { background: var(--geo-panel); }
output { gap: clamp(10px, 2vw, 26px); font-weight: 600; }
small { margin-top: 12px; color: var(--ink-3); }
.explain { padding: clamp(22px, 3vw, 42px); }
h3 { font-size: clamp(26px, 2.4vw, 36px); line-height: 1.25; }
dl { gap: 10px; margin: 20px 0; padding-block: 14px; border-block: 1px solid var(--rule); }
dt { font-size: 14px; color: var(--ink-2); }
dd { margin: 0; font-size: 22px; font-weight: 600; }
p { color: var(--ink-2); line-height: 1.9; }
summary { margin-top: 12px; padding-block: 10px; font-weight: 600; }
@media (max-width: 820px) {
  .layout { grid-template-columns: 1fr; }
  .tabs button { font-size: 14px; padding-inline: 4px; overflow-wrap: anywhere; }
  .plot { padding: 20px 12px; }
}
@media (max-width: 480px) {
  svg { font-size: 21px; }
  .legend, small { font-size: 12px; }
  output { font-size: 14px; }
}
@media (max-width: 390px) {
  .tabs:lang(en) { grid-template-columns: 1fr 1.35fr 1fr; }
  .tabs:lang(en) button { font-size: 12px; padding-inline: 2px; }
}
</style>
