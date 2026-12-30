import{l as R,m as C,n as V,o as K,p as P,q as _}from"./chunk-LQ6Y6JUO.js";import{a as F}from"./chunk-6QN6V7U7.js";import{g as w}from"./chunk-NZKHKBJW.js";import{ca as B,da as q,ga as m,h as M,ra as A,sa as L,xa as k}from"./chunk-55Q64Y2L.js";import{a as T,g as u}from"./chunk-NGFWEYE5.js";import{e as b,f as a,j as c,oa as N,ra as f,ta as E}from"./chunk-T2ZRBMVZ.js";var Y=(l,d,e)=>{let t=[],i=[...d.values()],n=Math.min(e,l.length),r=l.filter(s=>!d.has(s.title));for(;t.length<n&&!(!r.length&&(d.clear(),r=l.filter(o=>!t.includes(o)),!r.length));){let s=r.reduce((o,h)=>i.lastIndexOf(h.source)<i.lastIndexOf(o.source)?h:o);r=r.filter(o=>o!==s),i.push(s.source),t.push(s)}return t},ee=(l,d)=>{let e=String(d??"").split(",").map(n=>n.trim()).filter(Boolean);if(!e.length)return l;let t=e.map(n=>n.replace(/[.*+?^${}()|[\]\\]/g,"\\$&")+(n.length>3?"":"(?![\\p{L}\\p{N}])")).join("|"),i=new RegExp(`(?:^|[^\\p{L}\\p{N}])(?:${t})`,"iu");return l.filter(n=>!i.test(`${n.title} ${n.summary??""}`))},S=new Map,W=l=>{let d=l.find(e=>e.dataset?.n!==void 0)?.dataset.n;return d===void 0?void 0:Number(d)},x=l=>l.icon?a`<img class="src-ico" src=${l.icon} alt="" loading="lazy" @error=${d=>d.target.hidden=!0} />`:c,j=b`
  .src-ico {
    height: 1.1em;
    width: 1.1em;
    object-fit: contain;
    border-radius: 0.22em;
    vertical-align: -0.2em;
    margin-right: 0.4em;
    background: #fff;
  }
`,ue=[["tagesschau","tagesschau (DE)"],["ntv","n-tv (DE)"],["spiegel","SPIEGEL (DE)"],["zdf","ZDFheute (DE)"],["dlf","Deutschlandfunk (DE)"],["zeit","ZEIT ONLINE (DE)"],["faz","FAZ (DE)"],["sz","S\xFCddeutsche Zeitung (DE)"],["heise","heise online (DE)"],["orf","ORF (AT)"],["srf","SRF News (CH)"],["bbc","BBC News (UK)"],["bbc_world","BBC World (UK)"],["guardian","The Guardian (UK)"],["sky","Sky News (UK)"],["npr","NPR (US)"],["nyt","New York Times (US)"],["abc_us","ABC News (US)"],["cbc","CBC News (CA)"],["abc_au","ABC News (AU)"],["aljazeera","Al Jazeera (EN)"],["dw_en","DW (EN)"],["nos","NOS (NL)"],["nunl","NU.nl (NL)"],["vrtnws","VRT NWS (BE)"],["lemonde","Le Monde (FR)"],["franceinfo","franceinfo (FR)"],["rfi","RFI (FR)"],["lefigaro","Le Figaro (FR)"]],te=[{id:"tagesschau100",show:"tagesschau in 100 Sekunden",lang:"de",feed:"tagesschau"},{id:"tagesschau20",show:"tagesschau 20 Uhr",lang:"de",feed:"tagesschau"},{id:"tagesthemen",show:"tagesthemen",lang:"de",feed:"tagesschau"},{id:"tagesschau24",show:"tagesschau24",lang:"de",kind:"live",feed:"tagesschau"},{id:"heute",show:"ZDF heute 19 Uhr",lang:"de",feed:"zdf"},{id:"heutejournal",show:"ZDF heute journal",lang:"de",feed:"zdf"},{id:"logo",show:"ZDF logo!",lang:"de",feed:"zdf"},{id:"srf",show:"SRF Tagesschau",lang:"de",feed:"srf"},{id:"dw",show:"DW News",lang:"en",kind:"live",feed:"dw_en"},{id:"france24_en",show:"France 24 English",lang:"en",kind:"live",feed:"guardian"},{id:"abc_world",show:"ABC World News Tonight",lang:"en",kind:"youtube",feed:"abc_us"},{id:"bbc",show:"BBC News",lang:"en",kind:"youtube",feed:"bbc"},{id:"democracynow",show:"Democracy Now!",lang:"en",feed:"npr"},{id:"france24",show:"France 24",lang:"fr",kind:"live",feed:"rfi"},{id:"franceinfo",show:"franceinfo",lang:"fr",kind:"youtube",feed:"franceinfo"},{id:"nos",show:"NOS",lang:"nl",kind:"youtube",feed:"nos"},{id:"rtlnieuws",show:"RTL Nieuws",lang:"nl",kind:"youtube",feed:"nunl"},{id:"vrtnws",show:"VRT NWS",lang:"nl",kind:"youtube",feed:"vrtnws"}],me=()=>({en:"dw",fr:"france24",nl:"nos"})[T()],U={de:["tagesschau","ntv","spiegel"],en:["bbc","guardian","npr"],nl:["nos","nunl","vrtnws"],fr:["lemonde","franceinfo","rfi"]},H=()=>U[T()]??U.en,y=10*6e4,z=new Map,O=(l,d,e=30)=>{let t=`${e}|${d.join("|")}`,i=z.get(t);if(i?.pending)return i.pending;if(i&&Date.now()-i.at<y)return Promise.resolve(i.items);let n=l.callWS({type:"ambiframe/news",feeds:d,limit:e}).then(r=>r.items??[]).catch(()=>i?.items??[]).then(r=>(z.set(t,{at:r.length?Date.now():Date.now()-y+6e4,items:r}),r));return z.set(t,{at:i?.at??0,items:i?.items??[],pending:n}),n},G=(l,d)=>{let e=(Array.isArray(l)?l:[]).map(t=>typeof t=="string"?t:t?.value).filter(t=>!!t);return e.length?e:d},ie=l=>new Promise(d=>{if(!l)return d();let e=new Image;e.onload=e.onerror=()=>d(),e.src=l}),Z=l=>{let d=0;for(let r of l)d=d*31+r.charCodeAt(0)|0;let e=Math.abs(d),t=e%2?1:-1,i=(e>>1)%3===0,n=[35,50,65][(e>>3)%3];return`--kb:${t};--ox:${n}%;--s0:${i?1.16:1.04};--s1:${i?1.04:1.16}`},g=class extends f{constructor(){super(...arguments);this.lead=[];this.items=[];this.allMuted=!1;this.idx=0;this.prevImage="";this.prevTransform="";this.feedsKey="";this.batch=[];this.batchKey="";this.seen=new Set;this.lane=new _({find:()=>{let e=this.renderRoot.querySelector(".tick"),t=e?.querySelector(".lane");return e&&t?{band:e,lane:t}:void 0},next:()=>{let e=this.tickerEntries();if(this.options.interleave&&e.length&&e.every(i=>this.seen.has(i.key))&&(this.nextBatch(),this.seen.clear(),e=this.tickerEntries()),!e.length)return;let t=this.options.tips&&this.seen.size?this.tips?.dueTip(Number(this.options.tips_every)||5):void 0;if(t){let i=this.tips.tipText(t);return this.tipAt=Date.now(),a`<span class="home tap" @click=${n=>this.openDetail(n,{title:u("Ambiframe-Tipp"),body:i})}>${M(26)}${u("Ambiframe-Tipp: {text}",{text:i})}</span><span class="sep">•</span>`}return q(e,this.seen,i=>i.key).tpl},speed:()=>Number(this.options.speed??45),hold:()=>this.hold,reset:()=>this.seen.clear()});this.tipAt=0}openDetail(e,t){t&&(e.stopPropagation(),this.dispatchEvent(new CustomEvent("af-ticker",{detail:t,bubbles:!0,composed:!0})))}bigView(e){let t=this.current;if(this.variant==="ticker"){let i=e.find(s=>s.dataset?.title)?.dataset.title,n=this.items.find(s=>s.title===i);if(!n)return;let r=t.includes(n)?t:[n,...t];return{items:r.map(s=>({item:s})),index:r.indexOf(n)}}return t.length?{items:t.map(i=>({item:i})),index:W(e)??(this.variant==="hero"?this.idx:0)}:void 0}get feeds(){return G(this.options.feeds,H())}get variant(){return this.options.variant??"hero"}get shown(){let e=`${this.variant}|${this.feedsKey}`;return S.has(e)||S.set(e,new Map),S.get(e)}markShown(e){for(let t of e)this.shown.delete(t.title),this.shown.set(t.title,t.source)}nextBatch(){this.batch=Y(this.pool,this.shown,this.max),this.variant!=="hero"&&this.markShown(this.batch)}get max(){return Number(this.options.max??{hero:8,list:4}[this.variant]??12)}get pool(){let e=this.variant==="hero"?this.items.filter(t=>t.image):[];return e.length?e:this.items}get current(){return this.options.interleave?this.batch:this.pool.slice(0,this.max)}connectedCallback(){super.connectedCallback(),this.refreshTimer=window.setInterval(()=>{this.load(!0)},y+5e3)}disconnectedCallback(){super.disconnectedCallback(),clearInterval(this.refreshTimer),clearTimeout(this.rotateTimer),Date.now()-this.tipAt<(this.hold||900/Number(this.options.speed??45))*1e3&&this.tips?.missedTip(),this.lane.stop()}shouldUpdate(e){return!(e.size===1&&e.has("hass"))||!this.items.length}willUpdate(e){this.options.tips&&!this.tips&&import("./i18n-tips-LTGHEOTJ.js").then(i=>this.tips=i,()=>{});let t=this.feeds.join("|");this.hass&&(t!==this.feedsKey||e.has("options"))&&(this.feedsKey=t,this.load())}async load(e=!1){if(!this.hass)return;let t=!!this.options.interleave,{mute:i}=this.options,n=await O(this.hass,this.feeds,t||i?100:30);if(!(!n.length&&this.items.length)){if(this.items=ee(n,i),this.allMuted=!!n.length&&!this.items.length,this.allMuted&&this.requestUpdate(),t){let r=`${this.variant}|${this.feedsKey}|${this.max}|${i??""}`;(r!==this.batchKey||!this.batch.length||this.variant==="list"&&e)&&(this.batchKey=r,this.idx=0,this.nextBatch())}this.idx>=this.current.length&&(this.idx=0),this.variant==="hero"&&(this.markShown(this.current.slice(this.idx,this.idx+1)),this.schedule())}}schedule(){clearTimeout(this.rotateTimer);let e=Math.max(5,Number(this.options.interval??14));this.rotateTimer=window.setTimeout(()=>{this.advance()},e*1e3)}async advance(){let e=this.current;if(e.length>1){let t=e[this.idx]?.image??"",i=(this.idx+1)%e.length;!i&&this.options.interleave&&(this.nextBatch(),e=this.batch),await ie(e[i].image);let n=this.renderRoot.querySelector(".img.cur");this.prevTransform=n?getComputedStyle(n).transform:"",this.prevImage=t,this.idx=i,this.markShown([e[i]])}this.schedule()}get hold(){return this.options.flow==="fade"?Number(this.options.interval)||8:0}tickerEntries(){let e=(s,o)=>s.map((h,$)=>({...h,at:this.options.weave?($+o)/s.length:o})),t=this.lead.map(s=>({key:`h|${B(s)}`,tpl:a`${K(s,!!s.detail,o=>this.openDetail(o,s.detail),"home")}<span class="sep">•</span>`})),{thumb:i,age:n}=this.options,r=this.current.map(s=>({key:`n|${s.title}`,tpl:a`<span class="story" data-title=${s.title}>${i&&s.image?a`<i class="pic" style="background-image:url(${JSON.stringify(s.image)})"></i>`:c}<b>${x(s)}${s.source}</b>${s.title}${n&&s.published?a`<small>${m(s.published)}</small>`:c}</span><span class="sep">•</span>`}));return[...e(t,0),...e(r,.5)].sort((s,o)=>s.at-o.at)}updated(){this.renderRoot.querySelector(".lane")&&this.lane.start()}render(){let e=this.variant;if(!this.items.length&&!(e==="ticker"&&this.lead.length))return a`<div class="calm">${this.options.empty_text??(this.allMuted?u("Alle Meldungen ausgeblendet"):u("Nachrichten werden geladen \u2026"))}</div>`;if(e==="ticker")return P(this.ctx,this.options.flow)?this.hold?a`<div class="tick"><div class="track lane fade"></div></div>`:matchMedia("(prefers-reduced-motion: reduce)").matches?a`<div class="tick"><div class="track">${this.tickerEntries().map(s=>s.tpl)}</div></div>`:a`<div class="tick"><div class="track lane"></div></div>`:c;if(e==="list"){let s=this.current;return a`${this.options.label===!1?c:a`<div class="label">${this.options.label??u("Nachrichten")}</div>`}
        <div class="rows">
          ${s.map((o,h)=>a`<div class="row" data-n=${h}>
              ${o.image?a`<div class="thumb" style="background-image:${k(o.image)}"></div>`:c}
              <div>
                <div class="rt">${o.title}</div>
                <div class="rm">${x(o)}${o.source}${o.published?` \xB7 ${m(o.published)}`:""}</div>
              </div>
            </div>`)}
        </div>`}let t=this.current,i=t[this.idx]??t[0],n=Math.max(5,Number(this.options.interval??14)),r=!!this.options.qr&&/^https?:\/\//.test(i.link);return a`<div class="hero ${r?"code":""}">
      ${this.prevImage?a`<div class="img" style="background-image:${k(this.prevImage)};${Z(this.prevImage)};transform:${this.prevTransform||"none"}"></div>`:c}
      ${i.image?w(i.image,a`<div class="img cur" style="background-image:${k(i.image)};--t:${n+2}s;${Z(i.image)}"></div>`):c}
      <div class="grad"></div>
      ${w(i.title,a`${r?a`<div class="qr">${F(i.link)}</div>`:c}<div class="txt">
          <div class="meta"><b>${x(i)}${i.source}</b>${i.published?` \xB7 ${m(i.published)}`:""}</div>
          <div class="title display">${i.title}</div>
          ${i.summary?a`<div class="sum">${i.summary}</div>`:c}
        </div>`)}
      ${t.length>1?a`<div class="dots">${t.map((s,o)=>a`<i class=${o===this.idx?"on":""}></i>`)}</div>`:c}
    </div>`}};g.properties={...f.properties,items:{state:!0},idx:{state:!0},lead:{attribute:!1}},g.styles=[N,j,b`
      :host {
        position: relative;
      }
      /* Großbild: Foto der Meldung, darüber Quelle, Schlagzeile und Anriss – Schrift immer hell */
      .hero {
        position: absolute;
        inset: 0;
        overflow: hidden;
        border-radius: var(--af-card-radius, 28px);
        background: #111;
        --af-ink: #fff;
        --af-ink-2: rgba(255, 255, 255, 0.8);
        --af-ink-3: rgba(255, 255, 255, 0.6);
        color: var(--af-ink);
      }
      /* Gesichter sitzen bei Pressefotos meist im oberen Drittel: Ausschnitt dort statt mittig, sonst halbe Köpfe */
      .img {
        position: absolute;
        inset: 0;
        background: #1a1a1a 50% 22% / cover no-repeat;
        transform-origin: var(--ox, 50%) 25%;
      }
      .img.cur {
        animation: news-in 1.4s var(--af-ease-soft, ease) backwards, drift var(--t, 16s) ease-in-out both;
      }
      @keyframes news-in {
        from {
          opacity: 0;
        }
      }
      /* Ken Burns: je Bild anders (Richtung über --kb), Zoom zum oberen Bildteil hin – der Kopf bleibt im Bild */
      @keyframes drift {
        from {
          transform: scale(var(--s0, 1.04)) translateX(calc(var(--kb, 1) * -1.5%));
        }
        to {
          transform: scale(var(--s1, 1.16)) translateX(calc(var(--kb, 1) * 1.5%));
        }
      }
      .grad {
        position: absolute;
        inset: 0;
        background: linear-gradient(to top, rgba(0, 0, 0, 0.86) 0%, rgba(0, 0, 0, 0.5) 34%, rgba(0, 0, 0, 0) 62%);
      }
      .txt {
        position: absolute;
        left: 44px;
        right: 44px;
        bottom: 40px;
        animation: text-in 1s var(--af-ease, ease) 0.3s backwards;
      }
      @keyframes text-in {
        from {
          opacity: 0;
          transform: translateY(10px);
        }
      }
      .meta {
        font-size: calc(16px * var(--af-fs, 1));
        letter-spacing: var(--af-label-track, 0.12em);
        text-transform: var(--af-label-case, uppercase);
        color: var(--af-ink-3);
        font-weight: 500;
      }
      .meta b {
        color: #fff;
        font-weight: 600;
      }
      .title {
        font-size: 50px;
        line-height: 1.08;
        margin-top: 12px;
        display: -webkit-box;
        -webkit-line-clamp: 3;
        -webkit-box-orient: vertical;
        overflow: hidden;
        text-wrap: balance;
      }
      .sum {
        font-size: calc(20px * var(--af-fs, 1));
        line-height: 1.45;
        color: var(--af-ink-2);
        margin-top: 14px;
        max-width: 900px;
        display: -webkit-box;
        -webkit-line-clamp: 2;
        -webkit-box-orient: vertical;
        overflow: hidden;
      }
      /* QR-Code zum Artikel: unten rechts, der Text macht Platz; in schmalen Kacheln oben links */
      .hero.code {
        container-type: size;
        --qr: clamp(112px, 22cqmin, 200px);
      }
      .qr {
        position: absolute;
        right: 44px;
        bottom: 40px;
        width: var(--qr);
        padding: 10px;
        box-sizing: border-box;
        border-radius: 12px;
        background: #fff;
        animation: news-in 1s var(--af-ease, ease) 0.3s backwards;
      }
      .qr svg {
        display: block;
        width: 100%;
      }
      .qr ~ .txt {
        right: calc(44px + var(--qr) + 32px);
      }
      @container (max-width: 640px) {
        .qr {
          right: auto;
          bottom: auto;
          left: 28px;
          top: 28px;
        }
        .qr ~ .txt {
          right: 44px;
        }
      }
      @container (max-width: 640px) and (max-height: 420px) {
        .qr {
          display: none;
        }
      }
      .dots {
        position: absolute;
        right: 44px;
        top: 34px;
        display: flex;
        gap: 6px;
      }
      .dots i {
        width: 6px;
        height: 6px;
        border-radius: 3px;
        background: rgba(255, 255, 255, 0.35);
        transition: width 0.6s var(--af-ease, ease), background 0.6s;
      }
      .dots i.on {
        width: 22px;
        background: #fff;
      }

      /* Liste */
      .rows {
        display: flex;
        flex-direction: column;
        gap: 18px;
        margin-top: 18px;
      }
      .row {
        display: flex;
        gap: 18px;
        align-items: center;
      }
      .thumb {
        width: 132px;
        height: 84px;
        flex: none;
        border-radius: 12px;
        background: var(--af-surface) center / cover no-repeat;
      }
      .rt {
        font-size: calc(20px * var(--af-fs, 1));
        line-height: 1.25;
        display: -webkit-box;
        -webkit-line-clamp: 2;
        -webkit-box-orient: vertical;
        overflow: hidden;
      }
      .rm {
        font-size: calc(16px * var(--af-fs, 1));
        color: var(--af-ink-3);
        margin-top: 4px;
      }

      /* Laufband */
      .tick {
        height: 100%;
        display: flex;
        align-items: center;
        overflow: hidden;
        -webkit-mask-image: linear-gradient(to right, transparent, #000 4%, #000 96%, transparent);
        mask-image: linear-gradient(to right, transparent, #000 4%, #000 96%, transparent);
      }
      .track {
        display: flex;
        white-space: nowrap;
        flex: none;
        will-change: transform;
        font-size: calc(21px * var(--af-fs, 1));
        color: var(--af-ink-2);
      }
      .track span {
        padding-right: 22px;
      }
      /* mehr Fläche zum Antippen, ohne dass sich etwas verschiebt */
      .track .story {
        padding-block: 10px;
        cursor: pointer;
      }
      .track b {
        color: var(--af-accent-text);
        font-weight: 500;
        margin-right: 10px;
      }
      .track .sep,
      .track small {
        color: var(--af-ink-3);
      }
      .track small {
        font-size: 0.88em;
        margin-left: 10px;
      }
      /* feste Maße: ein spät geladenes Bild verschiebt nichts */
      .track .pic {
        display: inline-block;
        width: 2.3em;
        height: 1.55em;
        margin-right: 10px;
        vertical-align: -0.46em;
        border-radius: 0.3em;
        background: var(--af-surface) 50% 25% / cover no-repeat;
      }
      /* Zeilen von Zuhause im gemischten Band: kräftiger als die Meldungen */
      .track .home {
        color: var(--af-ink);
        font-weight: 500;
      }
      .track .home .ic {
        color: var(--af-accent);
        margin-right: 8px;
      }
      /* wie im Laufband für Zuhause: Musik-Cover und Logo der Warnquelle */
      .track .home .tk-art,
      .track .home .tk-logo {
        display: inline-block;
        vertical-align: -0.3em;
        height: 1.3em;
        margin-right: 8px;
        border-radius: 0.2em;
      }
      .track .home .tk-art {
        width: 1.3em;
        background: var(--af-surface) center / cover no-repeat;
      }
      .track .home .tk-logo {
        width: auto;
        max-width: 2.6em;
        object-fit: contain;
      }
      /* Tipp zu Ambiframe: davor das Zeichen der Marke */
      .track .brand-mark {
        width: 1.5em;
        height: 1.5em;
        vertical-align: -0.42em;
        margin-right: 8px;
      }
      /* Warnungen (DWD, NINA) im gemischten Band: Warnfarbe, schwere fett */
      .track .home.warn,
      .track .home.bad,
      .track .home.warn .ic,
      .track .home.bad .ic {
        color: var(--af-alert);
      }
      .track .home.bad {
        font-weight: 700;
      }
      .track .home.tap {
        cursor: pointer;
      }
      .track .q {
        display: flex;
        align-items: center;
      }
      /* nacheinander: alte und neue Meldung liegen in derselben Zelle; der Rand hält den Text aus der weichen Kante heraus */
      .track.fade {
        flex: 1;
        min-width: 0;
        display: grid;
        grid-template-columns: 100%;
      }
      .track.fade .q {
        grid-area: 1 / 1;
        justify-self: center;
        padding: 0 5%;
      }
      .track.fade .q > span {
        padding-right: 0;
      }
      .track.fade .sep {
        display: none;
      }
      .calm {
        color: var(--af-ink-3);
        font-size: calc(18px * var(--af-fs, 1));
      }
      @media (prefers-reduced-motion: reduce) {
        .img.cur {
          animation: none;
        }
      }
    `];E("af-news",g);var v=class extends f{constructor(){super(...arguments);this.items=[];this.aliveAt=0;this.attempt=0;this.done=()=>{this.dispatchEvent(new CustomEvent("af-video-end",{bubbles:!0,composed:!0}))};this.onMeta=e=>{L(e);let t=e.target,i=C(t.src);i&&i<t.duration&&(t.currentTime=i)};this.onTime=e=>{let t=e.target;t instanceof HTMLVideoElement&&V(t.src,t.currentTime,t.duration),!(!this.options.until_end||R(t.duration)||Date.now()-this.aliveAt<1e4)&&(this.aliveAt=Date.now(),this.dispatchEvent(new CustomEvent("af-video-alive",{bubbles:!0,composed:!0})))};this.onError=()=>{this.options.until_end&&this.done(),clearTimeout(this.again),this.again=window.setTimeout(()=>{this.attempt++,this.requestUpdate()},3e4)}}connectedCallback(){super.connectedCallback(),this.timer=window.setInterval(()=>{this.refresh()},y)}disconnectedCallback(){super.disconnectedCallback(),clearInterval(this.timer),clearTimeout(this.again)}get preset(){return te.find(e=>e.id===(this.options.source??"tagesschau100"))}get name(){let e=this.preset;return e?e.id==="tagesschau100"?u("tagesschau in 100 Sekunden"):e.show:this.video?.name??""}bigView(e){let t=W(e);return t!==void 0?{type:"news",items:this.items.slice(0,Number(this.options.max??5)).map(i=>({item:i})),index:t}:this.video?.url||this.video?.ids?.length?{items:[{video:this.video,name:this.name}],index:0}:void 0}firstUpdated(){this.refresh()}updated(e){super.updated(e),this.toggleAttribute("below",this.options.layout==="below"&&this.options.headlines!==!1),this.toggleAttribute("full",this.options.layout==="fullscreen"),e.has("options")&&e.get("options")!==void 0&&this.refresh();let t=this.renderRoot.querySelector("video");t&&this.options.until_end&&t.dataset.tried!==t.src&&(t.dataset.tried=t.src,t.play?.()?.catch?.(()=>this.done()))}async refresh(){if(!this.hass)return;let{source:e,address:t}=this.options,i=e==="own"?String(t??"").trim():String(e??"tagesschau100"),n=i?await this.hass.callWS({type:"ambiframe/news_video",source:i}).catch(()=>{}):{video:null};e!==this.options.source||t!==this.options.address||(n&&(this.video=n.video??null),this.options.headlines!==!1&&(this.items=await O(this.hass,G(this.options.feeds,this.preset?[this.preset.feed]:H()))))}render(){let e=this.video,t=this.options.label??this.name,i=this.options.label===!1||!t?c:a`<div class="label">${t}</div>`;if(e===void 0)return a`${i}<div class="calm">${u("Nachrichten werden geladen \u2026")}</div>`;let n=A(e?.edition),r=!!this.ctx?.still,s=this.options.layout==="fullscreen",o=!!this.options.until_end,h=e?.poster||(e?.ids?.length?`https://i.ytimg.com/vi/${e.ids[0]}/hqdefault.jpg`:""),$=p=>r?h?a`<img src=${h} alt="" />`:a`<div class="calm">${p.title||this.name}</div>`:p.ids?.length?a`<af-youtube .ids=${p.ids} ?loop=${!o} @timeupdate=${this.onTime} @ended=${this.done} @error=${o?this.done:c}></af-youtube>`:p.url?w(`${p.url}#${this.attempt}`,a`<video src=${p.url} poster=${h||c} muted autoplay ?loop=${!o} playsinline preload="auto" disablepictureinpicture @loadedmetadata=${this.onMeta} @timeupdate=${this.onTime} @ended=${this.done} @error=${this.onError}></video>`):h?a`<img src=${h} alt="" />`:c,I=!e||e.ids?.length?"":e.kind==="live"?u("Live"):n&&u("Ausgabe {time}",{time:n}),Q=e?a`<div class="screen ${s?"full":""}">${$(e)}${I?a`<span class="edition">${I}</span>`:c}</div>`:a`<div class="calm">${this.options.source==="own"&&!this.options.address?u("Trag im Studio eine Video-Adresse ein"):u("Gerade keine Ausgabe abrufbar")}</div>`,D=this.options.headlines!==!1&&!s,J=this.items.slice(0,Number(this.options.max??5));return a`${s?c:i}<div class="wrap ${D?this.options.layout==="below"?"below":"":"only"}">
      ${Q}
      ${D?a`<div class="rows">
            ${J.map((p,X)=>a`<div data-n=${X}><div class="rt">${p.title}</div><div class="rm">${x(p)}${p.source}${p.published?` \xB7 ${m(p.published)}`:""}</div></div>`)}
          </div>`:c}
    </div>`}};v.properties={...f.properties,video:{state:!0},items:{state:!0}},v.styles=[N,j,b`
      :host {
        container-type: inline-size;
      }
      /* Ältere Browser (Safari) halten „fixed“ in einem Container fest – dann füllte das Video nur die Kachel */
      :host([full]) {
        container-type: normal;
      }
      .wrap {
        display: grid;
        grid-template-columns: minmax(0, 1.6fr) minmax(0, 1fr);
        gap: 28px;
        height: 100%;
        align-items: center;
      }
      .wrap.below,
      .wrap.only {
        grid-template-columns: 1fr;
        align-content: center;
      }
      /* das Video nimmt den Platz, den Überschrift und Schlagzeilen übrig lassen */
      :host([below]) {
        display: flex;
        flex-direction: column;
        gap: 16px;
      }
      .wrap.below {
        flex: 1;
        min-height: 0;
        grid-template-rows: minmax(0, 1fr) auto;
      }
      .wrap.below .screen {
        aspect-ratio: auto;
        height: 100%;
      }
      @container (max-width: 640px) {
        .wrap {
          grid-template-columns: 1fr;
        }
      }
      .screen {
        position: relative;
        aspect-ratio: 16 / 9;
        max-height: 100%;
        border-radius: var(--af-card-radius, 24px);
        display: grid;
        place-content: center;
        container-type: size;
      }
      /* Bild und Ausgabe-Zeit teilen sich eine Zelle: Die Zeit sitzt immer auf dem Bild, auch wenn ringsum Platz bleibt */
      .screen > * {
        grid-area: 1 / 1;
      }
      .wrap.below .screen {
        justify-content: start;
      }
      /* Originalformat der Quelle, nichts abschneiden: so groß wie möglich im Seitenverhältnis des Videos
         (--ar aus den Metadaten, bis dahin 16:9) – die Ecken runden das Bild selbst, keine leere Kastenfläche */
      video,
      .screen img {
        display: block;
        width: min(100cqw, calc(100cqh * var(--ar, 1.7778)));
        height: min(100cqh, calc(100cqw / var(--ar, 1.7778)));
        object-fit: contain;
        border-radius: var(--af-card-radius, 24px);
      }
      /* Livestreams haben kein Vorschaubild: bis sie laufen, eine ruhige Fläche statt einer Lücke */
      video:not([poster]) {
        background: color-mix(in srgb, var(--af-ink) 7%, transparent);
      }
      .screen af-youtube {
        width: min(100cqw, calc(100cqh * 1.7778));
        height: min(100cqh, calc(100cqw / 1.7778));
        border-radius: var(--af-card-radius, 24px);
      }
      /* Bildschirmfüllend: über das Raster hinaus bis an die Ränder der Anzeige. Die Bühne ist transformiert,
         daher bezieht sich „fixed“ auf sie – nicht auf das Browserfenster. */
      .screen.full {
        position: fixed;
        inset: 0;
        aspect-ratio: auto;
        max-height: none;
        border-radius: 0;
        /* freie Ränder zeigen den Hintergrund des Stils statt der Karten dahinter */
        background-color: var(--af-bg);
        background-image: var(--af-bg-art, none);
        background-size: var(--af-bg-size, auto);
      }
      .screen.full video,
      .screen.full af-youtube,
      .screen.full img {
        border-radius: 0;
      }
      .edition {
        position: relative;
        place-self: end start;
        margin: 0 0 12px 14px;
        padding: 5px 12px;
        border-radius: 999px;
        background: rgba(0, 0, 0, 0.55);
        color: #fff;
        font-size: calc(15px * var(--af-fs, 1));
      }
      .screen.full .edition {
        margin: 0 0 48px 48px;
      }
      .rows {
        display: flex;
        flex-direction: column;
        gap: 16px;
        min-width: 0;
      }
      .rt {
        font-size: calc(20px * var(--af-fs, 1));
        line-height: 1.25;
        display: -webkit-box;
        -webkit-line-clamp: 2;
        -webkit-box-orient: vertical;
        overflow: hidden;
      }
      .rm {
        font-size: calc(16px * var(--af-fs, 1));
        color: var(--af-ink-3);
        margin-top: 4px;
      }
      .calm {
        color: var(--af-ink-3);
        font-size: calc(18px * var(--af-fs, 1));
      }
    `];E("af-newsvideo",v);export{ue as a,te as b,me as c,H as d};
