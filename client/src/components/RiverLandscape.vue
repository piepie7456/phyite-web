<template>
  <!-- 斜视示意图。分流河道与主河道共用河口，浅色内岸表示点沙坝。 -->
  <svg viewBox="0 0 1200 420" aria-hidden="true" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <linearGradient id="riverSky" x2="0" y2="1">
        <stop stop-color="#94c7ce"/><stop offset="1" stop-color="#ffedbf"/>
      </linearGradient>
      <linearGradient id="riverMeadow" x2=".2" y2="1">
        <stop stop-color="#92ba89"/><stop offset="1" stop-color="#e2d58e"/>
      </linearGradient>
      <linearGradient id="riverSea" x2=".6" y2="1">
        <stop stop-color="#a3dad1"/><stop offset="1" stop-color="#398d9e"/>
      </linearGradient>
      <pattern id="fieldRows" width="9" height="10" patternUnits="userSpaceOnUse" patternTransform="rotate(40)">
        <rect width="9" height="10" fill="#d9b964"/><path d="M0 0V10" stroke="#b4854a" stroke-width="3"/>
      </pattern>
      <pattern id="wavelets" width="78" height="37" patternUnits="userSpaceOnUse">
        <path d="M4 14h24m13 15h29M30 10h9" fill="none" stroke="white" opacity=".35" stroke-linecap="round" stroke-width="2"/>
      </pattern>
      <g id="firTree">
        <path d="M0 0v-12" stroke="#76563c" stroke-width="3"/>
        <path d="M0-36l-8 18h4l-7 12H11L4-18h4Z" fill="#28604e"/>
        <path d="M0-36l-8 18h4l-7 12H0Z" fill="#478363"/>
      </g>
      <g id="riverHouse">
        <path d="M0 0v-17l10-10 10 10V0Z" fill="#fff2d0"/>
        <path d="M20 0v-17h23V0" fill="#d0a67a"/>
        <path d="M10-27h24l12 11H20Z" fill="#b24e36"/>
        <path d="M7 0v-10h6V0M25-12h5v6h-5M34-12h5v6h-5" fill="#535353"/>
      </g>
      <path id="riverChannel" d="M339 255Q360 317 431 301C495 286 456 225 530 224C624 222 611 318 551 331C468 349 522 395 665 361C731 345 651 277 725 274C801 270 782 361 858 347Q902 340 929 313"/>
    </defs>
    <rect width="1200" height="218" fill="url(#riverSky)"/>
    <circle cx="955" cy="79" r="43" fill="#fff4cb"/>
    <g fill="#fffbec" opacity=".75">
      <path d="M458 86q8-13 26-11 27-47 67-6 26-8 39 17Z"/>
      <path d="M738 52q5-11 24-10 21-34 53 0 21-3 28 10Z"/>
      <path d="M1023 120q7-16 28-14 22-35 57-4 22-7 45 18Z"/>
    </g>
    <path d="M0 182L305 64 408 140 492 103 562 151 680 89 750 143 811 115 900 157 975 136 1062 182V217H0Z" fill="#7bab9f"/>
    <path d="M381 181L523 134 634 162 717 130 796 165 888 143 1030 196H344Z" fill="#619386"/>
    <path d="M0 215Q332 152 688 177Q870 174 1059 210L1086 420H0Z" fill="url(#riverMeadow)"/>
    <path d="M0 197L57 93 90 116 167 26 214 85 242 57 339 173 392 119 488 205 352 259 0 298Z" fill="#788c85"/>
    <path d="M0 197L57 93 41 150 90 116 167 26 138 110 177 78 108 214 31 229ZM210 116L242 57 230 141 270 128 206 197 148 244ZM303 217L392 119 374 179 411 174 357 237Z" fill="#4c6e70"/>
    <path d="M75 134L167 26 214 85 242 57 294 119 250 92 237 110 218 94 191 84 207 120 161 83 122 132 136 92Z" fill="#fffae8"/>
    <path d="M167 26L137 92 122 132 160 84 174 97 170 68 188 74ZM242 57L219 94 237 110Z" fill="#cbdfdf"/>
    <path d="M0 223L72 163 114 183 191 149 300 210 343 234 408 182 474 203 337 265 127 320 0 311Z" fill="#659569"/>
    <path d="M0 264Q88 185 183 225T345 247Q185 328 0 363Z" fill="#3d795d"/>
    <path d="M339 238L226 376Q331 426 468 323Z" fill="#e0bd7d"/>
    <path d="M339 238Q307 323 242 375M339 238Q334 343 308 391M339 238Q355 319 407 359M339 238L386 362" fill="none" stroke="#b38254" stroke-width="3" opacity=".6"/>
    <path d="M165 101Q152 150 216 161T258 197Q225 226 339 238L347 270" fill="none" stroke="#c8eee8" stroke-width="10"/>
    <path d="M165 101Q152 150 216 161T258 197Q225 226 339 238L347 270M302 156Q292 202 251 203M120 157L157 159 187 147" fill="none" stroke="#348da5" stroke-width="5"/>
    <path d="M0 378Q114 334 214 390T482 374L503 420H0Z" fill="#76a269"/>
    <g v-for="(cluster, i) in [[28,274,16],[98,224,8],[368,225,6],[30,393,11],[510,201,10],[829,223,6]]"
      :key="i" :transform="'translate(' + cluster[0] + ' ' + cluster[1] + ')'">
      <use v-for="j in cluster[2]" :key="j" href="#firTree" :transform="'translate(' + (j*13) + ' ' + ((j*47)%28) + ') scale(' + (.58+(j%5)*.12) + ')'"/>
    </g>
    <path d="M640 223Q707 176 820 194T936 234L854 269 756 249 690 263Z" fill="#739a63"/>
    <path d="M640 223L690 263 756 249 854 269 936 234 911 250 853 284 756 261 689 274Z" fill="#b79a64"/>
    <path d="M579 421L650 373 748 378 688 420ZM733 365L810 356 855 401 782 415ZM849 275L916 260 944 286 870 322Z" fill="url(#fieldRows)"/>
    <path d="M703 420L765 373 807 420ZM804 363L903 346 946 390 866 399Z" fill="#8aaa56"/>
    <path d="M530 322Q573 284 539 241Q602 259 571 303ZM699 299Q734 260 763 301L790 337Q749 301 699 299Z" fill="#fff0bc"/>
    <path d="M1200 176H936Q1081 203 949 248L971 269 915 311 996 359 905 420H1200Z" fill="url(#riverSea)"/>
    <path d="M1200 176H936Q1081 203 949 248L971 269 915 311 996 359 905 420H1200Z" fill="url(#wavelets)"/>
    <path d="M900 323L1000 233 1030 252 1063 248 1082 293 1117 320 1083 355 1056 349 1023 390 976 368Z" fill="#a1bc6e" stroke="#e7d298" stroke-width="6"/>
    <use href="#riverChannel" fill="none" stroke="#f8dfaa" stroke-width="25"/>
    <use href="#riverChannel" fill="none" stroke="#378fa7" stroke-width="18"/>
    <use href="#riverChannel" fill="none" stroke="#8fd3d2" stroke-width="3" stroke-dasharray="24 14"/>
    <path d="M918 321L978 289 1020 284 1097 266M926 314Q987 314 1019 327T1134 337M978 289L984 260 1024 216M969 315L992 344 1002 395M1019 327L1056 302 1100 303" stroke="#368ea6" stroke-width="12" fill="none" stroke-linecap="round"/>
    <path d="M715 420Q757 338 750 250L697 210M750 250L859 221" stroke="#fff0c4" stroke-width="9" fill="none"/>
    <path d="M746 258L748 301M756 258L758 301" stroke="#825338" stroke-width="3"/>
    <g v-for="(pos, i) in [[699,220],[746,208],[795,219],[721,245],[792,249],[838,238]]" :key="i">
      <use href="#riverHouse" :transform="'translate(' + pos.join(' ') + ') scale(.88)'"/>
    </g>
    <path d="M1129 237h38l-9 9h-22Z" fill="#314f55"/>
    <path d="M1146 234v-29l-16 29ZM1150 234v-21l12 21Z" fill="#fff9dc"/>
  </svg>
</template>
