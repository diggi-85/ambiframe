import{$ as j,B as dt,C as Hn,D as Gn,E as ye,J as Vn,K as ct,N as z,P as pt,U as ut,V as Un,W as ce,X as ke,Y as jn,Z as P,a as Wn,aa as De,ba as Gt,ca as ht,d as Bn,da as ze,ea as mt,fa as gt,h as rt,i as l,j as C,k as p,n as y,o as D,p as lt,q as A,r as Ce,u as T,v as Kn,w as ot,x as be}from"./chunk-MXNLHFFI.js";import{b as Rn,c as Y}from"./chunk-5BEVYMCJ.js";var E=Symbol("NOT_RESOLVED");function W(e,i){return{tagName:e,nodeKind:"scalar",implicit:i.implicit??!1,matchByTagPrefix:i.matchByTagPrefix??!1,implicitFirstChars:i.implicitFirstChars??null,resolve:i.resolve,identify:i.identify,represent:i.represent??(t=>String(t)),representTagName:i.representTagName??(()=>e)}}function on(e,i){let t=i.finalize===void 0;return{tagName:e,nodeKind:"sequence",implicit:!1,matchByTagPrefix:i.matchByTagPrefix??!1,create:i.create,addItem:i.addItem,finalize:i.finalize??(n=>n),carrierIsResult:t,identify:i.identify,represent:i.represent??(n=>n),representTagName:i.representTagName??(()=>e)}}function wt(e,i){let t=i.finalize===void 0;return{tagName:e,nodeKind:"mapping",implicit:!1,matchByTagPrefix:i.matchByTagPrefix??!1,create:i.create,addPair:i.addPair,has:i.has,keys:i.keys,get:i.get,finalize:i.finalize??(n=>n),carrierIsResult:t,identify:i.identify,represent:i.represent??(n=>n),representTagName:i.representTagName??(()=>e)}}var Fa=W("tag:yaml.org,2002:str",{resolve:e=>e,identify:e=>typeof e=="string"}),Pa=["","~","null","Null","NULL"],Ma=W("tag:yaml.org,2002:null",{implicit:!0,implicitFirstChars:["","~","n","N"],resolve:e=>Pa.indexOf(e)!==-1?null:E,identify:e=>e===null,represent:()=>"null"}),Ra=W("tag:yaml.org,2002:null",{implicit:!0,implicitFirstChars:["n"],resolve:(e,i)=>e==="null"||i&&e===""?null:E,identify:e=>e===null,represent:()=>"null"}),Wa=["","~","null","Null","NULL"],Ba=W("tag:yaml.org,2002:null",{implicit:!0,implicitFirstChars:["","~","n","N"],resolve:e=>Wa.indexOf(e)!==-1?null:E,identify:e=>e===null,represent:()=>"null"}),Ka=["true","True","TRUE"],Ha=["false","False","FALSE"],Ga=W("tag:yaml.org,2002:bool",{implicit:!0,implicitFirstChars:["t","T","f","F"],resolve:e=>Ka.indexOf(e)!==-1?!0:Ha.indexOf(e)!==-1?!1:E,identify:e=>Object.prototype.toString.call(e)==="[object Boolean]",represent:e=>e?"true":"false"}),Va=["true"],Ua=["false"],ja=W("tag:yaml.org,2002:bool",{implicit:!0,implicitFirstChars:["t","f"],resolve:e=>Va.indexOf(e)!==-1?!0:Ua.indexOf(e)!==-1?!1:E,identify:e=>Object.prototype.toString.call(e)==="[object Boolean]",represent:e=>e?"true":"false"}),Za=["true","True","TRUE","y","Y","yes","Yes","YES","on","On","ON"],qa=["false","False","FALSE","n","N","no","No","NO","off","Off","OFF"],Ya=W("tag:yaml.org,2002:bool",{implicit:!0,implicitFirstChars:["y","Y","n","N","t","T","f","F","o","O"],resolve:e=>Za.indexOf(e)!==-1?!0:qa.indexOf(e)!==-1?!1:E,identify:e=>Object.prototype.toString.call(e)==="[object Boolean]",represent:e=>e?"true":"false"}),Qa=new RegExp("^(?:0o[0-7]+|0x[0-9a-fA-F]+|[-+]?[0-9]+)$"),Ja=new RegExp("^(?:[-+]?0b[0-1]+|[-+]?0o[0-7]+|[-+]?0x[0-9a-fA-F]+|[-+]?[0-9]+)$");function Xa(e){let i=e,t=1;return(i[0]==="-"||i[0]==="+")&&(i[0]==="-"&&(t=-1),i=i.slice(1)),i.startsWith("0b")?t*parseInt(i.slice(2),2):i.startsWith("0o")?t*parseInt(i.slice(2),8):i.startsWith("0x")?t*parseInt(i.slice(2),16):t*parseInt(i,10)}function es(e,i){if(i){if(!Ja.test(e))return E}else if(!Qa.test(e))return E;let t=Xa(e);return Number.isFinite(t)?t:E}var ci=W("tag:yaml.org,2002:int",{implicit:!0,implicitFirstChars:["-","+",..."0123456789"],resolve:es,identify:e=>Number.isInteger(e)&&!Object.is(e,-0)&&e.toString(10).indexOf("e")<0,represent:e=>e.toString(10)}),ts=new RegExp("^-?(?:0|[1-9][0-9]*)$"),ns=new RegExp("^(?:[-+]?0b[0-1]+|[-+]?0o[0-7]+|[-+]?0x[0-9a-fA-F]+|[-+]?[0-9]+)$");function is(e){let i=e,t=1;return(i[0]==="-"||i[0]==="+")&&(i[0]==="-"&&(t=-1),i=i.slice(1)),i.startsWith("0b")?t*parseInt(i.slice(2),2):i.startsWith("0o")?t*parseInt(i.slice(2),8):i.startsWith("0x")?t*parseInt(i.slice(2),16):t*parseInt(i,10)}function as(e,i){if(i){if(!ns.test(e))return E}else if(!ts.test(e))return E;let t=is(e);return Number.isFinite(t)?t:E}var ss=W("tag:yaml.org,2002:int",{implicit:!0,implicitFirstChars:["-",..."0123456789"],resolve:as,identify:e=>Number.isInteger(e)&&!Object.is(e,-0)&&e.toString(10).indexOf("e")<0,represent:e=>e.toString(10)}),rs=new RegExp("^(?:[-+]?0b[0-1_]+|[-+]?0[0-7_]+|[-+]?0x[0-9a-fA-F_]+|[-+]?[0-9][0-9_]*(?::[0-5]?[0-9])+|[-+]?(?:0|[1-9][0-9_]*))$");function ls(e){let i=e.replace(/_/g,""),t=1;if((i[0]==="-"||i[0]==="+")&&(i[0]==="-"&&(t=-1),i=i.slice(1)),i.startsWith("0b"))return t*parseInt(i.slice(2),2);if(i.startsWith("0x"))return t*parseInt(i.slice(2),16);if(i.includes(":")){let n=0;for(let a of i.split(":"))n=n*60+Number(a);return t*n}return i!=="0"&&i[0]==="0"?t*parseInt(i,8):t*parseInt(i,10)}function os(e){if(!rs.test(e))return E;let i=ls(e);return Number.isFinite(i)?i:E}var Qt=W("tag:yaml.org,2002:int",{implicit:!0,implicitFirstChars:["-","+",..."0123456789"],resolve:os,identify:e=>Number.isInteger(e)&&!Object.is(e,-0)&&e.toString(10).indexOf("e")<0,represent:e=>e.toString(10)}),ds=new RegExp("^(?:[-+]?[0-9]+(?:\\.[0-9]*)?(?:[eE][-+]?[0-9]+)?|[-+]?\\.[0-9]+(?:[eE][-+]?[0-9]+)?|[-+]?\\.(?:inf|Inf|INF)|\\.(?:nan|NaN|NAN))$"),cs=new RegExp("^(?:[-+]?\\.(?:inf|Inf|INF)|\\.(?:nan|NaN|NAN))$");function ps(e){if(!ds.test(e))return E;let i=e.toLowerCase(),t=i[0]==="-"?-1:1;if("+-".includes(i[0])&&(i=i.slice(1)),i===".inf")return t===1?Number.POSITIVE_INFINITY:Number.NEGATIVE_INFINITY;if(i===".nan")return NaN;let n=t*parseFloat(i);return Number.isFinite(n)||cs.test(e)?n:E}function us(e){if(isNaN(e))return".nan";if(e===Number.POSITIVE_INFINITY)return".inf";if(e===Number.NEGATIVE_INFINITY)return"-.inf";if(Object.is(e,-0))return"-0.0";let i=e.toString(10);return/^[-+]?[0-9]+e/.test(i)?i.replace("e",".e"):i}var pi=W("tag:yaml.org,2002:float",{implicit:!0,implicitFirstChars:["-","+",".",..."0123456789"],resolve:ps,identify:e=>typeof e=="number"&&(!Number.isInteger(e)||Object.is(e,-0)||e.toString(10).indexOf("e")>=0),represent:us}),hs=new RegExp("^-?(?:0|[1-9][0-9]*)(?:\\.[0-9]*)?(?:[eE][-+]?[0-9]+)?$"),ms=new RegExp("^(?:[-+]?[0-9]+(?:\\.[0-9]*)?(?:[eE][-+]?[0-9]+)?|[-+]?\\.[0-9]+(?:[eE][-+]?[0-9]+)?|[-+]?\\.(?:inf|Inf|INF)|\\.(?:nan|NaN|NAN))$");function gs(e,i){if(i){if(!ms.test(e))return E;let n=e.toLowerCase(),a=n[0]==="-"?-1:1;if("+-".includes(n[0])&&(n=n.slice(1)),n===".inf")return a===1?Number.POSITIVE_INFINITY:Number.NEGATIVE_INFINITY;if(n===".nan")return NaN;let s=a*parseFloat(n);return Number.isFinite(s)?s:E}if(!hs.test(e))return E;let t=Number(e);return Number.isFinite(t)?t:E}function fs(e){if(isNaN(e))return".nan";if(e===Number.POSITIVE_INFINITY)return".inf";if(e===Number.NEGATIVE_INFINITY)return"-.inf";if(Object.is(e,-0))return"-0.0";let i=e.toString(10);return/^[-+]?[0-9]+e/.test(i)?i.replace("e",".e"):i}var bs=W("tag:yaml.org,2002:float",{implicit:!0,implicitFirstChars:["-",..."0123456789"],resolve:gs,identify:e=>typeof e=="number"&&(!Number.isInteger(e)||Object.is(e,-0)||e.toString(10).indexOf("e")>=0),represent:fs}),ys=new RegExp("^(?:[-+]?(?:(?:[0-9][0-9_]*)?\\.[0-9_]*)(?:[eE][-+][0-9]+)?|[-+]?[0-9][0-9_]*(?::[0-5]?[0-9])+\\.[0-9_]*|[-+]?\\.(?:inf|Inf|INF)|\\.(?:nan|NaN|NAN))$"),ks=new RegExp("^(?:[-+]?\\.(?:inf|Inf|INF)|\\.(?:nan|NaN|NAN))$");function vs(e){if(!ys.test(e))return E;let i=e.toLowerCase().replace(/_/g,""),t=i[0]==="-"?-1:1;if("+-".includes(i[0])&&(i=i.slice(1)),i===".inf")return t===1?Number.POSITIVE_INFINITY:Number.NEGATIVE_INFINITY;if(i===".nan")return NaN;let n=0;if(i.includes(":")){for(let a of i.split(":"))n=n*60+Number(a);n*=t}else n=t*parseFloat(i);return Number.isFinite(n)||ks.test(e)?n:E}function ws(e){if(isNaN(e))return".nan";if(e===Number.POSITIVE_INFINITY)return".inf";if(e===Number.NEGATIVE_INFINITY)return"-.inf";if(Object.is(e,-0))return"-0.0";let i=e.toString(10);return/^[-+]?[0-9]+e/.test(i)?i.replace("e",".e"):i}var Jt=W("tag:yaml.org,2002:float",{implicit:!0,implicitFirstChars:["-","+",".",..."0123456789"],resolve:vs,identify:e=>typeof e=="number"&&(!Number.isInteger(e)||Object.is(e,-0)||e.toString(10).indexOf("e")>=0),represent:ws}),xs=W("tag:yaml.org,2002:merge",{implicit:!0,implicitFirstChars:["<"],resolve:(e,i)=>e==="<<"||i&&e===""?"<<":E,identify:()=>!1}),$s=/^[A-Za-z0-9+/]*={0,2}$/;function Ss(e){let i=e.replace(/\s/g,"");if(i.length%4!==0||!$s.test(i))return E;let t=atob(i),n=new Uint8Array(t.length);for(let a=0;a<t.length;a++)n[a]=t.charCodeAt(a);return n}function Es(e){let i="";for(let t=0;t<e.length;t++)i+=String.fromCharCode(e[t]);return btoa(i)}var _s=W("tag:yaml.org,2002:binary",{resolve:Ss,identify:e=>Object.prototype.toString.call(e)==="[object Uint8Array]",represent:Es}),As=new RegExp("^([0-9][0-9][0-9][0-9])-([0-9][0-9])-([0-9][0-9])$"),Ts=new RegExp("^([0-9][0-9][0-9][0-9])-([0-9][0-9]?)-([0-9][0-9]?)(?:[Tt]|[ \\t]+)([0-9][0-9]?):([0-9][0-9]):([0-9][0-9])(?:\\.([0-9]*))?(?:[ \\t]*(Z|([-+])([0-9][0-9]?)(?::([0-9][0-9]))?))?$");function Zn(e,i,t,n=0,a=0,s=0,r=0){let o=new Date(Date.UTC(e,i,t,n,a,s,r));return o.setUTCFullYear(e,i,t),o}function Ls(e){let i=As.exec(e);if(i===null&&(i=Ts.exec(e)),i===null)return E;let t=+i[1],n=+i[2]-1,a=+i[3];if(!i[4]){let u=Zn(t,n,a);return u.getUTCFullYear()!==t||u.getUTCMonth()!==n||u.getUTCDate()!==a?E:u}let s=+i[4],r=+i[5],o=+i[6],d=0;if(s>23||r>59||o>59)return E;if(i[7]){let u=i[7].slice(0,3);for(;u.length<3;)u+="0";d=+u}let c=Zn(t,n,a,s,r,o,d);if(c.getUTCFullYear()!==t||c.getUTCMonth()!==n||c.getUTCDate()!==a)return E;if(i[9]){let u=+i[10],f=+(i[11]||0);if(u>23||f>59)return E;let h=(u*60+f)*6e4;c.setTime(c.getTime()-(i[9]==="-"?-h:h))}return c}var Is=W("tag:yaml.org,2002:timestamp",{implicit:!0,implicitFirstChars:[..."0123456789"],resolve:Ls,identify:e=>e instanceof Date,represent:e=>e.toISOString()}),Ns=on("tag:yaml.org,2002:seq",{create:()=>[],addItem:(e,i)=>{e.push(i)},identify:Array.isArray});function xt(e){if(e===null||typeof e!="object"||Array.isArray(e))return!1;let i=Object.getPrototypeOf(e);return i===null||i===Object.prototype}function Xt(e,i){let t={};for(let n of i)e[n]!==void 0&&(t[n]=e[n]);return t}var Cs=on("tag:yaml.org,2002:omap",{create:()=>({list:[],seen:new Set}),addItem:(e,i)=>{let t;if(i instanceof Map){if(i.size!==1)return"cannot resolve an ordered map item";t=i.keys().next().value}else if(xt(i)){let n=Object.keys(i);if(n.length!==1)return"cannot resolve an ordered map item";t=n[0]}else return"cannot resolve an ordered map item";return e.seen.has(t)?"duplicate key in ordered map":(e.seen.add(t),e.list.push(i),"")},finalize:e=>e.list,identify:()=>!1}),Ds=on("tag:yaml.org,2002:pairs",{create:()=>[],addItem:(e,i)=>{if(i instanceof Map)return i.size!==1?"cannot resolve a pairs item":(e.push(i.entries().next().value),"");if(Object.prototype.toString.call(i)!=="[object Object]")return"cannot resolve a pairs item";let t=i,n=Object.keys(t);return n.length!==1?"cannot resolve a pairs item":(e.push([n[0],t[n[0]]]),"")},identify:()=>!1}),zs=wt("tag:yaml.org,2002:map",{create:()=>({}),identify:xt,represent:e=>{let i=new Map;for(let t of Object.keys(e))i.set(t,e[t]);return i},addPair:(e,i,t)=>{if(i!==null&&typeof i=="object")return"object-based map does not support complex keys";let n=String(i);return n==="__proto__"?Object.defineProperty(e,n,{value:t,enumerable:!0,configurable:!0,writable:!0}):e[n]=t,""},has:(e,i)=>i!==null&&typeof i=="object"?!1:Object.prototype.hasOwnProperty.call(e,String(i)),keys:e=>Object.keys(e),get:(e,i)=>{let t=String(i);return Object.prototype.hasOwnProperty.call(e,t)?e[t]:null}}),Os=wt("tag:yaml.org,2002:set",{create:()=>new Set,identify:e=>e instanceof Set,represent:e=>{let i=new Map;for(let t of e)i.set(t,null);return i},addPair:(e,i,t)=>t!==null?"cannot resolve a set item":(e.add(i),""),has:(e,i)=>e.has(i),keys:e=>e.keys(),get:()=>null});function Fs(){return{scalar:Object.create(null),sequence:Object.create(null),mapping:Object.create(null)}}function Ps(){return{scalar:[],sequence:[],mapping:[]}}function Ms(e){let i=[];for(let t of e){let n=i.length;for(let a=0;a<i.length;a++){let s=i[a];if(s.nodeKind===t.nodeKind&&s.tagName===t.tagName&&s.matchByTagPrefix===t.matchByTagPrefix){n=a;break}}i[n]=t}return i}var $t=class ui{constructor(i){Y(this,"tags");Y(this,"implicitScalarTags");Y(this,"implicitScalarByFirstChar");Y(this,"implicitScalarAnyFirstChar");Y(this,"defaultScalarTag");Y(this,"defaultSequenceTag");Y(this,"defaultMappingTag");Y(this,"exact");Y(this,"prefix");let t=Ms(i),n=[],a=Fs(),s=Ps();for(let u of t){if(u.nodeKind==="scalar"&&u.implicit){if(u.matchByTagPrefix)throw new Error("Implicit scalar tags cannot match by tag prefix");n.push(u)}switch(u.nodeKind){case"scalar":u.matchByTagPrefix?s.scalar.push(u):a.scalar[u.tagName]=u;break;case"sequence":u.matchByTagPrefix?s.sequence.push(u):a.sequence[u.tagName]=u;break;case"mapping":u.matchByTagPrefix?s.mapping.push(u):a.mapping[u.tagName]=u;break}}let r=n.filter(u=>u.implicitFirstChars===null),o=new Set;for(let u of n)if(u.implicitFirstChars!==null)for(let f of u.implicitFirstChars)o.add(f);let d=new Map;for(let u of o)d.set(u,n.filter(f=>f.implicitFirstChars===null||f.implicitFirstChars.indexOf(u)!==-1));let c=a.scalar["tag:yaml.org,2002:str"];if(!c)throw new Error("schema does not define the default scalar tag (tag:yaml.org,2002:str)");this.tags=t,this.implicitScalarTags=n,this.implicitScalarByFirstChar=d,this.implicitScalarAnyFirstChar=r,this.defaultScalarTag=c,this.defaultSequenceTag=a.sequence["tag:yaml.org,2002:seq"],this.defaultMappingTag=a.mapping["tag:yaml.org,2002:map"],this.exact=a,this.prefix=s}lookupScalarTag(i){let t=this.exact.scalar[i];if(t)return t;for(let n of this.prefix.scalar)if(i.startsWith(n.tagName))return n}lookupSequenceTag(i){let t=this.exact.sequence[i];if(t)return t;for(let n of this.prefix.sequence)if(i.startsWith(n.tagName))return n}lookupMappingTag(i){let t=this.exact.mapping[i];if(t)return t;for(let n of this.prefix.mapping)if(i.startsWith(n.tagName))return n}resolveImplicitScalarTag(i){let t=this.implicitScalarByFirstChar.get(i.charAt(0))??this.implicitScalarAnyFirstChar;for(let a of t){let s=a.resolve(i,!1,a.tagName);if(s!==E)return{value:s,tag:a}}let n=this.defaultScalarTag;return{value:n.resolve(i,!1,n.tagName),tag:n}}withTags(...i){let t=[];for(let n of i)t=t.concat(n);return new ui([...this.tags,...t])}},dn=new $t([Fa,Ns,zs]),Ao=new $t([...dn.tags,Ra,ja,ss,bs]),Rs=new $t([...dn.tags,Ma,Ga,ci,pi]),Ws=new $t([...dn.tags,Ba,Ya,Qt,Jt,Is,xs,_s,Cs,Ds,Os]),Bs=Ws.withTags({...Qt,resolve:(e,i,t)=>{let n=Qt.resolve(e,i,t);return n===E?ci.resolve(e,i,t):n}},{...Jt,resolve:(e,i,t)=>{let n=Jt.resolve(e,i,t);return n===E?pi.resolve(e,i,t):n}}),To=wt("tag:yaml.org,2002:map",{create:()=>new Map,addPair:(e,i,t)=>(e.set(i,t),""),has:(e,i)=>e.has(i),keys:e=>e.keys(),get:(e,i)=>e.get(i),identify:e=>e instanceof Map||xt(e),represent:e=>{if(e instanceof Map)return e;let i=new Map,t=e;for(let n of Object.keys(t))i.set(n,t[n]);return i}});function qn(e){if(Array.isArray(e)){let i=Array.prototype.slice.call(e);for(let t=0;t<i.length;t++){if(Array.isArray(i[t]))return null;typeof i[t]=="object"&&Object.prototype.toString.call(i[t])==="[object Object]"&&(i[t]="[object Object]")}return String(i)}return typeof e=="object"&&Object.prototype.toString.call(e)==="[object Object]"?"[object Object]":String(e)}var Lo=wt("tag:yaml.org,2002:map",{create:()=>({}),identify:xt,represent:e=>{let i=new Map;for(let t of Object.keys(e))i.set(t,e[t]);return i},addPair:(e,i,t)=>{let n=qn(i);return n===null?"nested arrays are not supported inside keys":(n==="__proto__"?Object.defineProperty(e,n,{value:t,enumerable:!0,configurable:!0,writable:!0}):e[n]=t,"")},has:(e,i)=>{let t=qn(i);return t!==null&&Object.prototype.hasOwnProperty.call(e,t)},keys:e=>Object.keys(e),get:(e,i)=>{let t=String(i);return Object.prototype.hasOwnProperty.call(e,t)?e[t]:null}}),Ks={maxLength:79,indent:1,linesBefore:3,linesAfter:2};function Vt(e,i,t,n,a){let s="",r="",o=Math.floor(a/2)-1;return n-i>o&&(s=" ... ",i=n-o+s.length),t-n>o&&(r=" ...",t=n+o-r.length),{str:s+e.slice(i,t).replace(/\t/g,"\u2192")+r,pos:n-i+s.length}}function Ut(e,i){return" ".repeat(Math.max(i-e.length,0))+e}function Hs(e,i){if(!e.buffer)return null;let t={...Ks,...i},n=/\r?\n|\r|\0/g,a=[0],s=[],r,o=-1;for(;r=n.exec(e.buffer);)s.push(r.index),a.push(r.index+r[0].length),e.position<=r.index&&o<0&&(o=a.length-2);o<0&&(o=a.length-1);let d="",c=Math.min(e.line+t.linesAfter,s.length).toString().length,u=t.maxLength-(t.indent+c+3);for(let h=1;h<=t.linesBefore&&!(o-h<0);h++){let m=Vt(e.buffer,a[o-h],s[o-h],e.position-(a[o]-a[o-h]),u);d=`${" ".repeat(t.indent)}${Ut((e.line-h+1).toString(),c)} | ${m.str}
${d}`}let f=Vt(e.buffer,a[o],s[o],e.position,u);d+=`${" ".repeat(t.indent)}${Ut((e.line+1).toString(),c)} | ${f.str}
`,d+=`${"-".repeat(t.indent+c+3+f.pos)}^
`;for(let h=1;h<=t.linesAfter&&!(o+h>=s.length);h++){let m=Vt(e.buffer,a[o+h],s[o+h],e.position-(a[o]-a[o+h]),u);d+=`${" ".repeat(t.indent)}${Ut((e.line+h+1).toString(),c)} | ${m.str}
`}return d.replace(/\n$/,"")}function Yn(e,i){let t="";return e.mark?(e.mark.name&&(t+=`in "${e.mark.name}" `),t+=`(${e.mark.line+1}:${e.mark.column+1})`,!i&&e.mark.snippet&&(t+=`

${e.mark.snippet}`),`${e.reason} ${t}`):e.reason}var oe=class hi extends Error{constructor(t,n){super();Y(this,"reason");Y(this,"mark");this.name="YAMLException",this.reason=t,this.mark=n,this.message=Yn(this,!1),Error.captureStackTrace&&Error.captureStackTrace(this,this.constructor)}toString(t){return`${this.name}: ${Yn(this,t)}`}static throwAt(t,n,a,s=""){let r=0,o=0;for(let c=0;c<n;c++){let u=t.charCodeAt(c);u===10?(r++,o=c+1):u===13&&(r++,t.charCodeAt(c+1)===10&&c++,o=c+1)}let d={name:s,buffer:t,position:n,line:r,column:n-o};throw d.snippet=Hs(d),new hi(a,d)}},N={DOCUMENT:1,SEQUENCE:2,MAPPING:3,SCALAR:4,ALIAS:5,POP:6},x={PLAIN:1,SINGLE_QUOTED:2,DOUBLE_QUOTED:3,LITERAL_BLOCK:4,FOLDED_BLOCK:5},V={BLOCK:1,FLOW:2},Z={CLIP:1,STRIP:2,KEEP:3},Gs=-1;function Qn(e){switch(e){case 48:return"\0";case 97:return"\x07";case 98:return"\b";case 116:return"	";case 9:return"	";case 110:return`
`;case 118:return"\v";case 102:return"\f";case 114:return"\r";case 101:return"\x1B";case 32:return" ";case 34:return'"';case 47:return"/";case 92:return"\\";case 78:return"\x85";case 95:return"\xA0";case 76:return"\u2028";case 80:return"\u2029";default:return""}}var mi=new Array(256),gi=new Array(256);for(let e=0;e<256;e++)mi[e]=Qn(e)?1:0,gi[e]=Qn(e);function Vs(e){return e<=65535?String.fromCharCode(e):String.fromCharCode((e-65536>>10)+55296,(e-65536&1023)+56320)}function Us(e){return e>=48&&e<=57?e-48:(e|32)-97+10}function js(e){return e===120?2:e===117?4:8}function bt(e,i,t){let n=0;for(;i<t;){let a=e.charCodeAt(i);if(a===10)n++,i++;else if(a===13)n++,i++,e.charCodeAt(i)===10&&i++;else if(a===32||a===9)i++;else break}return{position:i,breaks:n}}function cn(e){return e===1?" ":`
`.repeat(e-1)}function Zs(e,i,t){let n="",a=i,s=i,r=i;for(;a<t;){let o=e.charCodeAt(a);if(o===10||o===13){n+=e.slice(s,r);let d=bt(e,a,t);n+=cn(d.breaks),a=s=r=d.position}else a++,o!==32&&o!==9&&(r=a)}return n+e.slice(s,r)}function qs(e,i,t){let n="",a=i,s=i,r=i;for(;a<t;){let o=e.charCodeAt(a);if(o===39)n+=e.slice(s,a)+"'",a+=2,s=r=a;else if(o===10||o===13){n+=e.slice(s,r);let d=bt(e,a,t);n+=cn(d.breaks),a=s=r=d.position}else a++,o!==32&&o!==9&&(r=a)}return n+e.slice(s,t)}function Ys(e,i,t){let n="",a=i,s=i,r=i;for(;a<t;){let o=e.charCodeAt(a);if(o===92){n+=e.slice(s,a),a++;let d=e.charCodeAt(a);if(d===10||d===13)a=bt(e,a,t).position;else if(d<256&&mi[d])n+=gi[d],a++;else{let c=js(d),u=0;for(;c>0;c--){a++;let f=Us(e.charCodeAt(a));u=(u<<4)+f}n+=Vs(u),a++}s=r=a}else if(o===10||o===13){n+=e.slice(s,r);let d=bt(e,a,t);n+=cn(d.breaks),a=s=r=d.position}else a++,o!==32&&o!==9&&(r=a)}return n+e.slice(s,t)}function Jn(e,i,t,n,a,s){let r=n<0?0:n,o=e.slice(i,t).replace(/\r\n?/g,`
`),d=o===""?[]:(o.endsWith(`
`)?o.slice(0,-1):o).split(`
`),c="",u=!1,f=0,h=!1;for(let m of d){let g=0;for(;g<r&&m.charCodeAt(g)===32;)g++;if(n<0||g>=m.length){f++;continue}let b=m.slice(r),v=b.charCodeAt(0);s?v===32||v===9?(h=!0,c+=`
`.repeat(u?1+f:f)):h?(h=!1,c+=`
`.repeat(f+1)):f===0?u&&(c+=" "):c+=`
`.repeat(f):c+=`
`.repeat(u?1+f:f),c+=b,u=!0,f=0}return a===Z.KEEP?c+=`
`.repeat(u?1+f:f):a!==Z.STRIP&&u&&(c+=`
`),c}function Qs(e,i){if(i.valueStart===Gs)return"";let{valueStart:t,valueEnd:n}=i;if(i.fast)return e.slice(t,n);switch(i.style){case x.SINGLE_QUOTED:return qs(e,t,n);case x.DOUBLE_QUOTED:return Ys(e,t,n);case x.LITERAL_BLOCK:return Jn(e,t,n,i.indent,i.chomping,!1);case x.FOLDED_BLOCK:return Jn(e,t,n,i.indent,i.chomping,!0);default:return Zs(e,t,n)}}var Js=Object.assign(Object.create(null),{"!":"!","!!":"tag:yaml.org,2002:"});function jt(e){return encodeURI(e).replace(/!/g,"%21")}function fi(e,i){if(e.startsWith("!<")&&e.endsWith(">"))return decodeURIComponent(e.slice(2,-1));let t=e.indexOf("!",1),n=t===-1?"!":e.slice(0,t+1),a=i?.[n]??Js[n]??n;return decodeURIComponent(a)+decodeURIComponent(e.slice(n.length))}function bi(e){let i=e;return i.charCodeAt(0)===33?(i=i.slice(1),`!${jt(i)}`):i.slice(0,18)==="tag:yaml.org,2002:"?`!!${jt(i.slice(18))}`:`!<${jt(i)}>`}var ve=-1,Xs="tag:yaml.org,2002:merge",pn={filename:"",schema:Rs,json:!1,maxTotalMergeKeys:1e4,maxAliases:-1};function er(e){return"tagStart"in e&&e.tagStart!==ve?e.tagStart:"anchorStart"in e&&e.anchorStart!==ve?e.anchorStart:"valueStart"in e&&e.valueStart!==ve?e.valueStart:"start"in e?e.start:0}function M(e,i){oe.throwAt(e.source,e.position,i,e.filename)}function yi(e,i,t,n){try{return t.finalize(n)}catch(a){if(a instanceof oe)throw a;oe.throwAt(e.source,i,a instanceof Error?a.message:String(a),e.filename)}}function tr(e,i){let t=Qs(e.source,i),n=i.tagStart===ve?"":e.source.slice(i.tagStart,i.tagEnd),a=e.schema.defaultScalarTag;if(n!==""){if(n==="!")return{value:t,tag:a};let s=fi(n,e.tagHandlers),r=e.schema.lookupScalarTag(s);if(r){let d=r.resolve(t,!0,s);return d===E&&M(e,`cannot resolve a node with !<${s}> explicit tag`),{value:d,tag:r}}let o=e.schema.lookupMappingTag(s)??e.schema.lookupSequenceTag(s);if(o){t!==""&&M(e,`cannot resolve a node with !<${s}> explicit tag`);let d=o.create(s);return{value:o.carrierIsResult?d:yi(e,e.position,o,d),tag:o}}M(e,`unknown scalar tag !<${s}>`)}return i.style===x.PLAIN?e.schema.resolveImplicitScalarTag(t):{value:a.resolve(t,!1,a.tagName),tag:a}}function Xn(e,i,t){let n=i.tagStart===ve?"":e.source.slice(i.tagStart,i.tagEnd);return n===""||n==="!"?t:fi(n,e.tagHandlers)}function ki(e){return e.nodeKind==="mapping"}function ei(e){e.totalMergeKeys++,e.maxTotalMergeKeys!==-1&&e.totalMergeKeys>e.maxTotalMergeKeys&&M(e,`merge keys exceeded maxTotalMergeKeys (${e.maxTotalMergeKeys})`)}function ti(e,i,t,n){ei(e);for(let a of n.keys(t)){if(ei(e),i.tag.has(i.value,a))continue;let s=i.tag.addPair(i.value,a,n.get(t,a));s&&M(e,s),i.overridable??=new Set,i.overridable.add(a)}}function nr(e,i,t,n){if(e.position=i.keyPosition,ki(n))ti(e,i,t,n);else if(n.nodeKind==="sequence"&&Array.isArray(t)){t.length>100&&M(e,"abnormal merge sequence size");for(let a of t){let s=e.nodeTags.get(a);s||M(e,"cannot merge mappings; the provided source object is unacceptable"),ti(e,i,a,s)}}else M(e,"cannot merge mappings; the provided source object is unacceptable")}function ir(e,i,t,n,a){if(e.position=i.keyPosition,i.keyIsMerge){nr(e,i,n,a);return}!e.json&&i.tag.has(i.value,t)&&!i.overridable?.has(t)&&M(e,"duplicated mapping key");let s=i.tag.addPair(i.value,t,n);s&&M(e,s),i.overridable?.delete(t)}function Zt(e,i,t){let n=e.frames[e.frames.length-1];if(n.kind==="document")n.value=i,n.hasValue=!0;else if(n.kind==="sequence"){ki(t)&&e.nodeTags.set(i,t);let a=n.tag.addItem(n.value,i,n.index++);a&&M(e,a)}else if(n.hasKey){let a=n.key;n.key=void 0,n.hasKey=!1,ir(e,n,a,i,t)}else n.key=i,n.keyPosition=e.position,n.hasKey=!0,n.keyIsMerge=t.tagName===Xs}function qt(e,i,t,n,a){if(i.anchorStart!==ve){let s={value:t,tag:n,isValueFinal:a};return e.anchors.set(e.source.slice(i.anchorStart,i.anchorEnd),s),s}return null}function ar(e,i){let t={...pn,...i,events:e,documents:[],eventIndex:0,position:0,frames:[],anchors:new Map,nodeTags:new Map,tagHandlers:Object.create(null),totalMergeKeys:0,aliasCount:0};for(;t.eventIndex<t.events.length;){let n=t.events[t.eventIndex++];switch(t.position=er(n),n.type){case N.DOCUMENT:t.anchors=new Map,t.nodeTags=new Map,t.aliasCount=0,t.tagHandlers=Object.create(null);for(let a of n.directives)a.kind==="tag"&&(t.tagHandlers[a.handle]=a.prefix);t.frames.push({kind:"document",position:t.position,value:void 0,hasValue:!1});break;case N.SCALAR:{let{value:a,tag:s}=tr(t,n);qt(t,n,a,s,!0),Zt(t,a,s);break}case N.SEQUENCE:{let a=Xn(t,n,"tag:yaml.org,2002:seq"),s=t.schema.lookupSequenceTag(a);s||M(t,`unknown sequence tag !<${a}>`);let r=s.create(a),o=qt(t,n,r,s,s.carrierIsResult);t.frames.push({kind:"sequence",position:t.position,value:r,tag:s,anchor:o,index:0});break}case N.MAPPING:{let a=Xn(t,n,"tag:yaml.org,2002:map"),s=t.schema.lookupMappingTag(a);s||M(t,`unknown mapping tag !<${a}>`);let r=s.create(a),o=qt(t,n,r,s,s.carrierIsResult);t.frames.push({kind:"mapping",position:t.position,value:r,tag:s,anchor:o,key:void 0,keyPosition:t.position,hasKey:!1,keyIsMerge:!1,overridable:null});break}case N.ALIAS:{t.maxAliases!==-1&&++t.aliasCount>t.maxAliases&&M(t,`aliases exceeded maxAliases (${t.maxAliases})`);let a=t.source.slice(n.anchorStart,n.anchorEnd),s=t.anchors.get(a);s||M(t,`unidentified alias "${a}"`),s.isValueFinal||M(t,`recursive alias "${a}" is not supported for tag ${s.tag.tagName} because it uses finalize()`),Zt(t,s.value,s.tag);break}case N.POP:{let a=t.frames.pop();if(a.kind==="mapping"&&a.hasKey&&(t.position=a.keyPosition,M(t,"incomplete mapping pair in event stream")),a.kind==="document")t.documents.push(a.value);else{let s=a.tag.carrierIsResult?a.value:yi(t,a.position,a.tag,a.value);a.anchor&&(a.anchor.value=s,a.anchor.isValueFinal=!0),Zt(t,s,a.tag)}break}}}return t.documents}var _=-1,vi=Object.prototype.hasOwnProperty,Se=1,wi=2,xi=3,yt=4,sr=/[\x00-\x08\x0B\x0C\x0E-\x1F\x7F-\x84\x86-\x9F\uFFFE\uFFFF]|[\uD800-\uDBFF](?![\uDC00-\uDFFF])|(?:[^\uD800-\uDBFF]|^)[\uDC00-\uDFFF]/,rr=/[,\[\]{}]/,$i=/^(?:!|!!|![0-9A-Za-z-]+!)$/,en=String.raw`(?:%[0-9A-Fa-f]{2}|[0-9A-Za-z\-#;/?:@&=+$,_.!~*'()\[\]])`,Si=String.raw`(?:%[0-9A-Fa-f]{2}|[0-9A-Za-z\-#;/?:@&=+$.~*'()_])`,lr=new RegExp(`^(?:${en})*$`),or=new RegExp(`^(?:${Si})+$`),dr=new RegExp(`^(?:!(?:${en})*|${Si}(?:${en})*)$`),un={filename:"",maxDepth:100};function cr(e,i,t){e.events.push({type:N.DOCUMENT,explicitStart:i,explicitEnd:t,directives:e.directives})}function Ei(e,i,t,n,a,s,r){e.events.push({type:N.SEQUENCE,start:i,anchorStart:t,anchorEnd:n,tagStart:a,tagEnd:s,style:r})}function _i(e,i,t,n,a,s,r){e.events.push({type:N.MAPPING,start:i,anchorStart:t,anchorEnd:n,tagStart:a,tagEnd:s,style:r})}function ni(e,i){e.events.splice(i.eventsLength,0,{type:N.MAPPING,start:i.position,anchorStart:_,anchorEnd:_,tagStart:_,tagEnd:_,style:V.FLOW})}function Ae(e,i,t,n,a,s,r,o,d=Z.CLIP,c=-1,u=!1){e.events.push({type:N.SCALAR,valueStart:i,valueEnd:t,anchorStart:n,anchorEnd:a,tagStart:s,tagEnd:r,style:o,chomping:d,indent:c,fast:u})}function pr(e,i,t){e.events.push({type:N.ALIAS,anchorStart:i,anchorEnd:t})}function we(e){e.events.push({type:N.POP})}function K(e){Ae(e,_,_,_,_,_,_,x.PLAIN)}function ii(){return{anchorStart:_,anchorEnd:_,tagStart:_,tagEnd:_}}function xe(e){return{position:e.position,line:e.line,lineStart:e.lineStart,lineIndent:e.lineIndent,firstTabInLine:e.firstTabInLine,eventsLength:e.events.length}}function $e(e,i){e.position=i.position,e.line=i.line,e.lineStart=i.lineStart,e.lineIndent=i.lineIndent,e.firstTabInLine=i.firstTabInLine,e.events.length=i.eventsLength}function w(e,i){oe.throwAt(e.input.slice(0,e.length),e.position,i,e.filename)}function F(e){return e===10||e===13}function Te(e){return e===9||e===32}function J(e){return Te(e)||F(e)}function ae(e){return e===0||J(e)}function ue(e){return e===44||e===91||e===93||e===123||e===125}function ur(e){return e>=48&&e<=57?e-48:-1}function hr(e){if(e>=48&&e<=57)return e-48;let i=e|32;return i>=97&&i<=102?i-97+10:-1}function mr(e){return e===120?2:e===117?4:e===85?8:0}function gr(e){return e===48||e===97||e===98||e===116||e===9||e===110||e===118||e===102||e===114||e===101||e===32||e===34||e===47||e===92||e===78||e===95||e===76||e===80}function kt(e){e.input.charCodeAt(e.position)===10?e.position++:(e.position++,e.input.charCodeAt(e.position)===10&&e.position++),e.line++,e.lineStart=e.position,e.lineIndent=0,e.firstTabInLine=-1}function R(e,i){let t=0,n=e.input.charCodeAt(e.position),a=e.position===e.lineStart||J(e.input.charCodeAt(e.position-1));for(;n!==0;){for(;Te(n);)a=!0,n===9&&e.firstTabInLine===-1&&(e.firstTabInLine=e.position),n=e.input.charCodeAt(++e.position);if(i&&a&&n===35)do n=e.input.charCodeAt(++e.position);while(!F(n)&&n!==0);if(!F(n))break;for(kt(e),t++,a=!0,n=e.input.charCodeAt(e.position);n===32;)e.lineIndent++,n=e.input.charCodeAt(++e.position)}return t}function Ee(e,i=e.position){let t=e.input.charCodeAt(i);if((t===45||t===46)&&t===e.input.charCodeAt(i+1)&&t===e.input.charCodeAt(i+2)){let n=e.input.charCodeAt(i+3);return n===0||J(n)}return!1}function Ai(e){e.position===e.lineStart&&e.input.charCodeAt(e.position)===65279&&(e.position++,e.lineStart=e.position)}function hn(e){if(e.position!==e.lineStart)return!1;if(Ee(e))return!0;if(e.input.charCodeAt(e.position)!==65279)return!1;let i=xe(e);Ai(e),R(e,!0);let t=e.input.charCodeAt(e.position),n=e.position===e.lineStart&&(t===37||t===45&&Ee(e));return $e(e,i),n}function ai(e){let i=e.input.charCodeAt(e.position);for(;i!==0&&!F(i);)i=e.input.charCodeAt(++e.position)}function Ti(e,i,t){sr.test(e.input.slice(i,t))&&w(e,"the stream contains non-printable characters")}function fr(e,i,t){if(e.input.charCodeAt(e.position)!==33)return!1;i.tagStart!==_&&w(e,"duplication of a tag property");let n=e.position,a=!1,s=!1,r="!",o=e.input.charCodeAt(++e.position);o===60?(a=!0,o=e.input.charCodeAt(++e.position)):o===33&&(s=!0,r="!!",o=e.input.charCodeAt(++e.position));let d=e.position,c;if(a){for(;o!==0&&o!==62;)o=e.input.charCodeAt(++e.position);o!==62&&w(e,"unexpected end of the stream within a verbatim tag"),c=e.input.slice(d,e.position),e.position++}else{for(;o!==0&&!J(o)&&!(t&&ue(o));)o===33&&(s?w(e,"tag suffix cannot contain exclamation marks"):(r=e.input.slice(d-1,e.position+1),$i.test(r)||w(e,"named tag handle cannot contain such characters"),s=!0,d=e.position+1)),o=e.input.charCodeAt(++e.position);c=e.input.slice(d,e.position),rr.test(c)&&w(e,"tag suffix cannot contain flow indicator characters")}return c&&!(a?lr.test(c):or.test(c))&&w(e,`tag name cannot contain such characters: ${c}`),!a&&r!=="!"&&r!=="!!"&&!vi.call(e.tagHandlers,r)&&w(e,`undeclared tag handle "${r}"`),i.tagStart=n,i.tagEnd=e.position,!0}function br(e,i){if(e.input.charCodeAt(e.position)!==38)return!1;i.anchorStart!==_&&w(e,"duplication of an anchor property"),e.position++;let t=e.position;for(;e.input.charCodeAt(e.position)!==0&&!J(e.input.charCodeAt(e.position))&&!ue(e.input.charCodeAt(e.position));)e.position++;return e.position===t&&w(e,"name of an anchor node must contain at least one character"),i.anchorStart=t,i.anchorEnd=e.position,!0}function yr(e,i){if(e.input.charCodeAt(e.position)!==42)return!1;(i.anchorStart!==_||i.tagStart!==_)&&w(e,"alias node should not have any properties"),e.position++;let t=e.position;for(;e.input.charCodeAt(e.position)!==0&&!J(e.input.charCodeAt(e.position))&&!ue(e.input.charCodeAt(e.position));)e.position++;return e.position===t&&w(e,"name of an alias node must contain at least one character"),pr(e,t,e.position),!0}function tn(e,i){R(e,!1),e.lineIndent<i&&w(e,"deficient indentation")}function kr(e,i,t){if(e.input.charCodeAt(e.position)!==39)return!1;e.position++;let n=e.position,a=!0;for(;e.input.charCodeAt(e.position)!==0;){let s=e.input.charCodeAt(e.position);if(s===39){if(e.input.charCodeAt(e.position+1)===39){a=!1,e.position+=2;continue}let r=e.position;return e.position++,Ae(e,n,r,t.anchorStart,t.anchorEnd,t.tagStart,t.tagEnd,x.SINGLE_QUOTED,Z.CLIP,-1,a),!0}F(s)?(a=!1,tn(e,i)):e.position===e.lineStart&&Ee(e)?w(e,"unexpected end of the document within a single quoted scalar"):s!==9&&s<32?w(e,"expected valid JSON character"):e.position++}w(e,"unexpected end of the stream within a single quoted scalar")}function vr(e,i,t){if(e.input.charCodeAt(e.position)!==34)return!1;e.position++;let n=e.position,a=!0;for(;e.input.charCodeAt(e.position)!==0;){let s=e.input.charCodeAt(e.position);if(s===34){let r=e.position;return e.position++,Ae(e,n,r,t.anchorStart,t.anchorEnd,t.tagStart,t.tagEnd,x.DOUBLE_QUOTED,Z.CLIP,-1,a),!0}if(s===92){a=!1;let r=e.input.charCodeAt(++e.position);if(F(r))tn(e,i);else if(gr(r))e.position++;else{let o=mr(r);for(o===0&&w(e,"unknown escape sequence");o-- >0;)e.position++,hr(e.input.charCodeAt(e.position))<0&&w(e,"expected hexadecimal character");e.position++}}else F(s)?(a=!1,tn(e,i)):e.position===e.lineStart&&Ee(e)?w(e,"unexpected end of the document within a double quoted scalar"):s!==9&&s<32?w(e,"expected valid JSON character"):e.position++}w(e,"unexpected end of the stream within a double quoted scalar")}function wr(e,i,t){let n=e.input.charCodeAt(e.position),a=Z.CLIP,s=-1,r=!1;if(n!==124&&n!==62)return!1;let o=n===124?x.LITERAL_BLOCK:x.FOLDED_BLOCK;for(e.position++;e.input.charCodeAt(e.position)!==0;){let m=e.input.charCodeAt(e.position),g=ur(m);if(m===43||m===45)a!==Z.CLIP&&w(e,"repeat of a chomping mode identifier"),a=m===43?Z.KEEP:Z.STRIP,e.position++;else if(g>=0)g===0&&w(e,"bad explicit indentation width of a block scalar; it cannot be less than one"),r&&w(e,"repeat of an indentation width identifier"),s=i+g-1,r=!0,e.position++;else break}let d=!1;for(;Te(e.input.charCodeAt(e.position));)d=!0,e.position++;d&&e.input.charCodeAt(e.position)===35&&ai(e),F(e.input.charCodeAt(e.position))?kt(e):e.input.charCodeAt(e.position)!==0&&w(e,"a line break is expected");let c=r?s:-1,u=0,f=e.position,h=e.position;for(;e.input.charCodeAt(e.position)!==0;){let m=e.position,g=0;for(;e.input.charCodeAt(m+g)===32;)g++;let b=e.input.charCodeAt(m+g);if(b===0){c>=0?g>c&&(h=m+g):g>0&&(h=m+g);break}if(hn(e))break;if(!r&&c===-1&&F(b)&&(u=Math.max(u,g)),!r&&c===-1&&!F(b)&&(b===9&&g<i&&(e.position=m+g,w(e,"tab characters must not be used in indentation")),g>=i&&g<u&&(e.position=m+g,w(e,"bad indentation of a mapping entry"))),c===-1&&b!==0&&!F(b)&&g<i){e.lineIndent=g,e.position=m+g;break}!r&&b!==0&&!F(b)&&c===-1&&(c=g);let v=c===-1?i+1:c;if(b!==0&&!F(b)&&g<v){e.lineIndent=g,e.position=m+g;break}ai(e),h=e.position,F(e.input.charCodeAt(e.position))&&(kt(e),h=e.position)}return Ti(e,f,h),Ae(e,f,h,t.anchorStart,t.anchorEnd,t.tagStart,t.tagEnd,o,a,c),!0}function xr(e,i){let t=e.input.charCodeAt(e.position),n=i===Se;if(t===0||J(t)||t===35||t===38||t===42||t===33||t===124||t===62||t===39||t===34||t===37||t===64||t===96||n&&ue(t))return!1;if(t===63||t===45){let a=e.input.charCodeAt(e.position+1);if(ae(a)||n&&ue(a))return!1}return!0}function $r(e,i,t,n){if(!xr(e,t))return!1;let a=e.position,s=e.position,r=e.input.charCodeAt(e.position),o=t===Se,d=!1;for(;r!==0&&!hn(e);){if(r===58){let c=e.input.charCodeAt(e.position+1);if(ae(c)||o&&ue(c))break}else if(r===35){if(J(e.input.charCodeAt(e.position-1)))break}else{if(o&&ue(r))break;if(F(r)){let c=e.position,u=e.line,f=e.lineStart,h=e.lineIndent;if(R(e,!1),e.lineIndent>=i){d=!0,r=e.input.charCodeAt(e.position);continue}e.position=c,e.line=u,e.lineStart=f,e.lineIndent=h;break}}Te(r)||(s=e.position+1),r=e.input.charCodeAt(++e.position)}return s===a?!1:(Ti(e,a,s),Ae(e,a,s,n.anchorStart,n.anchorEnd,n.tagStart,n.tagEnd,x.PLAIN,Z.CLIP,-1,!d),!0)}function Oe(e,i){let t=e.line;R(e,!0),(e.line>t&&e.lineIndent<i||e.firstTabInLine!==-1&&e.lineIndent<i)&&w(e,"deficient indentation")}function Sr(e,i,t){let n=e.input.charCodeAt(e.position),a=n===123,s=e.position,r=!0;if(n!==91&&n!==123)return!1;let o=a?125:93;for(a?_i(e,s,t.anchorStart,t.anchorEnd,t.tagStart,t.tagEnd,V.FLOW):Ei(e,s,t.anchorStart,t.anchorEnd,t.tagStart,t.tagEnd,V.FLOW),e.position++;e.input.charCodeAt(e.position)!==0;){Oe(e,i);let d=e.input.charCodeAt(e.position);if(d===o)return e.position++,we(e),!0;r?d===44&&w(e,"expected the node content, but found ','"):w(e,"missed comma between flow collection entries");let c=!1,u=!1;d===63&&J(e.input.charCodeAt(e.position+1))&&(c=u=!0,e.position+=1,Oe(e,i));let f=e.line,h=xe(e),m=_e(e,i,Se,!1,!0);Oe(e,i),d=e.input.charCodeAt(e.position),(a||u||e.line===f)&&d===58?(c=!0,e.position++,Oe(e,i),a||ni(e,h),m||K(e),_e(e,i,Se,!1,!0)||K(e),Oe(e,i),a||we(e)):a&&c?(m||K(e),K(e)):a?K(e):c&&(ni(e,h),m||K(e),K(e),we(e)),d=e.input.charCodeAt(e.position),d===44?(r=!0,e.position++):r=!1}w(e,"unexpected end of the stream within a flow collection")}function si(e,i,t){if(e.firstTabInLine!==-1||e.input.charCodeAt(e.position)!==45||!ae(e.input.charCodeAt(e.position+1)))return!1;for(Ei(e,e.position,t.anchorStart,t.anchorEnd,t.tagStart,t.tagEnd,V.BLOCK);e.input.charCodeAt(e.position)===45&&ae(e.input.charCodeAt(e.position+1));){e.firstTabInLine!==-1&&(e.position=e.firstTabInLine,w(e,"tab characters must not be used in indentation"));let n=e.line;e.position++;let a=R(e,!0)>0;if(e.firstTabInLine!==-1&&e.input.charCodeAt(e.position)===45&&ae(e.input.charCodeAt(e.position+1))&&w(e,"bad indentation of a sequence entry"),a&&e.lineIndent<=i?K(e):_e(e,i,xi,!1,!0),R(e,!0),e.lineIndent<i||e.position>=e.length)break;e.lineIndent>i&&w(e,"bad indentation of a sequence entry"),e.line===n&&e.input.charCodeAt(e.position)===45&&ae(e.input.charCodeAt(e.position+1))&&w(e,"bad indentation of a sequence entry")}return we(e),!0}function Yt(e,i,t,n){let a=!1,s=!1,r=!1,o=!1;if(e.firstTabInLine!==-1)return!1;let d=e.input.charCodeAt(e.position);for(;d!==0;){!a&&e.firstTabInLine!==-1&&(e.position=e.firstTabInLine,w(e,"tab characters must not be used in indentation"));let c=e.input.charCodeAt(e.position+1),u=e.line;if((d===63||d===58)&&ae(c))r||(_i(e,e.position,n.anchorStart,n.anchorEnd,n.tagStart,n.tagEnd,V.BLOCK),r=!0),d===63?(a&&K(e),s=!0,a=!0):(a||(K(e),s=!0),a=!1),e.position+=1,o=!0;else{a&&(K(e),a=!1);let f=xe(e);if(!_e(e,t,wi,!1,!0))break;if(e.line===u){for(d=e.input.charCodeAt(e.position);Te(d);)d=e.input.charCodeAt(++e.position);if(d===58)d=e.input.charCodeAt(++e.position),ae(d)||w(e,"a whitespace character is expected after the key-value separator within a block mapping"),r||(e.events.splice(f.eventsLength,0,{type:N.MAPPING,start:f.position,anchorStart:n.anchorStart,anchorEnd:n.anchorEnd,tagStart:n.tagStart,tagEnd:n.tagEnd,style:V.BLOCK}),r=!0),s=!0,a=!1,o=!1;else if(s)w(e,"expected ':' after a mapping key");else return n.anchorStart!==_||n.tagStart!==_?($e(e,f),!1):!0}else if(s)w(e,"can not read a block mapping entry; a multiline key may not be an implicit key");else return n.anchorStart!==_||n.tagStart!==_?($e(e,f),!1):!0}if(_e(e,i,yt,!0,o)&&(o=!1),a||o&&(K(e),o=!1),R(e,!0),d=e.input.charCodeAt(e.position),(e.line===u||e.lineIndent>i)&&d!==0)w(e,"bad indentation of a mapping entry");else if(e.lineIndent<i)break}return s?(a&&K(e),r&&we(e),!0):!1}function _e(e,i,t,n,a,s=!0){e.depth>=e.maxDepth&&w(e,`nesting exceeded maxDepth (${e.maxDepth})`),e.depth++;let r=1,o=!1,d=!1,c=null,u=ii(),f=t===yt||t===xi,h=f,m=f;if(n&&R(e,!0)&&(o=!0,e.lineIndent>i?r=1:e.lineIndent===i?r=0:r=-1),r===1)for(;;){let g=e.input.charCodeAt(e.position),b=xe(e);if(o&&r!==1&&(g===33||g===38))break;if(o&&m&&(u.tagStart!==_||u.anchorStart!==_)&&(g===33||g===38)){let v=xe(e),k=i+1;if(Yt(e,e.position-e.lineStart,k,u)&&e.events[v.eventsLength]?.type===N.MAPPING)return e.depth--,!0;$e(e,v)}if(o&&(g===33&&u.tagStart!==_||g===38&&u.anchorStart!==_)||!fr(e,u,t===Se)&&!br(e,u))break;c===null&&(c=b),R(e,!0)?(o=!0,h=m,e.lineIndent>i?r=1:e.lineIndent===i?r=0:r=-1):h=!1}if(h&&(h=o||a),r===1||t===yt){let g=t===Se||t===wi?i:i+1,b=e.position-e.lineStart;if(r===1)if(h&&(si(e,b,u)||Yt(e,b,g,u))||Sr(e,g,u))d=!0;else{let v=e.input.charCodeAt(e.position);if(c!==null&&s&&m&&!h&&v!==124&&v!==62){let k=xe(e),I=c.position-c.lineStart;$e(e,c),Yt(e,I,g,ii())&&e.events[k.eventsLength]?.type===N.MAPPING?d=!0:$e(e,k)}!d&&(f&&wr(e,g,u)||kr(e,g,u)||vr(e,g,u)||yr(e,u)||$r(e,g,t,u))&&(d=!0)}else r===0&&(d=h&&si(e,b,u))}return f=f&&!d,!d&&(u.anchorStart!==_||u.tagStart!==_||f)&&(Ae(e,_,_,u.anchorStart,u.anchorEnd,u.tagStart,u.tagEnd,x.PLAIN),d=!0),e.depth--,d||u.anchorStart!==_||u.tagStart!==_}function Er(e){if(e.lineIndent>0||e.input.charCodeAt(e.position)!==37)return!1;e.position++;let i=e.position;for(;e.input.charCodeAt(e.position)!==0&&!J(e.input.charCodeAt(e.position));)e.position++;let t=e.input.slice(i,e.position),n=[];for(t.length===0&&w(e,"directive name must not be less than one character in length");e.input.charCodeAt(e.position)!==0&&!F(e.input.charCodeAt(e.position));){for(;Te(e.input.charCodeAt(e.position));)e.position++;if(e.input.charCodeAt(e.position)===35||F(e.input.charCodeAt(e.position))||e.input.charCodeAt(e.position)===0)break;let a=e.position;for(;e.input.charCodeAt(e.position)!==0&&!J(e.input.charCodeAt(e.position));)e.position++;n.push(e.input.slice(a,e.position))}if(F(e.input.charCodeAt(e.position))&&kt(e),t==="YAML"){e.directives.some(s=>s.kind==="yaml")&&w(e,"duplication of %YAML directive"),n.length!==1&&w(e,"YAML directive accepts exactly one argument");let a=/^([0-9]+)\.([0-9]+)$/.exec(n[0]);a===null&&w(e,"ill-formed argument of the YAML directive"),parseInt(a[1],10)!==1&&w(e,"unacceptable YAML version of the document"),e.directives.push({kind:"yaml",version:n[0]})}else if(t==="TAG"){n.length!==2&&w(e,"TAG directive accepts exactly two arguments");let[a,s]=n;$i.test(a)||w(e,"ill-formed tag handle (first argument) of the TAG directive"),vi.call(e.tagHandlers,a)&&w(e,`there is a previously declared suffix for "${a}" tag handle`),dr.test(s)||w(e,"ill-formed tag prefix (second argument) of the TAG directive"),e.tagHandlers[a]=s,e.directives.push({kind:"tag",handle:a,prefix:s})}return!0}function _r(e){e.directives=[],e.tagHandlers=Object.create(null);let i=!1;for(R(e,!0);Er(e);)i=!0,R(e,!0);let t=!1,n=!1,a=!0;if(e.lineIndent===0&&e.input.charCodeAt(e.position)===45&&e.input.charCodeAt(e.position+1)===45&&e.input.charCodeAt(e.position+2)===45&&ae(e.input.charCodeAt(e.position+3))){t=!0;let o=e.line;e.position+=3,R(e,!0),a=e.line>o}else i&&w(e,"directives end mark is expected");let s=e.events.length;if(!t&&e.position===e.lineStart&&e.input.charCodeAt(e.position)===46&&Ee(e)){e.position+=3,R(e,!0);return}if(cr(e,t,!1),_e(e,e.lineIndent-1,yt,!1,a,a)||K(e),R(e,!0),e.position===e.lineStart&&Ee(e)&&(n=e.input.charCodeAt(e.position)===46,n)){let o=e.line;e.position+=3,R(e,!0),e.line===o&&e.position<e.length&&w(e,"end of the stream or a document separator is expected")}let r=e.events[s];r?.type===N.DOCUMENT&&(r.explicitEnd=n),we(e),!n&&e.position<e.length&&!hn(e)&&w(e,"end of the stream or a document separator is expected")}function Ar(e,i){let t=e.length,n={...un,...i,input:`${e}\0`,length:t,position:0,line:0,lineStart:0,lineIndent:0,firstTabInLine:-1,depth:0,directives:[],tagHandlers:Object.create(null),events:[]},a=e.indexOf("\0");for(a!==-1&&oe.throwAt(e,a,"null byte is not allowed in input",n.filename);n.position<n.length&&(Ai(n),R(n,!0),!(n.position>=n.length));){let s=n.position;_r(n),n.position===s&&w(n,"can not read a document")}return n.events}var Tr={...un,...pn};function Lr(e,i={}){let t={...Tr,...i},n=String(e),a=Object.keys(un),s=Object.keys(pn);return ar(Ar(n,Xt(t,a)),{...Xt(t,s),source:n})}function te(e,i){let t=Lr(e,i);if(t.length===0)throw new oe("expected a document, but the input is empty");if(t.length===1)return t[0];throw new oe("expected a single document in the stream, but found more")}var pe=Symbol("INVALID");function Ir(e){let i=new Set([e.defaultScalarTag,e.defaultSequenceTag,e.defaultMappingTag].filter(s=>s!==void 0)),t=e.implicitScalarTags,n=e.tags.filter(s=>!(s.nodeKind==="scalar"&&s.implicit)&&!i.has(s)),a=e.tags.filter(s=>i.has(s));return[...t.map(s=>({tag:s,implicitTag:!0})),...n.map(s=>({tag:s,implicitTag:!1})),...a.map(s=>({tag:s,implicitTag:!0}))]}function Nr(e,i){for(let t=0,n=e.representTypes.length;t<n;t+=1){let{tag:a,implicitTag:s}=e.representTypes[t];if(a.identify(i)){let r;return a.matchByTagPrefix?r=a.representTagName(i):r=a.tagName,{tag:a,tagName:r,implicitTag:s}}}return null}function Pe(e,i){if(!e.noRefs&&i!==null&&typeof i=="object"){let c=e.refs.get(i);if(c)return c.anchor===void 0&&(c.anchor=`ref_${e.refCounter++}`),{kind:"alias",anchor:c.anchor}}let t=Nr(e,i);if(!t){if(i===void 0||e.skipInvalid)return pe;throw new oe(`unacceptable kind of an object to dump ${Object.prototype.toString.call(i)}`)}let{tag:n,tagName:a,implicitTag:s}=t,r=s?a:bi(a);if(n.nodeKind==="scalar")return{kind:"scalar",tag:r,tagged:!s,style:x.PLAIN,value:n.represent(i)};if(n.nodeKind==="sequence"){let c=n.represent(i),u={kind:"sequence",tag:r,tagged:!s,style:V.BLOCK,items:[]};e.noRefs||e.refs.set(i,u);for(let f=0,h=c.length;f<h;f+=1){let m=Pe(e,c[f]);m===pe&&c[f]===void 0&&(m=Pe(e,null)),m!==pe&&u.items.push(m)}return u}let o=n.represent(i),d={kind:"mapping",tag:r,tagged:!s,style:V.BLOCK,items:[]};e.noRefs||e.refs.set(i,d);for(let[c,u]of o){let f=Pe(e,c);if(f===pe)continue;let h=Pe(e,u);h!==pe&&d.items.push({key:f,value:h})}return d}function Cr(e,i,t={}){let n=Pe({representTypes:Ir(i),noRefs:t.noRefs??!1,skipInvalid:t.skipInvalid??!1,refs:new Map,refCounter:0},e);return[{contents:n===pe?null:n,directives:[]}]}var Dr=Symbol("visit:break"),Li=Symbol("visit:skip");function ft(e,i,t){let n=i(e,t);if(n===Dr)return!0;if(n===Li)return!1;let a=t.depth+1;switch(e.kind){case"sequence":for(let s of e.items)if(ft(s,i,{depth:a,parent:e,isKey:!1}))return!0;break;case"mapping":for(let{key:s,value:r}of e.items)if(ft(s,i,{depth:a,parent:e,isKey:!0})||ft(r,i,{depth:a,parent:e,isKey:!1}))return!0;break}return!1}function ri(e,i){for(let t of e)if(t.contents&&ft(t.contents,i,{depth:0,parent:null,isKey:!1}))return}function St(e,i){return(e&1<<i)!==0}var li={applyQuoteFlowKeysOption:zr,doubleQuoteForInvisibles:Or,doubleQuoteWhitespaceOnly:Fr,applyForceQuotesOption:Pr,tryLongOrMultilineAsBlock:Mr,quoteInvalidPlain:Rr,fallbackToDoubleQuoted:Wr};function Ii(e){return e.presenterOptions.quoteStyle==="single"&&St(e.allowedStylesMask,x.SINGLE_QUOTED)?x.SINGLE_QUOTED:x.DOUBLE_QUOTED}function zr(e){e.presenterOptions.quoteFlowKeys&&(!e.isKey||!e.flowOnly||e.style!==x.PLAIN||(e.style=x.DOUBLE_QUOTED))}function Or(e){e.style===x.PLAIN&&/[\t\x7F-\xA0\u2028\u2029\uFEFF\uFFFE\uFFFF]/.test(e.node.value)&&(e.style=x.DOUBLE_QUOTED)}function Fr(e){e.style===x.PLAIN&&/^\s+$/.test(e.node.value)&&(e.style=x.DOUBLE_QUOTED)}function Pr(e){e.presenterOptions.forceQuotes&&(e.isKey||e.style!==x.PLAIN||e.node.tag===e.presenterOptions.schema.defaultScalarTag.tagName&&(e.style=e.node.value.includes(`
`)?x.DOUBLE_QUOTED:Ii(e)))}function Mr(e){if(e.style!==x.PLAIN||e.isKey)return;let i=e.node.value,t=i.indexOf(`
`)!==-1;if(!St(e.allowedStylesMask,x.LITERAL_BLOCK)){t&&(e.style=x.DOUBLE_QUOTED);return}let n=e.presenterOptions.lineWidth;if(n===-1){t&&(e.style=x.LITERAL_BLOCK);return}let a=Math.max(Math.min(n,40),n-e.shiftOfContent),s=0,r=!1;for(;s<=i.length;){let o=i.length,d=i.indexOf(`
`,s);d!==-1&&(o=d);let c=i.slice(s,o);if(c.length>a&&c[0]!==" "&&/ [^ \t]/.test(c)&&(r=!0),d===-1)break;s=d+1}r?e.style=x.FOLDED_BLOCK:t&&(e.style=x.LITERAL_BLOCK)}function Rr(e){e.style===x.PLAIN&&!St(e.allowedStylesMask,x.PLAIN)&&(e.style=Ii(e))}function Wr(e){St(e.allowedStylesMask,e.style)||(e.style=x.DOUBLE_QUOTED)}function Fe(e,i){return e|1<<i}var Br="[\\x09\\x0A\\x0D\\x20-\\x7E\\x85\\xA0-\\uD7FF\\uE000-\\uFFFD\\u{10000}-\\u{10FFFF}]",Kr="[\\n\\r]",Hr="\\uFEFF",mn="[ \\t]",Ni=`(?:(?!(?:${Kr}|${Hr}))${Br})`,Et=`(?:(?!${mn})${Ni})`,Ci="[\\x09\\x20-\\uD7FF\\uE000-\\uFFFF\\u{10000}-\\u{10FFFF}]",Di="[-?:,\\[\\]{}#&*!|>'\"%@`]",Gr="[,\\[\\]{}]",nn=Et,an=`(?:(?!${Gr})${Et})`,Vr=`(?:(?:(?!${Di})${Et})|[?:-](?=${nn}))`,Ur=`(?:(?:(?!${Di})${Et})|[?:-](?=${an}))`,zi=`(?:(?:(?![:#])${nn})|:(?=${nn}))#*`,Oi=`(?:(?:(?![:#])${an})|:(?=${an}))#*`,Fi=`(?:${mn}*${zi})*`,Pi=`(?:${mn}*${Oi})*`,Mi=`${Vr}#*${Fi}`,Ri=`${Ur}#*${Pi}`,jr=Mi,Zr=Ri,qr=`\\n+${zi}${Fi}`,Yr=`\\n+${Oi}${Pi}`,Qr=`${Mi}(?:${qr})*`,Jr=`${Ri}(?:${Yr})*`,Xr=new RegExp(`^(?:${Qr})$`,"u"),el=new RegExp(`^(?:${Jr})$`,"u"),tl=new RegExp(`^(?:${jr})$`,"u"),nl=new RegExp(`^(?:${Zr})$`,"u"),il=new RegExp(`^(?:${Ci})*$`,"u"),al=new RegExp(`^(?:${Ci}|\\n)*$`,"u"),sl=new RegExp(`^(?:${Ni}|\\n)*$`,"u"),rl=/^(?:---|\.\.\.)(?=$|[ \t\n\r])/,gn=/^(?:---|\.\.\.)(?=$|[ \t\n\r])/m;function ll(e){let i=e.node.value;if(i!==""){if(!(e.isKey?e.flowOnly?nl:tl:e.flowOnly?el:Xr).test(i)||e.shiftOfFirstLine===0&&rl.test(i))return!1;if(e.shiftOfContent===0){let n=i.indexOf(`
`);if(n!==-1){let a=i.slice(n+1);if(gn.test(a))return!1}}}let t=e.presenterOptions.schema.resolveImplicitScalarTag(i).tag.tagName;return!(!e.node.tagged&&t!==e.node.tag||!e.node.tagged&&i==="="&&t===e.presenterOptions.schema.defaultScalarTag.tagName)}function ol(e){let i=e.node.value;if(!(e.isKey?il:al).test(i)||/[ \t]\n|\n[ \t]/.test(i))return!1;if(!e.isKey&&e.shiftOfContent===0){let t=i.indexOf(`
`);if(t!==-1&&gn.test(i.slice(t+1)))return!1}return!0}function dl(e){if(e.flowOnly||!sl.test(e.node.value))return!1;let i=e.shiftOfContent-e.shiftOfParent;return!(i<1||i>9&&/^\n* /.test(e.node.value)||e.shiftOfContent===0&&gn.test(e.node.value))}function cl(e){let i=Fe(0,x.DOUBLE_QUOTED);ll(e)&&(i=Fe(i,x.PLAIN)),ol(e)&&(i=Fe(i,x.SINGLE_QUOTED)),dl(e)&&(i=Fe(Fe(i,x.LITERAL_BLOCK),x.FOLDED_BLOCK)),e.allowedStylesMask=i}function pl(e){switch(e.style){case x.PLAIN:return ul(e);case x.SINGLE_QUOTED:return hl(e);case x.LITERAL_BLOCK:return ml(e);case x.FOLDED_BLOCK:return gl(e);case x.DOUBLE_QUOTED:return fl(e)}}function ul(e){return Wi(e.node.value,e.shiftOfContent)}function hl(e){return`'${Wi(e.node.value,e.shiftOfContent).replace(/'/g,"''")}'`}function ml(e){let i=e.node.value;return"|"+Ki(i,e.shiftOfParent,e.shiftOfContent)+Hi(Bi(i,e.shiftOfContent))}function gl(e){let i=e.node.value,t=e.presenterOptions.lineWidth,n=1/0;return t!==-1&&(n=Math.max(Math.min(t,40),t-e.shiftOfContent)),">"+Ki(i,e.shiftOfParent,e.shiftOfContent)+Hi(Bi(yl(i,n),e.shiftOfContent))}function fl(e){return`"${wl(e.node.value)}"`}function Wi(e,i){let t=e.indexOf(`
`);if(t===-1)return e;let n=" ".repeat(i),a=e.slice(0,t),s=/(\n+)([^\n]*)/g;s.lastIndex=t;let r;for(;r=s.exec(e);){let o=r[1].length,d=r[2];a+=`
`.repeat(o+1)+n+d}return a}function Bi(e,i){let t=" ".repeat(i),n=0,a="",s=e.length;for(;n<s;){let r,o=e.indexOf(`
`,n);o===-1?(r=e.slice(n),n=s):(r=e.slice(n,o+1),n=o+1),r.length&&r!==`
`&&(a+=t),a+=r}return a}function bl(e){return/^\n* /.test(e)}function Ki(e,i,t){let n=bl(e)?String(t-i):"",a=e[e.length-1]===`
`;return`${n}${a&&(e[e.length-2]===`
`||e===`
`)?"+":a?"":"-"}
`}function Hi(e){return e[e.length-1]===`
`?e.slice(0,-1):e}function sn(e){return e===" "||e==="	"}function oi(e,i){if(e===""||sn(e[0]))return e;let t=/ [^ \t]/g,n,a=0,s,r=0,o=0,d="";for(;n=t.exec(e);)o=n.index,o-a>i&&(s=r>a?r:o,d+=`
${e.slice(a,s)}`,a=s+1),r=o;return d+=`
`,e.length-a>i&&r>a?d+=`${e.slice(a,r)}
${e.slice(r+1)}`:d+=e.slice(a),d.slice(1)}function yl(e,i){let t=/(\n+)([^\n]*)/g,n=e.indexOf(`
`);n===-1&&(n=e.length),t.lastIndex=n;let a=oi(e.slice(0,n),i),s=e[0]===`
`||sn(e[0]),r,o;for(;o=t.exec(e);){let d=o[1],c=o[2];r=c!==""&&sn(c[0]),a+=d+(!s&&!r&&c!==""?`
`:"")+oi(c,i),s=r}return a}var kl=/["\\\x00-\x1F\x7F-\xA0\u2028\u2029\uD800-\uDFFF\uFEFF\uFFFE\uFFFF]/gu;function vl(e){switch(e){case"\0":return"\\0";case"\x07":return"\\a";case"\b":return"\\b";case"	":return"\\t";case`
`:return"\\n";case"\v":return"\\v";case"\f":return"\\f";case"\r":return"\\r";case"\x1B":return"\\e";case'"':return'\\"';case"\\":return"\\\\";case"\x85":return"\\N";case"\xA0":return"\\_";case"\u2028":return"\\L";case"\u2029":return"\\P"}let i=e.charCodeAt(0),t=i.toString(16).toUpperCase();return i<=255?`\\x${"0".repeat(2-t.length)}${t}`:`\\u${"0".repeat(4-t.length)}${t}`}function wl(e){return e.replace(kl,vl)}var vt=10,fn={indent:2,seqNoIndent:!1,seqInlineFirst:!0,lineWidth:80,flowBracketPadding:!1,flowSkipCommaSpace:!1,flowSkipColonSpace:!1,quoteFlowKeys:!1,quoteStyle:"single",forceQuotes:!1,scalarStyleRules:Object.keys(li).map(e=>Reflect.get(li,e)),tagBeforeAnchor:!1};function xl(e){return e.tagged?e.tag:bi(e.tag)}function $l(e){let i={...fn,...e};return i.flowSkipColonSpace&&(i.quoteFlowKeys=!0),{...i,defaultScalarTagName:i.schema.defaultScalarTag.tagName,openEnded:!1}}function rn(e,i){return`
${" ".repeat(e.indent*i)}`}function Sl(e,i,t,n,a,s){return{node:i,parent:t,level:n,isKey:a,flowOnly:s,shiftOfParent:n===0?-1:e.indent*(n-1),shiftOfContent:e.indent*Math.max(1,n),shiftOfFirstLine:n===0?0:e.indent*n,presenterOptions:e,allowedStylesMask:0,style:i.style}}function El(e,i,t){let n="";for(let s=0,r=t.items.length;s<r;s+=1){let o=se(e,i,t.items[s],t,{}).text;s>0&&(n+=`,${e.flowSkipCommaSpace?"":" "}`),n+=o}let a=e.flowBracketPadding&&t.items.length>0?" ":"";return`[${a}${n}${a}]`}function di(e,i,t,n){let a="";for(let s=0,r=t.items.length;s<r;s+=1){let o=se(e,i+1,t.items[s],t,{block:!0,compact:e.seqInlineFirst,isblockseq:!0}).text;(!n||a!=="")&&(a+=rn(e,i)),o===""||vt===o.charCodeAt(0)?a+="-":a+="- ",a+=o}return a}function _l(e,i,t){let n="";for(let{key:s,value:r}of t.items){let o="";n!==""&&(o+=`,${e.flowSkipCommaSpace?"":" "}`);let d=se(e,i,s,t,{iskey:!0}),c=d.text,u=se(e,i,r,t,{}).text,f=e.flowSkipColonSpace||u===""?"":" ",h=s.kind==="scalar"&&d.noBody&&(s.tagged||s.anchor!==void 0),m=s.kind==="alias"||h?" ":"";o+=`${c}${m}:${f}${u}`,n+=o}let a=e.flowBracketPadding&&n!==""?" ":"";return`{${a}${n}${a}}`}function Al(e,i,t,n){let a="";for(let s=0,r=t.items.length;s<r;s+=1){let o="";(!n||a!=="")&&(o+=rn(e,i));let{key:d,value:c}=t.items[s],u=(d.kind==="mapping"||d.kind==="sequence")&&d.style===V.BLOCK&&d.items.length!==0||d.kind==="scalar"&&(d.style===x.LITERAL_BLOCK||d.style===x.FOLDED_BLOCK),f=u?se(e,i+1,d,t,{block:!0,compact:!0,isblockseq:!ln(e,d,i+1)}):se(e,i+1,d,t,{block:!0,compact:!0,iskey:!0}),h=f.text,m=d.kind==="scalar"&&d.value.indexOf(`
`)!==-1,g=h.length>1024&&/^[\s\S]{1025}/u.test(h),b=u||m||g;b&&(h&&vt===h.charCodeAt(0)?o+="?":o+="? "),o+=h,b&&(o+=rn(e,i));let v=se(e,i+1,c,t,{block:!0,compact:b,isblockseq:b&&!ln(e,c,i+1)}).text,k=d.kind==="scalar"&&f.noBody&&(d.tagged||d.anchor!==void 0),I=!b&&(d.kind==="alias"||k)?" ":"";v===""||vt===v.charCodeAt(0)?o+=`${I}:`:o+=`${I}: `,o+=v,a+=o}return a}function ln(e,i,t){return i.kind==="alias"?!0:i.tagged||i.anchor!==void 0||e.indent<2&&t>0}function se(e,i,t,n,a){if(t.kind==="alias")return e.openEnded=!1,{text:`*${t.anchor}`,noBody:!1};let{block:s=!1,iskey:r=!1,isblockseq:o=!1}=a,d=a.compact??!1,c=t.anchor!==void 0;ln(e,t,i)&&(d=!1);let u,f=t.tagged,h=s&&(t.kind==="mapping"||t.kind==="sequence")&&t.style===V.BLOCK&&t.items.length!==0;if(t.kind==="mapping")h?u=Al(e,i,t,d):u=_l(e,i,t);else if(t.kind==="sequence")h?e.seqNoIndent&&!o&&i>0?u=di(e,i-1,t,d):u=di(e,i,t,d):u=El(e,i,t);else{let b=Sl(e,t,n,i,r,!s);cl(b);for(let v of e.scalarStyleRules)v(b);u=pl(b),e.openEnded=(b.style===x.LITERAL_BLOCK||b.style===x.FOLDED_BLOCK)&&(t.value===`
`||t.value.endsWith(`

`)),f=t.tagged||u===""&&b.flowOnly&&n?.kind==="sequence"&&!c||b.style!==x.PLAIN&&t.tag!==e.defaultScalarTagName}(t.kind==="mapping"||t.kind==="sequence")&&!h&&(e.openEnded=!1),h&&d&&i>0&&e.indent>2&&(u=`${" ".repeat(e.indent-2)}${u}`);let m=u==="",g=u;if(f||c){let b=[],v=f?xl(t):null,k=c?`&${t.anchor}`:null;e.tagBeforeAnchor?(v!==null&&b.push(v),k!==null&&b.push(k)):(k!==null&&b.push(k),v!==null&&b.push(v));let I=u===""||u.charCodeAt(0)===vt?"":" ";g=`${b.join(" ")}${I}${u}`}return{text:g,noBody:m}}function Tl(e){return(e.kind==="sequence"||e.kind==="mapping")&&e.style===V.BLOCK&&e.items.length!==0&&!e.tagged&&e.anchor===void 0}function Ll(e){let i="";for(let t of e.directives){if(t.kind==="yaml"){i+=`%YAML ${t.version}
`;continue}let{handle:n,prefix:a}=t;i+=`%TAG ${n} ${a}
`}return i}function Il(e,i){let t=$l(i),n="",a=!1;for(let s=0;s<e.length;s+=1){let r=e[s];t.openEnded=!1;let o=Ll(r),d=o!=="",c=r.explicitStart||d||s>0&&!a;if(n+=o,r.contents===null)c&&(n+=`---
`);else if(c){let u=se(t,0,r.contents,null,{block:!0,compact:!0}).text,f=u===""?"":d||Tl(r.contents)?`
`:" ";n+=`---${f}${u}
`}else n+=se(t,0,r.contents,null,{block:!0,compact:!0}).text+`
`;a=r.explicitEnd||t.openEnded,a&&(n+=`...
`)}return n}var Nl={...fn,schema:Bs,skipInvalid:!1,noRefs:!1,flowLevel:-1,sortKeys:!1,transform:()=>{}};function Cl(e,i){let t=String(e),n=String(i);return t<n?-1:t>n?1:0}function ne(e,i={}){let t={...Nl,...i},n=Cr(e,t.schema,{noRefs:t.noRefs,skipInvalid:t.skipInvalid});if(t.flowLevel>=0&&ri(n,(a,s)=>{if(!(s.depth<t.flowLevel))return(a.kind==="sequence"||a.kind==="mapping")&&(a.style=V.FLOW),Li}),t.sortKeys){let a=t.sortKeys===!0?Cl:t.sortKeys;ri(n,s=>{s.kind==="mapping"&&s.items.sort((r,o)=>a(r.key.kind==="scalar"?r.key.value:"",o.key.kind==="scalar"?o.key.value:""))})}return t.transform(n),Il(n,{...Xt(t,Object.keys(fn)),schema:t.schema})}var Io=N.DOCUMENT,No=N.SEQUENCE,Co=N.MAPPING,Do=N.SCALAR,zo=N.ALIAS,Oo=N.POP,Fo=x.PLAIN,Po=x.SINGLE_QUOTED,Mo=x.DOUBLE_QUOTED,Ro=x.LITERAL_BLOCK,Wo=x.FOLDED_BLOCK,Bo=V.BLOCK,Ko=V.FLOW,Ho=Z.CLIP,Go=Z.STRIP,Vo=Z.KEEP;var Da=Rn(Un(),1);var Gi={address:"Bitte eine Adresse mit https:// eintragen oder einen Vorschlag w\xE4hlen.",unreachable:"Nicht erreichbar \u2013 Adresse pr\xFCfen oder sp\xE4ter nochmal versuchen.",http:"Der Server antwortet mit Fehler {status}.",not_feed:"Das ist eine Webseite, kein RSS-/Atom-Feed. Oft hei\xDFt die Adresse \u2026/feed oder \u2026/rss.",empty:"Feed gefunden, aber ohne Meldungen."},Me=class extends D{constructor(){super(...arguments);this.feed="";this.asked=""}updated(t){!t.has("feed")||this.feed===this.asked||(clearTimeout(this.timer),this.result=void 0,!(!this.feed||!this.hass)&&(this.timer=window.setTimeout(()=>this.check(this.feed),700)))}disconnectedCallback(){super.disconnectedCallback(),clearTimeout(this.timer)}async check(t){this.asked=t,this.result="busy";let n=await this.hass.callWS({type:"ambiframe/news_check",feed:t}).catch(()=>{});t===this.feed&&(this.result=n??{ok:!1,error:"unreachable"})}render(){let t=this.result;return t?t==="busy"?p`<span class="busy">${l("Pr\xFCfe Quelle \u2026")}</span>`:t.ok?p`<span class="ok">✓ ${l("{n} Meldungen von {name}",{n:t.count??0,name:t.name??""})}</span>
        <span class="latest">${l("Neueste:")} ${t.latest}</span>`:p`<span class="bad">✕ ${l(Gi[t.error??"unreachable"]??Gi.unreachable,{status:t.status??""})}</span>`:y}};Me.properties={hass:{attribute:!1},feed:{},result:{state:!0}},Me.styles=C`
    :host { display: grid; gap: 2px; font-size: 12px; grid-column: 1 / -1; }
    .busy, .latest { color: var(--secondary-text-color); }
    .latest { overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
    .ok { color: var(--success-color, #43a047); font-weight: 500; }
    .bad { color: var(--error-color, #db4437); }
  `;z("af-feed-check",Me);var Vi={not_apple_tv:"Das ist kein Apple TV aus der Apple-TV-Integration.",not_found:"Das Apple TV antwortet nicht. Ist es eingeschaltet und im selben Netz?",wrong_pin:"Der PIN stimmte nicht. Auf dem Fernseher steht jetzt ein neuer \u2013 bitte den eingeben.",pairing_failed:"Die Kopplung lie\xDF sich nicht starten. Apple TV einschalten und erneut versuchen."},Re=class extends D{constructor(){super(...arguments);this.entity="";this.busy=!1;this.error="";this.asked=""}updated(t){t.has("entity")&&this.entity!==this.asked&&this.load()}disconnectedCallback(){super.disconnectedCallback(),this.cancel()}cancel(){this.flow&&this.hass?.callWS({type:"ambiframe/airplay/pair",flow_id:this.flow,abort:!0}).catch(()=>{}),this.flow=void 0}async load(){if(this.cancel(),this.asked=this.entity,this.status=void 0,this.flow=void 0,this.error="",!this.entity||!this.hass)return;let t=this.entity,n=await this.hass.callWS({type:"ambiframe/airplay/status",entity_id:t}).catch(()=>{});t===this.entity&&(this.status=n)}async send(t){this.busy=!0,this.error="";try{let n=await this.hass.callWS({type:"ambiframe/airplay/pair",...t});n.step==="done"?(this.flow=void 0,this.status={apple_tv:!0,paired:!0}):n.step==="pin"?(this.flow=n.flow_id,this.error=Object.values(n.errors??{})[0]??""):(this.flow=void 0,this.error=n.reason??Object.values(n.errors??{})[0]??"pairing_failed")}catch{this.flow=void 0,this.error="pairing_failed"}finally{this.busy=!1}}submitPin(t){t.preventDefault();let n=this.renderRoot.querySelector("input")?.value.trim()??"";n&&this.send({flow_id:this.flow,pin:n})}render(){let t=this.status;if(!t?.apple_tv)return y;let n=this.error?p`<span class="bad">✕ ${l(Vi[this.error]??Vi.pairing_failed)}</span>`:y;return t.paired&&!this.flow?p`<span class="ok">✓ ${l("Mit Ambiframe gekoppelt")}</span>
        <button class="link" ?disabled=${this.busy} @click=${()=>{this.send({entity_id:this.entity})}}>${l("Neu koppeln")}</button>
        ${n}`:this.flow?p`<form @submit=${a=>this.submitPin(a)}>
          <span>${l("PIN vom Fernseher:")}</span>
          <input inputmode="numeric" autocomplete="one-time-code" maxlength="8" aria-label=${l("PIN vom Fernseher:")} ?disabled=${this.busy} />
          <button ?disabled=${this.busy}>${l("Koppeln")}</button>
        </form>
        ${n}`:p`<span>${l("F\xFCr AirPlay muss Ambiframe einmal mit diesem Apple TV gekoppelt werden.")}</span>
      <button ?disabled=${this.busy} @click=${()=>{this.send({entity_id:this.entity})}}>
        ${this.busy?l("Suche Apple TV \u2026"):l("Jetzt koppeln")}
      </button>
      ${n}`}};Re.properties={hass:{attribute:!1},entity:{},status:{state:!0},flow:{state:!0},busy:{state:!0},error:{state:!0}},Re.styles=C`
    :host { display: flex; flex-wrap: wrap; align-items: center; gap: 6px 10px; font-size: 12px; grid-column: 1 / -1; }
    form { display: flex; align-items: center; gap: 8px; }
    input { width: 7em; font: inherit; padding: 6px 8px; border-radius: 8px; border: 1px solid var(--divider-color, #ccc); background: var(--card-background-color, #fff); color: inherit; }
    button { font: inherit; padding: 6px 12px; border-radius: 8px; border: 1px solid var(--primary-color); background: none; color: var(--primary-color); cursor: pointer; min-height: 32px; }
    button.link { border: none; padding: 0; min-height: 0; text-decoration: underline; color: var(--secondary-text-color); }
    button:disabled { opacity: 0.5; cursor: default; }
    .ok { color: var(--success-color, #43a047); font-weight: 500; }
    .bad { color: var(--error-color, #db4437); flex-basis: 100%; }
  `;z("af-airplay-pair",Re);var Dl=new Set(["attribute","text_attribute","decimals","unit","min","max","cold","warm","refresh","radius","speed","interval","cooldown","hold_after","period","timeout","volume","event_types","quiet_action","show_if","css","typeface","from","sub","secondary","transition","watchdog","pause_minutes","ambient"]),bn=e=>e.advanced??Dl.has(e.key.split(".").pop()??""),q={displays:[],pages:[],dashboards:[],themes:[]},Be=(e,i)=>i.split(".").reduce((t,n)=>t?.[n],e),ji=(e,i,t)=>{let[n,...a]=i.split("."),s={...e??{}};return a.length?(s[n]=ji(s[n]??{},a.join("."),t),Object.keys(s[n]).length||delete s[n]):t===void 0||t===""?delete s[n]:s[n]=t,s},Ui,zl=()=>{if(customElements.get("ha-entity-picker"))return Promise.resolve(!0);let e=window;return e.loadCardHelpers?(Ui??=(async()=>{try{return await(await(await e.loadCardHelpers()).createCardElement({type:"entities",entities:[]})).constructor.getConfigElement?.(),await Promise.race([customElements.whenDefined("ha-entity-picker"),new Promise(n=>setTimeout(n,4e3))]),!!customElements.get("ha-entity-picker")}catch{return!1}})(),Ui):Promise.resolve(!1)},Ol=["state","not_state","numeric","within_days","changed"],Fl=[{key:"condition",label:"Art",type:"select",options:[["state","Zustand ist"],["not_state","Zustand ist nicht"],["numeric","Zahl \xFCber/unter"],["changed","K\xFCrzlich ge\xE4ndert"],["within_days","Termin in den n\xE4chsten Tagen"],["any_state","Eine von mehreren ist"],["time","Uhrzeit von \u2013 bis"],["or","Mindestens eine von \u2026 (oder)"],["and","Alle von \u2026 (und)"],["not","Keine von \u2026 (nicht)"],["template","Vorlage (Jinja)"],["display","Nur auf Display \u2026"],["orientation","Nur im Hoch-/Querformat"]]},{key:"after",label:"ab",type:"text",placeholder:"05:00",when:e=>e.condition==="time"},{key:"before",label:"bis",type:"text",placeholder:"11:00",when:e=>e.condition==="time"},{key:"entity",label:"Entit\xE4t",type:"entity",when:e=>Ol.includes(e.condition)},{key:"entities",label:"Entit\xE4ten",type:"entities",when:e=>e.condition==="any_state"},{key:"state",label:"Zustand",type:"text",placeholder:"on",when:e=>["state","not_state","any_state"].includes(e.condition)},{key:"minutes",label:"in den letzten \u2026 Minuten",type:"number",min:1,placeholder:"10",when:e=>e.condition==="changed"},{key:"state",label:"zu Zustand (optional)",type:"text",placeholder:"beliebig",when:e=>e.condition==="changed"},{key:"attribute",label:"Attribut (optional)",type:"text",when:e=>["state","not_state","numeric","within_days"].includes(e.condition)},{key:"above",label:"\xFCber",type:"number",when:e=>e.condition==="numeric"},{key:"below",label:"unter",type:"number",when:e=>e.condition==="numeric"},{key:"days",label:"Tage",type:"number",min:0,when:e=>e.condition==="within_days"},{key:"value_template",label:"Vorlage",type:"textarea",placeholder:"{{ is_state('person.alex', 'home') and now().hour >= 18 }}",help:"Erf\xFCllt bei true, on, Zahl \u2260 0",when:e=>e.condition==="template"},{key:"displays",label:"Displays",type:"multi",options:()=>q.displays,when:e=>e.condition==="display"},{key:"orientation",label:"Format",type:"select",options:[["landscape","Querformat"],["portrait","Hochformat"]],when:e=>e.condition==="orientation"},{key:"conditions",label:"",type:"conditions",when:e=>["and","or","not"].includes(e.condition)}],Pl=e=>{let i=t=>Array.isArray(t)?t.join("/"):String(t??"");switch(e.condition){case"state":return`${e.entity??"\u2026"} = ${i(e.state)}`;case"not_state":return`${e.entity??"\u2026"} \u2260 ${i(e.state)}`;case"numeric":return`${e.entity??"\u2026"}${e.above!==void 0?` > ${e.above}`:""}${e.below!==void 0?` < ${e.below}`:""}`;case"changed":return l("{entity} ge\xE4ndert ({n} min)",{entity:e.entity??"\u2026",n:e.minutes??10});case"within_days":return l("{entity} in {n} Tagen",{entity:e.entity??"\u2026",n:e.days??0});case"any_state":return l("eine von {n} = {state}",{n:(e.entities??[]).length,state:i(e.state)});case"time":return l("Uhrzeit {from}\u2013{to}",{from:e.after??"\u2026",to:e.before??"\u2026"});case"or":case"and":case"not":return`${l({or:"oder",and:"und",not:"nicht"}[e.condition])} (${(e.conditions??[]).length})`;case"template":return l("Vorlage");case"display":return l("nur auf {names}",{names:(e.displays??[]).map(t=>q.displays.find(([n])=>n===t)?.[1]??t).join(", ")||"\u2026"});case"orientation":return e.orientation==="portrait"?l("nur Hochformat"):l("nur Querformat");default:return l("Bedingung")}},We=class extends D{constructor(){super();this.fields=[];this.value={};this.advanced=!0;this.highlight="";this.essentials=6;this.more=!1;this.openHelp=new Set;this.openItems=new Map;this.unlocked=new Set;this.pickers=!!customElements.get("ha-entity-picker");this.addEventListener("value-changed",t=>{t.composedPath()[0]!==this&&t.stopImmediatePropagation()})}updated(t){if(!t.has("highlight")||!this.highlight)return;let n=this.renderRoot.querySelector(`.field[data-key="${CSS.escape(this.highlight)}"]`);if(!n){!this.more&&this.fields.some(s=>s.key===this.highlight)&&(this.more=!0,this.updateComplete.then(()=>this.updated(new Map([["highlight",""]]))));return}let a=this.closest("details");a&&(a.open=!0),n.scrollIntoView({block:"center",behavior:"smooth"}),n.classList.remove("hl"),n.offsetWidth,n.classList.add("hl")}connectedCallback(){super.connectedCallback(),this.pickers||zl().then(t=>this.pickers=t)}emit(t){this.value=t,this.dispatchEvent(new CustomEvent("value-changed",{detail:{value:t}}))}set(t,n){this.emit(ji(this.value,t,n))}entityInput(t,n,a,s=""){if(this.pickers&&this.hass)return p`<ha-entity-picker
        .hass=${this.hass}
        .value=${t??""}
        .includeDomains=${n}
        allow-custom-entity
        @value-changed=${d=>a(d.detail.value||void 0)}
      ></ha-entity-picker>`;let r=`ents-${(n??["alle"]).join("-")}`,o=t?this.hass?.states[t]?.attributes.friendly_name:void 0;return p`<input
        list=${r}
        .value=${t??""}
        placeholder=${s||(n?`${n.join(", ")}.\u2026`:"entity_id")}
        @change=${d=>a(d.target.value.trim()||void 0)}
      />${o?p`<div class="hint">${o}</div>`:y}`}datalists(){if(this.pickers||!this.hass)return[];let t=new Set;(s=>s.forEach(r=>{(r.type==="entity"||r.type==="entities"||r.type==="autolist")&&t.add(("domains"in r&&r.domains||["alle"]).join("-")),r.type==="conditions"&&t.add("alle")}))(this.fields);let a=Object.keys(this.hass.states).sort();return[...t].map(s=>{let r=s==="alle"?null:s.split("-"),o=r?a.filter(d=>r.includes(d.split(".")[0])):a;return p`<datalist id=${`ents-${s}`}>${o.map(d=>p`<option value=${d}>${this.hass.states[d].attributes.friendly_name??""}</option>`)}</datalist>`})}renderList(t,n,a){let s=this.openItems.get(t.key)??new Set(n.length<3?n.map((h,m)=>m):[]),r=h=>this.openItems=new Map(this.openItems).set(t.key,h),o=h=>{let m=new Set(s);m.has(h)?m.delete(h):m.add(h),r(m)},d=(h,m)=>{let g=[...n],[b]=g.splice(h,1);g.splice(h+m,0,b),r(new Set([...s].map(v=>v===h?h+m:v===h+m?h:v))),a(g)},c=h=>{r(new Set([...s].filter(m=>m!==h).map(m=>m>h?m-1:m))),a(n.filter((m,g)=>g!==h))},u=t.fields.some(h=>h.key==="enabled"&&h.type==="boolean"),f=h=>typeof h=="string"?{value:h}:h??{};return p`<div class="list">
      ${n.map(f).map((h,m)=>p`<div class="item ${s.has(m)?"open":""} ${u&&h.enabled===!1?"off":""}">
          <div class="item-head">
            <button class="item-title" aria-expanded=${s.has(m)?"true":"false"} @click=${()=>o(m)}>
              <span class="chev">›</span><span>${l(t.itemLabel?.(h,m)??`#${m+1}`)}</span>
            </button>
            <span class="tools">
              ${u?p`<label class="switch small" title=${l("Zeigen")}
                    ><input
                      type="checkbox"
                      .checked=${h.enabled!==!1}
                      @change=${g=>a(n.map((b,v)=>v===m?{...f(b),enabled:g.target.checked}:b))}
                    /><span></span
                  ></label>`:y}
              <button title=${l("nach oben")} ?disabled=${m===0} @click=${()=>d(m,-1)}>↑</button>
              <button title=${l("nach unten")} ?disabled=${m===n.length-1} @click=${()=>d(m,1)}>↓</button>
              <button title=${l("entfernen")} @click=${()=>c(m)}>✕</button>
            </span>
          </div>
          ${s.has(m)?p`<af-form
            .hass=${this.hass}
            .advanced=${this.advanced}
            .fields=${t.fields}
            .value=${h}
            @value-changed=${g=>a(n.map((b,v)=>v===m?g.detail.value:b))}
          ></af-form>`:y}
        </div>`)}
      <button
        class="add"
        @click=${()=>{r(new Set([...s,n.length])),a([...n,t.newItem?.()??{}])}}
      >+ ${l(t.addLabel??"Hinzuf\xFCgen")}</button>
    </div>`}renderField(t){let n=Be(this.value,t.key),a=!!this.inherit&&t.type!=="list"&&t.type!=="conditions",s=a&&n===void 0&&!this.unlocked.has(t.key),r=s?Be(this.inherit,t.key):n,o;switch(t.type){case"text":{let m=t.suggestions?.length?`sug-${t.key.replace(/\W/g,"-")}`:void 0;o=p`<input
            .value=${r??""}
            list=${m??y}
            placeholder=${l(t.placeholder??"")}
            @input=${g=>this.set(t.key,g.target.value||void 0)}
          />${m?p`<datalist id=${m}>${t.suggestions.map(([g,b])=>p`<option value=${g}>${l(b)}</option>`)}</datalist>`:y}`;break}case"textarea":o=p`<textarea rows="3" .value=${r??""} @input=${m=>this.set(t.key,m.target.value||void 0)}></textarea>`;break;case"number":o=p`<input
          type="number"
          .value=${r??""}
          min=${t.min??""}
          max=${t.max??""}
          step=${t.step??"any"}
          placeholder=${l(t.placeholder??"")}
          @input=${m=>{let g=m.target.value;this.set(t.key,g===""?void 0:Number(g))}}
        />`;break;case"boolean":o=p`<label class="switch"
          ><input type="checkbox" .checked=${r??t.default??!1} @change=${m=>this.set(t.key,m.target.checked)} /><span></span
        ></label>`;break;case"select":{let m=typeof t.options=="function"?t.options(this.value):t.options;o=p`<select
          @change=${g=>{let b=g.target.selectedIndex;this.set(t.key,m[b][0])}}
        >
          ${m.map(([g,b])=>p`<option ?selected=${r===g||r===void 0&&g===void 0}>${l(b)}</option>`)}
        </select>`;break}case"icon":o=customElements.get("ha-icon-picker")&&this.hass?p`<ha-icon-picker .hass=${this.hass} .value=${r??""} @value-changed=${m=>this.set(t.key,m.detail.value||void 0)}></ha-icon-picker>`:p`<div class="with-icon">
              <span class="preview">${T(r)}</span>
              <input .value=${r??""} placeholder=${l("mdi:\u2026 oder washer, car, bell \u2026")} @change=${m=>this.set(t.key,m.target.value||void 0)} />
            </div>`;break;case"color":o=p`<div class="with-icon">
          <input type="color" .value=${/^#[0-9a-f]{6}$/i.test(r??"")?r:"#f4b14a"} @input=${m=>this.set(t.key,m.target.value)} />
          <input .value=${r??""} placeholder=${l("Standard")} @change=${m=>this.set(t.key,m.target.value||void 0)} />
        </div>`;break;case"entity":o=this.entityInput(r,t.domains,m=>this.set(t.key,m),t.placeholder);break;case"entities":{let m=Array.isArray(r)?r:[];o=p`<div class="chips">
            ${m.map(g=>p`<span class="chip">${this.hass?.states[g]?.attributes.friendly_name??g}<button @click=${()=>this.set(t.key,m.filter(b=>b!==g))}>✕</button></span>`)}
          </div>
          ${this.entityInput(void 0,t.domains,g=>g&&!m.includes(g)&&this.set(t.key,[...m,g]),l("Entit\xE4t hinzuf\xFCgen \u2026"))}`;break}case"multi":{let m=Array.isArray(r)?r:[];o=p`<div class="chips">
          ${t.options(this.value,this.hass).map(([g,b])=>p`<button
              class="pick ${m.includes(g)?"on":""}"
              @click=${()=>this.set(t.key,m.includes(g)?m.filter(v=>v!==g):[...m,g])}
            >
              ${b}
            </button>`)}
        </div>`;break}case"list":o=this.renderList(t,Array.isArray(r)?r:[],m=>this.set(t.key,m));break;case"object":o=p`<div class="nested">
          <af-form .hass=${this.hass} .advanced=${this.advanced} .fields=${t.fields} .value=${r??{}} @value-changed=${m=>this.set(t.key,Object.keys(m.detail.value).length?m.detail.value:void 0)}></af-form>
        </div>`;break;case"autolist":{let m=r==="auto",g=r===void 0||r===!1||r===t.offValue,b=m?"auto":g?"off":"list";o=p`<select
            @change=${v=>{let k=v.target.value;this.set(t.key,k==="auto"?"auto":k==="off"?t.offValue??void 0:[])}}
          >
            <option value="auto" ?selected=${b==="auto"}>${l(t.autoLabel??"Automatisch")}</option>
            <option value="list" ?selected=${b==="list"}>${l("Selbst ausw\xE4hlen")}</option>
            <option value="off" ?selected=${b==="off"}>${l("Aus")}</option>
          </select>
          ${b==="list"?t.fields?this.renderList({key:t.key,label:t.label,type:"list",fields:t.fields,itemLabel:v=>v.name??v.entity??l("Eintrag")},r,v=>this.set(t.key,v)):p`<af-form
                  .hass=${this.hass}
                  .fields=${[{key:"list",label:"",type:"entities",domains:t.domains}]}
                  .value=${{list:r}}
                  @value-changed=${v=>this.set(t.key,v.detail.value.list??[])}
                ></af-form>`:y}`;break}case"yaml":o=p`<textarea
          class="code"
          rows="8"
          .value=${r===void 0?"":ne(r,{lineWidth:100})}
          @change=${m=>{let g=m.target;try{this.set(t.key,g.value.trim()?te(g.value):void 0),g.setCustomValidity("")}catch(b){g.setCustomValidity(String(b)),g.reportValidity()}}}
        ></textarea>`;break;case"conditions":o=this.renderList({key:t.key,label:t.label,type:"list",fields:Fl,addLabel:"Bedingung",itemLabel:m=>Pl(m),newItem:()=>({condition:"state",state:"on"})},Array.isArray(r)?r:[],m=>this.set(t.key,m.length?m:void 0));break}let d=["list","object","autolist","yaml","conditions","textarea","entities"].includes(t.type),c=t.help?l(t.help):"",u=c.length<=70,f=u||this.openHelp.has(t.key),h=a?s?p`<button class="scope" title=${l("Gilt f\xFCr alle Displays \u2013 hier einen eigenen Wert einstellen")} @click=${()=>this.unlocked=new Set(this.unlocked).add(t.key)}>
            ${l("Nur hier anders")}
          </button>`:p`<button
            class="scope own"
            title=${l("Eigenen Wert entfernen \u2013 wieder wie alle Displays")}
            @click=${()=>{let m=new Set(this.unlocked);m.delete(t.key),this.unlocked=m,this.set(t.key,void 0)}}
          >
            ${l("nur hier")} ↺
          </button>`:y;return p`<div class="field ${d?"wide":""} ${s?"locked":""}" data-key=${t.key}>
      ${t.label?p`<label class="lbl"
            >${l(t.label)}${c&&!u?p`<button
                  class="info ${f?"on":""}"
                  aria-expanded=${f?"true":"false"}
                  aria-label=${l("Hilfe")}
                  title=${l("Hilfe")}
                  @click=${m=>{m.preventDefault();let g=new Set(this.openHelp);g.has(t.key)?g.delete(t.key):g.add(t.key),this.openHelp=g}}
                >i</button>`:y}</label
          >`:y}
      <div class="ctl">${o}${h}</div>
      ${c&&f?p`<div class="help">${c}</div>`:y}
      ${t.type==="text"&&t.check==="feed"?p`<af-feed-check .hass=${this.hass} .feed=${r??""}></af-feed-check>`:y}
      ${t.type==="entity"&&t.check==="airplay"?p`<af-airplay-pair .hass=${this.hass} .entity=${r??""}></af-airplay-pair>`:y}
    </div>`}render(){let t=this.fields.filter(d=>!d.when||d.when(this.value)),n=this.essentials,a=d=>Be(this.value,d.key)!==void 0,s=new Set(t.filter(d=>a(d)?!0:bn(d)&&!this.advanced?!1:n-- >0)),r=t.filter(d=>!s.has(d)),o=this.more||this.advanced;return p`${this.datalists()}${t.filter(d=>s.has(d)).map(d=>this.renderField(d))}
    ${r.length?p`<button class="morebtn" aria-expanded=${o?"true":"false"} @click=${()=>this.more=!this.more}>
            <span>${o?l("Weniger"):l("Mehr")}</span><small>${o?"":r.slice(0,3).map(d=>l(d.label)).filter(Boolean).join(", ")+(r.length>3?" \u2026":"")}</small><b>${o?"\u2013":`+${r.length}`}</b>
          </button>
          ${o?p`<div class="moreset">${r.map(d=>this.renderField(d))}</div>`:y}`:y}`}};We.properties={hass:{attribute:!1},fields:{attribute:!1},value:{attribute:!1},pickers:{state:!0},advanced:{type:Boolean},highlight:{attribute:!1},essentials:{type:Number},more:{state:!0},openHelp:{state:!0},openItems:{state:!0},inherit:{attribute:!1},unlocked:{state:!0}},We.styles=C`
    :host {
      display: block;
      font-size: 13px;
      color: var(--primary-text-color);
    }
    .field {
      display: grid;
      grid-template-columns: 128px minmax(0, 1fr);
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
      font-size: 13px;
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
      width: 18px;
      height: 18px;
      flex: none;
      border-radius: 50%;
      border: 1px solid var(--divider-color, rgba(127, 127, 127, 0.35));
      background: none;
      color: var(--secondary-text-color);
      font: 600 11px/1 Georgia, serif;
      font-style: italic;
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
      color: var(--primary-color);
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
      width: 40px;
      height: 22px;
    }
    .switch input {
      opacity: 0;
      width: 0;
      height: 0;
    }
    .switch span {
      position: absolute;
      inset: 0;
      border-radius: 11px;
      background: rgba(127, 127, 127, 0.35);
      transition: background 0.2s;
      cursor: pointer;
    }
    .switch span::before {
      content: "";
      position: absolute;
      width: 16px;
      height: 16px;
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
      transform: translateX(18px);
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
      font-size: 13px;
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
      width: 10px;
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
      transform: scale(0.85);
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
      padding: 2px 8px;
      cursor: pointer;
      margin-left: 4px;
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
      font-size: 13px;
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
  `;z("af-form",We);var _t={key:"color",label:"Farbe",type:"select",options:[[void 0,"Standard"],["ink","Hell / Tinte"],["muted","Ged\xE4mpft"],["faint","Leise"],["accent","Akzent (Gold)"]]},$={key:"label",label:"\xDCberschrift",type:"text"},yn={key:"color",label:"Farbe",type:"select",options:[[void 0,"automatisch"],["accent","Akzent"],["cold","K\xFChl (blau)"],["good","Gut (gr\xFCn)"],["alert","Warnung (rot)"],["ink","Hell / Tinte"],["muted","Ged\xE4mpft"]]},Zi={key:"style",label:"Rahmen",type:"select",options:[[void 0,"Schlicht"],["card","Karte"]]},At=e=>Object.values(e?.panels??{}).filter(i=>i.component_name==="lovelace").map(i=>[`/${i.url_path}`,i.title||(i.url_path==="lovelace"?l("\xDCbersicht"):i.url_path)]).sort((i,t)=>i[1].localeCompare(t[1])),vn=(e,i=q.dashboards)=>{let t=[["/","Standard-Dashboard von Home Assistant"],...i];return e&&!t.some(([n])=>n===e)&&t.push([e,e]),t},qi={clock:[{key:"size",label:"Gr\xF6\xDFe",type:"select",options:[[void 0,"f\xFCllt das Feld"],["small","klein (Kopfzeile)"]]},{key:"font",label:"Schrift",type:"select",options:[[void 0,"Stil-Schrift"],["sans","Schlicht"]]},{key:"seconds",label:"Sekunden",type:"boolean"},{key:"style",label:"Darstellung",type:"select",options:[[void 0,"wie der Stil"],["flap","Fallblatt"],["plain","Ziffern"]]},_t],date:[{key:"style",label:"Darstellung",type:"select",options:[[void 0,"Zeile"],["card","Karte"]]},{key:"format",label:"Format",type:"select",options:[[void 0,"Montag, 12. Oktober"],["short","Mo., 12. Okt."]]},{key:"size",label:"Schriftgr\xF6\xDFe",type:"number",min:10,max:120,placeholder:"26"},_t],dayclock:[{key:"date",label:"Datum",type:"select",options:[[void 0,"mit Datum"],[!1,"ohne Datum"]]},{key:"time",label:"Uhrzeit klein dazu",type:"boolean"},_t],text:[{key:"text",label:"Text",type:"textarea",help:"Darf Vorlagen enthalten, z. B. {{ states('sensor.aussen') }} \xB0C \u2013 wird live aktualisiert."},{key:"markdown",label:"Formatierung (Markdown)",type:"boolean",help:"# Titel, - Liste, **fett**, *Akzent*, [mdi:icon], --- Linie"},{key:"typewriter",label:"Schreibmaschine",type:"boolean",help:"Text erscheint Zeichen f\xFCr Zeichen, bei jeder \xC4nderung neu",when:e=>!e.markdown},{key:"style",label:"Stil",type:"select",options:[[void 0,"Flie\xDFtext"],["label","\xDCberschrift klein"],["title","Titel"],["big","Gro\xDF"],["huge","Riesig (f\xFCllt das Feld)"]]},{key:"size",label:"Schriftgr\xF6\xDFe",type:"number",min:10,max:200},{key:"icon",label:"Icon",type:"icon"},_t],chart:[$,{key:"entities",label:"Entit\xE4ten",type:"list",addLabel:"Entit\xE4t hinzuf\xFCgen",itemLabel:e=>e.name||e.entity||"Entit\xE4t",newItem:()=>({}),fields:[{key:"entity",label:"Entit\xE4t",type:"entity"},{key:"name",label:"Name",type:"text",placeholder:"automatisch"},yn]},{key:"kind",label:"Darstellung",type:"select",options:[[void 0,"Linie"],["area","Fl\xE4che"],["bar","Balken"]]},{key:"hours",label:"Zeitraum (Stunden)",type:"number",min:1,placeholder:"24",help:"168 = eine Woche, 720 = 30 Tage"},{key:"period",label:"Ein Balken je",type:"select",options:[[void 0,"automatisch"],["hour","Stunde"],["day","Tag"]],when:e=>e.kind==="bar"},{key:"value",label:"Aktuellen Wert zeigen",type:"boolean",default:!0,when:e=>e.kind!=="bar"},{key:"min",label:"Achse von",type:"number",placeholder:"automatisch"},{key:"max",label:"Achse bis",type:"number",placeholder:"automatisch"},{key:"unit",label:"Einheit",type:"text",placeholder:"automatisch"},{key:"decimals",label:"Nachkommastellen",type:"number",min:0,max:4},Zi],gauge:[{key:"entity",label:"Entit\xE4t",type:"entity"},{key:"attribute",label:"Attribut",type:"text"},{key:"name",label:"Name",type:"text",placeholder:"automatisch"},{key:"icon",label:"Icon",type:"icon"},{key:"kind",label:"Form",type:"select",options:[[void 0,"Ring"],["half","Halbkreis"]]},{key:"min",label:"Minimum",type:"number",placeholder:"0",advanced:!1},{key:"max",label:"Maximum",type:"number",placeholder:"100",advanced:!1},{key:"unit",label:"Einheit",type:"text",placeholder:"automatisch"},{key:"decimals",label:"Nachkommastellen",type:"number",min:0,max:4},yn,{key:"severity",label:"Farbe ab Wert",type:"list",addLabel:"Stufe hinzuf\xFCgen",itemLabel:e=>l("ab {n}",{n:e.from??"?"}),newItem:()=>({from:0,color:"good"}),fields:[{key:"from",label:"ab Wert",type:"number"},yn]},Zi],image:[{key:"url",label:"Bild-Link",type:"text",placeholder:"https://\u2026, /local/bild.jpg oder media-source://\u2026",help:"Darf eine Vorlage sein, z. B. /local/{{ states('input_select.motiv') }}.jpg"},{key:"entity",label:"\u2026 oder Bild einer Entit\xE4t",type:"entity",when:e=>!e.url,help:"Person, image.*, Kamera, Medienplayer \u2026"},{key:"fit",label:"Einpassen",type:"select",options:[[void 0,"F\xFCllen (zuschneiden)"],["contain","Ganz zeigen"]]},{key:"refresh",label:"Neu laden alle (s)",type:"number",min:0,placeholder:"nie"},{key:"caption",label:"Bildunterschrift",type:"text",help:"Darf eine Vorlage sein."},{key:"radius",label:"Eckenradius (px)",type:"number",min:0,placeholder:"28"}],weather:[{key:"entity",label:"Wetter",type:"entity",domains:["weather"]},{key:"variant",label:"Darstellung",type:"select",options:[[void 0,"Jetzt (gro\xDF)"],["card","Karte mit 4 Stunden"],["hourly","Stunden-Kurve"],["daily","N\xE4chste Tage"],["rain","Regen-Vorschau"],["line","Eine Zeile"]]},{key:"name",label:"Ortsname",type:"text",when:e=>e.variant==="card"},{key:"hours",label:"Stunden",type:"number",min:2,max:48,when:e=>e.variant==="hourly"||e.variant==="rain"},{key:"days",label:"Tage",type:"number",min:1,max:7,when:e=>e.variant==="daily"},{key:"rain_sensor",label:"Regensensor",type:"entity",domains:["binary_sensor"],when:e=>e.variant==="rain"},{key:"threshold",label:"Regen ab %",type:"number",min:0,max:100,when:e=>e.variant==="rain"},{...$,when:e=>e.variant==="hourly"||e.variant==="daily"}],value:[{key:"entity",label:"Entit\xE4t",type:"entity"},{key:"attribute",label:"Attribut",type:"text"},{key:"name",label:"Name",type:"text"},{key:"style",label:"Darstellung",type:"select",options:[[void 0,"Schlicht"],["card","Karte"],["huge","Riesig (f\xFCllt das Feld)"]]},{...$,when:e=>e.style==="card"},{key:"icon",label:"Icon",type:"icon"},{key:"unit",label:"Einheit",type:"text",placeholder:"automatisch"},{key:"decimals",label:"Nachkommastellen",type:"number",min:0,max:4},{key:"cold",label:"Kalt unter",type:"number",help:"Wert wird blau, wenn er darunter liegt."},{key:"sub",label:"Unterzeile",type:"object",when:e=>e.style==="card",fields:[{key:"entity",label:"Entit\xE4t",type:"entity"},{key:"suffix",label:"Text danach",type:"text",placeholder:"% Luftfeuchte"}]},{key:"secondary",label:"Weitere Werte",type:"list",when:e=>e.style==="card",addLabel:"Wert",itemLabel:e=>e.name??e.entity??"Wert",fields:[{key:"name",label:"Name",type:"text"},{key:"entity",label:"Entit\xE4t",type:"entity"},{key:"decimals",label:"Nachkommastellen",type:"number",min:0,max:4}]}],rooms:[{key:"rooms",label:"R\xE4ume",type:"list",addLabel:"Raum",itemLabel:e=>e.name??"Raum",fields:[{key:"name",label:"Name",type:"text"},{key:"temperature",label:"Temperatur",type:"entity",domains:["sensor","climate"]},{key:"humidity",label:"Luftfeuchte",type:"entity",domains:["sensor"]},{key:"climate",label:"Heizung",type:"entity",domains:["climate"]},{key:"windows",label:"Fenster",type:"entities",domains:["binary_sensor"]}]},{key:"advice",label:"Luftfeuchte bewerten (l\xFCften, zu trocken)",type:"boolean"},{key:"cold",label:"Kalt unter \xB0C",type:"number",placeholder:"16"},{key:"warm",label:"Warm \xFCber \xB0C",type:"number",placeholder:"26"},{key:"columns",label:"Spalten",type:"number",min:1,max:6,placeholder:"3"}],status:[$,{key:"windows",label:"Offene Fenster & T\xFCren",type:"autolist",autoLabel:"Alle Fenster- und T\xFCrsensoren",fields:[{key:"entity",label:"Sensor",type:"entity",domains:["binary_sensor"]},{key:"name",label:"Name",type:"text"},{key:"room",label:"Raum",type:"text"}]},{key:"appliances",label:"Laufende Ger\xE4te",type:"list",addLabel:"Ger\xE4t",itemLabel:e=>e.name??e.entity??"Ger\xE4t",fields:[{key:"entity",label:"L\xE4uft-Entit\xE4t",type:"entity"},{key:"name",label:"Name",type:"text"},{key:"icon",label:"Icon",type:"icon"}]},{key:"lights",label:"Lichter an",type:"select",options:[["auto","z\xE4hlen"],[void 0,"nicht zeigen"]]},{key:"waste",label:"M\xFCllkalender",type:"entity",domains:["calendar"]},{key:"waste_days",label:"M\xFCll zeigen ab Tagen",type:"number",min:0,max:7,placeholder:"2"},{key:"max",label:"H\xF6chstens Eintr\xE4ge",type:"number",min:1,max:10,placeholder:"5"},{key:"calm_title",label:"Text wenn alles ruhig",type:"text",placeholder:"Alles ruhig"}],calendar:[{key:"entity",label:"Kalender",type:"entity",domains:["calendar"]},{key:"variant",label:"Darstellung",type:"select",options:[[void 0,"Karte"],["line","Zeile"]]},{key:"waste",label:"Ist M\xFCllkalender",type:"boolean"},{key:"days",label:"Nur zeigen bis Tage",type:"number",min:0},$,{key:"icon",label:"Icon",type:"icon"}],infoline:[{key:"items",label:"Teile",type:"list",addLabel:"Teil",itemLabel:e=>e.name??e.text??{weather:"Wetter",calendar:"Termin",entity:"Wert",text:"Text",waste:"M\xFClltonnen",status:"Hinweis",device:"Ger\xE4t",media:"Wiedergabe",agenda:"N\xE4chster Termin"}[e.type]??"Teil",newItem:()=>({type:"entity"}),fields:[{key:"type",label:"Art",type:"select",options:[["weather","Wetter"],["calendar","Termin"],["waste","M\xFClltonnen (im Wechsel)"],["entity","Wert"],["text","Text"],["status","Hinweis \u2013 nur wenn zutreffend (z. B. Regen)"],["device","Ger\xE4t l\xE4uft \u2013 mit Restzeit"],["media","Wiedergabe (z. B. Apple TV)"],["agenda","N\xE4chster Termin"]]},{key:"entity",label:"Entit\xE4t",type:"entity",when:e=>!["text","waste","media"].includes(e.type)},{key:"entities",label:"Player",type:"entities",domains:["media_player"],when:e=>e.type==="media"},{key:"entities",label:"Kalender",type:"entities",domains:["calendar"],help:"Leer = die ersten Kalender automatisch",when:e=>e.type==="agenda"},{key:"hours",label:"Termine der n\xE4chsten \u2026 Stunden",type:"number",min:1,max:72,placeholder:"24",when:e=>e.type==="agenda"},{key:"state",label:"Zeigen bei Zustand",type:"text",placeholder:"on",when:e=>e.type==="status"},{key:"state",label:"L\xE4uft bei Zustand",type:"text",placeholder:"on, run, running \u2026",help:"Leer = \xFCbliche \u201El\xE4uft\u201C-Zust\xE4nde",when:e=>e.type==="device"},{key:"text",label:"Text",type:"text",placeholder:"Es regnet",when:e=>e.type==="status"},{key:"remaining",label:"Restzeit oder Endzeit",type:"entity",domains:["sensor"],when:e=>e.type==="device"},{key:"progress",label:"Fortschritt %",type:"entity",domains:["sensor"],when:e=>e.type==="device"},{key:"detail",label:"Zusatz",type:"entity",help:"z. B. aktueller Raum des Saugers",when:e=>e.type==="device"},{key:"show_end",label:"Endzeit statt Restzeit",type:"boolean",when:e=>e.type==="device"},{key:"list",label:"Nur wenn eine davon an ist",type:"list",addLabel:"Entit\xE4t",help:"z. B. Fenster \u2013 die offenen werden genannt",itemLabel:e=>e.name??e.entity??"Entit\xE4t",newItem:()=>({}),fields:[{key:"entity",label:"Entit\xE4t",type:"entity",domains:["binary_sensor","input_boolean","switch"]},{key:"name",label:"Name",type:"text"}],when:e=>e.type==="status"},{key:"show_if",label:"Nur zeigen, wenn",type:"conditions"},{key:"days",label:"Nur wenn in Tagen",type:"number",when:e=>e.type==="calendar"},{key:"days",label:"Tonnen der n\xE4chsten \u2026 Tage",type:"number",min:0,placeholder:"7",when:e=>e.type==="waste"},{key:"bins",label:"Tonnen",type:"list",addLabel:"Tonne",help:"Leer = alle M\xFCll-Sensoren (\u2026_tage) automatisch",itemLabel:e=>e.name??e.entity??"Tonne",newItem:()=>({}),fields:[{key:"name",label:"Name",type:"text"},{key:"entity",label:"Tage-Sensor",type:"entity",domains:["sensor"]},{key:"color",label:"Farbe",type:"color"}],when:e=>e.type==="waste"},{key:"name",label:"Name",type:"text",when:e=>["entity","device","media"].includes(e.type)},{key:"icon",label:"Icon",type:"icon",when:e=>["entity","status","device","media","agenda"].includes(e.type)},{key:"text",label:"Text",type:"text",when:e=>e.type==="text"}]}],camera:[{key:"entity",label:"Kamera",type:"entity",domains:["camera","image"],when:e=>!e.url},{key:"url",label:"\u2026 oder Webcam-Link",type:"text",placeholder:"https://\u2026 (Bild, MJPEG, .m3u8 oder YouTube)",suggestions:ut,help:"\xD6ffentliche Kamera statt HA-Kamera \u2013 Vorschl\xE4ge per Klick ins Feld"},{key:"mode",label:"Modus",type:"select",options:[[void 0,"Live"],["snapshot","Standbild"]],when:e=>!e.url},{key:"refresh",label:"Standbild neu laden (s)",type:"number",min:0,when:e=>!e.url&&e.mode==="snapshot"},{key:"refresh",label:"Bild neu laden (s)",type:"number",min:10,placeholder:"60",when:e=>!!e.url},{key:"title",label:"Bildunterschrift",type:"text"},{key:"text",label:"Text aus Entit\xE4t",type:"entity",help:"z. B. KI-Analyse der Kamera"},{key:"radius",label:"Eckenradius",type:"number",min:0,max:60,placeholder:"28"}],pet:[{key:"name",label:"Name",type:"text",placeholder:"Polly"},{key:"visits",label:"Z\xE4hler \u201Eheute\u201C",type:"entity",domains:["sensor","counter"],help:"z. B. Katzenklo-Besuche, setzt sich t\xE4glich zur\xFCck"},{key:"unit",label:"Bezeichnung",type:"text",placeholder:"Besuche heute"},{key:"days",label:"Verlauf (Tage)",type:"number",min:0,max:31,placeholder:"7"},{key:"icon",label:"Icon",type:"icon"},$],balance:[{key:"switch_hour",label:"Heute ab (Uhr)",type:"number",min:0,max:24,placeholder:"18",help:"Davor zeigt die Bilanz den Vortag"},{key:"groups",label:"Gruppen (YAML)",type:"yaml",help:`- label: Strom
  rows:
    - {name: Wohnung, entity: sensor.\u2026, price: 0.37}
    - {name: Trockner, entity: sensor.\u2026, cost: sensor.\u2026, hide_zero: true}`},{key:"period",label:"Zeitraum",type:"select",options:[[void 0,"Tag (gestern, ab \u201EHeute ab\u201C der laufende)"],["week","Woche (R\xFCckblick, sonntags ab \u201EHeute ab\u201C die laufende)"]]},{key:"profile.entity",label:"Stundenverlauf: Verbrauch",type:"entity",domains:["sensor"],help:"Z\xE4hler (kWh) \u2013 zeigt, wann wie viel Strom lief"},{key:"profile.solar",label:"Stundenverlauf: PV",type:"entity",domains:["sensor"],help:"Erzeugung (kWh) \u2013 wird dar\xFCbergelegt"},{key:"compare",label:"Vergleich mit dem Durchschnitt",type:"boolean",default:!0,help:"Tagesbilanz: \xD8 der 7 Tage davor, Wochenr\xFCckblick: \xD8 der 4 Wochen davor"},$],qr:[{key:"ssid",label:"Netzname (SSID)",type:"text"},{key:"password",label:"Passwort",type:"text"},{key:"encryption",label:"Verschl\xFCsselung",type:"select",options:[[void 0,"WPA/WPA2/WPA3"],["WEP","WEP"],["nopass","Offen"]]},{key:"hidden",label:"Verstecktes Netz",type:"boolean"},{key:"show_password",label:"Passwort zus\xE4tzlich als Text",type:"boolean"},{key:"hint",label:"Hinweis",type:"text",placeholder:"Handy-Kamera auf den Code halten"},{key:"image",label:"Eigenes QR-Bild",type:"text",placeholder:"/local/gaeste-wlan.png",help:"Statt Netzname und Passwort ein fertiges QR-Bild, z. B. aus der Fritzbox (Link oder data:image/\u2026)",advanced:!0},$],job:[$,{key:"title",label:"Name des Auftrags",type:"entity"},{key:"progress",label:"Fortschritt (%)",type:"entity",domains:["sensor"]},{key:"remaining",label:"Restzeit",type:"entity",domains:["sensor"]},{key:"end",label:"Endzeit",type:"entity",domains:["sensor"]},{key:"layer",label:"Schicht",type:"entity",domains:["sensor"]},{key:"layers",label:"Schichten gesamt",type:"entity",domains:["sensor"]},{key:"status",label:"Status",type:"entity"},{key:"temps",label:"Temperaturen",type:"list",addLabel:"Temperatur",itemLabel:e=>e.name??"Temperatur",newItem:()=>({}),fields:[{key:"name",label:"Name",type:"text"},{key:"entity",label:"Entit\xE4t",type:"entity",domains:["sensor"]}]}],summary:[{key:"style",label:"Darstellung",type:"select",options:[[void 0,"Ohne Rahmen"],["card","Karte"]]},{key:"size",label:"Schriftgr\xF6\xDFe Punkte (px)",type:"number",min:14,max:40,placeholder:"22"},$],newsvideo:[$,{key:"source",label:"Sendung",type:"select",options:[[void 0,"tagesschau in 100 Sekunden"]],help:"Die neueste Ausgabe, stumm und in Dauerschleife \u2013 erscheint mehrmals am Tag neu."},{key:"layout",label:"Anordnung",type:"select",options:[[void 0,"Schlagzeilen neben dem Video"],["below","Schlagzeilen unter dem Video"],["fullscreen","Bildschirmf\xFCllend (nur Video, bis an die R\xE4nder)"]]},{key:"headlines",label:"Schlagzeilen dazu",type:"boolean",default:!0,when:e=>e.layout!=="fullscreen"},{key:"until_end",label:"Weiter erst nach dem Video",type:"boolean",help:"Die Seite bleibt, bis das Video zu Ende ist \u2013 statt nach ihrer festen Dauer (h\xF6chstens 5 Minuten). Spielt das Ger\xE4t nicht ab, geht es gleich weiter."},{key:"feeds",label:"Quellen der Schlagzeilen",type:"list",addLabel:"Quelle",help:"Leer = tagesschau.",itemLabel:e=>ce.find(([i])=>i===e.value)?.[1]??e.value??"Quelle",newItem:()=>({value:"tagesschau"}),fields:[{key:"value",label:"Quelle",type:"text",check:"feed",suggestions:ce,placeholder:"tagesschau \u2026 oder https://\u2026"}],when:e=>e.headlines!==!1&&e.layout!=="fullscreen"},{key:"max",label:"Schlagzeilen",type:"number",min:1,max:12,placeholder:"5",when:e=>e.headlines!==!1&&e.layout!=="fullscreen"}],news:[{key:"variant",label:"Darstellung",type:"select",options:[[void 0,"Gro\xDFbild mit Schlagzeile"],["list","Liste mit Vorschaubildern"],["ticker","Laufband"]]},{key:"feeds",label:"Quellen",type:"list",addLabel:"Quelle",help:"Vorschlag w\xE4hlen (z. B. bbc, guardian, tagesschau) oder die Adresse eines beliebigen RSS-/Atom-Feeds eintragen. Leer = Quellen in der Sprache der Anzeige.",itemLabel:e=>ce.find(([i])=>i===e.value)?.[1]??e.value??"Quelle",newItem:()=>({value:ke()[0]}),fields:[{key:"value",label:"Quelle",type:"text",check:"feed",suggestions:ce,placeholder:"bbc, tagesschau \u2026 oder https://\u2026"}]},{key:"interval",label:"Wechsel nach (s)",type:"number",min:5,placeholder:"14",when:e=>!e.variant},{key:"max",label:"Meldungen",type:"number",min:1,max:30,placeholder:"8"},{key:"speed",label:"Tempo (px/s)",type:"number",min:10,max:200,placeholder:"45",when:e=>e.variant==="ticker"},$],today:[{key:"calendars",label:"Kalender",type:"entities",domains:["calendar"],help:"Leer = die ersten Kalender automatisch"},{key:"weather",label:"Wetter",type:"entity",domains:["weather"]},$],daily:[{key:"kind",label:"Inhalt",type:"select",options:[[void 0,"Wikipedia-Artikel des Tages"],["quote","Zitat"]]},{key:"language",label:"Wikipedia-Sprache",type:"select",options:[[void 0,"wie die Anzeige"],["de","Deutsch"],["en","English"],["sv","Svenska"]],help:"Einen \u201EArtikel des Tages\u201C gibt es nur in diesen Sprachen.",when:e=>e.kind!=="quote"},{key:"source",label:"Quelle",type:"select",options:[[void 0,"wie die Anzeige"],["wikiquote","Wikiquote \xB7 Deutsch, Zitat der Woche"],["zenquotes","ZenQuotes \xB7 English, quote of the day"]],when:e=>e.kind==="quote"},{key:"image",label:"Bild",type:"select",options:[[void 0,"Mit Bild"],[!1,"Ohne Bild"]],when:e=>e.kind!=="quote"},$],timer:[{key:"entities",label:"Timer",type:"entities",domains:["timer"],help:"Leer = alle Timer aus HA (Helfer \u2192 Timer)"},{key:"presets",label:"Schnellstart (Minuten)",type:"text",placeholder:"5, 10, 15",help:"Kn\xF6pfe zum Starten, durch Komma getrennt \u2013 leer lassen f\xFCr keine"},{key:"target",label:"Schnellstart startet",type:"entity",domains:["timer"],placeholder:"erster Timer"},{key:"show_idle",label:"Ruhende Timer zeigen",type:"boolean"},$],board:[{key:"entities",label:"Nachrichten",type:"entities",domains:["input_text","text","sensor"],help:"Leer = Textspeicher mit \u201Epinnwand\u201C, \u201Enachricht\u201C oder \u201Enotiz\u201C im Namen"},{key:"expire_hours",label:"Ausblenden nach (Stunden)",type:"number",min:0,placeholder:"nie"},{key:"size",label:"Schriftgr\xF6\xDFe (px)",type:"number",min:14,max:120,placeholder:"30"},{key:"empty_text",label:"Text ohne Nachricht",type:"text",placeholder:"Keine Nachrichten"},$],countdown:[{key:"items",label:"Ereignisse",type:"list",addLabel:"Ereignis",itemLabel:e=>e.name??e.date??e.entity??"Ereignis",fields:[{key:"name",label:"Name",type:"text",placeholder:"Urlaub"},{key:"date",label:"Datum",type:"text",placeholder:"2026-12-24",help:"Oder unten eine Entit\xE4t w\xE4hlen"},{key:"entity",label:"Entit\xE4t",type:"entity",domains:["input_datetime","sensor","calendar"],help:"Datum-Helfer, Zeitstempel oder Kalender (n\xE4chster Termin)"},{key:"icon",label:"Symbol",type:"icon"}]},{key:"max",label:"H\xF6chstens",type:"number",min:1,max:12,placeholder:"5"},{key:"show_past",label:"Vergangene zeigen",type:"boolean"},$],departures:[{key:"entities",label:"Sensoren",type:"entities",domains:["sensor"],help:"Von einer \xD6PNV-Integration (z. B. HAFAS, DB, Wiener Linien) \u2013 leer = automatisch"},{key:"lines",label:"Nur diese Linien",type:"text",placeholder:"S1, 42"},{key:"walk",label:"Fu\xDFweg (Minuten)",type:"number",min:0,max:60,placeholder:"0",help:"Abfahrten, die nicht mehr erreichbar sind, ausblenden"},{key:"max",label:"H\xF6chstens",type:"number",min:1,max:15,placeholder:"6"},{key:"show_platform",label:"Gleis zeigen",type:"boolean"},{key:"flap",label:"Fallblatt-Tafel",type:"select",options:[[void 0,"wie der Stil"],[!0,"an"],[!1,"aus"]]},{key:"attribute",label:"Attribut mit der Liste",type:"text",placeholder:"automatisch"},$],notifications:[{key:"max",label:"H\xF6chstens",type:"number",min:1,max:30,placeholder:"8"},{key:"photo",label:"Gro\xDFes Bild der neuesten",type:"boolean",default:!0,help:"Kamerabild (Klingel, Bewegung) oder Bild der Entit\xE4t, sonst ein Zeichen."},$],doorlog:[{key:"max",label:"H\xF6chstens",type:"number",min:1,max:20,placeholder:"4",help:"HA merkt sich die letzten 20 Klingel- und Kamera-Momente mit Bild."},$],map:[{key:"entities",label:"Personen und Fahrzeuge",type:"entities",domains:["person","device_tracker"],help:"Leer = alle Personen mit Standort. Autos als device_tracker hinzuf\xFCgen."},{key:"exclude",label:"Ausblenden",type:"entities",domains:["person","device_tracker"],help:"Erscheinen nie \u2013 auch wenn oben niemand gew\xE4hlt ist (dann alle Personen)"},{key:"away_only",label:"Nur wer unterwegs ist",type:"boolean",help:"Wer zu Hause ist, verschwindet von der Karte"},{key:"tags",label:"Namensschilder",type:"select",options:[[void 0,"Name, Ort und seit wann"],["name","nur Name"],["none","keine"]]},{key:"routes",label:"Strecken",type:"entities",domains:["sensor"],help:"Reisezeit-Sensoren (z. B. Waze) \u2013 die Strecke wird eingezeichnet. Start- und Zieladresse gehen daf\xFCr einmal an OpenStreetMap (Nominatim, OSRM)."},{key:"zone",label:"Zuhause einzeichnen",type:"select",options:[[void 0,"ja"],[!1,"nein"]]},{key:"max_zoom",label:"H\xF6chstens so nah",type:"select",options:[[12,"Stadt"],[14,"Viertel"],[void 0,"Stra\xDFe"],[17,"Haus"]]},{key:"map",label:"Karte",type:"select",options:[[void 0,"wie die Anzeige"],["light","Hell"],["dark","Dunkel"],["osm","Farbig"]]},{key:"map_url",label:"Eigene Karte (Adresse)",type:"text",placeholder:"https://\u2026/{z}/{x}/{y}.png",advanced:!0},$],todo:[{key:"entity",label:"Liste",type:"entity",domains:["todo"],placeholder:"erste Liste"},{key:"check",label:"Antippen hakt ab",type:"select",options:[[void 0,"ja (4 s zur\xFCcknehmbar)"],[!1,"nein, nur anzeigen"]]},{key:"max",label:"H\xF6chstens",type:"number",min:1,max:30,placeholder:"8"},{key:"show_completed",label:"Erledigte zeigen",type:"boolean"},{key:"size",label:"Schriftgr\xF6\xDFe (px)",type:"number",min:14,max:80,placeholder:"26"},{key:"empty_text",label:"Text ohne Eintr\xE4ge",type:"text",placeholder:"Alles erledigt"},$],commute:[{key:"routes",label:"Ziele",type:"list",addLabel:"Ziel",itemLabel:e=>e.name??e.entity??"Ziel",fields:[{key:"entity",label:"Reisezeit-Sensor",type:"entity",domains:["sensor"],help:"Z. B. von Waze Travel Time (Minuten)"},{key:"name",label:"Name",type:"text",placeholder:"B\xFCro"},{key:"arrive",label:"Ankommen um",type:"text",placeholder:"08:00",help:"Dann steht dort \u201Elosfahren bis \u2026\u201C"},{key:"usual",label:"Normal (Minuten)",type:"number",min:1,help:"Ab 5 min mehr wird die Zeit rot"}]},$],radar:[{key:"zoom",label:"Zoom",type:"select",options:[[4,"Land"],[5,"Region"],[6,"Umgebung"],[void 0,"Nah"]]},{key:"map",label:"Karte",type:"select",options:[[void 0,"wie die Anzeige"],["light","Hell"],["dark","Dunkel"],["osm","Farbig"]]},{key:"map_url",label:"Eigene Karte (Adresse)",type:"text",placeholder:"https://\u2026/{z}/{x}/{y}.png",advanced:!0},{key:"frames",label:"Zeitraum",type:"select",options:[[1,"Nur aktuell"],[3,"30 Minuten"],[void 0,"1 Stunde"],[13,"2 Stunden"]]},{key:"speed",label:"Bildwechsel (ms)",type:"number",min:150,max:3e3,placeholder:"500"},{key:"latitude",label:"Breite",type:"number",step:.01,placeholder:"Zuhause"},{key:"longitude",label:"L\xE4nge",type:"number",step:.01,placeholder:"Zuhause"},$],sky:[{key:"show",label:"Zeigen",type:"select",options:[[void 0,"Sonne und Mond"],["sun","Nur Sonne"],["moon","Nur Mond"]]},{key:"latitude",label:"Breite",type:"number",step:.01,placeholder:"Zuhause"},{key:"longitude",label:"L\xE4nge",type:"number",step:.01,placeholder:"Zuhause"},$],air:[{key:"entities",label:"Sensoren",type:"list",addLabel:"Sensor",itemLabel:e=>e.name??e.entity??"Sensor",fields:[{key:"entity",label:"Sensor",type:"entity",domains:["sensor"]},{key:"name",label:"Name",type:"text"},{key:"kind",label:"Art",type:"select",options:[[void 0,"automatisch"],["pollen","Pollen"],["aqi","Luftqualit\xE4tsindex"],["pm25","Feinstaub PM2,5"],["pm10","Feinstaub PM10"],["ozone","Ozon"],["no2","Stickstoffdioxid"]]},{key:"scale",label:"Pollen-Skala",type:"select",options:[[void 0,"0\u20133 (DWD)"],[5,"0\u20135"]]}]},{key:"only_elevated",label:"Nur erh\xF6hte Werte",type:"boolean"},{key:"max",label:"H\xF6chstens",type:"number",min:1,max:15,placeholder:"8"},$],analog:[{key:"face",label:"Zifferblatt",type:"select",options:[[void 0,"Schlicht"],["bahnhof","Bahnhofsuhr"],["elegant","Elegant (r\xF6mische Ziffern)"],["punkte","Punkte (modern)"]]},{key:"seconds",label:"Sekundenzeiger",type:"boolean",default:!0},{key:"numbers",label:"Ziffern",type:"select",options:[[void 0,"wie das Zifferblatt"],[!0,"an"],[!1,"aus"]]}],wordclock:[{key:"face",label:"Front",type:"select",options:[[void 0,"wie die Seite"],["black","Schwarz"],["white","Wei\xDF"],["brass","Messing"],["copper","Kupfer"],["accent","Akzentfarbe"]]},{key:"color",label:"Leuchtfarbe",type:"color",help:"Leer = passend zur Front"},{key:"font",label:"Schrift",type:"select",options:[[void 0,"Text-Schrift (schlicht)"],["display","Uhr-Schrift des Stils"]]},{key:"glow",label:"Leuchten",type:"boolean",default:!0},{key:"dots",label:"Minutenpunkte",type:"boolean",default:!0},{key:"prefix",label:"\u201EEs ist\u201C zeigen",type:"boolean",default:!0},{key:"language",label:"Sprache",type:"select",options:[[void 0,"wie die Anzeige"],["de","Deutsch"],["en","English"],["nl","Nederlands"],["fr","Fran\xE7ais"]]}],pixel:[{key:"items",label:"Infos",type:"list",addLabel:"Info",help:"Leer = Uhrzeit, Wetter und Datum",itemLabel:e=>e.text??e.entity??e.type??"Info",fields:[{key:"type",label:"Art",type:"select",options:[[void 0,"Wert einer Entit\xE4t oder Text"],["time","Uhrzeit"],["date","Datum"]]},{key:"entity",label:"Entit\xE4t",type:"entity",when:e=>!e.type},{key:"attribute",label:"Attribut",type:"text",when:e=>!e.type},{key:"text",label:"Fester Text",type:"text",when:e=>!e.type},{key:"icon",label:"Pixel-Symbol",type:"select",options:[[void 0,"automatisch"],...Object.keys(jn).map(e=>[e,e])]},{key:"unit",label:"Einheit",type:"text",when:e=>!e.type},{key:"decimals",label:"Nachkommastellen",type:"number",min:0,max:3,when:e=>!e.type},{key:"color",label:"Textfarbe",type:"color"}]},{key:"interval",label:"Wechsel nach (s)",type:"number",min:2,max:120,placeholder:"6"},{key:"frame",label:"Schwarzes Geh\xE4use",type:"boolean",default:!0}],hometiles:[{key:"label",label:"\xDCberschrift",type:"text",placeholder:"z. B. Eingang"},{key:"entities",label:"Ger\xE4te",type:"entities",domains:["light","switch","fan","lock","cover","climate","media_player","input_boolean","sensor"],help:"Eingeschaltete erscheinen hell. Antippen schaltet Licht, Schalter und Ventilatoren um."}],pills:[],card:[{key:"card",label:"Lovelace-Karte (YAML)",type:"yaml",help:"Jede Karte aus dem Dashboard, z. B. type: entities \u2026"}],price:[$,{key:"entity",label:"Aktueller Preis",type:"entity",domains:["sensor"],help:"Optional \u2013 sonst aus dem Tibber-Verlauf."},{key:"home",label:"Tibber-Zuhause",type:"text",placeholder:"erstes"},{key:"window",label:"G\xFCnstigstes Fenster (h)",type:"number",min:1,max:6,placeholder:"2"},{key:"tomorrow",label:"Morgen anzeigen",type:"boolean",default:!0},{key:"note",label:"Fu\xDFnote",type:"text"}],power:[$,{key:"consumption_first",label:"Verbrauch zuerst",type:"boolean",help:"Verbrauch links, Erzeugung rechts"},{key:"production",label:"Erzeugung (W)",type:"list",addLabel:"Quelle",itemLabel:e=>e.name??e.entity??"Quelle",fields:[{key:"name",label:"Name",type:"text"},{key:"entity",label:"Leistung",type:"entity",domains:["sensor"]}]},{key:"consumption",label:"Verbrauch",type:"object",fields:[{key:"name",label:"Name",type:"text",placeholder:"Verbrauch"},{key:"entity",label:"Leistung (W)",type:"entity",domains:["sensor"]}]},{key:"forecast",label:"Prognose heute (kWh)",type:"entity",domains:["sensor"]},{key:"forecast_remaining",label:"Prognose Rest (kWh)",type:"entity",domains:["sensor"]},{key:"extra",label:"Zusatzwert",type:"entity",domains:["sensor"]},{key:"extra_name",label:"Zusatzwert Name",type:"text"}],car:[{key:"name",label:"Name",type:"text"},{key:"battery",label:"Akku %",type:"entity",domains:["sensor"]},{key:"range",label:"Reichweite",type:"entity",domains:["sensor"]},{key:"location",label:"Standort",type:"entity",domains:["device_tracker","person"]},{key:"charging",label:"L\xE4dt",type:"entity",domains:["binary_sensor"]},{key:"plugged",label:"Angesteckt",type:"entity",domains:["binary_sensor"]},{key:"charger_power",label:"Ladeleistung",type:"entity",domains:["sensor"]},{key:"time_full",label:"Voll um",type:"entity",domains:["sensor"]},{key:"lock",label:"Schloss",type:"entity",domains:["lock"]},{key:"limit",label:"Ladelimit",type:"entity",domains:["number","sensor"]},{key:"inside_temp",label:"Innentemperatur",type:"entity",domains:["sensor"]},{key:"outside_temp",label:"Au\xDFentemperatur",type:"entity",domains:["sensor"]},{key:"odometer",label:"Kilometerstand",type:"entity",domains:["sensor"]},{key:"tires",label:"Reifendruck",type:"entities",domains:["sensor"],help:"Vier Sensoren (vorne links, vorne rechts, hinten links, hinten rechts); psi wird in bar umgerechnet"},{key:"image",label:"Bild",type:"text",placeholder:"/local/auto.png",help:"Eigenes Bild statt des Symbols, z. B. aus /config/www"}],persons:[$,{key:"persons",label:"Personen",type:"list",addLabel:"Person",itemLabel:e=>e.name??e.entity??"Person",fields:[{key:"entity",label:"Person",type:"entity",domains:["person","device_tracker"]},{key:"name",label:"Name",type:"text"},{key:"location",label:"Ortsangabe",type:"entity",domains:["sensor"],help:"z. B. \u201EGeocoded Location\u201C der Companion-App"}]}],vacuum:[$,{key:"vacuums",label:"Sauger",type:"list",addLabel:"Sauger",itemLabel:e=>e.name??e.entity??"Sauger",fields:[{key:"entity",label:"Sauger",type:"entity",domains:["vacuum"]},{key:"name",label:"Name",type:"text"},{key:"battery",label:"Akku",type:"entity",domains:["sensor"],help:"Leer = automatisch suchen"},{key:"room",label:"Aktueller Raum",type:"entity",domains:["sensor"]},{key:"map",label:"Saugkarte",type:"entity",domains:["image","camera"],help:"Leer = Karte des Saugers automatisch"}]},{key:"maps",label:"Kleine Karten",type:"select",options:[[void 0,"Neben jedem Sauger"],[!1,"Ausblenden"]]},{key:"map",label:"Gro\xDFe Karte darunter",type:"entity",domains:["image","camera"]}],waste:[$,{key:"bins",label:"Tonnen",type:"list",addLabel:"Tonne",itemLabel:e=>e.name??"Tonne",fields:[{key:"name",label:"Name",type:"text"},{key:"entity",label:"Tage bis Abholung",type:"entity",domains:["sensor"]},{key:"color",label:"Farbe",type:"color"},{key:"out",label:"Steht drau\xDFen",type:"entity",domains:["input_boolean","binary_sensor"]}]},{key:"max",label:"H\xF6chstens",type:"number",min:1,max:8,placeholder:"4"},{key:"highlight",label:"Hervorheben ab Tagen",type:"number",min:0,max:7,placeholder:"1"}],activity:[{key:"variant",label:"Darstellung",type:"select",options:[[void 0,"Eine Zeile (dezent)"],["list","Liste"]]},{key:"entities",label:"Melder",type:"autolist",autoLabel:"Alle Bewegungs-/Pr\xE4senzmelder",domains:["binary_sensor"],offValue:"auto"},{key:"exclude",label:"Ausnehmen",type:"entities",domains:["binary_sensor"]},{key:"max",label:"H\xF6chstens",type:"number",min:1,max:8,placeholder:"3"},{key:"within",label:"Zeitraum (min)",type:"number",min:5,placeholder:"120"},{...$,when:e=>e.variant==="list"}],list:[$,{key:"rows",label:"Zeilen",type:"list",addLabel:"Zeile",itemLabel:e=>e.name??e.entity??"Zeile",fields:[{key:"name",label:"Name",type:"text"},{key:"entity",label:"Entit\xE4t",type:"entity"},{key:"attribute",label:"Attribut",type:"text"},{key:"icon",label:"Icon",type:"icon"},{key:"format",label:"Bewertung",type:"select",options:[[void 0,"keine"],["aqi","Luftqualit\xE4t (AQI)"],["uv","UV-Index"],["lux","Helligkeit (Lux)"],["humidity","Luftfeuchte (Raum)"],["rain","Regen an/aus"],["onoff","An/Aus"]]},{key:"unit",label:"Einheit",type:"text"},{key:"decimals",label:"Nachkommastellen",type:"number",min:0,max:4}]}],agenda:[$,{key:"calendars",label:"Kalender",type:"entities",domains:["calendar"]},{key:"days",label:"Tage voraus",type:"number",min:1,max:31,placeholder:"7"},{key:"max",label:"H\xF6chstens",type:"number",min:1,max:12,placeholder:"6"},{key:"location",label:"Ort zeigen",type:"boolean",default:!0}],media:[$,{key:"entities",label:"Player",type:"entities",domains:["media_player"]},{key:"variant",label:"Darstellung",type:"select",options:[[void 0,"Kompakt"],["full","Ganze Seite mit gro\xDFem Cover"],["side","Wie beim Liedwechsel: Cover links, Text rechts"]]},{key:"show_paused",label:"Auch pausiert zeigen",type:"boolean"}],appliances:[$,{key:"items",label:"Ger\xE4te",type:"list",addLabel:"Ger\xE4t",itemLabel:e=>e.name??"Ger\xE4t",fields:[{key:"name",label:"Name",type:"text"},{key:"running",label:"L\xE4uft-Entit\xE4t",type:"entity"},{key:"icon",label:"Icon",type:"icon"},{key:"power",label:"Leistung",type:"entity",domains:["sensor"]},{key:"progress",label:"Fortschritt %",type:"entity",domains:["sensor"]},{key:"end",label:"Endzeit",type:"entity",domains:["sensor"]},{key:"cost",label:"Kosten",type:"entity",domains:["sensor"]},{key:"program",label:"Programm",type:"entity",domains:["sensor","select","input_select","input_text"]}]},{key:"variant",label:"Darstellung",type:"select",options:[[void 0,"Liste"],["cards","Karten mit Animation \u2013 je laufendem Ger\xE4t"]]},{key:"empty_text",label:"Text wenn nichts l\xE4uft",type:"text",placeholder:"Nichts l\xE4uft gerade"}],consumers:[$,{key:"count",label:"Anzahl",type:"number",min:1,max:10,placeholder:"3"},{key:"devices",label:"Ger\xE4te",type:"list",addLabel:"Ger\xE4t",itemLabel:e=>e.name??e.entity??"Ger\xE4t",help:"Leer = die Einzelger\xE4te aus dem Energie-Dashboard von Home Assistant",fields:[{key:"entity",label:"Energiez\xE4hler (kWh)",type:"entity",domains:["sensor"]},{key:"name",label:"Name",type:"text"}],advanced:!0},{key:"exclude",label:"Ausnehmen",type:"entities",domains:["sensor"],advanced:!0}],batteries:[$,{key:"part",label:"Zeigen",type:"select",options:[[void 0,"Ger\xE4te und schwache Batterien"],["devices","Nur Ger\xE4te"],["low","Nur schwache Batterien"]]},{key:"devices",label:"Ger\xE4te (immer zeigen)",type:"list",addLabel:"Ger\xE4t",itemLabel:e=>e.name??e.entity??"Ger\xE4t",help:"Leer = automatisch alle Handys, Tablets und Uhren aus der HA-App",fields:[{key:"entity",label:"Akkustand",type:"entity",domains:["sensor"]},{key:"name",label:"Name",type:"text"}]},{key:"threshold",label:"Zubeh\xF6r zeigen unter (%)",type:"number",min:1,max:100,placeholder:"21"},{key:"max",label:"H\xF6chstens Zeilen Zubeh\xF6r",type:"number",min:1,max:12,placeholder:"5",advanced:!0},{key:"exclude",label:"Ausnehmen",type:"entities",domains:["sensor","binary_sensor"],advanced:!0}],covers:[$,{key:"covers",label:"Rolll\xE4den",type:"list",addLabel:"Rollladen",itemLabel:e=>e.name??e.entity??"Rollladen",fields:[{key:"entity",label:"Rollladen",type:"entity",domains:["cover"]},{key:"name",label:"Name",type:"text"},{key:"invert",label:"Richtung umkehren",type:"boolean",help:"Wenn der Antrieb offen und zu andersherum meldet"}]},{key:"only_open",label:"Nur offene listen",type:"boolean"}],warnings:[$,{key:"variant",label:"Darstellung",type:"select",options:[[void 0,"Liste"],["full","Ausf\xFChrlich (alles zu jeder Warnung)"]],help:"Ausf\xFChrlich: Beschreibung, Empfehlung, Messwerte, Zeitraum, Absender, betroffene Gebiete \u2013 je Warnung eine Karte in ihrer Warnfarbe."},{key:"entities",label:"Warn-Sensoren",type:"entities",domains:["binary_sensor","sensor"],help:"Leer = alle aktiven Warnungen von NINA und DWD automatisch \u2013 mit \xDCberschrift, Zeitraum und Beschreibung."},{key:"calm_text",label:"Text ohne Warnung",type:"text",placeholder:"Keine Warnungen"}]},He=[[void 0,"Schrift des Stils"],...Wn.map(e=>[e.id,`${e.name} \xB7 ${e.kind==="serif"?"Serife":"ohne Serife"}`])],Yi=[["auto","Automatisch \u2013 hell bei Tag, dunkel nach Sonnenuntergang"],["light","Immer hell"],["dark","Immer dunkel"]],Ge=[["none","Aus"],["particles","Schwebende Partikel"],["snow","Schnee"],["stars","Sternenhimmel"],["glitter","Glitzer"],["flow","Flie\xDFender Verlauf"],["hue","Farbwechsel"],["aurora","Polarlicht"],["bokeh","Lichtschimmer"],["mist","Nebel"],["weather","Wie das Wetter (Schnee, Regen, Wind \u2026)"],["raindrops","Regentropfen am Fenster"],["wind","Wind"],["clouds","Ziehende Wolken"],["fireflies","Gl\xFChw\xFCrmchen"],["leaves","Fallende Bl\xE4tter"],["blossoms","Kirschbl\xFCten"],["bubbles","Aufsteigende Blasen"],["lava","Lavalampe"],["waves","Wellen"],["fire","Kaminfeuer"],["matrix","Zeichenregen"],["warp","Sternenflug"],["mystify","Linienspiel"],["logo","Springendes Logo"],["pipes","Rohre"],["confetti","Konfetti"],["fireworks","Feuerwerk"],["hearts","Herzen"]],Qi=[["soft","Ruhig \u2013 wachsen, einzeichnen, hochz\xE4hlen"],["spring","Federnd \u2013 mit leichtem Nachschwingen"],["fade","Einblenden \u2013 nur sanft erscheinen"],["off","Aus"]],Ji=[["subtle","dezent \u2013 kurzer Weg"],["normal","normal"],["strong","kr\xE4ftig \u2013 voller Weg, Karten steigen weiter auf"]],Xi=[["off","aus \u2013 alle zugleich"],["soft","sanft"],["strong","deutlich"]],Le=e=>e.design?.chart_motion!=="off",wn=[["fade","\xDCberblenden"],["blur","Weich (Unsch\xE4rfe)"],["slide","Schieben"],["zoom","Zoom"],["cube","W\xFCrfel (3D)"],["flip","Umdrehen (3D)"],["page","Bl\xE4ttern"],["curtain","Vorhang"],["circle","Kreis aus der Mitte"],["rise","Aufsteigen (Karten nacheinander)"],["random","Zuf\xE4llig \u2013 jedes Mal anders"]],kn=[{key:"action",label:"Aktion",type:"select",options:[[void 0,"keine"],["toggle","Ein/aus schalten"],["more_info","Details (HA-Dialog)"],["perform","Aktion/Skript ausf\xFChren"],["page","Seite zeigen"],["popup","Pop-up mit HA-Karte"],["pause","Wiedergabe anhalten/fortsetzen"],["dashboard","HA-Dashboard \xF6ffnen"]]},{key:"entity",label:"Entit\xE4t",type:"entity",when:e=>["toggle","more_info"].includes(e.action)},{key:"perform",label:"Aktion (domain.dienst)",type:"text",placeholder:"script.turn_on",suggestions:[["script.turn_on","Skript starten"],["scene.turn_on","Szene aktivieren"],["light.toggle","Licht umschalten"],["cover.toggle","Rollladen/Tor umschalten"],["media_player.media_play_pause","Wiedergabe/Pause"],["input_boolean.toggle","Helfer umschalten"]],when:e=>e.action==="perform"},{key:"entity",label:"Ziel-Entit\xE4t",type:"entity",when:e=>e.action==="perform"},{key:"data",label:"Daten (YAML, optional)",type:"yaml",when:e=>e.action==="perform"},{key:"page",label:"Seite",type:"select",options:()=>q.pages,when:e=>e.action==="page"},{key:"title",label:"Titel",type:"text",when:e=>e.action==="popup"},{key:"card",label:"Karte (YAML)",type:"yaml",help:"z. B. type: entities, entities: [light.kueche]",when:e=>e.action==="popup"},{key:"timeout",label:"Schlie\xDFt nach (s)",type:"number",min:5,max:600,placeholder:"30",when:e=>e.action==="popup"},{key:"confirm",label:"Vorher nachfragen",type:"boolean",help:"F\xFCr Tor, T\xFCrschloss & Co.",when:e=>["toggle","perform"].includes(e.action)}],ea=[{key:"look.card",label:"Als Karte",type:"select",options:[[void 0,"automatisch (wie der Stil)"],[!0,"ja"],[!1,"nein"]],help:"Fl\xE4che, Rand und Radius des Stils. Kachel-Stile (Daheim, Wohn-App, Cockpit) zeigen Widgets automatisch als Karte."},{key:"look.bg",label:"Kartenfarbe",type:"color",when:e=>e.look?.card!==!1},{key:"look.bg_opacity",label:"Karten-Deckkraft (%)",type:"number",min:0,max:100,step:5,placeholder:"100",when:e=>e.look?.card!==!1},{key:"look.radius",label:"Eckenradius (px)",type:"number",min:0,max:120,placeholder:"wie der Stil",when:e=>e.look?.card!==!1},{key:"look.border",label:"Rahmen",type:"select",options:[[void 0,"wie der Stil"],["none","keiner"],["line","d\xFCnne Linie"],["accent","in Akzentfarbe"]],when:e=>e.look?.card!==!1},{key:"look.glass",label:"Glas",type:"select",options:[[void 0,"wie der Stil"],[!0,"an \u2013 Hintergrund verschwimmt"],[!1,"aus"]],when:e=>e.look?.card!==!1},{key:"look.shadow",label:"Schatten",type:"select",options:[[void 0,"wie der Stil"],["none","keiner"],["soft","weich"],["strong","kr\xE4ftig"]],when:e=>e.look?.card!==!1},{key:"look.label",label:"\xDCberschrift zeigen",type:"boolean",default:!0},{key:"look.accent",label:"Akzentfarbe",type:"color"},{key:"look.ink",label:"Schriftfarbe",type:"color"},{key:"look.size",label:"Gr\xF6\xDFe (%)",type:"number",min:50,max:200,step:5,placeholder:"100"},{key:"look.opacity",label:"Deckkraft (%)",type:"number",min:10,max:100,step:5,placeholder:"100"},{key:"look.padding",label:"Innenabstand (px)",type:"number",min:0,max:80,placeholder:"0"},{key:"look.motion",label:"Bewegung",type:"select",options:[[void 0,"wie die Seite"],["off","aus \u2013 diese Kachel steht still"]],help:"Wachsen, Hochz\xE4hlen, Gleiten und Erscheinen nur dieser Kachel"},{key:"look.motion_duration",label:"Dauer der Bewegung (s)",type:"number",min:.2,max:5,step:.1,placeholder:"wie die Seite",help:"z. B. 2.5: das Garagentor gleitet gem\xE4chlich, der Rest bleibt flott",when:e=>e.look?.motion!=="off"}],xn=e=>[{key:`design.colors.${e}.bg`,label:"Hintergrund",type:"color"},{key:`design.colors.${e}.ink`,label:"Schrift",type:"color"},{key:`design.colors.${e}.accent`,label:"Akzent",type:"color"},{key:`design.colors.${e}.card`,label:"Karten",type:"color"},{key:`design.colors.${e}.card_opacity`,label:"Karten-Deckkraft (%)",type:"number",min:0,max:100,placeholder:"100"},{key:`design.colors.${e}.good`,label:"Gut (gr\xFCn)",type:"color"},{key:`design.colors.${e}.alert`,label:"Warnung (rot)",type:"color"},{key:`design.colors.${e}.cold`,label:"K\xFChl (blau)",type:"color"}],ta=[[void 0,"wie der Stil"],["solid","gef\xFCllt"],["glass","Glas"],["outline","nur Umriss"],["none","ohne Fl\xE4che"]],na=[{key:"design.radius",label:"Eckenradius der Karten (px)",type:"number",min:0,max:80,placeholder:"wie Stil"},{key:"design.card_style",label:"Karten",type:"select",options:ta},{key:"design.gap",label:"Abstand der Kacheln (px)",type:"number",min:0,max:64,placeholder:"16"},{key:"design.css",label:"Eigenes CSS (alle Displays)",type:"textarea",placeholder:":host { --af-accent: #e0a060 }",help:"F\xFCr Fortgeschrittene: gilt im Display; Farben und Abst\xE4nde \xFCber --af-\u2026-Variablen."}],ia=[{key:"tap_action",label:"Beim Antippen",type:"object",fields:kn},{key:"hold_action",label:"Beim langen Dr\xFCcken",type:"object",fields:kn}],aa=[{key:"align",label:"Waagerecht",type:"select",options:[[void 0,"links"],["center","mittig"],["end","rechts"]]},{key:"valign",label:"Senkrecht",type:"select",options:[[void 0,"oben"],["center","mittig"],["end","unten"]]},{key:"typeface",label:"Schrift",type:"select",options:[[void 0,"wie das Display"],...He.slice(1)]}],sa=[{key:"name",label:"Name",type:"text"},{key:"duration",label:"Dauer (s)",type:"number",min:3},{key:"background.type",label:"Hintergrund",type:"select",options:[["none","Stil-Farbe"],["photo","Foto"],["camera","Kamera / Webcam"],["color","Eigene Farbe"],["music","Musik-Cover (unscharf, wie beim Liedwechsel)"]]},{key:"background.color",label:"Farbe",type:"color",when:e=>e.background?.type==="color"},{key:"background.entity",label:"Kamera",type:"entity",domains:["camera"],when:e=>e.background?.type==="camera"&&!e.background?.url},{key:"background.url",label:"\u2026 oder Webcam-Link",type:"text",placeholder:"https://\u2026",suggestions:ut,when:e=>e.background?.type==="camera"},{key:"background.refresh",label:"Bild neu laden (s)",type:"number",min:0,placeholder:"20",help:"0 = Livebild",when:e=>e.background?.type==="camera"},{key:"background.name",label:"Ortsname",type:"text",help:"Klein unten rechts, z. B. \u201ECuxhaven\u201C",when:e=>e.background?.type==="camera"&&!e.background?.sources?.length},{key:"background.sources",label:"Mehrere Webcams im Wechsel",type:"list",addLabel:"Webcam hinzuf\xFCgen",help:"Bei jedem Erscheinen der Seite die n\xE4chste \u2013 ersetzt Kamera und Link oben",itemLabel:e=>e.name||e.url||"Webcam",newItem:()=>({}),when:e=>e.background?.type==="camera",fields:[{key:"url",label:"Webcam-Link",type:"text",placeholder:"https://\u2026 (Bild, MJPEG, .m3u8 oder YouTube)",suggestions:ut},{key:"name",label:"Ortsname",type:"text"},{key:"refresh",label:"Bild neu laden (s)",type:"number",min:0,placeholder:"wie oben"}]},{key:"background.shade",label:"Abdunkeln",type:"select",options:[[void 0,"normal \u2013 Text gut lesbar"],["light","leicht"],["strong","kr\xE4ftig"],["none","aus \u2013 Originalbild"]],help:"Dunkler Verlauf unten links, damit Uhr und Text auf hellen Bildern lesbar bleiben.",when:e=>e.background?.type==="photo"||e.background?.type==="camera"},{key:"palette",label:"Helligkeit",type:"select",options:[["normal","normal"],["night","gedimmt (wie nachts)"]]},{key:"background.ambient",label:"Animation",type:"select",options:[[void 0,"wie das Display"],...Ge],when:e=>e.palette!=="night"},{key:"tickers",label:"Laufb\xE4nder auf dieser Seite",type:"select",options:[[void 0,"wie eingestellt"],["no_news","ohne Nachrichten-Laufband"],["no_home","ohne Laufband f\xFCr Zuhause"],["none","keine Laufb\xE4nder"]],help:"Z. B. f\xFCr Videos oder Fotos, bei denen die B\xE4nder unten st\xF6ren."},{key:"transition.type",label:"\xDCbergang",type:"select",options:[[void 0,"wie das Display"],...wn],advanced:!0},{key:"transition.duration",label:"\xDCbergang (s)",type:"number",min:.2,max:10,step:.1,placeholder:"wie das Display",advanced:!0},{key:"motion.style",label:"Zahlen und Diagramme",type:"select",options:[[void 0,"wie im Design"],...Qi],advanced:!0},{key:"motion.duration",label:"Bewegung (s)",type:"number",min:.2,max:5,step:.1,placeholder:"wie im Design",advanced:!0},{key:"motion.strength",label:"Deutlichkeit",type:"select",options:[[void 0,"wie im Design"],...Ji],advanced:!0},{key:"motion.stagger",label:"Karten nacheinander",type:"select",options:[[void 0,"wie im Design"],...Xi],advanced:!0},{key:"show_if",label:"Nur anzeigen wenn \u2026",type:"conditions"},{key:"kids",label:"F\xFCr Kinder",type:"boolean",help:"Im Kinder-Modus laufen nur Seiten mit diesem Haken. Den Kinder-Modus schaltest du im Men\xFC des Displays (lange dr\xFCcken) oder mit dem Schalter \u201EKinder-Modus\u201C in HA."},{key:"private",label:"Privat",type:"boolean",help:"Im G\xE4ste-Modus nicht zeigen \u2013 z. B. Kameras oder wer wo ist. Den G\xE4ste-Modus schaltest du im Men\xFC des Displays (lange dr\xFCcken) oder mit dem Schalter \u201EG\xE4ste-Modus\u201C in HA."},{key:"css",label:"Eigenes CSS (nur diese Seite)",type:"textarea",placeholder:'.cell[data-widget="uhr"] { filter: drop-shadow(0 4px 20px #0008) }',help:'F\xFCr Fortgeschrittene: gilt innerhalb der Seite; Widgets sind \xFCber .cell[data-widget="id"] erreichbar.'}],Ml=[{id:"alarm",name:"Vollbild (Klingel, Alarm)",short:"Vollbild",icon:"bell"},{id:"live",name:"Bild-im-Bild (Bewegung)",short:"Bild-im-Bild",icon:"cam"},{id:"info",name:"Hinweis + Erinnerung (Ger\xE4te)",short:"Hinweis",icon:"info"},{id:"page",name:"Seite zeigen (z. B. bei Bewegung)",short:"Seite",icon:"page"},{id:"media",name:"Musik-Cover (bei Liedwechsel)",short:"Musik-Cover",icon:"music"},{id:"effect",name:"Anlass (Konfetti, Feuerwerk, Herzen \u2026)",short:"Anlass",icon:"sparkle"},{id:"control",name:"Taste (bl\xE4ttern, anhalten, Seite holen)",short:"Taste",icon:"forward"}],Rl=["at_night","sound","sound_repeat","sound_interval","volume","quiet.after","quiet.before","quiet_action"],Ie=e=>e.kind==="media"&&e.style!=="fullscreen",Wl=[[void 0,"unten rechts"],["bottom-left","unten links"],["top-right","oben rechts"],["top-left","oben links"]],Ke=e=>["alarm","live","info"].includes(e.kind),L=(...e)=>i=>e.includes(i.kind),Ve=e=>Bl(e).map(i=>Rl.includes(i.key)?{...i,when:t=>t.kind!=="control"&&(i.when?.(t)??!0)}:i),Bl=e=>[{key:"name",label:"Name",type:"text"},{key:"enabled",label:"Aktiv",type:"boolean",default:!0},{key:"kind",label:"Darstellung",type:"select",options:Ml.map(i=>[i.id,i.name])},{key:"entity",label:"Ausl\xF6ser",type:"entity",when:i=>i.kind!=="media"},{key:"entities",label:"Weitere Ausl\xF6ser",type:"entities",when:L("page"),help:"z. B. mehrere Bewegungsmelder \u2013 einer gen\xFCgt"},{key:"entities",label:"Player",type:"entities",domains:["media_player"],when:L("media"),help:"Gruppen zeigen jedes Lied nur einmal"},{key:"from",label:"von Zustand",type:"text",placeholder:"beliebig",when:i=>i.kind!=="media"},{key:"to",label:"zu Zustand",type:"text",placeholder:"on",suggestions:[["on","an"],["*","jede \xC4nderung (Tasten, event.*)"]],help:"* = bei jeder \xC4nderung \u2013 z. B. f\xFCr Tasten und event.*-Entit\xE4ten",when:i=>i.kind!=="media"},{key:"event_types",label:"Nur diese Ereignistypen",type:"multi",options:(i,t)=>(t?.states[i.entity]?.attributes.event_types??[]).map(n=>[n,n]),help:"Keiner gew\xE4hlt = alle",when:i=>i.to==="*"&&String(i.entity??"").startsWith("event.")},{key:"action",label:"Aktion",type:"select",options:[[void 0,"n\xE4chste Seite"],["prev","vorherige Seite"],["pause","anhalten / weiter"],["page","zu einer Seite springen"]],when:L("control"),help:"Z. B. ein Drehrad oder Wandtaster (event.*, zu Zustand *) \u2013 je Aktion ein eigener Moment mit \u201ENur diese Ereignistypen\u201C."},{key:"page",label:"Seite",type:"select",options:[[void 0,"\u2013 w\xE4hlen \u2013"],...e.pages.map(i=>[i.id,i.name])],when:i=>i.kind==="page"||i.kind==="control"&&i.action==="page"},{key:"style",label:"Cover",type:"select",options:[[void 0,"Karte unten rechts (kurz beim Liedwechsel)"],["fullscreen","Vollbild (kurz beim Liedwechsel)"],["mini","Mini-Karte \u2013 bleibt, solange etwas l\xE4uft"]],when:L("media")},{key:"mini_duration",label:"Ausblenden nach (s)",type:"number",min:5,placeholder:"dauerhaft",when:i=>i.kind==="media"&&i.style==="mini",help:"Je Titel: nach so vielen Sekunden ausblenden, beim n\xE4chsten Titel wieder zeigen. Leer = solange etwas l\xE4uft."},{key:"mini_paused",label:"Nach Pause noch (s)",type:"number",min:0,placeholder:"120",when:i=>i.kind==="media"&&i.style==="mini",help:"0 = bei Pause sofort ausblenden"},{key:"mini_position",label:"Ecke",type:"select",options:[[void 0,"unten rechts"],["bottom-left","unten links"],["top-right","oben rechts"],["top-left","oben links"]],when:Ie},{key:"mini_size",label:"Gr\xF6\xDFe",type:"select",options:[["small","klein"],[void 0,"normal"],["large","gro\xDF"]],when:Ie},{key:"mini_cover",label:"Cover zeigen",type:"boolean",default:!0,when:Ie},{key:"mini_progress",label:"Fortschritt zeigen",type:"boolean",default:!0,when:Ie},{key:"mini_background",label:"Hintergrund",type:"select",options:[[void 0,"Karte"],["none","ohne (nur Text und Cover)"]],when:Ie},{key:"mini_layout",label:"Form",type:"select",options:[[void 0,"Karte \u2013 Cover links, Text rechts"],["bar","Leiste \xFCber die ganze Breite"],["cover","Gro\xDFes Cover, Text darunter"],["pill","Mini \u2013 eine Zeile mit rundem Cover"]],when:Ie},{key:"mini_full",label:"Zus\xE4tzlich Vollbild beim Liedwechsel",type:"boolean",when:i=>i.kind==="media"&&i.style==="mini",help:"Bei jedem neuen Lied kurz das Cover \xFCber den ganzen Bildschirm, danach wieder die gew\xE4hlte Form"},{key:"interval",label:"Zwischendurch alle (min)",type:"number",min:0,when:i=>i.kind==="media"&&(i.style!=="mini"||!!i.mini_full),help:"W\xE4hrend der Wiedergabe erneut zeigen; leer oder 0 = nur beim Liedwechsel"},{key:"camera",label:"Kamera",type:"entity",domains:["camera"],when:L("alarm","live")},{key:"camera_hd",label:"Kamera in gro\xDF",type:"entity",domains:["camera"],when:i=>L("alarm","live")(i)&&!!i.camera,help:"Leer = wie oben. Tipp: oben den Stream in Standardaufl\xF6sung, hier den in Hochaufl\xF6sung \u2013 das kleine Bild startet schneller und schont das WLAN."},{key:"kids",label:"Auch im Kinder-Modus",type:"select",options:[[void 0,"Standard (Kamera-Momente nicht)"],[!0,"ja"],[!1,"nein"]]},{key:"reply_select",label:"Schnellantworten",type:"entity",domains:"select input_select".split(" "),when:L("alarm"),help:"Jede Option wird ein Knopf im Klingel-Bild \u2013 z. B. Reolink \u201ESchnellantwort-Nachricht abspielen\u201C (Nachrichten in der Reolink-App aufnehmen)."},{key:"answers",label:"Kn\xF6pfe an der T\xFCr",type:"list",when:L("alarm"),addLabel:"Knopf hinzuf\xFCgen",itemLabel:i=>i.name||i.perform||i.entity||l("Knopf"),newItem:()=>({action:"toggle"}),fields:[{key:"name",label:"Name",type:"text",placeholder:"z. B. T\xFCr \xF6ffnen"},{key:"icon",label:"Symbol",type:"text",placeholder:"mdi:door-open"},...kn],help:"Erscheinen unten im Klingel-Bild. Antippen f\xFChrt die Aktion aus und h\xE4lt das Bild offen. F\xFCr den T\xFCr\xF6ffner \u201EVorher nachfragen\u201C einschalten."},{key:"effect",label:"Animation",type:"select",options:[[void 0,"Konfetti"],["fireworks","Feuerwerk"],["hearts","Herzen"],["glitter","Glitzer"],["snow","Schnee"],["blossoms","Kirschbl\xFCten"],["bubbles","Blasen"]],when:L("effect"),help:"Z. B. Ausl\xF6ser calendar.geburtstage (zu \u201Eon\u201C) f\xFCr Konfetti am Geburtstag"},{key:"title",label:"Titel",type:"text",when:i=>Ke(i)||i.kind==="effect",placeholder:"z. B. Alles Gute!"},{key:"where",label:"Ort / Zusatz",type:"text",when:i=>Ke(i)||i.kind==="effect"},{key:"duration",label:"Dauer (s)",type:"number",min:3,placeholder:"30",when:L("effect")},{key:"where",label:"Raum",type:"text",when:L("media"),placeholder:"Name des Players"},{key:"icon",label:"Icon",type:"icon",when:Ke},{key:"text",label:"Text aus Entit\xE4t",type:"entity",when:Ke,help:"z. B. KI-Beschreibung oder Warn-\xDCberschrift"},{key:"text_attribute",label:"\u2026 aus Attribut",type:"text",when:i=>Ke(i)&&!!i.text},{key:"cost",label:"Kosten-Sensor",type:"entity",domains:["sensor"],when:L("info")},{key:"reminder",label:"Erinnerung oben rechts",type:"select",options:[[void 0,"bleibt, bis man sie antippt"],["off","keine Erinnerung"],[15,"15 Minuten"],[30,"30 Minuten"],[60,"1 Stunde"],[120,"2 Stunden"],[240,"4 Stunden"],[480,"8 Stunden"],[1440,"1 Tag"]],when:L("info"),help:"Nach dem Hinweis bleibt eine kleine Erinnerung oben rechts \u2013 dauerhaft, eine Weile oder gar nicht."},{key:"chip",label:"Erinnerungstext",type:"text",when:i=>i.kind==="info"&&i.reminder!=="off"},{key:"reminder_clear",label:"Weg, wenn das Ger\xE4t wieder startet",type:"boolean",default:!0,when:i=>i.kind==="info"&&i.reminder!=="off"&&!!i.from,help:"Z. B. die Waschmaschine l\xE4uft wieder an \u2013 dann ist die alte Erinnerung erledigt."},{key:"duration",label:"Dauer (s)",type:"number",min:3,placeholder:"30",when:L("live")},{key:"open_full",label:"Gleich im Vollbild",type:"boolean",when:L("live"),help:"Statt klein in der Ecke sofort die ganze Fl\xE4che"},{key:"both_full",label:"Zwei Kameras gleichzeitig: Vollbild",type:"boolean",when:i=>i.kind==="live"&&!i.open_full,help:"Melden zwei Kameras zugleich Bewegung, beide Streams bildschirmf\xFCllend nebeneinander"},{key:"pip_tap",label:"Antippen",type:"select",options:[[void 0,"Kamera im Vollbild"],["close","schlie\xDFen"]],when:i=>i.kind==="live"&&!i.open_full},{key:"full_duration",label:"Vollbild endet nach (s)",type:"number",min:0,placeholder:"erst beim Schlie\xDFen",when:L("live"),help:"Leer oder 0 = l\xE4uft, bis man sie antippt. Danach zur\xFCck zu Ambiframe."},{key:"pip_position",label:"Ecke",type:"select",options:Wl,when:i=>i.kind==="live"&&!i.open_full},{key:"pip_size",label:"Gr\xF6\xDFe",type:"select",options:[["small","klein"],[void 0,"normal"],["large","gro\xDF"]],when:i=>i.kind==="live"&&!i.open_full},{key:"pip_layout",label:"Form",type:"select",options:[[void 0,"Bild mit Text darunter"],["video","nur Bild, Titel darauf"]],when:i=>i.kind==="live"&&!i.open_full},{key:"pip_snooze",label:"Kn\xF6pfe \u201Eausblenden\u201C",type:"boolean",default:!0,when:L("live")},{key:"duration",label:"Dauer (s)",type:"number",min:3,placeholder:"60",when:L("info")},{key:"duration",label:"Dauer (s)",type:"number",min:3,placeholder:"12 / Vollbild 15",when:L("media")},{key:"duration",label:"Mindestens (s)",type:"number",min:3,placeholder:"60",when:L("page"),help:"Ab dem letzten Ausl\xF6sen; solange ein Melder an ist, bleibt die Seite ohnehin."},{key:"max",label:"H\xF6chstens (s)",type:"number",min:3,when:L("alarm")},{key:"max",label:"H\xF6chstens (s)",type:"number",min:3,placeholder:"600",when:L("page"),help:"Obergrenze, auch wenn ein Melder dauerhaft an bleibt."},{key:"hold_after",label:"Nachlauf (s)",type:"number",min:0,when:L("alarm","page"),help:"So lange bleibt die Anzeige, nachdem der Ausl\xF6ser wieder aus ist."},{key:"cooldown",label:"Abklingzeit (s)",type:"number",min:0,when:L("live"),help:"Danach erst wieder zeigen \u2013 gegen Dauerfeuer."},{key:"cooldown",label:"Abklingzeit (s)",type:"number",min:0,when:L("page"),help:"Nach dem Ende so lange nicht erneut zeigen."},{key:"at_night",label:"Auch nachts",type:"boolean"},{key:"sound",label:"Ton",type:"text",placeholder:"kein Ton",suggestions:[...(e.sounds??[]).map(i=>[i.id,`${i.name} \xB7 ${l("eigener Ton")}`]),...mt],help:"Klick ins Feld f\xFCr eigene und mitgelieferte T\xF6ne \u2013 oder ein Link (/local/ton.mp3, media-source://media_source/local/ton.mp3). Eigene T\xF6ne legst du im Studio unter den Momenten bei \u201EEigene T\xF6ne\u201C an.",when:i=>i.kind!=="media"},{key:"sound_repeat",label:"Wiederholen",type:"select",options:[[void 0,"einmal (der Ton \u201EAlarm\u201C beim Vollbild bis angetippt)"],["once","einmal"],[2,"2 \xD7"],[3,"3 \xD7"],[5,"5 \xD7"],[10,"10 \xD7"],["loop","bis angetippt bzw. geschlossen (h\xF6chstens 2 min)"]],when:i=>!!i.sound&&i.kind!=="media"},{key:"sound_interval",label:"Abstand (s)",type:"number",min:1,max:60,step:.5,placeholder:"4",when:i=>!!i.sound&&i.kind!=="media"&&!!i.sound_repeat&&i.sound_repeat!=="once"},{key:"volume",label:"Lautst\xE4rke (%)",type:"number",min:5,max:100,placeholder:"70",when:i=>!!i.sound&&i.kind!=="media",help:"Nur im Browser \u2013 Fully nutzt die Medienlautst\xE4rke des Tablets."},{key:"quiet.after",label:"Ruhezeit ab",type:"text",placeholder:"22:00",help:"Nur f\xFCr diesen Moment \u2013 zus\xE4tzlich zur Ruhezeit des Displays (Technik \u2192 T\xF6ne)."},{key:"quiet.before",label:"Ruhezeit bis",type:"text",placeholder:"07:00"},{key:"quiet_action",label:"In der Ruhezeit",type:"select",options:[[void 0,"ohne Ton zeigen"],["skip","gar nicht zeigen"]],when:i=>!!(i.quiet?.after||i.quiet?.before)},{key:"only_home",label:"Nur wenn jemand zu Hause ist",type:"boolean",help:"Mindestens eine Person (person.*) ist \u201Ehome\u201C."},{key:"show_if",label:"Nur wenn au\xDFerdem \u2026",type:"conditions"},{key:"history",label:"In den Mitteilungen",type:"boolean",default:!0,help:"Aus f\xFCr h\xE4ufige Meldungen wie Bewegung. Wiederholungen innerhalb von 15 Minuten sind ohnehin eine Zeile."}],he=e=>[{key:"name",label:"Name",type:"text"},{key:"theme",label:"Stil",type:"select",options:[[void 0,"wie alle Displays"],...dt.map(i=>[i.id,i.name])]},{key:"mode",label:"Hell/Dunkel",type:"select",options:[[void 0,"wie alle Displays"],...Yi]},{key:"orientation",label:"Ausrichtung",type:"select",options:[[void 0,"Automatisch (nach Ger\xE4t, auch beim Drehen)"],["landscape","Immer quer"],["portrait","Immer hoch"]]},{key:"transition.type",label:"\xDCbergang",type:"select",options:[[void 0,"wie alle Displays"],...wn],advanced:!0},{key:"transition.duration",label:"\xDCbergang (s)",type:"number",min:.2,max:10,step:.1,placeholder:"wie alle Displays",advanced:!0},{key:"night.entity",label:"Nacht, wenn an",type:"entity",domains:["input_boolean","binary_sensor","switch","schedule"]},{key:"night.page",label:"Nachtseite",type:"select",options:[[void 0,"eingebaut"],...e.pages.map(i=>[i.id,i.name])]},{key:"control.enabled",label:"Bedienmodus",type:"boolean",default:!0},{key:"nav",label:"Pfeile zum Bl\xE4ttern",type:"boolean",default:!0,help:"Dezent unten links und rechts: vorherige und n\xE4chste Seite, ohne Ambiframe zu verlassen",when:i=>i.control?.enabled!==!1},{key:"control.mode",label:"Bedienung",type:"select",options:[[void 0,"Dashboard \xFCber Ambiframe (Antippen)"],["screensaver","Dashboard in Fully, Ambiframe als Bildschirmschoner"]],help:"Bildschirmschoner: Fully zeigt das Dashboard, nach der Wartezeit ohne Ber\xFChrung erscheint Ambiframe. Klingel und Kamera holen Ambiframe sofort nach vorn. Fully wird automatisch umgestellt. Mit Hemma: dort den eigenen Bildschirmschoner ausschalten, sonst laufen zwei.",when:i=>i.control?.enabled!==!1},{key:"control.dashboard",label:"Dashboard",type:"select",options:i=>vn(i.control?.dashboard),help:"Erscheint beim Antippen des Displays.",when:i=>i.control?.enabled!==!1},{key:"control.dashboard",label:"Eigene Adresse",type:"text",placeholder:"/lovelace/kueche",help:"Statt der Auswahl oben, z. B. eine bestimmte Ansicht eines Dashboards.",advanced:!0,when:i=>i.control?.enabled!==!1},{key:"control.idle",label:"Zur\xFCck nach (s)",type:"number",min:10,help:"Ohne Ber\xFChrung so lange, bis Ambiframe wieder erscheint",when:i=>i.control?.enabled!==!1},{key:"pause_minutes",label:"Pause endet nach (min)",type:"number",min:0,placeholder:"60",help:"F\xFCr den Schalter \u201EPause\u201C in HA; 0 = nie"},{key:"watchdog.button",label:"Neustart-Taste",type:"entity",domains:["button","input_button"],help:"Wird gedr\xFCckt, wenn sich das Display nicht mehr meldet \u2013 z. B. Fully \u201EStart-URL laden\u201C."},{key:"watchdog.after",label:"Neustart nach (s)",type:"number",min:60,placeholder:"120",help:"So lange ohne Lebenszeichen, dann wird die Neustart-Taste gedr\xFCckt.",when:i=>!!i.watchdog?.button},{key:"watchdog.notify",label:"Melden, wenn offline (Minuten)",type:"number",min:0,max:1440,placeholder:"aus",help:"Benachrichtigung in Home Assistant, wenn sich das Display so lange nicht meldet \u2013 verschwindet von selbst, sobald es wieder da ist. Ausgeschalteter Bildschirm z\xE4hlt nicht."},{key:"self_heal.enabled",label:"Selbstheilung",type:"boolean",default:!0,help:"Das Display l\xE4dt sich selbst neu, wenn etwas h\xE4ngt \u2013 nur wenn Home Assistant erreichbar ist, h\xF6chstens 3-mal in 30 Minuten. Jede Ma\xDFnahme steht unter \u201EZustand\u201C."},{key:"self_heal.offline",label:"Neu laden nach Verbindungsverlust (min)",type:"number",min:0,max:1440,placeholder:"5",help:"0 = nie",when:i=>i.self_heal?.enabled!==!1},{key:"self_heal.memory",label:"Neu laden, wenn der Speicher fast voll ist",type:"boolean",default:!0,when:i=>i.self_heal?.enabled!==!1},{key:"self_heal.nightly",label:"N\xE4chtlicher Neustart um",type:"text",placeholder:"aus, z. B. 03:30",help:"H\xE4lt \xE4ltere Tablets frisch. Uhrzeit als HH:MM, leer = aus.",when:i=>i.self_heal?.enabled!==!1},{key:"screen_off.away",label:"Bildschirm aus, wenn alle weg sind",type:"entities",domains:["person"],help:"Sind alle gew\xE4hlten Personen unterwegs, geht der Bildschirm aus (mit Fully) \u2013 Klingel und andere Momente wecken ihn trotzdem. Leer = immer an."},{key:"oled",label:"OLED-Schutz",type:"boolean",help:"F\xFCr OLED-Bildschirme: Die Anzeige wandert alle paar Minuten unmerklich um wenige Pixel, damit nichts einbrennt. Am besten zusammen mit \u201Edunkel\u201C."},{key:"reminders",label:"Erinnerungen oben rechts",type:"boolean",default:!0,help:"Z. B. \u201EW\xE4sche fertig\u201C nach einem Hinweis"},{key:"reminders_stack",label:"Stapeln ab",type:"select",options:[[void 0,"3 Erinnerungen"],[2,"2 Erinnerungen"],[4,"4 Erinnerungen"],[5,"5 Erinnerungen"],[0,"nie stapeln"]],when:i=>i.reminders!==!1,help:"Wie Mitteilungen bei iOS: ein Stapel mit Zahl, Antippen klappt ihn auf."},{key:"history",label:"Mitteilungszentrale",type:"boolean",default:!0,help:"Verlauf der Ereignisse \u2013 im Schnellmen\xFC (lange dr\xFCcken) unter \u201EMitteilungen\u201C."},{key:"history_badge",label:"Glocke f\xFCr neue Mitteilungen",type:"boolean",default:!0,help:"Mit Zahl, bis die Mitteilungen angesehen wurden; schwingt bei jeder neuen kurz an.",when:i=>i.history!==!1},{key:"history_badge_pos",label:"Ecke der Glocke",type:"select",options:[[void 0,"oben links"],["top-right","oben rechts"],["bottom-left","unten links"],["bottom-right","unten rechts"]],when:i=>i.history!==!1&&i.history_badge!==!1},{key:"history_hours",label:"Verlauf reicht zur\xFCck",type:"select",options:[[6,"6 Stunden"],[12,"12 Stunden"],[void 0,"24 Stunden"],[48,"2 Tage"],[168,"1 Woche"]],when:i=>i.history!==!1},{key:"ticker",label:"Nachrichten-Laufband",type:"select",options:[[void 0,"automatisch (aus beim Fernseher)"],[!0,"an"],[!1,"aus"]],help:"Im Videostream (AirPlay, Kamera) ist das Laufband immer aus \u2013 dort w\xFCrde es stehen bleiben oder ruckeln."},{key:"text_size",label:"Textgr\xF6\xDFe",type:"select",options:[[void 0,"wie alle Displays"],["normal","normal"],["large","gro\xDF (+15 %)"],["xlarge","sehr gro\xDF (+30 %)"],["far","aus der Ferne (+60 %, ohne Kleingedrucktes)"]]},{key:"kids_text_size",label:"Textgr\xF6\xDFe im Kinder-Modus",type:"select",options:[[void 0,"wie sonst"],["large","gro\xDF (+15 %)"],["xlarge","sehr gro\xDF (+30 %)"],["far","aus der Ferne (+60 %, ohne Kleingedrucktes)"]]},{key:"home_ticker",label:"Laufband f\xFCr Zuhause",type:"select",options:[[void 0,"an"],[!1,"aus"]],help:"Die Zeilen legst du unter \u201EAlle Displays \u2192 Laufb\xE4nder\u201C fest."},{key:"contrast",label:"Kontrast",type:"select",options:[[void 0,"wie alle Displays"],["normal","normal"],["high","hoch"]]}],me=[{key:"design.accent",label:"Akzentfarbe",type:"color",help:"Leer = wie alle Displays"},{key:"design.ha_theme",label:"HA-Theme",type:"select",options:()=>[[void 0,"wie alle Displays"],...q.themes.map(e=>[e,e])],when:e=>e.theme==="ha_theme",help:"F\xFCr den Stil \u201EWie mein HA-Theme\u201C"},{key:"design.palette",label:"Farbpalette",type:"select",options:[[void 0,"wie alle Displays"],...Object.entries(be).map(([e,i])=>[e,i.name]),["tagesverlauf","Tagesverlauf"]]},{key:"design.fonts.display",label:"Schrift Uhr & Titel",type:"select",options:[[void 0,"wie alle Displays"],...He.slice(1)]},{key:"design.fonts.text",label:"Schrift Text",type:"select",options:[[void 0,"wie alle Displays"],...He.slice(1)]},{key:"design.ambient.type",label:"Animation",type:"select",options:[[void 0,"wie alle Displays"],...Ge]},{key:"design.cover_colors",label:"Farben passend zum Cover",type:"select",options:[[void 0,"wie alle Displays"],[!0,"an"],[!1,"aus"]]},{key:"design.evening",label:"Abendstimmung",type:"select",options:[[void 0,"wie alle Displays"],["sun","an: nach Sonnenuntergang w\xE4rmere Farben"],["off","aus"]],help:"Wirkt nur im dunklen Modus."},{key:"design.language",label:"Sprache",type:"select",options:[[void 0,"wie alle Displays"],["auto","automatisch (wie der HA-Benutzer)"],["de","Deutsch"],["en","English"],["nl","Nederlands"],["fr","Fran\xE7ais"]]},{key:"design.radius",label:"Eckenradius der Karten (px)",type:"number",min:0,max:80,placeholder:"wie alle Displays",advanced:!0},{key:"design.card_style",label:"Karten",type:"select",options:[[void 0,"wie alle Displays"],...ta.slice(1)]},{key:"design.gap",label:"Abstand der Kacheln (px)",type:"number",min:0,max:64,placeholder:"wie alle Displays"},{key:"design.ticker_look",label:"Form der Laufb\xE4nder",type:"select",options:[[void 0,"wie alle Displays"],["bar","Leiste \xFCber die ganze Breite"],["float","Schwebend \u2013 abgerundet, mit Abstand zum Rand"],["line","Nur Linie \u2013 ohne Fl\xE4che, sanfter Verlauf"]]},{key:"design.css",label:"Eigenes CSS (nur dieses Display)",type:"textarea",placeholder:":host { --af-accent: #e0a060 }",help:"Erg\xE4nzt das CSS aus dem Design.",advanced:!0}],$n=[{key:"stream.enabled",label:"Videostream",type:"boolean",help:"Legt die Kamera \u201EVideostream\u201C an \u2013 z. B. f\xFCr Apple TV (AirPlay), Apple Home oder Fernseher ohne modernen Browser. Braucht das Add-on \u201EPuppet\u201C. Gerechnet wird nur, solange jemand zuschaut."},{key:"stream.resolution",label:"Aufl\xF6sung",type:"select",options:[[void 0,"4K (3840 \xD7 2160)"],["1080p","Full HD (1920 \xD7 1080)"],["both","4K und Full HD (zwei Kameras)"]],when:e=>!!e.stream?.enabled},{key:"stream.tv",label:"Fernseher",type:"entity",domains:["media_player"],check:"airplay",help:"Legt den Schalter \u201EAuf dem Fernseher\u201C an \u2013 schickt das Display als Video an Apple TV (AirPlay), Chromecast oder ein anderes Abspielger\xE4t. Ein Apple TV wird einmal gekoppelt \u2013 direkt hier darunter.",when:e=>!!e.stream?.enabled},{key:"stream.interval",label:"Neues Bild alle (s)",type:"number",min:.2,max:60,step:.1,placeholder:"0.2",help:"0,2 = fl\xFCssig; h\xF6her entlastet einen langsamen Home-Assistant-Rechner.",when:e=>!!e.stream?.enabled,advanced:!0},{key:"stream.renderer",label:"Puppet-Adresse",type:"text",placeholder:"automatisch",help:"Nur n\xF6tig, wenn Puppet nicht gefunden wird, z. B. http://homeassistant.local:10000",when:e=>!!e.stream?.enabled,advanced:!0}],Sn=[{key:"sound.mute",label:"Stumm",type:"boolean",help:"Keine T\xF6ne auf diesem Display \u2013 Einblendungen bleiben"},{key:"sound.volume",label:"Lautst\xE4rke (%)",type:"number",min:0,max:100,placeholder:"100",help:"Skaliert die Lautst\xE4rke der Ereignisse; in Fully die Medienlautst\xE4rke des Tablets",when:e=>!e.sound?.mute},{key:"sound.quiet.after",label:"Ruhezeit ab",type:"text",placeholder:"22:00",help:"In dieser Zeit spielt dieses Display keine T\xF6ne \u2013 Momente erscheinen trotzdem.",when:e=>!e.sound?.mute},{key:"sound.quiet.before",label:"Ruhezeit bis",type:"text",placeholder:"07:00",when:e=>!e.sound?.mute}],Tt=[["samples","Beispielfotos (ab Werk, auch offline)"],["wikimedia","Wikimedia \u2013 Bild des Tages"],["art","Kunst \u2013 gemeinfreie Gem\xE4lde"],["nasa","Weltall \u2013 NASA"],["picsum","Zufallsfotos \u2013 Lorem Picsum"],["bing","Bing \u2013 Bild des Tages"],["none","keine"]],Lt=[{key:"photos.folder",label:"Fotos aus Home Assistant",type:"text",placeholder:"wie alle Displays",help:"Z. B. media-source://media_source/local/kueche"},{key:"photos.icloud",label:"iCloud-Album",type:"text",placeholder:"wie alle Displays"},{key:"photos.google",label:"Google-Fotos-Album",type:"text",placeholder:"wie alle Displays"},{key:"photos.placeholder",label:"Platzhalter-Bilder",type:"select",options:[[void 0,"wie alle Displays"],...Tt]},{key:"photos.placeholder_mix",label:"Platzhalter untermischen",type:"select",options:[[void 0,"wie alle Displays"],[!0,"ja"],[!1,"nein \u2013 nur, wenn nichts Eigenes da ist"]]}],It=[{key:"design.language",label:"Sprache",type:"select",options:[[void 0,"automatisch (wie der HA-Benutzer)"],["de","Deutsch"],["en","English"],["nl","Nederlands"],["fr","Fran\xE7ais"]],help:"Anzeige, Editor und KI-Zusammenfassung"},{key:"design.mode",label:"Hell/Dunkel",type:"select",options:Yi},{key:"design.fonts.display",label:"Schrift Uhr & Titel",type:"select",options:He},{key:"design.fonts.text",label:"Schrift Text",type:"select",options:He},{key:"design.palette",label:"Farbpalette",type:"select",options:[[void 0,"Farben des Stils"],...Object.entries(be).map(([e,i])=>[e,i.name]),["tagesverlauf","Tagesverlauf (wandert mit der Uhrzeit)"]],help:"Legt sich \xFCber den Stil; eigene Farben gehen vor."},{key:"design.ha_theme",label:"HA-Theme",type:"select",options:()=>[[void 0,"das in Home Assistant aktive"],...q.themes.map(e=>[e,e])],when:e=>(e.design?.theme??e.theme)==="ha_theme",help:"F\xFCr den Stil \u201EWie mein HA-Theme\u201C"},{key:"design.accent",label:"Akzentfarbe",type:"color",help:"Leer = Farbe des Stils"},{key:"design.text_size",label:"Textgr\xF6\xDFe",type:"select",options:[[void 0,"normal"],["large","gro\xDF (+15 %)"],["xlarge","sehr gro\xDF (+30 %)"],["far","aus der Ferne (+60 %, ohne Kleingedrucktes)"]],help:"Kleinere Texte (Beschriftungen, Listen, Details) \u2013 f\xFCr Lesen aus der Entfernung"},{key:"design.contrast",label:"Kontrast",type:"select",options:[[void 0,"normal (ruhig)"],["high","hoch (ged\xE4mpfte Schrift kr\xE4ftiger)"]]},{key:"design.evening",label:"Abendstimmung",type:"select",options:[["sun","an: nach Sonnenuntergang w\xE4rmere Farben"],["off","aus"]],help:"Wirkt nur im dunklen Modus.",when:e=>e.design?.mode!=="light"}],En=[{key:"summary.enabled",label:"Zusammenfassung",type:"boolean",help:"Gemini (ai_task) fasst Wetter, Termine, M\xFCll, Strom, Auto und Haus zusammen."},{key:"summary.times",label:"Erstellen um",type:"text",placeholder:"05:30, 12:00, 17:30",help:"Uhrzeiten mit Komma; jede ist eine Anfrage an die KI.",when:e=>!!e.summary?.enabled},{key:"summary.style",label:"Stil",type:"select",options:[[void 0,"Knapp, nur Fakten"],["friendly","Freundlich"]],when:e=>!!e.summary?.enabled},{key:"summary.review",label:"Abendr\xFCckblick",type:"boolean",default:!0,help:"Die Abend-\xDCbersicht (ab 16 Uhr) beginnt mit dem Tag: wer an der T\xFCr war, welche Ger\xE4te fertig wurden.",when:e=>!!e.summary?.enabled},{key:"summary.ai_task",label:"KI",type:"entity",domains:["ai_task"],placeholder:"automatisch: Gemini",when:e=>!!e.summary?.enabled}],Ue=[{key:"design.ambient.type",label:"Animation",type:"select",options:[[void 0,"wie der Stil"],...Ge],help:"Sehr ruhig; nachts aus. Pro Seite \xE4nderbar."},{key:"design.ambient.strength",label:"St\xE4rke",type:"select",options:[[void 0,"dezent"],[2,"mittel"],[3,"deutlich"]],advanced:!0},{key:"design.ambient.speed",label:"Tempo",type:"select",options:[[void 0,"langsam"],["normal","normal"]],advanced:!0},{key:"design.ambient.color",label:"Farbe der Animation",type:"color",help:"Leer = passend zum Stil (Glitzer: Akzentfarbe)"},{key:"design.ambient.weather",label:"Wetter",type:"entity",domains:["weather"],placeholder:"erstes Wetter",when:e=>e.design?.ambient?.type==="weather"},{key:"design.transition.type",label:"Seitenwechsel",type:"select",options:[[void 0,"\xDCberblenden"],...wn.slice(1)]},{key:"design.transition.duration",label:"Dauer (s)",type:"number",min:.2,max:10,step:.1,placeholder:"2.4",advanced:!0},{key:"design.cover_colors",label:"Farben passend zum Cover",type:"boolean",help:"L\xE4uft Musik, nehmen Hintergrund, Akzent und Karten die Farben des Album-Covers an \u2013 danach blendet es weich zur\xFCck."},{key:"design.cover_players",label:"Nur diese Player",type:"entities",domains:["media_player"],help:"Leer = alle",when:e=>!!e.design?.cover_colors},{key:"design.chart_motion",label:"Zahlen, Balken und Diagramme",type:"select",options:[[void 0,"wie der Stil"],...Qi],help:"Gilt f\xFCr alle Balken, Kurven, Ringe und Zahlen. Beginnt erst, wenn der Seitenwechsel die Seite eingeblendet hat. Auf E-Ink und bei \u201Eweniger Bewegung\u201C immer still."},{key:"design.motion.duration",label:"Dauer der Bewegung (s)",type:"number",min:.2,max:5,step:.1,placeholder:"1.1",help:"z. B. 0.7 flott \xB7 1.8 gem\xE4chlich",when:Le},{key:"design.motion.strength",label:"Deutlichkeit",type:"select",options:[[void 0,"normal"],...Ji.filter(([e])=>e!=="normal")],when:Le},{key:"design.motion.stagger",label:"Karten nacheinander",type:"select",options:[[void 0,"sanft"],...Xi.filter(([e])=>e!=="soft")],when:Le},{key:"design.motion.highlight",label:"Neue Werte hervorheben",type:"select",options:[[void 0,"kurz aufleuchten"],["arrow","Pfeil \u25B2\u25BC"],["both","aufleuchten und Pfeil"],["off","aus"]],help:"Wenn sich ein Wert \xE4ndert, w\xE4hrend die Seite zu sehen ist \u2013 z. B. Strompreis oder Temperatur",when:Le},{key:"design.motion.count",label:"Hochz\xE4hlen",type:"select",options:[[void 0,"alle Zahlen"],["big","nur gro\xDFe Zahlen"],["none","keine"]],when:Le,advanced:!0},{key:"design.motion.when",label:"Bewegen bei neuen Werten",type:"select",options:[[void 0,"ja \u2013 Zahlen und Balken gleiten zum neuen Wert"],["page","nein \u2013 nur beim Erscheinen der Seite"]],when:Le,advanced:!0}],_n=[{key:"design.news_band.enabled",label:"Auf allen Seiten zeigen",type:"boolean",help:"L\xE4uft am unteren Rand \u2013 unabh\xE4ngig davon, welche Seite gerade zu sehen ist. Pro Display abschaltbar (Display \u2192 Inhalte \u2192 Laufband)."},{key:"design.news_band.feeds",label:"Quellen",type:"list",addLabel:"Quelle",help:"Leer = Quellen in der Sprache der Anzeige.",itemLabel:e=>ce.find(([i])=>i===e.value)?.[1]??e.value??"Quelle",newItem:()=>({value:ke()[0]}),fields:[{key:"value",label:"Quelle",type:"text",check:"feed",suggestions:ce,placeholder:"bbc, tagesschau \u2026 oder https://\u2026"}],when:e=>!!e.design?.news_band?.enabled},{key:"design.news_band.interleave",label:"Quellen abwechseln",type:"boolean",help:"Je eine Meldung jeder Quelle im Wechsel \u2013 sonst die neuesten zuerst, egal von wem.",when:e=>!!e.design?.news_band?.enabled},{key:"design.news_band.mix",label:"Mit dem Laufband f\xFCr Zuhause mischen",type:"boolean",help:"Ein Band statt zwei: Die Zeilen von Zuhause laufen vor den Meldungen. Wo das Nachrichten-Laufband aus ist (z. B. Fernseher), steht das Laufband f\xFCr Zuhause weiter allein.",when:e=>!!e.design?.news_band?.enabled},{key:"design.news_band.speed",label:"Tempo (px/s)",type:"number",min:10,max:200,placeholder:"45",when:e=>!!e.design?.news_band?.enabled}],An=[{key:"design.ticker_look",label:"Form der Laufb\xE4nder",type:"select",options:[[void 0,"Passend zum Stil"],["bar","Leiste \xFCber die ganze Breite"],["float","Schwebend \u2013 abgerundet, mit Abstand zum Rand"],["line","Nur Linie \u2013 ohne Fl\xE4che, sanfter Verlauf"]],help:"Gilt f\xFCr beide B\xE4nder. \u201EPassend zum Stil\u201C: schwebend bei Glas, Aurora, Verspielt \u2026, nur Linie bei Editorial, Swiss \u2026, sonst Leiste."},{key:"design.ticker_detail",label:"Antippen zeigt Einzelheiten",type:"boolean",default:!0,help:"Ein Tipp auf eine Zeile \xF6ffnet eine Ansicht mit allen Einzelheiten: welche Fenster offen sind, seit wann, der volle Text einer Warnung. Pro Zeile abschaltbar."},{key:"design.home_ticker_speed",label:"Tempo (px/s)",type:"number",min:10,max:200,placeholder:"45",help:"Wie beim Nachrichten-Laufband. Das Band l\xE4uft nur, wenn die Zeilen nicht hineinpassen \u2013 sonst steht es still."},{key:"design.home_ticker",label:"",type:"list",addLabel:"Zeile",itemLabel:e=>`${e.text||(e.kind==="batteries"?l("Schwache Akkus"):e.kind==="warnings"?l("Warnungen"):e.kind==="group"?l("Gruppe"):e.kind==="music"?l("Musik"):e.kind==="conflicts"?l("Passt nicht zusammen"):e.kind==="history"?l("Letzte Mitteilungen"):e.entity)||l("Zeile")}`,newItem:()=>({entity:"",state:"on"}),fields:[{key:"enabled",label:"Zeigen",type:"boolean",default:!0},{key:"kind",label:"Art",type:"select",options:[[void 0,"Eine Entit\xE4t"],["group","Gruppe (z. B. alle offenen Fenster)"],["conflicts","Passt nicht zusammen (Fenster offen + Heizung, Regen, niemand da)"],["batteries","Alle schwachen Akkus"],["warnings","Warnungen (DWD, NINA \u2026)"],["music","Musik \u2013 was gerade l\xE4uft"],["history","Letzte Mitteilungen des Displays"]]},{key:"checks",label:"Pr\xFCfen",type:"multi",options:()=>[["heating","Fenster offen, Heizung im selben Bereich l\xE4uft"],["rain","Fenster offen, es regnet"],["away","Fenster offen, niemand zu Hause"]],help:"Nichts gew\xE4hlt = alle. Fenster und T\xFCren: alle Sensoren mit Ger\xE4teklasse Fenster/T\xFCr/\xD6ffnung \u2013 Heizung und Fenster brauchen denselben Bereich.",when:e=>e.kind==="conflicts"},{key:"entities",label:"Nur diese Fenster/T\xFCren",type:"entities",domains:["binary_sensor"],help:"Leer = alle automatisch",when:e=>e.kind==="conflicts"},{key:"exclude",label:"Nicht melden",type:"entities",domains:["binary_sensor"],help:"z. B. die Gartent\xFCr, die im Sommer offen steht",when:e=>e.kind==="conflicts"},{key:"after",label:"Erst nach (Minuten)",type:"number",min:0,placeholder:"2",help:"Kurzes L\xFCften oder Durchgehen ist kein Hinweis wert.",when:e=>e.kind==="conflicts"},{key:"text",label:"Text (Heizung)",type:"text",placeholder:"{area}: Fenster offen, Heizung l\xE4uft",help:"{area} = Bereich",when:e=>e.kind==="conflicts"},{key:"entities",label:"Player",type:"entities",domains:["media_player"],help:"Leer = alle Player. Gruppen zeigen jeden Titel nur einmal.",when:e=>e.kind==="music"},{key:"text",label:"Text",type:"text",placeholder:"{title} \u2013 {artist} \xB7 {where}",help:"{title}, {artist}, {album}, {where} (Raum)",when:e=>e.kind==="music"},{key:"cover",label:"Cover zeigen",type:"boolean",default:!0,when:e=>e.kind==="music"},{key:"entity",label:"Entit\xE4t",type:"entity",when:e=>!e.kind},{key:"entities",label:"Entit\xE4ten der Gruppe",type:"entities",help:"Treffen mehrere zu, steht eine Zeile statt vieler \u2013 ein Tipp zeigt die einzelnen.",when:e=>e.kind==="group"},{key:"text",label:"Text",type:"text",placeholder:"Name der Entit\xE4t",help:"In Gruppen: {n} = Anzahl, {names} = Namen, z. B. \u201E{n} Fenster offen\u201C. Bei einer Entit\xE4t: {state}, ein Attribut wie {message} oder eine andere Entit\xE4t wie {sensor.ladestand}.",when:e=>!e.kind||e.kind==="group"},{key:"names",label:"Namen in der Zeile",type:"select",options:[[void 0,"Name der Entit\xE4t"],["area","Bereich (Flur, Keller \u2026)"]],when:e=>e.kind==="group"},{key:"min",label:"Erst ab (Anzahl)",type:"number",min:1,placeholder:"1",help:"z. B. 2: erst zeigen, wenn mindestens zwei zutreffen",when:e=>e.kind==="group"},{key:"state",label:"Zeigen bei Zustand",type:"text",placeholder:"on",help:"Mehrere mit Komma (cleaning,returning), ein ! davor hei\xDFt \u201Ealle au\xDFer\u201C (!none).",when:e=>(!e.kind||e.kind==="group")&&e.above==null&&e.below==null},{key:"below",label:"\u2026 oder Wert unter",type:"number",when:e=>!e.kind||e.kind==="group"},{key:"above",label:"\u2026 oder Wert \xFCber",type:"number",when:e=>!e.kind||e.kind==="group"},{key:"after",label:"Erst nach (Minuten)",type:"number",min:0,help:"z. B. 20: Fenster erst melden, wenn es 20 Minuten offen steht",when:e=>!e.kind||e.kind==="group"},{key:"hold",label:"Stehen lassen (Minuten)",type:"number",min:0,placeholder:"0",help:"Die Zeile bleibt so lange stehen, auch wenn der Zustand schon vorbei ist \u2013 z. B. 2 bei \u201EBewegung erkannt\u201C oder der Klingel.",when:e=>e.kind!=="warnings"&&e.kind!=="music"},{key:"minutes",label:"Wie weit zur\xFCck (Minuten)",type:"number",min:1,placeholder:"60",when:e=>e.kind==="history"},{key:"below",label:"Melden unter (%)",type:"number",min:1,max:100,placeholder:"15",when:e=>e.kind==="batteries"},{key:"exclude",label:"Nicht melden",type:"entities",domains:["sensor","binary_sensor"],when:e=>e.kind==="batteries"},{key:"warn_entities",label:"Warn-Entit\xE4ten",type:"entities",domains:["binary_sensor","sensor"],help:"Leer = alle aktiven Warnungen von NINA und DWD automatisch \u2013 mit ihrem Text, rot und vor allen anderen Zeilen.",when:e=>e.kind==="warnings"},{key:"icon",label:"Icon",type:"icon"},{key:"detail",label:"Antippen zeigt Einzelheiten",type:"boolean",default:!0},{key:"show_if",label:"Nur wenn au\xDFerdem \u2026",type:"conditions",help:"Eigene Kombinationen \u2013 z. B. Zeile \u201EFenster offen\u201C nur, wenn auch die Heizung an ist."},{key:"displays",label:"Nur auf diesen Displays",type:"multi",options:()=>q.displays,help:"Nichts gew\xE4hlt = auf allen"}]}],Tn=[{key:"photos.folder",label:"Fotos aus Home Assistant",type:"text",placeholder:"media-source://media_source/local/ambiframe",help:"Ordner oder Album aus HA \u2192 Medien \u2013 auch Immich, Synology Photos & Co., wenn sie in HA eingebunden sind."},{key:"photos.icloud",label:"iCloud-Album",type:"text",placeholder:"https://photos.icloud.com/shared/album/\u2026",help:"Fotos-App \u2192 Album teilen \u2192 \u201E\xD6ffentliche Website\u201C an \u2192 Link kopieren. Wird mit dem Ordner gemischt."},{key:"photos.google",label:"Google-Fotos-Album",type:"text",placeholder:"https://photos.app.goo.gl/\u2026",help:"Album \u2192 Teilen \u2192 Link erstellen. Inoffiziell (Google bietet daf\xFCr keine Schnittstelle mehr) und bis etwa 300 Fotos."},{key:"photos.placeholder",label:"Platzhalter-Bilder",type:"select",options:Tt,help:"Solange keine eigenen Fotos da sind."},{key:"photos.placeholder_mix",label:"Platzhalter untermischen",type:"boolean",help:"Auch zwischen die eigenen Fotos",when:e=>(e.photos?.placeholder??"bing")!=="none"},{key:"photos.bing_market",label:"Bing-Region",type:"select",options:[[void 0,"wie die Sprache von Home Assistant"],["de-DE","Deutschland"],["de-AT","\xD6sterreich"],["de-CH","Schweiz"],["en-US","USA"],["en-GB","United Kingdom"],["en-CA","Canada"],["en-AU","Australia"],["en-IN","India"],["fr-FR","France"],["es-ES","Espa\xF1a"],["it-IT","Italia"],["nl-NL","Nederland"],["ja-JP","\u65E5\u672C"],["zh-CN","\u4E2D\u56FD"],["pt-BR","Brasil"]],help:"Bilder und Bildunterschriften der Bing-Bilder des Tages",when:e=>(e.photos?.placeholder??"bing")==="bing",advanced:!0},{key:"photos.credit",label:"Bildunterschrift",type:"boolean",help:"Ort oder Titel und Urheber, soweit die Quelle sie liefert"},{key:"photos.portrait",label:"Hochkant-Fotos",type:"select",options:[[void 0,"zwei nebeneinander"],["fit","ganz zeigen, unscharf hinterlegt"],["fill","f\xFCllend zuschneiden"]],help:"Wie Hochkant-Fotos auf einem Display im Querformat erscheinen"},{key:"photos.motion",label:"Foto-Bewegung",type:"select",options:[["off","aus \u2013 Foto steht"],["soft","sanft"],[void 0,"normal"],["strong","deutlich"]],help:"Langsames Zoomen und Schwenken \u2013 die Richtung wechselt von Foto zu Foto"}],H=(e,i)=>Object.keys(e?.states??{}).find(t=>t.startsWith(`${i}.`)),U=(e,i)=>Object.keys(e?.states??{}).filter(t=>t.startsWith(`${i}.`)),Nt=(e,i)=>{switch(e){case"weather":return{entity:H(i,"weather"),variant:"card"};case"camera":return{entity:H(i,"camera")};case"calendar":return{entity:H(i,"calendar")};case"text":return{text:l("Text"),style:"title"};case"status":return{windows:"auto",lights:"auto"};case"chart":{let t=U(i,"sensor").find(n=>i?.states[n]?.attributes.device_class==="temperature");return{entities:t?[{entity:t}]:[]}}case"gauge":{let t=U(i,"sensor").find(n=>i?.states[n]?.attributes.unit_of_measurement==="%");return t?{entity:t}:{}}case"persons":return{persons:U(i,"person").map(t=>({entity:t}))};case"vacuum":return{vacuums:U(i,"vacuum").map(t=>({entity:t}))};case"activity":return{entities:"auto"};case"agenda":return{calendars:U(i,"calendar").slice(0,1)};case"media":return{entities:U(i,"media_player")};case"covers":return{covers:U(i,"cover").map(t=>({entity:t}))};case"infoline":return{items:[{type:"weather",entity:H(i,"weather")}]};case"news":return{feeds:ke()};case"card":return{card:{type:"entities",entities:[]}};default:return{}}},re=e=>e.toLowerCase().replace(/ä/g,"ae").replace(/ö/g,"oe").replace(/ü/g,"ue").replace(/ß/g,"ss").replace(/[^a-z0-9]+/g,"_").replace(/^_+|_+$/g,"")||"neu",O=(e,i)=>{let t=new Set(i);if(!t.has(e))return e;let n=2;for(;t.has(`${e}_${n}`);)n++;return`${e}_${n}`},S=(e,i,t,n,a,s,r={})=>({id:e,type:i,x:t,y:n,w:a,h:s,options:r}),X=[{id:"leer",name:"Leere Seite",build:()=>({duration:30,background:{type:"none"},palette:"normal",widgets:[]})},{id:"mitteilungen",name:"Mitteilungen",build:()=>({duration:30,background:{type:"none"},palette:"normal",widgets:[S("mitteilungen","notifications",0,0,12,8,{})]})},{id:"kinder",name:"F\xFCr Kinder",build:e=>({duration:45,kids:!0,background:{type:"none"},palette:"normal",widgets:[S("uhr","analog",0,0,6,8,{}),S("tag","dayclock",6,0,6,4,{}),S("wetter","weather",6,4,6,4,{entity:H(e,"weather")})]})},{id:"wortuhr",name:"Wortuhr",build:()=>({duration:60,background:{type:"none"},palette:"normal",widgets:[S("wortuhr","wordclock",0,0,12,8,{face:"black"})]})},{id:"fern_uhr",name:"Fernseite: Uhrzeit",build:()=>({duration:30,background:{type:"none"},palette:"normal",widgets:[S("uhr","clock",0,1,12,5,{align:"center",valign:"center"}),S("datum","date",0,6,12,1,{align:"center",size:44})]})},{id:"fern_wert",name:"Fernseite: ein Wert",build:e=>({duration:30,background:{type:"none"},palette:"normal",widgets:[S("wert","value",0,0,12,8,{style:"huge",entity:H(e,"weather"),attribute:"temperature",name:l("Drau\xDFen"),unit:"\xB0",decimals:0})]})},{id:"fern_satz",name:"Fernseite: ein Satz",build:()=>({duration:30,background:{type:"none"},palette:"normal",widgets:[S("satz","text",0,0,12,8,{style:"huge",text:l("Guten Tag")})]})},{id:"foto",name:"Bilderrahmen",build:e=>({duration:90,background:{type:"photo"},palette:"normal",widgets:[S("uhr","clock",0,4,6,2,{valign:"end"}),S("datum","date",0,6,7,1),S("zeile","infoline",0,7,8,1,{items:[{type:"weather",entity:H(e,"weather")}]})]})},{id:"standby",name:"StandBy",build:e=>({duration:60,background:{type:"none"},palette:"normal",widgets:[S("uhr","clock",0,2,7,3,{valign:"end"}),S("datum","date",0,5,7,1,{color:"accent",size:28}),S("karte","weather",8,1,4,6,{entity:H(e,"weather"),variant:"card"})]})},{id:"morgen",name:"Guten Morgen (KI-Zusammenfassung)",build:e=>({duration:45,background:{type:"none"},palette:"normal",show_if:[{condition:"time",after:"05:00",before:"11:00"}],widgets:[S("uhr","clock",9,0,3,1,{size:"small",align:"end"}),S("ueberblick","summary",0,0,8,8),S("wetter","weather",8,1,4,6,{entity:H(e,"weather"),variant:"card"}),S("datum","date",8,7,4,1,{align:"end"})]})},{id:"tagesschau100",name:"tagesschau in 100 Sekunden",build:()=>({duration:110,background:{type:"none"},palette:"normal",widgets:[S("video","newsvideo",0,0,12,8,{label:!1})]})},{id:"news",name:"Nachrichten",build:()=>({duration:60,background:{type:"none"},palette:"normal",widgets:[S("aufmacher","news",0,0,12,7,{feeds:ke(),interval:12}),S("laufband","news",0,7,12,1,{feeds:ke(),variant:"ticker"})]})},{id:"tagesvorschau",name:"Tagesvorschau am Morgen",build:e=>({duration:30,background:{type:"none"},palette:"normal",show_if:[{condition:"time",after:"05:00",before:"11:00"}],widgets:[S("vorschau","today",0,0,12,7,{calendars:U(e,"calendar").slice(0,2),weather:H(e,"weather")}),S("zeile","infoline",0,7,12,1,{items:[{type:"weather",entity:H(e,"weather")}]})]})},{id:"musik",name:"L\xE4uft gerade (ganze Seite)",build:e=>{let i=U(e,"media_player");return{duration:30,background:{type:"none"},palette:"normal",show_if:[{condition:"or",conditions:i.map(t=>({condition:"state",entity:t,state:"playing"}))}],widgets:[S("musik","media",0,0,12,8,{entities:i,variant:"full"})]}}},{id:"mein-zuhause",name:"Mein Zuhause (wie eine Smart-Home-App)",build:e=>{let i=[...U(e,"light"),...U(e,"lock"),...U(e,"switch")].slice(0,12);return{duration:30,background:{type:"none"},palette:"normal",widgets:[S("pillen","pills",0,0,12,1,{}),S("geraete","hometiles",0,1,12,7,{entities:i,label:l("Ger\xE4te")})]}}},{id:"musik-vollbild",name:"Musik im Vollbild (wie beim Liedwechsel)",build:e=>{let i=U(e,"media_player");return{duration:30,background:{type:"music"},palette:"normal",tickers:"no_home",show_if:[{condition:"or",conditions:i.map(t=>({condition:"state",entity:t,state:"playing"}))}],widgets:[S("musik","media",0,0,12,8,{entities:i,variant:"side"})]}}},{id:"artikel",name:"Wikipedia-Artikel des Tages",build:()=>({duration:25,background:{type:"none"},palette:"normal",widgets:[S("artikel","daily",0,0,12,8)]})},{id:"zitat",name:"Zitat",build:()=>({duration:20,background:{type:"none"},palette:"normal",widgets:[S("zitat","daily",0,0,12,8,{kind:"quote"})]})},{id:"kamera",name:"Kamera als Hintergrund",build:e=>({duration:30,background:{type:"camera",entity:H(e,"camera"),refresh:20},palette:"normal",widgets:[S("uhr","clock",0,4,6,2,{valign:"end"}),S("datum","date",0,6,7,1),S("zeile","infoline",0,7,10,1,{items:[{type:"weather",entity:H(e,"weather")},{type:"waste"}]})]})},{id:"info",name:"Info mit Kopfzeile",build:()=>({duration:20,background:{type:"none"},palette:"normal",widgets:[S("titel","text",0,0,6,1,{text:l("Titel"),style:"label"}),S("uhr","clock",9,0,3,1,{size:"small",align:"end"})]})}],Kl=e=>Object.values(e?.states??{}).find(i=>i.entity_id.startsWith("binary_sensor.")&&["motion","occupancy","presence"].includes(i.attributes.device_class))?.entity_id,Hl=e=>{let i=t=>{let n=e?.states[t];return n?.state==="playing"?0:n?.state==="paused"?1:n?.attributes.media_title?2:3};return U(e,"media_player").sort((t,n)=>i(t)-i(n)).slice(0,3)},ra=[{id:"klingel",name:"Klingel \u2192 Vollbild",build:e=>({name:l("Klingel"),enabled:!0,entity:"",to:"on",kind:"alarm",camera:H(e,"camera"),title:l("Es klingelt"),where:l("Haust\xFCr"),max:120,hold_after:30})},{id:"bewegung",name:"Bewegung \u2192 Bild-im-Bild",build:e=>({name:l("Bewegung"),enabled:!0,entity:"",to:"on",kind:"live",camera:H(e,"camera"),title:l("Bewegung"),where:"",duration:30,cooldown:120})},{id:"geraet",name:"Ger\xE4t fertig \u2192 Hinweis",build:()=>({name:l("Ger\xE4t fertig"),enabled:!0,entity:"",from:"on",to:"off",kind:"info",icon:"washer",title:l("Waschmaschine fertig"),where:"",chip:l("W\xE4sche fertig")})},{id:"warnung",name:"Warnung \u2192 Vollbild",build:()=>({name:l("Warnung"),enabled:!0,entity:"",to:"on",kind:"info",icon:"warning",title:l("Warnung"),where:"",text_attribute:"headline",at_night:!0,duration:120})},{id:"seite",name:"Bewegung \u2192 Seite zeigen",build:(e,i)=>({name:l("Bewegung \u2192 Seite"),enabled:!0,entity:Kl(e),to:"on",kind:"page",page:i?.pages[0]?.id,title:"",where:"",duration:60})},{id:"musik",name:"Musik \u2192 Cover",build:e=>({name:l("Musik"),enabled:!0,kind:"media",entities:Hl(e),title:"",where:""})}];var Gl,Vl=e=>Gl??=(async()=>{let i=[],t=async(n,a,s)=>{if(i.length>=200)return;let r;try{r=await e.callWS({type:"media_source/browse_media",media_content_id:n})}catch{return}for(let o of r.children??[]){let d=s?`${s}/${o.title}`:o.title;o.can_expand?a<2&&await t(o.media_content_id,a+1,d):(o.media_class==="music"||o.media_content_type?.startsWith("audio/"))&&i.push([o.media_content_id,d])}};return await t("media-source://media_source/local",0,""),i})(),je=class extends D{constructor(){super(...arguments);this.sounds=[];this.media=[]}firstUpdated(){this.hass&&Vl(this.hass).then(t=>this.media=t)}emit(t,n){this.dispatchEvent(new CustomEvent("sounds-changed",{detail:{sounds:t,key:n}}))}render(){let t=this.sounds,n=(a,s,r)=>this.emit(t.map((o,d)=>d===a?{...o,[s]:r}:o),`sound-${t[a].id}-${s}`);return p`<h4>${l("Eigene T\xF6ne")}</h4>
      <p class="hint">${l("Audiodatei in HA unter Medien \u2192 Lokale Medien hochladen und hier ausw\xE4hlen \u2013 oder einen Link eintragen. Danach steht der Ton bei jedem Ereignis zur Wahl.")}</p>
      ${t.map((a,s)=>p`<div class="row">
          <input .value=${a.name} placeholder=${l("Name")} @input=${r=>n(s,"name",r.target.value)} />
          <input
            .value=${a.url}
            list="media"
            placeholder="media-source://…, /local/… ${l("oder")} https://…"
            @input=${r=>n(s,"url",r.target.value.trim())}
          />
          <button title=${l("Anh\xF6ren")} ?disabled=${!a.url} @click=${()=>{gt(a.id,70,{hass:this.hass,library:t})}}>${A("play")}</button>
          <button class="danger" title=${l("L\xF6schen")} @click=${()=>this.emit(t.filter((r,o)=>o!==s))}>${A("close")}</button>
        </div>`)}
      <datalist id="media">${this.media.map(([a,s])=>p`<option value=${a}>${s}</option>`)}</datalist>
      <button @click=${()=>this.emit([...t,{id:O("ton",t.map(a=>a.id)),name:l("Mein Ton"),url:""}])}>${l("+ Ton hinzuf\xFCgen")}</button>`}};je.properties={hass:{attribute:!1},sounds:{attribute:!1},media:{state:!0}},je.styles=C`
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
  `;z("af-sound-library",je);var Ze=class extends D{constructor(){super(...arguments);this.pageId="";this.displayId="";this.selected=null;this.selection=[];this.orientation="landscape";this.grid=!0;this.scale=.5;this.resize=new ResizeObserver(()=>this.measure())}get stage(){let t=this.config?.displays.find(n=>n.id===this.displayId);return Gn(j[this.orientation],Hn(t?.theme??this.config?.design?.theme))}measure(){let t=this.stage,n=Math.max(320,window.innerHeight-220),a=Math.min(this.offsetWidth/t.w,n/t.h);a>0&&Math.abs(a-this.scale)>.001&&(this.scale=a)}willUpdate(t){t.has("orientation")&&this.measure()}connectedCallback(){super.connectedCallback(),this.resize.observe(this)}disconnectedCallback(){super.disconnectedCallback(),this.resize.disconnect()}emit(t,n){this.dispatchEvent(new CustomEvent(t,{detail:n}))}down(t,n,a,s,r){if(t.stopPropagation(),t.preventDefault(),s==="move"&&(t.shiftKey||t.metaKey||t.ctrlKey)){this.emit("select",{id:n.id,toggle:!0});return}let o=s==="move"&&this.selection.length>1&&this.selection.includes(n.id)?this.selection:[n.id];this.emit("select",{id:n.id,keep:o.length>1});let d=o.filter(c=>r[c]).map(c=>({id:c,pos:{...r[c]}}));this.drag={id:n.id,mode:s,x0:t.clientX,y0:t.clientY,orig:{...a},group:d},t.currentTarget.setPointerCapture(t.pointerId)}move(t){let n=this.drag;if(!n)return;let a=this.stage,s=Gt((t.clientX-n.x0)/this.scale/((a.w-2*a.padX+a.gap)/a.cols)),r=Gt((t.clientY-n.y0)/this.scale/((a.h-2*a.padY+a.gap)/a.rows)),o=n.orig;if(n.mode==="resize"){let f={x:o.x,y:o.y,w:Math.min(Math.max(De,o.w+s),a.cols-o.x),h:Math.min(Math.max(De,o.h+r),a.rows-o.y)};this.emit("move",{moves:[{id:n.id,...f}],done:!1});return}let d=n.group.map(f=>f.pos),c=Math.min(Math.max(s,-Math.min(...d.map(f=>f.x))),Math.min(...d.map(f=>a.cols-f.x-f.w))),u=Math.min(Math.max(r,-Math.min(...d.map(f=>f.y))),Math.min(...d.map(f=>a.rows-f.y-f.h)));this.emit("move",{moves:n.group.map(({id:f,pos:h})=>({id:f,x:h.x+c,y:h.y+u,w:h.w,h:h.h})),done:!1})}guides(t){let n=this.drag;if(!n)return{v:[],h:[]};let a=this.stage,s=new Set(n.group.map(h=>h.id)),r=h=>{let m=ht(a,h);return{v:[m.left,m.left+m.width/2,m.left+m.width],h:[m.top,m.top+m.height/2,m.top+m.height]}},o=Object.entries(t).filter(([h])=>s.has(h)).map(([,h])=>r(h)),d=Object.entries(t).filter(([h])=>!s.has(h)).map(([,h])=>r(h)),c=(h,m)=>h.filter(g=>m.some(b=>Math.abs(g-b)<.5)),u=new Set,f=new Set;for(let h of o)for(let m of d)c(h.v,m.v).forEach(g=>u.add(g)),c(h.h,m.h).forEach(g=>f.add(g));return{v:[...u],h:[...f]}}up(){this.drag&&(this.emit("move",{moves:[],done:!0}),this.drag=void 0)}render(){let t=this.config?.pages.find(d=>d.id===this.pageId),n=this.scale,a=this.stage,s=ze(t?.widgets??[],this.orientation),r=this.guides(s),o=this.selection.length>1;return p`<div class="frame" style="width:${a.w*n}px;height:${a.h*n}px">
      <af-display
        preview
        .hass=${this.hass}
        .config=${this.config}
        display-id=${this.displayId}
        .fixedPage=${this.pageId}
        .forceOrientation=${this.orientation}
      ></af-display>
      <div class="edit" @pointerdown=${()=>this.emit("select",{id:null})} @pointermove=${this.move} @pointerup=${this.up} @pointercancel=${this.up}>
        ${this.grid?Array.from({length:a.cols*a.rows},(d,c)=>{let u=ht(a,{x:c%a.cols,y:Math.floor(c/a.cols),w:1,h:1});return p`<i class="cell" style="left:${u.left*n}px;top:${u.top*n}px;width:${u.width*n}px;height:${u.height*n}px"
                ><b class="half v"></b><b class="half h"></b
              ></i>`}):y}
        ${(t?.widgets??[]).map(d=>{let c=s[d.id];if(!c)return y;let u=ht(a,c),f=this.selected===d.id||this.selection.includes(d.id),h=!Vn(this.hass,d.show_if,{display:this.displayId,orientation:this.orientation});return p`<div
            class="box ${f?"sel":""} ${h?"hidden":""}"
            style="left:${u.left*n}px;top:${u.top*n}px;width:${u.width*n}px;height:${u.height*n}px"
            @pointerdown=${m=>this.down(m,d,c,"move",s)}
          >
            <span class="tag">${l(P[d.type]?.name??d.type)}${h?` \xB7 ${l("bedingt")}`:""}</span>
            ${f&&!o?p`<span class="handle" @pointerdown=${m=>this.down(m,d,c,"resize",s)}></span>`:y}
          </div>`})}
        ${r.v.map(d=>p`<i class="guide v" style="left:${d*n}px"></i>`)}
        ${r.h.map(d=>p`<i class="guide h" style="top:${d*n}px"></i>`)}
      </div>
    </div>`}};Ze.properties={hass:{attribute:!1},config:{attribute:!1},pageId:{attribute:!1},displayId:{attribute:!1},selected:{attribute:!1},selection:{attribute:!1},orientation:{attribute:!1},scale:{state:!0},grid:{type:Boolean}},Ze.styles=C`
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
  `;z("af-canvas",Ze);var Ct=["presets","home_ticker","home_ticker_speed","news_band","ticker_detail","ticker_look","cover_players","language"],Dt=e=>Object.fromEntries(Object.entries(e).filter(([i])=>!Ct.includes(i))),qe=(e,i)=>{let t=document.createElement("a");t.href=URL.createObjectURL(new Blob([i],{type:"text/yaml"})),t.download=e,t.click(),setTimeout(()=>URL.revokeObjectURL(t.href),1e3)},Ne=()=>new Promise(e=>{let i=document.createElement("input");i.type="file",i.accept=".yaml,.yml,.txt,text/yaml,text/plain",i.oncancel=()=>e(null),i.onchange=()=>{let t=i.files?.[0];if(!t)return e(null);t.text().then(e,()=>e(null))},i.click()}),Ul="sensor binary_sensor light switch media_player weather camera calendar todo person climate cover lock input_boolean input_number input_select input_text input_datetime button script automation scene vacuum fan alarm_control_panel device_tracker sun update number select event image lawn_mower valve water_heater humidifier siren timer counter".split(" "),jl=/(?<![\w/.-])([a-z_]+)\.([a-z0-9_]+)(?![\w.])/g,Zl=new Set(["service","action","perform_action"]),zt=(e,i)=>{if(!i)return[];let t=new Set([...Ul,...Object.keys(i.states).map(r=>r.split(".")[0])]),n=i.services??{},a=new Set,s=r=>{if(typeof r=="string")for(let o of r.matchAll(jl))t.has(o[1])&&!i.states[o[0]]&&!n[o[1]]?.[o[2]]&&a.add(o[0]);else if(Array.isArray(r))r.forEach(s);else if(r&&typeof r=="object")for(let[o,d]of Object.entries(r))Zl.has(o)||s(d)};return s(e),[...a].sort()},la=(e,i,t)=>{let n=new RegExp(`(?<![\\w/.-])${i.replace(/\./g,"\\.")}(?![\\w.])`,"g"),a=s=>typeof s=="string"?s.replace(n,t):Array.isArray(s)?s.map(a):s&&typeof s=="object"?Object.fromEntries(Object.entries(s).map(([r,o])=>[r,a(o)])):s;return a(e)};var ge=e=>JSON.parse(JSON.stringify(e)),oa=[["Zeit",["clock","date","dayclock","analog","wordclock","pixel","countdown","timer"]],["Wetter und Natur",["weather","radar","sky","air"]],["Zuhause",["rooms","status","warnings","activity","covers","vacuum","batteries","persons","map","pet","camera","doorlog","notifications"]],["Energie und Auto",["power","price","consumers","balance","appliances","car","commute"]],["Alltag",["today","agenda","calendar","waste","todo","board","departures","qr","job"]],["Medien und Inhalte",["media","news","newsvideo","daily","summary","infoline","image","text"]],["Werte und Diagramme",["value","list","gauge","chart","card"]]],ql=e=>{let i=a=>!!P[a]&&(e||a!=="card"),t=new Set(oa.flatMap(([,a])=>a)),n=Object.keys(P).filter(a=>!t.has(a));return[...oa,["Weitere",n]].map(([a,s])=>[a,s.filter(i)]).filter(([,a])=>a.length)},Ye=class extends D{constructor(){super(...arguments);this.pageId="";this.displayId="";this.hoverWidget="";this.find="";this.advanced=!1;this.widgetId=null;this.multi=[];this.clip=null;this.pageImport=null;this.remap=null;this.menu="";this.layout="landscape";this.onCopy=t=>{if(t.composedPath()[0]?.matches?.("input, textarea, select, [contenteditable]")||!this.selection.length)return;let a=this.selectedWidgets();t.preventDefault(),t.clipboardData?.setData("text/plain",ne({ambiframe_widgets:a},{lineWidth:120})),this.clip=a,this.message={kind:"ok",text:a.length===1?l("Widget kopiert."):l("{n} Widgets kopiert.",{n:a.length})}};this.onPaste=t=>{if(t.composedPath()[0]?.matches?.("input, textarea, select, [contenteditable]"))return;let a=t.clipboardData?.getData("text/plain")??"";this.pasteText(a)&&t.preventDefault()};this.onKey=t=>{let n=t.composedPath()[0]?.matches?.("input, textarea, select, [contenteditable]"),a=t.metaKey||t.ctrlKey;if(!n&&this.widgetId){let s=De,r={ArrowLeft:[-s,0],ArrowRight:[s,0],ArrowUp:[0,-s],ArrowDown:[0,s]};if(t.key==="Delete"||t.key==="Backspace")t.preventDefault(),this.removeWidget();else if(t.key==="Escape")this.widgetId=null,this.multi=[];else if(r[t.key]){t.preventDefault();let[o,d]=r[t.key],c=j[this.layout],f=(this.page?.widgets??[]).filter(h=>this.selection.includes(h.id)).map(h=>({id:h.id,pos:this.posOf(h)}));if(!f.length)return;if(t.shiftKey){let h=f[0].pos,m={...h,w:Math.min(Math.max(s,h.w+o),c.cols-h.x),h:Math.min(Math.max(s,h.h+d),c.rows-h.y)};this.updatePage(g=>this.setPos(g,f[0].id,m),"keys")}else f.every(({pos:m})=>m.x+o>=0&&m.x+m.w+o<=c.cols&&m.y+d>=0&&m.y+m.h+d<=c.rows)&&this.updatePage(m=>f.forEach(({id:g,pos:b})=>this.setPos(m,g,{...b,x:b.x+o,y:b.y+d})),"keys")}else a&&t.key.toLowerCase()==="d"&&(t.preventDefault(),this.duplicateWidget())}}}mutate(t,n=""){this.dispatchEvent(new CustomEvent("change",{detail:{fn:t,coalesce:n}}))}set message(t){t&&this.dispatchEvent(new CustomEvent("note",{detail:t}))}set coalesceKey(t){t||this.dispatchEvent(new CustomEvent("change-end"))}connectedCallback(){super.connectedCallback(),window.addEventListener("keydown",this.onKey),window.addEventListener("copy",this.onCopy),window.addEventListener("paste",this.onPaste)}disconnectedCallback(){super.disconnectedCallback(),window.removeEventListener("keydown",this.onKey),window.removeEventListener("copy",this.onCopy),window.removeEventListener("paste",this.onPaste)}render(){return this.config?this.renderPages():y}willUpdate(t){(t.has("pageId")||t.has("layout"))&&(this.multi=[]),this.config&&!this.config.pages.some(n=>n.id===this.pageId)&&(this.pageId=this.config.pages[0]?.id??""),this.widgetId&&!this.page?.widgets.some(n=>n.id===this.widgetId)&&(this.widgetId=null)}get selection(){let t=new Set(this.page?.widgets.map(n=>n.id));return this.widgetId?[this.widgetId,...this.multi.filter(n=>n!==this.widgetId&&t.has(n))]:[]}onSelect(t){let{id:n,toggle:a,keep:s}=t.detail,r=this.selection;if(!n)this.widgetId=null,this.multi=[];else if(a)if(r.includes(n)){let o=r.filter(d=>d!==n);this.widgetId=o[0]??null,this.multi=o.slice(1)}else this.widgetId?this.multi=[...this.multi,n]:this.widgetId=n;else s&&r.includes(n)?(this.widgetId=n,this.multi=r.filter(o=>o!==n)):(this.widgetId=n,this.multi=[])}selectedWidgets(){let t=this.selection;return ge((this.page?.widgets??[]).filter(n=>t.includes(n.id)))}async copyWidgets(t=this.selectedWidgets()){if(t.length){this.clip=t;try{await navigator.clipboard.writeText(ne({ambiframe_widgets:t},{lineWidth:120}))}catch{}this.message={kind:"ok",text:t.length===1?l("Widget kopiert \u2013 mit \u2318V oder \u201EEinf\xFCgen\u201C auf einer Seite einsetzen."):l("{n} Widgets kopiert \u2013 mit \u2318V oder \u201EEinf\xFCgen\u201C auf einer Seite einsetzen.",{n:t.length})}}}pasteWidgets(t){let n=this.page;if(!n||!t.length)return;let a=n.widgets.map(d=>d.id),s=[],r=t.every(d=>n.widgets.some(c=>c.x===d.x&&c.y===d.y&&c.type===d.type)),o=n.widgets.some(d=>d.portrait);this.updatePage(d=>{for(let c of t){if(!c?.type||!P[c.type])continue;let u=ge(c);u.id=O(u.id||u.type,[...a,...s]),s.push(u.id),u.w=Math.min(Math.max(1,u.w??2),12),u.h=Math.min(Math.max(1,u.h??1),8),u.x=Math.min(Math.max(0,(u.x??0)+(r?1:0)),12-u.w),u.y=Math.min(Math.max(0,(u.y??0)+(r?1:0)),8-u.h),u.options??={},o?u.portrait||(u.portrait={x:0,y:Math.max(0,j.portrait.rows-Math.min(u.h,j.portrait.rows)),w:j.portrait.cols,h:Math.min(u.h,j.portrait.rows)}):delete u.portrait,d.widgets.push(u)}}),this.widgetId=s[0]??null,this.multi=s.slice(1)}pasteText(t){let n;try{n=te(t)}catch{return!1}return Array.isArray(n?.ambiframe_widgets)?(this.pasteWidgets(n.ambiframe_widgets),!0):n?.ambiframe_page&&typeof n.ambiframe_page=="object"?(this.importPage(n.ambiframe_page),!0):!1}saveWidgetTemplate(){let t=this.selectedWidgets();if(!t.length)return;let n=prompt(l("Name der Vorlage"),t.length===1?l(P[t[0].type]?.name??t[0].type):l("{n} Widgets",{n:t.length}));n?.trim()&&(this.mutate(a=>{let s=(a.templates??={}).widgets??=[],r=s.find(o=>o.name===n.trim());r?r.widgets=t:s.push({name:n.trim(),widgets:t})}),this.message={kind:"ok",text:l("Vorlage \u201E{name}\u201C gespeichert \u2013 unter \u201EEigene Vorlagen\u201C.",{name:n.trim()})})}savePageTemplate(){let t=this.page;if(!t)return;let n=prompt(l("Name der Seitenvorlage"),t.name);if(!n?.trim())return;let{id:a,name:s,...r}=ge(t);this.mutate(o=>{let d=(o.templates??={}).pages??=[],c=d.find(u=>u.name===n.trim());c?c.page=r:d.push({name:n.trim(),page:r})}),this.menu="",this.message={kind:"ok",text:l("Seitenvorlage \u201E{name}\u201C gespeichert \u2013 unter \u201E+ Neu\u201C.",{name:n.trim()})}}async exportPage(){let t=this.page;if(!t)return;let n=ne({ambiframe_page:t},{lineWidth:120});try{await navigator.clipboard.writeText(n),this.message={kind:"ok",text:l("Seite \u201E{name}\u201C als YAML kopiert \u2013 woanders mit \u201E+ Neu \u2192 Seite importieren\u201C oder \u2318V einsetzen.",{name:t.name})}}catch{this.pageImport=n,this.message={kind:"ok",text:l("Seite unten als YAML \u2013 zum Kopieren markieren.")}}}async importFile(){this.menu="";let t=await Ne();if(t!==null)try{let n=te(t);this.importPage(n?.ambiframe_page??n)}catch(n){this.message={kind:"error",text:l("Import fehlgeschlagen: {error}",{error:String(n?.message??n)})}}}remapEntity(t,n){let a=this.remap;if(!a||!n.trim())return;this.mutate(r=>{let o=r.pages.findIndex(d=>d.id===a.page);o>=0&&(r.pages[o]=la(r.pages[o],t,n.trim()))});let s=a.missing.filter(r=>r!==t);this.remap=s.length?{...a,missing:s}:null}importPage(t,n){if(!Array.isArray(t.widgets)){this.message={kind:"error",text:l("Keine Seite erkannt (es fehlen \u201Ewidgets\u201C).")};return}let a=n??t.name??l("Importierte Seite"),s=O(re(a),this.config?.pages.map(d=>d.id)??[]),r={duration:30,background:{type:"none"},palette:"normal",...ge(t),id:s,name:a};this.mutate(d=>{d.pages.push(r),(d.displays.find(u=>u.id===this.displayId)??d.displays[0])?.playlist.push({page:s})}),this.pageId=s,this.widgetId=null,this.menu="",this.pageImport=null;let o=zt(r,this.hass);this.remap=o.length?{page:s,missing:o}:null,this.message={kind:"ok",text:l("Seite \u201E{name}\u201C angelegt \u2013 Seiten-IDs in Aktionen ggf. anpassen.",{name:a})}}get page(){return this.config?.pages.find(t=>t.id===this.pageId)}get widget(){return this.page?.widgets.find(t=>t.id===this.widgetId)}updatePage(t,n=""){let a=this.pageId;this.mutate(s=>{let r=s.pages.find(o=>o.id===a);r&&t(r)},n)}posOf(t){return this.layout==="landscape"?{x:t.x,y:t.y,w:t.w,h:t.h}:ze(this.page?.widgets??[],"portrait")[t.id]??{x:0,y:0,w:j.portrait.cols,h:1}}setPos(t,n,a){let s=t.widgets.find(r=>r.id===n);if(s){if(this.layout==="landscape"){Object.assign(s,a);return}if(t.widgets.some(r=>!r.portrait)){let r=ze(t.widgets,"portrait");for(let o of t.widgets)o.portrait??=r[o.id]??{x:0,y:j.portrait.rows-1,w:j.portrait.cols,h:1}}s.portrait={...a}}}updateWidget(t,n=""){let a=this.widgetId;this.updatePage(s=>{let r=s.widgets.find(o=>o.id===a);r&&t(r)},n)}addPage(t){let n=X.find(r=>r.id===t)??X[0],a=n.id==="leer"?l("Neue Seite"):l(n.name),s=O(re(a),this.config?.pages.map(r=>r.id)??[]);this.mutate(r=>{r.pages.push({id:s,name:a,...n.build(this.hass)}),(r.displays.find(d=>d.id===this.displayId)??r.displays[0])?.playlist.push({page:s})}),this.pageId=s,this.widgetId=null,this.menu=""}get targetDisplay(){return this.config?.displays.find(t=>t.id===this.displayId)??this.config?.displays[0]}showOnDisplay(){let t=this.page,n=this.targetDisplay?.id;!t||!n||(this.mutate(a=>a.displays.find(s=>s.id===n)?.playlist.push({page:t.id})),this.message={kind:"ok",text:l("\u201E{page}\u201C l\xE4uft jetzt auf \u201E{name}\u201C \u2013 Dauer und \u201EWann?\u201C unter Inhalte.",{page:t.name,name:this.targetDisplay.name})})}duplicatePage(){let t=this.page;if(!t)return;let n=O(`${t.id}_kopie`,this.config?.pages.map(r=>r.id)??[]),a=(this.config?.displays??[]).filter(r=>r.playlist.some(o=>o.page===t.id)).map(r=>r.name);this.mutate(r=>{r.pages.push({...ge(t),id:n,name:`${t.name} (Kopie)`});let o=r.displays.filter(d=>d.playlist.some(c=>c.page===t.id));for(let d of o){let c=d.playlist.findIndex(u=>u.page===t.id);d.playlist.splice(c+1,0,{...ge(d.playlist[c]),page:n})}o.length||(r.displays.find(d=>d.id===this.displayId)??r.displays[0])?.playlist.push({page:n})});let s=a.length?a.join(", "):(this.config?.displays.find(r=>r.id===this.displayId)??this.config?.displays[0])?.name;s&&(this.message={kind:"ok",text:l("Kopie l\xE4uft auf: {list} \u2013 wie das Original, direkt dahinter.",{list:s})}),this.pageId=n}removePage(){let t=this.page;if(!t)return;if((this.config?.pages.length??0)<=1){this.message={kind:"error",text:l("Die letzte Seite l\xE4sst sich nicht l\xF6schen \u2013 lege vorher eine andere an.")};return}let n=[],a=[];this.mutate(r=>{r.pages=r.pages.filter(d=>d.id!==t.id);let o=r.events.filter(d=>(d.kind==="page"||d.kind==="control"&&d.action==="page")&&d.page===t.id);n=o.map(d=>d.name||d.title||d.id),r.events=r.events.filter(d=>!o.includes(d));for(let d of r.events)d.page===t.id&&delete d.page;for(let d of r.displays)d.playlist=d.playlist.filter(c=>c.page!==t.id),d.playlist.length||(d.playlist=[{page:r.pages[0].id}],a.push(d.name)),d.night?.page===t.id&&delete d.night.page,Array.isArray(d.events)&&(d.events=d.events.filter(c=>!o.some(u=>u.id===c)));for(let d of r.pages)for(let c of d.widgets)for(let u of["tap_action","hold_action"])c[u]?.action==="page"&&c[u]?.page===t.id&&delete c[u]}),this.widgetId=null;let s=n.length?l("Seite \u201E{name}\u201C und der Moment \u201E{events}\u201C, der sie zeigt, gel\xF6scht \u2013 mit \u21B6 zur\xFCckholen.",{name:t.name,events:n.join("\u201C, \u201E")}):l("Seite \u201E{name}\u201C gel\xF6scht \u2013 mit \u21B6 zur\xFCckholen.",{name:t.name});this.message={kind:"ok",text:a.length?`${s} ${l("{list} zeigt jetzt \u201E{page}\u201C, weil dort sonst keine Seite mehr liefe.",{list:a.join(", "),page:this.config?.pages[0]?.name??""})}`:s}}place(t){let n=this.page;if(!n)return null;let[a,s]=P[t].size,r=(o,d)=>n.widgets.some(c=>o<c.x+c.w&&o+a>c.x&&d<c.y+c.h&&d+s>c.y);for(let o=0;o+s<=8;o++)for(let d=0;d+a<=12;d++)if(!r(d,o))return{id:O(t,n.widgets.map(c=>c.id)),type:t,x:d,y:o,w:a,h:s,options:Nt(t,this.hass)};return{id:O(t,n.widgets.map(o=>o.id)),type:t,x:0,y:0,w:a,h:s,options:Nt(t,this.hass)}}withGhost(t){let n=this.hoverWidget?this.place(this.hoverWidget):null;return n?{...t,pages:t.pages.map(a=>a.id===this.pageId?{...a,widgets:[...a.widgets,n]}:a)}:t}addWidget(t){this.hoverWidget="";let n=this.page;if(!n)return;let[a,s]=P[t].size,r=O(t,n.widgets.map(c=>c.id)),o=(c,u)=>n.widgets.some(f=>c<f.x+f.w&&c+a>f.x&&u<f.y+f.h&&u+s>f.y),d={x:0,y:0};e:for(let c=0;c+s<=8;c++)for(let u=0;u+a<=12;u++)if(!o(u,c)){d={x:u,y:c};break e}this.updatePage(c=>{let u={id:r,type:t,...d,w:a,h:s,options:Nt(t,this.hass)};if(c.widgets.some(f=>f.portrait)){let f=j.portrait,h=Math.min(f.cols,Math.max(2,Math.round(a*f.cols/12))),m=(b,v)=>c.widgets.some(k=>k.portrait&&b<k.portrait.x+k.portrait.w&&b+h>k.portrait.x&&v<k.portrait.y+k.portrait.h&&v+s>k.portrait.y),g={x:0,y:Math.max(0,f.rows-s)};e:for(let b=0;b+s<=f.rows;b++)for(let v=0;v+h<=f.cols;v++)if(!m(v,b)){g={x:v,y:b};break e}u.portrait={...g,w:h,h:Math.min(s,f.rows)}}c.widgets.push(u)}),this.widgetId=r,this.menu=""}duplicateWidget(){let t=this.selectedWidgets();if(!t.length)return;let n=this.page?.widgets.map(s=>s.id)??[],a=[];this.updatePage(s=>{for(let r of t){let o=O(r.id,[...n,...a]);a.push(o);let d={...ge(r),id:o,x:Math.min(r.x+1,12-r.w),y:Math.min(r.y+1,8-r.h)};r.portrait&&(d.portrait={...r.portrait,x:Math.min(r.portrait.x+1,8-r.portrait.w),y:Math.min(r.portrait.y+1,12-r.portrait.h)}),s.widgets.push(d)}}),this.widgetId=a[0]??null,this.multi=a.slice(1)}removeWidget(){let t=this.selection;t.length&&(this.updatePage(n=>n.widgets=n.widgets.filter(a=>!t.includes(a.id))),this.widgetId=null,this.multi=[])}onMove(t){let{moves:n,done:a}=t.detail;if(a){this.coalesceKey="";return}let s=n.filter(r=>{let o=this.page?.widgets.find(c=>c.id===r.id);if(!o)return!1;let d=this.posOf(o);return d.x!==r.x||d.y!==r.y||d.w!==r.w||d.h!==r.h});s.length&&this.updatePage(r=>s.forEach(({id:o,...d})=>this.setPos(r,o,d)),`drag-${n[0]?.id}-${this.layout}`)}form(t,n,a,s){return p`<af-form
      .hass=${this.hass}
      .advanced=${this.advanced}
      .fields=${t}
      .value=${n}
      @value-changed=${r=>{!r.detail?.value||typeof r.detail.value!="object"||Array.isArray(r.detail.value)||(a(r.detail.value),this.coalesceKey=s)}}
    ></af-form>`}renderPages(){let t=this.config,n=t.displays.find(r=>r.id===this.displayId),a=new Set(n?.playlist.map(r=>r.page)),s=this.widget;return p`<div class="pages">
      <aside class="list">
        <div class="head">
          <span>${l("Seiten")}</span>
          <span class="rel">
            <button class="small" @click=${()=>this.menu=this.menu==="page"?"":"page"}>${l("+ Neu")}</button>
            ${this.menu==="page"?p`<div class="menu">
                  ${X.map(r=>p`<button @click=${()=>this.addPage(r.id)}>${l(r.name)}</button>`)}
                  ${t.templates?.pages?.length?p`<div class="sep">${l("Eigene Vorlagen")}</div>
                        ${t.templates.pages.map((r,o)=>p`<div class="menu-row">
                            <button @click=${()=>this.importPage(r.page,r.name)}>${r.name}</button>
                            <button
                              class="x"
                              title=${l("Vorlage l\xF6schen")}
                              @click=${()=>this.mutate(d=>d.templates.pages.splice(o,1))}
                            >
                              ${A("close")}
                            </button>
                          </div>`)}`:y}
                  <div class="sep"></div>
                  <button @click=${()=>(this.pageImport="",this.menu="")}>${l("Seite importieren \u2026")}</button>
                  <button @click=${()=>{this.importFile()}}>${l("Seite aus Datei \u2026")}</button>
                </div>`:y}
          </span>
        </div>
        ${this.remap?p`<div class="import-box remap">
              <span>${l("Diese Entit\xE4ten gibt es bei dir nicht \u2013 eigene w\xE4hlen:")}</span>
              ${this.remap.missing.map(r=>{let o=r.split(".")[0],d=`af-ent-${o}`;return p`<label
                  ><code>${r}</code>
                  <input
                    list=${d}
                    placeholder=${`${o}.\u2026`}
                    @change=${c=>this.remapEntity(r,c.target.value)}
                  />
                </label>`})}
              ${[...new Set(this.remap.missing.map(r=>r.split(".")[0]))].map(r=>p`<datalist id=${`af-ent-${r}`}>${Object.keys(this.hass?.states??{}).filter(o=>o.startsWith(`${r}.`)).map(o=>p`<option value=${o}></option>`)}</datalist>`)}
              <span><button class="small" @click=${()=>this.remap=null}>${l("Sp\xE4ter")}</button></span>
            </div>`:y}
        ${this.pageImport!==null?p`<div class="import-box">
              <textarea
                class="code import"
                rows="8"
                placeholder="ambiframe_page: …"
                .value=${this.pageImport}
                @input=${r=>this.pageImport=r.target.value}
              ></textarea>
              <span>
                <button
                  class="small"
                  @click=${()=>{try{let r=te(this.pageImport??"");this.importPage(r?.ambiframe_page??r)}catch(r){this.message={kind:"error",text:l("Import fehlgeschlagen: {error}",{error:String(r?.message??r)})}}}}
                >
                  ${l("Importieren")}
                </button>
                <button class="small" @click=${()=>this.pageImport=null}>${l("Abbrechen")}</button>
              </span>
            </div>`:y}
        <div class="entries">
        ${t.pages.map(r=>p`<button class="entry ${r.id===this.pageId?"on":""}" @click=${()=>(this.pageId=r.id,this.widgetId=null)}>
            <span class="name">${r.name}</span>
            <span class="meta"
              >${[r.background?.type==="photo"?l("Foto"):"",r.palette==="night"?l("Nacht"):"",r.show_if?.length?l("bedingt"):"",a.has(r.id)?"":l("nicht in Wiedergabe")].filter(Boolean).join(" \xB7 ")||`${r.duration} s`}</span
            >
          </button>`)}
        </div>
      </aside>
      <section class="stage">
        <div class="row-head">
          <span class="seg">
            ${["landscape","portrait"].map(r=>p`<button class="small ${this.layout===r?"on":""}" @click=${()=>this.layout=r}>${r==="landscape"?l("Quer"):l("Hoch")}</button>`)}
          </span>
          ${this.layout==="portrait"?this.page?.widgets.some(r=>r.portrait)?p`<span class="hint"
                  >Eigene Hochformat-Anordnung ·
                  <button class="small" @click=${()=>this.updatePage(r=>r.widgets.forEach(o=>delete o.portrait))}>${l("Automatisch anordnen")}</button></span
                >`:p`<span class="hint">${l("Automatisch gestapelt \u2013 verschieben legt eine eigene Anordnung an")}</span>`:y}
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
        <details class="sect add" ?open=${!this.page?.widgets.length||!!this.find}>
        <summary>+ ${l("Widget hinzuf\xFCgen")}</summary>
        <input
          class="find"
          type="search"
          placeholder=${l("Widget suchen")}
          .value=${this.find}
          @input=${r=>this.find=r.target.value}
        />
        <p class="hint">${l("Mit der Maus \xFCber ein Widget fahren zeigt es oben in der Seite \u2013 Klicken f\xFCgt es hinzu.")}</p>
        <div @mouseleave=${()=>this.hoverWidget=""}>
          ${ql(this.advanced).map(([r,o])=>[r,o.filter(d=>l(P[d].name).toLowerCase().includes(this.find.trim().toLowerCase()))]).filter(([,r])=>r.length).map(([r,o])=>p`<div class="palette">
                <span class="glabel">${l(r)}</span>
                <span class="chips">
                  ${o.map(d=>p`<button class="chip" @mouseenter=${()=>this.hoverWidget=d} @click=${()=>this.addWidget(d)}>${T(P[d].icon)} ${l(P[d].name)}</button>`)}
                </span>
              </div>`)}
        </div>
        ${t.templates?.widgets?.length||this.clip?p`<div class="palette">
              <span class="hint">${l("Eigene Vorlagen:")}</span>
              ${this.clip?p`<button class="chip accent" @click=${()=>this.pasteWidgets(this.clip)}>
                    Einfügen (${this.clip.length===1?P[this.clip[0].type]?.name??this.clip[0].type:`${this.clip.length} Widgets`})
                  </button>`:y}
              ${(t.templates?.widgets??[]).map((r,o)=>p`<span class="chip tpl">
                  <button @click=${()=>this.pasteWidgets(r.widgets)}>${r.name}</button>
                  <button
                    class="x"
                    title=${l("Vorlage l\xF6schen")}
                    @click=${()=>this.mutate(d=>d.templates.widgets.splice(o,1))}
                  >
                    ${A("close")}
                  </button>
                </span>`)}
            </div>`:y}
        </details>
        <div class="hint keys">${l("Ziehen zum Verschieben \xB7 Punkt unten rechts zum Vergr\xF6\xDFern \xB7 Pfeiltasten verschieben, mit \u21E7 Gr\xF6\xDFe \xB7 \u21E7/\u2318-Klick w\xE4hlt mehrere \xB7 \u2318C/\u2318V kopiert und f\xFCgt ein \xB7 \u232B l\xF6scht \xB7 \u2318D dupliziert \xB7 \u2318Z r\xFCckg\xE4ngig")}</div>
      </section>
      <aside class="inspector">
        ${this.selection.length>1?p`<div class="head">
                <span>${l("{n} Widgets ausgew\xE4hlt",{n:this.selection.length})}</span>
              </div>
              <p class="actions-row">
                <button class="small" @click=${()=>{this.copyWidgets()}}>${l("Kopieren")}</button>
                <button class="small" @click=${this.duplicateWidget}>${l("Duplizieren")}</button>
                <button class="small" @click=${this.saveWidgetTemplate}>${l("Als Vorlage")}</button>
                <button class="small danger" @click=${this.removeWidget}>${l("L\xF6schen")}</button>
              </p>
              <p class="hint">${l("Ziehen oder Pfeiltasten verschieben alle gemeinsam. \u21E7/\u2318-Klick nimmt eins heraus, Esc hebt die Auswahl auf.")}</p>`:s?p`<div class="head">
                <span>${T(P[s.type]?.icon)} ${l(P[s.type]?.name??s.type)}</span>
                <span>
                  ${this.advanced?p`<button class="small" @click=${()=>{this.copyWidgets()}} title=${l("Kopieren (\u2318C)")}>${l("Kopieren")}</button>
                        <button class="small" @click=${this.saveWidgetTemplate} title=${l("Als eigene Vorlage speichern")}>${l("Vorlage")}</button>`:y}
                  <button class="small" @click=${this.duplicateWidget} title=${l("Duplizieren")}>${l("Duplizieren")}</button>
                  <button class="small danger" @click=${this.removeWidget} title=${l("L\xF6schen")}>${l("L\xF6schen")}</button>
                </span>
              </div>
              <div class="pos" ?hidden=${!this.advanced}>
                ${["x","y","w","h"].map(r=>{let o=j[this.layout],d=this.posOf(s);return p`<label
                    >${l({x:"Spalte",y:"Zeile",w:"Breite",h:"H\xF6he"}[r])}
                    <input
                      type="number"
                      min=${r==="w"||r==="h"?1:0}
                      max=${r==="x"||r==="w"?o.cols:o.rows}
                      .value=${String(d[r])}
                      @input=${c=>{let u=Number(c.target.value);Number.isFinite(u)&&this.updatePage(f=>this.setPos(f,s.id,{...d,[r]:u}),`pos-${r}-${this.layout}`)}}
                  /></label>`})}
              </div>
              ${this.form(aa,s.options,r=>this.updateWidget(o=>o.options=r,`opt-${s.id}`),`opt-${s.id}`)}
              <h4>${l("Einstellungen")}</h4>
              ${this.form(qi[s.type]??[],s.options,r=>this.updateWidget(o=>o.options=r,`opt-${s.id}`),`opt-${s.id}`)}
              <details class="sect" ?open=${!!s.show_if?.length}>
              <summary>${l("Sichtbarkeit")}<small>${s.show_if?.length?l("{n} Bedingungen",{n:s.show_if.length}):l("immer")}</small></summary>
              ${this.form([{key:"show_if",label:"Nur anzeigen wenn \u2026",type:"conditions"}],{show_if:s.show_if},r=>this.updateWidget(o=>o.show_if=r.show_if??[],`if-${s.id}`),`if-${s.id}`)}
              </details>
              <details class="sect">
              <summary>${l("Darstellung")}<small>${s.look&&Object.keys(s.look).length?l("angepasst"):l("wie die Seite")}</small></summary>
              ${this.form(ea,{look:s.look},r=>this.updateWidget(o=>{r.look&&Object.keys(r.look).length?o.look=r.look:delete o.look},`look-${s.id}`),`look-${s.id}`)}
              </details>
              <details class="sect">
              <summary>${l("Antippen")}<small>${s.tap_action?.action||s.hold_action?.action?l("eigene Aktion"):l("Standard")}</small></summary>
              ${this.form(ia,{tap_action:s.tap_action,hold_action:s.hold_action},r=>this.updateWidget(o=>{for(let d of["tap_action","hold_action"])r[d]?.action?o[d]=r[d]:delete o[d]},`act-${s.id}`),`act-${s.id}`)}
              </details>`:this.page?p`<div class="head">
                  <span>${l("Seite")}</span>
                  <span>
                    ${this.advanced?p`<button class="small" @click=${()=>{this.exportPage()}} title=${l("Als YAML kopieren")}>${l("Exportieren")}</button>
                          <button class="small" @click=${()=>qe(`ambiframe-${this.page.id}.yaml`,ne({ambiframe_page:this.page},{lineWidth:120}))} title=${l("Als Datei speichern")}>${l("Datei")}</button>
                          <button class="small" @click=${this.savePageTemplate} title=${l("Als eigene Seitenvorlage speichern")}>${l("Vorlage")}</button>`:y}
                    ${this.targetDisplay&&!this.targetDisplay.playlist.some(r=>r.page===this.page.id)?p`<button class="small primary" @click=${this.showOnDisplay}>${l("Auf \u201E{name}\u201C zeigen",{name:this.targetDisplay.name})}</button>`:y}
                    <button class="small" @click=${this.duplicatePage}>${l("Duplizieren")}</button>
                    <button class="small danger" @click=${this.removePage}>${l("L\xF6schen")}</button>
                  </span>
                </div>
                ${this.form(sa,this.page,r=>this.updatePage(o=>Object.assign(o,r,{widgets:o.widgets,id:o.id}),`page-${this.pageId}`),`page-${this.pageId}`)}
                <p class="hint">${l("Tipp: Ein Widget anklicken, um es zu bearbeiten.")}</p>`:p`<p class="hint">${l("Noch keine Seite \u2013 oben \u201E+ Neu\u201C.")}</p>`}
      </aside>
    </div>`}};Ye.properties={hoverWidget:{state:!0},find:{state:!0},hass:{attribute:!1},config:{attribute:!1},pageId:{attribute:!1},displayId:{attribute:!1},advanced:{attribute:!1},widgetId:{state:!0},multi:{state:!0},clip:{state:!0},pageImport:{state:!0},remap:{state:!0},menu:{state:!0},layout:{state:!0}},Ye.styles=C`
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
    /* Tastenkürzel nur, wo es eine Tastatur gibt */
    @media (hover: none) {
      .hint.keys {
        display: none;
      }
    }
    details.sect > summary small {
      margin-left: auto;
      font-weight: 400;
      color: var(--secondary-text-color);
    }
    :host {
      display: block;
      color: var(--primary-text-color, #eee);
      font-size: 13px;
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
    button:focus-visible {
      outline: 2px solid var(--primary-color, #f4b14a);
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
    h3 {
      margin: 0 0 12px;
      font-size: 15px;
      font-weight: 500;
    }
    h4 {
      margin: 16px 0 8px;
      font-size: 13px;
      text-transform: none;
      color: var(--secondary-text-color);
      font-weight: 500;
    }
    .ic {
      width: 1.1em;
      height: 1.1em;
      vertical-align: -0.2em;
    }
    .pages {
      display: grid;
      grid-template-columns: 210px minmax(0, 1fr) 380px;
      gap: 16px;
      align-items: start;
    }
    @media (max-width: 1250px) {
      .pages {
        grid-template-columns: 180px minmax(0, 1fr);
      }
      .pages .inspector {
        grid-column: 1 / -1;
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
    .inspector {
      position: sticky;
      top: 72px;
      max-height: calc(100vh - 92px);
      overflow: auto;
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
    /* Gruppenname in einer Spalte, die Knöpfe daneben */
    .palette .glabel {
      flex: none;
      width: 152px;
      color: var(--secondary-text-color);
    }
    .palette .chips {
      flex: 1;
      display: flex;
      flex-wrap: wrap;
      gap: 4px;
    }
    @media (max-width: 760px) {
      .palette .glabel {
        width: 100%;
      }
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
      :host .pages {
        grid-template-columns: minmax(0, 1fr);
      }
      .list .entries {
        display: flex;
        gap: 8px;
        overflow-x: auto;
        scrollbar-width: none;
        padding-bottom: 2px;
      }
      .list .entry {
        flex: none;
        width: auto;
        max-width: 200px;
        margin-top: 8px;
      }
    }
  `;z("af-page-editor",Ye);var pa=Rn(Un(),1);var G=(e,...i)=>e.widgets.some(t=>i.includes(t.type)),Ot=(e,i)=>i.test(e.id)||i.test(e.name),da={photo:e=>e.background.type==="photo",camera:e=>e.background.type==="camera",standby:e=>e.background.type==="none"&&G(e,"clock")&&G(e,"date")&&G(e,"weather","value")&&!G(e,"summary"),morning:e=>G(e,"summary"),weather:e=>G(e,"weather")&&!G(e,"summary")&&!G(e,"date")&&(Ot(e,/wetter|weather/i)||!G(e,"clock")),agenda:e=>G(e,"agenda","calendar")&&!Ot(e,/m[üu]ll|waste|bins/i),waste:e=>G(e,"waste")||Ot(e,/m[üu]ll|waste|bins/i),home:e=>G(e,"rooms","status","covers"),persons:e=>G(e,"persons","car"),energy:e=>G(e,"power","price","balance"),news:e=>G(e,"news"),night:e=>Ot(e,/^nacht$|^night$/i)},ie=[{id:"kitchen",name:"K\xFCche",hint:"Alles im Blick: Fotos, Wetter, Termine, M\xFCll, Haushalt und Energie. Antippen \xF6ffnet das Dashboard.",icon:"home",pages:["photo","morning","standby","agenda","weather","waste","home","energy","news","persons"],display:{orientation:"auto",control:{enabled:!0,mode:"embedded",dashboard:"/",idle:60},sound:{volume:80,quiet:{after:"22:00",before:"07:00"}}}},{id:"hallway",name:"Flur",hint:"Kurz im Vorbeigehen: Uhr, Wetter, M\xFCll und wer zu Hause ist \u2013 gro\xDFe Schrift.",icon:"door",pages:["standby","photo","waste","persons","weather"],display:{orientation:"auto",text_size:"large",control:{enabled:!0,mode:"embedded",dashboard:"/",idle:30},sound:{volume:60,quiet:{after:"22:00",before:"07:00"}}}},{id:"bedroom",name:"Schlafzimmer",hint:"Ruhig und dunkel: Uhr, Fotos, Wetter. Nur die Klingel meldet sich, abends leise, nachts stumm.",icon:"moon",pages:["standby","photo","weather"],eventKinds:["alarm"],display:{mode:"dark",control:{enabled:!0,mode:"embedded",dashboard:"/",idle:30},sound:{volume:35,quiet:{after:"21:00",before:"08:00"}},design:{ambient:{type:"none"}}}},{id:"tv",name:"Fernseher",hint:"Gro\xDFer Bilderrahmen: Fotos, Webcams, Wetter, Nachrichten. Dunkel und ruhig (schont OLED), ohne Bedienung und Ton.",icon:"tv",pages:["photo","camera","weather","news","standby"],eventKinds:["alarm","live"],display:{orientation:"landscape",mode:"dark",text_size:"large",control:{enabled:!1,dashboard:"/",idle:60},sound:{mute:!0},oled:!0,design:{ambient:{type:"none"}}}}],Qe=(e,i)=>{let t=new Set,n=o=>{let d=da[o],c=d&&i.find(u=>!t.has(u.id)&&d(u));return c&&t.add(c.id),c},a=e.pages.includes("photo")?n("photo"):void 0,s=e.pages.filter(o=>o!=="photo").map(n).filter(o=>!!o),r=[];return a&&r.push(a.id),s.forEach((o,d)=>{r.push(o.id),a&&d%2===1&&d<s.length-1&&r.push(a.id)}),!r.length&&i[0]&&r.push(i[0].id),r.map(o=>({page:o}))},Ft=(e,i,t,n)=>{let a=i.pages.find(r=>da.night(r)),s=e.eventKinds?i.events.filter(r=>e.eventKinds.includes(r.kind)).map(r=>r.id):"all";return{id:t,name:n,profile:e.id,playlist:Qe(e,i.pages),night:a?{page:a.id}:{},control:{enabled:!0,dashboard:"/",idle:60},events:s,...structuredClone(e.display)}};var Yl=["welcome","place","content","events","photos","device","done"],Ql=["place","content","device","done"],Jl=["news","morgen","kamera"],Xl=e=>structuredClone(e),le=(e,i)=>Object.keys(e?.states??{}).filter(t=>t.startsWith(`${i}.`)),Je=(e,i)=>String(e?.states[i]?.attributes.friendly_name??i),fe=(e,i,t)=>t.test(i)||t.test(Je(e,i)),ca=/klingel|doorbell|ding|besucher|visitor|ring/i,Ln=/t[üu]r|door|front|eingang|haus|entrance/i,eo=/wasch|washer|washing|trockner|dryer|sp[üu]l|dishwash/i,Xe=class extends D{constructor(){super(...arguments);this.mode="first";this.step=0;this.profileId="kitchen";this.name="";this.pages=new Set;this.extras=new Set;this.language="auto";this.theme="ruhig";this.doorbell={on:!1,entity:"",camera:"",sound:"klangschale"};this.motion={on:!1,entity:"",camera:"",sound:"hinweis"};this.appliances=new Set;this.photos={folder:"",icloud:"",google:"",placeholder:"samples"};this.control="embedded";this.dashboard="/";this.prepared=!1}get steps(){return this.mode==="first"?Yl:Ql}get profile(){return ie.find(t=>t.id===this.profileId)??ie[0]}willUpdate(){if(this.prepared||!this.config)return;this.prepared=!0;let t=this.config;this.language=t.design.language??"auto",this.theme=t.design.theme,this.photos={folder:t.photos.folder??"",icloud:t.photos.icloud??"",google:t.photos.google??"",placeholder:pt(t.photos)},this.dashboard=t.displays[0]?.control?.dashboard??"/",this.pickProfile(this.profileId),this.detectEvents()}doorbellCandidates(){let t=this.hass;return[...le(t,"binary_sensor"),...le(t,"event")].filter(n=>fe(t,n,ca)||t?.states[n]?.attributes.device_class==="doorbell")}motionCandidates(){let t=this.hass,n=le(t,"binary_sensor").filter(a=>["motion","occupancy","presence"].includes(t?.states[a]?.attributes.device_class)||fe(t,a,/bewegung|motion/i));return[...n.filter(a=>fe(t,a,Ln)),...n.filter(a=>!fe(t,a,Ln))]}applianceCandidates(){let t=this.hass;return[...le(t,"input_boolean"),...le(t,"binary_sensor")].filter(n=>fe(t,n,eo))}detectEvents(){let t=this.config?.events??[],n=new Set(t.flatMap(u=>[u.entity,...u.entities??[]])),a=le(this.hass,"camera"),s=a.find(u=>fe(this.hass,u,Ln))??a[0]??"",r=t.find(u=>u.kind==="alarm"&&u.entity&&fe(this.hass,u.entity,ca)),o=t.find(u=>u.kind==="live"),d=r?.entity??this.doorbellCandidates()[0]??"",c=o?.entity??this.motionCandidates()[0]??"";this.doorbell={...this.doorbell,on:!!d&&!r,entity:d,camera:r?.camera??s},this.motion={...this.motion,on:!!c&&!o,entity:c,camera:o?.camera??s},this.appliances=new Set(this.applianceCandidates().filter(u=>!n.has(u)))}pickProfile(t){let n=l(this.profile.name);this.profileId=t;let a=this.profile;(!this.name||this.name===n)&&(this.name=l(a.name)),this.pages=new Set(Qe(a,this.config?.pages??[]).map(o=>o.page));let s=a.display.control;this.control=s?.enabled===!1?"off":s?.mode??"embedded";let r={news:"news",morgen:"morning",kamera:"camera"};this.extras=new Set(this.offeredTemplates().filter(o=>a.pages.includes(r[o])))}offeredTemplates(){let t=this.config?.pages??[],n={news:t.some(a=>a.widgets.some(s=>s.type==="news")),morgen:t.some(a=>a.widgets.some(s=>s.type==="summary")),kamera:t.some(a=>a.background.type==="camera")||!le(this.hass,"camera").length};return Jl.filter(a=>!n[a])}build(){let t=Xl(this.config);this.mode==="first"&&(t.design.theme=this.theme,this.language==="auto"?delete t.design.language:t.design.language=this.language,t.photos={...t.photos,folder:this.photos.folder.trim(),placeholder:this.photos.placeholder},this.photos.google.trim()&&(t.photos.google=this.photos.google.trim()),this.photos.icloud.trim()?t.photos.icloud=this.photos.icloud.trim():delete t.photos.icloud,this.addEvents(t));let n=[];for(let m of this.extras){let g=X.find(v=>v.id===m);if(!g)continue;let b=O(m,t.pages.map(v=>v.id));t.pages.push({id:b,name:l(g.name),...g.build(this.hass)}),n.push(b)}let a=this.profile,s=this.name.trim()||l(a.name),r=this.mode==="first"?t.displays[0]:void 0,o=r?r.id:O(re(s)||"display",t.displays.map(m=>m.id)),d=Ft(a,t,o,s),c=d.playlist.map(m=>m.page).filter(m=>this.pages.has(m)),u=t.pages.map(m=>m.id).filter(m=>this.pages.has(m)&&!c.includes(m)),f=[...c,...u,...n];d.playlist=(f.length?f:[t.pages[0].id]).map(m=>({page:m})),d.control=this.control==="off"?{enabled:!1,dashboard:this.dashboard,idle:60}:{...d.control,enabled:!0,mode:this.control,dashboard:this.dashboard};let h=this.fullyButton();return h&&(d.watchdog={button:h,after:120}),r?t.displays[0]={...r,...d,night:d.night.page?d.night:r.night}:t.displays.push(d),t.setup_complete=!0,{config:t,displayId:o}}addEvents(t){let n=()=>t.events.map(o=>o.id),a=(o,d)=>{let c=ra.find(u=>u.id===o);t.events.push({...c.build(this.hass,t),...d,id:O(o,n())})},s=this.doorbell;if(s.on&&s.entity){let o=s.entity.startsWith("event.");a("klingel",{entity:s.entity,to:o?"*":"on",camera:s.camera||void 0,sound:s.sound||void 0,volume:80})}let r=this.motion;r.on&&r.entity&&a("bewegung",{entity:r.entity,camera:r.camera||void 0,sound:r.sound||void 0,volume:30,quiet:{after:"22:00",before:"07:00"},quiet_action:"mute"});for(let o of this.appliances){let d=o+Je(this.hass,o),c=/trockner|dryer/i.test(d),u=/sp[üu]l|dishwash/i.test(d);a("geraet",{name:Je(this.hass,o),entity:o,title:c?l("Trockner fertig"):u?l("Sp\xFClmaschine fertig"):l("Waschmaschine fertig"),chip:c?l("Trockner fertig"):u?l("Sp\xFClmaschine fertig"):l("W\xE4sche fertig"),icon:c?"dryer":"washer",sound:"glas",volume:50,quiet:{after:"22:00",before:"07:00"},quiet_action:"mute"})}}fullyButton(){if(this.control==="off")return;let t=new Set((this.config?.displays??[]).filter((a,s)=>!(this.mode==="first"&&s===0)).map(a=>a.watchdog?.button)),n=le(this.hass,"button").filter(a=>/start_?url/i.test(a)&&!t.has(a));return n.length===1?n[0]:void 0}finish(){this.dispatchEvent(new CustomEvent("wizard-done",{detail:this.build(),bubbles:!0,composed:!0}))}close(){this.dispatchEvent(new CustomEvent("wizard-close",{bubbles:!0,composed:!0}))}render(){if(!this.config)return y;let t=this.steps,n=t[this.step],a=this.step===t.length-1;return p`<div class="card" role="dialog" aria-modal="true">
      <header>
        <div class="title">${this.mode==="first"?Ce(22):A("sparkle","ic")}${this.mode==="first"?l("Willkommen bei Ambiframe"):l("Neues Display")}</div>
        <div class="dots">${t.map((s,r)=>p`<i class=${r===this.step?"on":r<this.step?"done":""}></i>`)}</div>
      </header>
      <main>${this.renderStep(n)}</main>
      <footer>
        <button class="ghost" @click=${()=>this.close()}>${this.mode==="first"?l("\xDCberspringen"):l("Abbrechen")}</button>
        <span class="grow"></span>
        ${this.step>0?p`<button @click=${()=>this.step--}>${l("Zur\xFCck")}</button>`:y}
        ${a?p`<button class="primary" @click=${()=>this.finish()}>${l("Fertig \u2013 speichern")}</button>`:p`<button class="primary" ?disabled=${n==="place"&&!this.name.trim()} @click=${()=>this.step++}>${l("Weiter")}</button>`}
      </footer>
    </div>`}renderStep(t){switch(t){case"welcome":return this.renderWelcome();case"place":return this.renderPlace();case"content":return this.renderContent();case"events":return this.renderEvents();case"photos":return this.renderPhotos();case"device":return this.renderDevice();default:return this.renderDone()}}renderWelcome(){let t=[["auto",l("automatisch (wie der HA-Benutzer)")],["de","Deutsch"],["en","English"],["nl","Nederlands"],["fr","Fran\xE7ais"]];return p`<h2>${l("Ein ruhiges Bild \u2013 das nur spricht, wenn etwas ist")}</h2>
      <p class="lead">
        ${l("In wenigen Schritten richtest du dein erstes Display ein: wo es h\xE4ngt, was es zeigt, worauf es reagiert. Alles l\xE4sst sich sp\xE4ter im Editor \xE4ndern.")}
      </p>
      <label class="field"
        ><span>${l("Sprache")}</span>
        <select @change=${n=>this.language=n.target.value}>
          ${t.map(([n,a])=>p`<option value=${n} ?selected=${this.language===n}>${a}</option>`)}
        </select></label
      >
      <h3>${l("Stil")}</h3>
      <div class="grid">
        ${dt.map(n=>p`<button class="choice ${this.theme===n.id?"on":""}" @click=${()=>this.theme=n.id}>
            <b>${l(n.name)}</b><span>${l(n.hint)}</span>
          </button>`)}
      </div>`}renderPlace(){return p`<h2>${l("Wo h\xE4ngt das Display?")}</h2>
      <p class="lead">${l("Das Profil w\xE4hlt passende Seiten, Bedienung, T\xF6ne und Aussehen. Du kannst danach alles anpassen.")}</p>
      <div class="grid">
        ${ie.map(t=>p`<button class="choice ${this.profileId===t.id?"on":""}" @click=${()=>this.pickProfile(t.id)}>
            <b>${A(t.icon,"ic")}${l(t.name)}</b><span>${l(t.hint)}</span>
          </button>`)}
      </div>
      <label class="field"
        ><span>${l("Name")}</span><input .value=${this.name} @input=${t=>this.name=t.target.value}
      /></label>`}toggled(t,n){let a=new Set(t);return a.has(n)?a.delete(n):a.add(n),a}renderContent(){let t=this.offeredTemplates();return p`<h2>${l("Was soll das Display zeigen?")}</h2>
      <p class="lead">${l("Vorausgew\xE4hlt nach Profil. Der Bilderrahmen wechselt sich mit den Info-Seiten ab.")}</p>
      <div class="checks">
        ${this.config.pages.map(n=>p`<label class="check"
            ><input type="checkbox" .checked=${this.pages.has(n.id)} @change=${()=>this.pages=this.toggled(this.pages,n.id)} /><span
              >${n.name}</span
            ></label
          >`)}
      </div>
      ${t.length?p`<h3>${l("Neue Seiten dazu")}</h3>
            <div class="checks">
              ${t.map(n=>p`<label class="check"
                  ><input type="checkbox" .checked=${this.extras.has(n)} @change=${()=>this.extras=this.toggled(this.extras,n)} /><span
                    >${l(X.find(a=>a.id===n).name)}</span
                  ></label
                >`)}
            </div>`:y}`}entitySelect(t,n,a){return p`<select @change=${s=>a(s.target.value)}>
      <option value="" ?selected=${!t}>${l("keine")}</option>
      ${n.map(s=>p`<option value=${s} ?selected=${s===t}>${Je(this.hass,s)}</option>`)}
    </select>`}soundSelect(t,n,a){return p`<span class="sound">
      <select @change=${s=>n(s.target.value)}>
        <option value="" ?selected=${!t}>${l("ohne Ton")}</option>
        ${mt.filter(([s])=>s!=="alarm").map(([s,r])=>p`<option value=${s} ?selected=${s===t}>${l(r)}</option>`)}
      </select>
      <button class="small" ?disabled=${!t} title=${l("Anh\xF6ren")} @click=${()=>t&&gt(t,a)}>▶</button>
    </span>`}renderEvent(t,n,a,s,r,o,d){return p`<div class="event ${a.on?"":"off"}">
      <label class="switch"
        ><input type="checkbox" .checked=${a.on} @change=${()=>s({...a,on:!a.on})} /><b>${A(t,"ic")}${n}</b></label
      >
      <div class="rows">
        <label><span>${l("Ausl\xF6ser")}</span>${this.entitySelect(a.entity,r,c=>s({...a,entity:c}))}</label>
        <label><span>${l("Kamera")}</span>${this.entitySelect(a.camera,le(this.hass,"camera"),c=>s({...a,camera:c}))}</label>
        <label><span>${l("Ton")}</span>${this.soundSelect(a.sound,c=>s({...a,sound:c}),o)}</label>
      </div>
      ${d?p`<p class="hint">${d}</p>`:y}
    </div>`}renderEvents(){let t=this.applianceCandidates();return p`<h2>${l("Worauf soll es reagieren?")}</h2>
      <p class="lead">${l("Gefunden in deinem Home Assistant. T\xF6ne sind dezent und passen zum Design \u2013 zum Anh\xF6ren \u25B6 dr\xFCcken.")}</p>
      ${this.renderEvent("bell",l("Klingel \u2192 Vollbild mit Kamera"),this.doorbell,n=>this.doorbell=n,this.doorbellCandidates(),80)}
      ${this.renderEvent("motion",l("Bewegung an der T\xFCr \u2192 Kamera als Bild-im-Bild"),this.motion,n=>this.motion=n,this.motionCandidates(),30,l("Leiser als die Klingel, nachts (22\u20137 Uhr) stumm."))}
      ${t.length?p`<div class="event">
            <b>${A("washer","ic")}${l("Ger\xE4t fertig \u2192 Hinweis und Erinnerung")}</b>
            <div class="checks">
              ${t.map(n=>p`<label class="check"
                  ><input type="checkbox" .checked=${this.appliances.has(n)} @change=${()=>this.appliances=this.toggled(this.appliances,n)} /><span
                    >${Je(this.hass,n)}</span
                  ></label
                >`)}
            </div>
          </div>`:y}`}renderPhotos(){let t=this.photos;return p`<h2>${l("Woher kommen die Fotos?")}</h2>
      <p class="lead">${l("F\xFCr den Bilderrahmen. Ordner und Album werden gemischt; ohne beides zeigt Ambiframe die Bing-Bilder des Tages.")}</p>
      <label class="field"
        ><span>${l("Fotoordner")}</span
        ><input
          .value=${t.folder}
          placeholder="media-source://media_source/local/ambiframe"
          @input=${n=>this.photos={...t,folder:n.target.value}}
      /></label>
      <p class="hint">${l("HA \u2192 Medien \u2192 Lokale Medien \u2192 Ordner \u201Eambiframe\u201C anlegen und Fotos hochladen.")}</p>
      <label class="field"
        ><span>${l("iCloud-Album")}</span
        ><input
          .value=${t.icloud}
          placeholder="https://photos.icloud.com/shared/album/…"
          @input=${n=>this.photos={...t,icloud:n.target.value}}
      /></label>
      <p class="hint">${l("Fotos-App \u2192 Album teilen \u2192 \u201E\xD6ffentliche Website\u201C an \u2192 Link kopieren.")}</p>
      <label class="field"
        ><span>${l("Google-Fotos-Album")}</span
        ><input
          .value=${t.google}
          placeholder="https://photos.app.goo.gl/…"
          @input=${n=>this.photos={...t,google:n.target.value}}
      /></label>
      <label class="field"
        ><span>${l("Platzhalter-Bilder")}</span
        ><select @change=${n=>this.photos={...t,placeholder:n.target.value}}>
          ${Tt.map(([n,a])=>p`<option value=${n} ?selected=${t.placeholder===n}>${l(a)}</option>`)}
        </select></label
      >
      <p class="hint">${l("Solange keine eigenen Fotos da sind.")}</p>`}renderDevice(){let t=[["embedded",l("Dashboard \xFCber Ambiframe"),l("Ambiframe l\xE4uft immer; Antippen blendet das HA-Dashboard ein, danach geht es von selbst zur\xFCck.")],["screensaver",l("Ambiframe als Bildschirmschoner"),l("Fully zeigt das Dashboard; nach einer Minute ohne Ber\xFChrung erscheint Ambiframe. Klingel und Kamera holen es sofort nach vorn.")],["off",l("Nur anzeigen"),l("Keine Bedienung \u2013 z. B. f\xFCr den Fernseher.")]];return p`<h2>${l("Bedienung")}</h2>
      <div class="grid">
        ${t.map(([n,a,s])=>p`<button class="choice ${this.control===n?"on":""}" @click=${()=>this.control=n}>
            <b>${a}</b><span>${s}</span>
          </button>`)}
      </div>
      ${this.control!=="off"?p`<label class="field"
            ><span>${l("Dashboard")}</span
            ><select @change=${n=>this.dashboard=n.target.value}>
              ${vn(this.dashboard,At(this.hass)).map(([n,a])=>p`<option value=${n??"/"} ?selected=${(n??"/")===this.dashboard}>${l(a)}</option>`)}
            </select></label
          >`:y}
      <p class="hint">
        ${this.fullyButton()?l("Fully Kiosk gefunden: Ambiframe stellt Start-Seite und Bildschirmschoner selbst ein und startet das Tablet neu, falls es h\xE4ngt."):l("Tipp: Mit Fully Kiosk (und dessen HA-Integration) stellt Ambiframe das Tablet selbst ein.")}
      </p>`}renderDone(){let{config:t,displayId:n}=this.build(),a=t.displays.find(c=>c.id===n),s=`${location.origin}/ambiframe-display?display=${encodeURIComponent(n)}`,r=(0,pa.default)(0,"M");r.addData(s),r.make();let o=t.events.length-this.config.events.length,d=this.control==="off"?l("Nur anzeigen"):this.control==="screensaver"?l("Ambiframe als Bildschirmschoner"):l("Dashboard \xFCber Ambiframe");return p`<h2>${l("Fertig!")}</h2>
      <p class="lead">
        ${l("So richtest du das Ger\xE4t ein: diese Adresse im Browser des Tablets oder Fernsehers \xF6ffnen (bei Fully als Start-URL) und einmal bei Home Assistant anmelden.")}
      </p>
      <div class="done">
        <div class="qr">${lt(r.createSvgTag({cellSize:4,margin:2,scalable:!0}))}</div>
        <div>
          <code>${s}</code>
          <p><button class="small" @click=${()=>navigator.clipboard?.writeText(s)}>${l("Adresse kopieren")}</button></p>
          <ul>
            <li>${l("Display \u201E{name}\u201C mit {n} Seiten",{name:a.name,n:a.playlist.length})}</li>
            ${o>0?p`<li>${l("{n} neue Ereignisse",{n:o})}</li>`:y}
            <li>${d}</li>
          </ul>
        </div>
      </div>`}};Xe.properties={hass:{attribute:!1},config:{attribute:!1},mode:{},step:{state:!0},profileId:{state:!0},name:{state:!0},pages:{state:!0},extras:{state:!0},language:{state:!0},theme:{state:!0},doorbell:{state:!0},motion:{state:!0},appliances:{state:!0},photos:{state:!0},control:{state:!0},dashboard:{state:!0}},Xe.styles=C`
    :host {
      position: fixed;
      inset: 0;
      z-index: 20;
      display: grid;
      place-items: center;
      padding: 16px;
      background: rgba(0, 0, 0, 0.55);
      backdrop-filter: blur(6px);
      color: var(--primary-text-color, #eee);
      font-family: var(--paper-font-body1_-_font-family, system-ui, sans-serif);
    }
    .card {
      width: min(760px, 100%);
      max-height: calc(100vh - 32px);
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
    .dots {
      display: flex;
      gap: 6px;
    }
    .dots i {
      width: 8px;
      height: 8px;
      border-radius: 50%;
      background: var(--divider-color, rgba(127, 127, 127, 0.35));
    }
    .dots i.done {
      background: var(--secondary-text-color, #999);
    }
    .dots i.on {
      background: var(--primary-color, #03a9f4);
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
    .choice b {
      display: flex;
      align-items: center;
      gap: 6px;
      font-size: 15px;
    }
    .choice span {
      color: var(--secondary-text-color, #aaa);
      font-size: 13px;
      line-height: 1.35;
    }
    .choice.on {
      border-color: var(--primary-color, #03a9f4);
      box-shadow: inset 0 0 0 1px var(--primary-color, #03a9f4);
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
      background: var(--primary-color, #03a9f4);
      border-color: var(--primary-color, #03a9f4);
      color: var(--text-primary-color, #fff);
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
      grid-template-columns: repeat(auto-fill, minmax(190px, 1fr));
      gap: 6px 14px;
    }
    .check {
      display: flex;
      align-items: center;
      gap: 8px;
      font-size: 14px;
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
  `;z("af-wizard",Xe);var to={error:"warning",heal:"mdi:bandage",safe:"mdi:lifebuoy",start:"mdi:restart"},no=e=>e<3600?l("{n} min",{n:Math.max(1,Math.round(e/60))}):e<86400?l("{n} h",{n:Math.round(e/3600)}):l("{n} Tage",{n:Math.round(e/86400)}),et=class extends D{constructor(){super(...arguments);this.status={};this.issues=[];this.version=""}go(t){t&&this.dispatchEvent(new CustomEvent("go",{detail:t}))}renderClient(t){let n=t.health,a=this.version&&t.version&&t.version!==this.version,s=[[l("Zuletzt gemeldet"),ct(t.last_seen)],[l("L\xE4uft seit"),n?no(n.uptime):t.connected?ct(t.connected):"\u2013"],[l("Seite"),t.page??"\u2013"],[l("Version"),a?p`<span style="color:var(--warning-color)">${l("veraltet")}</span>`:t.version?l("aktuell"):"\u2013"],[l("Akku"),n?.battery?`${Math.round(n.battery.level*100)} %${n.battery.charging?` \xB7 ${l("l\xE4dt")}`:""}`:"\u2013"],[l("Speicher"),n?.memory!=null?`${Math.round(n.memory*100)} %`:"\u2013"],[l("Bildschirm"),n?.screen??"\u2013"],[l("Kamera-Pannen"),n?String(n.stalls):"\u2013"]],r=[...n?.log??[]].reverse();return p`<div class="client">
      <div class="head">
        ${t.safe?p`<span class="dot bad"></span>`:y}<span>${t.name||l("Ger\xE4t")}</span>
        ${t.hidden?p`<span class="muted">· ${l("Bildschirm aus")}</span>`:y}
        ${t.safe?p`<span class="muted">· ${l("Notfallmodus")}: ${t.safe}</span>`:y}
      </div>
      <div class="facts">${s.map(([o,d])=>p`<div>${o}<b>${d}</b></div>`)}</div>
      ${r.length?p`<ul>
            ${r.map(o=>p`<li class=${o.kind}>${T(to[o.kind]??"info")}<span>${o.text}</span><span class="when">${new Date(o.at).toLocaleString(rt(),{weekday:"short",hour:"2-digit",minute:"2-digit"})}</span></li>`)}
          </ul>`:y}
    </div>`}render(){let t=this.config;if(!t)return y;let n={error:"warning",warn:"info",info:"info"};return p`
      <h2>${l("Gesundheitscheck")}</h2>
      <div class="card">
        ${this.issues.length?p`<ul>
              ${this.issues.map(a=>p`<li class=${a.level}>${T(n[a.level])}<span>${a.text}</span>${a.go?p`<button class="go" @click=${()=>this.go(a.go)}>${l("Zeigen")}</button>`:y}</li>`)}
            </ul>`:p`<span class="ok">${T("check")} ${l("Alles in Ordnung: alle Entit\xE4ten da, Ger\xE4te verbunden, Fotos vorhanden.")}</span>`}
      </div>
      <h2>${l("Displays und Ger\xE4te")}</h2>
      ${t.displays.map(a=>{let s=this.status[a.id],r=s?.clients??[];return p`<div class="card">
          <div class="head">
            <span class="dot ${s?.online?"on":""}"></span>${a.name}
            <span class="muted">· ${s?.online?l("online"):s?.last_seen?l("zuletzt {when}",{when:ct(s.last_seen)}):l("noch nie verbunden")}</span>
          </div>
          ${r.length?r.map(o=>this.renderClient(o)):p`<p class="muted">${l("Gerade ist kein Ger\xE4t mit diesem Display verbunden.")}</p>`}
        </div>`})}
    `}};et.properties={config:{attribute:!1},status:{attribute:!1},issues:{attribute:!1},version:{}},et.styles=C`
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
  `;z("af-status-view",et);var ua="https://raw.githubusercontent.com/diggi-85/ambiframe/main/gallery/",io="https://github.com/diggi-85/ambiframe/discussions",ha={page:["mdi:file-document-outline","Seite"],style:["mdi:palette-outline","Stil"],moment:["mdi:bell-ring-outline","Moment"]},tt=class extends D{constructor(){super(...arguments);this.error="";this.paste=!1}connectedCallback(){super.connectedCallback(),this.items||this.load()}async load(){try{let t=await fetch(`${ua}index.json`,{cache:"no-cache"});if(!t.ok)throw new Error(String(t.status));this.items=(await t.json()).items??[]}catch{this.items=[],this.error=l("Die Galerie ist gerade nicht erreichbar \u2013 Dateien und Texte lassen sich trotzdem laden.")}}emit(t,n){this.dispatchEvent(new CustomEvent("import",{detail:{text:t,name:n}}))}async take(t){if(/^[\w-]+\.ya?ml$/.test(t.file))try{let n=await fetch(ua+t.file,{cache:"no-cache"});if(!n.ok)throw new Error(String(n.status));this.emit(await n.text(),t.name)}catch{this.error=l("\u201E{name}\u201C lie\xDF sich nicht laden.",{name:t.name})}}render(){return p`
      <h2>${l("Galerie")}</h2>
      <p class="muted">${l("Seiten, Stile und Momente von anderen \xFCbernehmen. Fremde Entit\xE4ten tauschst du danach gegen deine eigenen; gespeichert wird erst mit \u201ESpeichern\u201C.")}</p>
      <div class="row">
        <button @click=${async()=>{let t=await Ne();t!==null&&this.emit(t)}}>${T("mdi:file-upload-outline")} ${l("Datei laden \u2026")}</button>
        <button @click=${()=>this.paste=!this.paste}>${T("mdi:clipboard-text-outline")} ${l("Text einf\xFCgen")}</button>
        <a class="btn" href=${io} target="_blank" rel="noopener">${T("mdi:share-variant-outline")} ${l("Eigenes teilen (GitHub)")}</a>
      </div>
      ${this.paste?p`<textarea placeholder="ambiframe_page: …"></textarea>
            <div class="row"><button @click=${()=>this.emit(this.renderRoot.querySelector("textarea").value)}>${l("\xDCbernehmen")}</button></div>`:y}
      ${this.error?p`<p class="muted">${this.error}</p>`:y}
      ${this.items===void 0?p`<p class="muted">${l("L\xE4dt \u2026")}</p>`:p`<div class="grid">
            ${this.items.map(t=>p`<div class="card">
                <div class="head">${T(ha[t.kind]?.[0]??"info")}<span>${t.name}</span></div>
                <span class="kind">${l(ha[t.kind]?.[1]??"Seite")}${t.author?` \xB7 ${t.author}`:""}</span>
                ${t.description?p`<span class="muted">${t.description}</span>`:y}
                <div><button @click=${()=>this.take(t)}>${l("\xDCbernehmen")}</button></div>
              </div>`)}
          </div>`}
    `}};tt.properties={items:{state:!0},error:{state:!0},paste:{state:!0}},tt.styles=C`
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
  `;z("af-gallery-view",tt);var Pt=[{id:"ipad10",name:"iPad (10./11. Gen.)",w:1180,h:820,approx:!0},{id:"ipadmini",name:"iPad mini",w:1133,h:744,approx:!0},{id:"ipadpro11",name:"iPad Pro 11\u2033",w:1210,h:834,approx:!0},{id:"ipadpro13",name:"iPad Pro / Air 13\u2033",w:1376,h:1032,approx:!0},{id:"taba9plus",name:"Galaxy Tab A9+",w:1280,h:800,approx:!0},{id:"taba9",name:"Galaxy Tab A9",w:1005,h:600,approx:!0},{id:"tabs9fe",name:"Galaxy Tab S9 FE",w:1152,h:720,approx:!0},{id:"firehd8",name:"Fire HD 8 / Lenovo M8",w:962,h:601,approx:!0},{id:"firehd10",name:"Fire HD 10 / Lenovo M10",w:1280,h:800,approx:!0},{id:"firemax11",name:"Fire Max 11",w:1333,h:800,approx:!0},{id:"echoshow15",name:"Echo Show 15",w:1920,h:1080,approx:!0},{id:"shellyxl",name:"Shelly Wall Display XL",w:1280,h:752},{id:"shellyx2i",name:"Shelly Wall Display X2i",w:720,h:1440},{id:"shellyx1i",name:"Shelly Wall Display X1i (4\u2033)",w:480,h:480,approx:!0},{id:"nspanel86",name:"SONOFF NSPanel Pro 86",w:480,h:480},{id:"nspanel120",name:"SONOFF NSPanel Pro 120",w:375,h:667},{id:"panel7",name:"7\u2033-Wandpanel (1024\xD7600)",w:1024,h:600,approx:!0},{id:"rpi2",name:"Raspberry Pi Touch Display 2",w:1280,h:720},{id:"tv",name:"Fernseher (Full HD)",w:1920,h:1080}],ma=["nspanel86","nspanel120","shellyx2i","taba9","ipad10","tv"],ga=(e,i)=>e.w===e.h||e.h>e.w===i?{w:e.w,h:e.h}:{w:e.h,h:e.w};var ao=new Set("sensor binary_sensor weather camera calendar light switch media_player person device_tracker input_boolean input_number input_select input_text input_datetime input_button cover climate vacuum fan lock button event image todo zone sun alarm_control_panel automation script scene select number update ai_task water_heater humidifier siren valve lawn_mower text time date schedule counter timer group remote".split(" ")),so=/^([a-z_]+)\.[a-z0-9_]+$/,In=(e,i=new Set)=>{if(typeof e=="string"){let t=so.exec(e);t&&ao.has(t[1])&&i.add(e)}else if(Array.isArray(e))for(let t of e)In(t,i);else if(e&&typeof e=="object")for(let t of Object.values(e))In(t,i);return i},ro=15,Nn=(e,i,t={},n,a)=>{let s=[],r=i?.states??{},o=Object.keys(r).length>0,d=new Map,c=(g,b,v)=>{if(o)for(let k of In(g)){let I=r[k],B=I?I.state==="unavailable"?"warn":void 0:"error";if(!B)continue;let Q=d.get(k)??{level:B,wheres:[],go:v};Q.wheres.includes(b)||Q.wheres.push(b),d.set(k,Q)}};for(let g of e.pages){c([g.show_if,g.background],l("Seite \u201E{name}\u201C",{name:g.name}),{tab:"seiten",pageId:g.id});for(let b of g.widgets)c([b.options,b.show_if,b.tap_action,b.hold_action],l("Seite \u201E{name}\u201C",{name:g.name}),{tab:"seiten",pageId:g.id,widgetId:b.id})}for(let g of e.events)g.enabled!==!1&&c(g,l("Ereignis \u201E{name}\u201C",{name:g.name||g.title||g.id}),{tab:"ereignisse",eventId:g.id});for(let g of e.displays)c([g.night,g.watchdog,g.playlist],l("Display \u201E{name}\u201C",{name:g.name}),{tab:"wiedergabe",displayId:g.id});c(e.summary,l("KI-Zusammenfassung"),{tab:"design"});for(let[g,b]of d){let v=b.wheres.length>2?`${b.wheres.slice(0,2).join(", ")} \u2026`:b.wheres.join(", ");s.push({level:b.level,text:b.level==="error"?l("{id} gibt es nicht (mehr) \u2013 {where}",{id:g,where:v}):l("{id} ist nicht verf\xFCgbar \u2013 {where}",{id:g,where:v}),go:b.go})}let u=Date.now();for(let g of e.displays){let b=t[g.id],v={tab:"wiedergabe",displayId:g.id};if(!b||!b.online&&!b.last_seen){s.push({level:"info",text:l("Display \u201E{name}\u201C war noch nie verbunden",{name:g.name}),go:v});continue}if(!b.online&&b.last_seen&&u-new Date(b.last_seen).getTime()>ro*6e4){let k=Math.round((u-new Date(b.last_seen).getTime())/36e5);s.push({level:"warn",text:k>=1?l("Display \u201E{name}\u201C meldet sich seit {n} h nicht",{name:g.name,n:k}):l("Display \u201E{name}\u201C meldet sich nicht",{name:g.name}),go:v})}for(let k of b.clients)k.safe?s.push({level:"warn",text:l("\u201E{name}\u201C ist im Notfallmodus: {reason}",{name:k.name,reason:l(k.safe)}),go:v}):a&&k.version&&k.version!==a&&s.push({level:"info",text:l("\u201E{name}\u201C hat noch eine \xE4ltere Version",{name:k.name}),go:v})}let f=new Set;for(let g of e.displays){for(let b of g.playlist)f.add(b.page);g.night?.page&&f.add(g.night.page)}for(let g of e.events)g.page&&f.add(g.page);for(let g of e.pages)for(let b of g.widgets)for(let v of[b.tap_action,b.hold_action])v?.page&&f.add(v.page);for(let g of e.pages)f.has(g.id)||s.push({level:"info",text:l("Seite \u201E{name}\u201C wird nirgends gezeigt",{name:g.name}),go:{tab:"seiten",pageId:g.id}});e.pages.some(g=>g.background.type==="photo"&&f.has(g.id))&&n&&(!((n.folder??0)+(n.icloud??0))&&!e.photos.google&&pt(e.photos)==="none"?s.push({level:"error",text:l("Der Bilderrahmen hat keine Fotos (eigene Quellen leer, keine Platzhalter)"),go:{tab:"design"}}):e.photos.folder&&n.folder===0&&s.push({level:"warn",text:l("Der Fotoordner ist leer oder fehlt"),go:{tab:"design"}}),e.photos.icloud&&n.icloud===0&&s.push({level:"warn",text:l("Das iCloud-Album liefert keine Fotos"),go:{tab:"design"}})),e.summary?.enabled&&o&&!e.summary.ai_task&&!Object.keys(r).some(g=>g.startsWith("ai_task."))&&s.push({level:"warn",text:l("KI-Zusammenfassung ist an, aber es gibt keine KI (ai_task) in Home Assistant"),go:{tab:"design"}});let m={error:0,warn:1,info:2};return s.sort((g,b)=>m[g.level]-m[b.level])};var nt=[{id:"still",name:"Still",hint:"Nichts bewegt sich \u2013 Seiten blenden sanft \xFCber",set:{chart_motion:"off",transition:{type:"fade",duration:1.5}}},{id:"calm",name:"Ruhig",hint:"Zahlen z\xE4hlen, Balken wachsen, Karten kommen sanft nacheinander",set:{}},{id:"lively",name:"Lebendig",hint:"Flotter, Karten deutlich nacheinander, neue Werte leuchten auf, Seitenwechsel jedes Mal anders",set:{chart_motion:"soft",motion:{duration:.9,strength:"strong",stagger:"strong",highlight:"both"},transition:{type:"random",duration:1.6}}},{id:"playful",name:"Verspielt",hint:"Federnd mit Nachschwingen, Seiten drehen sich um",set:{chart_motion:"spring",motion:{strength:"strong",stagger:"strong",highlight:"both"},transition:{type:"flip",duration:1.4}}}],Mt=(e,i)=>JSON.stringify(e??null)===JSON.stringify(i??null),fa=e=>e&&Object.keys(e).length?e:void 0,ba=e=>nt.find(i=>Mt(e.chart_motion,i.set.chart_motion)&&Mt(fa(e.motion),i.set.motion)&&Mt(fa(e.transition),i.set.transition))?.id,lo={soft:"weich",spring:"federnd",fade:"einblenden",off:"aus"},oo={fade:"\xDCberblenden",blur:"Weich (Unsch\xE4rfe)",slide:"Schieben",zoom:"Zoom",cube:"W\xFCrfel (3D)",flip:"Umdrehen (3D)",page:"Bl\xE4ttern",curtain:"Vorhang",circle:"Kreis aus der Mitte",rise:"Aufsteigen (Karten nacheinander)",random:"Zuf\xE4llig \u2013 jedes Mal anders"},ya=e=>{let i=e.motion??{},t=l(oo[e.transition?.type??"fade"]);return e.chart_motion==="off"?[l("Zahlen und Diagramme still"),t].join(" \xB7 "):[l(lo[e.chart_motion??""]??"wie der Stil"),`${String(i.duration??1.1).replace(".",",")} s`,i.stagger==="off"?l("alle Karten zugleich"):i.stagger==="strong"?l("Karten deutlich nacheinander"):l("Karten nacheinander"),i.highlight==="off"?l("ohne Hervorhebung"):i.highlight==="arrow"?l("Pfeil bei neuen Werten"):l("neue Werte leuchten auf"),t].join(" \xB7 ")},Cn=["pip_size","pip_layout","open_full","full_duration"],Rt=[{id:"small",name:"Klein in der Ecke",hint:"Nur das Bild, Titel darauf",set:{pip_size:"small",pip_layout:"video"}},{id:"normal",name:"Normal",hint:"Bild mit Text darunter \u2013 Antippen zeigt es gro\xDF",set:{}},{id:"large",name:"Gro\xDF",hint:"Gut aus der Entfernung zu sehen",set:{pip_size:"large"}},{id:"full",name:"Gleich Vollbild",hint:"Sofort die ganze Fl\xE4che, nach 2 min zur\xFCck",set:{open_full:!0,full_duration:120}}],Dn=["style","mini_layout"],Wt=[{id:"pill",name:"Pille",hint:"Eine Zeile mit rundem Cover, solange Musik l\xE4uft",set:{style:"mini",mini_layout:"pill"}},{id:"card",name:"Karte",hint:"Cover und Titel in der Ecke, solange Musik l\xE4uft",set:{style:"mini"}},{id:"cover",name:"Gro\xDFes Cover",hint:"Cover gro\xDF, Text darunter",set:{style:"mini",mini_layout:"cover"}},{id:"full",name:"Vollbild beim Liedwechsel",hint:"Kurz das Cover \xFCber den ganzen Bildschirm",set:{style:"fullscreen"}}],zn=(e,i,t)=>i.find(n=>t.every(a=>Mt(e[a],n.set[a])))?.id,ka=(e,i,t)=>{let n={...e};for(let a of t)delete n[a];return{...n,...i.set}},Bt=[{id:"trigger",title:"Ausl\xF6ser",keys:["entity","entities","from","to","event_types"]},{id:"look",title:"Darstellung",keys:["action","page","style","mini_layout","mini_full","mini_position","mini_size","mini_cover","mini_progress","mini_background","camera","effect","title","where","icon","text","text_attribute","cost","open_full","both_full","pip_tap","full_duration","pip_position","pip_size","pip_layout","pip_snooze"]},{id:"time",title:"Dauer und Erinnerung",keys:["duration","max","hold_after","cooldown","interval","mini_duration","mini_paused","reminder","chip","reminder_clear"]},{id:"sound",title:"Ton",keys:["sound","sound_repeat","sound_interval","volume"]},{id:"limits",title:"Wann nicht",keys:["at_night","quiet.after","quiet.before","quiet_action","only_home","show_if","displays"]}],va=e=>Bt.find(i=>i.keys.includes(e))?.id,On=[{id:"type",title:"Schrift und Lesbarkeit",keys:["design.fonts.display","design.fonts.text","design.text_size","design.contrast","design.language"]},{id:"color",title:"Farben im Detail",keys:["design.accent","design.evening","design.cover_players"]},{id:"ambient",title:"Atmosph\xE4re im Detail",keys:["design.ambient.strength","design.ambient.speed","design.ambient.color","design.ambient.weather"]}],wa=e=>e.startsWith("design.motion")||e.startsWith("design.transition")||e==="design.chart_motion"?"motion":On.find(i=>i.keys.includes(e))?.id,co=new Set(["theme","mode","transition","text_size","contrast"]),xa=(e,i)=>{let t=[];for(let n of e.displays){let a=n,s=n.design??{},r=!1;for(let o of i)o!=="css"&&(co.has(o)&&a[o]!==void 0&&(delete a[o],r=!0),s[o]!==void 0&&(delete s[o],r=!0));n.design&&!Object.keys(n.design).length&&delete a.design,r&&t.push(n.name)}return t},$a=(e,i)=>{let t=e,n=i;return[...new Set([...Object.keys(t),...Object.keys(n)])].filter(a=>JSON.stringify(t[a])!==JSON.stringify(n[a]))};var ee="__all",it=e=>ne(e,{lineWidth:120,noRefs:!0}),za="ambiframe-editor-advanced",po=()=>{try{return localStorage.getItem(za)==="1"}catch{return!1}},Oa="ambiframe-preview-device",uo=()=>{try{return JSON.parse(localStorage.getItem(Oa)??"{}")}catch{return{}}},Sa=[["inhalte","Inhalte","Was soll es zeigen?"],["aussehen","Aussehen","Wie soll es wirken?"],["momente","Momente","Wann soll etwas passieren?"],["ort","Ger\xE4t","Wo h\xE4ngt es, wie wird es bedient?"]],ho=[["ort","Ort & Ger\xE4t","Wo h\xE4ngt es?"],["inhalte","Inhalte","Was soll es zeigen?"],["aussehen","Aussehen","Wie soll es wirken?"],["momente","Momente","Wann soll etwas passieren?"]],mo={inhalte:"mdi:view-carousel-outline",aussehen:"mdi:palette-outline",momente:"mdi:bell-ring-outline",ort:"mdi:tablet",laufband:"mdi:ticker",technik:"mdi:image-multiple-outline"},Ea=[["aussehen","Aussehen f\xFCr alle","Stil, Farben und Atmosph\xE4re aller Displays"],["momente","Momente","Wenn \u2026 dann \u2026 \u2013 f\xFCr alle Displays"],["laufband","Laufb\xE4nder","Was unten durchl\xE4uft: Zuhause und Nachrichten"],["inhalte","Seiten-Bibliothek","Alle Seiten, die Displays zeigen k\xF6nnen"],["technik","Fotos & KI","Gemeinsame Quellen und Dienste"]],Kt=[["wann","Wann?",["trigger","limits"]],["was","Was?",["look"]],["wie","Wie?",["time","sound","rest"]]],go=e=>Kt.find(([,,i])=>i.includes(e))?.[0]??"was",_a=[["Karten","card_style",[[void 0,"wie der Stil"],["solid","gef\xFCllt"],["glass","Glas"],["outline","nur Umriss"],["none","ohne Fl\xE4che"]]],["Abstand","gap",[[8,"eng"],[void 0,"normal"],[28,"luftig"]]],["Ecken","radius",[[0,"eckig"],[12,"leicht rund"],[void 0,"wie der Stil"],[40,"rund"]]]],Aa=new Set(["name","theme","mode","transition.type","transition.duration","ticker","home_ticker"]),Ta=["home_ticker","ticker"],fo=new Set(["design.palette","design.ambient.type","design.cover_colors","design.card_style","design.gap","design.radius"]),at=e=>e.filter(i=>!fo.has(i.key)),Fn=[{id:"always",name:"immer",show_if:[]},{id:"morning",name:"nur morgens",show_if:[{condition:"time",after:"05:00",before:"11:00"}]},{id:"day",name:"nur tags\xFCber",show_if:[{condition:"time",after:"08:00",before:"18:00"}]},{id:"evening",name:"nur abends",show_if:[{condition:"time",after:"17:00",before:"23:00"}]}],La=(e,i)=>{if(!i.length)return 0;let t=i.findIndex(n=>e<n.bottom);return t===-1?i.length-1:t},bo=e=>{let i=e?.find(s=>s.condition==="time"),t=s=>{let r=/^(\d{1,2}):(\d{2})/.exec(s??"");return r?Number(r[1])*60+Number(r[2]):null},n=t(i?.after)??0,a=t(i?.before)??1440;return n>a?[[0,a],[n,1440]]:[[n,a]]},yo=e=>e?.length?Fn.find(i=>JSON.stringify(i.show_if)===JSON.stringify(e))?.id??"custom":"always",ko=[["Ruhig",["none","particles","flow","hue","bokeh","mist","aurora"]],["Natur & Wetter",["weather","snow","raindrops","wind","clouds","stars","fireflies","leaves","blossoms","bubbles"]],["Gem\xFCtlich",["fire","lava","waves","glitter"]],["Kr\xE4ftig",["matrix","warp","mystify","logo","pipes"]]],Ia=e=>Ge.find(([i])=>i===e)?.[1]??e,vo=[{id:"klingel",name:"Es klingelt",icon:"bell",event:{kind:"alarm",to:"on",title:"Es klingelt",sound:"gong"}},{id:"bewegung",name:"Bewegung an der T\xFCr",icon:"cam",event:{kind:"live",to:"on",title:"Bewegung",duration:30,cooldown:120}},{id:"waesche",name:"W\xE4sche ist fertig",icon:"washer",event:{kind:"info",from:"on",to:"off",title:"W\xE4sche fertig",icon:"washer"}},{id:"musik",name:"Musik l\xE4uft",icon:"music",event:{kind:"media",style:"mini"}},{id:"geburtstag",name:"Geburtstag",icon:"sparkle",event:{kind:"effect",effect:"confetti",to:"on",title:"Alles Gute!"}},{id:"warnung",name:"Wetterwarnung",icon:"warning",event:{kind:"info",to:"on",title:"Wetterwarnung",icon:"warning",at_night:!0}},{id:"taste",name:"Taste bl\xE4ttert weiter",icon:"forward",event:{kind:"control",to:"*",title:""}}],Na=e=>(e.kind==="media"||!e.entity)&&!e.entities?.length,wo=(e,i)=>{let t=Object.keys(e?.states??{}),n=(s,r,o)=>t.find(d=>s.some(c=>d.startsWith(`${c}.`))&&r.test(d)&&(!o||e?.states[d]?.attributes.device_class===o))??(o?t.find(d=>s.some(c=>d.startsWith(`${c}.`))&&e?.states[d]?.attributes.device_class===o):void 0),a=t.find(s=>s.startsWith("camera.")&&/t[uü]r|door|front|haus|eingang/i.test(s));switch(i){case"klingel":return{entity:n(["binary_sensor","event"],/klingel|doorbell|ring|besucher|bell/i),camera:a};case"bewegung":return{entity:n(["binary_sensor"],/t[uü]r|door|front|eingang|einfahrt/i,"motion"),camera:a};case"waesche":return{entity:n(["input_boolean","binary_sensor","sensor"],/wasch|wama|washer|w[aä]sche/i)};case"musik":return{entities:t.filter(s=>s.startsWith("media_player."))};case"geburtstag":return{entity:n(["calendar"],/geburtstag|birthday|anniversaire|verjaardag/i)};case"warnung":return{entity:n(["binary_sensor"],/nina|warn|dwd|unwetter/i)};default:return{}}},xo={alarm:"Vollbild",live:"Bild-im-Bild",info:"Hinweis",page:"Seite zeigen",media:"Musik-Cover",effect:"Anlass-Animation"},$o={next:"n\xE4chste Seite",prev:"vorherige Seite",pause:"anhalten oder weiter",page:"zu \u201E{page}\u201C springen"},So=[["","echt"],["sunny","Sonne"],["rainy","Regen"],["snowy","Schnee"],["windy","Wind"],["clear-night","klare Nacht"]],Eo=(e,i)=>{e.displays=e.displays.filter(n=>n.id!==i);let t=n=>{if(Array.isArray(n))n.forEach(t);else if(n&&typeof n=="object")for(let[a,s]of Object.entries(n))a==="displays"&&Array.isArray(s)&&s.includes(i)&&s.length>1?n[a]=s.filter(r=>r!==i):t(s)};t({...e,displays:void 0})},Pn="Empfohlen",Ca=[[Pn,["signature","ruhig","klar","glass","daheim","wohnapp","editorial","bauhaus","rams","saisonal"]],["Ruhig",["galerie","lobby","landhaus","softui","boho"]],["Kr\xE4ftig",["aurora","cockpit","axel","klartext","swiss","leitsystem"]],["Verspielt",["verspielt","bilderbuch"]],["Retro",["pixel","arcade","fallblatt","terminal","artdeco"]],["Spezial",["papier","eink"]],["Aus Home Assistant",["ha_theme","hemma","hemma_schlicht"]]],_o=(e="")=>{let i=ot.filter(n=>!n.hidden&&(!e||!!n.tiles==(e==="tiles"))).map(n=>n.id),t=new Set(Ca.flatMap(([,n])=>n));return[...Ca,["Weitere",i.filter(n=>!t.has(n))]].map(([n,a])=>[n,a.filter(s=>i.includes(s))]).filter(([,n])=>n.length)},st=class extends D{constructor(){super(...arguments);this.view="overview";this.narrow=!1;this.editPage="";this.backView="overview";this.note=null;this.yaml="";this.importText=null;this.presetName="";this.condOpen=-1;this.summaryNote="";this.canUndo=!1;this.canRedo=!1;this.history=[];this.future=[];this.coalesceKey="";this.formKey="";this.wizardSkipped=!1;this.displayId="";this.step="ort";this.wizard=!1;this.pageIdx=0;this.previewMode="";this.previewWeather="";this.previewDevices=uo();this.hoverTheme="";this.themeFilter="";this.openEvent="";this.dirty=!1;this.saving=!1;this.advanced=po();this.status={};this.saved="";this.external="";this.newVersion=!1;this.onVisible=()=>{document.hidden||this.checkVersion()};this.overwrite=!1;this.fitObserver=new ResizeObserver(()=>this.fitDevices());this.onKey=t=>{let n=t.composedPath()[0]?.matches?.("input, textarea, select, [contenteditable]"),a=t.metaKey||t.ctrlKey;a&&t.key.toLowerCase()==="k"||t.key==="/"&&!n?(t.preventDefault(),this.openSearch()):a&&t.key.toLowerCase()==="s"?(t.preventDefault(),this.dirty&&this.save()):a&&t.key.toLowerCase()==="z"&&!n?(t.preventDefault(),t.shiftKey?this.redo():this.undo()):a&&t.key.toLowerCase()==="y"&&!n&&(t.preventDefault(),this.redo())};this.settingQuery="";this.findKey="";this.openFolds=new Set;this.searchOpen=!1;this.moreOpen=!1;this.momentTab="wann";this.fitDevices=()=>{for(let t of this.renderRoot.querySelectorAll(".dev")){let n=t.parentElement;t.style.transform=`scale(${n.clientWidth/Number(t.dataset.w)})`}};this.addDisplay=()=>{let t=this.draft,n=l("Neues Display"),a=O(re(n),t.displays.map(s=>s.id));this.mutate(s=>s.displays.push(Ft(ie[0],s,a,n))),this.openDisplay(a,!0)};this.pairMsg="";this.ipadUrl=t=>`ambiframe-${t.replace(/_/g,"-")}`;this.previewHidden=(()=>{try{return localStorage.getItem("ambiframe-studio-nopreview")==="1"}catch{return!1}})()}async checkVersion(){try{let t=await fetch("/ambiframe_static/version.json",{cache:"no-store"}),n=t.ok?(await t.json()).version:void 0;if(!n||n==="2026-12-15T07:13:20.881Z")return;this.newVersion=!0}catch{}}async reloadFresh(){let t=fetch(new URL("./ambiframe.js",import.meta.url),{cache:"reload"}).catch(()=>{});await Promise.race([t,new Promise(n=>setTimeout(n,8e3))]),location.reload()}updated(){this.fitDevices();for(let t of this.renderRoot.querySelectorAll(".dev-screen"))this.fitObserver.observe(t)}connectedCallback(){super.connectedCallback(),this.load(),window.addEventListener("keydown",this.onKey),this.statusTimer=window.setInterval(()=>{this.loadStatus()},15e3),this.versionTimer=window.setInterval(()=>{this.checkVersion()},12e4),document.addEventListener("visibilitychange",this.onVisible),this.checkVersion()}disconnectedCallback(){super.disconnectedCallback(),this.fitObserver.disconnect(),window.removeEventListener("keydown",this.onKey),document.removeEventListener("visibilitychange",this.onVisible),clearInterval(this.statusTimer),clearInterval(this.versionTimer),this.unsubConfig?.then(t=>typeof t=="function"?t():void 0).catch(()=>{}),this.unsubConfig=void 0}watchConfig(){this.unsubConfig||!this.hass||(this.unsubConfig=Promise.resolve(this.hass.connection.subscribeMessage(t=>{let n=JSON.stringify(t.config);!this.draft||n===this.saved||(this.dirty?(this.external=n,this.showNote({kind:"error",text:l("Inzwischen anderswo gespeichert. \u201EVerwerfen\u201C l\xE4dt den neuen Stand, \u201ESpeichern\u201C \xFCberschreibt ihn.")})):(this.saved=n,this.draft=structuredClone(t.config),this.history=[],this.future=[],this.syncUndo(),this.showNote({kind:"ok",text:l("Anderswo ge\xE4ndert \u2013 neuer Stand \xFCbernommen.")})))},{type:"ambiframe/config/subscribe"})).catch(()=>this.unsubConfig=void 0))}async loadStatus(){if(this.hass)try{this.status=await this.hass.callWS({type:"ambiframe/displays/status"})}catch{}}async load(){if(!this.hass)return;let t=this.hass,n=await t.callWS({type:"ambiframe/config"}).catch(()=>new Promise(r=>{let o;t.connection.subscribeMessage(d=>{r(d.config),o?.()},{type:"ambiframe/config/subscribe"}).then(d=>o=d)}));this.saved=JSON.stringify(n),this.draft=structuredClone(n),this.dirty=!1,this.external="",this.overwrite=!1,this.watchConfig(),this.history=[],this.future=[],this.coalesceKey="",this.yaml="",this.syncUndo();let a=new URLSearchParams(location.search),s=a.get("studio");if(s&&(s===ee||n.displays.some(r=>r.id===s))&&this.view==="overview"){this.openDisplay(s);let r=a.get("step");r&&(this.step=r)}await this.loadStatus()}willUpdate(t){t.has("hass")&&!this.draft&&this.hass&&this.load(),this.draft&&(q.displays=this.draft.displays.map(n=>[n.id,n.name]),q.pages=this.draft.pages.map(n=>[n.id,n.name])),t.has("hass")&&(q.dashboards=At(this.hass),q.themes=Object.keys(this.hass?.themes?.themes??{}).sort((n,a)=>n.localeCompare(a)))}get all(){return this.displayId===ee}get display(){return this.draft?.displays.find(t=>t.id===this.displayId)}get previewDisplay(){return this.all?this.draft?.displays[0]:this.display}mutate(t,n=""){if(!this.draft)return;let a=n||this.formKey;(!a||a!==this.coalesceKey)&&(this.history.push(JSON.stringify(this.draft)),this.history.length>100&&this.history.shift(),this.future=[]),this.coalesceKey=a;let s=structuredClone(this.draft);t(s),this.draft=s,this.dirty=JSON.stringify(s)!==this.saved,this.syncUndo()}undo(){let t=this.history.pop();!t||!this.draft||(this.future.push(JSON.stringify(this.draft)),this.draft=JSON.parse(t),this.coalesceKey="",this.dirty=t!==this.saved,this.syncUndo())}redo(){let t=this.future.pop();!t||!this.draft||(this.history.push(JSON.stringify(this.draft)),this.draft=JSON.parse(t),this.coalesceKey="",this.dirty=t!==this.saved,this.syncUndo())}syncUndo(){this.canUndo=this.history.length>0,this.canRedo=this.future.length>0}showNote(t){this.note=t,clearTimeout(this.noteTimer),this.noteTimer=window.setTimeout(()=>this.note=null,t.kind==="error"?12e3:6e3)}settingsIndex(){let t=this.draft,n=(r,o,d=!1)=>o.filter(c=>c.label).map(c=>({step:r,label:l(c.label),key:c.key,advanced:d||bn(c),help:c.help?l(c.help):""})),a=this.all?[...n("aussehen",at(It.filter(r=>r.key!=="design.mode"))),...n("aussehen",at(Ue)),...n("momente",Ve(t).filter(r=>!["name","enabled","kind"].includes(r.key))),...n("laufband",An),...n("laufband",_n),...n("technik",Tn),...n("technik",En)]:[...n("inhalte",he(t).filter(r=>r.key.startsWith("night.")||Ta.includes(r.key))),...n("inhalte",me.filter(r=>r.key==="design.ticker_look")),...n("aussehen",at(me.filter(r=>r.key!=="design.css"&&r.key!=="design.ticker_look"))),...n("aussehen",this.displayMotionFields(t)),...n("momente",Ve(t).filter(r=>!["name","enabled","kind"].includes(r.key))),...n("technik",he(t).filter(r=>!Aa.has(r.key)&&!r.key.startsWith("night."))),...n("technik",Sn),...n("technik",$n),...n("aussehen",Lt)],s=new Set;return a.filter(r=>!s.has(`${r.step}|${r.key}|${r.label}`)&&!!s.add(`${r.step}|${r.key}|${r.label}`))}displayMotionFields(t){return[...Ue.filter(n=>n.key==="design.chart_motion"||n.key.startsWith("design.motion.")),...he(t).filter(n=>n.key.startsWith("transition."))]}fold(t,n,a,s){return p`<details
      class="fold"
      ?open=${this.openFolds.has(t)}
      @toggle=${r=>r.target.open?this.openFolds.add(t):this.openFolds.delete(t)}
    >
      <summary><b>${l(n)}</b><span>${a}</span></summary>
      <div class="fold-body">${s}</div>
    </details>`}moods(t,n,a,s){return p`<div class="moods">
        ${t.map(r=>p`<button class="mood ${n===r.id?"on":""}" aria-pressed=${n===r.id?"true":"false"} @click=${()=>a(r.id)}>
            <b>${l(r.name)}</b><small>${l(r.hint)}</small>
          </button>`)}
        ${s??y}
      </div>
      ${n?y:p`<p class="muted small">${l("Eigene Mischung \u2013 unter \u201EAnpassen\u201C eingestellt.")}</p>`}`}settingMatches(){let t=this.settingQuery.trim().toLowerCase();return t.length<2?[]:this.settingsIndex().filter(n=>n.label.toLowerCase().includes(t)||n.help.toLowerCase().includes(t)).slice(0,8)}goToSetting(t){if(t.advanced&&!this.advanced&&this.setAdvanced(!0),this.step=!this.all&&t.step==="technik"?"ort":t.step,t.step==="aussehen"){let n=t.key.startsWith("photos.")?"photos":wa(t.key);n&&this.openFolds.add(`look:${n}`)}else if(t.step==="momente"){let n=Ve(this.draft).find(r=>r.key===t.key),a=this.draft.events.find(r=>!n?.when||n.when(r))??this.draft.events[0],s=va(t.key);a&&(this.openEvent=a.id,this.momentTab=go(s??"rest"))}this.settingQuery="",this.searchOpen=!1,this.findKey=t.key,this.requestUpdate(),window.setTimeout(()=>{this.findKey="",this.requestUpdate()},3e3)}openSearch(){this.view==="display"&&(this.searchOpen=!0,this.requestUpdate(),this.updateComplete.then(()=>this.renderRoot.querySelector(".searchbox input")?.focus()))}renderSearchOverlay(){return p`<div class="scrim" @click=${t=>t.target===t.currentTarget&&this.closeSearch()}>
      <div class="searchbox" role="dialog" aria-label=${l("Einstellung suchen")} @keydown=${t=>t.key==="Escape"&&this.closeSearch()}>${this.renderSettingSearch()}</div>
    </div>`}closeSearch(){this.searchOpen=!1,this.settingQuery="",this.requestUpdate()}renderSettingSearch(){let t=this.settingMatches(),n=new Map((this.all?Ea:Sa).map(([a,s])=>[a,l(s)]));return this.all||n.set("technik",l("Ger\xE4t")),p`<div class="setsearch">
      <input
        type="search"
        placeholder=${l("Einstellung suchen \u2026")}
        .value=${this.settingQuery}
        @input=${a=>{this.settingQuery=a.target.value,this.requestUpdate()}}
      />
      ${t.length?p`<div class="hits">${t.map(a=>p`<button @click=${()=>this.goToSetting(a)}><b>${a.label}</b><span>${n.get(a.step)??""}</span></button>`)}</div>`:this.settingQuery.trim().length>=2?p`<div class="hits"><span class="muted">${l("Nichts gefunden")}</span></div>`:y}
    </div>`}touchDrag(t,n){if(t.pointerType==="mouse")return;t.preventDefault();let a=t.currentTarget,s=[...this.renderRoot.querySelectorAll(".playlist:not(.lib) > li")].map(d=>d.getBoundingClientRect());a.setPointerCapture?.(t.pointerId);let r=d=>{this.dragOver=La(d.clientY,s),this.requestUpdate()},o=d=>{a.removeEventListener("pointermove",r),a.removeEventListener("pointerup",o),a.removeEventListener("pointercancel",o);let c=d.type==="pointerup"?La(d.clientY,s):n;this.dragOver=void 0,c!==n?this.movePlaylist(n,c):this.requestUpdate()};a.addEventListener("pointermove",r),a.addEventListener("pointerup",o),a.addEventListener("pointercancel",o)}movePlaylist(t,n){!Number.isInteger(t)||t===n||(this.mutateDisplay(a=>{t<0||t>=a.playlist.length||n<0||n>=a.playlist.length||a.playlist.splice(n,0,...a.playlist.splice(t,1))}),this.pageIdx=n)}mutateDisplay(t){this.mutate(n=>{let a=n.displays.find(s=>s.id===this.displayId);a&&t(a)})}async save(){if(!this.hass||!this.draft)return;let t=this.draft.events.find(Na);if(t){this.view="display",this.displayId||(this.displayId=ee),this.step="momente",this.openEvent=t.id,alert(l("Beim Moment \u201E{name}\u201C fehlt noch der Ausl\xF6ser \u2013 bitte unter \u201EAnpassen\u201C w\xE4hlen oder den Moment l\xF6schen.",{name:t.name||t.id}));return}if(this.external&&!this.overwrite){this.overwrite=!0,this.showNote({kind:"error",text:l("Inzwischen anderswo ge\xE4ndert \u2013 noch einmal \u201ESpeichern\u201C \xFCberschreibt diese \xC4nderungen.")});return}this.saving=!0;try{await this.hass.callWS({type:"ambiframe/config/save",config:this.draft,language:Bn()}),this.saved=JSON.stringify(this.draft),this.external="",this.overwrite=!1,this.dirty=!1,this.showNote({kind:"ok",text:l("Gespeichert \u2013 alle Displays zeigen es sofort.")})}catch(n){let a=n;alert(l("Speichern fehlgeschlagen: {msg}",{msg:typeof a?.message=="string"?a.message:String(a?.code??n)}))}finally{this.saving=!1}}openPage(t){this.view!=="page"&&(this.backView=this.view==="status"||this.view==="gallery"?"overview":this.view),this.editPage=t,this.view="page"}previewHass(){let t=this.hass;if(!t||!this.previewWeather&&this.previewMode!=="night")return t;let n={...t.states};if(this.previewWeather)for(let s of Object.keys(n))s.startsWith("weather.")&&(n[s]={...n[s],state:this.previewWeather});let a=this.previewDisplay?.night?.entity;return this.previewMode==="night"&&a&&(n[a]={...n[a]??{entity_id:a,attributes:{},last_changed:"",last_updated:""},state:"on"}),{...t,states:n}}previewConfig(){let t=this.draft,n=this.previewDisplay;if(!t||!n||!this.hoverTheme&&!this.all)return t;let a=structuredClone(t),s=a.displays.find(r=>r.id===n.id);return this.all&&(delete s.theme,delete s.mode,delete s.design),this.hoverTheme&&(this.all?a.design.theme=this.hoverTheme:s.theme=this.hoverTheme),a}currentPage(){let t=this.previewDisplay;if(!t)return;if(this.previewMode==="night"&&t.night?.page)return t.night.page;let n=this.all&&this.step==="inhalte"?(this.draft?.pages??[]).map(a=>({page:a.id})):t.playlist;return n.length?n[(this.pageIdx%n.length+n.length)%n.length].page:void 0}setPreviewDevice(t,n){this.previewDevices={...this.previewDevices,[t]:n};try{localStorage.setItem(Oa,JSON.stringify(this.previewDevices))}catch{}this.requestUpdate()}renderScreens(t,n){let a=this.previewDevices[t.id]??"",s=t.orientation==="portrait"&&!this.all,r=o=>{let d=p`<af-display preview .hass=${this.previewHass()} .config=${this.previewConfig()} display-id=${t.id} .fixedPage=${this.currentPage()??null} .modeOverride=${n}></af-display>`;if(!o)return p`<div class="screen ${s?"portrait":""}">${d}</div>`;let{w:c,h:u}=ga(o,s);return p`<div class="screen dev-screen" style="aspect-ratio:${c} / ${u};${u>c?"max-height:70vh;align-self:center;":""}" title="${o.name} · ${c}×${u}${o.approx?" \u2248":""}">
        <div class="dev" style="width:${c}px;height:${u}px" data-w=${c}>${d}</div>
      </div>`};return a==="__side"?p`<div class="side">
        ${ma.map(o=>Pt.find(d=>d.id===o)).map(o=>p`<figure>${r(o)}<figcaption>${o.name}</figcaption></figure>`)}
      </div>`:r(Pt.find(o=>o.id===a))}renderPreview(){let t=this.previewDisplay;if(!t)return y;let n=this.draft?.pages.find(r=>r.id===this.currentPage()),a=this.previewMode==="light"||this.previewMode==="dark"?this.previewMode:void 0,s=this.previewDevices[t.id]??"";return p`<aside class="preview">
      ${this.renderScreens(t,a)}
      <label class="inline"
        >${l("Ger\xE4t")}
        <select @change=${r=>this.setPreviewDevice(t.id,r.target.value)}>
          <option value="" ?selected=${!s}>${l("Frei (Breite der Vorschau)")}</option>
          <option value="__side" ?selected=${s==="__side"}>${l("Mehrere Ger\xE4te nebeneinander")}</option>
          ${Pt.map(r=>p`<option value=${r.id} ?selected=${s===r.id}>${r.name} · ${r.w}×${r.h}${r.approx?" \u2248":""}</option>`)}
        </select>
      </label>
      <div class="controls">
        <div class="pager">
          <button class="icon" title=${l("Vorherige Seite")} @click=${()=>this.pageIdx--}>${A("back")}</button>
          <span>${n?.name??l("keine Seite")}</span>
          <button class="icon" title=${l("N\xE4chste Seite")} @click=${()=>this.pageIdx++}>${A("forward")}</button>
          <button class="icon" title=${l("Bewegung abspielen")} @click=${()=>this.renderRoot.querySelector(".preview af-display")?.replay()}>${A("play")}</button>
        </div>
        <div class="seg">
          ${[["","Automatisch"],["light","Hell"],["dark","Dunkel"],["night","Nacht"]].map(([r,o])=>p`<button class=${this.previewMode===r?"on":""} @click=${()=>this.previewMode=r}>${l(o)}</button>`)}
        </div>
        <label class="inline"
          >${l("Wetter simulieren")}
          <select @change=${r=>this.previewWeather=r.target.value}>
            ${So.map(([r,o])=>p`<option value=${r} ?selected=${this.previewWeather===r}>${l(o)}</option>`)}
          </select>
        </label>
      </div>
      ${this.previewWeather&&(n?.background?.ambient??t.design?.ambient?.type??this.draft?.design.ambient?.type)!=="weather"?p`<p class="hint">${l("Das simulierte Wetter zeigen Wetter-Widgets und die Hintergrund-Animation \u201EWie das Wetter\u201C (unter Aussehen) \u2013 diese Seite nutzt sie gerade nicht.")}</p>`:y}
      <p class="hint">
        ${this.all?l("Vorschau: so sieht ein Display ohne eigene Abweichungen aus."):l("Vorschau mit deinen echten Daten \u2013 ge\xE4ndert wird erst beim Speichern.")}
      </p>
    </aside>`}renderOverview(){let t=this.draft;return p`<div class="overview">
      <header class="top">
        <div>
          <h1>${Ce(30)}${l("Deine Displays")}</h1>
          <p class="muted">${l("Jedes Display beantwortet dieselben Fragen: Wo h\xE4ngt es, was zeigt es, wie sieht es aus und wann passiert etwas.")}</p>
        </div>
        <button class="primary" @click=${this.addDisplay}>+ ${l("Display hinzuf\xFCgen")}</button>
      </header>
      <article class="allcard" @click=${()=>this.openDisplay(ee)}>
        <span class="ic big">${A("sparkle")}</span>
        <div>
          <h3>${l("Alle Displays")}</h3>
          <span class="muted">${l("Gemeinsames Aussehen, Momente, Seiten-Bibliothek, Fotos & KI \u2013 gilt \xFCberall, wo ein Display nichts Eigenes festlegt.")}</span>
        </div>
        <div class="chips">
          <span class="chip">${A("page")} ${l("{n} Seiten",{n:t.pages.length})}</span>
          <span class="chip">${A("bell")} ${l("{n} Momente",{n:t.events.length})}</span>
        </div>
      </article>
      <div class="cards">
        ${t.displays.map(n=>{let a=this.status[n.id],s=ie.find(o=>o.id===n.profile),r=[n.theme&&l("eigener Stil"),n.mode&&l("eigenes Hell/Dunkel"),n.design&&Object.keys(n.design).length&&l("eigenes Design")].filter(Boolean);return p`<article class="dcard" @click=${()=>this.openDisplay(n.id)}>
            <div class="mini"><af-display preview still .hass=${this.hass} .config=${t} display-id=${n.id} .speed=${.15}></af-display></div>
            <div class="meta">
              <div>
                <h3>${n.name}</h3>
                <span class="muted">${s?l(s.name):l("eigenes Profil")} · ${l("{n} Seiten",{n:n.playlist.length})}${r.length?` \xB7 ${r.join(", ")}`:""}</span>
              </div>
              <span class="pill ${a?.online?"ok":""}">${a?.online?l("verbunden"):l("nicht verbunden")}</span>
            </div>
            ${this.renderDevices(a)}
          </article>`})}
      </div>
    </div>`}renderDevices(t){if(!t?.clients?.length)return y;let n=s=>this.draft?.pages.find(r=>r.id===s)?.name??s??"\u2013",a=s=>{if(!s)return l("nie");let r=Math.round((Date.now()-new Date(s).getTime())/1e3);return r<60?l("gerade eben"):r<3600?l("vor {n} min",{n:Math.round(r/60)}):l("vor {n} h",{n:Math.round(r/3600)})};return p`<ul class="devices">
      ${t.clients.map(s=>p`<li>
          <span class="dot ${s.hidden?"sleep":"on"}"></span>
          <b>${s.name}</b>
          <span class="muted"
            >${s.safe?`${l("Notfallmodus")} (${l(s.safe)})`:s.hidden?l("Bildschirm aus"):n(s.page)} · ${a(s.last_seen)}${s.version&&s.version!=="2026-12-15T07:13:20.881Z"?` \xB7 ${l("\xE4ltere Version")}`:""}</span
          >
        </li>`)}
      ${t.paused?p`<li class="muted">${l("Pausiert")}${t.until?` ${l("bis {when}",{when:new Date(t.until).toLocaleTimeString(rt(),{hour:"2-digit",minute:"2-digit"})})}`:""}</li>`:y}
    </ul>`}openDisplay(t,n=!1){this.displayId=t,this.view="display",this.step=t===ee?"aussehen":n?"ort":"inhalte",this.wizard=n,this.pageIdx=0,this.hoverTheme="",this.openEvent=""}renderOrt(t){let n=t.profile==="tv"||!!t.stream?.enabled;return p`
      <label class="field">${l("Name")}<input .value=${t.name} @input=${a=>this.mutateDisplay(s=>s.name=a.target.value)} /></label>
      <h3>${l("Wo h\xE4ngt es?")}</h3>
      <p class="muted">${l("Der Ort setzt passende Vorgaben \u2013 alles l\xE4sst sich danach \xE4ndern.")}</p>
      <div class="grid3">
        ${ie.map(a=>p`<button class="choice ${t.profile===a.id?"on":""}" @click=${()=>this.applyProfile(a.id)}>
            <span class="ic">${A(a.icon)}</span><b>${l(a.name)}</b><small>${l(a.hint)}</small>
          </button>`)}
      </div>
      <h3>${l("Auf welchem Ger\xE4t?")}</h3>
      <div class="grid3">
        <button class="choice ${n?"":"on"}" @click=${()=>this.mutateDisplay(a=>a.stream&&(a.stream.enabled=!1))}>
          <span class="ic">${A("tablet")}</span><b>${l("Tablet, iPad oder Bilderrahmen")}</b>
          <small>${l("Fully Kiosk, ein Browser im Vollbild oder die Karte in der Home-Assistant-App")}</small>
        </button>
        <button
          class="choice ${n?"on":""}"
          @click=${()=>this.mutateDisplay(a=>{a.stream={...a.stream??{},enabled:!0},a.profile="tv"})}
        >
          <span class="ic">${A("tv")}</span><b>${l("Fernseher")}</b><small>${l("Als Videostream an Apple TV, Chromecast oder LG webOS")}</small>
        </button>
      </div>
      <div class="howto">
        <b>${l("Ger\xE4t verbinden")}</b>
        <div class="pair">
          <div class="qr">${lt(this.qrSvg(`${location.origin}/ambiframe-display?display=${encodeURIComponent(t.id)}`))}</div>
          <div class="pairtext">
            <span>${l("Mit der Kamera des Tablets scannen \u2013 oder die Adresse eintippen:")}</span>
            <code>${location.origin}/ambiframe-display?display=${t.id}</code>
            <span class="muted">${l("Zeigt ein Ger\xE4t schon die Display-Auswahl mit einem Code? Hier eingeben:")}</span>
            <form @submit=${a=>this.assignPair(a,t.id)}>
              <input name="code" inputmode="numeric" maxlength="4" pattern="\\d{4}" placeholder="1234" aria-label=${l("Kopplungscode")} />
              <button class="ghost" type="submit">${l("Verbinden")}</button>
              ${this.pairMsg?p`<span class="muted">${this.pairMsg}</span>`:y}
            </form>
          </div>
        </div>
        ${this.renderIpad(t)}
      </div>
      ${this.wizard?y:p`<button class="ghost danger delete-display" @click=${()=>this.deleteDisplay(t)}>${T("mdi:delete-outline")}<span>${l("Display l\xF6schen \u2026")}</span></button>`}
    `}deleteDisplay(t){let n=l("\u201E{name}\u201C l\xF6schen? Ger\xE4te, die es zeigen, fragen danach, welches Display sie zeigen sollen. Bis zum Speichern l\xE4sst sich das r\xFCckg\xE4ngig machen.",{name:t.name});confirm(n)&&(this.mutate(a=>Eo(a,t.id)),this.view="overview")}async importShared(t,n){let a=o=>this.showNote({kind:"error",text:l("Import fehlgeschlagen: {error}",{error:String(o?.message??o)})}),s;try{s=te(t)}catch(o){return a(o)}if(!s||typeof s!="object")return a(l("nichts erkannt"));if(s.ambiframe_style&&typeof s.ambiframe_style=="object")return this.mutate(o=>{let d=Object.fromEntries(Object.entries(o.design).filter(([c])=>Ct.includes(c)));o.design={...structuredClone(Dt(s.ambiframe_style)),...d}}),this.showNote({kind:"ok",text:l("Stil \xFCbernommen \u2013 mit \u201ESpeichern\u201C dauerhaft machen.")});if(s.ambiframe_moment&&typeof s.ambiframe_moment=="object"){let o=structuredClone(s.ambiframe_moment);o.id=O(re(n??o.name??o.title??"moment"),this.draft.events.map(c=>c.id)),n&&(o.name=n),this.mutate(c=>{c.events.push(o)});let d=zt(o,this.hass);return this.view="overview",this.showNote({kind:"ok",text:d.length?l("Moment \u201E{name}\u201C angelegt \u2013 bitte unter Momente \u2192 Anpassen diese Entit\xE4ten tauschen: {list}",{name:o.name||o.title,list:d.join(", ")}):l("Moment \u201E{name}\u201C angelegt.",{name:o.name||o.title})})}let r=s.ambiframe_page??s;if(!Array.isArray(r.widgets))return a(l("keine Seite, kein Stil und kein Moment erkannt"));this.backView="overview",this.view="page",await this.updateComplete,this.renderRoot.querySelector("af-page-editor")?.importPage(r,n)}async ipadExists(t){return(await this.hass.callWS({type:"lovelace/dashboards/list"})).some(a=>a.url_path===t)}async checkIpad(t){this.ipad={id:t,state:"busy"};try{let n=await this.ipadExists(this.ipadUrl(t));this.ipad?.id===t&&(this.ipad={id:t,state:n?"exists":"missing"})}catch{this.ipad?.id===t&&(this.ipad={id:t,state:"missing"})}this.requestUpdate()}async createIpad(t){let n=this.ipadUrl(t.id);this.ipad={id:t.id,state:"busy"},this.requestUpdate();try{if(await this.ipadExists(n))this.ipad={id:t.id,state:"exists"};else if(this.hass.panels?.[n])this.ipad={id:t.id,state:"error",msg:l("Die Adresse /{url} ist schon belegt.",{url:n})};else{let a=await this.hass.callWS({type:"lovelace/dashboards/create",url_path:n,title:`Ambiframe ${t.name}`,icon:"mdi:image-frame",show_in_sidebar:!0,require_admin:!1,mode:"storage"});try{await this.hass.callWS({type:"lovelace/config/save",url_path:n,config:{views:[{type:"panel",path:"ambiframe",title:t.name,cards:[{type:"custom:ambiframe-card",display:t.id}]}]}})}catch(s){throw await this.hass.callWS({type:"lovelace/dashboards/delete",dashboard_id:a.id}).catch(()=>{}),s}this.ipad={id:t.id,state:"created"}}}catch(a){this.ipad={id:t.id,state:"error",msg:String(a?.message??a)}}this.requestUpdate()}renderIpad(t){this.ipad?.id!==t.id&&this.checkIpad(t.id);let n=this.ipad?.id===t.id?this.ipad:void 0,a=!1;try{a=JSON.parse(this.saved).displays.some(o=>o.id===t.id)}catch{}let s=this.ipadUrl(t.id),r=`Ambiframe ${t.name}`;return p`<div class="ipad">
      <b>${l("iPad oder iPhone (Home-Assistant-App)")}</b>
      <p class="muted">${l("Ohne Fully: Ambiframe l\xE4uft als Karte auf einem eigenen Dashboard. Das legt Ambiframe hier f\xFCr dich an.")}</p>
      ${n?.state==="exists"||n?.state==="created"?p`<p>✓ ${n.state==="created"?l("Dashboard \u201E{name}\u201C angelegt.",{name:r}):l("Dashboard \u201E{name}\u201C ist schon da.",{name:r})} <a href=${`/${s}`} target="_top">${l("\xD6ffnen")}</a></p>`:p`<p>
            <button class="ghost" ?disabled=${!a||n?.state==="busy"} @click=${()=>this.createIpad(t)}>${l("Dashboard f\xFCr dieses Display anlegen")}</button>
            ${a?y:p`<span class="muted">${l("Erst speichern \u2013 dann kennt Home Assistant das Display.")}</span>`}
            ${n?.state==="error"?p`<span class="muted">${l("Das hat nicht geklappt: {error}",{error:n.msg??""})}</span>`:y}
          </p>`}
      <ol class="muted">
        <li>${l("Auf dem iPad die Home-Assistant-App \xF6ffnen, mit dem Benutzer des Ger\xE4ts anmelden.")}</li>
        <li>${l("Unten links auf den Namen tippen (Profil) \u2192 \u201EDashboard\u201C \u2192 \u201E{name}\u201C w\xE4hlen. Das gilt nur f\xFCr dieses Ger\xE4t.",{name:r})}</li>
      </ol>
      <label class="check">
        <input
          type="checkbox"
          .checked=${t.card_reload===!0}
          @change=${o=>{let d=o.target.checked;this.mutateDisplay(c=>{d?c.card_reload=!0:delete c.card_reload})}}
        />
        <span><b>${l("iPad/HA-App: selbst neu laden")}</b><br /><span class="muted">${l("Einschalten, wenn das Ger\xE4t nur Ambiframe zeigt: dann holt es Updates und heilt sich selbst. Sonst zeigt die Karte einen Hinweis mit \u201ENeu laden\u201C, weil ein Neuladen die ganze App neu startet.")}</span></span>
      </label>
    </div>`}qrSvg(t){let n=(0,Da.default)(0,"M");return n.addData(t),n.make(),n.createSvgTag({cellSize:4,margin:2,scalable:!0})}async assignPair(t,n){t.preventDefault();let a=t.target.elements.namedItem("code");if(/^\d{4}$/.test(a.value)){try{await this.hass.callWS({type:"ambiframe/pair/assign",code:a.value,display_id:n}),this.pairMsg=l("Gesendet \u2013 das Ger\xE4t wechselt gleich zu diesem Display."),a.value=""}catch{this.pairMsg=l("Das hat nicht geklappt \u2013 erst speichern, wenn das Display neu ist.")}this.requestUpdate()}}applyProfile(t){let n=ie.find(a=>a.id===t);n&&this.mutateDisplay(a=>{Object.assign(a,structuredClone(n.display)),a.profile=n.id})}renderInhalte(t){let n=this.draft,a=d=>n.pages.find(c=>c.id===d),s=n.pages.filter(d=>!t.playlist.some(c=>c.page===d.id)&&d.id!==t.night?.page),r=ie.find(d=>d.id===t.profile),o=(this.pageIdx%Math.max(1,t.playlist.length)+t.playlist.length)%Math.max(1,t.playlist.length);return p`
      <p class="muted">${l("Die Seiten laufen nacheinander. Antippen zeigt sie rechts in der Vorschau.")}</p>
      <ol class="playlist">
        ${t.playlist.map((d,c)=>{let u=a(d.page),f=yo(d.show_if);return p`<li
            class="${o===c?"on":""} ${this.dragOver===c?"over":""}"
            draggable="true"
            title=${l("Ziehen zum Sortieren")}
            @dragstart=${h=>h.dataTransfer?.setData("text/plain",String(c))}
            @dragover=${h=>h.preventDefault()}
            @drop=${h=>{h.preventDefault(),this.movePlaylist(Number(h.dataTransfer?.getData("text/plain")),c)}}
            @click=${()=>this.pageIdx=c}
          >
            <span class="num" title=${l("Ziehen zum Sortieren")} @pointerdown=${h=>this.touchDrag(h,c)}>${c+1}</span>
            <div class="what">
              <b>${u?.name??d.page}</b>
              <span class="types">${this.widgetTags(u)}</span>
            </div>
            <select title=${l("Wann?")} @click=${h=>h.stopPropagation()} @change=${h=>this.setWhen(c,h.target.value)}>
              ${Fn.map(h=>p`<option value=${h.id} ?selected=${f===h.id}>${l(h.name)}</option>`)}
              ${f==="custom"||this.advanced?p`<option value="custom" ?selected=${f==="custom"}>${l("eigene Bedingung \u2026")}</option>`:y}
            </select>
            <input
              class="dur"
              type="number"
              min="5"
              title=${l("Sekunden")}
              placeholder=${String(u?.duration??30)}
              .value=${d.duration?String(d.duration):""}
              @click=${h=>h.stopPropagation()}
              @change=${h=>this.mutateDisplay(m=>{let g=Number(h.target.value);g>0?m.playlist[c].duration=g:delete m.playlist[c].duration})}
            />
            <span class="btns" @click=${h=>h.stopPropagation()}>
              <button class="small ghost" title=${l("Widgets der Seite anordnen und einstellen")} @click=${()=>this.openPage(d.page)}>${l("Gestalten")}</button>
              <button class="icon" ?disabled=${c===0} title=${l("nach oben")} @click=${()=>this.move(c,-1)}>↑</button>
              <button class="icon" ?disabled=${c===t.playlist.length-1} title=${l("nach unten")} @click=${()=>this.move(c,1)}>↓</button>
              <button class="icon" title=${l("entfernen")} @click=${()=>this.mutateDisplay(h=>h.playlist.splice(c,1))}>${A("close")}</button>
            </span>
            ${this.condOpen===c||f==="custom"&&this.advanced?p`<div class="cond" @click=${h=>h.stopPropagation()}>
                  ${this.form([{key:"show_if",label:"Nur zeigen, wenn \u2026",type:"conditions"}],{show_if:d.show_if??[]},h=>this.mutateDisplay(m=>{h.show_if?.length?m.playlist[c].show_if=h.show_if:delete m.playlist[c].show_if}))}
                </div>`:y}
          </li>`})}
      </ol>
      <div class="adder">
        <select @change=${d=>{let c=d.target.value;d.target.value="",c.startsWith("tpl:")?this.addTemplatePage(c.slice(4),!0):c&&this.mutateDisplay(u=>u.playlist.push({page:c}))}}>
          <option value="">+ ${l("Seite hinzuf\xFCgen \u2026")}</option>
          <optgroup label=${l("Aus der Bibliothek")}>${s.map(d=>p`<option value=${d.id}>${d.name}</option>`)}</optgroup>
          <optgroup label=${l("Neu aus Vorlage")}>${X.map(d=>p`<option value=${`tpl:${d.id}`}>${l(d.name)}</option>`)}</optgroup>
        </select>
        ${r?p`<button class="ghost" @click=${()=>this.mutateDisplay(d=>d.playlist=Qe(r,n.pages))}>
              ${l("Vorschlag f\xFCr \u201E{name}\u201C \xFCbernehmen",{name:l(r.name)})}
            </button>`:y}
      </div>
      ${t.playlist.some(d=>d.show_if?.length)?p`<h3>${l("Was l\xE4uft wann?")}</h3>
            <div class="day">
              ${t.playlist.map(d=>p`<span>${a(d.page)?.name??d.page}</span>
                    <div class="track">
                      ${bo(d.show_if).map(([c,u])=>p`<i class=${d.show_if?.some(f=>f.condition!=="time")?"if":""} style="left:${c/14.4}%;width:${(u-c)/14.4}%"></i>`)}
                      <b style="left:${(new Date().getHours()*60+new Date().getMinutes())/14.4}%"></b>
                    </div>`)}
              <span></span>
              <div class="hours">${[0,6,12,18,24].map(d=>p`<small>${d}</small>`)}</div>
            </div>
            <p class="hint">${l("Der Strich zeigt jetzt. Gestrichelt: h\xE4ngt zus\xE4tzlich von einer anderen Bedingung ab.")}</p>`:y}
      <h3>${l("Laufband")}</h3>
      <p class="muted">
        ${l("Zuhause: {on} von {n} Zeilen an \xB7 Nachrichten: {news}",{on:(n.design.home_ticker??[]).filter(d=>d.enabled!==!1&&(!d.displays?.length||d.displays.includes(t.id))).length,n:(n.design.home_ticker??[]).length,news:n.design.news_band?.enabled?l("an"):l("aus")})}
      </p>
      ${this.form([...Ta.map(d=>he(n).find(c=>c.key===d)),...me.filter(d=>d.key==="design.ticker_look")].filter(Boolean),t,d=>this.replaceDisplay(d))}
      <p>
        <button class="small ghost" @click=${()=>(this.openDisplay(ee),this.step="laufband")}>${l("Zeilen und Quellen bearbeiten")} ↗</button>
      </p>
      <h3>${l("Nachts")}</h3>
      ${this.form(he(n).filter(d=>d.key.startsWith("night.")),t,d=>this.replaceDisplay(d))}
    `}widgetTags(t){return[...new Set((t?.widgets??[]).map(a=>l(P[a.type]?.name??a.type)))].slice(0,5).map(a=>p`<i>${a}</i>`)}renderLibrary(){let t=this.draft,n=(this.pageIdx%Math.max(1,t.pages.length)+t.pages.length)%Math.max(1,t.pages.length);return p`
      <p class="muted">${l("Jede Seite gibt es nur einmal \u2013 die Displays w\xE4hlen in \u201EInhalte\u201C, welche sie zeigen.")}</p>
      <ol class="playlist lib">
        ${t.pages.map((a,s)=>{let r=t.displays.filter(o=>o.playlist.some(d=>d.page===a.id)||o.night?.page===a.id).map(o=>o.name);return p`<li class=${n===s?"on":""} @click=${()=>this.pageIdx=s}>
            <span class="num">${s+1}</span>
            <div class="what">
              <b>${a.name}</b>
              <span class="types">${this.widgetTags(a)}</span>
            </div>
            <span class="muted users">${r.length?r.join(", "):l("von keinem Display gezeigt")}</span>
            <button class="small ghost" title=${l("Widgets der Seite anordnen und einstellen")} @click=${o=>(o.stopPropagation(),this.openPage(a.id))}>${l("Gestalten")}</button>
          </li>`})}
      </ol>
      <div class="adder">
        <select @change=${a=>{let s=a.target.value;a.target.value="",s&&this.addTemplatePage(s,!1)}}>
          <option value="">+ ${l("Neue Seite aus Vorlage \u2026")}</option>
          ${X.map(a=>p`<option value=${a.id}>${l(a.name)}</option>`)}
        </select>
      </div>
    `}setWhen(t,n){this.condOpen=n==="custom"?t:-1;let a=Fn.find(s=>s.id===n);a&&this.mutateDisplay(s=>{a.show_if.length?s.playlist[t].show_if=structuredClone(a.show_if):delete s.playlist[t].show_if})}move(t,n){this.mutateDisplay(a=>{let[s]=a.playlist.splice(t,1);a.playlist.splice(t+n,0,s)}),this.pageIdx=t+n}addTemplatePage(t,n){let a=X.find(s=>s.id===t);a&&(this.mutate(s=>{let r=O(re(l(a.name)),s.pages.map(o=>o.id));s.pages.push({id:r,name:l(a.name),...a.build(this.hass)}),n&&s.displays.find(o=>o.id===this.displayId)?.playlist.push({page:r})}),this.pageIdx=n?(this.display?.playlist.length??1)-1:this.draft.pages.length-1)}origin(t,n){return this.all?y:t!==void 0?p`<button class="origin own" title=${l("Auf \u201Ewie alle Displays\u201C zur\xFCcksetzen")} @click=${n}>${l("eigener Wert")} ↺</button>`:p`<button class="origin" title=${l("Zur Seite \u201EAlle Displays\u201C")} @click=${()=>this.openDisplay(ee)}>${l("wie alle Displays")} ↗</button>`}renderAussehen(){let t=this.draft,n=this.all?void 0:this.display,a=ye(n?.theme??t.design.theme).theme,s=n?.design?.ambient?.type??t.design.ambient?.type,r=n?.design?.palette??t.design.palette,o=n?.design?.cover_colors??t.design.cover_colors,d=n?.mode??t.design.mode??"auto",c=n?.design?.card_style??t.design.card_style,u=n?.design?.gap??t.design.gap,f=n?.design?.radius??t.design.radius;return p`
      <div class="row-head">
        <h3>${l("Stil")}</h3>
        ${this.origin(n?.theme,()=>this.mutateDisplay(h=>delete h.theme))}
      </div>
      <p class="muted">${l("Mit der Maus \xFCber einen Stil fahren zeigt ihn in der Vorschau mit deinen Inhalten \u2013 Klicken oder Antippen \xFCbernimmt ihn (\u21B6 macht es r\xFCckg\xE4ngig).")}</p>
      ${this.all&&t.displays.some(h=>h.theme&&ye(h.theme).theme!==ye(t.design.theme).theme)?p`<p class="hint">${l("Eigener Stil bisher: {list}. W\xE4hlst du hier einen Stil, gilt er f\xFCr alle Displays.",{list:t.displays.filter(h=>h.theme&&ye(h.theme).theme!==ye(t.design.theme).theme).map(h=>h.name).join(", ")})}</p>`:y}
      <div class="seg">
        ${[["","Alle"],["tiles","Mit Kacheln"],["plain","Ohne Kacheln"]].map(([h,m])=>p`<button class=${this.themeFilter===h?"on":""} @click=${()=>this.themeFilter=h}>${l(m)}</button>`)}
      </div>
      <div @mouseleave=${()=>this.hoverTheme=""}>
        ${(()=>{let h=_o(this.themeFilter),m=h.filter(([k])=>k===Pn),g=h.filter(([k])=>k!==Pn),b=g.reduce((k,[,I])=>k+I.length,0),v=!m.length||g.some(([,k])=>k.includes(a));return p`${m.map(k=>this.themeGroup(k,a))}
            ${b?p`<details class="more-themes" ?open=${v}>
                  <summary>${l("Mehr Stile ({n})",{n:b})}</summary>
                  ${g.map(k=>this.themeGroup(k,a))}
                </details>`:y}`})()}
      </div>

      ${this.form((n?me:It).filter(h=>h.key==="design.ha_theme"),n??t,h=>n?this.replaceDisplay(h):this.setAllDesign(h),n?this.shared():void 0)}
      <div class="row-head">
        <h3>${l("Hell oder dunkel")}</h3>
        ${this.origin(n?.mode,()=>this.mutateDisplay(h=>delete h.mode))}
      </div>
      <div class="seg wide">
        ${[["auto","Nach der Sonne"],["light","Immer hell"],["dark","Immer dunkel"]].map(([h,m])=>p`<button class=${d===h?"on":""} @click=${()=>this.setTop("mode",h)}>${l(m)}</button>`)}
      </div>

      <h3 class="sub">${l("Im Detail")}</h3>
      ${this.fold("look:color","Farben",[r?l(r==="tagesverlauf"?"Tagesverlauf":be[r]?.name??r):l("Farben des Stils"),o?l("passend zum Cover"):""].filter(Boolean).join(" \xB7 "),p`${this.originRow(n?.design?.palette??n?.design?.cover_colors,()=>this.mutateDisplay(h=>(delete h.design?.palette,delete h.design?.cover_colors)))}
          <div class="chips">
            <button class="chip ${r?"":"on"}" @click=${()=>this.setDesign("palette",void 0)}>${l("Farben des Stils")}</button>
            ${Object.entries(be).map(([h,m])=>p`<button class="chip ${r===h?"on":""}" @click=${()=>this.setDesign("palette",h)}>
                <span class="sw" style="background:${m.dark.accent}"></span>${l(m.name)}
              </button>`)}
            <button class="chip ${r==="tagesverlauf"?"on":""}" @click=${()=>this.setDesign("palette","tagesverlauf")}>${l("Tagesverlauf")}</button>
            <button class="chip ${o?"on":""}" @click=${()=>this.setDesign("cover_colors",!o)}>${l("Farben passend zum Cover")}</button>
          </div>
          ${this.lookForm("color")}`)}
      ${this.fold("look:tiles","Kacheln",_a.filter(([,h])=>({card_style:c,gap:u,radius:f})[h]!==void 0).map(([,h,m])=>l(m.find(([g])=>g==={card_style:c,gap:u,radius:f}[h])?.[1]??"angepasst")).join(" \xB7 ")||l("wie der Stil"),p`${this.originRow(n?.design?.card_style??n?.design?.gap??n?.design?.radius,()=>this.mutateDisplay(h=>(delete h.design?.card_style,delete h.design?.gap,delete h.design?.radius)))}
          <p class="muted">${l("Wie die Karten der Widgets aussehen \u2013 einzelne Kacheln stellst du beim Gestalten einer Seite ein.")}</p>
          ${_a.map(([h,m,g])=>{let b={card_style:c,gap:u,radius:f}[m];return p`<div class="group">
              <span class="glabel">${l(h)}</span>
              <div class="chips">
                ${g.map(([v,k])=>p`<button class="chip ${b===v?"on":""}" @click=${()=>this.setDesign(m,v)}>${l(k)}</button>`)}
              </div>
            </div>`})}`)}
      ${this.fold("look:ambient","Atmosph\xE4re",l(Ia(s??"none")),p`${this.originRow(n?.design?.ambient?.type,()=>this.mutateDisplay(h=>delete h.design?.ambient))}
          <p class="muted">${l("Eine ruhige Bewegung im Hintergrund \u2013 nachts automatisch aus. \u201EWie das Wetter\u201C wechselt mit dem Wetter (rechts simulieren).")}</p>
          ${ko.map(([h,m])=>p`<div class="group">
              <span class="glabel">${l(h)}</span>
              <div class="chips">
                ${m.map(g=>p`<button
                    class="chip ${(s??"none")===g?"on":""}"
                    @click=${()=>this.setDesign("ambient",{...(this.all?t.design.ambient:n?.design?.ambient)??{},type:g})}
                  >
                    ${l(Ia(g))}
                  </button>`)}
              </div>
            </div>`)}
          ${this.lookForm("ambient")}`)}
      ${this.renderMotion()}
      ${this.fold("look:type","Schrift und Lesbarkeit",[(n??t).design?.fonts?.display?l("eigene Schrift"):l("Schrift des Stils"),((n?n.text_size:t.design.text_size)??"normal")!=="normal"?l("Text gr\xF6\xDFer"):"",(n?n.contrast:t.design.contrast)==="high"?l("hoher Kontrast"):""].filter(Boolean).join(" \xB7 "),this.lookForm("type"))}
      ${n?this.fold("look:photos","Fotos",Lt.some(h=>Be(n,h.key)!==void 0)?l("eigene Fotos"):l("wie alle Displays"),this.form(Lt,n,h=>this.replaceDisplay(h),this.shared())):y}
      ${this.advanced||(n??t).design?.colors||(n??t).design?.css?this.fold("look:own","Eigene Farben und CSS",(n??t).design?.colors||(n??t).design?.css?l("eigene Farben gesetzt"):l("keine"),this.renderOwnColors()):y}
      ${this.all?this.fold("look:presets","Eigene Stile",l("{n} gespeichert",{n:(t.design.presets??[]).length}),this.renderPresets()):y}
    `}shared(){let t=this.draft.design;return{design:t,theme:t.theme,mode:t.mode,text_size:t.text_size,contrast:t.contrast,transition:t.transition,photos:this.draft.photos}}originRow(t,n){return this.all?y:p`<div class="origin-row">${this.origin(t,n)}</div>`}renderMotion(){let t=this.draft,n=this.all?void 0:this.display,a=n?{chart_motion:n.design?.chart_motion,motion:n.design?.motion,transition:n.transition}:{chart_motion:t.design.chart_motion,motion:t.design.motion,transition:t.design.transition},s=d=>{let c=nt.find(f=>f.id===d).set,u=(f,h)=>{for(let m of["chart_motion","motion"])c[m]===void 0?delete f[m]:f[m]=structuredClone(c[m]);c.transition?h.transition={...c.transition}:delete h.transition};n?this.mutateDisplay(f=>{f.design={...f.design??{}},u(f.design,f)}):this.forAll(["chart_motion","motion","transition"],f=>u(f.design,f.design)),window.setTimeout(()=>this.renderRoot.querySelector(".preview af-display")?.replay(),50)},r=n?this.displayMotionFields(t):Ue.filter(d=>d.key==="design.chart_motion"||d.key.startsWith("design.motion.")||d.key.startsWith("design.transition.")),o=ba(a);return this.fold("look:motion","Bewegung",o?l(nt.find(d=>d.id===o).name):ya(a),p`${this.originRow(n?.design?.chart_motion??n?.design?.motion??n?.transition,()=>this.mutateDisplay(d=>(delete d.design?.chart_motion,delete d.design?.motion,delete d.transition)))}
        <p class="muted">${l("Wie lebhaft Zahlen, Diagramme, Karten und Seitenwechsel sind. Die Vorschau spielt die Wahl gleich ab.")}</p>
        ${this.moods(nt,o,s)}
        ${n?this.form(r,n,d=>this.replaceDisplay(d),this.shared()):this.form(r,t,d=>this.setAllDesign(d))}`)}lookForm(t){let n=this.draft,a=this.all?void 0:this.display,s=at(a?me.filter(d=>d.key!=="design.css"):[...It.filter(d=>d.key!=="design.mode"),...Ue]),r=On.find(d=>d.id===t)?.keys??[],o=s.filter(d=>r.includes(d.key));return o.length?this.form(o,a??n,d=>a?this.replaceDisplay(d):this.setAllDesign(d),a?this.shared():void 0):y}forAll(t,n){let a=[];this.mutate(s=>{n(s),a=xa(s,t)}),a.length&&this.showNote({kind:"ok",text:a.length===1?l("F\xFCr alle Displays \xFCbernommen \u2013 {list} hatte eigene Werte (\u21B6 macht es r\xFCckg\xE4ngig).",{list:a[0]}):l("F\xFCr alle Displays \xFCbernommen \u2013 {list} hatten eigene Werte (\u21B6 macht es r\xFCckg\xE4ngig).",{list:a.join(", ")})})}setAllDesign(t){let n=t.design,a=$a(this.draft.design,n);this.forAll(a,s=>s.design=n)}setTop(t,n){this.all?this.forAll([t],a=>a.design[t]=n):this.mutateDisplay(a=>a[t]=n)}setDesign(t,n){let a=s=>{n===void 0?delete s[t]:s[t]=n};this.all?this.forAll([t],s=>a(s.design)):this.mutateDisplay(s=>{s.design={...s.design??{}},a(s.design)})}renderOwnColors(){let t=this.draft,n=this.all?void 0:this.display,a=n??t,s=o=>n?this.replaceDisplay(o):this.setAllDesign(o),r=n?n.design?.colors:t.design.colors;return p`<details>
        <summary>${l("Eigene Farben \xB7 Dunkel")}</summary>
        ${this.form(xn("dark"),a,s)}
      </details>
      <details>
        <summary>${l("Eigene Farben \xB7 Hell")}</summary>
        ${this.form(xn("light"),a,s)}
      </details>
      ${r?p`<p><button class="small ghost" @click=${()=>n?this.mutateDisplay(o=>delete o.design?.colors):this.mutate(o=>delete o.design.colors)}>
            ${l("Eigene Farben zur\xFCcksetzen")}
          </button></p>`:y}
      <details>
        <summary>${l("Eigenes CSS")}</summary>
        ${this.form(n?me.filter(o=>o.key==="design.css"):na.filter(o=>o.key==="design.css"),a,s)}
      </details>`}renderPresets(){let t=this.draft,n=t.design.presets??[],a=()=>Dt(structuredClone(t.design)),s=d=>this.mutate(c=>{let u=Object.fromEntries(Object.entries(c.design).filter(([f])=>Ct.includes(f)));c.design={...structuredClone(Dt(d)),...u}}),r=()=>ne({ambiframe_style:a()},{lineWidth:120}),o=d=>{try{let c=te(d),u=c?.ambiframe_style??c?.design??c;if(!u||typeof u!="object"||Array.isArray(u))throw new Error(l("kein Stil gefunden"));s(u),this.importText=null,this.showNote({kind:"ok",text:l("Stil \xFCbernommen \u2013 mit \u201ESpeichern\u201C dauerhaft machen.")})}catch(c){this.showNote({kind:"error",text:l("Import fehlgeschlagen: {error}",{error:String(c?.message??c)})})}};return p`${n.length?p`<div class="presets">
            ${n.map((d,c)=>p`<div class="preset">
                <span>${d.name}</span>
                <button class="small ghost" @click=${()=>s(d.design)}>${l("Anwenden")}</button>
                <button class="icon" title=${l("L\xF6schen")} @click=${()=>this.mutate(u=>u.design.presets.splice(c,1))}>${A("close")}</button>
              </div>`)}
          </div>`:p`<p class="muted">${l("Noch keine eigenen Stile \u2013 stelle Stil, Farben und Schriften ein und speichere sie hier.")}</p>`}
      <div class="preset-new">
        <input placeholder=${l("Name, z. B. Herbst")} .value=${this.presetName} @input=${d=>this.presetName=d.target.value} />
        <button
          class="small"
          ?disabled=${!this.presetName.trim()}
          @click=${()=>{let d=this.presetName.trim();this.mutate(c=>{let u=c.design.presets??=[],f=u.find(h=>h.name===d);f?f.design=a():u.push({name:d,design:a()})}),this.presetName=""}}
        >
          ${l("Aktuellen Stil speichern")}
        </button>
      </div>
      <p>
        <button
          class="small ghost"
          @click=${async()=>{let d=r();try{await navigator.clipboard.writeText(d),this.showNote({kind:"ok",text:l("Stil als YAML in die Zwischenablage kopiert.")})}catch{this.importText=d,this.showNote({kind:"ok",text:l("Stil unten als YAML \u2013 zum Kopieren markieren.")})}}}
        >
          ${l("Exportieren")}
        </button>
        <button class="small ghost" @click=${()=>qe("ambiframe-stil.yaml",r())}>${l("Als Datei speichern")}</button>
        <button class="small ghost" @click=${()=>this.importText=this.importText===null?"":null}>${l("Importieren \u2026")}</button>
        <button class="small ghost" @click=${async()=>{let d=await Ne();d!==null&&o(d)}}>${l("Datei laden \u2026")}</button>
      </p>
      ${this.importText!==null?p`<textarea
              class="code"
              rows="8"
              placeholder="ambiframe_style: …"
              .value=${this.importText}
              @input=${d=>this.importText=d.target.value}
            ></textarea>
            <p>
              <button
                class="small"
                @click=${()=>o(this.importText??"")}
              >
                ${l("\xDCbernehmen")}
              </button>
            </p>`:y}`}renderYaml(){return!this.yaml&&this.draft&&(this.yaml=it(this.draft)),p`<textarea class="code yaml" spellcheck="false" .value=${this.yaml} @input=${t=>this.yaml=t.target.value}></textarea>
      <p class="actions">
        <button
          class="small"
          @click=${()=>{try{let t=te(this.yaml);if(!t||typeof t!="object"||!Array.isArray(t.displays))throw new Error(l("keine Ambiframe-Konfiguration"));this.mutate(n=>Object.assign(n,t)),this.showNote({kind:"ok",text:l("\xDCbernommen \u2013 mit \u201ESpeichern\u201C dauerhaft machen.")})}catch(t){this.showNote({kind:"error",text:l("YAML ist nicht lesbar: {error}",{error:t.message})})}}}
        >
          ${l("In den Editor \xFCbernehmen")}
        </button>
        <button class="small ghost" @click=${()=>this.yaml=it(this.draft)}>${l("Neu laden")}</button>
        <button
          class="small ghost"
          @click=${async()=>{let t=await this.hass?.callWS({type:"ambiframe/config/default"});t&&(this.yaml=it(t))}}
        >
          ${l("Startkonfiguration anzeigen")}
        </button>
        <button
          class="small ghost"
          title=${l("Die Fassung vor dem letzten Speichern in den Editor holen (danach \u201ESpeichern\u201C)")}
          @click=${async()=>{let t=await this.hass?.callWS({type:"ambiframe/config/previous"}).catch(()=>null);if(!t){this.showNote({kind:"error",text:l("Es gibt noch keine vorherige Fassung.")});return}this.yaml=it(t),this.showNote({kind:"ok",text:l("Vorherige Fassung geladen \u2013 mit \u201EIn den Editor \xFCbernehmen\u201C und \u201ESpeichern\u201C wiederherstellen.")})}}
        >
          ${l("Vorherige Fassung laden")}
        </button>
      </p>`}async generateSummary(){this.summaryNote=l("Gemini schreibt \u2026");try{let t=await this.hass.callWS({type:"ambiframe/summary/generate"});this.summaryNote=`Fertig: \u201E${t.headline}\u201C`}catch(t){this.summaryNote=t.message??l("Fehlgeschlagen")}}themeGroup([t,n],a){return p`<span class="glabel">${l(t)}</span>
      <div class="themes">
        ${n.map(s=>ot.find(r=>r.id===s)).map(s=>{let r=s.id==="saisonal"?ot.find(d=>d.id===Kn(new Date))??s:s,o=r.dark;return p`<button
            class="theme ${a===s.id?"on":""}"
            style="--bg:${o.bg};--ink:${o.ink};--acc:${o.accent};--font:${r.shared.display};--af-bg:${o.bg};--af-ink:${o.ink};--af-accent:${o.accent};--art:${o["bg-art"]??"none"};--bs:${r.shared["bg-size"]??"auto"};--card:${o.card??"transparent"};--cb:${o["card-border"]??"1px solid transparent"};--cr:${r.shared["card-radius"]??"8px"}"
            @mouseenter=${()=>this.hoverTheme=s.id}
            @focus=${()=>this.hoverTheme=s.id}
            @click=${()=>{this.hoverTheme="",this.setTop("theme",s.id)}}
          >
            <span class="sample"><span class="clock">12<i>:</i>34</span><span class="tile"></span></span>
            <b>${l(s.name)}</b>
          </button>`})}
      </div>`}renderLaufband(){let t=this.draft,n=s=>this.mutate(r=>r.design=s.design),a=t.design.home_ticker??[];return p`
      <h3>${l("Laufband f\xFCr Zuhause")}</h3>
      <p class="muted">${l("Ein Band am unteren Rand \xFCber allen Seiten \u2013 es erscheint nur, solange eine Zeile zutrifft: Fenster offen, Waschmaschine fertig, Akku leer.")}</p>
      <p class="hint">${l("{on} von {n} Zeilen sind an. Jede Zeile l\xE4sst sich abschalten, \xE4ndern oder auf einzelne Displays beschr\xE4nken.",{on:a.filter(s=>s.enabled!==!1).length,n:a.length})}</p>
      ${this.form(An,t,n)}
      <h3>${l("Nachrichten-Laufband")}</h3>
      ${this.form(_n,t,n)}
    `}renderMomente(){let t=this.draft,n=this.all?void 0:this.display,a=s=>!n||n.events==="all"||n.events.includes(s.id);return p`
      <p class="muted">
        ${this.all?l("Momente gelten f\xFCr alle Displays. Auf der Seite eines Displays schaltest du einzelne f\xFCr dieses Display ab."):l("Momente gelten f\xFCr alle Displays \u2013 hier legst du fest, welche dieses Display zeigt.")}
      </p>
      <div class="moments">
        ${t.events.map(s=>{let r=this.openEvent===s.id,o=t.displays.filter(d=>d.events==="all"||d.events.includes(s.id)).map(d=>d.name);return p`<article class="moment ${a(s)&&s.enabled!==!1?"":"off"}">
            <div class="sentence">
              ${n?p`<label class="switch" title=${l("Auf diesem Display")}
                    ><input type="checkbox" .checked=${a(s)} @change=${d=>this.toggleEvent(s.id,d.target.checked)} /><span></span
                  ></label>`:p`<label class="switch" title=${l("Aktiv")}
                    ><input
                      type="checkbox"
                      .checked=${s.enabled!==!1}
                      @change=${d=>this.mutate(c=>c.events.find(u=>u.id===s.id).enabled=d.target.checked)}
                    /><span></span
                  ></label>`}
              <div>
                <b>${s.name||s.title||s.id}</b>
                <span class="muted">${this.sentence(s)}</span>
                ${Na(s)?p`<span class="missing">${s.kind==="media"?l("Player fehlt \u2013 bitte unter \u201EAnpassen\u201C w\xE4hlen"):l("Ausl\xF6ser fehlt \u2013 bitte unter \u201EAnpassen\u201C w\xE4hlen")}</span>`:y}
                ${this.all?p`<span class="muted small">${l("Auf: {list}",{list:o.join(", ")||l("keinem Display")})}</span>`:y}
              </div>
              <span class="btns">
                <button class="small" @click=${()=>this.testMoment(s.id)}>${A("play")}${l("Testen")}</button>
                <button class="small ghost" @click=${()=>this.toggleEventEditor(s,r)}>${r?l("Fertig"):l("Anpassen")}</button>
                <button class="small ghost" title=${l("Als Datei speichern \u2013 zum Teilen oder f\xFCr die Galerie")} @click=${()=>qe(`ambiframe-moment-${s.id}.yaml`,it({ambiframe_moment:s}))}>${T("mdi:share-variant-outline")}</button>
                <button
                  class="small ghost danger"
                  title=${l("L\xF6schen")}
                  @click=${()=>{this.showNote({kind:"ok",text:l("Moment \u201E{name}\u201C gel\xF6scht \u2013 mit \u21B6 zur\xFCckholen.",{name:s.name||s.title||s.id})}),this.mutate(d=>{d.events=d.events.filter(c=>c.id!==s.id);for(let c of d.displays)Array.isArray(c.events)&&(c.events=c.events.filter(u=>u!==s.id))})}}
                >
                  ${A("close")}
                </button>
              </span>
            </div>
            ${r?this.renderEventEditor(s):y}
          </article>`})}
      </div>
      <h3>${l("Neuer Moment")}</h3>
      <div class="grid3">
        ${vo.map(s=>p`<button class="choice small" @click=${()=>this.addMoment(s)}>
            <span class="ic">${A(s.icon)}</span><b>${l(s.name)}</b>
          </button>`)}
      </div>
      <af-sound-library
        .hass=${this.hass}
        .sounds=${t.sounds??[]}
        @sounds-changed=${s=>this.mutate(r=>{r.sounds=s.detail.sounds})}
      ></af-sound-library>
    `}toggleEventEditor(t,n){this.openEvent=n?"":t.id,this.momentTab="wann"}renderEventEditor(t){let n=this.draft,a=k=>this.mutate(I=>I.events[I.events.findIndex(B=>B.id===t.id)]=k),s=Ve(n),r=s.filter(k=>["name","enabled","kind"].includes(k.key)),o=k=>!k.when||k.when(t),d=new Set(Bt.flatMap(k=>k.keys)),c=s.filter(k=>!r.includes(k)&&!d.has(k.key)&&o(k)),u=(k,I)=>B=>{let Q=k.find(de=>de.id===B);this.mutate(de=>{let Mn=de.events.findIndex(Ht=>Ht.id===t.id);de.events[Mn]={...ka(de.events[Mn],Q,I),enabled:!0},t.kind==="media"&&(de.design.home_ticker=de.design.home_ticker?.filter(Ht=>Ht.kind!=="music"))})},f=t.kind==="media"&&t.enabled===!1&&!!n.design.home_ticker?.some(k=>k.kind==="music"&&k.enabled!==!1),h=p`<button
      class="mood ${f?"on":""}"
      aria-pressed=${f?"true":"false"}
      @click=${()=>this.mutate(k=>{k.events.find(B=>B.id===t.id).enabled=!1;let I=k.design.home_ticker??[];I.some(B=>B.kind==="music")||(k.design.home_ticker=[...I,{kind:"music",entities:t.entities}])})}
    >
      <b>${l("Im Laufband")}</b><small>${l("Nur eine Zeile unten im Laufband f\xFCr Zuhause, mit kleinem Cover")}</small>
    </button>`,m=this.momentTab,g=k=>{if(k==="rest")return c.length?p`<h4>${l("Weitere")}</h4>${this.form(c,t,a)}`:y;let I=Bt.find(Q=>Q.id===k),B=s.filter(Q=>I.keys.includes(Q.key)&&o(Q)&&Q.key!=="mini_full");return B.length?p`<h4>${l(I.title)}</h4>${this.form(B,t,a)}`:y},b=Kt.findIndex(([k])=>k===m),v=Kt[b+1];return p`<div class="event-editor">
      <nav class="mtabs" role="tablist">
        ${Kt.map(([k,I],B)=>p`<button role="tab" aria-selected=${m===k?"true":"false"} class=${m===k?"on":""} @click=${()=>this.setMomentTab(k)}>
            <span class="n">${B+1}</span>${l(I)}
          </button>`)}
      </nav>
      ${m==="wann"?p`${this.form(r,t,a)}${g("trigger")}${g("limits")}`:y}
      ${m==="was"?p`${this.renderEventMoods(t,u,f,h)}${g("look")}`:y}
      ${m==="wie"?p`${g("time")}${g("sound")}${g("rest")}`:y}
      <div class="mfoot">
        ${v?p`<button class="primary small" @click=${()=>this.setMomentTab(v[0])}>${l("Weiter")}: ${l(v[1])}</button>`:p`<button class="primary small" @click=${()=>this.toggleEventEditor(t,!0)}>${l("Fertig")}</button>`}
        <button class="small" @click=${()=>this.testMoment(t.id)}>${A("play")}${l("Testen")}</button>
      </div>
    </div>`}setMomentTab(t){this.momentTab=t,this.requestUpdate()}renderEventMoods(t,n,a,s){return p`
      ${t.kind==="live"?p`<h4>${l("Wie soll die Kamera erscheinen?")}</h4>${this.moods(Rt,zn(t,Rt,Cn),n(Rt,Cn))}`:t.kind==="media"?p`<h4>${l("Wie soll die Musik erscheinen?")}</h4>${this.moods(Wt,a?"ticker":zn(t,Wt,Dn),n(Wt,Dn),s)}
              ${t.style==="mini"&&!a?p`<label class="mood-extra"
                    ><input
                      type="checkbox"
                      .checked=${!!t.mini_full}
                      @change=${r=>this.mutate(o=>{let d=o.events.find(c=>c.id===t.id);r.target.checked?d.mini_full=!0:delete d.mini_full})}
                    /><span>${l("Zus\xE4tzlich Vollbild beim Liedwechsel")}<small>${l("Bei jedem neuen Lied kurz das Cover \xFCber den ganzen Bildschirm, danach wieder die gew\xE4hlte Form")}</small></span></label
                  >`:y}`:y}
    `}stateText(t,n){let a=t?this.hass?.states[t]:void 0;try{return a&&this.hass?.formatEntityState?.(a,n)||n}catch{return n}}sentence(t){let a=(d=>d?this.hass?.states[d]?.attributes.friendly_name??d:"\u2026")(t.entity),s=t.kind==="media"?l("Wenn Musik l\xE4uft"):t.to==="*"?l("Wenn {name} sich meldet",{name:a}):(t.to??"on")==="on"?l("Wenn {name} anspringt",{name:a}):t.to==="off"?l("Wenn {name} ausgeht",{name:a}):l("Wenn {name} \u201E{state}\u201C meldet",{name:a,state:this.stateText(t.entity,t.to)}),r=t.kind==="control"?l($o[t.action??"next"],{page:this.draft?.pages.find(d=>d.id===t.page)?.name??"\u2026"}):l(xo[t.kind]??t.kind),o=l("dann {what}",{what:r});return`${s}, ${o}${t.sound?l(" mit Ton"):""}`}toggleEvent(t,n){let a=this.draft.events.map(s=>s.id);this.mutateDisplay(s=>{let r=s.events==="all"?a:[...s.events],o=n?[...new Set([...r,t])]:r.filter(d=>d!==t);s.events=o.length===a.length?"all":o})}testMoment(t){this.renderRoot.querySelector(".preview af-display")?.testEvent(t)}addMoment(t){let n=O(t.id,this.draft.events.map(r=>r.id)),a=wo(this.hass,t.id),s={id:n,name:l(t.name),enabled:!0,title:"",...structuredClone(t.event)};for(let[r,o]of Object.entries(a))o!==void 0&&!(Array.isArray(o)&&!o.length)&&(s[r]=o);this.mutate(r=>r.events.push(s)),this.openEvent=n,this.momentTab="wann"}renderTechnik(){let t=this.draft;if(this.all)return p`
        <details open><summary>${l("Fotos")}</summary>${this.form(Tn,t,a=>this.mutate(s=>s.photos=a.photos))}</details>
        <details>
          <summary>${l("KI-Zusammenfassung")}</summary>
          ${this.form(En,t,a=>this.mutate(s=>s.summary=a.summary))}
          ${t.summary?.enabled?p`<p><button class="small ghost" @click=${()=>{this.generateSummary()}}>${l("Jetzt erstellen")}</button> <span class="muted">${this.summaryNote}</span></p>`:y}
        </details>
        ${this.advanced?p`<details><summary>${l("F\xFCr Fortgeschrittene: YAML")}</summary>${this.renderYaml()}</details>`:y}
      `;let n=this.display;return p`
      <p class="muted">${l("Einmal einrichten und vergessen: Bedienung, Neustart, Ton und Videostream.")}</p>
      <details open><summary>${l("Display")}</summary>${this.form(he(t).filter(a=>!Aa.has(a.key)&&!a.key.startsWith("night.")),n,a=>this.replaceDisplay(a))}</details>
      <details><summary>${l("T\xF6ne")}</summary>${this.form(Sn,n,a=>this.replaceDisplay(a))}</details>
      <details><summary>${l("Videostream")}</summary>${this.form($n,n,a=>this.replaceDisplay(a))}</details>
    `}replaceDisplay(t){this.mutate(n=>{let a=n.displays.findIndex(s=>s.id===this.displayId);a>=0&&(n.displays[a]=t)})}form(t,n,a,s){let r=`form-${t.map(o=>o.key).join(",")}`;return p`<af-form
      .hass=${this.hass}
      .inherit=${s}
      .advanced=${this.advanced}
      .highlight=${this.findKey}
      .fields=${t}
      .value=${n}
      @value-changed=${o=>{o.target!==o.currentTarget||!o.detail?.value||typeof o.detail.value!="object"||(this.formKey=r,a(o.detail.value),this.formKey="")}}
      ></af-form>`}renderDisplay(){let t=this.display;if(!this.all&&!t)return y;let n=this.all?Ea:this.wizard?ho:Sa,a=!this.all&&!this.wizard&&this.step==="technik"?"ort":this.step,s=Math.max(0,n.findIndex(([o])=>o===a)),r=a==="ort"&&t?p`${this.renderOrt(t)}${this.wizard?y:p`<h3>${l("Technik")}</h3>${this.renderTechnik()}`}`:a==="inhalte"?this.all?this.renderLibrary():this.renderInhalte(t):a==="aussehen"?this.renderAussehen():a==="momente"?this.renderMomente():a==="laufband"?this.renderLaufband():this.renderTechnik();return p`<div class="workspace ${this.previewHidden?"nopreview":""}">
      <nav class="tabs" role="tablist" aria-label=${this.all?l("Alle Displays"):t.name}>
        ${n.map(([o,d,c],u)=>p`<button
            role="tab"
            aria-selected=${a===o?"true":"false"}
            class="tab ${a===o?"on":""} ${this.wizard&&u<s?"done":""}"
            title=${l(c)}
            @click=${()=>{this.step=o,this.pageIdx=0,this.renderRoot.querySelector(".content")?.scrollTo({top:0})}}
          >
            ${this.wizard?p`<span class="n">${u+1}</span>`:T(mo[o])}<span>${l(d)}</span>
          </button>`)}
        <button class="tab prevtoggle" aria-pressed=${this.previewHidden?"false":"true"} title=${l("Vorschau ein- oder ausblenden")} @click=${()=>this.togglePreview()}>
          ${T(this.previewHidden?"mdi:eye-off-outline":"mdi:eye-outline")}
        </button>
      </nav>
      ${this.previewHidden?y:this.renderPreview()}
      <main class="content">
        <p class="lead">${l(n[s][2])}</p>
        ${r}
        ${this.wizard?p`<footer class="wiz">
              <button class="ghost" ?disabled=${s===0} @click=${()=>this.step=n[s-1][0]}>${l("Zur\xFCck")}</button>
              ${s<n.length-1?p`<button class="primary" @click=${()=>this.step=n[s+1][0]}>${l("Weiter")}</button>`:p`<button
                    class="primary"
                    @click=${async()=>{await this.save(),this.wizard=!1}}
                  >
                    ${l("Fertig \u2013 speichern")}
                  </button>`}
            </footer>`:y}
      </main>
    </div>`}togglePreview(){this.previewHidden=!this.previewHidden;try{localStorage.setItem("ambiframe-studio-nopreview",this.previewHidden?"1":"0")}catch{}this.requestUpdate()}async checkPhotos(){let t=this.hass,n=this.draft?.photos;if(!t||!n)return;let a=null,s=null;if(n.folder)try{a=((await t.callWS({type:"media_source/browse_media",media_content_id:n.folder})).children??[]).filter(o=>o.media_class==="image"||/\.(jpe?g|png|webp|avif)$/i.test(o.title)).length}catch{a=0}if(n.icloud)try{s=(await t.callWS({type:"ambiframe/photos/icloud",url:n.icloud})).length}catch{s=0}this.photoHealth={folder:a,icloud:s}}goTo(t){if(t){if(t.tab==="seiten"&&t.pageId)return this.openPage(t.pageId);if(t.tab==="ereignisse"){this.openDisplay(ee),this.step="momente",this.openEvent=t.eventId??"";return}if(t.tab==="wiedergabe"){this.openDisplay(t.displayId??this.draft?.displays[0]?.id??ee),this.step="inhalte";return}this.openDisplay(ee),this.step="technik"}}renderHealth(){let t=Nn(this.draft,this.hass,this.status,this.photoHealth,"2026-12-15T07:13:20.881Z"),n=t.filter(r=>r.level==="error").length,a=t.filter(r=>r.level==="warn").length,s=n||a?[n?n===1?l("1 Fehler"):l("{n} Fehler",{n}):"",a?a===1?l("1 Hinweis"):l("{n} Hinweise",{n:a}):""].filter(Boolean).join(" \xB7 "):l("Alles gut");return p`<button
      class="ghost health ${n?"bad":a?"warn":"ok"} ${this.view==="status"?"on":""}"
      title=${l("Zustand aller Displays und Ger\xE4te: Akku, Speicher, Fehler, Selbstheilung")}
      aria-label=${`${l("Zustand")}: ${s}`}
      @click=${()=>{this.view=this.view==="status"?"overview":"status",this.view==="status"&&(this.loadStatus(),this.checkPhotos())}}
    >
      <span class="dot"></span><span class="hl">${s}</span>
    </button>`}renderWizard(){let t=this.draft;return!t||t.setup_complete!==!1||this.wizardSkipped?y:p`<af-wizard
      .hass=${this.hass}
      .config=${t}
      mode="first"
      @wizard-done=${n=>{this.mutate(a=>Object.assign(a,n.detail.config)),this.wizardSkipped=!0,this.save().then(()=>this.openDisplay(n.detail.displayId))}}
      @wizard-close=${()=>{this.wizardSkipped=!0,this.mutate(n=>n.setup_complete=!0),this.save()}}
    ></af-wizard>`}renderPageView(){let t=this.backView==="display"?this.all?l("Alle Displays"):this.display?.name??l("Zur\xFCck"):l("\xDCbersicht");return p`<div class="pageview">
      <div class="pagehead">
        <button class="back" @click=${()=>this.view=this.backView}>${A("back")} ${t}</button>
        <span class="muted">${l("Seiten gestalten \u2013 Widgets anordnen und einstellen")}</span>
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
    </div>`}setAdvanced(t){this.advanced=t;try{localStorage.setItem(za,t?"1":"0")}catch{}}render(){if(!this.draft)return p`<div class="loading">${l("L\xE4dt \u2026")}</div>`;let t=this.view==="display"||this.view==="page"&&this.backView==="display";return p`<div class="app">
      <div class="bar">
        <ha-menu-button .hass=${this.hass} .narrow=${this.narrow}></ha-menu-button>
        <button class="brand" title=${l("\xDCbersicht")} @click=${()=>this.view="overview"}>${Ce(22)}<b>Ambiframe</b></button>
        <select
          class="switcher"
          aria-label=${l("Display w\xE4hlen")}
          @change=${n=>{let a=n.target.value;a===""?this.view="overview":this.openDisplay(a)}}
        >
          <option value="" ?selected=${!t}>${l("\xDCbersicht")}</option>
          <option value=${ee} ?selected=${t&&this.all}>${l("Alle Displays")}</option>
          ${this.draft.displays.map(n=>p`<option value=${n.id} ?selected=${t&&!this.all&&n.id===this.displayId}>${n.name}</option>`)}
        </select>
        <span class="spacer"></span>
        ${this.newVersion?p`<button
              class="ghost"
              title=${l("Ambiframe wurde aktualisiert.")}
              @click=${async()=>{this.dirty&&await this.save(),this.dirty||await this.reloadFresh()}}
            >
              ${this.dirty?l("Speichern und neue Fassung laden"):l("Neue Fassung laden")}
            </button>`:y}
        ${this.renderHealth()}
        ${this.view==="display"?p`<button class="icon hist" title=${l("Einstellung suchen (\u2318K)")} aria-label=${l("Einstellung suchen (\u2318K)")} @click=${()=>this.openSearch()}>${T("mdi:magnify")}</button>`:y}
        <button class="icon hist" title=${l("R\xFCckg\xE4ngig (\u2318Z)")} aria-label=${l("R\xFCckg\xE4ngig (\u2318Z)")} ?disabled=${!this.canUndo} @click=${()=>this.undo()}>${A("undo")}</button>
        <button class="icon hist redo" title=${l("Wiederholen (\u21E7\u2318Z)")} aria-label=${l("Wiederholen (\u21E7\u2318Z)")} ?disabled=${!this.canRedo} @click=${()=>this.redo()}>${A("redo")}</button>
        <span class="rel">
          <button class="icon hist" aria-haspopup="menu" aria-expanded=${this.moreOpen?"true":"false"} title=${l("Mehr")} aria-label=${l("Mehr")} @click=${()=>this.moreOpen=!this.moreOpen}>${T("mdi:dots-vertical")}</button>
          ${this.moreOpen?p`<div class="menu" role="menu" @click=${()=>this.moreOpen=!1}>
                <button role="menuitem" @click=${()=>this.view="gallery"}>${T("mdi:image-multiple-outline")}<span>${l("Galerie")}</span><small>${l("Seiten, Stile und Momente teilen und \xFCbernehmen")}</small></button>
                <button role="menuitem" @click=${()=>this.view="status"}>${T("mdi:heart-pulse")}<span>${l("Zustand")}</span><small>${l("Ger\xE4te, Akku, Fehler, Selbstheilung")}</small></button>
                <button role="menuitemcheckbox" aria-checked=${this.advanced?"true":"false"} @click=${()=>this.setAdvanced(!this.advanced)}>
                  ${T(this.advanced?"mdi:checkbox-marked-outline":"mdi:checkbox-blank-outline")}<span>${l("Erweitert")}</span><small>${l("Eigene Bedingungen, Farben, CSS und YAML")}</small>
                </button>
                ${this.dirty?p`<button role="menuitem" class="danger" @click=${()=>this.load()}>${T("mdi:undo-variant")}<span>${l("Verwerfen")}</span><small>${l("Alle ungespeicherten \xC4nderungen zur\xFCcknehmen")}</small></button>`:y}
              </div>`:y}
        </span>
        ${this.dirty||this.saving?p`<button class="primary save" ?disabled=${this.saving} @click=${()=>this.save()}>${this.saving?l("Speichert \u2026"):l("Speichern")}</button>`:p`<span class="saved" role="status">${A("check")}<span class="hl">${l("Gespeichert")}</span></span>`}
      </div>
      ${this.note?p`<div class="note ${this.note.kind}" role="status" @click=${()=>this.note=null}>${this.note.text}</div>`:y}
      ${this.searchOpen?this.renderSearchOverlay():y}
      ${this.view==="overview"?this.renderOverview():this.view==="page"?this.renderPageView():this.view==="gallery"?p`<af-gallery-view @import=${n=>{this.importShared(n.detail.text,n.detail.name)}}></af-gallery-view>`:this.view==="status"?p`<af-status-view
                .config=${this.draft}
                .status=${this.status}
                .issues=${Nn(this.draft,this.hass,this.status,this.photoHealth,"2026-12-15T07:13:20.881Z")}
                .version=${"2026-12-15T07:13:20.881Z"}
                @go=${n=>this.goTo(n.detail)}
              ></af-status-view>`:this.renderDisplay()}
      ${this.renderWizard()}
    </div>`}};st.properties={hass:{attribute:!1},draft:{state:!0},newVersion:{state:!0},view:{state:!0},displayId:{state:!0},step:{state:!0},wizard:{state:!0},pageIdx:{state:!0},previewMode:{state:!0},previewWeather:{state:!0},hoverTheme:{state:!0},themeFilter:{state:!0},openEvent:{state:!0},dirty:{state:!0},saving:{state:!0},status:{state:!0},advanced:{state:!0},narrow:{attribute:!1},editPage:{state:!0},note:{state:!0},moreOpen:{state:!0},searchOpen:{state:!0},photoHealth:{state:!0},yaml:{state:!0},importText:{state:!0},presetName:{state:!0},condOpen:{state:!0},summaryNote:{state:!0},canUndo:{state:!0},canRedo:{state:!0}},st.styles=C`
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
      margin: 0;
      font-size: 20px;
    }
    h3 {
      margin: 24px 0 8px;
      font-size: 15px;
    }
    .muted {
      color: var(--s-mute);
      font-size: 13px;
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
    select:focus-visible {
      outline: 2px solid var(--s-acc);
      outline-offset: 2px;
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
      font-size: 13px;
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
      font-size: 13px;
    }
    .field {
      display: grid;
      gap: 8px;
      font-size: 13px;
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
    .allcard h3 {
      margin: 0 0 4px;
    }
    .cards {
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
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
    .meta h3 {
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
      font-size: 13px;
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
      grid-template-areas: "preview tabs" "preview content";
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
      gap: 4px;
      padding: 8px 16px 0;
      border-bottom: 1px solid var(--s-line);
      overflow-x: auto;
      scrollbar-width: none;
      background: var(--s-bg);
    }
    .tabs::-webkit-scrollbar {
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
      bottom: -1px;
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
      font-size: 13px;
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
      font-size: 11px;
      border: 1px solid var(--s-line);
    }
    .mtabs button.on .n {
      background: var(--s-acc);
      border-color: var(--s-acc);
      color: var(--s-on-acc);
    }
    .event-editor h4 {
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
    h3.sub {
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
    .content > .lead {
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
      padding: 0;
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
      font-size: 13px;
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
      grid-template-columns: 28px minmax(0, 1fr) auto 70px auto;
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
      font-size: 13px;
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
      font-size: 13px;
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
      display: flex;
      flex-wrap: wrap;
      gap: 4px;
      margin-top: 4px;
    }
    .types i {
      font-style: normal;
      font-size: 12px;
      color: var(--s-mute);
      border: 1px solid var(--s-line);
      border-radius: 6px;
      padding: 1px 8px;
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
      grid-template-columns: repeat(auto-fill, minmax(118px, 1fr));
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
    .theme .sample {
      position: relative;
      height: 76px;
      /* Hintergrund-Motiv des Stils – daran erkennt man ihn eher als an der Farbe */
      background: var(--art) var(--bg);
      background-size: var(--bs);
      color: var(--ink);
      display: grid;
      place-items: center;
    }
    .theme .clock {
      font-family: var(--font);
      font-size: 26px;
    }
    .theme .clock i {
      font-style: normal;
      color: var(--acc);
    }
    /* Mini-Kachel in der Form des Stils (Fläche, Rahmen, Ecken) mit Akzentstrich */
    .theme .tile {
      position: absolute;
      right: 8px;
      bottom: 8px;
      width: 28px;
      height: 18px;
      background: var(--card);
      border: var(--cb);
      border-radius: min(var(--cr), 6px);
      box-shadow: inset 0 -3px 0 -1px var(--acc);
    }
    .theme b {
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
      font-size: 13px;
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
      font-size: 13px;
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
    }
    .switch input {
      display: none;
    }
    .switch span {
      display: block;
      width: 38px;
      height: 22px;
      border-radius: 11px;
      background: color-mix(in srgb, var(--s-ink) 18%, transparent);
      position: relative;
      cursor: pointer;
    }
    .switch span::after {
      content: "";
      position: absolute;
      top: 3px;
      left: 3px;
      width: 16px;
      height: 16px;
      border-radius: 50%;
      background: #fff;
      transition: transform 0.2s;
    }
    /* „an“ ist ein Zustand, keine Auswahl – neutral, damit Bernstein für Auswahl und Hauptaktion bleibt */
    .switch input:checked + span {
      background: color-mix(in srgb, var(--s-ink) 78%, transparent);
    }
    .switch input:checked + span::after {
      background: var(--s-bg);
    }
    .switch input:checked + span::after {
      transform: translateX(16px);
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
    details.more-themes > summary {
      cursor: pointer;
      margin: 18px 0 4px;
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
      font-size: 13px;
      line-height: 1.35;
      display: -webkit-box;
      -webkit-line-clamp: 2;
      -webkit-box-orient: vertical;
      overflow: hidden;
    }
    details.fold > summary span:empty {
      display: none;
    }
    .fold-body {
      padding: 0 16px 12px;
    }
    .event-editor h4 {
      margin: 16px 0 0;
      font-size: 14px;
    }
    .wiz {
      position: sticky;
      bottom: 0;
      display: flex;
      justify-content: space-between;
      padding: 16px 0 0;
      margin-top: 24px;
      background: linear-gradient(transparent, var(--s-bg) 30%);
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
      font-size: 11px;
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
    .pager {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 8px;
      font-size: 13px;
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
      .bar .redo {
        display: none;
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
        padding: 8px 2px 10px;
        font-size: 11px;
        min-width: 0;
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
      .preview {
        position: sticky;
        top: 45px;
        z-index: 5;
        border-right: 0;
        border-bottom: 1px solid var(--s-line);
        background: var(--s-bg);
        padding: 8px 12px;
        gap: 6px;
      }
      .preview .screen {
        height: min(26vh, 230px);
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
      .playlist li .dur {
        width: 70px;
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
    /* Hinweis oben (gespeichert, kopiert, Fehler) */
    /* Meldung unten in der Mitte – verdeckt keine Knöpfe, auch am Handy */
    .note {
      position: fixed;
      z-index: 35;
      left: 50%;
      bottom: max(20px, env(safe-area-inset-bottom));
      transform: translateX(-50%);
      width: max-content;
      max-width: min(560px, calc(100vw - 24px));
      font-size: 14px;
      padding: 12px 18px;
      border-radius: 14px;
      cursor: pointer;
      background: var(--s-card);
      border: 1px solid var(--s-line);
      box-shadow: 0 14px 40px rgba(0, 0, 0, 0.35);
      animation: note-in 0.2s ease-out;
    }
    @keyframes note-in {
      from {
        opacity: 0;
        transform: translate(-50%, 8px);
      }
    }
    .note.ok {
      border-left: 4px solid var(--s-ok);
    }
    .note.error {
      border-left: 4px solid var(--s-bad);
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
      font-size: 13px;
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
  `;z("ambiframe-studio",st);export{st as AmbiframeStudio,Pn as RECOMMENDED,bo as dayBands,La as dropIndex,wo as guessTrigger,Na as needsTrigger,Eo as removeDisplay,_o as themeGroups};
