import{a as At,b as Kt,c as Gt,d as St,e as Ct}from"./chunk-LUQZ7N5Z.js";import{a as Vt}from"./chunk-6QN6V7U7.js";import{a as Mt,b as Yt,c as Zt}from"./chunk-CSX753KB.js";import{b as jt,d as It,g as Ht,h as Bt,i as zt,n as Et,o as Ut,s as Lt}from"./chunk-RIFJURYF.js";import"./chunk-NZKHKBJW.js";import{a as H}from"./chunk-6RDKWNYR.js";import"./chunk-LL75QOF3.js";import{F as $,H as T,M as ct,O as Ot,P as S,Q as qt,R as I,ga as Pt,m as R,v as L,w as Tt,xa as Ft}from"./chunk-55Q64Y2L.js";import{e as Q,g as n,h as Wt}from"./chunk-NGFWEYE5.js";import{e as _,f as d,g as D,j as f,oa as N,qa as kt,ra as V,sa as O,ta as W}from"./chunk-T2ZRBMVZ.js";import"./chunk-5BEVYMCJ.js";var z={at:0,homes:{}},_t=u=>(z.loading||(z.loading=u.callWS({type:"ambiframe/tibber/prices"}).then(e=>{z.homes=Object.fromEntries(Object.entries(e.homes??{}).map(([t,a])=>[t,a.map(s=>({start:new Date(s.start),price:s.price}))])),z.error=void 0}).catch(e=>{z.error=Wt(e)}).finally(()=>{z.at=Date.now(),z.loading=void 0})),z.loading),K=(u,e=1)=>`${$(u*100,e)} ct`,A=u=>u==null?"\u2013":Math.abs(u)>=1e3?`${$(u/1e3,1)} kW`:`${$(u,0)} W`,he=u=>{let e=new Map;for(let t of u){let a=new Date(t.start);a.setMinutes(0,0,0);let s=e.get(a.getTime())??[];s.push(t.price),e.set(a.getTime(),s)}return[...e.entries()].sort((t,a)=>t[0]-a[0]).map(([t,a])=>({start:new Date(t),price:a.reduce((s,r)=>s+r,0)/a.length}))},ue=(u,e)=>{let t=Date.now()-36e5,a=u.filter(r=>r.start.getTime()>=t),s=null;for(let r=0;r+e<=a.length;r++){let i=a.slice(r,r+e),c=i.reduce((o,h)=>o+h.price,0)/e;(!s||c<s.avg)&&(s={start:i[0].start,end:new Date(i[e-1].start.getTime()+36e5),avg:c})}return s},dt=class extends O{constructor(){super(...arguments);this.size={w:0,h:0};this.resize=new ResizeObserver(()=>{this.size={w:this.offsetWidth,h:this.offsetHeight},this.requestUpdate()})}connectedCallback(){super.connectedCallback(),this.resize.observe(this)}disconnectedCallback(){super.disconnectedCallback(),this.resize.disconnect()}shouldUpdate(){return!0}render(){let t=this.options;this.hass&&Date.now()-z.at>15*6e4&&_t(this.hass).then(()=>this.requestUpdate());let a=z.homes,s=a[t.home]??Object.values(a)[0]??[],r=d`<div class="label">${t.label??n("Strompreis heute")}</div>`;if(!s.length)return d`${r}<div class="muted" style="margin-top:16px">${z.error??(z.at?n("Keine Preisdaten"):n("L\xE4dt \u2026"))}</div>`;let[i,c,o]=[0,1,2].map(x=>H(new Date,x)),h=he(s.filter(x=>x.start>=i&&x.start<o)),l=h.filter(x=>x.start<c),p=t.tomorrow===!1?l:h,v=[...s].reverse().find(x=>x.start.getTime()<=Date.now()),g=t.entity?I(this.hass,t.entity)??v?.price:v?.price,m=[...l].map(x=>x.price).sort((x,F)=>x-F),w=x=>m[Math.floor((m.length-1)*x)],y=g==null?"":g<=w(1/3)?"good":g>=w(2/3)?"bad":"",k=n({good:"g\xFCnstig",bad:"teuer","":"normal"}[y]),B=m[0],Y=m[m.length-1],vt=m.reduce((x,F)=>x+F,0)/m.length,G=ue(h,Number(t.window??2));if(this.density(kt.price)==="compact")return d`${r}<div class="tiny">
          <div class="now display num ${y}">${g!=null?d`${$(g*100,1)}<small>ct</small>`:"\u2013"}</div>
          <div class="level ${y}">${y==="good"?zt():f}${k}</div>
        </div>`;let C=this.size.w||600,j=Math.max(90,Math.min(380,(this.size.h||360)-240)),b=Math.min(...p.map(x=>x.price))*.92,M=Math.max(...p.map(x=>x.price)),P=C/p.length,E=new Date;E.setMinutes(0,0,0);let Z=p.map((x,F)=>{let J=Math.max(3,(x.price-b)/(M-b||1)*(j-22)),rt=x.start.getTime()<E.getTime(),X=x.start.getTime()===E.getTime(),ot=X?"var(--af-ink)":x.price<=w(1/3)?"var(--af-good)":x.price>=w(2/3)?"var(--af-accent)":"var(--af-ink-3)",lt=x.start.getHours()%6===0?D`<text class="t3" x=${F*P+P/2} y=${j} text-anchor="middle">${x.start.getHours()===0&&F>0?n("morgen"):`${x.start.getHours()}`}</text>`:f;return D`<rect class="grow-y" style="--af-j:${(F/p.length).toFixed(3)}" x=${F*P+1.5} y=${j-20-J} width=${Math.max(2,P-3)} height=${J} rx="2" fill=${ot} opacity=${rt?.3:X?1:.75}></rect>${lt}`});return d`${r}
      <div class="top">
        <div class="now display num">${g!=null?d`${$(g*100,1)}<small>ct/kWh</small>`:"\u2013"}</div>
        <div>
          <div class="level ${y}">${y==="good"?zt():f}${k}</div>
          <div class="facts num">Ø ${K(vt)} · ${K(B)} – ${K(Y)}</div>
        </div>
      </div>
      ${G?d`<div class="best">${R("charge")}<span>${n("Am g\xFCnstigsten")} <b class="num">${T(G.start)}–${T(G.end)}</b> · Ø ${K(G.avg)}</span></div>`:f}
      <svg width=${C} height=${j} viewBox="0 0 ${C} ${j}">${Z}</svg>
      ${t.note?d`<div class="note">${t.note}</div>`:f}`}};dt.styles=[N,_`
      :host {
        display: flex;
        flex-direction: column;
      }
      .top {
        display: flex;
        align-items: flex-end;
        gap: 40px;
        margin-top: 18px;
      }
      .now {
        font-size: 104px;
        line-height: 0.9;
      }
      .now small {
        font-size: 0.32em;
        margin-left: 0.1em;
        color: var(--af-ink-2);
        font-family: var(--af-sans);
        letter-spacing: 0;
      }
      .level {
        font-size: calc(22px * var(--af-fs, 1));
        margin-bottom: 8px;
      }
      .level .ic {
        font-size: 1.15em;
        margin-right: 0.35em;
        vertical-align: -0.2em;
      }
      .level.good {
        color: var(--af-good-text);
      }
      .level.bad {
        color: var(--af-alert);
      }
      .facts {
        font-size: calc(17px * var(--af-fs, 1));
        color: var(--af-ink-3);
        margin-top: 6px;
      }
      .best {
        display: flex;
        align-items: center;
        gap: 10px;
        font-size: calc(19px * var(--af-fs, 1));
        margin-top: 18px;
        color: var(--af-ink-2);
      }
      .best .ic {
        color: var(--af-accent);
        font-size: calc(22px * var(--af-fs, 1));
      }
      .best b {
        color: var(--af-ink);
        font-weight: 500;
      }
      svg {
        display: block;
        margin-top: auto;
        overflow: visible;
      }
      .t3 {
        fill: var(--af-ink-3);
        font: calc(15px * var(--af-fs, 1)) var(--af-sans);
      }
      .note {
        font-size: calc(16px * var(--af-fs, 1));
        color: var(--af-ink-3);
        margin-top: 10px;
      }
      .muted {
        color: var(--af-ink-3);
        font-size: calc(17px * var(--af-fs, 1));
      }
      /* kompakt: nur der Preis in der Ampelfarbe und die Einordnung */
      :host([density="compact"]) {
        container-type: size;
      }
      .tiny .now {
        font-size: min(104px, 42cqh, 24cqw);
        margin-top: 8px;
      }
      .tiny .now.good {
        color: var(--af-good-text);
      }
      .tiny .now.bad {
        color: var(--af-alert);
      }
      .tiny .level {
        margin: 6px 0 0;
      }
    `];var pt=class extends O{watched(){let e=this.options;return[...(e.production??[]).map(t=>t.entity),e.consumption?.entity,e.forecast,e.forecast_remaining,e.extra,e.battery_soc,"sun.sun"]}render(){let e=this.options,t=e.production??[],a=t.map(g=>({name:g.name??S(this.hass,g.entity)?.attributes.friendly_name??g.entity,w:I(this.hass,g.entity)})),s=a.reduce((g,m)=>g+(m.w??0),0),r=e.consumption?.entity?I(this.hass,e.consumption.entity):null,i=r?Math.min(100,s/r*100):null,c=e.forecast?I(this.hass,e.forecast):null,o=e.forecast_remaining?I(this.hass,e.forecast_remaining):null,h=e.extra?S(this.hass,e.extra):void 0,l=this.density(kt.power)==="compact",p=d`<div>
      <div class="k">${R("solar")}${e.production_label??n("Erzeugung")}</div>
      <div class="v display num" style="--n:${A(s).length}">${A(s)}</div>
      ${l?f:d`<div class="src num">${a.map(g=>d`${g.name} ${A(g.w)}<br />`)}</div>`}
    </div>`,v=e.consumption?.entity?d`<div>
              <div class="k">${R("home")}${e.consumption.name??n("Verbrauch")}</div>
              <div class="v display num" style="--n:${A(r).length}">${A(r)}</div>
              ${c!=null&&!l?d`<div class="src num">${n("Prognose heute {n} kWh",{n:$(c,1)})}${o!=null?d`<br />${n("noch {n} kWh",{n:$(o,1)})}`:f}</div>`:f}
            </div>`:f;return d`<div class="label">${e.label??n("Energie jetzt")}</div>
      <div class="row">${e.consumption_first?d`${v}${p}`:d`${p}${v}`}</div>
      ${i!=null&&!l?d`<div class="bar"><i style="width:${i}%"></i></div>
            <div class="share num">
              <span>${n("{n} % aus eigener Sonne",{n:$(i,0)})}</span>
              <span>${h?`${e.extra_name??h.attributes.friendly_name??""} ${$(qt(this.hass,e.extra),0)} ${h.attributes.unit_of_measurement??""}`:""}</span>
            </div>`:f}
      ${e.picture===!1||l||!t.length?f:d`<div class="house">${Ut(s,S(this.hass,"sun.sun"),e.battery_soc?I(this.hass,e.battery_soc):null)}</div>`}`}};pt.styles=[N,_`
      :host {
        display: flex;
        flex-direction: column;
      }
      .row {
        display: grid;
        grid-template-columns: 1fr 1fr;
        gap: 32px;
        margin-top: 18px;
      }
      .row > div {
        container-type: inline-size;
        min-width: 0;
      }
      .k {
        display: flex;
        align-items: center;
        gap: 10px;
        font-size: calc(18px * var(--af-fs, 1));
        color: var(--af-ink-2);
      }
      .k .ic {
        font-size: calc(22px * var(--af-fs, 1));
        color: var(--af-accent);
      }
      /* Zahl und Einheit in einer Zeile: kleiner, sobald der Wert nicht mehr in die Spalte passt (--n = Zeichen) */
      .v {
        font-size: min(72px, calc(100cqi / (var(--n, 4) * 0.75) * var(--af-wide, 1)));
        line-height: 1;
        margin-top: 10px;
        white-space: nowrap;
      }
      .src {
        font-size: calc(16px * var(--af-fs, 1));
        color: var(--af-ink-3);
        margin-top: 8px;
        line-height: 1.5;
      }
      .bar {
        position: relative;
        height: var(--af-bar-h, 8px);
        border-radius: var(--af-bar-radius, 4px);
        background: var(--af-line);
        margin-top: 26px;
        overflow: hidden;
        -webkit-mask-image: var(--af-bar-mask, none);
        mask-image: var(--af-bar-mask, none);
      }
      .bar i {
        position: absolute;
        left: 0;
        top: 0;
        bottom: 0;
        border-radius: 4px;
        background: var(--af-accent);
      }
      /* Haus mit Solardach: nimmt nur den Platz, der unter den Zahlen übrig ist */
      .house {
        flex: 1 1 0;
        min-height: 0;
        max-height: 300px;
        margin-top: 14px;
        container-type: size;
      }
      .house svg {
        display: block;
        width: 100%;
        height: 100%;
      }
      @container (max-height: 100px) {
        .house svg {
          display: none;
        }
      }
      .share {
        font-size: calc(16px * var(--af-fs, 1));
        color: var(--af-ink-3);
        margin-top: 10px;
        display: flex;
        justify-content: space-between;
      }
    `];W("af-price",dt);W("af-power",pt);var tt={home:[150,100],solar:[150,-42],grid:[-26,100],battery:[150,242],car:[326,100]},et={home:40,solar:27,grid:27,battery:27,car:27},ae={solar:"right",battery:"right",grid:"below",car:"below"},Jt=10,Xt=17,Qt={solar:"var(--af-sun, #f2b441)",grid:"var(--af-cold, #7fb2e5)",battery:"var(--af-good, #6fbf73)",car:"var(--af-accent)",home:"var(--af-ink)"},te={solar:"solar",grid:"pylon",battery:"battery",car:"car",home:"home"},se=(u,e)=>[Math.min(u[0],e[0]),Math.min(u[1],e[1]),Math.max(u[2],e[2]),Math.max(u[3],e[3])],ee=u=>{let[e,t]=tt[u],a=et[u],s=[e-a,t-a,e+a,t+a];return u==="home"?s:se(s,ae[u]==="right"?[e+a,t-22,e+a+78,t+22]:[e-44,t+a,e+44,t+a+40])},fe=u=>{let e=u.reduce((a,s)=>se(a,ee(s)),ee("home")),t=6;return[e[0]-t,e[1]-t,e[2]-e[0]+2*t,e[3]-e[1]+2*t]},ht=class extends V{watched(){let e=this.options;return[e.solar,e.grid,e.battery,e.battery_soc,e.home,e.car]}power(e,t){let a=I(this.hass,e);if(a==null)return null;let s=S(this.hass,e)?.attributes.unit_of_measurement==="kW";return a*(s?1e3:1)*(t?-1:1)}render(){let e=this.options,t=this.power(e.solar),a=this.power(e.grid,e.grid_invert),s=this.power(e.battery,e.battery_invert),r=this.power(e.car),i=e.home?this.power(e.home):Math.max(0,(t??0)+(a??0)+(s??0)-Math.max(0,r??0)),c=I(this.hass,e.battery_soc),o=!!this.ctx&&!this.lively||!!window.matchMedia?.("(prefers-reduced-motion: reduce)").matches,h=[["solar",e.solar?t:void 0],["grid",e.grid?a:void 0],["battery",e.battery?s:void 0],["car",e.car?r==null?null:-r:void 0]].filter(([,b])=>b!==void 0),l=b=>b==null||Math.abs(b)<Jt?"idle":b>0?"in":"out",[p,v,g,m]=fe(h.map(([b])=>b)),w=b=>`left:${(tt[b][0]-p)/g*100}%;top:${(tt[b][1]-v)/m*100}%`,y=Math.max(1,...h.map(([,b])=>Math.abs(b??0))),[k,B]=tt.home,Y=h.map(([b,M])=>{let[P,E]=tt[b],Z=l(M),x=Math.hypot(P-k,E-B),[F,J]=[(P-k)/x,(E-B)/x],[rt,X]=[et.home+11,et[b]+6],ot=[P-F*X,E-J*X],lt=[k+F*rt,B+J*rt],[bt,wt,xt,yt]=Z==="out"?[...lt,...ot]:[...ot,...lt],$t=`M${bt} ${wt}L${xt} ${yt}`,Nt=Math.max(.55,3.2/(1+Math.abs(M??0)/900)),de=Math.atan2(yt-wt,xt-bt)*180/Math.PI,pe=Z==="idle"?f:o?D`<path class="arrow" d="M-5 -6L4 0L-5 6" transform="translate(${(bt+xt)/2} ${(wt+yt)/2}) rotate(${de})"></path>`:D`<path class="halo" d=${$t} style="--d:${Nt.toFixed(2)}s"></path><path class="dot" d=${$t} style="--d:${Nt.toFixed(2)}s"></path>`;return D`<g class="flow ${b} ${Z}" style="--c:${Qt[b]}"><path class="line" d=${$t}></path>${pe}</g>`}),vt=(b,M)=>b==="grid"?M==="in"?n("Bezug"):M==="out"?n("Einspeisung"):n("Netz"):b==="battery"?M==="in"?n("Entladen"):M==="out"?n("Laden"):n("Akku"):b==="solar"?n("Sonne"):n("Auto"),G=([b,M])=>{let P=l(M),E=b==="battery"&&c!=null?d`<div class="soc num">${$(c,0)} %</div>`:f;return d`<div
        class="n ${b} ${P==="idle"?"idle":"on"}"
        style="${w(b)};--c:${Qt[b]};--r:${et[b]};--g:${(Math.abs(M??0)/y).toFixed(2)}"
      >
        ${b==="solar"?Et(M??0):b==="battery"&&c!=null?Bt(c,c<11):R(te[b])}
        <div class="t ${ae[b]}"><div class="name">${vt(b,P)}</div><div class="w num">${A(M==null?null:Math.abs(M))}</div>${E}</div>
      </div>`},C=e.solar||e.battery?Math.max(0,t??0)+Math.max(0,s??0):null,j=C!=null&&i!=null&&i>0?Math.min(1,C/i):null;return d`<div class="label">${e.label??n("Energiefluss")}</div>
      <div class="area">
        <div class="box ${o?"still":""}" style="--ar:${(g/m).toFixed(4)};--vw:${g.toFixed(2)}">
          <svg viewBox="${p} ${v} ${g} ${m}" preserveAspectRatio="none" aria-hidden="true">${Y}</svg>
          ${h.map(G)}
          <div class="n home ${i!=null&&i>=Jt?"on":"idle"}" style="${w("home")};--c:var(--af-line);--r:${et.home};--g:0.5">
            ${j!=null?d`<div class="ring" style="--p:${j.toFixed(3)}"></div>`:f}
            ${R(te.home)}
            <div class="w num">${A(i)}</div>
            ${j!=null?d`<div class="share">${$(j*100,0)} % ${n("selbst")}</div>`:f}
          </div>
        </div>
      </div>`}};ht.styles=[N,_`
      :host {
        display: flex;
        flex-direction: column;
      }
      .area {
        flex: 1;
        min-height: 0;
        container-type: size;
        display: flex;
      }
      /* Kasten im Seitenverhältnis des Ausschnitts: SVG und Knoten (in %) liegen deckungsgleich; --u = eine Einheit */
      .box {
        position: relative;
        width: min(100cqw, calc(100cqh * var(--ar)));
        aspect-ratio: var(--ar);
        margin: auto;
        container-type: inline-size;
        --u: calc(100cqw / var(--vw));
      }
      svg {
        position: absolute;
        inset: 0;
        width: 100%;
        height: 100%;
        overflow: visible;
      }
      .line {
        fill: none;
        stroke: var(--c);
        stroke-width: 3.5;
        stroke-linecap: round;
        opacity: 0.3;
      }
      .idle .line {
        stroke: var(--af-line);
        opacity: 1;
        stroke-dasharray: 1 7;
      }
      .dot,
      .halo {
        fill: none;
        stroke: var(--c);
        stroke-linecap: round;
        stroke-dasharray: 0 ${Xt};
        animation: af-flow var(--d, 2s) linear infinite;
      }
      .dot {
        stroke-width: 6.5;
      }
      .halo {
        stroke-width: 12;
        opacity: 0.16;
      }
      .arrow {
        fill: none;
        stroke: var(--c);
        stroke-width: 3;
        stroke-linecap: round;
        stroke-linejoin: round;
      }
      @keyframes af-flow {
        to {
          stroke-dashoffset: -${Xt};
        }
      }
      /* Knoten: getönte Fläche, Ring, und bei Leistung ein Leuchten, das langsam atmet */
      .n {
        position: absolute;
        transform: translate(-50%, -50%);
        width: calc(var(--u) * var(--r) * 2);
        aspect-ratio: 1;
        border-radius: 50%;
        border: calc(var(--u) * 2.2) solid var(--c);
        box-sizing: border-box;
        color: var(--c);
      }
      .n::before,
      .n::after {
        content: "";
        position: absolute;
        inset: calc(var(--u) * -2.2);
        border-radius: 50%;
        pointer-events: none;
      }
      .n::before {
        background: var(--c);
        opacity: 0.13;
      }
      .n.on::after {
        box-shadow: 0 0 calc(var(--u) * 18) calc(var(--u) * 2) var(--c);
        opacity: calc(0.18 + var(--g, 0) * 0.32);
      }
      .n.idle {
        opacity: 0.55;
      }
      .n > .ic {
        position: absolute;
        inset: 0;
        margin: auto;
        width: 46%;
        height: 46%;
      }
      @media (prefers-reduced-motion: no-preference) {
        .box:not(.still) .n.on::after {
          animation: af-glow 3.6s ease-in-out infinite alternate;
        }
      }
      @media (prefers-reduced-motion: reduce) {
        .dot,
        .halo {
          animation: none;
        }
      }
      @keyframes af-glow {
        from {
          transform: scale(0.96);
        }
        to {
          transform: scale(1.08);
        }
      }
      /* Haus: Symbol oben, Verbrauch groß in der Mitte, Ring = Anteil aus eigener Kraft */
      .home {
        display: flex;
        flex-direction: column;
        align-items: center;
        justify-content: center;
        color: var(--af-ink);
      }
      .home > .ic {
        position: static;
        margin: 0;
        width: 30%;
        height: 30%;
        color: var(--af-ink-2);
      }
      .home .w {
        font-size: calc(var(--u) * 15);
        line-height: 1.05;
      }
      .home .share {
        font-size: calc(var(--u) * 7.5);
        color: var(--af-ink-3);
        white-space: nowrap;
      }
      .ring {
        position: absolute;
        inset: calc(var(--u) * -7.5);
        border-radius: 50%;
        background: conic-gradient(var(--af-sun, #f2b441) calc(var(--p) * 1turn), var(--af-line) 0);
        -webkit-mask: radial-gradient(farthest-side, transparent calc(100% - var(--u) * 3), #000 calc(100% - var(--u) * 3 + 0.5px));
        mask: radial-gradient(farthest-side, transparent calc(100% - var(--u) * 3), #000 calc(100% - var(--u) * 3 + 0.5px));
      }
      /* Werte neben dem Kreis */
      .t {
        position: absolute;
        white-space: nowrap;
        color: var(--af-ink);
        line-height: 1.1;
      }
      .t.right {
        left: calc(100% + var(--u) * 7);
        top: 50%;
        transform: translateY(-50%);
      }
      .t.below {
        left: 50%;
        top: calc(100% + var(--u) * 5);
        transform: translateX(-50%);
        text-align: center;
      }
      .name {
        font-size: calc(var(--u) * 8.5);
        color: var(--af-ink-3);
        letter-spacing: 0.02em;
      }
      .t .w {
        font-size: calc(var(--u) * 15);
      }
      .soc {
        font-size: calc(var(--u) * 8.5);
        color: var(--af-ink-2);
      }
    `];W("af-energyflow",ht);var me=u=>u.toLocaleDateString(Q(),{weekday:"short"}).replace(".",""),at=class extends O{constructor(){super(...arguments);this.times=[];this.history=[];this.loadedFor="";this.loadedAt=0}watched(){return[this.options.visits]}willUpdate(){let t=S(this.hass,this.options.visits)?.state??"";this.hass&&this.options.visits&&(t!==this.loadedFor||Date.now()-this.loadedAt>30*6e4)&&(this.loadedFor=t,this.loadedAt=Date.now(),this.load())}async load(){let t=this.hass,a=this.options.visits,s=Number(this.options.days??7);try{let i=(await t.callWS({type:"history/history_during_period",start_time:L(new Date).toISOString(),entity_ids:[a],minimal_response:!0,no_attributes:!0}))[a]??[],c=[],o=NaN;for(let h of i){let l=parseFloat(h.s),p=(h.lc??h.lu??0)*1e3;Number.isFinite(l)&&Number.isFinite(o)&&l>o&&p&&c.push(new Date(p)),Number.isFinite(l)&&(o=l)}this.times=c}catch{}try{let r=H(new Date,1-s),i=await t.callWS({type:"recorder/statistics_during_period",statistic_ids:[a],period:"day",start_time:r.toISOString(),types:["change"]});this.history=(i[a]??[]).map(c=>({day:new Date(c.start),count:Math.max(0,Math.round(c.change??0))}))}catch{this.history=[]}}render(){let t=this.options,a=S(this.hass,t.visits),s=a?Math.round(parseFloat(a.state)):NaN,r=this.times.at(-1),i=p=>L(p).getTime()===L(new Date).getTime(),c=this.history.map(p=>i(p.day)&&Number.isFinite(s)?{...p,count:s}:p),o=Math.max(1,...c.map(p=>p.count)),h=c.filter(p=>!i(p.day)),l=h.length?h.reduce((p,v)=>p+v.count,0)/h.length:NaN;return d`<div class="wrap">
      <div class="left">
        <div class="head">${R(t.icon??"cat")}<span>${t.name??n("Haustier")}</span></div>
        <div class="big display num">${Number.isFinite(s)?d`${s}<span style="font-size:.4em">×</span>`:"\u2013"}</div>
        <div class="unit">${t.unit??n("Besuche heute")}</div>
        ${r?d`<div class="last">${n("zuletzt {time}",{time:T(r)})} · ${Pt(r)}</div>`:f}
        ${this.times.length?d`<div class="times">${this.times.map(p=>d`<span class="num">${T(p)}</span>`)}</div>`:f}
      </div>
      ${c.length>1?d`<div class="chart">
            <div class="label">${t.label??n("Letzte Tage")}</div>
            <div class="bars">
              ${c.map((p,v)=>d`<div class="bar ${i(p.day)?"today":""}">
                  <b class="num">${p.count}</b>
                  <i class="grow-y" style="height:${Math.max(4,p.count/o*150)}px;--af-j:${(v/c.length).toFixed(3)}"></i>
                  <span>${me(p.day)}</span>
                </div>`)}
            </div>
            ${Number.isFinite(l)?d`<div class="avg">${n("\xD8 {n} pro Tag",{n:$(l,1)})}</div>`:f}
          </div>`:f}
    </div>`}};at.properties={...V.properties,times:{state:!0},history:{state:!0}},at.styles=[N,_`
      :host {
        container-type: size;
      }
      .wrap {
        display: flex;
        flex-wrap: wrap;
        gap: 40px 72px;
        align-items: flex-end;
        height: 100%;
        align-content: center;
      }
      .left {
        min-width: 340px;
      }
      .head {
        display: flex;
        align-items: center;
        gap: 14px;
        font-size: 30px;
      }
      .head .ic {
        font-size: 40px;
        color: var(--af-accent);
      }
      .big {
        font-size: min(46cqh, 240px);
        line-height: 0.9;
        margin-top: 18px;
      }
      .unit {
        font-size: calc(24px * var(--af-fs, 1));
        color: var(--af-ink-2);
        margin-top: 10px;
      }
      .last {
        font-size: calc(19px * var(--af-fs, 1));
        color: var(--af-ink-3);
        margin-top: 8px;
      }
      .times {
        display: flex;
        flex-wrap: wrap;
        gap: 8px;
        margin-top: 22px;
      }
      .times span {
        padding: 6px 12px;
        border-radius: 999px;
        background: var(--af-surface);
        border: 1px solid var(--af-line);
        font-size: calc(17px * var(--af-fs, 1));
      }
      .chart {
        flex: 1;
        min-width: 360px;
      }
      .bars {
        display: flex;
        align-items: flex-end;
        gap: 14px;
        height: 220px;
        margin-top: 16px;
      }
      .bar {
        flex: 1;
        display: flex;
        flex-direction: column;
        align-items: center;
        justify-content: flex-end;
        gap: 8px;
        height: 100%;
      }
      .bar i {
        width: 100%;
        max-width: 48px;
        border-radius: 10px 10px 4px 4px;
        background: var(--af-accent-soft);
        border: 1px solid var(--af-line);
      }
      .bar.today i {
        background: var(--af-accent);
      }
      .bar b {
        font-weight: 500;
        font-size: calc(18px * var(--af-fs, 1));
      }
      .bar span {
        font-size: calc(16px * var(--af-fs, 1));
        color: var(--af-ink-3);
      }
      .avg {
        font-size: calc(17px * var(--af-fs, 1));
        color: var(--af-ink-3);
        margin-top: 14px;
      }
    `];var ge=u=>u==="Wh"?.001:u==="MWh"?1e3:1,ve=(u,e,t,a=1)=>{let s=Array(t?7:24).fill(null);for(let r of u){if(r.change==null)continue;let i=new Date(r.start),c=t?Math.round((L(i).getTime()-e.getTime())/864e5):L(i).getTime()===e.getTime()?i.getHours():-1;c>=0&&c<s.length&&(s[c]=(s[c]??0)+Math.max(0,r.change)*a)}return s},be=u=>{let e=u.filter(t=>t!=null&&Number.isFinite(t));return e.length>=3?e.reduce((t,a)=>t+a,0)/e.length:null},we=(u,e)=>u==="same"?"":u==="up"===e?"down":"up",ne=u=>/solar|sun/.test(u.icon??""),ie=u=>{let e=u?.config?.currency;if(!e||e==="EUR")return"\u20AC";try{return new Intl.NumberFormat(Q(),{style:"currency",currency:e,currencyDisplay:"narrowSymbol"}).formatToParts(0).find(t=>t.type==="currency").value}catch{return e}},re=(u,e)=>{if(e==null||e<.05)return null;let t=Math.round((u-e)/e*100);return{dir:Math.abs(t)<5?"same":t>0?"up":"down",pct:Math.abs(t)}},xe=u=>{let e=-1;u.forEach((a,s)=>a!=null&&(e<0||a>(u[e]??0))&&(e=s));let t=u.slice(0,6).filter(a=>a!=null);return{peak:e>=0&&(u[e]??0)>0?{hour:e,kwh:u[e]}:null,base:t.length>=3?Math.min(...t)*1e3:null,total:u.reduce((a,s)=>a+(s??0),0)}},Dt={units:{energy:"kWh",volume:"m\xB3"}},ye=(u,e,t,a=!0,s=()=>!1)=>{let r=l=>t[l]?.entity?[{type:l,stat_energy_from:t[l].entity,stat_cost:t[l].cost}]:[],i=At(u).filter(l=>t.energy?.includes(l.type==="gas"||l.type==="water"?l.type:"power")&&!r(l.type).length);i.push(...r("gas"),...r("water"));let c=(l,p,v,g,m={},w="stat_energy_from")=>{let y=i.filter(k=>k.type===l&&k[w]);return y.length?[{name:p,icon:v,unit:g,entity:y[0][w],ids:y.map(k=>k[w]),costs:m.fed?[]:y.flatMap(k=>k.stat_cost??e[k[w]]??[]),...m}]:[]},o=i.find(l=>l.type==="gas")?.stat_energy_from,h=o&&s(o)?1:t.gas?.kwh;return[{label:n("Strom"),battery:i.some(l=>l.type==="battery"),rows:[...c("grid",n("Aus dem Netz"),"pylon","kWh"),...c("solar",n("Solar"),"solar","kWh"),...c("grid",n("Eingespeist"),"plug","kWh",{fed:!0,hide_zero:!0},"stat_energy_to")]},{label:n("Gas"),rows:c("gas",n("Verbrauch"),"flame",h?"kWh":a?"m\xB3":"ft\xB3",{price:t.gas?.price,per:h||1,factor:h||(a?1:35.3147)})},{label:n("Wasser"),rows:c("water",n("Verbrauch"),"drop",a?"L":"gal",{price:t.water?.price,per:1,factor:a?1e3:264.172,decimals:0})}].filter(l=>l.rows.length)},st=class extends O{constructor(){super(...arguments);this.values={};this.hours=null;this.key="";this.profileReq=0;this.loadReq=0}get week(){return this.options.period==="week"}get offset(){let t=new Date().getHours()>=Number(this.options.switch_hour??18);return this.week?new Date().getDay()===0&&t?0:-1:t?0:-1}get start(){let t=L(new Date);return this.week?H(t,-((t.getDay()+6)%7)+this.offset*7):H(t,this.offset)}willUpdate(){let t=`${L(new Date).getTime()}|${this.offset}|${this.week}|${Math.floor(Date.now()/9e5)}|${JSON.stringify([this.options.groups,this.options.energy,this.options.gas,this.options.water])}`;this.hass&&t!==this.key&&(this.key=t,this.load())}async sources(){let t=this.options,a=t.groups??[];if(!t.energy?.length&&!t.gas?.entity&&!t.water?.entity)return a;let s=(g,m)=>t.energy?.length?this.hass.callWS(g).catch(()=>m):m,[r,i]=await Promise.all([s({type:"energy/get_prefs"},{}),s({type:"energy/info"},{})]),c=r.energy_sources??[],o={},l=[t.gas?.entity,...c.filter(g=>g.type==="gas").map(g=>g.stat_energy_from)].filter(g=>!!g).filter(g=>!(o[g]=S(this.hass,g)?.attributes.unit_of_measurement));if(l.length)for(let g of await this.hass.callWS({type:"recorder/get_statistics_metadata",statistic_ids:l}).catch(()=>[]))o[g.statistic_id]=g.statistics_unit_of_measurement;let p=a.length?t.energy?.filter(g=>g!=="power"):t.energy,v=ye(c,i.cost_sensors??{},{...t,energy:p},this.hass.config?.unit_system?.volume!=="gal",g=>/(Wh|J|cal)$/.test(String(o[g]??"")));return[...a,...v]}async stat(t,a,s={}){try{let i=(await this.hass.callWS({type:"recorder/statistic_during_period",statistic_id:t,calendar:{period:this.week?"week":"day",offset:this.offset},types:[a],...s}))[a];return typeof i=="number"&&Number.isFinite(i)?i:null}catch{return null}}async averages(t,a={}){if(!t.length||this.options.compare===!1)return{};try{let s=this.start,r=await this.hass.callWS({type:"recorder/statistics_during_period",statistic_ids:t,period:this.week?"week":"day",start_time:H(s,this.week?-28:-7).toISOString(),end_time:s.toISOString(),types:["change"],...a});return Object.fromEntries(t.map(i=>[i,be((r[i]??[]).filter(c=>c.start<s.getTime()).map(c=>c.change??null))]))}catch{return{}}}async profile(t){let a=this.options.profile,s=++this.profileReq,r=o=>a?.entity?[]:t.flatMap(h=>h.rows??[]).find(h=>h.ids&&h.icon===o)?.ids??[],i=a?.entity?[a.entity]:r("pylon"),c=a?.solar?[a.solar]:r("solar");if(!i.length)return void(this.hours=null);try{let o=this.start,h=this.week?7:24,l=[...i,...c],p=await this.hass.callWS({type:"recorder/statistics_during_period",statistic_ids:l,period:this.week?"day":"hour",start_time:o.toISOString(),end_time:H(o,this.week?7:1).toISOString(),types:["change"],...a?.entity?{}:Dt});if(s!==this.profileReq)return;let v=g=>g.map(m=>ve(p[m]??[],o,this.week,a?.entity?ge(S(this.hass,m)?.attributes.unit_of_measurement):1)).reduce((m,w)=>m.map((y,k)=>y==null&&w[k]==null?null:(y??0)+(w[k]??0)),Array(h).fill(null));this.hours={use:v(i),solar:v(c)}}catch{s===this.profileReq&&(this.hours=null)}}async load(){let t=++this.loadReq,a=await this.sources();if(t!==this.loadReq)return;let s=a.flatMap(o=>o.rows??[]);this.profile(a);let[r,i]=await Promise.all([this.averages([...new Set(s.filter(o=>!o.ids&&(o.type??"change")==="change").map(o=>o.entity))]),this.averages([...new Set(s.flatMap(o=>o.ids??[]))],Dt)]),c=await Promise.all(s.map(async o=>{if(o.ids)return[`${o.entity}|${o.cost??""}`,await this.meters(o,i)];let h=await this.stat(o.entity,o.type??"change"),l=o.cost?await this.stat(o.cost,"change"):h!=null&&o.price!=null?h*o.price:null;return[`${o.entity}|${o.cost??""}`,{value:h,cost:l,avg:r[o.entity]??null}]}));t===this.loadReq&&(this.groups=a,this.values=Object.fromEntries(c))}async meters(t,a){let s=h=>h.some(l=>l!=null)?h.reduce((l,p)=>l+(p??0),0):null,r=t.factor??1,[i,c]=await Promise.all([Promise.all(t.ids.map(h=>this.stat(h,"change",Dt))).then(s),Promise.all((t.costs??[]).map(h=>this.stat(h,"change"))).then(s)]),o=t.ids.map(h=>a[h]??null);return{value:i==null?null:i*r,cost:c??(i!=null&&t.price!=null?i*(t.per??1)*t.price:null),avg:o.includes(null)?null:s(o)*r}}compare(t,a,s){if(this.offset===0)return f;let r=re(t,a);if(!r)return f;let i=r.dir==="same"?n("wie im \xD8"):r.dir==="up"?n("\u25B2 {n} % \xFCber \xD8",{n:r.pct}):n("\u25BC {n} % unter \xD8",{n:r.pct});return d`<span class="vs ${we(r.dir,s)}">${i}</span>`}solarShare({rows:t,battery:a}){if(a)return f;let s=t.find(ne),r=t.find(l=>l!==s&&(l.type??"change")==="change"&&this.unitOf(l)===(s?this.unitOf(s):""));if(!s||!r)return f;let i=t.find(l=>l.fed),c=Math.max(0,(this.values[`${s.entity}|${s.cost??""}`]?.value??0)-((i&&this.values[`${i.entity}|`]?.value)??0)),o=this.values[`${r.entity}|${r.cost??""}`]?.value??0;if(c<=.01||o+c<=0)return f;let h=Math.round(c/(o+c)*100);return d`<div class="share">
      <div class="sbar"><i style="width:${h}%"></i></div>
      <span>${n("{name} deckte {n} % vom Verbrauch",{name:s.name,n:h})}</span>
    </div>`}hero(t){let a=t?.rows[0],s=a&&this.values[`${a.entity}|${a.cost??""}`];if(!a||s?.value==null)return f;let r=this.offset===0?null:re(s.value,s.avg),i=`${$(s.value,Math.abs(s.value)>=100?0:1)} ${this.unitOf(a)}`,c=this.week?this.offset<0?n("Letzte Woche"):n("Diese Woche"):this.offset<0?n("Gestern"):n("Heute bis jetzt"),o=r?r.dir==="same"?n("so viel wie sonst"):r.dir==="up"?n("{n} % mehr als sonst",{n:r.pct}):n("{n} % weniger als sonst",{n:r.pct}):"",h=s.cost!=null&&s.cost>.004?`${$(s.cost,2)} ${ie(this.hass)}`:"";return d`<div class="hero display num ${this.ctx?.far?"far":""}">${c} ${i}${o||h||a.ids?d`<small class=${r?.dir??""}>${[a.ids&&t.label,o,h].filter(Boolean).join(" \xB7 ")}</small>`:f}</div>`}renderProfile(){let t=this.hours;if(!t||!t.use.some(l=>l!=null))return f;let a=this.week,s=xe(t.use),r=Math.max(.01,...t.use.map(l=>l??0),...t.solar.map(l=>l??0)),i=this.offset<0?99:a?(new Date().getDay()+6)%7:new Date().getHours(),c=(l,p)=>H(this.start,l).toLocaleDateString(Q(),{weekday:p}),o=t.use.filter(l=>l!=null),h=t.solar.some(l=>(l??0)>.005);return d`<div class="profile">
      <div class="phead">
        <div class="label">${a?n("Welcher Tag wie viel Strom"):n("Wann wie viel Strom")}</div>
        <div class="facts">
          ${s.peak?d`<span><b>${n("Spitze")}</b> ${a?c(s.peak.hour,"long"):n("{from}\u2013{to} Uhr",{from:s.peak.hour,to:s.peak.hour+1})} · ${$(s.peak.kwh,a?1:2)} kWh</span>`:f}
          ${a&&o.length?d`<span><b>${n("\xD8 pro Tag")}</b> ${$(o.reduce((l,p)=>l+p,0)/o.length,1)} kWh</span>`:f}
          ${!a&&s.base!=null?d`<span><b>${n("Grundlast nachts")}</b> ≈ ${$(s.base,0)} W</span>`:f}
          ${h?d`<span class="leg"><i class="k use"></i>${n("Netz")}<i class="k sol"></i>${n("PV")}</span>`:f}
        </div>
      </div>
      <div class="hours" style="grid-template-columns:repeat(${t.use.length},1fr)">
        ${t.use.map((l,p)=>{let v=t.solar[p]??0,g=(p/t.use.length).toFixed(3);return d`<div class="h ${p===s.peak?.hour?"peak":""} ${p>i||!a&&p===i?"later":""}">
            <div class="stack">
              ${v>.005?d`<i class="sol grow-y" style="height:${v/r*100}%;--af-j:${g}"></i>`:f}
              <i class="use grow-y" style="height:${Math.max(l?2:0,(l??0)/r*100)}%;--af-j:${g}"></i>
            </div>
            <span>${a?c(p,"short"):p%3===0?p:""}</span>
          </div>`})}
      </div>
    </div>`}unitOf(t){return t.unit??S(this.hass,t.entity)?.attributes.unit_of_measurement??""}render(){let t=this.options,a=this.start,s=(c,o)=>c.toLocaleDateString(Q(),o),r=this.week?this.offset<0?n("Letzte Woche, {from} \u2013 {to}",{from:s(a,{day:"numeric",month:"numeric"}),to:s(H(a,6),{day:"numeric",month:"long"})}):n("Diese Woche bis jetzt"):this.offset<0?n("Gestern, {date}",{date:s(a,{weekday:"long",day:"numeric",month:"long"})}):n("Heute bis jetzt"),i=(this.groups??[]).map(c=>({...c,rows:(c.rows??[]).filter(o=>{let h=this.values[`${o.entity}|${o.cost??""}`];return h&&h.value!=null&&!(o.hide_zero&&Math.abs(h.value)<.05)})})).filter(c=>c.rows.length);return d`<div class="bal"><div class="label">${t.label??n("Energie-Bilanz")} · ${r}</div>
      ${this.hero(i[0])}
      ${this.ctx?.far?f:i.length?d`<div class="groups">
            ${i.map(c=>d`<div class="group">
                <div class="label">${c.label}</div>
                ${c.rows.map(o=>{let h=this.values[`${o.entity}|${o.cost??""}`],l=this.unitOf(o),p=h.value,v=o.decimals??(Math.abs(p)>=100?0:Math.abs(p)>=10?1:2);return d`<div class="row">
                    ${R(o.icon??"charge")}
                    <span class="name">${o.name}</span>
                    <span class="val display num"
                      >${$(p,v)}<small>${l}</small>${h.cost!=null&&h.cost>.004?d`<span class="cost">${$(h.cost,2)} ${ie(this.hass)}</span>`:f}${this.compare(p,h.avg,ne(o)||!!o.fed)}</span
                    >
                  </div>`})}
                ${this.solarShare(c)}
              </div>`)}
          </div>`:d`<div class="calm">${t.energy?.length&&this.groups?.length===0?n("Im Energie-Dashboard von Home Assistant ist daf\xFCr noch nichts eingetragen."):n("Noch keine Werte f\xFCr diesen Tag.")}</div>`}
      ${this.renderProfile()}</div>`}};st.properties={...V.properties,values:{state:!0},hours:{state:!0}},st.styles=[N,_`
      /* Spalte über die ganze Kachel: der Stundenverlauf nimmt den Rest der Höhe */
      .bal {
        height: 100%;
        display: flex;
        flex-direction: column;
      }
      :host {
        container-type: inline-size;
      }
      /* Ein Satz vorn: wie viel, und ist das viel? */
      .hero {
        font-size: calc(52px * var(--af-fs, 1));
        line-height: 1.08;
        margin-top: calc(14px * var(--af-dense, 1));
        text-wrap: balance;
      }
      .hero.far {
        font-size: min(96px, 9cqw);
      }
      .hero small {
        display: block;
        font-family: var(--af-sans);
        font-weight: 400;
        letter-spacing: 0;
        font-size: max(24px, 0.5em);
        margin-top: 8px;
        color: var(--af-ink-2);
      }
      .hero small.up {
        color: var(--af-warn, var(--af-alert));
      }
      .hero small.down {
        color: var(--af-good-text);
      }
      /* zwei Spalten und ungerade viele Karten: die letzte über die ganze Breite */
      @container (min-width: 622px) and (max-width: 943px) {
        .group:last-child:nth-child(odd) {
          grid-column: 1 / -1;
        }
      }
      .groups {
        display: grid;
        grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
        gap: 22px;
        margin-top: max(12px, calc(22px * var(--af-dense, 1)));
      }
      .group {
        background: var(--af-card, var(--af-surface));
        border: var(--af-card-border, 1px solid var(--af-line));
        border-top: var(--af-card-rule, var(--af-card-border, 1px solid var(--af-line)));
        border-radius: var(--af-card-radius, 32px);
        backdrop-filter: var(--af-card-filter, none);
        -webkit-backdrop-filter: var(--af-card-filter, none);
        box-shadow: var(--af-card-shadow, none);
        padding: max(16px, calc(26px * var(--af-dense, 1))) max(20px, calc(30px * var(--af-dense, 1)));
      }
      /* passen Name und Wert nicht nebeneinander, rutscht der Wert in die nächste Zeile */
      .row {
        display: flex;
        flex-wrap: wrap;
        align-items: baseline;
        gap: 14px;
        margin-top: calc(18px * var(--af-dense, 1));
      }
      .row .ic {
        font-size: calc(24px * var(--af-fs, 1));
        color: var(--af-accent);
        /* auf der Zeile des Namens, nicht mittig neben Wert, Kosten und Vergleich */
        transform: translateY(0.2em);
      }
      .name {
        flex: 1;
        overflow-wrap: break-word;
        font-size: calc(19px * var(--af-fs, 1));
        color: var(--af-ink-2);
      }
      .val {
        flex: none;
        margin-left: auto;
        font-size: min(34px, calc(34px * var(--af-fs, 1)));
        text-align: right;
      }
      .val small {
        font-size: calc(18px * var(--af-fs, 1));
        color: var(--af-ink-3);
        margin-left: 4px;
      }
      .val small,
      .cost,
      .vs {
        font-weight: 400;
        letter-spacing: 0;
      }
      .cost {
        display: block;
        font-size: calc(17px * var(--af-fs, 1));
        color: var(--af-ink-2);
        margin-top: 2px;
      }
      .calm {
        color: var(--af-ink-3);
        font-size: calc(18px * var(--af-fs, 1));
        margin-top: 14px;
      }
      .vs {
        display: block;
        font-family: var(--af-sans);
        font-size: calc(17px * var(--af-fs, 1));
        color: var(--af-ink-3);
        margin-top: 2px;
      }
      .vs.up {
        color: var(--af-warn, var(--af-alert));
      }
      .vs.down {
        color: var(--af-good-text);
      }
      .share {
        margin-top: 18px;
        font-size: calc(16px * var(--af-fs, 1));
        color: var(--af-ink-2);
      }
      .sbar {
        height: 6px;
        border-radius: 3px;
        background: var(--af-line);
        overflow: hidden;
        margin-bottom: 8px;
      }
      .sbar i {
        display: block;
        height: 100%;
        border-radius: 3px;
        background: var(--af-good);
      }
      /* Stundenverlauf füllt den Rest der Kachel */
      .profile {
        flex: 1;
        min-height: 150px;
        display: flex;
        flex-direction: column;
        margin-top: max(12px, calc(22px * var(--af-dense, 1)));
        background: var(--af-card, var(--af-surface));
        border: var(--af-card-border, 1px solid var(--af-line));
        border-radius: var(--af-card-radius, 32px);
        backdrop-filter: var(--af-card-filter, none);
        -webkit-backdrop-filter: var(--af-card-filter, none);
        box-shadow: var(--af-card-shadow, none);
        padding: max(14px, calc(22px * var(--af-dense, 1))) 30px 16px;
      }
      .phead {
        display: flex;
        align-items: baseline;
        justify-content: space-between;
        gap: 20px;
        flex-wrap: wrap;
      }
      .facts {
        display: flex;
        gap: 26px;
        flex-wrap: wrap;
        font-size: calc(17px * var(--af-fs, 1));
        color: var(--af-ink-2);
      }
      .facts b {
        font-weight: 500;
        color: var(--af-ink-3);
        margin-right: 4px;
      }
      .leg {
        display: inline-flex;
        align-items: center;
        gap: 6px;
        color: var(--af-ink-3);
      }
      .k {
        width: 10px;
        height: 10px;
        border-radius: 3px;
        margin-left: 8px;
      }
      .k.use,
      .h .use {
        background: var(--af-bar-fill, var(--af-accent));
      }
      .k.sol,
      .h .sol {
        background: var(--af-good);
      }
      .hours {
        flex: 1;
        display: grid;
        grid-template-columns: repeat(24, 1fr);
        gap: 5px;
        margin-top: calc(24px * var(--af-dense, 1));
        min-height: 0;
      }
      .h {
        display: flex;
        flex-direction: column;
        min-height: 0;
      }
      .stack {
        flex: 1;
        position: relative;
        min-height: 0;
      }
      .stack i {
        position: absolute;
        left: 0;
        right: 0;
        bottom: 0;
        border-radius: 4px 4px 2px 2px;
        transform-origin: bottom;
      }
      .h .use {
        opacity: 0.55;
      }
      /* PV als schmaler Balken davor – man sieht, wann sie den Verbrauch deckt */
      .h .sol {
        left: 22%;
        right: 22%;
        opacity: 0.9;
        z-index: 1;
      }
      /* die Spitze in der Akzentfarbe – auch wenn der Stil die Balken neutral füllt */
      .h.peak .use {
        opacity: 1;
        background: var(--af-accent);
      }
      .h.later .use {
        opacity: 0.15;
      }
      .h span {
        text-align: left;
        font-size: calc(18px * var(--af-fs, 1));
        color: var(--af-ink-3);
        height: 1.4em;
        margin-top: 4px;
      }
    `];var oe=u=>u.replace(/([\\;,:"])/g,"\\$1"),ut=class extends V{render(){let e=this.options,t=e.label===!1?f:d`<div class="label">${e.label??n("G\xE4ste-WLAN")}</div>`;if(e.image)return d`<div class="wrap">
        ${t}
        <div class="tile"><div class="qrimg" role="img" aria-label="QR-Code" style=${`background-image:${Ft(String(e.image))}`}></div></div>
        ${e.ssid?d`<div class="ssid display">${e.ssid}</div>`:f}
        <div class="hint">${e.hint??n("Handy-Kamera auf den Code halten")}</div>
      </div>`;if(!e.ssid)return d`<div class="wrap">${t}<div class="hint">${n("Netzname und Passwort im Studio eintragen.")}</div></div>`;let a=e.encryption??(e.password?"WPA":"nopass"),s=`WIFI:T:${a};S:${oe(String(e.ssid))};${a==="nopass"?"":`P:${oe(String(e.password??""))};`}${e.hidden?"H:true;":""};`;return d`<div class="wrap">
      ${t}
      <div class="tile">${Vt(s)}</div>
      <div class="ssid display">${e.ssid}</div>
      ${e.show_password&&e.password?d`<div class="pass num">${n("Passwort")}: ${e.password}</div>`:f}
      <div class="hint">${e.hint??n("Handy-Kamera auf den Code halten")}</div>
    </div>`}};ut.styles=[N,_`
      :host {
        container-type: size;
      }
      .wrap {
        height: 100%;
        display: flex;
        flex-direction: column;
        align-items: center;
        justify-content: center;
        gap: 22px;
        text-align: center;
      }
      .tile {
        background: #fff;
        border-radius: 28px;
        padding: 22px;
        box-shadow: var(--af-shadow);
      }
      svg,
      .qrimg {
        display: block;
        width: min(62cqh, 80cqw);
        height: min(62cqh, 80cqw);
      }
      /* Fertiges QR-Bild als Hintergrund: bleibt quadratisch, egal wie der Kasten ausfällt */
      .qrimg {
        background: center / contain no-repeat;
        image-rendering: pixelated;
      }
      .ssid {
        font-size: 30px;
      }
      .hint {
        font-size: calc(18px * var(--af-fs, 1));
        color: var(--af-ink-3);
      }
      .pass {
        font-size: calc(19px * var(--af-fs, 1));
        color: var(--af-ink-2);
      }
    `];var $e=(u,e)=>{let t=S(u,e),a=t?parseFloat(t.state):NaN;if(!t||!Number.isFinite(a))return null;let s=String(t.attributes.unit_of_measurement??"min");return s==="h"?a*60:s==="s"?a/60:s==="d"?a*1440:a},ke=u=>u>=60?`${Math.floor(u/60)}:${String(Math.round(u%60)).padStart(2,"0")} h`:`${Math.round(u)} min`,ft=class extends O{watched(){let e=this.options;return[e.title,e.progress,e.remaining,e.end,e.layer,e.layers,e.status,...(e.temps??[]).map(t=>t.entity)]}render(){let e=this.options,t=h=>{let l=S(this.hass,h);return l&&l.state!=="unknown"&&l.state!=="unavailable"?l.state:void 0},a=parseFloat(t(e.progress)??""),s=$e(this.hass,e.remaining),r=t(e.end),i=r?new Date(r):null,c=[];s!=null&&s>0&&c.push([n("Noch"),ke(s)]),i&&!isNaN(i.getTime())&&c.push([n("Fertig um"),T(i)]),t(e.layer)&&t(e.layers)&&c.push([n("Schicht"),`${t(e.layer)} / ${t(e.layers)}`]);for(let h of e.temps??[]){let l=parseFloat(t(h.entity)??"");Number.isFinite(l)&&c.push([h.name,`${$(l,0)}\xB0`])}t(e.status)&&c.push([n("Status"),String(t(e.status))]);let o=e.picture==="printer"||e.picture!==!1&&!!(e.layer||e.layers);return d`<div class="label">${e.label??n("Auftrag")}</div>
      ${t(e.title)?d`<div class="title display">${t(e.title)}</div>`:f}
      ${Number.isFinite(a)?d`<div class="top"><div class="pct display num">${$(a,0)}<small>%</small></div>${o?Lt(a,a<100&&!/paus|idle|finish|fail|fertig|abgebrochen|offline/i.test(String(t(e.status)??""))):f}</div>
            <div class="bar"><i style="width:${Math.max(0,Math.min(100,a))}%"></i></div>`:f}
      <div class="rows">${c.map(([h,l])=>d`<div class="r"><span>${h}</span><span class="num">${l}</span></div>`)}</div>`}};ft.styles=[N,_`
      .title {
        font-size: 32px;
        line-height: 1.12;
        margin-top: 12px;
        display: -webkit-box;
        -webkit-line-clamp: 2;
        -webkit-box-orient: vertical;
        overflow: hidden;
      }
      .pct {
        font-size: 96px;
        line-height: 1;
        margin-top: 22px;
      }
      .pct small {
        font-size: 0.4em;
        color: var(--af-ink-3);
      }
      .top {
        display: flex;
        align-items: flex-end;
        justify-content: space-between;
        gap: 12px;
      }
      .sc-print {
        flex: 0 1 132px;
        min-width: 0;
        height: 124px;
        color: var(--af-ink-2);
      }
      .bar {
        height: 8px;
        border-radius: 4px;
        background: var(--af-line);
        overflow: hidden;
        margin-top: 16px;
      }
      .bar i {
        display: block;
        height: 100%;
        background: var(--af-accent);
        border-radius: 4px;
        transition: width 1s var(--af-ease, ease);
      }
      .rows {
        margin-top: 22px;
        display: grid;
        gap: 12px;
      }
      .r {
        display: flex;
        justify-content: space-between;
        font-size: calc(19px * var(--af-fs, 1));
      }
      .r span:first-child {
        color: var(--af-ink-3);
      }
    `];W("af-pet",at);W("af-balance",st);W("af-qr",ut);W("af-job",ft);var le={temperature:"thermo",humidity:"drop",energy:"plug",open:"window"},ce=u=>({temperature:u.above?n("w\xE4rmer als sonst"):n("k\xE4lter als sonst"),humidity:u.above?n("feuchter als sonst"):n("trockener als sonst"),energy:n("braucht heute mehr als sonst"),open:n("ungew\xF6hnlich lange offen")})[u.items[0].kind],Rt=(u,e)=>u.kind==="open"?ct(e*6e4):`${$(e,u.kind==="humidity"?0:1)} ${u.unit??""}`.trim(),mt=class extends O{constructor(){super(...arguments);this.grows=!0}shouldUpdate(){return!0}chart(t){let a=(t.band??[]).flatMap((l,p)=>l?[[p,...l]]:[]),s=t.today??[];if(a.length<6||s.length<2)return f;let r=[...a.flatMap(([,l,p])=>[l,p]),...s.map(([,l])=>l)],i=Math.min(...r),c=Math.max(...r)-i||1,o=l=>(l/24*240).toFixed(1),h=l=>(55-(l-i)/c*50).toFixed(1);return D`<svg class="day" viewBox="0 0 240 58" preserveAspectRatio="none" aria-hidden="true">
      <polygon class="band" points="${a.map(([l,,p])=>`${o(l)},${h(p)}`).join(" ")} ${[...a].reverse().map(([l,p])=>`${o(l)},${h(p)}`).join(" ")}"></polygon>
      <polyline class="line" points=${s.map(([l,p])=>`${o(l)},${h(p)}`).join(" ")}></polyline>
    </svg>`}row(t){let[a]=t.items;if(t.items.length>1){let r=t.items.reduce((i,c)=>i+c.value-c.usual,0)/t.items.length;return d`<div class="row">
        ${R(le[a.kind])}
        <div>
          <div class="a">${n("In {n} R\xE4umen {text}",{n:t.items.length,text:ce(t)})}</div>
          <div class="b">${t.items.map(i=>i.area).join(", ")}</div>
        </div>
        <div class="v display num">${r>0?"+":"\u2212"}${Rt(a,Math.abs(r))}<small>${n("im Schnitt")}</small></div>
      </div>`}let s=this.chart(a);return d`<div class="row ${s===f?"":"lined"}">
      ${R(le[a.kind])}
      <div>
        <div class="a">${a.name??a.area}</div>
        <div class="b">${ce(t)}</div>
      </div>
      ${s}
      <div class="v display num">${Rt(a,a.value)}<small>${a.usual?n(a.kind==="open"?"sonst h\xF6chstens {n}":"sonst etwa {n}",{n:Rt(a,a.usual)}):n("sonst fast nie")}</small></div>
    </div>`}render(){let t=this.options,a=t.label===!1?f:d`<div class="label">${t.label??n("Heute ist etwas anders")}</div>`,s=Mt(this.hass,"unusual",()=>this.requestUpdate()),r=(c,o,h=f)=>d`${a}<div class="quiet">${h}<div><div class="a display">${c}</div><div class="b">${o}</div></div></div>`;if(!s)return r(n("Einen Moment"),n("Der Verlauf wird gelesen."));if(!s.checked)return r(n("Lernt noch, was normal ist"),n("Daf\xFCr braucht Home Assistant etwa zehn Tage Verlauf."));let i=Yt(s.items);return i.length?d`${a}${i.slice(0,Number(t.max??4)).map(c=>this.row(c))}`:r(t.calm_text||n("Alles wie immer"),n("{n} Werte verglichen, nichts Auff\xE4lliges.",{n:s.checked}),Ht())}};mt.styles=[N,_`
      .label {
        margin-bottom: 10px;
      }
      .row {
        display: grid;
        grid-template-columns: auto minmax(0, 1fr) auto;
        align-items: center;
        gap: 6px 22px;
        padding: calc(16px * var(--af-dense, 1)) 0;
        border-top: 1px solid var(--af-line);
      }
      .row:first-of-type {
        border-top: 0;
      }
      .row > .ic {
        font-size: 34px;
        color: var(--af-accent);
      }
      .a {
        font-size: calc(28px * var(--af-fs, 1));
        line-height: 1.2;
      }
      .a::first-letter {
        text-transform: uppercase;
      }
      .b {
        font-size: calc(20px * var(--af-fs, 1));
        color: var(--af-ink-2);
        margin-top: 4px;
      }
      .v {
        font-size: calc(44px * var(--af-fs, 1));
        line-height: 1;
        text-align: right;
        white-space: nowrap;
      }
      .v small {
        display: block;
        font-family: var(--af-sans);
        font-size: calc(17px * var(--af-fs, 1));
        letter-spacing: 0;
        color: var(--af-ink-3);
        margin-top: 8px;
      }
      .day {
        display: none;
        width: 100%;
        height: 58px;
        overflow: visible;
      }
      .band {
        fill: var(--af-ink);
        opacity: 0.1;
      }
      .line {
        fill: none;
        stroke: var(--af-accent);
        stroke-width: 3;
        stroke-linejoin: round;
        stroke-linecap: round;
        vector-effect: non-scaling-stroke;
      }
      .quiet {
        display: flex;
        align-items: center;
        gap: 22px;
        margin-top: 12px;
      }
      .quiet .ic,
      .quiet svg {
        font-size: 52px;
        color: var(--af-good);
        flex: none;
      }
      .quiet .a {
        font-size: calc(38px * var(--af-fs, 1));
      }
      :host {
        container-type: inline-size;
      }
      @container (min-width: 680px) {
        .row.lined {
          grid-template-columns: auto minmax(0, 1fr) minmax(0, 0.9fr) auto;
        }
        .day {
          display: block;
        }
      }
    `];var q=36e5,U={at:0,watts:new Map},ze=(u,e)=>{U.loading||Date.now()-U.at<q/2||(U.loading=!0,u.callWS({type:"energy/solar_forecast"}).then(t=>{U.watts=new Map;for(let{wh_hours:a}of Object.values(t??{}))for(let[s,r]of Object.entries(a??{})){let i=Math.floor(new Date(s).getTime()/q)*q;U.watts.set(i,(U.watts.get(i)??0)+r)}}).catch(()=>{}).finally(()=>{U.at=Date.now(),U.loading=!1,e()}))},nt=u=>U.watts.get(Math.floor(u/q)*q)??0,gt=class extends O{shouldUpdate(){return!0}items(){return(this.options.items??[]).filter(e=>e.power||e.minutes&&e.kwh)}tariff(e){if(Number(e.price)>0)return()=>Number(e.price);let t=Object.values(z.homes),a=e.home?z.homes[e.home]:t.length===1?t[0]:void 0;if(!a?.length)return;let s=a.map(i=>i.start.getTime()),r=s.length>1?s[1]-s[0]:q;return i=>a[Math.floor((i-s[0])/r)]?.price}band(e,t,a){let s=Date.now(),r=m=>(m-s)/(24*q)*1e3,i=Array.from({length:25},(m,w)=>Math.floor(s/q)*q+w*q),o=[...i.map(t).filter(m=>m!==void 0)].sort((m,w)=>m-w),h=!o.length||o[o.length-1]-o[0]<.01,l=m=>o[Math.floor((o.length-1)*m)],p=Math.max(...i.map(nt),400),v=m=>Math.max(0,Math.min(1e3,r(m))),g=i.filter(m=>new Date(m).getHours()%6===0&&r(m)>100&&r(m)<965);return d`<div class="plan"><span class="hour" style="left:0">${n("jetzt")}</span>${g.map(m=>d`<span class="hour num" style="left:${(r(m)/10).toFixed(1)}%">${T(new Date(m))}</span>`)}
      ${D`<svg class="day" viewBox="0 0 1000 76" preserveAspectRatio="none" aria-hidden="true">
      ${e.sun?i.map(m=>nt(m)>0?D`<rect class="sun" x=${v(m)} y=${46-nt(m)/p*44} width=${Math.max(0,v(m+q)-v(m))} height=${nt(m)/p*44}></rect>`:f):f}
      ${i.map(m=>{let w=t(m);if(w===void 0)return f;let y=h?"mid":w<=l(1/3)?"low":w>=l(2/3)?"high":"mid";return D`<rect class=${y} x=${v(m)+1} y="50" width=${Math.max(0,v(m+q)-v(m)-2)} height="5"></rect>`})}
      <rect class="run" x=${v(a.start.getTime())} y="26" width=${Math.max(6,v(a.end.getTime())-v(a.start.getTime()))} height="20" rx="4"></rect>
    </svg>`}</div>`}unit(e,t){let a=Number(e.minutes)>0&&Number(e.kwh)>0,s=a?{minutes:Number(e.minutes),kwh:Number(e.kwh)}:t?.minutes&&t.kwh?{minutes:Number(e.minutes)||t.minutes,kwh:Number(e.kwh)||t.kwh,shape:t.shape}:void 0,r=It(e),i=d`<div class="pic">${r?jt(r,!1):R(e.icon||"plug")}</div>`,c=(y,k,B=f,Y=!0)=>d`<div class="unit">
      <div class="head">${i}<div class="when display num ${Y?"word":""}">${y}</div>
        <div class="say"><div class="name">${e.name}</div>${k}</div>
      </div>${B}</div>`,o=e.running?S(this.hass,e.running):void 0;if(o?.state==="on"){let y=Ot(o.last_changed),k=y&&s?new Date(y.getTime()+s.minutes*6e4):void 0,B=k&&k.getTime()<Date.now();return c(n("l\xE4uft"),d`<div class="line">${k?B?n("sollte gleich fertig sein"):d`${n("fertig etwa")} <b class="num">${T(k)}</b>`:f}</div>`)}if(!s)return c("\u2013",d`<div class="line">${t?n("Noch kein Lauf beobachtet. Sobald es einmal gelaufen ist, steht hier die beste Zeit."):n("Der Verlauf wird gelesen.")}</div>`);let h=this.tariff(e);if(!h)return c("\u2013",d`<div class="line">${z.error&&!e.price?n("Gerade kein Strompreis verf\xFCgbar."):n("Der Tarif fehlt: im Studio einen festen Preis oder das Tibber-Zuhause eintragen.")}</div>`);let l=Number(this.options.base??200),p=Zt(s,{now:Date.now(),price:h,sun:e.sun?y=>nt(y)-l:void 0,hours:[Number(this.options.from??7),Number(this.options.to??22)]});if(!p)return c("\u2013",d`<div class="line">${n("In der erlaubten Zeit passt kein Lauf. Die Uhrzeiten stehen im Studio.")}</div>`);let v=p.start.getTime()-Date.now()<15*6e4,g=Tt(p.start)===1,m=p.first-p.cost,w=a?n("dauert {n}",{n:ct(s.minutes*6e4)}):n("dauert meist {n}",{n:ct(s.minutes*6e4)});return c(v?n("jetzt"):T(p.start),d`<div class="line">${g?`${n("morgen")} \xB7 `:f}${n("fertig um")} <b class="num">${T(p.end)}</b> · ${w}</div>
        <div class="line">${p.sun>=.2?d`${R("solar")}${n("{n} % aus eigener Sonne",{n:$(p.sun*100,0)})} · `:f}${p.same?d`${n("etwa")} <b class="num">${K(p.cost,0)}</b>, ${n("egal wann")}`:d`${n("etwa")} <b class="num">${K(p.cost,0)}</b>, ${n("{n} weniger als jetzt",{n:K(m,0)})}`}</div>`,this.band(e,h,p),v)}render(){let e=this.items(),t=this.options.label===!1?f:d`<div class="label">${this.options.label??n("Beste Startzeit")}</div>`;if(!e.length)return d`${t}<div class="muted">${n("Noch kein Ger\xE4t eingetragen")}</div>`;let a=()=>this.requestUpdate();this.hass&&e.some(i=>!i.price)&&Date.now()-z.at>15*6e4&&_t(this.hass).then(a),this.hass&&e.some(i=>i.sun)&&ze(this.hass,a);let s=[...new Set(e.flatMap(i=>i.power?[i.power]:[]))],r=s.length?Mt(this.hass,"runs",a,s):{};return d`${t}<div class="units">${e.map(i=>this.unit(i,r&&i.power?r[i.power]??{runs:0}:void 0))}</div>`}};gt.styles=[N,_`
      :host {
        display: flex;
        flex-direction: column;
      }
      .units {
        flex: 1;
        min-height: 0;
        display: grid;
        grid-auto-rows: minmax(0, 1fr);
        margin-top: 8px;
      }
      .unit {
        container-type: size;
        border-top: 1px solid var(--af-line);
        display: flex;
        flex-direction: column;
        justify-content: center;
        gap: min(18px, 5cqh);
        min-height: 0;
      }
      .unit:first-child {
        border-top: 0;
      }
      .head {
        display: grid;
        grid-template-columns: auto auto minmax(0, 1fr);
        align-items: center;
        gap: 4px min(32px, 3cqw);
      }
      .pic {
        width: min(104px, 40cqh);
        height: min(104px, 40cqh);
        color: var(--af-ink-2);
      }
      .pic svg {
        stroke-width: 1;
      }
      .pic svg,
      .pic .ic {
        width: 100%;
        height: 100%;
        font-size: min(84px, 34cqh);
      }
      .when {
        --time: min(calc(112px * var(--af-fs, 1)), 42cqh, calc(17cqw * var(--af-wide, 1)));
        font-size: var(--time);
        line-height: 0.95;
        white-space: nowrap;
      }
      /* unsichtbar gleich breit in jeder Zeile: die Texte daneben beginnen untereinander, auch bei „läuft“ */
      .when::after {
        content: "00:00";
        display: block;
        height: 0;
        overflow: hidden;
        visibility: hidden;
        font-size: var(--time);
      }
      .when.word {
        font-size: min(calc(76px * var(--af-fs, 1)), 30cqh, calc(9cqw * var(--af-wide, 1)));
      }
      .name {
        font-size: min(calc(26px * var(--af-fs, 1)), 13cqh);
        font-weight: 500;
      }
      .line {
        font-size: min(calc(21px * var(--af-fs, 1)), 11cqh);
        line-height: 1.35;
        color: var(--af-ink-2);
      }
      .line b {
        color: var(--af-ink);
        font-weight: 500;
      }
      .line .ic {
        color: var(--af-accent);
        margin-right: 0.35em;
        vertical-align: -0.15em;
      }
      .plan {
        position: relative;
        padding-bottom: calc(28px * var(--af-fs, 1));
      }
      .day {
        display: block;
        width: 100%;
        height: min(76px, 24cqh);
        overflow: visible;
      }
      .hour {
        position: absolute;
        bottom: 0;
        transform: translateX(-50%);
        font-size: calc(18px * var(--af-fs, 1));
        line-height: 1.2;
        color: var(--af-ink-3);
      }
      .hour:first-of-type {
        transform: none;
      }
      .sun {
        fill: var(--af-accent);
        opacity: 0.28;
      }
      .low {
        fill: var(--af-good);
        opacity: 0.55;
      }
      .mid {
        fill: var(--af-ink-3);
        opacity: 0.35;
      }
      .high {
        fill: var(--af-ink-3);
        opacity: 0.7;
      }
      .run {
        fill: var(--af-accent);
      }
      .muted {
        color: var(--af-ink-3);
        font-size: calc(20px * var(--af-fs, 1));
        margin-top: 14px;
      }
      @container (max-width: 760px) {
        .head {
          grid-template-columns: auto minmax(0, 1fr);
        }
        .head > .say {
          grid-column: 1 / -1;
        }
      }
      @container (max-height: 170px) {
        .plan {
          display: none;
        }
      }
    `];W("af-unusual",mt);W("af-best-start",gt);var Se=new Set(["papier","eink","terminal","roehre","nachtwache"]),Me=5*6e4,_e={warmth:d`<i class="ramp"></i>`,sun:D`<svg viewBox="0 0 22 16" aria-hidden="true"><path d="M2 16V9h4v7zm8 0V1h4v15zm8 0V6h4v10z"/></svg>`,power:D`<svg class="down" viewBox="0 0 22 16" aria-hidden="true"><path d="M2 0v7h4V0zm8 0v15h4V0zm8 0v10h4V0z"/></svg>`},it=class extends O{constructor(){super(...arguments);this.failed=!1;this.asked="";this.askedAt=0;this.drawn=[];this.again=0}connectedCallback(){super.connectedCallback(),!(typeof ResizeObserver>"u")&&(this.box=new ResizeObserver(()=>this.requestUpdate()),this.box.observe(this))}disconnectedCallback(){super.disconnectedCallback(),this.box?.disconnect(),clearTimeout(this.again),this.drawn=[]}get shape(){let t=this.options.shape;return t==="ring"||t==="stripes"?t:this.offsetWidth&&this.offsetWidth<this.offsetHeight*1.25?"ring":"stripes"}willUpdate(t){if(super.willUpdate(t),!this.hass)return;let a=this.options,s=JSON.stringify([new Date(Date.now()-15*6e4).toDateString(),a.span,a.parts,a.temperature,a.sun,a.power]);s===this.asked&&!(this.failed&&Date.now()-this.askedAt>Me)||(this.asked=s,this.askedAt=Date.now(),Kt(this.hass,a).then(r=>s===this.asked&&(this.data=r,this.failed=!1),()=>s===this.asked&&(this.failed=!0)))}render(){let t=this.options,a=this.data,s=t.label===!1?f:d`<div class="label">${t.label??n("Unser Jahr")}</div>`;if(!a)return d`${s}${this.failed?d`<p class="calm">${n("Die Statistik von Home Assistant ist gerade nicht erreichbar.")}</p>`:f}`;let r=Gt(a,t.facts==="records",this.hass?.config?.unit_system?.temperature==="\xB0F");if(!r.length)return d`${s}<p class="calm">${n("Noch keine Werte. W\xE4hl im Studio einen Temperatursensor oder richte in Home Assistant das Energie-Dashboard ein.")}</p>`;let i=this.shape;this.setAttribute("shape",i),this.toggleAttribute("wide",this.offsetWidth>this.offsetHeight*1.25);let c=r.map(o=>o.text).join(", ");return d`<header>
        <div>${s}${i==="stripes"?d`<b class="yr">${St(a)}</b>`:f}</div>
        ${t.facts===!1||this.ctx?.far?f:d`<ul>${r.map(o=>d`<li>${_e[o.part]}<span>${o.text}</span></li>`)}</ul>`}
      </header>
      <div class="pic ${i==="stripes"?"chart-reveal":"show"}"><canvas role="img" aria-label="${n("Unser Jahr")} ${St(a)}: ${c}"></canvas></div>`}updated(t){super.updated(t),this.draw(),clearTimeout(this.again),this.again=window.setTimeout(()=>this.draw(),2200)}draw(){let t=this.renderRoot.querySelector("canvas"),a=this.data;if(!t||!a)return;let s=getComputedStyle(this),r=(w,y)=>s.getPropertyValue(w).trim()||y,i=t.parentElement,c=Math.min(3,(this.getBoundingClientRect().width||1)/(this.offsetWidth||1)*(window.devicePixelRatio||1))||1,[o,h]=[Math.round(i.clientWidth*c),Math.round(i.clientHeight*c)];if(o<8||h<8)return;let l=this.options.colors,p={ink:r("--af-ink","#fff"),faint:r("--af-ink-3","#888"),accent:r("--af-accent","#f4b14a"),sans:r("--af-sans","sans-serif"),display:r("--af-display","sans-serif"),weight:r("--af-clock-weight","400"),own:l==="style"||l!=="warmth"&&(!!this.ctx?.night||Se.has(this.ctx?.theme??"")),size:Math.max(17,Math.min(24,i.clientWidth/46))*(parseFloat(r("--af-fs","1"))||1)*c};this.toggleAttribute("own",!!p.own);let v=this.shape,g=[a,o,h,v,JSON.stringify(p)];if(g.every((w,y)=>w===this.drawn[y]))return;this.drawn=g;let m=()=>{t.width=o,t.height=h;let w=t.getContext("2d");w&&Ct(w,o,h,a,p,v)};m(),document.fonts?.load(`${p.weight} 40px ${p.display}`).then(w=>w.length&&this.drawn===g&&m(),()=>{})}};it.properties={...V.properties,data:{state:!0},failed:{state:!0}},it.styles=[N,_`
      :host {
        display: flex;
        flex-direction: column;
        gap: calc(18px * var(--af-dense, 1));
        height: 100%;
      }
      header {
        display: flex;
        flex-wrap: wrap;
        align-items: flex-end;
        justify-content: space-between;
        gap: 10px 40px;
      }
      .yr {
        display: block;
        font-family: var(--af-display);
        font-weight: var(--af-clock-weight, 400);
        font-size: calc(64px * var(--af-fs, 1));
        line-height: 1;
        letter-spacing: -0.02em;
        margin-top: 8px;
      }
      ul {
        list-style: none;
        margin: 0;
        padding: 0;
        display: flex;
        flex-wrap: wrap;
        gap: 6px 32px;
      }
      li {
        display: flex;
        align-items: center;
        gap: 12px;
        font-size: calc(20px * var(--af-fs, 1));
        color: var(--af-ink-2);
      }
      li svg,
      .ramp {
        flex: none;
        width: 26px;
        height: 18px;
        fill: var(--af-ink-2);
      }
      li svg.down {
        opacity: 0.55;
      }
      .ramp {
        height: 12px;
        border-radius: 2px;
        background: linear-gradient(90deg, #4d7fae, #8ab5aa, #d9c674, #e2974a, #b83e2e);
      }
      :host([own]) .ramp {
        background: linear-gradient(90deg, var(--af-ink-3), var(--af-accent));
      }
      .pic {
        flex: 1;
        min-height: 0;
        overflow: hidden;
      }
      .pic.show {
        animation: af-show calc(1.4s * var(--af-tempo, 1)) ease both;
        animation-delay: var(--af-motion-wait);
      }
      canvas {
        display: block;
        width: 100%;
        height: 100%;
      }
      .calm {
        margin: 0;
        font-size: calc(24px * var(--af-fs, 1));
        color: var(--af-ink-2);
        max-width: 34em;
      }
      /* Ring auf breiter Fläche: das Bild links, die Worte daneben */
      :host([shape="ring"][wide]) {
        flex-direction: row-reverse;
        align-items: center;
        gap: 40px;
      }
      :host([shape="ring"][wide]) .pic {
        align-self: stretch;
      }
      :host([shape="ring"][wide]) header {
        flex-direction: column;
        align-items: flex-start;
        gap: 22px;
        max-width: 34%;
      }
      :host([shape="ring"][wide]) ul {
        flex-direction: column;
        gap: 14px;
      }
    `];W("af-year",it);
