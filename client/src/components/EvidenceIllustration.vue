<script setup>
import { useI18n } from '@/stores/i18n';

defineProps({ step: Number, description: String });
const i18n = useI18n();
const tr = (zh, en) => (i18n.isEn ? en : zh);
</script>

<template>
  <svg viewBox="0 0 600 245" role="img" :aria-label="description">
    <defs>
      <radialGradient id="stellar-light">
        <stop stop-color="#fff" />
        <stop offset=".2" stop-color="#b0dfff" stop-opacity=".68" />
        <stop offset="1" stop-color="#72a9ff" stop-opacity="0" />
      </radialGradient>
      <linearGradient id="dust-tail" x2="1" y2="0">
        <stop stop-color="#defff8" />
        <stop offset="1" stop-color="#87bdff" stop-opacity="0" />
      </linearGradient>
      <radialGradient id="pendulum-bob" cx=".34" cy=".26" r=".75">
        <stop stop-color="#fff8cd" />
        <stop offset=".45" stop-color="#d39648" />
        <stop offset="1" stop-color="#613723" />
      </radialGradient>
    </defs>
    <g v-if="step !== 5" fill="#dceaff">
      <circle v-for="n in 105" :key="n" :cx="(n * 193) % 600" :cy="(n*n*37 + 5*n) % 243"
        :r=".4 + (n % 7) / 7" :opacity=".18 + (n % 5) / 9" />
    </g>

    <g v-if="step === 0">
      <g transform="translate(135 104)">
        <path d="M-100 35L-56 -9L0 0L45 -42L104 -20" stroke="#809cbc" fill="none" stroke-dasharray="4 5" />
        <circle v-for="([x,y], i) in [[-100,35],[-56,-9],[45,-42],[104,-20]]" :key="i" :cx="x" :cy="y" r="3" />
        <circle r="75" fill="url(#stellar-light)" />
        <path d="M0 -63L4 -5L53 0L4 5L0 63L-4 5L-53 0L-4 -5Z" />
        <circle r="8" />
      </g>
      <g transform="translate(357 150) rotate(-26)">
        <path d="M0 0 Q128 -5 250 -44 L250 42 Q102 35 0 0" fill="url(#dust-tail)" opacity=".64" />
        <path d="M0 0 Q150 24 240 90 Q100 40 0 6" fill="url(#dust-tail)" opacity=".45" />
        <circle r="39" fill="url(#stellar-light)" />
        <circle r="6" />
      </g>
      <text x="135" y="222">{{ tr('1572 · 新星', '1572 · Nova') }}</text>
      <text x="444" y="222">{{ tr('1577 · 彗星', '1577 · Comet') }}</text>
    </g>

    <g v-else-if="step === 1">
      <ellipse cx="300" cy="122" rx="210" ry="105" fill="none" stroke="#dfba7d" stroke-width="1.7" />
      <path d="M90 122H510" stroke="#9db4cf" stroke-dasharray="4 6" />
      <circle cx="300" cy="122" r="3" fill="#abc3de" />
      <image href="/images/cosmos/bodies/sun-720.webp" x="87" y="91" width="62" height="62" />
      <path d="M118 122L405 31" stroke="#e3bc77" />
      <image href="/images/cosmos/bodies/mars-720.webp" x="373" y="13" width="64" height="36" />
      <text x="175" y="174">{{ tr('太阳在焦点', 'Sun at focus') }}</text>
      <text x="300" y="151">{{ tr('中心', 'Center') }}</text>
      <text x="475" y="38">{{ tr('行星', 'Planet') }}</text>
    </g>

    <g v-else-if="step === 2">
      <image href="/images/cosmos/bodies/jupiter-720.webp" x="10" y="31" width="290" height="162" />
      <circle v-for="x in [30,62,239,281]" :key="x" :cx="x" cy="112" r="4" />
      <circle cx="418" cy="112" r="45" fill="#293448" />
      <path d="M418 67A45 45 0 0 1 418 157A26 45 0 0 0 418 67" fill="#fff3d2" />
      <circle cx="528" cy="112" r="29" fill="#293448" />
      <path d="M528 83A29 29 0 0 1 528 141A18 29 0 0 1 528 83" fill="#fff3d2" />
      <text x="155" y="222">{{ tr('木星与四颗卫星', 'Jupiter and four moons') }}</text>
      <text x="470" y="222">{{ tr('金星的盈亏', 'Phases of Venus') }}</text>
    </g>

    <g v-else-if="step === 3">
      <image href="/images/cosmos/bodies/earth-720.webp" x="99" y="29" width="250" height="140" />
      <ellipse cx="224" cy="99" rx="130" ry="93" fill="none" stroke="#7594b3" stroke-dasharray="4 6" />
      <circle cx="354" cy="99" r="15" fill="#ccc8bc" />
      <path d="M354 80V15m-6 9 6 -9 6 9" stroke="#8edfff" stroke-width="3" fill="none" />
      <path d="M334 99H278m9 -6 -9 6 9 6" stroke="#ffce81" stroke-width="3" fill="none" />
      <text x="435" y="42" fill="#8edfff">{{ tr('月球速度', 'Velocity') }}</text>
      <text x="311" y="136" fill="#ffce81">{{ tr('引力', 'Gravity') }}</text>
      <text x="224" y="223">{{ tr('月球绕地球运行', 'The Moon orbits Earth') }}</text>
    </g>

    <g v-else-if="step === 4">
      <path d="M35 32H565" stroke="#7898b7" stroke-dasharray="3 6" />
      <ellipse cx="300" cy="183" rx="153" ry="26" stroke="#728199" fill="none" />
      <path d="M147 183L423 32" stroke="#8ad7ff" stroke-width="2" />
      <path d="M453 183L177 32" stroke="#ebb877" stroke-width="2" />
      <circle cx="423" cy="32" r="6" fill="#8ad7ff" />
      <circle cx="177" cy="32" r="6" fill="#ebb877" />
      <circle cx="300" cy="99" r="30" fill="url(#stellar-light)" />
      <circle cx="300" cy="99" r="6" />
      <text x="300" y="65">{{ tr('近星', 'Near star') }}</text>
      <image href="/images/cosmos/bodies/sun-720.webp" x="281" y="164" width="38" height="38" />
      <image v-for="x in [147,453]" :key="x" href="/images/cosmos/bodies/earth-720.webp" :x="x-37" y="162" width="74" height="42" />
      <text x="147" y="226">{{ tr('地球', 'Earth') }}</text>
      <text x="453" y="226">{{ tr('半年后', 'Six months later') }}</text>
    </g>

    <g v-else>
      <g transform="translate(300 175) scale(1 .31)" fill="none" stroke="#819bb2">
        <circle r="186" />
        <circle r="154" stroke-opacity=".42" />
        <path v-for="n in 60" :key="n" :transform="'rotate(' + n*6 + ')'" :d="n % 5 ? 'M0 -186V-174' : 'M0 -186V-155'" />
        <path d="M-168 0H168" stroke="#a4d9ff" stroke-dasharray="8 5" stroke-width="4" />
        <path d="M-168 0H168" transform="rotate(-36)" stroke="#edbf78" stroke-width="5" />
      </g>
      <path d="M300 9L163 175" stroke="#a4d9ff" stroke-dasharray="4 5" />
      <circle cx="163" cy="175" r="15" fill="#94d4ff" opacity=".45" />
      <path d="M300 9L411 150" stroke="#ebc489" stroke-width="2" />
      <circle cx="411" cy="150" r="18" fill="url(#pendulum-bob)" />
      <text x="118" y="110" fill="#a4d9ff">{{ tr('起初的摆向', 'Initial swing') }}</text>
      <text x="481" y="93" fill="#edbf78">{{ tr('数小时后', 'Hours later') }}</text>
    </g>
  </svg>
</template>

<style scoped>
svg {
  display: block;
  width: 100%;
  margin-bottom: 16px;
  background: radial-gradient(ellipse, #15253b, #060d17 75%);
  fill: #f3f7fe;
  text-anchor: middle;
  font-size: 19px;
}
image { mix-blend-mode: screen; }
@media (max-width: 600px) {
  svg { font-size: 22px; }
}
</style>
