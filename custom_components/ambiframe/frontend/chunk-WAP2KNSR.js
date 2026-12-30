import{g as u}from"./chunk-NZKHKBJW.js";import{F as G,P as x,T as v}from"./chunk-55Q64Y2L.js";import{e as y}from"./chunk-NGFWEYE5.js";import{b as f,e as b,f as n,g,j as p,oa as m,ra as d,ta as k}from"./chunk-T2ZRBMVZ.js";var q={y:"#ffc21a",o:"#ff8a1f",r:"#ff4d4d",p:"#ff4fd8",b:"#3fa9ff",c:"#3fe0f0",G:"#3ddc84",w:"#f2f2f2",g:"#8a8f98"},$={sun:["y..y..y.",".y.y.y..","..yyy...","yyyyyyy.","..yyy...",".y.y.y..","y..y..y.","........"],moon:["..yyy...",".yy.....","yy......","yy......","yy......",".yy.....","..yyy...","........"],cloud:["........","...ww...","..wwww..",".wwwwww.","wwwwwwww","wwwwwwww",".wwwwww.","........"],partly:["y.y.....",".yyy....","yyyww...",".ywwww..","y.wwwwww",".wwwwwww","..wwwww.","........"],rain:["...ww...","..wwww..",".wwwwww.","wwwwwwww",".wwwwww.","........",".b.b.b..","b.b.b..."],snow:["...ww...","..wwww..",".wwwwww.","wwwwwwww",".wwwwww.","........",".w..w..w","w..w..w."],bolt:["....yy..","...yy...","..yy....",".yyyyy..","...yy...","..yy....",".yy.....",".y......"],drop:["...b....","...b....","..bbb...",".bbbbb..",".bbbbb..",".bbbbb..","..bbb...","........"],thermo:["...rr...","...wr...","...wr...","...wr...","...rr...","..rrrr..","..rrrr..","...rr..."],home:["...o....","..ooo...",".ooooo..","ooooooo.",".w...w..",".w.o.w..",".w.o.w..",".wwwww.."],bell:["...y....","..yyy...",".yyyyy..",".yyyyy..",".yyyyy..","yyyyyyy.","........","...y...."],music:["..pppppp","..p....p","..p....p","..p....p","ppp..ppp","ppp..ppp","........","........"],bin:["..gggg..","gggggggg",".gGgGgg.",".gGgGgg.",".gGgGgg.",".gGgGgg.",".gggggg.","........"],car:["........","..cccc..",".c.cc.c.","cccccccc","cccccccc",".w....w.","........","........"],heart:[".rr.rr..","rrrrrrr.","rrrrrrr.","rrrrrrr.",".rrrrr..","..rrr...","...r....","........"],check:["........","......G.",".....GG.","G...GG..","GG.GG...",".GGG....","..G.....","........"],clock:["..www...",".w.y.w..","w..y..w.","w..yy.w.","w.....w.",".w...w..","..www...","........"],calendar:["r.r.r...","rrrrrrr.","wwwwwww.","w.w.w.w.","wwwwwww.","w.w.w.w.","wwwwwww.","........"],leaf:[".....GG.","...GGGG.","..GGGGG.",".GGGGGG.",".GGGGG..",".GGGG...","G.......","........"],battery:["..gg....",".gggg...",".gGGg...",".gGGg...",".gGGg...",".gGGg...",".gggg...","........"],euro:["..oooo..",".o....o.","oooo....",".o......","oooo....",".o....o.","..oooo..","........"]},C={sunny:"sun","clear-night":"moon",partlycloudy:"partly",cloudy:"cloud",fog:"cloud",rainy:"rain",pouring:"rain","snowy-rainy":"snow",snowy:"snow",lightning:"bolt","lightning-rainy":"bolt",windy:"cloud"},N=(l,t,e=new Date)=>{if(t.type==="time")return{icon:t.icon??"clock",text:e.toLocaleTimeString(y(),{hour:"2-digit",minute:"2-digit"})};if(t.type==="date")return{icon:t.icon??"calendar",text:e.toLocaleDateString(y(),{weekday:"short",day:"numeric"}).replace(/[.,]/g,"").toUpperCase()};if(t.text)return{icon:t.icon??"check",text:t.text.toUpperCase()};let r=x(l,t.entity);if(!r||!v(r))return{icon:t.icon??"check",text:"--"};if(t.entity.startsWith("weather.")&&!t.attribute){let h=Number(r.attributes.temperature);return{icon:t.icon??C[r.state]??"cloud",text:Number.isFinite(h)?`${Math.round(h)}\xB0`:"--"}}let i=String(t.attribute?r.attributes[t.attribute]:r.state).trim(),o=t.unit??(t.attribute?"":r.attributes.unit_of_measurement??""),w=Number(i),c=i!==""&&Number.isFinite(w)?G(w,t.decimals??(Math.abs(w)>=100||Number.isInteger(w)?0:1)):i,a=o==="\xB0C"||o==="\xB0F"?"\xB0":o==="%"?"%":o?` ${o}`:"";return{icon:t.icon??"check",text:`${c}${a}`.toUpperCase()}},s=class extends d{constructor(){super(...arguments);this.idx=0}get items(){let e=this.options.items??[];if(e.length)return e;let r=Object.keys(this.hass?.states??{}).find(i=>i.startsWith("weather."));return[{type:"time"},...r?[{entity:r}]:[],{type:"date"}]}watched(){return this.items.map(e=>e.entity)}connectedCallback(){super.connectedCallback();let e=()=>{this.idx++,this.requestUpdate(),this.timer=window.setTimeout(e,Math.max(2,Number(this.options.interval??6))*1e3)};this.timer=window.setTimeout(e,Math.max(2,Number(this.options.interval??6))*1e3)}disconnectedCallback(){super.disconnectedCallback(),clearTimeout(this.timer)}icon(e){let r=$[e]??$.check;return g`<svg viewBox="0 0 8 8">${r.flatMap((i,o)=>[...i].map((w,c)=>w==="."?p:g`<rect x=${c+.08} y=${o+.08} width="0.84" height="0.84" rx="0.12" fill=${q[w]??"#fff"} />`))}</svg>`}render(){let e=this.items,r=this.idx%e.length,i=e[r],o=N(this.hass,i),w=`min(46cqh, calc((100cqw - 96cqh) / ${(Math.max(3,o.text.length)*.72).toFixed(2)}))`;return n`<div class="dev ${this.options.frame===!1?"":"frame"}" style="--pixel-font:${f("doto")};${i.color?`--c:${i.color}`:""}">
      ${u(r,n`<div class="slide">${this.icon(o.icon)}<div class="text num" style="font-size:${w}">${o.text}</div></div>`)}
      ${e.length>1?n`<div class="dots">${e.map((c,a)=>n`<i class=${a===r?"on":""}></i>`)}</div>`:p}
    </div>`}};s.properties={...d.properties,idx:{state:!0}},s.styles=[m,b`
      :host {
        container-type: size;
        display: grid;
        place-items: center;
      }
      .dev {
        position: relative;
        width: 100%;
        height: 100%;
        box-sizing: border-box;
        display: flex;
        align-items: center;
        gap: 6cqh;
        padding: 10cqh 8cqh;
        border-radius: min(14cqh, 40px);
        overflow: hidden;
        font-family: var(--pixel-font);
        font-weight: 800;
        color: var(--c, var(--af-ink));
      }
      .dev.frame {
        color: var(--c, #f2f2f2);
        background:
          radial-gradient(rgba(255, 255, 255, 0.05) 1.2px, transparent 1.6px) 0 0 / 8px 8px,
          linear-gradient(180deg, #121212, #050505);
        box-shadow:
          inset 0 1px 0 rgba(255, 255, 255, 0.08),
          0 18px 40px rgba(0, 0, 0, 0.35);
      }
      .slide {
        display: flex;
        align-items: center;
        gap: 6cqh;
        flex: 1;
        min-width: 0;
        height: 100%;
        animation: up 0.5s cubic-bezier(0.22, 0.8, 0.24, 1) both;
      }
      @keyframes up {
        from {
          transform: translateY(60%);
          opacity: 0;
        }
      }
      svg {
        height: 70cqh;
        width: 70cqh;
        flex: none;
      }
      .text {
        flex: 1;
        min-width: 0;
        text-align: center;
        line-height: 1;
        white-space: nowrap;
        text-shadow: 0 0 3cqh color-mix(in srgb, currentColor 45%, transparent);
      }
      .dots {
        position: absolute;
        left: 50%;
        bottom: 4cqh;
        transform: translateX(-50%);
        display: flex;
        gap: 2.4cqh;
      }
      .dots i {
        width: 3cqh;
        height: 3cqh;
        background: currentColor;
        opacity: 0.25;
      }
      .dots i.on {
        opacity: 0.9;
      }
      @media (prefers-reduced-motion: reduce) {
        .slide {
          animation: none;
        }
      }
    `];k("af-pixel",s);export{$ as a};
