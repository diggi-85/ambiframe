import{a as z,b as j,c as fe,d as _,e as ge,f as ie,g as se,h as ue,i as ve,j as xe,k as ye,l as L,m as be,n as P,p as H,q as T,r as B,s as we,t as G}from"./chunk-QEI23K5W.js";import{a as $e,b as ne}from"./chunk-3FWW5Z5K.js";import{a as k,b as R,m as ae,p as he,r as me}from"./chunk-6RDKWNYR.js";import"./chunk-LL75QOF3.js";import{A as ce,B as de,H as ee,I as S,J as te,L as K,g as w,m as E,v as $,w as O}from"./chunk-55Q64Y2L.js";import{e as oe,g as r}from"./chunk-NGFWEYE5.js";import{e as D,f as a,j as m,m as le,oa as q,sa as pe,ta as A}from"./chunk-T2ZRBMVZ.js";import"./chunk-5BEVYMCJ.js";var M=(g,v)=>g.dispatchEvent(new CustomEvent("af-family",{detail:v,bubbles:!0,composed:!0})),N=(g,v)=>g.color||ae[1+v%(ae.length-1)],W=(g,v)=>{let e=v.person&&g?.states[v.person]?.attributes.entity_picture;return a`<span class="face" aria-hidden="true">${e?a`<img src=${e} alt="" />`:(v.name??"?").trim().charAt(0).toLocaleUpperCase()}</span>`},Q=D`
  .face {
    flex: none;
    display: grid;
    place-items: center;
    width: 1.9em;
    height: 1.9em;
    border-radius: 50%;
    overflow: hidden;
    font-weight: 500;
    line-height: 1;
    color: var(--af-ink);
    background: color-mix(in srgb, var(--c) 32%, transparent);
    box-shadow: inset 0 0 0 1.5px color-mix(in srgb, var(--c) 80%, transparent);
  }
  .face img {
    width: 100%;
    height: 100%;
    object-fit: cover;
  }
`,I=g=>g.charAt(0).toLocaleUpperCase()+g.slice(1),ze=g=>{let v=O(g);return v===0?I(r("heute")):v===1?`${I(r("morgen"))}, ${g.toLocaleDateString(oe(),{weekday:"long"})}`:v<7?I(K(g)):S(g)},F=class extends pe{constructor(){super(...arguments);this.last=""}get size(){return!this.box&&typeof ResizeObserver<"u"&&(this.box=new ResizeObserver(()=>`${this.offsetWidth}x${this.offsetHeight}`!==this.last&&this.requestUpdate()),this.box.observe(this)),this.last=`${this.offsetWidth}x${this.offsetHeight}`,{w:this.offsetWidth,h:this.offsetHeight,fs:parseFloat(getComputedStyle(this).getPropertyValue("--af-fs"))||1}}disconnectedCallback(){super.disconnectedCallback(),this.box?.disconnect(),this.box=void 0}},J=class extends F{constructor(){super(...arguments);this.grows=!0}connectedCallback(){super.connectedCallback(),this.unwatch=ce(()=>this.requestUpdate())}disconnectedCallback(){super.disconnectedCallback(),this.unwatch?.()}get kids(){return(this.options.children??[]).filter(e=>e.name||e.mo||e.tu||e.we||e.th||e.fr)}watched(){return this.kids.map(e=>e.person)}bigView(){return this.kids.length&&this.options.view!=="week"?{items:[{view:"week"}],index:0}:void 0}renderDay(e,i){let s=this.now,{day:o,free:l}=ue(e,s,de(this.hass));if(!o)return a`<div class="calm">${r("Kein Unterricht in Sicht")}</div>`;if(l!==void 0)return a`<div class="holiday">${w("sun")}<h2 class="display">${l||r("Schulfrei")}</h2><p>${r("Schule wieder am {day}",{day:S(o)})}</p></div>`;let t=O(o)===0?s.getHours()*60+s.getMinutes():-1,h=this.kids.map((d,c)=>({c:d,i:c,list:se(d,o,e)}));return a`<h2 class="display title">${ze(o)}</h2>
      <div class="kids">
        ${h.map(({c:d,i:c,list:f})=>{let n=f.at(-1)?.end,u=ve(d,f);return a`<section style="--c:${N(d,c)}">
            <header>${W(this.hass,d)}<b>${d.name}</b>${n!==void 0?a`<em class="num">${r("bis {time}",{time:ee(ie(n))})}</em>`:m}</header>
            ${f.length?a`<ol>${f.map(p=>{let x=t<0||p.start===void 0||p.end===void 0?"":t>=p.end?"past":t>=p.start?"now":"";return a`<li class=${x} style="--s:${i.get(p.subject)??"var(--af-accent)"}">
                    <time class="num">${p.start===void 0?p.to>p.from?`${p.from+1}\u2013${p.to+1}`:p.from+1:ee(ie(p.start))}</time>
                    <span class="sub">${E(ye(p.subject))}${p.subject}</span>
                  </li>`})}</ol>`:a`<p class="calm">${r("Frei")}</p>`}
            ${u.length?a`<p class="bring">${w("backpack")}<span>${u.join(", ")}</span></p>`:m}
          </section>`})}
      </div>`}renderWeek(e,i){let s=$(this.now),o=s.getDay(),l=k(s,o===0?1:o===6?2:1-o),t=this.kids,h=Array.from({length:t.some(n=>n.sa)?6:5},(n,u)=>k(l,u)),d=String(e.times??"").split(",").map(n=>n.trim()),c=t.map(n=>h.map(u=>se(n,u,e))),f=Math.max(1,...c.flat(2).map(n=>n.to+1));return a`<div class="tables">${t.map((n,u)=>{let p=c[u];return a`<section style="--c:${N(n,u)}">
        ${t.length>1||n.name?a`<header>${W(this.hass,n)}<b>${n.name}</b></header>`:m}
        <div class="table" style="--rows:${f};--days:${h.length}">
          ${h.map((x,y)=>a`<span class="dh ${x.getTime()===s.getTime()?"today":""}" style="grid-column:${y+2}">${te(x)}</span>`)}
          ${Array.from({length:f},(x,y)=>a`<span class="hour num" style="grid-row:${y+2}">${d[y]||y+1}</span>`)}
          ${p.map((x,y)=>x.map(b=>a`<span class="cell ${h[y].getTime()===s.getTime()?"today":""}" style="grid-column:${y+2};grid-row:${b.from+2} / span ${b.to-b.from+1};--s:${i.get(b.subject)??"var(--af-accent)"}">${b.subject}</span>`))}
        </div>
      </section>`})}</div>`}render(){let e=this.options,i=this.kids;if(!i.length)return a`<div class="calm">${r("Trag im Studio ein Kind und seine F\xE4cher ein.")}</div>`;let{w:s,h:o}=this.size,l=e.view==="week";this.toggleAttribute("stacked",!!s&&i.length>1&&(l?s/i.length<430:s/i.length<200||o>s*1.4));let t=xe(i);return a`${e.label?a`<div class="label">${e.label}</div>`:m}${l?this.renderWeek(e,t):this.renderDay(e,t)}`}};J.styles=[q,Q,D`
      :host {
        display: flex;
        flex-direction: column;
        gap: calc(14px * var(--af-dense, 1));
      }
      .title {
        margin: 0;
        font-size: calc(36px * var(--af-fs, 1));
        font-weight: var(--af-display-weight, 400);
        line-height: 1.15;
      }
      .kids,
      .tables {
        display: grid;
        grid-auto-flow: column;
        grid-auto-columns: minmax(0, 1fr);
        gap: 28px;
        flex: 1;
        min-height: 0;
      }
      :host([stacked]) :is(.kids, .tables) {
        grid-auto-flow: row;
        grid-auto-columns: auto;
        grid-auto-rows: auto;
        align-content: start;
        gap: calc(36px * var(--af-dense, 1));
      }
      :host([stacked]) .tables {
        grid-auto-rows: minmax(0, 1fr);
        align-content: stretch;
      }
      section {
        min-width: 0;
      }
      header {
        display: flex;
        align-items: center;
        gap: 12px;
        padding-bottom: calc(10px * var(--af-dense, 1) + 2px);
        font-size: calc(24px * var(--af-fs, 1));
      }
      header b {
        flex: 1;
        min-width: 0;
        overflow: hidden;
        white-space: nowrap;
        text-overflow: ellipsis;
        font-weight: 500;
      }
      header em {
        font-style: normal;
        font-size: calc(18px * var(--af-fs, 1));
        color: var(--af-ink-2);
      }
      ol {
        margin: 0;
        padding: 0;
        list-style: none;
      }
      li {
        position: relative;
        display: flex;
        align-items: center;
        gap: 14px;
        padding: calc(9px * var(--af-dense, 1)) 0;
        border-top: 1px solid var(--af-line);
        font-size: calc(24px * var(--af-fs, 1));
        line-height: 1.2;
      }
      li time {
        flex: none;
        min-width: 2.9em;
        font-size: 0.78em;
        color: var(--af-ink-2);
      }
      .sub {
        display: flex;
        align-items: center;
        gap: 12px;
        min-width: 0;
        overflow-wrap: anywhere;
      }
      .sub .ic {
        flex: none;
        width: 1.15em;
        height: 1.15em;
        color: var(--s);
      }
      li.past {
        opacity: 0.45;
      }
      li.now {
        font-weight: 500;
      }
      li.now::before {
        content: "";
        position: absolute;
        inset: 2px -12px;
        z-index: -1;
        border-radius: min(var(--af-card-radius, 12px), 12px);
        background: color-mix(in srgb, var(--s) 20%, transparent);
      }
      section {
        position: relative;
        z-index: 0;
      }
      .bring {
        display: flex;
        align-items: center;
        gap: 10px;
        margin: calc(10px * var(--af-dense, 1)) 0 0;
        font-size: calc(20px * var(--af-fs, 1));
        color: var(--af-accent-text);
      }
      .bring .ic {
        flex: none;
        width: 1.3em;
        height: 1.3em;
      }
      .holiday {
        margin: auto 0;
        display: grid;
        justify-items: start;
        gap: 8px;
      }
      .holiday .ic {
        width: calc(64px * var(--af-fs, 1));
        height: calc(64px * var(--af-fs, 1));
        color: var(--af-accent);
      }
      .holiday h2 {
        margin: 0;
        font-size: calc(48px * var(--af-fs, 1));
        font-weight: var(--af-display-weight, 400);
        line-height: 1.1;
      }
      .holiday p {
        margin: 0;
        font-size: calc(24px * var(--af-fs, 1));
        color: var(--af-ink-2);
      }

      /* ── Woche ── */
      .tables section {
        display: flex;
        flex-direction: column;
        min-height: 0;
      }
      .table {
        flex: 1;
        min-height: 0;
        display: grid;
        grid-template-columns: auto repeat(var(--days), minmax(0, 1fr));
        align-content: start;
        grid-template-rows: auto repeat(var(--rows), minmax(calc(28px * var(--af-fs, 1)), 72px));
        gap: 5px;
      }
      .dh,
      .hour {
        align-self: center;
        font-size: calc(18px * var(--af-fs, 1));
        color: var(--af-ink-2);
      }
      .dh {
        padding-bottom: 4px;
        text-align: center;
      }
      .dh.today {
        color: var(--af-accent-text);
        font-weight: 500;
      }
      .hour {
        grid-column: 1;
        padding-right: 8px;
        font-size: calc(16px * var(--af-fs, 1));
      }
      .cell {
        display: grid;
        place-items: center;
        min-width: 0;
        padding: 0 6px;
        overflow: hidden;
        text-align: center;
        font-size: calc(18px * var(--af-fs, 1));
        line-height: 1.15;
        overflow-wrap: anywhere;
        hyphens: auto;
        border-radius: min(var(--af-card-radius, 10px), 10px);
        background: color-mix(in srgb, var(--s) 20%, transparent);
      }
      .cell.today {
        background: color-mix(in srgb, var(--s) 38%, transparent);
      }
    `];A("af-timetable",J);var Y=class extends F{constructor(){super(...arguments);this.grows=!0;this.link=new j(this)}connectedCallback(){super.connectedCallback(),this.unwatch=he(()=>this.requestUpdate())}disconnectedCallback(){super.disconnectedCallback(),this.unwatch?.()}bigView(){return this.options.calendar?void 0:{items:[{}],index:0}}get meals(){let e=this.options.calendar;if(!e)return z()?.meals??{};let i=$(this.now);return this.hass&&me(this.hass,[e],i,k(i,15)).then(s=>{let o={};for(let l of s){let t=l.start.slice(0,10);o[t]=o[t]?`${o[t]}, ${l.summary}`:l.summary}JSON.stringify(o)!==JSON.stringify(this.fromCalendar)&&(this.fromCalendar=o,this.requestUpdate())}),this.fromCalendar??{}}render(){let e=this.options;this.link;let i=this.meals,s=$(this.now),o=e.label===!1?m:a`<div class="label">${e.label??r("Essensplan")}</div>`,{w:l,h:t,fs:h}=this.size;if(e.view==="today"){let[c,f]=[i[R(s)],i[R(k(s,1))]];return a`${o}<div class="big">${c?E(L(c)):w("food")}
        <h2 class="display">${c??r("Noch nichts geplant")}</h2>
        ${f?a`<p><span>${I(r("morgen"))}</span> ${f}</p>`:m}</div>`}let d=Math.min(14,Math.max(2,Math.round(Number(e.days??7))));return this.toggleAttribute("wide",!!l&&l>t*1.7&&l/d>130*h),a`${o}
      <ol style="--n:${d}">${Array.from({length:d},(c,f)=>k(s,f)).map((c,f)=>{let n=i[R(c)];return a`<li class="${f?"":"today"} ${n?"":"open"}"><span class="day">${f?te(c):I(r("heute"))}</span>${E(n?L(n):"food")}<b>${n??"\u2013"}</b></li>`})}</ol>`}};Y.styles=[q,D`
      :host {
        display: flex;
        flex-direction: column;
      }
      ol {
        flex: 1;
        min-height: 0;
        margin: 10px 0 0;
        padding: 0;
        list-style: none;
        display: flex;
        flex-direction: column;
      }
      li {
        display: flex;
        align-items: center;
        gap: 16px;
        padding: calc(11px * var(--af-dense, 1)) 0;
        border-top: 1px solid var(--af-line);
        font-size: calc(26px * var(--af-fs, 1));
        line-height: 1.2;
      }
      .day {
        flex: none;
        width: 3em;
        font-size: 0.8em;
        color: var(--af-ink-2);
      }
      li .ic {
        flex: none;
        width: 1.3em;
        height: 1.3em;
        color: var(--af-accent);
      }
      li b {
        min-width: 0;
        font-weight: 400;
        overflow-wrap: anywhere;
      }
      .open {
        color: var(--af-ink-3);
      }
      .open .ic {
        color: inherit;
        opacity: 0.5;
      }
      .today {
        border-top: 0;
        font-size: calc(34px * var(--af-fs, 1));
      }
      .today .day {
        width: calc(3em * 26 / 34);
        color: var(--af-accent-text);
      }
      .today .ic {
        width: 1em;
        height: 1em;
      }
      :host([wide]) ol {
        display: grid;
        grid-template-columns: repeat(var(--n), minmax(0, 1fr));
        gap: 10px;
      }
      :host([wide]) li {
        flex-direction: column;
        align-items: flex-start;
        gap: 12px;
        padding: 16px 14px;
        border: 0;
        border-radius: min(var(--af-card-radius, 14px), 14px);
        background: color-mix(in srgb, var(--af-ink) 5%, transparent);
        font-size: calc(23px * var(--af-fs, 1));
        hyphens: auto;
      }
      :host([wide]) .today {
        background: color-mix(in srgb, var(--af-accent) 18%, transparent);
      }
      :host([wide]) .day {
        width: auto;
      }
      :host([wide]) li .ic {
        width: 1.9em;
        height: 1.9em;
      }
      .big {
        margin: auto 0;
      }
      .big .ic {
        width: calc(72px * var(--af-fs, 1));
        height: calc(72px * var(--af-fs, 1));
        color: var(--af-accent);
      }
      .big h2 {
        margin: 12px 0 0;
        font-size: calc(54px * var(--af-fs, 1));
        font-weight: var(--af-display-weight, 400);
        line-height: 1.08;
        overflow-wrap: anywhere;
      }
      .big p {
        margin: 16px 0 0;
        font-size: calc(24px * var(--af-fs, 1));
      }
      .big p span {
        margin-right: 0.5em;
        color: var(--af-ink-2);
      }
    `];A("af-meals",Y);var Z=class extends F{constructor(){super(...arguments);this.grows=!0;this.link=new j(this);this.cheer=""}watched(){return(this.options.kids??[]).map(e=>e.person)}bigView(){return this.options.stars!==!1&&(this.options.kids??[]).length?{items:[{}],index:0}:void 0}tap(e,i,s,o){e.stopPropagation();let l=$(this.now),t=!T(z(),l,i,s),h=i.name.trim();this.cheer=t&&o.every(d=>d===s||T(z(),l,i,d))?h:"",M(this,{text:s.name,run:d=>_(d,{day:l,kid:h,task:s.name.trim(),on:t,stars:this.options.stars===!1?0:H(s)})})}render(){let e=this.options;this.link;let i=(e.kids??[]).filter(c=>c.name?.trim()),s=e.tasks??[];if(!i.length||!s.length)return a`<div class="calm">${r("Trag im Studio Kinder und Aufgaben ein.")}</div>`;let o=z(),l=$(this.now),t=e.stars!==!1,{w:h,h:d}=this.size;return this.toggleAttribute("stacked",!!h&&i.length>1&&(h/i.length<220||d>h*1.4)),a`${e.label===!1?m:a`<div class="label">${e.label??r("Aufgaben heute")}</div>`}
      <div class="kids">
        ${i.map((c,f)=>{let n=P(s,i,c,l),u=n.filter(b=>T(o,l,c,b)).length,p=n.length>0&&u===n.length,x=B(o,c),y=t?we(e.rewards??[],x):void 0;return a`<section class="${p?"all":""} ${p&&this.cheer===c.name.trim()?"cheer":""}" style="--c:${N(c,f)};--done:${n.length?u/n.length:0}">
            <header><span class="ring">${W(this.hass,c)}</span><b>${c.name}</b>${t?a`<span class="stars num" aria-label=${r("Sterne: {n}",{n:x})}>${w("star")}${x}</span>`:m}</header>
            ${n.map(b=>{let X=T(o,l,c,b),re=H(b);return a`<button class=${X?"on":""} role="checkbox" aria-checked=${X?"true":"false"} @click=${ke=>this.tap(ke,c,b,n)}>
                <i class="box">${X?w("tick"):m}</i>${E(G(b),"kind")}<span>${b.name}</span>${t&&re>1?a`<small class="num">+${re}</small>`:m}
              </button>`})}
            ${p?a`<p class="yay">${w("star")}${r("Alles geschafft!")}</p>`:n.length?m:a`<p class="calm">${r("Heute nichts zu tun")}</p>`}
            ${y?a`<div class="goal"><span>${x>=Number(y.stars)?r("Reicht f\xFCr: {name}",{name:y.name}):y.name}</span><b class="num">${x} / ${y.stars}</b><i style="--p:${Math.min(1,x/Number(y.stars))}"></i></div>`:m}
          </section>`})}
      </div>`}};Z.styles=[q,Q,D`
      :host {
        display: flex;
        flex-direction: column;
        gap: calc(12px * var(--af-dense, 1));
      }
      .kids {
        flex: 1;
        min-height: 0;
        display: grid;
        grid-auto-flow: column;
        grid-auto-columns: minmax(0, 1fr);
        gap: 28px;
      }
      :host([stacked]) .kids {
        grid-auto-flow: row;
        grid-auto-columns: auto;
        align-content: start;
        gap: calc(44px * var(--af-dense, 1));
      }
      section {
        position: relative;
        min-width: 0;
        display: flex;
        flex-direction: column;
      }
      header {
        display: flex;
        align-items: center;
        gap: 14px;
        padding-bottom: calc(12px * var(--af-dense, 1));
        font-size: calc(26px * var(--af-fs, 1));
      }
      header b {
        flex: 1;
        min-width: 0;
        overflow: hidden;
        white-space: nowrap;
        text-overflow: ellipsis;
        font-weight: 500;
      }
      /* Ring um das Gesicht: so viel ist geschafft */
      .ring {
        position: relative;
        display: grid;
        padding: 7px;
      }
      .ring::before {
        content: "";
        position: absolute;
        inset: 0;
        border-radius: 50%;
        background: conic-gradient(var(--c) calc(var(--done) * 360deg), color-mix(in srgb, var(--c) 22%, transparent) 0);
        -webkit-mask: radial-gradient(closest-side, transparent calc(100% - 4.5px), #000 calc(100% - 4px));
        mask: radial-gradient(closest-side, transparent calc(100% - 4.5px), #000 calc(100% - 4px));
      }
      .ring .face {
        box-shadow: none;
      }
      .stars {
        display: inline-flex;
        align-items: center;
        gap: 6px;
      }
      .stars .ic,
      .yay .ic {
        width: 1.1em;
        height: 1.1em;
        fill: var(--af-accent);
        color: var(--af-accent);
      }
      button {
        display: flex;
        align-items: center;
        gap: 14px;
        width: 100%;
        min-height: calc(40px + 16px * var(--af-dense, 1));
        padding: calc(6px * var(--af-dense, 1)) 4px;
        border: 0;
        border-top: 1px solid var(--af-line);
        background: none;
        color: inherit;
        font: inherit;
        font-size: calc(24px * var(--af-fs, 1));
        line-height: 1.2;
        text-align: left;
        cursor: pointer;
        -webkit-tap-highlight-color: transparent;
      }
      button:focus-visible {
        outline: 3px solid var(--af-accent);
        outline-offset: -3px;
        border-radius: 8px;
      }
      button span {
        flex: 1;
        min-width: 0;
        overflow-wrap: anywhere;
      }
      button small {
        font-size: 0.75em;
        color: var(--af-accent-text);
      }
      .kind {
        flex: none;
        width: 1.2em;
        height: 1.2em;
        color: var(--af-ink-2);
      }
      .box {
        flex: none;
        display: grid;
        place-items: center;
        width: 1.35em;
        height: 1.35em;
        border-radius: 50%;
        box-shadow: inset 0 0 0 2px var(--af-ink-3);
        transition: background 0.25s ease, box-shadow 0.25s ease;
      }
      .on .box {
        background: var(--c);
        box-shadow: none;
        color: #fff;
      }
      .box svg {
        width: 0.95em;
        height: 0.95em;
        stroke-width: 2.6;
      }
      .on span,
      .on .kind {
        color: var(--af-ink-3);
      }
      .yay {
        display: flex;
        align-items: center;
        gap: 10px;
        margin: calc(14px * var(--af-dense, 1)) 0 0;
        font-size: calc(24px * var(--af-fs, 1));
        font-weight: 500;
      }
      .goal {
        display: flex;
        flex-wrap: wrap;
        justify-content: space-between;
        gap: 0 12px;
        margin-top: auto;
        padding-top: calc(14px * var(--af-dense, 1));
        font-size: calc(18px * var(--af-fs, 1));
        color: var(--af-ink-2);
      }
      .goal b {
        font-weight: 400;
      }
      .goal i {
        flex: 0 0 100%;
        height: 6px;
        margin-top: 8px;
        border-radius: 3px;
        background: linear-gradient(90deg, var(--af-accent) calc(var(--p) * 100%), color-mix(in srgb, var(--af-ink) 12%, transparent) 0);
      }
      .cheer .yay .ic {
        animation: cheer 1.1s var(--af-ease, ease) both;
      }
      .cheer .box {
        animation: pop 0.5s var(--af-ease, ease) both;
      }
      @keyframes cheer {
        0% {
          transform: scale(0) rotate(-140deg);
        }
        60% {
          transform: scale(1.7) rotate(12deg);
        }
        100% {
          transform: none;
        }
      }
      @keyframes pop {
        50% {
          transform: scale(1.22);
        }
      }
      @media (prefers-reduced-motion: reduce) {
        .cheer :is(.box, .ic) {
          animation: none;
        }
      }
    `];A("af-chores",Z);var De=14,C=class extends le{constructor(){super(...arguments);this.options={};this.control=!1;this.parents=!1;this.portrait=!1;this.link=new j(this)}};C.properties={hass:{attribute:!1},ctx:{attribute:!1},options:{attribute:!1},control:{type:Boolean},parents:{type:Boolean},portrait:{type:Boolean,reflect:!0}};var V=class extends C{constructor(){super(...arguments);this.text="";this.native=!1;this.submit=e=>{e.preventDefault(),this.text.trim()&&this.save(this.text)};this.onKeys=e=>{let i=this.field;if(i){if(e.detail.native)return void(this.native=!0);this.text=$e(i,e.detail)}}}get busy(){return!!this.text}get field(){return this.renderRoot.querySelector("input")}get days(){let e=$(new Date);return Array.from({length:De},(i,s)=>k(e,s))}meal(e){return z()?.meals[R(e)]}get current(){return this.day??this.days.find(e=>!this.meal(e))??this.days[0]}pick(e){this.day=e,this.text=""}save(e){let i=this.current;M(this,{text:e,run:s=>fe(s,i,e.trim())}),this.text="",this.day=e?this.days.find(s=>s>i&&!this.meal(s))??i:i}updated(e){e.has("native")&&this.native&&this.field?.focus()}render(){let e=this.control&&this.options.edit!==!1,i=this.current,s=this.meal(i),o=t=>O(t)<2?K(t):S(t,"short"),l=t=>{let h=this.meal(t);return a`<span class="day">${o(t)}</span>${E(h?L(h):"food")}<b>${h??"\u2013"}</b>`};return a`<div class="plan ${e?"":"only"}">
      <div class="days">${this.days.map(t=>e?a`<button class="row ${this.meal(t)?"":"open"} ${t.getTime()===i.getTime()?"on":""}" aria-pressed=${t.getTime()===i.getTime()?"true":"false"} @click=${()=>this.pick(t)}>${l(t)}</button>`:a`<div class="row ${this.meal(t)?"":"open"}">${l(t)}</div>`)}</div>
      ${e?a`<form @submit=${this.submit}>
            <h3>${O(i)<2?`${K(i)}, ${S(i)}`:S(i)}</h3>
            <div class="line">
              <input type="text" autocomplete="off" enterkeyhint="done" maxlength="120" inputmode=${this.native?"text":"none"} aria-label=${r("Was gibt es?")} placeholder=${s??r("Was gibt es?")} .value=${this.text} @input=${t=>this.text=t.target.value} />
              ${this.text.trim()?a`<button type="submit" class="main">${r("Eintragen")}</button>`:s?a`<button type="button" aria-label=${r("Leeren")} @click=${()=>this.save("")}>${w("close")}</button>`:m}
            </div>
            <div class="chips ideas">${be(z()?.meals??{},this.text).slice(0,this.portrait?6:14).map(t=>a`<button type="button" class="chip" @click=${()=>this.save(t)}>${t}</button>`)}</div>
            ${this.native?a`<button type="button" class="chip own" @click=${()=>this.native=!1}>${r("Tastatur am Display")}</button>`:a`<af-keys .start=${!this.text} @af-key=${this.onKeys}></af-keys>`}
          </form>`:m}
    </div>`}};V.properties={...C.properties,day:{state:!0},text:{state:!0},native:{state:!0}},V.styles=[ne,D`
      .plan {
        height: 100%;
        display: grid;
        grid-template-columns: minmax(0, 1fr) minmax(0, 1.12fr);
        gap: 32px;
      }
      .only {
        grid-template-columns: minmax(0, 1fr);
      }
      .days {
        display: flex;
        flex-direction: column;
        gap: 4px;
        min-height: 0;
        overflow-y: auto;
        touch-action: pan-y;
        overscroll-behavior: contain;
        scrollbar-width: none;
      }
      .only .days {
        display: grid;
        grid-template-columns: 1fr 1fr;
        grid-auto-flow: column;
        grid-template-rows: repeat(7, auto);
        align-content: start;
        column-gap: 40px;
      }
      :host([portrait]) .only .days {
        display: flex;
      }
      .row {
        flex: 1 0 auto;
        display: flex;
        align-items: center;
        justify-content: flex-start;
        gap: 14px;
        min-height: 44px;
        max-height: 66px;
        padding: 4px 16px 4px 12px;
        text-align: left;
        font-size: calc(21px * var(--af-fs, 1));
        line-height: 1.2;
      }
      button.row {
        width: 100%;
        border-color: transparent;
        background: none;
      }
      button.row.on {
        border-color: var(--af-accent);
        background: color-mix(in srgb, var(--af-accent) 18%, transparent);
      }
      .row .day {
        flex: none;
        width: 6em;
        font-size: 0.85em;
        color: var(--af-ink-2);
      }
      .day::first-letter {
        text-transform: uppercase;
      }
      .row .day {
        display: inline-block;
      }
      .row svg,
      .row ha-icon {
        flex: none;
        width: 26px;
        height: 26px;
        color: var(--af-accent);
      }
      .row b {
        min-width: 0;
        font-weight: 400;
        overflow-wrap: anywhere;
      }
      .open :is(b, svg) {
        color: var(--af-ink-3);
      }
      form {
        display: flex;
        flex-direction: column;
        gap: 14px;
        min-width: 0;
        min-height: 0;
      }
      h3 {
        min-height: 0;
      }
      h3::first-letter {
        text-transform: uppercase;
      }
      .line {
        display: flex;
        gap: 10px;
      }
      .line button {
        flex: none;
        min-width: 68px;
      }
      .line .main {
        padding: 0 24px;
      }
      input::placeholder {
        color: var(--af-ink-3);
      }
      .own {
        align-self: flex-start;
      }
      :host([portrait]) .plan:not(.only) {
        grid-template-columns: none;
        grid-template-rows: minmax(0, 1fr) auto;
      }
    `];customElements.get("af-meals-big")??customElements.define("af-meals-big",V);var U=class extends C{constructor(){super(...arguments);this.sure=""}give(e,i,s){this.sure="";let o=e.name.trim();M(this,{text:s||r("Sterne \xE4ndern"),parent:!0,run:(l,t)=>ge(l,o,i,s,t),done:s&&r("Eingel\xF6st: {name}",{name:s})})}redeem(e,i){let s=`${e.name}|${i.name}`;if(this.sure!==s)return void(this.sure=s);this.give(e,-Number(i.stars),i.name)}render(){let e=(this.options.kids??[]).filter(t=>t.name?.trim()),i=(this.options.rewards??[]).filter(t=>t.name&&Number(t.stars)>0).sort((t,h)=>Number(t.stars)-Number(h.stars)),s=this.options.tasks??[],o=z(),l=k($(new Date),-1);return a`<div class="kids">${e.map((t,h)=>{let d=B(o,t),c=P(s,e,t,l).filter(n=>!T(o,l,t,n)),f=o?.log.find(n=>n.kid===t.name.trim()&&n.stars<0&&n.text);return a`<section style="--c:${N(t,h)}">
        <header>${W(this.hass,t)}<h3>${t.name}</h3></header>
        <div class="count">
          ${this.parents?a`<button aria-label=${r("Einen Stern abziehen")} ?disabled=${!d} @click=${()=>this.give(t,-1,"")}>${w("minus")}</button>`:m}
          <span class="num" aria-label=${r("Sterne: {n}",{n:d})}>${w("star")}${d}</span>
          ${this.parents?a`<button aria-label=${r("Einen Stern schenken")} @click=${()=>this.give(t,1,"")}>${w("plus")}</button>`:m}
        </div>
        <div class="scroll">
          ${i.map(n=>{let u=Number(n.stars),p=d>=u,x=this.sure===`${t.name}|${n.name}`;return a`<div class="reward ${p?"ok":""}">
              <div><b>${n.name}</b><small class="num">${p?r("Sterne: {n}",{n:u}):r("noch {n} von {all}",{n:u-d,all:u})}</small><i style="--p:${Math.min(1,d/u)}"></i></div>
              ${p&&this.parents?a`<button class="main ${x?"sure":""}" @click=${()=>this.redeem(t,n)}>${x?r("Wirklich einl\xF6sen?"):r("Einl\xF6sen")}</button>`:m}
            </div>`})}
          ${i.length?m:a`<p>${r("Belohnungen tr\xE4gst du im Studio ein.")}</p>`}
          ${f?a`<p>${r("Zuletzt eingel\xF6st: {name}",{name:`${f.text}, ${S(new Date(f.at),"short")}`})}</p>`:m}
          ${this.parents&&c.length?a`<h4>${r("Gestern vergessen abzuhaken?")}</h4>
                <div class="chips">${c.map(n=>a`<button class="chip" @click=${()=>M(this,{text:`${t.name}: ${n.name}`,parent:!0,run:(u,p)=>_(u,{day:l,kid:t.name.trim(),task:n.name.trim(),on:!0,stars:H(n),pin:p})})}>${E(G(n))}${n.name}</button>`)}</div>`:m}
        </div>
      </section>`})}</div>`}};U.properties={...C.properties,sure:{state:!0}},U.styles=[ne,Q,D`
      .kids {
        height: 100%;
        display: grid;
        grid-auto-flow: column;
        grid-auto-columns: minmax(0, 1fr);
        gap: 32px;
      }
      :host([portrait]) .kids {
        grid-auto-flow: row;
        grid-auto-columns: auto;
        grid-auto-rows: minmax(0, 1fr);
      }
      section {
        display: flex;
        flex-direction: column;
        gap: 16px;
        min-width: 0;
        min-height: 0;
      }
      header {
        display: flex;
        align-items: center;
        gap: 14px;
        font-size: calc(28px * var(--af-fs, 1));
      }
      h3 {
        min-height: 0;
        overflow: hidden;
        white-space: nowrap;
        text-overflow: ellipsis;
      }
      .count {
        display: flex;
        align-items: center;
        justify-content: center;
        gap: 20px;
        max-width: 700px;
        padding: 14px;
        border-radius: min(var(--af-card-radius, 18px), 18px);
        background: color-mix(in srgb, var(--c) 14%, transparent);
      }
      .count .num {
        flex: 1;
        display: inline-flex;
        align-items: center;
        justify-content: center;
        gap: 14px;
        font-family: var(--af-display, var(--af-sans));
        font-weight: var(--af-display-weight, 400);
        font-size: calc(58px * var(--af-fs, 1));
        line-height: 1.1;
      }
      .count .num svg {
        width: 0.8em;
        height: 0.8em;
        color: var(--af-accent);
        fill: var(--af-accent);
      }
      .scroll {
        flex: 1;
        min-height: 0;
        max-width: 728px;
        overflow-y: auto;
        touch-action: pan-y;
        overscroll-behavior: contain;
        scrollbar-width: none;
      }
      .reward {
        display: flex;
        align-items: center;
        gap: 16px;
        padding: 14px 0;
        border-top: 1px solid var(--af-line);
      }
      .reward > div {
        flex: 1;
        min-width: 0;
        display: grid;
        gap: 4px;
      }
      .reward b {
        font-weight: 500;
        font-size: calc(23px * var(--af-fs, 1));
        line-height: 1.2;
        overflow-wrap: anywhere;
      }
      .reward small,
      p {
        font-size: calc(18px * var(--af-fs, 1));
        color: var(--af-ink-2);
      }
      .reward i {
        height: 6px;
        margin-top: 4px;
        border-radius: 3px;
        background: linear-gradient(90deg, var(--af-accent) calc(var(--p) * 100%), color-mix(in srgb, var(--af-ink) 12%, transparent) 0);
      }
      .reward .main {
        flex: none;
        padding: 0 22px;
      }
      h4 {
        margin: 20px 0 10px;
        font-size: calc(18px * var(--af-fs, 1));
        font-weight: 500;
        color: var(--af-ink-2);
      }
      .chip svg {
        width: 22px;
        height: 22px;
      }
    `];customElements.get("af-chores-big")??customElements.define("af-chores-big",U);
