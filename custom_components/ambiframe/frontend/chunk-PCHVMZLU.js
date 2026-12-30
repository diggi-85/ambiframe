import{g as a,j as M}from"./chunk-T2ZRBMVZ.js";var $=(t,r,e=0)=>Array.from({length:t},(n,s)=>r(s,e+s*360/t)),m=(t,r,e=0,n=1)=>`translate(${t} ${r}) rotate(${e}) scale(${n})`,g="M0 0C34 -28 40 -84 0 -128C-40 -84 -34 -28 0 0Z",o=(t,r=.2)=>`fill:color-mix(in srgb, ${t} ${r*100}%, transparent);stroke:${t}`,l=(t,r,e,n,s,c=.2)=>a`<g transform=${m(t,r,e,n)} style=${o(s,c)}>
  <path d=${g} /><path d="M0 18V-112" fill="none" /><path d="M0 -24L22 -48M0 -24L-22 -48M0 -46L25 -72M0 -46L-25 -72M0 -68L20 -92M0 -68L-20 -92" fill="none" stroke-opacity="0.55" />
</g>`,i=(t,r,e,n)=>a`<g transform=${m(t,r,n,e)} style=${o("#e59aa8",.26)}>
  ${$(5,(s,c)=>a`<path d="M0 0C30 -16 34 -54 8 -62L0 -54L-8 -62C-34 -54 -30 -16 0 0Z" transform="rotate(${c})" />`)}
  ${$(10,(s,c)=>a`<g transform="rotate(${c+18})"><path d=${`M0 -4V${s%2?-20:-27}`} /><circle cy=${s%2?-22:-29} r="1.8" fill="#e8bd62" stroke="none" /></g>`)}
</g>`,f=(t,r,e,n,s)=>a`<g transform=${m(t,r)} stroke=${s} fill=${s}>
  ${$(n,(c,b)=>{let p=e*[1,.7,.86,.6][c%4];return a`<g transform="rotate(${b})"><path d="M0 ${-e*.2}V${-p}" stroke-opacity=${c%2?.5:.9} /><circle cy=${-p-e*.07} r=${e/(c%2?70:46)} stroke="none" /></g>`})}
</g>`,y="M0 150C-176 34 -168 -122 -78 -122C-36 -122 -10 -98 0 -66C10 -98 36 -122 78 -122C168 -122 176 34 0 150Z",d="M0 -172C78 -172 126 -40 126 40C126 118 70 160 0 160C-70 160 -126 118 -126 40C-126 -40 -78 -172 0 -172Z",h=(t,r)=>`M-140 ${t}${Array.from({length:14},(e,n)=>`q10 ${n%2?r:-r} 20 0`).join("")}`,C=(t,r,e)=>Array.from({length:r},(n,s)=>e(-124+s*248/(r-1))).map(n=>a`<g transform="translate(0 ${t})">${n}</g>`),u={"saison-winter":()=>a`<g transform="translate(200 200)" style=${o("var(--af-accent)",.12)}>
    ${$(6,(t,r)=>a`<g transform="rotate(${r})"><path d="M0 -34V-176M0 -62L24 -84M0 -62L-24 -84M0 -86L34 -118M0 -86L-34 -118M0 -112L30 -140M0 -112L-30 -140M0 -138L18 -156M0 -138L-18 -156" fill="none" />
      <path d="M0 -34L16 -9.2L0 0L-16 -9.2Z" transform="translate(0 -2)" /><circle cy="-182" r="3.4" /><circle cx="37" cy="-121" r="2" /><circle cx="-37" cy="-121" r="2" /></g>`)}
    <circle r="50" fill="none" stroke-opacity="0.4" />
  </g>`,"saison-weihnachten":()=>a`<g transform="translate(200 196)">
    <circle r="146" fill="none" stroke="var(--af-accent)" /><circle r="139" fill="none" stroke="var(--af-accent)" stroke-opacity="0.4" />
    ${Array.from({length:19},(t,r)=>r-9).map(t=>{let r=t<0?-1:1,e=.52-Math.abs(t)*.03;return a`<g transform="rotate(${180-t*13.5}) translate(0 -142)">
        ${l(0,0,r*58,e,["#5f9a78","#7fb08c","#4d8767"][Math.abs(t)%3],.3)}${l(0,0,r*118,e*.92,["#7fb08c","#4d8767","#5f9a78"][Math.abs(t)%3],.22)}
      </g>`})}
    ${[-62,-37,-14,9,31,58].map((t,r)=>a`<g transform="rotate(${180+t}) translate(0 ${r%2?-152:-134})" style=${o("#d0574a",.75)}><circle r=${r%2?6:7.5} /><circle cx="14" cy="5" r="5" /></g>`)}
  </g>`,"saison-silvester":()=>a`${f(176,226,158,48,"var(--af-accent)")}${f(322,92,70,32,"#b79be8")}${f(76,78,46,24,"#7fa6e8")}`,"saison-valentin":()=>a`<g transform="translate(200 210)" style=${o("var(--af-accent)",.1)}>
    ${[1.12,.96,.8,.64,.48,.32].map((t,r)=>a`<path d=${y} transform="translate(0 ${(1-t)*8}) scale(${t})" stroke-opacity=${1-r*.13} />`)}
  </g>`,"saison-ostern":()=>a`<g transform="translate(200 206) rotate(12)" style=${o("var(--af-accent)",.12)}>
    <clipPath id="egg"><path d=${d} /></clipPath>
    <path d=${d} />
    <g clip-path="url(#egg)" fill="none">
      ${[-104,-98,-44,-38,26,32,86,92].map(t=>a`<path d="M-140 ${t}H140" stroke-opacity="0.7" />`)}
      <g style=${o("#d9b04e",.35)}>${C(-71,9,t=>a`<path d=${`M${t} -17L${t+11} 0L${t} 17L${t-11} 0Z`} />`)}</g>
      <path d=${h(-6,22)} /><path d=${h(-6,-22)} stroke-opacity="0.5" />
      <g style=${o("#7fb08c",.4)}>${C(59,9,t=>a`<circle cx=${t} r="9" /><circle cx=${t} r="2" />`)}</g>
    </g>
  </g>`,"saison-halloween":()=>a`<circle cx="262" cy="136" r="118" style=${o("var(--af-ink)",.05)} stroke-opacity="0.35" />
  <g transform="translate(182 236) scale(1.06)" style=${o("var(--af-accent)",.16)}>
    <path d="M-8 -84C-12 -118 6 -136 38 -142C30 -132 28 -126 32 -120C16 -116 12 -104 14 -84" /><path d="M14 -96C44 -108 58 -92 52 -78C48 -68 36 -72 40 -80" fill="none" />
    <path d="M0 -86C-26 -106 -66 -100 -84 -84C-128 -80 -150 -30 -146 18C-142 72 -112 106 -80 108C-56 124 -24 124 0 116C24 124 56 124 80 108C112 106 142 72 146 18C150 -30 128 -80 84 -84C66 -100 26 -106 0 -86Z" style="fill:var(--af-bg);stroke:none" /><path d="M0 -86C-26 -106 -66 -100 -84 -84C-128 -80 -150 -30 -146 18C-142 72 -112 106 -80 108C-56 124 -24 124 0 116C24 124 56 124 80 108C112 106 142 72 146 18C150 -30 128 -80 84 -84C66 -100 26 -106 0 -86Z" />
    <path d="M0 -86C-34 -40 -34 70 0 116M0 -86C34 -40 34 70 0 116M-84 -84C-108 -30 -106 62 -80 108M84 -84C108 -30 106 62 80 108M-34 -98C-76 -40 -74 72 -38 119M34 -98C76 -40 74 72 38 119" fill="none" stroke-opacity="0.6" />
  </g>`,"saison-fruehling":()=>a`<g style="stroke:#a5836c" fill="none"><path d="M52 384C108 304 150 252 232 196C286 160 322 110 346 36M58 388C116 308 156 258 236 202C290 164 326 114 346 36" /><path d="M170 244C196 262 236 268 284 262M128 288C104 256 92 220 94 172" /></g>
    ${l(212,208,-34,.5,"#86a96b")}${l(306,132,74,.48,"#9dbb7c")}${l(116,272,112,.46,"#86a96b")}${l(340,60,-52,.34,"#9dbb7c")}
    ${i(246,178,1.12,10)}${i(290,262,.94,40)}${i(94,166,1,0)}${i(338,58,.84,24)}${i(158,254,.72,52)}`,"saison-sommer":()=>a`<g transform="translate(200 200)" style=${o("var(--af-accent)",.14)}>
    ${$(21,(t,r)=>a`<path d=${g} transform="rotate(${r}) translate(0 -58) scale(0.6 0.98)" stroke-opacity="0.6" />`,8.6)}
    ${$(21,(t,r)=>a`<g transform="rotate(${r}) translate(0 -58) scale(0.56 0.82)"><path d=${g} /><path d="M0 -14V-96" stroke-opacity="0.45" /></g>`)}
    <circle r="66" fill="none" stroke-opacity="0.7" />
    ${Array.from({length:110},(t,r)=>{let e=5.9*Math.sqrt(r+.5),n=r*2.39996;return a`<circle cx=${(e*Math.cos(n)).toFixed(1)} cy=${(e*Math.sin(n)).toFixed(1)} r=${(1.1+r/90).toFixed(2)} fill="var(--af-accent)" stroke="none" />`})}
  </g>`,"saison-herbst":()=>a`${l(214,346,16,2.25,"#cf7a40")}${l(150,300,-46,1.35,"#d9a441")}${l(292,330,62,1.05,"#b5563c",.26)}`},L=t=>{let r=u[t??""];return r?a`<svg class="season" viewBox="0 0 400 400" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${r()}</svg>`:M};export{L as a};
