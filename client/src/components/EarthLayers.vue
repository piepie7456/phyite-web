<template>
  <svg viewBox="0 0 480 340" aria-hidden="true">
    <defs>
      <radialGradient id="mantle" cx=".42" cy=".42">
        <stop stop-color="#fffaaa"/><stop offset=".5" stop-color="#ff9c26"/><stop offset=".93" stop-color="#b42f16"/><stop offset="1" stop-color="#612519"/>
      </radialGradient>
      <clipPath id="shell"><path d="M240 170L240 0H45V340H435V280Z"/></clipPath>
    </defs>
    <circle cx="240" cy="170" r="143" fill="#ad875d"/>
    <circle cx="240" cy="170" r="136" fill="url(#mantle)"/>
    <circle cx="240" cy="170" r="78" fill="#ffbd43" stroke="#ffeb85" stroke-width="3"/>
    <circle cx="240" cy="170" r="29" fill="#fffad6" stroke="#ffe473" stroke-width="6"/>
    <clipPath id="earth-edge"><circle cx="240" cy="170" r="143"/></clipPath><g clip-path="url(#earth-edge)"><image href="/images/cosmos/bodies/earth-720.webp" x="-87" y="-14" width="654" height="368" clip-path="url(#shell)" preserveAspectRatio="xMidYMid slice"/></g>
    <path d="M240 27V170L365 240" fill="none" stroke="#ffdf8b" stroke-width="2"/>
  </svg>
</template>
