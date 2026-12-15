import{$ as pe,A as ee,F as te,G as ie,H as ae,I as M,J as ne,L as se,M as re,N as k,O as oe,Q as le,R as C,S as ce,T as de,Z as he,_ as fe,b as V,c as j,ca as ue,da as me,e as K,f as B,g as G,h as q,i as c,j as v,k as l,l as X,m as Y,n as f,o as y,q as F,s as Z,t as J,y as L,z as Q}from"./chunk-MXNLHFFI.js";import"./chunk-5BEVYMCJ.js";var be=Symbol.for(""),Ce=n=>{if(n?.r===be)return n?._$litStatic$},ve=n=>({_$litStatic$:n,r:be});var ge=new Map,W=n=>(o,...e)=>{let t=e.length,a,s,i=[],d=[],p,h=0,m=!1;for(;h<t;){for(p=o[h];h<t&&(s=e[h],(a=Ce(s))!==void 0);)p+=a+o[++h],m=!0;h!==t&&d.push(s),i.push(p),h++}if(h===t&&i.push(o[t]),m){let b=i.join("$$lit$$");(o=ge.get(b))===void 0&&(i.raw=i,ge.set(b,o=i)),e=d}return n(o,...e)},ye=W(l),Ve=W(X),je=W(Y);var Ee=(n,o)=>{if(o==="off")return"--af-photo-motion:none";let e=o==="soft"?.5:o==="strong"?1.8:1,t=0;for(let i of n)t=t*31+i.charCodeAt(0)|0;let a=[[.02,0,0,.12,-1.2,-.8],[.12,1,.6,.02,0,0],[.08,-2,0,.08,2,0],[.02,0,0,.12,1.2,.8]][Math.abs(t)%4],s=(i,d,p)=>`scale(${(1+i*e).toFixed(3)}) translate(${(d*e).toFixed(2)}%,${(p*e).toFixed(2)}%)`;return`--kb-a:${s(a[0],a[1],a[2])};--kb-b:${s(a[3],a[4],a[5])}`},Te=(n,o)=>{let e=o.widgets.filter(i=>i.type==="media").flatMap(i=>i.options?.entities??[]),a=(e.length?e:Object.keys(n?.states??{}).filter(i=>i.startsWith("media_player."))).map(i=>n?.states[i]).filter(i=>i?.attributes.entity_picture);return(a.find(i=>i.state==="playing")??a.find(i=>i.state==="paused"))?.attributes.entity_picture},N=n=>Math.max(.2,Math.min(5,Number(n.motion_duration))),E=n=>`url(${JSON.stringify(n)})`,ke={start:"flex-start",center:"center",end:"flex-end"},Ie={start:"left",center:"center",end:"right"},we=new Map,xe={none:"none",line:"1px solid var(--af-line)",accent:"1.5px solid var(--af-accent)"},Pe={none:"none",soft:"0 8px 24px rgba(0, 0, 0, 0.14)",strong:"0 18px 48px rgba(0, 0, 0, 0.32)"},_e=new Set(["hometiles","pills","clock","date","dayclock","text","image","camera","card","infoline","wordclock","pixel","radar","map","news","daily","pet","balance","today"]),Re=(n,o)=>n.look?.card??(!!o&&!_e.has(n.type)&&n.options?.style!=="card"&&n.options?.variant!=="card"),T=class extends y{constructor(){super(...arguments);this.motionCss="";this.photo=null;this.grid=pe.landscape;this.orientation="landscape";this.refresh=()=>this.requestUpdate();this.held=!1;this.tileCtxs=new Map}act(e,t){let a=e[t];a&&this.dispatchEvent(new CustomEvent("af-action",{detail:{action:a,widget:e},bubbles:!0,composed:!0}))}onDown(e){this.held=!1,clearTimeout(this.holdTimer),e.hold_action&&(this.holdTimer=window.setTimeout(()=>{this.held=!0,this.act(e,"hold_action")},600))}onClick(e,t){clearTimeout(this.holdTimer),this.held?(this.held=!1,e.stopPropagation()):t.tap_action&&(e.stopPropagation(),this.act(t,"tap_action"))}connectedCallback(){super.connectedCallback(),M.addEventListener("change",this.refresh),this.tick=window.setInterval(()=>{this.page?.widgets?.some(e=>e.show_if?.length)&&this.requestUpdate()},3e4)}disconnectedCallback(){super.disconnectedCallback(),M.removeEventListener("change",this.refresh),clearInterval(this.tick)}tileCtx(e){let t=this.keep?.has(e.id)?this.calmCtx:this.wctx,a=e.look??{};if(!t?.motion||a.motion!=="off"&&!(Number(a.motion_duration)>0))return t;let s=`${e.id}|${t===this.calmCtx}|${a.motion??""}|${a.motion_duration??""}`,i=this.tileCtxs.get(s);return i||(i={...t,motion:a.motion==="off"?{...t.motion,style:"off"}:{...t.motion,duration:N(a)}},this.tileCtxs.set(s,i)),i}willUpdate(e){if(!e.has("ctx")&&!e.has("page")&&!e.has("motionAt")&&this.wctx)return;let t=Q(this.ctx?.config?.design,this.page,this.ctx?.theme);this.wctx=this.ctx&&{...this.ctx,motion:t,motionAt:this.motionAt},this.calmCtx=this.wctx&&{...this.wctx,calm:!0},this.tileCtxs.clear(),this.motionCss=Object.entries(ee(t)).map(([a,s])=>`${a}:${s??"initial"}`).join(";")}renderWidget(e,t,a){let s=he[e.type],i=this.ctx?.gap!=null?(this.ctx.gap-this.grid.gap)/2:0,d=ue(this.grid,t),p={left:d.left+i,top:d.top+i,width:d.width-2*i,height:d.height-2*i},h=e.options??{},m=e.type==="dayclock"?"center":void 0,b=V(h.typeface),r=e.look??{},w=(S,A)=>`color-mix(in srgb, ${S} ${A}%, transparent)`,$=[`left:${p.left}px;top:${p.top}px;width:${p.width}px;height:${p.height}px;--af-i:${a}`,b?`--af-display:${b};--af-sans:${b}`:"",`--af-align:${ke[h.align??m]??"flex-start"}`,`--af-valign:${ke[h.valign??m]??"flex-start"}`,`--af-text-align:${Ie[h.align??m]??"left"}`,r.accent?`--af-accent:${r.accent};--af-accent-soft:${w(r.accent,14)}`:"",r.ink?`--af-ink:${r.ink};--af-ink-2:${w(r.ink,66)};--af-ink-3:${w(r.ink,40)};color:${r.ink}`:"",r.opacity!=null?`opacity:${Math.max(0,Math.min(100,Number(r.opacity)))/100}`:"",r.padding!=null?`padding:${Number(r.padding)}px`:"",r.motion==="off"?"--af-bar-anim:none;--af-curve-anim:none;--af-ring-anim:none;--af-dot-anim:none;--af-card-anim:none;--af-glide:0s":"",r.motion!=="off"&&Number(r.motion_duration)>0?`--af-tempo:${N(r)/L};--af-glide:${(.9*N(r)/L).toFixed(2)}s`:"",r.bg?`--af-card:${r.bg}`:"",r.bg_opacity!=null?`--af-card-alpha:${Math.max(0,Math.min(100,Number(r.bg_opacity)))}%`:"",r.radius!=null?`--af-card-radius:${Number(r.radius)}px`:"",r.border?`--af-card-border:${xe[r.border]};--af-card-rule:${xe[r.border]}`:"",r.glass===!0?"--af-card-filter:blur(22px) saturate(1.4)":r.glass===!1?"--af-card-filter:none":"",r.shadow?`--af-card-shadow:${Pe[r.shadow]}`:""].filter(Boolean).join(";");if(!s)return l`<div class="cell" style=${$}><div class="unknown">Unbekanntes Widget „${e.type}“</div></div>`;let x=ve(s.tag),g=["cell",e.tap_action||e.hold_action?"act":"",Re(e,this.ctx?.tiles)?"boxed":"",this.keep?.has(e.id)?"stay":""].filter(Boolean).join(" "),D=r.size&&Number(r.size)!==100?`zoom:${Number(r.size)/100}`:"";return l`<div
      class=${g}
      style=${$}
      data-widget=${e.id}
      @pointerdown=${()=>this.onDown(e)}
      @pointerup=${()=>clearTimeout(this.holdTimer)}
      @pointerleave=${()=>clearTimeout(this.holdTimer)}
      @click=${S=>this.onClick(S,e)}
    >
      ${ye`<${x} style=${D} ?nolabel=${r.label===!1} .hass=${this.hass} .options=${h} .ctx=${this.tileCtx(e)}></${x}>`}
    </div>`}updated(){se(this.renderRoot,this.page?.css)}cameraSource(e){let t=e.background??{type:"none"},a=(t.sources??[]).filter(i=>i?.url);if(!a.length)return{entity:t.entity,url:t.url,refresh:t.refresh,name:t.name};if(this.camPick?.page!==e.id){let i=((we.get(e.id)??-1)+1)%a.length;we.set(e.id,i),this.camPick={page:e.id,index:i}}let s=a[this.camPick.index%a.length];return{url:s.url,refresh:s.refresh??t.refresh,name:s.name}}render(){let e=this.page;if(!e)return f;let t=e.background??{type:"none"},a={display:this.ctx?.displayId,orientation:this.orientation},s=(e.widgets??[]).filter(u=>ne(this.hass,u.show_if,a)),i=me(e.widgets??[],this.orientation),d=s.filter(u=>i[u.id]),p=[...d].sort((u,U)=>i[u.id].y-i[U.id].y||i[u.id].x-i[U.id].x),h=e.palette==="night",m=this.ctx?.ambient,b=h||this.ctx?.still?"none":t.ambient??m?.type??"none",r=b==="weather"?fe(this.hass?.states[m?.weather??Object.keys(this.hass?.states??{}).find(u=>u.startsWith("weather."))??""]?.state):b,w=t.type==="color"&&t.color,$=t.type==="photo"||t.type==="camera"||t.type==="music",x=t.type==="music"?Te(this.hass,e):void 0,g=this.cameraSource(e),D=this.photo?Ee(this.photo.url,this.ctx?.config?.photos?.motion):"",S=this.getRootNode().host?.hasAttribute?.("evening")??!1,A=[h?"night":"",$?"onphoto":"",h||w||$||r==="flow"?"flat":""].join(" ");return l`<div class="root ${A}" style=${`${this.motionCss};${w?`background-color:${t.color}`:""}`}>
      ${t.type==="photo"&&this.photo?l`${this.photo.pair?l`<div class="photo duo" style=${D}><i style="background-image:${E(this.photo.url)}"></i><i style="background-image:${E(this.photo.pair)}"></i></div>`:l`<div class="photo ${this.photo.fit?"fit":""}" style="background-image:${E(this.photo.url)};--img:${E(this.photo.url)};${D}"></div>`}
            ${t.shade==="none"?f:l`<div class="shade ${t.shade??""}"></div>`}
            ${this.photo.credit?l`<div class="credit">${this.photo.credit}</div>`:f}`:f}
      ${t.type==="music"?l`<div class="mbg ${x?"":"none"}" style=${x?`background-image:${E(x)}`:""}></div>
            <div class="mveil"></div>`:f}
      ${t.type==="camera"&&(g.entity||g.url)?l`<af-camera-view
              class="bgcam"
              .hass=${this.hass}
              .entity=${g.url?void 0:g.entity}
              .url=${g.url}
              .mode=${g.refresh===0?"live":"snapshot"}
              .refresh=${g.refresh??20}
              .osd=${"KAMERA"}
            ></af-camera-view>
            ${t.shade==="none"?f:l`<div class="shade cam ${t.shade??""}"></div>`}
            ${g.name?l`<div class="credit">${g.name}</div>`:f}`:f}
      ${r!=="none"?l`<af-ambient .type=${r} .strength=${m?.strength??1} .speed=${m?.speed??"slow"} .calm=${S} .tint=${m?.color} .small=${!!this.ctx?.preview}></af-ambient>`:f}
      ${oe(d,u=>u.id,u=>this.renderWidget(u,i[u.id],p.indexOf(u)))}
    </div>`}};T.properties={hass:{attribute:!1},page:{attribute:!1},ctx:{attribute:!1},photo:{attribute:!1},grid:{attribute:!1},orientation:{attribute:!1},motionAt:{attribute:!1},keep:{attribute:!1}},T.styles=[ie,te,ae,v`
      :host {
        position: absolute;
        inset: 0;
        display: block;
      }
      .root {
        position: absolute;
        inset: 0;
        background-color: var(--af-bg);
        /* weiche Farbflächen des Stils (Glas, Aurora) – der fließende Verlauf ersetzt sie */
        /* Cover-Farben (sonst durchsichtig), darunter die weichen Farbflächen des Stils */
        background-image:
          radial-gradient(60% 70% at 12% 18%, var(--af-cover-1), transparent 62%),
          radial-gradient(55% 65% at 88% 26%, var(--af-cover-2), transparent 62%),
          radial-gradient(75% 70% at 58% 100%, var(--af-cover-3), transparent 64%),
          var(--af-bg-art, none);
        background-size: 100% 100%, 100% 100%, 100% 100%, var(--af-bg-size, auto);
        color: var(--af-ink);
        overflow: hidden;
      }
      .root.flat {
        background-image: none;
      }
      .photo {
        position: absolute;
        /* Galerie: Foto im Passepartout (Abstand, Rahmen) und ohne langsames Heranzoomen */
        inset: var(--af-photo-inset, 0);
        background: #050706 center / cover no-repeat;
        box-shadow: var(--af-photo-frame, none);
        /* E-Ink: Graustufen mit mehr Kontrast */
        filter: var(--af-photo-filter, none);
        animation: var(--af-photo-motion, kb 70s linear both);
      }
      /* Zwei Hochkant-Fotos nebeneinander */
      .photo.duo {
        display: flex;
        gap: var(--af-photo-gap, 6px);
        background-image: none !important;
      }
      .photo.duo i {
        flex: 1;
        background: center / cover no-repeat;
      }
      /* Ein Hochkant-Foto ganz, dahinter dasselbe Bild unscharf */
      .photo.fit {
        background-image: none !important;
        overflow: hidden;
      }
      .photo.fit::before,
      .photo.fit::after {
        content: "";
        position: absolute;
        inset: 0;
        background: var(--img) center / cover no-repeat;
      }
      .photo.fit::before {
        inset: -60px;
        filter: blur(40px) brightness(0.6);
      }
      .photo.fit::after {
        background-size: contain;
      }
      /* Hintergrund „Musik-Cover“: unscharf, leuchtend, langsam treibend – wie das Vollbild beim Liedwechsel */
      .mbg {
        position: absolute;
        inset: -80px;
        background: #000 center / cover no-repeat;
        filter: blur(70px) saturate(1.5) brightness(0.62);
        transform: scale(1.1);
        animation: var(--af-photo-motion, mbg-drift 40s linear both);
        transition: background-image 1.2s ease;
      }
      .mbg.none {
        background: radial-gradient(ellipse 60% 70% at 30% 40%, var(--af-accent), transparent 70%), #111;
        filter: blur(40px) brightness(0.5);
      }
      .mveil {
        position: absolute;
        inset: 0;
        background: linear-gradient(to right, rgba(0, 0, 0, 0.12), rgba(0, 0, 0, 0.38));
      }
      @keyframes mbg-drift {
        to {
          transform: scale(1.25) rotate(2deg);
        }
      }
      @keyframes kb {
        from {
          transform: var(--kb-a, scale(1.02));
        }
        to {
          transform: var(--kb-b, scale(1.12) translate(-1.2%, -0.8%));
        }
      }
      /* Zwei Hochkant-Fotos bewegen sich gegenläufig */
      .photo.duo {
        animation: none;
        overflow: hidden;
      }
      .photo.duo i {
        animation: var(--af-photo-motion, kb 70s linear both);
      }
      .photo.duo i + i {
        animation-direction: reverse;
      }
      /* Bleibende Widgets beim Seitenwechsel: sie stehen, der Rest blendet über (Dauer --t vom Display) */
      :host(.keep:not(.out)) .root > :not(.stay) {
        animation: af-in calc(var(--t) * 0.62) ease calc(var(--t) * 0.38) backwards;
      }
      :host(.keep.out) .root > :not(.stay) {
        animation: af-out calc(var(--t) * 0.48) ease both;
      }
      :host(.keep.out) .root > .stay {
        visibility: hidden;
      }
      .cell.stay {
        animation: none;
        --af-bar-anim: none;
        --af-curve-anim: none;
        --af-ring-anim: none;
        --af-dot-anim: none;
      }
      /* Aufsteigen: die Karten der alten Seite gehen nacheinander nach oben */
      :host(.t-rise.out) .cell {
        animation: af-card-out calc(var(--t) * 0.4) ease both;
        animation-delay: calc(var(--af-i, 0) * 60ms);
      }
      @keyframes af-in {
        from {
          opacity: 0;
        }
      }
      @keyframes af-out {
        to {
          opacity: 0;
        }
      }
      @keyframes af-card-out {
        to {
          opacity: 0;
          transform: translateY(calc(-1 * var(--af-rise, 14px)));
        }
      }
      /* Antippen einer Kachel mit Aktion: kurzes Nachgeben */
      .cell.act > * {
        transition: transform 0.15s ease;
      }
      .cell.act:active > * {
        transform: scale(0.97);
      }
      :host-context([evening]) .photo {
        filter: brightness(0.8) saturate(0.88);
      }
      /* Kamerabilder sind oft hell (Auto, Hauswand) – unten links kräftiger abdunkeln, damit Uhr und Text lesbar bleiben */
      .shade.cam {
        background: linear-gradient(to top, rgba(0, 0, 0, 0.82) 0%, rgba(0, 0, 0, 0.5) 40%, rgba(0, 0, 0, 0.12) 72%, rgba(0, 0, 0, 0) 100%),
          linear-gradient(to right, rgba(0, 0, 0, 0.5) 0%, rgba(0, 0, 0, 0) 58%);
      }
      /* Abdunkeln pro Seite einstellbar: leicht = halb so stark, kräftig = über die ganze Fläche */
      .shade.light {
        opacity: 0.5;
      }
      .shade.strong::after {
        content: "";
        position: absolute;
        inset: 0;
        background: rgba(0, 0, 0, 0.25);
      }
      .bgcam {
        position: absolute;
        inset: 0;
        width: 100%;
        height: 100%;
      }
      .shade {
        position: absolute;
        inset: var(--af-photo-inset, 0);
        background: linear-gradient(to top, rgba(6, 8, 7, 0.84) 0%, rgba(6, 8, 7, 0.42) 27%, rgba(6, 8, 7, 0) 54%),
          linear-gradient(to right, rgba(6, 8, 7, 0.4) 0%, rgba(6, 8, 7, 0) 48%);
      }
      .credit {
        position: absolute;
        right: 56px;
        bottom: max(56px, calc(var(--af-dock, 0px) + 14px));
        max-width: 380px;
        text-align: right;
        font: calc(15px * var(--af-fs, 1)) / 1.4 var(--af-sans);
        color: var(--af-ink-3);
      }
      .cell {
        position: absolute;
        display: flex;
        box-sizing: border-box;
        /* Karten nacheinander – erst, wenn der Seitenwechsel die Seite weitgehend eingeblendet hat */
        animation: var(--af-card-anim, af-card-in 1.1s cubic-bezier(0.22, 0.8, 0.24, 1) both);
        animation-duration: calc(0.9s * var(--af-tempo, 1));
        animation-delay: calc(var(--af-motion-delay, 0s) + var(--af-i, 0) * var(--af-stagger, 0ms));
      }
      @keyframes af-card-in {
        from {
          opacity: 0;
          transform: translateY(var(--af-rise, 14px)) scale(var(--af-card-scale, 1));
        }
      }
      @keyframes af-fade {
        from {
          opacity: 0;
          transform: translateY(6px);
        }
      }
      @media (prefers-reduced-motion: reduce) {
        .cell {
          animation: none;
        }
      }
      .cell > * {
        flex: 1;
        min-width: 0;
      }
      /* Darstellung „als Karte“ – Fläche, Rand und Radius des Stils; Inhalte dürfen die Karte mittig füllen */
      .cell.boxed {
        --af-fill-align: center;
        --af-fill-pad: 0;
        background:
          /* Zierde des Stils auf der Karte (z. B. Schrauben) */
          var(--af-card-art, none),
          linear-gradient(var(--af-card-tint, var(--af-cover-tint)), var(--af-card-tint, var(--af-cover-tint))),
          color-mix(in srgb, var(--af-card, var(--af-surface)) var(--af-card-alpha, 100%), transparent);
        border: var(--af-card-border, 1px solid var(--af-line));
        border-top: var(--af-card-rule, var(--af-card-border, 1px solid var(--af-line)));
        border-radius: var(--af-card-radius, 32px);
        /* eigene Kartenform des Stils (z. B. abgeschrägte Ecken) */
        clip-path: var(--af-card-clip, none);
        box-shadow: var(--af-card-shadow, none);
        backdrop-filter: var(--af-card-filter, none);
        -webkit-backdrop-filter: var(--af-card-filter, none);
        padding: var(--af-card-pad, 28px);
        overflow: hidden;
      }
      /* Antippbar: kurz eindrücken als Rückmeldung */
      .cell.act {
        cursor: pointer;
        transition: transform 0.25s var(--af-ease, ease), opacity 0.25s;
      }
      .cell.act:active {
        transform: scale(0.985);
        opacity: 0.85;
      }
      .unknown {
        border: 1px dashed var(--af-line);
        border-radius: 12px;
        color: var(--af-ink-3);
        font: 14px var(--af-sans);
        display: grid;
        place-items: center;
      }
      @media (prefers-reduced-motion: reduce) {
        .photo {
          animation: none;
        }
      }
    `];k("af-page",T);var I=class extends y{constructor(){super(...arguments);this.reason="";this.weather=""}connectedCallback(){super.connectedCallback();let e=()=>{this.requestUpdate(),this.timer=window.setTimeout(e,6e4-Date.now()%6e4+50)};e()}disconnectedCallback(){super.disconnectedCallback(),clearTimeout(this.timer)}render(){let e=new Date,t=q(),a=this.weather||Object.keys(this.hass?.states??{}).find(d=>d.startsWith("weather.")),s=a?this.hass?.states[a]:void 0,i=Number(s?.attributes.temperature);return l`<div class="clock">${e.toLocaleTimeString(t,{hour:"2-digit",minute:"2-digit"})}</div>
      <div class="date">${e.toLocaleDateString(t,{weekday:"long",day:"numeric",month:"long"})}</div>
      ${s&&s.state!=="unavailable"?l`<div class="weather">
            ${F(Z(s.state))}<span>${Number.isFinite(i)?`${Math.round(i)}\xB0`:""} ${J(s.state)}</span>
          </div>`:f}
      <div class="note">${F("info")}<span>${c("Ambiframe \xB7 Notfallmodus")}${this.reason?` \u2013 ${c(this.reason)}`:""}</span></div>`}};I.properties={hass:{attribute:!1},reason:{},weather:{}},I.styles=v`
    :host {
      position: absolute;
      inset: 0;
      display: grid;
      place-content: center;
      justify-items: center;
      gap: 2vmin;
      background: #0d0d0c;
      color: #ece6da;
      font-family: system-ui, -apple-system, "Segoe UI", Roboto, sans-serif;
      text-align: center;
      -webkit-font-smoothing: antialiased;
    }
    .clock {
      font-size: 26vmin;
      font-weight: 200;
      line-height: 0.9;
      letter-spacing: -0.03em;
      font-variant-numeric: tabular-nums;
    }
    .date {
      font-size: 4.6vmin;
      color: rgba(236, 230, 218, 0.72);
    }
    .weather {
      display: flex;
      align-items: center;
      gap: 2vmin;
      margin-top: 3vmin;
      font-size: 4.6vmin;
      color: rgba(236, 230, 218, 0.85);
    }
    .weather .ic {
      width: 6vmin;
      height: 6vmin;
      color: #d6a865;
    }
    .note {
      position: absolute;
      left: 50%;
      bottom: 3vmin;
      transform: translateX(-50%);
      display: flex;
      align-items: center;
      gap: 10px;
      font-size: max(14px, 2vmin);
      color: rgba(236, 230, 218, 0.45);
      white-space: nowrap;
    }
    .note .ic {
      width: 1.2em;
      height: 1.2em;
    }
  `;k("af-safe",I);var H="2026-12-15T07:13:20.881Z",De=3e4,Ae=5,Fe=2*6e4,Le=15*6e4,Me=9e4,We=3,Ne=30*6e4,z="ambiframe-heal-reason",$e=(()=>{let n=new URLSearchParams(location.search),o=location.pathname.split("/").filter(Boolean).slice(1).map(decodeURIComponent);return{display:n.get("display")??o[0]??null,stream:n.has("stream")||o[1]==="stream"}})(),_={get:n=>{try{return localStorage.getItem(n)??localStorage.getItem(n.replace(/^ambiframe-/,"wandbild-"))}catch{return null}},set:(n,o)=>{try{localStorage.setItem(n,o)}catch{}}},Se=(()=>{let n=_.get("ambiframe-client");return n||(n=globalThis.crypto?.randomUUID?.()??`${Date.now().toString(36)}-${Math.random().toString(36).slice(2)}`,_.set("ambiframe-client",n)),n})(),He=()=>{try{return window.fully?.getDeviceId?.()||null}catch{return null}},ze=()=>{let n=window.fully;if(!n?.getStringSetting)return null;let o={};for(let e of["startURL","screensaverWallpaperURL"])try{let t=n.getStringSetting(e);typeof t=="string"&&(o[e]=t)}catch{}return Object.keys(o).length?o:null},Oe=()=>{let n=navigator.userAgent,o=window.fully;if(o){let s="";try{s=o.getDeviceName?.()??""}catch{}return s?`Fully Kiosk \xB7 ${s}`:"Fully Kiosk"}let e=/iPad/.test(n)||/Macintosh/.test(n)&&navigator.maxTouchPoints>1;if(/Home ?Assistant\//.test(n))return e?"HA-App \xB7 iPad":/iPhone/.test(n)?"HA-App \xB7 iPhone":"HA-App";let t=e?"iPad":/iPhone/.test(n)?"iPhone":/Android/.test(n)?"Android":/Mac/.test(n)?"Mac":/Windows/.test(n)?"Windows":"Browser",a=/Edg\//.test(n)?"Edge":/Firefox\//.test(n)?"Firefox":/Chrome\//.test(n)?"Chrome":/Safari\//.test(n)?"Safari":"";return a?`${t} \xB7 ${a}`:t},O=()=>{let n=document,o=n.fullscreenEnabled??n.webkitFullscreenEnabled??!1,e=n.fullscreenElement??n.webkitFullscreenElement,t=matchMedia("(display-mode: standalone)").matches||navigator.standalone===!0,a="fully"in window||/Home Assistant\//.test(navigator.userAgent);return o&&!e&&!t&&!a},P=class extends y{constructor(){super(...arguments);this.error="";this.hint=!1;this.displayId="";this.inCard=!1;this.reloadOffer="";this.swallowClick=!1;this.connectedTo="";this.paused=!1;this.guest=!1;this.kids=!1;this.autoSafe="";this.forcedSafe=!1;this.pendingEvent="";this.urlSafe=new URLSearchParams(location.search).has("safe");this.streamMode=$e.stream;this.configText="";this.errors=[];this.noPageSince=0;this.onError=e=>{let t="reason"in e?e.reason:e.error,a=`${"filename"in e?e.filename:""} ${t?.stack??""}`;if(!/ambiframe/i.test(a))return;C("error",String(t?.message??("message"in e?e.message:t)??"Fehler"));let s=Date.now();this.errors=[...this.errors.filter(i=>s-i<Fe),s],this.errors.length>=Ae&&!this.safeReason&&this.enterSafe("Anzeigefehler")};this.watchPage=()=>{if(this.safeReason||!this.config||!this.displayId||document.hidden){this.noPageSince=0;return}if(this.disp?.currentPageId){this.noPageSince=0;return}this.noPageSince||=Date.now(),Date.now()-this.noPageSince>Me&&this.enterSafe("keine Seite sichtbar",5*6e4)};this.offlineSince=0;this.heal=()=>{let e=this.config?.displays.find(d=>d.id===this.displayId)?.self_heal;if(e?.enabled===!1||this.streamMode)return;let t=Date.now(),a=this.hass?.connection?.connected!==!1;this.offlineSince=a?0:this.offlineSince||t;let s=Number(e?.offline??5),i="";s>0&&this.offlineSince&&t-this.offlineSince>s*6e4?i=c("Verbindung zu Home Assistant verloren"):e?.memory!==!1&&(ce()??0)>.85?i=c("Speicher fast voll"):e?.nightly&&new Date().toTimeString().slice(0,5)===e.nightly&&performance.now()>36e5&&(i=c("N\xE4chtlicher Neustart")),i&&this.healReload(i)};this.onPointerDown=e=>{if(!(this.inCard||!O())){if(!this.displayId){this.goFullscreen();return}e.stopPropagation(),this.swallowClick=!0,this.goFullscreen()}};this.onClick=e=>{this.swallowClick&&(this.swallowClick=!1,e.stopPropagation())};this.onFullscreenChange=()=>{this.hint=O()};this.pairCode=String(Math.floor(1e3+Math.random()*9e3));this.onPage=()=>{this.report()};this.onVisibility=()=>{this.report()}}get safeReason(){return this.urlSafe?"per Link (?safe=1)":this.forcedSafe?"aus Home Assistant eingeschaltet":this.autoSafe}enterSafe(e,t=Le){this.autoSafe||(this.autoSafe=e,C("safe",e),this.report(),clearTimeout(this.safeTimer),this.safeTimer=window.setTimeout(()=>this.leaveSafe(),t))}leaveSafe(){clearTimeout(this.safeTimer),this.autoSafe="",this.errors=[],this.noPageSince=0,this.report()}get disp(){return this.renderRoot.querySelector("af-display")}connectedCallback(){super.connectedCallback(),this.hint=!this.streamMode&&O(),this.addEventListener("pointerdown",this.onPointerDown,{capture:!0}),this.addEventListener("click",this.onClick,{capture:!0}),this.addEventListener("af-page",this.onPage),document.addEventListener("fullscreenchange",this.onFullscreenChange),document.addEventListener("webkitfullscreenchange",this.onFullscreenChange),document.addEventListener("visibilitychange",this.onVisibility),window.addEventListener("error",this.onError),window.addEventListener("unhandledrejection",this.onError),this.watchTimer=window.setInterval(this.watchPage,15e3),this.healTimer=window.setInterval(this.heal,6e4);let e="";try{e=sessionStorage.getItem(z)??"",sessionStorage.removeItem(z)}catch{}C("start",e?`Neu gestartet: ${e}`:"Gestartet")}async healReload(e){if(!(le().filter(s=>s.kind==="heal"&&Date.now()-s.at<Ne).length>=We||!await fetch("/ambiframe_static/version.json",{cache:"no-store"}).then(s=>s.ok,()=>!1))){C("heal",e);try{sessionStorage.setItem(z,e)}catch{}this.reloadWhenIdle(e)}}disconnectedCallback(){super.disconnectedCallback(),this.removeEventListener("pointerdown",this.onPointerDown,{capture:!0}),this.removeEventListener("click",this.onClick,{capture:!0}),this.removeEventListener("af-page",this.onPage),document.removeEventListener("fullscreenchange",this.onFullscreenChange),document.removeEventListener("webkitfullscreenchange",this.onFullscreenChange),document.removeEventListener("visibilitychange",this.onVisibility),window.removeEventListener("error",this.onError),window.removeEventListener("unhandledrejection",this.onError),clearInterval(this.watchTimer),clearInterval(this.healTimer),clearTimeout(this.safeTimer),this.unsub?.then(e=>e?.()),this.unsub=void 0,this.disconnectDisplay(),clearTimeout(this.reloadTimer)}goFullscreen(){let e=document.documentElement;try{let t=e.requestFullscreen?.bind(e)??e.webkitRequestFullscreen?.bind(e);Promise.resolve(t?.()).catch(()=>{})}catch{}}resolveDisplay(e){let t=e.displays.map(i=>i.id),a=this.display||$e.display;if(a&&t.includes(a))return a;let s=_.get("ambiframe-display");return!a&&s&&t.includes(s)?s:t.length!==1?"":(_.set("ambiframe-display",t[0]),t[0])}waitForPair(){this.pairUnsub||!this.hass?.connection?.subscribeMessage||(this.pairUnsub=this.hass.connection.subscribeMessage(e=>{this.pairUnsub?.then(t=>t()).catch(()=>{}),this.pairUnsub=void 0,this.config?.displays.some(t=>t.id===e.display_id)&&this.choose(e.display_id)},{type:"ambiframe/pair/wait",code:this.pairCode}),this.pairUnsub.catch(()=>this.pairUnsub=void 0))}choose(e){if(_.set("ambiframe-display",e),!this.inCard){let t=new URL(location.href);t.searchParams.set("display",e),history.replaceState(history.state,"",t)}this.displayId=e}updated(){this.hass&&!this.unsub&&(this.unsub=this.hass.connection.subscribeMessage(e=>{let t=JSON.stringify(e.config);t!==this.configText&&(this.configText=t,this.config=e.config);let a=this.resolveDisplay(e.config);a!==this.displayId&&(this.displayId=a),this.autoSafe==="Ambiframe nicht erreichbar"&&this.leaveSafe()},{type:"ambiframe/config/subscribe"}).catch(e=>{console.warn("Ambiframe nicht erreichbar:",e?.message??e),this.enterSafe("Ambiframe nicht erreichbar",6e4),window.setTimeout(()=>{this.unsub=void 0,this.requestUpdate()},6e4)})),this.hass&&this.displayId!==this.connectedTo&&this.connectDisplay(),this.disp?.setPaused(this.paused),this.disp?.setGuest(this.guest),this.disp?.setKids(this.kids),this.firePending()}firePending(){let e=this.pendingEvent&&this.config?.events.find(t=>t.id===this.pendingEvent);!this.disp||!e||(this.pendingEvent="",this.disp.fire(e))}connectDisplay(){this.disconnectDisplay();let e=this.displayId;if(this.connectedTo=e,!this.hass||!e)return;let t={type:"ambiframe/display/connect",display_id:e,client_id:Se,name:this.streamMode?c("Videostream"):Oe(),version:H,fully:He(),origin:location.origin},a=ze(),s=this.hass.connection,i=d=>s.subscribeMessage(p=>this.onCommand(p),d);this.connection=i(a?{...t,fully_settings:a}:t).catch(()=>a?i(t):void 0).catch(()=>{}),this.heartbeat=window.setInterval(()=>{this.report()},De)}disconnectDisplay(){clearInterval(this.heartbeat),this.connection?.then(e=>e?.()),this.connection=void 0,this.connectedTo=""}async report(){if(!this.hass||!this.connectedTo)return;let e={type:"ambiframe/display/report",display_id:this.connectedTo,client_id:Se,page:this.disp?.currentPageId??null,hidden:document.hidden,version:H,safe:this.safeReason||null};try{let t;try{t=await this.hass.callWS({...e,health:await de()})}catch{t=await this.hass.callWS(e)}this.checkVersion(t?.version)}catch{}}onCommand(e){let t=this.disp;switch(e.command){case"hello":this.forcedSafe=!!e.safe,this.paused=!!e.paused,t?.setPaused(this.paused),this.guest=!!e.guest,t?.setGuest(this.guest),this.kids=!!e.kids,t?.setKids(this.kids),this.checkVersion(e.version),this.report();break;case"guest":this.guest=e.on,t?.setGuest(e.on);break;case"kids":this.kids=e.on,t?.setKids(e.on);break;case"show_page":t?.showPage(e.page);break;case"next":t?.next();break;case"pause":case"resume":this.paused=e.command==="pause",t?.setPaused(this.paused);break;case"reload":this.reloadWhenIdle(c("Neu laden aus dem Studio angefordert"));break;case"event":this.pendingEvent=e.id,this.firePending();break;case"safe":this.forcedSafe=e.on,e.on||this.leaveSafe(),this.report();break}}checkVersion(e){if(!(!e||e===H)){try{if(sessionStorage.getItem("ambiframe-reloaded-for")===e)return;sessionStorage.setItem("ambiframe-reloaded-for",e)}catch{}this.reloadWhenIdle()}}reloadWhenIdle(e=c("Neue Version installiert")){clearTimeout(this.reloadTimer);let t=this.autoReload??this.config?.displays.find(i=>i.id===this.displayId)?.card_reload===!0;if(this.inCard&&!t){this.reloadOffer=e;return}if(document.hidden&&!this.streamMode){let i=()=>{document.hidden||(document.removeEventListener("visibilitychange",i),this.reloadWhenIdle(e))};document.addEventListener("visibilitychange",i);return}if(this.disp?.busy){this.reloadTimer=window.setTimeout(()=>this.reloadWhenIdle(e),1e4);return}let a=fetch(import.meta.url,{cache:"reload"}).catch(()=>{}),s=new Promise(i=>setTimeout(i,8e3));Promise.race([a,s]).then(()=>{location.reload()})}get safeWeather(){for(let e of this.config?.pages??[]){let t=e.widgets?.find(a=>a.type==="weather"&&a.options?.entity);if(t)return String(t.options.entity)}return""}render(){return this.config&&!this.displayId&&this.waitForPair(),G(K(re(this.config,this.displayId)?.design.language,this.hass?.language)),this.safeReason?l`<af-safe .hass=${this.hass} .reason=${this.safeReason} .weather=${this.safeWeather}></af-safe>`:this.error?l`<div class="error">${this.error}</div>`:this.config&&!this.displayId?l`<div class="pick">
        <h1>${c("Welches Display ist das?")}</h1>
        <p>${c("Die Wahl wird auf diesem Ger\xE4t gespeichert.")}</p>
        <div class="list">${this.config.displays.map(e=>l`<button @click=${()=>this.choose(e.id)}>${e.name}</button>`)}</div>
        <p>${c("Oder im Studio unter \u201EGer\xE4t verbinden\u201C diesen Code eingeben:")}</p>
        <div class="code">${this.pairCode}</div>
      </div>`:l`${this.hint?l`<div class="hint">${c("Einmal tippen f\xFCr Vollbild")}</div>`:f}
      ${this.reloadOffer?l`<div class="reload-offer" role="status">
            <span>${this.reloadOffer} – ${c("Ambiframe sollte neu geladen werden.")}</span>
            <button @click=${()=>location.reload()}>${c("Neu laden")}</button>
            <button class="later" @click=${()=>this.reloadOffer=""}>${c("Sp\xE4ter")}</button>
          </div>`:f}
      <af-display .hass=${this.hass} .config=${this.config} display-id=${this.displayId} ?stream-mode=${this.streamMode} ?in-card=${this.inCard}></af-display>`}};P.properties={hass:{attribute:!1},narrow:{attribute:!1},route:{attribute:!1},panel:{attribute:!1},display:{attribute:!1},config:{state:!0},error:{state:!0},hint:{state:!0},displayId:{state:!0},autoSafe:{state:!0},forcedSafe:{state:!0},reloadOffer:{state:!0}},P.styles=v`
    :host {
      position: fixed;
      inset: 0;
      z-index: 100;
      display: block;
      background: #000;
      -webkit-text-size-adjust: none;
      text-size-adjust: none;
    }
    af-display {
      width: 100%;
      height: 100%;
    }
    .reload-offer {
      position: fixed;
      left: 50%;
      bottom: 16px;
      transform: translateX(-50%);
      z-index: 10;
      display: flex;
      align-items: center;
      gap: 12px;
      padding: 10px 12px 10px 16px;
      border-radius: 14px;
      background: rgba(20, 20, 24, 0.88);
      color: #fff;
      font: 15px/1.3 system-ui, sans-serif;
      max-width: calc(100vw - 32px);
    }
    .reload-offer button {
      border: 0;
      border-radius: 10px;
      padding: 8px 14px;
      font: inherit;
      background: #fff;
      color: #111;
      cursor: pointer;
    }
    .reload-offer button.later {
      background: transparent;
      color: #fff;
    }
    .error {
      color: #ddd;
      font: 18px/1.5 system-ui, sans-serif;
      padding: 48px;
    }
    .hint {
      position: absolute;
      left: 50%;
      top: 22px;
      transform: translateX(-50%);
      z-index: 2;
      padding: 10px 18px;
      border-radius: 999px;
      background: rgba(10, 10, 10, 0.72);
      border: 1px solid rgba(255, 255, 255, 0.12);
      color: rgba(255, 255, 255, 0.82);
      font: 15px system-ui, sans-serif;
      pointer-events: none;
      animation: hint 7s ease both;
    }
    @keyframes hint {
      0%,
      80% {
        opacity: 1;
      }
      100% {
        opacity: 0;
      }
    }
    /* Auswahl beim ersten Öffnen, wenn es mehrere Displays gibt */
    .pick {
      position: absolute;
      inset: 0;
      display: grid;
      place-content: center;
      gap: 28px;
      padding: 32px;
      color: #f2efe8;
      font-family: system-ui, -apple-system, sans-serif;
      text-align: center;
      background: radial-gradient(ellipse 70% 60% at 50% 30%, #1d1c19, #0a0a0a);
    }
    .pick .code {
      font-size: 56px;
      font-weight: 600;
      letter-spacing: 0.2em;
      font-variant-numeric: tabular-nums;
    }
    .pick h1 {
      margin: 0;
      font-weight: 300;
      font-size: clamp(28px, 4vw, 44px);
    }
    .pick p {
      margin: 0;
      color: rgba(242, 239, 232, 0.6);
      font-size: 17px;
    }
    .pick .list {
      display: flex;
      flex-wrap: wrap;
      justify-content: center;
      gap: 14px;
    }
    .pick button {
      font: 500 20px system-ui, -apple-system, sans-serif;
      color: inherit;
      background: rgba(255, 255, 255, 0.06);
      border: 1px solid rgba(255, 255, 255, 0.16);
      border-radius: 20px;
      padding: 22px 34px;
      min-width: 200px;
      cursor: pointer;
    }
  `;k("ambiframe-display-panel",P);var R=class extends y{constructor(){super(...arguments);this.narrow=!1;this.failed=!1}connectedCallback(){super.connectedCallback(),import("./studio-YAF3ITLL.js").catch(()=>{this.failed=!0,this.requestUpdate()})}render(){return this.failed?l`<p class="failed">${c("Das Studio konnte nicht geladen werden \u2013 bitte die Seite neu laden.")}</p>`:l`<ambiframe-studio .hass=${this.hass} .narrow=${this.narrow}></ambiframe-studio>`}};R.properties={hass:{attribute:!1},narrow:{attribute:!1},route:{attribute:!1},panel:{attribute:!1}},R.styles=v`
    :host {
      display: block;
      height: 100vh;
    }
    .failed {
      padding: 24px;
    }
  `;k("ambiframe-panel",R);j();B();
