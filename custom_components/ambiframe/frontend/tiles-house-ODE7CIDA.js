import{a as _t,b as St,c as Mt}from"./chunk-6XIRLU3M.js";import{a as Et}from"./chunk-CSX753KB.js";import{a as wt,b as ie,c as xt,d as xe,e as Ue,g as yt,h as Ve,l as Ae,m as bt,p as $t,q as Ge,r as kt,t as zt,u as Dt}from"./chunk-RIFJURYF.js";import"./chunk-NZKHKBJW.js";import{a as Tt,b as Ot}from"./chunk-3FWW5Z5K.js";import{a as R,b as Fe,c as O,d as te,e as he,f as ae,g as fe,h as je,i as me,j as ht,k as Y,l as ft,n as Z,o as ue,p as ge,q as mt,r as ve,s as we,t as ut,u as gt,v as vt}from"./chunk-6RDKWNYR.js";import{v as G}from"./chunk-LL75QOF3.js";import{$ as rt,A as le,C as ce,F as v,H as k,I as B,J as Pe,K as tt,L as K,M as at,O as U,P as b,Q as F,R as z,S as A,V as it,Z as st,_ as nt,aa as Ie,ba as ot,g as V,ga as de,ha as Re,ia as qe,ja as lt,m as y,na as ct,oa as dt,pa as Be,q as Qe,qa as pt,r as et,v as I,w as j,xa as Ke}from"./chunk-55Q64Y2L.js";import{e as S,g as o,h as He}from"./chunk-NGFWEYE5.js";import{e as $,f as s,j as d,m as Xe,oa as M,qa as pe,sa as E,ta as T}from"./chunk-T2ZRBMVZ.js";import"./chunk-5BEVYMCJ.js";var X=$`
  .label {
    margin-bottom: calc(14px * var(--af-dense, 1));
  }
  .row {
    display: flex;
    align-items: center;
    /* das Symbol wächst mit der Schrift, der Name behält seinen Platz */
    gap: max(12px, calc(16px - 26px * (var(--af-fs, 1) - 1)));
    padding: calc(16px * var(--af-dense, 1)) 0;
    border-top: 1px solid var(--af-line);
  }
  .row:first-of-type {
    border-top: 0;
  }
  .row > .ic,
  .badge {
    font-size: calc(26px * var(--af-fs, 1));
    color: var(--af-accent);
    flex: none;
  }
  .grow {
    flex: 1;
    min-width: 0;
  }
  .a {
    font-size: calc(21px * var(--af-fs, 1));
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
  }
  .b {
    font-size: calc(16px * var(--af-fs, 1));
    color: var(--af-ink-3);
    margin-top: 4px;
  }
  .end {
    text-align: right;
    flex: 0 1 auto;
    min-width: 0;
    max-width: 62%;
  }
  .val {
    font-size: calc(24px * var(--af-fs, 1));
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
  }
  .good {
    color: var(--af-good-text);
  }
  .warn {
    color: var(--af-accent-text);
  }
  .bad {
    color: var(--af-alert);
  }
  .meter {
    position: relative;
    height: 6px;
    border-radius: 3px;
    background: var(--af-line);
    overflow: hidden;
  }
  .meter i {
    position: absolute;
    left: 0;
    top: 0;
    bottom: 0;
    border-radius: 3px;
    background: var(--af-accent);
  }
`,Ye=h=>h?.state==="on",Rt={full:[520,460]},be=class extends E{watched(){let n=this.options;return[n.battery,n.range,n.charging,n.plugged,n.charger_power,n.time_full,n.location,n.lock,n.limit,n.inside_temp,n.outside_temp,n.odometer,n.driving,n.climate,n.door,n.trunk,n.hood,...n.tires??[]]}picture(n){let e=this.options,t=n.plugged&&e.image_charging,r=t?$t(e.plug_at):void 0;if(!wt(e.image))return Ge(t||e.image,n,r);let a=this.lively&&!this.ctx?.calm&&this.ctx?.ticker!==!1;return Ge(e.image,n,r,t?(parseInt(e.image_charging,10)||1)-1:0,a)}render(){let n=this.options,e=this.hass;this.density(Rt);let t=z(e,n.battery),r=z(e,n.range),a=z(e,n.limit),i=b(e,n.location),l=Ye(b(e,n.charging)),c=Ye(b(e,n.plugged)),p=z(e,n.charger_power),m=U(F(e,n.time_full)),f=b(e,n.lock),u=z(e,n.inside_temp),w=z(e,n.outside_temp),g=z(e,n.odometer),L=(n.tires??[]).map(H=>z(e,H)).filter(H=>H!=null).map(H=>H>10?H*.0689476:H),C=Re(e,i?.state),x=b(e,"zone.home");if(i&&i.state!=="home"&&x&&i.attributes.latitude!=null){let H=qe(x.attributes.latitude,x.attributes.longitude,i.attributes.latitude,i.attributes.longitude);C=`${C} \xB7 ${v(H,H<10?1:0)} km`}let N=b(e,n.driving),W=!l&&!c&&(N?Ye(N)||["d","r","driving"].includes(N.state.toLowerCase())||Number(N.state)>0:Number(i?.attributes.speed)>1),_=b(e,n.climate),D=!!_&&!["off","unavailable","unknown"].includes(_.state)&&_.attributes.hvac_action!=="off",P=_?.attributes.hvac_action==="cooling"||_?.state==="cool"||_?.state!=="heat"&&_?.attributes.hvac_action!=="heating"&&(w??0)>20,q={door:Ze(b(e,n.door)),trunk:Ze(b(e,n.trunk)),hood:Ze(b(e,n.hood))},ee=l?s`${y("charge")}${o("L\xE4dt")}${p?` \xB7 ${v(p,1)} kW`:""}${m?` \xB7 ${o("voll um {time}",{time:k(m)})}`:""}`:c?s`${y("plug")}${o("Angesteckt")}`:s`${y("car")}${W?o("F\xE4hrt"):i?.state==="home"?o("Steht zuhause"):o("Unterwegs")}`,oe={pct:t,plugged:c||l,charging:l,driving:W,air:D?P?"cool":"heat":void 0,open:q,color:n.color};return s`<div class="head">
        <div class="label">${n.name??o("Auto")}</div>
        ${i?s`<div class="place">${y("pin")}${C}</div>`:d}
      </div>
      ${n.image?this.picture(oe):s`<div class="car">${kt(oe)}</div>`}
      <div class="main">
        <div class="pct display num">${v(t,0)}<small>%</small></div>
        ${r!=null?s`<div class="km display num">${v(r,0)}<small>km</small></div>`:d}
      </div>
      <div class="battery">
        <i style="width:${Math.max(0,Math.min(100,t??0))}%"></i>
        ${a!=null&&a<100?s`<b style="left:${a}%"></b>`:d}
      </div>
      <div class="status">${ee}</div>
      <div class="facts num">
        ${f?s`<span>${Ae("lock",f)}${f.state==="locked"?o("Verriegelt"):o("Offen")}</span>`:d}
        ${q.door?s`<span class="open">${y("warning")}${o("T\xFCr offen")}</span>`:d}
        ${q.trunk?s`<span class="open">${y("warning")}${o("Kofferraum offen")}</span>`:d}
        ${q.hood?s`<span class="open">${y("warning")}${o("Motorhaube offen")}</span>`:d}
        ${D?s`<span>${y("wind")}${P?o("Klima k\xFChlt"):o("Klima heizt")}</span>`:d}
        ${u!=null?s`<span>${y("thermo")}${o("Innen {temp}\xB0",{temp:v(u,0)})}</span>`:d}
        ${a!=null?s`<span>${o("Ladelimit {n} %",{n:v(a,0)})}</span>`:d}
        ${w!=null?s`<span>${o("Au\xDFen {temp}\xB0",{temp:v(w,0)})}</span>`:d}
        ${g!=null?s`<span>${v(g,0)} km</span>`:d}
        ${L.length?s`<span class="tires">${y("car")}${L.map(H=>v(H,1)).join(" \xB7 ")} bar</span>`:d}
      </div>`}};be.styles=[M,$`
      .head {
        display: flex;
        justify-content: space-between;
        align-items: center;
      }
      .place {
        display: flex;
        align-items: center;
        gap: 8px;
        font-size: calc(18px * var(--af-fs, 1));
        color: var(--af-ink-2);
      }
      .place .ic {
        color: var(--af-accent);
      }
      .car {
        font-size: 64px;
        color: var(--af-ink-2);
        margin-top: 22px;
      }
      .car .sc-auto {
        display: block;
        height: calc(128px * var(--af-dense, 1));
        min-height: 56px;
        max-width: 100%;
      }
      :host([density="full"]) .car .sc-auto {
        height: calc(210px * var(--af-dense, 1));
      }
      /* Eigenes Bild: Größe wie das gezeichnete Auto, dahinter ein Bodenschein (hell auf dunkel, Schatten auf hell) */
      .own {
        --car-h: calc(128px * var(--af-dense, 1));
        position: relative;
        width: fit-content;
        max-width: 100%;
        margin-top: 22px;
      }
      :host([density="full"]) .own {
        --car-h: calc(210px * var(--af-dense, 1));
      }
      .own.plugged {
        max-width: calc(100% - var(--car-h) * 0.42);
        margin-left: calc(var(--car-h) * 0.42);
      }
      .own::before {
        content: "";
        position: absolute;
        inset: 38% -5% -9%;
        background: radial-gradient(closest-side, color-mix(in srgb, var(--af-ink) 26%, transparent), transparent);
      }
      .own af-turntable {
        position: relative;
        display: block;
        height: var(--car-h); /* Platz schon vor dem Laden, sonst passt sich die Kachel falsch ein */
      }
      .own :is(img, canvas) {
        position: relative;
        display: block;
        height: var(--car-h);
        min-height: 56px;
        max-width: 100%;
        object-fit: contain;
        filter: var(--af-bin-filter, var(--af-night-dim, none));
      }
      .own svg {
        position: absolute;
      }
      .own .post {
        height: 62%;
        right: calc(100% + var(--car-h) * 0.1);
        bottom: 6%;
      }
      .own .wire {
        inset: 0;
        width: 100%;
        height: 100%;
      }
      .own.front .wire {
        z-index: 1;
        transition: opacity 0.6s ease;
      }
      .own af-turntable[turning] ~ .wire {
        opacity: 0;
        transition: none;
      }
      .own:not(.front) .wire {
        z-index: -1;
      }
      .own .wire path {
        vector-effect: non-scaling-stroke;
        stroke-width: calc(var(--car-h) * 0.022);
      }
      .own .wire .sc-flow {
        stroke-dasharray: 0.1 13.95;
      }
      .own .air {
        width: 24%;
        left: 42%;
        bottom: 101%;
      }
      .tires {
        display: inline-flex;
        gap: 10px;
      }
      .main {
        display: flex;
        align-items: baseline;
        gap: 28px;
        margin-top: 14px;
      }
      .pct {
        font-size: 120px;
        line-height: 0.9;
      }
      .pct small,
      .km small {
        font-size: 0.3em;
        color: var(--af-ink-2);
        font-family: var(--af-sans);
        letter-spacing: 0;
        margin-left: 0.1em;
      }
      .km {
        font-size: 56px;
        line-height: 1;
      }
      .battery {
        position: relative;
        height: 10px;
        border-radius: 5px;
        background: var(--af-line);
        margin-top: 26px;
      }
      .battery i {
        position: absolute;
        left: 0;
        top: 0;
        bottom: 0;
        border-radius: 5px;
        background: var(--af-accent);
      }
      .battery b {
        position: absolute;
        top: -5px;
        bottom: -5px;
        width: 2px;
        background: var(--af-ink-2);
      }
      .status {
        display: flex;
        align-items: center;
        gap: 10px;
        font-size: calc(20px * var(--af-fs, 1));
        margin-top: 22px;
      }
      .status .ic {
        color: var(--af-accent);
        font-size: calc(22px * var(--af-fs, 1));
      }
      .facts {
        display: flex;
        gap: 22px;
        flex-wrap: wrap;
        font-size: calc(17px * var(--af-fs, 1));
        color: var(--af-ink-3);
        margin-top: 14px;
      }
      .facts .open {
        color: var(--af-alert);
      }
      .facts span {
        display: inline-flex;
        align-items: center;
        gap: 6px;
      }
    `];var Ze=h=>!!h&&["on","open","opening"].includes(h.state),$e=class extends E{constructor(){super(...arguments);this.grows=!0}watched(){return(this.options.persons??[]).flatMap(e=>[e.entity,e.location])}render(){let e=this.hass,t=b(e,"zone.home"),r=this.options.persons??[],a=this.density(pe.persons)==="compact";return s`${this.options.label===!1?d:s`<div class="label">${this.options.label??o("Familie")}</div>`}
      ${r.map(i=>{let l=b(e,i.entity);if(!l)return d;let c=i.name??l.attributes.friendly_name??i.entity,p=l.attributes.entity_picture,m=b(e,i.location),f=Re(e,l.state);if(l.state!=="home"){let u=m?.attributes["Sub Locality"]||m?.attributes.Locality;if(u&&l.state==="not_home"&&(f=u),t&&l.attributes.latitude!=null){let w=qe(t.attributes.latitude,t.attributes.longitude,l.attributes.latitude,l.attributes.longitude);w>=.3&&(f=`${f} \xB7 ${v(w,w<10?1:0)} km`)}}return s`<div class="row">
          <div class="avatar ${l.state==="home"?"home":""}" style=${p?`background-image:${Ke(p)}`:""}>${p?"":c.slice(0,1)}</div>
          <div class="grow">
            <div class="a">${c}</div>
            ${a?d:s`<div class="b">${y(l.state==="home"?"home":"pin")}${f}<span class="since">· ${de(l.last_changed,this.now.getTime())}</span></div>`}
          </div>
        </div>`})}`}};$e.styles=[M,X,$`
      .avatar {
        width: 64px;
        height: 64px;
        border-radius: 50%;
        flex: none;
        background: var(--af-surface) center / cover;
        border: 2px solid var(--af-line);
        display: grid;
        place-items: center;
        font-size: calc(24px * var(--af-fs, 1));
        color: var(--af-ink-2);
      }
      .avatar.home {
        border-color: var(--af-accent);
      }
      .a {
        font-size: 26px;
      }
      .b {
        display: flex;
        align-items: center;
        gap: 6px;
        font-size: calc(17px * var(--af-fs, 1));
        margin-top: 6px;
        color: var(--af-ink-2);
      }
      .b .ic {
        color: var(--af-accent);
      }
      .since {
        color: var(--af-ink-3);
      }
      /* kompakt: kleines Bild und Name, ohne Ort */
      :host([density="compact"]) .avatar {
        width: 40px;
        height: 40px;
        font-size: calc(18px * var(--af-fs, 1));
      }
      :host([density="compact"]) .row {
        padding: calc(8px * var(--af-dense, 1)) 0;
      }
      :host([density="compact"]) .a {
        font-size: calc(21px * var(--af-fs, 1));
      }
    `];var Ct={cleaning:"Saugt",mowing:"M\xE4ht",docked:"In der Station",returning:"F\xE4hrt zur\xFCck",paused:"Pausiert",idle:"Bereit",error:"St\xF6rung"},J=(h,n,e)=>{let t=n.split(".")[1];return e.map(r=>`sensor.${t}_${r}`).find(r=>h?.states[r])},qt=(h,n)=>{let e=h?.entities,t=e?.[n]?.device_id,r=t?Object.values(e??{}).filter(i=>i.device_id===t&&i.entity_id.startsWith("image.")).map(i=>i.entity_id):[],a=n.split(".")[1];return r.find(i=>/map|karte/.test(i))??r[0]??[`image.${a}_map_0`,`image.${a}_map`].find(i=>h?.states[i])},ke=class extends E{constructor(){super(...arguments);this.grows=!0}vacuums(){return(this.options.vacuums??[]).map(e=>({...e,battery:e.battery??J(this.hass,e.entity,["batterie","battery"]),status:e.status??J(this.hass,e.entity,["status"]),room:e.room??J(this.hass,e.entity,["aktueller_raum","current_room"]),progress:e.progress??J(this.hass,e.entity,["reinigungsfortschritt","cleaning_progress"]),last_end:e.last_end??J(this.hass,e.entity,["letztes_reinigungsende","last_clean_end"]),area:e.area??J(this.hass,e.entity,["reinigungsbereich","cleaning_area"]),map:this.options.maps===!1||e.map===!1?void 0:e.map??qt(this.hass,e.entity)}))}bigView(){return{type:"controls",index:0,items:[{title:this.options.label||o("Saugroboter"),entities:this.vacuums().map(e=>e.entity)}]}}watched(){return this.vacuums().flatMap(e=>[e.entity,e.battery,e.status,e.room,e.progress,e.last_end,e.area,e.map||void 0]).concat(this.options.map)}render(){let e=this.hass,t=this.vacuums(),r=b(e,this.options.map);return s`${this.options.label===!1?d:s`<div class="label">${this.options.label??(t.length&&t.every(a=>a.entity.startsWith("lawn_mower."))?o("M\xE4hroboter"):o("Saugroboter"))}</div>`}
      ${t.map(a=>{let i=b(e,a.entity);if(!i)return d;let l=F(e,a.status),c=a.entity.startsWith("lawn_mower."),p=i.state==="cleaning"||i.state==="mowing"||i.state==="returning",m=Ct[i.state]?o(Ct[i.state]):i.state;i.state==="docked"&&l==="charging"&&(m=o("L\xE4dt in der Station"));let f=z(e,a.battery),u=F(e,a.room),w=z(e,a.progress),g=U(F(e,a.last_end)),L=z(e,a.area),C=a.map?b(e,a.map)?.attributes.entity_picture:void 0,x=p?`${u??""}${w?` \xB7 ${v(w,0)} %`:""}`:g?`${o("Zuletzt fertig {when}",{when:`${K(g)} ${k(g)}`})}${L?` \xB7 ${v(L,0)} m\xB2`:""}`:"";return s`<div class="row">
          <div class="badge ${p?"active":""}">${c?ie("mower",p):y("robot")}${i.state==="docked"&&l!=="charging"?Dt():d}</div>
          <div class="grow">
            <div class="a">${a.name??i.attributes.friendly_name??a.entity}</div>
            <div class="b">${m}${x?` \xB7 ${x}`:""}</div>
            ${p?zt(w,c):d}
          </div>
          ${f!=null?s`<div class="end"><div class="val num">${v(f,0)} %</div><div class="meter"><i style="width:${f}%"></i></div></div>`:d}
          ${C?s`<div class="mini" style="background-image:${Ke(C)}"></div>`:d}
        </div>`})}
      ${r?.attributes.entity_picture?s`<div class="map"><img src=${r.attributes.entity_picture} alt="Karte" @error=${a=>a.target.style.visibility="hidden"} /></div>`:d}`}};ke.styles=[M,X,$`
      .badge {
        width: calc(52px * var(--af-fs, 1));
        height: calc(52px * var(--af-fs, 1));
        border-radius: 50%;
        display: grid;
        place-items: center;
        position: relative;
        background: var(--af-surface);
        border: 1px solid var(--af-line);
      }
      .badge.active {
        background: var(--af-accent-soft);
        border-color: var(--af-accent);
      }
      .end .val {
        font-size: calc(20px * var(--af-fs, 1));
      }
      .end .meter {
        width: 64px;
        margin: 8px 0 0 auto;
      }
      .map {
        margin-top: 18px;
        border-radius: 22px;
        overflow: hidden;
        background: var(--af-surface);
        border: 1px solid var(--af-line);
        height: 220px;
        display: grid;
        place-items: center;
      }
      /* Kleine Karte rechts in der Zeile – Roborock liefert sie mit durchsichtigem Hintergrund */
      .mini {
        flex: none;
        width: calc(150px * var(--af-fs, 1));
        height: calc(96px * var(--af-fs, 1));
        border-radius: 14px;
        background: var(--af-surface) center / contain no-repeat;
        border: 1px solid var(--af-line);
      }
      .map img {
        max-width: 100%;
        max-height: 100%;
        object-fit: contain;
      }
    `];var ze=class extends E{constructor(){super(...arguments);this.grows=!0}watched(){return(this.options.bins??[]).flatMap(e=>[e.entity,e.out])}render(){let e=this.options,t=Number(e.highlight??1),r=(e.bins??[]).map(a=>({...a,days:lt(this.hass,a.entity)})).filter(a=>a.days!=null&&a.days>=0).sort((a,i)=>(a.days??99)-(i.days??99)).slice(0,Number(e.max??4));return s`${e.label===!1?d:s`<div class="label">${e.label??o("M\xFCllabfuhr")}</div>`}
      ${r.length||!e.bins?.length?d:s`<div class="row"><div class="a" style="color:var(--af-ink-2)">${o("Kein Termin bekannt")}</div></div>`}
      ${r.map(a=>{let i=a.days,l=new Date;l.setDate(l.getDate()+i);let c=i<=2?K(l):o("in {n} Tagen",{n:v(i,0)});return s`<div class="row ${i<=t?"soon":""}">
          ${et(a.name,a.color,a.out&&this.hass?.states[a.out]?.state==="on"?"":Qe(i))}
          <div class="grow">
            <div class="a">${a.name}</div>
            ${a.out&&this.hass?.states[a.out]?.state==="on"?s`<div class="b" style="color:var(--af-good)">${o("Steht drau\xDFen")} ✓</div>`:i===1?s`<div class="b">${o("Heute Abend rausstellen")}</div>`:i===0?s`<div class="b">${o("Wird heute abgeholt")}</div>`:d}
          </div>
          <div class="end"><div class="val">${c}</div><div class="b num">${l.toLocaleDateString(S(),{weekday:"short",day:"numeric",month:"numeric"})}</div></div>
        </div>`})}`}};ze.styles=[M,X,$`
      .binic {
        width: calc(34px * var(--af-fs, 1));
        height: calc(34px * var(--af-fs, 1));
        flex: none;
      }
      .soon .a {
        color: var(--af-accent-text);
      }
      .end .val {
        font-size: calc(20px * var(--af-fs, 1));
      }
      .end .b {
        margin-top: 2px;
      }
    `];var Bt=new Set(["motion","occupancy","presence"]),Kt=/\s*(bewegungsmelder|bewegungssensor|bewegung|anwesenheitssensor|belegung|occupancy|presence|motion)\s*\d*/gi,De=class extends E{constructor(){super(...arguments);this.grows=!0}shouldUpdate(){return!0}sensors(){let e=this.hass;if(!e)return[];let t=this.options,r=new Set(t.exclude??[]);return(Array.isArray(t.entities)?t.entities:Object.keys(e.states).filter(i=>i.startsWith("binary_sensor.")&&Bt.has(e.states[i].attributes.device_class))).filter(i=>!r.has(i)).map(i=>e.states[i]).filter(Boolean)}render(){let e=this.hass,t=this.options,r=Number(t.within??120)*6e4,a=this.sensors().map(c=>({name:e&&it(e,c.entity_id)||A(e,c.entity_id).replace(Kt,"").trim()||c.entity_id,on:c.state==="on",at:new Date(c.last_changed)})).filter(c=>c.on||Date.now()-c.at.getTime()<r).sort((c,p)=>Number(p.on)-Number(c.on)||p.at.getTime()-c.at.getTime()),i=new Set,l=a.filter(c=>i.has(c.name)?!1:(i.add(c.name),!0)).slice(0,Number(t.max??3));return t.variant==="list"?s`${t.label===!1?d:s`<div class="label">${t.label??o("Bewegung")}</div>`}
        ${l.length?l.map(c=>s`<div class="row">${y("motion")}<div class="grow"><div class="a">${c.name}</div></div><div class="end b ${c.on?"now":""}">${c.on?o("jetzt"):de(c.at)}</div></div>`):s`<div class="b">${o("Keine Bewegung in letzter Zeit")}</div>`}`:l.length?s`<div class="line">
      ${y("motion")}
      ${l.map((c,p)=>s`${p?s`<span>·</span>`:d}<b>${c.name}</b><span class=${c.on?"now":""}>${c.on?o("jetzt"):de(c.at)}</span>`)}
    </div>`:t.hide_empty===!1?s`<div class="line">${y("motion")}${o("Ruhig")}</div>`:d}};De.styles=[M,X,$`
      .line {
        display: flex;
        align-items: center;
        flex-wrap: wrap;
        gap: 10px;
        font-size: calc(18px * var(--af-fs, 1));
        color: var(--af-ink-3);
      }
      .line .ic {
        color: var(--af-accent);
        font-size: calc(18px * var(--af-fs, 1));
      }
      .line b {
        color: var(--af-ink-2);
        font-weight: 400;
      }
      .now {
        color: var(--af-accent-text);
      }
    `];var ye=(h,n)=>{for(let[t,r,a]of n)if(h<=t)return[r,a];let e=n[n.length-1];return[e[1],e[2]]},Ft=(h,n)=>{switch(h.format){case"aqi":return ye(n,[[50,"gut","good"],[100,"m\xE4\xDFig","warn"],[150,"empfindliche Gruppen","bad"],[1/0,"ungesund","bad"]]);case"uv":return ye(n,[[2,"niedrig","good"],[5,"m\xE4\xDFig","warn"],[7,"hoch","bad"],[1/0,"sehr hoch","bad"]]);case"lux":return ye(n,[[10,"dunkel",""],[300,"d\xE4mmrig",""],[5e3,"hell",""],[1/0,"sonnig","warn"]]);case"humidity":return ye(n,[[34,"trocken","warn"],[60,"gut","good"],[65,"feucht",""],[1/0,"zu feucht","warn"]]);default:return["",""]}},_e=class extends E{constructor(){super(...arguments);this.grows=!0}watched(){return(this.options.rows??[]).map(e=>e.entity)}render(){let e=this.options.rows??[];return s`${this.options.label===!1?d:s`<div class="label">${this.options.label??o("Umwelt")}</div>`}
      ${e.map(t=>{let r=b(this.hass,t.entity);if(!r)return d;let a=F(this.hass,t.entity,t.attribute),i,l=["",""];if(t.format==="rain"||t.format==="onoff"||r.entity_id.startsWith("binary_sensor.")||!t.attribute&&(a==="on"||a==="off")){let c=a==="on";i=c?t.on_text??(t.format==="rain"?o("Regnet"):o("An")):t.off_text??(t.format==="rain"?o("Trocken"):o("Aus")),l=c?["",t.format==="rain"?"warn":""]:["",""]}else{let c=parseFloat(String(a)),p=t.unit??(t.attribute?"":r.attributes.unit_of_measurement??"");i=Number.isFinite(c)?`${v(c,t.decimals??(Math.abs(c)>=100?0:1))}${p?` ${p}`:""}`:String(a??"\u2013"),Number.isFinite(c)&&(l=Ft(t,c))}return s`<div class="row">
          ${Ae(t.icon??"info",r,a,t.unit??(t.attribute?"\xB0":r.attributes.unit_of_measurement))}
          <div class="grow"><div class="a">${t.name??r.attributes.friendly_name??t.entity}</div></div>
          <div class="end"><div class="val num ${l[0]?"":l[1]}">${i}</div>${l[0]?s`<div class="q ${l[1]}">${o(l[0])}</div>`:d}</div>
        </div>`})}`}};_e.styles=[M,X,$`
      .q {
        font-size: calc(16px * var(--af-fs, 1));
        margin-top: 4px;
      }
    `];var Se=class extends E{watched(){return st(this.hass,this.options.entities)}logo(n){let e=ot(n.source);return e?s`<img class="src-logo" src=${e} alt=${n.sender??""} @error=${t=>t.target.hidden=!0} />`:d}card(n){let[e,t]=Ie(n),r=rt(n),a=n.url?n.url.replace(/^https?:\/\//,"").replace(/\/$/,""):"";return s`<div class="wc ${t}" style=${n.color?`--wc:${n.color}`:""}>
      <div class="h">${this.logo(n)}${n.headline}</div>
      <div class="m">${[s`<span class="lvl">${e}${n.event?` \xB7 ${n.event}`:""}</span>`,r,n.sender].filter(Boolean).map((i,l)=>s`${l?" \xB7 ":""}${i}`)}</div>
      ${n.description?s`<p>${n.description}</p>`:d}
      ${n.instruction?s`<p><span class="k">${o("Empfehlung")}</span>${n.instruction}</p>`:d}
      ${n.params?.length?s`<div class="small">${n.params.join(" \xB7 ")}</div>`:d}
      ${n.areas?s`<div class="small areas">${o("Betroffen")}: ${n.areas}</div>`:d}
      ${a?s`<div class="small">${o("Mehr")}: ${a}</div>`:d}
    </div>`}render(){let n=nt(this.hass,this.options.entities),e=this.options.label===!1?d:s`<div class="label">${this.options.label??o("Warnungen")}</div>`;return this.options.variant==="full"&&n.length?s`${e}<div class="cards" style="--cols:${Math.min(3,n.length===4?2:n.length)}">${n.map(t=>this.card(t))}</div>`:s`${e}
      ${n.length?n.map(t=>{let[r,a]=Ie(t),i=c=>`${K(c)} ${k(c)}`,l=t.start&&t.start.getTime()>Date.now()?o("ab {when}",{when:i(t.start)}):t.end?o("bis {when}",{when:i(t.end)}):"";return s`<div class="row">
              <span class=${a}>${y("warning")}</span>
              <div class="grow">
                <div class="a">${this.logo(t)}${t.headline}</div>
                <div class="b ${a}">${[r,l,t.sender].filter(Boolean).join(" \xB7 ")}</div>
                ${t.description?s`<div class="desc">${t.description}</div>`:d}
              </div>
            </div>`}):s`<div class="calm">${y("check")}${this.options.calm_text??o("Keine Warnungen")}</div>`}`}};Se.styles=[M,X,$`
      .row {
        align-items: flex-start;
      }
      .desc {
        font-size: calc(17px * var(--af-fs, 1));
        color: var(--af-ink-2);
        margin-top: 8px;
        line-height: 1.45;
        display: -webkit-box;
        -webkit-line-clamp: 3;
        -webkit-box-orient: vertical;
        overflow: hidden;
      }
      .a {
        white-space: normal;
      }
      .calm {
        display: flex;
        align-items: center;
        gap: 12px;
        font-size: calc(20px * var(--af-fs, 1));
        color: var(--af-ink-2);
      }
      /* Ausführlich: je Warnung eine Karte mit allem, was die Quelle liefert – Farbkante in der Warnfarbe.
         Bis zu drei nebeneinander in einer Reihe; in schmalen Feldern untereinander. */
      :host {
        container-type: inline-size;
      }
      .cards {
        display: grid;
        grid-template-columns: repeat(var(--cols, 1), minmax(0, 1fr));
        gap: 18px;
      }
      @container (max-width: 700px) {
        .cards {
          grid-template-columns: 1fr;
        }
      }
      .wc {
        border-left: 6px solid var(--wc, var(--af-alert));
        border-radius: 14px;
        background: var(--af-surface);
        padding: 18px 22px;
        min-width: 0;
      }
      .wc .h {
        font-family: var(--af-display);
        font-size: calc(28px * var(--af-fs, 1));
        line-height: 1.15;
        color: var(--af-ink);
      }
      .wc .m {
        margin-top: 8px;
        font-size: calc(17px * var(--af-fs, 1));
        color: var(--af-ink-2);
      }
      .wc .m .lvl {
        font-weight: 600;
        color: var(--wc, var(--af-alert));
      }
      .wc p {
        margin: 12px 0 0;
        font-size: calc(19px * var(--af-fs, 1));
        line-height: 1.45;
        color: var(--af-ink);
        white-space: pre-line;
      }
      .wc .k {
        display: block;
        font-size: calc(14px * var(--af-fs, 1));
        letter-spacing: var(--af-label-track, 0.12em);
        text-transform: var(--af-label-case, uppercase);
        color: var(--af-ink-3);
        margin-bottom: 2px;
      }
      .wc .small {
        margin-top: 12px;
        font-size: calc(16px * var(--af-fs, 1));
        line-height: 1.4;
        color: var(--af-ink-2);
      }
      .wc .areas {
        display: -webkit-box;
        -webkit-line-clamp: 2;
        -webkit-box-orient: vertical;
        overflow: hidden;
      }
      .calm .ic {
        color: var(--af-good);
        font-size: calc(24px * var(--af-fs, 1));
      }
      .src-logo {
        height: 1.1em;
        width: auto;
        max-width: 2.4em;
        object-fit: contain;
        vertical-align: -0.15em;
        margin-right: 0.45em;
        border-radius: 0.15em;
      }
    `];T("af-car",be);T("af-persons",$e);T("af-vacuum",ke);T("af-waste",ze);T("af-activity",De);T("af-list",_e);T("af-warnings",Se);var Je=h=>h.getDay()%6===0,se=27,Q=36,Me=h=>{let n=Array.from({length:h.days.length/7},(r,a)=>h.days.slice(a*7,a*7+7)),e=I(h.now).getTime(),t=h.weekNumbers?1:0;return s`<div class="month ${t?"kw":""} ${h.rows?"":"dots"} ${h.narrow?"narrow":""}" style="--weeks:${n.length};--rows:${h.rows}">
    <div class="wdays">${t?s`<span></span>`:d}${n[0].map(r=>s`<span class=${Je(r)?"we":""}>${Pe(r)}</span>`)}</div>
    ${n.map(r=>{let a=ft(h.events,r[0]);return s`<div class="week">
        ${t?s`<span class="no num">${ht(r[0])}</span>`:d}
        ${r.map((i,l)=>{let c=i.getTime(),p=a.filter(g=>g.col<=l&&l<g.col+g.span),m=h.rows?p.filter(g=>g.lane>=h.rows).length:0,f=h.holidays?.get(Fe(i)),u=`mday ${c===e?"today":c<e?"past":""} ${h.month===void 0||i.getMonth()===h.month?"":"out"} ${Je(i)||f?"we":""} ${h.selected&&c===h.selected.getTime()?"sel":""}`,w=s`<b class="num">${h.month===void 0&&i.getDate()===1?i.toLocaleDateString(S(),{day:"numeric",month:"numeric"}):i.getDate()}</b>${f&&h.rows?s`<small>${f}</small>`:d}${m?s`<em class="num">+${m}</em>`:d}
            ${h.rows||!p.length?d:s`<span class="pts">${p.slice(0,4).map(g=>s`<i style="--c:${h.color(g.e)}"></i>`)}</span>`}`;return h.pick?s`<button class=${u} style="grid-column:${l+1+t}" aria-pressed=${u.endsWith("sel")?"true":"false"} aria-label=${`${i.toLocaleDateString(S(),{weekday:"long",day:"numeric",month:"long"})}, ${o("Termine: {n}",{n:p.length})}`} @click=${()=>h.pick(i)}>${w}</button>`:s`<div class=${u} style="grid-column:${l+1+t}">${w}</div>`})}
        ${h.rows?a.filter(i=>i.lane<h.rows).map(i=>{let l=i.span>1||G(i.e)||i.before||i.after;return s`<span class="ev ${l?"solid":""} ${i.before?"before":""} ${i.after?"after":""} ${ae(i.e,h.now)?"over":""}" style="grid-column:${i.col+1+t} / span ${i.span};grid-row:${i.lane+2};--c:${h.color(i.e)}">
                  ${l?d:s`<time class="num">${k(O(i.e))}</time>`}<span>${i.e.summary}</span></span>`}):d}
      </div>`})}
  </div>`},Nt=h=>{let n=I(h.now).getTime();return s`<div class="cols ${h.stacked?"stacked":""}" style="--n:${h.days};--g:${h.scale??1}">
    ${Array.from({length:h.days},(e,t)=>R(h.from,t)).map(e=>{let t=e.getTime(),r=h.holidays?.get(Fe(e)),a=Y(h.events,e);return s`<section class="${t===n?"today":t<n?"past":""} ${Je(e)||r?"we":""}">
        <header><span>${Pe(e)}</span><b class="num">${e.getDate()}</b>${r?s`<small>${r}</small>`:d}</header>
        <div class="list">
          ${a.map(i=>{let[l,c]=he(i),p=G(i)||l<e&&c>e,m=p?"":l<e?o("bis {time}",{time:k(new Date(i.end))}):k(O(i));return s`<div class="ev ${p?"solid":""} ${ae(i,h.now)?"over":""}" style="--c:${h.color(i)}">
              ${m?s`<time class="num">${m}</time>`:d}<span>${i.summary}</span>
              ${h.location!==!1&&i.location&&!p?s`<small>${i.location.split(",")[0]}</small>`:d}
            </div>`})}
          <em class="num" hidden></em>
        </div>
      </section>`})}
  </div>`},Wt=h=>{for(let n of h.querySelectorAll(".cols .list")){let e=[...n.querySelectorAll(".ev")],t=n.querySelector("em");for(let i of e)i.style.removeProperty("display");t.hidden=!0;let r=()=>n.scrollHeight>n.clientHeight+1,a=0;for(;r()&&e.length;)e.pop().style.display="none",t.hidden=!1,t.textContent=`+${++a}`}},Ee=h=>h.length>1?s`<div class="legend">${h.map(n=>s`<span style="--c:${n.color}">${n.name}</span>`)}</div>`:d,Te=$`
  .month,
  .cols {
    --lane: calc(${se}px * var(--af-fs, 1));
    --cell: color-mix(in srgb, var(--af-ink) 5%, transparent);
    flex: 1;
    min-height: 0;
    min-width: 0;
  }
  .ev {
    --tint: color-mix(in srgb, var(--c) 24%, transparent);
    display: flex;
    align-items: center;
    gap: 6px;
    min-width: 0;
    box-sizing: border-box;
    border-radius: min(var(--af-card-radius, 8px), 7px);
    color: var(--af-ink);
  }
  .ev > span {
    overflow: hidden;
    white-space: nowrap;
    text-overflow: ellipsis;
  }
  .ev time {
    flex: none;
    color: var(--af-ink-2);
  }
  .over {
    opacity: 0.5;
  }

  /* ── Monat ── */
  .month {
    display: grid;
    grid-template-rows: auto repeat(var(--weeks), minmax(0, 1fr));
    gap: 5px 0;
  }
  .wdays,
  .week {
    display: grid;
    grid-template-columns: repeat(7, minmax(0, 1fr));
    column-gap: 5px;
  }
  .kw :is(.wdays, .week),
  .kw.month > .wdays {
    grid-template-columns: 30px repeat(7, minmax(0, 1fr));
  }
  .wdays span {
    padding: 0 0 4px 10px;
    font-size: calc(16px * var(--af-fs, 1));
    letter-spacing: 0.04em;
    color: var(--af-ink-2);
  }
  .no {
    grid-row: 1;
    align-self: center;
    font-size: calc(14px * var(--af-fs, 1));
    color: var(--af-ink-3);
  }
  .week {
    grid-template-rows: calc(${Q}px * var(--af-fs, 1)) repeat(var(--rows), var(--lane)) minmax(0, 1fr);
    position: relative;
  }
  .mday {
    grid-row: 1 / -1;
    display: flex;
    align-items: center;
    align-content: flex-start;
    gap: 7px;
    height: 100%;
    min-width: 0;
    box-sizing: border-box;
    padding: 0 8px 0 6px;
    border: 0;
    border-radius: min(var(--af-card-radius, 10px), 10px);
    background: var(--cell);
    color: var(--af-ink);
    font: inherit;
    text-align: left;
  }
  /* Zahl und Feiertag stehen in der Kopfzeile, die Termine darunter liegen im Raster der Woche */
  .month:not(.dots) .mday {
    align-items: flex-start;
    line-height: calc(${Q}px * var(--af-fs, 1));
  }
  .mday b {
    flex: none;
    min-width: 1.5em;
    text-align: center;
    font-weight: 500;
    font-size: calc(18px * var(--af-fs, 1));
  }
  .mday small {
    min-width: 0;
    overflow: hidden;
    white-space: nowrap;
    text-overflow: ellipsis;
    font-size: calc(14px * var(--af-fs, 1));
    color: var(--af-accent-text);
  }
  .mday em {
    margin-left: auto;
    font-style: normal;
    font-size: calc(15px * var(--af-fs, 1));
    color: var(--af-ink-2);
  }
  .mday.we {
    background: color-mix(in srgb, var(--af-ink) 9%, transparent);
  }
  .mday.past b {
    color: var(--af-ink-3);
  }
  .mday.out {
    background: none;
  }
  .mday.out b {
    color: var(--af-ink-3);
    opacity: 0.7;
  }
  .today b {
    color: var(--af-bg);
    background: var(--af-accent);
    border-radius: 999px;
  }
  .month:not(.dots) .mday b {
    line-height: 1.5;
    margin-top: calc(4px * var(--af-fs, 1));
  }
  .mday.today {
    box-shadow: inset 0 0 0 1.5px color-mix(in srgb, var(--af-accent) 70%, transparent);
  }
  .month .ev {
    position: relative;
    pointer-events: none;
    height: calc(var(--lane) - 4px);
    margin: 0 5px;
    padding: 0 7px 0 10px;
    font-size: calc(15.5px * var(--af-fs, 1));
    line-height: 1.2;
  }
  .month .ev.solid {
    background: var(--tint);
    padding-left: 10px;
  }
  /* Farbstrich vorn – auch ohne Farbsinn trennt er die Termine */
  .month .ev:not(.before)::before,
  .cols .ev::before {
    content: "";
    position: absolute;
    left: 0;
    top: 15%;
    bottom: 15%;
    width: 3.5px;
    border-radius: 2px;
    background: var(--c);
  }
  .month .before {
    margin-left: 0;
    border-top-left-radius: 0;
    border-bottom-left-radius: 0;
  }
  .month .after {
    margin-right: 0;
    border-top-right-radius: 0;
    border-bottom-right-radius: 0;
  }
  .narrow .ev {
    padding: 0 3px 0 7px;
    margin: 0 2px;
    font-size: calc(14.5px * var(--af-fs, 1));
  }
  .narrow .ev time {
    display: none;
  }
  .narrow .mday {
    padding: 0 4px 0 2px;
    gap: 2px;
  }
  /* klein: nur Punkte unter der Zahl */
  .dots .week {
    grid-template-rows: minmax(0, 1fr);
  }
  .dots .mday {
    flex-direction: column;
    justify-content: center;
    gap: 3px;
    padding: 0;
  }
  .dots .wdays span {
    padding-left: 0;
    text-align: center;
  }
  .pts {
    display: flex;
    gap: 3px;
    height: 6px;
  }
  .pts i {
    width: 6px;
    height: 6px;
    border-radius: 50%;
    background: var(--c);
  }
  button.mday {
    cursor: pointer;
    -webkit-tap-highlight-color: transparent;
  }
  .mday.sel {
    background: color-mix(in srgb, var(--af-accent) 20%, transparent);
    box-shadow: inset 0 0 0 2px var(--af-accent);
  }
  button.mday:focus-visible {
    outline: 3px solid var(--af-accent);
    outline-offset: 1px;
  }

  /* ── Woche ── */
  .cols {
    display: grid;
    grid-template-columns: repeat(var(--n), minmax(0, 1fr));
    gap: 8px;
  }
  .cols section {
    display: flex;
    flex-direction: column;
    min-width: 0;
    min-height: 0;
    padding: 10px 8px 8px;
    box-sizing: border-box;
    border-radius: min(var(--af-card-radius, 14px), 14px);
    background: var(--cell);
  }
  .cols section.we {
    background: color-mix(in srgb, var(--af-ink) 9%, transparent);
  }
  .cols section.today {
    box-shadow: inset 0 0 0 1.5px color-mix(in srgb, var(--af-accent) 70%, transparent);
  }
  .cols section.past {
    opacity: 0.55;
  }
  .past .over {
    opacity: 1;
  }
  .cols header {
    display: flex;
    flex-wrap: wrap;
    align-items: baseline;
    justify-content: space-between;
    gap: 0 6px;
    padding: 0 4px 8px;
    font-size: calc(18px * var(--af-fs, 1));
    color: var(--af-ink-2);
  }
  .cols header b {
    font-weight: 500;
    font-size: calc(28px * var(--af-fs, 1) * var(--g, 1));
    line-height: 1.15;
    color: var(--af-ink);
  }
  .cols .today header b {
    padding: 0 0.35em;
    color: var(--af-bg);
  }
  .cols header small {
    flex-basis: 100%;
    overflow: hidden;
    white-space: nowrap;
    text-overflow: ellipsis;
    font-size: calc(14px * var(--af-fs, 1));
    color: var(--af-accent-text);
  }
  .cols .list {
    flex: 1;
    min-height: 0;
    display: flex;
    flex-direction: column;
    gap: 6px;
    overflow: hidden;
  }
  .cols .ev {
    position: relative;
    flex: none;
    flex-direction: column;
    align-items: stretch;
    gap: 1px;
    padding: 7px 8px 8px 13px;
    font-size: calc(17px * var(--af-fs, 1) * var(--g, 1));
    line-height: 1.25;
    background: color-mix(in srgb, var(--c) 13%, transparent);
  }
  .cols .ev.solid {
    background: var(--tint);
  }
  .cols .ev > span {
    display: -webkit-box;
    -webkit-line-clamp: 3;
    -webkit-box-orient: vertical;
    white-space: normal;
    overflow-wrap: anywhere;
    hyphens: auto;
  }
  .cols .ev time,
  .cols .ev small {
    font-size: calc(15px * var(--af-fs, 1) * var(--g, 1));
    color: var(--af-ink-2);
  }
  .cols .ev small {
    overflow: hidden;
    white-space: nowrap;
    text-overflow: ellipsis;
  }
  .cols em {
    padding: 0 4px;
    font-style: normal;
    font-size: calc(16px * var(--af-fs, 1));
    color: var(--af-ink-2);
  }
  .cols.stacked {
    grid-template-columns: none;
    grid-template-rows: repeat(var(--n), minmax(0, 1fr));
  }
  .stacked section {
    flex-direction: row;
    gap: 14px;
    padding: 8px 10px;
  }
  .stacked header {
    flex: none;
    flex-direction: column;
    justify-content: flex-start;
    width: calc(84px * var(--af-fs, 1));
    padding: 0;
    gap: 0;
  }
  .stacked header small {
    flex-basis: auto;
    max-width: 100%;
  }
  .stacked .list {
    flex-direction: row;
    flex-wrap: wrap;
    align-content: flex-start;
  }
  .stacked .ev {
    max-width: 100%;
  }

  .legend {
    display: flex;
    flex-wrap: wrap;
    gap: 4px 18px;
    font-size: calc(16px * var(--af-fs, 1));
    color: var(--af-ink-2);
  }
  .legend span::before {
    content: "";
    display: inline-block;
    width: 10px;
    height: 10px;
    margin-right: 7px;
    border-radius: 3px;
    background: var(--c);
  }
`;var ne=$`
  .label {
    margin-bottom: 14px;
  }
  .row {
    display: flex;
    align-items: center;
    gap: 16px;
    padding: calc(14px * var(--af-dense, 1)) 0;
    border-top: 1px solid var(--af-line);
  }
  .row > .ic {
    font-size: 26px;
    color: var(--af-accent);
    flex: none;
  }
  .grow {
    flex: 1;
    min-width: 0;
  }
  .a {
    font-size: calc(21px * var(--af-fs, 1));
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
  }
  .b {
    font-size: calc(16px * var(--af-fs, 1));
    color: var(--af-ink-3);
    margin-top: 4px;
  }
  .end {
    text-align: right;
    flex: none;
    font-size: calc(19px * var(--af-fs, 1));
  }
  .meter {
    position: relative;
    height: 6px;
    border-radius: 3px;
    background: var(--af-line);
    overflow: hidden;
    margin-top: 10px;
  }
  .meter i {
    position: absolute;
    left: 0;
    top: 0;
    bottom: 0;
    border-radius: 3px;
    background: var(--af-accent);
  }
  .calm {
    display: flex;
    align-items: center;
    gap: 12px;
    font-size: calc(20px * var(--af-fs, 1));
    color: var(--af-ink-2);
  }
  .calm .ic {
    color: var(--af-good);
    font-size: calc(24px * var(--af-fs, 1));
  }
`,jt=h=>{let[n,e]=[h[0],h.at(-1)],t=(r,a)=>r.toLocaleDateString(S(),{month:"long",...a&&{year:"numeric"}});return n.getMonth()===e.getMonth()?t(e,!0):`${t(n)} \u2013 ${t(e,!0)}`},Oe=class extends E{constructor(){super(...arguments);this.events=[];this.loadedAt=0;this.loaded=!1;this.loading=!1;this.unwatch=[];this.boxed=""}growth(e,t){let r=new Set(e.map(g=>O(g).toDateString())).size,a=this.options.location===!1?0:e.filter(g=>g.location).length,i=this.offsetHeight-40,l=r*46+e.length*55+a*22,c=r>1&&l>i&&this.offsetWidth>=900,p=this.offsetWidth*.66*(c?.47:1),m=i*.95/(c?l*.6:l),f=p*2/(Math.max(...e.map(g=>g.summary.length))*11+t*2+32),u=Math.max(...e.flatMap(g=>g.summary.split(/\s+/)).map(g=>g.length)),w=(p-20)/(u*13+t+16);return{g:Math.round(Math.max(1,Math.min(2.8,m,f,w))*100)/100,two:c}}connectedCallback(){super.connectedCallback(),this.unwatch=[ge(()=>(this.loadedAt=0,this.requestUpdate())),le(()=>this.view&&this.requestUpdate())]}disconnectedCallback(){super.disconnectedCallback(),this.unwatch.forEach(e=>e()),this.box?.disconnect(),this.box=void 0}shouldUpdate(){return!0}get view(){return["week","month"].includes(this.options.view)?this.options.view:void 0}bigView(){return(this.options.calendars??[]).length?{type:"calendar",items:[{}],index:0}:void 0}updated(e){super.updated(e),this.view==="week"&&Wt(this.renderRoot)}renderGrid(e){let t=this.options,r=t.calendars??[];!this.box&&typeof ResizeObserver<"u"&&(this.box=new ResizeObserver(()=>`${this.offsetWidth}x${this.offsetHeight}`!==this.boxed&&this.requestUpdate()),this.box.observe(this));let[a,i]=[this.offsetWidth,this.offsetHeight];this.boxed=`${a}x${i}`;let l=parseFloat(getComputedStyle(this).getPropertyValue("--af-fs"))||1,c=this.now,p=I(c),m=fe(this.hass,S()),f=t.week_from==="start",u=f?7:Math.min(14,Math.max(2,Math.round(Number(t.week_days??7)))),w=t.month_from==="week",g=e==="month"?w?Array.from({length:35},(D,P)=>R(je(p,m),P)):me(p,m):Array.from({length:u},(D,P)=>R(f?je(p,m):p,P));this.hass&&r.length&&ve(this.hass,r,g[0],R(g.at(-1),1)).then(D=>{JSON.stringify(D)!==JSON.stringify(this.events)&&(this.events=D,this.requestUpdate())});let L=t.people??[],C={events:this.events,now:c,color:D=>Z(D,L,r),holidays:t.holidays===!1?void 0:ce(this.hass)},x=Ee(ue(L,r,D=>A(this.hass,D)));if(e==="week"){let D=!!a&&a/u<118*l,P=Math.max(1,...g.map(ee=>Y(this.events,ee).length)),q=i?Math.max(1,Math.min(1.4,D?(i/u-20)/82:Math.min((i-100)/(P*84*l),a/u/(128*l)))):1;return s`${t.label===!1?x:s`<div class="calhead"><div class="label">${t.label??o("Termine")}</div>${x}</div>`}
        ${Nt({...C,from:g[0],days:u,stacked:D,scale:Math.round(q*100)/100,location:t.location})}`}let N=t.label===!1?0:46*l,W=((i-N-30*l)/(g.length/7)-5-Q*l)/(se*l),_=i?a/7<92*l?0:Math.max(0,Math.min(12,Math.floor(W))):3;return s`${t.label===!1?d:s`<div class="calhead"><h2 class="display">${t.label??w?jt(g):p.toLocaleDateString(S(),{month:"long",year:"numeric"})}</h2>${_?x:d}</div>`}
      ${Me({...C,days:g,month:w?void 0:p.getMonth(),rows:_,narrow:a/7<124*l,weekNumbers:!!t.week_numbers&&_>0})}`}async load(){let e=this.options.calendars??[];if(!(!this.hass||!e.length||this.loading)){this.loading=!0;try{let t=await this.hass.callWS({type:"call_service",domain:"calendar",service:"get_events",target:{entity_id:e},service_data:{duration:{days:Number(this.options.days??7)}},return_response:!0});this.events=mt(Object.entries(t.response??{}).flatMap(([r,a])=>a.events.map(i=>({...i,calendar:r}))),e).sort((r,a)=>O(r).getTime()-O(a).getTime()),this.loadedAt=Date.now(),this.loaded=!0}catch{this.loadedAt=Date.now()-9*6e4}finally{this.loading=!1,this.requestUpdate()}}}render(){let e=this.view;if(e?this.setAttribute("view",e):this.removeAttribute("view"),e)return this.renderGrid(e);Date.now()-this.loadedAt>10*6e4&&this.load();let t=this.options,r=Date.now(),a=this.density(pe.agenda),i=a==="full",l=a==="compact"?1:Number(t.max??6),c=this.events.filter(x=>te(x).getTime()>r).slice(0,l),p=t.label===!1?d:s`<div class="label">${t.label??o("Termine")}</div>`,m=x=>s`<div class="sheet" style="--sheet:${Math.round(Math.min(this.offsetHeight*.66,this.offsetWidth*.29))}px">${Ue(x,!0,Math.max(1,Math.min(6,j(x))))}</div>`;if(!c.length&&i&&this.loaded)return s`${p}<div class="wide">${m(new Date)}<div class="none">${t.empty_text??o("Keine Termine in den n\xE4chsten Tagen")}</div></div>`;if(!c.length)return s`${p}<div class="calm">${y("check")}${this.loaded?t.empty_text??o("Keine Termine in den n\xE4chsten Tagen"):o("L\xE4dt \u2026")}</div>`;let f=c.some(x=>!x.start.includes("T"))?84:60,{g:u,two:w}=this.growth(c,f),g="",L=c.map((x,N)=>{let W=O(x),_=G(x),D=W.toDateString(),P=j(W)<=2,q=W.toLocaleDateString(S(),{weekday:"long",day:"numeric",month:"long"}),ee=i&&!N?d:Ue(W,W.getTime()>r&&W.getTime()-r<tt&&!_),oe=D!==g?s`<div class="day">${ee}${P?K(W):q}${P&&i&&!w&&this.offsetWidth>=900?` \xB7 ${q}`:""}</div>`:d;return g=D,s`${oe}
        <div class="row">
          <div class="time num ${_?"allday":""}">${_?o("ganztags"):k(W)}</div>
          <div class="grow">
            <div class="a">${x.summary}</div>
            ${t.location!==!1&&x.location?s`<div class="b">${x.location.split(",")[0]}</div>`:d}
          </div>
        </div>`});if(!i)return s`${p}${L}`;let C=[];return c.forEach((x,N)=>N&&O(x).toDateString()===O(c[N-1]).toDateString()?C.at(-1).push(L[N]):C.push([L[N]])),s`${p}
      <div class="wide" style="--g:${u};--time:${f}px">
        ${m(O(c[0]))}
        <div class="grow"><div class=${w?"two":""}>${C.map(x=>s`<section>${x}</section>`)}</div></div>
      </div>`}};Oe.styles=[M,ne,$`
      .day {
        font-size: calc(16px * var(--af-fs, 1));
        letter-spacing: var(--af-label-track, 0.14em);
        text-transform: var(--af-label-case, uppercase);
        color: var(--af-accent-text);
        margin: 18px 0 2px;
        display: flex;
        align-items: center;
        gap: 0.5em;
      }
      .day .ic {
        font-size: 1.9em;
      }
      .day:first-of-type {
        margin-top: 0;
      }
      /* Breit genug für „ganztags“ (hier kleiner gesetzt, passt auch in Monospace) – --af-time-col ist für die
         größere Schrift der Tagesvorschau bemessen und würde den Titeln hier nur Platz wegnehmen */
      .time {
        width: calc(92px * var(--af-fs, 1));
        flex: none;
        font-size: calc(19px * var(--af-fs, 1));
        color: var(--af-ink-2);
        white-space: nowrap;
      }
      .time.allday {
        font-size: calc(16px * var(--af-fs, 1));
        letter-spacing: 0.02em;
        /* „toute la journée“ steht zweizeilig, statt in den Termin zu laufen */
        white-space: normal;
        line-height: 1.15;
      }
      /* Viel Platz: links das Kalenderblatt, rechts die Termine – je weniger, desto größer (--g) */
      :host([density="full"]) {
        display: flex;
        flex-direction: column;
      }
      .wide {
        flex: 1 0 auto;
        display: flex;
        align-items: center;
        gap: 48px;
      }
      .sheet {
        flex: none;
        color: var(--af-accent-text);
        font-size: var(--sheet);
        line-height: 1;
      }
      .sheet .sc {
        stroke-width: 0.55;
      }
      .sheet .sc-fold {
        --curl: 0.3;
        stroke-width: 0.55;
      }
      /* deckend, damit beim Durchblättern nicht alle Tage übereinander durchscheinen */
      .sheet .sc-leaf path {
        fill: color-mix(in srgb, var(--af-accent) 14%, var(--af-bg));
      }
      .wide section {
        break-inside: avoid;
        padding: 9px 0;
      }
      .wide .two {
        columns: 2;
        column-gap: 40px;
      }
      .wide .day {
        margin: 0 0 2px;
        font-size: calc(16px * var(--af-fs, 1) * min(var(--g), 1.5));
      }
      .wide .row {
        gap: calc(16px * var(--g));
        padding: calc(14px * var(--af-dense, 1) * min(var(--g), 1.6)) 0;
      }
      .wide .day + .row {
        border-top: 0;
      }
      .wide .time {
        width: calc(var(--time) * var(--af-fs, 1) * var(--g));
        font-size: calc(19px * var(--af-fs, 1) * var(--g));
      }
      .wide .time.allday {
        font-size: calc(16px * var(--af-fs, 1) * var(--g));
      }
      .wide .a {
        font-size: calc(21px * var(--af-fs, 1) * var(--g));
        line-height: 1.3;
        white-space: normal;
        display: -webkit-box;
        -webkit-line-clamp: 2;
        -webkit-box-orient: vertical;
      }
      .wide .b {
        font-size: calc(16px * var(--af-fs, 1) * min(var(--g), 1.8));
      }
      .wide .none {
        font-size: calc(38px * var(--af-fs, 1));
        line-height: 1.25;
        color: var(--af-ink-2);
      }
      /* Woche und Monat: Kopfzeile, darunter füllt das Raster die Kachel */
      :host([view]) {
        display: flex;
        flex-direction: column;
        gap: 10px;
      }
      .calhead {
        display: flex;
        flex-wrap: wrap;
        align-items: baseline;
        justify-content: space-between;
        gap: 2px 24px;
      }
      .calhead h2 {
        margin: 0;
        font-size: calc(30px * var(--af-fs, 1));
        font-weight: var(--af-display-weight, 400);
        line-height: 1.15;
      }
    `,Te];var Lt={cotton:"Baumwolle",synthetic:"Pflegeleicht",mix:"Mix",super_40:"Super 40'",outdoor:"Outdoor",time_cold:"Zeitprogramm kalt",time_warm:"Zeitprogramm warm",jeans:"Jeans",down_feathers:"Daunen",pillow:"Kopfkissen",business_shirts:"Hemden",dessous:"Dessous",hygiene:"Hygiene",towels:"Handt\xFCcher",wool:"Wolle",delicate_silk:"Fein/Seide",quick_15:"Super 15'",sport_fitness:"Sport/Fitness",easy_care:"Pflegeleicht"},Ht=(h,n)=>{let e=n?b(h,n):void 0,t=String(e?.state??"");if(!t||["unknown","unavailable","none","off","idle"].includes(t.toLowerCase()))return"";let r=h?.formatEntityState?.(e);if(r&&r!==t)return r;let a=t.replace(/^.*_program_/,"");if(Lt[a])return o(Lt[a]);let i=t.includes("_")&&!t.includes(" ")?a.replace(/_/g," "):t;return i.charAt(0).toUpperCase()+i.slice(1)},Ce=class extends E{watched(){return(this.options.items??[]).flatMap(n=>[n.running,n.power,n.progress,n.end,n.cost,n.program])}render(){let n=this.options,e=this.hass,t=(n.items??[]).filter(a=>b(e,a.running)?.state==="on"),r=n.label===!1?d:s`<div class="label">${n.label??o("Ger\xE4te")}</div>`;return t.length?(this.toggleAttribute("variant",!1),n.variant==="cards"&&this.setAttribute("variant","cards"),n.variant==="cards"?s`${r}
        <div class="cards">
          ${t.map(a=>{let i=U(b(e,a.running)?.last_changed),l=z(e,a.power),c=z(e,a.progress),p=U(F(e,a.end)),m=z(e,a.cost),f=Ht(e,a.program),u=xe(a);return s`<div class="unit">
              ${St(u&&!["washer","dryer"].includes(u)?void 0:_t(a)?"dryer":"washer",{progress:c??void 0,art:u&&ie(u,!0)})}
              <div class="info">
                <div class="name">${a.name}</div>
                ${f?s`<div class="prog">${f}</div>`:d}
                ${p?s`<div class="ready display num">${k(p)}</div><div class="done">${o("fertig")}</div>`:c!=null?s`<div class="ready display num">${v(c,0)}<small>%</small></div>`:d}
                <div class="facts num">
                  ${i?s`<span>${o("l\xE4uft seit {time}",{time:at(Date.now()-i.getTime())})}</span>`:d}
                  <span>${[l!=null?`${v(l,0)} W`:"",m!=null&&m>0?o("bisher {cost}",{cost:`${v(m,2)} \u20AC`}):""].filter(Boolean).join(" \xB7 ")}</span>
                </div>
              </div>
            </div>`})}
        </div>`:s`${r}
      ${t.map(a=>{let i=U(b(e,a.running)?.last_changed),l=z(e,a.power),c=z(e,a.progress),p=U(F(e,a.end)),m=z(e,a.cost),f=[Ht(e,a.program),i?o("seit {time}",{time:k(i)}):"",p&&c!=null?`${v(c,0)} %`:"",l!=null?`${v(l,0)} W`:"",m!=null&&m>0?`${v(m,2)} \u20AC`:""].filter(Boolean);return s`<div class="row">
          ${xt(xe(a))?ie(xe(a),!0):y(a.icon??"washer")}
          <div class="grow">
            <div class="a">${a.name}</div>
            <div class="b num">${f.join(" \xB7 ")}</div>
            ${c!=null?s`<div class="meter"><i style="width:${c}%"></i></div>`:d}
          </div>
          ${p?s`<div class="end num">${k(p)}</div>`:c!=null?s`<div class="end num">${v(c,0)} %</div>`:d}
        </div>`})}`):s`${r}<div class="calm">${yt()}${n.empty_text??o("Nichts l\xE4uft gerade")}</div>`}};Ce.styles=[M,ne,Mt,$`
      /* Karten: je laufendem Gerät eine, nebeneinander (hochkant untereinander) – füllen die Kachel unter der Überschrift */
      :host([variant="cards"]) {
        display: flex;
        flex-direction: column;
        container: geraete / size;
      }
      .cards {
        flex: 1;
        min-height: 0;
        display: grid;
        grid-auto-flow: column;
        grid-auto-columns: minmax(0, 1fr);
        gap: 18px;
      }
      .unit {
        /* Durchmesser des Bullauges */
        --d: min(46cqh, 78cqw);
        display: flex;
        flex-direction: column;
        align-items: center;
        /* oben ausgerichtet statt mittig: Maschinen und Namen stehen in allen Karten auf einer Höhe, auch wenn eine weniger Zeilen hat */
        justify-content: flex-start;
        text-align: center;
        gap: 18px;
        padding: max(12px, 5cqh) 20px 20px;
        container-type: size;
        border-radius: var(--af-card-radius, 24px);
        background: var(--af-surface);
        border: 1px solid var(--af-line);
        min-width: 0;
      }
      .info {
        min-width: 0;
        width: 100%;
      }
      .info .name {
        font-size: calc(26px * var(--af-fs, 1));
        font-weight: 500;
      }
      .info .prog {
        display: inline-block;
        margin-top: 6px;
        padding: 3px 12px;
        border-radius: 999px;
        font-size: calc(15px * var(--af-fs, 1));
        color: var(--af-accent-text);
        background: color-mix(in srgb, var(--af-accent) 14%, transparent);
      }
      .info .ready {
        font-size: min(clamp(48px, 13cqh, 96px), calc(24cqw * var(--af-wide, 1)));
        line-height: 1;
        margin-top: 12px;
      }
      .info .ready small {
        font-size: 0.4em;
        color: var(--af-ink-3);
        margin-left: 4px;
      }
      .info .done {
        font-size: calc(24px * var(--af-fs, 1));
        color: var(--af-ink-2);
      }
      .info .facts {
        margin-top: 10px;
        font-size: calc(16px * var(--af-fs, 1));
        color: var(--af-ink-2);
        display: grid;
        gap: 4px;
      }
      /* hochkant: Karten untereinander, Maschine links, Zahlen rechts */
      @container geraete (aspect-ratio < 1) {
        .cards {
          grid-auto-flow: row;
          grid-auto-columns: auto;
          grid-auto-rows: minmax(0, 1fr);
        }
        .unit {
          --d: min(78cqh, 40cqw);
          flex-direction: row;
          justify-content: center;
          gap: 40px;
          padding: 16px 36px;
          text-align: left;
        }
        .info {
          width: auto;
          flex: 0 1 320px;
        }
        .info .ready {
          font-size: min(clamp(44px, 22cqh, 96px), calc(18cqw * var(--af-wide, 1)));
        }
      }
    `];var Ne=class extends E{constructor(){super(...arguments);this.grows=!0}watched(){return(this.options.covers??[]).map(e=>e.entity)}bigView(){return{type:"controls",index:0,items:[{title:this.options.label||o("Rolll\xE4den"),entities:this.watched()}]}}render(){let e=this.options,t=(e.covers??[]).map(p=>({...p,s:b(this.hass,p.entity)})).filter(p=>p.s),r=p=>{let m=p.s,f=typeof m.attributes.current_position=="number"?m.attributes.current_position:m.state==="closed"||m.state==="closing"?0:m.state==="open"||m.state==="opening"?100:null;return f!=null&&p.invert&&(f=100-f),f},a=p=>p.s.attributes.device_class==="awning",i=t.filter(p=>!a(p)),l=i.filter(p=>(r(p)??100)<10).length,c=e.only_open?t.filter(p=>(r(p)??100)>=10):t;return s`${e.label===!1?d:s`<div class="label">${e.label??o("Rolll\xE4den")}</div>`}
      ${i.length?s`<div class="sum display num">${l}<small>${o("von {n} geschlossen",{n:i.length})}</small></div>`:d}
      ${c.map(p=>{let m=r(p),f=a(p),u=m!=null&&m<=2,w=f?m!=null&&m>2?"awning_out":"awning":u?"shutter":"shutter_open",g=m==null?"\u2013":f?m<=2?o("eingefahren"):m>=98?o("ausgefahren"):`${v(m,0)} %`:m>=98?o("offen"):m<=2?o("zu"):`${v(m,0)} %`;return s`<div class="row ${u?"shut":""}">
          ${!f&&m!=null?bt(m,p.s.attributes.device_class==="garage"):y(w)}
          <div class="grow">
            <div class="a">${p.name??p.s.attributes.friendly_name}</div>
            ${m!=null&&m>2&&m<98?s`<div class="pos"><i style="width:${f?m:100-m}%"></i></div>`:d}
          </div>
          <div class="end num">${g}</div>
        </div>`})}`}};Ne.styles=[M,ne,$`
      .sum {
        font-size: 44px;
        line-height: 1;
        margin-bottom: 14px;
      }
      .sum small {
        font-size: calc(18px * var(--af-fs, 1));
        color: var(--af-ink-3);
        font-family: var(--af-sans);
        letter-spacing: 0;
        margin-left: 8px;
      }
      .row {
        padding: calc(10px * var(--af-dense, 1)) 0;
      }
      .a {
        font-size: calc(18px * var(--af-fs, 1));
      }
      .row > .ic {
        font-size: 28px;
        color: var(--af-ink-2);
      }
      .row.shut > .ic {
        color: var(--af-accent);
      }
      .pos {
        height: 3px;
        border-radius: 2px;
        background: var(--af-line);
        margin-top: 7px;
        overflow: hidden;
      }
      .pos i {
        display: block;
        height: 100%;
        background: var(--af-ink-3);
      }
      .end {
        font-size: calc(17px * var(--af-fs, 1));
        color: var(--af-ink-2);
        min-width: calc(74px * var(--af-fs, 1));
        white-space: nowrap;
      }
    `];var We=class extends E{constructor(){super(...arguments);this.grows=!0}watched(){let{devices:e,low:t}=this.overview();return[...e.flatMap(r=>[r.id,r.id.replace(/_level$/,"_state")]),...t.map(r=>r.id)]}overview(){let e=this.options.forecast===!1?void 0:Et(this.hass,"batteries",()=>this.requestUpdate());return pt(this.hass,this.options,e)}row(e,t){let r=Number(this.options.threshold??21),a=e.level!=null&&e.level<r,i=e.charging?"":Be(e);if(i&&e.level!=null){let l=!!e.until&&dt(e.until)<=ct;return s`<div class="row ${l?"lowrow":""}">
        ${Ve(e.level,l)}
        <div class="grow">
          <div class="a">${e.name}</div>
          <div class="until"><span class="long">${i}</span><span class="short">${Be(e,!0)}</span></div>
        </div>
        <div class="end pct quiet num">${v(e.level,0)} %</div>
      </div>`}return s`<div class="row ${t?"lowrow":""}">
      ${(t||e.kind==="other")&&e.level!=null?Ve(e.level,a||t):y(t||e.kind==="other"?"battery":e.kind)}
      <div class="grow">
        <div class="a">${e.name}${e.charging?y("charge","bolt"):d}</div>
        ${e.level!=null?s`<div class="meter"><i class=${e.charging?"charging":a||t?"low sc sc-low":""} style="width:${Math.max(2,Math.min(100,e.level))}%"></i></div>`:d}
      </div>
      <div class="end pct num">${e.level!=null?`${v(e.level,0)} %`:o("schwach")}</div>
    </div>`}render(){let e=this.options,{devices:t,low:r}=this.overview(),a=e.part??"both",i=Number(e.max??(a==="low"?7:5));this.dropRows=a!=="devices";let l=r.some(f=>f.until)?o("Als N\xE4chstes leer"):o("Batterie wechseln"),c=a==="low"?l:o("Akkus"),p=e.label===!1?d:s`<div class="label">${e.label??c}</div>`,m=r.length?s`${a==="both"?s`<div class="sub">${l}</div>`:d}
          ${r.slice(0,i).map(f=>this.row(f,!0))}
          ${r.length>i?s`<div class="more">${o("+ {n} weitere",{n:r.length-i})}</div>`:d}`:s`<div class="calm">${y("check")}${a==="low"?o("Alle Batterien in Ordnung"):o("Zubeh\xF6r: alle Batterien in Ordnung")}</div>`;return s`${p} ${a!=="low"?t.map(f=>this.row(f,!1)):d} ${a!=="devices"?m:d}`}};We.styles=[M,ne,$`
      /* Für den Blick aus ein paar Metern: große Zeilen */
      .row {
        padding: calc(18px * var(--af-dense, 1)) 0;
        gap: 20px;
      }
      .row > .ic {
        font-size: 34px;
        color: var(--af-ink-2);
      }
      /* Neutral, nur Laden (grün) und Schwach (Warnfarbe) fallen auf – die Akzentfarbe kann rot sein */
      .meter i {
        background: var(--af-ink-2);
      }
      .a {
        font-size: calc(27px * var(--af-fs, 1));
      }
      .pct {
        font-size: calc(30px * var(--af-fs, 1));
        min-width: 3.2em;
      }
      .meter {
        height: 8px;
        border-radius: 4px;
        margin-top: 12px;
      }
      .row .bolt {
        font-size: 0.8em;
        color: var(--af-good-text);
        margin-left: 6px;
        vertical-align: -0.08em;
      }
      .meter i.low {
        background: var(--af-alert);
      }
      .meter i.charging {
        background: var(--af-good);
      }
      .sub {
        margin: 18px 0 4px;
        font-size: calc(15px * var(--af-fs, 1));
        letter-spacing: var(--af-label-track, 0.12em);
        text-transform: var(--af-label-case, uppercase);
        color: var(--af-ink-3);
      }
      .lowrow > .ic,
      .lowrow .pct {
        color: var(--af-alert);
      }
      .until {
        font-size: calc(21px * var(--af-fs, 1));
        color: var(--af-ink-2);
        margin-top: 6px;
      }
      :host {
        container-type: inline-size;
      }
      .short {
        display: none;
      }
      /* schmale Kachel: „bis 8. Nov.“ statt ganzer Sätze */
      @container (max-width: 520px) {
        .long {
          display: none;
        }
        .short {
          display: inline;
        }
      }
      .until {
        white-space: nowrap;
      }
      /* sehr schmal: Name und Datum zählen mehr als die Prozentzahl */
      @container (max-width: 340px) {
        .pct.quiet {
          display: none;
        }
        .row:has(.until),
        .row:has(.until) .grow {
          gap: 10px !important;
        }
        .row:has(.until) .a {
          font-size: calc(23px * var(--af-fs, 1));
        }
      }
      /* alle Zeilen darunter sind weggefallen */
      .sub:has(+ .row[style*="none"]) {
        display: none;
      }
      /* flache Kachel: Datum neben dem Namen statt darunter */
      :host([bare]) .grow:has(.until) {
        display: flex;
        align-items: baseline;
        justify-content: space-between;
        gap: 18px;
      }
      :host([bare]) .until {
        margin-top: 0;
      }
      :host([bare]) .row:has(.until) {
        padding: calc(9px * var(--af-dense, 1)) 0;
      }
      :host([bare]) .row:has(.until) > .ic {
        font-size: 27px;
      }
      .lowrow .until {
        color: var(--af-alert);
      }
      .pct.quiet {
        font-size: calc(21px * var(--af-fs, 1));
        color: var(--af-ink-3);
      }
      .calm {
        margin-top: 14px;
      }
      .more {
        font-size: calc(16px * var(--af-fs, 1));
        color: var(--af-ink-3);
        padding-top: 8px;
      }
    `];var Le=class extends E{constructor(){super(...arguments);this.grows=!0;this.rows=[];this.loaded=!1;this.key=""}willUpdate(){let e=`${new Date().toDateString()}|${Math.floor(Date.now()/6e5)}|${JSON.stringify([this.options.devices,this.options.exclude])}`;this.hass&&e!==this.key&&(this.key=e,this.load())}async devices(){let e=(this.options.devices??[]).filter(t=>t.entity);if(e.length)return e.map(t=>({id:t.entity,name:t.name}));try{return((await this.hass.callWS({type:"energy/get_prefs"})).device_consumption??[]).map(r=>({id:r.stat_consumption,name:r.name}))}catch{return[]}}async load(){let e=new Set(this.options.exclude??[]),t=(await this.devices()).filter(a=>!e.has(a.id)),r=await Promise.all(t.map(async a=>{try{let i=await this.hass.callWS({type:"recorder/statistic_during_period",statistic_id:a.id,calendar:{period:"day"},types:["change"]}),l=typeof i.change=="number"?i.change:NaN,c=String(b(this.hass,a.id)?.attributes.unit_of_measurement??"kWh");if(c==="Wh"&&(l/=1e3),c==="MWh"&&(l*=1e3),!Number.isFinite(l)||l<=0)return null;let p=a.name||String(b(this.hass,a.id)?.attributes.friendly_name??a.id).replace(/\s*(energie|energy|energieverbrauch|verbrauch)$/i,"");return{id:a.id,name:p,kwh:l}}catch{return null}}));this.rows=r.filter(a=>!!a).sort((a,i)=>i.kwh-a.kwh),this.loaded=!0,this.requestUpdate()}render(){let e=this.options,t=this.rows.slice(0,Number(e.count??3)),r=t[0]?.kwh??1,a=e.label===!1?d:s`<div class="label">${e.label??o("Gr\xF6\xDFte Verbraucher heute")}</div>`;return t.length?s`${a}
      ${t.map((i,l)=>s`<div class="row">
          <div class="rank num">${l+1}</div>
          <div class="grow">
            <div class="a">${i.name}</div>
            <div class="meter"><i style="width:${Math.max(3,i.kwh/r*100)}%"></i></div>
          </div>
          <div class="end pct num">${v(i.kwh,i.kwh<10?2:1)} kWh</div>
        </div>`)}`:s`${a}<div class="calm">${y("plug")}${this.loaded?o("Heute noch kein Verbrauch gemessen"):o("Wird berechnet \u2026")}</div>`}};Le.styles=[M,ne,$`
      .row > .rank {
        width: 1.4em;
        flex: none;
        font-size: calc(22px * var(--af-fs, 1));
        color: var(--af-ink-3);
      }
      .pct {
        font-size: calc(22px * var(--af-fs, 1));
      }
      .meter i {
        background: var(--af-accent);
      }
    `];T("af-agenda",Oe);T("af-consumers",Le);T("af-batteries",We);T("af-appliances",Ce);T("af-covers",Ne);var Ut=60,Vt=[15,30,45,60,90,120,180,240],Pt="ambiframe-calendar",It=h=>{try{return h&&localStorage.setItem(Pt,h),localStorage.getItem(Pt)}catch{return null}},re=class extends Xe{constructor(){super(...arguments);this.options={};this.control=!1;this.portrait=!1;this.month=new Date(new Date().getFullYear(),new Date().getMonth(),1);this.day=I(new Date);this.events=[];this.busySaving=!1;this.problem="";this.native=!1;this.unwatch=[];this.swiped=!1;this.onDown=e=>{this.swiped=!1,this.from={x:e.clientX,y:e.clientY}};this.onUp=e=>{let t=this.from;if(this.from=void 0,!t||this.draft)return;let r=e.clientX-t.x;Math.abs(r)<Ut||Math.abs(r)<Math.abs(e.clientY-t.y)||(this.swiped=!0,this.turn(r<0?1:-1))};this.guard=e=>{this.swiped&&(this.swiped=!1,e.stopPropagation())};this.onKeys=e=>{let t=this.field;if(t){if(e.detail.native)return void(this.native=!0);this.set({summary:Tt(t,e.detail)})}};this.save=async()=>{let e=this.draft,t=e.summary.trim();if(!(!t||this.busySaving||!this.hass)){if(this.ctx?.preview)return this.say(o("Nur Vorschau \u2013 hier wird nichts geschaltet"));this.busySaving=!0,this.problem="";try{await gt(this.hass,{calendar:e.calendar,summary:t,start:this.start,minutes:e.allDay?0:e.minutes}),It(e.calendar),this.draft=void 0,this.pick(e.day),this.say(o("Eingetragen: {name}",{name:t}))}catch(r){this.problem=o("Fehlgeschlagen: {error}",{error:He(r)})}finally{this.busySaving=!1}}}}get busy(){return!!this.draft}get ids(){return this.options.calendars??[]}get people(){return this.options.people??[]}connectedCallback(){super.connectedCallback(),this.unwatch=[ge(()=>this.load()),le(()=>this.requestUpdate())],typeof ResizeObserver<"u"&&(this.size=new ResizeObserver(()=>this.requestUpdate()),this.size.observe(this)),this.addEventListener("pointerdown",this.onDown),this.addEventListener("pointerup",this.onUp),this.addEventListener("click",this.guard,!0)}disconnectedCallback(){super.disconnectedCallback(),this.unwatch.forEach(e=>e()),this.size?.disconnect(),this.removeEventListener("pointerdown",this.onDown),this.removeEventListener("pointerup",this.onUp),this.removeEventListener("click",this.guard,!0)}turn(e){this.month=new Date(this.month.getFullYear(),this.month.getMonth()+e,1);let t=I(new Date);this.pick(t.getMonth()===this.month.getMonth()&&t.getFullYear()===this.month.getFullYear()?t:this.month)}pick(e){this.day=e,this.sure=void 0,e.getMonth()!==this.month.getMonth()&&(this.month=new Date(e.getFullYear(),e.getMonth(),1))}get grid(){return me(this.month,fe(this.hass,S()))}load(){if(!this.hass||!this.ids.length)return;let e=this.grid;ve(this.hass,this.ids,e[0],R(e.at(-1),1)).then(t=>{e[0].getTime()===this.grid[0].getTime()&&(this.events=t)})}willUpdate(e){(e.has("month")||e.has("options"))&&this.load()}updated(e){e.has("draft")&&this.draft&&!e.get("draft")&&this.field?.focus({preventScroll:!0}),e.has("native")&&this.native&&this.field?.focus()}get field(){return this.renderRoot.querySelector("input")}open(){let e=new Date,t=this.day.getTime()===I(e).getTime(),r=we(this.hass,this.ids),a=It();this.problem="",this.draft={summary:"",day:this.day,allDay:!1,hour:t?Math.min(23,e.getHours()+1):9,minute:0,minutes:60,calendar:a&&r.includes(a)?a:r[0]}}set(e){this.draft={...this.draft,...e}}get ideas(){let e=this.draft.summary.trim().toLowerCase(),t=new Map;for(let r of this.events)r.summary&&r.calendar===this.draft.calendar&&t.set(r.summary,(t.get(r.summary)??0)+1);return[...t.keys()].filter(r=>r.toLowerCase().includes(e)&&r.toLowerCase()!==e).sort((r,a)=>t.get(a)-t.get(r)).slice(0,this.portrait?4:10)}get start(){let e=this.draft;return new Date(e.day.getFullYear(),e.day.getMonth(),e.day.getDate(),e.allDay?0:e.hour,e.allDay?0:e.minute)}say(e,t=!1){this.dispatchEvent(new CustomEvent("af-say",{detail:{text:e,bad:t},bubbles:!0,composed:!0}))}async erase(e){if(this.sure!==e)return void(this.sure=e);if(!(this.busySaving||!this.hass)){if(this.ctx?.preview)return this.say(o("Nur Vorschau \u2013 hier wird nichts geschaltet"));this.busySaving=!0;try{let t=await vt(this.hass,e);this.say(t?o("Gel\xF6scht: {name}",{name:e.summary}):o("Dieser Termin l\xE4sst sich hier nicht l\xF6schen."),!t)}catch(t){this.say(o("Fehlgeschlagen: {error}",{error:He(t)}),!0)}finally{this.busySaving=!1,this.sure=void 0}}}renderForm(){let e=this.draft,t=this.start,r=new Intl.DateTimeFormat(S(),{hour:"numeric"}),a=f=>r.format(new Date(2024,0,1,f)).replace(/\s?(Uhr|h|uur)$/,""),i=(f,u,w,g="")=>s`<button type="button" class="chip ${u?"on":""}" style=${g} aria-pressed=${u?"true":"false"} @click=${w}>${f}</button>`,l=we(this.hass,this.ids),c=f=>f<60?o("{n} min",{n:f}):o("{n} Std.",{n:(f/60).toLocaleString(S())}),p=new Date(t.getTime()+e.minutes*6e4),m=`${j(e.day)>=0&&j(e.day)<3?`${K(e.day)}, `:""}${B(e.day)}`;return s`<form class="form" @submit=${f=>(f.preventDefault(),void this.save())}>
      <section class="what">
        <label for="was">${o("Was steht an?")}</label>
        <input
          id="was"
          type="text"
          autocomplete="off"
          enterkeyhint="done"
          maxlength="120"
          inputmode=${this.native?"text":"none"}
          .value=${e.summary}
          @input=${f=>this.set({summary:f.target.value})}
        />
        <div class="chips ideas">${this.ideas.map(f=>i(f,!1,()=>this.set({summary:f})))}</div>
        ${this.native?s`<button type="button" class="chip own" @click=${()=>this.native=!1}>${o("Tastatur am Display")}</button>`:s`<af-keys .start=${!e.summary} @af-key=${this.onKeys}></af-keys>`}
      </section>
      <section class="when">
        <div class="step">
          <button type="button" aria-label=${o("Tag fr\xFCher")} @click=${()=>this.set({day:R(e.day,-1)})}>${V("back")}</button>
          <b>${m}</b>
          <button type="button" aria-label=${o("Tag sp\xE4ter")} @click=${()=>this.set({day:R(e.day,1)})}>${V("forward")}</button>
        </div>
        <div class="chips two">${i(o("Mit Uhrzeit"),!e.allDay,()=>this.set({allDay:!1}))}${i(o("Ganzt\xE4gig"),e.allDay,()=>this.set({allDay:!0}))}</div>
        <div class="clock" ?inert=${e.allDay}>
          <div class="chips hours num" role="group" aria-label=${o("Stunde")}>${Array.from({length:24},(f,u)=>i(a(u),e.hour===u,()=>this.set({hour:u})))}</div>
          <div class="chips mins num" role="group" aria-label=${o("Minute")}>${[0,15,30,45].map(f=>i(`:${String(f).padStart(2,"0")}`,e.minute===f,()=>this.set({minute:f})))}</div>
          <div class="chips mins num" role="group" aria-label=${o("Dauer")}>${Vt.map(f=>i(c(f),e.minutes===f,()=>this.set({minutes:f})))}</div>
        </div>
        ${l.length>1?s`<div class="chips cals" role="group" aria-label=${o("Kalender")}>${l.map(f=>i(A(this.hass,f),e.calendar===f,()=>this.set({calendar:f}),`--c:${Z({summary:"",calendar:f},this.people,this.ids)}`))}</div>`:d}
        ${this.problem?s`<p class="bad" role="alert">${this.problem}</p>`:d}
        <div class="go">
          <button type="button" @click=${()=>this.draft=void 0}>${o("Abbrechen")}</button>
          <button type="submit" class="main" ?disabled=${!e.summary.trim()||this.busySaving}>${o("Eintragen")}<small class="num">${B(e.day,"short")} · ${e.allDay?o("ganztags"):`${k(t)} \u2013 ${k(p)}`}</small></button>
        </div>
      </section>
    </form>`}renderEvent(e){let[t,r]=he(e),a=r>t,i=G(e)?a?`${B(t,"short")} \u2013 ${B(r,"short")}`:o("ganztags"):a?`${B(t,"short")} ${k(O(e))} \u2013 ${B(r,"short")} ${k(te(e))}`:`${k(O(e))} \u2013 ${k(te(e))}`,l=this.control&&this.options.add&&ut(this.hass,e.calendar);return s`<li class=${ae(e,new Date)?"gone":""} style="--c:${Z(e,this.people,this.ids)}">
      <div>
        <span class="t num">${i}</span>
        <b>${e.summary}</b>
        ${e.location?s`<span class="t">${e.location.split(",")[0]}</span>`:d}
      </div>
      ${l?s`<button class="del ${this.sure===e?"sure":""}" aria-label=${`${o("L\xF6schen")}: ${e.summary}`} @click=${()=>{this.erase(e)}}>${this.sure===e?o("Wirklich l\xF6schen?"):V("close")}</button>`:d}
    </li>`}render(){if(this.draft)return this.renderForm();let e=new Date,t=this.grid,r=parseFloat(getComputedStyle(this).getPropertyValue("--af-fs"))||1,a={w:this.offsetWidth*(this.portrait?1:.62),h:this.offsetHeight*(this.portrait?.58:1)-130},i=a.w/7<92*r?0:Math.max(0,Math.floor((a.h/(t.length/7)-5-Q*r)/(se*r))),l=ce(this.hass),c=Y(this.events,this.day),p=l.get(`${this.day.getFullYear()}-${String(this.day.getMonth()+1).padStart(2,"0")}-${String(this.day.getDate()).padStart(2,"0")}`),m=j(this.day)>=0&&j(this.day)<3,f=this.control&&this.options.add&&we(this.hass,this.ids).length>0;return s`<div class="cal">
      <div class="left">
        <div class="step">
          <button aria-label=${o("Monat zur\xFCck")} @click=${()=>this.turn(-1)}>${V("back")}</button>
          <b class="display">${this.month.toLocaleDateString(S(),{month:"long",year:"numeric"})}</b>
          <button aria-label=${o("Monat vor")} @click=${()=>this.turn(1)}>${V("forward")}</button>
          <button class="now" @click=${()=>this.pick(I(new Date))}>${o("Heute")}</button>
        </div>
        ${Me({events:this.events,now:e,holidays:l,color:u=>Z(u,this.people,this.ids),days:t,month:this.month.getMonth(),rows:i,narrow:a.w/7<124*r,weekNumbers:!!this.options.week_numbers&&i>0,selected:this.day,pick:u=>this.pick(u)})}
        ${Ee(ue(this.people,this.ids,u=>A(this.hass,u)))}
      </div>
      <aside>
        <h3 class="display">${m?s`${K(this.day)}<small>${B(this.day)}</small>`:B(this.day)}</h3>
        ${p?s`<p class="holiday">${p}</p>`:d}
        ${c.length?s`<ul>${c.map(u=>this.renderEvent(u))}</ul>`:s`<p class="none">${o("Nichts eingetragen")}</p>`}
        ${f?s`<button class="main add" @click=${()=>this.open()}>${V("plus")}${o("Termin eintragen")}</button>`:d}
      </aside>
    </div>`}};re.properties={hass:{attribute:!1},ctx:{attribute:!1},options:{attribute:!1},control:{type:Boolean},portrait:{type:Boolean,reflect:!0},month:{state:!0},day:{state:!0},draft:{state:!0},events:{state:!0},sure:{state:!0},busySaving:{state:!0},problem:{state:!0},native:{state:!0}},re.styles=[Te,Ot,$`
      .cal,
      .form {
        height: 100%;
        box-sizing: border-box;
        display: grid;
        grid-template-columns: minmax(0, 1.65fr) minmax(0, 1fr);
        gap: 32px;
      }
      .left,
      aside,
      section {
        display: flex;
        flex-direction: column;
        gap: 14px;
        min-width: 0;
        min-height: 0;
      }
      .month button.mday {
        min-width: 0;
        min-height: 0;
        justify-content: flex-start;
        border: 0;
      }
      .month.dots button.mday {
        justify-content: center;
      }
      .step {
        display: flex;
        align-items: center;
        gap: 12px;
      }
      .step b {
        flex: 1;
        text-align: center;
        font-size: calc(24px * var(--af-fs, 1));
        font-weight: 500;
        line-height: 1.2;
      }
      .left .step b {
        flex: none;
        min-width: 9.5em;
        font-size: calc(30px * var(--af-fs, 1));
        font-weight: var(--af-display-weight, 400);
        font-family: var(--af-display, var(--af-sans));
      }
      .step .now {
        margin-left: auto;
        padding: 0 24px;
      }
      :is(h3, .step b)::first-letter {
        text-transform: uppercase;
      }
      h3 small {
        display: block;
        margin-top: 4px;
        font-family: var(--af-sans);
        font-size: calc(18px * var(--af-fs, 1));
        letter-spacing: 0;
        color: var(--af-ink-2);
      }
      .holiday,
      .none,
      .bad {
        margin: 0;
        font-size: calc(20px * var(--af-fs, 1));
        color: var(--af-ink-2);
      }
      .holiday {
        color: var(--af-accent-text);
      }
      .bad {
        color: var(--af-alert);
      }
      .none {
        flex: 1;
      }
      ul {
        flex: 1;
        min-height: 0;
        margin: 0;
        padding: 0;
        list-style: none;
        display: flex;
        flex-direction: column;
        gap: 10px;
        overflow-y: auto;
        touch-action: pan-y;
        overscroll-behavior: contain;
        scrollbar-width: none;
      }
      li {
        flex: none;
        display: flex;
        align-items: center;
        gap: 12px;
        padding: 14px 14px 14px 20px;
        background: linear-gradient(var(--c), var(--c)) 0 50% / 5px calc(100% - 20px) no-repeat, color-mix(in srgb, var(--c) 13%, transparent);
        border-radius: min(var(--af-card-radius, 14px), 14px);
      }
      li.gone {
        opacity: 0.6;
      }
      li div {
        flex: 1;
        min-width: 0;
        display: grid;
        gap: 2px;
      }
      li b {
        font-size: calc(23px * var(--af-fs, 1));
        font-weight: 500;
        line-height: 1.25;
        overflow-wrap: anywhere;
      }
      .t {
        font-size: calc(18px * var(--af-fs, 1));
        color: var(--af-ink-2);
      }
      .del {
        flex: none;
        min-width: 52px;
        min-height: 52px;
        border-color: transparent;
        background: none;
        color: var(--af-ink-2);
      }
      .del.sure {
        max-width: 130px;
        padding: 6px 14px;
        font-size: calc(17px * var(--af-fs, 1));
        line-height: 1.15;
        color: var(--af-ink);
        border-color: var(--af-alert);
      }
      .add {
        flex: none;
        min-height: 68px;
      }
      :host([portrait]) .cal {
        grid-template-columns: none;
        grid-template-rows: minmax(0, 1.4fr) minmax(0, 1fr);
      }

      /* ── Eintragen ── */
      .form {
        grid-template-columns: minmax(0, 1.12fr) minmax(0, 1fr);
      }
      :host([portrait]) .form {
        display: flex;
        flex-direction: column;
      }
      .own {
        align-self: flex-start;
      }
      .two .chip,
      .cals .chip {
        flex: 1;
      }
      .clock {
        display: grid;
        gap: 12px;
        transition: opacity 0.2s ease;
      }
      .clock[inert] {
        opacity: 0.3;
      }
      .hours {
        display: grid;
        grid-template-columns: repeat(8, minmax(0, 1fr));
        gap: 6px;
      }
      .mins {
        display: grid;
        grid-template-columns: repeat(4, minmax(0, 1fr));
        gap: 6px;
      }
      :is(.hours, .mins) .chip {
        padding: 0;
        min-height: 46px;
      }
      .cals .chip::before {
        content: "";
        width: 12px;
        height: 12px;
        border-radius: 4px;
        background: var(--c);
      }
      .go {
        display: flex;
        gap: 12px;
        margin-top: auto;
      }
      .go button {
        min-height: 72px;
        padding: 0 26px;
      }
      .go .main {
        flex: 1;
        flex-direction: column;
        gap: 2px;
      }
      .go small {
        font-size: calc(16px * var(--af-fs, 1));
        color: var(--af-ink-2);
      }
    `];customElements.get("af-calendar-big")||customElements.define("af-calendar-big",re);
