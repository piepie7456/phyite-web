<script setup>
import { useI18n } from '@/stores/i18n';

defineProps({ scene: { type: String, required: true } });
const i18n = useI18n();
const t = (zh, en) => i18n.isEn ? en : zh;
const curve = Array.from({ length: 101 }, (_, i) => [70 + 3.8 * i, 278 - 130 * Math.log(1 + 3 * i / 100)]).join(' ');
</script>

<template>
  <figure>
    <svg viewBox="0 0 520 350" :aria-hidden="scene !== 'equation'" role="img" :aria-label="scene === 'equation' ? 'Δv = vₑ ln(m₀/m₁)' : undefined">
      <defs>
        <linearGradient id="flight-metal">
          <stop stop-color="#647585" />
          <stop offset=".38" stop-color="#f0f5fa" />
          <stop offset="1" stop-color="#637684" />
        </linearGradient>
      </defs>
      <g v-if="scene === 'equation'">
        <text x="260" y="54" class="formula">Δv = v<tspan dy="8" font-size="22">e</tspan><tspan dy="-8"> ln(m</tspan><tspan dy="8" font-size="22">0</tspan><tspan dy="-8"> / m</tspan><tspan dy="8" font-size="22">1</tspan><tspan dy="-8">)</tspan></text>
        <path d="M70 80V278H470" class="line" />
        <text x="39" y="86">Δv</text>
        <text x="466" y="332">m₀/m₁</text>
        <polyline :points="curve" fill="none" stroke="#83bcff" stroke-width="4" />
        <g v-for="n in 4" :key="n" :transform="'translate(' + (70 + (n - 1) * 380 / 3) + ' 278)'">
          <path :d="'M0 0V' + (-130 * Math.log(n))" class="guide" />
          <circle :cy="-130 * Math.log(n)" r="5" fill="#fc5637" />
          <text y="26">{{ n }}</text>
        </g>
      </g>
      <g v-else-if="scene === 'stages'">
        <g v-for="n in 3" :key="n" :transform="'translate(' + (160 * n - 60) + ' 0)'">
          <g :transform="'translate(0 ' + (110 - 26 * n) + ')'">
            <path d="M-19 44Q-16 16 0 0Q16 16 19 44Z" fill="#f1f5fb" />
            <rect x="-19" y="46" width="38" height="63" fill="#83bcff"/>
            <text y="85" fill="#071423">Ⅱ</text>
          </g>
          <g v-if="n !== 3" :transform="n === 1 ? 'translate(0 196)' : 'translate(-20 198) rotate(16)'" :opacity="n === 1 ? 1 : .55">
            <rect x="-19" width="38" height="94" fill="url(#flight-metal)" />
            <text y="54" fill="#071423">Ⅰ</text>
          </g>
          <text y="327">{{ [t('起飞','Liftoff'), t('分离','Separation'), t('继续加速','Acceleration')][n - 1] }}</text>
        </g>
        <path d="M155 170h36l-9 -9m9 9-9 9M315 170h36l-9 -9m9 9-9 9" class="line" />
      </g>
      <g v-else>
        <path d="M110 28H270M110 318H415M143 28V318M137 35l6 -7 6 7M137 311l6 7 6 -7" class="line"/>
        <text x="83" y="181">121 m</text>
        <path d="M240 146V70Q240 46 251 28Q262 46 262 70V146Z M240 149H262V318H240Z" fill="url(#flight-metal)" />
        <path d="M241 102l-10 23v21h10M261 102l10 23v21h-10M241 56l-6 15v8h6M261 56l6 15v8h-6" fill="#a9b6c4" />
        <path d="M269 86H320M269 235H320" class="line" />
        <text x="400" y="93">{{ t('星舰飞船', 'Starship') }}</text>
        <text x="400" y="242">{{ t('超级重型助推器', 'Super Heavy') }}</text>
      </g>
    </svg>
    <figcaption v-if="scene === 'equation'">{{ t('排气速度一定时，质量比每翻一倍，Δv 就增加 vₑ ln 2。图中从 1 到 2 和从 2 到 4 的曲线上升高度相同。', 'At constant exhaust velocity, each doubling adds vₑ ln 2 to Δv. The curve rises by the same amount from 1 to 2 as from 2 to 4.') }}</figcaption>
    <figcaption v-else-if="scene === 'stages'">{{ t('两级运载火箭示意图。第一级（灰色）分离后，第二级（蓝色）带着载荷继续飞行。', 'Two-stage launcher schematic. Stage I (grey) separates and stage II (blue) carries the payload onward.') }}</figcaption>
    <figcaption v-else>{{ t('2023 年第二次综合试飞时的星舰系统，高 121 米。', 'Starship and Super Heavy on the second integrated flight in 2023, 121 m tall.') }}</figcaption>
  </figure>
</template>

<style scoped>
figure { margin: 0; }
svg { width: 100%; display: block; background: radial-gradient(ellipse at center, #0d1c2c, transparent 74%); }
text { font-size: 19px; text-anchor: middle; }
text:not([fill]) { fill: var(--space-text); }
.formula { font: italic 34px Georgia, serif; }
.line, .guide { fill: none; stroke: var(--space-dim); stroke-width: 1.5; }
.guide { stroke-dasharray: 4 6; }
figcaption { margin: 14px auto 0; text-align: center; color: var(--space-muted); font-size: 15px; line-height: 1.7; }
</style>
