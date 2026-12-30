var ne=[{id:"fraunces",name:"Fraunces",kind:"serif",pkg:"@fontsource-variable/fraunces",file:"fraunces-latin-full-normal.woff2",weight:"100 900"},{id:"newsreader",name:"Newsreader",kind:"serif",pkg:"@fontsource-variable/newsreader",file:"newsreader-latin-opsz-normal.woff2",weight:"200 800"},{id:"instrument",name:"Instrument Serif",kind:"serif",pkg:"@fontsource/instrument-serif",file:"instrument-serif-latin-400-normal.woff2",weight:"400"},{id:"playfair",name:"Playfair Display",kind:"serif",pkg:"@fontsource-variable/playfair-display",file:"playfair-display-latin-wght-normal.woff2",weight:"400 900"},{id:"cormorant",name:"Cormorant Garamond",kind:"serif",pkg:"@fontsource-variable/cormorant-garamond",file:"cormorant-garamond-latin-wght-normal.woff2",weight:"500 700"},{id:"inter",name:"Inter",kind:"sans",pkg:"@fontsource-variable/inter",file:"inter-latin-opsz-normal.woff2",weight:"100 900"},{id:"geist",name:"Geist",kind:"sans",pkg:"@fontsource-variable/geist",file:"geist-latin-wght-normal.woff2",weight:"100 900"},{id:"manrope",name:"Manrope",kind:"sans",pkg:"@fontsource-variable/manrope",file:"manrope-latin-wght-normal.woff2",weight:"200 800"},{id:"outfit",name:"Outfit",kind:"sans",pkg:"@fontsource-variable/outfit",file:"outfit-latin-wght-normal.woff2",weight:"100 900"},{id:"jakarta",name:"Plus Jakarta Sans",kind:"sans",pkg:"@fontsource-variable/plus-jakarta-sans",file:"plus-jakarta-sans-latin-wght-normal.woff2",weight:"200 800"},{id:"space-grotesk",name:"Space Grotesk",kind:"sans",pkg:"@fontsource-variable/space-grotesk",file:"space-grotesk-latin-wght-normal.woff2",weight:"300 700"},{id:"nunito",name:"Nunito (rund)",kind:"sans",pkg:"@fontsource-variable/nunito",file:"nunito-latin-wght-normal.woff2",weight:"200 1000"},{id:"doto",name:"Doto (LED-Punkte)",kind:"sans",pkg:"@fontsource-variable/doto",file:"doto-latin-full-normal.woff2",weight:"800 900"}];var ie=ne,ar={serif:'Georgia, "Times New Roman", serif',sans:'system-ui, -apple-system, "Segoe UI", sans-serif'},ce=e=>`Ambiframe ${e.name.replace(/ \(.*\)$/,"")}`,u=e=>{let a=ie.find(r=>r.id===e);return a?`"${ce(a)}", ${ar[a.kind]}`:""},qr=()=>{if(document.getElementById("ambiframe-fonts"))return;let e=document.createElement("style");e.id="ambiframe-fonts",e.textContent=ie.map(a=>{let r=new URL(`./fonts/${a.file}`,import.meta.url).href,t=a.weight.includes(" ")?"woff2-variations":"woff2";return`@font-face { font-family: "${ce(a)}"; font-style: normal; font-display: swap; font-weight: ${a.weight}; src: url("${r}") format("${t}"); }`}).join(`
`),document.head.appendChild(e)};var xa=globalThis,ka=xa.ShadowRoot&&(xa.ShadyCSS===void 0||xa.ShadyCSS.nativeShadow)&&"adoptedStyleSheets"in Document.prototype&&"replace"in CSSStyleSheet.prototype,za=Symbol(),se=new WeakMap,na=class{constructor(a,r,t){if(this._$cssResult$=!0,t!==za)throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");this.cssText=a,this.t=r}get styleSheet(){let a=this.o,r=this.t;if(ka&&a===void 0){let t=r!==void 0&&r.length===1;t&&(a=se.get(r)),a===void 0&&((this.o=a=new CSSStyleSheet).replaceSync(this.cssText),t&&se.set(r,a))}return a}toString(){return this.cssText}},ia=e=>new na(typeof e=="string"?e:e+"",void 0,za),z=(e,...a)=>{let r=e.length===1?e[0]:a.reduce((t,n,i)=>t+(c=>{if(c._$cssResult$===!0)return c.cssText;if(typeof c=="number")return c;throw Error("Value passed to 'css' function must be a 'css' function result: "+c+". Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.")})(n)+e[i+1],e[0]);return new na(r,e,za)},oe=(e,a)=>{if(ka)e.adoptedStyleSheets=a.map(r=>r instanceof CSSStyleSheet?r:r.styleSheet);else for(let r of a){let t=document.createElement("style"),n=xa.litNonce;n!==void 0&&t.setAttribute("nonce",n),t.textContent=r.cssText,e.appendChild(t)}},Ha=ka?e=>e:e=>e instanceof CSSStyleSheet?(a=>{let r="";for(let t of a.cssRules)r+=t.cssText;return ia(r)})(e):e;var{is:er,defineProperty:rr,getOwnPropertyDescriptor:tr,getOwnPropertyNames:nr,getOwnPropertySymbols:ir,getPrototypeOf:cr}=Object,va=globalThis,le=va.trustedTypes,sr=le?le.emptyScript:"",or=va.reactiveElementPolyfillSupport,ca=(e,a)=>e,Oa={toAttribute(e,a){switch(a){case Boolean:e=e?sr:null;break;case Object:case Array:e=e==null?e:JSON.stringify(e)}return e},fromAttribute(e,a){let r=e;switch(a){case Boolean:r=e!==null;break;case Number:r=e===null?null:Number(e);break;case Object:case Array:try{r=JSON.parse(e)}catch{r=null}}return r}},fe=(e,a)=>!er(e,a),de={attribute:!0,type:String,converter:Oa,reflect:!1,useDefault:!1,hasChanged:fe};Symbol.metadata??=Symbol("metadata"),va.litPropertyMetadata??=new WeakMap;var O=class extends HTMLElement{static addInitializer(a){this._$Ei(),(this.l??=[]).push(a)}static get observedAttributes(){return this.finalize(),this._$Eh&&[...this._$Eh.keys()]}static createProperty(a,r=de){if(r.state&&(r.attribute=!1),this._$Ei(),this.prototype.hasOwnProperty(a)&&((r=Object.create(r)).wrapped=!0),this.elementProperties.set(a,r),!r.noAccessor){let t=Symbol(),n=this.getPropertyDescriptor(a,t,r);n!==void 0&&rr(this.prototype,a,n)}}static getPropertyDescriptor(a,r,t){let{get:n,set:i}=tr(this.prototype,a)??{get(){return this[r]},set(c){this[r]=c}};return{get:n,set(c){let s=n?.call(this);i?.call(this,c),this.requestUpdate(a,s,t)},configurable:!0,enumerable:!0}}static getPropertyOptions(a){return this.elementProperties.get(a)??de}static _$Ei(){if(this.hasOwnProperty(ca("elementProperties")))return;let a=cr(this);a.finalize(),a.l!==void 0&&(this.l=[...a.l]),this.elementProperties=new Map(a.elementProperties)}static finalize(){if(this.hasOwnProperty(ca("finalized")))return;if(this.finalized=!0,this._$Ei(),this.hasOwnProperty(ca("properties"))){let r=this.properties,t=[...nr(r),...ir(r)];for(let n of t)this.createProperty(n,r[n])}let a=this[Symbol.metadata];if(a!==null){let r=litPropertyMetadata.get(a);if(r!==void 0)for(let[t,n]of r)this.elementProperties.set(t,n)}this._$Eh=new Map;for(let[r,t]of this.elementProperties){let n=this._$Eu(r,t);n!==void 0&&this._$Eh.set(n,r)}this.elementStyles=this.finalizeStyles(this.styles)}static finalizeStyles(a){let r=[];if(Array.isArray(a)){let t=new Set(a.flat(1/0).reverse());for(let n of t)r.unshift(Ha(n))}else a!==void 0&&r.push(Ha(a));return r}static _$Eu(a,r){let t=r.attribute;return t===!1?void 0:typeof t=="string"?t:typeof a=="string"?a.toLowerCase():void 0}constructor(){super(),this._$Ep=void 0,this.isUpdatePending=!1,this.hasUpdated=!1,this._$Em=null,this._$Ev()}_$Ev(){this._$ES=new Promise(a=>this.enableUpdating=a),this._$AL=new Map,this._$E_(),this.requestUpdate(),this.constructor.l?.forEach(a=>a(this))}addController(a){(this._$EO??=new Set).add(a),this.renderRoot!==void 0&&this.isConnected&&a.hostConnected?.()}removeController(a){this._$EO?.delete(a)}_$E_(){let a=new Map,r=this.constructor.elementProperties;for(let t of r.keys())this.hasOwnProperty(t)&&(a.set(t,this[t]),delete this[t]);a.size>0&&(this._$Ep=a)}createRenderRoot(){let a=this.shadowRoot??this.attachShadow(this.constructor.shadowRootOptions);return oe(a,this.constructor.elementStyles),a}connectedCallback(){this.renderRoot??=this.createRenderRoot(),this.enableUpdating(!0),this._$EO?.forEach(a=>a.hostConnected?.())}enableUpdating(a){}disconnectedCallback(){this._$EO?.forEach(a=>a.hostDisconnected?.())}attributeChangedCallback(a,r,t){this._$AK(a,t)}_$ET(a,r){let t=this.constructor.elementProperties.get(a),n=this.constructor._$Eu(a,t);if(n!==void 0&&t.reflect===!0){let i=(t.converter?.toAttribute!==void 0?t.converter:Oa).toAttribute(r,t.type);this._$Em=a,i==null?this.removeAttribute(n):this.setAttribute(n,i),this._$Em=null}}_$AK(a,r){let t=this.constructor,n=t._$Eh.get(a);if(n!==void 0&&this._$Em!==n){let i=t.getPropertyOptions(n),c=typeof i.converter=="function"?{fromAttribute:i.converter}:i.converter?.fromAttribute!==void 0?i.converter:Oa;this._$Em=n;let s=c.fromAttribute(r,i.type);this[n]=s??this._$Ej?.get(n)??s,this._$Em=null}}requestUpdate(a,r,t,n=!1,i){if(a!==void 0){let c=this.constructor;if(n===!1&&(i=this[a]),t??=c.getPropertyOptions(a),!((t.hasChanged??fe)(i,r)||t.useDefault&&t.reflect&&i===this._$Ej?.get(a)&&!this.hasAttribute(c._$Eu(a,t))))return;this.C(a,r,t)}this.isUpdatePending===!1&&(this._$ES=this._$EP())}C(a,r,{useDefault:t,reflect:n,wrapped:i},c){t&&!(this._$Ej??=new Map).has(a)&&(this._$Ej.set(a,c??r??this[a]),i!==!0||c!==void 0)||(this._$AL.has(a)||(this.hasUpdated||t||(r=void 0),this._$AL.set(a,r)),n===!0&&this._$Em!==a&&(this._$Eq??=new Set).add(a))}async _$EP(){this.isUpdatePending=!0;try{await this._$ES}catch(r){Promise.reject(r)}let a=this.scheduleUpdate();return a!=null&&await a,!this.isUpdatePending}scheduleUpdate(){return this.performUpdate()}performUpdate(){if(!this.isUpdatePending)return;if(!this.hasUpdated){if(this.renderRoot??=this.createRenderRoot(),this._$Ep){for(let[n,i]of this._$Ep)this[n]=i;this._$Ep=void 0}let t=this.constructor.elementProperties;if(t.size>0)for(let[n,i]of t){let{wrapped:c}=i,s=this[n];c!==!0||this._$AL.has(n)||s===void 0||this.C(n,void 0,i,s)}}let a=!1,r=this._$AL;try{a=this.shouldUpdate(r),a?(this.willUpdate(r),this._$EO?.forEach(t=>t.hostUpdate?.()),this.update(r)):this._$EM()}catch(t){throw a=!1,this._$EM(),t}a&&this._$AE(r)}willUpdate(a){}_$AE(a){this._$EO?.forEach(r=>r.hostUpdated?.()),this.hasUpdated||(this.hasUpdated=!0,this.firstUpdated(a)),this.updated(a)}_$EM(){this._$AL=new Map,this.isUpdatePending=!1}get updateComplete(){return this.getUpdateComplete()}getUpdateComplete(){return this._$ES}shouldUpdate(a){return!0}update(a){this._$Eq&&=this._$Eq.forEach(r=>this._$ET(r,this[r])),this._$EM()}updated(a){}firstUpdated(a){}};O.elementStyles=[],O.shadowRootOptions={mode:"open"},O[ca("elementProperties")]=new Map,O[ca("finalized")]=new Map,or?.({ReactiveElement:O}),(va.reactiveElementVersions??=[]).push("2.1.2");var Na=globalThis,ge=e=>e,ya=Na.trustedTypes,be=ya?ya.createPolicy("lit-html",{createHTML:e=>e}):void 0,Fa="$lit$",P=`lit$${Math.random().toFixed(9).slice(2)}$`,Da="?"+P,lr=`<${Da}>`,G=document,oa=()=>G.createComment(""),la=e=>e===null||typeof e!="object"&&typeof e!="function",Wa=Array.isArray,ke=e=>Wa(e)||typeof e?.[Symbol.iterator]=="function",Pa=`[ 	
\f\r]`,sa=/<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g,pe=/-->/g,he=/>/g,B=RegExp(`>|${Pa}(?:([^\\s"'>=/]+)(${Pa}*=${Pa}*(?:[^ 	
\f\r"'\`<>=]|("|')|))|$)`,"g"),ue=/'/g,me=/"/g,ve=/^(?:script|style|textarea|title)$/i,ja=e=>(a,...r)=>({_$litType$:e,strings:a,values:r}),rt=ja(1),tt=ja(2),nt=ja(3),N=Symbol.for("lit-noChange"),L=Symbol.for("lit-nothing"),xe=new WeakMap,I=G.createTreeWalker(G,129);function ye(e,a){if(!Wa(e)||!e.hasOwnProperty("raw"))throw Error("invalid template strings array");return be!==void 0?be.createHTML(a):a}var we=(e,a)=>{let r=e.length-1,t=[],n,i=a===2?"<svg>":a===3?"<math>":"",c=sa;for(let s=0;s<r;s++){let o=e[s],d,l,f=-1,g=0;for(;g<o.length&&(c.lastIndex=g,l=c.exec(o),l!==null);)g=c.lastIndex,c===sa?l[1]==="!--"?c=pe:l[1]!==void 0?c=he:l[2]!==void 0?(ve.test(l[2])&&(n=RegExp("</"+l[2],"g")),c=B):l[3]!==void 0&&(c=B):c===B?l[0]===">"?(c=n??sa,f=-1):l[1]===void 0?f=-2:(f=c.lastIndex-l[2].length,d=l[1],c=l[3]===void 0?B:l[3]==='"'?me:ue):c===me||c===ue?c=B:c===pe||c===he?c=sa:(c=B,n=void 0);let p=c===B&&e[s+1].startsWith("/>")?" ":"";i+=c===sa?o+lr:f>=0?(t.push(d),o.slice(0,f)+Fa+o.slice(f)+P+p):o+P+(f===-2?s:p)}return[ye(e,i+(e[r]||"<?>")+(a===2?"</svg>":a===3?"</math>":"")),t]},da=class e{constructor({strings:a,_$litType$:r},t){let n;this.parts=[];let i=0,c=0,s=a.length-1,o=this.parts,[d,l]=we(a,r);if(this.el=e.createElement(d,t),I.currentNode=this.el.content,r===2||r===3){let f=this.el.content.firstChild;f.replaceWith(...f.childNodes)}for(;(n=I.nextNode())!==null&&o.length<s;){if(n.nodeType===1){if(n.hasAttributes())for(let f of n.getAttributeNames())if(f.endsWith(Fa)){let g=l[c++],p=n.getAttribute(f).split(P),b=/([.?@])?(.*)/.exec(g);o.push({type:1,index:i,name:b[2],strings:p,ctor:b[1]==="."?Ma:b[1]==="?"?La:b[1]==="@"?Ea:V}),n.removeAttribute(f)}else f.startsWith(P)&&(o.push({type:6,index:i}),n.removeAttribute(f));if(ve.test(n.tagName)){let f=n.textContent.split(P),g=f.length-1;if(g>0){n.textContent=ya?ya.emptyScript:"";for(let p=0;p<g;p++)n.append(f[p],oa()),I.nextNode(),o.push({type:2,index:++i});n.append(f[g],oa())}}}else if(n.nodeType===8)if(n.data===Da)o.push({type:2,index:i});else{let f=-1;for(;(f=n.data.indexOf(P,f+1))!==-1;)o.push({type:7,index:i}),f+=P.length-1}i++}}static createElement(a,r){let t=G.createElement("template");return t.innerHTML=a,t}};function K(e,a,r=e,t){if(a===N)return a;let n=t!==void 0?r._$Co?.[t]:r._$Cl,i=la(a)?void 0:a._$litDirective$;return n?.constructor!==i&&(n?._$AO?.(!1),i===void 0?n=void 0:(n=new i(e),n._$AT(e,r,t)),t!==void 0?(r._$Co??=[])[t]=n:r._$Cl=n),n!==void 0&&(a=K(e,n._$AS(e,a.values),n,t)),a}var wa=class{constructor(a,r){this._$AV=[],this._$AN=void 0,this._$AD=a,this._$AM=r}get parentNode(){return this._$AM.parentNode}get _$AU(){return this._$AM._$AU}u(a){let{el:{content:r},parts:t}=this._$AD,n=(a?.creationScope??G).importNode(r,!0);I.currentNode=n;let i=I.nextNode(),c=0,s=0,o=t[0];for(;o!==void 0;){if(c===o.index){let d;o.type===2?d=new X(i,i.nextSibling,this,a):o.type===1?d=new o.ctor(i,o.name,o.strings,this,a):o.type===6&&(d=new Ca(i,this,a)),this._$AV.push(d),o=t[++s]}c!==o?.index&&(i=I.nextNode(),c++)}return I.currentNode=G,n}p(a){let r=0;for(let t of this._$AV)t!==void 0&&(t.strings!==void 0?(t._$AI(a,t,r),r+=t.strings.length-2):t._$AI(a[r])),r++}},X=class e{get _$AU(){return this._$AM?._$AU??this._$Cv}constructor(a,r,t,n){this.type=2,this._$AH=L,this._$AN=void 0,this._$AA=a,this._$AB=r,this._$AM=t,this.options=n,this._$Cv=n?.isConnected??!0}get parentNode(){let a=this._$AA.parentNode,r=this._$AM;return r!==void 0&&a?.nodeType===11&&(a=r.parentNode),a}get startNode(){return this._$AA}get endNode(){return this._$AB}_$AI(a,r=this){a=K(this,a,r),la(a)?a===L||a==null||a===""?(this._$AH!==L&&this._$AR(),this._$AH=L):a!==this._$AH&&a!==N&&this._(a):a._$litType$!==void 0?this.$(a):a.nodeType!==void 0?this.T(a):ke(a)?this.k(a):this._(a)}O(a){return this._$AA.parentNode.insertBefore(a,this._$AB)}T(a){this._$AH!==a&&(this._$AR(),this._$AH=this.O(a))}_(a){this._$AH!==L&&la(this._$AH)?this._$AA.nextSibling.data=a:this.T(G.createTextNode(a)),this._$AH=a}$(a){let{values:r,_$litType$:t}=a,n=typeof t=="number"?this._$AC(a):(t.el===void 0&&(t.el=da.createElement(ye(t.h,t.h[0]),this.options)),t);if(this._$AH?._$AD===n)this._$AH.p(r);else{let i=new wa(n,this),c=i.u(this.options);i.p(r),this.T(c),this._$AH=i}}_$AC(a){let r=xe.get(a.strings);return r===void 0&&xe.set(a.strings,r=new da(a)),r}k(a){Wa(this._$AH)||(this._$AH=[],this._$AR());let r=this._$AH,t,n=0;for(let i of a)n===r.length?r.push(t=new e(this.O(oa()),this.O(oa()),this,this.options)):t=r[n],t._$AI(i),n++;n<r.length&&(this._$AR(t&&t._$AB.nextSibling,n),r.length=n)}_$AR(a=this._$AA.nextSibling,r){for(this._$AP?.(!1,!0,r);a!==this._$AB;){let t=ge(a).nextSibling;ge(a).remove(),a=t}}setConnected(a){this._$AM===void 0&&(this._$Cv=a,this._$AP?.(a))}},V=class{get tagName(){return this.element.tagName}get _$AU(){return this._$AM._$AU}constructor(a,r,t,n,i){this.type=1,this._$AH=L,this._$AN=void 0,this.element=a,this.name=r,this._$AM=n,this.options=i,t.length>2||t[0]!==""||t[1]!==""?(this._$AH=Array(t.length-1).fill(new String),this.strings=t):this._$AH=L}_$AI(a,r=this,t,n){let i=this.strings,c=!1;if(i===void 0)a=K(this,a,r,0),c=!la(a)||a!==this._$AH&&a!==N,c&&(this._$AH=a);else{let s=a,o,d;for(a=i[0],o=0;o<i.length-1;o++)d=K(this,s[t+o],r,o),d===N&&(d=this._$AH[o]),c||=!la(d)||d!==this._$AH[o],d===L?a=L:a!==L&&(a+=(d??"")+i[o+1]),this._$AH[o]=d}c&&!n&&this.j(a)}j(a){a===L?this.element.removeAttribute(this.name):this.element.setAttribute(this.name,a??"")}},Ma=class extends V{constructor(){super(...arguments),this.type=3}j(a){this.element[this.name]=a===L?void 0:a}},La=class extends V{constructor(){super(...arguments),this.type=4}j(a){this.element.toggleAttribute(this.name,!!a&&a!==L)}},Ea=class extends V{constructor(a,r,t,n,i){super(a,r,t,n,i),this.type=5}_$AI(a,r=this){if((a=K(this,a,r,0)??L)===N)return;let t=this._$AH,n=a===L&&t!==L||a.capture!==t.capture||a.once!==t.once||a.passive!==t.passive,i=a!==L&&(t===L||n);n&&this.element.removeEventListener(this.name,this,t),i&&this.element.addEventListener(this.name,this,a),this._$AH=a}handleEvent(a){typeof this._$AH=="function"?this._$AH.call(this.options?.host??this.element,a):this._$AH.handleEvent(a)}},Ca=class{constructor(a,r,t){this.element=a,this.type=6,this._$AN=void 0,this._$AM=r,this.options=t}get _$AU(){return this._$AM._$AU}_$AI(a){K(this,a)}},it={M:Fa,P,A:Da,C:1,L:we,R:wa,D:ke,V:K,I:X,H:V,N:La,U:Ea,B:Ma,F:Ca},dr=Na.litHtmlPolyfillSupport;dr?.(da,X),(Na.litHtmlVersions??=[]).push("3.3.3");var Me=(e,a,r)=>{let t=r?.renderBefore??a,n=t._$litPart$;if(n===void 0){let i=r?.renderBefore??null;t._$litPart$=n=new X(a.insertBefore(oa(),i),i,void 0,r??{})}return n._$AI(e),n};var Ua=globalThis,W=class extends O{constructor(){super(...arguments),this.renderOptions={host:this},this._$Do=void 0}createRenderRoot(){let a=super.createRenderRoot();return this.renderOptions.renderBefore??=a.firstChild,a}update(a){let r=this.render();this.hasUpdated||(this.renderOptions.isConnected=this.isConnected),super.update(a),this._$Do=Me(r,this.renderRoot,this.renderOptions)}connectedCallback(){super.connectedCallback(),this._$Do?.setConnected(!0)}disconnectedCallback(){super.disconnectedCallback(),this._$Do?.setConnected(!1)}render(){return N}};W._$litElement$=!0,W.finalized=!0,Ua.litElementHydrateSupport?.({LitElement:W});var fr=Ua.litElementPolyfillSupport;fr?.({LitElement:W});(Ua.litElementVersions??=[]).push("4.2.2");var Le={ATTRIBUTE:1,CHILD:2,PROPERTY:3,BOOLEAN_ATTRIBUTE:4,EVENT:5,ELEMENT:6},Ee=e=>(...a)=>({_$litDirective$:e,values:a}),$a=class{constructor(a){}get _$AU(){return this._$AM._$AU}_$AT(a,r,t){this._$Ct=a,this._$AM=r,this._$Ci=t}_$AS(a,r){return this.update(a,r)}update(a,r){return this.render(...r)}};var fa=class extends $a{constructor(a){if(super(a),this.it=L,a.type!==Le.CHILD)throw Error(this.constructor.directiveName+"() can only be used in child bindings")}render(a){if(a===L||a==null)return this._t=void 0,this.it=a;if(a===N)return a;if(typeof a!="string")throw Error(this.constructor.directiveName+"() called with a non-string value");if(a===this.it)return this._t;this.it=a;let r=[a];return r.raw=r,this._t={_$litType$:this.constructor.resultType,strings:r,values:[]}}};fa.directiveName="unsafeHTML",fa.resultType=1;var yt=Ee(fa);var gr=e=>{let a=Array.from({length:24},()=>({w:0,h:0,s:0,l:0})),r={w:0,l:0};for(let i=0;i+3<e.length;i+=4){if(e[i+3]<128)continue;let c=Aa(e[i],e[i+1],e[i+2]);if(c.l<.08||c.l>.94||c.s<.15){r={w:r.w+1,l:r.l+c.l};continue}let s=c.s*(1-Math.abs(c.l-.5)),o=a[Math.floor(c.h/15)%24];o.w+=s,o.h+=c.h*s,o.s+=c.s*s,o.l+=c.l*s}let t=[];for(let i of a.filter(c=>c.w>0).sort((c,s)=>s.w-c.w)){let c={h:i.h/i.w,s:i.s/i.w,l:i.l/i.w};if(!t.some(s=>Math.min(Math.abs(s.h-c.h),360-Math.abs(s.h-c.h))<28)&&(t.push(c),t.length===3))break}if(!t.length)return r.w?[0,1,2].map(()=>({h:0,s:0,l:r.l/r.w})):[];let n=t[0].h>=20&&t[0].h<=80?-25:25;for(;t.length<3;)t.push({...t[0],h:(t[0].h+n*t.length+360)%360});return t},Aa=(e,a,r)=>{e/=255,a/=255,r/=255;let t=Math.max(e,a,r),n=Math.min(e,a,r),i=(t+n)/2;if(t===n)return{h:0,s:0,l:i};let c=t-n,s=i>.5?c/(2-t-n):c/(t+n);return{h:(t===e?(a-r)/c+(a<r?6:0):t===a?(r-e)/c+2:(e-a)/c+4)*60,s,l:i}},Sa=(e,a,r,t=1)=>`hsl(${Math.round(e.h)} ${Math.round(Math.min(e.s,a)*100)}% ${Math.round(r*100)}% / ${t})`,Ce=(e,a)=>{let[r,t,n]=e,i=a==="dark";return{"cover-tint":Sa(r,.5,i?.5:.6,i?.1:.12),"cover-1":Sa(r,.8,i?.45:.68,i?.42:.5),"cover-2":Sa(t,.8,i?.42:.7,i?.36:.45),"cover-3":Sa(n,.8,i?.4:.72,i?.32:.42)}},Mt=()=>{let e=[["--af-accent","#d6a865"],["--af-bg","#0a0d0b"],["--af-cover-tint","transparent"],["--af-cover-1","transparent"],["--af-cover-2","transparent"],["--af-cover-3","transparent"]];for(let[a,r]of e)try{CSS.registerProperty({name:a,syntax:"<color>",inherits:!0,initialValue:r})}catch{}},_a=e=>{let a=r=>{let t=(r+e.h/30)%12,n=e.l-e.s*Math.min(e.l,1-e.l)*Math.max(-1,Math.min(t-3,9-t,1));return Math.round(n*255).toString(16).padStart(2,"0")};return`#${a(0)}${a(8)}${a(4)}`},$e=(e,a,r)=>new Promise(t=>{let n=new Image;/^https?:/.test(e)&&!e.startsWith(location.origin)&&(n.crossOrigin="anonymous"),n.onload=()=>{try{let i=document.createElement("canvas");i.width=a,i.height=r;let c=i.getContext("2d",{willReadFrequently:!0});if(!c)return t(null);c.drawImage(n,0,0,a,r),t({data:c.getImageData(0,0,a,r).data,aspect:n.naturalWidth/n.naturalHeight||1})}catch{t(null)}},n.onerror=()=>t(null),n.src=e}),Lt=e=>$e(e,48,48).then(a=>{let r=a?gr(a.data):[];return r.length?r:null});var J=new Map,Ba=new Map,Et=e=>{let a=J.get(e);if(!a){if(J.size>=24){let r=J.keys().next().value;J.delete(r),Ba.delete(r)}a=$e(e,32,32).then(r=>{let t=r&&{data:Float32Array.from({length:1024},(n,i)=>(.2126*r.data[i*4]+.7152*r.data[i*4+1]+.0722*r.data[i*4+2])/255),w:32,h:32,aspect:r.aspect};return J.has(e)&&Ba.set(e,t),t}),J.set(e,a)}return a},Ct=e=>Ba.get(e),$t=(e,a,r)=>{let t=Math.min(1,a/e.aspect),n=Math.min(1,e.aspect/a),i=(o,d,l)=>Math.max(0,Math.min(l,Math.round(((1-d)/2+o*d)*l))),c=r.map(o=>{let[d,l,f,g]=[i(o.x,t,e.w),i(o.x+o.w,t,e.w),i(o.y,n,e.h),i(o.y+o.h,n,e.h)],p=0,b=0,v=0,h=0;for(let M=f;M<g;M++)for(let A=d;A<l;A++){let D=M*e.w+A,R=e.data[D];p++,b+=R,v+=R*R,A+1<l&&(h+=Math.abs(e.data[D+1]-R)),M+1<g&&(h+=Math.abs(e.data[D+e.w]-R))}if(!p)return 1/0;let $=b/p;return Math.sqrt(Math.max(0,v/p-$*$))+2*h/p+.15*$}),s=0;return c.forEach((o,d)=>o<c[s]&&(s=d)),s&&c[s]<c[0]*.85?s:0};var Se=z`
  .sc {
    overflow: visible;
  }
  :host(:not([lively])) :is(.sc, .sc *) {
    animation: none !important;
    transition: none !important;
  }
  @media (prefers-reduced-motion: reduce) {
    .sc,
    .sc * {
      animation: none !important;
      transition: none !important;
    }
  }
  .sc {
    --sc-in: calc(var(--af-motion-wait, 0s) + 0.35s);
  }

  /* Abreißkalender: das Blatt von gestern löst sich, darunter steht heute */
  .sc-cal text {
    fill: currentColor;
    stroke: none;
    font-size: 8.4px;
    font-weight: 600;
    letter-spacing: 0;
    text-anchor: middle;
  }
  .sc-cal .sc-day {
    animation: sc-show 0.5s ease calc(var(--sc-in) + 0.35s) backwards;
  }
  .sc-cal .sc-leaf {
    opacity: 0;
    transform-origin: 5px 10px;
    animation: sc-tear 1.5s cubic-bezier(0.5, 0, 0.7, 0.6) calc(var(--sc-in) + var(--leaf, 0) * 0.55s) backwards;
  }
  .sc-cal .sc-leaf path {
    fill: color-mix(in srgb, currentColor 16%, transparent);
  }
  .sc-cal .sc-fold {
    fill: color-mix(in srgb, currentColor 45%, transparent);
    stroke-width: 1;
    transform-origin: 20.5px 20.5px;
    animation: sc-curl 4.5s ease-in-out infinite;
  }

  /* Mülltonne: Deckel klappt auf; am Abend vorher rollt sie an den Straßenrand */
  .sc-lid {
    transform-origin: 20px 6.8px;
  }
  .sc-open-lid .sc-lid {
    animation: sc-lid 9s ease-in-out calc(var(--sc-in) + 0.5s) infinite;
  }
  .sc-roll .sc-lid {
    animation-delay: calc(var(--sc-in) + 2.6s);
  }
  .sc-roll .sc-bin {
    transform-origin: 12px 22px;
    animation: sc-roll 2.4s cubic-bezier(0.2, 0.7, 0.3, 1) var(--sc-in) backwards;
  }
  .sc-curb {
    fill: none;
    stroke: currentColor;
    stroke-width: 1;
    stroke-linecap: round;
    opacity: 0.45;
  }

  /* Thermometer, Tropfen, Batterie */
  .sc-merc {
    fill: currentColor;
    stroke: none;
    transform-origin: 12px 18px;
    transform: scaleY(var(--l, 0.5));
    transition: transform 1.4s ease;
    animation: sc-rise 1.6s cubic-bezier(0.22, 0.8, 0.24, 1) var(--sc-in) backwards;
  }
  .sc-bulb {
    fill: currentColor;
    stroke: none;
  }
  .sc-damp > path {
    fill: color-mix(in srgb, currentColor 28%, transparent);
  }
  .sc-drip {
    fill: currentColor;
    stroke: none;
    opacity: 0;
    animation: sc-drip 3.4s ease-in infinite;
  }
  .sc-level {
    transition: transform 1.4s ease;
  }
  .sc-wave {
    fill: currentColor;
    stroke: none;
    opacity: 0.75;
    animation: sc-wave 3.2s linear infinite;
  }
  .sc-low {
    animation: sc-pulse 2s ease-in-out infinite;
  }

  /* Tür, Fenster, Schloss */
  .sc-wing {
    transition: transform 0.9s cubic-bezier(0.4, 0, 0.3, 1);
  }
  .sc-door .sc-wing {
    transform-origin: 6px 12px;
  }
  .sc-window .sc-wing {
    transform-origin: 19px 12px;
  }
  .sc-open .sc-wing {
    fill: color-mix(in srgb, currentColor 16%, transparent);
    animation: sc-unfold 1.1s cubic-bezier(0.3, 0, 0.3, 1) var(--sc-in) backwards;
  }
  .sc-door.sc-open .sc-wing {
    transform: skewY(9deg) scaleX(0.62);
  }
  .sc-window.sc-open .sc-wing {
    transform: skewY(-12deg) scaleX(0.6);
  }
  .sc-lock .sc-bow {
    transform-origin: 8px 10.5px;
    transition: transform 0.45s cubic-bezier(0.3, 1.9, 0.5, 1);
  }
  .sc-lock.sc-open .sc-bow {
    transform: translateY(-1px) rotate(-22deg);
  }

  /* Haken zeichnet sich */
  .sc-check :is(path, circle) {
    stroke-dasharray: 1;
    animation: sc-draw 0.7s ease-out var(--sc-in) backwards;
  }
  .sc-check path {
    animation-delay: calc(var(--sc-in) + 0.45s);
    animation-duration: 0.4s;
  }
  .sc-check.sc-now :is(path, circle) {
    animation-delay: 0s;
  }

  /* Münze, Balken, Schallplatte */
  .sc-coin {
    animation: sc-coin 5s ease-in-out infinite;
  }
  .sc-bars rect {
    fill: currentColor;
    stroke: none;
    transform-origin: 0 20px;
    animation: sc-bar 1.1s ease-in-out infinite alternate;
  }
  .sc-bars rect:nth-child(2) {
    animation-duration: 0.8s;
    animation-delay: -0.5s;
  }
  .sc-bars rect:nth-child(3) {
    animation-duration: 1.35s;
    animation-delay: -0.9s;
  }
  .sc-bars rect:nth-child(4) {
    animation-duration: 0.95s;
    animation-delay: -0.2s;
  }
  .sc-bars.sc-paused rect {
    animation: none;
    transform: scaleY(0.3);
  }
  .sc-disc {
    transform-origin: 50px 50px;
    animation: sc-turn 5s linear infinite;
  }
  .sc-paused .sc-disc {
    animation: none;
  }

  /* Auto mit Akku in der Karosserie */
  .sc-auto {
    --sc-paint: var(--af-accent);
    --sc-charge: #4fd681;
    filter: var(--af-bin-filter, var(--af-night-dim, none));
    fill: none;
    stroke-linecap: round;
    stroke-linejoin: round;
  }
  .sc-auto .sc-paint {
    fill: var(--sc-paint);
  }
  .sc-auto :is(.sc-post, .sc-plug) {
    fill: color-mix(in srgb, var(--af-ink) 78%, var(--af-bg));
  }
  .sc-auto .sc-screen {
    fill: #101316;
  }
  .sc-auto .sc-cell {
    fill: color-mix(in srgb, var(--sc-charge) 55%, #101316);
    transform-origin: 0 312px;
    transform: scaleY(var(--l, 0));
    transition: transform 1.4s ease;
  }
  .sc-auto .sc-bolt {
    fill: #fff;
  }
  .sc-auto .sc-cable {
    stroke: color-mix(in srgb, var(--af-ink) 78%, var(--af-bg));
    stroke-width: 11;
  }
  .sc-auto .sc-flow {
    stroke: var(--sc-charge);
    stroke-width: 12;
    stroke-dasharray: 0.1 28;
    animation: sc-current 0.9s linear infinite;
  }
  .sc-auto .sc-spoke {
    transform-box: fill-box;
    transform-origin: 50% 50%;
  }
  .sc-auto.sc-go .sc-spoke {
    animation: sc-turn 0.9s linear infinite;
  }
  .sc-go > :is(img, af-turntable),
  .sc-auto.sc-go .sc-shell {
    animation: sc-ride 1.6s ease-in-out infinite;
  }
  .sc-auto .sc-speed {
    stroke: var(--af-ink-3);
    stroke-width: 7;
    stroke-dasharray: 60 50;
    animation: sc-road 0.6s linear infinite;
  }
  .sc-auto .sc-air {
    stroke: var(--af-alert);
    stroke-width: 9;
  }
  .sc-auto .sc-air.sc-cool {
    stroke: var(--af-cold);
  }
  .sc-auto .sc-air path {
    animation: dv-rise 2.6s ease-in-out infinite;
  }
  .sc-auto .sc-air path:nth-child(2) {
    animation-delay: 0.6s;
  }
  .sc-auto .sc-air path:nth-child(3) {
    animation-delay: 1.2s;
  }
  .sc-auto .sc-flap {
    animation: sc-show 0.9s ease var(--sc-in) backwards;
  }

  /* Geräte: bewegen sich nur, solange sie laufen (.sc-on) */
  .sc-dev :is(.dv-rise, .dv-fall, .dv-rays) {
    opacity: 0;
  }
  .sc-dev .dv-turn,
  .sc-dev .dv-turn2,
  .sc-dev .dv-swing {
    transform-origin: 12px 12px;
  }
  .sc-dev .dv-turn2 {
    transform-origin: 12px 14px;
  }
  .sc-on :is(.dv-rise, .dv-fall, .dv-rays) {
    opacity: 1;
  }
  .sc-on :is(.dv-glow, .dv-flame:first-child path) {
    fill: color-mix(in srgb, currentColor 24%, transparent);
  }
  .sc-on .dv-turn {
    animation: sc-turn calc(2.4s * var(--sc-t, 1)) linear infinite;
  }
  .sc-on .dv-turn2 {
    animation: sc-turn calc(3.4s * var(--sc-t, 1)) linear infinite;
  }
  .sc-on .dv-rise {
    animation: dv-rise 2.7s ease-in-out infinite;
  }
  .sc-on .dv-fall {
    animation: dv-fall 1.5s ease-in infinite;
  }
  .sc-on .dv-blink {
    animation: sc-twinkle 2.6s ease-in-out infinite;
  }
  .sc-on .dv-flicker {
    animation: dv-flicker 4.2s linear infinite;
  }
  .sc-on .dv-flame {
    transform-origin: 12px 20px;
    animation: sc-flicker 1.5s ease-in-out infinite;
  }
  .sc-on .dv-swing {
    animation: dv-swing 1.8s ease-in-out infinite;
  }
  .sc-on .dv-wave {
    animation: sc-sea 2.6s ease-in-out infinite alternate;
  }
  .sc-on .dv-ring {
    transform-origin: 12px 5px;
    animation: dv-ring 2.2s ease-in-out infinite;
  }
  .sc-on .dv-drive {
    animation: dv-drive 5s ease-in-out infinite;
  }
  .sc-on .d2 {
    animation-delay: 0.6s;
  }
  .sc-on .d3 {
    animation-delay: 1.2s;
  }

  /* Rollladen, Garagentor: der Behang steht auf der echten Position */
  .sc-slats {
    transition: transform 1.6s ease;
  }

  /* Photovoltaik: Strahlen und Glanz auf den Modulen, schneller bei mehr Leistung */
  .sc-pv .sc-rays,
  .sc-pv .sc-gleam {
    opacity: 0;
  }
  .sc-pv.sc-on .sc-rays {
    opacity: 1;
    animation: sc-twinkle calc(3s * var(--sc-t, 1)) ease-in-out infinite;
  }
  .sc-pv.sc-on .sc-gleam {
    animation: sc-gleam calc(4s * var(--sc-t, 1)) ease-in-out infinite;
  }
  .sc-house {
    fill: none;
    stroke: currentColor;
    stroke-width: 2;
    stroke-linecap: round;
    stroke-linejoin: round;
  }
  .sc-house .sc-sun {
    fill: var(--af-sun, #f2b441);
    stroke: none;
  }
  .sc-house .sc-corona {
    stroke: var(--af-sun, #f2b441);
    transform-box: fill-box;
    transform-origin: 50% 50%;
    animation: sc-turn 40s linear infinite;
  }
  .sc-house .sc-beam,
  .sc-house .sc-current {
    stroke: var(--af-sun, #f2b441);
    stroke-width: 3;
    stroke-dasharray: 0.1 8;
    animation: sc-beam calc(1.6s * var(--sc-t, 1)) linear infinite;
  }
  .sc-house .sc-panel {
    fill: color-mix(in srgb, var(--af-cold, #4c7fb5) 45%, transparent);
    stroke-width: 1.4;
  }
  .sc-house .sc-gleam {
    fill: #fff;
    stroke: none;
  }
  .sc-house .sc-lamp {
    fill: color-mix(in srgb, var(--af-sun, #f2b441) 55%, transparent);
  }
  .sc-house .sc-store {
    fill: var(--af-good);
    stroke: none;
  }

  /* 3D-Drucker */
  .sc-print {
    fill: none;
    stroke: currentColor;
    stroke-width: 2.4;
    stroke-linecap: round;
    stroke-linejoin: round;
  }
  .sc-print .sc-ghost {
    opacity: 0.35;
    stroke-width: 1.4;
    stroke-dasharray: 2 4;
  }
  .sc-print .sc-part {
    fill: var(--af-accent);
    stroke: none;
  }
  .sc-print .sc-gantry {
    transition: transform 2s ease;
  }
  .sc-print.sc-run .sc-head {
    animation: sc-head 2.8s ease-in-out infinite alternate;
  }
  .sc-print .sc-headbox {
    fill: currentColor;
  }

  /* Saugroboter: Bahn mit Staub davor und sauberer Spur dahinter */
  :host([bare]) :is(.sc-lane, .sc-road) {
    display: none;
  }
  .sc-lane {
    position: relative;
    height: 1.2em;
    margin-top: 5px;
  }
  .sc-lane .sc-dust {
    position: absolute;
    inset: 0 0 0 calc(var(--p, 0) * 1%);
    opacity: 0.4;
    background:
      radial-gradient(circle, currentColor 1.1px, transparent 1.7px) 3px 2px / 19px 11px,
      radial-gradient(circle, currentColor 0.8px, transparent 1.4px) 11px 8px / 13px 14px;
    transition: left 1.4s linear;
  }
  .sc-lane .sc-clean {
    position: absolute;
    inset: 0 auto 0 0;
    width: calc(var(--p, 0) * 1%);
    border-radius: 0.4em;
    background: var(--af-accent);
    opacity: 0.22;
    transition: width 1.4s linear;
  }
  .sc-lane .sc-bot {
    position: absolute;
    top: 0;
    left: calc(var(--p, 0) * 1% - var(--p, 0) * 0.012em);
    width: 1.2em;
    height: 1.2em;
    transition: left 1.4s linear;
  }
  .sc-lane .sc-bot svg {
    display: block;
    width: 100%;
    height: 100%;
    color: var(--af-accent);
    animation: sc-scrub 2.8s ease-in-out infinite;
  }
  /* Rasen statt Staub */
  .sc-lane.sc-lawn {
    color: var(--af-good);
  }
  .sc-lane.sc-lawn .sc-dust {
    opacity: 0.75;
    background: repeating-linear-gradient(100deg, currentColor 0 1.5px, transparent 1.5px 6px) 0 100% / 100% 55% no-repeat;
  }
  .sc-lane.sc-lawn .sc-clean {
    background: linear-gradient(currentColor, currentColor) 0 100% / 100% 20% no-repeat;
    opacity: 0.6;
  }
  .sc-lane.sc-lawn .sc-bot svg {
    color: var(--af-ink);
    animation: none;
  }
  .sc-lane.sc-free .sc-bot {
    left: 0;
    animation: sc-lap 14s ease-in-out infinite;
  }
  .sc-zz {
    position: absolute;
    right: -0.1em;
    top: -0.5em;
    font-size: 17px;
    line-height: 1;
    color: var(--af-ink-2);
    pointer-events: none;
  }
  .sc-zz i {
    position: absolute;
    font-style: normal;
    animation: sc-zz 4.4s ease-in-out infinite;
  }
  .sc-zz i + i {
    left: 0.6em;
    top: -0.5em;
    font-size: 0.75em;
    animation-delay: 1.1s;
  }

  /* Pendeln: Auto auf der Linie unter der Strecke */
  .sc-road {
    position: absolute;
    inset: auto 0 0 0;
    height: 15px;
    border-bottom: 1px solid var(--af-line);
    overflow: hidden;
    container-type: inline-size;
    color: var(--af-ink-2);
    pointer-events: none;
  }
  .sc-road svg {
    position: absolute;
    left: 0;
    bottom: 0;
    width: 32px;
    height: 14px;
    fill: currentColor;
    transform: translateX(45cqw);
    animation: sc-drive var(--sc-t, 10s) linear infinite;
  }
  .sc-road.sc-jam {
    color: var(--af-alert);
  }
  .sc-road.sc-jam svg {
    animation-name: sc-crawl;
  }
  .sc-road svg:nth-child(2) {
    left: 40px;
  }
  .sc-road svg:nth-child(3) {
    left: 80px;
  }

  /* Piktogramme im Countdown – je näher der Tag, desto kürzer --sc-t */
  .sc-pic .sc-all {
    transform-origin: 24px 24px;
  }
  .sc-tree .t1,
  .sc-tree .t2 {
    stroke-width: 3.4;
    animation: sc-twinkle calc(1.8s * var(--sc-t, 1)) ease-in-out infinite;
  }
  .sc-tree .t2 {
    animation-delay: calc(-0.9s * var(--sc-t, 1));
  }
  .sc-cake .a {
    transform-box: fill-box;
    transform-origin: 50% 100%;
    animation: sc-flicker calc(1.1s * var(--sc-t, 1)) ease-in-out infinite;
  }
  :is(.sc-candle, .sc-lantern, .sc-menorah, .sc-wreath1, .sc-wreath2, .sc-wreath3, .sc-wreath4, .sc-rocket) .a {
    transform-box: fill-box;
    transform-origin: 50% 100%;
    animation: sc-flicker calc(1.1s * var(--sc-t, 1)) ease-in-out infinite;
  }
  .sc-party .c {
    stroke-width: 3.2;
    animation: sc-confetti calc(2.6s * var(--sc-t, 1)) ease-in infinite;
  }
  .sc-beach .w {
    animation: sc-sea calc(3s * var(--sc-t, 1)) ease-in-out infinite alternate;
  }
  .sc-sun .a {
    transform-origin: 24px 24px;
    animation: sc-turn calc(22s * var(--sc-t, 1)) linear infinite;
  }
  :is(.sc-plane, .sc-dove, .sc-bee, .sc-fish, .sc-turtle, .sc-balloons, .sc-rocket) .sc-all {
    animation: sc-fly calc(4s * var(--sc-t, 1)) ease-in-out infinite;
  }
  .sc-heart .sc-all {
    animation: sc-heart calc(1.7s * var(--sc-t, 1)) ease-in-out infinite;
  }
  .sc-ball .sc-all {
    animation: sc-bounce calc(1.5s * var(--sc-t, 1)) cubic-bezier(0.3, 0, 0.6, 1) infinite alternate;
  }
  :is(.sc-egg, .sc-baby, .sc-music, .sc-suitcase, .sc-gift, .sc-ticket, .sc-flower, .sc-flag, .sc-poppy, .sc-clover, .sc-leaf, .sc-mask, .sc-hand, .sc-cat, .sc-paw, .sc-bin, .sc-pirate, .sc-boot, .sc-bouquet, .sc-wheat, .sc-beer, .sc-cone, .sc-medal, .sc-letter, .sc-maypole) .sc-all {
    transform-origin: 24px 42px;
    animation: sc-rock calc(3.4s * var(--sc-t, 1)) ease-in-out infinite;
  }
  :is(.sc-train, .sc-car, .sc-bike, .sc-wagon) .sc-all {
    animation: sc-rattle calc(1.2s * var(--sc-t, 1)) ease-in-out infinite;
  }
  .sc-school .a {
    transform-origin: 44px 19px;
    animation: sc-swing calc(2.6s * var(--sc-t, 1)) ease-in-out infinite;
  }
  :is(.sc-pumpkin, .sc-home, .sc-tent, .sc-rings, .sc-calendar, .sc-mountain, .sc-star, .sc-drop, .sc-book, .sc-globe, .sc-camera, .sc-coffee, .sc-pasta, .sc-fireworks, .sc-crown, .sc-berlin, .sc-crescent, .sc-doctor, .sc-flask) .a {
    animation: sc-twinkle calc(2.6s * var(--sc-t, 1)) ease-in-out infinite;
  }

  /* Zählwerk: jede geänderte Ziffer rollt (AfWidget.roll) */
  .reel .rd {
    position: relative;
    display: inline-block;
    clip-path: inset(-0.04em -0.05em);
  }
  .reel .rd > i {
    visibility: hidden;
    font-style: inherit;
  }
  .reel .rd > span {
    position: absolute;
    left: 0;
    top: 0;
  }
  .reel .rd > span > i {
    display: block;
    font-style: inherit;
  }

  @keyframes dv-rise { 0% { opacity: 0; transform: translateY(2.5px); } 45% { opacity: 1; } 100% { opacity: 0; transform: translateY(-2.5px); } }
  @keyframes dv-fall { 0% { opacity: 0; transform: translateY(-1.5px); } 35% { opacity: 1; } 100% { opacity: 0; transform: translateY(4px); } }
  @keyframes dv-flicker { 0%, 100% { opacity: 1; } 12% { opacity: 0.6; } 20% { opacity: 0.95; } 47% { opacity: 0.7; } 53% { opacity: 1; } 78% { opacity: 0.8; } }
  @keyframes dv-swing { 0%, 100% { transform: scaleX(1); } 50% { transform: scaleX(0.25); } }
  @keyframes dv-ring { 0%, 50%, 100% { transform: none; } 6%, 22%, 38% { transform: rotate(13deg); } 14%, 30% { transform: rotate(-13deg); } 45% { transform: rotate(-4deg); } }
  @keyframes dv-drive { 0%, 100% { transform: translateX(-1.8px); } 50% { transform: translateX(1.8px); } }
  @keyframes sc-gleam { 0%, 20% { opacity: 0; transform: translateX(0); } 45% { opacity: 0.55; } 75%, 100% { opacity: 0; transform: translateX(var(--sc-way, 14px)); } }
  @keyframes sc-beam { to { stroke-dashoffset: -8.1; } }
  @keyframes sc-ride { 0%, 100% { transform: none; } 50% { transform: translateY(-2.5px); } }
  @keyframes sc-current { to { stroke-dashoffset: -28.1; } }
  @keyframes sc-road { to { stroke-dashoffset: 110; } }
  @keyframes sc-show { from { opacity: 0; } }
  @keyframes sc-show { from { opacity: 0; } }
  @keyframes sc-tear {
    0% { opacity: 1; transform: none; }
    30% { opacity: 1; transform: rotate(9deg); }
    100% { opacity: 0; transform: translate(3px, 9px) rotate(34deg); }
  }
  @keyframes sc-curl { 0%, 40%, 100% { transform: none; } 50% { transform: scale(calc(1 + 0.7 * var(--curl, 1))); } 60% { transform: scale(calc(1 + 0.1 * var(--curl, 1))); } 72% { transform: scale(calc(1 + 0.5 * var(--curl, 1))); } }
  @keyframes sc-lid { 0%, 14%, 100% { transform: none; } 4%, 9% { transform: rotate(30deg); } 12% { transform: rotate(-2deg); } }
  @keyframes sc-roll { from { opacity: 0; transform: translateX(-20px) rotate(-14deg); } 25% { opacity: 1; } 70% { transform: translateX(0) rotate(-12deg); } 88% { transform: rotate(3deg); } }
  @keyframes sc-rise { from { transform: scaleY(0); } }
  @keyframes sc-drip { 0% { opacity: 0; transform: translateY(-3px) scale(0.4); } 25% { opacity: 1; transform: none; } 70%, 100% { opacity: 0; transform: translateY(7px); } }
  @keyframes sc-wave { to { transform: translateX(7px); } }
  @keyframes sc-pulse { 50% { opacity: 0.35; } }
  @keyframes sc-unfold { from { transform: none; } }
  @keyframes sc-draw { from { stroke-dashoffset: 1; } }
  @keyframes sc-coin { 0%, 50%, 100% { transform: none; } 62.5%, 87.5% { transform: scaleX(0.08); } 75% { transform: none; } }
  @keyframes sc-bar { from { transform: scaleY(0.25); } to { transform: scaleY(1); } }
  @keyframes sc-turn { to { transform: rotate(360deg); } }
  @keyframes sc-head { from { transform: translateX(-13px); } to { transform: translateX(13px); } }
  @keyframes sc-scrub { 0%, 100% { transform: translateX(-3px) rotate(-16deg); } 50% { transform: translateX(3px) rotate(16deg); } }
  @keyframes sc-lap { 0%, 100% { left: 0; } 50% { left: calc(100% - 1.2em); } }
  @keyframes sc-zz { 0% { opacity: 0; transform: translate(-3px, 5px); } 35%, 60% { opacity: 1; } 100% { opacity: 0; transform: translate(4px, -9px); } }
  @keyframes sc-drive { from { transform: translateX(-40px); } to { transform: translateX(100cqw); } }
  @keyframes sc-crawl {
    0% { transform: translateX(-120px); }
    18%, 26% { transform: translateX(22cqw); }
    44%, 54% { transform: translateX(46cqw); }
    72%, 80% { transform: translateX(72cqw); }
    100% { transform: translateX(100cqw); }
  }
  @keyframes sc-twinkle { 50% { opacity: 0.25; } }
  @keyframes sc-flicker { 0%, 100% { transform: none; } 25% { transform: scale(0.85, 1.18) skewX(5deg); } 55% { transform: scale(1.1, 0.86) skewX(-6deg); } 80% { transform: scale(0.95, 1.1); } }
  @keyframes sc-confetti { 0% { opacity: 0; transform: translateY(-7px); } 25% { opacity: 1; } 75% { opacity: 1; } 100% { opacity: 0; transform: translateY(13px); } }
  @keyframes sc-sea { from { transform: translateX(-2.5px); } to { transform: translateX(2.5px); } }
  @keyframes sc-fly { 0%, 100% { transform: translate(-1.5px, 1.5px); } 50% { transform: translate(2px, -2.5px) rotate(3deg); } }
  @keyframes sc-heart { 0%, 40%, 100% { transform: none; } 12% { transform: scale(1.09); } 22% { transform: none; } 30% { transform: scale(1.05); } }
  @keyframes sc-bounce { from { transform: translateY(2px); } to { transform: translateY(-5px) rotate(24deg); } }
  @keyframes sc-rock { 0%, 55%, 100% { transform: none; } 10%, 30% { transform: rotate(-5deg); } 20%, 40% { transform: rotate(5deg); } }
  @keyframes sc-rattle { 0%, 100% { transform: none; } 30% { transform: translate(0.7px, -0.8px); } 65% { transform: translate(-0.7px, 0.3px); } }
  @keyframes sc-swing { 0%, 100% { transform: rotate(-9deg); } 50% { transform: rotate(9deg); } }
`;var aa=([e,a,r])=>{let t=n=>(n/=255)<=.03928?n/12.92:((n+.055)/1.055)**2.4;return .2126*t(e)+.7152*t(a)+.0722*t(r)},Ae=/(#|%23)([0-9a-f]{8}|[0-9a-f]{6}|[0-9a-f]{3,4})(?![0-9a-z])|rgba?\(\s*(\d+)[\s,]+(\d+)[\s,]+(\d+)\s*([,/][^)]*)?\)/gi,br=e=>e.length<6?[...e].map(a=>a+a).join(""):e,Ia=e=>[0,2,4].map(a=>parseInt(br(e).slice(a,a+2),16)),Ta=e=>(Math.max(...e)-Math.min(...e))/255,_e=.03,Q=e=>[...e.matchAll(Ae)].map(a=>a[2]?Ia(a[2]):[a[3],a[4],a[5]].map(Number)),H=(e,a=_e)=>!!e&&Q(e).some(r=>Ta(r)>=a),C=e=>{let a=Q(e)[0];return a&&Aa(...a)},Ga=(e,a,r=e.h)=>{let t=Math.max(0,Math.min(1,(.45-a)/.2));if(!t||e.h<20||e.h>145)return e;let n=e.h<62||e.h<92&&r>=20&&r<62?20+(e.h-20)*.19:138+(e.h-62)*.084;return{...e,h:e.h+(n-e.h)*t,s:e.s*(1-.35*t*Math.sin(Math.PI*(e.h-20)/125))}},ga=(e,a,r)=>{let[t,n,i]=[0,1,[0,0,0]];for(let c=0;c<12;c++){let s=(t+n)/2;i=Ia(_a({h:e,s:a,l:s}).slice(1)),aa(i)<r?t=s:n=s}return i},ba=e=>e.map(a=>a.toString(16).padStart(2,"0")).join(""),Z=(e,a)=>(a-e+540)%360-180,Te=(e,a)=>{let r=new Map((a.swap??[]).flatMap(([s,o])=>{let[d,l]=[s&&Q(s)[0],o&&Q(o)[0]];return d&&l?[[d.join(),l]]:[]})),t=a.map.flatMap(([s,o])=>o&&H(s)?[{from:C(s),to:o}]:[]),n=[...a.more],i=s=>{let o=r.get(s.join());if(o)return o;if(Ta(s)<_e)return s;let d=Aa(...s),l=t.map(M=>({f:M,d:Math.abs(Z(M.from.h,d.h))})).sort((M,A)=>M.d-A.d)[0],f=l?.f;if((!f||l.d>=45)&&n.length&&t.push(f={from:d,to:n.shift()}),!f)return s;let g=aa(s),p=a.light?a.light(g):g,b={h:(f.to.h+Z(f.from.h,d.h)*.4+360)%360,s:Math.min(1,d.s*Math.min(1.35,f.to.s/(f.from.s||1)),f.to.s*1.15),l:0},{h:v,s:h}=a.deep===void 0?b:Ga(b,p,a.deep),$=Ta(s)*1.2;for(;h>.02&&Ta(ga(v,h,p))>$;)h*=.92;return ga(v,h,p)},c=s=>s.replace(Ae,(o,d,l,f,g,p,b)=>d?`${d}${ba(i(Ia(l)))}${l.length===8?l.slice(6):l.length===4?l[3]+l[3]:""}`:`rgb${b?"a":""}(${i([f,g,p].map(Number)).join(", ")}${b??""})`);return Object.fromEntries(Object.entries(e).map(([s,o])=>[s,c(String(o))]))};var pr=`url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 200 200'%3E%3Cpath d='M128 10C82-6 28 18 10 66c-20 54 6 108 56 124 50 17 104-8 122-56 14-38 4-78-24-102-2-2-5 1-3 3 23 25 30 60 17 93-17 44-65 65-109 50C25 163 5 115 22 70 38 28 84 5 127 15c4 1 5-4 1-5z'/%3E%3Cpath d='M134 13c10 3 19 8 27 15l-2 2c-8-6-16-11-26-14z' opacity='.45'/%3E%3C/svg%3E")`,je=u("fraunces"),S=u("inter"),m={lamp:"rgba(255, 238, 210, 0.075)","arc-1":"rgba(80, 170, 255, 0.17)","arc-2":"rgba(190, 150, 255, 0.11)","arc-3":"rgba(255, 140, 90, 0.14)",bg:"#0a0d0b","bg-art":"none",ink:"#ede7db","ink-2":"rgba(237, 231, 219, 0.66)","ink-3":"rgba(237, 231, 219, 0.4)",line:"rgba(237, 231, 219, 0.1)",surface:"rgba(237, 231, 219, 0.045)",accent:"#d6a865","accent-soft":"rgba(214, 168, 101, 0.14)",cold:"#9dbad6",alert:"#ef8b63",good:"#9cc5a1",panel:"rgba(18, 21, 19, 0.92)",chip:"rgba(10, 13, 11, 0.62)",shadow:"0 30px 80px rgba(0, 0, 0, 0.55)",veil:"rgba(6, 9, 7, 0.52)",colon:"inherit","colon-opacity":"0.55",mist:"rgba(255, 255, 255, 0.07)"},k={lamp:"rgba(255, 255, 255, 0.62)","arc-1":"rgba(70, 160, 255, 0.2)","arc-2":"rgba(255, 255, 255, 0.55)","arc-3":"rgba(255, 140, 80, 0.18)",bg:"#f2ede3","bg-art":"none",ink:"#1e1b16","ink-2":"rgba(30, 27, 22, 0.64)","ink-3":"rgba(30, 27, 22, 0.42)",line:"rgba(30, 27, 22, 0.11)",surface:"rgba(255, 255, 255, 0.55)",accent:"#9a7334","accent-soft":"rgba(154, 115, 52, 0.13)",cold:"#3d6a8f",alert:"#a94b29",good:"#4f8a5b",panel:"rgba(250, 247, 240, 0.95)",chip:"rgba(250, 247, 240, 0.8)",shadow:"0 30px 80px rgba(60, 45, 20, 0.16)",veil:"rgba(242, 237, 227, 0.55)",colon:"inherit","colon-opacity":"0.5",mist:"rgba(120, 100, 70, 0.07)"},x={display:je,sans:S,"clock-weight":"300","clock-track":"-0.02em"},ea={card:"transparent","card-tint":"transparent","card-border":"0 solid transparent","card-radius":"0px","card-pad":"26px 0 0"},y=(e,a,r)=>`radial-gradient(60% 70% at 12% 18%, ${e}, transparent 62%), radial-gradient(55% 65% at 88% 26%, ${a}, transparent 62%), radial-gradient(75% 70% at 58% 100%, ${r}, transparent 64%)`,Re='ui-monospace, "SF Mono", "Cascadia Mono", Menlo, Consolas, "Liberation Mono", monospace',ze={...m,bg:"#000000","bg-art":"none",ink:"#8c2616","ink-2":"rgba(140, 38, 22, 0.72)","ink-3":"rgba(140, 38, 22, 0.5)",lead:"#c23a22",line:"rgba(140, 38, 22, 0.2)",surface:"rgba(140, 38, 22, 0.05)",accent:"#a32d1a","accent-soft":"rgba(163, 45, 26, 0.12)",cold:"#6a2d45",good:"#8f4a18",alert:"#c03a20",card:"transparent","card-filter":"none","card-shadow":"none",panel:"rgba(10, 2, 1, 0.96)",chip:"rgba(0, 0, 0, 0.8)",shadow:"none",veil:"rgba(0, 0, 0, 0.6)",colon:"inherit","colon-opacity":"0.5",mist:"rgba(140, 38, 22, 0.05)"},Ue={display:u("newsreader"),"num-drop":"0.12em","clock-weight":"400","clock-track":"-0.02em"},F=(e,a,r,t)=>({id:e,name:a,hint:"",hidden:!0,shared:{...x,...Ue,"label-case":"none","label-track":"0.02em","label-weight":"600","label-color":"var(--af-accent-text)"},dark:{...m,panel:`color-mix(in srgb, ${r.bg} 97%, transparent)`,...r},light:{...k,...t}}),He={...x,display:S,"clock-weight":"500","clock-track":"-0.03em","card-radius":"24px","card-pad":"22px","label-case":"none","label-track":"0","label-weight":"600","label-color":"var(--af-ink-2)"},Oe={accent:"#00c3d0","accent-soft":"rgba(0, 195, 208, 0.16)",cold:"#3cd3fe",good:"#30d158",alert:"#ff4245"},Pe={accent:"#00808a","accent-soft":"rgba(0, 128, 138, 0.12)",cold:"#0a74b8",good:"#1d8a3c",alert:"#c9282b"},w=e=>({ink:`rgb(${e})`,"ink-2":`rgba(${e}, 0.72)`,"ink-3":`rgba(${e}, 0.48)`,line:`rgba(${e}, 0.12)`}),Ya=[F("saison-weihnachten","Weihnachten",{bg:"#0f1d17","bg-art":y("rgba(168, 50, 42, 0.32)","rgba(212, 169, 79, 0.2)","rgba(40, 110, 70, 0.32)"),...w("245, 239, 228"),accent:"#d4a94f","accent-soft":"rgba(212, 169, 79, 0.15)",alert:"#d0574a"},{bg:"#f6f1e7","bg-art":y("rgba(190, 60, 50, 0.16)","rgba(212, 169, 79, 0.2)","rgba(60, 120, 80, 0.16)"),...w("35, 52, 43"),accent:"#a8322a","accent-soft":"rgba(168, 50, 42, 0.12)"}),F("saison-silvester","Silvester",{bg:"#08090f","bg-art":y("rgba(120, 80, 200, 0.26)","rgba(232, 198, 107, 0.18)","rgba(40, 80, 180, 0.26)"),...w("244, 240, 230"),accent:"#e8c66b","accent-soft":"rgba(232, 198, 107, 0.15)"},{bg:"#f5f0e6","bg-art":y("rgba(168, 129, 47, 0.18)","rgba(120, 90, 180, 0.12)","rgba(80, 110, 190, 0.12)"),...w("30, 28, 40"),accent:"#a8812f","accent-soft":"rgba(168, 129, 47, 0.12)"}),F("saison-valentin","Valentinstag",{bg:"#1f0f16","bg-art":y("rgba(255, 107, 139, 0.3)","rgba(180, 60, 120, 0.24)","rgba(255, 160, 140, 0.18)"),...w("255, 236, 240"),accent:"#ff6b8b","accent-soft":"rgba(255, 107, 139, 0.16)"},{bg:"#fff1f3","bg-art":y("rgba(255, 150, 170, 0.35)","rgba(240, 120, 160, 0.22)","rgba(255, 200, 180, 0.3)"),...w("70, 30, 45"),accent:"#d94a6a","accent-soft":"rgba(217, 74, 106, 0.12)"}),F("saison-ostern","Ostern",{bg:"#1b1d26","bg-art":y("rgba(201, 182, 255, 0.24)","rgba(250, 220, 120, 0.18)","rgba(140, 220, 180, 0.2)"),...w("243, 241, 250"),accent:"#c9b6ff","accent-soft":"rgba(201, 182, 255, 0.15)"},{bg:"#f7f5ec","bg-art":y("rgba(250, 225, 120, 0.4)","rgba(170, 225, 190, 0.38)","rgba(205, 185, 245, 0.4)"),...w("50, 45, 70"),accent:"#8a6fd1","accent-soft":"rgba(138, 111, 209, 0.12)"}),F("saison-halloween","Halloween",{bg:"#120d14","bg-art":y("rgba(255, 138, 42, 0.26)","rgba(110, 50, 140, 0.3)","rgba(80, 140, 60, 0.14)"),...w("243, 231, 214"),accent:"#ff8a2a","accent-soft":"rgba(255, 138, 42, 0.15)"},{bg:"#f6ece0","bg-art":y("rgba(240, 140, 60, 0.26)","rgba(140, 90, 170, 0.18)","rgba(200, 160, 90, 0.2)"),...w("45, 30, 40"),accent:"#d4641c","accent-soft":"rgba(212, 100, 28, 0.12)"}),F("saison-fruehling","Fr\xFChling",{bg:"#13181a","bg-art":y("rgba(244, 166, 192, 0.24)","rgba(140, 200, 130, 0.22)","rgba(250, 230, 150, 0.14)"),...w("240, 244, 236"),accent:"#f4a6c0","accent-soft":"rgba(244, 166, 192, 0.15)"},{bg:"#f4f6ee","bg-art":y("rgba(244, 180, 200, 0.35)","rgba(160, 210, 150, 0.35)","rgba(250, 235, 160, 0.3)"),...w("38, 50, 36"),accent:"#4f9a5c","accent-soft":"rgba(79, 154, 92, 0.12)"}),F("saison-sommer","Sommer",{bg:"#1a1410","bg-art":y("rgba(255, 170, 70, 0.28)","rgba(255, 220, 110, 0.2)","rgba(60, 170, 180, 0.2)"),...w("252, 242, 226"),accent:"#ffb54d","accent-soft":"rgba(255, 181, 77, 0.15)"},{bg:"#fdf6e8","bg-art":y("rgba(255, 190, 110, 0.38)","rgba(255, 230, 140, 0.4)","rgba(110, 200, 210, 0.3)"),...w("55, 40, 25"),accent:"#e07a2f","accent-soft":"rgba(224, 122, 47, 0.12)"}),F("saison-herbst","Herbst",{bg:"#1a120c","bg-art":y("rgba(200, 90, 40, 0.3)","rgba(220, 160, 60, 0.2)","rgba(120, 70, 40, 0.28)"),...w("245, 234, 220"),accent:"#e0913a","accent-soft":"rgba(224, 145, 58, 0.15)"},{bg:"#f5ece0","bg-art":y("rgba(210, 120, 60, 0.28)","rgba(230, 180, 90, 0.3)","rgba(160, 100, 60, 0.2)"),...w("58, 38, 24"),accent:"#b45a24","accent-soft":"rgba(180, 90, 36, 0.12)"}),F("saison-winter","Winter",{bg:"#0d131c","bg-art":y("rgba(120, 170, 220, 0.24)","rgba(200, 220, 240, 0.12)","rgba(80, 110, 170, 0.24)"),...w("236, 242, 248"),accent:"#9cc9f0","accent-soft":"rgba(156, 201, 240, 0.15)"},{bg:"#eef3f7","bg-art":y("rgba(150, 190, 230, 0.35)","rgba(220, 230, 245, 0.5)","rgba(130, 160, 210, 0.25)"),...w("30, 42, 56"),accent:"#3f7bb3","accent-soft":"rgba(63, 123, 179, 0.12)"})],hr=e=>{let a=e%19,r=Math.floor(e/100),t=e%100,n=Math.floor(r/4),i=r%4,c=Math.floor((r+8)/25),s=Math.floor((r-c+1)/3),o=(19*a+r-n-s+15)%30,d=Math.floor(t/4),l=t%4,f=(32+2*i+2*d-o-l)%7,g=Math.floor((a+11*o+22*f)/451),p=Math.floor((o+f-7*g+114)/31);return new Date(e,p-1,(o+f-7*g+114)%31+1)},Be=e=>{let a=e.getMonth()+1,r=e.getDate();if(a===12&&r===31||a===1&&r===1)return"saison-silvester";if(a===12&&r<=26)return"saison-weihnachten";if(a===2&&r===14)return"saison-valentin";if(a===10&&r>=24)return"saison-halloween";let t=new Date(e.getFullYear(),e.getMonth(),e.getDate()).getTime(),n=hr(e.getFullYear()).getTime();return t>=n-7*864e5&&t<=n+864e5?"saison-ostern":a>=3&&a<=5?"saison-fruehling":a>=6&&a<=8?"saison-sommer":a>=9&&a<=11?"saison-herbst":"saison-winter"},ur=`url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 1280 800' preserveAspectRatio='xMidYMid slice'%3E%3Cfilter id='s' x='-5%25' y='-5%25' width='110%25' height='110%25'%3E%3CfeDropShadow dx='3' dy='9' stdDeviation='9' flood-color='%23000' flood-opacity='.55'/%3E%3C/filter%3E%3Cpath fill='%23f3a27a' d='M-60-60H1340V860H-60Z'/%3E%3Cpath fill='%2390462d' fill-rule='evenodd' filter='url(%23s)' d='M-60-60H1340V860H-60ZM1340-60V220C1230 300 1150 210 1060 150 980 98 880 110 830 30 816 0 812-30 814-60ZM-60 860V720C40 684 100 720 140 770 180 816 260 806 306 840 316 848 320 854 322 860Z'/%3E%3Cpath fill='%231b4a51' fill-rule='evenodd' filter='url(%23s)' d='M-60-60H1340V860H-60ZM1340-60V330C1210 420 1110 300 1000 240 900 186 780 200 730 100 706 44 716-20 740-60ZM-60 860V640C60 590 140 640 190 706 240 772 350 752 410 806 432 826 440 844 442 860Z'/%3E%3Cpath fill='%23123238' fill-rule='evenodd' filter='url(%23s)' d='M-60-60H1340V860H-60ZM1340-60V430C1180 520 1080 400 960 330 850 266 700 300 640 170 600 82 640-10 690-60ZM-60 860V560C70 500 170 560 230 640 290 720 420 690 500 760 540 796 556 830 560 860Z'/%3E%3C/svg%3E")`,mr=`url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 1280 800' preserveAspectRatio='xMidYMid slice'%3E%3Cfilter id='s' x='-5%25' y='-5%25' width='110%25' height='110%25'%3E%3CfeDropShadow dx='3' dy='9' stdDeviation='9' flood-color='%23000' flood-opacity='.2'/%3E%3C/filter%3E%3Cpath fill='%23d9633f' d='M-60-60H1340V860H-60Z'/%3E%3Cpath fill='%23efb394' fill-rule='evenodd' filter='url(%23s)' d='M-60-60H1340V860H-60ZM1340-60V220C1230 300 1150 210 1060 150 980 98 880 110 830 30 816 0 812-30 814-60ZM-60 860V720C40 684 100 720 140 770 180 816 260 806 306 840 316 848 320 854 322 860Z'/%3E%3Cpath fill='%23f8e3cf' fill-rule='evenodd' filter='url(%23s)' d='M-60-60H1340V860H-60ZM1340-60V330C1210 420 1110 300 1000 240 900 186 780 200 730 100 706 44 716-20 740-60ZM-60 860V640C60 590 140 640 190 706 240 772 350 752 410 806 432 826 440 844 442 860Z'/%3E%3Cpath fill='%23f3ece0' fill-rule='evenodd' filter='url(%23s)' d='M-60-60H1340V860H-60ZM1340-60V430C1180 520 1080 400 960 330 850 266 700 300 640 170 600 82 640-10 690-60ZM-60 860V560C70 500 170 560 230 640 290 720 420 690 500 760 540 796 556 830 560 860Z'/%3E%3C/svg%3E")`,xr=`url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 1280 800' preserveAspectRatio='xMidYMid slice'%3E%3Cg opacity='.34'%3E%3Cg fill='none' stroke='%23f1ead7' stroke-width='.8'%3E%3Ccircle cx='980' cy='300' r='150' stroke-opacity='0.5'/%3E%3Ccircle cx='980' cy='300' r='290' stroke-opacity='0.5'/%3E%3Ccircle cx='980' cy='300' r='430' stroke-opacity='0.7'/%3E%3Ccircle cx='980' cy='300' r='438' stroke-opacity='0.4'/%3E%3Ccircle cx='980' cy='300' r='620' stroke-opacity='0.4'/%3E%3Ccircle cx='980' cy='300' r='800' stroke-opacity='0.35'/%3E%3Ccircle cx='980' cy='300' r='808' stroke-opacity='0.25'/%3E%3Ccircle cx='980' cy='300' r='1010' stroke-opacity='0.3'/%3E%3Cpath stroke-opacity='.3' d='M1130 300L1990 300'/%3E%3Cpath stroke-opacity='.3' d='M1125 339L1956 561'/%3E%3Cpath stroke-opacity='.3' d='M1110 375L1855 805'/%3E%3Cpath stroke-opacity='.3' d='M1086 406L1694 1014'/%3E%3Cpath stroke-opacity='.3' d='M1055 430L1485 1175'/%3E%3Cpath stroke-opacity='.3' d='M1019 445L1241 1276'/%3E%3Cpath stroke-opacity='.3' d='M980 450L980 1310'/%3E%3Cpath stroke-opacity='.3' d='M941 445L719 1276'/%3E%3Cpath stroke-opacity='.3' d='M905 430L475 1175'/%3E%3Cpath stroke-opacity='.3' d='M874 406L266 1014'/%3E%3Cpath stroke-opacity='.3' d='M850 375L105 805'/%3E%3Cpath stroke-opacity='.3' d='M835 339L4 561'/%3E%3Cpath stroke-opacity='.3' d='M830 300L-30 300'/%3E%3Cpath stroke-opacity='.3' d='M835 261L4 39'/%3E%3Cpath stroke-opacity='.3' d='M850 225L105 -205'/%3E%3Cpath stroke-opacity='.3' d='M874 194L266 -414'/%3E%3Cpath stroke-opacity='.3' d='M905 170L475 -575'/%3E%3Cpath stroke-opacity='.3' d='M941 155L719 -676'/%3E%3Cpath stroke-opacity='.3' d='M980 150L980 -710'/%3E%3Cpath stroke-opacity='.3' d='M1019 155L1241 -676'/%3E%3Cpath stroke-opacity='.3' d='M1055 170L1485 -575'/%3E%3Cpath stroke-opacity='.3' d='M1086 194L1694 -414'/%3E%3Cpath stroke-opacity='.3' d='M1110 225L1855 -205'/%3E%3Cpath stroke-opacity='.3' d='M1125 261L1956 39'/%3E%3Cpath stroke='%23e2b965' stroke-opacity='.8' d='M1410.0 300.0L1392.0 300.0M1409.7 315.0L1399.7 314.7M1409.0 330.0L1399.0 329.3M1407.6 344.9L1397.7 343.9M1405.8 359.8L1395.9 358.5M1403.5 374.7L1385.7 371.5M1400.6 389.4L1390.8 387.3M1397.2 404.0L1387.5 401.6M1393.3 418.5L1383.7 415.8M1389.0 432.9L1379.4 429.8M1384.1 447.1L1367.2 440.9M1378.7 461.1L1369.4 457.3M1372.8 474.9L1363.7 470.8M1366.5 488.5L1357.5 484.1M1359.7 501.9L1350.8 497.2M1352.4 515.0L1336.8 506.0M1344.7 527.9L1336.2 522.6M1336.5 540.5L1328.2 534.9M1327.9 552.7L1319.8 546.9M1318.8 564.7L1311.0 558.6M1309.4 576.4L1295.6 564.8M1299.6 587.7L1292.1 581.0M1289.3 598.7L1282.1 591.8M1278.7 609.3L1271.8 602.1M1267.7 619.6L1261.0 612.1M1256.4 629.4L1244.8 615.6M1244.7 638.8L1238.6 631.0M1232.7 647.9L1226.9 639.8M1220.5 656.5L1214.9 648.2M1207.9 664.7L1202.6 656.2M1195.0 672.4L1186.0 656.8M1181.9 679.7L1177.2 670.8M1168.5 686.5L1164.1 677.5M1154.9 692.8L1150.8 683.7M1141.1 698.7L1137.3 689.4M1127.1 704.1L1120.9 687.2M1112.9 709.0L1109.8 699.4M1098.5 713.3L1095.8 703.7M1084.0 717.2L1081.6 707.5M1069.4 720.6L1067.3 710.8M1054.7 723.5L1051.5 705.7M1039.8 725.8L1038.5 715.9M1024.9 727.6L1023.9 717.7M1010.0 729.0L1009.3 719.0M995.0 729.7L994.7 719.7M980.0 730.0L980.0 712.0M965.0 729.7L965.3 719.7M950.0 729.0L950.7 719.0M935.1 727.6L936.1 717.7M920.2 725.8L921.5 715.9M905.3 723.5L908.5 705.7M890.6 720.6L892.7 710.8M876.0 717.2L878.4 707.5M861.5 713.3L864.2 703.7M847.1 709.0L850.2 699.4M832.9 704.1L839.1 687.2M818.9 698.7L822.7 689.4M805.1 692.8L809.2 683.7M791.5 686.5L795.9 677.5M778.1 679.7L782.8 670.8M765.0 672.4L774.0 656.8M752.1 664.7L757.4 656.2M739.5 656.5L745.1 648.2M727.3 647.9L733.1 639.8M715.3 638.8L721.4 631.0M703.6 629.4L715.2 615.6M692.3 619.6L699.0 612.1M681.3 609.3L688.2 602.1M670.7 598.7L677.9 591.8M660.4 587.7L667.9 581.0M650.6 576.4L664.4 564.8M641.2 564.7L649.0 558.6M632.1 552.7L640.2 546.9M623.5 540.5L631.8 534.9M615.3 527.9L623.8 522.6M607.6 515.0L623.2 506.0M600.3 501.9L609.2 497.2M593.5 488.5L602.5 484.1M587.2 474.9L596.3 470.8M581.3 461.1L590.6 457.3M575.9 447.1L592.8 440.9M571.0 432.9L580.6 429.8M566.7 418.5L576.3 415.8M562.8 404.0L572.5 401.6M559.4 389.4L569.2 387.3M556.5 374.7L574.3 371.5M554.2 359.8L564.1 358.5M552.4 344.9L562.3 343.9M551.0 330.0L561.0 329.3M550.3 315.0L560.3 314.7M550.0 300.0L568.0 300.0M550.3 285.0L560.3 285.3M551.0 270.0L561.0 270.7M552.4 255.1L562.3 256.1M554.2 240.2L564.1 241.5M556.5 225.3L574.3 228.5M559.4 210.6L569.2 212.7M562.8 196.0L572.5 198.4M566.7 181.5L576.3 184.2M571.0 167.1L580.6 170.2M575.9 152.9L592.8 159.1M581.3 138.9L590.6 142.7M587.2 125.1L596.3 129.2M593.5 111.5L602.5 115.9M600.3 98.1L609.2 102.8M607.6 85.0L623.2 94.0M615.3 72.1L623.8 77.4M623.5 59.5L631.8 65.1M632.1 47.3L640.2 53.1M641.2 35.3L649.0 41.4M650.6 23.6L664.4 35.2M660.4 12.3L667.9 19.0M670.7 1.3L677.9 8.2M681.3 -9.3L688.2 -2.1M692.3 -19.6L699.0 -12.1M703.6 -29.4L715.2 -15.6M715.3 -38.8L721.4 -31.0M727.3 -47.9L733.1 -39.8M739.5 -56.5L745.1 -48.2M752.1 -64.7L757.4 -56.2M765.0 -72.4L774.0 -56.8M778.1 -79.7L782.8 -70.8M791.5 -86.5L795.9 -77.5M805.1 -92.8L809.2 -83.7M818.9 -98.7L822.7 -89.4M832.9 -104.1L839.1 -87.2M847.1 -109.0L850.2 -99.4M861.5 -113.3L864.2 -103.7M876.0 -117.2L878.4 -107.5M890.6 -120.6L892.7 -110.8M905.3 -123.5L908.5 -105.7M920.2 -125.8L921.5 -115.9M935.1 -127.6L936.1 -117.7M950.0 -129.0L950.7 -119.0M965.0 -129.7L965.3 -119.7M980.0 -130.0L980.0 -112.0M995.0 -129.7L994.7 -119.7M1010.0 -129.0L1009.3 -119.0M1024.9 -127.6L1023.9 -117.7M1039.8 -125.8L1038.5 -115.9M1054.7 -123.5L1051.5 -105.7M1069.4 -120.6L1067.3 -110.8M1084.0 -117.2L1081.6 -107.5M1098.5 -113.3L1095.8 -103.7M1112.9 -109.0L1109.8 -99.4M1127.1 -104.1L1120.9 -87.2M1141.1 -98.7L1137.3 -89.4M1154.9 -92.8L1150.8 -83.7M1168.5 -86.5L1164.1 -77.5M1181.9 -79.7L1177.2 -70.8M1195.0 -72.4L1186.0 -56.8M1207.9 -64.7L1202.6 -56.2M1220.5 -56.5L1214.9 -48.2M1232.7 -47.9L1226.9 -39.8M1244.7 -38.8L1238.6 -31.0M1256.4 -29.4L1244.8 -15.6M1267.7 -19.6L1261.0 -12.1M1278.7 -9.3L1271.8 -2.1M1289.3 1.3L1282.1 8.2M1299.6 12.3L1292.1 19.0M1309.4 23.6L1295.6 35.2M1318.8 35.3L1311.0 41.4M1327.9 47.3L1319.8 53.1M1336.5 59.5L1328.2 65.1M1344.7 72.1L1336.2 77.4M1352.4 85.0L1336.8 94.0M1359.7 98.1L1350.8 102.8M1366.5 111.5L1357.5 115.9M1372.8 125.1L1363.7 129.2M1378.7 138.9L1369.4 142.7M1384.1 152.9L1367.2 159.1M1389.0 167.1L1379.4 170.2M1393.3 181.5L1383.7 184.2M1397.2 196.0L1387.5 198.4M1400.6 210.6L1390.8 212.7M1403.5 225.3L1385.7 228.5M1405.8 240.2L1395.9 241.5M1407.6 255.1L1397.7 256.1M1409.0 270.0L1399.0 270.7M1409.7 285.0L1399.7 285.3'/%3E%3Cellipse cx='870' cy='360' rx='470' ry='455' stroke='%23e2b965' stroke-opacity='.7' stroke-dasharray='2 6'/%3E%3C/g%3E%3Cg fill='%23f1ead7'%3E%3Ccircle cx='673' cy='164' r='1.6'/%3E%3Ccircle cx='108' cy='84' r='2.2'/%3E%3Ccircle cx='202' cy='384' r='2.2'/%3E%3Ccircle cx='128' cy='529' r='1'/%3E%3Ccircle cx='86' cy='98' r='1.6'/%3E%3Ccircle cx='866' cy='81' r='1'/%3E%3Ccircle cx='195' cy='574' r='1.6'/%3E%3Ccircle cx='131' cy='589' r='0.8'/%3E%3Ccircle cx='467' cy='655' r='2.2'/%3E%3Ccircle cx='136' cy='600' r='2.2'/%3E%3Ccircle cx='822' cy='60' r='1'/%3E%3Ccircle cx='105' cy='580' r='1'/%3E%3Ccircle cx='603' cy='439' r='1'/%3E%3Ccircle cx='1117' cy='130' r='2.2'/%3E%3Ccircle cx='641' cy='583' r='1'/%3E%3Ccircle cx='221' cy='605' r='2.2'/%3E%3Ccircle cx='394' cy='391' r='0.8'/%3E%3Ccircle cx='1131' cy='739' r='0.8'/%3E%3Ccircle cx='1165' cy='71' r='2.2'/%3E%3Ccircle cx='431' cy='518' r='2.2'/%3E%3Ccircle cx='885' cy='331' r='1.6'/%3E%3Ccircle cx='1209' cy='474' r='1.2'/%3E%3Ccircle cx='623' cy='264' r='1'/%3E%3Ccircle cx='509' cy='93' r='2.2'/%3E%3Ccircle cx='624' cy='547' r='1.6'/%3E%3Ccircle cx='713' cy='756' r='1.6'/%3E%3Ccircle cx='599' cy='633' r='0.8'/%3E%3Ccircle cx='251' cy='534' r='1.6'/%3E%3Ccircle cx='347' cy='785' r='1.2'/%3E%3Ccircle cx='321' cy='510' r='1.6'/%3E%3Ccircle cx='90' cy='694' r='0.8'/%3E%3Ccircle cx='1152' cy='596' r='1.2'/%3E%3Ccircle cx='706' cy='721' r='1.2'/%3E%3Ccircle cx='1227' cy='518' r='2.2'/%3E%3Ccircle cx='944' cy='80' r='0.8'/%3E%3Ccircle cx='562' cy='495' r='0.8'/%3E%3Ccircle cx='134' cy='758' r='1.2'/%3E%3Ccircle cx='1193' cy='707' r='1.6'/%3E%3Ccircle cx='592' cy='743' r='1.6'/%3E%3Ccircle cx='720' cy='33' r='1.6'/%3E%3Ccircle cx='737' cy='182' r='2.2'/%3E%3Ccircle cx='249' cy='515' r='0.8'/%3E%3Ccircle cx='456' cy='304' r='1'/%3E%3Ccircle cx='517' cy='417' r='1.6'/%3E%3Ccircle cx='1026' cy='92' r='1'/%3E%3Ccircle cx='929' cy='421' r='2.2'/%3E%3Ccircle cx='579' cy='150' r='1.6'/%3E%3Ccircle cx='1136' cy='295' r='1.6'/%3E%3Ccircle cx='744' cy='709' r='1.6'/%3E%3Ccircle cx='482' cy='164' r='0.8'/%3E%3Ccircle cx='370' cy='164' r='1'/%3E%3Ccircle cx='487' cy='22' r='1.6'/%3E%3Ccircle cx='1216' cy='196' r='1.2'/%3E%3Ccircle cx='587' cy='14' r='1'/%3E%3Ccircle cx='868' cy='557' r='1.2'/%3E%3Ccircle cx='1258' cy='589' r='1.2'/%3E%3Ccircle cx='267' cy='717' r='2.2'/%3E%3Ccircle cx='120' cy='477' r='2.2'/%3E%3Ccircle cx='813' cy='417' r='1.6'/%3E%3Ccircle cx='817' cy='116' r='1.6'/%3E%3Ccircle cx='830' cy='73' r='1'/%3E%3Ccircle cx='147' cy='223' r='1.6'/%3E%3Ccircle cx='342' cy='122' r='1.2'/%3E%3Ccircle cx='1240' cy='63' r='0.8'/%3E%3Ccircle cx='10' cy='590' r='1'/%3E%3Ccircle cx='1108' cy='113' r='1.2'/%3E%3Ccircle cx='1266' cy='36' r='0.8'/%3E%3Ccircle cx='435' cy='638' r='1.6'/%3E%3Ccircle cx='314' cy='659' r='1.2'/%3E%3Ccircle cx='721' cy='626' r='1.2'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,kr=`url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 1280 800' preserveAspectRatio='xMidYMid slice'%3E%3Cg opacity='.34'%3E%3Cg fill='none' stroke='%2312265a' stroke-width='.8'%3E%3Ccircle cx='980' cy='300' r='150' stroke-opacity='0.5'/%3E%3Ccircle cx='980' cy='300' r='290' stroke-opacity='0.5'/%3E%3Ccircle cx='980' cy='300' r='430' stroke-opacity='0.7'/%3E%3Ccircle cx='980' cy='300' r='438' stroke-opacity='0.4'/%3E%3Ccircle cx='980' cy='300' r='620' stroke-opacity='0.4'/%3E%3Ccircle cx='980' cy='300' r='800' stroke-opacity='0.35'/%3E%3Ccircle cx='980' cy='300' r='808' stroke-opacity='0.25'/%3E%3Ccircle cx='980' cy='300' r='1010' stroke-opacity='0.3'/%3E%3Cpath stroke-opacity='.3' d='M1130 300L1990 300'/%3E%3Cpath stroke-opacity='.3' d='M1125 339L1956 561'/%3E%3Cpath stroke-opacity='.3' d='M1110 375L1855 805'/%3E%3Cpath stroke-opacity='.3' d='M1086 406L1694 1014'/%3E%3Cpath stroke-opacity='.3' d='M1055 430L1485 1175'/%3E%3Cpath stroke-opacity='.3' d='M1019 445L1241 1276'/%3E%3Cpath stroke-opacity='.3' d='M980 450L980 1310'/%3E%3Cpath stroke-opacity='.3' d='M941 445L719 1276'/%3E%3Cpath stroke-opacity='.3' d='M905 430L475 1175'/%3E%3Cpath stroke-opacity='.3' d='M874 406L266 1014'/%3E%3Cpath stroke-opacity='.3' d='M850 375L105 805'/%3E%3Cpath stroke-opacity='.3' d='M835 339L4 561'/%3E%3Cpath stroke-opacity='.3' d='M830 300L-30 300'/%3E%3Cpath stroke-opacity='.3' d='M835 261L4 39'/%3E%3Cpath stroke-opacity='.3' d='M850 225L105 -205'/%3E%3Cpath stroke-opacity='.3' d='M874 194L266 -414'/%3E%3Cpath stroke-opacity='.3' d='M905 170L475 -575'/%3E%3Cpath stroke-opacity='.3' d='M941 155L719 -676'/%3E%3Cpath stroke-opacity='.3' d='M980 150L980 -710'/%3E%3Cpath stroke-opacity='.3' d='M1019 155L1241 -676'/%3E%3Cpath stroke-opacity='.3' d='M1055 170L1485 -575'/%3E%3Cpath stroke-opacity='.3' d='M1086 194L1694 -414'/%3E%3Cpath stroke-opacity='.3' d='M1110 225L1855 -205'/%3E%3Cpath stroke-opacity='.3' d='M1125 261L1956 39'/%3E%3Cpath stroke='%23a0531a' stroke-opacity='.8' d='M1410.0 300.0L1392.0 300.0M1409.7 315.0L1399.7 314.7M1409.0 330.0L1399.0 329.3M1407.6 344.9L1397.7 343.9M1405.8 359.8L1395.9 358.5M1403.5 374.7L1385.7 371.5M1400.6 389.4L1390.8 387.3M1397.2 404.0L1387.5 401.6M1393.3 418.5L1383.7 415.8M1389.0 432.9L1379.4 429.8M1384.1 447.1L1367.2 440.9M1378.7 461.1L1369.4 457.3M1372.8 474.9L1363.7 470.8M1366.5 488.5L1357.5 484.1M1359.7 501.9L1350.8 497.2M1352.4 515.0L1336.8 506.0M1344.7 527.9L1336.2 522.6M1336.5 540.5L1328.2 534.9M1327.9 552.7L1319.8 546.9M1318.8 564.7L1311.0 558.6M1309.4 576.4L1295.6 564.8M1299.6 587.7L1292.1 581.0M1289.3 598.7L1282.1 591.8M1278.7 609.3L1271.8 602.1M1267.7 619.6L1261.0 612.1M1256.4 629.4L1244.8 615.6M1244.7 638.8L1238.6 631.0M1232.7 647.9L1226.9 639.8M1220.5 656.5L1214.9 648.2M1207.9 664.7L1202.6 656.2M1195.0 672.4L1186.0 656.8M1181.9 679.7L1177.2 670.8M1168.5 686.5L1164.1 677.5M1154.9 692.8L1150.8 683.7M1141.1 698.7L1137.3 689.4M1127.1 704.1L1120.9 687.2M1112.9 709.0L1109.8 699.4M1098.5 713.3L1095.8 703.7M1084.0 717.2L1081.6 707.5M1069.4 720.6L1067.3 710.8M1054.7 723.5L1051.5 705.7M1039.8 725.8L1038.5 715.9M1024.9 727.6L1023.9 717.7M1010.0 729.0L1009.3 719.0M995.0 729.7L994.7 719.7M980.0 730.0L980.0 712.0M965.0 729.7L965.3 719.7M950.0 729.0L950.7 719.0M935.1 727.6L936.1 717.7M920.2 725.8L921.5 715.9M905.3 723.5L908.5 705.7M890.6 720.6L892.7 710.8M876.0 717.2L878.4 707.5M861.5 713.3L864.2 703.7M847.1 709.0L850.2 699.4M832.9 704.1L839.1 687.2M818.9 698.7L822.7 689.4M805.1 692.8L809.2 683.7M791.5 686.5L795.9 677.5M778.1 679.7L782.8 670.8M765.0 672.4L774.0 656.8M752.1 664.7L757.4 656.2M739.5 656.5L745.1 648.2M727.3 647.9L733.1 639.8M715.3 638.8L721.4 631.0M703.6 629.4L715.2 615.6M692.3 619.6L699.0 612.1M681.3 609.3L688.2 602.1M670.7 598.7L677.9 591.8M660.4 587.7L667.9 581.0M650.6 576.4L664.4 564.8M641.2 564.7L649.0 558.6M632.1 552.7L640.2 546.9M623.5 540.5L631.8 534.9M615.3 527.9L623.8 522.6M607.6 515.0L623.2 506.0M600.3 501.9L609.2 497.2M593.5 488.5L602.5 484.1M587.2 474.9L596.3 470.8M581.3 461.1L590.6 457.3M575.9 447.1L592.8 440.9M571.0 432.9L580.6 429.8M566.7 418.5L576.3 415.8M562.8 404.0L572.5 401.6M559.4 389.4L569.2 387.3M556.5 374.7L574.3 371.5M554.2 359.8L564.1 358.5M552.4 344.9L562.3 343.9M551.0 330.0L561.0 329.3M550.3 315.0L560.3 314.7M550.0 300.0L568.0 300.0M550.3 285.0L560.3 285.3M551.0 270.0L561.0 270.7M552.4 255.1L562.3 256.1M554.2 240.2L564.1 241.5M556.5 225.3L574.3 228.5M559.4 210.6L569.2 212.7M562.8 196.0L572.5 198.4M566.7 181.5L576.3 184.2M571.0 167.1L580.6 170.2M575.9 152.9L592.8 159.1M581.3 138.9L590.6 142.7M587.2 125.1L596.3 129.2M593.5 111.5L602.5 115.9M600.3 98.1L609.2 102.8M607.6 85.0L623.2 94.0M615.3 72.1L623.8 77.4M623.5 59.5L631.8 65.1M632.1 47.3L640.2 53.1M641.2 35.3L649.0 41.4M650.6 23.6L664.4 35.2M660.4 12.3L667.9 19.0M670.7 1.3L677.9 8.2M681.3 -9.3L688.2 -2.1M692.3 -19.6L699.0 -12.1M703.6 -29.4L715.2 -15.6M715.3 -38.8L721.4 -31.0M727.3 -47.9L733.1 -39.8M739.5 -56.5L745.1 -48.2M752.1 -64.7L757.4 -56.2M765.0 -72.4L774.0 -56.8M778.1 -79.7L782.8 -70.8M791.5 -86.5L795.9 -77.5M805.1 -92.8L809.2 -83.7M818.9 -98.7L822.7 -89.4M832.9 -104.1L839.1 -87.2M847.1 -109.0L850.2 -99.4M861.5 -113.3L864.2 -103.7M876.0 -117.2L878.4 -107.5M890.6 -120.6L892.7 -110.8M905.3 -123.5L908.5 -105.7M920.2 -125.8L921.5 -115.9M935.1 -127.6L936.1 -117.7M950.0 -129.0L950.7 -119.0M965.0 -129.7L965.3 -119.7M980.0 -130.0L980.0 -112.0M995.0 -129.7L994.7 -119.7M1010.0 -129.0L1009.3 -119.0M1024.9 -127.6L1023.9 -117.7M1039.8 -125.8L1038.5 -115.9M1054.7 -123.5L1051.5 -105.7M1069.4 -120.6L1067.3 -110.8M1084.0 -117.2L1081.6 -107.5M1098.5 -113.3L1095.8 -103.7M1112.9 -109.0L1109.8 -99.4M1127.1 -104.1L1120.9 -87.2M1141.1 -98.7L1137.3 -89.4M1154.9 -92.8L1150.8 -83.7M1168.5 -86.5L1164.1 -77.5M1181.9 -79.7L1177.2 -70.8M1195.0 -72.4L1186.0 -56.8M1207.9 -64.7L1202.6 -56.2M1220.5 -56.5L1214.9 -48.2M1232.7 -47.9L1226.9 -39.8M1244.7 -38.8L1238.6 -31.0M1256.4 -29.4L1244.8 -15.6M1267.7 -19.6L1261.0 -12.1M1278.7 -9.3L1271.8 -2.1M1289.3 1.3L1282.1 8.2M1299.6 12.3L1292.1 19.0M1309.4 23.6L1295.6 35.2M1318.8 35.3L1311.0 41.4M1327.9 47.3L1319.8 53.1M1336.5 59.5L1328.2 65.1M1344.7 72.1L1336.2 77.4M1352.4 85.0L1336.8 94.0M1359.7 98.1L1350.8 102.8M1366.5 111.5L1357.5 115.9M1372.8 125.1L1363.7 129.2M1378.7 138.9L1369.4 142.7M1384.1 152.9L1367.2 159.1M1389.0 167.1L1379.4 170.2M1393.3 181.5L1383.7 184.2M1397.2 196.0L1387.5 198.4M1400.6 210.6L1390.8 212.7M1403.5 225.3L1385.7 228.5M1405.8 240.2L1395.9 241.5M1407.6 255.1L1397.7 256.1M1409.0 270.0L1399.0 270.7M1409.7 285.0L1399.7 285.3'/%3E%3Cellipse cx='870' cy='360' rx='470' ry='455' stroke='%23a0531a' stroke-opacity='.7' stroke-dasharray='2 6'/%3E%3C/g%3E%3Cg fill='%2312265a'%3E%3Ccircle cx='673' cy='164' r='1.6'/%3E%3Ccircle cx='108' cy='84' r='2.2'/%3E%3Ccircle cx='202' cy='384' r='2.2'/%3E%3Ccircle cx='128' cy='529' r='1'/%3E%3Ccircle cx='86' cy='98' r='1.6'/%3E%3Ccircle cx='866' cy='81' r='1'/%3E%3Ccircle cx='195' cy='574' r='1.6'/%3E%3Ccircle cx='131' cy='589' r='0.8'/%3E%3Ccircle cx='467' cy='655' r='2.2'/%3E%3Ccircle cx='136' cy='600' r='2.2'/%3E%3Ccircle cx='822' cy='60' r='1'/%3E%3Ccircle cx='105' cy='580' r='1'/%3E%3Ccircle cx='603' cy='439' r='1'/%3E%3Ccircle cx='1117' cy='130' r='2.2'/%3E%3Ccircle cx='641' cy='583' r='1'/%3E%3Ccircle cx='221' cy='605' r='2.2'/%3E%3Ccircle cx='394' cy='391' r='0.8'/%3E%3Ccircle cx='1131' cy='739' r='0.8'/%3E%3Ccircle cx='1165' cy='71' r='2.2'/%3E%3Ccircle cx='431' cy='518' r='2.2'/%3E%3Ccircle cx='885' cy='331' r='1.6'/%3E%3Ccircle cx='1209' cy='474' r='1.2'/%3E%3Ccircle cx='623' cy='264' r='1'/%3E%3Ccircle cx='509' cy='93' r='2.2'/%3E%3Ccircle cx='624' cy='547' r='1.6'/%3E%3Ccircle cx='713' cy='756' r='1.6'/%3E%3Ccircle cx='599' cy='633' r='0.8'/%3E%3Ccircle cx='251' cy='534' r='1.6'/%3E%3Ccircle cx='347' cy='785' r='1.2'/%3E%3Ccircle cx='321' cy='510' r='1.6'/%3E%3Ccircle cx='90' cy='694' r='0.8'/%3E%3Ccircle cx='1152' cy='596' r='1.2'/%3E%3Ccircle cx='706' cy='721' r='1.2'/%3E%3Ccircle cx='1227' cy='518' r='2.2'/%3E%3Ccircle cx='944' cy='80' r='0.8'/%3E%3Ccircle cx='562' cy='495' r='0.8'/%3E%3Ccircle cx='134' cy='758' r='1.2'/%3E%3Ccircle cx='1193' cy='707' r='1.6'/%3E%3Ccircle cx='592' cy='743' r='1.6'/%3E%3Ccircle cx='720' cy='33' r='1.6'/%3E%3Ccircle cx='737' cy='182' r='2.2'/%3E%3Ccircle cx='249' cy='515' r='0.8'/%3E%3Ccircle cx='456' cy='304' r='1'/%3E%3Ccircle cx='517' cy='417' r='1.6'/%3E%3Ccircle cx='1026' cy='92' r='1'/%3E%3Ccircle cx='929' cy='421' r='2.2'/%3E%3Ccircle cx='579' cy='150' r='1.6'/%3E%3Ccircle cx='1136' cy='295' r='1.6'/%3E%3Ccircle cx='744' cy='709' r='1.6'/%3E%3Ccircle cx='482' cy='164' r='0.8'/%3E%3Ccircle cx='370' cy='164' r='1'/%3E%3Ccircle cx='487' cy='22' r='1.6'/%3E%3Ccircle cx='1216' cy='196' r='1.2'/%3E%3Ccircle cx='587' cy='14' r='1'/%3E%3Ccircle cx='868' cy='557' r='1.2'/%3E%3Ccircle cx='1258' cy='589' r='1.2'/%3E%3Ccircle cx='267' cy='717' r='2.2'/%3E%3Ccircle cx='120' cy='477' r='2.2'/%3E%3Ccircle cx='813' cy='417' r='1.6'/%3E%3Ccircle cx='817' cy='116' r='1.6'/%3E%3Ccircle cx='830' cy='73' r='1'/%3E%3Ccircle cx='147' cy='223' r='1.6'/%3E%3Ccircle cx='342' cy='122' r='1.2'/%3E%3Ccircle cx='1240' cy='63' r='0.8'/%3E%3Ccircle cx='10' cy='590' r='1'/%3E%3Ccircle cx='1108' cy='113' r='1.2'/%3E%3Ccircle cx='1266' cy='36' r='0.8'/%3E%3Ccircle cx='435' cy='638' r='1.6'/%3E%3Ccircle cx='314' cy='659' r='1.2'/%3E%3Ccircle cx='721' cy='626' r='1.2'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,vr="radial-gradient(circle at 20% 7%, #fff3c4 0 0.35%, transparent 0.5%), radial-gradient(circle at 46% 4%, #fff3c4 0 0.3%, transparent 0.45%), radial-gradient(circle at 34% 9%, #fff3c4 0 0.3%, transparent 0.45%), radial-gradient(circle at 7% 3.5%, #fff3c4 0 0.25%, transparent 0.4%), radial-gradient(ellipse 62% 15% at 18% 109%, #24603f 0 99%, transparent 100%), radial-gradient(ellipse 60% 38% at 92% 112%, #1d4f34 0 99%, transparent 100%)",yr="radial-gradient(ellipse 9% 4.5% at 16% 15%, #ffffff 0 99%, transparent 100%), radial-gradient(ellipse 6% 4% at 21% 12%, #ffffff 0 99%, transparent 100%), radial-gradient(ellipse 62% 15% at 18% 109%, #9fd38a 0 99%, transparent 100%), radial-gradient(ellipse 60% 38% at 92% 112%, #7cc46e 0 99%, transparent 100%)",T=[{id:"signature",name:"Ambiframe",hint:"Der Stil der Marke: Tinte und Papier, feine runde Rahmen, ein Lichtpunkt in Bernstein \u2013 modern und klar",tiles:!0,air:1.08,shared:{...x,display:u("outfit"),sans:u("geist"),"clock-weight":"200","clock-track":"-0.03em","card-radius":"22px","label-weight":"500","label-track":"0.14em","bar-radius":"999px","bar-fill":"color-mix(in srgb, var(--af-ink) 60%, transparent)","curve-w":"2.5"},dark:{...m,bg:"#0f1012",ink:"#f4f1ea","ink-2":"rgba(244, 241, 234, 0.68)","ink-3":"rgba(244, 241, 234, 0.46)",line:"rgba(244, 241, 234, 0.1)",surface:"rgba(244, 241, 234, 0.04)",accent:"#f4b14a","accent-soft":"rgba(244, 177, 74, 0.14)",card:"rgba(244, 241, 234, 0.025)","card-border":"1.5px solid rgba(244, 241, 234, 0.16)","card-shadow":"none",panel:"rgba(22, 23, 26, 0.96)",chip:"rgba(15, 16, 18, 0.72)",veil:"rgba(15, 16, 18, 0.55)",colon:"var(--af-accent)","colon-opacity":"1"},light:{...k,bg:"#f4f1ea",ink:"#0f1012","ink-2":"rgba(15, 16, 18, 0.66)","ink-3":"rgba(15, 16, 18, 0.48)",line:"rgba(15, 16, 18, 0.1)",surface:"rgba(255, 255, 255, 0.5)",accent:"#c97a0a","accent-soft":"rgba(238, 154, 31, 0.14)",card:"rgba(255, 255, 255, 0.35)","card-border":"1.5px solid rgba(15, 16, 18, 0.14)","card-shadow":"none",panel:"rgba(250, 248, 243, 0.96)",chip:"rgba(244, 241, 234, 0.82)",shadow:"0 30px 80px rgba(15, 16, 18, 0.12)",veil:"rgba(244, 241, 234, 0.55)",colon:"#ee9a1f","colon-opacity":"1"}},{id:"ruhig",name:"Ruhig",hint:"Serifen-Uhr, warmes Wei\xDF, Bambus \u2013 ein leiser Lichtschein wie von einer Leselampe",shared:x,dark:{...m,bg:"#0c1714","bg-art":"radial-gradient(75% 85% at 0% 0%, rgba(214, 168, 101, 0.09), transparent 70%)"},light:{...k,bg:"#efe5d2","bg-art":"radial-gradient(75% 85% at 0% 0%, rgba(255, 246, 228, 0.9), transparent 70%)"}},{id:"klar",name:"Klar",hint:"StandBy-Stil: reines Schwarz, d\xFCnne Ziffern, gef\xFCllte Fl\xE4chen ohne Rahmen, Salbei",shared:{...x,display:S,"clock-weight":"200","clock-track":"-0.05em"},dark:{...m,bg:"#000000",ink:"#f4f6f4","ink-2":"rgba(244, 246, 244, 0.68)","ink-3":"rgba(244, 246, 244, 0.44)",line:"rgba(244, 246, 244, 0.1)",surface:"rgba(244, 246, 244, 0.06)",accent:"#a8cab5","accent-soft":"rgba(168, 202, 181, 0.14)",good:"#7fd99a",card:"#131514","card-border":"0 solid transparent",panel:"rgba(19, 21, 20, 0.95)",chip:"rgba(0, 0, 0, 0.62)"},light:{...k,card:"#f1f2ef","card-border":"0 solid transparent",bg:"#ffffff",ink:"#141714","ink-2":"rgba(20, 23, 20, 0.64)","ink-3":"rgba(20, 23, 20, 0.42)",line:"rgba(20, 23, 20, 0.1)",surface:"rgba(255, 255, 255, 0.7)",accent:"#4f7d63","accent-soft":"rgba(79, 125, 99, 0.13)",good:"#1f8f4a",panel:"rgba(250, 251, 249, 0.95)",chip:"rgba(250, 251, 249, 0.8)",shadow:"0 30px 80px rgba(20, 30, 20, 0.14)",veil:"rgba(243, 244, 241, 0.55)"}},{id:"glass",name:"Glas",hint:"Glasfl\xE4chen mit Lichtkante \xFCber weichen Farben",shared:{...x,display:S,"clock-weight":"300","clock-track":"-0.04em","card-radius":"34px"},dark:{...m,bg:"#0b1020","bg-art":y("rgba(90, 120, 255, 0.5)","rgba(255, 120, 175, 0.38)","rgba(60, 210, 195, 0.36)"),"flow-1":"rgba(90, 120, 255, 0.55)","flow-2":"rgba(255, 120, 175, 0.42)","flow-3":"rgba(60, 210, 195, 0.4)",ink:"#ffffff","ink-2":"rgba(255, 255, 255, 0.74)","ink-3":"rgba(255, 255, 255, 0.5)",line:"rgba(255, 255, 255, 0.16)",surface:"rgba(255, 255, 255, 0.08)",accent:"#9fd4ff","accent-soft":"rgba(159, 212, 255, 0.16)",cold:"#a8c8ff",good:"#8fe3b0",alert:"#ff9f7a",card:"linear-gradient(140deg, rgba(255, 255, 255, 0.18), rgba(255, 255, 255, 0.05) 55%, rgba(255, 255, 255, 0.1))","card-border":"1px solid rgba(255, 255, 255, 0.15)","card-filter":"blur(26px) saturate(1.25)","card-shadow":"inset 0 1px 0 rgba(255, 255, 255, 0.28), inset 0 -1px 0 rgba(255, 255, 255, 0.05), 0 20px 50px rgba(0, 0, 30, 0.3)",panel:"rgba(28, 32, 58, 0.7)",chip:"rgba(255, 255, 255, 0.14)",veil:"rgba(10, 14, 30, 0.4)",shadow:"0 30px 80px rgba(0, 0, 30, 0.5)",mist:"rgba(255, 255, 255, 0.09)"},light:{...k,bg:"#e9edf7","bg-art":y("rgba(150, 140, 255, 0.5)","rgba(255, 175, 150, 0.5)","rgba(120, 215, 205, 0.45)"),"flow-1":"rgba(150, 140, 255, 0.55)","flow-2":"rgba(255, 175, 150, 0.55)","flow-3":"rgba(120, 215, 205, 0.5)",ink:"#0f1320","ink-2":"rgba(15, 19, 32, 0.66)","ink-3":"rgba(15, 19, 32, 0.44)",line:"rgba(15, 19, 32, 0.09)",surface:"rgba(255, 255, 255, 0.5)",accent:"#2f6fe0","accent-soft":"rgba(47, 111, 224, 0.12)",cold:"#2164da",good:"#2f8a5b",alert:"#b14828",card:"linear-gradient(140deg, rgba(255, 255, 255, 0.62), rgba(255, 255, 255, 0.26) 55%, rgba(255, 255, 255, 0.42))","card-border":"1px solid rgba(255, 255, 255, 0.85)","card-filter":"blur(24px) saturate(1.6)","card-shadow":"inset 0 1px 0 rgba(255, 255, 255, 0.95), 0 18px 44px rgba(40, 50, 100, 0.14)",panel:"rgba(255, 255, 255, 0.75)",chip:"rgba(255, 255, 255, 0.62)",veil:"rgba(233, 237, 247, 0.45)",shadow:"0 30px 80px rgba(40, 50, 100, 0.18)",mist:"rgba(255, 255, 255, 0.55)"}},{id:"daheim",name:"Daheim",hint:"Wie eine Smart-Home-App: rauchige Glaskacheln \xFCber warmem, unscharfem Himmel, gro\xDFe runde Ecken",tiles:!0,shared:{...x,display:`-apple-system, "SF Pro Display", ${S}`,sans:`-apple-system, "SF Pro Text", ${S}`,"clock-weight":"600","clock-track":"-0.03em","card-radius":"28px"},dark:{...m,bg:"#3a2f45","bg-art":"radial-gradient(80% 46% at 72% 100%, rgba(255, 150, 80, 0.55), transparent 68%), radial-gradient(60% 50% at 12% 92%, rgba(150, 60, 70, 0.55), transparent 70%), linear-gradient(180deg, #131c36 0%, #2c3358 34%, #5b4465 62%, #7a4a4a 84%, #4a2c30 100%)",ink:"#ffffff","ink-2":"rgba(255, 255, 255, 0.78)","ink-3":"rgba(255, 255, 255, 0.58)",line:"rgba(255, 255, 255, 0.18)",surface:"rgba(255, 255, 255, 0.12)",accent:"#ffcc00","accent-soft":"rgba(255, 204, 0, 0.2)",cold:"#5ac8fa",good:"#34c759",alert:"#ff9f0a",card:"rgba(22, 18, 38, 0.42)","card-border":"1px solid rgba(255, 255, 255, 0.1)","card-filter":"blur(30px) saturate(1.6)","card-shadow":"inset 0 1px 0 rgba(255, 255, 255, 0.16), 0 10px 30px rgba(40, 25, 10, 0.18)",panel:"rgba(44, 36, 58, 0.8)",chip:"rgba(40, 38, 62, 0.55)",veil:"rgba(24, 20, 40, 0.38)",shadow:"0 24px 60px rgba(40, 25, 10, 0.35)",mist:"rgba(255, 255, 255, 0.1)"},light:{...k,bg:"#eef1ee","bg-art":"radial-gradient(75% 50% at 78% 104%, rgba(255, 196, 120, 0.6), transparent 70%), radial-gradient(60% 45% at 14% 100%, rgba(255, 220, 186, 0.7), transparent 72%), linear-gradient(180deg, #bcdcf4 0%, #d9eaf5 42%, #f6eee0 78%, #fbe6cb 100%)",ink:"#14202c","ink-2":"rgba(20, 32, 44, 0.74)","ink-3":"rgba(20, 32, 44, 0.56)",line:"rgba(20, 32, 44, 0.12)",surface:"rgba(255, 255, 255, 0.6)",accent:"#d98200","accent-soft":"rgba(255, 170, 30, 0.2)",cold:"#0f7fbf",good:"#1f8a43",alert:"#cf4a12",card:"rgba(255, 255, 255, 0.72)","card-border":"1px solid rgba(255, 255, 255, 0.8)","card-filter":"blur(30px) saturate(1.4)","card-shadow":"0 12px 34px rgba(60, 90, 120, 0.12)",panel:"rgba(255, 255, 255, 0.92)",chip:"rgba(255, 255, 255, 0.72)",veil:"rgba(226, 236, 242, 0.5)",shadow:"0 24px 60px rgba(60, 90, 120, 0.2)",mist:"rgba(255, 255, 255, 0.4)"}},{id:"aurora",name:"Aurora",hint:"Ruhig flie\xDFende Farben wie Nordlicht",shared:{...x,display:u("outfit"),"clock-weight":"200","clock-track":"-0.03em"},dark:{...m,bg:"#060a14","bg-art":y("rgba(60, 220, 170, 0.36)","rgba(130, 90, 255, 0.36)","rgba(40, 120, 255, 0.3)"),"flow-1":"rgba(60, 220, 170, 0.42)","flow-2":"rgba(130, 90, 255, 0.4)","flow-3":"rgba(40, 120, 255, 0.34)",ink:"#eef3f7","ink-2":"rgba(238, 243, 247, 0.7)","ink-3":"rgba(238, 243, 247, 0.45)",line:"rgba(238, 243, 247, 0.12)",surface:"rgba(238, 243, 247, 0.06)",accent:"#7fe0c4","accent-soft":"rgba(127, 224, 196, 0.14)",good:"#b4ec8a",cold:"#8fb8ff",card:"rgba(255, 255, 255, 0.06)","card-border":"1px solid rgba(255, 255, 255, 0.1)","card-filter":"blur(18px) saturate(1.4)",panel:"rgba(12, 18, 32, 0.85)",chip:"rgba(12, 18, 32, 0.6)",veil:"rgba(6, 10, 20, 0.5)"},light:{...k,bg:"#f7f3ef","bg-art":y("rgba(255, 175, 125, 0.7)","rgba(190, 150, 255, 0.66)","rgba(120, 220, 195, 0.62)"),"flow-1":"rgba(255, 175, 125, 0.72)","flow-2":"rgba(190, 150, 255, 0.68)","flow-3":"rgba(120, 220, 195, 0.64)",ink:"#1b1820","ink-2":"rgba(27, 24, 32, 0.64)","ink-3":"rgba(27, 24, 32, 0.42)",line:"rgba(27, 24, 32, 0.09)",surface:"rgba(255, 255, 255, 0.45)",accent:"#7457d6","accent-soft":"rgba(116, 87, 214, 0.12)",cold:"#2f6bce",card:"rgba(255, 255, 255, 0.45)","card-border":"1px solid rgba(255, 255, 255, 0.75)","card-filter":"blur(18px) saturate(1.3)",panel:"rgba(255, 252, 249, 0.85)",chip:"rgba(255, 252, 249, 0.65)",veil:"rgba(247, 243, 239, 0.5)",mist:"rgba(255, 255, 255, 0.5)"}},{id:"editorial",name:"Editorial",hint:"Wie ein Magazin: gro\xDFe Serifen, Papier, feine Linien",shared:{...x,"text-adjust":"0.58",...ea,display:u("instrument"),"clock-weight":"400","clock-track":"-0.01em","card-rule":"1.5px solid currentColor"},dark:{...m,bg:"#25131a",ink:"#ece5d8","ink-2":"rgba(236, 229, 216, 0.68)","ink-3":"rgba(236, 229, 216, 0.44)",line:"rgba(236, 229, 216, 0.16)",surface:"rgba(236, 229, 216, 0.05)",accent:"#e08d63","accent-soft":"rgba(224, 141, 99, 0.14)",alert:"#f0604f",good:"#a6b98a",panel:"rgba(44, 24, 32, 0.96)",chip:"rgba(37, 19, 26, 0.72)",veil:"rgba(20, 9, 13, 0.55)"},light:{...k,bg:"#f8e7da",ink:"#1c1915","ink-2":"rgba(28, 25, 21, 0.7)","ink-3":"rgba(28, 25, 21, 0.48)",line:"rgba(28, 25, 21, 0.16)",surface:"rgba(28, 25, 21, 0.05)",accent:"#a8432a","accent-soft":"rgba(168, 67, 42, 0.1)",cold:"#2f5d8a",alert:"#b5172f",good:"#3f7a4b",panel:"rgba(252, 239, 229, 0.97)",chip:"rgba(252, 239, 229, 0.85)",veil:"rgba(248, 231, 218, 0.6)",shadow:"0 30px 80px rgba(40, 30, 20, 0.14)"}},{id:"pixel",name:"Pixel",hint:"LED-Punktmatrix wie eine Pixel-Uhr \u2013 kr\xE4ftige Farben auf Schwarz",shared:{wide:"0.7",hour:"0.89",...x,"time-col":"calc(108px * var(--af-fs, 1))",display:u("doto"),sans:u("geist"),"clock-weight":"800","clock-track":"0.02em","card-radius":"18px","label-weight":"800","label-track":"0.12em","bar-h":"12px","bar-radius":"0","bar-mask":"repeating-linear-gradient(90deg, #000 0 6px, transparent 6px 9px)","curve-dash":"1 7","curve-w":"4","curve-area":"0"},dark:{...m,bg:"#000000","bg-art":"radial-gradient(rgba(255, 255, 255, 0.055) 1.2px, transparent 1.6px)","bg-size":"9px 9px",ink:"#f4f4f4","ink-2":"rgba(244, 244, 244, 0.68)","ink-3":"rgba(244, 244, 244, 0.42)",line:"rgba(255, 255, 255, 0.1)",surface:"rgba(255, 255, 255, 0.05)",accent:"#ffc21a","accent-soft":"rgba(255, 194, 26, 0.16)",cold:"#3fb6ff",good:"#3ddc84",alert:"#ff5146",card:"#0b0b0b","card-border":"1px solid #1f1f1f","label-color":"var(--af-accent-text)",glow:"0 0 18px rgba(255, 255, 255, 0.22)",colon:"var(--af-accent)","colon-opacity":"1",panel:"rgba(12, 12, 12, 0.96)",chip:"rgba(0, 0, 0, 0.75)",veil:"rgba(0, 0, 0, 0.55)"},light:{...k,bg:"#e9e9e6","bg-art":"radial-gradient(rgba(0, 0, 0, 0.06) 1.2px, transparent 1.6px)","bg-size":"9px 9px",ink:"#111111","ink-2":"rgba(17, 17, 17, 0.66)","ink-3":"rgba(17, 17, 17, 0.44)",line:"rgba(17, 17, 17, 0.1)",surface:"rgba(255, 255, 255, 0.6)",accent:"#d9480f","accent-soft":"rgba(217, 72, 15, 0.12)",cold:"#1971c2",good:"#2b8a3e",alert:"#e03131",card:"#ffffff","card-border":"1px solid rgba(0, 0, 0, 0.08)","label-color":"var(--af-accent-text)",colon:"var(--af-accent)","colon-opacity":"1"}},{id:"arcade",name:"Arcade",hint:"Neon wie in der Spielhalle: Magenta, T\xFCrkis, Leuchtschrift, Raster am Horizont",shared:{wide:"0.7",hour:"0.89",...x,"time-col":"calc(108px * var(--af-fs, 1))",display:u("doto"),sans:u("space-grotesk"),"clock-weight":"900","clock-track":"0.04em","card-radius":"6px","label-weight":"900","label-track":"0.18em","bar-h":"12px","bar-radius":"0","bar-mask":"repeating-linear-gradient(90deg, #000 0 6px, transparent 6px 9px)","curve-dash":"1 7","curve-w":"4","curve-area":"0"},dark:{...m,bg:"#0a0518","bg-art":"radial-gradient(80% 45% at 50% 100%, rgba(255, 61, 242, 0.28), transparent 70%), repeating-linear-gradient(90deg, rgba(0, 229, 255, 0.07) 0 1px, transparent 1px 64px), linear-gradient(180deg, transparent 58%, rgba(255, 61, 242, 0.1))",ink:"#f6f0ff","ink-2":"rgba(246, 240, 255, 0.72)","ink-3":"rgba(246, 240, 255, 0.48)",line:"rgba(255, 61, 242, 0.25)",surface:"rgba(255, 61, 242, 0.06)",accent:"#ff3df2","accent-soft":"rgba(255, 61, 242, 0.18)",cold:"#00e5ff",good:"#39ff88",alert:"#ff5c5c",card:"rgba(20, 8, 42, 0.72)","card-border":"1px solid rgba(255, 61, 242, 0.5)","card-shadow":"0 0 26px rgba(255, 61, 242, 0.22), inset 0 0 22px rgba(0, 229, 255, 0.07)","label-color":"var(--af-cold)",glow:"0 0 6px var(--af-accent), 0 0 24px rgba(255, 61, 242, 0.55)",colon:"var(--af-cold)","colon-opacity":"1",panel:"rgba(16, 6, 34, 0.94)",chip:"rgba(16, 6, 34, 0.72)",veil:"rgba(10, 5, 24, 0.55)",mist:"rgba(255, 61, 242, 0.08)"},light:{...k,bg:"#f7f2ff","bg-art":"radial-gradient(80% 45% at 50% 100%, rgba(195, 0, 159, 0.14), transparent 70%), repeating-linear-gradient(90deg, rgba(0, 136, 168, 0.07) 0 1px, transparent 1px 64px)",ink:"#1a0b2e","ink-2":"rgba(26, 11, 46, 0.68)","ink-3":"rgba(26, 11, 46, 0.46)",line:"rgba(195, 0, 159, 0.2)",surface:"rgba(255, 255, 255, 0.6)",accent:"#c3009f","accent-soft":"rgba(195, 0, 159, 0.12)",cold:"#007794",good:"#1f9d55",alert:"#d6336c",card:"rgba(255, 255, 255, 0.8)","card-border":"1px solid rgba(195, 0, 159, 0.35)","card-shadow":"0 0 22px rgba(195, 0, 159, 0.12)","label-color":"var(--af-cold)",glow:"0 0 14px rgba(195, 0, 159, 0.3)",colon:"var(--af-cold)","colon-opacity":"1"}},{id:"cockpit",name:"Cockpit",hint:"Wie ein modernes Auto-Display: tiefes Grau, klare Karten, ein Blau",tiles:!0,shared:{...x,"bar-h":"12px","bar-radius":"0","bar-fill":"var(--af-accent)","bar-mask":"repeating-linear-gradient(90deg, #000 0 2px, transparent 2px 5px)",display:u("geist"),sans:u("geist"),"clock-weight":"250","clock-track":"-0.04em","card-radius":"22px","card-pad":"34px","label-case":"none","label-track":"0","label-weight":"500"},dark:{...m,bg:"#080b12","bg-art":"linear-gradient(180deg, var(--af-bg) 0 97.6%, transparent 97.6%), repeating-linear-gradient(90deg, color-mix(in srgb, var(--af-ink) 35%, transparent) 0 1px, transparent 1px 2.0833%)",ink:"#f2f3f5","ink-2":"rgba(242, 243, 245, 0.62)","ink-3":"rgba(242, 243, 245, 0.4)",line:"rgba(242, 243, 245, 0.08)",surface:"rgba(242, 243, 245, 0.05)",accent:"#4d7cfe","accent-soft":"rgba(77, 124, 254, 0.16)",cold:"#4d7cfe",good:"#3ecf8e",alert:"#e5484d",card:"#121722","card-border":"0 solid transparent","card-shadow":"0 1px 0 rgba(255, 255, 255, 0.04) inset",panel:"rgba(23, 25, 28, 0.97)",chip:"rgba(23, 25, 28, 0.85)",veil:"rgba(11, 12, 13, 0.55)"},light:{...k,bg:"#e3e7ec","bg-art":"linear-gradient(180deg, var(--af-bg) 0 97.6%, transparent 97.6%), repeating-linear-gradient(90deg, color-mix(in srgb, var(--af-ink) 35%, transparent) 0 1px, transparent 1px 2.0833%)",ink:"#171a20","ink-2":"rgba(23, 26, 32, 0.62)","ink-3":"rgba(23, 26, 32, 0.42)",line:"rgba(23, 26, 32, 0.08)",surface:"rgba(23, 26, 32, 0.04)",accent:"#3e6ae1","accent-soft":"rgba(62, 106, 225, 0.12)",cold:"#3e6ae1",good:"#1f9d6b",alert:"#d93036",card:"#ffffff","card-border":"0 solid transparent","card-shadow":"0 1px 2px rgba(23, 26, 32, 0.06), 0 8px 24px rgba(23, 26, 32, 0.05)",panel:"rgba(255, 255, 255, 0.97)",chip:"rgba(255, 255, 255, 0.85)"}},{id:"axel",name:"Axel",hint:"Wie ein Sprachassistent mit Bildschirm: k\xFChles Blaugrau mit weichem Verlauf, Milchglas-Kacheln, Cyan als Akzent \u2013 dunkel in Nachtblau",tiles:!0,shared:{...x,display:S,"clock-weight":"400","clock-track":"-0.02em","card-radius":"16px","card-pad":"22px","label-case":"none","label-track":"0","label-weight":"600","label-color":"var(--af-ink-2)"},dark:{...m,bg:"#0e1922","bg-art":y("rgba(40, 110, 140, 0.45)","rgba(30, 70, 110, 0.4)","rgba(190, 140, 90, 0.18)"),ink:"#f2f7fa","ink-2":"rgba(242, 247, 250, 0.72)","ink-3":"rgba(242, 247, 250, 0.48)",line:"rgba(255, 255, 255, 0.1)",surface:"rgba(255, 255, 255, 0.08)",accent:"#1fc6e8","accent-soft":"rgba(31, 198, 232, 0.16)",cold:"#5fb8e6",good:"#3bc47a",alert:"#ff6a5c",card:"rgba(30, 48, 62, 0.62)","card-border":"0 solid transparent","card-filter":"blur(24px) saturate(1.3)","card-shadow":"none",panel:"rgba(24, 38, 50, 0.95)",chip:"rgba(24, 38, 50, 0.8)",veil:"rgba(14, 25, 34, 0.5)"},light:{...k,bg:"#d6e1e8","bg-art":y("rgba(255, 255, 255, 0.7)","rgba(150, 190, 210, 0.5)","rgba(235, 215, 190, 0.45)"),ink:"#14232e","ink-2":"rgba(20, 35, 46, 0.7)","ink-3":"rgba(20, 35, 46, 0.48)",line:"rgba(20, 35, 46, 0.1)",surface:"rgba(255, 255, 255, 0.6)",accent:"#0a8fb3","accent-soft":"rgba(10, 143, 179, 0.14)",cold:"#176795",good:"#1f9d55",alert:"#ba281d",card:"rgba(255, 255, 255, 0.66)","card-border":"0 solid transparent","card-filter":"blur(24px) saturate(1.3)","card-shadow":"0 2px 12px rgba(20, 50, 70, 0.08)",panel:"rgba(255, 255, 255, 0.95)",chip:"rgba(255, 255, 255, 0.78)",veil:"rgba(214, 225, 232, 0.5)"}},{id:"wohnapp",name:"Wohn-App",hint:"Wie eine Smart-Home-App: helles Grau, wei\xDFe Kacheln mit runden Ecken, kr\xE4ftige Statuspunkte \u2013 dunkel als Anthrazit",tiles:!0,shared:{...x,"bar-h":"10px","bar-radius":"5px","curve-w":"3.5","tile-hero":"linear-gradient(155deg, color-mix(in srgb, var(--af-accent) 79%, #0a1440), color-mix(in srgb, var(--af-accent) 62%, #0a1440))",display:S,"clock-weight":"700","clock-track":"-0.03em","card-radius":"20px","card-pad":"24px","label-case":"none","label-track":"0","label-weight":"700","label-color":"var(--af-ink)"},dark:{...m,bg:"#141518",ink:"#f5f6f8","ink-2":"rgba(245, 246, 248, 0.7)","ink-3":"rgba(245, 246, 248, 0.45)",line:"rgba(255, 255, 255, 0.08)",surface:"#2a2c32",accent:"#3d8bff","accent-soft":"rgba(61, 139, 255, 0.16)",cold:"#4fb3ff",good:"#3ddc6a",alert:"#ff5a4f",card:"#232529","card-border":"0 solid transparent","card-filter":"none","card-shadow":"none",panel:"rgba(35, 37, 41, 0.96)",chip:"rgba(35, 37, 41, 0.92)",veil:"rgba(20, 21, 24, 0.5)"},light:{...k,bg:"#f1f2f6",ink:"#15171c","ink-2":"rgba(21, 23, 28, 0.66)","ink-3":"rgba(21, 23, 28, 0.44)",line:"rgba(21, 23, 28, 0.08)",surface:"#ffffff",accent:"#2f7cf6","accent-soft":"rgba(47, 124, 246, 0.12)",cold:"#147bb3",good:"#1fb85a",alert:"#e41f11",card:"#ffffff","card-border":"0 solid transparent","card-filter":"none","card-shadow":"0 2px 10px rgba(20, 30, 60, 0.07)",panel:"rgba(255, 255, 255, 0.97)",chip:"rgba(255, 255, 255, 0.94)",veil:"rgba(241, 242, 246, 0.5)"}},{id:"klartext",air:.75,name:"Klartext",hint:"Gro\xDFe, kr\xE4ftige Schrift mit starkem Kontrast \u2013 gut lesbar aus der Ferne",shared:{...x,face:"var(--af-ink)","face-shadow":"none","face-ink":"var(--af-bg)","face-pad":"0.06em 0.14em 0.08em","face-size":"160px",display:S,"clock-weight":"650","clock-track":"-0.03em","card-radius":"20px","label-case":"none","label-track":"0","label-weight":"700","label-color":"var(--af-ink-2)",fs:"1.2",c2:"0.92",c3:"0.78","bar-h":"10px","curve-w":"4"},dark:{...m,bg:"#000000",ink:"#ffffff","ink-2":"rgba(255, 255, 255, 0.9)","ink-3":"rgba(255, 255, 255, 0.74)",line:"rgba(255, 255, 255, 0.35)",surface:"rgba(255, 255, 255, 0.08)",accent:"#ffd60a","accent-soft":"rgba(255, 214, 10, 0.2)",cold:"#64d2ff",good:"#32d74b",alert:"#ff453a",card:"#111111","card-border":"2px solid rgba(255, 255, 255, 0.35)",colon:"var(--af-accent)","colon-opacity":"1"},light:{...k,bg:"#ffffff",ink:"#000000","ink-2":"rgba(0, 0, 0, 0.88)","ink-3":"rgba(0, 0, 0, 0.72)",line:"rgba(0, 0, 0, 0.35)",surface:"rgba(0, 0, 0, 0.05)",accent:"#0040dd","accent-soft":"rgba(0, 64, 221, 0.12)",cold:"#0071a4",good:"#007d2a",alert:"#c1001a",card:"#f2f2f2","card-border":"2px solid rgba(0, 0, 0, 0.3)",colon:"var(--af-accent)","colon-opacity":"1"}},{id:"fallblatt",name:"Fallblatt",hint:"Wie eine alte Bahnhofstafel: Uhr und Abfahrten auf klappernden Bl\xE4ttern",tiles:!0,flap:!0,shared:{...x,face:"linear-gradient(transparent calc(50% - 1px), rgba(0, 0, 0, 0.75) 0 calc(50% + 2px), transparent 0), var(--af-flap-bg)","face-ink":"var(--af-flap-ink)","face-shadow":"none","face-pad":"0.1em 0.14em","face-radius":"0.08em","face-size":"150px","bar-h":"14px","bar-radius":"2px","bar-fill":"var(--af-accent)","bar-mask":"repeating-linear-gradient(90deg, #000 0 11px, transparent 11px 14px)","curve-w":"3.5","curve-area":"0",display:S,"clock-weight":"700","clock-track":"0","card-radius":"10px","card-pad":"28px","label-weight":"700","label-track":"0.2em","label-color":"var(--af-accent-text)","flap-bg":"linear-gradient(180deg, #2a2b2e 0%, #232427 50%, #1d1e21 50%, #252629 100%)","flap-ink":"#f4f1e8"},dark:{...m,bg:"#101112",ink:"#f4f1e8","ink-2":"rgba(244, 241, 232, 0.7)","ink-3":"rgba(244, 241, 232, 0.46)",line:"rgba(244, 241, 232, 0.1)",surface:"rgba(244, 241, 232, 0.05)",accent:"#f5c400","accent-soft":"rgba(245, 196, 0, 0.16)",cold:"#7fb3e6",good:"#7ccf8a",alert:"#ff6a4d",card:"#18191b","card-border":"1px solid rgba(255, 255, 255, 0.06)",colon:"var(--af-accent)","colon-opacity":"1"},light:{...k,bg:"#e8e6e0",ink:"#18191b","ink-2":"rgba(24, 25, 27, 0.7)","ink-3":"rgba(24, 25, 27, 0.46)",line:"rgba(24, 25, 27, 0.1)",surface:"rgba(255, 255, 255, 0.6)",accent:"#b88a00","accent-soft":"rgba(184, 138, 0, 0.14)",cold:"#2f6fa8",good:"#2f8a4b",alert:"#c4432b",card:"#f7f6f2","card-border":"1px solid rgba(0, 0, 0, 0.08)",colon:"var(--af-accent)","colon-opacity":"1"}},{id:"bauhaus",name:"Bauhaus",hint:"Grundfarben, klare Formen, feine Linien",tiles:!0,shared:{...x,"sym-radius":"50%",display:u("outfit"),sans:u("space-grotesk"),"clock-weight":"800","clock-track":"-0.03em","card-radius":"0px","label-weight":"800","label-track":"0.14em","bar-h":"6px","bar-radius":"0","bar-fill":"var(--af-accent)","curve-w":"2.5","curve-area":"0"},dark:{...m,bg:"#17181d","bg-art":"radial-gradient(circle at 90% 96%, #c9a227 0 10%, transparent 10.12%), radial-gradient(circle at 57% -2%, #b53a28 0 6%, transparent 6.12%), linear-gradient(90deg, transparent 74%, rgba(91, 136, 217, 0.7) 74% 74.25%, transparent 74.25%)","bg-art-1":"#c9a227","bg-art-2":"#b53a28","bg-art-3":"rgba(91, 136, 217, 0.7)",ink:"#f2ead8","ink-2":"rgba(242, 234, 216, 0.74)","ink-3":"rgba(242, 234, 216, 0.5)",line:"rgba(242, 234, 216, 0.2)",surface:"rgba(242, 234, 216, 0.06)",accent:"#e04a35","accent-soft":"rgba(224, 74, 53, 0.16)",cold:"#5b88d9",good:"#e9b931",card:"#202020","card-border":"1.5px solid rgba(242, 234, 216, 0.7)","card-shadow":"none",colon:"var(--af-accent)","colon-opacity":"1"},light:{...k,bg:"#efe7d6","bg-art":"radial-gradient(circle at 90% 96%, #f0b323 0 10%, transparent 10.12%), radial-gradient(circle at 57% -2%, #d33f2b 0 6%, transparent 6.12%), linear-gradient(90deg, transparent 74%, #1d4e9e 74% 74.25%, transparent 74.25%)","bg-art-1":"#f0b323","bg-art-2":"#d33f2b","bg-art-3":"#1d4e9e",ink:"#111111","ink-2":"rgba(17, 17, 17, 0.72)","ink-3":"rgba(17, 17, 17, 0.5)",line:"rgba(17, 17, 17, 0.25)",surface:"rgba(255, 255, 255, 0.6)",accent:"#d33f2b","accent-soft":"rgba(211, 63, 43, 0.12)",cold:"#1d4e9e",good:"#c48a00",card:"#ffffff","card-border":"1.5px solid #111111","card-shadow":"none",colon:"var(--af-accent)","colon-opacity":"1"}},{id:"softui",name:"Soft-UI",hint:"Weiche, herausgepr\xE4gte Fl\xE4chen aus einem Guss \u2013 ruhig und plastisch",tiles:!0,shared:{...x,"bar-h":"12px","bar-radius":"6px","curve-w":"4",display:u("nunito"),sans:u("nunito"),"clock-weight":"300","clock-track":"-0.03em","card-radius":"30px","label-case":"none","label-track":"0","label-weight":"700"},dark:{...m,"well-dark":"#1e2025","well-light":"#383c45",bg:"#2b2e35",ink:"#e3e6ec","ink-2":"rgba(227, 230, 236, 0.7)","ink-3":"rgba(227, 230, 236, 0.46)",line:"rgba(255, 255, 255, 0.07)",surface:"rgba(255, 255, 255, 0.04)",accent:"#8f9bff","accent-soft":"rgba(143, 155, 255, 0.16)",good:"#8fd6b8",card:"#2b2e35","card-border":"0 solid transparent","card-shadow":"9px 9px 18px #1e2025, -9px -9px 18px #383c45"},light:{...k,"well-dark":"#c3c8d1","well-light":"#ffffff",bg:"#e6e9ef",ink:"#3b4252","ink-2":"rgba(59, 66, 82, 0.72)","ink-3":"rgba(59, 66, 82, 0.48)",line:"rgba(59, 66, 82, 0.08)",surface:"rgba(255, 255, 255, 0.4)",accent:"#5b6cff","accent-soft":"rgba(91, 108, 255, 0.12)",good:"#2f9a78",card:"#e6e9ef","card-border":"0 solid transparent","card-shadow":"10px 10px 22px #c3c8d1, -10px -10px 22px #ffffff"}},{id:"boho",name:"Boho",hint:"Terrakotta, Sand und Salbei, weiche B\xF6gen und eine elegante Serifenschrift",tiles:!0,shared:{...x,"sym-radius":"27px 27px 8px 8px","bar-h":"12px","bar-radius":"6px","curve-w":"4.5",display:u("playfair"),sans:u("jakarta"),"clock-weight":"500","clock-track":"-0.01em","card-radius":"28px","label-case":"none","label-track":"0.02em","label-weight":"600","label-color":"var(--af-accent-text)"},dark:{...m,bg:"#36201a","bg-art":"radial-gradient(circle at 90% 104%, transparent 0 11%, color-mix(in srgb, var(--af-accent) 80%, transparent) 11.06% 11.24%, transparent 11.3% 13.8%, color-mix(in srgb, var(--af-accent) 60%, transparent) 13.86% 14.04%, transparent 14.1% 16.6%, color-mix(in srgb, var(--af-accent) 42%, transparent) 16.66% 16.84%, transparent 16.9% 19.4%, color-mix(in srgb, var(--af-accent) 26%, transparent) 19.46% 19.64%, transparent 19.7%), radial-gradient(60% 80% at 100% 100%, rgba(224, 154, 116, 0.18) 0 40%, transparent 40.5%), radial-gradient(40% 55% at 100% 100%, rgba(214, 170, 90, 0.16) 0 60%, transparent 60.5%), radial-gradient(30% 30% at 6% 10%, rgba(140, 160, 100, 0.14) 0 50%, transparent 51%)",ink:"#f3e6d6","ink-2":"rgba(243, 230, 214, 0.72)","ink-3":"rgba(243, 230, 214, 0.48)",line:"rgba(243, 230, 214, 0.12)",surface:"rgba(243, 230, 214, 0.05)",accent:"#e09a74","accent-soft":"rgba(224, 154, 116, 0.16)",cold:"#9fbcbc",good:"#a9b77a",alert:"#e07a5f",card:"#452a21","card-border":"0 solid transparent","card-shadow":"0 10px 26px rgba(0, 0, 0, 0.25)"},light:{...k,bg:"#f4dcc6","bg-art":"radial-gradient(circle at 90% 104%, transparent 0 11%, color-mix(in srgb, var(--af-accent) 80%, transparent) 11.06% 11.24%, transparent 11.3% 13.8%, color-mix(in srgb, var(--af-accent) 60%, transparent) 13.86% 14.04%, transparent 14.1% 16.6%, color-mix(in srgb, var(--af-accent) 42%, transparent) 16.66% 16.84%, transparent 16.9% 19.4%, color-mix(in srgb, var(--af-accent) 26%, transparent) 19.46% 19.64%, transparent 19.7%), radial-gradient(60% 80% at 100% 100%, rgba(192, 108, 70, 0.22) 0 40%, transparent 40.5%), radial-gradient(40% 55% at 100% 100%, rgba(224, 169, 86, 0.25) 0 60%, transparent 60.5%), radial-gradient(30% 30% at 6% 10%, rgba(138, 154, 91, 0.2) 0 50%, transparent 51%)",ink:"#3d2b22","ink-2":"rgba(61, 43, 34, 0.72)","ink-3":"rgba(61, 43, 34, 0.48)",line:"rgba(61, 43, 34, 0.1)",surface:"rgba(255, 255, 255, 0.45)",accent:"#b8603c","accent-soft":"rgba(184, 96, 60, 0.12)",cold:"#537576",good:"#6f7f45",alert:"#c0392b",card:"#fbf4ea","card-border":"0 solid transparent","card-shadow":"0 10px 26px rgba(120, 70, 40, 0.08)"}},{id:"landhaus",name:"Landhaus",hint:"Leinen, Salbeigr\xFCn und Creme, klassische Serifen \u2013 gem\xFCtlich wie ein Bauernhaus",tiles:!0,shared:{...x,"bar-h":"6px","bar-mask":"repeating-linear-gradient(90deg, #000 0 12px, transparent 12px 17px)","curve-w":"3","curve-dash":"9 6","curve-area":"0",plate:"var(--af-card)","plate-border":"1px solid color-mix(in srgb, var(--af-accent) 55%, transparent)","plate-shadow":"inset 0 0 0 8px var(--af-bg), inset 0 0 0 9px color-mix(in srgb, var(--af-accent) 55%, transparent)","plate-top":"60px","plate-pad":"44px 88px 52px","plate-pad-tall":"44px 32px 52px",display:u("newsreader"),"num-drop":"0.12em",sans:u("manrope"),"clock-weight":"400","clock-track":"-0.01em","card-radius":"12px","label-weight":"700","label-track":"0.16em","label-color":"var(--af-accent-text)","bg-size":"56px 56px, 56px 56px, 3px 3px, 3px 3px"},dark:{...m,bg:"#1d211b","bg-art":"linear-gradient(90deg, color-mix(in srgb, var(--af-accent) 4%, transparent) 50%, transparent 50%), linear-gradient(color-mix(in srgb, var(--af-accent) 4%, transparent) 50%, transparent 50%), linear-gradient(rgba(255, 255, 255, 0.025) 1px, transparent 1px), linear-gradient(90deg, rgba(255, 255, 255, 0.025) 1px, transparent 1px)",ink:"#ece6d6","ink-2":"rgba(236, 230, 214, 0.72)","ink-3":"rgba(236, 230, 214, 0.48)",line:"rgba(236, 230, 214, 0.12)",surface:"rgba(236, 230, 214, 0.05)",accent:"#a8bd8c","accent-soft":"rgba(168, 189, 140, 0.16)",cold:"#9ab5c4",alert:"#d98a6a",good:"#7fcf74",card:"#262b23","card-border":"1px solid rgba(236, 230, 214, 0.1)"},light:{...k,bg:"#f4efe4","bg-art":"linear-gradient(90deg, color-mix(in srgb, var(--af-accent) 4%, transparent) 50%, transparent 50%), linear-gradient(color-mix(in srgb, var(--af-accent) 4%, transparent) 50%, transparent 50%), linear-gradient(rgba(120, 100, 70, 0.045) 1px, transparent 1px), linear-gradient(90deg, rgba(120, 100, 70, 0.045) 1px, transparent 1px)",ink:"#3a3426","ink-2":"rgba(58, 52, 38, 0.72)","ink-3":"rgba(58, 52, 38, 0.48)",line:"rgba(58, 52, 38, 0.12)",surface:"rgba(255, 255, 255, 0.55)",accent:"#6f8a5b","accent-soft":"rgba(111, 138, 91, 0.13)",cold:"#577489",alert:"#b0573a",good:"#3d8f38",card:"#fbf8f1","card-border":"1px solid #e3d9c4"}},{id:"galerie",air:1.35,name:"Galerie",hint:"Wie ein Ausstellungsraum: Spots von der Decke, Fotos im Passepartout, still und ohne Zoom \u2013 kleine Schilder statt Kacheln",shared:{...x,"text-adjust":"0.58","bar-h":"3px","bar-radius":"0","bar-fill":"var(--af-ink-2)","curve-w":"1.5","curve-area":"0",display:u("instrument"),sans:u("geist"),"clock-weight":"400","clock-track":"-0.01em","label-track":"0.24em","label-weight":"500",...ea,"photo-inset":"34px 40px","photo-motion":"none"},dark:{...m,bg:"#2a1f2d","bg-art":"radial-gradient(26% 62% at 24% -12%, rgba(255, 236, 205, 0.17), transparent 72%), radial-gradient(26% 62% at 76% -12%, rgba(255, 236, 205, 0.17), transparent 72%), linear-gradient(180deg, transparent 96%, rgba(0, 0, 0, 0.42) 96%)",ink:"#f1eee8","ink-2":"rgba(241, 238, 232, 0.7)","ink-3":"rgba(241, 238, 232, 0.46)",line:"rgba(241, 238, 232, 0.14)",accent:"#c8b89a","accent-soft":"rgba(200, 184, 154, 0.14)",good:"#8cc79a","card-rule":"1px solid rgba(241, 238, 232, 0.22)","photo-frame":"0 0 0 22px #f4f1ea, 0 0 0 23px rgba(0, 0, 0, 0.6), 0 30px 70px rgba(0, 0, 0, 0.55)"},light:{...k,bg:"#f4f4f3","bg-art":"radial-gradient(26% 62% at 24% -12%, rgba(255, 255, 255, 0.95), transparent 72%), radial-gradient(26% 62% at 76% -12%, rgba(255, 255, 255, 0.95), transparent 72%), linear-gradient(180deg, transparent 96%, rgba(40, 35, 25, 0.08) 96%)",ink:"#1c1c1b","ink-2":"rgba(28, 28, 27, 0.66)","ink-3":"rgba(28, 28, 27, 0.44)",line:"rgba(28, 28, 27, 0.12)",accent:"#7d6a4f","accent-soft":"rgba(125, 106, 79, 0.12)",good:"#56794e","card-rule":"1px solid rgba(28, 28, 27, 0.2)","photo-frame":"0 0 0 22px #ffffff, 0 0 0 23px rgba(40, 35, 25, 0.35), 0 26px 60px rgba(40, 35, 25, 0.22)"}},{id:"papier",name:"Papier",hint:"Schwarz auf Papier: Papierton mit feiner Struktur, schwarze Linien, Serifenschrift \u2013 wie gedruckt",tiles:!0,shared:{...x,display:u("newsreader"),"num-drop":"0.12em",sans:u("inter"),"clock-weight":"400","clock-track":"-0.02em","card-radius":"0px","label-weight":"700","label-track":"0.14em","photo-motion":"none","bar-h":"3px","bar-radius":"0","bar-fill":"var(--af-ink)","curve-w":"1.5","curve-area":"0"},dark:{...m,bg:"#1c1712","bg-art":"url('data:image/svg+xml,%3Csvg xmlns=%22http://www.w3.org/2000/svg%22 width=%22220%22 height=%22220%22%3E%3Cfilter id=%22p%22%3E%3CfeTurbulence type=%22fractalNoise%22 baseFrequency=%220.8%22 numOctaves=%223%22 stitchTiles=%22stitch%22/%3E%3CfeColorMatrix values=%220 0 0 0 1 0 0 0 0 1 0 0 0 0 1 0.07 0 0 0 0%22/%3E%3C/filter%3E%3Crect width=%22100%25%22 height=%22100%25%22 filter=%22url(%23p)%22/%3E%3C/svg%3E')",ink:"#efe8d8","ink-2":"rgba(239, 232, 216, 0.82)","ink-3":"rgba(239, 232, 216, 0.62)",line:"rgba(239, 232, 216, 0.4)",surface:"transparent",accent:"#efe8d8","accent-soft":"rgba(255, 255, 255, 0.12)",cold:"#efe8d8",alert:"#efe8d8",good:"#efe8d8",card:"transparent","card-tint":"transparent","card-border":"1.5px solid #efe8d8","card-shadow":"none","card-filter":"none","colon-opacity":"1"},light:{...k,bg:"#e9e5da","bg-art":"url('data:image/svg+xml,%3Csvg xmlns=%22http://www.w3.org/2000/svg%22 width=%22220%22 height=%22220%22%3E%3Cfilter id=%22p%22%3E%3CfeTurbulence type=%22fractalNoise%22 baseFrequency=%220.8%22 numOctaves=%223%22 stitchTiles=%22stitch%22/%3E%3CfeColorMatrix values=%220 0 0 0 0.35 0 0 0 0 0.29 0 0 0 0 0.2 0.16 0 0 0 0%22/%3E%3C/filter%3E%3Crect width=%22100%25%22 height=%22100%25%22 filter=%22url(%23p)%22/%3E%3C/svg%3E')",ink:"#231c13","ink-2":"rgba(35, 28, 19, 0.78)","ink-3":"rgba(35, 28, 19, 0.58)",line:"rgba(35, 28, 19, 0.36)",surface:"transparent",accent:"#231c13","accent-soft":"rgba(0, 0, 0, 0.08)",cold:"#231c13",alert:"#231c13",good:"#231c13",card:"transparent","card-tint":"transparent","card-border":"1.5px solid #231c13","card-shadow":"none","card-filter":"none","colon-opacity":"1"}},{id:"analog",name:"Analog",hint:"Wie gedruckt: feines Papierkorn, Serifen-Ziffern, Zinnober als Druckfarbe, feine Linien statt Schatten",tiles:!0,shared:{...x,display:je,"clock-weight":"400","clock-track":"-0.03em","card-radius":"4px","card-pad":"26px","label-weight":"600","label-track":"0.18em","label-color":"var(--af-accent-text)","bar-h":"3px","bar-radius":"0","bar-fill":"var(--af-accent)","curve-w":"1.5","curve-area":"0"},dark:{...m,bg:"#16242f","bg-art":"url('data:image/svg+xml,%3Csvg xmlns=%22http://www.w3.org/2000/svg%22 width=%22220%22 height=%22220%22%3E%3Cfilter id=%22p%22%3E%3CfeTurbulence type=%22fractalNoise%22 baseFrequency=%220.85%22 numOctaves=%223%22 stitchTiles=%22stitch%22/%3E%3CfeColorMatrix values=%220 0 0 0 1 0 0 0 0 0.95 0 0 0 0 0.88 0.045 0 0 0 0%22/%3E%3C/filter%3E%3Crect width=%22100%25%22 height=%22100%25%22 filter=%22url(%23p)%22/%3E%3C/svg%3E')",ink:"#ece5d8","ink-2":"rgba(236, 229, 216, 0.72)","ink-3":"rgba(236, 229, 216, 0.5)",line:"rgba(236, 229, 216, 0.16)",surface:"rgba(236, 229, 216, 0.03)",accent:"#ec6a4c","accent-soft":"rgba(236, 106, 76, 0.14)",cold:"#8fb0c8",good:"#9bbf8a",alert:"#ec6a4c",card:"rgba(236, 229, 216, 0.025)","card-tint":"transparent","card-border":"1px solid rgba(236, 229, 216, 0.2)","card-shadow":"none","card-filter":"none","flap-bg":"linear-gradient(180deg, #2c2d30 0%, #27282b 50%, #212225 50%, #292a2d 100%)","flap-ink":"#ece5d8",panel:"rgba(27, 42, 54, 0.97)",chip:"rgba(22, 36, 47, 0.8)",veil:"rgba(22, 36, 47, 0.55)",colon:"var(--af-accent)","colon-opacity":"1"},light:{...k,bg:"#f3eee3","bg-art":"url('data:image/svg+xml,%3Csvg xmlns=%22http://www.w3.org/2000/svg%22 width=%22220%22 height=%22220%22%3E%3Cfilter id=%22p%22%3E%3CfeTurbulence type=%22fractalNoise%22 baseFrequency=%220.85%22 numOctaves=%223%22 stitchTiles=%22stitch%22/%3E%3CfeColorMatrix values=%220 0 0 0 0.35 0 0 0 0 0.29 0 0 0 0 0.2 0.1 0 0 0 0%22/%3E%3C/filter%3E%3Crect width=%22100%25%22 height=%22100%25%22 filter=%22url(%23p)%22/%3E%3C/svg%3E')",ink:"#221d17","ink-2":"rgba(34, 29, 23, 0.72)","ink-3":"rgba(34, 29, 23, 0.52)",line:"rgba(34, 29, 23, 0.16)",surface:"rgba(255, 252, 244, 0.4)",accent:"#b8361a","accent-soft":"rgba(184, 54, 26, 0.1)",cold:"#35607f",good:"#4a7a45",alert:"#b8361a",card:"rgba(255, 252, 244, 0.35)","card-tint":"transparent","card-border":"1px solid rgba(34, 29, 23, 0.22)","card-shadow":"none","card-filter":"none","flap-bg":"linear-gradient(180deg, #fbf8f1 0%, #f4efe4 50%, #ebe5d8 50%, #f2ede2 100%)","flap-ink":"#221d17",panel:"rgba(247, 243, 234, 0.97)",chip:"rgba(243, 238, 227, 0.85)",shadow:"0 20px 50px rgba(60, 45, 20, 0.12)",veil:"rgba(243, 238, 227, 0.55)",colon:"var(--af-accent)","colon-opacity":"1"}},{id:"eink",name:"E-Ink",hint:"F\xFCr E-Ink-Displays: ohne Bewegung und \xDCberg\xE4nge, kr\xE4ftige Schrift, Schwarz-Wei\xDF mit wenigen Graustufen, Fotos in Graustufen",tiles:!0,still:!0,shared:{...x,display:u("inter"),sans:u("inter"),"clock-weight":"600","clock-track":"-0.03em","card-radius":"6px","label-weight":"700","label-track":"0.12em","photo-motion":"none","photo-filter":"grayscale(1) contrast(1.3)",sun:"var(--af-ink)","bin-filter":"grayscale(1)",still:"1","bar-h":"8px","bar-radius":"0","bar-fill":"var(--af-ink)","curve-w":"3.5","curve-area":"0"},light:{pendant:"#a8a8a8",...k,bg:"#ffffff","bg-art":"none",ink:"#000000","ink-2":"#333333","ink-3":"#666666",line:"#999999",surface:"#ffffff",accent:"#000000","accent-soft":"#e6e6e6",cold:"#000000",alert:"#000000",good:"#000000",card:"#ffffff","card-tint":"transparent","card-border":"2px solid #000000","card-shadow":"none","card-filter":"none",panel:"#ffffff",chip:"#ffffff",shadow:"none",veil:"rgba(255, 255, 255, 0.85)",mist:"transparent","colon-opacity":"1"},dark:{...m,bg:"#000000","bg-art":"none",ink:"#ffffff","ink-2":"#cccccc","ink-3":"#999999",line:"#666666",surface:"#000000",accent:"#ffffff","accent-soft":"#333333",cold:"#ffffff",alert:"#ffffff",good:"#ffffff",card:"#000000","card-tint":"transparent","card-border":"2px solid #ffffff","card-shadow":"none","card-filter":"none",panel:"#000000",chip:"#000000",shadow:"none",veil:"rgba(0, 0, 0, 0.85)",mist:"transparent","colon-opacity":"1"}},{id:"artdeco",name:"Art d\xE9co",hint:"Gold auf Schwarz, Strahlen und doppelte Rahmen \u2013 Glanz der Zwanziger",tiles:!0,shared:{...x,"text-adjust":"0.52","bar-h":"10px","bar-radius":"0","bar-fill":"repeating-linear-gradient(90deg, var(--af-accent) 0 2px, transparent 2px 5px)","curve-w":"2","axis-rule":"linear-gradient(90deg, var(--af-accent) 0 calc(50% - 22px), transparent 0 calc(50% + 22px), var(--af-accent) 0) 50% 50% / 100% 2px no-repeat","axis-gem":"var(--af-accent)","axis-pic":"none","axis-crown":"14cqh","card-clip":"polygon(14px 0, calc(100% - 14px) 0, 100% 14px, 100% calc(100% - 14px), calc(100% - 14px) 100%, 14px 100%, 0 calc(100% - 14px), 0 14px)",display:u("cormorant"),sans:u("outfit"),"clock-weight":"500","clock-track":"0.03em","card-radius":"0px","label-weight":"500",hour:"0.89","label-track":"0.32em","label-color":"var(--af-accent-text)"},dark:{...m,bg:"#0a1322","bg-art":"radial-gradient(circle at 50% 0%, transparent 0 9.7%, var(--af-accent) 9.76% 9.86%, transparent 9.92% 10.3%, var(--af-bg) 10.4%), repeating-conic-gradient(from 90deg at 50% 0%, color-mix(in srgb, var(--af-accent) 45%, transparent) 0 0.6deg, transparent 0.6deg 6deg)",ink:"#efe6d2","ink-2":"rgba(239, 230, 210, 0.72)","ink-3":"rgba(239, 230, 210, 0.48)",line:"rgba(201, 164, 92, 0.22)",surface:"rgba(201, 164, 92, 0.04)",accent:"#c9a45c","accent-soft":"rgba(201, 164, 92, 0.14)",good:"#b8c98f",card:"rgba(10, 19, 34, 0.78)","card-border":"1px solid rgba(201, 164, 92, 0.6)","card-shadow":"inset 0 0 0 5px #0a1322, inset 0 0 0 6px rgba(201, 164, 92, 0.35)",glow:"0 0 22px rgba(201, 164, 92, 0.25)",colon:"var(--af-accent)","colon-opacity":"1"},light:{...k,bg:"#f3e4dc","bg-art":"radial-gradient(circle at 50% 0%, transparent 0 9.7%, var(--af-accent) 9.76% 9.86%, transparent 9.92% 10.3%, var(--af-bg) 10.4%), repeating-conic-gradient(from 90deg at 50% 0%, color-mix(in srgb, var(--af-accent) 45%, transparent) 0 0.6deg, transparent 0.6deg 6deg)",ink:"#1a1712","ink-2":"rgba(26, 23, 18, 0.72)","ink-3":"rgba(26, 23, 18, 0.5)",line:"rgba(156, 122, 52, 0.3)",surface:"rgba(255, 255, 255, 0.4)",accent:"#9c7a34","accent-soft":"rgba(156, 122, 52, 0.12)",good:"#5f7a3a",card:"rgba(252, 243, 238, 0.8)","card-border":"1px solid rgba(156, 122, 52, 0.7)","card-shadow":"inset 0 0 0 5px #f3e4dc, inset 0 0 0 6px rgba(156, 122, 52, 0.4)",colon:"var(--af-accent)","colon-opacity":"1"}},{id:"terminal",name:"Terminal",hint:"Gr\xFCne Monitorschrift mit feinen Zeilen \u2013 wie ein Rechner aus den Achtzigern",tiles:!0,shared:{...x,display:Re,sans:Re,"time-col":"calc(108px * var(--af-fs, 1))",wide:"0.72",hour:"0.89","clock-weight":"500","clock-track":"0","card-radius":"0px","label-weight":"500","label-track":"0.12em","bar-h":"12px","bar-radius":"0","bar-mask":"repeating-linear-gradient(90deg, #000 0 6px, transparent 6px 9px)","curve-dash":"1 7","curve-w":"4","curve-area":"0"},dark:{...m,bg:"#030805","bg-art":"repeating-linear-gradient(0deg, rgba(80, 255, 140, 0.035) 0 1px, transparent 1px 3px), radial-gradient(120% 90% at 50% 50%, transparent 58%, rgba(0, 0, 0, 0.65))",ink:"#7dff9b","ink-2":"rgba(125, 255, 155, 0.72)","ink-3":"rgba(125, 255, 155, 0.48)",line:"rgba(125, 255, 155, 0.2)",surface:"rgba(125, 255, 155, 0.04)",accent:"#c6ff7d","accent-soft":"rgba(198, 255, 125, 0.12)",cold:"#7de0ff",alert:"#ffb35c",good:"#7dff9b",card:"rgba(3, 8, 5, 0.6)","card-border":"1px solid rgba(125, 255, 155, 0.35)","card-shadow":"0 0 24px rgba(125, 255, 155, 0.06)",glow:"0 0 10px rgba(125, 255, 155, 0.45)","colon-opacity":"1"},light:{...k,bg:"#eeeee4","bg-art":"repeating-linear-gradient(0deg, rgba(30, 80, 40, 0.04) 0 1px, transparent 1px 3px)",ink:"#173a22","ink-2":"rgba(23, 58, 34, 0.74)","ink-3":"rgba(23, 58, 34, 0.52)",line:"rgba(23, 58, 34, 0.22)",surface:"rgba(23, 58, 34, 0.04)",accent:"#2f7d3c","accent-soft":"rgba(47, 125, 60, 0.12)",good:"#14907f",card:"rgba(255, 255, 255, 0.45)","card-border":"1px solid rgba(23, 58, 34, 0.35)","card-shadow":"none","colon-opacity":"1"}},{id:"verspielt",name:"Verspielt",hint:"Runde Formen, fr\xF6hliche Farben, dicke Schrift \u2013 f\xFCrs Kinderzimmer und die Familienk\xFCche",tiles:!0,shared:{...x,display:u("nunito"),sans:u("nunito"),"clock-weight":"800","clock-track":"-0.02em","card-radius":"34px","label-case":"none","label-track":"0","label-weight":"800","label-color":"var(--af-accent-text)","bar-h":"8px","bar-radius":"4px","curve-w":"3"},dark:{...m,bg:"#1d1a33","bg-art":y("rgba(255, 111, 145, 0.32)","rgba(80, 200, 190, 0.26)","rgba(255, 179, 71, 0.24)"),ink:"#f6f1ff","ink-2":"rgba(246, 241, 255, 0.74)","ink-3":"rgba(246, 241, 255, 0.5)",line:"rgba(246, 241, 255, 0.12)",surface:"rgba(255, 255, 255, 0.06)",accent:"#ffb347","accent-soft":"rgba(255, 179, 71, 0.16)",cold:"#6fc8ff",good:"#6ee7a8",alert:"#ff7a8a",card:"rgba(255, 255, 255, 0.08)","card-border":"0 solid transparent","card-shadow":"inset 0 1px 0 rgba(255, 255, 255, 0.12), 0 20px 44px -18px rgba(8, 4, 30, 0.6)",colon:"var(--af-accent)","colon-opacity":"1"},light:{...k,"pill-ink":"#ffffff",bg:"#fff7ef","bg-art":y("rgba(255, 170, 150, 0.45)","rgba(140, 220, 200, 0.45)","rgba(190, 170, 255, 0.4)"),ink:"#3a2f4a","ink-2":"rgba(58, 47, 74, 0.74)","ink-3":"rgba(58, 47, 74, 0.5)",line:"rgba(58, 47, 74, 0.1)",surface:"rgba(255, 255, 255, 0.7)",accent:"#ff6f61","accent-soft":"rgba(255, 111, 97, 0.14)",cold:"#207ab7",good:"#3fbf7f",alert:"#e1292f",card:"#ffffff","card-border":"0 solid transparent","card-shadow":"0 20px 44px -18px rgba(90, 60, 110, 0.26)",colon:"var(--af-accent)","colon-opacity":"1"}},{id:"leitsystem",air:.75,name:"Leitsystem",hint:"Wie Wegweiser am Flughafen: Gelb auf Anthrazit, gro\xDFe klare Schrift \u2013 auch aus der Ferne lesbar",tiles:!0,shared:{...x,fill:"#ffc400","fill-ink":"#141414",face:"#ffc400","face-shadow":"none","face-ink":"#141414","face-pad":"0.08em 0.16em","face-size":"160px",display:u("inter"),sans:u("inter"),"clock-weight":"700","clock-track":"-0.02em","card-radius":"6px","label-weight":"800","label-track":"0.08em","bar-h":"10px","bar-radius":"0","bar-fill":"var(--af-accent)","curve-w":"4"},dark:{...m,bg:"#1b1e21","bg-art":"linear-gradient(180deg, #ffc400 0 10px, transparent 10px)",ink:"#ffffff","ink-2":"rgba(255, 255, 255, 0.8)","ink-3":"rgba(255, 255, 255, 0.56)",line:"rgba(255, 255, 255, 0.16)",surface:"rgba(255, 255, 255, 0.06)",accent:"#ffc400","accent-soft":"rgba(255, 196, 0, 0.16)",cold:"#5fb4ff",good:"#4cd28a",alert:"#ff6b4a",card:"#25292d","card-border":"0 solid transparent","card-shadow":"none","label-color":"#ffc400",colon:"var(--af-accent)","colon-opacity":"1"},light:{...k,bg:"#ececea","bg-art":"linear-gradient(180deg, #ffc400 0 10px, transparent 10px)",ink:"#141414","ink-2":"rgba(20, 20, 20, 0.76)","ink-3":"rgba(20, 20, 20, 0.54)",line:"rgba(20, 20, 20, 0.14)",surface:"rgba(255, 255, 255, 0.7)",accent:"#b88600","accent-soft":"rgba(255, 196, 0, 0.25)","card-rule":"8px solid #ffc400",cold:"#1f6fc4",good:"#1f8a4c",alert:"#d23f1f",card:"#ffffff","card-border":"0 solid transparent","card-shadow":"none","label-color":"#141414",colon:"var(--af-accent)","colon-opacity":"1"}},{id:"swiss",name:"Swiss Grid",hint:"Schweizer Typografie: strenges Raster, riesige Zahlen, Schwarz-Wei\xDF mit Signalrot",shared:{...x,...ea,display:u("inter"),sans:u("inter"),"clock-weight":"800","clock-track":"-0.05em","label-case":"none","label-weight":"700","label-track":"0","label-color":"var(--af-accent-text)","card-rule":"4px solid currentColor","bg-size":"calc(100% / 12) 100%","bar-h":"2px","bar-radius":"0","bar-fill":"var(--af-ink)","curve-w":"1.5","curve-area":"0"},dark:{...m,bg:"#0f0f0f","bg-art":"linear-gradient(90deg, rgba(255, 255, 255, 0.05) 1px, transparent 1px)",ink:"#f4f3ef","ink-2":"rgba(244, 243, 239, 0.74)","ink-3":"rgba(244, 243, 239, 0.5)",line:"rgba(244, 243, 239, 0.18)",surface:"transparent",accent:"#ff3321","accent-soft":"rgba(255, 51, 33, 0.16)",cold:"#f4f3ef",good:"#f4f3ef",alert:"#ff3321","colon-opacity":"1"},light:{...k,bg:"#f4f3ef","bg-art":"linear-gradient(90deg, rgba(0, 0, 0, 0.06) 1px, transparent 1px)",ink:"#111111","ink-2":"rgba(17, 17, 17, 0.74)","ink-3":"rgba(17, 17, 17, 0.5)",line:"rgba(17, 17, 17, 0.16)",surface:"transparent",accent:"#e30613","accent-soft":"rgba(227, 6, 19, 0.1)",cold:"#111111",good:"#111111",alert:"#dc0612","colon-opacity":"1"}},{id:"rams",name:"Rams",hint:"Wie Ger\xE4te von Dieter Rams: warmes Grau, ein orangener Akzent, Lautsprecher-Raster \u2013 ruhig und funktional",tiles:!0,shared:{...x,"bar-h":"10px","bar-radius":"5px","bar-fill":"var(--af-ink)","card-art":"radial-gradient(circle at 13px 13px, color-mix(in srgb, var(--af-ink) 38%, transparent) 0 2.5px, transparent 3.2px), radial-gradient(circle at calc(100% - 13px) 13px, color-mix(in srgb, var(--af-ink) 38%, transparent) 0 2.5px, transparent 3.2px), radial-gradient(circle at 13px calc(100% - 13px), color-mix(in srgb, var(--af-ink) 38%, transparent) 0 2.5px, transparent 3.2px), radial-gradient(circle at calc(100% - 13px) calc(100% - 13px), color-mix(in srgb, var(--af-ink) 38%, transparent) 0 2.5px, transparent 3.2px)",display:u("manrope"),sans:u("manrope"),"clock-weight":"300","clock-track":"-0.03em","card-radius":"16px","label-weight":"600","label-track":"0.12em","bg-size":"14px 14px"},dark:{...m,bg:"#1e1e1c","bg-art":"radial-gradient(circle, rgba(255, 255, 255, 0.06) 1.3px, transparent 1.7px)",ink:"#eae8e2","ink-2":"rgba(234, 232, 226, 0.7)","ink-3":"rgba(234, 232, 226, 0.46)",line:"rgba(234, 232, 226, 0.12)",surface:"rgba(234, 232, 226, 0.05)",accent:"#ff6a13","accent-soft":"rgba(255, 106, 19, 0.16)",cold:"#8fb3c9",good:"#9cbf7a",alert:"#ff6a13",card:"#2a2a27","card-border":"1px solid rgba(234, 232, 226, 0.08)","card-shadow":"0 2px 0 rgba(0, 0, 0, 0.35)",colon:"var(--af-accent)","colon-opacity":"1"},light:{...k,bg:"#d9d7d0","bg-art":"radial-gradient(circle, rgba(0, 0, 0, 0.08) 1.3px, transparent 1.7px)",ink:"#2b2a27","ink-2":"rgba(43, 42, 39, 0.7)","ink-3":"rgba(43, 42, 39, 0.48)",line:"rgba(43, 42, 39, 0.12)",surface:"rgba(255, 255, 255, 0.4)",accent:"#e85a0c","accent-soft":"rgba(232, 90, 12, 0.13)",cold:"#456d84",good:"#5c8a3f",alert:"#b34509",card:"#eceae4","card-border":"1px solid rgba(255, 255, 255, 0.7)","card-shadow":"0 2px 0 rgba(43, 42, 39, 0.12)",colon:"var(--af-accent)","colon-opacity":"1"}},{id:"lobby",air:1.5,name:"Lobby",hint:"Wie die Rezeption eines guten Hotels: Flaschengr\xFCn, doppelter Messingrahmen, viel Luft, feine Serifen \u2013 nur das N\xF6tigste",shared:{...x,"text-adjust":"0.58","bar-h":"3px","bar-fill":"var(--af-accent)","curve-w":"1.5","axis-rule":"linear-gradient(90deg, transparent, var(--af-accent) 20% 80%, transparent) 50% 0 / 100% 1px no-repeat, linear-gradient(90deg, transparent, var(--af-accent) 20% 80%, transparent) 50% 100% / 70% 1px no-repeat",...ea,display:u("instrument"),sans:u("jakarta"),"clock-weight":"400","clock-track":"0","label-weight":"500","label-track":"0.32em","label-color":"var(--af-accent-text)"},dark:{...m,bg:"#0d231a","bg-art":"linear-gradient(180deg, transparent 2%, color-mix(in srgb, var(--af-accent) 70%, transparent) 2% 2.2%, transparent 2.2% 2.9%, color-mix(in srgb, var(--af-accent) 40%, transparent) 2.9% 3.05%, transparent 3.05% 96.95%, color-mix(in srgb, var(--af-accent) 40%, transparent) 96.95% 97.1%, transparent 97.1% 97.8%, color-mix(in srgb, var(--af-accent) 70%, transparent) 97.8% 98%, transparent 98%), linear-gradient(90deg, transparent 16px, color-mix(in srgb, var(--af-accent) 70%, transparent) 16px 17px, transparent 17px 23px, color-mix(in srgb, var(--af-accent) 40%, transparent) 23px 24px, transparent 24px calc(100% - 24px), color-mix(in srgb, var(--af-accent) 40%, transparent) calc(100% - 24px) calc(100% - 23px), transparent calc(100% - 23px) calc(100% - 17px), color-mix(in srgb, var(--af-accent) 70%, transparent) calc(100% - 17px) calc(100% - 16px), transparent calc(100% - 16px)), radial-gradient(120% 90% at 50% 0%, rgba(195, 164, 107, 0.1), transparent 70%), linear-gradient(180deg, #112b20, #0b1d15)",ink:"#efe6d6","ink-2":"rgba(239, 230, 214, 0.68)","ink-3":"rgba(239, 230, 214, 0.44)",line:"rgba(195, 164, 107, 0.22)",surface:"transparent",accent:"#c3a46b","accent-soft":"rgba(195, 164, 107, 0.12)",cold:"#a9bccb",good:"#a8bf9a",alert:"#d98c6a","card-rule":"1px solid rgba(195, 164, 107, 0.45)",colon:"var(--af-accent)","colon-opacity":"0.8"},light:{...k,bg:"#e5ece4","bg-art":"linear-gradient(180deg, transparent 2%, color-mix(in srgb, var(--af-accent) 70%, transparent) 2% 2.2%, transparent 2.2% 2.9%, color-mix(in srgb, var(--af-accent) 40%, transparent) 2.9% 3.05%, transparent 3.05% 96.95%, color-mix(in srgb, var(--af-accent) 40%, transparent) 96.95% 97.1%, transparent 97.1% 97.8%, color-mix(in srgb, var(--af-accent) 70%, transparent) 97.8% 98%, transparent 98%), linear-gradient(90deg, transparent 16px, color-mix(in srgb, var(--af-accent) 70%, transparent) 16px 17px, transparent 17px 23px, color-mix(in srgb, var(--af-accent) 40%, transparent) 23px 24px, transparent 24px calc(100% - 24px), color-mix(in srgb, var(--af-accent) 40%, transparent) calc(100% - 24px) calc(100% - 23px), transparent calc(100% - 23px) calc(100% - 17px), color-mix(in srgb, var(--af-accent) 70%, transparent) calc(100% - 17px) calc(100% - 16px), transparent calc(100% - 16px)), radial-gradient(120% 90% at 50% 0%, rgba(140, 109, 58, 0.07), transparent 70%)",ink:"#1c3326","ink-2":"rgba(28, 51, 38, 0.7)","ink-3":"rgba(28, 51, 38, 0.48)",line:"rgba(140, 109, 58, 0.22)",surface:"transparent",accent:"#8c6d3a","accent-soft":"rgba(140, 109, 58, 0.1)",cold:"#4d6a80",good:"#5a7a4d",alert:"#a8522e","card-rule":"1px solid rgba(140, 109, 58, 0.45)",colon:"var(--af-accent)","colon-opacity":"0.8"}},{id:"bilderbuch",name:"Bilderbuch",hint:"Wie ein Kinderbuch: H\xFCgel mit Sonne oder Mond und Sternen, weiche Karten mit feinem Rand",tiles:!0,shared:{...x,"sym-radius":"56% 44% 48% 52% / 50% 56% 44% 50%","display-axes":'"opsz" 20, "SOFT" 100, "WONK" 0',display:u("fraunces"),sans:u("nunito"),"clock-weight":"800","clock-track":"-0.02em","card-radius":"22px","label-case":"none","label-track":"0","label-weight":"800","label-color":"var(--af-accent-text)","bar-h":"8px","bar-radius":"4px","curve-w":"3"},dark:{...m,bg:"#1c2552","bg-art":`radial-gradient(circle at 62% 8%, #fff3c4 0 3.2%, transparent 3.5%), ${vr}`,"bg-art-1":"#fff3c4","bg-art-2":"#24603f","bg-art-3":"#1d4f34","bg-art-4":"#fff3c4",ink:"#fff6e0","ink-2":"rgba(255, 246, 224, 0.8)","ink-3":"rgba(255, 246, 224, 0.56)",line:"rgba(255, 246, 224, 0.16)",surface:"rgba(255, 255, 255, 0.08)",accent:"#ffc94a","accent-soft":"rgba(255, 201, 74, 0.18)",cold:"#8cc8ff",good:"#7fdc8f",alert:"#ff8a6b",card:"#2b3670","card-border":"1.5px solid rgba(255, 246, 224, 0.5)","card-shadow":"0 18px 40px -14px rgba(5, 8, 30, 0.6)",colon:"var(--af-accent)","colon-opacity":"1"},light:{...k,bg:"#bfe4f2","bg-art":`radial-gradient(circle at 62% 8%, #ffd24a 0 3.6%, transparent 3.9%), ${yr}`,"bg-art-1":"#ffd24a","bg-art-2":"#9fd38a","bg-art-3":"#7cc46e","bg-art-4":"#ffffff",ink:"#2b2340","ink-2":"rgba(43, 35, 64, 0.76)","ink-3":"rgba(43, 35, 64, 0.54)",line:"rgba(43, 35, 64, 0.14)",surface:"rgba(255, 255, 255, 0.7)",accent:"#e8553a","accent-soft":"rgba(232, 85, 58, 0.14)",cold:"#2c74bb",good:"#2f9a4e",alert:"#d72f2f",card:"#fffaf0","card-border":"1.5px solid rgba(43, 35, 64, 0.55)","card-shadow":"0 18px 36px -16px rgba(43, 35, 64, 0.4)",colon:"var(--af-accent)","colon-opacity":"1"}},{id:"saisonal",name:"Jahreszeiten",hint:"Wechselt von selbst: Fr\xFChling, Sommer, Herbst, Winter \u2013 und zu Weihnachten, Silvester, Valentinstag, Ostern und Halloween",shared:{...x,...Ue},dark:{...m},light:{...k}},{id:"hemma",name:"Hemma Glas",hint:"Passt zu Hemma: rauchige Milchglas-Kacheln \xFCber Fotos, Inter, T\xFCrkis als Akzent \u2013 folgt den Farben deines Hemma-Themes",tiles:!0,shared:{...He},dark:{...m,bg:"#1b1d20","bg-art":"radial-gradient(70% 80% at 18% 12%, rgba(120, 104, 86, 0.45), transparent 70%), radial-gradient(60% 70% at 92% 90%, rgba(60, 84, 96, 0.5), transparent 70%)",...w("255, 255, 255"),"ink-2":"rgba(255, 255, 255, 0.78)","ink-3":"rgba(255, 255, 255, 0.54)",surface:"rgba(255, 255, 255, 0.08)",...Oe,card:"rgba(0, 0, 0, 0.24)","card-border":"0 solid transparent","card-filter":"blur(22px) saturate(1.4)","card-shadow":"none",panel:"rgba(32, 33, 36, 0.9)",chip:"rgba(0, 0, 0, 0.34)",veil:"rgba(12, 12, 14, 0.36)"},light:{...k,bg:"#e9e6e1","bg-art":"radial-gradient(70% 80% at 18% 12%, rgba(255, 236, 210, 0.9), transparent 70%), radial-gradient(60% 70% at 92% 90%, rgba(190, 214, 222, 0.8), transparent 70%)",...w("22, 24, 27"),"ink-2":"rgba(22, 24, 27, 0.68)","ink-3":"rgba(22, 24, 27, 0.46)",surface:"rgba(255, 255, 255, 0.55)",...Pe,card:"rgba(255, 255, 255, 0.5)","card-border":"0 solid transparent","card-filter":"blur(22px) saturate(1.4)","card-shadow":"0 8px 30px rgba(30, 30, 40, 0.08)",panel:"rgba(250, 249, 247, 0.94)",chip:"rgba(255, 255, 255, 0.7)",veil:"rgba(233, 230, 225, 0.45)"}},{id:"hemma_schlicht",name:"Hemma Schlicht",hint:"Passt zu Hemma: ruhige, flache Farbfl\xE4che ohne Glas, nachts dunkler \u2013 folgt den Farben deines Hemma-Themes",tiles:!0,shared:{...He},dark:{...m,bg:"#1e2023",...w("244, 244, 245"),"ink-2":"rgba(244, 244, 245, 0.74)","ink-3":"rgba(244, 244, 245, 0.5)",surface:"#2a2d31",...Oe,card:"#2a2d31","card-border":"0 solid transparent","card-filter":"none","card-shadow":"none",panel:"rgba(42, 45, 49, 0.97)",chip:"rgba(42, 45, 49, 0.94)",veil:"rgba(30, 32, 35, 0.5)"},light:{...k,bg:"#e6e2dc",...w("27, 28, 30"),"ink-2":"rgba(27, 28, 30, 0.68)","ink-3":"rgba(27, 28, 30, 0.46)",surface:"#f2efeb",...Pe,card:"#f2efeb","card-border":"0 solid transparent","card-filter":"none","card-shadow":"none",panel:"rgba(242, 239, 235, 0.97)",chip:"rgba(242, 239, 235, 0.94)",veil:"rgba(230, 226, 220, 0.5)"}},{id:"roehre",name:"R\xF6hre",hint:"Ziffern, die glimmen wie Nixie-R\xF6hren (dunkel, Orange) oder ein HiFi-Display (hell, T\xFCrkis) \u2013 hinter Rauchglas mit feinem Gitter",tiles:!0,shared:{...x,"sym-radius":"20px 20px 5px 5px",face:"linear-gradient(100deg, transparent 12%, rgba(255, 255, 255, 0.1) 16% 19%, transparent 25%), radial-gradient(70% 60% at 50% 55%, color-mix(in srgb, var(--af-accent) 20%, transparent), transparent)","face-pad":"0.2em 0.14em 0.1em","face-radius":"0.3em 0.3em 0.06em 0.06em","face-line":"inset 0 0 0 1px color-mix(in srgb, var(--af-accent) 34%, transparent)","face-size":"150px","bar-mask":"repeating-linear-gradient(90deg, #000 0 4px, transparent 4px 7px)",display:u("outfit"),sans:u("space-grotesk"),"clock-weight":"300","clock-track":"0.02em","card-radius":"10px","card-pad":"24px","label-weight":"500","label-track":"0.2em","label-color":"var(--af-accent-text)","bar-h":"8px","bar-radius":"2px","curve-w":"2.5","card-art":"radial-gradient(circle, color-mix(in srgb, var(--af-accent) 7%, transparent) 0.9px, transparent 1.3px) 0 0 / 7px 7px"},dark:{...m,bg:"#060708","bg-art":"radial-gradient(60% 50% at 30% 20%, rgba(255, 120, 30, 0.07), transparent 70%), radial-gradient(50% 45% at 85% 90%, rgba(255, 90, 20, 0.05), transparent 70%)",ink:"#ffb168","ink-2":"rgba(255, 177, 104, 0.7)","ink-3":"rgba(255, 177, 104, 0.46)",line:"rgba(255, 150, 60, 0.14)",surface:"rgba(255, 150, 60, 0.05)",accent:"#ff8a2a","accent-soft":"rgba(255, 138, 42, 0.14)",cold:"#7fc4d6",good:"#c9e070",alert:"#ff5a3c",card:"linear-gradient(180deg, #121314, #0b0c0d)","card-border":"1px solid rgba(255, 150, 60, 0.12)","card-shadow":"inset 0 1px 0 rgba(255, 255, 255, 0.04), inset 0 0 40px rgba(0, 0, 0, 0.6)",glow:"0 0 4px rgba(255, 140, 40, 0.75), 0 0 18px rgba(255, 110, 20, 0.45), 0 0 42px rgba(255, 90, 10, 0.25)",colon:"var(--af-accent)","colon-opacity":"0.9",panel:"rgba(14, 15, 16, 0.96)",chip:"rgba(8, 9, 10, 0.8)",veil:"rgba(4, 5, 6, 0.6)",mist:"rgba(255, 150, 60, 0.06)"},light:{...m,bg:"#0a1013","bg-art":"radial-gradient(60% 50% at 30% 20%, rgba(60, 230, 210, 0.07), transparent 70%), radial-gradient(50% 45% at 85% 90%, rgba(40, 180, 220, 0.05), transparent 70%)",ink:"#8ff7e4","ink-2":"rgba(143, 247, 228, 0.7)","ink-3":"rgba(143, 247, 228, 0.46)",line:"rgba(90, 240, 215, 0.14)",surface:"rgba(90, 240, 215, 0.05)",accent:"#4ff0d6","accent-soft":"rgba(79, 240, 214, 0.14)",cold:"#6fb8ff",good:"#b8f06a",alert:"#ff7a6a",card:"linear-gradient(180deg, #111a1e, #0b1215)","card-border":"1px solid rgba(90, 240, 215, 0.12)","card-shadow":"inset 0 1px 0 rgba(255, 255, 255, 0.04), inset 0 0 40px rgba(0, 0, 0, 0.55)",glow:"0 0 4px rgba(80, 240, 215, 0.7), 0 0 18px rgba(60, 220, 200, 0.4), 0 0 40px rgba(40, 200, 190, 0.22)",colon:"var(--af-accent)","colon-opacity":"0.9",panel:"rgba(14, 22, 26, 0.96)",chip:"rgba(8, 14, 16, 0.8)",veil:"rgba(5, 9, 11, 0.6)",mist:"rgba(90, 240, 215, 0.06)"}},{id:"japandi",name:"Japandi",hint:"Washi-Papier, Tusche und Eiche, ein leiser Ens\u014D-Kreis \u2013 sehr viel Luft, d\xFCnne Ziffern, fast keine Rahmen",air:1.3,shared:{...x,"sym-ring":pr,"sym-fill":"none","sym-ink":"var(--af-accent-text)",display:u("manrope"),sans:u("manrope"),"clock-weight":"200","clock-track":"-0.01em","card-radius":"6px","card-pad":"26px","label-case":"none","label-weight":"500","label-track":"0.08em","label-color":"var(--af-ink-3)","bar-h":"4px","bar-radius":"2px","curve-w":"1.5","curve-area":"0"},dark:{...m,bg:"#28231d","bg-art":"repeating-linear-gradient(97deg, rgba(255, 255, 255, 0.012) 0 1px, transparent 1px 9px)",ink:"#e7e1d5","ink-2":"rgba(231, 225, 213, 0.66)","ink-3":"rgba(231, 225, 213, 0.44)",line:"rgba(231, 225, 213, 0.1)",surface:"rgba(231, 225, 213, 0.04)",accent:"#c98a63","accent-soft":"rgba(201, 138, 99, 0.13)",cold:"#9fb2bd",good:"#a6b98e",alert:"#e0705a",card:"rgba(231, 225, 213, 0.035)","card-border":"0 solid transparent","card-shadow":"none",panel:"rgba(30, 29, 27, 0.96)",chip:"rgba(27, 26, 24, 0.75)",veil:"rgba(20, 19, 18, 0.5)"},light:{...k,bg:"#e3ddd0","bg-art":"repeating-linear-gradient(97deg, rgba(120, 100, 70, 0.025) 0 1px, transparent 1px 9px)",ink:"#2b2824","ink-2":"rgba(43, 40, 36, 0.66)","ink-3":"rgba(43, 40, 36, 0.46)",line:"rgba(43, 40, 36, 0.1)",surface:"rgba(255, 255, 255, 0.4)",accent:"#9b4a33","accent-soft":"rgba(155, 74, 51, 0.1)",cold:"#4f6b7a",good:"#5c7a48",alert:"#b8322a",card:"rgba(255, 253, 248, 0.55)","card-border":"0 solid transparent","card-shadow":"none",panel:"rgba(245, 241, 234, 0.96)",chip:"rgba(245, 241, 234, 0.8)",veil:"rgba(239, 234, 225, 0.5)",shadow:"0 30px 80px rgba(60, 50, 30, 0.1)"}},{id:"liquid",name:"Liquid Glass",hint:"Klare Glaslinsen \xFCber leuchtenden Farben: Lichtkante wandert mit der Sonne, Glanz an den R\xE4ndern, gro\xDFe runde Ecken",tiles:!0,shared:{...x,"bar-h":"12px","bar-radius":"6px","curve-w":"3.5",display:`-apple-system, "SF Pro Display", ${S}`,sans:`-apple-system, "SF Pro Text", ${S}`,"clock-weight":"600","clock-track":"-0.045em","card-radius":"30px","card-pad":"24px","label-case":"none","label-track":"0","label-weight":"600","label-color":"var(--af-ink-2)","card-art":"linear-gradient(155deg, rgba(255, 255, 255, 0.22), rgba(255, 255, 255, 0) 32%, rgba(255, 255, 255, 0) 72%, rgba(255, 255, 255, 0.08))"},dark:{...m,bg:"#0c0f2a","bg-art":y("rgba(255, 120, 90, 0.55)","rgba(110, 90, 255, 0.55)","rgba(40, 200, 255, 0.5)"),"flow-1":"rgba(255, 120, 90, 0.6)","flow-2":"rgba(110, 90, 255, 0.6)","flow-3":"rgba(40, 200, 255, 0.55)",...w("255, 255, 255"),"ink-2":"rgba(255, 255, 255, 0.78)","ink-3":"rgba(255, 255, 255, 0.56)",surface:"rgba(255, 255, 255, 0.08)",accent:"#ffffff","accent-soft":"rgba(255, 255, 255, 0.18)",cold:"#7cc8ff",good:"#6ee7a0",alert:"#ff8a6a",card:"rgba(255, 255, 255, 0.07)","card-border":"1px solid rgba(255, 255, 255, 0.16)","card-filter":"blur(26px) saturate(1.15)","card-shadow":"inset 0 1px 0 rgba(255, 255, 255, 0.5), inset 0 -1px 0 rgba(255, 255, 255, 0.12), 0 18px 50px rgba(0, 0, 30, 0.3)",colon:"inherit","colon-opacity":"0.6",panel:"rgba(30, 32, 70, 0.6)",chip:"rgba(255, 255, 255, 0.16)",veil:"rgba(10, 12, 40, 0.35)",mist:"rgba(255, 255, 255, 0.1)"},light:{...k,bg:"#eef1fb","bg-art":y("rgba(255, 170, 130, 0.6)","rgba(170, 150, 255, 0.55)","rgba(110, 210, 255, 0.55)"),"flow-1":"rgba(255, 170, 130, 0.65)","flow-2":"rgba(170, 150, 255, 0.6)","flow-3":"rgba(110, 210, 255, 0.6)",...w("16, 20, 40"),"ink-2":"rgba(16, 20, 40, 0.66)","ink-3":"rgba(16, 20, 40, 0.46)",surface:"rgba(255, 255, 255, 0.4)",accent:"#2a5bd7","accent-soft":"rgba(42, 91, 215, 0.12)",cold:"#2769ce",good:"#1f8a50",alert:"#bf4227",card:"rgba(255, 255, 255, 0.26)","card-border":"1px solid rgba(255, 255, 255, 0.9)","card-filter":"blur(26px) saturate(1.3)","card-shadow":"inset 0 1px 0 rgba(255, 255, 255, 1), 0 16px 44px rgba(40, 50, 110, 0.16)",colon:"inherit","colon-opacity":"0.55",panel:"rgba(255, 255, 255, 0.7)",chip:"rgba(255, 255, 255, 0.6)",veil:"rgba(238, 241, 251, 0.4)",mist:"rgba(255, 255, 255, 0.5)"}},{id:"nachtwache",name:"Nachtwache",hint:"F\xFCrs Schlafzimmer: ged\xE4mpftes Rot auf reinem Schwarz, keine Fl\xE4chen, kein Glanz \u2013 immer dunkel, auch bei \u201Ehell\u201C",shared:{...x,...ea,display:S,"clock-weight":"200","clock-track":"-0.04em","card-rule":"1px solid var(--af-line)","label-weight":"500","label-track":"0.16em","bar-h":"4px","curve-w":"1.5","curve-area":"0",sun:"var(--af-accent)","bin-filter":"grayscale(1) brightness(0.5) sepia(1) hue-rotate(-45deg) saturate(5)"},dark:{...ze},light:{...ze}},{id:"farbfeld",name:"Farbfeld",hint:"Satte Farbfl\xE4chen von Kante zu Kante, ohne Karten, Linien und L\xFCcken \u2013 die Farbe selbst sagt, wie warm es ist",tiles:!0,air:0,shared:{...x,display:u("jakarta"),"clock-weight":"500","clock-track":"-0.05em","loose-pad":"22px 32px 0","loose-bleed":"-22px -32px 0","far-inset":"0 0 var(--af-dock, 0px)","card-pad":"32px","card-radius":"0px","card-border":"0 solid transparent","card-shadow":"none","card-filter":"none","label-case":"none","label-track":"0","label-weight":"600","label-color":"var(--af-ink-2)","bar-h":"14px","bar-radius":"0","bar-fill":"var(--af-accent)","curve-w":"4","sym-radius":"0px"},dark:{...m,bg:"#231726",ink:"#fff1de","ink-2":"rgba(255, 241, 222, 0.86)","ink-3":"rgba(255, 241, 222, 0.72)",line:"rgba(255, 241, 222, 0.2)",surface:"rgba(255, 241, 222, 0.08)",accent:"#ffc65c","accent-soft":"rgba(255, 198, 92, 0.18)",cold:"#a9d8e8",good:"#b9dc9a",alert:"#ffad93",card:"#3d1f3a","field-1":"#3b1c3d","field-2":"#0f4552","field-3":"#7a2947","field-4":"#28336f","field-5":"#833c19","heat-0":"#0c5560","heat-1":"#1a4780","heat-2":"#46378a","heat-3":"#7a2c6c","heat-4":"#902a3b","heat-5":"#873a12","heat-ink":"#fff1de",panel:"rgba(61, 31, 58, 0.98)",chip:"rgba(35, 23, 38, 0.8)",veil:"rgba(20, 12, 22, 0.55)",colon:"var(--af-accent)","colon-opacity":"1"},light:{...k,bg:"#fbefe0",ink:"#2b1524","ink-2":"rgba(43, 21, 36, 0.84)","ink-3":"rgba(43, 21, 36, 0.7)",line:"rgba(43, 21, 36, 0.16)",surface:"rgba(255, 255, 255, 0.35)",accent:"#932816","accent-soft":"rgba(156, 42, 23, 0.14)",cold:"#1d4f78",good:"#2f5d33",alert:"#8f1d1d",card:"#f6c6ae","field-1":"#f7cfb8","field-2":"#b3dbd6","field-3":"#f1bdd2","field-4":"#bccdf3","field-5":"#f8d290","heat-0":"#a5dad6","heat-1":"#abc8f1","heat-2":"#c8bcf1","heat-3":"#efb9da","heat-4":"#f8afa6","heat-5":"#f9c286","heat-ink":"#2b1524",panel:"rgba(252, 234, 220, 0.98)",chip:"rgba(251, 239, 224, 0.86)",shadow:"0 30px 80px rgba(80, 40, 40, 0.16)",veil:"rgba(251, 239, 224, 0.55)",colon:"var(--af-accent)","colon-opacity":"1"}},{id:"papierschnitt",name:"Papierschnitt",hint:"B\xF6gen aus schwerem Papier, \xFCbereinandergelegt und ausgeschnitten \u2013 mit echter Tiefe und weichen Schatten",tiles:!0,shared:{...x,display:u("fraunces"),"clock-weight":"500","clock-track":"-0.01em","card-radius":"30px","card-pad":"30px","card-border":"0 solid transparent","card-filter":"none","label-case":"none","label-track":"0.01em","label-weight":"600","label-color":"var(--af-ink-2)","bar-h":"14px","bar-radius":"99px","curve-w":"4","bg-size":"cover"},dark:{...m,bg:"#123238","bg-art":ur,ink:"#fdf1e0","ink-2":"rgba(253, 241, 224, 0.82)","ink-3":"rgba(253, 241, 224, 0.66)",line:"rgba(253, 241, 224, 0.16)",surface:"rgba(253, 241, 224, 0.07)",accent:"#f3a27a","accent-soft":"rgba(243, 162, 122, 0.18)",cold:"#9fd6dd",good:"#b5d69b",alert:"#ffa88f",card:"#1a444b","card-shadow":"inset 0 1px 0 rgba(255, 255, 255, 0.13), 0 2px 3px rgba(0, 0, 0, 0.35), 0 16px 26px -8px rgba(0, 0, 0, 0.6)","paper-sheet":"#1b4a51","paper-1":"#1a444b","paper-2":"#235a60","paper-3":"#90462d","paper-hole":"#f3a27a","paper-depth":"0.42",panel:"rgba(26, 68, 75, 0.98)",chip:"rgba(18, 50, 56, 0.86)",veil:"rgba(6, 22, 26, 0.5)",colon:"var(--af-accent)","colon-opacity":"1"},light:{...k,bg:"#f3ece0","bg-art":mr,ink:"#28303a","ink-2":"rgba(40, 48, 58, 0.78)","ink-3":"rgba(40, 48, 58, 0.62)",line:"rgba(40, 48, 58, 0.12)",surface:"rgba(255, 255, 255, 0.6)",accent:"#b5452a","accent-soft":"rgba(181, 69, 42, 0.12)",cold:"#2d6a78",good:"#4d7a45",alert:"#a92f1d",card:"#fdfaf4","card-shadow":"inset 0 1px 0 #ffffff, 0 1px 2px rgba(90, 60, 30, 0.2), 0 16px 26px -10px rgba(90, 60, 30, 0.36)","paper-sheet":"#f8e3cf","paper-1":"#fdfaf4","paper-2":"#f8e3cf","paper-3":"#efb394","paper-hole":"#d9633f","paper-depth":"0.2",panel:"rgba(253, 250, 244, 0.98)",chip:"rgba(253, 250, 244, 0.88)",shadow:"0 30px 70px rgba(90, 60, 30, 0.2)",veil:"rgba(243, 236, 224, 0.55)",colon:"var(--af-accent)","colon-opacity":"1"}},{id:"sternkarte",name:"Sternkarte",hint:"Wie ein gestochenes Kartenblatt: haarfeine Kreise und Teilstriche, Werte als Sterne und Bahnen \u2013 Kreise statt Kacheln",air:1.15,shared:{...x,...ea,display:u("space-grotesk"),"clock-weight":"300","clock-track":"-0.04em","card-rule":"0 solid transparent","card-pad":"10px 0 0","label-case":"none","label-track":"0.02em","label-weight":"500","label-color":"var(--af-accent-text)","bar-h":"2px","bar-radius":"0","bar-fill":"var(--af-accent)","curve-w":"1.2","curve-area":"0","bg-size":"cover"},dark:{...m,bg:"#0a1438","bg-art":xr,ink:"#f1ead7","ink-2":"rgba(241, 234, 215, 0.76)","ink-3":"rgba(241, 234, 215, 0.56)",line:"rgba(241, 234, 215, 0.18)",surface:"rgba(241, 234, 215, 0.05)",accent:"#e2b965","accent-soft":"rgba(226, 185, 101, 0.14)",cold:"#93bff0",good:"#a9d3b0",alert:"#ff9a80",panel:"rgba(14, 26, 68, 0.97)",chip:"rgba(10, 20, 56, 0.8)",veil:"rgba(4, 9, 28, 0.55)",colon:"var(--af-accent)","colon-opacity":"1"},light:{...k,bg:"#dfe7ea","bg-art":kr,ink:"#12265a","ink-2":"rgba(18, 38, 90, 0.8)","ink-3":"rgba(18, 38, 90, 0.64)",line:"rgba(18, 38, 90, 0.2)",surface:"rgba(255, 255, 255, 0.4)",accent:"#a0531a","accent-soft":"rgba(160, 83, 26, 0.12)",cold:"#1f5fae",good:"#2f6b4a",alert:"#b03020",panel:"rgba(236, 242, 244, 0.97)",chip:"rgba(223, 231, 234, 0.86)",shadow:"0 30px 80px rgba(18, 38, 90, 0.16)",veil:"rgba(223, 231, 234, 0.55)",colon:"var(--af-accent)","colon-opacity":"1"}},{id:"ha_theme",name:"Wie mein HA-Theme",hint:"\xDCbernimmt Farben, Schrift und Ecken eines installierten Home-Assistant-Themes \u2013 live, wenn du das Theme \xE4nderst",tiles:!0,shared:{...x,display:S,"clock-weight":"500","card-radius":"18px","label-case":"none","label-track":"0","label-weight":"600","label-color":"var(--af-ink-2)"},dark:{...m,"card-border":"0 solid transparent","card-shadow":"none"},light:{...k,"card-border":"0 solid transparent","card-shadow":"none"}},...Ya],wr=/^(#[0-9a-f]{3,8}|(rgba?|hsla?|hwb|lab|lch|oklab|oklch|color-mix|color)\(.*\)|[a-z]+)$/i,Ft=(e,a,r)=>{let t=a?e?.themes?.[a]:void 0;if(!t)return{colors:{}};let n={...t,...t.modes?.[r]},i=(g,p=0)=>{let b=n[g];if(typeof b!="string"||!b.trim())return;let v=/^var\(--([\w-]+)/.exec(b.trim());return v?p<5?i(v[1],p+1):void 0:b.trim()},c=(...g)=>g.map(p=>i(p)).find(p=>p&&wr.test(p)),s=c("primary-background-color"),o=c("primary-text-color"),d=!!(s&&o),l=g=>g&&r==="light"&&!d?`color-mix(in srgb, ${g} 62%, #000)`:g,f={...d&&{bg:s,ink:o,card:c("ha-card-background","card-background-color")},accent:l(c("accent-color","primary-color")),good:l(c("hemma-color-green","success-color")),alert:l(c("hemma-color-red","error-color")),cold:l(c("hemma-color-ice"))};return{colors:Object.fromEntries(Object.entries(f).filter(([,g])=>g)),warn:l(c("hemma-color-orange","warning-color")),font:i("primary-font-family"),radius:/^\d+(\.\d+)?px$/.test(i("ha-card-border-radius")??"")?i("ha-card-border-radius"):void 0}},Dt=(e,a,r)=>e?.startsWith("hemma")?"Hemma":e==="ha_theme"?a||r?.theme:void 0,Wt={salbei:{name:"Salbei (Graugr\xFCn, Leinen)",dark:{bg:"#1d2620",ink:"#e9ede2",accent:"#a9c49a",card:"#28332b",good:"#9ccf8a",alert:"#e58a78",cold:"#8fbac4"},light:{bg:"#eef0e6",ink:"#2b352c",accent:"#5f7d56",card:"#f8f9f2",good:"#4c7f3f",alert:"#b1432f",cold:"#3f7482"}},leinen:{name:"Leinen (Naturwei\xDF, Umbra)",dark:{bg:"#25211c",ink:"#f0e8db",accent:"#d3b48c",card:"#312c25",good:"#a9c48c",alert:"#e28e76",cold:"#9bb9c2"},light:{bg:"#f3ede2",ink:"#3a3128",accent:"#8f6b43",card:"#fbf7ef",good:"#5f7f45",alert:"#b0472f",cold:"#46707f"}},nebel:{name:"Nebel (Blaugrau)",dark:{bg:"#20262c",ink:"#e6ebef",accent:"#a8bccb",card:"#2b323a",good:"#9dc4a5",alert:"#e08f8a",cold:"#8fb7d9"},light:{bg:"#e9edf0",ink:"#2a343d",accent:"#54708a",card:"#f6f8fa",good:"#4c7f5e",alert:"#b04848",cold:"#3a6f9c"}},nordisch:{name:"Nordisch (k\xFChl, Fjordblau)",dark:{bg:"#2e3440",ink:"#eceff4",accent:"#88c0d0",card:"#3b4252",good:"#a3be8c",alert:"#bf616a",cold:"#81a1c1"},light:{bg:"#eceff4",ink:"#2e3440",accent:"#5e81ac",card:"#e5e9f0",good:"#6f8f55",alert:"#bf616a",cold:"#5e81ac"}},graphit:{name:"Graphit (nur Graut\xF6ne)",dark:{bg:"#1a1b1d",ink:"#f0f1f2",accent:"#d2d5d9",card:"#27292c",good:"#a3c9a8",alert:"#e79a94",cold:"#a6bdd1"},light:{bg:"#ececed",ink:"#222326",accent:"#4a4d52",card:"#f8f8f9",good:"#4c7a54",alert:"#a8403a",cold:"#48697f"}},terrakotta:{name:"Terrakotta (Ton, Ocker)",dark:{bg:"#2a1a15",ink:"#f7e8dc",accent:"#e58a63",card:"#3a251d",good:"#b5c47c",alert:"#ff8f7d",cold:"#93bcc6"},light:{bg:"#f7e9df",ink:"#42241a",accent:"#b4532f",card:"#fdf5ee",good:"#667f33",alert:"#b3261e",cold:"#39717f"}},honig:{name:"Honig (Bernstein, Tabak)",dark:{bg:"#221a0e",ink:"#f8ecd2",accent:"#f0b13e",card:"#322715",good:"#b3c763",alert:"#ff8a66",cold:"#8fbfc9"},light:{bg:"#fbf0d6",ink:"#3d2d10",accent:"#a06a0c",card:"#fff9ea",good:"#66791f",alert:"#b33a1c",cold:"#2f7080"}},kakao:{name:"Kakao (Espresso, Karamell)",dark:{bg:"#1f1512",ink:"#f1e4da",accent:"#cf9a72",card:"#2e211c",good:"#acc08a",alert:"#ec8a78",cold:"#9ab6c4"},light:{bg:"#f1e6dd",ink:"#3a251c",accent:"#87532f",card:"#fbf4ee",good:"#637c42",alert:"#a93a2a",cold:"#466e80"}},pfirsich:{name:"Pfirsich (Apricot, Creme)",dark:{bg:"#2b1f1c",ink:"#ffeee4",accent:"#ffb694",card:"#3b2c27",good:"#bcd29a",alert:"#ff8c85",cold:"#a4c6d8"},light:{bg:"#fff0e6",ink:"#4a2f25",accent:"#bf5a2e",card:"#fffaf6",good:"#647f3e",alert:"#b8332c",cold:"#427390"}},abendrot:{name:"Abendrot (Koralle, Violett)",dark:{bg:"#2a1730",ink:"#fbe8ec",accent:"#ff9277",card:"#3a2242",good:"#b8d089",alert:"#ff7d8c",cold:"#a7b4f5"},light:{bg:"#fdebe6",ink:"#46203f",accent:"#c24a3e",card:"#fff6f3",good:"#5d7f3a",alert:"#b81f45",cold:"#5a5fb5"}},retro:{name:"Retro (Senf, Rost, Oliv)",dark:{bg:"#282828",ink:"#ebdbb2",accent:"#fabd2f",card:"#3c3836",good:"#b8bb26",alert:"#fb4934",cold:"#83a598"},light:{bg:"#fbf1c7",ink:"#3c3836",accent:"#b57614",card:"#f2e5bc",good:"#79740e",alert:"#9d0006",cold:"#076678"}},ozean:{name:"Ozean (Petrol, T\xFCrkis)",dark:{bg:"#07262e",ink:"#e2f4f3",accent:"#4fd0c4",card:"#0e3640",good:"#8bd69a",alert:"#ff8f80",cold:"#7cc4f0"},light:{bg:"#e2f2f1",ink:"#0d3640",accent:"#0c7f7f",card:"#f3fbfa",good:"#2f8052",alert:"#b93a32",cold:"#176c9e"}},minze:{name:"Minze (Eisgr\xFCn)",dark:{bg:"#14282a",ink:"#e6f7f1",accent:"#8be0c3",card:"#1f383a",good:"#9bdc93",alert:"#ff9a8c",cold:"#8fc9ef"},light:{bg:"#e3f6ef",ink:"#17403a",accent:"#14806a",card:"#f4fcf9",good:"#33803f",alert:"#bb3d33",cold:"#2470a0"}},smaragd:{name:"Smaragd (Tannengr\xFCn, Gold)",dark:{bg:"#0b241b",ink:"#eaf3e6",accent:"#d8b65c",card:"#133428",good:"#7fd39b",alert:"#f58f78",cold:"#8cc7cf"},light:{bg:"#e7f1e8",ink:"#12352a",accent:"#1f7a57",card:"#f6fbf5",good:"#2e8049",alert:"#b33d2c",cold:"#2f6f80"}},flieder:{name:"Flieder (Lavendel, Pflaume)",dark:{bg:"#231e33",ink:"#eee9f8",accent:"#bda7f0",card:"#302945",good:"#a5d6a0",alert:"#f491a0",cold:"#94bdf2"},light:{bg:"#f0ebfa",ink:"#3a2f57",accent:"#7554c2",card:"#faf8fe",good:"#4c8048",alert:"#b8304e",cold:"#3f69b8"}},mocha:{name:"Mocha (Pastell)",dark:{bg:"#1e1e2e",ink:"#cdd6f4",accent:"#cba6f7",card:"#313244",good:"#a6e3a1",alert:"#f38ba8",cold:"#89b4fa"},light:{bg:"#eff1f5",ink:"#4c4f69",accent:"#8839ef",card:"#e6e9ef",good:"#40a02b",alert:"#d20f39",cold:"#1e66f5"}},kobalt:{name:"Kobalt (Ultramarin, Zitrone)",dark:{bg:"#0e1a4a",ink:"#eef1ff",accent:"#ffd84d",card:"#172763",good:"#7fe0a0",alert:"#ff8a8a",cold:"#8db4ff"},light:{bg:"#e6ebff",ink:"#14205a",accent:"#2b47d6",card:"#f6f8ff",good:"#247a4b",alert:"#c22a3a",cold:"#1f6fc0"}},kirsche:{name:"Kirsche (Weinrot, Ros\xE9)",dark:{bg:"#2b0d17",ink:"#fde8ea",accent:"#ff8fa3",card:"#3d1622",good:"#a9cf8e",alert:"#ff7a6b",cold:"#9fbce0"},light:{bg:"#fbe8ea",ink:"#4a1524",accent:"#b3244a",card:"#fff5f6",good:"#557d3c",alert:"#b3261e",cold:"#4a6a9a"}},beere:{name:"Beere (Magenta, Nachtblau)",dark:{bg:"#1c1438",ink:"#f3e9fb",accent:"#f06fb5",card:"#2a1f4e",good:"#8fdba4",alert:"#ff8585",cold:"#8fb5ff"},light:{bg:"#f6e8f3",ink:"#35194a",accent:"#a92a83",card:"#fdf5fb",good:"#3d7d4b",alert:"#bb2338",cold:"#4a58b8"}},vampir:{name:"Vampir (Lila, Pink, Gr\xFCn)",dark:{bg:"#282a36",ink:"#f8f8f2",accent:"#bd93f9",card:"#343746",good:"#50fa7b",alert:"#ff5555",cold:"#8be9fd"},light:{bg:"#f8f8f2",ink:"#282a36",accent:"#7c5cc4",card:"#ffffff",good:"#2e9e4f",alert:"#d73a49",cold:"#2a8fb0"}},nachtstadt:{name:"Nachtstadt (Neonblau)",dark:{bg:"#1a1b26",ink:"#c0caf5",accent:"#7aa2f7",card:"#24283b",good:"#9ece6a",alert:"#f7768e",cold:"#7dcfff"},light:{bg:"#e1e2e7",ink:"#2f54ac",accent:"#2e7de9",card:"#d5d6db",good:"#587539",alert:"#f52a65",cold:"#007197"}},mitternacht:{name:"Mitternacht (Tiefblau, Mondlicht)",dark:{bg:"#0a1024",ink:"#e8ecfa",accent:"#b9c6f2",card:"#141c38",good:"#94d3a8",alert:"#f58e98",cold:"#86b4f5"},light:{bg:"#e6e9f5",ink:"#161f42",accent:"#3a4c9c",card:"#f5f7fd",good:"#3d7a55",alert:"#b1303f",cold:"#2f66a8"}}},jt=[["Ruhig",["salbei","leinen","nebel","nordisch","graphit"]],["Warm",["terrakotta","honig","kakao","pfirsich","abendrot","retro"]],["Frisch",["ozean","minze","smaragd","flieder","mocha"]],["Kr\xE4ftig",["kobalt","kirsche","beere","vampir","nachtstadt","mitternacht"]]],Ut=e=>[e.h,e.h<62?Math.min(e.h+30,42):e.h+30,e.h-30].map(a=>({...e,h:(a+360)%360})),Ka=[[0,235],[5,255],[7,25],[10,45],[13,195],[17,32],[19,320],[21,255],[24,235]],Bt=(e,a)=>{let r=a?.entity?Number(e?.states[a.entity]?.state):NaN;if(!a||!Number.isFinite(r)||!Number.isFinite(Number(a.low))||!Number.isFinite(Number(a.high))||a.low===a.high)return;let t=Math.max(0,Math.min(1,(r-a.low)/(a.high-a.low)));return a.scale==="temperature"?Math.round(215-205*t):Math.round(135*(1-t))},It=e=>{let a=e.getHours()+e.getMinutes()/60,r=Ka.findIndex(([o])=>o>a),[t,n]=Ka[r-1],[i,c]=Ka[r],s=(c-n+540)%360-180;return(n+s*((a-t)/(i-t))+360)%360},Ie={"ink-2":6.5,"ink-3":4.5,accent:3.6,"accent-text":4.5,"good-text":4.5,cold:4.5,alert:4.5},U=e=>{if(!e)return null;let a=e.trim(),r=/^#([0-9a-f]{3,8})$/i.exec(a);if(r){let n=r[1];n.length<=4&&(n=[...n].map(c=>c+c).join(""));let i=c=>parseInt(n.slice(c,c+2),16);return[i(0),i(2),i(4),n.length===8?i(6)/255:1]}if(r=/^rgba?\(([^)]+)\)$/.exec(a),!r)return null;let t=r[1].split(/[\s,/]+/).filter(Boolean).map(parseFloat);return t.length>=3&&t.every(Number.isFinite)?[t[0],t[1],t[2],t[3]??1]:null},Ge=(e,a)=>[0,1,2].map(r=>e[r]*e[3]+a[r]*(1-e[3])).concat(1),Ke=(e,a)=>{let r=U(e),t=U(a);if(!r||!t)return null;let[n,i]=[aa(Ge(r,t)),aa(t)].sort((c,s)=>s-c);return(n+.05)/(i+.05)},Mr=(e,a)=>{let r=U(e),t=U(a);if(!r||!t||!t[3])return[e];let[n,i,c]=Ge(t,r).map(Math.round);return[e,`rgb(${n}, ${i}, ${c})`]},Va=(e,a,r)=>{let t=Mr(a,r).map(n=>Ke(e,n));return t.some(n=>n==null)?null:Math.min(...t)},Ve=(e,a,r,t,n)=>{let i=U(e),c=U(r)??[0,0,0,1],s=Math.min(a,(Va(r,t,n)??21)*.92);if(!i||(Va(e,t,n)??99)>=s)return e;let[o,d,l,f]=i;for(let p=0;p<60&&(Va(`rgba(${o}, ${d}, ${l}, ${f})`,t,n)??99)<s;p++)f<1?f=Math.min(1,+(f+.02).toFixed(2)):[o,d,l]=[o,d,l].map((b,v)=>b+(c[v]-b)*.06);let g=(p,b)=>c[b]>p?Math.ceil(p):Math.floor(p);return[o,d,l]=[o,d,l].map(g),f<1?`rgba(${o}, ${d}, ${l}, ${f})`:`#${[o,d,l].map(p=>p.toString(16).padStart(2,"0")).join("")}`},Za=e=>{let a={...e,"accent-text":e.accent,"good-text":e.good};if(!U(e.bg))return a;for(let[r,t]of Object.entries(Ie))a[r]=Ve(a[r],t,e.ink,e.bg,e.card);return a},Lr=new Set(["daheim","wohnapp","glass","liquid","hemma","hemma_schlicht","ha_theme"]),Er=new Set(["papier","eink","swiss","klartext","terminal","pixel","roehre","nachtwache"]),Cr=new Set(["papier","eink","klartext","terminal","roehre","nachtwache"]),$r={wohnapp:{"col-r":"14px",cell:"color-mix(in srgb, var(--af-ink) 8%, transparent)"},boho:{"col-r":"999px 999px 5px 5px",col:"color-mix(in srgb, var(--af-accent) 46%, var(--af-card))",cell:"color-mix(in srgb, var(--af-accent) 16%, transparent)","on-lead":"#fff6ea",lead:"linear-gradient(165deg, #a5512f, #7c3420)"},analog:{"col-r":"0",col:"color-mix(in srgb, var(--af-ink) 74%, transparent)","col-wet":"color-mix(in srgb, var(--af-ink) 40%, transparent)",leader:"1px solid var(--af-ink-3)"},bauhaus:{"col-r":"0",col:"color-mix(in srgb, var(--af-ink) 84%, transparent)","col-wet":"var(--af-cold)",vb:"26px",vfill:"linear-gradient(#e0a81e, #e0a81e)",lead:"#c23a27",disc:"#1f3f78","on-lead":"#fbf3e2"},arcade:{zoom:"1","col-r":"0",col:"repeating-linear-gradient(0deg, var(--af-accent) 0 6px, transparent 6px 10px)","col-wet":"repeating-linear-gradient(0deg, var(--af-cold) 0 6px, transparent 6px 10px)","col-on":"repeating-linear-gradient(0deg, var(--af-ink) 0 6px, transparent 6px 10px)"},terminal:{"col-r":"0",col:"repeating-linear-gradient(0deg, color-mix(in srgb, var(--af-ink) 62%, transparent) 0 11px, transparent 11px 13px)","col-wet":"repeating-linear-gradient(0deg, color-mix(in srgb, var(--af-cold) 62%, transparent) 0 11px, transparent 11px 13px)","col-on":"repeating-linear-gradient(0deg, var(--af-accent) 0 11px, transparent 11px 13px)",leader:"2px dotted var(--af-ink-3)","b-r":"0","b-bg":"none","b-line":"1px dashed var(--af-line)","b-gap":"0","bw-bg":"none","bw-ink":"var(--af-accent)"},lobby:{"pin-turn":"rotate(45deg) scale(0.8)"},softui:{"knob-r":"12px",groove:"color-mix(in srgb, #000 16%, var(--af-bg))","groove-shadow":"inset 3px 3px 6px var(--af-well-dark), inset -3px -3px 6px var(--af-well-light)",knob:"linear-gradient(145deg, color-mix(in srgb, #fff 34%, var(--af-bg)), color-mix(in srgb, #fff 10%, var(--af-bg)))","knob-shadow":"3px 5px 10px rgba(0, 0, 0, 0.36), -2px -2px 6px rgba(255, 255, 255, 0.12)"},rams:{"knob-r":"4px",vb:"10px",vfill:"var(--af-ink)"},swiss:{rule:"0 solid transparent",leader:"2px solid var(--af-line)"},editorial:{rule:"1px solid color-mix(in srgb, var(--af-ink) 45%, transparent)"},leitsystem:{sign:"#ffc400",rule:"3px solid #ffc400",row:"color-mix(in srgb, var(--af-ink) 9%, transparent)","plate-lo":"color-mix(in srgb, var(--af-ink) 14%, transparent)","plate-lo-ink":"var(--af-ink)","plate-hi":"#ffc400","plate-hi-ink":"#141414","bw-on":"var(--af-ink)","bw-bg":"#ffc400","bw-ink":"#141414"},klartext:{rule:"2px solid var(--af-ink)","cell-line":"2px solid var(--af-ink)",cell:"none"},eink:{"col-r":"0",col:"color-mix(in srgb, var(--af-ink) 56%, var(--af-bg))","col-on":"var(--af-ink)","col-wet":"repeating-linear-gradient(135deg, var(--af-ink) 0 2px, transparent 2px 7px)"},liquid:{cell:"rgba(255, 255, 255, 0.16)","cell-on":"rgba(255, 255, 255, 0.4)","cell-shadow":"inset 0 1px 0 rgba(255, 255, 255, 0.4), inset 0 -1px 0 rgba(255, 255, 255, 0.12)",vb:"18px"},galerie:{cell:"color-mix(in srgb, #fff 8%, var(--af-bg))","cell-line":"1px solid var(--af-line)","cell-shadow":"0 18px 18px -16px rgba(0, 0, 0, 0.55)"},verspielt:{"bubble-r":"42%",lead:"linear-gradient(160deg, #b8386a, #6d3a96)"},bilderbuch:{"bubble-r":"56% 44% 48% 52% / 50% 56% 44% 50%",vb:"20px"},axel:{cell:"color-mix(in srgb, var(--af-accent) 12%, transparent)"},artdeco:{"menu-top":"84px",vb:"14px",vfill:"repeating-linear-gradient(var(--af-accent) 0 2px, transparent 2px 5px)"},klar:{vb:"3px"},japandi:{vb:"3px"},roehre:{flap:"radial-gradient(75% 60% at 50% 55%, color-mix(in srgb, var(--af-accent) 26%, transparent), transparent), linear-gradient(100deg, transparent 12%, rgba(255, 255, 255, 0.1) 17% 21%, transparent 27%), rgba(0, 0, 0, 0.35)","flap-ink":"var(--af-accent)","flap-r":"18px 18px 5px 5px","flap-line":"1px solid color-mix(in srgb, var(--af-accent) 34%, transparent)","flap-cut":"transparent","b-bg":"none","b-gap":"0","b-r":"0","b-line":"0 solid transparent","bw-bg":"none","bw-ink":"var(--af-accent)"},pixel:{"b-bg":"none","b-gap":"2px","bw-bg":"none","bw-ink":"var(--af-accent)"},daheim:{lead:"linear-gradient(160deg, #b8541a, #8f3350)"},cockpit:{cap:"butt"}};for(let e of T){for(let[a,r]of Object.entries($r[e.id]??{}))e.shared[`f-${a}`]=r;e.id==="daheim"&&["#27498a","#3a5aa8","#6553a0","#97487c","#b04e2f","#a83c1c"].forEach((a,r)=>e.shared[`heat-${r}`]=a);for(let[a,r]of[[e.dark,!Lr.has(e.id)],[e.light,Er.has(e.id)]]){Object.assign(a,r?{"tile-on":"var(--af-ink)","tile-on-ink":"var(--af-bg)"}:{"tile-on":"rgba(255, 255, 255, 0.94)","tile-on-ink":"#1c1c1e"});let t=r&&Cr.has(e.id);Object.assign(a,{"tile-ic":t?"var(--af-bg)":"var(--af-accent)","tile-ic-ink":t?"var(--af-ink)":"#fff"}),r&&!t&&!e.still&&a===e.dark&&Object.assign(a,{"tile-on":"color-mix(in srgb, var(--af-ink) 20%, var(--af-card, var(--af-bg)))","tile-on-ink":"var(--af-ink)","tile-ic-ink":"var(--af-bg)"})}e.dark=Za(e.dark),e.light=Za(e.light)}var Sr=new Set(["verspielt","bilderbuch","arcade"]),Ar=new Set(["sternkarte","galerie","lobby","papier","analog","editorial"]),_r=(e,a)=>{if(e?.chart_motion)return e.chart_motion;if(e?.count_up===!1)return"off";let r=a??e?.theme??"",t=ra[r]??r;return Sr.has(t)?"spring":Ar.has(t)?"fade":"soft"},Tr={signature:{type:"morph",duration:2},ruhig:{duration:3},klar:{type:"morph",duration:1.8},klartext:{duration:1.2},japandi:{type:"light",duration:3.2},galerie:{type:"light",duration:3.2},landhaus:{type:"light",duration:2.8},boho:{type:"light",duration:2.8},nachtwache:{duration:3},sternkarte:{type:"circle",duration:2.6},farbfeld:{type:"slide",duration:1.8},papierschnitt:{type:"page",duration:2},roehre:{duration:1.6},glass:{type:"blur"},aurora:{type:"light",duration:3},liquid:{type:"blur",duration:2},daheim:{type:"morph",duration:2},hemma:{type:"morph",duration:2},hemma_schlicht:{type:"morph",duration:2},softui:{type:"blur"},papier:{type:"page",duration:1.8},editorial:{type:"page",duration:1.8},analog:{type:"page",duration:1.8},artdeco:{type:"curtain",duration:2.2},lobby:{type:"curtain",duration:2.6},terminal:{type:"curtain",duration:1.2},swiss:{type:"slide",duration:1.4},bauhaus:{type:"slide",duration:1.6},rams:{type:"slide",duration:1.8},leitsystem:{type:"slide",duration:1.4},cockpit:{type:"depth",duration:1.8},wohnapp:{type:"cascade",duration:1.8},axel:{type:"cascade",duration:2},verspielt:{type:"cascade",duration:2},bilderbuch:{type:"rise",duration:2.2},fallblatt:{type:"cascade",duration:1.6},pixel:{type:"circle",duration:1.6},arcade:{type:"circle",duration:1.6},...Object.fromEntries(Ya.map(e=>[e.id,{type:"light",duration:2.8}]))},Gt=e=>Tr[ra[e??""]??e??""]??{},Rr={ruhig:"ink",japandi:"ink",papier:"ink",editorial:"ink",analog:"ink",galerie:"ink",landhaus:"ink",boho:"ink",klartext:"fade",nachtwache:"fade",glass:"lens",aurora:"lens",liquid:"lens",daheim:"lens",hemma:"lens",hemma_schlicht:"lens",softui:"lens",fallblatt:"flap",leitsystem:"flap",roehre:"glow",terminal:"type",pixel:"pixel",arcade:"pixel",verspielt:"pop",bilderbuch:"pop",artdeco:"unfold",lobby:"unfold",swiss:"wipe",bauhaus:"wipe",rams:"wipe",farbfeld:"wipe",papierschnitt:"unfold",sternkarte:"lens"},Kt=e=>Rr[ra[e??""]??e??""]??"rise",zr={soft:{},spring:{bar:"af-grow 1.1s cubic-bezier(0.34, 1.56, 0.64, 1) both",curve:"af-reveal 1.1s cubic-bezier(0.34, 1.3, 0.64, 1) both",ring:"af-sweep 1.1s cubic-bezier(0.34, 1.45, 0.64, 1) both",card:"af-card-in 1.1s cubic-bezier(0.34, 1.4, 0.64, 1) both"},fade:{bar:"af-fade 1.1s ease both",curve:"af-fade 1.1s ease both",ring:"af-fade 1.1s ease both",dot:"af-show 1.1s ease both",card:"af-fade 1.1s ease both"},off:{bar:"none",curve:"none",ring:"none",dot:"none",card:"none"}},ua=1.1,qa=(e,a,r)=>{let t={...e?.motion,...a?.motion},n=Number(t.duration),i=a?.motion?.style??_r(e,r);return{style:i,duration:Number.isFinite(n)&&n>0?Math.max(.2,Math.min(5,n)):ua,strength:t.strength??"normal",stagger:t.stagger??"soft",highlight:t.highlight??"glow",count:t.count??"all",when:t.when??"always",react:t.react??"off",change:t.change??"roll",idle:i==="off"?"off":t.idle??"live"}},j=(e,a)=>`color-mix(in srgb, var(--af-${e}) ${a}%, transparent)`,Ne=(e,a=e)=>`linear-gradient(90deg, ${e} 1px, transparent 1px), linear-gradient(${a} 1px, transparent 1px)`,Hr={signature:{motif:"halo",hint:"Auf zwei haarfeinen Ringen wandert ein Licht"},ruhig:{motif:"glow",hint:"Zwei weiche Lichter kreisen langsam umeinander"},klar:{motif:"contour",hint:"Feine Linien ziehen wie Seide vorbei",vars:{l2:"var(--af-accent)"}},glass:{motif:"prism",hint:"Lichtb\xF6gen, wie sie ein Wasserglas an die Wand wirft"},liquid:{motif:"prism",hint:"Lichtb\xF6gen, wie sie ein Wasserglas an die Wand wirft"},daheim:{motif:"window",hint:"Fensterlicht wandert \xFCber die Wand"},aurora:{motif:"veil",hint:"Zwei Lichtschleier wehen wie ein Vorhang"},editorial:{motif:"blinds",hint:"Licht f\xE4llt durch eine Jalousie"},pixel:{motif:"trace",hint:"Ein Licht wandert, und nur dort leuchtet das Raster auf",vars:{lp:`radial-gradient(${j("accent",62)} 1.3px, transparent 1.7px)`,lz:"var(--af-bg-size, 14px 14px)"}},arcade:{motif:"trace",hint:"Ein Licht wandert, und nur dort leuchtet das Raster auf",vars:{lp:Ne(j("cold",46),j("accent",40)),lz:"64px 64px"}},cockpit:{motif:"dial",hint:"Licht gleitet \xFCber den Schliff eines Zifferblatts"},axel:{motif:"contour",hint:"Feine Linien ziehen wie Seide vorbei"},wohnapp:{motif:"glow",hint:"Zwei weiche Lichter kreisen langsam umeinander"},klartext:{motif:"route",hint:"Auf einer feinen Linie gleitet ab und zu ein Glanz entlang",vars:{b1:"0",lh:"3px",lb:"14%"}},fallblatt:{motif:"trace",hint:"Ein Licht wandert, und nur dort leuchtet das Raster auf",vars:{lp:Ne(j("ink",15)),lz:"36px 54px"}},bauhaus:{motif:"shapes",hint:"Kreis und Quadrat drehen sich als feine Linien"},softui:{motif:"ripple",hint:"Feine Ringe wachsen wie im Wasser",vars:{lc:"var(--af-ink)",li:"34%",rw:"14px",rb:"9px",rx:"82%",ry:"24%"}},boho:{motif:"leaves",hint:"Zweige wiegen sich als Schatten an der Wand",vars:{l2:"var(--af-accent)"}},landhaus:{motif:"leaves olive",hint:"Zweige wiegen sich als Schatten an der Wand",vars:{l2:"var(--af-accent)"}},galerie:{motif:"spot",hint:"Zwei Bilderleuchten, mal die eine, mal die andere heller"},papier:{motif:"window",hint:"Fensterlicht wandert \xFCber die Wand"},analog:{motif:"dial",hint:"Licht gleitet \xFCber den Schliff eines Zifferblatts"},artdeco:{motif:"rays",hint:"Ein Schimmer streicht \xFCber den goldenen F\xE4cher"},terminal:{motif:"ember",hint:"Das Glas glimmt und atmet",vars:{le:"11%"}},verspielt:{motif:"blobs",hint:"Gro\xDFe Farbkreise schweben und \xFCberlagern sich"},leitsystem:{motif:"route",hint:"Auf einer feinen Linie gleitet ab und zu ein Glanz entlang",vars:{t1:"0",lh:"10px",lg:"rgba(255, 255, 255, 0.6)"}},swiss:{motif:"trace",hint:"Ein Licht wandert, und nur dort leuchtet das Raster auf",vars:{lp:`linear-gradient(90deg, ${j("accent",70)} 1px, transparent 1px)`,lz:"var(--af-bg-size, 80px 100%)"}},rams:{motif:"trace",hint:"Ein Licht wandert, und nur dort leuchtet das Raster auf",vars:{lp:`radial-gradient(circle, ${j("accent",70)} 1.3px, transparent 1.7px)`,lz:"var(--af-bg-size, 16px 16px)"}},lobby:{motif:"route",hint:"Auf einer feinen Linie gleitet ab und zu ein Glanz entlang",vars:{t1:"2%",b2:"2%",lh:"1.05%",two:"block",lg:j("accent",90)}},bilderbuch:{motif:"cloud",hint:"Wolken aus Papier ziehen vorbei"},hemma:{motif:"leaves",hint:"Zweige wiegen sich als Schatten an der Wand",vars:{l2:"var(--af-accent)"}},hemma_schlicht:{motif:"glow",hint:"Zwei weiche Lichter kreisen langsam umeinander"},roehre:{motif:"ember",hint:"Das Glas glimmt und atmet"},japandi:{motif:"ripple",hint:"Feine Ringe wachsen wie im Wasser"},nachtwache:{motif:"ember",hint:"Das Glas glimmt und atmet",vars:{le:"7%"}},ha_theme:{motif:"glow",hint:"Zwei weiche Lichter kreisen langsam umeinander"},farbfeld:{motif:"glow",hint:"Zwei weiche Lichter kreisen langsam umeinander"},papierschnitt:{motif:"window",hint:"Fensterlicht wandert \xFCber die Wand"},sternkarte:{motif:"halo",hint:"Auf zwei haarfeinen Ringen wandert ein Licht"},"saison-weihnachten":{motif:"candle",hint:"Kerzenschein vom unteren Rand"},"saison-silvester":{motif:"rays",hint:"Ein Schimmer streicht \xFCber den goldenen F\xE4cher",vars:{rx:"80%",ry:"104%",ra:"-30deg",rp:`repeating-conic-gradient(${j("accent",60)} 0 0.35deg, transparent 0.35deg 4deg)`,r0:"6%"}},"saison-valentin":{motif:"halo",hint:"Auf zwei haarfeinen Ringen wandert ein Licht"},"saison-ostern":{motif:"blobs",hint:"Gro\xDFe Farbkreise schweben und \xFCberlagern sich"},"saison-halloween":{motif:"candle",hint:"Kerzenschein vom unteren Rand"},"saison-fruehling":{motif:"leaves olive",hint:"Zweige wiegen sich als Schatten an der Wand",vars:{l2:"var(--af-good, var(--af-accent))"}},"saison-sommer":{motif:"ripple",hint:"Feine Ringe wachsen wie im Wasser",vars:{rx:"88%",ry:"8%"}},"saison-herbst":{motif:"window",hint:"Fensterlicht wandert \xFCber die Wand"},"saison-winter":{motif:"prism",hint:"Lichtb\xF6gen, wie sie ein Wasserglas an die Wand wirft"}},Vt=e=>Hr[e==="saisonal"?Be(new Date):ra[e??""]??e??""],Zt=e=>{let a=zr[e.style],r=e.duration/ua,t=e.style==="off",n=t||e.stagger==="off"?0:e.stagger==="strong"?140:70;return{"--af-bar-anim":a.bar,"--af-curve-anim":a.curve,"--af-ring-anim":a.ring,"--af-dot-anim":a.dot,"--af-card-anim":n?a.card:"none","--af-tempo":r===1?void 0:String(r),"--af-from":e.strength==="subtle"?"0.65":void 0,"--af-rise":e.strength==="subtle"?"6px":e.strength==="strong"?"28px":e.strength==="stage"?"64px":void 0,"--af-card-scale":e.strength==="strong"?"0.94":e.strength==="stage"?"0.84":void 0,"--af-stagger":`${Math.round(n*r)}ms`,"--af-live":!t&&e.idle==="live"?"running":void 0,"--af-glide":!t&&e.when==="always"?`${(.9*r).toFixed(2)}s`:"0s"}},Yt=(e,a)=>{let r=Number(e),t=Number(a),n=Number.isFinite(r)&&Number.isFinite(t)&&t>0?-Math.sin(r*Math.PI/180)*(1-.6*Math.min(t,60)/60):0,i=(Math.round((180+n*75)/15)*15+360)%360,c=i*Math.PI/180;return{angle:i,x:+Math.sin(c).toFixed(2)||0,y:+(-Math.cos(c)).toFixed(2)||0}},qt=(e,a,r,t)=>{if(!e||!e.includes("blur"))return{};let[n,i,c]=r==="light"?[.95,.5,.35]:[.36,.12,.08],s=(d,l)=>`${+(d*l).toFixed(2)}px`,o=(a??"").split(/,(?![^(]*\))/).map(d=>d.trim()).filter(d=>d&&d!=="none"&&!d.startsWith("inset"));return{"--af-card-filter":`${e} saturate(1.05)`,"--af-card-shadow":[`inset ${s(1.5,t.x)} ${s(1.5,t.y)} 0 rgba(255, 255, 255, ${n})`,`inset ${s(12,t.x)} ${s(12,t.y)} 18px -10px rgba(255, 255, 255, ${i})`,`inset ${s(-1,t.x)} ${s(-1,t.y)} 0 rgba(255, 255, 255, ${c})`,...o].join(", ")}},Xt=T.filter(e=>!e.hidden).map(({id:e,name:a,hint:r,tiles:t,flap:n})=>({id:e,name:a,hint:r,tiles:t,flap:n})),Or=new Set(["signature","glass","aurora","softui","verspielt","bilderbuch","boho","daheim","wohnapp","axel","hemma","hemma_schlicht","ha_theme","liquid","papierschnitt"]),Pr=new Set(["sternkarte","editorial","swiss","rams","galerie","papier","analog","klartext","lobby","japandi","nachtwache"]),Jt=(e,a)=>a==="bar"||a==="float"||a==="line"?a:Or.has(e??"")||(e??"").startsWith("saison")?"float":Pr.has(e??"")?"line":"bar",Qt=e=>{let a=ra[e??""]??e;return T.find(r=>r.id===(a==="saisonal"?Be(new Date):a))?.air??1},an=(e,a)=>a===1?e:a===0?{...e,padX:0,padY:0,gap:0}:{...e,padX:Math.round(e.padX*a),padY:Math.round(e.padY*a)},ra={gold:"ruhig",minimal:"klar",weissgold:"ruhig",pastell:"wohnapp",tonal:"wohnapp",kacheln:"daheim",zeitung:"editorial",weihnachten:"saisonal",natur:"landhaus",glanz:"glass",millennium:"glass",handheld:"pixel",rgb:"arcade"},Nr="signature",en=e=>{let a=ra[e??""]??e;return{theme:T.some(r=>r.id===a)?a:Nr,light:e==="weissgold"}},pa=e=>Object.entries(e).map(([a,r])=>`--af-${a}: ${r};`).join(`
    `),Fr=e=>({...e,sans:e.display}),Dr=e=>{if(!e.card||e.panel!==m.panel&&e.panel!==k.panel)return e;let a=!e["card-border"]||e["card-border"].startsWith("0 "),r=e["card-shadow"]&&e["card-shadow"]!=="none"?`${e["card-shadow"]}, `:"";return{...e,panel:"var(--af-card)","panel-base":"var(--af-bg)","panel-shadow":`${r}var(--af-shadow)`,...!a&&{"panel-border":"var(--af-card-border)"}}},ha=e=>Dr(Fr(e)),Wr=T.map(e=>`
  :host([theme="${e.id}"]) {
    ${pa(ha({...e.shared,...e.dark}))}
  }
  :host([theme="${e.id}"][mode="light"]) {
    ${pa(ha({...e.shared,...e.light}))}
  }`).join(`
`),Fe=/^(bg-art|flow-|paper-)/,jr=/^(good|alert|warn|cold|arc-|pendant|photo-)/,Ur=/^(ink|line$)/,De=/^(bg-art|flow-|paper-|panel|chip|veil|mist|surface)/,We=(e,a)=>Object.fromEntries(Object.entries(e).filter(([r])=>a(r))),Y=e=>aa(U(e)??[0,0,0]),rn=(e,a)=>Y(T.find(r=>r.id===e)?.[a].bg)>.3?"light":"dark",tn=e=>!!T.find(a=>a.id===e&&!a.still&&["dark","light"].some(r=>H(a[r]["bg-art"]))),Ra=new Map,Xa=(e,a,r)=>{let t=JSON.stringify([e,a,r]),n=Ra.get(t);if(n)return n;let i=Br(e,a,r);return Ra.size>40&&Ra.clear(),Ra.set(t,i),i},nn=(e,a,r,t,n=1)=>{let i=T.find(o=>o.id===e)?.[a];if(!i?.["field-1"])return"";let c={...i,...Xa(e,a,r)},s=Math.floor(t/([18e5,6e5,18e4][n-1]??18e5));return`${pa({...Object.fromEntries([0,1,2,3,4].map(o=>[`field-${o+1}`,c[`field-${(o+s)%5+1}`]])),"field-fade":"8s"})};`},Br=(e,a,{set:r,tones:t,motif:n})=>{let i=T.find(b=>b.id===e);if(!i||i.still)return{};let c=ha({...x,...i.shared,...i[a]}),s={...c},o=!r?.ink&&H(i.dark.ink,.25),d=(b,v=()=>!0)=>s={...s,...Te(We(s,h=>!jr.test(h)&&(o||!Ur.test(h))&&v(h)),b)},l=Q(s["bg-art"]??"").map(b=>`#${ba(b)}`).find(b=>H(b,.08)),f=l&&[s.accent,s.bg].every(b=>!H(b)||Math.abs(Z(C(b).h,C(l).h))>=45)?l:void 0;if(r?.bg){let b=(Y(r.bg)+.05)/(Y(s.bg)+.05),v={map:[[s.accent,C(r.accent??s.accent)],[s.bg,C(r.bg)],[f,C(r.bg)]],more:[C(r.cold??"")??[]].flat(),swap:[[s.bg,r.bg],[s.card,r.card],[s.accent,r.accent]]};d(v,h=>!De.test(h)),d({...v,light:h=>Math.max(0,Math.min(1,(h+.05)*b-.05))},h=>De.test(h))}let[g,p]=[C(r?.art??""),C(r?.art_2??"")];if((g||p)&&d({map:H(s.bg)?[[s.bg,g],[s.accent,p??g]]:[[s.accent,g??p]],more:p?[p]:[]},b=>Fe.test(b)),t?.length){let[b,v=b,h=b]=t,$=q=>q.h>=35&&q.h<=75,[M,A]=$(b)&&!$(v)&&Math.abs(Z(b.h,v.h))>30?[v,b]:[b,v],D=Y(s.bg)<=.3,R=H(s.bg,.12),E=R&&Math.abs(Z(C(s.bg).h,C(s.accent).h))>=45,_=E?A:M,ta={..._,s:_.s&&Math.max(.4,Math.min(.8,_.s))},ae=(q,Je,re)=>{let te=Ga(q,re,M.h);return`#${ba(ga(te.h,Math.min(te.s,Je),re))}`},Xe=R?void 0:ae(M,.45,Math.max(.005,Math.min(.87,Y(s.bg))));d({map:[[s.accent,ta],[s.bg,M],[r?.bg?void 0:f,M]],more:[E?h:A,h],deep:M.h,swap:[[s.bg,Xe],[s.accent,H(s.accent)?ae(ta,.8,Y(s.accent)):_a({...ta,l:D?.7:.38})]]},q=>n!=="style"||!Fe.test(q));let ee=Ce([M,A,h],D?"dark":"light");Object.assign(s,n!=="none"&&H(s["bg-art"])?{"cover-tint":ee["cover-tint"]}:ee)}if(n==="none")for(let b of Object.keys(s))b.startsWith("bg-art")&&(s[b]="none");if(s.accent!==c.accent||s.bg!==c.bg){let b=Z(C(c.accent).h,C(s.accent).h);for(let h of"bin-filter night-dim".split(" "))s[h]&&(s[h]=s[h].replace(/hue-rotate\((-?\d+)deg\)/,($,M)=>`hue-rotate(${Math.round(Number(M)+b)}deg)`));s["f-disc"]&&(s["f-disc"]=`#${ba(ga(C(s["f-lead"]).h,.6,Y(c["f-disc"])*.7))}`),Ke("#ffffff",s.accent)<2.6&&(s["on-accent"]="#16181c");let v=r?.ink??s.ink;for(let h of["accent","accent-text","good-text","cold","alert"])s[h]=Ve(h==="accent-text"?s.accent:h==="good-text"?r?.good??c.good:h==="cold"||h==="alert"?r?.[h]??c[h]:s[h],Ie[h],v,s.bg,s.card)}return We(s,b=>s[b]!==c[b])},cn=["--af-card-filter","--af-card-border","--af-card-rule","--af-card-shadow","--af-card-tint","--af-card-art"],sn={solid:{"--af-card":"color-mix(in srgb, var(--af-ink) 7%, var(--af-bg))","--af-card-filter":"none","--af-card-border":"1px solid var(--af-line)","--af-card-rule":"1px solid var(--af-line)"},glass:{"--af-card":"color-mix(in srgb, var(--af-bg) 40%, transparent)","--af-card-filter":"blur(22px) saturate(1.4)","--af-card-border":"1px solid color-mix(in srgb, var(--af-ink) 14%, transparent)","--af-card-rule":"1px solid color-mix(in srgb, var(--af-ink) 22%, transparent)","--af-card-shadow":"0 14px 40px rgba(0, 0, 0, 0.18)"},outline:{"--af-card":"transparent","--af-card-filter":"none","--af-card-border":"1.5px solid color-mix(in srgb, var(--af-ink) 24%, transparent)","--af-card-rule":"1.5px solid color-mix(in srgb, var(--af-ink) 24%, transparent)","--af-card-shadow":"none","--af-card-tint":"transparent","--af-card-art":"none"},none:{"--af-card":"transparent","--af-card-filter":"none","--af-card-border":"none","--af-card-rule":"none","--af-card-shadow":"none","--af-card-tint":"transparent","--af-card-art":"none"}},on=(e,a,r={})=>{let t=T.find(i=>i.id===e);if(!t)return"";let n=Object.fromEntries(T.flatMap(i=>Object.keys({...i.shared,...i.dark,...i.light})).map(i=>[i,"initial"]));return pa({...n,...ha({...x,...t.shared,...t[a]}),...Xa(e,a,r)})},ln=[z`
    :host {
      --af-ease: cubic-bezier(0.22, 0.8, 0.24, 1);
      --af-ease-io: cubic-bezier(0.65, 0, 0.35, 1);
      --af-ease-soft: cubic-bezier(0.45, 0, 0.25, 1);
    }
  `,ia(`:host { ${pa(ha({...x,...Za(m)}))} }`),ia(Wr),z`
    /* Abendstimmung: dunkle Stile werden nach Sonnenuntergang etwas wärmer */
    :host([evening]:not([mode="light"])) {
      --af-ink: #f2e0c8;
      --af-ink-2: rgba(242, 224, 200, 0.64);
      --af-ink-3: rgba(242, 224, 200, 0.5);
    }
    :host([evening][theme="glass"]:not([mode="light"])) {
      --af-ink: #fbf3e4;
      --af-ink-2: rgba(251, 243, 228, 0.68);
      --af-ink-3: rgba(251, 243, 228, 0.5);
    }
  `],dn={signature:"mark",klartext:"band",glass:"pane",editorial:"print",papier:"mast",analog:"slab",daheim:"tile",wohnapp:"bento",hemma:"dock",hemma_schlicht:"half",ha_theme:"app",bauhaus:"block",swiss:"poster",klar:"split",axel:"low",liquid:"lens",fallblatt:"flap",leitsystem:"sign",roehre:"tube",japandi:"enso",boho:"arch",softui:"well",bilderbuch:"cut",verspielt:"pill",galerie:"frame",cockpit:"dial",rams:"device",terminal:"term",pixel:"led",arcade:"neon",artdeco:"axis",lobby:"axis",farbfeld:"field",papierschnitt:"paper",sternkarte:"chart",landhaus:"axis",aurora:"axis",saisonal:"season",...Object.fromEntries(Ya.map(e=>[e.id,"season"]))},fn=new Set(["pane","block","arch","cut","pill","axis","enso","dial","frame","slab","well","field","paper","chart"]),gn=(e,a,r={})=>{let t=T.find(o=>o.id===e);if(!t)return"";let n={...t,dark:{...t.dark,...Xa(e,"dark",r)}},i=["bg","accent","accent-soft","card","card-border","card-shadow","card-filter","card-rule","card-tint","good-text","alert"].map(o=>[o,n.dark[o]]);for(let o of Object.keys(n.dark))/^(field|heat|paper|well)-/.test(o)&&i.push([o,n.dark[o]]);let s=["face","face-ink","plate","label-color",...Object.keys(n.shared).filter(o=>o.startsWith("f-")&&String(n.shared[o]).includes("var("))].map(o=>[o,n.dark[o]??n.shared[o]]);return[...i,...s,["pill-ink",n.dark["pill-ink"]??"initial"]].filter(([o,d])=>d&&!a(`--af-${o}`)).map(([o,d])=>`--af-${o}:${d};`).join("")},bn=z`
  .onphoto {
    --af-ink: #ffffff;
    --af-ink-2: rgba(255, 255, 255, var(--af-c2, 0.78));
    --af-ink-3: rgba(255, 255, 255, var(--af-c3, 0.55));
    --af-line: rgba(255, 255, 255, 0.16);
    --af-surface: rgba(10, 10, 10, 0.28);
    --af-cold: #b8d0e6;
    /* helle Stile haben einen dunklen Akzent – auf dem Foto braucht er Licht */
    --af-accent-text: color-mix(in srgb, var(--af-accent) 60%, #fff);
    /* Schrift auf dem Foto: etwas kräftiger und mit weichem Schatten direkt hinter den Buchstaben */
    --af-photo-weight: 100;
    --af-photo-shadow: 0 0 3px rgba(0, 0, 0, 0.35), 0 2px 24px rgba(0, 0, 0, 0.5);
    --af-photo-filter: drop-shadow(0 0 3px rgba(0, 0, 0, 0.5));
  }
`,pn=z`
  .night {
    --af-bg-art: none;
    --af-cover-1: transparent;
    --af-cover-2: transparent;
    --af-cover-3: transparent;
    --af-cover-tint: transparent;
    /* Farbton: Bernstein – oder Rot (--af-night-rgb vom Display, Nachtfarbe „Rot“) */
    --af-card: rgba(var(--af-night-rgb, 106, 82, 52), 0.06);
    --af-card-filter: none;
    --af-card-shadow: none;
    --af-card-border: 1px solid rgba(var(--af-night-rgb, 106, 82, 52), 0.2);
    --af-bg: #000;
    --af-ink: rgb(var(--af-night-rgb, 106, 82, 52));
    --af-ink-2: rgba(var(--af-night-rgb, 106, 82, 52), 0.72);
    --af-ink-3: rgba(var(--af-night-rgb, 106, 82, 52), 0.54);
    --af-accent: rgb(var(--af-night-rgb, 106, 82, 52));
    --af-accent-text: rgb(var(--af-night-rgb, 106, 82, 52));
    --af-good-text: rgb(var(--af-night-rgb, 106, 82, 52));
    --af-night-dim: grayscale(1) sepia(0.7) brightness(0.5);
    --af-sun: rgb(var(--af-night-rgb, 106, 82, 52));
    --af-good: rgb(var(--af-night-rgb, 106, 82, 52));
    --af-lead: rgb(var(--af-night-rgb, 106, 82, 52));
    /* im dunklen Zimmer darf der Doppelpunkt nicht das Hellste sein */
    --af-colon: currentColor;
    --af-colon-opacity: 0.55;
    --af-line: rgba(var(--af-night-rgb, 106, 82, 52), 0.2);
    --af-surface: rgba(var(--af-night-rgb, 106, 82, 52), 0.06);
    /* nichts leuchtet: Schilder, Blätter, Balken und Regenblau in der Nachtfarbe */
    --af-cold: rgb(var(--af-night-rgb, 106, 82, 52));
    --af-bar-fill: rgb(var(--af-night-rgb, 106, 82, 52));
    --af-face: none;
    --af-face-ink: rgb(var(--af-night-rgb, 106, 82, 52));
    --af-face-line: none;
    --af-label-color: rgba(var(--af-night-rgb, 106, 82, 52), 0.72);
    --af-flap-bg: #0b0906;
    --af-flap-ink: rgb(var(--af-night-rgb, 106, 82, 52));
    /* eingeschaltete Kacheln: gedämpfte Fläche statt Weiß */
    --af-tile-on: rgba(var(--af-night-rgb, 106, 82, 52), 0.22);
    --af-tile-on-ink: rgb(var(--af-night-rgb, 106, 82, 52));
    --af-tile-ic: rgba(var(--af-night-rgb, 106, 82, 52), 0.3);
    --af-tile-ic-ink: rgb(var(--af-night-rgb, 106, 82, 52));
    --af-chip: rgba(var(--af-night-rgb, 106, 82, 52), 0.1);
    /* farbige Leiste am Kartenrand (Leitsystem) und Farbfelder gibt es nachts nicht: ohne Wert gilt die Nachtkarte */
    --af-card-rule: initial;
    --af-field-1: initial;
    --af-field-2: initial;
    --af-field-3: initial;
    --af-field-4: initial;
    --af-field-5: initial;
  }
`,Ir=z`
/* E-Ink (--af-still: 1): keine Animationen und Übergänge – jedes Zwischenbild zeichnet den Bildschirm neu */
@container style(--af-still: 1) {
  *,
  *::before,
  *::after {
    animation: none !important;
    transition: none !important;
  }
}
`,Ze=[Ir,Se,z`
  /* Bewegte Anzeigen (design.chart_motion / motion): Balken wachsen, Kurven zeichnen sich ein, Ringe laufen auf ihren Wert.
     Die Anzeige setzt --af-*-anim (Art), --af-tempo (Dauer), --af-from (Deutlichkeit) und --af-motion-delay: Die Bewegung
     beginnt erst, wenn der Seitenwechsel die Seite weitgehend eingeblendet hat – plus Versatz je Karte (--af-i) und Balken (--af-j). */
  :host {
    --af-motion-wait: calc(var(--af-motion-delay, 0s) + var(--af-i, 0) * var(--af-stagger, 0ms));
  }
  .bar > i,
  .meter > i,
  .pos > i,
  .grow-y {
    transform-origin: left;
    animation: var(--af-bar-anim, af-grow 1.1s cubic-bezier(0.22, 0.8, 0.24, 1) both);
    animation-duration: calc(1.1s * var(--af-tempo, 1));
    animation-delay: calc(var(--af-motion-wait) + var(--af-j, 0) * 0.6s * var(--af-tempo, 1));
    /* neuer Wert, während die Seite steht: gleiten statt springen */
    transition-property: width, height, left, right, transform;
    transition-duration: var(--af-glide, 0s);
    transition-timing-function: cubic-bezier(0.22, 0.8, 0.24, 1);
  }
  /* Säulen wachsen von unten */
  .grow-y,
  .bar > i.grow-y {
    transform-origin: bottom;
    transform-box: fill-box;
    --af-gx: 1;
    --af-gy: var(--af-from, 0);
  }
  .chart-reveal {
    animation: var(--af-curve-anim, af-reveal 1.1s cubic-bezier(0.22, 0.8, 0.24, 1) both);
    animation-duration: calc(1.1s * var(--af-tempo, 1));
    animation-delay: var(--af-motion-wait);
  }
  .ring-sweep {
    animation: var(--af-ring-anim, af-sweep 1.1s cubic-bezier(0.22, 0.8, 0.24, 1) both);
    animation-duration: calc(1.1s * var(--af-tempo, 1));
    animation-delay: var(--af-motion-wait);
    transition: stroke-dasharray var(--af-glide, 0s) cubic-bezier(0.22, 0.8, 0.24, 1);
  }
  /* Diagramm: erst die Linie, dann füllt sich die Fläche, zuletzt setzt sich ein Punkt auf den aktuellen Wert */
  .chart-reveal .fill {
    animation: af-show calc(0.8s * var(--af-tempo, 1)) ease both;
    animation-delay: calc(var(--af-motion-wait) + 0.5s * var(--af-tempo, 1));
  }
  .chart-dot {
    position: absolute;
    width: 12px;
    height: 12px;
    border-radius: 50%;
    background: var(--c, var(--af-accent));
    transform: translate(-50%, -50%);
    pointer-events: none;
    animation: var(--af-dot-anim, af-pop 0.9s cubic-bezier(0.34, 1.56, 0.64, 1) both);
    animation-duration: calc(0.9s * var(--af-tempo, 1));
    animation-delay: calc(var(--af-motion-wait) + 1s * var(--af-tempo, 1));
  }
  /* Aktueller Wert: alle paar Sekunden eine leise Welle (motion.idle: live, sonst angehalten und unsichtbar) */
  .chart-dot::before,
  .beat::before {
    content: "";
    position: absolute;
    inset: 0;
    border-radius: 50%;
    background: inherit;
    opacity: 0;
    animation: af-beat 5s ease-out calc(3s + var(--af-b, 0) * 0.7s) infinite;
    animation-play-state: var(--af-live, paused);
  }
  @keyframes af-beat {
    0% {
      opacity: 0;
      transform: scale(1);
    }
    6% {
      opacity: 0.55;
    }
    45%,
    100% {
      opacity: 0;
      transform: scale(3.2);
    }
  }
  /* Neuer Wert: Pfeil in Richtung der Änderung, blendet nach ein paar Sekunden aus */
  .num[data-trend]::after {
    content: "▲";
    display: inline-block;
    margin-left: 0.25em;
    font-size: 0.4em;
    vertical-align: 0.9em;
    color: var(--af-accent);
    animation: af-trend 6s ease both;
  }
  .num[data-trend="down"]::after {
    content: "▼";
    color: var(--af-cold, var(--af-accent));
  }
  @keyframes af-grow {
    from {
      transform: scale(var(--af-gx, var(--af-from, 0)), var(--af-gy, 1));
    }
  }
  @keyframes af-fade {
    from {
      opacity: 0;
      transform: translateY(6px);
    }
  }
  @keyframes af-reveal {
    from {
      clip-path: inset(0 calc((1 - var(--af-from, 0)) * 100%) 0 0);
    }
  }
  @keyframes af-sweep {
    from {
      stroke-dasharray: 0 100;
    }
  }
  @keyframes af-pop {
    0% {
      transform: translate(-50%, -50%) scale(0);
      box-shadow: 0 0 0 0 var(--c, var(--af-accent));
    }
    50% {
      transform: translate(-50%, -50%) scale(1);
    }
    100% {
      transform: translate(-50%, -50%) scale(1);
      box-shadow: 0 0 0 14px transparent;
    }
  }
  @keyframes af-show {
    from {
      opacity: 0;
    }
  }
  @keyframes af-trend {
    0%, 70% {
      opacity: 1;
    }
    100% {
      opacity: 0;
    }
  }
  @media (prefers-reduced-motion: reduce) {
    .bar > i,
    .meter > i,
    .pos > i,
    .grow-y,
    .chart-reveal,
    .chart-reveal .fill,
    .chart-dot,
    .chart-dot::before,
    .beat::before,
    .ring-sweep {
      animation: none;
      transition: none;
    }
  }
  /* Textgröße „aus der Ferne“ (--af-far: 1): Zweitzeilen und Details entfallen, der Rest wird groß */
  @container style(--af-far: 1) {
    .b,
    .desc,
    .rm,
    .meta {
      display: none !important;
    }
  }
  /* … ebenso, wenn eine Kachel sonst unter ihre kleinste Schrift schrumpfen müsste (fitToBox) */
  :host([tight]) :is(.b, .desc, .rm, .meta) {
    display: none !important;
  }
  :host {
    display: block;
    box-sizing: border-box;
    width: 100%;
    height: 100%;
    color: var(--af-ink);
    font-family: var(--af-sans);
    font-variant-numeric: lining-nums;
    /* Schriften mit kleinen Kleinbuchstaben wirken im Text winzig: der Stil gibt die Zielhöhe vor */
    font-size-adjust: var(--af-text-adjust, none);
    -webkit-font-smoothing: antialiased;
  }
  /* feste Ziffernbreite nur, wo jede Sekunde etwas zählt: Viele Schriften zeichnen dafür eine andere 1 */
  .tick {
    font-variant-numeric: tabular-nums lining-nums;
  }
  .display {
    font-family: var(--af-display);
    font-size-adjust: none;
    font-variation-settings: var(--af-display-axes, normal);
    font-weight: calc(var(--af-clock-weight) + var(--af-clock-weight-shift, 0) + var(--af-photo-weight, 0));
    letter-spacing: var(--af-clock-track);
    font-optical-sizing: auto;
    color: var(--af-lead, inherit);
    /* auf Fotos Schatten für die Lesbarkeit, sonst Leuchten (Neon, LED) – nur in Stilen, die es setzen */
    text-shadow: var(--af-photo-shadow, var(--af-glow, none));
  }
  /* Überschriften: Form kommt vom Stil (Versalien gesperrt oder z. B. farbig im Satzbau) */
  .label {
    font-size: max(16px, calc(16px * var(--af-fs, 1)));
    letter-spacing: var(--af-label-track, 0.16em);
    text-transform: var(--af-label-case, uppercase);
    color: var(--af-label-color, var(--af-ink-3));
    font-weight: var(--af-label-weight, 500);
  }
  /* Kachel ohne Überschrift (look.label: false) */
  :host([nolabel]) .label {
    display: none !important;
  }
  .muted {
    color: var(--af-ink-2);
  }
  .faint {
    color: var(--af-ink-3);
  }
  .ic {
    width: 1em;
    height: 1em;
    flex: none;
    display: inline-block;
    vertical-align: -0.14em;
  }
  /* Karten-Form kommt vom Stil: Fläche, Glas oder nur eine Linie oben */
  .card {
    box-sizing: border-box;
    height: 100%;
    /* oben eine Tönung in der Cover-Farbe (sonst durchsichtig) – nicht bei Stilen, deren Karten nur eine Linie sind */
    background:
      linear-gradient(var(--af-card-tint, var(--af-cover-tint)), var(--af-card-tint, var(--af-cover-tint))),
      var(--af-card, var(--af-surface));
    border: var(--af-card-border, 1px solid var(--af-line));
    border-top: var(--af-card-rule, var(--af-card-border, 1px solid var(--af-line)));
    border-radius: var(--af-card-radius, 40px);
    box-shadow: var(--af-card-shadow, none);
    backdrop-filter: var(--af-card-filter, none);
    -webkit-backdrop-filter: var(--af-card-filter, none);
    padding: var(--af-card-pad, 40px);
    display: flex;
    flex-direction: column;
    overflow: hidden;
  }
  .dot {
    width: 4px;
    height: 4px;
    border-radius: 50%;
    background: var(--af-ink-3);
    flex: none;
  }
`],hn=z`
  :host {
    display: flex;
    flex-direction: column;
    justify-content: var(--af-valign, flex-start);
    align-items: var(--af-align, flex-start);
    text-align: var(--af-text-align, left);
  }
`;var Ja=[[.94,1],[.85,1],[.65,1],[.45,.94],[.35,.88],[.3,.82]],Gr=[[1.3,1],[1.6,1],[1.6,1.1],[1.9,1.1],[1.9,1.2],[2.2,1.2],[2.2,1.3],[2.6,1.3]],Kr=e=>{let a=/^([^\d]*?)([-−]?)(\d+(?:[.,]\d+)?)([^\d]*)$/s.exec(e);if(!a)return null;let[,r,t,n,i]=a,c=/[.,]/.exec(n)?.[0]??"",s=c?n.length-n.indexOf(c)-1:0;return s===3?null:{pre:r,post:i,sep:c,decimals:s,minus:t||"-",value:(t?-1:1)*parseFloat(n.replace(",","."))}},kn={weather:{compact:[220,190],full:[700,330]},value:{compact:[140,80]},price:{compact:[330,300]},agenda:{compact:[260,200],full:[600,330]},rooms:{compact:[330,300]},power:{compact:[300,190]},persons:{compact:[240,200]}},Ye=(e,a,r,t)=>{if(t==="compact"||t==="normal"||t==="full")return t;if(!e||!a)return"normal";let{compact:n,full:i}=r;return n&&(e<n[0]||a<n[1])?"compact":i&&e>=i[0]&&a>=i[1]?"full":"normal"},Vr=new Set(["on","open","opening","playing","home","detected","unlocked","heat","cool","cleaning","active","triggered","running"]),ma=class ma extends W{constructor(){super(...arguments);this.options={};this.counts=new WeakMap;this.fontWait=!1;this.grows=!1;this.grown={key:"",dense:1,scale:1,base:1};this.dropRows=!1}density(r,t=!1){if(t)return this.removeAttribute("density"),"normal";let n=Ye(this.offsetWidth,this.offsetHeight,r,this.options.density);return!this.sizeWatch&&typeof ResizeObserver<"u"&&(this.sizeWatch=new ResizeObserver(()=>{Ye(this.offsetWidth,this.offsetHeight,r,this.options.density)!==this.stage&&this.requestUpdate()}),this.sizeWatch.observe(this)),this.stage=n,this.setAttribute("density",n),n}get lively(){let r=this.ctx;if(!r||r.still||r.night||this.options?.animate===!1)return!1;let t=r.motion??qa(r.config?.design,void 0,r.theme);return t.style!=="off"&&t.idle!=="off"}update(r){this.toggleAttribute("lively",this.lively),super.update(r)}disconnectedCallback(){super.disconnectedCallback(),this.sizeWatch?.disconnect(),this.sizeWatch=void 0}watched(){return[]}updated(r){super.updated?.(r),this.fitToBox(),this.countUp()}countUp(){let r=this.ctx;if(!r||r.still||r.ticker===!1||document.hidden||matchMedia("(prefers-reduced-motion: reduce)").matches)return;let t=r.motion??qa(r.config?.design,void 0,r.theme),n=t.style==="soft"||t.style==="spring",i=this.renderRoot.querySelectorAll(".big.num, .v.num, .now.num, .val.num");if(!i.length)return;let c=t.duration*1e3,s;for(let o of i){let d=[...o.childNodes].find(E=>E.nodeType===Node.TEXT_NODE&&/\d/.test(E.data)),l=this.counts.get(o);if(!d||d.data===l?.last)continue;cancelAnimationFrame(l?.raf??0),clearTimeout(l?.safety),l?.reel?.remove();let f=d.data,g=Kr(f),p=n&&(t.count==="all"||t.count==="big"&&!o.classList.contains("val")),b=!!l&&!!g&&g.value!==l.value;b&&t.style!=="off"&&this.highlight(o,g.value>l.value,t,l);let v=l?l.value:g?r.calm?g.value:g.value*(t.strength==="subtle"?.65:0):0;if(b&&t.change==="roll"&&t.when!=="page"&&t.style!=="off"&&(t.count==="all"||t.count==="big"&&!o.classList.contains("val"))){let E=this.roll(o,d,l.shown??l.last,g.value>l.value,c);if(E){let _={last:"",value:g.value,raf:0,trend:l.trend,reel:E,shown:f,safety:0};_.safety=window.setTimeout(()=>{E.remove(),_.last=d.data=f},c+60),this.counts.set(o,_);continue}}if(!g||!p||g.value===v||l&&t.when==="page"){this.counts.set(o,{...l,shown:void 0,reel:void 0,last:f,value:g?.value??v,raf:0});continue}if(s===void 0){let E=getComputedStyle(this),_=(parseFloat(E.getPropertyValue("--af-i"))||0)*(parseFloat(E.getPropertyValue("--af-stagger"))||0);s=l?0:Math.max(0,(r.motionAt??0)+_-performance.now())}let h={last:f,value:v,raf:0,trend:l?.trend};this.counts.set(o,h),h.safety=window.setTimeout(()=>{cancelAnimationFrame(h.raf),h.value=g.value,h.last=d.data=f},s+c+300);let $=performance.now()+s,M=Math.min(1,Math.abs(g.value-v)/Math.max(Math.abs(g.value),Math.abs(v),1e-9)),A=t.style==="spring"?1.2*M:0,D=E=>1+(A+1)*(E-1)**3+A*(E-1)**2,R=E=>{let _=Math.max(0,Math.min(1,(E-$)/c));h.value=v+(g.value-v)*D(_);let ta=Math.abs(h.value).toFixed(g.decimals).replace(".",g.sep||".");h.last=d.data=_===1?f:`${g.pre}${h.value<0?g.minus:""}${ta}${g.post}`,_<1&&(h.raf=requestAnimationFrame(R))};R(performance.now())}}roll(r,t,n,i,c){let s=t.data;if(n===s||typeof r.animate!="function"||getComputedStyle(r).backgroundClip==="text")return;let o=document.createElement("span");o.className="reel";let d=n.trim().padStart(s.trim().length," ").slice(-s.trim().length);return[...s.trim()].forEach((l,f)=>{if(!/\d/.test(l)||l===d[f])return o.append(l);let p=[/\d/.test(d[f])?Number(d[f]):0];for(;p.at(-1)!==Number(l);)p.push((p.at(-1)+(i?1:9))%10);i||p.reverse();let b=document.createElement("span");b.className="rd";let v=document.createElement("span"),h=M=>Object.assign(document.createElement("i"),{textContent:String(M)});v.append(...p.map(h)),b.append(h(l),v),o.append(b);let $=`translateY(-${(p.length-1)/p.length*100}%)`;v.animate(i?[{transform:"none"},{transform:$}]:[{transform:$},{transform:"none"}],{duration:c,easing:"cubic-bezier(0.3, 0.1, 0.2, 1)",fill:"both"})}),t.data="",t.after(o),o}highlight(r,t,n,i){if(n.highlight==="glow"||n.highlight==="both"){let c=getComputedStyle(r).getPropertyValue("--af-accent").trim()||"currentColor",s=n.strength==="subtle"?8:n.strength==="strong"?28:n.strength==="stage"?40:16;r.animate?.([{color:c,textShadow:`0 0 ${s}px ${c}`},{}],{duration:1800*(n.duration/ua),easing:"ease-out"})}if(n.highlight==="arrow"||n.highlight==="both"){let c=r;clearTimeout(i.trend),c.dataset.trend="",delete c.dataset.trend,c.offsetWidth,c.dataset.trend=t?"up":"down",i.trend=window.setTimeout(()=>delete c.dataset.trend,6e3)}}fitToBox(){document.fonts?.status==="loading"&&!this.fontWait&&(this.fontWait=!0,document.fonts.addEventListener("loadingdone",()=>{this.fontWait=!1,this.grown.key="",this.isConnected&&this.fitToBox()},{once:!0}));let r=()=>{for(let o of["--af-dense","--af-fs"])this.style.removeProperty(o);for(let o of["tight","bare"])this.removeAttribute(o)};r();for(let o of this.fitRows())o.style.removeProperty("display");if(!this.clientHeight)return;let t=parseFloat(getComputedStyle(this).getPropertyValue("--af-fs"))||1,n=([o,d])=>{this.style.setProperty("--af-dense",String(o)),this.style.setProperty("--af-fs",String(t*d))},i=()=>this.scrollHeight-this.clientHeight,c=2;if(i()>c&&!this.dropRows&&(this.setAttribute("bare",""),this.setAttribute("tight",""),n(Ja.at(-1)),c=Math.max(c,i()),r()),this.grows&&this.growToBox(t),i()<=c)return;for(let[o,d]of Ja){if(d!==1)break;if(this.style.setProperty("--af-dense",String(o)),i()<=c)return}if(this.style.removeProperty("--af-dense"),this.setAttribute("bare",""),i()<=c)return;for(let o of[!1,!0]){this.toggleAttribute("tight",o);for(let d of Ja)if(n(d),i()<=c)return}let s=this.fitRows();for(;s.length>1&&i()>c;)s.pop().style.display="none"}grow(r,t){r!==1?this.style.setProperty("--af-dense",String(r)):this.style.removeProperty("--af-dense"),t!==1?this.style.setProperty("--af-fs",String(this.grown.base*t)):this.style.removeProperty("--af-fs")}growToBox(r){let t=this.parentElement;if(this.grows!=="free"&&!t?.classList.contains("boxed"))return;let n=()=>{Object.assign(this.style,{height:"auto",alignSelf:"flex-start"});let l=this.offsetHeight;return Object.assign(this.style,{height:"",alignSelf:""}),l},i=n(),c=this.clientHeight*.96,s=[this.clientWidth,this.clientHeight,i,r,this.renderRoot.textContent?.length].join();if(this.grown.key!==s){this.grown={key:s,dense:1,scale:1,base:r};let l=()=>[...this.renderRoot.querySelectorAll("*")].reduce((p,b)=>p+(b.clientWidth?Math.max(0,b.scrollWidth-b.clientWidth-1):0),0),f=l(),g=1/0;for(let[p,b]of i&&i<c*.86?Gr:[]){let v=Math.min(b,g);if(this.grow(p,v),l()>f&&this.grow(p,v=g=this.grown.scale),n()>c)break;Object.assign(this.grown,{dense:p,scale:v})}}let o=[...t?.parentElement?.querySelectorAll(":scope > .cell.boxed > *")??[]].filter(l=>l instanceof ma&&!!l.grows&&!!l.grown.key);o.includes(this)||o.push(this);let d=Math.min(...o.map(l=>l.grown.scale));for(let l of o)(l===this||l.grown.dense>1)&&l.grow(l.grown.dense,d)}fitRows(){return this.dropRows?[...this.renderRoot.querySelectorAll(".row")]:[]}get now(){return new Date(this.ctx?.at??Date.now())}shouldUpdate(r){if(r.size===1&&r.has("hass")){let t=r.get("hass");if(!t||!this.hass)return!0;let n=this.watched().filter(i=>i&&t.states[i]!==this.hass.states[i]);return n.length&&this.react(t,n),n.length>0}return!0}react(r,t){let n=this.ctx,i=n?.motion;if(!i||i.react!=="pulse"||i.style==="off"||n.still||n.ticker===!1||document.hidden||matchMedia("(prefers-reduced-motion: reduce)").matches)return;let c=t.map(f=>[r.states[f]?.state,this.hass.states[f]?.state]).find(([f,g])=>f!==g&&f!=null&&g!=null&&isNaN(Number(g))&&!["unavailable","unknown"].includes(f)&&!["unavailable","unknown"].includes(g));if(!c)return;let s=this.parentElement??this,o=i.strength==="subtle"?.5:i.strength==="strong"||i.strength==="stage"?1.6:1,d=getComputedStyle(this).getPropertyValue("--af-accent").trim()||"currentColor",l=Vr.has(c[1]);s.animate?.(l?[{transform:"scale(1)",boxShadow:`0 0 0 0 ${d}`},{transform:`scale(${1+.04*o})`,boxShadow:`0 0 0 ${10*o}px color-mix(in srgb, ${d} 35%, transparent)`,offset:.25},{transform:"scale(1)",offset:.5},{transform:`scale(${1+.025*o})`,boxShadow:`0 0 0 ${6*o}px color-mix(in srgb, ${d} 20%, transparent)`,offset:.75},{transform:"scale(1)",boxShadow:"0 0 0 0 transparent"}]:[{transform:"translateY(0)"},{transform:`translateY(${-14*o}px)`,offset:.35,easing:"cubic-bezier(0.3, 0, 0.5, 1)"},{transform:"translateY(0)",offset:.7},{transform:`translateY(${-4*o}px)`,offset:.85},{transform:"translateY(0)"}],{duration:1400*(i.duration/ua),easing:"ease-out",composite:"add"})}};ma.properties={hass:{attribute:!1},options:{attribute:!1},ctx:{attribute:!1}},ma.styles=Ze;var Qa=ma,qe=class extends Qa{connectedCallback(){super.connectedCallback();let a=()=>{let r=6e4-Date.now()%6e4+50;this.tickTimer=window.setTimeout(()=>{this.requestUpdate(),a()},r)};a()}disconnectedCallback(){super.disconnectedCallback(),clearTimeout(this.tickTimer)}},vn=(e,a)=>{customElements.get(e)||customElements.define(e,a)};export{ie as a,u as b,qr as c,ia as d,z as e,rt as f,tt as g,nt as h,N as i,L as j,it as k,Me as l,W as m,Le as n,Ee as o,$a as p,fa as q,yt as r,Se as s,Mt as t,_a as u,Lt as v,Et as w,Ct as x,$t as y,C as z,pr as A,Be as B,T as C,Ft as D,Dt as E,Wt as F,jt as G,Ut as H,Bt as I,It as J,Ie as K,U as L,Ke as M,Ve as N,Gt as O,Kt as P,ua as Q,qa as R,Vt as S,Zt as T,Yt as U,qt as V,Xt as W,Jt as X,Qt as Y,an as Z,ra as _,en as $,rn as aa,tn as ba,Xa as ca,nn as da,cn as ea,sn as fa,on as ga,ln as ha,dn as ia,fn as ja,gn as ka,bn as la,pn as ma,Ir as na,Ze as oa,hn as pa,kn as qa,Qa as ra,qe as sa,vn as ta};
