import{D as _t,E as Ii,F as zi,G as Ie,H as vn,N as Di,O as At,P as Ni,Q as ze,T as F,V as Tt,_ as Oi,a as _i,d as Ai,ea as Ci,h as Te,ha as Lt,i as r,ia as Fi,j as D,ja as we,k as p,ka as De,l as Ti,la as Mi,ma as P,n as y,na as Z,o as C,oa as Ze,pa as wn,q as St,qa as It,r as x,ra as qe,s as Et,sa as Pi,ta as Ri,v as L,w as Li,x as he,xa as Ye,y as Le,ya as zt}from"./chunk-PORW5XLI.js";import{b as Ei,c as Q}from"./chunk-5BEVYMCJ.js";var A=Symbol("NOT_RESOLVED");function G(e,a){return{tagName:e,nodeKind:"scalar",implicit:a.implicit??!1,matchByTagPrefix:a.matchByTagPrefix??!1,implicitFirstChars:a.implicitFirstChars??null,resolve:a.resolve,identify:a.identify,represent:a.represent??(t=>String(t)),representTagName:a.representTagName??(()=>e)}}function Pn(e,a){let t=a.finalize===void 0;return{tagName:e,nodeKind:"sequence",implicit:!1,matchByTagPrefix:a.matchByTagPrefix??!1,create:a.create,addItem:a.addItem,finalize:a.finalize??(n=>n),carrierIsResult:t,identify:a.identify,represent:a.represent??(n=>n),representTagName:a.representTagName??(()=>e)}}function Mt(e,a){let t=a.finalize===void 0;return{tagName:e,nodeKind:"mapping",implicit:!1,matchByTagPrefix:a.matchByTagPrefix??!1,create:a.create,addPair:a.addPair,has:a.has,keys:a.keys,get:a.get,finalize:a.finalize??(n=>n),carrierIsResult:t,identify:a.identify,represent:a.represent??(n=>n),representTagName:a.representTagName??(()=>e)}}var Bs=G("tag:yaml.org,2002:str",{resolve:e=>e,identify:e=>typeof e=="string"}),Ks=["","~","null","Null","NULL"],Hs=G("tag:yaml.org,2002:null",{implicit:!0,implicitFirstChars:["","~","n","N"],resolve:e=>Ks.indexOf(e)!==-1?null:A,identify:e=>e===null,represent:()=>"null"}),Gs=G("tag:yaml.org,2002:null",{implicit:!0,implicitFirstChars:["n"],resolve:(e,a)=>e==="null"||a&&e===""?null:A,identify:e=>e===null,represent:()=>"null"}),js=["","~","null","Null","NULL"],Vs=G("tag:yaml.org,2002:null",{implicit:!0,implicitFirstChars:["","~","n","N"],resolve:e=>js.indexOf(e)!==-1?null:A,identify:e=>e===null,represent:()=>"null"}),Us=["true","True","TRUE"],Zs=["false","False","FALSE"],qs=G("tag:yaml.org,2002:bool",{implicit:!0,implicitFirstChars:["t","T","f","F"],resolve:e=>Us.indexOf(e)!==-1?!0:Zs.indexOf(e)!==-1?!1:A,identify:e=>Object.prototype.toString.call(e)==="[object Boolean]",represent:e=>e?"true":"false"}),Ys=["true"],Qs=["false"],Js=G("tag:yaml.org,2002:bool",{implicit:!0,implicitFirstChars:["t","f"],resolve:e=>Ys.indexOf(e)!==-1?!0:Qs.indexOf(e)!==-1?!1:A,identify:e=>Object.prototype.toString.call(e)==="[object Boolean]",represent:e=>e?"true":"false"}),Xs=["true","True","TRUE","y","Y","yes","Yes","YES","on","On","ON"],er=["false","False","FALSE","n","N","no","No","NO","off","Off","OFF"],tr=G("tag:yaml.org,2002:bool",{implicit:!0,implicitFirstChars:["y","Y","n","N","t","T","f","F","o","O"],resolve:e=>Xs.indexOf(e)!==-1?!0:er.indexOf(e)!==-1?!1:A,identify:e=>Object.prototype.toString.call(e)==="[object Boolean]",represent:e=>e?"true":"false"}),nr=new RegExp("^(?:0o[0-7]+|0x[0-9a-fA-F]+|[-+]?[0-9]+)$"),ir=new RegExp("^(?:[-+]?0b[0-1]+|[-+]?0o[0-7]+|[-+]?0x[0-9a-fA-F]+|[-+]?[0-9]+)$");function ar(e){let a=e,t=1;return(a[0]==="-"||a[0]==="+")&&(a[0]==="-"&&(t=-1),a=a.slice(1)),a.startsWith("0b")?t*parseInt(a.slice(2),2):a.startsWith("0o")?t*parseInt(a.slice(2),8):a.startsWith("0x")?t*parseInt(a.slice(2),16):t*parseInt(a,10)}function sr(e,a){if(a){if(!ir.test(e))return A}else if(!nr.test(e))return A;let t=ar(e);return Number.isFinite(t)?t:A}var na=G("tag:yaml.org,2002:int",{implicit:!0,implicitFirstChars:["-","+",..."0123456789"],resolve:sr,identify:e=>Number.isInteger(e)&&!Object.is(e,-0)&&e.toString(10).indexOf("e")<0,represent:e=>e.toString(10)}),rr=new RegExp("^-?(?:0|[1-9][0-9]*)$"),or=new RegExp("^(?:[-+]?0b[0-1]+|[-+]?0o[0-7]+|[-+]?0x[0-9a-fA-F]+|[-+]?[0-9]+)$");function lr(e){let a=e,t=1;return(a[0]==="-"||a[0]==="+")&&(a[0]==="-"&&(t=-1),a=a.slice(1)),a.startsWith("0b")?t*parseInt(a.slice(2),2):a.startsWith("0o")?t*parseInt(a.slice(2),8):a.startsWith("0x")?t*parseInt(a.slice(2),16):t*parseInt(a,10)}function dr(e,a){if(a){if(!or.test(e))return A}else if(!rr.test(e))return A;let t=lr(e);return Number.isFinite(t)?t:A}var cr=G("tag:yaml.org,2002:int",{implicit:!0,implicitFirstChars:["-",..."0123456789"],resolve:dr,identify:e=>Number.isInteger(e)&&!Object.is(e,-0)&&e.toString(10).indexOf("e")<0,represent:e=>e.toString(10)}),pr=new RegExp("^(?:[-+]?0b[0-1_]+|[-+]?0[0-7_]+|[-+]?0x[0-9a-fA-F_]+|[-+]?[0-9][0-9_]*(?::[0-5]?[0-9])+|[-+]?(?:0|[1-9][0-9_]*))$");function ur(e){let a=e.replace(/_/g,""),t=1;if((a[0]==="-"||a[0]==="+")&&(a[0]==="-"&&(t=-1),a=a.slice(1)),a.startsWith("0b"))return t*parseInt(a.slice(2),2);if(a.startsWith("0x"))return t*parseInt(a.slice(2),16);if(a.includes(":")){let n=0;for(let i of a.split(":"))n=n*60+Number(i);return t*n}return a!=="0"&&a[0]==="0"?t*parseInt(a,8):t*parseInt(a,10)}function hr(e){if(!pr.test(e))return A;let a=ur(e);return Number.isFinite(a)?a:A}var Tn=G("tag:yaml.org,2002:int",{implicit:!0,implicitFirstChars:["-","+",..."0123456789"],resolve:hr,identify:e=>Number.isInteger(e)&&!Object.is(e,-0)&&e.toString(10).indexOf("e")<0,represent:e=>e.toString(10)}),mr=new RegExp("^(?:[-+]?[0-9]+(?:\\.[0-9]*)?(?:[eE][-+]?[0-9]+)?|[-+]?\\.[0-9]+(?:[eE][-+]?[0-9]+)?|[-+]?\\.(?:inf|Inf|INF)|\\.(?:nan|NaN|NAN))$"),gr=new RegExp("^(?:[-+]?\\.(?:inf|Inf|INF)|\\.(?:nan|NaN|NAN))$");function fr(e){if(!mr.test(e))return A;let a=e.toLowerCase(),t=a[0]==="-"?-1:1;if("+-".includes(a[0])&&(a=a.slice(1)),a===".inf")return t===1?Number.POSITIVE_INFINITY:Number.NEGATIVE_INFINITY;if(a===".nan")return NaN;let n=t*parseFloat(a);return Number.isFinite(n)||gr.test(e)?n:A}function br(e){if(isNaN(e))return".nan";if(e===Number.POSITIVE_INFINITY)return".inf";if(e===Number.NEGATIVE_INFINITY)return"-.inf";if(Object.is(e,-0))return"-0.0";let a=e.toString(10);return/^[-+]?[0-9]+e/.test(a)?a.replace("e",".e"):a}var ia=G("tag:yaml.org,2002:float",{implicit:!0,implicitFirstChars:["-","+",".",..."0123456789"],resolve:fr,identify:e=>typeof e=="number"&&(!Number.isInteger(e)||Object.is(e,-0)||e.toString(10).indexOf("e")>=0),represent:br}),yr=new RegExp("^-?(?:0|[1-9][0-9]*)(?:\\.[0-9]*)?(?:[eE][-+]?[0-9]+)?$"),kr=new RegExp("^(?:[-+]?[0-9]+(?:\\.[0-9]*)?(?:[eE][-+]?[0-9]+)?|[-+]?\\.[0-9]+(?:[eE][-+]?[0-9]+)?|[-+]?\\.(?:inf|Inf|INF)|\\.(?:nan|NaN|NAN))$");function vr(e,a){if(a){if(!kr.test(e))return A;let n=e.toLowerCase(),i=n[0]==="-"?-1:1;if("+-".includes(n[0])&&(n=n.slice(1)),n===".inf")return i===1?Number.POSITIVE_INFINITY:Number.NEGATIVE_INFINITY;if(n===".nan")return NaN;let s=i*parseFloat(n);return Number.isFinite(s)?s:A}if(!yr.test(e))return A;let t=Number(e);return Number.isFinite(t)?t:A}function wr(e){if(isNaN(e))return".nan";if(e===Number.POSITIVE_INFINITY)return".inf";if(e===Number.NEGATIVE_INFINITY)return"-.inf";if(Object.is(e,-0))return"-0.0";let a=e.toString(10);return/^[-+]?[0-9]+e/.test(a)?a.replace("e",".e"):a}var xr=G("tag:yaml.org,2002:float",{implicit:!0,implicitFirstChars:["-",..."0123456789"],resolve:vr,identify:e=>typeof e=="number"&&(!Number.isInteger(e)||Object.is(e,-0)||e.toString(10).indexOf("e")>=0),represent:wr}),$r=new RegExp("^(?:[-+]?(?:(?:[0-9][0-9_]*)?\\.[0-9_]*)(?:[eE][-+][0-9]+)?|[-+]?[0-9][0-9_]*(?::[0-5]?[0-9])+\\.[0-9_]*|[-+]?\\.(?:inf|Inf|INF)|\\.(?:nan|NaN|NAN))$"),Sr=new RegExp("^(?:[-+]?\\.(?:inf|Inf|INF)|\\.(?:nan|NaN|NAN))$");function Er(e){if(!$r.test(e))return A;let a=e.toLowerCase().replace(/_/g,""),t=a[0]==="-"?-1:1;if("+-".includes(a[0])&&(a=a.slice(1)),a===".inf")return t===1?Number.POSITIVE_INFINITY:Number.NEGATIVE_INFINITY;if(a===".nan")return NaN;let n=0;if(a.includes(":")){for(let i of a.split(":"))n=n*60+Number(i);n*=t}else n=t*parseFloat(a);return Number.isFinite(n)||Sr.test(e)?n:A}function _r(e){if(isNaN(e))return".nan";if(e===Number.POSITIVE_INFINITY)return".inf";if(e===Number.NEGATIVE_INFINITY)return"-.inf";if(Object.is(e,-0))return"-0.0";let a=e.toString(10);return/^[-+]?[0-9]+e/.test(a)?a.replace("e",".e"):a}var Ln=G("tag:yaml.org,2002:float",{implicit:!0,implicitFirstChars:["-","+",".",..."0123456789"],resolve:Er,identify:e=>typeof e=="number"&&(!Number.isInteger(e)||Object.is(e,-0)||e.toString(10).indexOf("e")>=0),represent:_r}),Ar=G("tag:yaml.org,2002:merge",{implicit:!0,implicitFirstChars:["<"],resolve:(e,a)=>e==="<<"||a&&e===""?"<<":A,identify:()=>!1}),Tr=/^[A-Za-z0-9+/]*={0,2}$/;function Lr(e){let a=e.replace(/\s/g,"");if(a.length%4!==0||!Tr.test(a))return A;let t=atob(a),n=new Uint8Array(t.length);for(let i=0;i<t.length;i++)n[i]=t.charCodeAt(i);return n}function Ir(e){let a="";for(let t=0;t<e.length;t++)a+=String.fromCharCode(e[t]);return btoa(a)}var zr=G("tag:yaml.org,2002:binary",{resolve:Lr,identify:e=>Object.prototype.toString.call(e)==="[object Uint8Array]",represent:Ir}),Dr=new RegExp("^([0-9][0-9][0-9][0-9])-([0-9][0-9])-([0-9][0-9])$"),Nr=new RegExp("^([0-9][0-9][0-9][0-9])-([0-9][0-9]?)-([0-9][0-9]?)(?:[Tt]|[ \\t]+)([0-9][0-9]?):([0-9][0-9]):([0-9][0-9])(?:\\.([0-9]*))?(?:[ \\t]*(Z|([-+])([0-9][0-9]?)(?::([0-9][0-9]))?))?$");function Wi(e,a,t,n=0,i=0,s=0,o=0){let l=new Date(Date.UTC(e,a,t,n,i,s,o));return l.setUTCFullYear(e,a,t),l}function Or(e){let a=Dr.exec(e);if(a===null&&(a=Nr.exec(e)),a===null)return A;let t=+a[1],n=+a[2]-1,i=+a[3];if(!a[4]){let h=Wi(t,n,i);return h.getUTCFullYear()!==t||h.getUTCMonth()!==n||h.getUTCDate()!==i?A:h}let s=+a[4],o=+a[5],l=+a[6],d=0;if(s>23||o>59||l>59)return A;if(a[7]){let h=a[7].slice(0,3);for(;h.length<3;)h+="0";d=+h}let c=Wi(t,n,i,s,o,l,d);if(c.getUTCFullYear()!==t||c.getUTCMonth()!==n||c.getUTCDate()!==i)return A;if(a[9]){let h=+a[10],g=+(a[11]||0);if(h>23||g>59)return A;let m=(h*60+g)*6e4;c.setTime(c.getTime()-(a[9]==="-"?-m:m))}return c}var Cr=G("tag:yaml.org,2002:timestamp",{implicit:!0,implicitFirstChars:[..."0123456789"],resolve:Or,identify:e=>e instanceof Date,represent:e=>e.toISOString()}),Fr=Pn("tag:yaml.org,2002:seq",{create:()=>[],addItem:(e,a)=>{e.push(a)},identify:Array.isArray});function Pt(e){if(e===null||typeof e!="object"||Array.isArray(e))return!1;let a=Object.getPrototypeOf(e);return a===null||a===Object.prototype}function In(e,a){let t={};for(let n of a)e[n]!==void 0&&(t[n]=e[n]);return t}var Mr=Pn("tag:yaml.org,2002:omap",{create:()=>({list:[],seen:new Set}),addItem:(e,a)=>{let t;if(a instanceof Map){if(a.size!==1)return"cannot resolve an ordered map item";t=a.keys().next().value}else if(Pt(a)){let n=Object.keys(a);if(n.length!==1)return"cannot resolve an ordered map item";t=n[0]}else return"cannot resolve an ordered map item";return e.seen.has(t)?"duplicate key in ordered map":(e.seen.add(t),e.list.push(a),"")},finalize:e=>e.list,identify:()=>!1}),Pr=Pn("tag:yaml.org,2002:pairs",{create:()=>[],addItem:(e,a)=>{if(a instanceof Map)return a.size!==1?"cannot resolve a pairs item":(e.push(a.entries().next().value),"");if(Object.prototype.toString.call(a)!=="[object Object]")return"cannot resolve a pairs item";let t=a,n=Object.keys(t);return n.length!==1?"cannot resolve a pairs item":(e.push([n[0],t[n[0]]]),"")},identify:()=>!1}),Rr=Mt("tag:yaml.org,2002:map",{create:()=>({}),identify:Pt,represent:e=>{let a=new Map;for(let t of Object.keys(e))a.set(t,e[t]);return a},addPair:(e,a,t)=>{if(a!==null&&typeof a=="object")return"object-based map does not support complex keys";let n=String(a);return n==="__proto__"?Object.defineProperty(e,n,{value:t,enumerable:!0,configurable:!0,writable:!0}):e[n]=t,""},has:(e,a)=>a!==null&&typeof a=="object"?!1:Object.prototype.hasOwnProperty.call(e,String(a)),keys:e=>Object.keys(e),get:(e,a)=>{let t=String(a);return Object.prototype.hasOwnProperty.call(e,t)?e[t]:null}}),Wr=Mt("tag:yaml.org,2002:set",{create:()=>new Set,identify:e=>e instanceof Set,represent:e=>{let a=new Map;for(let t of e)a.set(t,null);return a},addPair:(e,a,t)=>t!==null?"cannot resolve a set item":(e.add(a),""),has:(e,a)=>e.has(a),keys:e=>e.keys(),get:()=>null});function Br(){return{scalar:Object.create(null),sequence:Object.create(null),mapping:Object.create(null)}}function Kr(){return{scalar:[],sequence:[],mapping:[]}}function Hr(e){let a=[];for(let t of e){let n=a.length;for(let i=0;i<a.length;i++){let s=a[i];if(s.nodeKind===t.nodeKind&&s.tagName===t.tagName&&s.matchByTagPrefix===t.matchByTagPrefix){n=i;break}}a[n]=t}return a}var Rt=class aa{constructor(a){Q(this,"tags");Q(this,"implicitScalarTags");Q(this,"implicitScalarByFirstChar");Q(this,"implicitScalarAnyFirstChar");Q(this,"defaultScalarTag");Q(this,"defaultSequenceTag");Q(this,"defaultMappingTag");Q(this,"exact");Q(this,"prefix");let t=Hr(a),n=[],i=Br(),s=Kr();for(let h of t){if(h.nodeKind==="scalar"&&h.implicit){if(h.matchByTagPrefix)throw new Error("Implicit scalar tags cannot match by tag prefix");n.push(h)}switch(h.nodeKind){case"scalar":h.matchByTagPrefix?s.scalar.push(h):i.scalar[h.tagName]=h;break;case"sequence":h.matchByTagPrefix?s.sequence.push(h):i.sequence[h.tagName]=h;break;case"mapping":h.matchByTagPrefix?s.mapping.push(h):i.mapping[h.tagName]=h;break}}let o=n.filter(h=>h.implicitFirstChars===null),l=new Set;for(let h of n)if(h.implicitFirstChars!==null)for(let g of h.implicitFirstChars)l.add(g);let d=new Map;for(let h of l)d.set(h,n.filter(g=>g.implicitFirstChars===null||g.implicitFirstChars.indexOf(h)!==-1));let c=i.scalar["tag:yaml.org,2002:str"];if(!c)throw new Error("schema does not define the default scalar tag (tag:yaml.org,2002:str)");this.tags=t,this.implicitScalarTags=n,this.implicitScalarByFirstChar=d,this.implicitScalarAnyFirstChar=o,this.defaultScalarTag=c,this.defaultSequenceTag=i.sequence["tag:yaml.org,2002:seq"],this.defaultMappingTag=i.mapping["tag:yaml.org,2002:map"],this.exact=i,this.prefix=s}lookupScalarTag(a){let t=this.exact.scalar[a];if(t)return t;for(let n of this.prefix.scalar)if(a.startsWith(n.tagName))return n}lookupSequenceTag(a){let t=this.exact.sequence[a];if(t)return t;for(let n of this.prefix.sequence)if(a.startsWith(n.tagName))return n}lookupMappingTag(a){let t=this.exact.mapping[a];if(t)return t;for(let n of this.prefix.mapping)if(a.startsWith(n.tagName))return n}resolveImplicitScalarTag(a){let t=this.implicitScalarByFirstChar.get(a.charAt(0))??this.implicitScalarAnyFirstChar;for(let i of t){let s=i.resolve(a,!1,i.tagName);if(s!==A)return{value:s,tag:i}}let n=this.defaultScalarTag;return{value:n.resolve(a,!1,n.tagName),tag:n}}withTags(...a){let t=[];for(let n of a)t=t.concat(n);return new aa([...this.tags,...t])}},Rn=new Rt([Bs,Fr,Rr]),Kd=new Rt([...Rn.tags,Gs,Js,cr,xr]),Gr=new Rt([...Rn.tags,Hs,qs,na,ia]),jr=new Rt([...Rn.tags,Vs,tr,Tn,Ln,Cr,Ar,zr,Mr,Pr,Wr]),Vr=jr.withTags({...Tn,resolve:(e,a,t)=>{let n=Tn.resolve(e,a,t);return n===A?na.resolve(e,a,t):n}},{...Ln,resolve:(e,a,t)=>{let n=Ln.resolve(e,a,t);return n===A?ia.resolve(e,a,t):n}}),Hd=Mt("tag:yaml.org,2002:map",{create:()=>new Map,addPair:(e,a,t)=>(e.set(a,t),""),has:(e,a)=>e.has(a),keys:e=>e.keys(),get:(e,a)=>e.get(a),identify:e=>e instanceof Map||Pt(e),represent:e=>{if(e instanceof Map)return e;let a=new Map,t=e;for(let n of Object.keys(t))a.set(n,t[n]);return a}});function Bi(e){if(Array.isArray(e)){let a=Array.prototype.slice.call(e);for(let t=0;t<a.length;t++){if(Array.isArray(a[t]))return null;typeof a[t]=="object"&&Object.prototype.toString.call(a[t])==="[object Object]"&&(a[t]="[object Object]")}return String(a)}return typeof e=="object"&&Object.prototype.toString.call(e)==="[object Object]"?"[object Object]":String(e)}var Gd=Mt("tag:yaml.org,2002:map",{create:()=>({}),identify:Pt,represent:e=>{let a=new Map;for(let t of Object.keys(e))a.set(t,e[t]);return a},addPair:(e,a,t)=>{let n=Bi(a);return n===null?"nested arrays are not supported inside keys":(n==="__proto__"?Object.defineProperty(e,n,{value:t,enumerable:!0,configurable:!0,writable:!0}):e[n]=t,"")},has:(e,a)=>{let t=Bi(a);return t!==null&&Object.prototype.hasOwnProperty.call(e,t)},keys:e=>Object.keys(e),get:(e,a)=>{let t=String(a);return Object.prototype.hasOwnProperty.call(e,t)?e[t]:null}}),Ur={maxLength:79,indent:1,linesBefore:3,linesAfter:2};function xn(e,a,t,n,i){let s="",o="",l=Math.floor(i/2)-1;return n-a>l&&(s=" ... ",a=n-l+s.length),t-n>l&&(o=" ...",t=n+l-o.length),{str:s+e.slice(a,t).replace(/\t/g,"\u2192")+o,pos:n-a+s.length}}function $n(e,a){return" ".repeat(Math.max(a-e.length,0))+e}function Zr(e,a){if(!e.buffer)return null;let t={...Ur,...a},n=/\r?\n|\r|\0/g,i=[0],s=[],o,l=-1;for(;o=n.exec(e.buffer);)s.push(o.index),i.push(o.index+o[0].length),e.position<=o.index&&l<0&&(l=i.length-2);l<0&&(l=i.length-1);let d="",c=Math.min(e.line+t.linesAfter,s.length).toString().length,h=t.maxLength-(t.indent+c+3);for(let m=1;m<=t.linesBefore&&!(l-m<0);m++){let f=xn(e.buffer,i[l-m],s[l-m],e.position-(i[l]-i[l-m]),h);d=`${" ".repeat(t.indent)}${$n((e.line-m+1).toString(),c)} | ${f.str}
${d}`}let g=xn(e.buffer,i[l],s[l],e.position,h);d+=`${" ".repeat(t.indent)}${$n((e.line+1).toString(),c)} | ${g.str}
`,d+=`${"-".repeat(t.indent+c+3+g.pos)}^
`;for(let m=1;m<=t.linesAfter&&!(l+m>=s.length);m++){let f=xn(e.buffer,i[l+m],s[l+m],e.position-(i[l]-i[l+m]),h);d+=`${" ".repeat(t.indent)}${$n((e.line+m+1).toString(),c)} | ${f.str}
`}return d.replace(/\n$/,"")}function Ki(e,a){let t="";return e.mark?(e.mark.name&&(t+=`in "${e.mark.name}" `),t+=`(${e.mark.line+1}:${e.mark.column+1})`,!a&&e.mark.snippet&&(t+=`

${e.mark.snippet}`),`${e.reason} ${t}`):e.reason}var me=class sa extends Error{constructor(t,n){super();Q(this,"reason");Q(this,"mark");this.name="YAMLException",this.reason=t,this.mark=n,this.message=Ki(this,!1),Error.captureStackTrace&&Error.captureStackTrace(this,this.constructor)}toString(t){return`${this.name}: ${Ki(this,t)}`}static throwAt(t,n,i,s=""){let o=0,l=0;for(let c=0;c<n;c++){let h=t.charCodeAt(c);h===10?(o++,l=c+1):h===13&&(o++,t.charCodeAt(c+1)===10&&c++,l=c+1)}let d={name:s,buffer:t,position:n,line:o,column:n-l};throw d.snippet=Zr(d),new sa(i,d)}},N={DOCUMENT:1,SEQUENCE:2,MAPPING:3,SCALAR:4,ALIAS:5,POP:6},$={PLAIN:1,SINGLE_QUOTED:2,DOUBLE_QUOTED:3,LITERAL_BLOCK:4,FOLDED_BLOCK:5},U={BLOCK:1,FLOW:2},q={CLIP:1,STRIP:2,KEEP:3},qr=-1;function Hi(e){switch(e){case 48:return"\0";case 97:return"\x07";case 98:return"\b";case 116:return"	";case 9:return"	";case 110:return`
`;case 118:return"\v";case 102:return"\f";case 114:return"\r";case 101:return"\x1B";case 32:return" ";case 34:return'"';case 47:return"/";case 92:return"\\";case 78:return"\x85";case 95:return"\xA0";case 76:return"\u2028";case 80:return"\u2029";default:return""}}var ra=new Array(256),oa=new Array(256);for(let e=0;e<256;e++)ra[e]=Hi(e)?1:0,oa[e]=Hi(e);function Yr(e){return e<=65535?String.fromCharCode(e):String.fromCharCode((e-65536>>10)+55296,(e-65536&1023)+56320)}function Qr(e){return e>=48&&e<=57?e-48:(e|32)-97+10}function Jr(e){return e===120?2:e===117?4:8}function Nt(e,a,t){let n=0;for(;a<t;){let i=e.charCodeAt(a);if(i===10)n++,a++;else if(i===13)n++,a++,e.charCodeAt(a)===10&&a++;else if(i===32||i===9)a++;else break}return{position:a,breaks:n}}function Wn(e){return e===1?" ":`
`.repeat(e-1)}function Xr(e,a,t){let n="",i=a,s=a,o=a;for(;i<t;){let l=e.charCodeAt(i);if(l===10||l===13){n+=e.slice(s,o);let d=Nt(e,i,t);n+=Wn(d.breaks),i=s=o=d.position}else i++,l!==32&&l!==9&&(o=i)}return n+e.slice(s,o)}function eo(e,a,t){let n="",i=a,s=a,o=a;for(;i<t;){let l=e.charCodeAt(i);if(l===39)n+=e.slice(s,i)+"'",i+=2,s=o=i;else if(l===10||l===13){n+=e.slice(s,o);let d=Nt(e,i,t);n+=Wn(d.breaks),i=s=o=d.position}else i++,l!==32&&l!==9&&(o=i)}return n+e.slice(s,t)}function to(e,a,t){let n="",i=a,s=a,o=a;for(;i<t;){let l=e.charCodeAt(i);if(l===92){n+=e.slice(s,i),i++;let d=e.charCodeAt(i);if(d===10||d===13)i=Nt(e,i,t).position;else if(d<256&&ra[d])n+=oa[d],i++;else{let c=Jr(d),h=0;for(;c>0;c--){i++;let g=Qr(e.charCodeAt(i));h=(h<<4)+g}n+=Yr(h),i++}s=o=i}else if(l===10||l===13){n+=e.slice(s,o);let d=Nt(e,i,t);n+=Wn(d.breaks),i=s=o=d.position}else i++,l!==32&&l!==9&&(o=i)}return n+e.slice(s,t)}function Gi(e,a,t,n,i,s){let o=n<0?0:n,l=e.slice(a,t).replace(/\r\n?/g,`
`),d=l===""?[]:(l.endsWith(`
`)?l.slice(0,-1):l).split(`
`),c="",h=!1,g=0,m=!1;for(let f of d){let u=0;for(;u<o&&f.charCodeAt(u)===32;)u++;if(n<0||u>=f.length){g++;continue}let b=f.slice(o),k=b.charCodeAt(0);s?k===32||k===9?(m=!0,c+=`
`.repeat(h?1+g:g)):m?(m=!1,c+=`
`.repeat(g+1)):g===0?h&&(c+=" "):c+=`
`.repeat(g):c+=`
`.repeat(h?1+g:g),c+=b,h=!0,g=0}return i===q.KEEP?c+=`
`.repeat(h?1+g:g):i!==q.STRIP&&h&&(c+=`
`),c}function no(e,a){if(a.valueStart===qr)return"";let{valueStart:t,valueEnd:n}=a;if(a.fast)return e.slice(t,n);switch(a.style){case $.SINGLE_QUOTED:return eo(e,t,n);case $.DOUBLE_QUOTED:return to(e,t,n);case $.LITERAL_BLOCK:return Gi(e,t,n,a.indent,a.chomping,!1);case $.FOLDED_BLOCK:return Gi(e,t,n,a.indent,a.chomping,!0);default:return Xr(e,t,n)}}var io=Object.assign(Object.create(null),{"!":"!","!!":"tag:yaml.org,2002:"});function Sn(e){return encodeURI(e).replace(/!/g,"%21")}function la(e,a){if(e.startsWith("!<")&&e.endsWith(">"))return decodeURIComponent(e.slice(2,-1));let t=e.indexOf("!",1),n=t===-1?"!":e.slice(0,t+1),i=a?.[n]??io[n]??n;return decodeURIComponent(i)+decodeURIComponent(e.slice(n.length))}function da(e){let a=e;return a.charCodeAt(0)===33?(a=a.slice(1),`!${Sn(a)}`):a.slice(0,18)==="tag:yaml.org,2002:"?`!!${Sn(a.slice(18))}`:`!<${Sn(a)}>`}var Ne=-1,ao="tag:yaml.org,2002:merge",Bn={filename:"",schema:Gr,json:!1,maxTotalMergeKeys:1e4,maxAliases:-1};function so(e){return"tagStart"in e&&e.tagStart!==Ne?e.tagStart:"anchorStart"in e&&e.anchorStart!==Ne?e.anchorStart:"valueStart"in e&&e.valueStart!==Ne?e.valueStart:"start"in e?e.start:0}function B(e,a){me.throwAt(e.source,e.position,a,e.filename)}function ca(e,a,t,n){try{return t.finalize(n)}catch(i){if(i instanceof me)throw i;me.throwAt(e.source,a,i instanceof Error?i.message:String(i),e.filename)}}function ro(e,a){let t=no(e.source,a),n=a.tagStart===Ne?"":e.source.slice(a.tagStart,a.tagEnd),i=e.schema.defaultScalarTag;if(n!==""){if(n==="!")return{value:t,tag:i};let s=la(n,e.tagHandlers),o=e.schema.lookupScalarTag(s);if(o){let d=o.resolve(t,!0,s);return d===A&&B(e,`cannot resolve a node with !<${s}> explicit tag`),{value:d,tag:o}}let l=e.schema.lookupMappingTag(s)??e.schema.lookupSequenceTag(s);if(l){t!==""&&B(e,`cannot resolve a node with !<${s}> explicit tag`);let d=l.create(s);return{value:l.carrierIsResult?d:ca(e,e.position,l,d),tag:l}}B(e,`unknown scalar tag !<${s}>`)}return a.style===$.PLAIN?e.schema.resolveImplicitScalarTag(t):{value:i.resolve(t,!1,i.tagName),tag:i}}function ji(e,a,t){let n=a.tagStart===Ne?"":e.source.slice(a.tagStart,a.tagEnd);return n===""||n==="!"?t:la(n,e.tagHandlers)}function pa(e){return e.nodeKind==="mapping"}function Vi(e){e.totalMergeKeys++,e.maxTotalMergeKeys!==-1&&e.totalMergeKeys>e.maxTotalMergeKeys&&B(e,`merge keys exceeded maxTotalMergeKeys (${e.maxTotalMergeKeys})`)}function Ui(e,a,t,n){Vi(e);for(let i of n.keys(t)){if(Vi(e),a.tag.has(a.value,i))continue;let s=a.tag.addPair(a.value,i,n.get(t,i));s&&B(e,s),a.overridable??=new Set,a.overridable.add(i)}}function oo(e,a,t,n){if(e.position=a.keyPosition,pa(n))Ui(e,a,t,n);else if(n.nodeKind==="sequence"&&Array.isArray(t)){t.length>100&&B(e,"abnormal merge sequence size");for(let i of t){let s=e.nodeTags.get(i);s||B(e,"cannot merge mappings; the provided source object is unacceptable"),Ui(e,a,i,s)}}else B(e,"cannot merge mappings; the provided source object is unacceptable")}function lo(e,a,t,n,i){if(e.position=a.keyPosition,a.keyIsMerge){oo(e,a,n,i);return}!e.json&&a.tag.has(a.value,t)&&!a.overridable?.has(t)&&B(e,"duplicated mapping key");let s=a.tag.addPair(a.value,t,n);s&&B(e,s),a.overridable?.delete(t)}function En(e,a,t){let n=e.frames[e.frames.length-1];if(n.kind==="document")n.value=a,n.hasValue=!0;else if(n.kind==="sequence"){pa(t)&&e.nodeTags.set(a,t);let i=n.tag.addItem(n.value,a,n.index++);i&&B(e,i)}else if(n.hasKey){let i=n.key;n.key=void 0,n.hasKey=!1,lo(e,n,i,a,t)}else n.key=a,n.keyPosition=e.position,n.hasKey=!0,n.keyIsMerge=t.tagName===ao}function _n(e,a,t,n,i){if(a.anchorStart!==Ne){let s={value:t,tag:n,isValueFinal:i};return e.anchors.set(e.source.slice(a.anchorStart,a.anchorEnd),s),s}return null}function co(e,a){let t={...Bn,...a,events:e,documents:[],eventIndex:0,position:0,frames:[],anchors:new Map,nodeTags:new Map,tagHandlers:Object.create(null),totalMergeKeys:0,aliasCount:0};for(;t.eventIndex<t.events.length;){let n=t.events[t.eventIndex++];switch(t.position=so(n),n.type){case N.DOCUMENT:t.anchors=new Map,t.nodeTags=new Map,t.aliasCount=0,t.tagHandlers=Object.create(null);for(let i of n.directives)i.kind==="tag"&&(t.tagHandlers[i.handle]=i.prefix);t.frames.push({kind:"document",position:t.position,value:void 0,hasValue:!1});break;case N.SCALAR:{let{value:i,tag:s}=ro(t,n);_n(t,n,i,s,!0),En(t,i,s);break}case N.SEQUENCE:{let i=ji(t,n,"tag:yaml.org,2002:seq"),s=t.schema.lookupSequenceTag(i);s||B(t,`unknown sequence tag !<${i}>`);let o=s.create(i),l=_n(t,n,o,s,s.carrierIsResult);t.frames.push({kind:"sequence",position:t.position,value:o,tag:s,anchor:l,index:0});break}case N.MAPPING:{let i=ji(t,n,"tag:yaml.org,2002:map"),s=t.schema.lookupMappingTag(i);s||B(t,`unknown mapping tag !<${i}>`);let o=s.create(i),l=_n(t,n,o,s,s.carrierIsResult);t.frames.push({kind:"mapping",position:t.position,value:o,tag:s,anchor:l,key:void 0,keyPosition:t.position,hasKey:!1,keyIsMerge:!1,overridable:null});break}case N.ALIAS:{t.maxAliases!==-1&&++t.aliasCount>t.maxAliases&&B(t,`aliases exceeded maxAliases (${t.maxAliases})`);let i=t.source.slice(n.anchorStart,n.anchorEnd),s=t.anchors.get(i);s||B(t,`unidentified alias "${i}"`),s.isValueFinal||B(t,`recursive alias "${i}" is not supported for tag ${s.tag.tagName} because it uses finalize()`),En(t,s.value,s.tag);break}case N.POP:{let i=t.frames.pop();if(i.kind==="mapping"&&i.hasKey&&(t.position=i.keyPosition,B(t,"incomplete mapping pair in event stream")),i.kind==="document")t.documents.push(i.value);else{let s=i.tag.carrierIsResult?i.value:ca(t,i.position,i.tag,i.value);i.anchor&&(i.anchor.value=s,i.anchor.isValueFinal=!0),En(t,s,i.tag)}break}}}return t.documents}var T=-1,ua=Object.prototype.hasOwnProperty,Me=1,ha=2,ma=3,Ot=4,po=/[\x00-\x08\x0B\x0C\x0E-\x1F\x7F-\x84\x86-\x9F\uFFFE\uFFFF]|[\uD800-\uDBFF](?![\uDC00-\uDFFF])|(?:[^\uD800-\uDBFF]|^)[\uDC00-\uDFFF]/,uo=/[,\[\]{}]/,ga=/^(?:!|!!|![0-9A-Za-z-]+!)$/,zn=String.raw`(?:%[0-9A-Fa-f]{2}|[0-9A-Za-z\-#;/?:@&=+$,_.!~*'()\[\]])`,fa=String.raw`(?:%[0-9A-Fa-f]{2}|[0-9A-Za-z\-#;/?:@&=+$.~*'()_])`,ho=new RegExp(`^(?:${zn})*$`),mo=new RegExp(`^(?:${fa})+$`),go=new RegExp(`^(?:!(?:${zn})*|${fa}(?:${zn})*)$`),Kn={filename:"",maxDepth:100};function fo(e,a,t){e.events.push({type:N.DOCUMENT,explicitStart:a,explicitEnd:t,directives:e.directives})}function ba(e,a,t,n,i,s,o){e.events.push({type:N.SEQUENCE,start:a,anchorStart:t,anchorEnd:n,tagStart:i,tagEnd:s,style:o})}function ya(e,a,t,n,i,s,o){e.events.push({type:N.MAPPING,start:a,anchorStart:t,anchorEnd:n,tagStart:i,tagEnd:s,style:o})}function Zi(e,a){e.events.splice(a.eventsLength,0,{type:N.MAPPING,start:a.position,anchorStart:T,anchorEnd:T,tagStart:T,tagEnd:T,style:U.FLOW})}function We(e,a,t,n,i,s,o,l,d=q.CLIP,c=-1,h=!1){e.events.push({type:N.SCALAR,valueStart:a,valueEnd:t,anchorStart:n,anchorEnd:i,tagStart:s,tagEnd:o,style:l,chomping:d,indent:c,fast:h})}function bo(e,a,t){e.events.push({type:N.ALIAS,anchorStart:a,anchorEnd:t})}function Oe(e){e.events.push({type:N.POP})}function V(e){We(e,T,T,T,T,T,T,$.PLAIN)}function qi(){return{anchorStart:T,anchorEnd:T,tagStart:T,tagEnd:T}}function Ce(e){return{position:e.position,line:e.line,lineStart:e.lineStart,lineIndent:e.lineIndent,firstTabInLine:e.firstTabInLine,eventsLength:e.events.length}}function Fe(e,a){e.position=a.position,e.line=a.line,e.lineStart=a.lineStart,e.lineIndent=a.lineIndent,e.firstTabInLine=a.firstTabInLine,e.events.length=a.eventsLength}function w(e,a){me.throwAt(e.input.slice(0,e.length),e.position,a,e.filename)}function W(e){return e===10||e===13}function Be(e){return e===9||e===32}function te(e){return Be(e)||W(e)}function ce(e){return e===0||te(e)}function $e(e){return e===44||e===91||e===93||e===123||e===125}function yo(e){return e>=48&&e<=57?e-48:-1}function ko(e){if(e>=48&&e<=57)return e-48;let a=e|32;return a>=97&&a<=102?a-97+10:-1}function vo(e){return e===120?2:e===117?4:e===85?8:0}function wo(e){return e===48||e===97||e===98||e===116||e===9||e===110||e===118||e===102||e===114||e===101||e===32||e===34||e===47||e===92||e===78||e===95||e===76||e===80}function Ct(e){e.input.charCodeAt(e.position)===10?e.position++:(e.position++,e.input.charCodeAt(e.position)===10&&e.position++),e.line++,e.lineStart=e.position,e.lineIndent=0,e.firstTabInLine=-1}function H(e,a){let t=0,n=e.input.charCodeAt(e.position),i=e.position===e.lineStart||te(e.input.charCodeAt(e.position-1));for(;n!==0;){for(;Be(n);)i=!0,n===9&&e.firstTabInLine===-1&&(e.firstTabInLine=e.position),n=e.input.charCodeAt(++e.position);if(a&&i&&n===35)do n=e.input.charCodeAt(++e.position);while(!W(n)&&n!==0);if(!W(n))break;for(Ct(e),t++,i=!0,n=e.input.charCodeAt(e.position);n===32;)e.lineIndent++,n=e.input.charCodeAt(++e.position)}return t}function Pe(e,a=e.position){let t=e.input.charCodeAt(a);if((t===45||t===46)&&t===e.input.charCodeAt(a+1)&&t===e.input.charCodeAt(a+2)){let n=e.input.charCodeAt(a+3);return n===0||te(n)}return!1}function ka(e){e.position===e.lineStart&&e.input.charCodeAt(e.position)===65279&&(e.position++,e.lineStart=e.position)}function Hn(e){if(e.position!==e.lineStart)return!1;if(Pe(e))return!0;if(e.input.charCodeAt(e.position)!==65279)return!1;let a=Ce(e);ka(e),H(e,!0);let t=e.input.charCodeAt(e.position),n=e.position===e.lineStart&&(t===37||t===45&&Pe(e));return Fe(e,a),n}function Yi(e){let a=e.input.charCodeAt(e.position);for(;a!==0&&!W(a);)a=e.input.charCodeAt(++e.position)}function va(e,a,t){po.test(e.input.slice(a,t))&&w(e,"the stream contains non-printable characters")}function xo(e,a,t){if(e.input.charCodeAt(e.position)!==33)return!1;a.tagStart!==T&&w(e,"duplication of a tag property");let n=e.position,i=!1,s=!1,o="!",l=e.input.charCodeAt(++e.position);l===60?(i=!0,l=e.input.charCodeAt(++e.position)):l===33&&(s=!0,o="!!",l=e.input.charCodeAt(++e.position));let d=e.position,c;if(i){for(;l!==0&&l!==62;)l=e.input.charCodeAt(++e.position);l!==62&&w(e,"unexpected end of the stream within a verbatim tag"),c=e.input.slice(d,e.position),e.position++}else{for(;l!==0&&!te(l)&&!(t&&$e(l));)l===33&&(s?w(e,"tag suffix cannot contain exclamation marks"):(o=e.input.slice(d-1,e.position+1),ga.test(o)||w(e,"named tag handle cannot contain such characters"),s=!0,d=e.position+1)),l=e.input.charCodeAt(++e.position);c=e.input.slice(d,e.position),uo.test(c)&&w(e,"tag suffix cannot contain flow indicator characters")}return c&&!(i?ho.test(c):mo.test(c))&&w(e,`tag name cannot contain such characters: ${c}`),!i&&o!=="!"&&o!=="!!"&&!ua.call(e.tagHandlers,o)&&w(e,`undeclared tag handle "${o}"`),a.tagStart=n,a.tagEnd=e.position,!0}function $o(e,a){if(e.input.charCodeAt(e.position)!==38)return!1;a.anchorStart!==T&&w(e,"duplication of an anchor property"),e.position++;let t=e.position;for(;e.input.charCodeAt(e.position)!==0&&!te(e.input.charCodeAt(e.position))&&!$e(e.input.charCodeAt(e.position));)e.position++;return e.position===t&&w(e,"name of an anchor node must contain at least one character"),a.anchorStart=t,a.anchorEnd=e.position,!0}function So(e,a){if(e.input.charCodeAt(e.position)!==42)return!1;(a.anchorStart!==T||a.tagStart!==T)&&w(e,"alias node should not have any properties"),e.position++;let t=e.position;for(;e.input.charCodeAt(e.position)!==0&&!te(e.input.charCodeAt(e.position))&&!$e(e.input.charCodeAt(e.position));)e.position++;return e.position===t&&w(e,"name of an alias node must contain at least one character"),bo(e,t,e.position),!0}function Dn(e,a){H(e,!1),e.lineIndent<a&&w(e,"deficient indentation")}function Eo(e,a,t){if(e.input.charCodeAt(e.position)!==39)return!1;e.position++;let n=e.position,i=!0;for(;e.input.charCodeAt(e.position)!==0;){let s=e.input.charCodeAt(e.position);if(s===39){if(e.input.charCodeAt(e.position+1)===39){i=!1,e.position+=2;continue}let o=e.position;return e.position++,We(e,n,o,t.anchorStart,t.anchorEnd,t.tagStart,t.tagEnd,$.SINGLE_QUOTED,q.CLIP,-1,i),!0}W(s)?(i=!1,Dn(e,a)):e.position===e.lineStart&&Pe(e)?w(e,"unexpected end of the document within a single quoted scalar"):s!==9&&s<32?w(e,"expected valid JSON character"):e.position++}w(e,"unexpected end of the stream within a single quoted scalar")}function _o(e,a,t){if(e.input.charCodeAt(e.position)!==34)return!1;e.position++;let n=e.position,i=!0;for(;e.input.charCodeAt(e.position)!==0;){let s=e.input.charCodeAt(e.position);if(s===34){let o=e.position;return e.position++,We(e,n,o,t.anchorStart,t.anchorEnd,t.tagStart,t.tagEnd,$.DOUBLE_QUOTED,q.CLIP,-1,i),!0}if(s===92){i=!1;let o=e.input.charCodeAt(++e.position);if(W(o))Dn(e,a);else if(wo(o))e.position++;else{let l=vo(o);for(l===0&&w(e,"unknown escape sequence");l-- >0;)e.position++,ko(e.input.charCodeAt(e.position))<0&&w(e,"expected hexadecimal character");e.position++}}else W(s)?(i=!1,Dn(e,a)):e.position===e.lineStart&&Pe(e)?w(e,"unexpected end of the document within a double quoted scalar"):s!==9&&s<32?w(e,"expected valid JSON character"):e.position++}w(e,"unexpected end of the stream within a double quoted scalar")}function Ao(e,a,t){let n=e.input.charCodeAt(e.position),i=q.CLIP,s=-1,o=!1;if(n!==124&&n!==62)return!1;let l=n===124?$.LITERAL_BLOCK:$.FOLDED_BLOCK;for(e.position++;e.input.charCodeAt(e.position)!==0;){let f=e.input.charCodeAt(e.position),u=yo(f);if(f===43||f===45)i!==q.CLIP&&w(e,"repeat of a chomping mode identifier"),i=f===43?q.KEEP:q.STRIP,e.position++;else if(u>=0)u===0&&w(e,"bad explicit indentation width of a block scalar; it cannot be less than one"),o&&w(e,"repeat of an indentation width identifier"),s=a+u-1,o=!0,e.position++;else break}let d=!1;for(;Be(e.input.charCodeAt(e.position));)d=!0,e.position++;d&&e.input.charCodeAt(e.position)===35&&Yi(e),W(e.input.charCodeAt(e.position))?Ct(e):e.input.charCodeAt(e.position)!==0&&w(e,"a line break is expected");let c=o?s:-1,h=0,g=e.position,m=e.position;for(;e.input.charCodeAt(e.position)!==0;){let f=e.position,u=0;for(;e.input.charCodeAt(f+u)===32;)u++;let b=e.input.charCodeAt(f+u);if(b===0){c>=0?u>c&&(m=f+u):u>0&&(m=f+u);break}if(Hn(e))break;if(!o&&c===-1&&W(b)&&(h=Math.max(h,u)),!o&&c===-1&&!W(b)&&(b===9&&u<a&&(e.position=f+u,w(e,"tab characters must not be used in indentation")),u>=a&&u<h&&(e.position=f+u,w(e,"bad indentation of a mapping entry"))),c===-1&&b!==0&&!W(b)&&u<a){e.lineIndent=u,e.position=f+u;break}!o&&b!==0&&!W(b)&&c===-1&&(c=u);let k=c===-1?a+1:c;if(b!==0&&!W(b)&&u<k){e.lineIndent=u,e.position=f+u;break}Yi(e),m=e.position,W(e.input.charCodeAt(e.position))&&(Ct(e),m=e.position)}return va(e,g,m),We(e,g,m,t.anchorStart,t.anchorEnd,t.tagStart,t.tagEnd,l,i,c),!0}function To(e,a){let t=e.input.charCodeAt(e.position),n=a===Me;if(t===0||te(t)||t===35||t===38||t===42||t===33||t===124||t===62||t===39||t===34||t===37||t===64||t===96||n&&$e(t))return!1;if(t===63||t===45){let i=e.input.charCodeAt(e.position+1);if(ce(i)||n&&$e(i))return!1}return!0}function Lo(e,a,t,n){if(!To(e,t))return!1;let i=e.position,s=e.position,o=e.input.charCodeAt(e.position),l=t===Me,d=!1;for(;o!==0&&!Hn(e);){if(o===58){let c=e.input.charCodeAt(e.position+1);if(ce(c)||l&&$e(c))break}else if(o===35){if(te(e.input.charCodeAt(e.position-1)))break}else{if(l&&$e(o))break;if(W(o)){let c=e.position,h=e.line,g=e.lineStart,m=e.lineIndent;if(H(e,!1),e.lineIndent>=a){d=!0,o=e.input.charCodeAt(e.position);continue}e.position=c,e.line=h,e.lineStart=g,e.lineIndent=m;break}}Be(o)||(s=e.position+1),o=e.input.charCodeAt(++e.position)}return s===i?!1:(va(e,i,s),We(e,i,s,n.anchorStart,n.anchorEnd,n.tagStart,n.tagEnd,$.PLAIN,q.CLIP,-1,!d),!0)}function Qe(e,a){let t=e.line;H(e,!0),(e.line>t&&e.lineIndent<a||e.firstTabInLine!==-1&&e.lineIndent<a)&&w(e,"deficient indentation")}function Io(e,a,t){let n=e.input.charCodeAt(e.position),i=n===123,s=e.position,o=!0;if(n!==91&&n!==123)return!1;let l=i?125:93;for(i?ya(e,s,t.anchorStart,t.anchorEnd,t.tagStart,t.tagEnd,U.FLOW):ba(e,s,t.anchorStart,t.anchorEnd,t.tagStart,t.tagEnd,U.FLOW),e.position++;e.input.charCodeAt(e.position)!==0;){Qe(e,a);let d=e.input.charCodeAt(e.position);if(d===l)return e.position++,Oe(e),!0;o?d===44&&w(e,"expected the node content, but found ','"):w(e,"missed comma between flow collection entries");let c=!1,h=!1;d===63&&te(e.input.charCodeAt(e.position+1))&&(c=h=!0,e.position+=1,Qe(e,a));let g=e.line,m=Ce(e),f=Re(e,a,Me,!1,!0);Qe(e,a),d=e.input.charCodeAt(e.position),(i||h||e.line===g)&&d===58?(c=!0,e.position++,Qe(e,a),i||Zi(e,m),f||V(e),Re(e,a,Me,!1,!0)||V(e),Qe(e,a),i||Oe(e)):i&&c?(f||V(e),V(e)):i?V(e):c&&(Zi(e,m),f||V(e),V(e),Oe(e)),d=e.input.charCodeAt(e.position),d===44?(o=!0,e.position++):o=!1}w(e,"unexpected end of the stream within a flow collection")}function Qi(e,a,t){if(e.firstTabInLine!==-1||e.input.charCodeAt(e.position)!==45||!ce(e.input.charCodeAt(e.position+1)))return!1;for(ba(e,e.position,t.anchorStart,t.anchorEnd,t.tagStart,t.tagEnd,U.BLOCK);e.input.charCodeAt(e.position)===45&&ce(e.input.charCodeAt(e.position+1));){e.firstTabInLine!==-1&&(e.position=e.firstTabInLine,w(e,"tab characters must not be used in indentation"));let n=e.line;e.position++;let i=H(e,!0)>0;if(e.firstTabInLine!==-1&&e.input.charCodeAt(e.position)===45&&ce(e.input.charCodeAt(e.position+1))&&w(e,"bad indentation of a sequence entry"),i&&e.lineIndent<=a?V(e):Re(e,a,ma,!1,!0),H(e,!0),e.lineIndent<a||e.position>=e.length)break;e.lineIndent>a&&w(e,"bad indentation of a sequence entry"),e.line===n&&e.input.charCodeAt(e.position)===45&&ce(e.input.charCodeAt(e.position+1))&&w(e,"bad indentation of a sequence entry")}return Oe(e),!0}function An(e,a,t,n){let i=!1,s=!1,o=!1,l=!1;if(e.firstTabInLine!==-1)return!1;let d=e.input.charCodeAt(e.position);for(;d!==0;){!i&&e.firstTabInLine!==-1&&(e.position=e.firstTabInLine,w(e,"tab characters must not be used in indentation"));let c=e.input.charCodeAt(e.position+1),h=e.line;if((d===63||d===58)&&ce(c))o||(ya(e,e.position,n.anchorStart,n.anchorEnd,n.tagStart,n.tagEnd,U.BLOCK),o=!0),d===63?(i&&V(e),s=!0,i=!0):(i||(V(e),s=!0),i=!1),e.position+=1,l=!0;else{i&&(V(e),i=!1);let g=Ce(e);if(!Re(e,t,ha,!1,!0))break;if(e.line===h){for(d=e.input.charCodeAt(e.position);Be(d);)d=e.input.charCodeAt(++e.position);if(d===58)d=e.input.charCodeAt(++e.position),ce(d)||w(e,"a whitespace character is expected after the key-value separator within a block mapping"),o||(e.events.splice(g.eventsLength,0,{type:N.MAPPING,start:g.position,anchorStart:n.anchorStart,anchorEnd:n.anchorEnd,tagStart:n.tagStart,tagEnd:n.tagEnd,style:U.BLOCK}),o=!0),s=!0,i=!1,l=!1;else if(s)w(e,"expected ':' after a mapping key");else return n.anchorStart!==T||n.tagStart!==T?(Fe(e,g),!1):!0}else if(s)w(e,"can not read a block mapping entry; a multiline key may not be an implicit key");else return n.anchorStart!==T||n.tagStart!==T?(Fe(e,g),!1):!0}if(Re(e,a,Ot,!0,l)&&(l=!1),i||l&&(V(e),l=!1),H(e,!0),d=e.input.charCodeAt(e.position),(e.line===h||e.lineIndent>a)&&d!==0)w(e,"bad indentation of a mapping entry");else if(e.lineIndent<a)break}return s?(i&&V(e),o&&Oe(e),!0):!1}function Re(e,a,t,n,i,s=!0){e.depth>=e.maxDepth&&w(e,`nesting exceeded maxDepth (${e.maxDepth})`),e.depth++;let o=1,l=!1,d=!1,c=null,h=qi(),g=t===Ot||t===ma,m=g,f=g;if(n&&H(e,!0)&&(l=!0,e.lineIndent>a?o=1:e.lineIndent===a?o=0:o=-1),o===1)for(;;){let u=e.input.charCodeAt(e.position),b=Ce(e);if(l&&o!==1&&(u===33||u===38))break;if(l&&f&&(h.tagStart!==T||h.anchorStart!==T)&&(u===33||u===38)){let k=Ce(e),v=a+1;if(An(e,e.position-e.lineStart,v,h)&&e.events[k.eventsLength]?.type===N.MAPPING)return e.depth--,!0;Fe(e,k)}if(l&&(u===33&&h.tagStart!==T||u===38&&h.anchorStart!==T)||!xo(e,h,t===Me)&&!$o(e,h))break;c===null&&(c=b),H(e,!0)?(l=!0,m=f,e.lineIndent>a?o=1:e.lineIndent===a?o=0:o=-1):m=!1}if(m&&(m=l||i),o===1||t===Ot){let u=t===Me||t===ha?a:a+1,b=e.position-e.lineStart;if(o===1)if(m&&(Qi(e,b,h)||An(e,b,u,h))||Io(e,u,h))d=!0;else{let k=e.input.charCodeAt(e.position);if(c!==null&&s&&f&&!m&&k!==124&&k!==62){let v=Ce(e),E=c.position-c.lineStart;Fe(e,c),An(e,E,u,qi())&&e.events[v.eventsLength]?.type===N.MAPPING?d=!0:Fe(e,v)}!d&&(g&&Ao(e,u,h)||Eo(e,u,h)||_o(e,u,h)||So(e,h)||Lo(e,u,t,h))&&(d=!0)}else o===0&&(d=m&&Qi(e,b,h))}return g=g&&!d,!d&&(h.anchorStart!==T||h.tagStart!==T||g)&&(We(e,T,T,h.anchorStart,h.anchorEnd,h.tagStart,h.tagEnd,$.PLAIN),d=!0),e.depth--,d||h.anchorStart!==T||h.tagStart!==T}function zo(e){if(e.lineIndent>0||e.input.charCodeAt(e.position)!==37)return!1;e.position++;let a=e.position;for(;e.input.charCodeAt(e.position)!==0&&!te(e.input.charCodeAt(e.position));)e.position++;let t=e.input.slice(a,e.position),n=[];for(t.length===0&&w(e,"directive name must not be less than one character in length");e.input.charCodeAt(e.position)!==0&&!W(e.input.charCodeAt(e.position));){for(;Be(e.input.charCodeAt(e.position));)e.position++;if(e.input.charCodeAt(e.position)===35||W(e.input.charCodeAt(e.position))||e.input.charCodeAt(e.position)===0)break;let i=e.position;for(;e.input.charCodeAt(e.position)!==0&&!te(e.input.charCodeAt(e.position));)e.position++;n.push(e.input.slice(i,e.position))}if(W(e.input.charCodeAt(e.position))&&Ct(e),t==="YAML"){e.directives.some(s=>s.kind==="yaml")&&w(e,"duplication of %YAML directive"),n.length!==1&&w(e,"YAML directive accepts exactly one argument");let i=/^([0-9]+)\.([0-9]+)$/.exec(n[0]);i===null&&w(e,"ill-formed argument of the YAML directive"),parseInt(i[1],10)!==1&&w(e,"unacceptable YAML version of the document"),e.directives.push({kind:"yaml",version:n[0]})}else if(t==="TAG"){n.length!==2&&w(e,"TAG directive accepts exactly two arguments");let[i,s]=n;ga.test(i)||w(e,"ill-formed tag handle (first argument) of the TAG directive"),ua.call(e.tagHandlers,i)&&w(e,`there is a previously declared suffix for "${i}" tag handle`),go.test(s)||w(e,"ill-formed tag prefix (second argument) of the TAG directive"),e.tagHandlers[i]=s,e.directives.push({kind:"tag",handle:i,prefix:s})}return!0}function Do(e){e.directives=[],e.tagHandlers=Object.create(null);let a=!1;for(H(e,!0);zo(e);)a=!0,H(e,!0);let t=!1,n=!1,i=!0;if(e.lineIndent===0&&e.input.charCodeAt(e.position)===45&&e.input.charCodeAt(e.position+1)===45&&e.input.charCodeAt(e.position+2)===45&&ce(e.input.charCodeAt(e.position+3))){t=!0;let l=e.line;e.position+=3,H(e,!0),i=e.line>l}else a&&w(e,"directives end mark is expected");let s=e.events.length;if(!t&&e.position===e.lineStart&&e.input.charCodeAt(e.position)===46&&Pe(e)){e.position+=3,H(e,!0);return}if(fo(e,t,!1),Re(e,e.lineIndent-1,Ot,!1,i,i)||V(e),H(e,!0),e.position===e.lineStart&&Pe(e)&&(n=e.input.charCodeAt(e.position)===46,n)){let l=e.line;e.position+=3,H(e,!0),e.line===l&&e.position<e.length&&w(e,"end of the stream or a document separator is expected")}let o=e.events[s];o?.type===N.DOCUMENT&&(o.explicitEnd=n),Oe(e),!n&&e.position<e.length&&!Hn(e)&&w(e,"end of the stream or a document separator is expected")}function No(e,a){let t=e.length,n={...Kn,...a,input:`${e}\0`,length:t,position:0,line:0,lineStart:0,lineIndent:0,firstTabInLine:-1,depth:0,directives:[],tagHandlers:Object.create(null),events:[]},i=e.indexOf("\0");for(i!==-1&&me.throwAt(e,i,"null byte is not allowed in input",n.filename);n.position<n.length&&(ka(n),H(n,!0),!(n.position>=n.length));){let s=n.position;Do(n),n.position===s&&w(n,"can not read a document")}return n.events}var Oo={...Kn,...Bn};function Co(e,a={}){let t={...Oo,...a},n=String(e),i=Object.keys(Kn),s=Object.keys(Bn);return co(No(n,In(t,i)),{...In(t,s),source:n})}function ie(e,a){let t=Co(e,a);if(t.length===0)throw new me("expected a document, but the input is empty");if(t.length===1)return t[0];throw new me("expected a single document in the stream, but found more")}var xe=Symbol("INVALID");function Fo(e){let a=new Set([e.defaultScalarTag,e.defaultSequenceTag,e.defaultMappingTag].filter(s=>s!==void 0)),t=e.implicitScalarTags,n=e.tags.filter(s=>!(s.nodeKind==="scalar"&&s.implicit)&&!a.has(s)),i=e.tags.filter(s=>a.has(s));return[...t.map(s=>({tag:s,implicitTag:!0})),...n.map(s=>({tag:s,implicitTag:!1})),...i.map(s=>({tag:s,implicitTag:!0}))]}function Mo(e,a){for(let t=0,n=e.representTypes.length;t<n;t+=1){let{tag:i,implicitTag:s}=e.representTypes[t];if(i.identify(a)){let o;return i.matchByTagPrefix?o=i.representTagName(a):o=i.tagName,{tag:i,tagName:o,implicitTag:s}}}return null}function Xe(e,a){if(!e.noRefs&&a!==null&&typeof a=="object"){let c=e.refs.get(a);if(c)return c.anchor===void 0&&(c.anchor=`ref_${e.refCounter++}`),{kind:"alias",anchor:c.anchor}}let t=Mo(e,a);if(!t){if(a===void 0||e.skipInvalid)return xe;throw new me(`unacceptable kind of an object to dump ${Object.prototype.toString.call(a)}`)}let{tag:n,tagName:i,implicitTag:s}=t,o=s?i:da(i);if(n.nodeKind==="scalar")return{kind:"scalar",tag:o,tagged:!s,style:$.PLAIN,value:n.represent(a)};if(n.nodeKind==="sequence"){let c=n.represent(a),h={kind:"sequence",tag:o,tagged:!s,style:U.BLOCK,items:[]};e.noRefs||e.refs.set(a,h);for(let g=0,m=c.length;g<m;g+=1){let f=Xe(e,c[g]);f===xe&&c[g]===void 0&&(f=Xe(e,null)),f!==xe&&h.items.push(f)}return h}let l=n.represent(a),d={kind:"mapping",tag:o,tagged:!s,style:U.BLOCK,items:[]};e.noRefs||e.refs.set(a,d);for(let[c,h]of l){let g=Xe(e,c);if(g===xe)continue;let m=Xe(e,h);m!==xe&&d.items.push({key:g,value:m})}return d}function Po(e,a,t={}){let n=Xe({representTypes:Fo(a),noRefs:t.noRefs??!1,skipInvalid:t.skipInvalid??!1,refs:new Map,refCounter:0},e);return[{contents:n===xe?null:n,directives:[]}]}var Ro=Symbol("visit:break"),wa=Symbol("visit:skip");function Dt(e,a,t){let n=a(e,t);if(n===Ro)return!0;if(n===wa)return!1;let i=t.depth+1;switch(e.kind){case"sequence":for(let s of e.items)if(Dt(s,a,{depth:i,parent:e,isKey:!1}))return!0;break;case"mapping":for(let{key:s,value:o}of e.items)if(Dt(s,a,{depth:i,parent:e,isKey:!0})||Dt(o,a,{depth:i,parent:e,isKey:!1}))return!0;break}return!1}function Ji(e,a){for(let t of e)if(t.contents&&Dt(t.contents,a,{depth:0,parent:null,isKey:!1}))return}function Wt(e,a){return(e&1<<a)!==0}var Xi={applyQuoteFlowKeysOption:Wo,doubleQuoteForInvisibles:Bo,doubleQuoteWhitespaceOnly:Ko,applyForceQuotesOption:Ho,tryLongOrMultilineAsBlock:Go,quoteInvalidPlain:jo,fallbackToDoubleQuoted:Vo};function xa(e){return e.presenterOptions.quoteStyle==="single"&&Wt(e.allowedStylesMask,$.SINGLE_QUOTED)?$.SINGLE_QUOTED:$.DOUBLE_QUOTED}function Wo(e){e.presenterOptions.quoteFlowKeys&&(!e.isKey||!e.flowOnly||e.style!==$.PLAIN||(e.style=$.DOUBLE_QUOTED))}function Bo(e){e.style===$.PLAIN&&/[\t\x7F-\xA0\u2028\u2029\uFEFF\uFFFE\uFFFF]/.test(e.node.value)&&(e.style=$.DOUBLE_QUOTED)}function Ko(e){e.style===$.PLAIN&&/^\s+$/.test(e.node.value)&&(e.style=$.DOUBLE_QUOTED)}function Ho(e){e.presenterOptions.forceQuotes&&(e.isKey||e.style!==$.PLAIN||e.node.tag===e.presenterOptions.schema.defaultScalarTag.tagName&&(e.style=e.node.value.includes(`
`)?$.DOUBLE_QUOTED:xa(e)))}function Go(e){if(e.style!==$.PLAIN||e.isKey)return;let a=e.node.value,t=a.indexOf(`
`)!==-1;if(!Wt(e.allowedStylesMask,$.LITERAL_BLOCK)){t&&(e.style=$.DOUBLE_QUOTED);return}let n=e.presenterOptions.lineWidth;if(n===-1){t&&(e.style=$.LITERAL_BLOCK);return}let i=Math.max(Math.min(n,40),n-e.shiftOfContent),s=0,o=!1;for(;s<=a.length;){let l=a.length,d=a.indexOf(`
`,s);d!==-1&&(l=d);let c=a.slice(s,l);if(c.length>i&&c[0]!==" "&&/ [^ \t]/.test(c)&&(o=!0),d===-1)break;s=d+1}o?e.style=$.FOLDED_BLOCK:t&&(e.style=$.LITERAL_BLOCK)}function jo(e){e.style===$.PLAIN&&!Wt(e.allowedStylesMask,$.PLAIN)&&(e.style=xa(e))}function Vo(e){Wt(e.allowedStylesMask,e.style)||(e.style=$.DOUBLE_QUOTED)}function Je(e,a){return e|1<<a}var Uo="[\\x09\\x0A\\x0D\\x20-\\x7E\\x85\\xA0-\\uD7FF\\uE000-\\uFFFD\\u{10000}-\\u{10FFFF}]",Zo="[\\n\\r]",qo="\\uFEFF",Gn="[ \\t]",$a=`(?:(?!(?:${Zo}|${qo}))${Uo})`,Bt=`(?:(?!${Gn})${$a})`,Sa="[\\x09\\x20-\\uD7FF\\uE000-\\uFFFF\\u{10000}-\\u{10FFFF}]",Ea="[-?:,\\[\\]{}#&*!|>'\"%@`]",Yo="[,\\[\\]{}]",Nn=Bt,On=`(?:(?!${Yo})${Bt})`,Qo=`(?:(?:(?!${Ea})${Bt})|[?:-](?=${Nn}))`,Jo=`(?:(?:(?!${Ea})${Bt})|[?:-](?=${On}))`,_a=`(?:(?:(?![:#])${Nn})|:(?=${Nn}))#*`,Aa=`(?:(?:(?![:#])${On})|:(?=${On}))#*`,Ta=`(?:${Gn}*${_a})*`,La=`(?:${Gn}*${Aa})*`,Ia=`${Qo}#*${Ta}`,za=`${Jo}#*${La}`,Xo=Ia,el=za,tl=`\\n+${_a}${Ta}`,nl=`\\n+${Aa}${La}`,il=`${Ia}(?:${tl})*`,al=`${za}(?:${nl})*`,sl=new RegExp(`^(?:${il})$`,"u"),rl=new RegExp(`^(?:${al})$`,"u"),ol=new RegExp(`^(?:${Xo})$`,"u"),ll=new RegExp(`^(?:${el})$`,"u"),dl=new RegExp(`^(?:${Sa})*$`,"u"),cl=new RegExp(`^(?:${Sa}|\\n)*$`,"u"),pl=new RegExp(`^(?:${$a}|\\n)*$`,"u"),ul=/^(?:---|\.\.\.)(?=$|[ \t\n\r])/,jn=/^(?:---|\.\.\.)(?=$|[ \t\n\r])/m;function hl(e){let a=e.node.value;if(a!==""){if(!(e.isKey?e.flowOnly?ll:ol:e.flowOnly?rl:sl).test(a)||e.shiftOfFirstLine===0&&ul.test(a))return!1;if(e.shiftOfContent===0){let n=a.indexOf(`
`);if(n!==-1){let i=a.slice(n+1);if(jn.test(i))return!1}}}let t=e.presenterOptions.schema.resolveImplicitScalarTag(a).tag.tagName;return!(!e.node.tagged&&t!==e.node.tag||!e.node.tagged&&a==="="&&t===e.presenterOptions.schema.defaultScalarTag.tagName)}function ml(e){let a=e.node.value;if(!(e.isKey?dl:cl).test(a)||/[ \t]\n|\n[ \t]/.test(a))return!1;if(!e.isKey&&e.shiftOfContent===0){let t=a.indexOf(`
`);if(t!==-1&&jn.test(a.slice(t+1)))return!1}return!0}function gl(e){if(e.flowOnly||!pl.test(e.node.value))return!1;let a=e.shiftOfContent-e.shiftOfParent;return!(a<1||a>9&&/^\n* /.test(e.node.value)||e.shiftOfContent===0&&jn.test(e.node.value))}function fl(e){let a=Je(0,$.DOUBLE_QUOTED);hl(e)&&(a=Je(a,$.PLAIN)),ml(e)&&(a=Je(a,$.SINGLE_QUOTED)),gl(e)&&(a=Je(Je(a,$.LITERAL_BLOCK),$.FOLDED_BLOCK)),e.allowedStylesMask=a}function bl(e){switch(e.style){case $.PLAIN:return yl(e);case $.SINGLE_QUOTED:return kl(e);case $.LITERAL_BLOCK:return vl(e);case $.FOLDED_BLOCK:return wl(e);case $.DOUBLE_QUOTED:return xl(e)}}function yl(e){return Da(e.node.value,e.shiftOfContent)}function kl(e){return`'${Da(e.node.value,e.shiftOfContent).replace(/'/g,"''")}'`}function vl(e){let a=e.node.value;return"|"+Oa(a,e.shiftOfParent,e.shiftOfContent)+Ca(Na(a,e.shiftOfContent))}function wl(e){let a=e.node.value,t=e.presenterOptions.lineWidth,n=1/0;return t!==-1&&(n=Math.max(Math.min(t,40),t-e.shiftOfContent)),">"+Oa(a,e.shiftOfParent,e.shiftOfContent)+Ca(Na(Sl(a,n),e.shiftOfContent))}function xl(e){return`"${Al(e.node.value)}"`}function Da(e,a){let t=e.indexOf(`
`);if(t===-1)return e;let n=" ".repeat(a),i=e.slice(0,t),s=/(\n+)([^\n]*)/g;s.lastIndex=t;let o;for(;o=s.exec(e);){let l=o[1].length,d=o[2];i+=`
`.repeat(l+1)+n+d}return i}function Na(e,a){let t=" ".repeat(a),n=0,i="",s=e.length;for(;n<s;){let o,l=e.indexOf(`
`,n);l===-1?(o=e.slice(n),n=s):(o=e.slice(n,l+1),n=l+1),o.length&&o!==`
`&&(i+=t),i+=o}return i}function $l(e){return/^\n* /.test(e)}function Oa(e,a,t){let n=$l(e)?String(t-a):"",i=e[e.length-1]===`
`;return`${n}${i&&(e[e.length-2]===`
`||e===`
`)?"+":i?"":"-"}
`}function Ca(e){return e[e.length-1]===`
`?e.slice(0,-1):e}function Cn(e){return e===" "||e==="	"}function ea(e,a){if(e===""||Cn(e[0]))return e;let t=/ [^ \t]/g,n,i=0,s,o=0,l=0,d="";for(;n=t.exec(e);)l=n.index,l-i>a&&(s=o>i?o:l,d+=`
${e.slice(i,s)}`,i=s+1),o=l;return d+=`
`,e.length-i>a&&o>i?d+=`${e.slice(i,o)}
${e.slice(o+1)}`:d+=e.slice(i),d.slice(1)}function Sl(e,a){let t=/(\n+)([^\n]*)/g,n=e.indexOf(`
`);n===-1&&(n=e.length),t.lastIndex=n;let i=ea(e.slice(0,n),a),s=e[0]===`
`||Cn(e[0]),o,l;for(;l=t.exec(e);){let d=l[1],c=l[2];o=c!==""&&Cn(c[0]),i+=d+(!s&&!o&&c!==""?`
`:"")+ea(c,a),s=o}return i}var El=/["\\\x00-\x1F\x7F-\xA0\u2028\u2029\uD800-\uDFFF\uFEFF\uFFFE\uFFFF]/gu;function _l(e){switch(e){case"\0":return"\\0";case"\x07":return"\\a";case"\b":return"\\b";case"	":return"\\t";case`
`:return"\\n";case"\v":return"\\v";case"\f":return"\\f";case"\r":return"\\r";case"\x1B":return"\\e";case'"':return'\\"';case"\\":return"\\\\";case"\x85":return"\\N";case"\xA0":return"\\_";case"\u2028":return"\\L";case"\u2029":return"\\P"}let a=e.charCodeAt(0),t=a.toString(16).toUpperCase();return a<=255?`\\x${"0".repeat(2-t.length)}${t}`:`\\u${"0".repeat(4-t.length)}${t}`}function Al(e){return e.replace(El,_l)}var Ft=10,Vn={indent:2,seqNoIndent:!1,seqInlineFirst:!0,lineWidth:80,flowBracketPadding:!1,flowSkipCommaSpace:!1,flowSkipColonSpace:!1,quoteFlowKeys:!1,quoteStyle:"single",forceQuotes:!1,scalarStyleRules:Object.keys(Xi).map(e=>Reflect.get(Xi,e)),tagBeforeAnchor:!1};function Tl(e){return e.tagged?e.tag:da(e.tag)}function Ll(e){let a={...Vn,...e};return a.flowSkipColonSpace&&(a.quoteFlowKeys=!0),{...a,defaultScalarTagName:a.schema.defaultScalarTag.tagName,openEnded:!1}}function Fn(e,a){return`
${" ".repeat(e.indent*a)}`}function Il(e,a,t,n,i,s){return{node:a,parent:t,level:n,isKey:i,flowOnly:s,shiftOfParent:n===0?-1:e.indent*(n-1),shiftOfContent:e.indent*Math.max(1,n),shiftOfFirstLine:n===0?0:e.indent*n,presenterOptions:e,allowedStylesMask:0,style:a.style}}function zl(e,a,t){let n="";for(let s=0,o=t.items.length;s<o;s+=1){let l=pe(e,a,t.items[s],t,{}).text;s>0&&(n+=`,${e.flowSkipCommaSpace?"":" "}`),n+=l}let i=e.flowBracketPadding&&t.items.length>0?" ":"";return`[${i}${n}${i}]`}function ta(e,a,t,n){let i="";for(let s=0,o=t.items.length;s<o;s+=1){let l=pe(e,a+1,t.items[s],t,{block:!0,compact:e.seqInlineFirst,isblockseq:!0}).text;(!n||i!=="")&&(i+=Fn(e,a)),l===""||Ft===l.charCodeAt(0)?i+="-":i+="- ",i+=l}return i}function Dl(e,a,t){let n="";for(let{key:s,value:o}of t.items){let l="";n!==""&&(l+=`,${e.flowSkipCommaSpace?"":" "}`);let d=pe(e,a,s,t,{iskey:!0}),c=d.text,h=pe(e,a,o,t,{}).text,g=e.flowSkipColonSpace||h===""?"":" ",m=s.kind==="scalar"&&d.noBody&&(s.tagged||s.anchor!==void 0),f=s.kind==="alias"||m?" ":"";l+=`${c}${f}:${g}${h}`,n+=l}let i=e.flowBracketPadding&&n!==""?" ":"";return`{${i}${n}${i}}`}function Nl(e,a,t,n){let i="";for(let s=0,o=t.items.length;s<o;s+=1){let l="";(!n||i!=="")&&(l+=Fn(e,a));let{key:d,value:c}=t.items[s],h=(d.kind==="mapping"||d.kind==="sequence")&&d.style===U.BLOCK&&d.items.length!==0||d.kind==="scalar"&&(d.style===$.LITERAL_BLOCK||d.style===$.FOLDED_BLOCK),g=h?pe(e,a+1,d,t,{block:!0,compact:!0,isblockseq:!Mn(e,d,a+1)}):pe(e,a+1,d,t,{block:!0,compact:!0,iskey:!0}),m=g.text,f=d.kind==="scalar"&&d.value.indexOf(`
`)!==-1,u=m.length>1024&&/^[\s\S]{1025}/u.test(m),b=h||f||u;b&&(m&&Ft===m.charCodeAt(0)?l+="?":l+="? "),l+=m,b&&(l+=Fn(e,a));let k=pe(e,a+1,c,t,{block:!0,compact:b,isblockseq:b&&!Mn(e,c,a+1)}).text,v=d.kind==="scalar"&&g.noBody&&(d.tagged||d.anchor!==void 0),E=!b&&(d.kind==="alias"||v)?" ":"";k===""||Ft===k.charCodeAt(0)?l+=`${E}:`:l+=`${E}: `,l+=k,i+=l}return i}function Mn(e,a,t){return a.kind==="alias"?!0:a.tagged||a.anchor!==void 0||e.indent<2&&t>0}function pe(e,a,t,n,i){if(t.kind==="alias")return e.openEnded=!1,{text:`*${t.anchor}`,noBody:!1};let{block:s=!1,iskey:o=!1,isblockseq:l=!1}=i,d=i.compact??!1,c=t.anchor!==void 0;Mn(e,t,a)&&(d=!1);let h,g=t.tagged,m=s&&(t.kind==="mapping"||t.kind==="sequence")&&t.style===U.BLOCK&&t.items.length!==0;if(t.kind==="mapping")m?h=Nl(e,a,t,d):h=Dl(e,a,t);else if(t.kind==="sequence")m?e.seqNoIndent&&!l&&a>0?h=ta(e,a-1,t,d):h=ta(e,a,t,d):h=zl(e,a,t);else{let b=Il(e,t,n,a,o,!s);fl(b);for(let k of e.scalarStyleRules)k(b);h=bl(b),e.openEnded=(b.style===$.LITERAL_BLOCK||b.style===$.FOLDED_BLOCK)&&(t.value===`
`||t.value.endsWith(`

`)),g=t.tagged||h===""&&b.flowOnly&&n?.kind==="sequence"&&!c||b.style!==$.PLAIN&&t.tag!==e.defaultScalarTagName}(t.kind==="mapping"||t.kind==="sequence")&&!m&&(e.openEnded=!1),m&&d&&a>0&&e.indent>2&&(h=`${" ".repeat(e.indent-2)}${h}`);let f=h==="",u=h;if(g||c){let b=[],k=g?Tl(t):null,v=c?`&${t.anchor}`:null;e.tagBeforeAnchor?(k!==null&&b.push(k),v!==null&&b.push(v)):(v!==null&&b.push(v),k!==null&&b.push(k));let E=h===""||h.charCodeAt(0)===Ft?"":" ";u=`${b.join(" ")}${E}${h}`}return{text:u,noBody:f}}function Ol(e){return(e.kind==="sequence"||e.kind==="mapping")&&e.style===U.BLOCK&&e.items.length!==0&&!e.tagged&&e.anchor===void 0}function Cl(e){let a="";for(let t of e.directives){if(t.kind==="yaml"){a+=`%YAML ${t.version}
`;continue}let{handle:n,prefix:i}=t;a+=`%TAG ${n} ${i}
`}return a}function Fl(e,a){let t=Ll(a),n="",i=!1;for(let s=0;s<e.length;s+=1){let o=e[s];t.openEnded=!1;let l=Cl(o),d=l!=="",c=o.explicitStart||d||s>0&&!i;if(n+=l,o.contents===null)c&&(n+=`---
`);else if(c){let h=pe(t,0,o.contents,null,{block:!0,compact:!0}).text,g=h===""?"":d||Ol(o.contents)?`
`:" ";n+=`---${g}${h}
`}else n+=pe(t,0,o.contents,null,{block:!0,compact:!0}).text+`
`;i=o.explicitEnd||t.openEnded,i&&(n+=`...
`)}return n}var Ml={...Vn,schema:Vr,skipInvalid:!1,noRefs:!1,flowLevel:-1,sortKeys:!1,transform:()=>{}};function Pl(e,a){let t=String(e),n=String(a);return t<n?-1:t>n?1:0}function ae(e,a={}){let t={...Ml,...a},n=Po(e,t.schema,{noRefs:t.noRefs,skipInvalid:t.skipInvalid});if(t.flowLevel>=0&&Ji(n,(i,s)=>{if(!(s.depth<t.flowLevel))return(i.kind==="sequence"||i.kind==="mapping")&&(i.style=U.FLOW),wa}),t.sortKeys){let i=t.sortKeys===!0?Pl:t.sortKeys;Ji(n,s=>{s.kind==="mapping"&&s.items.sort((o,l)=>i(o.key.kind==="scalar"?o.key.value:"",l.key.kind==="scalar"?l.key.value:""))})}return t.transform(n),Fl(n,{...In(t,Object.keys(Vn)),schema:t.schema})}var jd=N.DOCUMENT,Vd=N.SEQUENCE,Ud=N.MAPPING,Zd=N.SCALAR,qd=N.ALIAS,Yd=N.POP,Qd=$.PLAIN,Jd=$.SINGLE_QUOTED,Xd=$.DOUBLE_QUOTED,ec=$.LITERAL_BLOCK,tc=$.FOLDED_BLOCK,nc=U.BLOCK,ic=U.FLOW,ac=q.CLIP,sc=q.STRIP,rc=q.KEEP;var Cs=Ei(Fi(),1);var Fa={address:"Bitte eine Adresse mit https:// eintragen oder einen Vorschlag w\xE4hlen.",unreachable:"Nicht erreichbar \u2013 Adresse pr\xFCfen oder sp\xE4ter nochmal versuchen.",http:"Der Server antwortet mit Fehler {status}.",not_feed:"Das ist eine Webseite, kein RSS-/Atom-Feed. Oft hei\xDFt die Adresse \u2026/feed oder \u2026/rss.",empty:"Feed gefunden, aber ohne Meldungen."},et=class extends C{constructor(){super(...arguments);this.feed="";this.asked=""}updated(t){!t.has("feed")||this.feed===this.asked||(clearTimeout(this.timer),this.result=void 0,!(!this.feed||!this.hass)&&(this.timer=window.setTimeout(()=>this.check(this.feed),700)))}disconnectedCallback(){super.disconnectedCallback(),clearTimeout(this.timer)}async check(t){this.asked=t,this.result="busy";let n=await this.hass.callWS({type:"ambiframe/news_check",feed:t}).catch(()=>{});t===this.feed&&(this.result=n??{ok:!1,error:"unreachable"})}render(){let t=this.result;return t?t==="busy"?p`<span class="busy">${r("Pr\xFCfe Quelle \u2026")}</span>`:t.ok?p`<span class="ok">✓ ${r("{n} Meldungen von {name}",{n:t.count??0,name:t.name??""})}</span>
        <span class="latest">${r("Neueste:")} ${t.latest}</span>`:p`<span class="bad">✕ ${r(Fa[t.error??"unreachable"]??Fa.unreachable,{status:t.status??""})}</span>`:y}};et.properties={hass:{attribute:!1},feed:{},result:{state:!0}},et.styles=D`
    :host { display: grid; gap: 2px; font-size: 12px; grid-column: 1 / -1; }
    .busy, .latest { color: var(--secondary-text-color); }
    .latest { overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
    .ok { color: var(--success-color, #43a047); font-weight: 500; }
    .bad { color: var(--error-color, #db4437); }
  `;F("af-feed-check",et);var Ma={not_apple_tv:"Das ist kein Apple TV aus der Apple-TV-Integration.",not_found:"Das Apple TV antwortet nicht. Ist es eingeschaltet und im selben Netz?",wrong_pin:"Der PIN stimmte nicht. Auf dem Fernseher steht jetzt ein neuer \u2013 bitte den eingeben.",pairing_failed:"Die Kopplung lie\xDF sich nicht starten. Apple TV einschalten und erneut versuchen."},tt=class extends C{constructor(){super(...arguments);this.entity="";this.busy=!1;this.error="";this.asked=""}updated(t){t.has("entity")&&this.entity!==this.asked&&this.load()}disconnectedCallback(){super.disconnectedCallback(),this.cancel()}cancel(){this.flow&&this.hass?.callWS({type:"ambiframe/airplay/pair",flow_id:this.flow,abort:!0}).catch(()=>{}),this.flow=void 0}async load(){if(this.cancel(),this.asked=this.entity,this.status=void 0,this.flow=void 0,this.error="",!this.entity||!this.hass)return;let t=this.entity,n=await this.hass.callWS({type:"ambiframe/airplay/status",entity_id:t}).catch(()=>{});t===this.entity&&(this.status=n)}async send(t){this.busy=!0,this.error="";try{let n=await this.hass.callWS({type:"ambiframe/airplay/pair",...t});n.step==="done"?(this.flow=void 0,this.status={apple_tv:!0,paired:!0}):n.step==="pin"?(this.flow=n.flow_id,this.error=Object.values(n.errors??{})[0]??""):(this.flow=void 0,this.error=n.reason??Object.values(n.errors??{})[0]??"pairing_failed")}catch{this.flow=void 0,this.error="pairing_failed"}finally{this.busy=!1}}submitPin(t){t.preventDefault();let n=this.renderRoot.querySelector("input")?.value.trim()??"";n&&this.send({flow_id:this.flow,pin:n})}render(){let t=this.status;if(!t?.apple_tv)return y;let n=this.error?p`<span class="bad">✕ ${r(Ma[this.error]??Ma.pairing_failed)}</span>`:y;return t.paired&&!this.flow?p`<span class="ok">✓ ${r("Mit Ambiframe gekoppelt")}</span>
        <button class="link" ?disabled=${this.busy} @click=${()=>{this.send({entity_id:this.entity})}}>${r("Neu koppeln")}</button>
        ${n}`:this.flow?p`<form @submit=${i=>this.submitPin(i)}>
          <span>${r("PIN vom Fernseher:")}</span>
          <input inputmode="numeric" autocomplete="one-time-code" maxlength="8" aria-label=${r("PIN vom Fernseher:")} ?disabled=${this.busy} />
          <button ?disabled=${this.busy}>${r("Koppeln")}</button>
        </form>
        ${n}`:p`<span>${r("F\xFCr AirPlay muss Ambiframe einmal mit diesem Apple TV gekoppelt werden.")}</span>
      <button ?disabled=${this.busy} @click=${()=>{this.send({entity_id:this.entity})}}>
        ${this.busy?r("Suche Apple TV \u2026"):r("Jetzt koppeln")}
      </button>
      ${n}`}};tt.properties={hass:{attribute:!1},entity:{},status:{state:!0},flow:{state:!0},busy:{state:!0},error:{state:!0}},tt.styles=D`
    :host { display: flex; flex-wrap: wrap; align-items: center; gap: 6px 10px; font-size: 12px; grid-column: 1 / -1; }
    form { display: flex; align-items: center; gap: 8px; }
    input { width: 7em; font: inherit; padding: 6px 8px; border-radius: 8px; border: 1px solid var(--divider-color, #ccc); background: var(--card-background-color, #fff); color: inherit; }
    button { font: inherit; padding: 6px 12px; border-radius: 8px; border: 1px solid var(--primary-color); background: none; color: var(--primary-color); cursor: pointer; min-height: 32px; }
    button.link { border: none; padding: 0; min-height: 0; text-decoration: underline; color: var(--secondary-text-color); }
    button:disabled { opacity: 0.5; cursor: default; }
    .ok { color: var(--success-color, #43a047); font-weight: 500; }
    .bad { color: var(--error-color, #db4437); flex-basis: 100%; }
  `;F("af-airplay-pair",tt);var Rl=new Set(["attribute","text_attribute","decimals","unit","min","max","cold","warm","refresh","radius","speed","interval","cooldown","hold_after","period","timeout","volume","event_types","quiet_action","show_if","css","typeface","from","sub","secondary","transition","watchdog","pause_minutes","ambient"]),Un=e=>e.advanced??Rl.has(e.key.split(".").pop()??""),Y={displays:[],pages:[],dashboards:[],themes:[]},it=(e,a)=>a.split(".").reduce((t,n)=>t?.[n],e),Ra=(e,a,t)=>{let[n,...i]=a.split("."),s={...e??{}};return i.length?(s[n]=Ra(s[n]??{},i.join("."),t),Object.keys(s[n]).length||delete s[n]):t===void 0||t===""?delete s[n]:s[n]=t,s},Pa,Wl=()=>{if(customElements.get("ha-entity-picker"))return Promise.resolve(!0);let e=window;return e.loadCardHelpers?(Pa??=(async()=>{try{return await(await(await e.loadCardHelpers()).createCardElement({type:"entities",entities:[]})).constructor.getConfigElement?.(),await Promise.race([customElements.whenDefined("ha-entity-picker"),new Promise(n=>setTimeout(n,4e3))]),!!customElements.get("ha-entity-picker")}catch{return!1}})(),Pa):Promise.resolve(!1)},Bl=["state","not_state","numeric","within_days","changed"],Kl=[{key:"condition",label:"Art",type:"select",options:[["state","Zustand ist"],["not_state","Zustand ist nicht"],["numeric","Zahl \xFCber/unter"],["changed","K\xFCrzlich ge\xE4ndert"],["within_days","Termin in den n\xE4chsten Tagen"],["any_state","Eine von mehreren ist"],["time","Uhrzeit von \u2013 bis"],["or","Mindestens eine von \u2026 (oder)"],["and","Alle von \u2026 (und)"],["not","Keine von \u2026 (nicht)"],["template","Vorlage (Jinja)"],["display","Nur auf Display \u2026"],["orientation","Nur im Hoch-/Querformat"]]},{key:"after",label:"ab",type:"text",placeholder:"05:00",when:e=>e.condition==="time"},{key:"before",label:"bis",type:"text",placeholder:"11:00",when:e=>e.condition==="time"},{key:"entity",label:"Entit\xE4t",type:"entity",when:e=>Bl.includes(e.condition)},{key:"entities",label:"Entit\xE4ten",type:"entities",when:e=>e.condition==="any_state"},{key:"state",label:"Zustand",type:"text",placeholder:"on",when:e=>["state","not_state","any_state"].includes(e.condition)},{key:"minutes",label:"in den letzten \u2026 Minuten",type:"number",min:1,placeholder:"10",when:e=>e.condition==="changed"},{key:"state",label:"zu Zustand (optional)",type:"text",placeholder:"beliebig",when:e=>e.condition==="changed"},{key:"attribute",label:"Attribut (optional)",type:"text",when:e=>["state","not_state","numeric","within_days"].includes(e.condition)},{key:"above",label:"\xFCber",type:"number",when:e=>e.condition==="numeric"},{key:"below",label:"unter",type:"number",when:e=>e.condition==="numeric"},{key:"days",label:"Tage",type:"number",min:0,when:e=>e.condition==="within_days"},{key:"value_template",label:"Vorlage",type:"textarea",placeholder:"{{ is_state('person.alex', 'home') and now().hour >= 18 }}",help:"Erf\xFCllt bei true, on, Zahl \u2260 0",when:e=>e.condition==="template"},{key:"displays",label:"Displays",type:"multi",options:()=>Y.displays,when:e=>e.condition==="display"},{key:"orientation",label:"Format",type:"select",options:[["landscape","Querformat"],["portrait","Hochformat"]],when:e=>e.condition==="orientation"},{key:"conditions",label:"",type:"conditions",when:e=>["and","or","not"].includes(e.condition)}],Hl=e=>{let a=t=>Array.isArray(t)?t.join("/"):String(t??"");switch(e.condition){case"state":return`${e.entity??"\u2026"} = ${a(e.state)}`;case"not_state":return`${e.entity??"\u2026"} \u2260 ${a(e.state)}`;case"numeric":return`${e.entity??"\u2026"}${e.above!==void 0?` > ${e.above}`:""}${e.below!==void 0?` < ${e.below}`:""}`;case"changed":return r("{entity} ge\xE4ndert ({n} min)",{entity:e.entity??"\u2026",n:e.minutes??10});case"within_days":return r("{entity} in {n} Tagen",{entity:e.entity??"\u2026",n:e.days??0});case"any_state":return r("eine von {n} = {state}",{n:(e.entities??[]).length,state:a(e.state)});case"time":return r("Uhrzeit {from}\u2013{to}",{from:e.after??"\u2026",to:e.before??"\u2026"});case"or":case"and":case"not":return`${r({or:"oder",and:"und",not:"nicht"}[e.condition])} (${(e.conditions??[]).length})`;case"template":return r("Vorlage");case"display":return r("nur auf {names}",{names:(e.displays??[]).map(t=>Y.displays.find(([n])=>n===t)?.[1]??t).join(", ")||"\u2026"});case"orientation":return e.orientation==="portrait"?r("nur Hochformat"):r("nur Querformat");default:return r("Bedingung")}},nt=class extends C{constructor(){super();this.fields=[];this.value={};this.advanced=!0;this.highlight="";this.essentials=6;this.more=!1;this.openHelp=new Set;this.openItems=new Map;this.unlocked=new Set;this.pickers=!!customElements.get("ha-entity-picker");this.addEventListener("value-changed",t=>{t.composedPath()[0]!==this&&t.stopImmediatePropagation()})}nameControls(){for(let t of this.renderRoot.querySelectorAll(".field")){let n=t.querySelector(":scope > .lbl > label");if(!n)continue;[...t.querySelectorAll(":scope > .ctl :is(input, select, textarea, ha-entity-picker, ha-icon-picker)")].filter(s=>!s.closest(".item, .add")).forEach((s,o)=>{if(s.localName.startsWith("ha-"))return s.setAttribute("aria-label",n.textContent.trim());o===0?s.id=n.htmlFor:s.setAttribute("aria-labelledby",n.id)})}}updated(t){if(this.nameControls(),!t.has("highlight")||!this.highlight)return;let n=this.renderRoot.querySelector(`.field[data-key="${CSS.escape(this.highlight)}"]`);if(!n){!this.more&&this.fields.some(s=>s.key===this.highlight)&&(this.more=!0,this.updateComplete.then(()=>this.updated(new Map([["highlight",""]]))));return}let i=this.closest("details");i&&(i.open=!0),n.scrollIntoView({block:"center",behavior:"smooth"}),n.classList.remove("hl"),n.offsetWidth,n.classList.add("hl")}connectedCallback(){super.connectedCallback(),this.pickers||Wl().then(t=>this.pickers=t)}emit(t){this.value=t,this.dispatchEvent(new CustomEvent("value-changed",{detail:{value:t}}))}set(t,n){this.emit(Ra(this.value,t,n))}entityInput(t,n,i,s=""){if(this.pickers&&this.hass)return p`<ha-entity-picker
        .hass=${this.hass}
        .value=${t??""}
        .includeDomains=${n}
        allow-custom-entity
        @value-changed=${d=>i(d.detail.value||void 0)}
      ></ha-entity-picker>`;let o=`ents-${(n??["alle"]).join("-")}`,l=t?this.hass?.states[t]?.attributes.friendly_name:void 0;return p`<input
        list=${o}
        .value=${t??""}
        placeholder=${s||(n?`${n.join(", ")}.\u2026`:"entity_id")}
        @change=${d=>i(d.target.value.trim()||void 0)}
      />${l?p`<div class="hint">${l}</div>`:y}`}datalists(){if(this.pickers||!this.hass)return[];let t=new Set;(s=>s.forEach(o=>{(o.type==="entity"||o.type==="entities"||o.type==="autolist")&&t.add(("domains"in o&&o.domains||["alle"]).join("-")),o.type==="conditions"&&t.add("alle")}))(this.fields);let i=Object.keys(this.hass.states).sort();return[...t].map(s=>{let o=s==="alle"?null:s.split("-"),l=o?i.filter(d=>o.includes(d.split(".")[0])):i;return p`<datalist id=${`ents-${s}`}>${l.map(d=>p`<option value=${d}>${this.hass.states[d].attributes.friendly_name??""}</option>`)}</datalist>`})}renderList(t,n,i){let s=this.openItems.get(t.key)??new Set(n.length<3?n.map((m,f)=>f):[]),o=m=>this.openItems=new Map(this.openItems).set(t.key,m),l=m=>{let f=new Set(s);f.has(m)?f.delete(m):f.add(m),o(f)},d=(m,f)=>{let u=[...n],[b]=u.splice(m,1);u.splice(m+f,0,b),o(new Set([...s].map(k=>k===m?m+f:k===m+f?m:k))),i(u)},c=m=>{o(new Set([...s].filter(f=>f!==m).map(f=>f>m?f-1:f))),i(n.filter((f,u)=>u!==m))},h=t.fields.some(m=>m.key==="enabled"&&m.type==="boolean"),g=m=>typeof m=="string"?{value:m}:m??{};return p`<div class="list">
      ${n.map(g).map((m,f)=>{let u=r(t.itemLabel?.(m,f)??`#${f+1}`);return p`<div class="item ${s.has(f)?"open":""} ${h&&m.enabled===!1?"off":""}">
          <div class="item-head">
            <button class="item-title" aria-expanded=${s.has(f)?"true":"false"} @click=${()=>l(f)}>
              <span class="chev">${x("forward")}</span><span>${u}</span>
            </button>
            <span class="tools">
              ${h?p`<label class="switch small" title=${r("Zeigen")}
                    ><input
                      type="checkbox"
                      aria-label=${`${r("Zeigen")}: ${u}`}
                      .checked=${m.enabled!==!1}
                      @change=${b=>i(n.map((k,v)=>v===f?{...g(k),enabled:b.target.checked}:k))}
                    /><span></span
                  ></label>`:y}
              <button title=${r("nach oben")} aria-label=${`${r("nach oben")}: ${u}`} ?disabled=${f===0} @click=${()=>d(f,-1)}>${x("back","up")}</button>
              <button title=${r("nach unten")} aria-label=${`${r("nach unten")}: ${u}`} ?disabled=${f===n.length-1} @click=${()=>d(f,1)}>${x("back","down")}</button>
              <button title=${r("entfernen")} aria-label=${`${r("entfernen")}: ${u}`} @click=${()=>c(f)}>${x("close")}</button>
            </span>
          </div>
          ${s.has(f)?p`<af-form
            .hass=${this.hass}
            .advanced=${this.advanced}
            .fields=${t.fields}
            .value=${m}
            @value-changed=${b=>i(n.map((k,v)=>v===f?b.detail.value:k))}
          ></af-form>`:y}
        </div>`})}
      <button
        class="add"
        @click=${()=>{o(new Set([...s,n.length])),i([...n,t.newItem?.()??{}])}}
      >+ ${r(t.addLabel??"Hinzuf\xFCgen")}</button>
    </div>`}renderField(t){let n=it(this.value,t.key),i=!!this.inherit&&t.type!=="list"&&t.type!=="conditions",s=i&&n===void 0&&!this.unlocked.has(t.key),o=s?it(this.inherit,t.key):n,l;switch(t.type){case"text":{let u=t.suggestions?.length?`sug-${t.key.replace(/\W/g,"-")}`:void 0;l=p`<input
            .value=${o??""}
            list=${u??y}
            placeholder=${r(t.placeholder??"")}
            @input=${b=>this.set(t.key,b.target.value||void 0)}
          />${u?p`<datalist id=${u}>${t.suggestions.map(([b,k])=>p`<option value=${b}>${r(k)}</option>`)}</datalist>`:y}`;break}case"textarea":l=p`<textarea rows="3" .value=${o??""} @input=${u=>this.set(t.key,u.target.value||void 0)}></textarea>`;break;case"number":l=p`<input
          type="number"
          .value=${o??""}
          min=${t.min??""}
          max=${t.max??""}
          step=${t.step??"any"}
          placeholder=${r(t.placeholder??"")}
          @input=${u=>{let b=u.target.value;this.set(t.key,b===""?void 0:Number(b))}}
        />`;break;case"boolean":l=p`<label class="switch"
          ><input type="checkbox" .checked=${o??t.default??!1} @change=${u=>this.set(t.key,u.target.checked)} /><span></span
        ></label>`;break;case"select":{let u=typeof t.options=="function"?t.options(this.value):t.options;l=p`<select
          @change=${b=>{let k=b.target.selectedIndex;this.set(t.key,u[k][0])}}
        >
          ${u.map(([b,k])=>p`<option ?selected=${o===b||o===void 0&&b===void 0}>${r(k)}</option>`)}
        </select>`;break}case"icon":l=customElements.get("ha-icon-picker")&&this.hass?p`<ha-icon-picker .hass=${this.hass} .value=${o??""} @value-changed=${u=>this.set(t.key,u.detail.value||void 0)}></ha-icon-picker>`:p`<div class="with-icon">
              <span class="preview">${L(o)}</span>
              <input .value=${o??""} placeholder=${r("mdi:\u2026 oder washer, car, bell \u2026")} @change=${u=>this.set(t.key,u.target.value||void 0)} />
            </div>`;break;case"color":l=p`<div class="with-icon">
          <input type="color" .value=${/^#[0-9a-f]{6}$/i.test(o??"")?o:"#f4b14a"} @input=${u=>this.set(t.key,u.target.value)} />
          <input .value=${o??""} placeholder=${r("Standard")} @change=${u=>this.set(t.key,u.target.value||void 0)} />
        </div>`;break;case"entity":l=this.entityInput(o,t.domains,u=>this.set(t.key,u),t.placeholder);break;case"entities":{let u=Array.isArray(o)?o:[];l=p`<div class="chips">
            ${u.map(b=>p`<span class="chip">${this.hass?.states[b]?.attributes.friendly_name??b}<button title=${r("entfernen")} aria-label=${`${r("entfernen")}: ${this.hass?.states[b]?.attributes.friendly_name??b}`} @click=${()=>this.set(t.key,u.filter(k=>k!==b))}>${x("close")}</button></span>`)}
          </div>
          ${this.entityInput(void 0,t.domains,b=>b&&!u.includes(b)&&this.set(t.key,[...u,b]),r("Entit\xE4t hinzuf\xFCgen \u2026"))}`;break}case"multi":{let u=Array.isArray(o)?o:[];l=p`<div class="chips">
          ${t.options(this.value,this.hass).map(([b,k])=>p`<button
              class="pick ${u.includes(b)?"on":""}"
              aria-pressed=${u.includes(b)?"true":"false"}
              @click=${()=>this.set(t.key,u.includes(b)?u.filter(v=>v!==b):[...u,b])}
            >
              ${k}
            </button>`)}
        </div>`;break}case"list":l=this.renderList(t,Array.isArray(o)?o:[],u=>this.set(t.key,u));break;case"object":l=p`<div class="nested">
          <af-form .hass=${this.hass} .advanced=${this.advanced} .fields=${t.fields} .value=${o??{}} @value-changed=${u=>this.set(t.key,Object.keys(u.detail.value).length?u.detail.value:void 0)}></af-form>
        </div>`;break;case"autolist":{let u=o==="auto",b=o===void 0||o===!1||o===t.offValue,k=u?"auto":b?"off":"list";l=p`<select
            @change=${v=>{let E=v.target.value;this.set(t.key,E==="auto"?"auto":E==="off"?t.offValue??void 0:[])}}
          >
            <option value="auto" ?selected=${k==="auto"}>${r(t.autoLabel??"Automatisch")}</option>
            <option value="list" ?selected=${k==="list"}>${r("Selbst ausw\xE4hlen")}</option>
            <option value="off" ?selected=${k==="off"}>${r("Aus")}</option>
          </select>
          ${k==="list"?t.fields?this.renderList({key:t.key,label:t.label,type:"list",fields:t.fields,itemLabel:v=>v.name??v.entity??r("Eintrag")},o,v=>this.set(t.key,v)):p`<af-form
                  .hass=${this.hass}
                  .fields=${[{key:"list",label:"",type:"entities",domains:t.domains}]}
                  .value=${{list:o}}
                  @value-changed=${v=>this.set(t.key,v.detail.value.list??[])}
                ></af-form>`:y}`;break}case"yaml":l=p`<textarea
          class="code"
          rows="8"
          .value=${o===void 0?"":ae(o,{lineWidth:100})}
          @change=${u=>{let b=u.target;try{this.set(t.key,b.value.trim()?ie(b.value):void 0),b.setCustomValidity("")}catch(k){b.setCustomValidity(String(k)),b.reportValidity()}}}
        ></textarea>`;break;case"conditions":l=this.renderList({key:t.key,label:t.label,type:"list",fields:Kl,addLabel:"Bedingung",itemLabel:u=>Hl(u),newItem:()=>({condition:"state",state:"on"})},Array.isArray(o)?o:[],u=>this.set(t.key,u.length?u:void 0));break}let d=["list","object","autolist","yaml","conditions","textarea","entities"].includes(t.type),c=!!t.label&&["list","object","conditions","entities","multi","autolist"].includes(t.type),h=t.help?r(t.help):"",g=h.length<=70,m=g||this.openHelp.has(t.key),f=i?s?p`<button class="scope" title=${r("Gilt f\xFCr alle Displays \u2013 hier einen eigenen Wert einstellen")} @click=${()=>this.unlocked=new Set(this.unlocked).add(t.key)}>
            ${r("Nur hier anders")}
          </button>`:p`<button
            class="scope own"
            title=${r("Eigenen Wert entfernen \u2013 wieder wie alle Displays")}
            @click=${()=>{let u=new Set(this.unlocked);u.delete(t.key),this.unlocked=u,this.set(t.key,void 0)}}
          >
            ${r("nur hier")} ↺
          </button>`:y;return p`<div class="field ${d?"wide":""} ${s?"locked":""} ${i&&!s?"own":""}" data-key=${t.key}>
      ${t.label?p`<div class="lbl">
            <label id=${`l-${t.key}`} for=${`c-${t.key}`}>${r(t.label)}</label>
            ${h&&!g?p`<button
                  class="info ${m?"on":""}"
                  aria-expanded=${m?"true":"false"}
                  aria-label=${`${r("Hilfe")}: ${r(t.label)}`}
                  title=${r("Hilfe")}
                  @click=${()=>{let u=new Set(this.openHelp);u.has(t.key)?u.delete(t.key):u.add(t.key),this.openHelp=u}}
                >
                  ?
                </button>`:y}
          </div>`:y}
      <div class="ctl" role=${c?"group":y} aria-labelledby=${c?`l-${t.key}`:y}>${l}${f}</div>
      ${h&&m?p`<div class="help">${h}</div>`:y}
      ${t.type==="text"&&t.check==="feed"?p`<af-feed-check .hass=${this.hass} .feed=${o??""}></af-feed-check>`:y}
      ${t.type==="entity"&&t.check==="airplay"?p`<af-airplay-pair .hass=${this.hass} .entity=${o??""}></af-airplay-pair>`:y}
    </div>`}render(){let t=this.fields.filter(d=>!d.when||d.when(this.value)),n=this.essentials,i=d=>it(this.value,d.key)!==void 0,s=new Set(t.filter(d=>i(d)?!0:Un(d)&&!this.advanced?!1:n-- >0)),o=t.filter(d=>!s.has(d)),l=this.more||this.advanced;return p`${this.datalists()}${t.filter(d=>s.has(d)).map(d=>this.renderField(d))}
    ${o.length?p`<button class="morebtn" aria-expanded=${l?"true":"false"} @click=${()=>this.more=!this.more}>
            <span>${l?r("Weniger"):r("Mehr")}</span><small>${l?"":o.slice(0,3).map(d=>r(d.label)).filter(Boolean).join(", ")+(o.length>3?" \u2026":"")}</small><b>${l?"\u2013":`+${o.length}`}</b>
          </button>
          ${l?p`<div class="moreset">${o.map(d=>this.renderField(d))}</div>`:y}`:y}`}};nt.properties={hass:{attribute:!1},fields:{attribute:!1},value:{attribute:!1},pickers:{state:!0},advanced:{type:Boolean},highlight:{attribute:!1},essentials:{type:Number},more:{state:!0},openHelp:{state:!0},openItems:{state:!0},inherit:{attribute:!1},unlocked:{state:!0}},nt.styles=D`
    :host {
      display: block;
      font-size: 14px;
      color: var(--primary-text-color);
    }
    .field {
      display: grid;
      grid-template-columns: 136px minmax(0, 1fr);
      gap: 8px 12px;
      align-items: center;
      padding: 8px 0;
    }
    .field.wide {
      grid-template-columns: minmax(0, 1fr);
    }
    /* gefunden über „Einstellung suchen“ */
    .field.hl {
      animation: hl 2.4s ease-out;
      border-radius: 8px;
    }
    @keyframes hl {
      0%,
      40% {
        background: color-mix(in srgb, var(--primary-color) 22%, transparent);
        box-shadow: 0 0 0 6px color-mix(in srgb, var(--primary-color) 22%, transparent);
      }
    }
    .lbl {
      color: var(--secondary-text-color);
      font-size: 14px;
    }
    .help {
      grid-column: 1 / -1;
      color: var(--secondary-text-color);
      font-size: 12px;
      line-height: 1.45;
      margin-top: -2px;
    }
    .lbl {
      display: inline-flex;
      align-items: center;
      gap: 6px;
    }
    .info {
      width: 24px;
      height: 24px;
      flex: none;
      border-radius: 50%;
      border: 1px solid var(--divider-color, rgba(127, 127, 127, 0.35));
      background: none;
      color: var(--secondary-text-color);
      font: inherit;
      font-size: 13px;
      line-height: 1;
      padding: 0;
      cursor: pointer;
    }
    .info.on {
      background: var(--primary-color);
      border-color: var(--primary-color);
      color: var(--text-primary-color, #000);
    }
    /* „Nur hier anders“: gemeinsamer Wert gedämpft, eigener Wert mit Knopf zum Zurücksetzen */
    .field.locked .ctl > :not(.scope) {
      opacity: 0.55;
    }
    .ctl:has(> .scope) {
      display: flex;
      align-items: center;
      gap: 8px;
      flex-wrap: wrap;
    }
    .ctl:has(> .scope) > :not(.scope) {
      flex: 1 1 160px;
      min-width: 0;
    }
    .field.locked .ctl {
      pointer-events: none;
    }
    .scope {
      pointer-events: auto;
      flex: none;
      border: 1px solid var(--divider-color, rgba(127, 127, 127, 0.3));
      border-radius: 999px;
      background: none;
      color: var(--secondary-text-color);
      font: inherit;
      font-size: 12px;
      padding: 6px 12px;
      min-height: 32px;
      cursor: pointer;
    }
    .scope.own {
      border-color: var(--primary-color);
      color: color-mix(in srgb, #ee9a1f 70%, var(--primary-text-color));
    }
    /* Ruhiger: „Nur hier anders“ erst beim Überfahren oder Fokus der Zeile; ein eigener Wert trägt einen Punkt in Akzentfarbe */
    .scope:not(.own) {
      opacity: 0;
      transition: opacity 0.15s;
    }
    .field:hover .scope,
    .field:focus-within .scope {
      opacity: 1;
    }
    /* Tastatur: sichtbarer Ring, auch auf hellem Grund */
    :is(input, select, textarea, button):focus-visible,
    .switch input:focus-visible + span {
      outline: 2px solid color-mix(in srgb, #ee9a1f 70%, var(--primary-text-color));
      outline-offset: 2px;
    }
    .field.own > .lbl::after,
    .scope.own::before {
      content: "";
      display: inline-block;
      width: 6px;
      height: 6px;
      border-radius: 50%;
      background: var(--primary-color);
      vertical-align: middle;
    }
    .field.own > .lbl::after {
      margin-left: 6px;
    }
    .scope.own::before {
      margin-right: 6px;
    }
    /* Touch: kein Überfahren – dezent immer sichtbar */
    @media (hover: none) {
      .scope:not(.own) {
        opacity: 1;
        border-color: transparent;
        font-size: 12px;
        padding: 4px 8px;
        min-height: 28px;
      }
    }
    /* „Mehr“: weitere Felder dieses Abschnitts */
    .morebtn {
      display: flex;
      align-items: center;
      gap: 10px;
      width: 100%;
      margin: 6px 0 2px;
      padding: 10px 12px;
      min-height: 44px;
      border: 1px dashed var(--divider-color, rgba(127, 127, 127, 0.3));
      border-radius: 10px;
      background: none;
      color: var(--primary-text-color);
      font: inherit;
      text-align: left;
      cursor: pointer;
    }
    .morebtn small {
      flex: 1;
      min-width: 0;
      color: var(--secondary-text-color);
      overflow: hidden;
      text-overflow: ellipsis;
      white-space: nowrap;
    }
    .morebtn b {
      font-weight: 600;
      color: var(--secondary-text-color);
    }
    .moreset {
      border-left: 2px solid var(--divider-color, rgba(127, 127, 127, 0.25));
      padding-left: 12px;
      margin-top: 4px;
    }
    /* Schmal (Handy, enge Spalte): Beschriftung über dem Feld */
    :host {
      container-type: inline-size;
    }
    @container (max-width: 430px) {
      .field {
        grid-template-columns: minmax(0, 1fr);
        gap: 6px;
      }
      input,
      select {
        min-height: 42px;
      }
    }
    input,
    select,
    textarea {
      width: 100%;
      box-sizing: border-box;
      font: inherit;
      color: var(--primary-text-color);
      background: var(--af-input, rgba(127, 127, 127, 0.08));
      border: 1px solid var(--divider-color, rgba(127, 127, 127, 0.25));
      border-radius: 8px;
      padding: 8px 8px;
    }
    textarea.code {
      font: 12px/1.45 ui-monospace, Menlo, monospace;
    }
    input[type="color"] {
      width: 44px;
      flex: none;
      padding: 2px;
      height: 34px;
    }
    .with-icon {
      display: flex;
      gap: 8px;
      align-items: center;
    }
    .preview {
      font-size: 22px;
      width: 28px;
      display: grid;
      place-items: center;
    }
    .preview .ic {
      width: 1em;
      height: 1em;
    }
    .hint {
      font-size: 12px;
      color: var(--secondary-text-color);
      margin-top: 4px;
    }
    ha-entity-picker,
    ha-icon-picker {
      display: block;
      width: 100%;
    }
    .switch {
      position: relative;
      display: inline-block;
      width: 44px;
      height: 24px;
    }
    .switch input {
      position: absolute;
      inset: 0;
      width: 100%;
      height: 100%;
      margin: 0;
      opacity: 0;
      cursor: pointer;
    }
    .switch span {
      position: absolute;
      inset: 0;
      border-radius: 12px;
      background: rgba(127, 127, 127, 0.5);
      transition: background 0.2s;
      pointer-events: none;
    }
    .switch span::before {
      content: "";
      position: absolute;
      width: 18px;
      height: 18px;
      left: 3px;
      top: 3px;
      border-radius: 50%;
      background: #fff;
      transition: transform 0.2s;
    }
    .switch input:checked + span {
      background: var(--primary-color, #03a9f4);
    }
    .switch input:checked + span::before {
      transform: translateX(20px);
    }
    .list {
      display: flex;
      flex-direction: column;
      gap: 8px;
    }
    .item {
      border: 1px solid var(--divider-color, rgba(127, 127, 127, 0.2));
      border-radius: 10px;
      padding: 4px 12px 8px;
    }
    .item-head {
      display: flex;
      justify-content: space-between;
      align-items: center;
      gap: 8px;
      font-size: 14px;
      color: var(--secondary-text-color);
      padding: 4px 0;
    }
    .item-title {
      flex: 1;
      min-width: 0;
      display: flex;
      align-items: center;
      gap: 8px;
      border: 0;
      background: none;
      padding: 6px 0;
      min-height: 36px;
      font: inherit;
      font-size: 14px;
      color: var(--primary-text-color);
      text-align: left;
      cursor: pointer;
    }
    .item-title span:last-child {
      overflow: hidden;
      text-overflow: ellipsis;
      white-space: nowrap;
    }
    .item-title .chev {
      flex: none;
      width: 14px;
      transition: transform 0.15s;
    }
    .item.open .item-title .chev {
      transform: rotate(90deg);
    }
    .item.off .item-title {
      color: var(--secondary-text-color);
    }
    .item .tools {
      display: inline-flex;
      align-items: center;
      gap: 4px;
      flex: none;
    }
    .switch.small {
      margin-right: 4px;
    }
    .tools button,
    .chip button,
    .add {
      font: inherit;
      font-size: 12px;
      color: var(--primary-text-color);
      background: transparent;
      border: 1px solid var(--divider-color, rgba(127, 127, 127, 0.25));
      border-radius: 6px;
      padding: 2px 6px;
      min-width: 28px;
      min-height: 28px;
      cursor: pointer;
      margin-left: 4px;
    }
    .tools .ic,
    .chip .ic,
    .chev .ic {
      width: 14px;
      height: 14px;
      vertical-align: -2px;
    }
    .ic.up {
      transform: rotate(90deg);
    }
    .ic.down {
      transform: rotate(-90deg);
    }
    .tools button:disabled {
      opacity: 0.35;
      cursor: default;
    }
    .add {
      align-self: flex-start;
      padding: 8px 12px;
      border-style: dashed;
      margin-left: 0;
    }
    .nested {
      border-left: 2px solid var(--divider-color, rgba(127, 127, 127, 0.25));
      padding-left: 12px;
    }
    .chips {
      display: flex;
      flex-wrap: wrap;
      gap: 8px;
      margin-bottom: 8px;
    }
    .pick {
      font: inherit;
      font-size: 14px;
      color: var(--primary-text-color);
      background: transparent;
      border: 1px solid var(--divider-color, rgba(127, 127, 127, 0.3));
      border-radius: 8px;
      padding: 4px 12px;
      cursor: pointer;
    }
    .pick.on {
      background: var(--primary-color, #03a9f4);
      border-color: transparent;
      color: var(--text-primary-color, #fff);
    }
    .chip {
      display: inline-flex;
      align-items: center;
      gap: 4px;
      font-size: 12px;
      border-radius: 8px;
      padding: 4px 4px 4px 12px;
      background: rgba(127, 127, 127, 0.12);
    }
  `;F("af-form",nt);var Kt={key:"color",label:"Farbe",type:"select",options:[[void 0,"Standard"],["ink","Hell / Tinte"],["muted","Ged\xE4mpft"],["faint","Leise"],["accent","Akzent (Gold)"]]},_={key:"label",label:"\xDCberschrift",type:"text"},O=e=>({key:"animate",label:"Bewegte Bilder",type:"select",options:[e,[!1,"aus \u2013 ruhige Bilder"]],help:"Steht still: nachts, auf E-Ink, bei \u201Eweniger Bewegung\u201C und wenn unter Design \u201ESolange eine Seite steht\u201C aus ist."}),Zn={key:"color",label:"Farbe",type:"select",options:[[void 0,"automatisch"],["accent","Akzent"],["cold","K\xFChl (blau)"],["good","Gut (gr\xFCn)"],["alert","Warnung (rot)"],["ink","Hell / Tinte"],["muted","Ged\xE4mpft"]]},Se=(e,a)=>({key:"density",label:"Darstellung nach Gr\xF6\xDFe",type:"select",options:[[void 0,"automatisch (Standard)"],["compact","kompakt"],["normal","normal"],...e?[["full","ausf\xFChrlich"]]:[]],help:"Automatisch: kleine Kacheln zeigen nur das Wesentliche, gro\xDFe mehr.",when:a}),Wa={key:"style",label:"Rahmen",type:"select",options:[[void 0,"Schlicht"],["card","Karte"]]},Ht=e=>Object.values(e?.panels??{}).filter(a=>a.component_name==="lovelace").map(a=>[`/${a.url_path}`,a.title||(a.url_path==="lovelace"?r("\xDCbersicht"):a.url_path)]).sort((a,t)=>a[1].localeCompare(t[1])),Qn=(e,a=Y.dashboards)=>{let t=[["/","Standard-Dashboard von Home Assistant"],...a];return e&&!t.some(([n])=>n===e)&&t.push([e,e]),t},Ba={clock:[{key:"size",label:"Gr\xF6\xDFe",type:"select",options:[[void 0,"f\xFCllt das Feld"],["small","klein (Kopfzeile)"]]},{key:"font",label:"Schrift",type:"select",options:[[void 0,"Stil-Schrift"],["sans","Schlicht"]]},{key:"seconds",label:"Sekunden",type:"boolean"},{key:"style",label:"Darstellung",type:"select",options:[[void 0,"wie der Stil"],["flap","Fallblatt"],["plain","Ziffern"]]},Kt],date:[{key:"style",label:"Darstellung",type:"select",options:[[void 0,"Zeile"],["card","Karte"]]},{key:"format",label:"Format",type:"select",options:[[void 0,"Montag, 12. Oktober"],["short","Mo., 12. Okt."]]},{key:"size",label:"Schriftgr\xF6\xDFe",type:"number",min:10,max:120,placeholder:"26"},Kt],dayclock:[{key:"date",label:"Datum",type:"select",options:[[void 0,"mit Datum"],[!1,"ohne Datum"]]},{key:"time",label:"Uhrzeit klein dazu",type:"boolean"},Kt],text:[{key:"text",label:"Text",type:"textarea",help:"Darf Vorlagen enthalten, z. B. {{ states('sensor.aussen') }} \xB0C \u2013 wird live aktualisiert."},{key:"markdown",label:"Formatierung (Markdown)",type:"boolean",help:"# Titel, - Liste, **fett**, *Akzent*, [mdi:icon], --- Linie"},{key:"typewriter",label:"Schreibmaschine",type:"boolean",help:"Text erscheint Zeichen f\xFCr Zeichen, bei jeder \xC4nderung neu",when:e=>!e.markdown},{key:"style",label:"Stil",type:"select",options:[[void 0,"Flie\xDFtext"],["label","\xDCberschrift klein"],["title","Titel"],["big","Gro\xDF"],["huge","Riesig (f\xFCllt das Feld)"]]},{key:"size",label:"Schriftgr\xF6\xDFe",type:"number",min:10,max:200},{key:"icon",label:"Icon",type:"icon"},Kt],headline:[{key:"text",label:"Schlagzeile",type:"textarea",help:"Eine kurze Aussage \u2013 darf Vorlagen enthalten, z. B. {{ states('sensor.aussen') }} \xB0C."},{key:"subtitle",label:"Zeile darunter",type:"text",help:"Klein unter der Schlagzeile, darf ebenfalls Vorlagen enthalten."},{key:"size",label:"Gr\xF6\xDFe",type:"select",options:[[void 0,"gro\xDF"],["huge","riesig (f\xFCllt die Kachel)"]],help:"H\xF6chstens drei Zeilen \u2013 die Schrift passt sich der Kachel an."},{key:"accent",label:"Schlagzeile in Akzentfarbe",type:"boolean"},{key:"icon",label:"Icon",type:"icon"}],chart:[_,{key:"entities",label:"Entit\xE4ten",type:"list",addLabel:"Entit\xE4t hinzuf\xFCgen",itemLabel:e=>e.name||e.entity||"Entit\xE4t",newItem:()=>({}),fields:[{key:"entity",label:"Entit\xE4t",type:"entity"},{key:"name",label:"Name",type:"text",placeholder:"automatisch"},Zn]},{key:"kind",label:"Darstellung",type:"select",options:[[void 0,"Linie"],["area","Fl\xE4che"],["bar","Balken"]]},{key:"hours",label:"Zeitraum (Stunden)",type:"number",min:1,placeholder:"24",help:"168 = eine Woche, 720 = 30 Tage"},{key:"period",label:"Ein Balken je",type:"select",options:[[void 0,"automatisch"],["hour","Stunde"],["day","Tag"]],when:e=>e.kind==="bar"},{key:"value",label:"Aktuellen Wert zeigen",type:"boolean",default:!0,when:e=>e.kind!=="bar"},{key:"min",label:"Achse von",type:"number",placeholder:"automatisch"},{key:"max",label:"Achse bis",type:"number",placeholder:"automatisch"},{key:"unit",label:"Einheit",type:"text",placeholder:"automatisch"},{key:"decimals",label:"Nachkommastellen",type:"number",min:0,max:4},Wa],gauge:[{key:"entity",label:"Entit\xE4t",type:"entity"},{key:"attribute",label:"Attribut",type:"text"},{key:"name",label:"Name",type:"text",placeholder:"automatisch"},{key:"icon",label:"Icon",type:"icon"},{key:"kind",label:"Form",type:"select",options:[[void 0,"Ring"],["half","Halbkreis"]]},{key:"min",label:"Minimum",type:"number",placeholder:"0",advanced:!1},{key:"max",label:"Maximum",type:"number",placeholder:"100",advanced:!1},{key:"unit",label:"Einheit",type:"text",placeholder:"automatisch"},{key:"decimals",label:"Nachkommastellen",type:"number",min:0,max:4},Zn,{key:"severity",label:"Farbe ab Wert",type:"list",addLabel:"Stufe hinzuf\xFCgen",itemLabel:e=>r("ab {n}",{n:e.from??"?"}),newItem:()=>({from:0,color:"good"}),fields:[{key:"from",label:"ab Wert",type:"number"},Zn]},Wa],image:[{key:"url",label:"Bild-Link",type:"text",placeholder:"https://\u2026, /local/bild.jpg oder media-source://\u2026",help:"Darf eine Vorlage sein, z. B. /local/{{ states('input_select.motiv') }}.jpg"},{key:"entity",label:"\u2026 oder Bild einer Entit\xE4t",type:"entity",when:e=>!e.url,help:"Person, image.*, Kamera, Medienplayer \u2026"},{key:"fit",label:"Einpassen",type:"select",options:[[void 0,"F\xFCllen (zuschneiden)"],["contain","Ganz zeigen"]]},{key:"refresh",label:"Neu laden alle (s)",type:"number",min:0,placeholder:"nie"},{key:"caption",label:"Bildunterschrift",type:"text",help:"Darf eine Vorlage sein."},{key:"radius",label:"Eckenradius (px)",type:"number",min:0,placeholder:"28"}],weather:[{key:"entity",label:"Wetter",type:"entity",domains:["weather"]},{key:"animate",label:"Bewegtes Wetter",type:"select",options:[[void 0,"an \u2013 Regen f\xE4llt, Blitze zucken, Wolken ziehen"],[!1,"aus \u2013 ruhige Symbole"]],help:"Die Wettersymbole bewegen sich je nach Wetter (das gro\xDFe Bild auch mit dem Wind). Nie bei still, E-Ink und \u201Eweniger Bewegung\u201C."},{key:"variant",label:"Darstellung",type:"select",options:[[void 0,"Jetzt (gro\xDF)"],["card","Karte mit 4 Stunden"],["hourly","Stunden-Kurve"],["daily","N\xE4chste Tage"],["rain","Regen-Vorschau"],["line","Eine Zeile"]]},{key:"name",label:"Ortsname",type:"text",when:e=>e.variant==="card"},{key:"hours",label:"Stunden",type:"number",min:2,max:48,when:e=>e.variant==="hourly"||e.variant==="rain"},{key:"days",label:"Tage",type:"number",min:1,max:7,when:e=>e.variant==="daily"},{key:"rain_sensor",label:"Regensensor",type:"entity",domains:["binary_sensor"],when:e=>e.variant==="rain"},{key:"threshold",label:"Regen ab %",type:"number",min:0,max:100,when:e=>e.variant==="rain"},{..._,when:e=>e.variant==="hourly"||e.variant==="daily"},Se(!0,e=>!e.variant)],value:[{key:"entity",label:"Entit\xE4t",type:"entity"},{key:"attribute",label:"Attribut",type:"text"},{key:"name",label:"Name",type:"text"},{key:"style",label:"Darstellung",type:"select",options:[[void 0,"Schlicht"],["card","Karte"],["huge","Riesig (f\xFCllt das Feld)"]]},Se(!1,e=>!e.style),{..._,when:e=>e.style==="card"},{key:"icon",label:"Icon",type:"icon"},{key:"unit",label:"Einheit",type:"text",placeholder:"automatisch"},{key:"decimals",label:"Nachkommastellen",type:"number",min:0,max:4},{key:"cold",label:"Kalt unter",type:"number",help:"Wert wird blau, wenn er darunter liegt."},{key:"sub",label:"Unterzeile",type:"object",when:e=>e.style==="card",fields:[{key:"entity",label:"Entit\xE4t",type:"entity"},{key:"suffix",label:"Text danach",type:"text",placeholder:"% Luftfeuchte"}]},{key:"secondary",label:"Weitere Werte",type:"list",when:e=>e.style==="card",addLabel:"Wert",itemLabel:e=>e.name??e.entity??"Wert",fields:[{key:"name",label:"Name",type:"text"},{key:"entity",label:"Entit\xE4t",type:"entity"},{key:"decimals",label:"Nachkommastellen",type:"number",min:0,max:4}]},O([void 0,"an \u2013 das Thermometer steigt auf den Wert"])],rooms:[Se(!1),{key:"rooms",label:"R\xE4ume",type:"list",addLabel:"Raum",itemLabel:e=>e.name??"Raum",fields:[{key:"name",label:"Name",type:"text"},{key:"temperature",label:"Temperatur",type:"entity",domains:["sensor","climate"]},{key:"humidity",label:"Luftfeuchte",type:"entity",domains:["sensor"]},{key:"climate",label:"Heizung",type:"entity",domains:["climate"]},{key:"windows",label:"Fenster",type:"entities",domains:["binary_sensor"]}]},{key:"advice",label:"Luftfeuchte bewerten (l\xFCften, zu trocken)",type:"boolean"},{key:"cold",label:"Kalt unter \xB0C",type:"number",placeholder:"16"},{key:"warm",label:"Warm \xFCber \xB0C",type:"number",placeholder:"26"},{key:"columns",label:"Spalten",type:"number",min:1,max:6,placeholder:"3"},O([void 0,"an \u2013 bei hoher Feuchte perlen Tropfen"])],status:[_,{key:"windows",label:"Offene Fenster & T\xFCren",type:"autolist",autoLabel:"Alle Fenster- und T\xFCrsensoren",fields:[{key:"entity",label:"Sensor",type:"entity",domains:["binary_sensor"]},{key:"name",label:"Name",type:"text"},{key:"room",label:"Raum",type:"text"}]},{key:"appliances",label:"Laufende Ger\xE4te",type:"list",addLabel:"Ger\xE4t",itemLabel:e=>e.name??e.entity??"Ger\xE4t",fields:[{key:"entity",label:"L\xE4uft-Entit\xE4t",type:"entity"},{key:"name",label:"Name",type:"text"},{key:"icon",label:"Icon",type:"icon"}]},{key:"lights",label:"Lichter an",type:"select",options:[["auto","z\xE4hlen"],[void 0,"nicht zeigen"]]},{key:"waste",label:"M\xFCllkalender",type:"entity",domains:["calendar"]},{key:"waste_days",label:"M\xFCll zeigen ab Tagen",type:"number",min:0,max:7,placeholder:"2"},{key:"max",label:"H\xF6chstens Eintr\xE4ge",type:"number",min:1,max:10,placeholder:"5"},{key:"calm_title",label:"Text wenn alles ruhig",type:"text",placeholder:"Alles ruhig"},O([void 0,"an \u2013 Fenster und T\xFCren gehen auf, die Tonne klappert"])],calendar:[{key:"entity",label:"Kalender",type:"entity",domains:["calendar"]},{key:"variant",label:"Darstellung",type:"select",options:[[void 0,"Karte"],["line","Zeile"]]},{key:"waste",label:"Ist M\xFCllkalender",type:"boolean"},{key:"days",label:"Nur zeigen bis Tage",type:"number",min:0},_,{key:"icon",label:"Icon",type:"icon"},O([void 0,"an \u2013 das Kalenderblatt bl\xE4ttert um, die Tonne rollt an die Stra\xDFe"])],infoline:[{key:"items",label:"Teile",type:"list",addLabel:"Teil",itemLabel:e=>e.name??e.text??{weather:"Wetter",calendar:"Termin",entity:"Wert",text:"Text",waste:"M\xFClltonnen",status:"Hinweis",device:"Ger\xE4t",media:"Wiedergabe",agenda:"N\xE4chster Termin"}[e.type]??"Teil",newItem:()=>({type:"entity"}),fields:[{key:"type",label:"Art",type:"select",options:[["weather","Wetter"],["calendar","Termin"],["waste","M\xFClltonnen (im Wechsel)"],["entity","Wert"],["text","Text"],["status","Hinweis \u2013 nur wenn zutreffend (z. B. Regen)"],["device","Ger\xE4t l\xE4uft \u2013 mit Restzeit"],["media","Wiedergabe (z. B. Apple TV)"],["agenda","N\xE4chster Termin"]]},{key:"entity",label:"Entit\xE4t",type:"entity",when:e=>!["text","waste","media"].includes(e.type)},{key:"entities",label:"Player",type:"entities",domains:["media_player"],when:e=>e.type==="media"},{key:"entities",label:"Kalender",type:"entities",domains:["calendar"],help:"Leer = die ersten Kalender automatisch",when:e=>e.type==="agenda"},{key:"hours",label:"Termine der n\xE4chsten \u2026 Stunden",type:"number",min:1,max:72,placeholder:"24",when:e=>e.type==="agenda"},{key:"state",label:"Zeigen bei Zustand",type:"text",placeholder:"on",when:e=>e.type==="status"},{key:"state",label:"L\xE4uft bei Zustand",type:"text",placeholder:"on, run, running \u2026",help:"Leer = \xFCbliche \u201El\xE4uft\u201C-Zust\xE4nde",when:e=>e.type==="device"},{key:"text",label:"Text",type:"text",placeholder:"Es regnet",when:e=>e.type==="status"},{key:"remaining",label:"Restzeit oder Endzeit",type:"entity",domains:["sensor"],when:e=>e.type==="device"},{key:"progress",label:"Fortschritt %",type:"entity",domains:["sensor"],when:e=>e.type==="device"},{key:"detail",label:"Zusatz",type:"entity",help:"z. B. aktueller Raum des Saugers",when:e=>e.type==="device"},{key:"show_end",label:"Endzeit statt Restzeit",type:"boolean",when:e=>e.type==="device"},{key:"list",label:"Nur wenn eine davon an ist",type:"list",addLabel:"Entit\xE4t",help:"z. B. Fenster \u2013 die offenen werden genannt",itemLabel:e=>e.name??e.entity??"Entit\xE4t",newItem:()=>({}),fields:[{key:"entity",label:"Entit\xE4t",type:"entity",domains:["binary_sensor","input_boolean","switch"]},{key:"name",label:"Name",type:"text"}],when:e=>e.type==="status"},{key:"show_if",label:"Nur zeigen, wenn",type:"conditions"},{key:"days",label:"Nur wenn in Tagen",type:"number",when:e=>e.type==="calendar"},{key:"days",label:"Tonnen der n\xE4chsten \u2026 Tage",type:"number",min:0,placeholder:"7",when:e=>e.type==="waste"},{key:"bins",label:"Tonnen",type:"list",addLabel:"Tonne",help:"Leer = alle M\xFCll-Sensoren (\u2026_tage) automatisch",itemLabel:e=>e.name??e.entity??"Tonne",newItem:()=>({}),fields:[{key:"name",label:"Name",type:"text"},{key:"entity",label:"Tage-Sensor",type:"entity",domains:["sensor"]},{key:"color",label:"Farbe",type:"color"}],when:e=>e.type==="waste"},{key:"name",label:"Name",type:"text",when:e=>["entity","device","media"].includes(e.type)},{key:"icon",label:"Icon",type:"icon",when:e=>["entity","status","device","media","agenda"].includes(e.type)},{key:"text",label:"Text",type:"text",when:e=>e.type==="text"}]},O([void 0,"an \u2013 Kalenderblatt, Tonnen und Musik bewegen sich"])],camera:[{key:"entity",label:"Kamera",type:"entity",domains:["camera","image"],when:e=>!e.url},{key:"url",label:"\u2026 oder Webcam-Link",type:"text",placeholder:"https://\u2026 (Bild, MJPEG, .m3u8 oder YouTube)",suggestions:Lt,help:"\xD6ffentliche Kamera statt HA-Kamera \u2013 Vorschl\xE4ge per Klick ins Feld"},{key:"mode",label:"Modus",type:"select",options:[[void 0,"Live"],["snapshot","Standbild"]],when:e=>!e.url},{key:"refresh",label:"Standbild neu laden (s)",type:"number",min:0,when:e=>!e.url&&e.mode==="snapshot"},{key:"refresh",label:"Bild neu laden (s)",type:"number",min:10,placeholder:"60",when:e=>!!e.url},{key:"title",label:"Bildunterschrift",type:"text"},{key:"text",label:"Text aus Entit\xE4t",type:"entity",help:"z. B. KI-Analyse der Kamera"},{key:"radius",label:"Eckenradius",type:"number",min:0,max:60,placeholder:"28"}],pet:[{key:"name",label:"Name",type:"text",placeholder:"Polly"},{key:"visits",label:"Z\xE4hler \u201Eheute\u201C",type:"entity",domains:["sensor","counter"],help:"z. B. Katzenklo-Besuche, setzt sich t\xE4glich zur\xFCck"},{key:"unit",label:"Bezeichnung",type:"text",placeholder:"Besuche heute"},{key:"days",label:"Verlauf (Tage)",type:"number",min:0,max:31,placeholder:"7"},{key:"icon",label:"Icon",type:"icon"},_],balance:[{key:"switch_hour",label:"Heute ab (Uhr)",type:"number",min:0,max:24,placeholder:"18",help:"Davor zeigt die Bilanz den Vortag"},{key:"groups",label:"Gruppen (YAML)",type:"yaml",help:`- label: Strom
  rows:
    - {name: Wohnung, entity: sensor.\u2026, price: 0.37}
    - {name: Trockner, entity: sensor.\u2026, cost: sensor.\u2026, hide_zero: true}`},{key:"period",label:"Zeitraum",type:"select",options:[[void 0,"Tag (gestern, ab \u201EHeute ab\u201C der laufende)"],["week","Woche (R\xFCckblick, sonntags ab \u201EHeute ab\u201C die laufende)"]]},{key:"profile.entity",label:"Stundenverlauf: Verbrauch",type:"entity",domains:["sensor"],help:"Z\xE4hler (kWh) \u2013 zeigt, wann wie viel Strom lief"},{key:"profile.solar",label:"Stundenverlauf: PV",type:"entity",domains:["sensor"],help:"Erzeugung (kWh) \u2013 wird dar\xFCbergelegt"},{key:"compare",label:"Vergleich mit dem Durchschnitt",type:"boolean",default:!0,help:"Tagesbilanz: \xD8 der 7 Tage davor, Wochenr\xFCckblick: \xD8 der 4 Wochen davor"},_],qr:[{key:"ssid",label:"Netzname (SSID)",type:"text"},{key:"password",label:"Passwort",type:"text"},{key:"encryption",label:"Verschl\xFCsselung",type:"select",options:[[void 0,"WPA/WPA2/WPA3"],["WEP","WEP"],["nopass","Offen"]]},{key:"hidden",label:"Verstecktes Netz",type:"boolean"},{key:"show_password",label:"Passwort zus\xE4tzlich als Text",type:"boolean"},{key:"hint",label:"Hinweis",type:"text",placeholder:"Handy-Kamera auf den Code halten"},{key:"image",label:"Eigenes QR-Bild",type:"text",placeholder:"/local/gaeste-wlan.png",help:"Statt Netzname und Passwort ein fertiges QR-Bild, z. B. aus der Fritzbox (Link oder data:image/\u2026)",advanced:!0},_],job:[_,{key:"title",label:"Name des Auftrags",type:"entity"},{key:"progress",label:"Fortschritt (%)",type:"entity",domains:["sensor"]},{key:"picture",label:"Zeichnung",type:"select",options:[[void 0,"automatisch \u2013 3D-Drucker, wenn Schichten gew\xE4hlt sind"],["printer","3D-Drucker"],[!1,"keine"]]},{key:"remaining",label:"Restzeit",type:"entity",domains:["sensor"]},{key:"end",label:"Endzeit",type:"entity",domains:["sensor"]},{key:"layer",label:"Schicht",type:"entity",domains:["sensor"]},{key:"layers",label:"Schichten gesamt",type:"entity",domains:["sensor"]},{key:"status",label:"Status",type:"entity"},{key:"temps",label:"Temperaturen",type:"list",addLabel:"Temperatur",itemLabel:e=>e.name??"Temperatur",newItem:()=>({}),fields:[{key:"name",label:"Name",type:"text"},{key:"entity",label:"Entit\xE4t",type:"entity",domains:["sensor"]}]},O([void 0,"an \u2013 der Druckkopf f\xE4hrt, das Teil w\xE4chst"])],summary:[{key:"style",label:"Darstellung",type:"select",options:[[void 0,"Ohne Rahmen"],["card","Karte"]]},{key:"size",label:"Schriftgr\xF6\xDFe Punkte (px)",type:"number",min:14,max:40,placeholder:"22"},_],newsvideo:[_,{key:"source",label:"Sendung",type:"select",options:[[void 0,"tagesschau in 100 Sekunden"]],help:"Die neueste Ausgabe, stumm und in Dauerschleife \u2013 erscheint mehrmals am Tag neu."},{key:"layout",label:"Anordnung",type:"select",options:[[void 0,"Schlagzeilen neben dem Video"],["below","Schlagzeilen unter dem Video"],["fullscreen","Bildschirmf\xFCllend (nur Video, bis an die R\xE4nder)"]]},{key:"headlines",label:"Schlagzeilen dazu",type:"boolean",default:!0,when:e=>e.layout!=="fullscreen"},{key:"until_end",label:"Weiter erst nach dem Video",type:"boolean",help:"Die Seite bleibt, bis das Video zu Ende ist \u2013 statt nach ihrer festen Dauer (h\xF6chstens 5 Minuten). Spielt das Ger\xE4t nicht ab, geht es gleich weiter."},{key:"feeds",label:"Quellen der Schlagzeilen",type:"list",addLabel:"Quelle",help:"Leer = tagesschau.",itemLabel:e=>we.find(([a])=>a===e.value)?.[1]??e.value??"Quelle",newItem:()=>({value:"tagesschau"}),fields:[{key:"value",label:"Quelle",type:"text",check:"feed",suggestions:we,placeholder:"tagesschau \u2026 oder https://\u2026"}],when:e=>e.headlines!==!1&&e.layout!=="fullscreen"},{key:"max",label:"Schlagzeilen",type:"number",min:1,max:12,placeholder:"5",when:e=>e.headlines!==!1&&e.layout!=="fullscreen"}],news:[{key:"variant",label:"Darstellung",type:"select",options:[[void 0,"Gro\xDFbild mit Schlagzeile"],["list","Liste mit Vorschaubildern"],["ticker","Laufband"]]},{key:"feeds",label:"Quellen",type:"list",addLabel:"Quelle",help:"Vorschlag w\xE4hlen (z. B. bbc, guardian, tagesschau) oder die Adresse eines beliebigen RSS-/Atom-Feeds eintragen. Leer = Quellen in der Sprache der Anzeige.",itemLabel:e=>we.find(([a])=>a===e.value)?.[1]??e.value??"Quelle",newItem:()=>({value:De()[0]}),fields:[{key:"value",label:"Quelle",type:"text",check:"feed",suggestions:we,placeholder:"bbc, tagesschau \u2026 oder https://\u2026"}]},{key:"interleave",label:"Quellen mischen",type:"boolean",help:"Reihum aus allen Quellen, und jeder Durchlauf bringt andere Schlagzeilen \u2013 sonst immer die neuesten zuerst, egal von wem."},{key:"interval",label:"Wechsel nach (s)",type:"number",min:5,placeholder:"14",when:e=>!e.variant},{key:"max",label:"Meldungen",type:"number",min:1,max:30,placeholder:"8"},{key:"speed",label:"Tempo (px/s)",type:"number",min:10,max:200,placeholder:"45",when:e=>e.variant==="ticker"},_],today:[{key:"calendars",label:"Kalender",type:"entities",domains:["calendar"],help:"Leer = die ersten Kalender automatisch"},{key:"weather",label:"Wetter",type:"entity",domains:["weather"]},_,O([void 0,"an \u2013 Kalenderblatt und M\xFClltonnen bewegen sich"])],daily:[{key:"kind",label:"Inhalt",type:"select",options:[[void 0,"Wikipedia-Artikel des Tages"],["quote","Zitat"]]},{key:"language",label:"Wikipedia-Sprache",type:"select",options:[[void 0,"wie die Anzeige"],["de","Deutsch"],["en","English"],["sv","Svenska"]],help:"Einen \u201EArtikel des Tages\u201C gibt es nur in diesen Sprachen.",when:e=>e.kind!=="quote"},{key:"source",label:"Quelle",type:"select",options:[[void 0,"wie die Anzeige"],["wikiquote","Wikiquote \xB7 Deutsch, Zitat der Woche"],["zenquotes","ZenQuotes \xB7 English, quote of the day"]],when:e=>e.kind==="quote"},{key:"image",label:"Bild",type:"select",options:[[void 0,"Mit Bild"],[!1,"Ohne Bild"]],when:e=>e.kind!=="quote"},_],timer:[{key:"entities",label:"Timer",type:"entities",domains:["timer"],help:"Leer = alle Timer aus HA (Helfer \u2192 Timer)"},{key:"presets",label:"Schnellstart (Minuten)",type:"text",placeholder:"5, 10, 15",help:"Kn\xF6pfe zum Starten, durch Komma getrennt \u2013 leer lassen f\xFCr keine"},{key:"target",label:"Schnellstart startet",type:"entity",domains:["timer"],placeholder:"erster Timer"},{key:"show_idle",label:"Ruhende Timer zeigen",type:"boolean"},_],board:[{key:"entities",label:"Nachrichten",type:"entities",domains:["input_text","text","sensor"],help:"Leer = Textspeicher mit \u201Epinnwand\u201C, \u201Enachricht\u201C oder \u201Enotiz\u201C im Namen"},{key:"expire_hours",label:"Ausblenden nach (Stunden)",type:"number",min:0,placeholder:"nie"},{key:"size",label:"Schriftgr\xF6\xDFe (px)",type:"number",min:14,max:120,placeholder:"30"},{key:"empty_text",label:"Text ohne Nachricht",type:"text",placeholder:"Keine Nachrichten"},_],countdown:[{key:"items",label:"Ereignisse",type:"list",addLabel:"Ereignis",itemLabel:e=>e.name??e.date??e.entity??"Ereignis",fields:[{key:"name",label:"Name",type:"text",placeholder:"Urlaub"},{key:"date",label:"Datum",type:"text",placeholder:"2026-12-24",help:"Oder unten eine Entit\xE4t w\xE4hlen"},{key:"entity",label:"Entit\xE4t",type:"entity",domains:["input_datetime","sensor","calendar"],help:"Datum-Helfer, Zeitstempel oder Kalender (n\xE4chster Termin)"},{key:"icon",label:"Symbol",type:"icon",help:"Leer = passendes Piktogramm zum Namen (z. B. Geburtstag, Urlaub, Weihnachten)"},{key:"start",label:"Balken beginnt am",type:"text",placeholder:"2026-12-01",help:"Leer = der Balken f\xFCllt sich, je n\xE4her der Tag r\xFCckt"}]},{key:"pictograms",label:"Piktogramme",type:"boolean",default:!0},{key:"progress",label:"Fortschrittsbalken",type:"boolean",default:!0},{key:"max",label:"H\xF6chstens",type:"number",min:1,max:12,placeholder:"5"},{key:"show_past",label:"Vergangene zeigen",type:"boolean"},_,O([void 0,"an \u2013 Lichter funkeln, Kerzen flackern, Konfetti f\xE4llt"])],departures:[{key:"entities",label:"Sensoren",type:"entities",domains:["sensor"],help:"Von einer \xD6PNV-Integration (z. B. HAFAS, DB, Wiener Linien) \u2013 leer = automatisch"},{key:"lines",label:"Nur diese Linien",type:"text",placeholder:"S1, 42"},{key:"walk",label:"Fu\xDFweg (Minuten)",type:"number",min:0,max:60,placeholder:"0",help:"Abfahrten, die nicht mehr erreichbar sind, ausblenden"},{key:"max",label:"H\xF6chstens",type:"number",min:1,max:15,placeholder:"6"},{key:"show_platform",label:"Gleis zeigen",type:"boolean"},{key:"flap",label:"Fallblatt-Tafel",type:"select",options:[[void 0,"wie der Stil"],[!0,"an"],[!1,"aus"]]},{key:"attribute",label:"Attribut mit der Liste",type:"text",placeholder:"automatisch"},_],notifications:[{key:"max",label:"H\xF6chstens",type:"number",min:1,max:30,placeholder:"8"},{key:"photo",label:"Gro\xDFes Bild der neuesten",type:"boolean",default:!0,help:"Kamerabild (Klingel, Bewegung) oder Bild der Entit\xE4t, sonst ein Zeichen."},_],doorlog:[{key:"max",label:"H\xF6chstens",type:"number",min:1,max:20,placeholder:"4",help:"HA merkt sich die letzten 20 Klingel- und Kamera-Momente mit Bild."},_],map:[{key:"entities",label:"Personen und Fahrzeuge",type:"entities",domains:["person","device_tracker"],help:"Leer = alle Personen mit Standort. Autos als device_tracker hinzuf\xFCgen."},{key:"exclude",label:"Ausblenden",type:"entities",domains:["person","device_tracker"],help:"Erscheinen nie \u2013 auch wenn oben niemand gew\xE4hlt ist (dann alle Personen)"},{key:"away_only",label:"Nur wer unterwegs ist",type:"boolean",help:"Wer zu Hause ist, verschwindet von der Karte"},{key:"tags",label:"Namensschilder",type:"select",options:[[void 0,"Name, Ort und seit wann"],["name","nur Name"],["none","keine"]]},{key:"routes",label:"Strecken",type:"entities",domains:["sensor"],help:"Reisezeit-Sensoren (z. B. Waze) \u2013 die Strecke wird eingezeichnet. Start- und Zieladresse gehen daf\xFCr einmal an OpenStreetMap (Nominatim, OSRM)."},{key:"zone",label:"Zuhause einzeichnen",type:"select",options:[[void 0,"ja"],[!1,"nein"]]},{key:"max_zoom",label:"H\xF6chstens so nah",type:"select",options:[[12,"Stadt"],[14,"Viertel"],[void 0,"Stra\xDFe"],[17,"Haus"]]},{key:"map",label:"Karte",type:"select",options:[[void 0,"wie die Anzeige"],["light","Hell"],["dark","Dunkel"],["osm","Farbig"]]},{key:"map_url",label:"Eigene Karte (Adresse)",type:"text",placeholder:"https://\u2026/{z}/{x}/{y}.png",advanced:!0},_],todo:[{key:"entity",label:"Liste",type:"entity",domains:["todo"],placeholder:"erste Liste"},{key:"check",label:"Antippen hakt ab",type:"select",options:[[void 0,"ja (4 s zur\xFCcknehmbar)"],[!1,"nein, nur anzeigen"]]},{key:"max",label:"H\xF6chstens",type:"number",min:1,max:30,placeholder:"8"},{key:"show_completed",label:"Erledigte zeigen",type:"boolean"},{key:"size",label:"Schriftgr\xF6\xDFe (px)",type:"number",min:14,max:80,placeholder:"26"},{key:"empty_text",label:"Text ohne Eintr\xE4ge",type:"text",placeholder:"Alles erledigt"},_,O([void 0,"an \u2013 der Haken zeichnet sich"])],commute:[{key:"routes",label:"Ziele",type:"list",addLabel:"Ziel",itemLabel:e=>e.name??e.entity??"Ziel",fields:[{key:"entity",label:"Reisezeit-Sensor",type:"entity",domains:["sensor"],help:"Z. B. von Waze Travel Time (Minuten)"},{key:"name",label:"Name",type:"text",placeholder:"B\xFCro"},{key:"arrive",label:"Ankommen um",type:"text",placeholder:"08:00",help:"Dann steht dort \u201Elosfahren bis \u2026\u201C"},{key:"usual",label:"Normal (Minuten)",type:"number",min:1,help:"Ab 5 min mehr wird die Zeit rot"}]},_,O([void 0,"an \u2013 ein Auto f\xE4hrt die Strecke, bei Stau langsamer"])],radar:[{key:"zoom",label:"Zoom",type:"select",options:[[4,"Land"],[5,"Region"],[6,"Umgebung"],[void 0,"Nah"]]},{key:"map",label:"Karte",type:"select",options:[[void 0,"wie die Anzeige"],["light","Hell"],["dark","Dunkel"],["osm","Farbig"]]},{key:"map_url",label:"Eigene Karte (Adresse)",type:"text",placeholder:"https://\u2026/{z}/{x}/{y}.png",advanced:!0},{key:"frames",label:"Zeitraum",type:"select",options:[[1,"Nur aktuell"],[3,"30 Minuten"],[void 0,"1 Stunde"],[13,"2 Stunden"]]},{key:"speed",label:"Bildwechsel (ms)",type:"number",min:150,max:3e3,placeholder:"500"},{key:"latitude",label:"Breite",type:"number",step:.01,placeholder:"Zuhause"},{key:"longitude",label:"L\xE4nge",type:"number",step:.01,placeholder:"Zuhause"},_],sky:[{key:"show",label:"Zeigen",type:"select",options:[[void 0,"Sonne und Mond"],["sun","Nur Sonne"],["moon","Nur Mond"]]},{key:"latitude",label:"Breite",type:"number",step:.01,placeholder:"Zuhause"},{key:"longitude",label:"L\xE4nge",type:"number",step:.01,placeholder:"Zuhause"},_],air:[{key:"entities",label:"Sensoren",type:"list",addLabel:"Sensor",itemLabel:e=>e.name??e.entity??"Sensor",fields:[{key:"entity",label:"Sensor",type:"entity",domains:["sensor"]},{key:"name",label:"Name",type:"text"},{key:"kind",label:"Art",type:"select",options:[[void 0,"automatisch"],["pollen","Pollen"],["aqi","Luftqualit\xE4tsindex"],["pm25","Feinstaub PM2,5"],["pm10","Feinstaub PM10"],["ozone","Ozon"],["no2","Stickstoffdioxid"]]},{key:"scale",label:"Pollen-Skala",type:"select",options:[[void 0,"0\u20133 (DWD)"],[5,"0\u20135"]]}]},{key:"only_elevated",label:"Nur erh\xF6hte Werte",type:"boolean"},{key:"max",label:"H\xF6chstens",type:"number",min:1,max:15,placeholder:"8"},_],important:[{key:"max",label:"H\xF6chstens so viele Zeilen",type:"number",min:1,max:5,placeholder:"1",help:"Das Wichtigste steht vorn: Rauch und Wasser, Unwetter, offenes Fenster bei Regen, M\xFCll, Termine, fertige Ger\xE4te, Regen."},{key:"calm",label:"Wenn nichts ansteht",type:"text",placeholder:"Kachel bleibt leer"},{key:"danger",label:"Rauch, Gas, Wasser",type:"boolean",default:!0},{key:"warning",label:"Unwetter und Warnungen",type:"boolean",default:!0},{key:"window",label:"Fenster offen, und es regnet",type:"boolean",default:!0},{key:"lock",label:"Nachts nicht abgeschlossen",type:"boolean",default:!0},{key:"waste",label:"M\xFClltonnen",type:"boolean",default:!0},{key:"event",label:"N\xE4chster Termin",type:"boolean",default:!0},{key:"done",label:"Ger\xE4t ist fertig",type:"boolean",default:!0},{key:"running",label:"Ger\xE4t l\xE4uft noch",type:"boolean",default:!0},{key:"rain",label:"Regen in den n\xE4chsten Stunden",type:"boolean",default:!0},{key:"weather",label:"Wetter",type:"entity",domains:["weather"],advanced:!0,help:"Leer = automatisch"},{key:"calendars",label:"Kalender",type:"entities",domains:["calendar"],advanced:!0,help:"Leer = die ersten Kalender automatisch"},{key:"exclude",label:"Ausnehmen",type:"entities",advanced:!0,help:"Z. B. ein Feuchtesensor in der Pflanze"}],analog:[{key:"timezone",label:"Stadt",type:"select",options:[[void 0,"hier"],["Europe/London","London"],["America/New_York","New York"],["America/Los_Angeles","Los Angeles"],["America/Sao_Paulo","Sao Paulo"],["Asia/Dubai","Dubai"],["Asia/Singapore","Singapore"],["Asia/Tokyo","Tokyo"],["Australia/Sydney","Sydney"]]},{key:"face",label:"Zifferblatt",type:"select",options:[[void 0,"Schlicht"],["bahnhof","Bahnhofsuhr"],["elegant","Elegant (r\xF6mische Ziffern)"],["punkte","Punkte (modern)"]]},{key:"seconds",label:"Sekundenzeiger",type:"boolean",default:!0},{key:"numbers",label:"Ziffern",type:"select",options:[[void 0,"wie das Zifferblatt"],[!0,"an"],[!1,"aus"]]}],wordclock:[{key:"face",label:"Front",type:"select",options:[[void 0,"wie die Seite"],["black","Schwarz"],["white","Wei\xDF"],["brass","Messing"],["copper","Kupfer"],["accent","Akzentfarbe"]]},{key:"color",label:"Leuchtfarbe",type:"color",help:"Leer = passend zur Front"},{key:"font",label:"Schrift",type:"select",options:[[void 0,"Text-Schrift (schlicht)"],["display","Uhr-Schrift des Stils"]]},{key:"glow",label:"Leuchten",type:"boolean",default:!0},{key:"dots",label:"Minutenpunkte",type:"boolean",default:!0},{key:"prefix",label:"\u201EEs ist\u201C zeigen",type:"boolean",default:!0},{key:"language",label:"Sprache",type:"select",options:[[void 0,"wie die Anzeige"],["de","Deutsch"],["en","English"],["nl","Nederlands"],["fr","Fran\xE7ais"]]}],pixel:[{key:"items",label:"Infos",type:"list",addLabel:"Info",help:"Leer = Uhrzeit, Wetter und Datum",itemLabel:e=>e.text??e.entity??e.type??"Info",fields:[{key:"type",label:"Art",type:"select",options:[[void 0,"Wert einer Entit\xE4t oder Text"],["time","Uhrzeit"],["date","Datum"]]},{key:"entity",label:"Entit\xE4t",type:"entity",when:e=>!e.type},{key:"attribute",label:"Attribut",type:"text",when:e=>!e.type},{key:"text",label:"Fester Text",type:"text",when:e=>!e.type},{key:"icon",label:"Pixel-Symbol",type:"select",options:[[void 0,"automatisch"],...Object.keys(Mi).map(e=>[e,e])]},{key:"unit",label:"Einheit",type:"text",when:e=>!e.type},{key:"decimals",label:"Nachkommastellen",type:"number",min:0,max:3,when:e=>!e.type},{key:"color",label:"Textfarbe",type:"color"}]},{key:"interval",label:"Wechsel nach (s)",type:"number",min:2,max:120,placeholder:"6"},{key:"frame",label:"Schwarzes Geh\xE4use",type:"boolean",default:!0}],hometiles:[{key:"label",label:"\xDCberschrift",type:"text",placeholder:"z. B. Eingang"},{key:"entities",label:"Ger\xE4te",type:"entities",domains:["light","switch","fan","lock","cover","climate","media_player","input_boolean","sensor"],help:"Eingeschaltete erscheinen hell. Antippen schaltet Licht, Schalter und Ventilatoren um."},{key:"only_on",label:"Nur zeigen, was an oder offen ist",type:"boolean"},O([void 0,"an \u2013 das Schloss schnappt ein"])],pills:[],card:[{key:"card",label:"Lovelace-Karte (YAML)",type:"yaml",help:"Jede Karte aus dem Dashboard, z. B. type: entities \u2026"}],price:[_,Se(!1),{key:"entity",label:"Aktueller Preis",type:"entity",domains:["sensor"],help:"Optional \u2013 sonst aus dem Tibber-Verlauf."},{key:"home",label:"Tibber-Zuhause",type:"text",placeholder:"erstes"},{key:"window",label:"G\xFCnstigstes Fenster (h)",type:"number",min:1,max:6,placeholder:"2"},{key:"tomorrow",label:"Morgen anzeigen",type:"boolean",default:!0},{key:"note",label:"Fu\xDFnote",type:"text"},O([void 0,"an \u2013 eine M\xFCnze dreht sich, wenn Strom g\xFCnstig ist"])],energyflow:[_,{key:"solar",label:"Sonne (W)",type:"entity",domains:["sensor"]},{key:"grid",label:"Netz (W)",type:"entity",domains:["sensor"],help:"Positiv = Bezug, negativ = Einspeisung."},{key:"grid_invert",label:"Netz umdrehen",type:"boolean",help:"Wenn dein Z\xE4hler Einspeisung positiv meldet."},{key:"battery",label:"Akku (W)",type:"entity",domains:["sensor"],help:"Positiv = Entladen, negativ = Laden."},{key:"battery_invert",label:"Akku umdrehen",type:"boolean",help:"Wenn dein Speicher Laden positiv meldet."},{key:"battery_soc",label:"Akku-Ladestand (%)",type:"entity",domains:["sensor"]},{key:"home",label:"Haus (W)",type:"entity",domains:["sensor"],help:"Optional \u2013 sonst Sonne + Netz + Akku."},{key:"car",label:"Auto (W)",type:"entity",domains:["sensor"],help:"Optional, z. B. Wallbox."},O([void 0,"an \u2013 Module gl\xE4nzen, Punkte laufen auf den Leitungen"])],power:[_,Se(!1),{key:"consumption_first",label:"Verbrauch zuerst",type:"boolean",help:"Verbrauch links, Erzeugung rechts"},{key:"production",label:"Erzeugung (W)",type:"list",addLabel:"Quelle",itemLabel:e=>e.name??e.entity??"Quelle",fields:[{key:"name",label:"Name",type:"text"},{key:"entity",label:"Leistung",type:"entity",domains:["sensor"]}]},{key:"consumption",label:"Verbrauch",type:"object",fields:[{key:"name",label:"Name",type:"text",placeholder:"Verbrauch"},{key:"entity",label:"Leistung (W)",type:"entity",domains:["sensor"]}]},{key:"forecast",label:"Prognose heute (kWh)",type:"entity",domains:["sensor"]},{key:"forecast_remaining",label:"Prognose Rest (kWh)",type:"entity",domains:["sensor"]},{key:"extra",label:"Zusatzwert",type:"entity",domains:["sensor"]},{key:"extra_name",label:"Zusatzwert Name",type:"text"},{key:"battery_soc",label:"Hausspeicher %",type:"entity",domains:["sensor"],help:"F\xFCllt den Speicher neben dem Haus"},{key:"picture",label:"Bild",type:"select",options:[[void 0,"Haus mit Solardach, wenn Platz ist"],[!1,"Ausblenden"]],help:"Die Sonne steht, wo sie gerade steht"},O([void 0,"an \u2013 Licht f\xE4llt aufs Dach, Strom flie\xDFt ins Haus"])],car:[{key:"name",label:"Name",type:"text"},{key:"battery",label:"Akku %",type:"entity",domains:["sensor"]},{key:"range",label:"Reichweite",type:"entity",domains:["sensor"]},{key:"location",label:"Standort",type:"entity",domains:["device_tracker","person"]},{key:"charging",label:"L\xE4dt",type:"entity",domains:["binary_sensor"]},{key:"plugged",label:"Angesteckt",type:"entity",domains:["binary_sensor"]},{key:"driving",label:"F\xE4hrt",type:"entity",domains:["binary_sensor","sensor"],help:"Auch Gangwahl oder Tempo. Leer = Tempo des Standorts"},{key:"climate",label:"Klima",type:"entity",domains:["climate","binary_sensor","switch"],help:"L\xE4uft sie, steigt W\xE4rme oder K\xFChle vom Dach auf"},{key:"door",label:"T\xFCr",type:"entity",domains:["binary_sensor","cover"]},{key:"trunk",label:"Kofferraum",type:"entity",domains:["binary_sensor","cover"]},{key:"hood",label:"Motorhaube",type:"entity",domains:["binary_sensor","cover"]},{key:"charger_power",label:"Ladeleistung",type:"entity",domains:["sensor"]},{key:"time_full",label:"Voll um",type:"entity",domains:["sensor"]},{key:"lock",label:"Schloss",type:"entity",domains:["lock"]},{key:"limit",label:"Ladelimit",type:"entity",domains:["number","sensor"]},{key:"inside_temp",label:"Innentemperatur",type:"entity",domains:["sensor"]},{key:"outside_temp",label:"Au\xDFentemperatur",type:"entity",domains:["sensor"]},{key:"odometer",label:"Kilometerstand",type:"entity",domains:["sensor"]},{key:"tires",label:"Reifendruck",type:"entities",domains:["sensor"],help:"Vier Sensoren (vorne links, vorne rechts, hinten links, hinten rechts); psi wird in bar umgerechnet"},{key:"color",label:"Lackfarbe",type:"color",help:"Leer = Akzentfarbe des Stils"},{key:"image",label:"Bild",type:"text",placeholder:"/local/auto.png",help:"Dein eigenes Auto statt der Zeichnung, am sch\xF6nsten freigestellt (PNG oder WebP mit durchsichtigem Hintergrund), z. B. aus /config/www. Endet der Dateiname auf -360-8x10, ist es ein Bogen aus 8 \xD7 10 Einzelbildern und das Auto dreht sich"},{key:"image_charging",label:"Bild beim Laden",type:"text",placeholder:"/local/auto-hinten.png",when:e=>!!e.image,help:"Z. B. die Seite mit dem Ladeanschluss. Beim Rundum-Bild die Nummer des Einzelbilds. Leer = dasselbe Bild"},{key:"plug_at",label:"Ladeanschluss im Bild",type:"text",placeholder:"57, 59",when:e=>!!e.image_charging,help:"Prozent von links und von oben \u2013 dort steckt das Kabel. Leer = Kabel verschwindet hinter dem Auto"},O([void 0,"an \u2013 Akku f\xFCllt sich, Strom flie\xDFt, R\xE4der drehen"])],persons:[_,Se(!1),{key:"persons",label:"Personen",type:"list",addLabel:"Person",itemLabel:e=>e.name??e.entity??"Person",fields:[{key:"entity",label:"Person",type:"entity",domains:["person","device_tracker"]},{key:"name",label:"Name",type:"text"},{key:"location",label:"Ortsangabe",type:"entity",domains:["sensor"],help:"z. B. \u201EGeocoded Location\u201C der Companion-App"}]}],vacuum:[_,{key:"vacuums",label:"Sauger",type:"list",addLabel:"Sauger",itemLabel:e=>e.name??e.entity??"Sauger",fields:[{key:"entity",label:"Sauger oder M\xE4hroboter",type:"entity",domains:["vacuum","lawn_mower"]},{key:"name",label:"Name",type:"text"},{key:"battery",label:"Akku",type:"entity",domains:["sensor"],help:"Leer = automatisch suchen"},{key:"room",label:"Aktueller Raum",type:"entity",domains:["sensor"]},{key:"map",label:"Saugkarte",type:"entity",domains:["image","camera"],help:"Leer = Karte des Saugers automatisch"}]},{key:"maps",label:"Kleine Karten",type:"select",options:[[void 0,"Neben jedem Sauger"],[!1,"Ausblenden"]]},{key:"map",label:"Gro\xDFe Karte darunter",type:"entity",domains:["image","camera"]},O([void 0,"an \u2013 der Sauger zieht seine Bahn, in der Station schl\xE4ft er"])],waste:[_,{key:"bins",label:"Tonnen",type:"list",addLabel:"Tonne",itemLabel:e=>e.name??"Tonne",fields:[{key:"name",label:"Name",type:"text"},{key:"entity",label:"Tage bis Abholung",type:"entity",domains:["sensor"]},{key:"color",label:"Farbe",type:"color"},{key:"out",label:"Steht drau\xDFen",type:"entity",domains:["input_boolean","binary_sensor"]}]},{key:"max",label:"H\xF6chstens",type:"number",min:1,max:8,placeholder:"4"},{key:"highlight",label:"Hervorheben ab Tagen",type:"number",min:0,max:7,placeholder:"1"},O([void 0,"an \u2013 am Abend vorher rollt die Tonne an die Stra\xDFe"])],activity:[{key:"variant",label:"Darstellung",type:"select",options:[[void 0,"Eine Zeile (dezent)"],["list","Liste"]]},{key:"entities",label:"Melder",type:"autolist",autoLabel:"Alle Bewegungs-/Pr\xE4senzmelder",domains:["binary_sensor"],offValue:"auto"},{key:"exclude",label:"Ausnehmen",type:"entities",domains:["binary_sensor"]},{key:"max",label:"H\xF6chstens",type:"number",min:1,max:8,placeholder:"3"},{key:"within",label:"Zeitraum (min)",type:"number",min:5,placeholder:"120"},{..._,when:e=>e.variant==="list"}],list:[_,{key:"rows",label:"Zeilen",type:"list",addLabel:"Zeile",itemLabel:e=>e.name??e.entity??"Zeile",fields:[{key:"name",label:"Name",type:"text"},{key:"entity",label:"Entit\xE4t",type:"entity"},{key:"attribute",label:"Attribut",type:"text"},{key:"icon",label:"Icon",type:"icon"},{key:"format",label:"Bewertung",type:"select",options:[[void 0,"keine"],["aqi","Luftqualit\xE4t (AQI)"],["uv","UV-Index"],["lux","Helligkeit (Lux)"],["humidity","Luftfeuchte (Raum)"],["rain","Regen an/aus"],["onoff","An/Aus"]]},{key:"unit",label:"Einheit",type:"text"},{key:"decimals",label:"Nachkommastellen",type:"number",min:0,max:4}]},O([void 0,"an \u2013 Thermometer steigt, Tropfen perlen, T\xFCren und Fenster gehen auf"])],agenda:[_,Se(!1),{key:"calendars",label:"Kalender",type:"entities",domains:["calendar"]},{key:"days",label:"Tage voraus",type:"number",min:1,max:31,placeholder:"7"},{key:"max",label:"H\xF6chstens",type:"number",min:1,max:12,placeholder:"6"},{key:"location",label:"Ort zeigen",type:"boolean",default:!0},O([void 0,"an \u2013 die Kalenderbl\xE4tter bl\xE4ttern um"])],media:[_,{key:"entities",label:"Player",type:"entities",domains:["media_player"]},{key:"variant",label:"Darstellung",type:"select",options:[[void 0,"Kompakt"],["full","Ganze Seite mit gro\xDFem Cover"],["side","Wie beim Liedwechsel: Cover links, Text rechts"]]},{key:"show_paused",label:"Auch pausiert zeigen",type:"boolean"},O([void 0,"an \u2013 Balken tanzen, ohne Cover dreht sich eine Schallplatte"])],appliances:[_,{key:"items",label:"Ger\xE4te",type:"list",addLabel:"Ger\xE4t",itemLabel:e=>e.name??"Ger\xE4t",fields:[{key:"name",label:"Name",type:"text"},{key:"running",label:"L\xE4uft-Entit\xE4t",type:"entity"},{key:"icon",label:"Icon",type:"icon"},{key:"power",label:"Leistung",type:"entity",domains:["sensor"]},{key:"progress",label:"Fortschritt %",type:"entity",domains:["sensor"]},{key:"end",label:"Endzeit",type:"entity",domains:["sensor"]},{key:"cost",label:"Kosten",type:"entity",domains:["sensor"]},{key:"program",label:"Programm",type:"entity",domains:["sensor","select","input_select","input_text"]}]},{key:"variant",label:"Darstellung",type:"select",options:[[void 0,"Liste"],["cards","Karten mit Animation \u2013 je laufendem Ger\xE4t"]]},{key:"empty_text",label:"Text wenn nichts l\xE4uft",type:"text",placeholder:"Nichts l\xE4uft gerade"},O([void 0,"an \u2013 Trommel dreht, Wasser schwappt"])],consumers:[_,{key:"count",label:"Anzahl",type:"number",min:1,max:10,placeholder:"3"},{key:"devices",label:"Ger\xE4te",type:"list",addLabel:"Ger\xE4t",itemLabel:e=>e.name??e.entity??"Ger\xE4t",help:"Leer = die Einzelger\xE4te aus dem Energie-Dashboard von Home Assistant",fields:[{key:"entity",label:"Energiez\xE4hler (kWh)",type:"entity",domains:["sensor"]},{key:"name",label:"Name",type:"text"}],advanced:!0},{key:"exclude",label:"Ausnehmen",type:"entities",domains:["sensor"],advanced:!0}],batteries:[_,{key:"part",label:"Zeigen",type:"select",options:[[void 0,"Ger\xE4te und schwache Batterien"],["devices","Nur Ger\xE4te"],["low","Nur schwache Batterien"]]},{key:"devices",label:"Ger\xE4te (immer zeigen)",type:"list",addLabel:"Ger\xE4t",itemLabel:e=>e.name??e.entity??"Ger\xE4t",help:"Leer = automatisch alle Handys, Tablets und Uhren aus der HA-App",fields:[{key:"entity",label:"Akkustand",type:"entity",domains:["sensor"]},{key:"name",label:"Name",type:"text"}]},{key:"threshold",label:"Zubeh\xF6r zeigen unter (%)",type:"number",min:1,max:100,placeholder:"21"},{key:"max",label:"H\xF6chstens Zeilen Zubeh\xF6r",type:"number",min:1,max:12,placeholder:"5",advanced:!0},{key:"exclude",label:"Ausnehmen",type:"entities",domains:["sensor","binary_sensor"],advanced:!0},O([void 0,"an \u2013 der F\xFCllstand schwappt, fast leere pulsieren"])],covers:[_,{key:"covers",label:"Rolll\xE4den",type:"list",addLabel:"Rollladen",itemLabel:e=>e.name??e.entity??"Rollladen",fields:[{key:"entity",label:"Rollladen",type:"entity",domains:["cover"]},{key:"name",label:"Name",type:"text"},{key:"invert",label:"Richtung umkehren",type:"boolean",help:"Wenn der Antrieb offen und zu andersherum meldet"}]},{key:"only_open",label:"Nur offene listen",type:"boolean"},O([void 0,"an \u2013 der Behang f\xE4hrt mit"])],warnings:[_,{key:"variant",label:"Darstellung",type:"select",options:[[void 0,"Liste"],["full","Ausf\xFChrlich (alles zu jeder Warnung)"]],help:"Ausf\xFChrlich: Beschreibung, Empfehlung, Messwerte, Zeitraum, Absender, betroffene Gebiete \u2013 je Warnung eine Karte in ihrer Warnfarbe."},{key:"entities",label:"Warn-Sensoren",type:"entities",domains:["binary_sensor","sensor"],help:"Leer = alle aktiven Warnungen von NINA und DWD automatisch \u2013 mit \xDCberschrift, Zeitraum und Beschreibung."},{key:"calm_text",label:"Text ohne Warnung",type:"text",placeholder:"Keine Warnungen"}]},st=[[void 0,"Schrift des Stils"],..._i.map(e=>[e.id,`${e.name} \xB7 ${e.kind==="serif"?"Serife":"ohne Serife"}`])],Ka=[["auto","Automatisch \u2013 hell bei Tag, dunkel nach Sonnenuntergang"],["light","Immer hell"],["dark","Immer dunkel"]],ot=[["none","Aus"],["particles","Schwebende Partikel"],["glitter","Glitzer"],["flow","Flie\xDFender Verlauf"],["hue","Farbwechsel"],["aurora","Polarlicht"],["bokeh","Lichtschimmer"],["mist","Nebel"],["lava","Lavalampe"],["waves","Wellen"],["fire","Kaminfeuer"]],Ha=[["soft","Ruhig \u2013 wachsen, einzeichnen, hochz\xE4hlen"],["spring","Federnd \u2013 mit leichtem Nachschwingen"],["fade","Einblenden \u2013 nur sanft erscheinen"],["off","Aus"]],Ga=[["subtle","dezent \u2013 kurzer Weg"],["normal","normal"],["strong","kr\xE4ftig \u2013 voller Weg, Karten steigen weiter auf"],["stage","B\xFChne \u2013 gro\xDFer Auftritt aus der Tiefe"]],ja=[["off","aus \u2013 alle zugleich"],["soft","sanft"],["strong","deutlich"]],qn=[["live","Lebendig \u2013 leise, passend zum Stil"],["breathe","Atmen \u2013 Kacheln leuchten nach 90 Sekunden ganz langsam"],["off","Stillstehen"]],ue=e=>e.design?.chart_motion!=="off",lt=[["fade","\xDCberblenden"],["blur","Weich (Unsch\xE4rfe)"],["slide","Schieben"],["zoom","Zoom"],["cube","W\xFCrfel (3D)"],["flip","Umdrehen (3D)"],["page","Bl\xE4ttern"],["curtain","Vorhang"],["circle","Kreis aus der Mitte"],["rise","Aufsteigen (Karten nacheinander)"],["random","Zuf\xE4llig \u2013 jedes Mal anders"]],Yn=[{key:"action",label:"Aktion",type:"select",options:[[void 0,"keine"],["toggle","Ein/aus schalten"],["more_info","Details (HA-Dialog)"],["perform","Aktion/Skript ausf\xFChren"],["page","Seite zeigen"],["popup","Pop-up mit HA-Karte"],["pause","Wiedergabe anhalten/fortsetzen"],["dashboard","HA-Dashboard \xF6ffnen"]]},{key:"entity",label:"Entit\xE4t",type:"entity",when:e=>["toggle","more_info"].includes(e.action)},{key:"perform",label:"Aktion (domain.dienst)",type:"text",placeholder:"script.turn_on",suggestions:[["script.turn_on","Skript starten"],["scene.turn_on","Szene aktivieren"],["light.toggle","Licht umschalten"],["cover.toggle","Rollladen/Tor umschalten"],["media_player.media_play_pause","Wiedergabe/Pause"],["input_boolean.toggle","Helfer umschalten"]],when:e=>e.action==="perform"},{key:"entity",label:"Ziel-Entit\xE4t",type:"entity",when:e=>e.action==="perform"},{key:"data",label:"Daten (YAML, optional)",type:"yaml",when:e=>e.action==="perform"},{key:"page",label:"Seite",type:"select",options:()=>Y.pages,when:e=>e.action==="page"},{key:"title",label:"Titel",type:"text",when:e=>e.action==="popup"},{key:"card",label:"Karte (YAML)",type:"yaml",help:"z. B. type: entities, entities: [light.kueche]",when:e=>e.action==="popup"},{key:"timeout",label:"Schlie\xDFt nach (s)",type:"number",min:5,max:600,placeholder:"30",when:e=>e.action==="popup"},{key:"confirm",label:"Vorher nachfragen",type:"boolean",help:"F\xFCr Tor, T\xFCrschloss & Co.",when:e=>["toggle","perform"].includes(e.action)}],Va=[{key:"look.card",label:"Als Karte",type:"select",options:[[void 0,"automatisch (wie der Stil)"],[!0,"ja"],[!1,"nein"]],help:"Fl\xE4che, Rand und Radius des Stils. Kachel-Stile (Daheim, Wohn-App, Cockpit) zeigen Inhalte automatisch als Karte."},{key:"look.bg",label:"Kartenfarbe",type:"color",when:e=>e.look?.card!==!1},{key:"look.bg_opacity",label:"Karten-Deckkraft (%)",type:"number",min:0,max:100,step:5,placeholder:"100",when:e=>e.look?.card!==!1},{key:"look.radius",label:"Eckenradius (px)",type:"number",min:0,max:120,placeholder:"wie der Stil",when:e=>e.look?.card!==!1},{key:"look.border",label:"Rahmen",type:"select",options:[[void 0,"wie der Stil"],["none","keiner"],["line","d\xFCnne Linie"],["accent","in Akzentfarbe"]],when:e=>e.look?.card!==!1},{key:"look.glass",label:"Glas",type:"select",options:[[void 0,"wie der Stil"],[!0,"an \u2013 Hintergrund verschwimmt"],[!1,"aus"]],when:e=>e.look?.card!==!1},{key:"look.shadow",label:"Schatten",type:"select",options:[[void 0,"wie der Stil"],["none","keiner"],["soft","weich"],["strong","kr\xE4ftig"]],when:e=>e.look?.card!==!1},{key:"look.label",label:"\xDCberschrift zeigen",type:"boolean",default:!0},{key:"look.accent",label:"Akzentfarbe",type:"color"},{key:"look.ink",label:"Schriftfarbe",type:"color"},{key:"look.size",label:"Gr\xF6\xDFe (%)",type:"number",min:50,max:200,step:5,placeholder:"100"},{key:"look.opacity",label:"Deckkraft (%)",type:"number",min:10,max:100,step:5,placeholder:"100"},{key:"look.padding",label:"Innenabstand (px)",type:"number",min:0,max:80,placeholder:"0"}],Ua=[{key:"look.motion",label:"Bewegung",type:"select",options:[[void 0,"wie die Seite"],["soft","ruhig"],["spring","federnd"],["fade","nur einblenden"],["off","aus \u2013 steht still"]],help:"Wachsen, Hochz\xE4hlen, Gleiten und Erscheinen nur dieser Kachel"},{key:"look.motion_duration",label:"Dauer (s)",type:"number",min:.2,max:5,step:.1,placeholder:"wie die Seite",help:"z. B. 2.5: das Garagentor gleitet gem\xE4chlich, der Rest bleibt flott",when:e=>e.look?.motion!=="off"}],Jn=e=>[{key:`design.colors.${e}.bg`,label:"Hintergrund",type:"color"},{key:`design.colors.${e}.ink`,label:"Schrift",type:"color"},{key:`design.colors.${e}.accent`,label:"Akzent",type:"color"},{key:`design.colors.${e}.card`,label:"Karten",type:"color"},{key:`design.colors.${e}.card_opacity`,label:"Karten-Deckkraft (%)",type:"number",min:0,max:100,placeholder:"100"},{key:`design.colors.${e}.good`,label:"Gut (gr\xFCn)",type:"color"},{key:`design.colors.${e}.alert`,label:"Warnung (rot)",type:"color"},{key:`design.colors.${e}.cold`,label:"K\xFChl (blau)",type:"color"}],Za=[[void 0,"wie der Stil"],["solid","gef\xFCllt"],["glass","Glas"],["outline","nur Umriss"],["none","ohne Fl\xE4che"]],qa=[{key:"design.radius",label:"Eckenradius der Karten (px)",type:"number",min:0,max:80,placeholder:"wie Stil"},{key:"design.card_style",label:"Karten",type:"select",options:Za},{key:"design.gap",label:"Abstand der Kacheln (px)",type:"number",min:0,max:64,placeholder:"16"},{key:"design.css",label:"Eigenes CSS (alle Displays)",type:"textarea",placeholder:":host { --af-accent: #e0a060 }",help:"F\xFCr Fortgeschrittene: gilt im Display; Farben und Abst\xE4nde \xFCber --af-\u2026-Variablen."}],Ya=[{key:"tap_action",label:"Beim Antippen",type:"object",fields:Yn},{key:"hold_action",label:"Beim langen Dr\xFCcken",type:"object",fields:Yn}],Qa=[{key:"align",label:"Waagerecht",type:"select",options:[[void 0,"links"],["center","mittig"],["end","rechts"]]},{key:"valign",label:"Senkrecht",type:"select",options:[[void 0,"oben"],["center","mittig"],["end","unten"]]},{key:"typeface",label:"Schrift",type:"select",options:[[void 0,"wie das Display"],...st.slice(1)]}],Ja=[{key:"name",label:"Name",type:"text"},{key:"duration",label:"Dauer (s)",type:"number",min:3},{key:"background.type",label:"Hintergrund",type:"select",options:[["none","Stil-Farbe"],["photo","Foto"],["camera","Kamera / Webcam"],["color","Eigene Farbe"],["music","Musik-Cover (unscharf, wie beim Liedwechsel)"]]},{key:"background.color",label:"Farbe",type:"color",when:e=>e.background?.type==="color"},{key:"background.entity",label:"Kamera",type:"entity",domains:["camera"],when:e=>e.background?.type==="camera"&&!e.background?.url},{key:"background.url",label:"\u2026 oder Webcam-Link",type:"text",placeholder:"https://\u2026",suggestions:Lt,when:e=>e.background?.type==="camera"},{key:"background.refresh",label:"Bild neu laden (s)",type:"number",min:0,placeholder:"20",help:"0 = Livebild",when:e=>e.background?.type==="camera"},{key:"background.name",label:"Ortsname",type:"text",help:"Klein unten rechts, z. B. \u201ECuxhaven\u201C",when:e=>e.background?.type==="camera"&&!e.background?.sources?.length},{key:"background.sources",label:"Mehrere Webcams im Wechsel",type:"list",addLabel:"Webcam hinzuf\xFCgen",help:"Bei jedem Erscheinen der Seite die n\xE4chste \u2013 ersetzt Kamera und Link oben",itemLabel:e=>e.name||e.url||"Webcam",newItem:()=>({}),when:e=>e.background?.type==="camera",fields:[{key:"url",label:"Webcam-Link",type:"text",placeholder:"https://\u2026 (Bild, MJPEG, .m3u8 oder YouTube)",suggestions:Lt},{key:"name",label:"Ortsname",type:"text"},{key:"refresh",label:"Bild neu laden (s)",type:"number",min:0,placeholder:"wie oben"}]},{key:"background.shade",label:"Abdunkeln",type:"select",options:[[void 0,"normal \u2013 Text gut lesbar"],["light","leicht"],["strong","kr\xE4ftig"],["none","aus \u2013 Originalbild"]],help:"Dunkler Verlauf unten links, damit Uhr und Text auf hellen Bildern lesbar bleiben.",when:e=>e.background?.type==="photo"||e.background?.type==="camera"},{key:"background.smart_place",label:"Infos dort, wo das Foto ruhig ist",type:"boolean",help:"Uhr, Datum und Co. r\xFCcken bei jedem Foto gemeinsam in die ruhigste Ecke (z. B. Himmel statt Gesicht); der dunkle Verlauf geht mit. Nur, wenn die Kacheln h\xF6chstens die halbe Fl\xE4che belegen.",when:e=>e.background?.type==="photo"},{key:"background.weather_art",label:"Wetter im Hintergrund",type:"select",options:[[void 0,"aus"],["large","gro\xDF, rechts"],["full","\xFCber die ganze Seite"]],help:"Das bewegte Wetterbild (Regen, Blitz, Schnee, Wind \u2026) riesig und dezent hinter den Kacheln \u2013 vom Wetter der Wetter-Kachel dieser Seite. Bei still, E-Ink und \u201Eweniger Bewegung\u201C ruhig.",when:e=>e.background?.type!=="photo"&&e.background?.type!=="camera"&&e.background?.type!=="music"},{key:"background.fx",label:"Lebendigkeit",type:"select",options:[[void 0,"aus"],["light","wanderndes Licht"],["bokeh","schwebende Lichter"],["breathe","sanftes Atmen"]],help:"Ganz langsame Bewegung \xFCber dem Foto \u2013 zus\xE4tzlich zum Zoomen und Schwenken. Nie bei still, E-Ink und \u201Eweniger Bewegung\u201C.",when:e=>e.background?.type==="photo"},{key:"background.original",label:"Originalfarben",type:"boolean",help:"Das Foto wird nicht eingef\xE4rbt: keine T\xF6nung in Stilfarben, kein Abdunkeln und kein warmer Schleier am Abend.",when:e=>e.background?.type==="photo"},{key:"palette",label:"Helligkeit",type:"select",options:[["normal","normal"],["night","gedimmt (wie nachts)"]]},{key:"tickers",label:"Laufb\xE4nder auf dieser Seite",type:"select",options:[[void 0,"wie eingestellt"],["no_news","ohne Nachrichten-Laufband"],["no_home","ohne Laufband f\xFCr Zuhause"],["none","keine Laufb\xE4nder"]],help:"Z. B. f\xFCr Videos oder Fotos, bei denen die B\xE4nder unten st\xF6ren."},{key:"distance",label:"Aus der Ferne",type:"select",options:[[void 0,"automatisch"],["far","eine gro\xDFe Hauptaussage, Kacheln erst beim Antippen"],["near","immer alle Kacheln"]],help:"Wetter, W\xE4sche, Tagesvorschau und Energie-Bilanz sagen von weitem einen gro\xDFen Satz. Antippen zeigt 45 Sekunden lang alle Kacheln, noch einmal Antippen \xF6ffnet das Dashboard. Automatisch: nur, wenn sonst nichts Wichtiges auf der Seite steht."},{key:"show_if",label:"Nur anzeigen wenn \u2026",type:"conditions"},{key:"boost_if",label:"\xD6fter zeigen, solange \u2026",type:"conditions",help:"Z. B. Waschmaschine l\xE4uft oder jemand ist im Raum: die Seite kommt dann nach jeder anderen wieder."},{key:"kids",label:"F\xFCr Kinder",type:"boolean",help:"Im Kinder-Modus laufen nur Seiten mit diesem Haken. Den Kinder-Modus schaltest du im Men\xFC des Displays (lange dr\xFCcken) oder mit dem Schalter \u201EKinder-Modus\u201C in HA."},{key:"private",label:"Privat",type:"boolean",help:"Im G\xE4ste-Modus nicht zeigen \u2013 z. B. Kameras oder wer wo ist. Den G\xE4ste-Modus schaltest du im Men\xFC des Displays (lange dr\xFCcken) oder mit dem Schalter \u201EG\xE4ste-Modus\u201C in HA."},{key:"css",label:"Eigenes CSS (nur diese Seite)",type:"textarea",placeholder:'.cell[data-widget="uhr"] { filter: drop-shadow(0 4px 20px #0008) }',help:'F\xFCr Fortgeschrittene: gilt innerhalb der Seite; Kacheln sind \xFCber .cell[data-widget="id"] erreichbar.'}],Xa=[{key:"transition.type",label:"Seitenwechsel",type:"select",options:[[void 0,"wie das Display"],...lt]},{key:"transition.duration",label:"Dauer des Wechsels (s)",type:"number",min:.2,max:10,step:.1,placeholder:"wie das Display"},{key:"motion.style",label:"Zahlen und Diagramme",type:"select",options:[[void 0,"wie das Display"],...Ha]},{key:"motion.idle",label:"Solange die Seite steht",type:"select",options:[[void 0,"wie das Display"],...qn]},{key:"motion.duration",label:"Dauer der Bewegung (s)",type:"number",min:.2,max:5,step:.1,placeholder:"wie das Display",advanced:!0},{key:"motion.strength",label:"Deutlichkeit",type:"select",options:[[void 0,"wie das Display"],...Ga],advanced:!0},{key:"motion.stagger",label:"Karten nacheinander",type:"select",options:[[void 0,"wie das Display"],...ja],advanced:!0},{key:"background.ambient",label:"Atmosph\xE4re",type:"select",options:[[void 0,"wie das Display"],...ot],when:e=>e.palette!=="night"}],Gt=[["fade","sanft einblenden"],["soft","weich (aus der Unsch\xE4rfe)"],["rise","von unten aufsteigen"],["zoom","aus der Mitte wachsen"],["quick","flott (kurz und schnell)"],["none","sofort, ohne Animation"]],jt=[{key:"design.moments.stack",label:"Mehrere Hinweise gleichzeitig",type:"select",options:[[void 0,"stapeln \u2013 eine Karte, darunter die anderen"],[!1,"nur den neuesten zeigen"]],help:"Kommen etwa Waschmaschine und Paket kurz nacheinander, bleibt eine Karte stehen und listet die \xFCbrigen auf, statt sie zu verdr\xE4ngen."},{key:"design.moments.enter",label:"Momente erscheinen",type:"select",options:[[void 0,"wie der Stil"],...Gt],help:"\u201EWie der Stil\u201C: jeder Stil auf seine Art \u2013 Fallblatt klappt herunter, R\xF6hre glimmt auf, Glas wird scharf, Papier taucht aus der Tinte auf."},{key:"design.moments.duration",label:"Erscheinen (s)",type:"number",min:.2,max:8,step:.1,placeholder:"wie der Stil",when:e=>e.design?.moments?.enter!=="none"&&e.design?.moments?.enter!=="quick"},{key:"design.moments.evening",label:"\u201ESp\xE4ter erinnern\u201C: heute Abend um",type:"text",placeholder:"18:00",help:"Ist es schon sp\xE4ter, hei\xDFt der Knopf \u201Emorgen fr\xFCh\u201C."},{key:"design.moments.morning",label:"\u2026 morgen fr\xFCh um",type:"text",placeholder:"07:00"},{key:"design.moments.exit",label:"Ausklingen (s)",type:"number",min:.2,max:8,step:.1,placeholder:"0.4",help:"So lange blendet ein Moment beim Schlie\xDFen aus"}],es=[{key:"enter",label:"Erscheinen",type:"select",options:[[void 0,"wie alle Momente"],...Gt]},{key:"enter_duration",label:"Erscheinen (s)",type:"number",min:.2,max:8,step:.1,placeholder:"wie alle Momente",when:e=>e.enter!=="none",advanced:!0},{key:"exit_duration",label:"Ausklingen (s)",type:"number",min:.2,max:8,step:.1,placeholder:"wie alle Momente",advanced:!0}],Gl=[{id:"alarm",name:"Vollbild (Klingel, Alarm)",short:"Vollbild",icon:"bell"},{id:"live",name:"Bild-im-Bild (Bewegung)",short:"Bild-im-Bild",icon:"cam"},{id:"info",name:"Hinweis + Erinnerung (Ger\xE4te)",short:"Hinweis",icon:"info"},{id:"page",name:"Seite zeigen (z. B. bei Bewegung)",short:"Seite",icon:"page"},{id:"media",name:"Musik-Cover (bei Liedwechsel)",short:"Musik-Cover",icon:"music"},{id:"effect",name:"Anlass (Konfetti, Feuerwerk, Herzen \u2026)",short:"Anlass",icon:"sparkle"},{id:"control",name:"Taste (bl\xE4ttern, anhalten, Seite holen)",short:"Taste",icon:"forward"}],jl=["at_night","sound","sound_repeat","sound_interval","volume","quiet.after","quiet.before","quiet_action"],Ke=e=>e.kind==="media"&&e.style!=="fullscreen",Vl=[[void 0,"unten rechts"],["bottom-left","unten links"],["top-right","oben rechts"],["top-left","oben links"]],at=e=>["alarm","live","info"].includes(e.kind),I=(...e)=>a=>e.includes(a.kind),ts=[{key:"target",label:"Auf mehreren Displays",type:"select",options:[[void 0,"\xFCberall gleichzeitig"],["present","nur wo gerade jemand ist"],["wave","nacheinander durchs Haus"]],help:"\u201ENur wo jemand ist\u201C fragt die Anwesenheit der Displays (Technik \u2192 Anwesenheit und Helligkeit). Ist nirgends jemand, erscheint es \xFCberall. \u201ENacheinander\u201C folgt der Reihenfolge der Displays."},{key:"wave_delay",label:"Abstand zwischen den Displays (s)",type:"number",min:1,max:30,placeholder:"6",when:e=>e.target==="wave",help:"H\xF6chstens 55 s insgesamt \u2013 danach erscheinen die \xFCbrigen gleichzeitig."}],dt=e=>Ul(e).map(a=>jl.includes(a.key)?{...a,when:t=>t.kind!=="control"&&(a.when?.(t)??!0)}:a),Ul=e=>[{key:"name",label:"Name",type:"text"},{key:"enabled",label:"Aktiv",type:"boolean",default:!0},{key:"kind",label:"Darstellung",type:"select",options:Gl.map(a=>[a.id,a.name])},{key:"entity",label:"Ausl\xF6ser",type:"entity",when:a=>a.kind!=="media"},{key:"entities",label:"Weitere Ausl\xF6ser",type:"entities",when:I("page"),help:"z. B. mehrere Bewegungsmelder \u2013 einer gen\xFCgt"},{key:"entities",label:"Player",type:"entities",domains:["media_player"],when:I("media"),help:"Gruppen zeigen jedes Lied nur einmal"},{key:"from",label:"Nur wenn es vorher so stand",type:"text",placeholder:"beliebig",advanced:!0,when:a=>a.kind!=="media"},{key:"to",label:"Meldet sich bei",type:"text",placeholder:"on",suggestions:[["on","an, offen oder erkannt"],["off","aus, zu oder vorbei"],["*","jede \xC4nderung (Klingel, Tasten)"]],help:"Leer = wenn es an geht. Ein Stern (*) hei\xDFt: bei jeder \xC4nderung.",when:a=>a.kind!=="media"},{key:"event_types",label:"Nur diese Ereignistypen",type:"multi",options:(a,t)=>(t?.states[a.entity]?.attributes.event_types??[]).map(n=>[n,n]),help:"Keiner gew\xE4hlt = alle",when:a=>a.to==="*"&&String(a.entity??"").startsWith("event.")},{key:"action",label:"Aktion",type:"select",options:[[void 0,"n\xE4chste Seite"],["prev","vorherige Seite"],["pause","anhalten / weiter"],["page","zu einer Seite springen"]],when:I("control"),help:"Z. B. ein Drehrad oder Wandtaster (Meldet sich bei: *) \u2013 je Aktion ein eigener Moment mit \u201ENur diese Ereignistypen\u201C."},{key:"page",label:"Seite",type:"select",options:[[void 0,"\u2013 w\xE4hlen \u2013"],...e.pages.map(a=>[a.id,a.name])],when:a=>a.kind==="page"||a.kind==="control"&&a.action==="page"},{key:"style",label:"Cover",type:"select",options:[[void 0,"Karte unten rechts (kurz beim Liedwechsel)"],["fullscreen","Vollbild (kurz beim Liedwechsel)"],["mini","Mini-Karte \u2013 bleibt, solange etwas l\xE4uft"]],when:I("media")},{key:"mini_duration",label:"Ausblenden nach (s)",type:"number",min:5,placeholder:"dauerhaft",when:a=>a.kind==="media"&&a.style==="mini",help:"Je Titel: nach so vielen Sekunden ausblenden, beim n\xE4chsten Titel wieder zeigen. Leer = solange etwas l\xE4uft."},{key:"mini_paused",label:"Nach Pause noch (s)",type:"number",min:0,placeholder:"120",when:a=>a.kind==="media"&&a.style==="mini",help:"0 = bei Pause sofort ausblenden"},{key:"mini_position",label:"Ecke",type:"select",options:[[void 0,"unten rechts"],["bottom-left","unten links"],["top-right","oben rechts"],["top-left","oben links"]],when:Ke},{key:"mini_size",label:"Gr\xF6\xDFe",type:"select",options:[["small","klein"],[void 0,"normal"],["large","gro\xDF"]],when:Ke},{key:"mini_cover",label:"Cover zeigen",type:"boolean",default:!0,when:Ke},{key:"mini_progress",label:"Fortschritt zeigen",type:"boolean",default:!0,when:Ke},{key:"mini_background",label:"Hintergrund",type:"select",options:[[void 0,"Karte"],["none","ohne (nur Text und Cover)"]],when:Ke},{key:"mini_layout",label:"Form",type:"select",options:[[void 0,"Karte \u2013 Cover links, Text rechts"],["bar","Leiste \xFCber die ganze Breite"],["cover","Gro\xDFes Cover, Text darunter"],["pill","Mini \u2013 eine Zeile mit rundem Cover"]],when:Ke},{key:"mini_full",label:"Zus\xE4tzlich Vollbild beim Liedwechsel",type:"boolean",when:a=>a.kind==="media"&&a.style==="mini",help:"Bei jedem neuen Lied kurz das Cover \xFCber den ganzen Bildschirm, danach wieder die gew\xE4hlte Form"},{key:"interval",label:"Zwischendurch alle (min)",type:"number",min:0,when:a=>a.kind==="media"&&(a.style!=="mini"||!!a.mini_full),help:"W\xE4hrend der Wiedergabe erneut zeigen; leer oder 0 = nur beim Liedwechsel"},{key:"camera",label:"Kamera",type:"entity",domains:["camera"],when:I("alarm","live")},{key:"camera_hd",label:"Kamera in gro\xDF",type:"entity",domains:["camera"],when:a=>I("alarm","live")(a)&&!!a.camera,help:"Leer = wie oben. Tipp: oben den Stream in Standardaufl\xF6sung, hier den in Hochaufl\xF6sung \u2013 das Bild startet schneller. Bei der Klingel erscheint daf\xFCr ein HD-Knopf."},{key:"kids",label:"Auch im Kinder-Modus",type:"select",options:[[void 0,"Standard (Kamera-Momente nicht)"],[!0,"ja"],[!1,"nein"]]},{key:"reply_select",label:"Schnellantworten",type:"entity",domains:"select input_select".split(" "),when:I("alarm"),help:"Jede Option wird ein Knopf im Klingel-Bild \u2013 z. B. Reolink \u201ESchnellantwort-Nachricht abspielen\u201C (Nachrichten in der Reolink-App aufnehmen)."},{key:"answers",label:"Kn\xF6pfe an der T\xFCr",type:"list",when:I("alarm"),addLabel:"Knopf hinzuf\xFCgen",itemLabel:a=>a.name||a.perform||a.entity||r("Knopf"),newItem:()=>({action:"toggle"}),fields:[{key:"name",label:"Name",type:"text",placeholder:"z. B. T\xFCr \xF6ffnen"},{key:"icon",label:"Symbol",type:"text",placeholder:"mdi:door-open"},...Yn],help:"Erscheinen unten im Klingel-Bild. Antippen f\xFChrt die Aktion aus und h\xE4lt das Bild offen. F\xFCr den T\xFCr\xF6ffner \u201EVorher nachfragen\u201C einschalten."},{key:"effect",label:"Animation",type:"select",options:[[void 0,"Konfetti"],["fireworks","Feuerwerk"],["hearts","Herzen"],["glitter","Glitzer"]],when:I("effect"),help:"Z. B. Ausl\xF6ser calendar.geburtstage (zu \u201Eon\u201C) f\xFCr Konfetti am Geburtstag"},{key:"title",label:"Titel",type:"text",when:a=>at(a)||a.kind==="effect",placeholder:"z. B. Alles Gute!"},{key:"where",label:"Ort / Zusatz",type:"text",when:a=>at(a)||a.kind==="effect"},{key:"duration",label:"Dauer (s)",type:"number",min:3,placeholder:"30",when:I("effect")},{key:"where",label:"Raum",type:"text",when:I("media"),placeholder:"Name des Players"},{key:"icon",label:"Icon",type:"icon",when:at},{key:"text",label:"Text aus Entit\xE4t",type:"entity",when:at,help:"z. B. KI-Beschreibung oder Warn-\xDCberschrift"},{key:"text_attribute",label:"\u2026 aus Attribut",type:"text",when:a=>at(a)&&!!a.text},{key:"cost",label:"Kosten-Sensor",type:"entity",domains:["sensor"],when:I("info")},{key:"reminder",label:"Erinnerung oben rechts",type:"select",options:[[void 0,"bleibt, bis man sie antippt"],["off","keine Erinnerung"],[15,"15 Minuten"],[30,"30 Minuten"],[60,"1 Stunde"],[120,"2 Stunden"],[240,"4 Stunden"],[480,"8 Stunden"],[1440,"1 Tag"]],when:I("info"),help:"Nach dem Hinweis bleibt eine kleine Erinnerung oben rechts \u2013 dauerhaft, eine Weile oder gar nicht."},{key:"chip",label:"Erinnerungstext",type:"text",when:a=>a.kind==="info"&&a.reminder!=="off"},{key:"later",label:"\u201ESp\xE4ter erinnern\u201C anbieten",type:"boolean",default:!0,when:I("info"),help:"Kn\xF6pfe am Hinweis: in 10 Minuten, in einer Stunde, heute Abend \u2013 der Hinweis kommt dann auf diesem Display wieder."},{key:"reminder_clear",label:"Weg, wenn das Ger\xE4t wieder startet",type:"boolean",default:!0,when:a=>a.kind==="info"&&a.reminder!=="off"&&!!a.from,help:"Z. B. die Waschmaschine l\xE4uft wieder an \u2013 dann ist die alte Erinnerung erledigt."},{key:"duration",label:"Dauer (s)",type:"number",min:3,placeholder:"30",when:I("live")},{key:"open_full",label:"Gleich im Vollbild",type:"boolean",when:I("live"),help:"Statt klein in der Ecke sofort die ganze Fl\xE4che"},{key:"both_full",label:"Zwei Kameras gleichzeitig: Vollbild",type:"boolean",when:a=>a.kind==="live"&&!a.open_full,help:"Melden zwei Kameras zugleich Bewegung, beide Streams bildschirmf\xFCllend nebeneinander"},{key:"pip_tap",label:"Antippen",type:"select",options:[[void 0,"Kamera im Vollbild"],["close","schlie\xDFen"]],when:a=>a.kind==="live"&&!a.open_full},{key:"full_duration",label:"Vollbild endet nach (s)",type:"number",min:0,placeholder:"erst beim Schlie\xDFen",when:I("live"),help:"Leer oder 0 = l\xE4uft, bis man sie antippt. Danach zur\xFCck zu Ambiframe."},{key:"pip_position",label:"Ecke",type:"select",options:Vl,when:a=>a.kind==="live"&&!a.open_full},{key:"pip_size",label:"Gr\xF6\xDFe",type:"select",options:[["small","klein"],[void 0,"normal"],["large","gro\xDF"]],when:a=>a.kind==="live"&&!a.open_full},{key:"pip_layout",label:"Form",type:"select",options:[[void 0,"Bild mit Text darunter"],["video","nur Bild, Titel darauf"]],when:a=>a.kind==="live"&&!a.open_full},{key:"pip_snooze",label:"Kn\xF6pfe \u201Eausblenden\u201C",type:"boolean",default:!0,when:I("live")},{key:"info_layout",label:"Form",type:"select",options:[[void 0,"Karte"],["headline","Schlagzeile (Titel gro\xDF \xFCber die ganze Seite)"]],when:I("info"),help:"Schlagzeile: Titel riesig, Zeile darunter klein, die Seite dahinter abgedunkelt und unscharf."},{key:"duration",label:"Dauer (s)",type:"number",min:3,placeholder:"60",when:I("info")},{key:"duration",label:"Dauer (s)",type:"number",min:3,placeholder:"12 / Vollbild 15",when:I("media")},{key:"duration",label:"Mindestens (s)",type:"number",min:3,placeholder:"60",when:I("page"),help:"Ab dem letzten Ausl\xF6sen; solange ein Melder an ist, bleibt die Seite ohnehin."},{key:"max",label:"H\xF6chstens (s)",type:"number",min:3,when:I("alarm")},{key:"max",label:"H\xF6chstens (s)",type:"number",min:3,placeholder:"600",when:I("page"),help:"Obergrenze, auch wenn ein Melder dauerhaft an bleibt."},{key:"hold_after",label:"Nachlauf (s)",type:"number",min:0,when:I("alarm","page"),help:"So lange bleibt die Anzeige, nachdem der Ausl\xF6ser wieder aus ist."},{key:"cooldown",label:"Abklingzeit (s)",type:"number",min:0,when:I("live"),help:"Danach erst wieder zeigen \u2013 gegen Dauerfeuer."},{key:"cooldown",label:"Abklingzeit (s)",type:"number",min:0,when:I("page"),help:"Nach dem Ende so lange nicht erneut zeigen."},{key:"at_night",label:"Auch nachts",type:"boolean"},{key:"sound",label:"Ton",type:"text",placeholder:"kein Ton",suggestions:[...(e.sounds??[]).map(a=>[a.id,`${a.name} \xB7 ${r("eigener Ton")}`]),...Ye],help:"Klick ins Feld f\xFCr eigene und mitgelieferte T\xF6ne \u2013 oder ein Link (/local/ton.mp3, media-source://media_source/local/ton.mp3). Eigene T\xF6ne legst du im Studio unter den Momenten bei \u201EEigene T\xF6ne\u201C an.",when:a=>a.kind!=="media"},{key:"sound_repeat",label:"Wiederholen",type:"select",options:[[void 0,"einmal (der Ton \u201EAlarm\u201C beim Vollbild bis angetippt)"],["once","einmal"],[2,"2 \xD7"],[3,"3 \xD7"],[5,"5 \xD7"],[10,"10 \xD7"],["loop","bis angetippt bzw. geschlossen (h\xF6chstens 2 min)"]],when:a=>!!a.sound&&a.kind!=="media"},{key:"sound_interval",label:"Abstand (s)",type:"number",min:1,max:60,step:.5,placeholder:"4",when:a=>!!a.sound&&a.kind!=="media"&&!!a.sound_repeat&&a.sound_repeat!=="once"},{key:"volume",label:"Lautst\xE4rke (%)",type:"number",min:5,max:100,placeholder:"70",when:a=>!!a.sound&&a.kind!=="media",help:"Nur im Browser \u2013 Fully nutzt die Medienlautst\xE4rke des Tablets."},{key:"quiet.after",label:"Ruhezeit ab",type:"text",placeholder:"22:00",help:"Nur f\xFCr diesen Moment \u2013 zus\xE4tzlich zur Ruhezeit des Displays (Technik \u2192 T\xF6ne)."},{key:"quiet.before",label:"Ruhezeit bis",type:"text",placeholder:"07:00"},{key:"quiet_action",label:"In der Ruhezeit",type:"select",options:[[void 0,"ohne Ton zeigen"],["skip","gar nicht zeigen"]],when:a=>!!(a.quiet?.after||a.quiet?.before)},{key:"only_home",label:"Nur wenn jemand zu Hause ist",type:"boolean",help:"Mindestens eine Person (person.*) ist \u201Ehome\u201C."},...ts,{key:"show_if",label:"Nur wenn au\xDFerdem \u2026",type:"conditions"},{key:"history",label:"In den Mitteilungen",type:"boolean",default:!0,help:"Aus f\xFCr h\xE4ufige Meldungen wie Bewegung. Wiederholungen innerhalb von 15 Minuten sind ohnehin eine Zeile."}],ge=e=>[{key:"name",label:"Name",type:"text"},{key:"theme",label:"Stil",type:"select",options:[[void 0,"wie alle Displays"],..._t.map(a=>[a.id,a.name])]},{key:"mode",label:"Hell/Dunkel",type:"select",options:[[void 0,"wie alle Displays"],...Ka]},{key:"orientation",label:"Ausrichtung",type:"select",options:[[void 0,"Automatisch (nach Ger\xE4t, auch beim Drehen)"],["landscape","Immer quer"],["portrait","Immer hoch"]]},{key:"transition.type",label:"\xDCbergang",type:"select",options:[[void 0,"wie alle Displays"],...lt],advanced:!0},{key:"transition.duration",label:"\xDCbergang (s)",type:"number",min:.2,max:10,step:.1,placeholder:"wie alle Displays",advanced:!0},{key:"night.entity",label:"Nacht, wenn an",type:"entity",domains:["input_boolean","binary_sensor","switch","schedule"]},{key:"night.page",label:"Nachtseite",type:"select",options:[[void 0,"eingebaut"],...e.pages.map(a=>[a.id,a.name])]},{key:"night.tone",label:"Nachtfarbe",type:"select",options:[[void 0,"Bernstein"],["red","tiefes Rot (wie \u201ENachtwache\u201C)"]],help:"Farbe gedimmter Seiten in der Nacht. Rot blendet am wenigsten."},{key:"control.enabled",label:"Bedienmodus",type:"boolean",default:!0},{key:"nav",label:"Pfeile zum Bl\xE4ttern",type:"boolean",default:!0,help:"Dezent unten links und rechts: vorherige und n\xE4chste Seite, ohne Ambiframe zu verlassen",when:a=>a.control?.enabled!==!1},{key:"control.mode",label:"Bedienung",type:"select",options:[[void 0,"Dashboard \xFCber Ambiframe (Antippen)"],["screensaver","Dashboard in Fully, Ambiframe als Bildschirmschoner"]],help:"Bildschirmschoner: Fully zeigt das Dashboard, nach der Wartezeit ohne Ber\xFChrung erscheint Ambiframe. Klingel und Kamera holen Ambiframe sofort nach vorn. Fully wird automatisch umgestellt. Mit Hemma: dort den eigenen Bildschirmschoner ausschalten, sonst laufen zwei.",when:a=>a.control?.enabled!==!1},{key:"control.dashboard",label:"Dashboard",type:"select",options:a=>Qn(a.control?.dashboard),help:"Erscheint beim Antippen des Displays.",when:a=>a.control?.enabled!==!1},{key:"control.dashboard",label:"Eigene Adresse",type:"text",placeholder:"/lovelace/kueche",help:"Statt der Auswahl oben, z. B. eine bestimmte Ansicht eines Dashboards.",advanced:!0,when:a=>a.control?.enabled!==!1},{key:"control.idle",label:"Zur\xFCck nach (s)",type:"number",min:10,help:"Ohne Ber\xFChrung so lange, bis Ambiframe wieder erscheint",when:a=>a.control?.enabled!==!1},{key:"pause_minutes",label:"Pause endet nach (min)",type:"number",min:0,placeholder:"60",help:"F\xFCr den Schalter \u201EPause\u201C in HA; 0 = nie"},{key:"watchdog.button",label:"Neustart-Taste",type:"entity",domains:["button","input_button"],help:"Wird gedr\xFCckt, wenn sich das Display nicht mehr meldet \u2013 z. B. Fully \u201EStart-URL laden\u201C."},{key:"watchdog.after",label:"Neustart nach (s)",type:"number",min:60,placeholder:"120",help:"So lange ohne Lebenszeichen, dann wird die Neustart-Taste gedr\xFCckt.",when:a=>!!a.watchdog?.button},{key:"watchdog.notify",label:"Melden, wenn offline (Minuten)",type:"number",min:0,max:1440,placeholder:"aus",help:"Benachrichtigung in Home Assistant, wenn sich das Display so lange nicht meldet \u2013 verschwindet von selbst, sobald es wieder da ist. Ausgeschalteter Bildschirm z\xE4hlt nicht."},{key:"self_heal.enabled",label:"Selbstheilung",type:"boolean",default:!0,help:"Das Display l\xE4dt sich selbst neu, wenn etwas h\xE4ngt \u2013 nur wenn Home Assistant erreichbar ist, h\xF6chstens 3-mal in 30 Minuten. Jede Ma\xDFnahme steht unter \u201EZustand\u201C."},{key:"self_heal.offline",label:"Neu laden nach Verbindungsverlust (min)",type:"number",min:0,max:1440,placeholder:"5",help:"0 = nie",when:a=>a.self_heal?.enabled!==!1},{key:"self_heal.memory",label:"Neu laden, wenn der Speicher fast voll ist",type:"boolean",default:!0,when:a=>a.self_heal?.enabled!==!1},{key:"self_heal.nightly",label:"N\xE4chtlicher Neustart um",type:"text",placeholder:"aus, z. B. 03:30",help:"H\xE4lt \xE4ltere Tablets frisch. Uhrzeit als HH:MM, leer = aus.",when:a=>a.self_heal?.enabled!==!1},{key:"screen_off.away",label:"Bildschirm aus, wenn alle weg sind",type:"entities",domains:["person"],help:"Sind alle gew\xE4hlten Personen unterwegs, geht der Bildschirm aus (mit Fully) \u2013 Klingel und andere Momente wecken ihn trotzdem. Leer = immer an."},{key:"oled",label:"OLED-Schutz",type:"boolean",help:"F\xFCr OLED-Bildschirme: Die Anzeige wandert alle paar Minuten unmerklich um wenige Pixel, damit nichts einbrennt. Am besten zusammen mit \u201Edunkel\u201C."},{key:"reminders",label:"Erinnerungen oben rechts",type:"boolean",default:!0,help:"Z. B. \u201EW\xE4sche fertig\u201C nach einem Hinweis"},{key:"reminders_stack",label:"Stapeln ab",type:"select",options:[[void 0,"3 Erinnerungen"],[2,"2 Erinnerungen"],[4,"4 Erinnerungen"],[5,"5 Erinnerungen"],[0,"nie stapeln"]],when:a=>a.reminders!==!1,help:"Wie Mitteilungen bei iOS: ein Stapel mit Zahl, Antippen klappt ihn auf."},{key:"history",label:"Mitteilungszentrale",type:"boolean",default:!0,help:"Verlauf der Ereignisse \u2013 im Schnellmen\xFC (lange dr\xFCcken) unter \u201EMitteilungen\u201C."},{key:"history_badge",label:"Glocke f\xFCr neue Mitteilungen",type:"boolean",default:!0,help:"Mit der Zahl der neuen: bis angesehen oder weggetippt, h\xF6chstens sechs Stunden. Nachts verborgen.",when:a=>a.history!==!1},{key:"history_badge_pos",label:"Ecke der Glocke",type:"select",options:[[void 0,"oben links"],["top-right","oben rechts"],["bottom-left","unten links"],["bottom-right","unten rechts"]],when:a=>a.history!==!1&&a.history_badge!==!1},{key:"history_hours",label:"Verlauf reicht zur\xFCck",type:"select",options:[[6,"6 Stunden"],[12,"12 Stunden"],[void 0,"24 Stunden"],[48,"2 Tage"],[168,"1 Woche"]],when:a=>a.history!==!1},{key:"ticker",label:"Nachrichten-Laufband",type:"select",options:[[void 0,"automatisch (aus beim Fernseher)"],[!0,"an"],[!1,"aus"]],help:"Im Videostream (AirPlay, Kamera) ist das Laufband immer aus \u2013 dort w\xFCrde es stehen bleiben oder ruckeln."},{key:"text_size",label:"Textgr\xF6\xDFe",type:"select",options:[[void 0,"wie alle Displays"],["normal","normal"],["large","gro\xDF (+15 %)"],["xlarge","sehr gro\xDF (+30 %)"],["far","aus der Ferne (+30 %, ohne Kleingedrucktes)"]]},{key:"far_view",label:"Gro\xDFe Hauptaussage aus der Ferne",type:"select",options:[[void 0,"an"],[!1,"aus"]],help:"Seiten wie Wetter oder W\xE4sche zeigen von weitem einen gro\xDFen Satz, Antippen zeigt die Einzelheiten. Je Seite \xE4nderbar."},{key:"kids_text_size",label:"Textgr\xF6\xDFe im Kinder-Modus",type:"select",options:[[void 0,"wie sonst"],["large","gro\xDF (+15 %)"],["xlarge","sehr gro\xDF (+30 %)"],["far","aus der Ferne (+30 %, ohne Kleingedrucktes)"]]},{key:"home_ticker",label:"Laufband f\xFCr Zuhause",type:"select",options:[[void 0,"an"],[!1,"aus"]],help:"Die Zeilen legst du unter \u201EAlle Displays \u2192 Laufb\xE4nder\u201C fest."},{key:"contrast",label:"Kontrast",type:"select",options:[[void 0,"wie alle Displays"],["normal","normal"],["high","hoch"]]}],fe=[{key:"design.accent",label:"Akzentfarbe",type:"color",help:"Leer = wie alle Displays"},{key:"design.ha_theme",label:"HA-Theme",type:"select",options:()=>[[void 0,"wie alle Displays"],...Y.themes.map(e=>[e,e])],when:e=>e.theme==="ha_theme",help:"F\xFCr den Stil \u201EWie mein HA-Theme\u201C"},{key:"design.palette",label:"Farbpalette",type:"select",options:[[void 0,"wie alle Displays"],...Object.entries(Le).map(([e,a])=>[e,a.name]),["tagesverlauf","Tagesverlauf"]]},{key:"design.fonts.display",label:"Schrift Uhr & Titel",type:"select",options:[[void 0,"wie alle Displays"],...st.slice(1)]},{key:"design.fonts.text",label:"Schrift Text",type:"select",options:[[void 0,"wie alle Displays"],...st.slice(1)]},{key:"design.type_breathe",label:"Schrift atmet mit dem Tag",type:"select",options:[[void 0,"wie alle Displays"],[!0,"an"],[!1,"aus"]],help:"Variable Titelschriften werden morgens etwas kr\xE4ftiger und abends etwas feiner \u2013 so langsam, dass man es nicht sieht. Nicht bei E-Ink und \u201Eweniger Bewegung\u201C."},{key:"design.ambient.type",label:"Animation",type:"select",options:[[void 0,"wie alle Displays"],...ot]},{key:"design.cover_colors",label:"Farben passend zum Cover",type:"select",options:[[void 0,"wie alle Displays"],[!0,"an"],[!1,"aus"]]},{key:"design.evening",label:"Abendstimmung",type:"select",options:[[void 0,"wie alle Displays"],["sun","an: nach Sonnenuntergang w\xE4rmere Farben"],["flow","flie\xDFend: Farben werden mit dem Sonnenstand langsam w\xE4rmer"],["off","aus"]],help:"\u201Ean\u201C wirkt nur im dunklen Modus, \u201Eflie\xDFend\u201C immer."},{key:"design.photo_colors",label:"Farben passend zum Foto",type:"select",options:[[void 0,"wie alle Displays"],[!0,"an"],[!1,"aus"]],help:"Akzent und Karten nehmen die Farben des gezeigten Fotos an \u2013 l\xE4uft Musik mit Cover-Farben, gehen die vor."},{key:"design.photo_tint",label:"Fotos t\xF6nen",type:"select",options:[[void 0,"wie alle Displays"],["off","aus \u2013 Originalfarben"],["accent","leicht in Akzentfarbe"],["duotone","zweifarbig (Duoton aus Hintergrund und Akzent)"]],help:"Legt einen Hauch der Farben \xFCber die Fotos, damit sie zum Stil passen \u2013 \u201Ezweifarbig\u201C macht daraus ein Duoton aus Hintergrund- und Akzentfarbe."},{key:"design.data_color.entity",label:"Daten als Farbe",type:"entity",domains:["sensor","input_number"],placeholder:"aus",help:"Ein Wert f\xE4rbt Akzent und Hintergrund leicht ein \u2013 so liest man die Lage aus drei Metern. Feld leer = aus, dann gelten die Farben des Stils."},{key:"design.data_color.scale",label:"Farbskala",type:"select",options:[[void 0,"gr\xFCn \u2192 rot (z. B. Strompreis)"],["temperature","blau \u2192 rot (Temperatur)"]],when:e=>!!e.design?.data_color?.entity},{key:"design.data_color.low",label:"Wert f\xFCr gr\xFCn/blau",type:"number",step:.01,when:e=>!!e.design?.data_color?.entity},{key:"design.data_color.high",label:"Wert f\xFCr rot",type:"number",step:.01,when:e=>!!e.design?.data_color?.entity},{key:"design.language",label:"Sprache",type:"select",options:[[void 0,"wie alle Displays"],["auto","automatisch (wie der HA-Benutzer)"],["de","Deutsch"],["en","English"],["nl","Nederlands"],["fr","Fran\xE7ais"]]},{key:"design.radius",label:"Eckenradius der Karten (px)",type:"number",min:0,max:80,placeholder:"wie alle Displays",advanced:!0},{key:"design.card_style",label:"Karten",type:"select",options:[[void 0,"wie alle Displays"],...Za.slice(1)]},{key:"design.glass",label:"Glas",type:"select",options:[[void 0,"wie alle Displays"],["classic","klassisch"],["liquid","Liquid Glass"]],help:"Wirkt bei Karten aus Milchglas (Stile wie Glas, Daheim, Aurora oder Karten \u201EGlas\u201C): helle Lichtkante, die mit dem Sonnenstand wandert, etwas kr\xE4ftigere Farben hinter dem Glas. Ger\xE4te ohne Unsch\xE4rfe-Effekt bleiben klassisch."},{key:"design.gap",label:"Abstand der Kacheln (px)",type:"number",min:0,max:64,placeholder:"wie alle Displays"},{key:"design.ticker_look",label:"Form der Laufb\xE4nder",type:"select",options:[[void 0,"wie alle Displays"],["bar","Leiste \xFCber die ganze Breite"],["float","Schwebend \u2013 abgerundet, mit Abstand zum Rand"],["line","Nur Linie \u2013 ohne Fl\xE4che, sanfter Verlauf"]]},{key:"design.css",label:"Eigenes CSS (nur dieses Display)",type:"textarea",placeholder:":host { --af-accent: #e0a060 }",help:"Erg\xE4nzt das CSS aus dem Design.",advanced:!0}],Xn=[{key:"stream.enabled",label:"Videostream",type:"boolean",help:"Legt die Kamera \u201EVideostream\u201C an \u2013 z. B. f\xFCr Apple TV (AirPlay), Apple Home oder Fernseher ohne modernen Browser. Braucht das Add-on \u201EPuppet\u201C. Gerechnet wird nur, solange jemand zuschaut."},{key:"stream.resolution",label:"Aufl\xF6sung",type:"select",options:[[void 0,"4K (3840 \xD7 2160)"],["1080p","Full HD (1920 \xD7 1080)"],["both","4K und Full HD (zwei Kameras)"]],when:e=>!!e.stream?.enabled},{key:"stream.tv",label:"Fernseher",type:"entity",domains:["media_player"],check:"airplay",help:"Legt den Schalter \u201EAuf dem Fernseher\u201C an \u2013 schickt das Display als Video an Apple TV (AirPlay), Chromecast oder ein anderes Abspielger\xE4t. Ein Apple TV wird einmal gekoppelt \u2013 direkt hier darunter.",when:e=>!!e.stream?.enabled},{key:"stream.interval",label:"Neues Bild alle (s)",type:"number",min:.2,max:60,step:.1,placeholder:"0.2",help:"0,2 = fl\xFCssig; h\xF6her entlastet einen langsamen Home-Assistant-Rechner.",when:e=>!!e.stream?.enabled,advanced:!0},{key:"stream.renderer",label:"Puppet-Adresse",type:"text",placeholder:"automatisch",help:"Nur n\xF6tig, wenn Puppet nicht gefunden wird, z. B. http://homeassistant.local:10000",when:e=>!!e.stream?.enabled,advanced:!0}],ei=e=>{let a=e.pages.map(n=>[n.id,n.name]),t=n=>!!n.presence?.entities?.length;return[{key:"presence.entities",label:"Jemand ist da, wenn",type:"entities",domains:["binary_sensor","person","device_tracker","input_boolean","sensor"],help:"Pr\xE4senz- oder Bewegungsmelder im Raum (z. B. mmWave), auch Personen. Einer reicht. Leer = immer wach."},{key:"presence.idle_after",label:"Ruhen nach (min) ohne jemanden",type:"number",min:1,max:240,placeholder:"10",when:t},{key:"presence.idle",label:"Beim Ruhen",type:"select",options:[[void 0,"abdunkeln"],["off","Bildschirm aus (Fully)"],["page","eine ruhige Seite zeigen"],["none","nichts \xE4ndern (nur Aufwach-Seite)"]],when:t,help:"Momente wecken das Display immer."},{key:"presence.dim",label:"Abdunkeln auf (%)",type:"number",min:5,max:90,placeholder:"25",when:n=>t(n)&&(n.presence?.idle??"dim")==="dim"},{key:"presence.idle_page",label:"Ruhige Seite",type:"select",options:[[void 0,"bitte w\xE4hlen"],...a],when:n=>t(n)&&n.presence?.idle==="page",help:"Z. B. nur Fotos oder eine gro\xDFe Uhr."},{key:"presence.wake_page",label:"Beim Kommen zeigen",type:"select",options:[[void 0,"nichts Besonderes"],...a],when:t,help:"Einmal, wenn jemand nach dem Ruhen davorsteht \u2013 z. B. Termine und Pendelzeit."},{key:"presence.wake_seconds",label:"So lange (s)",type:"number",min:5,max:600,placeholder:"30",when:n=>t(n)&&!!n.presence?.wake_page},{key:"brightness.entity",label:"Helligkeit nach Raumlicht",type:"entity",domains:["sensor"],help:"Ein Lichtsensor in Lux (z. B. vom Tablet \xFCber Fully). Tags\xFCber hell, abends sanft \u2013 ohne feste Uhrzeiten. Leer = aus."},{key:"brightness.min",label:"Dunkelste Stufe (%)",type:"number",min:1,max:100,placeholder:"20",when:n=>!!n.brightness?.entity},{key:"brightness.max",label:"Hellste Stufe (%)",type:"number",min:1,max:100,placeholder:"100",when:n=>!!n.brightness?.entity},{key:"brightness.dark_lux",label:"Dunkel bis (lx)",type:"number",min:0,placeholder:"5",when:n=>!!n.brightness?.entity,advanced:!0},{key:"brightness.bright_lux",label:"Hell ab (lx)",type:"number",min:0,placeholder:"300",when:n=>!!n.brightness?.entity,advanced:!0},{key:"brightness.hardware",label:"Fully stellt die Bildschirmhelligkeit",type:"boolean",when:n=>!!n.brightness?.entity,help:"Spart Strom und wirkt echter als Abdunkeln. Braucht Fully mit JavaScript-Schnittstelle; ausgeschaltet kommt die vorige Helligkeit zur\xFCck."}]},ti=[{key:"offline.look",label:"Ohne Verbindung zu Home Assistant",type:"select",options:[[void 0,"letzte Werte ged\xE4mpft, kleiner Hinweis"],["none","nichts anzeigen"]],help:"Statt leerer Kacheln bleiben die letzten Werte stehen \u2013 leicht ausgegraut, unten ein ruhiger Hinweis mit der Uhrzeit."},{key:"offline.after",label:"Hinweis nach (s)",type:"number",min:0,max:600,placeholder:"15",when:e=>e.offline?.look!=="none",help:"Kurze Aussetzer bleiben unsichtbar."},{key:"offline.keep",label:"Letzte Werte danach noch (min)",type:"number",min:1,max:1440,placeholder:"10",help:"Startet Home Assistant neu, sind Ger\xE4te kurz \u201Enicht verf\xFCgbar\u201C \u2013 so lange zeigen die Kacheln den letzten Wert. Momente l\xF6sen dabei nicht aus."}],Vt=[{key:"notify.duration",label:"Zu sehen (s)",type:"number",min:5,max:3600,placeholder:"30"},{key:"notify.layout",label:"Optik",type:"select",options:[[void 0,"Karte"],["headline","gro\xDFe Schlagzeile"]]},{key:"notify.icon",label:"Symbol",type:"icon",placeholder:"mdi:message-text-outline"},{key:"notify.sound",label:"Ton",type:"text",placeholder:"kein Ton",suggestions:Ye,help:"Mitgelieferter Ton oder ein Link (/local/ton.mp3)."},{key:"notify.reminder",label:"Danach als Erinnerung",type:"select",options:[[void 0,"bis angetippt"],[60,"eine Stunde"],["off","keine"]]},{key:"notify.later",label:"\u201ESp\xE4ter erinnern\u201C anbieten",type:"boolean",default:!0,help:"Kn\xF6pfe an der Nachricht: in 10 Minuten, in einer Stunde, heute Abend."},{key:"notify.at_night",label:"Auch nachts gro\xDF zeigen",type:"boolean",help:"Sonst nachts nur als Erinnerung oben rechts."},...ts.map(e=>({...e,key:`notify.${e.key}`,when:e.when&&(a=>e.when(a.notify??{}))}))],ni=[{key:"sound.mute",label:"Stumm",type:"boolean",help:"Keine T\xF6ne auf diesem Display \u2013 Einblendungen bleiben"},{key:"sound.volume",label:"Lautst\xE4rke (%)",type:"number",min:0,max:100,placeholder:"100",help:"Skaliert die Lautst\xE4rke der Ereignisse; in Fully die Medienlautst\xE4rke des Tablets",when:e=>!e.sound?.mute},{key:"sound.quiet.after",label:"Ruhezeit ab",type:"text",placeholder:"22:00",help:"In dieser Zeit spielt dieses Display keine T\xF6ne \u2013 Momente erscheinen trotzdem.",when:e=>!e.sound?.mute},{key:"sound.quiet.before",label:"Ruhezeit bis",type:"text",placeholder:"07:00",when:e=>!e.sound?.mute}],Ut=[["samples","Beispielfotos (ab Werk, auch offline)"],["wikimedia","Wikimedia \u2013 Bild des Tages"],["art","Kunst \u2013 gemeinfreie Gem\xE4lde"],["nasa","Weltall \u2013 NASA"],["picsum","Zufallsfotos \u2013 Lorem Picsum"],["bing","Bing \u2013 Bild des Tages"],["none","keine"]],Zt=[{key:"photos.folder",label:"Fotos aus Home Assistant",type:"text",placeholder:"wie alle Displays",help:"Z. B. media-source://media_source/local/kueche"},{key:"photos.icloud",label:"iCloud-Album",type:"text",placeholder:"wie alle Displays"},{key:"photos.google",label:"Google-Fotos-Album",type:"text",placeholder:"wie alle Displays"},{key:"photos.placeholder",label:"Platzhalter-Bilder",type:"select",options:[[void 0,"wie alle Displays"],...Ut]},{key:"photos.placeholder_mix",label:"Platzhalter untermischen",type:"select",options:[[void 0,"wie alle Displays"],[!0,"ja"],[!1,"nein \u2013 nur, wenn nichts Eigenes da ist"]]}],qt=[{key:"design.language",label:"Sprache",type:"select",options:[[void 0,"automatisch (wie der HA-Benutzer)"],["de","Deutsch"],["en","English"],["nl","Nederlands"],["fr","Fran\xE7ais"]],help:"Display, Studio und KI-Zusammenfassung"},{key:"design.mode",label:"Hell/Dunkel",type:"select",options:Ka},{key:"design.fonts.display",label:"Schrift Uhr & Titel",type:"select",options:st},{key:"design.fonts.text",label:"Schrift Text",type:"select",options:st},{key:"design.type_breathe",label:"Schrift atmet mit dem Tag",type:"boolean",help:"Variable Titelschriften werden morgens etwas kr\xE4ftiger und abends etwas feiner \u2013 so langsam, dass man es nicht sieht. Nicht bei E-Ink und \u201Eweniger Bewegung\u201C."},{key:"design.palette",label:"Farbpalette",type:"select",options:[[void 0,"Farben des Stils"],...Object.entries(Le).map(([e,a])=>[e,a.name]),["tagesverlauf","Tagesverlauf (wandert mit der Uhrzeit)"]],help:"Legt sich \xFCber den Stil; eigene Farben gehen vor."},{key:"design.ha_theme",label:"HA-Theme",type:"select",options:()=>[[void 0,"das in Home Assistant aktive"],...Y.themes.map(e=>[e,e])],when:e=>(e.design?.theme??e.theme)==="ha_theme",help:"F\xFCr den Stil \u201EWie mein HA-Theme\u201C"},{key:"design.accent",label:"Akzentfarbe",type:"color",help:"Leer = Farbe des Stils"},{key:"design.text_size",label:"Textgr\xF6\xDFe",type:"select",options:[[void 0,"normal"],["large","gro\xDF (+15 %)"],["xlarge","sehr gro\xDF (+30 %)"],["far","aus der Ferne (+30 %, ohne Kleingedrucktes)"]],help:"Kleinere Texte (Beschriftungen, Listen, Details) \u2013 f\xFCr Lesen aus der Entfernung"},{key:"design.contrast",label:"Kontrast",type:"select",options:[[void 0,"normal (ruhig)"],["high","hoch (ged\xE4mpfte Schrift kr\xE4ftiger)"]]},{key:"design.evening",label:"Abendstimmung",type:"select",options:[["sun","an: nach Sonnenuntergang w\xE4rmere Farben"],["flow","flie\xDFend: Farben werden mit dem Sonnenstand langsam w\xE4rmer"],["off","aus"]],help:"\u201EAn\u201C wirkt nur im dunklen Modus. \u201EFlie\xDFend\u201C legt mit sinkender Sonne einen warmen Schleier \xFCber alles \u2013 morgens klar, abends warm, auch im hellen Modus."},{key:"design.photo_colors",label:"Farben passend zum Foto",type:"boolean",help:"Akzent und Karten nehmen die Farben des gezeigten Fotos an \u2013 l\xE4uft Musik mit Cover-Farben, gehen die vor."},{key:"design.glass",label:"Glas",type:"select",options:[[void 0,"wie der Stil"],["classic","klassisch"],["liquid","Liquid Glass"]],help:"Wirkt bei Karten aus Milchglas (Stile wie Glas, Daheim, Aurora oder Karten \u201EGlas\u201C): helle Lichtkante, die mit dem Sonnenstand wandert, etwas kr\xE4ftigere Farben hinter dem Glas. Ger\xE4te ohne Unsch\xE4rfe-Effekt bleiben klassisch."},{key:"design.photo_tint",label:"Fotos t\xF6nen",type:"select",options:[[void 0,"aus \u2013 Originalfarben"],["accent","leicht in Akzentfarbe"],["duotone","zweifarbig (Duoton aus Hintergrund und Akzent)"]],help:"Legt einen Hauch der Farben \xFCber die Fotos, damit sie zum Stil passen \u2013 \u201Ezweifarbig\u201C macht daraus ein Duoton aus Hintergrund- und Akzentfarbe."},{key:"design.data_color.entity",label:"Daten als Farbe",type:"entity",domains:["sensor","input_number"],placeholder:"aus",help:"Ein Wert f\xE4rbt Akzent und Hintergrund leicht ein \u2013 so liest man die Lage aus drei Metern. Feld leer = aus, dann gelten die Farben des Stils."},{key:"design.data_color.scale",label:"Farbskala",type:"select",options:[[void 0,"gr\xFCn \u2192 rot (z. B. Strompreis)"],["temperature","blau \u2192 rot (Temperatur)"]],when:e=>!!e.design?.data_color?.entity},{key:"design.data_color.low",label:"Wert f\xFCr gr\xFCn/blau",type:"number",step:.01,when:e=>!!e.design?.data_color?.entity},{key:"design.data_color.high",label:"Wert f\xFCr rot",type:"number",step:.01,when:e=>!!e.design?.data_color?.entity}],ii=[{key:"summary.enabled",label:"Zusammenfassung",type:"boolean",help:"Gemini (ai_task) fasst Wetter, Termine, M\xFCll, Strom, Auto und Haus zusammen."},{key:"summary.times",label:"Erstellen um",type:"text",placeholder:"05:30, 12:00, 17:30",help:"Uhrzeiten mit Komma; jede ist eine Anfrage an die KI.",when:e=>!!e.summary?.enabled},{key:"summary.style",label:"Stil",type:"select",options:[[void 0,"Knapp, nur Fakten"],["friendly","Freundlich"]],when:e=>!!e.summary?.enabled},{key:"summary.review",label:"Abendr\xFCckblick",type:"boolean",default:!0,help:"Die Abend-\xDCbersicht (ab 16 Uhr) beginnt mit dem Tag: wer an der T\xFCr war, welche Ger\xE4te fertig wurden.",when:e=>!!e.summary?.enabled},{key:"summary.review_entities",label:"Werte f\xFCr den R\xFCckblick",type:"entities",help:"Tageswerte, die der Abendr\xFCckblick nennt \u2013 etwa Strom heute, Solar heute, Schritte oder Pakete.",when:e=>!!e.summary?.enabled&&e.summary?.review!==!1},{key:"summary.ai_task",label:"KI",type:"entity",domains:["ai_task"],placeholder:"automatisch: Gemini",when:e=>!!e.summary?.enabled}],Ee=[{key:"design.ambient.type",label:"Animation",type:"select",options:[[void 0,"wie der Stil"],...ot],help:"Sehr ruhig; nachts aus. Pro Seite \xE4nderbar."},{key:"design.ambient.strength",label:"St\xE4rke",type:"select",options:[[void 0,"dezent"],[2,"mittel"],[3,"deutlich"]],advanced:!0},{key:"design.ambient.speed",label:"Tempo",type:"select",options:[[void 0,"langsam"],["normal","normal"]],advanced:!0},{key:"design.ambient.color",label:"Farbe der Animation",type:"color",help:"Leer = passend zum Stil (Glitzer: Akzentfarbe)"},{key:"design.transition.type",label:"Seitenwechsel",type:"select",options:[[void 0,"wie der Stil"],...lt],help:"\u201EWie der Stil\u201C: Papier bl\xE4ttert, Glas wird weich, Swiss schiebt, Art d\xE9co \xF6ffnet wie ein Vorhang \u2013 ruhige Stile blenden \xFCber."},{key:"design.transition.duration",label:"Dauer (s)",type:"number",min:.2,max:10,step:.1,placeholder:"wie der Stil",advanced:!0},{key:"design.cover_colors",label:"Farben passend zum Cover",type:"boolean",help:"L\xE4uft Musik, nehmen Hintergrund, Akzent und Karten die Farben des Album-Covers an \u2013 danach blendet es weich zur\xFCck."},{key:"design.cover_players",label:"Nur diese Player",type:"entities",domains:["media_player"],help:"Leer = alle",when:e=>!!e.design?.cover_colors},{key:"design.chart_motion",label:"Zahlen, Balken und Diagramme",type:"select",options:[[void 0,"wie der Stil"],...Ha],help:"Gilt f\xFCr alle Balken, Kurven, Ringe und Zahlen. Beginnt erst, wenn der Seitenwechsel die Seite eingeblendet hat. Auf E-Ink und bei \u201Eweniger Bewegung\u201C immer still."},{key:"design.motion.duration",label:"Dauer der Bewegung (s)",type:"number",min:.2,max:5,step:.1,placeholder:"1.1",help:"z. B. 0.7 flott \xB7 1.8 gem\xE4chlich",when:ue},{key:"design.motion.strength",label:"Deutlichkeit",type:"select",options:[[void 0,"normal"],...Ga.filter(([e])=>e!=="normal")],when:ue},{key:"design.motion.stagger",label:"Karten nacheinander",type:"select",options:[[void 0,"sanft"],...ja.filter(([e])=>e!=="soft")],when:ue},{key:"design.motion.highlight",label:"Neue Werte hervorheben",type:"select",options:[[void 0,"kurz aufleuchten"],["arrow","Pfeil \u25B2\u25BC"],["both","aufleuchten und Pfeil"],["off","aus"]],help:"Wenn sich ein Wert \xE4ndert, w\xE4hrend die Seite zu sehen ist \u2013 z. B. Strompreis oder Temperatur",when:ue},{key:"design.motion.change",label:"Zahl \xE4ndert sich",type:"select",options:[[void 0,"Ziffern rollen wie bei einem Z\xE4hlwerk"],["count","Zahl z\xE4hlt hoch oder runter"]],help:"Wenn ein neuer Wert kommt, w\xE4hrend die Seite zu sehen ist.",when:ue},{key:"design.motion.react",label:"Kacheln reagieren",type:"select",options:[[void 0,"nein"],["pulse","ja \u2013 pulsieren beim Einschalten, h\xFCpfen beim Ausschalten"]],help:"z. B. T\xFCr geht auf: die Kachel pulsiert. W\xE4sche fertig: sie h\xFCpft einmal.",when:ue},{key:"design.motion.idle",label:"Solange eine Seite steht",type:"select",options:[[void 0,qn[0][1]],...qn.slice(1)],help:"Lebendig: Licht wandert \xFCber die Wand, Gold schimmert, aktuelle Werte pulsieren \u2013 je nach Stil. Nie nachts, auf E-Ink oder bei \u201Eweniger Bewegung\u201C.",when:ue},{key:"design.motion.count",label:"Hochz\xE4hlen",type:"select",options:[[void 0,"alle Zahlen"],["big","nur gro\xDFe Zahlen"],["none","keine"]],when:ue,advanced:!0},{key:"design.motion.when",label:"Bewegen bei neuen Werten",type:"select",options:[[void 0,"ja \u2013 Zahlen und Balken gleiten zum neuen Wert"],["page","nein \u2013 nur beim Erscheinen der Seite"]],when:ue,advanced:!0}],ai=[{key:"design.news_band.enabled",label:"Auf allen Seiten zeigen",type:"boolean",help:"L\xE4uft am unteren Rand \u2013 unabh\xE4ngig davon, welche Seite gerade zu sehen ist. Pro Display abschaltbar (Display \u2192 Inhalte \u2192 Laufband)."},{key:"design.news_band.feeds",label:"Quellen",type:"list",addLabel:"Quelle",help:"Leer = Quellen in der Sprache der Anzeige.",itemLabel:e=>we.find(([a])=>a===e.value)?.[1]??e.value??"Quelle",newItem:()=>({value:De()[0]}),fields:[{key:"value",label:"Quelle",type:"text",check:"feed",suggestions:we,placeholder:"bbc, tagesschau \u2026 oder https://\u2026"}],when:e=>!!e.design?.news_band?.enabled},{key:"design.news_band.interleave",label:"Quellen mischen",type:"boolean",help:"Reihum aus allen Quellen, und jeder Durchlauf bringt andere Schlagzeilen \u2013 sonst immer die neuesten zuerst, egal von wem.",when:e=>!!e.design?.news_band?.enabled},{key:"design.news_band.mix",label:"Mit dem Laufband f\xFCr Zuhause mischen",type:"boolean",help:"Ein Band statt zwei: Die Zeilen von Zuhause laufen vor den Meldungen. Wo das Nachrichten-Laufband aus ist (z. B. Fernseher), steht das Laufband f\xFCr Zuhause weiter allein.",when:e=>!!e.design?.news_band?.enabled},{key:"design.news_band.speed",label:"Tempo (px/s)",type:"number",min:10,max:200,placeholder:"45",when:e=>!!e.design?.news_band?.enabled}],si=[{key:"design.ticker_look",label:"Form der Laufb\xE4nder",type:"select",options:[[void 0,"Passend zum Stil"],["bar","Leiste \xFCber die ganze Breite"],["float","Schwebend \u2013 abgerundet, mit Abstand zum Rand"],["line","Nur Linie \u2013 ohne Fl\xE4che, sanfter Verlauf"]],help:"Gilt f\xFCr beide B\xE4nder. \u201EPassend zum Stil\u201C: schwebend bei Glas, Aurora, Verspielt \u2026, nur Linie bei Editorial, Swiss \u2026, sonst Leiste."},{key:"design.ticker_detail",label:"Antippen zeigt Einzelheiten",type:"boolean",default:!0,help:"Ein Tipp auf eine Zeile \xF6ffnet eine Ansicht mit allen Einzelheiten: welche Fenster offen sind, seit wann, der volle Text einer Warnung. Pro Zeile abschaltbar."},{key:"design.home_ticker_speed",label:"Tempo (px/s)",type:"number",min:10,max:200,placeholder:"45",help:"Wie beim Nachrichten-Laufband. Das Band l\xE4uft nur, wenn die Zeilen nicht hineinpassen \u2013 sonst steht es still."},{key:"design.home_ticker",label:"",type:"list",addLabel:"Zeile",itemLabel:e=>`${e.text||(e.kind==="batteries"?r("Schwache Akkus"):e.kind==="warnings"?r("Warnungen"):e.kind==="group"?r("Gruppe"):e.kind==="music"?r("Musik"):e.kind==="conflicts"?r("Passt nicht zusammen"):e.kind==="history"?r("Letzte Mitteilungen"):e.entity)||r("Zeile")}`,newItem:()=>({entity:"",state:"on"}),fields:[{key:"enabled",label:"Zeigen",type:"boolean",default:!0},{key:"kind",label:"Art",type:"select",options:[[void 0,"Eine Entit\xE4t"],["group","Gruppe (z. B. alle offenen Fenster)"],["conflicts","Passt nicht zusammen (Fenster offen + Heizung, Regen, niemand da)"],["batteries","Alle schwachen Akkus"],["warnings","Warnungen (DWD, NINA \u2026)"],["music","Musik \u2013 was gerade l\xE4uft"],["history","Letzte Mitteilungen des Displays"]]},{key:"checks",label:"Pr\xFCfen",type:"multi",options:()=>[["heating","Fenster offen, Heizung im selben Bereich l\xE4uft"],["rain","Fenster offen, es regnet"],["away","Fenster offen, niemand zu Hause"]],help:"Nichts gew\xE4hlt = alle. Fenster und T\xFCren: alle Sensoren mit Ger\xE4teklasse Fenster/T\xFCr/\xD6ffnung \u2013 Heizung und Fenster brauchen denselben Bereich.",when:e=>e.kind==="conflicts"},{key:"entities",label:"Nur diese Fenster/T\xFCren",type:"entities",domains:["binary_sensor"],help:"Leer = alle automatisch",when:e=>e.kind==="conflicts"},{key:"exclude",label:"Nicht melden",type:"entities",domains:["binary_sensor"],help:"z. B. die Gartent\xFCr, die im Sommer offen steht",when:e=>e.kind==="conflicts"},{key:"after",label:"Erst nach (Minuten)",type:"number",min:0,placeholder:"2",help:"Kurzes L\xFCften oder Durchgehen ist kein Hinweis wert.",when:e=>e.kind==="conflicts"},{key:"text",label:"Text (Heizung)",type:"text",placeholder:"{area}: Fenster offen, Heizung l\xE4uft",help:"{area} = Bereich",when:e=>e.kind==="conflicts"},{key:"entities",label:"Player",type:"entities",domains:["media_player"],help:"Leer = alle Player. Gruppen zeigen jeden Titel nur einmal.",when:e=>e.kind==="music"},{key:"text",label:"Text",type:"text",placeholder:"{title} \u2013 {artist} \xB7 {where}",help:"{title}, {artist}, {album}, {where} (Raum)",when:e=>e.kind==="music"},{key:"cover",label:"Cover zeigen",type:"boolean",default:!0,when:e=>e.kind==="music"},{key:"entity",label:"Entit\xE4t",type:"entity",when:e=>!e.kind},{key:"entities",label:"Entit\xE4ten der Gruppe",type:"entities",help:"Treffen mehrere zu, steht eine Zeile statt vieler \u2013 ein Tipp zeigt die einzelnen.",when:e=>e.kind==="group"},{key:"text",label:"Text",type:"text",placeholder:"Name der Entit\xE4t",help:"In Gruppen: {n} = Anzahl, {names} = Namen, z. B. \u201E{n} Fenster offen\u201C. Bei einer Entit\xE4t: {state}, ein Attribut wie {message} oder eine andere Entit\xE4t wie {sensor.ladestand}.",when:e=>!e.kind||e.kind==="group"},{key:"names",label:"Namen in der Zeile",type:"select",options:[[void 0,"Name der Entit\xE4t"],["area","Bereich (Flur, Keller \u2026)"]],when:e=>e.kind==="group"},{key:"min",label:"Erst ab (Anzahl)",type:"number",min:1,placeholder:"1",help:"z. B. 2: erst zeigen, wenn mindestens zwei zutreffen",when:e=>e.kind==="group"},{key:"state",label:"Zeigen bei Zustand",type:"text",placeholder:"on",help:"Mehrere mit Komma (cleaning,returning), ein ! davor hei\xDFt \u201Ealle au\xDFer\u201C (!none).",when:e=>(!e.kind||e.kind==="group")&&e.above==null&&e.below==null},{key:"below",label:"\u2026 oder Wert unter",type:"number",when:e=>!e.kind||e.kind==="group"},{key:"above",label:"\u2026 oder Wert \xFCber",type:"number",when:e=>!e.kind||e.kind==="group"},{key:"after",label:"Erst nach (Minuten)",type:"number",min:0,help:"z. B. 20: Fenster erst melden, wenn es 20 Minuten offen steht",when:e=>!e.kind||e.kind==="group"},{key:"hold",label:"Stehen lassen (Minuten)",type:"number",min:0,placeholder:"0",help:"Die Zeile bleibt so lange stehen, auch wenn der Zustand schon vorbei ist \u2013 z. B. 2 bei \u201EBewegung erkannt\u201C oder der Klingel.",when:e=>e.kind!=="warnings"&&e.kind!=="music"},{key:"minutes",label:"Wie weit zur\xFCck (Minuten)",type:"number",min:1,placeholder:"60",when:e=>e.kind==="history"},{key:"below",label:"Melden unter (%)",type:"number",min:1,max:100,placeholder:"15",when:e=>e.kind==="batteries"},{key:"exclude",label:"Nicht melden",type:"entities",domains:["sensor","binary_sensor"],when:e=>e.kind==="batteries"},{key:"warn_entities",label:"Warn-Entit\xE4ten",type:"entities",domains:["binary_sensor","sensor"],help:"Leer = alle aktiven Warnungen von NINA und DWD automatisch \u2013 mit ihrem Text, rot und vor allen anderen Zeilen.",when:e=>e.kind==="warnings"},{key:"icon",label:"Icon",type:"icon"},{key:"detail",label:"Antippen zeigt Einzelheiten",type:"boolean",default:!0},{key:"show_if",label:"Nur wenn au\xDFerdem \u2026",type:"conditions",help:"Eigene Kombinationen \u2013 z. B. Zeile \u201EFenster offen\u201C nur, wenn auch die Heizung an ist."},{key:"displays",label:"Nur auf diesen Displays",type:"multi",options:()=>Y.displays,help:"Nichts gew\xE4hlt = auf allen"}]}],ri=[{key:"photos.folder",label:"Fotos aus Home Assistant",type:"text",placeholder:"media-source://media_source/local/ambiframe",help:"Ordner oder Album aus HA \u2192 Medien \u2013 auch Immich, Synology Photos & Co., wenn sie in HA eingebunden sind."},{key:"photos.icloud",label:"iCloud-Album",type:"text",placeholder:"https://photos.icloud.com/shared/album/\u2026",help:"Fotos-App \u2192 Album teilen \u2192 \u201E\xD6ffentliche Website\u201C an \u2192 Link kopieren. Wird mit dem Ordner gemischt."},{key:"photos.google",label:"Google-Fotos-Album",type:"text",placeholder:"https://photos.app.goo.gl/\u2026",help:"Album \u2192 Teilen \u2192 Link erstellen. Inoffiziell (Google bietet daf\xFCr keine Schnittstelle mehr) und bis etwa 300 Fotos."},{key:"photos.placeholder",label:"Platzhalter-Bilder",type:"select",options:Ut,help:"Solange keine eigenen Fotos da sind."},{key:"photos.placeholder_mix",label:"Platzhalter untermischen",type:"boolean",help:"Auch zwischen die eigenen Fotos",when:e=>(e.photos?.placeholder??"bing")!=="none"},{key:"photos.bing_market",label:"Bing-Region",type:"select",options:[[void 0,"wie die Sprache von Home Assistant"],["de-DE","Deutschland"],["de-AT","\xD6sterreich"],["de-CH","Schweiz"],["en-US","USA"],["en-GB","United Kingdom"],["en-CA","Canada"],["en-AU","Australia"],["en-IN","India"],["fr-FR","France"],["es-ES","Espa\xF1a"],["it-IT","Italia"],["nl-NL","Nederland"],["ja-JP","\u65E5\u672C"],["zh-CN","\u4E2D\u56FD"],["pt-BR","Brasil"]],help:"Bilder und Bildunterschriften der Bing-Bilder des Tages",when:e=>(e.photos?.placeholder??"bing")==="bing",advanced:!0},{key:"photos.credit",label:"Bildunterschrift",type:"boolean",help:"Ort oder Titel und Urheber, soweit die Quelle sie liefert"},{key:"photos.portrait",label:"Hochkant-Fotos",type:"select",options:[[void 0,"zwei nebeneinander"],["fit","ganz zeigen, unscharf hinterlegt"],["fill","f\xFCllend zuschneiden"]],help:"Wie Hochkant-Fotos auf einem Display im Querformat erscheinen"}],Yt=[{key:"photos.motion",label:"Foto-Bewegung",type:"select",options:[["off","aus \u2013 Foto steht"],["soft","sanft"],[void 0,"normal"],["strong","deutlich"]],help:"Langsames Zoomen und Schwenken \u2013 die Richtung wechselt von Foto zu Foto"}],K=(e,a)=>Object.keys(e?.states??{}).find(t=>t.startsWith(`${a}.`)),R=(e,a)=>Object.keys(e?.states??{}).filter(t=>t.startsWith(`${a}.`)),Qt=(e,a)=>{switch(e){case"weather":return{entity:K(a,"weather"),variant:"card"};case"camera":return{entity:K(a,"camera")};case"calendar":return{entity:K(a,"calendar")};case"text":return{text:r("Text"),style:"title"};case"headline":return{text:r("Schlagzeile"),subtitle:r("Zeile darunter")};case"status":return{windows:"auto",lights:"auto"};case"chart":{let t=R(a,"sensor").find(n=>a?.states[n]?.attributes.device_class==="temperature");return{entities:t?[{entity:t}]:[]}}case"gauge":{let t=R(a,"sensor").find(n=>a?.states[n]?.attributes.unit_of_measurement==="%");return t?{entity:t}:{}}case"persons":return{persons:R(a,"person").map(t=>({entity:t}))};case"vacuum":return{vacuums:R(a,"vacuum").map(t=>({entity:t}))};case"activity":return{entities:"auto"};case"agenda":return{calendars:R(a,"calendar").slice(0,1)};case"media":return{entities:R(a,"media_player")};case"covers":return{covers:R(a,"cover").map(t=>({entity:t}))};case"infoline":return{items:[{type:"weather",entity:K(a,"weather")}]};case"news":return{feeds:De()};case"card":return{card:{type:"entities",entities:[]}};default:return{}}},se=e=>e.toLowerCase().replace(/ä/g,"ae").replace(/ö/g,"oe").replace(/ü/g,"ue").replace(/ß/g,"ss").replace(/[^a-z0-9]+/g,"_").replace(/^_+|_+$/g,"")||"neu",M=(e,a)=>{let t=new Set(a);if(!t.has(e))return e;let n=2;for(;t.has(`${e}_${n}`);)n++;return`${e}_${n}`},S=(e,a,t,n,i,s,o={})=>({id:e,type:a,x:t,y:n,w:i,h:s,options:o}),rt=/waste|abfall|muell|müll|trash|garbage/i,oi=e=>{let a=s=>`${s.replace(/_/g," ")} ${e?.states[s]?.attributes.friendly_name??""}`,t=R(e,"sensor").filter(s=>e?.states[s]?.attributes.device_class==="power"&&Number.isFinite(Number(e.states[s].state))&&!/prognose|forecast|estimat|solcast|peak|max/i.test(a(s))),n=s=>t.find(o=>s.test(a(o))),i={solar:n(/\bpv\b|solar|photovolt/i),grid:n(/\bgrid\b|\bnetz(bezug|leistung)?\b|smart ?meter|stromz(ä|ae)hler/i),battery:n(/hausakku|speicher|powerwall|home battery|battery power|batterieleistung/i),car:n(/wallbox|\bevcc\b|charger power/i)};return i.solar||i.grid?Object.fromEntries(Object.entries(i).filter(([,s])=>s)):{}},Zl=e=>Object.values(e?.states??{}).filter(a=>a.entity_id.startsWith("sensor.")&&Number.isFinite(Number(a.state))&&/heute|today|daily|tages/i.test(`${a.entity_id} ${a.attributes.friendly_name??""}`)).map(a=>a.entity_id).slice(0,5),J=[{id:"leer",name:"Leere Seite",build:()=>({duration:30,background:{type:"none"},palette:"normal",widgets:[]})},{id:"mitteilungen",name:"Mitteilungen",build:()=>({duration:30,background:{type:"none"},palette:"normal",widgets:[S("mitteilungen","notifications",0,0,12,8,{})]})},{id:"kinder",name:"F\xFCr Kinder",build:e=>({duration:45,kids:!0,background:{type:"none"},palette:"normal",widgets:[S("uhr","analog",0,0,6,8,{}),S("tag","dayclock",6,0,6,4,{}),S("wetter","weather",6,4,6,4,{entity:K(e,"weather")})]})},{id:"wortuhr",name:"Wortuhr",build:()=>({duration:60,background:{type:"none"},palette:"normal",widgets:[S("wortuhr","wordclock",0,0,12,8,{face:"black"})]})},{id:"fern_uhr",name:"Fernseite: Uhrzeit",build:()=>({duration:30,background:{type:"none"},palette:"normal",widgets:[S("uhr","clock",0,1,12,5,{align:"center",valign:"center"}),S("datum","date",0,6,12,1,{align:"center",size:44})]})},{id:"fern_wert",name:"Fernseite: ein Wert",build:e=>({duration:30,background:{type:"none"},palette:"normal",widgets:[S("wert","value",0,0,12,8,{style:"huge",entity:K(e,"weather"),attribute:"temperature",name:r("Drau\xDFen"),unit:"\xB0",decimals:0})]})},{id:"fern_satz",name:"Fernseite: ein Satz",build:()=>({duration:30,background:{type:"none"},palette:"normal",widgets:[S("satz","text",0,0,12,8,{style:"huge",text:r("Guten Tag")})]})},{id:"schlagzeile",name:"Schlagzeile",build:e=>{let a=K(e,"calendar"),t=a?{text:`{{ state_attr('${a}', 'message') or "${r("Heute nichts geplant")}" }}`,subtitle:r("N\xE4chster Termin"),icon:"mdi:calendar"}:{text:`{{ "${r("Guten Morgen")}" if now().hour < 11 else "${r("Guten Tag")}" if now().hour < 18 else "${r("Guten Abend")}" }}`,subtitle:"{{ now().strftime('%d.%m.%Y') }}"};return{duration:30,background:{type:"none"},palette:"normal",widgets:[S("schlagzeile","headline",0,1,12,6,{size:"huge",valign:"center",...t})]}}},{id:"foto",name:"Bilderrahmen",build:e=>({duration:90,background:{type:"photo"},palette:"normal",widgets:[S("wichtig","important",0,3,8,1),S("uhr","clock",0,4,6,2,{valign:"end"}),S("datum","date",0,6,7,1),S("zeile","infoline",0,7,8,1,{items:[{type:"weather",entity:K(e,"weather")}]})]})},{id:"standby",name:"StandBy",build:e=>({duration:60,background:{type:"none"},palette:"normal",widgets:[S("uhr","clock",0,2,7,3,{valign:"end"}),S("datum","date",0,5,7,1,{color:"accent",size:28}),S("karte","weather",8,1,4,6,{entity:K(e,"weather"),variant:"card"})]})},{id:"morgen",name:"Guten Morgen (KI-Zusammenfassung)",build:e=>({duration:45,background:{type:"none"},palette:"normal",show_if:[{condition:"time",after:"05:00",before:"11:00"}],widgets:[S("uhr","clock",9,0,3,1,{size:"small",align:"end"}),S("ueberblick","summary",0,0,8,8),S("wetter","weather",8,1,4,6,{entity:K(e,"weather"),variant:"card"}),S("datum","date",8,7,4,1,{align:"end"})]})},{id:"abend",name:"Tagesr\xFCckblick am Abend (KI)",build:e=>({duration:45,background:{type:"none"},palette:"normal",show_if:[{condition:"time",after:"17:00",before:"23:00"}],widgets:[S("rueckblick","summary",0,0,8,8,{label:r("Dein Tag")}),S("heute","list",8,0,4,5,{label:r("Heute"),rows:Zl(e).map(a=>({entity:a}))}),S("wetter","weather",8,5,4,3,{entity:K(e,"weather"),variant:"card"})]})},{id:"tagesschau100",name:"tagesschau in 100 Sekunden",build:()=>({duration:110,background:{type:"none"},palette:"normal",widgets:[S("video","newsvideo",0,0,12,8,{label:!1})]})},{id:"news",name:"Nachrichten",build:()=>({duration:60,background:{type:"none"},palette:"normal",widgets:[S("aufmacher","news",0,0,12,7,{feeds:De(),interval:12}),S("laufband","news",0,7,12,1,{feeds:De(),variant:"ticker"})]})},{id:"tagesvorschau",name:"Tagesvorschau am Morgen",build:e=>({duration:30,background:{type:"none"},palette:"normal",show_if:[{condition:"time",after:"05:00",before:"11:00"}],widgets:[S("vorschau","today",0,0,12,8,{calendars:R(e,"calendar").filter(a=>!rt.test(a)).slice(0,2),weather:K(e,"weather")})]})},{id:"energie",name:"Energiefluss",build:e=>({duration:30,background:{type:"none"},palette:"normal",widgets:[S("titel","text",0,0,6,1,{text:r("Energie"),style:"label"}),S("uhr","clock",9,0,3,1,{size:"small",align:"end"}),S("fluss","energyflow",0,1,12,7,oi(e))]})},{id:"personen",name:"Wer ist zuhause?",build:e=>({duration:20,background:{type:"none"},palette:"normal",widgets:[S("titel","text",0,0,6,1,{text:r("Wer ist zuhause?"),style:"label"}),S("uhr","clock",9,0,3,1,{size:"small",align:"end"}),S("personen","persons",0,1,12,7,{persons:R(e,"person").map(a=>({entity:a}))})]})},{id:"musik",name:"L\xE4uft gerade (ganze Seite)",build:e=>{let a=R(e,"media_player");return{duration:30,background:{type:"none"},palette:"normal",show_if:[{condition:"or",conditions:a.map(t=>({condition:"state",entity:t,state:"playing"}))}],widgets:[S("musik","media",0,0,12,8,{entities:a,variant:"full"})]}}},{id:"mein-zuhause",name:"Mein Zuhause (wie eine Smart-Home-App)",build:e=>{let a=[...R(e,"light"),...R(e,"lock"),...R(e,"switch")].slice(0,12);return{duration:30,background:{type:"none"},palette:"normal",widgets:[S("pillen","pills",0,0,12,1,{}),S("geraete","hometiles",0,1,12,7,{entities:a,label:r("Ger\xE4te"),only_on:!0})]}}},{id:"musik-vollbild",name:"Musik im Vollbild (wie beim Liedwechsel)",build:e=>{let a=R(e,"media_player");return{duration:30,background:{type:"music"},palette:"normal",tickers:"no_home",show_if:[{condition:"or",conditions:a.map(t=>({condition:"state",entity:t,state:"playing"}))}],widgets:[S("musik","media",0,0,12,8,{entities:a,variant:"side"})]}}},{id:"artikel",name:"Wikipedia-Artikel des Tages",build:()=>({duration:25,background:{type:"none"},palette:"normal",widgets:[S("artikel","daily",0,0,12,8)]})},{id:"zitat",name:"Zitat",build:()=>({duration:20,background:{type:"none"},palette:"normal",widgets:[S("zitat","daily",0,0,12,8,{kind:"quote"})]})},{id:"kamera",name:"Kamera als Hintergrund",build:e=>({duration:30,background:{type:"camera",entity:K(e,"camera"),refresh:20},palette:"normal",widgets:[S("uhr","clock",0,4,6,2,{valign:"end"}),S("datum","date",0,6,7,1),S("zeile","infoline",0,7,10,1,{items:[{type:"weather",entity:K(e,"weather")},{type:"waste"}]})]})},{id:"info",name:"Info mit Kopfzeile",build:()=>({duration:20,background:{type:"none"},palette:"normal",widgets:[S("titel","text",0,0,6,1,{text:r("Titel"),style:"label"}),S("uhr","clock",9,0,3,1,{size:"small",align:"end"})]})},{id:"bento",name:"Bento (viele Infos auf einen Blick)",build:e=>({duration:45,background:{type:"none"},palette:"normal",widgets:li(e)})}],li=e=>{let a=Object.values(e?.states??{}),t=k=>a.filter(v=>v.entity_id.startsWith("sensor.")&&v.attributes.device_class===k),n=K(e,"weather"),i=R(e,"calendar").filter(k=>!rt.test(k)),s=R(e,"calendar").find(k=>rt.test(k)),o=a.find(k=>k.entity_id.startsWith("sensor.")&&String(k.attributes.unit_of_measurement??"").endsWith("/kWh")&&/tibber/i.test(`${k.entity_id} ${k.attributes.attribution??""}`)),l=t("power").filter(k=>/pv|solar|photovolt|erzeug/i.test(`${k.entity_id} ${k.attributes.friendly_name??""}`)),d=t("temperature").filter(k=>!/outdoor|aussen|außen|draussen|draußen|cpu|battery|akku/i.test(`${k.entity_id} ${k.attributes.friendly_name??""}`)).slice(0,4).map(k=>({name:String(k.attributes.friendly_name??k.entity_id).replace(/\s*(temperatur|temperature)\s*/i," ").trim()||k.entity_id,temperature:k.entity_id})),c=R(e,"person"),h=[],g=[l.length?S("energie","power",0,0,0,2,{production:l.slice(0,2).map(k=>({entity:k.entity_id}))}):void 0,c.length?S("personen","persons",0,0,0,2,{persons:c.slice(0,3).map(k=>({entity:k}))}):void 0,s?S("muell","calendar",0,0,0,2,{entity:s,waste:!0,variant:"line"}):void 0].filter(k=>!!k),m=g.length?2:0;h.push(S("uhr","clock",0,0,o?5:8,2,{valign:"center"})),o&&h.push(S("preis","price",5,0,3,2,{entity:o.entity_id})),n?h.push(S("wetter","weather",0,2,8,6-m,{entity:n})):h[0].h=8-m;let f=[[8],[4,4],[3,3,2]][g.length-1]??[],u=0;g.forEach((k,v)=>{Object.assign(k,{x:u,y:8-m,w:f[v]}),u+=f[v]}),h.push(...g);let b=[i.length?S("termine","agenda",8,0,4,0,{calendars:i.slice(0,2),max:4}):void 0,d.length?S("raumklima","rooms",8,0,4,0,{rooms:d,columns:2}):void 0].filter(k=>!!k);if(b.length===2)Object.assign(b[0],{y:0,h:5}),Object.assign(b[1],{y:5,h:3});else if(b.length===1)Object.assign(b[0],{y:0,h:8});else for(let k of h)Object.assign(k,{x:k.x*1.5,w:k.w*1.5});return h.push(...b),h},ql=e=>Object.values(e?.states??{}).find(a=>a.entity_id.startsWith("binary_sensor.")&&["motion","occupancy","presence"].includes(a.attributes.device_class))?.entity_id,Yl=e=>{let a=t=>{let n=e?.states[t];return n?.state==="playing"?0:n?.state==="paused"?1:n?.attributes.media_title?2:3};return R(e,"media_player").sort((t,n)=>a(t)-a(n)).slice(0,3)},ns=[{id:"klingel",name:"Klingel \u2192 Vollbild",build:e=>({name:r("Klingel"),enabled:!0,entity:"",to:"on",kind:"alarm",camera:K(e,"camera"),title:r("Es klingelt"),where:r("Haust\xFCr"),max:120,hold_after:30})},{id:"bewegung",name:"Bewegung \u2192 Bild-im-Bild",build:e=>({name:r("Bewegung"),enabled:!0,entity:"",to:"on",kind:"live",camera:K(e,"camera"),title:r("Bewegung"),where:"",duration:30,cooldown:120})},{id:"geraet",name:"Ger\xE4t fertig \u2192 Hinweis",build:()=>({name:r("Ger\xE4t fertig"),enabled:!0,entity:"",from:"on",to:"off",kind:"info",icon:"washer",title:r("Waschmaschine fertig"),where:"",chip:r("W\xE4sche fertig")})},{id:"warnung",name:"Warnung \u2192 Vollbild",build:()=>({name:r("Warnung"),enabled:!0,entity:"",to:"on",kind:"info",icon:"warning",title:r("Warnung"),where:"",text_attribute:"headline",at_night:!0,duration:120})},{id:"seite",name:"Bewegung \u2192 Seite zeigen",build:(e,a)=>({name:r("Bewegung \u2192 Seite"),enabled:!0,entity:ql(e),to:"on",kind:"page",page:a?.pages[0]?.id,title:"",where:"",duration:60})},{id:"musik",name:"Musik \u2192 Cover",build:e=>({name:r("Musik"),enabled:!0,kind:"media",entities:Yl(e),title:"",where:""})}];var Ql,Jl=e=>Ql??=(async()=>{let a=[],t=async(n,i,s)=>{if(a.length>=200)return;let o;try{o=await e.callWS({type:"media_source/browse_media",media_content_id:n})}catch{return}for(let l of o.children??[]){let d=s?`${s}/${l.title}`:l.title;l.can_expand?i<2&&await t(l.media_content_id,i+1,d):(l.media_class==="music"||l.media_content_type?.startsWith("audio/"))&&a.push([l.media_content_id,d])}};return await t("media-source://media_source/local",0,""),a})(),ct=class extends C{constructor(){super(...arguments);this.sounds=[];this.media=[]}firstUpdated(){this.hass&&Jl(this.hass).then(t=>this.media=t)}emit(t,n){this.dispatchEvent(new CustomEvent("sounds-changed",{detail:{sounds:t,key:n}}))}render(){let t=this.sounds,n=(i,s,o)=>this.emit(t.map((l,d)=>d===i?{...l,[s]:o}:l),`sound-${t[i].id}-${s}`);return p`<h4>${r("Eigene T\xF6ne")}</h4>
      <p class="hint">${r("Audiodatei in HA unter Medien \u2192 Lokale Medien hochladen und hier ausw\xE4hlen \u2013 oder einen Link eintragen. Danach steht der Ton bei jedem Ereignis zur Wahl.")}</p>
      ${t.map((i,s)=>p`<div class="row">
          <input .value=${i.name} placeholder=${r("Name")} @input=${o=>n(s,"name",o.target.value)} />
          <input
            .value=${i.url}
            list="media"
            placeholder="media-source://…, /local/… ${r("oder")} https://…"
            @input=${o=>n(s,"url",o.target.value.trim())}
          />
          <button title=${r("Anh\xF6ren")} ?disabled=${!i.url} @click=${()=>{zt(i.id,70,{hass:this.hass,library:t})}}>${x("play")}</button>
          <button class="danger" title=${r("L\xF6schen")} @click=${()=>this.emit(t.filter((o,l)=>l!==s))}>${x("close")}</button>
        </div>`)}
      <datalist id="media">${this.media.map(([i,s])=>p`<option value=${i}>${s}</option>`)}</datalist>
      <button @click=${()=>this.emit([...t,{id:M("ton",t.map(i=>i.id)),name:r("Mein Ton"),url:""}])}>${r("+ Ton hinzuf\xFCgen")}</button>`}};ct.properties={hass:{attribute:!1},sounds:{attribute:!1},media:{state:!0}},ct.styles=D`
    :host {
      display: block;
    }
    h4 {
      margin: 16px 0 4px;
      font-size: 12px;
      text-transform: none;
      opacity: 0.7;
    }
    .hint {
      margin: 0 0 8px;
      font-size: 13px;
      opacity: 0.7;
    }
    .row {
      display: grid;
      grid-template-columns: minmax(0, 1fr) minmax(0, 2fr) auto auto;
      gap: 8px;
      margin: 8px 0;
    }
    input {
      min-width: 0;
      font: inherit;
      color: inherit;
      background: rgba(127, 127, 127, 0.12);
      border: 1px solid rgba(127, 127, 127, 0.3);
      border-radius: 8px;
      padding: 8px 8px;
    }
    button {
      font: inherit;
      font-size: 13px;
      color: inherit;
      background: rgba(127, 127, 127, 0.15);
      border: 1px solid rgba(127, 127, 127, 0.3);
      border-radius: 8px;
      padding: 4px 12px;
      cursor: pointer;
    }
    button .ic {
      width: 16px;
      height: 16px;
      vertical-align: -3px;
    }
    button.danger {
      color: var(--secondary-text-color);
    }
    button.danger:hover {
      color: var(--error-color, #e57373);
    }
    button:disabled {
      opacity: 0.4;
      cursor: default;
    }
  `;F("af-sound-library",ct);var pt=class extends C{constructor(){super(...arguments);this.pageId="";this.displayId="";this.selected=null;this.selection=[];this.orientation="landscape";this.grid=!0;this.scale=.5;this.resize=new ResizeObserver(()=>this.measure())}get stage(){let t=this.config?.displays.find(n=>n.id===this.displayId);return zi(Z[this.orientation],Ii(t?.theme??this.config?.design?.theme))}measure(){let t=this.stage,n=Math.max(320,window.innerHeight-220),i=Math.min(this.offsetWidth/t.w,n/t.h);i>0&&Math.abs(i-this.scale)>.001&&(this.scale=i)}willUpdate(t){t.has("orientation")&&this.measure()}connectedCallback(){super.connectedCallback(),this.resize.observe(this)}disconnectedCallback(){super.disconnectedCallback(),this.resize.disconnect()}emit(t,n){this.dispatchEvent(new CustomEvent(t,{detail:n}))}down(t,n,i,s,o){t.stopPropagation(),t.preventDefault();let l=document.activeElement;for(;l?.shadowRoot?.activeElement;)l=l.shadowRoot.activeElement;if(l?.blur?.(),s==="move"&&(t.shiftKey||t.metaKey||t.ctrlKey)){this.emit("select",{id:n.id,toggle:!0});return}let d=s==="move"&&this.selection.length>1&&this.selection.includes(n.id)?this.selection:[n.id];this.emit("select",{id:n.id,keep:d.length>1});let c=d.filter(h=>o[h]).map(h=>({id:h,pos:{...o[h]}}));this.drag={id:n.id,mode:s,x0:t.clientX,y0:t.clientY,orig:{...i},group:c},t.currentTarget.setPointerCapture(t.pointerId)}move(t){let n=this.drag;if(!n)return;let i=this.stage,s=wn((t.clientX-n.x0)/this.scale/((i.w-2*i.padX+i.gap)/i.cols)),o=wn((t.clientY-n.y0)/this.scale/((i.h-2*i.padY+i.gap)/i.rows)),l=n.orig;if(n.mode==="resize"){let g={x:l.x,y:l.y,w:Math.min(Math.max(Ze,l.w+s),i.cols-l.x),h:Math.min(Math.max(Ze,l.h+o),i.rows-l.y)};this.emit("move",{moves:[{id:n.id,...g}],done:!1});return}let d=n.group.map(g=>g.pos),c=Math.min(Math.max(s,-Math.min(...d.map(g=>g.x))),Math.min(...d.map(g=>i.cols-g.x-g.w))),h=Math.min(Math.max(o,-Math.min(...d.map(g=>g.y))),Math.min(...d.map(g=>i.rows-g.y-g.h)));this.emit("move",{moves:n.group.map(({id:g,pos:m})=>({id:g,x:m.x+c,y:m.y+h,w:m.w,h:m.h})),done:!1})}guides(t){let n=this.drag;if(!n)return{v:[],h:[]};let i=this.stage,s=new Set(n.group.map(m=>m.id)),o=m=>{let f=It(i,m);return{v:[f.left,f.left+f.width/2,f.left+f.width],h:[f.top,f.top+f.height/2,f.top+f.height]}},l=Object.entries(t).filter(([m])=>s.has(m)).map(([,m])=>o(m)),d=Object.entries(t).filter(([m])=>!s.has(m)).map(([,m])=>o(m)),c=(m,f)=>m.filter(u=>f.some(b=>Math.abs(u-b)<.5)),h=new Set,g=new Set;for(let m of l)for(let f of d)c(m.v,f.v).forEach(u=>h.add(u)),c(m.h,f.h).forEach(u=>g.add(u));return{v:[...h],h:[...g]}}up(){this.drag&&(this.emit("move",{moves:[],done:!0}),this.drag=void 0)}render(){let t=this.config?.pages.find(d=>d.id===this.pageId),n=this.scale,i=this.stage,s=qe(t?.widgets??[],this.orientation),o=this.guides(s),l=this.selection.length>1;return p`<div class="frame" style="width:${i.w*n}px;height:${i.h*n}px">
      <af-display
        preview
        .hass=${this.hass}
        .config=${this.config}
        display-id=${this.displayId}
        .fixedPage=${this.pageId}
        .forceOrientation=${this.orientation}
      ></af-display>
      <div class="edit" @pointerdown=${()=>this.emit("select",{id:null})} @pointermove=${this.move} @pointerup=${this.up} @pointercancel=${this.up}>
        ${this.grid?Array.from({length:i.cols*i.rows},(d,c)=>{let h=It(i,{x:c%i.cols,y:Math.floor(c/i.cols),w:1,h:1});return p`<i class="cell" style="left:${h.left*n}px;top:${h.top*n}px;width:${h.width*n}px;height:${h.height*n}px"
                ><b class="half v"></b><b class="half h"></b
              ></i>`}):y}
        ${(t?.widgets??[]).map(d=>{let c=s[d.id];if(!c)return y;let h=It(i,c),g=this.selected===d.id||this.selection.includes(d.id),m=!Ni(this.hass,d.show_if,{display:this.displayId,orientation:this.orientation});return p`<div
            class="box ${g?"sel":""} ${m?"hidden":""}"
            style="left:${h.left*n}px;top:${h.top*n}px;width:${h.width*n}px;height:${h.height*n}px"
            @pointerdown=${f=>this.down(f,d,c,"move",s)}
          >
            <span class="tag">${r(P[d.type]?.name??d.type)}${m?` \xB7 ${r("bedingt")}`:""}</span>
            ${g&&!l?p`<span class="handle" @pointerdown=${f=>this.down(f,d,c,"resize",s)}></span>`:y}
          </div>`})}
        ${o.v.map(d=>p`<i class="guide v" style="left:${d*n}px"></i>`)}
        ${o.h.map(d=>p`<i class="guide h" style="top:${d*n}px"></i>`)}
      </div>
    </div>`}};pt.properties={hass:{attribute:!1},config:{attribute:!1},pageId:{attribute:!1},displayId:{attribute:!1},selected:{attribute:!1},selection:{attribute:!1},orientation:{attribute:!1},scale:{state:!0},grid:{type:Boolean}},pt.styles=D`
    :host {
      display: block;
      user-select: none;
    }
    .frame {
      position: relative;
      margin: 0 auto;
      border-radius: 14px;
      overflow: hidden;
      background: #000;
      box-shadow: 0 10px 40px rgba(0, 0, 0, 0.35);
    }
    af-display {
      position: absolute;
      inset: 0;
      pointer-events: none;
    }
    .edit {
      position: absolute;
      inset: 0;
      touch-action: none;
    }
    .cell {
      position: absolute;
      border: 1px dashed rgba(255, 255, 255, 0.07);
      border-radius: 4px;
      pointer-events: none;
    }
    /* Halbe Zellen: feine Hilfslinien in der Mitte jeder Zelle */
    .cell .half {
      position: absolute;
      background: rgba(255, 255, 255, 0.04);
    }
    .cell .half.v {
      left: 50%;
      top: 0;
      bottom: 0;
      width: 1px;
    }
    .cell .half.h {
      top: 50%;
      left: 0;
      right: 0;
      height: 1px;
    }
    .box {
      position: absolute;
      border: 1px dashed rgba(255, 255, 255, 0.28);
      border-radius: 8px;
      cursor: grab;
      box-sizing: border-box;
      transition: border-color 0.15s;
    }
    .box:hover {
      border-color: rgba(255, 255, 255, 0.6);
    }
    .box.sel {
      border: 2px solid var(--primary-color, #f4b14a);
      background: rgba(217, 180, 95, 0.06);
      cursor: move;
    }
    .box.hidden {
      border-style: dotted;
      background: repeating-linear-gradient(45deg, rgba(255, 255, 255, 0.03) 0 8px, transparent 8px 16px);
    }
    .tag {
      position: absolute;
      left: 6px;
      top: 6px;
      font: 500 11px/1 system-ui, sans-serif;
      color: #fff;
      background: rgba(0, 0, 0, 0.55);
      padding: 4px 7px;
      border-radius: 6px;
      opacity: 0;
      transition: opacity 0.15s;
      pointer-events: none;
      white-space: nowrap;
    }
    .box:hover .tag,
    .box.sel .tag {
      opacity: 1;
    }
    .guide {
      position: absolute;
      pointer-events: none;
      background: #ff4fa3;
      opacity: 0.85;
    }
    .guide.v {
      top: 0;
      bottom: 0;
      width: 1px;
    }
    .guide.h {
      left: 0;
      right: 0;
      height: 1px;
    }
    .handle {
      position: absolute;
      right: -7px;
      bottom: -7px;
      width: 16px;
      height: 16px;
      border-radius: 50%;
      background: var(--primary-color, #f4b14a);
      border: 2px solid #fff;
      cursor: nwse-resize;
    }
  `;F("af-canvas",pt);var ut=["presets","home_ticker","home_ticker_speed","news_band","ticker_detail","ticker_look","cover_players","language"],be=e=>Object.fromEntries(Object.entries(e).filter(([a])=>!ut.includes(a))),He=(e,a)=>{let t=document.createElement("a");t.href=URL.createObjectURL(new Blob([a],{type:"text/yaml"})),t.download=e,t.click(),setTimeout(()=>URL.revokeObjectURL(t.href),1e3)},Ge=()=>new Promise(e=>{let a=document.createElement("input");a.type="file",a.accept=".yaml,.yml,.txt,text/yaml,text/plain",a.oncancel=()=>e(null),a.onchange=()=>{let t=a.files?.[0];if(!t)return e(null);t.text().then(e,()=>e(null))},a.click()}),Xl="sensor binary_sensor light switch media_player weather camera calendar todo person climate cover lock input_boolean input_number input_select input_text input_datetime button script automation scene vacuum fan alarm_control_panel device_tracker sun update number select event image lawn_mower valve water_heater humidifier siren timer counter".split(" "),ed=/(?<![\w/.-])([a-z_]+)\.([a-z0-9_]+)(?![\w.])/g,td=new Set(["service","action","perform_action"]),Jt=(e,a)=>{if(!a)return[];let t=new Set([...Xl,...Object.keys(a.states).map(o=>o.split(".")[0])]),n=a.services??{},i=new Set,s=o=>{if(typeof o=="string")for(let l of o.matchAll(ed))t.has(l[1])&&!a.states[l[0]]&&!n[l[1]]?.[l[2]]&&i.add(l[0]);else if(Array.isArray(o))o.forEach(s);else if(o&&typeof o=="object")for(let[l,d]of Object.entries(o))td.has(l)||s(d)};return s(e),[...i].sort()},is=(e,a,t)=>{let n=new RegExp(`(?<![\\w/.-])${a.replace(/\./g,"\\.")}(?![\\w.])`,"g"),i=s=>typeof s=="string"?s.replace(n,t):Array.isArray(s)?s.map(i):s&&typeof s=="object"?Object.fromEntries(Object.entries(s).map(([o,l])=>[o,i(l)])):s;return i(e)};var _e=e=>JSON.parse(JSON.stringify(e)),as=[["Zeit",["clock","date","dayclock","analog","wordclock","pixel","countdown","timer"]],["Wetter und Natur",["weather","radar","sky","air"]],["Zuhause",["rooms","status","warnings","activity","covers","vacuum","batteries","persons","map","pet","camera","doorlog","notifications"]],["Energie und Auto",["power","energyflow","price","consumers","balance","appliances","car","commute"]],["Alltag",["important","today","agenda","calendar","waste","todo","board","departures","qr","job"]],["Medien und Inhalte",["media","news","newsvideo","daily","summary","infoline","image","text","headline"]],["Werte und Diagramme",["value","list","gauge","chart","card"]]],nd=e=>{let a=i=>!!P[i]&&(e||i!=="card"),t=new Set(as.flatMap(([,i])=>i)),n=Object.keys(P).filter(i=>!t.has(i));return[...as,["Weitere",n]].map(([i,s])=>[i,s.filter(a)]).filter(([,i])=>i.length)},id=[["Ziehen","verschiebt eine Kachel"],["Punkt unten rechts","\xE4ndert die Gr\xF6\xDFe"],["Pfeiltasten","verschieben, mit \u21E7 Gr\xF6\xDFe \xE4ndern"],["\u21E7/\u2318-Klick","w\xE4hlt mehrere aus"],["\u2318C und \u2318V","kopieren und einf\xFCgen"],["\u2318D","dupliziert"],["\u232B","l\xF6scht"],["\u2318Z","macht r\xFCckg\xE4ngig"]],re=null,ss="input:not([type=checkbox], [type=radio], [type=range], [type=color]), textarea, [contenteditable]",ht=class extends C{constructor(){super(...arguments);this.pageId="";this.displayId="";this.hoverWidget="";this.find="";this.advanced=!1;this.widgetId=null;this.multi=[];this.pageImport=null;this.remap=null;this.menu="";this.layout="landscape";this.onCopy=t=>{if(t.composedPath()[0]?.matches?.(ss)||!this.selection.length)return;let i=this.selectedWidgets();t.preventDefault(),t.clipboardData?.setData("text/plain",ae({ambiframe_widgets:i},{lineWidth:120})),re=i,this.requestUpdate(),this.message={kind:"ok",text:i.length===1?r("Kachel kopiert."):r("{n} Kacheln kopiert.",{n:i.length})}};this.onPaste=t=>{if(t.composedPath()[0]?.matches?.(ss))return;let i=t.clipboardData?.getData("text/plain")??"";this.pasteText(i)?t.preventDefault():re&&(t.preventDefault(),this.pasteWidgets(re))};this.onKey=t=>{let n=t.composedPath()[0]?.matches?.("input, textarea, select, [contenteditable]"),i=t.metaKey||t.ctrlKey;if(!n&&this.widgetId){let s=Ze,o={ArrowLeft:[-s,0],ArrowRight:[s,0],ArrowUp:[0,-s],ArrowDown:[0,s]};if(t.key==="Delete"||t.key==="Backspace")t.preventDefault(),this.removeWidget();else if(t.key==="Escape")this.widgetId=null,this.multi=[];else if(o[t.key]){t.preventDefault();let[l,d]=o[t.key],c=Z[this.layout],g=(this.page?.widgets??[]).filter(m=>this.selection.includes(m.id)).map(m=>({id:m.id,pos:this.posOf(m)}));if(!g.length)return;if(t.shiftKey){let m=g[0].pos,f={...m,w:Math.min(Math.max(s,m.w+l),c.cols-m.x),h:Math.min(Math.max(s,m.h+d),c.rows-m.y)};this.updatePage(u=>this.setPos(u,g[0].id,f),"keys")}else g.every(({pos:f})=>f.x+l>=0&&f.x+f.w+l<=c.cols&&f.y+d>=0&&f.y+f.h+d<=c.rows)&&this.updatePage(f=>g.forEach(({id:u,pos:b})=>this.setPos(f,u,{...b,x:b.x+l,y:b.y+d})),"keys")}else i&&t.key.toLowerCase()==="d"&&(t.preventDefault(),this.duplicateWidget())}}}mutate(t,n=""){this.dispatchEvent(new CustomEvent("change",{detail:{fn:t,coalesce:n}}))}set message(t){t&&this.dispatchEvent(new CustomEvent("note",{detail:t}))}set coalesceKey(t){t||this.dispatchEvent(new CustomEvent("change-end"))}connectedCallback(){super.connectedCallback(),window.addEventListener("keydown",this.onKey),window.addEventListener("copy",this.onCopy),window.addEventListener("paste",this.onPaste)}disconnectedCallback(){super.disconnectedCallback(),window.removeEventListener("keydown",this.onKey),window.removeEventListener("copy",this.onCopy),window.removeEventListener("paste",this.onPaste)}render(){return this.config?this.renderPages():y}willUpdate(t){(t.has("pageId")||t.has("layout"))&&(this.multi=[]),this.config&&!this.config.pages.some(n=>n.id===this.pageId)&&(this.pageId=this.config.pages[0]?.id??""),this.widgetId&&!this.page?.widgets.some(n=>n.id===this.widgetId)&&(this.widgetId=null)}get selection(){let t=new Set(this.page?.widgets.map(n=>n.id));return this.widgetId?[this.widgetId,...this.multi.filter(n=>n!==this.widgetId&&t.has(n))]:[]}onSelect(t){let{id:n,toggle:i,keep:s}=t.detail,o=this.selection;if(!n)this.widgetId=null,this.multi=[];else if(i)if(o.includes(n)){let l=o.filter(d=>d!==n);this.widgetId=l[0]??null,this.multi=l.slice(1)}else this.widgetId?this.multi=[...this.multi,n]:this.widgetId=n;else s&&o.includes(n)?(this.widgetId=n,this.multi=o.filter(l=>l!==n)):(this.widgetId=n,this.multi=[])}selectedWidgets(){let t=this.selection;return _e((this.page?.widgets??[]).filter(n=>t.includes(n.id)))}async copyWidgets(t=this.selectedWidgets()){if(t.length){re=t,this.requestUpdate();try{await navigator.clipboard.writeText(ae({ambiframe_widgets:t},{lineWidth:120}))}catch{}this.message={kind:"ok",text:t.length===1?r("Kachel kopiert \u2013 mit \u2318V oder \u201EEinf\xFCgen\u201C auf einer Seite einsetzen."):r("{n} Kacheln kopiert \u2013 mit \u2318V oder \u201EEinf\xFCgen\u201C auf einer Seite einsetzen.",{n:t.length})}}}pasteWidgets(t){let n=this.page;if(!n||!t.length)return;let i=n.widgets.map(c=>c.id),s=[],{dx:o,dy:l}=this.pasteShift(n,t),d=n.widgets.some(c=>c.portrait);this.updatePage(c=>{for(let h of t){if(!h?.type||!P[h.type])continue;let g=_e(h);g.id=M(g.id||g.type,[...i,...s]),s.push(g.id),g.w=Math.min(Math.max(1,g.w??2),12),g.h=Math.min(Math.max(1,g.h??1),8),g.x=Math.min(Math.max(0,(g.x??0)+o),12-g.w),g.y=Math.min(Math.max(0,(g.y??0)+l),8-g.h),g.options??={},d?g.portrait||(g.portrait={x:0,y:Math.max(0,Z.portrait.rows-Math.min(g.h,Z.portrait.rows)),w:Z.portrait.cols,h:Math.min(g.h,Z.portrait.rows)}):delete g.portrait,c.widgets.push(g)}}),this.widgetId=s[0]??null,this.multi=s.slice(1)}pasteShift(t,n){let i=g=>n.every(m=>t.widgets.some(f=>f.x===m.x+g&&f.y===m.y+g&&f.type===m.type)),s=0;for(;i(s);)s++;if(s)return{dx:s,dy:s};let o=(g,m)=>n.every(f=>t.widgets.every(u=>f.x+g>=u.x+u.w||f.x+g+f.w<=u.x||f.y+m>=u.y+u.h||f.y+m+f.h<=u.y));if(o(0,0))return{dx:0,dy:0};let[l,d]=[Math.min(...n.map(g=>g.x)),Math.min(...n.map(g=>g.y))],[c,h]=[Math.max(...n.map(g=>g.x+g.w)),Math.max(...n.map(g=>g.y+g.h))];for(let g=-d;h+g<=8;g++)for(let m=-l;c+m<=12;m++)if(o(m,g))return{dx:m,dy:g};return{dx:0,dy:0}}pasteText(t){let n;try{n=ie(t)}catch{return!1}return Array.isArray(n?.ambiframe_widgets)?(this.pasteWidgets(n.ambiframe_widgets),!0):n?.ambiframe_page&&typeof n.ambiframe_page=="object"?(this.importPage(n.ambiframe_page),!0):!1}saveWidgetTemplate(){let t=this.selectedWidgets();if(!t.length)return;let n=prompt(r("Name der Vorlage"),t.length===1?r(P[t[0].type]?.name??t[0].type):r("{n} Kacheln",{n:t.length}));n?.trim()&&(this.mutate(i=>{let s=(i.templates??={}).widgets??=[],o=s.find(l=>l.name===n.trim());o?o.widgets=t:s.push({name:n.trim(),widgets:t})}),this.message={kind:"ok",text:r("Vorlage \u201E{name}\u201C gespeichert \u2013 unter \u201EEigene Vorlagen\u201C.",{name:n.trim()})})}savePageTemplate(){let t=this.page;if(!t)return;let n=prompt(r("Name der Seitenvorlage"),t.name);if(!n?.trim())return;let{id:i,name:s,...o}=_e(t);this.mutate(l=>{let d=(l.templates??={}).pages??=[],c=d.find(h=>h.name===n.trim());c?c.page=o:d.push({name:n.trim(),page:o})}),this.menu="",this.message={kind:"ok",text:r("Seitenvorlage \u201E{name}\u201C gespeichert \u2013 unter \u201E+ Neu\u201C.",{name:n.trim()})}}async exportPage(){let t=this.page;if(!t)return;let n=ae({ambiframe_page:t},{lineWidth:120});try{await navigator.clipboard.writeText(n),this.message={kind:"ok",text:r("Seite \u201E{name}\u201C als YAML kopiert \u2013 woanders mit \u201E+ Neu \u2192 Seite importieren\u201C oder \u2318V einsetzen.",{name:t.name})}}catch{this.pageImport=n,this.message={kind:"ok",text:r("Seite unten als YAML \u2013 zum Kopieren markieren.")}}}async importFile(){this.menu="";let t=await Ge();if(t!==null)try{let n=ie(t);this.importPage(n?.ambiframe_page??n)}catch(n){this.message={kind:"error",text:r("Import fehlgeschlagen: {error}",{error:String(n?.message??n)})}}}remapEntity(t,n){let i=this.remap;if(!i||!n.trim())return;this.mutate(o=>{let l=o.pages.findIndex(d=>d.id===i.page);l>=0&&(o.pages[l]=is(o.pages[l],t,n.trim()))});let s=i.missing.filter(o=>o!==t);this.remap=s.length?{...i,missing:s}:null}importPage(t,n){if(!Array.isArray(t.widgets)){this.message={kind:"error",text:r("Keine Seite erkannt (es fehlen \u201Ewidgets\u201C).")};return}let i=n??t.name??r("Importierte Seite"),s=M(se(i),this.config?.pages.map(d=>d.id)??[]),o={duration:30,background:{type:"none"},palette:"normal",..._e(t),id:s,name:i};this.mutate(d=>{d.pages.push(o),(d.displays.find(h=>h.id===this.displayId)??d.displays[0])?.playlist.push({page:s})}),this.pageId=s,this.widgetId=null,this.menu="",this.pageImport=null;let l=Jt(o,this.hass);this.remap=l.length?{page:s,missing:l}:null,this.message={kind:"ok",text:r("Seite \u201E{name}\u201C angelegt \u2013 Seiten-IDs in Aktionen ggf. anpassen.",{name:i})}}get page(){return this.config?.pages.find(t=>t.id===this.pageId)}get widget(){return this.page?.widgets.find(t=>t.id===this.widgetId)}updatePage(t,n=""){let i=this.pageId;this.mutate(s=>{let o=s.pages.find(l=>l.id===i);o&&t(o)},n)}posOf(t){return this.layout==="landscape"?{x:t.x,y:t.y,w:t.w,h:t.h}:qe(this.page?.widgets??[],"portrait")[t.id]??{x:0,y:0,w:Z.portrait.cols,h:1}}setPos(t,n,i){let s=t.widgets.find(o=>o.id===n);if(s){if(this.layout==="landscape"){Object.assign(s,i);return}if(t.widgets.some(o=>!o.portrait)){let o=qe(t.widgets,"portrait");for(let l of t.widgets)l.portrait??=o[l.id]??{x:0,y:Z.portrait.rows-1,w:Z.portrait.cols,h:1}}s.portrait={...i}}}updateWidget(t,n=""){let i=this.widgetId;this.updatePage(s=>{let o=s.widgets.find(l=>l.id===i);o&&t(o)},n)}addPage(t){let n=J.find(o=>o.id===t)??J[0],i=n.id==="leer"?r("Neue Seite"):r(n.name),s=M(se(i),this.config?.pages.map(o=>o.id)??[]);this.mutate(o=>{o.pages.push({id:s,name:i,...n.build(this.hass)}),(o.displays.find(d=>d.id===this.displayId)??o.displays[0])?.playlist.push({page:s})}),this.pageId=s,this.widgetId=null,this.menu=""}get targetDisplay(){return this.config?.displays.find(t=>t.id===this.displayId)??this.config?.displays[0]}showOnDisplay(){let t=this.page,n=this.targetDisplay?.id;!t||!n||(this.mutate(i=>i.displays.find(s=>s.id===n)?.playlist.push({page:t.id})),this.message={kind:"ok",text:r("\u201E{page}\u201C l\xE4uft jetzt auf \u201E{name}\u201C \u2013 Dauer und \u201EWann?\u201C unter Inhalte.",{page:t.name,name:this.targetDisplay.name})})}duplicatePage(){let t=this.page;if(!t)return;let n=M(`${t.id}_kopie`,this.config?.pages.map(o=>o.id)??[]),i=(this.config?.displays??[]).filter(o=>o.playlist.some(l=>l.page===t.id)).map(o=>o.name);this.mutate(o=>{o.pages.push({..._e(t),id:n,name:`${t.name} (Kopie)`});let l=o.displays.filter(d=>d.playlist.some(c=>c.page===t.id));for(let d of l){let c=d.playlist.findIndex(h=>h.page===t.id);d.playlist.splice(c+1,0,{..._e(d.playlist[c]),page:n})}l.length||(o.displays.find(d=>d.id===this.displayId)??o.displays[0])?.playlist.push({page:n})});let s=i.length?i.join(", "):(this.config?.displays.find(o=>o.id===this.displayId)??this.config?.displays[0])?.name;s&&(this.message={kind:"ok",text:r("Kopie l\xE4uft auf: {list} \u2013 wie das Original, direkt dahinter.",{list:s})}),this.pageId=n}removePage(){let t=this.page;if(!t)return;if((this.config?.pages.length??0)<=1){this.message={kind:"error",text:r("Die letzte Seite l\xE4sst sich nicht l\xF6schen \u2013 lege vorher eine andere an.")};return}let n=[],i=[];this.mutate(o=>{o.pages=o.pages.filter(d=>d.id!==t.id);let l=o.events.filter(d=>(d.kind==="page"||d.kind==="control"&&d.action==="page")&&d.page===t.id);n=l.map(d=>d.name||d.title||d.id),o.events=o.events.filter(d=>!l.includes(d));for(let d of o.events)d.page===t.id&&delete d.page;for(let d of o.displays)d.playlist=d.playlist.filter(c=>c.page!==t.id),d.playlist.length||(d.playlist=[{page:o.pages[0].id}],i.push(d.name)),d.night?.page===t.id&&delete d.night.page,Array.isArray(d.events)&&(d.events=d.events.filter(c=>!l.some(h=>h.id===c)));for(let d of o.pages)for(let c of d.widgets)for(let h of["tap_action","hold_action"])c[h]?.action==="page"&&c[h]?.page===t.id&&delete c[h]}),this.widgetId=null;let s=n.length?r("Seite \u201E{name}\u201C und der Moment \u201E{events}\u201C, der sie zeigt, gel\xF6scht \u2013 mit \u21B6 zur\xFCckholen.",{name:t.name,events:n.join("\u201C, \u201E")}):r("Seite \u201E{name}\u201C gel\xF6scht \u2013 mit \u21B6 zur\xFCckholen.",{name:t.name});this.message={kind:"ok",text:i.length?`${s} ${r("{list} zeigt jetzt \u201E{page}\u201C, weil dort sonst keine Seite mehr liefe.",{list:i.join(", "),page:this.config?.pages[0]?.name??""})}`:s}}place(t){let n=this.page;if(!n)return null;let[i,s]=P[t].size,o=(l,d)=>n.widgets.some(c=>l<c.x+c.w&&l+i>c.x&&d<c.y+c.h&&d+s>c.y);for(let l=0;l+s<=8;l++)for(let d=0;d+i<=12;d++)if(!o(d,l))return{id:M(t,n.widgets.map(c=>c.id)),type:t,x:d,y:l,w:i,h:s,options:Qt(t,this.hass)};return{id:M(t,n.widgets.map(l=>l.id)),type:t,x:0,y:0,w:i,h:s,options:Qt(t,this.hass)}}withGhost(t){let n=this.hoverWidget?this.place(this.hoverWidget):null;return n?{...t,pages:t.pages.map(i=>i.id===this.pageId?{...i,widgets:[...i.widgets,n]}:i)}:t}addWidget(t){this.hoverWidget="";let n=this.page;if(!n)return;let[i,s]=P[t].size,o=M(t,n.widgets.map(c=>c.id)),l=(c,h)=>n.widgets.some(g=>c<g.x+g.w&&c+i>g.x&&h<g.y+g.h&&h+s>g.y),d={x:0,y:0};e:for(let c=0;c+s<=8;c++)for(let h=0;h+i<=12;h++)if(!l(h,c)){d={x:h,y:c};break e}this.updatePage(c=>{let h={id:o,type:t,...d,w:i,h:s,options:Qt(t,this.hass)};if(c.widgets.some(g=>g.portrait)){let g=Z.portrait,m=Math.min(g.cols,Math.max(2,Math.round(i*g.cols/12))),f=(b,k)=>c.widgets.some(v=>v.portrait&&b<v.portrait.x+v.portrait.w&&b+m>v.portrait.x&&k<v.portrait.y+v.portrait.h&&k+s>v.portrait.y),u={x:0,y:Math.max(0,g.rows-s)};e:for(let b=0;b+s<=g.rows;b++)for(let k=0;k+m<=g.cols;k++)if(!f(k,b)){u={x:k,y:b};break e}h.portrait={...u,w:m,h:Math.min(s,g.rows)}}c.widgets.push(h)}),this.widgetId=o,this.menu=""}duplicateWidget(){let t=this.selectedWidgets();if(!t.length)return;let n=this.page?.widgets.map(s=>s.id)??[],i=[];this.updatePage(s=>{for(let o of t){let l=M(o.id,[...n,...i]);i.push(l);let d={..._e(o),id:l,x:Math.min(o.x+1,12-o.w),y:Math.min(o.y+1,8-o.h)};o.portrait&&(d.portrait={...o.portrait,x:Math.min(o.portrait.x+1,8-o.portrait.w),y:Math.min(o.portrait.y+1,12-o.portrait.h)}),s.widgets.push(d)}}),this.widgetId=i[0]??null,this.multi=i.slice(1)}removeWidget(){let t=this.selection;t.length&&(this.updatePage(n=>n.widgets=n.widgets.filter(i=>!t.includes(i.id))),this.widgetId=null,this.multi=[])}onMove(t){let{moves:n,done:i}=t.detail;if(i){this.coalesceKey="";return}let s=n.filter(o=>{let l=this.page?.widgets.find(c=>c.id===o.id);if(!l)return!1;let d=this.posOf(l);return d.x!==o.x||d.y!==o.y||d.w!==o.w||d.h!==o.h});s.length&&this.updatePage(o=>s.forEach(({id:l,...d})=>this.setPos(o,l,d)),`drag-${n[0]?.id}-${this.layout}`)}form(t,n,i,s){return p`<af-form
      .hass=${this.hass}
      .advanced=${this.advanced}
      .fields=${t}
      .value=${n}
      @value-changed=${o=>{!o.detail?.value||typeof o.detail.value!="object"||Array.isArray(o.detail.value)||(i(o.detail.value),this.coalesceKey=s)}}
    ></af-form>`}renderPages(){let t=this.config,n=t.displays.find(o=>o.id===this.displayId),i=new Set(n?.playlist.map(o=>o.page)),s=this.widget;return p`<h1 class="sr">${this.page?.name??r("Seiten")}</h1><div class="pages">
      <aside class="list">
        <div class="head">
          <h2>${r("Seiten")}</h2>
          <span class="rel">
            <button class="small" @click=${()=>this.menu=this.menu==="page"?"":"page"}>${r("+ Neu")}</button>
            ${this.menu==="page"?p`<div class="menu">
                  ${J.map(o=>p`<button @click=${()=>this.addPage(o.id)}>${r(o.name)}</button>`)}
                  ${t.templates?.pages?.length?p`<div class="sep">${r("Eigene Vorlagen")}</div>
                        ${t.templates.pages.map((o,l)=>p`<div class="menu-row">
                            <button @click=${()=>this.importPage(o.page,o.name)}>${o.name}</button>
                            <button
                              class="x"
                              title=${r("Vorlage l\xF6schen")}
                              @click=${()=>this.mutate(d=>d.templates.pages.splice(l,1))}
                            >
                              ${x("close")}
                            </button>
                          </div>`)}`:y}
                  <div class="sep"></div>
                  <button @click=${()=>(this.pageImport="",this.menu="")}>${r("Seite importieren \u2026")}</button>
                  <button @click=${()=>{this.importFile()}}>${r("Seite aus Datei \u2026")}</button>
                </div>`:y}
          </span>
        </div>
        ${this.remap?p`<div class="import-box remap">
              <span>${r("Diese Entit\xE4ten gibt es bei dir nicht \u2013 eigene w\xE4hlen:")}</span>
              ${this.remap.missing.map(o=>{let l=o.split(".")[0],d=`af-ent-${l}`;return p`<label
                  ><code>${o}</code>
                  <input
                    list=${d}
                    placeholder=${`${l}.\u2026`}
                    @change=${c=>this.remapEntity(o,c.target.value)}
                  />
                </label>`})}
              ${[...new Set(this.remap.missing.map(o=>o.split(".")[0]))].map(o=>p`<datalist id=${`af-ent-${o}`}>${Object.keys(this.hass?.states??{}).filter(l=>l.startsWith(`${o}.`)).map(l=>p`<option value=${l}></option>`)}</datalist>`)}
              <span><button class="small" @click=${()=>this.remap=null}>${r("Sp\xE4ter")}</button></span>
            </div>`:y}
        ${this.pageImport!==null?p`<div class="import-box">
              <textarea
                class="code import"
                rows="8"
                placeholder="ambiframe_page: …"
                .value=${this.pageImport}
                @input=${o=>this.pageImport=o.target.value}
              ></textarea>
              <span>
                <button
                  class="small"
                  @click=${()=>{try{let o=ie(this.pageImport??"");this.importPage(o?.ambiframe_page??o)}catch(o){this.message={kind:"error",text:r("Import fehlgeschlagen: {error}",{error:String(o?.message??o)})}}}}
                >
                  ${r("Importieren")}
                </button>
                <button class="small" @click=${()=>this.pageImport=null}>${r("Abbrechen")}</button>
              </span>
            </div>`:y}
        <details class="all-pages">
        <summary>${this.page?.name??r("Seiten")}</summary>
        <div class="entries">
        ${t.pages.map(o=>p`<button class="entry ${o.id===this.pageId?"on":""}" aria-current=${o.id===this.pageId?"true":"false"} @click=${l=>(this.pageId=o.id,this.widgetId=null,l.currentTarget.closest("details").open=!1)}>
            <span class="name">${o.name}</span>
            <span class="meta"
              >${[o.background?.type==="photo"?r("Foto"):"",o.palette==="night"?r("Nacht"):"",o.show_if?.length?r("bedingt"):"",i.has(o.id)?"":r("nicht in Wiedergabe")].filter(Boolean).join(" \xB7 ")||`${o.duration} s`}</span
            >
          </button>`)}
        </div>
        </details>
      </aside>
      <aside class="catalog">
        <details class="add" ?open=${window.innerWidth>760||!this.page?.widgets.length||!!this.find}>
        <summary><h2>${r("Kachel hinzuf\xFCgen")}</h2></summary>
        <input
          class="find"
          type="search"
          placeholder=${r("Kachel suchen")}
          aria-label=${r("Kachel suchen")}
          .value=${this.find}
          @input=${o=>this.find=o.target.value}
        />
        <p class="hint by-mouse">${r("Mit der Maus dar\xFCberfahren zeigt die Kachel in der Seite, Klicken f\xFCgt sie hinzu.")}</p>
        <div @mouseleave=${()=>this.hoverWidget=""}>
          ${nd(this.advanced).map(([o,l])=>[o,l.filter(d=>r(P[d].name).toLowerCase().includes(this.find.trim().toLowerCase()))]).filter(([,o])=>o.length).map(([o,l])=>p`<div class="palette">
                <span class="glabel">${r(o)}</span>
                <span class="chips">
                  ${l.map(d=>p`<button
                        class="chip pick"
                        @mouseenter=${()=>this.hoverWidget=d}
                        @focus=${()=>this.hoverWidget=d}
                        @blur=${()=>this.hoverWidget=""}
                        @click=${()=>this.addWidget(d)}
                      >
                        <span class="mini" aria-hidden="true"><i style="width:${P[d].size[0]/12*100}%;height:${P[d].size[1]/8*100}%"></i>${L(P[d].icon)}</span>${r(P[d].name)}
                      </button>`)}
                </span>
              </div>`)}
        </div>
        ${t.templates?.widgets?.length?p`<div class="palette">
              <span class="hint">${r("Eigene Vorlagen:")}</span>
              ${(t.templates?.widgets??[]).map((o,l)=>p`<span class="chip tpl">
                  <button @click=${()=>this.pasteWidgets(o.widgets)}>${o.name}</button>
                  <button
                    class="x"
                    title=${r("Vorlage l\xF6schen")}
                    @click=${()=>this.mutate(d=>d.templates.widgets.splice(l,1))}
                  >
                    ${x("close")}
                  </button>
                </span>`)}
            </div>`:y}
        </details>
      </aside>
      <section class="stage">
        <div class="row-head">
          <span class="seg">
            ${["landscape","portrait"].map(o=>p`<button class="small ${this.layout===o?"on":""}" aria-pressed=${this.layout===o?"true":"false"} @click=${()=>this.layout=o}>${o==="landscape"?r("Quer"):r("Hoch")}</button>`)}
          </span>
          ${re?p`<button class="small" title=${r("Einf\xFCgen (\u2318V)")} @click=${()=>this.pasteWidgets(re)}>
                ${r("Einf\xFCgen")} (${re.length===1?r(P[re[0].type]?.name??re[0].type):r("{n} Kacheln",{n:re.length})})
              </button>`:y}
          ${this.layout==="portrait"?this.page?.widgets.some(o=>o.portrait)?p`<span class="hint"
                  >${r("Eigene Hochformat-Anordnung")} ·
                  <button class="small" @click=${()=>this.updatePage(o=>o.widgets.forEach(l=>delete l.portrait))}>${r("Automatisch anordnen")}</button></span
                >`:p`<span class="hint">${r("Automatisch gestapelt \u2013 verschieben legt eine eigene Anordnung an")}</span>`:y}
        </div>
        <af-canvas
          .hass=${this.hass}
          .config=${this.withGhost(t)}
          .pageId=${this.pageId}
          .displayId=${this.displayId}
          .orientation=${this.layout}
          .selected=${this.widgetId}
          .selection=${this.selection}
          @select=${this.onSelect}
          @move=${this.onMove}
        ></af-canvas>
        <details class="keys">
          <summary title=${r("Tastenk\xFCrzel")} aria-label=${r("Tastenk\xFCrzel")}>?</summary>
          <dl>
            ${id.map(([o,l])=>p`<dt>${r(o)}</dt><dd>${r(l)}</dd>`)}
          </dl>
        </details>
      </section>
      <aside class="inspector">
        ${this.selection.length>1?p`<div class="head">
                <h2>${r("{n} Kacheln ausgew\xE4hlt",{n:this.selection.length})}</h2>
              </div>
              <p class="actions-row">
                <button class="small" @click=${()=>{this.copyWidgets()}}>${r("Kopieren")}</button>
                <button class="small" @click=${this.duplicateWidget}>${r("Duplizieren")}</button>
                <button class="small" @click=${this.saveWidgetTemplate}>${r("Als Vorlage")}</button>
                <button class="small danger" @click=${this.removeWidget}>${r("L\xF6schen")}</button>
              </p>
              <p class="hint">${r("Ziehen oder Pfeiltasten verschieben alle gemeinsam. \u21E7/\u2318-Klick nimmt eine heraus, Esc hebt die Auswahl auf.")}</p>`:s?p`<div class="head">
                <h2>${L(P[s.type]?.icon)} ${r(P[s.type]?.name??s.type)}</h2>
                <span>
                  <button class="small" @click=${()=>{this.copyWidgets()}} title=${r("Kopieren (\u2318C)")}>${r("Kopieren")}</button>
                  ${this.advanced?p`<button class="small" @click=${this.saveWidgetTemplate} title=${r("Als eigene Vorlage speichern")}>${r("Vorlage")}</button>`:y}
                  <button class="small" @click=${this.duplicateWidget} title=${r("Duplizieren")}>${r("Duplizieren")}</button>
                  <button class="small danger" @click=${this.removeWidget} title=${r("L\xF6schen")}>${r("L\xF6schen")}</button>
                </span>
              </div>
              <div class="pos" ?hidden=${!this.advanced}>
                ${["x","y","w","h"].map(o=>{let l=Z[this.layout],d=this.posOf(s);return p`<label
                    >${r({x:"Spalte",y:"Zeile",w:"Breite",h:"H\xF6he"}[o])}
                    <input
                      type="number"
                      min=${o==="w"||o==="h"?1:0}
                      max=${o==="x"||o==="w"?l.cols:l.rows}
                      .value=${String(d[o])}
                      @input=${c=>{let h=Number(c.target.value);Number.isFinite(h)&&this.updatePage(g=>this.setPos(g,s.id,{...d,[o]:h}),`pos-${o}-${this.layout}`)}}
                  /></label>`})}
              </div>
              ${this.form(Qa,s.options,o=>this.updateWidget(l=>l.options=o,`opt-${s.id}`),`opt-${s.id}`)}
              <h3>${r("Einstellungen")}</h3>
              ${this.form(Ba[s.type]??[],s.options,o=>this.updateWidget(l=>l.options=o,`opt-${s.id}`),`opt-${s.id}`)}
              <details class="sect" ?open=${!!s.show_if?.length}>
              <summary>${r("Sichtbarkeit")}<small>${s.show_if?.length?r("{n} Bedingungen",{n:s.show_if.length}):r("immer")}</small></summary>
              ${this.form([{key:"show_if",label:"Nur anzeigen wenn \u2026",type:"conditions"}],{show_if:s.show_if},o=>this.updateWidget(l=>l.show_if=o.show_if??[],`if-${s.id}`),`if-${s.id}`)}
              </details>
              <details class="sect">
              <summary>${r("Darstellung")}<small>${s.look&&Object.keys(s.look).length?r("angepasst"):r("wie die Seite")}</small></summary>
              ${this.form(Va,{look:s.look},o=>this.updateWidget(l=>{o.look&&Object.keys(o.look).length?l.look=o.look:delete l.look},`look-${s.id}`),`look-${s.id}`)}
              </details>
              <details class="sect">
              <summary>${r("Antippen")}<small>${s.tap_action?.action||s.hold_action?.action?r("eigene Aktion"):r("Standard")}</small></summary>
              ${this.form(Ya,{tap_action:s.tap_action,hold_action:s.hold_action},o=>this.updateWidget(l=>{for(let d of["tap_action","hold_action"])o[d]?.action?l[d]=o[d]:delete l[d]},`act-${s.id}`),`act-${s.id}`)}
              </details>`:this.page?p`<div class="head">
                  <h2>${r("Seite")}</h2>
                  <span>
                    ${this.advanced?p`<button class="small" @click=${()=>{this.exportPage()}} title=${r("Als YAML kopieren")}>${r("Exportieren")}</button>
                          <button class="small" @click=${()=>He(`ambiframe-${this.page.id}.yaml`,ae({ambiframe_page:this.page},{lineWidth:120}))} title=${r("Als Datei speichern")}>${r("Datei")}</button>
                          <button class="small" @click=${this.savePageTemplate} title=${r("Als eigene Seitenvorlage speichern")}>${r("Vorlage")}</button>`:y}
                    ${this.targetDisplay&&!this.targetDisplay.playlist.some(o=>o.page===this.page.id)?p`<button class="small primary" @click=${this.showOnDisplay}>${r("Auf \u201E{name}\u201C zeigen",{name:this.targetDisplay.name})}</button>`:y}
                    <button class="small" @click=${this.duplicatePage}>${r("Duplizieren")}</button>
                    <button class="small danger" @click=${this.removePage}>${r("L\xF6schen")}</button>
                  </span>
                </div>
                ${this.form(Ja,this.page,o=>this.updatePage(l=>Object.assign(l,o,{widgets:l.widgets,id:l.id}),`page-${this.pageId}`),`page-${this.pageId}`)}
                <p class="hint">${r("Tipp: Eine Kachel anklicken, um sie zu bearbeiten.")}</p>`:p`<p class="hint">${r("Noch keine Seite \u2013 oben \u201E+ Neu\u201C.")}</p>`}
      </aside>
    </div>`}};ht.properties={hoverWidget:{state:!0},find:{state:!0},hass:{attribute:!1},config:{attribute:!1},pageId:{attribute:!1},displayId:{attribute:!1},advanced:{attribute:!1},widgetId:{state:!0},multi:{state:!0},clip:{state:!0},pageImport:{state:!0},remap:{state:!0},menu:{state:!0},layout:{state:!0}},ht.styles=D`
    details.sect {
      border-top: 1px solid var(--divider-color, rgba(127, 127, 127, 0.2));
      margin-top: 8px;
    }
    details.sect > summary {
      display: flex;
      align-items: baseline;
      gap: 8px;
      padding: 12px 0;
      min-height: 24px;
      font-weight: 600;
      cursor: pointer;
      list-style: none;
    }
    details.sect > summary::before {
      content: "›";
      display: inline-block;
      width: 10px;
      transition: transform 0.15s;
    }
    details.sect[open] > summary::before {
      transform: rotate(90deg);
    }
    /* Tastenkürzel hinter „?“ – und nur, wo es Maus und Tastatur gibt */
    .keys summary {
      display: grid;
      place-items: center;
      width: 32px;
      height: 32px;
      border: 1px solid var(--divider-color, rgba(127, 127, 127, 0.3));
      border-radius: 50%;
      list-style: none;
      cursor: pointer;
      color: var(--secondary-text-color);
    }
    .keys dl {
      display: grid;
      grid-template-columns: auto 1fr;
      gap: 4px 16px;
      margin: 8px 0 0;
      font-size: 13px;
    }
    .keys dd {
      margin: 0;
      color: var(--secondary-text-color);
    }
    @media (hover: none) {
      .keys,
      .by-mouse {
        display: none;
      }
    }
    .sr {
      position: absolute;
      width: 1px;
      height: 1px;
      overflow: hidden;
      clip-path: inset(50%);
    }
    details.sect > summary small {
      margin-left: auto;
      font-weight: 400;
      color: var(--secondary-text-color);
    }
    :host {
      display: block;
      color: var(--primary-text-color, #eee);
      font-size: 14px;
    }
    button,
    .button,
    select {
      font: inherit;
      color: var(--primary-text-color);
      background: var(--card-background-color, #1c1c1c);
      border: 1px solid var(--divider-color, rgba(127, 127, 127, 0.25));
      border-radius: 8px;
      padding: 8px 16px;
      cursor: pointer;
      text-decoration: none;
    }
    button:disabled {
      opacity: 0.4;
      cursor: default;
    }
    .tab.on,
    .primary,
    .theme.on {
      background: var(--primary-color, #f4b14a);
      border-color: var(--primary-color, #f4b14a);
      color: var(--text-primary-color, #0f1012);
    }
    button:hover:not(:disabled) {
      border-color: color-mix(in srgb, var(--primary-text-color) 24%, transparent);
    }
    :is(button, input, select, textarea, summary):focus-visible {
      outline: 2px solid color-mix(in srgb, #ee9a1f 70%, var(--primary-text-color));
      outline-offset: 2px;
    }
    /* Ausgewählte Seite: ruhige Fläche und der Bernstein-Punkt wie im Logo */
    .entry.on {
      background: color-mix(in srgb, var(--primary-text-color) 8%, var(--card-background-color, #1c1c1c));
      border-color: color-mix(in srgb, var(--primary-color, #f4b14a) 60%, transparent);
    }
    .entry.on .name::before {
      content: "";
      display: inline-block;
      width: 6px;
      height: 6px;
      margin-right: 8px;
      border-radius: 50%;
      background: var(--primary-color, #f4b14a);
      vertical-align: middle;
    }
    .icon {
      padding: 8px 12px;
      font-size: 15px;
    }
    .small {
      padding: 4px 12px;
      font-size: 13px;
    }
    .danger {
      color: var(--secondary-text-color);
    }
    .danger:hover {
      color: var(--error-color, #e57373);
    }
    .dashed {
      border-style: dashed;
      align-self: flex-start;
    }
    .msg {
      margin: 12px 16px 0;
      padding: 12px 16px;
      border-radius: 10px;
      white-space: pre-wrap;
      cursor: pointer;
    }
    .msg.ok {
      background: color-mix(in srgb, var(--success-color, #81c784) 16%, transparent);
    }
    .msg.error {
      background: color-mix(in srgb, var(--error-color, #e57373) 18%, transparent);
    }
    main {
      padding: 16px;
    }
    .hint {
      color: var(--secondary-text-color);
      font-size: 13px;
    }
    h2 {
      margin: 0;
      font-size: 15px;
      font-weight: 600;
    }
    h3 {
      margin: 16px 0 8px;
      font-size: 14px;
      font-weight: 600;
      color: var(--secondary-text-color);
    }
    .ic {
      width: 1.1em;
      height: 1.1em;
      vertical-align: -0.2em;
    }
    /* Ein Scrollbereich für alles; die Seite bleibt beim Scrollen durch Katalog und Einstellungen stehen */
    .pages {
      display: grid;
      grid-template: "list stage inspector" auto "catalog stage inspector" 1fr / 248px minmax(0, 1fr) 380px;
      gap: 16px;
      align-items: start;
    }
    .list {
      grid-area: list;
    }
    .catalog {
      grid-area: catalog;
    }
    .stage {
      grid-area: stage;
      position: sticky;
      top: 0;
    }
    .inspector {
      grid-area: inspector;
    }
    @media (max-width: 1250px) {
      .pages {
        grid-template: "list stage" auto "catalog stage" auto "catalog inspector" 1fr / 230px minmax(0, 1fr);
      }
      .stage {
        position: static;
      }
    }
    aside,
    section {
      background: var(--card-background-color, #1c1c1c);
      border: 1px solid var(--divider-color, rgba(127, 127, 127, 0.2));
      border-radius: 14px;
      padding: 12px;
    }
    .stage {
      background: transparent;
      border: 0;
      padding: 0;
    }
    .head,
    .row-head {
      display: flex;
      justify-content: space-between;
      align-items: center;
      gap: 8px;
      font-weight: 500;
      margin-bottom: 8px;
    }
    .rel {
      position: relative;
    }
    .menu {
      position: absolute;
      right: 0;
      top: 32px;
      z-index: 10;
      display: flex;
      flex-direction: column;
      gap: 4px;
      padding: 8px;
      border-radius: 12px;
      background: var(--card-background-color, #222);
      border: 1px solid var(--divider-color, rgba(127, 127, 127, 0.3));
      box-shadow: 0 10px 30px rgba(0, 0, 0, 0.35);
      min-width: 220px;
    }
    .menu button {
      text-align: left;
      border-radius: 8px;
    }
    .entry {
      display: block;
      width: 100%;
      text-align: left;
      border-radius: 10px;
      margin-top: 8px;
      padding: 8px 12px;
    }
    .entry .name {
      display: block;
      font-weight: 500;
    }
    .entry .meta {
      display: block;
      font-size: 12px;
      opacity: 0.7;
      margin-top: 2px;
      /* lange Entitäten (binary_sensor.…) umbrechen statt über den Rand zu laufen */
      overflow-wrap: anywhere;
    }
    .entry.off {
      opacity: 0.55;
    }
    .find {
      font: inherit;
      color: var(--primary-text-color);
      background: var(--card-background-color, #1c1c1c);
      border: 1px solid var(--divider-color, rgba(127, 127, 127, 0.25));
      border-radius: 8px;
      padding: 8px 12px;
      width: min(320px, 100%);
      box-sizing: border-box;
    }
    .palette {
      display: flex;
      flex-wrap: wrap;
      gap: 8px 12px;
      align-items: baseline;
      margin-top: 8px;
    }
    .palette .glabel {
      width: 100%;
      margin-top: 8px;
      color: var(--secondary-text-color);
    }
    .palette .chips {
      flex: 1;
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(96px, 1fr));
      gap: 6px;
    }
    /* Kachel im Katalog: wie viel Platz sie auf der Seite einnimmt, mit ihrem Symbol */
    .chip.pick {
      display: grid;
      gap: 6px;
      align-content: start;
      padding: 6px;
      font-size: 12px;
      line-height: 1.25;
      text-align: left;
      overflow-wrap: anywhere;
    }
    .mini {
      position: relative;
      display: grid;
      place-items: center;
      aspect-ratio: 12 / 8;
      border-radius: 5px;
      background: color-mix(in srgb, var(--primary-text-color) 7%, transparent);
    }
    .mini i {
      position: absolute;
      top: 0;
      left: 0;
      border-radius: 5px;
      background: color-mix(in srgb, var(--primary-color, #f4b14a) 38%, transparent);
    }
    .mini .ic {
      position: relative;
      width: 20px;
      height: 20px;
    }
    /* Seitenliste zugeklappt: der Katalog darunter ist ohne Scrollen zu sehen */
    .all-pages > summary {
      padding: 8px 12px;
      border: 1px solid var(--divider-color, rgba(127, 127, 127, 0.25));
      border-radius: 8px;
      font-weight: 600;
      cursor: pointer;
    }
    .add > summary {
      cursor: pointer;
      margin-bottom: 8px;
    }
    .add > summary h2 {
      display: inline;
    }
    .chip {
      padding: 4px 12px;
      font-size: 13px;
    }
    .chip.accent {
      border-color: var(--primary-color);
    }
    .chip.tpl {
      display: inline-flex;
      align-items: center;
      gap: 2px;
      padding: 0;
      border: 1px solid var(--divider-color, rgba(127, 127, 127, 0.3));
      border-radius: 8px;
    }
    .chip.tpl button {
      border: 0;
      background: transparent;
      padding: 4px 4px 4px 12px;
      font-size: 13px;
    }
    .chip.tpl button.x,
    .menu-row .x {
      padding: 4px 8px 4px 4px;
      opacity: 0.55;
    }
    .menu .sep {
      margin: 8px 4px 2px;
      font-size: 12px;
      text-transform: none;
      color: var(--secondary-text-color);
      border-top: 1px solid var(--divider-color, rgba(127, 127, 127, 0.25));
      padding-top: 8px;
    }
    .menu-row {
      display: flex;
      gap: 2px;
    }
    .menu-row button:first-child {
      flex: 1;
    }
    .import-box {
      display: flex;
      flex-direction: column;
      gap: 8px;
      margin: 8px 0;
    }
    .remap label {
      display: grid;
      gap: 4px;
      font-size: 13px;
    }
    .remap code {
      opacity: 0.75;
    }
    .actions-row {
      display: flex;
      flex-wrap: wrap;
      gap: 8px;
    }
    .keys {
      margin-top: 8px;
      justify-self: end;
    }
    .pos {
      display: grid;
      grid-template-columns: repeat(4, 1fr);
      gap: 8px;
      margin-bottom: 4px;
    }
    .pos label {
      font-size: 12px;
      color: var(--secondary-text-color);
    }
    .pos input {
      width: 100%;
      box-sizing: border-box;
      margin-top: 4px;
      font: inherit;
      color: var(--primary-text-color);
      background: rgba(127, 127, 127, 0.08);
      border: 1px solid var(--divider-color, rgba(127, 127, 127, 0.25));
      border-radius: 8px;
      padding: 8px 8px;
    }
    .seg {
      display: inline-flex;
      gap: 4px;
    }
    .seg button.on {
      background: var(--primary-color, #f4b14a);
      color: var(--text-primary-color, #0f1012);
      border-color: transparent;
    }
    [hidden] {
      display: none !important;
    }
    textarea.import {
      width: 100%;
      box-sizing: border-box;
      border-radius: 8px;
      padding: 8px 8px;
      color: var(--primary-text-color);
      background: rgba(127, 127, 127, 0.08);
      border: 1px solid var(--divider-color, rgba(127, 127, 127, 0.25));
      font: 12px ui-monospace, Menlo, monospace;
      margin-top: 8px;
    }
    @media (max-width: 760px) {
      .pages {
        grid-template: "list" auto "stage" auto "catalog" auto "inspector" auto / minmax(0, 1fr);
      }
    }
  `;F("af-page-editor",ht);var us=Ei(Fi(),1);var je="Empfohlen",Xt="klartext",rs=[[je,["signature","klartext","glass","editorial","daheim","bauhaus","ruhig","klar","wohnapp","rams","saisonal"]],["Ruhig",["galerie","lobby","japandi","landhaus","softui","boho","nachtwache"]],["Kr\xE4ftig",["liquid","aurora","cockpit","axel","swiss","leitsystem"]],["Verspielt",["verspielt","bilderbuch"]],["Retro",["pixel","arcade","fallblatt","roehre","terminal","artdeco"]],["Spezial",["papier","analog","eink"]],["Aus Home Assistant",["ha_theme","hemma","hemma_schlicht"]]],en=(e="")=>{let a=he.filter(n=>!n.hidden&&(!e||!!n.tiles==(e==="tiles"))).map(n=>n.id),t=new Set(rs.flatMap(([,n])=>n));return[...rs,["Weitere",a.filter(n=>!t.has(n))]].map(([n,i])=>[n,i.filter(s=>a.includes(s))]).filter(([,n])=>n.length)},tn=(e,a)=>{let t=he.find(o=>o.id===(e==="saisonal"?Li(new Date):e))??he[0],n=t[a],i=t.shared,s={"--af-bg":n.bg,"--af-ink":n.ink,"--af-accent":n.accent,"--art":n["bg-art"]??"none","--bs":i["bg-size"]??n["bg-size"]??"auto","--card":n.card??"transparent","--cb":n["card-border"]??i["card-border"]??"0 solid transparent","--cr":i["card-radius"]??n["card-radius"]??"0px","--font":i.display,"--sans":i.sans,"--w":i["clock-weight"]??"400","--mute":n["ink-3"],"--flap":i["flap-bg"],"--well":n["well-dark"]&&`inset 4px 4px 8px ${n["well-dark"]}, inset -4px -4px 8px ${n["well-light"]}`};return p`<span class="sthumb ${vn[e]??""}" aria-hidden="true" style=${Object.entries(s).filter(([,o])=>o!==void 0).map(([o,l])=>`${o}:${l}`).join(";")}>
    <span class="a"><i></i><b>14°</b><u></u></span>
    <span class="b"><u></u><u></u><u></u></span>
    <span class="b"><u></u><u></u></span>
    ${vn[e]==="season"?Oi(t.id):y}
  </span>`},mt=e=>p`<svg class="thumb" viewBox="0 0 12 8" aria-hidden="true">
  ${(e?.widgets??[]).map(a=>Ti`<rect x=${a.x+.15} y=${a.y+.15} width=${Math.max(.3,a.w-.3)} height=${Math.max(.3,a.h-.3)} rx="0.35" />`)}
</svg>`,nn=D`
  .thumb {
    flex: none;
    width: 48px;
    height: 32px;
    border-radius: 5px;
    background: color-mix(in srgb, currentColor 6%, transparent);
    border: 1px solid var(--s-line, var(--divider-color));
  }
  .thumb rect {
    fill: color-mix(in srgb, var(--s-acc, var(--primary-color)) 55%, transparent);
  }
  .sthumb {
    display: grid;
    grid-template: 1fr 1fr / 1.15fr 1fr;
    gap: 5px;
    box-sizing: border-box;
    aspect-ratio: 16 / 10;
    padding: 9px;
    overflow: hidden;
    background: var(--art) var(--af-bg);
    background-size: var(--bs);
    color: var(--af-ink);
  }
  .sthumb > span {
    display: grid;
    align-content: center;
    gap: 4px;
    min-width: 0;
    padding: 5px 7px;
    overflow: hidden;
    background: var(--card);
    border: var(--cb);
    border-width: min(var(--sthumb-line, 1px), 2px);
    border-radius: min(var(--cr), 8px);
  }
  .sthumb .a {
    grid-row: span 2;
    align-content: end;
  }
  .sthumb b {
    padding: 0;
    font: var(--w) 30px / 1 var(--font);
    letter-spacing: -0.02em;
  }
  .sthumb i {
    width: 10px;
    height: 10px;
    border-radius: 50%;
    background: var(--af-accent);
  }
  .sthumb u {
    display: block;
    height: 3px;
    width: 86%;
    border-radius: 2px;
    background: var(--mute);
  }
  .sthumb u:nth-child(2) {
    width: 60%;
  }
  /* Komposition der ausgebauten Stile, wie auf dem Display */
  .sthumb.band {
    grid-template: 1.5fr 1fr / 1fr 1fr;
  }
  .sthumb.band .a {
    grid-area: 1 / 1 / 2 / 3;
    background: none;
    border: 0;
    border-radius: 0;
    padding: 0 2px;
  }
  .sthumb.band i {
    display: none;
  }
  .sthumb.band b {
    font-size: 34px;
  }
  .sthumb.band .b {
    background: var(--af-ink);
    border: 0;
    border-radius: 0;
  }
  .sthumb.pane {
    grid-template: 1fr / 1fr;
    padding: 12px 22%;
  }
  .sthumb.pane .b {
    display: none;
  }
  .sthumb.pane .a {
    grid-row: auto;
    align-content: center;
    justify-items: center;
  }
  .sthumb.print .a {
    grid-column: 2;
    border-left: 1px solid var(--af-ink);
    border-radius: 0;
  }
  .sthumb.print .b {
    grid-column: 1;
    grid-row: 1;
    align-content: end;
  }
  .sthumb.print .b + .b {
    grid-row: 2;
    align-content: start;
  }
  .sthumb.print .b:not(.b + .b) u {
    height: 7px;
    width: 92%;
    background: var(--af-ink);
  }
  .sthumb.tile {
    grid-template: 1fr / 1fr 1.25fr;
    align-content: center;
    padding: 16px 9px;
  }
  .sthumb.tile .a {
    grid-row: auto;
  }
  .sthumb.tile .b + .b {
    display: none;
  }
  .sthumb.tile .b {
    align-content: end;
  }
  .sthumb:is(.bento, .dock, .half, .app) .b + .b,
  .sthumb:is(.bento, .dock, .half, .app) .a u {
    display: none;
  }
  .sthumb.bento {
    grid-template: 1fr auto / 1fr;
  }
  .sthumb:is(.bento, .dock, .half, .app) .a {
    grid-row: auto;
    grid-auto-flow: column;
    align-items: center;
    justify-content: space-between;
  }
  .sthumb.bento .a {
    background: var(--af-accent);
    color: #fff;
  }
  .sthumb.bento i {
    background: #fff;
  }
  /* eine Karte, oben rechts der Lichtkegel */
  .sthumb.dock {
    grid-template: 1fr auto / 1fr;
    gap: 0;
  }
  .sthumb.dock .a {
    border-radius: 8px 8px 0 0;
    background: radial-gradient(60px 50px at 84% 32%, color-mix(in srgb, var(--af-accent) 55%, transparent), transparent), var(--card);
  }
  .sthumb.dock .b {
    border-radius: 0 0 8px 8px;
  }
  .sthumb.season {
    grid-template: 1fr / 1fr 1fr;
    align-items: center;
  }
  .sthumb.season > span {
    background: none;
    border: 0;
    padding: 0 0 0 4px;
  }
  .sthumb.season :is(i, .b) {
    display: none !important;
  }
  .sthumb .season {
    width: 100%;
    overflow: visible;
  }
  .sthumb.half {
    grid-template: 1fr / 1.1fr 1fr;
  }
  .sthumb.half .a {
    grid-auto-flow: row;
    justify-content: center;
    justify-items: center;
    background: color-mix(in srgb, var(--af-accent) 18%, var(--card));
  }
  .sthumb.half .b {
    background: none;
    border: 0;
  }
  .sthumb.app {
    grid-template: auto auto / 1fr;
    align-content: center;
    gap: 0;
  }
  .sthumb.app .a {
    justify-content: start;
    gap: 8px;
    border-radius: 8px 8px 0 0;
  }
  .sthumb.app .b {
    border-radius: 0 0 8px 8px;
  }
  .sthumb.app i {
    width: 26px;
    height: 26px;
  }
  .sthumb.block {
    grid-template: 1fr / auto 1fr;
    align-items: center;
  }
  .sthumb.block .a {
    grid-row: auto;
    width: 62px;
    height: 62px;
    box-sizing: border-box;
    padding: 0;
    place-content: center;
    border: 0;
    border-radius: 50%;
    background: var(--af-accent);
    color: #fff;
  }
  .sthumb.block :is(i, .a u),
  .sthumb.block .b + .b {
    display: none;
  }
  /* Zahl in einer Form links, Satz rechts */
  .sthumb:is(.enso, .arch, .well, .cut, .frame) {
    grid-template: 1fr / auto 1fr;
    align-items: center;
  }
  .sthumb:is(.enso, .arch, .well, .cut, .frame) .a {
    grid-row: auto;
    width: 62px;
    height: 62px;
    box-sizing: border-box;
    padding: 0;
    place-content: center;
    border: 0;
    background: none;
  }
  .sthumb:is(.enso, .arch, .well, .cut, .frame, .slab, .sign, .pill, .flap, .tube, .poster, .led, .split, .low, .mast) .a u,
  .sthumb:is(.enso, .arch, .well, .cut, .frame, .slab, .sign, .pill, .flap, .tube, .poster, .led, .split, .low, .mast, .neon, .lens, .axis, .dial, .mark, .device, .term) .b + .b {
    display: none;
  }
  .sthumb:is(.enso, .arch, .well, .cut, .frame, .split, .flap, .tube, .low, .slab, .pill, .axis, .dial, .poster, .device) i {
    display: none;
  }
  .sthumb:is(.enso, .arch, .well, .cut, .frame, .slab) b {
    font-size: 26px;
  }
  .sthumb.enso .a {
    border: 3px solid var(--af-ink);
    border-radius: 50%;
  }
  .sthumb.enso b {
    font-size: 21px;
  }
  .sthumb.arch .a {
    border-radius: 99px 99px 4px 4px;
    background: var(--af-accent);
    color: var(--af-bg);
  }
  .sthumb.well .a {
    border-radius: 16px;
    box-shadow: var(--well);
  }
  .sthumb.cut .a {
    border: var(--cb);
    border-width: 2px;
    border-radius: 56% 44% 48% 52% / 50% 56% 44% 50%;
    background: var(--af-accent);
    color: var(--card);
  }
  .sthumb.frame .a {
    border: 3px solid var(--af-ink);
    outline: 1px solid var(--mute);
    outline-offset: -9px;
  }
  /* Mittelachse */
  .sthumb:is(.axis, .dial, .neon, .lens) {
    grid-template: 1fr auto / 1fr;
    justify-items: center;
  }
  .sthumb:is(.axis, .dial, .neon, .lens) .a {
    grid-row: auto;
    align-content: center;
    justify-items: center;
    padding: 0 12px;
    background: none;
    border: 0;
  }
  .sthumb:is(.axis, .dial, .neon, .lens) .b {
    justify-items: center;
    width: 70%;
  }
  .sthumb.axis .b {
    background: none;
    border: 0;
    border-top: 1px solid var(--af-accent);
    border-radius: 0;
  }
  .sthumb.dial .a {
    border: 2px dotted var(--af-ink);
    border-bottom: 0;
    border-radius: 60px 60px 0 0;
  }
  .sthumb.neon .b {
    border: 2px solid var(--af-accent);
    border-radius: 6px;
  }
  .sthumb.lens .b {
    border-radius: 20px;
    width: 86%;
    box-sizing: border-box;
  }
  /* Zahl oben, Satz darunter über die ganze Breite */
  .sthumb:is(.flap, .tube, .sign, .pill, .led, .mast, .poster, .term, .mark, .device) {
    grid-template: 1fr auto / 1fr;
  }
  .sthumb:is(.flap, .tube, .sign, .pill, .led, .mast, .poster) .a {
    grid-row: auto;
    align-content: center;
    justify-self: start;
    background: none;
    border: 0;
    padding: 0 4px;
  }
  .sthumb:is(.flap, .tube, .led) b {
    font-size: 38px;
  }
  .sthumb.flap b {
    padding: 2px 6px;
    border-radius: 4px;
    background: linear-gradient(transparent calc(50% - 1px), #000 0 calc(50% + 1px), transparent 0), var(--flap);
    color: #f4f1e8;
  }
  .sthumb.tube b {
    padding: 3px 7px;
    border: 1px solid var(--af-accent);
    border-radius: 14px 14px 3px 3px;
  }
  .sthumb.sign .a {
    justify-self: stretch;
    background: #ffc400;
    color: #141414;
    grid-auto-flow: column;
    justify-content: start;
    align-items: center;
    gap: 8px;
  }
  .sthumb.sign i {
    width: 22px;
    height: 22px;
    border-radius: 3px;
    background: #141414;
  }
  .sthumb.pill .a {
    padding: 2px 14px;
    border-radius: 99px;
    background: var(--af-accent);
    color: #fff;
  }
  .sthumb.pill .b {
    margin-left: 22px;
    border-radius: 99px;
    padding: 7px 14px;
  }
  .sthumb:is(.mast, .poster) .b {
    order: -1;
    background: none;
    border: 0;
    border-bottom: 3px solid var(--af-ink);
    border-radius: 0;
  }
  .sthumb.mast .b {
    border-bottom-width: 1px;
  }
  .sthumb.poster {
    grid-template: auto 1fr / 1fr;
  }
  .sthumb.mast {
    grid-template: auto 1fr / 1fr;
  }
  .sthumb.poster b {
    font-size: 54px;
    letter-spacing: -0.05em;
  }
  .sthumb:is(.term, .mark, .device) .a {
    grid-row: 1 / 3;
    align-content: center;
  }
  .sthumb:is(.term, .mark, .device) .b {
    display: none;
  }
  .sthumb.mark .a {
    border-radius: 14px;
    position: relative;
  }
  .sthumb.mark i {
    position: absolute;
    top: 8px;
    right: 8px;
    width: 7px;
    height: 7px;
  }
  .sthumb.term .a {
    border-top: 7px double var(--af-ink);
  }
  .sthumb.device .a {
    background: radial-gradient(circle, var(--af-ink) 0 1.1px, transparent 1.5px) 0 0 / 6px 6px, var(--card);
    background-clip: content-box, border-box;
    background-origin: content-box, border-box;
    padding: 12px 10px 12px 58%;
    background-repeat: repeat;
    position: relative;
  }
  .sthumb.device b {
    position: absolute;
    left: 12px;
    bottom: 26px;
  }
  .sthumb.device :is(i, u) {
    position: absolute;
    left: 13px;
    bottom: 14px;
    width: 30%;
  }
  .sthumb.device i {
    width: 7px;
    height: 7px;
    bottom: auto;
    top: 13px;
  }
  /* zwei Spalten */
  .sthumb:is(.split, .low, .slab) {
    grid-template: 1fr / 1.2fr 1fr;
  }
  .sthumb:is(.split, .low) :is(.a, .b),
  .sthumb.slab .b {
    grid-row: auto;
    background: none;
    border: 0;
  }
  .sthumb.split b {
    font-size: 46px;
  }
  .sthumb.split .a {
    align-content: center;
  }
  .sthumb:is(.low, .slab) .a {
    order: 1;
    grid-row: auto;
    align-content: end;
  }
  .sthumb:is(.low, .slab) .b {
    align-content: end;
  }
  .sthumb.slab .a {
    background: var(--af-accent);
    color: #fbf6ea;
    border: 0;
    align-content: space-between;
  }
  .sthumb.slab i {
    background: currentColor;
  }
  .sthumb .b u:first-child {
    width: 44%;
    background: var(--af-accent);
  }
`;var j=(e,...a)=>e.widgets.some(t=>a.includes(t.type)),an=(e,a)=>a.test(e.id)||a.test(e.name),oe={photo:e=>e.background.type==="photo",camera:e=>e.background.type==="camera",standby:e=>e.background.type==="none"&&!j(e,"pixel")&&j(e,"clock")&&j(e,"date")&&j(e,"weather","value")&&!j(e,"summary"),morning:e=>j(e,"summary"),weather:e=>j(e,"weather")&&!j(e,"summary")&&!j(e,"date")&&(an(e,/wetter|weather/i)||!j(e,"clock")),agenda:e=>j(e,"agenda","calendar")&&!an(e,/m[üu]ll|waste|bins/i),waste:e=>j(e,"waste")||an(e,/m[üu]ll|waste|bins/i),home:e=>j(e,"rooms","status","covers"),persons:e=>j(e,"persons","car"),energy:e=>j(e,"power","price","balance"),news:e=>j(e,"news"),night:e=>an(e,/^nacht$|^night$/i)},le=[{id:"kitchen",name:"K\xFCche",hint:"Alles im Blick: Wetter, Termine, M\xFCll, Haushalt und Energie. Antippen \xF6ffnet das Dashboard.",icon:"home",pages:["photo","morning","standby","agenda","weather","waste","home","energy","news","persons"],display:{orientation:"auto",text_size:"large",control:{enabled:!0,mode:"embedded",dashboard:"/",idle:60},sound:{volume:80,quiet:{after:"22:00",before:"07:00"}}}},{id:"hallway",name:"Flur",hint:"Kurz im Vorbeigehen: Uhr, Wetter, M\xFCll und wer zu Hause ist \u2013 gro\xDFe Schrift.",icon:"door",pages:["standby","photo","waste","persons","weather"],display:{orientation:"auto",text_size:"large",control:{enabled:!0,mode:"embedded",dashboard:"/",idle:30},sound:{volume:60,quiet:{after:"22:00",before:"07:00"}}}},{id:"bedroom",name:"Schlafzimmer",hint:"Ruhig und dunkel: Uhr und Wetter. Nur die Klingel meldet sich, abends leise, nachts stumm.",icon:"moon",pages:["standby","photo","weather"],eventKinds:["alarm"],display:{mode:"dark",control:{enabled:!0,mode:"embedded",dashboard:"/",idle:30},sound:{volume:35,quiet:{after:"21:00",before:"08:00"}},design:{ambient:{type:"none"}}}},{id:"tv",name:"Fernseher",hint:"Gro\xDFes Bild aus der Ferne: Webcams, Wetter, Nachrichten. Dunkel und ruhig (schont OLED), ohne Bedienung und Ton.",icon:"tv",pages:["photo","camera","weather","news","standby"],eventKinds:["alarm","live"],display:{orientation:"landscape",mode:"dark",text_size:"large",control:{enabled:!1,dashboard:"/",idle:60},sound:{mute:!0},oled:!0,design:{ambient:{type:"none"}}}}],gt=e=>{let a=new Set(e.pages.filter(oe.photo).map(t=>t.id));return e.displays.some(t=>t.playlist.some(n=>a.has(n.page)))},ft=(e,a,t)=>{let n=new Set,i=c=>{let h=oe[c],g=h&&a.find(m=>!n.has(m.id)&&h(m));return g&&n.add(g.id),g},s=t&&e.pages.includes("photo")?i("photo"):void 0,o=e.pages.filter(c=>c!=="photo").map(i).filter(c=>!!c),l=[];s&&l.push(s.id),o.forEach((c,h)=>{l.push(c.id),s&&h%2===1&&h<o.length-1&&l.push(s.id)});let d=a.find(c=>t||!oe.photo(c))??a[0];return!l.length&&d&&l.push(d.id),l.map(c=>({page:c}))},sn=(e,a,t,n,i=gt(a))=>{let s=a.pages.find(l=>oe.night(l)),o=e.eventKinds?a.events.filter(l=>e.eventKinds.includes(l.kind)).map(l=>l.id):"all";return{id:t,name:n,profile:e.id,playlist:ft(e,a.pages,i),night:s?{page:s.id}:{},control:{enabled:!0,dashboard:"/",idle:60},events:o,...structuredClone(e.display)}};var ne=(e,...a)=>Object.keys(e?.states??{}).filter(t=>a.includes(t.split(".")[0])),di=(e,a)=>String(e?.states[a]?.attributes.friendly_name??""),rn=(e,a)=>String(e?.states[a]?.attributes.device_class??""),de=(e,a)=>!["unavailable","unknown",void 0].includes(e?.states[a]?.state),ci=e=>{let a=ne(e,"binary_sensor");return[...a.filter(t=>["occupancy","presence"].includes(rn(e,t))),...a.filter(t=>rn(e,t)==="motion")]},pi=e=>ne(e,"sensor").filter(a=>rn(e,a)==="illuminance"),on=e=>e?[...new Set(Object.keys(e.states).map(a=>At(e,a)).filter(a=>!!a))].sort((a,t)=>a.localeCompare(t)):[],ad=[[/k[üu]che|kitchen|cuisine|keuken|ess(zimmer|bereich)|dining/i,"kitchen"],[/flur|diele|eingang|garderobe|hall|entr|couloir|gang/i,"hallway"],[/schlaf|bedroom|chambre|slaap/i,"bedroom"]],ln=(e,a)=>{let t=n=>!!e&&At(e,n)===a&&de(e,n);return{name:a,profile:ad.find(([n])=>n.test(a))?.[1],presence:ci(e).find(t),lux:pi(e).find(t)}},ui=(e,a)=>{if(!e)return e;let t=n=>(de(e,n)?0:2)+(a&&At(e,n)===a?0:1);return{...e,states:Object.fromEntries(Object.entries(e.states).sort(([n],[i])=>t(n)-t(i)))}},os=(e,a)=>{let t=h=>h.filter(g=>de(e,g)).map(g=>di(e,g)||g),n=(...h)=>a.some(g=>g.widgets.some(m=>h.includes(m.type))),i=h=>a.some(g=>oe[h](g)),s=t(ne(e,"calendar").filter(h=>!rt.test(h))),o=t(ne(e,"media_player")),l=t(ne(e,"light","lock","switch")),d=oi(e);return[s.length>0&&!n("today")&&{id:"tagesvorschau",kind:"agenda",from:s},li(e).length>3&&!a.some(h=>h.id.startsWith("bento"))&&{id:"bento",from:[]},Object.keys(d).length>0&&!i("energy")&&{id:"energie",kind:"energy",from:t(Object.values(d))},ne(e,"person").length>0&&!i("persons")&&{id:"personen",kind:"persons",from:t(ne(e,"person"))},l.length>2&&!n("hometiles")&&{id:"mein-zuhause",from:l},o.length>0&&!n("media")&&{id:"musik",from:o},ne(e,"camera").length>0&&!i("camera")&&{id:"kamera",kind:"camera",from:t(ne(e,"camera"))},!i("news")&&{id:"news",kind:"news",from:[]},ne(e,"ai_task").length>0&&!i("morning")&&{id:"morgen",from:t(ne(e,"ai_task"))}].filter(h=>!!h)},bt=[{id:"klingel",name:"Es klingelt",icon:"bell",event:{kind:"alarm",to:"on",title:"Es klingelt",sound:"gong"}},{id:"bewegung",name:"Bewegung an der T\xFCr",icon:"cam",event:{kind:"live",to:"on",title:"Bewegung",duration:30,cooldown:120}},{id:"waesche",name:"W\xE4sche ist fertig",icon:"washer",event:{kind:"info",from:"on",to:"off",title:"W\xE4sche fertig",icon:"washer"}},{id:"musik",name:"Musik l\xE4uft",icon:"music",event:{kind:"media",style:"mini"}},{id:"geburtstag",name:"Geburtstag",icon:"sparkle",event:{kind:"effect",effect:"confetti",to:"on",title:"Alles Gute!"}},{id:"warnung",name:"Wetterwarnung",icon:"warning",event:{kind:"info",to:"on",title:"Wetterwarnung",icon:"warning",at_night:!0}},{id:"taste",name:"Taste bl\xE4ttert weiter",icon:"forward",event:{kind:"control",to:"*",title:""}},{id:"zuhause",name:"Willkommen zuhause",icon:"home",event:{kind:"info",to:"home",title:"Willkommen zuhause",icon:"home",enter:"soft",duration:12}},{id:"nacht",name:"Gute Nacht",icon:"moon",event:{kind:"info",to:"on",title:"Gute Nacht",icon:"moon",enter:"fade",enter_duration:2.5,exit_duration:3,duration:15}},{id:"muell",name:"M\xFCll morgen",icon:"bin",event:{kind:"info",to:"on",title:"Morgen ist M\xFCll",icon:"bin",enter:"rise"}},{id:"fenster",name:"Fenster offen bei Regen",icon:"window",event:{kind:"info",to:"on",title:"Fenster offen \u2013 es regnet",icon:"rain",at_night:!0}},{id:"strom",name:"Strom gerade g\xFCnstig",icon:"bolt",event:{kind:"info",to:"on",title:"Strom ist gerade g\xFCnstig",icon:"bolt",enter:"soft",cooldown:3600}},{id:"post",name:"Post ist da",icon:"door",event:{kind:"info",to:"on",title:"Post ist da",icon:"door",enter:"rise",cooldown:1800}}],ls=(e,a)=>{let t=Object.keys(e?.states??{}).sort((o,l)=>Number(de(e,l))-Number(de(e,o))),n=o=>`${o.slice(o.indexOf(".")+1).replace(/_/g," ")} ${di(e,o)}`,i=(o,l,d)=>{let c=t.filter(g=>o.includes(g.split(".")[0])),h=d?c.filter(g=>rn(e,g)===d):c;return h.find(g=>l.test(n(g)))??(d?h[0]:void 0)},s=t.find(o=>o.startsWith("camera.")&&/t[uü]r|door|front|haus|eingang/i.test(n(o)));switch(a){case"klingel":return{entity:i(["binary_sensor","event"],/klingel|doorbell|\bring\b|besucher|visitor|\bbell\b/i),camera:s};case"bewegung":return{entity:i(["binary_sensor"],/t[uü]r|door|front|eingang|einfahrt/i,"motion"),camera:s};case"waesche":return{entity:i(["input_boolean","binary_sensor","sensor"],/wasch|wama|washer|w[aä]sche/i)};case"musik":return{entities:t.filter(o=>o.startsWith("media_player."))};case"geburtstag":return{entity:i(["calendar"],/geburtstag|birthday|anniversaire|verjaardag/i)};case"warnung":return{entity:i(["binary_sensor"],/\bnina\b|warnung|warning|\bdwd\b|unwetter/i)};case"zuhause":return{entity:i(["person","device_tracker"],/./)};case"nacht":return{entity:i(["input_boolean","binary_sensor"],/nacht|night|schlaf|sleep/i)};case"muell":return{entity:i(["binary_sensor","input_boolean"],/m(ü|ue|u)ll|abfall|tonne\b|waste|trash|garbage|\bbins?\b/i)};case"fenster":return{entity:i(["binary_sensor"],/fenster|window/i,"window")};case"strom":return{entity:i(["binary_sensor","input_boolean"],/g(ü|ue|u)nstig|cheap|tibber|strompreis|energy price/i)};case"post":return{entity:i(["binary_sensor"],/\bpost\b|briefkasten|mailbox|letterbox|paket|parcel/i)};default:return{}}},dn=(e,a,t)=>{let n=Object.fromEntries(Object.entries(ls(e,a.id)).filter(([,i])=>i!==void 0&&!(Array.isArray(i)&&!i.length)));return{id:t,name:r(a.name),enabled:!0,where:"",...structuredClone(a.event),title:a.event.title?r(a.event.title):"",...n}},sd=["warnung","muell","post","zuhause","musik","geburtstag","strom","nacht"],ds=new Set(["warnung","muell","post"]),hi=(e,a)=>{let t=new Set(a.flatMap(n=>[n.entity,...n.entities??[]]));return sd.flatMap(n=>{let i=bt.find(l=>l.id===n),s=ls(e,n),o=(s.entities??[s.entity]).filter(l=>!!l&&de(e,l)&&!t.has(l));return o.length?[{id:n,name:i.name,icon:i.icon,from:o.map(l=>di(e,l)||l).join(", ")}]:[]})};var rd=["place","style","content","events","photos","device","done"],od=["place","content","device","done"],ld={place:"Ort",style:"Stil",content:"Inhalte",events:"Momente",photos:"Fotos",device:"Bedienung",done:"Fertig"},cs={kitchen:"signature",hallway:"klartext",bedroom:"ruhig",tv:"editorial"},dd=e=>structuredClone(e),ye=(e,a)=>Object.keys(e?.states??{}).filter(t=>t.startsWith(`${a}.`)),cd=e=>{let a=e.slice(e.indexOf(".")+1).replace(/_/g," ").trim();return a?a[0].toUpperCase()+a.slice(1):e},Ve=(e,a)=>String(e?.states[a]?.attributes.friendly_name||cd(a)),ke=(e,a,t)=>t.test(a)||t.test(Ve(e,a)),ps=/klingel|doorbell|ding|besucher|visitor|ring/i,cn=/t[üu]r|door|front|eingang|haus|entrance/i,pd=/wasch|washer|washing|trockner|dryer|sp[üu]l|dishwash/i,yt=class extends C{constructor(){super(...arguments);this.mode="first";this.step=0;this.profileId="kitchen";this.name="";this.pages=new Set;this.extras=new Set;this.language="auto";this.theme="ruhig";this.themePicked=!1;this.distance="normal";this.source="none";this.doorbell={on:!1,entity:"",camera:"",sound:"klangschale"};this.motion={on:!1,entity:"",camera:"",sound:"hinweis"};this.appliances=new Set;this.photos={folder:"",icloud:"",google:"",placeholder:"samples"};this.control="embedded";this.dashboard="/";this.presence="";this.lux="";this.room="";this.peek="";this.moments=new Set;this.prepared=!1}get steps(){return this.mode==="first"?rd:od}get profile(){return le.find(t=>t.id===this.profileId)??le[0]}willUpdate(){if(this.prepared||!this.config)return;this.prepared=!0;let t=this.config;this.language=t.design.language??"auto",this.theme=t.design.theme,this.photos={folder:t.photos.folder??"",icloud:t.photos.icloud??"",google:t.photos.google??"",placeholder:Tt(t.photos)},this.source=gt(t)?t.photos.folder?"folder":t.photos.icloud?"icloud":t.photos.google?"google":"samples":"none",this.dashboard=t.displays[0]?.control?.dashboard??"/",this.pickProfile(this.profileId),this.detectEvents()}doorbellCandidates(){let t=this.hass;return[...ye(t,"binary_sensor"),...ye(t,"event")].filter(n=>ke(t,n,ps)||t?.states[n]?.attributes.device_class==="doorbell")}motionCandidates(){let t=this.hass,n=ye(t,"binary_sensor").filter(i=>["motion","occupancy","presence"].includes(t?.states[i]?.attributes.device_class)||ke(t,i,/bewegung|motion/i));return[...n.filter(i=>ke(t,i,cn)),...n.filter(i=>!ke(t,i,cn))]}applianceCandidates(){let t=this.hass;return[...ye(t,"input_boolean"),...ye(t,"binary_sensor")].filter(n=>ke(t,n,pd))}detectEvents(){let t=this.config?.events??[],n=new Set(t.flatMap(g=>[g.entity,...g.entities??[]])),i=ye(this.hass,"camera"),s=i.find(g=>ke(this.hass,g,cn))??i[0]??"",o=t.find(g=>g.kind==="alarm"&&g.entity&&ke(this.hass,g.entity,ps)),l=t.find(g=>g.kind==="live"),d=g=>g.find(m=>de(this.hass,m))??"",c=o?.entity??d(this.doorbellCandidates()),h=l?.entity??d(this.motionCandidates());this.doorbell={...this.doorbell,on:!!c&&!o,entity:c,camera:o?.camera??s},this.motion={...this.motion,on:!!h&&!l&&!!s&&ke(this.hass,h,cn),entity:h,camera:l?.camera??s},this.appliances=new Set(this.applianceCandidates().filter(g=>!n.has(g)&&de(this.hass,g))),this.moments=new Set(hi(this.hass,t).map(g=>g.id).filter(g=>ds.has(g)))}pickRoom(t){this.room=t;let n=ln(this.hass,t);this.presence=t&&n.presence||"",this.lux=t&&n.lux||"",t&&(n.profile&&this.pickProfile(n.profile),this.name=n.name)}pickProfile(t){let n=r(this.profile.name);this.profileId=t;let i=this.profile;(!this.name||this.name===n)&&(this.name=r(i.name)),this.pages=new Set(ft(i,this.config?.pages??[],this.source!=="none").map(o=>o.page)),this.distance=i.display.text_size??"normal",!this.themePicked&&this.mode==="first"&&(this.theme=cs[t]??this.theme);let s=i.display.control;this.control=s?.enabled===!1?"off":s?.mode??"embedded",this.extras=new Set(this.offers().filter(o=>o.kind&&i.pages.includes(o.kind)).map(o=>o.id))}offers(){return os(this.hass,this.config?.pages??[])}build(){let t=dd(this.config);if(this.mode==="first"){t.design.theme=this.theme,this.language==="auto"?delete t.design.language:t.design.language=this.language,t.photos={...t.photos,placeholder:this.photos.placeholder};let u=this.source;if(u!=="samples"&&u!=="none"){let b=this.photos[u].trim();b||u==="folder"?t.photos[u]=b:delete t.photos[u]}this.addEvents(t)}let n=[],i=ui(this.hass,this.room);for(let u of this.extras){let b=J.find(v=>v.id===u);if(!b)continue;let k=M(u,t.pages.map(v=>v.id));t.pages.push({id:k,name:r(b.name),...b.build(i)}),n.push(k)}let s=this.profile,o=this.name.trim()||r(s.name),l=this.mode==="first"?t.displays[0]:void 0,d=l?l.id:M(se(o)||"display",t.displays.map(u=>u.id)),c=sn(s,t,d,o,t.pages.some(u=>oe.photo(u)&&this.pages.has(u.id))),h=c.playlist.map(u=>u.page).filter(u=>this.pages.has(u)),g=t.pages.map(u=>u.id).filter(u=>this.pages.has(u)&&!h.includes(u)),m=[...h,...g,...n];c.playlist=(m.length?m:[t.pages[0].id]).map(u=>({page:u})),c.control=this.control==="off"?{enabled:!1,dashboard:this.dashboard,idle:60}:{...c.control,enabled:!0,mode:this.control,dashboard:this.dashboard};let f=this.fullyButton();return f&&(c.watchdog={button:f,after:120}),this.distance==="normal"?delete c.text_size:c.text_size=this.distance,this.presence&&(c.presence={entities:[this.presence]}),this.lux&&(c.brightness={entity:this.lux}),l?t.displays[0]={...l,...c,night:c.night.page?c.night:l.night}:t.displays.push(c),t.setup_complete=!0,{config:t,displayId:d}}addEvents(t){let n=()=>t.events.map(l=>l.id),i=(l,d)=>{let c=ns.find(h=>h.id===l);t.events.push({...c.build(this.hass,t),...d,id:M(l,n())})},s=this.doorbell;if(s.on&&s.entity){let l=s.entity.startsWith("event.");i("klingel",{entity:s.entity,to:l?"*":"on",camera:s.camera||void 0,sound:s.sound||void 0,volume:80})}let o=this.motion;o.on&&o.entity&&i("bewegung",{entity:o.entity,camera:o.camera||void 0,sound:o.sound||void 0,volume:30,quiet:{after:"22:00",before:"07:00"},quiet_action:"mute"});for(let l of bt)this.moments.has(l.id)&&t.events.push(dn(this.hass,l,M(l.id,n())));for(let l of this.appliances){let d=l+Ve(this.hass,l),c=/trockner|dryer/i.test(d),h=/sp[üu]l|dishwash/i.test(d);i("geraet",{name:Ve(this.hass,l),entity:l,title:c?r("Trockner fertig"):h?r("Sp\xFClmaschine fertig"):r("Waschmaschine fertig"),chip:c?r("Trockner fertig"):h?r("Sp\xFClmaschine fertig"):r("W\xE4sche fertig"),icon:c?"dryer":"washer",sound:"glas",volume:50,quiet:{after:"22:00",before:"07:00"},quiet_action:"mute"})}}fullyButton(){if(this.control==="off")return;let t=new Set((this.config?.displays??[]).filter((i,s)=>!(this.mode==="first"&&s===0)).map(i=>i.watchdog?.button)),n=ye(this.hass,"button").filter(i=>/start_?url/i.test(i)&&!t.has(i));return n.length===1?n[0]:void 0}go(t){this.peek="",this.step+=t,this.updateComplete.then(()=>{this.renderRoot.querySelector("main")?.scrollTo?.(0,0),this.renderRoot.querySelector("h2")?.focus()})}get dialog(){return this.renderRoot.querySelector("dialog")}updated(){this.dialog&&!this.dialog.open&&this.dialog.showModal?.()}onCancel(t){t.preventDefault(),this.step>0&&this.go(-1)}finish(){this.dispatchEvent(new CustomEvent("wizard-done",{detail:this.build(),bubbles:!0,composed:!0}))}close(){this.dispatchEvent(new CustomEvent("wizard-close",{bubbles:!0,composed:!0}))}render(){if(!this.config)return y;let t=this.steps,n=t[this.step],i=this.step===t.length-1;return p`<dialog class="card" aria-labelledby="titel" @cancel=${s=>this.onCancel(s)} @close=${()=>this.isConnected&&this.dialog?.showModal?.()}>
      <header>
        <div class="title" id="titel">${this.mode==="first"?Et(22):x("sparkle","ic")}${this.mode==="first"?r("Willkommen bei Ambiframe"):r("Neues Display")}</div>
        <div class="where" aria-live="polite">${r("Schritt {n} von {all}: {name}",{n:this.step+1,all:t.length,name:r(ld[n])})}</div>
        <i class="bar" style="width:${(this.step+1)/t.length*100}%"></i>
      </header>
      <main>${this.renderStep(n)}</main>
      <footer>
        <button class="ghost" @click=${()=>this.close()}>${this.mode==="first"?r("\xDCberspringen"):r("Abbrechen")}</button>
        <span class="grow"></span>
        ${this.step>0?p`<button @click=${()=>this.go(-1)}>${r("Zur\xFCck")}</button>`:y}
        ${i?p`<button class="primary" @click=${()=>this.finish()}>${r("Fertig \u2013 speichern")}</button>`:p`<button class="primary" ?disabled=${n==="place"&&!this.name.trim()} @click=${()=>this.go(1)}>${r("Weiter")}</button>`}
      </footer>
    </dialog>`}renderStep(t){switch(t){case"place":return this.renderPlace();case"style":return this.renderStyle();case"content":return this.renderContent();case"events":return this.renderEvents();case"photos":return this.renderPhotos();case"device":return this.renderDevice();default:return this.renderDone()}}renderPreview(t){let{config:n,displayId:i}=this.build(),s=JSON.stringify(n);return this.shown?.text!==s&&(this.shown={text:s,config:n}),p`<div class="preview"><af-display preview .hass=${this.hass} .config=${this.shown.config} display-id=${i} .fixedPage=${n.pages.some(o=>o.id===this.peek)?this.peek:t??null} .speed=${.15}></af-display></div>`}renderLanguage(){let t=[["auto",r("automatisch (wie der HA-Benutzer)")],["de","Deutsch"],["en","English"],["nl","Nederlands"],["fr","Fran\xE7ais"]];return p`<label class="field"
      ><span>${r("Sprache")}</span>
      <select @change=${n=>this.language=n.target.value}>
        ${t.map(([n,i])=>p`<option value=${n} ?selected=${this.language===n}>${i}</option>`)}
      </select></label
    >`}renderStyle(){let t=en(),n=t.find(([c])=>c===je)[1].slice(0,6),i=t.flatMap(([,c])=>c).filter(c=>!n.includes(c)),s=cs[this.profileId],o=(this.profile.display.mode??this.config.design.mode)==="dark"?"dark":"light",l=c=>{let h=_t.find(m=>m.id===c);if(!h)return y;let g=c===s?r("Vorschlag f\xFCr \u201E{name}\u201C",{name:r(this.profile.name)}):c===Xt?r("Am besten lesbar"):"";return p`<button
        class="choice pic ${this.theme===c?"on":""}"
        aria-pressed=${this.theme===c?"true":"false"}
        title=${r(h.hint)}
        @click=${()=>{this.theme=c,this.themePicked=!0}}
      >
        ${tn(c,o)}<b>${r(h.name)}</b>${g?p`<span>${g}</span>`:y}
      </button>`},d=[...n].sort((c,h)=>+(h===s)-+(c===s));return p`<h2 tabindex="-1">${r("Wie soll es aussehen?")}</h2>
      <div class="pinned">${this.renderPreview(this.config.pages.find(c=>c.widgets.some(h=>h.type==="weather"&&h.w>=4))?.id)}</div>
      <div class="grid pics">${d.map(l)}</div>
      <details ?open=${i.includes(this.theme)}>
        <summary>${r("Mehr Stile ({n})",{n:i.length})}</summary>
        <div class="grid pics">${i.map(l)}</div>
      </details>`}pickSource(t){this.source=t;let n=(this.config?.pages??[]).filter(oe.photo).map(s=>s.id),i=new Set(this.pages);if(t==="none")for(let s of n)i.delete(s);else n[0]&&!n.some(s=>i.has(s))&&i.add(n[0]);this.pages=i}photoPage(){return this.config?.pages.find(t=>this.pages.has(t.id)&&t.background.type==="photo")?.id}renderPlace(){let t=this.mode==="first",n=[["normal",r("Nah davor"),r("bis etwa 1 Meter, z. B. am Bett")],["large",r("Zwei bis drei Meter"),r("im Vorbeigehen, vom Esstisch aus")],["far",r("Quer durch den Raum"),r("Schrift noch gr\xF6\xDFer, Nebens\xE4chliches entf\xE4llt")]];return p`<h2 tabindex="-1">${r("Wo h\xE4ngt das Display?")}</h2>
      <p class="lead">
        ${t?r("In wenigen Schritten richtest du dein erstes Display ein: wo es h\xE4ngt, was es zeigt, worauf es reagiert. Alles l\xE4sst sich sp\xE4ter im Studio \xE4ndern."):r("Das Profil w\xE4hlt passende Seiten, Bedienung, T\xF6ne und Aussehen. Du kannst danach alles anpassen.")}
      </p>
      ${t?this.renderLanguage():y} ${this.renderRoomSelect()}
      <div class="grid gap">
        ${le.map(i=>p`<button class="choice ${this.profileId===i.id?"on":""}" aria-pressed=${this.profileId===i.id?"true":"false"} @click=${()=>this.pickProfile(i.id)}>
            <b>${x(i.icon,"ic")}${r(i.name)}</b><span>${r(i.hint)}</span>
          </button>`)}
      </div>
      <h3>${r("Aus welcher Entfernung schaust du meistens?")}</h3>
      <div class="grid">
        ${n.map(([i,s,o])=>p`<button class="choice ${this.distance===i?"on":""}" aria-pressed=${this.distance===i?"true":"false"} @click=${()=>this.distance=i}>
            <b>${s}</b><span>${o}</span>
          </button>`)}
      </div>
      <label class="field"
        ><span>${r("Name")}</span><input .value=${this.name} @input=${i=>this.name=i.target.value}
      /></label>`}renderRoomSelect(){let t=on(this.hass);if(!t.length)return y;let n=[this.presence,this.lux].filter(Boolean).map(i=>Ve(this.hass,i));return p`<label class="field"
        ><span>${r("Raum in Home Assistant")}</span
        ><select @change=${i=>this.pickRoom(i.target.value)}>
          <option value="" ?selected=${!this.room}>${r("ausw\xE4hlen \u2026")}</option>
          ${t.map(i=>p`<option value=${i} ?selected=${i===this.room}>${i}</option>`)}
        </select></label
      >
      <p class="hint">
        ${this.room&&n.length?r("Gefunden und eingestellt: {list}",{list:n.join(", ")}):r("F\xFCllt Name, Vorgaben, Anwesenheit und Raumlicht aus.")}
      </p>`}toggled(t,n){let i=new Set(t);return i.has(n)?i.delete(n):i.add(n),i}renderContent(){let t=this.offers(),n=ui(this.hass,this.room);return p`<h2 tabindex="-1">${r("Was soll das Display zeigen?")}</h2>
      <p class="lead">${r("Vorausgew\xE4hlt nach Profil. Fotos sind nur dabei, wenn du sie dazunimmst.")}</p>
      <div class="checks">
        ${this.config.pages.map(i=>p`<label class="check"
            ><input type="checkbox" .checked=${this.pages.has(i.id)} @change=${()=>{this.pages=this.toggled(this.pages,i.id),this.peek=this.pages.has(i.id)?i.id:"";let s=this.config.pages.some(o=>oe.photo(o)&&this.pages.has(o.id));s!==(this.source!=="none")&&(this.source=s?"samples":"none")}} />${mt(i)}<span
              >${i.name}</span
            ></label
          >`)}
      </div>
      ${t.length?p`<h3>${r("Neue Seiten dazu")}</h3>
            <div class="checks">
              ${t.map(i=>p`<label class="check"
                  ><input type="checkbox" .checked=${this.extras.has(i.id)} @change=${()=>{this.extras=this.toggled(this.extras,i.id),this.peek=this.extras.has(i.id)?i.id:""}} />${mt(J.find(s=>s.id===i.id).build(n))}<span
                    >${r(J.find(s=>s.id===i.id).name)}${i.from.length?p`<small>${i.from.slice(0,3).join(", ")}${i.from.length>3?` +${i.from.length-3}`:""}</small>`:y}</span
                  ></label
                >`)}
            </div>`:y}
      ${this.extras.has("morgen")&&!this.config.summary?.enabled?p`<p class="hint">${r("Die Zusammenfassung schreibt eine KI. Einschalten: Studio \u2192 Alle Displays \u2192 Fotos & KI.")}</p>`:y}
      ${this.renderPreview(this.photoPage())}`}entitySelect(t,n,i){return p`<select @change=${s=>i(s.target.value)}>
      <option value="" ?selected=${!t}>${r("keine")}</option>
      ${n.map(s=>p`<option value=${s} ?selected=${s===t}>${Ve(this.hass,s)}${de(this.hass,s)?"":` (${r("nicht verf\xFCgbar")})`}</option>`)}
    </select>`}soundSelect(t,n,i){return p`<span class="sound">
      <select @change=${s=>n(s.target.value)}>
        <option value="" ?selected=${!t}>${r("ohne Ton")}</option>
        ${Ye.filter(([s])=>s!=="alarm").map(([s,o])=>p`<option value=${s} ?selected=${s===t}>${r(o)}</option>`)}
      </select>
      <button class="small" ?disabled=${!t} title=${r("Anh\xF6ren")} aria-label=${r("Anh\xF6ren")} @click=${()=>t&&zt(t,i)}>${x("play","ic")}</button>
    </span>`}renderEvent(t,n,i,s,o,l,d,c){return!o.length&&!i.entity?p`<div class="event off"><b>${x(t,"ic")}${n}</b><p class="hint">${c}</p></div>`:p`<div class="event ${i.on?"":"off"}">
      <label class="switch"
        ><input type="checkbox" .checked=${i.on} @change=${()=>s({...i,on:!i.on})} /><b>${x(t,"ic")}${n}</b></label
      >
      <div class="rows">
        <label><span>${r("Ausl\xF6ser")}</span>${this.entitySelect(i.entity,o,h=>s({...i,entity:h}))}</label>
        <label><span>${r("Kamera")}</span>${this.entitySelect(i.camera,ye(this.hass,"camera"),h=>s({...i,camera:h}))}</label>
        <label><span>${r("Ton")}</span>${this.soundSelect(i.sound,h=>s({...i,sound:h}),l)}</label>
      </div>
      ${d?p`<p class="hint">${d}</p>`:y}
    </div>`}renderMoments(){let t=hi(this.hass,this.config?.events??[]);return t.length?p`<h3>${r("Weitere Momente")}</h3>
      <div class="checks">
        ${t.map(n=>p`<label class="check"
            ><input type="checkbox" .checked=${this.moments.has(n.id)} @change=${()=>this.moments=this.toggled(this.moments,n.id)} /><span
              >${r(n.name)}<small>${n.from}</small></span
            ></label
          >`)}
      </div>`:y}renderEvents(){let t=this.applianceCandidates();return p`<h2 tabindex="-1">${r("Worauf soll es reagieren?")}</h2>
      <p class="lead">${r("Gefunden in deinem Home Assistant. T\xF6ne sind dezent und passen zum Design \u2013 daneben kannst du sie anh\xF6ren.")}</p>
      ${this.renderEvent("bell",r("Klingel \u2192 Vollbild mit Kamera"),this.doorbell,n=>this.doorbell=n,this.doorbellCandidates(),80,void 0,r("Keine Klingel in Home Assistant gefunden \u2013 l\xE4sst sich sp\xE4ter im Studio unter Momente einrichten."))}
      ${this.renderEvent("motion",r("Bewegung an der T\xFCr \u2192 Kamera als Bild-im-Bild"),this.motion,n=>this.motion=n,this.motionCandidates(),30,r("Leiser als die Klingel, nachts (22\u20137 Uhr) stumm."),r("Kein Bewegungsmelder gefunden \u2013 l\xE4sst sich sp\xE4ter im Studio unter Momente einrichten."))}
      ${t.length?p`<div class="event">
            <b>${x("washer","ic")}${r("Ger\xE4t fertig \u2192 Hinweis und Erinnerung")}</b>
            <div class="checks">
              ${t.map(n=>p`<label class="check"
                  ><input type="checkbox" .checked=${this.appliances.has(n)} @change=${()=>this.appliances=this.toggled(this.appliances,n)} /><span
                    >${Ve(this.hass,n)}</span
                  ></label
                >`)}
            </div>
          </div>`:y}
      ${this.renderMoments()}`}renderPhotos(){let t=this.photos,n=[["none",r("Keine Fotos"),r("Das Display zeigt Uhr und Info-Seiten im gew\xE4hlten Stil. Fotos lassen sich sp\xE4ter jederzeit einschalten.")],["samples",r("Erst einmal Beispielfotos"),r("Eigene Fotos lassen sich sp\xE4ter im Studio eintragen.")],["icloud",r("iCloud-Album"),r("Fotos-App \u2192 Album teilen \u2192 \u201E\xD6ffentliche Website\u201C an \u2192 Link kopieren.")],["google",r("Google-Fotos-Album"),r("Album teilen \u2192 Link kopieren.")],["folder",r("Ordner in Home Assistant"),r("HA \u2192 Medien \u2192 Lokale Medien \u2192 Ordner \u201Eambiframe\u201C anlegen und Fotos hochladen.")]],i=(s,o,l)=>p`<label class="field"
        ><span>${o}</span><input .value=${t[s]} placeholder=${l} @input=${d=>this.photos={...this.photos,[s]:d.target.value}}
      /></label>`;return p`<h2 tabindex="-1">${r("M\xF6chtest du Fotos zeigen?")}</h2>
      <div class="grid gap">
        ${n.map(([s,o,l])=>p`<button class="choice ${this.source===s?"on":""}" aria-pressed=${this.source===s?"true":"false"} @click=${()=>this.pickSource(s)}>
            <b>${o}</b><span>${l}</span>
          </button>`)}
      </div>
      ${this.source==="icloud"?i("icloud",r("Link zum Album"),"https://photos.icloud.com/shared/album/\u2026"):this.source==="google"?i("google",r("Link zum Album"),"https://photos.app.goo.gl/\u2026"):this.source==="folder"?i("folder",r("Fotoordner"),"media-source://media_source/local/ambiframe"):this.source==="none"?y:p`<label class="field"
                ><span>${r("Platzhalter-Bilder")}</span
                ><select @change=${s=>this.photos={...t,placeholder:s.target.value}}>
                  ${Ut.map(([s,o])=>p`<option value=${s} ?selected=${t.placeholder===s}>${r(o)}</option>`)}
                </select></label
              >`}`}renderDevice(){let t=[["embedded",r("Dashboard \xFCber Ambiframe"),r("Ambiframe l\xE4uft immer; Antippen blendet das HA-Dashboard ein, danach geht es von selbst zur\xFCck.")],["screensaver",r("Ambiframe als Bildschirmschoner"),r("Fully zeigt das Dashboard; nach einer Minute ohne Ber\xFChrung erscheint Ambiframe. Klingel und Kamera holen es sofort nach vorn.")],["off",r("Nur anzeigen"),r("Keine Bedienung \u2013 z. B. f\xFCr den Fernseher.")]];return p`<h2 tabindex="-1">${r("Bedienung")}</h2>
      <div class="grid">
        ${t.map(([n,i,s])=>p`<button class="choice ${this.control===n?"on":""}" @click=${()=>this.control=n}>
            <b>${i}</b><span>${s}</span>
          </button>`)}
      </div>
      ${this.control!=="off"?p`<label class="field"
            ><span>${r("Dashboard")}</span
            ><select @change=${n=>this.dashboard=n.target.value}>
              ${Qn(this.dashboard,Ht(this.hass)).map(([n,i])=>p`<option value=${n??"/"} ?selected=${(n??"/")===this.dashboard}>${r(i)}</option>`)}
            </select></label
          >`:y}
      ${this.renderRoom()}
      <p class="hint">
        ${this.fullyButton()?r("Fully Kiosk gefunden: Ambiframe stellt Start-Seite und Bildschirmschoner selbst ein und startet das Tablet neu, falls es h\xE4ngt."):r("Tipp: Mit Fully Kiosk (und dessen HA-Integration) stellt Ambiframe das Tablet selbst ein.")}
      </p>`}renderRoom(){let t=ci(this.hass),n=pi(this.hass);return!t.length&&!n.length?y:p`<h3>${r("Im Raum")}</h3>
      ${t.length?p`<label class="field"
              ><span>${r("Ruhen, wenn niemand da ist")}</span>${this.entitySelect(this.presence,t,i=>this.presence=i)}</label
            >
            <p class="hint">${r("Nach 10 Minuten ohne Bewegung dunkelt das Display ab; wer kommt, weckt es.")}</p>`:y}
      ${n.length?p`<label class="field"
              ><span>${r("Helligkeit nach Raumlicht")}</span>${this.entitySelect(this.lux,n,i=>this.lux=i)}</label
            >
            <p class="hint">${r("Im dunklen Raum ged\xE4mpft, bei Tageslicht voll.")}</p>`:y}`}renderDone(){let{config:t,displayId:n}=this.build(),i=t.displays.find(c=>c.id===n),s=`${location.origin}/ambiframe-display?display=${encodeURIComponent(n)}`,o=(0,us.default)(0,"M");o.addData(s),o.make();let l=t.events.length-this.config.events.length,d=this.control==="off"?r("Nur anzeigen"):this.control==="screensaver"?r("Ambiframe als Bildschirmschoner"):r("Dashboard \xFCber Ambiframe");return p`<h2 tabindex="-1">${r("Fertig!")}</h2>
      <p class="lead">
        ${r("So richtest du das Ger\xE4t ein: diese Adresse im Browser des Tablets oder Fernsehers \xF6ffnen (bei Fully als Start-URL) und einmal bei Home Assistant anmelden.")}
      </p>
      <div class="done">
        <div class="qr">${St(o.createSvgTag({cellSize:4,margin:2,scalable:!0}))}</div>
        <div>
          <code>${s}</code>
          <p><button class="small" @click=${()=>navigator.clipboard?.writeText(s)}>${r("Adresse kopieren")}</button></p>
          <ul>
            <li>${r("Display \u201E{name}\u201C mit {n} Seiten",{name:i.name,n:i.playlist.length})}</li>
            ${l>0?p`<li>${r("{n} neue Ereignisse",{n:l})}</li>`:y}
            <li>${d}</li>
          </ul>
        </div>
      </div>
      ${this.renderPreview()}`}};yt.properties={hass:{attribute:!1},config:{attribute:!1},mode:{},step:{state:!0},profileId:{state:!0},name:{state:!0},pages:{state:!0},extras:{state:!0},language:{state:!0},theme:{state:!0},doorbell:{state:!0},motion:{state:!0},appliances:{state:!0},photos:{state:!0},control:{state:!0},dashboard:{state:!0},presence:{state:!0},lux:{state:!0},room:{state:!0},moments:{state:!0},distance:{state:!0},source:{state:!0}},yt.styles=[nn,D`
    :host {
      --acc: var(--s-acc, var(--primary-color, #ee9a1f));
      display: contents;
      color: var(--primary-text-color, #eee);
      font-family: var(--paper-font-body1_-_font-family, system-ui, sans-serif);
    }
    dialog::backdrop {
      background: rgba(0, 0, 0, 0.55);
      backdrop-filter: blur(6px);
    }
    .card {
      width: min(760px, calc(100% - 32px));
      max-width: none;
      max-height: calc(100dvh - 32px);
      box-sizing: border-box;
      padding: 0;
      color: inherit;
      accent-color: var(--acc);
    }
    .card[open] {
      display: flex;
      flex-direction: column;
      background: var(--card-background-color, #1c1c1c);
      border: 1px solid var(--divider-color, rgba(127, 127, 127, 0.25));
      border-radius: 18px;
      box-shadow: 0 24px 80px rgba(0, 0, 0, 0.45);
      overflow: hidden;
    }
    header,
    footer {
      display: flex;
      align-items: center;
      gap: 10px;
      padding: 14px 20px;
    }
    header {
      position: relative;
      justify-content: space-between;
      border-bottom: 1px solid var(--divider-color, rgba(127, 127, 127, 0.2));
    }
    footer {
      border-top: 1px solid var(--divider-color, rgba(127, 127, 127, 0.2));
    }
    .title {
      display: flex;
      align-items: center;
      gap: 8px;
      font-weight: 600;
    }
    .ic {
      width: 18px;
      height: 18px;
      flex: none;
      fill: none;
      stroke: currentColor;
      stroke-width: 1.5;
      stroke-linecap: round;
      stroke-linejoin: round;
    }
    .where {
      color: var(--secondary-text-color, #aaa);
      font-size: 14px;
      text-align: right;
    }
    .bar {
      position: absolute;
      left: 0;
      bottom: -1px;
      height: 2px;
      background: var(--acc);
      transition: width 0.3s ease;
    }
    @media (prefers-reduced-motion: reduce) {
      .bar {
        transition: none;
      }
    }
    h2:focus {
      outline: none;
    }
    :is(button, select, input, summary):focus-visible {
      outline: 2px solid var(--s-acc-ink, var(--acc));
      outline-offset: 2px;
    }
    main {
      padding: 6px 20px 18px;
      overflow: auto;
    }
    h2 {
      margin: 14px 0 6px;
      font-size: 21px;
      font-weight: 600;
    }
    h3 {
      margin: 18px 0 8px;
      font-size: 15px;
    }
    .lead,
    .hint {
      color: var(--secondary-text-color, #aaa);
      margin: 0 0 12px;
      line-height: 1.45;
    }
    .hint {
      font-size: 13px;
      margin-top: 8px;
    }
    .gap {
      margin-top: 16px;
    }
    .choice.pic {
      padding: 0 0 10px;
      gap: 6px;
      overflow: hidden;
    }
    .choice.pic .sthumb {
      width: 100%;
      box-sizing: border-box;
    }
    .choice.pic > :is(b, span:not(.sthumb)) {
      padding: 0 12px;
    }
    .grid.pics {
      grid-template-columns: repeat(auto-fill, minmax(140px, 1fr));
    }
    @media (min-width: 620px) {
      .grid.pics {
        grid-template-columns: repeat(3, 1fr);
      }
    }
    summary {
      cursor: pointer;
      padding: 12px 0;
      font-weight: 500;
    }
    /* Vorschau bleibt beim Wählen im Blick */
    .pinned {
      position: sticky;
      top: 0;
      z-index: 1;
      margin: 0 -20px 14px;
      padding: 8px 20px 10px;
      background: var(--card-background-color, #1c1c1c);
    }
    .pinned .preview {
      margin: 0 auto;
      width: min(100%, 48dvh);
    }
    .grid {
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(200px, 1fr));
      gap: 10px;
    }
    .choice {
      display: flex;
      flex-direction: column;
      align-items: flex-start;
      gap: 4px;
      padding: 12px 14px;
      text-align: left;
      border-radius: 12px;
    }
    .choice > b {
      display: flex;
      align-items: center;
      gap: 6px;
      font-size: 15px;
    }
    .choice > span:not(.sthumb) {
      color: var(--secondary-text-color, #aaa);
      font-size: 13px;
      line-height: 1.35;
    }
    .choice.on {
      border-color: var(--acc);
      box-shadow: inset 0 0 0 1px var(--acc);
    }
    button,
    select,
    input:not([type="checkbox"]) {
      font: inherit;
      color: inherit;
      background: var(--primary-background-color, #111);
      border: 1px solid var(--divider-color, rgba(127, 127, 127, 0.3));
      border-radius: 8px;
      padding: 8px 12px;
      min-width: 0;
    }
    button {
      cursor: pointer;
    }
    button:disabled {
      opacity: 0.45;
      cursor: default;
    }
    button.primary {
      background: var(--acc);
      border-color: var(--acc);
      color: var(--s-on-acc, var(--text-primary-color, #fff));
    }
    button.ghost {
      background: none;
      border-color: transparent;
      color: var(--secondary-text-color, #aaa);
    }
    button.small {
      padding: 6px 10px;
    }
    .grow {
      flex: 1;
    }
    .field {
      display: grid;
      grid-template-columns: 140px 1fr;
      align-items: center;
      gap: 10px;
      margin: 12px 0 0;
    }
    .field span,
    .rows label span {
      color: var(--secondary-text-color, #aaa);
      font-size: 14px;
    }
    .checks {
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(220px, 1fr));
      gap: 6px 14px;
    }
    .check {
      display: flex;
      align-items: center;
      gap: 8px;
      font-size: 14px;
    }
    .check span {
      min-width: 0;
      overflow-wrap: anywhere;
    }
    .check small {
      display: block;
      color: var(--secondary-text-color, #aaa);
      font-size: 12px;
    }
    .preview {
      position: relative;
      aspect-ratio: 16 / 9;
      margin-top: 16px;
      border-radius: 12px;
      overflow: hidden;
    }
    .preview af-display {
      position: absolute;
      inset: 0;
      pointer-events: none;
    }
    .event {
      margin: 12px 0;
      padding: 12px 14px;
      border: 1px solid var(--divider-color, rgba(127, 127, 127, 0.25));
      border-radius: 12px;
    }
    .event b {
      display: flex;
      align-items: center;
      gap: 6px;
    }
    .event.off .rows {
      opacity: 0.45;
    }
    .switch {
      display: flex;
      align-items: center;
      gap: 10px;
    }
    .rows {
      display: grid;
      gap: 8px;
      margin-top: 10px;
    }
    .rows label {
      display: grid;
      grid-template-columns: 90px 1fr;
      align-items: center;
      gap: 10px;
    }
    .sound {
      display: flex;
      gap: 6px;
    }
    .sound select {
      flex: 1;
    }
    .done {
      display: grid;
      grid-template-columns: 170px 1fr;
      gap: 18px;
      align-items: start;
    }
    .qr {
      background: #fff;
      padding: 8px;
      border-radius: 10px;
    }
    .qr svg {
      display: block;
      width: 100%;
      height: auto;
    }
    code {
      word-break: break-all;
      font-size: 13px;
    }
    ul {
      padding-left: 18px;
      color: var(--secondary-text-color, #aaa);
    }
    @media (max-width: 560px) {
      .field,
      .rows label,
      .done {
        grid-template-columns: 1fr;
      }
      .done .qr {
        width: 160px;
      }
    }
  `];F("af-wizard",yt);var ud={error:"warning",heal:"mdi:bandage",safe:"mdi:lifebuoy",start:"mdi:restart"},hd=e=>e<3600?r("{n} min",{n:Math.max(1,Math.round(e/60))}):e<86400?r("{n} h",{n:Math.round(e/3600)}):r("{n} Tage",{n:Math.round(e/86400)}),kt=class extends C{constructor(){super(...arguments);this.status={};this.issues=[];this.version=""}go(t){t&&this.dispatchEvent(new CustomEvent("go",{detail:t}))}renderClient(t){let n=t.health,i=this.version&&t.version&&t.version!==this.version,s=[[r("Zuletzt gemeldet"),ze(t.last_seen)],[r("L\xE4uft seit"),n?hd(n.uptime):t.connected?ze(t.connected):"\u2013"],[r("Seite"),t.page??"\u2013"],[r("Version"),i?p`<span style="color:var(--warning-color)">${r("veraltet")}</span>`:t.version?r("aktuell"):"\u2013"],[r("Akku"),n?.battery?`${Math.round(n.battery.level*100)} %${n.battery.charging?` \xB7 ${r("l\xE4dt")}`:""}`:"\u2013"],[r("Speicher"),n?.memory!=null?`${Math.round(n.memory*100)} %`:"\u2013"],[r("Bildschirm"),n?.screen??"\u2013"],[r("Kamera-Pannen"),n?String(n.stalls):"\u2013"]],o=[...n?.log??[]].reverse();return p`<div class="client">
      <div class="head">
        ${t.safe?p`<span class="dot bad"></span>`:y}<span>${t.name||r("Ger\xE4t")}</span>
        ${t.hidden?p`<span class="muted">· ${r("Bildschirm aus")}</span>`:y}
        ${t.safe?p`<span class="muted">· ${r("Notfallmodus")}: ${t.safe}</span>`:y}
      </div>
      <div class="facts">${s.map(([l,d])=>p`<div>${l}<b>${d}</b></div>`)}</div>
      ${n?.why?.length?p`<div class="why">
            <b>${r("Warum diese Seite?")}</b>
            <p>${n.why[0]}</p>
            ${n.why.length>1?p`<ul class="plain">${n.why.slice(1).map(l=>p`<li>${l}</li>`)}</ul>`:y}
          </div>`:y}
      ${o.length?p`<ul>
            ${o.map(l=>p`<li class=${l.kind}>${L(ud[l.kind]??"info")}<span>${l.text}</span><span class="when">${new Date(l.at).toLocaleString(Te(),{weekday:"short",hour:"2-digit",minute:"2-digit"})}</span></li>`)}
          </ul>`:y}
    </div>`}render(){let t=this.config;if(!t)return y;let n={error:"warning",warn:"info",info:"info"};return p`
      <h2>${r("Gesundheitscheck")}</h2>
      <div class="card">
        ${this.issues.length?p`<ul>
              ${this.issues.map(i=>p`<li class=${i.level}>${L(n[i.level])}<span>${i.text}</span>${i.go?p`<button class="go" @click=${()=>this.go(i.go)}>${r("Zeigen")}</button>`:y}</li>`)}
            </ul>`:p`<span class="ok">${L("check")} ${r("Alles in Ordnung: alle Entit\xE4ten da, Ger\xE4te verbunden, Fotos vorhanden.")}</span>`}
      </div>
      <h2>${r("Displays und Ger\xE4te")}</h2>
      ${t.displays.map(i=>{let s=this.status[i.id],o=s?.clients??[];return p`<div class="card">
          <div class="head">
            <span class="dot ${s?.online?"on":""}"></span>${i.name}
            <span class="muted">· ${s?.online?r("online"):s?.last_seen?r("zuletzt {when}",{when:ze(s.last_seen)}):r("noch nie verbunden")}</span>
          </div>
          ${o.length?o.map(l=>this.renderClient(l)):p`<p class="muted">${r("Gerade ist kein Ger\xE4t mit diesem Display verbunden.")}</p>`}
        </div>`})}
    `}};kt.properties={config:{attribute:!1},status:{attribute:!1},issues:{attribute:!1},version:{}},kt.styles=D`
    :host {
      display: block;
      padding: 24px;
      max-width: 1100px;
      margin: 0 auto;
      color: var(--primary-text-color);
    }
    h2 {
      font-size: 18px;
      margin: 28px 0 10px;
    }
    .card {
      background: var(--card-background-color, #fff);
      border: 1px solid var(--divider-color, #ddd);
      border-radius: 14px;
      padding: 16px 18px;
      margin-bottom: 14px;
    }
    .head {
      display: flex;
      align-items: center;
      gap: 10px;
      font-weight: 600;
    }
    .dot {
      width: 10px;
      height: 10px;
      border-radius: 50%;
      background: var(--disabled-text-color, #999);
    }
    .dot.on {
      background: var(--success-color, #4caf50);
    }
    .dot.bad {
      background: var(--error-color, #e53935);
    }
    .muted {
      color: var(--secondary-text-color);
      font-weight: 400;
      font-size: 14px;
    }
    .facts {
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(150px, 1fr));
      gap: 8px 18px;
      margin: 12px 0 4px;
    }
    .facts div {
      font-size: 13px;
      color: var(--secondary-text-color);
    }
    .facts b {
      display: block;
      font-size: 15px;
      color: var(--primary-text-color);
      font-weight: 500;
    }
    .client + .client {
      border-top: 1px solid var(--divider-color, #ddd);
      margin-top: 12px;
      padding-top: 12px;
    }
    ul {
      list-style: none;
      margin: 8px 0 0;
      padding: 0;
      display: grid;
      gap: 6px;
    }
    li {
      display: flex;
      gap: 10px;
      align-items: flex-start;
      font-size: 14px;
    }
    li .ic {
      width: 18px;
      height: 18px;
      flex: none;
      margin-top: 1px;
    }
    li.error .ic,
    li.safe .ic {
      color: var(--error-color, #e53935);
    }
    li.warn .ic,
    li.heal .ic {
      color: var(--warning-color, #ffa000);
    }
    li .when {
      margin-left: auto;
      color: var(--secondary-text-color);
      white-space: nowrap;
    }
    button.go {
      margin-left: auto;
      border: 1px solid var(--divider-color, #ccc);
      background: none;
      color: var(--primary-color);
      border-radius: 8px;
      padding: 2px 10px;
      cursor: pointer;
    }
    .ok {
      color: var(--success-color, #4caf50);
    }
    .why {
      margin: 10px 0 4px;
      padding: 10px 14px;
      border-radius: 10px;
      background: var(--secondary-background-color, rgba(127, 127, 127, 0.08));
      font-size: 14px;
      line-height: 1.45;
    }
    .why p {
      margin: 4px 0 6px;
    }
    .why ul.plain {
      display: block;
      list-style: disc;
      margin: 0;
      padding-left: 18px;
      color: var(--secondary-text-color);
    }
    .why ul.plain li {
      display: list-item;
      padding: 1px 0;
      border: 0;
    }
  `;F("af-status-view",kt);var hs="https://raw.githubusercontent.com/diggi-85/ambiframe/main/gallery/",md="https://github.com/diggi-85/ambiframe/discussions",ms={page:["mdi:file-document-outline","Seite"],style:["mdi:palette-outline","Stil"],moment:["mdi:bell-ring-outline","Moment"]},vt=class extends C{constructor(){super(...arguments);this.error="";this.paste=!1}connectedCallback(){super.connectedCallback(),this.items||this.load()}async load(){try{let t=await fetch(`${hs}index.json`,{cache:"no-cache"});if(!t.ok)throw new Error(String(t.status));this.items=(await t.json()).items??[]}catch{this.items=[],this.error=r("Die Galerie ist gerade nicht erreichbar \u2013 Dateien und Texte lassen sich trotzdem laden.")}}emit(t,n){this.dispatchEvent(new CustomEvent("import",{detail:{text:t,name:n}}))}async take(t){if(/^[\w-]+\.ya?ml$/.test(t.file))try{let n=await fetch(hs+t.file,{cache:"no-cache"});if(!n.ok)throw new Error(String(n.status));this.emit(await n.text(),t.name)}catch{this.error=r("\u201E{name}\u201C lie\xDF sich nicht laden.",{name:t.name})}}render(){return p`
      <h2>${r("Galerie")}</h2>
      <p class="muted">${r("Seiten, Stile und Momente von anderen \xFCbernehmen. Fremde Entit\xE4ten tauschst du danach gegen deine eigenen; gespeichert wird erst mit \u201ESpeichern\u201C.")}</p>
      <div class="row">
        <button @click=${async()=>{let t=await Ge();t!==null&&this.emit(t)}}>${L("mdi:file-upload-outline")} ${r("Datei laden \u2026")}</button>
        <button @click=${()=>this.paste=!this.paste}>${L("mdi:clipboard-text-outline")} ${r("Text einf\xFCgen")}</button>
        <a class="btn" href=${md} target="_blank" rel="noopener">${L("mdi:share-variant-outline")} ${r("Eigenes teilen (GitHub)")}</a>
      </div>
      ${this.paste?p`<textarea placeholder="ambiframe_page: …"></textarea>
            <div class="row"><button @click=${()=>this.emit(this.renderRoot.querySelector("textarea").value)}>${r("\xDCbernehmen")}</button></div>`:y}
      ${this.error?p`<p class="muted">${this.error}</p>`:y}
      ${this.items===void 0?p`<p class="muted">${r("L\xE4dt \u2026")}</p>`:p`<div class="grid">
            ${this.items.map(t=>p`<div class="card">
                <div class="head">${L(ms[t.kind]?.[0]??"info")}<span>${t.name}</span></div>
                <span class="kind">${r(ms[t.kind]?.[1]??"Seite")}${t.author?` \xB7 ${t.author}`:""}</span>
                ${t.description?p`<span class="muted">${t.description}</span>`:y}
                <div><button @click=${()=>this.take(t)}>${r("\xDCbernehmen")}</button></div>
              </div>`)}
          </div>`}
    `}};vt.properties={items:{state:!0},error:{state:!0},paste:{state:!0}},vt.styles=D`
    :host {
      display: block;
      padding: 24px;
      max-width: 1100px;
      margin: 0 auto;
      color: var(--primary-text-color);
    }
    h2 {
      font-size: 18px;
      margin: 0 0 6px;
    }
    .muted {
      color: var(--secondary-text-color);
      font-size: 14px;
    }
    .row {
      display: flex;
      gap: 8px;
      flex-wrap: wrap;
      margin: 14px 0 22px;
    }
    button,
    a.btn {
      border: 1px solid var(--divider-color, #ccc);
      background: none;
      color: var(--primary-color);
      border-radius: 8px;
      padding: 6px 12px;
      font: inherit;
      font-size: 14px;
      cursor: pointer;
      text-decoration: none;
      display: inline-flex;
      gap: 6px;
      align-items: center;
    }
    textarea {
      width: 100%;
      min-height: 140px;
      font-family: monospace;
      font-size: 13px;
      box-sizing: border-box;
    }
    .grid {
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(240px, 1fr));
      gap: 14px;
    }
    .card {
      background: var(--card-background-color, #fff);
      border: 1px solid var(--divider-color, #ddd);
      border-radius: 14px;
      padding: 14px 16px;
      display: grid;
      gap: 8px;
      align-content: start;
    }
    .card .head {
      display: flex;
      gap: 8px;
      align-items: center;
      font-weight: 600;
    }
    .card .kind {
      font-size: 12px;
      color: var(--secondary-text-color);
    }
  `;F("af-gallery-view",vt);function gd([e,a,t]){let n={pages:{added:r("Seite \u201E{name}\u201C neu",{name:t}),removed:r("Seite \u201E{name}\u201C gel\xF6scht",{name:t}),changed:r("Seite \u201E{name}\u201C ge\xE4ndert",{name:t})},displays:{added:r("Display \u201E{name}\u201C neu",{name:t}),removed:r("Display \u201E{name}\u201C entfernt",{name:t}),changed:r("Display \u201E{name}\u201C ge\xE4ndert",{name:t})},events:{added:r("Moment \u201E{name}\u201C neu",{name:t}),removed:r("Moment \u201E{name}\u201C gel\xF6scht",{name:t}),changed:r("Moment \u201E{name}\u201C ge\xE4ndert",{name:t})}};return n[e]?n[e][a]:e==="design"?r("Aussehen ge\xE4ndert"):e==="photos"?r("Fotos ge\xE4ndert"):r("Weitere Einstellungen ge\xE4ndert")}var wt=class extends C{constructor(){super(...arguments);this.error=""}connectedCallback(){super.connectedCallback(),this.load()}async load(){try{this.items=await this.hass?.callWS({type:"ambiframe/config/versions"})??[]}catch{this.items=[],this.error=r("Den Verlauf gibt es nach einem Neustart von Home Assistant.")}}async restore(t){try{let n=await this.hass.callWS({type:"ambiframe/config/version",n:t});this.dispatchEvent(new CustomEvent("restore",{detail:n}))}catch{this.error=r("Diese Fassung ist nicht mehr im Verlauf.")}}when(t){return t?new Date(t).toLocaleString(Te(),{weekday:"short",day:"numeric",month:"short",hour:"2-digit",minute:"2-digit"}):r("vor Beginn des Verlaufs")}render(){let t=this.items;return p`<h2>${r("Verlauf")}</h2>
      <p class="muted">${r("Die letzten Fassungen deiner Einstellungen. \u201EZur\xFCckholen\u201C l\xE4dt eine Fassung in den Entwurf \u2013 g\xFCltig wird sie erst mit \u201ESpeichern\u201C.")}</p>
      ${this.error?p`<p class="muted">${this.error}</p>`:y}
      ${t===void 0?y:t.length?p`<ol>
              ${t.map((n,i)=>p`<li class="version">
                  <span><span class="when">${this.when(n.at)}</span>${n.user?` \xB7 ${n.user}`:""}${i===0?p`<span class="now">${r("gilt gerade")}</span>`:y}</span>
                  ${i>0?p`<button @click=${()=>this.restore(n.n)}>${L("mdi:history")}${r("Zur\xFCckholen")}</button>`:y}
                  ${n.changes.length?p`<ul>
                        ${n.changes.slice(0,6).map(s=>p`<li>${gd(s)}</li>`)}
                        ${n.changes.length>6?p`<li>${r("\u2026 und {n} weitere",{n:n.changes.length-6})}</li>`:y}
                      </ul>`:y}
                </li>`)}
            </ol>`:this.error?y:p`<p class="muted">${r("Noch nichts gespeichert.")}</p>`}`}};wt.properties={hass:{attribute:!1},items:{state:!0},error:{state:!0}},wt.styles=D`
    :host {
      display: block;
      padding: 24px;
      max-width: 860px;
      margin: 0 auto;
      color: var(--primary-text-color);
    }
    h2 {
      font-size: 18px;
      margin: 0 0 6px;
    }
    .muted {
      color: var(--secondary-text-color);
      font-size: 14px;
    }
    ol {
      list-style: none;
      margin: 18px 0 0;
      padding: 0;
      display: grid;
      gap: 10px;
    }
    .version {
      display: grid;
      grid-template-columns: 1fr auto;
      gap: 4px 16px;
      align-items: start;
      padding: 14px 16px;
      border-radius: 12px;
      background: var(--card-background-color, rgba(127, 127, 127, 0.08));
      border: 1px solid var(--divider-color, rgba(127, 127, 127, 0.2));
    }
    .when {
      font-weight: 600;
    }
    .now {
      color: var(--primary-color);
      font-size: 13px;
      margin-left: 8px;
    }
    ul {
      grid-column: 1;
      margin: 4px 0 0;
      padding-left: 18px;
      font-size: 14px;
      color: var(--secondary-text-color);
    }
    button {
      grid-row: 1 / span 2;
      grid-column: 2;
      border: 1px solid var(--divider-color, #ccc);
      background: none;
      color: var(--primary-color);
      border-radius: 8px;
      padding: 6px 12px;
      font: inherit;
      font-size: 14px;
      cursor: pointer;
      display: inline-flex;
      gap: 6px;
      align-items: center;
    }
  `;F("af-versions-view",wt);var pn=[{id:"ipad10",name:"iPad (10./11. Gen.)",w:1180,h:820,approx:!0},{id:"ipadmini",name:"iPad mini",w:1133,h:744,approx:!0},{id:"ipadpro11",name:"iPad Pro 11\u2033",w:1210,h:834,approx:!0},{id:"ipadpro13",name:"iPad Pro / Air 13\u2033",w:1376,h:1032,approx:!0},{id:"taba9plus",name:"Galaxy Tab A9+",w:1280,h:800,approx:!0},{id:"taba9",name:"Galaxy Tab A9",w:1005,h:600,approx:!0},{id:"tabs9fe",name:"Galaxy Tab S9 FE",w:1152,h:720,approx:!0},{id:"firehd8",name:"Fire HD 8 / Lenovo M8",w:962,h:601,approx:!0},{id:"firehd10",name:"Fire HD 10 / Lenovo M10",w:1280,h:800,approx:!0},{id:"firemax11",name:"Fire Max 11",w:1333,h:800,approx:!0},{id:"echoshow15",name:"Echo Show 15",w:1920,h:1080,approx:!0},{id:"shellyxl",name:"Shelly Wall Display XL",w:1280,h:752},{id:"shellyx2i",name:"Shelly Wall Display X2i",w:720,h:1440},{id:"shellyx1i",name:"Shelly Wall Display X1i (4\u2033)",w:480,h:480,approx:!0},{id:"nspanel86",name:"SONOFF NSPanel Pro 86",w:480,h:480},{id:"nspanel120",name:"SONOFF NSPanel Pro 120",w:375,h:667},{id:"panel7",name:"7\u2033-Wandpanel (1024\xD7600)",w:1024,h:600,approx:!0},{id:"rpi2",name:"Raspberry Pi Touch Display 2",w:1280,h:720},{id:"tv",name:"Fernseher (Full HD)",w:1920,h:1080}],gs=["nspanel86","nspanel120","shellyx2i","taba9","ipad10","tv"],fs=(e,a)=>e.w===e.h||e.h>e.w===a?{w:e.w,h:e.h}:{w:e.h,h:e.w};var fd=new Set("sensor binary_sensor weather camera calendar light switch media_player person device_tracker input_boolean input_number input_select input_text input_datetime input_button cover climate vacuum fan lock button event image todo zone sun alarm_control_panel automation script scene select number update ai_task water_heater humidifier siren valve lawn_mower text time date schedule counter timer group remote".split(" ")),bd=/^([a-z_]+)\.[a-z0-9_]+$/,mi=(e,a=new Set)=>{if(typeof e=="string"){let t=bd.exec(e);t&&fd.has(t[1])&&a.add(e)}else if(Array.isArray(e))for(let t of e)mi(t,a);else if(e&&typeof e=="object")for(let t of Object.values(e))mi(t,a);return a},yd=15,gi=(e,a,t={},n,i)=>{let s=[],o=a?.states??{},l=Object.keys(o).length>0,d=new Map,c=(u,b,k)=>{if(l)for(let v of mi(u)){let E=o[v],z=E?E.state==="unavailable"?"warn":void 0:"error";if(!z)continue;let ee=d.get(v)??{level:z,wheres:[],go:k};ee.wheres.includes(b)||ee.wheres.push(b),d.set(v,ee)}};for(let u of e.pages){c([u.show_if,u.background],r("Seite \u201E{name}\u201C",{name:u.name}),{tab:"seiten",pageId:u.id});for(let b of u.widgets)c([b.options,b.show_if,b.tap_action,b.hold_action],r("Seite \u201E{name}\u201C",{name:u.name}),{tab:"seiten",pageId:u.id,widgetId:b.id})}for(let u of e.events)u.enabled!==!1&&c(u,r("Ereignis \u201E{name}\u201C",{name:u.name||u.title||u.id}),{tab:"ereignisse",eventId:u.id});for(let u of e.displays)c([u.night,u.watchdog,u.playlist],r("Display \u201E{name}\u201C",{name:u.name}),{tab:"wiedergabe",displayId:u.id});c(e.summary,r("KI-Zusammenfassung"),{tab:"design"});for(let[u,b]of d){let k=b.wheres.length>2?`${b.wheres.slice(0,2).join(", ")} \u2026`:b.wheres.join(", ");s.push({level:b.level,text:b.level==="error"?r("{id} gibt es nicht (mehr) \u2013 {where}",{id:u,where:k}):r("{id} ist nicht verf\xFCgbar \u2013 {where}",{id:u,where:k}),go:b.go})}let h=Date.now();for(let u of e.displays){let b=t[u.id],k={tab:"wiedergabe",displayId:u.id};if(!b||!b.online&&!b.last_seen){s.push({level:"info",text:r("Display \u201E{name}\u201C war noch nie verbunden",{name:u.name}),go:k});continue}if(!b.online&&b.last_seen&&h-new Date(b.last_seen).getTime()>yd*6e4){let v=Math.round((h-new Date(b.last_seen).getTime())/36e5);s.push({level:"warn",text:v>=1?r("Display \u201E{name}\u201C meldet sich seit {n} h nicht",{name:u.name,n:v}):r("Display \u201E{name}\u201C meldet sich nicht",{name:u.name}),go:k})}for(let v of b.clients){v.safe?s.push({level:"warn",text:r("\u201E{name}\u201C ist im Notfallmodus: {reason}",{name:v.name,reason:r(v.safe)}),go:k}):i&&v.version&&v.version!==i&&s.push({level:"info",text:r("\u201E{name}\u201C hat noch eine \xE4ltere Version",{name:v.name}),go:k});let E=Ci(v.health?.log??[]);E&&s.push({level:"warn",text:r("\u201E{name}\u201C wird etwa alle {n} Minuten von au\xDFen neu geladen \u2013 in Fully \u201EAuto Reload\u201C, in der HA-App oder am Ger\xE4t pr\xFCfen",{name:v.name,n:E}),go:k})}}let g=new Set;for(let u of e.displays){for(let b of u.playlist)g.add(b.page);u.night?.page&&g.add(u.night.page)}for(let u of e.events)u.page&&g.add(u.page);for(let u of e.pages)for(let b of u.widgets)for(let k of[b.tap_action,b.hold_action])k?.page&&g.add(k.page);for(let u of e.pages)g.has(u.id)||s.push({level:"info",text:r("Seite \u201E{name}\u201C wird nirgends gezeigt",{name:u.name}),go:{tab:"seiten",pageId:u.id}});e.pages.some(u=>u.background.type==="photo"&&g.has(u.id))&&n&&(!((n.folder??0)+(n.icloud??0))&&!e.photos.google&&Tt(e.photos)==="none"?s.push({level:"error",text:r("Der Bilderrahmen hat keine Fotos (eigene Quellen leer, keine Platzhalter)"),go:{tab:"design"}}):e.photos.folder&&n.folder===0&&s.push({level:"warn",text:r("Der Fotoordner ist leer oder fehlt"),go:{tab:"design"}}),e.photos.icloud&&n.icloud===0&&s.push({level:"warn",text:r("Das iCloud-Album liefert keine Fotos"),go:{tab:"design"}})),e.summary?.enabled&&l&&!e.summary.ai_task&&!Object.keys(o).some(u=>u.startsWith("ai_task."))&&s.push({level:"warn",text:r("KI-Zusammenfassung ist an, aber es gibt keine KI (ai_task) in Home Assistant"),go:{tab:"design"}});let f={error:0,warn:1,info:2};return s.sort((u,b)=>f[u.level]-f[b.level])};var Ue=[{id:"still",name:"Still",hint:"Nichts bewegt sich \u2013 Seiten blenden sanft \xFCber",set:{chart_motion:"off",transition:{type:"fade",duration:1.5}}},{id:"calm",name:"Ruhig",hint:"Zahlen z\xE4hlen, Balken wachsen \u2013 danach lebt die Seite leise weiter, passend zum Stil",set:{}},{id:"lively",name:"Lebendig",hint:"Flotter, Karten deutlich nacheinander, neue Werte leuchten auf, Seitenwechsel jedes Mal anders",set:{chart_motion:"soft",motion:{duration:.9,strength:"strong",stagger:"strong",highlight:"both"},transition:{type:"random",duration:1.6}}},{id:"playful",name:"Verspielt",hint:"Federnd mit Nachschwingen, Seiten drehen sich um",set:{chart_motion:"spring",motion:{strength:"strong",stagger:"strong",highlight:"both"},transition:{type:"flip",duration:1.4}}},{id:"stage",name:"B\xFChne",hint:"Gro\xDFer Auftritt: Karten kommen aus der Tiefe, schwingen nach und reagieren auf Ger\xE4te",set:{chart_motion:"spring",motion:{duration:1.4,strength:"stage",stagger:"strong",highlight:"both",react:"pulse"},transition:{type:"cube",duration:1.8}}}],un=(e,a)=>JSON.stringify(e??null)===JSON.stringify(a??null),bs=e=>e&&Object.keys(e).length?e:void 0,ys=e=>Ue.find(a=>un(e.chart_motion,a.set.chart_motion)&&un(bs(e.motion),a.set.motion)&&un(bs(e.transition),a.set.transition))?.id,kd={soft:"weich",spring:"federnd",fade:"einblenden",off:"aus"},vd={fade:"\xDCberblenden",blur:"Weich (Unsch\xE4rfe)",slide:"Schieben",zoom:"Zoom",cube:"W\xFCrfel (3D)",flip:"Umdrehen (3D)",page:"Bl\xE4ttern",curtain:"Vorhang",circle:"Kreis aus der Mitte",rise:"Aufsteigen (Karten nacheinander)",random:"Zuf\xE4llig \u2013 jedes Mal anders"},ks=e=>{let a=e.motion??{},t=r(vd[e.transition?.type??"fade"]);return e.chart_motion==="off"?[r("Zahlen und Diagramme still"),t].join(" \xB7 "):[r(kd[e.chart_motion??""]??"wie der Stil"),`${String(a.duration??1.1).replace(".",",")} s`,a.stagger==="off"?r("alle Karten zugleich"):a.stagger==="strong"?r("Karten deutlich nacheinander"):r("Karten nacheinander"),a.highlight==="off"?r("ohne Hervorhebung"):a.highlight==="arrow"?r("Pfeil bei neuen Werten"):r("neue Werte leuchten auf"),t].join(" \xB7 ")},fi=["pip_size","pip_layout","open_full","full_duration"],hn=[{id:"small",name:"Klein in der Ecke",hint:"Nur das Bild, Titel darauf",set:{pip_size:"small",pip_layout:"video"}},{id:"normal",name:"Normal",hint:"Bild mit Text darunter \u2013 Antippen zeigt es gro\xDF",set:{}},{id:"large",name:"Gro\xDF",hint:"Gut aus der Entfernung zu sehen",set:{pip_size:"large"}},{id:"full",name:"Gleich Vollbild",hint:"Sofort die ganze Fl\xE4che, nach 2 min zur\xFCck",set:{open_full:!0,full_duration:120}}],bi=["style","mini_layout"],mn=[{id:"pill",name:"Pille",hint:"Eine Zeile mit rundem Cover, solange Musik l\xE4uft",set:{style:"mini",mini_layout:"pill"}},{id:"card",name:"Karte",hint:"Cover und Titel in der Ecke, solange Musik l\xE4uft",set:{style:"mini"}},{id:"cover",name:"Gro\xDFes Cover",hint:"Cover gro\xDF, Text darunter",set:{style:"mini",mini_layout:"cover"}},{id:"full",name:"Vollbild beim Liedwechsel",hint:"Kurz das Cover \xFCber den ganzen Bildschirm",set:{style:"fullscreen"}}],yi=(e,a,t)=>a.find(n=>t.every(i=>un(e[i],n.set[i])))?.id,vs=(e,a,t)=>{let n={...e};for(let i of t)delete n[i];return{...n,...a.set}},gn=[{id:"trigger",title:"Ausl\xF6ser",keys:["entity","entities","from","to","event_types"]},{id:"look",title:"Darstellung",keys:["action","page","style","mini_layout","mini_full","mini_position","mini_size","mini_cover","mini_progress","mini_background","camera","effect","title","where","icon","text","text_attribute","cost","open_full","both_full","pip_tap","full_duration","pip_position","pip_size","pip_layout","pip_snooze","info_layout"]},{id:"time",title:"Dauer und Erinnerung",keys:["duration","max","hold_after","cooldown","interval","mini_duration","mini_paused","reminder","chip","reminder_clear"]},{id:"sound",title:"Ton",keys:["sound","sound_repeat","sound_interval","volume"]},{id:"where",title:"Auf mehreren Displays",keys:["target","wave_delay"]},{id:"limits",title:"Wann nicht",keys:["at_night","quiet.after","quiet.before","quiet_action","only_home","show_if","displays"]}],ws=e=>gn.find(a=>a.keys.includes(e))?.id,ki=[{id:"type",title:"Schrift und Lesbarkeit",keys:["design.fonts.display","design.fonts.text","design.type_breathe","design.text_size","design.contrast","design.language"]},{id:"color",title:"Farben im Detail",keys:["design.accent","design.evening","design.cover_players","design.photo_colors","design.photo_tint","design.data_color.entity","design.data_color.scale","design.data_color.low","design.data_color.high"]},{id:"tiles",title:"Kacheln",keys:["design.glass"]},{id:"ambient",title:"Atmosph\xE4re im Detail",keys:["design.ambient.strength","design.ambient.speed","design.ambient.color"]}],xs=e=>e.startsWith("design.motion")||e.startsWith("design.transition")||e==="design.chart_motion"?"motion":ki.find(a=>a.keys.includes(e))?.id,wd=new Set(["theme","mode","transition","text_size","contrast"]),$s=(e,a)=>{let t=[];for(let n of e.displays){let i=n,s=n.design??{},o=!1;for(let l of a)l!=="css"&&(wd.has(l)&&i[l]!==void 0&&(delete i[l],o=!0),s[l]!==void 0&&(delete s[l],o=!0));n.design&&!Object.keys(n.design).length&&delete i.design,o&&t.push(n.name)}return t},Ss=(e,a)=>{let t=e,n=a;return[...new Set([...Object.keys(t),...Object.keys(n)])].filter(i=>JSON.stringify(t[i])!==JSON.stringify(n[i]))};var xd={run:"Wenn {name} l\xE4uft",running:"Wenn {name} l\xE4uft",playing:"Wenn {name} spielt",finished:"Wenn {name} fertig ist",complete:"Wenn {name} fertig ist",completed:"Wenn {name} fertig ist",done:"Wenn {name} fertig ist",open:"Wenn {name} aufgeht",closed:"Wenn {name} zugeht",home:"Wenn {name} nach Hause kommt",not_home:"Wenn {name} das Haus verl\xE4sst"},X="__all",xt=e=>ae(e,{lineWidth:120,noRefs:!0}),Fs="ambiframe-editor-advanced",$d=()=>{try{return localStorage.getItem(Fs)==="1"}catch{return!1}},Ms="ambiframe-preview-device",Sd=()=>{try{return JSON.parse(localStorage.getItem(Ms)??"{}")}catch{return{}}},vi=[["inhalte","Inhalte","Was soll es zeigen?"],["aussehen","Aussehen","Wie soll es wirken?"],["bewegung","Bewegung","Wie lebendig soll es sein?"],["momente","Momente","Wann soll etwas passieren?"],["ort","Ger\xE4t","Wo h\xE4ngt es, wie wird es bedient?"]],Ed=[["ort","Ort & Ger\xE4t","Wo h\xE4ngt es?"],["inhalte","Inhalte","Was soll es zeigen?"],["aussehen","Aussehen","Wie soll es wirken?"],["momente","Momente","Wann soll etwas passieren?"]],Es={inhalte:"mdi:view-carousel-outline",aussehen:"mdi:palette-outline",bewegung:"mdi:motion-play-outline",momente:"mdi:bell-ring-outline",ort:"mdi:tablet",laufband:"mdi:ticker",technik:"mdi:image-multiple-outline"},_s=[["aussehen","Aussehen","Stil, Farben und Schrift aller Displays"],["bewegung","Bewegung","\xDCberg\xE4nge, Animation, Fotos und Momente an einer Stelle"],["momente","Momente","Wenn \u2026 dann \u2026 \u2013 f\xFCr alle Displays"],["laufband","Laufb\xE4nder","Was unten durchl\xE4uft: Zuhause und Nachrichten"],["inhalte","Seiten","Alle Seiten, die Displays zeigen k\xF6nnen"],["technik","Fotos & KI","Gemeinsame Quellen und Dienste"]],bn=[["wann","Wann?",["trigger","limits"]],["was","Was?",["look"]],["wie","Wie?",["time","sound","where","rest"]]],_d=e=>bn.find(([,,a])=>a.includes(e))?.[0]??"was",As=[["Karten","card_style",[[void 0,"wie der Stil"],["solid","gef\xFCllt"],["glass","Glas"],["outline","nur Umriss"],["none","ohne Fl\xE4che"]]],["Abstand","gap",[[8,"eng"],[void 0,"normal"],[28,"luftig"]]],["Ecken","radius",[[0,"eckig"],[12,"leicht rund"],[void 0,"wie der Stil"],[40,"rund"]]]],wi=[["","jede Runde"],["2","jede 2. Runde"],["3","jede 3. Runde"],["4","jede 4. Runde"],["5","jede 5. Runde"],["10","jede 10. Runde"],["at","zu festen Zeiten"]],Ad=["gap","per_day","weekdays","new_if","follows"],Ps=["mon","tue","wed","thu","fri","sat","sun"],Rs=e=>Di(new Date(2024,0,1+Ps.indexOf(e))),Td=e=>[{key:"gap",label:"Fr\xFChestens wieder nach (Minuten)",type:"number",min:1,placeholder:"\u2013",help:"Verl\xE4sslicher als \u201Ejede N-te Runde\u201C: z\xE4hlt echte Zeit, egal wie lang eine Runde gerade dauert."},{key:"per_day",label:"H\xF6chstens pro Tag",type:"number",min:1,placeholder:"\u2013",help:"1 = einmal am Tag, z. B. f\xFCr einen R\xFCckblick oder die Morgen\xFCbersicht."},{key:"weekdays",label:"Nur an diesen Tagen",type:"multi",options:()=>Ps.map(a=>[a,Rs(a)])},{key:"new_if",label:"Nur wenn neu",type:"entity",placeholder:"aus",help:"Die Seite kommt nur, wenn sich der Zustand dieser Entit\xE4t seit dem letzten Mal ge\xE4ndert hat \u2013 etwa eine neue Folge oder ein neues Paket."},{key:"follows",label:"Immer direkt nach",type:"select",options:[["","\u2013 (normal in der Runde)"],...e]}],Ts=(e,a)=>[e.gap?r("alle \u2265 {n} min",{n:e.gap}):"",e.per_day?r("{n}\xD7 am Tag",{n:e.per_day}):"",e.weekdays?.length?e.weekdays.map(Rs).join(", "):"",e.new_if?r("nur wenn neu"):"",e.follows?r("direkt nach \u201E{name}\u201C",{name:a(e.follows)}):""].filter(Boolean).join(" \xB7 "),Ld=e=>[...new Set(e.split(/[,;\s]+/).map(a=>a.trim().match(/^(\*|[01]?\d|2[0-3])[:.]([0-5]\d)$/)).filter(a=>!!a).map(a=>`${a[1]==="*"?"*":a[1].padStart(2,"0")}:${a[2]}`))],Id=["accent","evening","fonts","ambient","colors","radius","card_style","gap","css","cover_colors","photo_colors","photo_tint","type_breathe","glass","data_color","palette","chart_motion","motion","ha_theme"],Ls=new Set(["name","theme","mode","transition.type","transition.duration","ticker","home_ticker"]),Is=["home_ticker","ticker"],zd=new Set(["design.palette","design.ambient.type","design.cover_colors","design.photo_colors","design.card_style","design.gap","design.radius"]),Ae=e=>e.filter(a=>!zd.has(a.key)),yn=[{id:"always",name:"immer",show_if:[]},{id:"morning",name:"nur morgens",show_if:[{condition:"time",after:"05:00",before:"11:00"}]},{id:"day",name:"nur tags\xFCber",show_if:[{condition:"time",after:"08:00",before:"18:00"}]},{id:"evening",name:"nur abends",show_if:[{condition:"time",after:"17:00",before:"23:00"}]}],zs=(e,a)=>{if(!a.length)return 0;let t=a.findIndex(n=>e<n.bottom);return t===-1?a.length-1:t},Dd=e=>{let a=e?.find(s=>s.condition==="time"),t=s=>{let o=/^(\d{1,2}):(\d{2})/.exec(s??"");return o?Number(o[1])*60+Number(o[2]):null},n=t(a?.after)??0,i=t(a?.before)??1440;return n>i?[[0,i],[n,1440]]:[[n,i]]},Ds=e=>e?.length?yn.find(a=>JSON.stringify(a.show_if)===JSON.stringify(e))?.id??"custom":"always",Nd=[["Ruhig",["none","particles","flow","hue","bokeh","mist","aurora"]],["Gem\xFCtlich",["fire","lava","waves","glitter"]]],xi=e=>ot.find(([a])=>a===e)?.[1]??"Aus",$i=e=>e.startsWith("design.ambient")||e.startsWith("design.transition")||e==="design.chart_motion"||e.startsWith("design.motion")||e.startsWith("transition."),Od=[{id:"klassisch",name:"Klassisch",hint:"Fraunces \xFCberall \u2013 warm und klassisch",display:"fraunces",text:"fraunces"},{id:"modern",name:"Modern",hint:"Geist \xFCberall \u2013 klar, technisch, ruhige Ziffern",display:"geist",text:"geist"},{id:"magazin",name:"Magazin",hint:"Playfair \xFCberall \u2013 elegant wie eine Zeitschrift",display:"playfair",text:"playfair"}],Cd=(e,a)=>[r(e?lt.find(([t])=>t===e)?.[1]??"\xDCberblenden":"wie der Stil"),a?`${a} s`:""].filter(Boolean).join(" \xB7 "),Fd=e=>r({off:"aus",soft:"sanft",strong:"deutlich"}[e??""]??"normal"),Md=e=>{let a=e.events.filter(n=>n.enter||n.enter_duration||n.exit_duration).length,t=r(Gt.find(([n])=>n===e.design.moments?.enter)?.[1]??"wie der Stil");return a?`${t} \xB7 ${r("{n} eigene",{n:a})}`:t},Ws=e=>{let a=e.widgets.filter(t=>t.look?.motion||t.look?.motion_duration).length;return[e.transition?.type||e.transition?.duration?r("eigener Seitenwechsel"):"",e.motion&&Object.keys(e.motion).length?r("eigene Bewegung"):"",e.background?.ambient?r("eigene Atmosph\xE4re"):"",a?r("{n} Kacheln eigen",{n:a}):""].filter(Boolean).join(" \xB7 ")||r("wie das Display")},Pd=e=>{let a=e.pages.filter(t=>Ws(t)!==r("wie das Display")).length;return a?r("{n} mit eigener Bewegung",{n:a}):r("alle wie das Display")},Ns=e=>(e.kind==="media"||!e.entity)&&!e.entities?.length,fn={alarm:"Vollbild",live:"Bild-im-Bild",info:"Hinweis",page:"Seite zeigen",media:"Musik-Cover",effect:"Anlass-Animation"},Rd={alarm:"bell",live:"cam",info:"info",media:"music",page:"page",effect:"sparkle",control:"carousel"},Wd={next:"n\xE4chste Seite",prev:"vorherige Seite",pause:"anhalten oder weiter",page:"zu \u201E{page}\u201C springen"},Bd=(e,a)=>{e.displays=e.displays.filter(n=>n.id!==a);let t=n=>{if(Array.isArray(n))n.forEach(t);else if(n&&typeof n=="object")for(let[i,s]of Object.entries(n))i==="displays"&&Array.isArray(s)&&s.includes(a)&&s.length>1?n[i]=s.filter(o=>o!==a):t(s)};t({...e,displays:void 0})},Os=e=>{let a=[...e.currentTarget.querySelectorAll("[role=tab]")],t=a.indexOf(e.target),n={ArrowRight:t+1,ArrowLeft:t-1,Home:0,End:a.length-1}[e.key];if(t<0||n===void 0)return;e.preventDefault();let i=a[(n+a.length)%a.length];i.click(),i.focus()};var $t=class extends C{constructor(){super(...arguments);this.view="overview";this.narrow=!1;this.editPage="";this.backView="overview";this.note=null;this.yaml="";this.importText=null;this.presetName="";this.variantAccent="";this.condOpen=-1;this.rulesOpen=-1;this.summaryNote="";this.canUndo=!1;this.canRedo=!1;this.history=[];this.future=[];this.coalesceKey="";this.formKey="";this.wizardSkipped=!1;this.displayId="";this.step="ort";this.wizard=!1;this.pageIdx=0;this.previewMode="";this.previewDevices=Sd();this.hoverTheme="";this.themeFilter="";this.openEvent="";this.dirty=!1;this.saving=!1;this.advanced=$d();this.status={};this.saved="";this.external="";this.newVersion=!1;this.onVisible=()=>{document.hidden||this.checkVersion()};this.overwrite=!1;this.fitObserver=new ResizeObserver(()=>this.fitDevices());this.onKey=t=>{let n=t.composedPath()[0]?.matches?.("input, textarea, select, [contenteditable]"),i=t.metaKey||t.ctrlKey;if(t.key==="Escape"&&(this.rowMenu||this.moreOpen)){let s=this.renderRoot.querySelector(".rel > .menu")?.previousElementSibling;this.rowMenu="",this.moreOpen=!1,s?.focus()}else i&&t.key.toLowerCase()==="k"||t.key==="/"&&!n?(t.preventDefault(),this.openSearch()):i&&t.key.toLowerCase()==="s"?(t.preventDefault(),this.dirty&&this.save()):i&&t.key.toLowerCase()==="z"&&!n?(t.preventDefault(),t.shiftKey?this.redo():this.undo()):i&&t.key.toLowerCase()==="y"&&!n&&(t.preventDefault(),this.redo())};this.momentLast={};this.settingQuery="";this.findKey="";this.openFolds=new Set;this.searchOpen=!1;this.moreOpen=!1;this.rowMenu="";this.onOutside=t=>{!this.rowMenu&&!this.moreOpen||t.composedPath().some(n=>n.classList?.contains("rel"))||(this.rowMenu="",this.moreOpen=!1)};this.momentTab="wann";this.fitDevices=()=>{for(let t of this.renderRoot.querySelectorAll(".dev")){let n=t.parentElement;t.style.transform=`scale(${n.clientWidth/Number(t.dataset.w)})`}};this.beforeAdd="";this.addDisplay=()=>{let t=this.draft;this.beforeAdd=JSON.stringify(t);let n=r("Neues Display"),i=M(se(n),t.displays.map(s=>s.id));this.mutate(s=>s.displays.push(sn(le[0],s,i,n))),this.openDisplay(i,!0)};this.pairMsg="";this.ipadUrl=t=>`ambiframe-${t.replace(/_/g,"-")}`;this.previewHidden=(()=>{try{return localStorage.getItem("ambiframe-studio-nopreview")==="1"}catch{return!1}})()}async checkVersion(){try{let t=await fetch("/ambiframe_static/version.json",{cache:"no-store"}),n=t.ok?(await t.json()).version:void 0;if(!n||n==="2026-12-23T13:16:08.251Z")return;this.newVersion=!0}catch{}}async reloadFresh(){let t=fetch(new URL("./ambiframe.js",import.meta.url),{cache:"reload"}).catch(()=>{});await Promise.race([t,new Promise(n=>setTimeout(n,8e3))]),location.reload()}updated(){this.fitDevices();let t=this.renderRoot.querySelector(".tablist .tab.on"),n=t?.parentElement;t&&n&&n.scrollWidth>n.clientWidth&&(t.offsetLeft<n.scrollLeft||t.offsetLeft+t.offsetWidth>n.scrollLeft+n.clientWidth)&&(n.scrollLeft=t.offsetLeft-24);for(let i of this.renderRoot.querySelectorAll(".dev-screen"))this.fitObserver.observe(i)}connectedCallback(){super.connectedCallback(),this.load(),window.addEventListener("keydown",this.onKey),window.addEventListener("pointerdown",this.onOutside),this.statusTimer=window.setInterval(()=>{this.loadStatus()},15e3),this.versionTimer=window.setInterval(()=>{this.checkVersion()},12e4),document.addEventListener("visibilitychange",this.onVisible),this.checkVersion()}disconnectedCallback(){super.disconnectedCallback(),this.fitObserver.disconnect(),window.removeEventListener("keydown",this.onKey),window.removeEventListener("pointerdown",this.onOutside),document.removeEventListener("visibilitychange",this.onVisible),clearInterval(this.statusTimer),clearInterval(this.versionTimer),this.unsubConfig?.then(t=>typeof t=="function"?t():void 0).catch(()=>{}),this.unsubConfig=void 0,this.unsubLast?.then(t=>typeof t=="function"?t():void 0).catch(()=>{}),this.unsubLast=void 0}watchConfig(){this.unsubConfig||!this.hass||(this.unsubConfig=Promise.resolve(this.hass.connection.subscribeMessage(t=>{let n=JSON.stringify(t.config);!this.draft||n===this.saved||(this.dirty?(this.external=n,this.showNote({kind:"error",text:r("Inzwischen anderswo gespeichert. \u201EVerwerfen\u201C l\xE4dt den neuen Stand, \u201ESpeichern\u201C \xFCberschreibt ihn.")})):(this.saved=n,this.draft=structuredClone(t.config),this.history=[],this.future=[],this.syncUndo(),this.showNote({kind:"ok",text:r("Anderswo ge\xE4ndert \u2013 neuer Stand \xFCbernommen.")})))},{type:"ambiframe/config/subscribe"})).catch(()=>this.unsubConfig=void 0))}watchLast(){this.unsubLast||!this.hass||(this.unsubLast=Promise.resolve(this.hass.connection.subscribeMessage(t=>{this.momentLast=t.last??{},this.requestUpdate()},{type:"ambiframe/history/subscribe"})).catch(()=>{}))}async showOnDisplay(t,n){try{await this.hass.callWS({type:"ambiframe/display/test",display_id:n.id,event:t}),this.showNote({kind:"ok",text:r("\u201E{moment}\u201C erscheint jetzt auf \u201E{name}\u201C.",{moment:t.name||t.title||t.id,name:n.name})})}catch(i){let s=i?.code;this.showNote({kind:"error",text:s==="unknown_command"?r("Das geht nach einem Neustart von Home Assistant."):s==="offline"?r("\u201E{name}\u201C zeigt gerade kein Ambiframe.",{name:n.name}):r("Das hat nicht geklappt: {error}",{error:i?.message??""})})}}async loadStatus(){if(this.hass)try{this.status=await this.hass.callWS({type:"ambiframe/displays/status"})}catch{}}async load(){if(!this.hass)return;let t=this.hass,n=await t.callWS({type:"ambiframe/config"}).catch(()=>new Promise(o=>{let l;t.connection.subscribeMessage(d=>{o(d.config),l?.()},{type:"ambiframe/config/subscribe"}).then(d=>l=d)}));this.saved=JSON.stringify(n),this.draft=structuredClone(n),this.dirty=!1,this.external="",this.overwrite=!1,this.watchConfig(),this.watchLast(),this.history=[],this.future=[],this.coalesceKey="",this.yaml="",this.syncUndo();let i=new URLSearchParams(location.search),s=i.get("studio");if(s&&(s===X||n.displays.some(o=>o.id===s))&&this.view==="overview"){this.openDisplay(s);let o=i.get("step");o&&this.goStep(o)}await this.loadStatus()}willUpdate(t){t.has("hass")&&!this.draft&&this.hass&&this.load(),this.draft&&(Y.displays=this.draft.displays.map(n=>[n.id,n.name]),Y.pages=this.draft.pages.map(n=>[n.id,n.name])),t.has("hass")&&(Y.dashboards=Ht(this.hass),Y.themes=Object.keys(this.hass?.themes?.themes??{}).sort((n,i)=>n.localeCompare(i)))}get all(){return this.displayId===X}get display(){return this.draft?.displays.find(t=>t.id===this.displayId)}get previewDisplay(){return this.all?this.draft?.displays[0]:this.display}mutate(t,n=""){if(!this.draft)return;let i=n||this.formKey;(!i||i!==this.coalesceKey)&&(this.history.push(JSON.stringify(this.draft)),this.history.length>100&&this.history.shift(),this.future=[]),this.coalesceKey=i;let s=structuredClone(this.draft);t(s),this.draft=s,this.dirty=JSON.stringify(s)!==this.saved,this.syncUndo()}restoreVersion(t){this.mutate(n=>{for(let i of Object.keys(n))delete n[i];Object.assign(n,structuredClone(t))},"restore-version"),this.view="overview",this.showNote({kind:"ok",text:r("Fassung geladen \u2013 mit \u201ESpeichern\u201C wiederherstellen oder r\xFCckg\xE4ngig machen.")})}undo(){let t=this.history.pop();!t||!this.draft||(this.future.push(JSON.stringify(this.draft)),this.draft=JSON.parse(t),this.coalesceKey="",this.dirty=t!==this.saved,this.syncUndo())}redo(){let t=this.future.pop();!t||!this.draft||(this.history.push(JSON.stringify(this.draft)),this.draft=JSON.parse(t),this.coalesceKey="",this.dirty=t!==this.saved,this.syncUndo())}syncUndo(){this.canUndo=this.history.length>0,this.canRedo=this.future.length>0}showNote(t){this.note=t,clearTimeout(this.noteTimer),this.noteTimer=window.setTimeout(()=>this.note=null,t.kind==="error"?12e3:6e3)}settingsIndex(){let t=this.draft,n=(o,l,d=!1)=>l.filter(c=>c.label).map(c=>({step:o,label:r(c.label),key:c.key,advanced:d||Un(c),help:c.help?r(c.help):""})),i=this.all?[...n("aussehen",Ae(qt.filter(o=>o.key!=="design.mode"))),...n("aussehen",Ae(Ee.filter(o=>!$i(o.key)))),...n("bewegung",Ae(Ee.filter(o=>$i(o.key)))),...n("bewegung",Yt),...n("bewegung",jt),...n("momente",dt(t).filter(o=>!["name","enabled","kind"].includes(o.key))),...n("momente",Vt),...n("laufband",si),...n("laufband",ai),...n("technik",ri),...n("technik",ii)]:[...n("inhalte",ge(t).filter(o=>o.key.startsWith("night.")||Is.includes(o.key))),...n("inhalte",fe.filter(o=>o.key==="design.ticker_look")),...n("aussehen",Ae(fe.filter(o=>o.key!=="design.css"&&o.key!=="design.ticker_look"&&!$i(o.key)))),...n("bewegung",[...Ae(fe.filter(o=>o.key.startsWith("design.ambient"))),...this.displayMotionFields(t)]),...n("bewegung",Yt),...n("bewegung",jt),...n("momente",dt(t).filter(o=>!["name","enabled","kind"].includes(o.key))),...n("technik",ge(t).filter(o=>!Ls.has(o.key)&&!o.key.startsWith("night."))),...n("technik",ei(t)),...n("technik",ti),...n("momente",Vt),...n("technik",ni),...n("technik",Xn),...n("aussehen",Zt)],s=new Set;return i.filter(o=>!s.has(`${o.step}|${o.key}|${o.label}`)&&!!s.add(`${o.step}|${o.key}|${o.label}`))}displayMotionFields(t){return[...Ee.filter(n=>n.key==="design.chart_motion"||n.key.startsWith("design.motion.")),...ge(t).filter(n=>n.key.startsWith("transition."))]}fold(t,n,i,s){let o=this.openFolds.has(t);return p`<details
      class="fold"
      ?open=${o}
      @toggle=${l=>{let d=l.target.open;d!==this.openFolds.has(t)&&(d?this.openFolds.add(t):this.openFolds.delete(t),typeof s=="function"&&this.requestUpdate())}}
    >
      <summary><b>${r(n)}</b><span>${i}</span></summary>
      <div class="fold-body">${typeof s=="function"?o?s():y:s}</div>
    </details>`}moods(t,n,i,s){return p`<div class="moods">
        ${t.map(o=>p`<button class="mood ${n===o.id?"on":""}" aria-pressed=${n===o.id?"true":"false"} @click=${()=>i(o.id)}>
            ${t===Ue?p`<span class="mood-demo m-${o.id}" aria-hidden="true"><i></i><i></i><i></i></span>`:y}
            <b>${r(o.name)}</b><small>${r(o.hint)}</small>
          </button>`)}
        ${s??y}
      </div>
      ${n?y:p`<p class="muted small">${r("Eigene Mischung \u2013 unter \u201EAnpassen\u201C eingestellt.")}</p>`}`}settingMatches(){let t=this.settingQuery.trim().toLowerCase();return t.length<2?[]:this.settingsIndex().filter(n=>n.label.toLowerCase().includes(t)||n.help.toLowerCase().includes(t)).slice(0,8)}goToSetting(t){if(t.advanced&&!this.advanced&&this.setAdvanced(!0),this.step=!this.all&&t.step==="technik"?"ort":t.step,t.step==="aussehen"){let n=t.key.startsWith("photos.")?"photos":xs(t.key);n&&this.openFolds.add(`look:${n}`)}else if(t.step==="bewegung")this.openFolds.add(t.key==="photos.motion"?"move:photos":t.key.startsWith("design.moments")?"move:moments":t.key.includes("ambient")?"look:ambient":t.key.includes("transition")?"look:transition":"look:motion");else if(t.step==="momente"){let n=dt(this.draft).find(o=>o.key===t.key),i=this.draft.events.find(o=>!n?.when||n.when(o))??this.draft.events[0],s=ws(t.key);i&&(this.openEvent=i.id,this.momentTab=_d(s??"rest"))}this.settingQuery="",this.searchOpen=!1,this.findKey=t.key,this.requestUpdate(),window.setTimeout(()=>{this.findKey="",this.requestUpdate()},3e3)}openSearch(){this.view==="display"&&(this.searchOpen=!0,this.requestUpdate(),this.updateComplete.then(()=>this.renderRoot.querySelector(".searchbox input")?.focus()))}renderSearchOverlay(){return p`<div class="scrim" @click=${t=>t.target===t.currentTarget&&this.closeSearch()}>
      <div class="searchbox" role="dialog" aria-label=${r("Einstellung suchen")} @keydown=${t=>t.key==="Escape"&&this.closeSearch()}>${this.renderSettingSearch()}</div>
    </div>`}closeSearch(){this.searchOpen=!1,this.settingQuery="",this.requestUpdate()}renderSettingSearch(){let t=this.settingMatches(),n=new Map((this.all?_s:vi).map(([i,s])=>[i,r(s)]));return this.all||n.set("technik",r("Ger\xE4t")),p`<div class="setsearch">
      <input
        type="search"
        placeholder=${r("Einstellung suchen \u2026")}
        .value=${this.settingQuery}
        @input=${i=>{this.settingQuery=i.target.value,this.requestUpdate()}}
      />
      ${t.length?p`<div class="hits">${t.map(i=>p`<button @click=${()=>this.goToSetting(i)}><b>${i.label}</b><span>${n.get(i.step)??""}</span></button>`)}</div>`:this.settingQuery.trim().length>=2?p`<div class="hits"><span class="muted">${r("Nichts gefunden")}</span></div>`:y}
    </div>`}touchDrag(t,n){if(t.pointerType==="mouse")return;t.preventDefault();let i=t.currentTarget,s=[...this.renderRoot.querySelectorAll(".playlist:not(.lib) > li")].map(d=>d.getBoundingClientRect());i.setPointerCapture?.(t.pointerId);let o=d=>{this.dragOver=zs(d.clientY,s),this.requestUpdate()},l=d=>{i.removeEventListener("pointermove",o),i.removeEventListener("pointerup",l),i.removeEventListener("pointercancel",l);let c=d.type==="pointerup"?zs(d.clientY,s):n;this.dragOver=void 0,c!==n?this.movePlaylist(n,c):this.requestUpdate()};i.addEventListener("pointermove",o),i.addEventListener("pointerup",l),i.addEventListener("pointercancel",l)}movePlaylist(t,n){!Number.isInteger(t)||t===n||(this.mutateDisplay(i=>{t<0||t>=i.playlist.length||n<0||n>=i.playlist.length||i.playlist.splice(n,0,...i.playlist.splice(t,1))}),this.pageIdx=n)}mutateDisplay(t){this.mutate(n=>{let i=n.displays.find(s=>s.id===this.displayId);i&&t(i)})}async save(){if(!this.hass||!this.draft)return;let t=this.draft.events.find(Ns);if(t){this.view="display",this.displayId||(this.displayId=X),this.step="momente",this.openEvent=t.id,alert(r("Beim Moment \u201E{name}\u201C fehlt noch der Ausl\xF6ser \u2013 bitte unter \u201EAnpassen\u201C w\xE4hlen oder den Moment l\xF6schen.",{name:t.name||t.id}));return}if(this.external&&!this.overwrite){this.overwrite=!0,this.showNote({kind:"error",text:r("Inzwischen anderswo ge\xE4ndert \u2013 noch einmal \u201ESpeichern\u201C \xFCberschreibt diese \xC4nderungen.")});return}this.saving=!0;try{let n=JSON.stringify(this.draft);await this.hass.callWS({type:"ambiframe/config/save",config:this.draft,language:Ai()}),this.saved=n,this.external="",this.overwrite=!1,this.dirty=JSON.stringify(this.draft)!==n,this.showNote({kind:"ok",text:r("Gespeichert \u2013 alle Displays zeigen es sofort.")})}catch(n){let i=n;alert(r("Speichern fehlgeschlagen: {msg}",{msg:typeof i?.message=="string"?i.message:String(i?.code??n)}))}finally{this.saving=!1}}openPage(t){this.view!=="page"&&(this.backView=this.view==="status"||this.view==="gallery"||this.view==="versions"?"overview":this.view),this.editPage=t,this.view="page"}previewHass(){let t=this.hass;if(!t||this.previewMode!=="night")return t;let n={...t.states},i=this.previewDisplay?.night?.entity;return this.previewMode==="night"&&i&&(n[i]={...n[i]??{entity_id:i,attributes:{},last_changed:"",last_updated:""},state:"on"}),{...t,states:n}}previewConfig(){let t=this.draft,n=this.previewDisplay;if(!t||!n||!this.hoverTheme&&!this.all)return t;let i=structuredClone(t),s=i.displays.find(o=>o.id===n.id);return this.all&&(delete s.theme,delete s.mode,delete s.design),this.hoverTheme&&(this.all?i.design.theme=this.hoverTheme:s.theme=this.hoverTheme),i}styleWeight(t){let n=this.draft?.pages.find(i=>i.id===t);return!n||n.background?.type==="photo"?0:n.widgets.some(i=>i.type==="weather"||i.type==="forecast")?100:n.widgets.length}previewPages(){let t=(this.draft?.pages??[]).map(s=>({page:s.id}));if(this.all&&this.step==="inhalte")return t;let n=this.previewDisplay?.playlist??[];if(this.step!=="aussehen"||n.some(s=>this.styleWeight(s.page)))return n;let i=t.filter(s=>this.styleWeight(s.page));return i.length?i:n}currentPage(){let t=this.previewDisplay;if(!t)return;if(this.previewMode==="night")return t.night?.page??"__nacht";let n=this.previewPages();return n.length?n[(this.pageIdx%n.length+n.length)%n.length].page:void 0}setPreviewDevice(t,n){this.previewDevices={...this.previewDevices,[t]:n};try{localStorage.setItem(Ms,JSON.stringify(this.previewDevices))}catch{}this.requestUpdate()}renderScreens(t,n){let i=this.previewDevices[t.id]??"",s=t.orientation==="portrait"&&!this.all,o=l=>{let d=p`<af-display preview .hass=${this.previewHass()} .config=${this.previewConfig()} display-id=${t.id} .fixedPage=${this.currentPage()??null} .modeOverride=${n}></af-display>`;if(!l)return p`<div class="screen ${s?"portrait":""}">${d}</div>`;let{w:c,h}=fs(l,s);return p`<div class="screen dev-screen" style="aspect-ratio:${c} / ${h};${h>c?"max-height:70vh;align-self:center;":""}" title="${l.name} · ${c}×${h}${l.approx?" \u2248":""}">
        <div class="dev" style="width:${c}px;height:${h}px" data-w=${c}>${d}</div>
      </div>`};return i==="__side"&&!matchMedia("(max-width: 1000px)").matches?p`<div class="side">
        ${gs.map(l=>pn.find(d=>d.id===l)).map(l=>p`<figure>${o(l)}<figcaption>${l.name}</figcaption></figure>`)}
      </div>`:o(pn.find(l=>l.id===i))}renderPreview(){let t=this.previewDisplay;if(!t)return y;let n=this.draft?.pages.find(o=>o.id===this.currentPage()),i=this.previewMode==="light"||this.previewMode==="dark"?this.previewMode:void 0,s=this.previewDevices[t.id]??"";return p`<aside class="preview">
      ${this.renderScreens(t,i)}
      <label class="inline"
        >${r("Ger\xE4t")}
        <select @change=${o=>this.setPreviewDevice(t.id,o.target.value)}>
          <option value="" ?selected=${!s}>${r("Frei (Breite der Vorschau)")}</option>
          <option value="__side" ?selected=${s==="__side"}>${r("Mehrere Ger\xE4te nebeneinander")}</option>
          ${pn.map(o=>p`<option value=${o.id} ?selected=${s===o.id}>${o.name} · ${o.w}×${o.h}${o.approx?" \u2248":""}</option>`)}
        </select>
      </label>
      <div class="controls">
        <div class="pager">
          <button class="icon" title=${r("Vorherige Seite")} aria-label=${r("Vorherige Seite")} @click=${()=>this.pageIdx--}>${x("back")}</button>
          <span>${n?.name??r("keine Seite")}</span>
          <button class="icon" title=${r("N\xE4chste Seite")} aria-label=${r("N\xE4chste Seite")} @click=${()=>this.pageIdx++}>${x("forward")}</button>
          <button class="icon" title=${r("Bewegung abspielen")} aria-label=${r("Bewegung abspielen")} @click=${()=>this.renderRoot.querySelector(".preview af-display")?.replay()}>${x("play")}</button>
        </div>
        <div class="seg">
          ${[["","Automatisch"],["light","Hell"],["dark","Dunkel"],["night","Nacht"]].map(([o,l])=>p`<button class=${this.previewMode===o?"on":""} aria-pressed=${this.previewMode===o?"true":"false"} @click=${()=>this.previewMode=o}>${r(l)}</button>`)}
        </div>
      </div>
      <p class="hint">
        ${this.all?r("Vorschau: so sieht ein Display ohne eigene Abweichungen aus."):r("Vorschau mit deinen echten Daten \u2013 ge\xE4ndert wird erst beim Speichern.")}
      </p>
    </aside>`}renderOverview(){let t=this.draft;return p`<div class="overview">
      <header class="top">
        <div>
          <h1>${r("Deine Displays")}</h1>
          <p class="muted">${r("{on} von {n} verbunden",{on:t.displays.filter(n=>this.status[n.id]?.online).length,n:t.displays.length})}</p>
        </div>
        <button class="primary" @click=${this.addDisplay}>+ ${r("Display hinzuf\xFCgen")}</button>
      </header>
      <article class="allcard" @click=${n=>n.target instanceof HTMLButtonElement||this.openDisplay(X)}>
        <span class="ic big">${x("sparkle")}</span>
        <div>
          <h2><button class="cardlink" @click=${()=>this.openDisplay(X)}>${r("Alle Displays")}</button></h2>
          <span class="muted">${r("Gemeinsames Aussehen, Momente, Seiten-Bibliothek, Fotos & KI \u2013 gilt \xFCberall, wo ein Display nichts Eigenes festlegt.")}</span>
        </div>
        <div class="chips">
          <span class="chip">${x("page")} ${r("{n} Seiten",{n:t.pages.length})}</span>
          <span class="chip">${x("bell")} ${r("{n} Momente",{n:t.events.length})}</span>
        </div>
      </article>
      <div class="cards ${t.displays.length===1?"one":""}">
        ${t.displays.map(n=>{let i=this.status[n.id],s=le.find(l=>l.id===n.profile),o=[n.theme&&r("eigener Stil"),n.mode&&r("eigenes Hell/Dunkel"),n.design&&Object.keys(n.design).length&&r("eigenes Design")].filter(Boolean);return p`<article class="dcard" @click=${l=>l.target.closest("button")||this.openDisplay(n.id)}>
            <div class="mini"><af-display preview still .hass=${this.hass} .config=${t} display-id=${n.id} .speed=${.15}></af-display></div>
            <div class="meta">
              <div>
                <h2><button class="cardlink" @click=${()=>this.openDisplay(n.id)}>${n.name}</button></h2>
                <span class="muted">${s?r(s.name):r("eigenes Profil")} · ${r("{n} Seiten",{n:n.playlist.length})}${o.length?` \xB7 ${o.join(", ")}`:""}</span>
              </div>
              <span class="pill ${i?.online?"ok":""}">${i?.online?r("verbunden"):r("nicht verbunden")}</span>
            </div>
            ${this.renderDevices(i)}
            <div class="quick">
              ${vi.map(([l,d])=>p`<button class="small ghost" aria-label=${`${n.name}: ${r(d)}`} @click=${()=>(this.openDisplay(n.id),this.goStep(l))}>${L(Es[l])}${r(d)}</button>`)}
            </div>
          </article>`})}
      </div>
    </div>`}renderDevices(t){if(!t?.clients?.length)return y;let n=s=>this.draft?.pages.find(o=>o.id===s)?.name??s??"\u2013",i=s=>{if(!s)return r("nie");let o=Math.round((Date.now()-new Date(s).getTime())/1e3);return o<60?r("gerade eben"):o<3600?r("vor {n} min",{n:Math.round(o/60)}):r("vor {n} h",{n:Math.round(o/3600)})};return p`<ul class="devices">
      ${t.clients.map(s=>p`<li>
          <span class="dot ${s.hidden?"sleep":"on"}"></span>
          <b>${s.name}</b>
          <span class="muted"
            >${s.safe?`${r("Notfallmodus")} (${r(s.safe)})`:s.hidden?r("Bildschirm aus"):n(s.page)} · ${i(s.last_seen)}${s.version&&s.version!=="2026-12-23T13:16:08.251Z"?` \xB7 ${r("\xE4ltere Version")}`:""}</span
          >
        </li>`)}
      ${t.paused?p`<li class="muted">${r("Pausiert")}${t.until?` ${r("bis {when}",{when:new Date(t.until).toLocaleTimeString(Te(),{hour:"2-digit",minute:"2-digit"})})}`:""}</li>`:y}
    </ul>`}goStep(t){if(this.step=t,this.pageIdx=0,t==="aussehen"){let n=this.previewPages();this.pageIdx=n.reduce((i,s,o)=>this.styleWeight(s.page)>this.styleWeight(n[i].page)?o:i,0)}this.renderRoot.querySelector(".content")?.scrollTo?.({top:0})}openDisplay(t,n=!1){this.displayId=t,this.view="display",this.wizard=n,this.goStep(t===X?"aussehen":n?"ort":"inhalte"),this.hoverTheme="",this.openEvent=""}cancelAdd(){let t=JSON.parse(this.beforeAdd);this.mutate(n=>{for(let i of Object.keys(n))delete n[i];Object.assign(n,t)}),this.wizard=!1,this.view="overview"}isSaved(t){try{return JSON.parse(this.saved).displays.some(n=>n.id===t)}catch{return!1}}renderOrt(t){let n=t.profile==="tv"||!!t.stream?.enabled;return p`
      <label class="field">${r("Name")}<input .value=${t.name} @input=${i=>this.mutateDisplay(s=>s.name=i.target.value)} /></label>
      ${this.renderRoomPick()}
      <h2>${r("Wo h\xE4ngt es?")}</h2>
      <p class="muted">${r("Der Ort setzt passende Vorgaben \u2013 alles l\xE4sst sich danach \xE4ndern.")}</p>
      <div class="grid3">
        ${le.map(i=>p`<button class="choice ${t.profile===i.id?"on":""}" @click=${()=>this.applyProfile(i.id)}>
            <span class="ic">${x(i.icon)}</span><b>${r(i.name)}</b><small>${r(i.hint)}</small>
          </button>`)}
      </div>
      <h2>${r("Auf welchem Ger\xE4t?")}</h2>
      <div class="grid3">
        <button class="choice ${n?"":"on"}" @click=${()=>this.mutateDisplay(i=>i.stream&&(i.stream.enabled=!1))}>
          <span class="ic">${x("tablet")}</span><b>${r("Tablet, iPad oder Bilderrahmen")}</b>
          <small>${r("Fully Kiosk, ein Browser im Vollbild oder die Karte in der Home-Assistant-App")}</small>
        </button>
        <button
          class="choice ${n?"on":""}"
          @click=${()=>this.mutateDisplay(i=>{i.stream={...i.stream??{},enabled:!0},i.profile="tv"})}
        >
          <span class="ic">${x("tv")}</span><b>${r("Fernseher")}</b><small>${r("Als Videostream an Apple TV, Chromecast oder LG webOS")}</small>
        </button>
      </div>
      ${this.isSaved(t.id)?p`<div class="howto">
        <b>${r("Ger\xE4t verbinden")}</b>
        <div class="pair">
          <div class="qr">${St(this.qrSvg(`${location.origin}/ambiframe-display?display=${encodeURIComponent(t.id)}`))}</div>
          <div class="pairtext">
            <span>${r("Mit der Kamera des Tablets scannen \u2013 oder die Adresse eintippen:")}</span>
            <code>${location.origin}/ambiframe-display?display=${t.id}</code>
            <span class="muted">${r("Zeigt ein Ger\xE4t schon die Display-Auswahl mit einem Code? Hier eingeben:")}</span>
            <form @submit=${i=>this.assignPair(i,t.id)}>
              <input name="code" inputmode="numeric" maxlength="4" pattern="\\d{4}" placeholder="1234" aria-label=${r("Kopplungscode")} />
              <button class="ghost" type="submit">${r("Verbinden")}</button>
              ${this.pairMsg?p`<span class="muted">${this.pairMsg}</span>`:y}
            </form>
          </div>
        </div>
        ${this.renderIpad(t)}
      </div>`:p`<p class="muted">${r("Nach dem Speichern erscheint hier der QR-Code, mit dem du das Ger\xE4t verbindest.")}</p>`}
    `}deleteDisplay(t){let n=r("\u201E{name}\u201C l\xF6schen? Ger\xE4te, die es zeigen, fragen danach, welches Display sie zeigen sollen. Bis zum Speichern l\xE4sst sich das r\xFCckg\xE4ngig machen.",{name:t.name});confirm(n)&&(this.mutate(i=>Bd(i,t.id)),this.view="overview")}async importShared(t,n){let i=l=>this.showNote({kind:"error",text:r("Import fehlgeschlagen: {error}",{error:String(l?.message??l)})}),s;try{s=ie(t)}catch(l){return i(l)}if(!s||typeof s!="object")return i(r("nichts erkannt"));if(s.ambiframe_style&&typeof s.ambiframe_style=="object")return this.mutate(l=>{let d=Object.fromEntries(Object.entries(l.design).filter(([c])=>ut.includes(c)));l.design={...structuredClone(be(s.ambiframe_style)),...d}}),this.showNote({kind:"ok",text:r("Stil \xFCbernommen \u2013 mit \u201ESpeichern\u201C dauerhaft machen.")});if(s.ambiframe_moment&&typeof s.ambiframe_moment=="object"){let l=structuredClone(s.ambiframe_moment);l.id=M(se(n??l.name??l.title??"moment"),this.draft.events.map(c=>c.id)),n&&(l.name=n),this.mutate(c=>{c.events.push(l)});let d=Jt(l,this.hass);return this.view="overview",this.showNote({kind:"ok",text:d.length?r("Moment \u201E{name}\u201C angelegt \u2013 bitte unter Momente \u2192 Anpassen diese Entit\xE4ten tauschen: {list}",{name:l.name||l.title,list:d.join(", ")}):r("Moment \u201E{name}\u201C angelegt.",{name:l.name||l.title})})}let o=s.ambiframe_page??s;if(!Array.isArray(o.widgets))return i(r("keine Seite, kein Stil und kein Moment erkannt"));this.backView="overview",this.view="page",await this.updateComplete,this.renderRoot.querySelector("af-page-editor")?.importPage(o,n)}async ipadExists(t){return(await this.hass.callWS({type:"lovelace/dashboards/list"})).some(i=>i.url_path===t)}async checkIpad(t){this.ipad={id:t,state:"busy"};try{let n=await this.ipadExists(this.ipadUrl(t));this.ipad?.id===t&&(this.ipad={id:t,state:n?"exists":"missing"})}catch{this.ipad?.id===t&&(this.ipad={id:t,state:"missing"})}this.requestUpdate()}async createIpad(t){let n=this.ipadUrl(t.id);this.ipad={id:t.id,state:"busy"},this.requestUpdate();try{if(await this.ipadExists(n))this.ipad={id:t.id,state:"exists"};else if(this.hass.panels?.[n])this.ipad={id:t.id,state:"error",msg:r("Die Adresse /{url} ist schon belegt.",{url:n})};else{let i=await this.hass.callWS({type:"lovelace/dashboards/create",url_path:n,title:`Ambiframe ${t.name}`,icon:"mdi:image-frame",show_in_sidebar:!0,require_admin:!1,mode:"storage"});try{await this.hass.callWS({type:"lovelace/config/save",url_path:n,config:{views:[{type:"panel",path:"ambiframe",title:t.name,cards:[{type:"custom:ambiframe-card",display:t.id}]}]}})}catch(s){throw await this.hass.callWS({type:"lovelace/dashboards/delete",dashboard_id:i.id}).catch(()=>{}),s}this.ipad={id:t.id,state:"created"}}}catch(i){this.ipad={id:t.id,state:"error",msg:String(i?.message??i)}}this.requestUpdate()}renderIpad(t){this.ipad?.id!==t.id&&this.checkIpad(t.id);let n=this.ipad?.id===t.id?this.ipad:void 0,i=this.isSaved(t.id),s=this.ipadUrl(t.id),o=`Ambiframe ${t.name}`;return p`<div class="ipad">
      <b>${r("iPad oder iPhone (Home-Assistant-App)")}</b>
      <p class="muted">${r("Ohne Fully: Ambiframe l\xE4uft als Karte auf einem eigenen Dashboard. Das legt Ambiframe hier f\xFCr dich an.")}</p>
      ${n?.state==="exists"||n?.state==="created"?p`<p>✓ ${n.state==="created"?r("Dashboard \u201E{name}\u201C angelegt.",{name:o}):r("Dashboard \u201E{name}\u201C ist schon da.",{name:o})} <a href=${`/${s}`} target="_top">${r("\xD6ffnen")}</a></p>`:p`<p>
            <button class="ghost" ?disabled=${!i||n?.state==="busy"} @click=${()=>this.createIpad(t)}>${r("Dashboard f\xFCr dieses Display anlegen")}</button>
            ${i?y:p`<span class="muted">${r("Erst speichern \u2013 dann kennt Home Assistant das Display.")}</span>`}
            ${n?.state==="error"?p`<span class="muted">${r("Das hat nicht geklappt: {error}",{error:n.msg??""})}</span>`:y}
          </p>`}
      <ol class="muted">
        <li>${r("Auf dem iPad die Home-Assistant-App \xF6ffnen, mit dem Benutzer des Ger\xE4ts anmelden.")}</li>
        <li>${r("Unten links auf den Namen tippen (Profil) \u2192 \u201EDashboard\u201C \u2192 \u201E{name}\u201C w\xE4hlen. Das gilt nur f\xFCr dieses Ger\xE4t.",{name:o})}</li>
      </ol>
      <label class="check">
        <input
          type="checkbox"
          .checked=${t.card_reload===!0}
          @change=${l=>{let d=l.target.checked;this.mutateDisplay(c=>{d?c.card_reload=!0:delete c.card_reload})}}
        />
        <span><b>${r("iPad/HA-App: selbst neu laden")}</b><br /><span class="muted">${r("Einschalten, wenn das Ger\xE4t nur Ambiframe zeigt: dann holt es Updates und heilt sich selbst. Sonst zeigt die Karte einen Hinweis mit \u201ENeu laden\u201C, weil ein Neuladen die ganze App neu startet.")}</span></span>
      </label>
    </div>`}qrSvg(t){let n=(0,Cs.default)(0,"M");return n.addData(t),n.make(),n.createSvgTag({cellSize:4,margin:2,scalable:!0})}async assignPair(t,n){t.preventDefault();let i=t.target.elements.namedItem("code");if(/^\d{4}$/.test(i.value)){try{await this.hass.callWS({type:"ambiframe/pair/assign",code:i.value,display_id:n}),this.pairMsg=r("Gesendet \u2013 das Ger\xE4t wechselt gleich zu diesem Display."),i.value=""}catch{this.pairMsg=r("Das hat nicht geklappt \u2013 erst speichern, wenn das Display neu ist.")}this.requestUpdate()}}renderRoomPick(){let t=this.wizard?on(this.hass):[];return t.length?p`<label class="field"
      >${r("Raum in Home Assistant")}
      <select
        @change=${n=>{let i=n.target.value;if(!i)return;let s=ln(this.hass,i);s.profile&&this.applyProfile(s.profile),this.mutateDisplay(o=>{o.name=s.name,o.presence=s.presence?{entities:[s.presence]}:void 0,o.brightness=s.lux?{entity:s.lux}:void 0})}}
      >
        <option value="">${r("ausw\xE4hlen \u2026")}</option>
        ${t.map(n=>p`<option value=${n}>${n}</option>`)}
      </select>
      <small class="muted">${r("F\xFCllt Name, Vorgaben, Anwesenheit und Raumlicht aus.")}</small></label
    >`:y}applyProfile(t){let n=le.find(i=>i.id===t);n&&this.mutateDisplay(i=>{Object.assign(i,structuredClone(n.display)),i.profile=n.id})}setOften(t,n){if(n==="rules"){this.rulesOpen=t,this.requestUpdate();return}this.mutateDisplay(i=>{let s=i.playlist[t];delete s.every,n==="at"?s.at=s.at?.length?s.at:["*:00"]:(delete s.at,Number(n)>1&&(s.every=Number(n)))})}setTimes(t,n){let i=Ld(n);this.mutateDisplay(s=>{i.length?s.playlist[t].at=i:delete s.playlist[t].at})}renderInhalte(t){let n=this.draft,i=d=>n.pages.find(c=>c.id===d),s=n.pages.filter(d=>!t.playlist.some(c=>c.page===d.id)&&d.id!==t.night?.page),o=le.find(d=>d.id===t.profile),l=(this.pageIdx%Math.max(1,t.playlist.length)+t.playlist.length)%Math.max(1,t.playlist.length);return p`
      <p class="muted">${r("Die Seiten laufen nacheinander. Antippen zeigt eine Seite in der Vorschau und \xF6ffnet ihre Einstellungen.")}</p>
      <ol class="playlist">
        ${t.playlist.map((d,c)=>{let h=i(d.page),g=Ds(d.show_if);return p`<li
            class="${l===c?"on":""} ${this.dragOver===c?"over":""}"
            draggable="true"
            title=${r("Ziehen zum Sortieren")}
            @dragstart=${m=>m.dataTransfer?.setData("text/plain",String(c))}
            @dragover=${m=>m.preventDefault()}
            @drop=${m=>{m.preventDefault(),this.movePlaylist(Number(m.dataTransfer?.getData("text/plain")),c)}}
            @click=${()=>this.pageIdx=c}
          >
            <span class="num" title=${r("Ziehen zum Sortieren")} @pointerdown=${m=>this.touchDrag(m,c)}>${c+1}</span>
            <div class="what thumbed">
              ${mt(h)}
              <div>
                <button class="rowname" aria-expanded=${l===c?"true":"false"}>${h?.name??d.page}</button>
                <span class="types">${this.rowSummary(d,h)}</span>
                ${Ts(d,m=>i(m)?.name??m)?p`<button class="rules-sum" title=${r("Regeln bearbeiten")} @click=${m=>(m.stopPropagation(),this.rulesOpen=this.rulesOpen===c?-1:c)}>
                      ${Ts(d,m=>i(m)?.name??m)}
                    </button>`:y}
              </div>
            </div>
            <span class="btns" @click=${m=>m.stopPropagation()}>
              <button class="small ghost" aria-label=${`${r("Gestalten")}: ${h?.name??d.page}`} title=${r("Kacheln der Seite anordnen und einstellen")} @click=${()=>this.openPage(d.page)}>${r("Gestalten")}</button>
              ${this.rowMenuFor(`p:${c}`,h?.name??d.page,[{icon:x("back","up"),text:r("Nach oben"),off:c===0,run:()=>this.move(c,-1)},{icon:x("back","down"),text:r("Nach unten"),off:c===t.playlist.length-1,run:()=>this.move(c,1)},{icon:x("clock"),text:r("Bedingung \u2026"),run:()=>(this.pageIdx=c,this.condOpen=this.condOpen===c?-1:c)},{icon:x("timer"),text:r("Regeln \u2026"),run:()=>(this.pageIdx=c,this.rulesOpen=this.rulesOpen===c?-1:c)},{icon:x("close"),text:r("Entfernen"),danger:!0,run:()=>{this.condOpen>=c&&(this.condOpen=this.condOpen===c?-1:this.condOpen-1),this.rulesOpen>=c&&(this.rulesOpen=this.rulesOpen===c?-1:this.rulesOpen-1),this.mutateDisplay(m=>m.playlist.splice(c,1))}}])}
            </span>
            ${l===c?p`<div class="opts" @click=${m=>m.stopPropagation()}>
            <label class="opt"><span>${r("Wann?")}</span><select @change=${m=>this.setWhen(c,m.target.value)}>
              ${yn.map(m=>p`<option value=${m.id} ?selected=${g===m.id}>${r(m.name)}</option>`)}
              ${g==="custom"||this.advanced?p`<option value="custom" ?selected=${g==="custom"}>${r("eigene Bedingung \u2026")}</option>`:y}
            </select></label>
            <label class="opt"><span>${r("Wie oft?")}</span><select @change=${m=>{let f=m.target,u=f.value;u==="rules"&&(f.value=d.at?.length?"at":String(d.every??"")),this.setOften(c,u)}}>
              ${wi.map(([m,f])=>p`<option value=${m} ?selected=${(d.at?.length?"at":String(d.every??""))===m}>${r(f)}</option>`)}
              ${d.every&&!wi.some(([m])=>m===String(d.every))?p`<option value=${String(d.every)} selected>${r("jede {n}. Runde",{n:d.every})}</option>`:y}
              <option value="rules">${r("weitere Regeln \u2026")}</option>
            </select></label>
            <label class="opt dur"><span>${r("Dauer")}</span>
              <input
                type="number"
                min="5"
                aria-label=${r("Sekunden")}
                placeholder=${String(h?.duration??30)}
                .value=${d.duration?String(d.duration):""}
                @change=${m=>this.mutateDisplay(f=>{let u=Number(m.target.value);u>0?f.playlist[c].duration=u:delete f.playlist[c].duration})}
              /><i>s</i>
            </label>
              </div>`:y}
            ${l===c&&d.at?.length?p`<label class="cond at" @click=${m=>m.stopPropagation()}>
                  ${r("Uhrzeiten")}
                  <input
                    .value=${d.at.join(", ")}
                    placeholder="*:00, 07:30"
                    @change=${m=>this.setTimes(c,m.target.value)}
                  />
                  <span class="hint">${r("\u201E*:00\u201C = jede volle Stunde, \u201E07:30\u201C = t\xE4glich um halb acht. Die Seite schiebt sich dann dazwischen und kommt sonst nicht.")}</span>
                </label>`:y}
            ${this.rulesOpen===c?p`<div class="cond" @click=${m=>m.stopPropagation()}>
                  ${this.form(Td(t.playlist.filter(m=>m.page!==d.page&&!m.follows).map(m=>[m.page,i(m.page)?.name??m.page])),{gap:d.gap,per_day:d.per_day,weekdays:d.weekdays??[],new_if:d.new_if??"",follows:d.follows??""},m=>this.mutateDisplay(f=>{let u=f.playlist[c];for(let b of Ad){let k=m[b];k===void 0||k===""||k===null||Array.isArray(k)&&!k.length||typeof k=="number"&&!(k>0)?delete u[b]:u[b]=k}}))}
                </div>`:y}
            ${this.condOpen===c||l===c&&g==="custom"&&this.advanced?p`<div class="cond" @click=${m=>m.stopPropagation()}>
                  ${this.form([{key:"show_if",label:"Nur zeigen, wenn \u2026",type:"conditions"}],{show_if:d.show_if??[]},m=>this.mutateDisplay(f=>{m.show_if?.length?f.playlist[c].show_if=m.show_if:delete f.playlist[c].show_if}))}
                </div>`:y}
          </li>`})}
      </ol>
      <div class="adder">
        <select aria-label=${r("Seite hinzuf\xFCgen \u2026")} @change=${d=>{let c=d.target.value;d.target.value="",c.startsWith("tpl:")?this.addTemplatePage(c.slice(4),!0):c&&this.mutateDisplay(h=>h.playlist.push({page:c}))}}>
          <option value="">+ ${r("Seite hinzuf\xFCgen \u2026")}</option>
          <optgroup label=${r("Aus der Bibliothek")}>${s.map(d=>p`<option value=${d.id}>${d.name}</option>`)}</optgroup>
          <optgroup label=${r("Neu aus Vorlage")}>${J.map(d=>p`<option value=${`tpl:${d.id}`}>${r(d.name)}</option>`)}</optgroup>
        </select>
        ${o?p`<button class="ghost" @click=${()=>this.mutateDisplay(d=>d.playlist=ft(o,n.pages,gt(n)))}>
              ${r("Vorschlag f\xFCr \u201E{name}\u201C \xFCbernehmen",{name:r(o.name)})}
            </button>`:y}
      </div>
      ${t.playlist.some(d=>d.show_if?.length)?p`<h2>${r("Was l\xE4uft wann?")}</h2>
            <div class="day">
              ${t.playlist.map(d=>p`<span>${i(d.page)?.name??d.page}</span>
                    <div class="track">
                      ${Dd(d.show_if).map(([c,h])=>p`<i class=${d.show_if?.some(g=>g.condition!=="time")?"if":""} style="left:${c/14.4}%;width:${(h-c)/14.4}%"></i>`)}
                      <b style="left:${(new Date().getHours()*60+new Date().getMinutes())/14.4}%"></b>
                    </div>`)}
              <span></span>
              <div class="hours">${[0,6,12,18,24].map(d=>p`<small>${d}</small>`)}</div>
            </div>
            <p class="hint">${r("Der Strich zeigt jetzt. Gestrichelt: h\xE4ngt zus\xE4tzlich von einer anderen Bedingung ab.")}</p>`:y}
      <h2>${r("Laufband")}</h2>
      <p class="muted">
        ${r("Zuhause: {on} von {n} Zeilen an \xB7 Nachrichten: {news}",{on:(n.design.home_ticker??[]).filter(d=>d.enabled!==!1&&(!d.displays?.length||d.displays.includes(t.id))).length,n:(n.design.home_ticker??[]).length,news:n.design.news_band?.enabled?r("an"):r("aus")})}
      </p>
      ${this.form([...Is.map(d=>ge(n).find(c=>c.key===d)),...fe.filter(d=>d.key==="design.ticker_look")].filter(Boolean),t,d=>this.replaceDisplay(d))}
      <p>
        <button class="small ghost" @click=${()=>(this.openDisplay(X),this.step="laufband")}>${r("Zeilen und Quellen bearbeiten")} ↗</button>
      </p>
      <h2>${r("Nachts")}</h2>
      ${this.form(ge(n).filter(d=>d.key.startsWith("night.")),t,d=>this.replaceDisplay(d))}
    `}rowSummary(t,n){let i=Ds(t.show_if),s=t.at?.length?t.at.join(", "):t.every?wi.find(([o])=>o===String(t.every))?.[1]??r("jede {n}. Runde",{n:t.every}):"";return[r(yn.find(o=>o.id===i)?.name??"eigene Bedingung \u2026"),s&&r(s),`${t.duration||n?.duration||30} s`].filter(Boolean).join(" \xB7 ")}widgetTags(t){let n=[...new Set((t?.widgets??[]).map(i=>r(P[i.type]?.name??i.type)))];return n.slice(0,3).join(" \xB7 ")+(n.length>3?` +${n.length-3}`:"")}rowMenuFor(t,n,i){let s=this.rowMenu===t;return p`<span class="rel">
      <button
        class="icon"
        aria-haspopup="menu"
        aria-expanded=${s?"true":"false"}
        title=${r("Weitere Aktionen")}
        aria-label=${`${r("Weitere Aktionen")}: ${n}`}
        @click=${()=>{this.rowMenu=s?"":t,s||this.updateComplete.then(()=>{let o=this.renderRoot.querySelector(".rel > .menu.rowmenu"),l=o?.closest(".row, article, .moment")?.getBoundingClientRect();o&&l&&o.getBoundingClientRect().left<l.left&&Object.assign(o.style,{left:"0",right:"auto"}),o?.querySelector("[role=menuitem]:not([disabled])")?.focus()})}}
      >
        ${x("dots")}
      </button>
      ${s?p`<div class="menu rowmenu" role="menu" aria-label=${n} @click=${()=>this.rowMenu=""}>
            ${i.map(o=>p`<button role="menuitem" class=${o.danger?"danger":""} ?disabled=${o.off} @click=${o.run}>
                  ${o.icon}<span>${o.text}</span>${o.hint?p`<small>${o.hint}</small>`:y}
                </button>`)}
          </div>`:y}
    </span>`}renderLibrary(){let t=this.draft,n=(this.pageIdx%Math.max(1,t.pages.length)+t.pages.length)%Math.max(1,t.pages.length);return p`
      <p class="muted">${r("Jede Seite gibt es nur einmal \u2013 die Displays w\xE4hlen in \u201EInhalte\u201C, welche sie zeigen.")}</p>
      <ol class="playlist lib">
        ${t.pages.map((i,s)=>{let o=t.displays.filter(l=>l.playlist.some(d=>d.page===i.id)||l.night?.page===i.id).map(l=>l.name);return p`<li class=${n===s?"on":""} @click=${()=>this.pageIdx=s}>
            <span class="num">${s+1}</span>
            <div class="what">
              <button class="rowname" aria-current=${n===s?"true":"false"}>${i.name}</button>
              <span class="types">${this.widgetTags(i)}</span>
            </div>
            <span class="muted users">${o.length?o.join(", "):r("von keinem Display gezeigt")}</span>
            <button class="small ghost" aria-label=${`${r("Gestalten")}: ${i.name}`} title=${r("Kacheln der Seite anordnen und einstellen")} @click=${l=>(l.stopPropagation(),this.openPage(i.id))}>${r("Gestalten")}</button>
          </li>`})}
      </ol>
      <div class="adder">
        <select aria-label=${r("Neue Seite aus Vorlage \u2026")} @change=${i=>{let s=i.target.value;i.target.value="",s&&this.addTemplatePage(s,!1)}}>
          <option value="">+ ${r("Neue Seite aus Vorlage \u2026")}</option>
          ${J.map(i=>p`<option value=${i.id}>${r(i.name)}</option>`)}
        </select>
      </div>
    `}setWhen(t,n){this.condOpen=n==="custom"?t:-1;let i=yn.find(s=>s.id===n);i&&this.mutateDisplay(s=>{i.show_if.length?s.playlist[t].show_if=structuredClone(i.show_if):delete s.playlist[t].show_if})}move(t,n){this.mutateDisplay(i=>{let[s]=i.playlist.splice(t,1);i.playlist.splice(t+n,0,s)}),this.pageIdx=t+n}addTemplatePage(t,n){let i=J.find(s=>s.id===t);i&&(this.mutate(s=>{let o=M(se(r(i.name)),s.pages.map(l=>l.id));s.pages.push({id:o,name:r(i.name),...i.build(this.hass)}),n&&s.displays.find(l=>l.id===this.displayId)?.playlist.push({page:o})}),this.pageIdx=n?(this.display?.playlist.length??1)-1:this.draft.pages.length-1)}origin(t,n){return this.all?y:t!==void 0?p`<button class="origin own" title=${r("Auf \u201Ewie alle Displays\u201C zur\xFCcksetzen")} @click=${n}>${r("eigener Wert")} ↺</button>`:p`<button class="origin" title=${r("Zur Seite \u201EAlle Displays\u201C")} @click=${()=>this.openDisplay(X)}>${r("wie alle Displays")} ↗</button>`}renderAussehen(){let t=this.draft,n=this.all?void 0:this.display,i=Ie(n?.theme??t.design.theme).theme,s=n?.design?.palette??t.design.palette,o=n?.design?.cover_colors??t.design.cover_colors,l=n?.design?.photo_colors??t.design.photo_colors,d=n?.mode??t.design.mode??"auto",c=n?.design?.card_style??t.design.card_style,h=n?.design?.gap??t.design.gap,g=n?.design?.radius??t.design.radius,m=n?.design?.glass??t.design.glass;return p`
      <div class="row-head">
        <h2>${r("Stil")}</h2>
        ${this.origin(n?.theme,()=>this.mutateDisplay(f=>delete f.theme))}
      </div>
      <p class="muted">
        <span class="by-mouse">${r("Mit der Maus \xFCber einen Stil fahren zeigt ihn in der Vorschau mit deinen Inhalten, Klicken \xFCbernimmt ihn. R\xFCckg\xE4ngig geht oben in der Leiste.")}</span>
        <span class="by-touch">${r("Antippen \xFCbernimmt einen Stil. R\xFCckg\xE4ngig geht oben \xFCber das Men\xFC.")}</span>
      </p>
      ${this.renderLookSuggest()}
      ${this.all&&t.displays.some(f=>f.theme&&Ie(f.theme).theme!==Ie(t.design.theme).theme)?p`<p class="hint">${r("Eigener Stil bisher: {list}. W\xE4hlst du hier einen Stil, gilt er f\xFCr alle Displays.",{list:t.displays.filter(f=>f.theme&&Ie(f.theme).theme!==Ie(t.design.theme).theme).map(f=>f.name).join(", ")})}</p>`:y}
      <div class="seg">
        ${[["","Alle"],["tiles","Mit Kacheln"],["plain","Ohne Kacheln"]].map(([f,u])=>p`<button class=${this.themeFilter===f?"on":""} aria-pressed=${this.themeFilter===f?"true":"false"} @click=${()=>this.themeFilter=f}>${r(u)}</button>`)}
      </div>
      <div @mouseleave=${()=>this.hoverTheme=""}>
        ${(()=>{let f=en(this.themeFilter),u=f.filter(([E])=>E===je),b=f.filter(([E])=>E!==je),k=b.reduce((E,[,z])=>E+z.length,0),v=!u.length||b.some(([,E])=>E.includes(i));return p`${u.map(E=>this.themeGroup(E,i))}
            ${k?p`<details class="more-themes" ?open=${v}>
                  <summary>${r("Mehr Stile ({n})",{n:k})}</summary>
                  ${b.map(E=>this.themeGroup(E,i))}
                </details>`:y}`})()}
      </div>

      ${this.form((n?fe:qt).filter(f=>f.key==="design.ha_theme"),n??t,f=>n?this.replaceDisplay(f):this.setAllDesign(f),n?this.shared():void 0)}
      <div class="row-head">
        <h2>${r("Hell oder dunkel")}</h2>
        ${this.origin(n?.mode,()=>this.mutateDisplay(f=>delete f.mode))}
      </div>
      <div class="seg wide">
        ${[["auto","Nach der Sonne"],["light","Immer hell"],["dark","Immer dunkel"]].map(([f,u])=>p`<button class=${d===f?"on":""} aria-pressed=${d===f?"true":"false"} @click=${()=>this.setTop("mode",f)}>${r(u)}</button>`)}
      </div>

      <h2 class="sub">${r("Im Detail")}</h2>
      ${this.fold("look:color","Farben",[s?r(s==="tagesverlauf"?"Tagesverlauf":Le[s]?.name??s):r("Farben des Stils"),o?r("passend zum Cover"):"",l?r("passend zum Foto"):""].filter(Boolean).join(" \xB7 "),p`${this.originRow(n?.design?.palette??n?.design?.cover_colors??n?.design?.photo_colors,()=>this.mutateDisplay(f=>(delete f.design?.palette,delete f.design?.cover_colors,delete f.design?.photo_colors)))}
          <div class="group palettes">
            <span class="glabel">${r("Palette")}</span>
            <div class="chips">
              <button class="chip ${s?"":"on"}" @click=${()=>this.setDesign("palette",void 0)}>${r("Farben des Stils")}</button>
              ${Object.entries(Le).map(([f,u])=>p`<button class="chip ${s===f?"on":""}" @click=${()=>this.setDesign("palette",f)}>
                  <span class="sw" style="background:${u.dark.accent}"></span>${r(u.name)}
                </button>`)}
            </div>
          </div>
          <div class="group auto-colors">
            <span class="glabel">${r("Automatisch anpassen")}</span>
            <div class="chips">
              <!-- Tagesverlauf ist ein Wert von design.palette: ersetzt die Palette oben, wie bisher -->
              <button class="chip ${s==="tagesverlauf"?"on":""}" title=${r("Ersetzt die Palette \u2013 die Farben wandern mit der Uhrzeit")} @click=${()=>this.setDesign("palette","tagesverlauf")}>${r("Tagesverlauf")}</button>
              <button class="chip ${o?"on":""}" @click=${()=>this.setDesign("cover_colors",!o)}>${r("Farben passend zum Cover")}</button>
              <button
                class="chip ${l?"on":""}"
                title=${r("Akzent und Karten nehmen die Farben des gezeigten Fotos an \u2013 l\xE4uft Musik mit Cover-Farben, gehen die vor.")}
                @click=${()=>this.setDesign("photo_colors",!l)}
              >
                ${r("Farben passend zum Foto")}
              </button>
            </div>
          </div>
          ${this.lookForm("color")}`)}
      ${this.fold("look:tiles","Kacheln",As.filter(([,f])=>({card_style:c,gap:h,radius:g})[f]!==void 0).map(([,f,u])=>r(u.find(([b])=>b==={card_style:c,gap:h,radius:g}[f])?.[1]??"angepasst")).concat(m==="liquid"?[r("Liquid Glass")]:[]).join(" \xB7 ")||r("wie der Stil"),p`${this.originRow(n?.design?.card_style??n?.design?.gap??n?.design?.radius??n?.design?.glass,()=>this.mutateDisplay(f=>(delete f.design?.card_style,delete f.design?.gap,delete f.design?.radius,delete f.design?.glass)))}
          <p class="muted">${r("Wie die Karten der Kacheln aussehen \u2013 einzelne Kacheln stellst du beim Gestalten einer Seite ein.")}</p>
          ${As.map(([f,u,b])=>{let k={card_style:c,gap:h,radius:g}[u];return p`<div class="group">
              <span class="glabel">${r(f)}</span>
              <div class="chips">
                ${b.map(([v,E])=>p`<button class="chip ${k===v?"on":""}" @click=${()=>this.setDesign(u,v)}>${r(E)}</button>`)}
              </div>
            </div>`})}
          ${this.lookForm("tiles")}`)}
      ${this.fold("look:type","Schrift und Lesbarkeit",[(n??t).design?.fonts?.display?r("eigene Schrift"):r("Schrift des Stils"),((n?n.text_size:t.design.text_size)??"normal")!=="normal"?r("Text gr\xF6\xDFer"):"",(n?n.contrast:t.design.contrast)==="high"?r("hoher Kontrast"):""].filter(Boolean).join(" \xB7 "),p`${this.fontPairs()}${this.lookForm("type")}`)}
      ${n?this.fold("look:photos","Fotos",Zt.some(f=>it(n,f.key)!==void 0)?r("eigene Fotos"):r("wie alle Displays"),this.form(Zt,n,f=>this.replaceDisplay(f),this.shared())):y}
      ${this.advanced||(n??t).design?.colors||(n??t).design?.css?this.fold("look:own","Eigene Farben und CSS",(n??t).design?.colors||(n??t).design?.css?r("eigene Farben gesetzt"):r("keine"),this.renderOwnColors()):y}
      ${this.fold("look:presets","Eigene Stile",r("{n} gespeichert",{n:(t.design.presets??[]).length}),this.renderPresets())}
    `}shared(){let t=this.draft.design;return{design:t,theme:t.theme,mode:t.mode,text_size:t.text_size,contrast:t.contrast,transition:t.transition,photos:this.draft.photos}}originRow(t,n){return this.all?y:p`<div class="origin-row">${this.origin(t,n)}</div>`}fontPairs(){let t=this.draft,i=((this.all?void 0:this.display)??t).design?.fonts??{},s=o=>this.setDesign("fonts",o?{display:o.display,text:o.text}:void 0);return p`<div class="chips">
      <span class="glabel">${r("Schrift")}</span>
      <button class="chip ${!i.display&&!i.text?"on":""}" @click=${()=>s()}>${r("Schrift des Stils")}</button>
      ${Od.map(o=>p`<button class="chip ${i.display===o.display&&i.text===o.text?"on":""}" title=${r(o.hint)} @click=${()=>s(o)}>${r(o.name)}</button>`)}
    </div>`}async suggestLook(){let t=this.renderRoot.querySelector(".preview af-display")?.currentPhotoUrl;if(!t)return void(this.look={error:r("In der Vorschau ist gerade kein Foto zu sehen.")});this.look={busy:!0};let n=await Ri(t);if(!n)return void(this.look={error:r("Die Farben dieses Fotos lassen sich nicht lesen.")});try{this.look=await this.hass.callWS({type:"ambiframe/look/suggest",colors:n.slice(0,5).map(Pi)})}catch(i){this.look={error:i.message??String(i)}}}applyLook(){let t=this.look;if(!t?.theme)return;let n=this.draft,i=this.all?void 0:this.display;this.setTop("theme",t.theme),this.setDesign("accent",t.accent),this.setDesign("ambient",{...(this.all?n.design.ambient:i?.design?.ambient)??{},type:t.ambient}),this.look=void 0}renderLookSuggest(){let t=this.look;return p`<div class="look-ai">
      <button class="small ghost" ?disabled=${t?.busy} @click=${()=>this.suggestLook()}>
        ${x("sparkle")} ${t?.busy?r("Gemini \xFCberlegt \u2026"):r("Look zum Foto vorschlagen")}
      </button>
      ${t?.error?p`<p class="hint">${t.error}</p>`:y}
      ${t?.theme?p`<div class="look-card">
            <span class="sw" style="background:${t.accent}"></span>
            <div>
              <b>${r(he.find(n=>n.id===t.theme)?.name??t.theme)}</b> · ${r(xi(t.ambient??"none"))}
              ${t.reason?p`<small>${t.reason}</small>`:y}
            </div>
            <button class="small" @click=${()=>this.applyLook()}>${r("\xDCbernehmen")}</button>
            <button class="small ghost" @click=${()=>this.look=void 0}>✕</button>
          </div>`:y}
    </div>`}renderBewegung(){let t=this.draft,n=this.all?void 0:this.display,i=n?.design?.ambient?.type??t.design.ambient?.type;return p`
      <p class="muted">${r("Seitenwechsel, Zahlen, Atmosph\xE4re, Fotos und Momente \u2013 alles, was sich bewegt, an einer Stelle. Die Vorschau spielt jede Wahl gleich ab.")}</p>
      ${this.renderMotion()}
      ${this.fold("look:ambient","Atmosph\xE4re",r(xi(i??"none")),p`${this.originRow(n?.design?.ambient?.type,()=>this.mutateDisplay(s=>delete s.design?.ambient))}
          <p class="muted">${r("Eine ruhige Bewegung im Hintergrund \u2013 nachts automatisch aus.")}</p>
          ${Nd.map(([s,o])=>p`<div class="group">
              <span class="glabel">${r(s)}</span>
              <div class="chips">
                ${o.map(l=>p`<button
                    class="chip ${(i??"none")===l?"on":""}"
                    @click=${()=>this.setDesign("ambient",{...(this.all?t.design.ambient:n?.design?.ambient)??{},type:l})}
                  >
                    ${r(xi(l))}
                  </button>`)}
              </div>
            </div>`)}
          ${this.lookForm("ambient")}`)}
      ${this.all?y:p`<h2 class="sub">${r("F\xFCr alle Displays")}</h2>`}
      ${this.globalFold("move:photos","Fotos",Fd(t.photos?.motion),()=>this.form(Yt,t,s=>this.mutate(o=>o.photos=s.photos)))}
      ${this.globalFold("move:moments","Momente erscheinen",Md(t),()=>this.renderMomentMotion())}
      ${this.globalFold("move:pages","Seiten und Kacheln",Pd(t),()=>this.renderPagesMotion())}`}globalFold(t,n,i,s){return this.all?this.fold(t,n,i,s):this.fold(t,n,`${i} \xB7 ${r("gilt f\xFCr alle Displays")}`,()=>p`<p class="hint">${r("Gilt f\xFCr alle Displays \u2013 eine \xC4nderung hier \xE4ndert den gemeinsamen Wert.")}</p>${s()}`)}renderMotion(){let t=this.draft,n=this.all?void 0:this.display,i=n?{chart_motion:n.design?.chart_motion,motion:n.design?.motion,transition:n.transition}:{chart_motion:t.design.chart_motion,motion:t.design.motion,transition:t.design.transition},s=m=>{let f=Ue.find(b=>b.id===m).set,u=(b,k)=>{for(let v of["chart_motion","motion"])f[v]===void 0?delete b[v]:b[v]=structuredClone(f[v]);f.transition?k.transition={...f.transition}:delete k.transition};n?this.mutateDisplay(b=>{b.design={...b.design??{}},u(b.design,b)}):this.forAll(["chart_motion","motion","transition"],b=>u(b.design,b.design)),window.setTimeout(()=>this.renderRoot.querySelector(".preview af-display")?.replay(),50)},o=Ee.filter(m=>m.key==="design.chart_motion"||m.key.startsWith("design.motion.")),l=n?ge(t).filter(m=>m.key.startsWith("transition.")):Ee.filter(m=>m.key.startsWith("design.transition.")),d=()=>window.setTimeout(()=>this.renderRoot.querySelector(".preview af-display")?.replay(),50),c=m=>n?this.form(m,n,f=>(this.replaceDisplay(f),d()),this.shared()):this.form(m,t,f=>(this.setAllDesign(f),d())),h=ys(i),g=n?n.transition:t.design.transition;return p`<div class="row-head">
        <h2>${r("Stimmung")}</h2>
        ${this.origin(n?.design?.chart_motion??n?.design?.motion??n?.transition,()=>this.mutateDisplay(m=>(delete m.design?.chart_motion,delete m.design?.motion,delete m.transition)))}
      </div>
      ${this.moods(Ue,h,s)}
      ${this.fold("look:transition","Seitenwechsel",Cd(g?.type,g?.duration),c(l))}
      ${this.fold("look:motion","Zahlen, Balken und Karten",h?r(Ue.find(m=>m.id===h).name):ks(i),c(o))}`}renderMomentMotion(){let t=this.draft;return p`${this.form(jt,t,n=>this.setAllDesign(n))}
      ${t.events.length?p`<div class="motion-list">
            ${t.events.map(n=>p`<div class="motion-item">
                <b>${n.name||n.title||n.id}</b>
                ${this.form(es,n,i=>this.mutate(s=>{let o=s.events.findIndex(l=>l.id===n.id);o>=0&&(s.events[o]=i)},`move-ev-${n.id}`))}
              </div>`)}
          </div>`:p`<p class="muted">${r("Noch keine Momente angelegt.")}</p>`}`}renderPagesMotion(){let t=this.draft,n=(i,s)=>this.mutate(o=>{let l=o.pages.find(d=>d.id===i);l&&s(l)},`move-page-${i}`);return p`<p class="muted">${r("Leer hei\xDFt: wie das Display. Gilt auf jedem Display, das die Seite zeigt.")}</p>
      ${t.pages.map(i=>this.fold(`move:page:${i.id}`,i.name||i.id,Ws(i),()=>p`${this.form(Xa,i,s=>n(i.id,o=>Object.assign(o,s,{widgets:o.widgets,id:o.id})))}
            ${i.widgets.length?p`<div class="motion-list">
                  ${i.widgets.map(s=>p`<div class="motion-item">
                      <b>${s.options?.name||r(P[s.type]?.name??s.type)}</b>
                      ${this.form(Ua,s,o=>n(i.id,l=>{let d=l.widgets.findIndex(c=>c.id===s.id);d>=0&&(l.widgets[d]=o)}))}
                    </div>`)}
                </div>`:y}
            <button class="small ghost" @click=${()=>this.openPage(i.id)}>${r("Seite gestalten")}</button>`))}`}lookForm(t){let n=this.draft,i=this.all?void 0:this.display,s=Ae(i?fe.filter(d=>d.key!=="design.css"):[...qt.filter(d=>d.key!=="design.mode"),...Ee]),o=ki.find(d=>d.id===t)?.keys??[],l=s.filter(d=>o.includes(d.key));return l.length?this.form(l,i??n,d=>i?this.replaceDisplay(d):this.setAllDesign(d),i?this.shared():void 0):y}forAll(t,n){let i=[];this.mutate(s=>{n(s),i=$s(s,t)}),i.length&&this.showNote({kind:"ok",text:i.length===1?r("F\xFCr alle Displays \xFCbernommen \u2013 {list} hatte eigene Werte (\u21B6 macht es r\xFCckg\xE4ngig).",{list:i[0]}):r("F\xFCr alle Displays \xFCbernommen \u2013 {list} hatten eigene Werte (\u21B6 macht es r\xFCckg\xE4ngig).",{list:i.join(", ")})})}setAllDesign(t){let n=t.design,i=Ss(this.draft.design,n);this.forAll(i,s=>s.design=n)}setTop(t,n){this.all?this.forAll([t],i=>i.design[t]=n):this.mutateDisplay(i=>i[t]=n)}setDesign(t,n){let i=s=>{n===void 0?delete s[t]:s[t]=n};this.all?this.forAll([t],s=>i(s.design)):this.mutateDisplay(s=>{s.design={...s.design??{}},i(s.design)})}renderOwnColors(){let t=this.draft,n=this.all?void 0:this.display,i=n??t,s=l=>n?this.replaceDisplay(l):this.setAllDesign(l),o=n?n.design?.colors:t.design.colors;return p`<details>
        <summary>${r("Eigene Farben \xB7 Dunkel")}</summary>
        ${this.form(Jn("dark"),i,s)}
      </details>
      <details>
        <summary>${r("Eigene Farben \xB7 Hell")}</summary>
        ${this.form(Jn("light"),i,s)}
      </details>
      ${o?p`<p><button class="small ghost" @click=${()=>n?this.mutateDisplay(l=>delete l.design?.colors):this.mutate(l=>delete l.design.colors)}>
            ${r("Eigene Farben zur\xFCcksetzen")}
          </button></p>`:y}
      <details>
        <summary>${r("Eigenes CSS")}</summary>
        ${this.form(n?fe.filter(l=>l.key==="design.css"):qa.filter(l=>l.key==="design.css"),i,s)}
      </details>`}renderPresets(){let t=this.draft,n=this.all?void 0:this.display,i=t.design.presets??[],s=()=>{let u=be(structuredClone(t.design));return delete u.presets,n?{...u,...be(structuredClone(n.design??{})),theme:n.theme??t.design.theme,...n.mode||t.design.mode?{mode:n.mode??t.design.mode}:{}}:u},o=u=>this.mutate(b=>{if(n){let v=b.displays.find(z=>z.id===n.id),E=Object.fromEntries(Object.entries(be(u)).filter(([z])=>Id.includes(z)));v.theme=u.theme,u.mode&&(v.mode=u.mode),v.design={...Object.fromEntries(Object.entries(v.design??{}).filter(([z])=>ut.includes(z))),...structuredClone(E)};return}let k=Object.fromEntries(Object.entries(b.design).filter(([v])=>ut.includes(v)||v==="presets"));b.design={...structuredClone(be(u)),...k}}),l=(u,b)=>this.mutate(k=>{let v=k.design.presets??=[],E=v.find(z=>z.name===u);E?E.design=b:v.push({name:u,design:b})}),d=u=>JSON.stringify(be(u))===JSON.stringify(s()),c=(u=s(),b)=>ae({ambiframe_style:u,...b?{name:b}:{}},{lineWidth:120}),h=u=>{try{let b=ie(u),k=b?.ambiframe_style??b?.design??b;if(!k||typeof k!="object"||Array.isArray(k))throw new Error(r("kein Stil gefunden"));let v=be(k);delete v.presets,typeof b?.name=="string"&&b.name.trim()&&l(b.name.trim(),v),o(v),this.importText=null,this.showNote({kind:"ok",text:r("Stil \xFCbernommen \u2013 mit \u201ESpeichern\u201C dauerhaft machen.")})}catch(b){this.showNote({kind:"error",text:r("Import fehlgeschlagen: {error}",{error:String(b?.message??b)})})}},g=u=>he.find(b=>b.id===u)?.name??String(u??""),m=u=>typeof u.accent=="string"?u.accent:void 0,f=s();return p`${n?p`<p class="muted">${r("Anwenden gilt nur f\xFCr dieses Display; gespeicherte Stile stehen allen Displays zur Verf\xFCgung.")}</p>`:y}
      ${i.length?p`<div class="presets">
            ${i.map((u,b)=>p`<div class="preset ${d(u.design)?"on":""}">
                <i class="swatch" style=${m(u.design)?`background:${m(u.design)}`:""}></i>
                <span><b>${u.name}</b> <small class="muted">${r(g(u.design.theme))}${d(u.design)?` \xB7 ${r("aktiv")}`:""}</small></span>
                <button class="small ghost" @click=${()=>o(u.design)}>${n?r("Hier anwenden"):r("Anwenden")}</button>
                <button class="icon" title=${r("Teilen")} @click=${()=>He(`ambiframe-stil-${se(u.name)}.yaml`,c(u.design,u.name))}>${x("share")}</button>
                <button class="icon" title=${r("L\xF6schen")} @click=${()=>this.mutate(k=>k.design.presets.splice(b,1))}>${x("close")}</button>
              </div>`)}
          </div>`:p`<p class="muted">${r("Noch keine eigenen Stile \u2013 stelle Stil, Farben und Schriften ein und speichere sie hier.")}</p>`}
      <div class="preset-new">
        <input placeholder=${r("Name, z. B. Herbst")} .value=${this.presetName} @input=${u=>this.presetName=u.target.value} />
        <button
          class="small"
          ?disabled=${!this.presetName.trim()}
          @click=${()=>{l(this.presetName.trim(),s()),this.presetName=""}}
        >
          ${r("Aktuellen Stil speichern")}
        </button>
      </div>
      <div class="preset-new">
        <input
          type="color"
          aria-label=${r("Akzentfarbe der Variante")}
          .value=${this.variantAccent||String(m(f)??"#c8783c")}
          @input=${u=>this.variantAccent=u.target.value}
        />
        <span class="muted small">${r("Variante von \u201E{name}\u201C mit dieser Akzentfarbe",{name:r(g(f.theme))})}</span>
        <button
          class="small ghost"
          ?disabled=${!this.variantAccent}
          @click=${()=>{let u=this.variantAccent,b=this.presetName.trim()||`${r(g(f.theme))} ${u}`,k={...f,accent:u};l(b,k),o(k),this.variantAccent="",this.presetName=""}}
        >
          ${r("Variante anlegen")}
        </button>
      </div>
      <p>
        <button
          class="small ghost"
          @click=${async()=>{let u=c();try{await navigator.clipboard.writeText(u),this.showNote({kind:"ok",text:r("Stil als YAML in die Zwischenablage kopiert.")})}catch{this.importText=u,this.showNote({kind:"ok",text:r("Stil unten als YAML \u2013 zum Kopieren markieren.")})}}}
        >
          ${r("Exportieren")}
        </button>
        <button class="small ghost" @click=${()=>He("ambiframe-stil.yaml",c())}>${r("Als Datei speichern")}</button>
        <button class="small ghost" @click=${()=>this.importText=this.importText===null?"":null}>${r("Importieren \u2026")}</button>
        <button class="small ghost" @click=${async()=>{let u=await Ge();u!==null&&h(u)}}>${r("Datei laden \u2026")}</button>
      </p>
      ${this.importText!==null?p`<textarea
              class="code"
              rows="8"
              placeholder="ambiframe_style: …"
              .value=${this.importText}
              @input=${u=>this.importText=u.target.value}
            ></textarea>
            <p>
              <button
                class="small"
                @click=${()=>h(this.importText??"")}
              >
                ${r("\xDCbernehmen")}
              </button>
            </p>`:y}`}renderYaml(){return!this.yaml&&this.draft&&(this.yaml=xt(this.draft)),p`<textarea class="code yaml" spellcheck="false" .value=${this.yaml} @input=${t=>this.yaml=t.target.value}></textarea>
      <p class="actions">
        <button
          class="small"
          @click=${()=>{try{let t=ie(this.yaml);if(!t||typeof t!="object"||!Array.isArray(t.displays))throw new Error(r("keine Ambiframe-Konfiguration"));this.mutate(n=>Object.assign(n,t)),this.showNote({kind:"ok",text:r("\xDCbernommen \u2013 mit \u201ESpeichern\u201C dauerhaft machen.")})}catch(t){this.showNote({kind:"error",text:r("YAML ist nicht lesbar: {error}",{error:t.message})})}}}
        >
          ${r("In den Entwurf \xFCbernehmen")}
        </button>
        <button class="small ghost" @click=${()=>this.yaml=xt(this.draft)}>${r("Neu laden")}</button>
        <button
          class="small ghost"
          @click=${async()=>{let t=await this.hass?.callWS({type:"ambiframe/config/default"});t&&(this.yaml=xt(t))}}
        >
          ${r("Startkonfiguration anzeigen")}
        </button>
        <button
          class="small ghost"
          title=${r("Die Fassung vor dem letzten Speichern in den Entwurf holen (danach \u201ESpeichern\u201C)")}
          @click=${async()=>{let t=await this.hass?.callWS({type:"ambiframe/config/previous"}).catch(()=>null);if(!t){this.showNote({kind:"error",text:r("Es gibt noch keine vorherige Fassung.")});return}this.yaml=xt(t),this.showNote({kind:"ok",text:r("Vorherige Fassung geladen \u2013 mit \u201EIn den Entwurf \xFCbernehmen\u201C und \u201ESpeichern\u201C wiederherstellen.")})}}
        >
          ${r("Vorherige Fassung laden")}
        </button>
      </p>`}async generateSummary(){this.summaryNote=r("Gemini schreibt \u2026");try{let t=await this.hass.callWS({type:"ambiframe/summary/generate"});this.summaryNote=`Fertig: \u201E${t.headline}\u201C`}catch(t){this.summaryNote=t.message??r("Fehlgeschlagen")}}get lookMode(){if(this.previewMode==="light"||this.previewMode==="dark")return this.previewMode;let t=(this.all?void 0:this.display?.mode)??this.draft?.design.mode??"auto";return t==="auto"?this.hass?.states["sun.sun"]?.state==="below_horizon"?"dark":"light":t}themeGroup([t,n],i){return p`<span class="glabel">${r(t)}</span>
      <div class="themes">
        ${n.map(s=>he.find(o=>o.id===s)).map(s=>p`<button
            class="theme ${i===s.id?"on":""}"
            aria-pressed=${i===s.id?"true":"false"}
            @mouseenter=${()=>this.hoverTheme=s.id}
            @focus=${()=>this.hoverTheme=s.id}
            @blur=${()=>this.hoverTheme=""}
            @click=${()=>{this.hoverTheme="",this.setTop("theme",s.id)}}
          >
            ${tn(s.id,this.lookMode)}
            <b>${r(s.name)}</b>${s.id===Xt?p`<small class="best">${r("Am besten lesbar")}</small>`:y}
          </button>`)}
      </div>`}renderLaufband(){let t=this.draft,n=s=>this.mutate(o=>o.design=s.design),i=t.design.home_ticker??[];return p`
      <h2>${r("Laufband f\xFCr Zuhause")}</h2>
      <p class="muted">${r("Ein Band am unteren Rand \xFCber allen Seiten \u2013 es erscheint nur, solange eine Zeile zutrifft: Fenster offen, Waschmaschine fertig, Akku leer.")}</p>
      <p class="hint">${r("{on} von {n} Zeilen sind an. Jede Zeile l\xE4sst sich abschalten, \xE4ndern oder auf einzelne Displays beschr\xE4nken.",{on:i.filter(s=>s.enabled!==!1).length,n:i.length})}</p>
      ${this.form(si,t,n)}
      <h2>${r("Nachrichten-Laufband")}</h2>
      ${this.form(ai,t,n)}
    `}renderMomente(){let t=this.draft,n=this.all?void 0:this.display,i=s=>!n||n.events==="all"||n.events.includes(s.id);return p`
      <p class="muted">
        ${this.all?r("Momente gelten f\xFCr alle Displays. Auf der Seite eines Displays schaltest du einzelne f\xFCr dieses Display ab."):r("Momente gelten f\xFCr alle Displays \u2013 hier legst du fest, welche dieses Display zeigt.")}
      </p>
      <div class="moments">
        ${t.events.map(s=>{let o=this.openEvent===s.id,l=t.displays.filter(d=>d.events==="all"||d.events.includes(s.id)).map(d=>d.name);return p`<article class="moment ${i(s)&&s.enabled!==!1?"":"off"}">
            <div class="sentence">
              ${n?p`<label class="switch" title=${r("Auf diesem Display")}
                    ><input type="checkbox" .checked=${i(s)} @change=${d=>this.toggleEvent(s.id,d.target.checked)} /><span></span
                  ></label>`:p`<label class="switch" title=${r("Aktiv")}
                    ><input
                      type="checkbox"
                      .checked=${s.enabled!==!1}
                      @change=${d=>this.mutate(c=>c.events.find(h=>h.id===s.id).enabled=d.target.checked)}
                    /><span></span
                  ></label>`}
              <div class="mtext">
                <span class="mic">${L(s.icon||Rd[s.kind])}</span>
                <div>
                  <b>${s.name||s.title||s.id}</b>
                  ${fn[s.kind]?p`<span class="kind">${r(fn[s.kind])}</span>`:y}
                  <span class="muted said" title=${this.sentence(s)}>${this.sentence(s,!0)}</span>
                  ${Ns(s)?p`<span class="missing">${s.kind==="media"?r("Player fehlt \u2013 bitte unter \u201EAnpassen\u201C w\xE4hlen"):r("Ausl\xF6ser fehlt \u2013 bitte unter \u201EAnpassen\u201C w\xE4hlen")}</span>`:y}
                  ${this.momentLast[s.id]?p`<span class="muted small">${r("Zuletzt {when}",{when:ze(new Date(this.momentLast[s.id]))})}</span>`:y}
                  ${this.all?p`<span class="muted small">${r("Auf: {list}",{list:l.join(", ")||r("keinem Display")})}</span>`:y}
                </div>
              </div>
              <span class="btns">
                <button class="small" @click=${()=>this.testMoment(s.id)}>${x("play")}${r("Testen")}</button>
                <button class="small ghost" @click=${()=>this.toggleEventEditor(s,o)}>${o?r("Fertig"):r("Anpassen")}</button>
                ${this.rowMenuFor(`m:${s.id}`,s.name||s.title||s.id,[...(s.kind==="control"?[]:n?[n]:t.displays).map(d=>({icon:x("play"),text:r("Jetzt auf \u201E{name}\u201C zeigen",{name:d.name}),hint:this.status[d.id]?.clients?.length?r("Auf dem echten Display, mit Ton"):r("Gerade nicht verbunden"),off:!this.status[d.id]?.clients?.length,run:()=>{this.showOnDisplay(s,d)}})),{icon:x("share"),text:r("Teilen"),hint:r("Als Datei speichern \u2013 zum Teilen oder f\xFCr die Galerie"),run:()=>He(`ambiframe-moment-${s.id}.yaml`,xt({ambiframe_moment:s}))},{icon:x("bin"),text:r("L\xF6schen"),danger:!0,run:()=>{this.showNote({kind:"ok",text:r("Moment \u201E{name}\u201C gel\xF6scht \u2013 mit \u21B6 zur\xFCckholen.",{name:s.name||s.title||s.id})}),this.mutate(d=>{d.events=d.events.filter(c=>c.id!==s.id);for(let c of d.displays)Array.isArray(c.events)&&(c.events=c.events.filter(h=>h!==s.id))})}}])}
              </span>
            </div>
            ${o?this.renderEventEditor(s):y}
          </article>`})}
      </div>
      ${this.fold("momente:notify","Benachrichtigungen aus Home Assistant",this.notifySummary(),this.renderNotify())}
      <h2>${r("Neuer Moment")}</h2>
      <div class="grid3">
        ${bt.map(s=>p`<button class="choice small" @click=${()=>this.addMoment(s)}>
            <span class="ic">${x(s.icon)}</span><b>${r(s.name)}</b>
          </button>`)}
      </div>
      <af-sound-library
        .hass=${this.hass}
        .sounds=${t.sounds??[]}
        @sounds-changed=${s=>this.mutate(o=>{o.sounds=s.detail.sounds})}
      ></af-sound-library>
    `}toggleEventEditor(t,n){this.openEvent=n?"":t.id,this.momentTab="wann"}renderEventEditor(t){let n=this.draft,i=v=>this.mutate(E=>E.events[E.events.findIndex(z=>z.id===t.id)]=v),s=dt(n),o=s.filter(v=>["name","enabled","kind"].includes(v.key)&&(v.key!=="enabled"||!this.all)),l=v=>!v.when||v.when(t),d=new Set(gn.flatMap(v=>v.keys)),c=s.filter(v=>!["name","enabled","kind"].includes(v.key)&&!d.has(v.key)&&l(v)),h=(v,E)=>z=>{let ee=v.find(ve=>ve.id===z);this.mutate(ve=>{let Si=ve.events.findIndex(kn=>kn.id===t.id);ve.events[Si]={...vs(ve.events[Si],ee,E),enabled:!0},t.kind==="media"&&(ve.design.home_ticker=ve.design.home_ticker?.filter(kn=>kn.kind!=="music"))})},g=t.kind==="media"&&t.enabled===!1&&!!n.design.home_ticker?.some(v=>v.kind==="music"&&v.enabled!==!1),m=p`<button
      class="mood ${g?"on":""}"
      aria-pressed=${g?"true":"false"}
      @click=${()=>this.mutate(v=>{v.events.find(z=>z.id===t.id).enabled=!1;let E=v.design.home_ticker??[];E.some(z=>z.kind==="music")||(v.design.home_ticker=[...E,{kind:"music",entities:t.entities}])})}
    >
      <b>${r("Im Laufband")}</b><small>${r("Nur eine Zeile unten im Laufband f\xFCr Zuhause, mit kleinem Cover")}</small>
    </button>`,f=this.momentTab,u=v=>{if(v==="rest")return c.length?p`<h3>${r("Weitere")}</h3>${this.form(c,t,i)}`:y;let E=gn.find(ee=>ee.id===v),z=s.filter(ee=>E.keys.includes(ee.key)&&l(ee)&&ee.key!=="mini_full");return z.length?p`${v==="trigger"?y:p`<h3>${r(E.title)}</h3>`}${this.form(z,t,i)}`:y},b=bn.findIndex(([v])=>v===f),k=bn[b+1];return p`<div class="event-editor">
      <div class="mtabs" role="tablist" aria-label=${t.name||t.title||t.id} @keydown=${Os}>
        ${bn.map(([v,E],z)=>p`<button role="tab" id=${`mtab-${v}`} aria-controls="mtabpanel" tabindex=${f===v?"0":"-1"} aria-selected=${f===v?"true":"false"} class=${f===v?"on":""} @click=${()=>this.setMomentTab(v)}>
            <span class="n">${z+1}</span>${r(E)}
          </button>`)}
      </div>
      <div id="mtabpanel" role="tabpanel" aria-labelledby=${`mtab-${f}`}>
      ${f==="wann"?p`${this.form(o,t,i)}${u("trigger")}${u("limits")}`:y}
      ${f==="was"?p`${this.renderEventMoods(t,h,g,m)}${u("look")}`:y}
      ${f==="wie"?p`${u("time")}${u("sound")}${u("where")}${u("rest")}`:y}
      </div>
      <div class="mfoot">
        ${k?p`<button class="primary small" @click=${()=>this.setMomentTab(k[0])}>${r("Weiter")}: ${r(k[1])}</button>`:p`<button class="primary small" @click=${()=>this.toggleEventEditor(t,!0)}>${r("Fertig")}</button>`}
        <button class="small" @click=${()=>this.testMoment(t.id)}>${x("play")}${r("Testen")}</button>
      </div>
    </div>`}setMomentTab(t){this.momentTab=t,this.requestUpdate()}renderEventMoods(t,n,i,s){return p`
      ${t.kind==="live"?p`<h3>${r("Wie soll die Kamera erscheinen?")}</h3>${this.moods(hn,yi(t,hn,fi),n(hn,fi))}`:t.kind==="media"?p`<h3>${r("Wie soll die Musik erscheinen?")}</h3>${this.moods(mn,i?"ticker":yi(t,mn,bi),n(mn,bi),s)}
              ${t.style==="mini"&&!i?p`<label class="mood-extra"
                    ><input
                      type="checkbox"
                      .checked=${!!t.mini_full}
                      @change=${o=>this.mutate(l=>{let d=l.events.find(c=>c.id===t.id);o.target.checked?d.mini_full=!0:delete d.mini_full})}
                    /><span>${r("Zus\xE4tzlich Vollbild beim Liedwechsel")}<small>${r("Bei jedem neuen Lied kurz das Cover \xFCber den ganzen Bildschirm, danach wieder die gew\xE4hlte Form")}</small></span></label
                  >`:y}`:y}
    `}stateText(t,n){let i=t?this.hass?.states[t]:void 0;try{return i&&this.hass?.formatEntityState?.(i,n)||n}catch{return n}}sentence(t,n=!1){let i=g=>g?this.hass?.states[g]?.attributes.friendly_name??g.split(".").pop().replace(/_/g," "):"\u2026",s=["door","window","garage_door","opening"].includes(String(this.hass?.states[t.entity??""]?.attributes.device_class)),o=xd[t.to??""],l=i(t.entity),d=t.kind==="media"?r("Wenn Musik l\xE4uft"):t.to==="*"?r("Wenn {name} sich meldet",{name:l}):(t.to??"on")==="on"?r(s?"Wenn {name} aufgeht":/^(binary_sensor|event)\./.test(t.entity??"")?"Wenn {name} ausl\xF6st":"Wenn {name} angeht",{name:l}):t.to==="off"?r(s?"Wenn {name} zugeht":"Wenn {name} ausgeht",{name:l}):o?r(o,{name:l}):r("Wenn {name} \u201E{state}\u201C meldet",{name:l,state:this.stateText(t.entity,t.to)}),c=t.kind==="control"?r(Wd[t.action??"next"],{page:this.draft?.pages.find(g=>g.id===t.page)?.name??"\u2026"}):r(fn[t.kind]??t.kind),h=r("dann {what}",{what:c});return n&&fn[t.kind]?`${d}${t.sound?r(" mit Ton"):""}`:`${d}, ${h}${t.sound?r(" mit Ton"):""}`}toggleEvent(t,n){let i=this.draft.events.map(s=>s.id);this.mutateDisplay(s=>{let o=s.events==="all"?i:[...s.events],l=n?[...new Set([...o,t])]:o.filter(d=>d!==t);s.events=l.length===i.length?"all":l})}notifySummary(){let t=this.draft?.notify??{},n=t.target==="present"?r("nur wo jemand ist"):t.target==="wave"?r("nacheinander"):r("\xFCberall");return[`${t.duration??30} s`,t.layout==="headline"?r("Schlagzeile"):r("Karte"),n].join(" \xB7 ")}renderNotify(){let t=this.draft,n=this.hass?.entities??{},i=Object.entries(n).filter(([s,o])=>o.platform==="ambiframe"&&s.startsWith("notify.")).map(([s])=>s).sort();return p`<p class="muted">
        ${r("Jede Automation oder die HA-App kann etwas aufs Display schicken: Aktion \u201EBenachrichtigung senden\u201C mit dem Display als Ziel \u2013 oder \u201ENachricht auf Displays zeigen\u201C (ambiframe.notify) mit Bild, Symbol und Ton.")}
      </p>
      ${i.length?p`<p class="muted small">${r("Ziele")}: ${i.map((s,o)=>p`${o?", ":""}<code>${s}</code>`)}</p>`:y}
      ${this.form(Vt,t,s=>this.mutate(o=>o.notify=s.notify))}
      <p>
        <button
          class="small"
          @click=${()=>this.renderRoot.querySelector(".preview af-display")?.showMessage({id:`notify-test-${Date.now()}`,title:r("Essen ist fertig"),message:r("Kommt ihr runter?")})}
        >
          ${x("play")}${r("Testen")}
        </button>
      </p>`}testMoment(t){this.renderRoot.querySelector(".preview af-display")?.testEvent(t)}addMoment(t){let n=M(t.id,this.draft.events.map(s=>s.id)),i=dn(this.hass,t,n);this.mutate(s=>s.events.push(i)),this.openEvent=n,this.momentTab="wann"}renderTechnik(){let t=this.draft;if(this.all)return p`
        <details open><summary>${r("Fotos")}</summary>${this.form(ri,t,i=>this.mutate(s=>s.photos=i.photos))}</details>
        <details>
          <summary>${r("KI-Zusammenfassung")}</summary>
          ${this.form(ii,t,i=>this.mutate(s=>s.summary=i.summary))}
          ${t.summary?.enabled?p`<p><button class="small ghost" @click=${()=>{this.generateSummary()}}>${r("Jetzt erstellen")}</button> <span class="muted">${this.summaryNote}</span></p>`:y}
        </details>
        ${this.advanced?p`<details><summary>${r("F\xFCr Fortgeschrittene: YAML")}</summary>${this.renderYaml()}</details>`:y}
      `;let n=this.display;return p`
      <p class="muted">${r("Einmal einrichten und vergessen: Bedienung, Neustart, Ton und Videostream.")}</p>
      <details open><summary>${r("Display")}</summary>${this.form(ge(t).filter(i=>!Ls.has(i.key)&&!i.key.startsWith("night.")),n,i=>this.replaceDisplay(i))}</details>
      <details><summary>${r("Anwesenheit und Helligkeit")}</summary>${this.form(ei(t),n,i=>this.replaceDisplay(i))}</details>
      <details><summary>${r("Ohne Verbindung")}</summary>${this.form(ti,n,i=>this.replaceDisplay(i))}</details>
      <details><summary>${r("T\xF6ne")}</summary>${this.form(ni,n,i=>this.replaceDisplay(i))}</details>
      <details><summary>${r("Videostream")}</summary>${this.form(Xn,n,i=>this.replaceDisplay(i))}</details>
    `}replaceDisplay(t){this.mutate(n=>{let i=n.displays.findIndex(s=>s.id===this.displayId);i>=0&&(n.displays[i]=t)})}form(t,n,i,s){let o=`form-${t.map(l=>l.key).join(",")}`;return p`<af-form
      .hass=${this.hass}
      .inherit=${s}
      .advanced=${this.advanced}
      .highlight=${this.findKey}
      .fields=${t}
      .value=${n}
      @value-changed=${l=>{l.target!==l.currentTarget||!l.detail?.value||typeof l.detail.value!="object"||(this.formKey=o,i(l.detail.value),this.formKey="")}}
      ></af-form>`}renderDisplay(){let t=this.display;if(!this.all&&!t)return y;let n=this.all?_s:this.wizard?Ed:vi,i=!this.all&&!this.wizard&&this.step==="technik"?"ort":this.step,s=Math.max(0,n.findIndex(([l])=>l===i)),o=i==="ort"&&t?p`${this.renderOrt(t)}${this.wizard?y:p`<h2>${r("Technik")}</h2>${this.renderTechnik()}
              <button class="ghost danger delete-display" @click=${()=>this.deleteDisplay(t)}>${L("mdi:delete-outline")}<span>${r("Display l\xF6schen \u2026")}</span></button>`}`:i==="inhalte"?this.all?this.renderLibrary():this.renderInhalte(t):i==="aussehen"?this.renderAussehen():i==="bewegung"?this.renderBewegung():i==="momente"?this.renderMomente():i==="laufband"?this.renderLaufband():this.renderTechnik();return p`<div class="workspace ${this.previewHidden?"nopreview":""}">
      <div class="tabs">
        <div class="tablist" role="tablist" aria-label=${this.all?r("Alle Displays"):t.name} @keydown=${Os}>
          ${n.map(([l,d,c],h)=>p`<button
              role="tab"
              id=${`tab-${l}`}
              aria-controls="tabpanel"
              aria-selected=${i===l?"true":"false"}
              tabindex=${i===l?"0":"-1"}
              class="tab ${i===l?"on":""} ${this.wizard&&h<s?"done":""}"
              title=${r(c)}
              @click=${()=>this.goStep(l)}
            >
              ${this.wizard?p`<span class="n">${h+1}</span>`:L(Es[l])}<span>${r(d)}</span>
            </button>`)}
        </div>
        <button class="tab prevtoggle" aria-pressed=${this.previewHidden?"false":"true"} title=${r("Vorschau ein- oder ausblenden")} aria-label=${r("Vorschau ein- oder ausblenden")} @click=${()=>this.togglePreview()}>
          ${L(this.previewHidden?"mdi:eye-off-outline":"mdi:eye-outline")}
        </button>
      </div>
      ${this.previewHidden?y:this.renderPreview()}
      <main class="content">
        <h1 class="sr">${this.all?r("Alle Displays"):t.name}</h1>
        <div id="tabpanel" role="tabpanel" aria-labelledby=${`tab-${n[s][0]}`}>
          ${this.wizard&&i==="ort"?y:p`<p class="lead">${r(n[s][2])}</p>`}
          ${o}
        </div>
        ${this.wizard?p`<footer class="wiz">
              <button class="ghost" @click=${()=>this.cancelAdd()}>${r("Verwerfen")}</button>
              <span class="spacer"></span>
              ${s>0?p`<button class="ghost" @click=${()=>this.goStep(n[s-1][0])}>${r("Zur\xFCck")}</button>`:y}
              ${s<n.length-1?p`<button class="primary" @click=${()=>this.goStep(n[s+1][0])}>${r("Weiter")}</button>`:p`<button
                    class="primary"
                    @click=${async()=>{await this.save(),!this.dirty&&(this.wizard=!1,this.goStep("ort"),await this.updateComplete,this.renderRoot.querySelector(".howto")?.scrollIntoView?.({block:"center"}))}}
                  >
                    ${r("Fertig \u2013 speichern")}
                  </button>`}
            </footer>`:y}
      </main>
    </div>`}togglePreview(){this.previewHidden=!this.previewHidden;try{localStorage.setItem("ambiframe-studio-nopreview",this.previewHidden?"1":"0")}catch{}this.requestUpdate()}async checkPhotos(){let t=this.hass,n=this.draft?.photos;if(!t||!n)return;let i=null,s=null;if(n.folder)try{i=((await t.callWS({type:"media_source/browse_media",media_content_id:n.folder})).children??[]).filter(l=>l.media_class==="image"||/\.(jpe?g|png|webp|avif)$/i.test(l.title)).length}catch{i=0}if(n.icloud)try{s=(await t.callWS({type:"ambiframe/photos/icloud",url:n.icloud})).length}catch{s=0}this.photoHealth={folder:i,icloud:s}}goTo(t){if(t){if(t.tab==="seiten"&&t.pageId)return this.openPage(t.pageId);if(t.tab==="ereignisse"){this.openDisplay(X),this.step="momente",this.openEvent=t.eventId??"";return}if(t.tab==="wiedergabe"){this.openDisplay(t.displayId??this.draft?.displays[0]?.id??X),this.step="inhalte";return}this.openDisplay(X),this.step="technik"}}renderHealth(){let t=gi(this.draft,this.hass,this.status,this.photoHealth,"2026-12-23T13:16:08.251Z"),n=t.filter(o=>o.level==="error").length,i=t.filter(o=>o.level==="warn").length,s=n||i?[n?n===1?r("1 Fehler"):r("{n} Fehler",{n}):"",i?i===1?r("1 Hinweis"):r("{n} Hinweise",{n:i}):""].filter(Boolean).join(" \xB7 "):r("Alles gut");return p`<button
      class="ghost health ${n?"bad":i?"warn":"ok"} ${this.view==="status"?"on":""}"
      title=${r("Zustand aller Displays und Ger\xE4te: Akku, Speicher, Fehler, Selbstheilung")}
      aria-label=${`${r("Zustand")}: ${s}`}
      @click=${()=>{this.view=this.view==="status"?"overview":"status",this.view==="status"&&(this.loadStatus(),this.checkPhotos())}}
    >
      <span class="dot"></span><span class="hl">${s}</span>
    </button>`}renderWizard(){let t=this.draft;return!t||t.setup_complete!==!1||this.wizardSkipped?y:p`<af-wizard
      .hass=${this.hass}
      .config=${t}
      mode="first"
      @wizard-done=${n=>{this.mutate(i=>Object.assign(i,n.detail.config)),this.wizardSkipped=!0,this.save().then(()=>this.openDisplay(n.detail.displayId))}}
      @wizard-close=${()=>{this.wizardSkipped=!0,this.mutate(n=>n.setup_complete=!0),this.save()}}
    ></af-wizard>`}renderPageView(){let t=this.backView==="display"?this.all?r("Alle Displays"):this.display?.name??r("Zur\xFCck"):r("\xDCbersicht");return p`<div class="pageview">
      <div class="pagehead">
        <button class="back" @click=${()=>this.view=this.backView}>${x("back")} ${t}</button>
        <span class="muted">${r("Seiten gestalten \u2013 Kacheln anordnen und einstellen")}</span>
      </div>
      <af-page-editor
        .hass=${this.hass}
        .config=${this.draft}
        .pageId=${this.editPage}
        .displayId=${(this.all?this.draft?.displays[0]?.id:this.displayId)??""}
        .advanced=${this.advanced}
        @change=${n=>this.mutate(n.detail.fn,n.detail.coalesce)}
        @change-end=${()=>this.coalesceKey=""}
        @note=${n=>this.showNote(n.detail)}
      ></af-page-editor>
    </div>`}setAdvanced(t){this.advanced=t;try{localStorage.setItem(Fs,t?"1":"0")}catch{}}render(){if(!this.draft)return p`<div class="loading">${r("L\xE4dt \u2026")}</div>`;let t=this.view==="display"||this.view==="page"&&this.backView==="display";return p`<div class="app">
      <div class="bar">
        <ha-menu-button .hass=${this.hass} .narrow=${this.narrow}></ha-menu-button>
        <button class="brand" title=${r("\xDCbersicht")} @click=${()=>this.view="overview"}>${Et(22)}<b>Ambiframe</b></button>
        <select
          class="switcher"
          aria-label=${r("Display w\xE4hlen")}
          @change=${n=>{let i=n.target.value;i===""?this.view="overview":this.openDisplay(i)}}
        >
          <option value="" ?selected=${!t}>${r("\xDCbersicht")}</option>
          <option value=${X} ?selected=${t&&this.all}>${r("Alle Displays")}</option>
          ${this.draft.displays.map(n=>p`<option value=${n.id} ?selected=${t&&!this.all&&n.id===this.displayId}>${n.name}</option>`)}
        </select>
        <span class="spacer"></span>
        ${this.newVersion?p`<button
              class="ghost"
              title=${r("Ambiframe wurde aktualisiert.")}
              @click=${async()=>{this.dirty&&await this.save(),this.dirty||await this.reloadFresh()}}
            >
              ${this.dirty?r("Speichern und neue Fassung laden"):r("Neue Fassung laden")}
            </button>`:y}
        ${this.renderHealth()}
        ${this.view==="display"?p`<button class="icon hist" title=${r("Einstellung suchen (\u2318K)")} aria-label=${r("Einstellung suchen (\u2318K)")} @click=${()=>this.openSearch()}>${L("mdi:magnify")}</button>`:y}
        <button class="icon hist undo" title=${r("R\xFCckg\xE4ngig (\u2318Z)")} aria-label=${r("R\xFCckg\xE4ngig (\u2318Z)")} ?disabled=${!this.canUndo} @click=${()=>this.undo()}>${x("undo")}</button>
        <button class="icon hist redo" title=${r("Wiederholen (\u21E7\u2318Z)")} aria-label=${r("Wiederholen (\u21E7\u2318Z)")} ?disabled=${!this.canRedo} @click=${()=>this.redo()}>${x("redo")}</button>
        <span class="rel">
          <button class="icon hist" aria-haspopup="menu" aria-expanded=${this.moreOpen?"true":"false"} title=${r("Mehr")} aria-label=${r("Mehr")} @click=${()=>this.moreOpen=!this.moreOpen}>${L("mdi:dots-vertical")}</button>
          ${this.moreOpen?p`<div class="menu" role="menu" @click=${()=>this.moreOpen=!1}>
                <button role="menuitem" class="phone" ?disabled=${!this.canUndo} @click=${()=>this.undo()}>${x("undo")}<span>${r("R\xFCckg\xE4ngig")}</span></button>
                <button role="menuitem" class="phone" ?disabled=${!this.canRedo} @click=${()=>this.redo()}>${x("redo")}<span>${r("Wiederholen")}</span></button>
                <button role="menuitem" @click=${()=>this.view="gallery"}>${L("mdi:image-multiple-outline")}<span>${r("Galerie")}</span><small>${r("Seiten, Stile und Momente teilen und \xFCbernehmen")}</small></button>
                <button role="menuitem" @click=${()=>this.view="status"}>${L("mdi:heart-pulse")}<span>${r("Zustand")}</span><small>${r("Ger\xE4te, Akku, Fehler, Selbstheilung")}</small></button>
                <button role="menuitem" @click=${()=>this.view="versions"}>${L("mdi:history")}<span>${r("Verlauf")}</span><small>${r("Fr\xFChere Fassungen ansehen und zur\xFCckholen")}</small></button>
                <button role="menuitemcheckbox" aria-checked=${this.advanced?"true":"false"} @click=${()=>this.setAdvanced(!this.advanced)}>
                  ${L(this.advanced?"mdi:checkbox-marked-outline":"mdi:checkbox-blank-outline")}<span>${r("Erweitert")}</span><small>${r("Eigene Bedingungen, Farben, CSS und YAML")}</small>
                </button>
                ${this.dirty?p`<button role="menuitem" class="danger" @click=${()=>this.load()}>${L("mdi:undo-variant")}<span>${r("Verwerfen")}</span><small>${r("Alle ungespeicherten \xC4nderungen zur\xFCcknehmen")}</small></button>`:y}
              </div>`:y}
        </span>
        ${this.wizard&&this.view==="display"?y:this.dirty||this.saving?p`<button class="primary save" ?disabled=${this.saving} @click=${()=>this.save()}>${this.saving?r("Speichert \u2026"):r("Speichern")}</button>`:p`<span class="saved" role="status">${x("check")}<span class="hl">${r("Gespeichert")}</span></span>`}
      </div>
      ${this.note?p`<div class="note ${this.note.kind}" role=${this.note.kind==="error"?"alert":"status"}>
            ${x(this.note.kind==="error"?"warning":"check")}<span>${this.note.text}</span>
            <button class="icon" aria-label=${r("Schlie\xDFen")} @click=${()=>this.note=null}>${x("close")}</button>
          </div>`:y}
      ${this.searchOpen?this.renderSearchOverlay():y}
      ${this.view==="overview"?this.renderOverview():this.view==="page"?this.renderPageView():this.view==="versions"?p`<af-versions-view .hass=${this.hass} @restore=${n=>this.restoreVersion(n.detail)}></af-versions-view>`:this.view==="gallery"?p`<af-gallery-view @import=${n=>{this.importShared(n.detail.text,n.detail.name)}}></af-gallery-view>`:this.view==="status"?p`<af-status-view
                .config=${this.draft}
                .status=${this.status}
                .issues=${gi(this.draft,this.hass,this.status,this.photoHealth,"2026-12-23T13:16:08.251Z")}
                .version=${"2026-12-23T13:16:08.251Z"}
                @go=${n=>this.goTo(n.detail)}
              ></af-status-view>`:this.renderDisplay()}
      ${this.renderWizard()}
    </div>`}};$t.properties={hass:{attribute:!1},draft:{state:!0},newVersion:{state:!0},view:{state:!0},displayId:{state:!0},step:{state:!0},wizard:{state:!0},pageIdx:{state:!0},previewMode:{state:!0},hoverTheme:{state:!0},themeFilter:{state:!0},look:{state:!0},openEvent:{state:!0},dirty:{state:!0},saving:{state:!0},status:{state:!0},advanced:{state:!0},narrow:{attribute:!1},editPage:{state:!0},note:{state:!0},moreOpen:{state:!0},rowMenu:{state:!0},searchOpen:{state:!0},photoHealth:{state:!0},yaml:{state:!0},importText:{state:!0},presetName:{state:!0},variantAccent:{state:!0},condOpen:{state:!0},rulesOpen:{state:!0},summaryNote:{state:!0},canUndo:{state:!0},canRedo:{state:!0}},$t.styles=[nn,D`
    :host {
      display: block;
      height: 100%;
      --s-bg: var(--primary-background-color, #0f1114);
      --s-card: var(--card-background-color, #181b20);
      --s-ink: var(--primary-text-color, #eceef2);
      --s-mute: var(--secondary-text-color, #9aa1ab);
      --s-line: var(--divider-color, rgba(255, 255, 255, 0.1));
      /* Bernstein wie der Lichtpunkt im Logo (docs/brand) – gilt für alles im Studio, auch für eingebettete HA-Felder */
      --primary-color: #f4b14a;
      --text-primary-color: #0f1012;
      --s-acc: var(--primary-color);
      --s-on-acc: var(--text-primary-color);
      /* Bernstein als Schrift: das kräftigere Bernstein für hellen Grund, zur Textfarbe hin gemischt – hell wie dunkel lesbar */
      --s-acc-ink: color-mix(in srgb, #ee9a1f 70%, var(--s-ink));
      --s-ok: var(--success-color, #81c784);
      --s-bad: var(--error-color, #e57373);
      --s-warn: var(--warning-color, #ffb74d);
      background: var(--s-bg);
      color: var(--s-ink);
      font-family: var(--paper-font-body1_-_font-family, system-ui, sans-serif);
    }
    * {
      box-sizing: border-box;
    }
    .app {
      display: flex;
      flex-direction: column;
      height: 100%;
    }
    .bar {
      display: flex;
      align-items: center;
      gap: 8px;
      padding: 8px 12px;
      min-height: 56px;
      border-bottom: 1px solid var(--s-line);
    }
    .bar .brand {
      display: inline-flex;
      align-items: center;
      gap: 8px;
      border: 0;
      background: none;
      padding: 6px 8px;
      font-size: 16px;
    }
    .bar .switcher {
      max-width: 220px;
      font-weight: 600;
      min-height: 40px;
    }
    .bar .save {
      min-height: 40px;
    }
    .spacer {
      flex: 1;
    }
    h1 {
      margin: 0 0 4px;
      font-size: 26px;
    }
    h1 .brand-mark {
      vertical-align: -6px;
      margin-right: 10px;
    }
    h2 {
      margin: 24px 0 8px;
      font-size: 15px;
    }
    .muted {
      color: var(--s-mute);
      font-size: 14px;
      margin: 0 0 8px;
    }
    .small {
      font-size: 12px;
    }
    button {
      font: inherit;
      color: inherit;
      cursor: pointer;
      border-radius: 10px;
      border: 1px solid var(--s-line);
      background: var(--s-card);
      padding: 8px 16px;
    }
    button:disabled {
      opacity: 0.45;
      cursor: default;
    }
    button.primary {
      background: var(--s-acc);
      border-color: transparent;
      color: var(--s-on-acc);
    }
    button:hover:not(:disabled) {
      border-color: color-mix(in srgb, var(--s-ink) 24%, transparent);
    }
    button:focus-visible,
    input:focus-visible,
    select:focus-visible,
    textarea:focus-visible,
    summary:focus-visible,
    .switch input:focus-visible + span {
      outline: 2px solid var(--s-acc-ink);
      outline-offset: 2px;
    }
    input[type="checkbox"] {
      width: 20px;
      height: 20px;
      flex: none;
      accent-color: var(--s-acc);
    }
    .sr {
      position: absolute;
      width: 1px;
      height: 1px;
      overflow: hidden;
      clip-path: inset(50%);
    }
    .by-touch {
      display: none;
    }
    @media (hover: none) {
      .by-mouse {
        display: none;
      }
      .by-touch {
        display: inline;
      }
    }
    /* Hinweis auf verborgene Felder – wie ein Link, schaltet „Erweitert“ ein */
    button.more {
      border: 0;
      background: none;
      padding: 4px 0;
      font-size: 12px;
      color: var(--s-acc-ink);
    }
    button.ghost {
      background: transparent;
    }
    button.small {
      padding: 4px 12px;
      font-size: 12px;
    }
    button.icon {
      padding: 4px 8px;
      line-height: 1;
    }
    /* Rückgängig/Wiederholen: gut sichtbar, ausgegraut nur wenn nichts zu tun ist */
    button.hist {
      display: inline-flex;
      padding: 6px;
    }
    button.hist .ic {
      width: 22px;
      height: 22px;
    }
    /* „Gespeichert“ ist ein Zustand, kein Knopf */
    .saved {
      display: inline-flex;
      align-items: center;
      gap: 6px;
      font-size: 14px;
      color: var(--s-mute);
      padding: 0 6px;
    }
    .saved .ic {
      width: 16px;
      height: 16px;
      color: var(--s-ok);
    }
    .ic {
      width: 20px;
      height: 20px;
    }
    button .ic {
      width: 16px;
      height: 16px;
      vertical-align: -3px;
    }
    button.small .ic {
      margin-right: 4px;
    }
    button.icon .ic {
      margin: 0;
    }
    .ic.big {
      width: 34px;
      height: 34px;
      color: var(--s-acc-ink);
    }
    input,
    select {
      font: inherit;
      color: inherit;
      background: var(--s-card);
      border: 1px solid var(--s-line);
      border-radius: 8px;
      padding: 8px 12px;
    }
    .inline {
      display: inline-flex;
      align-items: center;
      gap: 8px;
      font-size: 14px;
    }
    .field {
      display: grid;
      gap: 8px;
      font-size: 14px;
      color: var(--s-mute);
      max-width: 420px;
    }
    .field input {
      color: var(--s-ink);
    }

    /* Übersicht */
    .overview {
      padding: 24px;
      overflow: auto;
    }
    .top {
      display: flex;
      justify-content: space-between;
      align-items: flex-end;
      gap: 16px;
      margin-bottom: 20px;
    }
    .allcard {
      display: grid;
      grid-template-columns: auto minmax(0, 1fr) auto;
      gap: 16px;
      align-items: center;
      padding: 16px 16px;
      margin-bottom: 16px;
      border-radius: 16px;
      border: 1px solid var(--s-line);
      background: var(--s-card);
      cursor: pointer;
    }
    .allcard:hover,
    .dcard:hover {
      border-color: color-mix(in srgb, var(--s-acc) 60%, var(--s-line));
    }
    .allcard h2 {
      margin: 0 0 4px;
    }
    /* Name der Karte als Knopf: mit der Tastatur erreichbar, die Karte bleibt ganz antippbar */
    .cardlink {
      border: 0;
      padding: 0;
      background: none;
      font-weight: inherit;
      text-align: left;
    }
    /* Ein einziges Display: Bild und Angaben nebeneinander, statt einer halb leeren Seite */
    @media (min-width: 1001px) {
      .cards.one .dcard {
        display: grid;
        grid-template: "mini meta" auto "mini devices" auto "mini quick" 1fr / minmax(0, 1.5fr) minmax(0, 1fr);
      }
      .cards.one .mini {
        grid-area: mini;
      }
      .cards.one .quick {
        align-content: start;
      }
    }
    .quick {
      display: flex;
      flex-wrap: wrap;
      gap: 6px;
      padding: 0 16px 16px;
    }
    .quick button {
      min-height: 32px;
    }
    .cards:not(.one) {
      grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
    }
    .cards {
      display: grid;
      gap: 16px;
    }
    .dcard {
      background: var(--s-card);
      border: 1px solid var(--s-line);
      border-radius: 16px;
      overflow: hidden;
      cursor: pointer;
    }
    .mini {
      aspect-ratio: 16 / 10;
      position: relative;
      background: #000;
    }
    .mini af-display,
    .screen af-display {
      position: absolute;
      inset: 0;
      pointer-events: none;
    }
    .meta {
      display: flex;
      justify-content: space-between;
      align-items: center;
      padding: 12px 16px;
      gap: 8px;
    }
    .meta h2 {
      margin: 0;
    }
    .pill {
      font-size: 12px;
      padding: 4px 8px;
      border-radius: 8px;
      background: color-mix(in srgb, var(--s-mute) 20%, transparent);
      white-space: nowrap;
    }
    .pill.ok {
      background: color-mix(in srgb, var(--s-ok) 18%, transparent);
      color: var(--s-ok);
    }
    .chips {
      display: flex;
      flex-wrap: wrap;
      gap: 8px;
    }
    .chip {
      display: inline-flex;
      align-items: center;
      gap: 8px;
      padding: 8px 12px;
      border-radius: 8px;
      border: 1px solid var(--s-line);
      background: var(--s-card);
      font-size: 14px;
    }
    .chip .ic {
      width: 16px;
      height: 16px;
    }
    .chip.on {
      border-color: var(--s-acc);
      background: color-mix(in srgb, var(--s-acc) 18%, var(--s-card));
    }
    .sw {
      width: 12px;
      height: 12px;
      border-radius: 50%;
    }

    /* Display: Reiter oben, Vorschau groß links, Einstellungen rechts */
    .workspace {
      flex: 1;
      min-height: 0;
      display: grid;
      grid-template-columns: minmax(0, 1.15fr) minmax(380px, 1fr);
      grid-template-rows: auto minmax(0, 1fr);
      grid-template-areas: "tabs tabs" "preview content";
    }
    .workspace.nopreview {
      grid-template-columns: minmax(0, 1fr);
      grid-template-areas: "tabs" "content";
    }
    .workspace.nopreview .content {
      width: 100%;
      max-width: 880px;
      justify-self: center;
    }
    .workspace > .preview {
      grid-area: preview;
    }
    .tabs {
      grid-area: tabs;
      display: flex;
      padding: 8px 16px 0;
      border-bottom: 1px solid var(--s-line);
      background: var(--s-bg);
    }
    .tablist {
      position: relative;
      display: flex;
      flex: 1;
      min-width: 0;
      gap: 4px;
      overflow-x: auto;
      scrollbar-width: none;
    }
    .tab:focus-visible {
      outline-offset: -3px;
    }
    .tablist::-webkit-scrollbar {
      display: none;
    }
    .tab {
      display: inline-flex;
      align-items: center;
      gap: 8px;
      flex: none;
      border: 0;
      border-radius: 10px 10px 0 0;
      background: none;
      padding: 10px 14px 12px;
      color: var(--s-mute);
      font-size: 14px;
      position: relative;
      min-height: 44px;
    }
    .tab:hover:not(:disabled) {
      color: var(--s-ink);
    }
    .tab.on {
      color: var(--s-ink);
      font-weight: 600;
    }
    .tab.on::after {
      content: "";
      position: absolute;
      left: 12px;
      right: 12px;
      bottom: 0;
      height: 3px;
      border-radius: 3px 3px 0 0;
      background: var(--s-acc);
    }
    .tab .ic {
      width: 18px;
      height: 18px;
      vertical-align: 0;
    }
    .tab .n {
      width: 22px;
      height: 22px;
      border-radius: 50%;
      display: grid;
      place-items: center;
      font-size: 12px;
      border: 1px solid var(--s-line);
    }
    .tab.on .n,
    .tab.done .n {
      background: var(--s-acc);
      border-color: var(--s-acc);
      color: var(--s-on-acc);
    }
    .tab.prevtoggle {
      margin-left: auto;
    }
    /* Moment: Schritte Wann · Was · Wie */
    .mtabs {
      display: flex;
      gap: 4px;
      margin: 12px 0 8px;
      padding: 4px;
      border-radius: 12px;
      background: color-mix(in srgb, var(--s-ink) 6%, transparent);
    }
    .mtabs button {
      flex: 1 1 0;
      min-width: 0;
      display: inline-flex;
      align-items: center;
      justify-content: center;
      gap: 6px;
      border: 0;
      border-radius: 9px;
      background: none;
      padding: 8px 6px;
      min-height: 40px;
      font-size: 14px;
      color: var(--s-mute);
      white-space: nowrap;
      overflow: hidden;
      text-overflow: ellipsis;
    }
    .mtabs button.on {
      background: var(--s-card);
      color: var(--s-ink);
      font-weight: 600;
      box-shadow: 0 1px 4px rgba(0, 0, 0, 0.18);
    }
    .mtabs .n {
      width: 20px;
      height: 20px;
      flex: none;
      border-radius: 50%;
      display: grid;
      place-items: center;
      font-size: 12px;
      border: 1px solid var(--s-line);
    }
    .mtabs button.on .n {
      background: var(--s-acc);
      border-color: var(--s-acc);
      color: var(--s-on-acc);
    }
    .event-editor h3 {
      margin: 16px 0 4px;
    }
    .mfoot {
      display: flex;
      gap: 8px;
      flex-wrap: wrap;
      margin-top: 16px;
      padding-top: 12px;
      border-top: 1px solid var(--s-line);
    }
    h2.sub {
      margin: 28px 0 8px;
      font-size: 12px;
      font-weight: 600;
      letter-spacing: 0.02em;
      color: var(--s-mute);
    }
    .origin-row {
      display: flex;
      justify-content: flex-end;
      margin-bottom: 4px;
    }
    .content .lead {
      color: var(--s-mute);
      font-size: 14px;
      margin: 0 0 16px;
    }
    .content {
      grid-area: content;
      padding: 20px 24px 64px;
      overflow: auto;
    }
    .content header {
      margin-bottom: 16px;
    }
    .row-head {
      display: flex;
      align-items: baseline;
      justify-content: space-between;
      gap: 8px;
    }
    .origin {
      font-size: 12px;
      color: var(--s-mute);
      border: 0;
      background: none;
      padding: 4px 8px;
      min-height: 28px;
    }
    .origin.own {
      color: var(--s-acc-ink);
    }
    .grid3 {
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(170px, 1fr));
      gap: 8px;
    }
    .choice {
      display: grid;
      gap: 4px;
      text-align: left;
      padding: 16px;
      border-radius: 14px;
    }
    .choice small {
      color: var(--s-mute);
      font-size: 12px;
      line-height: 1.35;
    }
    .choice.small {
      grid-template-columns: auto 1fr;
      align-items: center;
    }
    .choice.on {
      border-color: var(--s-acc);
      background: color-mix(in srgb, var(--s-acc) 12%, var(--s-card));
    }
    .pair {
      display: flex;
      gap: 16px;
      align-items: flex-start;
      flex-wrap: wrap;
    }
    .pair .qr {
      width: 132px;
      flex: none;
      background: #fff;
      border-radius: 8px;
      padding: 4px;
    }
    .pairtext {
      display: grid;
      gap: 6px;
      flex: 1;
      min-width: 220px;
    }
    .pairtext form {
      display: flex;
      gap: 8px;
      align-items: center;
    }
    .pairtext input {
      width: 7ch;
      font-size: 16px;
      padding: 4px 8px;
      letter-spacing: 0.15em;
    }
    .ipad {
      margin-top: 8px;
      padding-top: 12px;
      border-top: 1px dashed var(--s-line);
    }
    .ipad .check {
      display: flex;
      gap: 8px;
      align-items: flex-start;
      margin-top: 8px;
    }
    .ipad ol {
      margin: 8px 0 0;
      padding-left: 20px;
    }
    .ipad p {
      margin: 6px 0;
      display: flex;
      flex-wrap: wrap;
      gap: 8px;
      align-items: center;
    }
    .howto {
      margin-top: 16px;
      display: grid;
      gap: 8px;
      padding: 12px 16px;
      border-radius: 12px;
      border: 1px dashed var(--s-line);
      font-size: 14px;
    }
    .playlist {
      list-style: none;
      padding: 0;
      margin: 0;
      display: grid;
      gap: 8px;
    }
    .playlist li {
      display: grid;
      grid-template-columns: 28px minmax(0, 1fr) auto;
      gap: 8px;
      align-items: center;
      padding: 12px 12px;
      border-radius: 12px;
      border: 1px solid var(--s-line);
      background: var(--s-card);
      cursor: pointer;
    }
    .playlist.lib li {
      grid-template-columns: 28px minmax(0, 1fr) auto auto;
    }
    /* Eintrag: eine ruhige Zeile; „Wann?“, „Wie oft?“ und Dauer erst beim gewählten Eintrag */
    .rowname {
      border: 0;
      padding: 0;
      background: none;
      font-weight: 600;
      text-align: left;
      overflow-wrap: anywhere;
    }
    .opts {
      grid-column: 2 / -1;
      display: flex;
      flex-wrap: wrap;
      gap: 12px;
      cursor: default;
    }
    .opt {
      display: grid;
      gap: 4px;
      font-size: 12px;
      color: var(--s-mute);
    }
    .opt select,
    .opt input {
      min-height: 40px;
      max-width: 100%;
      font-size: 14px;
      color: var(--s-ink);
    }
    .opt.dur {
      grid-template-columns: auto auto;
      justify-content: start;
      align-items: center;
    }
    .opt.dur span {
      grid-column: 1 / -1;
    }
    .opt.dur i {
      font-style: normal;
    }
    .playlist li.on {
      border-color: var(--s-acc);
    }
    /* Einstellung suchen – links über den Schritten */
    .setsearch {
      position: relative;
    }
    .setsearch input {
      width: 100%;
      box-sizing: border-box;
      padding: 8px 10px;
      border-radius: 10px;
      border: 1px solid var(--s-line);
      background: var(--s-card);
      color: var(--s-ink);
      font: inherit;
      font-size: 14px;
    }
    .setsearch .hits {
      display: flex;
      flex-direction: column;
      gap: 2px;
      margin-top: 6px;
    }
    .setsearch .hits button {
      display: flex;
      justify-content: space-between;
      gap: 8px;
      text-align: left;
      border: 0;
      background: none;
      color: var(--s-ink);
      padding: 6px 8px;
      border-radius: 8px;
      font-size: 14px;
      cursor: pointer;
    }
    .setsearch .hits button:hover {
      background: var(--s-card);
    }
    .setsearch .hits span {
      color: var(--s-mute);
      flex: none;
    }
    .playlist .num {
      color: var(--s-mute);
      text-align: center;
      /* Griff zum Ziehen per Finger – der Bildlauf darf ihn nicht übernehmen */
      touch-action: none;
      cursor: grab;
      padding: 8px 0;
    }
    .playlist li.over {
      border-color: var(--s-acc);
      box-shadow: inset 0 0 0 1px var(--s-acc);
    }
    .users {
      margin: 0;
      max-width: 200px;
      text-align: right;
    }
    .types {
      display: block;
      margin-top: 2px;
      font-size: 12px;
      color: var(--s-mute);
      white-space: nowrap;
      overflow: hidden;
      text-overflow: ellipsis;
    }
    /* Eintrag: Mini-Raster der Seite vor dem Namen */
    .what.thumbed {
      display: flex;
      align-items: center;
      gap: 10px;
      min-width: 0;
    }
    .what.thumbed > div {
      min-width: 0;
    }
    .playlist li.on .thumb rect {
      fill: var(--s-acc);
    }
    label.dur input {
      width: 60px;
      padding: 8px 6px 8px 8px;
      text-align: right;
    }
    /* ⋯-Menü einer Zeile: schmaler als „Mehr“ */
    .menu.rowmenu {
      width: max-content;
      min-width: 190px;
      max-width: min(300px, calc(100vw - 24px));
      top: calc(100% + 4px);
      cursor: default;
    }
    .menu button:disabled {
      opacity: 0.4;
      cursor: default;
      background: none;
    }
    .menu .ic.up {
      transform: rotate(90deg);
    }
    .menu .ic.down {
      transform: rotate(-90deg);
    }
    .btns {
      display: inline-flex;
      gap: 4px;
    }
    .adder {
      display: flex;
      flex-wrap: wrap;
      gap: 8px;
      margin-top: 12px;
    }
    .themes {
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(140px, 1fr));
      gap: 8px;
    }
    .themes + .glabel,
    .seg + div > .glabel:first-child {
      margin-top: 16px;
    }
    .theme {
      padding: 0;
      overflow: hidden;
      display: grid;
      text-align: left;
    }
    .theme > .best {
      display: block;
      padding: 0 12px 10px;
      margin-top: -6px;
      color: var(--s-mute);
    }
    .theme > b {
      padding: 8px 12px;
      font-size: 12px;
      font-weight: 500;
    }
    .theme.on {
      border-color: var(--s-acc);
      box-shadow: 0 0 0 2px var(--s-acc);
    }
    .seg {
      display: inline-flex;
      border: 1px solid var(--s-line);
      border-radius: 10px;
      overflow: hidden;
    }
    .seg button {
      border: 0;
      border-radius: 0;
      padding: 8px 12px;
      font-size: 14px;
    }
    .seg button:focus-visible {
      outline-offset: -3px;
    }
    .seg button.on:focus-visible {
      outline-color: var(--s-on-acc);
    }
    .seg button.on {
      background: var(--s-acc);
      color: var(--s-on-acc);
    }
    .group {
      margin: 8px 0;
    }
    .glabel {
      display: block;
      font-size: 14px;
      font-weight: 500;
      text-transform: none;
      color: var(--s-mute);
      margin-bottom: 8px;
    }
    .moments {
      display: grid;
      gap: 8px;
    }
    .moment {
      border: 1px solid var(--s-line);
      border-radius: 14px;
      background: var(--s-card);
      padding: 12px 16px;
    }
    .moment.off {
      opacity: 0.6;
    }
    .missing {
      display: block;
      margin-top: 4px;
      font-size: 12px;
      color: var(--s-bad);
    }
    .delete-display {
      margin-top: 24px;
      display: inline-flex;
      align-items: center;
      gap: 6px;
    }
    /* Löschen leise – rot erst, wenn man darauf zeigt */
    button.danger {
      color: var(--s-mute);
    }
    button.danger:hover {
      color: var(--s-bad);
    }
    .sentence {
      display: grid;
      grid-template-columns: auto minmax(0, 1fr) auto;
      gap: 12px;
      align-items: center;
    }
    /* schmale Spalte (Vorschau daneben, Handy): Knöpfe unter den Satz */
    .moments {
      container-type: inline-size;
    }
    @container (max-width: 620px) {
      .sentence {
        grid-template-columns: auto minmax(0, 1fr);
      }
      .sentence .btns {
        grid-column: 1 / -1;
        display: flex;
        flex-wrap: wrap;
      }
    }
    .sentence .muted {
      display: block;
      margin: 2px 0 0;
      overflow-wrap: anywhere;
    }
    /* Symbol, Name mit Abzeichen, Satz in höchstens zwei Zeilen */
    .mtext {
      display: grid;
      grid-template-columns: auto minmax(0, 1fr);
      gap: 10px;
      align-items: start;
      min-width: 0;
    }
    .mic {
      display: grid;
      place-items: center;
      width: 32px;
      height: 32px;
      border-radius: 9px;
      color: var(--s-acc);
      background: color-mix(in srgb, var(--s-acc) 13%, transparent);
      font-size: 18px;
    }
    .mic .ic {
      width: 18px;
      height: 18px;
    }
    .sentence .kind {
      display: inline-block;
      margin-left: 6px;
      padding: 0 7px;
      border: 1px solid var(--s-line);
      border-radius: 999px;
      font-size: 12px;
      line-height: 18px;
      color: var(--s-mute);
      vertical-align: 1px;
      white-space: nowrap;
    }
    .sentence .said {
      display: -webkit-box;
      -webkit-box-orient: vertical;
      -webkit-line-clamp: 2;
      line-clamp: 2;
      overflow: hidden;
    }
    /* Schalter: gleich wie in den Formularen */
    .switch {
      position: relative;
      display: inline-block;
      width: 44px;
      height: 24px;
    }
    .switch input {
      position: absolute;
      inset: 0;
      width: 100%;
      height: 100%;
      margin: 0;
      opacity: 0;
      cursor: pointer;
    }
    .switch span {
      position: absolute;
      inset: 0;
      border-radius: 12px;
      background: rgba(127, 127, 127, 0.5);
      transition: background 0.2s;
      pointer-events: none;
    }
    .switch span::after {
      content: "";
      position: absolute;
      top: 3px;
      left: 3px;
      width: 18px;
      height: 18px;
      border-radius: 50%;
      background: #fff;
      transition: transform 0.2s;
    }
    .switch input:checked + span {
      background: var(--s-acc);
    }
    .switch input:checked + span::after {
      transform: translateX(20px);
    }
    details {
      border: 1px solid var(--s-line);
      border-radius: 12px;
      padding: 12px 16px;
      margin-bottom: 12px;
      background: var(--s-card);
    }
    summary {
      cursor: pointer;
      font-weight: 600;
    }
    /* Stimmungen: eine Wahl setzt mehrere Einstellungen */
    .moods {
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(150px, 1fr));
      gap: 8px;
      margin: 8px 0 12px;
    }
    .mood {
      display: grid;
      gap: 4px;
      align-content: start;
      text-align: left;
      padding: 12px 14px;
      border-radius: 12px;
      border: 1px solid var(--s-line);
      background: var(--s-card);
      cursor: pointer;
      transition:
        border-color 0.15s,
        background 0.15s;
    }
    .mood small {
      color: var(--s-mute);
      font-size: 12px;
      line-height: 1.35;
    }
    .mood.on {
      border-color: var(--s-acc);
      background: color-mix(in srgb, var(--s-acc) 14%, var(--s-card));
      box-shadow: inset 0 0 0 1px var(--s-acc);
    }
    .mood:focus-visible {
      outline: 2px solid var(--s-acc);
      outline-offset: 2px;
    }
    /* Kleine Vorschau je Bewegungs-Stimmung: drei Balken erscheinen so, wie die Stimmung Karten zeigt */
    .mood-demo {
      display: flex;
      align-items: flex-end;
      gap: 4px;
      height: 18px;
      margin-bottom: 4px;
      perspective: 120px;
    }
    .mood-demo i {
      transform-origin: bottom;
      width: 10px;
      height: 60%;
      border-radius: 2px;
      background: color-mix(in srgb, var(--s-mute) 55%, transparent);
    }
    .mood-demo i:nth-child(2) {
      height: 100%;
    }
    .mood-demo i:nth-child(3) {
      height: 78%;
    }
    .mood.on .mood-demo i {
      background: var(--s-acc);
    }
    /* läuft beim Überfahren/Fokus (wiederholt) und einmal bei der Wahl – nie bei reduzierter Bewegung */
    @media (prefers-reduced-motion: no-preference) {
      .mood.on .mood-demo i,
      .mood:hover .mood-demo i,
      .mood:focus-visible .mood-demo i {
        animation: var(--demo) var(--demo-t, 2s) var(--demo-ease, ease-out) both;
        animation-delay: calc(var(--n, 0) * var(--demo-gap, 0.12s));
      }
      .mood:hover .mood-demo i,
      .mood:focus-visible .mood-demo i {
        animation-iteration-count: infinite;
      }
      .mood-demo i:nth-child(2) {
        --n: 1;
      }
      .mood-demo i:nth-child(3) {
        --n: 2;
      }
      .m-still {
        --demo: none;
      }
      .m-calm {
        --demo: demo-calm;
      }
      .m-lively {
        --demo: demo-lively;
        --demo-t: 1.4s;
        --demo-gap: 0.06s;
      }
      .m-playful {
        --demo: demo-playful;
        --demo-t: 1.8s;
        --demo-ease: linear;
        --demo-gap: 0.1s;
      }
      .m-stage {
        --demo: demo-stage;
        --demo-t: 2.2s;
        --demo-gap: 0.14s;
      }
    }
    @keyframes demo-calm {
      0% {
        opacity: 0;
        transform: translateY(3px);
      }
      45%,
      100% {
        opacity: 1;
        transform: none;
      }
    }
    @keyframes demo-lively {
      0% {
        opacity: 0;
        transform: translateY(8px);
      }
      25%,
      100% {
        opacity: 1;
        transform: none;
      }
      30% {
        filter: brightness(1.6);
      }
      45% {
        filter: none;
      }
    }
    @keyframes demo-playful {
      0% {
        opacity: 0;
        transform: scaleY(0.2);
      }
      18% {
        opacity: 1;
        transform: scaleY(1.25);
      }
      28% {
        transform: scaleY(0.9);
      }
      36%,
      100% {
        transform: none;
      }
    }
    @keyframes demo-stage {
      0% {
        opacity: 0;
        transform: translateZ(-80px) rotateX(25deg);
        filter: blur(2px);
      }
      40%,
      100% {
        opacity: 1;
        transform: none;
        filter: none;
      }
    }
    /* Zugeklappte Gruppe: Titel links, was eingestellt ist rechts daneben */
    .mood-extra {
      display: flex;
      align-items: flex-start;
      gap: 10px;
      margin: 12px 0 4px;
      cursor: pointer;
    }
    .mood-extra input {
      margin-top: 3px;
    }
    .mood-extra small {
      display: block;
      color: var(--secondary-text-color);
      margin-top: 2px;
    }
    div + details {
      margin-top: 14px;
    }
    details.more-themes > summary {
      cursor: pointer;
      color: var(--primary-color);
      font-weight: 500;
    }
    details.fold {
      padding: 0;
    }
    details.fold > summary {
      display: grid;
      grid-template-columns: auto 1fr;
      column-gap: 10px;
      row-gap: 2px;
      align-items: baseline;
      padding: 12px 16px;
      list-style: none;
    }
    details.fold > summary::-webkit-details-marker {
      display: none;
    }
    details.fold > summary::before {
      content: "▸";
      color: var(--s-mute);
      transition: transform 0.15s;
    }
    details.fold[open] > summary::before {
      transform: rotate(90deg);
    }
    details.fold > summary b {
      flex: none;
    }
    /* was eingestellt ist: unter dem Titel, höchstens zwei Zeilen */
    details.fold > summary span {
      grid-column: 2;
      min-width: 0;
      color: var(--s-mute);
      font-weight: 400;
      font-size: 14px;
      line-height: 1.35;
      display: -webkit-box;
      -webkit-line-clamp: 2;
      -webkit-box-orient: vertical;
      overflow: hidden;
    }
    details.fold > summary span:empty {
      display: none;
    }
    .look-ai {
      margin: 8px 0 12px;
    }
    .look-card {
      display: flex;
      gap: 12px;
      align-items: center;
      margin-top: 8px;
      padding: 10px 12px;
      border: 1px solid var(--divider-color, rgba(127, 127, 127, 0.25));
      border-radius: 12px;
    }
    .look-card > div {
      flex: 1;
    }
    .look-card small {
      display: block;
      opacity: 0.7;
    }
    .look-card .sw {
      width: 28px;
      height: 28px;
      border-radius: 50%;
      flex: none;
    }
    .motion-list {
      display: grid;
      gap: 4px;
      margin-top: 12px;
    }
    .motion-item {
      border-top: 1px solid var(--divider-color, rgba(127, 127, 127, 0.2));
      padding-top: 8px;
    }
    .fold-body {
      padding: 0 16px 12px;
    }
    .event-editor h3 {
      margin: 16px 0 0;
      font-size: 14px;
    }
    .wiz {
      position: sticky;
      /* gleicht den Innenabstand von .content aus – sonst liefe darunter noch Inhalt durch */
      bottom: -64px;
      display: flex;
      gap: 8px;
      z-index: 4;
      padding: 12px 24px;
      margin: 24px -24px -64px;
      border-top: 1px solid var(--s-line);
      background: var(--s-bg);
    }
    .preview {
      border-right: 1px solid var(--s-line);
      background: color-mix(in srgb, var(--s-ink) 3%, var(--s-bg));
      justify-content: center;
      padding: 16px;
      display: flex;
      flex-direction: column;
      gap: 12px;
      overflow: auto;
    }
    .screen {
      position: relative;
      aspect-ratio: 16 / 10;
      border-radius: 14px;
      overflow: hidden;
      background: #000;
      box-shadow: 0 12px 40px rgba(0, 0, 0, 0.35);
      border: 6px solid #111;
      flex: none;
    }
    .dev {
      position: absolute;
      top: 0;
      left: 0;
      transform-origin: 0 0;
    }
    .side {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 12px;
      align-items: end;
    }
    .side figure {
      margin: 0;
      display: grid;
      gap: 4px;
    }
    .side .screen {
      border-width: 3px;
      border-radius: 8px;
    }
    .side figcaption {
      font-size: 12px;
      color: var(--s-muted, inherit);
      text-align: center;
    }
    .screen.portrait {
      aspect-ratio: 10 / 16;
      max-height: 70vh;
      align-self: center;
    }
    .controls {
      display: grid;
      gap: 8px;
    }
    .controls .seg {
      justify-self: start;
    }
    .pager {
      display: flex;
      align-items: center;
      gap: 8px;
      font-size: 14px;
    }
    /* Blättern gehört zum Namen, Abspielen steht für sich */
    .pager > :last-child {
      margin-left: auto;
    }
    .hint {
      font-size: 12px;
      color: var(--s-mute);
      margin: 0;
    }
    .loading {
      padding: 40px;
    }
    @media (max-width: 1000px) {
      /* Handy und schmales Tablet: eine Spalte – Reiter oben fest, Vorschau kompakt darunter, dann die Einstellungen */
      .bar {
        gap: 4px;
        padding: 6px 8px;
      }
      .bar .brand,
      .bar .hl,
      .bar .hist.undo,
      .bar .hist.redo {
        display: none;
      }
      .menu button[class].phone {
        display: grid;
      }
      .tabs,
      .preview,
      .content {
        flex: none;
      }
      .sentence .btns button {
        min-height: 40px;
      }
      .bar .switcher {
        flex: 1 1 auto;
        min-width: 0;
        max-width: none;
      }
      .bar .spacer {
        display: none;
      }
      .workspace,
      .workspace.nopreview {
        display: flex;
        flex-direction: column;
        overflow: auto;
      }
      .tabs {
        position: sticky;
        top: 0;
        z-index: 6;
        padding: 0 8px;
      }
      /* Reiter wie eine App-Leiste: Symbol über dem Wort, alle vier passen nebeneinander */
      .tab {
        flex: 1 1 0;
        flex-direction: column;
        gap: 2px;
        padding: 8px 6px 10px;
        font-size: 12px;
        min-width: max-content;
        white-space: nowrap;
      }
      .tab .ic {
        width: 22px;
        height: 22px;
      }
      .tab.prevtoggle {
        flex: 0 0 44px;
      }
      .content,
      .preview {
        overflow: visible;
      }
      .content {
        padding: 16px 14px 96px;
      }
      .wiz {
        bottom: 0;
        padding: 12px 14px;
        margin: 24px -14px -96px;
      }
      .preview {
        position: sticky;
        top: 45px;
        z-index: 5;
        border-right: 0;
        border-bottom: 1px solid var(--s-line);
        background: var(--s-bg);
        padding: 8px 12px;
        /* Knöpfe neben dem Bild statt darunter: mehr Platz für die Einstellungen */
        display: grid;
        grid-template: 1fr 1fr auto / 44px minmax(0, 1fr) 44px;
        gap: 4px 8px;
      }
      .preview > :first-child {
        grid-area: 1 / 2 / 3 / 3;
        justify-self: center;
      }
      .preview .controls,
      .preview .pager {
        display: contents;
      }
      .preview .pager > :nth-child(1) {
        grid-area: 1 / 1 / 3 / 2;
        place-self: center;
      }
      .preview .pager > :nth-child(2) {
        grid-area: 3 / 2 / 4 / 3;
        align-self: center;
        text-align: center;
        font-size: 12px;
      }
      .preview .pager > :nth-child(3) {
        grid-area: 1 / 3 / 3 / 4;
        place-self: center;
      }
      .preview .pager > :nth-child(4) {
        grid-area: 3 / 3 / 4 / 4;
        margin: 0;
        place-self: center;
      }
      .preview .screen {
        height: min(20vh, 190px);
        width: auto;
        max-width: 100%;
        align-self: center;
        border-width: 4px;
      }
      .preview .hint,
      .preview > label.inline,
      .preview .controls .seg,
      .preview .controls > label {
        display: none;
      }
      /* Eintrag in zwei Zeilen: Name und „Wann?“, darunter Dauer und Knöpfe */
      .playlist li {
        display: flex;
        flex-wrap: wrap;
      }
      .playlist li .what {
        flex: 1 1 50%;
        min-width: 0;
      }
      .playlist li .cond {
        flex-basis: 100%;
      }
      .allcard {
        grid-template-columns: auto 1fr;
      }
      .allcard .chips {
        grid-column: 1 / -1;
      }
    }
    /* Meldung oben rechts unter der Leiste, bei „Speichern“ – verdeckt weder Knöpfe noch Reiter */
    .note {
      position: fixed;
      z-index: 35;
      top: 116px;
      right: 16px;
      display: flex;
      align-items: center;
      gap: 10px;
      width: max-content;
      max-width: min(460px, calc(100vw - 32px));
      font-size: 14px;
      padding: 8px 8px 8px 14px;
      border-radius: 12px;
      background: var(--s-card);
      border: 1px solid var(--s-line);
      box-shadow: 0 10px 28px rgba(0, 0, 0, 0.28);
      animation: note-in 0.2s ease-out;
    }
    .note > .ic {
      flex: none;
      color: var(--s-ok);
    }
    .note.error > .ic {
      color: var(--s-bad);
    }
    .note button {
      border: 0;
      background: none;
      min-width: 32px;
      min-height: 32px;
    }
    @keyframes note-in {
      from {
        opacity: 0;
        transform: translateY(-6px);
      }
    }
    @media (prefers-reduced-motion: reduce) {
      .note {
        animation: none;
      }
    }
    .rel {
      position: relative;
    }
    /* Zustandspunkt in der Kopfleiste */
    .health {
      display: inline-flex;
      align-items: center;
      gap: 8px;
      white-space: nowrap;
      border-color: transparent;
      padding: 6px 10px;
      font-size: 14px;
    }
    .health .dot {
      width: 10px;
      height: 10px;
      border-radius: 50%;
      flex: none;
      background: var(--s-ok);
      box-shadow: 0 0 0 3px color-mix(in srgb, var(--s-ok) 22%, transparent);
    }
    .health.warn .dot {
      background: var(--s-warn);
      box-shadow: 0 0 0 3px color-mix(in srgb, var(--s-warn) 22%, transparent);
    }
    .health.bad .dot {
      background: var(--s-bad);
      box-shadow: 0 0 0 3px color-mix(in srgb, var(--s-bad) 22%, transparent);
    }
    .health.on {
      background: var(--s-card);
      border-color: var(--s-line);
    }
    /* Rückgängig und Wiederholen: am Handy im Menü statt in der Leiste */
    .menu button.phone {
      display: none;
    }
    /* Menü „Mehr“ */
    .menu {
      position: absolute;
      z-index: 30;
      top: calc(100% + 8px);
      right: 0;
      width: min(320px, calc(100vw - 24px));
      padding: 6px;
      border-radius: 14px;
      background: var(--s-card);
      border: 1px solid var(--s-line);
      box-shadow: 0 18px 50px rgba(0, 0, 0, 0.35);
      display: grid;
      gap: 2px;
    }
    .menu button {
      display: grid;
      grid-template-columns: 20px 1fr;
      column-gap: 12px;
      align-items: center;
      text-align: left;
      border: 0;
      background: none;
      padding: 10px 12px;
      border-radius: 10px;
      min-height: 44px;
    }
    .menu button:hover {
      background: color-mix(in srgb, var(--s-ink) 7%, transparent);
    }
    .menu button .ic {
      width: 20px;
      height: 20px;
      vertical-align: 0;
    }
    .menu button small {
      grid-column: 2;
      color: var(--s-mute);
      font-size: 12px;
    }
    /* Einstellung suchen (⌘K) */
    .scrim {
      position: fixed;
      inset: 0;
      z-index: 40;
      background: rgba(0, 0, 0, 0.45);
      display: flex;
      justify-content: center;
      align-items: flex-start;
      padding: 12vh 12px 12px;
    }
    .searchbox {
      width: min(560px, 100%);
      padding: 12px;
      border-radius: 16px;
      background: var(--s-card);
      border: 1px solid var(--s-line);
      box-shadow: 0 24px 70px rgba(0, 0, 0, 0.45);
    }
    .searchbox .setsearch input {
      font-size: 17px;
      padding: 12px 14px;
      border: 0;
      background: transparent;
    }
    .searchbox .hits {
      border-top: 1px solid var(--s-line);
      padding-top: 6px;
    }
    .searchbox .hits button {
      min-height: 44px;
      align-items: center;
      font-size: 14px;
    }
    /* Geräte unter einer Display-Karte */
    .devices {
      list-style: none;
      margin: 0;
      padding: 8px 16px 12px;
      display: grid;
      gap: 4px;
      font-size: 12px;
    }
    .devices li {
      display: flex;
      gap: 8px;
      align-items: center;
      min-width: 0;
    }
    .devices .muted {
      overflow: hidden;
      text-overflow: ellipsis;
      white-space: nowrap;
    }
    .devices .dot {
      width: 8px;
      height: 8px;
      border-radius: 50%;
      flex: none;
      background: var(--s-mute);
    }
    .devices .dot.on {
      background: var(--s-ok);
    }
    /* Eigene Stile, YAML */
    .presets {
      display: grid;
      gap: 8px;
      margin-bottom: 8px;
    }
    .preset,
    .preset-new {
      display: flex;
      gap: 8px;
      align-items: center;
    }
    .preset span {
      flex: 1;
    }
    .preset.on b {
      color: var(--s-accent, currentColor);
    }
    .preset .swatch {
      width: 14px;
      height: 14px;
      border-radius: 50%;
      flex: none;
      background: var(--s-line, #8884);
      box-shadow: inset 0 0 0 1px #0002;
    }
    .preset-new input[type="color"] {
      flex: none;
      width: 38px;
      height: 30px;
      padding: 0;
      border: none;
      background: none;
    }
    .preset-new .small {
      flex: 1;
    }
    .preset-new input {
      flex: 1;
    }
    textarea.code {
      width: 100%;
      font: 12.5px/1.5 ui-monospace, Menlo, monospace;
      color: var(--s-ink);
      background: color-mix(in srgb, var(--s-ink) 5%, transparent);
      border: 1px solid var(--s-line);
      border-radius: 10px;
      padding: 12px 12px;
    }
    textarea.code.yaml {
      min-height: 55vh;
    }
    .actions {
      display: flex;
      flex-wrap: wrap;
      gap: 8px;
    }
    /* „Was läuft wann?“ – ein Band je Seite über 24 Stunden */
    .day {
      display: grid;
      grid-template-columns: minmax(60px, max-content) minmax(0, 1fr);
      gap: 6px 10px;
      align-items: center;
      font-size: 12px;
    }
    .day span {
      overflow: hidden;
      text-overflow: ellipsis;
      white-space: nowrap;
      max-width: 140px;
    }
    .day .track {
      position: relative;
      height: 12px;
      border-radius: 6px;
      background: var(--s-line);
    }
    .day .track i {
      position: absolute;
      top: 0;
      bottom: 0;
      border-radius: 6px;
      background: var(--s-acc);
    }
    .day .track i.if {
      background: repeating-linear-gradient(90deg, var(--s-acc) 0 6px, transparent 6px 10px);
    }
    .day .track b {
      position: absolute;
      top: -3px;
      bottom: -3px;
      width: 2px;
      background: var(--s-ink, currentColor);
    }
    .day .hours {
      display: flex;
      justify-content: space-between;
      color: var(--s-mute);
    }
    /* Wiedergabeliste: eigene Bedingung unter dem Eintrag */
    .playlist li .cond {
      grid-column: 1 / -1;
      cursor: default;
    }
    /* Regeln eines Eintrags als kleine Zeile unter dem Namen – antippen öffnet sie */
    .rules-sum {
      display: block;
      margin-top: 3px;
      padding: 0;
      border: 0;
      background: none;
      color: var(--s-acc-ink);
      font: inherit;
      font-size: 12px;
      text-align: left;
      cursor: pointer;
    }
    /* Feste Uhrzeiten: Feld unter dem Eintrag */
    .playlist li .cond.at {
      display: grid;
      grid-template-columns: auto minmax(0, 1fr);
      align-items: center;
      gap: 4px 10px;
      padding-left: 36px;
    }
    .playlist li .cond.at .hint {
      grid-column: 2;
    }
    /* Seiteneditor im Studio */
    .pageview {
      flex: 1;
      min-height: 0;
      overflow: auto;
      padding: 12px 16px 40px;
    }
    .pagehead {
      display: flex;
      align-items: center;
      gap: 16px;
      margin-bottom: 12px;
    }
  `];F("ambiframe-studio",$t);export{$t as AmbiframeStudio,je as RECOMMENDED,Dd as dayBands,zs as dropIndex,Ns as needsTrigger,Ld as parseTimes,Bd as removeDisplay,Ts as rulesText,en as themeGroups};
