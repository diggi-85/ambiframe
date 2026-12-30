import"./chunk-WAP2KNSR.js";import"./chunk-NZKHKBJW.js";import{a as q}from"./chunk-6RDKWNYR.js";import"./chunk-LL75QOF3.js";import{H as G,J as C,P as I,S as z,m as B,t as U,v as D}from"./chunk-55Q64Y2L.js";import{a as X,e as Q,g as x,h as K}from"./chunk-NGFWEYE5.js";import{e as N,f as h,g as L,j as v,oa as T,ra as R,sa as j,ta as $}from"./chunk-T2ZRBMVZ.js";import"./chunk-5BEVYMCJ.js";var J={accent:"var(--af-accent)",cold:"var(--af-cold)",good:"var(--af-good)",alert:"var(--af-alert)",ink:"var(--af-ink)",muted:"var(--af-ink-2)"},Y=["accent","cold","good","alert","muted"],tt=(l,n=0)=>J[String(l)]??(l?String(l):J[Y[n%Y.length]]),at=new Set(["on","home","open","true","playing","heat","cool","detected"]),ot=new Set(["off","not_home","closed","false","idle","paused","standby","clear"]),W=l=>{let n=parseFloat(l);return Number.isFinite(n)?n:at.has(l)?1:ot.has(l)?0:null},w=(l,n)=>{let e=(n===void 0||n===""?void 0:Number(n))??(Number.isInteger(l)||Math.abs(l)>=100?0:Math.abs(l)>=1?1:2);return l.toLocaleString(Q(),{minimumFractionDigits:e,maximumFractionDigits:e})},_=l=>l?.attributes.unit_of_measurement??"",y=36e5,lt=(l,n,t)=>{if(l.length<=n)return l;let e=l[0][0],s=l[l.length-1][0]-e||1,i=new Map;for(let[r,c]of l){let a=Math.min(n-1,Math.floor((r-e)/s*n)),p=i.get(a);p?t?i.set(a,[p[0],c,1]):i.set(a,[p[0],p[1]+c,p[2]+1]):i.set(a,[r,c,1])}return[...i.values()].map(([r,c,a])=>[r,c/a])},S=class S extends R{constructor(){super(...arguments);this.series=[];this.loadedKey="";this.loading=!1;this.failed="";this.gid=S.gid++}get ids(){let t=this.options;return(Array.isArray(t.entities)?t.entities:t.entity?[{entity:t.entity}]:[]).map(s=>typeof s=="string"?{entity:s}:s).filter(s=>!!s?.entity)}get hours(){return Math.max(1,Number(this.options.hours)||24)}get period(){return this.options.period??(this.hours>72?"day":"hour")}watched(){return this.ids.map(t=>t.entity)}connectedCallback(){super.connectedCallback(),this.timer=window.setInterval(()=>{this.load()},5*6e4)}disconnectedCallback(){super.disconnectedCallback(),clearInterval(this.timer),this.loadedKey=""}willUpdate(){let t=JSON.stringify([this.ids,this.hours,this.options.kind,this.period]);this.hass&&t!==this.loadedKey&&(this.loadedKey=t,this.load())}async load(){let t=this.hass,e=this.ids;if(!t||!e.length||this.loading)return;this.loading=!0;let s=this.options.kind??"line",i=new Date(Date.now()-this.hours*y);try{let r={},c={};if(s==="bar"||this.hours>72){let a=s==="bar"?this.period:this.hours>336?"day":"hour",p=a==="day"?D(i):new Date(Math.floor(i.getTime()/y)*y),u=await t.callWS({type:"recorder/statistics_during_period",statistic_ids:e.map(d=>d.entity),period:a,start_time:p.toISOString(),types:s==="bar"?["change","mean"]:["mean","state"]});for(let d of e)r[d.entity]=(u[d.entity]??[]).map(g=>[g.start,Number(s==="bar"?g.change??g.mean:g.mean??g.state)]).filter(([,g])=>Number.isFinite(g))}else{let a=await t.callWS({type:"history/history_during_period",start_time:i.toISOString(),entity_ids:e.map(p=>p.entity),minimal_response:!0,no_attributes:!0,significant_changes_only:!1});for(let p of e){let u=a[p.entity]??[];c[p.entity]=!/^(sensor|input_number|number)\./.test(p.entity),r[p.entity]=u.map(d=>[Math.max(i.getTime(),(d.lc??d.lu??0)*1e3),W(d.s)]).filter(d=>d[1]!==null)}}this.series=e.map((a,p)=>({id:a.entity,name:a.name??z(t,a.entity),color:tt(a.color,p),step:!!c[a.entity],points:s==="bar"?r[a.entity]:lt(r[a.entity],360,!!c[a.entity])})),this.failed=""}catch(r){this.failed=K(r)}finally{this.loading=!1,this.requestUpdate()}}current(t){let e=I(this.hass,t);return e?W(e.state):null}domain(t,e){let s=this.options,i=Math.min(...t),r=Math.max(...t);e&&(i=Math.min(0,i)),(!Number.isFinite(i)||!Number.isFinite(r))&&([i,r]=[0,1]),r-i<1e-9&&([i,r]=[i-1,r+1]);let c=e?0:(r-i)*.1,a=p=>p!==void 0&&p!==""&&Number.isFinite(Number(p));return[a(s.min)?Number(s.min):i-c,a(s.max)?Number(s.max):r+c]}renderLines(t){let e=t-this.hours*y,s=this.options.kind==="area",i=this.series.map(o=>{let m=this.current(o.id),b=m!==null&&this.hours<=72?[...o.points,[t,m]]:o.points;return{...o,pts:b}}),r=i.flatMap(o=>o.pts.map(([,m])=>m));if(!r.length)return h`<div class="calm">${x("Noch keine Daten im Zeitraum")}</div>`;let[c,a]=this.domain(r,!1),p=o=>(Math.min(t,Math.max(e,o))-e)/(t-e)*1e3,u=o=>300-(Math.min(a,Math.max(c,o))-c)/(a-c)*300,d=i.map((o,m)=>{if(!o.pts.length)return v;let b="";o.pts.forEach(([st,nt],rt)=>{let M=p(st).toFixed(1),H=u(nt).toFixed(1);rt===0?b+=`M${M},${H}`:o.step?b+=`H${M}V${H}`:b+=`L${M},${H}`}),p(o.pts[o.pts.length-1][0])<1e3&&(b+="H1000");let E=p(o.pts[0][0]).toFixed(1),V=s||o.step?L`<path class="fill" d="${b}V300H${E}Z" fill="url(#g${this.gid}-${m})"></path>`:v;return L`<defs><linearGradient id="g${this.gid}-${m}" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stop-color="${o.color}" stop-opacity="0.3"></stop>
          <stop offset="1" stop-color="${o.color}" stop-opacity="0"></stop></linearGradient></defs>
        ${V}<path d="${b}" style="stroke:${o.color}"></path>`}),g=this.options.unit??_(I(this.hass,this.series[0]?.id)),f=this.options.decimals;return h`<div class="plot">
        <svg class="chart-reveal" viewBox="0 0 1000 300" preserveAspectRatio="none">
          <line class="grid" x1="0" x2="1000" y1="0" y2="0"></line>
          <line class="grid" x1="0" x2="1000" y1="150" y2="150"></line>
          <line class="grid" x1="0" x2="1000" y1="300" y2="300"></line>
          ${d}
        </svg>
        ${i.map(o=>{let m=o.pts[o.pts.length-1];return m?h`<span class="chart-dot" style="left:100%;top:${(u(m[1])/3).toFixed(2)}%;--c:${o.color}"></span>`:v})}
        <span class="ylab num" style="top:0;transform:translateY(-130%)">${w(a,f)} ${g}</span>
        <span class="ylab num" style="top:100%;transform:translateY(-130%)">${w(c,f)} ${g}</span>
      </div>
      ${this.renderTimeAxis(e,t)}`}renderTimeAxis(t,e){let s=e-t,i=[1,2,3,6,12,24,48,168].map(d=>d*y),r=i.find(d=>s/d<=5)??i[i.length-1],c=[],a=new Date().getTimezoneOffset()*6e4,p=r>=24*y?D(new Date(t+r)).getTime():Math.ceil((t-a)/r)*r+a;for(let d=p;d<e-r*.3;d+=r)d>t+r*.15&&c.push(d);let u=d=>r>=24*y?C(new Date(d)):G(new Date(d));return h`<div class="x">
      ${c.map(d=>h`<span style="left:${(d-t)/s*100}%">${u(d)}</span>`)}
    </div>`}renderBars(){let t=this.period,e=t==="day"?24*y:y,s=Date.now(),i=t==="day"?Math.max(1,Math.round(this.hours/24)):this.hours,r=Array.from({length:i},(f,o)=>t==="day"?q(new Date(s),1+o-i).getTime():Math.floor(s/y)*y-(i-1-o)*y),c=(f,o)=>f.points.find(([m])=>Math.abs(m-o)<e/2)?.[1],a=this.series.flatMap(f=>r.map(o=>c(f,o)??0));if(!a.some(f=>f!==0))return h`<div class="calm">${x("Noch keine Statistik im Zeitraum")}</div>`;let[p,u]=this.domain(a,!0),d=i>30?2:i>14?4:8,g=(f,o)=>{let m=new Date(f);return t==="day"?i<=14||o%Math.ceil(i/10)===0?i<=8?C(m):`${m.getDate()}.`:"":m.getHours()%(i>12?6:3)===0?`${m.getHours()}`:""};return h`<div class="plot" style="--gap:${d}px">
        <div class="bars">
          ${r.map((f,o)=>h`<div class="slot">
              ${this.series.map(m=>{let b=c(m,f),E=b===void 0?0:(Math.max(p,b)-p)/(u-p)*100;return h`<div class="bar grow-y ${o===i-1?"dim":""}" style="--af-j:${(o/i).toFixed(3)};height:${E}%;background:${m.color}"></div>`})}
            </div>`)}
        </div>
      </div>
      <div class="x slots" style="--gap:${d}px">${r.map((f,o)=>h`<span>${g(f,o)}</span>`)}</div>`}render(){let t=this.options,e=this.ids,s;e.length?this.failed?s=h`<div class="calm">${this.failed}</div>`:this.series.length?s=t.kind==="bar"?this.renderBars():this.renderLines(Date.now()):s=h`<div class="calm">${x("Verlauf wird geladen \u2026")}</div>`:s=h`<div class="calm">${x("Entit\xE4t w\xE4hlen")}</div>`;let i=I(this.hass,e[0]?.entity),r=i?W(i.state):null,c=t.value!==!1&&e.length===1&&r!==null&&t.kind!=="bar",a=e.length>1?h`<div class="legend">
            ${this.series.map(u=>{let d=this.current(u.id);return h`<span><i style="background:${u.color}"></i>${u.name}${d!==null&&t.value!==!1?h` <b class="num">${w(d,t.decimals)}</b>`:v}</span>`})}
          </div>`:v,p=c||e.length>1||t.label?h`<div class="head">
            <div>
              ${t.label?h`<div class="label">${t.label}</div>`:v}
              ${c?h`<div class="now display num">${w(r,t.decimals)}<small>${t.unit??_(i)}</small></div>`:v}
            </div>
            ${a}
          </div>`:v;return h`<div class="wrap ${t.style==="card"?"card":""}">${p}${s}</div>`}};S.styles=[T,N`
      .wrap {
        display: flex;
        flex-direction: column;
        height: 100%;
        box-sizing: border-box;
      }
      .head {
        display: flex;
        align-items: flex-end;
        justify-content: space-between;
        gap: 16px;
        margin-bottom: 12px;
      }
      .now {
        font-size: 46px;
        line-height: 1;
        margin-top: 6px;
      }
      .now small {
        font-size: 0.42em;
        color: var(--af-ink-2);
        margin-left: 4px;
      }
      .legend {
        display: flex;
        flex-wrap: wrap;
        gap: 6px 16px;
        font-size: calc(16px * var(--af-fs, 1));
        color: var(--af-ink-2);
        justify-content: flex-end;
      }
      .legend span {
        display: inline-flex;
        align-items: center;
        gap: 7px;
        white-space: nowrap;
      }
      .legend i {
        width: 9px;
        height: 9px;
        border-radius: 50%;
      }
      .legend b {
        font-weight: 500;
        color: var(--af-ink);
      }
      .plot {
        position: relative;
        flex: 1;
        min-height: 40px;
      }
      svg {
        position: absolute;
        inset: 0;
        width: 100%;
        height: 100%;
        overflow: visible;
      }
      path {
        vector-effect: non-scaling-stroke;
        fill: none;
        stroke-width: 2.5;
        stroke-linejoin: round;
        stroke-linecap: round;
      }
      path.fill {
        stroke: none;
      }
      line.grid {
        stroke: var(--af-line);
        vector-effect: non-scaling-stroke;
        stroke-dasharray: 3 5;
      }
      .ylab {
        position: absolute;
        right: 0;
        font-size: calc(16px * var(--af-fs, 1));
        color: var(--af-ink-3);
      }
      .bars {
        position: absolute;
        inset: 0;
        display: flex;
        align-items: flex-end;
        gap: var(--gap, 6px);
      }
      .slot {
        flex: 1;
        height: 100%;
        display: flex;
        align-items: flex-end;
        justify-content: center;
        gap: 2px;
      }
      .bar {
        flex: 1;
        max-width: 48px;
        border-radius: 6px 6px 2px 2px;
        min-height: 2px;
      }
      .bar.dim {
        opacity: 0.55;
      }
      .x {
        position: relative;
        height: 18px;
        margin-top: 8px;
        font-size: calc(16px * var(--af-fs, 1));
        color: var(--af-ink-3);
      }
      .x span {
        position: absolute;
        transform: translateX(-50%);
        white-space: nowrap;
      }
      .x.slots {
        display: flex;
        gap: var(--gap, 6px);
      }
      .x.slots span {
        position: static;
        transform: none;
        flex: 1;
        text-align: center;
      }
      .calm {
        color: var(--af-ink-3);
        font-size: calc(17px * var(--af-fs, 1));
        margin: auto 0;
      }
    `],S.gid=0;var Z=S,O=class extends R{watched(){return[this.options.entity]}render(){let n=this.options,t=I(this.hass,n.entity),e=n.attribute?t?.attributes[n.attribute]:t?.state,s=parseFloat(String(e)),i=Number(n.min??0),r=Number(n.max??100),c=Number.isFinite(s),a=c?Math.min(100,Math.max(0,(s-i)/(r-i||1)*100)):0,p=(Array.isArray(n.severity)?n.severity:[]).filter(E=>E&&E.from!==""&&Number.isFinite(Number(E.from))).sort((E,V)=>Number(E.from)-Number(V.from)),u=c?p.filter(E=>s>=Number(E.from)).pop():void 0,d=tt(u?.color??n.color??"accent"),g=n.kind==="half",f=g?"M 16 100 A 84 84 0 0 1 184 100":"M 100 16 A 84 84 0 1 1 99.99 16",o=n.unit??(n.attribute?"":_(t)),m=n.name??(t?z(this.hass,n.entity):""),b=m?h`<div class="name">${n.icon?B(n.icon):v}${m}</div>`:v;return h`<div class="wrap ${g?"half":""} ${n.style==="card"?"card":""}">
      <div class="dial">
        <svg viewBox=${g?"0 0 200 108":"0 0 200 200"} preserveAspectRatio="xMidYMid meet">
          <path class="track" d=${f} pathLength="100" stroke-width="12"></path>
          <path class="val ring-sweep" d=${f} pathLength="100" stroke-width="12" style="stroke:${d};stroke-dasharray:${a} 100;${a?"":"opacity:0"}"></path>
        </svg>
        <div class="center">
          <div class="v display num">${c?w(s,n.decimals):"\u2013"}${c&&o?h`<small>${o}</small>`:v}</div>
          ${g?v:b}
        </div>
      </div>
      ${g?h`<div class="range"><span class="num">${w(i,0)}</span><span class="num">${w(r,0)}</span></div>
            ${b}`:v}
    </div>`}};O.styles=[T,N`
      :host {
        container-type: size;
      }
      .wrap {
        position: relative;
        width: 100%;
        height: 100%;
        display: flex;
        flex-direction: column;
        align-items: center;
        justify-content: center;
        box-sizing: border-box;
      }
      .dial {
        position: relative;
        flex: 1;
        width: 100%;
        min-height: 0;
      }
      .dial > svg {
        position: absolute;
        inset: 0;
        width: 100%;
        height: 100%;
      }
      .dial path {
        fill: none;
        stroke-linecap: round;
      }
      .track {
        stroke: var(--af-line);
      }
      .val {
        transition: stroke-dasharray 0.9s var(--af-ease, ease), stroke 0.6s;
      }
      .center {
        position: absolute;
        inset: 0;
        display: flex;
        flex-direction: column;
        align-items: center;
        justify-content: center;
        text-align: center;
        line-height: 1;
      }
      .half .center {
        justify-content: flex-end;
        padding-bottom: 2%;
      }
      .v {
        font-size: min(20cqmin, 110px);
      }
      .half .v {
        font-size: min(24cqmin, 110px);
      }
      .v small {
        font-size: 0.38em;
        color: var(--af-ink-2);
        margin-left: 3px;
      }
      .name {
        margin-top: 10px;
        font-size: min(7cqmin, 22px);
        color: var(--af-ink-2);
        display: flex;
        align-items: center;
        gap: 8px;
      }
      .name .ic {
        width: 1.1em;
        height: 1.1em;
        color: var(--af-accent);
      }
      .range {
        width: 100%;
        display: flex;
        justify-content: space-between;
        font-size: calc(16px * var(--af-fs, 1));
        color: var(--af-ink-3);
        padding: 4px 4% 0;
        box-sizing: border-box;
      }
    `];var F=class extends R{constructor(){super(...arguments);this.urlTpl=new U(this);this.capTpl=new U(this);this.tick=0;this.resolved=new Map;this.failed=!1}shouldUpdate(t){if(t.size===1&&t.has("hass")&&this.options.entity&&!this.options.url){let e=t.get("hass"),s=this.options.entity;return e?.states[s]?.attributes.entity_picture!==this.hass?.states[s]?.attributes.entity_picture}return super.shouldUpdate(t)}connectedCallback(){super.connectedCallback(),this.restartTimer()}disconnectedCallback(){super.disconnectedCallback(),clearInterval(this.timer)}restartTimer(){clearInterval(this.timer);let t=Number(this.options.refresh)||0;t>0&&(this.timer=window.setInterval(()=>{this.tick++,this.requestUpdate()},Math.max(5,t)*1e3))}willUpdate(t){t.has("options")&&this.restartTimer(),this.urlTpl.set(this.hass,this.options.url),this.capTpl.set(this.hass,this.options.caption),this.pick()}async pick(){let t=this.options,e;if(t.url?(e=this.urlTpl.text(t.url)?.trim(),e?.startsWith("\u26A0")&&(e=void 0)):t.entity&&(e=I(this.hass,t.entity)?.attributes.entity_picture),!e){this.wanted=void 0;return}if(e.startsWith("media-source://")){let r=this.resolved.get(e);if(r&&Date.now()-r.at<45*6e4)e=r.url;else if(this.hass){let c=e;try{let a=await this.hass.callWS({type:"media_source/resolve_media",media_content_id:c,expires:3600});this.resolved.set(c,{url:a.url,at:Date.now()}),e=a.url}catch{this.failed=!0,this.requestUpdate();return}}}let s=this.tick&&!e.includes("authSig")?`${e}${e.includes("?")?"&":"?"}_wb=${this.tick}`:e;if(s===this.wanted)return;this.wanted=s;let i=new Image;i.onload=()=>{this.wanted===s&&(this.shown=s,this.failed=!1,this.requestUpdate())},i.onerror=()=>{this.wanted===s&&(this.failed=!this.shown,this.requestUpdate())},i.src=s}render(){let t=this.options,e=t.caption?this.capTpl.text(t.caption):"";this.style.setProperty("--fit",t.fit==="contain"?"contain":"cover"),this.style.setProperty("--r",`${Number(t.radius??28)}px`);let s=!t.url&&!t.entity?x("Bild-Link oder Entit\xE4t w\xE4hlen"):this.failed?x("Bild nicht ladbar"):"";return h`${this.shown?h`<img src=${this.shown} alt="" @error=${i=>i.target.style.visibility="hidden"} />`:h`<div class="ph">${s}</div>`}
    ${e?h`<div class="cap">${e}</div>`:v}`}};F.styles=[T,N`
      :host {
        position: relative;
        overflow: hidden;
        border-radius: var(--r, 28px);
      }
      img {
        position: absolute;
        inset: 0;
        width: 100%;
        height: 100%;
        object-fit: var(--fit, cover);
        animation: img-in 0.8s var(--af-ease, ease) backwards;
      }
      @keyframes img-in {
        from {
          opacity: 0;
        }
      }
      .ph {
        position: absolute;
        inset: 0;
        display: flex;
        align-items: center;
        justify-content: center;
        background: var(--af-surface);
        color: var(--af-ink-3);
        font-size: calc(16px * var(--af-fs, 1));
        text-align: center;
        padding: 16px;
      }
      .cap {
        position: absolute;
        left: 0;
        right: 0;
        bottom: 0;
        padding: 40px 22px 18px;
        background: linear-gradient(to top, rgba(0, 0, 0, 0.7), transparent);
        color: #fff;
        font-size: calc(18px * var(--af-fs, 1));
      }
    `];$("af-chart",Z);$("af-gauge",O);$("af-image",F);var k=l=>(l+11)%12+1,ct=["","EINS@5","ZWEI@5","DREI@6","VIER@6","F\xDCNF@4","SECHS@7","SIEBEN@8","ACHT@7","NEUN@9","ZEHN@9","ELF@4","ZW\xD6LF@8"],et=["","ONE@5","TWO@6","THREE@5","FOUR@6","FIVE@6","SIX@5","SEVEN@8","EIGHT@7","NINE@4","TEN@9","ELEVEN@7","TWELVE@8"],it=["","EEN@4","TWEE@5","DRIE@5","VIER@6","VIJF@6","ZES@6","ZEVEN@7","ACHT@8","NEGEN@7","TIEN@8","ELF@8","TWAALF@9"],dt=["","UNE@2","DEUX@0","TROIS@1","QUATRE@1","CINQ@3","SIX@3","SEPT@2","HUIT@3","NEUF@2","DIX@4","ONZE@5"],P={de:{rows:["ESKISTAF\xDCNF","ZEHNZWANZIG","DREIVIERTEL","VORFUNKNACH","HALBAELF\xDCNF","EINSXAMZWEI","DREIPMJVIER","SECHSNLACHT","SIEBENZW\xD6LF","ZEHNEUNKUHR"],words:(l,n)=>{let t=s=>ct[k(s)],e=t(l+1);return["ES","IST",...[[k(l)===1?"EIN@5":t(l),"UHR"],["F\xDCNF","NACH",t(l)],["ZEHN","NACH",t(l)],["VIERTEL","NACH",t(l)],["ZWANZIG","NACH",t(l)],["F\xDCNF","VOR","HALB",e],["HALB",e],["F\xDCNF","NACH","HALB",e],["ZWANZIG","VOR",e],["VIERTEL","VOR",e],["ZEHN","VOR",e],["F\xDCNF","VOR",e]][n/5]]}},en:{rows:["ITLISASAMPM","ACQUARTERDC","TWENTYFIVEX","HALFSTENFTO","PASTERUNINE","ONESIXTHREE","FOURFIVETWO","EIGHTELEVEN","SEVENTWELVE","TENSEOCLOCK"],words:(l,n)=>{let t=et[k(l)],e=et[k(l+1)];return["IT","IS",...[[t,"OCLOCK"],["FIVE","PAST",t],["TEN","PAST",t],["A@1","QUARTER","PAST",t],["TWENTY","PAST",t],["TWENTY","FIVE","PAST",t],["HALF","PAST",t],["TWENTY","FIVE","TO",e],["TWENTY","TO",e],["A@1","QUARTER","TO",e],["TEN","TO",e],["FIVE","TO",e]][n/5]]}},nl:{rows:["HETKISAVIJF","TIENATZVOOR","OVERMEKWART","HALFSPMOVER","VOORTHGEENS","TWEEAMCDRIE","VIERVIJFZES","ZEVENONEGEN","ACHTTIENELF","TWAALFPMUUR"],words:(l,n)=>{let t=it[k(l)],e=it[k(l+1)];return["HET","IS",...[[t,"UUR"],["VIJF","OVER",t],["TIEN","OVER",t],["KWART","OVER",t],["TIEN","VOOR","HALF",e],["VIJF","VOOR","HALF",e],["HALF",e],["VIJF","OVER","HALF",e],["TIEN","OVER","HALF",e],["KWART","VOOR",e],["TIEN","VOOR",e],["VIJF","VOOR",e]][n/5]]}},fr:{rows:["ILNESTODEUX","QUATRETROIS","NEUFUNESEPT","HUITSIXCINQ","MIDIXMINUIT","ONZERHEURES","MOINSOLEDIX","ETRQUARTPMD","VINGT-CINQU","ETSDEMIEPAM"],words:(l,n)=>{let t=(n>=35?l+1:l)%24,e=t===0||t===12;return["IL","EST",...t===0?["MINUIT@4"]:t===12?["MIDI@4"]:[dt[t%12],t%12===1?"HEURE@5":"HEURES@5"],...[[],["CINQ@8"],["DIX@6"],["ET@7","QUART"],["VINGT@8"],["VINGT-CINQ@8"],["ET@9",e?"DEMI":"DEMIE"],["MOINS","VINGT-CINQ@8"],["MOINS","VINGT@8"],["MOINS","LE","QUART"],["MOINS","DIX@6"],["MOINS","CINQ@8"]][n/5]]}}},pt=(l,n,t,e=0)=>{let s=P[l],i=t-t%5,r=new Set,c=0,a=0;return s.words(n,i).forEach((p,u)=>{if(c<0)return;let[d,g]=p.split("@");for(let f=Math.max(c,Number(g??0));f<s.rows.length;f++){let o=s.rows[f].indexOf(d,f===c?a:0);if(!(o<0)){if(u>=e)for(let m=0;m<d.length;m++)r.add(`${f},${o+m}`);c=f,a=o+d.length;return}}c=-1}),c<0?null:r},ht={black:"--face:#0c0c0c;--lit:#ffffff;--dim:rgba(255,255,255,0.08)",white:"--face:#f3f2ee;--lit:#141414;--dim:rgba(0,0,0,0.07)",brass:"--face:linear-gradient(135deg,#b8945c,#7a5d33);--lit:#fff8e6;--dim:rgba(40,25,5,0.18)",copper:"--face:linear-gradient(135deg,#b06a48,#6e3a22);--lit:#ffeee2;--dim:rgba(40,15,5,0.2)",accent:"--face:var(--af-accent);--lit:#ffffff;--dim:rgba(0,0,0,0.12)"},A=class extends j{render(){let n=this.options,t=P[n.language]?n.language:X(),e=this.now,s=pt(t,e.getHours(),e.getMinutes(),n.prefix===!1?2:0)??new Set,i=n.color,r=[ht[n.face]??"",i?`--lit:${i}`:"",n.glow===!1?"":"--shine:0 0 0.45em color-mix(in srgb, var(--lit, var(--af-ink)) 55%, transparent)"].filter(Boolean).join(";"),c=e.getMinutes()%5;return h`<div class="face ${n.font==="display"?"display":""}" style=${r} role="img" aria-label=${e.toLocaleTimeString()}>
      ${P[t].rows.map((a,p)=>[...a].map((u,d)=>h`<span class=${s.has(`${p},${d}`)?"on":""}>${u}</span>`))}
      ${n.dots===!1?v:[1,2,3,4].map(a=>h`<i class="dot d${a} ${a<=c?"on":""}"></i>`)}
    </div>`}};A.styles=[T,N`
      :host {
        container-type: size;
        display: grid;
        place-items: center;
      }
      .face {
        --size: min(100cqw, 100cqh);
        position: relative;
        width: var(--size);
        height: var(--size);
        box-sizing: border-box;
        padding: calc(var(--size) * 0.13);
        background: var(--face, transparent);
        border-radius: calc(var(--size) * 0.025);
        display: grid;
        grid-template-columns: repeat(11, 1fr);
        grid-template-rows: repeat(10, 1fr);
        place-items: center;
        font-size: calc(var(--size) * 0.052);
        font-weight: 500;
        color: var(--dim, color-mix(in srgb, var(--af-ink) 10%, transparent));
        user-select: none;
      }
      .face.display {
        font-family: var(--af-display);
        font-weight: 400;
      }
      .face span {
        transition:
          color 1.4s ease,
          text-shadow 1.4s ease;
      }
      .face span.on {
        color: var(--lit, var(--af-ink));
        text-shadow: var(--shine, none);
      }
      .dot {
        position: absolute;
        width: calc(var(--size) * 0.018);
        height: calc(var(--size) * 0.018);
        border-radius: 50%;
        background: var(--dim, color-mix(in srgb, var(--af-ink) 10%, transparent));
        transition: background 1.4s ease;
      }
      .dot.on {
        background: var(--lit, var(--af-ink));
        box-shadow: var(--shine, none);
      }
      .d1 {
        left: 5.5%;
        top: 5.5%;
      }
      .d2 {
        right: 5.5%;
        top: 5.5%;
      }
      .d3 {
        right: 5.5%;
        bottom: 5.5%;
      }
      .d4 {
        left: 5.5%;
        bottom: 5.5%;
      }
    `];$("af-wordclock",A);
