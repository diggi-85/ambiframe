import{a as rt}from"./chunk-6XIRLU3M.js";import{d as et,e as Me,g as tt,j as at,l as C}from"./chunk-RIFJURYF.js";import{b as P,c as j,d as Ne,e as Be,f as ee,g as Ke}from"./chunk-NZKHKBJW.js";import{a as Qe}from"./chunk-6RDKWNYR.js";import{u as le,v as O}from"./chunk-LL75QOF3.js";import{F as $,G as T,H as D,K as V,L as U,M as ke,O as z,P as k,Q as N,R as _,S as R,T as oe,V as $e,W as Ze,X as Ge,Y,_ as Ve,a as Pe,aa as Ye,d as Ie,e as Ee,g as te,i as I,j as E,ja as Xe,l as H,la as Je,q as ae,r as re,w as M}from"./chunk-55Q64Y2L.js";import{a as Ce,e as xe,g as p}from"./chunk-NGFWEYE5.js";import{A as ye,_ as We,d as we,e as F,f as u,g as x,i as Ae,ia as ne,j as y,ja as Ue,n as Le,o as je,oa as W,p as He,pa as ie,qa as ze,ra as Se,sa as se,ta as Z}from"./chunk-T2ZRBMVZ.js";var nt=(a,t,e)=>{let i=new Map;for(let r=t;r<=e;r++)i.set(a[r],r);return i},it=je(class extends He{constructor(a){if(super(a),a.type!==Le.CHILD)throw Error("repeat() can only be used in text expressions")}dt(a,t,e){let i;e===void 0?e=t:t!==void 0&&(i=t);let r=[],l=[],n=0;for(let s of a)r[n]=i?i(s,n):n,l[n]=e(s,n),n++;return{values:l,keys:r}}render(a,t,e){return this.dt(a,t,e).values}update(a,[t,e,i]){let r=Be(a),{values:l,keys:n}=this.dt(t,e,i);if(!Array.isArray(r))return this.ut=n,l;let s=this.ut??=[],o=[],c,h,m=0,d=r.length-1,f=0,v=l.length-1;for(;m<=d&&f<=v;)if(r[m]===null)m++;else if(r[d]===null)d--;else if(s[m]===n[f])o[f]=j(r[m],l[f]),m++,f++;else if(s[d]===n[v])o[v]=j(r[d],l[v]),d--,v--;else if(s[m]===n[v])o[v]=j(r[m],l[v]),P(a,o[v+1],r[m]),m++,v--;else if(s[d]===n[f])o[f]=j(r[d],l[f]),P(a,r[m],r[d]),d--,f++;else if(c===void 0&&(c=nt(n,f,v),h=nt(s,m,d)),c.has(s[m]))if(c.has(s[d])){let g=h.get(n[f]),S=g!==void 0?r[g]:null;if(S===null){let q=P(a,r[m]);j(q,l[f]),o[f]=q}else o[f]=j(S,l[f]),P(a,r[m],S),r[g]=null;f++}else ee(r[d]),d--;else ee(r[m]),m++;for(;f<=v;){let g=P(a,o[v+1]);j(g,l[f]),o[f++]=g}for(;m<=d;){let g=r[m++];g!==null&&ee(g)}return this.ut=n,Ne(a,o),Ae}});var qt=["curve","columns","pins","fader","table","cells","beads","bubbles","dots","ruler","flaps","fields","layers","stars"],Ft=["bars","menu","columns","cells","board","fields","layers","orbits"],Rt=["cards","line","sheet","hero","menu","letter","board","fields","layers","dial"],_t=["rows","columns","pins","dots","towers","fader","levels","capsule","bars","ledger","blocks","flaps","letter","press","mosaic","glow","baubles","houses","quiet"],Dt={signature:["curve","bars","line"],ruhig:["beads","menu","letter"],klar:["pins","columns","sheet"],aurora:["curve","columns","menu"],swiss:["table","menu","line"],wohnapp:["columns","cells","hero"],daheim:["cells","bars","hero"],axel:["curve","cells","line"],cockpit:["ruler","bars","dial"],editorial:["table","menu","sheet"],galerie:["beads","cells","cards"],lobby:["pins","menu","menu"],landhaus:["curve","menu","letter"],papier:["ruler","menu","sheet"],analog:["columns","menu","letter"],japandi:["beads","columns","menu"],boho:["columns","menu","hero"],artdeco:["ruler","columns","menu"],glass:["curve","bars","cards"],liquid:["cells","columns","line"],verspielt:["bubbles","cells","hero"],bilderbuch:["bubbles","columns","cards"],softui:["fader","bars","cards"],saisonal:["bubbles","menu","letter"],pixel:["dots","bars","board"],arcade:["columns","bars","cards"],terminal:["columns","menu","board"],roehre:["flaps","bars","board"],fallblatt:["flaps","board","board"],leitsystem:["table","board","board"],rams:["fader","columns","cards"],bauhaus:["columns","columns","hero"],klartext:["table","cells","sheet"],eink:["columns","bars","sheet"],nachtwache:["beads","bars","letter"],farbfeld:["fields","fields","fields"],papierschnitt:["layers","layers","layers"],sternkarte:["stars","orbits","dial"]},Ot={ruhig:"letter",klar:"pins",aurora:"glow",swiss:"bars",daheim:"mosaic",axel:"levels",landhaus:"ledger",papier:"press",artdeco:"towers",liquid:"capsule",bilderbuch:"houses",saisonal:"baubles",pixel:"dots",arcade:"columns",terminal:"blocks",roehre:"flaps",fallblatt:"flaps",rams:"fader",eink:"columns",nachtwache:"quiet"},Ct={hours:[0,qt],days:[1,Ft],today:[2,Rt]},ot=(a="")=>a.startsWith("saison")?"saisonal":We[a]??a,ca=(a,t,e)=>{let[i,r]=Ct[a];return r.includes(e)?e:t?.night?r[0]:Dt[ot(t?.theme)]?.[i]??r[0]},st=(a,t,e)=>t>5||a?.night?"rows":_t.includes(e)?e:Ot[ot(a?.theme)]??"rows",qe=a=>["columns","pins","dots","towers","fader"].includes(a)?"up":["capsule","bars","ledger","blocks","flaps","quiet"].includes(a)?"line":"",da=a=>a?.night?"":ne[a?.theme??""]??"",Te=["#24406b","#1f5a66","#48663f","#8a6420","#a14c22","#8c2c2a"],Fe=a=>{let t=Math.max(0,Math.min(1,a))*(Te.length-1),e=Math.min(Te.length-2,Math.floor(t)),i=r=>`var(--af-heat-${r}, ${Te[r]})`;return`color-mix(in oklab, ${i(e+1)} ${Math.round((t-e)*100)}%, ${i(e)})`},pa=(a,t)=>Fe(((t==="\xB0F"?(a-32)/1.8:a)+5)/35),At={table:92,cells:92,beads:74,bubbles:88,flaps:92,fields:74,fader:56},fa=(a,t,e)=>Math.max(1,Math.ceil(t/Math.max(2,Math.floor(e/(At[a]??46))))),ha=(a,t,e)=>{let i=e/t.length>=66;return u`<div class="hrs f-${a}" style="--n:${t.length}">
    ${t.map((r,l)=>u`<div
        class="hc ${l?"":"on"} ${r.pp>=30?"wet":""}"
        style="--v:${r.v.toFixed(3)};--w:${r.w.toFixed(3)};--lv:${Math.round(1+r.v*7)};--i:${l};--af-j:${(l/t.length).toFixed(2)}${a==="fields"?`;--tc:${r.tone}`:""}"
      >
        <span class="hi">${r.icon}</span>
        <span class="hp num">${r.pp>=30?`${$(r.pp,0)} %`:""}</span>
        <div class="hs"><i class="hb"></i><b class="ht display num">${T(r.temp,0,"\xB0")}</b></div>
        <span class="hh num ${i?"long":""}">${i?p("{h} Uhr",{h:r.hour}):r.hour}</span>
      </div>`)}
  </div>`},Lt=a=>a.slice(1).reduce((t,[e,i],r)=>{let[l,n]=a[r],s=(l+e)/2;return`${t} C${s},${n} ${s},${i} ${e},${i}`},`M${a[0]}`),ma=(a,t,e)=>{let i=Math.min(100,e*.5),r=Math.max(i+10,e-46),l=o=>t*(o+.5)/a.length,n=o=>i+(r-i)*(1-o),s=(o,c)=>{let h=d=>n(.5+(d.v-.5)*c)-o,m=a.map((d,f)=>[l(f),h(d)]);return`${Lt([[-20,m[0][1]],...m,[t+20,m.at(-1)[1]]])} L${t+20},${e+20} L-20,${e+20} Z`};return u`<svg class="layers chart-reveal" width=${t} height=${e} viewBox="0 0 ${t} ${e}" preserveAspectRatio="xMidYMin meet">
    <path class="p3" d=${s(26,.4)} />
    <path class="p2" d=${s(13,.72)} />
    <path class="p1" d=${s(0,1)} />
    ${a.map((o,c)=>x`<svg x=${l(c)-(o.pp>=30?32:13)} y="26" width="26" height="26" class="gi">${o.icon}</svg>
        ${o.pp>=30?x`<text class="tc" x=${l(c)} y="45">${$(o.pp,0)} %</text>`:y}
        <text class="big" x=${l(c)} y=${n(o.v)+30} text-anchor="middle">${T(o.temp,0,"\xB0")}</text>
        <text class="t3" x=${l(c)} y="16" text-anchor="middle">${p("{h} Uhr",{h:o.hour})}</text>`)}
  </svg>`},Re=(a,t)=>e=>t*((e-a/2)/(a/2))**2,X=(a,t,e,i=0,r=a)=>{let l=Re(a,e);return Array.from({length:25},(n,s)=>{let o=i+(r-i)*s/24;return`${s?"L":"M"}${o.toFixed(1)},${(t+l(o)).toFixed(1)}`}).join(" ")},jt="M0-11C1-3 3-1 11 0 3 1 1 3 0 11-1 3-3 1-11 0-3-1-1-3 0-11Z",ga=(a,t,e)=>{let i=Math.min(34,t*.045),r=Re(t,i),l=h=>44+h*(t-88)/Math.max(1,a.length-1),n=44,s=e-i-62,o=(h,m)=>n+(s-n)*(1-h.v)+r(l(m)),c=e-i-26;return u`<svg class="stars chart-reveal" width=${t} height=${e} viewBox="0 0 ${t} ${e}">
    ${[0,.5,1].map(h=>x`<path class="grat" d=${X(t,n+(s-n)*h,i)} />`)}
    <path class="limb" d=${X(t,c,i)} /><path class="grat" d=${X(t,c+6,i)} />
    ${Array.from({length:(a.length-1)*6+1},(h,m)=>{let d=44+m*(t-88)/((a.length-1)*6);return x`<path class="tickline" d="M${d.toFixed(1)},${(c+r(d)).toFixed(1)}v${m%6?6:12}" />`})}
    <polyline class="con" points=${a.map((h,m)=>`${l(m)},${o(h,m)}`).join(" ")} />
    ${a.map((h,m)=>{let[d,f]=[l(m),o(h,m)];return x`<g transform="translate(${d},${f})">
          <circle class="void" r="9" />
          ${m?x`<circle class="star" r=${2.6+h.v*2.6} />`:x`<path class="star now" d=${jt} />`}
          ${h.pp>=30?x`<circle class="wetring" r="9" />`:y}
        </g>
        <text class="big" x=${d} y=${f-16} text-anchor="middle">${T(h.temp,0,"\xB0")}</text>
        ${h.pp>=30?x`<text class="tc" x=${d} y=${f+28} text-anchor="middle">${$(h.pp,0)} %</text>`:y}
        <text class="t3" x=${d} y=${c+r(d)+32} text-anchor="middle">${p("{h} Uhr",{h:h.hour})}</text>`})}
  </svg>`},ua=(a,t,e)=>{let i=Math.min(12,t*.018),r=Re(t,i),l=(e-i)/a.length,[n,s]=[Math.min(250,t*.36),t-64],o=c=>n+(s-n)*c/100;return u`<svg class="stars chart-reveal" width=${t} height=${e} viewBox="0 0 ${t} ${e}">
    ${a.map((c,h)=>{let m=l*(h+.5),d=g=>m+r(g),[f,v]=[o(c.a),o(c.b)];return x`<path class="grat" d=${X(t,m+l/2,i)} />
        <text class="name" x="0" y=${d(30)+7}>${c.name}</text>
        <svg class="gi" x="104" y=${d(116)-13} width="26" height="26">${c.icon}</svg>
        ${c.pp>=20?x`<text class="tc" x="142" y=${d(160)+6}>${$(c.pp,0)} %</text>`:y}
        <path class="limb" d=${X(t,m,i,f,v)} />
        <circle class="void" cx=${f} cy=${d(f)} r="6" /><circle class="star cold" cx=${f} cy=${d(f)} r="3" />
        <circle class="void" cx=${v} cy=${d(v)} r="8" /><circle class="star" cx=${v} cy=${d(v)} r="5" />
        <text class="lo" x=${f-14} y=${d(f)+6} text-anchor="end">${T(c.lo,0,"\xB0")}</text>
        <text class="name" x=${v+16} y=${d(v)+7}>${T(c.hi,0,"\xB0")}</text>`})}
  </svg>`},ba=F`
  :host([flow]) {
    display: flex;
    flex-direction: column;
  }
  :host([flow]) {
    padding-bottom: var(--af-open-gap, 0);
  }
  :host(:is([flow="fields"], [flow="layers"])) {
    width: auto;
    height: auto;
    padding-bottom: 0;
    margin: 0 var(--af-bleed, 0) var(--af-bleed, 0);
  }
  /* Farbfeld: die Überschrift steht auf dem Grund der Seite, nicht auf einem dritten Ton */
  :host([flow="fields"]) {
    margin-top: var(--af-bleed, 0);
    padding-top: calc(-1 * var(--af-bleed, 0px));
    background: var(--af-bg);
  }
  :host(:is([flow="fields"], [flow="layers"])) .label {
    padding-inline: calc(-1 * var(--af-bleed, 0px));
  }
  .hrs {
    flex: 1;
    min-height: 0;
    max-height: 400px;
    margin-top: 12px;
    display: grid;
    grid-template-columns: repeat(var(--n), minmax(0, 1fr));
    column-gap: var(--hg, 8px);
    container-type: size;
  }
  .hc {
    display: grid;
    grid-template-rows: 28px 20px minmax(0, 1fr) auto;
    justify-items: center;
    min-width: 0;
    min-height: 0;
    text-align: center;
    white-space: nowrap;
  }
  .hc .hi {
    font-size: 24px;
    line-height: 1;
    color: var(--af-ink-2);
  }
  .hc .hi svg {
    width: 1em;
    height: 1em;
  }
  .hc .hp {
    font-size: calc(16px * var(--af-fs, 1));
    line-height: 20px;
    color: var(--af-cold);
  }
  .hc .hh {
    margin-top: 6px;
    /* --af-hour: Stile mit breiter Schrift kleiner, sonst stößt „10 Uhr“ an „11 Uhr“ */
    font-size: calc(18px * var(--af-hour, 1) * var(--af-fs, 1));
    line-height: max(20px, 1.1em);
    /* hohe Serifen ragen unsichtbar über die Zeile – das zählt sonst als „passt nicht“ und verkleinert die Kachel */
    overflow-y: clip;
    color: var(--af-ink-3);
  }
  /* auch bei großer Schrift nie breiter als die Spalte */
  .hc .hh.long {
    font-size: calc(min(18px * var(--af-fs, 1), 100cqi / var(--n, 12) * 0.28) * var(--af-hour, 1));
  }
  .hc.on .hh {
    color: var(--af-ink);
  }
  .hs {
    /* Höhe der Stunde: nie ganz unten, oben bleibt Platz für die Zahl */
    --h: calc((100% - 28px) * (0.18 + 0.82 * var(--v)));
    position: relative;
    justify-self: stretch;
  }
  .hc .ht {
    position: absolute;
    left: -10px;
    right: -10px;
    bottom: calc(var(--h) + 4px);
    font-size: calc(20px * var(--af-fs, 1));
    font-weight: max(400, var(--af-clock-weight, 400));
    letter-spacing: 0;
    line-height: 1;
    text-shadow: none;
  }
  .hc .hb {
    position: absolute;
  }
  @media (prefers-reduced-motion: no-preference) {
    .f-columns .hb,
    .f-ruler .hb,
    .f-pins .hb {
      transform-origin: bottom;
      --af-gx: 1;
      --af-gy: var(--af-from, 0);
      animation: var(--af-bar-anim, af-grow 1.1s cubic-bezier(0.22, 0.8, 0.24, 1) both);
      animation-delay: calc(var(--af-motion-wait) + var(--af-j, 0) * 0.6s * var(--af-tempo, 1));
    }
  }

  /* Säulen */
  .f-columns .hb {
    inset: auto 0 0;
    height: var(--h);
    border-radius: var(--af-f-col-r, min(10px, var(--af-card-radius, 10px)));
    background: var(--af-f-col, color-mix(in srgb, var(--af-accent) 34%, transparent));
  }
  .f-columns .wet .hb {
    background: var(--af-f-col-wet, color-mix(in srgb, var(--af-cold) 46%, transparent));
  }
  .f-columns .on .hb {
    background: var(--af-f-col-on, var(--af-accent));
  }

  /* Stäbe: haarfein mit einem Punkt auf der Temperatur */
  .f-pins .hb {
    left: calc(50% - 0.75px);
    bottom: 0;
    width: 1.5px;
    height: calc(var(--h) - 8px);
    background: linear-gradient(var(--af-ink-2), transparent);
  }
  .f-pins .hb::before {
    content: "";
    position: absolute;
    left: -4.25px;
    top: -5px;
    width: 10px;
    height: 10px;
    border-radius: var(--af-mark-radius, 50%);
    transform: var(--af-f-pin-turn, none);
    background: var(--af-ink);
  }
  .f-pins .wet .hb::before {
    background: var(--af-cold);
  }
  .f-pins .on .hb::before {
    background: var(--af-accent);
    box-shadow: 0 0 0 6px color-mix(in srgb, var(--af-accent) 20%, transparent);
  }
  .f-pins .ht {
    bottom: calc(var(--h) + 10px);
  }

  /* Regler: eine Nut je Stunde, der Knopf steht auf der Temperatur */
  .f-fader .hs {
    margin-top: 26px;
  }
  .f-fader .hs::before {
    content: "";
    position: absolute;
    inset: 0 calc(50% - 4px);
    border-radius: 4px;
    background: var(--af-f-groove, color-mix(in srgb, var(--af-ink) 12%, var(--af-bg)));
    box-shadow: var(--af-f-groove-shadow, inset 0 1px 3px rgba(0, 0, 0, 0.55));
  }
  .f-fader .hb {
    left: calc(50% - 19px);
    bottom: calc((100% - 20px) * var(--v));
    width: 38px;
    height: 20px;
    border-radius: var(--af-f-knob-r, 5px);
    background: var(--af-f-knob, linear-gradient(color-mix(in srgb, var(--af-ink) 88%, #fff), color-mix(in srgb, var(--af-ink) 76%, #000)));
    box-shadow: var(--af-f-knob-shadow, 0 4px 8px rgba(0, 0, 0, 0.45), inset 0 1px 0 rgba(255, 255, 255, 0.4));
  }
  .f-fader .hb::before {
    content: "";
    position: absolute;
    inset: calc(50% - 1px) 6px;
    height: 2px;
    background: var(--af-bg);
  }
  .f-fader .on .hb::before {
    background: var(--af-accent);
    box-shadow: 0 0 6px var(--af-accent);
  }
  .f-fader .wet .hb::before {
    background: var(--af-cold);
  }
  .f-fader .ht {
    bottom: calc(100% + 6px);
  }

  /* Fahrplan: Spalten mit Linien, die Zahl groß */
  .f-table {
    --hg: 0px;
    max-height: 210px;
    margin-block: auto;
    padding-top: 8px;
  }
  .f-table .hc {
    grid-template: "h h" auto "t t" 1fr "i p" 28px / auto 1fr;
    justify-items: start;
    align-items: center;
    column-gap: 8px;
    padding: 2px 0 2px 14px;
    text-align: left;
    border-left: var(--af-f-rule, 1px solid var(--af-line));
  }
  .f-table .on {
    border-left-color: var(--af-accent);
  }
  .f-table .hh {
    grid-area: h;
    margin: 0;
  }
  .f-table .hi {
    grid-area: i;
  }
  .f-table .hp {
    grid-area: p;
  }
  .f-table .hs {
    grid-area: t;
    align-self: center;
  }
  .f-table .hb,
  .f-cells .hb,
  .f-flaps .hb,
  .f-fields .hb {
    display: none;
  }
  .f-table .ht {
    position: static;
    display: block;
    font-size: min(calc(100cqw / var(--n) * 0.5), 44cqh, 84px);
    font-weight: var(--af-clock-weight, 400);
    letter-spacing: var(--af-clock-track, 0);
    line-height: 1.1;
  }

  /* Kacheln: jede Stunde steht für sich */
  .f-cells {
    max-height: 230px;
  }
  .f-cells .hc {
    grid-template-rows: auto minmax(0, 1fr) auto auto;
    align-items: center;
    padding: 12px 6px 14px;
    border-radius: min(var(--af-card-radius, 16px), 20px);
    background: var(--af-f-cell, color-mix(in srgb, var(--af-ink) 7%, transparent));
    box-shadow: var(--af-f-cell-shadow, none);
  }
  .f-cells .on {
    background: var(--af-f-cell-on, var(--af-f-cell, color-mix(in srgb, var(--af-accent) 26%, transparent)));
  }
  .f-cells .hh {
    order: -1;
    margin: 0;
  }
  .f-cells .hi {
    font-size: min(40px, 26cqh);
  }
  .f-cells .hs {
    order: 1;
  }
  .f-cells .hp:empty {
    display: none;
  }
  .f-cells .ht {
    position: static;
    font-size: min(calc(100cqw / var(--n) * 0.28), 32px);
    line-height: 1.15;
  }

  /* Perlen: aufgereiht auf einem Faden, je wärmer, desto größer */
  .f-beads {
    --hg: 0px;
  }
  .f-beads .hs::before {
    content: "";
    position: absolute;
    inset: calc(64% - 0.5px) 0 auto;
    height: 1px;
    background: color-mix(in srgb, var(--af-ink) 46%, transparent);
  }
  .f-beads .on .hs::before {
    left: 50%;
  }
  .f-beads .hc:last-child .hs::before {
    right: 50%;
  }
  .f-beads .hb {
    --d: calc(12px + 20px * var(--v));
    left: calc(50% - var(--d) / 2);
    top: calc(64% - var(--d) / 2);
    box-sizing: border-box;
    width: var(--d);
    height: var(--d);
    border-radius: 50%;
    border: 1.5px solid var(--af-ink-2);
    background: var(--af-bg);
  }
  .f-beads .wet .hb {
    border-color: var(--af-cold);
    background: color-mix(in srgb, var(--af-cold) 44%, var(--af-bg));
  }
  .f-beads .on .hb {
    border-color: var(--af-accent);
    background: var(--af-accent);
  }
  .f-beads .ht {
    bottom: calc(36% + 24px);
    font-size: calc(24px * var(--af-fs, 1));
    font-weight: var(--af-clock-weight, 400);
  }

  /* Kugeln: die Zahl schwebt in ihrer Blase */
  .f-bubbles {
    --hg: 0px;
  }
  .f-bubbles .hs {
    --d: min(64px, calc(100cqw / var(--n) - 14px), 62cqh);
    --y: calc((100% - var(--d)) * var(--v));
  }
  .f-bubbles .hb {
    left: calc(50% - var(--d) / 2);
    bottom: var(--y);
    box-sizing: border-box;
    width: var(--d);
    height: var(--d);
    border-radius: var(--af-f-bubble-r, 50%);
    border: 2.5px solid color-mix(in oklab, var(--af-accent) calc(30% + 70% * var(--v)), var(--af-cold));
    background: color-mix(in oklab, color-mix(in oklab, var(--af-accent) calc(30% + 70% * var(--v)), var(--af-cold)) 34%, var(--af-bg));
  }
  .f-bubbles .ht {
    display: grid;
    place-items: center;
    height: var(--d);
    bottom: var(--y);
    font-size: calc(22px * var(--af-fs, 1));
  }

  /* Leuchtpunkte: acht Zeilen, so viele leuchten */
  .f-dots {
    --hg: 0px;
  }
  .f-dots .hs {
    margin-top: 26px;
  }
  .f-dots .hs::before {
    content: "";
    position: absolute;
    inset: 0;
    background: linear-gradient(to top, var(--dot, color-mix(in srgb, var(--af-accent) 78%, transparent)) calc(var(--lv) * 12.5%), color-mix(in srgb, var(--af-ink) 14%, transparent) 0);
    -webkit-mask: radial-gradient(circle closest-side, #000 70%, transparent 78%) 0 0 / 20% 12.5%;
    mask: radial-gradient(circle closest-side, #000 70%, transparent 78%) 0 0 / 20% 12.5%;
  }
  .f-dots .wet {
    --dot: var(--af-cold);
  }
  .f-dots .on {
    --dot: var(--af-ink);
  }
  .f-dots .ht {
    bottom: calc(100% + 5px);
  }

  /* Skala: feine Teilstriche, deren Höhe der Temperatur folgt */
  .f-ruler {
    --hg: 0px;
  }
  .f-ruler .hc {
    justify-items: start;
    text-align: left;
  }
  .f-ruler .hs {
    --p: calc(100% - 100% * (0.14 + 0.86 * var(--v)));
    --q: calc(100% - 100% * (0.14 + 0.86 * var(--w)));
    margin-top: 26px;
    border-bottom: 1px solid var(--af-ink-3);
  }
  .f-ruler .hb {
    inset: 0;
    background: repeating-linear-gradient(90deg, var(--tick, var(--af-ink-2)) 0 1.5px, transparent 1.5px calc(100% / 8));
    clip-path: polygon(0 var(--p), 100% var(--q), 100% 100%, 0 100%);
  }
  .f-ruler .wet {
    --tick: var(--af-cold);
  }
  .f-ruler .on {
    --tick: var(--af-accent);
  }
  .f-ruler .hc:last-child .hb {
    clip-path: polygon(0 var(--p), 2px var(--p), 2px 100%, 0 100%);
  }
  .f-ruler .ht {
    left: -2px;
    right: auto;
    bottom: calc(100% * (0.14 + 0.86 * var(--v)) + 5px);
  }

  /* Klappblätter: jede Stunde ein Blatt */
  .f-flaps {
    max-height: 240px;
  }
  .f-flaps .hc {
    grid-template-rows: auto 20px minmax(0, 1fr) auto;
  }
  .f-flaps .hh {
    order: -1;
    margin: 0;
  }
  .f-flaps .hi {
    order: 2;
    margin-top: 8px;
  }
  .f-flaps .hs {
    align-self: stretch;
    display: grid;
    min-height: 0;
  }
  .f-flaps .ht {
    position: relative;
    inset: auto;
    display: grid;
    place-items: center;
    border-radius: var(--af-f-flap-r, 7px);
    border: var(--af-f-flap-line, 0);
    background: var(--af-f-flap, var(--af-flap-bg, linear-gradient(180deg, #2a2b2e 50%, #1d1e21 50%)));
    color: var(--af-f-flap-ink, var(--af-flap-ink, #f4f1e8));
    box-shadow: 0 3px 8px rgba(0, 0, 0, 0.32);
    font-size: min(calc(100cqw / var(--n) * 0.4), 38cqh, 60px);
    font-weight: var(--af-clock-weight, 600);
  }
  .f-flaps .ht::after {
    content: "";
    position: absolute;
    inset: calc(50% - 1px) 0 auto;
    height: 2px;
    background: var(--af-f-flap-cut, rgba(0, 0, 0, 0.7));
  }

  /* Farbfelder: ohne Lücke, die Farbe ist die Temperatur */
  .f-fields {
    --hg: 0px;
    /* die erste Fläche beginnt am Kartenrand und ist um dieses Stück breiter, sonst fehlt ihr der Platz für „10 Uhr“ */
    --edge: max(0px, calc(-1 * var(--af-bleed, 0px) - 16px));
    grid-template-columns: calc((100% - var(--edge)) / var(--n) + var(--edge));
    grid-auto-columns: minmax(0, 1fr);
    grid-auto-flow: column;
    max-height: none;
    margin-top: 14px;
  }
  .f-fields .hc + .hc {
    padding-left: 16px;
  }
  .f-fields .hc {
    grid-template-rows: auto auto minmax(0, 1fr) auto;
    justify-items: start;
    padding: 16px 4px 18px max(16px, calc(-1 * var(--af-bleed, 0px)));
    text-align: left;
    background: var(--tc);
    color: var(--af-heat-ink, #fff8ec);
  }
  .f-fields .hc :is(.hi, .hh, .hp, .ht) {
    color: inherit;
  }
  .f-fields .hs {
    align-self: end;
  }
  .f-fields .ht {
    position: static;
    font-size: min(calc(100cqw / var(--n) * 0.42), 56px);
    font-weight: var(--af-clock-weight, 500);
  }

  /* Papierlagen und Sternbild: Zeichnungen */
  svg.layers,
  svg.stars {
    display: block;
    margin-top: 10px;
    overflow: visible;
  }
  svg.layers {
    /* der vorderste Bogen reicht bis zum Kartenrand */
    flex: 1 0 auto;
    margin-top: 8px;
    overflow: hidden;
    background: linear-gradient(transparent 85%, var(--af-paper-2, transparent) 0);
  }
  svg.layers .big {
    fill: var(--af-paper-ink, var(--af-ink));
  }
  svg:is(.layers, .stars) .gi {
    font-size: 26px;
    color: var(--af-ink-2);
  }
  svg:is(.layers, .stars) text {
    font-family: var(--af-sans);
  }
  svg:is(.layers, .stars) :is(.big, .name) {
    fill: var(--af-ink);
    font-size: calc(22px * var(--af-fs, 1));
  }
  svg:is(.layers, .stars) .lo {
    fill: var(--af-ink-3);
    font-size: calc(18px * var(--af-fs, 1));
  }
  svg.layers path {
    filter: drop-shadow(0 -3px 5px rgba(0, 0, 0, var(--af-paper-depth, 0.34)));
  }
  svg.layers .p3 {
    fill: var(--af-paper-hole, color-mix(in srgb, var(--af-accent) 62%, var(--af-bg)));
  }
  svg.layers .p2 {
    fill: var(--af-paper-3, color-mix(in srgb, var(--af-accent) 38%, var(--af-bg)));
  }
  svg.layers .p1 {
    fill: var(--af-paper-2, color-mix(in srgb, var(--af-accent) 14%, var(--af-bg)));
  }
  svg.stars :is(.grat, .limb, .con, .tickline, .wetring) {
    fill: none;
    stroke: var(--af-ink-3);
    stroke-width: 0.8;
  }
  svg.stars .grat {
    stroke: color-mix(in srgb, var(--af-ink) 24%, transparent);
  }
  svg.stars .limb {
    stroke: var(--af-accent);
    stroke-width: 1.8;
  }
  svg.stars .con {
    stroke: var(--af-ink-2);
    stroke-dasharray: 5 5;
  }
  svg.stars .void {
    fill: var(--af-bg);
  }
  svg.stars .star {
    fill: var(--af-ink);
  }
  svg.stars .star.cold {
    fill: var(--af-cold);
  }
  svg.stars .now {
    fill: var(--af-accent);
  }
  svg.stars .wetring {
    stroke: var(--af-cold);
    stroke-width: 1.4;
  }
`,va=F`
  /* Karte zum Lesen: Name, Punktlinie, Werte */
  .days.f-menu .day {
    grid-template-columns: auto 28px minmax(24px, 1fr) auto auto auto;
    column-gap: 14px;
    height: calc(52px * var(--af-dense, 1));
    border-top: 0;
    font-size: calc(24px * var(--af-fs, 1));
  }
  .days.f-menu .day > :is(.nm, .hi) {
    font-family: var(--af-display);
  }
  .days.f-menu .bar {
    align-self: end;
    height: 0;
    margin-bottom: calc(19px * var(--af-dense, 1));
    border-bottom: var(--af-f-leader, 2px dotted var(--af-ink-3));
    border-radius: 0;
    background: none;
    -webkit-mask: none;
    mask: none;
  }
  .days.f-menu .bar > i,
  .days.f-cells .bar,
  .days.f-board .bar,
  .days.f-fields .bar {
    display: none;
  }
  .days.f-menu .pp {
    order: 1;
  }
  .days.f-menu .hi {
    order: 2;
  }
  .days.f-menu .lo {
    order: 3;
    min-width: 2.1em;
    font-size: calc(20px * var(--af-fs, 1));
  }

  /* nebeneinander: Säulen, Kacheln, Farbfelder */
  .days:is(.f-columns, .f-cells, .f-fields) {
    flex: 1;
    min-height: 0;
    display: grid;
    grid-auto-flow: column;
    grid-auto-columns: minmax(0, 1fr);
    gap: 10px;
  }
  .days:is(.f-columns, .f-cells, .f-fields) .day {
    height: auto;
    min-height: 0;
    border-top: 0;
    justify-items: center;
    text-align: center;
    grid-template-columns: 1fr;
    row-gap: 4px;
  }
  .days:is(.f-columns, .f-cells) .lo {
    text-align: center;
  }
  .days.f-columns {
    max-height: 420px;
  }
  .days.f-columns .day {
    grid-template-rows: auto auto 22px auto minmax(40px, 1fr) auto;
  }
  .days.f-columns .hi {
    order: 1;
    font-size: calc(24px * var(--af-fs, 1));
  }
  .days.f-columns .bar {
    order: 2;
    width: var(--af-f-vb, max(8px, var(--af-bar-h, 8px)));
    height: 100%;
    -webkit-mask: none;
    mask: none;
  }
  .days.f-columns .bar > i {
    left: 0 !important;
    right: 0 !important;
    top: calc(100% - var(--b));
    bottom: var(--a);
    background: var(--af-f-vfill, linear-gradient(var(--af-accent), var(--af-cold)));
    transform-origin: bottom;
    --af-gx: 1;
    --af-gy: var(--af-from, 0);
  }
  .days.f-columns .lo {
    order: 3;
  }
  .days.f-cells {
    max-height: 280px;
  }
  .days.f-cells .day {
    grid-template-rows: auto minmax(0, 1fr) auto auto 20px;
    padding: 16px 6px 12px;
    border-radius: min(var(--af-card-radius, 16px), 22px);
    background: var(--af-f-cell, color-mix(in srgb, var(--af-ink) 7%, transparent));
    box-shadow: var(--af-f-cell-shadow, none);
    border: var(--af-f-cell-line, 0);
  }
  .days.f-cells .day :is(.ic, svg) {
    width: 44px;
    height: 44px;
    font-size: 44px;
    align-self: center;
  }
  .days.f-cells .hi {
    order: 1;
    font-family: var(--af-display);
    font-size: calc(32px * var(--af-fs, 1));
    font-weight: max(400, var(--af-clock-weight, 400));
    line-height: 1.1;
  }
  .days.f-cells .lo {
    order: 2;
  }
  .days.f-cells .pp {
    order: 3;
    line-height: 20px;
  }

  /* Tafel: Zeilen aus Blech, Werte auf eigenen Blättern */
  .days.f-board {
    display: grid;
    gap: 6px;
  }
  .days.f-board .day {
    grid-template-columns: minmax(0, 1fr) 34px 64px 74px 74px;
    height: calc(48px * var(--af-dense, 1));
    padding: 0 6px 0 18px;
    border-top: 0;
    border-radius: 5px;
    background: var(--af-f-row, color-mix(in srgb, var(--af-ink) 7%, transparent));
    font-size: calc(22px * var(--af-fs, 1));
    font-weight: 600;
  }
  .days.f-board .day > :is(.lo, .hi) {
    display: grid;
    place-items: center;
    height: calc(100% - 10px);
    border-radius: 4px;
    text-align: center;
    background: var(--af-f-plate-lo, var(--af-flap-bg, rgba(0, 0, 0, 0.3)));
    color: var(--af-f-plate-lo-ink, var(--af-flap-ink, inherit));
  }
  .days.f-board .day > .hi {
    background: var(--af-f-plate-hi, var(--af-accent));
    color: var(--af-f-plate-hi-ink, var(--af-bg));
  }

  /* Farbfelder: oben der Tag, unten die Nacht */
  .days.f-fields {
    gap: 0;
    margin: 14px 0 0;
  }
  .days.f-fields .day {
    grid-template: "n n" auto "s p" 34px "t t" auto ". ." 1fr "m m" auto / auto 1fr;
    justify-items: start;
    align-items: center;
    column-gap: 10px;
    padding: 18px 6px 18px max(18px, calc(-1 * var(--af-bleed, 0px)));
    text-align: left;
    background: linear-gradient(var(--th) 62%, var(--tl) 0);
    color: var(--af-heat-ink, #fff8ec);
  }
  .days.f-fields .day + .day {
    padding-left: 18px;
  }
  .days.f-fields .day > * {
    grid-area: s;
    color: inherit !important;
  }
  .days.f-fields .nm {
    grid-area: n;
  }
  .days.f-fields .pp {
    grid-area: p;
  }
  .days.f-fields .hi {
    grid-area: t;
    font-size: calc(44px * var(--af-fs, 1));
    font-weight: var(--af-clock-weight, 500);
    line-height: 1.1;
  }
  .days.f-fields .lo {
    grid-area: m;
    font-size: calc(24px * var(--af-fs, 1));
  }

  /* Papierlagen: jeder Tag ein Streifen, die Spanne ausgeschnitten */
  .days.f-layers {
    flex: 1;
    display: flex;
    flex-direction: column;
    margin-top: 16px;
  }
  .days.f-layers .day {
    position: relative;
    /* zu wenig Platz: alle Streifen werden gleich schmaler, statt dass der letzte angeschnitten ist */
    height: auto;
    min-height: 0;
    flex: 0 1 calc(52px * var(--af-dense, 1));
    margin-top: -2px;
    padding: 0 20px;
    border-top: 0;
    border-radius: 14px 14px 0 0;
    background: color-mix(in srgb, var(--af-paper-2, var(--af-accent)) calc(var(--k) * 100%), var(--af-paper-1, var(--af-bg)));
    box-shadow: 0 -3px 7px rgba(0, 0, 0, var(--af-paper-depth, 0.34));
  }
  .days.f-layers .day:last-child {
    flex-grow: 1;
  }
  .days.f-layers .bar {
    height: 14px;
    border-radius: 99px;
    -webkit-mask: none;
    mask: none;
    background: color-mix(in srgb, #000 10%, transparent);
  }
  .days.f-layers .bar > i {
    border-radius: 99px;
    background: var(--af-paper-hole, var(--af-accent));
    box-shadow: inset 0 3px 4px rgba(0, 0, 0, 0.45), 0 1px 0 rgba(255, 255, 255, 0.25);
  }
`,xa=F`
  :host([now]) {
    container-type: size;
  }
  :host([now]) .now {
    box-sizing: border-box;
    height: 100%;
  }
  /* Mitte: Formen und Zierlinien */
  :host(:is([now="axis"], [now="neon"], [now="lens"], [now="enso"], [now="arch"], [now="well"], [now="cut"], [now="frame"], [now="dial"], [now="paper"], [now="chart"])) .now {
    display: grid;
    justify-items: center;
    align-content: center;
    text-align: center;
  }
  :host([now="axis"]) .now .cond::before {
    content: "";
    display: block;
    width: min(220px, 70cqw);
    height: 9px;
    margin: 0 auto 22px;
    background: var(--af-axis-rule, linear-gradient(90deg, transparent, var(--af-ink-3), transparent) 50% 50% / 100% 1px no-repeat);
  }
  /* Zahl in der Form des Stils */
  :host(:is([now="enso"], [now="arch"], [now="well"], [now="cut"], [now="frame"], [now="dial"], [now="paper"], [now="chart"])) .now {
    --d: min(92cqw, 50cqh);
  }
  :host(:is([now="enso"], [now="arch"], [now="well"], [now="cut"], [now="frame"], [now="dial"], [now="paper"], [now="chart"])) .now > .ic {
    order: 1;
    margin-top: 20px;
    font-size: 54px;
  }
  :host(:is([now="enso"], [now="arch"], [now="well"], [now="cut"], [now="frame"], [now="dial"], [now="paper"], [now="chart"])) .now > :is(.cond, .range, .meta) {
    order: 2;
    margin-top: 12px;
  }
  :host(:is([now="enso"], [now="arch"], [now="well"], [now="cut"], [now="frame"], [now="dial"], [now="paper"], [now="chart"])) .now .temp {
    position: relative;
    display: grid;
    place-items: center;
    width: var(--d);
    height: var(--d);
    margin: 0;
    padding: 0.06em 0 0 0.12em;
    font-size: calc(var(--d) * 0.42 * min(1, 3 / var(--c, 3)));
  }
  :host([now="enso"]) .now .temp::before {
    content: "";
    position: absolute;
    inset: 0;
    background: var(--af-ink);
    opacity: 0.82;
    -webkit-mask: var(--enso) center / contain no-repeat;
    mask: var(--enso) center / contain no-repeat;
  }
  :host([now="arch"]) .now .temp {
    width: calc(var(--d) * 0.86);
    height: calc(var(--d) * 1.06);
    border-radius: 999px 999px 12px 12px;
    background: linear-gradient(170deg, var(--af-accent) 30%, color-mix(in srgb, var(--af-accent) 82%, #3a1c10));
    color: var(--af-bg);
    text-shadow: none;
  }
  :host([now="arch"]) .now .temp::before {
    content: "";
    position: absolute;
    inset: 10px;
    border: 1px solid color-mix(in srgb, var(--af-bg) 55%, transparent);
    border-radius: 999px 999px 5px 5px;
  }
  :host([now="well"]) .now .temp {
    border-radius: 50%;
    background: var(--af-bg);
    box-shadow: inset 12px 12px 26px var(--af-well-dark, rgba(0, 0, 0, 0.4)), inset -12px -12px 26px var(--af-well-light, rgba(255, 255, 255, 0.07));
  }
  :host([now="cut"]) .now .temp {
    border-radius: 56% 44% 48% 52% / 50% 56% 44% 50%;
    background: var(--af-accent);
    color: var(--af-card);
    text-shadow: none;
    box-shadow: 0 14px 22px -10px rgba(0, 0, 0, 0.45);
  }
  :host([now="frame"]) .now .temp {
    box-sizing: border-box;
    border: 4px solid color-mix(in srgb, var(--af-ink) 72%, var(--af-bg));
    background: color-mix(in srgb, var(--af-ink) 5%, var(--af-bg));
    box-shadow: inset 0 0 0 calc(var(--d) * 0.1) color-mix(in srgb, #fff 12%, var(--af-bg)), inset 0 0 0 calc(var(--d) * 0.1 + 1px) var(--af-ink-3), 0 26px 24px -20px rgba(0, 0, 0, 0.55);
    font-size: calc(var(--d) * 0.36 * min(1, 3 / var(--c, 3)));
  }
  :host([now="frame"]) .now .cond {
    padding: 10px 18px 12px;
    border: 1px solid var(--af-line);
    background: color-mix(in srgb, #fff 6%, var(--af-bg));
    font-size: 26px;
  }
  /* Teilkreis: Cockpit offen wie ein Tacho, Sternkarte geschlossen und haarfein */
  :host(:is([now="dial"], [now="chart"])) .now .temp::before,
  :host(:is([now="dial"], [now="chart"])) .now .temp::after {
    content: "";
    position: absolute;
    inset: 0;
    border-radius: 50%;
  }
  :host([now="dial"]) .now .temp::before {
    background: repeating-conic-gradient(from 239.6deg, var(--af-ink) 0 1deg, transparent 1deg 24deg), repeating-conic-gradient(from 239.7deg, var(--af-ink-3) 0 0.6deg, transparent 0.6deg 4.8deg);
    -webkit-mask: radial-gradient(closest-side, transparent 88%, #000 88.6% 99%, transparent), conic-gradient(from 240deg, #000 241deg, transparent 0);
    -webkit-mask-composite: source-in;
    mask: radial-gradient(closest-side, transparent 88%, #000 88.6% 99%, transparent), conic-gradient(from 240deg, #000 241deg, transparent 0);
    mask-composite: intersect;
  }
  :host([now="dial"]) .now .temp::after {
    inset: 8%;
    background: conic-gradient(from 240deg, transparent, var(--af-accent) 120deg, transparent 240deg);
    -webkit-mask: radial-gradient(closest-side, transparent 97%, #000 97.6%);
    mask: radial-gradient(closest-side, transparent 97%, #000 97.6%);
  }
  :host([now="chart"]) .now .temp::before {
    background: repeating-conic-gradient(from -0.4deg, var(--af-accent) 0 0.8deg, transparent 0.8deg 30deg), repeating-conic-gradient(from -0.25deg, var(--af-ink-3) 0 0.5deg, transparent 0.5deg 3deg);
    -webkit-mask: radial-gradient(closest-side, transparent 90%, #000 90.6% 99%, transparent);
    mask: radial-gradient(closest-side, transparent 90%, #000 90.6% 99%, transparent);
  }
  :host([now="chart"]) .now .temp::after {
    inset: 5%;
    border: 1px solid var(--af-ink-3);
    /* innerer Kreis als Verlauf statt mit gefülltem Rand – auf Fotos bliebe der als dicker Ring stehen */
    background: radial-gradient(closest-side, transparent calc(87.8% - 1px), color-mix(in srgb, var(--af-ink) 22%, transparent) calc(87.8% - 0.4px) calc(87.8% + 0.4px), transparent calc(87.8% + 1px));
    z-index: -1;
  }
  /* Papierschnitt: die Zahl liegt im ausgeschnittenen Rund, darunter das nächste Blatt */
  :host([now="paper"]) .now .temp {
    border-radius: 50%;
    background: var(--af-paper-3);
    box-shadow: inset 0 10px 16px rgba(0, 0, 0, calc(var(--af-paper-depth, 0.3) * 1.3)), inset 0 0 0 calc(var(--d) * 0.055) var(--af-paper-2), inset 0 14px 22px calc(var(--d) * 0.05) rgba(0, 0, 0, var(--af-paper-depth, 0.3)), 0 1px 0 rgba(255, 255, 255, 0.2);
  }

  /* Riesenzahl am Fuß */
  :host(:is([now="poster"], [now="split"], [now="low"], [now="field"])) .now {
    display: flex;
    flex-direction: column;
  }
  :host(:is([now="poster"], [now="split"], [now="low"], [now="field"])) .now .temp {
    order: 5;
    margin-top: auto;
    font-size: min(calc(96cqw / ((var(--c, 3) - 1) * var(--dw, 0.6) + 0.42)), 46cqh);
    line-height: 0.8;
    padding-bottom: 0.03em;
  }
  :host([now="poster"]) .now {
    padding-top: 18px;
    border-top: 6px solid var(--af-ink);
  }
  :host(:is([now="poster"], [now="field"])) .now .cond {
    font-size: 38px;
    font-weight: 700;
    line-height: 1.05;
    letter-spacing: -0.02em;
  }
  :host([now="field"]) .now .cond {
    font-weight: 500;
  }
  :host([now="split"]) {
    --dw: 0.52;
  }

  /* Druck: Schlagzeile zuerst, die Zahl darunter */
  :host(:is([now="print"], [now="mast"])) .now {
    display: flex;
    flex-direction: column;
  }
  :host(:is([now="print"], [now="mast"])) .now > .ic {
    order: 3;
    margin-top: auto;
  }
  :host(:is([now="print"], [now="mast"])) .now .cond {
    order: -2;
    margin: 0;
    padding: 18px 0 20px;
    border-top: 2px solid var(--af-ink);
    font-family: var(--af-display);
    font-size: 54px;
    line-height: 1;
  }
  :host([now="mast"]) .now .cond {
    border-top: 5px double var(--af-ink);
    border-bottom: 1px solid var(--af-ink);
    text-align: center;
    font-size: 44px;
  }
  :host([now="print"]) .now .temp {
    margin-top: 0;
    font-size: 210px;
    line-height: 0.82;
  }
  :host([now="mast"]) .now .temp {
    margin: 26px auto 0;
  }
  :host([now="mast"]) .now .range {
    text-align: center;
  }
  :host(:is([now="print"], [now="mast"])) .now .meta {
    order: 4;
    margin-top: 14px;
    padding-top: 14px;
    border-top: 1px solid var(--af-ink-3);
  }

  /* Farbfläche über die ganze Kachel */
  :host(:is([now="bento"], [now="slab"], [now="block"], [now="sign"], [now="field"])) {
    --pad: var(--af-card-pad, 28px);
    width: auto;
    height: auto;
    margin: var(--af-bleed, 0);
    padding: var(--pad);
    border-radius: var(--af-card-radius, 0);
    position: relative;
    overflow: hidden;
    background: var(--fill);
  }
  :host(:is([now="bento"], [now="slab"], [now="block"], [now="sign"])) .now {
    --af-ink: var(--on-fill, var(--af-on-accent, #fff));
    --af-ink-2: color-mix(in srgb, var(--on-fill, var(--af-on-accent, #fff)) 88%, transparent);
    --af-ink-3: color-mix(in srgb, var(--on-fill, var(--af-on-accent, #fff)) 78%, transparent);
    --af-accent: var(--on-fill, var(--af-on-accent, #fff));
    --af-lead: var(--on-fill, var(--af-on-accent, #fff));
    position: relative;
    display: flex;
    flex-direction: column;
    color: var(--on-fill, var(--af-on-accent, #fff));
  }
  :host(:is([now="bento"], [now="slab"], [now="block"], [now="sign"])) .now .meta {
    margin-top: auto;
  }
  :host([now="field"]) {
    --fill: var(--tone);
  }
  :host([now="bento"]) {
    --fill: linear-gradient(165deg, color-mix(in srgb, var(--af-accent) 86%, #06122e), color-mix(in srgb, var(--af-accent) 58%, #06122e));
  }
  :host([now="slab"]) {
    --fill: color-mix(in srgb, var(--af-accent) 84%, #20100a);
    --on-fill: var(--af-on-accent, #fbf6ea);
  }
  :host([now="slab"])::before {
    content: "";
    position: absolute;
    inset: 12px;
    border: 1px solid color-mix(in srgb, #fbf6ea 50%, transparent);
  }
  :host([now="block"]) {
    --fill: var(--af-f-lead, #c23a27);
    --on-fill: #fbf3e2;
  }
  :host([now="block"])::before {
    content: "";
    position: absolute;
    right: -24%;
    bottom: -14%;
    width: 86%;
    aspect-ratio: 1;
    border-radius: 50%;
    background: var(--af-f-disc, #1f3f78);
  }
  :host([now="block"]) .now .temp {
    font-size: 200px;
  }
  :host([now="sign"]) {
    --fill: var(--af-f-sign, #ffc400);
    --on-fill: #141414;
  }
  :host([now="sign"]) .now .temp {
    padding: 0;
    background: none;
    box-shadow: none;
    color: inherit;
  }
  :host([now="sign"]) .now > .ic {
    box-sizing: border-box;
    width: 1.5em;
    height: 1.5em;
    padding: 0.2em;
    border-radius: 10px;
    background: #141414;
    color: var(--af-f-sign, #ffc400);
    --af-accent: var(--af-f-sign, #ffc400);
    --af-ink: var(--af-f-sign, #ffc400);
    --af-ink-2: var(--af-f-sign, #ffc400);
  }

  /* Verspielt: die Zahl in einer dicken Pille */
  :host([now="pill"]) .now .temp {
    padding: 0.08em 0.3em 0.12em 0.34em;
    border-radius: 999px;
    background: linear-gradient(165deg, var(--af-accent) 30%, color-mix(in srgb, var(--af-accent) 88%, #5a1030));
    color: var(--af-pill-ink, #2a1b3d);
    box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.5), 0 22px 36px -20px var(--af-accent);
    font-size: min(150px, 46cqw);
  }
  /* Gerätefront: der Rest der Fläche ist Lautsprecher */
  :host([now="device"]) .now {
    display: flex;
    flex-direction: column;
  }
  :host([now="device"]) .now::after {
    content: "";
    flex: 1;
    min-height: 0;
    margin-top: 26px;
    background: radial-gradient(circle closest-side, color-mix(in srgb, var(--af-ink) 34%, var(--af-bg)) 0 56%, transparent 66%) 0 0 / 13px 13px;
  }
`,lt=F`
  :host([form]) .grid {
    --rh: calc((100cqh - var(--adv, 0px)) / var(--rows, 1));
    --hot: var(--af-accent);
    min-height: calc(100% - var(--adv, 0px));
    padding: 0;
    gap: 20px;
    align-content: stretch;
    grid-auto-rows: 1fr;
  }
  /* die Zeile „Lüften: …“ nimmt den Räumen oben Platz weg */
  :host([form]) .advice {
    height: 32px;
    margin-bottom: 24px;
    white-space: nowrap;
  }
  :host([form]) .advice + .grid {
    --adv: 56px;
  }
  /* auf Flächen in der Farbe der Temperatur bleibt die Zahl in Schriftfarbe */
  :host(:is([form="levels"], [form="capsule"], [form="glow"], [form="baubles"])) .v {
    color: var(--af-ink);
  }
  :host([form]) .cold {
    --hot: var(--af-cold);
  }
  :host([form]) .warm {
    --hot: var(--af-alert);
  }
  :host([form]) .grid > div {
    position: relative;
    box-sizing: border-box;
    min-height: 0;
  }
  :host([form]) .n {
    color: var(--af-ink);
    font-size: calc(clamp(20px, min(var(--rh) * 0.08, 12cqi), 32px) * var(--af-fs, 1));
    line-height: 1.2;
    min-height: var(--nh, 0);
    overflow-wrap: break-word;
    hyphens: auto;
  }
  /* auf farbigen Flächen steht der Hinweis (lüften, zu trocken) in Schriftfarbe */
  :host(:is([form="mosaic"], [form="levels"], [form="capsule"])) .adv {
    color: inherit;
  }
  :host([form]) .s {
    margin-top: 6px;
    font-size: calc(clamp(18px, min(max(22px, var(--rh) * 0.05), 9cqi), 24px) * var(--af-fs, 1));
  }
  :host([form]) .v {
    margin: 0;
  }
  :host([form]) .scale i {
    display: none;
  }

  /* Brief: ein laufender Satz */
  :host([form="letter"]) .grid {
    display: block;
    align-self: center;
    min-height: 0;
    margin-block: auto;
    font-size: min(calc((100cqh - var(--adv, 0px)) / (var(--count) * 1.9)), 10.5cqi, 92px);
    line-height: 1.34;
  }
  :host([form="letter"]) .grid > div {
    display: inline;
    container-type: normal;
  }
  :host([form="letter"]) :is(.n, .v) {
    display: inline;
    font-family: var(--af-display);
    font-size: 1em;
    line-height: inherit;
    letter-spacing: var(--af-clock-track, 0);
  }
  :host([form="letter"]) .n {
    white-space: nowrap;
    color: var(--af-ink-2);
  }
  :host([form="letter"]) .v {
    padding-bottom: 0.02em;
    border-bottom: 2px solid var(--hot);
  }
  :host([form="letter"]) .s {
    display: inline;
    margin: 0 1em 0 0.5em;
    font-size: calc(22px * var(--af-fs, 1));
  }

  /* Säulen aller Art: die Höhe ist die Temperatur, der Wert steht darauf */
  :host([up]) .grid > div {
    display: grid;
    grid-template: "x" minmax(0, 1fr) "n" auto "s" auto / minmax(0, 1fr);
    --up: calc(var(--rh) * (0.13 + var(--p, 50) * 0.0045));
  }
  :host([up]) .n {
    grid-area: n;
    margin-top: 16px;
  }
  :host([up]) .s {
    grid-area: s;
  }
  :host([up]) .v {
    grid-area: x;
    align-self: end;
    margin-bottom: calc(var(--up) + 14px);
    font-size: min(calc(var(--rh) * 0.22), 124px, calc(34cqi * var(--af-wide, 1)));
  }
  :host([up]) .scale {
    grid-area: x;
    display: block;
    align-self: end;
    position: relative;
    height: var(--up);
    background: var(--af-f-col, color-mix(in srgb, var(--hot) 62%, var(--af-bg)));
    border-radius: var(--af-f-col-r, 10px 10px 3px 3px);
  }
  :host([up]) .scale::before {
    display: none;
  }
  :host([up]) .top .scale {
    background: var(--af-f-col-on, var(--af-f-col, var(--hot)));
  }
  :host([form="columns"]) .grid {
    gap: 28px;
  }
  /* Klar: haarfeine Stäbe mit einem Punkt */
  :host([form="pins"]) .scale,
  :host([form="pins"]) .top .scale {
    width: 2px;
    border-radius: 0;
    background: linear-gradient(var(--af-ink), color-mix(in srgb, var(--af-ink) 22%, transparent));
  }
  :host([form="pins"]) .scale::before {
    display: block;
    content: "";
    inset: -5px auto auto -5px;
    width: 12px;
    height: 12px;
    border-radius: 50%;
    background: var(--hot);
    opacity: 1;
  }
  :host([form="pins"]) .v {
    margin: 0 0 calc(var(--up) - 0.62em) 22px;
  }
  /* Pixel: Leuchtpunkte */
  :host([form="dots"]) .scale,
  :host([form="dots"]) .top .scale {
    height: calc(100% - 1.2 * min(var(--rh) * 0.2, 116px, 33cqi * var(--af-wide, 1)));
    border-radius: 0;
    background: linear-gradient(to top, var(--hot) calc((0.16 + var(--p, 50) * 0.0084) * 100%), color-mix(in srgb, var(--af-ink) 14%, transparent) 0);
    -webkit-mask: radial-gradient(circle closest-side, #000 72%, transparent 80%) 0 100% / 16px 16px;
    mask: radial-gradient(circle closest-side, #000 72%, transparent 80%) 0 100% / 16px 16px;
  }
  :host([form="dots"]) .v {
    align-self: start;
    margin: 0;
  }
  /* Art déco: abgestufte Türme mit feinen Rillen */
  :host([form="towers"]) .grid {
    text-align: center;
    gap: 32px;
  }
  :host([form="towers"]) .scale,
  :host([form="towers"]) .top .scale {
    border-radius: 0;
    background: repeating-linear-gradient(90deg, transparent 0 calc(5% - 2px), color-mix(in srgb, var(--hot) 88%, transparent) calc(5% - 2px) 5%) 1px 0, linear-gradient(color-mix(in srgb, var(--hot) 42%, transparent), transparent);
    clip-path: polygon(0 100%, 0 44px, 14% 44px, 14% 26px, 28% 26px, 28% 12px, 42% 12px, 42% 0, 58% 0, 58% 12px, 72% 12px, 72% 26px, 86% 26px, 86% 44px, 100% 44px, 100% 100%);
  }
  /* Rams: Schieberegler mit Teilstrichen */
  :host([form="fader"]) .grid > div {
    grid-template: "x v" minmax(0, 1fr) "n n" auto "s s" auto / 74px minmax(0, 1fr);
  }
  :host([form="fader"]) .v {
    grid-area: v;
    align-self: center;
    margin: 0;
    font-size: min(calc(var(--rh) * 0.22), 104px, calc(24cqi * var(--af-wide, 1)));
  }
  :host([form="fader"]) .scale,
  :host([form="fader"]) .top .scale {
    width: 60px;
    height: 100%;
    border-radius: 0;
    background: linear-gradient(90deg, transparent 26px, #0b0b0a 26px 34px, transparent 34px), repeating-linear-gradient(to top, var(--af-ink-3) 0 1px, transparent 1px 10%);
  }
  :host([form="fader"]) .scale i {
    display: block;
    top: auto;
    left: 6px;
    bottom: calc((100% - 26px) * var(--p, 50) / 100);
    width: 48px;
    height: 26px;
    margin: 0;
    border-radius: var(--af-f-knob-r, 5px);
    background: linear-gradient(transparent calc(50% - 1px), var(--hot) 0 calc(50% + 2px), transparent 0), var(--af-f-knob, linear-gradient(#f2f0ea, #c9c6bd));
    box-shadow: 0 5px 10px rgba(0, 0, 0, 0.45), inset 0 1px 0 rgba(255, 255, 255, 0.5);
  }

  /* Axel: hohe Gefäße, gefüllt bis zur Temperatur */
  :host([form="levels"]) .grid > div,
  :host([form="capsule"]) .grid > div {
    overflow: hidden;
    border-radius: calc(var(--af-card-radius, 20px) * 0.7);
    background: color-mix(in srgb, var(--af-ink) 7%, transparent);
  }
  :host([form="levels"]) .grid > div {
    display: flex;
    flex-direction: column;
    padding: 24px;
  }
  :host([form="levels"]) .v {
    position: relative;
    order: 3;
    margin-top: auto;
    font-size: min(calc(var(--rh) * 0.24), 120px, calc(33cqi * var(--af-wide, 1)));
  }
  :host([form="levels"]) :is(.n, .s) {
    position: relative;
  }
  :host([form="levels"]) .scale {
    display: block;
    position: absolute;
    inset: auto 0 0;
    height: calc(18% + var(--p, 50) * 0.7%);
    background: linear-gradient(color-mix(in srgb, var(--hot) 46%, transparent), color-mix(in srgb, var(--hot) 14%, transparent));
    border-top: 2px solid var(--hot);
  }
  :host([form="levels"]) .scale::before,
  :host([form="capsule"]) .scale::before {
    display: none;
  }

  /* Zeilen */
  :host([line]) .grid {
    --rh: calc((100cqh - var(--adv, 0px)) / var(--count, 3));
    grid-template-columns: minmax(0, 1fr) !important;
    gap: 16px;
  }
  :host([line]) .grid > div {
    display: grid;
    grid-template: "n v" auto "s v" auto / minmax(0, 1fr) auto;
    align-content: center;
    column-gap: 24px;
  }
  :host([line]) .n {
    min-height: 0;
    grid-area: n;
    font-size: calc(clamp(22px, var(--rh) * 0.17, 36px) * var(--af-fs, 1));
  }
  :host([line]) .s {
    grid-area: s;
    font-size: calc(clamp(22px, var(--rh) * 0.1, 24px) * var(--af-fs, 1));
  }
  :host([line]) .v {
    grid-area: v;
    align-self: center;
    font-size: min(calc(var(--rh) * 0.5), 130px, calc(25cqi * var(--af-wide, 1)));
  }
  /* Liquid: Glaskapseln, von links gefüllt */
  :host([form="capsule"]) .grid > div {
    padding: 0 36px;
    border-radius: 999px;
    background: color-mix(in srgb, var(--af-ink) 10%, transparent);
    box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.55), inset 0 -1px 0 rgba(255, 255, 255, 0.16), inset 0 0 26px rgba(255, 255, 255, 0.08);
  }
  :host([form="capsule"]) .scale {
    display: block;
    position: absolute;
    inset: 6px auto 6px 6px;
    height: auto;
    width: calc((100% - 12px) * (0.34 + var(--p, 50) * 0.0066));
    border-radius: 999px;
    background: linear-gradient(90deg, color-mix(in srgb, var(--hot) 12%, transparent), color-mix(in srgb, var(--hot) 40%, transparent));
    box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.5);
  }
  :host([form="capsule"]) :is(.n, .v, .s) {
    position: relative;
  }
  :host([form="capsule"]) .s {
    color: var(--af-ink-2);
  }
  /* Swiss: dicke Balken, der Wert steht an ihrem Ende */
  :host([form="bars"]) .grid {
    gap: 6px;
  }
  :host([form="bars"]) .grid > div {
    grid-template: "n s" auto "x x" auto / auto minmax(0, 1fr);
    align-items: baseline;
    column-gap: 16px;
    row-gap: 8px;
  }
  :host([form="bars"]) .n {
    font-weight: 700;
  }
  :host([form="bars"]) .s {
    margin: 0;
  }
  :host([form="bars"]) .v {
    grid-area: x;
    margin-left: calc(6% + var(--p, 50) * 0.52% + 18px);
    font-size: min(calc(var(--rh) * 0.52), 128px, calc(23cqi * var(--af-wide, 1)));
    line-height: 0.86;
  }
  :host([form="bars"]) .scale {
    grid-area: x;
    display: block;
    position: relative;
    inset: auto;
    align-self: stretch;
    height: auto;
    width: calc(6% + var(--p, 50) * 0.52%);
    background: var(--af-ink);
  }
  :host([form="bars"]) .top .scale {
    background: var(--af-accent);
  }
  :host([form="bars"]) .scale::before {
    display: none;
  }
  /* Karte mit Punktlinie zwischen Name und Wert; Terminal mit einer Zeile aus Blöcken */
  :host([form="ledger"]) .grid,
  :host([form="blocks"]) .grid {
    align-self: center;
    grid-auto-rows: minmax(0, min(1fr, 190px));
    align-content: center;
  }
  :host([form="ledger"]) .grid > div {
    grid-template: "n x v" auto "s s s" auto / auto minmax(20px, 1fr) auto;
    align-items: baseline;
    column-gap: 14px;
  }
  :host([form="ledger"]) .n {
    font-family: var(--af-display);
    font-size: calc(clamp(24px, var(--rh) * 0.24, 46px) * var(--af-fs, 1));
  }
  :host([form="ledger"]) .v {
    align-self: baseline;
    font-size: min(calc(var(--rh) * 0.38), 84px, calc(16cqi * var(--af-wide, 1)));
  }
  :host([form="ledger"]) .scale {
    grid-area: x;
    display: block;
    position: static;
    height: 0;
    background: none;
    border-bottom: var(--af-f-leader, 2px dotted var(--af-ink-3));
  }
  :host([form="ledger"]) .scale::before,
  :host([form="blocks"]) .scale::before {
    display: none;
  }
  :host([form="blocks"]) .grid > div {
    grid-template: "n v" auto "x x" auto "s s" auto / minmax(0, 1fr) auto;
    align-items: baseline;
  }
  :host([form="blocks"]) .v {
    align-self: baseline;
    font-size: min(calc(var(--rh) * 0.34), 76px, calc(16cqi * var(--af-wide, 1)));
  }
  :host([form="blocks"]) .scale {
    grid-area: x;
    display: block;
    position: relative;
    inset: auto;
    height: clamp(16px, calc(var(--rh) * 0.14), 30px);
    margin-top: 10px;
    background: linear-gradient(90deg, var(--hot) calc(var(--step, 50) * 1%), color-mix(in srgb, var(--af-ink) 20%, transparent) 0);
    -webkit-mask: linear-gradient(90deg, #000 calc(100% - 4px), transparent 0) 0 0 / 4% 100%;
    mask: linear-gradient(90deg, #000 calc(100% - 4px), transparent 0) 0 0 / 4% 100%;
  }
  /* Klappblätter und Röhren: jede Ziffer einzeln */
  :host([form="flaps"]) .v {
    display: flex;
    gap: 0.05em;
    font-size: min(calc(var(--rh) * 0.52), 118px, calc(19cqi * var(--af-wide, 1)));
  }
  :host([form="flaps"]) .v b {
    position: relative;
    display: grid;
    place-items: center;
    min-width: 0.78em;
    height: 1.24em;
    font-weight: inherit;
    border-radius: var(--af-f-flap-r, 8px);
    border: var(--af-f-flap-line, 0);
    background: var(--af-f-flap, var(--af-flap-bg, linear-gradient(180deg, #2a2b2e 50%, #1d1e21 50%)));
    color: var(--af-f-flap-ink, var(--af-flap-ink, #f4f1e8));
    box-shadow: 0 3px 8px rgba(0, 0, 0, 0.32);
  }
  :host([form="flaps"]) .v b::after {
    content: "";
    position: absolute;
    inset: calc(50% - 1px) 0 auto;
    height: 2px;
    background: var(--af-f-flap-cut, rgba(0, 0, 0, 0.7));
  }
  :host([form="flaps"]) .v .x {
    min-width: 0;
    background: none;
    border-color: transparent;
    box-shadow: none;
    color: var(--af-ink);
  }
  :host([form="flaps"]) .v .x::after {
    display: none;
  }
  /* Nachtwache: nur Wert und Name, nichts leuchtet mehr als nötig */
  :host([form="quiet"]) .grid > div {
    grid-template: "v n" auto "v s" auto / auto minmax(0, 1fr);
    column-gap: 32px;
  }
  :host([form="quiet"]) .n {
    align-self: end;
  }

  /* Aurora: ein Lichtschein je Raum, größer und wärmer mit der Temperatur */
  :host(:is([form="glow"], [form="baubles"], [form="houses"])) .grid > div {
    display: grid;
    align-content: center;
    justify-items: center;
    text-align: center;
  }
  :host(:is([form="glow"], [form="baubles"], [form="houses"])) .v {
    --d: min(96cqi, calc(var(--rh) * 0.6));
    order: -1;
    position: relative;
    isolation: isolate;
    display: grid;
    place-items: center;
    width: var(--d);
    height: var(--d);
    margin-bottom: 10px;
    font-size: calc(var(--d) * 0.3 * var(--af-wide, 1));
  }
  :host([form="glow"]) .v::before {
    content: "";
    position: absolute;
    z-index: -1;
    inset: calc((100 - var(--p, 50)) * 0.12%);
    border-radius: 50%;
    background: radial-gradient(closest-side, color-mix(in oklab, var(--hot) 58%, transparent), color-mix(in oklab, var(--hot) 22%, transparent) 62%, transparent);
  }
  /* Jahreszeiten: Kugeln an Fäden, größer mit der Temperatur */
  :host([form="baubles"]) .grid > div {
    grid-template-rows: 1fr auto auto;
    align-content: stretch;
  }
  :host([form="baubles"]) .v {
    --d: min(calc(74cqi + var(--p, 50) * 0.2cqi), calc(var(--rh) * (0.4 + var(--p, 50) * 0.0012)));
    align-self: end;
    border-radius: 50%;
    background: radial-gradient(circle at 34% 28%, color-mix(in srgb, #fff 30%, transparent), transparent 42%), color-mix(in oklab, var(--hot) 44%, var(--af-bg));
    box-shadow: inset 0 0 0 1.5px color-mix(in srgb, var(--hot) 70%, transparent), 0 16px 26px -14px rgba(0, 0, 0, 0.5);
  }
  :host([form="baubles"]) .grid > div:nth-child(even) .v {
    margin-bottom: calc(var(--rh) * 0.12);
  }
  :host([form="baubles"]) .v::before {
    content: "";
    position: absolute;
    bottom: 100%;
    width: 1.5px;
    height: 100cqh;
    background: var(--af-ink-3);
  }
  :host([form="baubles"]) .grid > div {
    overflow: hidden;
  }
  /* Bilderbuch: jeder Raum ein Häuschen */
  :host([form="houses"]) .grid > div {
    --tint: var(--af-accent);
  }
  :host([form="houses"]) .grid > div:nth-child(3n + 2) {
    --tint: var(--af-cold);
  }
  :host([form="houses"]) .grid > div:nth-child(3n) {
    --tint: var(--af-good);
  }
  :host([form="houses"]) .v {
    align-items: end;
    box-sizing: border-box;
    padding-bottom: calc(var(--d) * 0.16);
    font-size: calc(var(--d) * 0.27 * var(--af-wide, 1));
  }
  :host([form="houses"]) .v::before {
    content: "";
    position: absolute;
    z-index: -1;
    inset: 0;
    background: linear-gradient(color-mix(in srgb, var(--tint) 88%, #000) 44%, color-mix(in srgb, var(--tint) 26%, var(--af-bg)) 0);
    clip-path: polygon(50% 0, 72% 20%, 72% 7%, 84% 7%, 84% 31%, 100% 44%, 93% 44%, 93% 100%, 7% 100%, 7% 44%, 0 44%);
  }

  /* Zeitung: Spalten mit Linien, Name über dem Doppelstrich */
  :host([form="press"]) .grid {
    gap: 0;
    align-content: center;
    grid-auto-rows: auto;
  }
  :host([form="press"]) .grid > div {
    display: grid;
    align-content: start;
    padding: 0 22px;
  }
  :host([form="press"]) .grid > div + div {
    border-left: 1px solid var(--af-ink-3);
  }
  :host([form="press"]) .n {
    padding-bottom: 14px;
    font-family: var(--af-display);
    border-bottom: 5px double var(--af-ink);
  }
  :host([form="press"]) .v {
    margin: 26px 0 14px;
    font-size: min(calc(var(--rh) * 0.34), 150px, calc(38cqi * var(--af-wide, 1)));
  }

  /* Daheim: ein Mosaik – der erste Raum breit, jeder in der Farbe seiner Temperatur */
  :host([form="mosaic"]) .grid {
    --rh: calc((100cqh - var(--adv, 0px)) / var(--half, 2));
    grid-template-columns: 1fr 1fr !important;
    gap: 14px;
  }
  :host([form="mosaic"]) .grid > div {
    --af-ink: #fff;
    --af-ink-2: rgba(255, 255, 255, 0.9);
    --af-ink-3: rgba(255, 255, 255, 0.86);
    --af-lead: #fff;
    display: grid;
    grid-template-rows: auto auto minmax(0, 1fr);
    padding: 22px 26px;
    color: #fff;
    border-radius: calc(var(--af-card-radius, 28px) * 0.75);
    background: linear-gradient(150deg, color-mix(in srgb, #fff 9%, var(--tone, var(--af-accent))), var(--tone, var(--af-accent)));
  }
  :host([form="mosaic"]) .grid > div:first-child:nth-last-child(odd) {
    grid-column: span 2;
  }
  :host([form="mosaic"]) .n {
    font-weight: 700;
  }
  :host([form="mosaic"]) .s {
    font-size: calc(20px * var(--af-fs, 1));
    order: 1;
    margin-top: 2px;
  }
  :host([form="mosaic"]) .v {
    order: 2;
    align-self: end;
    color: #fff;
    font-size: min(calc(var(--rh) * 0.42), 120px, calc(34cqi * var(--af-wide, 1)));
  }

  /* breit genug: alle Räume in einer Reihe */
  @container (min-width: 560px) {
    :host(:is([up], [form="glow"], [form="baubles"], [form="houses"], [form="levels"], [form="press"])) .grid {
      --rh: calc(100cqh - var(--adv, 0px));
      grid-template-columns: repeat(var(--count), minmax(0, 1fr)) !important;
    }
  }
`;var pt=a=>{let t=Number(a.wind_speed);return a.wind_speed==null||!Number.isFinite(t)?null:t*({"m/s":3.6,mph:1.609,kn:1.852,"ft/s":1.097}[String(a.wind_speed_unit??"km/h")]??1)},Ht=25,Nt="M12 2.6v2.1M12 19.3v2.1M2.6 12h2.1M19.3 12h2.1M5.4 5.4l1.5 1.5M17.1 17.1l1.5 1.5M5.4 18.6l1.5-1.5M17.1 6.9l1.5-1.5",Bt="M8 3.2v1.3M3.2 8h1.3M4.6 4.6l.9.9M11.4 4.6l-.9.9",ct="M12.8 15.2l-2.2 3.3h3l-2.2 3.3",Kt=[[8.6,0],[12.6,.45],[16.6,.2],[10.6,.7],[14.6,.95]],G=(a,t)=>Kt.slice(0,a).map(([e,i],r)=>{let l=t==="mix"?r%2?"flake":"drop":t,n=l==="drop"?`<path d="M${e} 16.6l-0.7 1.9"/>`:`<circle cx="${e-.3}" cy="17.4" r="${l==="hail"?.95:.85}" fill="currentColor" stroke="none"/>`;return x`<g class="p ${l}" style="animation-delay:-${(i*(l==="flake"?3:1)).toFixed(2)}s">${Pe(n)}</g>`}),B=(a=!0)=>x`<path class="cl" d=${a?Ee:Ie}></path>`,dt=()=>x`<circle class="flash" cx="12" cy="10" r="9" fill="currentColor" stroke="none"></circle>`,ft=(a,t=null,e)=>{let i=t!=null&&t>=Ht?"gusty":"",r;switch(a){case"sunny":r=x`<circle class="disc" cx="12" cy="12" r="4.2"></circle><path class="rays" d=${Nt}></path>`;break;case"clear-night":r=x`<path d="M19.5 14.6A7.8 7.8 0 0 1 9.4 4.5a7.8 7.8 0 1 0 10.1 10.1z"></path>
        <circle class="star" cx="18" cy="4.6" r="0.75" fill="currentColor" stroke="none"></circle>
        <circle class="star s2" cx="21" cy="8.6" r="0.55" fill="currentColor" stroke="none"></circle>
        <circle class="star s3" cx="15.2" cy="2.4" r="0.45" fill="currentColor" stroke="none"></circle>`;break;case"partlycloudy":r=x`<path class="rays-s" d=${Bt}></path><path d="M5.4 10.6A3 3 0 1 1 10.9 6.9"></path>
        <path class="cl" d="M9.2 19.5h8.3a3.4 3.4 0 0 0 .4-6.78 4.6 4.6 0 0 0-8.9 1.2 2.8 2.8 0 0 0 .2 5.58z"></path>`;break;case"cloudy":r=x`<path class="cl back" d="M13 9.2h6a2.6 2.6 0 0 0 .3-5.2 3.6 3.6 0 0 0-6.9 1" opacity="0.55"></path>${B(!1)}`;break;case"rainy":r=[B(),x`<g class="fall rain">${G(3,"drop")}</g>`];break;case"pouring":r=[B(),x`<g class="fall pour">${G(5,"drop")}</g>`];break;case"snowy":r=[B(),x`<g class="fall snow">${G(4,"flake")}</g>`];break;case"snowy-rainy":r=[B(),x`<g class="fall mix">${G(4,"mix")}</g>`];break;case"hail":r=[B(),x`<g class="fall hail">${G(4,"hail")}</g>`];break;case"lightning":case"exceptional":r=[dt(),B(),x`<path class="bolt" d=${ct}></path>`];break;case"lightning-rainy":r=[dt(),B(),x`<path class="bolt" d=${ct}></path>`,x`<g class="fall rain">${G(5,"drop").filter((l,n)=>n!==1)}</g>`];break;case"fog":r=x`<path class="fog f1" d="M4 8.5h16"></path><path class="fog f2" d="M6.5 12.5h11"></path><path class="fog f3" d="M4 16.5h16"></path>`;break;case"windy":case"windy-variant":r=x`<path class="gust g1" d="M3 8.5h10.5A2.5 2.5 0 1 0 11 6"></path><path class="gust g2" d="M3 12.5h15a2.5 2.5 0 1 1-2.5 2.5"></path><path class="gust g3" d="M3 16.5h7"></path>`;break;default:return te(I(a))}return x`<svg class="ic art ${a} ${i}" width=${e??y} height=${e??y} viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"
    stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${r}</svg>`},ht=F`
  .art {
    overflow: visible;
  }
  @media (prefers-reduced-motion: no-preference) {
    .art .rays {
      transform-origin: 12px 12px;
      animation: wa-spin 40s linear infinite;
    }
    .art .disc {
      transform-origin: 12px 12px;
      animation: wa-pulse 5s ease-in-out infinite alternate;
    }
    .art .rays-s {
      transform-origin: 8px 8px;
      animation: wa-spin 30s linear infinite;
    }
    .art .star {
      animation: wa-twinkle 3.2s ease-in-out infinite alternate;
    }
    .art .s2 {
      animation-delay: -1.1s;
    }
    .art .s3 {
      animation-delay: -2.2s;
    }
    .art .cl {
      animation: wa-drift 9s ease-in-out infinite alternate;
    }
    .art .cl.back {
      animation-duration: 13s;
      animation-direction: alternate-reverse;
    }
    .art.gusty .cl {
      animation-duration: 3.5s;
    }
    /* Niederschlag: jedes Teil fällt aus der Wolke und verblasst */
    .art .p {
      animation: wa-fall 1.1s linear infinite;
    }
    .art .pour .p {
      animation-duration: 0.62s;
    }
    .art .hail .p {
      animation-duration: 0.7s;
    }
    .art .p.flake {
      animation: wa-flake 3s linear infinite;
    }
    .art.gusty .fall {
      transform: skewX(-18deg);
      transform-origin: 12px 17px;
    }
    .art .bolt {
      animation: wa-bolt 4.5s linear infinite;
    }
    .art .flash {
      opacity: 0;
      animation: wa-flash 4.5s linear infinite;
    }
    .art .fog {
      animation: wa-fog 7s ease-in-out infinite alternate;
    }
    .art .f2 {
      animation-delay: -2.5s;
      animation-direction: alternate-reverse;
    }
    .art .f3 {
      animation-delay: -4.5s;
    }
    .art .gust {
      stroke-dasharray: 16 5;
      animation: wa-gust 2.2s linear infinite;
    }
    .art .g2 {
      animation-duration: 2.9s;
    }
    .art .g3 {
      animation-duration: 1.7s;
    }
  }
  .art .flash {
    opacity: 0;
  }
  @keyframes wa-spin {
    to {
      transform: rotate(360deg);
    }
  }
  @keyframes wa-pulse {
    to {
      transform: scale(1.08);
    }
  }
  @keyframes wa-twinkle {
    from {
      opacity: 0.15;
    }
    to {
      opacity: 1;
    }
  }
  @keyframes wa-drift {
    from {
      transform: translateX(-0.7px);
    }
    to {
      transform: translateX(0.7px);
    }
  }
  @keyframes wa-fall {
    from {
      transform: translate(0, -1px);
      opacity: 0;
    }
    20% {
      opacity: 1;
    }
    to {
      transform: translate(-0.9px, 4.6px);
      opacity: 0;
    }
  }
  @keyframes wa-flake {
    from {
      transform: translate(0, -1px);
      opacity: 0;
    }
    15% {
      opacity: 1;
    }
    50% {
      transform: translate(0.9px, 2px);
    }
    to {
      transform: translate(-0.4px, 5px);
      opacity: 0;
    }
  }
  @keyframes wa-bolt {
    0%,
    60%,
    66%,
    100% {
      opacity: 1;
    }
    62%,
    68% {
      opacity: 0.15;
    }
  }
  @keyframes wa-flash {
    0%,
    63%,
    69%,
    100% {
      opacity: 0;
    }
    64%,
    70% {
      opacity: 0.22;
    }
  }
  @keyframes wa-fog {
    from {
      transform: translateX(-1.6px);
      opacity: 0.55;
    }
    to {
      transform: translateX(1.6px);
      opacity: 1;
    }
  }
  @keyframes wa-gust {
    to {
      stroke-dashoffset: -21;
    }
  }
`;var ut=a=>a==="\xB0C"||a==="\xB0F"?"\xB0":a?` ${a}`:"",bt=F`
  .card .bigic {
    font-size: 60px;
    color: var(--af-accent-text);
    margin-top: 26px;
    display: flex;
    gap: 14px;
  }
  .line .binic {
    width: 1.35em;
    height: 1.35em;
    flex: none;
  }
  .card .bigic .binic {
    width: 92px;
    height: 92px;
  }
  .card .big {
    font-size: 128px;
    line-height: 0.9;
    margin-top: 22px;
  }
  .card .cond {
    font-size: 28px;
    margin-top: 16px;
  }
  .card .sub {
    font-size: calc(19px * var(--af-fs, 1));
    color: var(--af-ink-2);
    margin-top: 8px;
    line-height: 1.4;
  }
  .split {
    margin-top: auto;
    padding-top: 22px;
    border-top: 1px solid var(--af-line);
    display: flex;
    flex-direction: column;
    gap: 14px;
  }
  .split .r {
    display: flex;
    justify-content: space-between;
    font-size: calc(20px * var(--af-fs, 1));
  }
  .split .r span:first-child {
    color: var(--af-ink-2);
  }
  .cold {
    color: var(--af-cold);
  }
`,ce=class extends Se{constructor(){super(...arguments);this.grows=!0}watched(){let e=this.options;return[e.entity,e.sub?.entity,...(e.secondary??[]).map(i=>i.entity)]}formatted(e,i,r=1,l){let n=k(this.hass,e),s=N(this.hass,e,i),o=parseFloat(String(s)),c=l??(i?"":n?.attributes.unit_of_measurement);return Number.isFinite(o)?`${$(o,r)}${ut(c)}`:String(s??"\u2013")}render(){let e=this.options,i=e.decimals??1,r=this.formatted(e.entity,e.attribute,i,e.unit),l=e.name??R(this.hass,e.entity),n=(f,v)=>{let g=_(this.hass,f,v);return e.cold!=null&&g!=null&&g<Number(e.cold)},s=k(this.hass,e.entity),o=N(this.hass,e.entity,e.attribute),c=e.unit??(e.attribute?"\xB0":s?.attributes.unit_of_measurement);if(this.toggleAttribute("huge",e.style==="huge"),this.density(ze.value,e.style!=null)==="compact")return u`<div class="huge"><div class="big display num ${n(e.entity,e.attribute)?"cold":""}" style="--n:${Math.max(2,r.length)}">${r}</div></div>`;if(e.style==="huge")return u`<div class="huge">
        <div class="name">${e.icon?u`${C(e.icon,s,o,c)} `:y}${l}</div>
        <div class="big display num ${n(e.entity,e.attribute)?"cold":""}" style="--n:${Math.max(2,r.length)}">${r}</div>
      </div>`;let h=Math.max(2,[...r].reduce((f,v)=>f+(/[.,°\s]/.test(v)?.45:1),0)).toFixed(2);if(e.style!=="card")return u`<div class="plain">
        <div class="name">${e.icon?u`${C(e.icon,s,o,c)} `:y}${l}</div>
        <div class="big display num ${n(e.entity,e.attribute)?"cold":""}" style="--n:${h}">${r}</div>
      </div>`;let m=e.sub?.entity?`${this.formatted(e.sub.entity,e.sub.attribute,0,"")} ${e.sub.suffix??""}`:"",d=e.secondary??[];return u`<div class="card" style="width:100%">
      <div class="label">${e.label??""}</div>
      <div class="bigic">${C(e.icon??"thermo",s,o,c)}</div>
      <div class="big display num ${n(e.entity,e.attribute)?"cold":""}" style="--n:${h}">${r}</div>
      <div class="cond">${l}</div>
      ${m?u`<div class="sub num">${m}</div>`:y}
      ${d.length?u`<div class="split">
            ${d.map(f=>u`<div class="r num ${n(f.entity,f.attribute)?"cold":""}">
                <span>${f.name??R(this.hass,f.entity)}</span><span>${this.formatted(f.entity,f.attribute,f.decimals??1)}</span>
              </div>`)}
          </div>`:y}
    </div>`}};ce.styles=[W,ie,bt,F`
      .plain .name {
        font-size: calc(19px * var(--af-fs, 1));
        color: var(--af-ink-2);
      }
      .plain {
        width: 100%;
        container-type: inline-size;
      }
      .plain .big {
        font-size: min(calc(88px * var(--af-fs, 1)), calc(100cqi / (var(--n, 4) * 0.64) * var(--af-wide, 1)));
        white-space: nowrap;
        line-height: 1;
        margin-top: 12px;
      }
      /* Karte: die Zahl wird kleiner, bevor sie am Rand abgeschnitten wird (--n = Zeichen, Komma und Grad zählen halb) */
      .card {
        container-type: inline-size;
      }
      .card .big {
        font-size: min(128px, calc(100cqi / (var(--n, 4) * 0.64) * var(--af-wide, 1)));
        white-space: nowrap;
      }
      /* Riesig: ein Wert füllt das Feld – lesbar von weit weg */
      :host([huge]),
      :host([density="compact"]) {
        container-type: size;
      }
      .huge {
        width: 100%;
        height: 100%;
        display: flex;
        flex-direction: column;
        justify-content: center;
        align-items: center;
      }
      .huge .name {
        font-size: max(22px, 7cqh);
        color: var(--af-ink-2);
      }
      .huge .big {
        font-size: min(62cqh, calc(165cqw / var(--n, 4)));
        line-height: 1.05;
        white-space: nowrap;
      }
    `];var mt=a=>a==null?null:a>=65?{tone:"bad",text:"l\xFCften"}:a>=60?{tone:"warn",text:"etwas feucht"}:a<35?{tone:"dry",text:"zu trocken"}:{tone:"good",text:"gut"},de=class extends Se{rooms(){return this.options.rooms??[]}adviceLine(){let t=n=>this.rooms().filter(s=>mt(_(this.hass,s.humidity))?.tone===n).map(s=>s.name),e=[...t("bad"),...t("warn")],i=t("dry"),r=n=>n.length>1?`${n.slice(0,-1).join(", ")} ${p("und")} ${n.at(-1)}`:n[0],l=[e.length?p("L\xFCften: {rooms}",{rooms:r(e)}):"",i.length?p("Zu trocken: {rooms}",{rooms:r(i)}):""].filter(Boolean);return u`<div class="advice ${l.length?"":"ok"}">${H(l.length?"window":"check")}<span>${l.length?l.join(" \xB7 "):p("\xDCberall gutes Raumklima")}</span></div>`}bigView(t){let e=t.map(n=>n.dataset?.room).find(n=>n!==void 0),i=this.rooms().flatMap((n,s)=>{let o=n.climate??(n.temperature?.startsWith("climate.")?n.temperature:void 0);return o?[{n:s,title:n.name,entities:[o]}]:[]}),l=(e===void 0?void 0:i.filter(n=>n.n===Number(e)))??[{title:p("Heizung"),entities:i.flatMap(n=>n.entities)}];return l.length&&l[0].entities.length?{type:"controls",index:0,items:l}:void 0}watched(){return this.rooms().flatMap(t=>[t.temperature,t.humidity,t.climate,...t.windows??[]])}render(){let t=Number(this.options.cold??16),e=Number(this.options.warm??26),i=this.rooms().length,r=Number(this.options.columns??(i===4?2:Math.min(3,i||1))),l=this.clientHeight>0&&(this.clientHeight<260||this.clientWidth/this.clientHeight>2.6),n=this.density(ze.rooms)==="compact",s=this.options.columns||l||n?"rows":st(this.ctx,i,this.options.form),o=s!=="rows",c=!o&&!this.options.columns&&!this.ctx?.night&&ne[this.ctx?.theme??""]||"";o?this.setAttribute("form",s):this.removeAttribute("form"),this.toggleAttribute("up",qe(s)==="up"),this.toggleAttribute("line",qe(s)==="line"),this.setAttribute("comp",c);let h=this.clientWidth/(this.clientWidth>=560?i||1:r)-24,m=Math.max(20,Math.min(this.clientHeight*.08,h*.12,32)),d=o&&this.rooms().some(g=>(g.name??"").length*m*.54>h);if(this.toggleAttribute("rows",!o&&!this.options.columns&&!Ue.has(c)),n)return u`<div class="clist">
        ${this.rooms().map((g,S)=>{let q=_(this.hass,g.temperature,g.temperature?.startsWith("climate.")?"current_temperature":void 0),b=_(this.hass,g.humidity),w=q==null?"":q<t?"cold":q>e?"warm":"";return u`<div class="cr ${w}" data-room=${S}>
            <span class="n">${g.name}</span>${b!=null?u`<span class="hm num">${C("drop",void 0,b,"%")}${$(b,0)} %</span>`:y}<span class="t display num">${T(q,1,"\xB0")}</span>
          </div>`})}
      </div>`;let f=g=>_(this.hass,g.temperature,g.temperature?.startsWith("climate.")?"current_temperature":void 0)??-1/0,v=this.rooms().reduce((g,S)=>!g||f(S)>f(g)?S:g,void 0);return u`${this.options.advice?this.adviceLine():y}<div class="grid ${this.rooms().length>5?"two":""}" style="grid-template-columns:repeat(${r},1fr);--rows:${Math.ceil(this.rooms().length/r)||1};--count:${this.rooms().length||1};${d?"--nh:2.4em;":""}--half:${Math.ceil(this.rooms().length/2)||1}">
      ${this.rooms().map((g,S)=>{let q=g.temperature?.startsWith("climate."),b=_(this.hass,g.temperature,q?"current_temperature":void 0),w=_(this.hass,g.humidity),A=(g.windows??[]).some(Q=>k(this.hass,Q)?.state==="on"),L=k(this.hass,g.climate??(q?g.temperature:void 0)),J=A?p("Fenster offen"):"";!J&&L?.attributes.hvac_action==="heating"&&L.attributes.temperature!=null&&(J=p("heizt auf {temp}\xB0",{temp:$(L.attributes.temperature,0)}));let ve=this.options.advice?mt(w):null,Mt=!J&&w!=null?u`${C("drop",void 0,w,"%")}${$(w,0)} %`:void 0,Tt=b==null?"":b<t?"cold":b>e?"warm":"",K=b==null||e<=t?void 0:Math.max(0,Math.min(100,(b-t)/(e-t)*100));return u`<div class="${Tt} ${g===v?"top":""}" data-room=${S} style=${K==null?"":`--p:${K.toFixed(0)};--step:${8+Math.floor(K/4.35)*4};--tone:${Fe(K/100)}`}>
          ${K==null?y:u`<span class="scale" style="--af-b:${Math.round(K)%7}"><i class="beat"></i></span>`}
          <div class="n">${g.name}</div>
          <div class="v display num">${s==="flaps"?[...T(b,1,"\xB0")].map(Q=>u`<b class=${/\d/.test(Q)?"":"x"}>${Q}</b>`):T(b,1,"\xB0")}</div>
          <div class="s num">${Mt??(J||u`&nbsp;`)}${ve&&!A?u` <b class="adv ${ve.tone}">${p(ve.text)}</b>`:y}</div>
        </div>`})}
    </div>`}};de.styles=[W,F`
      /* Schrift nach freiem Platz: wenige Räume in einer hohen Kachel werden groß (--rows = Zeilen des Rasters) */
      :host {
        container-type: size;
        --rh: calc(100cqh / var(--rows, 2));
      }
      /* In einer Karte stehen die Werte mittig (sonst oben angeklebt, unten leer); frei stehend bündig mit den Nachbarn */
      .grid {
        display: grid;
        column-gap: 24px;
        row-gap: clamp(28px, calc(var(--rh) * 0.16), 64px);
        box-sizing: border-box;
        min-height: 100%;
        align-content: var(--af-fill-align, start);
        padding-top: var(--af-fill-pad, 40px);
      }
      .n {
        font-size: calc(clamp(22px, var(--rh) * 0.09, 32px) * var(--af-fs, 1));
        color: var(--af-ink-2);
      }
      .grid > div {
        container-type: inline-size;
        min-width: 0;
      }
      /* passt in die Spalte – breite Schriften (LED-Punkte, Monospace) setzen --af-wide kleiner */
      .v {
        font-size: min(clamp(72px, calc(var(--rh) * 0.34), 140px), calc(36cqi * var(--af-wide, 1)));
        line-height: 1;
        margin-top: 14px;
        white-space: nowrap;
      }
      .s {
        font-size: calc(clamp(22px, var(--rh) * 0.07, 28px) * var(--af-fs, 1));
        color: var(--af-ink-3);
        margin-top: 10px;
      }
      .cold .v,
      .cold .s {
        color: var(--af-cold);
      }
      .warm .v {
        color: var(--af-alert);
      }
      .adv {
        font-weight: 500;
      }
      .adv.good {
        color: var(--af-good-text);
      }
      .adv.warn {
        color: var(--af-warn, var(--af-alert));
      }
      .adv.bad {
        color: var(--af-alert);
      }
      .adv.dry {
        color: var(--af-cold);
      }
      .advice {
        display: flex;
        align-items: center;
        gap: 12px;
        font-size: calc(22px * var(--af-fs, 1));
        color: var(--af-alert);
      }
      .advice.ok {
        color: var(--af-good-text);
      }
      .advice .ic {
        font-size: 1.2em;
      }
      /* Bogenfenster, Farbkleckse, Pillen: getönte Flächen ohne eigenen Rahmen */
      :host(:is([comp="arch"], [comp="cut"], [comp="pill"], [comp="axis"])) .grid {
        gap: 20px;
        padding-top: 0;
        align-content: stretch;
        grid-auto-rows: 1fr;
        text-align: center;
      }
      :host(:is([comp="arch"], [comp="cut"], [comp="pill"], [comp="axis"])) .grid > div {
        min-height: 0;
        display: flex;
        flex-direction: column;
        justify-content: center;
        padding: 20px 14px;
      }
      :host(:is([comp="arch"], [comp="cut"], [comp="pill"])) .v {
        margin-top: 8px;
        font-size: min(clamp(52px, calc(var(--rh) * 0.3), 140px), calc(34cqi * var(--af-wide, 1)));
      }
      :host(:is([comp="cut"], [comp="pill"])) .grid {
        grid-auto-rows: minmax(min-content, min(calc(100cqh / var(--rows, 1) - 20px), 40cqw));
        align-content: center;
      }
      :host([comp="arch"]) .grid {
        gap: 12px 20px;
      }
      :host([comp="arch"]) .s {
        margin-top: 4px;
      }
      :host([comp="arch"]) .grid > div {
        border-radius: 999px 999px 10px 10px;
        padding: clamp(14px, calc(var(--rh) * 0.24 - 32px), 90px) 14px 10px;
        background: linear-gradient(color-mix(in srgb, var(--af-accent) 28%, transparent), color-mix(in srgb, var(--af-accent) 10%, transparent));
        box-shadow: inset 0 0 0 1px color-mix(in srgb, var(--af-accent) 34%, transparent);
      }
      :host(:is([comp="cut"], [comp="pill"])) .grid > div {
        --tint: var(--af-accent);
        border-radius: 40px;
        background: linear-gradient(170deg, color-mix(in srgb, var(--tint) 30%, transparent), color-mix(in srgb, var(--tint) 14%, transparent));
        box-shadow: inset 0 0 0 1px color-mix(in srgb, var(--tint) 26%, transparent);
      }
      :host(:is([comp="cut"], [comp="pill"])) .grid > div:nth-child(3n + 2) {
        --tint: var(--af-cold);
      }
      :host(:is([comp="cut"], [comp="pill"])) .grid > div:nth-child(3n) {
        --tint: var(--af-good);
      }
      :host([comp="axis"]) .grid > div + div {
        border-left: 1px solid var(--af-line);
      }
      /* Räume im Motiv der Fernansicht. --p = Lage zwischen „kalt“ (0) und „warm“ (100) */
      :host(:is([comp="enso"], [comp="dial"], [comp="frame"], [comp="well"], [comp="paper"], [comp="chart"], [comp="slab"])) .grid {
        --rh: calc(100cqh / var(--rows, 1));
        gap: 20px;
        padding-top: 0;
        align-content: stretch;
        grid-auto-rows: 1fr;
      }
      :host(:is([comp="enso"], [comp="dial"], [comp="frame"], [comp="well"], [comp="paper"], [comp="chart"])) .grid > div {
        display: grid;
        align-content: center;
        justify-items: center;
        text-align: center;
      }
      :host(:is([comp="enso"], [comp="dial"], [comp="frame"], [comp="well"], [comp="paper"], [comp="chart"])) .v {
        --d: min(92cqi, calc(var(--rh) * 0.62));
        order: -1;
        position: relative;
        display: grid;
        place-items: center;
        box-sizing: border-box;
        width: var(--d);
        height: var(--d);
        margin: 0 0 12px;
        font-size: calc(var(--d) * 0.3 * var(--af-wide, 1));
      }
      :host(:is([comp="enso"], [comp="dial"], [comp="frame"], [comp="well"], [comp="paper"], [comp="chart"], [comp="slab"])) .n {
        color: var(--af-ink);
        font-size: calc(clamp(20px, min(var(--rh) * 0.075, 11cqi), 30px) * var(--af-fs, 1));
        line-height: 1.2;
        overflow-wrap: break-word;
        hyphens: auto;
      }
      :host(:is([comp="enso"], [comp="dial"], [comp="frame"], [comp="well"], [comp="paper"], [comp="chart"])) .s {
        margin-top: 4px;
      }
      /* schmale Spalten: der Zusatz bleibt kleiner als der Raumname */
      :host(:is([comp="enso"], [comp="dial"], [comp="frame"], [comp="well"], [comp="paper"], [comp="chart"], [comp="slab"], [comp="axis"])) .s {
        font-size: calc(clamp(20px, min(var(--rh) * 0.065, 9.6cqi), 26px) * var(--af-fs, 1));
      }
      /* Japandi: jeder Raum ein Tuschekreis, jeder anders gedreht */
      :host([comp="enso"]) .v::before {
        content: "";
        position: absolute;
        inset: 0;
        background: var(--af-ink);
        opacity: 0.78;
        -webkit-mask: ${we(ye)} center / contain no-repeat;
        mask: ${we(ye)} center / contain no-repeat;
      }
      :host([comp="enso"]) .grid > div:nth-child(3n + 2) .v::before {
        transform: rotate(130deg);
      }
      :host([comp="enso"]) .grid > div:nth-child(3n) .v::before {
        transform: rotate(-105deg);
      }
      /* Cockpit: der farbige Bogen reicht bis zur gemessenen Temperatur */
      :host([comp="dial"]) .v::before,
      :host([comp="dial"]) .v::after {
        content: "";
        position: absolute;
        inset: 0;
      }
      :host([comp="dial"]) .v::before {
        background: repeating-conic-gradient(from 224.4deg, var(--af-ink-2) 0 1.2deg, transparent 1.2deg 13.5deg);
        -webkit-mask: radial-gradient(closest-side, transparent 90%, #000 90.6% 99%, transparent 99.6%);
        mask: radial-gradient(closest-side, transparent 90%, #000 90.6% 99%, transparent 99.6%);
        clip-path: polygon(0 0, 100% 0, 100% 100%, 86% 86%, 50% 50%, 14% 86%, 0 100%);
      }
      :host([comp="dial"]) .v::after {
        background: conic-gradient(from 225deg, var(--af-dial, var(--af-accent)) 0 calc(var(--p, 0) * 2.7deg), var(--af-line) 0 270deg, transparent 0);
        -webkit-mask: radial-gradient(closest-side, transparent 80%, #000 80.8% 86%, transparent 86.8%);
        mask: radial-gradient(closest-side, transparent 80%, #000 80.8% 86%, transparent 86.8%);
      }
      :host([comp="dial"]) .cold {
        --af-dial: var(--af-cold);
      }
      :host([comp="dial"]) .warm {
        --af-dial: var(--af-alert);
      }
      /* Galerie: drei gerahmte Werte, darunter das Schildchen */
      :host([comp="frame"]) .v {
        height: calc(var(--d) * 1.1);
        margin-bottom: 22px;
        border: 3px solid color-mix(in srgb, var(--af-ink) 72%, var(--af-bg));
        background: color-mix(in srgb, var(--af-ink) 5%, var(--af-bg));
        box-shadow: inset 0 0 0 calc(var(--d) * 0.09) color-mix(in srgb, #fff 9%, var(--af-bg)), inset 0 0 0 calc(var(--d) * 0.09 + 1px) var(--af-ink-3), 0 30px 26px -26px rgba(0, 0, 0, 0.55);
      }
      /* Soft UI: Werte in Mulden */
      :host([comp="well"]) .v {
        border-radius: 26%;
        box-shadow: inset 8px 8px 20px var(--af-well-dark, rgba(0, 0, 0, 0.4)), inset -8px -8px 20px var(--af-well-light, rgba(255, 255, 255, 0.07));
      }
      /* Papierschnitt: runde Ausschnitte, der Bogen darunter wird mit der Temperatur kräftiger */
      :host([comp="paper"]) .v {
        border-radius: 50%;
        background: color-mix(in oklab, var(--af-paper-3) calc(var(--p, 50) * 1%), var(--af-paper-2));
        box-shadow: inset 0 9px 14px rgba(0, 0, 0, calc(var(--af-paper-depth, 0.3) * 1.3)), inset 0 0 0 calc(var(--d) * 0.05) var(--af-paper-2), inset 0 10px 16px calc(var(--d) * 0.045) rgba(0, 0, 0, var(--af-paper-depth, 0.3));
        font-size: calc(var(--d) * 0.27 * var(--af-wide, 1));
      }
      /* Sternkarte: Teilkreis, der Stern steht auf der Temperatur */
      :host([comp="chart"]) .v::before,
      :host([comp="chart"]) .v::after {
        content: "";
        position: absolute;
        inset: 0;
        border-radius: 50%;
      }
      :host([comp="chart"]) .v::before {
        background: repeating-conic-gradient(from -0.5deg, var(--af-accent) 0 1deg, transparent 1deg 45deg), repeating-conic-gradient(from -0.4deg, var(--af-ink-3) 0 0.8deg, transparent 0.8deg 5deg);
        -webkit-mask: radial-gradient(closest-side, transparent 90%, #000 90.6% 99%, transparent);
        mask: radial-gradient(closest-side, transparent 90%, #000 90.6% 99%, transparent);
      }
      :host([comp="chart"]) .v::after {
        inset: 8%;
        border: 1px solid var(--af-ink-3);
        background: radial-gradient(circle, var(--af-accent) 0 3.5px, color-mix(in srgb, var(--af-accent) 34%, transparent) 4px 8px, transparent 9px) 50% -10px / 20px 20px no-repeat;
        background-origin: border-box;
        background-clip: border-box;
        transform: rotate(calc(var(--p, 0) * 2.7deg - 135deg));
      }
      /* Farbfeld: jeder Raum ein Feld in der Farbe seiner Temperatur, ohne Fuge bis an den Rand */
      :host([comp="field"]) {
        width: auto;
        height: auto;
        margin: var(--af-bleed, var(--af-loose-bleed, 0));
      }
      :host([comp="field"]) .label {
        padding: 28px 32px 0;
      }
      :host([comp="field"]) .grid {
        gap: 0;
        padding-top: 0;
        align-content: stretch;
        grid-auto-rows: 1fr;
      }
      :host([comp="field"]) .grid > div {
        display: grid;
        grid-template-rows: auto auto 1fr;
        align-items: end;
        box-sizing: border-box;
        min-height: 0;
        padding: 26px 24px 24px 32px;
        background: var(--tone, var(--af-field-1));
        transition: background-color var(--af-field-fade, 0s);
        color: var(--af-heat-ink);
      }
      :host([comp="field"]) .grid > div > :is(.n, .s) {
        color: inherit;
      }
      :host([comp="field"]) .n {
        font-size: calc(26px * var(--af-fs, 1));
      }
      :host([comp="field"]) .s {
        order: 1;
      }
      :host([comp="field"]) .v {
        order: 2;
        margin: 0;
        color: inherit;
        font-size: min(calc(var(--rh) * 0.42), 160px, calc(36cqi * var(--af-wide, 1)));
      }
      /* Analog: hohe Druckflächen, Name oben, Wert unten */
      :host([comp="slab"]) .grid > div {
        display: grid;
        grid-template-rows: auto auto 1fr;
        align-items: end;
        box-sizing: border-box;
        min-height: 0;
        padding: 24px 22px;
      }
      :host([comp="slab"]) .s {
        order: 1;
        margin-top: 4px;
      }
      :host([comp="slab"]) .v {
        order: 2;
        margin: 0;
        font-size: min(calc(var(--rh) * 0.36), 130px, calc(37cqi * var(--af-wide, 1)));
      }
      /* App-Stile: jeder Raum eine breite Kachel, der Wert groß rechts */
      :host(:is([comp="half"], [comp="dock"], [comp="bento"], [comp="tile"])) .grid > div {
        box-sizing: border-box;
        min-height: 0;
        overflow: hidden;
        border-radius: calc(var(--af-card-radius, 28px) * 0.75);
        background: color-mix(in srgb, var(--af-ink) 7%, transparent);
      }
      /* Der wärmste Raum trägt die Farbe: Analog als Druckfläche, Wohn-App als Kachel in Akzentfarbe */
      :host(:is([comp="slab"], [comp="bento"])) .grid > .top {
        --af-ink: var(--af-on-accent, #fff);
        --af-ink-2: color-mix(in srgb, var(--af-on-accent, #fff) 92%, transparent);
        --af-ink-3: color-mix(in srgb, var(--af-on-accent, #fff) 92%, transparent);
        --af-lead: var(--af-on-accent, #fff);
        --af-alert: var(--af-on-accent, #fff);
        --af-cold: var(--af-on-accent, #fff);
        --af-good-text: var(--af-on-accent, #fff);
        --af-warn: var(--af-on-accent, #fff);
        color: var(--af-on-accent, #fff);
        background: var(--af-tile-hero, var(--af-accent));
      }
      :host([comp="slab"]) .grid > .top {
        box-shadow: inset 0 0 0 8px var(--af-accent), inset 0 0 0 9px rgba(255, 255, 255, 0.45);
      }
      :host([comp="slab"]) .grid {
        gap: 14px;
      }
      /* Säulen nur so hoch, wie ihre Breite es trägt – sonst viel leere Fläche über und unter der Zahl */
      :host(:is([comp="slab"], [comp="arch"])) .grid {
        align-content: center;
        grid-auto-rows: minmax(min-content, min(calc(100cqh / var(--rows, 1) - 20px), 56cqw));
      }
      :host([comp="slab"]) .grid > div {
        border-radius: 0;
      }
      :host([comp="slab"]) .grid > div:not(.top) {
        background: none;
        border-top: 1px solid var(--af-ink);
      }
      /* Hemma Schlicht: die Fläche geht mit der Temperatur von kühl nach warm */
      :host([comp="half"]) .grid > div {
        background: color-mix(in srgb, #dba45c calc(8% + var(--p, 50) * 0.34%), var(--af-card, transparent));
      }
      :host([comp="half"]) .grid > .cold {
        background: color-mix(in srgb, var(--af-cold) 20%, var(--af-card, transparent));
      }
      /* Hemma Glas: ein Licht von oben, stärker, je wärmer der Raum */
      :host([comp="dock"]) .grid > div {
        background: radial-gradient(60% 160% at 100% 0, color-mix(in srgb, var(--af-accent) calc(10% + var(--p, 50) * 0.4%), transparent), transparent), color-mix(in srgb, var(--af-ink) 6%, transparent);
      }
      .scale {
        display: none;
      }
      /* Zeilen (Standard, solange keine Spaltenzahl eingestellt ist): Name links, Wert groß rechts, darunter eine Linie von
         „kalt“ bis „warm“ mit der Temperatur als Marke. Breite, flache Kacheln behalten die Spalten. */
      @container (aspect-ratio <= 2.2) {
        :host([rows]) .grid {
          --lines: var(--count, 3);
          --rh: calc(100cqh / var(--lines));
          grid-template-columns: 1fr !important;
          grid-auto-rows: 1fr;
          gap: 0;
          padding: 0 var(--af-side-pad, min(44px, 5cqw)) 0 0;
          align-content: stretch;
        }
        :host([rows]) .grid.two {
          --lines: calc((var(--count, 3) + 1) / 2);
          grid-template-columns: 1fr 1fr !important;
          column-gap: 44px;
        }
        :host([rows]) .grid > div {
          position: relative;
          display: grid;
          grid-template: "n v" auto "s v" auto / 1fr auto;
          align-content: center;
          column-gap: 24px;
        }
        :host([rows]) .n {
          grid-area: n;
          align-self: end;
          color: var(--af-ink);
          font-size: calc(clamp(22px, var(--rh) * 0.17, 36px) * var(--af-fs, 1));
        }
        :host([rows]) .s {
          grid-area: s;
          margin-top: 6px;
        }
        :host([rows]) .v {
          grid-area: v;
          align-self: center;
          margin: 0;
          font-size: min(calc(var(--rh) * 0.6), 150px, calc(27cqi * var(--af-wide, 1)));
        }
        :host([rows]) .n {
          min-width: 0;
          overflow-wrap: break-word;
          hyphens: auto;
        }
        :host([rows]) .scale {
          display: block;
          position: absolute;
          inset: auto 0 max(5px, calc(var(--rh) * 0.07));
          height: 1px;
          background: var(--af-line);
        }
        .scale {
          --mark: var(--af-accent);
        }
        .cold .scale {
          --mark: var(--af-cold);
        }
        .warm .scale {
          --mark: var(--af-alert);
        }
        .scale::before {
          content: "";
          position: absolute;
          inset: -0.5px auto auto 0;
          width: calc(var(--p, 50) * 1%);
          height: 2px;
          background: linear-gradient(90deg, transparent, var(--mark));
          opacity: 0.8;
        }
        .scale i {
          position: absolute;
          left: calc(var(--p, 50) * 1%);
          top: -3px;
          width: 7px;
          height: 7px;
          margin-left: -4px;
          border-radius: var(--af-mark-radius, 50%);
          background: var(--mark);
          box-shadow: 0 0 0 5px color-mix(in srgb, var(--mark) 16%, transparent);
        }
        /* Swiss: ein Strich statt eines Punkts */
        :host([comp="poster"]) .scale i {
          top: -7px;
          width: 3px;
          height: 15px;
          margin-left: -1px;
          border-radius: 0;
          box-shadow: none;
        }
        /* App-Stile: Kacheln mit Abstand statt Linien */
        :host(:is([comp="half"], [comp="dock"], [comp="bento"], [comp="tile"])) .grid {
          gap: 14px;
          padding: 0;
        }
        :host(:is([comp="half"], [comp="dock"], [comp="bento"], [comp="tile"])) .grid > div {
          padding: 0 28px;
        }
        :host(:is([comp="half"], [comp="dock"], [comp="bento"], [comp="tile"])) .s {
          color: var(--af-ink-2);
        }
        :host(:is([comp="half"], [comp="dock"], [comp="bento"], [comp="tile"])) .v {
          font-size: min(calc(var(--rh) * 0.52), 130px, calc(25cqi * var(--af-wide, 1)));
        }
        /* Linien in Schriftfarbe statt der Skala */
        :host(:is([comp="half"], [comp="dock"], [comp="bento"], [comp="tile"], [comp="band"], [comp="print"], [comp="mast"], [comp="sign"], [comp="flap"])) .scale {
          display: none;
        }
        :host([comp="band"]) .grid > div + div {
          border-top: 2px solid var(--af-ink);
        }
        :host(:is([comp="print"], [comp="mast"])) .grid > div + div {
          border-top: 1px solid var(--af-ink);
        }
        :host(:is([comp="sign"], [comp="flap"])) .grid > div + div {
          border-top: 1px solid var(--af-line);
        }
        :host(:is([comp="band"], [comp="tile"], [comp="bento"], [comp="dock"], [comp="half"], [comp="app"], [comp="sign"], [comp="poster"])) .n {
          font-weight: 700;
        }
        :host([comp="band"]) .n {
          font-size: calc(clamp(24px, var(--rh) * 0.24, 44px) * var(--af-fs, 1));
        }
        /* zwei Spalten: die obere Reihe hat keine Linie über sich, die Werte lassen Platz für lange Namen */
        :host([rows]) .grid.two > div:nth-child(2) {
          border-top: 0;
        }
        /* Editorial: der erste Raum ist der Aufmacher, die anderen stehen als Meldungen darunter */
        :host([comp="print"]) .grid:not(.two) {
          grid-template-rows: 1.9fr;
        }
        :host(:is([comp="print"], [comp="mast"])) .n {
          font-family: var(--af-display);
        }
        :host([comp="print"]) .v {
          font-size: min(calc(var(--rh) * 0.44), 90px, calc(20cqi * var(--af-wide, 1)));
        }
        :host([comp="print"]) .grid:not(.two) > div:first-child .v {
          font-size: min(calc(var(--rh) * 0.95), 200px, calc(34cqi * var(--af-wide, 1)));
        }
        /* Fallblatt und Leitsystem: der Wert steht auf seinem Blatt oder Schild */
        :host(:is([comp="flap"], [comp="sign"])) .v {
          padding: 0.06em 0.18em;
          font-size: min(calc(var(--rh) * 0.52), 130px, calc(26cqi * var(--af-wide, 1)));
        }
        :host([comp="flap"]) .v {
          border-radius: 0.08em;
          color: var(--af-flap-ink);
          background: linear-gradient(transparent calc(50% - 1px), rgba(0, 0, 0, 0.75) 0 calc(50% + 2px), transparent 0), var(--af-flap-bg);
        }
        /* Mittelachse: untereinander wie auf einer Speisekarte */
        :host([comp="axis"]) .grid {
          --rh: calc(100cqh / var(--count, 3));
          grid-template-columns: 1fr !important;
          gap: 0;
        }
        :host([comp="axis"]) .grid.two {
          --rh: calc(200cqh / (var(--count, 3) + 1));
          grid-template-columns: 1fr 1fr !important;
        }
        :host([comp="axis"]) .grid > div {
          padding: 0;
        }
        :host([comp="axis"]) .grid > div + div {
          border-left: 0;
          border-top: 1px solid var(--af-line);
        }
        :host([comp="axis"]) .v {
          margin-top: 10px;
          font-size: min(calc(var(--rh) * 0.42), 120px, calc(26cqi * var(--af-wide, 1)));
        }
        :host([comp="axis"]) .s {
          margin-top: 2px;
        }
        :host([rows]) .grid.two .v {
          font-size: min(calc(var(--rh) * 0.5), 100px, calc(17cqi * var(--af-wide, 1)));
        }
        :host([rows]) .grid.two > div {
          column-gap: 12px;
        }
        :host([rows]) .grid.two .n {
          font-size: calc(clamp(18px, min(var(--rh) * 0.12, 5.4cqi), 26px) * var(--af-fs, 1));
        }
        :host([comp="sign"]) .v {
          border-radius: 10px;
          background: var(--af-f-sign, #ffc400);
          --af-photo-shadow: none;
          color: #141414;
          --af-lead: #141414;
        }
      }
      /* Glas: je Raum eine Scheibe über die ganze Höhe – steht die Kachel schon in einer Karte, ohne eigene Scheiben */
      :host([comp="pane"]) .v {
        font-size: min(clamp(72px, calc(var(--rh) * 0.34), 140px), calc(34cqi * var(--af-wide, 1)));
      }
      :host([comp="pane"]) .grid {
        gap: 20px;
        padding-top: 0;
        align-content: center;
        grid-auto-rows: minmax(min-content, min(calc(100cqh / var(--rows, 1) - 20px), 48cqw));
        text-align: center;
      }
      :host([comp="pane"]) .grid > div {
        display: grid;
        align-content: center;
        padding: 24px 16px;
        border-radius: var(--af-card-radius, 34px);
        background: var(--af-pane, var(--af-card));
        border: var(--af-pane-border, var(--af-card-border, 0));
        box-shadow: var(--af-pane-shadow, var(--af-card-shadow, none));
        backdrop-filter: var(--af-pane-filter, var(--af-card-filter, none));
        -webkit-backdrop-filter: var(--af-pane-filter, var(--af-card-filter, none));
      }
      /* Bauhaus: jeder Raum eine Grundform in Grundfarbe */
      :host([comp="block"]) .grid {
        gap: 0;
        padding: 0;
        align-content: stretch;
      }
      :host([comp="block"]) .grid > div {
        display: grid;
        align-content: center;
        gap: 12px;
        padding: 28px;
      }
      :host([comp="block"]) .grid > div:not(:first-child) {
        border-left: 1px solid var(--af-line);
      }
      :host([comp="block"]) .grid > div::before {
        content: "";
        width: min(62cqi, calc(100cqh / var(--rows, 1) * 0.34));
        aspect-ratio: 1;
        margin-bottom: 28px;
        background: #f2b21b;
        clip-path: polygon(50% 6%, 100% 94%, 0 94%);
      }
      :host([comp="block"]) .n {
        align-self: end;
        color: var(--af-ink);
      }
      :host([comp="block"]) .grid > div:is(:nth-child(6n + 1), :nth-child(6n + 6))::before {
        background: #d8402b;
        clip-path: circle(50%);
      }
      :host([comp="block"]) .grid > div:is(:nth-child(6n + 2), :nth-child(6n + 4))::before {
        background: #2f63b8;
        clip-path: inset(6%);
      }
      :host([comp="block"]) .v {
        --af-photo-shadow: none;
        font-size: min(clamp(64px, calc(var(--rh) * 0.34), 140px), calc(32cqi * var(--af-wide, 1)));
      }
      /* kompakt: eine Zeile je Raum – Name links, Temperatur rechts */
      .clist {
        margin-top: calc(10px * var(--af-dense, 1));
      }
      .cr {
        display: flex;
        align-items: baseline;
        gap: 12px;
        padding: calc(8px * var(--af-dense, 1)) 0;
        border-top: 1px solid var(--af-line);
        font-size: calc(19px * var(--af-fs, 1));
      }
      .cr:first-child {
        border-top: 0;
      }
      .cr .n {
        flex: 1;
        min-width: 0;
        white-space: nowrap;
        overflow: hidden;
        text-overflow: ellipsis;
      }
      .cr .hm {
        font-size: calc(18px * var(--af-fs, 1));
        color: var(--af-ink-3);
      }
      .cr .t {
        font-size: calc(24px * var(--af-fs, 1));
      }
      .cold .t {
        color: var(--af-cold);
      }
      .warm .t {
        color: var(--af-alert);
      }
    `,lt];var Pt=new Set(["window","door","garage_door","opening"]),It=(a,t)=>{let e=a.states[t]?.attributes;return Array.isArray(e?.entity_id)||!!e?.is_hue_group},pe=class extends se{constructor(){super(...arguments);this.grows=!0}shouldUpdate(){return!0}items(){let e=this.hass;if(!e)return[];let i=this.options,r=[],l=this.now.getTime(),n=(this.ctx?.told??[]).filter(o=>k(e,o)?.state==="on");if(i.windows==="auto")for(let o of Object.values(e.states))o.entity_id.startsWith("binary_sensor.")&&o.state==="on"&&Pt.has(o.attributes.device_class)&&!n.includes(o.entity_id)&&r.push({icon:o.attributes.device_class==="window"?"window":"door",pic:C(o.attributes.device_class==="window"?"window":"door",o),title:p("{name} offen",{name:o.attributes.friendly_name??o.entity_id}),sub:$e(e,o.entity_id)??""});else if(Array.isArray(i.windows))for(let o of i.windows)k(e,o.entity)?.state==="on"&&r.push({icon:"window",pic:C("window",k(e,o.entity)),title:p("{name} offen",{name:o.name??R(e,o.entity)}),sub:o.room??$e(e,o.entity)??""});for(let o of i.appliances??[]){let c=k(e,o.entity);c&&c.state===(o.on??"on")&&r.push({icon:o.icon??"washer",title:p("{name} l\xE4uft",{name:o.name??R(e,o.entity)}),sub:p("seit {time}",{time:ke(l-new Date(c.last_changed).getTime())})})}if(i.lights==="auto"){let o=Object.values(e.states).filter(c=>c.entity_id.startsWith("light.")&&c.state==="on"&&!It(e,c.entity_id));if(o.length){let c=o.map(h=>h.attributes.friendly_name??h.entity_id);r.push({icon:"bulb",title:o.length===1?p("1 Licht an"):p("{n} Lichter an",{n:o.length}),sub:c.slice(0,3).join(", ")+(c.length>3?" \u2026":"")})}}let s=Y(e,i.waste,Number(i.waste_days??2));if(s&&i.waste&&this.ctx?.at==null){let o=String(N(e,i.waste,"message")??p("M\xFCll"));r.push({icon:"bin",pic:re(o,void 0,ae(M(s))),title:o,sub:p("Abholung {when}",{when:U(s)})})}for(let o of i.extra??[])k(e,o.entity)?.state===(o.state??"on")&&r.push({icon:o.icon??"info",title:o.text??R(e,o.entity),sub:""});return r.length||r.push({icon:"check",pic:tt(),title:i.calm_title??p("Alles ruhig"),sub:i.calm_text??(n.length?p("Sonst nichts offen"):p("Nichts offen, nichts l\xE4uft"))}),r.slice(0,Number(i.max??5))}render(){return u`${this.options.label===!1?y:u`<div class="label">${this.options.label??p("Gerade")}</div>`}
      ${this.items().map(e=>u`<div class="item">${e.pic??H(e.icon)}<div><div class="a">${e.title}</div>${e.sub?u`<div class="b">${e.sub}</div>`:y}</div></div>`)}`}};pe.styles=[W,F`
      :host {
        container-type: inline-size;
      }
      .item {
        display: flex;
        gap: 16px;
        align-items: flex-start;
        padding: calc(18px * var(--af-dense, 1)) 0;
        border-top: 1px solid var(--af-line);
      }
      .item .binic {
        width: calc(30px * var(--af-fs, 1));
        height: calc(30px * var(--af-fs, 1));
        flex: none;
        margin-top: -2px;
      }
      .item .ic {
        font-size: calc(26px * var(--af-fs, 1));
        color: var(--af-accent);
        margin-top: 1px;
      }
      .a {
        font-size: calc(clamp(21px, 8cqi, 28px) * var(--af-fs, 1));
        line-height: 1.25;
      }
      .b {
        font-size: calc(clamp(16px, 6cqi, 20px) * var(--af-fs, 1));
        color: var(--af-ink-3);
        margin-top: 5px;
        line-height: 1.4;
      }
      .label {
        margin-bottom: 14px;
        padding-top: 6px;
      }
    `];var fe=class extends se{watched(){return[this.options.entity]}fitToBox(){super.fitToBox();let t=this.renderRoot.querySelector(".card");if(t)for(let e=1;e>.34&&(t.style.setProperty("--k",e.toFixed(2)),!(t.scrollHeight<=t.clientHeight+2&&t.scrollWidth<=t.clientWidth+2));e-=.06);}due(t){let e=`${t}|${Math.floor(Date.now()/6e4)}`;return!this.hass||this.loadingKey===e?!1:(this.loadingKey=e,!0)}titlesOn(t,e){let i=this.options,r=`${i.entity}|${t.getTime()}`;if(this.due(r)){let n=t.toLocaleDateString("sv");le(this.hass,[i.entity],Math.max(1,M(t)+1)).then(s=>{let o=c=>O(c)?c.start.slice(0,10):z(c.start)?.toLocaleDateString("sv");this.sameDay={key:r,titles:[...new Set(s.filter(c=>o(c)===n).map(c=>c.summary).filter(Boolean))]},this.requestUpdate()})}let l=this.sameDay?.key===r&&this.sameDay.titles.length?this.sameDay.titles:[e];return l.includes(e)||!e?l:[e,...l]}nextPickup(){let t=`${this.options.entity}|${new Date().toLocaleDateString("sv")}`;if(this.due(t)){let e=new Date().toLocaleDateString("sv");le(this.hass,[this.options.entity],31).then(i=>{let r=s=>O(s)?s.start.slice(0,10):z(s.start)?.toLocaleDateString("sv"),l=i.find(s=>(r(s)??"")>e),n=l&&r(l);this.upcoming=l&&n?{key:t,start:O(l)?new Date(`${n}T00:00:00`):z(l.start),titles:[...new Set(i.filter(s=>r(s)===n).map(s=>s.summary).filter(Boolean))]}:{key:t,start:new Date(NaN),titles:[]},this.requestUpdate()})}return this.upcoming?.key===t?this.upcoming.titles.length?this.upcoming:null:void 0}render(){let t=this.options,e=k(this.hass,t.entity),i=z(e?.attributes.start_time);if(!e||!i)return y;let r=t.waste??/waste|abfall|muell|müll|trash/i.test(t.entity??""),l;if(r&&M(i)<=0){let h=this.nextPickup();if(!h)return y;i=h.start,l=h.titles}if(t.days!=null&&(M(i)<0||M(i)>Number(t.days)))return y;l??=this.titlesOn(i,String(e.attributes.message??""));let n=l.length>1?`${l.slice(0,-1).join(", ")} ${p("und")} ${l.at(-1)}`:l[0]??"",s=`${U(i)}${e.attributes.all_day?"":`, ${p("{time} Uhr",{time:D(i)})}`}`,o=r&&!t.icon?l.map(h=>re(h,void 0,ae(M(i)))):!t.icon&&!r?Me(i,!e.attributes.all_day&&i.getTime()>Date.now()&&i.getTime()-Date.now()<V):H(t.icon??"bin");if(t.variant==="line")return u`<div class="line">${o}<span>${n} ${s}</span></div>`;let c=M(i)===1?p("heute Abend"):p("{day} Abend",{day:U(Qe(i,-1))});return u`<div class="card" style="width:100%">
      <div class="label">${t.label??(r?p("M\xFCll"):p("Termin"))}</div>
      <div class="bigic" style="--pics:${r?l.length:1}">${o}</div>
      <div class="big title display" lang=${Ce()}>${n}</div>
      <div class="cond">${r?p("Abholung"):""} ${s}</div>
      <div class="sub">${i.toLocaleDateString(xe(),{weekday:"long",day:"numeric",month:"long"})}</div>
      ${r?u`<div class="split"><div class="r"><span>${p("Rausstellen")}</span><span>${c}</span></div></div>`:y}
    </div>`}};fe.styles=[W,ie,bt,F`
    :host { container-type: size; }
    /* breite Karte: das Bild rückt groß nach rechts, statt klein über dem Titel zu stehen und daneben alles leer zu lassen */
    @container (min-width: 760px) and (min-height: 340px) {
      .card { position: relative; }
      .card .bigic { position: absolute; right: 8%; top: 44%; transform: translateY(-50%); font-size: min(44cqh, 24cqw); }
      .card .bigic .binic { width: min(50cqh, calc(38cqw / var(--pics, 1))) !important; height: min(50cqh, calc(38cqw / var(--pics, 1))) !important; }
      .card :is(.title, .cond, .sub, .label) { max-width: 54%; }
      .card .title { font-size: calc(104px * var(--k, 1)) !important; margin-top: auto !important; }
      .card .split { margin-top: auto; }
    }
    /* --k: fitToBox verkleinert Bild, Titel und Abstände zusammen, bis alles in die Karte passt */
    .card .bigic { margin-top: calc(26px * var(--k, 1)); }
    .card .bigic .binic { width: calc(92px * var(--k, 1)); height: calc(92px * var(--k, 1)); }
    .card .title { font-size: calc(72px * var(--k, 1)); margin-top: calc(28px * var(--k, 1)); hyphens: auto; }
    .card .cond { font-size: max(20px, calc(28px * var(--k, 1))); }
    .line { font-size: calc(21px * var(--af-fs, 1)); color: var(--af-ink-2); display:flex; gap:10px; align-items:center } .line .ic { color: var(--af-accent); font-size: 22px }`];var vt=a=>Object.keys(a?.states??{}).filter(t=>t.startsWith("sensor.")&&/waste|abfall|muell|müll|tonne/i.test(t)&&/_(tage|days)$/.test(t)).map(t=>({entity:t,name:t.replace(/^sensor\.(waste_collection_schedule_)?/,"").replace(/_(tage|days)$/,"").split("_").map(e=>e.charAt(0).toUpperCase()+e.slice(1)).join(" ")})),_e=(a,t)=>{let e=t.bins?.length?t.bins:vt(a),i=new Map;for(let r of e){let l=Xe(a,r.entity);if(l==null||l<0||l>Number(t.days??7))continue;let n=r.name||R(a,r.entity);i.set(l,[...i.get(l)??[],{name:n,color:r.color}])}return[...i.entries()].sort((r,l)=>r[0]-l[0]).map(([r,l])=>({days:r,bins:l}))},Et=a=>{if(a<=2)return[p("heute"),p("morgen"),p("\xFCbermorgen")][a];if(a>=7)return p("in {n} Tagen",{n:a});let t=new Date;return t.setDate(t.getDate()+a),p("am {day}",{day:t.toLocaleDateString(xe(),{weekday:"long"})})},xt=a=>(a??[]).flatMap(t=>[t.entity??"",...xt(t.conditions)]).filter(Boolean),gt=520,Wt=["on","run","running","printing","prepare","pause","paused","delayedstart","cleaning"],Ut=(a,t)=>{let e=k(a,t);if(!e||["unknown","unavailable",""].includes(e.state))return null;if(e.attributes.device_class==="timestamp"||/^\d{4}-\d{2}-\d{2}T/.test(e.state)){let l=z(e.state),n=l?l.getTime()-Date.now():0;return n>0?n:null}let i=parseFloat(e.state);if(!Number.isFinite(i)||i<=0)return null;let r=String(e.attributes.unit_of_measurement??"min");return i*(r==="h"?36e5:r==="s"?1e3:6e4)},he=class extends se{constructor(){super(...arguments);this.turn=0;this.shown=!1;this.events=[];this.eventsKey="";this.lastParts=new Map;this.leaving=new Map;this.rects=new Map}connectedCallback(){super.connectedCallback(),this.turnTimer=window.setInterval(()=>{(this.options.items??[]).some(e=>e.type==="waste")&&(this.turn++,this.requestUpdate())},6e3)}disconnectedCallback(){super.disconnectedCallback(),clearInterval(this.turnTimer)}updated(e){super.updated(e);for(let i of this.renderRoot.querySelectorAll(".part")){let r=i.dataset.key?this.rects.get(i.dataset.key):void 0;if(r&&this.shown&&!i.classList.contains("out")){let n=i.getBoundingClientRect(),s=r.left-n.left,o=r.top-n.top;(Math.abs(s)>1||Math.abs(o)>1)&&i.animate([{transform:`translate(${s}px, ${o}px)`},{transform:"none"}],{duration:700,easing:"cubic-bezier(0.22, 0.8, 0.24, 1)"})}let l=(i.textContent??"").replace(/\s+/g," ").trim();this.shown&&i.dataset.text!==l&&!i.querySelector(".rot")&&!i.classList.contains("out")&&(i.classList.remove("in"),i.offsetWidth,i.classList.add("in")),i.dataset.text=l}this.shown=!0}watched(){return(this.options.items??[]).flatMap(e=>[e.entity,e.remaining,e.progress,e.detail,...e.entities??[],...(e.list??[]).map(i=>i.entity),...xt(e.show_if),...e.type==="waste"?(e.bins?.length?e.bins:vt(this.hass)).map(i=>i.entity):[]])}agenda(e){let i=e.entities?.length?e.entities:Object.keys(this.hass?.states??{}).filter(f=>f.startsWith("calendar.")).slice(0,3),r=i.join(",");this.hass&&i.length&&le(this.hass,i,2).then(f=>{(f!==this.events||r!==this.eventsKey)&&(this.events=f,this.eventsKey=r,this.requestUpdate())});let l=Date.now(),n=l+Number(e.hours??24)*36e5,s=this.events.filter(f=>{let v=z(f.start)?.getTime()??0;return(z(f.end)?.getTime()??0)>l&&v<n&&!(O(f)&&M(new Date(v))<0)}),o=s.find(f=>!O(f))??s[0];if(!o)return null;let c=z(o.start),h=z(o.end),m=U(c).replace(/^./,f=>f.toUpperCase()),d=O(o)?`${m}: ${o.summary}`:c.getTime()<=l?p("Jetzt: {what} bis {time}",{what:o.summary,time:D(h)}):`${m} ${D(c)} ${o.summary}`;return u`${e.icon?H(e.icon):Me(c,c.getTime()>l&&c.getTime()-l<V&&!O(o))}<span>${d}</span>`}willUpdate(e){super.willUpdate?.(e),this.rects.clear();for(let i of this.renderRoot?.querySelectorAll?.(".part")??[])i.dataset.key&&this.rects.set(i.dataset.key,i.getBoundingClientRect())}render(){let i=(this.options.items??[]).map(n=>n.show_if?.length&&!n.show_if.every(s=>Ze(this.hass,s))?null:n).map(n=>{if(!n)return null;let s=k(this.hass,n.entity);switch(n.type){case"weather":return s?u`${this.ctx?.still?te(I(s.state)):ft(s.state,pt(s.attributes))}<span class="num">${T(s.attributes.temperature,0,"\xB0")}</span><span>${E(s.state)}</span>`:null;case"calendar":{let o=Y(this.hass,n.entity,Number(n.days??2));return o?u`<span>${s?.attributes.message??""} ${U(o)}</span>`:null}case"entity":{if(!s)return null;let o=parseFloat(s.state),c=Number.isFinite(o)?`${$(o,1)}${ut(s.attributes.unit_of_measurement)}`:s.state;return u`${n.icon?C(n.icon,s):y}<span>${n.name?`${n.name} `:""}${c}</span>`}case"text":return n.text?u`<span>${n.text}</span>`:null;case"agenda":return this.agenda(n);case"status":{if(!s||s.state!==String(n.state??"on"))return null;let o=(n.list??[]).filter(h=>k(this.hass,h.entity)?.state==="on");if(n.list?.length&&!o.length)return null;let c=o.map(h=>h.name??R(this.hass,h.entity)).join(", ");return u`${C(n.icon??"info",o.length?k(this.hass,o[0].entity):s)}<span>${n.text??n.name??R(this.hass,n.entity)}${c?` \xB7 ${c}`:""}</span>`}case"device":{let o=n.state?n.state.split(",").map(f=>f.trim()):Wt;if(!s||!o.includes(s.state))return null;let c=_(this.hass,n.progress),h=Ut(this.hass,n.remaining),m=N(this.hass,n.detail),d=[n.name??R(this.hass,n.entity),m&&!["unknown","unavailable"].includes(String(m))?String(m):"",c!=null?`${$(c,0)} %`:"",h!=null?n.show_end?p("fertig {time}",{time:D(new Date(Date.now()+h))}):p("noch {time}",{time:ke(h)}):"",s.state.startsWith("pause")?p("pausiert"):""].filter(Boolean);return u`${H(n.icon??"washer")}<span>${d.join(" \xB7 ")}</span>`}case"media":{let c=(n.entities?.length?n.entities:n.entity?[n.entity]:[]).map(f=>k(this.hass,f)).find(f=>f?.state==="playing");if(!c)return null;let h=c.attributes,m=[h.media_title,h.media_series_title??h.media_artist].filter(Boolean).join(" \u2013 ");if(!m)return null;let d=`${m}${h.app_name?` (${h.app_name})`:""}`;return u`${n.icon?H(n.icon):at(!0)}<span>${n.name??String(h.friendly_name??"").replace(/\s+/g," ")}: ${d}</span>`}case"waste":{let o=_e(this.hass,n);if(!o.length)return null;let c=o[this.turn%o.length],h=c.bins.map(d=>d.name),m=h.length>1?`${h.slice(0,-1).join(", ")} ${p("und")} ${h.at(-1)}`:h[0];return Ke(`${c.days}|${m}`,u`<span class="rot">${n.icon?H(n.icon):y}${c.bins.map(d=>re(d.name,d.color,ae(c.days)))}<span>${m} ${Et(c.days)}</span></span>`)}default:return null}}),r=Date.now();i.forEach((n,s)=>{let o=String(s);n?(this.lastParts.set(o,n),this.leaving.delete(o)):this.lastParts.has(o)&&this.shown&&!this.leaving.has(o)&&(this.leaving.set(o,{tpl:this.lastParts.get(o),until:r+gt}),this.lastParts.delete(o),window.setTimeout(()=>this.requestUpdate(),gt+20))});for(let[n,s]of this.leaving)s.until<=r&&this.leaving.delete(n);let l=i.map((n,s)=>{let o=String(s),c=this.leaving.get(o);return n?{key:o,tpl:n,out:!1}:c?{key:o,tpl:c.tpl,out:!0}:null}).filter(n=>!!n);return u`<div class="line">
      ${it(l,n=>n.key,(n,s)=>u`<span class="part ${n.out?"out":""}" data-key=${n.key}>${s?u`<span class="dot"></span>`:y}${n.tpl}</span>`)}
    </div>`}};he.styles=[ht,W,ie,F`
      .line {
        display: flex;
        align-items: center;
        flex-wrap: wrap;
        gap: 12px;
        font-size: calc(21px * var(--af-fs, 1));
        color: var(--af-ink-2);
        text-shadow: var(--af-photo-shadow, none);
      }
      .ic {
        filter: var(--af-photo-filter, none);
        font-size: calc(24px * var(--af-fs, 1));
        color: var(--af-accent);
      }
      .part {
        display: inline-flex;
        align-items: center;
        gap: 12px;
        white-space: nowrap;
      }
      .part .dot {
        margin-right: 0;
      }
      /* Verschwindendes Teil blendet aus, danach rücken die anderen weich nach */
      .part.out {
        animation: part-out 0.5s var(--af-ease) both;
      }
      @keyframes part-out {
        to {
          opacity: 0;
          filter: blur(2px);
        }
      }
      /* Neues oder geändertes Teil weich einblenden (z. B. „noch 2:09 h“ → „noch 2:08 h“) */
      .part.in {
        animation: part-in 0.9s var(--af-ease) both;
      }
      @keyframes part-in {
        from {
          opacity: 0;
          transform: translateY(5px);
          filter: blur(2px);
        }
      }
      @media (prefers-reduced-motion: reduce) {
        .part.in {
          animation: none;
        }
      }
      .rot {
        display: inline-flex;
        align-items: center;
        gap: 10px;
        animation: rot-in 0.8s var(--af-ease) backwards;
      }
      @keyframes rot-in {
        from {
          opacity: 0;
          transform: translateY(6px);
        }
      }
      .binic {
        width: 1.35em;
        height: 1.35em;
        flex: none;
      }
    `];Z("af-value",ce);Z("af-rooms",de);Z("af-status",pe);Z("af-calendar",fe);Z("af-infoline",he);var Zt=(a,t=new Date)=>{let e=Oe(a,t)[0],i=e?z(e.start).getTime()-t.getTime():-1;return i>0&&i<V},Ua=50,yt=/waste|abfall|muell|müll|trash|garbage/i,me=new Set(["rainy","pouring","lightning-rainy","snowy-rainy","hail"]),ge=a=>a.length>1?`${a.slice(0,-1).join(", ")} ${p("und")} ${a.at(-1)}`:a[0]??"",Za=(a,t)=>t?.length?t:Object.keys(a?.states??{}).filter(e=>e.startsWith("calendar.")&&!yt.test(e)).slice(0,3),kt=a=>Object.keys(a?.states??{}).find(t=>t.startsWith("weather.")),$t=(a,t=Date.now())=>(a??[]).map(e=>({t:new Date(e.datetime),temp:Number(e.temperature),cond:e.condition,pp:e.precipitation_probability??0})).filter(e=>e.t.getTime()>t-30*6e4&&Number.isFinite(e.temp)),ue=(a,t,e=40)=>{let i=n=>n.pp>=e||me.has(n.cond??"");if(t){let n=a.find(s=>!i(s));return{title:p("Es regnet gerade"),sub:n?p("Trocken ab etwa {h} Uhr",{h:n.t.getHours()}):p("Bleibt vorerst nass"),wet:!0}}let r=a.find(i);if(r)return{title:p("Regen ab {h} Uhr",{h:r.t.getHours()}),sub:p("{n} % Wahrscheinlichkeit",{n:$(r.pp,0)}),wet:!0};let l=a.at(-1);return{title:p("Trocken"),sub:l?p("Kein Regen bis {h} Uhr",{h:l.t.getHours()}):"",wet:!1}},be=(a,t,e)=>{let i=_e(a,{bins:e,days:1}).find(r=>r.days===t);return i?i.bins.map(r=>r.name):e?.length?[]:Object.keys(a?.states??{}).filter(r=>r.startsWith("calendar.")&&yt.test(r)).filter(r=>{let l=Y(a,r,1);return!!l&&M(l)===t}).map(r=>String(N(a,r,"message")??p("M\xFCll")))},Gt=a=>{let t=Je(a).filter(e=>e.type==="appliances").flatMap(e=>e.options?.items??[]);return t.filter((e,i)=>e.running&&t.findIndex(r=>r.running===e.running)===i)},zt=(a,t)=>z(N(a,t.end)),Oe=(a,t)=>(a??[]).filter(e=>{let i=z(e.start);return!!i&&!O(e)&&M(i)===0&&i.getTime()>t.getTime()-10*6e4}),St=a=>`${D(z(a.start))} ${a.summary}`,Ga=(a,t={})=>{if(!a)return[];let e=t.now??new Date,i=e.getHours(),r=Object.values(a.states).filter(b=>oe(b)&&!t.exclude?.includes(b.entity_id)),l=[],n=(...b)=>r.filter(w=>w.entity_id.startsWith("binary_sensor.")&&w.state==="on"&&b.includes(w.attributes.device_class));for(let b of n("smoke","gas","carbon_monoxide","moisture")){let w=b.attributes.device_class,A=w==="moisture"?p("Wasser gemeldet"):w==="smoke"?p("Rauch gemeldet"):p("Gas gemeldet");l.push({topic:"danger",weight:100,tone:"bad",icon:"warning",text:A,sub:R(a,b.entity_id)})}let s=Ve(a)[0];if(s){let[b,w]=Ye(s);l.push({topic:"warning",weight:s.level==="extreme"?98:s.level==="severe"?95:s.level==="moderate"?80:45,tone:w,icon:"warning",text:s.headline.replace(/\s+/g," ").trim(),sub:[b,s.end?p("bis {when}",{when:D(s.end)}):""].filter(Boolean).join(" \xB7 ")})}let o=k(a,t.weather??kt(a)),c=me.has(o?.state??""),h=$t(t.hourly,e.getTime()),m=b=>h.filter(w=>w.t.getTime()<e.getTime()+b*36e5),d=n("window"),f=ue(m(1.5),c,50);if(d.length&&f.wet&&l.push({topic:"window",weight:85,tone:"warn",icon:"window",text:d.length===1?p("{name} schlie\xDFen",{name:R(a,d[0].entity_id)}):p("{n} Fenster schlie\xDFen",{n:d.length}),sub:f.title}),!t.discreet&&(i>=22||i<5))for(let b of r.filter(w=>w.entity_id.startsWith("lock.")&&["unlocked","open"].includes(w.state)))l.push({topic:"lock",weight:75,tone:"warn",icon:"lock",text:p("{name} ist nicht abgeschlossen",{name:R(a,b.entity_id)})});let v=be(a,0,t.bins),g=be(a,1,t.bins);v.length&&i<9&&l.push({topic:"waste",weight:72,icon:"bin",text:p("{bins} an die Stra\xDFe",{bins:ge(v)}),sub:p("Abholung {when}",{when:p("heute")})}),g.length&&l.push({topic:"waste",weight:i>=15?70:25,icon:"bin",text:p("{bins} rausstellen",{bins:ge(g)}),sub:i>=15?p("Abholung {when}",{when:p("morgen")}):p("heute Abend")});let S=t.discreet?void 0:Oe(t.events,e)[0];if(S){let b=Math.round((z(S.start).getTime()-e.getTime())/6e4);l.push({topic:"event",weight:b<=90?65:30,icon:"calendar",soon:b>0&&b<=90,text:St(S),sub:b>0&&b<=90?p("in {n} min",{n:b}):p("heute")})}for(let b of Gt(t.config)){let w=k(a,b.running);if(!w||!oe(w))continue;let A=z(w.last_changed),L=zt(a,b);w.state!=="on"&&L&&A&&e.getTime()-A.getTime()<36e5&&Math.abs(A.getTime()-L.getTime())<30*6e4?l.push({topic:"done",weight:55,icon:b.icon??"washer",text:p("{name} ist fertig",{name:b.name}),sub:p("seit {time}",{time:D(A)})}):w.state==="on"&&L&&L>e&&l.push({topic:"running",weight:20,icon:b.icon??"washer",text:p("{name} fertig um {time}",{name:b.name,time:D(L)})})}let q=ue(m(4),c,50);return q.wet&&!c&&l.push({topic:"rain",weight:40,icon:"rain",text:q.title,sub:q.sub}),l.filter(b=>!t.off?.includes(b.topic)).sort((b,w)=>w.weight-b.weight)},Vt=new Set(["weather","appliances","today","balance"]),De=a=>a.w*a.h,Yt=a=>["infoline","date","important"].includes(a.type)||a.type==="clock"&&De(a)<=6||a.type==="text"&&a.options?.style==="label",Xt=(a,t)=>t.type==="weather"?oe(k(a,t.options?.entity))&&t.options?.variant!=="line":t.type==="appliances"?(t.options?.items??[]).some(e=>k(a,e.running)?.state==="on"):!0,Va=(a,t,e)=>{if(!t||t.distance==="near"||t.palette==="night")return;let i=t.distance==="far";if(!i&&!["none","color"].includes(t.background?.type??"none"))return;let r=(t.widgets??[]).filter(n=>Ge(a,n.show_if,e)),l=r.filter(n=>Vt.has(n.type)&&Xt(a,n)).sort((n,s)=>De(s)-De(n))[0];if(!(!l||!i&&r.some(n=>n.type!==l.type&&!Yt(n))))return l},wt=a=>a?.temperature==null?"":a.templow==null?T(a.temperature,0,"\xB0"):p("{lo}\xB0 bis {hi}\xB0",{lo:$(a.templow,0),hi:$(a.temperature,0)}),Ya=(a,t,e={})=>{let i=e.now??new Date,r=t.options??{},l=$t(e.hourly,i.getTime()).slice(0,12),n=(e.daily??[]).find(s=>M(new Date(s.datetime))===0);if(t.type==="weather"){let s=k(a,r.entity);if(!s)return;let o=me.has(s.state),c=ue(l,o,50);return{big:T(s.attributes.temperature,0,"\xB0"),icon:I(s.state),text:c.wet?c.title:E(s.state),sub:[c.wet&&!o?E(s.state):c.sub,wt(n)].filter(Boolean).join(" \xB7 ")}}if(t.type==="appliances"){let s=(r.items??[]).filter(d=>k(a,d.running)?.state==="on").map(d=>{let f=_(a,d.power),v=_(a,d.cost);return{name:d.name,icon:d.icon??"washer",device:et(d),machine:rt(d)?"dryer":/wasch|wash|\bwama\b/i.test(`${d.icon??"washer"} ${d.name}`)&&!/dish|spül/i.test(`${d.icon} ${d.name}`)?"washer":void 0,end:zt(a,d)??void 0,progress:_(a,d.progress)??void 0,facts:[f!=null?`${$(f,0)} W`:"",v!=null&&v>0?p("bisher {cost}",{cost:`${$(v,2)} \u20AC`}):""].filter(Boolean).join(" \xB7 ")}}).sort((d,f)=>(d.end?.getTime()??1/0)-(f.end?.getTime()??1/0));if(!s.length)return;let[{name:o,icon:c,end:h,progress:m}]=s;return{big:h?D(h):m!=null?`${$(m,0)} %`:void 0,icon:c,text:h?p("{name} fertig",{name:o}):p("{name} l\xE4uft",{name:o}),runs:s}}if(t.type==="today"){let s=be(a,1,r.bins),o=i.getHours()<9?be(a,0,r.bins):[],c=Oe(e.events,i),h=(e.events??[]).find(g=>{let S=z(g.start);return!!S&&O(g)&&M(S)<=0&&(z(g.end)?.getTime()??0)>i.getTime()}),m=[o.length?p("{bins} an die Stra\xDFe",{bins:ge(o)}):"",c.length?St(c[0]):"",s.length?p("{bins} rausstellen",{bins:ge(s)}):"",h?.summary??""].filter(Boolean),d=k(a,r.weather??kt(a)),f=d&&ue(l.filter(g=>M(g.t)===0),me.has(d.state),50),v=d?[wt(n)||T(d.attributes.temperature,0,"\xB0"),f?.wet?f.title:E(n?.condition??d.state)]:[];return{icon:o.length?"bin":c.length?"calendar":s.length?"bin":h?"calendar":"check",soon:Zt(c,i),text:m[0]??p("Heute steht nichts an"),sub:[m[1]??"",...v].filter(Boolean).join(" \xB7 ")}}};export{it as a,ca as b,da as c,pa as d,fa as e,ha as f,ma as g,ga as h,ua as i,ba as j,va as k,xa as l,pt as m,ft as n,ht as o,_e as p,Et as q,Zt as r,Ua as s,ge as t,Za as u,kt as v,$t as w,ue as x,be as y,Ga as z,Va as A,Ya as B};
