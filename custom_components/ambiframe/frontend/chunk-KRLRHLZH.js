import{e as S,f as C,m as q,r as z,ta as F}from"./chunk-T2ZRBMVZ.js";var M=e=>+e.toFixed(2),B="ease-in-out var(--at) infinite alternate",I=(e,n)=>{let s=Math.sqrt(e*n/1024e3);return{W:e/s,H:n/s,box:(o,t,a,r,$,c)=>`<i style="left:${M(o*s)}px;top:${M(t*s)}px;width:${M(a*s)}px;height:${M(r*s)}px;${$}">${!c||c.startsWith("<i")?c:`<svg viewBox="0 0 ${M(a)} ${M(r)}">${c}</svg>`}</i>`,sway:(o,{x:t=0,y:a=0,r=0})=>`animation:sway calc(${o}s * var(--ls)) ${B};--x:calc(${M(t*s)}px * var(--amp));--y:calc(${M(a*s)}px * var(--amp));--r:calc(${r}deg * var(--amp))`,pass:(o,t,a,r)=>`animation:pass calc(${o}s * var(--ls)) ${r?`steps(${r})`:"linear"} var(--at) infinite;--x:${M(t*s)}px;--y:${M(a*s)}px`}},w=(e,n=!1)=>`animation:turn calc(${e}s * var(--ls)) linear var(--at) infinite${n?" reverse":""}`,P=(e,n,s=n,o=1,t=1)=>`animation:stretch calc(${e}s * var(--ls)) ${B};--fx:${o};--fy:${t};--sx:calc(${n} * var(--amp));--sy:calc(${s} * var(--amp))`,L=(e,n,s,o=0)=>`animation:beat calc(${e}s * var(--ls)) ease-in-out calc(var(--at) - ${o}s) infinite alternate;--o:${n};--p:${s}`,V=(e,n,s=0)=>{let t=Array.from({length:120},($,c)=>e*(1+n.reduce((i,[l,h,p])=>i+h*Math.sin(l*c*2*Math.PI/120+p),0))),a=$=>[s+t[$%120]*Math.cos($*2*Math.PI/120),s+t[$%120]*Math.sin($*2*Math.PI/120)],r=$=>{let[c,i]=[a($),a($+1)];return`${M((c[0]+i[0])/2)} ${M((c[1]+i[1])/2)}`};return{d:`M${r(0)}${Array.from({length:120},($,c)=>`Q${a(c+1).map(M).join(" ")} ${r(c+1)}`).join("")}Z`,min:Math.min(...t),max:Math.max(...t)}};var E=[[[660,[[2,.05,.4],[3,.1,1.9],[5,.045,.2],[8,.012,2]],260,.035],[430,[[2,.06,2.2],[3,.1,.3],[4,.05,1.1],[7,.015,0]],190,.035],[240,[[2,.09,1],[3,.1,2.6],[5,.03,.8]],145,.035]],[[540,[[2,.05,1.4],[3,.1,.2],[5,.05,2.7],[8,.012,1]],230,.035],[336,[[2,.07,.1],[3,.1,2],[4,.045,.6],[7,.015,1.4]],170,.035],[195,[[2,.09,2.4],[3,.1,.9],[5,.03,1.7]],130,.035]]],H=E.map(e=>e.map(([n,s,,o])=>({...V(n,s),breath:o}))),K=[1.12,.82],v=(e,n)=>`color-mix(in srgb, var(--${e}) ${n}%, transparent)`,f=(e,n)=>`style="fill:${v(e,n)}"`,y=(e,n,s=1.5)=>`${s<3?'class="f" ':""}fill="none" stroke-width="${s}" style="stroke:${v(e,n)}"`,k=(e,n,s=0)=>`<stop offset="${s}" style="stop-color:var(--${e});stop-opacity:${n/100}"/>`,A=(e,n)=>Array.from({length:e},(s,o)=>n(o)),d=(e,n)=>A(e,n).join(""),b=e=>{let n=Math.sin(e*12.9898+4.1)*43758.5453;return n-Math.floor(n)},D=e=>e*Math.PI/180,m=e=>+e.toFixed(1),x=(e,n,s,o)=>`${m(e+s*Math.cos(D(o)))} ${m(n+s*Math.sin(D(o)))}`,j=(e,n,s,o,t)=>`M${x(e,n,s,o)}A${s} ${s} 0 ${Math.abs(t-o)>180?1:0} ${t>o?1:0} ${x(e,n,s,t)}`,Z=(e,n,s,o,t,a=0,r=360)=>`<path d="${d(o,$=>{let c=a+(r-a)*$/o;return`M${x(e,n,s,c)}L${x(e,n,s-t($),c)}`})}"`,_=(e,n,s)=>A(Math.ceil(n/20)+1,o=>`${o*20} ${m(s(o*20*2*Math.PI/e))}`),Q={cutout:({W:e,H:n,box:s})=>E.map((o,t)=>o.map(([a,r,$,c],i)=>{let l=Math.ceil(V(a,r).max)+4,{d:h}=V(a,r,l),p=`h${t}${i}`,u=[3,7,12,18,25,33,42,52].map(X=>`<path d="${h}" stroke-width="${X}"/>`).join(""),g=`<clipPath id="${p}"><path d="${h}"/></clipPath><path d="${h}" style="fill:var(--h${i})"/><g clip-path="url(#${p})" fill="none" stroke="#000" style="stroke-opacity:var(--dp)">${u}</g><path d="${h}" fill="none" stroke="#fff" stroke-opacity=".13" stroke-width="1.4"/>`,[T,N]=t?[-50,n+40]:[e+50,-40];return s(T-l,N-l,2*l,2*l,P(31+9*i+5*t,c,c,...K),s(0,0,2*l,2*l,w($,(i+t)%2===1),g))}).join("")).join(""),frames:({W:e,H:n,box:s,sway:o})=>d(5,t=>{let[a,r,$]=[e*(.98-.17*t),n*(.98-.17*t),t%2?-1:1];return s(e*.55-a/2,n*.53-r/2,a,r,o(13+3*t,{x:$*(16+8*t),y:-$*(12+5*t),r:$*(.35+.28*t)}),`<rect x="1" y="1" width="${m(a-2)}" height="${m(r-2)}" rx="${46-5*t}" ${y("k",12+2*t)}/>${t%2?`<circle cx="${m(a-34)}" cy="34" r="5.5" ${f("a",90)}/>`:""}`)}),bamboo:({W:e,H:n,box:s,sway:o})=>d(2,t=>{let[a,r]=[e+260,t?9:12],$=d(r,c=>{let[i,l]=[a*(c+.2+.6*b(c+20*t))/r,(t?15:8)+7*b(c+5)],h=-30-90*b(c+9),p="";for(let u=0;h<n+120;u++){let g=92+70*b(c*7+u);p+=`<rect x="${m(i)}" y="${m(h)}" width="${m(l)}" height="${m(g-5)}" rx="4"/>`,h+=g}return p});return s(-130,-40,a,n+80,o(t?17:26,{x:t?62:-34,r:t?.7:-.5}),`<g ${f("a",t?11:6)}>${$}</g>`)}),crescent:({W:e,H:n,box:s,sway:o})=>[[.73,.57,250,74,9],[.47,.2,58,52,4]].map(([t,a,r,$,c],i)=>s(e*t-r,n*a-r,2*r,2*r,o(61-14*i,{x:i?34:-22,y:i?16:-18}),s(0,0,2*r,2*r,"",`<circle cx="${r}" cy="${r}" r="${r}" ${f("a",58)}/>`)+s(0,0,2*r,2*r,w($,!!i),`<circle cx="${r+c}" cy="${r}" r="${r-.6}" style="fill:var(--af-bg)"/>`))).join(""),panes:({W:e,H:n,box:s,sway:o},{dark:t})=>[[.2,.75,210,90,-50,47],[.62,.2,160,-110,60,39],[.84,.72,250,-80,-70,58],[.5,.86,120,120,-40,33]].map(([a,r,$,c,i,l],h)=>s(e*a-$,n*r-$,2*$,2*$,o(l,{x:c,y:i}),`<linearGradient id="p${h}" x2=".8" y2="1"><stop stop-color="#fff" stop-opacity="${t?.17:.6}"/><stop offset="1" stop-color="#fff" stop-opacity="${t?.02:.12}"/></linearGradient><linearGradient id="e${h}" x2=".7" y2="1"><stop stop-color="#fff" stop-opacity="${t?.55:1}"/><stop offset=".6" stop-color="#fff" stop-opacity="${t?.06:.3}"/><stop offset="1" stop-color="#fff" stop-opacity="${t?.3:.8}"/></linearGradient><circle cx="${$}" cy="${$}" r="${$-1}" fill="url(#p${h})" stroke="url(#e${h})" stroke-width="1.6"/>`)).join(""),drops:({W:e,H:n,box:s,sway:o},{dark:t})=>[[.12,.2,150,41],[.55,.88,190,53],[.93,.36,210,47],[.4,.13,74,29],[.77,.9,88,35]].map(([a,r,$,c],i)=>{let l=[[2,.09,i],[3,.07,2*i+1]],h=Math.ceil(V($,l).max)+3,p=V($,l,h).d,u=t?[.2,.03,.6]:[.75,.2,1];return s(e*a-h,n*r-h,2*h,2*h,o(c+12,{x:i%2?60:-46,y:i%2?-34:40}),s(0,0,2*h,2*h,P(c-14,.07),s(0,0,2*h,2*h,w(c*3,i%2===1),`<radialGradient id="d${i}"><stop offset=".55" stop-color="#fff" stop-opacity="${u[1]}"/><stop offset="1" stop-color="#fff" stop-opacity="${u[0]}"/></radialGradient><path d="${p}" fill="url(#d${i})" stroke="#fff" stroke-opacity="${u[2]*.7}" stroke-width="1.5"/>`))+s(0,0,2*h,2*h,"",`<path d="${j(h,h,$*.76,200,252)}" fill="none" stroke="#fff" stroke-opacity="${u[2]}" stroke-width="${m($*.05)}" stroke-linecap="round"/>`))}).join(""),windows:({W:e,H:n,box:s})=>{let[o,t]=[116,138],[a,r]=[Math.ceil(e/t),Math.ceil(n/t)],[$,c]=[(e-a*t+22)/2,(n-r*t+22)/2],i=(h,p,u)=>`<rect x="${m(h)}" y="${m(p)}" width="${o}" height="${o}" rx="32" ${u}/>`,l=[...Array(a*r).keys()].sort((h,p)=>b(h+3)-b(p+3)).slice(0,14);return s(0,0,e,n,"",d(a*r,h=>i($+h%a*t,c+Math.floor(h/a)*t,f("k",3.5))))+l.map((h,p)=>s($+h%a*t,c+Math.floor(h/a)*t,o,o,L(11+2.3*(p%6),0,1,p*5),i(0,0,f(p%4===3?"b":"a",24)))).join("")},curtain:({H:e,box:n,pass:s})=>d(2,o=>{let[a,r]=[o?30:38,o?"b":"a"],$=(c,i)=>{let[l,h]=[e*(.5+.38*b(c+40*o)),e*.02+60*b(c+7)];return`<rect x="${m(1400*(c+b(c+2))/a+i)}" y="${m(h)}" width="${m(5+26*b(c+11)**2)}" height="${m(l)}" fill="url(#c${o})" opacity="${m(.35+.65*b(c+90))}"/>`};return n(o?-1600:-200,0,2*1400+200,e,s(o?150:210,o?1400:-1400,0),`<linearGradient id="c${o}" x2="0" y2="1">${k(r,0)}${k(r,o?20:26,.62)}${k(r,0,1)}</linearGradient><g transform="skewX(-9)">${d(a,c=>$(c,160))}${d(a,c=>$(c,1560))}</g>`)}),glyphs:({W:e,H:n,box:s,sway:o})=>["&","?","\xA7"].map((t,a)=>s(e*.72-320,n*.02,640,780,o(19+4*a,{x:40,y:a%2?26:-30,r:a%2?-3:3}),s(0,0,640,780,`animation:third calc(84s * var(--ls)) linear calc(var(--at) - ${28*a}s * var(--ls)) infinite`,`<text x="320" y="640" text-anchor="middle" font-size="820" ${f("k",8)}>${t==="&"?"&amp;":t}</text>`))).join(""),dotwave:({H:e,box:n,pass:s})=>d(2,o=>{let[t,a]=[20,64],r=t*a,$=i=>Math.round((o?3.4:2.4)+1.6*Math.sin(2*Math.PI*2*i/a+o)+1.2*Math.sin(2*Math.PI*(o?3:5)*i/a+2*o)),c=i=>d(Math.max(1,$(i%a)),l=>`<circle cx="${i*t+10}" cy="${190-l*t}" r="6.5" ${l===Math.max(1,$(i%a))-1?f(o?"a":"b",o?62:50):""}/>`);return n(o?-r:0,e-200,r*2,200,s(o?80:58,o?r:-r,0,a),`<g ${f(o?"a":"b",o?15:12)}>${d(a*2,c)}</g>`)}),horizon:({W:e,H:n,box:s})=>{let[o,t,a]=[n*.62,n*.38,1.36];return s(0,o,e,t,"",`<path d="${d(27,r=>`M${m(e/2+(r-13)*22)} 0L${m(e/2+(r-13)*230)} ${m(t)}`)}" ${y("a",32,1.4)}/><path d="M0 0H${m(e)}" ${y("b",75,2)}/>`)+s(0,o,e,t*1.4,`transform-origin:0 0;animation:zoom calc(4.2s * var(--ls)) cubic-bezier(0.33, 0.283, 0.67, 0.614) var(--at) infinite;--q:${a}`,`<g ${y("a",42)}>${d(16,r=>{let $=t*a**-r;return`<path d="M0 ${m($)}H${m(e)}" stroke-width="${m(Math.max(.5,2.6*a**-r))}"/>`})}</g>`)},gauge:({W:e,H:n,box:s,sway:o})=>{let t=.9*e,a=(r,$,c,i)=>s(e/2-t,r-t,2*t,2*t,o($,{r:c}),`${Z(t,t,t-2,56,l=>l%7?15:34,i,i+112)} ${y("k",30)}/><path d="${j(t,t,t-44,i,i+112)}" ${y("k",13)}/><path d="${j(t,t,t-7,i+63,i+77)}" ${y("a",75,5)}/>`);return a(t+n*.03,47,11,214)+a(n*.98-t,39,-13,34)+s(e/2-2,n*.03-14,4,40,"",`<rect width="4" height="40" rx="2" ${f("a",95)}/>`)+s(e/2-2,n*.98-26,4,40,"",`<rect width="4" height="40" rx="2" ${f("a",95)}/>`)},voice:({W:e,H:n,box:s,pass:o})=>d(3,t=>{let[a,r]=[120-26*t,300],$=_(e,2*e,i=>r/2-a*(.35+.65*Math.sin(i+t*2)**2)*(.6+.4*Math.sin(2*i+t))),c=_(e,2*e,i=>r/2+a*(.35+.65*Math.sin(i+t*2+.7)**2)*(.6+.4*Math.sin(3*i+t)));return s(0,n*.78-r/2,e,r,P(7+2.6*t,0,.3,1,.85),s(t%2?-e:0,0,2*e,r,o(46+17*t,t%2?e:-e,0),`<path d="M${$.join("L")}L${c.reverse().join("L")}Z" ${f(t===1?"b":"a",21-3*t)}/><path d="M${$.join("L")}" ${y(t===1?"b":"a",34)}/>`))}),switches:({W:e,H:n,box:s},{dark:o})=>[[.52,.6,620,280,17],[.3,-.06,380,168,13],[-.09,.72,330,146,21]].map(([t,a,r,$,c],i)=>{let l=u=>`animation:${u} calc(${c}s * var(--ls)) ease-in-out calc(var(--at) - ${i*5}s) infinite alternate`,h=u=>`<rect width="${r}" height="${$}" rx="${$/2}" ${u}/>`,p=$/2-16;return s(e*t,n*a,r,$,"",s(0,0,r,$,"",h(f("k",7)))+s(0,0,r,$,l("lit"),h(f(i===1?"g":"a",30)))+s(16,16,2*p,2*p,`${l("knob")};--x:${m(100*(r-$)/(2*p))}%`,`<circle cx="${p}" cy="${p}" r="${p}" ${o?f("k",20):'fill="#fff"'}/>`))}).join(""),border:({W:e,H:n,box:s})=>{let t=(a,r,$,c,i,l)=>s(r,$,c,i,`overflow:hidden;background:${v("a",12)}`,s(0,0,l?c*.32:c,l?i:i*.32,`background:var(--a);animation:edge calc(30s * var(--ls)) linear calc(var(--at) + (${a} * 7.5s - 30s) * var(--ls)) infinite;--x:${l?a?"-100%":"100%":"0%"};--y:${l?"0%":a===1?"100%":"-100%"}${a>1?`;${l?"left:auto;right:0":"top:auto;bottom:0"}`:""}`,""));return t(0,0,0,e,9,!0)+t(1,e-9,0,9,n,!1)+t(2,0,n-9,e,9,!0)+t(3,0,0,9,n,!1)},flaps:({W:e,H:n,box:s})=>{let[o,t,a,r]=[86,116,94,126],[$,c]=[Math.ceil(e/a),Math.ceil(n/r)],[i,l]=[(e-$*a+8)/2,(n-c*r+10)/2],h=[...Array($*c).keys()].sort((p,u)=>b(p+1)-b(u+1)).slice(0,22);return s(0,0,e,n,"",d($*c,p=>{let[u,g]=[m(i+p%$*a),m(l+Math.floor(p/$)*r)];return`<rect x="${u}" y="${g}" width="${o}" height="${t}" rx="9" ${f("k",4)}/><path d="M${u} ${g+t/2}h${o}" ${y("k",9,2)}/>`}))+h.map((p,u)=>s(i+p%$*a,l+Math.floor(p/$)*r,o,t/2,`transform-origin:50% 100%;animation:flap calc(${9+u%5*2}s * var(--ls)) ease-in calc(var(--at) - ${u*1.7}s) infinite alternate`,`<path d="M0 ${t/2}V9a9 9 0 0 1 9-9H${o-9}a9 9 0 0 1 9 9V${t/2}z" ${f(u%7===3?"a":"k",u%7===3?34:13)}/>`)).join("")},discs:({W:e,H:n,box:s,sway:o})=>{let t=(a,r,$,c,i,l)=>s(r-a,$-a,2*a,2*a,o(i,{x:c,r:Math.abs(c)/a*(180/Math.PI)*(l===1?1:-1)}),`<circle cx="${a}" cy="${a}" r="${a}" style="fill:var(--e${l})"/><path d="M${a} ${a}V0A${a} ${a} 0 0 0 0 ${a}Z" fill="#000" fill-opacity=".19"/>`);return t(.1*Math.hypot(.9*e,.96*n),.86*e,.96*n,.09*e,64,1)+t(.06*Math.hypot(.57*e,1.02*n),.55*e,-.02*n,.08*e,49,2)+s(.74*e,0,4,n,o(83,{x:.05*e}),`<rect width="3.2" height="${m(n)}" style="fill:var(--e3)"/>`)},relief:({W:e,H:n,box:s},{dark:o})=>[[.05,.62,230,0],[.4,.02,150,1],[.86,.1,210,0],[.55,.8,190,1],[.93,.8,130,0]].map(([t,a,r,$],c)=>{let[i,l]=o?["rgba(0,0,0,.42)","rgba(255,255,255,.06)"]:["rgba(120,132,160,.42)","rgba(255,255,255,.95)"],h=u=>`;border-radius:50%;box-shadow:${u}14px 14px 30px ${i},${u}-14px -14px 30px ${l}`,p=15+3*c;return s(e*t-r/2,n*a-r/2,r,r,L(p,$?0:1,$?1:0,c*3)+h(""),"")+s(e*t-r/2,n*a-r/2,r,r,L(p,$?1:0,$?0:1,c*3)+h("inset "),"")}).join(""),arches:({W:e,H:n,box:s,sway:o})=>[[.88,1.02,7,78,1,48],[.05,-.03,4,60,-1,58]].map(([t,a,r,$,c,i])=>d(r,l=>{let h=$+46*l;return s(e*t-h-16,n*a-h-16,2*h+32,2*h+32,o(i,{r:c*(6+11*l)}),`<path d="${j(h+16,h+16,h,c>0?180:0,c>0?360:180)}" stroke-linecap="round" ${y(["a","g","k"][l%3],[36,26,13][l%3],27)}/>`)})).join(""),weave:({W:e,H:n,box:s,pass:o})=>{let a=(c,i,l)=>d(c,h=>[[0,70,6],[92,5,17],[106,5,17],[134,14,9]].map(([p,u,g])=>`<rect ${l?`x="${h*168+p}" y="0" width="${u}" height="${m(i)}"`:`x="0" y="${h*168+p}" width="${m(i)}" height="${u}"`} ${f("a",g)}/>`).join("")),[r,$]=[Math.ceil(e/168)+1,Math.ceil(n/168)+1];return s(-168,0,r*168,n,o(29,168,0),a(r,n,!0))+s(0,0,e,$*168,o(38,0,-168),a($,e,!1))},gallery:({H:e,box:n,pass:s})=>{let o=[[40,.3,230,300],[330,.16,330,230],[360,.56,260,190],[720,.24,210,270],[990,.4,340,250],[1390,.18,190,190],[1400,.5,250,320]],t=1720,a=([r,$,c,i])=>`<g transform="translate(${r} ${m(e*$)})"><rect x="5" y="9" width="${c}" height="${i}" fill="#000" fill-opacity=".06"/><rect width="${c}" height="${i}" style="fill:color-mix(in srgb, var(--k) 5%, var(--af-bg));stroke:${v("k",17)}" stroke-width="2.5"/><rect x="${c*.17}" y="${i*.17}" width="${m(c*.66)}" height="${m(i*.66)}" style="fill:${v("a",6)};stroke:${v("k",9)}"/></g>`;return n(0,0,2*t,e,s(130,-t,0),o.map(a).join("")+`<g transform="translate(${t})">${o.map(a).join("")}</g>`)},fold:({W:e,H:n,box:s},{dark:o})=>{let[t,a]=e>n?[6,4]:[4,6],r=(c,i)=>[(c+(c&&c<t?.7*(b(c*9+i)-.5):0))*e/t,(i+(i&&i<a?.7*(b(c+i*11+50)-.5):0))*n/a].map(m).join(" "),$=A(t*a,c=>c).flatMap(c=>{let[i,l]=[c%t,Math.floor(c/t)],[h,p,u,g]=[r(i,l),r(i+1,l),r(i+1,l+1),r(i,l+1)];return(i+l)%2?[`M${h}L${p}L${u}Z`,`M${h}L${u}L${g}Z`]:[`M${h}L${p}L${g}Z`,`M${p}L${u}L${g}Z`]});return d(5,c=>s(0,0,e,n,L(13+4.3*c,0,1,c*9),`<path d="${$.filter((i,l)=>Math.floor(b(l+70)*5)===c).join("")}" fill="${c%2?"#000":"#fff"}" fill-opacity="${c%2?o?.24:.075:o?.06:.5}"/>`))+s(0,0,e,n,"",`<path d="${$.join("")}" ${y("k",8,1)}/>`)},misprint:({W:e,H:n,box:s,sway:o})=>[[.74,.66,270,1],[.1,.1,130,.6]].map(([t,a,r],$)=>{let c=$?13:17,i=Math.ceil(r/c),l=d((2*i+1)**2,p=>{let[u,g]=[(p%(2*i+1)-i)*c,(Math.floor(p/(2*i+1))-i)*c],T=Math.hypot(u,g)/r;return T<1?`<circle cx="${r+u}" cy="${r+g}" r="${m(c*.56*(1-T)**.6)}"/>`:""}),h=22+20*(1-$);return s(e*t-r,n*a-r,2*r,2*r,o(21-4*$,{x:-h,y:h*.7,r:5}),`<g transform="rotate(18 ${r} ${r})" ${f("a",18)}>${l}</g>`)+s(e*t-r,n*a-r,2*r,2*r,o(18-3*$,{x:h,y:-h*.5,r:-4}),`<clipPath id="m${$}"><circle cx="${r}" cy="${r}" r="${r}"/></clipPath><path clip-path="url(#m${$})" d="${d(Math.ceil(4*r/14),p=>`M${p*14-2*r} ${2*r}L${p*14} 0`)}" ${y("k",12,1.6)}/>`)}).join(""),fan:({W:e,box:n,sway:s})=>{let[o,t]=[11,460];return d(o,a=>{let r=a-(o-1)/2,$=`<g transform="rotate(${r*12.5} ${t} 0)"><path d="M${t-6} 74L${t-46} ${t-58}A48 48 0 0 0 ${t+46} ${t-58}L${t+6} 74Z" style="fill:${v("a",6)};stroke:${v("a",52)}" stroke-width="1.5"/><path d="M${t} 92V${t-40}M${t-5} 130L${t-24} ${t-60}M${t+5} 130L${t+24} ${t-60}" ${y("a",26,1)}/><circle cx="${t}" cy="${t-62}" r="15" ${y("a",38,1)}/></g>`;return n(e/2-t,0,2*t,t,`transform-origin:50% 0;${s(32,{r:r*4.2})}`,$)})+n(e/2-70,0,140,70,"",`<path d="M2 0A68 68 0 0 0 138 0" style="fill:${v("a",12)};stroke:${v("a",70)}" stroke-width="1.6"/><path d="M14 0A56 56 0 0 0 126 0" ${y("a",40,1)}/>`)},log:({W:e,box:n,pass:s})=>{let[o,t]=[34,27],a=(r,$)=>d(o,c=>{if(b(c+3)<.12)return"";let i=34*Math.floor(3*b(c+17));return d(1+Math.floor(4*b(c+31)),l=>{let h=24+110*b(c*5+l),p=i;return i+=h+13,`<rect x="${m(p)}" y="${r+c*t}" width="${m(h)}" height="11" rx="2" ${l?"":f("a",$?9:22)}/>`})});return d(2,r=>n(e*(r?.06:.54),0,e*.4,2*o*t,s(r?61:41,0,-o*t,o),`<g ${f("a",r?4:11)}>${a(0,r)}${a(o*t,r)}</g>`))},toys:({W:e,H:n,box:s,sway:o})=>{let a=['<circle cx="75" cy="75" r="70"/>','<path d="M75 8L145 135H5Z" stroke-linejoin="round" stroke-width="12"/>','<path d="M10 45q22-50 44 0t44 0t44 0" fill="none" stroke-width="20" stroke-linecap="round"/>','<path d="M55 8h40v47h47v40H95v47H55V95H8V55h47z" stroke-linejoin="round" stroke-width="10"/>','<path d="M5 75a70 70 0 0 1 140 0z"/>','<circle cx="75" cy="75" r="52" fill="none" stroke-width="28"/>','<path d="M75 5l20 46 50 5-38 33 12 50-44-27-44 27 12-50L5 56l50-5z" stroke-linejoin="round" stroke-width="10"/>','<rect x="20" y="20" width="110" height="110" rx="26"/>'];return[[.07,.13],[.46,.06],[.9,.12],[.97,.52],[.8,.93],[.45,.94],[.08,.92],[.28,.5]].map(([r,$],c)=>s(e*r-150/2,n*$-150/2,150,150,o(19+4*c,{x:c%2?48:-40,y:c%3?34:-44,r:(c%2?1:-1)*(40+9*c)}),`<g style="fill:${v(["a","b","g"][c%3],30)};stroke:${v(["a","b","g"][c%3],c===2||c===5?30:0)}">${a[c]}</g>`)).join("")},arrows:({W:e,H:n,box:s,pass:o})=>{let t=(a,r,$,c,i,l)=>{let h=Math.ceil(e/$)+3,p=$*.42;return s(c>0?-2*$:-$,a,h*$,r,o(i,c*$,0),`<g ${f("a",l)}>${d(h,u=>{let g=u*$+(c>0?0:r*.5);return`<path d="M${m(g)} 0h${m(p)}l${m(c*r*.5)} ${r/2}l${m(-c*r*.5)} ${r/2}h${m(-p)}l${m(c*r*.5)} ${-r/2}z"/>`})}</g>`)};return t(n*.52,330,230,1,13,11)+t(n*.03,84,74,-1,9,9)},columns:({W:e,H:n,box:s})=>[[0,0,.7,5],[2,1,.42,7],[3,0,.5,4],[5,1,.8,5],[6,0,.36,7],[8,1,.5,17],[9,0,.75,5],[11,1,.6,7]].map(([o,t,a,r],$)=>s(o*e/12,0,e/12,n,`transform-origin:50% ${t?0:100}%;${P(25+3.7*$,0,.42,1,a)}`,`<rect width="${m(e/12)}" height="${m(n)}" ${f($===5?"a":"k",r)}/>`)).join(""),knob:({W:e,H:n,box:s,sway:o})=>{let[t,a,r]=[205,e*.79,n*.76],$=t+50;return s(a-$,r-$,2*$,2*$,"",`<circle cx="${$}" cy="${$}" r="${t}" style="fill:color-mix(in srgb, var(--k) 7%, var(--af-bg));stroke:${v("k",18)}"/><circle cx="${$}" cy="${$}" r="${t-26}" ${y("k",9)}/>${Z($,$,t+40,40,c=>c%5?10:22,135,412)} ${y("k",24)}/>`)+s(a-t,r-t,2*t,2*t,o(29,{r:82}),`<rect x="${t-4}" y="12" width="8" height="62" rx="4" ${f("a",95)}/>${Z(t,t,t-2,60,()=>9)} ${y("k",12)}/>`)+s(e*.24,n*.05,e*.56,30,"",`<path d="${d(61,c=>`M${m(1+c*e*.556/60)} 30v${c%5?-9:-20}`)}" ${y("k",20,1.2)}/>`)+s(e*.52,n*.05-8,3,44,o(29,{x:e*.17}),`<rect width="3" height="44" ${f("a",95)}/>`)},floors:({W:e,H:n,box:s,sway:o})=>{let[t,a,r]=[330,e*.72,n*.98],$=c=>180+c*180/8;return s(a-t,r-t,2*t,t+4,"",`<path d="${j(t,t,t-2,180,360)}" ${y("a",55,2)}/><path d="${j(t,t,t-10,180,360)}" ${y("a",30,1)}/><path d="${j(t,t,t*.62,180,360)}" ${y("a",40,1.5)}/><path d="${j(t,t,46,180,360)}Z" style="fill:${v("a",16)};stroke:${v("a",50)}"/><path d="${d(33,c=>`M${x(t,t,52,180+c*180/32)}L${x(t,t,t*.6,180+c*180/32)}`)}" ${y("a",17,1)}/>${d(9,c=>`<circle cx="${x(t,t,t*.81,c?c===8?356:$(c):184).replace(" ",'" cy="')}" r="15" ${y("a",45)}/>`)}`)+s(a-t,r-t,2*t,t,`transform-origin:50% 100%;${o(27,{r:52})}`,`<path d="M${t-7} ${t}L${t} ${t*.13}L${t+7} ${t}Z" ${f("a",85)}/><circle cx="${t}" cy="${t*.3}" r="7" ${f("a",85)}/>`)},storybook:({W:e,H:n,box:s,sway:o},{dark:t})=>{let a=(t?.035:.039)*Math.hypot(.62*e,.92*n),r=l=>`${m(100*l/(2*a))}%`,$=l=>s(-a,-a,2*a,2*a,`opacity:var(--o${l});transition:transform 60s linear,opacity 60s linear;transform:translate(calc(${r(.48*e)} + ${r(.38*e)} * var(--p${l})), calc(${r(.07*n)} + ${r(.2*n)} * var(--q${l})))`,`<circle cx="${m(a)}" cy="${m(a)}" r="${m(a)}" style="fill:var(--e1)"/>`),c=(l,h,p,u,g,T,N)=>s(e*l-e*p,n*h-n*u,2*e*p,2*n*u,o(T,{x:N*e,y:.012*n}),`<ellipse cx="${m(e*p)}" cy="${m(n*u)}" rx="${m(e*p)}" ry="${m(n*u)}" style="fill:var(--e${g})"/>`),i=(l,h,p,u,g)=>s(e*l,n*h,p,p*.4,o(u,{x:g}),`<path transform="scale(${m(p/40)/10})" d="M60 150a48 48 0 0 1 4-96 78 78 0 0 1 146-22 58 58 0 0 1 88 26 46 46 0 0 1 36 92z" style="fill:var(--e4)"/>`);return $(0)+$(1)+(t?[[.2,.07,5],[.46,.04,4],[.34,.09,4],[.07,.035,3.6],[.28,.03,3],[.41,.11,3]].map(([l,h,p],u)=>s(e*l-p,n*h-p,2*p,2*p,L(5+u,.35,1,u*2),`<circle cx="${p}" cy="${p}" r="${p}" style="fill:var(--e4)"/>`)).join(""):i(.07,.03,210,44,46)+i(.33,.025,130,36,-60))+c(.92,1.12,.6,.38,3,34,-.07)+c(.52,1.1,.34,.17,2,27,.1)+c(.18,1.09,.62,.15,2,43,.06)},sliding:({W:e,H:n,box:s,sway:o},{dark:t})=>[[.02,.3,.15,47],[.3,.24,-.13,39],[.5,.34,.12,55],[.78,.26,-.17,43]].map(([a,r,$,c],i)=>s(e*a,-10,e*r,n+20,o(c,{x:$*e}),`<linearGradient id="s${i}"><stop stop-color="#fff" stop-opacity="${t?.11:.62}"/><stop offset="1" stop-color="#fff" stop-opacity="${t?.025:.14}"/></linearGradient><rect width="${m(e*r)}" height="${m(n+20)}" fill="url(#s${i})"/><path d="M1 0V${m(n+20)}" stroke="#fff" stroke-opacity="${t?.32:.95}" stroke-width="1.6"/><path d="M${m(e*r-1)} 0V${m(n+20)}" ${y("k",t?7:12)}/>`)).join(""),planes:({W:e,H:n,box:s,sway:o})=>{let t=Math.hypot(e,n)*1.3;return s(e*.6,n/2-t/2,t,t,`transform-origin:0 50%;${o(30,{x:.05*e,r:13})}`,`<rect width="${m(t)}" height="${m(t)}" ${f("k",5)}/>`)+s(e*.34-t,n/2-t/2,t,t,`transform-origin:100% 50%;${o(38,{x:-.05*e,r:17})}`,`<rect width="${m(t)}" height="${m(t)}" ${f("a",7)}/>`)},tubes:({W:e,H:n,box:s})=>{let o=Math.round(e/150),[t,a]=[92,200],r=`M8 ${a}V46a38 38 0 0 1 76 0V${a}`;return d(o,$=>{let[c,i]=[e*($+.5)/o-t/2,n-a*($%2?.8:.95)];return s(c,i,t,a,"",`<path d="${r}" style="fill:${v("k",3)};stroke:${v("k",20)}" stroke-width="1.5"/><path d="M46 8V-6M30 ${a}V96M62 ${a}V96" ${y("k",16)}/>`)+s(c-50,i-20,t+100,a+20,L(3.4+1.1*($*3%5),.25,1,$*2.3),`<radialGradient id="t${$}">${k("a",42)}${k("a",0,1)}</radialGradient><ellipse cx="96" cy="112" rx="94" ry="92" fill="url(#t${$})"/><path d="M80 142V84l8 14 8-14 8 14 8-14v58" stroke-linejoin="round" ${y("a",92,2.6)}/>`)})},enso:({W:e,H:n,box:s})=>{let[o,t]=[250,285],a=(r,$,c,i)=>{let l=o-26+52*r/26+3*b(r);return`<path d="${j(t,t,m(l),$+26*b(r+3),$+c-60*b(r+8))}" stroke-linecap="round" ${y("k",i*(.5+.7*b(r+21)),1.2+2.4*b(r+5))}/>`};return s(e*.72-t,n*.56-t,2*t,2*t,w(170),d(26,r=>a(r,0,290,14)))+s(e*.72-t,n*.56-t,2*t,2*t,w(230,!0),d(20,r=>a(r+3,200,170,11)))},breath:({W:e,H:n,box:s})=>d(3,o=>{let t=170+62*o;return s(e*.72-t,n*.55-t,2*t,2*t,`animation:stretch calc(9s * var(--ls)) ease-in-out calc(var(--at) - ${.7*o}s) infinite alternate;--fx:1;--fy:1;--sx:calc(.13 * var(--amp));--sy:calc(-.13 * var(--amp))`,`<circle cx="${t}" cy="${t}" r="${t-2}" ${y("a",44-12*o,1.8)}/>`)}),fields:({W:e,H:n,box:s,sway:o})=>[[-.3,-.1,.62,1.2,"a",13,.09,0],[.32,-.1,.4,.66,"b",11,.08,.05],[.72,-.1,.6,1.2,"g",11,-.09,0],[.32,.56,.4,.6,"a",7,.08,.05]].map(([t,a,r,$,c,i,l,h],p)=>s(e*+t,n*+a,e*+r,n*+$,o(p%3===2?29:23,{x:+l*e,y:+h*n}),`<rect width="${m(e*+r)}" height="${m(n*+$)}" ${f(String(c),+i)}/>`)).join(""),chart:({W:e,H:n,box:s})=>{let[o,t,a]=[1130,e*.766,n*.375],r=o,$=l=>{let[h,p]=[o*Math.sqrt(b(l+1)),360*b(l+200)];return`<circle cx="${x(r,r,h,p).replace(" ",'" cy="')}" r="${[.9,1.1,1.7,2.4][l%4]}"/>`},c=[[150,.5],[290,.5],[430,.7],[438,.4],[620,.4],[800,.35],[808,.25],[1010,.3]],i=(l,h,p,u,g)=>s(t+l-p,a-p,2*p,2*p,`transform-origin:calc(50% - var(--d)) 50%;--d:calc(${m(l/(2*p))} * 100%);${w(h,g===1).replace("var(--at)",`calc(var(--at) - ${u}s)`)}`,`<circle cx="${p}" cy="${p}" r="${p}" ${f("a",85)}/>`);return s(t-o,a-o,2*o,2*o,w(520),`<g ${y("k",34,.8)}>${c.map(([l,h])=>`<circle cx="${r}" cy="${r}" r="${l}" stroke-opacity="${h}"/>`).join("")}<path stroke-opacity=".3" d="${d(24,l=>`M${x(r,r,150,l*15)}L${x(r,r,1010,l*15)}`)}"/>${Z(r,r,438,180,()=>8)} stroke-opacity=".6"/>${Z(r,r,808,360,l=>l%5?6:12)} stroke-opacity=".5"/><ellipse cx="${r+90}" cy="${r+40}" rx="520" ry="470" stroke-dasharray="3 7" stroke-opacity=".7"/></g><g ${f("k",46)}>${d(230,$)}</g>`)+i(150,61,4,10,0)+i(290,97,5.5,44,1)+i(430,139,4.5,90,2)+i(620,201,6,120,0)},network:({W:e,H:n,box:s})=>{let o=[[.06,.12],[.33,.05],[.62,.13],[.79,.04],[.93,.36],[.96,.8],[.7,.93],[.42,.88],[.12,.93],[.04,.52],[.5,.48]].map(([a,r])=>[a*e,r*n]),t=[[0,1],[1,2],[2,3],[3,4],[4,5],[5,6],[6,7],[7,8],[8,9],[9,0],[10,1],[10,4],[10,7],[10,9],[2,4]];return s(0,0,e,n,"",`<path d="${t.map(([a,r])=>`M${o[a].map(m).join(" ")}L${o[r].map(m).join(" ")}`).join("")}" ${y("k",13,1.2)}/>${o.map(([a,r],$)=>`<circle cx="${m(a)}" cy="${m(r)}" r="${$===10?17:9+$%3*2}" style="fill:color-mix(in srgb, var(--k) 12%, var(--af-bg));stroke:${v("k",26)}"/>`).join("")}`)+[0,2,4,6,8,10,12,13].map((a,r)=>{let[$,c]=t[a].map(i=>o[i]);return s($[0]-5,$[1]-5,10,10,`animation:signal calc(${13+2*(r%4)}s * var(--ls)) ease-in-out calc(var(--at) - ${r*3.1}s) infinite;--x:${m((c[0]-$[0])*10)}%;--y:${m((c[1]-$[1])*10)}%`,`<circle cx="5" cy="5" r="5" ${f("a",95)}/>`)}).join("")},garland:({W:e,box:n})=>{let s=Math.round(e/320),o=e/s,t=r=>-6+104*(r%o/o)*(1-r%o/o),a=A(s*8,r=>(r+.5)*o/8);return n(0,0,e,140,"",`<path d="M${A(s*16+1,r=>`${m(r*o/16)} ${m(t(r*o/16-(r%16?0:.01)))}`).join("L")}" ${y("k",26)}/>${a.map(r=>`<rect x="${m(r-3)}" y="${m(t(r))}" width="6" height="7" ${f("k",32)}/>`).join("")}`)+d(3,r=>n(0,0,e,140,L(4.2+1.3*r,.22,1,r*3),a.map(($,c)=>c%3===r?`<circle cx="${m($)}" cy="${m(t($)+14)}" r="20" ${f(["a","w","g"][r],15)}/><ellipse cx="${m($)}" cy="${m(t($)+14)}" rx="6" ry="9" ${f(["a","w","g"][r],90)}/>`:"").join("")))},sparks:({W:e,H:n,box:s})=>[[.8,.26,210],[.18,.2,150],[.58,.72,180],[.94,.8,160],[.36,.9,130]].map(([o,t,a],r)=>s(e*o-a,n*t-a,2*a,2*a,`animation:bloom calc(15s * var(--ls)) cubic-bezier(0.1, 0.6, 0.3, 1) calc(var(--at) - ${3*r}s * var(--ls)) infinite`,`<path d="${d(36,$=>`M${x(a,a,a*($%2?.34:.5),$*10)}L${x(a,a,a*($%3?.84:.97),$*10)}`)}" stroke-linecap="round" ${y("a",78,1.8)}/>${d(12,$=>`<circle cx="${x(a,a,a*.985,$*30).replace(" ",'" cy="')}" r="2.6" ${f("a",90)}/>`)}`)).join(""),heartlines:({W:e,H:n,box:s})=>d(5,o=>s(e*.74-330,n*.6-330,660,660,`animation:bloom calc(30s * var(--ls)) linear calc(var(--at) - ${6*o}s * var(--ls)) infinite`,`<path d="M330 610C90 440 20 320 20 205A155 155 0 0 1 330 160A155 155 0 0 1 640 205C640 320 570 440 330 610Z" ${y("a",60,2)}/>`)),eggs:({W:e,H:n,box:s,sway:o})=>d(Math.round(e/190),t=>{let[a,r]=[118-14*(t%3),156-18*(t%3)],$=["a","b","g"][t%3],c=`M${a/2} 0C${a*.86} 0 ${a} ${r*.42} ${a} ${r*.62}A${a/2} ${r*.38} 0 0 1 0 ${r*.62}C0 ${r*.42} ${a*.14} 0 ${a/2} 0Z`,i=l=>`<path d="M-4 ${m(l)}${d(9,()=>`l${a/16} -11l${a/16} 11`)}" ${y("k",26,3)}/>`;return s(190*t+40,n-r*.86,a,r,`transform-origin:50% 88%;${o(7+1.7*(t%4),{r:t%2?9:-11,x:t%2?9:-11})}`,`<clipPath id="g${t}"><path d="${c}"/></clipPath><path d="${c}" ${f($,42)}/><g clip-path="url(#g${t})">${i(r*.4)}${i(r*.56)}<rect x="0" y="${m(r*.66)}" width="${a}" height="9" ${f("k",16)}/></g>`)}),bats:({W:e,H:n,box:s,sway:o})=>s(e*.8-150,n*.28-150,300,300,o(71,{x:26,y:12}),`<circle cx="150" cy="150" r="148" ${f("a",14)}/><circle cx="108" cy="112" r="26" ${f("a",9)}/><circle cx="186" cy="178" r="36" ${f("a",9)}/><circle cx="190" cy="92" r="14" ${f("a",9)}/>`)+[[.14,96,23,0],[.34,66,31,9],[.62,118,38,20]].map(([t,a,r,$],c)=>s(-a,n*t,a,a*.46,`animation:fly calc(${r}s * var(--ls)) linear calc(var(--at) - ${$}s) infinite;--x:${m(100*(e+2*a)/a)}%`,s(0,0,a,a*.46,`animation:stretch 0.42s ease-in-out ${-.1*c}s infinite alternate;--fx:1;--fy:0.8;--sx:.06;--sy:.42`,`<path transform="scale(${a/200})" d="M100 34l-7-14 1 16C80 20 40 0 0 12c18 6 26 20 28 38 14-8 26-4 34 10 10-12 26-8 38 18 12-26 28-30 38-18 8-14 20-18 34-10 2-18 10-32 28-38-40-12-80 8-94 24l1-16z" ${f("k",34)}/>`))).join(""),petals:({W:e,H:n,box:s})=>[[330,9,200,13,"a"],[230,8,150,17,"g"],[140,7,110,26,"a"]].map(([o,t,a,r,$],c)=>{let[i,l]=[+o,+o*2.5/+t],h=`M${i} ${i}C${m(i-l)} ${m(i*.55)} ${m(i-l*.62)} 4 ${i} 4C${m(i+l*.62)} 4 ${m(i+l)} ${m(i*.55)} ${i} ${i}Z`;return s(e*.76-i,n*.62-i,2*i,2*i,P(17+5*c,.05,-.05),s(0,0,2*i,2*i,w(+a,c===1),`<g style="fill:${v(String($),+r*.45)};stroke:${v(String($),+r+10)}" stroke-width="1.4">${d(+t,p=>`<path transform="rotate(${m(p*360/+t)} ${i} ${i})" d="${h}"/>`)}</g>`))}).join(""),parasol:({W:e,H:n,box:s})=>[[.94,.02,400,118,0],[.04,1,230,84,1]].map(([o,t,a,r,$])=>{let c=i=>`M${a} ${a}L${x(a,a,a*.95,i*30)}Q${x(a,a,a*1.04,i*30+15)} ${x(a,a,a*.95,i*30+30)}Z`;return s(e*o-a,n*t-a,2*a,2*a,w(r,!!$),`<path d="${d(6,i=>c(2*i))}" ${f("a",24)}/><path d="${d(6,i=>c(2*i+1))}" ${f("k",6)}/><path d="${d(12,i=>`M${a} ${a}L${x(a,a,a*.95,i*30)}`)}" ${y("k",14,1.2)}/><circle cx="${a}" cy="${a}" r="9" ${f("k",26)}/>`)}).join(""),lanterns:({W:e,H:n,box:s,sway:o})=>[[.24,.05,78,5.5],[.4,.02,60,5],[.55,.07,100,7],[.7,.03,70,5.5],[.84,.09,92,7.5]].map(([t,a,r,$],c)=>{let i=n*a,l=["a","w","a"][c%3];return s(e*t-r,-6,2*r,i+r*1.7,`transform-origin:50% 0;${o($,{r:c%2?4.5:-5.5})}`,`<radialGradient id="l${c}">${k(l,26)}${k(l,0,1)}</radialGradient><circle cx="${r}" cy="${m(i+r*.6)}" r="${r}" fill="url(#l${c})"/><path d="M${r} 0V${m(i+6)}" ${y("k",30)}/><ellipse cx="${r}" cy="${m(i+r*.52)}" rx="${r/2}" ry="${m(r*.46)}" ${f(l,44)}/><path d="${d(5,h=>{let[p,u]=[(h-2)*.17*r,Math.sqrt(1-((h-2)*.37)**2)*(r/2)];return`M${m(r-u)} ${m(i+r*.52+p)}Q${r} ${m(i+r*.52+p+7)} ${m(r+u)} ${m(i+r*.52+p)}`})}" ${y("k",22,1.2)}/><path d="M${r-12} ${m(i+r*.06)}h24M${r-12} ${m(i+r*.98)}h24" ${y("k",40,4)}/>`)}).join(""),crystal:({W:e,H:n,box:s})=>[[.76,.6,300,190],[.2,.12,110,120]].map(([o,t,a,r],$)=>{let c=l=>d(6,h=>`<g transform="rotate(${h*60} ${a} ${a})"><path d="M${a} ${a}V6${l.map(([p,u])=>`M${a} ${m(a-a*p)}l${m(-a*u*.866)} ${m(-a*u*.5)}M${a} ${m(a-a*p)}l${m(a*u*.866)} ${m(-a*u*.5)}`).join("")}"/></g>`),i=l=>`<path d="M${A(6,h=>x(a,a,l,h*60+30)).join("L")}Z"/>`;return s(e*o-a,n*t-a,2*a,2*a,w(r,!!$),`<g stroke-linecap="round" ${y("k",24,1.8)}>${c([[.42,.2],[.6,.26],[.78,.16]])}</g>`)+s(e*o-a,n*t-a,2*a,2*a,w(r*.7,!$),`<g ${y("a",42)}>${i(a*.3)}${i(a*.18)}${d(6,l=>`<path d="M${x(a,a,a*.18,l*60+30)}L${x(a,a,a*.36,l*60+30)}"/>`)}</g>`)}).join("")};var G=class extends q{constructor(){super(...arguments);this.kind="";this.w=1280;this.h=800;this.strength=1;this.speed="slow";this.at=0;this.dark=!0;this.night=!1;this.p=.5;this.rest=!1;this.small=!1;this.drawn=""}willUpdate(s){["kind","w","h","dark"].some(o=>s.has(o))&&(this.drawn=this.w>0&&this.h>0?Q[this.kind]?.(I(this.w,this.h),this)??"":"")}render(){if(!this.drawn)return;let s=Math.min(3,Math.max(1,this.strength||1))-1,o=[0,1].map(a=>{let r=a===(this.night?1:0)?this.p:0;return`--p${a}:${r.toFixed(4)};--q${a}:${((r-.5)**2).toFixed(4)};--o${a}:${Math.min(1,Math.min(r,1-r)*48).toFixed(2)}`}),t=`${this.kind==="storybook"?`${o.join(";")};`:""}--at:-${this.at}s;--ls:${[2.2,1,.5][s]*(this.speed==="normal"?.6:1)};--amp:${[.6,1,1.5][s]}${this.tint?`;--a:${this.tint}`:""}`;return C`<div class="all" style=${t}>${z(this.drawn)}</div>`}};G.properties={kind:{},w:{type:Number},h:{type:Number},strength:{type:Number},speed:{},at:{type:Number},tint:{},dark:{type:Boolean},night:{type:Boolean},p:{type:Number},rest:{type:Boolean,reflect:!0},small:{type:Boolean,reflect:!0}},G.styles=S`
    :host,
    .all,
    i {
      position: absolute;
      display: block;
      pointer-events: none;
    }
    :host,
    .all {
      inset: 0;
      overflow: hidden;
    }
    .all {
      --a: var(--af-accent);
      --b: var(--af-cold, var(--af-accent));
      --g: var(--af-good, var(--af-accent));
      --k: var(--af-ink);
      --w: var(--af-alert, var(--af-accent));
      /* Figuren mit eigenen Farben im Stil (Bauhaus, Bilderbuch) */
      --e1: var(--af-bg-art-1, color-mix(in srgb, var(--a) 60%, var(--af-bg)));
      --e2: var(--af-bg-art-2, color-mix(in srgb, var(--b) 30%, var(--af-bg)));
      --e3: var(--af-bg-art-3, color-mix(in srgb, var(--g) 24%, var(--af-bg)));
      --e4: var(--af-bg-art-4, color-mix(in srgb, var(--k) 30%, transparent));
      font-family: var(--af-display);
      /* Papierschnitt: der zweite, der dritte Bogen und der Grund – in anderen Stilen aus Hintergrund und Akzent gemischt */
      --h0: var(--af-paper-sheet, color-mix(in srgb, var(--a) 10%, var(--af-bg)));
      --h1: var(--af-paper-3, color-mix(in srgb, var(--a) 22%, var(--af-bg)));
      --h2: var(--af-paper-hole, color-mix(in srgb, var(--a) 42%, var(--af-bg)));
      --dp: calc(var(--af-paper-depth, 0.3) * 0.21);
    }
    svg {
      display: block;
      width: 100%;
      height: 100%;
      overflow: visible;
    }
    /* Nächstes Cover, anderer Farbton: blendet so weich über wie der Rest des Displays */
    svg :is([style*="fill:"], [style*="stroke:"], [style*="stop-color:"]) {
      transition:
        fill 2s ease,
        stroke 2s ease,
        stop-color 2s ease;
    }
    :host([rest]) i {
      animation-play-state: paused !important;
    }
    @media (prefers-reduced-motion: reduce) {
      :host {
        display: none;
      }
    }
    :host([small]) .f,
    :host([small]) .f * {
      stroke-width: 0.9px;
      vector-effect: non-scaling-stroke;
    }
    /* hin und zurück */
    @keyframes sway {
      from {
        transform: translate(calc(var(--x) * -1), calc(var(--y) * -1)) rotate(calc(var(--r) * -1));
      }
      to {
        transform: translate(var(--x), var(--y)) rotate(var(--r));
      }
    }
    @keyframes stretch {
      from {
        transform: scale(calc(var(--fx) * (1 - var(--sx))), calc(var(--fy) * (1 + var(--sy))));
      }
      to {
        transform: scale(calc(var(--fx) * (1 + var(--sx))), calc(var(--fy) * (1 - var(--sy))));
      }
    }
    @keyframes turn {
      to {
        transform: rotate(1turn);
      }
    }
    /* ein Stück weiter und nahtlos von vorn */
    @keyframes pass {
      to {
        transform: translate(var(--x), var(--y));
      }
    }
    /* erst ruhen, dann wechseln: Knopf und Farbe des Schalters */
    @keyframes knob {
      from,
      32% {
        transform: none;
      }
      68%,
      to {
        transform: translateX(var(--x));
      }
    }
    @keyframes lit {
      from,
      32% {
        opacity: 0;
      }
      68%,
      to {
        opacity: 1;
      }
    }
    @keyframes flap {
      from,
      82% {
        transform: none;
      }
      to {
        transform: scaleY(-1);
      }
    }
    /* Streifen am Rand: läuft in einem Drittel der Runde einmal über seine Kante, in Vielfachen der eigenen Länge (32 %) */
    @keyframes edge {
      from {
        transform: translate(calc(var(--x) * -1), calc(var(--y) * -1));
      }
      33%,
      to {
        transform: translate(calc(var(--x) * 3.125), calc(var(--y) * 3.125));
      }
    }
    @keyframes zoom {
      to {
        transform: scaleY(var(--q));
      }
    }
    @keyframes third {
      from {
        opacity: 0;
      }
      6%,
      33.4% {
        opacity: 1;
      }
      39.4%,
      to {
        opacity: 0;
      }
    }
    @keyframes bloom {
      from {
        transform: scale(0.08);
        opacity: 0;
      }
      25% {
        opacity: 1;
      }
      to {
        transform: none;
        opacity: 0;
      }
    }
    @keyframes signal {
      from {
        opacity: 0;
      }
      12% {
        opacity: 1;
        transform: none;
      }
      58% {
        opacity: 1;
        transform: translate(var(--x), var(--y));
      }
      66%,
      to {
        opacity: 0;
        transform: translate(var(--x), var(--y));
      }
    }
    @keyframes fly {
      50% {
        transform: translate(calc(var(--x) * 0.3), -60%);
      }
      to {
        transform: translateX(var(--x));
      }
    }
    @keyframes beat {
      from {
        opacity: var(--o);
      }
      to {
        opacity: var(--p);
      }
    }
  `;F("af-scene",G);export{G as a};
