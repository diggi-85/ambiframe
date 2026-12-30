import{a as tr,b as xa,e as er,k as ir,o as dr,p as oi,q as ka}from"./chunk-LQ6Y6JUO.js";import{A as Jt,B as rr,a as ut,b as wa,c as Kn,d as ve,e as jn,f as Un,g as Gn,h as Yn,i as Xn,j as Zn,k as Qn,l as Jn,m as ni,n as Qt,o as ri,w as ar,x as sr,y as nr}from"./chunk-SGIVCURI.js";import{a as or}from"./chunk-6QN6V7U7.js";import{k as ya}from"./chunk-RIFJURYF.js";import{g as B}from"./chunk-NZKHKBJW.js";import{a as lr,b as cr}from"./chunk-3FWW5Z5K.js";import{a as si,b as An,c as fa,d as Hn,e as Dn,f as Mt,g as Rn,h as On,i as ge,j as ua,k as ga,l as Fn,m as In,n as Bn,q as Nn,r as Wn,s as va,t as Vn,w as ba,x as Ht}from"./chunk-LL75QOF3.js";import{A as $n,E as ue,F as U,G as bt,H as W,I as Mn,J as Je,M as ha,N as zn,P as Zt,S as Y,T as lt,U as ti,V as Sn,W as At,X as tt,a as Os,b as Ke,c as Fs,ca as Tn,ea as pa,f as Is,fa as qn,g as I,ga as _n,i as Pt,j as de,ka as ei,l as F,m as Z,ma,n as Bs,o as Ns,p as Ws,ra as Cn,s as yn,sa as ii,t as wn,ta as rt,u as da,ua as et,v as xn,va as En,w as Lt,wa as Pn,xa as Q,z as kn}from"./chunk-55Q64Y2L.js";import{a as Ft,b as Es,d as Ps,e as ft,g as c,h as It}from"./chunk-NGFWEYE5.js";import{$ as Ye,A as me,B as je,C as $t,D as ra,E as oa,F as la,H as Gs,I as Ys,J as Xs,K as Zs,L as Qs,M as Js,N as tn,O as en,P as an,Q as ca,R as Ue,S as sn,T as Ge,U as nn,V as rn,X as on,Y as ln,Z as cn,_ as dn,a as Cs,aa as hn,b as Ot,ca as pn,d as Bt,da as mn,e as q,ea as fn,f as p,fa as un,g as f,ga as gn,h as Ls,ha as vn,i as As,ia as bn,j as g,ka as Xe,la as Ze,m as st,ma as Qe,n as Hs,na as Xt,o as Ds,oa as vt,p as Rs,pa as fe,qa as Ln,ra as Nt,s as Vs,sa as ai,t as Ks,ta as at,v as he,w as Yt,x as pe,y as js,z as Us}from"./chunk-T2ZRBMVZ.js";var Ql=/(\*\*[^*]+\*\*|__[^_]+__|\*[^*\s][^*]*\*|_[^_\s][^_]*_|`[^`]+`|\[mdi:[a-z0-9-]+\])/g,te=s=>s.split(Ql).filter(i=>i!=="").map(i=>/^(\*\*|__).+\1$/.test(i)?p`<strong>${i.slice(2,-2)}</strong>`:/^`.+`$/.test(i)?p`<code>${i.slice(1,-1)}</code>`:/^\[mdi:[a-z0-9-]+\]$/.test(i)?Z(i.slice(1,-1),"md-ic"):/^([*_]).+\1$/.test(i)?p`<em>${i.slice(1,-1)}</em>`:i),hr=s=>{let i=[],t=()=>i[i.length-1];for(let e of s.replace(/\r/g,"").split(`
`)){let a=e.trimEnd(),n;if(!a.trim())i.push({kind:"p",lines:[]});else if(n=a.match(/^(#{1,3})\s+(.*)$/))i.push({kind:"h",level:n[1].length,text:n[2]});else if(/^\s*(---+|\*\*\*+)\s*$/.test(a))i.push({kind:"hr"});else if(n=a.match(/^\s*[-*•]\s+(.*)$/)){let r=t();r?.kind==="ul"?r.items.push(n[1]):i.push({kind:"ul",items:[n[1]]})}else if(n=a.match(/^\s*\d+[.)]\s+(.*)$/)){let r=t();r?.kind==="ol"?r.items.push(n[1]):i.push({kind:"ol",items:[n[1]]})}else{let r=t();r?.kind==="p"?r.lines.push(a):i.push({kind:"p",lines:[a]})}}return p`<div class="md">
    ${i.map(e=>{switch(e.kind){case"h":return e.level===1?p`<h1 class="display">${te(e.text)}</h1>`:e.level===2?p`<h2 class="display">${te(e.text)}</h2>`:p`<h3>${te(e.text)}</h3>`;case"hr":return p`<hr />`;case"ul":return p`<ul>
            ${e.items.map(a=>p`<li>${te(a)}</li>`)}
          </ul>`;case"ol":return p`<ol>
            ${e.items.map(a=>p`<li>${te(a)}</li>`)}
          </ol>`;default:return e.lines.length?p`<p>${e.lines.map((a,n)=>p`${n?p`<br />`:g}${te(a)}`)}</p>`:g}})}
  </div>`},pr=q`
  .md > :first-child {
    margin-top: 0;
  }
  .md > :last-child {
    margin-bottom: 0;
  }
  .md h1 {
    font-size: 2.1em;
    line-height: 1.05;
    margin: 0 0 0.4em;
    font-weight: calc(var(--af-clock-weight) + var(--af-clock-weight-shift, 0));
  }
  .md h2 {
    font-size: 1.5em;
    line-height: 1.1;
    margin: 0.9em 0 0.35em;
    font-weight: calc(var(--af-clock-weight) + var(--af-clock-weight-shift, 0));
  }
  .md h3 {
    font-size: 0.7em;
    letter-spacing: var(--af-label-track, 0.16em);
    text-transform: var(--af-label-case, uppercase);
    font-weight: 500;
    color: var(--af-ink-3);
    margin: 1.2em 0 0.5em;
  }
  .md p {
    margin: 0 0 0.7em;
  }
  .md ul,
  .md ol {
    margin: 0 0 0.7em;
    padding-left: 1.2em;
  }
  .md li {
    margin: 0.25em 0;
  }
  .md li::marker {
    color: var(--af-accent);
  }
  .md strong {
    color: var(--af-ink);
    font-weight: 600;
  }
  .md em {
    color: var(--af-accent);
    font-style: normal;
  }
  .md code {
    font-family: ui-monospace, Menlo, monospace;
    font-size: 0.85em;
    background: var(--af-surface);
    padding: 0.1em 0.35em;
    border-radius: 6px;
  }
  .md hr {
    border: 0;
    border-top: 1px solid var(--af-line);
    margin: 0.9em 0;
  }
  .md .md-ic {
    width: 1.05em;
    height: 1.05em;
    vertical-align: -0.15em;
    color: var(--af-accent);
  }
`;var Jl={ink:"var(--af-ink)",muted:"var(--af-ink-2)",faint:"var(--af-ink-3)",accent:"var(--af-accent)"},pi=(s,i)=>Jl[String(s)]??(s?String(s):i),li=class extends ai{constructor(){super(...arguments);this.lastTime="";this.shownTime=""}digits(t,e,a){return this.ctx?.motion?.idle!=="live"||this.ctx?.still||a.length<e+t.length?t:[...t].map((n,r)=>n===a[e+r]?n:B(n,p`<span class="turn">${n}</span>`))}connectedCallback(){super.connectedCallback(),this.options.seconds&&(this.secTimer=window.setInterval(()=>this.requestUpdate(),1e3))}disconnectedCallback(){super.disconnectedCallback(),clearInterval(this.secTimer)}render(){let t=this.now,[e,a]=W(t).split(":"),n=this.options.size==="small",r=this.options.font==="sans"?"":"display",o=this.options.seconds?p`<span class="col">:</span>${String(t.getSeconds()).padStart(2,"0")}`:g;if(!n&&(this.options.style==="flap"||this.ctx?.flap&&this.options.style!=="plain"))return p`<af-flap .text=${`${e}:${a}${this.options.seconds?`:${String(t.getSeconds()).padStart(2,"0")}`:""}`}></af-flap>`;let l=`${e}:${a}`;return l!==this.shownTime&&(this.lastTime=this.shownTime,this.shownTime=l),p`<div class="clock num ${r} ${n?"small":""} ${this.options.seconds?"tick":""}" style="color:${pi(this.options.color,"")}">
      ${this.digits(e,0,this.lastTime)}<span class="col">:</span>${this.digits(a,3,this.lastTime)}${o}
    </div>`}};li.styles=[vt,fe,q`
      :host {
        container-type: size;
      }
      .clock {
        line-height: 0.86;
        white-space: nowrap;
        /* breite Schriften (LED-Punkte, Monospace) setzen --af-wide kleiner, sonst ragt die Uhr aus der Kachel */
        font-size: min(110cqh, calc(35cqw * var(--af-wide, 1)));
      }
      .clock.small {
        font-size: calc(22px * var(--af-fs, 1));
        line-height: 1;
        color: var(--af-ink-2);
      }
      /* klein nicht so dünn wie die große Uhr, sonst kaum lesbar */
      .clock.small.display {
        font-weight: max(var(--af-clock-weight), 400);
        letter-spacing: 0;
      }
      af-flap {
        font-size: min(70cqh, 21cqw);
      }
      .col {
        color: var(--af-colon, inherit);
        opacity: var(--af-colon-opacity, 0.55);
        margin: 0 0.02em;
        animation: af-tick 4s ease-in-out infinite;
        animation-play-state: var(--af-live, paused);
      }
      @keyframes af-tick {
        50% {
          opacity: calc(var(--af-colon-opacity, 0.55) * 0.62);
        }
      }
      /* klein und grau wäre er sonst kurz ganz weg */
      .clock.small .col {
        animation: none;
      }
      /* neue Minute: die geänderte Ziffer kommt weich von unten */
      .turn {
        display: inline-block;
        animation: af-turn 0.9s cubic-bezier(0.22, 0.8, 0.24, 1) both;
      }
      @keyframes af-turn {
        from {
          opacity: 0;
          transform: translateY(0.16em);
        }
      }
      @media (prefers-reduced-motion: reduce) {
        .col,
        .turn {
          animation: none;
        }
      }
    `];var ci=class extends ai{render(){let i=this.now;if(this.options.style==="card")return p`<div class="card" style="width:100%">
        <div class="label">${i.toLocaleDateString(ft(),{weekday:"long"})}</div>
        <div class="day display num">${i.getDate()}</div>
        <div class="month">${i.toLocaleDateString(ft(),{month:"long",year:"numeric"})}</div>
      </div>`;let t=Number(this.options.size)||26,e=this.options.color?"":"var(--af-ink-2)";return p`<div class="date" style="font-size:${t}px;color:${pi(this.options.color,e)}">
      ${Mn(i,this.options.format==="short"?"short":"long")}
    </div>`}};ci.styles=[vt,fe,q`
      .date {
        line-height: 1.2;
      }
      .card .day {
        font-size: 128px;
        line-height: 0.9;
        margin-top: auto;
      }
      .card .month {
        font-size: 28px;
        margin-top: 16px;
      }
    `];var mr=s=>s>=5&&s<10?"Morgen":s>=10&&s<12?"Vormittag":s>=12&&s<14?"Mittag":s>=14&&s<18?"Nachmittag":s>=18&&s<22?"Abend":"Nacht",tc={Morgen:()=>c("Tageszeit: Morgen"),Vormittag:()=>c("Tageszeit: Vormittag"),Mittag:()=>c("Tageszeit: Mittag"),Nachmittag:()=>c("Tageszeit: Nachmittag"),Abend:()=>c("Tageszeit: Abend"),Nacht:()=>c("Tageszeit: Nacht")},ec=s=>Ft()==="de"?mr(s):tc[mr(s)](),di=class extends ai{render(){let i=this.now,t=this.options,e=i.toLocaleDateString(ft(),{weekday:"long"}),a=e.charAt(0).toLocaleUpperCase(ft())+e.slice(1),n=ec(i.getHours());return p`<div style="color:${pi(t.color,"")};--n:${Math.max(a.length,n.length)}">
      <div class="day display">${a}</div>
      <div class="part display">${n}</div>
      ${t.date===!1&&!t.time?g:p`<div class="date num">
            ${t.date===!1?"":i.toLocaleDateString(ft(),{day:"numeric",month:"long",year:"numeric"})}${t.date!==!1&&t.time?" \xB7 ":""}${t.time?W(i):""}
          </div>`}
    </div>`}};di.styles=[vt,fe,q`
      :host {
        container-type: size;
      }
      /* so groß wie möglich, ohne Umbruch: --n = Zeichen des längeren Worts (Wochentag oder Tageszeit) */
      .day,
      .part {
        line-height: 1;
        white-space: nowrap;
        font-size: min(28cqh, calc(100cqw / (var(--n, 10) * 0.66)));
      }
      .part {
        color: var(--af-accent-text);
        margin-top: 0.12em;
      }
      .date {
        font-size: min(9cqh, 5.5cqw);
        color: var(--af-ink-2);
        margin-top: min(6cqh, 3cqw);
      }
    `];var fr={label:"font-size: calc(16px * var(--af-fs, 1));letter-spacing:var(--af-label-track,.16em);text-transform:var(--af-label-case,uppercase);font-weight:var(--af-label-weight,500);color:var(--af-ink-3)",title:"font-size:44px;line-height:1.05",body:"font-size: calc(21px * var(--af-fs, 1));line-height:1.45;color:var(--af-ink-2)",big:"font-size:84px;line-height:1",huge:"font-size:min(62cqh, calc(165cqw / var(--n, 8)));line-height:1.05;white-space:nowrap;width:100%;text-align:center"},hi=class extends Nt{constructor(){super(...arguments);this.tpl=new wn(this);this.typed=0;this.typedFor=""}willUpdate(){this.tpl.set(this.hass,this.options.text)}disconnectedCallback(){super.disconnectedCallback(),clearInterval(this.typeTimer),this.typeTimer=void 0,this.typedFor=""}typewriter(t){return t!==this.typedFor&&(this.typedFor=t,this.typed=0,clearInterval(this.typeTimer),this.typeTimer=window.setInterval(()=>{this.typed++,this.typed>=this.typedFor.length&&(clearInterval(this.typeTimer),this.typeTimer=void 0),this.requestUpdate()},55)),t.slice(0,this.typed)}render(){let t=this.options,e=fr[t.style]??fr.body,a=this.tpl.text(t.text),n=t.style==="huge";this.toggleAttribute("huge",n);let r=[t.size&&!n?`font-size:${Number(t.size)}px`:"",t.color?`color:${pi(t.color,"")}`:"",n?`--n:${Math.max(2,...(a??"").split(`
`).map(d=>d.length))}`:""].join(";"),o=t.font==="display"||t.style==="title"||t.style==="big"||n?"display":"";if(a===void 0)return p`<div class="wait" style="${e};${r}">…</div>`;let l=t.icon?p`${Z(t.icon)} `:g;return t.markdown?p`<div style="${e};${r};width:100%">${l}${hr(a)}</div>`:t.typewriter&&!matchMedia("(prefers-reduced-motion: reduce)").matches?p`<div class="${o}" style="${e};${r};white-space:pre-line">${l}${this.typewriter(a)}<span class="cursor">▍</span></div>`:p`<div class="${o}" style="${e};${r};white-space:pre-line">${l}${a}</div>`}};hi.styles=[vt,fe,pr,q`
      .md {
        width: 100%;
      }
      :host([huge]) {
        container-type: size;
        justify-content: center;
      }
      .wait {
        opacity: 0.35;
      }
      .cursor {
        animation: blink 1s steps(1) infinite;
        color: var(--af-accent-text);
        margin-left: 0.04em;
      }
      @keyframes blink {
        50% {
          opacity: 0;
        }
      }
    `];at("af-clock",li);at("af-date",ci);at("af-dayclock",di);at("af-text",hi);var ur,ic=(s,i)=>customElements.get("ha-camera-stream")?Promise.resolve(!0):window.loadCardHelpers?(ur??=(async()=>{try{let e=await(await window.loadCardHelpers()).createCardElement({type:"picture-entity",entity:i,camera_view:"live",show_name:!1,show_state:!1});e.hass=s,e.style.cssText="position:fixed;left:-9999px;width:10px;height:10px;opacity:0;pointer-events:none",document.body.appendChild(e);let a=await Promise.race([customElements.whenDefined("ha-camera-stream").then(()=>!0),new Promise(n=>setTimeout(()=>n(!1),8e3))]);return e.remove(),a}catch{return!1}})(),ur):Promise.resolve(!1),gr=s=>{let i=s.match(/(?:youtube(?:-nocookie)?\.com\/(?:watch\?v=|live\/|embed\/)|youtu\.be\/)([\w-]{11})/);if(i)return{kind:"youtube",id:i[1]};let t=s.match(/youtube\.com\/channel\/(UC[\w-]+)/);return t?{kind:"youtube",id:`live_stream?channel=${t[1]}`}:/\.m3u8(\?|$)/i.test(s)?{kind:"hls"}:/mjpe?g|video\.cgi|faststream|nphMotionJpeg/i.test(s)?{kind:"mjpeg"}:{kind:"image"}},$a=s=>{let i=gr(s);return i.kind==="image"?[s]:i.kind==="youtube"&&i.id&&!i.id.startsWith("live_stream")?[`https://i.ytimg.com/vi/${i.id}/maxresdefault_live.jpg`,`https://i.ytimg.com/vi/${i.id}/hqdefault_live.jpg`]:null},Dh=[["https://www.youtube.com/watch?v=w3zcgctSvFA","Norderney \u2013 Hafen und Wattenmeer (Livebild von YouTube)"],["https://www.youtube.com/watch?v=OmyDLXvaus4","Hamburg \u2013 Michel mit Hafenpanorama (Livebild von YouTube)"],["https://www.youtube.com/watch?v=JwEoLt8NXU8","Hamburg \u2013 Stadt (Livebild von YouTube)"],["https://www.youtube.com/watch?v=SZp1Q6LX7Wk","Cuxhaven-Duhnen \u2013 Strand und Watt (Livebild von YouTube)"],["https://www.youtube.com/watch?v=EH6GNSEvmQE","Renesse \u2013 Strand (Livebild von YouTube)"],["https://webcam.datacreate.de/hasenhorn/webcam-hasenhorn.jpg","Todtnau im Schwarzwald \u2013 Ort und Hasenhorn (Bild)"],["https://imgproxy.windy.com/_/full/plain/current/1615294555/original.jpg","Amrum \u2013 Nebel, Blick aufs Wattenmeer und die Halligen (Bild)"],["https://imgproxy.windy.com/_/full/plain/current/1279200146/original.jpg","Feldberg im Schwarzwald \u2013 Todtnauer H\xFCtte (Bild)"],["https://imgproxy.windy.com/_/full/plain/current/1595461776/original.jpg","Bostalsee im Saarland \u2013 Westufer mit Segelhafen (Bild)"],["https://www.foto-webcam.eu/webcam/zugspitze/current/1200.jpg","Zugspitze (Bild, alle 10 min)"],["https://www.foto-webcam.eu/webcam/wendelstein-ost/current/1200.jpg","Wendelstein Ost (Bild, alle 10 min)"],["https://www.foto-webcam.eu/webcam/herzogstand/current/1200.jpg","Herzogstand \u2013 Kochel- und Walchensee (Bild)"],["https://www.foto-webcam.eu/webcam/muenchen/current/1200.jpg","M\xFCnchen \u2013 Panorama (Bild)"]],ac=15e3,sc=3e3,nc=6e4,rc=1e3,oc=s=>{let i=[s];for(;i.length;){let t=i.shift(),e=t;e.shadowRoot&&i.push(e.shadowRoot);for(let a of Array.from(t.querySelectorAll("*"))){if(a instanceof HTMLVideoElement||a instanceof HTMLImageElement)return a;a.shadowRoot&&i.push(a.shadowRoot)}}return null},be=class extends st{constructor(){super(...arguments);this.mode="live";this.osd="";this.refresh=0;this.fallback="proxy";this.pulling=!1;this.attempt=0;this.native=!1;this.nativeFailed=!1;this.broken=!1;this.stalled=!1;this.watchStart=0;this.onBroken=()=>{this.isConnected&&(this.broken=!0,this.src=void 0,clearTimeout(this.retryTimer),this.retryTimer=window.setTimeout(()=>this.broken=!1,2e4))};this.onLoaded=()=>{this.broken&&(this.broken=!1)}}willUpdate(t){if(t.has("entity")&&(this.src=void 0,this.stalled=!1,this.pulled=void 0,clearInterval(this.stillTimer)),this.fallback==="shared"&&this.hass&&this.entity&&!this.pullTimer&&(this.pull(),this.pullTimer=window.setInterval(()=>{this.pull()},rc)),t.has("url")&&(this.shown=void 0,this.url&&$a(this.url)&&this.loadWebcamImage()),t.has("refresh")||t.has("url")){clearInterval(this.refreshTimer);let e=this.url?this.refresh||60:this.refresh;e>0&&(this.refreshTimer=window.setInterval(()=>{this.url?this.loadWebcamImage():(this.src=void 0,this.requestUpdate())},e*1e3))}this.hass&&this.entity&&!this.url&&this.mode==="live"&&!this.native&&!this.nativeFailed&&(customElements.get("ha-camera-stream")?this.native=!0:ic(this.hass,this.entity).then(e=>{e?this.native=!0:this.nativeFailed=!0,this.requestUpdate()}))}async pull(){let t=this.entity;if(!(this.pulling||this.nativeFailed||this.hasAttribute("streaming")||!this.hass?.callWS)){this.pulling=!0;try{let{image:e}=await this.hass.callWS({type:"ambiframe/still",entity:t}),a=new Image;a.src=e,await a.decode?.(),this.isConnected&&t===this.entity&&!this.hasAttribute("streaming")&&(this.pulled=e)}catch{}finally{this.pulling=!1}}}loadWebcamImage(t=this.url?$a(this.url):null){let e=this.url;if(!e||!t?.length)return;let[a,...n]=t,r=`${a}${a.includes("?")?"&":"?"}_=${Math.floor(Date.now()/1e3)}`,o=new Image;o.onload=()=>{this.url===e&&(this.shown=r)},o.onerror=()=>{this.url===e&&n.length&&this.loadWebcamImage(n)},o.src=r}renderWebcam(t){if($a(t))return this.shown?p`<img src=${this.shown} alt="" />`:this.placeholder();let e=gr(t);switch(e.kind){case"youtube":{let a=e.id.startsWith("live_stream"),n="autoplay=1&mute=1&controls=0&playsinline=1&modestbranding=1&rel=0&iv_load_policy=3",r=a?`https://www.youtube-nocookie.com/embed/${e.id}&${n}`:`https://www.youtube-nocookie.com/embed/${e.id}?${n}&loop=1&playlist=${e.id}`;return p`<iframe src=${r} referrerpolicy=${ir} allow="autoplay; encrypted-media" title="Webcam"></iframe>`}case"hls":return p`<video src=${t} autoplay muted playsinline loop @loadedmetadata=${ii}></video>`;case"mjpeg":return this.broken?this.renderBroken():p`<img src=${t} alt="" @error=${this.onBroken} />`;default:return this.shown?p`<img src=${this.shown} alt="" />`:this.placeholder()}}renderBroken(){return this.placeholder()}placeholder(){return this.poster?p`<img class="poster" src=${this.poster} alt="" />`:p`<div class="ph">${I("cam")}<span>${this.osd}</span></div>`}updated(){let t=this.renderRoot.querySelector("ha-camera-stream");if(!t){clearInterval(this.watch),this.watch=void 0,this.removeAttribute("streaming");return}this.watch||(this.watchStart=Date.now(),this.watch=window.setInterval(()=>{let e=oc(t),a=e instanceof HTMLVideoElement&&!!e.error,n=e instanceof HTMLVideoElement?!a&&e.readyState>=2:!!e&&e.complete&&e.naturalWidth>0;t.classList.toggle("playing",n),this.toggleAttribute("streaming",n),n?this.watchStart=Date.now():(a||Date.now()-this.watchStart>ac)&&this.stall()},1e3))}stall(){if(tr(),clearInterval(this.watch),this.watch=void 0,this.fallback!=="proxy"){this.attempt++,this.requestUpdate();return}this.stalled=!0;let t=()=>{let e=Zt(this.hass,this.entity)?.attributes.access_token;this.stillSrc=e?`/api/camera_proxy/${this.entity}?token=${e}&t=${Date.now()}`:void 0,this.requestUpdate()};t(),clearInterval(this.stillTimer),this.stillTimer=window.setInterval(t,sc),clearTimeout(this.liveTimer),this.liveTimer=window.setTimeout(()=>{clearInterval(this.stillTimer),this.stalled=!1,this.requestUpdate()},nc)}render(){if(this.url)return this.renderWebcam(this.url);let t=Zt(this.hass,this.entity);if(this.broken)return this.renderBroken();if(t&&this.entity?.startsWith("image.")){let r=t.attributes.entity_picture;return r?p`<img src=${r} alt="" style="object-fit:contain;background:var(--af-surface)" @error=${this.onBroken} @load=${this.onLoaded} />`:this.placeholder()}if(!t)return this.placeholder();let e=this.pulled??this.poster??t.attributes.entity_picture,a=e?p`<img class="poster" src=${e} alt="" />`:p`<div class="ph poster">${I("cam")}<span>${c("Kamera wird verbunden \u2026")}</span></div>`;if(this.mode==="live"&&this.stalled)return this.stillSrc?p`${a}<img src=${this.stillSrc} alt="" />`:a;if(this.mode==="live"&&this.native)return p`${a}${B(this.attempt,p`<ha-camera-stream .hass=${this.hass} .stateObj=${t} .muted=${!0} .controls=${!1} .fitMode=${"contain"} allow-exoplayer></ha-camera-stream>`)}`;if(this.mode==="live"&&!this.nativeFailed)return a;let n=t.attributes.access_token;if(!this.src&&n){let r=this.mode==="live"?"camera_proxy_stream":"camera_proxy";this.src=`/api/${r}/${this.entity}?token=${n}${this.mode==="snapshot"?`&t=${Date.now()}`:""}`}return this.src?p`<img src=${this.src} alt="" @error=${this.onBroken} @load=${this.onLoaded} />`:this.placeholder()}disconnectedCallback(){super.disconnectedCallback(),this.renderRoot.querySelector("img")?.setAttribute("src","data:,"),clearInterval(this.refreshTimer),clearTimeout(this.retryTimer),clearInterval(this.watch),clearInterval(this.stillTimer),clearTimeout(this.liveTimer),clearInterval(this.pullTimer),this.pullTimer=void 0,this.watch=void 0,this.stalled=!1,this.src=void 0}};be.properties={hass:{attribute:!1},entity:{},url:{},mode:{},osd:{},poster:{},refresh:{type:Number},fallback:{},pulled:{state:!0},native:{state:!0},shown:{state:!0},broken:{state:!0}},be.styles=q`
    :host {
      position: relative;
      display: block;
      width: 100%;
      height: 100%;
      overflow: hidden;
    }
    img,
    ha-camera-stream,
    .ph {
      position: absolute;
      inset: 0;
      width: 100%;
      height: 100%;
      object-fit: cover;
      display: block;
    }
    /* Video immer ganz (nichts abgeschnitten) und mittig – HAs Player setzt es sonst oben an */
    ha-camera-stream {
      --video-max-height: 100%;
      display: flex;
      flex-direction: column;
      justify-content: center;
    }
    /* Bis das erste echte Bild läuft, bleibt das Standbild sichtbar – sonst zeigt Android eine graue Fläche mit
       durchgestrichener Kamera, wenn der Stream auf dem Gerät nicht anläuft */
    ha-camera-stream:not(.playing) {
      opacity: 0;
    }
    /* Läuft das Video, wird das Standbild zum unscharfen, dunklen Hintergrund für die freien Ränder – scharf sah es
       wie doppelte Bildzeilen aus */
    :host([streaming]) img.poster {
      object-fit: cover;
      filter: blur(28px) brightness(0.5) saturate(1.2);
      transform: scale(1.15);
    }
    :host([streaming]) .ph.poster .ic,
    :host([streaming]) .ph.poster span {
      display: none;
    }
    /* Vollbild-Kamera: ganzes Bild im Originalformat, Ränder zeigen den Hintergrund des Stils */
    :host([contain]) img,
    :host([contain]) .ph {
      object-fit: contain;
    }
    /* Videos im Originalformat (wie object-fit: contain) – freie Ränder zeigen den Hintergrund des Stils */
    :host {
      container-type: size;
    }
    iframe {
      position: absolute;
      left: 50%;
      top: 50%;
      width: min(100cqw, 177.78cqh);
      height: min(100cqh, 56.25cqw);
      transform: translate(-50%, -50%);
      border: 0;
      pointer-events: none;
    }
    /* Webcam-Video so groß wie möglich im eigenen Seitenverhältnis (--ar aus den Metadaten), mittig, Ecken am Bild selbst */
    video {
      position: absolute;
      inset: 0;
      margin: auto;
      width: min(100cqw, calc(100cqh * var(--ar, 1.7778)));
      height: min(100cqh, calc(100cqw / var(--ar, 1.7778)));
      object-fit: contain;
      border-radius: var(--af-radius, 0);
    }
    /* Platzhalter bis zum ersten Kamerabild: ruhige dunkle Fläche mit kleinem Kamera-Zeichen – kein großes Logo */
    .ph {
      background: radial-gradient(ellipse 60% 70% at 50% 45%, rgba(255, 255, 255, 0.045), transparent 72%),
        linear-gradient(180deg, #1c1d20 0%, #141517 55%, #0e0f11 100%);
    }
    .ph .ic {
      position: absolute;
      inset: 0;
      margin: auto;
      /* Rückfall für Geräte ohne Container-Einheiten – sonst wäre das SVG 300×150 groß */
      width: 36px;
      height: 36px;
      width: clamp(24px, 9cqmin, 48px);
      height: clamp(24px, 9cqmin, 48px);
      color: rgba(255, 255, 255, 0.26);
    }
    .ph span {
      position: absolute;
      right: 24px;
      top: 22px;
      font: 500 13px/1 ui-monospace, Menlo, monospace;
      color: rgba(255, 255, 255, 0.55);
      letter-spacing: 0.06em;
    }
  `;var mi=class extends Nt{shouldUpdate(){return!0}render(){let i=this.options.radius??28,t=this.options,e=t.text?this.hass?.states[t.text]:void 0,a=e?.state,n=e&&a&&a!=="unknown"&&a!=="unavailable"?this.hass?.formatEntityState?.(e)??a:void 0;return p`<af-camera-view style="--af-radius:${i}px" .hass=${this.hass} .entity=${t.url?void 0:t.entity} .url=${t.url}
        .mode=${t.mode??"live"} .refresh=${Number(t.refresh??0)} .osd=${c(t.url?"Webcam":"Kamera").toUpperCase()}></af-camera-view>
      ${t.title||n?p`<div class="cap">${t.title?p`<b>${t.title}</b>`:""}${n?p`<span>${n}</span>`:""}</div>`:""}`}};mi.styles=[vt,q`
      :host {
        position: relative;
      }
      af-camera-view {
        border-radius: var(--af-radius, 28px);
      }
      .cap {
        position: absolute;
        left: 0;
        right: 0;
        bottom: 0;
        padding: 40px 22px 18px;
        border-radius: 0 0 var(--af-radius, 28px) var(--af-radius, 28px);
        background: linear-gradient(to top, rgba(0, 0, 0, 0.75), transparent);
        color: #fff;
      }
      .cap b {
        display: block;
        font-size: calc(19px * var(--af-fs, 1));
        font-weight: 500;
      }
      .cap span {
        display: block;
        font-size: calc(16px * var(--af-fs, 1));
        opacity: 0.8;
        margin-top: 4px;
      }
    `];var fi=class extends Nt{constructor(){super(...arguments);this.cardKey="";this.error=""}shouldUpdate(){return!0}updated(){let t=JSON.stringify(this.options.card??null);t!==this.cardKey&&(this.cardKey=t,this.createCard()),this.card&&this.hass&&(this.card.hass=this.hass)}async createCard(){let t=this.options.card;if(this.card=void 0,this.error="",!t?.type)this.error=c("Keine Karte konfiguriert");else if(!window.loadCardHelpers)this.error=c("Karte \u201E{type}\u201C (nur in Home Assistant sichtbar)",{type:String(t.type)});else try{let e=await window.loadCardHelpers();this.card=await e.createCardElement(t),this.card.hass=this.hass}catch(e){this.error=c("Karte nicht ladbar: {error}",{error:String(e)})}this.requestUpdate()}render(){return this.card??(this.error?p`<div class="hint">${this.error}</div>`:g)}};fi.styles=[vt,q`
      :host {
        --ha-card-background: var(--af-surface);
        --card-background-color: var(--af-surface);
        --ha-card-border-color: var(--af-line);
        --ha-card-border-radius: 28px;
        --ha-card-box-shadow: none;
        --primary-text-color: var(--af-ink);
        --secondary-text-color: var(--af-ink-2);
        --primary-color: var(--af-accent);
        --state-icon-color: var(--af-accent);
        --divider-color: var(--af-line);
        overflow: hidden;
      }
      .hint {
        color: var(--af-ink-3);
        font-size: calc(16px * var(--af-fs, 1));
      }
    `];at("af-camera-view",be);at("af-camera",mi);at("af-card",fi);var lc=s=>(s??[]).map(i=>({t:new Date(i.datetime),hi:Number(i.temperature),lo:Number(i.templow??i.temperature),cond:i.condition,pp:i.precipitation_probability??0})).filter(i=>Lt(i.t)>=0),ui=class extends Nt{constructor(){super(...arguments);this.size={w:0,h:0};this.room=0;this.onForecast=()=>this.requestUpdate()}watched(){return[this.options.entity]}connectedCallback(){super.connectedCallback(),this.resize=new ResizeObserver(()=>{let t=this.offsetWidth,e=this.offsetHeight;if(t!==this.size.w||e!==this.size.h){let{marginTop:a,marginBottom:n}=getComputedStyle(this);this.size={w:t,h:e},this.room=e+(parseFloat(a)||0)+(parseFloat(n)||0),(this.options.variant==="hourly"||this.options.variant==="daily")&&this.requestUpdate()}}),this.resize.observe(this),this.listen()}disconnectedCallback(){super.disconnectedCallback(),this.resize?.disconnect(),this.listeningTo?.forecasts.removeEventListener("change",this.onForecast),this.listeningTo=void 0}updated(t){t.has("ctx")&&this.listen(),this.fitToBox()}listen(){this.listeningTo!==this.ctx&&(this.listeningTo?.forecasts.removeEventListener("change",this.onForecast),this.ctx?.forecasts.addEventListener("change",this.onForecast),this.listeningTo=this.ctx)}shouldUpdate(t){return t.has("ctx")||t.has("options")||super.shouldUpdate(t)}art(t,e){return this.calm?I(Pt(t)):Qt(t,ni(e))}get calm(){return!!this.ctx?.still||this.options.animate===!1}small(t){return this.calm?I(Pt(t)):Qt(t)}hours(){return ar(this.ctx?.forecasts.get(this.options.entity,"hourly"))}days(){return lc(this.ctx?.forecasts.get(this.options.entity,"daily"))}render(){let t=Zt(this.hass,this.options.entity);if(!t)return p`<div class="faint">${c("Wetter-Entit\xE4t fehlt")}</div>`;let e=t.attributes;switch(this.removeAttribute("now"),this.options.variant!=="hourly"&&this.options.variant!=="daily"&&this.removeAttribute("flow"),this.options.variant??"now"){case"line":return p`<div class="line">${this.small(t.state)}<span class="num">${bt(e.temperature,0,"\xB0")}</span><span>${de(t.state)}</span></div>`;case"card":return this.renderCard(t.state,e);case"hourly":return this.renderHourly();case"rain":return this.renderRain();case"daily":return this.renderDaily();default:{let a=this.density(Ln.weather,this.options.variant!=null);if(a==="compact")return p`<div class="tiny">${this.art(t.state,e)}<div class="temp display num">${bt(e.temperature,0,"\xB0")}</div></div>`;let n=this.days().find(l=>Lt(l.t)===0);if(a==="full")return p`<div class="wide">
            <div class="now">
              ${this.art(t.state,e)}
              <div class="temp display num">${bt(e.temperature,0,"\xB0")}</div>
              <div class="cond">${de(t.state)}</div>
              ${n?p`<div class="range num">${c("Heute {lo}\xB0 bis {hi}\xB0",{lo:U(n.lo,0),hi:U(n.hi,0)})}</div>`:g}
            </div>
            <div>${this.renderDaily(Math.max(2,Math.min(5,Math.floor((this.offsetHeight-40)/50))))}</div>
          </div>`;let r=this.options.form==="plain"||this.offsetHeight&&this.offsetHeight<400?"":Kn(this.ctx);r&&this.setAttribute("now",r),r==="field"&&this.style.setProperty("--tone",ve(Number(e.temperature),e.temperature_unit));let o=bt(e.temperature,0,"\xB0");return p`<div class="now" style="--c:${o.length}">
          ${this.art(t.state,e)}
          <div class="temp display num">${o}</div>
          <div class="cond">${de(t.state)}</div>
          ${n?p`<div class="range num">${c("Heute {lo}\xB0 bis {hi}\xB0",{lo:U(n.lo,0),hi:U(n.hi,0)})}</div>`:g}
          <div class="meta num">
            ${c("Wind")} ${U(e.wind_speed,0)} ${e.wind_speed_unit??"km/h"} ${zn(e.wind_bearing)}<br />
            ${c("Luftfeuchte")} ${U(e.humidity,0)} %${e.uv_index!=null?` \xB7 UV ${U(e.uv_index,0)}`:""}
          </div>
        </div>`}}}renderCard(t,e){let a=this.days().find(r=>Lt(r.t)===0),n=this.hours().filter((r,o)=>o%3===0).slice(0,4);return p`<div class="cardbox"><div class="card">
      <div>
        <div class="label">${this.options.name??e.friendly_name??""}</div>
        <div class="bigic">${this.art(t,e)}</div>
        <div class="big display num">${bt(e.temperature,0,"\xB0")}</div>
        <div class="cond">${de(t)}</div>
        ${a?p`<div class="sub num">${c("Bis {hi}\xB0, nachts {lo}\xB0",{hi:U(a.hi,0),lo:U(a.lo,0)})}</div>`:g}
      </div>
      ${n.length?p`<div class="mini">
            ${n.map(r=>p`<div><div class="h num">${c("{h} Uhr",{h:r.t.getHours()})}</div>${this.small(r.cond)}<div class="v num">${bt(r.temp,0,"\xB0")}</div></div>`)}
          </div>`:g}
    </div></div>`}renderHourly(){let t=this.hours().slice(0,Number(this.options.hours)||12),e=this.size.w||668,a=Math.max(88,Math.min(220,(this.size.h||254)-40)),n=(this.room||254)<180,r=n?t.find(T=>T.pp>=30):void 0,o=p`<div class="label">${this.options.label??c("N\xE4chste Stunden")}${r?p` · <span class="wet">${c("Regen ab {h} Uhr",{h:r.t.getHours()})}, ${U(r.pp,0)} %</span>`:g}</div>`;if(t.length<2)return o;let l=n||e<300?"curve":wa("hours",this.ctx,this.options.form);if(this.setAttribute("flow",l),l!=="curve")return p`${o}${this.formed(l,t,e,(this.size.h||254)-40)}`;let d=n?52:76,h=a-(n?26:34),m=t.map(T=>T.temp),u=Math.min(...m)-1,v=Math.max(...m)+1,b=T=>24+T*(e-48)/(t.length-1),y=T=>d+(h-d)*(1-(T-u)/(v-u||1)),w=`M${b(0)},${y(m[0])}`;for(let T=0;T<t.length-1;T++){let k=(b(T)+b(T+1))/2;w+=` C${k},${y(m[T])} ${k},${y(m[T+1])} ${b(T+1)},${y(m[T+1])}`}let x=`${w} L${b(t.length-1)},${h+10} L${b(0)},${h+10} Z`,M=t.length>8?2:1;return p`${o}
      <svg class="chart chart-reveal" width=${e} height=${a} viewBox="0 0 ${e} ${a}">
        <defs>
          <linearGradient id="wg" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stop-color="var(--af-accent)" stop-opacity=".22" />
            <stop offset="1" stop-color="var(--af-accent)" stop-opacity="0" />
          </linearGradient>
        </defs>
        <path d=${x} fill="url(#wg)" style="opacity:var(--af-curve-area, 1)" />
        <path d=${w} fill="none" stroke="var(--af-accent)" stroke-linecap="round" style="stroke-width:var(--af-curve-w, 2.4);stroke-dasharray:var(--af-curve-dash, none)" />
        ${t.map((T,k)=>{if(k%M)return g;let _=b(k),S=y(T.temp);return f`
            ${this.calm?f`<g class="gi" transform="translate(${_-13},0) scale(1.08)" fill="none" stroke="currentColor" stroke-width="1.4"
              stroke-linecap="round" stroke-linejoin="round">${Os(Is[Pt(T.cond)])}</g>`:f`<g class="gi" transform="translate(${_-13},0)">${Qt(T.cond,null,26)}</g>`}
            ${T.pp>=30&&!n?f`<text class="tc" x=${_} y="46" text-anchor="middle">${U(T.pp,0)} %</text>`:g}
            <text class="t1" x=${_} y=${S-14} text-anchor="middle">${bt(T.temp,0,"\xB0")}</text>
            <circle cx=${_} cy=${S} r="3.5" fill="var(--af-bg)" stroke="var(--af-accent)" stroke-width="2" />
            <text class="t3" x=${_} y=${a-6} text-anchor="middle">${c("{h} Uhr",{h:T.t.getHours()})}</text>`})}
      </svg>`}get unit(){return Zt(this.hass,this.options.entity)?.attributes.temperature_unit}formed(t,e,a,n){let r=t==="layers"||t==="stars",o=jn(r?"table":t,e.length,a),l=e.filter((b,y)=>y%o===0),d=l.map(b=>b.temp),h=Math.min(...d),m=b=>(b-h)/Math.max(4,Math.max(...d)-h),u=this.unit,v=l.map((b,y)=>{let w=!r&&o===1&&y>0&&Pt(l[y-1].cond)===Pt(b.cond);return{hour:b.t.getHours(),temp:b.temp,pp:Math.max(...e.slice(y*o,(y+1)*o).map(x=>x.pp)),icon:w?g:this.small(b.cond),v:m(b.temp),w:m((l[y+1]??b).temp),tone:ve(b.temp,u)}});return t==="layers"?Gn(v,a,Math.min(n,300)):t==="stars"?Yn(v,a,Math.min(n,300)):Un(t,v,a)}renderRain(){let t=this.options,e=t.rain_sensor?this.hass?.states[t.rain_sensor]?.state==="on":!1,{title:a,sub:n,wet:r}=sr(this.hours().slice(0,Number(t.hours??12)),e,Number(t.threshold??40));return p`<div class="line" style="align-items:flex-start">
      <span style="font-size:30px;color:var(--af-accent)">${I(r?"rain":"sun")}</span>
      <div><div style="font-size: calc(24px * var(--af-fs, 1));color:var(--af-ink)">${a}</div><div style="font-size: calc(17px * var(--af-fs, 1));color:var(--af-ink-3);margin-top:6px">${n}</div></div>
    </div>`}renderDaily(t){let e=this.days().filter(v=>Lt(v.t)>=1).slice(0,t??(Number(this.options.days)||5)),a=p`<div class="label">${this.options.label??c("N\xE4chste Tage")}</div>`;if(!e.length)return a;let n=Math.min(...e.map(v=>v.lo)),r=Math.max(...e.map(v=>v.hi)),o=v=>(v-n)/(r-n||1)*100,l=e.map(v=>({name:Lt(v.t)===1?c("Morgen"):Je(v.t),icon:this.small(v.cond),pp:v.pp,lo:v.lo,hi:v.hi,a:o(v.lo),b:o(v.hi)})),d=this.size.w||this.offsetWidth,h=(this.size.h||this.offsetHeight)-40,m=wa("days",this.ctx,this.options.variant==="daily"?this.options.form:void 0),u=m==="columns"||m==="cells"||m==="fields"||m==="orbits";return t&&u&&(m="bars"),d&&(u&&(h<170||d/e.length<68)||m==="board"&&d<380)&&(m="bars"),this.options.variant==="daily"&&this.setAttribute("flow",m),m==="orbits"?p`${a}${Xn(l,d||668,Math.min(h>0?h:280,e.length*62))}`:p`${a}
      <div class="days f-${m}">
        ${l.map((v,b)=>p`<div class="day num" style="--a:${v.a}%;--b:${v.b}%;--k:${b/l.length}${m==="fields"?`;--th:${ve(v.hi,this.unit)};--tl:${ve(v.lo,this.unit)}`:""}">
            <span class="nm">${v.name}</span>
            ${v.icon}
            <span class="pp">${v.pp>=20?`${U(v.pp,0)} %`:""}</span>
            <span class="lo">${bt(v.lo,0,"\xB0")}</span>
            <span class="bar"><i></i></span>
            <span class="hi">${bt(v.hi,0,"\xB0")}</span>
          </div>`)}
      </div>`}};ui.styles=[vt,ri,Zn,q`
      :host([now="enso"]) {
        --enso: ${Bt(me)};
      }
      .now > .ic {
        font-size: 76px;
        color: var(--af-accent);
      }
      .now .temp {
        /* face-…: Material der großen Zahl (Fallblatt, Schild, Röhre) kommt vom Stil */
        box-sizing: border-box;
        width: fit-content;
        padding: var(--af-face-pad, 0);
        border-radius: var(--af-face-radius, 0);
        background: var(--af-face, none);
        box-shadow: var(--af-face-line, none);
        text-shadow: var(--af-face-shadow, var(--af-photo-shadow, var(--af-glow, none)));
        color: var(--af-face-ink, var(--af-lead, inherit));
        font-size: var(--af-face-size, 184px);
        line-height: 0.9;
        margin-top: 32px;
      }
      .now .cond {
        font-size: 32px;
        margin-top: 20px;
      }
      .now .range {
        font-size: calc(22px * var(--af-fs, 1));
        color: var(--af-ink-2);
        margin-top: 12px;
      }
      .now .meta {
        font-size: calc(18px * var(--af-fs, 1));
        color: var(--af-ink-3);
        margin-top: 28px;
        line-height: 1.75;
      }
      /* Stundenzeile ganz oder gar nicht: Passt sie nicht mehr unter den Rest (erstes Kind, bricht nie um), wandert
         sie in eine zweite Spalte rechts daneben – außerhalb der Karte, also abgeschnitten statt halb zu sehen */
      .card {
        flex-wrap: wrap;
        align-content: flex-start;
        column-gap: 100%;
      }
      .card > * {
        width: 100%;
      }
      .card .bigic svg.ic {
        stroke-width: calc(0.3px + var(--af-clock-weight, 300) * 0.0019px);
      }
      .card .bigic {
        font-size: 72px;
        color: var(--af-accent-text);
        margin-top: 26px;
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
      }
      .cardbox {
        height: 100%;
        container-type: size;
      }
      /* niedrige Kachel: Symbol, Temperatur und Text nebeneinander – nichts wird abgeschnitten */
      @container (max-height: 420px) {
        .card .bigic {
          margin-top: 12px;
          font-size: 48px;
        }
        .card .big {
          margin-top: 10px;
          font-size: clamp(44px, 26cqh, 104px);
        }
        .card .cond {
          margin-top: 10px;
          font-size: 24px;
        }
      }
      @container (max-height: 420px) and (min-width: 440px) {
        .card > div:first-child {
          flex: 1 0 auto;
          display: grid;
          grid-template: "l l l" auto "i b c" 1fr "i b s" 1fr / auto auto 1fr;
          column-gap: 28px;
          align-items: center;
        }
        .card .label {
          grid-area: l;
          margin-bottom: 14px;
        }
        .card .bigic {
          grid-area: i;
          margin: 0;
          font-size: clamp(48px, 24cqh, 92px);
        }
        .card .big {
          grid-area: b;
          margin: 0;
          font-size: clamp(56px, 32cqh, 120px);
        }
        .card .cond {
          grid-area: c;
          align-self: end;
          margin: 0;
        }
        .card .sub {
          grid-area: s;
          align-self: start;
        }
      }
      .mini {
        display: grid;
        grid-template-columns: repeat(4, 1fr);
        margin-top: auto;
        padding-top: 22px;
        border-top: 1px solid var(--af-line);
        text-align: center;
      }
      .mini .h {
        font-size: calc(16px * var(--af-fs, 1));
        color: var(--af-ink-3);
      }
      .mini .ic {
        font-size: 26px;
        color: var(--af-ink-2);
        margin: 10px auto;
        display: block;
      }
      .mini .v {
        font-size: calc(20px * var(--af-fs, 1));
      }
      @container (max-height: 420px) {
        .mini {
          padding-top: 12px;
        }
        .mini .ic {
          margin: 4px auto;
        }
      }
      svg.chart {
        display: block;
        overflow: visible;
        margin-top: 12px;
      }
      svg.chart text {
        font-family: var(--af-sans);
      }
      .wet {
        color: var(--af-cold);
      }
      .t1 {
        fill: var(--af-ink);
        font-size: calc(18px * var(--af-fs, 1));
      }
      .t3 {
        fill: var(--af-ink-3);
        font-size: calc(18px * var(--af-fs, 1));
      }
      .tc {
        fill: var(--af-cold);
        font-size: calc(16px * var(--af-fs, 1));
      }
      .gi {
        color: var(--af-ink-2);
      }
      .days {
        margin-top: 14px;
      }
      .day {
        display: grid;
        grid-template-columns: calc(100px * var(--af-fs, 1)) 30px calc(56px * var(--af-fs, 1)) calc(44px * var(--af-fs, 1)) 1fr calc(44px * var(--af-fs, 1));
        white-space: nowrap;
        align-items: center;
        column-gap: 12px;
        height: calc(50px * var(--af-dense, 1));
        border-top: 1px solid var(--af-line);
        font-size: calc(20px * var(--af-fs, 1));
      }
      .day .ic {
        font-size: 26px;
        color: var(--af-ink-2);
      }
      .pp {
        font-size: calc(16px * var(--af-fs, 1));
        color: var(--af-cold);
      }
      .lo {
        color: var(--af-ink-3);
        text-align: right;
      }
      /* Balken in der Handschrift des Stils: Höhe, Ecken, Füllung, auf Wunsch in Segmenten (Maske) */
      .bar {
        position: relative;
        height: var(--af-bar-h, 6px);
        border-radius: var(--af-bar-radius, 3px);
        background: var(--af-line);
        -webkit-mask-image: var(--af-bar-mask, none);
        mask-image: var(--af-bar-mask, none);
      }
      .bar i {
        position: absolute;
        top: 0;
        bottom: 0;
        left: var(--a);
        right: calc(100% - var(--b));
        border-radius: var(--af-bar-radius, 3px);
        background: var(--af-bar-fill, linear-gradient(90deg, var(--af-cold), var(--af-accent)));
      }
      /* kompakt: Symbol und Temperatur füllen die Kachel */
      :host([density="compact"]) {
        container-type: size;
      }
      .tiny {
        height: 100%;
        display: flex;
        flex-direction: column;
        justify-content: center;
        align-items: var(--af-align, flex-start);
      }
      .tiny .ic {
        font-size: min(76px, 26cqh);
        color: var(--af-accent);
      }
      .tiny .temp {
        font-size: min(184px, 56cqh, 48cqw);
        line-height: 0.9;
        margin-top: 6px;
      }
      /* ausführlich: jetzt links, die nächsten Tage rechts */
      .wide {
        display: grid;
        grid-template-columns: auto 1fr;
        column-gap: 56px;
      }
      .wide .temp {
        font-size: 128px;
      }
      .line {
        display: flex;
        align-items: center;
        gap: 12px;
        font-size: calc(21px * var(--af-fs, 1));
        color: var(--af-ink-2);
      }
      .line .ic {
        font-size: calc(24px * var(--af-fs, 1));
        color: var(--af-accent);
      }
    `,Qn,Jn];at("af-weather",ui);var cc={day:()=>import("./tiles-day-BK3SUXIR.js"),energy:()=>import("./tiles-energy-CQAVOEXM.js"),family:()=>import("./tiles-family-E65GA7CN.js"),house:()=>import("./tiles-house-TKMIYQE2.js"),media:()=>import("./tiles-media-WHCHGKXB.js"),places:()=>import("./tiles-places-HBGZ3AHF.js"),show:()=>import("./tiles-show-K7PI34XM.js")},Rt={clock:{tag:"af-clock",name:"Uhr",icon:"mdi:clock-outline",size:[6,2]},date:{tag:"af-date",name:"Datum",icon:"mdi:calendar-today",size:[6,1]},dayclock:{tag:"af-dayclock",name:"Tagesuhr (Wochentag und Tageszeit)",icon:"mdi:calendar-clock",size:[12,8]},text:{tag:"af-text",name:"Text & Vorlage",icon:"mdi:format-text",size:[4,1]},headline:{tag:"af-headline",name:"Schlagzeile",icon:"mdi:format-title",size:[12,5],pack:"media"},important:{tag:"af-important",name:"Das Wichtigste",icon:"mdi:star-outline",size:[8,1],pack:"day"},chart:{tag:"af-chart",name:"Verlauf",icon:"mdi:chart-line",size:[6,3],pack:"show"},gauge:{tag:"af-gauge",name:"Anzeige (Ring)",icon:"mdi:gauge",size:[3,3],pack:"show"},image:{tag:"af-image",name:"Bild",icon:"mdi:image-outline",size:[4,4],pack:"show"},weather:{tag:"af-weather",name:"Wetter",icon:"mdi:weather-partly-cloudy",size:[4,6]},value:{tag:"af-value",name:"Wert",icon:"mdi:numeric",size:[3,2]},rooms:{tag:"af-rooms",name:"R\xE4ume",icon:"mdi:home-thermometer-outline",size:[8,6]},status:{tag:"af-status",name:"Status",icon:"mdi:list-status",size:[4,6]},calendar:{tag:"af-calendar",name:"Kalender",icon:"mdi:calendar",size:[4,6]},infoline:{tag:"af-infoline",name:"Infozeile",icon:"mdi:dots-horizontal",size:[8,1]},camera:{tag:"af-camera",name:"Kamera",icon:"mdi:cctv",size:[6,4]},price:{tag:"af-price",name:"Strompreis",icon:"mdi:currency-eur",size:[8,6],pack:"energy"},power:{tag:"af-power",name:"Energie jetzt",icon:"mdi:solar-power",size:[6,4],pack:"energy"},energyflow:{tag:"af-energyflow",name:"Energiefluss",icon:"mdi:transmission-tower",size:[8,6],pack:"energy"},car:{tag:"af-car",name:"Auto",icon:"mdi:car-electric",size:[5,7],pack:"house"},persons:{tag:"af-persons",name:"Personen",icon:"mdi:account",size:[5,4],pack:"house"},vacuum:{tag:"af-vacuum",name:"Saugroboter",icon:"mdi:robot-vacuum",size:[6,4],pack:"house"},waste:{tag:"af-waste",name:"M\xFClltonnen",icon:"mdi:trash-can",size:[5,5],pack:"house"},activity:{tag:"af-activity",name:"Bewegung",icon:"mdi:motion-sensor",size:[7,1],pack:"house"},list:{tag:"af-list",name:"Werte-Liste",icon:"mdi:format-list-bulleted",size:[5,6],pack:"house"},warnings:{tag:"af-warnings",name:"Warnungen",icon:"mdi:alert",size:[6,3],pack:"house"},agenda:{tag:"af-agenda",name:"Termine",icon:"mdi:calendar",size:[6,6],pack:"house"},timetable:{tag:"af-timetable",name:"Stundenplan",icon:"mdi:school-outline",size:[6,6],pack:"family"},meals:{tag:"af-meals",name:"Essensplan",icon:"mdi:silverware-fork-knife",size:[6,6],pack:"family"},chores:{tag:"af-chores",name:"Aufgaben mit Sternen",icon:"mdi:star-check-outline",size:[6,6],pack:"family"},media:{tag:"af-media",name:"L\xE4uft gerade",icon:"mdi:music",size:[6,3],pack:"media"},playlists:{tag:"af-playlists",name:"Playlists",icon:"mdi:playlist-music",size:[12,4],pack:"media"},appliances:{tag:"af-appliances",name:"Ger\xE4te",icon:"mdi:washing-machine",size:[6,4],pack:"house"},batteries:{tag:"af-batteries",name:"Akkus",icon:"mdi:battery-heart-variant",size:[6,7],pack:"house"},beststart:{tag:"af-best-start",name:"Beste Startzeit",icon:"mdi:clock-start",size:[6,4],pack:"energy"},unusual:{tag:"af-unusual",name:"Heute ist etwas anders",icon:"mdi:chart-bell-curve",size:[8,5],pack:"energy"},consumers:{tag:"af-consumers",name:"Gr\xF6\xDFte Verbraucher",icon:"mdi:podium",size:[6,3],pack:"house"},covers:{tag:"af-covers",name:"Rolll\xE4den",icon:"mdi:window-shutter",size:[5,7],pack:"house"},summary:{tag:"af-summary",name:"KI-Zusammenfassung",icon:"mdi:creation-outline",size:[7,7],pack:"media"},pet:{tag:"af-pet",name:"Haustier",icon:"mdi:cat",size:[12,8],pack:"energy"},balance:{tag:"af-balance",name:"Tagesbilanz",icon:"mdi:chart-box-outline",size:[12,8],pack:"energy"},year:{tag:"af-year",name:"Unser Jahr als Bild",icon:"mdi:chart-timeline-variant-shimmer",size:[12,8],pack:"energy"},qr:{tag:"af-qr",name:"WLAN-QR-Code",icon:"mdi:qrcode",size:[6,7],pack:"energy"},job:{tag:"af-job",name:"Auftrag/Druck",icon:"mdi:printer-3d",size:[4,6],pack:"energy"},news:{tag:"af-news",name:"Nachrichten",icon:"mdi:newspaper-variant-outline",size:[12,7],pack:"media"},newsvideo:{tag:"af-newsvideo",name:"Video-Nachrichten",icon:"mdi:television-play",size:[12,6],pack:"media"},daily:{tag:"af-daily",name:"Tagesinhalt (Wikipedia, Zitat)",icon:"mdi:book-open-page-variant-outline",size:[12,8],pack:"media"},today:{tag:"af-today",name:"Tagesvorschau",icon:"mdi:calendar-today-outline",size:[12,7],pack:"day"},holidays:{tag:"af-holidays",name:"Feiertage & besondere Tage",icon:"mdi:calendar-star",size:[12,8],pack:"places"},timer:{tag:"af-timer",name:"Timer",icon:"mdi:timer-outline",size:[5,4],pack:"places"},board:{tag:"af-board",name:"Pinnwand",icon:"mdi:pin-outline",size:[5,4],pack:"places"},countdown:{tag:"af-countdown",name:"Countdown",icon:"mdi:calendar-clock",size:[4,4],pack:"places"},departures:{tag:"af-departures",name:"Abfahrten",icon:"mdi:train",size:[6,5],pack:"places"},notifications:{tag:"af-notifications",name:"Mitteilungen",icon:"mdi:bell-outline",size:[6,8],pack:"places"},doorlog:{tag:"af-doorlog",name:"Wer war an der T\xFCr?",icon:"mdi:doorbell-video",size:[5,6],pack:"places"},map:{tag:"af-map",name:"Karte (Personen und Fahrzeuge)",icon:"mdi:map-marker-radius",size:[6,6],pack:"places"},todo:{tag:"af-todo",name:"To-do- und Einkaufsliste",icon:"mdi:format-list-checks",size:[4,6],pack:"places"},commute:{tag:"af-commute",name:"Pendelzeit",icon:"mdi:car-clock",size:[5,3],pack:"places"},radar:{tag:"af-radar",name:"Regenradar",icon:"mdi:radar",size:[6,6],pack:"places"},sunlight:{tag:"af-sunlight",name:"Sonne & Tageslicht",icon:"mdi:weather-sunny",size:[12,8],pack:"places"},sky:{tag:"af-sky",name:"Sonne & Mond",icon:"mdi:weather-sunset",size:[8,2],pack:"places"},air:{tag:"af-air",name:"Pollen & Luft",icon:"mdi:flower-pollen",size:[4,5],pack:"places"},analog:{tag:"af-analog",name:"Analoge Uhr",icon:"mdi:clock-time-four-outline",size:[4,4]},wordclock:{tag:"af-wordclock",name:"Wortuhr",icon:"mdi:clock-digital",size:[8,8],pack:"show"},pixel:{tag:"af-pixel",name:"Pixel-Anzeige",icon:"mdi:dots-grid",size:[5,2],pack:"show"},hometiles:{tag:"af-hometiles",name:"Ger\xE4te-Kacheln",icon:"mdi:lightbulb-group",size:[6,3],pack:"places"},pills:{tag:"af-pills",name:"\xDCbersicht-Pillen",icon:"mdi:pill",size:[12,1],pack:"places"},card:{tag:"af-card",name:"HA-Karte",icon:"mdi:card-outline",size:[4,4]}},dc=1e4,vr=new Set,gi=new Map,Dt=new Map,br=s=>[...new Set(s.map(i=>Rt[i]?.pack))].filter(i=>!!i&&!vr.has(i)),yr=s=>!br(s).length,ct=async(s=Object.keys(Rt))=>{let i=t=>cc[t]().then(()=>(vr.add(t),void Dt.delete(t)),()=>{Dt.set(t,Date.now())}).finally(()=>gi.delete(t));await Promise.all(br(s).map(t=>(!gi.has(t)&&Date.now()-(Dt.get(t)??0)>dc&&gi.set(t,i(t)),gi.get(t))))},Jh=async()=>{for(let s of Dt.keys())Dt.set(s,0);return Dt.size&&await ct(Object.keys(Rt).filter(s=>Dt.has(Rt[s].pack))),Dt.size>0};var nt=s=>s.split(".")[0],za=["light","switch","cover","fan","climate","media_player","scene"],hc=new Set(["switch","media_player"]),ap=[...za,"script","vacuum"],pc=new Set(["shutter","blind","shade","curtain"]),vi=s=>String(s?.attributes.device_class??""),zt=s=>pc.has(vi(s)),Sa=s=>["","garage","gate","door"].includes(vi(s)),wr=s=>new Set(Object.keys(s.states).filter(i=>i.startsWith("cover.")&&vi(s.states[i])==="door").map(i=>s.entities?.[i]?.device_id??void 0).filter(Boolean)),sp=s=>{if(!s)return[];let i=wr(s);return Object.keys(s.states).filter(t=>t.startsWith("cover.")&&!s.entities?.[t]?.hidden&&!i.has(s.entities?.[t]?.device_id??void 0))},xr=(s,i)=>{let t=ti(s,i);if(t||nt(i)!=="scene")return t??void 0;let e=[s.states[i]?.attributes.entity_id??[]].flat(),a=new Set(e.map(n=>ti(s,n)??void 0));return a.size===1?[...a][0]:void 0},kr=(s,i)=>!!s&&nt(i)==="scene"&&new Set([s.states[i]?.attributes.entity_id??[]].flat().map(t=>ti(s,t)).filter(Boolean)).size>1,mc=[["film",/film|kino|movie|cin[ée]ma|bioscoop/i],["tv",/fernseh|\btv\b|t[ée]l[ée]vision|televisie/i],["power",/\b(all\w*|everything|tout\w*)\b.*(\b(aus|off|uit)\b|[ée]teint|[ée]teindre)|^(aus|off|uit)$/i],["food",/\bessen\b|(abend|mittag)essen|fr[üu]hst[üu]ck|dinner|lunch|breakfast|brunch|d[îi]ner|d[ée]jeuner|avondeten|ontbijt|\beten\b/i],["moon",/nacht|night|\bnuit|schlaf|sleep|sommeil|slapen|abend|evening|\bsoir|avond/i],["dawn",/morgen|morning|matin|ochtend|aufstehen|aufwachen|wake|r[ée]veil/i],["sun",/tageslicht|\btags?(\b|[üu]ber)|daylight|\bday\b|\bjour\b|\bdag\b|\bhell\b|bright|sonne|sunny|soleil/i],["food",/koch|cook|cuisin|koken/i],["music",/party|musik|music|musique|muziek|disco|f[êe]te|feest/i],["sofa",/gem[üu]tlich|entspann|relax|chill|cozy|cosy|couch|sofa|gezellig|d[ée]tente|wohnlich/i],["book",/lesen|lektüre|reading|\bread\b|lecture|lezen/i],["timer",/timer|nachlauf|minuten|minutes|minuterie|naloop/i],["reload",/abgleich|sync|reset|zur[üu]cksetz|neu ?start|restart/i],["door",/abwesen|verlassen|\bweg\b|\baway\b|leaving|absen[ct]|afwezig|vertrek/i],["home",/zu ?hause|heimkomm|ankommen|\bhome\b|maison|\bthuis\b/i],["person",/g[äa]ste|besuch|guests?\b|invit[ée]|gasten|visite/i],["shutter",/rolll?[äa]den|jalousie|blinds|shutters|volets|rolluik/i],["wind",/l[üu]ft(en|ung)|ventilat|a[ée]rer/i],["thermo",/heiz|heating|chauffage|verwarm|\bwarm/i],["bulb",/licht|lampe|leuchte|light|lamp|lumi[èe]re|verlichting/i]],$r=s=>mc.find(([,i])=>i.test(s))?.[0]??"sparkle",Ta=(s,i)=>{if(!s)return[];let t=wr(s);return Object.keys(s.states).filter(e=>{let a=s.entities?.[e];return za.includes(nt(e))&&xr(s,e)===i&&!a?.hidden&&!a?.entity_category&&!t.has(a?.device_id??void 0)}).sort((e,a)=>Y(s,e).localeCompare(Y(s,a)))},np=(s,i)=>{let t=Ta(s,i),e=r=>s.states[r],a=new Set(t.flatMap(r=>r.startsWith("light.")?[e(r).attributes.entity_id??[],e(r).attributes.lights??[]].flat():[])),n=t.filter(r=>hc.has(nt(r))?!0:r.startsWith("light.")?a.has(r)||a.has(Y(s,r)):r.startsWith("cover.")?t.some(l=>l!==r&&l.startsWith("cover.")&&!!s.entities?.[r]?.device_id&&s.entities[r].device_id===s.entities[l]?.device_id&&Y(s,r).startsWith(`${Y(s,l)} `))||Sa(e(r)):!1);return{id:i,name:s.areas?.[i]?.name??i,entities:t.filter(r=>!n.includes(r)),...n.length?{skip:n}:{}}},rp=s=>{let i=new Set(Object.keys(s?.states??{}).filter(t=>za.includes(nt(t))).map(t=>xr(s,t)));return Object.values(s?.areas??{}).filter(t=>i.has(t.area_id)&&Ta(s,t.area_id).length).map(t=>({id:t.area_id,name:t.name})).sort((t,e)=>t.name.localeCompare(e.name))},op=(s,i,t)=>{let e=new Set([...i.entities,...i.skip??[]]),a=Ta(s,i.id).filter(n=>nt(n)===nt(t)&&!e.has(n));return a.length===1?a[0]:void 0},ye=(s,i)=>s?.areas?.[i.id]?.name??i.name,fc=(s,i)=>{let t=l=>i.filter(d=>nt(d)===l).length,e=l=>vi(s?.states[l])==="awning",a=i.filter(e).length,n=i.filter(l=>nt(l)==="cover"&&s?.states[l]&&!e(l)&&!zt(s.states[l])),r=t("cover")-a-n.length,o=t("scene")+t("script");return[t("light")&&(t("light")===1?c("1 Lampe"):c("{n} Lampen",{n:t("light")})),t("switch")&&(t("switch")===1?c("1 Schalter"):c("{n} Schalter",{n:t("switch")})),r&&(r===1?c("1 Rollladen"):c("{n} Rolll\xE4den",{n:r})),a&&(a===1?c("1 Markise"):c("{n} Markisen",{n:a})),...n.map(l=>Y(s,l)),t("fan")&&(t("fan")===1?c("1 Ventilator"):c("{n} Ventilatoren",{n:t("fan")})),t("climate")&&(t("climate")===1?c("1 Heizung"):c("{n} Heizungen",{n:t("climate")})),t("media_player")&&c("Musik"),o&&(o===1?c("1 Szene"):c("{n} Szenen",{n:o})),t("vacuum")&&(t("vacuum")===1?c("1 Sauger"):c("{n} Sauger",{n:t("vacuum")}))].filter(Boolean).join(" \xB7 ")},Mr=(s,i)=>{let e=((a,n)=>i.filter(r=>nt(r)===a&&n.includes(s?.states[r]?.state??"")).length)("light",["on"]);return e?e===1?c("1 Lampe an"):c("{n} Lampen an",{n:e}):i.some(a=>a.startsWith("light."))?c("Licht aus"):fc(s,i)},zr=(s,i)=>{let t=i.filter(r=>s?.states[r]),e=r=>t.filter(o=>nt(o)===r),a=e("cover").filter(r=>zt(s.states[r]));return[{kind:"light",ids:e("light")},{kind:"switch",ids:e("switch")},{kind:"cover",ids:a},...e("cover").filter(r=>!a.includes(r)).map(r=>({kind:"cover",ids:[r]})),...e("fan").map(r=>({kind:"fan",ids:[r]})),...e("climate").map(r=>({kind:"climate",ids:[r]})),{kind:"media",ids:e("media_player")},...e("vacuum").map(r=>({kind:"vacuum",ids:[r]}))].filter(r=>r.ids.length)},qa=(s,i)=>i.filter(t=>lt(s?.states[t])),_a=(s,i,t={})=>i.length?{action:"perform",perform:s,data:{entity_id:i,...t}}:void 0,bi=s=>(s?.attributes.supported_color_modes??[]).some(i=>i!=="onoff"&&i!=="unknown"),yi=(s,i)=>{let t=i.map(e=>s?.states[e]).filter(e=>e?.state==="on"&&bi(e)&&typeof e.attributes.brightness=="number");return t.length?Math.max(1,Math.round(t.reduce((e,a)=>e+Number(a.attributes.brightness),0)/t.length/255*100)):void 0},Ca=(s,i,t)=>_a(t?"light.turn_on":"light.turn_off",qa(s,i)),Sr=(s,i,t)=>{let e=qa(s,i).filter(n=>bi(s.states[n])),a=e.filter(n=>s.states[n].state==="on");return _a("light.turn_on",a.length?a:e,{brightness_pct:t})},Tr=(s,i)=>[...new Set(i)].filter(t=>t.startsWith("light.")&&s?.states[t]?.state==="on"),uc=(s,i)=>{let t=s.states[i]?.attributes??{};if(Array.isArray(t.entity_id))return t.entity_id.filter(n=>n!==i&&s.states[n]);if(!Array.isArray(t.lights))return[];let e=Object.keys(s.states).filter(n=>n.startsWith("light.")&&n!==i),a=t.lights.map(n=>e.find(r=>s.states[r].attributes.friendly_name===n));return a.every(Boolean)?a:[]},qr=(s,i)=>{let t=new Map,e=new Set,a=n=>{if(e.has(n)||!s)return;e.add(n);let r=uc(s,n);if(r.length)return r.forEach(a);let o=s.states[n];if(o?.state!=="on")return;let l=typeof o.attributes.brightness=="number"?o.attributes.brightness:void 0;t.set(l,[...t.get(l)??[],n])};return i.forEach(a),[...t].map(([n,r])=>({action:"perform",perform:"light.turn_on",data:{entity_id:r,...n===void 0?{}:{brightness:n}}}))},St={pause:1,volume_set:4,prev:16,next:32,volume_step:1024,stop:4096,play:16384,grouping:524288},Tt=(s,i)=>!!(Number(s?.attributes.supported_features??0)&i),_r=(s,i)=>["playing","paused","on","buffering"].map(t=>i.find(e=>s?.states[e]?.state===t)).find(Boolean),gc={open:1,close:2,stop:8},Ea=(s,i,t)=>qa(s,i).filter(e=>Number(s.states[e].attributes.supported_features??0)&gc[t]),Cr=(s,i,t)=>_a(`cover.${t}_cover`,Ea(s,i,t)),wi=(s,i)=>i.reduce((t,e)=>{let a=s?.states[e],n=a?.attributes.current_position;return t+(typeof n=="number"?n:a?.state==="closed"?0:["opening","closing"].includes(a?.state??"")?50:100)},0)/(i.length||1),xi=(s,i=new Date().getHours())=>{let t=s?.states["sun.sun"]?.state;return t?t==="above_horizon":i>6&&i<20},ee=(s,i)=>i.some(t=>["opening","closing"].includes(s?.states[t]?.state??"")),Pa=(s,i,t)=>{let e=Math.max(.5,Number(s.attributes.target_temp_step)||.5),a=Math.round((i+t*e)/e)*e;return Math.min(Number(s.attributes.max_temp??30),Math.max(Number(s.attributes.min_temp??5),Math.round(a*10)/10))},Er=s=>{let i=s?.attributes.hvac_modes??[];return["heat","auto","heat_cool"].find(t=>i.includes(t))??i.find(t=>t!=="off")},vc={pause:4,dock:16,start:8192,area:16384},we=(s,i)=>!!(Number(s?.attributes.supported_features??0)&vc[i]),Pr=async(s,i)=>{if(!we(s.states[i],"area"))return;let t=await s.callWS({type:"config/entity_registry/get",entity_id:i}).catch(()=>{});if(t)return Object.entries(t.options?.vacuum?.area_mapping??{}).filter(([e,a])=>a.length&&s.areas?.[e]).map(([e])=>({id:e,name:s.areas[e].name})).sort((e,a)=>e.name.localeCompare(a.name))},bc=14*864e5,yc=6e4,Lr=s=>`ambiframe-used-${s??""}`,Ma=([s,i],t)=>s*.5**((t-i)/bc),Ar=s=>{try{return JSON.parse(rt(Lr(s))??"{}")??{}}catch{return{}}},Hr=(s,i,t=Date.now())=>{let e=Ar(s),a=i.filter(n=>!(t-(e[n]?.[1]??0)<yc));if(a.length){for(let n of a)e[n]=[(e[n]?Ma(e[n],t):0)+1,t];et(Lr(s),JSON.stringify(Object.fromEntries(Object.entries(e).filter(([,n])=>Ma(n,t)>.2))))}},Dr=(s,i=Date.now())=>{let t=Ar(s);return e=>{let a=Math.max(0,...e.map(n=>t[n]?Ma(t[n],i):0));return a<3?0:Math.floor(Math.log2(a))}},Rr=(s,i)=>!i||i.attributes.assumed_state?void 0:{"light.turn_on":["on"],"light.turn_off":["off"],"switch.turn_on":["on"],"switch.turn_off":["off"],"fan.turn_on":["on"],"fan.turn_off":["off"],"cover.open_cover":["opening","open"],"cover.close_cover":["closing","closed"],"vacuum.start":["cleaning","returning"],"vacuum.clean_area":["cleaning","returning"],"vacuum.return_to_base":["returning","docked"],"vacuum.pause":["paused","idle","docked"]}[s]?.includes(i.state);var wc={cutout:["Papierschnitt","Die Schnittkanten der Papierb\xF6gen ver\xE4ndern laufend ihre Form"],frames:["Feine Rahmen","Runde Rahmen gleiten ineinander, der Lichtpunkt wandert mit"],bamboo:["Bambusst\xE4be","Zwei Reihen Bambusst\xE4be schieben sich gegeneinander"],crescent:["Sichel","Eine schmale Sichel wandert um eine dunkle Scheibe"],panes:["Glasscheiben","Gro\xDFe runde Glasscheiben gleiten \xFCbereinander"],drops:["Glastropfen","Tropfen aus klarem Glas drehen und dehnen sich"],windows:["Fenster am Abend","In gro\xDFen Kacheln geht mal hier, mal dort das Licht an"],curtain:["Strahlenvorhang","Zwei Vorh\xE4nge aus Lichtf\xE4den ziehen gegeneinander"],glyphs:["Satzzeichen","Ein riesiges Satzzeichen gleitet durchs Bild, dann kommt das n\xE4chste"],dotwave:["Punktwelle","Eine Welle aus Leuchtpunkten r\xFCckt Spalte f\xFCr Spalte weiter"],horizon:["Neonraster","Das Raster l\xE4uft vom Horizont auf dich zu"],gauge:["Instrument","Gro\xDFe Teilungen drehen sich gegeneinander, davor ein Zeigerbogen"],voice:["Sprachwelle","Weiche B\xE4nder laufen durchs Bild und schwellen an"],switches:["Riesenschalter","Gro\xDFe Schalter legen sich bed\xE4chtig um"],border:["Laufender Rand","Ein einziger Streifen l\xE4uft rund um das Bild"],flaps:["Klappbl\xE4tter","Leere Fallbl\xE4tter klappen um, mal hier, mal dort"],discs:["Rollende Scheiben","Zwei Scheiben rollen am Rand entlang, die Linie wandert"],relief:["Relief","Runde Fl\xE4chen heben sich aus dem Grund und sinken wieder ein"],arches:["Tonb\xF6gen","B\xF6gen f\xE4chern sich auf und wieder zu"],weave:["Webkaro","L\xE4ngs- und Querstreifen wandern, das Karo webt sich immer neu"],gallery:["Bilderrahmen","Leere Rahmen ziehen vorbei wie an einer Museumswand"],fold:["Gefaltetes Papier","Die Fl\xE4chen zwischen den Knicken neigen sich"],misprint:["Zwei Druckfarben","Punktraster und Schraffur verschieben sich gegeneinander"],fan:["Goldf\xE4cher","Ein F\xE4cher aus Lamellen \xF6ffnet und schlie\xDFt sich"],log:["Programmzeilen","Zeilen r\xFCcken nach oben wie die Ausgabe eines alten Rechners"],toys:["Bunte Formen","Kreis, Stern und Welle purzeln langsam durchs Bild"],arrows:["Wegweiser","Gro\xDFe Pfeile r\xFCcken in Gehrichtung weiter"],columns:["Spalten","Balken wachsen und schrumpfen auf dem Raster"],knob:["Drehregler","Ein gro\xDFer Regler sucht seine Einstellung, der Zeiger l\xE4uft mit"],floors:["Etagenanzeige","Der Zeiger \xFCber der Aufzugt\xFCr wandert von Stockwerk zu Stockwerk"],storybook:["H\xFCgel und Himmel","Sonne und Mond ziehen \xFCber den Himmel, die H\xFCgel schieben sich gegeneinander"],sliding:["Schiebet\xFCren","Bahnen aus Milchglas gleiten voreinander"],planes:["Zwei Fl\xE4chen","Nur die Kante zwischen zwei Fl\xE4chen wandert"],tubes:["R\xF6hrenreihe","R\xF6hren am unteren Rand glimmen, jede in ihrem Takt"],enso:["Tuschekreis","Zwei Pinselstriche drehen sich, der Kreis \xF6ffnet und schlie\xDFt sich"],breath:["Atemringe","Dunkle Ringe atmen langsam ein und aus"],fields:["Farbfl\xE4chen","Die Grenzen zwischen gro\xDFen Farbfl\xE4chen wandern"],chart:["Sternkarte","Der Himmel dreht sich um seinen Pol, Wandelsterne ziehen auf ihren Bahnen"],network:["Verbundenes Zuhause","Signale wandern auf feinen Leitungen von Punkt zu Punkt"],garland:["Lichterkette","Die L\xE4mpchen am oberen Rand glimmen im Wechsel"],sparks:["Goldstrahlen","Haarfeine Strahlenkr\xE4nze gehen auf und verblassen"],heartlines:["Herzlinien","Herzen aus feinen Linien wachsen auseinander heraus"],eggs:["Bunte Eier","Bemalte Eier wippen am unteren Rand"],bats:["Flederm\xE4use","Vor einem blassen Mond ziehen hin und wieder Flederm\xE4use vorbei"],petals:["Bl\xFCtenkranz","Kr\xE4nze aus Bl\xFCtenbl\xE4ttern drehen sich gegeneinander"],parasol:["Sonnenschirm","Ein Sonnenschirm dreht sich, von oben gesehen"],lanterns:["Laternen","Laternen aus Papier pendeln an langen Schn\xFCren"],crystal:["Kristall","Ein Stern aus feinen Linien dreht sich, innen l\xE4uft er zur\xFCck"]},dp=[["Papier, Stoff und Glas",["cutout","fold","weave","misprint","panes","drops","sliding","relief"]],["Formen und Fl\xE4chen",["discs","arches","toys","columns","planes","fields","frames","crescent","gallery","glyphs"]],["Natur und Himmel",["storybook","chart","bamboo","enso","petals","crystal","curtain","breath"]],["Technik und Anzeigen",["gauge","knob","floors","switches","flaps","dotwave","horizon","log","tubes","voice","network","arrows","border","windows","fan"]],["Zu besonderen Zeiten",["garland","sparks","heartlines","eggs","bats","parasol","lanterns"]]],xc={signature:"frames",ruhig:"bamboo",klar:"crescent",glass:"panes",daheim:"windows",aurora:"curtain",editorial:"glyphs",pixel:"dotwave",arcade:"horizon",cockpit:"gauge",axel:"voice",wohnapp:"switches",klartext:"border",fallblatt:"flaps",bauhaus:"discs",softui:"relief",boho:"arches",landhaus:"weave",galerie:"gallery",papier:"fold",analog:"misprint",artdeco:"fan",terminal:"log",verspielt:"toys",leitsystem:"arrows",swiss:"columns",rams:"knob",lobby:"floors",bilderbuch:"storybook",hemma:"sliding",hemma_schlicht:"planes",roehre:"tubes",japandi:"enso",liquid:"drops",nachtwache:"breath",farbfeld:"fields",papierschnitt:"cutout",sternkarte:"chart",ha_theme:"network","saison-weihnachten":"garland","saison-silvester":"sparks","saison-valentin":"heartlines","saison-ostern":"eggs","saison-halloween":"bats","saison-fruehling":"petals","saison-sommer":"parasol","saison-herbst":"lanterns","saison-winter":"crystal"},Or=(s="")=>s==="saisonal"?je(new Date):dn[s]??s,Fr=s=>xc[Or(s)],La=s=>!!s&&s in wc,kc=new Set(["papierschnitt","sternkarte","bilderbuch","bauhaus","boho","landhaus","artdeco"]),Ir=s=>kc.has(Or(s));var Nr=Symbol.for(""),$c=s=>{if(s?.r===Nr)return s?._$litStatic$},Wr=s=>({_$litStatic$:s,r:Nr});var Br=new Map,Aa=s=>(i,...t)=>{let e=t.length,a,n,r=[],o=[],l,d=0,h=!1;for(;d<e;){for(l=i[d];d<e&&(n=t[d],(a=$c(n))!==void 0);)l+=a+i[++d],h=!0;d!==e&&o.push(n),r.push(l),d++}if(d===e&&r.push(i[e]),h){let m=r.join("$$lit$$");(i=Br.get(m))===void 0&&(r.raw=r,Br.set(m,i=r)),t=o}return s(i,...t)},Vr=Aa(p),mp=Aa(f),fp=Aa(Ls);var Ha=[[[150,92]],[[96,74],[184,116]],[[56,66],[130,122],[204,84]],[[40,62],[98,112],[156,76],[214,126]],[[30,60],[80,108],[130,72],[180,124],[228,84]]],ki=s=>{let i=e=>1-Math.min(...e)/(Math.max(...e)||1)>.42?`rgb(${e.join(" ")})`:`color-mix(in srgb, rgb(${e.join(" ")}) 40%, var(--glow))`,t=Ha[Math.min(s.length,Ha.length)-1]??Ha[0];return p`<svg class="art lamps" viewBox="0 0 250 270" preserveAspectRatio="xMaxYMin meet" aria-hidden="true">
    ${t.map(([e,a],n)=>{let{on:r,rgb:o}=s[n]??{on:!1},l=o?.join("-")??"stil";return f`<g class="lamp ${r?"lit":""}" transform="translate(${e} ${a})" style=${o?`--lamp:${i(o)}`:""}>
        <defs>
          <linearGradient id=${`kegel-${l}`} x1="0" y1="0" x2="0" y2="1"><stop class="hell" offset="0" stop-opacity=".62" /><stop class="hell" offset="1" stop-opacity="0" /></linearGradient>
          <radialGradient id=${`schein-${l}`}><stop class="hell" offset="0" stop-opacity=".5" /><stop class="hell" offset="1" stop-opacity="0" /></radialGradient>
        </defs>
        <g class="light"><circle r="86" cy="10" fill=${`url(#schein-${l})`} /><path d="M-19 1H19L64 156H-64z" fill=${`url(#kegel-${l})`} /></g>
        <path class="ln" d="M0-140V-25M-24 0a24 25 0 0 1 48 0z" /><path class="bulb" d="M-8 1a8 7 0 0 0 16 0z" />
      </g>`})}
  </svg>`},$i=(s,i,t)=>p`<span class="art window ${i?"moving":""} ${t?"day":""}" style="--open:${s}" aria-hidden="true">
  <i class="sky"></i><i class="orb"></i><i class="hill"></i><i class="bar-v"></i><i class="slats"></i>
</span>`,Kr=(s,i)=>p`<svg class="art awning ${i?"day":""}" viewBox="0 0 170 190" style="--out:${s/100}" aria-hidden="true">
  <circle class="sun" cx="126" cy="42" r="17" /><path class="ln" d="M28 14V176M10 176H162" />
  <g class="cloth"><path class="tuch" d="M28 40L132 78V96L28 58z" /><path class="ln" d="M28 40L132 78V96M28 104L104 74" /></g>
</svg>`,jr=(s,i)=>p`<span class="art window gate ${i?"moving":""}" style="--open:${s}" aria-hidden="true"><i class="slats"></i></span>`,Mc=270,Ur=(s,i,t,e,a)=>{let n=h=>Math.min(1,Math.max(0,(h-s)/(i-s||1))),r=(h,m,u,v)=>{let b=(135+n(h)*Mc)*Math.PI/180;return f`<circle class=${u} cx=${(100+m*Math.cos(b)).toFixed(1)} cy=${(100+m*Math.sin(b)).toFixed(1)} r=${v} />`},o=e===void 0?0:Math.min(n(e),t===void 0?0:n(t)),l=e===void 0?0:Math.max(n(e),t===void 0?0:n(t)),d="M36.400 163.600A90 90 0 1 1 163.600 163.600";return p`<svg class="art arc ${a?"heats":""}" viewBox="0 0 200 178" aria-hidden="true">
    <path class="scale" d=${d} />
    ${e===void 0?g:f`<path class="way" d=${d} pathLength="100" stroke-dasharray="0 ${(o*100).toFixed(1)} ${((l-o)*100).toFixed(1)} 200" />`}
    ${t===void 0?g:r(t,90,"is",4)}${e===void 0?g:r(e,90,"goal",9)}
  </svg>`},Da=s=>p`<svg class="art fan ${s>0?"turns":""}" style="--turn:${(3.4-Math.min(1,s)*2.4).toFixed(2)}s" viewBox="-100 -100 200 200" aria-hidden="true">
  <g class="blades">${[0,90,180,270].map(i=>f`<path class="blade" transform="rotate(${i})" d="M-5-9C-20-34-30-72-14-88C6-100 44-88 46-70C46-48 18-28 7-7z" />`)}</g><circle class="hub" r="13" /><circle class="ln" r="21" />
</svg>`,Gr=s=>p`<svg class="art plug ${s?"lit":""}" viewBox="0 0 160 160" aria-hidden="true">
  <rect class="ln" x="14" y="14" width="132" height="132" rx="26" /><circle class="ring" cx="80" cy="80" r="45" /><circle class="hole" cx="62" cy="80" r="6" /><circle class="hole" cx="98" cy="80" r="6" />
</svg>`,Yr=s=>p`<svg class="art robot ${s?"busy":""}" viewBox="0 0 200 160" aria-hidden="true">
  <g class="bot"><path class="trail" d="M-600 70H100" /><circle class="body" cx="100" cy="70" r="46" /><path class="ln" d="M60 48a46 46 0 0 1 80 0" /><circle class="ln" cx="100" cy="70" r="15" /><circle class="eye" cx="100" cy="70" r="5" /></g>
</svg>`,Mi=q`
  .art {
    position: absolute;
    z-index: 0;
    pointer-events: none;
    color: var(--af-ink-3);
  }
  .art :is(.ln, .scale) {
    fill: none;
    stroke: currentColor;
    stroke-width: 1.6;
    stroke-linecap: round;
    stroke-linejoin: round;
  }

  /* Lampen */
  .lamps {
    overflow: visible;
    top: 0;
    right: 84px;
    height: 100%;
    width: 56%;
    --glow: var(--af-pendant, var(--af-sun, #ffc766));
  }
  /* eigener Verlauf je Lampe: Er erbt die Farbe von dort, wo er steht, nicht von dort, wo er gebraucht wird */
  .hell {
    stop-color: var(--lamp, var(--glow));
  }
  .lamp .light {
    opacity: 0;
    transition: opacity 0.7s var(--af-ease, ease);
  }
  .lamp.lit .light {
    /* auch schwaches Licht ist zu sehen */
    opacity: calc(0.22 + var(--v, 1) * 0.78);
  }
  .lamp .ln {
    fill: var(--shade);
  }
  .lamp.lit .ln {
    color: var(--af-ink-2);
  }
  .bulb {
    fill: var(--af-ink-3);
    opacity: 0.5;
  }
  .lamp.lit .bulb {
    fill: var(--lamp, var(--glow));
    opacity: 1;
  }

  /* Fenster */
  .window {
    /* Stile in einer Farbe (Nachtwache, E-Ink) ziehen Himmel und Cover mit */
    filter: var(--af-bin-filter, var(--af-night-dim, none));
    inset: 94px 100px 24px 24px;
    box-sizing: border-box;
    overflow: hidden;
    border: 1.6px solid currentColor;
    border-radius: min(var(--af-card-radius, 10px), 14px);
  }
  .window i {
    position: absolute;
    inset: 0;
  }
  .sky {
    background: linear-gradient(color-mix(in srgb, #1b2a47 80%, var(--af-bg)), color-mix(in srgb, #46587c 76%, var(--af-bg)));
  }
  .day .sky {
    background: linear-gradient(color-mix(in srgb, #9cc1da 84%, var(--af-bg)), color-mix(in srgb, #f2e2c6 84%, var(--af-bg)));
  }
  .window .orb {
    inset: 16% 14% auto auto;
    width: 30px;
    aspect-ratio: 1;
    border-radius: 50%;
    background: #e6ebf5;
  }
  .day .orb {
    background: #fff4d6;
  }
  .window .hill {
    inset: 70% -20% -50% -45%;
    border-radius: 50% 50% 0 0;
    background: color-mix(in srgb, #1a2438 80%, var(--af-bg));
  }
  .day .hill {
    background: color-mix(in srgb, #93a58c 80%, var(--af-bg));
  }
  .window .bar-v {
    inset: 0 auto 0 50%;
    width: 1.6px;
    background: currentColor;
  }
  .window .slats {
    background:
      repeating-linear-gradient(transparent 0 12px, color-mix(in srgb, var(--af-ink) 26%, transparent) 12px 14px),
      var(--shade);
    border-bottom: 4px solid color-mix(in srgb, var(--af-ink) 44%, var(--af-bg));
    box-sizing: border-box;
    transform: translateY(calc(var(--open) * -1%));
    transition: transform 1.6s var(--af-ease, ease);
  }
  .window.moving .slats {
    animation: fahrt 1.1s linear infinite;
  }
  @keyframes fahrt {
    to {
      background-position: 0 14px, 0 0;
    }
  }
  .gate {
    background: var(--af-ink-3);
  }

  /* Markise */
  .awning {
    inset: 78px 96px 16px 20px;
    width: calc(100% - 116px);
    height: calc(100% - 94px);
  }
  .awning .sun {
    fill: var(--af-sun, #ffc766);
    opacity: 0.25;
  }
  .awning.day .sun {
    opacity: 0.9;
  }
  .cloth {
    transform-origin: 28px 40px;
    transform: scaleX(max(0.12, var(--out)));
    transition: transform 1.6s var(--af-ease, ease);
  }
  .tuch {
    fill: var(--go);
    opacity: 0.7;
  }

  /* Heizung */
  .arc {
    inset: 0;
    margin: auto;
    width: 100%;
    height: 100%;
    overflow: visible;
  }
  .arc .scale {
    stroke-width: 3;
    opacity: 0.55;
  }
  .way {
    fill: none;
    stroke: var(--go);
    stroke-width: 5;
    transition: stroke-dasharray 0.5s var(--af-ease, ease);
  }
  .arc .is {
    fill: var(--af-ink-2);
  }
  .arc .goal {
    fill: var(--go);
    stroke: var(--shade);
    stroke-width: 3;
  }
  .heats .way {
    animation: glut 3.2s ease-in-out infinite;
  }
  @keyframes glut {
    50% {
      opacity: 0.45;
    }
  }

  /* Ventilator */
  .fan {
    top: 50%;
    right: -58px;
    height: min(116%, 340px);
    translate: 0 -50%;
  }
  .blade {
    fill: color-mix(in srgb, var(--af-ink) 9%, transparent);
    stroke: color-mix(in srgb, var(--af-ink) 22%, transparent);
    stroke-width: 1.4;
  }
  .turns .blade {
    fill: color-mix(in srgb, var(--go) 26%, transparent);
    stroke: color-mix(in srgb, var(--go) 55%, transparent);
  }
  .turns .blades {
    animation: dreh var(--turn) linear infinite;
  }
  @keyframes dreh {
    to {
      transform: rotate(360deg);
    }
  }
  .hub {
    fill: currentColor;
  }

  /* Steckdose */
  .plug {
    right: 24px;
    bottom: 24px;
    height: min(46%, 150px);
  }
  .plug .ring {
    fill: var(--shade);
    stroke: currentColor;
    stroke-width: 1.6;
    transition: stroke 0.4s;
  }
  .plug.lit .ring {
    stroke: var(--go);
    stroke-width: 5;
  }
  .hole {
    fill: currentColor;
  }

  /* Sauger */
  .robot {
    right: 30px;
    top: 50%;
    height: min(62%, 190px);
    translate: 0 -58%;
    overflow: visible;
  }
  .trail {
    fill: none;
    stroke: var(--go);
    stroke-width: 74;
    opacity: 0;
  }
  .busy .trail {
    opacity: 0.12;
  }
  .bot .body {
    fill: var(--shade);
    stroke: currentColor;
    stroke-width: 1.6;
  }
  .eye {
    fill: currentColor;
  }
  .busy .eye {
    fill: var(--go);
  }
  .busy .bot {
    animation: runde 7s ease-in-out infinite alternate;
  }
  @keyframes runde {
    from {
      transform: translateX(-34px);
    }
    to {
      transform: translateX(34px);
    }
  }
  :host([calm]) .art,
  :host([calm]) .art * {
    animation: none;
    transition: none;
  }
  @media (prefers-reduced-motion: reduce) {
    .art,
    .art * {
      animation: none !important;
      transition: none !important;
    }
  }
`;var Xr=8e3,zc=4e3,Zr=3e4,Qr=2e4,Ra=10,Sc=2e3,Jr=["light","climate","cover","media","fan","switch","vacuum"],zi={light:1.45,media:1.45},Tc=(s,i=!1)=>{let t=[];if(i)for(let e of s){let a=t.at(-1);a?.length===1&&!zi[e]&&!zi[a[0]]?a.push(e):t.push([e])}else{let e=Math.ceil(s.length/3);for(let a=0,n=0;a<e;a++){let r=Math.ceil((s.length-n)/(e-a));t.push(s.slice(n,n+=r))}}return t.map((e,a)=>{let n=e.map((d,h)=>zi[d]??(e.length===2&&!i&&a%2&&h===1&&!zi[e[0]]?1.45:1)),r=n.reduce((d,h)=>d+h,0),o=n.map(d=>Math.round(d/r*24)),l=n.indexOf(Math.max(...n));return o[l]+=24-o.reduce((d,h)=>d+h,0),o})},qc=(s,i=!1,t=!1)=>Math.ceil(s/Math.ceil(s/(i||t?4:7))),_c={cleaning:"saugt",docked:"an der Station",returning:"f\xE4hrt zur Station",paused:"pausiert",idle:"wartet",error:"Fehler"},xe=class extends st{constructor(){super(...arguments);this.entities=[];this.room="";this.night=!1;this.portrait=!1;this.all=!1;this.open="";this.own=new Map;this.sent=new Map;this.timers=new Set;this.areas=new Map;this.picked=[];this.rank=()=>0;this.width=[]}willUpdate(){let t=this.entities.join();if(t===this.rankFor)return;this.rankFor=t;let{config:e,displayId:a}=this.ctx??{};this.rank=e?.displays.find(n=>n.id===a)?.touch_order==="used"?Dr(a):()=>0}often(t){return[...t].sort((e,a)=>this.rank([a])-this.rank([e]))}disconnectedCallback(){super.disconnectedCallback(),this.timers.forEach(clearTimeout)}later(t){let e=window.setTimeout(()=>(this.timers.delete(e),this.requestUpdate()),t+50);return this.timers.add(e),e}send(t,e){if(!t||(this.dispatchEvent(new CustomEvent("af-action",{detail:{action:e?{...t,confirm:e}:t,quiet:!0},bubbles:!0,composed:!0})),this.ctx?.preview))return;let a=[t.data?.entity_id??t.entity??[]].flat();if(Hr(this.ctx?.displayId,a),!e){for(let n of t.data?.entity_id??[])this.sent.set(n,{perform:t.perform,at:Date.now()});this.later(Xr)}}silent(t){return t.filter(e=>{let a=this.sent.get(e);return a?Rr(a.perform,this.hass?.states[e])!==!1?(this.sent.delete(e),!1):Date.now()-a.at>=Xr:!1})}trust(t,e,a=zc){if(this.ctx?.preview)return;let n=this.own.get(t);n&&(clearTimeout(n.timer),this.timers.delete(n.timer)),this.own.set(t,{v:e,until:Date.now()+a,timer:this.later(a)}),this.requestUpdate()}trusted(t){let e=this.own.get(t);return e&&Date.now()<e.until?e.v:void 0}short(t){let e=Y(this.hass,t);return(this.room&&e.toLowerCase().startsWith(`${this.room.toLowerCase()} `)?e.slice(this.room.length+1).trim():"")||e}called(t,e,a){let n=this.short(t);return!a&&e&&n.toLowerCase()===this.room?.toLowerCase()?e:n}btn(t,e,a,n={}){return p`<button class="${n.on?"on":""} ${n.text?"wide":""}" ?disabled=${!!n.off} aria-label=${e} @click=${a}>${I(t)}${n.text?p`<span>${e}</span>`:g}</button>`}slider(t){let e=a=>Number(a.target.value);return p`<span class="slide" style="--v:${t.fill}"><i class="bar"><i></i></i>
      <input type="range" min=${t.min} max=${t.max} step="1" aria-label=${t.label} aria-valuetext=${t.text??g} ?disabled=${!!t.off} .value=${String(t.value)}
        @input=${a=>{[".slide",".row"].forEach(n=>a.target.closest(n).style.setProperty("--v",String(e(a)/t.max))),t.hold(e(a))}}
        @change=${a=>t.go(e(a))} /></span>`}power(t,e,a,n){return p`<span class="pow" role="group" aria-label=${t}>${this.btn("power",e?c("Aus"):c("An"),()=>n(!e),{on:e,off:!a})}</span>`}line(t,e,a,n,r,o,l,d,h={}){let m=`${t.kind}:${t.ids[0]}`,u=!d&&(t.ids.length>1||!!h.extra),v=this.silent(t.ids),b=v.length?v.length===t.ids.length?c("reagiert nicht"):c("{names}: reagiert nicht",{names:v.map(w=>this.short(w)).join(", ")}):"",y=p`${d?p`<span class="sym ${r?"on":""}">${I(a)}</span>`:g}
      <span class="tx"><b>${e}${u?p`<span class="chev ${this.open===m?"up":""}">${I("forward")}</span>`:g}</b><small class=${b?"bad":""} role=${b?"status":g}>${b||n}</small></span>`;return p`<div class="row ${d?"sub":"tile"} ${r?"active":""}" data-kind=${t.kind} style=${`${d?"":`grid-column:span ${this.width.shift()??24};`}--v:${h.v??0}`}>
        ${d?g:h.art??g}
        ${u?p`<button class="head" aria-expanded=${this.open===m?"true":"false"} aria-label=${`${e}: ${h.extra?.label??c("einzeln")}`} @click=${()=>this.unfold(m)}>${y}</button>`:p`<div class="head">${y}</div>`}
        ${o===g?g:p`<div class="keys side">${o}</div>`}
        ${!d&&h.big?p`<div class="big num">${h.big}</div>`:g}
        ${h.below??g}
        ${l===g?g:p`<div class="keys main">${l}</div>`}
      </div>
      ${u&&this.open===m?p`<div class="subs">${h.extra?.body??this.each(t)}</div>`:g}`}unfold(t){this.open=this.open===t?"":t,this.picked=[]}each(t){return this.often(t.ids).map(e=>this.row({kind:t.kind,ids:[e]},!0))}light(t,e){let a=t.ids.map(b=>this.hass.states[b]),n=a.filter(b=>b.state==="on").length,r=a.filter(lt).length,o=t.ids.length===1,l=t.ids.join(),d=this.trusted(l)??yi(this.hass,t.ids),h=b=>{this.trust(l,b),this.send(Sr(this.hass,t.ids,b))},m=b=>h(Math.min(100,Math.max(1,Math.round(((d??0)+b*Ra)/Ra)*Ra))),u=r?n?[o?c("an"):n===t.ids.length?c("alle an"):c("{on} von {n} an",{on:n,n:t.ids.length}),d&&e?`${d} %`:""].filter(Boolean).join(" \xB7 "):c("aus"):c("nicht erreichbar"),v=a.some(b=>lt(b)&&bi(b));return this.line(t,o?this.called(t.ids[0],c("Licht"),e):c("Licht"),"bulb",u,n>0,this.power(c("Licht"),n>0,r>0,b=>this.send(Ca(this.hass,t.ids,b))),v?p`<span class="dim">${this.btn("minus",c("Dunkler"),()=>m(-1),{off:!n})}
            ${this.slider({min:1,max:100,value:n?d??100:1,fill:n?(d??100)/100:0,label:c("Helligkeit"),hold:b=>this.trust(l,b,Zr),go:h})}
            ${this.btn("plus",c("Heller"),()=>m(1))}</span>`:g,e,{extra:o||!n||n>=r?void 0:{label:c("einzeln"),body:p`<div class="scenes"><button @click=${()=>this.send(Ca(this.hass,t.ids,!0))}>${I("bulb")}<span>${c("Alle an")}</span></button></div>${this.each(t)}`},v:n?(d??100)/100:0,big:n&&v&&d?`${d} %`:void 0,art:ki(a.map(b=>({on:b.state==="on",rgb:b.attributes.rgb_color})))})}cover(t,e){let a=t.ids.map(x=>this.hass.states[x]),n=t.ids.length===1,r=a[0].attributes.device_class==="awning",o=a.filter(x=>x.state==="closed").length,l=a.filter(lt).length,d=n&&typeof a[0].attributes.current_position=="number"?a[0].attributes.current_position:void 0,h=r?c("eingefahren"):c("zu"),m=l?ee(this.hass,t.ids)?c("f\xE4hrt \u2026"):n?o?h:d!==void 0&&d<98?`${d} % ${r?c("ausgefahren"):c("offen")}`:r?c("ausgefahren"):c("offen"):o===t.ids.length?c("alle zu"):o?c("{on} von {n} zu",{on:o,n:t.ids.length}):c("alle offen"):c("nicht erreichbar"),u=n&&Sa(a[0])?c("{name} \u2013 wirklich?",{name:this.short(t.ids[0])}):void 0,v=(x,M,T)=>Ea(this.hass,t.ids,x).length?this.btn(M,T,()=>this.send(Cr(this.hass,t.ids,x),x==="stop"?void 0:u),{text:!0}):g,b=wi(this.hass,t.ids),y=xi(this.hass),w=ee(this.hass,t.ids);return this.line(t,n?this.called(t.ids[0],r?c("Markise"):zt(a[0])?c("Rollladen"):"",e):c("Rolll\xE4den"),r?o?"awning":"awning_out":zt(a[0])?"shutter":"door",m,o<t.ids.length&&l>0,g,p`${v("open",r?"awning_out":"shutter_open",r?c("Ausfahren"):c("Auf"))}${v("stop","stop",c("Stopp"))}${v("close",r?"awning":"shutter",r?c("Einfahren"):c("Zu"))}`,e,{art:r?Kr(b,y):zt(a[0])?$i(b,w,y):jr(b,w)})}climate(t,e){let a=t.ids[0],n=this.hass.states[a],r=this.trusted(a)??(typeof n.attributes.temperature=="number"?n.attributes.temperature:void 0),o=n.attributes.current_temperature,l=typeof o=="number"?c("gerade {temp}\xB0",{temp:U(o,1)}):"",d=n.state==="off",h=Er(n),m=A=>{let X=Pa(n,r,A);this.trust(a,X,Qr),this.send({action:"perform",perform:"climate.set_temperature",data:{entity_id:[a],temperature:X}})},{target_temp_low:u,target_temp_high:v}=n.attributes,b=r===void 0&&typeof u=="number"&&typeof v=="number"?[this.trusted(`${a}:0`)??u,this.trusted(`${a}:1`)??v]:void 0,y=(A,X)=>{let G=[...b];G[A]=Pa(n,G[A],X),!(G[0]>=G[1])&&(G.forEach((ot,J)=>this.trust(`${a}:${J}`,ot,Qr)),this.send({action:"perform",perform:"climate.set_temperature",data:{entity_id:[a],target_temp_low:G[0],target_temp_high:G[1]}}))},w=(A,X)=>p`<span class="dim" role="group" aria-label=${X}>${this.btn("minus",`${X}: ${c("K\xE4lter")}`,()=>y(A,-1))}<span class="val"><small>${X}</small><span class="temp num">${U(b[A],1)}°</span></span>${this.btn("plus",`${X}: ${c("W\xE4rmer")}`,()=>y(A,1))}</span>`,x=Tt(n,16)?n.attributes.preset_modes??[]:[],M=n.attributes.preset_mode,T=A=>A==="none"?c("Keine"):this.hass.formatEntityAttributeValue?.(n,"preset_mode",A)||A,k=x.length>1&&lt(n)?{label:c("Voreinstellung"),body:p`<div class="scenes presets" role="group" aria-label=${c("Voreinstellung")}>${x.map(A=>p`<button class=${A===M?"on":""} aria-pressed=${A===M?"true":"false"} @click=${()=>this.send({action:"perform",perform:"climate.set_preset_mode",data:{entity_id:[a],preset_mode:A}})}>${T(A)}</button>`)}</div>`}:void 0,_=A=>this.send({action:"perform",perform:"climate.set_hvac_mode",data:{entity_id:[a],hvac_mode:A}}),S=lt(n),O=S?d?h?this.btn("power",c("Einschalten"),()=>_(h)):g:(n.attributes.hvac_modes??[]).includes("off")?this.btn("power",c("Aus"),()=>_("off"),{on:!0}):g:g,K=!S||d?g:r!==void 0?p`<span class="dim">${this.btn("minus",c("K\xE4lter"),()=>m(-1))}<span class="temp num">${U(r,1)}°</span>${this.btn("plus",c("W\xE4rmer"),()=>m(1))}</span>`:b?p`<span class="limits">${w(0,c("Heizen ab"))}${w(1,c("K\xFChlen ab"))}</span>`:g,N=lt(n)?[d?c("aus"):n.attributes.hvac_action==="heating"?c("heizt"):n.attributes.hvac_action==="cooling"?c("k\xFChlt"):"",l,k&&M&&!["none","home"].includes(M)?T(M):""].filter(Boolean).join(" \xB7 "):c("nicht erreichbar");return this.line(t,this.called(a,c("Heizung"),!1),"thermo",N,["heating","cooling"].includes(String(n.attributes.hvac_action)),O,K,e,{extra:k,art:b?g:Ur(Number(n.attributes.min_temp??5),Number(n.attributes.max_temp??30),typeof o=="number"?o:void 0,S&&!d?r:void 0,n.attributes.hvac_action==="heating")})}vacuum(t,e){let a=t.ids[0],n=this.hass.states[a],r=(x,M={})=>this.send({action:"perform",perform:`vacuum.${x}`,data:{entity_id:[a],...M}});!e&&!this.areas.has(a)&&(this.areas.set(a,void 0),Pr(this.hass,a).then(x=>(this.areas.set(a,x),this.requestUpdate())));let o=lt(n)?this.areas.get(a)??[]:[],l=`vacuum:${a}`,d=n.state==="cleaning",h=n.state==="docked"||n.state==="returning",m=lt(n)?p`${d?we(n,"pause")?this.btn("pause",c("Pause"),()=>r("pause"),{text:!0}):g:we(n,"start")?this.btn("play",n.state==="paused"?c("Weiter"):c("Saugen"),()=>r("start"),{text:!0}):g}
        ${we(n,"dock")&&!h?this.btn("home",c("Zur Station"),()=>r("return_to_base"),{text:!0}):g}`:g,u=o.length?this.btn("grid",c("R\xE4ume"),()=>this.unfold(l),{text:!0,on:this.open===l}):g,v=_c[n.state],b=o.filter(x=>this.picked.includes(x.id)),y=x=>{this.picked=this.picked.includes(x)?this.picked.filter(M=>M!==x):[...this.picked,x],this.requestUpdate()},w=o.length?{label:c("R\xE4ume"),body:p`<div class="scenes presets" role="group" aria-label=${c("R\xE4ume")}>${o.map(x=>p`<button class=${this.picked.includes(x.id)?"on":""} aria-pressed=${this.picked.includes(x.id)?"true":"false"} @click=${()=>y(x.id)}><span>${x.name}</span></button>`)}</div>
            <div class="scenes go"><button class=${b.length?"on":""} ?disabled=${!b.length} @click=${()=>{r("clean_area",{cleaning_area_id:this.picked.filter(x=>o.some(M=>M.id===x))}),this.picked=[],this.open=""}}>${I("robot")}<span>${b.length?b.length===1?c("{room} saugen",{room:b[0].name}):c("{n} R\xE4ume saugen",{n:b.length}):c("R\xE4ume antippen, dann saugen")}</span></button></div>`}:void 0;return this.line(t,this.short(a),"robot",lt(n)?v?c(v):n.state:c("nicht erreichbar"),d,u,m,e,{extra:w,below:this.ownKeys(a),art:Yr(d)})}onOff(t,e,a,n){let r=o=>this.send({action:"perform",perform:`${nt(t[0])}.turn_${o?"on":"off"}`,data:{entity_id:t}});return this.power(n,e,a,r)}switch(t,e){let a=t.ids.map(h=>this.hass.states[h]),n=a.filter(h=>h.state==="on").length,r=a.some(lt),o=t.ids.length===1,l=o?this.called(t.ids[0],c("Steckdose"),e):c("Schalter"),d=r?o?n?c("an"):c("aus"):n?c("{on} von {n} an",{on:n,n:t.ids.length}):c("alle aus"):c("nicht erreichbar");return this.line(t,l,"plug",d,n>0,o?this.onOff(t.ids,n>0,r,l):g,g,e,{art:Gr(n>0)})}helpers(t){let e=`${this.short(t).toLowerCase()} `;return this.entities.filter(a=>nt(a)==="script"&&this.hass?.states[a]&&this.short(a).toLowerCase().startsWith(e))}ownKeys(t){let e=this.helpers(t),a=this.short(t);return e.length?p`<div class="scenes own" role="group" aria-label=${a}>${e.map(n=>{let r=this.short(n).slice(a.length+1).trim();return this.sceneBtn(n,r.charAt(0).toUpperCase()+r.slice(1))})}</div>`:g}sceneBtn(t,e=this.short(t)){let a=this.hass.states[t],n=a.attributes.icon,r=nt(t)==="script"&&a.state==="on",o=()=>{let l=r&&Date.now()-Date.parse(a.last_changed)>Sc;this.send({action:"perform",perform:`${nt(t)}.turn_${l?"off":"on"}`,data:{entity_id:[t]}},!l&&kr(this.hass,t)?c("{name} \u2013 wirklich?",{name:this.short(t)}):void 0)};return p`<button class=${r?"on":""} aria-pressed=${nt(t)==="script"?String(r):g} @click=${o}>${n?Z(n):I($r(e))}<span>${e}</span></button>`}fan(t,e){let a=t.ids[0],n=this.hass.states[a],r=lt(n),o=this.short(a),l=this.called(a,c("Ventilator"),e),d=Number(n.attributes.percentage_step)||0,h=this.trusted(a)??(typeof n.attributes.percentage=="number"?n.attributes.percentage:void 0),m=y=>{this.trust(a,y),this.send(y?{action:"perform",perform:"fan.set_percentage",data:{entity_id:[a],percentage:y}}:{action:"perform",perform:"fan.turn_off",data:{entity_id:[a]}})},u=this.ownKeys(a);if(d>=10&&Tt(n,1)){let y=Math.round(100/d),w=n.state!=="on"&&this.trusted(a)===void 0?0:Math.round((h??0)/d),x=k=>Math.floor(Math.min(y,Math.max(0,k))*100/y),M=k=>m(x(k)),T=k=>k?c("Stufe {n}",{n:k}):c("aus");return this.line(t,l,"fan",r?w||n.state!=="on"||this.trusted(a)!==void 0?T(w):c("an"):c("nicht erreichbar"),r&&w>0,this.power(o,w>0,r,k=>k?M(1):m(0)),p`<span class="dim">${this.btn("minus",c("Langsamer"),()=>M(w-1),{off:!r||!w})}
          ${this.slider({min:0,max:y,value:w,fill:w/y,label:`${o}: ${c("Stufe")}`,text:T(w),off:!r,hold:k=>this.trust(a,x(k),Zr),go:M})}
          ${this.btn("plus",c("Schneller"),()=>M(w+1),{off:!r||w>=y})}</span>`,e,{below:u,art:Da(r?w/y:0)})}let v=n.state==="on",b=y=>m(Math.round(Math.min(100,Math.max(10,(h??0)+y*10))));return this.line(t,l,"fan",r?v?c("an"):c("aus"):c("nicht erreichbar"),v,this.onOff(t.ids,v,r,o),v&&h!==void 0&&Tt(n,1)?p`<span class="dim">${this.btn("minus",c("Langsamer"),()=>b(-1))}<span class="temp num">${Math.round(h)} %</span>${this.btn("plus",c("Schneller"),()=>b(1))}</span>`:g,e,{below:u,art:Da(v?(h??50)/100:0)})}media(t){let e=_r(this.hass,t.ids),a=e?this.hass.states[e]:void 0,n={kind:"media",ids:[e??t.ids[0]]};if(!e||!a)return this.line(n,c("Musik"),"music",c("nichts l\xE4uft"),!1,g,g,!1,{art:p`<span class="art cover">${ya(!1)}</span>`});let r=(b,y={})=>this.send({action:"perform",perform:`media_player.${b}`,entity:e,data:y}),o=a.state==="playing",l=this.trusted(e)??(typeof a.attributes.volume_level=="number"?Math.round(a.attributes.volume_level*100):void 0),d=b=>{if(l===void 0||!Tt(a,St.volume_set))return r(b>0?"volume_up":"volume_down");let y=Math.min(100,Math.max(0,l+b*3));this.trust(e,y),r("volume_set",{volume_level:y/100})},h=Tt(a,St.pause)?"media_pause":Tt(a,St.stop)?"media_stop":"",m=a.attributes.entity_picture,u=a.attributes.media_title||Y(this.hass,e),v=a.attributes.media_artist||(a.attributes.media_title?Y(this.hass,e):"");return this.line(n,u,"music",o||a.state==="on"?v||c("Musik"):[c("Pause"),v].filter(Boolean).join(" \xB7 "),o,o&&h?this.btn("pause",c("Pause"),()=>r(h),{on:!0}):a.state==="paused"&&Tt(a,St.play)?this.btn("play",c("Weiter"),()=>r("media_play")):g,Tt(a,St.volume_set|St.volume_step)?p`<span class="dim">${this.btn("minus",c("Leiser"),()=>d(-1))}<span class="temp num">${l===void 0?"":`${l} %`}</span>${this.btn("plus",c("Lauter"),()=>d(1))}</span>`:g,!1,{art:m?p`<span class="art haze" style="background-image:${Q(m)}"></span><span class="art cover" style="background-image:${Q(m)}"></span>`:p`<span class="art cover">${ya(o)}</span>`})}row(t,e=!1){return this[t.kind](t,e)}updated(){let t=getComputedStyle(this);this.toggleAttribute("ruled",t.getPropertyValue("--af-card").trim()==="transparent"&&/^0/.test(t.getPropertyValue("--af-card-border").trim()))}render(){let t=this.entities.filter(l=>["scene","script"].includes(nt(l))&&this.hass?.states[l]),e=zr(this.hass,this.entities),a=new Set(e.filter(l=>l.kind==="fan"||l.kind==="vacuum").flatMap(l=>this.helpers(l.ids[0])));t=this.often(t.filter(l=>!a.has(l)));let n=this.night&&!this.all?e.filter(l=>l.kind==="light"||l.kind==="cover"&&l.ids.every(d=>zt(this.hass.states[d]))):[],r=n.length>0&&(n.length<e.length||t.length>0);if(r&&([e,t]=[n,[]]),!e.length&&!t.length)return p`<p class="none">${c("Hier ist noch nichts ausgew\xE4hlt \u2013 im Studio unter Ger\xE4t \u2192 Was darf man hier?")}</p>`;e=[...e].sort((l,d)=>this.rank(d.ids)-this.rank(l.ids)||Jr.indexOf(l.kind)-Jr.indexOf(d.kind));let o=Tc(e.map(l=>l.kind),this.portrait);return this.width=o.flat(),this.toggleAttribute("calm",!!this.ctx?.still||this.night),p`${e.length?p`<div class="tiles" style="--rows:${o.length}">${e.map(l=>this.row(l))}</div>`:g}
      ${t.length?p`<div class="scenes ${this.portrait?"stack":""}" role="group" aria-label=${c("Szenen")} style="--c:${qc(t.length,this.portrait,t.some(l=>this.short(l).length>22))}">
            ${t.map(l=>this.sceneBtn(l))}
          </div>`:g}
      ${r?p`<button class="wide more" @click=${()=>this.all=!0}>${c("Alles zeigen")}</button>`:g}`}};xe.properties={hass:{attribute:!1},entities:{attribute:!1},room:{},ctx:{attribute:!1},night:{type:Boolean},portrait:{type:Boolean},all:{state:!0},open:{state:!0}},xe.styles=[Vs,Mi,q`
    :host {
      --go: var(--af-accent-text, var(--af-accent));
      --fill: var(--af-fill, var(--go));
      --fill-ink: var(--af-fill-ink, var(--af-bg));
      --r: min(var(--af-btn-radius, 30px), 30px);
      --key: color-mix(in srgb, var(--af-ink) 8%, transparent);
      /* Flächen in den Zeichnungen: der Grund, einen Hauch heller */
      --shade: color-mix(in srgb, var(--af-ink) 7%, var(--af-bg));
      /* Schrift der Steuerung: etwas kleiner als auf den Seiten, man steht davor */
      --cs: calc(var(--af-fs, 1) * 0.86);
      box-sizing: border-box;
      display: flex;
      flex-direction: column;
      gap: 16px;
      width: min(1320px, 100%);
      min-height: 100%;
      margin: 0 auto;
    }
    .tiles {
      flex: 1;
      display: grid;
      grid-template-columns: repeat(24, minmax(0, 1fr));
      /* auto: eine Kachel mit vielen Tasten wird höher, statt sie abzuschneiden */
      grid-auto-rows: minmax(auto, 1fr);
      grid-auto-flow: row dense;
      gap: 16px;
      /* wenige Geräte: große Kacheln, aber keine Wände – darüber bleibt der Hintergrund frei */
      max-height: calc(var(--rows) * 260px + 110px);
      margin-top: auto;
    }
    .tiles:has(.subs) {
      max-height: none;
      grid-auto-rows: auto;
    }
    .row {
      box-sizing: border-box;
      position: relative;
      min-width: 0;
      /* dieselbe Karte wie auf den Seiten; auf einem Foto liegt der Grund des Stils darunter */
      background:
        var(--af-card-art, none),
        linear-gradient(var(--af-card-tint, transparent), var(--af-card-tint, transparent)),
        linear-gradient(var(--af-card, var(--af-surface)), var(--af-card, var(--af-surface))),
        var(--af-under, transparent);
      border: var(--af-card-border, 1px solid var(--af-line));
      border-top: var(--af-card-rule, var(--af-card-border, 1px solid var(--af-line)));
      border-radius: min(var(--af-card-radius, 24px), 34px);
      box-shadow: var(--af-card-shadow, none);
      clip-path: var(--af-card-clip, none);
    }
    .tile {
      container-type: inline-size;
      display: grid;
      grid-template: auto 1fr auto auto / minmax(0, 1fr) auto;
      gap: 10px 14px;
      min-height: 210px;
      padding: 18px 20px;
      overflow: hidden;
      animation: auf 0.6s var(--af-ease, ease) backwards;
    }
    .tile:nth-child(2) {
      animation-delay: 0.05s;
    }
    .tile:nth-child(3) {
      animation-delay: 0.1s;
    }
    .tile:nth-child(n + 4) {
      animation-delay: 0.15s;
    }
    @keyframes auf {
      from {
        opacity: 0;
        transform: translateY(18px);
      }
    }
    .tile > :not(.art) {
      position: relative;
      z-index: 1;
    }
    .sub {
      display: grid;
      grid-template-columns: minmax(0, 1fr) auto;
      align-items: center;
      gap: 8px 18px;
      padding: 12px 22px;
      box-shadow: none;
    }
    .subs {
      grid-column: 1 / -1;
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(max(420px, 34%), 1fr));
      gap: 14px;
      align-content: start;
      position: relative;
      animation: auf 0.4s var(--af-ease, ease) backwards;
    }
    .subs > .scenes {
      grid-column: 1 / -1;
    }
    .head {
      min-width: 0;
      display: flex;
      align-items: center;
      gap: 16px;
      text-align: left;
      align-self: start;
    }
    .sub .head {
      align-self: center;
    }
    button.head {
      justify-content: flex-start;
      min-height: 50px;
      border: 0;
      padding: 0;
      background: none;
      box-shadow: none;
    }
    .sym {
      flex: none;
      width: 48px;
      height: 48px;
      display: grid;
      place-items: center;
      border-radius: var(--af-sym-radius, min(var(--af-btn-radius, 27px), 27px));
      position: relative;
      color: var(--af-ink-2);
      background: var(--af-sym-fill, var(--key));
    }
    .sym.on {
      color: var(--af-sym-ink, var(--fill-ink));
      background: var(--af-sym-fill, var(--fill));
    }
    /* gezeichneter Ring um das Symbol, wenn der Stil einen mitbringt (Ensō) */
    .sym::before {
      content: "";
      position: absolute;
      inset: -3px;
      background: currentColor;
      opacity: 0.35;
      -webkit-mask: var(--af-sym-ring, linear-gradient(transparent, transparent)) center / contain no-repeat;
      mask: var(--af-sym-ring, linear-gradient(transparent, transparent)) center / contain no-repeat;
    }
    .sym.on::before {
      opacity: 1;
    }
    .tx {
      min-width: 0;
      display: grid;
      gap: 2px;
    }
    .tx b {
      display: flex;
      align-items: center;
      gap: 8px;
      font-size: calc(25px * var(--cs));
      font-weight: 600;
      line-height: 1.2;
      overflow-wrap: anywhere;
    }
    .sub .tx b {
      font-size: calc(20px * var(--cs));
      font-weight: 500;
    }
    small {
      font-size: calc(18px * var(--cs));
      line-height: 1.25;
      color: var(--af-ink-2);
    }
    .tx small {
      display: -webkit-box;
      /* hohe Unterlängen (z. B. Art déco) nicht anschneiden */
      line-height: 1.4;
      padding-bottom: 3px;
      -webkit-line-clamp: 2;
      -webkit-box-orient: vertical;
      overflow: hidden;
    }
    small.bad {
      color: var(--af-alert, var(--go));
      font-weight: 600;
    }
    .chev {
      color: var(--af-ink-2);
      transition: transform 0.25s var(--af-ease, ease);
      transform: rotate(90deg);
    }
    .chev.up {
      transform: rotate(-90deg);
    }
    .big {
      grid-area: 2 / 1 / 3 / -1;
      align-self: end;
      font-family: var(--af-display, var(--af-sans));
      font-variation-settings: var(--af-display-axes, normal);
      font-weight: var(--af-clock-weight, 300);
      letter-spacing: var(--af-clock-track, 0);
      font-size: calc(68px * var(--cs));
      line-height: 1;
      color: var(--af-lead, inherit);
      text-shadow: var(--af-glow, none);
    }
    .keys {
      min-width: 0;
      display: flex;
      gap: 10px;
    }
    .keys.side {
      grid-area: 1 / 2;
      align-self: start;
    }
    .keys.main {
      grid-area: 4 / 1 / 5 / -1;
      align-items: center;
    }
    .own {
      grid-area: 3 / 1 / 4 / -1;
    }
    .sub .keys.side {
      grid-area: 1 / 2;
      align-self: center;
    }
    .sub .keys.main {
      grid-area: 2 / 1 / 3 / -1;
    }
    .pow {
      display: flex;
      gap: 10px;
    }
    .dim {
      flex: 1;
      min-width: 0;
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 14px;
    }

    /* Rollläden: Tasten übereinander – auf, Stopp, zu – wie am Wandschalter, daneben das Fenster */
    .tile[data-kind="cover"] .keys.main {
      grid-area: 1 / 2 / 5 / 3;
      flex-direction: column;
      align-items: stretch;
      width: 52px;
    }
    .tile[data-kind="cover"] .keys.main button {
      flex: 1;
      padding: 0;
    }
    .tile[data-kind="cover"] .keys.main button span {
      display: none;
    }
    .tile[data-kind="cover"] .window {
      position: relative;
      inset: auto;
      grid-area: 2 / 1 / 5 / 2;
      min-height: 90px;
    }
    /* Heizung: der Bogen um die Solltemperatur, die Tasten an seinen Enden */
    .tile[data-kind="climate"] .keys.main {
      position: static;
    }
    /* zwei Grenzen (Heizen und Kühlen): untereinander, ohne Bogen */
    .limits {
      flex: 1;
      display: grid;
      gap: 12px;
    }
    .tile[data-kind="climate"] .dim > button {
      z-index: 1;
    }
    .tile[data-kind="climate"] :is(.arc, .dim > .temp) {
      position: absolute;
      inset: 64px 74px 12px;
      width: calc(100% - 148px);
      height: calc(100% - 76px);
      margin: 0;
    }
    .tile[data-kind="climate"] .dim > .temp {
      display: grid;
      place-items: center;
      /* Mitte des Kreises, nicht des Bogens */
      padding-top: 18px;
      box-sizing: border-box;
      font-size: min(calc(54px * var(--cs)), 13cqi);
      pointer-events: none;
    }
    /* Musik: das Cover füllt die linke Seite, sein Licht die Kachel */
    .tile[data-kind="media"] {
      grid-template-columns: minmax(0, 1fr) auto;
      padding-left: calc(20px + 40%);
    }
    .cover {
      filter: var(--af-bin-filter, var(--af-night-dim, none));
      top: 0;
      left: 0;
      bottom: 0;
      width: 40%;
      background: center / cover no-repeat;
      display: grid;
      place-items: center;
    }
    .haze {
      inset: -40px;
      background: center / cover no-repeat;
      filter: blur(38px) saturate(1.2) var(--af-bin-filter, var(--af-night-dim, opacity(1)));
      opacity: 0.34;
    }

    button {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      gap: 10px;
      min-width: 52px;
      min-height: 50px;
      padding: 0;
      border-radius: var(--r);
      border: var(--af-card-border, 1px solid var(--af-line));
      background: var(--key);
      /* nur Soft UI setzt diese Töne: Dort stehen Tasten plastisch auf der Fläche */
      box-shadow: 4px 4px 9px var(--af-well-dark, transparent), -4px -4px 9px var(--af-well-light, transparent);
      color: var(--af-ink);
      font: inherit;
      font-size: calc(19px * var(--cs));
      cursor: pointer;
      -webkit-tap-highlight-color: transparent;
      transition: transform 0.2s var(--af-ease, ease), background 0.3s, color 0.3s;
    }
    button.wide,
    .scenes button {
      padding: 0 16px;
    }
    .sub .keys > button.wide {
      flex: 1 1 0;
      min-width: 0;
      padding: 0 14px;
    }
    button:active:not(.head) {
      transform: scale(0.94);
    }
    button:disabled {
      opacity: 0.4;
      cursor: default;
    }
    button:focus-visible,
    input:focus-visible {
      outline: 3px solid var(--go);
      outline-offset: 3px;
    }
    :is(button, .sym, .chev) :is(svg, ha-icon) {
      display: block;
      width: 24px;
      height: 24px;
      --mdc-icon-size: 24px;
      flex: none;
    }
    /* an: volle Farbe des Stils, die Schrift nimmt den Grund */
    .pow button.on,
    .side > button.on,
    .scenes button.on {
      background: var(--fill);
      color: var(--fill-ink);
      font-weight: 600;
    }
    /* Werte in den Ziffern des Stils, wie Uhr und Temperatur auf den Seiten */
    .temp {
      text-align: center;
      font-family: var(--af-display, var(--af-sans));
      font-variation-settings: var(--af-display-axes, normal);
      font-weight: var(--af-clock-weight, 300);
      letter-spacing: var(--af-clock-track, 0);
      font-size: calc(46px * var(--cs));
      line-height: 1;
      white-space: nowrap;
      color: var(--af-lead, inherit);
      text-shadow: var(--af-glow, none);
    }
    .val {
      display: grid;
      justify-items: center;
      gap: 4px;
    }
    .val .temp {
      font-size: calc(32px * var(--cs));
    }
    .slide {
      position: relative;
      flex: 1;
      min-width: 0;
      height: 50px;
    }
    .bar {
      position: absolute;
      inset: 0;
      margin: auto 0;
      height: clamp(6px, calc(var(--af-bar-h, 8px) * 1.8), 22px);
      border-radius: calc(var(--af-bar-radius, 4px) * 1.6);
      overflow: hidden;
      background: color-mix(in srgb, var(--af-ink) 18%, transparent);
      -webkit-mask-image: var(--af-bar-mask, none);
      mask-image: var(--af-bar-mask, none);
    }
    .bar i {
      display: block;
      height: 100%;
      /* bis zur Mitte des Griffs (16 px) */
      width: calc(8px + (100% - 16px) * var(--v));
      background: var(--af-bar-fill, var(--go));
    }
    input[type="range"] {
      -webkit-appearance: none;
      appearance: none;
      position: absolute;
      inset: 0;
      width: 100%;
      height: 100%;
      margin: 0;
      background: none;
      cursor: pointer;
      touch-action: none;
    }
    input::-webkit-slider-runnable-track {
      height: 44px;
      background: none;
    }
    input::-moz-range-track {
      background: none;
    }
    /* Griff: ein schmaler Steg, deutlich höher als der Balken */
    input::-webkit-slider-thumb {
      -webkit-appearance: none;
      box-sizing: border-box;
      width: 16px;
      height: 44px;
      border-radius: min(var(--af-btn-radius, 8px), 8px);
      border: 4px solid var(--shade);
      background: var(--go);
    }
    input::-moz-range-thumb {
      box-sizing: border-box;
      width: 16px;
      height: 44px;
      border-radius: min(var(--af-btn-radius, 8px), 8px);
      border: 4px solid var(--shade);
      background: var(--go);
    }
    .scenes {
      display: flex;
      flex-wrap: wrap;
      gap: 12px;
      position: relative;
      z-index: 1;
    }
    .scenes:not(.own, .presets) {
      display: grid;
      grid-template-columns: repeat(var(--c, 1), minmax(0, 1fr));
    }
    .scenes button {
      flex: 1 1 auto;
      min-width: 0;
      min-height: 52px;
      font-size: calc(17px * var(--cs));
      line-height: 1.2;
    }
    /* Namen dürfen lang sein, die Taste nicht: höchstens zwei Zeilen */
    .scenes button span {
      min-width: 0;
      display: -webkit-box;
      -webkit-line-clamp: 2;
      -webkit-box-orient: vertical;
      overflow: hidden;
      overflow-wrap: anywhere;
      text-wrap: balance;
    }
    .stack button span {
      -webkit-line-clamp: 3;
    }
    /* schmale Tasten: Symbol über dem Namen */
    :is(.own, .scenes.stack) button {
      flex-direction: column;
      gap: 4px;
      padding: 8px 6px;
    }
    /* frei auf dem Grund: deckend, damit dessen Muster nicht durch die Schrift läuft; dieselbe Karte wie die Kacheln, sonst verschwimmt die Taste mit ihm */
    .scenes:not(.own) button:not(.on) {
      background: linear-gradient(var(--af-card, var(--key)), var(--af-card, var(--key))), var(--af-under, var(--af-bg));
      box-shadow: var(--af-card-shadow, none);
    }
    :host([ruled]) .scenes:not(.own) button:not(.on) {
      background: linear-gradient(var(--key), var(--key)), var(--af-under, var(--af-bg));
    }
    /* Tasten über dem Regler: Der Ventilator dreht im freien Feld darüber */
    .tile:has(.own) .fan {
      top: 20px;
      right: 50%;
      height: max(120px, calc(100% - 156px));
      translate: 54% 0;
    }
    /* Tasten eines Geräts: so viele nebeneinander, wie wirklich passen, der Rest darunter */
    .own {
      gap: 8px;
    }
    .own button {
      flex: 1 1 calc(80px * var(--cs));
      min-width: min-content;
      max-width: 100%;
      font-size: calc(16px * var(--cs));
    }
    .own button span {
      overflow-wrap: break-word;
    }
    .own button:not(.on) {
      background: var(--shade);
    }
    .more {
      align-self: center;
      color: var(--af-ink-2);
    }
    .none {
      margin: auto;
      text-align: center;
      font-size: calc(22px * var(--cs));
      color: var(--af-ink-2);
    }
    :host([calm]) :is(.tile, .subs) {
      animation: none;
    }
    @media (prefers-reduced-motion: reduce) {
      button,
      .chev,
      .tile,
      .subs {
        transition: none;
        animation: none;
      }
    }
  `];customElements.get("af-controls")||customElements.define("af-controls",xe);var so=30,Cc=90,Si=new Set(["calendar","timetable","meals","chores"]),Ec=60,Pc=600,no=s=>s?.touch==="details"||s?.touch==="control"?s.touch:"view",ro=(s,i)=>s?.touch_idle??(i==="news"||Si.has(i??"")?Cc:so),Lc={camera:s=>!!(s.url||s.entity),news:()=>!0,newsvideo:(s,i)=>!i,media:s=>!!s.entities?.length,agenda:s=>!!s.calendars?.length,timetable:s=>!!s.children?.length&&s.view!=="week",meals:s=>!s.calendar,chores:s=>!!s.kids?.length&&s.stars!==!1},Ac={covers:s=>!!s.covers?.length,vacuum:s=>!!s.vacuums?.length,rooms:s=>(s.rooms??[]).some(i=>i.climate||String(i.temperature??"").startsWith("climate."))},ie=(s,i,t="details")=>t!=="view"&&!s.tap_action&&s.options?.big_view!==!1&&!!(Lc[s.type]?.(s.options??{},i)||t==="control"&&Ac[s.type]?.(s.options??{})),oo=s=>{if(s.ids?.length)return Object.assign(document.createElement("af-youtube"),{ids:s.ids,controls:!0,sound:!0});let i=document.createElement("video");return i.playsInline=!0,i.disablePictureInPicture=!0,s.poster&&(i.poster=s.poster),i.addEventListener("loadedmetadata",ii),i.src=s.url,i.play()?.catch?.(t=>{t?.name==="NotAllowedError"&&(i.muted=!0,i.play()?.catch?.(()=>{}))}),i},{pause:Hc,volume_set:to,prev:Dc,next:Rc,volume_step:eo,stop:Oc,play:Fc,grouping:io}=St,Ic=.03,Bc=2e3,lo=(s,i,t=()=>!0)=>{let e=n=>String(n.options.url||n.options.entity),a=new Map;for(let n of i.flatMap(r=>r.widgets??[]))n.type===s.type&&ie(n)&&t(n)&&!a.has(e(n))&&a.set(e(n),n);return a.set(e(s),s),[...a.values()]},ao=new Set(["lock","alarm_control_panel"]),Nc=new Set(["garage","gate","door"]),$e=(s,i)=>{let t=[s.entity,s.data?.entity_id].flat().filter(e=>typeof e=="string");return ao.has((s.perform??"").split(".")[0])||t.some(e=>ao.has(e.split(".")[0])||e.startsWith("cover.")&&Nc.has(String(i?.states[e]?.attributes.device_class)))},ke=class extends st{constructor(){super(...arguments);this.items=[];this.index=0;this.level="details";this.parents=!1;this.idle=so;this.list=!1;this.dashboard=!1;this.night=!1;this.touchedAt=Date.now();this.volumes=new Map;this.openedAt=0;this.swiped=!1;this.onInput=()=>this.stay();this.onKey=t=>{if(t.key!=="Escape")return this.stay();t.stopPropagation(),this.close()};this.close=()=>{this.dispatchEvent(new CustomEvent("af-detail-close"))};this.noDrag=t=>t.preventDefault();this.onDown=t=>{this.from={x:t.clientX,y:t.clientY},this.swiped=!1,this.touchedAt=Date.now(),this.stay()};this.onCancel=()=>{this.from=void 0};this.onUp=t=>{let e=this.from;if(this.from=void 0,!e||this.items[this.index]?.type==="controls")return;let a=t.clientX-e.x;Math.abs(a)<Ec||Math.abs(a)<Math.abs(t.clientY-e.y)||(this.swiped=!0,this.go(a<0?1:-1))};this.onClick=t=>{if(this.swiped){this.swiped=!1;return}let e=t.composedPath();if(e.some(a=>a.dataset?.close!==void 0))return this.close();e.some(a=>a.tagName==="BUTTON")||Date.now()-this.openedAt<=Pc||(this.video?this.togglePlay():this.items[this.index]?.type==="camera"&&this.close())};this.togglePlay=()=>{let t=this.video;t.paused?Promise.resolve(t.play()).catch(()=>{}):t.pause()};this.toggleSound=()=>{let t=this.video;t.muted=!t.muted}}connectedCallback(){super.connectedCallback(),this.openedAt=Date.now(),this.addEventListener("pointerdown",this.onDown),this.addEventListener("pointerup",this.onUp),this.addEventListener("pointercancel",this.onCancel),this.addEventListener("click",this.onClick),this.addEventListener("dragstart",this.noDrag),this.addEventListener("input",this.onInput),this.addEventListener("keydown",this.onKey),this.cameFrom=this.getRootNode().activeElement,this.tabIndex=-1,this.setAttribute("role","dialog"),this.setAttribute("aria-modal","true"),this.arm()}disconnectedCallback(){super.disconnectedCallback(),clearTimeout(this.timer),this.removeEventListener("pointerdown",this.onDown),this.removeEventListener("pointerup",this.onUp),this.removeEventListener("pointercancel",this.onCancel),this.removeEventListener("click",this.onClick),this.removeEventListener("dragstart",this.noDrag),this.removeEventListener("input",this.onInput),this.removeEventListener("keydown",this.onKey),this.cameFrom?.isConnected&&this.cameFrom.focus({preventScroll:!0})}updated(t){if(this.setAttribute("aria-label",this.shadowRoot?.querySelector(".top h2")?.textContent||c("Gro\xDFansicht")),(t.has("items")||t.has("list")||t.has("index"))&&!this.shadowRoot?.activeElement&&this.focus({preventScroll:!0}),t.has("index")||t.has("list")){let e=this.renderRoot.querySelector(".tabs h2");e&&(e.parentElement.scrollLeft=e.offsetLeft-60)}}willUpdate(t){t.has("items")&&(this.player=this.items[this.index]?.options.player)}firstUpdated(){let t=this.video;if(t){for(let e of["play","pause","volumechange","timeupdate"])t.addEventListener(e,()=>this.requestUpdate());t.addEventListener("ended",()=>this.dispatchEvent(new CustomEvent("af-detail-end"))),t.addEventListener("error",this.close)}}arm(){clearTimeout(this.timer),this.timer=window.setTimeout(()=>this.video&&!this.video.paused||this.running?this.stay():this.close(),this.idle*1e3)}get running(){let t=this.items[this.index];return Date.now()-this.touchedAt>18e4?!1:Si.has(t?.type)?!!this.renderRoot.querySelector(".body > *")?.busy:t?.type==="controls"&&ee(this.hass,t.options.entities)}stay(){this.arm(),this.dispatchEvent(new CustomEvent("af-detail-stay"))}go(t){let e=this.items.length;e>1&&(this.index=(this.index+t+e)%e)}act(t,e){if(this.swiped)return;let a=!t.confirm&&$e(t,this.hass)?{...t,confirm:c("{name} \u2013 wirklich?",{name:e})}:t;this.dispatchEvent(new CustomEvent("af-action",{detail:{action:a},bubbles:!0,composed:!0}))}can(t,e){return!!t&&!!(Number(this.hass?.states[t]?.attributes.supported_features??0)&e)}get group(){let t=this.player?this.hass?.states[this.player]?.attributes.group_members:void 0;return t?.length?t:this.player?[this.player]:[]}call(t,e,a={}){this.swiped||this.dispatchEvent(new CustomEvent("af-action",{detail:{action:{action:"perform",perform:`media_player.${t}`,entity:e,data:a},quiet:!0},bubbles:!0,composed:!0}))}volumeOf(t){let e=this.volumes.get(t);if(e&&Date.now()-e.at<Bc)return e.v;let a=this.hass?.states[t]?.attributes.volume_level;return typeof a=="number"?a:void 0}louder(t){if(!this.swiped){for(let e of this.group){let a=this.volumeOf(e);if(this.can(e,to)&&a!==void 0){let n=Math.round(Math.min(1,Math.max(0,a+t*Ic))*100)/100;this.volumes.set(e,{v:n,at:Date.now()}),this.call("volume_set",e,{volume_level:n})}else this.can(e,eo)&&this.call(t>0?"volume_up":"volume_down",e)}this.requestUpdate()}}room(t){if(this.swiped||t===this.player)return;let e=this.group;!this.can(t,io)||!this.can(this.player,io)?this.player=t:e.includes(t)?this.call("unjoin",t):this.call("join",e[0],{group_members:[t]})}renderMusic(t){let e=this.player,a=e?this.hass?.states[e]:void 0;if(this.level!=="control"||!e||!a)return g;let n=(m,u,v,b="")=>p`<button class=${b} aria-label=${u} @click=${v}>${I(m)}</button>`,r=a.state==="playing",o=this.can(e,Hc),l=this.group,d=l.map(m=>this.volumeOf(m)).filter(m=>m!==void 0),h=(t.options.rooms??[]).filter(m=>this.hass?.states[m]&&this.hass.states[m].state!=="unavailable");return p`<div class="acts">
        ${this.can(e,Dc)?n("prev_track",c("Vorheriges Lied"),()=>this.call("media_previous_track",e)):g}
        ${o||this.can(e,Fc|Oc)?n(r?"pause":"play",r?c("Pause"):c("Abspielen"),()=>this.call(r?o?"media_pause":"media_stop":"media_play",e),"main"):g}
        ${this.can(e,Rc)?n("next_track",c("N\xE4chstes Lied"),()=>this.call("media_next_track",e)):g}
        ${l.some(m=>this.can(m,to|eo))?p`<span class="vol">${n("minus",c("Leiser"),()=>this.louder(-1))}
              <span class="num">${I("speaker")}${d.length?`${Math.round(d.reduce((m,u)=>m+u,0)/d.length*100)} %`:""}</span>
              ${n("plus",c("Lauter"),()=>this.louder(1))}</span>`:g}
      </div>
      ${h.length>1?p`<div class="acts rooms">
            ${h.map(m=>p`<button class=${l.includes(m)?"on":""} aria-pressed=${l.includes(m)?"true":"false"} @click=${()=>this.room(m)}><span>${Y(this.hass,m)}</span></button>`)}
          </div>`:g}`}renderVideoBar(){let t=this.video;if(!(t instanceof HTMLVideoElement))return g;let e=t.duration>0?t.currentTime/t.duration:0;return p`<div class="acts">
        <button class="main" aria-label=${t.paused?c("Abspielen"):c("Pause")} @click=${()=>!this.swiped&&this.togglePlay()}>${I(t.paused?"play":"pause")}</button>
        <button class=${t.muted?"on wide":"wide"} @click=${()=>!this.swiped&&this.toggleSound()}>${I(t.muted?"mute":"speaker")}<span>${t.muted?c("Ton an"):c("Ton aus")}</span></button>
      </div>
      <div class="line"><i style="transform:scaleX(${e})"></i></div>`}renderNews(t){let e=t.text??t.summary;return B(t.title,p`<article class=${t.image?"":"plain"}>
        ${t.image?p`<div class="img" style="background-image:${Q(t.image)}"></div>`:g}
        <div class="read">
          <div class="meta"><b>${t.source}</b>${t.published?` \xB7 ${_n(t.published)}`:""}${this.items.length>1?p`<span class="num">${this.index+1} / ${this.items.length}</span>`:g}</div>
          <h1 class="display">${t.title}</h1>
          <div class="text">${e}</div>
          ${/^https?:\/\//.test(t.link)?p`<div class="qr"><div class="code">${or(t.link)}</div><span>${c("Ganzen Artikel auf dem Handy lesen: Kamera auf den Code halten")}</span></div>`:g}
        </div>
      </article>`)}renderActions(t){let e=this.level==="control"?t.options.actions??[]:[];return e.length?p`<div class="acts">
          ${e.map(a=>{let n=a.action==="toggle"&&!!a.entity&&this.hass?.states[a.entity]?.state==="on",r=a.name||a.title||a.entity&&this.hass?.states[a.entity]?.attributes.friendly_name||c("Aktion");return p`<button class=${n?"on":""} @click=${()=>this.act(a,r)}>${a.icon?Z(a.icon):g}<span>${r}</span></button>`})}
        </div>`:g}renderRooms(){let t=Tr(this.hass,this.items.flatMap(r=>r.options.entities)),e=t.length===1?c("1 Lampe an"):c("{n} Lampen an",{n:t.length}),a=()=>this.dispatchEvent(new CustomEvent("af-action",{detail:{action:{action:"perform",perform:"light.turn_off",data:{entity_id:t},confirm:`${e} \u2013 ${c("\xFCberall ausschalten?")}`},quiet:!0},bubbles:!0,composed:!0})),n=this.items.length;return p`<div class="rlist" style="--n:${n===4?2:Math.min(3,n)}">
      ${t.length?p`<div class="house"><span>${I("bulb")}${e}</span><button @click=${a}>${c("Alles aus")}</button></div>`:g}
      ${this.items.map((r,o)=>{let l=r.options.entities,d=l.filter(u=>u.startsWith("light.")&&this.hass?.states[u]).map(u=>({on:this.hass.states[u].state==="on",rgb:this.hass.states[u].attributes.rgb_color})),h=l.filter(u=>u.startsWith("cover.")&&zt(this.hass?.states[u]));d.sort((u,v)=>Number(v.on)-Number(u.on));let m=this.hass?.states[l.find(u=>u.startsWith("climate."))??""]?.attributes.current_temperature;return p`<button class=${o===this.index?"here":""} aria-current=${o===this.index?"true":g} style="--v:${(yi(this.hass,l)??100)/100}" @click=${()=>(this.index=o,this.list=!1)}>
            ${d.length?ki(d.slice(0,3)):h.length?$i(wi(this.hass,h),ee(this.hass,h),xi(this.hass)):g}<b>${r.options.title}</b><small>${Mr(this.hass,l)}</small>${typeof m=="number"?p`<span class="deg num">${U(m,1)}°</span>`:g}</button>`})}
    </div>`}renderBody(t){let e=t.options;if(t.type==="controls")return this.list?this.renderRooms():B(e.title,p`<af-controls .hass=${this.hass} .ctx=${this.ctx} .entities=${e.entities} .room=${e.title} .night=${this.night} .portrait=${this.getAttribute("orient")==="portrait"}></af-controls>`);if(t.type==="news")return this.renderNews(e.item);if(t.type==="newsvideo")return this.video;let a=this.getAttribute("orient")==="portrait";if(t.type==="calendar")return p`<af-calendar-big .hass=${this.hass} .ctx=${this.ctx} .options=${e} .control=${this.level==="control"} .portrait=${a}></af-calendar-big>`;if(t.type==="meals")return p`<af-meals-big .hass=${this.hass} .ctx=${this.ctx} .options=${e} .control=${this.level==="control"} .portrait=${a}></af-meals-big>`;if(t.type==="chores")return p`<af-chores-big .hass=${this.hass} .ctx=${this.ctx} .options=${e} .parents=${this.parents} .portrait=${a}></af-chores-big>`;if(t.type==="timetable")return p`<af-timetable .hass=${this.hass} .ctx=${this.ctx} .options=${{...e,label:void 0}}></af-timetable>`;if(t.type==="media"){ct(["media"]);let l={entities:[this.player],variant:e.variant??"side",next:e.next,show_paused:!0,label:!1,animate:e.animate};return p`<af-media .hass=${this.hass} .ctx=${this.ctx} .options=${l}></af-media>`}let n=e.url?void 0:e.camera_hd||e.entity,r=String(n??"").startsWith("image.")?"snapshot":"live",o=e.url||r==="snapshot"?Number(e.refresh??0):0;return B(e.url||n,p`<af-camera-view contain .hass=${this.hass} .entity=${n} .url=${e.url} .mode=${r} .refresh=${o} .osd=${""}></af-camera-view>`)}render(){let t=this.items[this.index];if(!t)return g;let e=t.options,a=t.type,n=a==="news"?"":a==="controls"?this.list?c("R\xE4ume"):e.title:Si.has(a)?e.label||{calendar:c("Kalender"),timetable:c("Stundenplan"),meals:c("Essensplan"),chores:c("Sterne")}[a]:a==="media"?this.group.map(m=>Y(this.hass,m)).join(" + "):a==="newsvideo"?[e.label||e.name,Cn(e.video.edition)].filter(Boolean).join(" \xB7 "):e.title||this.hass?.states[e.entity]?.attributes.friendly_name||(e.url?c("Webcam"):c("Kamera")),r=a==="controls"&&this.items.length>1&&!this.list,o=this.items.length>1&&a!=="controls",[l,d]=a==="news"?[c("Vorherige Meldung"),c("N\xE4chste Meldung")]:[c("Vorherige Kamera"),c("N\xE4chste Kamera")],h=Si.has(a)?"sheet":"";return p`<div class="body ${a} ${h} ${a==="media"&&this.level==="control"?"room":""}">${this.renderBody(t)}</div>
      <div class="top ${a} ${h}">
        ${r?p`<nav class="tabs" aria-label=${c("Raum wechseln")}>${this.items.map((m,u)=>u===this.index?p`<h2 class="display" aria-current="true">${n}</h2>`:p`<button @click=${()=>this.index=u}>${m.options.title}</button>`)}</nav><button class="pick" aria-label=${c("R\xE4ume")} @click=${()=>this.list=!0}>${I("grid")}</button>`:p`<h2 class="display">${n}</h2>`}
        ${this.dashboard?p`<button class="dash" @click=${()=>this.act({action:"dashboard"},"")}>${I("home")}<span>${c("Dashboard")}</span></button>`:g}
        <button data-close aria-label=${c("Schlie\xDFen")}>${I("close")}</button></div>
      ${o?p`<button class="side prev ${a}" aria-label=${l} @click=${()=>!this.swiped&&this.go(-1)}>${I("back")}</button>
            <button class="side next ${a}" aria-label=${d} @click=${()=>!this.swiped&&this.go(1)}>${I("forward")}</button>`:g}
      ${h?g:p`<div class="bottom ${a}">
        ${a==="camera"?this.renderActions(t):a==="media"?this.renderMusic(t):a==="controls"?g:this.renderVideoBar()}
        ${o&&a==="camera"?p`<div class="dots" aria-hidden="true">${this.items.map((m,u)=>p`<i class=${u===this.index?"on":""}></i>`)}</div>`:g}
      </div>`}`}};ke.properties={hass:{attribute:!1},items:{attribute:!1},index:{type:Number},level:{},parents:{type:Boolean},idle:{type:Number},ctx:{attribute:!1},video:{attribute:!1},player:{state:!0},list:{type:Boolean},dashboard:{type:Boolean},night:{type:Boolean}},ke.styles=[Xt,Mi,q`
    :host {
      position: absolute;
      inset: 0;
      z-index: 25;
      display: block;
      overflow: hidden;
      background-color: var(--af-bg);
      background-image: var(--af-bg-art, none);
      background-size: var(--af-bg-size, auto);
      color: var(--af-ink);
      font-family: var(--af-sans);
      cursor: pointer;
      touch-action: none;
      user-select: none;
      -webkit-user-select: none;
      -webkit-tap-highlight-color: transparent;
      outline: none;
      animation: open 0.45s var(--af-ease, ease) backwards;
    }
    /* Räume: Der Hintergrund der Seite bleibt stehen, das Blatt legt nur einen Schleier darüber */
    :host(.over) {
      background: none;
    }
    :host(.over)::before {
      content: "";
      position: absolute;
      inset: 0;
      background: linear-gradient(color-mix(in srgb, var(--af-bg) var(--veil-1, 0%), transparent), color-mix(in srgb, var(--af-bg) var(--veil-2, 0%), transparent) 60%);
    }
    :host(.onphoto) {
      --veil-1: 42%;
      --veil-2: 66%;
      --af-under: color-mix(in srgb, var(--af-bg) 64%, transparent);
    }
    :host(.leaving) {
      animation: shut 0.35s var(--af-ease, ease) both;
      pointer-events: none;
    }
    @keyframes open {
      from {
        opacity: 0;
        transform: scale(0.97);
      }
    }
    @keyframes shut {
      to {
        opacity: 0;
        transform: scale(0.98);
      }
    }
    @media (prefers-reduced-motion: reduce) {
      :host,
      :host(.leaving),
      article {
        animation: none;
      }
    }
    .body {
      position: absolute;
      inset: 0;
    }
    /* tagesschau: ganzes Bild, nichts abgeschnitten */
    .body video {
      display: block;
      width: 100%;
      height: 100%;
      object-fit: contain;
    }
    /* YouTube: nichts von uns liegt über dem Player */
    .body af-youtube {
      position: absolute;
      inset: 104px 36px 36px;
      border-radius: var(--af-card-radius, 24px);
    }
    /* Räume und Geräte: scrollt nur, wenn viele einzelne Geräte aufgeklappt sind */
    .body.controls {
      /* unten bleibt das Laufband frei: Es läuft hinter dem Blatt weiter */
      inset: 104px 0 var(--af-dock, 0px);
      padding: 0 36px 24px;
      display: flex;
      flex-direction: column;
      overflow-y: auto;
      touch-action: pan-y;
      overscroll-behavior: contain;
      scrollbar-width: none;
      /* läuft unten weich aus, wenn noch mehr kommt */
      -webkit-mask-image: linear-gradient(#000 calc(100% - 26px), transparent);
      mask-image: linear-gradient(#000 calc(100% - 26px), transparent);
    }
    /* Zum Lesen und Tippen tritt das Bild des Stils dahinter zurück */
    .body.sheet {
      padding: 104px 36px calc(24px + var(--af-dock, 0px));
      box-sizing: border-box;
      display: flex;
      flex-direction: column;
      background: color-mix(in srgb, var(--af-bg) 82%, transparent);
    }
    .top.sheet {
      background: none;
    }
    /* Haus auf einen Blick: je Raum eine Karte, in der seine Lampen brennen */
    .rlist {
      --shade: color-mix(in srgb, var(--af-ink) 7%, var(--af-bg));
      --go: var(--af-accent-text, var(--af-accent));
      width: min(1320px, 100%);
      flex: 1;
      margin: 0 auto;
      display: grid;
      grid-template-columns: repeat(var(--n), minmax(0, 1fr));
      grid-template-rows: auto;
      grid-auto-rows: minmax(190px, 1fr);
      gap: 18px;
    }
    .house {
      grid-column: 1 / -1;
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 24px;
      padding: 4px 0 10px;
      font-size: calc(23px * var(--af-fs, 1));
    }
    .house span {
      display: inline-flex;
      align-items: center;
      gap: 14px;
      white-space: nowrap;
    }
    .house svg {
      width: 28px;
      height: 28px;
      flex: none;
      color: var(--af-accent-text, var(--af-accent));
    }
    .rlist .house button {
      min-height: 60px;
      padding: 0 28px;
    }
    .rlist > button {
      position: relative;
      overflow: hidden;
      flex-direction: column;
      align-items: flex-start;
      justify-content: flex-start;
      gap: 4px;
      padding: 22px 24px;
      text-align: left;
      overflow-wrap: anywhere;
      background: var(--af-card-art, none), linear-gradient(var(--af-card, var(--af-surface)), var(--af-card, var(--af-surface))), var(--af-under, transparent);
      border-top: var(--af-card-rule, var(--af-card-border, 1px solid var(--af-line)));
      border-radius: min(var(--af-card-radius, 24px), 34px);
      box-shadow: var(--af-card-shadow, none);
      clip-path: var(--af-card-clip, none);
    }
    :host([orient="portrait"]) .rlist {
      grid-template-columns: repeat(2, minmax(0, 1fr));
    }
    .rlist .lamps {
      right: 20px;
      width: 48%;
    }
    .rlist .window {
      inset: 24px 24px 24px auto;
      width: 34%;
    }
    .rlist :is(b, small, .deg) {
      position: relative;
      z-index: 1;
    }
    .rlist b {
      font-size: calc(27px * var(--af-fs, 1));
      font-weight: 600;
    }
    .rlist .here b {
      color: var(--go);
    }
    .rlist small {
      font-size: calc(18px * var(--af-fs, 1));
      color: var(--af-ink-2);
    }
    .deg {
      margin-top: auto;
      font-family: var(--af-display, var(--af-sans));
      font-variation-settings: var(--af-display-axes, normal);
      font-weight: var(--af-clock-weight, 300);
      font-size: calc(46px * var(--af-fs, 1));
      line-height: 1;
      color: var(--af-lead, inherit);
    }
    /* Räume nebeneinander: der gewählte groß, die anderen leise daneben */
    .tabs {
      flex: 1;
      min-width: 0;
      display: flex;
      align-items: baseline;
      gap: 6px;
      overflow-x: auto;
      scrollbar-width: none;
      touch-action: pan-x;
      -webkit-mask-image: linear-gradient(90deg, #000 calc(100% - 40px), transparent);
      mask-image: linear-gradient(90deg, #000 calc(100% - 40px), transparent);
    }
    .tabs h2 {
      flex: none;
      margin: 0 14px 0 0;
      font-size: calc(42px * var(--af-fs, 1));
      line-height: 1.25;
    }
    .top.controls .tabs button {
      flex: none;
      padding: 0 14px;
      border: 0;
      background: none;
      box-shadow: none;
      color: var(--af-ink-2);
      font-size: calc(20px * var(--af-fs, 1));
    }
    .tabs h2 ~ button:first-of-type {
      margin-left: 0;
    }
    .top .dash {
      padding: 0 24px;
    }
    :host([orient="portrait"]) .top.controls .dash {
      padding: 0;
    }
    :host([orient="portrait"]) .top.controls .dash span {
      display: none;
    }
    :host([orient="portrait"]) .tabs h2 {
      font-size: calc(38px * var(--af-fs, 1));
    }
    .body.media {
      inset: 96px 48px 40px;
    }
    .body.media.room {
      bottom: 200px;
    }
    /* container: hochkant stellt die Kachel Cover und Text danach untereinander */
    af-media {
      display: block;
      height: 100%;
      container-type: size;
    }
    :is(.top, .bottom):is(.news, .media, .controls) {
      background: none;
    }
    /* Meldung: Bild und Text nebeneinander, hochkant untereinander */
    article {
      height: 100%;
      display: grid;
      grid-template-columns: 9fr 11fr;
      animation: turn 0.5s var(--af-ease, ease) backwards;
    }
    @keyframes turn {
      from {
        opacity: 0;
      }
    }
    article.plain {
      grid-template-columns: 1fr;
    }
    .img {
      background: var(--af-surface) 50% 22% / cover no-repeat;
    }
    .read {
      min-width: 0;
      min-height: 0;
      display: flex;
      flex-direction: column;
      justify-content: center;
      padding: 104px 116px 44px 52px;
      box-sizing: border-box;
    }
    .plain .read {
      padding-left: 116px;
    }
    .meta {
      display: flex;
      gap: 0.4em;
      font-size: calc(18px * var(--af-fs, 1));
      color: var(--af-ink-2);
    }
    .meta b {
      color: var(--af-accent-text);
      font-weight: 600;
    }
    .meta .num {
      margin-left: auto;
    }
    h1 {
      flex: none;
      margin: 14px 0 0;
      font-family: var(--af-display, var(--af-sans));
      font-size: calc(42px * var(--af-fs, 1));
      font-weight: var(--af-display-weight, 400);
      line-height: 1.12;
      text-wrap: balance;
      overflow-wrap: break-word;
    }
    .text {
      margin-top: 22px;
      min-height: 3em;
      /* langer Text läuft unten weich aus; kurzer endet vor dem Verlauf */
      padding-bottom: 1.4em;
      -webkit-mask-image: linear-gradient(#000 calc(100% - 1.4em), transparent);
      mask-image: linear-gradient(#000 calc(100% - 1.4em), transparent);
      overflow-y: auto;
      touch-action: pan-y;
      overscroll-behavior: contain;
      scrollbar-width: none;
      font-size: calc(23px * var(--af-fs, 1));
      line-height: 1.5;
      color: var(--af-ink-2);
    }
    .qr {
      flex: none;
      display: flex;
      align-items: center;
      gap: 22px;
      margin-top: 8px;
      font-size: calc(18px * var(--af-fs, 1));
      line-height: 1.4;
      color: var(--af-ink-2);
    }
    .code {
      flex: none;
      width: 148px;
      padding: 12px;
      box-sizing: border-box;
      border-radius: 14px;
      background: #fff;
    }
    .code svg {
      display: block;
      width: 100%;
    }
    :host([orient="portrait"]) article:not(.plain) {
      grid-template: 38% 1fr / 1fr;
    }
    :host([orient="portrait"]) .read {
      padding: 40px 52px 48px;
      justify-content: flex-start;
    }
    :host([orient="portrait"]) .plain .read {
      padding-top: 130px;
    }
    /* hochkant liegen die Pfeile auf dem Bild statt im Text */
    :host([orient="portrait"]) .side.news {
      top: calc(19% - 32px);
    }
    .main {
      min-width: 92px;
      background: color-mix(in srgb, var(--af-accent) 32%, var(--af-bg));
    }
    .vol {
      display: inline-flex;
      align-items: center;
      gap: 14px;
      margin-left: 26px;
    }
    .vol .num {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      gap: 10px;
      min-width: 5em;
      font-size: calc(22px * var(--af-fs, 1));
    }
    .vol .num svg {
      width: 26px;
      height: 26px;
    }
    .line {
      align-self: stretch;
      height: 4px;
      border-radius: 2px;
      overflow: hidden;
      background: color-mix(in srgb, var(--af-ink) 25%, transparent);
    }
    .line i {
      display: block;
      height: 100%;
      background: var(--af-accent);
      transform-origin: left;
    }
    .top,
    .bottom {
      position: absolute;
      left: 0;
      right: 0;
      display: flex;
      gap: 18px;
      padding: 28px 36px;
      pointer-events: none;
    }
    .top {
      top: 0;
      align-items: center;
      padding-bottom: 60px;
      background: linear-gradient(color-mix(in srgb, var(--af-bg) 75%, transparent), transparent);
    }
    .bottom {
      bottom: 0;
      flex-direction: column;
      align-items: center;
      padding-top: 70px;
      background: linear-gradient(transparent, color-mix(in srgb, var(--af-bg) 80%, transparent));
    }
    h2 {
      flex: 1;
      min-width: 0;
      margin: 0;
      font-family: var(--af-display, var(--af-sans));
      font-size: calc(34px * var(--af-fs, 1));
      font-weight: var(--af-display-weight, 400);
      overflow: hidden;
      text-overflow: ellipsis;
      white-space: nowrap;
    }
    button {
      pointer-events: auto;
      display: inline-flex;
      align-items: center;
      justify-content: center;
      gap: 12px;
      min-width: 64px;
      min-height: 64px;
      padding: 0;
      border-radius: min(var(--af-btn-radius, 32px), 32px);
      border: 1px solid color-mix(in srgb, var(--af-accent) 55%, transparent);
      background: color-mix(in srgb, var(--af-bg) 72%, transparent);
      backdrop-filter: blur(10px);
      -webkit-backdrop-filter: blur(10px);
      color: var(--af-ink);
      font: inherit;
      font-size: calc(21px * var(--af-fs, 1));
      cursor: pointer;
      transition: transform 0.2s var(--af-ease, ease);
    }
    /* Räume: Tasten und Karten in der Form des Stils (wie af-controls) */
    :where(.top.controls, .rlist) button {
      border: var(--af-card-border, 1px solid var(--af-line));
      background: color-mix(in srgb, var(--af-ink) 7%, var(--af-bg));
      box-shadow: 4px 4px 9px var(--af-well-dark, transparent), -4px -4px 9px var(--af-well-light, transparent);
      backdrop-filter: none;
      -webkit-backdrop-filter: none;
    }
    button:active {
      transform: scale(0.96);
    }
    button:focus-visible {
      outline: 3px solid var(--af-accent);
      outline-offset: 3px;
    }
    button :is(svg, ha-icon) {
      width: 26px;
      height: 26px;
      --mdc-icon-size: 26px;
      flex: none;
    }
    .side {
      position: absolute;
      top: calc(50% - 32px);
    }
    .prev {
      left: 28px;
    }
    .next {
      right: 28px;
    }
    .acts {
      display: flex;
      flex-wrap: wrap;
      justify-content: center;
      gap: 14px;
    }
    .acts button {
      padding: 0 28px;
    }
    .acts button.on {
      border-color: var(--af-accent);
      background: color-mix(in srgb, var(--af-accent) 32%, var(--af-bg));
    }
    .dots {
      display: flex;
      gap: 10px;
    }
    .dots i {
      width: 9px;
      height: 9px;
      border-radius: 50%;
      background: var(--af-ink);
      opacity: 0.35;
    }
    .dots i.on {
      background: var(--af-accent);
      opacity: 1;
    }
  `];customElements.get("af-detail")||customElements.define("af-detail",ke);var ae=Math.PI*2,qt=(s,i=80,t=60,e=1)=>`hsla(${s%360},${i}%,${t}%,${e})`,Me=(s,i,t)=>Array.from({length:i},()=>({x:s.rnd()*s.w,y:s.rnd()*s.h,vx:0,vy:0,r:1,a:1,ph:s.rnd()*ae,rot:s.rnd()*ae,vr:0,hue:0,...t()})),Ti=(s,i,t=30)=>{s.x<-t&&(s.x=i.w+t),s.x>i.w+t&&(s.x=-t),s.y<-t&&(s.y=i.h+t),s.y>i.h+t&&(s.y=-t)},co=[28,18,38,8,45],ho=(s,i,t,e)=>{let{ctx:a}=s;a.save(),a.translate(i.x,i.y),a.rotate(i.rot),a.scale(1,Math.cos(i.rot*1.7+i.ph)*.8+.2),a.fillStyle=t,a.beginPath(),e?a.ellipse(0,0,i.r,i.r*.62,0,0,ae):(a.moveTo(-i.r,0),a.quadraticCurveTo(0,-i.r*.7,i.r,0),a.quadraticCurveTo(0,i.r*.7,-i.r,0)),a.fill(),e||(a.strokeStyle="rgba(0,0,0,0.18)",a.lineWidth=Math.max(.6,i.r*.06),a.beginPath(),a.moveTo(-i.r,0),a.lineTo(i.r,0),a.stroke()),a.restore()},Wc=(s,i,t,e)=>{s.beginPath(),s.moveTo(i,t+e*.3),s.bezierCurveTo(i,t,i-e*.5,t,i-e*.5,t+e*.3),s.bezierCurveTo(i-e*.5,t+e*.6,i,t+e*.8,i,t+e),s.bezierCurveTo(i,t+e*.8,i+e*.5,t+e*.6,i+e*.5,t+e*.3),s.bezierCurveTo(i+e*.5,t,i,t,i,t+e*.3),s.fill()},ze={fireflies:{counts:[18,30,48],init:(s,i)=>Me(s,i,()=>({r:(1.6+s.rnd()*1.8)*s.u*1.4,hue:70+s.rnd()*25,vr:.3+s.rnd()*.5})),draw:(s,i)=>{let{ctx:t}=s;for(let e of i){e.x+=Math.cos(s.t/3e3+e.ph)*.35*s.u*s.dt*s.k,e.y+=Math.sin(s.t/2300+e.ph*1.3)*.25*s.u*s.dt*s.k,Ti(e,s);let a=Math.max(0,Math.sin(s.t/1e3*e.vr+e.ph))**2;if(a<.02)continue;let n=t.createRadialGradient(e.x,e.y,0,e.x,e.y,e.r*7);n.addColorStop(0,qt(e.hue,100,70,.9*a)),n.addColorStop(.25,qt(e.hue,100,60,.35*a)),n.addColorStop(1,qt(e.hue,100,50,0)),t.fillStyle=n,t.beginPath(),t.arc(e.x,e.y,e.r*7,0,ae),t.fill()}}},leaves:{counts:[14,24,38],init:(s,i)=>Me(s,i,()=>({r:(7+s.rnd()*9)*s.u*1.3,vy:(.5+s.rnd()*.7)*s.u,vx:(.2+s.rnd()*.4)*s.u,vr:(s.rnd()-.5)*.04,hue:co[Math.floor(s.rnd()*co.length)]})),draw:(s,i)=>{for(let t of i)t.x+=(t.vx+Math.sin(s.t/1400+t.ph)*.9*s.u)*s.dt*s.k,t.y+=t.vy*s.dt*s.k,t.rot+=t.vr*s.dt*s.k,Ti(t,s),ho(s,t,qt(t.hue,70,45,.85),!1)}},blossoms:{counts:[24,40,60],init:(s,i)=>Me(s,i,()=>({r:(3.5+s.rnd()*4)*s.u*1.3,vy:(.35+s.rnd()*.5)*s.u,vx:(.35+s.rnd()*.5)*s.u,vr:(s.rnd()-.5)*.06,hue:330+s.rnd()*25,a:.6+s.rnd()*.35})),draw:(s,i)=>{for(let t of i)t.x+=(t.vx+Math.sin(s.t/1100+t.ph)*.6*s.u)*s.dt*s.k,t.y+=t.vy*s.dt*s.k,t.rot+=t.vr*s.dt*s.k,Ti(t,s),ho(s,t,qt(t.hue,80,86,t.a),!0)}},confetti:{counts:[70,120,180],init:(s,i)=>Me(s,i,()=>({y:-s.rnd()*s.h,r:(5+s.rnd()*5)*s.u*1.3,vy:(1.2+s.rnd()*1.8)*s.u,vr:(s.rnd()-.5)*.25,hue:s.rnd()*360})),draw:(s,i)=>{let{ctx:t}=s;for(let e of i)e.x+=Math.sin(s.t/500+e.ph)*.8*s.u*s.dt,e.y+=e.vy*s.dt*s.k,e.rot+=e.vr*s.dt*s.k,e.y>s.h+20&&(e.y=-20,e.x=s.rnd()*s.w),t.save(),t.translate(e.x,e.y),t.rotate(e.rot),t.scale(1,Math.cos(e.rot*2.3)),t.fillStyle=qt(e.hue,85,60),t.fillRect(-e.r/2,-e.r/4,e.r,e.r/2),t.restore()}},fireworks:{counts:[3,5,7],trails:.12,init:(s,i)=>({max:i,rockets:[],sparks:[],next:0}),draw:(s,i)=>{let{ctx:t}=s;s.t>i.next&&i.rockets.length<i.max&&(i.rockets.push({x:s.w*(.15+s.rnd()*.7),y:s.h,vx:(s.rnd()-.5)*1.5*s.u,vy:-(9+s.rnd()*4)*s.u,life:1,hue:s.rnd()*360}),i.next=s.t+250+s.rnd()*700);for(let e of i.rockets)if(e.x+=e.vx*s.dt,e.y+=e.vy*s.dt,e.vy+=.16*s.u*s.dt,t.fillStyle=qt(e.hue,60,85),t.fillRect(e.x,e.y,2.5*s.u,6*s.u),e.vy>-1.2*s.u){e.life=0;let a=60+Math.floor(s.rnd()*40);for(let n=0;n<a;n++){let r=n/a*ae,o=(2+s.rnd()*3.5)*s.u;i.sparks.push({x:e.x,y:e.y,vx:Math.cos(r)*o,vy:Math.sin(r)*o,life:1,hue:e.hue+(s.rnd()-.5)*30})}}i.rockets=i.rockets.filter(e=>e.life>0);for(let e of i.sparks)e.x+=e.vx*s.dt,e.y+=e.vy*s.dt,e.vx*=.985,e.vy=e.vy*.985+.05*s.u*s.dt,e.life-=.008*s.dt,t.fillStyle=qt(e.hue,90,65,Math.max(0,e.life)),t.beginPath(),t.arc(e.x,e.y,2*s.u,0,ae),t.fill();i.sparks=i.sparks.filter(e=>e.life>0)}},hearts:{counts:[16,26,40],init:(s,i)=>Me(s,i,()=>({r:(10+s.rnd()*18)*s.u*1.2,vy:-(.5+s.rnd()*.8)*s.u,a:.35+s.rnd()*.45,hue:340+s.rnd()*30})),draw:(s,i)=>{let{ctx:t}=s;for(let e of i)e.x+=Math.sin(s.t/900+e.ph)*.5*s.u*s.dt,e.y+=e.vy*s.dt*s.k,Ti(e,s,e.r*2),t.fillStyle=qt(e.hue,85,62,e.a),Wc(t,e.x,e.y,e.r)}}};var Se=s=>()=>{s=s+1831565813|0;let i=Math.imul(s^s>>>15,1|s);return i=i+Math.imul(i^i>>>7,61|i)^i,((i^i>>>14)>>>0)/4294967296},po=(s,i,t)=>`url("data:image/svg+xml,${encodeURIComponent(`<svg xmlns='http://www.w3.org/2000/svg' width='640' height='400'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='${i} ${t}' numOctaves='3' seed='${s}' stitchTiles='stitch'/><feColorMatrix values='0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  2.2 0 0 0 -0.85'/></filter><rect width='100%' height='100%' filter='url(#n)'/></svg>`)}")`,Vc=po(7,.0035,.009),Kc=po(23,.005,.012),jc=new Set(["particles","snow","stars","glitter"]),Oa={has:s=>jc.has(s)||s in ze},Uc=()=>matchMedia("(prefers-reduced-motion: reduce)").matches,Te=class extends st{constructor(){super(...arguments);this.type="none";this.strength=1;this.speed="slow";this.calm=!1;this.small=!1;this.rest=!1;this.raf=0;this.particles=[];this.color="255,255,255";this.colorAt=0;this.last=0;this.nextShoot=0;this.onVisibility=()=>{cancelAnimationFrame(this.raf),!document.hidden&&Oa.has(this.type)&&!this.still&&(this.raf=requestAnimationFrame(this.frame))};this.frame=t=>{if(this.raf=requestAnimationFrame(this.frame),t-this.last<33)return;let e=this.last?Math.min(3,(t-this.last)/33):1;this.last=t;let a=(this.speed==="normal"?1.8:1)*(this.calm?.6:1),n=this.canvas;if(!n)return;if(ze[this.type]){this.draw(t,e*a);return}let r=this.type==="snow"?.35:this.type==="stars"?0:this.type==="glitter"?.12:.05;for(let o of this.particles)o.x+=(o.vx+Math.sin(t/4e3+o.ph)*r)*e*a,o.y+=o.vy*e*a,o.y<-10&&(o.y=n.height+10),o.y>n.height+10&&(o.y=-10),o.x<-10&&(o.x=n.width+10),o.x>n.width+10&&(o.x=-10);this.draw(t)};this.fxRnd=Se(29)}connectedCallback(){super.connectedCallback(),document.addEventListener("visibilitychange",this.onVisibility)}disconnectedCallback(){super.disconnectedCallback(),document.removeEventListener("visibilitychange",this.onVisibility),cancelAnimationFrame(this.raf),this.resize?.disconnect()}get still(){return this.rest||Uc()}updated(t){if(!Oa.has(this.type)){cancelAnimationFrame(this.raf);return}(t.has("type")||t.has("strength")||t.has("small")||t.has("rest"))&&this.setupParticles(),t.has("tint")&&(this.colorAt=0)}get canvas(){return this.renderRoot.querySelector("canvas")}setupParticles(){let t=this.canvas;if(!t)return;this.resize?.disconnect(),this.resize=new ResizeObserver(()=>this.sizeCanvas()),this.resize.observe(this),this.sizeCanvas();let e=Se(11),a=t.width,n=t.height,r=a/1280,o=ze[this.type];if(o){let d=o.counts[this.strength-1];this.fxState=o.init(this.fxContext(t,0,0),this.small?Math.max(1,Math.ceil(d/3)):d),cancelAnimationFrame(this.raf),this.still?this.draw(0):this.raf=requestAnimationFrame(this.frame);return}let l=(d,h)=>Array.from({length:this.small?Math.ceil(d/3):d},()=>({x:e()*a,y:e()*n,ph:e()*Math.PI*2,...h()}));this.type==="snow"?this.particles=l([60,100,150][this.strength-1],()=>{let d=e()*e();return{r:(1+d*4)*r*1.3,vx:(e()-.5)*.15*r,vy:(.35+d*1.1)*r,a:.35+d*.5,tw:.3+e()*.5}}):this.type==="stars"?(this.particles=l([110,170,240][this.strength-1],()=>({r:(.5+e()*e()*1.6)*r*1.3,vx:.004*r,vy:0,a:.25+e()*.6,tw:.3+e()*1.4})),this.nextShoot=0):this.type==="glitter"?this.particles=l([45,75,110][this.strength-1],()=>{let d=e()*Math.PI*2,h=(.15+e()*.35)*r;return{r:(1.2+e()*e()*3.2)*r*1.4,vx:Math.cos(d)*h,vy:Math.sin(d)*h,a:.5+e()*.5,tw:.8+e()*2.2}}):this.particles=l([30,48,72][this.strength-1],()=>({r:(.6+e()*e()*2.2)*r*1.4,vx:(e()-.5)*.12*r,vy:-(.08+e()*.22)*r,a:.12+e()*.38,tw:.2+e()*.6})),cancelAnimationFrame(this.raf),this.still?this.draw(0):this.raf=requestAnimationFrame(this.frame)}sizeCanvas(){let t=this.canvas;if(!t)return;let e=Math.min(1.5,window.devicePixelRatio||1),a=Math.round(this.offsetWidth*e),n=Math.round(this.offsetHeight*e);if(a&&n&&(t.width!==a||t.height!==n)){let r=t.width?a/t.width:1,o=t.height?n/t.height:1;t.width=a,t.height=n;for(let l of this.particles)l.x*=r,l.y*=o}}fxContext(t,e,a){return{ctx:t.getContext("2d"),w:t.width,h:t.height,u:t.width/1280,t:e,dt:a,k:1,strength:this.strength,rgb:this.color,rnd:this.fxRnd}}draw(t,e=0){let a=this.canvas,n=a?.getContext("2d");if(!a||!n)return;if(!t||t-this.colorAt>1e3){this.colorAt=t||1;let h=this.tint||(this.type==="glitter"?getComputedStyle(this).getPropertyValue("--af-accent").trim():getComputedStyle(this).getPropertyValue("--af-ink").trim()),m=h.match(/^#([0-9a-f]{6})$/i);if(m)this.color=[0,2,4].map(u=>parseInt(m[1].slice(u,u+2),16)).join(",");else if(h.startsWith("rgb"))this.color=h.replace(/rgba?\(|\)/g,"").split(",").slice(0,3).join(",");else if(h){n.fillStyle="#000",n.fillStyle=h;let u=String(n.fillStyle).match(/^#([0-9a-f]{6})$/i);u&&(this.color=[0,2,4].map(v=>parseInt(u[1].slice(v,v+2),16)).join(","))}}let r=ze[this.type];if(r){r.trails&&t?(n.globalCompositeOperation="destination-out",n.fillStyle=`rgba(0,0,0,${r.trails*Math.max(1,e)})`,n.fillRect(0,0,a.width,a.height),n.globalCompositeOperation="source-over"):n.clearRect(0,0,a.width,a.height),r.draw({...this.fxContext(a,t,e),k:1},this.fxState);return}n.clearRect(0,0,a.width,a.height);let o=[.8,1,1.2][this.strength-1],l=this.type==="snow"?.1:this.type==="stars"?.55:.4;if(this.type==="glitter"){this.drawGlitter(n,t,o);return}let d=this.type==="snow"&&!this.tint&&this.color.split(",").reduce((h,m)=>h+Number(m),0)<384;for(let h of this.particles){let m=h.a*o*(1-l+l*Math.sin(t/1e3*h.tw+h.ph));if(d){n.fillStyle=`rgba(104, 128, 160, ${Math.max(0,Math.min(1,m*.3))})`,n.beginPath(),n.arc(h.x,h.y+h.r*.25,h.r*1.35,0,Math.PI*2),n.fill(),n.fillStyle=`rgba(255, 255, 255, ${Math.max(0,Math.min(1,m+.3))})`,n.beginPath(),n.arc(h.x,h.y,h.r,0,Math.PI*2),n.fill();continue}n.fillStyle=`rgba(${this.color},${Math.max(0,Math.min(1,m))})`,n.beginPath(),n.arc(h.x,h.y,h.r,0,Math.PI*2),n.fill()}this.type==="stars"&&t&&this.drawShootingStar(n,a,t)}drawGlitter(t,e,a){for(let n of this.particles){let r=Math.max(0,Math.sin(e/1e3*n.tw+n.ph))**8,o=Math.min(1,n.a*a*(.35+.65*r));if(t.fillStyle=`rgba(${this.color},${o})`,t.beginPath(),t.arc(n.x,n.y,n.r*.6,0,Math.PI*2),t.fill(),r<.15)continue;let l=n.r*(2+4*r);t.strokeStyle=`rgba(${this.color},${o*r})`,t.lineWidth=Math.max(.8,n.r*.35),t.beginPath(),t.moveTo(n.x-l,n.y),t.lineTo(n.x+l,n.y),t.moveTo(n.x,n.y-l),t.lineTo(n.x,n.y+l),t.stroke();let d=t.createRadialGradient(n.x,n.y,0,n.x,n.y,l);d.addColorStop(0,`rgba(${this.color},${.35*r})`),d.addColorStop(1,`rgba(${this.color},0)`),t.fillStyle=d,t.beginPath(),t.arc(n.x,n.y,l,0,Math.PI*2),t.fill()}}drawShootingStar(t,e,a){if(this.nextShoot||(this.nextShoot=a+8e3+Math.random()*2e4),!this.shoot&&a>this.nextShoot){let h=e.width*(.12+Math.random()*.1);this.shoot={t:a,x:e.width*(.2+Math.random()*.6),y:e.height*Math.random()*.35,dx:h,dy:h*.35}}let n=this.shoot;if(!n)return;let r=(a-n.t)/1100;if(r>=1){this.shoot=void 0,this.nextShoot=a+25e3+Math.random()*35e3;return}let o=n.x+n.dx*r,l=n.y+n.dy*r,d=t.createLinearGradient(o-n.dx*.5,l-n.dy*.5,o,l);d.addColorStop(0,`rgba(${this.color},0)`),d.addColorStop(1,`rgba(${this.color},${.8*Math.sin(Math.PI*r)})`),t.strokeStyle=d,t.lineWidth=Math.max(1,e.width/1280)*1.4,t.beginPath(),t.moveTo(o-n.dx*.5,l-n.dy*.5),t.lineTo(o,l),t.stroke()}renderBokeh(){let t=Se(5),e=this.small?6:[8,12,16][this.strength-1],a=[.45,.6,.75][this.strength-1];return p`<div class="layer bokeh">
      ${Array.from({length:e},(n,r)=>{let o=60+t()*180,l=r%3===0?"var(--af-ink)":"var(--af-accent)",d=[`left:${t()*100-8}%`,`top:${t()*100-8}%`,`width:${o}px`,`--c:color-mix(in srgb, ${l} ${r%3===0?14:26}%, transparent)`,`--d:${22+t()*26}s`,`--delay:${-t()*40}s`,`--o:${a*(.5+t()*.5)}`,`--dx:${(t()-.5)*80}px`,`--dy:${(t()-.5)*60}px`].join(";");return p`<i style=${d}></i>`})}
    </div>`}renderLava(t){let e=Se(23);return p`<div class="layer lava" style=${t}>
      ${["var(--af-accent)","var(--af-alert)","var(--af-cold)","var(--af-accent)","var(--af-good)"].map((n,r)=>{let o=18+e()*22;return p`<i
          style="left:${e()*85}%;width:${o}%;aspect-ratio:1;--c:color-mix(in srgb, ${n} 45%, transparent);--d:${30+e()*30}s;--delay:${-e()*40}s;--s:${.7+e()*.6};opacity:${.5+r*.05}"
        ></i>`})}
    </div>`}renderWaves(t){let e=(a,n,r)=>p`<svg class=${a} viewBox="0 0 1200 100" preserveAspectRatio="none">
        <path d="M0 ${50-r} Q150 ${50+r} 300 ${50-r} T600 ${50-r} T900 ${50-r} T1200 ${50-r} V100 H0 Z" fill=${n} />
      </svg>`;return p`<div class="layer waves" style=${t}>
      ${e("w1","color-mix(in srgb, var(--af-cold) 18%, transparent)",14)} ${e("w2","color-mix(in srgb, var(--af-accent) 14%, transparent)",10)}
      ${e("w3","color-mix(in srgb, var(--af-cold) 22%, transparent)",8)}
    </div>`}renderFire(t){let e=Se(37),a=this.small?6:[12,20,32][this.strength-1];return p`<div class="layer fire" style=${t}>
      <div class="glow"></div>
      <div class="glow g2"></div>
      ${Array.from({length:a},()=>p`<i class="ember" style="left:${20+e()*60}%;--d:${4+e()*5}s;--delay:${-e()*9}s;--dx:${(e()-.5)*120}px"></i>`)}
    </div>`}render(){let t=(this.speed==="normal"?.55:1)*(this.calm?1.6:1),e=[.6,.85,1][this.strength-1],a=`--k:${t};opacity:${e}`;switch(this.type){case"lava":return this.renderLava(a);case"waves":return this.renderWaves(a);case"fire":return this.renderFire(a);case"hue":return p`<div class="layer hue" style=${a}></div>`;case"aurora":return p`<div class="layer aurora" style=${a}><i class="a1"></i><i class="a2"></i><i class="a3"></i></div>`;case"flow":return p`<div class="layer flow" style=${a}><i class="b1"></i><i class="b2"></i><i class="b3"></i><i class="b4"></i></div>`;case"bokeh":return p`<div class="layer" style="--k:${t}">${this.renderBokeh()}</div>`;case"mist":return p`<div class="layer mist" style="${a};--m1:${Vc};--m2:${Kc}"><div class="layer m1"></div><div class="layer m2"></div></div>`;default:return Oa.has(this.type)?p`<canvas></canvas>`:g}}};Te.properties={type:{},strength:{type:Number},speed:{},calm:{type:Boolean},tint:{},small:{type:Boolean},rest:{type:Boolean,reflect:!0}},Te.styles=q`
    :host {
      position: absolute;
      inset: 0;
      overflow: hidden;
      pointer-events: none;
      display: block;
    }
    :host([rest]) * {
      animation-play-state: paused !important;
    }
    canvas,
    .layer {
      position: absolute;
      inset: 0;
      width: 100%;
      height: 100%;
    }

    /* Fließender Verlauf: große, weiche Farbflächen wandern über Minuten */
    .flow i {
      position: absolute;
      width: 85%;
      aspect-ratio: 1;
      border-radius: 50%;
      background: radial-gradient(circle at center, var(--c) 0%, transparent 68%);
      will-change: transform;
      animation: var(--n) calc(var(--d) * var(--k)) var(--af-ease-soft, ease-in-out) infinite alternate;
    }
    .flow .b1 {
      --c: var(--af-flow-1, var(--af-accent-soft));
      --d: 70s;
      --n: f1;
      left: -22%;
      top: -34%;
    }
    .flow .b2 {
      --c: var(--af-flow-2, color-mix(in srgb, var(--af-cold) 20%, transparent));
      --d: 86s;
      --n: f2;
      right: -28%;
      top: -12%;
    }
    .flow .b3 {
      --c: var(--af-flow-3, var(--af-accent-soft));
      --d: 98s;
      --n: f3;
      left: 18%;
      bottom: -48%;
    }
    .flow .b4 {
      --c: var(--af-flow-1, color-mix(in srgb, var(--af-cold) 14%, transparent));
      --d: 112s;
      --n: f4;
      right: 6%;
      bottom: -42%;
      width: 60%;
    }
    @keyframes f1 {
      to {
        transform: translate(26%, 20%) scale(1.15);
      }
    }
    @keyframes f2 {
      to {
        transform: translate(-22%, 24%) scale(0.9);
      }
    }
    @keyframes f3 {
      to {
        transform: translate(12%, -20%) scale(1.2);
      }
    }
    @keyframes f4 {
      to {
        transform: translate(-28%, -12%) scale(1.1);
      }
    }

    /* Lichtschimmer: weiche Lichtpunkte blenden langsam auf und ab */
    .bokeh i {
      position: absolute;
      border-radius: 50%;
      aspect-ratio: 1;
      background: radial-gradient(circle, var(--c) 0%, transparent 70%);
      opacity: 0;
      will-change: transform, opacity;
      animation: glow calc(var(--d) * var(--k)) ease-in-out var(--delay) infinite;
    }
    @keyframes glow {
      0%,
      100% {
        opacity: 0;
        transform: translate(0, 0) scale(0.9);
      }
      50% {
        opacity: var(--o);
        transform: translate(var(--dx), var(--dy)) scale(1.05);
      }
    }

    /* Nebel: zwei Schwaden ziehen gegeneinander */
    .mist .layer {
      inset: -8% auto -8% 0;
      width: 200%;
      height: 116%;
      background: var(--af-mist);
      -webkit-mask-size: 50% 100%;
      mask-size: 50% 100%;
      -webkit-mask-repeat: repeat-x;
      mask-repeat: repeat-x;
      will-change: transform;
    }
    .mist .m1 {
      -webkit-mask-image: var(--m1);
      mask-image: var(--m1);
      animation: drift calc(170s * var(--k)) linear infinite;
    }
    .mist .m2 {
      -webkit-mask-image: var(--m2);
      mask-image: var(--m2);
      animation: drift calc(240s * var(--k)) linear infinite reverse;
      opacity: 0.75;
    }
    @keyframes drift {
      to {
        transform: translateX(-50%);
      }
    }

    /* Farbwechsel: ein weicher Verlauf, dessen Farbton über Minuten einmal rundum wandert */
    .hue {
      background:
        radial-gradient(70% 90% at 15% 20%, var(--af-flow-1, color-mix(in srgb, var(--af-accent) 45%, transparent)), transparent 70%),
        radial-gradient(70% 90% at 85% 80%, var(--af-flow-2, color-mix(in srgb, var(--af-cold) 40%, transparent)), transparent 70%);
      animation: hue calc(240s * var(--k)) linear infinite;
    }
    @keyframes hue {
      to {
        filter: hue-rotate(360deg);
      }
    }

    /* Polarlicht: drei weiche Lichtbänder wehen oben über den Himmel */
    .aurora {
      filter: blur(38px);
      mix-blend-mode: var(--af-aurora-blend, screen);
    }
    .aurora i {
      position: absolute;
      left: -20%;
      width: 140%;
      height: 34%;
      border-radius: 50%;
      background: linear-gradient(90deg, transparent, var(--c) 25%, var(--c2) 55%, transparent 85%);
      transform-origin: 50% 100%;
      animation: sway calc(var(--d) * var(--k)) var(--af-ease-soft, ease-in-out) infinite alternate;
    }
    .aurora .a1 {
      --c: rgba(70, 230, 160, 0.55);
      --c2: rgba(60, 200, 210, 0.45);
      --d: 38s;
      top: 2%;
    }
    .aurora .a2 {
      --c: rgba(60, 210, 200, 0.4);
      --c2: rgba(140, 100, 255, 0.4);
      --d: 52s;
      top: 14%;
      animation-delay: -20s;
    }
    .aurora .a3 {
      --c: rgba(150, 110, 255, 0.32);
      --c2: rgba(70, 230, 160, 0.3);
      --d: 64s;
      top: -6%;
      animation-delay: -35s;
    }
    @keyframes sway {
      0% {
        transform: translateX(-6%) skewX(-12deg) scaleY(0.8);
        opacity: 0.55;
      }
      50% {
        opacity: 1;
      }
      100% {
        transform: translateX(6%) skewX(10deg) scaleY(1.15);
        opacity: 0.7;
      }
    }

    /* Lavalampe: weiche Farbblasen steigen und sinken */
    .lava i {
      position: absolute;
      bottom: -20%;
      border-radius: 50%;
      background: radial-gradient(circle at 40% 35%, var(--c), transparent 70%);
      filter: blur(8px);
      animation: lava calc(var(--d) * var(--k)) ease-in-out var(--delay) infinite alternate;
    }
    @keyframes lava {
      to {
        transform: translateY(-115%) scale(var(--s));
      }
    }

    /* Wellen am unteren Rand */
    .waves svg {
      position: absolute;
      left: 0;
      bottom: 0;
      width: 200%;
      height: 34%;
    }
    .waves .w1 {
      animation: wave calc(26s * var(--k)) linear infinite;
    }
    .waves .w2 {
      animation: wave calc(38s * var(--k)) linear infinite reverse;
      bottom: -3%;
    }
    .waves .w3 {
      animation: wave calc(52s * var(--k)) linear infinite;
      bottom: -6%;
    }
    @keyframes wave {
      to {
        transform: translateX(-50%);
      }
    }

    /* Kaminfeuer: warmer, flackernder Schein von unten, dazu aufsteigende Funken */
    .fire .glow {
      position: absolute;
      left: -10%;
      right: -10%;
      bottom: 0;
      height: 70%;
      background: radial-gradient(55% 75% at 50% 100%, rgba(255, 140, 40, 0.6), rgba(255, 80, 20, 0.28) 45%, transparent 78%);
      transform-origin: 50% 100%;
      animation: flicker 2.3s ease-in-out infinite;
    }
    .fire .glow.g2 {
      background: radial-gradient(35% 55% at 42% 100%, rgba(255, 200, 90, 0.5), transparent 70%);
      animation-duration: 1.7s;
      animation-delay: -0.6s;
    }
    @keyframes flicker {
      0%,
      100% {
        opacity: 0.85;
        transform: scale(1, 1);
      }
      23% {
        opacity: 1;
        transform: scale(1.03, 1.08);
      }
      41% {
        opacity: 0.75;
        transform: scale(0.98, 0.95);
      }
      67% {
        opacity: 0.95;
        transform: scale(1.02, 1.04);
      }
    }
    .fire .ember {
      position: absolute;
      bottom: 0;
      width: 3px;
      height: 3px;
      border-radius: 50%;
      background: #ffb347;
      box-shadow: 0 0 6px #ff8a1f;
      opacity: 0;
      animation: ember var(--d) ease-out var(--delay) infinite;
    }
    @keyframes ember {
      0% {
        opacity: 0;
        transform: translate(0, 0);
      }
      10% {
        opacity: 1;
      }
      100% {
        opacity: 0;
        transform: translate(var(--dx), -55vh);
      }
    }

    @media (prefers-reduced-motion: reduce) {
      .lava i,
      .waves svg,
      .fire .glow,
      .fire .ember,
      .hue,
      .aurora i,
      .flow i,
      .bokeh i,
      .mist .layer {
        animation: none;
      }
      .bokeh i {
        opacity: calc(var(--o) * 0.6);
      }
    }
  `;at("af-ambient",Te);var uo=(s,i,t,e=!1,a=!1)=>{let n=sn(s);if(!n)return;let r=Object.entries(n.vars??{}).map(([l,d])=>`--${l}:${d}`),o=[`--at:-${i}s`,`opacity:${[.72,.86,1][(t?.strength??1)-1]??.72}`,t?.speed==="normal"?"--ls:0.6":"",...r,t?.color?`--lc:${t.color}`:""].filter(Boolean).join(";");return p`<div class="life ${n.motif} ${e?"lite":""} ${a?"rest":""}" style=${o} aria-hidden="true"><i><b></b></i><i><b></b></i></div>`},qi=864e5,go=(s,i)=>{let t=(l,d)=>Date.parse(s?.attributes[l])||new Date(i).setHours(d,0,0,0),e=l=>(l%qi+qi)%qi,a=t("next_rising",6),n=e(t("next_setting",18)-a),r=e(i-a),o=r>=n;return{night:o,p:o?(r-n)/(qi-n):r/n}},Fa=(s,i,t)=>`url("data:image/svg+xml,${encodeURIComponent(`<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 ${s} ${i}' preserveAspectRatio='none'>${t}</svg>`)}")`,mo=(s,i,t)=>Fa(1600,600,`<g fill='none' stroke='#000' stroke-width='1.3'>${Array.from({length:s},(e,a)=>{let n=Array.from({length:81},(r,o)=>{let l=o*20,d=l/800*2*Math.PI,h=300+(a-s/2)*17+Math.sin(d+t+a*.13)*i+Math.sin(2*d+t*2-a*.21)*i*.38;return`${l} ${h.toFixed(1)}`});return`<path stroke-opacity='${(1-Math.abs(a-s/2)/(s*.62)).toFixed(2)}' d='M${n.join("L")}'/>`}).join("")}</g>`),fo=s=>Fa(400,700,`<g><path d='M200 700C215 480 190 260 215 20' fill='none' stroke='#000' stroke-width='5'/>${Array.from({length:9},(i,t)=>{let e=640-t*68,a=1-t*.055;return[-1,1].map(n=>`<ellipse cx='${204+n*(s?66:58)*a}' cy='${e-26}' rx='${(s?66:50)*a}' ry='${(s?13:33)*a}' transform='rotate(${n*(s?-34:-24)} 204 ${e})'/>`).join("")}).join("")}</g>`),Gc=Fa(400,160,"<path d='M60 150a48 48 0 0 1 4-96 78 78 0 0 1 146-22 58 58 0 0 1 88 26 46 46 0 0 1 36 92z'/>"),qe=s=>Bt(`-webkit-mask:${s};mask:${s};`),vo=q`
  .life,
  .life i,
  .life b {
    position: absolute;
    display: block;
    pointer-events: none;
  }
  .life {
    inset: 0;
    overflow: hidden;
    /* Farbe des Motivs, zweite Farbe, Tempo */
    --lc: var(--af-accent);
    --l2: var(--af-cold, var(--af-accent));
    --ls: 1;
  }
  .life i,
  .life b {
    animation-delay: var(--at, 0s);
    animation-timing-function: ease-in-out;
    animation-iteration-count: infinite;
    animation-direction: alternate;
  }
  /* schwaches Gerät: ein Licht genügt */
  .life.lite i + i {
    display: none;
  }
  /* Grafik schonen: steht dort, wo es nach der Uhr gerade wäre */
  .life.rest i,
  .life.rest b {
    animation-play-state: paused !important;
  }

  /* Schein: zwei weiche Lichter kreisen sehr langsam umeinander */
  .life.glow i {
    width: 78%;
    aspect-ratio: 1;
    left: -22%;
    top: -34%;
    background: radial-gradient(closest-side, color-mix(in srgb, var(--lc) 19%, transparent), color-mix(in srgb, var(--lc) 7%, transparent) 55%, transparent);
    animation-name: life-wander;
    animation-duration: calc(71s * var(--ls));
  }
  .life.glow i + i {
    width: 58%;
    left: 58%;
    top: 30%;
    background: radial-gradient(closest-side, color-mix(in srgb, var(--l2) 13%, transparent), transparent);
    animation-name: life-wander-2;
    animation-duration: calc(89s * var(--ls));
  }
  @keyframes life-wander {
    50% {
      transform: translate(52%, 34%) scale(1.12);
    }
    to {
      transform: translate(84%, -4%);
    }
  }
  @keyframes life-wander-2 {
    50% {
      transform: translate(-60%, -30%);
    }
    to {
      transform: translate(-104%, 22%) scale(1.15);
    }
  }

  /* Kreisbahn: zwei haarfeine Ringe, auf denen je ein Licht wandert */
  .life.halo i {
    /* aus der unteren Ecke heraus – dort steht selten Text */
    width: 72%;
    aspect-ratio: 1;
    left: 98%;
    top: 104%;
    margin: -36% 0 0 -36%;
    border-radius: 50%;
    box-shadow: inset 0 0 0 1px color-mix(in srgb, var(--lc) 13%, transparent);
  }
  .life.halo i + i {
    width: 48%;
    margin: -24% 0 0 -24%;
  }
  .life.halo b {
    inset: 0;
    border-radius: 50%;
    background: conic-gradient(transparent 55%, color-mix(in srgb, var(--lc) 80%, transparent) 98%, transparent);
    -webkit-mask: radial-gradient(closest-side, transparent calc(100% - 2.2px), #000 calc(100% - 1.4px));
    mask: radial-gradient(closest-side, transparent calc(100% - 2.2px), #000 calc(100% - 1.4px));
    animation: life-turn calc(96s * var(--ls)) linear var(--at, 0s) infinite;
  }
  .life.halo i + i b {
    animation-duration: calc(67s * var(--ls));
    animation-direction: reverse;
  }
  @keyframes life-turn {
    to {
      transform: rotate(1turn);
    }
  }

  /* Seidenlinien: zwei Scharen feiner Linien ziehen gegeneinander */
  .life.contour i {
    width: 200%;
    height: 78%;
    left: 0;
    top: 28%;
    background: color-mix(in srgb, var(--lc) 34%, transparent);
    ${qe(`${mo(9,66,0)} 0 0 / 100% 100%`)}
    animation: life-pull calc(150s * var(--ls)) linear var(--at, 0s) infinite;
  }
  .life.contour i + i {
    top: 6%;
    background: color-mix(in srgb, var(--l2) 24%, transparent);
    ${qe(`${mo(7,96,1.7)} 0 0 / 100% 100%`)}
    animation-duration: calc(210s * var(--ls));
    animation-direction: reverse;
  }
  @keyframes life-pull {
    to {
      transform: translateX(-50%);
    }
  }

  /* Fensterlicht: Sonne fällt durch ein Fenster schräg auf die Wand, weich wie echtes Licht und nach unten auslaufend; eine Wolke zieht vorbei */
  .life.window i {
    width: 46%;
    height: 104%;
    left: 34%;
    top: -14%;
    background: linear-gradient(90deg, transparent, var(--af-lamp) 9% 45%, transparent 47% 53%, var(--af-lamp) 55% 91%, transparent);
    -webkit-mask: linear-gradient(#000 0 45%, transparent 47% 53%, rgba(0, 0, 0, 0.85) 55%, transparent 96%);
    mask: linear-gradient(#000 0 45%, transparent 47% 53%, rgba(0, 0, 0, 0.85) 55%, transparent 96%);
    filter: blur(18px);
    animation-name: life-sun, life-cloud;
    animation-duration: calc(92s * var(--ls)), calc(23s * var(--ls));
  }
  .life.window i + i {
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

  /* Jalousie: schmale Lichtstreifen wandern über die Wand */
  .life.blinds i {
    width: 58%;
    height: 96%;
    left: 20%;
    top: -4%;
    background: repeating-linear-gradient(var(--af-lamp) 0 13px, transparent 20px 31px, var(--af-lamp) 38px);
    -webkit-mask: linear-gradient(90deg, transparent, #000 22% 78%, transparent);
    mask: linear-gradient(90deg, transparent, #000 22% 78%, transparent);
    filter: blur(3px);
    animation-name: life-slats, life-cloud;
    animation-duration: calc(104s * var(--ls)), calc(27s * var(--ls));
  }
  .life.blinds i + i {
    display: none;
  }
  @keyframes life-slats {
    from {
      transform: skewY(-13deg) translate(-30%, 5%);
    }
    to {
      transform: skewY(-6deg) translate(48%, -5%);
    }
  }

  /* Blätterschatten: zwei Zweige wiegen sich am Rand, als stünden sie vor dem Fenster */
  .life.leaves i {
    width: 34%;
    height: 118%;
    right: -4%;
    bottom: -14%;
    transform-origin: 50% 100%;
    background: color-mix(in srgb, var(--lc) 15%, transparent);
    ${qe(`${fo(!1)} 0 0 / 100% 100%`)}
    filter: blur(5px);
    animation-name: life-sway;
    animation-duration: calc(13s * var(--ls));
  }
  .life.leaves i + i {
    right: 15%;
    bottom: -44%;
    background: color-mix(in srgb, var(--l2) 13%, transparent);
    filter: blur(9px);
    animation-duration: calc(17s * var(--ls));
    animation-direction: alternate-reverse;
  }
  .life.olive i {
    ${qe(`${fo(!0)} 0 0 / 100% 100%`)}
  }
  @keyframes life-sway {
    from {
      transform: rotate(5deg);
    }
    40% {
      transform: rotate(9deg) skewX(-0.8deg);
    }
    to {
      transform: rotate(13deg) skewX(1.2deg);
    }
  }

  /* Lichtbögen, wie sie ein Wasserglas an die Wand wirft, an den Rändern in Blau und Bernstein gebrochen */
  .life.prism i {
    width: 135%;
    aspect-ratio: 1;
    left: -62%;
    top: -8%;
    border-radius: 50%;
    background: radial-gradient(closest-side, transparent 42%, var(--af-arc-1) 63%, var(--af-arc-2) 74%, var(--af-arc-3) 84%, transparent 100%);
    -webkit-mask: conic-gradient(from 350deg, transparent, #000 50deg, transparent 115deg);
    mask: conic-gradient(from 350deg, transparent, #000 50deg, transparent 115deg);
    animation-name: life-arc, life-dim;
    animation-duration: calc(64s * var(--ls)), calc(19s * var(--ls));
  }
  .life.prism i + i {
    width: 84%;
    left: 62%;
    top: -52%;
    -webkit-mask: conic-gradient(from 175deg, transparent, #000 60deg, transparent 130deg);
    mask: conic-gradient(from 175deg, transparent, #000 60deg, transparent 130deg);
    animation-duration: calc(83s * var(--ls)), calc(27s * var(--ls));
    animation-direction: alternate-reverse;
  }
  @keyframes life-arc {
    from {
      transform: rotate(-24deg);
    }
    to {
      transform: rotate(26deg) scale(1.06);
    }
  }
  @keyframes life-dim {
    from {
      opacity: 0.45;
    }
  }

  /* Lichtschleier: zwei hohe, weiche Bahnen wehen wie ein Vorhang */
  .life.veil i {
    width: 62%;
    height: 150%;
    left: -6%;
    top: -30%;
    background: linear-gradient(90deg, transparent, color-mix(in srgb, var(--lc) 24%, transparent) 38%, color-mix(in srgb, var(--l2) 12%, transparent) 60%, transparent);
    -webkit-mask: linear-gradient(#000 20%, transparent 88%);
    mask: linear-gradient(#000 20%, transparent 88%);
    animation-name: life-drape, life-dim;
    animation-duration: calc(47s * var(--ls)), calc(21s * var(--ls));
  }
  .life.veil i + i {
    left: 46%;
    background: linear-gradient(90deg, transparent, color-mix(in srgb, var(--l2) 24%, transparent) 55%, transparent);
    animation-duration: calc(61s * var(--ls)), calc(29s * var(--ls));
    animation-direction: alternate-reverse;
  }
  @keyframes life-drape {
    from {
      transform: skewX(-16deg) translateX(-14%) scaleX(0.82);
    }
    to {
      transform: skewX(11deg) translateX(30%) scaleX(1.16);
    }
  }

  /* Strahlen: ein Licht streicht über einen stehenden Fächer (außen dreht das Licht, innen dreht der Fächer genau zurück) */
  .life.rays i {
    width: 250%;
    aspect-ratio: 1;
    left: var(--rx, 50%);
    top: var(--ry, 0%);
    margin: -125% 0 0 -125%;
    -webkit-mask: conic-gradient(from var(--ra, 150deg), transparent, #000 26deg 34deg, transparent 60deg);
    mask: conic-gradient(from var(--ra, 150deg), transparent, #000 26deg 34deg, transparent 60deg);
    animation-name: life-fan;
    animation-duration: calc(38s * var(--ls));
  }
  .life.rays b {
    inset: 0;
    background: var(--rp, repeating-conic-gradient(from 90deg, color-mix(in srgb, var(--lc) 90%, transparent) 0 0.6deg, transparent 0.6deg 6deg));
    -webkit-mask: radial-gradient(closest-side, transparent var(--r0, 8.4%), #000 calc(var(--r0, 8.4%) + 0.1%), transparent var(--r1, 47%));
    mask: radial-gradient(closest-side, transparent var(--r0, 8.4%), #000 calc(var(--r0, 8.4%) + 0.1%), transparent var(--r1, 47%));
    animation-name: life-fan;
    animation-duration: calc(38s * var(--ls));
    animation-direction: alternate-reverse;
  }
  .life.rays i + i {
    display: none;
  }
  @keyframes life-fan {
    from {
      transform: rotate(-58deg);
    }
    to {
      transform: rotate(58deg);
    }
  }

  /* Zifferblatt: der Sonnenschliff einer Uhr fängt das Licht, wenn man sie ganz leicht dreht */
  .life.dial i {
    width: 150%;
    aspect-ratio: 1;
    left: 50%;
    top: 50%;
    margin: -75% 0 0 -75%;
    background: conic-gradient(from 20deg, transparent, var(--af-lamp) 42deg, transparent 92deg 180deg, var(--af-lamp) 222deg, transparent 272deg);
    animation-name: life-tilt;
    animation-duration: calc(58s * var(--ls));
  }
  .life.dial i + i {
    background: conic-gradient(from 100deg, transparent, color-mix(in srgb, var(--lc) 7%, transparent) 38deg, transparent 80deg 180deg, color-mix(in srgb, var(--lc) 7%, transparent) 218deg, transparent 260deg);
    animation-duration: calc(43s * var(--ls));
    animation-direction: alternate-reverse;
  }
  @keyframes life-tilt {
    from {
      transform: rotate(-26deg);
    }
    to {
      transform: rotate(30deg);
    }
  }

  /* Lichtspur: ein weiches Licht wandert, und nur dort leuchtet das Raster des Stils auf (Raster steht, siehe rays) */
  .life.trace i {
    inset: 0;
    -webkit-mask: radial-gradient(circle at 50% 50%, #000, rgba(0, 0, 0, 0.35) 17%, transparent 32%);
    mask: radial-gradient(circle at 50% 50%, #000, rgba(0, 0, 0, 0.35) 17%, transparent 32%);
    animation-name: life-path;
    animation-duration: calc(83s * var(--ls));
  }
  .life.trace b {
    inset: 0;
    background: var(--lp) 0 0 / var(--lz, auto);
    animation-name: life-unpath;
    animation-duration: calc(83s * var(--ls));
  }
  .life.trace i + i,
  .life.trace i + i b {
    animation-duration: calc(107s * var(--ls));
    animation-direction: alternate-reverse;
  }
  @keyframes life-path {
    from {
      transform: translate(-44%, -30%);
    }
    35% {
      transform: translate(6%, 26%);
    }
    70% {
      transform: translate(38%, -22%);
    }
    to {
      transform: translate(20%, 38%);
    }
  }
  @keyframes life-unpath {
    from {
      transform: translate(44%, 30%);
    }
    35% {
      transform: translate(-6%, -26%);
    }
    70% {
      transform: translate(-38%, 22%);
    }
    to {
      transform: translate(-20%, -38%);
    }
  }

  /* Kerzenschein von unten, unregelmäßig */
  .life.candle i {
    width: 62%;
    height: 80%;
    bottom: -42%;
    left: -16%;
    background: radial-gradient(closest-side, color-mix(in srgb, var(--lc) 34%, transparent), transparent);
    transform-origin: 50% 100%;
    animation-name: life-candle;
    animation-duration: calc(11s * var(--ls));
    animation-direction: normal;
  }
  .life.candle i + i {
    left: auto;
    right: -16%;
    animation-duration: calc(14.6s * var(--ls));
  }
  @keyframes life-candle {
    0%,
    100% {
      opacity: 0.82;
    }
    14% {
      opacity: 1;
      transform: scale(1.04);
    }
    22% {
      opacity: 0.74;
    }
    31% {
      opacity: 0.95;
    }
    55% {
      opacity: 0.68;
      transform: scale(0.96);
    }
    63% {
      opacity: 0.9;
    }
    80% {
      opacity: 0.76;
    }
  }

  /* Glut: das Glas einer Röhre atmet */
  .life.ember i {
    width: 74%;
    aspect-ratio: 1.7;
    left: -8%;
    top: -16%;
    background: radial-gradient(closest-side, color-mix(in srgb, var(--lc) var(--le, 16%), transparent), transparent);
    animation-name: life-breath;
    animation-duration: calc(12s * var(--ls));
  }
  .life.ember i + i {
    left: 44%;
    top: 58%;
    animation-duration: calc(17s * var(--ls));
    animation-direction: alternate-reverse;
  }
  @keyframes life-breath {
    from {
      opacity: 0.25;
      transform: scale(0.94);
    }
  }

  /* Grundformen: Kreisbögen und ein Quadrat als feine Linien, sie drehen sich fast unmerklich */
  .life.shapes i {
    width: 46%;
    aspect-ratio: 1;
    left: 90%;
    top: 96%;
    margin: -23% 0 0 -23%;
    border-radius: 50%;
    border: 1.5px solid color-mix(in srgb, var(--af-ink) 34%, transparent);
    border-color: color-mix(in srgb, var(--af-ink) 34%, transparent) transparent;
    box-sizing: border-box;
    animation: life-turn calc(180s * var(--ls)) linear var(--at, 0s) infinite;
  }
  .life.shapes i b {
    inset: 14%;
    border-radius: 50%;
    border: 1.5px solid;
    border-color: transparent color-mix(in srgb, var(--lc) 60%, transparent);
    animation: none;
  }
  .life.shapes i + i {
    left: 57%;
    top: -2%;
    width: 24%;
    margin: -12% 0 0 -12%;
    border-radius: 0;
    border-color: color-mix(in srgb, var(--af-ink) 30%, transparent);
    animation-duration: calc(260s * var(--ls));
    animation-direction: reverse;
  }
  .life.shapes i + i b {
    display: none;
  }

  /* Wasserringe: aus einem Punkt wachsen feine Kreise und verlaufen */
  .life.ripple i,
  .life.ripple b {
    width: 96%;
    aspect-ratio: 1;
    left: var(--rx, 78%);
    top: var(--ry, 74%);
    margin: -48% 0 0 -48%;
    border-radius: 50%;
    border: var(--rw, 1.5px) solid color-mix(in srgb, var(--lc) var(--li, 62%), transparent);
    box-sizing: border-box;
    filter: blur(var(--rb, 0px));
    animation: life-ring calc(26s * var(--ls)) cubic-bezier(0.2, 0.5, 0.5, 1) var(--at, 0s) infinite;
  }
  .life.ripple i + i {
    animation-delay: calc(var(--at, 0s) - 13s * var(--ls));
  }
  .life.ripple b {
    display: none;
  }
  @keyframes life-ring {
    from {
      transform: scale(0.03);
      opacity: 0;
    }
    18% {
      opacity: 1;
    }
    to {
      transform: scale(1);
      opacity: 0;
    }
  }

  /* Bilderbuch: zwei flache Wolken aus Papier ziehen am Himmel entlang */
  .life.cloud i {
    width: 15%;
    aspect-ratio: 2.5;
    left: 0;
    top: 5%;
    background: var(--lw, rgba(255, 255, 255, 0.1));
    ${qe(`${Gc} 0 0 / 100% 100%`)}
    animation: life-sail calc(190s * var(--ls)) linear var(--at, 0s) infinite;
  }
  .life.cloud i + i {
    width: 9%;
    top: 13%;
    animation-duration: calc(270s * var(--ls));
  }
  @keyframes life-sail {
    from {
      transform: translateX(-110%);
    }
    to {
      transform: translateX(1250%);
    }
  }

  /* Farbkreise: große, flache Scheiben schweben und überlagern sich */
  .life.blobs i,
  .life.blobs b {
    border-radius: 50%;
  }
  .life.blobs i {
    width: 40%;
    aspect-ratio: 1;
    left: -9%;
    top: 46%;
    background: color-mix(in srgb, var(--lc) 15%, transparent);
    animation-name: life-float;
    animation-duration: calc(31s * var(--ls));
  }
  .life.blobs b {
    width: 52%;
    aspect-ratio: 1;
    left: 86%;
    top: 40%;
    background: color-mix(in srgb, var(--af-good, var(--lc)) 13%, transparent);
    animation-name: life-float-2;
    animation-duration: calc(43s * var(--ls));
  }
  .life.blobs i + i {
    left: 74%;
    top: -30%;
    background: color-mix(in srgb, var(--l2) 14%, transparent);
    animation-duration: calc(37s * var(--ls));
    animation-direction: alternate-reverse;
  }
  .life.blobs i + i b {
    left: -40%;
    top: 22%;
  }
  @keyframes life-float {
    to {
      transform: translate(14%, -16%) scale(1.08);
    }
  }
  @keyframes life-float-2 {
    to {
      transform: translate(-22%, 26%) scale(0.92);
    }
  }

  /* Leitlinie: auf den Linien des Stils gleitet ab und zu ein Glanz entlang */
  .life.route i {
    left: 0;
    right: 0;
    top: var(--t1, auto);
    bottom: var(--b1, auto);
    height: var(--lh, 2px);
    overflow: hidden;
    background: color-mix(in srgb, var(--lc) var(--lb, 0%), transparent);
  }
  .life.route i + i {
    top: auto;
    bottom: var(--b2, 0);
    display: var(--two, none);
  }
  .life.route b {
    inset: 0 auto 0 0;
    width: 34%;
    background: linear-gradient(90deg, transparent, var(--lg, var(--lc)), transparent);
    animation: life-glide calc(24s * var(--ls)) cubic-bezier(0.45, 0, 0.55, 1) var(--at, 0s) infinite;
  }
  .life.route i + i b {
    animation-direction: reverse;
  }
  @keyframes life-glide {
    from {
      transform: translateX(-100%);
    }
    70%,
    to {
      transform: translateX(300%);
    }
  }

  /* Bilderleuchten: zwei Lichtkegel von oben, mal das eine, mal das andere etwas heller */
  .life.spot i {
    width: 52%;
    height: 92%;
    left: -2%;
    top: -26%;
    background: radial-gradient(50% 78% at 50% 0%, var(--af-lamp), transparent);
    animation-name: life-breath;
    animation-duration: calc(29s * var(--ls));
  }
  .life.spot i + i {
    left: 50%;
    animation-direction: alternate-reverse;
  }

  @media (prefers-reduced-motion: reduce) {
    .life {
      display: none;
    }
  }
`;var gt={landscape:{w:1280,h:800,padX:56,padY:48,gap:16,cols:12,rows:8},portrait:{w:800,h:1280,padX:40,padY:56,gap:16,cols:8,rows:12}},yo=(s,i)=>{let t=gt[s];if(!i||!Number.isFinite(i))return t;let e=t.w/t.h,[a,n]=s==="landscape"?[1.25,2.2]:[.45,.8],r=Math.min(n,Math.max(a,i));return r>e?{...t,w:Math.round(t.h*r)}:{...t,h:Math.round(t.w/r)}},bo=.5,wo=s=>Math.round(s/bo)*bo,ht=(s,i)=>{let t=(s.w-2*s.padX-(s.cols-1)*s.gap)/s.cols,e=(s.h-2*s.padY-(s.rows-1)*s.gap)/s.rows;return{left:s.padX+i.x*(t+s.gap),top:s.padY+i.y*(e+s.gap),width:i.w*t+(i.w-1)*s.gap,height:i.h*e+(i.h-1)*s.gap}},Yc=s=>{let i=gt.portrait;if(!s.length)return{};let t=[...s].sort((y,w)=>y.y-w.y||y.x-w.x),e=[],a=-1;for(let y of t)e.length&&y.y<a?(e[e.length-1].push(y),a=Math.max(a,y.y+y.h)):(e.push([y]),a=y.y+y.h);let n=[];for(let y of e){let w=Math.min(...y.map(M=>M.y)),x=Math.max(...y.map(M=>M.y+M.h))-w;if(x<=2&&y.length>1){let M=0,T=[...y].sort((k,_)=>k.x-_.x).map(k=>{let _=Math.max(2,Math.round(k.w*i.cols/12)),S=Math.max(M,Math.min(i.cols-_,Math.round(k.x*i.cols/12)));return M=S+_,{widget:k,x:S,dy:k.y-w,w:_,h:k.h}});if(M<=i.cols){n.push({items:T,h:x,flex:!1});continue}}for(let M of[...y].sort((T,k)=>T.x-k.x||T.y-k.y))n.push({items:[{widget:M,x:0,dy:0,w:i.cols,h:M.h}],h:M.h,flex:M.h>1})}if(n.reduce((y,w)=>y+w.h,0)>i.rows){let y=n.filter(k=>!k.flex).reduce((k,_)=>k+_.h,0),w=n.filter(k=>k.flex),x=w.reduce((k,_)=>k+_.h,0),M=Math.max(w.length,i.rows-y);for(let k of w)k.h=Math.max(1,Math.floor(k.h*M/x));let T=i.rows-n.reduce((k,_)=>k+_.h,0);for(let k of[...w].sort((_,S)=>S.h-_.h)){if(T<=0)break;k.h++,T--}for(let k of n)for(let _ of k.items)_.h=Math.min(_.h,k.h-_.dy)}let o=Math.min(...s.map(y=>y.y)),l=8-Math.max(...s.map(y=>y.y+y.h)),d=i.rows-n.reduce((y,w)=>y+w.h,0),h=n.filter(y=>y.flex);if(d>0&&o+l===0&&h.length){let y=h.reduce((x,M)=>x+M.h,0),w=d;for(let x of h){let M=Math.floor(d*x.h/y);x.h+=M,w-=M}for(let x of[...h].sort((M,T)=>T.h-M.h)){if(w<=0)break;x.h++,w--}for(let x of h)for(let M of x.items)M.h=x.h}let m=n.reduce((y,w)=>y+w.h,0),u=Math.max(0,i.rows-m),v=o+l>0?Math.round(u*o/(o+l)):0,b={};for(let y of n){for(let w of y.items){let x=v+w.dy;x<i.rows&&(b[w.widget.id]={x:w.x,y:x,w:w.w,h:Math.max(1,Math.min(w.h,i.rows-x))})}v+=y.h}return b},Wt=(s,i)=>{if(i==="landscape")return Object.fromEntries(s.map(e=>[e.id,{x:e.x,y:e.y,w:e.w,h:e.h}]));let t=s.some(e=>!e.portrait)?Yc(s):{};return Object.fromEntries(s.map(e=>[e.id,e.portrait??t[e.id]]).filter(e=>!!e[1]))};var Xc=.34,xo=(s,i,t=!1)=>(s?.fixed??[]).filter(e=>(!e.displays?.length||e.displays.includes(i??""))&&!(t&&e.private)),se=(s,i)=>{if(i==="landscape")return{x:s.x,y:s.y,w:s.w,h:s.h};if(s.portrait)return s.portrait;let[t,e]=[gt.landscape,gt.portrait],a=Math.min(s.w,e.cols),n=(r,o,l)=>o>0?wo(r/o*l):0;return{x:n(s.x,t.cols-s.w,e.cols-a),y:n(s.y,t.rows-s.h,e.rows-s.h),w:a,h:s.h}},Zc=["entity","entities","items","rooms","calendars","text","url","feeds","timezone","card"],_i=s=>JSON.stringify([s.type,...Zc.map(i=>s.options?.[i]||null)]),Qp=(s,i)=>_i(s)===_i(i),Ia=(s,i)=>({g:{...s,w:s.w-i.left-i.right,h:s.h-i.top-i.bottom},dx:i.left,dy:i.top}),Ba=(s,i)=>s.left<i.left+i.width-1&&i.left<s.left+s.width-1&&s.top<i.top+i.height-1&&i.top<s.top+s.height-1,Ci=(s,i,t,e,{framed:a=!1,shown:n=i.widgets??[]}={})=>{let r=i.no_fixed||i.palette==="night"?"off":a?"frame":void 0,o=new Set(n.map(_i)),l={};for(let m of s){let u=r??(o.has(_i(m))?"own":void 0);u&&(l[m.id]=u)}let d=Object.values(Wt(i.widgets??[],e)),h={left:0,top:0,right:0,bottom:0};for(;;){let m=Ia(t,h),u=s.find(y=>{let w=ht(t,se(y,e));return!l[y.id]&&d.some(x=>{let M=ht(m.g,x);return Ba(w,{...M,left:M.left+m.dx,top:M.top+m.dy})})});if(!u)break;let v=ht(t,se(u,e)),b=[["top",v.top+v.height+t.gap-t.padY,h.bottom,t.h],["bottom",t.h-v.top+t.gap-t.padY,h.top,t.h],["left",v.left+v.width+t.gap-t.padX,h.right,t.w],["right",t.w-v.left+t.gap-t.padX,h.left,t.w]].filter(([y,w,x,M])=>w>h[y]&&w+x<=M*Xc).sort((y,w)=>(y[1]-h[y[0]])/y[3]-(w[1]-h[w[0]])/w[3])[0];b?h[b[0]]=b[1]:l[u.id]="full"}return{away:l,room:Object.values(h).some(Boolean)?h:void 0}};var Na=(s,i,t,e,a=!1)=>{let n=s.length,r=[],o=()=>{let v=Math.min(t,(i-e*(n-1))/s.reduce((y,w)=>y+w,0)),b=0;return s.map(y=>{let w={left:b,top:0,width:y*v,height:v};return b+=w.width+e,w})},l=()=>{let v=Math.min(i,(t-e*(n-1))/s.reduce((y,w)=>y+1/w,0)),b=0;return s.map(y=>{let w={left:0,top:b,width:v,height:v/y};return b+=w.height+e,w})};if((!a||i>=t)&&r.push(o()),(!a||i<t)&&r.push(l()),n===3&&!a)for(let v of[0,1,2]){let[b,y]=[0,1,2].filter(N=>N!==v),[w,x,M]=[s[v],s[b],s[y]],T=(N,A,X)=>{let G=[];G[v]=N,G[b]=A,G[y]=X,r.push(G)},k=1/(1/x+1/M),_=Math.min(t,(i-e+e*k)/(w+k)),S=(_-e)*k;if(S>0){let N=w*_+e;T({left:0,top:0,width:w*_,height:_},{left:N,top:0,width:S,height:S/x},{left:N,top:S/x+e,width:S,height:S/M})}let O=Math.min(i,(t-e+e/(x+M))/(1/w+1/(x+M))),K=(O-e)/(x+M);if(K>0){let N=O/w+e;T({left:0,top:0,width:O,height:O/w},{left:0,top:N,width:x*K,height:K},{left:x*K+e,top:N,width:M*K,height:K})}}if(n===4&&!a){let[v,b]=[s[0]+s[1],s[2]+s[3]],y=Math.min(i,e+(t-e)/(1/v+1/b)),[w,x]=[(y-e)/v,(y-e)/b];w>0&&r.push([{left:0,top:0,width:s[0]*w,height:w},{left:s[0]*w+e,top:0,width:s[1]*w,height:w},{left:0,top:w+e,width:s[2]*x,height:x},{left:s[2]*x+e,top:w+e,width:s[3]*x,height:x}])}let d=v=>v.reduce((b,y)=>b+y.width*y.height,0),h=r.reduce((v,b)=>d(b)>d(v)*1.001?b:v),m=(i-Math.max(...h.map(v=>v.left+v.width)))/2,u=(t-Math.max(...h.map(v=>v.top+v.height)))/2;return h.map(v=>({...v,left:v.left+m,top:v.top+u}))},_e={landscape:2,portrait:3},Wa=(s,i,t)=>{let e=t.rows-_e[i],a=s.filter(h=>h.type!=="important"),n=s.filter(h=>h.type==="important");if(a.length>3||n.length>1||a.some(h=>h.h>2))return;let r={},[o,...l]=[...a].sort((h,m)=>m.w*m.h-h.w*h.h||h.y-m.y),d=i==="landscape"?3.5:4;return o&&(r[o.id]={x:0,y:e,w:d,h:2}),l.sort((h,m)=>h.y-m.y||h.x-m.x).forEach((h,m)=>r[h.id]={x:d,y:e+m,w:8-d,h:1}),n[0]&&(r[n[0].id]=i==="portrait"?{x:4,y:e+2,w:4,h:1}:{x:8,y:e+1,w:4,h:1}),r},ko=(s,i,t,e)=>{let a=i.y===t.rows-_e[e],n=s.type==="important"?e==="landscape"?"right":"left":s.options?.align;return{...s,options:{...s.options,align:n,valign:i.h>1?"center":a?"end":"start"}}},$o=(s,i,t,e,a,n,r=!1)=>{let o=m=>{let u=t?.w&&m!=="none"?t:void 0,v=m==="band"&&u?u.h:0,b=m==="side"&&u?u.w+24:0,y=-Math.max(0,v&&!u.top?v+20-s.padY:0,t?.dock?t.dock+10-s.padY:0),w=b&&!u.top?b-s.padX:0,x=w>0?"portrait":i,M=v&&u.top?Math.max(a,v+(a>40?34:18)):a,T=b&&u.left?Math.max(a,b):a,k=b&&!u.left?Math.max(a,b):a,_=ht(s,{x:0,y:s.rows-_e[x],w:1,h:1}).top+y-n;return{pics:{left:T,top:M,width:s.w-T-k,height:Math.max(80,_-M)},o:x,g:w>0?{...s,w:s.w-w,cols:gt.portrait.cols}:s,dx:w>0&&u.left?w:0,dy:y}};if(!t?.w)return o("none");let l=({pics:m})=>Na(e,m.width,m.height,18,r).reduce((u,v)=>u+v.width*v.height,0),[d,h]=[o("band"),o("side")];return h.pics.width>240&&l(h)>l(d)*1.2?h:d},yt=(s,i=new Date)=>{let t=[s,...s.more??[]],e=s.place&&t.every(o=>o.place===s.place)?s.place:"",a=s.taken?.match(/^(\d{4})-(\d\d)-(\d\d)$/),n="",r="";if(a){let[o,l,d]=[Number(a[1]),Number(a[2])-1,Number(a[3])],h=new Date(o,l,d),m=t.every(v=>v.taken===s.taken);if(t.every(v=>v.taken?.slice(0,7)===s.taken.slice(0,7))){n=new Intl.DateTimeFormat(Ft(),{...m&&t.length>1?{day:"numeric"}:{},month:"long",year:"numeric"}).format(h);let v=i.getFullYear()-o-(i.getMonth()<l||i.getMonth()===l&&i.getDate()<d?1:0);v>0&&(r=new Intl.RelativeTimeFormat(Ft()).format(-v,"year"))}}return e?{title:e,sub:[n,r].filter(Boolean).join(" \xB7 ")}:n?{title:n,sub:r}:void 0},Ce=(s,i)=>{if(i==="off")return"--af-photo-motion:none";let t=i==="soft"?.5:i==="strong"?1.8:1,e=0;for(let r of s)e=e*31+r.charCodeAt(0)|0;let a=[[.02,0,0,.12,-1.2,-.8],[.12,1,.6,.02,0,0],[.08,-2,0,.08,2,0],[.02,0,0,.12,1.2,.8]][Math.abs(e)%4],n=(r,o,l)=>`scale(${(1+r*t).toFixed(3)}) translate(${(o*t).toFixed(2)}%,${(l*t).toFixed(2)}%)`;return`--kb-a:${n(a[0],a[1],a[2])};--kb-b:${n(a[3],a[4],a[5])}`},Ei=q`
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
`;var Qc=(s,i)=>s.left+s.width<=i.left||i.left+i.width<=s.left||s.top+s.height<=i.top||i.top+i.height<=s.top,Mo=(s,i,t,e)=>{let a=t?.w?[...i,{left:t.left?0:s.w-t.w-s.padX,top:t.top?0:s.h-t.h-s.padY,width:t.w+s.padX,height:t.h+s.padY}]:i,n=e==="place"?270:220,r=(l,d,h)=>({width:l,height:n,align:d,low:h,left:d==="left"?s.padX:d==="right"?s.w-s.padX-l:(s.w-l)/2,top:h?s.h-s.padY-n:s.padY}),o=[820,600,460].map(l=>Math.min(l,s.w-2*s.padX));for(let l of o)for(let d of[!0,!1])for(let h of["center","left","right"]){let m=r(l,h,d);if(a.every(u=>Qc(m,u)))return{...m,blocked:!1}}return{...r(o[0],"center",!0),blocked:!0}},Ee=class extends st{constructor(){super(...arguments);this.still=!1;this.solved=!1;this.timer=0}get wait(){return Math.max(0,(this.from??0)-performance.now())}connectedCallback(){super.connectedCallback(),!this.solved&&this.photo?.quiz&&(this.timer=window.setTimeout(()=>this.solve(),this.wait+this.photo.quiz.secs*1e3))}disconnectedCallback(){super.disconnectedCallback(),clearTimeout(this.timer)}solve(t){return this.solved?!1:(clearTimeout(this.timer),this.picked=t,this.solved=!0,!0)}render(){let t=this.photo?.quiz;if(!t)return g;let e=yt(this.photo),a=this.solved?this.picked===t.answer?c("Richtig!"):t.kind==="year"?c("Das war {n}",{n:t.answer}):t.answer:t.kind==="year"?c("Welches Jahr war das?"):c("Wo war das?");return p`<div class="q" role="status">${a}</div>
      <div class="row">
        ${t.options.map(n=>p`<button data-guess=${n} class=${this.solved?n===t.answer?"right":n===this.picked?"wrong":"":""} ?disabled=${this.solved}>${n}</button>`)}
      </div>
      <div class="foot num">
        ${this.solved?p`<span class="said">${[e?.title,e?.sub].filter(n=>n&&n!==a).join(" \xB7 ")}</span>`:p`<span class="time" style="--secs:${t.secs}s;--wait:${Math.round(this.wait)}ms"><i></i></span>`}
      </div>`}};Ee.properties={photo:{attribute:!1},from:{attribute:!1},still:{type:Boolean,reflect:!0},solved:{type:Boolean,reflect:!0},picked:{state:!0}},Ee.styles=q`
    :host {
      position: absolute;
      display: flex;
      flex-direction: column;
      justify-content: flex-end;
      gap: 22px;
      font-family: var(--af-sans);
      color: #fff;
    }
    /* weicher Schatten dahinter: auf hellen Fotos bleibt die Frage lesbar */
    :host {
      isolation: isolate;
    }
    :host::before {
      content: "";
      position: absolute;
      /* quer über das ganze Display, zum Rand hin dunkler */
      inset: -110px -3000px -160px;
      z-index: -1;
      pointer-events: none;
      background: linear-gradient(to top, rgb(0 0 0 / 0.62), rgb(0 0 0 / 0.36) 55%, transparent);
    }
    :host(.top)::before {
      inset: -160px -3000px -110px;
      background: linear-gradient(to bottom, rgb(0 0 0 / 0.62), rgb(0 0 0 / 0.36) 55%, transparent);
    }
    :host(.top) {
      justify-content: flex-start;
    }
    .q {
      font-family: var(--af-display, var(--af-sans));
      font-weight: var(--af-display-weight, 400);
      font-size: calc(54px * var(--af-fs, 1));
      line-height: 1.08;
      text-shadow: var(--af-photo-shadow, 0 2px 24px rgb(0 0 0 / 0.5));
    }
    .row {
      display: flex;
      flex-wrap: wrap;
      gap: 12px;
    }
    :host([data-align="center"]) {
      text-align: center;
    }
    :host([data-align="center"]) .row {
      justify-content: center;
    }
    :host([data-align="right"]) {
      text-align: right;
    }
    :host([data-align="right"]) .row {
      justify-content: flex-end;
    }
    button {
      all: unset;
      box-sizing: border-box;
      min-width: 108px;
      padding: 14px 24px;
      text-align: center;
      font-size: calc(26px * var(--af-fs, 1));
      line-height: 1.2;
      font-variant-numeric: tabular-nums;
      cursor: pointer;
      border-radius: min(var(--af-card-radius, 24px), 32px);
      border: 1px solid rgb(255 255 255 / 0.34);
      background: rgb(12 14 16 / 0.42);
      backdrop-filter: blur(16px);
      transition: opacity 0.5s, background-color 0.5s, border-color 0.5s, color 0.5s, transform 0.15s;
    }
    button:active {
      transform: scale(0.96);
    }
    button:focus-visible {
      outline: 3px solid #fff;
      outline-offset: 3px;
    }
    :host([solved]) button {
      opacity: 0.42;
      cursor: default;
    }
    :host([solved]) button.right {
      opacity: 1;
      background: #fff;
      border-color: #fff;
      color: #14171a;
      font-weight: 600;
    }
    :host([solved]) button.wrong {
      opacity: 0.7;
      text-decoration: line-through;
    }
    /* Zeit bis zur Auflösung; danach steht an derselben Stelle, wann und wo es war */
    .foot {
      height: calc(30px * var(--af-fs, 1));
      font-size: calc(22px * var(--af-fs, 1));
      line-height: calc(30px * var(--af-fs, 1));
      text-shadow: var(--af-photo-shadow, 0 2px 24px rgb(0 0 0 / 0.5));
    }
    .time {
      display: block;
      width: 220px;
      height: 3px;
      border-radius: 2px;
      background: rgb(255 255 255 / 0.28);
      overflow: hidden;
    }
    :host([data-align="center"]) .time {
      margin: 0 auto;
    }
    :host([data-align="right"]) .time {
      margin-left: auto;
    }
    .time i {
      display: block;
      height: 100%;
      background: #fff;
      transform-origin: left;
      animation: run var(--secs) linear var(--wait) both;
    }
    .said {
      animation: said 0.6s ease both;
    }
    @keyframes run {
      to {
        transform: scaleX(0);
      }
    }
    @keyframes said {
      from {
        opacity: 0;
      }
    }
    :host([still]) :is(.time, .time i, .said, button) {
      animation: none;
      transition: none;
    }
    :host([still]) .time {
      display: none;
    }
    @media (prefers-reduced-motion: reduce) {
      .time {
        display: none !important;
      }
      .said,
      button {
        animation: none;
        transition: none;
      }
    }
  `;customElements.get("af-photo-quiz")||customElements.define("af-photo-quiz",Ee);var zo="important",Jc=" !"+zo,So=Ds(class extends Rs{constructor(s){if(super(s),s.type!==Hs.ATTRIBUTE||s.name!=="style"||s.strings?.length>2)throw Error("The `styleMap` directive must be used in the `style` attribute and must be the only part in the attribute.")}render(s){return Object.keys(s).reduce((i,t)=>{let e=s[t];return e==null?i:i+`${t=t.includes("-")?t:t.replace(/(?:^(webkit|moz|ms|o)|)(?=[A-Z])/g,"-$&").toLowerCase()}:${e};`},"")}update(s,[i]){let{style:t}=s.element;if(this.ft===void 0)return this.ft=new Set(Object.keys(i)),this.render(i);for(let e of this.ft)i[e]==null&&(this.ft.delete(e),e.includes("-")?t.removeProperty(e):t[e]=null);for(let e in i){let a=i[e];if(a!=null){this.ft.add(e);let n=typeof a=="string"&&a.endsWith(Jc);e.includes("-")||n?t.setProperty(e,n?a.slice(0,-11):a,n?zo:""):t[e]=a}}return As}});var ne=5*6e4,To=6e4,Ka=new Set(["clock","date","dayclock","analog","wordclock","value","gauge","rooms","status","persons","covers","power","energyflow","list","hometiles"]),qo=/^(climate|weather|humidifier|water_heater)\./,td=["friendly_name","unit_of_measurement","device_class","state_class","icon","entity_picture","supported_features","options","min","max","step","entity_id"],Co=new Set(["window","door","garage_door","opening"]),Eo=(s,i)=>(s.ctx.has(i)||s.ctx.set(i,i&&{...i,at:s.at,still:!0}),s.ctx.get(i)),Va=class{constructor(i,t){this.live=i;this.rows=t;this.seen=new Map}times(i){return(this.rows[i]??[]).map(t=>(t.lu??t.lc??0)*1e3)}state(i,t){let e=this.live.states[i],a=this.rows[i];if(!e||!a)return;let n=0,r=a.length;for(;n<r;){let b=n+r>>1;(a[b].lu??a[b].lc??0)*1e3<=t?n=b+1:r=b}let o=this.seen.get(i)??new Map;this.seen.set(i,o);let l=o.get(n);if(l)return l;let d=a[n-1],h=b=>new Date((b??0)*1e3).toISOString(),m=d?.a&&Object.keys(d.a).length?d.a:{},u=Object.fromEntries(td.filter(b=>b in e.attributes).map(b=>[b,e.attributes[b]])),v={...e,state:d?.s??"unknown",attributes:{...u,...m},last_changed:h(d?.lc??d?.lu),last_updated:h(d?.lu)};return o.set(n,v),v}hass(i,t){let e={...t.states};for(let a of Object.keys(this.rows)){let n=this.state(a,i);n&&(e[a]=n)}return{...t,states:e,callService:async()=>{}}}spans(i,t,e,a){let n=[...new Set([e,...i.flatMap(o=>this.times(o)).filter(o=>o>e&&o<a)])].sort((o,l)=>o-l),r=[];return n.forEach((o,l)=>{if(!i.some(m=>this.state(m,o)?.state===t))return;let d=n[l+1]??a,h=r.at(-1);h&&h[1]===o?h[1]=d:r.push([o,d])}),r}},_o=(s,i,t,e)=>t.length?s.callWS({type:"history/history_during_period",start_time:new Date(i).toISOString(),entity_ids:t,minimal_response:!e,no_attributes:!e,significant_changes_only:!1}):Promise.resolve({}),ed=(s,i)=>{let t=s.filter(a=>Ka.has(a.type)),e=[...JSON.stringify(t.map(a=>a.options??{})).matchAll(/[a-z_]+\.[a-z0-9_]+/g)].map(a=>a[0]);return t.some(a=>a.type==="status"&&a.options?.windows==="auto")&&e.push(...Object.keys(i.states).filter(a=>a.startsWith("binary_sensor.")&&Co.has(i.states[a].attributes.device_class))),t.some(a=>a.type==="status"&&a.options?.lights==="auto")&&e.push(...Object.keys(i.states).filter(a=>a.startsWith("light."))),[...new Set(e)].filter(a=>i.states[a])},Pi=class{constructor(i){this.d=i;this.on=!1;this.backAt=0;this.from=0;this.to=0;this.failed=!1;this.people=[];this.openings=[];this.strip={home:[],open:[]};this.releasedAt=0;this.drag=i=>{let t=i.currentTarget;if(i.type==="pointerdown")t.setPointerCapture?.(i.pointerId);else if(!t.hasPointerCapture?.(i.pointerId))return;let e=t.getBoundingClientRect();this.go(this.from+Math.max(0,Math.min(1,(i.clientX-e.left)/e.width))*(this.to-this.from))};i.addController(this)}hostDisconnected(){clearTimeout(this.timer),this.on=!1}hostUpdate(){let i=this.d;this.on&&(i.alarm||i.notice||i.pip||i.takeover||!this.allowed||i.currentPageId!==this.page)&&this.close()}get hours(){return this.d.display?.travel_hours??24}get allowed(){let i=this.d;return this.hours>0&&!i.locked&&!i.viewOnly&&!i.guest&&!i.kids&&!i.night}open(){let i=this.d.hass;!i||!this.allowed||(this.on=!0,this.page=this.d.currentPageId,this.to=Date.now(),this.from=this.to-this.hours*36e5,this.at=this.past=this.memo=void 0,this.failed=!1,this.stay(),this.d.requestUpdate(),this.load(i))}close(){clearTimeout(this.timer),this.on&&this.d.currentPageId===this.page&&(this.backAt=Date.now(),this.timer=window.setTimeout(()=>this.d.requestUpdate(),750)),this.on=!1,this.at=this.past=this.memo=void 0,this.d.requestUpdate()}get stage(){return this.on?"travel":Date.now()-this.backAt<740?"untravel":""}stay(){clearTimeout(this.timer),this.timer=window.setTimeout(()=>this.close(),To),this.d.hold(To+2e3)}async load(i){let{from:t,to:e}=this,a=Object.values(i.states);this.people=a.filter(l=>l.entity_id.startsWith("person.")).map(l=>l.entity_id),this.openings=a.filter(l=>l.entity_id.startsWith("binary_sensor.")&&Co.has(l.attributes.device_class)&&!Array.isArray(l.attributes.entity_id)).map(l=>l.entity_id);let n=this.d.pageById(this.page),r=JSON.stringify(this.d.config?.pages??[]).match(/weather\.[a-z0-9_]+/g)?.find(l=>i.states[l]);this.weather=r??a.find(l=>l.entity_id.startsWith("weather."))?.entity_id;let o=[...new Set([...this.people,...this.openings,...this.weather?[this.weather]:[],...ed(n?.widgets??[],i)])];try{let l=await Promise.all([_o(i,t,o.filter(h=>!qo.test(h)),!1),_o(i,t,o.filter(h=>qo.test(h)),!0)]);if(!this.on||this.from!==t)return;let d=Object.assign(Object.fromEntries(o.map(h=>[h,[]])),...l);this.past=new Va(i,d),this.strip={...this.curve(t,e),home:this.past.spans(this.people,"home",t,e),open:this.past.spans(this.openings,"on",t,e)}}catch{this.from===t&&(this.failed=!0)}this.d.requestUpdate()}temp(i){let t=this.weather?Number(this.past?.state(this.weather,i)?.attributes.temperature??NaN):NaN;return Number.isFinite(t)?t:void 0}curve(i,t){let a=Array.from({length:121},(d,h)=>[h,this.temp(i+(t-i)*h/120)]).filter(d=>d[1]!=null);if(a.length<3)return{};let n=Math.min(...a.map(d=>d[1])),r=Math.max(...a.map(d=>d[1])),o=d=>88-(d-n)/Math.max(4,r-n)*72;return{curve:a.map(([d],h)=>[d,a.slice(Math.max(0,h-3),h+4).reduce((m,u,v,b)=>m+u[1]/b.length,0)]).map(([d,h],m)=>`${m?"L":"M"}${(d/120*1e3).toFixed(1)} ${o(h).toFixed(1)}`).join(""),low:n,high:r}}get moment(){if(!(!this.on||this.at==null||!this.past||!this.d.hass))return this.memo??={at:this.at,hass:this.past.hass(this.at,this.d.hass),ctx:new Map}}go(i){let t=i>=this.to-ne/2?void 0:Math.max(this.from,Math.round(i/ne)*ne);this.stay(),!(t===this.at||!this.past)&&(this.at=t,this.memo=void 0,this.d.requestUpdate())}facts(){let i=this.moment?.hass??this.d.hass;if(!i)return[];let t=o=>o.length>3?`${o.slice(0,2).join(", ")} +${o.length-2}`:o.join(", "),e=o=>o.filter(l=>!["unknown","unavailable",void 0].includes(i.states[l]?.state)),a=this.people.filter(o=>i.states[o]?.state==="home").map(o=>Y(i,o)),n=[...new Set(this.openings.filter(o=>i.states[o]?.state==="on").map(o=>Sn(i,o)??Y(i,o)))],r=Number((this.weather&&i.states[this.weather]?.attributes.temperature)??NaN);return[...e(this.people).length?[{icon:"person",text:a.length?c("{names} da",{names:t(a)}):c("Niemand da"),lit:a.length>0}]:[],...e(this.openings).length?[{icon:"window",text:n.length?c("{names} offen",{names:t(n)}):c("Alles zu"),lit:n.length>0}]:[],...Number.isFinite(r)?[{icon:"thermo",text:c("{n}\xB0 drau\xDFen",{n:U(r,0)})}]:[]]}ticks(){let i=this.hours>48?12:this.hours>24||this.d.orient==="portrait"?6:3,t=new Date(this.from);t.setMinutes(0,0,0);let e=[];for(t.setHours(t.getHours()+1);t.getTime()<this.to;t.setHours(t.getHours()+1)){let a=(t.getTime()-this.from)/(this.to-this.from);if(t.getHours()%i||a<.02||a>.94)continue;let n=t.getHours()===0;e.push({x:a,day:n,text:n?t.toLocaleDateString(ft(),{weekday:"short"}):String(t.getHours())})}return e}render(){if(!this.on)return g;let{from:i,to:t}=this,e=this.at??t,a=(e-i)/(t-i),n=new Date(e),r=[c("Heute"),c("Gestern")][-Lt(n)]??n.toLocaleDateString(ft(),{weekday:"long"}),o=m=>((m-i)/(t-i)*1e3).toFixed(1),l=(m,u,v)=>m.map(([b,y])=>f`<rect class=${v} x=${o(b)} y=${u} width=${Math.max(2,Number(o(y))-Number(o(b)))} height="5" />`),d=m=>m.stopPropagation(),h=this.failed?c("Der Verlauf l\xE4sst sich gerade nicht laden."):this.past?this.at==null?c("Zieh nach links \u2013 die Zeit l\xE4uft zur\xFCck"):c("Blasse Kacheln bleiben im Jetzt"):c("Verlauf wird geladen \u2026");return p`<div class="qtime ${this.past?"ready":""}" role="dialog" aria-label=${c("Zeitreise")} @pointerdown=${d} @click=${d}>
      <div class="ttop">
        <div class="twhen"><b class="display num">${this.at==null?c("Jetzt"):W(n)}</b><span>${this.at==null?W(n):r}</span></div>
        <div class="tfacts" aria-live="polite">${this.facts().map(m=>p`<span class=${m.lit?"lit":""}>${I(m.icon)}${m.text}</span>`)}</div>
        <button class="tnow" @click=${()=>this.close()}>${I("close")}<span>${this.at==null?c("Schlie\xDFen"):c("Zur\xFCck ins Jetzt")}</span></button>
      </div>
      <div
        class="ttrack"
        style=${So({"--x":String(a)})}
        @pointerdown=${this.drag}
        @pointermove=${this.drag}
        @pointerup=${()=>this.releasedAt=Date.now()}
      >
        <svg viewBox="0 0 1000 120" preserveAspectRatio="none" aria-hidden="true">
          ${this.ticks().map(m=>f`<line class=${m.day?"mid":""} x1=${m.x*1e3} x2=${m.x*1e3} y1="0" y2="98" />`)}
          ${this.strip.curve&&this.past?f`<path class="fill" d="${this.strip.curve}V98H0Z" /><path class="curve" d=${this.strip.curve} />`:g}
          ${this.past?[l(this.strip.home,104,"home"),l(this.strip.open,113,"open")]:g}
        </svg>
        <i class="ahead"></i><i class="hand"></i>
        <input
          type="range"
          min="0"
          max=${Math.round((t-i)/ne)}
          aria-label=${c("Zeitpunkt")}
          aria-valuetext=${this.at==null?c("Jetzt"):`${r}, ${W(n)}`}
          .value=${String(Math.round((e-i)/ne))}
          @input=${m=>this.go(i+Number(m.target.value)*ne)}
        />
      </div>
      <div class="taxis num">${this.ticks().map(m=>p`<span class=${m.day?"mid":""} style="left:${m.x*100}%">${m.text}</span>`)}<span class="end">${c("Jetzt")}</span></div>
      <div class="tnote">
        <span role="status">${h}</span>
        ${this.past&&this.people.length?p`<span class="key home">${c("jemand da")}</span>`:g}
        ${this.past&&this.openings.length?p`<span class="key open">${c("etwas offen")}</span>`:g}
        ${this.past&&this.strip.curve?p`<span class="key curve">${c("drau\xDFen {low}\xB0 bis {high}\xB0",{low:U(this.strip.low,0),high:U(this.strip.high,0)})}</span>`:g}
      </div>
    </div>`}},Po=q`
  /* Die Seite tritt zurück wie ein Bild im Regal, dahinter zwei ältere */
  .stage:is(.travel, .untravel) af-page.layer {
    transform-origin: 50% 50%;
    transition: scale 0.7s var(--af-ease), translate 0.7s var(--af-ease), border-radius 0.7s;
  }
  .stage.travel af-page.layer {
    scale: 0.62;
    translate: 0 -14.8%;
    border-radius: 34px;
    overflow: hidden;
    box-shadow:
      0 0 0 1.5px var(--af-line),
      0 -26px 0 -24px var(--af-line),
      0 -50px 0 -48px var(--af-line);
  }
  :host([orient="portrait"]) .stage.travel af-page.layer {
    scale: 0.74;
    translate: 0 -9.5%;
  }
  /* Laufbänder und Musik gehören zum Jetzt und lägen sonst halb unter der Zeitleiste */
  .stage:is(.travel, .untravel) :is(.newsband, .hticker, .pin, .mmini) {
    transition: opacity 0.4s var(--af-ease);
  }
  .stage.travel :is(.newsband, .hticker, .pin, .mmini) {
    opacity: 0 !important; /* auch gegen den Auftritt der Pille */
    pointer-events: none;
  }
  .qtime {
    position: absolute;
    left: 28px;
    right: 28px;
    bottom: 24px;
    z-index: 58;
    box-sizing: border-box;
    padding: 16px 26px 14px;
    border-radius: min(var(--af-card-radius, 28px), 30px);
    background: linear-gradient(var(--af-panel), var(--af-panel)), var(--af-panel-base, transparent);
    border: 1px solid var(--af-line);
    box-shadow: var(--af-shadow);
    backdrop-filter: blur(28px) saturate(1.2);
    -webkit-backdrop-filter: blur(28px) saturate(1.2);
    animation: pip-in 0.5s var(--af-ease) backwards;
    user-select: none;
    -webkit-user-select: none;
  }
  .ttop {
    display: flex;
    align-items: center;
    gap: 14px 30px;
  }
  .twhen {
    display: flex;
    align-items: baseline;
    gap: 14px;
    min-width: 250px;
  }
  .twhen b {
    font-size: 46px;
    line-height: 1.05;
    font-weight: var(--af-clock-weight);
  }
  .twhen span {
    font-size: calc(19px * var(--af-fs, 1));
    color: var(--af-ink-2);
  }
  .tfacts {
    flex: 1;
    display: flex;
    flex-wrap: wrap;
    gap: 6px 26px;
    font-size: calc(18px * var(--af-fs, 1));
    color: var(--af-ink-2);
  }
  .tfacts span {
    display: flex;
    align-items: center;
    gap: 9px;
  }
  .tfacts .ic {
    font-size: 24px;
  }
  .tfacts .lit {
    color: var(--af-ink);
  }
  .tfacts .lit .ic {
    color: var(--af-accent-text);
  }
  .tnow {
    display: flex;
    align-items: center;
    gap: 10px;
    min-height: 48px;
    padding: 0 20px;
    border: 1px solid var(--af-line);
    border-radius: 99px;
    background: var(--af-surface, transparent);
    color: var(--af-ink);
    font: inherit;
    font-size: calc(16px * var(--af-fs, 1));
    white-space: nowrap;
    cursor: pointer;
    -webkit-tap-highlight-color: transparent;
  }
  .tnow .ic {
    font-size: 20px;
  }
  .ttrack {
    position: relative;
    height: 92px;
    margin-top: 12px;
    cursor: ew-resize;
    touch-action: none;
    opacity: 0.4;
    transition: opacity 0.5s;
  }
  /* auch knapp daneben greifen */
  .ttrack::before {
    content: "";
    position: absolute;
    inset: -14px -26px -34px;
  }
  .ready .ttrack {
    opacity: 1;
  }
  .ttrack svg {
    position: absolute;
    inset: 0;
    width: 100%;
    height: 100%;
    overflow: visible;
  }
  .ttrack line {
    stroke: var(--af-line);
    vector-effect: non-scaling-stroke;
  }
  .ttrack .mid {
    stroke: var(--af-ink-3);
  }
  .ttrack .curve {
    fill: none;
    stroke: var(--af-accent);
    stroke-width: 2.5;
    stroke-linejoin: round;
    vector-effect: non-scaling-stroke;
  }
  .ttrack .fill {
    fill: var(--af-accent);
    opacity: 0.12;
  }
  .ttrack rect.home {
    fill: var(--af-good, var(--af-accent));
  }
  .ttrack rect.open {
    fill: var(--af-ink-2);
  }
  /* Rechts vom Griff liegt, was damals noch kam: blasser */
  .ttrack .ahead {
    position: absolute;
    inset: 0 0 0 calc(var(--x) * 100%);
    background: linear-gradient(var(--af-panel), var(--af-panel)), var(--af-panel-base, transparent);
    opacity: 0.62;
  }
  .ttrack .hand {
    position: absolute;
    left: calc(var(--x) * 100%);
    top: -6px;
    bottom: -4px;
    width: 3px;
    margin-left: -1.5px;
    border-radius: 2px;
    background: var(--af-ink);
  }
  .ttrack .hand::after {
    content: "";
    position: absolute;
    left: 50%;
    top: 34%;
    width: 26px;
    height: 26px;
    translate: -50% -50%;
    border-radius: 50%;
    box-sizing: border-box;
    border: 3px solid var(--af-ink);
    background: var(--af-accent);
  }
  /* Nur für Tastatur und Vorlesen – der Finger zieht am ganzen Strahl */
  .ttrack input {
    position: absolute;
    inset: 0;
    width: 100%;
    margin: 0;
    opacity: 0;
    pointer-events: none;
  }
  .ttrack:has(input:focus-visible) {
    outline: 3px solid var(--af-accent);
    outline-offset: 6px;
    border-radius: 6px;
  }
  .taxis {
    position: relative;
    height: 26px;
    margin-top: 6px;
    font-size: calc(15px * var(--af-fs, 1));
    color: var(--af-ink-3);
  }
  .taxis span {
    position: absolute;
    translate: -50% 0;
  }
  .taxis .mid {
    color: var(--af-ink);
  }
  .taxis .end {
    right: 0;
    translate: none;
  }
  .tnote {
    display: flex;
    flex-wrap: wrap;
    gap: 2px 24px;
    font-size: calc(15px * var(--af-fs, 1));
    color: var(--af-ink-2);
  }
  .tnote > :first-child {
    margin-right: auto;
  }
  .key::before {
    content: "";
    display: inline-block;
    width: 18px;
    height: 5px;
    margin-right: 8px;
    vertical-align: middle;
    background: var(--af-ink-2);
  }
  .key.home::before {
    background: var(--af-good, var(--af-accent));
  }
  .key.curve::before {
    height: 2.5px;
    background: var(--af-accent);
  }
  :host([orient="portrait"]) .ttop {
    flex-wrap: wrap;
    justify-content: space-between;
  }
  :host([orient="portrait"]) .tnote {
    column-gap: 16px;
  }
  :host([orient="portrait"]) .tfacts {
    order: 1;
    flex-basis: 100%;
  }
  @media (prefers-reduced-motion: reduce) {
    .qtime {
      animation: none;
    }
    .stage:is(.travel, .untravel) af-page.layer {
      transition: none;
    }
  }
`;var Lo=[[-.13,-.05,-5],[.12,.03,4],[-.04,.05,-1.5],[.15,-.06,6],[-.16,.04,3],[.03,-.03,-3]],id=[.88,.74,.8],ad=["black","wood","white"],Ao=(s,i)=>JSON.stringify(s)!==JSON.stringify(i),Pe=class extends st{constructor(){super(...arguments);this.area={left:0,top:0,width:1280,height:800};this.size={w:1280,h:800};this.calm=!1;this.headed=!1;this.still=!1;this.step=0;this.timer=0;this.photos=[];this.held=[];this.sent=""}get heading(){if(!(this.photo?.scene!=="story"||!this.headed||this.still||!this.photo.taken||this.photos.some(t=>t.taken!==this.photo.taken)))return yt(this.photo)}get beat(){return Dn(this.photo.scene,this.photo.secs??45,this.photos.length,this.pace,!!this.heading)}connectedCallback(){super.connectedCallback(),this.run()}disconnectedCallback(){super.disconnectedCallback(),clearTimeout(this.timer)}run(){if(clearTimeout(this.timer),!this.photo?.scene||this.still||!this.isConnected||this.photos.length<2&&this.photo.scene!=="journey")return;let t=()=>{this.step++,this.timer=window.setTimeout(t,this.beat*1e3)};this.timer=window.setTimeout(t,this.beat*1e3+Math.max(0,(this.from??0)-performance.now()))}willUpdate(t){let{photo:e}=this;t.has("photo")&&(this.photos=e?[e,...e.more??[]]:[],this.held=this.photos.map(n=>Object.assign(new Image,{src:n.url})),this.step=0,this.plan=void 0,e?.scene==="journey"&&pe(e.url)===void 0&&Yt(e.url).then(()=>this.requestUpdate())),(t.has("photo")||t.has("still")||t.has("pace"))&&this.run();let a=this.area.width>=this.area.height;e?.scene==="live"&&this.plan?.wide!==a&&(this.plan={...On(this.photos,this.area.width,this.area.height),wide:a})}get view(){let t=this.photos.length;switch(this.photo?.scene){case"live":{let e=ge(this.photos,this.plan.tall,this.step),a=this.step?ge(this.photos,this.plan.tall,this.step-1):e;return{at:Math.max(0,e.find((n,r)=>n!==a[r])??0),of:"all"}}case"gallery":return{at:ua(this.step,t),of:"one"};case"prints":return{at:this.lastPrint%t,of:"one"};case"story":return{at:ga(this.step,t,this.heading?1:0)%t,of:this.heading?"none":"one"};default:return{at:this.step%t,of:"one"}}}updated(){if(!this.photo?.scene)return;let t=this.view,e=JSON.stringify(t);e!==this.sent&&(this.sent=e,this.dispatchEvent(new CustomEvent("af-photo",{detail:t})))}toned(){return this.tint==="accent"||this.tint==="duotone"?p`<div class="tint ${this.tint}"><i></i><i></i><i></i></div>`:g}img(t,e="",a=this.motion){return p`<i class="ph ${e}" style="background-image:${Q(t.url)};${Rn(t)?"background-position:50% 30%;":""}${Ce(t.url,a)}"></i>`}fit(t,e,a){let n=Math.min(e,a*Mt(t));return{width:n,height:n/Mt(t)}}pair(t,e){return ut(t?[t-1,t]:[t],a=>a,a=>p`<div class="shot ${a&&a===t?"in":""}">${e(a)}</div>`)}back(t){return p`<div class="back" style="background-image:${Q(t.url)}"></div><div class="veil"></div>`}live(){let{left:t,top:e,width:a,height:n}=this.area,r=this.plan.tall,o=ge(this.photos,r,this.step),l=this.step?ge(this.photos,r,this.step-1):o,d=this.motion==="off"?"off":"soft";return this.plan.at(a,n).map((h,m)=>p`<div class="cell" style="left:${t+h.left}px;top:${e+h.top}px;width:${h.width}px;height:${h.height}px">
        ${ut([...new Set([l[m],o[m]])],u=>u,u=>this.img(this.photos[u],l[m]!==o[m]&&u===o[m]?"in":"",d))}${this.toned()}
      </div>`)}gallery(){let{left:t,top:e,width:a,height:n}=this.area,r=ua(this.step,this.photos.length),o=e+n/2,l=0,d=this.photos.map((h,m)=>{let u={...this.fit(h,a*.62,n*id[m%3]),x:l};return l+=u.width+Math.max(110,a*.13),u});return p`<div class="floor" style="top:${e+n+14}px"></div>
      <div class="wall" style="transform:translateX(${t+a/2-d[r].x-d[r].width/2}px);--t:${Math.min(5,this.beat*.55)}s">
        ${d.map((h,m)=>Math.abs(m-r)>2?g:p`<b class=${m===r?"on":""} style="left:${h.x+h.width/2}px;top:${o}px;width:${h.width*1.7}px;height:${n*1.25}px"></b>
                <div class="hung fr-${this.frame==="mix"?ad[m%3]:this.frame??"black"}" style="left:${h.x}px;top:${o-h.height/2}px;width:${h.width}px;height:${h.height}px">${this.img(this.photos[m],"","off")}${this.toned()}</div>`)}
      </div>`}get lastPrint(){return this.still?Math.min(3,this.photos.length-1):this.step+1}prints(){let{left:t,top:e,width:a,height:n}=this.area,r=this.lastPrint,o=Math.max(0,r-4);return ut(Array.from({length:r-o+1},(l,d)=>o+d),l=>l,l=>{let d=this.photos[l%this.photos.length],h=this.fit(d,a*.56,n*.66),[m,u,v]=Lo[l%Lo.length],[b,y]=[h.width+32,h.height+62];return p`<div
          class="print ${l===r?"":"under"} ${l===r&&l>1?"drop":""}"
          style="left:${t+(a-b)/2+m*a}px;top:${e+(n-y)/2+u*n}px;width:${b}px;height:${y}px;--r:${v}deg;--x:${m*.6*a}px"
        >${this.img(d,"","off")}${this.toned()}</div>`})}float(){let{left:t,top:e,width:a,height:n}=this.area;return p`${this.pair(this.step,r=>{let o=this.photos[r%this.photos.length],l=this.fit(o,a*.86,n*.94);return p`${this.back(o)}<div class="front" style="left:${t+(a-l.width)/2}px;top:${e+(n-l.height)/2}px;width:${l.width}px;height:${l.height}px">${this.img(o,"","off")}</div>`})}${this.toned()}`}journey(){let t=this.photo,{w:e,h:a}=this.size,n=Math.max(e,a*Mt(t)),r=n/Mt(t),o=Math.max(1.4,Math.min(2.1,(t.w??2400)/n*1.3)),[l,d]=Fn(pe(t.url)),h=r>a*1.25?[0,1]:[.5],m=[[.5,h[0],1.02],[l.x,l.y,o],[d.x,d.y,o*.9],...h.slice(1).map(y=>[.5,y,1.02])],[u,v,b]=m[this.still?0:this.step%m.length];return p`<i class="ph trip" style="background-image:${Q(t.url)};width:${n}px;height:${r}px;transform:${In(u,v,b,n,r,e,a)};--t:${this.beat*.72}s"></i>${this.toned()}`}story(){let t=this.photos.length,e=this.heading,a=e?1:0,n=this.step%(t+a),{w:r,h:o}=this.size;return p`${this.pair(ga(this.step,t,a),l=>{let d=this.photos[l%t];if(Mt(d)>r/o*.72)return this.img(d,"full");let h=this.fit(d,r,o);return p`${this.back(d)}<div class="front plain" style="left:${(r-h.width)/2}px;top:${(o-h.height)/2}px;width:${h.width}px;height:${h.height}px">${this.img(d)}</div>`})}${this.toned()}
      ${this.still||t<2?g:p`<div class="bars" aria-hidden="true">${this.photos.map((l,d)=>p`<b class=${d<=n-a?"done":""}></b>`)}</div>`}
      ${e?p`<div class="title ${n?"":"on"}"><span>${e.title}</span><small>${[e.sub,c("{n} Fotos",{n:t})].filter(Boolean).join(" \xB7 ")}</small></div>`:g}`}render(){let t=this.photo?.scene;return t?p`<div class="stage ${t}" style="width:${this.size.w}px;height:${this.size.h}px">${this[t]()}</div>`:g}};Pe.properties={photo:{attribute:!1},area:{attribute:!1,hasChanged:Ao},size:{attribute:!1,hasChanged:Ao},from:{attribute:!1},pace:{},frame:{},motion:{},tint:{},headed:{type:Boolean},still:{type:Boolean,reflect:!0},calm:{type:Boolean,reflect:!0},step:{state:!0}},Pe.styles=[Ei,q`
      :host {
        position: absolute;
        inset: 0;
        display: block;
        overflow: hidden;
      }
      .stage {
        position: relative;
        overflow: hidden;
      }
      .stage > *,
      .wall > *,
      .shot > *,
      .ph {
        position: absolute;
        box-sizing: border-box;
      }
      .shot,
      .ph {
        inset: 0;
      }
      .ph {
        background: #0a0a0a center / cover no-repeat;
        animation: var(--af-photo-motion, stage-kb 70s linear both);
      }
      @keyframes stage-kb {
        from {
          transform: var(--kb-a);
        }
        to {
          transform: var(--kb-b);
        }
      }

      /* Lebende Collage */
      .cell {
        overflow: hidden;
        border-radius: calc(var(--af-moment-radius, 14px) * 0.5);
        box-shadow: 0 16px 36px rgba(0, 0, 0, 0.2);
        transition: left 0.9s, top 0.9s, width 0.9s, height 0.9s;
        transition-timing-function: cubic-bezier(0.22, 0.8, 0.24, 1);
      }
      .cell > .in {
        animation: unveil 2.2s cubic-bezier(0.3, 0.7, 0.2, 1) both, var(--af-photo-motion, stage-kb 70s linear both);
      }
      @keyframes unveil {
        from {
          opacity: 0;
          clip-path: inset(0 0 100% 0);
        }
        to {
          opacity: 1;
          clip-path: inset(0);
        }
      }

      /* Galeriefahrt: Wand und Boden in den Farben des Stils */
      .floor {
        left: 0;
        right: 0;
        bottom: 0;
        background: color-mix(in srgb, var(--af-ink) 5%, transparent);
        border-top: 1px solid color-mix(in srgb, var(--af-ink) 14%, transparent);
      }
      .wall {
        left: 0;
        top: 0;
        height: 100%;
        transition: transform var(--t) cubic-bezier(0.5, 0, 0.2, 1);
      }
      .wall > b {
        transform: translate(-50%, -56%);
        background: radial-gradient(closest-side, rgba(255, 243, 214, 0.3), transparent);
        opacity: 0.35;
        transition: opacity 2.5s ease;
      }
      .wall > b.on {
        opacity: 1;
      }
      .hung {
        --rim: #24201b;
        box-shadow: 0 0 0 14px #f6f3ec, 0 0 0 22px var(--rim), 0 34px 50px 10px rgba(0, 0, 0, 0.3);
      }
      .hung::after {
        content: "";
        position: absolute;
        inset: 0;
        box-shadow: inset 0 2px 7px rgba(0, 0, 0, 0.4);
      }
      .hung.fr-wood {
        --rim: #8b6239;
      }
      .hung.fr-white {
        --rim: #fffdf8;
      }
      .hung.fr-polaroid {
        box-shadow: 0 0 0 12px #faf8f3, 0 22px 0 12px #faf8f3, 0 34px 50px 10px rgba(0, 0, 0, 0.3);
      }
      .hung.fr-none {
        box-shadow: 0 34px 50px rgba(0, 0, 0, 0.34);
      }

      /* Abzüge auf dem Tisch */
      .stage.prints {
        background: radial-gradient(circle at 34% 24%, transparent 20%, color-mix(in srgb, var(--af-ink) 9%, transparent));
      }
      .print {
        background: #fbf8f1;
        transform: rotate(var(--r));
        box-shadow: 0 18px 30px rgba(0, 0, 0, 0.34);
      }
      .print > .ph,
      .print > .tint {
        inset: 16px 16px 46px;
      }
      .print::after {
        content: "";
        position: absolute;
        inset: 0;
        background: #14110c;
        opacity: 0;
        transition: opacity 1.6s ease;
      }
      .print.under::after {
        opacity: 0.3;
      }
      .print.drop {
        animation: drop 1.6s cubic-bezier(0.2, 0.8, 0.25, 1) backwards;
      }
      @keyframes drop {
        from {
          opacity: 0;
          transform: translate(var(--x), -46%) rotate(calc(var(--r) * -2.5)) scale(1.14);
        }
      }

      /* Schwebendes Foto, Geschichte */
      .shot.in {
        animation: appear 2.2s ease both;
      }
      @keyframes appear {
        from {
          opacity: 0;
        }
      }
      .back {
        left: -4%;
        top: -4%;
        width: 13.5%;
        height: 13.5%;
        transform: scale(8);
        transform-origin: 0 0;
        background: center / cover no-repeat;
        filter: blur(6px) brightness(0.62) saturate(1.15);
      }
      .veil {
        inset: 0;
        background: linear-gradient(to top, rgba(0, 0, 0, 0.5), transparent 46%);
      }
      .front {
        overflow: hidden;
        border-radius: calc(var(--af-moment-radius, 14px) * 0.7);
        box-shadow: 0 44px 80px rgba(0, 0, 0, 0.5);
        animation: hover 16s ease-in-out infinite alternate;
      }
      .front.plain {
        border-radius: 0;
        box-shadow: none;
        animation: none;
      }
      :host([calm]) .front {
        animation: none;
      }
      @keyframes hover {
        from {
          transform: translate(8px, 5px);
        }
        to {
          transform: translate(-8px, -5px);
        }
      }

      /* Detailreise */
      .stage > .trip {
        inset: 0 auto auto 0;
        transform-origin: 0 0;
        animation: none;
        transition: transform var(--t) cubic-bezier(0.45, 0, 0.25, 1);
      }

      /* Eine Geschichte */
      .stage.story::after {
        content: "";
        position: absolute;
        inset: 0 0 auto;
        height: 130px;
        background: linear-gradient(rgba(0, 0, 0, 0.38), transparent);
      }
      .stage > .bars {
        z-index: 1;
        left: 56px;
        right: 56px;
        top: 34px;
        display: flex;
        gap: 8px;
      }
      .bars b {
        flex: 1;
        height: 4px;
        border-radius: 4px;
        background: linear-gradient(#fff, #fff) 0 0 / 0 100% no-repeat rgba(255, 255, 255, 0.32);
        box-shadow: 0 0 6px rgba(0, 0, 0, 0.25);
      }
      .bars b.done {
        background-size: 100% 100%;
        transition: background-size 1.4s ease;
      }
      .stage > .title {
        inset: 0;
        display: grid;
        place-content: center;
        justify-items: center;
        gap: 14px;
        padding: 0 8%;
        text-align: center;
        color: #fff;
        background: rgba(0, 0, 0, 0.42);
        font-family: var(--af-display, var(--af-sans));
        font-variation-settings: var(--af-display-axes, normal);
        font-weight: var(--af-clock-weight, 300);
        font-size: calc(92px * var(--af-fs, 1));
        line-height: 1.05;
        opacity: 0;
        transition: opacity 1.6s ease;
      }
      .title.on {
        opacity: 1;
      }
      .title small {
        font-family: var(--af-sans);
        font-weight: 400;
        font-size: calc(28px * var(--af-fs, 1));
        line-height: 1.3;
      }

      :host([still]) *,
      :host([still]) *::after {
        animation: none !important;
        transition: none !important;
      }
    `];customElements.get("af-photo-stage")||customElements.define("af-photo-stage",Pe);var sd=(s,i)=>{let t=i.widgets.filter(r=>r.type==="media").flatMap(r=>r.options?.entities??[]),a=(t.length?t:Object.keys(s?.states??{}).filter(r=>r.startsWith("media_player."))).map(r=>s?.states[r]).filter(r=>r?.attributes.entity_picture);return(a.find(r=>r.state==="playing")??a.find(r=>r.state==="paused"))?.attributes.entity_picture},nd=Array.from({length:12},(s,i)=>{let t=e=>(Math.sin((i+1)*e)+1)/2;return`left:${(t(12.9)*96).toFixed(1)}%;--s:${(18+t(7.3)*46).toFixed(0)}px;--t:${(26+t(3.1)*22).toFixed(1)}s;--w:${(-t(5.7)*40).toFixed(1)}s;--o:${(.25+t(9.2)*.35).toFixed(2)};--dx:${((t(4.4)-.5)*160).toFixed(0)}px`}),ja=s=>Math.max(.2,Math.min(5,Number(s.motion_duration))),Ho={start:"flex-start",center:"center",end:"flex-end"},rd={start:"left",center:"center",end:"right"},Do=new Map,Ro={none:"none",line:"1px solid var(--af-line)",accent:"1.5px solid var(--af-accent)"},od={none:"none",soft:"0 8px 24px rgba(0, 0, 0, 0.14)",strong:"0 18px 48px rgba(0, 0, 0, 0.32)"},ld=new Set(["hometiles","playlists","pills","clock","date","dayclock","text","image","camera","card","infoline","important","wordclock","pixel","radar","map","news","daily","pet","balance","today","holidays"]),cd=new Set(["holidays","playlists","balance","daily"]),dd=new Set(["clock","date","text","infoline"]),hd=(s,i,t,e)=>e==="papierschnitt"&&s.look?.card!==!1&&dd.has(s.type)&&i.h<=t.rows/5&&i.y<t.rows/6&&i.x>=t.cols/2,Oo=(s,i,t)=>s.options?.layout!=="fullscreen"&&(s.look?.card??(!!i&&(!ld.has(s.type)||t==="papierschnitt"&&cd.has(s.type))&&s.options?.style!=="card"&&s.options?.variant!=="card")),pd=(s,i)=>{let t={...s},e=i.filter(r=>t[r]),a=(r,o)=>r.x<o.x+o.w&&o.x<r.x+r.w&&r.y<o.y+o.h&&o.y<r.y+r.h,n=Object.keys(s).filter(r=>!e.includes(r)).map(r=>s[r]).sort((r,o)=>r.y-o.y||r.x-o.x);for(let r of n){if(e.some(m=>a(t[m],r)))continue;let o=m=>m.x===r.x&&m.w===r.w,l=m=>m.y===r.y&&m.h===r.h,d=m=>e.find(u=>m(t[u])),h;(h=d(m=>o(m)&&m.y===r.y+r.h))?t[h]={...t[h],y:r.y,h:t[h].h+r.h}:(h=d(m=>o(m)&&m.y+m.h===r.y))?t[h]={...t[h],h:t[h].h+r.h}:(h=d(m=>l(m)&&m.x+m.w===r.x))?t[h]={...t[h],w:t[h].w+r.w}:(h=d(m=>l(m)&&m.x===r.x+r.w))&&(t[h]={...t[h],x:r.x,w:t[h].w+r.w})}return t},md=(s,i,t)=>s.reduce((e,a)=>e+a.w*Math.max(0,Math.min(a.y+a.h,t/2)-a.y),0)>=i*t/6,fd=(s,i,t,e,a)=>{let n=i.map(y=>s[y]).filter(Boolean);if(!n.length)return;let r=Math.min(...n.map(y=>y.x)),o=Math.min(...n.map(y=>y.y)),l={x:r,y:o,w:Math.max(...n.map(y=>y.x+y.w))-r,h:Math.max(...n.map(y=>y.y+y.h))-o};if(l.w*l.h>t.cols*t.rows/2)return;let d=t.cols-l.w,h=t.rows-l.h,m=[[l.x,l.y],[0,0],[d,0],[0,h],[0,h/2],...a?[]:[[d,h]]].map(([y,w])=>({...l,x:y,y:w})),u=m.map(y=>ht(t,y)),v=js(e,t.w/t.h,u.map(y=>({x:y.left/t.w,y:y.top/t.h,w:y.width/t.w,h:y.height/t.h})));if(!v)return;let b=m[v];return{dx:u[v].left-u[0].left,dy:u[v].top-u[0].top,flipX:b.x+b.w/2>t.cols/2,flipY:b.y+b.h/2<t.rows/2}},Ua=(s,i,t,e,a)=>{let n=va(s.background??{type:"none"},i);return n.type==="photo"&&!!i&&(!!i.scene||n.layout==="mat"||!!i.more?.length)&&Wa(t,e,a)},ud=(s,i)=>{let t=s.x+s.w/2-i.x-i.w/2,e=s.y+s.h/2-i.y-i.h/2,a=Math.min(s.w/i.w,s.h/i.h);return Math.abs(t)+Math.abs(e)<1&&Math.abs(a-1)<.01?void 0:`translate(${t.toFixed(1)}px, ${e.toFixed(1)}px) scale(${a.toFixed(3)})`},Vt=class extends st{constructor(){super(...arguments);this.bare=!1;this.far=!1;this.openable="view";this.hinting=!1;this.motionCss="";this.photo=null;this.grid=gt.landscape;this.orientation="landscape";this.refresh=()=>this.requestUpdate();this.lifeAt=Math.round(Date.now()/100)/10%86400;this.moving=!1;this.held=!1;this.tileCtxs=new Map;this.sizes=new Map}act(t,e){let a=t[e];a&&this.dispatchEvent(new CustomEvent("af-action",{detail:{action:a,widget:t},bubbles:!0,composed:!0}))}onDown(t){this.held=!1,clearTimeout(this.holdTimer),t.hold_action&&(this.holdTimer=window.setTimeout(()=>{this.held=!0,this.act(t,"hold_action")},600))}onClick(t,e){clearTimeout(this.holdTimer),this.held?(this.held=!1,t.stopPropagation()):e.tap_action?(t.stopPropagation(),this.act(e,"tap_action")):t.currentTarget.querySelector(Rt[e.type]?.tag??"none")?.pickItem?.(t.composedPath())?t.stopPropagation():ie(e,this.ctx?.still,this.openable)&&(t.stopPropagation(),this.dispatchEvent(new CustomEvent("af-detail",{detail:{widget:e,el:t.currentTarget.querySelector(Rt[e.type].tag),path:t.composedPath()},bubbles:!0,composed:!0})))}connectedCallback(){super.connectedCallback(),da.addEventListener("change",this.refresh),this.tick=window.setInterval(()=>{(this.moving||this.page?.widgets?.some(t=>t.show_if?.length))&&this.requestUpdate()},3e4)}disconnectedCallback(){super.disconnectedCallback(),da.removeEventListener("change",this.refresh),clearInterval(this.tick),clearTimeout(this.idleTimer)}tileCtx(t){let e=this.keep?.has(t.id)?this.calmCtx:this.wctx,a=t.look??{},n=Number(a.motion_duration)>0&&a.motion!=="off";if(!e?.motion||!a.motion&&!n)return e;let r=`${t.id}|${e===this.calmCtx}|${a.motion??""}|${a.motion_duration??""}`,o=this.tileCtxs.get(r);return o||(o={...e,motion:{...e.motion,...a.motion?{style:a.motion}:{},...n?{duration:ja(a)}:{}}},this.tileCtxs.set(r,o)),o}get ownTheme(){let t=this.page;if(!(!t?.theme||t.palette==="night"||!["none","color"].includes(t.background?.type??"none"))&&!$t.find(e=>e.id===this.ctx?.theme)?.still)return Ye(t.theme).theme}willUpdate(t){if(t.has("photo")&&(this.view=void 0),!t.has("ctx")&&!t.has("page")&&!t.has("motionAt")&&this.wctx)return;let e=this.ownTheme,a=e?$t.find(l=>l.id===e):void 0,n=Ue(this.ctx?.config?.design,this.page,e??this.ctx?.theme),r=n.idle==="live"&&(this.page?.palette==="night"||this.ctx?.still)?{...n,idle:"off"}:n;this.wctx=this.ctx&&{...this.ctx,...a&&{theme:a.id,tiles:!!a.tiles,flap:!!a.flap},motion:r,motionAt:this.motionAt,night:this.page?.palette==="night"};let o=(this.page?.widgets??[]).filter(l=>l.type==="rooms").flatMap(l=>(l.options?.rooms??[]).flatMap(d=>d.windows??[]));this.wctx&&(this.wctx.told=o),this.farCtx=this.wctx&&{...this.wctx,far:!0},this.calmCtx=this.wctx&&{...this.wctx,calm:!0},this.tileCtxs.clear(),(t.has("page")||t.has("ctx"))&&(clearTimeout(this.idleTimer),this.removeAttribute("breathe"),!this.away&&r.idle==="breathe"&&r.style!=="off"&&!this.ctx?.still&&!this.ctx?.calm&&(this.idleTimer=window.setTimeout(()=>this.setAttribute("breathe",""),9e4))),this.motionCss=Object.entries({...Ge(r),...this.ctx?.saver&&{"--af-live":"paused"}}).map(([l,d])=>`${l}:${d??"initial"}`).join(";")}firstUpdated(){if(!this.from?.size||matchMedia("(prefers-reduced-motion: reduce)").matches)return;let t=parseFloat(this.style.getPropertyValue("--t"))*720;for(let e of this.renderRoot.querySelectorAll(".cell.stay")){let a=this.from.get(e.dataset.widget??"");if(!a||!e.offsetWidth||!e.offsetHeight)continue;let n=ud(a,{x:e.offsetLeft,y:e.offsetTop,w:e.offsetWidth,h:e.offsetHeight});n&&e.animate([{transform:n},{transform:"none"}],{duration:t,easing:"cubic-bezier(0.65, 0, 0.2, 1)"})}}renderWidget(t,e,a,n=this.tileCtx(t),r){let o=Rt[t.type],l=this.ctx?.gap!=null?(this.ctx.gap-this.grid.gap)/2:0,d=ht(r?.g??(this.busy?.lift?{...this.grid,h:this.grid.h-this.busy.lift}:this.grid),e),h={left:d.left+l+(r?.dx??0),top:d.top+l+(r?.dy??0),width:d.width-2*l,height:d.height-2*l},m=t.options??{},u=t.type==="dayclock"?"center":void 0,v=Ot(m.typeface),b=t.look??{},y=(A,X)=>`color-mix(in srgb, ${A} ${X}%, transparent)`,w=[`left:${h.left}px;top:${h.top}px;width:${h.width}px;height:${h.height}px;--af-i:${a}`,v?`--af-display:${v};--af-sans:${v}`:"",`--af-align:${Ho[m.align??u]??"flex-start"}`,`--af-valign:${Ho[m.valign??u]??"flex-start"}`,`--af-text-align:${rd[m.align??u]??"left"}`,b.accent?`--af-accent:${b.accent};--af-accent-soft:${y(b.accent,14)}`:"",b.ink?`--af-ink:${b.ink};--af-ink-2:${y(b.ink,66)};--af-ink-3:${y(b.ink,40)};color:${b.ink}`:"",b.opacity!=null?`opacity:${Math.max(0,Math.min(100,Number(b.opacity)))/100}`:"",b.padding!=null?`padding:${Number(b.padding)}px;--af-card-pad:${Number(b.padding)}px`:"",b.motion==="off"?"--af-bar-anim:none;--af-curve-anim:none;--af-ring-anim:none;--af-dot-anim:none;--af-card-anim:none;--af-glide:0s;--af-live:paused":"",b.motion!=="off"&&Number(b.motion_duration)>0?`--af-tempo:${ja(b)/ca};--af-glide:${(.9*ja(b)/ca).toFixed(2)}s`:"",b.bg?`--af-card:${b.bg};--af-field:initial;--af-seam:initial`:"",b.bg_opacity!=null?`--af-card-alpha:${Math.max(0,Math.min(100,Number(b.bg_opacity)))}%`:"",b.radius!=null?`--af-card-radius:${Number(b.radius)}px`:"",b.border?`--af-card-border:${Ro[b.border]};--af-card-rule:${Ro[b.border]}`:"",b.glass===!0?"--af-card-filter:blur(22px) saturate(1.4)":b.glass===!1?"--af-card-filter:none":"",b.shadow?`--af-card-shadow:${od[b.shadow]}`:""].filter(Boolean).join(";");if(!o)return p`<div class="cell" style=${w}><div class="unknown">${c("Unbekanntes Widget \u201E{type}\u201C",{type:t.type})}</div></div>`;ct([t.type]);let x=Wr(o.tag),M=this.past&&Ka.has(t.type)?this.past:void 0,T=ie(t,this.ctx?.still,this.openable),k=t.type==="media"&&this.page?.background?.type==="music",_=Oo(t,this.ctx?.tiles&&!k,this.ctx?.theme),S=!_&&this.ctx?.config?.design?.motif!=="none"&&hd(t,e,this.grid,this.ownTheme??this.ctx?.theme),O=m.size==="small"?Math.min(h.width,Math.max(h.width/2,h.height*1.8)):h.width,K=["cell",m.layout==="fullscreen"?"full":"",t.tap_action||t.hold_action?"act":"",T?"opens":"",_?`boxed f${a%5}`:S?"slip":"",this.keep?.has(t.id)?"stay":"",this.past&&!M?"present":"",this.away?.[t.id]?"away":""].filter(Boolean).join(" "),N=b.size&&Number(b.size)!==100?`zoom:${Number(b.size)/100}`:"";return p`<div
      class=${K}
      style=${S?`${w};--slip:${Math.round(h.height*.15)}px;--slip-l:${h.left+h.width-O}px;--slip-w:${O}px`:w}
      data-widget=${t.id}
      ?inert=${!!this.ctx?.preview&&!T||!!this.away?.[t.id]}
      @pointerdown=${()=>this.onDown(t)}
      @pointerup=${()=>clearTimeout(this.holdTimer)}
      @pointerleave=${()=>clearTimeout(this.holdTimer)}
      @click=${A=>this.onClick(A,t)}
    >
      ${Vr`<${x} style=${N} ?nolabel=${b.label===!1} .hass=${M?.hass??this.hass} .options=${m} .ctx=${M?Eo(M,n):n}></${x}>`}
      ${T&&m.variant!=="ticker"?p`<i class="more ${this.hinting?"on":""}" aria-hidden="true">${I("expand")}</i>`:g}
    </div>`}updated(){ei(this.renderRoot,this.page?.css);for(let t of this.renderRoot.querySelectorAll(".cell[data-widget]")){let e=t.dataset.widget,a=`${t.style.width}x${t.style.height}`;this.sizes.has(e)&&this.sizes.get(e)!==a&&t.firstElementChild?.requestUpdate?.(),this.sizes.set(e,a)}}weatherBackdrop(t,e){let a=t.widgets.find(r=>r.type==="weather"&&r.options?.entity)?.options.entity??Object.keys(this.hass?.states??{}).find(r=>r.startsWith("weather.")),n=a?this.hass?.states[a]:void 0;return n?p`<div class="wbg ${e}" aria-hidden="true">${this.ctx?.still?I(Pt(n.state)):Qt(n.state,ni(n.attributes))}</div>`:g}cameraSource(t){let e=t.background??{type:"none"},a=(e.sources??[]).filter(r=>r?.url);if(!a.length)return{entity:e.entity,url:e.url,refresh:e.refresh,name:e.name};if(this.camPick?.page!==t.id){let r=((Do.get(t.id)??-1)+1)%a.length;Do.set(t.id,r),this.camPick={page:t.id,index:r}}let n=a[this.camPick.index%a.length];return{url:n.url,refresh:n.refresh??e.refresh,name:n.name}}smartPlace(t,e,a){if(t.pair||t.fit)return;let n=pe(t.url);if(n===void 0&&this.ctx?.still&&(this.lumaLate=t.url),this.lumaLate!==t.url)return n===void 0&&this.lumaFor!==t.url&&(this.lumaFor=t.url,Yt(t.url).then(()=>this.requestUpdate())),n?fd(e,a,this.grid,n,!!t.credit||!!(this.page?.background.place_date&&yt(t))):void 0}moodCss(t){let e=this.photo.url;if(this.mood?.url!==e){let r=this.mood={url:e};he(e).then(o=>{!o||this.mood!==r||(r.hsl=o[0],this.requestUpdate())})}let a=this.mood?.hsl;if(!a)return"";let n=r=>`hsl(${Math.round(a.h)} ${Math.round(Math.min(a.s,.38)*100)}% ${r}%)`;return t==="light"?`;background:linear-gradient(160deg,${n(92)},${n(82)})`:`;background:linear-gradient(160deg,${n(24)},${n(11)})`}renderPics(t,e,a,n,r){let o=this.grid,l=!t.more?.length,d=l?48:28,h=a?.pics??{left:d,top:d,width:o.w-2*d,height:o.h-2*d},m=[t,...t.more??[]],u=Na(m.map(Mt),h.width,h.height,18,e.layout==="row"),v=e.photo_motion??this.ctx?.config?.photos?.motion;return m.map((b,y)=>{let w=u[y];return p`<div
        class="pic ${e.frame?`fr-${e.frame} ${l?"":"thin"}`:l?n?"lift":"mat":""}"
        style="left:${w.left+h.left}px;top:${w.top+h.top}px;width:${w.width}px;height:${w.height}px"
      ><i style="background-image:${Q(b.url)};${Ce(b.url,l||e.photo_motion||v==="off"?v:"soft")}"></i>${r==="accent"||r==="duotone"?p`<div class="tint ${r}" style="inset:0"><i></i><i></i><i></i></div>`:g}</div>`})}renderStage(t,e,a,n,r){let o=e.photo_motion??this.ctx?.config?.photos?.motion;return p`<af-photo-stage
      .photo=${t}
      .area=${a}
      .size=${{w:this.grid.w,h:this.grid.h}}
      .from=${this.motionAt}
      .pace=${e.pace}
      .frame=${e.frame}
      .motion=${o}
      .tint=${r}
      .headed=${n}
      ?calm=${o==="off"}
      ?still=${!!this.ctx?.still||this.page?.palette==="night"||matchMedia("(prefers-reduced-motion: reduce)").matches}
      @af-photo=${l=>{this.view=l.detail,this.requestUpdate()}}
    ></af-photo-stage>`}stageCaption(t,e,a,n){let r=[t,...t.more??[]],{at:o,of:l}=this.view??{at:0,of:"one"},d=r[o]??t,h={...d,more:l==="all"?r.filter(v=>v!==d):void 0},m=this.renderCaption(h,l==="none"?{...e,place_date:!1}:e,a,n),u=e.place_date&&l!=="none"?yt(h):void 0;return B(`${u?.title}|${u?.sub}|${h.credit}`,m)}renderCaption(t,e,a,n){let r=e.place_date?yt(t):void 0;if(!r)return t.credit?a?this.capBox(p`<small>${t.credit}</small>`,n,a):p`<div class="credit">${t.credit}</div>`:g;let o=p`<b>${r.title}</b>${r.sub?p`<span class="num">${r.sub}</span>`:g}${t.credit?p`<small>${t.credit}</small>`:g}`;return a?this.capBox(o,n,a):p`<div class="cap free">${o}</div>`}capBox(t,e,{g:a,dx:n,dy:r,o}){let l=ht(a,o==="portrait"?{x:0,y:a.rows-1,w:4,h:1}:{x:8,y:a.rows-2,w:4,h:e?1:2});return p`<div class="cap ${o==="portrait"?"left":e?"end":""}" style="left:${l.left+n}px;top:${l.top+r}px;width:${l.width}px;height:${l.height}px">${t}</div>`}render(){let t=this.page;if(!t)return g;let e=va(t.background??{type:"none"},this.photo),a={display:this.ctx?.displayId,orientation:this.orientation},n=(t.widgets??[]).filter(C=>tt(this.hass,C.show_if,a)),r=Wt(t.widgets??[],this.orientation),o=n.filter(C=>r[C.id]),l=this.far?Jt(this.hass,t,a):void 0,d=e.type==="photo"?this.photo?.scene:void 0,h=e.type==="photo"&&!d&&!!this.photo?.more?.length,m=!h,u=!l&&Ua(t,this.photo,o,this.orientation,this.grid),v=!!e.photo_mood&&t.palette!=="night"&&!this.getRootNode().host?.hasAttribute?.("eink"),b=u?$o(this.grid,this.orientation,this.busy,d?[1.5]:[this.photo,...this.photo.more??[]].map(Mt),m&&!d?48:28,m&&!v?34:18,e.layout==="row"):void 0,y=b&&Wa(o,b.o,b.g),w=y&&b.o==="landscape"&&!this.photo.credit&&!(e.place_date&&yt(this.photo))?o.find(C=>C.type==="important"):void 0;y&&w&&(y[w.id]={...y[w.id],y:this.grid.rows-_e.landscape,h:2});let x=y??pd(r,o.map(C=>C.id)),M=this.busy?.lift?{...this.grid,h:this.grid.h-this.busy.lift}:this.grid,T=this.fixed?.length&&!l?Ci(this.fixed,t,M,this.orientation,{framed:!!y,shown:o}):void 0,k=T?this.fixed.filter(C=>!T.away[C.id]).map(C=>ht(M,se(C,this.orientation))):[],_=T?.room&&Ia(M,T.room),S=(C,Gt=_?.dx??0,Zl=_?.dy??0)=>{let na=ht(_?.g??this.grid,x[C.id]);return{...na,left:na.left+Gt,top:na.top+Zl}},O=[...o].sort((C,Gt)=>x[C.id].y-x[Gt.id].y||x[C.id].x-x[Gt.id].x),K=t.palette==="night",N=this.ctx?.ambient,A=K||this.ctx?.still?"none":e.ambient??N?.type??"signature",X=A==="scene"?this.ctx?.config?.design?.motif==="none"?void 0:Fr(this.wctx?.theme):La(A)?A:void 0,G=e.type==="none"&&!e.weather_art?X:void 0,ot=(A==="scene"||La(A))&&!G?"signature":A,J=this.wctx?.motion?.idle!=="off",z=!!customElements.get("af-scene");G&&J&&!z&&import("./scene-EB7TRQKO.js").then(this.refresh,()=>{}),this.moving=!!G&&J&&z;let P=e.type==="color"&&e.color,E=!!d&&["float","journey","story"].includes(d),R=e.type==="photo"&&(!y||E)||e.type==="camera"||e.type==="music",j=e.type==="music"?sd(this.hass,t):void 0,H=this.cameraSource(t),it=this.photo?Ce(this.photo.url,e.photo_motion??this.ctx?.config?.photos?.motion):"",dt=this.getRootNode().host,Be=dt?.hasAttribute?.("evening")??!1,Wl=R&&!K&&dt?.getAttribute?.("mode")==="light"?Xe(this.ctx?.theme,C=>!!dt.style.getPropertyValue(C)&&!dt.hostLook?.dyed.has(C),dt.hostLook?.colorSource("dark")):"",Vl=[K?"night":"",!this.bare&&this.moving&&Ir(this.wctx?.theme)?"moving":"",R?"onphoto":"",K||P||R||ot==="flow"?"flat":"",this.bare?"bare":""].join(" "),Ne=e.type==="photo"&&e.smart_place&&!this.photo?.quiz&&!y&&!h&&!d&&this.photo?this.smartPlace(this.photo,x,o.map(C=>C.id)):void 0,Ut=Ne&&(_||o.some(C=>k.some(Gt=>Ba(Gt,S(C,Ne.dx,Ne.dy)))))?void 0:Ne,ce=e.type==="photo"&&!e.original?this.ctx?.config?.design?.photo_tint:void 0,ta=e.type==="photo"&&!d&&!this.ctx?.still?e.fx:void 0,Kl=!this.bare&&ot==="signature"&&J&&e.type!=="photo"&&!R&&!e.weather_art?uo(this.wctx?.theme,this.lifeAt,N,this.ctx?.lite,this.ctx?.saver):void 0,jl=e.weather_art?this.weatherBackdrop(t,e.weather_art):g,$s=dt?.getAttribute?.("mode"),ea=this.ownTheme,We=(this.mode??$s)==="light"?"light":"dark",Ms=ea?{...dt?.hostLook?.colorSource("dark"),set:void 0}:dt?.hostLook?.colorSource(We),Ul=`${ea?`${gn(ea,We,Ms)};font-family:var(--af-sans);`:""}${this.moving?mn(this.wctx?.theme,We,Ms??{},Date.now(),N?.strength):""}`,zs=go(this.hass?.states["sun.sun"],Date.now()),Gl=this.moving&&!this.bare?p`<af-scene .kind=${G} .w=${this.grid.w} .h=${this.grid.h} .strength=${N?.strength??1} .speed=${N?.speed??"slow"} .at=${this.lifeAt} .tint=${N?.color} .dark=${We==="dark"} .night=${zs.night} .p=${zs.p} .rest=${!!this.ctx?.saver}></af-scene>`:void 0,Ss=y&&v&&!E?this.moodCss($s):"",Ts=Math.max(this.busy?.w&&!this.busy.top&&(!this.busy.left||this.busy.w>this.grid.w-500)?this.busy.h+16:0,...k.filter(C=>C.left+C.width>this.grid.w-500&&C.top+C.height>this.grid.h-160).map(C=>Math.round(this.grid.h-C.top+16))),Yl=!b&&Ts?`;--af-busy:${Ts}px`:"";l&&ct(["important"]);let qs=l?.type==="balance"?this.renderWidget(l,{x:0,y:0,w:this.grid.cols,h:this.grid.rows},0,this.farCtx):l?p`<div class="cell farview" data-widget=${l.id}><af-far .hass=${this.hass} .options=${l} .ctx=${this.wctx}></af-far></div>`:ut(o,C=>C.id,C=>this.renderWidget(y?ko(C,y[C.id],b.g,b.o):C,x[C.id],O.indexOf(C),void 0,b??_)),ia=e.shade??(!l&&!this.ctx?.tiles&&md(o.filter(C=>!Oo(C)).map(C=>x[C.id]),this.grid.cols,this.grid.rows)?"wide":""),_s=o.some(C=>C.type==="important"),aa=e.type==="photo"&&!l?this.photo?.quiz:void 0,Et=aa&&Mo(this.grid,[...o.map(C=>S(C)),...k],this.busy,aa.kind),sa=this.photo&&e.type==="photo"?aa?g:d?this.stageCaption(this.photo,e,b,_s):this.renderCaption(this.photo,e,b,_s):g,Ve=b&&{...b.pics};if(d&&Ve&&!o.length&&!this.photo.credit&&!(e.place_date&&[this.photo,...this.photo.more??[]].some(C=>yt(C)))){let C=ht(b.g,{x:0,y:b.g.rows-1,w:1,h:1});Ve.height=C.top+C.height+b.dy-Ve.top}let Xl=!l&&!o.some(C=>x[C.id].y<this.grid.rows*.66&&x[C.id].y+x[C.id].h>this.grid.rows*.33);return p`<div class="root ${Vl} ${b?"framed":""}" style=${`${Ul}${this.motionCss}${Ss}${Yl};${Wl}${P&&!this.bare?`background-color:${e.color}`:""}`}>
      ${this.photo&&d?p`${this.renderStage(this.photo,e,Ve??{left:28,top:28,width:this.grid.w-56,height:this.grid.h-56},Xl,ce)}${y&&(!E||d==="float")||e.shade==="none"?g:p`<div class="shade ${ia}"></div>`}${sa}`:e.type==="photo"&&this.photo&&(y||h)?p`<div>${this.renderPics(this.photo,e,b,!!Ss,ce)}</div>${y||e.shade==="none"?g:p`<div class="shade ${ia}"></div>`}${sa}`:e.type==="photo"&&this.photo?p`${this.photo.pair?p`<div class="photo duo" style=${it}><i style="background-image:${Q(this.photo.url)}"></i><i style="background-image:${Q(this.photo.pair)}"></i></div>`:p`<div class="photo ${this.photo.fit?"fit":""}" style="background-image:${Q(this.photo.url)};--img:${Q(this.photo.url)};${it}"></div>`}
            ${ce==="accent"||ce==="duotone"?p`<div class="tint ${ce}"><i></i><i></i><i></i></div>`:g}
            ${ta?p`<div class="pfx ${ta}">${ta==="bokeh"?nd.map(C=>p`<i style=${C}></i>`):g}</div>`:g}
            ${e.shade==="none"?g:p`<div class="shade ${ia}" style=${Ut?`transform:scale(${Ut.flipX?-1:1},${Ut.flipY?-1:1})`:""}></div>`}
            ${sa}`:g}
      ${this.photo&&e.type==="photo"&&(d||y||h)&&this.openable==="control"?p`<div class="photo calm" style="background-image:${Q(this.photo.url)}"></div>`:g}
      ${e.type==="music"?p`<div class="mbg ${j?"":"none"}" style=${j?`background-image:${Q(j)}`:""}></div>
            <div class="mveil"></div>`:g}
      ${e.type==="camera"&&(H.entity||H.url)?p`<af-camera-view
              class="bgcam"
              .hass=${this.hass}
              .entity=${H.url?void 0:H.entity}
              .url=${H.url}
              .mode=${H.refresh===0?"live":"snapshot"}
              .refresh=${H.refresh??20}
              .osd=${c("Kamera").toUpperCase()}
            ></af-camera-view>
            ${e.shade==="none"?g:p`<div class="shade cam ${e.shade??""}"></div>`}
            ${H.name?p`<div class="credit">${H.name}</div>`:g}`:g}
      ${!this.bare&&!["none","signature"].includes(ot)&&!G?p`<af-ambient .type=${ot} .strength=${N?.strength??1} .speed=${N?.speed??"slow"} .calm=${Be} .tint=${N?.color} .small=${!!this.ctx?.preview} .rest=${!!this.ctx?.saver}></af-ambient>`:g}
      ${Gl??g}
      ${Kl??g}
      ${jl}
      ${Et?p`<af-photo-quiz
            class=${Et.low?"":"top"}
            data-align=${Et.align}
            style="left:${Et.left}px;top:${Et.top}px;width:${Et.width}px;height:${Et.height}px"
            .photo=${this.photo}
            .from=${this.motionAt}
            ?still=${!!this.ctx?.still}
          ></af-photo-quiz>`:g}
      ${Et?.blocked?g:e.type==="photo"&&e.smart_place?p`<div class="placed ${this.ctx?.still?"still":""}" style=${Ut?`transform:translate(${Ut.dx}px,${Ut.dy}px)`:""}>${qs}</div>`:qs}
    </div>`}};Vt.properties={hass:{attribute:!1},past:{attribute:!1},page:{attribute:!1},ctx:{attribute:!1},photo:{attribute:!1},busy:{attribute:!1},grid:{attribute:!1},orientation:{attribute:!1},motionAt:{attribute:!1},keep:{attribute:!1},bare:{attribute:!1},from:{attribute:!1},far:{type:Boolean},mode:{attribute:!1},openable:{attribute:!1},hinting:{type:Boolean},fixed:{attribute:!1},away:{attribute:!1}},Vt.styles=[Qe,Ze,Xt,ri,vo,Ei,q`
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
          var(--ground-art, var(--af-bg-art, none));
        background-size: 100% 100%, 100% 100%, 100% 100%, var(--af-bg-size, auto);
        color: var(--af-ink);
        overflow: hidden;
      }
      .root.flat {
        background-image: none;
      }
      /* Bewegtes Bild: ersetzt die Figuren im stehenden Hintergrund (af-scene) */
      @media (prefers-reduced-motion: no-preference) {
        .root.moving {
          --ground-art: none;
        }
      }
      /* Der Hintergrund steht als eigene Ebene darunter (af-ground) – die Seite bringt nur ihren Inhalt mit */
      .root.bare {
        background: none;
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
      :host(.keep:not(.out)) .root > :not(.stay, .life) {
        animation: af-in calc(var(--t) * 0.7) ease calc(var(--t) * 0.26) backwards;
      }
      /* die alte Seite liegt oben (display.ts) und ohne eigene Fläche – sonst verschwände sie sofort statt überzublenden */
      :host(.keep.out) .root {
        background: none;
      }
      :host(.keep.out) .root > :not(.stay, .life) {
        animation: af-out calc(var(--t) * 0.52) ease both;
      }
      :host(.keep.out) .root > :is(.stay, .life) {
        visibility: hidden;
      }
      .cell.stay {
        animation: none;
        --af-bar-anim: none;
        --af-curve-anim: none;
        --af-ring-anim: none;
        --af-dot-anim: none;
      }
      /* Kaskade: die Karten kommen einzeln, schräg versetzt, und gehen ebenso */
      :host(.t-cascade:not(.out)) .cell:not(.stay) {
        animation: af-cas-in calc(var(--t) * 0.5) cubic-bezier(0.16, 1, 0.3, 1) both;
        animation-delay: calc(var(--t) * 0.16 + var(--af-i, 0) * 85ms);
      }
      :host(.t-cascade.out) .cell {
        animation: af-cas-out calc(var(--t) * 0.36) cubic-bezier(0.5, 0, 0.75, 0) both;
        animation-delay: calc(var(--af-i, 0) * 50ms);
      }
      @keyframes af-cas-in {
        from {
          opacity: 0;
          transform: translate(46px, 26px) scale(0.955);
        }
      }
      @keyframes af-cas-out {
        to {
          opacity: 0;
          transform: translate(-34px, -14px) scale(0.975);
        }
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
      /* Darüber liegt ein Raum zum Bedienen: nur der Hintergrund bleibt, statt mehrerer Bilder eines */
      /* Feste Kacheln: eine Ebene über der Seite – daneben geht jede Berührung an die Seite darunter */
      :host(.standing) {
        z-index: 1;
        pointer-events: none;
      }
      :host(.standing) .cell {
        pointer-events: auto;
        transition: opacity 0.6s var(--af-ease, ease), visibility 0s;
      }
      .cell.away.away {
        visibility: hidden;
        opacity: 0 !important;
        pointer-events: none;
        transition: opacity 0.35s var(--af-ease, ease), visibility 0s 0.35s;
      }
      :host([quiet]) :is(.cell, .cap, .credit, .farview) {
        opacity: 0 !important;
        transition: opacity 0.4s;
      }
      .photo.calm {
        opacity: 0;
        visibility: hidden;
        transition: opacity 0.45s, visibility 0s 0.45s;
      }
      :host([quiet]) .photo.calm {
        opacity: 1;
        visibility: visible;
        transition-delay: 0s;
      }
      .cell.act > * {
        transition: transform 0.15s ease;
      }
      .cell.act:active > * {
        transform: scale(0.97);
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
      /* Kacheln ohne eigene Fläche bis nach oben: gleichmäßig abdunkeln, der Verlauf reicht nur für Text unten */
      .shade.wide::after {
        content: "";
        position: absolute;
        inset: 0;
        background: rgba(6, 8, 7, 0.5);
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
      /* Bilderrahmen: Passepartout, Collage, Dreierreihe – jedes Foto ganz, nichts beschnitten */
      .pic {
        position: absolute;
        box-sizing: border-box;
        overflow: hidden;
        border-radius: calc(var(--af-moment-radius, 14px) * 0.5);
        filter: var(--af-photo-filter, none);
      }
      /* Musik kommt oder geht: Bilder und Zeile gleiten an ihren neuen Platz */
      .pic,
      .root.framed :is(.cell, .cap) {
        transition: left 0.9s, top 0.9s, width 0.9s, height 0.9s;
        transition-timing-function: cubic-bezier(0.22, 0.8, 0.24, 1);
      }
      .pic > i {
        position: absolute;
        inset: 0;
        background: #050706 center / cover no-repeat;
        animation: var(--af-photo-motion, kb 70s linear both);
      }
      .pic:nth-child(even) > i {
        animation-direction: reverse;
      }
      .pic.mat {
        border-radius: 0;
        box-shadow: 0 0 0 1px rgba(0, 0, 0, 0.35), 0 0 0 16px #f6f3ec, 0 0 0 17px rgba(60, 50, 35, 0.3), 0 22px 44px rgba(0, 0, 0, 0.2);
      }
      .pic.mat::after {
        content: "";
        position: absolute;
        inset: 0;
        box-shadow: inset 0 2px 7px rgba(0, 0, 0, 0.4);
      }
      /* Rahmen nach Wahl; mehrere Bilder nebeneinander bekommen einen schmaleren (Abstand 18 px) */
      .pic:is(.fr-white, .fr-black, .fr-wood, .fr-polaroid) {
        --m: 14px;
        --r: 22px;
        border-radius: 0;
        box-shadow: 0 0 0 var(--m) #f6f3ec, 0 0 0 var(--r) var(--rim), 0 22px 44px rgba(0, 0, 0, 0.28);
      }
      .pic:is(.fr-white, .fr-black, .fr-wood, .fr-polaroid).thin {
        --m: 4px;
        --r: 8px;
      }
      .pic.fr-white {
        --rim: #fffdf8;
      }
      .pic.fr-black {
        --rim: #1b1916;
      }
      .pic.fr-wood {
        --rim: #8b6239;
      }
      .pic.fr-polaroid {
        --m: 12px;
        rotate: -1.2deg;
        box-shadow: 0 0 0 var(--m) #faf8f3, 0 calc(var(--m) * 1.4) 0 var(--m) #faf8f3, 0 26px 40px 4px rgba(0, 0, 0, 0.3);
      }
      .pic.fr-polaroid:nth-child(even) {
        rotate: 1.4deg;
      }
      .pic.fr-polaroid.thin {
        --m: 6px;
      }
      .pic.fr-none,
      .pic.lift {
        border-radius: calc(var(--af-moment-radius, 14px) * 0.7);
        box-shadow: 0 24px 60px rgba(0, 0, 0, 0.32);
      }
      /* Ort und Aufnahmezeit */
      .cap {
        position: absolute;
        display: flex;
        flex-direction: column;
        justify-content: center;
        text-align: right;
        font-family: var(--af-sans);
        color: var(--af-ink);
        line-height: 1.2;
        text-shadow: var(--af-photo-shadow, none);
      }
      /* Inszenierung: die Beschriftung wechselt mit dem Foto */
      af-photo-stage ~ :is(.cap, .credit) {
        animation: af-in 1.4s ease 0.5s both;
      }
      .cap.free {
        right: 56px;
        bottom: max(56px, calc(var(--af-dock, 0px) + 14px), var(--af-busy, 0px));
        max-width: 420px;
      }
      .cap.end {
        justify-content: flex-end;
        padding-bottom: 6px;
      }
      .cap.left {
        text-align: left;
      }
      .cap b {
        font-size: calc(34px * var(--af-fs, 1));
        font-weight: 600;
        overflow-wrap: anywhere;
      }
      .cap span {
        font-size: calc(22px * var(--af-fs, 1));
        color: var(--af-ink-2);
      }
      .cap small {
        font-size: calc(15px * var(--af-fs, 1));
        color: var(--af-ink-3);
        margin-top: 4px;
      }
      .credit {
        position: absolute;
        right: 56px;
        bottom: max(56px, calc(var(--af-dock, 0px) + 14px), var(--af-busy, 0px));
        max-width: 380px;
        text-align: right;
        font: calc(15px * var(--af-fs, 1)) / 1.4 var(--af-sans);
        color: var(--af-ink-3);
      }
      .cell {
        position: absolute;
        display: flex;
        box-sizing: border-box;
        /* ohne Karte: Abstand zur nächsten Überschrift, und bei randlosen Stilen einer zum Bildschirmrand */
        --af-open-gap: 14px;
        padding: var(--af-loose-pad, 0);
        /* Karten nacheinander – erst, wenn der Seitenwechsel die Seite weitgehend eingeblendet hat */
        animation: var(--af-card-anim, af-card-in 1.1s cubic-bezier(0.22, 0.8, 0.24, 1) both);
        animation-duration: calc(0.9s * var(--af-tempo, 1));
        animation-delay: calc(var(--af-motion-delay, 0s) + var(--af-i, 0) * var(--af-stagger, 0ms));
      }
      /* Bildschirmfüllendes Video: jede Verschiebung der Kachel hielte „fixed“ in ihr fest */
      .cell.full {
        animation: none;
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
      /* Ruhe-Atmen: ganz langsam heller und dunkler, Karten leicht versetzt */
      /* Zeitreise: diese Kachel kennt nur das Jetzt */
      .cell {
        transition: filter 0.5s;
      }
      .cell.present {
        filter: opacity(0.34) saturate(0.4);
      }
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
        inset: var(--af-far-inset, 56px 56px max(56px, calc(var(--af-dock, 0px) + 28px)));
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
        /* Inhalte, die bis an den Kartenrand reichen (Farbflächen): ungültig bei Karten ohne Seitenrand, dann 0 */
        --af-bleed: calc(-1 * var(--af-card-pad, 28px));
        --af-open-gap: 0px;
        /* Farbfeld: jede Kachel ein eigener Ton; das Haar darüber hinaus schließt Rundungslücken im Raster */
        --af-field: var(--af-field-1);
        --af-seam: 0 0 0 1px var(--af-field);
        background:
          /* Zierde des Stils auf der Karte (z. B. Schrauben) */
          var(--af-card-art, none),
          linear-gradient(var(--af-card-tint, var(--af-cover-tint)), var(--af-card-tint, var(--af-cover-tint))),
          color-mix(in srgb, var(--af-field, var(--af-card, var(--af-surface))) var(--af-card-alpha, 100%), transparent);
        border: var(--af-card-border, 1px solid var(--af-line));
        border-top: var(--af-card-rule, var(--af-card-border, 1px solid var(--af-line)));
        border-radius: var(--af-card-radius, 32px);
        /* eigene Kartenform des Stils (z. B. abgeschrägte Ecken) */
        clip-path: var(--af-card-clip, none);
        box-shadow: var(--af-seam, var(--af-card-shadow, none));
        transition: background-color var(--af-field-fade, 0s), box-shadow var(--af-field-fade, 0s);
        backdrop-filter: var(--af-card-filter, none);
        -webkit-backdrop-filter: var(--af-card-filter, none);
        padding: var(--af-card-pad, 28px);
        overflow: hidden;
      }
      .cell.boxed.f1 {
        --af-field: var(--af-field-2);
      }
      .cell.boxed.f2 {
        --af-field: var(--af-field-3);
      }
      .cell.boxed.f3 {
        --af-field: var(--af-field-4);
      }
      .cell.boxed.f4 {
        --af-field: var(--af-field-5);
      }
      /* Papierstreifen unter kleiner Schrift auf der hellen Welle (nur, wo das Bild des Stils zu sehen ist) */
      .root:not(.flat) .cell.slip {
        left: var(--slip-l) !important;
        width: var(--slip-w) !important;
        padding: var(--slip) 26px;
        border-radius: 999px;
        background: var(--af-card);
        box-shadow: var(--af-card-shadow);
      }
      .root:not(.flat) .cell.slip > * {
        --af-align: center;
        --af-valign: center;
        --af-text-align: center;
      }
      /* Antippbar: kurz eindrücken als Rückmeldung */
      .cell.opens {
        cursor: pointer;
      }
      .cell > .more {
        position: absolute;
        top: 14px;
        right: 14px;
        width: 40px;
        height: 40px;
        display: grid;
        place-items: center;
        border-radius: 50%;
        background: color-mix(in srgb, var(--af-bg) 72%, transparent);
        color: var(--af-ink);
        font-size: 20px;
        opacity: 0;
        pointer-events: none;
        transition: opacity 0.4s var(--af-ease, ease);
      }
      .cell > .more.on {
        opacity: 1;
      }
      .cell.act {
        cursor: pointer;
        transition: transform 0.25s var(--af-ease, ease), opacity 0.25s, background-color var(--af-field-fade, 0s), box-shadow var(--af-field-fade, 0s);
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
        .photo,
        .pic > i {
          animation: none;
        }
        .placed {
          transition: none;
        }
        af-photo-stage ~ :is(.cap, .credit) {
          animation: none;
        }
      }
    `];at("af-page",Vt);at("af-ground",class extends Vt{});at("af-fixed",class extends Vt{});var Li=s=>{let{type:i,color:t,ambient:e,weather_art:a}=s.background??{type:"none"};if(!["none","color"].includes(i)||a)return;let n=s.motion?.idle;return{id:"ground",name:"",duration:0,palette:s.palette,theme:s.theme,...n&&{motion:{idle:n}},background:{type:i,color:t,ambient:e},widgets:[]}};var gd=new Set(["unavailable","unknown"]),vd=/^(on|open|home|not_home|unlocked|(below|above)_horizon|rainy|pouring|snowy|lightning|fog|sunny|\*|-?[\d.]+)$/,Ga=s=>!!s.from||!!s.cost||!vd.test(s.to||"on"),Fo=(s,i,t)=>{if(!i||!t||i.state===t.state||s.from&&i.state!==s.from)return!1;if(s.to!=="*")return t.state===s.to;if(gd.has(t.state)||i.state==="unavailable")return!1;if(t.entity_id.startsWith("event.")){let e=Date.parse(t.state);if(!Number.isFinite(e)||Date.now()-e>12e4||s.event_types?.length&&!s.event_types.includes(String(t.attributes.event_type)))return!1}return!0},_t=s=>[...new Set([s.entity,...s.entities??[]].filter(i=>!!i))];var bd=[["klangschale","Klangschale (tief, schwebend)"],["marimba","Marimba (zwei Holzt\xF6ne)"],["glas","Glas (klares Ding-Dong)"],["kalimba","Kalimba (drei gezupfte T\xF6ne)"],["windspiel","Windspiel (zart)"],["hinweis","Hinweis (sehr leise, kurz)"],["gong","Gong (warm, tief)"],["dingdong","Ding-Dong"],["glocke","Glocke (kurz, hell)"],["alarm","Alarm (eindringlich, wiederholt)"]],yd=new Set(bd.map(([s])=>s)),wd=s=>yd.has(s)?new URL(`./sounds/${s}.wav`,import.meta.url).href:new URL(s,location.href).href,Io=new Map,xd=async(s,i={})=>{let e=i.library?.find(o=>o.id===s)?.url??s;if(!e.startsWith("media-source://"))return wd(e);let a=Io.get(e);if(a&&a.until>Date.now())return a.url;if(!i.hass)throw new Error("media-source ohne Home Assistant");let n=await i.hass.callWS({type:"media_source/resolve_media",media_content_id:e,expires:3600}),r=new URL(n.url,location.href).href;return Io.set(e,{url:r,until:Date.now()+50*6e4}),r},kd=3,Le,$d="data:audio/wav;base64,UklGRiQAAABXQVZFZm10IBAAAAABAAEAQB8AAIA+AAACABAAZGF0YQAAAAA=",Ya=async(s,i=70,t={})=>{let e=window.fully,a;e?.playSound||(Le?.pause(),a=Le=new Audio($d),a.play().catch(()=>{}));let n;try{n=await xd(s,t)}catch(r){console.warn("Ambiframe: Ton nicht abspielbar:",s,r);return}if(e?.playSound){try{e.setAudioVolume?.(Math.max(0,Math.min(100,Math.round(i))),kd)}catch{}e.playSound(n,!1);return}!a||Le!==a||(a.src=n,a.volume=Math.max(0,Math.min(1,i/100)),a.play().catch(()=>{}))},Xa=()=>{window.fully?.stopSound?.(),Le?.pause(),Le=void 0};var He=s=>s?.auth?.external?.config?.hasAssist?"app":window.isSecureContext&&s?.connection.socket&&navigator.mediaDevices?.getUserMedia&&typeof AudioWorkletNode<"u"?"mic":"type",Bo=(s,i)=>s.auth.external.fireMessage({type:"assist/show",payload:{pipeline_id:i??"preferred",start_listening:!0}}),Md=`registerProcessor("af-mic", class extends AudioWorkletProcessor {
  constructor() { super(); this.pcm = new Int16Array(2048); this.n = 0; this.sum = 0; }
  process([[ch]]) {
    for (const x of ch ?? []) {
      this.sum += x * x;
      this.pcm[this.n++] = Math.max(-1, Math.min(1, x)) * 32767;
      if (this.n < 2048) continue;
      this.port.postMessage({ pcm: this.pcm, level: Math.sqrt(this.sum / 2048) });
      this.pcm = new Int16Array(2048); this.n = 0; this.sum = 0;
    }
    return true;
  }
});`,zd=async s=>{let i=await navigator.mediaDevices.getUserMedia({audio:{echoCancellation:!0,noiseSuppression:!0,autoGainControl:!0}}),t=new AudioContext,e=()=>{i.getTracks().forEach(n=>n.stop()),t.close()},a=URL.createObjectURL(new Blob([Md],{type:"text/javascript"}));try{await t.audioWorklet.addModule(a);let n=new AudioWorkletNode(t,"af-mic");n.port.onmessage=r=>s(r.data.pcm,r.data.level),t.createMediaStreamSource(i).connect(n),await t.resume()}catch(n){throw e(),n}finally{URL.revokeObjectURL(a)}return{rate:t.sampleRate,stop:e}},Ae=class extends st{constructor(){super(...arguments);this.voice={};this.portrait=!1;this.stage="type";this.heard="";this.answer="";this.note="";this.text="";this.native=!1;this.turn=0;this.queue=[];this.follow=!1;this.start=()=>{He(this.hass)==="mic"?this.listen():this.type(window.isSecureContext?"":c("Das Mikrofon gibt dieses Ger\xE4t nur \xFCber https frei. Tippe, oder diktiere mit der Tastatur deines Ger\xE4ts."))};this.close=()=>{this.dispatchEvent(new CustomEvent("af-voice-close",{bubbles:!0,composed:!0}))};this.fade=()=>{this.dispatchEvent(new CustomEvent("af-voice-close",{detail:"idle",bubbles:!0,composed:!0}))};this.touch=()=>{clearTimeout(this.idle),this.stage==="listen"||this.stage==="think"?this.idle=window.setTimeout(()=>this.fail({message:c("Keine Antwort")}),45e3):this.idle=window.setTimeout(this.fade,this.stage==="answer"?Math.max(15e3,this.answer.length*90):6e4)};this.finish=()=>{if(this.handler===void 0)return this.type();let t=this.handler;this.micOff(),this.send(t),this.to("think")};this.onKeys=t=>{let e=this.renderRoot.querySelector("input");if(this.touch(),!!e){if(t.detail.native)return void(this.native=!0);this.text=lr(e,t.detail)}}}connectedCallback(){super.connectedCallback(),this.addEventListener("pointerdown",this.touch),this.start()}disconnectedCallback(){super.disconnectedCallback(),this.removeEventListener("pointerdown",this.touch),this.stop()}stop(){this.turn++,this.micOff(),Promise.resolve(this.unsub?.()).catch(()=>{}),this.unsub=void 0,this.follow=!1,clearTimeout(this.idle)}micOff(){this.mic?.stop(),this.mic=void 0,this.handler=void 0,this.queue=[]}to(t){this.stage=t,this.touch()}type(t=""){this.stop(),this.note=t,this.text="",this.to("type")}async listen(){this.stop();let t=this.turn;this.note=this.heard="",this.to("listen");try{let e=await zd((a,n)=>{this.renderRoot.querySelector(".orb")?.style.setProperty("--v",Math.min(1,n*7).toFixed(2)),this.handler===void 0?this.queue.push(a):this.send(this.handler,a)});if(t!==this.turn)return e.stop();this.mic=e}catch{t===this.turn&&this.type(c("Das Mikrofon ist gesperrt. Erlaube es im Browser, oder tippe deine Frage."));return}this.run({start_stage:"stt",input:{sample_rate:this.mic.rate}})}send(t,e=new Int16Array){let a=new Uint8Array(1+e.byteLength);a[0]=t,a.set(new Uint8Array(e.buffer),1),this.hass?.connection.socket?.send(a)}ask(t){this.stop(),this.heard=t.trim(),this.note=this.answer="",this.to("think"),this.run({start_stage:"intent",input:{text:this.heard}})}run(t){let e=this.turn;this.dispatchEvent(new CustomEvent("af-voice-run")),this.hass.connection.subscribeMessage(a=>{e===this.turn&&this.on(a)},{type:"assist_pipeline/run",end_stage:this.voice.speak?"tts":"intent",...this.voice.pipeline&&{pipeline:this.voice.pipeline},...this.conversation&&{conversation_id:this.conversation},...t},{resubscribe:!1}).then(a=>{e===this.turn?this.unsub=a:a()},a=>{e===this.turn&&this.fail(a??{})})}on({type:t,data:e}){switch(t){case"run-start":{let a=e?.runner_data?.stt_binary_handler_id;if(!this.mic||a==null)return;this.handler=a,this.queue.splice(0).forEach(n=>this.send(a,n));return}case"stt-vad-end":case"stt-end":return this.micOff(),this.heard=e?.stt_output?.text?.trim()??"",this.answer="",this.to("think");case"intent-end":{let a=e?.intent_output;return this.conversation=a?.conversation_id,this.follow=!!a?.continue_conversation,this.answer=a?.response?.speech?.plain?.speech?.trim()||c("Erledigt"),this.to("answer")}case"tts-end":e?.tts_output?.url&&this.dispatchEvent(new CustomEvent("af-voice-speak",{detail:e.tts_output.url,bubbles:!0,composed:!0}));return;case"error":return this.stage==="answer"?void 0:this.fail(e??{});case"run-end":this.follow&&!this.voice.speak&&He(this.hass)==="mic"&&this.listen()}}fail({code:t,message:e}){this.stop(),this.answer="",this.note=t==="stt-no-text-recognized"?c("Das habe ich nicht verstanden."):t==="unknown_command"?c("In Home Assistant ist kein Sprachassistent eingerichtet."):c("Fehlgeschlagen: {error}",{error:e||t||"?"}),this.to("answer")}updated(t){t.has("native")&&this.native&&this.renderRoot.querySelector("input")?.focus()}renderType(){return p`${this.note?p`<p class="hint">${this.note}</p>`:g}
      <form
        @submit=${t=>{t.preventDefault(),this.text.trim()&&this.ask(this.text)}}
      >
        <div class="line">
          <input
            type="text"
            autocomplete="off"
            enterkeyhint="send"
            maxlength="300"
            inputmode=${this.native?"text":"none"}
            aria-label=${c("Deine Frage")}
            placeholder=${c("z. B. Mach das Licht im Flur aus")}
            .value=${this.text}
            @input=${t=>(this.text=t.target.value,this.touch())}
          />
          <button type="submit" class="main" ?disabled=${!this.text.trim()}>${c("Fragen")}</button>
        </div>
        ${this.native?p`<button type="button" class="chip" @click=${()=>this.native=!1}>${c("Tastatur am Display")}</button>`:p`<af-keys .start=${!this.text} @af-key=${this.onKeys}></af-keys>`}
      </form>`}render(){let t=this.stage,e=He(this.hass)==="mic",a=n=>n.stopPropagation();return p`<div class="scrim" @click=${n=>(n.stopPropagation(),this.close())}></div>
      <div class="panel ${t}" role="dialog" aria-label=${c("Sprechen")} @click=${a}>
        <button class="x" aria-label=${c("Schlie\xDFen")} @click=${this.close}>${I("close")}</button>
        ${t==="type"?this.renderType():p`<div class="talk">
              ${t==="answer"&&!e?g:p`<button class="orb" aria-label=${t==="listen"?c("Fertig"):c("Sprechen")} ?disabled=${t==="think"} @click=${t==="listen"?this.finish:this.start}><i></i>${I("mic")}</button>`}
              <div class="words" role="status" aria-live="polite">
                ${this.heard?p`<p class="heard">${this.heard}</p>`:g}
                ${this.answer?p`<p class="answer">${this.answer}</p>`:this.note?p`<p class="answer bad">${this.note}</p>`:g}
                ${t==="listen"?p`<p class="${this.answer?"hint":"answer"}">${c("Ich h\xF6re zu \u2026")}</p>`:t==="think"?p`<p class="hint">${c("Einen Moment \u2026")}</p>`:g}
              </div>
            </div>
            ${t==="think"?g:p`<button class="chip" @click=${()=>this.type()}>${I("keyboard")}${e?c("Lieber tippen"):c("Weiter fragen")}</button>`}`}
      </div>`}};Ae.properties={hass:{attribute:!1},voice:{attribute:!1},portrait:{type:Boolean,reflect:!0},stage:{state:!0},heard:{state:!0},answer:{state:!0},note:{state:!0},text:{state:!0},native:{state:!0}},Ae.styles=[cr,q`
      :host {
        position: absolute;
        inset: 0;
        z-index: 39; /* Klingel und Alarm (40) bleiben darüber */
      }
      .scrim {
        position: absolute;
        inset: 0;
        background: color-mix(in srgb, var(--af-bg) 62%, transparent);
        animation: in 0.35s var(--af-ease, ease) backwards;
      }
      .panel {
        position: absolute;
        left: 50%;
        bottom: 40px;
        transform: translateX(-50%);
        width: min(900px, calc(100% - 60px));
        box-sizing: border-box;
        padding: 30px 32px;
        display: grid;
        gap: 18px;
        color: var(--af-ink);
        border: 1px solid var(--af-line);
        border-radius: min(var(--af-card-radius, 30px), 30px);
        background: linear-gradient(var(--af-panel), var(--af-panel)), var(--af-panel-base, var(--af-bg));
        box-shadow: var(--af-shadow);
        backdrop-filter: blur(28px) saturate(1.2);
        -webkit-backdrop-filter: blur(28px) saturate(1.2);
        animation: up 0.45s var(--af-ease, ease) backwards;
      }
      button.x {
        position: absolute;
        top: 14px;
        right: 14px;
        z-index: 1;
        min-width: 52px;
        min-height: 52px;
        border-color: transparent;
        background: none;
      }
      .talk {
        display: flex;
        align-items: center;
        gap: 32px;
        min-height: 150px;
        padding-right: 50px;
      }
      /* Mikrofon: der Kreis dahinter wächst mit der Stimme */
      button.orb {
        position: relative;
        flex: none;
        width: 112px;
        height: 112px;
        margin: 14px;
        border-radius: 50%;
        border-color: var(--af-accent);
        background: color-mix(in srgb, var(--af-accent) 20%, var(--af-bg));
      }
      .orb svg {
        position: relative;
        width: 46px;
        height: 46px;
      }
      .orb i {
        position: absolute;
        inset: 0;
        border-radius: 50%;
        background: color-mix(in srgb, var(--af-accent) 30%, transparent);
        opacity: 0;
      }
      .listen .orb i {
        opacity: 1;
        transform: scale(calc(1 + var(--v, 0) * 0.38));
        transition: transform 0.12s linear;
      }
      .orb:disabled {
        opacity: 1;
      }
      .think .orb i {
        animation: breathe 1.6s ease-in-out infinite;
      }
      .words {
        flex: 1;
        min-width: 0;
        max-height: 46vh;
        overflow-y: auto;
        overscroll-behavior: contain;
        scrollbar-width: none;
      }
      p {
        margin: 0;
        overflow-wrap: anywhere;
      }
      .heard {
        margin-bottom: 10px;
        font-size: calc(21px * var(--af-fs, 1));
        color: var(--af-ink-2);
      }
      .answer {
        font-family: var(--af-display, var(--af-sans));
        font-weight: var(--af-display-weight, 400);
        font-size: calc(34px * var(--af-fs, 1));
        line-height: 1.25;
        white-space: pre-line;
      }
      .bad {
        font-size: calc(26px * var(--af-fs, 1));
      }
      .hint {
        font-size: calc(20px * var(--af-fs, 1));
        color: var(--af-ink-2);
      }
      .answer + .hint {
        margin-top: 12px;
      }
      .type .hint {
        padding-right: 50px;
      }
      .panel > .chip {
        justify-self: start;
      }
      form .chip {
        justify-self: start;
      }
      form {
        display: grid;
        gap: 14px;
      }
      .type:not(:has(.hint)) .line {
        padding-right: 60px;
      }
      .line {
        display: flex;
        gap: 10px;
      }
      .line .main {
        flex: none;
        padding: 0 26px;
      }
      input::placeholder {
        color: var(--af-ink-3);
        opacity: 0.7;
      }
      :host([portrait]) .talk {
        flex-direction: column;
        text-align: center;
        padding: 20px 0 0;
      }
      :host([portrait]) .words {
        flex: none;
        width: 100%;
      }
      :host([portrait]) .panel > .chip {
        justify-self: center;
      }
      @keyframes in {
        from {
          opacity: 0;
        }
      }
      @keyframes up {
        from {
          opacity: 0;
          transform: translate(-50%, 24px);
        }
      }
      @keyframes breathe {
        50% {
          opacity: 1;
          transform: scale(1.16);
        }
      }
      @media (prefers-reduced-motion: reduce) {
        .panel,
        .scrim,
        .orb i {
          animation: none !important;
        }
      }
      @container style(--af-still: 1) {
        .panel,
        .scrim,
        .orb i {
          animation: none !important;
          transition: none !important;
        }
      }
    `];customElements.get("af-voice")??customElements.define("af-voice",Ae);var De=["sun","mon","tue","wed","thu","fri","sat"],Za="__nacht",No=864e5,Sd=2*6e4,Qa=s=>s.map(i=>Je(new Date(2024,0,7+De.indexOf(i)))).join(", "),bf=s=>({hass:()=>s,real:i=>i,changes:()=>[]}),yf=(s,i,t,e)=>{let a=m=>m>e?m-No:m,n=xn(new Date(e)).getTime(),r=m=>[...s.times(m).map(u=>u<n?u+No:u),e+1],o=[...new Set([e+1,...t.flatMap(r)])].sort((m,u)=>m-u),l=1/0,d=-1/0,h=i;return{real:a,changes:r,hass:m=>{if(m>=l&&m<d)return h;let u=o.findIndex(v=>v>m);return l=u<0?o[o.length-1]:o[u-1]??-1/0,d=u<0?1/0:o[u],h=s.hass(a(m),i)}}},wf=(s,i,t,e,a)=>{let n=s.displays.find(z=>z.id===i),r=[];if(!n)return r;let o=n.playlist,l=new Map(s.pages.map(z=>[z.id,z])),d=n.orientation==="landscape"||n.orientation==="portrait"?n.orientation:void 0,h=-1,m=!1,u=0,v,b,y=new Map,w=new Map,x=[],M=(z,P)=>tt(t.hass(z),P,{display:n.id,orientation:d,at:t.real(z)}),T=(z,P,E)=>!!E&&M(z,P.show_if)&&M(z,E.show_if),k=(z,P)=>{let E=t.hass(z).states[P];return E?`${E.state}|${E.last_changed}`:""},_=(z,P)=>{let E=o[P],R=new Date(z);if(E.weekdays?.length&&!E.weekdays.includes(De[R.getDay()]))return!0;let j=l.get(E.page);if(j&&ue(t.hass(z),j))return!0;let H=w.get(P);return H?E.gap&&z-H.last<E.gap*6e4||E.per_day&&H.day===R.toDateString()&&H.count>=E.per_day?!0:!!E.new_if&&!!t.hass(z).states[E.new_if]&&H.seen===k(z,E.new_if):!1},S=(z,P)=>{let E=new Date(z).toDateString(),R=w.get(P);w.set(P,{last:z,day:E,count:R?.day===E?R.count+1:1,seen:o[P].new_if?k(z,o[P].new_if):void 0}),v=o[P].page},O=z=>!!n.night?.entity&&t.hass(z).states[n.night.entity]?.state==="on",K=(z,P,E,R)=>{let j=P?.id??Za,H=P?.background;j!==b&&(u=H?.type==="photo"&&!si(H.layout)?(H.photo_count??1)-1:0),b=j;let it=r.at(-1);if(it&&(it.end=z),it?.page!==j&&r.push({at:z,end:a,page:j,why:E}),E==="night")return 1/0;let dt=P.widgets.some(Be=>Be.type==="newsvideo"&&Be.options?.until_end);return z+(dt?Sd:(R??P.duration??30)*1e3)},N=z=>{for(let P=x.shift();P!==void 0;P=x.shift()){let E=l.get(o[P].page);if(E)return S(z,P),K(z,E,"slot",o[P].duration)}},A=z=>{if(O(z))return K(z,l.get(n.night?.page??""),"night");let P=N(z);if(P!==void 0)return P;let E=u>0?l.get(b??""):void 0;if(E&&M(z,E.show_if))return u--,K(z,E,"list",o[h]?.page===E.id?o[h].duration:void 0);let R=v;if(v=void 0,R){let j=o.findIndex((H,it)=>H.follows===R&&T(z,H,l.get(H.page))&&!_(z,it));if(j>=0){let H=K(z,l.get(o[j].page),"chain",o[j].duration);return S(z,j),H}}if(!m){let j=o.find(H=>{let it=l.get(H.page);return!!it?.boost_if?.length&&it.id!==b&&T(z,H,it)&&M(z,it.boost_if)});if(j)return m=!0,K(z,l.get(j.page),"boost",j.duration)}m=!1;for(let j=0;j<o.length;j++){h=(h+1)%o.length;let H=o[h],it=l.get(H.page);if(!(H.at?.length||H.follows||!T(z,H,it)||_(z,h))){if((H.every??1)>1){let dt=y.get(h)??0;if(y.set(h,dt+1),dt%H.every)continue}return S(z,h),K(z,it,"list",H.duration)}}return z+6e4},X=new Map;if(o.some(z=>z.at?.length))for(let z=Math.ceil(e/6e4)*6e4;z<a;z+=6e4){let P=new Date(z),E=String(P.getMinutes()).padStart(2,"0"),R=o.flatMap((j,H)=>j.at?.some(it=>it===`*:${E}`||it===`${String(P.getHours()).padStart(2,"0")}:${E}`)?[H]:[]);R.length&&X.set(z,R)}let G=[...new Set([...X.keys(),...n.night?.entity?t.changes(n.night.entity):[]])].filter(z=>z>=e&&z<a).sort((z,P)=>z-P),ot=O(e),J=A(e);for(;J<a||G.length;){let z=G[0]??1/0;if(z>J){if(J>=a)break;J=A(J);continue}if(G.shift(),O(z)!==ot&&(ot=!ot,h=-1,J=A(z)),ot)continue;let P=(X.get(z)??[]).filter(R=>T(z,o[R],l.get(o[R].page))&&!_(z,R)),E=x.length>0;x.push(...P),P.length&&!E&&(J=N(z)??J)}return r},xf=(s,i,t,e,a,n=c("kommt heute nicht an die Reihe"))=>{let r=s.pages.find(h=>h.id===t.page),o=e.hass(a);if(!r)return c("die Seite gibt es nicht mehr");if(t.weekdays?.length&&!t.weekdays.includes(De[new Date(a).getDay()]))return c("nur {days}",{days:Qa(t.weekdays)});if(ue(o,r))return c("heute kein besonderer Tag");if(t.follows)return c("kommt nur direkt nach \u201E{page}\u201C",{page:s.pages.find(h=>h.id===t.follows)?.name??t.follows});let l=[...t.show_if??[],...r.show_if??[]].filter(h=>!At(o,h,{display:i,at:e.real(a)}));if(!l.length)return n;let d=l.map(h=>"entity"in h&&h.entity?Y(o,h.entity):h.condition==="time"?c("Uhrzeit"):"").filter(Boolean);return d.length?c("Bedingung nicht erf\xFCllt ({names})",{names:[...new Set(d)].join(", ")}):c("Bedingung nicht erf\xFCllt")},kf=(s,i)=>{let t=s.displays.find(r=>r.id===i),e=new Set(t?.night?.entity?[t.night.entity]:[]),a=new Set,n=r=>r?.forEach(o=>{"conditions"in o&&n(o.conditions),"entities"in o&&o.entities?.forEach(l=>e.add(l)),"entity"in o&&o.entity&&("attribute"in o&&o.attribute||o.entity.startsWith("calendar.")?a:e).add(o.entity)});for(let r of t?.playlist??[]){let o=s.pages.find(l=>l.id===r.page);r.new_if&&e.add(r.new_if),[r.show_if,o?.show_if,o?.boost_if].forEach(n)}return{plain:[...e].filter(r=>!a.has(r)),attrs:[...a]}};var Ai=class{constructor(i,t){this.host=i;this.env=t;this.now=[];this.seen=new Set;this.memory=new Map;this.bandKey="";this.bandOptions={};this.lane=new ka({find:()=>{let i=this.host.shadowRoot?.querySelector(".hticker.run"),t=i?.querySelector(".lane");return i&&t?{band:i,lane:t}:void 0},next:()=>this.now.length?this.item(pa(this.now,this.seen)):void 0,speed:()=>Number(this.env().config?.design.home_ticker_speed)||45,hold:()=>this.fades?Number(this.env().config?.design.home_ticker_interval)||8:0,reset:()=>this.seen.clear()});this.pins=[];this.pinSeen=new Set;this.pinLane=new ka({find:()=>{let i=this.host.shadowRoot?.querySelector(".pin"),t=i?.querySelector(".lane");return i&&t?{band:i,lane:t}:void 0},next:()=>this.pins.length?this.item(pa(this.pins,this.pinSeen)):void 0,speed:()=>45,hold:()=>8,reset:()=>this.pinSeen.clear()});this.lift=0;i.addController(this)}hostDisconnected(){this.lane.stop(),this.pinLane.stop()}afterUpdate(i,t){this.host.getAttribute("ticker")!==i&&this.host.setAttribute("ticker",i);let e=this.host.shadowRoot?.querySelectorAll(".newsband, .hticker").length??0;this.lift=Math.round(e*38*(t-1)),this.host.style.setProperty("--af-tick",`${t}`),this.host.style.setProperty("--af-dock",`${e*38+this.lift+(e&&i==="float"?14:0)}px`),this.pins.length&&this.pinLane.start(),this.measure()}item(i){let t=this.env();return p`${dr(i,!!i.detail&&t.detailOn,e=>t.openDetail(e,i.detail))}<i>•</i>`}render(){let i=this.homeLines(),t=this.newsOn&&!!this.env().config?.design.news_band?.mix,e=i.filter(l=>!l.pin);this.pins=this.env().motion!=="none"&&(t||e.length)?i.filter(l=>l.pin):[];let a=this.pins.length?e:i,n=t?g:this.renderHome(a),r=this.renderNews(t?a:[]);if(n===g&&r===g)return g;let o=(l,d)=>l===g?g:p`<div class="row">${d?this.renderPins():g}${l}</div>`;return p`<div class="dock">${o(n,!0)}${o(r,t)}</div>`}renderPins(){return this.pins.length?B(this.pins.map(Tn).join("|"),p`<div class="pin"><div class="ghost" aria-hidden="true">${this.pins.map(i=>this.item(i))}</div><div class="track lane fade"></div></div>`):g}renderHome(i){if(this.now=i,!i.length)return g;let t=this.env(),e=i.map(o=>this.item(o)),a=t.motion==="scroll"&&!matchMedia("(prefers-reduced-motion: reduce)").matches,n=this.fades,r=n?i.length>1||!!this.runs:a&&(this.runs??i.length>2);return p`<div class="hticker ${r?"run":""} ${this.newsOn?"up":""}"><div class="tick"><div class="track measure" aria-hidden="true">${e}</div>${n&&r?p`<div class="track lane fade"></div>`:p`<div class="track lane">${r?g:e}</div>`}</div></div>`}get fades(){let i=this.env();return i.motion!=="none"&&(i.config?.design.home_ticker_flow==="fade"||i.motion==="fade"&&!!this.runs)}homeLines(){let i=this.env();return i.night||!i.homeOn||!i.tickers.home?[]:qn(i.hass,i.config?.design.home_ticker,Date.now(),i.displayId,this.memory)}measure(){let i=this.host.shadowRoot?.querySelector(".hticker"),t=i?.querySelector(".measure");if(!i||!t||!i.clientWidth)return;let e=t.scrollWidth>i.clientWidth-24;if(e!==this.runs){this.runs=e,this.host.requestUpdate();return}i.classList.contains("run")&&this.lane.start()}get newsOn(){let i=this.env(),t=i.config?.design.news_band;return!!t?.enabled&&!i.night&&i.tickers.news&&oi(i.ctx,t.flow)&&(!t.times?.length||t.times.some(e=>At(void 0,{condition:"time",...e})))}renderNews(i){let t=this.env(),e=t.config?.design.news_band;if(!e||!this.newsOn)return g;ct(["news"]);let a=JSON.stringify(e);return a!==this.bandKey&&(this.bandKey=a,this.bandOptions={...e,variant:"ticker"}),p`<af-news class="newsband" .hass=${t.hass} .ctx=${t.ctx} .options=${this.bandOptions} .lead=${i} @click=${n=>t.openNews(n,this.bandOptions)} @af-ticker=${n=>t.openDetail(n,n.detail)}></af-news>`}},Wo=q`
  /* Behälter der Laufbänder am unteren Rand: trägt Fläche, Rand und Form; die Bänder selbst sind durchsichtig */
  .dock {
    position: absolute;
    left: 0;
    right: 0;
    bottom: 0;
    z-index: 19;
    display: flex;
    flex-direction: column;
    background: var(--af-chip);
    border-top: 1px solid var(--af-line);
  }
  /* zwei Bänder: dazwischen nur eine feine Linie */
  .dock > * + * {
    border-top: 1px solid color-mix(in srgb, var(--af-line) 45%, transparent);
  }
  .row {
    display: flex;
    height: calc(38px * var(--af-tick, 1));
    box-sizing: border-box;
  }
  /* Schrift genau wie das Nachrichten-Laufband: 21 px × 0,82, normales Gewicht, Zweittext-Farbe */
  .hticker,
  .pin {
    white-space: nowrap;
    color: var(--af-ink-2);
    font: 400 calc(21px * 0.82 * var(--af-tick, 1)) / 1 var(--af-sans);
  }
  .hticker {
    position: relative;
    flex: 1;
    min-width: 0;
    display: flex;
    align-items: center;
    justify-content: center;
    overflow: hidden;
  }
  /* feste Warnungen links: alle liegen in derselben Zelle, die längste bestimmt die Breite */
  .pin {
    flex: none;
    max-width: 48%;
    box-sizing: border-box;
    display: grid;
    grid-template-columns: minmax(0, max-content);
    align-items: center;
    overflow: hidden;
    background: color-mix(in srgb, var(--af-alert) 11%, transparent);
    border-right: 1px solid color-mix(in srgb, var(--af-alert) 34%, transparent);
  }
  .pin > *,
  .pin .ghost > *,
  .pin .q {
    grid-area: 1 / 1;
    min-width: 0;
  }
  .pin > * {
    display: grid;
    grid-template-columns: 100%;
  }
  .pin .ghost {
    grid-template-columns: max-content;
    visibility: hidden;
    pointer-events: none;
  }
  .pin .ghost > *,
  .pin .q {
    padding: 0 20px;
  }
  .pin .q {
    display: flex;
    align-items: center;
    justify-self: center;
  }
  /* weiche Kante für lange Warnungen; kurze liegen ganz innerhalb */
  .pin .lane {
    -webkit-mask-image: linear-gradient(to right, transparent, #000 16px, #000 calc(100% - 16px), transparent);
    mask-image: linear-gradient(to right, transparent, #000 16px, #000 calc(100% - 16px), transparent);
  }
  .pin i {
    display: none;
  }
  /* Nachrichten-Laufband: im selben Behälter unter dem Laufband für Zuhause */
  .newsband {
    position: relative;
    flex: 1;
    min-width: 0;
    height: 100%;
    box-sizing: border-box;
    --af-fs: calc(0.82 * var(--af-tick, 1));
  }
  /* Schwebend: abgerundete Karte mit Abstand zum Rand – Material, Rahmen und Schatten aus dem Stil */
  :host([ticker="float"]) .dock {
    left: 18px;
    right: 18px;
    bottom: 14px;
    border: var(--af-card-border, 1px solid var(--af-line));
    border-radius: min(var(--af-card-radius, 18px), calc(19px * var(--af-tick, 1)));
    -webkit-backdrop-filter: blur(18px) saturate(1.3);
    backdrop-filter: blur(18px) saturate(1.3);
    box-shadow: var(--af-card-shadow, 0 10px 30px rgba(0, 0, 0, 0.18));
    overflow: hidden;
  }
  /* Nur Linie: keine Fläche, nur ein sanfter Verlauf für die Lesbarkeit und eine feine Linie */
  :host([ticker="line"]) .dock {
    background: linear-gradient(to top, var(--af-veil) 45%, transparent);
  }
  .hticker .track {
    display: flex;
    align-items: center;
    gap: 22px;
    padding: 0 22px;
  }
  :is(.hticker, .pin) span {
    display: inline-flex;
    align-items: center;
    gap: 8px;
  }
  :is(.hticker, .pin) span.tap {
    cursor: pointer;
  }
  /* Logo der Quelle (DWD, NINA) vor dem Text – fehlt das Bild, verschwindet es einfach */
  .tk-logo {
    height: 1.25em;
    width: auto;
    max-width: 2.6em;
    object-fit: contain;
    border-radius: 0.2em;
    flex: none;
  }
  .tk-art {
    width: 1.5em;
    height: 1.5em;
    border-radius: 0.3em;
    background: var(--af-surface) center / cover no-repeat;
    flex: none;
  }
  :is(.hticker, .pin) :is(svg, ha-icon) {
    width: 1.1em;
    height: 1.1em;
    color: var(--af-accent);
  }
  /* Warnungen (DWD, NINA): in Warnfarbe */
  :is(.hticker, .pin) :is(span.warn, span.bad) {
    color: var(--af-alert);
  }
  :is(.hticker, .pin) span.bad {
    font-weight: 700;
  }
  :is(.hticker, .pin) :is(span.warn, span.bad) :is(svg, ha-icon) {
    color: inherit;
  }
  .hticker i {
    font-style: normal;
    color: var(--af-ink-3);
  }
  .hticker:not(.run) i:last-child {
    display: none;
  }
  .hticker .tick {
    display: flex;
    align-items: center;
    height: 100%;
    overflow: hidden;
  }
  .hticker.run {
    justify-content: flex-start;
  }
  /* läuft es, blendet nur der Text an den Rändern weich aus – der Hintergrund bleibt durchgehend wie beim Nachrichten-Laufband */
  .hticker.run .tick {
    flex: 1;
    min-width: 0;
    -webkit-mask-image: linear-gradient(to right, transparent, #000 4%, #000 96%, transparent);
    mask-image: linear-gradient(to right, transparent, #000 4%, #000 96%, transparent);
  }
  /* unsichtbare Messspur: wie breit wären alle Zeilen? */
  .hticker .measure {
    position: absolute;
    left: 0;
    visibility: hidden;
    pointer-events: none;
  }
  .hticker .measure i:last-child {
    display: none;
  }
  .hticker .lane {
    flex: none;
    will-change: transform;
  }
  .hticker .q {
    display: flex;
    align-items: center;
    gap: 22px;
  }
  /* nacheinander: alte und neue Zeile liegen in derselben Zelle; der Rand hält den Text aus der weichen Kante heraus */
  .hticker .lane.fade {
    flex: 1;
    min-width: 0;
    display: grid;
    grid-template-columns: 100%;
    padding: 0;
  }
  .hticker .fade .q {
    grid-area: 1 / 1;
    justify-self: center;
    padding: 0 5%;
  }
  .hticker .fade i {
    display: none;
  }
`;var Vo=s=>s.kind==="alarm"?"door":s.kind==="live"?"camera":"info",Hi=class{constructor(i,t){this.host=i;this.env=t;this.open=!1;this.entries=[];this.loadedFor="";this.filter="all";this.clearAsk=!1;this.shared=!1;this.acked=new Map;i.addController(this)}hostDisconnected(){this.stop?.(),this.stop=void 0,clearTimeout(this.clearTimer)}get key(){return`ambiframe-history-${this.env().display?.id??""}`}get seenKey(){return`${this.key}-seen`}subscribe(){let{hass:i,display:t,preview:e}=this.env();e||!t||!i?.connection?.subscribeMessage||(this.stop??=yn(i,a=>{this.shared=!0,this.entries=a.entries,this.loadedFor=this.key,et(this.key,JSON.stringify(a.entries)),et(this.seenKey,String(a.seen)),this.host.requestUpdate()},{type:"ambiframe/history/subscribe"}))}load(){return this.shared||this.loadedFor===this.key?this.entries:(this.loadedFor=this.key,this.entries=En(this.env().display?.id),this.prune())}prune(){let i=Date.now()-(this.env().display?.history_hours??24)*36e5,t=this.entries.filter(e=>e.at>=i&&e.kind!=="alarm").slice(-100);return this.entries=this.entries.filter(e=>e.at>=i&&(e.kind==="alarm"||t.includes(e))).slice(-300),this.entries}get unread(){let i=Math.max(Number(rt(this.seenKey)??0),Date.now()-216e5);return this.load().filter(t=>t.at>Math.max(i,this.acked.get(t.id)??0)).length}ack(...i){for(let t of i)this.acked.set(t.id,Date.now()+5e3)}remember(i){let{hass:t,display:e,preview:a}=this.env();if(a||e?.history===!1||i.history===!1)return;let n=i.title||i.name||i.chip||i.id;if(this.shared&&e){t?.callWS({type:"ambiframe/history/add",display_id:e.id,entry:{id:i.id,kind:i.kind,title:n,icon:i.icon??null,where:i.where||null}}).catch(()=>{});return}this.load();let r=Date.now(),o=this.entries.map(d=>d.id===i.id||d.title===n&&d.kind===i.kind).lastIndexOf(!0),l=this.entries[o];if(l&&r-l.at<15*6e4){let d=[...new Set([...(l.where??"").split(", "),i.where??""].filter(Boolean))].join(", ")||void 0;this.entries=[...this.entries.filter((h,m)=>m!==o),{...l,title:n,where:d,count:(l.count??1)+1,first:l.first??l.at,at:r}]}else this.entries=[...this.entries,{id:i.id,kind:i.kind,icon:i.icon,title:n,where:i.where||void 0,at:r}];this.prune(),et(this.key,JSON.stringify(this.entries)),this.host.requestUpdate()}toggle(i){clearTimeout(this.closeTimer),clearTimeout(this.clearTimer),this.clearAsk=!1,this.open=i,this.filter="all",i&&(et(this.seenKey,String(Date.now())),this.shared&&this.env().hass?.callWS({type:"ambiframe/history/seen"}).catch(()=>{}),this.closeTimer=window.setTimeout(()=>this.toggle(!1),6e4)),this.host.requestUpdate()}tap(i){let t=i.find(e=>e.dataset?.hfilter)?.dataset.hfilter;if(i.some(e=>e.dataset?.hclear))this.clear();else if(t)this.filter=t;else return!i.some(e=>e.dataset?.hclose)&&i.some(e=>e.classList?.contains("hcenter"));return this.host.requestUpdate(),!0}clear(){if(clearTimeout(this.clearTimer),this.clearAsk=!this.clearAsk,this.clearAsk){this.clearTimer=window.setTimeout(()=>(this.clearAsk=!1,this.host.requestUpdate()),5e3);return}this.shared&&this.env().hass?.callWS({type:"ambiframe/history/clear"}).catch(()=>{}),this.entries=[],et(this.key,"[]")}renderBadge(){let{display:i,preview:t,covered:e}=this.env();if(t||e||this.open||i?.history===!1||i?.history_badge===!1)return g;let a=this.unread,n=i?.history_badge_pos??"top-left";return a?B(a,p`<button class="hbadge ${n}" data-history="1" aria-label=${c("Mitteilungen")}>${Z("bell")}<span class="num">${a>99?"99+":a}</span></button>`):g}render(){if(!this.open)return g;let i=Pn(this.load()),t=["door","camera","info"].filter(o=>i.some(l=>Vo(l)===o)),e=this.filter==="all"?i:i.filter(o=>Vo(o)===this.filter),a={all:c("Alle"),door:c("T\xFCr"),camera:c("Kameras"),info:c("Hinweise")},n=o=>{let l=new Date(o),d=new Date,h=Math.round((new Date(d.toDateString()).getTime()-new Date(l.toDateString()).getTime())/864e5);return h===0?c("Heute"):h===1?c("Gestern"):l.toLocaleDateString(ft(),{weekday:"long",day:"numeric",month:"long"})},r="";return p`<div class="hcenter" role="dialog" aria-label=${c("Mitteilungen")}>
      <div class="qhead">
        <span>${c("Mitteilungen")}</span>
        <button class="qclose" data-hclose="1" aria-label=${c("Schlie\xDFen")}>${Z("close")}</button>
      </div>
      ${t.length>1?p`<div class="hfilter">${["all",...t].map(o=>p`<button class=${this.filter===o?"on":""} data-hfilter=${o}>${a[o]}</button>`)}</div>`:g}
      <div class="hlist">
        ${e.length?e.map(o=>{let l=n(o.at),d=l!==r?p`<div class="hday">${l}</div>`:g;return r=l,p`${d}<div class="hrow">
                  ${Z(o.icon??(o.kind==="alarm"?"bell":o.kind==="live"?"cam":"info"))}
                  <div class="htext"><div>${o.title}${(o.count??1)>1?p` <span class="hcount num">${o.count}×</span>`:g}</div>${o.where?p`<div class="faint">${o.where}</div>`:g}</div>
                  <span class="faint num">${o.first?`${W(new Date(o.first))}\u2013`:""}${W(new Date(o.at))}</span>
                </div>`}):p`<div class="hempty">${c("Keine Mitteilungen")}</div>`}
      </div>
      ${i.length?p`<button data-hclear="1" class=${`hclear ${this.clearAsk?"ask":""}`}>${this.clearAsk?this.shared?c("F\xFCr alle Displays leeren?"):c("Wirklich leeren?"):c("Verlauf leeren")}</button>`:g}
    </div>`}},Ko=q`
  .hcenter {
    position: absolute;
    top: 30px;
    right: 40px;
    bottom: 30px;
    z-index: 58;
    width: min(560px, calc(100% - 80px));
    box-sizing: border-box;
    display: flex;
    flex-direction: column;
    padding: 18px 20px 20px;
    border-radius: 30px;
    background: linear-gradient(var(--af-panel), var(--af-panel)), var(--af-panel-base, transparent);
    border: 1px solid var(--af-line);
    box-shadow: var(--af-shadow);
    backdrop-filter: blur(28px) saturate(1.2);
    -webkit-backdrop-filter: blur(28px) saturate(1.2);
    animation: pip-in 0.5s var(--af-ease) backwards;
  }
  .hlist {
    flex: 1;
    min-height: 0;
    overflow-y: auto;
  }
  .hday {
    margin: 14px 4px 6px;
    font-size: calc(14px * var(--af-fs, 1));
    letter-spacing: var(--af-label-track, 0.12em);
    text-transform: var(--af-label-case, uppercase);
    color: var(--af-ink-3);
  }
  .hrow {
    display: flex;
    align-items: center;
    gap: 14px;
    padding: 12px 14px;
    margin-bottom: 8px;
    border-radius: 18px;
    background: var(--af-chip);
    border: 1px solid var(--af-line);
    font-size: calc(18px * var(--af-fs, 1));
  }
  .hrow .ic {
    font-size: 24px;
    color: var(--af-accent);
  }
  .htext {
    flex: 1;
    min-width: 0;
  }
  .htext .faint {
    font-size: 0.8em;
  }
  .hempty {
    padding: 40px 0;
    text-align: center;
    color: var(--af-ink-3);
  }
  .hbadge {
    position: absolute;
    z-index: 20;
    display: flex;
    align-items: center;
    gap: 6px;
    padding: 5px 12px 5px 10px;
    border: 0;
    border-radius: 999px;
    background: var(--af-chip);
    color: var(--af-ink);
    font: 600 17px / 1 var(--af-sans);
    -webkit-backdrop-filter: blur(16px);
    backdrop-filter: blur(16px);
  }
  /* oben im Rand, damit Seitentitel und Uhr frei bleiben */
  .hbadge.top-left {
    top: 4px;
    left: 40px;
  }
  .hbadge.top-right {
    top: 4px;
    right: 40px;
  }
  .hbadge.bottom-left {
    bottom: 70px;
    left: 40px;
  }
  .hbadge.bottom-right {
    bottom: 70px;
    right: 40px;
  }
  .hbadge .ic {
    width: 20px;
    height: 20px;
    transform-origin: 50% 10%;
    animation: af-bell 1.4s ease-in-out 0.3s 2;
  }
  .hbadge {
    animation: af-bell-in 0.4s ease-out;
  }
  @keyframes af-bell {
    0%, 60%, 100% { transform: rotate(0); }
    10% { transform: rotate(14deg); }
    20% { transform: rotate(-12deg); }
    30% { transform: rotate(8deg); }
    40% { transform: rotate(-5deg); }
    50% { transform: rotate(2deg); }
  }
  @keyframes af-bell-in {
    from { opacity: 0; transform: scale(0.85); }
  }
  @media (prefers-reduced-motion: reduce) {
    .hbadge,
    .hbadge .ic {
      animation: none;
    }
  }
  .hfilter {
    display: flex;
    gap: 8px;
    padding: 0 4px 10px;
    flex-wrap: wrap;
  }
  .hfilter button {
    border: 1px solid var(--af-line);
    background: none;
    color: var(--af-ink-2);
    border-radius: 999px;
    padding: 6px 14px;
    font: 500 15px / 1 var(--af-sans);
  }
  .hfilter button.on {
    background: var(--af-accent);
    border-color: var(--af-accent);
    color: #fff;
  }
  .hcount {
    color: var(--af-ink-2);
    font-weight: 600;
  }
  .hcenter .hclear,
  .hcenter .qclose {
    font: inherit;
    color: var(--af-ink);
    background: var(--af-surface, transparent);
    border: 1px solid var(--af-line);
    border-radius: 999px;
    cursor: pointer;
  }
  .hcenter .hclear {
    margin-top: 12px;
    padding: 10px;
  }
`;var Td=({config:s,display:i,tickers:t,news:e})=>{let a=s.design.news_band,n=!!a?.enabled&&e&&t.news,r=!!s.design.home_ticker?.length&&i.home_ticker!==!1&&t.home;return Number(n)+Number(r&&!(n&&a?.mix))};function jo(s){let{display:i,page:t,events:e}=s,a=!!t&&i.night?.page===t.id,n=new Set,r=(h,m,u)=>n.has(h)?g:(n.add(h),p`<div class="zone ${h}"><b>${m}</b>${u}</div>`),o=a?0:Td(s),l=e.filter(h=>!a||h.at_night),d=t?.widgets.some(h=>h.type==="media")?[]:l.filter(h=>h.kind==="media"&&h.style!=="fullscreen");return p`<div class="zones" aria-hidden="true">
    ${o?r("dock",c("Laufband"),Array.from({length:o},()=>p`<i style="height:calc(38px * var(--af-tick, 1))"></i>`)):g}
    ${d.map(h=>r(`${h.style==="mini"?"mmini":"mcard"} ${s.bannerLook(h)}`,c("Musik, solange sie l\xE4uft"),p`${h.mini_cover===!1?g:p`<div class="art"></div>`}
          <div class="mtext"><div class="mlabel">–</div><div class="mtitle display">Lorem ipsum dolor</div><div class="martist">Lorem ipsum</div>${h.mini_progress===!1?g:p`<div class="bar"></div>`}</div>`))}
    ${l.filter(h=>h.kind==="live"&&h.camera&&!h.open_full).map(h=>r(`pip pos-${h.pip_position??"bottom-right"}${h.pip_size?` size-${h.pip_size}`:""}${h.pip_layout==="video"?" lay-video":""}`,c("Kamera, nur bei Ereignis"),p`<div class="v"></div>${h.pip_layout==="video"&&h.pip_snooze===!1?g:p`<div class="m">${h.pip_layout==="video"?g:p`<div class="r">–</div>`}${h.pip_snooze===!1?g:p`<div class="snz"><button tabindex="-1">–</button></div>`}</div>`}`))}
    ${i.reminders!==!1&&l.some(h=>h.kind==="info"&&h.reminder!=="off")?p`<div class="chips"><div class="chip zone"><b>${c("Erinnerung")}</b><span>Lorem ipsum dolor 00:00</span></div></div>`:g}
  </div>`}var Uo=q`
  .zones .zone.zone.zone {
    z-index: 28;
    animation: none;
    opacity: 1;
    box-shadow: none;
    backdrop-filter: none;
    -webkit-backdrop-filter: none;
    border: 2px dashed #ff9d3c;
    background: rgba(255, 157, 60, 0.13);
  }
  /* Das Laufband steht immer da – deutlicher als alles, was kommt und geht */
  .zones .zone.zone.zone.dock {
    background: repeating-linear-gradient(45deg, rgba(255, 157, 60, 0.34) 0 10px, rgba(20, 14, 6, 0.42) 10px 20px);
  }
  .zones .chips {
    z-index: 28;
  }
  /* Inhalt gibt nur das Maß vor */
  .zones .zone > :not(b) {
    visibility: hidden;
  }
  .zones .zone > b {
    position: absolute;
    left: 50%;
    top: 50%;
    transform: translate(-50%, -50%);
    padding: 5px 12px;
    border-radius: 8px;
    background: rgba(20, 14, 6, 0.86);
    color: #ffc98f;
    font: 600 18px/1.2 system-ui, sans-serif;
    white-space: nowrap;
    text-shadow: none;
  }
`;var Go=q`
  /* E-Ink: die alte Seite sofort weg – sonst stünden kurz zwei Seiten übereinander */
  :host([asleep])::after {
    content: "";
    position: fixed;
    inset: 0;
    z-index: 2147483647;
    background: #000;
  }
  :host([eink]) .layer.out {
    display: none;
  }
  /* E-Ink: Farben wechseln hart (hell/dunkel), nicht in zwei Sekunden Überblendung */
  :host([eink]) {
    transition: none !important;
  }
  :host {
    position: relative;
    display: block;
    width: 100%;
    height: 100%;
    overflow: hidden;
    /* Momente (Kamera-Bild-im-Bild, Musik-Karte, Hinweis) als eine Familie: Ecken folgen dem Stil */
    --af-moment-radius: min(var(--af-card-radius, 30px), 32px);
    --af-moment-shadow: var(--af-panel-shadow, var(--af-shadow));
    /* Knöpfe eckig wie die Karten: ab etwa 20 px Eckenradius werden sie zur Pille */
    --af-btn-radius: calc(var(--af-card-radius, 30px) * 1.3);
    --af-moment-pad: 26px;
    --af-moment-label: calc(15px * var(--af-fs, 1));
    /* Falls doch Ränder bleiben (extreme Seitenverhältnisse): in der Farbe des Stils statt schwarz */
    background: var(--af-bg);
    /* Cover-Farben und Stilwechsel weich überblenden (die Werte sind als <color> angemeldet) */
    transition:
      --af-accent 2s ease,
      --af-bg 2s ease,
      --af-cover-tint 2s ease,
      --af-cover-1 2s ease,
      --af-cover-2 2s ease,
      --af-cover-3 2s ease;
    -webkit-tap-highlight-color: transparent;
    user-select: none;
    /* Android/Fully: kein automatisches Vergrößern einzelner Textblöcke („Text-Autosizing“) */
    -webkit-text-size-adjust: none;
    text-size-adjust: none;
  }
  .empty {
    color: #888;
    font: 16px system-ui;
    padding: 24px;
  }
  /* Abend fließend: warmer Schleier, der dem Sonnenstand folgt (über den Seiten, unter allen Einblendungen) */
  .dusk {
    position: absolute;
    inset: 0;
    z-index: 2; /* auch über den festen Kacheln */
    pointer-events: none;
    background: #ff8a2a;
    mix-blend-mode: multiply;
    transition: opacity 120s linear;
  }
  .stage {
    position: absolute;
    left: 50%;
    top: 50%;
    width: 1280px;
    height: 800px;
    background-color: var(--af-bg);
    color: var(--af-ink);
    font-family: var(--af-sans);
    font-variant-numeric: lining-nums;
    font-size-adjust: var(--af-text-adjust, none);
    overflow: hidden;
    -webkit-font-smoothing: antialiased;
  }
  .display {
    font-family: var(--af-display);
    font-size-adjust: none;
    font-variation-settings: var(--af-display-axes, normal);
    font-weight: calc(var(--af-clock-weight) + var(--af-clock-weight-shift, 0));
    letter-spacing: var(--af-clock-track);
  }
  .tick {
    font-variant-numeric: tabular-nums lining-nums;
  }
  .faint {
    color: var(--af-ink-3);
  }
  .ic {
    width: 1em;
    height: 1em;
    flex: none;
  }
  /* Hell/Dunkel-Wechsel: kurz ausblenden statt hart umschalten */
  .stage {
    transition: opacity 1.5s var(--af-ease-soft);
    perspective: 2400px;
  }
  /* Raumlicht und Ruhen: Schwarz über allem, weich – Tippen geht hindurch */
  .dimmer {
    position: absolute;
    inset: 0;
    background: #000;
    pointer-events: none;
    z-index: 9000;
    transition: opacity 6s ease;
  }
  /* Angetippt: sofort hell, nicht erst nach Sekunden */
  .stage.touched .dimmer {
    transition-duration: 0.4s;
  }
  /* Ohne Verbindung zu HA: Kacheln gedämpft, ein ruhiger Hinweis unten */
  .stage.offline :is(af-page, af-ground, af-fixed) {
    filter: saturate(0.3) brightness(0.86);
    transition: filter 2s ease;
  }
  .offline-note {
    position: absolute;
    left: 50%;
    bottom: 34px;
    translate: -50% 0;
    z-index: 8000;
    display: flex;
    align-items: center;
    gap: 10px;
    padding: 10px 18px;
    border-radius: 999px;
    font-size: calc(15px * var(--af-fs, 1));
    color: var(--af-ink-2);
    background: color-mix(in srgb, var(--af-bg, #000) 82%, transparent);
    border: 1px solid var(--af-line);
    animation: m-fade 1.2s ease both;
  }
  .offline-note .ic {
    width: 18px;
    height: 18px;
    opacity: 0.8;
  }
  .ov.notice .box .pic {
    width: min(100%, 440px);
    max-height: 46cqh;
    object-fit: cover;
    border-radius: calc(var(--af-radius, 18px) * 0.7);
    margin: 0 auto 14px;
    display: block;
  }
  .stage.dim {
    opacity: 0;
  }
`,Yo=q`
  .ptitle {
    font-size: 34px;
    margin: 4px 4px 18px;
  }
  /* Einzelheiten einer Laufband-Zeile */
  .tdetail .tbody {
    margin: 0 4px 18px;
    font-size: 21px;
    line-height: 1.45;
    color: var(--af-ink-2);
    white-space: pre-line;
  }
  .tdetail .trows {
    display: grid;
    grid-template-columns: 1fr auto;
    gap: 10px 28px;
    margin: 0 4px;
    font-size: 22px;
    color: var(--af-ink-2);
  }
  .tdetail .trows b {
    font-weight: 500;
    color: var(--af-ink);
    text-align: right;
  }
  .ask {
    z-index: 45;
  }
  .ask h2 {
    font-size: 40px;
    overflow-wrap: anywhere;
  }
  .choices {
    display: flex;
    justify-content: center;
    gap: 16px;
    margin-top: 34px;
  }
  .choices button {
    font: 500 22px/1 var(--af-sans);
    padding: 18px 40px;
    border-radius: var(--af-btn-radius);
    border: 1px solid var(--af-line);
    background: transparent;
    color: var(--af-ink);
    cursor: pointer;
  }
  .choices .yes {
    background: var(--af-accent);
    border-color: transparent;
    color: var(--af-bg);
  }
  .toast {
    position: absolute;
    z-index: 60;
    left: 50%;
    bottom: max(34px, calc(var(--af-dock, 0px) + 14px));
    transform: translateX(-50%);
    display: flex;
    align-items: center;
    gap: 10px;
    padding: 13px 22px;
    border-radius: 999px;
    background: var(--af-chip);
    backdrop-filter: blur(14px);
    -webkit-backdrop-filter: blur(14px);
    border: 1px solid var(--af-line);
    color: var(--af-ink);
    font-size: calc(18px * var(--af-fs, 1));
    white-space: nowrap;
    animation: toast 2.6s var(--af-ease) both;
    pointer-events: none;
  }
  /* über einem Raum und der Klingel oben – unten stünde er auf den Szenen oder den Antworten */
  .toast.head {
    top: 26px;
    bottom: auto;
  }
  .toast.night {
    background: var(--af-bg);
  }
  .toast.undo {
    padding: 8px 8px 8px 22px;
    animation-duration: 8s;
    pointer-events: auto;
  }
  .toast button {
    display: inline-flex;
    align-items: center;
    gap: 8px;
    min-height: 52px;
    margin-left: 10px;
    padding: 0 22px;
    border: 0;
    border-radius: 999px;
    background: color-mix(in srgb, var(--af-accent) 24%, var(--af-bg));
    color: var(--af-ink);
    font: inherit;
    font-weight: 600;
    cursor: pointer;
  }
  .toast button:focus-visible {
    outline: 3px solid var(--af-accent);
    outline-offset: 2px;
  }
  .toast.hint {
    animation: toast-in 0.6s 3s var(--af-ease) both;
  }
  @keyframes toast-in {
    from {
      opacity: 0;
      transform: translate(-50%, 10px);
    }
  }
  .toast .ic {
    color: var(--af-good);
    font-size: calc(20px * var(--af-fs, 1));
  }
  .toast.bad .ic {
    color: var(--af-alert);
  }
  @keyframes toast {
    0% {
      opacity: 0;
      transform: translate(-50%, 10px);
    }
    12%,
    82% {
      opacity: 1;
      transform: translate(-50%, 0);
    }
    100% {
      opacity: 0;
      transform: translate(-50%, 0);
    }
  }
`,Xo=q`
  .control {
    z-index: 26;
    background: var(--af-bg);
    color: var(--af-ink);
    font-family: var(--af-sans);
  }
  .control.covered {
    visibility: hidden;
  }
  .control iframe {
    position: absolute;
    inset: 0;
    width: 100%;
    height: 100%;
    border: 0;
    /* Stilfarbe statt Grau, solange das Dashboard lädt – der Wechsel bleibt ruhig */
    background: var(--af-bg);
  }
  /* nur der Knopf: „back“ tragen auch zurückgeblätterte Seiten (.layer.back) */
  .control .back {
    position: absolute;
    left: 50%;
    bottom: 22px;
    transform: translateX(-50%);
    display: flex;
    align-items: center;
    gap: 10px;
    padding: 13px 22px;
    border-radius: 999px;
    background: var(--af-chip);
    backdrop-filter: blur(14px);
    -webkit-backdrop-filter: blur(14px);
    border: 1px solid var(--af-line);
    font-size: calc(17px * var(--af-fs, 1));
    font-weight: 500;
    cursor: pointer;
  }
  .control .back span {
    color: var(--af-ink-3);
    font-weight: 400;
  }

  /* Hochformat: Overlays auf die schmale Bühne anpassen */
  :host([orient="portrait"]) .msg {
    left: 48px;
    right: 48px;
    bottom: 120px;
    flex-direction: column;
    align-items: flex-start;
    gap: 26px;
  }
  :host([orient="portrait"]) .alarm h1 {
    font-size: 68px;
  }
  :host([orient="portrait"]) .pip,
  :host([orient="portrait"]) .mmini {
    left: 32px;
    right: 32px;
    width: auto;
  }
  :host([orient="portrait"]) .mcard {
    right: 32px;
    left: 32px;
    width: auto;
    bottom: 40px;
  }
  :host([orient="portrait"]) :is(.mmini, .mcard).lay-cover {
    width: 340px;
  }
  :host([orient="portrait"]) :is(.mmini, .mcard).lay-cover:is(.pos-bottom-right, .pos-top-right) {
    left: auto;
  }
  :host([orient="portrait"]) .pip .v {
    height: 420px;
  }
  :host([orient="portrait"]) .box {
    width: auto;
    margin: 0 40px;
  }

  @media (prefers-reduced-motion: reduce) {
    /* Seitenwechsel: kurz überblenden statt hart umschalten */
    .layer {
      animation: fade-in 0.3s ease backwards;
    }
    .layer.out {
      animation: fade-out 0.3s ease both;
    }
    .leaving.leaving.leaving.leaving {
      animation: ov-out 0.2s linear forwards !important;
    }
    /* Momente: nur überblenden, ohne Bewegung und Unschärfe */
    .m-in:is(.m-soft, .m-rise, .m-zoom, .m-t-rise, .m-t-ink, .m-t-lens, .m-t-flap, .m-t-glow, .m-t-type, .m-t-pixel, .m-t-pop, .m-t-unfold, .m-t-wipe) {
      --m-anim: m-fade;
      --m-ease: ease;
    }
    .pip,
    .mcard,
    .mbg,
    .art,
    .box,
    .notice.headline .hl,
    .hart *,
    .alarm af-camera-view,
    .bell::before,
    .bell::after,
    .live i {
      animation-duration: 0.01s;
    }
  }
`;var qd=new Set(["on","home","detected","occupied","unknown","unavailable"]),Ja=(s,i=[])=>i.some(t=>{let e=s?.states[t]?.state;if(e===void 0)return!1;let a=Number(e);return qd.has(e)||e!==""&&Number.isFinite(a)&&a>0}),Qo=(s,i={})=>{let t=(i.min??20)/100,e=Math.max(t,(i.max??100)/100),a=Math.max(.1,i.dark_lux??5),n=Math.max(a*1.01,i.bright_lux??300),r=(Math.log(Math.max(s,.1))-Math.log(a))/(Math.log(n)-Math.log(a));return Math.round((t+(e-t)*Math.min(1,Math.max(0,r)))*100)/100},_d=55,Jo=(s,i,t,e)=>{let a=t.target??"all";if(a==="all"||!s||!i)return 0;let n=t.id.startsWith("notify-"),r=s.displays.filter(d=>(!t.displays?.length||t.displays.includes(d.id))&&(n||d.events==="all"||d.events.includes(t.id))),o=r.findIndex(d=>d.id===i);if(o<0)return 0;if(a==="wave")return Math.min(o*(t.wave_delay??6),_d);let l=d=>!!d.presence?.entities?.length&&Ja(e,d.presence.entities);return l(r[o])?0:r.some(l)?null:0},Zo=new Set(["unavailable","unknown"]),Di=class{constructor(){this.good=new Map}remember(i,t){if(i)for(let[e,a]of Object.entries(i.states))t?.states[e]!==a&&(Zo.has(a.state)||this.good.set(e,a))}patch(i){if(!i)return i;let t;for(let[e,a]of Object.entries(i.states)){let n=Zo.has(a.state)?this.good.get(e):void 0;n&&((t??={...i.states})[e]=n)}return t?{...i,states:t}:i}};var Ri=class{constructor(i){this.d=i;this.since=0;this.holdUntil=0;this.stale=new Di;this.onDown=()=>{this.since||(this.since=Date.now()),this.check()};this.onUp=()=>{this.since&&(this.holdUntil=Date.now()+(this.d.display?.offline?.keep??10)*6e4),this.since=0,this.check()};i.addController(this)}hostDisconnected(){this.unwatch()}watch(){let i=this.d.hass?.connection;!i?.addEventListener||i===this.conn||(this.unwatch(),this.conn=i,i.addEventListener("disconnected",this.onDown),i.addEventListener("ready",this.onUp),i.connected===!1&&this.onDown())}unwatch(){let i=this.conn;i?.removeEventListener?.("disconnected",this.onDown),i?.removeEventListener?.("ready",this.onUp),this.conn=void 0}check(i=Date.now()){let t=this.d.display?.offline,e=!this.d.preview&&!!this.since&&(t?.look??"calm")!=="none"&&i-this.since>=(t?.after??15)*1e3;e!==this.d.offlineShown&&(this.d.offlineShown=e),this.holdUntil&&i>this.holdUntil&&(this.holdUntil=0,this.d.requestUpdate())}get hass(){return this.since||this.holdUntil>Date.now()?this.stale.patch(this.d.hass):this.d.hass}};var tl=(s,i=40)=>{let t=Math.floor((s.getHours()*60+s.getMinutes())/5)*5;return Math.round(i*Math.cos(2*Math.PI*(t/60-9)/24))||0},el=s=>{let i=/^"Ambiframe ([^"]+)"/.exec(s??"");return!!i&&Cs.some(t=>t.name.replace(/ \(.*\)$/,"")===i[1]&&t.weight.includes(" "))};var Cd,Ed=()=>Cd??=typeof CSS<"u"&&!!(CSS.supports?.("backdrop-filter","blur(1px)")||CSS.supports?.("-webkit-backdrop-filter","blur(1px)"))&&!globalThis.matchMedia?.("(prefers-reduced-transparency: reduce)").matches,Oi=class{constructor(i){this.d=i;this.coverGen=0;this.artLook="";this.fading=!1;this.dyed=new Set}apply(){let i=this.d.config?.design,t=(S,O)=>O?this.d.style.setProperty(S,O):this.d.style.removeProperty(S),e=this.d.hass?.themes,a=ra(e,oa(this.d.theme,this.d.display?.design?.ha_theme??i?.ha_theme,e),this.d.mode),n=this.colorSource(this.d.mode),r=n.set,o=Object.entries(pn(this.d.theme,this.d.mode,n)).map(([S,O])=>[`--af-${S}`,O]),l=`${this.d.theme}|${this.d.mode}`;this.artLook===l&&this.d.style.getPropertyValue("--af-bg-art")!==(o.find(([S])=>S==="--af-bg-art")?.[1]??"")&&this.fadeArt(),this.artLook=l;for(let S of this.dyed)o.some(([O])=>O===S)||t(S);let d=(S,O)=>S?`color-mix(in srgb, ${S} ${O}%, transparent)`:void 0,h=this.d.kids&&this.d.display?.kids_text_size||(this.d.display?.text_size??i?.text_size??"normal");t("--af-fs",h==="large"?"1.15":h==="xlarge"||h==="far"?"1.3":void 0),t("--af-far",h==="far"?"1":void 0);for(let[S,O]of Object.entries(Ge(Ue(i,void 0,this.d.theme))))t(S,O);t("--af-night-rgb",this.d.display?.night?.tone==="red"?"122, 30, 18":void 0);let m=(this.d.display?.contrast??i?.contrast)==="high";t("--af-c2",m?"0.9":void 0),t("--af-c3",m?"0.72":void 0);let u=r.ink??(m?"var(--af-ink)":void 0);t("--af-accent",r.accent??i?.accent),t("--af-accent-soft",d(r.accent??i?.accent,14)),t("--af-bg",r.bg),t("--af-ink",r.ink),t("--af-ink-2",d(u,m?86:66)),t("--af-ink-3",d(u,m?66:40));let v=$t.find(S=>S.id===this.d.theme)?.[this.d.mode],b=S=>S&&tn(S,Zs["accent-text"],r.ink??v?.ink??"",r.bg??v?.bg??"",r.card?void 0:v?.card);t("--af-accent-text",b(r.accent??i?.accent??(r.bg?v?.accent:void 0))),t("--af-good-text",b(r.good??(r.bg?v?.good:void 0))),t("--af-lead",r.ink),t("--af-line",d(u,m?20:12)),t("--af-surface",d(r.ink,5));let y=$t.find(S=>S.id===this.d.theme),w={...i?.card_style?un[i.card_style]:{}};if((i?.glass==="liquid"||this.d.theme==="liquid"&&i?.glass!=="classic")&&!this.d.eink&&Ed()){let S=this.d.hass?.states["sun.sun"]?.attributes,O=K=>w[`--af-${K}`]??y?.[this.d.mode][K];Object.assign(w,rn(O("card-filter"),O("card-shadow"),this.d.mode,nn(S?.azimuth,S?.elevation)))}let M=i?.card_style==="outline"||i?.card_style==="none";for(let S of fn)t(S,w[S]);let T=i?.colors?.[this.d.mode]?.card||r.card_opacity!=null||a.colors.card&&!la[i?.palette??""]||!y?.[this.d.mode].card;t("--af-card",r.card&&T&&!M?d(r.card,Number(r.card_opacity??100)):w["--af-card"]),t("--af-good",r.good),t("--af-alert",r.alert),t("--af-cold",r.cold),t("--af-warn",a.warn),t("--af-card-radius",i?.radius!=null?`${i.radius}px`:a.radius),t("--af-display",Ot(i?.fonts?.display)||a.font),t("--af-sans",Ot(i?.fonts?.text)||Ot(i?.fonts?.display)||a.font);let k=i?.type_breathe&&!this.d.eink&&!this.d.still&&!matchMedia("(prefers-reduced-motion: reduce)").matches&&el(Ot(i?.fonts?.display)||a.font||y?.shared.display);t("--af-clock-weight-shift",k?String(tl(new Date)):void 0);let _=o.filter(([S])=>!(S in w)&&!(m&&/^--af-(ink-[23]|line)$/.test(S))&&!(S==="--af-card"&&r.card&&T&&!M));for(let[S,O]of _)this.d.style.getPropertyValue(S)!==O&&t(S,O);this.dyed=new Set(_.map(([S])=>S)),ei(this.d.renderRoot,i?.css)}fadeArt(){let i=this.d.renderRoot.querySelector("af-ground")?.shadowRoot?.querySelector(".root");if(!i||this.fading||this.d.eink||this.d.still||matchMedia("(prefers-reduced-motion: reduce)").matches)return;let{backgroundImage:t,backgroundSize:e}=getComputedStyle(i),a=document.createElement("div");if(t==="none"||!a.animate)return;Object.assign(a.style,{position:"absolute",inset:"0",pointerEvents:"none",backgroundImage:t,backgroundSize:e}),i.after(a),this.fading=!0;let n=()=>(a.remove(),this.fading=!1);a.animate([{opacity:1},{opacity:0}],{duration:2e3,easing:"ease"}).finished.then(n,n)}colorSource(i){let t=this.d.config?.design,e=this.d.hass?.themes,a=ra(e,oa(this.d.theme,this.d.display?.design?.ha_theme??t?.ha_theme,e),i),n=t?.colors?.[i],r={...a.colors,...t?.accent&&{accent:t.accent},...this.d.eink?{}:la[t?.palette??""]?.[hn(this.d.theme,i)],...n};if(this.d.eink)return{set:r};let o=Ys(this.d.hass,t?.data_color)??(t?.palette==="tagesverlauf"?Xs(new Date):void 0),l=o===void 0?void 0:Math.round(o/4)*4,d=l!==void 0?{h:l,s:.6,l:.5}:t?.palette==="eigen"?Us(t.tone??""):void 0,h=this.coverPal??this.photoPal??(d&&Gs(d));return{set:r,tones:h,motif:t?.motif}}watchCover(){let i=this.d.config?.design,t=this.d.hass?.states??{},e=i?.cover_players?.length?i.cover_players:Object.keys(t).filter(r=>r.startsWith("media_player.")),a=i?.cover_colors?e.map(r=>t[r]).find(r=>r?.state==="playing"&&r.attributes.entity_picture)?.attributes.entity_picture:void 0;if(typeof a=="string"){if(clearTimeout(this.coverClear),this.coverClear=void 0,a===this.coverUrl)return;this.coverUrl=a;let r=++this.coverGen;he(a).then(o=>{r!==this.coverGen||!o||(this.coverPal=o,this.d.requestUpdate())});return}if(!this.coverPal||this.coverClear)return;let n=()=>{this.coverPal=this.coverUrl=this.coverClear=void 0,this.coverGen++,this.d.requestUpdate()};i?.cover_colors?this.coverClear=window.setTimeout(n,15e3):n()}watchPhoto(){let i=this.d.layers.filter(a=>!a.leaving).at(-1),e=this.d.config?.design?.photo_colors&&!this.d.eink?i?.page.background?.type==="photo"&&i.photo?.url||this.photoUrl:void 0;if(e!==this.photoUrl){if(this.photoUrl=e,!e){this.photoPal&&(this.photoPal=void 0,this.d.requestUpdate());return}he(e).then(a=>{e===this.photoUrl&&(this.photoPal=a??void 0,this.d.requestUpdate())})}}};var Pd=3e4,Ld=/^(lock\.lock|cover\.(close|stop)_cover|alarm_control_panel\.alarm_arm_\w+)$/,Fi=class{constructor(i){this.d=i;this.length=0;this.typed="";this.checking=!1;this.bad=!1;this.waitUntil=0;this.openUntil=0;this.onKey=i=>{if(/^\d$/.test(i.key))this.type(i.key);else if(i.key==="Backspace")this.erase();else if(i.key==="Escape")this.d.ask?.answer(!1);else return;i.preventDefault()};i.addController(this)}hostDisconnected(){this.d.ask?.answer(!1)}forget(){this.openUntil=0}get leaving(){return this.length>0&&(this.d.guest||this.d.kids)&&this.d.config?.pin?.leave!==!1}guards(i){if(!this.length||Date.now()<this.openUntil||!["toggle","perform","more_info"].includes(i.action))return!1;if(i.action==="more_info"&&this.leaving)return!0;let t=this.d.config?.pin,e=[i.entity,i.data?.entity_id,i.perform].flat();return t?.entities?.some(a=>e.includes(a))?!0:t?.locks!==!1&&$e(i,this.d.hass)&&!Ld.test(i.action==="perform"?i.perform??"":"")}leave(i){if(!this.leaving||Date.now()<this.openUntil)return i();this.request(c("Dashboard \xF6ffnen")).then(t=>t&&i())}async request(i){this.d.ask?.answer(!1),this.typed="",this.bad=!1,window.addEventListener("keydown",this.onKey);let t=await new Promise(a=>{this.d.ask={text:i,answer:a,pin:!0},this.wait();let n=this.waitUntil-Date.now();n>0&&this.block(n/1e3)});clearTimeout(this.idle),clearInterval(this.tick),window.removeEventListener("keydown",this.onKey),this.d.ask=void 0;let e=this.typed;if(this.typed="",!!t)return this.openUntil=Date.now()+(this.d.config?.pin?.minutes??0)*6e4,e}wait(){clearTimeout(this.idle),this.idle=window.setTimeout(()=>this.d.ask?.answer(!1),Pd)}erase(){this.checking||(this.wait(),this.typed=this.typed.slice(0,-1),this.d.requestUpdate())}async type(i){if(this.checking||Date.now()<this.waitUntil||(this.wait(),this.bad=!1,this.typed+=i,this.d.requestUpdate(),this.typed.length<this.length))return;let t=this.d.ask;this.checking=!0;try{let e=await this.d.hass.callWS({type:"ambiframe/pin/check",pin:this.typed});if(this.d.ask!==t)return;if(e.ok)return t?.answer(!0);this.bad=!0,this.typed="",e.wait&&this.block(e.wait)}catch{this.d.showToast(c("Home Assistant ist gerade nicht erreichbar."),!0),this.d.ask===t&&t?.answer(!1)}finally{this.checking=!1,this.d.requestUpdate()}}block(i){this.waitUntil=Date.now()+i*1e3,clearInterval(this.tick),this.tick=window.setInterval(()=>{Date.now()<this.waitUntil?this.wait():(clearInterval(this.tick),this.bad=!1),this.d.requestUpdate()},1e3)}render(){let i=Math.ceil((this.waitUntil-Date.now())/1e3),t=i>0?c("Zu oft vertippt \u2013 noch {n} s",{n:i}):this.bad?c("Das war nicht richtig"):c("PIN eingeben"),e=(a,n,r="")=>p`<button class=${r} ?disabled=${i>0&&!r} @click=${o=>(o.stopPropagation(),n())}>${a}</button>`;return p`<div class="ov notice ask pinpad" role="dialog" aria-modal="true" aria-label=${c("PIN eingeben")}>
      <div class="box">
        <h2 class="display">${this.d.ask?.text}</h2>
        <p class="pnote ${this.bad||i>0?"bad":""}" role="status">${t}</p>
        <div class="dots ${this.bad?"bad":""}" aria-hidden="true">${Array.from({length:this.length},(a,n)=>p`<i class=${n<this.typed.length?"on":""}></i>`)}</div>
        <div class="pad">
          ${"123456789".split("").map(a=>e(a,()=>{this.type(a)}))}
          ${e(c("Abbrechen"),()=>this.d.ask?.answer(!1),"word")} ${e("0",()=>{this.type("0")})}
          ${e(c("L\xF6schen"),()=>this.erase(),"word")}
        </div>
      </div>
    </div>`}},il=q`
  .pinpad h2 {
    font-size: 32px;
  }
  .pnote {
    margin: 10px 0 0;
    font-size: calc(20px * var(--af-fs, 1));
    color: var(--af-ink-2);
  }
  .pnote.bad {
    color: var(--af-alert);
  }
  .dots {
    display: flex;
    justify-content: center;
    gap: 18px;
    margin: 22px 0 26px;
  }
  .dots i {
    width: 16px;
    height: 16px;
    border-radius: 50%;
    box-sizing: border-box;
    border: 2px solid var(--af-ink-3);
    transition: background-color 0.15s ease, border-color 0.15s ease;
  }
  .dots i.on {
    background: var(--af-accent);
    border-color: var(--af-accent);
  }
  .dots.bad {
    animation: pin-no 0.4s ease;
  }
  @keyframes pin-no {
    25%,
    75% {
      transform: translateX(-9px);
    }
    50% {
      transform: translateX(9px);
    }
  }
  .pad {
    display: grid;
    grid-template-columns: repeat(3, 116px);
    justify-content: center;
    gap: 12px;
  }
  .pad button {
    display: grid;
    place-items: center;
    height: 74px;
    padding: 0;
    font: 500 30px/1 var(--af-sans);
    font-variant-numeric: tabular-nums;
    color: var(--af-ink);
    background: var(--af-surface, transparent);
    border: 1px solid var(--af-line);
    border-radius: var(--af-btn-radius);
    cursor: pointer;
    -webkit-tap-highlight-color: transparent;
  }
  .pad button:active {
    background: color-mix(in srgb, var(--af-accent) 24%, transparent);
  }
  .pad button:disabled {
    opacity: 0.35;
  }
  .pad .word {
    font-size: 17px;
    color: var(--af-ink-2);
    border-color: transparent;
    background: none;
  }
`;var Kt={home:["Zuhause","home"],weather:["Wetter","partly"],energy:["Energie","solar"],music:["Musik","music"],cameras:["Kameras","cam"],news:["Nachrichten","news"],calendar:["Kalender","calendar"],travel:["Auto & Wege","car"],photos:["Fotos & Uhr","image"]},Ii={rooms:["home","home"],status:["home","home"],hometiles:["home","bulb"],covers:["home","shutter"],vacuum:["home","robot"],waste:["home","bin"],batteries:["home","battery"],appliances:["home","washer"],activity:["home","motion"],pet:["home","cat"],unusual:["home","eye"],job:["home","printer"],qr:["home","wifi"],notifications:["home","bell"],weather:["weather","partly"],radar:["weather","rain"],sky:["weather","sun"],sunlight:["weather","sun"],air:["weather","flower"],warnings:["weather","warning"],power:["energy","solar"],energyflow:["energy","pylon"],price:["energy","euro"],consumers:["energy","plug"],beststart:["energy","timer"],balance:["energy","gauge"],year:["energy","sun"],media:["music","music"],playlists:["music","list"],camera:["cameras","cam"],doorlog:["cameras","door"],news:["news","news"],newsvideo:["news","tv"],daily:["news","book"],today:["calendar","calendar"],agenda:["calendar","calendar"],calendar:["calendar","calendar"],holidays:["calendar","sparkle"],countdown:["calendar","timer"],timer:["calendar","timer"],todo:["calendar","check"],board:["calendar","pin"],summary:["calendar","sparkle"],timetable:["calendar","backpack"],meals:["calendar","food"],chores:["calendar","star"],car:["travel","car"],commute:["travel","clock"],map:["travel","pin"],persons:["travel","person"],departures:["travel","train"]},ts={value:"gauge",list:"list",chart:"chart",gauge:"gauge",card:"grid",text:"text",headline:"text",important:"sparkle"},Ad=["clock","analog","wordclock","pixel","dayclock","date"],es=s=>s.w*s.h,Hd=(s,i)=>{let t=new Set(JSON.stringify((i.widgets??[]).filter(a=>a.type in ts).map(a=>a.options??{})).match(/\bsensor\.[a-z0-9_]+/g)??[]),e={energy:0,thermo:0};for(let a of t){let n=s?.states[a]?.attributes.device_class;/^(power|energy|monetary|battery)$/.test(n)?e.energy++:/^(temperature|humidity)$/.test(n)&&e.thermo++}if(!(!e.energy&&!e.thermo))return e.energy>e.thermo?["energy","chart"]:["home","thermo"]},is=(s,i)=>{let t=[...i.widgets??[]].sort((l,d)=>es(d)-es(l)),e=i.background?.type,a=t.find(l=>l.type in Ii&&l.type!=="camera")??t.find(l=>l.type==="camera"),n=t.find(l=>l.type in ts&&l.type!=="text"),r=e==="camera"?Ii.camera:e==="music"?Ii.media:a?a.type==="calendar"&&/m(ü|ue)ll|abfall|waste|tonne|garbage|poubelle/i.test(JSON.stringify(a.options??{}))?["calendar","bin"]:Ii[a.type]:e==="photo"||t.some(l=>l.type==="image")?["photos","image"]:Hd(s,i)??(n?["home",ts[n.type]]:t.some(l=>Ad.includes(l.type))?["photos","clock"]:["home","page"]),o=i.topic&&i.topic in Kt?i.topic:r[0];return{topic:o,icon:i.icon||(o===r[0]?r[1]:Kt[o][1])}},al=(s,i,t,e,a)=>{let n=[],r=(l,d)=>{if(n.length>=4||l.id===e||n.some(u=>u.page.id===l.id))return;let h=Jt(s,l,a),m=h?.type==="appliances"?rr(s,h):void 0;n.push({page:l,why:d,text:m&&[m.text,m.big].filter(Boolean).join(" \xB7 ")})},o=Object.values(s?.states??{}).some(l=>l.entity_id.startsWith("media_player.")&&l.state==="playing");for(let{page:l}of i)l.boost_if?.length&&tt(s,l.boost_if,a)&&r(l,"gerade wichtig");if(o){let l=i.find(({page:d})=>d.background?.type==="music"||d.widgets?.some(h=>h.type==="media"&&es(h)>=24));l&&r(l.page,"l\xE4uft gerade")}for(let l of t.filter(d=>d!==e&&!n.some(h=>h.page.id===d)).slice(0,2)){let d=i.find(h=>h.page.id===l);d&&r(d.page,"zuletzt gew\xE4hlt")}for(let{page:l,when:d}of i)d.some(h=>h.length&&tt(s,h,a))&&r(l,"passt gerade");return n};var as="ambiframe-intro",Bi=f`<rect x="3" y="3" width="114" height="74" rx="9" class="s"/>`,Ni=(s,i,t="tap")=>f`<g class=${t}><circle cx=${s} cy=${i} r="13" class="ring"/><circle cx=${s} cy=${i} r="6.5" class="dot"/></g>`,Dd={tile:f`${Bi}<rect x="13" y="14" width="42" height="52" rx="5" class="f"/><rect x="63" y="14" width="44" height="22" rx="5" class="f"/><rect x="63" y="44" width="44" height="22" rx="5" class="f"/>${Ni(34,42)}`,free:f`${Bi}<rect x="13" y="50" width="34" height="16" rx="5" class="f"/><rect x="53" y="50" width="34" height="16" rx="5" class="f"/>${Ni(74,27)}`,hold:f`${Bi}<rect x="21" y="48" width="78" height="20" rx="8" class="f"/><path d="M33 58h.01M47 58h.01M60 58h.01M73 58h.01M87 58h.01" class="p"/>${Ni(60,26,"hold")}`,swipe:f`${Bi}<g class="away"><rect x="42" y="16" width="52" height="24" rx="6" class="f"/>${Ni(56,28,"")}</g><path d="M50 58h36m-9-7 9 7-9 7" class="l"/>`},Wi=class{constructor(i){this.d=i;this.photos=[];i.addController(this)}hostDisconnected(){clearTimeout(this.timer)}open(){this.d.menu=!0,this.photos=this.d.shownPhotos,this.touch()}offerIntro(){let{d:i}=this;return i.display?.intro===!1||!i.touchable||i.viewOnly||i.eink||i.guest||i.night||rt(as)||(et(as,"1"),!rt(as))?!1:(i.menu=!0,this.intro(),!0)}hide(i){this.close(),this.d.hidePhoto(i)}intro(){this.d.menuIntro=!0,clearTimeout(this.timer),this.timer=window.setTimeout(()=>this.close(),6e4)}touch(){clearTimeout(this.timer),this.timer=window.setTimeout(()=>this.close(),2e4)}close(){clearTimeout(this.timer),this.d.menu=!1,this.d.menuMore=!1,this.d.menuTopic=void 0,this.d.menuWhy=!1,this.d.menuIntro=!1,this.d.menuPhotos=!1}fully(){return window.fully}async setMode(i,t,e,a){let n;if(!(!t&&this.d.pin.leaving&&(this.close(),!(n=await this.d.pin.request(a)))))try{await this.d.hass?.callWS({type:`ambiframe/${i}`,on:t,...n?{pin:n}:{}}),this.d.showToast(t?e:a)}catch(r){this.d.showToast(c("Fehlgeschlagen: {error}",{error:It(r)}),!0)}}async run(i){this.touch();let t=this.fully();switch(i){case"pause":await this.d.togglePause();break;case"rooms":this.close(),this.d.openRoom();break;case"voice":this.close(),this.d.openVoice();break;case"travel":this.close(),this.d.time.open();break;case"more":this.d.menuMore=!0;break;case"why":this.d.menuWhy=!0,clearTimeout(this.timer),this.timer=window.setTimeout(()=>this.close(),45e3);break;case"intro":this.intro();break;case"photo":this.photos.length>1?this.d.menuPhotos=!0:this.hide(this.photos[0].id);break;case"guest":await this.setMode("guest",!this.d.guest,c("G\xE4ste-Modus an \u2013 private Seiten sind ausgeblendet"),c("G\xE4ste-Modus aus"));break;case"kids":await this.setMode("kids",!this.d.kids,c("Kinder-Modus an"),c("Kinder-Modus aus"));break;case"next":this.d.browse(1);break;case"mute":{let e=Date.now()<this.d.muteUntil;this.d.muteUntil=e?0:Date.now()+36e5,et("ambiframe-mute-until",String(this.d.muteUntil)),this.d.showToast(e?c("T\xF6ne wieder an"):c("Eine Stunde stumm")),this.d.requestUpdate();break}case"brighter":case"darker":{let e=Number(t?.getScreenBrightness?.()??150),a=Math.max(5,Math.min(255,Math.round(e+(i==="brighter"?40:-40))));t?.setScreenBrightness?.(a),this.d.showToast(c("Helligkeit {n} %",{n:Math.round(a/255*100)}));break}case"screen":this.close(),t?.turnScreenOff?.(!0);break;case"dashboard":this.close(),this.d.openControl();break;case"history":this.close(),this.d.openHistory(!0);break;case"reload":er(c("Am Ger\xE4t neu geladen")),location.reload();break;case"edit":this.close(),this.d.pin.leave(()=>location.assign(`${location.pathname}?edit=1`));break}}render(){if(!this.d.menu)return g;if(this.d.menuWhy)return this.renderWhy();if(this.d.menuIntro)return this.renderIntro();if(this.d.menuPhotos)return this.renderPhotos();let i=this.pageChoices(),t=i.length>1;if(t&&!this.d.menuMore)return this.renderPages(i);let e=this.fully(),a=[...t?[]:this.quickItems(),["next","forward",c("N\xE4chste Seite"),!0],["why","info",c("Warum diese Seite?"),!0],["intro","touch",c("Gesten"),!0],["guest","person",this.d.guest?c("G\xE4ste-Modus aus"):c("G\xE4ste-Modus"),!this.d.locked&&!!this.d.config?.pages.some(n=>n.private)],["kids","person",this.d.kids?c("Kinder-Modus aus"):c("Kinder-Modus"),!this.d.locked&&!!this.d.config?.pages.some(n=>n.kids)],["darker","moon",c("Dunkler"),!!e?.setScreenBrightness],["brighter","sun",c("Heller"),!!e?.setScreenBrightness],["screen","moon",c("Bildschirm aus"),!!e?.turnScreenOff],["dashboard","home",c("Dashboard"),!this.d.locked&&this.d.display?.control?.enabled!==!1],["history","bell",this.d.notices.load().length?c("Mitteilungen ({n})",{n:this.d.notices.load().length}):c("Mitteilungen"),this.d.display?.history!==!1],["reload","reload",c("Neu laden"),!0],["edit","grid",c("Karte bearbeiten"),this.d.hasAttribute("in-card")&&!!this.d.hass?.user?.is_admin]];return p`<div class="qmenu" role="dialog" aria-label=${c("Schnellmen\xFC")}>
      <div class="qhead">
        ${t?p`<button class="qclose" aria-label=${c("Zur\xFCck")} @click=${n=>(n.stopPropagation(),this.touch(),this.d.menuMore=!1)}>${F("back")}</button>`:g}
        <span>${this.d.display?.name??"Ambiframe"}</span>
        <button class="qclose" aria-label=${c("Schlie\xDFen")} @click=${n=>(n.stopPropagation(),this.close())}>${F("close")}</button>
      </div>
      <div class="qgrid">
        ${a.filter(([,,,n])=>n).map(([n,r,o])=>p`<button class=${this.isOn(n)?"on":""} @click=${l=>(l.stopPropagation(),void this.run(n))}>
              ${F(r)}<span>${o}</span>
            </button>`)}
      </div>
    </div>`}renderWhy(){let[i,...t]=this.d.explain();return p`<div class="qmenu" role="dialog" aria-label=${c("Warum diese Seite?")}>
      <div class="qhead">
        <button class="qclose" aria-label=${c("Zur\xFCck")} @click=${e=>(e.stopPropagation(),this.touch(),this.d.menuWhy=!1)}>${F("back")}</button>
        <span>${c("Warum diese Seite?")}</span>
        <button class="qclose" aria-label=${c("Schlie\xDFen")} @click=${e=>(e.stopPropagation(),this.close())}>${F("close")}</button>
      </div>
      <div class="qwhy">
        <p class="lead">${i}</p>
        ${t.length?p`<ul>${t.map(e=>p`<li>${e}</li>`)}</ul>`:g}
      </div>
    </div>`}renderPhotos(){return p`<div class="qmenu qpick" role="dialog" aria-label=${c("Welches Foto nie wieder zeigen?")}>
      <div class="qline">
        <span>${c("Welches Foto nie wieder zeigen?")}</span>
        <button class="qclose" aria-label=${c("Schlie\xDFen")} @click=${i=>(i.stopPropagation(),this.close())}>${F("close")}</button>
      </div>
      <div class="qphotos">
        ${this.photos.map((i,t)=>p`<button aria-label=${c("Foto {n}",{n:t+1})} style="background-image:${Q(i.url)}" @click=${e=>(e.stopPropagation(),this.hide(i.id))}></button>`)}
      </div>
    </div>`}renderIntro(){let i=this.d,t=i.touchLevel==="control"?i.rooms.find(a=>a.id===i.display?.room):void 0,e=[["tile",c("Kachel antippen"),c(i.touchLevel==="control"?"Kameras, Musik, Nachrichten und Rolll\xE4den \xF6ffnen sich gro\xDF":"Kameras, Musik und Nachrichten \xF6ffnen sich gro\xDF"),i.touchLevel!=="view"],["free",c("Freie Stelle antippen"),t?c("\xD6ffnet {room}: Licht, Rolll\xE4den und mehr",{room:ye(i.hass,t)}):c("\xD6ffnet dein Dashboard"),t||!i.locked&&!i.kids],["hold",c("Lange dr\xFCcken"),c("Seite w\xE4hlen, anhalten und mehr"),!0],["swipe",c("Zur Seite wischen"),c("Schiebt Hinweise, Kamera und Musik weg"),!0]];return p`<div class="qmenu qintro" role="dialog" aria-label=${c("So bedienst du dieses Display")}>
      <div class="qline"><span>${c("So bedienst du dieses Display")}</span></div>
      <div class="qgest">
        ${e.filter(([,,,a])=>a).map(([a,n,r])=>p`<div><svg viewBox="0 0 120 80" aria-hidden="true">${Dd[a]}</svg><b>${n}</b><small>${r}</small></div>`)}
      </div>
      <button class="qok" @click=${a=>(a.stopPropagation(),this.close())}>${c("Alles klar")}</button>
    </div>`}quickItems(){let i=this.isOn("mute");return[["voice","mic",c("Sprechen"),!!this.d.voice],["rooms","bulb",c("Licht & R\xE4ume"),this.d.rooms.length>0],["pause",this.d.paused?"play":"pause",this.d.paused?c("Weiter abspielen"):c("Anhalten"),!0],["photo","eye_off",c(this.photos.length>1?"Foto nie wieder zeigen \u2026":"Foto nie wieder zeigen"),this.photos.length>0&&this.d.touchLevel!=="view"&&!this.d.guest&&!this.d.kids],["travel","rewind",c("Zeitreise"),this.d.time.allowed],["mute",i?"speaker":"mute",i?c("T\xF6ne an"):c("1 Stunde stumm"),!0]]}isOn(i){return i==="mute"&&Date.now()<this.d.muteUntil||i==="pause"&&this.d.paused}pageChoices(){if(this.d.fixedPage||this.d.night)return[];let i=new Map;for(let t of this.d.display?.playlist??[]){let e=this.d.pageById(t.page);if(!e||!this.d.pageAllowed(e))continue;let a=i.get(e.id)??{page:e,when:[]};a.when.push([...t.show_if??[],...e.show_if??[]]),i.set(e.id,a)}return[...i.values()]}get recentPages(){return(rt(`ambiframe-pages-${this.d.display?.id??""}`)??"").split(",").filter(Boolean)}pickPage(i){et(`ambiframe-pages-${this.d.display?.id??""}`,[i,...this.recentPages.filter(t=>t!==i)].slice(0,5).join(",")),this.close(),this.d.showPage(i)}renderPages(i){let t=this.d.currentPageId,e=u=>v=>(v.stopPropagation(),this.touch(),u()),a=i.map(({page:u})=>({page:u,...is(this.d.hass,u)})),n=Object.keys(Kt).filter(u=>a.some(v=>v.topic===u)),r=a.length<=8||n.length<2,o=r?void 0:n.find(u=>u===this.d.menuTopic),l=a.find(u=>u.page.id===t)?.topic,d=r||o?[]:al(this.d.hass,i,this.recentPages,t,{display:this.d.display?.id,orientation:this.d.orient}),h=u=>p`<div class="qpages" @scroll=${()=>this.touch()}>
        ${u.map(v=>p`<button class=${v.page.id===t?"on":""} aria-current=${v.page.id===t?"page":g} @click=${e(()=>this.pickPage(v.page.id))}>${Z(v.icon)}<span>${v.page.name}</span></button>`)}
      </div>`,m=(u,v=!1)=>p`<div class="qline"><span>${u}</span>${v?p`<button class="qclose" aria-label=${c("Schlie\xDFen")} @click=${e(()=>this.close())}>${F("close")}</button>`:g}</div>`;return p`<div class="qmenu qpick" role="dialog" aria-label=${c("Seite w\xE4hlen")}>
      ${r?p`${m(c("Seite w\xE4hlen"),!0)}${h(a)}`:g}
      ${o?p`${m(c(Kt[o][0]),!0)}${B(o,h(a.filter(u=>u.topic===o)))}`:g}
      ${d.length?p`${m(c("Jetzt passend"),!0)}
            <div class="qnow">
              ${d.map(u=>p`<button @click=${e(()=>this.pickPage(u.page.id))}>${Z(is(this.d.hass,u.page).icon)}<span><b>${u.page.name}</b><small>${u.text??c(u.why)}</small></span></button>`)}
            </div>`:g}
      ${r?g:p`${o?g:m(c("Alle Seiten"),!d.length)}
            <div class="qtopics ${o?"open":""}" style="--n:${n.length}">
              ${n.map(u=>{let v=a.filter(y=>y.topic===u),b=()=>v.length===1?this.pickPage(v[0].page.id):void(this.d.menuTopic=u===o?void 0:u);return p`<button class="${u===o?"on":""} ${u===l?"here":""}" aria-expanded=${v.length===1?g:String(u===o)} @click=${e(b)}><i>${F(Kt[u][1])}</i>${c(Kt[u][0])}</button>`})}
            </div>`}
      <div class="qfoot">
        ${this.quickItems().filter(([,,,u])=>u).concat([["more","dots",c("Mehr"),!0]]).map(([u,v,b])=>p`<button class=${this.isOn(u)?"on":""} @click=${e(()=>{this.run(u)})}>${F(v)}<span>${b}</span></button>`)}
      </div>
    </div>`}get clear(){let i=this.d;return!(i.streamMode||i.preview||i.night||i.takeover||i.time.on||i.alarm||i.controlOpen||i.popup||i.detail||i.tickerDetail||i.ask||i.talking||i.media?.style==="fullscreen")}renderTalk(){let i=this.d.voice;return!i||i.button===!1||!this.clear?g:p`<button class="nav talk" aria-label=${c("Sprechen")} @click=${t=>(t.stopPropagation(),this.d.openVoice())}>${F("mic")}</button>`}renderNav(){let i=this.d.display;if(!(i?.nav??i?.control?.enabled!==!1)||this.d.fixedPage||!this.clear)return g;let e=(a,n)=>{a.stopPropagation(),this.d.browse(n)};return p`<button class="nav prev" aria-label=${c("Vorherige Seite")} @click=${a=>e(a,-1)}>${F("back")}</button>
      <button class="nav next" aria-label=${c("N\xE4chste Seite")} @click=${a=>e(a,1)}>${F("forward")}</button>`}},sl=q`
  /* Schnellmenü: ruhige Glaskarte unten in der Mitte, große Ziele für Finger */
  .qmenu {
    position: absolute;
    left: 50%;
    bottom: 40px;
    transform: translateX(-50%);
    z-index: 58;
    width: min(860px, calc(100% - 80px));
    box-sizing: border-box;
    padding: 18px 20px 20px;
    border-radius: 30px;
    background: linear-gradient(var(--af-panel), var(--af-panel)), var(--af-panel-base, transparent);
    border: 1px solid var(--af-line);
    box-shadow: var(--af-shadow);
    backdrop-filter: blur(28px) saturate(1.2);
    -webkit-backdrop-filter: blur(28px) saturate(1.2);
    animation: pip-in 0.5s var(--af-ease) backwards;
  }
  .qhead {
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 0 4px 12px;
    font-size: calc(15px * var(--af-fs, 1));
    letter-spacing: var(--af-label-track, 0.14em);
    text-transform: var(--af-label-case, uppercase);
    color: var(--af-ink-3);
  }
  .qgrid {
    display: grid;
    grid-template-columns: repeat(4, 1fr);
    gap: 10px;
  }
  .qmenu button {
    font: inherit;
    color: var(--af-ink);
    background: var(--af-surface, transparent);
    border: 1px solid var(--af-line);
    border-radius: 18px;
    cursor: pointer;
    -webkit-tap-highlight-color: transparent;
  }
  .qgrid button {
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 10px;
    padding: 18px 8px 16px;
    font-size: calc(17px * var(--af-fs, 1));
    transition: transform 0.15s var(--af-ease);
  }
  .qgrid button .ic {
    font-size: 30px;
    color: var(--af-ink-2);
  }
  .qgrid button.on .ic {
    color: var(--af-accent);
  }
  .qgrid button:active,
  .qpages button:active {
    transform: scale(0.96);
  }
  .qwhy {
    max-width: 620px;
    max-height: min(560px, 62vh);
    overflow-y: auto;
    overscroll-behavior: contain;
    font-size: calc(17px * var(--af-fs, 1));
    line-height: 1.45;
  }
  .qwhy .lead {
    margin: 0 0 12px;
    font-size: 1.15em;
    color: var(--af-ink);
  }
  .qwhy ul {
    margin: 0;
    padding: 0;
    list-style: none;
    display: grid;
    gap: 8px;
    color: var(--af-ink-2);
  }
  .qwhy li {
    padding-left: 14px;
    border-left: 2px solid var(--af-line);
  }
  .qphotos {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(150px, 1fr));
    gap: 12px;
    max-height: min(440px, 50vh);
    overflow-y: auto;
  }
  .qmenu .qphotos button {
    height: 150px;
    background: center / cover;
  }
  /* Einführung in die Gesten */
  .qintro {
    width: min(1040px, calc(100% - 60px));
    padding: 22px 28px 24px;
  }
  .qintro .qline {
    justify-content: center;
    margin-bottom: 18px;
    font-size: calc(19px * var(--af-fs, 1));
    color: var(--af-ink);
  }
  .qgest {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(190px, 1fr));
    gap: 24px;
    text-align: center;
  }
  .qgest > div {
    display: grid;
    justify-items: center;
    align-content: start;
    gap: 6px;
  }
  .qgest svg {
    width: min(168px, 100%);
    margin-bottom: 10px;
    fill: none;
    stroke-linecap: round;
    stroke-linejoin: round;
  }
  .qgest b {
    font-weight: 500;
    font-size: calc(18px * var(--af-fs, 1));
  }
  .qgest small {
    font-size: calc(15px * var(--af-fs, 1));
    line-height: 1.35;
    color: var(--af-ink-2);
    text-wrap: balance;
  }
  .qgest .s {
    stroke: var(--af-ink-3);
    stroke-width: 1.5;
  }
  .qgest .f {
    fill: color-mix(in srgb, var(--af-ink) 14%, transparent);
  }
  .qgest .p {
    stroke: var(--af-ink-2);
    stroke-width: 6;
  }
  .qgest .l {
    stroke: var(--af-ink-3);
    stroke-width: 2;
  }
  .qgest .dot {
    fill: var(--af-accent);
  }
  .qgest .ring {
    stroke: var(--af-accent);
    stroke-width: 1.5;
    transform-box: fill-box;
    transform-origin: center;
  }
  .qgest .tap .ring {
    animation: q-tap 2.8s var(--af-ease) infinite;
  }
  .qgest .hold .ring {
    stroke-width: 2.5;
    stroke-dasharray: 82;
    rotate: -90deg;
    animation: q-hold 3.2s linear infinite;
  }
  .qgest .away {
    animation: q-away 3.2s var(--af-ease) infinite;
  }
  @keyframes q-tap {
    0%,
    30% {
      scale: 0.5;
      opacity: 0;
    }
    45% {
      opacity: 1;
    }
    100% {
      scale: 1.35;
      opacity: 0;
    }
  }
  @keyframes q-hold {
    0% {
      stroke-dashoffset: 82;
    }
    50%,
    88% {
      stroke-dashoffset: 0;
      opacity: 1;
    }
    100% {
      stroke-dashoffset: 0;
      opacity: 0;
    }
  }
  @keyframes q-away {
    0%,
    35% {
      translate: 0;
      opacity: 1;
    }
    75%,
    90% {
      translate: 20px;
      opacity: 0.15;
    }
  }
  .qmenu .qok {
    display: block;
    min-height: 50px;
    margin: 22px auto 0;
    padding: 0 34px;
    border-radius: 99px;
    border-color: transparent;
    background: var(--af-fill, var(--af-accent));
    color: var(--af-fill-ink, var(--af-bg));
    font-weight: 600;
    font-size: calc(17px * var(--af-fs, 1));
  }
  @media (prefers-reduced-motion: reduce) {
    .qgest :is(.ring, .away) {
      animation: none !important;
    }
  }
  /* Seitenauswahl: Piktogramm vor Text, jede Seite mit höchstens zwei Tipps */
  .qpick {
    width: min(1040px, calc(100% - 60px));
    padding: 20px 24px;
  }
  .qline {
    display: flex;
    align-items: center;
    justify-content: space-between;
    min-height: 40px;
    padding: 0 4px;
    margin-bottom: 10px;
    font-size: calc(16px * var(--af-fs, 1));
    color: var(--af-ink-3);
  }
  .qnow,
  .qpages {
    display: grid;
    gap: 12px;
    margin-bottom: 20px;
    animation: qin 0.35s var(--af-ease) backwards;
  }
  @keyframes qin {
    from {
      opacity: 0;
      transform: translateY(8px);
    }
  }
  .qnow {
    grid-template-columns: repeat(4, 1fr);
  }
  .qnow button {
    display: flex;
    align-items: center;
    gap: 14px;
    min-width: 0;
    padding: 14px 16px;
    text-align: left;
  }
  .qnow .ic {
    flex: none;
    font-size: 32px;
    color: var(--af-accent-text);
  }
  .qnow span {
    min-width: 0;
  }
  .qnow b,
  .qnow small {
    display: block;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }
  .qnow b {
    font-weight: 500;
    font-size: calc(18px * var(--af-fs, 1));
  }
  .qnow small {
    margin-top: 2px;
    font-size: calc(15px * var(--af-fs, 1));
    color: var(--af-ink-3);
  }
  .qpages {
    grid-template-columns: repeat(6, 1fr);
    max-height: min(420px, 46vh);
    overflow-y: auto;
    overscroll-behavior: contain;
  }
  .qpages button {
    display: grid;
    justify-items: center;
    align-content: center;
    gap: 12px;
    min-width: 0;
    min-height: 128px;
    padding: 12px 8px;
    font-size: calc(16px * var(--af-fs, 1));
    line-height: 1.2;
    text-align: center;
  }
  .qpages .ic {
    font-size: 42px;
  }
  .qpages span {
    display: -webkit-box;
    -webkit-box-orient: vertical;
    -webkit-line-clamp: 2;
    max-width: 100%;
    overflow: hidden;
    overflow-wrap: anywhere;
    hyphens: auto;
  }
  .qpages button.on {
    border-color: var(--af-accent);
    color: var(--af-accent-text);
  }
  .qtopics {
    display: grid;
    grid-template-columns: repeat(var(--n, 9), 1fr);
    gap: 4px;
  }
  .qmenu .qtopics button {
    display: grid;
    justify-items: center;
    gap: 10px;
    min-width: 0;
    padding: 4px 0;
    border: 0;
    background: none;
    font-size: calc(15px * var(--af-fs, 1));
    line-height: 1.2;
    text-align: center;
    color: var(--af-ink-2);
    transition: opacity 0.25s var(--af-ease);
  }
  .qtopics i {
    width: 76px;
    height: 76px;
    display: grid;
    place-items: center;
    box-sizing: border-box;
    border-radius: 50%;
    border: 1px solid var(--af-line);
    background: var(--af-surface, transparent);
    color: var(--af-ink);
    font-size: 36px;
    font-style: normal;
    transition: background-color 0.25s var(--af-ease), transform 0.15s var(--af-ease);
  }
  .qtopics .here i {
    border-color: var(--af-accent);
  }
  .qtopics.open button:not(.on) {
    opacity: 0.6;
  }
  .qmenu .qtopics .on {
    color: var(--af-ink);
  }
  .qtopics .on i {
    background: var(--af-accent);
    border-color: transparent;
    color: var(--af-bg);
  }
  .qtopics button:active i,
  .qnow button:active,
  .qfoot button:active {
    transform: scale(0.96);
  }
  .qfoot {
    display: flex;
    flex-wrap: wrap;
    justify-content: center;
    gap: 4px 12px;
    margin-top: 18px;
    padding-top: 14px;
    border-top: 1px solid var(--af-line);
  }
  /* ab sechs Befehlen enger, damit „Mehr“ nicht allein in die zweite Zeile rutscht */
  .qfoot:has(:nth-child(6)) {
    column-gap: 0;
  }
  .qpages + .qfoot {
    margin-top: 0;
  }
  .qmenu .qfoot button {
    display: flex;
    align-items: center;
    gap: 10px;
    min-height: 48px;
    padding: 0 18px;
    border: 0;
    border-radius: 99px;
    background: none;
    font-size: calc(16px * var(--af-fs, 1));
    color: var(--af-ink-2);
  }
  .qfoot .ic {
    font-size: 22px;
  }
  .qmenu .qfoot .on {
    color: var(--af-accent-text);
  }
  .qclose {
    width: 40px;
    height: 40px;
    display: grid;
    place-items: center;
    padding: 0;
    font-size: 20px;
  }
  :host([orient="portrait"]) {
    --af-side-pad: 0px;
  }
  :host([orient="portrait"]) .qgrid {
    grid-template-columns: repeat(3, 1fr);
  }
  :host([orient="portrait"]) .qgest {
    grid-template-columns: repeat(2, 1fr);
  }
  :host([orient="portrait"]) .qnow {
    grid-template-columns: repeat(2, 1fr);
  }
  :host([orient="portrait"]) .qpages {
    grid-template-columns: repeat(4, 1fr);
  }
  :host([orient="portrait"]) .qtopics {
    grid-template-columns: repeat(min(5, var(--n, 9)), 1fr);
    row-gap: 14px;
  }
  /* Pfeile zum Blättern: klein, halb durchsichtig, im freien Rand der unteren Ecken */
  .nav {
    position: absolute;
    bottom: 6px;
    z-index: 24;
    width: 40px;
    height: 40px;
    padding: 0;
    display: grid;
    place-items: center;
    border-radius: 50%;
    border: 1px solid var(--af-line);
    background: linear-gradient(var(--af-panel), var(--af-panel)), var(--af-panel-base, transparent);
    color: var(--af-ink);
    font-size: 20px;
    /* in Ruhe kaum da, nach jeder Berührung einige Sekunden deutlich */
    opacity: 0.12;
    cursor: pointer;
    -webkit-tap-highlight-color: transparent;
    backdrop-filter: blur(12px);
    -webkit-backdrop-filter: blur(12px);
    transition: opacity 0.4s var(--af-ease), transform 0.2s var(--af-ease);
  }
  /* HA-App (Kiosk-Modus auf iPad/iPhone): in einer Ecke liegt das Zahnrad der App – Pfeile mittig an die Seiten */
  :host([app]) .nav {
    bottom: auto;
    top: calc(50% - 20px);
  }
  .nav.prev {
    left: 6px;
  }
  .nav.next {
    right: 6px;
  }
  .stage.touched .nav {
    opacity: 0.6;
  }
  /* Sprechen: im Rand rechts neben den Kacheln, dort läuft auch kein Laufband */
  .stage .nav.talk {
    top: calc(50% - 74px);
    right: 5px;
    bottom: auto;
    width: 46px;
    height: 46px;
    font-size: 24px;
    opacity: 0.45;
  }
  .stage.touched .nav.talk {
    opacity: 0.9;
  }
  /* Hochkant ist der Rand schmaler: kleiner gezeichnet, die Tippfläche bleibt groß */
  :host([orient="portrait"]) .stage .nav.talk {
    right: 3px;
    width: 34px;
    height: 34px;
    font-size: 19px;
  }
  :host([orient="portrait"]) .nav.talk::after {
    content: "";
    position: absolute;
    inset: -14px -3px -14px -14px;
  }
  .nav:active {
    opacity: 0.9;
    transform: scale(0.94);
  }
`;var nl=q`
  /* Anlass-Effekt über allem */
  .effect {
    position: absolute;
    inset: 0;
    z-index: 40;
    display: grid;
    place-items: center;
    /* leichter Schleier, damit der Titel über der Seite lesbar bleibt */
    background: var(--af-veil);
    animation: fade-in 1s var(--af-ease-soft) both;
  }
  .effect af-ambient {
    position: absolute;
    inset: 0;
  }
  /* mit Titel tritt die Seite deutlich zurück – sonst konkurriert die Uhr mit dem Glückwunsch */
  .effect.titled {
    background: color-mix(in srgb, var(--af-bg) 55%, transparent);
    -webkit-backdrop-filter: blur(10px);
    backdrop-filter: blur(10px);
  }
  .effect-title {
    position: relative;
    text-align: center;
    font-size: 96px;
    line-height: 1.05;
    color: var(--af-ink);
    text-shadow: 0 4px 30px var(--af-bg);
    animation: title-pop 1s cubic-bezier(0.34, 1.56, 0.64, 1) 0.3s both;
  }
  @keyframes title-pop {
    from {
      opacity: 0;
      transform: scale(0.85);
    }
  }
  /* Anlass klingt aus, statt abzubrechen */
  .effect.leaving {
    animation-duration: 1.4s !important;
  }
  .effect-title small {
    display: block;
    margin-top: 16px;
    font-size: 34px;
    color: var(--af-ink-2);
  }
`,rl=q`
  /* Geschlossene Einblendungen gleiten dorthin zurück, woher sie kamen */
  .leaving {
    pointer-events: none;
    animation: ov-out 0.4s var(--af-ease) forwards !important;
  }
  :is(.pip, .mcard, .mmini).leaving {
    animation-name: pip-out !important;
  }
  :is(.pip, .mcard, .mmini).leaving:is(.pos-bottom-left, .pos-top-left) {
    animation-name: pip-out-left !important;
  }
  :is(.mcard, .mmini).leaving:is(.lay-bar, .lay-pill, .lay-cover) {
    animation-name: ov-out !important;
  }
  @keyframes ov-out {
    to {
      opacity: 0;
    }
  }
  /* Momente mit eigenem Erscheinen (design.moments / Ereignis): sanft statt plötzlich */
  .m-in:is(.m-fade, .m-soft, .m-rise, .m-zoom, .m-t-rise, .m-t-fade, .m-t-ink, .m-t-lens, .m-t-flap, .m-t-glow, .m-t-type, .m-t-pixel, .m-t-pop, .m-t-unfold, .m-t-wipe) {
    animation: var(--m-anim) var(--m-in, var(--m-def, 0.8s)) var(--m-ease, var(--af-ease-soft, ease)) backwards !important;
  }
  /* Erscheinen je Stil (nichts eingestellt): eigene Bewegung, eigene Grunddauer */
  .m-t-rise {
    --m-anim: m-t-rise;
    --m-def: 0.9s;
  }
  .m-t-fade {
    --m-anim: m-fade;
    --m-def: 0.6s;
  }
  .m-t-ink {
    --m-anim: m-t-ink;
    --m-def: 1.4s;
  }
  .m-t-lens {
    --m-anim: m-t-lens;
    --m-def: 1s;
    --m-ease: cubic-bezier(0.2, 0.9, 0.25, 1.05);
  }
  .m-t-flap {
    --m-anim: m-t-flap;
    --m-def: 0.7s;
    --m-ease: cubic-bezier(0.5, 0, 0.2, 1.25);
    transform-origin: 50% 0;
  }
  .m-t-glow {
    --m-anim: m-t-glow;
    --m-def: 1.1s;
    --m-ease: linear;
  }
  .m-t-type {
    --m-anim: m-t-type;
    --m-def: 0.7s;
    --m-ease: steps(14, end);
  }
  .m-t-pixel {
    --m-anim: m-t-pixel;
    --m-def: 0.6s;
    --m-ease: steps(6, end);
  }
  .m-t-pop {
    --m-anim: m-t-pop;
    --m-def: 0.8s;
    --m-ease: cubic-bezier(0.34, 1.56, 0.64, 1);
  }
  .m-t-unfold {
    --m-anim: m-t-unfold;
    --m-def: 1.1s;
    --m-ease: var(--af-ease-io, ease-in-out);
  }
  .m-t-wipe {
    --m-anim: m-t-wipe;
    --m-def: 0.7s;
    --m-ease: cubic-bezier(0.7, 0, 0.2, 1);
  }
  @keyframes m-t-rise {
    from {
      opacity: 0;
      transform: translateY(24px);
    }
  }
  @keyframes m-t-ink {
    from {
      opacity: 0;
      filter: blur(8px);
    }
    40% {
      opacity: 0.5;
    }
  }
  @keyframes m-t-lens {
    from {
      opacity: 0;
      transform: scale(0.92);
      filter: blur(12px) saturate(1.6);
    }
  }
  @keyframes m-t-flap {
    from {
      opacity: 0;
      transform: perspective(900px) rotateX(-88deg);
    }
    30% {
      opacity: 1;
    }
  }
  @keyframes m-t-glow {
    0% {
      opacity: 0;
      filter: brightness(2.2) blur(2px);
    }
    12% {
      opacity: 0.85;
    }
    20% {
      opacity: 0.2;
    }
    34% {
      opacity: 1;
    }
    44% {
      opacity: 0.55;
    }
    60% {
      opacity: 1;
      filter: brightness(1.4) blur(0.5px);
    }
  }
  @keyframes m-t-type {
    from {
      clip-path: inset(0 100% 0 0);
    }
    to {
      clip-path: inset(0 0 0 0);
    }
  }
  @keyframes m-t-pixel {
    from {
      opacity: 0;
      clip-path: inset(46% 46% 46% 46%);
    }
    20% {
      opacity: 1;
    }
    to {
      clip-path: inset(0 0 0 0);
    }
  }
  @keyframes m-t-pop {
    from {
      opacity: 0;
      transform: scale(0.6) rotate(-3deg);
    }
    50% {
      opacity: 1;
    }
  }
  @keyframes m-t-unfold {
    from {
      opacity: 0;
      clip-path: inset(0 50% 0 50%);
    }
    45% {
      opacity: 1;
    }
    to {
      clip-path: inset(0 0 0 0);
    }
  }
  @keyframes m-t-wipe {
    from {
      clip-path: inset(0 100% 0 0);
    }
    to {
      clip-path: inset(0 0 0 0);
    }
  }
  .m-fade {
    --m-anim: m-fade;
  }
  .m-soft {
    --m-anim: m-soft;
  }
  .m-rise {
    --m-anim: m-rise;
  }
  .m-zoom {
    --m-anim: m-zoom;
  }
  .m-in.m-none {
    animation: none !important;
  }
  .m-in.m-in.m-in.leaving {
    animation: ov-out var(--m-out, 0.4s) var(--af-ease-soft, ease) forwards !important;
  }
  @keyframes m-fade {
    from {
      opacity: 0;
    }
  }
  @keyframes m-soft {
    from {
      opacity: 0;
      filter: blur(14px);
      transform: scale(1.02);
    }
  }
  @keyframes m-rise {
    from {
      opacity: 0;
      transform: translateY(48px);
    }
  }
  @keyframes m-zoom {
    from {
      opacity: 0;
      transform: scale(0.9);
    }
  }
  @keyframes pip-out {
    to {
      transform: translateX(calc(100% + 64px));
    }
  }
  @keyframes pip-out-left {
    to {
      transform: translateX(calc(-100% - 64px));
    }
  }
  @keyframes slide-in {
    from {
      opacity: 0;
      transform: translateX(4%);
    }
  }
  @keyframes slide-out {
    to {
      opacity: 0;
      transform: translateX(-4%);
    }
  }
  @keyframes zoom-in {
    from {
      opacity: 0;
      transform: scale(0.97);
    }
  }
  @keyframes zoom-out {
    to {
      opacity: 0;
      transform: scale(1.03);
    }
  }
`,ol=q`
  .chips {
    position: absolute;
    top: 30px;
    right: 40px;
    display: flex;
    gap: 10px;
    z-index: 20;
  }
  .chip {
    display: flex;
    align-items: center;
    gap: 10px;
    padding: 10px 18px 10px 14px;
    border-radius: 999px;
    background: var(--af-chip);
    border: 1px solid var(--af-line);
    backdrop-filter: blur(14px);
    -webkit-backdrop-filter: blur(14px);
    font-size: calc(17px * var(--af-fs, 1));
    animation: chip-in 0.6s var(--af-ease) backwards;
    cursor: pointer;
  }
  .chip .ic {
    font-size: calc(20px * var(--af-fs, 1));
    color: var(--af-accent);
  }
  /* Stapel wie bei iOS: oberste Erinnerung, darunter angedeutete Karten, Zahl in der Ecke */
  .chips.stack {
    position: absolute;
    cursor: pointer;
  }
  .chips.stack .chip {
    position: relative;
    z-index: 2;
  }
  .chips.stack .layer {
    position: absolute;
    left: 10px;
    right: 10px;
    height: 100%;
    border-radius: 999px;
    background: var(--af-chip);
    border: 1px solid var(--af-line);
    backdrop-filter: blur(14px);
    -webkit-backdrop-filter: blur(14px);
  }
  .chips.stack .l1 {
    top: 9px;
    z-index: 1;
    opacity: 0.85;
    transform: scale(0.95);
  }
  .chips.stack .l2 {
    top: 17px;
    z-index: 0;
    opacity: 0.6;
    transform: scale(0.88);
  }
  .chips.stack .count {
    position: absolute;
    top: -9px;
    right: -9px;
    z-index: 3;
    min-width: 26px;
    height: 26px;
    padding: 0 7px;
    box-sizing: border-box;
    border-radius: 999px;
    display: grid;
    place-items: center;
    font-size: 14px;
    font-weight: 600;
    color: var(--af-bg, #000);
    background: var(--af-accent);
  }
  .chips.open {
    flex-direction: column;
    align-items: flex-end;
  }
  .chip.clear {
    opacity: 0.8;
  }
  @keyframes chip-in {
    from {
      opacity: 0;
      transform: translateY(-8px) scale(0.96);
    }
  }

  .ov {
    position: absolute;
    inset: 0;
    animation: ov-in 0.35s var(--af-ease) backwards;
  }
  @keyframes ov-in {
    from {
      opacity: 0;
    }
  }
  .live {
    position: absolute;
    left: 40px;
    top: 36px;
    display: flex;
    align-items: center;
    gap: 10px;
    padding: 9px 16px;
    border-radius: 999px;
    background: rgba(0, 0, 0, 0.42);
    backdrop-filter: blur(10px);
    -webkit-backdrop-filter: blur(10px);
    /* dunkle Pille über dem Kamerabild: helle Schrift auch im hellen Modus */
    color: #fff;
    font-size: calc(16px * var(--af-fs, 1));
    letter-spacing: var(--af-label-track, 0.14em);
    text-transform: var(--af-label-case, uppercase);
    font-weight: 500;
    z-index: 2;
  }
  .live.small {
    left: 16px;
    top: 16px;
    font-size: calc(14px * var(--af-fs, 1));
    padding: 7px 12px;
  }
  .live i {
    width: 8px;
    height: 8px;
    border-radius: 50%;
    background: var(--af-alert);
    animation: blink 1.6s ease-in-out infinite;
  }
  @keyframes blink {
    50% {
      opacity: 0.25;
    }
  }
  .timer {
    position: absolute;
    left: 0;
    right: 0;
    bottom: 0;
    height: 3px;
    background: rgba(255, 255, 255, 0.08);
    z-index: 2;
  }
  .timer i {
    display: block;
    height: 100%;
    transform-origin: left center;
    animation: shrink linear both;
  }
  @keyframes shrink {
    from {
      transform: scaleX(1);
    }
    to {
      transform: scaleX(0);
    }
  }

  .alarm {
    z-index: 40;
    background: #000;
  }
  .alarm af-camera-view {
    position: absolute;
    inset: 0;
    animation: cam-in 0.6s var(--af-ease) backwards;
  }
  /* Das scharfe Bild erscheint erst, wenn es läuft – bis dahin bleibt das schnelle darunter sichtbar */
  .alarm af-camera-view.hd {
    animation: none;
  }
  .alarm af-camera-view.hd:not([streaming]) {
    opacity: 0;
  }
  @keyframes cam-in {
    from {
      transform: scale(1.05);
    }
  }
  .alarm .plain {
    position: absolute;
    inset: 0;
    background: radial-gradient(ellipse 70% 60% at 30% 70%, var(--af-accent-soft), transparent 70%), var(--af-bg);
  }
  .alarm .shade {
    position: absolute;
    inset: 0;
    background: linear-gradient(to top, color-mix(in srgb, var(--af-bg) 92%, transparent), transparent 52%), linear-gradient(to bottom, color-mix(in srgb, var(--af-bg) 55%, transparent), transparent 22%);
  }
  .msg {
    position: absolute;
    left: 64px;
    right: 64px;
    bottom: 66px;
    display: flex;
    align-items: center;
    gap: 34px;
  }
  .msg > :last-child {
    flex: 1;
    min-width: 0;
  }
  .bell {
    position: relative;
    width: 96px;
    height: 96px;
    border-radius: min(50%, calc(var(--af-card-radius, 30px) * 3));
    background: var(--af-accent);
    color: var(--af-bg);
    display: grid;
    place-items: center;
    font-size: 46px;
    flex: none;
  }
  .bell::before,
  .bell::after {
    content: "";
    position: absolute;
    inset: 0;
    border-radius: inherit;
    border: 2px solid var(--af-accent);
    animation: ring 2.4s var(--af-ease) infinite;
  }
  .bell::after {
    animation-delay: 1.2s;
  }
  @keyframes ring {
    from {
      transform: scale(1);
      opacity: 0.75;
    }
    to {
      transform: scale(1.9);
      opacity: 0;
    }
  }
  /* über dem Kamerabild: helle Schrift auch im hellen Modus (Farbe sonst von der Bühne geerbt) */
  .alarm.onphoto {
    color: var(--af-ink);
  }
  .alarm h1 {
    margin: 0;
    font-size: 84px;
    line-height: 1;
  }
  .alarm p {
    margin: 12px 0 0;
    font-size: calc(24px * var(--af-fs, 1));
    color: var(--af-ink-2);
  }
  .alarm .answers {
    margin-top: 20px;
    display: flex;
    flex-wrap: wrap;
    gap: 12px;
  }
  .alarm .answers button {
    display: inline-flex;
    align-items: center;
    gap: 10px;
    min-height: 56px;
    padding: 0 22px;
    border-radius: min(var(--af-btn-radius), 30px);
    border: 1px solid color-mix(in srgb, var(--af-accent) 55%, transparent);
    background: color-mix(in srgb, var(--af-bg) 55%, transparent);
    backdrop-filter: blur(12px);
    color: var(--af-ink);
    font: inherit;
    font-size: calc(19px * var(--af-fs, 1));
    cursor: pointer;
  }
  .alarm .answers ha-icon,
  .alarm .answers svg {
    width: 1.2em;
    height: 1.2em;
  }
  .alarm .ahd {
    right: 48px;
    top: 116px;
    font-weight: 600;
  }
  .alarm .ahd[aria-pressed="true"] {
    color: var(--af-bg);
  }
  .alarm .aclose {
    right: 48px;
    top: 40px;
  }
  .alarm :is(.aclose, .ahd) {
    position: absolute;
    display: inline-flex;
    align-items: center;
    gap: 10px;
    min-height: 60px;
    padding: 0 26px 0 20px;
    border-radius: min(var(--af-btn-radius), 30px);
    border: 1px solid color-mix(in srgb, var(--af-accent) 55%, transparent);
    background: color-mix(in srgb, var(--af-bg) 60%, transparent);
    backdrop-filter: blur(12px);
    color: var(--af-ink);
    font: inherit;
    font-size: calc(20px * var(--af-fs, 1));
    cursor: pointer;
  }
  .camfull .live,
  .alarm.onphoto :is(.live, .aclose, .ahd, .answers button) {
    background: color-mix(in srgb, var(--af-bg) 72%, transparent);
  }
  .alarm .ahd[aria-pressed="true"],
  .alarm.onphoto .ahd[aria-pressed="true"] {
    background: var(--af-accent);
  }

  /* Waagerechtes Wischen gehört der Einblendung (wegwischen), senkrecht bleibt dem Browser */
  .pip,
  .mcard,
  .chip,
  .ov.notice .box,
  .ov.notice .hl,
  .ov.alarm {
    touch-action: pan-y;
  }
  :is(.pip, .camfull) .snz {
    display: flex;
    gap: 8px;
    margin-top: 8px;
  }
  :is(.pip, .camfull) .snz button {
    font: inherit;
    font-size: calc(17px * var(--af-fs, 1));
    min-height: 48px;
    padding: 0 18px;
    border-radius: min(var(--af-btn-radius), 24px);
    border: 1px solid var(--af-line);
    background: var(--af-chip);
    color: var(--af-ink);
    cursor: pointer;
  }
  .pip {
    position: absolute;
    right: 40px;
    bottom: 40px;
    width: 540px;
    z-index: 27;
    border-radius: var(--af-moment-radius);
    overflow: hidden;
    /* Fläche deckend: sonst scheinen Zahlen der Seite durch den Text */
    background: linear-gradient(var(--af-panel), var(--af-panel)), var(--af-bg);
    border: var(--af-panel-border, 1px solid var(--af-line));
    box-shadow: var(--af-moment-shadow);
    animation: pip-in 0.75s var(--af-ease) backwards;
    cursor: pointer;
  }
  @keyframes pip-in {
    from {
      transform: translateX(calc(100% + 64px));
    }
  }
  .pip .v {
    position: relative;
    height: 304px;
  }
  .pip .m {
    padding: 20px var(--af-moment-pad) var(--af-moment-pad);
  }
  .pip .r {
    display: flex;
    align-items: center;
    gap: 12px;
    font-size: calc(22px * var(--af-fs, 1));
    font-weight: 500;
  }
  .pip .r .ic {
    color: var(--af-accent);
    font-size: calc(24px * var(--af-fs, 1));
  }
  .pip .tm {
    margin-left: auto;
    font-size: var(--af-moment-label);
    color: var(--af-ink-3);
    font-weight: 400;
  }
  .pip .q {
    font-size: calc(18px * var(--af-fs, 1));
    color: var(--af-ink-2);
    margin-top: 8px;
  }

  /* Bild-im-Bild nur als Bild: Titel liegt unten auf dem Video */
  .pip.lay-video .vt {
    position: absolute;
    left: 0;
    right: 0;
    bottom: 0;
    display: flex;
    align-items: center;
    gap: 10px;
    padding: 40px 20px 16px;
    background: linear-gradient(transparent, rgba(0, 0, 0, 0.6));
    color: #fff;
    font-size: calc(20px * var(--af-fs, 1));
    font-weight: 500;
  }
  .pip.lay-video .vt .tm {
    margin-left: auto;
    color: rgba(255, 255, 255, 0.75);
    font-weight: 400;
  }
  .pip.lay-video .m {
    padding: 4px 20px 14px;
  }
  /* Kamera im Vollbild: angetippt oder „gleich im Vollbild“ – bis zur eingestellten Zeit oder bis man schließt */
  .camfull {
    position: absolute;
    inset: 0;
    z-index: 26;
    background-color: var(--af-bg);
    background-image: var(--af-bg-art, none);
    background-size: var(--af-bg-size, auto);
    color: #fff;
    cursor: pointer;
    animation: ov-in 0.5s var(--af-ease) backwards;
  }
  .camfull .v,
  .camfull af-camera-view {
    position: absolute;
    inset: 0;
  }
  /* Zwei Kameras gleichzeitig: Streams nebeneinander */
  .v.two {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 4px;
  }
  .pip.pip.two {
    width: min(1080px, calc(100% - 80px));
  }
  .v.two af-camera-view {
    position: relative;
    inset: auto;
    min-width: 0;
    height: 100%;
  }
  /* Hülle je Kamera – nur im geteilten Vollbild eine eigene Karte, sonst ohne Einfluss auf die Anordnung */
  .cam {
    display: contents;
  }
  /* Zwei Kameras im Vollbild: gleich große Karten auf dem gemeinsamen Hintergrund des Stils. Bildschirmhälften mit je
     eigenem unscharfem Rand wirkten zerrissen, sobald eine Kamera hell und die andere dunkel war */
  .camfull .v.two {
    align-content: center;
    gap: 28px;
    padding: 0 36px;
  }
  :host([orient="portrait"]) .camfull .v.two {
    grid-template-columns: 1fr;
  }
  .camfull .two .cam {
    display: block;
    min-width: 0;
  }
  .camfull .two af-camera-view {
    height: auto;
    aspect-ratio: 16 / 9;
    border-radius: var(--af-moment-radius);
    box-shadow: 0 0 0 1px rgba(255, 255, 255, 0.14);
  }
  .cn {
    margin-top: 16px;
    text-align: center;
    font-size: calc(24px * var(--af-fs, 1));
    font-weight: 500;
  }
  /* Klein in der Ecke: ebenso zwei Karten statt zweier Hälften, die aneinanderstoßen */
  .pip:not(.lay-video) .v.two {
    gap: 16px;
    padding: 16px 16px 0;
    box-sizing: border-box;
  }
  .pip:not(.lay-video) .two .live {
    top: 28px;
    left: 28px;
  }
  .pip:not(.lay-video) .two af-camera-view {
    border-radius: calc(var(--af-moment-radius) * 0.6);
    box-shadow: 0 0 0 1px var(--af-line);
  }
  /* Das Muster heller Stile passt nicht zur dunklen Fassung über Kamerabildern */
  :host([mode="light"]) .camfull.two {
    background-image: none;
  }
  .cf-top,
  .cf-bottom {
    position: absolute;
    left: 0;
    right: 0;
    display: flex;
    align-items: center;
    gap: 18px;
    padding: 28px 36px;
    z-index: 2;
  }
  .cf-top {
    top: 0;
    background: linear-gradient(color-mix(in srgb, var(--af-bg) 70%, transparent), transparent);
  }
  .cf-bottom {
    bottom: 0;
    padding-top: 60px;
    background: linear-gradient(transparent, color-mix(in srgb, var(--af-bg) 85%, transparent));
  }
  .cf-top .live {
    position: static;
  }
  .cf-t {
    display: flex;
    align-items: center;
    gap: 12px;
    flex: 1;
    min-width: 0;
    font-size: calc(26px * var(--af-fs, 1));
    font-weight: 500;
  }
  .cf-t .tm {
    color: rgba(255, 255, 255, 0.75);
    font-size: calc(18px * var(--af-fs, 1));
    font-weight: 400;
  }
  .cf-x {
    width: 56px;
    height: 56px;
    border-radius: min(var(--af-btn-radius), 50%);
    border: 1px solid color-mix(in srgb, var(--af-accent) 55%, transparent);
    display: grid;
    place-items: center;
    font-size: 24px;
    background: color-mix(in srgb, var(--af-bg) 72%, transparent);
    backdrop-filter: blur(10px);
    -webkit-backdrop-filter: blur(10px);
  }
  .cf-bottom .q {
    flex: 1;
    font-size: calc(20px * var(--af-fs, 1));
  }
  .cf-bottom .hint {
    font-size: calc(16px * var(--af-fs, 1));
    color: rgba(255, 255, 255, 0.7);
  }
  .cf-bottom .snz {
    margin: 0;
  }
  /* Vollbild: Knöpfe als dunkles Glas über dem Kamerabild – helle Schrift auch im hellen Modus */
  .camfull .snz button {
    background: color-mix(in srgb, var(--af-bg) 72%, transparent);
    border-color: color-mix(in srgb, var(--af-accent) 55%, transparent);
    color: #fff;
    backdrop-filter: blur(10px);
    -webkit-backdrop-filter: blur(10px);
  }
  .camfull .timer {
    z-index: 3;
  }

  .notice {
    z-index: 30;
    display: grid;
    place-items: center;
    background: var(--af-veil);
    backdrop-filter: blur(22px) saturate(1.1);
    -webkit-backdrop-filter: blur(22px) saturate(1.1);
  }
  .popup {
    z-index: 25;
    display: grid;
    place-items: center;
    background: var(--af-veil);
    backdrop-filter: blur(18px);
    -webkit-backdrop-filter: blur(18px);
  }
  .pbox {
    width: min(760px, 86%);
    max-height: 86%;
    overflow: auto;
    padding: 28px;
    border-radius: 36px;
    background: linear-gradient(var(--af-panel), var(--af-panel)), var(--af-panel-base, transparent);
    border: 1px solid var(--af-line);
    box-shadow: var(--af-shadow);
    animation: box-in 0.5s var(--af-ease) backwards;
  }
`,ll=q`
  .box {
    width: 620px;
    padding: calc(var(--af-moment-pad) * 2) calc(var(--af-moment-pad) * 2) calc(var(--af-moment-pad) * 1.6);
    border-radius: var(--af-moment-radius);
    background: linear-gradient(var(--af-panel), var(--af-panel)), var(--af-panel-base, transparent);
    border: var(--af-panel-border, 1px solid var(--af-line));
    box-shadow: var(--af-moment-shadow);
    text-align: center;
    animation: box-in 0.6s var(--af-ease) backwards;
  }
  @keyframes box-in {
    from {
      transform: translateY(18px) scale(0.98);
    }
  }
  /* Gestapelte Hinweise: Kartenkanten darunter, „+N“ am Symbol, die übrigen als ruhige Zeilen */
  .box.stacked {
    box-shadow:
      0 14px 0 -7px color-mix(in srgb, var(--af-panel-base, var(--af-panel)) 82%, transparent),
      var(--af-moment-shadow);
  }
  .box.stacked.s2 {
    box-shadow:
      0 14px 0 -7px color-mix(in srgb, var(--af-panel-base, var(--af-panel)) 82%, transparent),
      0 28px 0 -14px color-mix(in srgb, var(--af-panel-base, var(--af-panel)) 60%, transparent),
      var(--af-moment-shadow);
  }
  .icw .more {
    position: absolute;
    right: -6px;
    top: -4px;
    min-width: 40px;
    height: 40px;
    padding: 0 8px;
    border-radius: 20px;
    display: grid;
    place-items: center;
    font-size: 19px;
    font-weight: 600;
    color: #fff;
    background: var(--af-accent);
    box-shadow: 0 0 0 4px var(--af-panel-base, var(--af-panel));
  }
  .stack {
    list-style: none;
    margin: 22px 0 0;
    padding: 14px 0 0;
    border-top: 1px solid var(--af-line);
    display: grid;
    gap: 10px;
    text-align: left;
  }
  .stack li {
    display: grid;
    grid-template-columns: 28px 1fr auto;
    align-items: center;
    gap: 12px;
    font-size: 21px;
    color: var(--af-ink-2);
    animation: box-in 0.5s var(--af-ease) backwards;
  }
  .stack li svg {
    width: 26px;
    height: 26px;
    color: var(--af-accent);
  }
  .stack li span {
    overflow: hidden;
    white-space: nowrap;
    text-overflow: ellipsis;
    color: var(--af-ink);
  }
  .stack time {
    color: var(--af-ink-3, var(--af-ink-2));
  }
  .icw {
    position: relative;
    width: 112px;
    height: 112px;
    margin: 0 auto;
    border-radius: min(50%, calc(var(--af-card-radius, 30px) * 3));
    display: grid;
    place-items: center;
    background: var(--af-accent-soft);
    color: var(--af-accent);
    font-size: 56px;
  }
  /* Das Zeichen trägt das Motiv der Fernansicht (COMPOSITION), damit auch der Hinweis nach dem Stil aussieht */
  :host(:is([theme="bauhaus"], [theme="wohnapp"], [theme="swiss"], [theme="analog"], [theme="verspielt"], [theme="boho"], [theme="bilderbuch"])) .icw {
    background: var(--af-accent);
    color: var(--af-on-accent, #fff);
  }
  :host([theme="bauhaus"]) .icw {
    border-radius: 50%;
  }
  :host([theme="verspielt"]) .icw {
    width: 150px;
    border-radius: 999px;
    color: var(--af-pill-ink, #2a1b3d);
  }
  :host([theme="boho"]) .icw {
    height: 130px;
    border-radius: 999px 999px 10px 10px;
    color: var(--af-bg);
    box-shadow: inset 0 0 0 6px var(--af-accent), inset 0 0 0 7px color-mix(in srgb, var(--af-bg) 55%, transparent);
  }
  :host([theme="bilderbuch"]) .icw {
    border-radius: 56% 44% 48% 52% / 50% 56% 44% 50%;
    border: var(--af-card-border, 0);
    color: var(--af-card);
  }
  :host([theme="leitsystem"]) .icw {
    background: var(--af-f-sign, #ffc400);
    color: #141414;
  }
  :host(:is([theme="klartext"], [theme="eink"])) .icw {
    background: var(--af-ink);
    color: var(--af-bg);
  }
  :host([theme="softui"]) .icw {
    border-radius: 28%;
    background: var(--af-bg);
    box-shadow: inset 6px 6px 14px var(--af-well-dark, rgba(0, 0, 0, 0.4)), inset -6px -6px 14px var(--af-well-light, rgba(255, 255, 255, 0.07));
  }
  :host([theme="galerie"]) .icw {
    border-radius: 0;
    border: 6px solid color-mix(in srgb, var(--af-ink) 82%, var(--af-bg));
    background: var(--af-bg);
    font-size: 48px;
  }
  :host(:is([theme="artdeco"], [theme="lobby"], [theme="landhaus"], [theme="aurora"], [theme="papier"])) .icw {
    border-radius: 50%;
    background: none;
    border: 1px solid var(--af-accent);
  }
  :host([theme="fallblatt"]) .icw {
    border-radius: 10px;
    color: var(--af-flap-ink);
    background: linear-gradient(transparent calc(50% - 1px), rgba(0, 0, 0, 0.72) 0 calc(50% + 2px), transparent 0), var(--af-flap-bg);
  }
  :host([theme="roehre"]) .icw {
    width: 96px;
    height: 130px;
    border-radius: 34px 34px 8px 8px;
    border: 1px solid color-mix(in srgb, var(--af-accent) 34%, transparent);
    background: radial-gradient(75% 55% at 50% 52%, color-mix(in srgb, var(--af-accent) 26%, transparent), transparent);
  }
  :host(:is([theme="terminal"], [theme="arcade"])) .icw {
    background: none;
    border: 3px solid var(--af-accent);
  }
  :host([theme="japandi"]) .icw {
    width: 132px;
    height: 132px;
    background: none;
    color: var(--af-ink);
  }
  :host([theme="japandi"]) .icw::before {
    content: "";
    position: absolute;
    inset: 0;
    background: var(--af-ink);
    opacity: 0.82;
    -webkit-mask: ${Bt(me)} center / contain no-repeat;
    mask: ${Bt(me)} center / contain no-repeat;
  }
  :host([theme="cockpit"]) .icw {
    width: 132px;
    height: 132px;
    border-radius: 50%;
    background: none;
  }
  :host([theme="cockpit"]) .icw::before {
    content: "";
    position: absolute;
    inset: 0;
    background: repeating-conic-gradient(from 239deg, var(--af-ink) 0 2deg, transparent 2deg 24deg);
    -webkit-mask: radial-gradient(closest-side, transparent 88%, #000 89%);
    mask: radial-gradient(closest-side, transparent 88%, #000 89%);
    clip-path: inset(0 0 24% 0);
  }
  :host([theme="farbfeld"]) .icw {
    border-radius: 0;
    background: var(--af-field-2);
    color: var(--af-heat-ink);
  }
  :host([theme="papierschnitt"]) .icw {
    width: 132px;
    height: 132px;
    border-radius: 50%;
    color: var(--af-ink);
    background: var(--af-paper-3);
    box-shadow: inset 0 9px 14px rgba(0, 0, 0, calc(var(--af-paper-depth, 0.3) * 1.3)), inset 0 0 0 9px var(--af-paper-2), inset 0 10px 16px 8px rgba(0, 0, 0, var(--af-paper-depth, 0.3));
  }
  :host([theme="sternkarte"]) .icw {
    width: 140px;
    height: 140px;
    border-radius: 50%;
    background: none;
  }
  :host([theme="sternkarte"]) .icw::before {
    content: "";
    position: absolute;
    inset: 0;
    background: repeating-conic-gradient(from -0.5deg, var(--af-accent) 0 1.4deg, transparent 1.4deg 45deg), repeating-conic-gradient(from -0.4deg, var(--af-ink-3) 0 1deg, transparent 1deg 5deg);
    -webkit-mask: radial-gradient(closest-side, transparent 89%, #000 90% 99%, transparent);
    mask: radial-gradient(closest-side, transparent 89%, #000 90% 99%, transparent);
  }
  .box h2 {
    margin: 28px 0 0;
    font-size: 56px;
    line-height: 1.05;
  }
  .box .sub {
    font-size: calc(21px * var(--af-fs, 1));
    color: var(--af-ink-2);
    margin-top: 12px;
  }
  .stats {
    display: flex;
    justify-content: center;
    gap: 64px;
    margin-top: 34px;
  }
  .stats .k {
    font-size: var(--af-moment-label);
    letter-spacing: var(--af-label-track, 0.14em);
    text-transform: var(--af-label-case, uppercase);
    color: var(--af-ink-3);
  }
  .stats .val {
    font-size: 34px;
    margin-top: 6px;
  }
  .pill {
    display: inline-block;
    margin-top: 38px;
    padding: 17px 44px;
    border: 0;
    border-radius: var(--af-btn-radius);
    font-family: inherit;
    background: var(--af-ink);
    color: var(--af-bg);
    font-size: calc(19px * var(--af-fs, 1));
    font-weight: 500;
    cursor: pointer;
  }
  /* Knöpfe am Hinweis: die Aktion voll, „Erledigt“ daneben zurückhaltend */
  .do {
    display: flex;
    flex-wrap: wrap;
    justify-content: center;
    gap: 14px;
    margin-top: 38px;
  }
  .headline .do {
    justify-content: flex-start;
  }
  .do .pill {
    display: inline-flex;
    align-items: center;
    gap: 12px;
    min-height: 60px;
    margin: 0;
    padding: 0 34px;
  }
  .do .pill.plain {
    border: 1px solid var(--af-line);
    background: none;
    color: var(--af-ink);
  }
  .do :is(ha-icon, svg) {
    width: 1.3em;
    height: 1.3em;
    --mdc-icon-size: 1.3em;
  }
  .fine {
    font-size: calc(16px * var(--af-fs, 1));
    color: var(--af-ink-3);
    margin-top: 18px;
  }
  /* „Später erinnern“: leiser als „Erledigt“ – Umriss statt Fläche */
  .later {
    display: flex;
    flex-wrap: wrap;
    justify-content: center;
    gap: 10px;
    margin-top: 16px;
  }
  .notice.headline .later {
    justify-content: flex-start;
  }
  .lbtn {
    padding: 12px 22px;
    border-radius: var(--af-btn-radius);
    border: 1px solid var(--af-line);
    background: none;
    color: var(--af-ink-2);
    font: inherit;
    font-size: calc(16px * var(--af-fs, 1));
    cursor: pointer;
  }
  /* Hinweis als Schlagzeile: keine Karte, Titel riesig über die Seite, Seite dahinter dunkel und unscharf */
  .notice.headline {
    container-type: size;
    place-items: center start;
    background: color-mix(in srgb, var(--af-bg) 82%, transparent);
    backdrop-filter: blur(44px) saturate(0.9);
    -webkit-backdrop-filter: blur(44px) saturate(0.9);
  }
  .notice.headline .hl {
    box-sizing: border-box;
    width: 100%;
    padding: 0 7cqw;
    animation: box-in 0.8s var(--af-ease) backwards;
  }
  .notice.headline h2 {
    /* Unterlängen („g“) ragen aus der engen Zeile – ohne Polster schneidet die Begrenzung sie ab */
    margin: 0 0 -0.2em;
    padding-bottom: 0.2em;
    font-size: min(24cqh, var(--hl-fs, 10cqw));
    line-height: 0.98;
    hyphens: auto;
    -webkit-hyphens: auto;
    overflow-wrap: break-word;
    display: -webkit-box;
    -webkit-line-clamp: 3;
    -webkit-box-orient: vertical;
    overflow: hidden;
  }
  /* Mit Zeichnung: Titel etwas kleiner, das längste Wort passt in die Zeile; das Bild steht rechts, hochkant darüber */
  .hart {
    position: absolute;
    right: 7cqw;
    top: 50%;
    width: min(30cqw, 66cqh);
    transform: translateY(-50%);
  }
  .hart .dpic {
    width: 100%;
    aspect-ratio: 1;
    object-fit: cover;
    border-radius: var(--af-moment-radius);
  }
  .notice.headline.pic .hl {
    padding-right: 40cqw;
  }
  .notice.headline.pic h2 {
    font-size: min(22cqh, var(--hl-fs, 10cqw) * 0.7, max(6cqw, 82cqw / var(--hl-word, 10)));
  }
  @container (aspect-ratio < 1) {
    .hart {
      left: 7cqw;
      right: auto;
      top: 7cqh;
      width: min(56cqw, 32cqh);
      transform: none;
    }
    .notice.headline.pic .hl {
      padding: 34cqh 7cqw 0;
    }
    .notice.headline.pic h2 {
      font-size: min(14cqh, var(--hl-fs, 10cqw), max(8cqw, 138cqw / var(--hl-word, 10)));
    }
  }
  .notice.headline .sub {
    font-size: calc(26px * var(--af-fs, 1));
    color: var(--af-ink-2);
    margin-top: 0.9em;
  }
  .notice.headline .stats {
    justify-content: flex-start;
  }
`;var jt=(s,i,t,e)=>Array.from({length:s},(a,n)=>f`<path class="ln cold wet dr" style="--i:${n*5%s}" d="M${i+n*t} ${e+n*37%50}l-7 24"/>`),mt=(s,i)=>[-34,0,34].map((t,e)=>f`<path class="ln thin st" style="--i:${e}" d="M${s+t} ${i}q-16-20 0-40t0-40"/>`),xt="M112 218q-50 0-50-44t46-46q12-56 74-56 54 0 70 50 66-6 70 48 0 48-52 48z",Ct=(s,i,t=0,e=1)=>f`<g transform="translate(${s} ${i}) scale(${e})"><path class="a1 fl" style="--i:${t}" d="M0 0q-15-18 0-42 15 24 0 42z"/></g>`,ji=(s,i,t)=>f`<path class="ln" d="M${s} 242V${i+12}"/>${Ct(s,i,t)}`,rs=(s,i,t=366)=>{let e=o=>+(s+o*i).toFixed(1),a=o=>+(t-o*i).toFixed(1),n=`M${e(-92)} ${a(240)}H${e(92)}L${e(72)} ${a(18)}H${e(-72)}z`,r=`M${e(-108)} ${a(268)}H${e(92)}Q${e(110)} ${a(268)} ${e(110)} ${a(240)}H${e(-108)}z`;return f`<path class="tone" d=${n}/><path class="ln" d="${n}M${e(-36)} ${a(206)}L${e(-30)} ${a(50)}M${s} ${a(206)}V${a(50)}M${e(36)} ${a(206)}L${e(30)} ${a(50)}"/>
    <g class="lidup"><path class="tone" d=${r}/><path class="ln" d="${r}M${e(-28)} ${a(268)}V${a(284)}H${e(28)}V${a(268)}"/></g><circle class="solid" cx=${e(-58)} cy=${a(18)} r=${18*i}/><circle class="solid" cx=${e(58)} cy=${a(18)} r=${18*i}/>`},Ui=(s,i,t=366)=>{let e=r=>+(s+r*i).toFixed(1),a=r=>+(t-r*i).toFixed(1),n=`M${e(-26)} ${a(222)}C${e(-92)} ${a(186)} ${e(-124)} ${a(96)} ${e(-108)} ${a(38)}Q${e(-98)} ${a(2)} ${s} ${a(2)}T${e(108)} ${a(38)}C${e(124)} ${a(96)} ${e(92)} ${a(186)} ${e(26)} ${a(222)}z`;return f`<path class="tone" d=${n}/><path class="ln" d=${n}/><path class="tone" d="M${e(-26)} ${a(222)}L${e(-50)} ${a(276)}Q${e(-24)} ${a(262)} ${s} ${a(276)}T${e(50)} ${a(276)}L${e(26)} ${a(222)}z"/>
    <path class="ln" d="M${e(-26)} ${a(222)}L${e(-50)} ${a(276)}Q${e(-24)} ${a(262)} ${s} ${a(276)}T${e(50)} ${a(276)}L${e(26)} ${a(222)}"/><path class="ln wide" d="M${e(-28)} ${a(222)}H${e(28)}"/>
    <path class="ln thin" d="M${e(-58)} ${a(158)}Q${e(-40)} ${a(110)} ${e(-60)} ${a(52)}M${e(-6)} ${a(190)}Q${e(10)} ${a(140)} ${e(-4)} ${a(84)}M${e(52)} ${a(168)}Q${e(40)} ${a(116)} ${e(62)} ${a(60)}"/>`},os=(s,i=[])=>{let[t,e,a]=s===2?[[108,292],.8,348]:[[70,200,330],.56,310];return f`<path class="ln thin" d="M0 ${a}h400"/><g class="row">${t.map((n,r)=>f`<g class="roll" style="--i:${r};--tone:var(--t${r+1})">${i[r]?Ui(n,e,a):rs(n,e,a)}</g>`)}</g>`},D=f`<path class="ln thin" d="M20 366h360"/>`,ls=f`<path class="good" d="M16 372q6-30 14-34 2 18 8 26 6-32 18-40 0 24 8 40 8-26 20-34 0 20 6 34 10-34 22-42-2 24 6 42 10-24 20-30-2 18 4 30 12-34 24-40-4 22 4 40 10-24 22-30-4 18 2 30 14-32 26-38-4 22 2 38 12-26 22-32-2 18 4 32 12-32 24-38-4 22 4 38 10-24 22-30-2 18 4 30 10-20 20-24 0 14 4 32z"/>`,$=(s,i,t,e,a=1)=>f`<g transform="translate(${s} ${i}) rotate(${t}) scale(${a})">${e}</g>`,L=(s,i,t="up")=>f`<g class=${t} style="--i:${s}">${i}</g>`,pt=(s,i="a1 star",t=0)=>s.map(([e,a,n],r)=>f`<circle class=${i} style="--i:${t+r}" cx=${e} cy=${a} r=${n}/>`),V=(s,i,t,e)=>$(s,i,0,f`<path class="a1 star" style="--i:${e}" d="M0-22q3 19 22 22-19 3-22 22-3-19-22-22 19-3 22-22z"/>`,t),oe="M0-30l9 19 21 3-15 15 4 21-19-10-19 10 4-21-15-15 21-3z",wt=(s,i,t,e=6)=>$(s,i,0,f`<g class="wheel"><circle class="body" r=${t}/>${Array.from({length:e/2},(a,n)=>f`<path class="ln thin" transform="rotate(${n*360/e})" d="M${-t} 0H${t}"/>`)}<circle class="solid" r=${t*.2}/></g>`),re=(s,i,t,e,a)=>$(s,i,0,f`<g class="pop" style="--i:${a}">${[0,72,144,216,288].map(n=>f`<ellipse class="${e} o" transform="rotate(${n})" cx="0" cy="-22" rx="15" ry="20"/>`)}<circle class="plate" r="11"/></g>`,t),Re=f`<path class="a1 o" d="M0 40c-32 0-48-24-44-50 4-22 28-26 44-15 16-11 40-7 44 15 4 26-12 50-44 50z"/><path class="ln" d="M0-24q1-16 12-24"/><path class="good" d="M4-34q18-20 34-6-14 18-34 6z"/>`,Vi=(s,i)=>f`${D}<g transform="translate(20 62) scale(.83)"><g class="flap"><path class="tone o" d="M92 98h200q18 0 18 28H92z"/></g><clipPath id="mc-${s}"><path d="M60-80h280v200H60z"/></clipPath><g clip-path="url(#mc-${s})">${i}</g>
  <path class="tone o" d="M108 130h184l-20 218H128z"/><path class="ln" d="M164 166l6 150M200 166v150M236 166l-6 150"/><path class="tone o" d="M96 118h208v18H96z"/><circle class="solid" cx="142" cy="348" r="18"/><circle class="solid" cx="258" cy="348" r="18"/></g>`,ss=(s,i,t,e,a)=>$(s,i,0,f`<g class="pop" style="--i:${a}">${Array.from({length:e},(n,r)=>f`<g transform="rotate(${r*360/e})"><path class="ln ${r%2?"ac":""}" d="M0 ${-t*.34}V${-t*(r%2?.78:.92)}"/><circle class=${r%2?"a1":"a2"} cy=${-t*(r%2?.94:1.1)} r=${r%2?6:5}/></g>`)}</g>`),ns=(s,i,t,e,a)=>$(s,i,0,f`<g class="up" style="--i:${a}"><path class="${e} o" d="M-58 0l-14-78 36 30 36-54 36 54 36-30-14 78z"/><path class="plate" d="M-62-4H62v22H-62z"/>${[[-72,-84],[0,-110],[72,-84]].map(([n,r])=>f`<circle class="a1 o" cx=${n} cy=${r} r="9"/>`)}<circle class="a1" cx="-30" cy="7" r="5"/><circle class="a1" cx="0" cy="7" r="5"/><circle class="a1" cx="30" cy="7" r="5"/></g>`,t),cl=(s,i,t,e,a,n,r)=>$(s,i,e,f`<g class="up" style="--i:${r}"><path class="${a} o" d="M0-72c34 0 56 48 56 82a56 56 0 0 1-112 0c0-34 22-82 56-82z"/><path class="ln" d=${n}/></g>`,t),dl="M-30 40C-16 8 16 0 28-22 42-54 76-34 66 4 58 36 30 46 0 46-30 46-58 36-66 4-76-34-42-54-28-22-16 0 16 8 30 40",hl=f`<path class="body" d="M-34-120h68l-9 104q-5 40-25 40t-25-40z"/><path class="a1" d="M-29-82h58l-6 64q-5 36-23 36t-23-36z"/><path class="ln" d="M0 24v98M-38 122h76"/>`,Ki=s=>f`${s?f`<ellipse class="a2 gl" cx="200" cy="150" rx="170" ry="110" opacity=".5"/>`:""}
  ${[[134,262],[266,262],[84,288],[316,288]].map(([i,t])=>[i,t]).map(([i,t],e)=>{let a=[2,0,1,3].indexOf(e)<s;return f`<path class="a1 o" d="M${i-17} ${t}v-112q17 12 34 0v112z"/><path class="ln" d="M${i} ${t-107}v-12"/>${a?Ct(i,t-117,[2,0,1,3].indexOf(e)*2,1.15):""}`})}
  <path class="good" fill-rule="evenodd" d="M30 296q0-52 170-52t170 52q0 66-170 66T30 296zm76-4q0 24 94 24t94-24q0-18-94-18t-94 18z"/>
  <path class="ln thin" d="M52 288l22 18M48 312l28 6M86 334l16-20M126 348l6-24M168 354l-2-24M232 354l2-24M274 348l-6-24M314 334l-16-20M352 312l-28 6M348 288l-22 18"/>${pt([[70,324,8],[330,324,8],[146,340,8],[254,340,8]],"a1 o",2)}
  <path class="a1 o" d="M200 334l-42-20q-10 24 0 42zM200 334l42-20q10 24 0 42z"/><circle class="a1 o" cx="200" cy="335" r="11"/>`,pl={binbio:{name:"Biotonne",draw:Vi("binbio",f`${$(146,148,-20,L(6,f`<path class="good" d="M0 0q-38-44 0-104 38 60 0 104zM0 0v-74"/>`))}${$(254,152,20,L(9,f`<path class="a2 o" d="M-20-66q20-12 40 0L4 30h-8z"/><path class="ln" d="M-12-40h14M-4-16h12"/><path class="ln wet" d="M0-70v-34M-4-70l-16-26M4-70l16-26"/>`))}${$(200,106,6,L(7,Re))}`)},binpaper:{name:"Papiertonne",draw:Vi("binpaper",f`${$(146,160,-13,L(6,f`<path class="plate" d="M-34-116h68v130h-68z"/><path class="ln thin" d="M-20-94h40M-20-76h40M-20-58h26"/>`))}${$(258,160,14,L(8,f`<path class="a2 o" d="M-36-90h72V20h-72z"/><path class="ln" d="M-36-90l14-24h72l-14 24M0-90v34"/>`))}${$(202,160,2,L(7,f`<path class="body" d="M-36-134h72V10h-72z"/><path class="a1" d="M-24-120h48v28h-48z"/><path class="ln thin" d="M-24-78h20M-24-64h20M4-78h20M4-64h20"/>`))}`)},binpack:{name:"Gelbe Tonne",draw:Vi("binpack",f`${$(146,156,-12,L(6,f`<path class="body" d="M-30-84l12-28h36l12 28V20h-60z"/><path class="ln" d="M-30-84h60M-18-112v-10h36v10"/><path class="a1" d="M-28-62h56v26h-56z"/>`))}${$(258,156,12,L(8,f`<path class="plate" d="M-28-84h56V20h-56z"/><ellipse class="body" cy="-84" rx="28" ry="9"/><path class="ln" d="M-28-56h56M-6-86q10-8 14 2"/>`))}${$(202,152,3,L(7,f`<path class="cool o" d="M-11-140h22v20q0 12 11 22 8 9 8 24V20h-60v-94q0-15 8-24 11-10 11-22z"/><path class="a1 o" d="M-13-154h26v16h-26z"/><path class="ln thin" d="M-30-50h60M-30-20h60"/>`))}`)},binrest:{name:"Restm\xFClltonne",draw:Vi("binrest",f`${$(232,160,8,L(8,f`<path class="mu o" d="M-14-66C-52-50-66-16-60 20H60C66-16 52-50 14-66z"/><path class="mu o" d="M-14-66l-14-30q14 8 28 0 14 8 28 0L14-66z"/><path class="ln" d="M-16-66h32M-26-40q8 20-2 44M18-44q-4 22 8 46"/>`))}${$(152,160,-10,L(6,f`<path class="solid o" d="M-14-70C-48-54-58-16-54 20H50C54-16 44-54 12-70z"/><path class="solid o" d="M-14-70l-12-28q12 8 24 0 12 8 24 0L12-70z"/>`))}`)},wastetree:{name:"Weihnachtsbaum-Abholung",draw:f`${D}${[[60,96],[128,60],[214,104],[292,62],[346,118],[40,170],[330,186]].map(([s,i],t)=>f`<path class="ln thin st" style="--i:${t%3}" d="M${s-8} ${i}h16M${s} ${i-8}v16"/>`)}
      <g class="drop">${$(322,274,-90,f`<path class="body" d="M-12-30h24v52h-24z"/><path class="good" d="M0-262l52 78h-26l46 64h-28l48 92H-92l48-92h-28l46-64h-26z"/><path class="ln thin" d="M-40-52l18-20M30-54l-14-22M-22-140l14-18M24-138l-12-20M2-206l-8-18M-4-88l8-18"/>`)}</g>
      ${[[92,356,30],[142,360,-20],[206,357,12],[262,361,-34],[312,358,24],[352,361,-8]].map(([s,i,t],e)=>$(s,i,t,f`<path class="ln thin dripin" style="--i:${4+e}" d="M-7 0h14"/>`))}${$(66,330,18,f`<path class="a1 star" style="--i:10" d=${oe}/>`,.8)}`},hazard:{name:"Schadstoffe",draw:f`${D}<g class="drop"><path class="body" d="M56 366V168l44-46h112q14 0 14 14v230z"/><path class="ln" d="M150 122V94h48v28M100 122v34q0 12-12 12H56"/>${$(141,262,45,f`<path class="plate" d="M-46-46h92v92h-92z"/><path class="ln wide" style="stroke:var(--af-alert)" d="M-46-46h92v92h-92z"/>`)}<path class="ln wide" d="M141 232v34"/><circle class="solid low" cx="141" cy="288" r="6"/></g>
      <g class="drop" style="animation-delay:.6s"><path class="body" d="M252 262h104v104H252z"/><ellipse class="a1 o" cx="304" cy="262" rx="52" ry="15"/><path class="a1" d="M268 268h20v44q-10 12-20 0zM296 274h14v24q-7 8-14 0z"/><path class="ln" d="M252 262q52-96 104 0"/></g>`},ewaste:{name:"Elektroschrott",draw:f`${D}<g class="drop"><path class="ln" d="M168 146L108 72M168 146l56-84"/><circle class="a1" cx="108" cy="72" r="8"/><circle class="a1" cx="224" cy="62" r="8"/><rect class="body" x="44" y="146" width="250" height="196" rx="24"/><path class="ln wide" d="M88 342v20M250 342v20"/><rect class="a2 o" x="66" y="170" width="158" height="148" rx="22"/><circle class="ln" cx="258" cy="200" r="15"/><circle class="ln" cx="258" cy="244" r="15"/><path class="ln thin" d="M246 280h24M246 294h24M246 308h24"/></g>
      <path class="ln run" style="--i:7" pathLength="1" d="M92 184l36 40-14 18 46 24-10 36"/><path class="ln wet run slow" style="--i:3" pathLength="1" d="M294 316q50 0 46-52t-6-74"/><path class="body" d="M314 190v-34h40v34q0 16-20 16t-20-16z"/><path class="ln wide" d="M324 156v-24M344 156v-24"/>`},clothes:{name:"Altkleider",draw:f`${D}<clipPath id="mc-cloth"><path d="M0 0h400v214H0z"/></clipPath><g clip-path="url(#mc-cloth)"><g class="post"><path class="a1 o" d="M150 34q50 34 100 0l58 30 26 60-46 22-20-26v120H132V120l-20 26-46-22 26-60z"/><path class="ln" d="M150 34q50 56 100 0M172 134h28v30h-28z"/></g></g>
      <path class="body" d="M54 208h292l-14 158H68z"/><path class="ln" d="M54 208h292v24H54z"/><path class="a2 o" d="M120 262h160v56H120z"/><path class="ln wide" d="M176 290h48"/>`},recycle:{name:"Wertstoffe",draw:f`${[0,120,240].map((s,i)=>f`<g transform="rotate(${s} 200 222)"><path class="ln ac fat run" style="--i:${i*3}" pathLength="1" d="M178 86q22-38 44 0l56 97"/><path class="a1 star" style="--i:${i*3+4}" d="M300 222l-54-22 58-34z"/></g>`)}`},fireworks:{name:"Feuerwerk",draw:f`<path class="ln thin run" pathLength="1" d="M200 372Q206 300 200 236"/><path class="ln thin run" style="--i:3" pathLength="1" d="M132 372Q118 320 98 280"/><path class="ln thin run" style="--i:5" pathLength="1" d="M268 372Q286 330 306 296"/>
      ${ss(200,122,96,16,5)}${ss(92,226,56,12,8)}${ss(312,238,60,12,10)}${V(58,92,.7,12)}${V(344,100,.9,13)}${V(202,300,.6,14)}`},cheers:{name:"Ansto\xDFen",draw:f`<g class="inl">${$(122,232,17,hl,1.12)}</g><g class="inr">${$(278,232,-17,hl,1.12)}</g>${[-40,-14,14,40].map((s,i)=>f`<path class="ln ac wide run" style="--i:${8+i}" pathLength="1" transform="rotate(${s} 200 110)" d="M200 66V34"/>`)}${pt([[126,236,5],[138,200,4],[274,220,5],[262,188,4],[280,254,4]],"plate star",8)}`},kings:{name:"Drei K\xF6nige",draw:f`${$(200,92,0,f`<path class="a1 rise" d=${oe}/>`,1.9)}${[30,62,118,150,210,242,298,330].map((s,i)=>f`<path class="ln thin run" style="--i:${i%4}" pathLength="1" transform="rotate(${s} 200 92)" d="M200 20V0"/>`)}
      ${ns(86,326,.86,"a2",3)}${ns(314,326,.86,"a2",5)}${ns(200,344,1.14,"body",7)}<path class="ln thin" d="M20 366h360"/>`},mask:{name:"Karneval",draw:f`${[[-34,"a2"],[-12,"body"],[12,"a1"],[34,"a2"]].map(([s,i],t)=>f`<g transform="translate(200 176) rotate(${s})"><g class="up" style="--i:${t+2}"><path class="${i} o" d="M0 0q-40-66 0-150 40 84 0 150z"/><path class="ln thin" d="M0-8v-106"/></g></g>`)}
      <g class="drop"><path class="a1 o" d="M44 162q80 38 156 14 76 24 156-14 14 138-80 150-52 4-76-46-24 50-76 46-94-12-80-150z"/><path class="night o" d="M92 218q40-32 82 10-46 28-82-10zM308 218q-40-32-82 10 46 28 82-10z"/></g>
      <path class="ln ac run slow" pathLength="1" d="M40 340q18-34 36 0t36 0 36 0 36 0"/>${pt([[56,96,8],[96,50,6],[330,74,8],[352,132,6],[248,350,7],[300,334,9],[346,356,6]],"a1 star",5)}${[[36,134,30],[300,36,-24],[272,372,14]].map(([s,i,t],e)=>$(s,i,t,f`<path class="mu star" style="--i:${6+e}" d="M-8-5h16V5H-8z"/>`))}`},easter:{name:"Ostern",draw:f`<g class="rise">${$(164,128,-9,f`<ellipse class="body" rx="25" ry="78"/><ellipse class="a2" cy="8" rx="11" ry="54"/>`)}${$(236,128,9,f`<ellipse class="body" rx="25" ry="78"/><ellipse class="a2" cy="8" rx="11" ry="54"/>`)}<path class="body" d="M124 262q0-76 76-76t76 76q0 70-76 70t-76-70z"/><circle class="solid" cx="174" cy="244" r="7"/><circle class="solid" cx="226" cy="244" r="7"/><path class="plate" d="M188 288h24v22q0 6-6 6h-12q-6 0-6-6z"/><path class="ln" d="M200 276v12M200 288v26M172 284q14 12 28-2 14 14 28 2"/><path class="a1 o" d="M186 262h28l-14 15z"/><path class="ln thin" d="M158 268l-46-8M158 278l-44 6M242 268l46-8M242 278l44 6"/></g>
      ${cl(82,306,.78,-10,"a1","M-50-6l17 16 17-16 16 16 16-16 17 16 17-16M-54 28H54",5)}${cl(318,306,.78,10,"a2","M-48-16q24 18 48 0t48 0M-56 14q28 18 56 0t56 0",7)}
      ${ls}`},candle:{name:"Kerze",draw:f`<circle class="a2 gl" cx="200" cy="106" r="102" opacity=".55"/><path class="body" d="M148 182q0-14 14-14h76q14 0 14 14v162H148z"/><path class="plate" d="M148 182q0-14 14-14h76q14 0 14 14v44q-9 16-18 0v-14q-10-14-20 0v40q-9 14-18 0v-44q-10-12-20 0v18q-14 18-28-4z"/><path class="ln" d="M200 168v-24"/>${Ct(200,146,0,2.1)}<path class="a1 o" d="M96 344h208q-6 26-44 26H140q-38 0-44-26z"/><path class="ln wide" d="M304 344q44 0 30-26-14-14-26 0"/>`},maypole:{name:"Maibaum",draw:f`${D}<path class="body" d="M193 60h14v306h-14z"/><path class="ln ac" d="M193 340l14-16M193 300l14-16M193 260l14-16M193 220l14-16M193 180l14-16"/><path class="good" d="M200 6l26 40h-12l20 30h-68l20-30h-12z"/>
      <g class="swing" style="transform-origin:200px 96px"><path class="ln" d="M200 92l-88 40M200 92l88 40M200 92v36"/><path class="good" fill-rule="evenodd" d="M100 136q0-24 100-24t100 24-100 24-100-24zm26 0q0 10 74 10t74-10-74-10-74 10z"/>${[110,146,200,254,290].map((s,i)=>f`<path class="ln ${i%2?"":"ac"} wide run" style="--i:${i*2}" pathLength="1" d="M${s} ${i%4?158:146}q${i<2?-26:i>2?26:12} 50 ${i<2?-8:i>2?8:0} ${i===2?70:104}"/>`)}</g>
      ${[[56,366],[340,366],[108,366]].map(([s,i],t)=>f`<path class="ln" d="M${s} ${i}v-28"/>${re(s,i-40,.55,t%2?"a2":"a1",7+t)}`)}`},bouquet:{name:"Blumenstrau\xDF",draw:f`${[[-46,108],[-24,74],[0,60],[24,74],[46,108]].map(([s])=>f`<path class="ln" transform="rotate(${s} 200 300)" d="M200 270V150"/>`)}${$(96,196,-58,L(1,f`<path class="good" d="M0 0q-30-34 0-84 30 50 0 84zM0 0v-58"/>`))}${$(304,196,58,L(2,f`<path class="good" d="M0 0q-30-34 0-84 30 50 0 84zM0 0v-58"/>`))}
      ${re(110,156,1.05,"a2",3)}${re(290,156,1.05,"a2",5)}${re(154,92,1.1,"a1",4)}${re(246,92,1.1,"a1",6)}${re(200,160,1.3,"body",8)}
      <path class="body" d="M104 212q96 44 192 0l-64 154h-64z"/><path class="ln thin" d="M150 232l32 120M250 232l-32 120M200 236v116"/><path class="a1 o" d="M200 300l-46-20q-10 26 0 46zM200 300l46-20q10 26 0 46z"/><circle class="a1 o" cx="200" cy="302" r="12"/>`},dove:{name:"Friedenstaube",draw:f`<g class="float"><path class="body" d="M36 236q72 8 104-40-40-56-32-120 96 24 128 104 16-48 64-40l32 24-32 8q8 104-88 136-56 16-96 0l-48 40q0-56 24-80-40 0-56-32z"/><path class="ln thin" d="M124 100q60 30 82 84M126 134q44 22 62 58"/><circle class="solid" cx="296" cy="164" r="6"/></g>
      <path class="ln run" style="--i:4" pathLength="1" d="M330 166q36 10 52 54"/>${[[346,172,60],[360,186,-10],[370,204,80],[380,220,12]].map(([s,i,t],e)=>$(s,i,t,L(7+e,f`<path class="good" d="M0 0q-12-14 0-34 12 20 0 34z"/>`)))}`},wagon:{name:"Bollerwagen",draw:f`${D}<g class="roll"><path class="ln wide" d="M84 262L30 150M14 160l34-18"/>${[[132,0],[176,1],[220,0]].map(([s,i])=>f`<path class="${i?"good":"a1 o"}" d="M${s-9} 118h18v22q0 10 8 18 5 7 5 16v44h-44v-44q0-9 5-16 8-8 8-18z"/><path class="plate" d="M${s-11} 106h22v14h-22z"/>`)}<path class="a2 o" d="M258 160q38-18 60 14l-8 44h-52z"/><path class="ln" d="M270 186h40"/>
      <path class="body" d="M72 212h272l-20 86H92z"/><path class="ln" d="M77 238h262M84 268h248M140 212l8 86M208 212v86M276 212l-8 86"/>${wt(132,328,37)}${wt(286,328,37)}</g>`},flag:{name:"Flagge",draw:f`${D}<path class="ln wide" d="M92 366V48"/><circle class="a1 o" cx="92" cy="38" r="12"/><g class="flut"><path class="a1" d="M98 62q56-30 112 0t112 0v54q-56 30-112 0t-112 0z"/><path class="plate" d="M98 116q56-30 112 0t112 0v54q-56 30-112 0t-112 0z"/><path class="a2" d="M98 170q56-30 112 0t112 0v54q-56 30-112 0t-112 0z"/><path class="ln" d="M98 62q56-30 112 0t112 0v162q-56 30-112 0t-112 0z"/></g>`},berlin:{name:"Brandenburger Tor",draw:f`${D}<path class="a2 gl" d="M60 350h280V170H60z"/>${[62,114,166,218,270,322].map((s,i)=>L(i,f`<path class="body" d="M${s-11} 350V182h22v168z"/><path class="ln thin" d="M${s-4} 340V192M${s+4} 340V192"/><path class="plate" d="M${s-16} 172h32v11h-32zM${s-16} 340h32v12h-32z"/>`))}
      <g class="drop"><path class="body" d="M36 132h328v42H36z"/><path class="ln thin" d="M36 146h328"/><path class="body" d="M76 100h248v32H76z"/><path class="body" d="M146 78h108v22H146z"/>${[160,178,196].map(s=>f`<path class="solid" d="M${s-9} 78V60q0-14 13-16l6 7-7 5 3 22h-5l-2-10-3 10z"/>`)}<path class="solid" d="M212 78v-14h30l-4 14z"/><path class="ln" d="M226 62V34M226 44l-14 12M226 44l12 8M218 34h16"/><circle class="a1" cx="226" cy="26" r="7"/></g><path class="body" d="M20 352h360v14H20z"/>`},pumpkin:{name:"Halloween",draw:f`<path class="good" d="M186 110q-6-46 28-66l22 14q-26 18-18 52z"/><g class="drop"><ellipse class="a2 o" cx="106" cy="232" rx="70" ry="110"/><ellipse class="a2 o" cx="294" cy="232" rx="70" ry="110"/><ellipse class="a2 o" cx="152" cy="232" rx="66" ry="124"/><ellipse class="a2 o" cx="248" cy="232" rx="66" ry="124"/><ellipse class="a2 o" cx="200" cy="232" rx="58" ry="128"/></g>
      <g class="gl"><path class="a1 o" d="M104 206l32-50 34 50zM296 206l-32-50-34 50zM186 240l14-26 14 26z"/><path class="a1 o" d="M84 256q22 14 40 10l8 18 20-10 14 20 34-8 34 8 14-20 20 10 8-18q18 4 40-10-20 76-116 76T84 256z"/></g>`},lantern:{name:"Laterne",draw:f`<circle class="a2 gl" cx="170" cy="232" r="146" opacity=".5"/><path class="ln wide" d="M170 104L372 40"/><g class="swing" style="transform-origin:170px 104px"><path class="ln" d="M170 104v28"/><circle class="a1" cx="170" cy="236" r="92"/><path class="ln" d="M170 144q-124 92 0 184 124-92 0-184zM170 144v184"/><circle class="ln" cx="170" cy="236" r="92"/><path class="body" d="M132 130h76v20h-76zM136 324h68v18h-68z"/><path class="ln" d="M150 342v28M170 342v36M190 342v28"/></g>${V(318,128,.9,5)}${V(350,214,.6,7)}${V(44,72,.8,6)}${V(300,330,.6,9)}`},boot:{name:"Nikolausstiefel",draw:f`${D}${$(156,112,-14,L(5,f`<path class="ln wide" d="M0 0v-62q0-24 22-24t22 24"/><path class="ln ac wide" d="M0-22v-22M12-84q10-6 20 0"/>`))}${$(214,92,0,L(7,Re),.8)}${$(262,116,12,L(6,f`<path class="good" d="M0 0q-24-28 0-72 24 44 0 72zM0 0q-34-4-44-38 34 2 44 38zM0 0q34-4 44-38-34 2-44 38z"/>`))}
      <g class="drop"><path class="a1 o" d="M134 128h150v110q0 24 24 30l34 10q34 10 34 46v42H134z"/><path class="solid" d="M134 346h242v20H134z"/><path class="ln thin" d="M284 214q-18 8-36 4M286 240q-18 10-38 4"/><path class="plate" d="M118 108q0-18 18-18h146q18 0 18 18v22q0 18-18 18H136q-18 0-18-18z"/></g>${pt([[60,338,11],[90,352,11],[40,356,10]],"mu star",9)}`},advent1:{name:"1. Advent",draw:Ki(1)},advent2:{name:"2. Advent",draw:Ki(2)},advent3:{name:"3. Advent",draw:Ki(3)},advent4:{name:"4. Advent",draw:Ki(4)},gift:{name:"Geschenk",draw:f`<path class="body" d="M78 192h244v174H78z"/><path class="a1 o" d="M178 192h44v174h-44z"/><g class="drop"><path class="a2 o" d="M58 142h284v52H58z"/><path class="a1 o" d="M178 142h44v52h-44z"/><path class="a1 o" d="M200 142q-20-84-76-80-44 6-28 44 18 34 104 36zM200 142q20-84 76-80 44 6 28 44-18 34-104 36z"/><path class="ln" d="M200 142q-30-40-66-46M200 142q30-40 66-46"/><circle class="a1 o" cx="200" cy="138" r="16"/></g>${V(48,96,.8,8)}${V(352,88,1,10)}`},harvest:{name:"Erntedank",draw:f`${D}${[-40,-27,-13,0,13,27,40].map((s,i)=>$(176,330,s,L(i%4,f`<path class="ln" d="M0 0V-206"/>${[0,1,2,3].map(t=>f`<ellipse class="a1 o" cx="-10" cy=${-214-t*19} rx="7" ry="13" transform="rotate(-20 -10 ${-214-t*19})"/><ellipse class="a1 o" cx="10" cy=${-214-t*19} rx="7" ry="13" transform="rotate(20 10 ${-214-t*19})"/>`)}<ellipse class="a1 o" cy="-296" rx="7" ry="13"/>`),.94))}
      <path class="a2 o" d="M138 246q38 18 76 0l6 26q-44 20-88 0z"/><path class="body" d="M132 366l12-88q32 12 64 0l12 88z"/><path class="ln thin" d="M160 290l-6 70M176 292v70M192 290l6 70"/>
      <g class="drop"><ellipse class="a2 o" cx="276" cy="322" rx="34" ry="44"/><ellipse class="a2 o" cx="338" cy="322" rx="34" ry="44"/><ellipse class="a2 o" cx="307" cy="322" rx="32" ry="46"/><path class="good" d="M300 278q-2-22 12-30l12 8q-10 8-8 22z"/></g>${$(66,332,0,L(8,Re),.8)}`},beer:{name:"Oktoberfest",draw:f`${D}<path class="ln wide" d="M224 178h32q34 0 34 34v70q0 34-34 34h-32"/><path class="body" d="M66 138h160v228H66z"/><clipPath id="mc-beer"><path d="M72 144h148v216H72z"/></clipPath><g clip-path="url(#mc-beer)"><rect class="a1 fill" x="66" y="150" width="160" height="220"/></g><path class="ln" d="M100 190v136M146 190v136M192 190v136"/>
      <g class="rise"><path class="plate" d="M58 150q-22-34 16-46 10-40 50-28 26-28 56-2 46-6 44 36 22 18 4 40-14 14-28 0-14 18-30 0-14 16-30 0-14 16-32 0-20 16-50 0z"/></g>
      ${$(318,304,0,f`<g class="up" style="--i:9"><path class="ln fat" style="--w:21" d=${dl}/><path class="ln fat ac" style="--w:15" d=${dl}/>${[[-50,24],[-22,42],[10,45],[42,32],[-58,-14],[58,-12]].map(([s,i])=>f`<circle class="plate" cx=${s} cy=${i} r="2.5"/>`)}</g>`,.96)}`},cone:{name:"Einschulung",draw:f`${$(152,88,-16,L(6,f`<path class="ln fat ac" style="--w:10" d="M0 40v-90"/><path class="body" d="M-6-50h12l-6-20z"/>`))}${$(248,88,14,L(7,f`<path class="body" d="M-14 40h28v-100h-28z"/><path class="ln thin" d="M-14-44h12M-14-28h8M-14-12h12M-14 4h8"/>`))}
      <g class="drop"><path class="plate" d="M104 138q-26-52 14-64 6 22 24 24 4-34 30-40 6 26 28 30 22-4 28-30 26 6 30 40 18-2 24-24 40 12 14 64z"/><path class="a2 o" d="M104 136h192l-96 232z"/><clipPath id="mc-cone"><path d="M104 136h192l-96 232z"/></clipPath><g clip-path="url(#mc-cone)"><path class="a1" d="M90 196l220-46v34L90 230zM90 276l220-46v34L90 310z"/></g><path class="ln" d="M104 136h192l-96 232z"/><path class="a1 o" d="M200 138l-50-22q-12 24 0 46zM200 138l50-22q12 24 0 46z"/><circle class="a1 o" cx="200" cy="139" r="12"/></g>${V(62,214,.9,9)}${V(330,246,1,10)}${V(82,320,.6,11)}`},rings:{name:"Hochzeit",draw:f`<g class="inl"><circle class="ln fat ac" style="--w:20" cx="146" cy="244" r="86"/><circle class="ln" cx="146" cy="244" r="97"/><circle class="ln" cx="146" cy="244" r="75"/></g><g class="inr"><circle class="ln fat ac" style="--w:20" cx="254" cy="244" r="86"/><circle class="ln" cx="254" cy="244" r="97"/><circle class="ln" cx="254" cy="244" r="75"/>
      <path class="body" d="M254 148l-42-46 18-28h48l18 28z"/><path class="ln" d="M212 102h84M238 102l16 46 16-46-16-28z"/></g>${V(330,82,.9,9)}${V(180,62,.7,10)}`},pram:{name:"Baby",draw:f`${D}<g class="roll"><path class="ln wide" d="M312 196l44-56h20"/><path class="a2 o" d="M190 196V72a122 122 0 0 0-122 124z"/><path class="ln" d="M190 196L104 110M190 196l-34-118"/><path class="body" d="M68 196h246q0 100-100 100h-46q-100 0-100-100z"/><path class="a1 o" d="M190 216c-9-14-32-8-28 10 4 15 28 28 28 28s24-13 28-28c4-18-19-24-28-10z"/><path class="ln" d="M130 288l-16 30M252 288l16 30"/>${wt(118,328,36)}${wt(268,328,36)}</g>`},crescent:{name:"Ramadan und Zuckerfest",draw:f`<path class="a1 rise" d="M206 330A140 140 0 1 1 232 64a112 112 0 1 0-26 266z"/>${$(196,158,0,f`<path class="a1 star" style="--i:4" d=${oe}/>`,1.1)}<g class="swing" style="transform-origin:306px 20px"><path class="ln" d="M306 20v88"/><path class="body" d="M306 108l34 40h-68z"/><path class="a2 o" d="M268 148h76l14 40-14 74h-76l-14-74z"/><path class="ln" d="M306 148v114M288 148l-8 40 8 74M324 148l8 40-8 74M254 188h104"/><path class="body" d="M264 262h84v16h-84z"/><path class="ln" d="M306 278v26"/><circle class="a1" cx="306" cy="312" r="8"/></g>${V(262,344,.6,7)}`},menorah:{name:"Chanukka",draw:f`${[128,96,64,32].map((s,i)=>f`<path class="ln wide run" style="--i:${i}" pathLength="1" d="M${200-s} 172a${s} ${s} 0 0 0 ${2*s} 0"/>`)}<path class="ln wide" d="M200 150v196"/><path class="a1 o" d="M144 346h112l14 22H130z"/>${[-4,-3,-2,-1,0,1,2,3,4].map(s=>f`<path class="a2 o" d="M${200+s*32-8} ${s?172:146}v-46h16v46z"/>${Ct(200+s*32,(s?172:146)-50,Math.abs(s),.86)}`)}`},clover:{name:"Kleeblatt",draw:f`<path class="ln wide run" pathLength="1" d="M200 196q8 100 72 164"/>${[45,135,225,315].map((s,i)=>$(200,186,s,f`<g class="pop" style="--i:${i*2+2};transform-origin:50% 100%"><path class="good" d="M0-6C-76-46-92-104-56-128-26-146-4-126 0-104 4-126 26-146 56-128 92-104 76-46 0-6z"/><path class="ln thin" d="M0-14v-66"/></g>`))}`},trophy:{name:"Pokal",draw:f`<path class="ln wide" d="M118 104H62q0 92 74 100M282 104h56q0 92-74 100"/><g class="rise"><path class="a1 o" d="M112 60h176v82q0 100-88 116-88-16-88-116z"/><path class="plate" d="M98 46h204v24H98z"/></g>${$(200,152,0,f`<path class="plate star" style="--i:5" d=${oe}/>`,1.25)}<path class="body" d="M184 256h32v46h-32z"/><path class="body" d="M140 302h120v28H140z"/><path class="a2 o" d="M118 330h164v36H118z"/>${pt([[42,60,7],[72,26,5],[330,30,7],[364,74,5],[40,236,5],[356,232,7]],"a1 star",7)}`},clockshift:{name:"Zeitumstellung",draw:f`<circle class="body" cx="200" cy="216" r="118"/>${Array.from({length:12},(s,i)=>f`<path class="ln ${i%3?"thin":""}" transform="rotate(${i*30} 200 216)" d="M200 112v${i%3?10:18}"/>`)}<path class="ln wide" d="M200 216v-62"/><g class="hand" style="transform-origin:200px 216px"><path class="ln ac wide" d="M200 216l66 38"/></g><circle class="solid" cx="200" cy="216" r="9"/><path class="ln ac fat run slow" style="--w:14" pathLength="1" d="M70 122A160 160 0 0 1 310 100"/><path class="a1 star" style="--i:12" d="M338 134l-52-18 38-38z"/>`},poppy:{name:"Gedenken",draw:f`<path class="ln wide run" pathLength="1" d="M206 220q18 76-14 148"/>${$(196,318,-56,L(4,f`<path class="good" d="M0 0q-26-30 0-80 26 50 0 80zM0 0v-54"/>`))}<g class="rise"><path class="a1 o" d="M200 176Q92 224 74 134q-6-82 68-84 44 0 58 42 14-42 58-42 74 2 68 84-18 90-126 42z"/><path class="a1 o" d="M200 160q-92 8-96 62 14 52 96 28 82 24 96-28-4-54-96-62z"/><circle class="solid" cx="200" cy="170" r="28"/></g>${pt([[200,132,4],[234,150,4],[240,184,4],[166,150,4],[160,184,4],[216,206,4],[184,206,4]],"solid star",5)}`}};var Rd=s=>s.map(([i,t],e)=>f`<path class="ln thin st" style="--i:${e%3}" d="M${i-8} ${t}h16M${i} ${t-8}v16"/>`),Od=s=>f`<path class="ln" d="M20 ${s}q30-16 60 0t60 0 60 0 60 0 60 0 60 0"/>`,cs="M0-46q32 40 32 62a32 32 0 0 1-64 0q0-22 32-62z",ds=(s,i,t,e,a)=>f`<path class="ln thin run" style="--i:${e+3}" pathLength="1" d="M${s} ${i+78}Q${s+(200-s)*.2} ${i+170} ${a} 366"/>${$(s,i,0,f`<g class="up" style="--i:${e}"><path class="${t} o" d="M0 70l-10 16h20z"/><ellipse class="${t} o" rx="58" ry="72"/><path class="ln thin" d="M-34-22q6-24 26-32"/></g>`)}`,ml=(s,i,t,e,a=8)=>$(s,i,0,f`<g class="wheel">${Array.from({length:a},(n,r)=>f`<path class="${e} o" transform="rotate(${r*360/a})" d="M-17-84l5-28h24l5 28z"/>`)}<circle class="${e} o" r="86"/><circle class="body" r="34"/></g>`,t),Fd=(s,i)=>f`<path class="plate" d="M${s-12} ${i+4}q-6-14 8-16 6-12 16 0 14 2 8 16-4 10-16 6-12 4-16-6z"/>`,fl={shopping:{name:"Einkaufen",draw:f`${D}${$(146,182,-13,L(3,f`<path class="a2 o" d="M-21 10V-98q0-26 21-26t21 26V10z"/><path class="ln" d="M-10-88l20 12M-10-62l20 12M-10-36l20 12"/>`))}${$(256,182,13,L(5,f`<path class="good" d="M-9 0C-10-50-40-80-46-112-14-94-2-62 0-40 4-66 14-98 44-114 40-78 12-50 9 0z"/>`))}${$(202,184,2,L(4,f`<path class="body" d="M-30 0v-92l16-26h28l16 26V0z"/><path class="ln" d="M-30-92h60M-14-118v-14h28v14"/><path class="a1" d="M-28-66h56v28h-56z"/>`))}
      <g class="drop"><path class="body" d="M104 172${"l12-14 12 14".repeat(8)}l-10 194H114z"/><path class="ln thin" d="M136 180l8 186M264 180l-8 186"/></g>${$(200,276,0,L(8,Re),.95)}`},cleaning:{name:"Putzen",draw:f`${D}${$(318,366,9,f`<g class="sway" style="transform-origin:0 0"><path class="ln wide" d="M0-74V-306"/><path class="a1 o" d="M-32-78h64l14 72h-92z"/><path class="ln thin" d="M-18-56l-7 50M0-56v50M18-56l7 50"/></g>`)}
      <path class="ln" d="M78 216q86-118 172 0"/><g class="rise">${[[106,208,23],[222,208,23],[142,194,28],[186,192,28],[164,178,22]].map(([s,i,t])=>f`<circle class="plate" cx=${s} cy=${i} r=${t}/>`)}</g><path class="body" d="M78 212h172l-22 154H100z"/><path class="a2 o" d="M85 258h158l-6 42H91z"/>
      ${[[122,132,11],[186,104,15],[150,66,8],[226,142,8]].map(([s,i,t],e)=>f`<circle class="ln cold bub" style="--i:${e*2+3}" cx=${s} cy=${i} r=${t}/>`)}${V(66,92,.8,9)}`},ironing:{name:"B\xFCgeln",draw:f`${D}<path class="ln wide" d="M130 282l122 84M252 282l-122 84"/><path class="plate" d="M24 268h318q34 0 34 16H24z"/><g class="roll"><path class="ln run" pathLength="1" d="M300 138q50-10 70-100"/><path class="ln fat" style="--w:15" d="M166 166q4-40 48-40h54q26 0 32 34"/><path class="a1 o" d="M92 254q8-88 120-92h70q22 0 28 22l20 70z"/><path class="body" d="M82 252h256v14H82z"/><circle class="plate" cx="228" cy="208" r="17"/><path class="ln" d="M228 208l9-10"/></g>${mt(62,236)}`},clothesline:{name:"W\xE4sche aufh\xE4ngen",draw:f`${D}<path class="ln" d="M16 92q184 44 368 0"/><g class="swing" style="transform-origin:102px 104px"><path class="a1 o" d="M78 106q24 18 48 2l38 22-14 40-20-8v96H74v-96l-20 8-14-40z"/></g><g class="swing" style="transform-origin:236px 112px;animation-delay:.35s"><path class="a2 o" d="M198 114h76v140h-76z"/><path class="ln thin" d="M198 224h76M198 236h76"/></g><g class="swing" style="transform-origin:322px 104px;animation-delay:.6s"><path class="body" d="M306 106h32v70q0 10 10 16l16 10q12 10 2 22-10 10-26 2l-28-16q-6-4-6-12z"/><path class="ln ac" d="M306 122h32"/></g>
      ${[[84,94],[120,98],[206,102],[266,100],[322,92]].map(([s,i])=>f`<path class="solid" d="M${s-4} ${i}h8v24h-8z"/>`)}<path class="body" d="M118 304h164l-16 62H134z"/><path class="ln thin" d="M124 324h152M129 344h142M160 306l4 58M200 306v58M240 306l-4 58"/>`},filter:{name:"Filter wechseln",draw:f`<g class="drop"><rect class="body" x="84" y="70" width="196" height="264" rx="14"/><path class="a2 o" d="M104 90h156v224H104z"/><path class="ln run slow" style="--i:3" pathLength="1" d="M104 314l13-224 13 224 13-224 13 224 13-224 13 224 13-224 13 224 13-224 13 224 13-224 13 224"/></g>
      <path class="ln cold wet run" style="--i:6" pathLength="1" d="M302 140h68l-14-12M370 140l-14 12"/><path class="ln cold wet run" style="--i:7" pathLength="1" d="M302 202h68l-14-12M370 202l-14 12"/><path class="ln cold wet run" style="--i:8" pathLength="1" d="M302 264h68l-14-12M370 264l-14 12"/>${pt([[52,118,6],[30,156,8],[60,190,5],[24,220,6],[54,250,9],[32,286,5]],"mu star",3)}`},tank:{name:"Beh\xE4lter voll",draw:f`<path class="body" d="M152 40h96v34h-96z"/><rect class="body" x="92" y="72" width="216" height="288" rx="28"/><clipPath id="mc-tank"><rect x="94" y="74" width="212" height="284" rx="26"/></clipPath><g clip-path="url(#mc-tank)"><path class="water fill" d="M80 122q30-16 60 0t60 0 60 0 60 0v250H80z"/></g><rect class="ln" x="92" y="72" width="216" height="288" rx="28"/><path class="ln" d="M278 132h30M288 172h20M278 212h30M288 252h20M278 292h30"/>${$(184,240,0,f`<path class="plate star" style="--i:9" d=${cs}/>`,1.15)}`},fireplace:{name:"Kamin",draw:f`${D}<path class="body" d="M66 150h268v216H66z"/><path class="ln thin" d="M66 192h40M66 236h34M66 280h34M66 324h34M294 192h40M300 236h34M300 280h34M300 324h34M86 150v42M80 236v44M80 324v42M314 150v42M320 236v44M320 324v42"/><path class="night o" d="M104 366V244q0-60 96-60t96 60v122z"/><path class="plate" d="M42 122h316v30H42z"/>
      ${Ct(200,338,0,2.7)}${Ct(156,340,2,1.7)}${Ct(246,340,4,1.8)}<g class="fl"><path class="plate" d="M200 338q-12-16 0-40 12 24 0 40z"/></g>${$(200,346,9,f`<rect class="a2 o" x="-76" y="-10" width="152" height="20" rx="10"/>`)}${$(200,346,-9,f`<rect class="a2 o" x="-76" y="-10" width="152" height="20" rx="10"/>`)}
      <path class="a1 o" d="M94 122V82h16v40z"/>${Ct(102,78,5,.8)}<path class="body" d="M284 122l-6-34h40l-6 34z"/><path class="good" d="M298 88q-30-10-26-40 24 4 26 40zM298 88q0-34 28-42 2 32-28 42z"/>`},grill:{name:"Grillen",draw:f`${D}<path class="ln wide" d="M150 268l-34 94M250 268l34 94M134 318h132"/>${wt(120,344,22,4)}<path class="a1 o" d="M82 196h236q0 88-118 88T82 196z"/><path class="ln" d="M104 232q96 26 192 0"/><path class="plate" d="M66 184h268v14H66z"/>
      ${[[122,-4],[200,3],[278,-3]].map(([s,i],t)=>$(s,170,i,L(t*2+2,f`<rect class="a2 o" x="-33" y="-13" width="66" height="26" rx="13"/><path class="ln" d="M-14-8l-6 16M4-8l-6 16M22-8l-6 16"/>`)))}${mt(200,146)}`},sauna:{name:"Sauna",draw:f`${D}<path class="body" d="M216 194h148v172H216z"/><path class="a1 gl" d="M240 262h100v72H240z"/><path class="ln" d="M240 262h100v72H240zM260 262v72M280 262v72M300 262v72M320 262v72"/>${[[240,182,21],[284,178,25],[332,182,22],[262,152,20],[308,150,22]].map(([s,i,t])=>f`<circle class="mu o" cx=${s} cy=${i} r=${t}/>`)}${mt(286,116)}
      <path class="ln wide" d="M150 268l34-104"/><path class="ln" d="M44 262q62-96 124 0"/><path class="a2 o" d="M42 258h128l-12 108H54z"/><path class="ln thin" d="M74 262l4 104M106 262v104M138 262l-4 104"/><path class="ln" d="M46 288h120M50 338h112"/><ellipse class="cool o" cx="106" cy="258" rx="64" ry="13"/>`},bath:{name:"Badewanne",draw:f`${D}<path class="ln wide" d="M346 200v-84q0-30-30-30t-30 28"/><path class="ln wide" d="M332 148h28"/>${[[84,190,24],[122,178,30],[216,180,30],[170,186,26],[258,190,24]].map(([s,i,t])=>f`<circle class="plate" cx=${s} cy=${i} r=${t}/>`)}
      ${$(170,152,0,f`<g class="float"><path class="a1 o" d="M-52-4q4-10 26-6 14 2 18-12-10-28 14-38 28-6 34 22 0 12-8 22 22 14 6 38-16 18-46 16-40 0-44-42z"/><path class="a2 o" d="M32-46l22 8-20 12z"/><circle class="solid" cx="18" cy="-42" r="4"/><path class="ln" d="M-24 10q16 14 32-2"/></g>`)}
      <path class="body" d="M36 208h328q0 126-92 126H128q-92 0-92-126z"/><path class="plate" d="M22 194h356v20H22z"/><path class="ln wide" d="M112 334l-12 28M288 334l12 28"/>${[[64,128,9],[96,92,13],[52,74,7],[252,96,8]].map(([s,i,t],e)=>f`<circle class="ln cold bub" style="--i:${e*2+2}" cx=${s} cy=${i} r=${t}/>`)}`},shower:{name:"Dusche",draw:f`<path class="ln wide" d="M92 366V76q0-40 40-40h52q36 0 36 38v24"/><path class="a1 o" d="M146 140q0-44 74-44t74 44z"/>${jt(8,158,18,164)}<circle class="body" cx="92" cy="226" r="22"/><path class="ln" d="M92 226l12-12"/><ellipse class="water pool" cx="222" cy="352" rx="100" ry="14"/>`},kettle:{name:"Tee und Wasserkocher",draw:f`<path class="body" d="M128 204L66 160l18-20 70 40z"/><path class="ln fat" style="--w:14" d="M262 172q68 4 60 82-6 50-40 62"/><path class="body" d="M118 342q-18-112 32-174h108q50 62 32 174z"/><path class="a2 o" d="M146 170q58-46 116 0z"/><circle class="a1 o" cx="204" cy="136" r="12"/><rect class="body" x="226" y="214" width="26" height="100" rx="13"/><clipPath id="mc-kett"><rect x="228" y="216" width="22" height="96" rx="11"/></clipPath><g clip-path="url(#mc-kett)"><path class="water fill" d="M226 246h28v70h-28z"/></g><path class="solid o" d="M106 342h196v22H106z"/><circle class="a1 low" cx="150" cy="353" r="5"/>${mt(72,124)}`},toaster:{name:"Toaster",draw:f`${D}${[[150,0],[234,2]].map(([s,i])=>$(s,172,0,f`<g class="up" style="--i:${i+2}"><path class="a2 o" d="M-34 20v-88q-16-8-10-26 8-18 44-18t44 18q6 18-10 26v88z"/><path class="ln thin" d="M-20 10v-72M20 10v-72"/></g>`))}<path class="body" d="M70 206q0-32 32-32h180q32 0 32 32v124q0 16-16 16H86q-16 0-16-16z"/><path class="a1 o" d="M70 290h244v22H70z"/><path class="ln wide" d="M336 212v26M314 226h22"/><circle class="plate" cx="270" cy="244" r="15"/><path class="ln" d="M270 244v-9"/><path class="solid" d="M92 346h30v18H92zM262 346h30v18h-30z"/>${mt(192,56)}`},cooking:{name:"Kochen und Herd",draw:f`<path class="plate" d="M30 330h340v34H30z"/>${pt([[90,347,7],[130,347,7],[310,347,7]],"a1",0)}${[-60,-30,0,30,60].map((s,i)=>f`<g transform="translate(${200+s} 328)"><path class="water fl" style="--i:${i}" d="M0 0q-13-12 0-32 13 20 0 32z"/></g>`)}<path class="ln wide" d="M88 208H56v26h34M312 208h32v26h-34"/><path class="body" d="M88 182h224v92q0 22-22 22H110q-22 0-22-22z"/><path class="a1 o" d="M88 226h224v18H88z"/><g class="sway" style="transform-origin:310px 180px"><path class="a2 o" d="M80 182q10-48 120-48t120 48z"/><circle class="a1 o" cx="200" cy="124" r="12"/></g>${mt(200,104)}`},air:{name:"L\xFCften und Luftqualit\xE4t",draw:f`<path class="well" d="M92 52h216v270H92z"/><path class="ln" d="M92 52h216v270H92z"/><path class="body" d="M92 52L30 88v256l62-22zM308 52l62 36v256l-62-22z"/><path class="pane" d="M82 74l-42 26v226l42-15zM318 74l42 26v226l-42-15z"/><path class="plate" d="M76 322h248v20H76z"/>
      <path class="ln cold wide run" pathLength="1" d="M116 150h112q32 0 32-27t-27-25-25 21"/><path class="ln cold wide run" style="--i:3" pathLength="1" d="M116 194h154"/><path class="ln cold wide run" style="--i:5" pathLength="1" d="M116 238h96q30 0 30 26t-25 24-23-19"/>`},wifi:{name:"Internet und WLAN",draw:f`<path class="ln wide" d="M106 270V166M294 270V166"/><circle class="solid" cx="106" cy="160" r="9"/><circle class="solid" cx="294" cy="160" r="9"/><path class="body" d="M58 266h284v72q0 16-16 16H74q-16 0-16-16z"/>${pt([[96,310,8],[126,310,8],[156,310,8]],"a1 on2")}<path class="ln thin" d="M220 300h90M220 318h90"/><circle class="a1" cx="200" cy="224" r="12"/><path class="ln ac fat run" style="--w:12;--i:1" pathLength="1" d="M166 192q34-32 68 0"/><path class="ln ac fat run" style="--w:12;--i:3" pathLength="1" d="M136 156q64-58 128 0"/><path class="ln ac fat run" style="--w:12;--i:5" pathLength="1" d="M106 120q94-86 188 0"/>`},tv:{name:"Fernsehen und Film",draw:f`${D}<path class="ln wide" d="M170 302v26M116 330h108"/><rect class="body" x="22" y="78" width="310" height="224" rx="18"/><rect class="night o" x="38" y="94" width="278" height="192" rx="8"/><path class="a1 o up" style="--i:3" d="M150 146l72 44-72 44z"/>${$(318,366,0,f`<g class="drop" style="transform-origin:0 0">${[[-26,-112],[-6,-122],[16,-116],[30,-104],[-14,-100],[6,-102]].map(([s,i])=>Fd(s,i))}<path class="body" d="M-44-96h88L32 0h-64z"/><path class="a1" d="M-27-96h18l4 96h-14zM9-96h18L18 0H4z"/><path class="ln" d="M-44-96h88L32 0h-64z"/></g>`)}`},music:{name:"Musik",draw:f`<g class="wheel"><circle class="night o" cx="172" cy="214" r="142"/><circle class="ln thin" cx="172" cy="214" r="118"/><circle class="ln thin" cx="172" cy="214" r="96"/><circle class="ln thin" cx="172" cy="214" r="74"/><circle class="a1 o" cx="172" cy="214" r="48"/><path class="ln" d="M172 180v-8M172 256v-8"/><circle class="body" cx="172" cy="214" r="8"/></g><g class="hand" style="transform-origin:350px 84px;animation-name:ma-arm"><path class="ln wide" d="M350 84v132l-62 66"/><path class="a1 o" d="M300 262l-26 30 14 12 26-30z"/></g><circle class="body" cx="350" cy="84" r="24"/><circle class="solid" cx="350" cy="84" r="9"/>${$(330,366,0,L(7,f`<path class="ln wide" d="M-10-8v-62l42-10v62"/><ellipse class="a1 o" cx="-22" cy="-8" rx="15" ry="11"/><ellipse class="a1 o" cx="20" cy="-18" rx="15" ry="11"/>`))}`},gaming:{name:"Spielen",draw:f`<path class="ln run slow" pathLength="1" d="M200 132q0-46 40-54t34-60"/><g class="drop"><path class="body" d="M118 130h164q58 0 80 96 22 100-28 112-34 6-62-58H128q-28 64-62 58-50-12-28-112 22-96 80-96z"/><path class="solid" d="M112 168h28v22h22v28h-22v22h-28v-22H90v-28h22z"/><circle class="a2 o" cx="166" cy="258" r="24"/><circle class="a2 o" cx="234" cy="258" r="24"/><path class="ln wide" d="M188 168h24"/></g>${pt([[278,176,13],[306,204,13],[250,204,13],[278,232,13]],"a1 o star",4)}`},bed:{name:"Bett beziehen",draw:f`${D}<path class="a2 o" d="M46 306V140q0-24 24-24h260q24 0 24 24v166z"/><rect class="body up" style="--i:2" x="78" y="176" width="112" height="70" rx="22"/><rect class="body up" style="--i:4" x="210" y="176" width="112" height="70" rx="22"/><g class="rise"><path class="a1 o" d="M34 254q166-34 332 0v74H34z"/><path class="plate" d="M34 254q166-34 332 0v26q-166-34-332 0z"/></g><path class="solid" d="M52 328h20v36H52zM328 328h20v36h-20z"/>${V(70,78,.8,7)}${V(326,70,1,8)}`},tooth:{name:"Z\xE4hne und Zahnarzt",draw:f`<path class="body" d="M190 146c-36-28-112-22-114 54-2 48 20 62 28 108 6 36 10 64 30 64 28 0 18-82 56-82s28 82 56 82c20 0 24-28 30-64 8-46 30-60 28-108-2-76-78-82-114-54z"/><path class="ln thin" d="M104 188q6-28 34-26"/><g transform="translate(196 98) rotate(-14)"><g class="nozzle"><path class="plate" d="M-86 10h88v34h-88z"/><path class="ln thin" d="M-70 14v28M-52 14v28M-34 14v28M-16 14v28"/><rect class="a1 o" x="-96" y="-12" width="286" height="24" rx="12"/></g></g>${V(330,210,1,9)}${V(52,262,.7,11)}${V(348,300,.6,12)}`},phone:{name:"Anruf",draw:f`<g class="swing" style="transform-origin:200px 340px"><rect class="body" x="124" y="44" width="152" height="312" rx="28"/><rect class="night o" x="138" y="76" width="124" height="232" rx="8"/><path class="ln" d="M184 60h32"/><circle class="a2 o" cx="200" cy="150" r="34"/><path class="solid" d="M180 172q0-20 20-20t20 20zM200 128a11 11 0 1 1-.1 0z"/><circle class="good" cx="200" cy="254" r="26"/><path class="ln wide" d="M190 246q0 18 18 18"/></g><path class="ln ac wide run" style="--i:3" pathLength="1" d="M94 150q-24 50 0 100"/><path class="ln ac wide run" style="--i:5" pathLength="1" d="M60 126q-40 74 0 148"/><path class="ln ac wide run" style="--i:3" pathLength="1" d="M306 150q24 50 0 100"/><path class="ln ac wide run" style="--i:5" pathLength="1" d="M340 126q40 74 0 148"/>`},gear:{name:"Technik und Updates",draw:f`${ml(156,232,1.16,"a2",9)}${ml(306,112,.6,"a1")}`},mowing:{name:"Rasen m\xE4hen",draw:f`<path class="ln thin" d="M20 366h360"/><g transform="translate(-4 0)"><path class="good" d="M8 366q4-34 14-48 0 24 6 34 6-38 20-50-2 30 4 46 10-32 24-40-6 30 2 58z"/></g><g class="roll"><path class="ln wide" d="M262 276l78-146h34"/><path class="ln" d="M196 224q90 0 128-64"/><path class="body" d="M136 208h96q10 0 10 10v52H126v-52q0-10 10-10z"/><path class="ln" d="M144 226h80M144 242h80"/><path class="a1 o" d="M112 268h150q18 0 22 20l8 40H84l8-40q4-20 20-20z"/>${wt(118,334,32)}${wt(262,334,32)}</g>${[[70,262,30],[52,228,-20],[88,234,70],[40,276,10],[72,196,40]].map(([s,i,t],e)=>$(s,i,t,L(e+5,f`<path class="good" d="M0 10q-6-10 0-22 6 12 0 22z"/>`)))}`},sprinkler:{name:"Bew\xE4sserung",draw:f`${["M196 232Q150 110 40 176","M198 228Q170 50 92 84","M200 226V44","M202 228Q230 50 308 84","M204 232Q250 110 360 176"].map((s,i)=>f`<path class="ln cold wet run" style="--i:${Math.abs(i-2)*2}" pathLength="1" d=${s}/>`)}${[[36,204],[84,116],[200,24],[316,116],[364,204],[128,70],[272,70],[66,146],[334,146]].map(([s,i],t)=>$(s,i,0,f`<path class="water star" style="--i:${t+4}" d=${cs}/>`,.24))}<path class="ln wide" d="M200 270v72"/><path class="a1 o" d="M172 236h56l-10 36h-36z"/><path class="body" d="M184 222h32v16h-32z"/>${ls}`},pool:{name:"Pool und Schwimmen",draw:f`<circle class="a1 rise" cx="72" cy="74" r="32"/><path class="ln wide" d="M268 330V112q0-34 30-34M336 330V112q0-34 30-34"/><path class="ln wide" d="M268 160h68M268 204h68"/><path class="water" d="M20 244q30-16 60 0t60 0 60 0 60 0 60 0 60 0v122H20z"/>${Od(244)}${$(136,236,-7,f`<g class="float"><path class="a1 o" fill-rule="evenodd" d="M-94 0a94 34 0 1 0 188 0a94 34 0 1 0-188 0zM-46-5a46 14 0 1 0 92 0a46 14 0 1 0-92 0z"/><path class="plate" d="M-88-12l44 4q-4 6 0 10l-40 10q-14-12-4-24zM88-12l-44 4q4 6 0 10l40 10q14-12 4-24zM-14 9h28l6 24h-40z"/></g>`)}<path class="ln thin" d="M40 300q24-12 48 0t48 0M176 330q24-12 48 0t48 0 48 0M52 350q20-10 40 0"/>`},shovel:{name:"Schnee schippen",draw:f`${Rd([[48,80],[112,40],[90,142],[186,96],[300,44],[356,96],[352,176]])}${$(258,296,24,f`<g class="sway" style="transform-origin:0 20px"><path class="ln wide" d="M0-60V-226M-26-228h52"/><path class="a1 o" d="M-54-62H54v76q-54 26-108 0z"/><path class="ln thin" d="M-24-54V8M0-54v66M24-54V8"/></g>`)}<path class="plate rise" d="M14 366q14-84 78-78 30-58 88-24 44-18 66 28 40-20 66 12 54-4 74 62z"/><path class="ln thin" d="M70 330q18-14 36 0M150 310q18-14 36 0M250 338q18-14 36 0"/>`},hen:{name:"H\xFChner",draw:f`${D}<path class="ln wide" d="M178 306v52M226 306v52M158 364l20-8 20 8M206 364l20-8 20 8"/><g class="rise"><path class="a1 o" d="M250 100q-12-28 12-28 4-24 22-12 20-10 20 14 10 12-4 30z"/><path class="a1 o" d="M306 136q18 12 6 34-18-6-16-28z"/><path class="a2 o" d="M314 108l36 14-36 14z"/><path class="body" d="M58 122C82 190 150 210 196 190 236 174 236 138 244 112 254 76 310 78 314 118 318 152 342 182 330 228 316 290 252 318 200 316 128 314 62 250 58 122z"/><circle class="solid" cx="286" cy="114" r="6"/><path class="ln" d="M112 212q34 66 104 48 32-10 36-46-22 14-44 6-46 16-96-8z"/></g><ellipse class="plate up" style="--i:6" cx="330" cy="342" rx="21" ry="25"/><ellipse class="a2 o up" style="--i:8" cx="284" cy="346" rx="17" ry="21"/>`},aquarium:{name:"Aquarium",draw:f`<rect class="body" x="34" y="84" width="332" height="262" rx="18"/><clipPath id="mc-aqua"><rect x="36" y="86" width="328" height="258" rx="16"/></clipPath><g clip-path="url(#mc-aqua)"><path class="cool" d="M34 120q28-12 56 0t56 0 56 0 56 0 56 0 56 0v230H34z"/><path class="ln wide" style="stroke:var(--af-good)" d="M76 330q-20-40 0-80t0-80M104 334q16-30 0-60t0-50M320 334q-18-34 0-70t0-70"/><path class="a2 o" d="M30 318q80-24 170 0t174-6v50H30z"/></g>
      ${$(206,208,0,f`<g class="float"><path class="a1 o" d="M-52 0l-40-34q10 34 0 68z"/><path class="a1 o" d="M-62 0q46-54 106-28 20 10 30 28-10 18-30 28-60 26-106-28z"/><path class="ln" d="M14-34q14 34 0 68M-20-6q14 10 26 0"/><circle class="solid" cx="44" cy="-8" r="6"/></g>`)}${$(268,278,180,f`<g class="float" style="animation-delay:.9s"><path class="body" d="M-26 0l-22-18q6 18 0 36z"/><path class="body" d="M-32 0q24-28 56-14 10 5 16 14-6 9-16 14-32 14-56-14z"/></g>`)}${[[300,178,7],[308,152,10],[298,136,5],[148,270,6],[142,248,9]].map(([s,i,t],e)=>f`<circle class="ln bub" style="--i:${e*2+2}" cx=${s} cy=${i} r=${t}/>`)}<rect class="solid o" x="26" y="66" width="348" height="22" rx="10"/>`},dog:{name:"Gassi gehen",draw:f`${D}<path class="ln run slow" pathLength="1" d="M262 186Q210 40 40 60"/><path class="ln wide" d="M40 60q-22 4-20-14"/><g class="rise"><path class="ln fat" style="--w:15" d="M88 210q-40-14-34-70"/><path class="body" d="M80 224q0-34 34-34h112q22-2 30-24l14-36q10-26 38-24l18 2q50 6 54 30 0 22-34 26-22 2-28 18l-18 52v132h-28v-92q-70 18-138 0v92h-28V262q-26-10-26-38z"/><path class="a2 o" d="M282 112q-40 2-38 66 32 4 46-44z"/><circle class="solid" cx="316" cy="132" r="5"/><path class="solid" d="M364 130q16-4 16 8t-14 10z"/></g><path class="ln fat ac" style="--w:11" d="M246 186l50 18"/><circle class="a1 o" cx="270" cy="212" r="9"/>`},birds:{name:"V\xF6gel f\xFCttern",draw:f`${D}<path class="ln fat" style="--w:14" d="M170 316v48"/><path class="body" d="M94 176h152v122H94z"/><path class="a1 o" d="M60 184L170 82l110 102z"/><path class="ln thin" d="M110 160h120M136 134h68"/><circle class="solid o" cx="170" cy="230" r="32"/><path class="plate" d="M52 298h332v20H52z"/>${pt([[96,294,5],[112,292,4],[126,295,5],[230,294,5],[246,292,4]],"a1 dripin",2)}${$(338,245,0,f`<g class="inr"><path class="a2 o" d="M56 30l-46-8 18-24z"/><path class="a2 o" d="M-50-12q2-34 38-36 34 0 40 34 10 40-30 48-46 4-48-46z"/><path class="a1 o" d="M-48-18l-24 10 24 8z"/><path class="ln" d="M-14-4q14 22 38 6"/><circle class="solid" cx="-28" cy="-22" r="5"/><path class="ln" d="M-14 33v18M4 32v19"/></g>`)}`},dandelion:{name:"Pollenflug",draw:f`${D}<path class="ln wide run" pathLength="1" d="M150 172q14 110-10 192"/><path class="good" d="M142 362q-70-8-96-58 66 0 96 58zM144 362q30-50 84-50-20 46-84 50z"/><g class="gl"><circle class="well" cx="146" cy="130" r="92"/>${Array.from({length:16},(s,i)=>f`<g transform="translate(146 130) rotate(${i*22.5})"><path class="ln thin" d="M0-14V-70M0-70l-11-17M0-70v-20M0-70l11-17"/></g>`)}<circle class="solid" cx="146" cy="130" r="14"/></g>${[[276,108,52],[318,58,34],[338,150,70],[288,200,60],[370,96,48],[364,214,80]].map(([s,i,t],e)=>$(s,i,t,L(e*2+2,f`<path class="ln" d="M0 24V-4M0-4l-13-16M0-4v-20M0-4l13-16"/><ellipse class="a1" cy="26" rx="4" ry="8"/>`)))}`},suitcase:{name:"Reise und Koffer",draw:f`${D}<g class="drop"><path class="ln wide" d="M154 124V76q0-16 16-16h60q16 0 16 16v48"/><rect class="a1 o" x="80" y="122" width="240" height="220" rx="26"/><path class="ln" d="M130 124v216M270 124v216"/><path class="body" d="M108 122h20v220h-20zM272 122h20v220h-20z"/><circle class="solid" cx="122" cy="354" r="12"/><circle class="solid" cx="278" cy="354" r="12"/></g>${$(200,222,-8,L(6,f`<circle class="plate" r="42"/><path class="ln" d="M-42 0h84M0-42q-34 42 0 84M0-42q34 42 0 84"/>`))}<g class="swing" style="transform-origin:246px 84px"><path class="ln" d="M246 84l44 24"/>${$(318,126,30,f`<path class="body" d="M-34-18h56l14 18-14 18h-56z"/><path class="ln thin" d="M-22-5h34M-22 6h24"/>`)}</g>`},plane:{name:"Flug",draw:f`${$(40,214,0,f`<g class="gl"><path class="plate" d=${xt}/></g>`,.42)}${$(248,30,0,f`<g class="gl"><path class="plate" d=${xt}/></g>`,.34)}<path class="ln thin run" pathLength="1" d="M14 330q34-4 62-26"/><path class="ln thin run" style="--i:2" pathLength="1" d="M34 366q40-10 74-44"/><g class="inl">${$(206,200,-20,f`<path class="a2 o" d="M20-26l-46-76h34l78 76z"/><path class="body" d="M-162 18q-10-42 40-44H66q74 2 102 38 6 18-22 20H-118q-38 0-44-14z"/><path class="a1 o" d="M-126-22l-40-64h42l60 62z"/><path class="ln" d="M106-18q18 20 58 22"/><path class="a1 o" d="M34 10l-66 100h42L122 10z"/>${[-80,-52,-24,4,32,60].map(s=>f`<circle class="cool o" cx=${s} cy="-8" r="6"/>`)}`)}</g>`},train:{name:"Bahn",draw:f`<path class="ln wide" d="M146 306L86 368M254 306l60 62"/><path class="ln" d="M124 330h152M100 354h200"/><g class="drop"><path class="ln" d="M160 44l40-28 40 28M176 16h48"/><path class="body" d="M100 86q0-42 42-42h116q42 0 42 42v188q0 34-34 34H134q-34 0-34-34z"/><path class="cool o" d="M122 92q0-18 18-18h120q18 0 18 18v72q-78 18-156 0z"/><path class="ln" d="M200 74v100"/><path class="a1 o" d="M100 200q100 24 200 0v28q-100 24-200 0z"/><path class="solid o" d="M128 306h144v16H128z"/></g><circle class="a1 o on2" cx="136" cy="266" r="16"/><circle class="a1 o on2" cx="264" cy="266" r="16"/>`},traffic:{name:"Verkehr und Stau",draw:f`${D}<path class="ln fat" style="--w:16" d="M290 300v64"/><rect class="body" x="236" y="44" width="108" height="262" rx="34"/><circle class="warn o on1" cx="290" cy="98" r="30"/><circle class="well" cx="290" cy="175" r="30"/><circle class="ln" cx="290" cy="175" r="30"/><circle class="well" cx="290" cy="252" r="30"/><circle class="ln" cx="290" cy="252" r="30"/>${[[118,330,1,4],[112,226,.78,2],[106,146,.6,0]].map(([s,i,t,e])=>$(s,i,0,f`<g class="up" style="--i:${e}"><path class="solid" d="M-66 6h30v28h-30zM36 6h30v28H36z"/><path class="a2 o" d="M-50-34l14-38q4-10 16-10h40q12 0 16 10l14 38z"/><path class="cool o" d="M-38-36l10-28h56l10 28z"/><path class="${e===4?"a1":"body"} o" d="M-72 20v-30q0-24 24-24h96q24 0 24 24v30z"/><circle class="warn" cx="-52" cy="-6" r="8"/><circle class="warn" cx="52" cy="-6" r="8"/><path class="plate" d="M-20-6h40v14h-40z"/></g>`,t))}`},fuel:{name:"Tanken",draw:f`${D}<path class="ln wide run slow" pathLength="1" d="M246 176h22q24 0 24 26v96q0 26 24 26t24-26V160"/><g class="drop"><path class="a1 o" d="M76 84q0-26 26-26h118q26 0 26 26v268H76z"/><rect class="plate" x="102" y="86" width="118" height="78" rx="8"/><path class="ln" d="M118 112h50M118 134h30"/><path class="body" d="M58 348h206v18H58z"/></g>${$(160,256,0,f`<path class="plate star" style="--i:6" d=${cs}/>`)}<path class="body" d="M322 160V108l-24-28 14-12 46 44v48z"/><path class="ln wide" d="M298 82l-18-6"/>`},tyre:{name:"Reifen und Werkstatt",draw:f`${D}<g class="wheel"><circle class="solid o" cx="166" cy="230" r="136"/><circle class="ln thin" style="stroke:var(--af-bg);stroke-width:7;stroke-dasharray:14 12;stroke-opacity:.5" cx="166" cy="230" r="120"/><circle class="body" cx="166" cy="230" r="92"/>${[0,72,144,216,288].map(s=>f`<path class="a2 o" transform="rotate(${s} 166 230)" d="M154 206l-10-62q22-10 44 0l-10 62z"/>`)}<circle class="a1 o" cx="166" cy="230" r="28"/>${[36,108,180,252,324].map(s=>f`<circle class="solid" transform="rotate(${s} 166 230)" cx="166" cy="214" r="4"/>`)}</g>${$(326,116,34,f`<g class="sway" style="transform-origin:0 0"><path class="a1 o" d="M-13 34v108a13 13 0 0 0 26 0V34q30-14 30-46 0-24-20-38v38L0 14-23-12v-38q-20 14-20 38 0 32 30 46z"/></g>`)}`},bike:{name:"Fahrrad",draw:f`<path class="ln thin" d="M10 352h380"/>${wt(98,272,78,8)}${wt(302,272,78,8)}<path class="ln ac fat run" style="--w:11" pathLength="1" d="M98 272l64-124h112l28 124M162 148l42 124H98M204 272l70-124"/><path class="ln wide" d="M162 148l-9-26M126 120h50M274 148l-12-44h46q12 4 6 18"/><circle class="body" cx="204" cy="272" r="17"/><path class="ln wide" d="M204 272l22 30M214 304h24"/>`},doctor:{name:"Arzt und Impfung",draw:f`<path class="ln fat run" style="--w:11" pathLength="1" d="M130 48h-20q-22 0-22 24v54q0 76 68 76t68-76V72q0-24-22-24h-20"/><path class="ln fat run slow" style="--w:11;--i:3" pathLength="1" d="M156 202v70q0 74 72 74t72-74v-36"/><g class="up" style="--i:9"><circle class="a1 o" cx="300" cy="196" r="44"/><circle class="plate" cx="300" cy="196" r="25"/></g><circle class="solid" cx="134" cy="48" r="10"/><circle class="solid" cx="178" cy="48" r="10"/>${$(74,304,0,L(6,f`<rect class="body" x="-52" y="-52" width="104" height="104" rx="24"/><path class="warn" d="M-11-34h22v23h23v22H11v23h-22V11h-23v-22h23z"/>`))}`},scissors:{name:"Friseur",draw:f`<g transform="translate(158 206)"><g class="nip" style="--r:26deg"><path class="body" d="M-10 14V-128q2-34 20-50V14z"/><path class="ln fat" style="--w:12" d="M0 14l-6 46"/><circle class="ln fat ac" style="--w:16" cx="-10" cy="104" r="38"/></g><g class="nip" style="--r:-26deg"><path class="body" d="M10 14V-128q-2-34-20-50V14z"/><path class="ln fat" style="--w:12" d="M0 14l6 46"/><circle class="ln fat ac" style="--w:16" cx="10" cy="104" r="38"/></g><circle class="solid" r="8"/></g>${$(350,214,8,L(5,f`<path class="a2 o" d="M-10-130q0-12 12-12h14q12 0 12 12v260q0 12-12 12H2q-12 0-12-12z"/><path class="ln wide" d="${Array.from({length:13},(s,i)=>`M-12 ${-120+i*20}h-26`).join("")}"/>`))}`},football:{name:"Fu\xDFball",draw:f`<path class="ln thin" d="${Array.from({length:9},(s,i)=>`M${40+i*40} 70v272`).join("")}${Array.from({length:6},(s,i)=>`M30 ${104+i*40}h340`).join("")}"/><path class="ln fat" style="--w:13" d="M30 352V66h340v286"/><path class="ln thin" d="M4 358h392"/>${$(200,252,0,f`<g class="drop" style="transform-origin:0 100px"><g class="wheel"><circle class="body" r="102"/><clipPath id="mc-ball"><circle r="101"/></clipPath><g clip-path="url(#mc-ball)">${[0,72,144,216,288].map(s=>f`<g transform="rotate(${s})"><path class="a1 o" d="M0-78l34-18 12-30H-46l12 30z"/><path class="ln" d="M0-36v-42M34-96l34 12"/></g>`)}<path class="a1 o" d="M0-36l34 25-13 40h-42l-13-40z"/></g><circle class="ln" r="102"/></g></g>`)}`},sport:{name:"Sport",draw:f`${D}${$(200,206,-24,f`<g class="rise"><path class="ln fat" style="--w:20" d="M-166 0h332"/><path class="ln ac wide" d="M-30 0h60"/><path class="a1 o" d="M-112-76q0-10 10-10h18q10 0 10 10V76q0 10-10 10h-18q-10 0-10-10zM74-76q0-10 10-10h18q10 0 10 10V76q0 10-10 10H84q-10 0-10-10z"/><path class="a2 o" d="M-146-52q0-10 10-10h24V62h-24q-10 0-10-10zM146-52q0-10-10-10h-24V62h24q10 0 10-10z"/></g>`)}${[[64,96,-24],[92,60,-24],[336,316,-24],[308,342,-24]].map(([s,i,t],e)=>f`<path class="ln thin run" style="--i:${e+5}" pathLength="1" transform="translate(${s} ${i}) rotate(${t})" d="M-24 0h48"/>`)}`},book:{name:"Lesen und Lernen",draw:f`<path class="a1 o" d="M28 120q96-22 172 20 76-42 172-20v226q-96-20-172 20-76-40-172-20z"/><g class="rise"><path class="body" d="M200 134q-66-40-152-24v216q86-16 152 24z"/><path class="body" d="M200 134q66-40 152-24v216q-86-16-152 24z"/><path class="ln thin" d="M74 146q56-6 100 14M74 178q56-6 100 14M74 210q56-6 100 14M74 242q30-4 60 4M326 146q-56-6-100 14M326 178q-56-6-100 14M326 210q-30-4-60 4"/></g><path class="a2 o on2" d="M284 106h30v92l-15-14-15 14z"/>${V(120,60,.9,6)}${V(204,78,.7,8)}${V(276,46,1.1,9)}`},tools:{name:"Handwerker",draw:f`${D}${$(118,230,-12,L(3,f`<path class="body" d="M-9 0h18v-120h-18z"/><path class="solid o" d="M-44-150q30-24 62-6h30v40H-18q-10-16-26-10z"/>`))}${$(200,230,3,L(4,f`<path class="ln wide" d="M0-10v-112"/><path class="a1 o" d="M-14-122q-8-40-2-70 16-12 32 0 6 30-2 70z"/>`))}${$(280,230,14,L(5,f`<path class="a2 o" d="M-10 0h20v-96q24-12 24-38 0-20-16-30v30l-18 18-18-18v-30q-16 10-16 30 0 26 24 38z"/>`))}
      <g class="drop"><path class="a1 o" d="M48 214h304v150H48z"/><path class="body" d="M36 196h328v44H36z"/><path class="plate" d="M96 226h34v36H96zM270 226h34v36h-34z"/><path class="ln" d="M150 300h100"/></g>`},ticket:{name:"Kino und Veranstaltung",draw:f`${$(214,262,9,L(1,f`<path class="a2 o" d="M-148-58h296v38a20 20 0 0 0 0 40v38h-296v-38a20 20 0 0 0 0-40z"/><path class="ln thin" d="M78-50v100M-120-24h120M-120 0h90"/>`))}${$(186,152,-11,L(4,f`<path class="body" d="M-148-60h296v40a20 20 0 0 0 0 40v40h-296v-40a20 20 0 0 0 0-40z"/><path class="ln" style="stroke-dasharray:7 9" d="M80-54v108"/><path class="ln thin" d="M-24-26h80M-24-4h80M-24 18h50"/><path class="ln wide" d="M108-28v56M122-28v56"/>`))}${$(108,166,-11,f`<path class="a1 star" style="--i:8" d=${oe}/>`,1.3)}`},papers:{name:"Unterlagen",draw:f`<g class="drop"><path class="body" d="M66 34h158l62 62v270H66z"/><path class="ln" d="M224 34v62h62"/></g><path class="ln ac wide run" style="--i:5" pathLength="1" d="M94 146l14 14 24-28"/><path class="ln ac wide run" style="--i:7" pathLength="1" d="M94 212l14 14 24-28"/><path class="ln thin" d="M154 146h98M154 212h98M96 276h110M96 304h80"/><g class="inr">${$(300,262,32,f`<path class="a1 o" d="M-15-120h30V46h-30z"/><path class="body" d="M-15 46h30L0 84z"/><path class="solid" d="M-5 71H5L0 84z"/><path class="plate" d="M-15-120h30v-22q-15-12-30 0z"/><path class="ln" d="M-5-116V42M5-116V42"/>`)}</g>`},graduation:{name:"Abschluss geschafft",draw:f`<g class="drop"><path class="a2 o" d="M100 176v88q100 58 200 0v-88z"/><path class="a1 o" d="M200 62L20 144l180 84 180-84z"/></g><circle class="body" cx="200" cy="144" r="10"/><g class="swing" style="transform-origin:336px 166px"><path class="ln wide" d="M200 144l136 26v70"/><path class="a1 o" d="M324 236h24l8 56h-40z"/></g>${$(186,336,-5,L(6,f`<rect class="body" x="-108" y="-22" width="216" height="44" rx="8"/><ellipse class="plate" cx="108" rx="10" ry="22"/><path class="a1 o" d="M-14-23h28v46h-28z"/>`))}${V(66,70,.9,9)}${V(340,62,.8,10)}`},balloons:{name:"Party",draw:f`${ds(100,134,"a2",0,196)}${ds(300,126,"body",3,204)}${ds(200,92,"a1",5,200)}${pt([[40,246,6],[66,296,5],[336,262,6],[366,222,5],[310,318,5],[106,344,4]],"a1 star",8)}`},teddy:{name:"Kinder",draw:f`${D}<g class="drop"><circle class="a2 o" cx="124" cy="78" r="34"/><circle class="a2 o" cx="276" cy="78" r="34"/><circle class="plate" cx="124" cy="78" r="16"/><circle class="plate" cx="276" cy="78" r="16"/><ellipse class="a2 o" cx="98" cy="258" rx="28" ry="50" transform="rotate(28 98 258)"/><ellipse class="a2 o" cx="302" cy="258" rx="28" ry="50" transform="rotate(-28 302 258)"/><ellipse class="a2 o" cx="200" cy="286" rx="86" ry="80"/><ellipse class="plate" cx="200" cy="296" rx="48" ry="50"/><circle class="a2 o" cx="130" cy="342" r="32"/><circle class="a2 o" cx="270" cy="342" r="32"/><circle class="plate" cx="130" cy="344" r="15"/><circle class="plate" cx="270" cy="344" r="15"/><ellipse class="a2 o" cx="200" cy="140" rx="98" ry="88"/><ellipse class="plate" cx="200" cy="168" rx="42" ry="34"/><path class="solid" d="M184 150h32q0 18-16 20-16-2-16-20z"/><path class="ln" d="M200 170v12M182 184q18 12 36 0"/><circle class="solid" cx="156" cy="128" r="8"/><circle class="solid" cx="244" cy="128" r="8"/></g><g class="up" style="--i:7"><path class="a1 o" d="M200 234l-46-20q-10 22 0 44zM200 234l46-20q10 22 0 44z"/><circle class="a1 o" cx="200" cy="235" r="11"/></g>`},keys:{name:"Haus verlassen",draw:f`<g class="swing" style="transform-origin:150px 62px"><circle class="ln wide" cx="150" cy="84" r="40"/><g transform="translate(168 118) rotate(-20)"><path class="a1 o" fill-rule="evenodd" d="M0 0a46 46 0 0 1 14 90v114h26v24H14v18h20v24h-48V90A46 46 0 0 1 0 0zM0 24a20 20 0 1 0 .1 0z"/></g><g transform="translate(122 118) rotate(22)"><path class="ln" d="M0 0v26"/><path class="body" d="M-52 90L0 28l52 62v84h-104z"/><path class="a2 o" d="M-16 174v-46h32v46z"/></g></g><path class="ln ac wide run" style="--i:6" pathLength="1" d="M292 118h84l-26-26M376 118l-26 26"/>`},sos:{name:"Hilfe",draw:f`<g class="turn"><path class="warn o" fill-rule="evenodd" d="M200 48a152 152 0 1 0 .1 0zM200 128a72 72 0 1 1-.1 0z"/>${[45,135,225,315].map(s=>f`<path class="plate" transform="rotate(${s} 200 200)" d="M170 51q30-6 60 0l-14 79q-16-4-32 0z"/>`)}<path class="ln" d="M200 34q-60 0-100 34M366 200q0-60-34-100M200 366q60 0 100-34M34 200q0 60 34 100"/></g>`},motion:{name:"Bewegung und Kamera",draw:f`${D}<path class="a2 gl" opacity=".55" d="M212 128L390 206v160H160z"/><path class="plate" d="M28 42h24v128H28z"/><path class="ln fat" style="--w:14" d="M52 100h40"/>${$(140,104,20,f`<g class="sway" style="transform-origin:-50px 0"><rect class="body" x="-60" y="-38" width="140" height="76" rx="18"/><path class="solid o" d="M80-28h22v56H80z"/><circle class="warn low" cx="-32" cy="-12" r="7"/></g>`)}<g class="inr"><circle class="solid" cx="300" cy="196" r="21"/><path class="solid" d="M276 226q24-10 46 4l28 40-14 12-22-24-2 34 24 70h-22l-24-58-28 58h-22l32-84v-30l-18 28-16-10z"/></g>`},flood:{name:"Hochwasser",draw:f`<path class="body" d="M96 300V164h208v136z"/><path class="a2 o" d="M68 174L200 62l132 112z"/><path class="a1 o" d="M128 194h50v50h-50zM222 194h50v50h-50z"/><path class="ln" d="M153 194v50M247 194v50"/><g class="rise"><path class="cool o" d="M0 272q34-20 67 0t67 0 66 0 67 0 66 0 67 0v94H0z"/><path class="water" d="M0 310q34-20 67 0t67 0 66 0 67 0 66 0 67 0v56H0z"/><path class="ln" d="M0 310q34-20 67 0t67 0 66 0 67 0 66 0 67 0"/></g><path class="ln wide run" style="--i:6;stroke:var(--af-alert)" pathLength="1" d="M362 220v-90l-22 24M362 130l22 24"/>`},thermo:{name:"Temperatur",draw:f`<path class="body" d="M156 82a44 44 0 0 1 88 0v156a76 76 0 1 1-88 0z"/><path class="a1 fill" d="M184 300V128q0-16 16-16t16 16v172z"/><circle class="a1" cx="200" cy="300" r="50"/><path class="ln" d="M270 90h44M270 124h26M270 158h44M270 192h26M270 226h44"/><path class="ln thin" d="M178 274q-14 14-10 34"/>`},fog:{name:"Nebel",draw:f`<circle class="a2 gl" cx="206" cy="128" r="72"/>${["M70 150h186M296 150h44","M36 194h88M164 194h200","M84 238h232","M40 282h140M220 282h136","M110 326h90M240 326h70"].map((s,i)=>f`<path class="ln fat run" style="--w:11;--i:${i*2};stroke-opacity:${.4+i*.12}" pathLength="1" d=${s}/>`)}`},rainbow:{name:"Regenbogen",draw:f`${["var(--af-alert)","var(--af-accent)","var(--af-good)","var(--af-cold, var(--af-accent))"].map((s,i)=>f`<path class="ln fat run slow" style="--w:21;--i:${i*2};stroke:${s};stroke-linecap:butt" pathLength="1" d="M${46+i*22} 300a${154-i*22} ${154-i*22} 0 0 1 ${308-i*44} 0"/>`)}${$(-20,208,0,f`<g class="up" style="--i:4"><path class="plate" d=${xt}/></g>`,.52)}${$(220,208,0,f`<g class="up" style="--i:9"><path class="plate" d=${xt}/></g>`,.52)}`},fullmoon:{name:"Vollmond",draw:f`<circle class="a2 gl" cx="200" cy="184" r="158" opacity=".4"/><g class="rise"><circle class="a1" cx="200" cy="184" r="122"/><circle class="a2" cx="158" cy="146" r="26"/><circle class="a2" cx="238" cy="124" r="15"/><circle class="a2" cx="254" cy="206" r="32"/><circle class="a2" cx="174" cy="236" r="19"/><circle class="a2" cx="124" cy="200" r="11"/></g>${$(20,220,0,f`<g class="inl"><path class="body" d=${xt}/></g>`,.6)}${$(236,246,0,f`<g class="inr"><path class="body" d=${xt}/></g>`,.42)}${V(46,70,.7,6)}${V(352,60,.9,8)}`},sunrise:{name:"Sonne am Horizont",draw:f`${[-72,-48,-24,0,24,48,72].map((s,i)=>f`<path class="ln ac wide run" style="--i:${Math.abs(i-3)+4}" pathLength="1" transform="rotate(${s} 200 270)" d="M200 138v-44"/>`)}<clipPath id="mc-dawn"><path d="M0 0h400v270H0z"/></clipPath><g clip-path="url(#mc-dawn)"><circle class="a1 rise" cx="200" cy="270" r="100"/></g><path class="ln wide" d="M30 272h340"/><path class="ln wide thin" d="M84 306h232M124 338h152"/>`},solar:{name:"Solarstrom",draw:f`${D}<circle class="a1 rise" cx="304" cy="86" r="42"/>${Array.from({length:8},(s,i)=>f`<path class="ln ac wide run" style="--i:${i}" pathLength="1" transform="rotate(${i*45} 304 86)" d="M304 28V12"/>`)}<path class="ln wide" d="M196 306v58M150 364h92"/><g class="drop"><path class="cool o" d="M104 164h226l-46 146H34z"/><path class="ln" d="M179 164l-62 146M255 164l-54 146M88 212h228M62 260h238"/></g><path class="ln thin run" style="--i:8" pathLength="1" d="M126 184l-18 40"/>`}};var ul=s=>f`<rect class="body" x="50" y="20" width="300" height="360" rx="34"/><path class="ln" d="M50 92h300"/><circle class="ln" cx="300" cy="56" r="13"/><path class="ln thin" d="M84 56h76"/>
  <circle class="well" cx="200" cy="232" r="104"/><clipPath id="mc-drum"><circle cx="200" cy="232" r="88"/></clipPath><g clip-path="url(#mc-drum)">${s}</g>
  <circle class="ln" cx="200" cy="232" r="88"/><circle class="ring" cx="200" cy="232" r="104" pathLength="1" transform="rotate(-90 200 232)"/>`,gl=f`<g class="drum"><path class="a2" d="M100 262q34-42 78-24t62-4 60 20v90H100z"/><path class="mu" d="M100 284q40-26 84-8t116-18v90H100z"/><path class="a1" d="M100 300q52-22 96-2t104-12v70H100z"/></g>`,vl=f`<path class="solid" d="M118 340v-34q0-14 14-18l14-36q4-10 16-10h76q12 0 16 10l14 36q14 4 14 18v34q0 8-8 8h-14q-8 0-8-8v-6h-104v6q0 8-8 8h-14q-8 0-8-8z"/><circle class="a1" cx="146" cy="308" r="8"/><circle class="a1" cx="254" cy="308" r="8"/>`,Id=f`<path class="body" d="M50 362V178L200 60l150 118v184z"/><path class="ln thin" d="M10 362h380"/>`,hs=(s,i,t)=>f`<g class="up" style="--i:${t*2}"><path class=${i} d="M${s-12} 64h24v52q0 14 14 30 8 10 8 26v120h-68V172q0-16 8-26 14-16 14-30z"/><path class="ln" d="M${s-12} 64h24v52q0 14 14 30 8 10 8 26v120h-68V172q0-16 8-26 14-16 14-30zM${s-15} 84h30"/></g>`,Fe={washer:{name:"Waschmaschine",draw:ul(f`<rect class="cool dn" x="100" y="250" width="200" height="120"/>${gl}`)},dryer:{name:"Trockner",draw:ul(f`${gl}${mt(200,212)}`)},dishwasher:{name:"Sp\xFClmaschine",draw:f`<rect class="body" x="60" y="60" width="280" height="310" rx="20"/><path class="ln" d="M60 112h280"/><circle class="a1" cx="306" cy="86" r="8"/><rect class="well" x="84" y="132" width="232" height="150"/>
      ${[122,162,202,242,282].map((s,i)=>f`<g class="up" style="--i:${i}"><ellipse class="${i%2?"a2":"plate"}" cx=${s} cy="236" rx="13" ry="42"/></g>`)}<path class="ln" d="M96 280h208"/>
      <g class="lid"><path class="body" d="M60 296h280l28 48H32z"/><path class="ln thin" d="M150 320h100"/></g>${mt(200,110)}`},coffee:{name:"Kaffee",draw:f`<path class="body" d="M80 170h210v96q0 74-74 74h-62q-74 0-74-74z"/><path class="ln" d="M290 192h22q38 0 38 38t-38 38h-24"/><clipPath id="mc-cup"><path d="M88 178h194v88q0 66-66 66h-62q-66 0-66-66z"/></clipPath><g clip-path="url(#mc-cup)"><rect class="a1 fill" x="80" y="204" width="210" height="140"/></g><path class="ln" d="M56 368h260"/>${mt(186,146)}`},oven:{name:"Ofen",draw:f`<rect class="body" x="50" y="50" width="300" height="320" rx="22"/><path class="ln" d="M50 118h300M100 146h200"/>${[96,148,200].map(s=>f`<circle class="ln" cx=${s} cy="84" r="13"/>`)}<rect class="ln" x="270" y="72" width="54" height="24" rx="5"/>
      <rect class="a2 gl" x="86" y="172" width="228" height="160" rx="12"/><rect class="ln" x="86" y="172" width="228" height="160" rx="12"/><path class="ln thin" d="M86 296h228"/><path class="a1 rise" d="M136 296q-10-60 64-60t64 60z"/>`},garage:{name:"Garage",open:"Die Garage ist zu",draw:f`<path class="body" d="M30 370V158L200 48l170 110v212z"/><rect class="a2" x="80" y="190" width="240" height="180"/>${vl}
      <clipPath id="mc-gar"><path d="M80 190h240v180H80z"/></clipPath><g clip-path="url(#mc-gar)"><g class="gate"><rect class="plate" x="80" y="190" width="240" height="180"/><path class="ln thin" d="M80 226h240M80 262h240M80 298h240M80 334h240M80 369h240"/></g></g><rect class="ln" x="80" y="190" width="240" height="180"/><path class="ln thin" d="M8 370h384"/>`},gate:{name:"Tor",open:"Das Tor ist zu",draw:f`<path class="ln thin" d="M8 350h384"/><g class="slide"><path class="ln" d="M96 170h208M96 326h208M96 170v156M130 170v156M165 170v156M200 170v156M235 170v156M270 170v156M304 170v156"/></g>
      <rect class="body" x="50" y="120" width="40" height="232" rx="4"/><rect class="body" x="310" y="120" width="40" height="232" rx="4"/><circle class="a1" cx="70" cy="104" r="14"/><circle class="a1" cx="330" cy="104" r="14"/>`},window:{name:"Fenster",open:"Alles zu",draw:f`<rect class="a2" x="80" y="50" width="240" height="290" rx="6"/><rect class="ln" x="80" y="50" width="240" height="290" rx="6"/><path class="body" d="M54 340h292v22H54z"/>
      <path class="ln thin air" pathLength="1" d="M210 130h96q30 0 30-24"/><path class="ln thin air" style="--i:1" pathLength="1" d="M196 196h150q28 0 28 26"/><path class="ln thin air" style="--i:2" pathLength="1" d="M210 262h90"/>
      <g class="sash"><rect class="pane" x="88" y="58" width="224" height="274" rx="4"/><path class="ln" d="M200 58v274M88 195h224"/><path class="ln ac" d="M290 176v38"/></g>`},window_rain:{name:"Fenster bei Regen",open:"Alles zu",draw:f`<rect class="cool" x="80" y="50" width="240" height="290" rx="6"/>${jt(9,100,26,80)}${jt(8,112,26,220)}<rect class="ln" x="80" y="50" width="240" height="290" rx="6"/><path class="body" d="M54 340h292v22H54z"/>
      <g class="sash"><rect class="pane" x="88" y="58" width="224" height="274" rx="4"/><path class="ln" d="M200 58v274M88 195h224"/><path class="ln ac" d="M290 176v38"/></g>`},door:{name:"T\xFCr",open:"Die T\xFCr ist zu",draw:f`<path class="ln thin" d="M20 366h360"/><path class="a2 beam" d="M110 366h180l70 26H40z"/><rect class="a2" x="110" y="40" width="180" height="326"/><path class="ln" d="M96 366V28h208v338"/>
      <g class="leaf"><rect class="body" x="110" y="42" width="180" height="324"/><rect class="ln thin" x="138" y="74" width="124" height="108"/><rect class="ln thin" x="138" y="212" width="124" height="120"/><circle class="a1" cx="268" cy="206" r="9"/></g>`},lock:{name:"Schloss",open:"Abgeschlossen",draw:f`<path class="ln wide shackle" d="M128 190v-54a72 72 0 0 1 144 0v54"/><rect class="body" x="84" y="190" width="232" height="176" rx="26"/><circle class="a1" cx="200" cy="262" r="20"/><path class="ln wide ac" d="M200 278v36"/>`},shutter:{name:"Rollladen",open:"Rollladen unten",draw:f`<rect class="night" x="84" y="70" width="232" height="270"/><circle class="a1 rise" cx="250" cy="150" r="26"/><path class="ln thin" d="M200 70v270"/><clipPath id="mc-sh"><path d="M84 70h232v270H84z"/></clipPath><g clip-path="url(#mc-sh)"><g class="blind"><rect class="plate" x="84" y="70" width="232" height="270"/>${Array.from({length:10},(s,i)=>f`<path class="ln thin" d="M84 ${97+i*27}h232"/>`)}</g></g>
      <rect class="ln" x="84" y="70" width="232" height="270"/><rect class="body" x="68" y="40" width="264" height="34" rx="6"/><path class="body" d="M58 340h284v20H58z"/>`},awning:{name:"Markise",open:"Die Markise ist drin",draw:f`${jt(13,44,26,210)}<path class="ln" d="M60 60v306M340 60v306M20 366h360"/><g class="cloth"><path class="body" d="M60 84h280l36 96H24z"/>${[0,1,2].map(s=>f`<path class="a1" d="M${100+s*80} 84h40l${s*10-5} 96h-${50}z"/>`)}<path class="ln" d="M24 180q22 26 44 0t44 0 44 0 44 0 44 0 44 0 44 0 44 0"/></g><rect class="body" x="48" y="62" width="304" height="24" rx="10"/>`},light:{name:"Licht",open:"Das Licht ist aus",draw:f`<circle class="a2 glow" cx="200" cy="250" r="130"/><path class="ln" d="M200 0v124"/><path class="body" d="M120 220q0-96 80-96t80 96z"/><path class="a1 lit" d="M160 220h80a40 40 0 0 1-80 0z"/><g class="lit">${[-60,-30,0,30,60].map(s=>f`<path class="ln ac" d="M200 296v34" transform="rotate(${s} 200 220)"/>`)}</g>`},fridge:{name:"K\xFChlschrank",open:"Der K\xFChlschrank ist zu",draw:f`<rect class="body" x="90" y="24" width="200" height="350" rx="20"/><path class="ln" d="M90 140h200"/><path class="ln ac" d="M262 70v40"/><rect class="cool" x="102" y="152" width="176" height="206" rx="8"/><path class="ln thin" d="M102 220h176M102 290h176"/><rect class="a1" x="124" y="184" width="26" height="36" rx="4"/><circle class="a2" cx="180" cy="206" r="14"/><path class="mu" d="M126 290v-26h62v26z"/>
      <g class="leaf"><rect class="body" x="90" y="142" width="200" height="232" rx="14"/><path class="ln ac" d="M262 170v66"/></g>${[0,1,2].map(s=>f`<path class="ln cold thin air" style="--i:${s}" pathLength="1" d="M300 ${200+s*54}q24-14 40 0t40 0"/>`)}`},heating:{name:"Heizung",draw:f`${[0,1,2,3,4].map(s=>f`<rect class="${s%2?"a2":"body"}" x=${66+s*54} y="170" width="44" height="176" rx="20"/>`)}<path class="ln" d="M50 206h16M334 310h30v56M90 346v22M306 346v22"/>${[118,200,282].map((s,i)=>f`<path class="ln ac st" style="--i:${i}" d="M${s} 142q-18-22 0-46t0-46"/>`)}`},bin:{name:"M\xFClltonne",draw:f`<path class="ln thin" d="M8 366h384"/><g class="roll"><path class="tone" d="M108 126h184l-20 222H128z"/><path class="ln" d="M108 126h184l-20 222H128zM164 160l6 156M200 160v156M236 160l-6 156"/><g class="lidup"><path class="tone" d="M92 98h200q18 0 18 28H92z"/><path class="ln" d="M92 98h200q18 0 18 28H92zM172 98V82h56v16"/></g><circle class="solid" cx="142" cy="348" r="18"/><circle class="solid" cx="258" cy="348" r="18"/></g>`},bins:{name:"Mehrere Tonnen",draw:os(3)},binsack:{name:"Gelber Sack",draw:f`<path class="ln thin" d="M20 366h360"/><g class="drop">${Ui(158,1)}</g><g class="drop" style="animation-delay:.7s">${Ui(316,.6)}</g>`},bintruck:{name:"M\xFCllauto",draw:f`<path class="ln thin" d="M0 366h400"/><g class="drivein"><path class="body" d="M22 330V238q0-10 6-18l34-44q8-10 20-10h36v164z"/><path class="pane" d="M46 236l28-38q4-6 12-6h14v44z"/><path class="a2" d="M126 106h144q12 0 18 10l30 74v140H126z"/><path class="ln" d="M126 106h144q12 0 18 10l30 74v140H126zM166 128v180M206 128v180M246 128v180M272 190h46"/>
      <rect class="a1 low" x="62" y="146" width="30" height="18" rx="6"/>${[78,196,262].map(s=>f`<circle class="solid" cx=${s} cy="334" r="32"/><circle class="a2" cx=${s} cy="334" r="12"/>`)}</g>${rs(358,.36)}`},glass:{name:"Altglas",draw:f`<path class="ln thin" d="M20 366h360"/>${hs(118,"good",0)}${hs(200,"a2",1)}${hs(282,"good",2)}<path class="body" d="M52 226h296l-14 140H66z"/><rect class="well" x="160" y="254" width="80" height="24" rx="12"/><path class="ln thin" d="M64 306h272"/>`},paper:{name:"Altpapier",draw:f`<path class="ln thin" d="M20 366h360"/>${[0,1,2,3,4,5].map(s=>f`<g class="up" style="--i:${s}"><rect class="${s%2?"a2":"plate"}" x=${78+s*7%12} y=${326-s*38} width="236" height="38" rx="6"/><path class="ln" d="M${78+s*7%12} ${364-s*38}h236v-38h-236"/><path class="ln thin" d="M${100+s*7%12} ${345-s*38}h150"/></g>`)}
      <path class="ln ac wide run" style="--i:6" pathLength="1" d="M204 366V134"/><path class="ln ac wide run" style="--i:9" pathLength="1" d="M204 136q-14-18-34-16M204 136q10-22 34-22"/><circle class="a1 star" style="--i:12" cx="204" cy="136" r="9"/>`},bulky:{name:"Sperrm\xFCll",draw:f`<path class="ln thin" d="M0 366h400"/><g class="drop"><path class="a2" d="M50 176q0-34 34-34h152q34 0 34 34v100H50z"/><path class="ln" d="M50 230v-54q0-34 34-34h152q34 0 34 34v54M160 142v98"/><path class="body" d="M24 230q0-22 22-22t22 22v26h184v-26q0-22 22-22t22 22v106H24z"/><path class="ln" d="M68 256v44h184v-44M46 336v28M274 336v28"/></g><g class="drop" style="animation-delay:.7s"><path class="ln" d="M348 364V146M316 364h64"/><path class="a1" d="M326 78h44l22 68h-88z"/></g>`},garden:{name:"Gartenabfall",draw:f`<path class="ln thin" d="M10 366h380"/>${[[132,214,-62],[268,214,62],[152,190,-34],[248,190,34],[178,176,-12],[222,176,14],[200,200,0]].map(([s,i,t],e)=>f`<g transform="translate(${s} ${i}) rotate(${t})"><g class="up" style="--i:${e}"><path class="${e%3===1?"a2":"good"}" d="M0 0q-44-46 0-112q44 66 0 112z"/><path class="ln" d="M0 0q-44-46 0-112q44 66 0 112zM0 6v-88"/></g></g>`)}
      <path class="body" d="M104 206h192l12 140q2 20-20 20H112q-22 0-20-20z"/><path class="ln wide" d="M126 224q8 62 44 0M230 224q36 62 44 0"/><path class="ln thin" d="M118 330h164"/>
      ${[[52,356,72],[350,358,-66]].map(([s,i,t],e)=>f`<g transform="translate(${s} ${i}) rotate(${t})"><g class="up" style="--i:${e+8}"><path class="a1" d="M0 0q-22-22 0-54q22 32 0 54z"/></g></g>`)}`},pill:{name:"Medikament",draw:f`<g class="drop"><path class="body" d="M96 118h150v232q0 16-16 16H112q-16 0-16-16z"/><rect class="a2" x="82" y="64" width="178" height="54" rx="12"/><path class="ln" d="M94 64h154q12 0 12 12v30q0 12-12 12H94q-12 0-12-12V76q0-12 12-12zM118 78v26M150 78v26M182 78v26M214 78v26"/><rect class="plate" x="96" y="176" width="150" height="116"/><path class="ln ac wide" d="M171 200v68M137 234h68"/></g>
      <g class="up" style="--i:6"><g transform="rotate(-28 316 326)"><rect class="a1" x="270" y="306" width="46" height="40" rx="20"/><rect class="plate" x="306" y="306" width="50" height="40" rx="20"/><rect class="ln" x="270" y="306" width="86" height="40" rx="20"/></g></g>`},pet:{name:"Futter",draw:f`<path class="ln thin" d="M20 366h360"/><g class="rise"><path class="a2" d="M200 92c40 0 70 40 66 74-4 30-38 26-66 16-28 10-62 14-66-16-4-34 26-74 66-74z"/><path class="ln" d="M200 92c40 0 70 40 66 74-4 30-38 26-66 16-28 10-62 14-66-16-4-34 26-74 66-74z"/></g>${[[116,92],[166,46],[234,46],[284,92]].map(([s,i],t)=>f`<ellipse class="a1 star" style="--i:${t+3}" cx=${s} cy=${i} rx="18" ry="25"/>`)}
      <path class="mu" d="M92 272q14-40 44-26 26-34 62-10 38-26 64 8 34-10 46 28z"/><path class="body" d="M70 272h260l34 94H36z"/><path class="ln thin" d="M96 326h208"/>`},food:{name:"Essen ist fertig",draw:f`<path class="body" d="M66 186h268v128q0 46-46 46H112q-46 0-46-46z"/><path class="ln wide" d="M66 226H36v36h30M334 226h30v36h-30"/><path class="a2" d="M54 160h292v28H54z"/><path class="ln" d="M54 160h292v28H54z"/><circle class="a1" cx="200" cy="142" r="16"/><path class="ln thin" d="M108 322h184"/>${mt(200,118)}`},bus:{name:"Bus oder Bahn",draw:f`<path class="ln thin" d="M0 366h400"/><g class="roll"><rect class="body" x="42" y="110" width="250" height="222" rx="26"/><rect class="a2" x="42" y="240" width="250" height="34"/>${[62,138,214].map(s=>f`<rect class="pane" x=${s} y="142" width="60" height="74" rx="8"/>`)}<path class="ln" d="M42 240h250M42 274h250"/><circle class="a1" cx="272" cy="300" r="9"/>${[104,230].map(s=>f`<circle class="solid" cx=${s} cy="334" r="32"/><circle class="a2" cx=${s} cy="334" r="12"/>`)}</g>
      <path class="ln" d="M348 366V96"/><circle class="a1" cx="348" cy="70" r="34"/><path class="ln wide" d="M338 88V52M338 70h20M358 88V52"/>`},school:{name:"Schule",draw:f`<path class="ln thin" d="M20 366h360"/><g class="drop"><path class="ln wide" d="M160 90V62q0-20 20-20h40q20 0 20 20v28"/><path class="body" d="M84 366V148q0-60 60-60h112q60 0 60 60v218z"/><path class="a2" d="M84 206V148q0-60 60-60h112q60 0 60 60v58q-116 44-232 0z"/><path class="ln" d="M84 206V148q0-60 60-60h112q60 0 60 60v58q-116 44-232 0z"/><rect class="plate" x="116" y="262" width="168" height="78" rx="12"/><path class="ln" d="M116 290h168"/><rect class="a1" x="184" y="206" width="32" height="40" rx="7"/></g>`},mail:{name:"Brief",draw:f`<clipPath id="mc-mail"><path d="M0 0h400v182H0z"/></clipPath><g clip-path="url(#mc-mail)"><g class="post"><rect class="plate" x="116" y="70" width="168" height="124" rx="6"/><path class="ln" d="M116 76l84 62 84-62"/><rect class="ln" x="116" y="70" width="168" height="124" rx="6"/></g></g>
      <path class="body" d="M70 176h260v150q0 14-14 14H84q-14 0-14-14z"/><path class="ln" d="M104 182h192"/><path class="ln thin" d="M130 250h140M130 284h90"/><path class="ln" d="M200 340v44"/><g class="flag"><path class="ln ac" d="M330 250v-88"/><path class="a1" d="M330 162h44v32h-44z"/></g>`},parcel:{name:"Paket",draw:f`<path class="ln thin" d="M20 352h360"/><g class="drop"><path class="body" d="M70 160l130-54 130 54v136l-130 56-130-56z"/><path class="ln" d="M70 160l130 56 130-56M200 216v136"/><path class="a1" d="M124 137l130 55v50l-26-14-14 20v-40L98 149z" opacity=".9"/></g>`},home:{name:"Zuhause",draw:f`${Id}<path class="ln" d="M282 122V74h34v75"/><rect class="a2 on1" x="92" y="196" width="62" height="62"/><rect class="ln" x="92" y="196" width="62" height="62"/><rect class="a2 on2" x="246" y="196" width="62" height="62"/><rect class="ln" x="246" y="196" width="62" height="62"/><path class="a1 on3" d="M168 362V240h64v122z"/><path class="ln" d="M168 362V240h64v122"/>`},car:{name:"Auto l\xE4dt",draw:f`<g transform="translate(-36 0)">${vl}</g><path class="ln thin" d="M10 350h380"/><rect class="body" x="306" y="150" width="62" height="200" rx="14"/><rect class="ln" x="320" y="170" width="34" height="26" rx="4"/><path class="ln ac wide run" pathLength="1" d="M306 270q-28 0-28 28t-30 26"/><path class="a1 lit" d="M344 218l-22 34h14l-6 26 24-36h-14z"/>`},battery:{name:"Batterie leer",draw:f`<rect class="body" x="110" y="70" width="180" height="300" rx="30"/><rect class="ln" x="162" y="40" width="76" height="30" rx="8"/><clipPath id="mc-bat"><rect x="124" y="84" width="152" height="272" rx="18"/></clipPath><g clip-path="url(#mc-bat)"><rect class="a2 ebb" x="124" y="84" width="152" height="272"/></g><rect class="warn low" x="124" y="306" width="152" height="50" rx="16"/>`},plant:{name:"Pflanze",draw:f`<path class="body" d="M120 262h160l-20 108H140z"/><path class="ln" d="M108 236h184v28H108z"/><g class="sway"><path class="ln" d="M200 236V96"/><path class="good" d="M200 190q-76 4-92-66 82-6 92 66zM200 150q74 2 88-64-78-6-88 64zM200 104q-34-26-8-72 38 32 8 72z"/></g>${[0,1,2].map(s=>f`<path class="water dripin" style="--i:${s}" d="M${318+s*22} ${196-s*22}q-15 22 0 30 15-8 0-30z"/>`)}`},leak:{name:"Wasser",draw:f`<path class="body" d="M40 76h150q58 0 58 58v24h-56v-20q0-12-12-12H40z"/><path class="ln" d="M178 158h84v18h-84z"/><path class="water drip" d="M220 196q-26 40 0 54 26-14 0-54z"/><ellipse class="cool pool" cx="220" cy="336" rx="130" ry="26"/><ellipse class="ln cold thin wave" cx="220" cy="336" rx="80" ry="15"/><ellipse class="ln cold thin wave" style="--i:1" cx="220" cy="336" rx="130" ry="26"/>`},smoke:{name:"Rauch",draw:f`<path class="body" d="M90 40h220v30q0 34-34 34H124q-34 0-34-34z"/><path class="ln thin" d="M124 72h152"/><circle class="warn low" cx="200" cy="88" r="9"/>${[-52,0,52].map((s,i)=>f`<path class="ln wide st" style="--i:${i}" d="M${200+s} 362q-40-38 0-76t0-76 0-56"/>`)}`},storm:{name:"Sturm",draw:f`<path class="ln wide run" pathLength="1" d="M20 150h218a52 52 0 1 0-50-66"/><path class="ln wide run" style="--i:1" pathLength="1" d="M60 206h266a46 46 0 1 1-44 60"/><path class="ln wide run" style="--i:2" pathLength="1" d="M20 262h170a44 44 0 1 1-42 58"/>`},thunder:{name:"Gewitter",draw:f`<path class="body" d=${xt}/><path class="a1 bolt" d="M214 196l-62 92h42l-20 78 78-106h-46l28-64z"/>`},rain:{name:"Regen",draw:f`<path class="body" d=${xt}/>${jt(8,96,28,246)}`},snow:{name:"Schnee und Frost",draw:f`<g class="turn">${[0,60,120].map(s=>f`<path class="ln wide" transform="rotate(${s} 200 200)" d="M200 50v300M168 82l32 30 32-30M168 318l32-30 32 30"/>`)}</g><circle class="a1" cx="200" cy="200" r="14"/>`},sun:{name:"Sonne",draw:f`<circle class="a1 rise" cx="200" cy="200" r="74"/><g class="turn">${Array.from({length:12},(s,i)=>f`<path class="ln wide" transform="rotate(${i*30} 200 200)" d="M200 92V${i%2?62:44}"/>`)}</g>`},moon:{name:"Nacht",draw:f`<path class="a1 rise" d="M286 262A132 132 0 0 1 140 82a132 132 0 1 0 146 180z"/>${[[276,92,8],[330,156,5],[240,150,4],[312,44,4]].map(([s,i,t],e)=>f`<circle class="solid star" style="--i:${e}" cx=${s} cy=${i} r=${t}/>`)}`},power:{name:"Strom",draw:f`<circle class="well" cx="200" cy="200" r="150"/><circle class="ring" cx="200" cy="200" r="150" pathLength="1" transform="rotate(-90 200 200)"/><path class="a1 bolt" d="M216 92L128 226h60l-20 92 104-138h-62l24-88z"/>`},calendar:{name:"Termin",draw:f`<rect class="body" x="64" y="80" width="272" height="280" rx="24"/><path class="ln" d="M64 150h272M128 54v50M272 54v50"/>${Array.from({length:11},(s,i)=>f`<circle class="mu" cx=${116+i%4*56} cy=${196+Math.floor(i/4)*54} r="9"/>`)}<circle class="ring" cx="228" cy="250" r="30" pathLength="1" transform="rotate(-90 228 250)"/>`},timer:{name:"Timer",draw:f`<circle class="body" cx="200" cy="220" r="140"/><path class="ln" d="M200 80V46M168 42h64M302 118l24-24"/>${Array.from({length:12},(s,i)=>f`<path class="ln thin" transform="rotate(${i*30} 200 220)" d="M200 96v${i%3?10:20}"/>`)}<circle class="ring" cx="200" cy="220" r="140" pathLength="1" transform="rotate(-90 200 220)"/><path class="ln ac wide hand" d="M200 220v-92"/><circle class="a1" cx="200" cy="220" r="12"/>`},message:{name:"Nachricht",draw:f`<path class="body bub" d="M90 70h220q40 0 40 40v130q0 40-40 40H190l-70 66v-66H90q-40 0-40-40V110q0-40 40-40z"/><path class="ln ac wide run" pathLength="1" d="M104 134h192"/><path class="ln wide thin run" style="--i:1" pathLength="1" d="M104 176h192"/><path class="ln wide thin run" style="--i:2" pathLength="1" d="M104 218h112"/>`},bell:{name:"Klingel",draw:f`<g class="swing"><path class="ln" d="M200 48v26"/><path class="body" d="M92 292q34-32 34-96 0-122 74-122t74 122q0 64 34 96z"/><path class="a1" d="M166 310h68a34 34 0 0 1-68 0z"/></g>${[1,-1].map(s=>f`<g transform="translate(200 0) scale(${s} 1)"><path class="ln ac wide wave" d="M126 110q24 40 0 84"/><path class="ln ac thin wide wave" style="--i:1" d="M154 86q38 66 0 132"/></g>`)}`},robot:{name:"Saugroboter",draw:f`<path class="ln thin" d="M10 330h380"/><path class="body" d="M300 330V200q0-20 20-20h36v150z"/><circle class="a1 lit" cx="330" cy="212" r="7"/><g class="roll"><path class="body" d="M70 318q0-66 100-66t100 66z"/><path class="ln" d="M110 268q60-18 120 0"/><circle class="a1" cx="170" cy="284" r="9"/><path class="solid" d="M96 318h30v12H96zM214 318h30v12h-30z"/></g>`},printer:{name:"3D-Druck",draw:f`<rect class="ln" x="60" y="50" width="280" height="310" rx="16"/><path class="ln thin" d="M60 110h280"/><rect class="body" x="100" y="320" width="200" height="18" rx="4"/><g class="build"><path class="a1" d="M150 320v-50h100v50z"/><path class="a2" d="M160 270v-46h80v46z"/><path class="a1" d="M172 224q0-46 28-60 28 14 28 60z"/></g><g class="nozzle"><path class="body" d="M176 92h48v36l-16 20h-16l-16-20z"/></g>`},cake:{name:"Geburtstag",draw:f`<path class="body" d="M70 360V268q0-26 26-26h208q26 0 26 26v92z"/><path class="ln" d="M70 292q22 26 44 0t43 0 43 0 43 0 43 0 44 0M36 360h328"/>${ji(136,156,0)}${ji(200,138,1)}${ji(264,156,2)}`},heart:{name:"Herz",draw:f`<path class="a2" d="M200 340Q52 236 52 148q0-74 72-78 50 0 76 52 26-52 76-52 72 4 72 78 0 88-148 192z" transform="translate(16 12)"/><path class="ln wide run slow" pathLength="1" d="M200 340Q52 236 52 148q0-74 72-78 50 0 76 52 26-52 76-52 72 4 72 78 0 88-148 192z"/>`},tree:{name:"Weihnachten",draw:f`<path class="body" d="M200 60l84 106h-40l66 84h-44l70 88H64l70-88H90l66-84h-40z"/><path class="ln" d="M178 338v36h44v-36"/><path class="a1 rise" d="M200 22l12 26 28 3-21 19 6 28-25-15-25 15 6-28-21-19 28-3z"/>${[[172,150],[226,182],[160,224],[236,262],[184,290],[130,312],[274,314]].map(([s,i],t)=>f`<circle class="a1 star" style="--i:${t}" cx=${s} cy=${i} r="8"/>`)}`},star:{name:"Besonderer Tag",draw:f`<g class="turn">${Array.from({length:12},(s,i)=>f`<path class="${i%2?"ln ac":"ln"} wide burst" style="--i:${i%3}" pathLength="1" transform="rotate(${i*30} 200 200)" d="M200 128V${i%2?72:36}"/>`)}</g><circle class="a1 rise" cx="200" cy="200" r="30"/>`},shield:{name:"Alarmanlage",draw:f`<path class="body" d="M200 34l136 50v104q0 118-136 178Q64 306 64 188V84z"/><path class="ln wide" d="M200 130v92"/><circle class="solid low" cx="200" cy="266" r="12"/>`},warning:{name:"Warnung",draw:f`<path class="ln wide run slow" pathLength="1" d="M200 60l158 274q8 16-10 16H52q-18 0-10-16z"/><path class="ln wide" d="M200 156v96"/><circle class="solid low" cx="200" cy="298" r="11"/>`},check:{name:"Haken",draw:f`<circle class="well" cx="200" cy="200" r="150"/><circle class="ring" cx="200" cy="200" r="150" pathLength="1" transform="rotate(-90 200 200)"/><path class="ln ac wide run" style="--i:3" pathLength="1" d="M130 206l48 48 92-104"/>`},...pl,...fl},bl=s=>!!s&&s in Fe,ps=(s,i,t=[],e=[])=>bl(s)?p`<svg class="mart" data-m=${s} viewBox="0 0 400 400" style=${t.length?`--tone:${t[0]};${t.slice(0,3).map((a,n)=>`--t${n+1}:${a}`).join(";")}`:""} aria-hidden="true">${s==="bins"&&t.length>1?os(Math.min(3,t.length),e):Fe[s].draw}</svg>`:p`<div class="mart own" aria-hidden="true"><svg viewBox="0 0 400 400"><circle class="well" cx="200" cy="200" r="150"/><circle class="ring" cx="200" cy="200" r="150" pathLength="1" transform="rotate(-90 200 200)"/></svg>${Z(i??"info")}</div>`,Bd=[["binbio",/bio|gft|kompost|compost/i],["binpaper",/papier|paper/i],["binpack",/gelb|yellow|jaune|geel|gele|wertstoff|verpackung|recycl|plasti|pmd/i],["binrest",/rest/i]],ms=s=>{let i=s.flatMap(a=>a.split(/\s*(?:[,;/+&\n]|\b(?:und|and|et|en)\b)\s*/i)).filter(a=>Object.keys(Bs).some(n=>a.toLowerCase().includes(n))),t=new Map(i.map(a=>[Ns(a),a])),e=[...t.values()].map(a=>Ws.test(a));return{motif:t.size>1?"bins":e[0]?"binsack":i[0]?Oe(Bd,i[0]):void 0,tones:[...t.keys()],sacks:e}},Nd={awning:"awning",shutter:"shutter",blind:"shutter",curtain:"shutter",garage:"garage",gate:"gate",garage_door:"garage",window:"window",door:"door",moisture:"leak",smoke:"smoke",gas:"smoke",battery:"battery",lock:"lock"},Wd=/alles (gute|liebe)\b(?!.*jahr)|gefeliciteerd/i,Vd={hearts:"heart",snow:"snow",christmas:"tree",fireworks:"fireworks",balloons:"balloons",petals:"bouquet"},Oe=(s,i)=>i?s.find(([,t])=>t.test(i))?.[0]:void 0,yl=s=>[s.entity,...[s.data?.entity_id??[]].flat()].filter(i=>typeof i=="string"),Kd=(s=[])=>s.flatMap(i=>[i.entity,...i.entities??[]].filter(t=>!!t)),wl=(s,i)=>{if(s.art==="icon")return;if(bl(s.art))return s.art;let t=n=>Nd[String(i?.states[n]?.attributes.device_class??"")]??(n.startsWith("lock.")?"lock":void 0),a=(s.answers??[]).flatMap(yl).filter(n=>n.startsWith("cover.")).map(t).find(Boolean)??Oe(Ke,s.title??"")??Oe(Fs,s.icon??"")??(s.entity?t(s.entity)??Oe(Ke,`${i?.states[s.entity]?.attributes.friendly_name??""}`):void 0)??Oe(Ke,s.message??"")??(Wd.test(s.title??"")?"cake":s.kind==="effect"?Vd[s.effect??""]??"star":s.kind==="alarm"?"warning":void 0);return a==="window"&&(s.icon==="rain"||/regnet|regen|\brain|pluie|pleut|regent/i.test(s.title??""))?"window_rain":a},jd={cover:s=>s==="closed",light:s=>s==="off",lock:s=>s==="locked",binary_sensor:s=>s==="off"},Ud={window:/^(window|opening)$/,window_rain:/^(window|opening)$/,door:/^(door|opening)$/,fridge:/^(door|opening)$/,garage:/^(garage_door|garage|opening|door)$/,gate:/^(gate|opening|door|garage_door)$/,lock:/^lock$/},Gd={garage:/^garage$/,gate:/^gate$/,awning:/^awning$/,shutter:/^(shutter|blind|curtain|shade)$/,door:/^door$/,window:/^window$/},xl=(s,i,t)=>{if(!i||!Fe[i]?.open)return[];let e=n=>{let r=t?.states[n];if(!r)return!1;let o=String(r.attributes.device_class??"");return n.startsWith("cover.")?!!Gd[i]?.test(o):n.startsWith("binary_sensor.")?!!Ud[i]?.test(o):n.startsWith("light.")&&i==="light"||n.startsWith("lock.")&&i==="lock"},a=[...(s.answers??[]).flatMap(n=>yl(n)),...Kd(s.show_if),s.entity,...s.entities??[]];return[...new Set(a.filter(n=>!!n))].filter(e)},fs=(s,i)=>s.some(t=>!jd[t.split(".")[0]]?.(i?.states[t]?.state??"")),kl=q`
  .mart {
    display: block;
    width: 100%;
    overflow: visible;
    --p: color-mix(in srgb, var(--af-ink) 7%, var(--af-bg));
  }
  .mart .body {
    fill: color-mix(in srgb, var(--af-ink) 4%, var(--af-bg));
    stroke: var(--af-ink);
    stroke-width: 3;
    stroke-linejoin: round;
  }
  .mart :is(.ln, .ring) {
    fill: none;
    stroke: var(--af-ink);
    stroke-width: 3;
    stroke-linecap: round;
    stroke-linejoin: round;
  }
  .mart .wide {
    stroke-width: 8;
  }
  .mart .thin {
    stroke-opacity: 0.42;
  }
  .mart .ac,
  .mart .ring {
    stroke: var(--af-accent);
  }
  .mart .ring {
    stroke-width: 9;
  }
  .mart .cold {
    stroke: var(--af-cold, var(--af-accent));
  }
  .mart .cool {
    fill: color-mix(in srgb, var(--af-cold, var(--af-accent)) 34%, var(--af-bg));
  }
  .mart .wet {
    stroke-width: 5;
  }
  .mart .water {
    fill: color-mix(in srgb, var(--af-cold, var(--af-accent)) 80%, var(--af-bg));
  }
  .mart .well {
    fill: color-mix(in srgb, var(--af-ink) 7%, transparent);
  }
  .mart .plate {
    fill: var(--p);
    stroke: var(--af-ink);
    stroke-width: 2;
  }
  .mart .pane {
    fill: color-mix(in srgb, var(--af-bg) 55%, transparent);
    stroke: var(--af-ink);
    stroke-width: 3;
  }
  .mart .a1 {
    fill: var(--af-accent);
  }
  .mart .a2 {
    fill: color-mix(in srgb, var(--af-accent) 38%, var(--af-bg));
  }
  .mart .mu {
    fill: color-mix(in srgb, var(--af-ink) 42%, var(--af-bg));
  }
  .mart .solid {
    fill: color-mix(in srgb, var(--af-ink) 78%, var(--af-bg));
  }
  .mart .night {
    fill: color-mix(in srgb, var(--af-ink) 14%, var(--af-bg));
  }
  .mart .good {
    fill: color-mix(in srgb, var(--af-good) 62%, var(--af-bg));
    stroke: var(--af-ink);
    stroke-width: 3;
  }
  .mart .warn {
    fill: var(--af-alert);
  }
  .mart .tone {
    fill: var(--tone, color-mix(in srgb, var(--af-accent) 38%, var(--af-bg)));
  }
  /* Mehrere Tonnen: ohne bekannte Farben braun, blau, grau */
  .mart[data-m="bins"] {
    --t1: #7a5532;
    --t2: #2f6fb8;
    --t3: #4a4e54;
  }
  .mart[data-m="binsack"] {
    --tone: #f0c419;
  }
  .mart[data-m="binpack"] {
    --tone: #f0c419;
  }
  .mart[data-m="binbio"] {
    --tone: #7a5532;
  }
  .mart[data-m="binpaper"] {
    --tone: #2f6fb8;
  }
  .mart[data-m="binrest"] {
    --tone: #4a4e54;
  }
  .mart[data-m^="bin"] .tone {
    filter: var(--af-bin-filter, none);
  }
  /* Fläche mit Umriss; dicke Linie */
  .mart .o {
    stroke: var(--af-ink);
    stroke-width: 3;
    stroke-linejoin: round;
  }
  .mart .fat {
    stroke-width: var(--w, 20);
  }
  .mart .flap {
    transform-origin: 306px 120px;
    transform: rotate(104deg);
    animation: ma-shut 1.1s 0.3s cubic-bezier(0.34, 1.3, 0.64, 1) backwards;
  }
  .mart.own {
    position: relative;
    display: grid;
    place-items: center;
  }
  .mart.own > * {
    grid-area: 1 / 1;
  }
  .mart.own > svg:first-child {
    width: 100%;
  }
  .mart.own .ic {
    font-size: var(--own, 120px);
    color: var(--af-ink);
  }

  /* Offen und zu: der Übergang gehört dem echten Zustand, nicht der Uhr */
  .mart :is(.gate, .slide, .sash, .leaf, .blind, .cloth, .shackle, .glow, .lit, .air) {
    transition: transform 1.8s cubic-bezier(0.45, 0, 0.2, 1), opacity 0.8s;
  }
  .mart .gate {
    transform: translateY(-152px);
  }
  .mart .slide {
    transform: translateX(-120px);
  }
  .mart .sash {
    transform-origin: 88px 195px;
    transform: scaleX(0.46) skewY(-9deg);
  }
  .mart .leaf {
    transform-origin: 110px 200px;
    transform: scaleX(0.42) skewY(7deg);
  }
  .mart[data-m="fridge"] .leaf {
    transform-origin: 90px 200px;
    transform: scaleX(-0.32) skewY(9deg);
  }
  .mart .blind {
    transform: translateY(-228px);
  }
  .mart .shackle {
    transform-origin: 272px 190px;
    transform: translateY(-26px) rotate(14deg);
  }
  .done .mart :is(.gate, .slide, .sash, .leaf, .blind, .shackle) {
    transform: none;
  }
  .done .mart .cloth {
    transform: scaleY(0.04);
  }
  .mart .cloth {
    transform-origin: 200px 84px;
  }
  .done .mart :is(.glow, .lit, .air, .beam) {
    opacity: 0;
  }

  /* Einmalige Bewegungen: alle enden im gezeichneten Bild */
  .mart .ring,
  .mart .run,
  .mart .burst,
  .mart .air {
    stroke-dasharray: 1;
    animation: ma-draw 1.5s calc(0.35s + var(--i, 0) * 0.16s) cubic-bezier(0.16, 1, 0.3, 1) backwards;
  }
  .mart .slow {
    animation-duration: 2.4s;
  }
  .mart .drum {
    transform-origin: 200px 232px;
    animation: ma-spin 3s cubic-bezier(0.12, 0.6, 0.2, 1) backwards;
  }
  .mart[data-m="washer"] .ring,
  .mart[data-m="dryer"] .ring {
    animation-delay: 1.1s;
    animation-duration: 1.8s;
  }
  .mart .dn {
    transform: translateY(130px);
    animation: ma-sink 1.6s 1s ease-in-out backwards;
  }
  .mart .st {
    animation: ma-steam 1.9s calc(0.4s + var(--i) * 0.45s) ease-in-out 5 alternate backwards;
  }
  .mart .dr {
    animation: ma-rain 1.1s calc(var(--i) * 0.13s) linear 9 backwards;
  }
  .mart .fill,
  .mart .build {
    transform-box: fill-box;
    transform-origin: 50% 100%;
    animation: ma-grow 2.4s 0.4s cubic-bezier(0.3, 0, 0.2, 1) backwards;
  }
  .mart .up,
  .mart .rise,
  .mart .star,
  .mart .bub {
    transform-box: fill-box;
    transform-origin: 50% 70%;
    animation: ma-rise 0.9s calc(0.35s + var(--i, 0) * 0.12s) cubic-bezier(0.16, 1, 0.3, 1) backwards;
  }
  .mart .lid {
    transform-origin: 200px 296px;
    animation: ma-lid 1.4s 0.2s cubic-bezier(0.3, 0, 0.2, 1) backwards;
  }
  .mart .gl {
    animation: ma-glow 2.6s 0.3s ease-in-out backwards;
  }
  .mart .roll {
    animation: ma-roll 1.8s 0.1s cubic-bezier(0.16, 1, 0.3, 1) backwards;
  }
  .mart .lidup {
    transform-origin: 300px 120px;
    animation: ma-lidup 1.1s 1.4s ease-in-out backwards;
  }
  .mart .row .roll {
    animation-delay: calc(0.1s + var(--i) * 0.32s);
  }
  .mart .row .lidup,
  .mart[data-m="bintruck"] .lidup {
    transform-box: fill-box;
    transform-origin: 100% 100%;
    animation-delay: calc(1.5s + var(--i, 2) * 0.32s);
  }
  .mart .drivein {
    animation: ma-drive 2.2s 0.1s cubic-bezier(0.16, 1, 0.3, 1) backwards;
  }
  .mart .post {
    transform: translateY(34px);
    animation: ma-post 1.5s 0.4s cubic-bezier(0.4, 0, 0.2, 1) backwards;
  }
  .mart .flag {
    transform-origin: 330px 250px;
    animation: ma-flag 0.8s 1.6s cubic-bezier(0.34, 1.4, 0.64, 1) backwards;
  }
  .mart .drop {
    transform-origin: 200px 352px;
    animation: ma-drop 0.9s 0.25s cubic-bezier(0.3, 0, 0.3, 1) backwards;
  }
  .mart :is(.on1, .on2, .on3) {
    animation: ma-on 0.7s 0.6s ease backwards;
  }
  .mart .on2 {
    animation-delay: 1s;
  }
  .mart .on3 {
    animation-delay: 1.5s;
  }
  .mart .ebb {
    transform: translateY(230px);
    animation: ma-ebb 1.9s 0.3s cubic-bezier(0.4, 0, 0.2, 1) backwards;
  }
  .mart .low {
    animation: ma-blink 1.1s 1.6s ease-in-out 3;
  }
  .mart .sway {
    transform-origin: 200px 236px;
    animation: ma-sway 2.6s 0.3s cubic-bezier(0.3, 0, 0.2, 1) backwards;
  }
  .mart .dripin {
    animation: ma-dripin 0.9s calc(0.2s + var(--i) * 0.25s) ease-in backwards;
  }
  .mart .drip {
    animation: ma-drip 1.5s 0.3s ease-in 6;
  }
  .mart .pool {
    transform-box: fill-box;
    transform-origin: center;
    animation: ma-pool 4s 0.6s ease-out backwards;
  }
  .mart .wave {
    transform-box: fill-box;
    transform-origin: center;
    animation: ma-wave 1.6s calc(0.4s + var(--i, 0) * 0.3s) ease-out 4;
  }
  .mart .bolt {
    animation: ma-bolt 1.5s 0.5s linear backwards;
  }
  .mart .turn {
    transform-origin: 200px 200px;
    animation: ma-turn 2.6s cubic-bezier(0.16, 1, 0.3, 1) backwards;
  }
  .mart .hand {
    transform-origin: 200px 220px;
    animation: ma-hand 1.9s 0.3s cubic-bezier(0.4, 0, 0.2, 1) backwards;
  }
  .mart .swing {
    transform-origin: 200px 48px;
    animation: ma-swing 2.4s 0.2s ease-in-out;
  }
  .mart .inl {
    animation: ma-inl 1.1s 0.3s cubic-bezier(0.3, 1.25, 0.5, 1) backwards;
  }
  .mart .inr {
    animation: ma-inr 1.1s 0.3s cubic-bezier(0.3, 1.25, 0.5, 1) backwards;
  }
  .mart .pop {
    transform-box: fill-box;
    transform-origin: center;
    animation: ma-lit 0.8s calc(0.4s + var(--i, 0) * 0.12s) cubic-bezier(0.3, 1.3, 0.5, 1) backwards;
  }
  .mart .wheel {
    transform-box: fill-box;
    transform-origin: center;
    animation: ma-wheel 1.8s 0.1s cubic-bezier(0.16, 1, 0.3, 1) backwards;
  }
  .mart .nip {
    transform: rotate(var(--r));
    animation: ma-nip 0.7s 0.5s ease-in-out 3;
  }
  .mart .float {
    animation: ma-float 3.4s 0.3s ease-in-out 3;
  }
  .mart .flut {
    transform-origin: 92px 140px;
    animation: ma-flut 1.7s 0.2s ease-in-out 5;
  }
  .mart .nozzle {
    animation: ma-nozzle 2.4s 0.4s ease-in-out backwards;
  }
  .mart .fl {
    transform-box: fill-box;
    transform-origin: 50% 100%;
    animation: ma-lit 0.5s calc(0.7s + var(--i) * 0.2s) cubic-bezier(0.16, 1, 0.3, 1) backwards, ma-flick 2.4s calc(1.4s + var(--i) * 0.3s) ease-in-out 12 alternate;
  }
  @keyframes ma-draw {
    from {
      stroke-dashoffset: 1;
      opacity: 0;
    }
    1% {
      opacity: 1;
    }
  }
  @keyframes ma-spin {
    from {
      transform: rotate(-900deg);
    }
  }
  @keyframes ma-sink {
    from {
      transform: none;
    }
  }
  @keyframes ma-steam {
    from {
      opacity: 0.08;
      transform: translateY(20px);
    }
  }
  @keyframes ma-rain {
    from {
      opacity: 0;
      transform: translate(12px, -40px);
    }
    40% {
      opacity: 1;
    }
  }
  @keyframes ma-grow {
    from {
      transform: scaleY(0);
    }
  }
  @keyframes ma-rise {
    from {
      opacity: 0;
      transform: translateY(26px) scale(0.86);
    }
  }
  @keyframes ma-lid {
    from {
      transform: scaleY(-1.6);
    }
  }
  @keyframes ma-glow {
    from {
      opacity: 0;
    }
  }
  @keyframes ma-roll {
    from {
      opacity: 0;
      transform: translateX(-170px);
    }
  }
  @keyframes ma-drive {
    from {
      opacity: 0;
      transform: translateX(260px);
    }
  }
  @keyframes ma-lidup {
    50% {
      transform: rotate(22deg);
    }
  }
  @keyframes ma-post {
    from {
      transform: translateY(-90px);
      opacity: 0;
    }
  }
  @keyframes ma-flag {
    from {
      transform: rotate(90deg);
    }
  }
  @keyframes ma-drop {
    0% {
      opacity: 0;
      transform: translateY(-150px);
    }
    62% {
      opacity: 1;
      transform: none;
    }
    76% {
      transform: scaleY(0.95) scaleX(1.02);
    }
    100% {
      transform: none;
    }
  }
  @keyframes ma-on {
    from {
      opacity: 0;
    }
  }
  @keyframes ma-ebb {
    from {
      transform: none;
    }
  }
  @keyframes ma-blink {
    50% {
      opacity: 0.2;
    }
  }
  @keyframes ma-sway {
    from {
      transform: rotate(22deg) scaleY(0.84);
    }
  }
  @keyframes ma-dripin {
    from {
      opacity: 0;
      transform: translateY(-50px);
    }
  }
  @keyframes ma-drip {
    0% {
      opacity: 0;
      transform: translateY(-14px);
    }
    25% {
      opacity: 1;
      transform: none;
    }
    100% {
      opacity: 0.4;
      transform: translateY(96px);
    }
  }
  @keyframes ma-pool {
    from {
      transform: scale(0.1);
    }
  }
  @keyframes ma-wave {
    from {
      opacity: 0;
      transform: scale(0.8);
    }
    50% {
      opacity: 1;
    }
  }
  @keyframes ma-bolt {
    0%,
    12%,
    24% {
      opacity: 0;
    }
    6%,
    30% {
      opacity: 1;
    }
  }
  @keyframes ma-turn {
    from {
      transform: rotate(-70deg) scale(0.86);
      opacity: 0;
    }
  }
  @keyframes ma-hand {
    from {
      transform: rotate(-330deg);
    }
  }
  @keyframes ma-swing {
    15% {
      transform: rotate(9deg);
    }
    35% {
      transform: rotate(-8deg);
    }
    55% {
      transform: rotate(5deg);
    }
    75% {
      transform: rotate(-2.5deg);
    }
  }
  @keyframes ma-nozzle {
    0%,
    40%,
    80% {
      transform: translateX(-60px);
    }
    20%,
    60% {
      transform: translateX(60px);
    }
  }
  @keyframes ma-shut {
    from {
      transform: none;
    }
  }
  @keyframes ma-inl {
    from {
      opacity: 0;
      transform: translateX(-110px) rotate(-6deg);
    }
  }
  @keyframes ma-inr {
    from {
      opacity: 0;
      transform: translateX(110px) rotate(6deg);
    }
  }
  @keyframes ma-wheel {
    from {
      transform: rotate(-280deg);
    }
  }
  @keyframes ma-nip {
    50% {
      transform: rotate(calc(var(--r) * 0.2));
    }
  }
  @keyframes ma-arm {
    from {
      transform: rotate(-32deg);
    }
  }
  @keyframes ma-float {
    50% {
      transform: translateY(-12px) rotate(-1.5deg);
    }
  }
  @keyframes ma-flut {
    30% {
      transform: skewY(-3deg) scaleX(0.985);
    }
    70% {
      transform: skewY(2.5deg);
    }
  }
  @keyframes ma-lit {
    from {
      transform: scale(0);
    }
  }
  @keyframes ma-flick {
    to {
      transform: scale(1.07, 0.93) skewX(4deg);
    }
  }
`;var $l=(s,i,t)=>{let e=s.info_layout;return s.kind==="info"?e??(t?"card":"stage"):e==="card"||e==="headline"||t&&!e?"classic":s.kind==="alarm"&&(e==="urgent"||!e&&!s.camera&&i!=="bell")?"urgent":"stage"},Ml=s=>Math.min(30,12+Math.max(0,s.length-80)/12),zl=s=>["axis","enso"].includes(bn[s]??""),Yd=new Set(["nachtwache","eink"]),Xd=s=>{let i=Qs(s);if(!i)return"#9f2a1c";let[t,e,a]=i.map((h,m)=>m<3?h/255:h),n=Math.max(t,e,a),r=n-Math.min(t,e,a),o=r===0?6:n===t?((e-a)/r*60+360)%360:n===e?(a-t)/r*60+120:(t-e)/r*60+240;o>10&&o<180&&(o=10),o>=180&&o<345&&(o=345);let l=h=>{let m=.68*Math.min(h,1-h),u=v=>{let b=(v+o/30)%12;return Math.round(255*(h-m*Math.max(-1,Math.min(b-3,9-b,1)))).toString(16).padStart(2,"0")};return`#${u(0)}${u(8)}${u(4)}`},d=.42;for(;d>.2&&(Js("#ffffff",l(d))??21)<6.5;)d-=.02;return l(d)},Gi=s=>{let i=s.night||Yd.has(s.theme),t=["dm",s.cls.trim(),s.camera?"cam":s.urgent?i?"warned":"loud":"",s.camera||!zl(s.theme)?"":"c",s.night&&!s.camera?"night":"",s.calm?"calm":"",s.done?"done":"",s.art?"":"noart"],e=s.urgent&&!i?`--dm-sig:${Xd(s.alert??"")};`:"",a=p`${s.eyebrow?p`<div class="eye d1">${s.eyebrow}</div>`:g}
    ${B(s.title,p`<h2 class="display d2">${s.title}</h2>`)}
    ${s.sub?p`<div class="dsub d3">${s.sub}</div>`:g}
    ${s.extra??g}`;return p`${B(s.key,p`<div class=${t.filter(Boolean).join(" ")} style=${`${e}${s.style??""}`} role=${s.urgent?"alert":"status"} @click=${s.click??g}>
      ${s.camera?p`${s.camera}<div class="dshade"></div>
            <svg class="dline" aria-hidden="true"><rect width="100%" height="100%" pathLength="1" /></svg>
            <div class="din"><div class="dtx">${a}</div>${s.actions?p`<div class="dacts d4">${s.actions}</div>`:g}</div>`:p`<div class="dbg"></div>${s.bits??g}
            <div class="din">
              <div class="dtx">${a}${s.actions?p`<div class="dacts d4">${s.actions}</div>`:g}</div>
              ${s.art?p`<div class="dart">${s.art}</div>`:g}
            </div>`}
    </div>`)}`},Sl=s=>{let i=7,t=()=>(i=i*16807%2147483647)/2147483647,e=zl(s);return p`<div class="dbits" aria-hidden="true">
    ${Array.from({length:34},(a,n)=>{let r=e?n%2?t()*13:87+t()*13:56+t()*44;return p`<i class="b${n%3}" style="left:${r.toFixed(1)}%;--t:${(4+t()*4).toFixed(1)}s;--dl:${(t()*3).toFixed(1)}s;--r:${Math.round(t()*900-450)}deg"></i>`})}
  </div>`},Tl=s=>{let i=s.querySelector("h2"),t=s.querySelector(".din");if(!i||!t)return;s.classList.remove("hy"),s.style.setProperty("--k","1");let e=()=>i.scrollWidth>i.clientWidth+1||t.scrollHeight>t.clientHeight+1;for(let a=.94;a>.4&&e();a-=.06)s.style.setProperty("--k",a.toFixed(2));s.classList.toggle("hy",e())},ql=[kl,q`
    .dm.dm {
      container-type: size;
      overflow: hidden;
      color: var(--af-ink);
      background: none;
      display: block;
      backdrop-filter: none;
      -webkit-backdrop-filter: none;
      cursor: default;
      --de: cubic-bezier(0.16, 1, 0.3, 1);
    }
    .dbg {
      position: absolute;
      inset: 0;
      background: var(--af-bg);
    }
    .dbg::after {
      content: "";
      position: absolute;
      inset: 0;
      background: var(--af-bg-art, none) 0 0 / var(--af-bg-size, auto);
      opacity: 0.8;
    }
    /* Art déco: der Fächer oben läge genau hinter der Zeichnung – dafür ein feiner Rahmen */
    :host([theme="artdeco"]) .dm .dbg::after {
      inset: 3cqh;
      background: none;
      border: 1px solid var(--af-accent);
      outline: 1px solid var(--af-accent);
      outline-offset: 5px;
      opacity: 0.45;
    }
    /* Die Zeichnung steht im Material des Stils: Farbfeld bis an den Rand, Ausschnitt im Papier, Teilkreis der Karte */
    :host(:is([theme="farbfeld"], [theme="papierschnitt"], [theme="sternkarte"])) .dart {
      position: relative;
      isolation: isolate;
    }
    :host(:is([theme="farbfeld"], [theme="papierschnitt"], [theme="sternkarte"])) .dm:not(.loud, .night) .dart::before {
      content: "";
      position: absolute;
      z-index: -1;
    }
    :host([theme="farbfeld"]) .dm:not(.loud, .night) .dart::before {
      /* als Schatten: zählt nicht als Überlauf, sonst würde fitStage den Titel verkleinern */
      inset: 0;
      box-shadow: 0 0 0 200vmax var(--af-field-4);
      background: var(--af-field-4);
      clip-path: inset(-100vmax -100vmax -100vmax -3.25cqw);
    }
    :host(:is([theme="papierschnitt"], [theme="sternkarte"])) .dm:not(.loud, .night) .dart::before {
      --disc: min(40cqw, 84cqh);
      left: 50%;
      top: 50%;
      width: var(--disc);
      height: var(--disc);
      margin: calc(var(--disc) / -2) 0 0 calc(var(--disc) / -2);
      border-radius: 50%;
    }
    :host([theme="papierschnitt"]) .dm:not(.loud, .night) .dart::before {
      background: var(--af-paper-2);
      box-shadow: inset 0 2cqh 3cqh rgba(0, 0, 0, var(--af-paper-depth, 0.3)), 0 0 0 1.6cqh var(--af-paper-1), 0 1cqh 3cqh 1.6cqh rgba(0, 0, 0, var(--af-paper-depth, 0.3));
    }
    :host([theme="sternkarte"]) .dm:not(.loud, .night) .dart::before {
      background: repeating-conic-gradient(from -0.2deg, var(--af-accent) 0 0.4deg, transparent 0.4deg 45deg), repeating-conic-gradient(from -0.15deg, var(--af-ink-3) 0 0.3deg, transparent 0.3deg 3deg);
      -webkit-mask: radial-gradient(closest-side, transparent 95.5%, #000 96% 99.5%, transparent);
      mask: radial-gradient(closest-side, transparent 95.5%, #000 96% 99.5%, transparent);
    }
    :host(:is([theme="papierschnitt"], [theme="sternkarte"])) .dart > .mart {
      max-width: 74%;
      margin-inline: auto;
    }
    .din {
      position: absolute;
      inset: 0;
      box-sizing: border-box;
      display: grid;
      grid-template-columns: minmax(0, 1.25fr) minmax(0, 1fr);
      align-items: center;
      gap: 6.5cqw;
      padding: 7cqh 7cqw;
    }
    .noart .din {
      grid-template-columns: minmax(0, 1fr);
    }
    .eye {
      display: flex;
      flex-wrap: wrap;
      align-items: baseline;
      gap: 0.2em 0.8em;
      font-size: calc(max(22px, 2.1cqw) * var(--af-fs, 1));
      color: var(--af-ink-2);
    }
    .dm h2 {
      /* num-drop: Newsreader sitzt zu hoch in seiner Zeile und klebte an der Uhrzeit darüber */
      margin: calc(0.22em + var(--af-num-drop, 0em)) 0 calc(0.3em - var(--af-num-drop, 0em));
      font-size: calc(min(8.2cqw, 17cqh) * var(--k, 1));
      line-height: 1.04;
      letter-spacing: -0.02em;
      text-wrap: balance;
      hyphens: manual;
    }
    .dm.hy h2 {
      hyphens: auto;
      overflow-wrap: anywhere;
    }
    .dsub {
      font-size: calc(max(24px, 2.4cqw) * var(--af-fs, 1) * (0.5 + var(--k, 1) * 0.5));
      line-height: 1.35;
      color: var(--af-ink-2);
      max-width: 24em;
      text-wrap: pretty;
      display: -webkit-box;
      -webkit-box-orient: vertical;
      -webkit-line-clamp: 5;
      overflow: hidden;
    }
    .dmore {
      list-style: none;
      margin: 3cqh 0 0;
      padding: 0;
      display: grid;
      gap: 0.5em;
      font-size: calc(max(20px, 1.7cqw) * var(--af-fs, 1));
      color: var(--af-ink-2);
    }
    .dmore li {
      display: flex;
      align-items: center;
      gap: 0.7em;
    }
    .dmore span {
      overflow: hidden;
      white-space: nowrap;
      text-overflow: ellipsis;
    }
    .dmore .ic {
      flex: none;
      font-size: 1.25em;
      color: var(--af-accent);
    }
    .dacts {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      gap: 14px;
      margin-top: 5.5cqh;
    }
    .dnote {
      min-height: 68px;
      display: flex;
      align-items: center;
      font-size: calc(max(22px, 1.8cqw) * var(--af-fs, 1));
      color: var(--af-ink-2);
    }
    .db {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      gap: 0.6em;
      min-height: 68px;
      padding: 0 34px;
      border: 0;
      border-radius: min(var(--af-btn-radius), 34px);
      font: inherit;
      font-size: calc(max(21px, 1.7cqw) * var(--af-fs, 1));
      font-weight: 500;
      color: var(--af-ink);
      background: color-mix(in srgb, var(--af-ink) 9%, transparent);
      cursor: pointer;
      transition: transform 0.16s ease-out;
    }
    .db:active {
      transform: scale(0.97);
    }
    .db:focus-visible {
      outline: 3px solid var(--af-accent);
      outline-offset: 3px;
    }
    .db.p {
      background: var(--af-ink);
      color: var(--af-bg);
    }
    .db.q {
      padding: 0 18px;
      background: none;
      color: var(--af-ink-2);
    }
    .db :is(ha-icon, svg) {
      width: 1.25em;
      height: 1.25em;
      --mdc-icon-size: 1.25em;
    }
    .dart {
      min-width: 0;
      --own: 15cqw;
    }
    .dart > .mart {
      max-height: 72cqh;
    }
    .dart .own > svg:first-child {
      max-height: 72cqh;
    }
    .dpic {
      display: block;
      width: 100%;
      max-height: 68cqh;
      object-fit: cover;
      border-radius: var(--af-moment-radius);
    }

    /* Mittelachse */
    .dm.c .din {
      grid-template-columns: minmax(0, 1fr);
      align-content: center;
      justify-items: center;
      gap: 3.2cqh;
      text-align: center;
    }
    .dm.c .dtx {
      width: 100%;
    }
    .dm.c .dart {
      order: -1;
      --own: 14cqh;
    }
    .dm.c .dart > .mart {
      width: 32cqh;
    }
    .dm.c .dpic {
      width: auto;
      max-width: 60cqw;
      max-height: 34cqh;
    }
    .dm.c :is(.eye, .dacts, .dmore li) {
      justify-content: center;
    }
    .dm.c h2 {
      font-size: calc(min(6.8cqw, 13cqh) * var(--k, 1));
      letter-spacing: 0;
    }
    .dm.c .dsub {
      margin: auto;
    }
    .dm.c .dacts {
      margin-top: 4cqh;
    }
    @container (max-aspect-ratio: 1/1) {
      :host([theme="farbfeld"]) .dm:not(.loud, .night) .dart::before {
        clip-path: inset(-100vmax -100vmax -2.5cqh);
      }
      :host(:is([theme="papierschnitt"], [theme="sternkarte"])) .dm:not(.loud, .night) .dart::before {
        --disc: min(80cqw, 42cqh);
      }
      :host([theme="farbfeld"]) .dart > .mart {
        display: block;
        margin-inline: auto;
      }
      .dm .din {
        grid-template-columns: minmax(0, 1fr);
        align-content: center;
        gap: 5cqh;
      }
      .dart {
        order: -1;
        --own: 16cqh;
      }
      .dart > .mart {
        width: 36cqh;
        max-width: 100%;
      }
      /* Zeichnung bleibt samt Ecken im Teilkreis */
      :host([theme="sternkarte"]) .dart > .mart {
        width: 31cqh;
      }
      .dm:not(.c) h2 {
        font-size: calc(min(11.5cqw, 12cqh) * var(--k, 1));
      }
      .eye,
      .dsub {
        font-size: calc(max(26px, 3.4cqw) * var(--af-fs, 1));
      }
      .db,
      .dnote {
        font-size: calc(26px * var(--af-fs, 1));
      }
    }
    /* Niedrige und kleine Displays: Knöpfe und Kopfzeile geben nach, der Titel bleibt groß */
    @container (max-height: 520px) {
      .din {
        padding: 5cqh 5cqw;
      }
      .db,
      .dnote {
        min-height: 54px;
        padding-left: 22px;
        padding-right: 22px;
        font-size: calc(19px * var(--af-fs, 1));
      }
      .dnote {
        padding: 0;
      }
      .eye,
      .dsub {
        font-size: calc(20px * var(--af-fs, 1));
      }
      .dacts {
        gap: 10px;
      }
    }

    /* Dringend: die ganze Fläche in der tiefen Warnfarbe des Stils */
    .dm.loud {
      --af-bg: var(--dm-sig);
      --af-bg-art: none;
      --af-ink: #fff;
      --af-ink-2: rgba(255, 255, 255, 0.88);
      --af-ink-3: rgba(255, 255, 255, 0.78);
      --af-accent: #ffd9b0;
      --af-alert: #fff;
      --af-cold: #d5e8ff;
      --af-good: #d8f0d8;
    }
    /* Nachts, Nachtwache und E-Ink: dunkel bzw. weiß bleiben, nur Zeichnung und Kopfzeile warnen */
    .dm.warned {
      --af-accent: var(--af-alert);
    }
    .dm.warned .eye {
      color: var(--af-alert);
    }

    /* Klingel mit Kamera: ruhiges Bild, große Schrift, ein Licht läuft einmal um den Rand */
    .dm.cam {
      background: #000;
    }
    .dm.cam af-camera-view {
      position: absolute;
      inset: 0;
    }
    .dshade {
      position: absolute;
      inset: 42% 0 0;
      background: linear-gradient(transparent, rgba(8, 9, 11, 0.84));
    }
    .dline {
      position: absolute;
      inset: 0;
      width: 100%;
      height: 100%;
      pointer-events: none;
    }
    .dline rect {
      fill: none;
      stroke: var(--af-accent);
      stroke-width: 12;
      stroke-dasharray: 0.34 0.66;
      opacity: 0;
      animation: dm-run 2.2s 0.2s cubic-bezier(0.4, 0, 0.2, 1) 3 both;
    }
    .dm.cam .din {
      display: flex;
      flex-wrap: wrap;
      align-items: flex-end;
      align-content: flex-end;
      justify-content: space-between;
      gap: 3cqh 5cqw;
      padding: 5.5cqh 5cqw;
      --af-ink: #fff;
      --af-ink-2: rgba(255, 255, 255, 0.86);
      --af-bg: #111316;
      color: #fff;
    }
    .dm.cam .dtx {
      flex: 1 1 40cqw;
      min-width: 0;
    }
    .dm.cam h2 {
      margin: calc(0.1em + var(--af-num-drop, 0em)) 0 0;
      text-shadow: 0 2px 24px rgba(0, 0, 0, 0.4);
    }
    .dm.cam .dacts {
      margin: 0;
      justify-content: flex-end;
      max-width: 100%;
    }
    @container (max-aspect-ratio: 1/1) {
      .dm.cam .dacts {
        justify-content: flex-start;
      }
    }
    .dm.cam .db:not(.p) {
      background: rgba(20, 21, 24, 0.68);
      color: #fff;
    }
    .dm.cam .db[aria-pressed="true"] {
      background: var(--af-accent);
      color: #111316;
    }

    /* Anlass: Papierstücke */
    .dbits {
      position: absolute;
      inset: 0;
      overflow: hidden;
    }
    .dbits i {
      position: absolute;
      top: -5cqh;
      width: 0.8cqw;
      height: 2cqw;
      background: var(--af-accent);
      animation: dm-fall var(--t) var(--dl) cubic-bezier(0.3, 0.2, 0.6, 1) 3 both;
    }
    .dbits .b1 {
      background: var(--af-ink);
    }
    .dbits .b2 {
      background: color-mix(in srgb, var(--af-accent) 50%, var(--af-bg));
    }
    .effect.dm af-ambient {
      opacity: 0.7;
    }

    /* Leise: kleine Karte am Rand, die Seite bleibt sichtbar und bedienbar */
    .medge {
      position: absolute;
      right: 40px;
      bottom: max(40px, calc(var(--af-dock, 0px) + 24px));
      z-index: 30;
      box-sizing: border-box;
      width: min(560px, calc(100% - 80px));
      display: grid;
      grid-template-columns: 108px minmax(0, 1fr);
      gap: 6px 22px;
      align-items: center;
      padding: 20px 24px;
      border-radius: calc(var(--af-moment-radius) * 0.8);
      background: linear-gradient(var(--af-panel), var(--af-panel)), var(--af-panel-base, var(--af-bg));
      border: var(--af-panel-border, 1px solid var(--af-line));
      box-shadow: var(--af-moment-shadow);
      color: var(--af-ink);
      touch-action: pan-y;
      animation: pip-in 0.75s var(--af-ease) backwards;
      --own: 48px;
    }
    .medge .dpic {
      height: 108px;
      border-radius: calc(var(--af-moment-radius) * 0.5);
    }
    .medge h2 {
      margin: 2px 0 0;
      font-size: 30px;
      line-height: 1.12;
      overflow-wrap: anywhere;
    }
    .medge .eye,
    .medge .dsub {
      font-size: calc(18px * var(--af-fs, 1));
    }
    .medge .dsub {
      margin-top: 4px;
      -webkit-line-clamp: 2;
    }
    .medge .dacts {
      grid-column: 1 / -1;
      margin-top: 10px;
      gap: 10px;
    }
    .medge .db {
      min-height: 52px;
      padding: 0 22px;
      font-size: calc(18px * var(--af-fs, 1));
    }
    .medge .dnote {
      min-height: 52px;
      font-size: calc(18px * var(--af-fs, 1));
    }
    .medge.leaving {
      animation: pip-out 0.4s var(--af-ease) forwards !important;
    }

    /* Nacheinander herein */
    .dm :is(.d1, .d2, .d3, .d4) {
      animation: dm-up 0.9s 0.26s var(--de) backwards;
    }
    .dm .d2 {
      animation-delay: 0.34s;
    }
    .dm .d3 {
      animation-delay: 0.46s;
    }
    .dm .d4 {
      animation-delay: 0.7s;
    }
    .dm .dart {
      animation: dm-art 1.1s 0.1s var(--de) backwards;
    }
    .dm.done :is(.d2, .d3) {
      animation-duration: 0.6s;
      animation-delay: 0s;
    }
    /* Hinaus: nichts zeichnet sich noch einmal */
    .leaving :is(.mart *, .d1, .d2, .d3, .d4, .dart, .dbits i, .dline rect) {
      animation: none !important;
    }
    /* Zeit um: die Bühne zieht sich in die kleine Erinnerung oben rechts zusammen */
    .dm.shrink.shrink.shrink.shrink.leaving {
      animation: dm-shrink 0.8s cubic-bezier(0.6, 0, 0.1, 1) forwards !important;
    }
    .dm.shrink .din {
      opacity: 0;
      transition: opacity 0.22s;
    }
    @keyframes dm-shrink {
      from {
        clip-path: inset(0 0 0 0 round 0);
      }
      82% {
        opacity: 1;
      }
      to {
        opacity: 0;
        clip-path: inset(var(--st, 3.5%) var(--sr, 3%) var(--sb, 91%) var(--sl, 74%) round 40px);
      }
    }
    @keyframes dm-up {
      from {
        opacity: 0;
        transform: translateY(22px);
      }
    }
    @keyframes dm-art {
      from {
        opacity: 0;
        transform: scale(0.94);
      }
    }
    @keyframes dm-run {
      0% {
        stroke-dashoffset: 1;
        opacity: 0;
      }
      15%,
      80% {
        opacity: 1;
      }
      100% {
        stroke-dashoffset: 0;
        opacity: 0;
      }
    }
    @keyframes dm-fall {
      from {
        transform: none;
      }
      to {
        transform: translateY(112cqh) rotate(var(--r));
      }
    }
    /* Stillmodus und E-Ink */
    .calm,
    .calm *,
    .calm.leaving {
      animation: none !important;
      transition: none !important;
    }
    .calm :is(.dbits, .dline) {
      display: none;
    }
    @media (prefers-reduced-motion: reduce) {
      .dm :is(.mart *, .d1, .d2, .d3, .d4, .dart),
      .medge :is(.mart *) {
        animation: none !important;
        transition: none !important;
      }
      .dbits,
      .dline {
        display: none;
      }
      .dm.shrink.shrink.shrink.shrink.leaving {
        animation: ov-out 0.2s linear forwards !important;
      }
    }
  `];var Yi=class{constructor(i){this.d=i}lookFor(i){return $l(i,this.motif(i),this.d.config?.design.moments?.look==="classic")}motif(i){let t=wl(i,this.d.hass);return!t&&!i.art&&i.id.startsWith("notify-")?"message":t}picture(i){if(i.image)return p`<img class="dpic" src=${this.imageSrc(i.image)} alt="" />`;if(i.art==="none")return;let t=this.motif(i),e=/^bin(bio|paper|pack|rest|sack)$/.test(t??"");if(!t?.startsWith("bin")||e&&i.art&&t!=="binsack")return ps(t,i.icon);let a=ms([`${i.title}, ${this.d.eventText(i)}`]),n=a.tones.length||e?a:ms([1,0].map(r=>nr(this.d.hass,r)).find(r=>r.length)??[]);return ps((i.art||t==="bintruck"?void 0:n.motif)??t,i.icon,n.tones,n.sacks)}imageSrc(i){return/^camera\.[\w]+$/.test(i)?String(this.d.hass?.states[i]?.attributes.entity_picture??""):i}stageBase(i,t,e){let a=this.lookFor(i)==="urgent";return{theme:this.d.theme,cls:`${e}${t.cls}`,style:t.style===g?"":String(t.style),urgent:a,alert:a?getComputedStyle(this.d).getPropertyValue("--af-alert"):"",night:this.d.night,calm:this.d.still||this.d.eink,art:this.picture(i)}}entrance(i){let t=this.d.config?.design.moments,e=i.enter??t?.enter,a=i.enter_duration??t?.duration,n=i.exit_duration??t?.exit;if(this.d.still||this.d.eink)return{cls:"",style:g};let r=e==="quick"?void 0:e===void 0?`t-${an(this.d.theme)}`:e;if(!r&&n===void 0)return{cls:"",style:g};let o=[a===void 0?"":`--m-in:${a}s`,n===void 0?"":`--m-out:${n}s`].filter(Boolean).join(";");return{cls:` m-in${r?` m-${r}`:""}`,style:o||g}}onCamera(i){return`${this.d.getAttribute("mode")==="light"?Xe(this.d.theme,e=>!!this.d.style.getPropertyValue(e)&&!this.d.hostLook.dyed.has(e),this.d.hostLook.colorSource("dark")):""}${i===g?"":String(i)}`||g}timer(i,t){return B(i.seq,p`<div class="timer"><i style="background:${t};animation-duration:${i.secs}s"></i></div>`)}answers(i){let t=i.reply_select?(this.d.hass?.states[i.reply_select]?.attributes.options??[]).slice(0,6):[],e=i.answers??[];return!t.length&&!e.length||this.d.viewOnly||this.d.locked||this.d.kids||this.d.guest&&i.guest_answers===!1?g:p`<div class="answers">
      ${t.map(a=>p`<button data-reply=${a}>${Z("mdi:message-reply-text-outline")}<span>${a}</span></button>`)}
      ${e.map((a,n)=>p`<button data-answer=${n}>${a.icon?Z(a.icon):g}<span>${a.name??a.title??c("Aktion")}</span></button>`)}
    </div>`}closedTitle(i){let t=Fe[this.motif(i.ev)??""]?.open;return i.closed&&t?c(t):void 0}effect(){let i=this.d.effect;if(!i)return g;let t=i.ev.title??"",e=this.entrance(i.ev);if(t&&this.lookFor(i.ev)!=="classic"){let a=i.ev.effect??"confetti",n=this.d.still||this.d.eink,r=this.d.eventText(i.ev),o=W(i.at);return Gi({...this.stageBase(i.ev,e,"effect"),key:`fx${i.seq}`,eyebrow:r?p`<span>${i.ev.where||c("Heute")}</span>`:p`<span>${c("Heute")}</span><span class="num">${o}</span>`,title:t,sub:r||i.ev.where,bits:n?void 0:a==="confetti"?Sl(this.d.theme):p`<af-ambient .type=${a} .strength=${1} .speed=${"slow"}></af-ambient>`,click:()=>(this.d.effect=void 0,this.d.requestUpdate())})}return p`<div class="effect ${t?"titled":""}${e.cls}" style=${e.style} @click=${()=>(this.d.effect=void 0,this.d.requestUpdate())}>
      <af-ambient .type=${i.ev.effect??"confetti"} .strength=${3} .speed=${"normal"}></af-ambient>
      ${t?p`<div class="effect-title display">${t}${i.ev.where?p`<small>${i.ev.where}</small>`:g}</div>`:g}
    </div>`}alarm(){let i=this.d.alarm;if(!i)return g;let t=this.entrance(i.ev);return this.lookFor(i.ev)!=="classic"?this.alarmStage(i,t):p`<div class="ov alarm${i.ev.camera?" onphoto":""}${t.cls}" style=${i.ev.camera?this.onCamera(t.style):t.style}>
      ${i.ev.camera?p`<af-camera-view .hass=${this.d.hass} .entity=${i.ev.camera} .fallback=${"shared"} .poster=${this.d.camPoster.get(i.ev.id)??""} .osd=${`DEMO \xB7 ${i.ev.where.toUpperCase()}`}></af-camera-view>
            ${i.hd?p`<af-camera-view class="hd" .hass=${this.d.hass} .entity=${i.ev.camera_hd} .fallback=${"retry"} .poster=${""}></af-camera-view>`:g}
            <div class="shade"></div>
            <div class="live"><i></i>${c("Live")}${i.ev.where?` \xB7 ${i.ev.where}`:""}</div>`:p`<div class="plain"></div>`}
      <div class="msg">
        <div class="bell">${F(i.ev.icon??"bell")}</div>
        <div><h1 class="display">${i.ev.title}</h1><p class="num">${[i.ev.where,W(i.at)].filter(Boolean).join(" \xB7 ")}</p>${this.answers(i.ev)}</div>
      </div>
      ${!this.d.viewOnly&&i.ev.camera&&i.ev.camera_hd&&i.ev.camera_hd!==i.ev.camera?p`<button class="ahd" aria-pressed=${i.hd?"true":"false"} aria-label=${c("Kamera in gro\xDF")}>HD</button>`:g}
      ${this.d.viewOnly?g:p`<button class="aclose">${F("close")}<span>${c("Schlie\xDFen")}</span></button>`}
      ${this.timer(i,"var(--af-accent)")}
    </div>`}alarmStage(i,t){let e=i.ev,a=this.stageBase(e,t,"ov alarm"),n=this.d.eventText(e),r=e.reply_select?(this.d.hass?.states[e.reply_select]?.attributes.options??[]).slice(0,6):[],o=e.answers??[],l=!this.d.viewOnly&&!this.d.locked&&!this.d.kids&&(!this.d.guest||e.guest_answers!==!1),d=e.camera&&e.camera_hd&&e.camera_hd!==e.camera,h=l?[...r.map(m=>p`<button class="db" data-reply=${m}>${m}</button>`),...o.map((m,u)=>p`<button class="db" data-answer=${u}>${m.icon?Z(m.icon):g}<span>${m.name??m.title??c("Aktion")}</span></button>`)]:[];return Gi({...a,cls:`${a.cls}${e.camera?" onphoto":""}`,style:e.camera?String(this.onCamera(t.style)===g?"":this.onCamera(t.style)):a.style,key:`al${e.id}${+i.at}`,done:i.closed,eyebrow:p`${e.where?p`<span>${e.where}</span>`:g}<span class="num">${W(i.at)}</span>`,title:this.closedTitle(i)??e.title,sub:i.closed?"":n,camera:e.camera?p`<af-camera-view .hass=${this.d.hass} .entity=${e.camera} .fallback=${"shared"} .poster=${this.d.camPoster.get(e.id)??""} .osd=${`DEMO \xB7 ${e.where.toUpperCase()}`}></af-camera-view>
            ${i.hd?p`<af-camera-view class="hd" .hass=${this.d.hass} .entity=${e.camera_hd} .fallback=${"retry"} .poster=${""}></af-camera-view>`:g}`:void 0,actions:i.closed||this.d.viewOnly&&!h.length?void 0:p`${h}${!this.d.viewOnly&&d?p`<button class="db" data-ahd="1" aria-pressed=${i.hd?"true":"false"} aria-label=${c("Kamera in gro\xDF")}>HD</button>`:g}
              ${this.d.viewOnly?g:p`<button class="db p" data-aclose="1">${a.urgent?c("Verstanden"):c("Ausblenden")}</button>`}`})}notice(){let i=this.d.notice;if(!i)return g;let t=this.lookFor(i.ev);if(t==="stage"||t==="edge"||t==="urgent")return this.noticeStage(i,t);let e=[];i.duration&&i.duration>6e4&&e.push([c("Dauer"),ha(i.duration)]),i.cost!=null&&e.push([c("Kosten"),`${U(i.cost,2)} \u20AC`]);let a=this.entrance(i.ev),n=this.d.eventText(i.ev)||[i.ev.where,i.ev.kind==="info"&&i.ev.from?c("fertig um {time}",{time:W(i.at)}):c("seit {time}",{time:W(i.at)})].filter(Boolean).join(" \xB7 "),r=e.length?p`<div class="stats">${e.map(([u,v])=>p`<div><div class="k">${u}</div><div class="val display num">${v}</div></div>`)}</div>`:g,o=i.earlier??[],l=o.length?p`<ul class="stack" aria-label=${c("Au\xDFerdem")}>
          ${o.map(u=>p`<li>${F(u.ev.icon??"info")}<span>${[u.ev.title,u.ev.where].filter(Boolean).join(" \xB7 ")}</span><time class="num">${W(u.at)}</time></li>`)}
        </ul>`:g,d=i.ev.later!==!1?p`<div class="later" role="group" aria-label=${c("Sp\xE4ter erinnern")}>
            ${this.d.laterChoices().map(([u,v])=>p`<button class="lbtn" data-later=${u}>${v}</button>`)}
          </div>`:g,h=this.d.noticeActions(i.ev),m=this.d.viewOnly?g:p`${h.length?p`<div class="do">
                ${h.map((u,v)=>p`<button class="pill" data-do=${v} data-ev=${i.ev.id}>${u.icon?Z(u.icon):g}<span>${u.name||u.title||c("Aktion")}</span></button>`)}
                <button class="pill plain" data-done="1">${c("Erledigt")}</button>
              </div>`:p`<button class="pill" data-done="1">${c("Erledigt")}</button>`}
          ${d}
          ${i.ev.reminder==="off"||this.d.display?.reminders===!1?g:p`<div class="fine">${c("Ohne \u201EErledigt\u201C bleibt oben rechts eine kleine Erinnerung.")}</div>`}`;if(i.ev.info_layout==="headline"){let u=Math.max(4,(i.ev.title??"").length),v=this.picture(i.ev);return p`<div class="ov notice headline${v?" pic":""}${this.d.still||this.d.eink?" calm":""}${a.cls}" style=${a.style}>
        ${v?p`<div class="hart">${v}</div>`:g}
        <div class="hl" style="--hl-fs:${Math.min(430/u,66/Math.sqrt(u)).toFixed(2)}cqw;--hl-word:${Math.max(...(i.ev.title??"").split(/[\s-]+/).map(b=>b.length),1)}">
          <h2 class="display" lang=${Ft()}>${i.ev.title}</h2>
          <div class="sub">${n}</div>
          ${r}${l}${m}
        </div>
      </div>`}return p`<div class="ov notice${a.cls}" style=${a.style}>
      <div class="box ${o.length?`stacked s${Math.min(2,o.length)}`:""}">
        ${i.ev.image?p`<img class="pic" src=${this.imageSrc(i.ev.image)} alt="" />`:p`<div class="icw">${F(i.ev.icon??"info")}${o.length?p`<span class="more num">+${o.length}</span>`:g}</div>`}
        <h2 class="display">${i.ev.title}</h2>
        <div class="sub">${n}</div>
        ${r}${l}${m}
      </div>
    </div>`}noticeStage(i,t){let e=i.ev,a=this.entrance(e),n=this.stageBase(e,a,"ov notice"),r=[i.duration&&i.duration>6e4?c("{time} gelaufen",{time:ha(i.duration)}):"",i.cost!=null?`${U(i.cost,2)} \u20AC`:""].filter(Boolean).join(", "),o=this.d.eventText(e),l=p`${e.where?p`<span>${e.where}</span>`:g}<span class="num">${W(i.at)}</span>`,d=this.closedTitle(i)??e.title,h=i.closed?"":[o,r].filter(Boolean).join(" \xB7 "),m=this.d.noticeActions(e),u=i.closed?void 0:i.wait?p`<div class="dnote" role="status">${c("Einen Moment \u2026")}</div>`:this.d.viewOnly?void 0:i.later?p`${this.d.laterChoices().map(([x,M])=>p`<button class="db" data-later=${x}>${M}</button>`)}<button class="db q" data-done="1">${c("Erledigt")}</button>`:p`${m.map((x,M)=>p`<button class="db ${M?"":"p"}" data-do=${M} data-ev=${e.id}>${x.icon?Z(x.icon):g}<span>${x.name||x.title||c("Aktion")}</span></button>`)}
                <button class="db ${m.length?"":"p"}" data-done="1">${t==="urgent"?c("Verstanden"):c("Erledigt")}</button>
                ${e.later!==!1&&t!=="urgent"?p`<button class="db q" data-more="1" aria-label=${c("Sp\xE4ter erinnern")}>${c("Sp\xE4ter")}</button>`:g}`,v=i.failed&&!i.closed?p`<div class="dsub d3">${c("Es tut sich nichts. Bitte dort nachsehen.")}</div>`:g,b=`no${e.id}${+i.at}`;if(t==="edge")return B(b,p`<div class="medge ${i.closed?"done":""} ${n.calm?"calm":""}" role="status">
          <div class="dart">${n.art}</div>
          <div><div class="eye">${l}</div><h2 class="display">${d}</h2>${h?p`<div class="dsub">${h}</div>`:g}${v}</div>
          ${u?p`<div class="dacts">${u}</div>`:g}
        </div>`);let y=i.earlier??[],w=y.length?p`<ul class="dmore d3" aria-label=${c("Au\xDFerdem")}>
          ${y.slice(0,3).map(x=>p`<li>${F(x.ev.icon??"info")}<span>${[x.ev.title,x.ev.where].filter(Boolean).join(" \xB7 ")}</span></li>`)}
          ${y.length>3?p`<li><span>${c("und {n} weitere",{n:y.length-3})}</span></li>`:g}
        </ul>`:g;return Gi({...n,key:b,done:i.closed,eyebrow:l,title:d,sub:h,extra:p`${v}${w}`,actions:u})}pip(){let i=this.d.pip;if(!i)return g;let t=i.ev,e=i.text!==c("Bewegung erkannt")?`\u201E${i.text}\u201C`:/beweg|motion|mouvement/i.test(t.title)?t.title.includes(t.where)?"":t.where:i.text,a=e?p`<div class="q">${e}</div>`:g,n=t.pip_snooze===!1||this.d.viewOnly?g:p`<div class="snz">
            <button data-snooze="30">${c("30 min ausblenden")}</button>
            <button data-snooze="60">${c("1 h ausblenden")}</button>
          </div>`,r=t.pip_layout==="video",o=i.full?"camfull":["pip",`pos-${t.pip_position??"bottom-right"}`,t.pip_size?`size-${t.pip_size}`:"",r?"lay-video":"",i.also?"two":""].join(" "),l=i.also?[t,i.also]:[t],d=this.entrance(t);return p`<div class=${`${o}${i.full&&i.also?" two":""}${d.cls}`} style=${i.full?this.onCamera(d.style):d.style}>
      <div class=${i.also?"v two":"v"}>
        ${l.map(h=>p`<div class="cam"><af-camera-view ?contain=${i.full} .hass=${this.d.hass} .entity=${i.full&&h.camera_hd||h.camera} .poster=${this.d.camPoster.get(h.id)??""} .osd=${`DEMO \xB7 ${h.title.toUpperCase()}`}></af-camera-view>${i.full&&i.also?p`<div class="cn">${h.title}</div>`:g}</div>`)}
        ${i.full?g:p`<div class="live small"><i></i>${c("Live")}</div>`}
        ${!i.full&&r?p`<div class="vt">${F(t.icon??"cam")}<span>${t.title}</span><span class="tm num">${W(i.at)}</span></div>`:g}
      </div>
      ${i.full?p`<div class="cf-top">
              <div class="live small"><i></i>${c("Live")}</div>
              <div class="cf-t">${F(t.icon??"cam")}${i.also?g:p`<span>${t.title}</span>`}<span class="tm num">${[i.also?"":t.where,W(i.at)].filter(Boolean).join(" \xB7 ")}</span></div>
              ${this.d.viewOnly?g:p`<div class="cf-x" title=${c("Schlie\xDFen")}>✕</div>`}
            </div>
            <div class="cf-bottom">${a}${n}${this.d.viewOnly?g:p`<div class="hint">${c("Tippen zum Schlie\xDFen")}</div>`}</div>`:r?t.pip_snooze===!1?g:p`<div class="m">${n}</div>`:p`<div class="m">
              <div class="r">${F(t.icon??"cam")}<span>${l.map(h=>h.title).join(" \xB7 ")}</span><span class="tm num">${W(i.at)}</span></div>
              ${a}
              ${n}
            </div>`}
      ${!i.full||i.secs?this.timer(i,"var(--af-accent)"):g}
    </div>`}chips(){if(!this.d.chips.length||this.d.alarm)return g;let i=a=>p`<div class="chip" data-id=${a.id}>${F(a.icon)}<span>${a.text}</span><span class="faint num">${W(a.at)}</span></div>`,t=this.d.display?.reminders_stack??3,e=[...this.d.chips].reverse();return!t||this.d.chips.length<t?p`<div class="chips">${ut(this.d.chips,a=>a.id,i)}</div>`:this.d.chipsOpen?p`<div class="chips open">
      ${ut(e,a=>a.id,i)}
      <div class="chip clear" data-clear="1">${F("close")}<span>${c("Alle entfernen")}</span></div>
      ${this.d.display?.history===!1?g:p`<div class="chip clear" data-history="1">${F("bell")}<span>${c("Mitteilungen")}</span></div>`}
    </div>`:p`<div class="chips stack" data-open="1">
        ${i(e[0])}
        <span class="layer l1"></span><span class="layer l2"></span>
        <span class="count num">${this.d.chips.length}</span>
      </div>`}};var kt=s=>{let i=s?.state==="playing"?s.attributes.media_title:void 0;return i?`${i}|${s.attributes.media_artist??""}`:""},Zd=s=>({entity_id:s,state:"playing",attributes:{friendly_name:"K\xFCche",media_title:"Harvest Moon",media_artist:"Neil Young",media_album_name:"Harvest Moon",media_duration:303,media_position:74,media_position_updated_at:new Date().toISOString()},last_changed:new Date().toISOString(),last_updated:new Date().toISOString()}),_l=s=>`${Math.floor(s/60)}:${String(Math.floor(s%60)).padStart(2,"0")}`,Ie=s=>[`pos-${s.mini_position??"bottom-right"}`,s.mini_size?`size-${s.mini_size}`:"",s.mini_background==="none"?"bare":"",s.mini_layout&&s.mini_layout!=="card"?`lay-${s.mini_layout}`:""].join(" "),Xi=class{constructor(i){this.d=i;this.miniKey="";this.miniSince=0;this.miniShown=!1;this.lastKey="";this.lastAt=0;this.shownAt=new Map;i.addController(this)}hostDisconnected(){clearTimeout(this.timer),clearTimeout(this.waiting),clearInterval(this.ticker)}queue(i,t){clearTimeout(this.waiting),this.waiting=window.setTimeout(()=>{this.open(i,t)},1500)}async open(i,t,e={}){if(!e.force&&(this.d.alarm||this.d.notice||this.d.controlOpen||this.d.detail))return;let a=i.style==="fullscreen"||i.style==="mini"&&i.mini_full?"fullscreen":"card";if(a==="card"&&this.d.pip&&!e.force)return;let n=e.demo?Zd(t):void 0,r=kt(this.d.hass?.states[t]);!n&&r&&(t=_t(i).find(m=>kt(this.d.hass?.states[m])===r)??t);let o=n??this.d.hass?.states[t],l=kt(o);if(!l||!e.force&&l===this.lastKey&&Date.now()-this.lastAt<45e3)return;this.lastKey=l,this.lastAt=Date.now(),this.shownAt.set(i.id,Date.now());let d=o.attributes.entity_picture;if(d&&await Promise.race([Ht(d),new Promise(m=>setTimeout(m,4e3))]),!e.force&&kt(this.d.hass?.states[t])!==l)return;let h=this.d.secs(i.duration??(a==="fullscreen"?15:12));this.d.media={ev:i,at:new Date,secs:h,seq:++this.d.seq,entity:t,style:a,key:l,demo:n},clearTimeout(this.timer),this.timer=window.setTimeout(()=>this.close(),h*1e3),clearInterval(this.ticker),this.ticker=window.setInterval(()=>this.d.requestUpdate(),1e3)}close(){clearTimeout(this.timer),clearInterval(this.ticker),this.d.media=void 0}tick(){if(!(!this.d.started||this.d.fixedPage))for(let i of this.d.eventsForDisplay()){if(i.kind!=="media"||!i.interval||i.style==="mini"&&!i.mini_full)continue;let t=_t(i).map(e=>this.d.hass?.states[e]).find(e=>kt(e));t&&Date.now()-(this.shownAt.get(i.id)??0)>=i.interval*6e4*this.d.speed&&(this.lastKey="",this.d.fire(i,void 0,t))}}render(){let i=this.d.media;if(!i)return g;if(this.d.pageById(this.d.currentPageId)?.widgets.some(u=>u.type==="media"))return g;let t=i.demo??this.d.hass?.states[i.entity],e=t?.attributes??{},a=e.entity_picture,n=i.ev.where||e.friendly_name||"",r=Number(e.media_duration),o=Number(e.media_position);t?.state==="playing"&&e.media_position_updated_at&&(o+=(Date.now()-new Date(e.media_position_updated_at).getTime())/1e3);let l=i.ev.mini_progress!==!1&&r>0&&Number.isFinite(o)?p`<div class="prog">
            <div class="bar"><i style="transform:scaleX(${Math.min(1,Math.max(0,o/r))})"></i></div>
            <div class="times num tick"><span>${_l(Math.min(o,r))}</span><span>${_l(r)}</span></div>
          </div>`:g,d=B(a??i.key,p`<div class="art" style=${a?`background-image:${Q(a)}`:""}>${a?g:F("music")}</div>`),h=B(i.key,p`<div class="mtext">
        <div class="mlabel">${F("music")}<span>${t?.state==="paused"?c("Pausiert"):c("L\xE4uft gerade")}${n?` \xB7 ${n}`:""}</span></div>
        <div class="mtitle display">${e.media_title??""}</div>
        ${e.media_artist?p`<div class="martist">${e.media_artist}</div>`:g}
        ${l}
      </div>`),m=this.d.moments.entrance(i.ev);if(i.style==="fullscreen"){let u=t&&{...t,attributes:{...e,friendly_name:n}},v=this.d.hass&&u&&{...this.d.hass,states:{...this.d.hass.states,[i.entity]:u}};ct(["media"]);let b={entities:[i.entity],variant:i.ev.cover_style??"side",next:i.ev.cover_next,progress:i.ev.mini_progress,show_paused:!0};return p`<div class="ov mfull${m.cls}" style=${m.style}>
        <div class="mbg ${a?"":"none"}" style=${a?`background-image:${Q(a)}`:""}></div>
        <div class="mveil"></div>
        <af-media .hass=${v} .ctx=${this.d.ctx} .options=${b}></af-media>
      </div>`}return p`<div class="mcard ${Ie(i.ev)}${m.cls}" style=${m.style}>${i.ev.mini_cover===!1?g:d}${h}</div>`}nowPlaying(){let i=this.findPlaying();return this.miniShown=!!i,i}findPlaying(){if(!(this.d.fixedPage&&!this.d.preview))for(let i of this.d.eventsForDisplay()){if(i.kind!=="media"||i.style!=="mini"||this.d.night&&!i.at_night||this.d.inQuiet(i)&&i.quiet_action==="skip"||!tt(this.d.hass,i.show_if,{display:this.d.display?.id,orientation:this.d.orient}))continue;let t=_t(i).map(l=>this.d.hass?.states[l]).filter(l=>!!l?.attributes.media_title),e=(i.mini_paused??120)*1e3,a=t.find(l=>l.state==="playing"),n=t.find(l=>l.state==="paused"&&Date.now()-new Date(l.last_changed).getTime()<e),r=a??n;if(!r)continue;let o=`${i.id}|${kt(r)}`;if(o!==this.miniKey&&(this.miniKey=o,this.miniSince=Date.now()),!(i.mini_duration&&Date.now()-this.miniSince>i.mini_duration*1e3*this.d.speed))return{ev:i,s:r}}}renderMini(){if(this.d.media||this.d.alarm||this.d.notice&&this.d.moments.lookFor(this.d.notice.ev)==="edge"||this.d.pip?.full||this.d.takeover||this.d.controlOpen)return g;if(this.d.pageById(this.d.currentPageId)?.widgets.some(b=>b.type==="media"))return g;let i=this.nowPlaying();if(!i)return g;let{ev:t,s:e}=i,a=e.attributes,n=a.entity_picture,r=t.where||a.friendly_name||"",o=Number(a.media_duration),l=Number(a.media_position);e.state==="playing"&&a.media_position_updated_at&&(l+=(Date.now()-new Date(a.media_position_updated_at).getTime())/1e3);let d=`${a.media_title}|${a.media_artist??""}`,h=t.mini_position??"bottom-right",m=!!this.d.pip&&(this.d.pip.ev.pip_position??"bottom-right")===h,u=Ie(m?{...t,mini_position:h.startsWith("bottom")?h.replace("bottom","top"):h.replace("top","bottom"),mini_layout:"pill"}:t),v=this.d.moments.entrance(t);return B(m,p`<div class="mmini ${e.state} ${u}${v.cls}" style=${v.style} data-entity=${e.entity_id}>
      ${t.mini_cover===!1?g:B(d,p`<div class="art" style=${n?`background-image:${Q(n)}`:""}>${n?g:F("music")}</div>`)}
      ${B(d,p`<div class="mtext">
          <div class="mlabel">${F("music")}<span>${e.state==="paused"?c("Pausiert"):c("L\xE4uft gerade")}${r?` \xB7 ${r}`:""}</span></div>
          <div class="mtitle display">${a.media_title??""}</div>
          ${a.media_artist?p`<div class="martist">${a.media_artist}</div>`:g}
          ${t.mini_progress!==!1&&o>0&&Number.isFinite(l)?p`<div class="bar"><i style="transform:scaleX(${Math.min(1,Math.max(0,l/o))})"></i></div>`:g}
        </div>`)}
    </div>`)}},Cl=q`
  /* Musik-Cover: Karte unten rechts (wie das Kamera-Bild-im-Bild) oder Vollbild */
  .mcard {
    position: absolute;
    right: 40px;
    bottom: 40px;
    width: 620px;
    box-sizing: border-box;
    z-index: 27;
    display: flex;
    align-items: center;
    gap: 26px;
    padding: 22px var(--af-moment-pad) 22px 22px;
    border-radius: var(--af-moment-radius);
    background: linear-gradient(var(--af-panel), var(--af-panel)), var(--af-panel-base, transparent);
    border: var(--af-panel-border, 1px solid var(--af-line));
    box-shadow: var(--af-moment-shadow);
    backdrop-filter: blur(24px) saturate(1.2);
    -webkit-backdrop-filter: blur(24px) saturate(1.2);
    animation: pip-in 0.75s var(--af-ease) backwards;
    cursor: pointer;
  }
  .art {
    flex: none;
    width: 176px;
    height: 176px;
    border-radius: calc(var(--af-moment-radius) * 0.6);
    background-color: var(--af-surface);
    background-image: radial-gradient(circle at 30% 25%, var(--af-accent-soft), transparent 70%);
    background-position: center;
    background-size: cover;
    background-repeat: no-repeat;
    border: 1px solid var(--af-line);
    display: grid;
    place-items: center;
    color: var(--af-accent-text);
    font-size: 64px;
    animation: art-in 0.6s var(--af-ease) backwards;
  }
  @keyframes art-in {
    from {
      opacity: 0;
      transform: scale(0.96);
    }
  }
  /* Mini-Karte: klein, ruhig, bleibt während der Wiedergabe */
  .mmini {
    position: absolute;
    right: 32px;
    bottom: 32px;
    width: 440px;
    box-sizing: border-box;
    z-index: 26;
    display: flex;
    align-items: center;
    gap: 18px;
    padding: 14px 22px 14px 14px;
    border-radius: calc(var(--af-moment-radius) * 0.75);
    background: linear-gradient(var(--af-panel), var(--af-panel)), var(--af-panel-base, transparent);
    border: var(--af-panel-border, 1px solid var(--af-line));
    box-shadow: var(--af-moment-shadow);
    backdrop-filter: blur(24px) saturate(1.2);
    -webkit-backdrop-filter: blur(24px) saturate(1.2);
    animation: pip-in 0.75s var(--af-ease) backwards;
    cursor: pointer;
    transition: opacity 0.6s var(--af-ease);
  }
  .mmini.paused {
    opacity: 0.7;
  }
  /* Optik pro Ereignis (Musik-Banner und Kamera-Bild-im-Bild): Ecke, Größe, ohne Hintergrund, Form */
  .mmini {
    --edge: 32px;
  }
  .mcard,
  .pip {
    --edge: 40px;
  }
  :is(.mmini, .mcard, .pip).pos-bottom-left {
    right: auto;
    left: var(--edge);
  }
  :is(.mmini, .mcard, .pip).pos-top-right,
  :is(.mmini, .mcard, .pip).pos-top-left {
    bottom: auto;
    top: var(--edge);
  }
  :is(.mmini, .mcard, .pip).pos-top-left {
    right: auto;
    left: var(--edge);
  }
  :is(.mmini, .mcard, .pip):is(.pos-bottom-left, .pos-top-left) {
    animation-name: pip-in-left;
  }
  /* Raum und Großansicht: Die Musik verdeckte den Weg zu den anderen Räumen. Nur unsichtbar – die Seite dahinter behält ihren Platz. */
  .sheet :is(.mmini, .mcard) {
    visibility: hidden;
  }
  /* Die Kamera bleibt, aber unter der Kopfzeile */
  .sheet .pip:is(.pos-top-right, .pos-top-left) {
    top: 124px;
  }
  @keyframes pip-in-left {
    from {
      transform: translateX(calc(-100% - 64px));
    }
  }
  :is(.mmini, .mcard, .pip).size-small {
    zoom: 0.8;
  }
  :is(.mmini, .mcard, .pip).size-large {
    zoom: 1.3;
  }
  :is(.mmini, .mcard).bare {
    background: none;
    border-color: transparent;
    box-shadow: none;
    backdrop-filter: none;
    -webkit-backdrop-filter: none;
    text-shadow: 0 1px 12px rgba(0, 0, 0, 0.45);
  }
  /* Leiste über die ganze Breite */
  :is(.mmini, .mcard).lay-bar {
    left: var(--edge);
    right: var(--edge);
    width: auto;
    padding: 10px 26px 10px 10px;
    border-radius: calc(var(--af-moment-radius) * 0.65);
    animation-name: ov-in;
  }
  :is(.mmini, .mcard).lay-bar .art {
    width: 64px;
    height: 64px;
    border-radius: calc(var(--af-moment-radius) * 0.4);
    font-size: 28px;
  }
  :is(.mmini, .mcard).lay-bar .mtitle {
    font-size: 24px;
    margin-top: 4px;
    -webkit-line-clamp: 1;
  }
  :is(.mmini, .mcard).lay-bar .martist {
    margin-top: 2px;
  }
  :is(.mmini, .mcard).lay-bar .prog .times {
    display: none;
  }
  /* Pille: klein, eine Zeile – rundes Cover, Titel · Künstler */
  .mmini.lay-pill,
  .mcard.lay-pill {
    width: auto;
    /* wächst mit Titel und Künstler – höchstens bis an den anderen Rand */
    max-width: calc(100% - 2 * var(--edge));
    box-sizing: border-box;
    gap: 12px;
    padding: 6px 22px 6px 6px;
    border-radius: 999px;
    /* leicht durchscheinend wie Milchglas – das Bild dahinter bleibt zu ahnen */
    background: color-mix(in srgb, var(--af-panel-base, var(--af-panel)) 58%, transparent);
    -webkit-backdrop-filter: blur(20px) saturate(1.4);
    backdrop-filter: blur(20px) saturate(1.4);
  }
  :is(.mmini, .mcard).lay-pill .art {
    width: 48px;
    height: 48px;
    border-radius: 50%;
    font-size: 22px;
  }
  :is(.mmini, .mcard).lay-pill .mtext {
    display: flex;
    align-items: baseline;
    gap: 10px;
    min-width: 0;
    white-space: nowrap;
  }
  :is(.mmini, .mcard).lay-pill :is(.mlabel, .bar, .prog) {
    display: none;
  }
  :is(.mmini, .mcard).lay-pill .mtitle {
    font-size: 19px;
    margin: 0;
    flex: 0 1 auto;
    min-width: 0;
    overflow: hidden;
    text-overflow: ellipsis;
    -webkit-line-clamp: 1;
  }
  :is(.mmini, .mcard).lay-pill .martist {
    font-size: calc(15px * var(--af-fs, 1));
    margin: 0;
    flex: 0 1 auto;
    min-width: 0;
    overflow: hidden;
    text-overflow: ellipsis;
  }
  :host([orient="portrait"]) :is(.mmini, .mcard).lay-pill {
    width: auto;
    max-width: calc(100% - 64px);
  }
  :host([orient="portrait"]) :is(.mmini, .mcard).lay-pill:is(.pos-bottom-right, .pos-top-right) {
    left: auto;
  }
  :host([orient="portrait"]) :is(.mmini, .mcard).lay-pill:is(.pos-bottom-left, .pos-top-left) {
    right: auto;
  }
  /* Großes Cover, Text darunter */
  :is(.mmini, .mcard).lay-cover {
    flex-direction: column;
    align-items: stretch;
    gap: 14px;
    width: 300px;
    padding: 14px 14px 18px;
  }
  .mcard.lay-cover {
    width: 380px;
  }
  :is(.mmini, .mcard).lay-cover .art {
    width: 100%;
    height: auto;
    aspect-ratio: 1;
  }
  .mmini .art {
    width: 84px;
    height: 84px;
    border-radius: calc(var(--af-moment-radius) * 0.45);
    font-size: 34px;
  }
  .mmini .mlabel {
    font-size: calc(12px * var(--af-fs, 1));
  }
  .mmini .mtitle {
    font-size: 22px;
    margin-top: 6px;
    -webkit-line-clamp: 1;
  }
  .mmini .martist {
    font-size: calc(15px * var(--af-fs, 1));
    margin-top: 3px;
  }
  .mmini .bar {
    margin-top: 10px;
    height: 3px;
  }
  .mtext {
    flex: 1;
    min-width: 0;
    animation: ov-in 0.5s var(--af-ease) backwards;
  }
  .mlabel {
    display: flex;
    align-items: center;
    gap: 8px;
    font-size: var(--af-moment-label);
    letter-spacing: var(--af-label-track, 0.14em);
    text-transform: var(--af-label-case, uppercase);
    font-weight: 500;
    color: var(--af-ink-3);
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
  }
  .mlabel .ic {
    font-size: calc(17px * var(--af-fs, 1));
    color: var(--af-accent);
  }
  .mtitle {
    font-size: 32px;
    line-height: 1.12;
    margin-top: 10px;
    display: -webkit-box;
    -webkit-line-clamp: 2;
    -webkit-box-orient: vertical;
    overflow: hidden;
    /* Platz für Unterlängen: sonst schneidet overflow das „g“ ab */
    padding-bottom: 0.14em;
    margin-bottom: -0.14em;
  }
  .martist {
    font-size: calc(19px * var(--af-fs, 1));
    color: var(--af-ink-2);
    margin-top: 6px;
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
  }
  .prog {
    margin-top: 18px;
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
    background: var(--af-ink);
    border-radius: 2px;
    transform-origin: left center;
    transition: transform 1s linear;
  }
  .times {
    display: flex;
    justify-content: space-between;
    font-size: calc(15px * var(--af-fs, 1));
    color: var(--af-ink-3);
    margin-top: 8px;
  }
  .mfull {
    z-index: 25;
    background: #000;
    overflow: hidden;
    cursor: pointer;
    /* Über dem unscharfen Cover ist Schrift immer hell */
    --af-ink: #fff;
    --af-ink-2: rgba(255, 255, 255, 0.78);
    --af-ink-3: rgba(255, 255, 255, 0.55);
    --af-line: rgba(255, 255, 255, 0.2);
    color: var(--af-ink);
  }
  .mbg {
    position: absolute;
    inset: -80px;
    background: center / cover no-repeat;
    filter: blur(70px) saturate(1.5) brightness(0.62);
    transform: scale(1.1);
    animation: kb-slow 40s linear both;
  }
  .mbg.none {
    background: radial-gradient(ellipse 60% 70% at 30% 40%, var(--af-accent), transparent 70%), #111;
    filter: blur(40px) brightness(0.5);
  }
  @keyframes kb-slow {
    to {
      transform: scale(1.25) rotate(2deg);
    }
  }
  .mveil {
    position: absolute;
    inset: 0;
    background: linear-gradient(to right, rgba(0, 0, 0, 0.12), rgba(0, 0, 0, 0.38));
  }
  .mfull af-media {
    position: absolute;
    left: 6%;
    top: 5.5%;
    width: 88%;
    height: 89%;
    --af-cover-radius: var(--af-moment-radius);
  }
`;var us={type:"fade",duration:2.4},gs=["fade","blur","slide","zoom","depth","light","cascade","morph","curtain","circle","rise"],El=(s,i,t,e=!1)=>{let a=s.background??{type:"none"},n=i.background??{type:"none"};if(s.id===i.id||a.type!==n.type||a.color!==n.color||a.type==="camera"||s.palette!==i.palette||s.theme!==i.theme)return;let r=Wt(s.widgets??[],t),o=Wt(i.widgets??[],t),l=(v,b)=>b[v.id]?JSON.stringify([v.type,v.options??{},v.look??{},e||b[v.id]]):"",d=new Map((s.widgets??[]).map(v=>[l(v,r),v.id]).filter(([v])=>v)),h=new Set,m=new Set,u=new Map;for(let v of i.widgets??[]){let b=d.get(l(v,o));b&&(h.add(b),m.add(v.id),u.set(v.id,b),d.delete(l(v,o)))}return m.size?{prev:h,next:m,pairs:u}:void 0},Pl=q`
  /*
   * Seitenwechsel (Dauer --t für den ganzen Wechsel). Die alte Seite geht zuerst, die neue kommt
   * überlappend nach – Texte stehen nie gleichzeitig deutlich übereinander.
   */
  .layer {
    /* backwards: nach dem Einblenden keine eigene GPU-Ebene mehr (Android rastert sie sonst teils falsch skaliert) */
    animation: var(--in) calc(var(--t) * 0.62) var(--af-ease-soft) calc(var(--t) * 0.38) backwards;
  }
  .layer.out {
    animation: var(--out) calc(var(--t) * 0.48) var(--af-ease-soft) both;
  }
  .t-fade {
    --in: fade-in;
    --out: fade-out;
  }
  .t-blur {
    --in: blur-in;
    --out: blur-out;
  }
  .t-slide {
    --in: slide-in;
    --out: slide-out;
  }
  .t-zoom {
    --in: zoom-in;
    --out: zoom-out;
  }
  /* Würfel, Karte umdrehen, Blättern: in 3D, die Bühne hat Perspektive */
  .t-cube,
  .t-flip,
  .t-page {
    backface-visibility: hidden;
  }
  .t-cube {
    --in: cube-in;
    --out: cube-out;
    transform-origin: 50% 50% -640px;
  }
  .t-flip {
    --in: flip-in;
    --out: flip-out;
  }
  .t-page {
    --in: fade-in;
    --out: page-out;
    transform-origin: 0 50%;
  }
  /* ohne eigene Fläche kein Blatt, das einen Schatten wirft */
  .t-page.bare {
    --sheet: none;
  }
  /* Vorhang: die neue Seite wird von links aufgedeckt · Lichtkante: schräg, mit sehr breitem weichem Rand · Kreis: öffnet sich
     aus der Mitte. Alle über eine weiche Maske, nie mit harter Kante */
  .t-curtain,
  .t-light {
    --in: mask-in;
    --out: hold;
    --m: linear-gradient(90deg, #000 0 46%, transparent 54%) 0 0 / 250% 100% no-repeat;
  }
  .t-light {
    --m: linear-gradient(105deg, #000 0 34%, transparent 62%) 0 0 / 300% 100% no-repeat;
  }
  :is(.t-curtain, .t-light).back {
    --in: mask-in-back;
    --m: linear-gradient(270deg, #000 0 46%, transparent 54%) 100% 0 / 250% 100% no-repeat;
  }
  .t-light.back {
    --m: linear-gradient(255deg, #000 0 34%, transparent 62%) 100% 0 / 300% 100% no-repeat;
  }
  .t-circle {
    --in: circle-in;
    --out: hold;
  }
  .t-rise {
    --in: fade-in;
    --out: rise-out;
  }
  @media (prefers-reduced-motion: no-preference) {
    /* Tiefe, Verwandeln, Kaskade und bei stehendem Hintergrund: die neue Seite kommt früher, sonst bliebe die Mitte leer */
    .layer:is(.t-depth, .t-morph, .t-cascade, .bare):not(.out, .keep) {
      animation-duration: calc(var(--t) * 0.8);
      animation-delay: calc(var(--t) * 0.12);
      animation-timing-function: cubic-bezier(0.3, 0.5, 0.25, 1);
    }
    .layer.t-cascade:not(.out, .keep) {
      animation-duration: calc(var(--t) * 0.4);
    }
    /* Aufdecken: die alte Seite bleibt darunter stehen, also gleich beginnen und die ganze Zeit nutzen */
    .layer:is(.t-curtain, .t-light, .t-circle):not(.out) {
      animation-duration: var(--t);
      animation-delay: 0s;
      animation-timing-function: cubic-bezier(0.4, 0, 0.6, 1);
    }
    /* Steht der Hintergrund, ist die neue Seite durchsichtig: Die alte verschwindet genau dort, wo die neue erscheint */
    .layer.out.reveal:is(.t-curtain, .t-light, .t-circle) {
      --out: mask-in;
      animation-duration: var(--t);
      animation-timing-function: cubic-bezier(0.4, 0, 0.6, 1);
    }
    .layer.out.reveal:is(.t-curtain, .t-light).back {
      --out: mask-in-back;
    }
    .layer.out.reveal.t-circle {
      --out: circle-out;
    }
  }
  .layer.out.reveal.t-curtain {
    --m: linear-gradient(90deg, transparent 0 46%, #000 54%) 0 0 / 250% 100% no-repeat;
  }
  .layer.out.reveal.t-light {
    --m: linear-gradient(105deg, transparent 0 34%, #000 62%) 0 0 / 300% 100% no-repeat;
  }
  .layer.out.reveal.t-curtain.back {
    --m: linear-gradient(270deg, transparent 0 46%, #000 54%) 100% 0 / 250% 100% no-repeat;
  }
  .layer.out.reveal.t-light.back {
    --m: linear-gradient(255deg, transparent 0 34%, #000 62%) 100% 0 / 300% 100% no-repeat;
  }
  /* Kaskade: die Karten bewegen sich einzeln (page.ts), die Seite blendet nur über · Verwandeln ohne gemeinsame Kachel ebenso */
  .t-cascade {
    --in: fade-in;
    --out: rise-out;
  }
  .t-morph {
    --in: morph-in;
    --out: fade-out;
  }
  /* Tiefe: die alte Seite tritt zurück, die neue kommt von vorn an ihren Platz */
  .t-depth {
    --in: depth-in;
    --out: depth-out;
  }
  .t-depth.back {
    --in: depth-in-back;
    --out: depth-out-back;
  }
  /* Bleibende Widgets: die Seite selbst bewegt sich nicht – af-page blendet alles außer ihnen über */
  .layer.keep,
  .layer.keep.out {
    animation: none;
  }
  .layer.keep.out {
    z-index: 1;
    pointer-events: none;
  }
  @keyframes mask-in {
    from {
      -webkit-mask: var(--m);
      mask: var(--m);
      -webkit-mask-position: 100% 0;
      mask-position: 100% 0;
    }
    to {
      -webkit-mask: var(--m);
      mask: var(--m);
    }
  }
  @keyframes mask-in-back {
    from {
      -webkit-mask: var(--m);
      mask: var(--m);
      -webkit-mask-position: 0 0;
      mask-position: 0 0;
    }
    to {
      -webkit-mask: var(--m);
      mask: var(--m);
    }
  }
  @keyframes circle-in {
    from {
      -webkit-mask: radial-gradient(circle closest-side, #000 78%, transparent) 50% 50% / 0% 0% no-repeat;
      mask: radial-gradient(circle closest-side, #000 78%, transparent) 50% 50% / 0% 0% no-repeat;
    }
    to {
      -webkit-mask: radial-gradient(circle closest-side, #000 78%, transparent) 50% 50% / 340% 340% no-repeat;
      mask: radial-gradient(circle closest-side, #000 78%, transparent) 50% 50% / 340% 340% no-repeat;
    }
  }
  @keyframes circle-out {
    from {
      -webkit-mask: radial-gradient(circle closest-side, #000 78%, transparent) 50% 50% / 0% 0% no-repeat, linear-gradient(#000 0 0);
      mask: radial-gradient(circle closest-side, #000 78%, transparent) 50% 50% / 0% 0% no-repeat, linear-gradient(#000 0 0);
      -webkit-mask-composite: xor;
      mask-composite: exclude;
    }
    to {
      -webkit-mask: radial-gradient(circle closest-side, #000 78%, transparent) 50% 50% / 340% 340% no-repeat, linear-gradient(#000 0 0);
      mask: radial-gradient(circle closest-side, #000 78%, transparent) 50% 50% / 340% 340% no-repeat, linear-gradient(#000 0 0);
      -webkit-mask-composite: xor;
      mask-composite: exclude;
    }
  }
  @keyframes morph-in {
    from {
      opacity: 0;
      transform: scale(0.985);
    }
  }
  @keyframes depth-in {
    from {
      opacity: 0;
      transform: translateY(5%) scale(1.09);
    }
  }
  @keyframes depth-out {
    to {
      opacity: 0;
      transform: translateY(-1.5%) scale(0.88);
    }
  }
  @keyframes depth-in-back {
    from {
      opacity: 0;
      transform: translateY(-1.5%) scale(0.88);
    }
  }
  @keyframes depth-out-back {
    to {
      opacity: 0;
      transform: translateY(5%) scale(1.09);
    }
  }
  @keyframes hold {
    to {
      opacity: 1;
    }
  }
  @keyframes rise-out {
    70% {
      opacity: 1;
    }
    to {
      opacity: 0;
    }
  }
  @keyframes cube-in {
    from {
      transform: rotateY(-90deg);
    }
  }
  @keyframes cube-out {
    to {
      transform: rotateY(90deg);
      opacity: 0.4;
    }
  }
  @keyframes flip-in {
    from {
      opacity: 0;
      transform: rotateY(-90deg) scale(0.92);
    }
  }
  @keyframes flip-out {
    to {
      opacity: 0;
      transform: rotateY(90deg) scale(0.92);
    }
  }
  @keyframes page-out {
    to {
      transform: rotateY(-115deg);
      opacity: 0.2;
      box-shadow: var(--sheet, 40px 0 60px rgba(0, 0, 0, 0.5));
    }
  }
`,Ll=q`
  @keyframes fade-in {
    from {
      opacity: 0;
    }
  }
  @keyframes fade-out {
    to {
      opacity: 0;
    }
  }
  @keyframes blur-in {
    from {
      opacity: 0;
      filter: blur(16px);
      transform: scale(1.012);
    }
  }
  @keyframes blur-out {
    to {
      opacity: 0;
      filter: blur(16px);
    }
  }
  /* Zurückgeblättert: gespiegelt */
  .t-slide.back {
    --in: slide-in-back;
    --out: slide-out-back;
  }
  .t-cube.back {
    --in: cube-in-back;
    --out: cube-out-back;
  }
  .t-flip.back {
    --in: flip-in-back;
    --out: flip-out-back;
  }
  .t-page.back {
    --in: page-in-back;
    --out: fade-out;
  }
  @keyframes slide-in-back {
    from {
      opacity: 0;
      transform: translateX(-4%);
    }
  }
  @keyframes slide-out-back {
    to {
      opacity: 0;
      transform: translateX(4%);
    }
  }
  @keyframes cube-in-back {
    from {
      transform: rotateY(90deg);
    }
  }
  @keyframes cube-out-back {
    to {
      transform: rotateY(-90deg);
      opacity: 0.4;
    }
  }
  @keyframes flip-in-back {
    from {
      opacity: 0;
      transform: rotateY(90deg) scale(0.92);
    }
  }
  @keyframes flip-out-back {
    to {
      opacity: 0;
      transform: rotateY(-90deg) scale(0.92);
    }
  }
  @keyframes page-in-back {
    from {
      transform: rotateY(-115deg);
      opacity: 0.2;
    }
  }
`;var Zi=class{constructor(i){this.d=i;this.screenOff=!1;this.lastPresent=Date.now();this.blindUntil=0;this.onTouchWake=()=>{this.d.display?.presence?.wake_touch&&(this.screenOff&&(this.blindUntil=Date.now()+1e3),this.wakeUp())};i.addController(this)}hostConnected(){this.d.addEventListener("pointerdown",this.onTouchWake)}hostDisconnected(){this.d.removeEventListener("pointerdown",this.onTouchWake)}wantsOff(){let i=this.d.display?.screen_off?.away??[],t=n=>!["home","unknown","unavailable",void 0].includes(this.d.hass?.states[n]?.state),e=i.length>0&&i.every(t),a=this.d.resting&&this.d.display?.presence?.idle==="off";return!this.d.preview&&!this.d.streamMode&&(e||a)&&!this.d.alarm&&!this.d.pip&&!this.d.takeover}updateOff(){let i=this.wantsOff();if(i===this.screenOff)return;this.screenOff=i,this.d.toggleAttribute("asleep",i);let t=window.fully;try{i?t?.turnScreenOff?.(!0):t?.turnScreenOn?.()}catch{}}updatePresence(i=Date.now()){let t=this.d.display?.presence;if(!t?.entities?.length||this.d.preview||this.d.streamMode){this.d.resting&&this.setResting(!1);return}if(Ja(this.d.hass,t.entities)){if(this.lastPresent=i,!this.d.resting)return;this.setResting(!1);let e=this.d.pageById(t.wake_page);e&&this.d.pageAllowed(e)&&this.d.started&&!this.d.night&&!this.d.fixedPage&&!this.d.takeover&&this.d.openTakeover({id:"__wake",kind:"page",enabled:!0,title:"",where:"",page:e.id,duration:t.wake_seconds??30},!0)}else!this.d.resting&&i-this.lastPresent>(t.idle_after??10)*6e4&&this.setResting(!0)}setResting(i){this.d.resting=i,this.d.display?.presence?.idle==="page"&&this.d.started&&this.d.restart()}wakeUp(){this.lastPresent=Date.now(),this.d.resting&&this.setResting(!1)}updateLevel(){let i=this.d.display?.brightness,t=i?.entity?parseFloat(this.d.hass?.states[i.entity]?.state??""):NaN,e=!this.d.preview&&Number.isFinite(t)?Qo(t,i):1;(Math.abs(e-this.d.level)>=.05||(e===1||e===(i?.min??20)/100)&&e!==this.d.level)&&(this.d.level=e);let a=window.fully;if(a?.setScreenBrightness)try{if(i?.hardware&&Number.isFinite(t)&&!this.d.preview){this.fullyBefore??=Number(a.getScreenBrightness?.());let n=Math.round(this.d.level*255);n!==this.hwLevel&&a.setScreenBrightness(n),this.hwLevel=n}else this.fullyBefore!==void 0&&(Number.isFinite(this.fullyBefore)&&a.setScreenBrightness(this.fullyBefore),this.fullyBefore=this.hwLevel=void 0)}catch{}}shade(){let t=!!this.d.display?.brightness?.hardware&&this.hwLevel!==void 0,e=this.d.display?.presence,a=this.d.resting&&e?.idle==="dim"?(e?.dim??25)/100:1;return Math.round((1-Math.min(t?1:this.d.level,a))*100)/100}};var Al="ambiframe-saver",Qd=7*864e5,Jd=8e3,th=5*6e4,Hl=(s=2e3)=>new Promise(i=>{let t=0,e=0,a=window.setTimeout(()=>i(void 0),s*3),n=r=>{if(e||=r,r-e<s){t++,requestAnimationFrame(n);return}clearTimeout(a),i(t*1e3/(r-e))};requestAnimationFrame(n)}),eh=(s,i)=>s<40&&i>s*1.3,Qi=class{constructor(i){this.d=i;this.last=0;this.hits=0;i.addController(this),i.saver=Date.now()-Number(rt(Al)??0)<Qd}hostDisconnected(){clearTimeout(this.timer)}watch(){clearTimeout(this.timer);let i=this.d;i.preview||i.streamMode||i.eink||i.saver||i.display?.lite!==void 0||Date.now()-this.last<th||(this.timer=window.setTimeout(()=>{this.check()},Jd))}async check(){let i=this.d,t=i.currentPageId,e=()=>i.busy||document.hidden||!i.isConnected||i.currentPageId!==t;if(e())return;let a=await Hl();if(a===void 0||e())return;if(this.last=Date.now(),xa(a),a>=40){this.hits=0;return}i.saver=!0,await i.updateComplete;let n=await Hl(),r=n!==void 0&&!e()&&eh(a,n);this.hits=r?this.hits+1:0,i.saver=this.hits>=2,i.saver?(xa(n),et(Al,String(Date.now()))):r&&(this.last=0)}};var Dl=["pointerdown","touchstart","wheel","keydown"],Ji,vs=()=>location.pathname+location.search,Rl=s=>{history.pushState(null,"",s),window.dispatchEvent(new CustomEvent("location-changed",{detail:{replace:!1}}))};function Ol(s,i){Ji?.stop();let t=vs(),e=i,a=document.createElement("button");a.type="button",a.setAttribute("style",["position:fixed","left:50%","bottom:calc(16px + env(safe-area-inset-bottom, 0px))","transform:translateX(-50%)","z-index:2147483647","border:0","border-radius:999px","padding:10px 18px","font:500 15px/1.2 system-ui,-apple-system,sans-serif","color:#fff","background:rgba(20,20,20,.78)","-webkit-backdrop-filter:blur(12px)","backdrop-filter:blur(12px)","box-shadow:0 6px 24px rgba(0,0,0,.25)","cursor:pointer"].join(";"));let n=()=>{a.textContent=`\u2190 ${c("Zur\xFCck zu Ambiframe")} \xB7 ${e} s`},r=()=>{e=i,n()},o=()=>{clearInterval(h);for(let m of Dl)window.removeEventListener(m,r,!0);window.removeEventListener("location-changed",d),window.removeEventListener("popstate",d),a.remove(),Ji?.stop===o&&(Ji=void 0)},l=()=>{o(),vs()!==t&&Rl(t)},d=()=>{vs()===t&&o()},h=window.setInterval(()=>{e-=1,e<=0?l():n()},1e3);a.addEventListener("click",m=>{m.stopPropagation(),l()});for(let m of Dl)window.addEventListener(m,r,{capture:!0,passive:!0});window.addEventListener("location-changed",d),window.addEventListener("popstate",d),Ji={stop:o},n(),document.body.appendChild(a),Rl(s)}var Fl=s=>{if(s.moment)return s.moment.trigger?c("Moment \u201E{title}\u201C \u2013 ausgel\xF6st von {trigger}",{title:s.moment.title,trigger:s.moment.trigger}):c("Moment \u201E{title}\u201C",{title:s.moment.title});let i=s.why;switch(i.kind){case"list":return c("Ist in der Wiedergabeliste dran ({pos})",{pos:i.detail??""});case"browse":return c("Von Hand gebl\xE4ttert");case"chain":return c("Folgt immer direkt auf \u201E{page}\u201C",{page:i.detail??""});case"boost":return c("Gerade wichtig \u2013 die Seite kommt nach jeder anderen wieder");case"slot":return c("Feste Uhrzeit {time}",{time:i.detail??""});case"jump":return c("Ausgew\xE4hlt \u2013 im Schnellmen\xFC, im Studio oder aus Home Assistant");case"moment":return c("Moment \u201E{title}\u201C",{title:i.detail??""});case"wake":return c("Aufwach-Seite: Jemand ist gerade gekommen");case"night":return s.night?c("Nachtmodus \u2013 {entity} ist an",{entity:s.night}):c("Nachtmodus");case"fixed":return c("Fest eingestellt in Home Assistant (Auswahl \u201ESeite\u201C des Displays)");case"rest":return c("Ruhe-Seite: Seit {n} min ist niemand da",{n:s.restingMin??0});default:return c("Gerade gestartet")}};function Il(s){let i=[s.page?c("\u201E{page}\u201C: {reason}",{page:s.page,reason:Fl(s)}):Fl(s)];if(s.paused?i.push(c("Angehalten \u2013 bl\xE4ttert nicht von selbst weiter")):s.nextAt>s.now&&!s.moment&&i.push(c("N\xE4chster Wechsel um {time}",{time:W(new Date(s.nextAt))})),s.guest&&i.push(c("G\xE4ste-Modus: private Seiten werden \xFCbersprungen")),s.kids&&i.push(c("Kinder-Modus: nur Seiten \u201EF\xFCr Kinder\u201C")),s.offlineSince&&i.push(c("Keine Verbindung zu Home Assistant seit {time} \u2013 zeigt die letzten Werte",{time:W(new Date(s.offlineSince))})),s.shade>.01){let t=Math.round(s.shade*100);s.restingMin!==void 0?i.push(c("Um {pct} % abgedunkelt: Seit {n} min ist niemand da",{pct:t,n:s.restingMin})):s.lux!==void 0?i.push(c("Um {pct} % abgedunkelt: Raumlicht {lux} lx",{pct:t,lux:Math.round(s.lux)})):i.push(c("Um {pct} % abgedunkelt",{pct:t}))}for(let t of s.skipped.slice(0,8))i.push(c("\u201E{page}\u201C wird \xFCbersprungen: {reason}",t));return s.skipped.length>8&&i.push(c("\u2026 und {n} weitere \xFCbersprungen",{n:s.skipped.length-8})),i}var bs={id:Za,name:"Nacht",duration:60,background:{type:"none"},palette:"night",widgets:[{id:"uhr",type:"clock",x:3,y:3,w:6,h:2,options:{align:"center",valign:"end"}},{id:"datum",type:"date",x:3,y:5,w:6,h:1,options:{align:"center"}}]},ih=30,ys=()=>window.fully,ah=()=>{if(document.getElementById("af-fade"))return;let s=document.createElement("style");s.id="af-fade",s.textContent="::view-transition-old(root),::view-transition-new(root){animation-duration:1.6s;animation-timing-function:ease}",document.head.append(s)},sh=(s,i)=>s.also?s.also.id===i.id?{ev:s.ev,also:s.also}:{ev:s.also,also:i}:{ev:s.ev,also:i},Bl=()=>{let s=navigator.deviceMemory;return s!==void 0?s<=2:(navigator.hardwareConcurrency||8)<=4},nh=".effect, .ov:not(.control), .medge, .camfull, .pip, .mcard, .mmini, af-detail, .chips > .chip:not(.clear), .toast",rh=8e3,ws="ambiframe-room-hint",oh=500,Nl=["pip","mcard","medge","notice","alarm","chip"],lh=90,xs=45e3,ch=800,dh=1500,hh=3e3,ph=5e3,le=class le extends st{constructor(){super(...arguments);this.streamMode=!1;this.shift=[0,0];this.shiftStep=0;this.effFor="";this.preview=!1;this.zones=!1;this.still=!1;this.eink=!1;this.fixedPage=null;this.speed=1;this.theme="ruhig";this.mode="dark";this.orient="landscape";this.grid=gt.landscape;this.evening=!1;this.dimming=!1;this.resting=!1;this.level=1;this.offlineShown=!1;this.paused=!1;this.ringFor="";this.layers=[];this.chips=[];this.chipsOpen=!1;this.controlOpen=!1;this.menu=!1;this.menuMore=!1;this.menuWhy=!1;this.menuIntro=!1;this.menuPhotos=!1;this.talking=!1;this.guest=!1;this.kids=!1;this.swallowTap=!1;this.muteUntil=Number(rt("ambiframe-mute-until")??0);this.controlLeft=0;this.scale=1;this.night=!1;this.started=!1;this.idx=-1;this.seq=0;this.layerSeq=0;this.nextAt=0;this.why={kind:"start"};this.boosted=!1;this.passes=new Map;this.slotsDone=new Set;this.slotQueue=[];this.shown=new Map;this.lastFired=new Map;this.forecasts=new Bn;this.moments=new Yi(this);this.screen=new Zi(this);this.link=new Ri(this);this.saver=!1;this.smooth=new Qi(this);this.quickMenu=new Wi(this);this.time=new Pi(this);this.pin=new Fi(this);this.music=new Xi(this);this.hostLook=new Oi(this);this.photos=new Vn(()=>this.hass,()=>this.config?.photos,()=>!!this.config?.pages.some(t=>t.background?.type==="photo"&&(t.background.place_date||t.background.quiz||!["","mat"].includes(t.background.layout??""))));this.shrinking=!1;this.onVideoEnd=t=>{let e=t.composedPath().find(a=>a.tagName==="AF-PAGE");this.paused||this.takeover||this.fixedPage||e?.page?.id!==this.currentPageId||!this.waitsForVideo(e?.page)||this.videoOver()};this.onVideoAlive=t=>{let e=t.composedPath().find(a=>a.tagName==="AF-PAGE");!this.paused&&e?.page?.id===this.currentPageId&&this.hold(3e4)};this.groupTurn=0;this.photosLeft=0;this.quizTurn=0;this.camPoster=new Map;this.below=[];this.parked=[];this.doneAt=new Map;this.notices=new Hi(this,()=>({hass:this.hass,display:this.display,preview:!!this.preview,covered:!!this.alarm||this.night}));this.dock=new Ai(this,()=>({hass:this.hass,config:this.config,ctx:this.ctx,displayId:this.display?.id,homeOn:this.display?.home_ticker!==!1,night:this.night,tickers:this.pageTickers,motion:this.bandMotion,detailOn:this.detailOn,openDetail:(t,e)=>this.openTickerDetail(t,e),openNews:(t,e)=>{let[a,n]=[t.currentTarget,t.composedPath()],r={id:"news_band",type:"news",options:e};this.touchLevel==="view"||!ie(r)||!a.bigView?.(n)||(t.stopPropagation(),this.openDetail(new CustomEvent("af-detail",{detail:{widget:r,el:a,path:n}})))}}));this.listening=()=>{this.config?.voice_pages&&this.hass?.callWS({type:"ambiframe/display/listening",display_id:this.displayId}).catch(()=>{})};this.endVoice=t=>{this.talking&&this.display?.voice?.speak&&t?.detail!=="idle"&&Xa(),this.talking=!1};this.openDetail=t=>{if(this.swallowTap){this.swallowTap=!1;return}if(this.menu)return this.quickMenu.close();let{widget:e,el:a,path:n}=t.detail;if(this.touchLevel==="view")return;if(e.type!=="camera"){let d=a?.bigView?.(n??[]);if(!d)return;let h=d.type??e.type;if(h==="controls"&&this.touchLevel!=="control")return;let m=e.type==="rooms"&&d.items.length===1&&this.rooms.find(y=>d.items[0].entities.some(w=>y.entities.includes(w)));if(m)return this.openRoom(m.id);let u=d.items.map(y=>({...e,type:h,options:{...e.options,...y}})),v=h==="newsvideo"?oo(u[0].options.video):void 0,b=v&&a?.shadowRoot?.querySelector("video, af-youtube");b?.pause(),this.music.close(),this.detail={items:u,index:Math.min(d.index,u.length-1),seq:++this.seq,video:v,tile:b},this.holdForDetail();return}let r={display:this.display?.id,orientation:this.orient},o=(this.display?.playlist??[]).map(d=>this.pageById(d.page)).filter(d=>!!d&&this.pageAllowed(d)&&tt(this.hass,d.show_if,r)),l=lo(e,[...o,{widgets:this.fixedTiles}],d=>tt(this.hass,d.show_if,r));this.music.close(),this.detail={items:l,index:l.indexOf(e),seq:++this.seq},this.holdForDetail()};this.closeDetail=()=>{let t=this.detail;t&&(this.detail=void 0,t.video?.pause(),t.tile?.isConnected&&Promise.resolve(t.tile.play()).catch(()=>{}))};this.onDetailEnd=()=>{this.closeDetail(),!this.paused&&!this.takeover&&!this.fixedPage&&this.waitsForVideo(this.pageById(this.currentPageId))&&this.videoOver()};this.holdForDetail=()=>this.hold(this.detailIdle*1e3+2e3);this.onFamily=async t=>{let{text:e,parent:a,run:n,done:r}=t.detail;if(this.locked||!this.hass)return;if(this.preview)return this.showToast(c("Nur Vorschau \u2013 hier wird nichts geschaltet"));let o;if(!(a&&this.pin.length&&(o=await this.pin.request(e),!o)))try{await n(this.hass,o),r&&this.showToast(r)}catch(l){this.showToast(c("Fehlgeschlagen: {error}",{error:It(l)}),!0)}};this.onAction=async t=>{let{action:e,quiet:a,guard:n}=t.detail;if(n&&!this.mayStart(n.guests))return t.preventDefault();if(this.locked)return;let r=this.hass,o=d=>d?r?.states[d]?.attributes.friendly_name??d:"";if(this.preview){if(e.action==="toggle"||e.action==="perform")return this.showToast(c("Nur Vorschau \u2013 hier wird nichts geschaltet"));this.showToast(`${c("Vorschau")}: ${e.action}${e.entity?` \xB7 ${o(e.entity)}`:e.page?` \xB7 ${e.page}`:""}`);return}let l=typeof e.confirm=="string"?e.confirm:c("{name} \u2013 wirklich?",{name:o(e.entity)||e.title||c("Aktion")});if(!(this.pin.guards(e)?!await this.pin.request(l):e.confirm&&!await this.confirmFirst(l)))try{switch(e.action){case"toggle":if(!e.entity||!r)return;await r.callService("homeassistant","toggle",{entity_id:e.entity}),a||this.showToast(c("{name} umgeschaltet",{name:o(e.entity)}));break;case"perform":{let[d,h]=(e.perform??"").split(".");if(!d||!h||!r)return;let m={...e.data??{},...e.entity?{entity_id:e.entity}:{}},u=e.perform==="light.turn_off"?qr(r,[m.entity_id??[]].flat()):[];await r.callService(d,h,m),u.length?this.showToast(c("Licht aus"),!1,()=>{this.bringBack(u)}):a||this.showToast(e.title??(o(e.entity)||c("Erledigt")));break}case"more_info":e.entity&&this.dispatchEvent(new CustomEvent("hass-more-info",{detail:{entityId:e.entity},bubbles:!0,composed:!0}));break;case"page":e.page&&this.jumpTo(e.page);break;case"popup":clearTimeout(this.popupTimer),this.popup={action:e,seq:++this.seq},this.popupTimer=window.setTimeout(()=>this.closePopup(),(e.timeout??30)*1e3);break;case"pause":if(!r||!this.display)return;await r.callWS({type:"ambiframe/display/pause",display_id:this.display.id,paused:!this.paused}),this.showToast(this.paused?c("Weiter geht's"):c("Angehalten"));break;case"dashboard":this.kids?this.showToast(c("Kinder-Modus \u2013 lange dr\xFCcken \xF6ffnet das Men\xFC")):this.openControl();break}return!0}catch(d){this.showToast(c("Fehlgeschlagen: {error}",{error:It(d)}),!0)}};this.touchControl=()=>{this.screen.onTouchWake(),this.controlOpen&&(this.controlLeft=this.display?.control.idle??60,clearInterval(this.controlTimer),this.controlTimer=window.setInterval(()=>{this.controlLeft-=1,this.controlLeft<=0&&this.closeControl()},1e3))};this.changedAt=0;this.tapGuard=t=>{if(Date.now()<this.screen.blindUntil)return t.stopPropagation(),t.preventDefault();this.swallowTap||Date.now()-this.changedAt>oh||t.composedPath().some(a=>["AF-DETAIL","AF-VOICE"].includes(a.tagName)||["nav","qmenu","qtime","ask","hcenter","popup"].some(n=>a.classList?.contains(n)))||(t.stopPropagation(),t.preventDefault())};this.touched=!1;this.onPress=t=>{clearTimeout(this.pressTimer),clearTimeout(this.touchedTimer),this.touched=!0,this.touchedTimer=window.setTimeout(()=>(this.touched=!1,this.requestUpdate()),8e3),this.requestUpdate();let e=t.composedPath().find(n=>n.classList&&!n.classList.contains("ask")&&Nl.some(r=>n.classList.contains(r)));if(e&&!this.preview){let n=Nl.find(r=>e.classList.contains(r));this.swipe={el:n==="notice"?e.querySelector(".box")??e:e,kind:n,x:t.clientX,y:t.clientY,dx:0}}!this.touchable||this.menu||this.time.on||this.alarm||this.controlOpen||this.popup||this.detail||this.tickerDetail||this.ask||this.talking||t.composedPath().some(n=>n.classList&&["act","nav","mmini","mcard","pip","camfull","medge","chip","ov"].some(r=>n.classList.contains(r)))||(this.pressAt={x:t.clientX,y:t.clientY},this.pressTimer=window.setTimeout(()=>{this.swallowTap=!0,this.quickMenu.open()},700))};this.onPressMove=t=>{this.pressAt&&Math.hypot(t.clientX-this.pressAt.x,t.clientY-this.pressAt.y)>12&&clearTimeout(this.pressTimer);let e=this.swipe;if(!e)return;let a=t.clientX-e.x;!e.dx&&Math.abs(t.clientY-e.y)>Math.abs(a)||(e.dx=a,e.el.style.transition="none",e.el.style.transform=`translateX(${a}px)`,e.el.style.opacity=String(Math.max(.2,1-Math.abs(a)/320)))};this.onPressEnd=()=>{clearTimeout(this.pressTimer),this.pressAt=void 0;let t=this.swipe;if(this.swipe=void 0,!t||Math.abs(t.dx)<8)return;this.swallowTap=!0;let e=()=>{Object.assign(t.el.style,{transition:"",transform:"",opacity:""})};if(Math.abs(t.dx)<lh)return e();t.kind==="pip"?this.closePip():t.kind==="mcard"?this.music.close():t.kind==="notice"||t.kind==="medge"?(this.notice&&!this.notice.closed&&this.finish(this.notice.ev,...(this.notice.earlier??[]).map(a=>a.ev)),this.closeNotice()):t.kind==="alarm"?(this.alarm&&this.finish(this.alarm.ev),this.closeAlarm()):t.kind==="chip"&&(this.finish({id:t.el.dataset.id??""}),this.removeChip(t.el.dataset.id??"")),e()}}get config(){return this.effConfig}set config(t){if(t===this.rawConfig)return;let e=this.effConfig;this.rawConfig=t,this.effConfig=ma(t,this.displayId),this.effFor=`${this.displayId}`,this.requestUpdate("config",e)}get display(){return this.config?.displays.find(t=>t.id===this.displayId)??this.config?.displays[0]}pageById(t){return this.config?.pages.find(e=>e.id===t)??(t===bs.id?bs:void 0)}connectedCallback(){super.connectedCallback(),this.addEventListener("click",this.tapGuard,!0),Ks(),/Home ?Assistant\//.test(navigator.userAgent)&&this.setAttribute("app",""),this.unwatchHolidays=$n(()=>this.requestUpdate()),this.resize=new ResizeObserver(()=>this.measure()),this.resize.observe(this),this.mediaPoll=window.setInterval(()=>this.music.tick(),15e3),this.slotTicker=window.setInterval(()=>(this.checkSlots(),this.checkLater()),1e4),this.presenceTicker=window.setInterval(()=>{this.screen.updatePresence(),this.screen.updateOff(),this.link.check()},1e4),this.miniTicker=window.setInterval(()=>{(this.music.nowPlaying()||this.music.miniShown||this.config?.design.home_ticker?.length||this.config?.design.news_band?.times?.length)&&this.requestUpdate(),this.pruneChips()},5e3),this.started&&this.restart()}disconnectedCallback(){super.disconnectedCallback(),this.removeEventListener("click",this.tapGuard,!0),this.unwatchHolidays?.(),this.resize?.disconnect(),this.forecasts.dispose();for(let t of[this.pressTimer,this.rotationTimer,this.alarmTimer,this.pipTimer,this.noticeTimer,this.takeoverTimer,this.popupTimer,this.tickerDetailTimer,this.toastTimer,this.touchedTimer,this.nearTimer])clearTimeout(t);for(let t of[this.shiftTimer,this.controlTimer,this.mediaPoll,this.miniTicker,this.ringTimer,this.slotTicker,this.presenceTicker])clearInterval(t)}get typing(){let t=this.shadowRoot?.activeElement;for(;t?.shadowRoot?.activeElement;)t=t.shadowRoot.activeElement;return t instanceof HTMLInputElement&&t.inputMode!=="none"&&t.type==="text"}measure(){let t=this.offsetWidth,e=this.offsetHeight;if(!t||!e||this.typing)return;let a=t/e,n=this.forceOrientation??this.display?.orientation,r=n==="portrait"||n==="landscape"?n:a<1?"portrait":"landscape",o=yo(r,a),l=cn(o,ln(this.theme)),d=Math.min(t/l.w,e/l.h);r!==this.orient&&(this.orient=r),(l.w!==this.grid.w||l.h!==this.grid.h||l.padX!==this.grid.padX)&&(this.grid=l),d>0&&Math.abs(d-this.scale)>5e-4&&(this.scale=d)}update(t){let e=this.shadowRoot,a=e&&this.started&&!this.preview?[...e.querySelectorAll(nh)].filter(n=>!n.classList.contains("leaving")).map(n=>[n,n.parentElement]):[];super.update(t);for(let[n,r]of a){if(n.isConnected||!r?.isConnected)continue;for(let d of[n,n.shadowRoot])d?.querySelectorAll("af-camera-view").forEach(h=>h.remove());n.classList.add("leaving");let o=this.shrinking&&n.classList.contains("dm")&&n.classList.contains("notice");o&&this.shrinkInto(n,r),r.prepend(n);let l=parseFloat(n.style.getPropertyValue("--m-out"));window.setTimeout(()=>n.remove(),l?l*1e3+100:n.classList.contains("effect")?1500:o?850:500)}this.shrinking=!1}shrinkInto(t,e){t.classList.add("shrink");let a=e.querySelectorAll(".chips .chip:not(.clear)"),n=e.getBoundingClientRect(),r=(e.querySelector(".chips.stack, .chips.open")?a[0]:a[a.length-1])?.getBoundingClientRect();if(!r?.width||!n.width)return;let o=(l,d)=>`${Math.max(0,l/d*100).toFixed(2)}%`;t.style.setProperty("--st",o(r.top-n.top,n.height)),t.style.setProperty("--sb",o(n.bottom-r.bottom,n.height)),t.style.setProperty("--sl",o(r.left-n.left,n.width)),t.style.setProperty("--sr",o(n.right-r.right,n.width))}willUpdate(t){if(t.has("displayId")&&this.effFor!==`${this.displayId}`&&(t.has("config")||t.set("config",this.effConfig),this.effConfig=ma(this.rawConfig,this.displayId),this.effFor=`${this.displayId}`),Ps(Es(this.config?.design.language,this.hass?.language)),t.has("config")&&kn(this.config?.holidays),(t.has("config")||t.has("forceOrientation")||t.has("displayId"))&&this.measure(),t.has("hass")){this.forecasts.setHass(this.hass);let d=t.get("hass");d&&this.hass&&this.started&&this.processChanges(d,this.hass),d&&this.hass&&this.checkClosed(),this.link.stale.remember(this.hass,d)}let e=this.display,a=this.config?.design,n=Ye(e?.theme??a?.theme);n.theme==="saisonal"&&(n.theme=je(new Date));let r=this.theme!==n.theme;if(this.theme=n.theme,r&&this.measure(),this.eink=!!$t.find(d=>d.id===n.theme)?.still,t.has("config")||t.has("preview")||t.has("still")||t.has("displayId")||t.has("streamMode")||t.has("eink")||t.has("saver")){let d=a?.ambient,h={type:this.still||this.eink?"none":d?.type??"signature",strength:d?.strength??1,speed:d?.speed??"slow",color:d?.color},m=this.bandMotion==="scroll"&&e?.ticker!==!1,u=this.bandMotion!=="none"&&e?.ticker!==!1,v=$t.find(b=>b.id===n.theme);this.ctx=this.config?{forecasts:this.forecasts,config:this.config,preview:this.preview,ambient:h,displayId:e?.id,ticker:m,tickerFade:u,tiles:!!v?.tiles,flap:!!v?.flap,still:this.still||this.eink,lite:Bl()||this.streamMode,saver:e?.lite??this.saver,gap:this.config.design?.gap,theme:this.theme,discreet:this.guest||this.kids}:void 0,t.has("config")&&this.photos.reload(!0)}this.applyMode(n.light),(t.has("hass")||t.has("config"))&&this.hostLook.watchCover(),this.hostLook.watchPhoto(),this.updateShift();let o=e?.night?.entity,l=!!o&&this.hass?.states[o]?.state==="on";if(!this.started&&this.hass&&this.config&&e)this.started=!0,this.night=l,this.restart();else if(this.started&&this.fixedPage&&t.has("config")&&!t.has("fixedPage")&&l===this.night){let d=this.pageById(this.fixedPage),h=u=>[u?.background?.layout,...u?.background?.mix??[]].join(),m=h(this.layers.find(u=>!u.leaving)?.page);if(d){let u=Li(d);this.layers.some(v=>!v.leaving&&v.bare)&&(this.ground=u),this.layers=this.layers.map(v=>v.leaving?v:{...v,page:d,bare:v.bare&&!!u})}d&&this.preview&&m!==h(d)&&this.replay()}else this.started&&(l!==this.night||t.has("config")||t.has("fixedPage")||t.has("displayId"))&&(this.night=l,this.restart())}applyMode(t){let e=this.config?.design,a=this.hass?.states["sun.sun"]?.state==="below_horizon",n=this.display?.mode??e?.mode??(t?"light":"auto"),r=this.modeOverride??(n==="auto"?a?"dark":"light":n),o=(e?.evening??"sun")==="sun"&&a&&r==="dark";if(r===this.mode){this.modeTimer||(this.evening=o);return}if(!this.started||this.preview){clearTimeout(this.modeTimer),this.modeTimer=void 0,this.dimming=!1,this.mode=r,this.evening=o;return}if(this.modeTimer)return;let l=document;if(l.startViewTransition&&!this.eink&&!matchMedia("(prefers-reduced-motion: reduce)").matches){ah(),this.modeTimer=-1,l.startViewTransition(async()=>{this.mode=r,this.evening=o,await this.updateComplete}),window.setTimeout(()=>this.modeTimer=void 0,2e3);return}this.dimming=!0,this.modeTimer=window.setTimeout(()=>{this.modeTimer=void 0,this.dimming=!1,this.requestUpdate(),this.mode=r,this.evening=o},1600)}showMessage(t){let e=this.config?.notify??{},a={id:t.id,kind:"info",enabled:!0,where:"",title:t.title||t.message||"",message:t.title?t.message:void 0,image:t.image,icon:t.icon??e.icon??"mdi:message-text-outline",duration:t.duration??e.duration??30,sound:t.sound??e.sound,reminder:e.reminder,info_layout:t.layout??e.layout,later:e.later,at_night:t.at_night??e.at_night,target:t.target??e.target,displays:t.displays};this.fire(a)}measureBusy(){if(this.pip||this.media||this.alarm||this.takeover||this.controlOpen)return;let t=this.renderRoot.querySelector(".stage"),e=(t?.getBoundingClientRect().width??0)/(t?.offsetWidth||1);if(!t||!e)return;let a=t.querySelector(".mmini:not(.leaving)"),n=parseFloat(this.style.getPropertyValue("--af-dock"))||0,{lift:r}=this.dock,o={w:0,h:0,top:!1,left:!1,dock:n,lift:r};if(a){let l=a.classList.contains("size-small")?.8:a.classList.contains("size-large")?1.3:1,d=("currentCSSZoom"in a?1:l)/e,h=a.getBoundingClientRect(),m=u=>Math.ceil((u*d+32*l)/8)*8;o={w:m(h.width),h:m(h.height),top:/pos-top/.test(a.className),left:/pos-\w+-left/.test(a.className),dock:n,lift:r}}JSON.stringify(o)!==JSON.stringify(this.occupied)&&(this.occupied=o)}updated(){this.renderRoot.querySelectorAll(".dm:not(.leaving)").forEach(e=>{let a=`${e.querySelector("h2")?.textContent}|${e.querySelector(".dacts")?.childElementCount}|${e.offsetWidth}x${e.offsetHeight}|${document.fonts?.status}`;e.dataset.fit!==a&&(e.dataset.fit=a,Tl(e))}),this.screen.updateOff(),this.screen.updatePresence(),this.screen.updateLevel(),this.link.watch(),this.notices.subscribe();let t=this.eink?"bar":on(this.theme,this.display?.design?.ticker_look??this.config?.design.ticker_look);this.dock.afterUpdate(t,{large:1.35,xlarge:1.7}[this.display?.design?.ticker_size??this.config?.design.ticker_size]??1),this.measureBusy(),this.hostLook.apply()}get dusk(){if(this.config?.design?.evening!=="flow"||this.eink)return 0;let t=this.currentPageId?this.pageById(this.currentPageId):void 0;if(t?.background?.type==="photo"&&t.background.original)return 0;let e=Number(this.hass?.states["sun.sun"]?.attributes.elevation);return Number.isFinite(e)?Math.max(0,Math.min(1,(8-e)/14)):0}transitionFor(t){let e={...us,...en(this.theme),...this.config?.design.transition,...this.display?.transition,...t.transition},a=Math.max(.2,Math.min(10,Number(e.duration)||us.duration));return this.eink?{type:"fade",duration:0}:(e.type==="random"&&(e.type=gs[Math.floor(Math.random()*gs.length)]),e.type==="blur"&&(Bl()||this.streamMode||this.ctx?.saver)&&(e.type="fade"),{type:e.type??"fade",duration:this.preview?Math.min(.5,a):a})}restart(){this.closeDetail(),clearTimeout(this.takeoverTimer),this.takeover=void 0,this.idx=-1,this.next()}waitsForVideo(t){return!!t&&!this.ctx?.still&&t.widgets.some(e=>e.type==="newsvideo"&&e.options?.until_end)}pageMs(t,e){return this.waitsForVideo(t)?le.VIDEO_MAX_MS*this.speed:(e??t.duration??30)*1e3*this.speed}videoOver(){clearTimeout(this.rotationTimer),this.next()}replay(){let t=this.layers.filter(a=>!a.leaving).at(-1)?.page;if(!t)return;let e=this.nextAt;this.show(t,this.why),this.nextAt=e}scheduleNext(t){clearTimeout(this.rotationTimer),this.nextAt=Date.now()+t,this.rotationTimer=window.setTimeout(()=>{this.nextAt=0,this.next()},t)}skipReason(t,e,a=new Date){let n=this.display,r=this.pageById(t.page);if(!r)return c("die Seite gibt es nicht mehr");if(t.at?.length)return c("kommt nur um {times}",{times:t.at.join(", ")});if(t.follows)return c("kommt nur direkt nach \u201E{page}\u201C",{page:this.pageById(t.follows)?.name??t.follows});if(this.isHidden(r))return c("privat");if(!this.pageAllowed(r))return c("nicht \u201EF\xFCr Kinder\u201C");let o={display:n.id,orientation:this.orient},l=[...t.show_if??[],...r.show_if??[]].filter(h=>!At(this.hass,h,o));if(l.length){let h=l.map(m=>"entity"in m&&m.entity?Y(this.hass,m.entity):m.condition==="time"?c("Uhrzeit"):"").filter(Boolean);return h.length?c("Bedingung nicht erf\xFCllt ({names})",{names:[...new Set(h)].join(", ")}):c("Bedingung nicht erf\xFCllt")}let d=this.ruleReason(t,e,!0,a);return d||((this.passes.get(e)??0)%(t.every??1)?c("nur jede {n}. Runde",{n:t.every}):null)}explain(t=Date.now()){let e=this.display;if(!e)return[];let a=this.currentPageId,n=this.takeover,r=this.resting&&!!e.presence?.entities?.length,o=e.brightness,l=o?.entity?parseFloat(this.hass?.states[o.entity]?.state??""):NaN,d=this.night||this.fixedPage||n?[]:e.playlist.flatMap((h,m)=>{if(h.page===a)return[];let u=this.skipReason(h,m,new Date(t));return u?[{page:this.pageById(h.page)?.name??h.page,reason:u}]:[]});return Il({page:this.pageById(a)?.name,why:this.why.page===a?this.why:{kind:"start"},moment:n&&n.ev.id!=="__wake"?{title:n.ev.title||n.ev.name||n.ev.id,trigger:n.ev.entity?Y(this.hass,n.ev.entity):void 0}:void 0,paused:this.paused,guest:this.guest,kids:this.kids,night:this.night&&e.night?.entity?Y(this.hass,e.night.entity):void 0,nextAt:this.nextAt,now:t,shade:this.screen.shade(),restingMin:r?Math.round((t-this.screen.lastPresent)/6e4):void 0,lux:Number.isFinite(l)?l:void 0,offlineSince:this.link.since||void 0,skipped:d})}next(){this.step(1)}prev(){this.step(-1)}browse(t){this.step(t,ih)}step(t,e){clearTimeout(this.rotationTimer);let a=this.display;if(!a||this.takeover)return;if(this.fixedPage){let u=this.pageById(this.fixedPage);u&&this.show(u,{kind:"fixed"});return}if(this.night){let u=this.pageById(a.night?.page);this.show(u&&!this.isHidden(u)?u:bs,{kind:"night"});return}let n=this.resting&&a.presence?.idle==="page"?this.pageById(a.presence.idle_page):void 0;if(n&&!this.isHidden(n)){this.show(n,{kind:"rest"});return}let r=a.playlist,o={display:a.id,orientation:this.orient},l=(u,v)=>!!v&&this.pageAllowed(v)&&tt(this.hass,u.show_if,o)&&tt(this.hass,v.show_if,o),d=t>0&&e===void 0;if(d&&!this.paused&&this.showSlot())return;let h=d&&!this.paused&&this.photosLeft>0?this.pageById(this.currentPageId):void 0;if(h&&this.pageAllowed(h)&&tt(this.hass,h.show_if,o)){this.photosLeft--,this.show(h,this.why),this.scheduleNext(this.pageMs(h,r[this.idx]?.page===h.id?r[this.idx].duration:void 0));return}let m=this.chainFrom;if(this.chainFrom=void 0,d&&m){let u=r.findIndex((v,b)=>v.follows===m&&l(v,this.pageById(v.page))&&!this.ruleReason(v,b,!0));if(u>=0){let v=this.pageById(r[u].page);this.show(v,{kind:"chain",detail:this.pageById(m)?.name??m}),this.markShown(r[u],u),this.paused?this.pausedPage=v.id:this.scheduleNext(this.pageMs(v,r[u].duration));return}}if(d&&!this.boosted){let u=this.currentPageId,v=r.map(b=>[b,this.pageById(b.page)]).find(([b,y])=>y?.boost_if?.length&&y.id!==u&&l(b,y)&&tt(this.hass,y.boost_if,o));if(v){this.boosted=!0,this.show(v[1],{kind:"boost"}),this.paused?this.pausedPage=v[1].id:this.scheduleNext(this.pageMs(v[1],v[0].duration));return}}this.boosted=!1;for(let u=0;u<r.length;u++){this.idx=(((this.idx<0&&t<0?0:this.idx)+t)%r.length+r.length)%r.length;let v=r[this.idx],b=this.pageById(v.page);if(!(v.at?.length||d&&v.follows)&&l(v,b)&&!this.ruleReason(v,this.idx,d)){if(d&&(v.every??1)>1){let y=this.passes.get(this.idx)??0;if(this.passes.set(this.idx,y+1),y%v.every!==0)continue}d&&this.markShown(v,this.idx),this.show(b,d?{kind:"list",detail:`${this.idx+1}/${r.length}`}:{kind:"browse"},t<0),this.paused?this.pausedPage=b.id:this.scheduleNext(e!==void 0?e*1e3*this.speed:this.pageMs(b,v.duration));return}}this.scheduleNext(6e4)}ruleReason(t,e,a,n=new Date){if(t.weekdays?.length&&!t.weekdays.includes(De[n.getDay()]))return c("nur {days}",{days:Qa(t.weekdays)});let r=a?this.pageById(t.page):void 0;if(r&&ue(this.hass,r))return c("heute kein besonderer Tag");let o=a?this.shown.get(`${e}:${t.page}`):void 0;return o?t.gap&&n.getTime()-o.last<t.gap*6e4?c("fr\xFChestens wieder um {time}",{time:W(new Date(o.last+t.gap*6e4))}):t.per_day&&o.day===n.toDateString()&&o.count>=t.per_day?c("heute schon {n}\xD7 gezeigt",{n:o.count}):t.new_if&&this.hass?.states[t.new_if]&&o.seen===this.newSig(t.new_if)?c("nichts Neues bei {entity}",{entity:Y(this.hass,t.new_if)}):null:null}newSig(t){let e=this.hass?.states[t];return e?`${e.state}|${e.last_changed}`:""}markShown(t,e,a=new Date){let n=`${e}:${t.page}`,r=a.toDateString(),o=this.shown.get(n);this.shown.set(n,{last:a.getTime(),day:r,count:o?.day===r?o.count+1:1,seen:t.new_if?this.newSig(t.new_if):void 0}),this.chainFrom=t.page}checkSlots(t=new Date){let e=this.display;if(!e||this.preview||this.fixedPage||this.night||this.paused||this.takeover)return;let a=`${String(t.getHours()).padStart(2,"0")}:${String(t.getMinutes()).padStart(2,"0")}`,n=`*:${a.slice(3)}`,r={display:e.id,orientation:this.orient},o=[];if(e.playlist.forEach((d,h)=>{if(!d.at?.includes(a)&&!d.at?.includes(n))return;let m=`${h}@${t.toDateString()} ${a}`,u=this.pageById(d.page);this.slotsDone.has(m)||!u||!this.pageAllowed(u)||this.ruleReason(d,h,!0,t)||!tt(this.hass,d.show_if,r)||!tt(this.hass,u.show_if,r)||(this.slotsDone.add(m),this.slotsDone.size>200&&(this.slotsDone=new Set([...this.slotsDone].slice(-50))),o.push({item:d,i:h,hm:a}))}),!o.length)return;let l=this.slotQueue.length>0;this.slotQueue.push(...o),l||this.showSlot()}showSlot(){for(let t=this.slotQueue.shift();t;t=this.slotQueue.shift()){let e=this.pageById(t.item.page);if(!(!e||!this.pageAllowed(e)))return this.markShown(t.item,t.i),this.show(e,{kind:"slot",detail:t.hm}),this.scheduleNext(this.pageMs(e,t.item.duration)),!0}return!1}get currentPhotoUrl(){return this.layers.filter(t=>!t.leaving).at(-1)?.photo?.url}get currentPageId(){return this.layers.filter(t=>!t.leaving).at(-1)?.page.id}get busy(){return!!(this.alarm||this.pip||this.notice||this.takeover||this.media||this.controlOpen||this.popup||this.detail||this.tickerDetail||this.ask||this.talking)}showPage(t,e=!1){let a=this.pageById(t);if(!a||!this.pageAllowed(a))return;e&&(this.endVoice(),this.wakeScreen()),this.closeDetail(),clearTimeout(this.rotationTimer),clearTimeout(this.takeoverTimer),this.takeover=void 0,this.chainFrom=void 0;let n=this.display?.playlist??[],r=n.findIndex(o=>o.page===t);r>=0&&(this.idx=r),this.boosted=!1,this.show(a,{kind:"jump"}),this.paused?this.pausedPage=t:this.scheduleNext(this.pageMs(a,r>=0?n[r].duration:void 0))}pageAllowed(t){return this.isHidden(t)?!1:!this.kids||t.kids===!0||!this.config?.pages.some(e=>e.kids)}isHidden(t){return(this.guest||this.kids)&&!!t.private}leaveHidden(){let t=this.pageById(this.currentPageId);!t||this.fixedPage||this.pageAllowed(t)||(this.takeover?this.closeTakeover():this.next())}setKids(t){t!==this.kids&&(this.kids=t,this.endVoice(),this.pin.forget(),this.closeDetail(),this.ctx&&(this.ctx={...this.ctx,discreet:this.guest||this.kids}),this.requestUpdate(),this.leaveHidden())}setGuest(t){t!==this.guest&&(this.guest=t,this.endVoice(),this.pin.forget(),this.closeDetail(),this.ctx&&(this.ctx={...this.ctx,discreet:this.guest||this.kids}),this.requestUpdate(),this.leaveHidden())}wakeScreen(){if(!this.screen.wantsOff())try{ys()?.turnScreenOn?.()}catch{}}control(t){let e=t.action??"next";e==="next"||e==="prev"?this.browse(e==="next"?1:-1):e==="pause"?this.togglePause():e==="page"&&t.page&&this.jumpTo(t.page),this.wakeScreen()}jumpTo(t){let e=this.pageById(t);e&&!this.pageAllowed(e)?this.showToast(c("Diese Seite ist gerade ausgeblendet")):this.showPage(t)}async togglePause(){!this.hass||!this.display||(await this.hass.callWS({type:"ambiframe/display/pause",display_id:this.display.id,paused:!this.paused}).catch(()=>{}),this.showToast(this.paused?c("Weiter geht's"):c("Angehalten")))}setPaused(t){if(t===this.paused)return;if(this.paused=t,this.requestUpdate(),clearTimeout(this.rotationTimer),t){this.pausedPage=this.currentPageId;return}if(this.pausedPage=void 0,this.takeover||this.night||this.fixedPage)return;let e=this.pageById(this.currentPageId),a=this.display?.playlist[this.idx];e&&this.scheduleNext(this.pageMs(e,a?.page===e.id?a.duration:void 0))}get shownPhotos(){let t=this.layers.filter(a=>!a.leaving).at(-1)?.photo;return!t||this.config?.photos?.hide===!1?[]:[t,...t.more??[],...t.pair?[{id:t.pairId,url:t.pair}]:[]].flatMap(({id:a,url:n})=>a?[{id:a,url:n}]:[])}async hidePhoto(t,e=!0){try{await this.hass?.callWS({type:"ambiframe/photos/hide",photo:t,on:e}),e?this.showToast(c("Dieses Foto kommt nicht mehr"),!1,()=>{this.hidePhoto(t,!1)}):this.showToast(c("Das Foto kommt wieder"))}catch(a){this.showToast(c("Fehlgeschlagen: {error}",{error:It(a)}),!0)}}photoHidden(t,e){let a=this.layers.filter(o=>!o.leaving).at(-1),n=e&&[a?.photo,...a?.photo?.more??[]].some(o=>o?.id===t||o?.pairId===t);if(this.photos.hide(t,e),e&&this.pendingPhoto?.photo.id===t&&(this.pendingPhoto=void 0),!n||!a)return;let r=this.nextAt;this.show(a.page,this.why),r&&this.scheduleNext(Math.max(r-Date.now(),1e4))}async loadPhoto(){let t=await this.photos.next(),e=t?await Ht(t.url):null;return t&&!e&&(this.photos.reload(),t=await this.photos.next(),e=t?await Ht(t.url):null),t&&e?{photo:t,size:e}:null}async loadGroup(t,e){let a=await this.photos.group(t,this.orient==="portrait",e);if(!a)return null;let n=await Promise.all(a.map(l=>Ht(l.url)));if(n.some(l=>!l))return this.photos.reload(),null;let[r,...o]=a.map((l,d)=>({...l,...n[d]}));return{photo:{...r,more:o,credit:a.map(l=>l.credit).filter(Boolean).join(" \xB7 ")},size:n[0]}}async loadScene(t,e){if(fa[t]===1)return this.loadPhoto();let a=this.nextAt?(this.nextAt-Date.now())/1e3:e.duration,n=await this.photos.group(t==="story"?"day":"collage",this.orient==="portrait",Hn(t,a,e.background.pace,this.ctx?.lite));if(!n)return this.loadPhoto();let r=new Promise(h=>setTimeout(()=>h(null),ph)),o=await Promise.all(n.map(h=>Promise.race([Ht(h.url),r]))),[l,...d]=n.flatMap((h,m)=>o[m]?[{...h,...o[m]}]:[]);return l?{photo:{...l,...d.length&&{more:d}},size:{w:l.w,h:l.h}}:(this.photos.reload(),this.loadPhoto())}async loadQuiz(t){let{quiz:e,quiz_every:a}=t.background;if(!e||t.palette==="night"||!this.preview&&!this.layers.length)return null;let n=Math.max(1,Number(a??4));if(!this.preview&&this.quizTurn++%n!==1%n)return null;let r=this.nextAt?(this.nextAt-Date.now())/1e3:t.duration,o=await this.photos.quiz(e,Math.round(Math.min(25,Math.max(8,r*.55))));!o&&this.preview&&this.showToast(c("Foto-R\xE4tsel: Daf\xFCr braucht es Fotos mit Datum oder Ort aus mindestens drei Jahren oder Orten"));let l=o?await Ht(o.url):null;return!o||!l?null:(this.nextAt&&r<18&&this.scheduleNext(18e3),{photo:o,size:l})}async show(t,e,a=!1){let n=t.background?.type==="photo"?An(t.background,this.lastLayout):void 0,r=si(n)?n:void 0;t.id!==this.currentPageId&&(this.photosLeft=t.background?.type==="photo"&&!r?(t.background.photo_count??1)-1:0),this.why={...e,page:t.id,at:Date.now()},this.nextAt=0;let o=++this.layerSeq,l=[...t.widgets??[],...this.fixedTiles].map(k=>k.type);this.farView&&this.farMainOf(t)&&l.push("important"),ct(l);let d=null;if(t.background?.type==="photo"){let k=await this.loadQuiz(t);if(o!==this.layerSeq)return;k&&(n=r=void 0);let _=n==="collage"||n==="row",S=t.background.layout==="mix"?1:t.background.group_every??3,O=_&&!S&&!this.preview&&this.layers.length?this.lastMix=Nn(this.lastMix):void 0,K=_&&(this.preview||!!this.layers.length&&(O?O>1:this.groupTurn++%S===0)),N=r&&(this.preview||this.layers.length)?await this.loadScene(r,t):K?await this.loadGroup(n,O):null;if(o!==this.layerSeq)return;let A=this.pendingPhoto&&Date.now()-this.pendingPhoto.at<5*6e4?this.pendingPhoto:void 0,X=k||N?Promise.resolve(k??N):A?Promise.resolve(A):this.loadPhoto(),G=this.layers.length?void 0:new Promise(R=>setTimeout(()=>R("late"),ch)),ot=await(G?Promise.race([X,G]):X);ot==="late"&&X.then(R=>{if(!R||o!==this.layerSeq)return;this.pendingPhoto={...R,at:Date.now()};let j=this.nextAt;this.show(t,e),this.nextAt=j});let J=ot==="late"?null:ot;!N&&!k&&(this.pendingPhoto=void 0);let z=J&&n&&!r&&t.background.frame==="mix"?this.lastLook=Wn(n,this.lastLook):void 0;J&&(this.lastLayout=n),d=J&&{...J.photo,...J.size,look:z,layout:n},d&&r&&(d.scene=(d.more?.length??0)+1>=fa[r]?r:"float");let P=this.config?.photos?.portrait??"pair",E=this.getBoundingClientRect();if(J&&d&&!N&&!r&&n!=="mat"&&(!z||z==="full")&&P!=="fill"&&ba(J.size)&&E.width>E.height){let R=P==="pair"&&!k?await this.loadPhoto():null;R&&ba(R.size)&&R.photo.url!==d.url?d={...d,pair:R.photo.url,pairId:R.photo.id,credit:[d.credit,R.photo.credit].filter(Boolean).join(" \xB7 ")}:(k||(this.pendingPhoto=R&&R.photo.url!==d.url?{...R,at:Date.now()}:void 0),d={...d,fit:!0})}}if(yr(l)||await Promise.race([ct(l),new Promise(k=>setTimeout(k,dh))]),d&&t.background?.smart_place&&await Promise.race([Yt(d.url),new Promise(k=>setTimeout(k,1200))]),o!==this.layerSeq)return;d?.more&&!r&&this.nextAt&&this.scheduleNext((this.nextAt-Date.now())*1.5);let h=this.transitionFor(t),m=this.layers.filter(k=>!k.leaving).at(-1),u=(k,_)=>this.farView&&this.near!==_&&!!this.farMainOf(k),v=m&&!u(m.page,m.key)&&!u(t)&&["fade","blur","morph"].includes(h.type)&&h.duration?El(m.page,t,this.orient,h.type==="morph"):void 0,b=h.type==="morph"&&v&&m?this.boxesOf(m.key,v.pairs):void 0,y=Li(t),w=!!y&&(!m?.bare||JSON.stringify(y)===JSON.stringify(this.ground));w&&(this.ground=y);let x=["curtain","light","circle"].includes(h.type)?0:w||["depth","morph","cascade"].includes(h.type)?.24:.62,M=Math.round(h.duration*x*100)/100;d?.scene&&(d.secs=Math.max(8,(this.nextAt?(this.nextAt-Date.now())/1e3:t.duration)-M));let T={key:o,page:t,photo:d,leaving:!1,trans:h,delay:M,at:performance.now()+M*1e3,back:a,keep:v?.next,from:b,bare:w};m&&(this.changedAt=Date.now()),this.smooth.watch(),this.layers=[...this.layers.filter(k=>!k.leaving).map(k=>({...k,leaving:!0,trans:h,back:a,keep:k===m?v?.prev:void 0,reveal:w})),T],window.setTimeout(()=>{let k=this.layers.filter(S=>!S.leaving||S.key>=o),_=k.length===1&&k[0].key===o?Li(k[0].page):void 0;_&&(this.ground=_),this.layers=_?[{...k[0],bare:!0}]:k},h.duration*1e3+150),window.setTimeout(()=>{this.layers=this.layers.map(k=>k.key===o?{...k,delay:0}:k)},M*1e3+8e3),!this.preview&&this.tilesFor!==this.config&&(this.tilesFor=this.config,window.setTimeout(()=>{this.loadRest()},hh)),this.dispatchEvent(new CustomEvent("af-page",{detail:t.id,bubbles:!0,composed:!0}))}async loadRest(){let t=this.config,e=new Set((t?.pages??[]).flatMap(a=>(a.widgets??[]).map(n=>n.type)));t?.design.news_band?.enabled&&e.add("news"),this.eventsForDisplay().some(a=>a.kind==="media")&&e.add("media"),this.farView&&e.add("important");for(let a of e)await ct([a])}boxesOf(t,e){let a=[...this.renderRoot.querySelectorAll("af-page")].find(r=>Number(r.dataset.key)===t),n=new Map;for(let[r,o]of e){let l=a?.renderRoot.querySelector(`.cell[data-widget="${CSS.escape(o)}"]`);l&&n.set(r,{x:l.offsetLeft,y:l.offsetTop,w:l.offsetWidth,h:l.offsetHeight})}return n}eventsForDisplay(){let t=this.display;return!t||!this.config?[]:this.config.events.filter(e=>e.enabled!==!1&&(t.events==="all"||t.events.includes(e.id))&&(!e.displays||e.displays.includes(t.id)))}processChanges(t,e){if(this.fixedPage)return;for(let n of this.eventsForDisplay())for(let r of _t(n)){let o=t.states[r],l=e.states[r];if(n.kind==="media"){let d=kt(l);d&&d!==kt(o)&&this.fire(n,o,l);continue}if(!(!o||!l||o.state===l.state)&&!(this.link.holdUntil>Date.now()&&(o.state==="unavailable"||o.state==="unknown"))){if(Fo(n,o,l)){this.fire(n,o,l);continue}n.to!=="*"&&(n.kind==="info"&&n.from&&l.state===n.from&&n.reminder_clear!==!1&&this.removeChip(n.id),this.alarm?.ev.id===n.id&&l.state!==n.to&&!this.alarm.closed&&(n.hold_after!==void 0||this.moments.lookFor(n)!=="urgent")&&this.holdAlarm(),this.takeover?.ev.id===n.id&&l.state!==n.to&&this.checkTakeover())}}let a=this.pip?.ev.text;if(this.pip&&a&&e.states[a]!==t.states[a]){let n=this.eventText(this.pip.ev,e);n&&(this.pip={...this.pip,text:n})}}fire(t,e,a){if(t.only_home&&!Object.values(this.hass?.states??{}).some(l=>l.entity_id.startsWith("person.")&&l.state==="home")||!tt(this.hass,t.show_if,{display:this.display?.id,orientation:this.orient}))return;if(t.kind==="control")return this.control(t);let n=this.preview?0:Jo(this.config,this.display?.id,t,this.hass);if(n===null)return;if(n>0){let l=Date.now();window.setTimeout(()=>(this.doneAt.get(t.id)??0)<l&&this.fire({...t,target:"all"},e,a),n*1e3*this.speed);return}if(t.kind==="page"&&t.page&&this.pageById(t.page)&&!this.pageAllowed(this.pageById(t.page))||this.kids&&(t.kids??t.kind!=="live")===!1)return;let r=this.inQuiet(t);if(r&&t.quiet_action==="skip")return;let o=t.at_night??t.kind==="alarm";if(this.night&&!o){t.kind==="info"&&(this.addChip(t,new Date),this.notices.remember(t));return}if(!(t.kind==="live"&&this.snoozed(t.id))){if(t.kind!=="media"&&this.notices.remember(t),t.sound&&t.kind!=="media"&&!r&&!this.displayMuted()&&this.ring(t),t.kind==="media"){a&&(t.style!=="mini"||t.mini_full)&&this.music.queue(t,a.entity_id);return}if(this.screen.wakeUp(),(t.kind==="alarm"||t.kind==="live")&&t.camera&&!(this.pip?.ev.id===t.id||this.alarm?.ev.id===t.id)&&this.fetchPoster(t),t.kind==="alarm")this.openAlarm(t);else if(t.kind==="live"){let l=this.pip?.ev.id===t.id,d=this.lastFired.get(t.id)??0;if(!l&&t.cooldown&&Date.now()-d<t.cooldown*1e3)return;this.lastFired.set(t.id,Date.now()),this.openPip(t)}else if(t.kind==="page"){if(!this.openTakeover(t))return}else if(t.kind==="effect")this.openEffect(t);else{let l=a?new Date(a.last_changed):new Date,d=e&&a&&Ga(t)?l.getTime()-new Date(e.last_changed).getTime():void 0,h=t.cost?parseFloat(this.hass?.states[t.cost]?.state??""):NaN;this.openNotice(t,l,d,Number.isFinite(h)&&h>0?h:null)}this.wakeScreen()}}eventText(t,e=this.hass){if(t.message)return t.message;if(!t.text)return"";let a=e?.states[t.text],n=t.text_attribute?a?.attributes[t.text_attribute]:a?.state;return n==null||n==="unknown"||n==="unavailable"?"":String(n)}inQuiet(t){return!!(t.quiet?.after||t.quiet?.before)&&At(this.hass,{condition:"time",after:t.quiet.after,before:t.quiet.before})}displayMuted(){if(Date.now()<this.muteUntil)return!0;let t=this.display?.sound;return t?t.mute?!0:!!(t.quiet?.after||t.quiet?.before)&&At(this.hass,{condition:"time",after:t.quiet.after,before:t.quiet.before}):!1}volumeFor(t){return(t.volume??70)*(this.display?.sound?.volume??100)/100}showing(t){return[this.alarm?.ev,this.pip?.ev,this.notice?.ev,this.takeover?.ev].some(e=>e?.id===t.id)}ring(t){clearInterval(this.ringTimer),this.ringFor=t.id;let e=()=>{Ya(t.sound,this.volumeFor(t),{hass:this.hass,library:this.config?.sounds})};e();let a=t.sound_repeat??(t.sound==="alarm"&&t.kind==="alarm"?"loop":"once");if(a==="once")return;let n=a==="loop"?1/0:Number(a)-1,r=Date.now()+12e4;this.ringTimer=window.setInterval(()=>{if(n<=0||Date.now()>r||a==="loop"&&!this.showing(t)){clearInterval(this.ringTimer);return}n-=1,e()},(t.sound_interval??4)*1e3)}testEvent(t){let e=typeof t=="string"?this.config?.events.find(a=>a.id===t):t;if(e){if(e.kind==="control")return this.control(e);if(e.sound&&e.kind!=="media"&&this.ring(e),e.kind==="info")this.closePip(),this.openNotice(e,new Date,Ga(e)?102*6e4:void 0,e.cost?.63:null);else if(e.kind==="live")this.openPip(e);else if(e.kind==="page")this.openTakeover(e,!0);else if(e.kind==="effect")this.openEffect(e);else if(e.kind==="media"){let a=_t(e).find(n=>kt(this.hass?.states[n]));this.music.open(e,a??_t(e)[0]??"media_player.demo",{force:!0,demo:!a})}else this.openAlarm(e)}}openEffect(t){this.eink&&(!t.title||this.moments.lookFor(t)==="classic")||(clearTimeout(this.effectTimer),this.effect={ev:t,at:new Date,seq:++this.seq},this.effectTimer=window.setTimeout(()=>{this.effect=void 0,this.requestUpdate()},this.secs(t.duration??30)*1e3),this.requestUpdate())}openThings(t){return xl(t,this.moments.motif(t),this.hass).filter(e=>fs([e],this.hass))}checkClosed(){let t=n=>!!n?.subj?.length&&!n.closed&&!fs(n.subj,this.hass);this.chips.some(t)&&(this.chips=this.chips.filter(n=>!t(n)));let e=this.notice;e&&t(e)&&(clearTimeout(this.waitTimer),clearTimeout(this.noticeTimer),this.notice={...e,closed:!0,wait:void 0,failed:!1,later:!1},this.noticeTimer=window.setTimeout(()=>this.nextNotice(),4e3));let a=this.alarm;a&&t(a)&&(this.alarm={...a,closed:!0},clearTimeout(this.alarmTimer),this.alarmTimer=window.setTimeout(()=>this.closeAlarm(),4e3))}nextNotice(){let t=this.notice?.earlier??[];this.closeNotice();for(let e of[...t].reverse())this.openNotice(e.ev,e.at)}waitForDevice(){clearTimeout(this.waitTimer),this.waitTimer=window.setTimeout(()=>{let t=this.notice;if(!t?.wait||t.closed)return;if(t.subj?.some(a=>/^(clos|open|lock|unlock)ing$/.test(this.hass?.states[a]?.state??""))&&Date.now()-t.wait<9e4)return this.waitForDevice();this.notice={...t,wait:void 0,failed:!0},this.extendNotice(30)},12e3)}extendNotice(t){clearTimeout(this.noticeTimer),this.noticeTimer=window.setTimeout(()=>this.leaveNotice(),Math.max(3,t)*1e3)}secs(t){return Math.max(3,t*this.speed)}fetchPoster(t){if(!t.camera||!this.hass?.callWS)return;this.camPoster.delete(t.id);let e=Date.now()-7e4,a=Date.now()-3e4,n=async r=>{let o=!1;try{let l=await this.hass.callWS({type:"ambiframe/doorlog"}),d=l.find(m=>m.event===t.id&&Date.parse(m.at)>=e),h=d??l.find(m=>m.camera===t.camera&&Date.parse(m.at)>=a);o=!!d,h&&(d||!this.camPoster.has(t.id))&&(this.camPoster.set(t.id,h.url),this.requestUpdate())}catch{}!o&&r>0&&window.setTimeout(()=>{n(r-1)},1e3)};window.setTimeout(()=>{n(19)},500)}openAlarm(t,e=new Date){let a=this.secs(t.max??(this.moments.lookFor(t)==="urgent"&&!this.viewOnly?600:120)),n=this.alarm;this.below=this.below.filter(r=>r.ev.id!==t.id),n&&n.ev.id!==t.id&&!n.closed&&this.moments.lookFor(n.ev)==="urgent"&&(this.below=[...this.below,{ev:n.ev,at:n.at}].slice(-5)),this.closeDetail(),this.changedAt=Date.now(),this.alarm={ev:t,at:e,secs:a,seq:++this.seq,subj:this.openThings(t)},this.closePip(),this.music.close(),this.quickMenu.close(),this.closePopup(),this.closeTickerDetail(),this.notices.open&&this.openHistory(!1),this.ask?.answer(!1),this.parkNotice(),clearTimeout(this.alarmTimer),this.alarmTimer=window.setTimeout(()=>this.missAlarm(),a*1e3)}holdAlarm(){if(!this.alarm)return;let t=this.secs(this.alarm.ev.hold_after??30);this.alarm={...this.alarm,secs:t,seq:++this.seq},clearTimeout(this.alarmTimer),this.alarmTimer=window.setTimeout(()=>this.closeAlarm(),t*1e3)}missAlarm(){this.alarm&&this.moments.lookFor(this.alarm.ev)==="urgent"&&this.addChip(this.alarm.ev,this.alarm.at),this.closeAlarm()}closeAlarm(){clearTimeout(this.alarmTimer),this.alarm&&this.ringFor===this.alarm.ev.id&&(this.alarm.ev.sound_repeat??(this.alarm.ev.sound==="alarm"?"loop":"once"))!=="once"&&(clearInterval(this.ringTimer),Xa()),this.alarm=void 0;let t=this.below.pop();if(t)return this.openAlarm(t.ev,t.at);this.showParked()}openPip(t){if(this.alarm||this.notice&&!this.notice.closed&&this.moments.lookFor(this.notice.ev)==="urgent")return;this.media?.style==="card"&&this.music.close(),this.parkNotice();let e=this.secs(t.duration??30),a=this.pip?.ev.id===t.id?this.pip.text:t.text_attribute&&this.eventText(t)||c("Bewegung erkannt");if(this.pip&&this.pip.ev.id!==t.id&&this.pip.ev.kind==="live"){if(this.pip={...this.pip,...sh(this.pip,t)},!this.pip.full&&(t.both_full||this.pip.ev.both_full))return this.fullPip(t.duration??30);this.pip.full||(clearTimeout(this.pipTimer),this.pipTimer=window.setTimeout(()=>this.closePip(),e*1e3));return}if(this.pip?.full&&this.pip.ev.id===t.id){this.pip={...this.pip,text:a};return}if(this.pip={ev:t,at:new Date,secs:e,seq:++this.seq,text:a,also:this.pip?.ev.id===t.id?this.pip.also:void 0},clearTimeout(this.pipTimer),t.open_full)return this.fullPip();this.pipTimer=window.setTimeout(()=>this.closePip(),e*1e3)}fullPip(t=0){let e=this.pip;if(!e)return;let a=Number(e.ev.full_duration)||t,n=a>0?this.secs(a):0;this.pip={...e,full:!0,secs:n,seq:++this.seq},clearTimeout(this.pipTimer),n&&(this.pipTimer=window.setTimeout(()=>this.closePip(),n*1e3))}closePip(){clearTimeout(this.pipTimer),this.pip=void 0,this.showParked()}park(...t){this.parked=[...this.parked.filter(([e])=>e.id!==t[0].id),t]}parkNotice(){let t=this.notice;if(t){for(let e of[...t.earlier??[]].reverse())this.park(e.ev,e.at);this.park(t.ev,t.at,t.duration,t.cost),this.closeNotice()}}showParked(){if(this.alarm||this.pip||!this.parked.length)return;let t=this.parked;this.parked=[];let e=this.config?.design.moments?.stack!==!1;t.forEach((a,n)=>e||n===t.length-1?this.openNotice(...a):this.addChip(a[0],a[1]))}openNotice(t,e,a,n){if(this.alarm||this.pip)return this.park(t,e,a,n);let r=this.moments.lookFor(t),o=t.reminder!=="off"&&this.display?.reminders!==!1,l=r==="stage"?o?Ml(this.eventText(t)):60:r==="edge"?20:r==="urgent"?this.viewOnly?120:600:60,d=this.secs(t.duration??l),h=this.notice,m=h&&this.config?.design.moments?.stack!==!1?[{ev:h.ev,at:h.at},...h.earlier??[]].filter(u=>u.ev.id!==t.id).slice(0,5):[];if(h&&h.ev.id!==t.id&&!h.closed&&r!=="urgent"&&this.moments.lookFor(h.ev)==="urgent"){this.notice={...h,earlier:[{ev:t,at:e},...(h.earlier??[]).filter(u=>u.ev.id!==t.id)].slice(0,5)};return}r==="edge"&&this.media?.style==="card"&&this.music.close(),clearTimeout(this.waitTimer),this.changedAt=Date.now(),this.notice={ev:t,at:e,secs:d,seq:++this.seq,duration:a,cost:n,earlier:h?.closed?h.earlier:m,subj:this.openThings(t)},clearTimeout(this.noticeTimer),this.noticeTimer=window.setTimeout(()=>this.leaveNotice(),d*1e3)}finish(...t){this.notices.ack(...t),this.tellOthers(t.map(e=>e.id).filter(e=>!this.isBell(e)))}isBell(t){let e=this.config?.events.find(a=>a.id===t);return e?.kind==="alarm"&&this.moments.lookFor(e)!=="urgent"}tellOthers(t){this.preview||!t.length||this.config?.design.moments?.done_everywhere===!1||this.dispatchEvent(new CustomEvent("af-done",{detail:[...new Set(t)],bubbles:!0,composed:!0}))}doneElsewhere(t){let e=n=>!t.includes(n.ev.id);this.notices.ack(...t.map(n=>({id:n})));for(let n of t)this.doneAt.set(n,Date.now());this.parked=this.parked.filter(([n])=>e({ev:n})),this.below=this.below.filter(e),this.chips=this.chips.filter(n=>!t.includes(n.id)),this.chipsOpen&&!this.chips.length&&this.toggleChips(!1);let a=this.laterList();a.every(e)||et(this.laterKey,JSON.stringify(a.filter(e))),this.notice&&(this.notice={...this.notice,earlier:this.notice.earlier?.filter(e)},e(this.notice)||(this.ringFor===this.notice.ev.id&&clearInterval(this.ringTimer),this.nextNotice())),this.alarm&&!e(this.alarm)&&this.closeAlarm()}leaveNotice(){let t=this.notice;if(!t)return;for(let a of[...t.earlier??[]].reverse())this.addChip(a.ev,a.at);let e=this.chips;this.addChip(t.ev,t.at),this.shrinking=this.chips!==e,this.closeNotice()}closeNotice(){clearTimeout(this.noticeTimer),clearTimeout(this.waitTimer),this.notice=void 0}openTakeover(t,e=!1){let a=this.pageById(t.page);if(!a)return!1;let n=Date.now(),r=this.takeover?.ev.id===t.id;return!r&&!e&&t.cooldown&&n-(this.lastFired.get(t.id)??0)<t.cooldown*1e3*this.speed?!1:(clearTimeout(this.rotationTimer),this.takeover={ev:t,firstAt:r?this.takeover.firstAt:n,lastAt:n,test:e},this.layers.find(o=>!o.leaving)?.page.id!==a.id&&this.show(a,{kind:t.id==="__wake"?"wake":"moment",detail:t.title||t.name||t.id,entity:t.entity}),this.checkTakeover(),!0)}checkTakeover(){let t=this.takeover;if(clearTimeout(this.takeoverTimer),!t)return;let{ev:e}=t,a=Date.now(),n=d=>d*1e3*this.speed,r=t.firstAt+n(e.max??600),o=t.test?[]:_t(e).map(d=>this.hass?.states[d]).filter(d=>!!d),l;if(o.some(d=>d.state===e.to))l=r;else{let d=Math.max(t.lastAt,...o.map(h=>new Date(h.last_changed).getTime()));l=Math.min(r,Math.max(t.lastAt+n(e.duration??60),d+n(e.hold_after??0)))}l-a<50?this.closeTakeover():this.takeoverTimer=window.setTimeout(()=>this.checkTakeover(),l-a)}closeTakeover(){let t=this.takeover;if(!t)return;clearTimeout(this.takeoverTimer),this.lastFired.set(t.ev.id,Date.now()),this.takeover=void 0;let e=this.paused?this.pageById(this.pausedPage):void 0;e&&this.pageAllowed(e)?this.show(e,{kind:"jump"}):this.next()}addChip(t,e){if(t.reminder==="off"||this.display?.reminders===!1)return;let a=typeof t.reminder=="number"?Date.now()+t.reminder*6e4*this.speed:void 0;this.chips=[...this.chips.filter(n=>n.id!==t.id),{id:t.id,icon:t.icon,text:t.chip??t.title,at:e,until:a,...t.reminder_clear!==!1&&{subj:this.openThings(t)}}]}openHistory(t){t&&this.alarm||(this.notices.toggle(t),this.toggleChips(!1))}get bandMotion(){return this.streamMode||this.eink?"none":this.display?.profile==="tv"&&this.display.ticker!==!0?"fade":"scroll"}get pageTickers(){let t=this.pageById(this.currentPageId)?.tickers;return{news:t!=="no_news"&&t!=="none",home:t!=="no_home"&&t!=="none"}}get detailOn(){return this.config?.design.ticker_detail!==!1&&!this.preview&&!this.locked}openTickerDetail(t,e){!e||!this.detailOn||(t.stopPropagation(),clearTimeout(this.tickerDetailTimer),this.tickerDetail=e,this.requestUpdate(),this.tickerDetailTimer=window.setTimeout(()=>this.closeTickerDetail(),6e4))}closeTickerDetail(){clearTimeout(this.tickerDetailTimer),this.tickerDetail=void 0,this.requestUpdate()}renderTickerDetail(){let t=this.tickerDetail;return t?p`<div class="ov popup">
      <div class="pbox tdetail">
        <div class="ptitle display">${t.title}</div>
        ${t.body?p`<p class="tbody">${t.body}</p>`:g}
        ${t.rows?.length?p`<div class="trows">${t.rows.map(e=>p`<span>${e.name}</span><b class="num">${e.value}</b>`)}</div>`:g}
      </div>
    </div>`:g}toggleChips(t){clearTimeout(this.chipsTimer),this.chipsOpen=t,t&&(this.chipsTimer=window.setTimeout(()=>this.chipsOpen=!1,2e4))}snoozed(t){try{return(JSON.parse(rt(`ambiframe-snooze-${this.display?.id??""}`)??"{}")[t]??0)>Date.now()}catch{return!1}}snooze(t,e){let a=`ambiframe-snooze-${this.display?.id??""}`,n={};try{n=JSON.parse(rt(a)??"{}")}catch{}n=Object.fromEntries(Object.entries(n).filter(([,r])=>r>Date.now()));for(let r of t)n[r.id]=Date.now()+e*6e4;et(a,JSON.stringify(n)),this.closePip(),this.showToast(c("{name} bis {time} ausgeblendet",{name:t.map(r=>r.title).join(" \xB7 "),time:W(new Date(n[t[0].id]))}))}get laterKey(){return`ambiframe-later-${this.display?.id??""}`}laterList(){try{let t=JSON.parse(rt(this.laterKey)??"[]");return Array.isArray(t)?t:[]}catch{return[]}}laterChoices(t=new Date){let e=this.config?.design.moments,a=(o,l)=>{let[d,h]=o.split(":").map(Number),m=new Date(t);return m.setHours(d,h,0,0),l&&m.setDate(m.getDate()+1),m.getTime()},n=a(e?.evening??"18:00",!1),r=n-t.getTime()>60*6e4?["evening",c("Heute Abend"),n]:["morning",c("Morgen fr\xFCh"),a(e?.morning??"07:00",!0)];return[["10",c("In 10 min"),t.getTime()+10*6e4],["60",c("In 1 Std."),t.getTime()+60*6e4],r]}remindLater(t,e,a){let n=this.laterChoices().find(([l])=>l===a);if(!n)return;let r=t.id.startsWith("notify-")?t:{id:t.id},o=[...this.laterList().filter(l=>l.ev.id!==t.id),{due:n[2],at:e.getTime(),ev:r}];et(this.laterKey,JSON.stringify(o)),this.closeNotice(),this.showToast(c("Kommt wieder um {time}",{time:W(new Date(n[2]))}))}checkLater(t=Date.now()){let e=this.laterList(),a=e.filter(n=>n.due<=t);if(!(!a.length||!this.display)){et(this.laterKey,JSON.stringify(e.filter(n=>n.due>t)));for(let n of a){let r=n.ev.id.startsWith("notify-")?n.ev:this.config?.events.find(o=>o.id===n.ev.id&&o.enabled!==!1);if(r){if(this.night&&!(r.at_night??!1)){this.addChip(r,new Date(n.at));continue}r.sound&&!this.inQuiet(r)&&!this.displayMuted()&&this.ring(r),this.screen.wakeUp(),this.openNotice(r,new Date(n.at)),this.wakeScreen()}}}}pruneChips(){let t=Date.now();this.chips.some(e=>e.until&&e.until<=t)&&(this.chips=this.chips.filter(e=>!e.until||e.until>t))}removeChip(t){this.chips=this.chips.filter(e=>e.id!==t)}showToast(t,e=!1,a){clearTimeout(this.toastTimer),this.toast={text:t,seq:++this.seq,bad:e,undo:a},this.toastTimer=window.setTimeout(()=>this.toast=void 0,a?rh:2600)}confirmFirst(t){return new Promise(e=>{let a=window.setTimeout(()=>n(!1),15e3),n=r=>{clearTimeout(a),this.ask=void 0,e(r)};this.ask={text:t,answer:n}})}closePopup(){clearTimeout(this.popupTimer),this.popup=void 0}get touchLevel(){let t=this.viewOnly?"view":no(this.display);return t==="control"&&(this.guest||this.kids)?"details":t}get locked(){return this.display?.touch==="view"}get voice(){return this.display?.voice?.enabled&&this.touchLevel==="control"?this.display.voice:void 0}openVoice(){if(!(!this.voice||!this.hass)){if(this.preview)return this.showToast(c("Nur Vorschau \u2013 hier wird nichts geschaltet"));if(He(this.hass)==="app")return this.listening(),Bo(this.hass,this.voice.pipeline);this.talking=!0}}renderVoice(){return!this.talking||!this.voice?g:p`<af-voice
      .hass=${this.hass}
      .voice=${this.voice}
      .portrait=${this.orient==="portrait"}
      @af-voice-run=${this.listening}
      @af-voice-close=${this.endVoice}
      @af-voice-speak=${t=>!this.displayMuted()&&void Ya(t.detail,this.volumeFor({}))}
    ></af-voice>`}get rooms(){return this.touchLevel==="control"?(this.config?.rooms??[]).filter(t=>t.entities.length):[]}openRoom(t=this.display?.room){let e=this.rooms;if(!e.length)return;let a=e.findIndex(r=>r.id===t),n=e.map(r=>({id:r.id,type:"controls",options:{title:ye(this.hass,r),entities:r.entities}}));this.music.close(),this.detail={items:n,index:Math.max(0,a),seq:++this.seq,list:a<0&&e.length>1,dashboard:this.display?.control?.enabled!==!1},this.holdForDetail()}get detailIdle(){return ro(this.display,this.detail?.items[0]?.type)}hold(t){this.nextAt&&this.nextAt-Date.now()<t&&this.scheduleNext(t)}get roomGround(){if(this.detail?.items[0].type!=="controls"||this.night||this.display?.touch_ground==="plain")return;let t=this.layers.filter(a=>!a.leaving).at(-1),e=t?.page.background;return e?.type==="photo"?t.photo?"photo":void 0:!e||["none","color"].includes(e.type)?"plain":void 0}renderDetail(){let t=this.detail;if(!t)return g;let e=["camera","newsvideo"].includes(t.items[0].type),a=this.roomGround,n=e||a==="photo";return B(t.seq,p`<af-detail
        class="${n?"onphoto":""} ${a?"over":""} ${!e&&this.night?"night":""}"
        .night=${this.night}
        style=${n?this.moments.onCamera(g):g}
        .hass=${this.hass}
        .ctx=${this.ctx}
        .video=${t.video}
        orient=${this.orient}
        .items=${t.items}
        .index=${t.index}
        .list=${!!t.list}
        .dashboard=${!!t.dashboard}
        .level=${this.touchLevel}
        .parents=${this.touchLevel==="control"||this.touchLevel==="details"&&this.pin.length>0}
        .idle=${this.detailIdle}
        @af-detail-close=${this.closeDetail}
        @af-detail-stay=${this.holdForDetail}
        @af-detail-end=${this.onDetailEnd}
        @af-say=${r=>this.showToast(r.detail.text,r.detail.bad)}
      ></af-detail>`)}mayStart(t){if(this.swallowTap||this.menu)return this.swallowTap||this.quickMenu.close(),this.swallowTap=!1,!1;if(this.viewOnly||this.locked)return!1;if(this.kids)this.showToast(c("Kinder-Modus \u2013 lange dr\xFCcken \xF6ffnet das Men\xFC"));else if(this.guest&&!t)this.showToast(c("Im G\xE4ste-Modus ausgeschaltet"));else return!0;return!1}async bringBack(t){this.toast=void 0;try{await Promise.all(t.map(e=>this.hass?.callService("light","turn_on",e.data??{})))}catch(e){this.showToast(c("Fehlgeschlagen: {error}",{error:It(e)}),!0)}}renderPopup(){let t=this.popup;return t?p`<div class="ov popup">
      <div class="pbox">
        ${t.action.title?p`<div class="ptitle display">${t.action.title}</div>`:g}
        <af-card .hass=${this.hass} .options=${{card:t.action.card}}></af-card>
      </div>
    </div>`:g}renderAsk(){let t=this.ask;return t?t.pin?this.pin.render():p`<div class="ov notice ask">
      <div class="box">
        <h2 class="display">${t.text}</h2>
        <div class="choices">
          <button class="no" @click=${e=>(e.stopPropagation(),t.answer(!1))}>${c("Abbrechen")}</button>
          <button class="yes" @click=${e=>(e.stopPropagation(),t.answer(!0))}>${c("Ja")}</button>
        </div>
      </div>
    </div>`:g}renderRoomHint(){let t=this.display?.room&&this.rooms.find(a=>a.id===this.display.room),e=this.detail||this.menu||this.talking||this.alarm||this.notice||this.pip||this.media||this.popup||this.ask||this.toast||this.takeover||this.notices.open||this.controlOpen;return!t||e||this.preview||this.streamMode||this.still||this.fixedPage||this.night||rt(ws)?g:p`<div class="toast hint" style=${this.occupied?.h&&!this.occupied.top?`bottom:${this.occupied.h+12}px`:g}>${F("bulb")}<span>${c("Antippen \xF6ffnet {room}: Licht, Rolll\xE4den und mehr",{room:ye(this.hass,t)})}</span></div>`}renderToast(){let t=this.toast;return t?B(t.seq,p`<div class="toast ${t.bad?"bad":""} ${t.undo?"undo":""} ${this.alarm||this.detail&&this.orient==="landscape"?"head":""} ${this.night?"night":""}" role="status">${F(t.bad?"warning":"check")}<span>${t.text}</span>${t.undo?p`<button @click=${e=>(e.stopPropagation(),t.undo())}>${F("undo")}${c("R\xFCckg\xE4ngig")}</button>`:g}</div>`):g}openControl(){let t=this.display?.control;this.preview||this.locked||!t?.enabled||this.pin.leave(()=>this.enterControl(t))}enterControl(t){if(this.hasAttribute("app")){Ol(t.dashboard||"/",t.idle??60);return}this.music.close(),this.closeDetail(),this.controlOpen=!0,this.touchControl()}closeControl(){clearInterval(this.controlTimer),this.controlOpen=!1}onFrameLoad(t){try{let e=t.target.contentWindow;for(let a of["pointerdown","touchstart","wheel","keydown"])e?.addEventListener(a,this.touchControl,{passive:!0})}catch{}}onTap(t){if(!this.preview&&this.rooms.length&&!rt(ws)&&(et(ws,"1"),this.requestUpdate()),this.swallowTap){this.swallowTap=!1;return}let e=t.composedPath();if(this.menu){e.some(m=>m.classList?.contains("qmenu"))||this.quickMenu.close();return}let a=m=>e.some(u=>u.classList?.contains(m));if(this.time.on){!a("qtime")&&Date.now()-this.time.releasedAt>400&&this.time.close();return}let n=e.find(m=>m.dataset?.guess)?.dataset.guess;if(n&&!this.locked){e.find(u=>u.tagName==="AF-PHOTO-QUIZ")?.solve(n)&&this.nextAt&&this.nextAt-Date.now()<9e3&&this.scheduleNext(9e3);return}if(this.notices.open){this.notices.tap(e)||this.openHistory(!1);return}if(e.some(m=>m.dataset?.history))return this.openHistory(!0);if(e.some(m=>m.dataset?.open))return this.toggleChips(!0);if(e.some(m=>m.dataset?.clear))return this.finish(...this.chips),this.chips=[],this.toggleChips(!1);let r=e.find(m=>m.classList?.contains("chip"));if(r){this.finish({id:r.dataset.id??""}),this.removeChip(r.dataset.id??""),this.chipsOpen&&this.toggleChips(this.chips.length>0);return}if(this.ask||e.some(m=>m.tagName==="AF-DETAIL"))return;if(this.popup){a("pbox")||this.closePopup();return}if(this.tickerDetail)return this.closeTickerDetail();if(this.alarm){let m=e.find(u=>u.dataset?.reply!==void 0||u.dataset?.answer!==void 0);return m?void this.answer(m):a("ahd")||e.some(u=>u.dataset?.ahd)?(this.alarm={...this.alarm,hd:!this.alarm.hd},this.holdAlarm()):!a("aclose")&&!e.some(u=>u.dataset?.aclose)&&Date.now()-this.alarm.at.getTime()<3e3?void 0:(this.finish(this.alarm.ev),this.closeAlarm())}let o=e.find(m=>m.dataset?.do);if(this.notice&&o)return void this.doNotice(o);let l=e.find(m=>m.dataset?.later)?.dataset.later;if(this.notice&&l)return this.remindLater(this.notice.ev,this.notice.at,l);if(this.notice&&e.some(m=>m.dataset?.more))return this.notice={...this.notice,later:!0},this.extendNotice(30);if(this.notice&&(a("medge")||this.moments.lookFor(this.notice.ev)!=="edge")){if(this.notice.closed)return this.nextNotice();let m=[this.notice.ev,...(this.notice.earlier??[]).map(u=>u.ev)];return e.some(u=>u.dataset?.done)?(this.finish(...m),this.closeNotice()):(this.notices.ack(...m),this.leaveNotice())}if(this.media&&(this.media.style==="fullscreen"||a("mcard")))return this.music.close();let d=e.find(m=>m.dataset?.snooze);if(d&&this.pip)return this.snooze(this.pip.also?[this.pip.ev,this.pip.also]:[this.pip.ev],Number(d.dataset.snooze));if(this.pip&&(a("camfull")||a("pip"))&&this.notices.ack(this.pip.ev,...this.pip.also?[this.pip.also]:[]),a("camfull"))return this.closePip();if(a("pip"))return this.pip?.ev.pip_tap==="close"?this.closePip():this.fullPip();if(this.preview){if(this.toggleNear())return;if(this.display?.room&&this.rooms.length)return this.openRoom();this.locked?this.showToast(c("Nur ansehen \u2013 hier schaltet und \xF6ffnet sich nichts")):!this.viewOnly&&this.touchLevel==="view"&&this.showToast(c("Gro\xDFansicht ist hier aus: Ger\xE4t \u2192 Was darf man hier?"));return}if(this.locked)return void this.toggleNear();if(this.kids){!this.toggleNear()&&this.touchable&&this.showToast(c("Kinder-Modus \u2013 lange dr\xFCcken \xF6ffnet das Men\xFC"));return}let h=e.find(m=>m.classList?.contains("mmini"));if(h?.dataset.entity){this.onAction(new CustomEvent("af-action",{detail:{action:{action:"more_info",entity:h.dataset.entity}}}));return}if(this.display?.control?.mode==="screensaver"&&ys()?.stopScreensaver)return this.pin.leave(()=>ys()?.stopScreensaver?.());!this.controlOpen&&this.quickMenu.offerIntro()||this.toggleNear()||this.controlOpen||(this.display?.room&&this.rooms.some(m=>m.id===this.display.room)?this.openRoom():this.openControl())}get farView(){return this.display?.far_view!==!1}farMainOf(t){return Jt(this.link.hass,t,{display:this.display?.id,orientation:this.orient})}toggleNear(){let t=this.layers.filter(e=>!e.leaving).at(-1);return!t||this.viewOnly||!this.farView||!this.farMainOf(t.page)?!1:(clearTimeout(this.nearTimer),this.near===t.key?this.display?.control?.enabled?!1:(this.near=void 0,!0):(this.near=t.key,this.nearTimer=window.setTimeout(()=>this.near=void 0,xs),this.nextAt&&this.nextAt-Date.now()<xs&&this.scheduleNext(xs),!0))}noticeActions(t){let e=!this.viewOnly&&!this.locked&&!this.kids&&(!this.guest||!!t.guest_answers);return t.kind==="info"&&e?(t.answers??[]).slice(0,2):[]}async doNotice(t){let e=this.notice?.ev;if(!e||e.id!==t.dataset.ev)return;let a=this.noticeActions(e)[Number(t.dataset.do)];if(!a)return;let n=a.name||a.title||c("Aktion"),r={...a,title:a.title??a.name,...!a.confirm&&$e(a,this.hass)?{confirm:c("{name} \u2013 wirklich?",{name:n})}:{}},o=this.notice.seq;clearTimeout(this.noticeTimer);let l=this.moments.lookFor(e),d=[a.entity,a.data?.entity_id].flat(),h=l!=="card"&&l!=="headline"&&!!this.notice.subj?.some(v=>d.includes(v)),m=await this.onAction(new CustomEvent("af-action",{detail:{action:r,quiet:h}}));if(!m&&this.notice?.seq===o&&!this.notice.closed&&this.extendNotice(20),!m||this.notice?.ev.id!==e.id)return;this.notices.ack(e);let u=this.notice;if(!u.closed){if(h)return this.notice={...u,wait:Date.now(),failed:!1,later:!1},this.waitForDevice();this.finish(e),this.closeNotice()}}async answer(t){let e=this.alarm?.ev;if(!e)return;if(this.holdAlarm(),t.dataset.reply!==void 0&&e.reply_select){if(this.preview)return this.showToast(`${c("Vorschau")}: ${t.dataset.reply}`);try{await this.hass?.callService(e.reply_select.split(".")[0],"select_option",{entity_id:e.reply_select,option:t.dataset.reply}),this.showToast(c("Antwort wird abgespielt: {text}",{text:t.dataset.reply})),this.tellOthers([e.id])}catch{this.showToast(c("Antwort ging nicht"))}return}let a=e.answers?.[Number(t.dataset.answer)];a&&await this.onAction(new CustomEvent("af-action",{detail:{action:a}}))&&this.tellOthers([e.id])}get viewOnly(){return this.streamMode||this.display?.profile==="tv"}get touchable(){return!this.preview&&!this.streamMode&&this.display?.control?.enabled!==!1}updateShift(){if(!(!!this.display?.oled&&!this.preview)){clearInterval(this.shiftTimer),this.shiftTimer=void 0,(this.shift[0]||this.shift[1])&&(this.shift=[0,0]);return}if(this.shiftTimer)return;let e=()=>{this.shiftStep=(this.shiftStep+1)%8;let a=this.shiftStep/8*2*Math.PI;this.shift=[Math.round(Math.cos(a)*6),Math.round(Math.sin(a)*6)]};e(),this.shiftTimer=window.setInterval(e,18e4)}get fixedTiles(){let t=this.guest||this.kids,e=`${this.display?.id}|${t}`;return(this.fixedMemo?.config!==this.config||this.fixedMemo?.key!==e)&&(this.fixedMemo={config:this.config,key:e,tiles:xo(this.config,this.display?.id,t)}),this.fixedMemo.tiles}renderFixed(t){let e=this.layers.filter(y=>!y.leaving).at(-1),a=this.fixedTiles;if(!a.length||!e)return g;let{page:n,photo:r}=e,o={display:this.display?.id,orientation:this.orient},l=(n.widgets??[]).filter(y=>tt(this.link.hass,y.show_if,o)),d=this.occupied?.lift?{...t,h:t.h-this.occupied.lift}:t,h=a.filter(y=>tt(this.link.hass,y.show_if,o)),m=this.night||this.time.on||this.farView&&this.near!==e.key&&!!this.farMainOf(n),u=Ci(h,m?{...n,no_fixed:!0}:n,d,this.orient,{framed:!!Ua(n,r,l,this.orient,t),shown:l}).away,v=["photo","camera","music"].includes(n.background?.type??"none")?"photo":"none",b=this.standPage;return(b?.tiles!==a||b.page.background.type!==v||b.page.theme!==n.theme)&&(this.standPage={tiles:a,page:{id:"_fixed",name:"",duration:0,palette:"normal",background:{type:v},theme:n.theme,widgets:a.map(y=>({...y,portrait:se(y,"portrait")}))}}),p`<af-fixed
      class="standing"
      .bare=${!0}
      ?quiet=${!!this.roomGround}
      .hass=${this.link.hass}
      .page=${this.standPage.page}
      .away=${u}
      .ctx=${this.ctx}
      .busy=${this.occupied}
      .grid=${t}
      .mode=${this.mode}
      .openable=${this.touchLevel}
      ?inert=${this.locked||this.time.on||this.kids}
      .hinting=${this.touched}
      .orientation=${this.orient}
    ></af-fixed>`}renderControl(){if(!this.controlOpen)return g;let t=!!(this.alarm||this.notice||this.pip);return p`<div class="ov control ${t?"covered":""}">
      <iframe src=${this.display?.control.dashboard||"/"} title="Home Assistant" @load=${this.onFrameLoad}></iframe>
      <div class="back" @click=${()=>this.closeControl()}>${F("back")}${c("Zur\xFCck zu Ambiframe")} <span class="num tick">· ${this.controlLeft} s</span></div>
    </div>`}render(){if(!this.config||!this.display)return p`<div class="empty">${c("Kein Display konfiguriert")}</div>`;let t=this.grid;return p`<div
      class="stage ${this.dimming?"dim":""} ${this.offlineShown?"offline":""} ${this.touched?"touched":""} ${this.detail?"sheet":""} ${this.time.stage}"
      style="width:${t.w}px;height:${t.h}px;transform:translate(-50%,-50%) scale(${this.scale})${this.display?.oled?`;translate:${this.shift[0]*this.scale}px ${this.shift[1]*this.scale}px;transition:translate 30s linear`:""}"
      @click=${this.onTap}
      @pointerdown=${this.onPress}
      @pointermove=${this.onPressMove}
      @pointerup=${this.onPressEnd}
      @pointercancel=${this.onPressEnd}
      @pointerleave=${this.onPressEnd}
      @contextmenu=${e=>e.preventDefault()}
      @af-action=${this.onAction}
      @af-family=${this.onFamily}
      @af-detail=${this.openDetail}
      @af-video-end=${this.onVideoEnd}
      @af-video-alive=${this.onVideoAlive}
    >
      ${this.ground&&this.layers.some(e=>e.bare)?B(JSON.stringify(this.ground),p`<af-ground .hass=${this.link.hass} .page=${this.ground} .ctx=${this.ctx} .grid=${t} .mode=${this.mode} .orientation=${this.orient} inert></af-ground>`):g}
      ${ut(this.layers,e=>e.key,e=>p`<af-page
            class="layer t-${e.trans.type} ${e.leaving?"out":""} ${e.back?"back":""} ${e.keep?"keep":""} ${e.bare?"bare":""} ${e.leaving&&e.reveal?"reveal":""}"
            data-key=${e.key}
            .keep=${e.keep}
            .bare=${!!e.bare}
            ?quiet=${!!this.roomGround}
            .from=${e.from}
            style="--t:${e.trans.duration}s;--af-motion-delay:${e.delay}s"
            .motionAt=${e.at}
            .hass=${this.link.hass}
            .past=${e.leaving?void 0:this.time.moment}
            .page=${e.page}
            .ctx=${this.ctx}
            .photo=${e.photo}
            .fixed=${this.fixedTiles}
            .busy=${this.occupied}
            .grid=${t}
            .far=${this.farView&&!this.time.on&&this.near!==e.key}
            .mode=${this.mode}
            .openable=${this.touchLevel}
            ?inert=${this.locked||this.time.on||this.kids&&!e.page.kids}
            .hinting=${this.touched}
            .orientation=${this.orient}
          ></af-page>`)}
      ${this.renderFixed(t)}
      ${this.dusk?p`<div class="dusk" style="opacity:${(this.dusk*.16).toFixed(3)}"></div>`:g}
      ${this.moments.chips()} ${this.notices.renderBadge()} ${this.dock.render()}
      ${this.moments.effect()} ${this.music.renderMini()} ${this.music.render()} ${this.moments.pip()} ${this.renderDetail()} ${this.renderPopup()} ${this.renderTickerDetail()} ${this.moments.notice()} ${this.moments.alarm()}
      ${this.renderAsk()} ${this.renderRoomHint()} ${this.renderToast()} ${this.quickMenu.renderNav()} ${this.quickMenu.renderTalk()} ${this.quickMenu.render()} ${this.renderVoice()} ${this.time.render()} ${this.notices.render()}
      ${this.offlineShown?p`<div class="offline-note" role="status">${F("wifi")}<span>${c("Keine Verbindung zu Home Assistant")} · ${c("Stand {time}",{time:W(new Date(this.link.since))})}</span></div>`:g}
      ${this.zones?jo({config:this.config,display:this.display,page:this.pageById(this.currentPageId),events:this.eventsForDisplay(),tickers:this.pageTickers,news:oi(this.ctx,this.config.design.news_band?.flow),bannerLook:Ie}):g}
      <div class="dimmer" style="opacity:${this.screen.shade()}"></div>
    </div>
    ${this.renderControl()}`}};le.properties={hass:{attribute:!1},config:{attribute:!1,noAccessor:!0},displayId:{attribute:"display-id"},streamMode:{type:Boolean,attribute:"stream-mode"},shift:{state:!0},occupied:{state:!0},preview:{type:Boolean},zones:{type:Boolean},still:{type:Boolean},eink:{type:Boolean,reflect:!0},fixedPage:{attribute:!1},speed:{type:Number},theme:{reflect:!0},mode:{reflect:!0},modeOverride:{attribute:!1},orient:{reflect:!0},forceOrientation:{attribute:!1},grid:{state:!0},evening:{type:Boolean,reflect:!0},dimming:{state:!0},resting:{state:!0},level:{state:!0},offlineShown:{state:!0},layers:{state:!0},near:{state:!0},alarm:{state:!0},pip:{state:!0},notice:{state:!0},media:{state:!0},chips:{state:!0},chipsOpen:{state:!0},controlOpen:{state:!0},controlLeft:{state:!0},popup:{state:!0},detail:{state:!0},tickerDetail:{state:!0},ask:{state:!0},menu:{state:!0},menuMore:{state:!0},menuTopic:{state:!0},menuWhy:{state:!0},menuIntro:{state:!0},menuPhotos:{state:!0},talking:{state:!0},toast:{state:!0},scale:{state:!0},night:{state:!0},saver:{state:!0}},le.VIDEO_MAX_MS=5*6e4,le.styles=[vn,Ze,Qe,Xt,Wo,Ko,Uo,Go,Pl,nl,Ll,rl,sl,Po,ol,Yo,il,ll,Cl,Xo,...ql];var ks=le;at("af-display",ks);export{Dh as a,Rt as b,Jh as c,nt as d,ap as e,zt as f,sp as g,xr as h,$r as i,Ta as j,np as k,rp as l,op as m,ye as n,fc as o,Pr as p,wc as q,dp as r,Fr as s,La as t,Ir as u,gt as v,bo as w,wo as x,ht as y,Wt as z,xo as A,se as B,Qp as C,Ia as D,Ba as E,Ci as F,Va as G,_o as H,_t as I,bd as J,Ya as K,Za as L,No as M,bf as N,yf as O,wf as P,xf as Q,kf as R,Kt as S,Fe as T,ps as U,ms as V,wl as W,kl as X};
