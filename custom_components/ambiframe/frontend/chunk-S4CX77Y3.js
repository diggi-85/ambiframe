import{g as I}from"./chunk-NZKHKBJW.js";import{e as k,f as g,g as i,j as h,m as w,na as q,oa as M,sa as S,ta as v}from"./chunk-T2ZRBMVZ.js";var X=["XII","I","II","III","IIII","V","VI","VII","VIII","IX","X","XI"],U=a=>{let n=a.getSeconds()+a.getMilliseconds()/1e3,e=a.getMinutes()*60+n;return{h:a.getHours()%12*3600+e,m:e,s:n}},D=(a,n)=>{if(!n)return a;try{return new Date(a.toLocaleString("en-US",{timeZone:n}))}catch{return a}},b=class extends S{render(){let n=this.options,e=["bahnhof","schlicht","elegant","punkte"].includes(n.face)?n.face:"schlicht",t=n.seconds!==!1&&this.ctx?.at==null,c=n.numbers??e==="elegant",r=D(this.now,n.timezone),l=n.timezone?.split("/").pop()?.replace(/_/g," "),d=U(r),x=this.ctx?.at!=null,z=x?`--rh:${d.h/120}deg;--rm:${d.m/10}deg`:`--dh:-${d.h}s;--dm:-${d.m}s;--ds:-${d.s}s`,f=e==="bahnhof"?"#111":"var(--af-ink)",u=e==="bahnhof"?"#d62d20":"var(--af-accent)",B=Array.from({length:60},(o,s)=>s);return g`<svg viewBox=${l?"0 0 200 226":"0 0 200 200"} class="${e} ${x?"held":""}" style=${z} role="img" aria-label=${[l,r.toLocaleTimeString()].filter(Boolean).join(" ")}>
      ${e==="bahnhof"?i`<circle cx="100" cy="100" r="98" fill="#f7f7f4" stroke="#d8d8d4" stroke-width="2" />`:e==="elegant"?i`<circle cx="100" cy="100" r="97" fill="var(--af-surface)" stroke="var(--af-accent)" stroke-width="1.5" /><circle cx="100" cy="100" r="91" fill="none" stroke="var(--af-line)" stroke-width="0.8" />`:h}
      ${l?i`<text x="100" y="220" text-anchor="middle" font-size="16" fill="var(--af-ink-2)">${l}</text>`:h}
      ${B.map(o=>{let s=o%5===0;return e==="punkte"?s?i`<circle cx="100" cy=${o%15===0?12:11} r=${o%15===0?4.2:2.8} fill="var(--af-ink)" transform="rotate(${o*6} 100 100)" />`:h:e==="schlicht"?s?i`<line x1="100" y1="8" x2="100" y2=${o%15===0?24:18} stroke="var(--af-ink-2)" stroke-width=${o%15===0?3:2} stroke-linecap="round" transform="rotate(${o*6} 100 100)" />`:h:e==="elegant"?i`<line x1="100" y1="12" x2="100" y2=${s?20:15} stroke=${s?"var(--af-accent)":"var(--af-ink-3)"} stroke-width=${s?1.6:.8} transform="rotate(${o*6} 100 100)" />`:i`<rect x=${s?97:99} y="6" width=${s?6:2} height=${s?24:7} fill="#111" transform="rotate(${o*6} 100 100)" />`})}
      ${c?Array.from({length:12},(o,s)=>{let $=s*30*Math.PI/180,y=e==="elegant"?72:70,C=e==="elegant"?X[s]:String(s||12);return i`<text class="num" x=${100+y*Math.sin($)} y=${100-y*Math.cos($)} text-anchor="middle" dominant-baseline="central"
              font-size=${e==="elegant"?12:16} fill=${f}>${C}</text>`}):h}
      ${e==="bahnhof"?i`<g class="hand hh"><polygon points="96.2,36 103.8,36 105,122 95,122" fill=${f} /></g>
            <g class="hand mh"><polygon points="97,12 103,12 104,124 96,124" fill=${f} /></g>`:e==="punkte"?i`<g class="hand hh"><line x1="100" y1="100" x2="100" y2="52" stroke="var(--af-ink)" stroke-width="9" stroke-linecap="round" /></g>
              <g class="hand mh"><line x1="100" y1="100" x2="100" y2="26" stroke="var(--af-ink)" stroke-width="6" stroke-linecap="round" /></g>`:i`<g class="hand hh"><line x1="100" y1="112" x2="100" y2="50" stroke=${f} stroke-width=${e==="elegant"?3.2:5} stroke-linecap="round" /></g>
              <g class="hand mh"><line x1="100" y1="114" x2="100" y2="22" stroke=${f} stroke-width=${e==="elegant"?2:3.4} stroke-linecap="round" /></g>`}
      ${t?e==="bahnhof"?i`<g class="hand sh"><rect x="98.8" y="30" width="2.4" height="98" fill=${u} /><circle cx="100" cy="36" r="8.5" fill=${u} /></g>`:i`<g class="hand sh"><line x1="100" y1="122" x2="100" y2="16" stroke=${u} stroke-width="1.4" stroke-linecap="round" /></g>`:h}
      <circle cx="100" cy="100" r=${e==="bahnhof"?3:4} fill=${t?u:f} />
    </svg>`}};b.styles=[M,k`
      :host {
        container-type: size;
        display: grid;
        place-items: center;
      }
      svg {
        width: min(100cqw, 100cqh);
        height: min(100cqw, 100cqh);
        overflow: visible;
      }
      .hand {
        transform-box: view-box;
        transform-origin: 100px 100px;
        animation-name: spin;
        animation-timing-function: linear;
        animation-iteration-count: infinite;
      }
      .hh {
        animation-duration: 43200s;
        animation-delay: var(--dh);
      }
      .mh {
        animation-duration: 3600s;
        animation-delay: var(--dm);
      }
      .sh {
        animation-duration: 60s;
        animation-delay: var(--ds);
      }
      /* Bahnhofsuhr: Minute springt, Sekunde wartet 1,5 s oben */
      .bahnhof .mh {
        animation-timing-function: steps(60, end);
      }
      .bahnhof .sh {
        animation-name: sweep;
      }
      .held .hand {
        animation: none;
      }
      .held .hh {
        transform: rotate(var(--rh));
      }
      .held .mh {
        transform: rotate(var(--rm));
      }
      @keyframes spin {
        to {
          transform: rotate(360deg);
        }
      }
      @keyframes sweep {
        97.5%,
        100% {
          transform: rotate(360deg);
        }
      }
      .num {
        font-family: var(--af-display);
        font-weight: calc(var(--af-clock-weight) + var(--af-clock-weight-shift, 0));
      }
    `];var m=" 0123456789:ABCDEFGHIJKLMNOPQRSTUVWXYZ\xC4\xD6\xDC.-+'/",P=(a,n,e=6)=>{if(a===n)return[];let t=m.indexOf(a),c=m.indexOf(n);if(t<0||c<0)return[n];let r=[];for(let l=(t+1)%m.length;l!==c;l=(l+1)%m.length)r.push(m[l]);return[...r.slice(-(e-1)),n]},V=()=>matchMedia("(prefers-reduced-motion: reduce)").matches,p=class extends w{constructor(){super(...arguments);this.text="";this.cells=[]}disconnectedCallback(){super.disconnectedCallback(),clearInterval(this.timer),this.timer=void 0}willUpdate(){let e=[...(this.text??"").toUpperCase()];for(;this.cells.length<e.length;)this.cells.push({cur:" ",prev:" ",n:0,queue:[]});this.cells.length=e.length,e.forEach((t,c)=>{let r=this.cells[c];(r.queue.length?r.queue[r.queue.length-1]:r.cur)!==t&&(r.queue=P(r.cur,t))}),this.cells.some(t=>t.queue.length)&&!this.timer&&this.isConnected&&(this.timer=window.setInterval(()=>this.step(),150))}step(){let e=!1;for(let t of this.cells){let c=t.queue.shift();c!==void 0&&(t.prev=t.cur,t.cur=c,t.n++,V()&&(t.prev=t.cur),e=!0)}if(!e){clearInterval(this.timer),this.timer=void 0;return}this.requestUpdate()}render(){return this.cells.map(e=>g`<span class="c ${/[MW]/.test(e.cur+e.prev)?"wide":/[ÄÖÜ]/.test(e.cur+e.prev)?"dots":""}">
        <span class="half top"><span>${e.cur}</span></span>
        <span class="half bot"><span>${e.prev}</span></span>
        ${e.n?I(e.n,g`<span class="half flip-top"><span>${e.prev}</span></span
                ><span class="half flip-bot" @animationend=${()=>this.settle(e)}><span>${e.cur}</span></span>`):h}
      </span>`)}settle(e){e.prev=e.cur,this.requestUpdate()}};p.properties={text:{}},p.styles=[q,k`
    :host {
      display: inline-flex;
      gap: 0.06em;
      line-height: 1;
      font-weight: 700;
      font-variant-numeric: tabular-nums;
    }
    .c {
      position: relative;
      width: 0.76em;
      height: 1.18em;
      border-radius: 0.07em;
      background: var(--af-flap-bg, #222326);
      color: var(--af-flap-ink, #f4f1e8);
      perspective: 3em;
      box-shadow: 0 0.04em 0.08em rgba(0, 0, 0, 0.35);
    }
    /* Trennlinie in der Mitte */
    .c::after {
      content: "";
      position: absolute;
      left: 0;
      right: 0;
      top: calc(50% - 0.01em);
      height: 0.02em;
      background: rgba(0, 0, 0, 0.55);
      z-index: 3;
    }
    .half {
      position: absolute;
      left: 0;
      right: 0;
      height: 50%;
      overflow: hidden;
      background: inherit;
      border-radius: inherit;
      backface-visibility: hidden;
    }
    .half span {
      position: absolute;
      /* breiter als das Blatt: sonst ragt ein „W“ nur nach rechts heraus, statt mittig zu stehen */
      left: -0.3em;
      right: -0.3em;
      height: 1.18em;
      line-height: 1.18em;
      text-align: center;
    }
    /* breite Buchstaben schmaler, damit sie aufs Blatt passen (wie bei echten Fallblattschriften) */
    .c.wide .half span {
      transform: scaleX(0.68);
    }
    /* Umlaute niedriger, damit die Punkte aufs Blatt passen; die Schriftlinie bleibt */
    .c.dots .half span {
      transform: scale(0.84, 0.87);
      transform-origin: 50% 80%;
    }
    .top {
      top: 0;
    }
    .bot {
      bottom: 0;
    }
    .bot span,
    .flip-bot span {
      bottom: 0;
    }
    .flip-top {
      top: 0;
      transform-origin: 50% 100%;
      animation: down-top 70ms ease-in both;
      z-index: 2;
      filter: brightness(1.15);
    }
    .flip-bot {
      bottom: 0;
      transform-origin: 50% 0;
      animation: down-bot 70ms ease-out 70ms both;
      z-index: 2;
      filter: brightness(0.85);
    }
    @keyframes down-top {
      to {
        transform: rotateX(-90deg);
      }
    }
    @keyframes down-bot {
      from {
        transform: rotateX(90deg);
      }
    }
    @media (prefers-reduced-motion: reduce) {
      .flip-top,
      .flip-bot {
        display: none;
      }
    }
  `];v("af-analog",b);v("af-flap",p);
