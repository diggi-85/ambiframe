import{$ as Se,A as de,B as ce,C as he,I as fe,J as pe,K as ue,L as me,M as B,P as ge,R as be,S as ve,T as $,U as ye,W as we,X as xe,Y as ke,Z as $e,aa as z,b as Q,ba as K,c as ee,ca as H,da as Ce,e as te,f as ie,fa as Ee,g as ae,ga as Pe,h as ne,i as b,j as x,k as c,l as se,m as re,ma as Te,n as m,na as Le,o as k,p as oe,qa as V,r as T,ra as _e,t as M,u as le,ua as Fe,va as Ie,wa as Ae,z as U}from"./chunk-PORW5XLI.js";import"./chunk-5BEVYMCJ.js";var De=Symbol.for(""),Ve=s=>{if(s?.r===De)return s?._$litStatic$},Me=s=>({_$litStatic$:s,r:De});var Re=new Map,G=s=>(l,...e)=>{let t=e.length,a,n,i=[],r=[],f,u=0,h=!1;for(;u<t;){for(f=l[u];u<t&&(n=e[u],(a=Ve(n))!==void 0);)f+=a+l[++u],h=!0;u!==t&&r.push(n),i.push(f),u++}if(u===t&&i.push(l[t]),h){let d=i.join("$$lit$$");(l=Re.get(d))===void 0&&(i.raw=i,Re.set(d,l=i)),e=r}return s(l,...e)},ze=G(c),ft=G(se),pt=G(re);var Ge=(s,l)=>{if(l==="off")return"--af-photo-motion:none";let e=l==="soft"?.5:l==="strong"?1.8:1,t=0;for(let i of s)t=t*31+i.charCodeAt(0)|0;let a=[[.02,0,0,.12,-1.2,-.8],[.12,1,.6,.02,0,0],[.08,-2,0,.08,2,0],[.02,0,0,.12,1.2,.8]][Math.abs(t)%4],n=(i,r,f)=>`scale(${(1+i*e).toFixed(3)}) translate(${(r*e).toFixed(2)}%,${(f*e).toFixed(2)}%)`;return`--kb-a:${n(a[0],a[1],a[2])};--kb-b:${n(a[3],a[4],a[5])}`},je=(s,l)=>{let e=l.widgets.filter(i=>i.type==="media").flatMap(i=>i.options?.entities??[]),a=(e.length?e:Object.keys(s?.states??{}).filter(i=>i.startsWith("media_player."))).map(i=>s?.states[i]).filter(i=>i?.attributes.entity_picture);return(a.find(i=>i.state==="playing")??a.find(i=>i.state==="paused"))?.attributes.entity_picture},qe=Array.from({length:12},(s,l)=>{let e=t=>(Math.sin((l+1)*t)+1)/2;return`left:${(e(12.9)*96).toFixed(1)}%;--s:${(18+e(7.3)*46).toFixed(0)}px;--t:${(26+e(3.1)*22).toFixed(1)}s;--w:${(-e(5.7)*40).toFixed(1)}s;--o:${(.25+e(9.2)*.35).toFixed(2)};--dx:${((e(4.4)-.5)*160).toFixed(0)}px`}),j=s=>Math.max(.2,Math.min(5,Number(s.motion_duration))),L=s=>`url(${JSON.stringify(s)})`,He={start:"flex-start",center:"center",end:"flex-end"},Xe={start:"left",center:"center",end:"right"},We=new Map,Ne={none:"none",line:"1px solid var(--af-line)",accent:"1.5px solid var(--af-accent)"},Ye={none:"none",soft:"0 8px 24px rgba(0, 0, 0, 0.14)",strong:"0 18px 48px rgba(0, 0, 0, 0.32)"},Ze=new Set(["hometiles","pills","clock","date","dayclock","text","image","camera","card","infoline","important","wordclock","pixel","radar","map","news","daily","pet","balance","today"]),Je=(s,l)=>s.look?.card??(!!l&&!Ze.has(s.type)&&s.options?.style!=="card"&&s.options?.variant!=="card"),Qe=(s,l)=>{let e={...s},t=l.filter(i=>e[i]),a=(i,r)=>i.x<r.x+r.w&&r.x<i.x+i.w&&i.y<r.y+r.h&&r.y<i.y+i.h,n=Object.keys(s).filter(i=>!t.includes(i)).map(i=>s[i]).sort((i,r)=>i.y-r.y||i.x-r.x);for(let i of n){if(t.some(d=>a(e[d],i)))continue;let r=d=>d.x===i.x&&d.w===i.w,f=d=>d.y===i.y&&d.h===i.h,u=d=>t.find(v=>d(e[v])),h;(h=u(d=>r(d)&&d.y===i.y+i.h))?e[h]={...e[h],y:i.y,h:e[h].h+i.h}:(h=u(d=>r(d)&&d.y+d.h===i.y))?e[h]={...e[h],h:e[h].h+i.h}:(h=u(d=>f(d)&&d.x+d.w===i.x))?e[h]={...e[h],w:e[h].w+i.w}:(h=u(d=>f(d)&&d.x===i.x+i.w))&&(e[h]={...e[h],x:i.x,w:e[h].w+i.w})}return e},et=(s,l,e,t,a)=>{let n=l.map(p=>s[p]).filter(Boolean);if(!n.length)return;let i=Math.min(...n.map(p=>p.x)),r=Math.min(...n.map(p=>p.y)),f={x:i,y:r,w:Math.max(...n.map(p=>p.x+p.w))-i,h:Math.max(...n.map(p=>p.y+p.h))-r};if(f.w*f.h>e.cols*e.rows/2)return;let u=e.cols-f.w,h=e.rows-f.h,d=[[f.x,f.y],[0,0],[u,0],[0,h],[0,h/2],...a?[]:[[u,h]]].map(([p,y])=>({...f,x:p,y})),v=d.map(p=>V(e,p)),o=Ae(t,e.w/e.h,v.map(p=>({x:p.left/e.w,y:p.top/e.h,w:p.width/e.w,h:p.height/e.h})));if(!o)return;let w=d[o];return{dx:v[o].left-v[0].left,dy:v[o].top-v[0].top,flipX:w.x+w.w/2>e.cols/2,flipY:w.y+w.h/2<e.rows/2}},_=class extends k{constructor(){super(...arguments);this.far=!1;this.motionCss="";this.photo=null;this.grid=Le.landscape;this.orientation="landscape";this.refresh=()=>this.requestUpdate();this.held=!1;this.tileCtxs=new Map;this.sizes=new Map}act(e,t){let a=e[t];a&&this.dispatchEvent(new CustomEvent("af-action",{detail:{action:a,widget:e},bubbles:!0,composed:!0}))}onDown(e){this.held=!1,clearTimeout(this.holdTimer),e.hold_action&&(this.holdTimer=window.setTimeout(()=>{this.held=!0,this.act(e,"hold_action")},600))}onClick(e,t){clearTimeout(this.holdTimer),this.held?(this.held=!1,e.stopPropagation()):t.tap_action&&(e.stopPropagation(),this.act(t,"tap_action"))}connectedCallback(){super.connectedCallback(),B.addEventListener("change",this.refresh),this.tick=window.setInterval(()=>{this.page?.widgets?.some(e=>e.show_if?.length)&&this.requestUpdate()},3e4)}disconnectedCallback(){super.disconnectedCallback(),B.removeEventListener("change",this.refresh),clearInterval(this.tick),clearTimeout(this.idleTimer)}tileCtx(e){let t=this.keep?.has(e.id)?this.calmCtx:this.wctx,a=e.look??{},n=Number(a.motion_duration)>0&&a.motion!=="off";if(!t?.motion||!a.motion&&!n)return t;let i=`${e.id}|${t===this.calmCtx}|${a.motion??""}|${a.motion_duration??""}`,r=this.tileCtxs.get(i);return r||(r={...t,motion:{...t.motion,...a.motion?{style:a.motion}:{},...n?{duration:j(a)}:{}}},this.tileCtxs.set(i,r)),r}willUpdate(e){if(!e.has("ctx")&&!e.has("page")&&!e.has("motionAt")&&this.wctx)return;let t=de(this.ctx?.config?.design,this.page,this.ctx?.theme),a=t.idle==="live"&&(this.page?.palette==="night"||this.ctx?.still)?{...t,idle:"off"}:t;this.wctx=this.ctx&&{...this.ctx,motion:a,motionAt:this.motionAt,night:this.page?.palette==="night"};let n=(this.page?.widgets??[]).filter(i=>i.type==="rooms").flatMap(i=>(i.options?.rooms??[]).flatMap(r=>r.windows??[]));this.wctx&&(this.wctx.told=n),this.farCtx=this.wctx&&{...this.wctx,far:!0},this.calmCtx=this.wctx&&{...this.wctx,calm:!0},this.tileCtxs.clear(),(e.has("page")||e.has("ctx"))&&(clearTimeout(this.idleTimer),this.removeAttribute("breathe"),a.idle==="breathe"&&a.style!=="off"&&!this.ctx?.still&&!this.ctx?.calm&&(this.idleTimer=window.setTimeout(()=>this.setAttribute("breathe",""),9e4))),this.motionCss=Object.entries(he(a)).map(([i,r])=>`${i}:${r??"initial"}`).join(";")}renderWidget(e,t,a,n=this.tileCtx(e)){let i=Te[e.type],r=this.ctx?.gap!=null?(this.ctx.gap-this.grid.gap)/2:0,f=V(this.grid,t),u={left:f.left+r,top:f.top+r,width:f.width-2*r,height:f.height-2*r},h=e.options??{},d=e.type==="dayclock"?"center":void 0,v=Q(h.typeface),o=e.look??{},w=(E,W)=>`color-mix(in srgb, ${E} ${W}%, transparent)`,p=[`left:${u.left}px;top:${u.top}px;width:${u.width}px;height:${u.height}px;--af-i:${a}`,v?`--af-display:${v};--af-sans:${v}`:"",`--af-align:${He[h.align??d]??"flex-start"}`,`--af-valign:${He[h.valign??d]??"flex-start"}`,`--af-text-align:${Xe[h.align??d]??"left"}`,o.accent?`--af-accent:${o.accent};--af-accent-soft:${w(o.accent,14)}`:"",o.ink?`--af-ink:${o.ink};--af-ink-2:${w(o.ink,66)};--af-ink-3:${w(o.ink,40)};color:${o.ink}`:"",o.opacity!=null?`opacity:${Math.max(0,Math.min(100,Number(o.opacity)))/100}`:"",o.padding!=null?`padding:${Number(o.padding)}px`:"",o.motion==="off"?"--af-bar-anim:none;--af-curve-anim:none;--af-ring-anim:none;--af-dot-anim:none;--af-card-anim:none;--af-glide:0s;--af-live:paused":"",o.motion!=="off"&&Number(o.motion_duration)>0?`--af-tempo:${j(o)/U};--af-glide:${(.9*j(o)/U).toFixed(2)}s`:"",o.bg?`--af-card:${o.bg}`:"",o.bg_opacity!=null?`--af-card-alpha:${Math.max(0,Math.min(100,Number(o.bg_opacity)))}%`:"",o.radius!=null?`--af-card-radius:${Number(o.radius)}px`:"",o.border?`--af-card-border:${Ne[o.border]};--af-card-rule:${Ne[o.border]}`:"",o.glass===!0?"--af-card-filter:blur(22px) saturate(1.4)":o.glass===!1?"--af-card-filter:none":"",o.shadow?`--af-card-shadow:${Ye[o.shadow]}`:""].filter(Boolean).join(";");if(!i)return c`<div class="cell" style=${p}><div class="unknown">Unbekanntes Widget „${e.type}“</div></div>`;let y=Me(i.tag),D=["cell",e.tap_action||e.hold_action?"act":"",Je(e,this.ctx?.tiles)?"boxed":"",this.keep?.has(e.id)?"stay":""].filter(Boolean).join(" "),S=o.size&&Number(o.size)!==100?`zoom:${Number(o.size)/100}`:"";return c`<div
      class=${D}
      style=${p}
      data-widget=${e.id}
      @pointerdown=${()=>this.onDown(e)}
      @pointerup=${()=>clearTimeout(this.holdTimer)}
      @pointerleave=${()=>clearTimeout(this.holdTimer)}
      @click=${E=>this.onClick(E,e)}
    >
      ${ze`<${y} style=${S} ?nolabel=${o.label===!1} .hass=${this.hass} .options=${h} .ctx=${n}></${y}>`}
    </div>`}updated(){be(this.renderRoot,this.page?.css);for(let e of this.renderRoot.querySelectorAll(".cell[data-widget]")){let t=e.dataset.widget,a=`${e.style.width}x${e.style.height}`;this.sizes.has(t)&&this.sizes.get(t)!==a&&e.firstElementChild?.requestUpdate?.(),this.sizes.set(t,a)}}weatherBackdrop(e,t){let a=e.widgets.find(i=>i.type==="weather"&&i.options?.entity)?.options.entity??Object.keys(this.hass?.states??{}).find(i=>i.startsWith("weather.")),n=a?this.hass?.states[a]:void 0;return n?c`<div class="wbg ${t}" aria-hidden="true">${this.ctx?.still?T(M(n.state)):ke(n.state,xe(n.attributes))}</div>`:m}cameraSource(e){let t=e.background??{type:"none"},a=(t.sources??[]).filter(i=>i?.url);if(!a.length)return{entity:t.entity,url:t.url,refresh:t.refresh,name:t.name};if(this.camPick?.page!==e.id){let i=((We.get(e.id)??-1)+1)%a.length;We.set(e.id,i),this.camPick={page:e.id,index:i}}let n=a[this.camPick.index%a.length];return{url:n.url,refresh:n.refresh??t.refresh,name:n.name}}smartPlace(e,t,a){if(e.pair||e.fit)return;let n=Ie(e.url);if(n===void 0&&this.ctx?.still&&(this.lumaLate=e.url),this.lumaLate!==e.url)return n===void 0&&this.lumaFor!==e.url&&(this.lumaFor=e.url,Fe(e.url).then(()=>this.requestUpdate())),n?et(t,a,this.grid,n,!!e.credit):void 0}render(){let e=this.page;if(!e)return m;let t=e.background??{type:"none"},a={display:this.ctx?.displayId,orientation:this.orientation},n=(e.widgets??[]).filter(g=>ge(this.hass,g.show_if,a)),i=_e(e.widgets??[],this.orientation),r=n.filter(g=>i[g.id]),f=Qe(i,r.map(g=>g.id)),u=[...r].sort((g,J)=>f[g.id].y-f[J.id].y||f[g.id].x-f[J.id].x),h=e.palette==="night",d=this.ctx?.ambient,v=h||this.ctx?.still?"none":t.ambient??d?.type??"none",o=t.type==="color"&&t.color,w=t.type==="photo"||t.type==="camera"||t.type==="music",p=t.type==="music"?je(this.hass,e):void 0,y=this.cameraSource(e),D=this.photo?Ge(this.photo.url,this.ctx?.config?.photos?.motion):"",S=this.getRootNode().host,E=S?.hasAttribute?.("evening")??!1,W=w&&!h&&S?.getAttribute?.("mode")==="light"?fe(this.ctx?.theme,g=>!!S.style.getPropertyValue(g)):"",Be=[h?"night":"",w?"onphoto":"",h||o||w||v==="flow"?"flat":""].join(" "),C=t.type==="photo"&&t.smart_place&&this.photo?this.smartPlace(this.photo,f,r.map(g=>g.id)):void 0,N=t.type==="photo"&&!t.original?this.ctx?.config?.design?.photo_tint:void 0,O=t.type==="photo"&&!this.ctx?.still?t.fx:void 0,Y=this.wctx?.motion?.idle==="live"&&!w&&!t.weather_art&&v==="none"?ce(this.ctx?.theme):void 0,Ke=t.weather_art?this.weatherBackdrop(e,t.weather_art):m,P=this.far?we(this.hass,e,a):void 0,Z=P?.type==="balance"?this.renderWidget(P,{x:0,y:0,w:this.grid.cols,h:this.grid.rows},0,this.farCtx):P?c`<div class="cell farview" data-widget=${P.id}><af-far .hass=${this.hass} .options=${P} .ctx=${this.wctx}></af-far></div>`:ye(r,g=>g.id,g=>this.renderWidget(g,f[g.id],u.indexOf(g)));return c`<div class="root ${Be}" style=${`${this.motionCss};${W}${o?`background-color:${t.color}`:""}`}>
      ${t.type==="photo"&&this.photo?c`${this.photo.pair?c`<div class="photo duo" style=${D}><i style="background-image:${L(this.photo.url)}"></i><i style="background-image:${L(this.photo.pair)}"></i></div>`:c`<div class="photo ${this.photo.fit?"fit":""} ${t.original?"orig":""}" style="background-image:${L(this.photo.url)};--img:${L(this.photo.url)};${D}"></div>`}
            ${N==="accent"||N==="duotone"?c`<div class="tint ${N}"><i></i><i></i><i></i></div>`:m}
            ${O?c`<div class="pfx ${O}">${O==="bokeh"?qe.map(g=>c`<i style=${g}></i>`):m}</div>`:m}
            ${t.shade==="none"?m:c`<div class="shade ${t.shade??""}" style=${C?`transform:scale(${C.flipX?-1:1},${C.flipY?-1:1})`:""}></div>`}
            ${this.photo.credit?c`<div class="credit">${this.photo.credit}</div>`:m}`:m}
      ${t.type==="music"?c`<div class="mbg ${p?"":"none"}" style=${p?`background-image:${L(p)}`:""}></div>
            <div class="mveil"></div>`:m}
      ${t.type==="camera"&&(y.entity||y.url)?c`<af-camera-view
              class="bgcam"
              .hass=${this.hass}
              .entity=${y.url?void 0:y.entity}
              .url=${y.url}
              .mode=${y.refresh===0?"live":"snapshot"}
              .refresh=${y.refresh??20}
              .osd=${"KAMERA"}
            ></af-camera-view>
            ${t.shade==="none"?m:c`<div class="shade cam ${t.shade??""}"></div>`}
            ${y.name?c`<div class="credit">${y.name}</div>`:m}`:m}
      ${v!=="none"?c`<af-ambient .type=${v} .strength=${d?.strength??1} .speed=${d?.speed??"slow"} .calm=${E} .tint=${d?.color} .small=${!!this.ctx?.preview}></af-ambient>`:m}
      ${Y?c`<div class="life ${Y} ${S?.getAttribute?.("mode")==="light"?"light":""}" aria-hidden="true"></div>`:m}
      ${Ke}
      ${t.type==="photo"&&t.smart_place?c`<div class="placed ${this.ctx?.still?"still":""}" style=${C?`transform:translate(${C.dx}px,${C.dy}px)`:""}>${Z}</div>`:Z}
    </div>`}};_.properties={hass:{attribute:!1},page:{attribute:!1},ctx:{attribute:!1},photo:{attribute:!1},grid:{attribute:!1},orientation:{attribute:!1},motionAt:{attribute:!1},keep:{attribute:!1},far:{type:Boolean}},_.styles=[ue,pe,me,$e,x`
      /* Wetter im Hintergrund: riesig, dezent und mit feinen Linien hinter den Kacheln */
      .wbg {
        position: absolute;
        pointer-events: none;
        color: var(--af-accent-text);
        opacity: 0.22;
        display: grid;
        place-items: center;
      }
      .wbg.large {
        top: 4%;
        bottom: 4%;
        right: -6%;
        aspect-ratio: 1;
      }
      .wbg.full {
        inset: -6% 0 2%;
      }
      .wbg svg.ic {
        width: 100%;
        height: 100%;
        stroke-width: 0.3;
      }
      .wbg.full svg.ic {
        stroke-width: 0.2;
      }
      .night .wbg {
        opacity: 0.1;
      }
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
      :host-context([evening]) .photo:not(.orig) {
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
      /* Lebendigkeit über dem Foto: nur mit erlaubter Bewegung, nie über den Kacheln */
      .pfx {
        position: absolute;
        inset: 0;
        pointer-events: none;
        overflow: hidden;
        display: none;
      }
      @media (prefers-reduced-motion: no-preference) {
        .pfx {
          display: block;
        }
      }
      /* wanderndes Licht: ein weicher Lichtfleck zieht langsam übers Bild */
      .pfx.light::before {
        content: "";
        position: absolute;
        width: 90%;
        height: 140%;
        left: -20%;
        top: -30%;
        background: radial-gradient(closest-side, rgba(255, 236, 200, 0.55), rgba(255, 236, 200, 0));
        mix-blend-mode: soft-light;
        animation: pfx-light 46s ease-in-out infinite alternate;
        will-change: transform;
      }
      @keyframes pfx-light {
        to {
          transform: translate(70%, 18%);
        }
      }
      /* schwebende Lichter: kleine, unscharfe Lichtpunkte steigen langsam auf */
      .pfx.bokeh i {
        position: absolute;
        bottom: -8%;
        width: var(--s);
        aspect-ratio: 1;
        border-radius: 50%;
        background: radial-gradient(closest-side, rgba(255, 244, 220, 0.75), rgba(255, 244, 220, 0));
        mix-blend-mode: screen;
        opacity: 0;
        animation: pfx-rise var(--t) linear var(--w) infinite;
        will-change: transform, opacity;
      }
      @keyframes pfx-rise {
        10% {
          opacity: var(--o);
        }
        80% {
          opacity: var(--o);
        }
        to {
          opacity: 0;
          transform: translate(var(--dx), -110vh);
        }
      }
      /* sanftes Atmen: das Licht im Bild hebt und senkt sich kaum merklich */
      .pfx.breathe {
        background: #fff;
        mix-blend-mode: soft-light;
        animation: pfx-breathe 11s ease-in-out infinite alternate;
      }
      @keyframes pfx-breathe {
        from {
          opacity: 0;
        }
        to {
          opacity: 0.2;
        }
      }
      /* Infos dort, wo das Foto ruhig ist: alle Kacheln rücken gemeinsam (still/E-Ink/weniger Bewegung: ohne Gleiten) */
      .placed {
        position: absolute;
        inset: 0;
        transition: transform 1.6s cubic-bezier(0.22, 0.8, 0.24, 1);
      }
      .placed.still {
        transition: none;
      }
      /* Fotos tönen: Ebenen über dem Foto, die sich mit ihm mischen (nur CSS, folgt Palette und Hell/Dunkel) */
      .tint {
        position: absolute;
        inset: var(--af-photo-inset, 0);
        pointer-events: none;
      }
      /* E-Ink zeigt Graustufen – keine Farbe zurück ins Foto */
      :host-context([eink]) .tint {
        display: none;
      }
      .tint i {
        position: absolute;
        inset: 0;
      }
      .tint.accent i:first-child {
        background: var(--af-accent);
        mix-blend-mode: color;
        opacity: 0.28;
      }
      /* Duoton: entsättigen, Lichter in Akzentfarbe, Schatten in Hintergrundfarbe – dunkel genug für weiße Schrift */
      .tint.duotone i:nth-child(1) {
        background: #808080;
        mix-blend-mode: saturation;
        opacity: 0.88;
      }
      .tint.duotone i:nth-child(2) {
        background: color-mix(in srgb, var(--af-accent) 70%, #fff);
        mix-blend-mode: multiply;
      }
      .tint.duotone i:nth-child(3) {
        background: color-mix(in srgb, var(--af-bg) 35%, #000);
        mix-blend-mode: lighten;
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
      /* Leises Leben hinter den Kacheln (motion.idle: live), Motiv je Stil – nur Verschieben und Deckkraft, das kostet kaum etwas */
      .life,
      .life::before,
      .life::after {
        position: absolute;
        pointer-events: none;
      }
      .life {
        inset: 0;
        overflow: hidden;
        --lamp: rgba(255, 238, 210, 0.075);
      }
      .life.light {
        --lamp: rgba(255, 255, 255, 0.62);
      }
      .life::before,
      .life::after {
        content: "";
        will-change: transform, opacity;
      }
      /* weicher Schein wandert */
      .life.glow::before {
        width: 80%;
        aspect-ratio: 1;
        left: -25%;
        top: -30%;
        background: radial-gradient(closest-side, color-mix(in srgb, var(--af-accent) 17%, transparent), transparent);
        animation: life-wander 34s ease-in-out infinite alternate;
      }
      .life.glow::after {
        display: none;
      }
      @keyframes life-wander {
        50% {
          transform: translate(55%, 40%) scale(1.12);
        }
        to {
          transform: translate(85%, -5%);
        }
      }
      /* Fensterlicht: vier Scheiben fallen schräg auf die Wand, eine Wolke zieht vorbei */
      .life.window::before {
        width: 46%;
        height: 104%;
        left: 34%;
        top: -14%;
        background: linear-gradient(90deg, var(--lamp) 0 47%, transparent 47% 53%, var(--lamp) 53%);
        -webkit-mask: linear-gradient(#000 0 48%, transparent 48% 52%, #000 52%);
        mask: linear-gradient(#000 0 48%, transparent 48% 52%, #000 52%);
        filter: blur(9px);
        animation: life-sun 46s ease-in-out infinite alternate, life-cloud 13s ease-in-out infinite alternate;
      }
      .life.window::after {
        display: none;
      }
      @keyframes life-sun {
        from {
          transform: skewX(-24deg) translateX(-34%);
        }
        to {
          transform: skewX(-15deg) translateX(46%);
        }
      }
      @keyframes life-cloud {
        from {
          opacity: 0.35;
        }
      }
      /* ein Glanz zieht ab und zu über die Fläche */
      .life.sheen::before {
        width: 26%;
        height: 160%;
        left: 0;
        top: -30%;
        background: linear-gradient(90deg, transparent, color-mix(in srgb, var(--af-accent) 22%, transparent), transparent);
        animation: life-sheen 15s ease-in-out infinite;
      }
      .life.sheen::after {
        display: none;
      }
      @keyframes life-sheen {
        0%,
        62% {
          transform: translateX(-130%) rotate(16deg);
        }
        100% {
          transform: translateX(420%) rotate(16deg);
        }
      }
      /* Bildschirm: eine breite, blasse Zeile läuft durch */
      .life.scan::before {
        left: 0;
        right: 0;
        top: 0;
        height: 26%;
        background: linear-gradient(transparent, color-mix(in srgb, var(--af-accent) 11%, transparent) 80%, transparent);
        animation: life-scan 10s linear infinite;
      }
      .life.scan::after {
        display: none;
      }
      @keyframes life-scan {
        from {
          transform: translateY(-110%);
        }
        to {
          transform: translateY(400%);
        }
      }
      /* Kerzenschein von unten, unregelmäßig */
      .life.candle::before,
      .life.candle::after {
        width: 62%;
        height: 80%;
        bottom: -42%;
        left: -16%;
        background: radial-gradient(closest-side, color-mix(in srgb, var(--af-accent) 34%, transparent), transparent);
        transform-origin: 50% 100%;
        animation: life-candle 7s ease-in-out infinite;
      }
      .life.candle::after {
        left: auto;
        right: -16%;
        animation-duration: 9.4s;
        animation-delay: -3s;
      }
      @keyframes life-candle {
        0%,
        100% {
          opacity: 0.8;
        }
        14% {
          opacity: 1;
          transform: scale(1.05);
        }
        22% {
          opacity: 0.68;
        }
        31% {
          opacity: 0.95;
        }
        55% {
          opacity: 0.6;
          transform: scale(0.95);
        }
        63% {
          opacity: 0.9;
        }
        80% {
          opacity: 0.7;
          transform: scale(1.02);
        }
      }
      @media (prefers-reduced-motion: reduce) {
        .life {
          display: none;
        }
      }
      /* Ruhe-Atmen: ganz langsam heller und dunkler, Karten leicht versetzt */
      :host([breathe]) .cell > * {
        animation: af-breathe 9s ease-in-out infinite;
        animation-delay: calc(var(--af-i, 0) * -1.4s);
      }
      @keyframes af-breathe {
        50% {
          opacity: 0.8;
        }
      }
      @media (prefers-reduced-motion: reduce) {
        .cell,
        :host([breathe]) .cell > * {
          animation: none;
        }
      }
      .farview {
        inset: 56px 56px max(56px, calc(var(--af-dock, 0px) + 28px));
      }
      .cell > * {
        flex: 1;
        min-width: 0;
      }
      /* Darstellung „als Karte“ – Fläche, Rand und Radius des Stils; Inhalte dürfen die Karte mittig füllen */
      .cell.boxed {
        --af-fill-align: center;
        --af-fill-pad: 0;
        --af-side-pad: 0px;
        --af-pane: transparent;
        --af-pane-border: 0;
        --af-pane-shadow: none;
        --af-pane-filter: none;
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
        .placed {
          transition: none;
        }
      }
    `];$("af-page",_);var F=class extends k{constructor(){super(...arguments);this.reason="";this.weather=""}connectedCallback(){super.connectedCallback();let e=()=>{this.requestUpdate(),this.timer=window.setTimeout(e,6e4-Date.now()%6e4+50)};e()}disconnectedCallback(){super.disconnectedCallback(),clearTimeout(this.timer)}render(){let e=new Date,t=ne(),a=this.weather||Object.keys(this.hass?.states??{}).find(r=>r.startsWith("weather.")),n=a?this.hass?.states[a]:void 0,i=Number(n?.attributes.temperature);return c`<div class="clock">${e.toLocaleTimeString(t,{hour:"2-digit",minute:"2-digit"})}</div>
      <div class="date">${e.toLocaleDateString(t,{weekday:"long",day:"numeric",month:"long"})}</div>
      ${n&&n.state!=="unavailable"?c`<div class="weather">
            ${T(M(n.state))}<span>${Number.isFinite(i)?`${Math.round(i)}\xB0`:""} ${le(n.state)}</span>
          </div>`:m}
      <div class="note">${T("info")}<span>${b("Ambiframe \xB7 Notfallmodus")}${this.reason?` \u2013 ${b(this.reason)}`:""}</span></div>`}};F.properties={hass:{attribute:!1},reason:{},weather:{}},F.styles=x`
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
  `;$("af-safe",F);var q="2026-12-23T13:16:08.251Z",tt=3e4,it=5,at=2*6e4,nt=15*6e4,st=9e4,rt=3,ot=30*6e4,Oe=(()=>{let s=new URLSearchParams(location.search),l=location.pathname.split("/").filter(Boolean).slice(1).map(decodeURIComponent);return{display:s.get("display")??l[0]??null,stream:s.has("stream")||l[1]==="stream"}})(),A={get:s=>{try{return localStorage.getItem(s)??localStorage.getItem(s.replace(/^ambiframe-/,"wandbild-"))}catch{return null}},set:(s,l)=>{try{localStorage.setItem(s,l)}catch{}}},Ue=(()=>{let s=A.get("ambiframe-client");return s||(s=globalThis.crypto?.randomUUID?.()??`${Date.now().toString(36)}-${Math.random().toString(36).slice(2)}`,A.set("ambiframe-client",s)),s})(),lt=()=>{try{return window.fully?.getDeviceId?.()||null}catch{return null}},dt=()=>{let s=window.fully;if(!s?.getStringSetting)return null;let l={};for(let e of["startURL","screensaverWallpaperURL"])try{let t=s.getStringSetting(e);typeof t=="string"&&(l[e]=t)}catch{}return Object.keys(l).length?l:null},ct=()=>{let s=navigator.userAgent,l=window.fully;if(l){let n="";try{n=l.getDeviceName?.()??""}catch{}return n?`Fully Kiosk \xB7 ${n}`:"Fully Kiosk"}let e=/iPad/.test(s)||/Macintosh/.test(s)&&navigator.maxTouchPoints>1;if(/Home ?Assistant\//.test(s))return e?"HA-App \xB7 iPad":/iPhone/.test(s)?"HA-App \xB7 iPhone":"HA-App";let t=e?"iPad":/iPhone/.test(s)?"iPhone":/Android/.test(s)?"Android":/Mac/.test(s)?"Mac":/Windows/.test(s)?"Windows":"Browser",a=/Edg\//.test(s)?"Edge":/Firefox\//.test(s)?"Firefox":/Chrome\//.test(s)?"Chrome":/Safari\//.test(s)?"Safari":"";return a?`${t} \xB7 ${a}`:t},X=()=>{let s=document,l=s.fullscreenEnabled??s.webkitFullscreenEnabled??!1,e=s.fullscreenElement??s.webkitFullscreenElement,t=matchMedia("(display-mode: standalone)").matches||navigator.standalone===!0,a="fully"in window||/Home Assistant\//.test(navigator.userAgent);return l&&!e&&!t&&!a},I=class extends k{constructor(){super(...arguments);this.error="";this.hint=!1;this.displayId="";this.inCard=!1;this.reloadOffer="";this.swallowClick=!1;this.connectedTo="";this.paused=!1;this.guest=!1;this.kids=!1;this.autoSafe="";this.forcedSafe=!1;this.pendingEvent="";this.urlSafe=new URLSearchParams(location.search).has("safe");this.streamMode=Oe.stream;this.configText="";this.errors=[];this.noPageSince=0;this.onError=e=>{let t="reason"in e?e.reason:e.error,a=`${"filename"in e?e.filename:""} ${t?.stack??""}`;if(!/ambiframe/i.test(a))return;z("error",String(t?.message??("message"in e?e.message:t)??"Fehler"));let n=Date.now();this.errors=[...this.errors.filter(i=>n-i<at),n],this.errors.length>=it&&!this.safeReason&&this.enterSafe("Anzeigefehler")};this.watchPage=()=>{if(this.safeReason||!this.config||!this.displayId||document.hidden){this.noPageSince=0;return}if(this.disp?.currentPageId){this.noPageSince=0;return}this.noPageSince||=Date.now(),Date.now()-this.noPageSince>st&&this.enterSafe("keine Seite sichtbar",5*6e4)};this.onPageHide=()=>H(!0);this.offlineSince=0;this.heal=()=>{H();let e=this.config?.displays.find(r=>r.id===this.displayId)?.self_heal;if(e?.enabled===!1||this.streamMode)return;let t=Date.now(),a=this.hass?.connection?.connected!==!1;this.offlineSince=a?0:this.offlineSince||t;let n=Number(e?.offline??5),i="";n>0&&this.offlineSince&&t-this.offlineSince>n*6e4?i=b("Verbindung zu Home Assistant verloren"):e?.memory!==!1&&(Ee()??0)>.85?i=b("Speicher fast voll"):e?.nightly&&new Date().toTimeString().slice(0,5)===e.nightly&&performance.now()>36e5&&(i=b("N\xE4chtlicher Neustart")),i&&this.healReload(i)};this.onPointerDown=e=>{if(!(this.inCard||!X())){if(!this.displayId){this.goFullscreen();return}e.stopPropagation(),this.swallowClick=!0,this.goFullscreen()}};this.onClick=e=>{this.swallowClick&&(this.swallowClick=!1,e.stopPropagation())};this.onFullscreenChange=()=>{this.hint=X()};this.pairCode=String(Math.floor(1e3+Math.random()*9e3));this.mountGen=0;this.onPage=()=>{this.report()};this.onVisibility=()=>{this.report()}}get safeReason(){return this.urlSafe?"per Link (?safe=1)":this.forcedSafe?"aus Home Assistant eingeschaltet":this.autoSafe}enterSafe(e,t=nt){this.autoSafe||(this.autoSafe=e,z("safe",e),this.report(),clearTimeout(this.safeTimer),this.safeTimer=window.setTimeout(()=>this.leaveSafe(),t))}leaveSafe(){clearTimeout(this.safeTimer),this.autoSafe="",this.errors=[],this.noPageSince=0,this.report()}get disp(){return this.renderRoot.querySelector("af-display")}connectedCallback(){super.connectedCallback(),this.hint=!this.streamMode&&X(),this.addEventListener("pointerdown",this.onPointerDown,{capture:!0}),this.addEventListener("click",this.onClick,{capture:!0}),this.addEventListener("af-page",this.onPage),document.addEventListener("fullscreenchange",this.onFullscreenChange),document.addEventListener("webkitfullscreenchange",this.onFullscreenChange),document.addEventListener("visibilitychange",this.onVisibility),window.addEventListener("error",this.onError),window.addEventListener("unhandledrejection",this.onError),this.watchTimer=window.setInterval(this.watchPage,15e3),this.healTimer=window.setInterval(this.heal,6e4),window.addEventListener("pagehide",this.onPageHide),Ce()}async healReload(e){Se().filter(n=>n.kind==="heal"&&Date.now()-n.at<ot).length>=rt||!await fetch("/ambiframe_static/version.json",{cache:"no-store"}).then(n=>n.ok,()=>!1)||(z("heal",e),this.reloadWhenIdle(e))}disconnectedCallback(){super.disconnectedCallback(),this.removeEventListener("pointerdown",this.onPointerDown,{capture:!0}),this.removeEventListener("click",this.onClick,{capture:!0}),this.removeEventListener("af-page",this.onPage),document.removeEventListener("fullscreenchange",this.onFullscreenChange),document.removeEventListener("webkitfullscreenchange",this.onFullscreenChange),document.removeEventListener("visibilitychange",this.onVisibility),window.removeEventListener("pagehide",this.onPageHide),H(!0),window.removeEventListener("error",this.onError),window.removeEventListener("unhandledrejection",this.onError),clearInterval(this.watchTimer),clearInterval(this.healTimer),clearTimeout(this.safeTimer),this.unsub?.then(e=>e?.()).catch(()=>{}),this.unsub=void 0,this.disconnectDisplay(),clearTimeout(this.reloadTimer)}goFullscreen(){let e=document.documentElement;try{let t=e.requestFullscreen?.bind(e)??e.webkitRequestFullscreen?.bind(e);Promise.resolve(t?.()).catch(()=>{})}catch{}}resolveDisplay(e){let t=e.displays.map(i=>i.id),a=this.display||Oe.display;if(a&&t.includes(a))return a;let n=A.get("ambiframe-display");return!a&&n&&t.includes(n)?n:t.length!==1?"":(A.set("ambiframe-display",t[0]),t[0])}waitForPair(){this.pairUnsub||!this.hass?.connection?.subscribeMessage||(this.pairUnsub=this.hass.connection.subscribeMessage(e=>{this.pairUnsub?.then(t=>t()).catch(()=>{}),this.pairUnsub=void 0,this.config?.displays.some(t=>t.id===e.display_id)&&this.choose(e.display_id)},{type:"ambiframe/pair/wait",code:this.pairCode}),this.pairUnsub.catch(()=>this.pairUnsub=void 0))}choose(e){if(A.set("ambiframe-display",e),!this.inCard){let t=new URL(location.href);t.searchParams.set("display",e),history.replaceState(history.state,"",t)}this.displayId=e}updated(){this.hass&&!this.unsub&&(this.unsub=this.hass.connection.subscribeMessage(e=>{let t=JSON.stringify(e.config);t!==this.configText&&(this.configText=t,this.config=e.config);let a=this.resolveDisplay(e.config);a!==this.displayId&&(this.displayId=a),this.autoSafe==="Ambiframe nicht erreichbar"&&this.leaveSafe()},{type:"ambiframe/config/subscribe"}).catch(e=>{console.warn("Ambiframe nicht erreichbar:",e?.message??e),this.enterSafe("Ambiframe nicht erreichbar",6e4),window.setTimeout(()=>{this.unsub=void 0,this.requestUpdate()},6e4)})),this.hass&&this.displayId!==this.connectedTo&&this.connectDisplay(),this.disp?.setPaused(this.paused),this.disp?.setGuest(this.guest),this.disp?.setKids(this.kids),this.firePending()}firePending(){let e=this.pendingEvent&&this.config?.events.find(t=>t.id===this.pendingEvent);!this.disp||!e||(this.pendingEvent="",this.disp.fire(e))}connectDisplay(){this.disconnectDisplay();let e=this.displayId;if(this.connectedTo=e,!this.hass||!e)return;let t={type:"ambiframe/display/connect",display_id:e,client_id:Ue,name:this.streamMode?b("Videostream"):ct(),version:q,fully:lt(),origin:location.origin},a=dt(),n=this.hass.connection,i=r=>n.subscribeMessage(f=>this.onCommand(f),r);this.connection=i(a?{...t,fully_settings:a}:t).catch(()=>a?i(t):void 0).catch(()=>{}),this.heartbeat=window.setInterval(()=>{this.report()},tt)}disconnectDisplay(){clearInterval(this.heartbeat),this.connection?.then(e=>e?.()).catch(()=>{}),this.connection=void 0,this.connectedTo=""}reconnect(){this.disp?.busy||(this.unsub?.then(e=>e?.()).catch(()=>{}),this.unsub=void 0,this.disconnectDisplay(),this.mountGen++,this.requestUpdate())}async report(){if(!this.hass||!this.connectedTo)return;let e={type:"ambiframe/display/report",display_id:this.connectedTo,client_id:Ue,page:this.disp?.currentPageId??null,hidden:document.hidden,version:q,safe:this.safeReason||null};try{let t;try{t=await this.hass.callWS({...e,health:{...await Pe(),why:this.disp?.explain()}})}catch{t=await this.hass.callWS(e)}this.checkVersion(t?.version),t?.known===!1&&this.reconnect()}catch{}}onCommand(e){let t=this.disp;switch(e.command){case"hello":this.forcedSafe=!!e.safe,this.paused=!!e.paused,t?.setPaused(this.paused),this.guest=!!e.guest,t?.setGuest(this.guest),this.kids=!!e.kids,t?.setKids(this.kids),this.checkVersion(e.version),this.report();break;case"guest":this.guest=e.on,t?.setGuest(e.on);break;case"kids":this.kids=e.on,t?.setKids(e.on);break;case"show_page":t?.showPage(e.page);break;case"next":t?.next();break;case"pause":case"resume":this.paused=e.command==="pause",t?.setPaused(this.paused);break;case"reload":this.reloadWhenIdle(b("Neu laden aus dem Studio angefordert"));break;case"event":this.pendingEvent=e.id,this.firePending();break;case"test":t?.testEvent(e.event);break;case"notify":t?.showMessage(e);break;case"safe":this.forcedSafe=e.on,e.on||this.leaveSafe(),this.report();break}}checkVersion(e){if(!(!e||e===q)){try{if(sessionStorage.getItem("ambiframe-reloaded-for")===e)return;sessionStorage.setItem("ambiframe-reloaded-for",e)}catch{}this.reloadWhenIdle()}}reloadWhenIdle(e=b("Neue Version installiert")){clearTimeout(this.reloadTimer);let t=this.autoReload??this.config?.displays.find(i=>i.id===this.displayId)?.card_reload===!0;if(this.inCard&&!t){this.reloadOffer=e;return}if(document.hidden&&!this.streamMode){let i=()=>{document.hidden||(document.removeEventListener("visibilitychange",i),this.reloadWhenIdle(e))};document.addEventListener("visibilitychange",i);return}if(this.disp?.busy){this.reloadTimer=window.setTimeout(()=>this.reloadWhenIdle(e),1e4);return}let a=fetch(import.meta.url,{cache:"reload"}).catch(()=>{}),n=new Promise(i=>setTimeout(i,8e3));Promise.race([a,n]).then(()=>{K(e),location.reload()})}get safeWeather(){for(let e of this.config?.pages??[]){let t=e.widgets?.find(a=>a.type==="weather"&&a.options?.entity);if(t)return String(t.options.entity)}return""}render(){return this.config&&!this.displayId&&this.waitForPair(),ae(te(ve(this.config,this.displayId)?.design.language,this.hass?.language)),this.safeReason?c`<af-safe .hass=${this.hass} .reason=${this.safeReason} .weather=${this.safeWeather}></af-safe>`:this.error?c`<div class="error">${this.error}</div>`:this.config&&!this.displayId?c`<div class="pick">
        <h1>${b("Welches Display ist das?")}</h1>
        <p>${b("Die Wahl wird auf diesem Ger\xE4t gespeichert.")}</p>
        <div class="list">${this.config.displays.map(e=>c`<button @click=${()=>this.choose(e.id)}>${e.name}</button>`)}</div>
        <p>${b("Oder im Studio unter \u201EGer\xE4t verbinden\u201C diesen Code eingeben:")}</p>
        <div class="code">${this.pairCode}</div>
      </div>`:c`${this.hint?c`<div class="hint">${b("Einmal tippen f\xFCr Vollbild")}</div>`:m}
      ${this.reloadOffer?c`<div class="reload-offer" role="status">
            <span>${this.reloadOffer} – ${b("Ambiframe sollte neu geladen werden.")}</span>
            <button @click=${()=>{K(b("Am Ger\xE4t neu geladen")),location.reload()}}>${b("Neu laden")}</button>
            <button class="later" @click=${()=>this.reloadOffer=""}>${b("Sp\xE4ter")}</button>
          </div>`:m}
      ${oe(this.mountGen,c`<af-display .hass=${this.hass} .config=${this.config} display-id=${this.displayId} ?stream-mode=${this.streamMode} ?in-card=${this.inCard}></af-display>`)}`}};I.properties={hass:{attribute:!1},narrow:{attribute:!1},route:{attribute:!1},panel:{attribute:!1},display:{attribute:!1},config:{state:!0},error:{state:!0},hint:{state:!0},displayId:{state:!0},autoSafe:{state:!0},forcedSafe:{state:!0},reloadOffer:{state:!0}},I.styles=x`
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
  `;$("ambiframe-display-panel",I);var R=class extends k{constructor(){super(...arguments);this.narrow=!1;this.failed=!1}connectedCallback(){super.connectedCallback(),import("./studio-6BP3LQZO.js").catch(()=>{this.failed=!0,this.requestUpdate()})}render(){return this.failed?c`<p class="failed">${b("Das Studio konnte nicht geladen werden \u2013 bitte die Seite neu laden.")}</p>`:c`<ambiframe-studio .hass=${this.hass} .narrow=${this.narrow}></ambiframe-studio>`}};R.properties={hass:{attribute:!1},narrow:{attribute:!1},route:{attribute:!1},panel:{attribute:!1}},R.styles=x`
    :host {
      display: block;
      height: 100vh;
    }
    .failed {
      padding: 24px;
    }
  `;$("ambiframe-panel",R);ee();ie();
