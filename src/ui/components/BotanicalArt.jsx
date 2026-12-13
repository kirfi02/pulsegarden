export function BotanicalArt() {
  return <svg className="botanical-art" viewBox="0 0 720 410" fill="none" aria-hidden="true">
    <defs>
      <linearGradient id="leaf" x1="0" y1="0" x2="1" y2="1"><stop stopColor="#9BEA58"/><stop offset="1" stopColor="#197C42"/></linearGradient>
      <linearGradient id="stem" x1="0" y1="0" x2="1" y2="0"><stop stopColor="#70C46A"/><stop offset="1" stopColor="#235D3B"/></linearGradient>
      <filter id="blur"><feGaussianBlur stdDeviation="17"/></filter>
    </defs>
    <ellipse cx="550" cy="322" rx="152" ry="40" fill="#50D778" opacity=".18" filter="url(#blur)"/>
    <path d="M0 335c119-28 187-18 264 1 90 22 171 11 268-16 74-20 131-19 188-5v95H0z" fill="#06271C" opacity=".72"/>
    <path d="M0 357c136-20 201-8 295 13 116 25 261-35 425-28v68H0z" fill="#041A14" opacity=".7"/>
    <g className="stone-stack"><ellipse cx="552" cy="309" rx="111" ry="26" fill="#263B31"/><path d="M442 285c8-27 26-43 56-48 29-5 83-2 110 10 21 9 33 22 42 39-7 19-44 31-109 31-61 0-91-11-99-32Z" fill="#627568"/><ellipse cx="548" cy="284" rx="103" ry="18" fill="#879386" opacity=".68"/><path d="M469 238c7-24 25-41 50-46 25-5 63-1 85 8 18 8 29 21 35 37-9 16-40 25-89 25s-72-8-81-24Z" fill="#52675B"/><ellipse cx="554" cy="239" rx="84" ry="15" fill="#899284" opacity=".62"/><path d="M500 194c7-21 18-32 39-36 20-4 49-1 64 8 13 7 20 17 25 30-8 14-33 20-68 20-35 0-53-7-60-22Z" fill="#64776A"/><ellipse cx="563" cy="195" rx="62" ry="12" fill="#9B9E8C" opacity=".6"/></g>
    <g className="hero-plant" stroke="url(#stem)" strokeWidth="4" strokeLinecap="round">
      <path d="M550 192c-3-39 1-80 28-126M556 148c-29-14-45-34-48-60 27 5 46 22 50 51m1-20c23-25 49-33 76-27-13 25-38 37-74 37m-29 50c-34-1-58-16-72-44 29-2 53 8 76 33m19-50c5-37 21-61 50-75 6 31-8 59-43 81" fill="url(#leaf)" stroke="none"/>
      <path d="M550 192c-3-39 1-80 28-126M556 148c-29-14-45-34-48-60m52-9c23-25 49-33 76-27m-105 83c-34-1-58-16-72-44m100 15c5-37 21-61 50-75"/>
    </g>
    <g fill="#A3E889" opacity=".9"><circle cx="93" cy="279" r="2"/><circle cx="142" cy="237" r="1.5"/><circle cx="212" cy="308" r="2"/><circle cx="396" cy="270" r="1.5"/><circle cx="630" cy="247" r="2"/><circle cx="668" cy="291" r="1.5"/></g>
    <g className="foreground-leaves" fill="url(#leaf)"><path d="M76 365c-9-60 8-103 49-128 9 50-5 89-49 128Z"/><path d="M82 364c26-54 61-79 104-77-22 44-56 70-104 77Z"/><path d="M649 369c-5-61 14-102 56-123 6 51-10 90-56 123Z"/><path d="M655 365c25-55 59-81 102-80-20 45-53 72-102 80Z"/></g>
  </svg>
}

export function GardenArt() {
  return <div className="garden-art" aria-hidden="true"><div className="garden-glow"/><div className="garden-hill hill-back"/><div className="garden-hill hill-front"/><div className="garden-sprout"><span/><i/><b/></div><div className="firefly f1"/><div className="firefly f2"/><div className="firefly f3"/></div>
}
