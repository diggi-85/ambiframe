import"./chunk-AT3UENAW.js";import"./chunk-LQ6Y6JUO.js";import"./chunk-6QN6V7U7.js";import{j as L,k as O}from"./chunk-RIFJURYF.js";import{g as k}from"./chunk-NZKHKBJW.js";import{x as J}from"./chunk-LL75QOF3.js";import{H as F,P as y,S as N,T as j,g as $,m as I,s as Z,t as D,xa as z}from"./chunk-55Q64Y2L.js";import{a as Y,g as d}from"./chunk-NGFWEYE5.js";import{e as u,f as n,j as l,oa as h,pa as A,ra as g,sa as Q,ta as v}from"./chunk-T2ZRBMVZ.js";import"./chunk-5BEVYMCJ.js";var re=10*6e4,X=new Map,ee=()=>new Date().toDateString(),oe=(r,e,t)=>{let i=[e,t.language??"",t.source??""].join("|"),a=X.get(i);if(a?.pending)return a.pending;if(a&&a.day===ee()&&(a.data||Date.now()-a.at<re))return Promise.resolve(a.data);let c=r.callWS({type:"ambiframe/daily",kind:e,...t}).catch(()=>null).then(s=>{let o=s??a?.data??null;return X.set(i,{day:s?ee():a?.day??"",at:Date.now(),data:o}),o});return X.set(i,{day:a?.day??"",at:a?.at??0,data:a?.data??null,pending:c}),c},H=class extends g{constructor(){super(...arguments);this.data=null;this.loaded=!1;this.answered=!1}get kind(){return this.options.kind==="quote"?"quote":"article"}connectedCallback(){super.connectedCallback(),this.timer=window.setInterval(()=>{this.load()},60*6e4)}disconnectedCallback(){super.disconnectedCallback(),clearInterval(this.timer)}shouldUpdate(t){return!(t.size===1&&t.has("hass"))||!this.loaded}willUpdate(t){this.hass&&(!this.loaded||t.has("options"))&&(this.loaded=!0,this.load())}async load(){if(!this.hass)return;let t=this.options,i=await oe(this.hass,this.kind,this.kind==="quote"?{source:t.source||void 0}:{language:t.language||void 0});(i||!this.data)&&(this.data=i),this.answered=!0,this.requestUpdate()}label(t){return this.options.label===!1?l:n`<div class="label">${this.options.label??t}</div>`}render(){let t=this.data;if(!t)return n`<div class="calm">${this.answered?d("Gerade nicht abrufbar"):this.loaded?d("Wird geladen \u2026"):""}</div>`;if(this.kind==="quote"){let a=t.text.length>220?34:t.text.length>120?40:46;return n`<div class="quote" style="--q:${a}px">
        ${this.label(t.period==="week"?d("Zitat der Woche"):d("Zitat des Tages"))}
        <div class="mark display">“</div>
        <div class="q display">${t.text}</div>
        ${t.author?n`<div class="who">${t.author}</div>`:l}
      </div>`}let i=this.options.image===!1?"":t.image;return n`<div class="art">
      <div class="body">
        ${this.label(d("Artikel des Tages \xB7 Wikipedia"))}
        <div class="title display">${t.title}</div>
        <div class="text">${t.text}</div>
      </div>
      ${i?n`<div class="pic" style="background-image:${z(i)}"></div>`:l}
    </div>`}};H.properties={...g.properties,data:{state:!0}},H.styles=[h,u`
      :host {
        position: relative;
      }
      .art {
        display: flex;
        gap: 48px;
        height: 100%;
        align-items: stretch;
      }
      .body {
        flex: 1 1 0;
        min-width: 0;
        display: flex;
        flex-direction: column;
        justify-content: center;
        animation: daily-in 1s var(--af-ease, ease) backwards;
      }
      .title {
        font-size: calc(54px * var(--af-fs, 1));
        line-height: 1.08;
        margin: 14px 0 22px;
        text-wrap: balance;
      }
      .text {
        font-size: calc(22px * var(--af-fs, 1));
        line-height: 1.55;
        color: var(--af-ink-2);
        display: -webkit-box;
        -webkit-line-clamp: 8;
        -webkit-box-orient: vertical;
        overflow: hidden;
      }
      .pic {
        flex: 0 0 42%;
        border-radius: var(--af-card-radius, 28px);
        background: var(--af-surface) center / cover no-repeat;
        animation: daily-in 1.4s var(--af-ease-soft, ease) backwards;
      }
      .quote {
        height: 100%;
        display: flex;
        flex-direction: column;
        justify-content: center;
        align-items: center;
        text-align: center;
        padding: 0 6%;
        animation: daily-in 1.2s var(--af-ease, ease) backwards;
      }
      .mark {
        font-size: calc(120px * var(--af-fs, 1));
        line-height: 0.6;
        height: calc(56px * var(--af-fs, 1));
        color: var(--af-accent-text);
        opacity: 0.55;
      }
      .q {
        font-size: calc(var(--q, 46px) * var(--af-fs, 1));
        line-height: 1.3;
        text-wrap: balance;
        max-width: 1300px;
        margin-top: 18px;
      }
      .who {
        margin-top: 34px;
        font-size: calc(20px * var(--af-fs, 1));
        letter-spacing: var(--af-label-track, 0.12em);
        text-transform: var(--af-label-case, uppercase);
        color: var(--af-ink-2);
      }
      .quote .label {
        margin-bottom: 34px;
      }
      .calm {
        color: var(--af-ink-3);
        font-size: calc(18px * var(--af-fs, 1));
      }
      @keyframes daily-in {
        from {
          opacity: 0;
          transform: translateY(8px);
        }
      }
      @media (prefers-reduced-motion: reduce) {
        .body,
        .pic,
        .quote {
          animation: none;
        }
      }
    `];v("af-daily",H);var P=class extends g{constructor(){super(...arguments);this.head=new D(this);this.sub=new D(this)}willUpdate(){this.head.set(this.hass,this.options.text),this.sub.set(this.hass,this.options.subtitle)}fitToBox(){this.fit(),super.fitToBox()}fit(){let t=this.renderRoot.querySelector(".hl"),i=this.clientHeight;if(!t||!i)return;let a=Math.min(i*(this.options.size==="huge"?.9:.5),this.clientWidth*.4),c=()=>this.scrollHeight>i+2||t.scrollHeight>a*3.1||t.scrollWidth>t.clientWidth+2;for(let s=0;s<40;s++){if(t.style.fontSize=`${a}px`,!c()||a<14)return;a*=.92}}render(){let t=this.options,i=this.head.text(t.text),a=this.sub.text(t.subtitle);return n`${t.icon?n`<div class="ic">${I(t.icon)}</div>`:l}
      <h2 class="hl display ${t.accent?"accent":""} ${i===void 0?"wait":""}" lang=${Y()}>${i??"\u2026"}</h2>
      ${a?n`<div class="sub">${a}</div>`:l}`}};P.styles=[h,A,u`
      :host {
        overflow: hidden;
        gap: 0.4em;
      }
      .hl {
        margin: 0;
        line-height: 1;
        font-size: 64px;
        hyphens: auto;
        -webkit-hyphens: auto;
        overflow-wrap: break-word;
        display: -webkit-box;
        -webkit-line-clamp: 3;
        -webkit-box-orient: vertical;
        overflow: hidden;
        max-width: 100%;
        /* nicht stauchen lassen – sonst läuft die Kachel nie über und die Einpassung merkt nichts */
        flex-shrink: 0;
      }
      .hl.accent {
        color: var(--af-accent-text);
      }
      .ic {
        color: var(--af-accent);
        font-size: calc(36px * var(--af-fs, 1));
      }
      .sub {
        font-size: calc(22px * var(--af-fs, 1));
        line-height: 1.3;
        color: var(--af-ink-2);
      }
      .wait {
        opacity: 0.35;
      }
    `];v("af-headline",P);var _=r=>{let e=String(r??"").toLowerCase(),t=i=>i.replace(/[^\p{L}\p{N}]/gu,"");return t(e.replace(/[([].*$/,""))||t(e)},te=(r,e)=>{let t=a=>r?.entities?.[a]?.platform==="music_assistant";if(t(e.entity_id))return e.entity_id;let i=_(e.attributes.media_title);if(i)return Object.keys(r?.entities??{}).find(a=>t(a)&&r.states[a]?.state===e.state&&_(r.states[a].attributes.media_title)===i)},E=new Map,ie=(r,e,t)=>[t,_(e.attributes.media_title),e.attributes.media_artist,r.states[t]?.attributes.shuffle,r.states[t]?.attributes.repeat].join("|"),ae=(r,e)=>{let t=te(r,e),i=t&&E.get(ie(r,e,t));return!t||!!(i&&(i.sure||i.tries>2))},se=(r,e,t)=>{let i=_(e.attributes.media_title),a=i?te(r,e):void 0;if(!r||!a)return;let c=ie(r,e,a),s=E.get(c);s||(E.size>20&&E.clear(),E.set(c,s={at:0,busy:!1,tries:0}));let o=s;return!o.busy&&Date.now()-o.at>(o.next||o.tries>2?6e4:5e3)&&(o.busy=!0,r.callWS({type:"call_service",domain:"music_assistant",service:"get_queue",target:{entity_id:a},return_response:!0}).then(p=>{let x=p.response?.[a],b=x?.current_item,f=x?.next_item,m=f?.media_item?.name??f?.name,q=[b?.media_item?.name,b?.name].some(w=>_(w)===i);o.sure=q,o.next=q&&m&&_(m)!==i?{title:m,artist:f?.media_item?.artists?.map(w=>w.name).join(", ")||void 0,image:f?.media_item?.image||void 0}:void 0}).catch(()=>(o.next=void 0,o.sure=!0)).finally(()=>{o.at=Date.now(),o.busy=!1,o.tries++,t()})),o.next};var le=["side","full","blend","vinyl","stage","stage_blend"],ce=30,de=r=>{let e=Number(r.attributes.media_position);if(!Number.isFinite(e))return;let t=r.attributes.media_position_updated_at;return r.state==="playing"&&t&&(e+=(Date.now()-new Date(t).getTime())/1e3),e},ne=r=>{let e=Math.max(0,Math.round(r)),t=Math.floor(e/3600),i=Math.floor(e%3600/60),a=String(e%60).padStart(2,"0");return t?`${t}:${String(i).padStart(2,"0")}:${a}`:`${i}:${a}`},U=class extends Q{disconnectedCallback(){super.disconnectedCallback(),this.tickEverySecond(!1)}shouldUpdate(){return!0}bigView(){let e=this.options.entities??[],t=a=>e.find(c=>y(this.hass,c)?.state===a),i=t("playing")??t("paused");return i?{items:[{player:i,rooms:e}],index:0}:void 0}tickEverySecond(e){e&&!this.secTimer&&(this.secTimer=window.setInterval(()=>this.requestUpdate(),1e3)),!e&&this.secTimer&&(clearInterval(this.secTimer),this.secTimer=void 0)}swapCover(e){if(e===this.pic){this.loading=void 0;return}if(e===this.loading&&e)return;let t=()=>{this.was=this.pic,this.pic=e,this.loading=void 0};if(!this.pic||!e)return t();this.loading=e,Promise.race([J(e),new Promise(i=>setTimeout(i,4e3))]).then(()=>{this.loading===e&&(t(),this.requestUpdate())})}renderNext(e,t){return k(e.title,n`<div class="next">
        ${t?n`<i style=${e.image?`background-image:${z(e.image)}`:""}>${e.image?l:$("music")}</i>`:l}
        <div><small>${d("Als N\xE4chstes")}</small><span>${[e.title,e.artist].filter(Boolean).join(" \u2013 ")}</span></div>
      </div>`)}stageOrFlow(e,t){let i=t?.image?!1:(this.flow??!0)||this.options.next==="off"||ae(this.hass,e);return i!==this.flow&&(this.was=void 0),this.flow=i,i?"blend":"stage"}renderBig(e,t){let i=this.options,a=e.attributes,c=e.state==="playing";this.swapCover(a.entity_picture);let s=Number(a.media_duration),o=de(e),p=s>0&&o!=null,x=p?Math.min(1,Math.max(0,o/s)):0,b=i.next==="off"?void 0:se(this.hass,e,()=>this.requestUpdate()),f=t==="stage_blend"?this.stageOrFlow(e,b):t,{pic:m,was:q}=this,w=i.next==="end"&&!(p&&s-o<=ce)?void 0:b,T=f==="stage"?w?.image:void 0,G=[a.friendly_name,c?"":d("pausiert")].filter(Boolean).join(" \xB7 "),S=V=>V?`background-image:${z(V)}`:"";return k(f,n`<div class="big ${f} ${t===f?"":"auto"} ${c?"playing":""} ${T?"":"alone"}">
      <div class="art">
        ${(f==="full"||f==="blend")&&m?n`<div class="glow" style=${S(m)}></div>`:l}
        ${T?k(T,n`<div class="behind" style=${S(T)}></div>`):l}
        ${f==="vinyl"?k(m,n`<div class="disc"><div class="hub" style=${S(m)}></div></div>`):l}
        ${q&&this.lively?k(`${q}|${m}`,n`<div class="pic gone" style=${S(q)}></div>`):l}
        ${k(m,n`<div class="pic" style=${S(m)}>${m?l:O(c)}</div>`)}
      </div>
      <div class="text">
        ${i.label===!1?l:n`<div class="label">${L(c)}${i.label??d("L\xE4uft gerade")}${G?` \xB7 ${G}`:""}</div>`}
        <div class="title display">${a.media_title??a.app_name??d("Musik")}</div>
        ${a.media_artist?n`<div class="artist">${a.media_artist}</div>`:l}
        ${a.media_album_name&&a.media_album_name!==a.media_title?n`<div class="album">${a.media_album_name}</div>`:l}
        ${p&&i.progress!==!1?n`<div class="prog">
              <div class="bar"><i style="transform:scaleX(${x})"></i></div>
              <div class="times num tick"><span>${ne(Math.min(o,s))}</span><span>−${ne(s-o)}</span></div>
            </div>`:l}
        ${w?this.renderNext(w,!T):l}
      </div>
    </div>`)}render(){let e=this.options,t=(e.entities??[]).map(p=>y(this.hass,p)).filter(p=>!!p),i=t.find(p=>p.state==="playing")??(e.show_paused?t.find(p=>p.state==="paused"):void 0),a=!!i&&le.includes(e.variant);if(this.toggleAttribute("big",a),this.tickEverySecond(a&&i.state==="playing"),a)return this.renderBig(i,e.variant);let c=e.label===!1?l:n`<div class="label">${e.label??d("L\xE4uft gerade")}</div>`;if(!i)return n`${c}<div class="calm">${I("check")}${e.empty_text??d("Gerade l\xE4uft nichts")}</div>`;let s=i.attributes,o=s.entity_picture;return n`${c}
      <div class="wrap">
        <div class="cover" style=${o?`background-image:${z(o)}`:""}>${o?"":O(i.state==="playing")}</div>
        <div class="grow">
          <div class="title display">${s.media_title??s.app_name??d("Musik")}</div>
          ${s.media_artist?n`<div class="artist">${s.media_artist}</div>`:l}
          <div class="where">${L(i.state==="playing")}${s.friendly_name}${i.state==="paused"?` \xB7 ${d("pausiert")}`:""}${s.source?` \xB7 ${s.source}`:""}</div>
        </div>
      </div>`}};U.styles=[h,u`
      .label {
        margin-bottom: 14px;
      }
      .grow {
        flex: 1;
        min-width: 0;
      }
      .wrap {
        display: flex;
        gap: 22px;
        align-items: center;
      }
      .cover {
        width: 120px;
        height: 120px;
        border-radius: 18px;
        flex: none;
        background: var(--af-surface) center / cover;
        border: 1px solid var(--af-line);
        display: grid;
        place-items: center;
        font-size: 44px;
        color: var(--af-accent-text);
      }
      .title {
        font-size: 30px;
        line-height: 1.15;
        display: -webkit-box;
        -webkit-line-clamp: 2;
        -webkit-box-orient: vertical;
        overflow: hidden;
        /* Platz für Unterlängen: sonst schneidet overflow das „g“ ab */
        padding-bottom: 0.14em;
        margin-bottom: -0.14em;
      }
      .artist {
        font-size: calc(19px * var(--af-fs, 1));
        color: var(--af-ink-2);
        margin-top: 6px;
      }
      .where {
        font-size: calc(16px * var(--af-fs, 1));
        color: var(--af-ink-3);
        margin-top: 10px;
        display: flex;
        gap: 8px;
        align-items: center;
      }
      .sc-bars {
        color: var(--af-accent);
        flex: none;
      }
      .label .sc-bars {
        font-size: 1.25em;
        margin-right: 0.5em;
        vertical-align: -0.18em;
      }

      /* ── Große Ansichten: alle Maße nach der Kachel, quer nebeneinander, hochkant untereinander ── */
      :host([big]) {
        display: block;
        height: 100%;
        container-type: size;
      }
      .big {
        position: relative;
        height: 100%;
        box-sizing: border-box;
        display: flex;
        align-items: center;
        gap: 5.5cqw;
        padding: 0 2.5cqw;
        --size: min(82cqh, 43cqw);
        /* so weit schauen Schallplatte oder nächstes Cover rechts hervor */
        --peek: 0;
      }
      .art {
        position: relative;
        width: var(--size);
        aspect-ratio: 1;
        flex: none;
        margin-right: calc(var(--size) * var(--peek));
      }
      .pic {
        position: absolute;
        inset: 0;
        border-radius: var(--af-cover-radius, var(--af-card-radius, 26px));
        background: var(--af-surface) center / cover;
        box-shadow: 0 30px 80px rgba(0, 0, 0, 0.42);
        display: grid;
        place-items: center;
        color: var(--af-accent-text);
      }
      .text {
        position: relative;
        flex: 1;
        min-width: 0;
      }
      .big .label {
        margin-bottom: 0;
        white-space: nowrap;
        overflow: hidden;
        text-overflow: ellipsis;
      }
      .big .title {
        font-size: calc(clamp(32px, min(10cqh, 5.4cqw), 92px) * var(--af-fs, 1));
        line-height: 1.08;
        margin-top: 0.28em;
        -webkit-line-clamp: 3;
        text-wrap: balance;
      }
      .big .artist {
        font-size: calc(clamp(20px, min(4.8cqh, 2.8cqw), 42px) * var(--af-fs, 1));
        margin-top: 0.5em;
      }
      .album {
        font-size: calc(clamp(17px, min(3.2cqh, 1.9cqw), 28px) * var(--af-fs, 1));
        color: var(--af-ink-3);
        margin-top: 0.35em;
      }
      .prog {
        margin-top: calc(5cqh * var(--af-dense, 1));
        max-width: 640px;
      }
      .bar {
        height: 4px;
        border-radius: 2px;
        background: var(--af-line);
        overflow: hidden;
      }
      .bar i {
        display: block;
        height: 100%;
        background: var(--af-accent);
        transform-origin: left;
        transition: transform 1s linear;
      }
      .times {
        display: flex;
        justify-content: space-between;
        margin-top: 10px;
        font-size: calc(18px * var(--af-fs, 1));
        color: var(--af-ink-2);
      }
      .next {
        display: inline-flex;
        align-items: center;
        gap: 16px;
        max-width: 100%;
        margin-top: calc(4.5cqh * var(--af-dense, 1));
        text-align: left;
      }
      .next i {
        width: 60px;
        height: 60px;
        flex: none;
        border-radius: min(var(--af-cover-radius, var(--af-card-radius, 12px)), 12px);
        background: var(--af-surface) center / cover;
        display: grid;
        place-items: center;
        font-size: 24px;
        color: var(--af-ink-3);
      }
      .next div {
        min-width: 0;
      }
      .next small {
        display: block;
        font-size: calc(16px * var(--af-fs, 1));
        color: var(--af-ink-3);
      }
      .next span {
        display: block;
        font-size: calc(21px * var(--af-fs, 1));
        line-height: 1.3;
        color: var(--af-ink-2);
        white-space: nowrap;
        overflow: hidden;
        text-overflow: ellipsis;
      }

      /* Cover in der Mitte, alles zentriert */
      .full {
        --size: min(51cqh, 80cqw);
        flex-direction: column;
        justify-content: center;
        text-align: center;
        gap: 4.5cqh;
      }
      .glow {
        position: absolute;
        inset: 0;
        background: center / cover;
        filter: blur(70px) saturate(1.3);
        opacity: 0.35;
        transform: scale(1.02) translateY(10px);
      }
      .full .text {
        flex: none;
        width: min(100%, 900px);
      }
      .full .title {
        font-size: calc(clamp(30px, min(7.6cqh, 7cqw), 72px) * var(--af-fs, 1));
        margin-top: 0.2em;
        -webkit-line-clamp: 2;
      }
      .full .artist {
        font-size: calc(clamp(20px, min(4cqh, 4cqw), 36px) * var(--af-fs, 1));
        margin-top: 0.3em;
      }
      .full .prog {
        width: min(100%, 560px);
        margin: calc(2.6cqh * var(--af-dense, 1)) auto 0;
      }
      .full .next {
        margin-top: calc(2.4cqh * var(--af-dense, 1));
      }

      /* Cover ohne Kante: läuft nach allen Seiten weich in den Hintergrund aus */
      .blend .art {
        position: absolute;
        inset: 0 0 0 auto;
        width: min(112cqh, 68cqw);
        height: 100%;
        aspect-ratio: auto;
      }
      .blend .pic {
        border-radius: 0;
        box-shadow: none;
        -webkit-mask: radial-gradient(closest-side, #000 50%, rgba(0, 0, 0, 0.5) 76%, transparent);
        mask: radial-gradient(closest-side, #000 50%, rgba(0, 0, 0, 0.5) 76%, transparent);
      }
      .blend .glow {
        opacity: 0.55;
        transform: none;
      }
      .blend .text {
        flex: none;
        width: min(52cqw, 780px);
      }
      .blend .prog {
        max-width: 34cqw;
      }

      /* Schallplatte: gleitet aus der Hülle, das Etikett trägt das Cover */
      .vinyl {
        --size: min(76cqh, 34cqw);
        --peek: 0.48;
      }
      .disc {
        position: absolute;
        inset: 2.5%;
        border-radius: 50%;
        background:
          conic-gradient(from 25deg, transparent 0 8%, rgba(255, 255, 255, 0.13) 13%, transparent 19% 50%, rgba(255, 255, 255, 0.1) 62%, transparent 69%),
          repeating-radial-gradient(circle, #17181b 0 2px, #0f1012 2px 4px);
        box-shadow: 0 20px 60px rgba(0, 0, 0, 0.4);
        transform: translateX(8%);
        transition: transform 1.6s var(--af-ease, ease);
      }
      .playing .disc {
        transform: translateX(50%);
      }
      .hub {
        position: absolute;
        inset: 32%;
        border-radius: 50%;
        background: var(--af-accent) center / cover;
        box-shadow: 0 0 0 5px #0f1012;
      }
      .hub::after {
        content: "";
        position: absolute;
        inset: 46%;
        border-radius: 50%;
        background: #0f1012;
      }

      /* Bühne: Das nächste Cover wartet hinter dem laufenden und rückt beim Liedwechsel vor */
      .stage:not(.alone) {
        --size: min(78cqh, 38cqw);
        --peek: 0.32;
      }
      .behind {
        position: absolute;
        inset: 0;
        border-radius: var(--af-cover-radius, var(--af-card-radius, 26px));
        background: var(--af-surface) center / cover;
        transform: translateX(44%) scale(0.76);
        filter: brightness(0.6) saturate(0.85);
      }

      @container (aspect-ratio < 1) {
        .big {
          flex-direction: column;
          justify-content: center;
          align-items: stretch;
          gap: 4.5cqh;
          --size: min(95cqw, 54cqh);
        }
        .art {
          align-self: flex-start;
        }
        .text {
          flex: none;
        }
        .big .title {
          font-size: calc(clamp(32px, min(6.4cqh, 8.4cqw), 92px) * var(--af-fs, 1));
        }
        .big .artist {
          font-size: calc(clamp(20px, min(3.4cqh, 4.6cqw), 42px) * var(--af-fs, 1));
        }
        .album {
          font-size: calc(clamp(17px, min(2.4cqh, 3.2cqw), 28px) * var(--af-fs, 1));
        }
        .big .prog {
          max-width: none;
          margin-top: calc(3cqh * var(--af-dense, 1));
        }
        .next {
          margin-top: calc(3cqh * var(--af-dense, 1));
        }
        .full {
          align-items: center;
          --size: min(84cqw, 52cqh);
        }
        .full .art {
          align-self: center;
        }
        .vinyl {
          --size: min(58cqw, 44cqh);
        }
        .stage:not(.alone) {
          --size: min(66cqw, 46cqh);
        }
        .blend {
          justify-content: flex-end;
          padding-bottom: 3cqh;
        }
        .blend .art {
          inset: 0 0 auto;
          width: 100%;
          height: min(108cqw, 62cqh);
        }
        .blend .text {
          width: 100%;
        }
      }

      /* Kleine Kachel: Titel, Interpret und Balken reichen */
      @container (max-height: 400px) {
        .album,
        .times,
        .full .next {
          display: none;
        }
        .full {
          --size: min(44cqh, 80cqw);
        }
      }

      /* ── Bewegung: nur wo sich Kacheln bewegen dürfen (nicht nachts, auf E-Ink, im Standbild) ── */
      @media (prefers-reduced-motion: no-preference) {
        :host([lively]) .pic {
          animation: cover-in 1.1s var(--af-ease, ease) backwards;
        }
        :host([lively]) .pic.gone {
          animation: cover-out 1.1s var(--af-ease, ease) both;
        }
        :host([lively]) .stage:not(.alone) .pic:not(.gone) {
          animation: step-up 1.3s var(--af-ease, ease) backwards;
        }
        :host([lively]) .stage .pic.gone {
          animation-name: step-off;
        }
        :host([lively]) .behind {
          animation: wait-in 1.2s var(--af-ease, ease) 0.5s backwards;
        }
        :host([lively]) .playing .disc {
          animation: disc-out 1.8s var(--af-ease, ease) 0.5s backwards;
        }
        :host([lively]) .playing .hub {
          animation: turn 16s linear infinite;
        }
        :host([lively]) .auto .text,
        :host([lively]) .next {
          animation: next-in 0.9s var(--af-ease, ease) backwards;
        }
      }
      @keyframes cover-in {
        from {
          opacity: 0;
          transform: scale(0.97);
        }
      }
      @keyframes cover-out {
        to {
          opacity: 0;
        }
      }
      @keyframes step-up {
        from {
          transform: translateX(44%) scale(0.76);
          filter: brightness(0.6) saturate(0.85);
        }
      }
      @keyframes step-off {
        to {
          opacity: 0;
          transform: translateX(-14%) scale(0.94);
        }
      }
      @keyframes wait-in {
        from {
          opacity: 0;
          transform: translateX(20%) scale(0.7);
        }
      }
      @keyframes disc-out {
        from {
          transform: translateX(0);
        }
      }
      @keyframes turn {
        to {
          transform: rotate(360deg);
        }
      }
      @keyframes next-in {
        from {
          opacity: 0;
          transform: translateY(6px);
        }
      }
    `];v("af-media",U);var pe=(r,e)=>{let t=e.entity||r.entity;if(!t||!e.uri)return;let i=e.media_type??"playlist";return{action:"perform",perform:"music_assistant.play_media",entity:t,data:{media_id:e.uri,media_type:i,enqueue:"replace",...i==="radio"?{}:{shuffle:r.shuffle!==!1}}}},M=18,W=64,me=320,fe=(r,e,t,i)=>{let a={cols:1,size:0},c=0;for(let s=1;s<=r;s++){let o=Math.ceil(r/s),p=Math.min((e-M*(s-1))/s,(t-M*(o-1))/o-i);(p>a.size||t>e&&p>=W&&p>c*.85)&&(a={cols:s,size:p}),c=Math.max(c,p)}return a.size>=W?{cols:a.cols,size:Math.floor(Math.min(me,a.size))}:{cols:Math.max(1,Math.floor((e+M)/(W+M))),size:W}},C=class extends g{get items(){return(this.options.items??[]).filter(e=>e?.uri)}watched(){return[this.options.entity,...this.items.map(e=>e.entity)]}disconnectedCallback(){super.disconnectedCallback(),this.settle()}settle(){clearTimeout(this.timer),this.starting=void 0}willUpdate(){let e=this.starting&&y(this.hass,this.starting.entity);e?.state==="playing"&&e.attributes.media_content_id!==this.starting.before&&this.settle()}pickItem(e){let t=e.map(s=>s.dataset?.item).find(s=>s!==void 0),i=t===void 0?void 0:this.items[Number(t)];if(!i)return!1;let a=pe(this.options,i);return!a||this.starting?.uri===i.uri||!j(y(this.hass,a.entity))||(a.title=`${i.name??d("Playlist")} \u2192 ${N(this.hass,a.entity)}`,this.dispatchEvent(new CustomEvent("af-action",{detail:{action:a,guard:{guests:!!this.options.guests}},bubbles:!0,composed:!0,cancelable:!0}))&&(clearTimeout(this.timer),this.starting={uri:i.uri,entity:a.entity,before:y(this.hass,a.entity)?.attributes.media_content_id},this.timer=window.setTimeout(()=>this.settle(),1e4))),!0}fitToBox(){let e=this.renderRoot.querySelector(".grid");if(e?.clientWidth&&e.clientHeight){let{cols:t,size:i}=fe(this.items.length,e.clientWidth,e.clientHeight,e.querySelector(".s")?53:32);e.style.setProperty("--cols",String(t)),e.style.setProperty("--size",`${i}px`)}super.fitToBox()}render(){let e=this.options,t=this.items,i=t.some(s=>s.entity&&s.entity!==e.entity),a=!i&&e.entity?N(this.hass,e.entity):"",c=e.label||a?n`<div class="label">${e.label}${e.label&&a?" \xB7 ":""}${a?n`<span>${a}</span>`:l}</div>`:l;return t.length?n`${c}
      <div class="grid">
        ${t.map((s,o)=>{let p=s.entity||e.entity,x=!!p&&j(y(this.hass,p)),b=s.name??s.uri,f=p?x?i?N(this.hass,p):"":d("nicht erreichbar"):d("Player fehlt");return n`<button data-item=${o} ?disabled=${!x} aria-label=${d("{name} abspielen",{name:b})}>
            <div class="cover">
              ${$("music")}
              ${s.image?n`<img src=${s.image} alt="" referrerpolicy="no-referrer" @load=${m=>m.target.hidden=!1} @error=${m=>m.target.hidden=!0} />`:l}
              ${this.starting?.uri===s.uri?n`<span class="go">${$("play")}</span>`:l}
            </div>
            <div class="n">${b}</div>
            ${f?n`<div class="s">${f}</div>`:l}
          </button>`})}
      </div>`:n`${c}<div class="calm">${d("Playlists w\xE4hlen")}</div>`}};C.properties={...g.properties,starting:{state:!0}},C.styles=[h,u`
      :host {
        display: flex;
        flex-direction: column;
      }
      .label {
        margin-bottom: 14px;
      }
      .label span {
        opacity: 0.75;
      }
      .grid {
        flex: 1 1 auto;
        min-height: 0;
        display: grid;
        grid-template-columns: repeat(var(--cols, 4), var(--size, 140px));
        gap: ${M}px;
        align-content: start;
        align-content: safe center;
        overflow: hidden auto;
        scrollbar-width: none;
      }
      button {
        all: unset;
        cursor: pointer;
        min-width: 0;
        -webkit-tap-highlight-color: transparent;
      }
      button:disabled {
        cursor: default;
        opacity: 0.45;
      }
      .cover {
        position: relative;
        display: grid;
        place-items: center;
        width: var(--size, 140px);
        height: var(--size, 140px);
        border-radius: min(18px, var(--af-radius, 18px));
        overflow: hidden;
        background: color-mix(in srgb, var(--af-ink) 10%, transparent);
        color: var(--af-ink-2);
        font-size: calc(var(--size, 140px) * 0.4);
        transition: transform 0.15s ease;
      }
      button:active .cover {
        transform: scale(0.96);
      }
      button:focus-visible .cover {
        outline: 3px solid var(--af-accent);
        outline-offset: -3px;
      }
      img {
        position: absolute;
        inset: 0;
        width: 100%;
        height: 100%;
        object-fit: cover;
      }
      .go {
        position: absolute;
        inset: 0;
        display: grid;
        place-items: center;
        background: rgba(0, 0, 0, 0.5);
        color: #fff;
      }
      :host([lively]) .go .ic {
        animation: beat 1s ease-in-out infinite alternate;
      }
      @keyframes beat {
        to {
          transform: scale(1.18);
        }
      }
      @media (prefers-reduced-motion: reduce) {
        :host([lively]) .go .ic {
          animation: none;
        }
      }
      .n,
      .s {
        white-space: nowrap;
        overflow: hidden;
        text-overflow: ellipsis;
      }
      .n {
        margin-top: 8px;
        height: 24px;
        font-size: calc(18px * var(--af-fs, 1));
        line-height: 24px;
        font-weight: 600;
      }
      .s {
        height: 21px;
        font-size: calc(16px * var(--af-fs, 1));
        line-height: 21px;
        color: var(--af-ink-2);
      }
    `];v("af-playlists",C);var ue={morning:"Heute",midday:"Heute Nachmittag",evening:"Heute Abend & morgen"},K,R=new Set,he,ge=r=>{he??=Z(r,e=>{K=e.summary,R.forEach(t=>t())},{type:"ambiframe/summary/subscribe"})},B=class extends g{constructor(){super(...arguments);this.onUpdate=()=>this.requestUpdate()}connectedCallback(){super.connectedCallback(),R.add(this.onUpdate)}disconnectedCallback(){super.disconnectedCallback(),R.delete(this.onUpdate)}shouldUpdate(){return!0}willUpdate(){this.hass&&ge(this.hass)}render(){let t=this.options,i=K,a=t.label===!1?l:n`<div class="label">${t.label??(i?d(ue[i.period]??"Heute"):d("\xDCberblick"))}</div>`,c=i?n`${i.headline?n`<div class="headline display">${i.headline}</div>`:l}
          <ul style=${t.size?`--size:${Number(t.size)}px`:""}>
            ${i.points.map((s,o)=>n`<li style="animation-delay:${.15+o*.12}s"><i></i><span>${s}</span></li>`)}
          </ul>
          <div class="meta">${$("info")}<span>${d("KI-Zusammenfassung")} · ${F(new Date(i.generated_at))}</span></div>`:n`<div class="calm">${K===void 0?d("Wird geladen \u2026"):d("Noch keine Zusammenfassung \u2013 sie entsteht zu den eingestellten Zeiten.")}</div>`;return n`<div class="wrap ${t.style==="card"?"card":""}">${a}${c}</div>`}};B.styles=[h,u`
      .wrap {
        display: flex;
        flex-direction: column;
        height: 100%;
      }
      .headline {
        font-size: 52px;
        line-height: 1.06;
        margin-top: 14px;
        text-wrap: balance;
      }
      ul {
        list-style: none;
        margin: 26px 0 0;
        padding: 0;
        display: flex;
        flex-direction: column;
        gap: 14px;
      }
      li {
        display: flex;
        gap: 14px;
        align-items: baseline;
        font-size: var(--size, 22px);
        line-height: 1.35;
        color: var(--af-ink-2);
        animation: point-in 0.7s var(--af-ease, ease) backwards;
      }
      li i {
        width: 7px;
        height: 7px;
        border-radius: 50%;
        background: var(--af-accent);
        flex: none;
        transform: translateY(-3px);
      }
      @keyframes point-in {
        from {
          opacity: 0;
          transform: translateY(6px);
        }
      }
      .meta {
        margin-top: auto;
        padding-top: 18px;
        display: flex;
        align-items: center;
        gap: 8px;
        font-size: calc(16px * var(--af-fs, 1));
        color: var(--af-ink-3);
      }
      .meta .ic {
        font-size: calc(17px * var(--af-fs, 1));
        color: var(--af-accent);
      }
      .calm {
        color: var(--af-ink-3);
        font-size: calc(18px * var(--af-fs, 1));
        margin-top: 14px;
      }
    `];v("af-summary",B);
