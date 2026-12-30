import{a as xa}from"./chunk-PCHVMZLU.js";import{B as C,b as ra,c as sa,d as ca,m as pa,n as la,o as da,p as ma,q as k,r as _,s as ga,t as W,u as O,v as va,z as V}from"./chunk-SGIVCURI.js";import{b as fa,c as ha}from"./chunk-6XIRLU3M.js";import{b as ta,c as ia,e as y,g as na,l as oa}from"./chunk-RIFJURYF.js";import"./chunk-NZKHKBJW.js";import{a as ea}from"./chunk-6RDKWNYR.js";import{u as K,v as P}from"./chunk-LL75QOF3.js";import{F as B,G as H,H as b,O as w,P as E,g as v,i as q,j as S,m as j,q as N,r as A,w as x}from"./chunk-55Q64Y2L.js";import{a as J,e as R,g as p}from"./chunk-NGFWEYE5.js";import{A as Q,d as Y,e as z,f as t,g as $,ia as X,j as f,oa as Z,pa as aa,sa as D,ta as T}from"./chunk-T2ZRBMVZ.js";import"./chunk-5BEVYMCJ.js";var ba=["danger","warning","window","lock","waste","event","done","rain","running"],F=class extends D{constructor(){super(...arguments);this.events=[];this.onForecast=()=>this.requestUpdate()}shouldUpdate(){return!0}willUpdate(a){let e=this.ctx?.forecasts;e&&this.listening!==e&&(this.listening?.removeEventListener("change",this.onForecast),e.addEventListener("change",this.onForecast),this.listening=e);let i=O(this.hass,this.source.calendars);this.hass&&i.length&&!this.ctx?.discreet&&K(this.hass,i,2).then(o=>{o!==this.events&&(this.events=o)})}disconnectedCallback(){super.disconnectedCallback(),this.listening?.removeEventListener("change",this.onForecast),this.listening=void 0}data(a=this.source.weather??va(this.hass)){return{hourly:this.ctx?.forecasts?.get(a,"hourly"),daily:this.ctx?.forecasts?.get(a,"daily"),events:this.ctx?.discreet?[]:this.events}}};F.properties={...D.properties,events:{state:!0}};var U=class extends F{get source(){return this.options}render(){let c=this.options,a=V(this.hass,{...this.data(),config:this.ctx?.config,weather:c.weather,bins:c.bins,exclude:c.exclude,discreet:this.ctx?.discreet,off:ba.filter(e=>c[e]===!1)}).slice(0,Math.max(1,Number(c.max)||1));return a.length?a.map((e,i)=>t`<div class="say ${e.tone??""} ${i?"rest":""}">${e.topic==="done"?na():e.icon==="calendar"?y(new Date,e.soon):e.topic==="waste"?t`<span class="ic">${A(e.text,void 0,"sc-open-lid")}</span>`:j(e.icon)}<div class="a">${e.text}</div>${e.sub?t`<div class="s num">${e.sub}</div>`:f}</div>`):c.calm?t`<div class="say">${j("check")}<div class="a">${c.calm}</div></div>`:f}};U.styles=[Z,aa,z`
      .say {
        display: flex;
        align-items: center;
        gap: 18px;
        max-width: 100%;
        padding: calc(6px * var(--af-dense, 1)) 0;
        text-align: left;
        text-shadow: var(--af-photo-shadow, none);
      }
      .ic {
        font-size: calc(38px * var(--af-fs, 1));
        color: var(--af-accent-text);
      }
      .ic .binic {
        display: block;
        width: 1em;
        height: 1em;
      }
      .bad .ic {
        color: var(--af-alert);
      }
      .warn .ic {
        color: var(--af-warn, var(--af-alert));
      }
      .a {
        font-size: calc(34px * var(--af-fs, 1));
        line-height: 1.15;
        font-weight: 500;
        overflow-wrap: anywhere;
        display: -webkit-box;
        -webkit-line-clamp: 2;
        -webkit-box-orient: vertical;
        overflow: hidden;
      }
      .s {
        font-size: calc(22px * var(--af-fs, 1));
        color: inherit;
        opacity: 0.85;
        white-space: nowrap;
      }
      .rest .a {
        font-size: calc(24px * var(--af-fs, 1));
        font-weight: 400;
      }
      .rest .ic {
        font-size: calc(26px * var(--af-fs, 1));
      }
    `];var I=class extends F{get lively(){return super.lively&&this.main.options?.animate!==!1&&this.main.look?.motion!=="off"}get main(){return this.options}get source(){let c=this.main.options??{};return{weather:this.main.type==="weather"?c.entity:c.weather,calendars:c.calendars}}updated(c){this.fit(),document.fonts?.status==="loading"&&document.fonts.ready.then(()=>this.fit()),super.updated(c)}fit(){let c=this.renderRoot.querySelector(".wash");if(c)for(let a=1;a>.3&&(c.style.setProperty("--nk",a.toFixed(3)),![...c.querySelectorAll("h2")].every(e=>e.scrollWidth<=e.clientWidth));a*=.94);for(let a=1;a>.3&&(this.style.setProperty("--k",a.toFixed(3)),!(this.scrollHeight<=this.clientHeight+2&&this.scrollWidth<=this.clientWidth+2));a*=.92);}render(){let c=this.main,a=this.data(),e=C(this.hass,c,a);if(!e)return f;let i=c.type==="weather"?["rain"]:c.type==="today"?["event","waste"]:["running"],o=V(this.hass,{...a,config:this.ctx?.config,discreet:this.ctx?.discreet,off:i}).find(m=>m.weight>=ga);this.toggleAttribute("also",!!o);let r=X[this.ctx?.theme??""]??"";this.setAttribute("comp",r);let l=e.big&&(r==="flap"||r==="tube")?[...e.big].filter(m=>m.trim()).map(m=>t`<i class=${/[\d\p{L}]/u.test(m)?"":"thin"}>${m}</i>`):e.big,s=c.type==="weather"?E(this.hass,c.options?.entity):void 0,d=s&&!this.ctx?.still&&c.options?.animate!==!1?la(s.state,pa(s.attributes)):e.icon==="calendar"?y(new Date,e.soon):oa(e.icon),n=t`<div class="now display num">${b(new Date)}</div>
      ${r==="season"?xa(this.ctx?.theme):f}`,h=o?t`<div class="also ${o.tone??""}">${j(o.icon)}<span>${o.text}</span></div>`:f;return e.runs?t`${n}
        <div class="wash ${e.runs.length>1?"":"one"}" style="--n:${e.runs.length}">${e.runs.map(m=>this.run(m))}</div>
        ${h}`:t`${n}
      <div class="body">
        ${e.big?t`<div class="main" style="--n:${e.big.length+2}"><span class="big display num ${e.big.startsWith("1")?"one":""}">${l}</span><span class="pic">${d}</span></div>`:t`<div class="main solo"><span class="pic">${d}</span></div>`}
        <div class="say">
          <h2 class="display" lang=${J()}>${e.text}</h2>
          ${e.sub?t`<div class="sub num">${e.sub}</div>`:f}
        </div>
      </div>
      ${h}`}run(c){let a=c.machine==="washer"?p("w\xE4scht"):c.machine?p("trocknet"):p("in Betrieb");return t`<div class="run">
      ${fa(c.machine,{progress:c.progress,art:ia(c.device)?ta(c.device,!0):j(c.icon)})}
      <div class="tell">
        <h2 class="display">${c.name}</h2>
        <div class="when">${c.end?t`${p("fertig um")} <b class="num">${b(c.end)}</b>`:c.progress!=null?t`${a} · <b class="num">${B(c.progress,0)} %</b>`:a}</div>
        ${c.facts?t`<div class="facts num">${c.facts}</div>`:f}
      </div>
    </div>`}};I.styles=[da,ha,Z,z`
      :host {
        container-type: size;
        display: flex;
        flex-direction: column;
        justify-content: center;
        position: relative;
        overflow: hidden;
      }
      .now {
        position: absolute;
        top: 0;
        right: 0;
        font-size: 44px;
        line-height: 1;
      }
      .main {
        display: flex;
        align-items: center;
        gap: 0.22em;
        font-size: calc(var(--k, 1) * min(48cqh, 112cqw / var(--n, 3)));
      }
      .big {
        line-height: 0.95;
        white-space: nowrap;
      }
      /* Eine 1 hat links viel Luft: große Zahlen stünden sonst eingerückt über ihrem Satz */
      :host(:is([comp=""], [comp="band"], [comp="mark"], [comp="dock"], [comp="bento"], [comp="season"], [comp="tile"], [comp="term"], [comp="device"], [comp="split"], [comp="mast"], [comp="print"], [comp="slab"])) .big.one {
        margin-left: -0.035em;
      }
      .pic {
        display: grid;
        color: var(--af-accent);
        font-size: 0.62em;
      }
      /* Strichstärke wie die Schrift: feine Ziffern bekommen ein feines Zeichen, kräftige ein kräftiges */
      .pic svg.ic {
        stroke-width: calc(0.3px + var(--af-clock-weight, 300) * 0.0019px);
      }
      .solo {
        font-size: calc(var(--k, 1) * 190px);
      }
      h2 {
        margin: 0.35em 0 0;
        font-size: max(48px, calc(var(--k, 1) * min(96px, 11cqw)));
        line-height: 1.08;
        text-wrap: balance;
        overflow-wrap: break-word;
        hyphens: auto;
      }
      .sub {
        margin-top: 18px;
        font-size: 34px;
        line-height: 1.3;
        color: var(--af-ink-2);
      }
      .also {
        position: absolute;
        left: 0;
        right: 0;
        /* bündig ragte die Unterlänge vergrößerter Schriften (font-size-adjust) hinaus und fit() schrumpfte die ganze Seite */
        bottom: 0.3em;
        display: flex;
        align-items: center;
        gap: 16px;
        font-size: 34px;
        line-height: 1.2;
      }
      .also .ic {
        color: var(--af-accent-text);
      }
      .also.bad .ic {
        color: var(--af-alert);
      }
      .also.warn .ic {
        color: var(--af-warn, var(--af-alert));
      }
      /* die Zeile unten braucht Platz, damit der Satz nicht hineinläuft */
      :host([also]) {
        padding-bottom: 72px;
      }

      /* Wäsche: ein Bullauge je laufendem Gerät, daneben (bei mehreren darunter) der Name in einer Zeile. Ein Aufbau für alle
         Stile – die eigenen Aufbauten sind um eine große Zahl gebaut, hier führt das Bild. Der Rahmen kommt vom Stil. */
      .wash {
        --gap: 56px;
        position: relative; /* vor der Zeichnung der Jahreszeit */
        z-index: 1;
        display: grid;
        grid-auto-flow: column;
        grid-auto-columns: minmax(0, 1fr);
        gap: var(--gap);
        --d: calc(var(--k, 1) * min(56cqh, (100cqw - var(--gap) * (var(--n) - 1)) / var(--n) * 0.86));
      }
      /* Farbfeld reicht bis an den Rand des Displays */
      :host([comp="field"]) .wash {
        padding: 0 56px;
        --d: calc(var(--k, 1) * min(56cqh, (100cqw - 112px - var(--gap) * (var(--n) - 1)) / var(--n) * 0.86));
      }
      :host([comp="field"][also]) .wash {
        padding-bottom: 72px;
      }
      .run {
        min-width: 0;
        display: flex;
        flex-direction: column;
        align-items: center;
        gap: 34px;
        text-align: center;
      }
      .tell {
        min-width: 0;
        max-width: 100%;
      }
      /* so genau benannt, damit die Titelgrößen der Aufbauten hier nicht gelten */
      .wash .run .tell h2 {
        margin: 0;
        font-size: calc(var(--nk, 1) * 64px);
        line-height: 1.15;
        white-space: nowrap;
        overflow: hidden;
        text-overflow: ellipsis;
        hyphens: none;
      }
      .when {
        margin-top: 10px;
        /* kleiner als der Name darüber, aber von weitem lesbar */
        font-size: max(32px, calc(var(--k, 1) * min(38px, var(--nk, 1) * 54px)));
        line-height: 1.2;
        color: var(--af-ink-2);
      }
      .when b {
        font-weight: inherit;
        color: var(--af-ink);
      }
      .facts {
        margin-top: 12px;
        font-size: max(20px, min(26px, var(--nk, 1) * 42px));
        line-height: 1.3;
        color: var(--af-ink-2);
      }
      .wash.one {
        --d: calc(var(--k, 1) * min(82cqh, 46cqw));
      }
      .one .run {
        flex-direction: row;
        gap: clamp(48px, 7cqw, 104px);
        text-align: left;
      }
      .one .tell {
        flex: 1;
      }
      .wash.one .run .tell h2 {
        font-size: calc(var(--nk, 1) * 112px);
      }
      .one .when {
        margin-top: 14px;
        font-size: calc(var(--k, 1) * min(56px, var(--nk, 1) * 92px));
      }
      .one .facts {
        margin-top: 26px;
        font-size: 30px;
      }

      /* Klartext: Zahl so groß wie möglich, der Satz auf einem Balken über die ganze Breite */
      :host([comp="band"]) .main {
        font-size: calc(var(--k, 1) * min(56cqh, 100cqw / var(--n, 3)));
      }
      :host([comp="band"]) .solo {
        font-size: calc(var(--k, 1) * 220px);
      }
      :host([comp="band"]) .say {
        margin-top: 28px;
        padding: 26px 36px 30px;
        background: var(--af-ink);
        color: var(--af-bg);
        --af-photo-shadow: none;
      }
      :host([comp="band"]) h2 {
        margin: 0;
      }
      :host([comp="band"]) .sub {
        color: inherit;
        margin-top: 10px;
      }

      /* Glas: eine Scheibe in der Mitte */
      :host([comp="pane"]) .body {
        align-self: center;
        box-sizing: border-box;
        max-width: 100%;
        padding: 44px 72px 50px;
        text-align: center;
        border-radius: 48px;
        background: var(--af-card);
        border: var(--af-card-border, 1px solid var(--af-line));
        box-shadow: var(--af-card-shadow, none);
        backdrop-filter: var(--af-card-filter, none);
        -webkit-backdrop-filter: var(--af-card-filter, none);
      }
      :host([comp="pane"]) .main {
        justify-content: center;
        font-size: calc(var(--k, 1) * min(38cqh, 70cqw / var(--n, 3)));
      }

      /* Editorial: die Schlagzeile führt, die Zahl steht in der Randspalte */
      :host([comp="print"]) .body {
        display: grid;
        grid-template-columns: 1.7fr 1fr;
        align-items: center;
        gap: 56px;
      }
      :host([comp="print"]) .say {
        order: -1;
      }
      :host([comp="print"]) h2 {
        margin: 0;
        font-size: max(48px, calc(var(--k, 1) * min(132px, 12cqw)));
        line-height: 1;
      }
      :host([comp="print"]) .main {
        flex-direction: column-reverse;
        align-items: flex-start;
        gap: 0.1em;
        padding-left: 48px;
        border-left: 1px solid var(--af-ink);
        font-size: calc(var(--k, 1) * min(34cqh, 54cqw / var(--n, 3)));
      }

      /* Daheim: zwei große Kacheln nebeneinander, Zeichen oben, Aussage unten */
      :host([comp="tile"]) .body {
        display: grid;
        grid-template-columns: 1fr 1.25fr;
        gap: 24px;
        height: 66cqh;
        margin-top: 64px;
      }
      :host([comp="tile"]) :is(.main, .say) {
        display: flex;
        flex-direction: column;
        justify-content: flex-end;
        min-width: 0;
        box-sizing: border-box;
        padding: 36px 40px;
        border-radius: var(--af-card-radius, 36px);
        background: var(--af-card);
        border: var(--af-card-border, 0);
        backdrop-filter: var(--af-card-filter, none);
        -webkit-backdrop-filter: var(--af-card-filter, none);
      }
      :host([comp="tile"]) .main {
        flex-direction: column-reverse;
        justify-content: space-between;
        align-items: flex-start;
        font-size: calc(var(--k, 1) * min(34cqh, 66cqw / var(--n, 3)));
      }

      /* schmale Kachel: lange Wörter („Waschmaschine“) passen ohne Trennung */
      :host([comp="tile"]) h2 {
        font-size: max(48px, calc(var(--k, 1) * min(104px, 8cqw)));
      }

      /* gemeinsame Fläche der App-Stile */
      :host([comp="bento"]) :is(.main, .say),
      :host([comp="dock"]) .body,
      :host([comp="app"]) .body {
        box-sizing: border-box;
        border-radius: var(--af-card-radius, 36px);
        background: var(--af-card, var(--af-surface));
        border: var(--af-card-border, 0);
        box-shadow: var(--af-card-shadow, none);
        backdrop-filter: var(--af-card-filter, none);
        -webkit-backdrop-filter: var(--af-card-filter, none);
      }
      :host(:is([comp="bento"], [comp="dock"], [comp="half"], [comp="app"])) h2 {
        margin: 0;
        font-size: max(48px, calc(var(--k, 1) * min(88px, 8cqw)));
      }
      /* Wohn-App: eine große Kachel in Akzentfarbe mit Zahl und Zeichen, darunter der Satz */
      :host([comp="bento"]) .body {
        display: grid;
        grid-template-rows: 1fr auto;
        gap: 20px;
        height: 78cqh;
        margin-top: 60px;
      }
      :host([comp="bento"]) .main {
        justify-content: space-between;
        padding: 0 56px;
        background: var(--af-tile-hero, var(--af-accent));
        color: var(--af-on-accent, #fff);
        --af-lead: var(--af-on-accent, #fff);
        font-size: calc(var(--k, 1) * min(44cqh, 84cqw / var(--n, 3)));
      }
      :host([comp="bento"]) .solo {
        justify-content: center;
      }
      :host([comp="bento"]) .pic {
        color: inherit;
      }
      :host([comp="bento"]) .say {
        padding: 30px 56px 34px;
      }
      /* Hemma Glas: eine Karte mit einer linken Kante, das Zeichen steht im Lichtkegel wie unter einer Lampe */
      :host([comp="dock"]) .body {
        position: relative;
        display: flex;
        flex-direction: column;
        justify-content: flex-end;
        height: 80cqh;
        margin-top: 60px;
        padding: 44px 56px 50px;
        overflow: hidden;
      }
      :host([comp="dock"]) .body::before {
        content: "";
        position: absolute;
        right: calc(56px + 11cqh - 60cqh);
        top: calc(44px + 11cqh - 60cqh);
        width: 120cqh;
        height: 120cqh;
        background: radial-gradient(closest-side, color-mix(in srgb, var(--af-accent) 34%, transparent), color-mix(in srgb, var(--af-accent) 12%, transparent) 45%, transparent);
        animation: far-ember 9s ease-in-out infinite;
        animation-play-state: var(--af-live, paused);
        --ember: 0.7;
      }
      :host([comp="dock"]) .main {
        font-size: calc(var(--k, 1) * min(44cqh, 92cqw / var(--n, 3)));
      }
      :host([comp="dock"]) :is(.big, .say) {
        position: relative;
      }
      :host([comp="dock"]) .main:not(.solo) .pic {
        position: absolute;
        right: 56px;
        top: 44px;
        font-size: 22cqh;
      }
      :host([comp="dock"]) .say {
        margin-top: 20px;
      }
      /* Hemma Schlicht: eine getönte Fläche mit der Zahl, der Satz ohne Rahmen daneben */
      :host([comp="half"]) .body {
        display: grid;
        grid-template-columns: 1.1fr 1fr;
        align-items: center;
        gap: 64px;
        height: 100%;
      }
      :host([comp="half"]) .main {
        flex-direction: column;
        justify-content: center;
        gap: 0.12em;
        box-sizing: border-box;
        height: 100%;
        min-width: 0;
        border-radius: var(--af-card-radius, 36px);
        background: color-mix(in srgb, var(--af-accent) 16%, var(--af-card, var(--af-surface)));
        font-size: calc(var(--k, 1) * min(48cqh, 84cqw / var(--n, 3)));
      }
      :host([comp="half"]) .main:not(.solo) .pic {
        font-size: 0.4em;
      }
      /* Wie mein HA-Theme: die Kachel-Karte von Home Assistant, ganz groß */
      :host([comp="app"]) .body {
        margin-top: 64px;
        padding: 48px 56px 54px;
      }
      :host([comp="app"]) .main {
        flex-direction: row-reverse;
        justify-content: flex-end;
        gap: 0.24em;
        margin-bottom: 30px;
        font-size: calc(var(--k, 1) * min(40cqh, 78cqw / var(--n, 3)));
      }
      :host([comp="app"]) .pic {
        padding: 0.42em;
        border-radius: 50%;
        background: color-mix(in srgb, var(--af-accent) 20%, transparent);
        font-size: 0.46em;
      }

      /* Bauhaus: die Zahl im Kreis, der Satz auf der Fläche daneben */
      :host([comp="block"]) .body {
        display: grid;
        grid-template-columns: auto 1fr;
        align-items: center;
        gap: 48px;
      }
      :host([comp="block"]) .main {
        --d: calc(var(--k, 1) * min(64cqh, 44cqw));
        flex-direction: column;
        justify-content: center;
        gap: 0;
        width: var(--d);
        height: var(--d);
        border-radius: 50%;
        background: var(--af-accent);
        color: var(--af-on-accent, #fff);
        font-size: min(var(--d) * 0.46, var(--d) * 1.4 / (var(--n, 3) - 1.95));
      }
      :host([comp="block"]) .pic {
        color: inherit;
        font-size: 0.42em;
      }
      :host([comp="block"]) .solo .pic {
        font-size: 1em;
      }
      :host([comp="block"]) h2 {
        margin: 0;
      }
      /* deckend, damit die Formen des Hintergrunds nicht durch die Schrift laufen */
      :host([comp="block"]) .say {
        padding: 32px 36px 36px;
        margin-right: 10px;
        background: var(--af-card);
        border: var(--af-card-border, 0);
        box-shadow: var(--af-card-shadow, none);
      }

      /* ── Eigene Aufbauten je Stil (COMPOSITION in styles.ts). Schmuck bleibt im Kasten: Überstand würde die Zahl schrumpfen ── */
      /* Ambiframe: feiner runder Rahmen wie das Zeichen, der Lichtpunkt oben rechts */
      :host([comp="mark"]) .body {
        position: relative;
        margin-top: 64px;
        padding: 44px 56px 50px;
        border: var(--af-card-border, 1px solid var(--af-line));
        border-radius: 56px;
        background: var(--af-card);
      }
      :host([comp="mark"]) .body::after {
        content: "";
        position: absolute;
        top: 36px;
        right: 36px;
        width: 16px;
        height: 16px;
        border-radius: 50%;
        background: var(--af-accent);
        box-shadow: 0 0 0 8px color-mix(in srgb, var(--af-accent) 14%, transparent);
      }
      :host([comp="mark"]) .main {
        font-size: calc(var(--k, 1) * min(46cqh, 104cqw / var(--n, 3)));
      }
      :host([comp="mark"]) .pic {
        color: var(--af-ink-2);
      }

      /* Flächen, die mit einem langen Satz bis unter die Uhr wachsen, beginnen darunter */
      :host(:is([comp="cut"], [comp="block"])) .body {
        margin-top: 60px;
      }

      /* Zahl in einer Form, Satz daneben */
      :host(:is([comp="enso"], [comp="arch"], [comp="well"], [comp="cut"], [comp="frame"], [comp="paper"], [comp="chart"])) .body {
        display: grid;
        grid-template-columns: auto 1fr;
        align-items: center;
        gap: 64px;
      }
      :host(:is([comp="enso"], [comp="arch"], [comp="well"], [comp="cut"], [comp="frame"], [comp="paper"], [comp="chart"])) .main {
        --d: calc(var(--k, 1) * min(70cqh, 44cqw));
        position: relative;
        box-sizing: border-box;
        flex-direction: column-reverse;
        justify-content: center;
        gap: 0.04em;
        width: var(--d);
        height: var(--d);
        font-size: min(var(--d) * 0.46, var(--d) * 1.4 / (var(--n, 3) - 1.95));
      }
      :host(:is([comp="enso"], [comp="arch"], [comp="well"], [comp="cut"], [comp="frame"], [comp="paper"], [comp="chart"])) .pic {
        font-size: 0.34em;
      }
      :host(:is([comp="enso"], [comp="arch"], [comp="well"], [comp="cut"], [comp="frame"], [comp="paper"], [comp="chart"])) .solo .pic {
        font-size: 1em;
      }
      :host(:is([comp="enso"], [comp="arch"], [comp="well"], [comp="cut"], [comp="frame"], [comp="paper"], [comp="chart"])) h2 {
        margin: 0;
      }
      /* Japandi: Tuschekreis, mit einem Zug gemalt */
      :host([comp="enso"]) .main {
        font-size: min(var(--d) * 0.4, var(--d) * 1.2 / (var(--n, 3) - 1.95));
      }
      :host([comp="enso"]) .main::before {
        content: "";
        position: absolute;
        inset: 0;
        background: var(--af-ink);
        opacity: 0.82;
        -webkit-mask: var(--enso) center / contain no-repeat;
        mask: var(--enso) center / contain no-repeat;
        --enso: ${Y(Q)};
      }
      /* Boho: Bogenfenster */
      :host([comp="arch"]) .main {
        height: calc(var(--d) * 1.16);
        width: calc(var(--d) * 0.9);
        padding-top: calc(var(--d) * 0.1);
        border-radius: 999px 999px 14px 14px;
        background: linear-gradient(170deg, var(--af-accent) 30%, color-mix(in srgb, var(--af-accent) 86%, #3a1c10));
        color: var(--af-bg);
        --af-lead: var(--af-bg);
        font-size: min(var(--d) * 0.42, var(--d) * 1.26 / (var(--n, 3) - 1.95));
        position: relative;
      }
      :host([comp="arch"]) .main::before {
        content: "";
        position: absolute;
        inset: 14px;
        border: 1px solid color-mix(in srgb, var(--af-bg) 55%, transparent);
        border-radius: 999px 999px 6px 6px;
      }
      :host(:is([comp="arch"], [comp="cut"])) .pic {
        color: inherit;
      }
      /* Soft-UI: Mulde aus einem Guss */
      :host([comp="well"]) .main {
        border-radius: 25%;
        background: var(--af-bg);
        box-shadow: inset 14px 14px 32px var(--af-well-dark, rgba(0, 0, 0, 0.4)), inset -14px -14px 32px var(--af-well-light, rgba(255, 255, 255, 0.07));
      }
      /* Bilderbuch: mit der Schere ausgeschnitten, der Satz als Sprechblase */
      :host([comp="cut"]) .main {
        border-radius: 56% 44% 48% 52% / 50% 56% 44% 50%;
        background: var(--af-accent);
        color: var(--af-card);
        --af-lead: var(--af-card);
        border: var(--af-card-border, 0);
        box-shadow: var(--af-card-shadow, none);
      }
      :host([comp="cut"]) .say {
        position: relative;
        margin-right: 10px;
        padding: 34px 40px 38px;
        background: var(--af-card);
        border: var(--af-card-border, 0);
        border-radius: 34px;
        box-shadow: var(--af-card-shadow, none);
      }
      :host([comp="cut"]) .say::before {
        content: "";
        position: absolute;
        left: -19px;
        top: calc(50% - 16px);
        width: 32px;
        height: 32px;
        box-sizing: border-box;
        transform: rotate(45deg);
        background: var(--af-card);
        border: var(--af-card-border, 0);
        border-top-color: transparent;
        border-right-color: transparent;
        clip-path: polygon(0 0, 100% 100%, 0 100%);
      }
      /* Papierschnitt: die Zahl liegt im ausgeschnittenen Rund, darunter zwei weitere Bögen */
      :host([comp="paper"]) .main {
        border-radius: 50%;
        background: var(--af-paper-3);
        box-shadow: inset 0 16px 26px rgba(0, 0, 0, calc(var(--af-paper-depth, 0.3) * 1.3)), inset 0 0 0 calc(var(--d) * 0.05) var(--af-paper-2), inset 0 20px 34px calc(var(--d) * 0.045) rgba(0, 0, 0, var(--af-paper-depth, 0.3)), 0 0 0 calc(var(--d) * 0.06) var(--af-paper-1), 0 calc(var(--d) * 0.05) calc(var(--d) * 0.09) calc(var(--d) * 0.05) rgba(0, 0, 0, var(--af-paper-depth, 0.3));
      }
      :host([comp="paper"]) .body {
        gap: 96px;
        padding-left: 28px;
      }
      /* Sternkarte: geteilter Kreis, haarfein, mit einem Stern auf dem Ring */
      :host([comp="chart"]) .main::before {
        content: "";
        position: absolute;
        inset: 0;
        background: repeating-conic-gradient(from -0.3deg, var(--af-accent) 0 0.6deg, transparent 0.6deg 30deg), repeating-conic-gradient(from -0.2deg, var(--af-ink-3) 0 0.4deg, transparent 0.4deg 2.5deg);
        -webkit-mask: radial-gradient(closest-side, transparent 93%, #000 93.4% 99.4%, transparent);
        mask: radial-gradient(closest-side, transparent 93%, #000 93.4% 99.4%, transparent);
      }
      :host([comp="chart"]) .main::after {
        content: "";
        position: absolute;
        inset: 4%;
        border-radius: 50%;
        border: 1px solid var(--af-ink-3);
        box-shadow: inset 0 0 0 calc(var(--d) * 0.045) transparent;
        background: radial-gradient(circle, var(--af-accent) 0 3.4px, color-mix(in srgb, var(--af-accent) 34%, transparent) 4px 9px, transparent 10px) calc(85.4% + 1px) 14.6% / 24px 24px no-repeat;
      }
      /* Galerie: Bild im Passepartout, daneben das Schildchen */
      :host([comp="frame"]) .body {
        align-items: end;
        gap: 48px;
      }
      :host([comp="frame"]) .main {
        width: calc(var(--d) * 1.12);
        background: color-mix(in srgb, var(--af-ink) 5%, var(--af-bg));
        border: 5px solid color-mix(in srgb, var(--af-ink) 72%, var(--af-bg));
        box-shadow: inset 0 0 0 calc(var(--d) * 0.09) color-mix(in srgb, #fff 9%, var(--af-bg)), inset 0 0 0 calc(var(--d) * 0.09 + 1px) var(--af-ink-3), 0 44px 36px -38px rgba(0, 0, 0, 0.6);
        font-size: min(var(--d) * 0.42, var(--d) * 1.26 / (var(--n, 3) - 1.95));
      }
      :host([comp="frame"]) .say {
        padding: 22px 28px 26px;
        border: 1px solid var(--af-line);
        background: color-mix(in srgb, #fff 6%, var(--af-bg));
      }
      :host([comp="frame"]) h2 {
        font-size: max(48px, calc(var(--k, 1) * min(64px, 5cqw)));
      }

      /* Mittelachse: Art déco, Lobby, Landhaus, Aurora – Zierlinie und Schild kommen vom Stil */
      :host(:is([comp="axis"], [comp="dial"], [comp="neon"], [comp="lens"])) .body {
        align-self: center;
        box-sizing: border-box;
        max-width: 100%;
        text-align: center;
      }
      :host([comp="axis"]) .body {
        margin-top: var(--af-plate-top, 0);
        padding: var(--af-plate-pad, 0);
        background: var(--af-plate, none);
        border: var(--af-plate-border, 0);
        box-shadow: var(--af-plate-shadow, none);
      }
      :host([comp="axis"]) .main {
        flex-direction: column-reverse;
        justify-content: center;
        gap: 0.14em;
        font-size: calc(var(--k, 1) * min(48cqh, 88cqw / var(--n, 3)));
      }
      :host([comp="axis"]) .main:not(.solo) .pic {
        display: var(--af-axis-pic, grid);
        font-size: 0.3em;
      }
      :host([comp="axis"]) .solo {
        padding-top: var(--af-axis-crown, 0);
      }
      :host([comp="axis"]) .solo .pic {
        font-size: 0.9em;
      }
      :host([comp="axis"]) .say::before {
        content: "";
        display: block;
        box-sizing: border-box;
        width: min(420px, 60cqw);
        height: 9px;
        margin: 26px auto 22px;
        background: var(--af-axis-rule, none);
      }
      :host([comp="axis"]) .say {
        position: relative;
      }
      :host([comp="axis"]) .say::after {
        content: "";
        position: absolute;
        left: calc(50% - 7px);
        top: -3px;
        width: 14px;
        height: 14px;
        transform: rotate(45deg);
        background: var(--af-axis-gem, none);
      }
      :host([comp="axis"]) h2 {
        margin: 0;
      }

      /* Cockpit: Skalenbogen wie im Kombiinstrument – nur Teilung, kein erfundener Zeigerwert */
      :host([comp="dial"]) .main {
        --d: calc(var(--k, 1) * min(92cqh, 62cqw));
        position: relative;
        flex-direction: column-reverse;
        justify-content: center;
        gap: 0.05em;
        box-sizing: border-box;
        width: var(--d);
        height: calc(var(--d) * 0.72);
        padding-top: calc(var(--d) * 0.06);
        margin: 0 auto;
        font-size: min(var(--d) * 0.46, var(--d) * 1.4 / (var(--n, 3) - 1.95));
      }
      :host([comp="dial"]) .pic {
        font-size: 0.26em;
      }
      :host([comp="dial"]) .main::before,
      :host([comp="dial"]) .main::after {
        content: "";
        position: absolute;
        inset: 0 0 auto;
        height: var(--d);
        clip-path: inset(0 0 28% 0);
      }
      :host([comp="dial"]) .main::before {
        background: repeating-conic-gradient(from 239.6deg, var(--af-ink) 0 0.8deg, transparent 0.8deg 24deg), repeating-conic-gradient(from 239.7deg, var(--af-ink-3) 0 0.5deg, transparent 0.5deg 4.8deg);
        -webkit-mask: radial-gradient(closest-side, transparent 91%, #000 91.4% 99.6%, transparent);
        mask: radial-gradient(closest-side, transparent 91%, #000 91.4% 99.6%, transparent);
      }
      :host([comp="dial"]) .main::after {
        background: conic-gradient(from 240deg, transparent, var(--af-accent) 120deg, transparent 240deg);
        -webkit-mask: radial-gradient(closest-side, transparent 87.6%, #000 88% 88.8%, transparent 89.2%);
        mask: radial-gradient(closest-side, transparent 87.6%, #000 88% 88.8%, transparent 89.2%);
      }
      :host([comp="dial"]) .solo .pic {
        font-size: 0.7em;
      }
      :host([comp="dial"]) h2 {
        margin: 0;
      }

      /* Arcade: Zahl frei, der Satz in einer Leuchtröhre */
      :host(:is([comp="neon"], [comp="lens"])) .main {
        justify-content: center;
        font-size: calc(var(--k, 1) * min(50cqh, 90cqw / var(--n, 3)));
      }
      :host([comp="neon"]) .say {
        margin-top: 30px;
        padding: 26px 44px 30px;
        border: 2px solid var(--af-accent);
        border-radius: 26px;
        box-shadow: 0 0 22px color-mix(in srgb, var(--af-accent) 55%, transparent), inset 0 0 22px color-mix(in srgb, var(--af-accent) 35%, transparent);
      }
      :host(:is([comp="neon"], [comp="lens"])) h2 {
        margin: 0;
      }
      /* Liquid Glass: der Satz schwebt in einer Kapsel */
      :host([comp="lens"]) .body {
        width: 100%;
      }
      :host([comp="lens"]) .say {
        margin-top: 34px;
        padding: 30px 64px 36px;
        border-radius: 110px;
        background: var(--af-card-art, none), var(--af-card);
        border: var(--af-card-border, 0);
        box-shadow: var(--af-card-shadow, none);
        backdrop-filter: var(--af-card-filter, none);
        -webkit-backdrop-filter: var(--af-card-filter, none);
      }

      /* Verspielt: zwei dicke Pillen, leicht versetzt */
      :host([comp="pill"]) .body {
        display: grid;
        justify-items: start;
      }
      :host([comp="pill"]) .main {
        padding: 0.06em 0.34em 0.1em 0.4em;
        border-radius: 999px;
        background: linear-gradient(165deg, var(--af-accent) 30%, color-mix(in srgb, var(--af-accent) 88%, #5a1030));
        color: var(--af-pill-ink, #2a1b3d);
        --af-lead: var(--af-pill-ink, #2a1b3d);
        box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.5), 0 26px 48px -22px var(--af-accent);
        font-size: calc(var(--k, 1) * min(42cqh, 80cqw / var(--n, 3)));
      }
      :host([comp="pill"]) .pic {
        color: inherit;
      }
      :host([comp="pill"]) .say {
        margin: 34px 0 12px min(12cqw, 140px);
        padding: 28px 56px 34px;
        border-radius: 72px;
        background: var(--af-card);
        box-shadow: var(--af-card-shadow, none);
      }
      :host([comp="pill"]) h2 {
        margin: 0;
      }

      /* Fallblatt: jede Ziffer auf ihrem Blatt, der Satz als Zeile der Tafel */
      :host([comp="flap"]) .main {
        gap: 0.16em;
        font-size: calc(var(--k, 1) * min(46cqh, 110cqw / var(--n, 3)));
      }
      :host(:is([comp="flap"], [comp="tube"])) .big {
        display: flex;
        gap: 0.05em;
      }
      :host(:is([comp="flap"], [comp="tube"])) .big i {
        position: relative;
        display: grid;
        place-items: center;
        min-width: 0.78em;
        height: 1.16em;
        font-style: normal;
      }
      :host(:is([comp="flap"], [comp="tube"])) .big i.thin {
        min-width: 0.44em;
      }
      :host([comp="flap"]) .big i {
        border-radius: 0.07em;
        background: var(--af-flap-bg);
        color: var(--af-flap-ink);
        box-shadow: 0 0.04em 0.08em rgba(0, 0, 0, 0.4), inset 0 1px 0 rgba(255, 255, 255, 0.14);
      }
      :host([comp="flap"]) .big i::after,
      :host([comp="flap"]) .say::after {
        content: "";
        position: absolute;
        left: 0;
        right: 0;
        top: 50%;
        height: max(3px, 0.014em);
        margin-top: -1px;
        background: rgba(0, 0, 0, 0.72);
      }
      :host([comp="flap"]) .say {
        position: relative;
        margin-top: 34px;
        padding: 24px 32px 28px;
        border-radius: 12px;
        background: var(--af-card);
        border: var(--af-card-border, 0);
      }
      :host([comp="flap"]) .say::after {
        display: none;
      }
      :host([comp="flap"]) h2 {
        margin: 0;
      }

      /* Röhre: jede Ziffer glimmt in ihrem Glaskolben */
      :host([comp="tube"]) .main {
        font-size: calc(var(--k, 1) * min(40cqh, 100cqw / var(--n, 3)));
      }
      :host([comp="tube"]) .big {
        gap: 0.08em;
      }
      :host([comp="tube"]) .big i {
        height: 1.4em;
        border-radius: 0.36em 0.36em 0.08em 0.08em;
        border: 1px solid color-mix(in srgb, var(--af-accent) 34%, transparent);
        border-bottom: 0.05em solid color-mix(in srgb, var(--af-accent) 26%, #17181a);
        background:
          linear-gradient(100deg, transparent 12%, rgba(255, 255, 255, 0.13) 17% 21%, transparent 27%),
          radial-gradient(circle, color-mix(in srgb, var(--af-accent) 15%, transparent) 1px, transparent 1.5px) 0 0 / 9px 9px,
          radial-gradient(75% 55% at 50% 52%, color-mix(in srgb, var(--af-accent) 24%, transparent), transparent);
      }
      :host([comp="tube"]) .big i.thin {
        min-width: 0.5em;
        border-radius: 0.24em 0.24em 0.08em 0.08em;
      }

      /* Leitsystem: gelbes Schild mit Piktogramm, darunter der Hinweis */
      :host([comp="sign"]) .main {
        flex-direction: row-reverse;
        justify-content: flex-end;
        gap: 0.24em;
        padding: 0.1em 0.16em;
        border-radius: 14px;
        background: var(--af-f-sign, #ffc400);
        color: #141414;
        --af-lead: #141414;
        --af-photo-shadow: none;
        font-size: calc(var(--k, 1) * min(46cqh, 84cqw / var(--n, 3)));
      }
      :host([comp="sign"]) .big {
        line-height: 1.02;
      }
      :host([comp="sign"]) .pic {
        padding: 0.16em;
        border-radius: 0.08em;
        background: #141414;
        color: var(--af-f-sign, #ffc400);
      }
      /* die Uhr stünde auf dem Schild */
      :host([comp="sign"]) .body {
        margin-top: 40px;
      }
      :host([comp="sign"]) h2 {
        margin-top: 30px;
      }

      /* Swiss: Satz oben, darunter die Zahl so groß wie die Fläche */
      :host([comp="poster"]) .body {
        display: flex;
        flex-direction: column;
        justify-content: space-between;
        gap: 24px;
        height: 100%;
      }
      :host([comp="poster"]) .say {
        order: -1;
        padding-right: 170px;
      }
      :host([comp="poster"]) h2 {
        margin: 0;
        line-height: 0.98;
      }
      :host([comp="poster"]) .main {
        justify-content: space-between;
        align-items: flex-end;
        padding-top: 26px;
        border-top: 4px solid var(--af-ink);
        font-size: calc(var(--k, 1) * min(78cqh, 92cqw / (var(--n, 3) * 0.5)));
      }
      :host([comp="poster"]) .big {
        line-height: 0.76;
        margin-left: -0.04em;
        padding-bottom: 0.02em;
      }
      :host([comp="poster"]) .pic {
        font-size: 0.36em;
      }

      /* Farbfeld: zwei Flächen von Kante zu Kante, die Zahl unten, der Satz daneben */
      :host([comp="field"]) {
        width: auto;
        height: auto;
        padding: 0;
        margin: var(--af-loose-bleed, 0);
      }
      :host([comp="field"]) .now {
        top: 44px;
        right: 48px;
        z-index: 1;
      }
      :host([comp="field"]) .body {
        display: grid;
        grid-template-columns: 1.15fr 1fr;
        gap: 0;
        height: 100%;
      }
      :host([comp="field"]) :is(.main, .say) {
        display: flex;
        flex-direction: column;
        justify-content: flex-end;
        align-items: flex-start;
        box-sizing: border-box;
        min-width: 0;
        padding: 56px 48px 60px;
        background: var(--af-field-3);
        transition: background-color var(--af-field-fade, 0s);
      }
      :host([comp="field"]) .main {
        justify-content: space-between;
        font-size: calc(var(--k, 1) * min(60cqh, 48cqw / (var(--n, 3) * 0.5)));
      }
      :host([comp="field"]) .say {
        background: var(--af-field-4);
      }
      :host([comp="field"]) .big {
        order: 1;
        line-height: 0.8;
        margin-left: -0.04em;
      }
      :host([comp="field"]) .pic {
        font-size: 0.4em;
      }
      :host([comp="field"]) h2 {
        margin: 0;
      }
      /* randlos: die Zeile unten rückt vom Rand ab, Zahl und Satz machen ihr Platz */
      :host([comp="field"]) .also {
        left: 48px;
        right: 48px;
        bottom: 48px;
      }
      :host([comp="field"][also]) :is(.main, .say) {
        padding-bottom: 132px;
      }

      /* immer mit Platz für die Zeile darunter: Ohne ihn ragt die Unterlänge der Riesenzahl hinaus und fit() schrumpft alles */
      :host([comp="poster"]) {
        padding-bottom: 92px;
      }

      /* Klar: zwei Hälften wie im StandBy */
      :host([comp="split"]) .body {
        display: grid;
        grid-template-columns: 1.15fr 1fr;
        align-items: center;
        gap: 40px;
      }
      :host([comp="split"]) .main {
        flex-direction: column;
        align-items: flex-start;
        gap: 0.05em;
        font-size: calc(var(--k, 1) * min(72cqh, 54cqw / (var(--n, 3) * 0.36)));
      }
      :host([comp="split"]) .big {
        line-height: 0.8;
      }
      :host([comp="split"]) .main:not(.solo) .pic {
        display: none;
      }
      :host([comp="split"]) h2 {
        margin: 0;
        font-size: max(48px, calc(var(--k, 1) * min(84px, 7cqw)));
      }

      /* Axel: unten auf einer Linie, die Zahl rechts */
      :host([comp="low"]) {
        justify-content: flex-end;
      }
      :host([comp="low"]) .body {
        display: grid;
        grid-template-columns: 1fr auto;
        align-items: end;
        gap: 48px;
        padding-bottom: 24px;
      }
      :host([comp="low"]) .say {
        order: -1;
      }
      :host([comp="low"]) .main {
        flex-direction: column-reverse;
        align-items: flex-end;
        gap: 0.1em;
        font-size: calc(var(--k, 1) * min(56cqh, 92cqw / var(--n, 3)));
      }
      /* Luft für die Unterlänge, sonst schrumpft fit() die ganze Seite */
      :host([comp="low"]) .big {
        line-height: 0.8;
        padding-bottom: 0.14em;
      }
      :host([comp="low"]) .pic {
        font-size: 0.5em;
      }

      /* Papier: Zeitungskopf – Schlagzeile zwischen den Linien, die Zahl darunter */
      :host([comp="mast"]) .body {
        margin-top: 56px;
      }
      :host([comp="mast"]) .say {
        padding: 26px 0 30px;
        border-top: 5px double var(--af-ink);
        border-bottom: 1px solid var(--af-ink);
      }
      :host([comp="mast"]) .body {
        display: flex;
        flex-direction: column-reverse;
      }
      :host([comp="mast"]) h2 {
        margin: 0;
        font-size: max(48px, calc(var(--k, 1) * min(128px, 11cqw)));
        line-height: 1;
      }
      :host([comp="mast"]) .main {
        justify-content: space-between;
        padding-top: 48px;
        font-size: calc(var(--k, 1) * min(38cqh, 80cqw / var(--n, 3)));
      }

      /* Analog: Zahl aus der Druckfarbe ausgespart */
      :host([comp="slab"]) .body {
        display: grid;
        grid-template-columns: 1.1fr 1fr;
        gap: 56px;
        height: 100%;
        box-sizing: border-box;
        padding-bottom: 28px;
      }
      :host([comp="slab"]) .say {
        order: -1;
        align-self: end;
        padding-top: 24px;
        border-top: 1px solid var(--af-ink);
      }
      :host([comp="slab"]) h2 {
        margin: 0;
        font-size: max(48px, calc(var(--k, 1) * min(96px, 7.6cqw)));
      }
      :host([comp="slab"]) .main {
        flex-direction: column-reverse;
        justify-content: space-between;
        align-items: flex-start;
        box-sizing: border-box;
        min-width: 0;
        padding: 48px;
        /* gedruckte Fläche mit feinem Passerrahmen */
        box-shadow: inset 0 0 0 14px var(--af-accent), inset 0 0 0 15px color-mix(in srgb, var(--af-slab-ink, #fbf6ea) 55%, transparent);
        background: var(--af-accent);
        color: var(--af-slab-ink, #fbf6ea);
        --af-lead: var(--af-slab-ink, #fbf6ea);
        font-size: calc(var(--k, 1) * min(50cqh, 88cqw / var(--n, 3)));
      }
      :host([comp="slab"]) .pic {
        color: inherit;
      }
      /* Ohne Zahl trägt das Bild die Farbfläche allein */
      :host([comp="slab"]) .solo .pic {
        font-size: calc(var(--k, 1) * min(50cqh, 60cqw));
      }
      :host([comp="slab"]) .now {
        right: auto;
        left: 0;
      }

      /* Rams: Gerätefront – Anzeige links, Lautsprecher rechts */
      :host([comp="device"]) .body {
        display: grid;
        grid-template-columns: 1fr auto;
        align-items: center;
        column-gap: 48px;
        margin-top: 60px;
        padding: 44px 48px 48px;
        border-radius: 28px;
        background: var(--af-card);
        border: var(--af-card-border, 0);
        box-shadow: var(--af-card-shadow, none);
      }
      :host([comp="device"]) .body::after {
        content: "";
        grid-area: 1 / 2 / 3 / 3;
        width: min(52cqh, 32cqw);
        aspect-ratio: 1;
        border-radius: 50%;
        background: radial-gradient(circle, color-mix(in srgb, var(--af-ink) 46%, var(--af-bg)) 0 2.6px, transparent 3.3px) 50% 50% / 15px 15px;
      }
      :host([comp="device"]) .main {
        font-size: calc(var(--k, 1) * min(42cqh, 58cqw / var(--n, 3)));
      }

      /* Terminal: Fenster mit Kopfzeile, Eingabezeile und Schreibmarke */
      :host([comp="term"]) .body {
        margin-top: 60px;
        padding: 0 40px 40px;
        border: 1px solid color-mix(in srgb, var(--af-ink) 60%, transparent);
      }
      :host([comp="term"]) .body::before {
        content: "";
        display: block;
        height: 40px;
        margin: 0 -40px 30px;
        border-bottom: 1px solid color-mix(in srgb, var(--af-ink) 60%, transparent);
        background: radial-gradient(circle, color-mix(in srgb, var(--af-ink) 70%, transparent) 0 4px, transparent 5px) 18px 50% / 22px 100% no-repeat, radial-gradient(circle, color-mix(in srgb, var(--af-ink) 40%, transparent) 0 4px, transparent 5px) 40px 50% / 22px 100% no-repeat, radial-gradient(circle, color-mix(in srgb, var(--af-ink) 22%, transparent) 0 4px, transparent 5px) 62px 50% / 22px 100% no-repeat;
      }
      :host([comp="term"]) .main {
        font-size: calc(var(--k, 1) * min(42cqh, 80cqw / var(--n, 3)));
      }
      :host([comp="term"]) h2::before {
        content: "> ";
        color: var(--af-accent);
      }
      :host([comp="term"]) h2::after {
        content: "";
        display: inline-block;
        width: 0.56em;
        height: 0.92em;
        margin-left: 0.2em;
        vertical-align: -0.12em;
        background: var(--af-ink);
      }

      /* Pixel: die Matrix füllt die Wand */
      :host([comp="led"]) .main {
        justify-content: space-between;
        font-size: calc(var(--k, 1) * min(66cqh, 92cqw / (var(--n, 3) * 0.7)));
      }
      :host(:is([comp="led"], [comp="neon"])) .pic svg.ic {
        --px: calc(1em / 24);
        stroke-width: 1.9;
        stroke-linecap: square;
        shape-rendering: crispEdges;
        -webkit-mask: conic-gradient(from 90deg at 18% 18%, #000 25%, transparent 0) 0 0 / var(--px) var(--px);
        mask: linear-gradient(90deg, transparent 18%, #000 0) 0 0 / var(--px) var(--px), linear-gradient(transparent 18%, #000 0) 0 0 / var(--px) var(--px);
        mask-composite: intersect;
      }
      :host([comp="led"]) .big {
        line-height: 0.86;
        margin-left: -0.04em;
      }
      :host([comp="led"]) h2 {
        margin-top: 24px;
        color: var(--af-accent-text);
      }

      /* Jahreszeiten: die Aussage links, rechts die Zeichnung der Jahreszeit */
      .season {
        position: absolute;
        right: 1cqw;
        top: calc(50% - min(36cqh, 21cqw) + 18px);
        width: min(72cqh, 42cqw);
        height: min(72cqh, 42cqw);
        overflow: visible;
        stroke-width: 1.7px;
        animation: far-float 11s ease-in-out infinite;
        animation-play-state: var(--af-live, paused);
      }
      .season * {
        vector-effect: non-scaling-stroke;
      }
      :host([comp="season"]) .body {
        max-width: 54cqw;
      }
      :host([comp="season"]) .main {
        font-size: calc(var(--k, 1) * min(44cqh, 74cqw / var(--n, 3)));
      }
      :host([comp="season"]) h2 {
        font-size: max(48px, calc(var(--k, 1) * min(88px, 8cqw)));
      }

      /* Leises Leben je Aufbau (motion.idle: live, sonst angehalten). Bewegung nur nach oben: nach unten würde fit() messen */
      :host([comp="mark"]) .body::after,
      :host([comp="enso"]) .main::before,
      :host([comp="dial"]) .main::after,
      :host([comp="axis"]) .say::after,
      :host([comp="tube"]) .big i,
      :host([comp="neon"]) .say {
        animation: far-ember 6s ease-in-out infinite;
        animation-play-state: var(--af-live, paused);
      }
      :host([comp="tube"]) .big i:nth-child(2n) {
        animation-duration: 7.3s;
      }
      :host([comp="tube"]) .big i,
      :host([comp="neon"]) .say {
        --ember: 0.8;
      }
      :host([comp="enso"]) .main::before {
        --ember: 0.6;
      }
      @keyframes far-ember {
        50% {
          opacity: var(--ember, 0.35);
        }
      }
      :host([comp="pill"]) :is(.main, .say),
      :host([comp="cut"]) .say,
      :host([comp="lens"]) .say {
        animation: far-float 7s ease-in-out infinite;
        animation-play-state: var(--af-live, paused);
      }
      :host([comp="pill"]) .say {
        animation-duration: 8.6s;
      }
      @keyframes far-float {
        50% {
          transform: translateY(-9px);
        }
      }
      :host([comp="term"]) h2::after {
        animation: far-cursor 1.2s steps(1) infinite;
        animation-play-state: var(--af-live, paused);
      }
      @keyframes far-cursor {
        50% {
          opacity: 0;
        }
      }
      @media (prefers-reduced-motion: reduce) {
        :host .body,
        :host .body *,
        :host .body::after,
        :host .body *::before,
        :host .body *::after,
        .season {
          animation: none !important;
        }
      }

      /* hochkant: untereinander */
      @container (aspect-ratio < 1) {
        /* Wäsche hochkant: ein Gerät mittig untereinander, mehrere als Zeilen */
        .wash {
          grid-auto-flow: row;
          --d: calc(var(--k, 1) * min(76cqh / var(--n), 42cqw));
        }
        .run {
          flex-direction: row;
          gap: 44px;
          text-align: left;
        }
        .tell {
          flex: 1;
        }
        .wash.one {
          --d: calc(var(--k, 1) * min(56cqh, 88cqw));
        }
        .one .run {
          flex-direction: column;
          gap: 44px;
          text-align: center;
        }
        .one .tell {
          flex: none;
        }
        .main {
          font-size: calc(var(--k, 1) * min(30cqh, 165cqw / var(--n, 3)));
        }
        :host(:is([comp="band"], [comp="low"], [comp="season"])) .main {
          font-size: calc(var(--k, 1) * min(30cqh, 165cqw / var(--n, 3)));
        }
        :host(:is([comp="pane"], [comp="pill"], [comp="sign"], [comp="flap"], [comp="tube"], [comp="mast"], [comp="term"])) .main {
          font-size: calc(var(--k, 1) * min(28cqh, 128cqw / var(--n, 3)));
        }
        :host([comp="tile"]) .main {
          font-size: calc(var(--k, 1) * min(24cqh, 150cqw / var(--n, 3)));
        }
        :host([comp="print"]) .body,
        :host([comp="tile"]) .body,
        :host([comp="block"]) .body {
          grid-template-columns: 1fr;
        }
        :host([comp="tile"]) .body {
          grid-template-rows: 1fr 1fr;
        }
        :host([comp="half"]) .body {
          grid-template: 1fr auto / 1fr;
          gap: 44px;
          box-sizing: border-box;
          padding: 72px 0 24px;
        }
        :host([comp="half"]) .main {
          font-size: calc(var(--k, 1) * min(26cqh, 135cqw / var(--n, 3)));
        }
        :host([comp="dock"]) .main,
        :host([comp="bento"]) .main {
          font-size: calc(var(--k, 1) * min(32cqh, 165cqw / var(--n, 3)));
        }
        :host([comp="dock"]) .body {
          padding: 40px 40px 46px;
        }
        :host([comp="dock"]) .main:not(.solo) .pic {
          right: 40px;
          top: 40px;
          font-size: 26cqw;
        }
        :host([comp="dock"]) .body::before {
          right: calc(40px + 13cqw - 80cqw);
          top: calc(40px + 13cqw - 80cqw);
          width: 160cqw;
          height: 160cqw;
        }
        :host([comp="bento"]) .main {
          flex-direction: column-reverse;
          align-items: flex-start;
          padding: 44px 40px;
        }
        :host([comp="bento"]) .say {
          padding: 28px 40px 32px;
        }
        :host([comp="season"]) .body {
          max-width: none;
          margin-top: auto;
          padding-bottom: 4cqh;
        }
        .season {
          right: 4cqw;
          top: 9cqh;
          width: min(44cqh, 84cqw);
          height: min(44cqh, 84cqw);
        }
        :host([comp="app"]) .main {
          font-size: calc(var(--k, 1) * min(28cqh, 135cqw / var(--n, 3)));
        }
        /* die Zahl füllt gut die halbe Breite – sonst ist sie schmaler als ihr eigener Satz */
        :host(:is([comp="axis"], [comp="lens"], [comp="neon"], [comp="mark"])) .main {
          font-size: calc(var(--k, 1) * min(30cqh, 175cqw / var(--n, 3)));
        }
        :host([comp="mark"]) .main {
          flex-direction: column;
          align-items: flex-start;
          gap: 0.1em;
        }
        :host([comp="mark"]) .main:not(.solo) .pic {
          font-size: 0.42em;
        }
        :host([comp="print"]) .main {
          padding: 32px 0 0;
          border-left: 0;
          border-top: 1px solid var(--af-ink);
          font-size: calc(var(--k, 1) * min(28cqh, 135cqw / var(--n, 3)));
        }
        :host([comp="block"]) .main {
          --d: calc(var(--k, 1) * min(44cqh, 84cqw));
        }
        :host([comp="pane"]) .body {
          padding: 40px 36px 46px;
        }
        :host(:is([comp="enso"], [comp="arch"], [comp="well"], [comp="cut"], [comp="frame"], [comp="paper"], [comp="chart"], [comp="split"], [comp="low"], [comp="slab"], [comp="device"])) .body {
          grid-template-columns: 1fr;
          gap: 44px;
        }
        :host(:is([comp="enso"], [comp="arch"], [comp="well"], [comp="cut"], [comp="frame"], [comp="paper"], [comp="chart"])) .main {
          --d: calc(var(--k, 1) * min(44cqh, 74cqw));
        }
        :host([comp="field"]) .body {
          grid-template: 1.2fr 1fr / 1fr;
        }
        :host([comp="field"]) .main {
          font-size: calc(var(--k, 1) * min(34cqh, 84cqw / (var(--n, 3) * 0.5)));
        }
        :host([comp="cut"]) .say::before {
          left: 72px;
          top: -19px;
          transform: rotate(135deg);
        }
        :host([comp="low"]) .main {
          align-items: flex-start;
          order: -1;
        }
        :host([comp="split"]) h2 {
          font-size: max(48px, calc(var(--k, 1) * min(96px, 11cqw)));
        }
        :host([comp="split"]) .main {
          font-size: calc(var(--k, 1) * min(40cqh, 90cqw / (var(--n, 3) * 0.42)));
        }
        :host([comp="slab"]) .body {
          grid-template-rows: 1fr auto;
          box-sizing: border-box;
          padding-top: 72px;
        }
        :host([comp="slab"]) .say {
          order: 0;
        }
        :host([comp="slab"]) .main {
          font-size: calc(var(--k, 1) * min(34cqh, 165cqw / var(--n, 3)));
        }
        :host([comp="device"]) .main {
          font-size: calc(var(--k, 1) * min(30cqh, 100cqw / var(--n, 3)));
        }
        :host([comp="device"]) .body::after {
          grid-area: auto;
          order: -1;
          width: min(26cqh, 60cqw);
        }
        :host([comp="mark"]) .body {
          padding: 40px 36px 46px;
        }
        :host([comp="axis"]) .body {
          padding: var(--af-plate-pad-tall, 0);
        }
        :host([comp="lens"]) .say {
          padding: 34px 40px 40px;
          border-radius: 64px;
        }
        :host([comp="pill"]) .say {
          margin-left: 0;
          padding: 28px 40px 34px;
        }
      }
    `];T("af-important",U);T("af-far",I);var ua=z`
  /* ── Formen: füllen die Höhe, der Kopf bleibt oben ── */
  :host(:not([form="cards"])) {
    justify-content: flex-start;
    gap: 28px;
  }
  :host(:not([density="compact"])[form="cards"]) .cols {
    grid-auto-rows: minmax(min(42cqi, 330px), auto);
  }
  :host(:not([density="compact"])[form="cards"]) .col {
    zoom: var(--af-f-zoom, 1.12);
  }
  /* Bilderbuch: oben stehen Mond und Sonne – die Seite rückt nach unten, damit die Überschrift frei bleibt */
  :host([comp="cut"][form="cards"]) {
    justify-content: flex-end;
  }
  @container (min-width: 861px) {
    :host(:is([form="cards"], [form="layers"])) .cols {
      grid-template-columns: 1.38fr 1fr 1.22fr;
    }
  }
  :host([form="layers"]) .col {
    display: flex;
    flex-direction: column;
  }
  :host([form="layers"]) .col .ct {
    margin-bottom: auto;
    padding-bottom: 18px;
  }
  :host([form="fields"]) .col {
    zoom: 1.32;
  }
  :host([form="layers"]) .col {
    zoom: 1.1;
  }
  .past {
    opacity: 0.45;
  }
  .rules,
  .board {
    display: grid;
    grid-auto-rows: minmax(min-content, 1fr);
    max-height: calc(var(--n) * 90px);
    align-self: start;
    height: 100%;
  }
  .round .rules {
    align-self: center;
    height: auto;
  }
  .r {
    display: grid;
    grid-template-columns: calc(132px * var(--af-fs, 1)) minmax(0, 1fr) auto;
    align-content: center;
    align-items: baseline;
    gap: 18px;
    padding: calc(15px * var(--af-dense, 1)) 0;
    border-top: 1px solid var(--rule-c, var(--af-line));
    font-size: calc(28px * var(--af-fs, 1));
    line-height: 1.2;
  }
  .r .rl,
  .r .rx {
    font-size: calc(21px * var(--af-fs, 1));
    color: var(--af-ink-2);
    white-space: nowrap;
  }
  .r .rt {
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }
  .r.next .rl {
    color: var(--af-accent-text);
  }
  .r.quiet .rt {
    color: var(--af-ink-2);
  }

  /* Zeitstrahl */
  .ln {
    flex: 1;
    min-height: 0;
    display: flex;
    flex-direction: column;
    justify-content: flex-end;
    gap: calc(20px * var(--af-dense, 1));
  }
  .all {
    display: flex;
    flex-wrap: wrap;
    gap: 10px;
    margin-bottom: auto;
  }
  .tag {
    padding: 8px 18px 9px;
    border: var(--af-card-border, 1px solid var(--af-line));
    border-radius: min(999px, var(--af-card-radius, 99px));
    background: var(--af-accent-soft);
    font-size: calc(22px * var(--af-fs, 1));
  }
  .lane {
    position: relative;
    height: calc(56px * var(--af-dense, 1));
  }
  .lane > i {
    position: absolute;
    bottom: 0;
    height: 12px;
    border-radius: var(--af-bar-radius, 6px);
    background: var(--af-accent);
  }
  .lt {
    position: absolute;
    bottom: 20px;
    max-width: 60%;
    font-size: calc(28px * var(--af-fs, 1));
    line-height: 1.15;
    white-space: nowrap;
  }
  .lt .num {
    color: var(--af-ink-2);
    margin-right: 0.2em;
  }
  .axis {
    position: relative;
    height: calc(92px * var(--af-fs, 1));
    margin-top: 10px;
    border-top: 1.5px solid var(--af-ink-3);
  }
  .gone {
    position: absolute;
    left: 0;
    top: -2.5px;
    height: 3px;
    background: linear-gradient(90deg, transparent, var(--af-accent));
  }
  .nowline {
    position: absolute;
    bottom: 100%;
    width: 1px;
    height: min(46cqi, 330px);
    background: linear-gradient(transparent, var(--af-accent));
    opacity: 0.8;
  }
  .nowline i {
    position: absolute;
    left: -6px;
    bottom: -7px;
    width: 13px;
    height: 13px;
    border-radius: 50%;
    background: var(--af-accent);
  }
  .tk {
    position: absolute;
    top: 0;
    padding: 14px 0 0 8px;
    border-left: 1px solid var(--af-ink-3);
    font-size: calc(18px * var(--af-fs, 1));
    color: var(--af-ink-3);
  }
  .tw {
    display: flex;
    align-items: center;
    gap: 7px;
    margin-top: 8px;
    font-size: calc(22px * var(--af-fs, 1));
    color: var(--af-ink);
  }
  .tw .ic {
    font-size: 26px;
    color: var(--af-ink-2);
  }
  .foot {
    display: flex;
    flex-wrap: wrap;
    gap: 14px 52px;
    padding-top: 22px;
    border-top: 1px solid var(--af-line);
  }
  .fw {
    display: flex;
    align-items: center;
    gap: 14px;
    font-size: calc(22px * var(--af-fs, 1));
  }
  .fw > :is(svg, .ic, .binic) {
    width: 38px;
    height: 38px;
    flex: none;
    font-size: 38px;
  }
  .fw > .ic {
    color: var(--af-accent);
  }
  .fw small {
    display: block;
    font-size: calc(17px * var(--af-fs, 1));
    color: var(--af-ink-3);
  }

  /* Blatt */
  .sheet {
    flex: 1;
    min-height: 0;
    display: grid;
    grid-template-columns: minmax(auto, 0.62fr) 1fr;
    gap: 56px;
  }
  .date {
    display: flex;
    flex-direction: column;
    justify-content: flex-start;
    padding-top: 18px;
    border-top: 2px solid var(--af-ink);
  }
  .wd,
  .mo {
    font-size: calc(30px * var(--af-fs, 1));
  }
  .wd {
    margin-bottom: 0.3em;
  }
  .mo {
    color: var(--af-ink-2);
  }
  .dn {
    margin: 0.02em 0 0.04em -0.03em;
    font-size: min(300px, 27cqi);
    line-height: 0.96;
    /* Ziffern von Newsreader sitzen zu hoch in ihrer Zeile und klebten am Wochentag */
    position: relative;
    top: var(--af-num-drop, 0);
  }
  :host([form="sheet"]) .rules {
    --rule-c: color-mix(in srgb, var(--af-ink) 34%, transparent);
  }
  :host([form="sheet"]) .r:first-child {
    border-top: 2px solid var(--af-ink);
  }

  /* Tafel */
  .board {
    flex: 1;
    width: 100%;
    min-height: 0;
    gap: var(--af-f-b-gap, 8px);
  }
  .b {
    display: grid;
    grid-template-columns: calc(150px * var(--af-fs, 1)) 44px minmax(0, 1fr) auto;
    align-items: center;
    gap: 20px;
    min-height: calc(60px * var(--af-dense, 1));
    padding: 0 22px 0 8px;
    border-radius: var(--af-f-b-r, 6px);
    border: var(--af-f-b-line, 0);
    background: var(--af-f-b-bg, var(--af-card, var(--af-surface)));
    font-size: calc(28px * var(--af-fs, 1));
    font-weight: 600;
  }
  .bw {
    display: grid;
    place-items: center;
    height: calc(100% - 14px);
    border-radius: 4px;
    background: var(--af-f-bw-bg, var(--af-flap-bg, color-mix(in srgb, var(--af-ink) 10%, transparent)));
    color: var(--af-f-bw-ink, var(--af-flap-ink, inherit));
    font-size: calc(24px * var(--af-fs, 1));
  }
  .b.next .bw {
    background: var(--af-f-bw-on, var(--af-accent));
    color: var(--af-bg);
  }
  .bi {
    font-size: 30px;
    color: var(--af-ink-2);
  }
  .bt {
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }
  .bx {
    font-size: calc(24px * var(--af-fs, 1));
    color: var(--af-ink-2);
  }
  .b.quiet .bt {
    color: var(--af-ink-2);
    font-weight: 500;
  }

  /* Großes Feld */
  .hero {
    flex: 1;
    min-height: 0;
    display: grid;
    grid-template: "l a" 1fr "l b" auto / 1.45fr 1fr;
    gap: 22px;
  }
  .hero .col {
    display: flex;
    flex-direction: column;
    justify-content: center;
  }
  .hero :is(.two, .three) {
    zoom: 1.25;
  }
  .hero .rest .ev,
  .hero .rest .note {
    zoom: 1.2;
  }
  .hero .lead {
    grid-area: l;
    justify-content: flex-start;
    background: var(--af-f-lead, linear-gradient(160deg, color-mix(in srgb, var(--af-accent) 86%, #0a0f22), color-mix(in srgb, var(--af-accent) 58%, #0a0f22)));
    border: 0;
    --af-ink: var(--af-f-on-lead, var(--af-on-accent, #fff));
    --af-ink-2: color-mix(in srgb, var(--af-f-on-lead, var(--af-on-accent, #fff)) 88%, transparent);
    --af-ink-3: color-mix(in srgb, var(--af-f-on-lead, var(--af-on-accent, #fff)) 78%, transparent);
    --af-line: color-mix(in srgb, var(--af-f-on-lead, var(--af-on-accent, #fff)) 26%, transparent);
    --af-accent-text: var(--af-f-on-lead, var(--af-on-accent, #fff));
    --af-lead: var(--af-f-on-lead, var(--af-on-accent, #fff));
    color: var(--af-f-on-lead, var(--af-on-accent, #fff));
  }
  .ht {
    font-size: min(150px, 14cqi);
    line-height: 0.95;
    margin-top: 10px;
  }
  .hx {
    margin-top: 14px;
    font-size: calc(46px * var(--af-fs, 1));
    line-height: 1.1;
    overflow-wrap: anywhere;
  }
  .rest {
    margin-top: auto;
    padding-top: 18px;
  }

  /* Speisekarte */
  :host([form="menu"]) {
    align-items: center;
    justify-content: center;
    text-align: center;
    padding-top: var(--af-f-menu-top, 0);
  }
  .menu {
    display: grid;
    gap: calc(16px * var(--af-dense, 1));
    justify-items: center;
  }
  .mi {
    font-family: var(--af-display);
    font-size: calc(38px * var(--af-fs, 1));
    line-height: 1.15;
  }
  .mi small {
    display: block;
    margin-bottom: 2px;
    font-size: calc(19px * var(--af-fs, 1));
    line-height: 1.6;
    letter-spacing: 0.12em;
    color: var(--af-accent-text);
  }
  .orn {
    width: min(420px, 60cqi);
    height: 9px;
    margin: 12px 0 8px;
    background: var(--af-axis-rule, linear-gradient(90deg, transparent, var(--af-accent), transparent) 50% 50% / 100% 1px no-repeat);
  }
  .ml {
    font-size: calc(24px * var(--af-fs, 1));
    color: var(--af-ink-2);
  }

  /* Brief */
  :host([form="letter"]) {
    justify-content: center;
  }
  .letter {
    max-width: 25em;
    font-family: var(--af-display);
    font-size: calc(46px * var(--af-fs, 1));
    font-size-adjust: none;
    font-weight: max(300, var(--af-clock-weight, 300));
    line-height: 1.36;
    text-wrap: balance;
  }
  .letter p {
    margin: 0 0 0.6em;
    color: var(--af-ink-2);
  }
  .letter em {
    font-style: normal;
    color: var(--af-ink);
    text-decoration: underline;
    text-decoration-color: color-mix(in srgb, var(--af-accent) 70%, transparent);
    text-decoration-thickness: 2px;
    text-underline-offset: 0.2em;
  }

  /* Tageskreis */
  .round {
    flex: 1;
    min-height: 0;
    display: grid;
    grid-template-columns: auto minmax(0, 1fr);
    gap: 64px;
    align-items: center;
  }
  .clock {
    height: min(100%, 470px);
    aspect-ratio: 1;
    overflow: visible;
  }
  .clock .g {
    fill: none;
    stroke: var(--af-ink-3);
    stroke-width: 1;
  }
  .clock .thin {
    stroke: var(--af-line);
  }
  .clock .m {
    stroke: var(--af-ink-3);
    stroke-width: 0.7;
  }
  .clock .h {
    stroke: var(--af-ink);
    stroke-width: 1.4;
  }
  .clock text {
    fill: var(--af-ink-2);
    font: 16px var(--af-sans);
  }
  .clock .ev {
    fill: none;
    stroke: var(--af-accent);
    stroke-width: 13;
    stroke-linecap: var(--af-f-cap, round);
  }
  .clock .wet {
    fill: none;
    stroke: var(--af-cold);
    stroke-width: 3;
  }
  .clock .hand {
    stroke: var(--af-ink);
    stroke-width: 2;
  }
  .clock .tip {
    fill: var(--af-ink);
  }
  .clock .mid {
    font-size: 56px;
    color: var(--af-accent);
  }
  .clock .hi {
    fill: var(--af-ink);
    font-family: var(--af-display);
    font-size: 54px;
    font-weight: var(--af-clock-weight, 300);
  }
  .clock .sm {
    font-size: 22px;
    fill: var(--af-ink-3);
  }

  /* Farbfelder: ohne Lücke bis an den Rand */
  :host([form="fields"]) {
    gap: 0;
    width: auto;
    height: auto;
    margin: var(--af-bleed, var(--af-loose-bleed, 0));
  }
  :host([form="fields"]) .top {
    padding: 44px 48px 34px;
    background: var(--af-field-1);
    transition: background-color var(--af-field-fade, 0s);
  }
  :host([form="fields"]) .cols {
    flex: 1;
    gap: 0;
    margin: 0;
  }
  :host([form="fields"]) .col {
    display: flex;
    flex-direction: column;
    padding: 26px 28px 30px 36px;
    border: 0;
    border-radius: 0;
    box-shadow: none;
    background: var(--af-field-2);
    transition: background-color var(--af-field-fade, 0s);
  }
  :host([form="fields"]) .col .ct {
    margin-bottom: auto;
  }
  :host([form="fields"]) .col:nth-child(2) {
    background: var(--tone, var(--af-field-3));
  }
  :host([form="fields"]) .col:nth-child(3) {
    background: var(--af-field-4);
  }
  /* schmale Felder: Zeichen über die Zahl statt sie abzuschneiden */
  :host([form="fields"]) .wx {
    flex-wrap: wrap;
  }
  :host([form="fields"]) .wx .hi {
    font-size: calc(120px * var(--af-fs, 1));
  }

  /* Papierbögen: überlappend, der linke liegt oben */
  /* oben rechts liegt die helle Welle: eine lange Überschrift bricht vorher um */
  @container (min-width: 861px) {
    :host([form="layers"]) .head {
      max-width: 68%;
    }
  }
  :host([form="layers"]) .cols {
    flex: 1;
    gap: 0;
    /* der dritte Bogen ragt nach unten hinaus – ohne den Rand gälte das als Platzmangel (fitToBox) und alles würde klein */
    margin: 0 0 28px;
  }
  :host([form="layers"]) .col {
    position: relative;
    z-index: 3;
    border: 0;
    border-radius: 34px;
    background: var(--af-paper-1);
    box-shadow: 8px 6px 18px -4px rgba(0, 0, 0, calc(var(--af-paper-depth, 0.3) * 1.5)), 1px 1px 2px rgba(0, 0, 0, var(--af-paper-depth, 0.3)), inset 0 1px 0 rgba(255, 255, 255, 0.16);
  }
  :host([form="layers"]) .col:nth-child(2) {
    z-index: 2;
    margin: 22px 0 -10px -34px;
    padding-left: 66px;
    background: var(--af-paper-2);
  }
  :host([form="layers"]) .col:nth-child(3) {
    z-index: 1;
    margin: 44px 0 -20px -34px;
    padding-left: 66px;
    background: var(--af-paper-3);
  }
  :host([form="layers"]) .bin .binic {
    width: 1.9em;
    height: 1.9em;
  }
  /* Der farbigste Bogen hat fast den Ton des Akzents: Schrift dort in Tinte */
  :host([form="layers"]) .col:nth-child(3) :is(.ct, .bin.soon .d) {
    color: var(--af-ink);
  }
  :host([form="layers"]) .col:nth-child(3) .note {
    color: var(--af-ink-2);
  }

  /* Hochformat */
  @container (max-width: 860px) {
    /* Hochkant: Zeitstrahl bleibt beim Kopf, statt unten zu kleben */
    .ln {
      flex: 0 1 auto;
      gap: calc(52px * var(--af-dense, 1));
      margin: 96px 0 40px;
    }
    .ln .all {
      margin-bottom: 40px;
    }
    .lane {
      height: calc(84px * var(--af-dense, 1));
    }
    .lane > i {
      height: 18px;
    }
    .lt {
      bottom: 30px;
      font-size: calc(38px * var(--af-fs, 1));
    }
    .sheet,
    .round,
    .hero {
      grid-template: none / 1fr;
      gap: 28px;
      align-content: start;
    }
    .hero .lead {
      grid-area: auto;
      min-height: 360px;
    }
    .clock {
      width: min(100%, 440px);
      height: auto;
      margin: 0 auto;
    }
    .date {
      display: grid;
      grid-template-columns: auto 1fr;
      align-items: end;
      column-gap: 20px;
    }
    .date .dn {
      grid-row: 1 / 3;
      font-size: 170px;
    }
    .date .wd {
      align-self: end;
    }
    :host([form="fields"]) .cols {
      grid-template-columns: 1fr 1fr;
    }
    :host([form="layers"]) .col:nth-child(2) {
      margin: -30px 0 0;
      padding: 60px 32px 30px;
    }
    :host([form="layers"]) .col:nth-child(3) {
      margin: 0 0 -30px -30px;
      padding: 40px 32px 30px 60px;
    }
  }
`,M=class extends D{constructor(){super(...arguments);this.events=[];this.onForecast=()=>this.requestUpdate()}get calendars(){return O(this.hass,this.options.calendars)}get weather(){return this.options.weather??Object.keys(this.hass?.states??{}).find(a=>a.startsWith("weather."))}disconnectedCallback(){super.disconnectedCallback(),this.listening?.removeEventListener("change",this.onForecast),this.listening=void 0}shouldUpdate(a){return a.has("ctx")||a.has("options")||a.has("events")||super.shouldUpdate(a)}watched(){return[this.weather,...(this.options.bins??[]).map(a=>a.entity)]}willUpdate(){let a=this.ctx?.forecasts;a&&this.listening!==a&&(this.listening?.removeEventListener("change",this.onForecast),a.addEventListener("change",this.onForecast),this.listening=a),this.hass&&this.calendars.length&&K(this.hass,this.calendars,2).then(e=>{e!==this.events&&(this.events=e)})}day(){let a=Date.now(),e=this.events.filter(m=>{let g=w(m.start),u=w(m.end);return!g||!u?!1:P(m)?x(g)<=0&&u.getTime()>a:x(g)===0}).slice(0,5).map(m=>{let g=w(m.start),u=w(m.end),L=P(m);return{title:m.summary??"",time:L?"":b(g),from:L?-1:g.getHours()+g.getMinutes()/60,to:L?-1:x(u)>0?24:u.getHours()+u.getMinutes()/60,past:!L&&u.getTime()<a}}),i=this.events.find(m=>{let g=w(m.start);return!!g&&x(g)===1}),o=E(this.hass,this.weather),r=this.ctx?.forecasts.get(this.weather,"daily")??[],l=(this.ctx?.forecasts.get(this.weather,"hourly")??[]).filter(m=>new Date(m.datetime).getTime()>a-36e5),s=r.find(m=>x(new Date(m.datetime))===0)??r[0],d=l.find(m=>x(new Date(m.datetime))===0&&(m.precipitation_probability??0)>=50),n=s?.precipitation_probability,h=s?.condition??o?.state;return{todays:e,tomorrow:i&&`${P(i)?"":`${b(w(i.start))} `}${i.summary}`,weather:o&&{cond:h,tone:ca(Number(s?.temperature??o.attributes.temperature),o.attributes.temperature_unit),hi:H(s?.temperature??o.attributes.temperature,0,"\xB0"),lo:s?.templow!=null?H(s.templow,0,"\xB0"):"",rainAt:d&&b(new Date(d.datetime)),note:d?p("Regen ab etwa {time} Uhr",{time:b(new Date(d.datetime))}):n!=null&&n>=30?p("Regenrisiko {n} %",{n:B(n,0)}):p("Trocken")},hourly:l.filter(m=>x(new Date(m.datetime))===0),bins:ma(this.hass,{bins:this.options.bins,days:2}).flatMap(m=>m.bins.map(g=>({...g,days:m.days})))}}binRows(a,e=!0){return a.map(i=>t`<div class="bin ${i.days<=1?"soon":""}">${A(i.name,i.color,N(i.days))}<span>${i.name}</span>${e?t`<span class="d">${k(i.days)}</span>`:f}</div>`)}evRows(a){return a.map(e=>t`<div class="ev ${e.past?"past":""}"><span class="when num">${e.time||p("ganztags")}</span><span class="what">${e.title}</span></div>`)}sky(a,e="hi"){return t`<div class="wx">
        ${v(q(a.cond))}
        <div>
          <div class="${e} display num">${a.hi}</div>
          ${a.lo?t`<div class="lo num">${a.lo}</div>`:f}
        </div>
      </div>
      <div class="cond">${S(a.cond)}</div>
      <div class="note">${a.note}</div>`}caption(a,e){return t`<div class="ct">${a}${e}</div>`}evening(a){return a.some(e=>e.days===1)?t`<div class="note">${p("Heute Abend rausstellen")}</div>`:f}areas(a){let e=a.bins.length>0&&a.bins.every(i=>i.days===a.bins[0].days);return t`<div class="cols">
      <div class="col">
        ${this.caption(y(new Date,_(this.events)),p("Termine heute"))}
        ${a.todays.length?this.evRows(a.todays):t`<div class="calm">${p("Heute keine Termine")}</div>`}
        ${a.tomorrow?t`<div class="note">${p("Morgen")}: ${a.tomorrow}</div>`:f}
      </div>
      ${a.weather?t`<div class="col" style="--tone:${a.weather.tone}">${this.caption(v("sun"),p("Wetter heute"))}${this.sky(a.weather)}</div>`:f}
      <div class="col">
        ${this.caption(v("bin"),`${p("M\xFCll")}${e?` \xB7 ${k(a.bins[0].days)}`:""}`)} ${a.bins.length?this.binRows(a.bins,!e):t`<div class="calm">${p("Keine Abholung")}</div>`} ${this.evening(a.bins)}
      </div>
    </div>`}line(a){let e=new Date,i=e.getHours()+e.getMinutes()/60,o=a.todays.filter(n=>n.time),r=Math.min(6,Math.floor(Math.min(i,...o.map(n=>n.from)))),l=n=>(n-r)/(24-r)*100,s=r<3?4:3,d=Array.from({length:Math.floor((24-r)/s)+1},(n,h)=>r+h*s).filter(n=>n<24);return t`<div class="ln">
        <div class="all">
          ${a.todays.filter(n=>!n.time).map(n=>t`<span class="tag">${n.title}</span>`)}
          ${a.todays.length?f:t`<span class="calm">${p("Heute keine Termine")}</span>`}
        </div>
        ${o.map(n=>{let h=l(n.from)>58,m=Math.max(1.6,l(n.to)-l(n.from));return t`<div class="lane ${n.past?"past":""}">
            <div class="lt" style=${h?`right:${100-Math.min(100,l(n.from)+m)}%`:`left:${l(n.from)}%`}><span class="num">${n.time}</span> ${n.title}</div>
            <i style="left:${l(n.from)}%;width:${m}%"></i>
          </div>`})}
        <div class="axis">
          <span class="nowline" style="left:${l(i)}%"><i class="beat"></i></span>
          <span class="gone" style="width:${l(i)}%"></span>
          ${d.map(n=>{let h=a.hourly.find(m=>new Date(m.datetime).getHours()===n);return t`<div class="tk" style="left:${l(n)}%"><span class="num">${String(n).padStart(2,"0")}</span>${h?t`<span class="tw num">${v(q(h.condition))}${H(h.temperature,0,"\xB0")}</span>`:f}</div>`})}
        </div>
      </div>
      ${this.foot(a)}`}foot(a){return t`<div class="foot">
      ${a.weather?t`<div class="fw">${v(q(a.weather.cond))}<span>${S(a.weather.cond)}, <span class="num">${[a.weather.lo,a.weather.hi].filter(Boolean).join(" \u2013 ")}</span><small>${a.weather.note}</small></span></div>`:f}
      ${a.bins.slice(0,3).map(e=>t`<div class="fw">${A(e.name,e.color,N(e.days))}<span>${e.name}<small>${k(e.days)}</small></span></div>`)}
      ${a.tomorrow?t`<div class="fw">${y(ea(new Date,1))}<span>${a.tomorrow}<small>${p("morgen")}</small></span></div>`:f}
    </div>`}sheet(a){let e=new Date;return t`<div class="sheet">
      <div class="date">
        <div class="wd">${e.toLocaleDateString(R(),{weekday:"long"})}</div>
        <div class="dn display num">${e.getDate()}</div>
        <div class="mo">${e.toLocaleDateString(R(),{month:"long"})}</div>
      </div>
      ${this.ruled(a)}
    </div>`}ruled(a){let e=this.rows(a);return t`<div class="rules" style="--n:${e.length}">${e.map(i=>t`<div class="r ${i.cls??""}"><span class="rl num">${i.when}</span><span class="rt">${i.text}</span><span class="rx num">${i.extra??f}</span></div>`)}</div>`}rows(a){let e=a.todays.find(r=>r.time&&!r.past),i=a.todays.map(r=>({when:r.time||p("ganztags"),text:r.title,icon:v("calendar"),cls:r.past?"past":r===e?"next":"",at:r.from}));a.todays.length||i.push({when:p("heute"),text:p("Heute keine Termine"),icon:v("calendar"),cls:"quiet",at:-1});let o=a.weather;o&&i.push({when:o.rainAt??p("heute"),text:o.rainAt?p("Regen"):S(o.cond),extra:[o.lo,o.hi].filter(Boolean).join(" \u2013 "),icon:v(o.rainAt?"rain":q(o.cond)),cls:"sky",at:o.rainAt?Number(o.rainAt.slice(0,2)):23.8}),i.sort((r,l)=>r.at-l.at);for(let r of[...new Set(a.bins.map(l=>l.days))])i.push({when:k(r),text:W(a.bins.filter(l=>l.days===r).map(l=>l.name)),icon:v("bin"),cls:"bins",at:24});return a.tomorrow&&i.push({when:p("morgen"),text:a.tomorrow,icon:v("calendar"),cls:"quiet",at:25}),i}board(a){let e=this.rows(a);return t`<div class="board" style="--n:${e.length}">${e.map(i=>t`<div class="b ${i.cls??""}"><span class="bw num">${i.when}</span><span class="bi">${i.icon}</span><span class="bt">${i.text}</span><span class="bx num">${i.extra??f}</span></div>`)}</div>`}hero(a){let e=a.todays.find(o=>o.time&&!o.past)??a.todays.find(o=>!o.time),i=a.todays.filter(o=>o!==e&&!o.past);return t`<div class="hero">
      <div class="col lead">
        <div class="ct">${y(new Date,_(this.events))}${p("Als N\xE4chstes")}</div>
        <div class="ht display num">${e?e.time||p("ganztags"):p("Frei")}</div>
        <div class="hx">${e?.title??p("Heute keine Termine")}</div>
        <div class="rest">${this.evRows(i)}${a.tomorrow?t`<div class="note">${p("Morgen")}: ${a.tomorrow}</div>`:f}</div>
      </div>
      ${a.weather?t`<div class="col two">${this.sky(a.weather)}</div>`:f}
      <div class="col three">${a.bins.length?this.binRows(a.bins):t`<div class="calm">${p("Keine Abholung")}</div>`} ${this.evening(a.bins)}</div>
    </div>`}menu(a){let e=a.weather;return t`<div class="menu">
      ${a.todays.length?a.todays.map(i=>t`<div class="mi ${i.past?"past":""}"><small class="num">${i.time||p("ganztags")}</small><span>${i.title}</span></div>`):t`<div class="mi"><span>${p("Heute keine Termine")}</span></div>`}
      <i class="orn"></i>
      ${e?t`<div class="ml">${S(e.cond)}, <span class="num">${[e.lo,e.hi].filter(Boolean).join(" \u2013 ")}</span> · ${e.note}</div>`:f}
      ${[...new Set(a.bins.map(i=>i.days))].map(i=>t`<div class="ml">${W(a.bins.filter(o=>o.days===i).map(o=>o.name))} · ${k(i)}</div>`)}
      ${a.tomorrow?t`<div class="ml faint">${p("Morgen")}: ${a.tomorrow}</div>`:f}
    </div>`}letter(a){let e=a.weather,i=s=>t`<em class=${s.past?"past":""}>${s.time?t`<span class="num">${s.time}</span>\u00a0`:f}${s.title}</em>`,o=(s,d=` ${p("und")} `)=>s.map((n,h)=>h?t`${h===s.length-1?d:", "}${n}`:n),r=s=>s.charAt(0).toUpperCase()+s.slice(1),l=[...new Set([...a.bins.map(s=>s.days),...a.tomorrow?[1]:[]])].sort((s,d)=>s-d);return t`<div class="letter">
      <p>${a.todays.length?t`${p("Heute")}: ${o(a.todays.map(i))}.`:t`${p("Heute keine Termine")}.`}</p>
      ${e?t`<p>${S(e.cond)}, <span class="num">${[e.lo,e.hi].filter(Boolean).join(" \u2013 ")}</span>. ${e.note}.</p>`:f}
      ${l.map(s=>{let d=[W(a.bins.filter(n=>n.days===s).map(n=>n.name.replace(/ /g,"\xA0"))),s===1&&a.tomorrow?a.tomorrow.replace(/^(\d+[:.]\d+(?: [AP]M)?) /,"$1\xA0"):""].filter(Boolean);return t`<p>${r(k(s))}: ${o(d.map(n=>t`<em>${n}</em>`),", ")}.</p>`})}
    </div>`}dial(a){let e=new Date,i=e.getHours()+e.getMinutes()/60,o=(d,n)=>{let h=(d-12)/24*2*Math.PI;return[200+n*Math.sin(h),200-n*Math.cos(h)]},r=([d,n])=>`${d.toFixed(1)},${n.toFixed(1)}`,l=(d,n,h)=>`M${r(o(d,h))}A${h},${h} 0 ${n-d>12?1:0} 1 ${r(o(n,h))}`,s=a.weather;return t`<div class="round">
      <svg class="clock" viewBox="0 0 400 400" aria-hidden="true">
        <circle class="g" cx="200" cy="200" r="196" /><circle class="g" cx="200" cy="200" r="158" /><circle class="g thin" cx="200" cy="200" r="112" />
        ${Array.from({length:96},(d,n)=>$`<path class=${n%4?"m":"h"} d="M${r(o(n/4,196))}L${r(o(n/4,n%4?190:183))}" />`)}
        ${[0,3,6,9,12,15,18,21].map(d=>{let[n,h]=o(d,171);return $`<text x=${n} y=${h+5.5} text-anchor="middle" class="num">${d}</text>`})}
        ${a.todays.filter(d=>d.time).map(d=>$`<path class="ev ${d.past?"past":""}" d=${l(d.from,Math.max(d.from+.5,d.to),135)} />`)}
        ${s?.rainAt?$`<path class="wet" d=${l(Number(s.rainAt.slice(0,2)),Math.min(24,Number(s.rainAt.slice(0,2))+2),121)} />`:f}
        <path class="hand" d="M${r(o(i,112))}L${r(o(i,190))}" /><circle class="tip" cx=${o(i,112)[0]} cy=${o(i,112)[1]} r="5" />
        ${s?$`<svg class="mid" x="172" y="112" width="56" height="56">${v(q(s.cond))}</svg><text class="hi display num" x="200" y="222" text-anchor="middle">${s.hi}</text><text class="sm num" x="200" y="254" text-anchor="middle">${s.lo}</text>`:f}
      </svg>
      ${this.ruled(a)}
    </div>`}render(){let a=new Date,e=a.getHours(),i=e<11?p("Guten Morgen"):e<18?p("Guten Tag"):p("Guten Abend"),r=this.density({compact:[620,380]})==="compact"?"cards":ra("today",this.ctx,this.options.form);this.setAttribute("form",r),this.grows=r==="cards"||r==="fields"||r==="layers"?"free":!1,this.setAttribute("comp",sa(this.ctx));let l=this.day(),s=a.toLocaleDateString(R(),{weekday:"long",day:"numeric",month:"long"}),d=r==="hero"||r==="letter"||r==="dial"||r==="board",n=this.options.label??(d?i:C(this.hass,{type:"today",options:this.options},{events:this.events})?.text);return t`${this.options.label===!1?f:t`<div class="top"><div class="head display">${n}</div>
            <div class="sub">${d?s:r==="sheet"?i:`${i} \xB7 ${s}`}</div></div>`}
      ${r==="line"?this.line(l):r==="sheet"?this.sheet(l):r==="board"?this.board(l):r==="hero"?this.hero(l):r==="menu"?this.menu(l):r==="letter"?this.letter(l):r==="dial"?this.dial(l):this.areas(l)}`}};M.properties={...D.properties,events:{state:!0}},M.styles=[Z,z`
      :host {
        display: flex;
        flex-direction: column;
        /* Kopf und Spalten gehören zusammen: gemeinsam mittig statt mit einer Lücke dazwischen */
        justify-content: safe center;
        container-type: inline-size;
      }
      .head {
        font-size: calc(72px * var(--af-fs, 1));
        line-height: 1.08;
        text-wrap: balance;
      }
      .sub {
        font-size: calc(26px * var(--af-fs, 1));
        color: var(--af-ink-2);
        margin-top: 10px;
      }
      /* Spalten so hoch wie der längste Inhalt – statt leerer Kästen bis unten */
      .cols {
        display: grid;
        grid-template-columns: 1.5fr 1fr 1.12fr;
        gap: 28px;
        margin-top: 34px;
      }
      /* Hochformat und schmale Kacheln: Termine über die ganze Breite, Wetter und Müll darunter */
      @container (max-width: 860px) {
        .cols {
          grid-template-columns: 1fr 1fr;
        }
        .col:first-child:not(:last-child) {
          grid-column: 1 / -1;
        }
      }
      /* Spalten in der Kartenform des Stils – deckend, damit Hintergrundmotive nicht durch die Schrift laufen */
      .col {
        min-width: 0;
        padding: 30px 32px;
        border-radius: var(--af-card-radius, 24px);
        background:
          var(--af-card-art, none),
          linear-gradient(var(--af-card-tint, var(--af-cover-tint, transparent)), var(--af-card-tint, var(--af-cover-tint, transparent))),
          var(--af-card, var(--af-surface));
        border: var(--af-card-border, 1px solid var(--af-line));
        border-top: var(--af-card-rule, var(--af-card-border, 1px solid var(--af-line)));
        box-shadow: var(--af-card-shadow, none);
        clip-path: var(--af-card-clip, none);
        backdrop-filter: var(--af-card-filter, none);
        -webkit-backdrop-filter: var(--af-card-filter, none);
        animation: col-in 0.9s var(--af-ease) backwards;
      }
      .col:nth-child(2) {
        animation-delay: 0.12s;
      }
      .col:nth-child(3) {
        animation-delay: 0.24s;
      }
      @keyframes col-in {
        from {
          opacity: 0;
          transform: translateY(10px);
        }
      }
      .ct {
        display: flex;
        align-items: center;
        gap: 10px;
        font-size: calc(17px * var(--af-fs, 1));
        white-space: nowrap;
        letter-spacing: var(--af-label-track, 0.14em);
        text-transform: var(--af-label-case, uppercase);
        color: var(--af-accent-text);
        margin-bottom: 18px;
      }
      .ev {
        display: flex;
        gap: 16px;
        align-items: baseline;
        padding: calc(9px * var(--af-dense, 1)) 0;
        border-bottom: 1px solid var(--af-line);
      }
      .ev:last-of-type {
        border-bottom: 0;
      }
      .ev .when {
        /* Breit genug für „ganztags“ – Stile mit breiter Schrift (Terminal) setzen --af-time-col */
        width: var(--af-time-col, calc(92px * var(--af-fs, 1)));
        flex: none;
        /* „toute la journée“ bricht um; Uhrzeiten sind ein Wort */
        line-height: 1.15;
        font-size: calc(20px * var(--af-fs, 1));
        color: var(--af-ink-2);
      }
      .ev .what {
        font-size: calc(23px * var(--af-fs, 1));
        line-height: 1.25;
        min-width: 0;
        overflow: hidden;
        text-overflow: ellipsis;
        white-space: nowrap;
      }
      .ev.past {
        opacity: 0.45;
      }
      .note {
        font-size: calc(20px * var(--af-fs, 1));
        color: var(--af-ink-3);
        margin-top: 14px;
        line-height: 1.4;
        text-wrap: balance;
      }
      .calm {
        font-size: calc(24px * var(--af-fs, 1));
        color: var(--af-ink-2);
      }
      .wx {
        display: flex;
        align-items: center;
        gap: 18px;
      }
      .wx .ic {
        font-size: calc(76px * var(--af-fs, 1));
        color: var(--af-accent);
      }
      .wx .ic {
        stroke-width: calc(0.3px + var(--af-clock-weight, 300) * 0.0019px);
      }
      .wx .hi {
        font-size: calc(64px * var(--af-fs, 1));
        line-height: 1;
      }
      .wx .lo {
        font-size: calc(26px * var(--af-fs, 1));
        color: var(--af-ink-3);
      }
      .cond {
        font-size: calc(24px * var(--af-fs, 1));
        margin-top: 14px;
      }
      .bin {
        display: flex;
        flex-wrap: wrap;
        align-items: center;
        gap: 2px 12px;
        font-size: calc(23px * var(--af-fs, 1));
        padding: calc(6px * var(--af-dense, 1)) 0;
      }
      .bin .binic {
        width: 1.3em;
        height: 1.3em;
        flex: none;
      }
      .bin span {
        white-space: nowrap;
      }
      .bin .d {
        color: var(--af-ink-3);
        margin-left: auto;
        font-size: calc(18px * var(--af-fs, 1));
      }
      .bin.soon .d {
        color: var(--af-accent-text);
      }
      @media (prefers-reduced-motion: reduce) {
        .col {
          animation: none;
        }
      }
    `,ua];T("af-today",M);
