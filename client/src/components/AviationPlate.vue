<script setup>
defineProps({ type: { type: String, required: true }, labels: Array });
</script>

<template>
  <svg viewBox="0 0 600 360" fill="none" stroke-linejoin="round" aria-hidden="true">
    <defs>
      <linearGradient :id="type + '-silk'" x2="0" y2="1">
        <stop stop-color="#cbe7ff"/><stop offset=".35" stop-color="#87b8e7"/><stop offset="1" stop-color="#365985"/>
      </linearGradient>
      <pattern :id="type + '-grid'" width="30" height="30" patternUnits="userSpaceOnUse">
        <path d="M30 0H0V30" stroke="#86caff" opacity=".13"/>
      </pattern>
    </defs>
    <rect width="600" height="360" :fill="'url(#' + type + '-grid)'"/>
    <path d="M20 180H580 M300 15V345" stroke="#93caff" stroke-dasharray="8 6" opacity=".35"/>
    <g v-if="type === 'balloon'">
      <g stroke="#99c7ed" stroke-width="1.5">
        <path v-for="s in [-1,1]" :key="s" :transform="'translate(300) scale('+s+' 1)'"
          d="M-74 213L-25 287H0 M-46 238L-14 287 M-26 255L-9 287"/>
        <path d="M272 283H328L322 306H278Z" fill="#314b6b"/>
        <path v-for="i in 5" :key="i" :d="'M'+(277+i*7)+' 284v21'"/>
      </g>
      <path d="M275 259C266 227 188 211 188 128 A112 102 0 0 1 412 128 C412 211 334 227 325 259Z"
        fill="url(#balloon-silk)" stroke="#cce9ff"/>
      <g v-for="s in [-1,1]" :key="s" :transform="'translate(300) scale('+s+' 1)'" stroke="#173656">
        <path d="M0 26C-80 26 -138 149 -54 216L-16 259H-9C-80 169 -84 49 0 26Z" fill="#1f466e"/>
        <path d="M0 26C-38 51 -39 143 -5 259H0Z" fill="#234a76"/>
        <path d="M0 26 C-93 26 -134 162 -62 213 M-7 259Q-47 119 0 26"/>
        <path d="M-109 103Q-66 118 0 119 M-110 109Q-66 124 0 125 M-108 155Q-56 168 0 167 M-106 161Q-56 174 0 173" stroke="#daf0ff" stroke-width="2"/>
      </g>
      <path d="M285 277Q278 268 300 242Q297 259 309 255Q319 271 311 277Z" fill="#ff805b"/>
      <path d="M129 219V87L120 99M129 87L138 99 M471 219V87L462 99M471 87L480 99" stroke="#ff7859" stroke-width="2"/>
      <g stroke="#76b8f1"><path d="M188 50H412M188 43V57M412 43V57 M188 68V144M412 68V144" stroke-dasharray="4 4"/></g>
    </g>
    <g v-else-if="type === 'airship'" stroke="#c4e3ff">
      <path d="M48 147Q272 -22 552 147Q281 282 48 147Z" fill="url(#airship-silk)"/>
      <g stroke="#254467">
        <path v-for="curve in [-126,-74,-26,20,56,98]" :key="curve" :d="'M48 147 Q288 '+(147+curve)+' 552 147'"/>
        <path v-for="x in 15" :key="x" :d="'M'+(48+x*31.5)+' '+(147-x*(16-x)*1.31)+' q'+(8-x)*2+' 72 0 '+x*(16-x)*2.31"/>
      </g>
      <path d="M51 147L192 235H410L547 147M98 170L207 235L154 192L238 235L214 206L268 235L270 213L301 235L329 212L336 235L386 208L367 235L438 193L395 235L503 170M192 235L306 282L410 235M238 235L272 282L299 235L334 282L369 235"/>
      <path d="M197 235L126 264L157 229L133 208Z M244 280H362L338 294H259Z" fill="#58789f"/>
      <path d="M279 280V254H300V280M319 280V266H337V280M231 277H279"/>
      <circle cx="309" cy="273" r="11"/>
      <path d="M231 277Q207 220 230 250L231 277Q254 336 232 303Z" fill="#ff805b" stroke="#ff805b"/>
      <path d="M212 267H106L117 260M106 267L117 274M212 288H144L155 281M144 288L155 295" stroke="#ff805b" stroke-width="2"/>
    </g>
    <g v-else stroke="#97bbd9">
      <g v-for="s in [-1,1]" :key="s" :transform="'translate(0 180) scale(1 '+s+')'">
        <path d="M104 94Q83 99 102 110C159 127 270 105 373 84L379 75Q247 86 104 94Z" fill="url(#engine-silk)"/>
        <path d="M163 19L183 86H164L139 18Z" fill="#6e95c2"/>
        <path d="M189 39Q222 72 352 52L453 36L436 31L359 40Q257 56 225 32Z" fill="#789abd"/>
        <path v-for="i in 7" :key="i" :d="'M'+(190+i*10)+' 20l10 '+(19+i*1.1)" stroke-width="5"/>
        <path v-for="i in 5" :key="i" :d="'M'+(340+i*11)+' 13l-7 '+(26-i)" stroke-width="5"/>
        <path d="M35 65C194 64 310 83 540 57L526 51M540 57L528 65" stroke="#6fcfff" stroke-width="3"/>
        <path d="M39 33L190 31L279 32Q310 22 339 26L548 22L534 16M548 22L534 29" stroke="#ff805b" stroke-width="3"/>
      </g>
      <path d="M94 180Q126 154 194 163H368L481 180L368 197H194Q126 206 94 180Z" fill="url(#engine-silk)"/>
      <path d="M172 99L137 41H74M328 111L413 38H494M310 211L378 314H482"/>
      <g font-size="17" fill="white" stroke="none">
        <text x="73" y="34">{{ labels[0] }}</text><text x="414" y="31">{{ labels[1] }}</text>
        <text x="388" y="307">{{ labels[2] }}</text>
      </g>
    </g>
  </svg>
</template>

<style scoped>
svg { width: 100%; background: radial-gradient(ellipse, #162c47, #07101c); border: 1px solid var(--rule); }
</style>
