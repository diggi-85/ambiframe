import{I as U,c as W}from"./chunk-IN4XHD32.js";import{c as A,d as y,e as F,f as w,g as N,i as H,j as M}from"./chunk-LQ6Y6JUO.js";import"./chunk-S4CX77Y3.js";import"./chunk-SGIVCURI.js";import"./chunk-6QN6V7U7.js";import"./chunk-6XIRLU3M.js";import"./chunk-RIFJURYF.js";import{g as $}from"./chunk-NZKHKBJW.js";import"./chunk-3FWW5Z5K.js";import"./chunk-6RDKWNYR.js";import"./chunk-LL75QOF3.js";import{g as k,i as L,j as R,ma as _,s as b}from"./chunk-55Q64Y2L.js";import{b as P,c as T,d as D,e as I,g as a}from"./chunk-NGFWEYE5.js";import{c as C,e as c,f as l,j as f,m as h,ta as p}from"./chunk-T2ZRBMVZ.js";import"./chunk-5BEVYMCJ.js";var u=class extends h{constructor(){super(...arguments);this.reason="";this.weather=""}connectedCallback(){super.connectedCallback();let e=()=>{this.requestUpdate(),this.timer=window.setTimeout(e,6e4-Date.now()%6e4+50)};e()}disconnectedCallback(){super.disconnectedCallback(),clearTimeout(this.timer)}render(){let e=new Date,t=I(),s=this.weather||Object.keys(this.hass?.states??{}).find(r=>r.startsWith("weather.")),n=s?this.hass?.states[s]:void 0,o=Number(n?.attributes.temperature);return l`<div class="clock">${e.toLocaleTimeString(t,{hour:"2-digit",minute:"2-digit"})}</div>
      <div class="date">${e.toLocaleDateString(t,{weekday:"long",day:"numeric",month:"long"})}</div>
      ${n&&n.state!=="unavailable"?l`<div class="weather">
            ${k(L(n.state))}<span>${Number.isFinite(o)?`${Math.round(o)}\xB0`:""} ${R(n.state)}</span>
          </div>`:f}
      <div class="note">${k("info")}<span>${a("Ambiframe \xB7 Notfallmodus")}${this.reason?` \u2013 ${a(this.reason)}`:""}</span></div>`}};u.properties={hass:{attribute:!1},reason:{},weather:{}},u.styles=c`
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
  `;p("af-safe",u);var S="2026-12-30T09:28:22.674Z",V=250,G=3e4,q=5,j=2*6e4,K=15*6e4,B=9e4,X=3,Y=30*6e4,O=(()=>{let i=new URLSearchParams(location.search),d=location.pathname.split("/").filter(Boolean).slice(1).map(decodeURIComponent);return{display:i.get("display")??d[0]??null,stream:i.has("stream")||d[1]==="stream"}})(),g={get:i=>{try{return localStorage.getItem(i)??localStorage.getItem(i.replace(/^ambiframe-/,"wandbild-"))}catch{return null}},set:(i,d)=>{try{localStorage.setItem(i,d)}catch{}}},z=()=>fetch("/ambiframe_static/version.json",{cache:"no-store"}).then(i=>i.ok,()=>!1),E=(()=>{let i=g.get("ambiframe-client");return i||(i=globalThis.crypto?.randomUUID?.()??`${Date.now().toString(36)}-${Math.random().toString(36).slice(2)}`,g.set("ambiframe-client",i)),i})(),J=()=>{try{return window.fully?.getDeviceId?.()||null}catch{return null}},Q=()=>{let i=window.fully;if(!i?.getStringSetting)return null;let d={};for(let e of["startURL","screensaverWallpaperURL"])try{let t=i.getStringSetting(e);typeof t=="string"&&(d[e]=t)}catch{}return Object.keys(d).length?d:null},Z=()=>{let i=navigator.userAgent,d=window.fully;if(d){let n="";try{n=d.getDeviceName?.()??""}catch{}return n?`Fully Kiosk \xB7 ${n}`:"Fully Kiosk"}let e=/iPad/.test(i)||/Macintosh/.test(i)&&navigator.maxTouchPoints>1;if(/Home ?Assistant\//.test(i))return e?"HA-App \xB7 iPad":/iPhone/.test(i)?"HA-App \xB7 iPhone":"HA-App";let t=e?"iPad":/iPhone/.test(i)?"iPhone":/Android/.test(i)?"Android":/Mac/.test(i)?"Mac":/Windows/.test(i)?"Windows":"Browser",s=/Edg\//.test(i)?"Edge":/Firefox\//.test(i)?"Firefox":/Chrome\//.test(i)?"Chrome":/Safari\//.test(i)?"Safari":"";return s?`${t} \xB7 ${s}`:t},x=()=>{let i=document,d=i.fullscreenEnabled??i.webkitFullscreenEnabled??!1,e=i.fullscreenElement??i.webkitFullscreenElement,t=matchMedia("(display-mode: standalone)").matches||navigator.standalone===!0,s="fully"in window||/Home Assistant\//.test(navigator.userAgent);return d&&!e&&!t&&!s},m=class extends h{constructor(){super(...arguments);this.error="";this.hint=!1;this.displayId="";this.inCard=!1;this.reloadOffer="";this.swallowClick=!1;this.connectedTo="";this.paused=!1;this.guest=!1;this.kids=!1;this.pin=0;this.autoSafe="";this.forcedSafe=!1;this.pendingEvent="";this.urlSafe=new URLSearchParams(location.search).has("safe");this.streamMode=O.stream;this.configText="";this.errors=[];this.noPageSince=0;this.onError=e=>{let t="reason"in e?e.reason:e.error,s=`${"filename"in e?e.filename:""} ${t?.stack??""}`;if(!/ambiframe/i.test(s))return;y("error",String(t?.message??("message"in e?e.message:t)??"Fehler"));let n=Date.now();this.errors=[...this.errors.filter(o=>n-o<j),n],this.errors.length>=q&&!this.safeReason&&this.enterSafe("Anzeigefehler")};this.watchPage=()=>{if(this.safeReason||!this.config||!this.displayId||document.hidden){this.noPageSince=0;return}if(this.disp?.currentPageId){this.noPageSince=0;return}this.noPageSince||=Date.now(),Date.now()-this.noPageSince>B&&this.enterSafe("keine Seite sichtbar",5*6e4)};this.onPageHide=()=>w(!0);this.offlineSince=0;this.heal=()=>{w();let e=this.config?.displays.find(r=>r.id===this.displayId)?.self_heal;if(e?.enabled===!1||this.streamMode)return;let t=Date.now(),s=this.hass?.connection?.connected!==!1;this.offlineSince=s?0:this.offlineSince||t;let n=Number(e?.offline??5),o="";n>0&&this.offlineSince&&t-this.offlineSince>n*6e4?o=a("Verbindung zu Home Assistant verloren"):e?.memory!==!1&&(H()??0)>.85?o=a("Speicher fast voll"):e?.nightly&&new Date().toTimeString().slice(0,5)===e.nightly&&performance.now()>36e5&&(o=a("N\xE4chtlicher Neustart")),o?this.healReload(o):W().then(r=>{r&&this.healReload(a("Ein Teil der Anzeige wurde nicht geladen"))})};this.onPointerDown=e=>{if(!(this.inCard||!x())){if(!this.displayId){this.goFullscreen();return}e.stopPropagation(),this.swallowClick=!0,this.goFullscreen()}};this.onClick=e=>{this.swallowClick&&(this.swallowClick=!1,e.stopPropagation())};this.onFullscreenChange=()=>{this.hint=x()};this.pairCode=String(Math.floor(1e3+Math.random()*9e3));this.hassAt=0;this.mountGen=0;this.onPage=()=>{this.report()};this.onVisibility=()=>{this.report()};this.onDone=e=>{this.connectedTo&&this.hass?.callWS({type:"ambiframe/display/done",display_id:this.connectedTo,client_id:E,ids:e.detail.slice(0,50)}).catch(()=>{})};this.wanted=""}get safeReason(){return this.urlSafe?"per Link (?safe=1)":this.forcedSafe?"aus Home Assistant eingeschaltet":this.autoSafe}enterSafe(e,t=K){this.autoSafe||(this.autoSafe=e,y("safe",e),this.report(),clearTimeout(this.safeTimer),this.safeTimer=window.setTimeout(()=>this.leaveSafe(),t))}leaveSafe(){clearTimeout(this.safeTimer),this.autoSafe="",this.errors=[],this.noPageSince=0,this.report()}get disp(){return this.renderRoot.querySelector("af-display")}connectedCallback(){super.connectedCallback(),this.hint=!this.streamMode&&x(),this.addEventListener("pointerdown",this.onPointerDown,{capture:!0}),this.addEventListener("click",this.onClick,{capture:!0}),this.addEventListener("af-page",this.onPage),this.addEventListener("af-done",this.onDone),document.addEventListener("fullscreenchange",this.onFullscreenChange),document.addEventListener("webkitfullscreenchange",this.onFullscreenChange),document.addEventListener("visibilitychange",this.onVisibility),window.addEventListener("error",this.onError),window.addEventListener("unhandledrejection",this.onError),this.watchTimer=window.setInterval(this.watchPage,15e3),this.healTimer=window.setInterval(this.heal,6e4),window.addEventListener("pagehide",this.onPageHide),N(),this.requestUpdate()}async healReload(e){A().filter(s=>s.kind==="heal"&&Date.now()-s.at<Y).length>=X||await z()&&(y("heal",e),this.reloadWhenIdle(e))}disconnectedCallback(){super.disconnectedCallback(),this.removeEventListener("pointerdown",this.onPointerDown,{capture:!0}),this.removeEventListener("click",this.onClick,{capture:!0}),this.removeEventListener("af-page",this.onPage),this.removeEventListener("af-done",this.onDone),document.removeEventListener("fullscreenchange",this.onFullscreenChange),document.removeEventListener("webkitfullscreenchange",this.onFullscreenChange),document.removeEventListener("visibilitychange",this.onVisibility),window.removeEventListener("pagehide",this.onPageHide),w(!0),window.removeEventListener("error",this.onError),window.removeEventListener("unhandledrejection",this.onError),clearInterval(this.watchTimer),clearInterval(this.healTimer),clearTimeout(this.safeTimer),this.stopConfig?.(),this.stopConfig=void 0,this.stopPair?.(),this.stopPair=void 0,this.disconnectDisplay(),clearTimeout(this.reloadTimer)}goFullscreen(){let e=document.documentElement;try{let t=e.requestFullscreen?.bind(e)??e.webkitRequestFullscreen?.bind(e);Promise.resolve(t?.()).catch(()=>{})}catch{}}resolveDisplay(e){let t=e.displays.map(o=>o.id),s=this.display||O.display;if(s&&t.includes(s))return s;let n=g.get("ambiframe-display");return!s&&n&&t.includes(n)?n:t.length!==1?"":(g.set("ambiframe-display",t[0]),t[0])}waitForPair(){this.hass?.connection?.subscribeMessage&&(this.stopPair??=b(this.hass,e=>{this.stopPair?.(),this.stopPair=void 0,this.config?.displays.some(t=>t.id===e.display_id)&&this.choose(e.display_id)},{type:"ambiframe/pair/wait",code:this.pairCode}))}choose(e){if(g.set("ambiframe-display",e),!this.inCard){let t=new URL(location.href);t.searchParams.set("display",e),history.replaceState(history.state,"",t)}this.displayId=e}shouldUpdate(e){let t=e.get("hass");if(e.size===1&&t&&this.disp&&!this.config?.events.some(s=>U(s).some(n=>t.states[n]?.state!==this.hass?.states[n]?.state))){let s=this.hassAt+V-Date.now();if(s>0)return this.hassTimer??=window.setTimeout(()=>{this.hassTimer=void 0,this.requestUpdate()},s),!1}return this.hassAt=Date.now(),!0}updated(){this.isConnected&&(this.hass&&(this.stopConfig??=b(this.hass,e=>{let t=JSON.stringify(e.config);t!==this.configText&&(this.configText=t,this.config=e.config);let s=this.resolveDisplay(e.config);s!==this.displayId&&(this.displayId=s),this.autoSafe==="Ambiframe nicht erreichbar"&&this.leaveSafe()},{type:"ambiframe/config/subscribe"},e=>{console.warn("Ambiframe nicht erreichbar:",e.message??e),this.config||this.enterSafe("Ambiframe nicht erreichbar",6e4)})),this.hass&&this.displayId!==this.connectedTo&&this.connectDisplay(),this.disp?.setPaused(this.paused),this.disp?.setGuest(this.guest),this.disp?.setKids(this.kids),this.disp&&(this.disp.pin.length=this.pin),this.firePending())}firePending(){let e=this.pendingEvent&&this.config?.events.find(t=>t.id===this.pendingEvent);!this.disp||!e||(this.pendingEvent="",this.disp.fire(e))}connectDisplay(){this.disconnectDisplay();let e=this.displayId;if(this.connectedTo=e,!this.hass||!e)return;let t={type:"ambiframe/display/connect",display_id:e,client_id:E,name:this.streamMode?a("Videostream"):Z(),version:S,fully:J(),origin:location.origin},s=Q(),n=o=>b(this.hass,r=>this.onCommand(r),o,r=>{!("fully_settings"in o)||r.code!=="invalid_format"||(this.stopDisplay?.(),this.stopDisplay=n(t))});this.stopDisplay=n(s?{...t,fully_settings:s}:t),this.heartbeat=window.setInterval(()=>{this.report()},G)}disconnectDisplay(){clearInterval(this.heartbeat),this.stopDisplay?.(),this.stopDisplay=void 0,this.connectedTo=""}reconnect(){this.disp?.busy||(this.disconnectDisplay(),this.mountGen++,this.requestUpdate())}async report(){if(!this.hass||!this.connectedTo)return;let e={type:"ambiframe/display/report",display_id:this.connectedTo,client_id:E,page:this.disp?.currentPageId??null,hidden:document.hidden,version:S,safe:this.safeReason||null};try{let t;try{t=await this.hass.callWS({...e,health:{...await M(),saver:!!this.disp?.ctx?.saver,why:this.disp?.explain(),...this.inCard&&{card:!0}}})}catch{t=await this.hass.callWS(e)}this.checkVersion(t?.version),t?.known===!1&&this.reconnect()}catch{}}onCommand(e){let t=this.disp;switch(e.command){case"hello":this.offlineSince=0,this.forcedSafe=!!e.safe,this.paused=!!e.paused,t?.setPaused(this.paused),this.guest=!!e.guest,t?.setGuest(this.guest),this.kids=!!e.kids,t?.setKids(this.kids),this.pin=e.pin??0,t&&(t.pin.length=this.pin),this.checkVersion(e.version),this.report();break;case"guest":this.guest=e.on,t?.setGuest(e.on);break;case"kids":this.kids=e.on,t?.setKids(e.on);break;case"pin":this.pin=e.length,t&&(t.pin.length=e.length);break;case"photo":t?.photoHidden(e.id,e.hidden);break;case"show_page":t?.showPage(e.page,e.voice);break;case"next":t?.next();break;case"pause":case"resume":this.paused=e.command==="pause",t?.setPaused(this.paused);break;case"reload":this.reloadWhenIdle(a("Neu laden aus dem Studio angefordert"));break;case"event":this.pendingEvent=e.id,this.firePending();break;case"test":t?.testEvent(e.event);break;case"notify":t?.showMessage(e);break;case"done":t?.doneElsewhere(e.ids);break;case"safe":this.forcedSafe=e.on,e.on||this.leaveSafe(),this.report();break}}checkVersion(e){if(!(!e||e===S||e===this.wanted)){try{if(sessionStorage.getItem("ambiframe-reloaded-for")===e)return}catch{}this.wanted=e,this.reloadWhenIdle()}}reloadNow(e){try{this.wanted&&sessionStorage.setItem("ambiframe-reloaded-for",this.wanted)}catch{}F(e),location.reload()}get haReady(){let{connection:e,config:t}=this.hass??{};return e?.connected===!1?!!this.offlineSince&&Date.now()-this.offlineSince>6e4:(t?.state??"RUNNING")==="RUNNING"}reloadWhenIdle(e=a("Neue Version installiert")){clearTimeout(this.reloadTimer);let t=this.autoReload??this.config?.displays.find(r=>r.id===this.displayId)?.card_reload===!0;if(this.inCard&&!t){this.reloadOffer=e;return}if(document.hidden&&!this.streamMode){let r=()=>{document.hidden||(document.removeEventListener("visibilitychange",r),this.reloadWhenIdle(e))};document.addEventListener("visibilitychange",r);return}let s=()=>this.reloadTimer=window.setTimeout(()=>this.reloadWhenIdle(e),1e4);if(this.disp?.busy||!this.haReady)return void s();let n=fetch(import.meta.url,{cache:"reload"}).catch(()=>{}),o=new Promise(r=>setTimeout(r,8e3));Promise.race([n,o]).then(async()=>{let r=await z();this.isConnected&&(r&&this.haReady?this.reloadNow(e):s())})}get safeWeather(){for(let e of this.config?.pages??[]){let t=e.widgets?.find(s=>s.type==="weather"&&s.options?.entity);if(t)return String(t.options.entity)}return""}render(){return this.config&&!this.displayId&&this.waitForPair(),D(P(_(this.config,this.displayId)?.design.language,this.hass?.language)),this.safeReason?l`<af-safe .hass=${this.hass} .reason=${this.safeReason} .weather=${this.safeWeather}></af-safe>`:this.error?l`<div class="error">${this.error}</div>`:this.config&&!this.displayId?l`<div class="pick">
        <h1>${a("Welches Display ist das?")}</h1>
        <p>${a("Die Wahl wird auf diesem Ger\xE4t gespeichert.")}</p>
        <div class="list">${this.config.displays.map(e=>l`<button @click=${()=>this.choose(e.id)}>${e.name}</button>`)}</div>
        <p>${a("Oder im Studio unter \u201EGer\xE4t verbinden\u201C diesen Code eingeben:")}</p>
        <div class="code">${this.pairCode}</div>
      </div>`:l`${this.hint?l`<div class="hint">${a("Einmal tippen f\xFCr Vollbild")}</div>`:f}
      ${this.reloadOffer?l`<div class="reload-offer" role="status">
            <span>${this.reloadOffer} – ${a("Ambiframe sollte neu geladen werden.")}</span>
            <button @click=${()=>this.reloadNow(a("Am Ger\xE4t neu geladen"))}>${a("Neu laden")}</button>
            <button class="later" @click=${()=>this.reloadOffer=""}>${a("Sp\xE4ter")}</button>
          </div>`:f}
      ${$(this.mountGen,l`<af-display .hass=${this.hass} .config=${this.config} display-id=${this.displayId} ?stream-mode=${this.streamMode} ?in-card=${this.inCard}></af-display>`)}`}};m.properties={hass:{attribute:!1},narrow:{attribute:!1},route:{attribute:!1},panel:{attribute:!1},display:{attribute:!1},config:{state:!0},error:{state:!0},hint:{state:!0},displayId:{state:!0},autoSafe:{state:!0},forcedSafe:{state:!0},reloadOffer:{state:!0}},m.styles=c`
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
  `;p("ambiframe-display-panel",m);var v=class extends h{constructor(){super(...arguments);this.narrow=!1;this.failed=!1}connectedCallback(){super.connectedCallback(),import("./studio-6FLUCBKG.js").catch(()=>{this.failed=!0,this.requestUpdate()})}render(){return this.failed?l`<p class="failed">${a("Das Studio konnte nicht geladen werden \u2013 bitte die Seite neu laden.")}</p>`:l`<ambiframe-studio .hass=${this.hass} .narrow=${this.narrow}></ambiframe-studio>`}};v.properties={hass:{attribute:!1},narrow:{attribute:!1},route:{attribute:!1},panel:{attribute:!1}},v.styles=c`
    :host {
      display: block;
      height: 100vh;
    }
    .failed {
      padding: 24px;
    }
  `;p("ambiframe-panel",v);C();T();
