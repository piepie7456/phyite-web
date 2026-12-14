<script setup>
import { computed, onBeforeUnmount, ref } from 'vue';
import { useI18n } from '@/stores/i18n';

const i18n = useI18n();
const tr = (zh, en) => (i18n.isEn ? en : zh);
const time = ref(0);
const moving = ref(false);
const distance = ref(62);
const shift = computed(() => (100 * (100 - distance.value)) / distance.value);
const starY = computed(() => 224 - 1.8 * distance.value);
let frame;
function stop() {
  cancelAnimationFrame(frame);
  moving.value = false;
}
function toss() {
  if (moving.value) return stop();
  if (time.value >= 1) time.value = 0;
  const start = performance.now() - time.value * 2700;
  moving.value = true;
  function tick(now) {
    time.value = Math.max(0, Math.min(1, (now - start) / 2700));
    if (time.value < 1) frame = requestAnimationFrame(tick);
    else stop();
  }
  frame = requestAnimationFrame(tick);
}
onBeforeUnmount(stop);
</script>

<template>
  <div class="experiments">
    <article>
      <h3>{{ tr('地面在动，球会落在身后吗？', 'Would a ball land behind you?') }}</h3>
      <p>
        {{
          tr(
            '地面匀速向右，试着竖直抛球。',
            'Toss a ball straight up as the ground moves to the right.',
          )
        }}
      </p>
      <svg
        viewBox="0 0 410 275"
        role="img"
        :aria-label="
          tr(
            '左边假设球失去水平速度，右边球保持与人相同的水平速度。',
            'Left, the ball loses its horizontal motion. Right, the ball keeps pace with the thrower.',
          )
        "
      >
        <line x1="205" x2="205" y1="16" y2="255" stroke="#344253" />
        <g v-for="i in [0, 1]" :key="i" :transform="'translate(' + i * 205 + ' 0)'">
          <text x="102" y="27" :fill="i ? '#8cd6ff' : '#f6bc78'">
            {{ i ? tr('保留水平速度', 'Shared motion') : tr('失去水平速度', 'Lost motion') }}
          </text>
          <path d="M10 220H195" stroke="#8ca2b8" />
          <path v-for="k in 12" :key="k" :d="'M' + (10 + ((k * 15 + 130 * time) % 180)) + ' 222v6'" stroke="#738396" />
          <path d="M55 251h94l-6 -5m6 5 -6 5" stroke="#93a8c2" fill="none" />
          <path
            :d="i ? 'M37 166Q102 -58 167 166' : 'M37 166V54'"
            stroke-dasharray="4 5"
            fill="none"
            :stroke="i ? '#8cd6ff' : '#f6bc78'"
          />
          <g
            :transform="'translate(' + (37 + 130 * time) + ' 0)'"
            stroke="#c7d6e6"
            stroke-width="3"
            fill="none"
            stroke-linecap="round"
          >
            <circle cx="-9" cy="163" r="7" />
            <path d="M-9 171v27l-9 21m9 -21 10 21m-22 -33 12 -7 9 -13" />
          </g>
          <circle
            :cx="37 + i * 130 * time"
            :cy="166 - 448 * time * (1 - time)"
            r="6"
            :fill="i ? '#8cd6ff' : '#f6bc78'"
          />
        </g>
      </svg>
      <div class="control">
        <button type="button" @click="toss">
          {{ moving ? tr('暂停', 'Pause') : time >= 1 ? tr('再抛一次', 'Replay') : tr('播放', 'Play') }}
        </button>
        <input
          v-model.number="time"
          :aria-label="tr('抛球进度', 'Toss progress')"
          min="0"
          max="1"
          step=".001"
          type="range"
          @input="stop"
        />
      </div>
      <p>
        {{
          tr(
            '球离手时已有你的水平速度，仍会落回手边。忽略空气阻力和自转造成的微小偏转。',
            'The ball keeps your horizontal speed. Drag and small rotational effects are omitted.',
          )
        }}
      </p>
    </article>
    <article>
      <h3>{{ tr('地球换了位置，星星怎么没动？', 'Why did the stars seem fixed?') }}</h3>
      <p>
        {{
          tr(
            '相隔半年看同一颗近星，背景会错开多少？',
            'How far does a nearby star appear to shift in six months?',
          )
        }}
      </p>
      <svg
        viewBox="0 0 410 275"
        role="img"
        :aria-label="
          tr(
            '相隔半年，两条视线穿过同一颗近星。近星越远，投影越接近。',
            'Two sightlines six months apart converge as the star recedes.',
          )
        "
      >
        <text x="205" y="22" fill="#bbcde4">{{ tr('遥远的恒星背景', 'Distant stars') }}</text>
        <path d="M12 44H398" stroke="#445771" />
        <text v-for="k in 12" :key="k" :x="k * 32 - 5" y="48" fill="#9db4cd">✧</text>
        <ellipse cx="205" cy="224" rx="100" ry="24" fill="none" stroke="#7a92ac" />
        <g v-for="i in [-1, 1]" :key="i" :fill="i < 0 ? '#83caff' : '#ff996f'">
          <line
            :x1="205 + i * 100"
            y1="224"
            :x2="205 - i * shift"
            y2="44"
            stroke-dasharray="6 4"
            :stroke="i < 0 ? '#83caff' : '#ff996f'"
            stroke-width="1.6"
          />
          <circle :cx="205 - i * shift" cy="44" r="5" />
          <circle :cx="205 + i * 100" cy="224" r="8" />
          <text :x="205 + i * 100" y="261">
            {{ i < 0 ? tr('地球 A', 'Earth A') : tr('半年后 B', '6 months later') }}
          </text>
        </g>
        <circle cx="205" :cy="starY" r="7" fill="#fff0ba" />
        <text x="250" :y="Math.max(76, starY + 5)" fill="#fff0ba">{{ tr('近星', 'Star') }}</text>
        <circle cx="205" cy="224" r="13" fill="#ffc567" />
        <text x="205" y="201" fill="#ffc567">{{ tr('太阳', 'Sun') }}</text>
      </svg>
      <label class="control">
        {{ tr('较近', 'Near') }}
        <input
          v-model.number="distance"
          type="range"
          min="40"
          max="98"
          :aria-label="tr('恒星距离示意', 'Illustrative stellar distance')"
        />
        {{ tr('较远', 'Far') }}
      </label>
      <p>
        {{
          tr(
            '恒星越远，视差越小。早期仪器测不出这种位移，图中已放大。',
            'Greater distance means smaller parallax. Early instruments missed this tiny shift, exaggerated here.',
          )
        }}
      </p>
    </article>
  </div>
</template>
<style scoped>
.experiments {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: clamp(26px, 5vw, 64px);
  margin: 42px 0;
}
article {
  display: flex;
  flex-direction: column;
  gap: 14px;
}
h3 {
  font-size: clamp(22px, 2vw, 28px);
  line-height: 1.4;
}
svg {
  width: 100%;
  margin-top: auto;
  background: radial-gradient(ellipse at 50% 60%, #14253a, #080f19);
  font-size: 15px;
  text-anchor: middle;
}
p {
  color: #c9d6e3;
  line-height: 1.85;
}
.control {
  display: flex;
  align-items: center;
  gap: 14px;
  min-height: 44px;
  color: var(--brass);
  font-size: 14px;
}
button {
  border: 1px solid var(--brass);
  background: transparent;
  color: inherit;
  min-height: 44px;
  padding: 0 14px;
  cursor: pointer;
}
input {
  flex: 1;
  min-width: 40px;
  accent-color: var(--brass);
  height: 38px;
  cursor: pointer;
}
@media (max-width: 760px) {
  .experiments {
    grid-template-columns: 1fr;
  }
  article + article {
    margin-top: 18px;
  }
}
</style>
