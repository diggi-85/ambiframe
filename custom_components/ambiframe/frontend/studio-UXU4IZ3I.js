import{a as je,b as $o,c as So,d as Ve}from"./chunk-AT3UENAW.js";import{a as Eo}from"./chunk-WAP2KNSR.js";import"./chunk-KRLRHLZH.js";import{A as Me,B as Ft,C as Co,D as Oo,E as xa,F as ct,G as Fo,H as $a,J as Ue,K as Rn,L as No,M as Nt,N as Wn,O as Mo,P as Po,Q as Hn,R as Ro,S as Wo,T as Ho,U as Ko,V as Bo,W as Go,X as jo,a as yi,b as N,d as dt,e as Nn,f as _o,g as Ct,h as Ao,i as To,j as Mn,k as Ot,l as xe,m as zo,n as Pn,o as ki,p as Do,q as me,r as Lo,s as vi,t as Fe,u as Io,v as Z,w as wi,x as wa,y as Ne,z as xi}from"./chunk-IN4XHD32.js";import{h as bo}from"./chunk-LQ6Y6JUO.js";import"./chunk-S4CX77Y3.js";import{a as yo}from"./chunk-PCHVMZLU.js";import"./chunk-SGIVCURI.js";import{b as vo,c as ka,d as va,e as wo}from"./chunk-LUQZ7N5Z.js";import{a as ko}from"./chunk-6QN6V7U7.js";import{o as xo}from"./chunk-QEI23K5W.js";import"./chunk-6XIRLU3M.js";import"./chunk-RIFJURYF.js";import{a as Qr,g as Jr}from"./chunk-NZKHKBJW.js";import"./chunk-3FWW5Z5K.js";import{s as fo}from"./chunk-6RDKWNYR.js";import{a as bi,o as go,p as Fn}from"./chunk-LL75QOF3.js";import{H as ho,J as uo,S as ye,U as On,V as lt,X as mo,g as $,ga as It,h as In,la as fi,m as C,s as ya,v as po}from"./chunk-55Q64Y2L.js";import{a as Dn,e as be,f as Ln,g as a,h as te}from"./chunk-NGFWEYE5.js";import{$ as ot,B as Cn,C as U,F as we,G as to,H as fa,J as io,R as no,S as so,W as Oe,Y as ao,Z as ro,a as Zr,aa as oo,ba as Ge,ca as lo,e as _,f as p,g as H,ga as co,ia as ba,j as g,m as z,n as qr,o as ma,p as Yr,ta as I,u as Xr,v as eo,z as ga}from"./chunk-T2ZRBMVZ.js";import{c as ue}from"./chunk-5BEVYMCJ.js";var M=Symbol("NOT_RESOLVED");function ne(e,n){return{tagName:e,nodeKind:"scalar",implicit:n.implicit??!1,matchByTagPrefix:n.matchByTagPrefix??!1,implicitFirstChars:n.implicitFirstChars??null,resolve:n.resolve,identify:n.identify,represent:n.represent??(t=>String(t)),representTagName:n.representTagName??(()=>e)}}function Wa(e,n){let t=n.finalize===void 0;return{tagName:e,nodeKind:"sequence",implicit:!1,matchByTagPrefix:n.matchByTagPrefix??!1,create:n.create,addItem:n.addItem,finalize:n.finalize??(i=>i),carrierIsResult:t,identify:n.identify,represent:n.represent??(i=>i),representTagName:n.representTagName??(()=>e)}}function Un(e,n){let t=n.finalize===void 0;return{tagName:e,nodeKind:"mapping",implicit:!1,matchByTagPrefix:n.matchByTagPrefix??!1,create:n.create,addPair:n.addPair,has:n.has,keys:n.keys,get:n.get,finalize:n.finalize??(i=>i),carrierIsResult:t,identify:n.identify,represent:n.represent??(i=>i),representTagName:n.representTagName??(()=>e)}}var qc=ne("tag:yaml.org,2002:str",{resolve:e=>e,identify:e=>typeof e=="string"}),Yc=["","~","null","Null","NULL"],Qc=ne("tag:yaml.org,2002:null",{implicit:!0,implicitFirstChars:["","~","n","N"],resolve:e=>Yc.indexOf(e)!==-1?null:M,identify:e=>e===null,represent:()=>"null"}),Jc=ne("tag:yaml.org,2002:null",{implicit:!0,implicitFirstChars:["n"],resolve:(e,n)=>e==="null"||n&&e===""?null:M,identify:e=>e===null,represent:()=>"null"}),Xc=["","~","null","Null","NULL"],ep=ne("tag:yaml.org,2002:null",{implicit:!0,implicitFirstChars:["","~","n","N"],resolve:e=>Xc.indexOf(e)!==-1?null:M,identify:e=>e===null,represent:()=>"null"}),tp=["true","True","TRUE"],ip=["false","False","FALSE"],np=ne("tag:yaml.org,2002:bool",{implicit:!0,implicitFirstChars:["t","T","f","F"],resolve:e=>tp.indexOf(e)!==-1?!0:ip.indexOf(e)!==-1?!1:M,identify:e=>Object.prototype.toString.call(e)==="[object Boolean]",represent:e=>e?"true":"false"}),sp=["true"],ap=["false"],rp=ne("tag:yaml.org,2002:bool",{implicit:!0,implicitFirstChars:["t","f"],resolve:e=>sp.indexOf(e)!==-1?!0:ap.indexOf(e)!==-1?!1:M,identify:e=>Object.prototype.toString.call(e)==="[object Boolean]",represent:e=>e?"true":"false"}),op=["true","True","TRUE","y","Y","yes","Yes","YES","on","On","ON"],lp=["false","False","FALSE","n","N","no","No","NO","off","Off","OFF"],dp=ne("tag:yaml.org,2002:bool",{implicit:!0,implicitFirstChars:["y","Y","n","N","t","T","f","F","o","O"],resolve:e=>op.indexOf(e)!==-1?!0:lp.indexOf(e)!==-1?!1:M,identify:e=>Object.prototype.toString.call(e)==="[object Boolean]",represent:e=>e?"true":"false"}),cp=new RegExp("^(?:0o[0-7]+|0x[0-9a-fA-F]+|[-+]?[0-9]+)$"),pp=new RegExp("^(?:[-+]?0b[0-1]+|[-+]?0o[0-7]+|[-+]?0x[0-9a-fA-F]+|[-+]?[0-9]+)$");function hp(e){let n=e,t=1;return(n[0]==="-"||n[0]==="+")&&(n[0]==="-"&&(t=-1),n=n.slice(1)),n.startsWith("0b")?t*parseInt(n.slice(2),2):n.startsWith("0o")?t*parseInt(n.slice(2),8):n.startsWith("0x")?t*parseInt(n.slice(2),16):t*parseInt(n,10)}function up(e,n){if(n){if(!pp.test(e))return M}else if(!cp.test(e))return M;let t=hp(e);return Number.isFinite(t)?t:M}var ll=ne("tag:yaml.org,2002:int",{implicit:!0,implicitFirstChars:["-","+",..."0123456789"],resolve:up,identify:e=>Number.isInteger(e)&&!Object.is(e,-0)&&e.toString(10).indexOf("e")<0,represent:e=>e.toString(10)}),mp=new RegExp("^-?(?:0|[1-9][0-9]*)$"),gp=new RegExp("^(?:[-+]?0b[0-1]+|[-+]?0o[0-7]+|[-+]?0x[0-9a-fA-F]+|[-+]?[0-9]+)$");function fp(e){let n=e,t=1;return(n[0]==="-"||n[0]==="+")&&(n[0]==="-"&&(t=-1),n=n.slice(1)),n.startsWith("0b")?t*parseInt(n.slice(2),2):n.startsWith("0o")?t*parseInt(n.slice(2),8):n.startsWith("0x")?t*parseInt(n.slice(2),16):t*parseInt(n,10)}function bp(e,n){if(n){if(!gp.test(e))return M}else if(!mp.test(e))return M;let t=fp(e);return Number.isFinite(t)?t:M}var yp=ne("tag:yaml.org,2002:int",{implicit:!0,implicitFirstChars:["-",..."0123456789"],resolve:bp,identify:e=>Number.isInteger(e)&&!Object.is(e,-0)&&e.toString(10).indexOf("e")<0,represent:e=>e.toString(10)}),kp=new RegExp("^(?:[-+]?0b[0-1_]+|[-+]?0[0-7_]+|[-+]?0x[0-9a-fA-F_]+|[-+]?[0-9][0-9_]*(?::[0-5]?[0-9])+|[-+]?(?:0|[1-9][0-9_]*))$");function vp(e){let n=e.replace(/_/g,""),t=1;if((n[0]==="-"||n[0]==="+")&&(n[0]==="-"&&(t=-1),n=n.slice(1)),n.startsWith("0b"))return t*parseInt(n.slice(2),2);if(n.startsWith("0x"))return t*parseInt(n.slice(2),16);if(n.includes(":")){let i=0;for(let s of n.split(":"))i=i*60+Number(s);return t*i}return n!=="0"&&n[0]==="0"?t*parseInt(n,8):t*parseInt(n,10)}function wp(e){if(!kp.test(e))return M;let n=vp(e);return Number.isFinite(n)?n:M}var Da=ne("tag:yaml.org,2002:int",{implicit:!0,implicitFirstChars:["-","+",..."0123456789"],resolve:wp,identify:e=>Number.isInteger(e)&&!Object.is(e,-0)&&e.toString(10).indexOf("e")<0,represent:e=>e.toString(10)}),xp=new RegExp("^(?:[-+]?[0-9]+(?:\\.[0-9]*)?(?:[eE][-+]?[0-9]+)?|[-+]?\\.[0-9]+(?:[eE][-+]?[0-9]+)?|[-+]?\\.(?:inf|Inf|INF)|\\.(?:nan|NaN|NAN))$"),$p=new RegExp("^(?:[-+]?\\.(?:inf|Inf|INF)|\\.(?:nan|NaN|NAN))$");function Sp(e){if(!xp.test(e))return M;let n=e.toLowerCase(),t=n[0]==="-"?-1:1;if("+-".includes(n[0])&&(n=n.slice(1)),n===".inf")return t===1?Number.POSITIVE_INFINITY:Number.NEGATIVE_INFINITY;if(n===".nan")return NaN;let i=t*parseFloat(n);return Number.isFinite(i)||$p.test(e)?i:M}function Ep(e){if(isNaN(e))return".nan";if(e===Number.POSITIVE_INFINITY)return".inf";if(e===Number.NEGATIVE_INFINITY)return"-.inf";if(Object.is(e,-0))return"-0.0";let n=e.toString(10);return/^[-+]?[0-9]+e/.test(n)?n.replace("e",".e"):n}var dl=ne("tag:yaml.org,2002:float",{implicit:!0,implicitFirstChars:["-","+",".",..."0123456789"],resolve:Sp,identify:e=>typeof e=="number"&&(!Number.isInteger(e)||Object.is(e,-0)||e.toString(10).indexOf("e")>=0),represent:Ep}),_p=new RegExp("^-?(?:0|[1-9][0-9]*)(?:\\.[0-9]*)?(?:[eE][-+]?[0-9]+)?$"),Ap=new RegExp("^(?:[-+]?[0-9]+(?:\\.[0-9]*)?(?:[eE][-+]?[0-9]+)?|[-+]?\\.[0-9]+(?:[eE][-+]?[0-9]+)?|[-+]?\\.(?:inf|Inf|INF)|\\.(?:nan|NaN|NAN))$");function Tp(e,n){if(n){if(!Ap.test(e))return M;let i=e.toLowerCase(),s=i[0]==="-"?-1:1;if("+-".includes(i[0])&&(i=i.slice(1)),i===".inf")return s===1?Number.POSITIVE_INFINITY:Number.NEGATIVE_INFINITY;if(i===".nan")return NaN;let r=s*parseFloat(i);return Number.isFinite(r)?r:M}if(!_p.test(e))return M;let t=Number(e);return Number.isFinite(t)?t:M}function zp(e){if(isNaN(e))return".nan";if(e===Number.POSITIVE_INFINITY)return".inf";if(e===Number.NEGATIVE_INFINITY)return"-.inf";if(Object.is(e,-0))return"-0.0";let n=e.toString(10);return/^[-+]?[0-9]+e/.test(n)?n.replace("e",".e"):n}var Dp=ne("tag:yaml.org,2002:float",{implicit:!0,implicitFirstChars:["-",..."0123456789"],resolve:Tp,identify:e=>typeof e=="number"&&(!Number.isInteger(e)||Object.is(e,-0)||e.toString(10).indexOf("e")>=0),represent:zp}),Lp=new RegExp("^(?:[-+]?(?:(?:[0-9][0-9_]*)?\\.[0-9_]*)(?:[eE][-+][0-9]+)?|[-+]?[0-9][0-9_]*(?::[0-5]?[0-9])+\\.[0-9_]*|[-+]?\\.(?:inf|Inf|INF)|\\.(?:nan|NaN|NAN))$"),Ip=new RegExp("^(?:[-+]?\\.(?:inf|Inf|INF)|\\.(?:nan|NaN|NAN))$");function Cp(e){if(!Lp.test(e))return M;let n=e.toLowerCase().replace(/_/g,""),t=n[0]==="-"?-1:1;if("+-".includes(n[0])&&(n=n.slice(1)),n===".inf")return t===1?Number.POSITIVE_INFINITY:Number.NEGATIVE_INFINITY;if(n===".nan")return NaN;let i=0;if(n.includes(":")){for(let s of n.split(":"))i=i*60+Number(s);i*=t}else i=t*parseFloat(n);return Number.isFinite(i)||Ip.test(e)?i:M}function Op(e){if(isNaN(e))return".nan";if(e===Number.POSITIVE_INFINITY)return".inf";if(e===Number.NEGATIVE_INFINITY)return"-.inf";if(Object.is(e,-0))return"-0.0";let n=e.toString(10);return/^[-+]?[0-9]+e/.test(n)?n.replace("e",".e"):n}var La=ne("tag:yaml.org,2002:float",{implicit:!0,implicitFirstChars:["-","+",".",..."0123456789"],resolve:Cp,identify:e=>typeof e=="number"&&(!Number.isInteger(e)||Object.is(e,-0)||e.toString(10).indexOf("e")>=0),represent:Op}),Fp=ne("tag:yaml.org,2002:merge",{implicit:!0,implicitFirstChars:["<"],resolve:(e,n)=>e==="<<"||n&&e===""?"<<":M,identify:()=>!1}),Np=/^[A-Za-z0-9+/]*={0,2}$/;function Mp(e){let n=e.replace(/\s/g,"");if(n.length%4!==0||!Np.test(n))return M;let t=atob(n),i=new Uint8Array(t.length);for(let s=0;s<t.length;s++)i[s]=t.charCodeAt(s);return i}function Pp(e){let n="";for(let t=0;t<e.length;t++)n+=String.fromCharCode(e[t]);return btoa(n)}var Rp=ne("tag:yaml.org,2002:binary",{resolve:Mp,identify:e=>Object.prototype.toString.call(e)==="[object Uint8Array]",represent:Pp}),Wp=new RegExp("^([0-9][0-9][0-9][0-9])-([0-9][0-9])-([0-9][0-9])$"),Hp=new RegExp("^([0-9][0-9][0-9][0-9])-([0-9][0-9]?)-([0-9][0-9]?)(?:[Tt]|[ \\t]+)([0-9][0-9]?):([0-9][0-9]):([0-9][0-9])(?:\\.([0-9]*))?(?:[ \\t]*(Z|([-+])([0-9][0-9]?)(?::([0-9][0-9]))?))?$");function Vo(e,n,t,i=0,s=0,r=0,o=0){let l=new Date(Date.UTC(e,n,t,i,s,r,o));return l.setUTCFullYear(e,n,t),l}function Kp(e){let n=Wp.exec(e);if(n===null&&(n=Hp.exec(e)),n===null)return M;let t=+n[1],i=+n[2]-1,s=+n[3];if(!n[4]){let h=Vo(t,i,s);return h.getUTCFullYear()!==t||h.getUTCMonth()!==i||h.getUTCDate()!==s?M:h}let r=+n[4],o=+n[5],l=+n[6],d=0;if(r>23||o>59||l>59)return M;if(n[7]){let h=n[7].slice(0,3);for(;h.length<3;)h+="0";d=+h}let c=Vo(t,i,s,r,o,l,d);if(c.getUTCFullYear()!==t||c.getUTCMonth()!==i||c.getUTCDate()!==s)return M;if(n[9]){let h=+n[10],u=+(n[11]||0);if(h>23||u>59)return M;let m=(h*60+u)*6e4;c.setTime(c.getTime()-(n[9]==="-"?-m:m))}return c}var Bp=ne("tag:yaml.org,2002:timestamp",{implicit:!0,implicitFirstChars:[..."0123456789"],resolve:Kp,identify:e=>e instanceof Date,represent:e=>e.toISOString()}),Gp=Wa("tag:yaml.org,2002:seq",{create:()=>[],addItem:(e,n)=>{e.push(n)},identify:Array.isArray});function Zn(e){if(e===null||typeof e!="object"||Array.isArray(e))return!1;let n=Object.getPrototypeOf(e);return n===null||n===Object.prototype}function Ia(e,n){let t={};for(let i of n)e[i]!==void 0&&(t[i]=e[i]);return t}var jp=Wa("tag:yaml.org,2002:omap",{create:()=>({list:[],seen:new Set}),addItem:(e,n)=>{let t;if(n instanceof Map){if(n.size!==1)return"cannot resolve an ordered map item";t=n.keys().next().value}else if(Zn(n)){let i=Object.keys(n);if(i.length!==1)return"cannot resolve an ordered map item";t=i[0]}else return"cannot resolve an ordered map item";return e.seen.has(t)?"duplicate key in ordered map":(e.seen.add(t),e.list.push(n),"")},finalize:e=>e.list,identify:()=>!1}),Vp=Wa("tag:yaml.org,2002:pairs",{create:()=>[],addItem:(e,n)=>{if(n instanceof Map)return n.size!==1?"cannot resolve a pairs item":(e.push(n.entries().next().value),"");if(Object.prototype.toString.call(n)!=="[object Object]")return"cannot resolve a pairs item";let t=n,i=Object.keys(t);return i.length!==1?"cannot resolve a pairs item":(e.push([i[0],t[i[0]]]),"")},identify:()=>!1}),Up=Un("tag:yaml.org,2002:map",{create:()=>({}),identify:Zn,represent:e=>{let n=new Map;for(let t of Object.keys(e))n.set(t,e[t]);return n},addPair:(e,n,t)=>{if(n!==null&&typeof n=="object")return"object-based map does not support complex keys";let i=String(n);return i==="__proto__"?Object.defineProperty(e,i,{value:t,enumerable:!0,configurable:!0,writable:!0}):e[i]=t,""},has:(e,n)=>n!==null&&typeof n=="object"?!1:Object.prototype.hasOwnProperty.call(e,String(n)),keys:e=>Object.keys(e),get:(e,n)=>{let t=String(n);return Object.prototype.hasOwnProperty.call(e,t)?e[t]:null}}),Zp=Un("tag:yaml.org,2002:set",{create:()=>new Set,identify:e=>e instanceof Set,represent:e=>{let n=new Map;for(let t of e)n.set(t,null);return n},addPair:(e,n,t)=>t!==null?"cannot resolve a set item":(e.add(n),""),has:(e,n)=>e.has(n),keys:e=>e.keys(),get:()=>null});function qp(){return{scalar:Object.create(null),sequence:Object.create(null),mapping:Object.create(null)}}function Yp(){return{scalar:[],sequence:[],mapping:[]}}function Qp(e){let n=[];for(let t of e){let i=n.length;for(let s=0;s<n.length;s++){let r=n[s];if(r.nodeKind===t.nodeKind&&r.tagName===t.tagName&&r.matchByTagPrefix===t.matchByTagPrefix){i=s;break}}n[i]=t}return n}var qn=class cl{constructor(n){ue(this,"tags");ue(this,"implicitScalarTags");ue(this,"implicitScalarByFirstChar");ue(this,"implicitScalarAnyFirstChar");ue(this,"defaultScalarTag");ue(this,"defaultSequenceTag");ue(this,"defaultMappingTag");ue(this,"exact");ue(this,"prefix");let t=Qp(n),i=[],s=qp(),r=Yp();for(let h of t){if(h.nodeKind==="scalar"&&h.implicit){if(h.matchByTagPrefix)throw new Error("Implicit scalar tags cannot match by tag prefix");i.push(h)}switch(h.nodeKind){case"scalar":h.matchByTagPrefix?r.scalar.push(h):s.scalar[h.tagName]=h;break;case"sequence":h.matchByTagPrefix?r.sequence.push(h):s.sequence[h.tagName]=h;break;case"mapping":h.matchByTagPrefix?r.mapping.push(h):s.mapping[h.tagName]=h;break}}let o=i.filter(h=>h.implicitFirstChars===null),l=new Set;for(let h of i)if(h.implicitFirstChars!==null)for(let u of h.implicitFirstChars)l.add(u);let d=new Map;for(let h of l)d.set(h,i.filter(u=>u.implicitFirstChars===null||u.implicitFirstChars.indexOf(h)!==-1));let c=s.scalar["tag:yaml.org,2002:str"];if(!c)throw new Error("schema does not define the default scalar tag (tag:yaml.org,2002:str)");this.tags=t,this.implicitScalarTags=i,this.implicitScalarByFirstChar=d,this.implicitScalarAnyFirstChar=o,this.defaultScalarTag=c,this.defaultSequenceTag=s.sequence["tag:yaml.org,2002:seq"],this.defaultMappingTag=s.mapping["tag:yaml.org,2002:map"],this.exact=s,this.prefix=r}lookupScalarTag(n){let t=this.exact.scalar[n];if(t)return t;for(let i of this.prefix.scalar)if(n.startsWith(i.tagName))return i}lookupSequenceTag(n){let t=this.exact.sequence[n];if(t)return t;for(let i of this.prefix.sequence)if(n.startsWith(i.tagName))return i}lookupMappingTag(n){let t=this.exact.mapping[n];if(t)return t;for(let i of this.prefix.mapping)if(n.startsWith(i.tagName))return i}resolveImplicitScalarTag(n){let t=this.implicitScalarByFirstChar.get(n.charAt(0))??this.implicitScalarAnyFirstChar;for(let s of t){let r=s.resolve(n,!1,s.tagName);if(r!==M)return{value:r,tag:s}}let i=this.defaultScalarTag;return{value:i.resolve(n,!1,i.tagName),tag:i}}withTags(...n){let t=[];for(let i of n)t=t.concat(i);return new cl([...this.tags,...t])}},Ha=new qn([qc,Gp,Up]),Jg=new qn([...Ha.tags,Jc,rp,yp,Dp]),Jp=new qn([...Ha.tags,Qc,np,ll,dl]),Xp=new qn([...Ha.tags,ep,dp,Da,La,Bp,Fp,Rp,jp,Vp,Zp]),eh=Xp.withTags({...Da,resolve:(e,n,t)=>{let i=Da.resolve(e,n,t);return i===M?ll.resolve(e,n,t):i}},{...La,resolve:(e,n,t)=>{let i=La.resolve(e,n,t);return i===M?dl.resolve(e,n,t):i}}),Xg=Un("tag:yaml.org,2002:map",{create:()=>new Map,addPair:(e,n,t)=>(e.set(n,t),""),has:(e,n)=>e.has(n),keys:e=>e.keys(),get:(e,n)=>e.get(n),identify:e=>e instanceof Map||Zn(e),represent:e=>{if(e instanceof Map)return e;let n=new Map,t=e;for(let i of Object.keys(t))n.set(i,t[i]);return n}});function Uo(e){if(Array.isArray(e)){let n=Array.prototype.slice.call(e);for(let t=0;t<n.length;t++){if(Array.isArray(n[t]))return null;typeof n[t]=="object"&&Object.prototype.toString.call(n[t])==="[object Object]"&&(n[t]="[object Object]")}return String(n)}return typeof e=="object"&&Object.prototype.toString.call(e)==="[object Object]"?"[object Object]":String(e)}var ef=Un("tag:yaml.org,2002:map",{create:()=>({}),identify:Zn,represent:e=>{let n=new Map;for(let t of Object.keys(e))n.set(t,e[t]);return n},addPair:(e,n,t)=>{let i=Uo(n);return i===null?"nested arrays are not supported inside keys":(i==="__proto__"?Object.defineProperty(e,i,{value:t,enumerable:!0,configurable:!0,writable:!0}):e[i]=t,"")},has:(e,n)=>{let t=Uo(n);return t!==null&&Object.prototype.hasOwnProperty.call(e,t)},keys:e=>Object.keys(e),get:(e,n)=>{let t=String(n);return Object.prototype.hasOwnProperty.call(e,t)?e[t]:null}}),th={maxLength:79,indent:1,linesBefore:3,linesAfter:2};function Sa(e,n,t,i,s){let r="",o="",l=Math.floor(s/2)-1;return i-n>l&&(r=" ... ",n=i-l+r.length),t-i>l&&(o=" ...",t=i+l-o.length),{str:r+e.slice(n,t).replace(/\t/g,"\u2192")+o,pos:i-n+r.length}}function Ea(e,n){return" ".repeat(Math.max(n-e.length,0))+e}function ih(e,n){if(!e.buffer)return null;let t={...th,...n},i=/\r?\n|\r|\0/g,s=[0],r=[],o,l=-1;for(;o=i.exec(e.buffer);)r.push(o.index),s.push(o.index+o[0].length),e.position<=o.index&&l<0&&(l=s.length-2);l<0&&(l=s.length-1);let d="",c=Math.min(e.line+t.linesAfter,r.length).toString().length,h=t.maxLength-(t.indent+c+3);for(let m=1;m<=t.linesBefore&&!(l-m<0);m++){let b=Sa(e.buffer,s[l-m],r[l-m],e.position-(s[l]-s[l-m]),h);d=`${" ".repeat(t.indent)}${Ea((e.line-m+1).toString(),c)} | ${b.str}
${d}`}let u=Sa(e.buffer,s[l],r[l],e.position,h);d+=`${" ".repeat(t.indent)}${Ea((e.line+1).toString(),c)} | ${u.str}
`,d+=`${"-".repeat(t.indent+c+3+u.pos)}^
`;for(let m=1;m<=t.linesAfter&&!(l+m>=r.length);m++){let b=Sa(e.buffer,s[l+m],r[l+m],e.position-(s[l]-s[l+m]),h);d+=`${" ".repeat(t.indent)}${Ea((e.line+m+1).toString(),c)} | ${b.str}
`}return d.replace(/\n$/,"")}function Zo(e,n){let t="";return e.mark?(e.mark.name&&(t+=`in "${e.mark.name}" `),t+=`(${e.mark.line+1}:${e.mark.column+1})`,!n&&e.mark.snippet&&(t+=`

${e.mark.snippet}`),`${e.reason} ${t}`):e.reason}var Ze=class pl extends Error{constructor(t,i){super();ue(this,"reason");ue(this,"mark");this.name="YAMLException",this.reason=t,this.mark=i,this.message=Zo(this,!1),Error.captureStackTrace&&Error.captureStackTrace(this,this.constructor)}toString(t){return`${this.name}: ${Zo(this,t)}`}static throwAt(t,i,s,r=""){let o=0,l=0;for(let c=0;c<i;c++){let h=t.charCodeAt(c);h===10?(o++,l=c+1):h===13&&(o++,t.charCodeAt(c+1)===10&&c++,l=c+1)}let d={name:r,buffer:t,position:i,line:o,column:i-l};throw d.snippet=ih(d),new pl(s,d)}},B={DOCUMENT:1,SEQUENCE:2,MAPPING:3,SCALAR:4,ALIAS:5,POP:6},T={PLAIN:1,SINGLE_QUOTED:2,DOUBLE_QUOTED:3,LITERAL_BLOCK:4,FOLDED_BLOCK:5},ce={BLOCK:1,FLOW:2},he={CLIP:1,STRIP:2,KEEP:3},nh=-1;function qo(e){switch(e){case 48:return"\0";case 97:return"\x07";case 98:return"\b";case 116:return"	";case 9:return"	";case 110:return`
`;case 118:return"\v";case 102:return"\f";case 114:return"\r";case 101:return"\x1B";case 32:return" ";case 34:return'"';case 47:return"/";case 92:return"\\";case 78:return"\x85";case 95:return"\xA0";case 76:return"\u2028";case 80:return"\u2029";default:return""}}var hl=new Array(256),ul=new Array(256);for(let e=0;e<256;e++)hl[e]=qo(e)?1:0,ul[e]=qo(e);function sh(e){return e<=65535?String.fromCharCode(e):String.fromCharCode((e-65536>>10)+55296,(e-65536&1023)+56320)}function ah(e){return e>=48&&e<=57?e-48:(e|32)-97+10}function rh(e){return e===120?2:e===117?4:8}function Bn(e,n,t){let i=0;for(;n<t;){let s=e.charCodeAt(n);if(s===10)i++,n++;else if(s===13)i++,n++,e.charCodeAt(n)===10&&n++;else if(s===32||s===9)n++;else break}return{position:n,breaks:i}}function Ka(e){return e===1?" ":`
`.repeat(e-1)}function oh(e,n,t){let i="",s=n,r=n,o=n;for(;s<t;){let l=e.charCodeAt(s);if(l===10||l===13){i+=e.slice(r,o);let d=Bn(e,s,t);i+=Ka(d.breaks),s=r=o=d.position}else s++,l!==32&&l!==9&&(o=s)}return i+e.slice(r,o)}function lh(e,n,t){let i="",s=n,r=n,o=n;for(;s<t;){let l=e.charCodeAt(s);if(l===39)i+=e.slice(r,s)+"'",s+=2,r=o=s;else if(l===10||l===13){i+=e.slice(r,o);let d=Bn(e,s,t);i+=Ka(d.breaks),s=r=o=d.position}else s++,l!==32&&l!==9&&(o=s)}return i+e.slice(r,t)}function dh(e,n,t){let i="",s=n,r=n,o=n;for(;s<t;){let l=e.charCodeAt(s);if(l===92){i+=e.slice(r,s),s++;let d=e.charCodeAt(s);if(d===10||d===13)s=Bn(e,s,t).position;else if(d<256&&hl[d])i+=ul[d],s++;else{let c=rh(d),h=0;for(;c>0;c--){s++;let u=ah(e.charCodeAt(s));h=(h<<4)+u}i+=sh(h),s++}r=o=s}else if(l===10||l===13){i+=e.slice(r,o);let d=Bn(e,s,t);i+=Ka(d.breaks),s=r=o=d.position}else s++,l!==32&&l!==9&&(o=s)}return i+e.slice(r,t)}function Yo(e,n,t,i,s,r){let o=i<0?0:i,l=e.slice(n,t).replace(/\r\n?/g,`
`),d=l===""?[]:(l.endsWith(`
`)?l.slice(0,-1):l).split(`
`),c="",h=!1,u=0,m=!1;for(let b of d){let f=0;for(;f<o&&b.charCodeAt(f)===32;)f++;if(i<0||f>=b.length){u++;continue}let w=b.slice(o),y=w.charCodeAt(0);r?y===32||y===9?(m=!0,c+=`
`.repeat(h?1+u:u)):m?(m=!1,c+=`
`.repeat(u+1)):u===0?h&&(c+=" "):c+=`
`.repeat(u):c+=`
`.repeat(h?1+u:u),c+=w,h=!0,u=0}return s===he.KEEP?c+=`
`.repeat(h?1+u:u):s!==he.STRIP&&h&&(c+=`
`),c}function ch(e,n){if(n.valueStart===nh)return"";let{valueStart:t,valueEnd:i}=n;if(n.fast)return e.slice(t,i);switch(n.style){case T.SINGLE_QUOTED:return lh(e,t,i);case T.DOUBLE_QUOTED:return dh(e,t,i);case T.LITERAL_BLOCK:return Yo(e,t,i,n.indent,n.chomping,!1);case T.FOLDED_BLOCK:return Yo(e,t,i,n.indent,n.chomping,!0);default:return oh(e,t,i)}}var ph=Object.assign(Object.create(null),{"!":"!","!!":"tag:yaml.org,2002:"});function _a(e){return encodeURI(e).replace(/!/g,"%21")}function ml(e,n){if(e.startsWith("!<")&&e.endsWith(">"))return decodeURIComponent(e.slice(2,-1));let t=e.indexOf("!",1),i=t===-1?"!":e.slice(0,t+1),s=n?.[i]??ph[i]??i;return decodeURIComponent(s)+decodeURIComponent(e.slice(i.length))}function gl(e){let n=e;return n.charCodeAt(0)===33?(n=n.slice(1),`!${_a(n)}`):n.slice(0,18)==="tag:yaml.org,2002:"?`!!${_a(n.slice(18))}`:`!<${_a(n)}>`}var Mt=-1,hh="tag:yaml.org,2002:merge",Ba={filename:"",schema:Jp,json:!1,maxTotalMergeKeys:1e4,maxAliases:-1};function uh(e){return"tagStart"in e&&e.tagStart!==Mt?e.tagStart:"anchorStart"in e&&e.anchorStart!==Mt?e.anchorStart:"valueStart"in e&&e.valueStart!==Mt?e.valueStart:"start"in e?e.start:0}function X(e,n){Ze.throwAt(e.source,e.position,n,e.filename)}function fl(e,n,t,i){try{return t.finalize(i)}catch(s){if(s instanceof Ze)throw s;Ze.throwAt(e.source,n,s instanceof Error?s.message:String(s),e.filename)}}function mh(e,n){let t=ch(e.source,n),i=n.tagStart===Mt?"":e.source.slice(n.tagStart,n.tagEnd),s=e.schema.defaultScalarTag;if(i!==""){if(i==="!")return{value:t,tag:s};let r=ml(i,e.tagHandlers),o=e.schema.lookupScalarTag(r);if(o){let d=o.resolve(t,!0,r);return d===M&&X(e,`cannot resolve a node with !<${r}> explicit tag`),{value:d,tag:o}}let l=e.schema.lookupMappingTag(r)??e.schema.lookupSequenceTag(r);if(l){t!==""&&X(e,`cannot resolve a node with !<${r}> explicit tag`);let d=l.create(r);return{value:l.carrierIsResult?d:fl(e,e.position,l,d),tag:l}}X(e,`unknown scalar tag !<${r}>`)}return n.style===T.PLAIN?e.schema.resolveImplicitScalarTag(t):{value:s.resolve(t,!1,s.tagName),tag:s}}function Qo(e,n,t){let i=n.tagStart===Mt?"":e.source.slice(n.tagStart,n.tagEnd);return i===""||i==="!"?t:ml(i,e.tagHandlers)}function bl(e){return e.nodeKind==="mapping"}function Jo(e){e.totalMergeKeys++,e.maxTotalMergeKeys!==-1&&e.totalMergeKeys>e.maxTotalMergeKeys&&X(e,`merge keys exceeded maxTotalMergeKeys (${e.maxTotalMergeKeys})`)}function Xo(e,n,t,i){Jo(e);for(let s of i.keys(t)){if(Jo(e),n.tag.has(n.value,s))continue;let r=n.tag.addPair(n.value,s,i.get(t,s));r&&X(e,r),n.overridable??=new Set,n.overridable.add(s)}}function gh(e,n,t,i){if(e.position=n.keyPosition,bl(i))Xo(e,n,t,i);else if(i.nodeKind==="sequence"&&Array.isArray(t)){t.length>100&&X(e,"abnormal merge sequence size");for(let s of t){let r=e.nodeTags.get(s);r||X(e,"cannot merge mappings; the provided source object is unacceptable"),Xo(e,n,s,r)}}else X(e,"cannot merge mappings; the provided source object is unacceptable")}function fh(e,n,t,i,s){if(e.position=n.keyPosition,n.keyIsMerge){gh(e,n,i,s);return}!e.json&&n.tag.has(n.value,t)&&!n.overridable?.has(t)&&X(e,"duplicated mapping key");let r=n.tag.addPair(n.value,t,i);r&&X(e,r),n.overridable?.delete(t)}function Aa(e,n,t){let i=e.frames[e.frames.length-1];if(i.kind==="document")i.value=n,i.hasValue=!0;else if(i.kind==="sequence"){bl(t)&&e.nodeTags.set(n,t);let s=i.tag.addItem(i.value,n,i.index++);s&&X(e,s)}else if(i.hasKey){let s=i.key;i.key=void 0,i.hasKey=!1,fh(e,i,s,n,t)}else i.key=n,i.keyPosition=e.position,i.hasKey=!0,i.keyIsMerge=t.tagName===hh}function Ta(e,n,t,i,s){if(n.anchorStart!==Mt){let r={value:t,tag:i,isValueFinal:s};return e.anchors.set(e.source.slice(n.anchorStart,n.anchorEnd),r),r}return null}function bh(e,n){let t={...Ba,...n,events:e,documents:[],eventIndex:0,position:0,frames:[],anchors:new Map,nodeTags:new Map,tagHandlers:Object.create(null),totalMergeKeys:0,aliasCount:0};for(;t.eventIndex<t.events.length;){let i=t.events[t.eventIndex++];switch(t.position=uh(i),i.type){case B.DOCUMENT:t.anchors=new Map,t.nodeTags=new Map,t.aliasCount=0,t.tagHandlers=Object.create(null);for(let s of i.directives)s.kind==="tag"&&(t.tagHandlers[s.handle]=s.prefix);t.frames.push({kind:"document",position:t.position,value:void 0,hasValue:!1});break;case B.SCALAR:{let{value:s,tag:r}=mh(t,i);Ta(t,i,s,r,!0),Aa(t,s,r);break}case B.SEQUENCE:{let s=Qo(t,i,"tag:yaml.org,2002:seq"),r=t.schema.lookupSequenceTag(s);r||X(t,`unknown sequence tag !<${s}>`);let o=r.create(s),l=Ta(t,i,o,r,r.carrierIsResult);t.frames.push({kind:"sequence",position:t.position,value:o,tag:r,anchor:l,index:0});break}case B.MAPPING:{let s=Qo(t,i,"tag:yaml.org,2002:map"),r=t.schema.lookupMappingTag(s);r||X(t,`unknown mapping tag !<${s}>`);let o=r.create(s),l=Ta(t,i,o,r,r.carrierIsResult);t.frames.push({kind:"mapping",position:t.position,value:o,tag:r,anchor:l,key:void 0,keyPosition:t.position,hasKey:!1,keyIsMerge:!1,overridable:null});break}case B.ALIAS:{t.maxAliases!==-1&&++t.aliasCount>t.maxAliases&&X(t,`aliases exceeded maxAliases (${t.maxAliases})`);let s=t.source.slice(i.anchorStart,i.anchorEnd),r=t.anchors.get(s);r||X(t,`unidentified alias "${s}"`),r.isValueFinal||X(t,`recursive alias "${s}" is not supported for tag ${r.tag.tagName} because it uses finalize()`),Aa(t,r.value,r.tag);break}case B.POP:{let s=t.frames.pop();if(s.kind==="mapping"&&s.hasKey&&(t.position=s.keyPosition,X(t,"incomplete mapping pair in event stream")),s.kind==="document")t.documents.push(s.value);else{let r=s.tag.carrierIsResult?s.value:fl(t,s.position,s.tag,s.value);s.anchor&&(s.anchor.value=r,s.anchor.isValueFinal=!0),Aa(t,r,s.tag)}break}}}return t.documents}var P=-1,yl=Object.prototype.hasOwnProperty,Ht=1,kl=2,vl=3,Gn=4,yh=/[\x00-\x08\x0B\x0C\x0E-\x1F\x7F-\x84\x86-\x9F\uFFFE\uFFFF]|[\uD800-\uDBFF](?![\uDC00-\uDFFF])|(?:[^\uD800-\uDBFF]|^)[\uDC00-\uDFFF]/,kh=/[,\[\]{}]/,wl=/^(?:!|!!|![0-9A-Za-z-]+!)$/,Ca=String.raw`(?:%[0-9A-Fa-f]{2}|[0-9A-Za-z\-#;/?:@&=+$,_.!~*'()\[\]])`,xl=String.raw`(?:%[0-9A-Fa-f]{2}|[0-9A-Za-z\-#;/?:@&=+$.~*'()_])`,vh=new RegExp(`^(?:${Ca})*$`),wh=new RegExp(`^(?:${xl})+$`),xh=new RegExp(`^(?:!(?:${Ca})*|${xl}(?:${Ca})*)$`),Ga={filename:"",maxDepth:100};function $h(e,n,t){e.events.push({type:B.DOCUMENT,explicitStart:n,explicitEnd:t,directives:e.directives})}function $l(e,n,t,i,s,r,o){e.events.push({type:B.SEQUENCE,start:n,anchorStart:t,anchorEnd:i,tagStart:s,tagEnd:r,style:o})}function Sl(e,n,t,i,s,r,o){e.events.push({type:B.MAPPING,start:n,anchorStart:t,anchorEnd:i,tagStart:s,tagEnd:r,style:o})}function el(e,n){e.events.splice(n.eventsLength,0,{type:B.MAPPING,start:n.position,anchorStart:P,anchorEnd:P,tagStart:P,tagEnd:P,style:ce.FLOW})}function Gt(e,n,t,i,s,r,o,l,d=he.CLIP,c=-1,h=!1){e.events.push({type:B.SCALAR,valueStart:n,valueEnd:t,anchorStart:i,anchorEnd:s,tagStart:r,tagEnd:o,style:l,chomping:d,indent:c,fast:h})}function Sh(e,n,t){e.events.push({type:B.ALIAS,anchorStart:n,anchorEnd:t})}function Pt(e){e.events.push({type:B.POP})}function re(e){Gt(e,P,P,P,P,P,P,T.PLAIN)}function tl(){return{anchorStart:P,anchorEnd:P,tagStart:P,tagEnd:P}}function Rt(e){return{position:e.position,line:e.line,lineStart:e.lineStart,lineIndent:e.lineIndent,firstTabInLine:e.firstTabInLine,eventsLength:e.events.length}}function Wt(e,n){e.position=n.position,e.line=n.line,e.lineStart=n.lineStart,e.lineIndent=n.lineIndent,e.firstTabInLine=n.firstTabInLine,e.events.length=n.eventsLength}function A(e,n){Ze.throwAt(e.input.slice(0,e.length),e.position,n,e.filename)}function Q(e){return e===10||e===13}function jt(e){return e===9||e===32}function ke(e){return jt(e)||Q(e)}function Pe(e){return e===0||ke(e)}function ht(e){return e===44||e===91||e===93||e===123||e===125}function Eh(e){return e>=48&&e<=57?e-48:-1}function _h(e){if(e>=48&&e<=57)return e-48;let n=e|32;return n>=97&&n<=102?n-97+10:-1}function Ah(e){return e===120?2:e===117?4:e===85?8:0}function Th(e){return e===48||e===97||e===98||e===116||e===9||e===110||e===118||e===102||e===114||e===101||e===32||e===34||e===47||e===92||e===78||e===95||e===76||e===80}function jn(e){e.input.charCodeAt(e.position)===10?e.position++:(e.position++,e.input.charCodeAt(e.position)===10&&e.position++),e.line++,e.lineStart=e.position,e.lineIndent=0,e.firstTabInLine=-1}function ie(e,n){let t=0,i=e.input.charCodeAt(e.position),s=e.position===e.lineStart||ke(e.input.charCodeAt(e.position-1));for(;i!==0;){for(;jt(i);)s=!0,i===9&&e.firstTabInLine===-1&&(e.firstTabInLine=e.position),i=e.input.charCodeAt(++e.position);if(n&&s&&i===35)do i=e.input.charCodeAt(++e.position);while(!Q(i)&&i!==0);if(!Q(i))break;for(jn(e),t++,s=!0,i=e.input.charCodeAt(e.position);i===32;)e.lineIndent++,i=e.input.charCodeAt(++e.position)}return t}function Kt(e,n=e.position){let t=e.input.charCodeAt(n);if((t===45||t===46)&&t===e.input.charCodeAt(n+1)&&t===e.input.charCodeAt(n+2)){let i=e.input.charCodeAt(n+3);return i===0||ke(i)}return!1}function El(e){e.position===e.lineStart&&e.input.charCodeAt(e.position)===65279&&(e.position++,e.lineStart=e.position)}function ja(e){if(e.position!==e.lineStart)return!1;if(Kt(e))return!0;if(e.input.charCodeAt(e.position)!==65279)return!1;let n=Rt(e);El(e),ie(e,!0);let t=e.input.charCodeAt(e.position),i=e.position===e.lineStart&&(t===37||t===45&&Kt(e));return Wt(e,n),i}function il(e){let n=e.input.charCodeAt(e.position);for(;n!==0&&!Q(n);)n=e.input.charCodeAt(++e.position)}function _l(e,n,t){yh.test(e.input.slice(n,t))&&A(e,"the stream contains non-printable characters")}function zh(e,n,t){if(e.input.charCodeAt(e.position)!==33)return!1;n.tagStart!==P&&A(e,"duplication of a tag property");let i=e.position,s=!1,r=!1,o="!",l=e.input.charCodeAt(++e.position);l===60?(s=!0,l=e.input.charCodeAt(++e.position)):l===33&&(r=!0,o="!!",l=e.input.charCodeAt(++e.position));let d=e.position,c;if(s){for(;l!==0&&l!==62;)l=e.input.charCodeAt(++e.position);l!==62&&A(e,"unexpected end of the stream within a verbatim tag"),c=e.input.slice(d,e.position),e.position++}else{for(;l!==0&&!ke(l)&&!(t&&ht(l));)l===33&&(r?A(e,"tag suffix cannot contain exclamation marks"):(o=e.input.slice(d-1,e.position+1),wl.test(o)||A(e,"named tag handle cannot contain such characters"),r=!0,d=e.position+1)),l=e.input.charCodeAt(++e.position);c=e.input.slice(d,e.position),kh.test(c)&&A(e,"tag suffix cannot contain flow indicator characters")}return c&&!(s?vh.test(c):wh.test(c))&&A(e,`tag name cannot contain such characters: ${c}`),!s&&o!=="!"&&o!=="!!"&&!yl.call(e.tagHandlers,o)&&A(e,`undeclared tag handle "${o}"`),n.tagStart=i,n.tagEnd=e.position,!0}function Dh(e,n){if(e.input.charCodeAt(e.position)!==38)return!1;n.anchorStart!==P&&A(e,"duplication of an anchor property"),e.position++;let t=e.position;for(;e.input.charCodeAt(e.position)!==0&&!ke(e.input.charCodeAt(e.position))&&!ht(e.input.charCodeAt(e.position));)e.position++;return e.position===t&&A(e,"name of an anchor node must contain at least one character"),n.anchorStart=t,n.anchorEnd=e.position,!0}function Lh(e,n){if(e.input.charCodeAt(e.position)!==42)return!1;(n.anchorStart!==P||n.tagStart!==P)&&A(e,"alias node should not have any properties"),e.position++;let t=e.position;for(;e.input.charCodeAt(e.position)!==0&&!ke(e.input.charCodeAt(e.position))&&!ht(e.input.charCodeAt(e.position));)e.position++;return e.position===t&&A(e,"name of an alias node must contain at least one character"),Sh(e,t,e.position),!0}function Oa(e,n){ie(e,!1),e.lineIndent<n&&A(e,"deficient indentation")}function Ih(e,n,t){if(e.input.charCodeAt(e.position)!==39)return!1;e.position++;let i=e.position,s=!0;for(;e.input.charCodeAt(e.position)!==0;){let r=e.input.charCodeAt(e.position);if(r===39){if(e.input.charCodeAt(e.position+1)===39){s=!1,e.position+=2;continue}let o=e.position;return e.position++,Gt(e,i,o,t.anchorStart,t.anchorEnd,t.tagStart,t.tagEnd,T.SINGLE_QUOTED,he.CLIP,-1,s),!0}Q(r)?(s=!1,Oa(e,n)):e.position===e.lineStart&&Kt(e)?A(e,"unexpected end of the document within a single quoted scalar"):r!==9&&r<32?A(e,"expected valid JSON character"):e.position++}A(e,"unexpected end of the stream within a single quoted scalar")}function Ch(e,n,t){if(e.input.charCodeAt(e.position)!==34)return!1;e.position++;let i=e.position,s=!0;for(;e.input.charCodeAt(e.position)!==0;){let r=e.input.charCodeAt(e.position);if(r===34){let o=e.position;return e.position++,Gt(e,i,o,t.anchorStart,t.anchorEnd,t.tagStart,t.tagEnd,T.DOUBLE_QUOTED,he.CLIP,-1,s),!0}if(r===92){s=!1;let o=e.input.charCodeAt(++e.position);if(Q(o))Oa(e,n);else if(Th(o))e.position++;else{let l=Ah(o);for(l===0&&A(e,"unknown escape sequence");l-- >0;)e.position++,_h(e.input.charCodeAt(e.position))<0&&A(e,"expected hexadecimal character");e.position++}}else Q(r)?(s=!1,Oa(e,n)):e.position===e.lineStart&&Kt(e)?A(e,"unexpected end of the document within a double quoted scalar"):r!==9&&r<32?A(e,"expected valid JSON character"):e.position++}A(e,"unexpected end of the stream within a double quoted scalar")}function Oh(e,n,t){let i=e.input.charCodeAt(e.position),s=he.CLIP,r=-1,o=!1;if(i!==124&&i!==62)return!1;let l=i===124?T.LITERAL_BLOCK:T.FOLDED_BLOCK;for(e.position++;e.input.charCodeAt(e.position)!==0;){let b=e.input.charCodeAt(e.position),f=Eh(b);if(b===43||b===45)s!==he.CLIP&&A(e,"repeat of a chomping mode identifier"),s=b===43?he.KEEP:he.STRIP,e.position++;else if(f>=0)f===0&&A(e,"bad explicit indentation width of a block scalar; it cannot be less than one"),o&&A(e,"repeat of an indentation width identifier"),r=n+f-1,o=!0,e.position++;else break}let d=!1;for(;jt(e.input.charCodeAt(e.position));)d=!0,e.position++;d&&e.input.charCodeAt(e.position)===35&&il(e),Q(e.input.charCodeAt(e.position))?jn(e):e.input.charCodeAt(e.position)!==0&&A(e,"a line break is expected");let c=o?r:-1,h=0,u=e.position,m=e.position;for(;e.input.charCodeAt(e.position)!==0;){let b=e.position,f=0;for(;e.input.charCodeAt(b+f)===32;)f++;let w=e.input.charCodeAt(b+f);if(w===0){c>=0?f>c&&(m=b+f):f>0&&(m=b+f);break}if(ja(e))break;if(!o&&c===-1&&Q(w)&&(h=Math.max(h,f)),!o&&c===-1&&!Q(w)&&(w===9&&f<n&&(e.position=b+f,A(e,"tab characters must not be used in indentation")),f>=n&&f<h&&(e.position=b+f,A(e,"bad indentation of a mapping entry"))),c===-1&&w!==0&&!Q(w)&&f<n){e.lineIndent=f,e.position=b+f;break}!o&&w!==0&&!Q(w)&&c===-1&&(c=f);let y=c===-1?n+1:c;if(w!==0&&!Q(w)&&f<y){e.lineIndent=f,e.position=b+f;break}il(e),m=e.position,Q(e.input.charCodeAt(e.position))&&(jn(e),m=e.position)}return _l(e,u,m),Gt(e,u,m,t.anchorStart,t.anchorEnd,t.tagStart,t.tagEnd,l,s,c),!0}function Fh(e,n){let t=e.input.charCodeAt(e.position),i=n===Ht;if(t===0||ke(t)||t===35||t===38||t===42||t===33||t===124||t===62||t===39||t===34||t===37||t===64||t===96||i&&ht(t))return!1;if(t===63||t===45){let s=e.input.charCodeAt(e.position+1);if(Pe(s)||i&&ht(s))return!1}return!0}function Nh(e,n,t,i){if(!Fh(e,t))return!1;let s=e.position,r=e.position,o=e.input.charCodeAt(e.position),l=t===Ht,d=!1;for(;o!==0&&!ja(e);){if(o===58){let c=e.input.charCodeAt(e.position+1);if(Pe(c)||l&&ht(c))break}else if(o===35){if(ke(e.input.charCodeAt(e.position-1)))break}else{if(l&&ht(o))break;if(Q(o)){let c=e.position,h=e.line,u=e.lineStart,m=e.lineIndent;if(ie(e,!1),e.lineIndent>=n){d=!0,o=e.input.charCodeAt(e.position);continue}e.position=c,e.line=h,e.lineStart=u,e.lineIndent=m;break}}jt(o)||(r=e.position+1),o=e.input.charCodeAt(++e.position)}return r===s?!1:(_l(e,s,r),Gt(e,s,r,i.anchorStart,i.anchorEnd,i.tagStart,i.tagEnd,T.PLAIN,he.CLIP,-1,!d),!0)}function $i(e,n){let t=e.line;ie(e,!0),(e.line>t&&e.lineIndent<n||e.firstTabInLine!==-1&&e.lineIndent<n)&&A(e,"deficient indentation")}function Mh(e,n,t){let i=e.input.charCodeAt(e.position),s=i===123,r=e.position,o=!0;if(i!==91&&i!==123)return!1;let l=s?125:93;for(s?Sl(e,r,t.anchorStart,t.anchorEnd,t.tagStart,t.tagEnd,ce.FLOW):$l(e,r,t.anchorStart,t.anchorEnd,t.tagStart,t.tagEnd,ce.FLOW),e.position++;e.input.charCodeAt(e.position)!==0;){$i(e,n);let d=e.input.charCodeAt(e.position);if(d===l)return e.position++,Pt(e),!0;o?d===44&&A(e,"expected the node content, but found ','"):A(e,"missed comma between flow collection entries");let c=!1,h=!1;d===63&&ke(e.input.charCodeAt(e.position+1))&&(c=h=!0,e.position+=1,$i(e,n));let u=e.line,m=Rt(e),b=Bt(e,n,Ht,!1,!0);$i(e,n),d=e.input.charCodeAt(e.position),(s||h||e.line===u)&&d===58?(c=!0,e.position++,$i(e,n),s||el(e,m),b||re(e),Bt(e,n,Ht,!1,!0)||re(e),$i(e,n),s||Pt(e)):s&&c?(b||re(e),re(e)):s?re(e):c&&(el(e,m),b||re(e),re(e),Pt(e)),d=e.input.charCodeAt(e.position),d===44?(o=!0,e.position++):o=!1}A(e,"unexpected end of the stream within a flow collection")}function nl(e,n,t){if(e.firstTabInLine!==-1||e.input.charCodeAt(e.position)!==45||!Pe(e.input.charCodeAt(e.position+1)))return!1;for($l(e,e.position,t.anchorStart,t.anchorEnd,t.tagStart,t.tagEnd,ce.BLOCK);e.input.charCodeAt(e.position)===45&&Pe(e.input.charCodeAt(e.position+1));){e.firstTabInLine!==-1&&(e.position=e.firstTabInLine,A(e,"tab characters must not be used in indentation"));let i=e.line;e.position++;let s=ie(e,!0)>0;if(e.firstTabInLine!==-1&&e.input.charCodeAt(e.position)===45&&Pe(e.input.charCodeAt(e.position+1))&&A(e,"bad indentation of a sequence entry"),s&&e.lineIndent<=n?re(e):Bt(e,n,vl,!1,!0),ie(e,!0),e.lineIndent<n||e.position>=e.length)break;e.lineIndent>n&&A(e,"bad indentation of a sequence entry"),e.line===i&&e.input.charCodeAt(e.position)===45&&Pe(e.input.charCodeAt(e.position+1))&&A(e,"bad indentation of a sequence entry")}return Pt(e),!0}function za(e,n,t,i){let s=!1,r=!1,o=!1,l=!1;if(e.firstTabInLine!==-1)return!1;let d=e.input.charCodeAt(e.position);for(;d!==0;){!s&&e.firstTabInLine!==-1&&(e.position=e.firstTabInLine,A(e,"tab characters must not be used in indentation"));let c=e.input.charCodeAt(e.position+1),h=e.line;if((d===63||d===58)&&Pe(c))o||(Sl(e,e.position,i.anchorStart,i.anchorEnd,i.tagStart,i.tagEnd,ce.BLOCK),o=!0),d===63?(s&&re(e),r=!0,s=!0):(s||(re(e),r=!0),s=!1),e.position+=1,l=!0;else{s&&(re(e),s=!1);let u=Rt(e);if(!Bt(e,t,kl,!1,!0))break;if(e.line===h){for(d=e.input.charCodeAt(e.position);jt(d);)d=e.input.charCodeAt(++e.position);if(d===58)d=e.input.charCodeAt(++e.position),Pe(d)||A(e,"a whitespace character is expected after the key-value separator within a block mapping"),o||(e.events.splice(u.eventsLength,0,{type:B.MAPPING,start:u.position,anchorStart:i.anchorStart,anchorEnd:i.anchorEnd,tagStart:i.tagStart,tagEnd:i.tagEnd,style:ce.BLOCK}),o=!0),r=!0,s=!1,l=!1;else if(r)A(e,"expected ':' after a mapping key");else return i.anchorStart!==P||i.tagStart!==P?(Wt(e,u),!1):!0}else if(r)A(e,"can not read a block mapping entry; a multiline key may not be an implicit key");else return i.anchorStart!==P||i.tagStart!==P?(Wt(e,u),!1):!0}if(Bt(e,n,Gn,!0,l)&&(l=!1),s||l&&(re(e),l=!1),ie(e,!0),d=e.input.charCodeAt(e.position),(e.line===h||e.lineIndent>n)&&d!==0)A(e,"bad indentation of a mapping entry");else if(e.lineIndent<n)break}return r?(s&&re(e),o&&Pt(e),!0):!1}function Bt(e,n,t,i,s,r=!0){e.depth>=e.maxDepth&&A(e,`nesting exceeded maxDepth (${e.maxDepth})`),e.depth++;let o=1,l=!1,d=!1,c=null,h=tl(),u=t===Gn||t===vl,m=u,b=u;if(i&&ie(e,!0)&&(l=!0,e.lineIndent>n?o=1:e.lineIndent===n?o=0:o=-1),o===1)for(;;){let f=e.input.charCodeAt(e.position),w=Rt(e);if(l&&o!==1&&(f===33||f===38))break;if(l&&b&&(h.tagStart!==P||h.anchorStart!==P)&&(f===33||f===38)){let y=Rt(e),k=n+1;if(za(e,e.position-e.lineStart,k,h)&&e.events[y.eventsLength]?.type===B.MAPPING)return e.depth--,!0;Wt(e,y)}if(l&&(f===33&&h.tagStart!==P||f===38&&h.anchorStart!==P)||!zh(e,h,t===Ht)&&!Dh(e,h))break;c===null&&(c=w),ie(e,!0)?(l=!0,m=b,e.lineIndent>n?o=1:e.lineIndent===n?o=0:o=-1):m=!1}if(m&&(m=l||s),o===1||t===Gn){let f=t===Ht||t===kl?n:n+1,w=e.position-e.lineStart;if(o===1)if(m&&(nl(e,w,h)||za(e,w,f,h))||Mh(e,f,h))d=!0;else{let y=e.input.charCodeAt(e.position);if(c!==null&&r&&b&&!m&&y!==124&&y!==62){let k=Rt(e),v=c.position-c.lineStart;Wt(e,c),za(e,v,f,tl())&&e.events[k.eventsLength]?.type===B.MAPPING?d=!0:Wt(e,k)}!d&&(u&&Oh(e,f,h)||Ih(e,f,h)||Ch(e,f,h)||Lh(e,h)||Nh(e,f,t,h))&&(d=!0)}else o===0&&(d=m&&nl(e,w,h))}return u=u&&!d,!d&&(h.anchorStart!==P||h.tagStart!==P||u)&&(Gt(e,P,P,h.anchorStart,h.anchorEnd,h.tagStart,h.tagEnd,T.PLAIN),d=!0),e.depth--,d||h.anchorStart!==P||h.tagStart!==P}function Ph(e){if(e.lineIndent>0||e.input.charCodeAt(e.position)!==37)return!1;e.position++;let n=e.position;for(;e.input.charCodeAt(e.position)!==0&&!ke(e.input.charCodeAt(e.position));)e.position++;let t=e.input.slice(n,e.position),i=[];for(t.length===0&&A(e,"directive name must not be less than one character in length");e.input.charCodeAt(e.position)!==0&&!Q(e.input.charCodeAt(e.position));){for(;jt(e.input.charCodeAt(e.position));)e.position++;if(e.input.charCodeAt(e.position)===35||Q(e.input.charCodeAt(e.position))||e.input.charCodeAt(e.position)===0)break;let s=e.position;for(;e.input.charCodeAt(e.position)!==0&&!ke(e.input.charCodeAt(e.position));)e.position++;i.push(e.input.slice(s,e.position))}if(Q(e.input.charCodeAt(e.position))&&jn(e),t==="YAML"){e.directives.some(r=>r.kind==="yaml")&&A(e,"duplication of %YAML directive"),i.length!==1&&A(e,"YAML directive accepts exactly one argument");let s=/^([0-9]+)\.([0-9]+)$/.exec(i[0]);s===null&&A(e,"ill-formed argument of the YAML directive"),parseInt(s[1],10)!==1&&A(e,"unacceptable YAML version of the document"),e.directives.push({kind:"yaml",version:i[0]})}else if(t==="TAG"){i.length!==2&&A(e,"TAG directive accepts exactly two arguments");let[s,r]=i;wl.test(s)||A(e,"ill-formed tag handle (first argument) of the TAG directive"),yl.call(e.tagHandlers,s)&&A(e,`there is a previously declared suffix for "${s}" tag handle`),xh.test(r)||A(e,"ill-formed tag prefix (second argument) of the TAG directive"),e.tagHandlers[s]=r,e.directives.push({kind:"tag",handle:s,prefix:r})}return!0}function Rh(e){e.directives=[],e.tagHandlers=Object.create(null);let n=!1;for(ie(e,!0);Ph(e);)n=!0,ie(e,!0);let t=!1,i=!1,s=!0;if(e.lineIndent===0&&e.input.charCodeAt(e.position)===45&&e.input.charCodeAt(e.position+1)===45&&e.input.charCodeAt(e.position+2)===45&&Pe(e.input.charCodeAt(e.position+3))){t=!0;let l=e.line;e.position+=3,ie(e,!0),s=e.line>l}else n&&A(e,"directives end mark is expected");let r=e.events.length;if(!t&&e.position===e.lineStart&&e.input.charCodeAt(e.position)===46&&Kt(e)){e.position+=3,ie(e,!0);return}if($h(e,t,!1),Bt(e,e.lineIndent-1,Gn,!1,s,s)||re(e),ie(e,!0),e.position===e.lineStart&&Kt(e)&&(i=e.input.charCodeAt(e.position)===46,i)){let l=e.line;e.position+=3,ie(e,!0),e.line===l&&e.position<e.length&&A(e,"end of the stream or a document separator is expected")}let o=e.events[r];o?.type===B.DOCUMENT&&(o.explicitEnd=i),Pt(e),!i&&e.position<e.length&&!ja(e)&&A(e,"end of the stream or a document separator is expected")}function Wh(e,n){let t=e.length,i={...Ga,...n,input:`${e}\0`,length:t,position:0,line:0,lineStart:0,lineIndent:0,firstTabInLine:-1,depth:0,directives:[],tagHandlers:Object.create(null),events:[]},s=e.indexOf("\0");for(s!==-1&&Ze.throwAt(e,s,"null byte is not allowed in input",i.filename);i.position<i.length&&(El(i),ie(i,!0),!(i.position>=i.length));){let r=i.position;Rh(i),i.position===r&&A(i,"can not read a document")}return i.events}var Hh={...Ga,...Ba};function Kh(e,n={}){let t={...Hh,...n},i=String(e),s=Object.keys(Ga),r=Object.keys(Ba);return bh(Wh(i,Ia(t,s)),{...Ia(t,r),source:i})}function $e(e,n){let t=Kh(e,n);if(t.length===0)throw new Ze("expected a document, but the input is empty");if(t.length===1)return t[0];throw new Ze("expected a single document in the stream, but found more")}var pt=Symbol("INVALID");function Bh(e){let n=new Set([e.defaultScalarTag,e.defaultSequenceTag,e.defaultMappingTag].filter(r=>r!==void 0)),t=e.implicitScalarTags,i=e.tags.filter(r=>!(r.nodeKind==="scalar"&&r.implicit)&&!n.has(r)),s=e.tags.filter(r=>n.has(r));return[...t.map(r=>({tag:r,implicitTag:!0})),...i.map(r=>({tag:r,implicitTag:!1})),...s.map(r=>({tag:r,implicitTag:!0}))]}function Gh(e,n){for(let t=0,i=e.representTypes.length;t<i;t+=1){let{tag:s,implicitTag:r}=e.representTypes[t];if(s.identify(n)){let o;return s.matchByTagPrefix?o=s.representTagName(n):o=s.tagName,{tag:s,tagName:o,implicitTag:r}}}return null}function Ei(e,n){if(!e.noRefs&&n!==null&&typeof n=="object"){let c=e.refs.get(n);if(c)return c.anchor===void 0&&(c.anchor=`ref_${e.refCounter++}`),{kind:"alias",anchor:c.anchor}}let t=Gh(e,n);if(!t){if(n===void 0||e.skipInvalid)return pt;throw new Ze(`unacceptable kind of an object to dump ${Object.prototype.toString.call(n)}`)}let{tag:i,tagName:s,implicitTag:r}=t,o=r?s:gl(s);if(i.nodeKind==="scalar")return{kind:"scalar",tag:o,tagged:!r,style:T.PLAIN,value:i.represent(n)};if(i.nodeKind==="sequence"){let c=i.represent(n),h={kind:"sequence",tag:o,tagged:!r,style:ce.BLOCK,items:[]};e.noRefs||e.refs.set(n,h);for(let u=0,m=c.length;u<m;u+=1){let b=Ei(e,c[u]);b===pt&&c[u]===void 0&&(b=Ei(e,null)),b!==pt&&h.items.push(b)}return h}let l=i.represent(n),d={kind:"mapping",tag:o,tagged:!r,style:ce.BLOCK,items:[]};e.noRefs||e.refs.set(n,d);for(let[c,h]of l){let u=Ei(e,c);if(u===pt)continue;let m=Ei(e,h);m!==pt&&d.items.push({key:u,value:m})}return d}function jh(e,n,t={}){let i=Ei({representTypes:Bh(n),noRefs:t.noRefs??!1,skipInvalid:t.skipInvalid??!1,refs:new Map,refCounter:0},e);return[{contents:i===pt?null:i,directives:[]}]}var Vh=Symbol("visit:break"),Al=Symbol("visit:skip");function Kn(e,n,t){let i=n(e,t);if(i===Vh)return!0;if(i===Al)return!1;let s=t.depth+1;switch(e.kind){case"sequence":for(let r of e.items)if(Kn(r,n,{depth:s,parent:e,isKey:!1}))return!0;break;case"mapping":for(let{key:r,value:o}of e.items)if(Kn(r,n,{depth:s,parent:e,isKey:!0})||Kn(o,n,{depth:s,parent:e,isKey:!1}))return!0;break}return!1}function sl(e,n){for(let t of e)if(t.contents&&Kn(t.contents,n,{depth:0,parent:null,isKey:!1}))return}function Yn(e,n){return(e&1<<n)!==0}var al={applyQuoteFlowKeysOption:Uh,doubleQuoteForInvisibles:Zh,doubleQuoteWhitespaceOnly:qh,applyForceQuotesOption:Yh,tryLongOrMultilineAsBlock:Qh,quoteInvalidPlain:Jh,fallbackToDoubleQuoted:Xh};function Tl(e){return e.presenterOptions.quoteStyle==="single"&&Yn(e.allowedStylesMask,T.SINGLE_QUOTED)?T.SINGLE_QUOTED:T.DOUBLE_QUOTED}function Uh(e){e.presenterOptions.quoteFlowKeys&&(!e.isKey||!e.flowOnly||e.style!==T.PLAIN||(e.style=T.DOUBLE_QUOTED))}function Zh(e){e.style===T.PLAIN&&/[\t\x7F-\xA0\u2028\u2029\uFEFF\uFFFE\uFFFF]/.test(e.node.value)&&(e.style=T.DOUBLE_QUOTED)}function qh(e){e.style===T.PLAIN&&/^\s+$/.test(e.node.value)&&(e.style=T.DOUBLE_QUOTED)}function Yh(e){e.presenterOptions.forceQuotes&&(e.isKey||e.style!==T.PLAIN||e.node.tag===e.presenterOptions.schema.defaultScalarTag.tagName&&(e.style=e.node.value.includes(`
`)?T.DOUBLE_QUOTED:Tl(e)))}function Qh(e){if(e.style!==T.PLAIN||e.isKey)return;let n=e.node.value,t=n.indexOf(`
`)!==-1;if(!Yn(e.allowedStylesMask,T.LITERAL_BLOCK)){t&&(e.style=T.DOUBLE_QUOTED);return}let i=e.presenterOptions.lineWidth;if(i===-1){t&&(e.style=T.LITERAL_BLOCK);return}let s=Math.max(Math.min(i,40),i-e.shiftOfContent),r=0,o=!1;for(;r<=n.length;){let l=n.length,d=n.indexOf(`
`,r);d!==-1&&(l=d);let c=n.slice(r,l);if(c.length>s&&c[0]!==" "&&/ [^ \t]/.test(c)&&(o=!0),d===-1)break;r=d+1}o?e.style=T.FOLDED_BLOCK:t&&(e.style=T.LITERAL_BLOCK)}function Jh(e){e.style===T.PLAIN&&!Yn(e.allowedStylesMask,T.PLAIN)&&(e.style=Tl(e))}function Xh(e){Yn(e.allowedStylesMask,e.style)||(e.style=T.DOUBLE_QUOTED)}function Si(e,n){return e|1<<n}var eu="[\\x09\\x0A\\x0D\\x20-\\x7E\\x85\\xA0-\\uD7FF\\uE000-\\uFFFD\\u{10000}-\\u{10FFFF}]",tu="[\\n\\r]",iu="\\uFEFF",Va="[ \\t]",zl=`(?:(?!(?:${tu}|${iu}))${eu})`,Qn=`(?:(?!${Va})${zl})`,Dl="[\\x09\\x20-\\uD7FF\\uE000-\\uFFFF\\u{10000}-\\u{10FFFF}]",Ll="[-?:,\\[\\]{}#&*!|>'\"%@`]",nu="[,\\[\\]{}]",Fa=Qn,Na=`(?:(?!${nu})${Qn})`,su=`(?:(?:(?!${Ll})${Qn})|[?:-](?=${Fa}))`,au=`(?:(?:(?!${Ll})${Qn})|[?:-](?=${Na}))`,Il=`(?:(?:(?![:#])${Fa})|:(?=${Fa}))#*`,Cl=`(?:(?:(?![:#])${Na})|:(?=${Na}))#*`,Ol=`(?:${Va}*${Il})*`,Fl=`(?:${Va}*${Cl})*`,Nl=`${su}#*${Ol}`,Ml=`${au}#*${Fl}`,ru=Nl,ou=Ml,lu=`\\n+${Il}${Ol}`,du=`\\n+${Cl}${Fl}`,cu=`${Nl}(?:${lu})*`,pu=`${Ml}(?:${du})*`,hu=new RegExp(`^(?:${cu})$`,"u"),uu=new RegExp(`^(?:${pu})$`,"u"),mu=new RegExp(`^(?:${ru})$`,"u"),gu=new RegExp(`^(?:${ou})$`,"u"),fu=new RegExp(`^(?:${Dl})*$`,"u"),bu=new RegExp(`^(?:${Dl}|\\n)*$`,"u"),yu=new RegExp(`^(?:${zl}|\\n)*$`,"u"),ku=/^(?:---|\.\.\.)(?=$|[ \t\n\r])/,Ua=/^(?:---|\.\.\.)(?=$|[ \t\n\r])/m;function vu(e){let n=e.node.value;if(n!==""){if(!(e.isKey?e.flowOnly?gu:mu:e.flowOnly?uu:hu).test(n)||e.shiftOfFirstLine===0&&ku.test(n))return!1;if(e.shiftOfContent===0){let i=n.indexOf(`
`);if(i!==-1){let s=n.slice(i+1);if(Ua.test(s))return!1}}}let t=e.presenterOptions.schema.resolveImplicitScalarTag(n).tag.tagName;return!(!e.node.tagged&&t!==e.node.tag||!e.node.tagged&&n==="="&&t===e.presenterOptions.schema.defaultScalarTag.tagName)}function wu(e){let n=e.node.value;if(!(e.isKey?fu:bu).test(n)||/[ \t]\n|\n[ \t]/.test(n))return!1;if(!e.isKey&&e.shiftOfContent===0){let t=n.indexOf(`
`);if(t!==-1&&Ua.test(n.slice(t+1)))return!1}return!0}function xu(e){if(e.flowOnly||!yu.test(e.node.value))return!1;let n=e.shiftOfContent-e.shiftOfParent;return!(n<1||n>9&&/^\n* /.test(e.node.value)||e.shiftOfContent===0&&Ua.test(e.node.value))}function $u(e){let n=Si(0,T.DOUBLE_QUOTED);vu(e)&&(n=Si(n,T.PLAIN)),wu(e)&&(n=Si(n,T.SINGLE_QUOTED)),xu(e)&&(n=Si(Si(n,T.LITERAL_BLOCK),T.FOLDED_BLOCK)),e.allowedStylesMask=n}function Su(e){switch(e.style){case T.PLAIN:return Eu(e);case T.SINGLE_QUOTED:return _u(e);case T.LITERAL_BLOCK:return Au(e);case T.FOLDED_BLOCK:return Tu(e);case T.DOUBLE_QUOTED:return zu(e)}}function Eu(e){return Pl(e.node.value,e.shiftOfContent)}function _u(e){return`'${Pl(e.node.value,e.shiftOfContent).replace(/'/g,"''")}'`}function Au(e){let n=e.node.value;return"|"+Wl(n,e.shiftOfParent,e.shiftOfContent)+Hl(Rl(n,e.shiftOfContent))}function Tu(e){let n=e.node.value,t=e.presenterOptions.lineWidth,i=1/0;return t!==-1&&(i=Math.max(Math.min(t,40),t-e.shiftOfContent)),">"+Wl(n,e.shiftOfParent,e.shiftOfContent)+Hl(Rl(Lu(n,i),e.shiftOfContent))}function zu(e){return`"${Ou(e.node.value)}"`}function Pl(e,n){let t=e.indexOf(`
`);if(t===-1)return e;let i=" ".repeat(n),s=e.slice(0,t),r=/(\n+)([^\n]*)/g;r.lastIndex=t;let o;for(;o=r.exec(e);){let l=o[1].length,d=o[2];s+=`
`.repeat(l+1)+i+d}return s}function Rl(e,n){let t=" ".repeat(n),i=0,s="",r=e.length;for(;i<r;){let o,l=e.indexOf(`
`,i);l===-1?(o=e.slice(i),i=r):(o=e.slice(i,l+1),i=l+1),o.length&&o!==`
`&&(s+=t),s+=o}return s}function Du(e){return/^\n* /.test(e)}function Wl(e,n,t){let i=Du(e)?String(t-n):"",s=e[e.length-1]===`
`;return`${i}${s&&(e[e.length-2]===`
`||e===`
`)?"+":s?"":"-"}
`}function Hl(e){return e[e.length-1]===`
`?e.slice(0,-1):e}function Ma(e){return e===" "||e==="	"}function rl(e,n){if(e===""||Ma(e[0]))return e;let t=/ [^ \t]/g,i,s=0,r,o=0,l=0,d="";for(;i=t.exec(e);)l=i.index,l-s>n&&(r=o>s?o:l,d+=`
${e.slice(s,r)}`,s=r+1),o=l;return d+=`
`,e.length-s>n&&o>s?d+=`${e.slice(s,o)}
${e.slice(o+1)}`:d+=e.slice(s),d.slice(1)}function Lu(e,n){let t=/(\n+)([^\n]*)/g,i=e.indexOf(`
`);i===-1&&(i=e.length),t.lastIndex=i;let s=rl(e.slice(0,i),n),r=e[0]===`
`||Ma(e[0]),o,l;for(;l=t.exec(e);){let d=l[1],c=l[2];o=c!==""&&Ma(c[0]),s+=d+(!r&&!o&&c!==""?`
`:"")+rl(c,n),r=o}return s}var Iu=/["\\\x00-\x1F\x7F-\xA0\u2028\u2029\uD800-\uDFFF\uFEFF\uFFFE\uFFFF]/gu;function Cu(e){switch(e){case"\0":return"\\0";case"\x07":return"\\a";case"\b":return"\\b";case"	":return"\\t";case`
`:return"\\n";case"\v":return"\\v";case"\f":return"\\f";case"\r":return"\\r";case"\x1B":return"\\e";case'"':return'\\"';case"\\":return"\\\\";case"\x85":return"\\N";case"\xA0":return"\\_";case"\u2028":return"\\L";case"\u2029":return"\\P"}let n=e.charCodeAt(0),t=n.toString(16).toUpperCase();return n<=255?`\\x${"0".repeat(2-t.length)}${t}`:`\\u${"0".repeat(4-t.length)}${t}`}function Ou(e){return e.replace(Iu,Cu)}var Vn=10,Za={indent:2,seqNoIndent:!1,seqInlineFirst:!0,lineWidth:80,flowBracketPadding:!1,flowSkipCommaSpace:!1,flowSkipColonSpace:!1,quoteFlowKeys:!1,quoteStyle:"single",forceQuotes:!1,scalarStyleRules:Object.keys(al).map(e=>Reflect.get(al,e)),tagBeforeAnchor:!1};function Fu(e){return e.tagged?e.tag:gl(e.tag)}function Nu(e){let n={...Za,...e};return n.flowSkipColonSpace&&(n.quoteFlowKeys=!0),{...n,defaultScalarTagName:n.schema.defaultScalarTag.tagName,openEnded:!1}}function Pa(e,n){return`
${" ".repeat(e.indent*n)}`}function Mu(e,n,t,i,s,r){return{node:n,parent:t,level:i,isKey:s,flowOnly:r,shiftOfParent:i===0?-1:e.indent*(i-1),shiftOfContent:e.indent*Math.max(1,i),shiftOfFirstLine:i===0?0:e.indent*i,presenterOptions:e,allowedStylesMask:0,style:n.style}}function Pu(e,n,t){let i="";for(let r=0,o=t.items.length;r<o;r+=1){let l=Re(e,n,t.items[r],t,{}).text;r>0&&(i+=`,${e.flowSkipCommaSpace?"":" "}`),i+=l}let s=e.flowBracketPadding&&t.items.length>0?" ":"";return`[${s}${i}${s}]`}function ol(e,n,t,i){let s="";for(let r=0,o=t.items.length;r<o;r+=1){let l=Re(e,n+1,t.items[r],t,{block:!0,compact:e.seqInlineFirst,isblockseq:!0}).text;(!i||s!=="")&&(s+=Pa(e,n)),l===""||Vn===l.charCodeAt(0)?s+="-":s+="- ",s+=l}return s}function Ru(e,n,t){let i="";for(let{key:r,value:o}of t.items){let l="";i!==""&&(l+=`,${e.flowSkipCommaSpace?"":" "}`);let d=Re(e,n,r,t,{iskey:!0}),c=d.text,h=Re(e,n,o,t,{}).text,u=e.flowSkipColonSpace||h===""?"":" ",m=r.kind==="scalar"&&d.noBody&&(r.tagged||r.anchor!==void 0),b=r.kind==="alias"||m?" ":"";l+=`${c}${b}:${u}${h}`,i+=l}let s=e.flowBracketPadding&&i!==""?" ":"";return`{${s}${i}${s}}`}function Wu(e,n,t,i){let s="";for(let r=0,o=t.items.length;r<o;r+=1){let l="";(!i||s!=="")&&(l+=Pa(e,n));let{key:d,value:c}=t.items[r],h=(d.kind==="mapping"||d.kind==="sequence")&&d.style===ce.BLOCK&&d.items.length!==0||d.kind==="scalar"&&(d.style===T.LITERAL_BLOCK||d.style===T.FOLDED_BLOCK),u=h?Re(e,n+1,d,t,{block:!0,compact:!0,isblockseq:!Ra(e,d,n+1)}):Re(e,n+1,d,t,{block:!0,compact:!0,iskey:!0}),m=u.text,b=d.kind==="scalar"&&d.value.indexOf(`
`)!==-1,f=m.length>1024&&/^[\s\S]{1025}/u.test(m),w=h||b||f;w&&(m&&Vn===m.charCodeAt(0)?l+="?":l+="? "),l+=m,w&&(l+=Pa(e,n));let y=Re(e,n+1,c,t,{block:!0,compact:w,isblockseq:w&&!Ra(e,c,n+1)}).text,k=d.kind==="scalar"&&u.noBody&&(d.tagged||d.anchor!==void 0),v=!w&&(d.kind==="alias"||k)?" ":"";y===""||Vn===y.charCodeAt(0)?l+=`${v}:`:l+=`${v}: `,l+=y,s+=l}return s}function Ra(e,n,t){return n.kind==="alias"?!0:n.tagged||n.anchor!==void 0||e.indent<2&&t>0}function Re(e,n,t,i,s){if(t.kind==="alias")return e.openEnded=!1,{text:`*${t.anchor}`,noBody:!1};let{block:r=!1,iskey:o=!1,isblockseq:l=!1}=s,d=s.compact??!1,c=t.anchor!==void 0;Ra(e,t,n)&&(d=!1);let h,u=t.tagged,m=r&&(t.kind==="mapping"||t.kind==="sequence")&&t.style===ce.BLOCK&&t.items.length!==0;if(t.kind==="mapping")m?h=Wu(e,n,t,d):h=Ru(e,n,t);else if(t.kind==="sequence")m?e.seqNoIndent&&!l&&n>0?h=ol(e,n-1,t,d):h=ol(e,n,t,d):h=Pu(e,n,t);else{let w=Mu(e,t,i,n,o,!r);$u(w);for(let y of e.scalarStyleRules)y(w);h=Su(w),e.openEnded=(w.style===T.LITERAL_BLOCK||w.style===T.FOLDED_BLOCK)&&(t.value===`
`||t.value.endsWith(`

`)),u=t.tagged||h===""&&w.flowOnly&&i?.kind==="sequence"&&!c||w.style!==T.PLAIN&&t.tag!==e.defaultScalarTagName}(t.kind==="mapping"||t.kind==="sequence")&&!m&&(e.openEnded=!1),m&&d&&n>0&&e.indent>2&&(h=`${" ".repeat(e.indent-2)}${h}`);let b=h==="",f=h;if(u||c){let w=[],y=u?Fu(t):null,k=c?`&${t.anchor}`:null;e.tagBeforeAnchor?(y!==null&&w.push(y),k!==null&&w.push(k)):(k!==null&&w.push(k),y!==null&&w.push(y));let v=h===""||h.charCodeAt(0)===Vn?"":" ";f=`${w.join(" ")}${v}${h}`}return{text:f,noBody:b}}function Hu(e){return(e.kind==="sequence"||e.kind==="mapping")&&e.style===ce.BLOCK&&e.items.length!==0&&!e.tagged&&e.anchor===void 0}function Ku(e){let n="";for(let t of e.directives){if(t.kind==="yaml"){n+=`%YAML ${t.version}
`;continue}let{handle:i,prefix:s}=t;n+=`%TAG ${i} ${s}
`}return n}function Bu(e,n){let t=Nu(n),i="",s=!1;for(let r=0;r<e.length;r+=1){let o=e[r];t.openEnded=!1;let l=Ku(o),d=l!=="",c=o.explicitStart||d||r>0&&!s;if(i+=l,o.contents===null)c&&(i+=`---
`);else if(c){let h=Re(t,0,o.contents,null,{block:!0,compact:!0}).text,u=h===""?"":d||Hu(o.contents)?`
`:" ";i+=`---${u}${h}
`}else i+=Re(t,0,o.contents,null,{block:!0,compact:!0}).text+`
`;s=o.explicitEnd||t.openEnded,s&&(i+=`...
`)}return i}var Gu={...Za,schema:eh,skipInvalid:!1,noRefs:!1,flowLevel:-1,sortKeys:!1,transform:()=>{}};function ju(e,n){let t=String(e),i=String(n);return t<i?-1:t>i?1:0}function Se(e,n={}){let t={...Gu,...n},i=jh(e,t.schema,{noRefs:t.noRefs,skipInvalid:t.skipInvalid});if(t.flowLevel>=0&&sl(i,(s,r)=>{if(!(r.depth<t.flowLevel))return(s.kind==="sequence"||s.kind==="mapping")&&(s.style=ce.FLOW),Al}),t.sortKeys){let s=t.sortKeys===!0?ju:t.sortKeys;sl(i,r=>{r.kind==="mapping"&&r.items.sort((o,l)=>s(o.key.kind==="scalar"?o.key.value:"",l.key.kind==="scalar"?l.key.value:""))})}return t.transform(i),Bu(i,{...Ia(t,Object.keys(Za)),schema:t.schema})}var tf=B.DOCUMENT,nf=B.SEQUENCE,sf=B.MAPPING,af=B.SCALAR,rf=B.ALIAS,of=B.POP,lf=T.PLAIN,df=T.SINGLE_QUOTED,cf=T.DOUBLE_QUOTED,pf=T.LITERAL_BLOCK,hf=T.FOLDED_BLOCK,uf=ce.BLOCK,mf=ce.FLOW,gf=he.CLIP,ff=he.STRIP,bf=he.KEEP;var _i=(e,n)=>{let t=e._$AN;if(t===void 0)return!1;for(let i of t)i._$AO?.(n,!1),_i(i,n);return!0},Jn=e=>{let n,t;do{if((n=e._$AM)===void 0)break;t=n._$AN,t.delete(e),e=n}while(t?.size===0)},Kl=e=>{for(let n;n=e._$AM;e=n){let t=n._$AN;if(t===void 0)n._$AN=t=new Set;else if(t.has(e))break;t.add(e),Zu(n)}};function Vu(e){this._$AN!==void 0?(Jn(this),this._$AM=e,Kl(this)):this._$AM=e}function Uu(e,n=!1,t=0){let i=this._$AH,s=this._$AN;if(s!==void 0&&s.size!==0)if(n)if(Array.isArray(i))for(let r=t;r<i.length;r++)_i(i[r],!1),Jn(i[r]);else i!=null&&(_i(i,!1),Jn(i));else _i(this,e)}var Zu=e=>{e.type==qr.CHILD&&(e._$AP??=Uu,e._$AQ??=Vu)},Xn=class extends Yr{constructor(){super(...arguments),this._$AN=void 0}_$AT(n,t,i){super._$AT(n,t,i),Kl(this),this.isConnected=n._$AU}_$AO(n,t=!0){n!==this.isConnected&&(this.isConnected=n,n?this.reconnected?.():this.disconnected?.()),t&&(_i(this,n),Jn(this))}setValue(n){if(Qr(this._$Ct))this._$Ct._$AI(n,this);else{let t=[...this._$Ct._$AH];t[this._$Ci]=n,this._$Ct._$AI(t,this,0)}}disconnected(){}reconnected(){}};var qa=new WeakMap,es=ma(class extends Xn{render(e){return g}update(e,[n]){let t=n!==this.G;return t&&this.rt(void 0),(t||this.lt!==this.ct)&&(this.G=n,this.ht=e.options?.host,this.rt(this.ct=e.element)),g}rt(e){if(this.G!==void 0)if(this.isConnected||(e=void 0),typeof this.G=="function"){let n=this.ht??globalThis,t=qa.get(n);t===void 0&&(t=new WeakMap,qa.set(n,t)),t.get(this.G)!==void 0&&this.G.call(this.ht,void 0),t.set(this.G,e),e!==void 0&&this.G.call(this.ht,e)}else this.G.value=e}get lt(){return typeof this.G=="function"?qa.get(this.ht??globalThis)?.get(this.G):this.G?.value}disconnected(){this.lt===this.ct&&this.rt(void 0)}reconnected(){this.rt(this.ct)}});var O=(e,n,t,i,s="p",r=2)=>H`<rect x=${e} y=${n} width=${t} height=${i} rx=${r} class=${s} />`,Ya=H`<path d="M0 60 26 34l18 16 20-24 32 34Z" class="m" /><circle cx="76" cy="16" r="6" class="s" />`,qu={one:H`${O(0,0,96,60,"p",0)}${Ya}`,mat:H`${O(18,8,60,44,"w")}${O(26,15,44,30)}<path d="m26 45 14-13 9 8 9-11 12 16Z" class="m" />`,collage:H`${O(8,9,38,42)}${O(50,9,38,19,"q")}${O(50,32,38,19)}`,row:H`${O(9,10,23,40)}${O(36.5,10,23,40,"q")}${O(64,10,23,40)}`,live:H`${O(7,8,44,27)}${O(55,8,34,18,"q")}${O(7,39,20,13,"q")}${O(31,39,20,13)}${O(55,30,34,22)}${O(7,8,44,27,"a t1")}${O(55,30,34,22,"a t2")}`,gallery:H`<path d="M0 50h96" class="l" /><g class="glide">${O(10,14,34,24,"w")}${O(13,17,28,18)}${O(58,10,24,32,"w")}${O(61,13,18,26,"q")}${O(96,14,34,24,"w")}${O(99,17,28,18)}</g>`,prints:H`<g transform="rotate(-7 40 30)">${O(18,12,42,34,"w")}${O(21,15,36,24)}</g><g transform="rotate(5 56 30)">${O(36,14,42,34,"w")}${O(39,17,36,24,"q")}</g><g class="fall">${O(27,13,42,34,"w")}${O(30,16,36,24,"a")}</g>`,float:H`${O(0,0,96,60,"q",0)}<g class="hover">${O(20,10,56,38)}<path d="m20 48 16-17 11 10 12-14 17 21Z" class="m" /></g>`,journey:H`<g class="zoom">${O(0,0,96,60,"p",0)}${Ya}</g><path d="M10 18v-8h9M86 18v-8h-9M10 42v8h9M86 42v8h-9" class="l" />`,story:H`${O(0,0,96,60,"p",0)}${Ya}${O(8,7,24,2.5,"w",1)}${O(36,7,24,2.5,"w fill",1)}${O(64,7,24,2.5,"d",1)}`,mix:H`<g class="t3">${O(9,10,36,40)}${O(51,10,36,18,"q")}${O(51,32,36,18)}</g><g class="t4">${O(20,8,56,44,"w")}${O(27,15,42,30,"a")}</g><path d="M70 45h6l5-7h7m-3-3 3 3-3 3M70 38h6l1.500 2m2 3 1.500 2h7m-3-3 3 3-3 3" class="l" />`},Qa=e=>p`<svg viewBox="0 0 96 60" aria-hidden="true">${qu[e??"one"]}</svg>`,Bl=_`
  .pics {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(118px, 1fr));
    gap: 10px;
  }
  .pics .pick {
    display: flex;
    flex-direction: column;
    gap: 6px;
    padding: 6px 6px 8px;
    border-radius: 12px;
    text-align: left;
    line-height: 1.25;
    color: var(--primary-text-color);
  }
  .pics .pick.on {
    color: var(--primary-text-color);
    background: color-mix(in srgb, var(--primary-color, #03a9f4) 14%, transparent);
    border-color: var(--primary-color, #03a9f4);
    box-shadow: inset 0 0 0 1px var(--primary-color, #03a9f4);
  }
  .pics .pick:focus-visible {
    outline: 2px solid var(--primary-color, #03a9f4);
    outline-offset: 2px;
  }
  .pics svg {
    --c: var(--primary-text-color, #888);
    display: block;
    width: 100%;
    border-radius: 7px;
    background: color-mix(in srgb, var(--c) 9%, transparent);
  }
  .pics .p {
    fill: color-mix(in srgb, var(--c) 42%, transparent);
  }
  .pics .q {
    fill: color-mix(in srgb, var(--c) 26%, transparent);
  }
  .pics .d {
    fill: color-mix(in srgb, #fff 40%, transparent);
  }
  .pics .m {
    fill: color-mix(in srgb, var(--c) 34%, transparent);
  }
  .pics .w {
    fill: #fbf8f1;
    filter: drop-shadow(0 1px 1.5px rgba(0, 0, 0, 0.35));
  }
  .pics .a,
  .pics .s {
    fill: var(--primary-color, #03a9f4);
  }
  .pics .l {
    fill: none;
    stroke: var(--primary-color, #03a9f4);
    stroke-width: 1.6;
    stroke-linecap: round;
    stroke-linejoin: round;
  }
  /* Standbild zeigt schon das Wesentliche; bewegt wird nur, wo Bewegung erlaubt ist */
  .pics .t2,
  .pics .t4 {
    opacity: 0;
  }
  @media (prefers-reduced-motion: no-preference) {
    .pics .t1,
    .pics .t3 {
      animation: pic-swap 6s ease-in-out infinite;
    }
    .pics .t2,
    .pics .t4 {
      animation: pic-swap 6s ease-in-out -3s infinite;
    }
    .pics .glide {
      animation: pic-glide 8s cubic-bezier(0.5, 0, 0.2, 1) infinite alternate;
    }
    .pics .fall {
      transform-origin: 48px 30px;
      animation: pic-fall 5s cubic-bezier(0.2, 0.8, 0.25, 1) infinite;
    }
    .pics .hover {
      animation: pic-hover 4s ease-in-out infinite alternate;
    }
    .pics .zoom {
      transform-origin: 76px 14px;
      animation: pic-zoom 5s ease-in-out infinite alternate;
    }
    .pics .fill {
      transform-origin: 36px 0;
      animation: pic-fill 4s linear infinite;
    }
  }
  @keyframes pic-swap {
    0%,
    38% {
      opacity: 1;
    }
    50%,
    88% {
      opacity: 0;
    }
  }
  @keyframes pic-glide {
    from {
      transform: translateX(6px);
    }
    to {
      transform: translateX(-46px);
    }
  }
  @keyframes pic-fall {
    from {
      opacity: 0;
      transform: translateY(-26px) rotate(-14deg) scale(1.15);
    }
    26%,
    88% {
      opacity: 1;
      transform: none;
    }
    to {
      opacity: 0;
    }
  }
  @keyframes pic-hover {
    from {
      transform: translate(2px, 1px);
    }
    to {
      transform: translate(-2px, -1.5px);
    }
  }
  @keyframes pic-zoom {
    to {
      transform: scale(1.7);
    }
  }
  @keyframes pic-fill {
    from {
      transform: scaleX(0);
    }
  }
`;var Gl=[["M\xFCll und Wertstoffe","bin bins binsack binbio binpaper binpack binrest bintruck glass paper bulky garden wastetree hazard ewaste clothes recycle"],["Feste und Feiertage","cake star heart gift balloons cheers fireworks kings mask easter maypole wagon bouquet dove candle poppy flag berlin beer harvest pumpkin lantern boot advent1 advent2 advent3 advent4 tree crescent menorah clover rings pram cone graduation trophy clockshift"],["Haus","bell door window window_rain lock garage gate shutter awning light heating power solar battery home keys shield motion mail parcel message phone wifi gear printer timer check"],["Haushalt","washer dryer dishwasher clothesline ironing cleaning robot bed filter tank fridge oven cooking food kettle coffee toaster grill bath shower sauna fireplace shopping tv music gaming"],["Garten und Tiere","plant mowing sprinkler pool shovel pet dog birds hen aquarium"],["Unterwegs","car bus train plane suitcase traffic fuel tyre bike"],["Termine und Freizeit","calendar tooth doctor pill scissors tools papers school book teddy football sport ticket"],["Wetter und Warnungen","warning smoke leak flood sos storm thunder rain snow fog sun sunrise moon fullmoon rainbow thermo air dandelion"]].map(([e,n])=>[e,n.split(" ")]);var is=[[1,"dezent"],[2,"mittel"],[3,"deutlich"]],ts=e=>n=>{let t=n.currentTarget.querySelector("af-scene");t&&(t.rest=!e)},Vt=(e,n,t,i,s=a(me[e][0]),r,o=2)=>p`<button
  type="button"
  class="scn ${n?"on":""}"
  aria-pressed=${n?"true":"false"}
  title=${a(me[e][1])}
  @click=${t}
  @pointerenter=${ts(!0)}
  @pointerleave=${ts(!1)}
  @focus=${ts(!0)}
  @blur=${ts(!1)}
>
  <span class="scn-pic" aria-hidden="true"><af-scene small rest .kind=${e} .w=${176} .h=${110} .at=${40} .strength=${o} .speed=${"normal"} .dark=${i==="dark"}></af-scene></span>
  <b>${s}</b>${r?p`<small>${r}</small>`:g}
</button>`,Ut=(e,n,t)=>{let i=e==="saisonal"?Cn(new Date):U.some(s=>s.id===e)?e:"signature";return`${co(i,n,t)};--scn-art:${Io(i)?"none":"var(--af-bg-art, none)"}`},Zt=(e,n,t)=>Lo.map(([i,s])=>p`<span class="scn-group">${a(i)}</span>
      <div class="scns">${s.map(r=>Vt(r,e===r,()=>n(r),t))}</div>`),qt=_`
  .scns {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(128px, 1fr));
    gap: 10px;
    margin-bottom: 14px;
  }
  .scn-group {
    display: block;
    margin: 0 0 8px;
    font-size: 14px;
    font-weight: 500;
    opacity: 0.72;
  }
  .scn {
    display: grid;
    align-content: start;
    gap: 6px;
    min-width: 0;
    padding: 6px 6px 8px;
    border: 1px solid var(--s-line, var(--line, var(--divider-color, rgba(127, 127, 127, 0.3))));
    border-radius: 12px;
    background: var(--s-card, transparent);
    color: inherit;
    font: inherit;
    font-size: 13px;
    line-height: 1.25;
    text-align: left;
    cursor: pointer;
    /* 48 Zeichnungen: nur malen, was gerade zu sehen ist */
    content-visibility: auto;
    contain-intrinsic-size: auto 128px;
  }
  .scn b {
    padding: 0 4px;
    font-weight: 600;
    overflow-wrap: anywhere;
  }
  .scn small {
    padding: 0 4px;
    font-size: 12px;
    opacity: 0.72;
  }
  .scn.on {
    border-color: var(--s-acc, var(--primary-color, #03a9f4));
    box-shadow: 0 0 0 2px var(--s-acc, var(--primary-color, #03a9f4));
  }
  .scn-pic {
    position: relative;
    display: block;
    aspect-ratio: 176 / 110;
    border-radius: 8px;
    overflow: hidden;
    background: var(--scn-art, none) center / cover, var(--af-bg, #111);
    container-type: inline-size;
  }
  /* gezeichnet in 176 × 110, auf die Breite der Kachel gebracht (tan/atan2 macht aus zwei Längen eine Zahl) */
  .scn-pic af-scene {
    width: 176px;
    height: 110px;
    right: auto;
    bottom: auto;
    transform-origin: 0 0;
    transform: scale(tan(atan2(100cqw, 176px)));
  }
`;var jl={address:"Bitte eine Adresse mit https:// eintragen oder einen Vorschlag w\xE4hlen.",unreachable:"Nicht erreichbar \u2013 Adresse pr\xFCfen oder sp\xE4ter nochmal versuchen.",http:"Der Server antwortet mit Fehler {status}.",not_feed:"Das ist eine Webseite, kein RSS-/Atom-Feed. Oft hei\xDFt die Adresse \u2026/feed oder \u2026/rss.",empty:"Feed gefunden, aber ohne Meldungen.",no_video:"Hier ist kein Video zu finden. Es gehen: Video-Podcast (RSS), .mp4, Livestream (.m3u8) und YouTube.",not_live:"Dieser Kanal sendet gerade nicht live."},Ai=class extends z{constructor(){super(...arguments);this.feed="";this.video=!1;this.asked=""}updated(t){!t.has("feed")||this.feed===this.asked||(clearTimeout(this.timer),this.result=void 0,!(!this.feed||!this.hass)&&(this.timer=window.setTimeout(()=>this.check(this.feed),700)))}disconnectedCallback(){super.disconnectedCallback(),clearTimeout(this.timer)}async check(t){this.asked=t,this.result="busy";let i=await this.hass.callWS({type:"ambiframe/news_check",feed:t,...this.video?{video:!0}:{}}).catch(()=>{});t===this.feed&&(this.result=i??{ok:!1,error:"unreachable"})}render(){let t=this.result;return t?t==="busy"?p`<span class="busy">${a("Pr\xFCfe Quelle \u2026")}</span>`:t.kind?p`<span class="ok">✓ ${t.kind==="live"?a("Livestream"):t.kind==="youtube"?a("YouTube: {name}",{name:t.name??""}):a("Video von {name}",{name:t.name??""})}</span>
        ${t.latest?p`<span class="latest">${t.latest}</span>`:g}`:t.ok?p`<span class="ok">✓ ${a("{n} Meldungen von {name}",{n:t.count??0,name:t.name??""})}</span>
        <span class="latest">${a("Neueste:")} ${t.latest}</span>`:p`<span class="bad">✕ ${a(jl[t.error??"unreachable"]??jl.unreachable,{status:t.status??""})}</span>`:g}};Ai.properties={hass:{attribute:!1},feed:{},video:{type:Boolean},result:{state:!0}},Ai.styles=_`
    :host { display: grid; gap: 2px; font-size: 12px; grid-column: 1 / -1; }
    .busy, .latest { color: var(--secondary-text-color); }
    .latest { overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
    .ok { color: var(--success-color, #43a047); font-weight: 500; }
    .bad { color: var(--error-color, #db4437); }
  `;I("af-feed-check",Ai);var Vl={DE:"Deutschland",AT:"\xD6sterreich",CH:"Schweiz",LI:"Liechtenstein",LU:"Luxemburg",BE:"Belgien",NL:"Niederlande",FR:"Frankreich",GB:"Vereinigtes K\xF6nigreich",IE:"Irland",US:"USA",CA:"Kanada",AU:"Australien",NZ:"Neuseeland"},Ja,Ti=class extends z{updated(){this.regions||!this.hass||(Ja??=this.hass.callWS({type:"ambiframe/holiday_regions"}),Ja.then(n=>this.regions=n).catch(()=>Ja=void 0))}get place(){return this.value??(this.regions?.home?{country:this.regions.home}:void 0)}pick(n){this.value=n,this.dispatchEvent(new CustomEvent("holiday-place",{detail:n,bubbles:!0,composed:!0}))}async locate(){this.found="busy";let n=await this.hass.callWS({type:"ambiframe/holiday_regions",locate:!0}).catch(()=>null);this.found=n?"ok":"none",n&&this.pick({country:n.country,...n.region&&{region:n.region}})}render(){let n=this.regions;if(!n)return p`<p class="hint">${a("Wird geladen \u2026")}</p>`;let t=this.place,i=t?n.countries[t.country]??[]:[],s=t?.country==="DE"||t?.country==="AT"?a("Bundesland"):t?.country==="CH"?a("Kanton"):a("Region");return p`
      <label><span>${a("Land")}</span>
        <select @change=${r=>r.target.value&&(this.found=void 0,this.pick({country:r.target.value}))}>
          ${t?g:p`<option value="" selected>${a("bitte w\xE4hlen")}</option>`}
          ${Object.keys(Vl).map(r=>p`<option value=${r} ?selected=${r===t?.country}>${a(Vl[r])}</option>`)}
        </select>
      </label>
      ${i.length?p`<label><span>${s}</span>
            <select @change=${r=>(this.found=void 0,this.pick({country:t.country,...r.target.value&&{region:r.target.value}}))}>
              <option value="" ?selected=${!t?.region}>${a("keine \u2013 nur landesweite Feiertage")}</option>
              ${i.map(([r,o])=>p`<option value=${r} ?selected=${r===t?.region}>${o}</option>`)}
            </select>
          </label>`:g}
      <button type="button" ?disabled=${this.found==="busy"} @click=${()=>this.locate()}>${$("pin")}<span>${this.found==="busy"?a("Suche \u2026"):a("Region aus meinem Standort")}</span></button>
      <p class="hint" aria-live="polite">${this.found==="ok"?a("Gefunden \u2013 bitte kurz pr\xFCfen, ob es stimmt."):this.found==="none"?a("Der Standort lie\xDF sich nicht zuordnen. Bitte von Hand w\xE4hlen."):a("Der Knopf fragt einmal OpenStreetMap, mit auf rund 10 km gerundeten Koordinaten. Ohne Klick geht nichts hinaus.")}</p>
      ${t&&!n.school.includes(t.country)?p`<p class="hint">${a("Schulferien gibt es f\xFCr dieses Land leider nicht.")}</p>`:g}
    `}};Ti.properties={hass:{attribute:!1},value:{attribute:!1},regions:{state:!0},found:{state:!0}},Ti.styles=_`
    :host { display: grid; gap: 12px; font-size: 14px; }
    label { display: grid; grid-template-columns: minmax(90px, 0.6fr) 1fr; gap: 12px; align-items: center; }
    select, button { font: inherit; color: var(--primary-text-color); background: var(--secondary-background-color, color-mix(in srgb, currentColor 5%, transparent)); border: 1px solid var(--divider-color, color-mix(in srgb, currentColor 16%, transparent)); border-radius: 10px; padding: 9px 11px; min-height: 40px; min-width: 0; width: 100%; box-sizing: border-box; }
    button { display: flex; gap: 8px; align-items: center; justify-content: center; cursor: pointer; }
    button:disabled { opacity: 0.6; }
    select:focus-visible, button:focus-visible { outline: 2px solid var(--primary-color); outline-offset: 2px; }
    .ic { width: 18px; height: 18px; }
    .hint { margin: 0; font-size: 12.5px; line-height: 1.45; color: var(--secondary-text-color); }
  `;I("af-holiday-place",Ti);var Ul={not_apple_tv:"Das ist kein Apple TV aus der Apple-TV-Integration.",not_found:"Das Apple TV antwortet nicht. Ist es eingeschaltet und im selben Netz?",wrong_pin:"Der PIN stimmte nicht. Auf dem Fernseher steht jetzt ein neuer \u2013 bitte den eingeben.",pairing_failed:"Die Kopplung lie\xDF sich nicht starten. Apple TV einschalten und erneut versuchen."},zi=class extends z{constructor(){super(...arguments);this.entity="";this.busy=!1;this.error="";this.asked=""}updated(t){t.has("entity")&&this.entity!==this.asked&&this.load()}disconnectedCallback(){super.disconnectedCallback(),this.cancel()}cancel(){this.flow&&this.hass?.callWS({type:"ambiframe/airplay/pair",flow_id:this.flow,abort:!0}).catch(()=>{}),this.flow=void 0}async load(){if(this.cancel(),this.asked=this.entity,this.status=void 0,this.flow=void 0,this.error="",!this.entity||!this.hass)return;let t=this.entity,i=await this.hass.callWS({type:"ambiframe/airplay/status",entity_id:t}).catch(()=>{});t===this.entity&&(this.status=i)}async send(t){this.busy=!0,this.error="";try{let i=await this.hass.callWS({type:"ambiframe/airplay/pair",...t});i.step==="done"?(this.flow=void 0,this.status={apple_tv:!0,paired:!0}):i.step==="pin"?(this.flow=i.flow_id,this.error=Object.values(i.errors??{})[0]??""):(this.flow=void 0,this.error=i.reason??Object.values(i.errors??{})[0]??"pairing_failed")}catch{this.flow=void 0,this.error="pairing_failed"}finally{this.busy=!1}}submitPin(t){t.preventDefault();let i=this.renderRoot.querySelector("input")?.value.trim()??"";i&&this.send({flow_id:this.flow,pin:i})}render(){let t=this.status;if(!t?.apple_tv)return g;let i=this.error?p`<span class="bad">✕ ${a(Ul[this.error]??Ul.pairing_failed)}</span>`:g;return t.paired&&!this.flow?p`<span class="ok">✓ ${a("Mit Ambiframe gekoppelt")}</span>
        <button class="link" ?disabled=${this.busy} @click=${()=>{this.send({entity_id:this.entity})}}>${a("Neu koppeln")}</button>
        ${i}`:this.flow?p`<form @submit=${s=>this.submitPin(s)}>
          <span>${a("PIN vom Fernseher:")}</span>
          <input inputmode="numeric" autocomplete="one-time-code" maxlength="8" aria-label=${a("PIN vom Fernseher:")} ?disabled=${this.busy} />
          <button ?disabled=${this.busy}>${a("Koppeln")}</button>
        </form>
        ${i}`:p`<span>${a("F\xFCr AirPlay muss Ambiframe einmal mit diesem Apple TV gekoppelt werden.")}</span>
      <button ?disabled=${this.busy} @click=${()=>{this.send({entity_id:this.entity})}}>
        ${this.busy?a("Suche Apple TV \u2026"):a("Jetzt koppeln")}
      </button>
      ${i}`}};zi.properties={hass:{attribute:!1},entity:{},status:{state:!0},flow:{state:!0},busy:{state:!0},error:{state:!0}},zi.styles=_`
    :host { display: flex; flex-wrap: wrap; align-items: center; gap: 6px 10px; font-size: 12px; grid-column: 1 / -1; }
    form { display: flex; align-items: center; gap: 8px; }
    input { width: 7em; font: inherit; padding: 6px 8px; border-radius: 8px; border: 1px solid var(--divider-color, #ccc); background: var(--card-background-color, #fff); color: inherit; }
    button { font: inherit; padding: 6px 12px; border-radius: 8px; border: 1px solid var(--primary-color); background: none; color: var(--primary-color); cursor: pointer; min-height: 32px; }
    button.link { border: none; padding: 0; min-height: 0; text-decoration: underline; color: var(--secondary-text-color); }
    button:disabled { opacity: 0.5; cursor: default; }
    .ok { color: var(--success-color, #43a047); font-weight: 500; }
    .bad { color: var(--error-color, #db4437); flex-basis: 100%; }
  `;I("af-airplay-pair",zi);var Zl=200,Xa=120,ql=["playlist","radio"],Yu=async e=>{let n=(await e.callWS({type:"config_entries/get",domain:"music_assistant"})).filter(i=>i.state==="loaded");if(!n.length)return;let t=async(i,s)=>{let r=[];for(;;){let l=(await e.callWS({type:"call_service",domain:"music_assistant",service:"get_library",service_data:{config_entry_id:i,media_type:s,limit:Zl,offset:r.length,order_by:"name"},return_response:!0})).response?.items??[];if(r.push(...l.map(d=>({uri:d.uri,media_type:s,name:d.name,...d.image?{image:d.image}:{}}))),l.length<Zl)return r}};return(await Promise.all(n.flatMap(i=>ql.map(s=>t(i.entry_id,s))))).flat()},Di=class extends z{constructor(){super(...arguments);this.chosen=[];this.items=[];this.status="loading";this.query="";this.type="playlist"}firstUpdated(){this.load()}async load(){this.status="loading";try{let t=this.hass&&await Yu(this.hass);this.items=t??[],this.status=t?"ready":"none"}catch{this.status="error"}}render(){if(this.status==="loading")return p`<p>${a("Mediathek wird geladen \u2026")}</p>`;if(this.status==="none")return p`<p>${a("Music Assistant ist in Home Assistant nicht eingerichtet oder gerade nicht verbunden.")}</p>`;if(this.status==="error")return p`<p>${a("Die Mediathek lie\xDF sich nicht laden.")} <button class="tab" @click=${()=>{this.load()}}>${a("Noch einmal")}</button></p>`;let t=this.query.trim().toLowerCase(),i=this.items.filter(s=>s.media_type===this.type&&s.name.toLowerCase().includes(t));return p`<div class="bar">
        ${ql.map(s=>p`<button class="tab ${this.type===s?"on":""}" aria-pressed=${this.type===s?"true":"false"} @click=${()=>this.type=s}>${s==="radio"?a("Radiosender"):a("Playlists")}</button>`)}
        <input type="search" aria-label=${a("Mediathek durchsuchen")} placeholder=${a("Mediathek durchsuchen")} .value=${this.query} @input=${s=>this.query=s.target.value} />
      </div>
      <div class="hits">
        ${i.slice(0,Xa).map(s=>{let r=this.chosen.includes(s.uri);return p`<button class="hit ${r?"on":""}" aria-pressed=${r?"true":"false"} title=${s.name} @click=${()=>this.dispatchEvent(new CustomEvent("pick",{detail:s}))}>
            <span class="pic">${$("music")}${s.image?p`<img src=${s.image} alt="" loading="lazy" referrerpolicy="no-referrer" @load=${o=>o.target.hidden=!1} @error=${o=>o.target.hidden=!0} />`:g}${r?p`<i>${$("check")}</i>`:g}</span>
            <span class="name">${s.name}</span>
          </button>`})}
      </div>
      ${i.length?g:p`<p>${a("Nichts gefunden")}</p>`}
      ${i.length>Xa?p`<p>${a("{n} weitere \u2013 \xFCber die Suche eingrenzen.",{n:i.length-Xa})}</p>`:g}`}};Di.properties={hass:{attribute:!1},chosen:{attribute:!1},items:{state:!0},status:{state:!0},query:{state:!0},type:{state:!0}},Di.styles=_`
    :host {
      display: block;
      margin-top: 8px;
    }
    p {
      margin: 8px 0;
      font-size: 13px;
      color: var(--secondary-text-color);
    }
    button,
    input {
      font: inherit;
      color: inherit;
    }
    button {
      cursor: pointer;
    }
    :is(button, input):focus-visible {
      outline: 2px solid color-mix(in srgb, #ee9a1f 70%, var(--primary-text-color));
      outline-offset: 2px;
    }
    .bar {
      display: flex;
      flex-wrap: wrap;
      gap: 8px;
    }
    .tab,
    input {
      min-height: 36px;
      box-sizing: border-box;
      border: 1px solid var(--divider-color, rgba(127, 127, 127, 0.3));
      border-radius: 8px;
      background: none;
      padding: 4px 12px;
    }
    .tab.on {
      background: var(--primary-color);
      border-color: var(--primary-color);
      color: var(--text-primary-color, #000);
    }
    input {
      flex: 1 1 140px;
      min-width: 0;
    }
    .hits {
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(88px, 1fr));
      gap: 12px 8px;
      max-height: 340px;
      overflow-y: auto;
      margin-top: 8px;
      padding: 4px;
    }
    .hit {
      min-width: 0;
      border: 0;
      background: none;
      padding: 0;
      text-align: left;
    }
    .pic {
      position: relative;
      display: grid;
      place-items: center;
      aspect-ratio: 1;
      border-radius: 8px;
      overflow: hidden;
      background: rgba(127, 127, 127, 0.18);
    }
    .pic .ic {
      width: 28px;
      height: 28px;
    }
    img {
      position: absolute;
      inset: 0;
      width: 100%;
      height: 100%;
      object-fit: cover;
    }
    i {
      position: absolute;
      right: 4px;
      bottom: 4px;
      display: grid;
      place-items: center;
      width: 24px;
      height: 24px;
      border-radius: 50%;
      background: var(--primary-color);
      color: var(--text-primary-color, #000);
    }
    i .ic {
      width: 16px;
      height: 16px;
    }
    .hit.on .pic {
      box-shadow: 0 0 0 3px var(--primary-color);
    }
    .name {
      display: -webkit-box;
      -webkit-line-clamp: 2;
      -webkit-box-orient: vertical;
      overflow: hidden;
      margin-top: 4px;
      font-size: 12px;
      line-height: 1.3;
      overflow-wrap: anywhere;
    }
  `;I("af-music-library",Di);var Li=["presets","home_ticker","home_ticker_speed","home_ticker_flow","home_ticker_interval","news_band","ticker_detail","ticker_look","ticker_size","cover_players","language"],qe=e=>Object.fromEntries(Object.entries(e).filter(([n])=>!Li.includes(n))),Yt=(e,n)=>er(e,new Blob([n],{type:"text/yaml"})),er=(e,n)=>{let t=document.createElement("a");t.href=URL.createObjectURL(n),t.download=e,t.click(),setTimeout(()=>URL.revokeObjectURL(t.href),1e3)},Qt=()=>new Promise(e=>{let n=document.createElement("input");n.type="file",n.accept=".yaml,.yml,.txt,text/yaml,text/plain",n.oncancel=()=>e(null),n.onchange=()=>{let t=n.files?.[0];if(!t)return e(null);t.text().then(e,()=>e(null))},n.click()}),Qu="sensor binary_sensor light switch media_player weather camera calendar todo person climate cover lock input_boolean input_number input_select input_text input_datetime button script automation scene vacuum fan alarm_control_panel device_tracker sun update number select event image lawn_mower valve water_heater humidifier siren timer counter".split(" "),Ju=/(?<![\w/.-])([a-z_]+)\.([a-z0-9_]+)(?![\w.])/g,Xu=new Set(["service","action","perform_action"]),ns=(e,n)=>{if(!n)return[];let t=new Set([...Qu,...Object.keys(n.states).map(o=>o.split(".")[0])]),i=n.services??{},s=new Set,r=o=>{if(typeof o=="string")for(let l of o.matchAll(Ju))t.has(l[1])&&!n.states[l[0]]&&!i[l[1]]?.[l[2]]&&s.add(l[0]);else if(Array.isArray(o))o.forEach(r);else if(o&&typeof o=="object")for(let[l,d]of Object.entries(o))Xu.has(l)||r(d)};return r(e),[...s].sort()},Yl=(e,n,t)=>{let i=new RegExp(`(?<![\\w/.-])${n.replace(/\./g,"\\.")}(?![\\w.])`,"g"),s=r=>typeof r=="string"?r.replace(i,t):Array.isArray(r)?r.map(s):r&&typeof r=="object"?Object.fromEntries(Object.entries(r).map(([o,l])=>[o,s(l)])):r;return s(e)};var ss=[2970,4200],em={light:{bg:"#fbf8f2",ink:"#26221c",faint:"#8a8274"},dark:{bg:"#14161a",ink:"#f4f0e7",faint:"#8d919a"}},tr=e=>e==="ring"?[ss[0],ss[1]]:[ss[1],ss[0]],tm=(e,n,t,i,s)=>{e.font=t(i);let r=e.measureText(n).width;r>s&&(e.font=t(i*s/r))},im=(e,n,t)=>{let[i,s]=tr(t.shape),{bg:r,ink:o,faint:l}=em[t.paper],d=260;e.fillStyle=r,e.fillRect(0,0,i,s);let c=t.shape==="ring",[h,u]=c?[d*1.7,i-2*d]:[d,s*.62];e.save(),e.translate(d,h),wo(e,i-2*d,u,n,{...t.look,ink:o,faint:l,size:54},t.shape),e.restore();let m=[n.values.warmth&&a("Farbe: W\xE4rme"),n.values.sun&&(c?a("nach au\xDFen: Sonne"):a("nach oben: Sonne")),n.values.power&&(c?a("nach innen: Strom"):a("nach unten: Strom"))],b=[[c?t.title:`${t.title} ${va(n)}`,c?230:210,o,t.look.display,t.look.weight],[t.facts.join("   \xB7   "),62,o,t.look.sans,"400"],[[a("Jeder Strich ist ein Tag"),...m.filter(Boolean)].join("   \xB7   "),46,l,t.look.sans,"400"]];e.textAlign=c?"center":"left",e.textBaseline="alphabetic";let f=h+u+(c?480:360);for(let[w,y,k,v,x]of b)e.fillStyle=k,tm(e,w,E=>`${x} ${E}px ${v}`,y,i-2*d),e.fillText(w,c?i/2:d,f),f+=y>100?190:120},Ii=class extends z{constructor(){super(...arguments);this.options={};this.title_="";this.paper="light";this.error=!1;this.busy=!1;this.asked=""}willUpdate(){let{span:t,parts:i,temperature:s,sun:r,power:o}=this.options,l=JSON.stringify([t,i,s,r,o]);!this.hass||l===this.asked||(this.asked=l,vo(this.hass,this.options).then(d=>l===this.asked&&(this.data=d,this.error=!1),()=>l===this.asked&&(this.error=!0)))}get form(){return this.shape??(this.options.shape==="stripes"?"stripes":"ring")}paint(t,i){let[s,r]=tr(this.form);t.width=i,t.height=Math.round(i*r/s);let o=t.getContext("2d"),l=this.data;if(!o||!l)return;o.scale(i/s,i/s);let d=U.find(c=>c.id===this.theme)??U[0];im(o,l,{shape:this.form,paper:this.paper,title:this.title_.trim()||a("Unser Jahr"),facts:ka(l,this.options.facts==="records",this.hass?.config?.unit_system?.temperature==="\xB0F").map(c=>c.text),look:{accent:d[this.paper].accent,display:d.shared.display,sans:d.shared.sans,weight:d.shared["clock-weight"]??"400",own:this.options.colors==="style"}})}updated(){let t=this.renderRoot.querySelector("canvas");if(!t||!this.data)return;let i=U.find(s=>s.id===this.theme)??U[0];this.paint(t,560),document.fonts?.load(`${i.shared["clock-weight"]??"400"} 40px ${i.shared.display}`).then(s=>s.length&&this.paint(t,560),()=>{})}async save(){this.busy=!0;try{let t=document.createElement("canvas");this.paint(t,tr(this.form)[0]);let i=await new Promise(s=>t.toBlob(s,"image/png"));t.width=0,i&&er(`ambiframe-${va(this.data).replace("/","-")}.png`,i),this.error=!i}finally{this.busy=!1}}render(){if(this.error)return p`<p>${a("Die Statistik von Home Assistant ist gerade nicht erreichbar.")}</p>`;if(!this.data)return g;if(!ka(this.data,!1,!1).length)return p`<p>${a("Sobald es Werte gibt, kannst du das Bild hier als Poster speichern.")}</p>`;let t=(i,s,r,o)=>p`<label><span>${i}</span><select @change=${l=>o(l.target.value)}>${r.map(([l,d])=>p`<option value=${l} ?selected=${l===s}>${d}</option>`)}</select></label>`;return p`<canvas role="img" aria-label=${a("Vorschau des Posters")}></canvas>
      <div class="set">
        <label><span>${a("\xDCberschrift")}</span><input maxlength="60" .value=${this.title_} placeholder=${a("Unser Jahr")} @input=${i=>this.title_=i.target.value} /></label>
        ${t(a("Form"),this.form,[["ring",a("Ring, hochkant")],["stripes",a("Streifen, quer")]],i=>this.shape=i)}
        ${t(a("Papier"),this.paper,[["light",a("hell")],["dark",a("dunkel")]],i=>this.paper=i)}
        <button ?disabled=${this.busy} @click=${()=>{this.save()}}>${a("Poster speichern (A3)")}</button>
      </div>`}};Ii.properties={theme:{},hass:{attribute:!1},options:{attribute:!1},data:{state:!0},title_:{state:!0},paper:{state:!0},shape:{state:!0},error:{state:!0},busy:{state:!0}},Ii.styles=_`
    :host {
      display: flex;
      flex-wrap: wrap;
      gap: 16px;
      align-items: flex-start;
    }
    canvas {
      width: min(240px, 100%);
      border-radius: 4px;
      box-shadow: 0 1px 2px rgba(0, 0, 0, 0.2), 0 8px 24px rgba(0, 0, 0, 0.16);
    }
    .set {
      flex: 1 1 200px;
      display: grid;
      gap: 12px;
    }
    label {
      display: grid;
      gap: 4px;
      font-size: 13px;
      color: var(--secondary-text-color);
    }
    input,
    select,
    button {
      font: inherit;
      font-size: 15px;
      color: var(--primary-text-color);
      background: var(--secondary-background-color, color-mix(in srgb, currentColor 5%, transparent));
      border: 1px solid var(--divider-color, color-mix(in srgb, currentColor 16%, transparent));
      border-radius: 10px;
      padding: 9px 11px;
      min-height: 40px;
      min-width: 0;
      width: 100%;
      box-sizing: border-box;
    }
    button {
      cursor: pointer;
    }
    button:disabled {
      opacity: 0.6;
    }
    :is(input, select, button):focus-visible {
      outline: 2px solid var(--primary-color);
      outline-offset: 2px;
    }
    p {
      margin: 0;
      font-size: 14px;
      color: var(--secondary-text-color);
    }
  `;I("af-year-poster",Ii);var F={displays:[],pages:[],dashboards:[],themes:[],pipelines:[[void 0,"der bevorzugte von Home Assistant"]],voicePages:!1,apps:[]},oe=(e,n)=>n.split(".").reduce((t,i)=>t?.[i],e),Oi=(e,n,t)=>{let[i,...s]=n.split("."),r={...e??{}};return s.length?(r[i]=Oi(r[i]??{},s.join("."),t),Object.keys(r[i]).length||delete r[i]):t===void 0||t===""?delete r[i]:r[i]=t,r},Ql,nm=()=>{if(customElements.get("ha-entity-picker"))return Promise.resolve(!0);let e=window;return e.loadCardHelpers?(Ql??=(async()=>{try{return await(await(await e.loadCardHelpers()).createCardElement({type:"entities",entities:[]})).constructor.getConfigElement?.(),await Promise.race([customElements.whenDefined("ha-entity-picker"),new Promise(i=>setTimeout(i,4e3))]),!!customElements.get("ha-entity-picker")}catch{return!1}})(),Ql):Promise.resolve(!1)},sm=["state","not_state","numeric","within_days","changed"],am=[{key:"condition",label:"Art",type:"select",options:[["state","Zustand ist"],["not_state","Zustand ist nicht"],["numeric","Zahl \xFCber/unter"],["changed","K\xFCrzlich ge\xE4ndert"],["within_days","Termin in den n\xE4chsten Tagen"],["any_state","Eine von mehreren ist"],["time","Uhrzeit von \u2013 bis"],["or","Mindestens eine von \u2026 (oder)"],["and","Alle von \u2026 (und)"],["not","Keine von \u2026 (nicht)"],["template","Vorlage (Jinja)"],["display","Nur auf Display \u2026"],["orientation","Nur im Hoch-/Querformat"]]},{key:"after",label:"ab",type:"text",placeholder:"05:00",when:e=>e.condition==="time"},{key:"before",label:"bis",type:"text",placeholder:"11:00",when:e=>e.condition==="time"},{key:"entity",label:"Entit\xE4t",type:"entity",when:e=>sm.includes(e.condition)},{key:"entities",label:"Entit\xE4ten",type:"entities",when:e=>e.condition==="any_state"},{key:"state",label:"Zustand",type:"text",placeholder:"on",when:e=>["state","not_state","any_state"].includes(e.condition)},{key:"minutes",label:"in den letzten \u2026 Minuten",type:"number",min:1,placeholder:"10",when:e=>e.condition==="changed"},{key:"state",label:"zu Zustand (optional)",type:"text",placeholder:"beliebig",when:e=>e.condition==="changed"},{key:"attribute",label:"Attribut (optional)",type:"text",when:e=>["state","not_state","numeric","within_days"].includes(e.condition)},{key:"above",label:"\xFCber",type:"number",when:e=>e.condition==="numeric"},{key:"below",label:"unter",type:"number",when:e=>e.condition==="numeric"},{key:"days",label:"Tage",type:"number",min:0,when:e=>e.condition==="within_days"},{key:"value_template",label:"Vorlage",type:"textarea",placeholder:"{{ is_state('person.alex', 'home') and now().hour >= 18 }}",help:"Erf\xFCllt bei true, on, Zahl \u2260 0",when:e=>e.condition==="template"},{key:"displays",label:"Displays",type:"multi",options:()=>F.displays,when:e=>e.condition==="display"},{key:"orientation",label:"Format",type:"select",options:[["landscape","Querformat"],["portrait","Hochformat"]],when:e=>e.condition==="orientation"},{key:"conditions",label:"",type:"conditions",when:e=>["and","or","not"].includes(e.condition)}],rm=e=>{let n=t=>Array.isArray(t)?t.join("/"):String(t??"");switch(e.condition){case"state":return`${e.entity??"\u2026"} = ${n(e.state)}`;case"not_state":return`${e.entity??"\u2026"} \u2260 ${n(e.state)}`;case"numeric":return`${e.entity??"\u2026"}${e.above!==void 0?` > ${e.above}`:""}${e.below!==void 0?` < ${e.below}`:""}`;case"changed":return a("{entity} ge\xE4ndert ({n} min)",{entity:e.entity??"\u2026",n:e.minutes??10});case"within_days":return a("{entity} in {n} Tagen",{entity:e.entity??"\u2026",n:e.days??0});case"any_state":return a("eine von {n} = {state}",{n:(e.entities??[]).length,state:n(e.state)});case"time":return a("Uhrzeit {from}\u2013{to}",{from:e.after??"\u2026",to:e.before??"\u2026"});case"or":case"and":case"not":return`${a({or:"oder",and:"und",not:"nicht"}[e.condition])} (${(e.conditions??[]).length})`;case"template":return a("Vorlage");case"display":return a("nur auf {names}",{names:(e.displays??[]).map(t=>F.displays.find(([i])=>i===t)?.[1]??t).join(", ")||"\u2026"});case"orientation":return e.orientation==="portrait"?a("nur Hochformat"):a("nur Querformat");default:return a("Bedingung")}},Ci=class extends z{constructor(){super();this.fields=[];this.value={};this.highlight="";this.openHelp=new Set;this.openItems=new Map;this.artsOpen=!1;this.unlocked=new Set;this.pickers=!!customElements.get("ha-entity-picker");this.filters=new Map;this.addEventListener("value-changed",t=>{t.composedPath()[0]!==this&&t.stopImmediatePropagation()})}nameControls(){for(let t of this.renderRoot.querySelectorAll(".field")){let i=t.querySelector(":scope > .lbl > label");if(!i)continue;[...t.querySelectorAll(":scope > .ctl :is(input, select, textarea, ha-entity-picker, ha-icon-picker)")].filter(r=>!r.closest(".item, .add")).forEach((r,o)=>{if(r.localName.startsWith("ha-"))return r.setAttribute("aria-label",i.textContent.trim());o===0?r.id=i.htmlFor:r.setAttribute("aria-labelledby",i.id)})}}updated(t){if(this.nameControls(),!t.has("highlight")||!this.highlight)return;let i=this.renderRoot.querySelector(`.field[data-key="${CSS.escape(this.highlight)}"]`);if(!i)return;let s=this.closest("details");s&&(s.open=!0),i.scrollIntoView({block:"center",behavior:"smooth"}),i.classList.remove("hl"),i.offsetWidth,i.classList.add("hl")}connectedCallback(){super.connectedCallback(),this.pickers||nm().then(t=>this.pickers=t)}emit(t){this.value=t,this.dispatchEvent(new CustomEvent("value-changed",{detail:{value:t}}))}set(t,i){this.emit(Oi(this.value,t,i))}ofPlatform(t){return this.filters.has(t)||this.filters.set(t,i=>this.hass?.entities?.[i.entity_id]?.platform===t),this.filters.get(t)}entityInput(t,i,s,r="",o){if(this.pickers&&this.hass)return p`<ha-entity-picker
        .hass=${this.hass}
        .value=${t??""}
        .includeDomains=${i}
        .entityFilter=${o?this.ofPlatform(o):void 0}
        allow-custom-entity
        @value-changed=${c=>s(c.detail.value||void 0)}
      ></ha-entity-picker>`;let l=`ents-${(i??["alle"]).join("-")}${o?`__${o}`:""}`,d=t?this.hass?.states[t]?.attributes.friendly_name:void 0;return p`<input
        list=${l}
        .value=${t??""}
        placeholder=${r||(i?`${i.join(", ")}.\u2026`:"entity_id")}
        @change=${c=>s(c.target.value.trim()||void 0)}
      />${d?p`<div class="hint">${d}</div>`:g}`}datalists(){if(this.pickers||!this.hass)return[];let t=new Set;(r=>r.forEach(o=>{(o.type==="entity"||o.type==="entities"||o.type==="autolist")&&t.add(("domains"in o&&o.domains||["alle"]).join("-")+("platform"in o&&o.platform?`__${o.platform}`:"")),o.type==="conditions"&&t.add("alle")}))(this.fields);let s=Object.keys(this.hass.states).sort();return[...t].map(r=>{let[o,l]=r.split("__"),d=o==="alle"?null:o.split("-"),c=s.filter(h=>(!d||d.includes(h.split(".")[0]))&&(!l||this.ofPlatform(l)({entity_id:h})));return p`<datalist id=${`ents-${r}`}>${c.map(h=>p`<option value=${h}>${this.hass.states[h].attributes.friendly_name??""}</option>`)}</datalist>`})}renderList(t,i,s){let r=this.openItems.get(t.key)??new Set(i.length<3&&!t.library?i.map((m,b)=>b):[]),o=m=>this.openItems=new Map(this.openItems).set(t.key,m),l=m=>{let b=new Set(r);b.has(m)?b.delete(m):b.add(m),o(b)},d=(m,b)=>{let f=[...i],[w]=f.splice(m,1);f.splice(m+b,0,w),o(new Set([...r].map(y=>y===m?m+b:y===m+b?m:y))),s(f)},c=m=>{o(new Set([...r].filter(b=>b!==m).map(b=>b>m?b-1:b))),s(i.filter((b,f)=>f!==m))},h=t.fields.some(m=>m.key==="enabled"&&m.type==="boolean"),u=m=>typeof m=="string"?{value:m}:m??{};return p`<div class="list">
      ${i.map(u).map((m,b)=>{let f=t.itemLabel?.(m,b)??`#${b+1}`,w=this.hass?.states[f]?ye(this.hass,f):a(f);return p`<div class="item ${r.has(b)?"open":""} ${h&&m.enabled===!1?"off":""}">
          <div class="item-head">
            <button class="item-title" aria-expanded=${r.has(b)?"true":"false"} @click=${()=>l(b)}>
              <span class="chev">${$("forward")}</span>${t.library&&m.image?p`<img src=${m.image} alt="" referrerpolicy="no-referrer" @load=${y=>y.target.hidden=!1} @error=${y=>y.target.hidden=!0} />`:g}<span>${w}</span>
            </button>
            <span class="tools">
              ${h?p`<label class="switch small" title=${a("Zeigen")}
                    ><input
                      type="checkbox"
                      aria-label=${`${a("Zeigen")}: ${w}`}
                      .checked=${m.enabled!==!1}
                      @change=${y=>s(i.map((k,v)=>v===b?{...u(k),enabled:y.target.checked}:k))}
                    /><span></span
                  ></label>`:g}
              <button title=${a("nach oben")} aria-label=${`${a("nach oben")}: ${w}`} ?disabled=${b===0} @click=${()=>d(b,-1)}>${$("back","up")}</button>
              <button title=${a("nach unten")} aria-label=${`${a("nach unten")}: ${w}`} ?disabled=${b===i.length-1} @click=${()=>d(b,1)}>${$("back","down")}</button>
              <button title=${a("entfernen")} aria-label=${`${a("entfernen")}: ${w}`} @click=${()=>c(b)}>${$("close")}</button>
            </span>
          </div>
          ${r.has(b)?p`<af-form
            .hass=${this.hass}
            .fields=${t.fields}
            .value=${m}
            @value-changed=${y=>s(i.map((k,v)=>v===b?y.detail.value:k))}
          ></af-form>`:g}
        </div>`})}
      ${t.library?p`<af-music-library
            .hass=${this.hass}
            .chosen=${i.map(m=>m.uri)}
            @pick=${m=>{let b=i.findIndex(f=>f.uri===m.detail.uri);b<0?s([...i,m.detail]):c(b)}}
          ></af-music-library>`:i.length>=(t.max??1/0)?g:p`<button
        class="add"
        @click=${()=>{o(new Set([...r,i.length])),s([...i,t.newItem?.()??{}])}}
      >+ ${a(t.addLabel??"Hinzuf\xFCgen")}</button>`}
    </div>`}renderField(t){let i=oe(this.value,t.key),s=!!this.inherit&&t.type!=="list"&&t.type!=="conditions",r=s&&i===void 0&&!this.unlocked.has(t.key),o=r?oe(this.inherit,t.key):i;if(t.type==="place")return p`<af-holiday-place .hass=${this.hass} .value=${F.holidays}></af-holiday-place>`;if(t.type==="poster")return p`<af-year-poster .theme=${F.theme} .hass=${this.hass} .options=${this.value}></af-year-poster>`;let l;switch(t.type){case"text":{let y=t.suggestions?.length?`sug-${t.key.replace(/\W/g,"-")}`:void 0;l=p`<input
            .value=${o??""}
            list=${y??g}
            placeholder=${a(t.placeholder??"")}
            @input=${k=>this.set(t.key,k.target.value||void 0)}
          />${y?p`<datalist id=${y}>${t.suggestions.map(([k,v])=>p`<option value=${k}>${a(v)}</option>`)}</datalist>`:g}`;break}case"textarea":l=p`<textarea rows="3" .value=${o??""} @input=${y=>this.set(t.key,y.target.value||void 0)}></textarea>`;break;case"number":l=p`<input
          type="number"
          .value=${o??""}
          min=${t.min??""}
          max=${t.max??""}
          step=${t.step??"any"}
          placeholder=${a(t.placeholder??"")}
          @input=${y=>{let k=y.target.value;this.set(t.key,k===""?void 0:Number(k))}}
        />`;break;case"boolean":l=p`<label class="switch"
          ><input type="checkbox" .checked=${o??t.default??!1} @change=${y=>this.set(t.key,y.target.checked)} /><span></span
        ></label>`;break;case"select":{let y=typeof t.options=="function"?t.options(this.value):t.options;if(t.pictures==="moment"){let k=E=>{let D=E==="icon"?void 0:E??Go(this.value,this.hass),j=Bo(D==="bins"?[String(this.value.title??"")]:[]);return E==="none"?p`<span class="mart none">–</span>`:Ko(D,this.value.icon,j.tones,j.sacks)},v=y.find(([E])=>E===o)??y[0],x=([E,D])=>p`<button type="button" class="pick ${o===E?"on":""}" aria-pressed=${o===E?"true":"false"} @click=${()=>this.set(t.key,E)}>${k(E)}<span>${a(D)}</span></button>`;l=p`<details class="arts" @toggle=${E=>this.artsOpen=E.target.open}>
            <summary>${k(o)}<span>${a(v[1])}</span></summary>
            ${this.artsOpen?p`<div class="artgrid">
                  ${y.slice(0,3).map(x)}
                  ${Gl.map(([E,D])=>p`<h4>${a(E)}</h4>${D.map(j=>x(y.find(([ee])=>ee===j)))}`)}
                </div>`:g}
          </details>`;break}if(t.pictures==="scene"){let k=F.mode??"dark",v=y.find(([x])=>x===o)??y[0];l=p`<details class="arts scenes">
            <summary><span>${a(v[1])}</span></summary>
            <div class="plain">
              ${y.filter(([x])=>!Fe(x)).map(([x,E])=>p`<button type="button" class="pick ${o===x?"on":""}" aria-pressed=${o===x?"true":"false"} @click=${()=>this.set(t.key,x)}>${a(E)}</button>`)}
            </div>
            <div style=${Ut(this.value.theme??F.theme??"signature",k,this.value.theme?{...F.colors,set:void 0}:F.colors)}>${Zt(o,x=>this.set(t.key,x),k)}</div>
          </details>`;break}if(t.pictures){l=p`<div class="pics">
            ${y.map(([k,v])=>p`<button type="button" class="pick ${o===k?"on":""}" aria-pressed=${o===k?"true":"false"} @click=${()=>this.set(t.key,k)}>
                ${Qa(k)}<span>${a(v)}</span>
              </button>`)}
          </div>`;break}l=p`<select
          @change=${k=>{let v=k.target.selectedIndex;this.set(t.key,y[v][0])}}
        >
          ${y.map(([k,v])=>p`<option ?selected=${o===k||o===void 0&&k===void 0}>${Ln(v)}</option>`)}
        </select>`;break}case"icon":l=customElements.get("ha-icon-picker")&&this.hass?p`<ha-icon-picker .hass=${this.hass} .value=${o??""} @value-changed=${y=>this.set(t.key,y.detail.value||void 0)}></ha-icon-picker>`:p`<div class="with-icon">
              <span class="preview">${C(o)}</span>
              <input .value=${o??""} placeholder=${a("mdi:\u2026 oder washer, car, bell \u2026")} @change=${y=>this.set(t.key,y.target.value||void 0)} />
            </div>`;break;case"color":l=p`<div class="with-icon">
          <input type="color" .value=${/^#[0-9a-f]{6}$/i.test(o??"")?o:"#f4b14a"} @input=${y=>this.set(t.key,y.target.value)} />
          <input .value=${o??""} placeholder=${a("Standard")} @change=${y=>this.set(t.key,y.target.value||void 0)} />
        </div>`;break;case"entity":l=this.entityInput(o,t.domains,y=>this.set(t.key,y),t.placeholder,t.platform);break;case"entities":{let y=Array.isArray(o)?o:[];l=p`<div class="chips">
            ${y.map(k=>p`<span class="chip">${this.hass?.states[k]?.attributes.friendly_name??k}<button title=${a("entfernen")} aria-label=${`${a("entfernen")}: ${this.hass?.states[k]?.attributes.friendly_name??k}`} @click=${()=>this.set(t.key,y.filter(v=>v!==k))}>${$("close")}</button></span>`)}
          </div>
          ${this.entityInput(void 0,t.domains,k=>k&&!y.includes(k)&&this.set(t.key,[...y,k]),a("Entit\xE4t hinzuf\xFCgen \u2026"))}`;break}case"multi":{let y=Array.isArray(o)?o:[];l=p`<div class=${t.pictures?"pics":"chips"}>
          ${t.options(this.value,this.hass).map(([k,v])=>p`<button
              class="pick ${y.includes(k)?"on":""}"
              aria-pressed=${y.includes(k)?"true":"false"}
              @click=${()=>this.set(t.key,y.includes(k)?y.filter(x=>x!==k):[...y,k])}
            >
              ${t.pictures?Qa(k):g}<span>${v}</span>
            </button>`)}
        </div>`;break}case"list":l=this.renderList(t,Array.isArray(o)?o:[],y=>this.set(t.key,y));break;case"object":l=p`<div class="nested">
          <af-form .hass=${this.hass} .fields=${t.fields} .value=${o??{}} @value-changed=${y=>this.set(t.key,Object.keys(y.detail.value).length?y.detail.value:void 0)}></af-form>
        </div>`;break;case"autolist":{let y=o==="auto",k=o===void 0||o===!1||o===t.offValue,v=y?"auto":k?"off":"list";l=p`<select
            @change=${x=>{let E=x.target.value;this.set(t.key,E==="auto"?"auto":E==="off"?t.offValue??void 0:[])}}
          >
            <option value="auto" ?selected=${v==="auto"}>${a(t.autoLabel??"Automatisch")}</option>
            <option value="list" ?selected=${v==="list"}>${a("Selbst ausw\xE4hlen")}</option>
            <option value="off" ?selected=${v==="off"}>${a("Aus")}</option>
          </select>
          ${v==="list"?t.fields?this.renderList({key:t.key,label:t.label,type:"list",fields:t.fields,itemLabel:x=>x.name??x.entity??a("Eintrag")},o,x=>this.set(t.key,x)):p`<af-form
                  .hass=${this.hass}
                  .fields=${[{key:"list",label:"",type:"entities",domains:t.domains}]}
                  .value=${{list:o}}
                  @value-changed=${x=>this.set(t.key,x.detail.value.list??[])}
                ></af-form>`:g}`;break}case"yaml":l=p`<textarea
          class="code"
          rows="8"
          .value=${o===void 0?"":Se(o,{lineWidth:100})}
          @change=${y=>{let k=y.target;try{this.set(t.key,k.value.trim()?$e(k.value):void 0),k.setCustomValidity("")}catch(v){k.setCustomValidity(String(v)),k.reportValidity()}}}
        ></textarea>`;break;case"conditions":l=this.renderList({key:t.key,label:t.label,type:"list",fields:am,addLabel:"Bedingung",itemLabel:y=>rm(y),newItem:()=>({condition:"state",state:"on"})},Array.isArray(o)?o:[],y=>this.set(t.key,y.length?y:void 0));break}let d="pictures"in t&&!!t.pictures,c=d||["list","object","autolist","yaml","conditions","textarea","entities"].includes(t.type),h=!!t.label&&(d||["list","object","conditions","entities","multi","autolist"].includes(t.type)),u=t.help?a(t.help):"",m=t.link?.(this.value),b=u.length<=70,f=b||this.openHelp.has(t.key),w=s?r?p`<button class="scope" title=${a("Gilt f\xFCr alle Displays \u2013 hier einen eigenen Wert einstellen")} @click=${()=>this.unlocked=new Set(this.unlocked).add(t.key)}>
            ${a("Nur hier anders")}
          </button>`:p`<button
            class="scope own"
            title=${a("Eigenen Wert entfernen \u2013 wieder wie alle Displays")}
            @click=${()=>{let y=new Set(this.unlocked);y.delete(t.key),this.unlocked=y,this.set(t.key,void 0)}}
          >
            ${a("nur hier")} ↺
          </button>`:g;return p`<div class="field ${c?"wide":""} ${r?"locked":""} ${s&&!r?"own":""}" data-key=${t.key}>
      ${t.label?p`<div class="lbl">
            <label id=${`l-${t.key}`} for=${`c-${t.key}`}>${a(t.label)}</label>
            ${u&&!b?p`<button
                  class="info ${f?"on":""}"
                  aria-expanded=${f?"true":"false"}
                  aria-label=${`${a("Hilfe")}: ${a(t.label)}`}
                  title=${a("Hilfe")}
                  @click=${()=>{let y=new Set(this.openHelp);y.has(t.key)?y.delete(t.key):y.add(t.key),this.openHelp=y}}
                >
                  ?
                </button>`:g}
          </div>`:g}
      <div class="ctl" role=${h?"group":g} aria-labelledby=${h?`l-${t.key}`:g}>${l}${w}</div>
      ${u&&f?p`<div class="help">${u}</div>`:g}
      ${m?p`<a class="more-link" href=${m.href} target="_blank" rel="noopener">${a(m.text)} ↗</a>`:g}
      ${t.type==="text"&&t.check?p`<af-feed-check .hass=${this.hass} .video=${t.check==="video"} .feed=${o??""}></af-feed-check>`:g}
      ${t.type==="entity"&&t.check==="airplay"?p`<af-airplay-pair .hass=${this.hass} .entity=${o??""}></af-airplay-pair>`:g}
    </div>`}render(){let t=this.fields.filter(s=>!s.when||s.when(this.value)),i=[...new Set([void 0,...t.map(s=>s.group)])].filter(s=>t.some(r=>r.group===s));return p`${this.datalists()}${i.map(s=>p`${s&&i.length>1?p`<h4>${a(s)}</h4>`:g}${t.filter(r=>r.group===s).map(r=>this.renderField(r))}`)}`}};Ci.properties={hass:{attribute:!1},fields:{attribute:!1},value:{attribute:!1},pickers:{state:!0},highlight:{attribute:!1},openHelp:{state:!0},openItems:{state:!0},artsOpen:{state:!0},inherit:{attribute:!1},unlocked:{state:!0}},Ci.styles=[Bl,jo,qt,_`
    /* Zeichnungen der Momente: ruhig, unter der Maus einmal in Bewegung */
    .arts {
      --af-ink: var(--primary-text-color, currentColor);
      --af-bg: var(--card-background-color, var(--s-card, #fff));
      --af-accent: var(--primary-color, #03a9f4);
      --af-good: #4c9a63;
      --af-alert: #d0453a;
      --af-cold: #4a90c2;
    }
    /* Bewegte Bilder: oben die schlichten Möglichkeiten, darunter die Galerie */
    .scenes .plain {
      display: flex;
      flex-wrap: wrap;
      gap: 6px;
      margin: 10px 0 14px;
    }
    .arts summary {
      display: flex;
      align-items: center;
      gap: 12px;
      cursor: pointer;
    }
    .arts summary .mart {
      flex: none;
      width: 56px;
    }
    .artgrid {
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(92px, 1fr));
      gap: 8px;
      max-height: 420px;
      margin-top: 10px;
      padding: 2px;
      overflow: auto;
    }
    .artgrid h4 {
      grid-column: 1 / -1;
      margin: 14px 2px 2px;
      font-size: 13px;
      font-weight: 600;
    }
    .artgrid .pick {
      display: grid;
      align-content: start;
      gap: 6px;
      padding: 10px 8px 8px;
      border-radius: 12px;
      font-size: 12px;
      line-height: 1.25;
      text-align: center;
      color: inherit;
    }
    .artgrid .pick.on {
      color: inherit;
      background: color-mix(in srgb, var(--primary-color, #03a9f4) 14%, transparent);
      border-color: var(--primary-color, #03a9f4);
    }
    .artgrid .mart,
    .mart.none {
      --own: 28px;
      box-sizing: border-box;
      padding: 0 8px;
    }
    .mart.none {
      display: grid;
      place-items: center;
      aspect-ratio: 1;
      font-size: 24px;
      opacity: 0.5;
    }
    .arts summary .mart *,
    .artgrid .pick:not(:hover, :focus-visible) .mart * {
      animation: none !important;
    }
    @media (prefers-reduced-motion: reduce) {
      .artgrid .mart * {
        animation: none !important;
      }
    }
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
    .item-title img {
      width: 32px;
      height: 32px;
      border-radius: 6px;
      object-fit: cover;
      flex: none;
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
    .more-link {
      grid-column: 1 / -1;
      justify-self: start;
      color: var(--primary-color);
      font-size: 13px;
      padding: 4px 0;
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
    /* lange Wörter („Mitteilungszentrale“) trennen, sonst liegt das ? auf dem Schalter */
    .lbl label {
      min-width: 0;
      overflow-wrap: break-word;
      hyphens: auto;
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
    /* Zwischenüberschrift langer Formulare */
    h4 {
      margin: 24px 0 4px;
      font-size: 14px;
      font-weight: 600;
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
  `];I("af-form",Ci);var Fi={key:"color",label:"Farbe",type:"select",options:[[void 0,"Standard"],["ink","Hell / Tinte"],["muted","Ged\xE4mpft"],["faint","Leise"],["accent","Akzent (Gold)"]]},as=(e,n)=>n.map(t=>{let i=Object.keys(e).find(s=>e[s].split(" ").some(r=>t.key===r||t.key.startsWith(`${r}.`)));return i?{...t,group:i}:t}),L={key:"label",label:"\xDCberschrift",type:"text"},rs=[["full","Gro\xDFes Cover in der Mitte"],["blend","Cover flie\xDFt in den Hintergrund"],["vinyl","Schallplatte gleitet aus der H\xFClle"],["stage","B\xFChne \u2013 das n\xE4chste Cover wartet dahinter"],["stage_blend","B\xFChne \u2013 ohne n\xE4chsten Titel flie\xDFt das Cover in den Hintergrund"]],os=[[void 0,"zeigen, wenn bekannt"],["end","erst in der letzten halben Minute"],["off","nicht zeigen"]],ls="Kommt aus der Warteschlange von Music Assistant \u2013 auch wenn du hier den Sonos- oder AirPlay-Player gew\xE4hlt hast. Bei Radio gibt es keinen.",K=e=>({key:"animate",label:"Bewegte Bilder",type:"select",options:[e,[!1,"aus \u2013 ruhige Bilder"]],help:"Steht still: nachts, auf E-Ink, bei \u201Eweniger Bewegung\u201C und wenn unter Design \u201ESolange eine Seite steht\u201C aus ist."}),ds={key:"color",label:"Farbe",type:"select",options:[[void 0,"automatisch"],["accent","Akzent"],["cold","K\xFChl (blau)"],["good","Gut (gr\xFCn)"],["alert","Warnung (rot)"],["ink","Hell / Tinte"],["muted","Ged\xE4mpft"]]},Jt=(e,n)=>({key:"form",label:"Form",type:"select",options:[[void 0,"wie der Stil"],...e],help:"Jeder Stil zeichnet diese Werte auf seine Art. Hier l\xE4sst sich eine andere Form w\xE4hlen; kleine Kacheln bleiben schlicht.",when:n}),Ye=(e,n)=>({key:"density",label:"Darstellung nach Gr\xF6\xDFe",type:"select",options:[[void 0,"automatisch (Standard)"],["compact","kompakt"],["normal","normal"],...e?[["full","ausf\xFChrlich"]]:[]],help:"Automatisch: kleine Kacheln zeigen nur das Wesentliche, gro\xDFe mehr.",when:n}),ir={key:"style",label:"Rahmen",type:"select",options:[[void 0,"Schlicht"],["card","Karte"]]},cs=e=>Object.values(e?.panels??{}).filter(n=>n.component_name==="lovelace").map(n=>[`/${n.url_path}`,n.title||(n.url_path==="lovelace"?a("\xDCbersicht"):n.url_path)]).sort((n,t)=>n[1].localeCompare(t[1])),ps=(e,n=F.dashboards)=>{let t=[["/","Standard-Dashboard von Home Assistant"],...n];return e&&!t.some(([i])=>i===e)&&t.push([e,e]),t},Jl=e=>!e||e==="/"?{href:"/",text:"In Home Assistant \xF6ffnen \u2013 dort der Stift oben rechts"}:/^\/(?!\/)/.test(e)?{href:`${e}${e.includes("?")?"&":"?"}edit=1`,text:"In Home Assistant bearbeiten"}:void 0,hs={key:"mute",label:"Themen ausblenden",type:"text",placeholder:"Fu\xDFball, Promi",help:"W\xF6rter mit Komma trennen. Kommt eins davon in Schlagzeile oder Anriss vor, erscheint die Meldung nicht. Es z\xE4hlt der Wortanfang: \u201EFu\xDFball\u201C trifft auch \u201EFu\xDFballspiel\u201C. Bis drei Buchstaben z\xE4hlt nur das ganze Wort."},us={key:"thumb",label:"Kleines Bild davor",type:"boolean",help:"Das Bild der Meldung, sofern die Quelle eins mitliefert."},ms={key:"age",label:"Alter der Meldung",type:"boolean",help:"Dahinter steht zum Beispiel \u201Evor 12 min\u201C."},Ni={key:"flow",label:"Ablauf",type:"select",options:[[void 0,"L\xE4uft durch"],["fade","Nacheinander einblenden"]],help:"Nacheinander: Immer nur eine Zeile, sie steht ruhig in der Mitte und blendet dann weich zur n\xE4chsten \xFCber. So laufen Nachrichten auch am Fernseher."},Mi={key:"interval",label:"Wechsel nach (s)",type:"number",min:3,max:120,placeholder:"8",help:"Passt eine Zeile nicht ganz ins Band, gleitet sie nach einer Lesepause einmal bis zum Ende und bleibt so lange stehen."},ge={key:"big_view",label:"Gro\xDFansicht beim Antippen",type:"boolean",default:!0,help:"Wirkt, wenn das Display es erlaubt (Ger\xE4t \u2192 Was darf man hier?). Eine eigene Aktion beim Antippen geht vor."},gs={...ge,help:"Wirkt, wenn das Display auf \u201EBedienen\u201C steht (Ger\xE4t \u2192 Was darf man hier?). Eine eigene Aktion beim Antippen geht vor."},ut=[{key:"action",label:"Aktion",type:"select",options:[[void 0,"keine"],["toggle","Ein/aus schalten"],["more_info","Details (HA-Dialog)"],["perform","Aktion/Skript ausf\xFChren"],["page","Seite zeigen"],["popup","Pop-up mit HA-Karte"],["pause","Wiedergabe anhalten/fortsetzen"],["dashboard","HA-Dashboard \xF6ffnen"]]},{key:"entity",label:"Entit\xE4t",type:"entity",when:e=>["toggle","more_info"].includes(e.action)},{key:"perform",label:"Aktion (domain.dienst)",type:"text",placeholder:"script.turn_on",suggestions:[["script.turn_on","Skript starten"],["scene.turn_on","Szene aktivieren"],["light.toggle","Licht umschalten"],["light.turn_off","Licht aus"],["cover.close_cover","Rollladen schlie\xDFen / Markise einfahren"],["cover.open_cover","Rollladen \xF6ffnen / Markise ausfahren"],["cover.toggle","Rollladen/Tor umschalten"],["vacuum.start","Sauger starten"],["vacuum.return_to_base","Sauger zur Station"],["media_player.media_play_pause","Wiedergabe/Pause"],["input_boolean.toggle","Helfer umschalten"]],when:e=>e.action==="perform"},{key:"entity",label:"Ziel-Entit\xE4t",type:"entity",when:e=>e.action==="perform"},{key:"data",label:"Daten (YAML, optional)",type:"yaml",when:e=>e.action==="perform"},{key:"page",label:"Seite",type:"select",options:()=>F.pages,when:e=>e.action==="page"},{key:"title",label:"Titel",type:"text",when:e=>e.action==="popup"},{key:"card",label:"Karte (YAML)",type:"yaml",help:"z. B. type: entities, entities: [light.kueche]",when:e=>e.action==="popup"},{key:"timeout",label:"Schlie\xDFt nach (s)",type:"number",min:5,max:600,placeholder:"30",when:e=>e.action==="popup"},{key:"confirm",label:"Vorher nachfragen",type:"boolean",help:"F\xFCr Tor, T\xFCrschloss & Co.",when:e=>["toggle","perform"].includes(e.action)}],Qe=[[void 0,"Schrift des Stils"],...Zr.map(e=>[e.id,`${e.name} \xB7 ${e.kind==="serif"?"Serife":"ohne Serife"}`])],fs=[["auto","Automatisch \u2013 hell bei Tag, dunkel nach Sonnenuntergang"],["light","Immer hell"],["dark","Immer dunkel"]],We=[["signature","Signatur des Stils"],["scene","Bewegtes Bild, passend zum Stil"],["none","Aus"],["particles","Schwebende Partikel"],["glitter","Glitzer"],["flow","Flie\xDFender Verlauf"],["hue","Farbwechsel"],["aurora","Polarlicht"],["bokeh","Lichtschimmer"],["mist","Nebel"],["lava","Lavalampe"],["waves","Wellen"],["fire","Kaminfeuer"],...Object.entries(me).map(([e,[n]])=>[e,n])],bs=[["soft","Ruhig \u2013 wachsen, einzeichnen, hochz\xE4hlen"],["spring","Federnd \u2013 mit leichtem Nachschwingen"],["fade","Einblenden \u2013 nur sanft erscheinen"],["off","Aus"]],ys=[["subtle","dezent \u2013 kurzer Weg"],["normal","normal"],["strong","kr\xE4ftig \u2013 voller Weg, Karten steigen weiter auf"],["stage","B\xFChne \u2013 gro\xDFer Auftritt aus der Tiefe"]],ks=[["off","aus \u2013 alle zugleich"],["soft","sanft"],["strong","deutlich"]],Pi=[["live","Lebendig \u2013 leise, passend zum Stil"],["breathe","Atmen \u2013 Kacheln leuchten nach 90 Sekunden ganz langsam"],["off","Stillstehen"]],Ee=e=>e.design?.chart_motion!=="off",Je=[["fade","\xDCberblenden"],["blur","Weich (Unsch\xE4rfe)"],["slide","Schieben"],["zoom","Zoom"],["cube","W\xFCrfel (3D)"],["flip","Umdrehen (3D)"],["page","Bl\xE4ttern"],["curtain","Vorhang"],["circle","Kreis aus der Mitte"],["rise","Aufsteigen (Karten nacheinander)"],["morph","Verwandeln (gleiche Kacheln gleiten an ihren neuen Platz)"],["depth","Tiefe (alt tritt zur\xFCck, neu kommt nach vorn)"],["light","Lichtkante (weicher Schein deckt auf)"],["cascade","Kaskade (Karten kommen einzeln)"],["random","Zuf\xE4llig \u2013 jedes Mal anders"]],Xt=[["samples","Beispielfotos (ab Werk, auch offline)"],["wikimedia","Wikimedia \u2013 Bild des Tages"],["art","Kunst \u2013 gemeinfreie Gem\xE4lde"],["nasa","Weltall \u2013 NASA"],["picsum","Zufallsfotos \u2013 Lorem Picsum"],["bing","Bing \u2013 Bild des Tages"],["none","keine"]];var om=()=>{let e=t=>+(t.lang!==Dn()),n={live:a("Livestream"),youtube:"YouTube"};return[...[...$o].sort((t,i)=>e(t)-e(i)).map(t=>[t.id==="tagesschau100"?void 0:t.id,`${t.id==="tagesschau100"?a("tagesschau in 100 Sekunden"):t.show} (${[t.lang.toUpperCase(),t.kind&&n[t.kind]].filter(Boolean).join(", ")})`]),["own",a("Eigene Adresse")]]},He={clock:[{key:"size",label:"Gr\xF6\xDFe",type:"select",options:[[void 0,"f\xFCllt das Feld"],["small","klein (Kopfzeile)"]]},{key:"font",label:"Schrift",type:"select",options:[[void 0,"Stil-Schrift"],["sans","Schlicht"]]},{key:"seconds",label:"Sekunden",type:"boolean"},{key:"style",label:"Darstellung",type:"select",options:[[void 0,"wie der Stil"],["flap","Fallblatt"],["plain","Ziffern"]]},Fi],date:[{key:"style",label:"Darstellung",type:"select",options:[[void 0,"Zeile"],["card","Karte"]]},{key:"format",label:"Format",type:"select",options:[[void 0,"Montag, 12. Oktober"],["short","Mo., 12. Okt."]]},{key:"size",label:"Schriftgr\xF6\xDFe",type:"number",min:10,max:120,placeholder:"26"},Fi],dayclock:[{key:"date",label:"Datum",type:"select",options:[[void 0,"mit Datum"],[!1,"ohne Datum"]]},{key:"time",label:"Uhrzeit klein dazu",type:"boolean"},Fi],text:[{key:"text",label:"Text",type:"textarea",help:"Darf Vorlagen enthalten, z. B. {{ states('sensor.aussen') }} \xB0C \u2013 wird live aktualisiert."},{key:"markdown",label:"Formatierung (Markdown)",type:"boolean",help:"# Titel, - Liste, **fett**, *Akzent*, [mdi:icon], --- Linie"},{key:"typewriter",label:"Schreibmaschine",type:"boolean",help:"Text erscheint Zeichen f\xFCr Zeichen, bei jeder \xC4nderung neu",when:e=>!e.markdown},{key:"style",label:"Stil",type:"select",options:[[void 0,"Flie\xDFtext"],["label","\xDCberschrift klein"],["title","Titel"],["big","Gro\xDF"],["huge","Riesig (f\xFCllt das Feld)"]]},{key:"size",label:"Schriftgr\xF6\xDFe",type:"number",min:10,max:200},{key:"icon",label:"Icon",type:"icon"},Fi],headline:[{key:"text",label:"Schlagzeile",type:"textarea",help:"Eine kurze Aussage \u2013 darf Vorlagen enthalten, z. B. {{ states('sensor.aussen') }} \xB0C."},{key:"subtitle",label:"Zeile darunter",type:"text",help:"Klein unter der Schlagzeile, darf ebenfalls Vorlagen enthalten."},{key:"size",label:"Gr\xF6\xDFe",type:"select",options:[[void 0,"gro\xDF"],["huge","riesig (f\xFCllt die Kachel)"]],help:"H\xF6chstens drei Zeilen \u2013 die Schrift passt sich der Kachel an."},{key:"accent",label:"Schlagzeile in Akzentfarbe",type:"boolean"},{key:"icon",label:"Icon",type:"icon"}],chart:[L,{key:"entities",label:"Entit\xE4ten",type:"list",addLabel:"Entit\xE4t hinzuf\xFCgen",itemLabel:e=>e.name||e.entity||"Entit\xE4t",newItem:()=>({}),fields:[{key:"entity",label:"Entit\xE4t",type:"entity"},{key:"name",label:"Name",type:"text",placeholder:"automatisch"},ds]},{key:"kind",label:"Darstellung",type:"select",options:[[void 0,"Linie"],["area","Fl\xE4che"],["bar","Balken"]]},{key:"hours",label:"Zeitraum (Stunden)",type:"number",min:1,placeholder:"24",help:"168 = eine Woche, 720 = 30 Tage"},{key:"period",label:"Ein Balken je",type:"select",options:[[void 0,"automatisch"],["hour","Stunde"],["day","Tag"]],when:e=>e.kind==="bar"},{key:"value",label:"Aktuellen Wert zeigen",type:"boolean",default:!0,when:e=>e.kind!=="bar"},{key:"min",label:"Achse von",type:"number",placeholder:"automatisch"},{key:"max",label:"Achse bis",type:"number",placeholder:"automatisch"},{key:"unit",label:"Einheit",type:"text",placeholder:"automatisch"},{key:"decimals",label:"Nachkommastellen",type:"number",min:0,max:4},ir],gauge:[{key:"entity",label:"Entit\xE4t",type:"entity"},{key:"attribute",label:"Attribut",type:"text"},{key:"name",label:"Name",type:"text",placeholder:"automatisch"},{key:"icon",label:"Icon",type:"icon"},{key:"kind",label:"Form",type:"select",options:[[void 0,"Ring"],["half","Halbkreis"]]},{key:"min",label:"Minimum",type:"number",placeholder:"0"},{key:"max",label:"Maximum",type:"number",placeholder:"100"},{key:"unit",label:"Einheit",type:"text",placeholder:"automatisch"},{key:"decimals",label:"Nachkommastellen",type:"number",min:0,max:4},ds,{key:"severity",label:"Farbe ab Wert",type:"list",addLabel:"Stufe hinzuf\xFCgen",itemLabel:e=>a("ab {n}",{n:e.from??"?"}),newItem:()=>({from:0,color:"good"}),fields:[{key:"from",label:"ab Wert",type:"number"},ds]},ir],image:[{key:"url",label:"Bild-Link",type:"text",placeholder:"https://\u2026, /local/bild.jpg oder media-source://\u2026",help:"Darf eine Vorlage sein, z. B. /local/{{ states('input_select.motiv') }}.jpg"},{key:"entity",label:"\u2026 oder Bild einer Entit\xE4t",type:"entity",when:e=>!e.url,help:"Person, image.*, Kamera, Medienplayer \u2026"},{key:"fit",label:"Einpassen",type:"select",options:[[void 0,"F\xFCllen (zuschneiden)"],["contain","Ganz zeigen"]]},{key:"refresh",label:"Neu laden alle (s)",type:"number",min:0,placeholder:"nie"},{key:"caption",label:"Bildunterschrift",type:"text",help:"Darf eine Vorlage sein."},{key:"radius",label:"Eckenradius (px)",type:"number",min:0,placeholder:"28"}],weather:[{key:"entity",label:"Wetter",type:"entity",domains:["weather"]},{key:"animate",label:"Bewegtes Wetter",type:"select",options:[[void 0,"an \u2013 Regen f\xE4llt, Blitze zucken, Wolken ziehen"],[!1,"aus \u2013 ruhige Symbole"]],help:"Die Wettersymbole bewegen sich je nach Wetter (das gro\xDFe Bild auch mit dem Wind). Nie bei still, E-Ink und \u201Eweniger Bewegung\u201C."},{key:"variant",label:"Darstellung",type:"select",options:[[void 0,"Jetzt (gro\xDF)"],["card","Karte mit 4 Stunden"],["hourly","N\xE4chste Stunden"],["daily","N\xE4chste Tage"],["rain","Regen-Vorschau"],["line","Eine Zeile"]]},{key:"name",label:"Ortsname",type:"text",when:e=>e.variant==="card"},{key:"hours",label:"Stunden",type:"number",min:2,max:48,when:e=>e.variant==="hourly"||e.variant==="rain"},{key:"days",label:"Tage",type:"number",min:1,max:7,when:e=>e.variant==="daily"},{key:"rain_sensor",label:"Regensensor",type:"entity",domains:["binary_sensor"],when:e=>e.variant==="rain"},{key:"threshold",label:"Regen ab %",type:"number",min:0,max:100,when:e=>e.variant==="rain"},Jt([["plain","Schlicht"]],e=>!e.variant),Jt([["curve","Kurve"],["columns","S\xE4ulen"],["cells","Kacheln"],["table","Fahrplan"],["beads","Perlenschnur"],["pins","St\xE4be"],["bubbles","Blasen"],["fader","Schieberegler"],["ruler","Skala"],["dots","Leuchtpunkte"],["flaps","Klappbl\xE4tter"],["fields","Farbfelder"],["layers","Papierlagen"],["stars","Sternbild"]],e=>e.variant==="hourly"),Jt([["bars","Balken"],["columns","S\xE4ulen"],["cells","Kacheln"],["menu","Speisekarte"],["board","Abfahrtstafel"],["fields","Farbfelder"],["layers","Papierlagen"],["orbits","Bahnen"]],e=>e.variant==="daily"),{...L,when:e=>e.variant==="hourly"||e.variant==="daily"},Ye(!0,e=>!e.variant)],value:[{key:"entity",label:"Entit\xE4t",type:"entity"},{key:"attribute",label:"Attribut",type:"text"},{key:"name",label:"Name",type:"text"},{key:"style",label:"Darstellung",type:"select",options:[[void 0,"Schlicht"],["card","Karte"],["huge","Riesig (f\xFCllt das Feld)"]]},Ye(!1,e=>!e.style),{...L,when:e=>e.style==="card"},{key:"icon",label:"Icon",type:"icon"},{key:"unit",label:"Einheit",type:"text",placeholder:"automatisch"},{key:"decimals",label:"Nachkommastellen",type:"number",min:0,max:4},{key:"cold",label:"Kalt unter",type:"number",help:"Wert wird blau, wenn er darunter liegt."},{key:"sub",label:"Unterzeile",type:"object",when:e=>e.style==="card",fields:[{key:"entity",label:"Entit\xE4t",type:"entity"},{key:"suffix",label:"Text danach",type:"text",placeholder:"% Luftfeuchte"}]},{key:"secondary",label:"Weitere Werte",type:"list",when:e=>e.style==="card",addLabel:"Wert",itemLabel:e=>e.name??e.entity??"Wert",fields:[{key:"name",label:"Name",type:"text"},{key:"entity",label:"Entit\xE4t",type:"entity"},{key:"decimals",label:"Nachkommastellen",type:"number",min:0,max:4}]},K([void 0,"an \u2013 das Thermometer steigt auf den Wert"])],rooms:[Ye(!1),gs,{key:"rooms",label:"R\xE4ume",type:"list",addLabel:"Raum",itemLabel:e=>e.name??"Raum",fields:[{key:"name",label:"Name",type:"text"},{key:"temperature",label:"Temperatur",type:"entity",domains:["sensor","climate"]},{key:"humidity",label:"Luftfeuchte",type:"entity",domains:["sensor"]},{key:"climate",label:"Heizung",type:"entity",domains:["climate"]},{key:"windows",label:"Fenster",type:"entities",domains:["binary_sensor"]}]},Jt([["rows","Zeilen"],["columns","S\xE4ulen"],["pins","St\xE4be"],["dots","Leuchtpunkte"],["towers","T\xFCrme"],["fader","Schieberegler"],["levels","F\xFCllst\xE4nde"],["capsule","Glaskapseln"],["bars","Balken"],["ledger","Speisekarte"],["blocks","Blockzeilen"],["flaps","Klappbl\xE4tter"],["letter","Brief in S\xE4tzen"],["press","Zeitungsspalten"],["mosaic","Mosaik"],["glow","Lichtscheine"],["baubles","Kugeln"],["houses","H\xE4uschen"],["quiet","Schlicht"]],e=>!e.columns),{key:"advice",label:"Luftfeuchte bewerten (l\xFCften, zu trocken)",type:"boolean"},{key:"cold",label:"Kalt unter \xB0C",type:"number",placeholder:"16"},{key:"warm",label:"Warm \xFCber \xB0C",type:"number",placeholder:"26"},{key:"columns",label:"Spalten",type:"number",min:1,max:6,placeholder:"3"},K([void 0,"an \u2013 bei hoher Feuchte perlen Tropfen"])],status:[L,{key:"windows",label:"Offene Fenster & T\xFCren",type:"autolist",autoLabel:"Alle Fenster- und T\xFCrsensoren",fields:[{key:"entity",label:"Sensor",type:"entity",domains:["binary_sensor"]},{key:"name",label:"Name",type:"text"},{key:"room",label:"Raum",type:"text"}]},{key:"appliances",label:"Laufende Ger\xE4te",type:"list",addLabel:"Ger\xE4t",itemLabel:e=>e.name??e.entity??"Ger\xE4t",fields:[{key:"entity",label:"L\xE4uft-Entit\xE4t",type:"entity"},{key:"name",label:"Name",type:"text"},{key:"icon",label:"Icon",type:"icon"}]},{key:"lights",label:"Lichter an",type:"select",options:[["auto","z\xE4hlen"],[void 0,"nicht zeigen"]]},{key:"waste",label:"M\xFCllkalender",type:"entity",domains:["calendar"]},{key:"waste_days",label:"M\xFCll zeigen ab Tagen",type:"number",min:0,max:7,placeholder:"2"},{key:"max",label:"H\xF6chstens Eintr\xE4ge",type:"number",min:1,max:10,placeholder:"5"},{key:"calm_title",label:"Text wenn alles ruhig",type:"text",placeholder:"Alles ruhig"},K([void 0,"an \u2013 Fenster und T\xFCren gehen auf, die Tonne klappert"])],calendar:[{key:"entity",label:"Kalender",type:"entity",domains:["calendar"]},{key:"variant",label:"Darstellung",type:"select",options:[[void 0,"Karte"],["line","Zeile"]]},{key:"waste",label:"Ist M\xFCllkalender",type:"boolean"},{key:"days",label:"Nur zeigen bis Tage",type:"number",min:0},L,{key:"icon",label:"Icon",type:"icon"},K([void 0,"an \u2013 das Kalenderblatt bl\xE4ttert um, die Tonne rollt an die Stra\xDFe"])],infoline:[{key:"items",label:"Teile",type:"list",addLabel:"Teil",itemLabel:e=>e.name??e.text??{weather:"Wetter",calendar:"Termin",entity:"Wert",text:"Text",waste:"M\xFClltonnen",status:"Hinweis",device:"Ger\xE4t",media:"Wiedergabe",agenda:"N\xE4chster Termin"}[e.type]??"Teil",newItem:()=>({type:"entity"}),fields:[{key:"type",label:"Art",type:"select",options:[["weather","Wetter"],["calendar","Termin"],["waste","M\xFClltonnen (im Wechsel)"],["entity","Wert"],["text","Text"],["status","Hinweis \u2013 nur wenn zutreffend (z. B. Regen)"],["device","Ger\xE4t l\xE4uft \u2013 mit Restzeit"],["media","Wiedergabe (z. B. Apple TV)"],["agenda","N\xE4chster Termin"]]},{key:"entity",label:"Entit\xE4t",type:"entity",when:e=>!["text","waste","media"].includes(e.type)},{key:"entities",label:"Player",type:"entities",domains:["media_player"],when:e=>e.type==="media"},{key:"entities",label:"Kalender",type:"entities",domains:["calendar"],help:"Leer = die ersten Kalender automatisch",when:e=>e.type==="agenda"},{key:"hours",label:"Termine der n\xE4chsten \u2026 Stunden",type:"number",min:1,max:72,placeholder:"24",when:e=>e.type==="agenda"},{key:"state",label:"Zeigen bei Zustand",type:"text",placeholder:"on",when:e=>e.type==="status"},{key:"state",label:"L\xE4uft bei Zustand",type:"text",placeholder:"on, run, running \u2026",help:"Leer = \xFCbliche \u201El\xE4uft\u201C-Zust\xE4nde",when:e=>e.type==="device"},{key:"text",label:"Text",type:"text",placeholder:"Es regnet",when:e=>e.type==="status"},{key:"remaining",label:"Restzeit oder Endzeit",type:"entity",domains:["sensor"],when:e=>e.type==="device"},{key:"progress",label:"Fortschritt %",type:"entity",domains:["sensor"],when:e=>e.type==="device"},{key:"detail",label:"Zusatz",type:"entity",help:"z. B. aktueller Raum des Saugers",when:e=>e.type==="device"},{key:"show_end",label:"Endzeit statt Restzeit",type:"boolean",when:e=>e.type==="device"},{key:"list",label:"Nur wenn eine davon an ist",type:"list",addLabel:"Entit\xE4t",help:"z. B. Fenster \u2013 die offenen werden genannt",itemLabel:e=>e.name??e.entity??"Entit\xE4t",newItem:()=>({}),fields:[{key:"entity",label:"Entit\xE4t",type:"entity",domains:["binary_sensor","input_boolean","switch"]},{key:"name",label:"Name",type:"text"}],when:e=>e.type==="status"},{key:"show_if",label:"Nur zeigen, wenn",type:"conditions"},{key:"days",label:"Nur wenn in Tagen",type:"number",when:e=>e.type==="calendar"},{key:"days",label:"Tonnen der n\xE4chsten \u2026 Tage",type:"number",min:0,placeholder:"7",when:e=>e.type==="waste"},{key:"bins",label:"Tonnen",type:"list",addLabel:"Tonne",help:"Leer = alle M\xFCll-Sensoren (\u2026_tage) automatisch",itemLabel:e=>e.name??e.entity??"Tonne",newItem:()=>({}),fields:[{key:"name",label:"Name",type:"text"},{key:"entity",label:"Tage-Sensor",type:"entity",domains:["sensor"]},{key:"color",label:"Farbe",type:"color"}],when:e=>e.type==="waste"},{key:"name",label:"Name",type:"text",when:e=>["entity","device","media"].includes(e.type)},{key:"icon",label:"Icon",type:"icon",when:e=>["entity","status","device","media","agenda"].includes(e.type)},{key:"text",label:"Text",type:"text",when:e=>e.type==="text"}]},K([void 0,"an \u2013 Kalenderblatt, Tonnen und Musik bewegen sich"])],camera:[{key:"entity",label:"Kamera",type:"entity",domains:["camera","image"],when:e=>!e.url},{key:"url",label:"\u2026 oder Webcam-Link",type:"text",placeholder:"https://\u2026 (Bild, MJPEG, .m3u8 oder YouTube)",suggestions:yi,help:"\xD6ffentliche Kamera statt HA-Kamera \u2013 Vorschl\xE4ge per Klick ins Feld"},{key:"mode",label:"Modus",type:"select",options:[[void 0,"Live"],["snapshot","Standbild"]],when:e=>!e.url},{key:"refresh",label:"Standbild neu laden (s)",type:"number",min:0,when:e=>!e.url&&e.mode==="snapshot"},{key:"refresh",label:"Bild neu laden (s)",type:"number",min:10,placeholder:"60",when:e=>!!e.url},{key:"title",label:"Bildunterschrift",type:"text"},{key:"text",label:"Text aus Entit\xE4t",type:"entity",help:"z. B. KI-Analyse der Kamera"},{key:"radius",label:"Eckenradius",type:"number",min:0,max:60,placeholder:"28"},ge,{key:"camera_hd",label:"Kamera in gro\xDF",type:"entity",domains:["camera"],when:e=>!e.url&&e.big_view!==!1,help:"F\xFCr die Gro\xDFansicht, z. B. der Stream in Hochaufl\xF6sung. Leer = wie oben."},{key:"actions",label:"Kn\xF6pfe in der Gro\xDFansicht",type:"list",when:e=>e.big_view!==!1,addLabel:"Knopf hinzuf\xFCgen",itemLabel:e=>e.name||e.perform||e.entity||a("Knopf"),newItem:()=>({action:"toggle"}),fields:[{key:"name",label:"Name",type:"text",placeholder:"z. B. T\xFCr \xF6ffnen"},{key:"icon",label:"Symbol",type:"text",placeholder:"mdi:door-open"},...ut],help:"Z. B. Licht oder T\xFCr\xF6ffner. Zu sehen, wenn das Display auf \u201EBedienen\u201C steht. Schloss, Garage, Tor und Alarmanlage fragen immer erst nach."}],pet:[{key:"name",label:"Name",type:"text",placeholder:"Polly"},{key:"visits",label:"Z\xE4hler \u201Eheute\u201C",type:"entity",domains:["sensor","counter"],help:"z. B. Katzenklo-Besuche, setzt sich t\xE4glich zur\xFCck"},{key:"unit",label:"Bezeichnung",type:"text",placeholder:"Besuche heute"},{key:"days",label:"Verlauf (Tage)",type:"number",min:0,max:31,placeholder:"7"},{key:"icon",label:"Icon",type:"icon"},L],balance:[{key:"energy",label:"Aus dem Energie-Dashboard",type:"multi",options:()=>[["power",a("Strom")],["gas",a("Gas")],["water",a("Wasser")]],help:"Z\xE4hler und Kosten kommen aus dem Energie-Dashboard von Home Assistant. Eigene Gruppen weiter unten ersetzen den Strom."},{key:"gas.entity",label:"Gasz\xE4hler",type:"entity",domains:["sensor"],help:"Nur n\xF6tig, wenn er nicht im Energie-Dashboard steht."},{key:"gas.kwh",label:"Gas: kWh je m\xB3",type:"number",min:0,step:.01,placeholder:"z. B. 10,8",help:"Brennwert mal Zustandszahl, beides steht auf der Gasrechnung. Dann erscheint der Verbrauch in kWh statt in m\xB3.",when:e=>!!e.gas?.entity||!!e.energy?.includes("gas")},{key:"gas.price",label:"Gas: Preis",type:"number",min:0,step:1e-4,help:"Je m\xB3. Z\xE4hlt der Z\xE4hler in kWh oder steht oben ein Wert f\xFCr kWh je m\xB3: je kWh.",when:e=>!!e.gas?.entity&&!e.gas.cost},{key:"gas.cost",label:"Gas: Kosten-Z\xE4hler",type:"entity",domains:["sensor"],help:"Statt des Preises: ein Sensor, der die Kosten z\xE4hlt.",when:e=>!!e.gas?.entity},{key:"water.entity",label:"Wasserz\xE4hler",type:"entity",domains:["sensor"],help:"Nur n\xF6tig, wenn er nicht im Energie-Dashboard steht."},{key:"water.price",label:"Wasser: Preis je m\xB3",type:"number",min:0,step:1e-4,help:"Am besten mit Abwasser.",when:e=>!!e.water?.entity&&!e.water.cost},{key:"water.cost",label:"Wasser: Kosten-Z\xE4hler",type:"entity",domains:["sensor"],help:"Statt des Preises: ein Sensor, der die Kosten z\xE4hlt.",when:e=>!!e.water?.entity},{key:"switch_hour",label:"Heute ab (Uhr)",type:"number",min:0,max:24,placeholder:"18",help:"Davor zeigt die Bilanz den Vortag"},{key:"groups",label:"Gruppen (YAML)",type:"yaml",help:`- label: Strom
  rows:
    - {name: Wohnung, entity: sensor.\u2026, price: 0.37}
    - {name: Trockner, entity: sensor.\u2026, cost: sensor.\u2026, hide_zero: true}`},{key:"period",label:"Zeitraum",type:"select",options:[[void 0,"Tag (gestern, ab \u201EHeute ab\u201C der laufende)"],["week","Woche (R\xFCckblick, sonntags ab \u201EHeute ab\u201C die laufende)"]]},{key:"profile.entity",label:"Stundenverlauf: Verbrauch",type:"entity",domains:["sensor"],help:"Z\xE4hler (kWh) \u2013 zeigt, wann wie viel Strom lief. Leer = der Strom aus dem Energie-Dashboard, wenn er oben gew\xE4hlt ist"},{key:"profile.solar",label:"Stundenverlauf: PV",type:"entity",domains:["sensor"],help:"Erzeugung (kWh) \u2013 wird dar\xFCbergelegt"},{key:"compare",label:"Vergleich mit dem Durchschnitt",type:"boolean",default:!0,help:"Tagesbilanz: \xD8 der 7 Tage davor, Wochenr\xFCckblick: \xD8 der 4 Wochen davor"},L],qr:[{key:"ssid",label:"Netzname (SSID)",type:"text"},{key:"password",label:"Passwort",type:"text"},{key:"encryption",label:"Verschl\xFCsselung",type:"select",options:[[void 0,"WPA/WPA2/WPA3"],["WEP","WEP"],["nopass","Offen"]]},{key:"hidden",label:"Verstecktes Netz",type:"boolean"},{key:"show_password",label:"Passwort zus\xE4tzlich als Text",type:"boolean"},{key:"hint",label:"Hinweis",type:"text",placeholder:"Handy-Kamera auf den Code halten"},{key:"image",label:"Eigenes QR-Bild",type:"text",placeholder:"/local/gaeste-wlan.png",help:"Statt Netzname und Passwort ein fertiges QR-Bild, z. B. aus der Fritzbox (Link oder data:image/\u2026)"},L],job:[L,{key:"title",label:"Name des Auftrags",type:"entity"},{key:"progress",label:"Fortschritt (%)",type:"entity",domains:["sensor"]},{key:"picture",label:"Zeichnung",type:"select",options:[[void 0,"automatisch \u2013 3D-Drucker, wenn Schichten gew\xE4hlt sind"],["printer","3D-Drucker"],[!1,"keine"]]},{key:"remaining",label:"Restzeit",type:"entity",domains:["sensor"]},{key:"end",label:"Endzeit",type:"entity",domains:["sensor"]},{key:"layer",label:"Schicht",type:"entity",domains:["sensor"]},{key:"layers",label:"Schichten gesamt",type:"entity",domains:["sensor"]},{key:"status",label:"Status",type:"entity"},{key:"temps",label:"Temperaturen",type:"list",addLabel:"Temperatur",itemLabel:e=>e.name??"Temperatur",newItem:()=>({}),fields:[{key:"name",label:"Name",type:"text"},{key:"entity",label:"Entit\xE4t",type:"entity",domains:["sensor"]}]},K([void 0,"an \u2013 der Druckkopf f\xE4hrt, das Teil w\xE4chst"])],summary:[{key:"style",label:"Darstellung",type:"select",options:[[void 0,"Ohne Rahmen"],["card","Karte"]]},{key:"size",label:"Schriftgr\xF6\xDFe Punkte (px)",type:"number",min:14,max:40,placeholder:"22"},L],newsvideo:[L,{key:"source",label:"Sendung",type:"select",options:om,help:"Die neueste Ausgabe, stumm und in Dauerschleife. Lange Sendungen machen beim n\xE4chsten Mal dort weiter, wo sie aufgeh\xF6rt haben. Am zuverl\xE4ssigsten laufen Podcasts und Livestreams; YouTube verlangt auf manchen Tablets eine Anmeldung, dann bleibt das Vorschaubild stehen."},{key:"address",label:"Eigene Video-Adresse",type:"text",check:"video",placeholder:"https://\u2026",help:"Video-Podcast (RSS), Videodatei (.mp4), Livestream (.m3u8) oder YouTube: ein Video, eine Playlist, ein Kanal wie youtube.com/@name (das neueste Video) oder youtube.com/@name/live (was er gerade sendet).",when:e=>e.source==="own"},{key:"layout",label:"Anordnung",type:"select",options:[[void 0,"Schlagzeilen neben dem Video"],["below","Schlagzeilen unter dem Video"],["fullscreen","Bildschirmf\xFCllend (nur Video, bis an die R\xE4nder)"]]},{key:"headlines",label:"Schlagzeilen dazu",type:"boolean",default:!0,when:e=>e.layout!=="fullscreen"},{key:"until_end",label:"Weiter erst nach dem Video",type:"boolean",help:"Die Seite bleibt, bis das Video zu Ende ist \u2013 statt nach ihrer festen Dauer (Livestreams h\xF6chstens 5 Minuten). Spielt das Ger\xE4t nicht ab, geht es gleich weiter."},{key:"feeds",label:"Quellen der Schlagzeilen",type:"list",addLabel:"Quelle",help:"Leer = passend zur Sendung.",itemLabel:e=>je.find(([n])=>n===e.value)?.[1]??e.value??"Quelle",newItem:()=>({value:"tagesschau"}),fields:[{key:"value",label:"Quelle",type:"text",check:"feed",suggestions:je,placeholder:"tagesschau \u2026 oder https://\u2026"}],when:e=>e.headlines!==!1&&e.layout!=="fullscreen"},{key:"max",label:"Schlagzeilen",type:"number",min:1,max:12,placeholder:"5",when:e=>e.headlines!==!1&&e.layout!=="fullscreen"},ge],news:[{key:"variant",label:"Darstellung",type:"select",options:[[void 0,"Gro\xDFbild mit Schlagzeile"],["list","Liste mit Vorschaubildern"],["ticker","Laufband"]]},{key:"feeds",label:"Quellen",type:"list",addLabel:"Quelle",help:"Vorschlag w\xE4hlen (z. B. bbc, guardian, tagesschau) oder die Adresse eines beliebigen RSS-/Atom-Feeds eintragen. Leer = Quellen in der Sprache der Anzeige.",itemLabel:e=>je.find(([n])=>n===e.value)?.[1]??e.value??"Quelle",newItem:()=>({value:Ve()[0]}),fields:[{key:"value",label:"Quelle",type:"text",check:"feed",suggestions:je,placeholder:"bbc, tagesschau \u2026 oder https://\u2026"}]},{key:"interleave",label:"Quellen mischen",type:"boolean",help:"Reihum aus allen Quellen, und jeder Durchlauf bringt andere Schlagzeilen \u2013 sonst immer die neuesten zuerst, egal von wem."},hs,{key:"interval",label:"Wechsel nach (s)",type:"number",min:5,placeholder:"14",when:e=>!e.variant},{key:"qr",label:"QR-Code zum Artikel",type:"boolean",when:e=>!e.variant,help:"Klein in der Ecke, ohne Antippen \u2013 zum Weiterlesen am Handy, auch am Fernseher."},{key:"max",label:"Meldungen",type:"number",min:1,max:30,placeholder:"8"},{...us,when:e=>e.variant==="ticker"},{...ms,when:e=>e.variant==="ticker"},{...Ni,when:e=>e.variant==="ticker"},{...Mi,when:e=>e.variant==="ticker"&&e.flow==="fade"},{key:"speed",label:"Tempo (px/s)",type:"number",min:10,max:200,placeholder:"45",when:e=>e.variant==="ticker"&&e.flow!=="fade"},L,ge],today:[{key:"calendars",label:"Kalender",type:"entities",domains:["calendar"],help:"Leer = die ersten Kalender automatisch"},{key:"weather",label:"Wetter",type:"entity",domains:["weather"]},Jt([["cards","Karten"],["line","Zeitstrahl"],["sheet","Kalenderblatt"],["hero","N\xE4chster Termin gro\xDF"],["menu","Speisekarte"],["letter","Brief in S\xE4tzen"],["board","Abfahrtstafel"],["fields","Farbfelder"],["layers","Papierlagen"],["dial","Tageskreis"]]),L,K([void 0,"an \u2013 Kalenderblatt und M\xFClltonnen bewegen sich"])],daily:[{key:"kind",label:"Inhalt",type:"select",options:[[void 0,"Wikipedia-Artikel des Tages"],["quote","Zitat"]]},{key:"language",label:"Wikipedia-Sprache",type:"select",options:[[void 0,"wie die Anzeige"],["de","Deutsch"],["en","English"],["sv","Svenska"]],help:"Einen \u201EArtikel des Tages\u201C gibt es nur in diesen Sprachen.",when:e=>e.kind!=="quote"},{key:"source",label:"Quelle",type:"select",options:[[void 0,"wie die Anzeige"],["wikiquote","Wikiquote \xB7 Deutsch, Zitat der Woche"],["zenquotes","ZenQuotes \xB7 English, quote of the day"]],when:e=>e.kind==="quote"},{key:"image",label:"Bild",type:"select",options:[[void 0,"Mit Bild"],[!1,"Ohne Bild"]],when:e=>e.kind!=="quote"},L],holidays:[{key:"place",label:"Land und Region",type:"place"},{key:"show",label:"Seite zeigen",type:"select",options:[[void 0,"nur wenn es etwas gibt"],["near","nur rund um Feiertage"],["always","jeden Tag"]],help:"Gilt in der Wiedergabe. \u201ENur wenn es etwas gibt\u201C: Aktionstag heute, Feiertag oder Ferien in den n\xE4chsten sieben Tagen, laufende Ferien. Rund um Feiertage: ab 14 Tagen davor."},{key:"lead",label:"Feiertag gro\xDF ab (Tage vorher)",type:"number",min:0,max:60,placeholder:"3",help:"Vorher steht der Aktionstag von heute gro\xDF da, der Feiertag kleiner daneben."},{key:"action",label:"\u201EHeute ist \u2026\u201C (Aktionstage)",type:"boolean",default:!0},{key:"special",label:"Besondere Tage ohne frei (Muttertag, Nikolaus \u2026)",type:"boolean",default:!0},{key:"school",label:"Schulferien",type:"boolean",default:!0},{key:"bridges",label:"Br\xFCckentage",type:"boolean",default:!0},{key:"texts",label:"Kurze Erkl\xE4rung",type:"boolean",default:!0},L],timer:[{key:"entities",label:"Timer",type:"entities",domains:["timer"],help:"Leer = alle Timer aus HA (Helfer \u2192 Timer)"},{key:"presets",label:"Schnellstart (Minuten)",type:"text",placeholder:"5, 10, 15",help:"Kn\xF6pfe zum Starten, durch Komma getrennt \u2013 leer lassen f\xFCr keine"},{key:"target",label:"Schnellstart startet",type:"entity",domains:["timer"],placeholder:"erster Timer"},{key:"show_idle",label:"Ruhende Timer zeigen",type:"boolean"},L],board:[{key:"entities",label:"Nachrichten",type:"entities",domains:["input_text","text","sensor"],help:"Leer = Textspeicher mit \u201Epinnwand\u201C, \u201Enachricht\u201C oder \u201Enotiz\u201C im Namen"},{key:"expire_hours",label:"Ausblenden nach (Stunden)",type:"number",min:0,placeholder:"nie"},{key:"size",label:"Schriftgr\xF6\xDFe (px)",type:"number",min:14,max:120,placeholder:"30"},{key:"empty_text",label:"Text ohne Nachricht",type:"text",placeholder:"Keine Nachrichten"},L],countdown:[{key:"items",label:"Ereignisse",type:"list",addLabel:"Ereignis",itemLabel:e=>e.name??e.date??e.entity??"Ereignis",fields:[{key:"name",label:"Name",type:"text",placeholder:"Urlaub"},{key:"date",label:"Datum",type:"text",placeholder:"2026-12-24",help:"Oder unten eine Entit\xE4t w\xE4hlen"},{key:"entity",label:"Entit\xE4t",type:"entity",domains:["input_datetime","sensor","calendar"],help:"Datum-Helfer, Zeitstempel oder Kalender (n\xE4chster Termin)"},{key:"icon",label:"Symbol",type:"icon",help:"Leer = passendes Piktogramm zum Namen (z. B. Geburtstag, Urlaub, Weihnachten)"},{key:"start",label:"Balken beginnt am",type:"text",placeholder:"2026-12-01",help:"Leer = der Balken f\xFCllt sich, je n\xE4her der Tag r\xFCckt"}]},{key:"pictograms",label:"Piktogramme",type:"boolean",default:!0},{key:"progress",label:"Fortschrittsbalken",type:"boolean",default:!0},{key:"max",label:"H\xF6chstens",type:"number",min:1,max:12,placeholder:"5"},{key:"show_past",label:"Vergangene zeigen",type:"boolean"},L,K([void 0,"an \u2013 Lichter funkeln, Kerzen flackern, Konfetti f\xE4llt"])],departures:[{key:"entities",label:"Sensoren",type:"entities",domains:["sensor"],help:"Von einer \xD6PNV-Integration (z. B. HAFAS, DB, Wiener Linien) \u2013 leer = automatisch"},{key:"lines",label:"Nur diese Linien",type:"text",placeholder:"S1, 42"},{key:"walk",label:"Fu\xDFweg (Minuten)",type:"number",min:0,max:60,placeholder:"0",help:"Abfahrten, die nicht mehr erreichbar sind, ausblenden"},{key:"max",label:"H\xF6chstens",type:"number",min:1,max:15,placeholder:"6"},{key:"show_platform",label:"Gleis zeigen",type:"boolean"},{key:"flap",label:"Fallblatt-Tafel",type:"select",options:[[void 0,"wie der Stil"],[!0,"an"],[!1,"aus"]]},{key:"attribute",label:"Attribut mit der Liste",type:"text",placeholder:"automatisch"},L],notifications:[{key:"max",label:"H\xF6chstens",type:"number",min:1,max:30,placeholder:"8"},{key:"photo",label:"Gro\xDFes Bild der neuesten",type:"boolean",default:!0,help:"Kamerabild (Klingel, Bewegung) oder Bild der Entit\xE4t, sonst ein Zeichen."},L],doorlog:[{key:"max",label:"H\xF6chstens",type:"number",min:1,max:20,placeholder:"4",help:"HA merkt sich die letzten 20 Klingel- und Kamera-Momente mit Bild."},L],map:[{key:"entities",label:"Personen und Fahrzeuge",type:"entities",domains:["person","device_tracker"],help:"Leer = alle Personen mit Standort. Autos als device_tracker hinzuf\xFCgen."},{key:"exclude",label:"Ausblenden",type:"entities",domains:["person","device_tracker"],help:"Erscheinen nie \u2013 auch wenn oben niemand gew\xE4hlt ist (dann alle Personen)"},{key:"away_only",label:"Nur wer unterwegs ist",type:"boolean",help:"Wer zu Hause ist, verschwindet von der Karte"},{key:"tags",label:"Namensschilder",type:"select",options:[[void 0,"Name, Ort und seit wann"],["name","nur Name"],["none","keine"]]},{key:"routes",label:"Strecken",type:"entities",domains:["sensor"],help:"Reisezeit-Sensoren (z. B. Waze) \u2013 die Strecke wird eingezeichnet. Start- und Zieladresse gehen daf\xFCr einmal an OpenStreetMap (Nominatim, OSRM)."},{key:"zone",label:"Zuhause einzeichnen",type:"select",options:[[void 0,"ja"],[!1,"nein"]]},{key:"max_zoom",label:"H\xF6chstens so nah",type:"select",options:[[12,"Stadt"],[14,"Viertel"],[void 0,"Stra\xDFe"],[17,"Haus"]]},{key:"map",label:"Karte",type:"select",options:[[void 0,"wie die Anzeige"],["light","Hell"],["dark","Dunkel"],["osm","Farbig"]]},{key:"map_url",label:"Eigene Karte (Adresse)",type:"text",placeholder:"https://\u2026/{z}/{x}/{y}.png"},L],todo:[{key:"entity",label:"Liste",type:"entity",domains:["todo"],placeholder:"erste Liste"},{key:"check",label:"Antippen hakt ab",type:"select",options:[[void 0,"ja (4 s zur\xFCcknehmbar)"],[!1,"nein, nur anzeigen"]]},{key:"max",label:"H\xF6chstens",type:"number",min:1,max:30,placeholder:"8"},{key:"show_completed",label:"Erledigte zeigen",type:"boolean"},{key:"size",label:"Schriftgr\xF6\xDFe (px)",type:"number",min:14,max:80,placeholder:"26"},{key:"empty_text",label:"Text ohne Eintr\xE4ge",type:"text",placeholder:"Alles erledigt"},L,K([void 0,"an \u2013 der Haken zeichnet sich"])],commute:[{key:"routes",label:"Ziele",type:"list",addLabel:"Ziel",itemLabel:e=>e.name??e.entity??"Ziel",fields:[{key:"entity",label:"Reisezeit-Sensor",type:"entity",domains:["sensor"],help:"Z. B. von Waze Travel Time (Minuten)"},{key:"name",label:"Name",type:"text",placeholder:"B\xFCro"},{key:"arrive",label:"Ankommen um",type:"text",placeholder:"08:00",help:"Dann steht dort \u201Elosfahren bis \u2026\u201C"},{key:"usual",label:"Normal (Minuten)",type:"number",min:1,help:"Ab 5 min mehr wird die Zeit rot"}]},L,K([void 0,"an \u2013 ein Auto f\xE4hrt die Strecke, bei Stau langsamer"])],radar:[{key:"zoom",label:"Zoom",type:"select",options:[[4,"Land"],[5,"Region"],[6,"Umgebung"],[void 0,"Nah"]]},{key:"map",label:"Karte",type:"select",options:[[void 0,"wie die Anzeige"],["light","Hell"],["dark","Dunkel"],["osm","Farbig"]]},{key:"map_url",label:"Eigene Karte (Adresse)",type:"text",placeholder:"https://\u2026/{z}/{x}/{y}.png"},{key:"frames",label:"Zeitraum",type:"select",options:[[1,"Nur aktuell"],[3,"30 Minuten"],[void 0,"1 Stunde"],[13,"2 Stunden"]]},{key:"speed",label:"Bildwechsel (ms)",type:"number",min:150,max:3e3,placeholder:"500"},{key:"latitude",label:"Breitengrad",type:"number",step:.01,placeholder:"Zuhause"},{key:"longitude",label:"L\xE4ngengrad",type:"number",step:.01,placeholder:"Zuhause"},L],sunlight:[{key:"times",label:"Auf- und Untergang",type:"boolean",default:!0},{key:"day",label:"L\xE4nge des Tages",type:"boolean",default:!0},{key:"night",label:"L\xE4nge der Nacht",type:"boolean",default:!0},{key:"path",label:"Weg der Sonne in Echtzeit",type:"boolean",default:!0,help:"Zeigt, wo die Sonne gerade steht. R\xFCckt jede Minute weiter."},{key:"facts",label:"Wissenswertes",type:"boolean",default:!0,help:"Zum Beispiel, wann der l\xE4ngste Tag und die l\xE4ngste Nacht sind. Braucht eine gro\xDFe Kachel."},{key:"fact_list",label:"Was davon?",type:"multi",options:()=>[["left",a("Wie lange es noch hell oder dunkel ist")],["longest",a("L\xE4ngster Tag")],["night",a("L\xE4ngste Nacht")],["trend",a("Tageslicht in den letzten 7 Tagen")],["since",a("Seit der Sonnenwende")],["equal",a("Tag und Nacht gleich lang")],["evening",a("N\xE4chste volle Stunde beim Sonnenuntergang")],["noon",a("H\xF6he der Mittagssonne")]],when:e=>e.facts!==!1,help:"Keine Auswahl = alles. Mehr als drei wechseln sich ab."},{key:"outlook",label:"Ausblick auf die n\xE4chsten Tage",type:"boolean",default:!0,help:"Kleine Kacheln zeigen statt der Kurve nur eine Zeile."},{key:"days",label:"Wie weit voraus?",type:"select",options:[[7,"7 Tage"],[14,"14 Tage"],[void 0,"30 Tage"],[90,"90 Tage"],[180,"ein halbes Jahr"],[365,"ein ganzes Jahr"]],when:e=>e.outlook!==!1},{key:"place",label:"Ort",type:"entity",domains:["person","device_tracker","zone"],placeholder:"Zuhause",help:"Leer = dein Zuhause aus Home Assistant. Bei einer Person zieht die Kachel mit ihr um. Uhrzeiten stehen in der Zeit des Displays."},{key:"latitude",label:"Breitengrad",type:"number",step:.01,placeholder:"Zuhause",when:e=>!e.place},{key:"longitude",label:"L\xE4ngengrad",type:"number",step:.01,placeholder:"Zuhause",when:e=>!e.place},L],sky:[{key:"show",label:"Zeigen",type:"select",options:[[void 0,"Sonne und Mond"],["sun","Nur Sonne"],["moon","Nur Mond"]]},{key:"latitude",label:"Breitengrad",type:"number",step:.01,placeholder:"Zuhause"},{key:"longitude",label:"L\xE4ngengrad",type:"number",step:.01,placeholder:"Zuhause"},L],air:[{key:"entities",label:"Sensoren",type:"list",addLabel:"Sensor",itemLabel:e=>e.name??e.entity??"Sensor",fields:[{key:"entity",label:"Sensor",type:"entity",domains:["sensor"]},{key:"name",label:"Name",type:"text"},{key:"kind",label:"Art",type:"select",options:[[void 0,"automatisch"],["pollen","Pollen"],["aqi","Luftqualit\xE4tsindex"],["pm25","Feinstaub PM2,5"],["pm10","Feinstaub PM10"],["ozone","Ozon"],["no2","Stickstoffdioxid"]]},{key:"scale",label:"Pollen-Skala",type:"select",options:[[void 0,"0\u20133 (DWD)"],[5,"0\u20135"]]}]},{key:"only_elevated",label:"Nur erh\xF6hte Werte",type:"boolean"},{key:"max",label:"H\xF6chstens",type:"number",min:1,max:15,placeholder:"8"},L],important:[{key:"max",label:"H\xF6chstens so viele Zeilen",type:"number",min:1,max:5,placeholder:"1",help:"Das Wichtigste steht vorn: Rauch und Wasser, Unwetter, offenes Fenster bei Regen, M\xFCll, Termine, fertige Ger\xE4te, Regen."},{key:"calm",label:"Wenn nichts ansteht",type:"text",placeholder:"Kachel bleibt leer"},{key:"danger",label:"Rauch, Gas, Wasser",type:"boolean",default:!0},{key:"warning",label:"Unwetter und Warnungen",type:"boolean",default:!0},{key:"window",label:"Fenster offen, und es regnet",type:"boolean",default:!0},{key:"lock",label:"Nachts nicht abgeschlossen",type:"boolean",default:!0},{key:"waste",label:"M\xFClltonnen",type:"boolean",default:!0},{key:"event",label:"N\xE4chster Termin",type:"boolean",default:!0},{key:"done",label:"Ger\xE4t ist fertig",type:"boolean",default:!0},{key:"running",label:"Ger\xE4t l\xE4uft noch",type:"boolean",default:!0},{key:"rain",label:"Regen in den n\xE4chsten Stunden",type:"boolean",default:!0},{key:"weather",label:"Wetter",type:"entity",domains:["weather"],help:"Leer = automatisch"},{key:"calendars",label:"Kalender",type:"entities",domains:["calendar"],help:"Leer = die ersten Kalender automatisch"},{key:"exclude",label:"Ausnehmen",type:"entities",help:"Z. B. ein Feuchtesensor in der Pflanze"}],analog:[{key:"timezone",label:"Stadt",type:"select",options:[[void 0,"hier"],["Europe/London","London"],["America/New_York","New York"],["America/Los_Angeles","Los Angeles"],["America/Sao_Paulo","Sao Paulo"],["Asia/Dubai","Dubai"],["Asia/Singapore","Singapore"],["Asia/Tokyo","Tokyo"],["Australia/Sydney","Sydney"]]},{key:"face",label:"Zifferblatt",type:"select",options:[[void 0,"Schlicht"],["bahnhof","Bahnhofsuhr"],["elegant","Elegant (r\xF6mische Ziffern)"],["punkte","Punkte (modern)"]]},{key:"seconds",label:"Sekundenzeiger",type:"boolean",default:!0},{key:"numbers",label:"Ziffern",type:"select",options:[[void 0,"wie das Zifferblatt"],[!0,"an"],[!1,"aus"]]}],wordclock:[{key:"face",label:"Front",type:"select",options:[[void 0,"wie die Seite"],["black","Schwarz"],["white","Wei\xDF"],["brass","Messing"],["copper","Kupfer"],["accent","Akzentfarbe"]]},{key:"color",label:"Leuchtfarbe",type:"color",help:"Leer = passend zur Front"},{key:"font",label:"Schrift",type:"select",options:[[void 0,"Text-Schrift (schlicht)"],["display","Uhr-Schrift des Stils"]]},{key:"glow",label:"Leuchten",type:"boolean",default:!0},{key:"dots",label:"Minutenpunkte",type:"boolean",default:!0},{key:"prefix",label:"\u201EEs ist\u201C zeigen",type:"boolean",default:!0},{key:"language",label:"Sprache",type:"select",options:[[void 0,"wie die Anzeige"],["de","Deutsch"],["en","English"],["nl","Nederlands"],["fr","Fran\xE7ais"]]}],pixel:[{key:"items",label:"Infos",type:"list",addLabel:"Info",help:"Leer = Uhrzeit, Wetter und Datum",itemLabel:e=>e.text??e.entity??e.type??"Info",fields:[{key:"type",label:"Art",type:"select",options:[[void 0,"Wert einer Entit\xE4t oder Text"],["time","Uhrzeit"],["date","Datum"]]},{key:"entity",label:"Entit\xE4t",type:"entity",when:e=>!e.type},{key:"attribute",label:"Attribut",type:"text",when:e=>!e.type},{key:"text",label:"Fester Text",type:"text",when:e=>!e.type},{key:"icon",label:"Pixel-Symbol",type:"select",options:[[void 0,"automatisch"],...Object.keys(Eo).map(e=>[e,e])]},{key:"unit",label:"Einheit",type:"text",when:e=>!e.type},{key:"decimals",label:"Nachkommastellen",type:"number",min:0,max:3,when:e=>!e.type},{key:"color",label:"Textfarbe",type:"color"}]},{key:"interval",label:"Wechsel nach (s)",type:"number",min:2,max:120,placeholder:"6"},{key:"frame",label:"Schwarzes Geh\xE4use",type:"boolean",default:!0}],hometiles:[{key:"label",label:"\xDCberschrift",type:"text",placeholder:"z. B. Eingang"},{key:"entities",label:"Ger\xE4te",type:"entities",domains:["light","switch","fan","lock","cover","climate","media_player","input_boolean","sensor"],help:"Eingeschaltete erscheinen hell. Antippen schaltet Licht, Schalter und Ventilatoren um."},{key:"only_on",label:"Nur zeigen, was an oder offen ist",type:"boolean"},K([void 0,"an \u2013 das Schloss schnappt ein"])],pills:[],card:[{key:"card",label:"Lovelace-Karte (YAML)",type:"yaml",help:"Jede Karte aus dem Dashboard, z. B. type: entities \u2026"}],price:[L,Ye(!1),{key:"entity",label:"Aktueller Preis",type:"entity",domains:["sensor"],help:"Optional \u2013 sonst aus dem Tibber-Verlauf."},{key:"home",label:"Tibber-Zuhause",type:"text",placeholder:"erstes"},{key:"window",label:"G\xFCnstigstes Fenster (h)",type:"number",min:1,max:6,placeholder:"2"},{key:"tomorrow",label:"Morgen anzeigen",type:"boolean",default:!0},{key:"note",label:"Fu\xDFnote",type:"text"},K([void 0,"an \u2013 eine M\xFCnze dreht sich, wenn Strom g\xFCnstig ist"])],energyflow:[L,{key:"solar",label:"Sonne (W)",type:"entity",domains:["sensor"]},{key:"grid",label:"Netz (W)",type:"entity",domains:["sensor"],help:"Positiv = Bezug, negativ = Einspeisung."},{key:"grid_invert",label:"Netz umdrehen",type:"boolean",help:"Wenn dein Z\xE4hler Einspeisung positiv meldet."},{key:"battery",label:"Akku (W)",type:"entity",domains:["sensor"],help:"Positiv = Entladen, negativ = Laden."},{key:"battery_invert",label:"Akku umdrehen",type:"boolean",help:"Wenn dein Speicher Laden positiv meldet."},{key:"battery_soc",label:"Akku-Ladestand (%)",type:"entity",domains:["sensor"]},{key:"home",label:"Haus (W)",type:"entity",domains:["sensor"],help:"Optional \u2013 sonst Sonne + Netz + Akku."},{key:"car",label:"Auto (W)",type:"entity",domains:["sensor"],help:"Optional, z. B. Wallbox."},K([void 0,"an \u2013 Module gl\xE4nzen, Punkte laufen auf den Leitungen"])],power:[L,Ye(!1),{key:"consumption_first",label:"Verbrauch zuerst",type:"boolean",help:"Verbrauch links, Erzeugung rechts"},{key:"production",label:"Erzeugung (W)",type:"list",addLabel:"Quelle",itemLabel:e=>e.name??e.entity??"Quelle",fields:[{key:"name",label:"Name",type:"text"},{key:"entity",label:"Leistung",type:"entity",domains:["sensor"]}]},{key:"consumption",label:"Verbrauch",type:"object",fields:[{key:"name",label:"Name",type:"text",placeholder:"Verbrauch"},{key:"entity",label:"Leistung (W)",type:"entity",domains:["sensor"]}]},{key:"forecast",label:"Prognose heute (kWh)",type:"entity",domains:["sensor"]},{key:"forecast_remaining",label:"Prognose Rest (kWh)",type:"entity",domains:["sensor"]},{key:"extra",label:"Zusatzwert",type:"entity",domains:["sensor"]},{key:"extra_name",label:"Zusatzwert Name",type:"text"},{key:"battery_soc",label:"Hausspeicher %",type:"entity",domains:["sensor"],help:"F\xFCllt den Speicher neben dem Haus"},{key:"picture",label:"Bild",type:"select",options:[[void 0,"Haus mit Solardach, wenn Platz ist"],[!1,"Ausblenden"]],help:"Die Sonne steht, wo sie gerade steht"},K([void 0,"an \u2013 Licht f\xE4llt aufs Dach, Strom flie\xDFt ins Haus"])],car:as({Laden:"charging plugged charger_power time_full limit","Fahrt und Klima":"driving climate inside_temp outside_temp","T\xFCren und Schloss":"door trunk hood lock",Wartung:"odometer tires",Bild:"color image image_charging plug_at animate"},[{key:"name",label:"Name",type:"text"},{key:"battery",label:"Akku %",type:"entity",domains:["sensor"]},{key:"range",label:"Reichweite",type:"entity",domains:["sensor"]},{key:"location",label:"Standort",type:"entity",domains:["device_tracker","person"]},{key:"charging",label:"L\xE4dt",type:"entity",domains:["binary_sensor"]},{key:"plugged",label:"Angesteckt",type:"entity",domains:["binary_sensor"]},{key:"driving",label:"F\xE4hrt",type:"entity",domains:["binary_sensor","sensor"],help:"Auch Gangwahl oder Tempo. Leer = Tempo des Standorts"},{key:"climate",label:"Klima",type:"entity",domains:["climate","binary_sensor","switch"],help:"L\xE4uft sie, steigt W\xE4rme oder K\xFChle vom Dach auf"},{key:"door",label:"T\xFCr",type:"entity",domains:["binary_sensor","cover"]},{key:"trunk",label:"Kofferraum",type:"entity",domains:["binary_sensor","cover"]},{key:"hood",label:"Motorhaube",type:"entity",domains:["binary_sensor","cover"]},{key:"charger_power",label:"Ladeleistung",type:"entity",domains:["sensor"]},{key:"time_full",label:"Voll um",type:"entity",domains:["sensor"]},{key:"lock",label:"Schloss",type:"entity",domains:["lock"]},{key:"limit",label:"Ladelimit",type:"entity",domains:["number","sensor"]},{key:"inside_temp",label:"Innentemperatur",type:"entity",domains:["sensor"]},{key:"outside_temp",label:"Au\xDFentemperatur",type:"entity",domains:["sensor"]},{key:"odometer",label:"Kilometerstand",type:"entity",domains:["sensor"]},{key:"tires",label:"Reifendruck",type:"entities",domains:["sensor"],help:"Vier Sensoren (vorne links, vorne rechts, hinten links, hinten rechts); psi wird in bar umgerechnet"},{key:"color",label:"Lackfarbe",type:"color",help:"Leer = Akzentfarbe des Stils"},{key:"image",label:"Bild",type:"text",placeholder:"/local/auto.png",help:"Dein eigenes Auto statt der Zeichnung, am sch\xF6nsten freigestellt (PNG oder WebP mit durchsichtigem Hintergrund), z. B. aus /config/www. Endet der Dateiname auf -360-8x10, ist es ein Bogen aus 8 \xD7 10 Einzelbildern und das Auto dreht sich"},{key:"image_charging",label:"Bild beim Laden",type:"text",placeholder:"/local/auto-hinten.png",when:e=>!!e.image,help:"Z. B. die Seite mit dem Ladeanschluss. Beim Rundum-Bild die Nummer des Einzelbilds. Leer = dasselbe Bild"},{key:"plug_at",label:"Ladeanschluss im Bild",type:"text",placeholder:"57, 59",when:e=>!!e.image_charging,help:"Prozent von links und von oben \u2013 dort steckt das Kabel. Leer = Kabel verschwindet hinter dem Auto"},K([void 0,"an \u2013 Akku f\xFCllt sich, Strom flie\xDFt, R\xE4der drehen"])]),persons:[L,Ye(!1),{key:"persons",label:"Personen",type:"list",addLabel:"Person",itemLabel:e=>e.name??e.entity??"Person",fields:[{key:"entity",label:"Person",type:"entity",domains:["person","device_tracker"]},{key:"name",label:"Name",type:"text"},{key:"location",label:"Ortsangabe",type:"entity",domains:["sensor"],help:"z. B. \u201EGeocoded Location\u201C der Companion-App"}]}],vacuum:[L,gs,{key:"vacuums",label:"Sauger",type:"list",addLabel:"Sauger",itemLabel:e=>e.name??e.entity??"Sauger",fields:[{key:"entity",label:"Sauger oder M\xE4hroboter",type:"entity",domains:["vacuum","lawn_mower"]},{key:"name",label:"Name",type:"text"},{key:"battery",label:"Akku",type:"entity",domains:["sensor"],help:"Leer = automatisch suchen"},{key:"room",label:"Aktueller Raum",type:"entity",domains:["sensor"]},{key:"map",label:"Saugkarte",type:"entity",domains:["image","camera"],help:"Leer = Karte des Saugers automatisch"}]},{key:"maps",label:"Kleine Karten",type:"select",options:[[void 0,"Neben jedem Sauger"],[!1,"Ausblenden"]]},{key:"map",label:"Gro\xDFe Karte darunter",type:"entity",domains:["image","camera"]},K([void 0,"an \u2013 der Sauger zieht seine Bahn, in der Station schl\xE4ft er"])],waste:[L,{key:"bins",label:"Tonnen",type:"list",addLabel:"Tonne",itemLabel:e=>e.name??"Tonne",fields:[{key:"name",label:"Name",type:"text"},{key:"entity",label:"Tage bis Abholung",type:"entity",domains:["sensor"]},{key:"color",label:"Farbe",type:"color"},{key:"out",label:"Steht drau\xDFen",type:"entity",domains:["input_boolean","binary_sensor"]}]},{key:"max",label:"H\xF6chstens",type:"number",min:1,max:8,placeholder:"4"},{key:"highlight",label:"Hervorheben ab Tagen",type:"number",min:0,max:7,placeholder:"1"},K([void 0,"an \u2013 am Abend vorher rollt die Tonne an die Stra\xDFe"])],activity:[{key:"variant",label:"Darstellung",type:"select",options:[[void 0,"Eine Zeile (dezent)"],["list","Liste"]]},{key:"entities",label:"Melder",type:"autolist",autoLabel:"Alle Bewegungs-/Pr\xE4senzmelder",domains:["binary_sensor"],offValue:"auto"},{key:"exclude",label:"Ausnehmen",type:"entities",domains:["binary_sensor"]},{key:"max",label:"H\xF6chstens",type:"number",min:1,max:8,placeholder:"3"},{key:"within",label:"Zeitraum (min)",type:"number",min:5,placeholder:"120"},{...L,when:e=>e.variant==="list"}],list:[L,{key:"rows",label:"Zeilen",type:"list",addLabel:"Zeile",itemLabel:e=>e.name??e.entity??"Zeile",fields:[{key:"name",label:"Name",type:"text"},{key:"entity",label:"Entit\xE4t",type:"entity"},{key:"attribute",label:"Attribut",type:"text"},{key:"icon",label:"Icon",type:"icon"},{key:"format",label:"Bewertung",type:"select",options:[[void 0,"keine"],["aqi","Luftqualit\xE4t (AQI)"],["uv","UV-Index"],["lux","Helligkeit (Lux)"],["humidity","Luftfeuchte (Raum)"],["rain","Regen an/aus"],["onoff","An/Aus"]]},{key:"unit",label:"Einheit",type:"text"},{key:"decimals",label:"Nachkommastellen",type:"number",min:0,max:4}]},K([void 0,"an \u2013 Thermometer steigt, Tropfen perlen, T\xFCren und Fenster gehen auf"])],agenda:[L,{key:"view",label:"Ansicht",type:"select",options:[[void 0,"Liste der n\xE4chsten Termine"],["week","Woche: ein Tag neben dem anderen"],["month","Monat als Kalenderblatt"]],help:"Kleine Kacheln zeigen im Monat nur Punkte. Hochkant stehen die Tage der Woche untereinander."},Ye(!0,e=>!e.view),{key:"calendars",label:"Kalender",type:"entities",domains:["calendar"]},{key:"days",label:"Tage voraus",type:"number",min:1,max:31,placeholder:"7",when:e=>!e.view},{key:"max",label:"H\xF6chstens",type:"number",min:1,max:12,placeholder:"6",when:e=>!e.view},{key:"week_from",label:"Woche beginnt",type:"select",options:[[void 0,"mit heute"],["start","am ersten Wochentag"]],when:e=>e.view==="week"},{key:"week_days",label:"Tage nebeneinander",type:"number",min:2,max:14,placeholder:"7",when:e=>e.view==="week"&&e.week_from!=="start"},{key:"month_from",label:"Monat zeigt",type:"select",options:[[void 0,"den laufenden Monat"],["week","f\xFCnf Wochen ab dieser Woche"]],when:e=>e.view==="month"},{key:"week_numbers",label:"Kalenderwochen",type:"boolean",when:e=>e.view==="month"},{key:"location",label:"Ort zeigen",type:"boolean",default:!0,when:e=>e.view!=="month"},{key:"holidays",label:"Feiertage zeigen",type:"boolean",default:!0,when:e=>!!e.view},{key:"people",label:"Farben und Personen",type:"list",addLabel:"Farbe",help:"Leer = jeder Kalender bekommt von selbst eine Farbe. Teilt ihr euch einen Kalender, z\xE4hlt der Name im Titel: \u201EZahnarzt Mia\u201C bekommt die Farbe von Mia. Die Farben gelten in Woche, Monat und im gro\xDFen Kalender.",itemLabel:e=>e.name||e.words||e.calendar||"Farbe",newItem:()=>({}),fields:[{key:"name",label:"Name",type:"text"},{key:"color",label:"Farbe",type:"color",help:"Leer = passend zu den anderen"},{key:"words",label:"W\xF6rter im Titel",type:"text",placeholder:"Mia, Schwimmen",help:"Mit Komma trennen, eines davon gen\xFCgt. Leer = alle Termine des Kalenders."},{key:"calendar",label:"Kalender",type:"entity",domains:["calendar"],help:"Leer = alle Kalender dieser Kachel"}]},{...ge,label:"Gro\xDFer Kalender beim Antippen"},{key:"add",label:"Termine am Display eintragen",type:"boolean",when:e=>e.big_view!==!1,help:"Im gro\xDFen Kalender erscheint \u201ETermin eintragen\u201C, mit eigener Tastatur auf dem Display. Das geht nur, wo Bedienen erlaubt ist, nicht f\xFCr G\xE4ste und Kinder. Der Kalender muss Eintr\xE4ge annehmen, zum Beispiel der lokale Kalender von Home Assistant, Google oder CalDAV."},{...K([void 0,"an \u2013 die Kalenderbl\xE4tter bl\xE4ttern um"]),when:e=>!e.view}],timetable:[L,{key:"view",label:"Ansicht",type:"select",options:[[void 0,"Tag: heute, nach Schulschluss morgen"],["week","Woche als Tabelle"]]},{key:"children",label:"Kinder",type:"list",max:4,addLabel:"Kind",itemLabel:e=>e.name||"Kind",newItem:()=>({}),help:"Je Tag die F\xE4cher der Reihe nach, mit Komma getrennt. Zweimal dasselbe Fach wird zur Doppelstunde, zwischen zwei Kommas ohne Text ist eine Freistunde. \u201EKunst/Musik\u201C wechselt jede Woche.",fields:[{key:"name",label:"Name",type:"text"},{key:"mo",label:"Montag",type:"text",placeholder:"Deutsch, Mathe, Mathe, Sport"},{key:"tu",label:"Dienstag",type:"text"},{key:"we",label:"Mittwoch",type:"text"},{key:"th",label:"Donnerstag",type:"text"},{key:"fr",label:"Freitag",type:"text"},{key:"sa",label:"Samstag",type:"text"},{key:"bring",label:"Mitbringen",type:"text",placeholder:"Sport: Turnbeutel, Schwimmen: Badesachen",help:"Fach, Doppelpunkt, was in die Tasche muss. Steht nur an den Tagen da, an denen das Fach dran ist."},{key:"color",label:"Farbe",type:"color",help:"Leer = passend zu den anderen"},{key:"person",label:"Bild von",type:"entity",domains:["person"],help:"Leer = der Anfangsbuchstabe"}]},{key:"times",label:"Stunden beginnen um",type:"text",placeholder:"08:00, 08:50, 09:55, 10:45",help:"Der Reihe nach, mit Komma. Leer = die Stunden werden nur gez\xE4hlt."},{key:"length",label:"Eine Stunde dauert (Minuten)",type:"number",min:10,max:120,placeholder:"45",when:e=>!!e.times},{key:"week_ab",label:"Bei \u201EKunst/Musik\u201C gilt das erste Fach",type:"select",options:[[void 0,"beide zeigen"],["even","in geraden Kalenderwochen"],["odd","in ungeraden Kalenderwochen"]]},{key:"next_from",label:"Den n\xE4chsten Tag zeigen ab",type:"text",placeholder:"nach der letzten Stunde",help:"Uhrzeit, zum Beispiel 16:00",when:e=>e.view!=="week"},{key:"school_free",label:"Feiertage und Ferien \xFCberspringen",type:"boolean",default:!0,help:"Daf\xFCr unter \u201EFeiertage\u201C Land und Region w\xE4hlen.",when:e=>e.view!=="week"},{...ge,label:"Ganze Woche beim Antippen",when:e=>e.view!=="week"}],meals:[L,{key:"view",label:"Ansicht",type:"select",options:[[void 0,"Die n\xE4chsten Tage"],["today","Heute gro\xDF, morgen klein"]]},{key:"days",label:"Tage",type:"number",min:2,max:14,placeholder:"7",when:e=>e.view!=="today"},{...ge,label:"Zwei Wochen beim Antippen",when:e=>!e.calendar},{key:"edit",label:"Gerichte am Display eintragen",type:"boolean",default:!0,when:e=>!e.calendar&&e.big_view!==!1,help:"Mit eigener Tastatur und Vorschl\xE4gen aus dem, was es schon gab. Das geht nur, wo Bedienen erlaubt ist, nicht f\xFCr G\xE4ste und Kinder. Alle Displays zeigen denselben Plan."},{key:"calendar",label:"Aus einem Kalender",type:"entity",domains:["calendar"],help:"Zum Beispiel von Mealie. Der Plan kommt dann nur von dort, am Display l\xE4sst er sich nicht \xE4ndern."}],chores:[L,{key:"kids",label:"Kinder",type:"list",max:4,addLabel:"Kind",itemLabel:e=>e.name||"Kind",newItem:()=>({}),help:"Gibst du einem Kind einen neuen Namen, beh\xE4lt es seine Sterne.",fields:[{key:"name",label:"Name",type:"text"},{key:"color",label:"Farbe",type:"color",help:"Leer = passend zu den anderen"},{key:"person",label:"Bild von",type:"entity",domains:["person"],help:"Leer = der Anfangsbuchstabe"}]},{key:"tasks",label:"Aufgaben",type:"list",addLabel:"Aufgabe",itemLabel:e=>e.name||"Aufgabe",newItem:()=>({}),fields:[{key:"name",label:"Name",type:"text",placeholder:"Z\xE4hne putzen"},{key:"kids",label:"F\xFCr",type:"text",placeholder:"alle Kinder",help:"Namen mit Komma"},{key:"days",label:"An",type:"select",options:[[void 0,"jedem Tag"],["school","Montag bis Freitag"],["weekend","Samstag und Sonntag"],["mo","Montag"],["tu","Dienstag"],["we","Mittwoch"],["th","Donnerstag"],["fr","Freitag"],["sa","Samstag"],["su","Sonntag"]]},{key:"turn",label:"Abwechselnd",type:"boolean",help:"Jede Woche ist ein anderes Kind dran"},{key:"stars",label:"Sterne",type:"number",min:0,max:20,placeholder:"1"},{key:"icon",label:"Symbol",type:"icon",help:"Leer = passend zum Namen"}]},{key:"stars",label:"Sterne sammeln",type:"boolean",default:!0,help:"Abhaken geht \xFCberall, wo man etwas antippen darf, auch im Kinder-Modus auf Seiten \u201EF\xFCr Kinder\u201C."},{key:"rewards",label:"Belohnungen",type:"list",addLabel:"Belohnung",itemLabel:e=>e.name||"Belohnung",newItem:()=>({stars:20}),when:e=>e.stars!==!1,help:"Die n\xE4chste steht mit Balken unter den Aufgaben. Eingel\xF6st wird in der Gro\xDFansicht. Mit PIN (Studio \u2192 Bedienung) k\xF6nnen das nur die Eltern.",fields:[{key:"name",label:"Name",type:"text",placeholder:"Kinoabend"},{key:"stars",label:"Kostet Sterne",type:"number",min:1,max:999}]},{...ge,label:"Sterne und Belohnungen beim Antippen",when:e=>e.stars!==!1}],media:[L,{key:"entities",label:"Player",type:"entities",domains:["media_player"]},{key:"variant",label:"Darstellung",type:"select",options:[[void 0,"Kompakt"],["side","Cover links, Text rechts"],...rs]},{key:"next",label:"N\xE4chster Titel",type:"select",options:os,when:e=>!!e.variant,help:ls},{key:"show_paused",label:"Auch pausiert zeigen",type:"boolean"},K([void 0,"an \u2013 Balken tanzen, ohne Cover dreht sich eine Schallplatte"]),ge],playlists:[L,{key:"entity",label:"Abspielen auf",type:"entity",domains:["media_player"],platform:"music_assistant",help:"Nur Player von Music Assistant k\xF6nnen Playlists starten."},{key:"items",label:"Playlists und Radiosender",type:"list",library:!0,help:"Unten aus der Mediathek antippen. Mit den Pfeilen \xE4nderst du die Reihenfolge.",itemLabel:e=>e.name??e.uri,fields:[{key:"name",label:"Name",type:"text"},{key:"entity",label:"Eigener Player",type:"entity",domains:["media_player"],platform:"music_assistant",help:"Leer = wie oben unter \u201EAbspielen auf\u201C"}]},{key:"shuffle",label:"Zuf\xE4llige Reihenfolge",type:"boolean",default:!0,help:"Gilt f\xFCr Playlists, nicht f\xFCr Radiosender."},{key:"guests",label:"Auch G\xE4ste d\xFCrfen starten",type:"boolean",help:"Im Kinder-Modus und bei \u201ENur ansehen\u201C startet nie etwas."}],appliances:[L,{key:"items",label:"Ger\xE4te",type:"list",addLabel:"Ger\xE4t",itemLabel:e=>e.name??"Ger\xE4t",fields:[{key:"name",label:"Name",type:"text"},{key:"running",label:"L\xE4uft-Entit\xE4t",type:"entity"},{key:"icon",label:"Icon",type:"icon"},{key:"power",label:"Leistung",type:"entity",domains:["sensor"]},{key:"progress",label:"Fortschritt %",type:"entity",domains:["sensor"]},{key:"end",label:"Endzeit",type:"entity",domains:["sensor"]},{key:"cost",label:"Kosten",type:"entity",domains:["sensor"]},{key:"program",label:"Programm",type:"entity",domains:["sensor","select","input_select","input_text"]}]},{key:"variant",label:"Darstellung",type:"select",options:[[void 0,"Liste"],["cards","Karten mit Animation \u2013 je laufendem Ger\xE4t"]]},{key:"empty_text",label:"Text wenn nichts l\xE4uft",type:"text",placeholder:"Nichts l\xE4uft gerade"},K([void 0,"an \u2013 Trommel dreht, Wasser schwappt"])],year:[L,{key:"temperature",label:"Thermometer drau\xDFen",type:"entity",domains:["sensor"],help:"Gibt jedem Tag seine Farbe. Es muss ein Sensor sein, von einem Wetterdienst f\xFChrt Home Assistant keinen Verlauf."},{key:"sun",label:"Sonne",type:"entity",domains:["sensor"],placeholder:"Solaranlage aus dem Energie-Dashboard",help:"Ohne Solaranlage geht auch ein Sensor f\xFCr Sonnenstunden oder Helligkeit."},{key:"power",label:"Strom",type:"entity",domains:["sensor"],placeholder:"Verbrauch aus dem Energie-Dashboard"},{key:"parts",label:"Was das Bild zeigt",type:"multi",options:()=>[["warmth",a("W\xE4rme")],["sun",a("Sonne")],["power",a("Strom")]],help:"Keine Auswahl = alles, wozu es Werte gibt"},{key:"span",label:"Zeitraum",type:"select",options:[[void 0,"dieses Jahr (im Januar noch das letzte)"],["rolling","die letzten 12 Monate"],["last","das letzte Jahr"]]},{key:"shape",label:"Form",type:"select",options:[[void 0,"passend zur Kachel"],["stripes","Streifen"],["ring","Ring"]]},{key:"colors",label:"Farben",type:"select",options:[[void 0,"passend zum Stil"],["warmth","Blau bis Rot, je nach W\xE4rme"],["style","Farben des Stils"]]},{key:"facts",label:"Zahlen dazu",type:"select",options:[[void 0,"das ganze Jahr"],["records","besondere Tage"],[!1,"keine"]]},{key:"poster",group:"Poster zum Drucken",label:"Poster zum Drucken",type:"poster"}],beststart:[L,{key:"items",label:"Ger\xE4te",type:"list",addLabel:"Ger\xE4t",itemLabel:e=>e.name??"Ger\xE4t",fields:[{key:"name",label:"Name",type:"text"},{key:"icon",label:"Icon",type:"icon"},{key:"power",label:"Leistung (W)",type:"entity",domains:["sensor"],help:"Daraus lernt Ambiframe, wie lange das Ger\xE4t l\xE4uft und wie viel Strom es braucht."},{key:"running",label:"L\xE4uft-Entit\xE4t",type:"entity",help:"Optional \u2013 dann steht hier w\xE4hrend des Laufs, wann es fertig ist."},{key:"price",label:"Fester Preis (\u20AC je kWh)",type:"number",min:0,max:2,step:.01,help:"Der Tarif, \xFCber den dieses Ger\xE4t abgerechnet wird. Leer = Preisverlauf von Tibber."},{key:"home",label:"Tibber-Zuhause",type:"text",when:e=>!e.price,help:"Nur n\xF6tig, wenn du mehrere Tibber-Vertr\xE4ge hast."},{key:"sun",label:"Eigene Sonne mitrechnen",type:"boolean",help:"Nur, wenn das Ger\xE4t am selben Z\xE4hler h\xE4ngt wie deine Solaranlage. Die Prognose kommt aus dem Energie-Dashboard."},{key:"minutes",label:"Dauer in Minuten",type:"number",min:5,max:1440,help:"Leer = aus dem Verlauf gelernt"},{key:"kwh",label:"Verbrauch je Lauf (kWh)",type:"number",min:.05,max:50,step:.05,help:"Leer = aus dem Verlauf gelernt"}]},{key:"from",label:"Fr\xFChestens um (Uhr)",type:"number",min:0,max:23,placeholder:"7"},{key:"to",label:"Fertig bis (Uhr)",type:"number",min:1,max:24,placeholder:"22"},{key:"base",label:"Grundverbrauch im Haus (W)",type:"number",min:0,max:5e3,placeholder:"200",help:"Zieht Ambiframe von der Sonne ab, bevor das Ger\xE4t sie nutzen kann."}],unusual:[L,{key:"max",label:"H\xF6chstens Zeilen",type:"number",min:1,max:8,placeholder:"4"},{key:"calm_text",label:"Text, wenn alles normal ist",type:"text",placeholder:"Alles wie immer"},{key:"exclude",label:"Nicht beobachten",type:"entities",domains:["sensor","binary_sensor"],help:"Gilt f\xFCr alle Displays."},{key:"entities",label:"Zus\xE4tzlich beobachten",type:"entities",domains:["sensor","binary_sensor"],help:"Von selbst dabei: Temperatur und Luftfeuchte je Raum, Fenster und T\xFCren, dazu die Einzelger\xE4te aus dem Energie-Dashboard."}],consumers:[L,{key:"count",label:"Anzahl",type:"number",min:1,max:10,placeholder:"3"},{key:"devices",label:"Ger\xE4te",type:"list",addLabel:"Ger\xE4t",itemLabel:e=>e.name??e.entity??"Ger\xE4t",help:"Leer = die Einzelger\xE4te aus dem Energie-Dashboard von Home Assistant",fields:[{key:"entity",label:"Energiez\xE4hler (kWh)",type:"entity",domains:["sensor"]},{key:"name",label:"Name",type:"text"}]},{key:"exclude",label:"Ausnehmen",type:"entities",domains:["sensor"]}],batteries:[L,{key:"part",label:"Zeigen",type:"select",options:[[void 0,"Ger\xE4te und schwache Batterien"],["devices","Nur Ger\xE4te"],["low","Nur schwache Batterien"]]},{key:"devices",label:"Ger\xE4te (immer zeigen)",type:"list",addLabel:"Ger\xE4t",itemLabel:e=>e.name??e.entity??"Ger\xE4t",help:"Leer = automatisch alle Handys, Tablets und Uhren aus der HA-App",fields:[{key:"entity",label:"Akkustand",type:"entity",domains:["sensor"]},{key:"name",label:"Name",type:"text"}]},{key:"threshold",label:"Zubeh\xF6r zeigen unter (%)",type:"number",min:1,max:100,placeholder:"21"},{key:"forecast",label:"Vorhersage",type:"select",options:[[void 0,"an \u2013 \u201Ereicht bis etwa 14. Januar\u201C statt nur Prozent"],[!1,"aus \u2013 nur Prozent"]],help:"Gerechnet aus dem Verlauf seit dem letzten Batteriewechsel. Akkus, die st\xE4ndig geladen werden oder unver\xE4ndert voll sind, zeigen weiter Prozent."},{key:"weeks",label:"Zubeh\xF6r auch zeigen, wenn es leer ist in \u2026 Wochen",type:"number",min:1,max:52,placeholder:"6",when:e=>e.forecast!==!1},{key:"max",label:"H\xF6chstens Zeilen Zubeh\xF6r",type:"number",min:1,max:12,placeholder:"5"},{key:"exclude",label:"Ausnehmen",type:"entities",domains:["sensor","binary_sensor"]},K([void 0,"an \u2013 der F\xFCllstand schwappt, fast leere pulsieren"])],covers:[L,gs,{key:"covers",label:"Rolll\xE4den",type:"list",addLabel:"Rollladen",itemLabel:e=>e.name??e.entity??"Rollladen",fields:[{key:"entity",label:"Rollladen",type:"entity",domains:["cover"]},{key:"name",label:"Name",type:"text"},{key:"invert",label:"Richtung umkehren",type:"boolean",help:"Wenn der Antrieb offen und zu andersherum meldet"}]},{key:"only_open",label:"Nur offene listen",type:"boolean"},K([void 0,"an \u2013 der Behang f\xE4hrt mit"])],warnings:[L,{key:"variant",label:"Darstellung",type:"select",options:[[void 0,"Liste"],["full","Ausf\xFChrlich (alles zu jeder Warnung)"]],help:"Ausf\xFChrlich: Beschreibung, Empfehlung, Messwerte, Zeitraum, Absender, betroffene Gebiete \u2013 je Warnung eine Karte in ihrer Warnfarbe."},{key:"entities",label:"Warn-Sensoren",type:"entities",domains:["binary_sensor","sensor"],help:"Leer = alle aktiven Warnungen von NINA und DWD automatisch \u2013 mit \xDCberschrift, Zeitraum und Beschreibung."},{key:"calm_text",label:"Text ohne Warnung",type:"text",placeholder:"Keine Warnungen"}]},vs=[{key:"look.card",label:"Als Karte",type:"select",options:[[void 0,"automatisch (wie der Stil)"],[!0,"ja"],[!1,"nein"]],help:"Fl\xE4che, Rand und Radius des Stils. Kachel-Stile (Daheim, Wohn-App, Cockpit) zeigen Inhalte automatisch als Karte."},{key:"look.bg",label:"Kartenfarbe",type:"color",when:e=>e.look?.card!==!1},{key:"look.bg_opacity",label:"Karten-Deckkraft (%)",type:"number",min:0,max:100,step:5,placeholder:"100",when:e=>e.look?.card!==!1},{key:"look.radius",label:"Eckenradius (px)",type:"number",min:0,max:120,placeholder:"wie der Stil",when:e=>e.look?.card!==!1},{key:"look.border",label:"Rahmen",type:"select",options:[[void 0,"wie der Stil"],["none","keiner"],["line","d\xFCnne Linie"],["accent","in Akzentfarbe"]],when:e=>e.look?.card!==!1},{key:"look.glass",label:"Glas",type:"select",options:[[void 0,"wie der Stil"],[!0,"an \u2013 Hintergrund verschwimmt"],[!1,"aus"]],when:e=>e.look?.card!==!1},{key:"look.shadow",label:"Schatten",type:"select",options:[[void 0,"wie der Stil"],["none","keiner"],["soft","weich"],["strong","kr\xE4ftig"]],when:e=>e.look?.card!==!1},{key:"look.label",label:"\xDCberschrift zeigen",type:"boolean",default:!0},{key:"look.accent",label:"Akzentfarbe",type:"color"},{key:"look.ink",label:"Schriftfarbe",type:"color"},{key:"look.size",label:"Gr\xF6\xDFe (%)",type:"number",min:50,max:200,step:5,placeholder:"100"},{key:"look.opacity",label:"Deckkraft (%)",type:"number",min:10,max:100,step:5,placeholder:"100"},{key:"look.padding",label:"Innenabstand (px)",type:"number",min:0,max:80,placeholder:"0"}],ws=[{key:"look.motion",label:"Bewegung",type:"select",options:[[void 0,"wie die Seite"],["soft","ruhig"],["spring","federnd"],["fade","nur einblenden"],["off","aus \u2013 steht still"]],help:"Wachsen, Hochz\xE4hlen, Gleiten und Erscheinen nur dieser Kachel"},{key:"look.motion_duration",label:"Dauer (s)",type:"number",min:.2,max:5,step:.1,placeholder:"wie die Seite",help:"z. B. 2.5: das Garagentor gleitet gem\xE4chlich, der Rest bleibt flott",when:e=>e.look?.motion!=="off"}],xs=[{key:"tap_action",label:"Beim Antippen",type:"object",fields:ut},{key:"hold_action",label:"Beim langen Dr\xFCcken",type:"object",fields:ut}],mt=[{key:"align",label:"Waagerecht",type:"select",options:[[void 0,"links"],["center","mittig"],["end","rechts"]]},{key:"valign",label:"Senkrecht",type:"select",options:[[void 0,"oben"],["center","mittig"],["end","unten"]]},{key:"typeface",label:"Schrift",type:"select",options:[[void 0,"wie das Display"],...Qe.slice(1)]}];var Xl=[["live","Lebende Collage"],["gallery","Galeriefahrt"],["prints","Abz\xFCge auf dem Tisch"],["float","Schwebendes Foto"],["journey","Detailreise"],["story","Eine Geschichte"],["mat","Passepartout"],["collage","Collage"],["row","Dreierreihe"]],le=[{key:"name",label:"Name",type:"text"},{key:"duration",label:"Dauer (s)",type:"number",min:3},{key:"tickers",label:"Laufb\xE4nder auf dieser Seite",type:"select",options:[[void 0,"wie eingestellt"],["no_news","ohne Nachrichten-Laufband"],["no_home","ohne Laufband f\xFCr Zuhause"],["none","keine Laufb\xE4nder"]],help:"Z. B. f\xFCr Videos oder Fotos, bei denen die B\xE4nder unten st\xF6ren."},{key:"no_fixed",label:"Feste Kacheln hier weglassen",type:"boolean"},{key:"background.type",label:"Hintergrund",type:"select",options:[["none","Stil-Farbe"],["photo","Foto"],["camera","Kamera / Webcam"],["color","Eigene Farbe"],["music","Musik-Cover (unscharf, wie beim Liedwechsel)"]]},{key:"background.color",label:"Farbe",type:"color",when:e=>e.background?.type==="color"},{key:"background.entity",label:"Kamera",type:"entity",domains:["camera"],when:e=>e.background?.type==="camera"&&!e.background?.url},{key:"background.url",label:"\u2026 oder Webcam-Link",type:"text",placeholder:"https://\u2026",suggestions:yi,when:e=>e.background?.type==="camera"},{key:"background.refresh",label:"Bild neu laden (s)",type:"number",min:0,placeholder:"20",help:"0 = Livebild",when:e=>e.background?.type==="camera"},{key:"background.name",label:"Ortsname",type:"text",help:"Klein unten rechts, z. B. \u201ECuxhaven\u201C",when:e=>e.background?.type==="camera"&&!e.background?.sources?.length},{key:"background.sources",label:"Mehrere Webcams im Wechsel",type:"list",addLabel:"Webcam hinzuf\xFCgen",help:"Bei jedem Erscheinen der Seite die n\xE4chste \u2013 ersetzt Kamera und Link oben",itemLabel:e=>e.name||e.url||"Webcam",newItem:()=>({}),when:e=>e.background?.type==="camera",fields:[{key:"url",label:"Webcam-Link",type:"text",placeholder:"https://\u2026 (Bild, MJPEG, .m3u8 oder YouTube)",suggestions:yi},{key:"name",label:"Ortsname",type:"text"},{key:"refresh",label:"Bild neu laden (s)",type:"number",min:0,placeholder:"wie oben"}]},{key:"background.layout",label:"Anordnung",type:"select",pictures:"photo",options:[[void 0,"ein Foto, ganzer Bildschirm"],["mix","Zuf\xE4llig \u2013 jedes Mal eine andere"],...Xl],help:"Lebende Collage: alle paar Sekunden wechselt ein einzelnes Bild. Galeriefahrt: der Blick wandert an einer Wand mit gerahmten Fotos entlang. Abz\xFCge auf dem Tisch: ein Foto nach dem anderen landet auf dem Stapel. Schwebendes Foto: das ganze Bild vor seiner eigenen Unsch\xE4rfe. Detailreise: die Kamera f\xE4hrt langsam zu Einzelheiten eines Fotos. Eine Geschichte: Fotos vom selben Tag und Ort nacheinander, mit Titel. Passepartout: das ganze Foto im Rahmen. Collage: ab und zu zwei bis vier Fotos nebeneinander, Dreierreihe: drei Hochkant-Fotos \u2013 dazwischen einzelne. Uhr und Infos stehen in einer Zeile darunter (bis zu drei niedrige Kacheln und \u201EDas Wichtigste\u201C).",when:e=>e.background?.type==="photo"},{key:"background.mix",label:"Was im Wechsel vorkommt",type:"multi",pictures:"photo",options:()=>Xl.map(([e,n])=>[e,a(n)]),help:"Nichts gew\xE4hlt = alle. Nie kommt zweimal hintereinander dieselbe.",when:e=>e.background?.type==="photo"&&e.background?.layout==="mix"},{key:"background.pace",label:"Tempo",type:"select",options:[["calm","ruhig \u2013 Bilder stehen l\xE4nger"],[void 0,"normal"],["lively","lebhaft \u2013 mehr Bilder"]],help:"Wie schnell die Bilder wechseln. Wie lange die Seite insgesamt steht, sagt ihre Dauer \u2013 45 bis 90 Sekunden sind sch\xF6n. Bei E-Ink, nachts und mit \u201Eweniger Bewegung\u201C steht ein Bild still.",when:e=>e.background?.type==="photo"&&(bi(e.background?.layout)||e.background?.layout==="mix")},{key:"background.group_every",label:"Wie oft mehrere Fotos",type:"select",options:[[0,"gemischt \u2013 mal ein Foto, mal mehrere"],[1,"jedes Mal"],[2,"jedes zweite Mal"],[void 0,"jedes dritte Mal"],[5,"selten \u2013 jedes f\xFCnfte Mal"]],help:"Dazwischen kommen einzelne Fotos. Jedes Mal braucht ein gro\xDFes Album, sonst wiederholen sich die Bilder schnell.",when:e=>e.background?.type==="photo"&&/^(collage|row)$/.test(e.background?.layout??"")},{key:"background.frame",label:"Rahmen",type:"select",options:[[void 0,"wie die Anordnung"],["mix","gemischt \u2013 jedes Mal ein anderer"],["white","wei\xDFes Passepartout"],["black","schwarzer Rahmen"],["wood","Holzrahmen"],["polaroid","Sofortbild, leicht schief"],["none","ohne, mit Schatten"]],help:"Gemischt: mal Passepartout, mal schwarzer Rahmen, Holz oder Sofortbild, mal randlos \u2013 nie zweimal hintereinander gleich. In der Galerie h\xE4ngt dann jedes Bild anders.",when:e=>e.background?.type==="photo"&&["mat","collage","row","gallery","mix"].includes(e.background?.layout??"")},{key:"background.photo_motion",label:"Ken Burns (Zoomen und Schwenken)",type:"select",options:[[void 0,"wie alle Fotos"],["off","aus \u2013 Foto steht"],["soft","sanft"],["normal","normal"],["strong","deutlich"]],help:"Nur f\xFCr diese Seite. F\xFCr alle Fotos stellst du es unter \u201EBewegung\u201C ein. Mehrere Fotos nebeneinander bewegen sich sonst h\xF6chstens sanft.",when:e=>e.background?.type==="photo"&&!["gallery","prints","journey"].includes(e.background?.layout??"")},{key:"background.photo_count",label:"Fotos nacheinander",type:"number",min:1,max:50,placeholder:"1",help:"So viele Fotos zeigt die Seite, bevor die n\xE4chste kommt \u2013 jedes so lange, wie die Seite steht.",when:e=>e.background?.type==="photo"&&!bi(e.background?.layout)&&e.background?.layout!=="mix"},{key:"background.place_date",label:"Ort und Datum",type:"boolean",help:"Zum Beispiel \u201ENorderney, August 2023 \xB7 vor 3 Jahren\u201C, soweit bekannt: iCloud-Album und Ordner in Home Assistant liefern beides, Google-Alben nicht. Ortsnamen findet Home Assistant selbst, ohne Kartendienst; rund ums Zuhause bleibt der Ort weg.",when:e=>e.background?.type==="photo"},{key:"background.quiz",label:"Foto-R\xE4tsel",type:"select",options:[[void 0,"aus"],["year","\u201EWelches Jahr war das?\u201C"],["place","\u201EWo war das?\u201C"],["mix","beides im Wechsel"]],help:"Ab und zu fragt ein eigenes Foto. Antippen l\xF6st auf, sonst l\xF6st es sich nach einigen Sekunden von selbst. Braucht Fotos mit Datum oder Ort aus mindestens drei Jahren oder Orten.",when:e=>e.background?.type==="photo"},{key:"background.quiz_every",label:"Wie oft ein R\xE4tsel",type:"select",options:[[1,"jedes Foto"],[2,"jedes zweite Foto"],[void 0,"jedes vierte Foto"],[8,"selten \u2013 jedes achte Foto"]],when:e=>e.background?.type==="photo"&&!!e.background?.quiz},{key:"background.photo_mood",label:"Farbe aus dem Foto",type:"boolean",help:"Der Hintergrund um die Bilder nimmt den Farbton des Fotos an.",when:e=>e.background?.type==="photo"&&!!e.background?.layout&&!["float","journey","story"].includes(e.background.layout)},{key:"background.shade",label:"Abdunkeln",type:"select",options:[[void 0,"normal \u2013 Text gut lesbar"],["light","leicht"],["strong","kr\xE4ftig"],["none","aus \u2013 Originalbild"]],help:"Dunkler Verlauf unten links, damit Uhr und Text auf hellen Bildern lesbar bleiben. Stehen Texte ohne Kachel auch oben, wird das ganze Foto dunkler.",when:e=>e.background?.type==="photo"&&!["live","gallery","prints","float"].includes(e.background?.layout??"")||e.background?.type==="camera"},{key:"background.smart_place",label:"Infos dort, wo das Foto ruhig ist",type:"boolean",help:"Uhr, Datum und Co. r\xFCcken bei jedem Foto gemeinsam in die ruhigste Ecke (z. B. Himmel statt Gesicht); der dunkle Verlauf geht mit. Nur, wenn die Kacheln h\xF6chstens die halbe Fl\xE4che belegen.",when:e=>e.background?.type==="photo"&&e.background?.layout!=="mat"&&!bi(e.background?.layout)},{key:"background.weather_art",label:"Wetter im Hintergrund",type:"select",options:[[void 0,"aus"],["large","gro\xDF, rechts"],["full","\xFCber die ganze Seite"]],help:"Das bewegte Wetterbild (Regen, Blitz, Schnee, Wind \u2026) riesig und dezent hinter den Kacheln \u2013 vom Wetter der Wetter-Kachel dieser Seite. Bei still, E-Ink und \u201Eweniger Bewegung\u201C ruhig.",when:e=>e.background?.type!=="photo"&&e.background?.type!=="camera"&&e.background?.type!=="music"},{key:"background.fx",label:"Lebendigkeit",type:"select",options:[[void 0,"aus"],["light","wanderndes Licht"],["bokeh","schwebende Lichter"],["breathe","sanftes Atmen"]],help:"Ganz langsame Bewegung \xFCber dem Foto \u2013 zus\xE4tzlich zum Zoomen und Schwenken. Nie bei still, E-Ink und \u201Eweniger Bewegung\u201C.",when:e=>e.background?.type==="photo"&&e.background?.layout!=="mat"&&!bi(e.background?.layout)},{key:"background.original",label:"Originalfarben",type:"boolean",help:"Das Foto wird nicht eingef\xE4rbt: keine T\xF6nung in Stilfarben, kein Abdunkeln und kein warmer Schleier am Abend.",when:e=>e.background?.type==="photo"},{key:"palette",label:"Helligkeit",type:"select",options:[["normal","normal"],["night","gedimmt (wie nachts)"]]},{key:"theme",label:"Stil dieser Seite",type:"select",options:[[void 0,"wie das Display"],...Oe.filter(e=>!/^(saisonal|ha_theme|hemma)/.test(e.id)).map(e=>[e.id,e.name])],help:"Diese Seite beh\xE4lt ihren Stil, auch wenn am Display ein anderer eingestellt ist. Laufband und Hinweise bleiben im Stil des Displays.",when:e=>e.palette!=="night"&&!/^(photo|camera|music)$/.test(e.background?.type??"")},{key:"distance",label:"Aus der Ferne",type:"select",options:[[void 0,"automatisch"],["far","eine gro\xDFe Hauptaussage, Kacheln erst beim Antippen"],["near","immer alle Kacheln"]],help:"Wetter, W\xE4sche, Tagesvorschau und Energie-Bilanz sagen von weitem einen gro\xDFen Satz. Antippen zeigt 45 Sekunden lang alle Kacheln, noch einmal Antippen \xF6ffnet das Dashboard. Automatisch: nur, wenn sonst nichts Wichtiges auf der Seite steht."},{key:"topic",label:"Thema in der Seitenauswahl",type:"select",options:[[void 0,"passend zum Inhalt"],...Object.entries(Wo).map(([e,[n]])=>[e,n])],help:"Die Seitenauswahl \xF6ffnet sich am Display, wenn man den Finger auf eine freie Stelle h\xE4lt. Ab neun Seiten sind sie nach Themen geordnet."},{key:"icon",label:"Piktogramm in der Seitenauswahl",type:"icon",help:"Leer = passend zum Inhalt der Seite."},{key:"say",label:"H\xF6rt auch auf",type:"text",placeholder:"z. B. Vorhersage, Regen",help:"Weitere Namen f\xFCr \u201EZeig mir \u2026\u201C, mit Komma getrennt. Der Name der Seite gilt immer; hei\xDFt sie \u201EWetter & Regen\u201C, reicht auch \u201EWetter\u201C oder \u201ERegen\u201C.",when:()=>F.voicePages},{key:"show_if",label:"Nur anzeigen wenn \u2026",type:"conditions"},{key:"boost_if",label:"\xD6fter zeigen, solange \u2026",type:"conditions",help:"Z. B. Waschmaschine l\xE4uft oder jemand ist im Raum: die Seite kommt dann nach jeder anderen wieder."},{key:"kids",label:"F\xFCr Kinder",type:"boolean",help:"Im Kinder-Modus laufen nur Seiten mit diesem Haken, und nur auf ihnen l\xE4sst sich etwas antippen. Den Kinder-Modus schaltest du im Men\xFC des Displays (lange dr\xFCcken) oder mit dem Schalter \u201EKinder-Modus\u201C in HA."},{key:"private",label:"Privat",type:"boolean",help:"Im G\xE4ste-Modus nicht zeigen \u2013 z. B. Kameras oder wer wo ist. Den G\xE4ste-Modus schaltest du im Men\xFC des Displays (lange dr\xFCcken) oder mit dem Schalter \u201EG\xE4ste-Modus\u201C in HA."},{key:"css",label:"Eigenes CSS (nur diese Seite)",type:"textarea",placeholder:'.cell[data-widget="uhr"] { filter: drop-shadow(0 4px 20px #0008) }',help:'F\xFCr Fortgeschrittene: gilt innerhalb der Seite; Kacheln sind \xFCber .cell[data-widget="id"] erreichbar.'}],nr=["background.layout","background.mix","background.pace","background.group_every","background.frame","background.photo_motion","duration","background.photo_count","background.place_date","background.quiz","background.quiz_every","background.photo_mood","background.fx","background.smart_place","background.shade","background.original"].map(e=>le.find(n=>n.key===e)),gt=[{key:"transition.type",label:"Seitenwechsel",type:"select",options:[[void 0,"wie das Display"],...Je]},{key:"transition.duration",label:"Dauer des Wechsels (s)",type:"number",min:.2,max:10,step:.1,placeholder:"wie das Display"},{key:"motion.style",label:"Zahlen und Diagramme",type:"select",options:[[void 0,"wie das Display"],...bs]},{key:"motion.idle",label:"Solange die Seite steht",type:"select",options:[[void 0,"wie das Display"],...Pi]},{key:"motion.duration",label:"Dauer der Bewegung (s)",type:"number",min:.2,max:5,step:.1,placeholder:"wie das Display"},{key:"motion.strength",label:"Deutlichkeit",type:"select",options:[[void 0,"wie das Display"],...ys]},{key:"motion.stagger",label:"Karten nacheinander",type:"select",options:[[void 0,"wie das Display"],...ks]},{key:"background.ambient",label:"Hintergrund-Animation",type:"select",pictures:"scene",options:[[void 0,"wie das Display"],...We],when:e=>e.palette!=="night"}];var $s=[["fade","sanft einblenden"],["soft","weich (aus der Unsch\xE4rfe)"],["rise","von unten aufsteigen"],["zoom","aus der Mitte wachsen"],["quick","flott (kurz und schnell)"],["none","sofort, ohne Animation"]],Wi=[["edge","leise \u2013 kleine Karte am Rand"],["stage","gro\xDF mit Zeichnung"],["urgent","dringend \u2013 ganze Fl\xE4che in Warnfarbe"],["headline","Schlagzeile (Titel gro\xDF \xFCber die ganze Seite)"],["card","Karte in der Mitte"]],ft=[{key:"design.moments.look",label:"Auftritt",type:"select",options:[[void 0,"gro\xDF mit Zeichnung"],["classic","klassisch (Karte, Klingel mit Ringen)"]],help:"Gro\xDF: Die Sache selbst ist gezeichnet und bewegt sich einmal, danach zieht sich der Moment in die kleine Erinnerung zur\xFCck. Einzelne Momente k\xF6nnen davon abweichen."},{key:"design.moments.stack",label:"Mehrere Hinweise gleichzeitig",type:"select",options:[[void 0,"stapeln \u2013 eine Karte, darunter die anderen"],[!1,"nur den neuesten zeigen"]],help:"Kommen etwa Waschmaschine und Paket kurz nacheinander, bleibt eine Karte stehen und listet die \xFCbrigen auf, statt sie zu verdr\xE4ngen."},{key:"design.moments.done_everywhere",label:"\u201EErledigt\u201C gilt",type:"select",options:[[void 0,"auf allen Displays"],[!1,"nur dort, wo man tippt"]],help:"Wer eine Meldung in der K\xFCche erledigt, findet sie im B\xFCro nicht noch einmal. Die Klingel verschwindet anderswo erst, wenn jemand geantwortet hat."},{key:"design.moments.enter",label:"Momente erscheinen",type:"select",options:[[void 0,"wie der Stil"],...$s],help:"\u201EWie der Stil\u201C: jeder Stil auf seine Art \u2013 Fallblatt klappt herunter, R\xF6hre glimmt auf, Glas wird scharf, Papier taucht aus der Tinte auf."},{key:"design.moments.duration",label:"Erscheinen (s)",type:"number",min:.2,max:8,step:.1,placeholder:"wie der Stil",when:e=>e.design?.moments?.enter!=="none"&&e.design?.moments?.enter!=="quick"},{key:"design.moments.evening",label:"\u201ESp\xE4ter erinnern\u201C: heute Abend um",type:"text",placeholder:"18:00",help:"Ist es schon sp\xE4ter, hei\xDFt der Knopf \u201Emorgen fr\xFCh\u201C."},{key:"design.moments.morning",label:"\u2026 morgen fr\xFCh um",type:"text",placeholder:"07:00"},{key:"design.moments.exit",label:"Ausklingen (s)",type:"number",min:.2,max:8,step:.1,placeholder:"0.4",help:"So lange blendet ein Moment beim Schlie\xDFen aus"}],Ss=[{key:"enter",label:"Erscheinen",type:"select",options:[[void 0,"wie alle Momente"],...$s]},{key:"enter_duration",label:"Erscheinen (s)",type:"number",min:.2,max:8,step:.1,placeholder:"wie alle Momente",when:e=>e.enter!=="none"},{key:"exit_duration",label:"Ausklingen (s)",type:"number",min:.2,max:8,step:.1,placeholder:"wie alle Momente"}],lm=[{id:"alarm",name:"Vollbild (Klingel, Alarm)",short:"Vollbild",icon:"bell"},{id:"live",name:"Bild-im-Bild (Bewegung)",short:"Bild-im-Bild",icon:"cam"},{id:"info",name:"Hinweis + Erinnerung (Ger\xE4te)",short:"Hinweis",icon:"info"},{id:"page",name:"Seite zeigen (z. B. bei Bewegung)",short:"Seite",icon:"page"},{id:"media",name:"Musik-Cover (bei Liedwechsel)",short:"Musik-Cover",icon:"music"},{id:"effect",name:"Anlass (Konfetti, Feuerwerk, Herzen \u2026)",short:"Anlass",icon:"sparkle"},{id:"control",name:"Taste (bl\xE4ttern, anhalten, Seite holen)",short:"Taste",icon:"forward"}],dm=["at_night","sound","sound_repeat","sound_interval","volume","quiet.after","quiet.before","quiet_action"],ei=e=>e.kind==="media"&&e.style!=="fullscreen",ed=e=>e.kind==="media"&&(e.style==="fullscreen"||e.style==="mini"&&!!e.mini_full),cm=[[void 0,"unten rechts"],["bottom-left","unten links"],["top-right","oben rechts"],["top-left","oben links"]],Ri=e=>["alarm","live","info"].includes(e.kind),W=(...e)=>n=>e.includes(n.kind),sr=[{key:"target",label:"Auf mehreren Displays",type:"select",options:[[void 0,"\xFCberall gleichzeitig"],["present","nur wo gerade jemand ist"],["wave","nacheinander durchs Haus"]],help:"\u201ENur wo jemand ist\u201C fragt die Anwesenheit der Displays (Technik \u2192 Anwesenheit und Helligkeit). Ist nirgends jemand, erscheint es \xFCberall. \u201ENacheinander\u201C folgt der Reihenfolge der Displays."},{key:"wave_delay",label:"Abstand zwischen den Displays (s)",type:"number",min:1,max:30,placeholder:"6",when:e=>e.target==="wave",help:"H\xF6chstens 55 s insgesamt \u2013 danach erscheinen die \xFCbrigen gleichzeitig."}],Ke=e=>pm(e).map(n=>dm.includes(n.key)?{...n,when:t=>t.kind!=="control"&&(n.when?.(t)??!0)}:n),pm=e=>[{key:"name",label:"Name",type:"text"},{key:"enabled",label:"Aktiv",type:"boolean",default:!0},{key:"kind",label:"Darstellung",type:"select",options:lm.map(n=>[n.id,n.name])},{key:"entity",label:"Ausl\xF6ser",type:"entity",when:n=>n.kind!=="media"},{key:"entities",label:"Weitere Ausl\xF6ser",type:"entities",when:W("page"),help:"z. B. mehrere Bewegungsmelder \u2013 einer gen\xFCgt"},{key:"entities",label:"Player",type:"entities",domains:["media_player"],when:W("media"),help:"Gruppen zeigen jedes Lied nur einmal"},{key:"from",label:"Nur wenn es vorher so stand",type:"text",placeholder:"beliebig",when:n=>n.kind!=="media"},{key:"to",label:"Meldet sich bei",type:"text",placeholder:"on",suggestions:[["on","an, offen oder erkannt"],["off","aus, zu oder vorbei"],["*","jede \xC4nderung (Klingel, Tasten)"]],help:"Leer = wenn es an geht. Ein Stern (*) hei\xDFt: bei jeder \xC4nderung.",when:n=>n.kind!=="media"},{key:"event_types",label:"Nur diese Ereignistypen",type:"multi",options:(n,t)=>(t?.states[n.entity]?.attributes.event_types??[]).map(i=>[i,i]),help:"Keiner gew\xE4hlt = alle",when:n=>n.to==="*"&&String(n.entity??"").startsWith("event.")},{key:"action",label:"Aktion",type:"select",options:[[void 0,"n\xE4chste Seite"],["prev","vorherige Seite"],["pause","anhalten / weiter"],["page","zu einer Seite springen"]],when:W("control"),help:"Z. B. ein Drehrad oder Wandtaster (Meldet sich bei: *) \u2013 je Aktion ein eigener Moment mit \u201ENur diese Ereignistypen\u201C."},{key:"page",label:"Seite",type:"select",options:[[void 0,"\u2013 w\xE4hlen \u2013"],...e.pages.map(n=>[n.id,n.name])],when:n=>n.kind==="page"||n.kind==="control"&&n.action==="page"},{key:"style",label:"Cover",type:"select",options:[[void 0,"Karte unten rechts (kurz beim Liedwechsel)"],["fullscreen","Vollbild (kurz beim Liedwechsel)"],["mini","Mini-Karte \u2013 bleibt, solange etwas l\xE4uft"]],when:W("media")},{key:"mini_duration",label:"Ausblenden nach (s)",type:"number",min:5,placeholder:"dauerhaft",when:n=>n.kind==="media"&&n.style==="mini",help:"Je Titel: nach so vielen Sekunden ausblenden, beim n\xE4chsten Titel wieder zeigen. Leer = solange etwas l\xE4uft."},{key:"mini_paused",label:"Nach Pause noch (s)",type:"number",min:0,placeholder:"120",when:n=>n.kind==="media"&&n.style==="mini",help:"0 = bei Pause sofort ausblenden"},{key:"mini_position",label:"Ecke",type:"select",options:[[void 0,"unten rechts"],["bottom-left","unten links"],["top-right","oben rechts"],["top-left","oben links"]],when:ei},{key:"mini_size",label:"Gr\xF6\xDFe",type:"select",options:[["small","klein"],[void 0,"normal"],["large","gro\xDF"]],when:ei},{key:"mini_cover",label:"Cover zeigen",type:"boolean",default:!0,when:ei},{key:"mini_progress",label:"Fortschritt zeigen",type:"boolean",default:!0,when:ei},{key:"mini_background",label:"Hintergrund",type:"select",options:[[void 0,"Karte"],["none","ohne (nur Text und Cover)"]],when:ei},{key:"mini_layout",label:"Form",type:"select",options:[[void 0,"Karte \u2013 Cover links, Text rechts"],["bar","Leiste \xFCber die ganze Breite"],["cover","Gro\xDFes Cover, Text darunter"],["pill","Mini \u2013 eine Zeile mit rundem Cover"]],when:ei},{key:"mini_full",label:"Zus\xE4tzlich Vollbild beim Liedwechsel",type:"boolean",when:n=>n.kind==="media"&&n.style==="mini",help:"Bei jedem neuen Lied kurz das Cover \xFCber den ganzen Bildschirm, danach wieder die gew\xE4hlte Form"},{key:"cover_style",label:"Cover im Vollbild",type:"select",options:[[void 0,"Cover links, Text rechts"],...rs],when:ed},{key:"cover_next",label:"N\xE4chster Titel",type:"select",options:os,when:ed,help:ls},{key:"interval",label:"Zwischendurch alle (min)",type:"number",min:0,when:n=>n.kind==="media"&&(n.style!=="mini"||!!n.mini_full),help:"W\xE4hrend der Wiedergabe erneut zeigen; leer oder 0 = nur beim Liedwechsel"},{key:"camera",label:"Kamera",type:"entity",domains:["camera"],when:W("alarm","live")},{key:"camera_hd",label:"Kamera in gro\xDF",type:"entity",domains:["camera"],when:n=>W("alarm","live")(n)&&!!n.camera,help:"Leer = wie oben. Tipp: oben den Stream in Standardaufl\xF6sung, hier den in Hochaufl\xF6sung \u2013 das Bild startet schneller. Bei der Klingel erscheint daf\xFCr ein HD-Knopf."},{key:"kids",label:"Auch im Kinder-Modus",type:"select",options:[[void 0,"Standard (Kamera-Momente nicht)"],[!0,"ja"],[!1,"nein"]]},{key:"reply_select",label:"Schnellantworten",type:"entity",domains:"select input_select".split(" "),when:W("alarm"),help:"Jede Option wird ein Knopf im Klingel-Bild \u2013 z. B. Reolink \u201ESchnellantwort-Nachricht abspielen\u201C (Nachrichten in der Reolink-App aufnehmen)."},{key:"answers",label:"Kn\xF6pfe an der T\xFCr",type:"list",when:W("alarm"),addLabel:"Knopf hinzuf\xFCgen",itemLabel:n=>n.name||n.perform||n.entity||a("Knopf"),newItem:()=>({action:"toggle"}),fields:[{key:"name",label:"Name",type:"text",placeholder:"z. B. T\xFCr \xF6ffnen"},{key:"icon",label:"Symbol",type:"text",placeholder:"mdi:door-open"},...ut],help:"Erscheinen unten im Klingel-Bild. Antippen f\xFChrt die Aktion aus und h\xE4lt das Bild offen. F\xFCr den T\xFCr\xF6ffner \u201EVorher nachfragen\u201C einschalten."},{key:"answers",label:"Kn\xF6pfe am Hinweis",type:"list",when:W("info"),max:2,addLabel:"Knopf hinzuf\xFCgen",itemLabel:n=>n.name||n.perform||n.entity||a("Knopf"),newItem:()=>({action:"perform"}),fields:[{key:"name",label:"Name",type:"text",placeholder:"z. B. Markise einfahren"},{key:"icon",label:"Symbol",type:"text",placeholder:"mdi:awning-outline"},...ut],help:"Was man jetzt gleich tun m\xF6chte, h\xF6chstens zwei. Antippen f\xFChrt es aus und erledigt den Hinweis. Fehlt bei \u201ENur ansehen\u201C, im Kinder-Modus und am Fernseher."},{key:"guest_answers",label:"Kn\xF6pfe auch f\xFCr G\xE4ste",type:"boolean",when:n=>n.kind==="info"&&!!n.answers?.length,help:"Sonst fehlen sie, solange der G\xE4ste-Modus an ist."},{key:"guest_answers",label:"Kn\xF6pfe auch f\xFCr G\xE4ste",type:"boolean",default:!0,when:n=>n.kind==="alarm"&&!!(n.answers?.length||n.reply_select),help:"Sonst fehlen sie, solange der G\xE4ste-Modus an ist."},{key:"effect",label:"Animation",type:"select",options:[[void 0,"Konfetti"],["fireworks","Feuerwerk"],["hearts","Herzen"],["glitter","Glitzer"]],when:W("effect"),help:"Z. B. Ausl\xF6ser calendar.geburtstage (zu \u201Eon\u201C) f\xFCr Konfetti am Geburtstag"},{key:"title",label:"Titel",type:"text",when:n=>Ri(n)||n.kind==="effect",placeholder:"z. B. Alles Gute!"},{key:"where",label:"Ort / Zusatz",type:"text",when:n=>Ri(n)||n.kind==="effect"},{key:"duration",label:"Dauer (s)",type:"number",min:3,placeholder:"30",when:W("effect")},{key:"where",label:"Raum",type:"text",when:W("media"),placeholder:"Name des Players"},{key:"icon",label:"Icon",type:"icon",when:Ri},{key:"text",label:"Text aus Entit\xE4t",type:"entity",when:Ri,help:"z. B. KI-Beschreibung oder Warn-\xDCberschrift"},{key:"text_attribute",label:"\u2026 aus Attribut",type:"text",when:n=>Ri(n)&&!!n.text},{key:"cost",label:"Kosten-Sensor",type:"entity",domains:["sensor"],when:W("info")},{key:"reminder",label:"Erinnerung oben rechts",type:"select",options:[[void 0,"bleibt, bis man sie antippt"],["off","keine Erinnerung"],[15,"15 Minuten"],[30,"30 Minuten"],[60,"1 Stunde"],[120,"2 Stunden"],[240,"4 Stunden"],[480,"8 Stunden"],[1440,"1 Tag"]],when:W("info"),help:"Nach dem Hinweis bleibt eine kleine Erinnerung oben rechts \u2013 dauerhaft, eine Weile oder gar nicht."},{key:"chip",label:"Erinnerungstext",type:"text",when:n=>n.kind==="info"&&n.reminder!=="off"},{key:"later",label:"\u201ESp\xE4ter erinnern\u201C anbieten",type:"boolean",default:!0,when:W("info"),help:"Kn\xF6pfe am Hinweis: in 10 Minuten, in einer Stunde, heute Abend \u2013 der Hinweis kommt dann auf diesem Display wieder."},{key:"reminder_clear",label:"Weg, wenn das Ger\xE4t wieder startet",type:"boolean",default:!0,when:n=>n.kind==="info"&&n.reminder!=="off"&&!!n.from,help:"Z. B. die Waschmaschine l\xE4uft wieder an \u2013 dann ist die alte Erinnerung erledigt."},{key:"duration",label:"Dauer (s)",type:"number",min:3,placeholder:"30",when:W("live")},{key:"open_full",label:"Gleich im Vollbild",type:"boolean",when:W("live"),help:"Statt klein in der Ecke sofort die ganze Fl\xE4che"},{key:"both_full",label:"Zwei Kameras gleichzeitig: Vollbild",type:"boolean",when:n=>n.kind==="live"&&!n.open_full,help:"Melden zwei Kameras zugleich Bewegung, beide Streams bildschirmf\xFCllend nebeneinander"},{key:"pip_tap",label:"Antippen",type:"select",options:[[void 0,"Kamera im Vollbild"],["close","schlie\xDFen"]],when:n=>n.kind==="live"&&!n.open_full},{key:"full_duration",label:"Vollbild endet nach (s)",type:"number",min:0,placeholder:"erst beim Schlie\xDFen",when:W("live"),help:"Leer oder 0 = l\xE4uft, bis man sie antippt. Danach zur\xFCck zu Ambiframe."},{key:"pip_position",label:"Ecke",type:"select",options:cm,when:n=>n.kind==="live"&&!n.open_full},{key:"pip_size",label:"Gr\xF6\xDFe",type:"select",options:[["small","klein"],[void 0,"normal"],["large","gro\xDF"]],when:n=>n.kind==="live"&&!n.open_full},{key:"pip_layout",label:"Form",type:"select",options:[[void 0,"Bild mit Text darunter"],["video","nur Bild, Titel darauf"]],when:n=>n.kind==="live"&&!n.open_full},{key:"pip_snooze",label:"Kn\xF6pfe \u201Eausblenden\u201C",type:"boolean",default:!0,when:W("live")},{key:"info_layout",label:"Auftritt",type:"select",options:[[void 0,"wie alle Momente"],...Wi],when:W("info"),help:"Leise l\xE4sst die Seite sichtbar und bedienbar. Gro\xDF zeigt etwa 12 Sekunden lang eine Zeichnung und wird dann zur kleinen Erinnerung. Dringend bleibt, bis jemand reagiert."},{key:"info_layout",label:"Auftritt",type:"select",options:[[void 0,"passend zum Anlass"],["stage","gro\xDF, in den Farben des Stils"],["urgent","dringend \u2013 ganze Fl\xE4che in Warnfarbe"],["card","klassisch (mit Ringen)"]],when:W("alarm"),help:"Passend zum Anlass: Klingeln kommt ruhig, alles andere in der Warnfarbe. Dringendes bleibt, bis jemand reagiert, h\xF6chstens 10 Minuten, danach als Erinnerung."},{key:"art",label:"Zeichnung",type:"select",pictures:"moment",options:[[void 0,"passend zum Titel"],["icon","das Symbol, gro\xDF im Ring"],["none","keine"],...Object.entries(Ho).map(([n,t])=>[n,t.name])],when:n=>["info","alarm","effect"].includes(n.kind)&&n.info_layout!=="card"&&!n.image,help:"Fenster, T\xFCr, Garage, Licht und \xC4hnliches zeigen den echten Zustand: Geht es zu, schlie\xDFt sich auch die Zeichnung."},{key:"duration",label:"Dauer (s)",type:"number",min:3,placeholder:"passend zum Auftritt",when:W("info"),help:"Leer: leise 20, gro\xDF 12 (l\xE4nger bei viel Text), dringend bis zur Reaktion."},{key:"duration",label:"Dauer (s)",type:"number",min:3,placeholder:"12 / Vollbild 15",when:W("media")},{key:"duration",label:"Mindestens (s)",type:"number",min:3,placeholder:"60",when:W("page"),help:"Ab dem letzten Ausl\xF6sen; solange ein Melder an ist, bleibt die Seite ohnehin."},{key:"max",label:"H\xF6chstens (s)",type:"number",min:3,placeholder:"passend zum Auftritt",when:W("alarm")},{key:"max",label:"H\xF6chstens (s)",type:"number",min:3,placeholder:"600",when:W("page"),help:"Obergrenze, auch wenn ein Melder dauerhaft an bleibt."},{key:"hold_after",label:"Nachlauf (s)",type:"number",min:0,when:W("alarm","page"),help:"So lange bleibt die Anzeige, nachdem der Ausl\xF6ser wieder aus ist."},{key:"cooldown",label:"Abklingzeit (s)",type:"number",min:0,when:W("live"),help:"Danach erst wieder zeigen \u2013 gegen Dauerfeuer."},{key:"cooldown",label:"Abklingzeit (s)",type:"number",min:0,when:W("page"),help:"Nach dem Ende so lange nicht erneut zeigen."},{key:"at_night",label:"Auch nachts",type:"boolean",when:n=>n.kind!=="alarm"},{key:"at_night",label:"Auch nachts",type:"boolean",default:!0,when:W("alarm")},{key:"sound",label:"Ton",type:"text",placeholder:"kein Ton",suggestions:[...(e.sounds??[]).map(n=>[n.id,`${n.name} \xB7 ${a("eigener Ton")}`]),...Ue],help:"Klick ins Feld f\xFCr eigene und mitgelieferte T\xF6ne \u2013 oder ein Link (/local/ton.mp3, media-source://media_source/local/ton.mp3). Eigene T\xF6ne legst du im Studio unter den Momenten bei \u201EEigene T\xF6ne\u201C an.",when:n=>n.kind!=="media"},{key:"sound_repeat",label:"Wiederholen",type:"select",options:[[void 0,"einmal (der Ton \u201EAlarm\u201C beim Vollbild bis angetippt)"],["once","einmal"],[2,"2 \xD7"],[3,"3 \xD7"],[5,"5 \xD7"],[10,"10 \xD7"],["loop","bis angetippt bzw. geschlossen (h\xF6chstens 2 min)"]],when:n=>!!n.sound&&n.kind!=="media"},{key:"sound_interval",label:"Abstand (s)",type:"number",min:1,max:60,step:.5,placeholder:"4",when:n=>!!n.sound&&n.kind!=="media"&&!!n.sound_repeat&&n.sound_repeat!=="once"},{key:"volume",label:"Lautst\xE4rke (%)",type:"number",min:5,max:100,placeholder:"70",when:n=>!!n.sound&&n.kind!=="media",help:"Nur im Browser \u2013 Fully nutzt die Medienlautst\xE4rke des Tablets."},{key:"quiet.after",label:"Ruhezeit ab",type:"text",placeholder:"22:00",help:"Nur f\xFCr diesen Moment \u2013 zus\xE4tzlich zur Ruhezeit des Displays (Technik \u2192 T\xF6ne)."},{key:"quiet.before",label:"Ruhezeit bis",type:"text",placeholder:"07:00"},{key:"quiet_action",label:"In der Ruhezeit",type:"select",options:[[void 0,"ohne Ton zeigen"],["skip","gar nicht zeigen"]],when:n=>!!(n.quiet?.after||n.quiet?.before)},{key:"only_home",label:"Nur wenn jemand zu Hause ist",type:"boolean",help:"Mindestens eine Person (person.*) ist \u201Ehome\u201C."},...sr,{key:"show_if",label:"Nur wenn au\xDFerdem \u2026",type:"conditions"},{key:"history",label:"In den Mitteilungen",type:"boolean",default:!0,help:"Aus f\xFCr h\xE4ufige Meldungen wie Bewegung. Wiederholungen innerhalb von 15 Minuten sind ohnehin eine Zeile."}];var ti=e=>[{key:`design.colors.${e}.bg`,label:"Hintergrund",type:"color"},{key:`design.colors.${e}.ink`,label:"Schrift",type:"color"},{key:`design.colors.${e}.accent`,label:"Akzent",type:"color"},{key:`design.colors.${e}.card`,label:"Karten",type:"color"},{key:`design.colors.${e}.card_opacity`,label:"Karten-Deckkraft (%)",type:"number",min:0,max:100,placeholder:"100"},{key:`design.colors.${e}.good`,label:"Gut (gr\xFCn)",type:"color"},{key:`design.colors.${e}.alert`,label:"Warnung (rot)",type:"color"},{key:`design.colors.${e}.cold`,label:"K\xFChl (blau)",type:"color"},{key:`design.colors.${e}.art`,label:"Bild im Hintergrund",type:"color",when:n=>Ge(n.theme??n.design?.theme)},{key:`design.colors.${e}.art_2`,label:"Bild im Hintergrund, zweite Farbe",type:"color",when:n=>Ge(n.theme??n.design?.theme)}],ar=[[void 0,"wie der Stil"],["solid","gef\xFCllt"],["glass","Glas"],["outline","nur Umriss"],["none","ohne Fl\xE4che"]],Hi=[{key:"design.radius",label:"Eckenradius der Karten (px)",type:"number",min:0,max:80,placeholder:"wie Stil"},{key:"design.card_style",label:"Karten",type:"select",options:ar},{key:"design.gap",label:"Abstand der Kacheln (px)",type:"number",min:0,max:64,placeholder:"16"},{key:"design.css",label:"Eigenes CSS (alle Displays)",type:"textarea",placeholder:":host { --af-accent: #e0a060 }",help:"F\xFCr Fortgeschrittene: gilt im Display; Farben und Abst\xE4nde \xFCber --af-\u2026-Variablen."}],bt=[{key:"design.language",label:"Sprache",type:"select",options:[[void 0,"automatisch (wie der HA-Benutzer)"],["de","Deutsch"],["en","English"],["nl","Nederlands"],["fr","Fran\xE7ais"]],help:"Display, Studio und KI-Zusammenfassung"},{key:"design.mode",label:"Hell/Dunkel",type:"select",options:fs},{key:"design.fonts.display",label:"Schrift Uhr & Titel",type:"select",options:Qe},{key:"design.fonts.text",label:"Schrift Text",type:"select",options:Qe},{key:"design.type_breathe",label:"Schrift atmet mit dem Tag",type:"boolean",help:"Variable Titelschriften werden morgens etwas kr\xE4ftiger und abends etwas feiner \u2013 so langsam, dass man es nicht sieht. Nicht bei E-Ink und \u201Eweniger Bewegung\u201C."},{key:"design.palette",label:"Farbpalette",type:"select",options:[[void 0,"Farben des Stils"],...Object.entries(we).map(([e,n])=>[e,n.name]),["tagesverlauf","Tagesverlauf (wandert mit der Uhrzeit)"],["eigen","Eigene Farbe"]],help:"F\xE4rbt den ganzen Stil; eigene Farben gehen vor."},{key:"design.tone",label:"Eigene Farbe",type:"color",when:e=>e.design?.palette==="eigen",help:"F\xE4rbt den ganzen Stil; Helligkeit und Kontrast bleiben."},{key:"design.motif",label:"Bild im Hintergrund",type:"select",options:[[void 0,"in den gew\xE4hlten Farben"],["style","immer in den Farben des Stils"],["none","ohne Bild"]],when:e=>Ge(e.design?.theme)},{key:"design.ha_theme",label:"HA-Theme",type:"select",options:()=>[[void 0,"das in Home Assistant aktive"],...F.themes.map(e=>[e,e])],when:e=>(e.design?.theme??e.theme)==="ha_theme",help:"F\xFCr den Stil \u201EWie mein HA-Theme\u201C"},{key:"design.accent",label:"Akzentfarbe",type:"color",help:"Leer = Farbe des Stils"},{key:"design.text_size",label:"Textgr\xF6\xDFe",type:"select",options:[[void 0,"normal"],["large","gro\xDF (+15 %)"],["xlarge","sehr gro\xDF (+30 %)"],["far","aus der Ferne (+30 %, ohne Kleingedrucktes)"]],help:"Kleinere Texte (Beschriftungen, Listen, Details) \u2013 f\xFCr Lesen aus der Entfernung"},{key:"design.contrast",label:"Kontrast",type:"select",options:[[void 0,"normal (ruhig)"],["high","hoch (ged\xE4mpfte Schrift kr\xE4ftiger)"]]},{key:"design.evening",label:"Abendstimmung",type:"select",options:[["sun","an: nach Sonnenuntergang w\xE4rmere Farben"],["flow","flie\xDFend: Farben werden mit dem Sonnenstand langsam w\xE4rmer"],["off","aus"]],help:"\u201EAn\u201C wirkt nur im dunklen Modus. \u201EFlie\xDFend\u201C legt mit sinkender Sonne einen warmen Schleier \xFCber alles \u2013 morgens klar, abends warm, auch im hellen Modus."},{key:"design.photo_colors",label:"Farben passend zum Foto",type:"boolean",help:"Der ganze Stil nimmt die Farben des gezeigten Fotos an und beh\xE4lt sie bis zum n\xE4chsten Foto \u2013 l\xE4uft Musik mit Cover-Farben, gehen die vor."},{key:"design.glass",label:"Glas",type:"select",options:[[void 0,"wie der Stil"],["classic","klassisch"],["liquid","Liquid Glass"]],help:"Wirkt bei Karten aus Milchglas (Stile wie Glas, Daheim, Aurora oder Karten \u201EGlas\u201C): helle Lichtkante, die mit dem Sonnenstand wandert, etwas kr\xE4ftigere Farben hinter dem Glas. Ger\xE4te ohne Unsch\xE4rfe-Effekt bleiben klassisch."},{key:"design.photo_tint",label:"Fotos t\xF6nen",type:"select",options:[[void 0,"aus \u2013 Originalfarben"],["accent","leicht in Akzentfarbe"],["duotone","zweifarbig (Duoton aus Hintergrund und Akzent)"]],help:"Legt einen Hauch der Farben \xFCber die Fotos, damit sie zum Stil passen \u2013 \u201Ezweifarbig\u201C macht daraus ein Duoton aus Hintergrund- und Akzentfarbe."},{key:"design.data_color.entity",label:"Daten als Farbe",type:"entity",domains:["sensor","input_number"],placeholder:"aus",help:"Ein Wert f\xE4rbt Akzent und Hintergrund leicht ein \u2013 so liest man die Lage aus drei Metern. Feld leer = aus, dann gelten die Farben des Stils."},{key:"design.data_color.scale",label:"Farbskala",type:"select",options:[[void 0,"gr\xFCn \u2192 rot (z. B. Strompreis)"],["temperature","blau \u2192 rot (Temperatur)"]],when:e=>!!e.design?.data_color?.entity},{key:"design.data_color.low",label:"Wert f\xFCr gr\xFCn/blau",type:"number",step:.01,when:e=>!!e.design?.data_color?.entity},{key:"design.data_color.high",label:"Wert f\xFCr rot",type:"number",step:.01,when:e=>!!e.design?.data_color?.entity}],yt=[{key:"summary.enabled",label:"Zusammenfassung",type:"boolean",help:"Gemini (ai_task) fasst Wetter, Termine, M\xFCll, Strom, Auto und Haus zusammen."},{key:"summary.times",label:"Erstellen um",type:"text",placeholder:"05:30, 12:00, 17:30",help:"Uhrzeiten mit Komma; jede ist eine Anfrage an die KI.",when:e=>!!e.summary?.enabled},{key:"summary.style",label:"Stil",type:"select",options:[[void 0,"Knapp, nur Fakten"],["friendly","Freundlich"]],when:e=>!!e.summary?.enabled},{key:"summary.review",label:"Abendr\xFCckblick",type:"boolean",default:!0,help:"Die Abend-\xDCbersicht (ab 16 Uhr) beginnt mit dem Tag: wer an der T\xFCr war, welche Ger\xE4te fertig wurden.",when:e=>!!e.summary?.enabled},{key:"summary.review_entities",label:"Werte f\xFCr den R\xFCckblick",type:"entities",help:"Tageswerte, die der Abendr\xFCckblick nennt \u2013 etwa Strom heute, Solar heute, Schritte oder Pakete.",when:e=>!!e.summary?.enabled&&e.summary?.review!==!1},{key:"summary.ai_task",label:"KI",type:"entity",domains:["ai_task"],placeholder:"automatisch: Gemini",when:e=>!!e.summary?.enabled}],ve=[{key:"design.ambient.type",label:"Hintergrund-Animation",type:"select",options:[[void 0,"Signatur des Stils"],...We.slice(1)],help:"Sehr ruhig; nachts aus. Pro Seite \xE4nderbar."},{key:"design.ambient.strength",label:"St\xE4rke",type:"select",options:[[void 0,"dezent"],[2,"mittel"],[3,"deutlich"]]},{key:"design.ambient.speed",label:"Tempo",type:"select",options:[[void 0,"langsam"],["normal","normal"]]},{key:"design.ambient.color",label:"Farbe der Animation",type:"color",help:"Leer = passend zum Stil (Glitzer: Akzentfarbe)"},{key:"design.transition.type",label:"Seitenwechsel",type:"select",options:[[void 0,"wie der Stil"],...Je],help:"\u201EWie der Stil\u201C: Papier bl\xE4ttert, Glas wird weich, Swiss schiebt, Art d\xE9co \xF6ffnet wie ein Vorhang \u2013 ruhige Stile blenden \xFCber."},{key:"design.transition.duration",label:"Dauer (s)",type:"number",min:.2,max:10,step:.1,placeholder:"wie der Stil"},{key:"design.cover_colors",label:"Farben passend zum Cover",type:"boolean",help:"L\xE4uft Musik, nimmt der ganze Stil die Farben des Album-Covers an, auch sein Bild im Hintergrund \u2013 danach blendet es weich zur\xFCck."},{key:"design.cover_players",label:"Nur diese Player",type:"entities",domains:["media_player"],help:"Leer = alle",when:e=>!!e.design?.cover_colors},{key:"design.chart_motion",label:"Zahlen, Balken und Diagramme",type:"select",options:[[void 0,"wie der Stil"],...bs],help:"Gilt f\xFCr alle Balken, Kurven, Ringe und Zahlen. Beginnt erst, wenn der Seitenwechsel die Seite eingeblendet hat. Auf E-Ink und bei \u201Eweniger Bewegung\u201C immer still."},{key:"design.motion.duration",label:"Dauer der Bewegung (s)",type:"number",min:.2,max:5,step:.1,placeholder:"1.1",help:"z. B. 0.7 flott \xB7 1.8 gem\xE4chlich",when:Ee},{key:"design.motion.strength",label:"Deutlichkeit",type:"select",options:[[void 0,"normal"],...ys.filter(([e])=>e!=="normal")],when:Ee},{key:"design.motion.stagger",label:"Karten nacheinander",type:"select",options:[[void 0,"sanft"],...ks.filter(([e])=>e!=="soft")],when:Ee},{key:"design.motion.highlight",label:"Neue Werte hervorheben",type:"select",options:[[void 0,"kurz aufleuchten"],["arrow","Pfeil \u25B2\u25BC"],["both","aufleuchten und Pfeil"],["off","aus"]],help:"Wenn sich ein Wert \xE4ndert, w\xE4hrend die Seite zu sehen ist \u2013 z. B. Strompreis oder Temperatur",when:Ee},{key:"design.motion.change",label:"Zahl \xE4ndert sich",type:"select",options:[[void 0,"Ziffern rollen wie bei einem Z\xE4hlwerk"],["count","Zahl z\xE4hlt hoch oder runter"]],help:"Wenn ein neuer Wert kommt, w\xE4hrend die Seite zu sehen ist.",when:Ee},{key:"design.motion.react",label:"Kacheln reagieren",type:"select",options:[[void 0,"nein"],["pulse","ja \u2013 pulsieren beim Einschalten, h\xFCpfen beim Ausschalten"]],help:"z. B. T\xFCr geht auf: die Kachel pulsiert. W\xE4sche fertig: sie h\xFCpft einmal.",when:Ee},{key:"design.motion.idle",label:"Solange eine Seite steht",type:"select",options:[[void 0,Pi[0][1]],...Pi.slice(1)],help:"Lebendig: aktuelle Werte pulsieren leise. \u201EStillstehen\u201C h\xE4lt auch die Signatur im Hintergrund an. Nie nachts, auf E-Ink oder bei \u201Eweniger Bewegung\u201C.",when:Ee},{key:"design.motion.count",label:"Hochz\xE4hlen",type:"select",options:[[void 0,"alle Zahlen"],["big","nur gro\xDFe Zahlen"],["none","keine"]],when:Ee},{key:"design.motion.when",label:"Bewegen bei neuen Werten",type:"select",options:[[void 0,"ja \u2013 Zahlen und Balken gleiten zum neuen Wert"],["page","nein \u2013 nur beim Erscheinen der Seite"]],when:Ee}],Ki=[{key:"design.news_band.enabled",label:"Auf allen Seiten zeigen",type:"boolean",help:"L\xE4uft am unteren Rand \u2013 unabh\xE4ngig davon, welche Seite gerade zu sehen ist. Pro Display abschaltbar (Display \u2192 Inhalte \u2192 Laufband)."},{key:"design.news_band.feeds",label:"Quellen",type:"list",addLabel:"Quelle",help:"Leer = Quellen in der Sprache der Anzeige.",itemLabel:e=>je.find(([n])=>n===e.value)?.[1]??e.value??"Quelle",newItem:()=>({value:Ve()[0]}),fields:[{key:"value",label:"Quelle",type:"text",check:"feed",suggestions:je,placeholder:"bbc, tagesschau \u2026 oder https://\u2026"}],when:e=>!!e.design?.news_band?.enabled},{key:"design.news_band.interleave",label:"Quellen mischen",type:"boolean",help:"Reihum aus allen Quellen, und jeder Durchlauf bringt andere Schlagzeilen \u2013 sonst immer die neuesten zuerst, egal von wem.",when:e=>!!e.design?.news_band?.enabled},{...hs,key:"design.news_band.mute",when:e=>!!e.design?.news_band?.enabled},{...us,key:"design.news_band.thumb",when:e=>!!e.design?.news_band?.enabled},{...ms,key:"design.news_band.age",when:e=>!!e.design?.news_band?.enabled},{key:"design.news_band.times",label:"Nur zu diesen Zeiten",type:"list",addLabel:"Zeitraum",help:"Leer = immer. Zum Beispiel morgens und abends \u2013 auch \xFCber Mitternacht. Eine Zeile von Zuhause bekommt ihre Zeiten unter \u201ENur wenn au\xDFerdem \u2026\u201C.",itemLabel:e=>`${e.after||"00:00"}\u2013${e.before||"24:00"}`,newItem:()=>({after:"06:00",before:"09:00"}),fields:[{key:"after",label:"ab",type:"text",placeholder:"06:00"},{key:"before",label:"bis",type:"text",placeholder:"09:00"}],when:e=>!!e.design?.news_band?.enabled},{key:"design.news_band.mix",label:"Mit dem Laufband f\xFCr Zuhause mischen",type:"boolean",help:"Ein Band statt zwei: Die Zeilen von Zuhause laufen vor den Meldungen. Wo das Nachrichten-Laufband aus ist (z. B. Fernseher), steht das Laufband f\xFCr Zuhause weiter allein.",when:e=>!!e.design?.news_band?.enabled},{key:"design.news_band.weave",label:"Zuhause und Nachrichten im Wechsel",type:"boolean",help:"Verteilt die Zeilen von Zuhause gleichm\xE4\xDFig zwischen die Meldungen, statt sie alle vorweg zu zeigen.",when:e=>!!e.design?.news_band?.enabled&&!!e.design.news_band.mix},{key:"design.news_band.tips",label:"Tipps zu Ambiframe einblenden",type:"boolean",help:"Ab und zu l\xE4uft zwischen den Meldungen ein kurzer Tipp mit, was Ambiframe noch kann \u2013 jeden Tag zehn andere. Antippen zeigt ihn in Ruhe.",when:e=>!!e.design?.news_band?.enabled},{key:"design.news_band.tips_every",label:"Ein Tipp alle (Minuten)",type:"number",min:1,max:60,placeholder:"5",when:e=>!!e.design?.news_band?.enabled&&!!e.design.news_band.tips},{...Ni,key:"design.news_band.flow",when:e=>!!e.design?.news_band?.enabled},{...Mi,key:"design.news_band.interval",when:e=>!!e.design?.news_band?.enabled&&e.design.news_band.flow==="fade"},{key:"design.news_band.speed",label:"Tempo (px/s)",type:"number",min:10,max:200,placeholder:"45",when:e=>!!e.design?.news_band?.enabled&&e.design.news_band.flow!=="fade"},{...ge,key:"design.news_band.big_view",when:e=>!!e.design?.news_band?.enabled}],Bi=[{key:"design.ticker_look",label:"Form der Laufb\xE4nder",type:"select",options:[[void 0,"Passend zum Stil"],["bar","Leiste \xFCber die ganze Breite"],["float","Schwebend \u2013 abgerundet, mit Abstand zum Rand"],["line","Nur Linie \u2013 ohne Fl\xE4che, sanfter Verlauf"]],help:"Gilt f\xFCr beide B\xE4nder. \u201EPassend zum Stil\u201C: schwebend bei Glas, Aurora, Verspielt \u2026, nur Linie bei Editorial, Swiss \u2026, sonst Leiste."},{key:"design.ticker_size",label:"Gr\xF6\xDFe der Laufb\xE4nder",type:"select",options:[[void 0,"Normal"],["large","Gro\xDF"],["xlarge","Sehr gro\xDF"]],help:"H\xF6he und Schrift, gilt f\xFCr beide B\xE4nder. Die Kacheln dar\xFCber r\xFCcken etwas zusammen. Pro Display \xE4nderbar."},{key:"design.ticker_detail",label:"Antippen zeigt Einzelheiten",type:"boolean",default:!0,help:"Ein Tipp auf eine Zeile \xF6ffnet eine Ansicht mit allen Einzelheiten: welche Fenster offen sind, seit wann, der volle Text einer Warnung. Pro Zeile abschaltbar."},{...Ni,key:"design.home_ticker_flow"},{...Mi,key:"design.home_ticker_interval",when:e=>e.design?.home_ticker_flow==="fade"},{key:"design.home_ticker_speed",label:"Tempo (px/s)",type:"number",min:10,max:200,placeholder:"45",help:"Wie beim Nachrichten-Laufband. Das Band l\xE4uft nur, wenn die Zeilen nicht hineinpassen \u2013 sonst steht es still.",when:e=>e.design?.home_ticker_flow!=="fade"},{key:"design.home_ticker",label:"",type:"list",addLabel:"Zeile",itemLabel:e=>`${e.text||(e.kind==="batteries"?a("Schwache Akkus"):e.kind==="warnings"?a("Warnungen"):e.kind==="group"?a("Gruppe"):e.kind==="music"?a("Musik"):e.kind==="conflicts"?a("Passt nicht zusammen"):e.kind==="history"?a("Letzte Mitteilungen"):e.kind==="holidays"?a("Feiertage"):e.entity)||a("Zeile")}`,newItem:()=>({entity:"",state:"on"}),fields:[{key:"enabled",label:"Zeigen",type:"boolean",default:!0},{key:"kind",label:"Art",type:"select",options:[[void 0,"Eine Entit\xE4t"],["group","Gruppe (z. B. alle offenen Fenster)"],["conflicts","Passt nicht zusammen (Fenster offen + Heizung, Regen, niemand da)"],["batteries","Alle schwachen Akkus"],["warnings","Warnungen (DWD, NINA \u2026)"],["music","Musik \u2013 was gerade l\xE4uft"],["history","Letzte Mitteilungen des Displays"],["holidays","Feiertage und \u201EHeute ist \u2026\u201C"]]},{key:"checks",label:"Pr\xFCfen",type:"multi",options:()=>[["heating","Fenster offen, Heizung im selben Bereich l\xE4uft"],["rain","Fenster offen, es regnet"],["away","Fenster offen, niemand zu Hause"]],help:"Nichts gew\xE4hlt = alle. Fenster und T\xFCren: alle Sensoren mit Ger\xE4teklasse Fenster/T\xFCr/\xD6ffnung \u2013 Heizung und Fenster brauchen denselben Bereich.",when:e=>e.kind==="conflicts"},{key:"entities",label:"Nur diese Fenster/T\xFCren",type:"entities",domains:["binary_sensor"],help:"Leer = alle automatisch",when:e=>e.kind==="conflicts"},{key:"exclude",label:"Nicht melden",type:"entities",domains:["binary_sensor"],help:"z. B. die Gartent\xFCr, die im Sommer offen steht",when:e=>e.kind==="conflicts"},{key:"after",label:"Erst nach (Minuten)",type:"number",min:0,placeholder:"2",help:"Kurzes L\xFCften oder Durchgehen ist kein Hinweis wert.",when:e=>e.kind==="conflicts"},{key:"text",label:"Text (Heizung)",type:"text",placeholder:"{area}: Fenster offen, Heizung l\xE4uft",help:"{area} = Bereich",when:e=>e.kind==="conflicts"},{key:"entities",label:"Player",type:"entities",domains:["media_player"],help:"Leer = alle Player. Gruppen zeigen jeden Titel nur einmal.",when:e=>e.kind==="music"},{key:"text",label:"Text",type:"text",placeholder:"{title} \u2013 {artist} \xB7 {where}",help:"{title}, {artist}, {album}, {where} (Raum)",when:e=>e.kind==="music"},{key:"cover",label:"Cover zeigen",type:"boolean",default:!0,when:e=>e.kind==="music"},{key:"entity",label:"Entit\xE4t",type:"entity",when:e=>!e.kind},{key:"entities",label:"Entit\xE4ten der Gruppe",type:"entities",help:"Treffen mehrere zu, steht eine Zeile statt vieler \u2013 ein Tipp zeigt die einzelnen.",when:e=>e.kind==="group"},{key:"text",label:"Text",type:"text",placeholder:"Name der Entit\xE4t",help:"In Gruppen: {n} = Anzahl, {names} = Namen, z. B. \u201E{n} Fenster offen\u201C. Bei einer Entit\xE4t: {state}, ein Attribut wie {message} oder eine andere Entit\xE4t wie {sensor.ladestand}.",when:e=>!e.kind||e.kind==="group"},{key:"names",label:"Namen in der Zeile",type:"select",options:[[void 0,"Name der Entit\xE4t"],["area","Bereich (Flur, Keller \u2026)"]],when:e=>e.kind==="group"},{key:"min",label:"Erst ab (Anzahl)",type:"number",min:1,placeholder:"1",help:"z. B. 2: erst zeigen, wenn mindestens zwei zutreffen",when:e=>e.kind==="group"},{key:"state",label:"Zeigen bei Zustand",type:"text",placeholder:"on",help:"Mehrere mit Komma (cleaning,returning), ein ! davor hei\xDFt \u201Ealle au\xDFer\u201C (!none).",when:e=>(!e.kind||e.kind==="group")&&e.above==null&&e.below==null},{key:"below",label:"\u2026 oder Wert unter",type:"number",when:e=>!e.kind||e.kind==="group"},{key:"above",label:"\u2026 oder Wert \xFCber",type:"number",when:e=>!e.kind||e.kind==="group"},{key:"after",label:"Erst nach (Minuten)",type:"number",min:0,help:"z. B. 20: Fenster erst melden, wenn es 20 Minuten offen steht",when:e=>!e.kind||e.kind==="group"},{key:"hold",label:"Stehen lassen (Minuten)",type:"number",min:0,placeholder:"0",help:"Die Zeile bleibt so lange stehen, auch wenn der Zustand schon vorbei ist \u2013 z. B. 2 bei \u201EBewegung erkannt\u201C oder der Klingel.",when:e=>e.kind!=="warnings"&&e.kind!=="music"&&e.kind!=="holidays"},{key:"action",label:"\u201EHeute ist \u2026\u201C (Aktionstage)",type:"boolean",default:!0,when:e=>e.kind==="holidays"},{key:"special",label:"Besondere Tage ohne frei (Muttertag, Nikolaus \u2026)",type:"boolean",default:!0,when:e=>e.kind==="holidays"},{key:"minutes",label:"Wie weit zur\xFCck (Minuten)",type:"number",min:1,placeholder:"60",when:e=>e.kind==="history"},{key:"below",label:"Melden unter (%)",type:"number",min:1,max:100,placeholder:"15",when:e=>e.kind==="batteries"},{key:"exclude",label:"Nicht melden",type:"entities",domains:["sensor","binary_sensor"],when:e=>e.kind==="batteries"},{key:"warn_entities",label:"Warn-Entit\xE4ten",type:"entities",domains:["binary_sensor","sensor"],help:"Leer = alle aktiven Warnungen von NINA und DWD automatisch \u2013 mit ihrem Text, rot und vor allen anderen Zeilen.",when:e=>e.kind==="warnings"},{key:"icon",label:"Icon",type:"icon"},{key:"detail",label:"Antippen zeigt Einzelheiten",type:"boolean",default:!0},{key:"pin",label:"Als Warnung stehen lassen",type:"boolean",help:"F\xFCr Unwetter, Wasser oder Rauch: Solange die Zeile zutrifft, steht sie links fest in Warnfarbe, und alles andere wechselt daneben weiter."},{key:"show_if",label:"Nur wenn au\xDFerdem \u2026",type:"conditions",help:"Eigene Kombinationen \u2013 z. B. Zeile \u201EFenster offen\u201C nur, wenn auch die Heizung an ist."},{key:"displays",label:"Nur auf diesen Displays",type:"multi",options:()=>F.displays,help:"Nichts gew\xE4hlt = auf allen"}]}],kt=[{key:"photos.folder",label:"Fotos aus Home Assistant",type:"text",placeholder:"media-source://media_source/local/ambiframe",help:"Ordner oder Album aus HA \u2192 Medien \u2013 auch Immich, Synology Photos & Co., wenn sie in HA eingebunden sind."},{key:"photos.icloud",label:"iCloud-Album",type:"text",placeholder:"https://photos.icloud.com/shared/album/\u2026",help:"Fotos-App \u2192 Album teilen \u2192 \u201E\xD6ffentliche Website\u201C an \u2192 Link kopieren. Wird mit dem Ordner gemischt."},{key:"photos.google",label:"Google-Fotos-Album",type:"text",placeholder:"https://photos.app.goo.gl/\u2026",help:"Album \u2192 Teilen \u2192 Link erstellen. Inoffiziell (Google bietet daf\xFCr keine Schnittstelle mehr) und bis etwa 300 Fotos."},{key:"photos.placeholder",label:"Platzhalter-Bilder",type:"select",options:Xt,help:"Solange keine eigenen Fotos da sind."},{key:"photos.placeholder_mix",label:"Platzhalter untermischen",type:"boolean",help:"Auch zwischen die eigenen Fotos",when:e=>(e.photos?.placeholder??"bing")!=="none"},{key:"photos.bing_market",label:"Bing-Region",type:"select",options:[[void 0,"wie die Sprache von Home Assistant"],["de-DE","Deutschland"],["de-AT","\xD6sterreich"],["de-CH","Schweiz"],["en-US","USA"],["en-GB","United Kingdom"],["en-CA","Canada"],["en-AU","Australia"],["en-IN","India"],["fr-FR","France"],["es-ES","Espa\xF1a"],["it-IT","Italia"],["nl-NL","Nederland"],["ja-JP","\u65E5\u672C"],["zh-CN","\u4E2D\u56FD"],["pt-BR","Brasil"]],help:"Bilder und Bildunterschriften der Bing-Bilder des Tages",when:e=>(e.photos?.placeholder??"bing")==="bing"},{key:"photos.credit",label:"Bildunterschrift",type:"boolean",help:"Ort oder Titel und Urheber, soweit die Quelle sie liefert"},{key:"photos.portrait",label:"Hochkant-Fotos",type:"select",options:[[void 0,"zwei nebeneinander"],["fit","ganz zeigen, unscharf hinterlegt"],["fill","f\xFCllend zuschneiden"]],help:"Wie Hochkant-Fotos auf einem Display im Querformat erscheinen"},{key:"photos.hide",label:"Fotos am Display ausblenden",type:"boolean",default:!0,help:"Lange dr\xFCcken \u2192 \u201EFoto nie wieder zeigen\u201C. Es fehlt dann auf allen Displays, im Album bleibt es. Nicht f\xFCr G\xE4ste und Kinder."}],vt=[{key:"photos.motion",label:"Foto-Bewegung",type:"select",options:[["off","aus \u2013 Foto steht"],["soft","sanft"],[void 0,"normal"],["strong","deutlich"]],help:"Langsames Zoomen und Schwenken \u2013 die Richtung wechselt von Foto zu Foto"}];var hm={Bedienung:"touch touch_idle touch_ground touch_order voice control nav intro travel_hours pause_minutes","L\xE4uft von selbst weiter":"watchdog self_heal",Bildschirm:"orientation screen_off oled lite",Mitteilungen:"reminders reminders_stack history history_badge history_badge_pos history_hours",Lesbarkeit:"text_size far_view kids_text_size contrast"},se=e=>as(hm,[{key:"name",label:"Name",type:"text"},{key:"theme",label:"Stil",type:"select",options:[[void 0,"wie alle Displays"],...Oe.map(n=>[n.id,n.name])]},{key:"mode",label:"Hell/Dunkel",type:"select",options:[[void 0,"wie alle Displays"],...fs]},{key:"orientation",label:"Ausrichtung",type:"select",options:[[void 0,"Automatisch (nach Ger\xE4t, auch beim Drehen)"],["landscape","Immer quer"],["portrait","Immer hoch"]]},{key:"transition.type",label:"\xDCbergang",type:"select",options:[[void 0,"wie alle Displays"],...Je]},{key:"transition.duration",label:"\xDCbergang (s)",type:"number",min:.2,max:10,step:.1,placeholder:"wie alle Displays"},{key:"night.entity",label:"Nacht, wenn an",type:"entity",domains:["input_boolean","binary_sensor","switch","schedule"]},{key:"night.page",label:"Nachtseite",type:"select",options:[[void 0,"eingebaut"],...e.pages.map(n=>[n.id,n.name])]},{key:"night.tone",label:"Nachtfarbe",type:"select",options:[[void 0,"Bernstein"],["red","tiefes Rot (wie \u201ENachtwache\u201C)"]],help:"Farbe gedimmter Seiten in der Nacht. Rot blendet am wenigsten."},{key:"touch",label:"Antippen",type:"select",options:[["view","Nur ansehen"],[void 0,"Nur eigene Schalter"],["details","Gro\xDF \xF6ffnen"],["control","Bedienen"]],help:"Was man an diesem Display darf: nur ansehen, Kacheln gro\xDF \xF6ffnen oder Licht, Rolll\xE4den, Heizung und Szenen bedienen.",when:n=>n.profile!=="tv"},{key:"touch_idle",label:"Gro\xDFansicht schlie\xDFt nach (s)",type:"number",min:10,max:600,placeholder:"30",help:"Ohne Ber\xFChrung so lange, bis die Seite wieder erscheint. Leer = 30, bei Nachrichten 90. L\xE4uft ein Video, bleibt es bis zum Ende.",when:n=>/^(details|control)$/.test(n.touch)&&n.profile!=="tv"},{key:"touch_ground",label:"Hintergrund beim Steuern",type:"select",options:[[void 0,"wie die Seite (Foto oder Fl\xE4che)"],["plain","ruhige Fl\xE4che des Stils"]],help:"R\xE4ume liegen auf dem Foto oder der Fl\xE4che der Seite, die gerade l\xE4uft. Kamera, Musik und Nacht bekommen immer die ruhige Fl\xE4che.",when:n=>n.touch==="control"&&n.profile!=="tv"},{key:"touch_order",label:"Reihenfolge im Raum",type:"select",options:[[void 0,"immer gleich: Licht, Heizung, Rolll\xE4den, Musik \u2026"],["used","oft Benutztes zuerst"]],help:"Dieses Ger\xE4t merkt sich, was hier geschaltet wird, und stellt es im Raum nach vorn \u2013 auch einzelne Lampen und Szenen. Solange ein Raum offen ist, r\xFCckt nichts. Was lange niemand anfasst, wandert von allein zur\xFCck.",when:n=>n.touch==="control"&&n.profile!=="tv"},{key:"voice.enabled",label:"Sprechen",type:"boolean",help:"Ein Mikrofon am rechten Rand: Frag etwas oder schalte dein Zuhause, mit dem Sprachassistenten von Home Assistant. Nicht f\xFCr G\xE4ste und Kinder. In der HA-App \xF6ffnet sich die Spracheingabe der App. Im Browser und in Fully gibt es das Mikrofon nur \xFCber https; sonst tippst du oder diktierst mit der Tastatur des Ger\xE4ts.",when:n=>n.touch==="control"&&n.profile!=="tv"},{key:"voice.pipeline",label:"Sprachassistent",type:"select",options:()=>F.pipelines,help:"Anlegen und \xE4ndern kannst du sie in Home Assistant unter Einstellungen \u2192 Sprachassistenten.",when:n=>n.touch==="control"&&n.profile!=="tv"&&!!n.voice?.enabled},{key:"voice.speak",label:"Antwort vorlesen",type:"boolean",help:"Der Sprachassistent braucht daf\xFCr eine Stimme. Stumm und Ruhezeit des Displays gelten auch hier. Die HA-App entscheidet das selbst.",when:n=>n.touch==="control"&&n.profile!=="tv"&&!!n.voice?.enabled},{key:"voice.button",label:"Mikrofon-Knopf zeigen",type:"boolean",default:!0,help:"Aus: \u201ESprechen\u201C steht nur im Schnellmen\xFC (lange dr\xFCcken).",when:n=>n.touch==="control"&&n.profile!=="tv"&&!!n.voice?.enabled},{key:"control.enabled",label:"Dashboard und Schnellmen\xFC",type:"boolean",default:!0,help:"Aus: kein Dashboard, kein Schnellmen\xFC und keine Pfeile zum Bl\xE4ttern.",when:n=>n.touch!=="view"},{key:"nav",label:"Pfeile zum Bl\xE4ttern",type:"boolean",default:!0,help:"Dezent unten links und rechts: vorherige und n\xE4chste Seite, ohne Ambiframe zu verlassen",when:n=>n.control?.enabled!==!1},{key:"intro",label:"Einf\xFChrung in die Gesten",type:"boolean",default:!0,help:"Einmal je Ger\xE4t: Wer zum ersten Mal auf eine freie Stelle tippt, sieht kurz, was Tippen, lange Dr\xFCcken und Wischen bewirken. Sp\xE4ter jederzeit wieder: lange dr\xFCcken \u2192 Mehr \u2192 Gesten.",when:n=>n.control?.enabled!==!1&&n.touch!=="view"&&n.profile!=="tv"},{key:"control.mode",label:"So erscheint das Dashboard",type:"select",options:[[void 0,"Dashboard \xFCber Ambiframe (Antippen)"],["screensaver","Dashboard in Fully, Ambiframe als Bildschirmschoner"]],help:"Bildschirmschoner: Fully zeigt das Dashboard, nach der Wartezeit ohne Ber\xFChrung erscheint Ambiframe. Klingel und Kamera holen Ambiframe sofort nach vorn. Fully wird automatisch umgestellt. Mit Hemma: dort den eigenen Bildschirmschoner ausschalten, sonst laufen zwei.",when:n=>n.touch!=="view"&&n.control?.enabled!==!1},{key:"control.dashboard",label:"Dashboard",type:"select",options:n=>ps(n.control?.dashboard),help:"Erscheint beim Antippen des Displays.",link:n=>Jl(n.control?.dashboard),when:n=>n.touch!=="view"&&n.control?.enabled!==!1},{key:"control.dashboard",label:"Eigene Adresse",type:"text",placeholder:"/lovelace/kueche",help:"Statt der Auswahl oben, z. B. eine bestimmte Ansicht eines Dashboards.",when:n=>n.touch!=="view"&&n.control?.enabled!==!1},{key:"control.idle",label:"Zur\xFCck nach (s)",type:"number",min:10,help:"Ohne Ber\xFChrung so lange, bis Ambiframe wieder erscheint",when:n=>n.touch!=="view"&&n.control?.enabled!==!1},{key:"travel_hours",label:"Zeitreise",type:"select",options:[[void 0,"einen Tag zur\xFCck"],[48,"zwei Tage zur\xFCck"],[72,"drei Tage zur\xFCck"],[0,"aus"]],help:"Im Schnellmen\xFC (lange dr\xFCcken): am Zeitstrahl ziehen, und Uhr und Kacheln laufen zur\xFCck \u2013 wer war da, was stand offen, wie warm war es? Nicht im G\xE4ste- und Kinder-Modus.",when:n=>n.touch!=="view"&&n.profile!=="tv"&&n.control?.enabled!==!1},{key:"pause_minutes",label:"Pause endet nach (min)",type:"number",min:0,placeholder:"60",help:"F\xFCr den Schalter \u201EPause\u201C in HA; 0 = nie"},{key:"watchdog.button",label:"Neustart-Taste",type:"entity",domains:["button","input_button"],help:"Wird gedr\xFCckt, wenn sich das Display nicht mehr meldet \u2013 z. B. Fully \u201EStart-URL laden\u201C."},{key:"watchdog.app",label:"iPad \xFCber die HA-App neu laden",type:"select",options:()=>{let n=e.displays.map(t=>t.watchdog?.app).filter(t=>!!t&&!F.apps.some(([i])=>i===t));return[[void 0,"aus"],...F.apps,...n.map(t=>[t,t])]},help:"F\xFCr ein iPad im Kiosk-Modus der Home-Assistant-App: Meldet es sich nicht mehr, etwa nach einem Neustart von Home Assistant, bekommt die App den Befehl, neu zu laden. In der App m\xFCssen Kiosk-Befehle erlaubt sein (ab Werk an).",when:n=>n.profile!=="tv"&&(F.apps.length>0||!!n.watchdog?.app)},{key:"watchdog.after",label:"Neustart nach (s)",type:"number",min:60,placeholder:"120",help:"So lange ohne Lebenszeichen, dann wird das Display neu gestartet.",when:n=>!!(n.watchdog?.button||n.watchdog?.app)},{key:"watchdog.notify",label:"Melden, wenn offline (Minuten)",type:"number",min:0,max:1440,placeholder:"aus",help:"Benachrichtigung in Home Assistant, wenn sich das Display so lange nicht meldet \u2013 verschwindet von selbst, sobald es wieder da ist. Ausgeschalteter Bildschirm z\xE4hlt nicht."},{key:"self_heal.enabled",label:"Selbstheilung",type:"boolean",default:!0,help:"Das Display l\xE4dt sich selbst neu, wenn etwas h\xE4ngt \u2013 nur wenn Home Assistant erreichbar ist, h\xF6chstens 3-mal in 30 Minuten. Jede Ma\xDFnahme steht unter \u201EZustand\u201C."},{key:"self_heal.offline",label:"Neu laden nach Verbindungsverlust (min)",type:"number",min:0,max:1440,placeholder:"5",help:"0 = nie",when:n=>n.self_heal?.enabled!==!1},{key:"self_heal.memory",label:"Neu laden, wenn der Speicher fast voll ist",type:"boolean",default:!0,when:n=>n.self_heal?.enabled!==!1},{key:"self_heal.nightly",label:"N\xE4chtlicher Neustart um",type:"text",placeholder:"aus, z. B. 03:30",help:"H\xE4lt \xE4ltere Tablets frisch. Uhrzeit als HH:MM, leer = aus.",when:n=>n.self_heal?.enabled!==!1},{key:"screen_off.away",label:"Bildschirm aus, wenn alle weg sind",type:"entities",domains:["person"],help:"Sind alle gew\xE4hlten Personen unterwegs, geht der Bildschirm aus (mit Fully) \u2013 Klingel, Kameras und Seiten aus Momenten wecken ihn trotzdem, Hinweise nicht. Leer = immer an."},{key:"oled",label:"OLED-Schutz",type:"boolean",help:"F\xFCr OLED-Bildschirme: Die Anzeige wandert alle paar Minuten unmerklich um wenige Pixel, damit nichts einbrennt. Am besten zusammen mit \u201Edunkel\u201C."},{key:"lite",label:"Grafik schonen",type:"select",options:[[void 0,"automatisch (wenn das Ger\xE4t ruckelt)"],[!0,"immer"],[!1,"nie"]],help:"F\xFCr schwache Tablets: Der Hintergrund steht still, statt sich langsam zu bewegen, und nichts pulsiert. Automatisch misst das Display ab und zu, wie fl\xFCssig das Ger\xE4t zeichnet, und schont es nur, wenn das hilft. Wie fl\xFCssig es ist, steht im Studio unter \u201EZustand\u201C. L\xE4uft ein Laufband, hilft zus\xE4tzlich \u201ENacheinander einblenden\u201C statt \u201EL\xE4uft durch\u201C."},{key:"reminders",label:"Erinnerungen oben rechts",type:"boolean",default:!0,help:"Z. B. \u201EW\xE4sche fertig\u201C nach einem Hinweis"},{key:"reminders_stack",label:"Stapeln ab",type:"select",options:[[void 0,"3 Erinnerungen"],[2,"2 Erinnerungen"],[4,"4 Erinnerungen"],[5,"5 Erinnerungen"],[0,"nie stapeln"]],when:n=>n.reminders!==!1,help:"Wie Mitteilungen bei iOS: ein Stapel mit Zahl, Antippen klappt ihn auf."},{key:"history",label:"Mitteilungszentrale",type:"boolean",default:!0,help:"Verlauf der Ereignisse \u2013 am Display lange dr\xFCcken, dann \u201EMehr\u201C und \u201EMitteilungen\u201C."},{key:"history_badge",label:"Glocke f\xFCr neue Mitteilungen",type:"boolean",default:!0,help:"Mit der Zahl der neuen: bis angesehen oder weggetippt, h\xF6chstens sechs Stunden. Nachts verborgen.",when:n=>n.history!==!1},{key:"history_badge_pos",label:"Ecke der Glocke",type:"select",options:[[void 0,"oben links"],["top-right","oben rechts"],["bottom-left","unten links"],["bottom-right","unten rechts"]],when:n=>n.history!==!1&&n.history_badge!==!1},{key:"history_hours",label:"Verlauf reicht zur\xFCck",type:"select",options:[[6,"6 Stunden"],[12,"12 Stunden"],[void 0,"24 Stunden"],[48,"2 Tage"],[168,"1 Woche"]],when:n=>n.history!==!1},{key:"ticker",label:"Nachrichten-Laufband",type:"select",options:[[void 0,"automatisch (am Fernseher nur nacheinander)"],[!0,"an"],[!1,"aus"]],help:"Am Fernseher ruckelt Durchlaufen. Dort erscheinen Nachrichten nur, wenn sie nacheinander einblenden (\u201EAlle Displays \u2192 Laufb\xE4nder \u2192 Ablauf\u201C). Im Videostream (AirPlay, Kamera) ist das Laufband immer aus."},{key:"text_size",label:"Textgr\xF6\xDFe",type:"select",options:[[void 0,"wie alle Displays"],["normal","normal"],["large","gro\xDF (+15 %)"],["xlarge","sehr gro\xDF (+30 %)"],["far","aus der Ferne (+30 %, ohne Kleingedrucktes)"]]},{key:"far_view",label:"Gro\xDFe Hauptaussage aus der Ferne",type:"select",options:[[void 0,"an"],[!1,"aus"]],help:"Seiten wie Wetter oder W\xE4sche zeigen von weitem einen gro\xDFen Satz, Antippen zeigt die Einzelheiten. Je Seite \xE4nderbar."},{key:"kids_text_size",label:"Textgr\xF6\xDFe im Kinder-Modus",type:"select",options:[[void 0,"wie sonst"],["large","gro\xDF (+15 %)"],["xlarge","sehr gro\xDF (+30 %)"],["far","aus der Ferne (+30 %, ohne Kleingedrucktes)"]]},{key:"home_ticker",label:"Laufband f\xFCr Zuhause",type:"select",options:[[void 0,"an"],[!1,"aus"]],help:"Die Zeilen legst du unter \u201EAlle Displays \u2192 Laufb\xE4nder\u201C fest."},{key:"contrast",label:"Kontrast",type:"select",options:[[void 0,"wie alle Displays"],["normal","normal"],["high","hoch"]]}]),_e=[{key:"design.accent",label:"Akzentfarbe",type:"color",help:"Leer = wie alle Displays"},{key:"design.ha_theme",label:"HA-Theme",type:"select",options:()=>[[void 0,"wie alle Displays"],...F.themes.map(e=>[e,e])],when:e=>e.theme==="ha_theme",help:"F\xFCr den Stil \u201EWie mein HA-Theme\u201C"},{key:"design.palette",label:"Farbpalette",type:"select",options:[[void 0,"wie alle Displays"],...Object.entries(we).map(([e,n])=>[e,n.name]),["tagesverlauf","Tagesverlauf"],["eigen","Eigene Farbe"],["stil","Farben des Stils"]]},{key:"design.tone",label:"Eigene Farbe",type:"color",when:e=>e.design?.palette==="eigen",help:"F\xE4rbt den ganzen Stil; Helligkeit und Kontrast bleiben."},{key:"design.motif",label:"Bild im Hintergrund",type:"select",options:[[void 0,"wie alle Displays"],["dye","in den gew\xE4hlten Farben"],["style","immer in den Farben des Stils"],["none","ohne Bild"]],when:e=>!e.theme||Ge(e.theme)},{key:"design.fonts.display",label:"Schrift Uhr & Titel",type:"select",options:[[void 0,"wie alle Displays"],...Qe.slice(1)]},{key:"design.fonts.text",label:"Schrift Text",type:"select",options:[[void 0,"wie alle Displays"],...Qe.slice(1)]},{key:"design.type_breathe",label:"Schrift atmet mit dem Tag",type:"select",options:[[void 0,"wie alle Displays"],[!0,"an"],[!1,"aus"]],help:"Variable Titelschriften werden morgens etwas kr\xE4ftiger und abends etwas feiner \u2013 so langsam, dass man es nicht sieht. Nicht bei E-Ink und \u201Eweniger Bewegung\u201C."},{key:"design.ambient.type",label:"Hintergrund-Animation",type:"select",options:[[void 0,"wie alle Displays"],...We]},{key:"design.ambient.strength",label:"St\xE4rke",type:"select",options:[[void 0,"wie alle Displays"],[1,"dezent"],[2,"mittel"],[3,"deutlich"]]},{key:"design.ambient.speed",label:"Tempo",type:"select",options:[[void 0,"wie alle Displays"],["slow","langsam"],["normal","normal"]]},{key:"design.ambient.color",label:"Farbe der Animation",type:"color",help:"Leer = passend zum Stil (Glitzer: Akzentfarbe)"},{key:"design.cover_colors",label:"Farben passend zum Cover",type:"select",options:[[void 0,"wie alle Displays"],[!0,"an"],[!1,"aus"]]},{key:"design.evening",label:"Abendstimmung",type:"select",options:[[void 0,"wie alle Displays"],["sun","an: nach Sonnenuntergang w\xE4rmere Farben"],["flow","flie\xDFend: Farben werden mit dem Sonnenstand langsam w\xE4rmer"],["off","aus"]],help:"\u201Ean\u201C wirkt nur im dunklen Modus, \u201Eflie\xDFend\u201C immer."},{key:"design.photo_colors",label:"Farben passend zum Foto",type:"select",options:[[void 0,"wie alle Displays"],[!0,"an"],[!1,"aus"]],help:"Der ganze Stil nimmt die Farben des gezeigten Fotos an und beh\xE4lt sie bis zum n\xE4chsten Foto \u2013 l\xE4uft Musik mit Cover-Farben, gehen die vor."},{key:"design.photo_tint",label:"Fotos t\xF6nen",type:"select",options:[[void 0,"wie alle Displays"],["off","aus \u2013 Originalfarben"],["accent","leicht in Akzentfarbe"],["duotone","zweifarbig (Duoton aus Hintergrund und Akzent)"]],help:"Legt einen Hauch der Farben \xFCber die Fotos, damit sie zum Stil passen \u2013 \u201Ezweifarbig\u201C macht daraus ein Duoton aus Hintergrund- und Akzentfarbe."},{key:"design.data_color.entity",label:"Daten als Farbe",type:"entity",domains:["sensor","input_number"],placeholder:"aus",help:"Ein Wert f\xE4rbt Akzent und Hintergrund leicht ein \u2013 so liest man die Lage aus drei Metern. Feld leer = aus, dann gelten die Farben des Stils."},{key:"design.data_color.scale",label:"Farbskala",type:"select",options:[[void 0,"gr\xFCn \u2192 rot (z. B. Strompreis)"],["temperature","blau \u2192 rot (Temperatur)"]],when:e=>!!e.design?.data_color?.entity},{key:"design.data_color.low",label:"Wert f\xFCr gr\xFCn/blau",type:"number",step:.01,when:e=>!!e.design?.data_color?.entity},{key:"design.data_color.high",label:"Wert f\xFCr rot",type:"number",step:.01,when:e=>!!e.design?.data_color?.entity},{key:"design.language",label:"Sprache",type:"select",options:[[void 0,"wie alle Displays"],["auto","automatisch (wie der HA-Benutzer)"],["de","Deutsch"],["en","English"],["nl","Nederlands"],["fr","Fran\xE7ais"]]},{key:"design.radius",label:"Eckenradius der Karten (px)",type:"number",min:0,max:80,placeholder:"wie alle Displays"},{key:"design.card_style",label:"Karten",type:"select",options:[[void 0,"wie alle Displays"],...ar.slice(1)]},{key:"design.glass",label:"Glas",type:"select",options:[[void 0,"wie alle Displays"],["classic","klassisch"],["liquid","Liquid Glass"]],help:"Wirkt bei Karten aus Milchglas (Stile wie Glas, Daheim, Aurora oder Karten \u201EGlas\u201C): helle Lichtkante, die mit dem Sonnenstand wandert, etwas kr\xE4ftigere Farben hinter dem Glas. Ger\xE4te ohne Unsch\xE4rfe-Effekt bleiben klassisch."},{key:"design.gap",label:"Abstand der Kacheln (px)",type:"number",min:0,max:64,placeholder:"wie alle Displays"},{key:"design.ticker_look",label:"Form der Laufb\xE4nder",type:"select",options:[[void 0,"wie alle Displays"],["bar","Leiste \xFCber die ganze Breite"],["float","Schwebend \u2013 abgerundet, mit Abstand zum Rand"],["line","Nur Linie \u2013 ohne Fl\xE4che, sanfter Verlauf"]]},{key:"design.ticker_size",label:"Gr\xF6\xDFe der Laufb\xE4nder",type:"select",options:[[void 0,"wie alle Displays"],["normal","Normal"],["large","Gro\xDF"],["xlarge","Sehr gro\xDF"]]},{key:"design.css",label:"Eigenes CSS (nur dieses Display)",type:"textarea",placeholder:":host { --af-accent: #e0a060 }",help:"Erg\xE4nzt das CSS aus dem Design."}],Gi=[{key:"stream.enabled",label:"Videostream",type:"boolean",help:"Legt die Kamera \u201EVideostream\u201C an \u2013 z. B. f\xFCr Apple TV (AirPlay), Apple Home oder Fernseher ohne modernen Browser. Braucht das Add-on \u201EPuppet\u201C. Gerechnet wird nur, solange jemand zuschaut."},{key:"stream.resolution",label:"Aufl\xF6sung",type:"select",options:[[void 0,"4K (3840 \xD7 2160)"],["1080p","Full HD (1920 \xD7 1080)"],["both","4K und Full HD (zwei Kameras)"]],when:e=>!!e.stream?.enabled},{key:"stream.tv",label:"Fernseher",type:"entity",domains:["media_player"],check:"airplay",help:"Legt den Schalter \u201EAuf dem Fernseher\u201C an \u2013 schickt das Display als Video an Apple TV (AirPlay), Chromecast oder ein anderes Abspielger\xE4t. Ein Apple TV wird einmal gekoppelt \u2013 direkt hier darunter.",when:e=>!!e.stream?.enabled},{key:"stream.interval",label:"Neues Bild alle (s)",type:"number",min:.2,max:60,step:.1,placeholder:"0.2",help:"0,2 = fl\xFCssig; h\xF6her entlastet einen langsamen Home-Assistant-Rechner.",when:e=>!!e.stream?.enabled},{key:"stream.renderer",label:"Puppet-Adresse",type:"text",placeholder:"automatisch",help:"Nur n\xF6tig, wenn Puppet nicht gefunden wird, z. B. http://homeassistant.local:10000",when:e=>!!e.stream?.enabled}],wt=e=>{let n=e.pages.map(i=>[i.id,i.name]),t=i=>!!i.presence?.entities?.length;return[{key:"presence.entities",label:"Jemand ist da, wenn",type:"entities",domains:["binary_sensor","person","device_tracker","input_boolean","sensor"],help:"Pr\xE4senz- oder Bewegungsmelder im Raum (z. B. mmWave), auch Personen. Einer reicht. Leer = immer wach."},{key:"presence.idle_after",label:"Ruhen nach (min) ohne jemanden",type:"number",min:1,max:240,placeholder:"10",when:t},{key:"presence.idle",label:"Beim Ruhen",type:"select",options:i=>[[i.presence?.idle==="none"?"none":void 0,"nichts \xE4ndern (nur Aufwach-Seite)"],["dim","abdunkeln"],["off","Bildschirm aus (Fully)"],["page","eine ruhige Seite zeigen"]],when:t,help:"Momente wecken das Display immer."},{key:"presence.dim",label:"Abdunkeln auf (%)",type:"number",min:5,max:90,placeholder:"25",when:i=>t(i)&&i.presence?.idle==="dim"},{key:"presence.idle_page",label:"Ruhige Seite",type:"select",options:[[void 0,"bitte w\xE4hlen"],...n],when:i=>t(i)&&i.presence?.idle==="page",help:"Z. B. nur Fotos oder eine gro\xDFe Uhr."},{key:"presence.wake_page",label:"Beim Kommen zeigen",type:"select",options:[[void 0,"nichts Besonderes"],...n],when:t,help:"Einmal, wenn jemand nach dem Ruhen davorsteht \u2013 z. B. Termine und Pendelzeit."},{key:"presence.wake_seconds",label:"So lange (s)",type:"number",min:5,max:600,placeholder:"30",when:i=>t(i)&&!!i.presence?.wake_page},{key:"presence.wake_touch",label:"Antippen weckt",type:"boolean",when:t,help:"Auch wenn kein Melder jemanden sieht. War der Bildschirm schwarz, weckt der erste Tipp nur und schaltet nichts."},{key:"brightness.entity",label:"Helligkeit nach Raumlicht",type:"entity",domains:["sensor"],help:"Ein Lichtsensor in Lux (z. B. vom Tablet \xFCber Fully). Tags\xFCber hell, abends sanft \u2013 ohne feste Uhrzeiten. Leer = aus."},{key:"brightness.min",label:"Dunkelste Stufe (%)",type:"number",min:1,max:100,placeholder:"20",when:i=>!!i.brightness?.entity},{key:"brightness.max",label:"Hellste Stufe (%)",type:"number",min:1,max:100,placeholder:"100",when:i=>!!i.brightness?.entity},{key:"brightness.dark_lux",label:"Dunkel bis (lx)",type:"number",min:0,placeholder:"5",when:i=>!!i.brightness?.entity},{key:"brightness.bright_lux",label:"Hell ab (lx)",type:"number",min:0,placeholder:"300",when:i=>!!i.brightness?.entity},{key:"brightness.hardware",label:"Fully stellt die Bildschirmhelligkeit",type:"boolean",when:i=>!!i.brightness?.entity,help:"Spart Strom und wirkt echter als Abdunkeln. Braucht Fully mit JavaScript-Schnittstelle; ausgeschaltet kommt die vorige Helligkeit zur\xFCck."}]},xt=[{key:"offline.look",label:"Ohne Verbindung zu Home Assistant",type:"select",options:[[void 0,"letzte Werte ged\xE4mpft, kleiner Hinweis"],["none","nichts anzeigen"]],help:"Statt leerer Kacheln bleiben die letzten Werte stehen \u2013 leicht ausgegraut, unten ein ruhiger Hinweis mit der Uhrzeit."},{key:"offline.after",label:"Hinweis nach (s)",type:"number",min:0,max:600,placeholder:"15",when:e=>e.offline?.look!=="none",help:"Kurze Aussetzer bleiben unsichtbar."},{key:"offline.keep",label:"Letzte Werte danach noch (min)",type:"number",min:1,max:1440,placeholder:"10",help:"Startet Home Assistant neu, sind Ger\xE4te kurz \u201Enicht verf\xFCgbar\u201C \u2013 so lange zeigen die Kacheln den letzten Wert. Momente l\xF6sen dabei nicht aus."}],ii=[{key:"notify.duration",label:"Zu sehen (s)",type:"number",min:5,max:3600,placeholder:"30"},{key:"notify.layout",label:"Auftritt",type:"select",options:[[void 0,"wie alle Momente"],...Wi]},{key:"notify.icon",label:"Symbol",type:"icon",placeholder:"mdi:message-text-outline"},{key:"notify.sound",label:"Ton",type:"text",placeholder:"kein Ton",suggestions:Ue,help:"Mitgelieferter Ton oder ein Link (/local/ton.mp3)."},{key:"notify.reminder",label:"Danach als Erinnerung",type:"select",options:[[void 0,"bis angetippt"],[60,"eine Stunde"],["off","keine"]]},{key:"notify.later",label:"\u201ESp\xE4ter erinnern\u201C anbieten",type:"boolean",default:!0,help:"Kn\xF6pfe an der Nachricht: in 10 Minuten, in einer Stunde, heute Abend."},{key:"notify.at_night",label:"Auch nachts gro\xDF zeigen",type:"boolean",help:"Sonst nachts nur als Erinnerung oben rechts."},...sr.map(e=>({...e,key:`notify.${e.key}`,when:e.when&&(n=>e.when(n.notify??{}))}))],ni=[{key:"voice_pages",label:"Seiten per Sprache \xF6ffnen",type:"boolean",help:"Mit jedem Sprachassistenten in deinem Home Assistant: am Display, in der HA-App oder \xFCber einen Lautsprecher. Ohne Angabe ist das Display gemeint, an dem du sprichst, sonst das im selben Raum. Im G\xE4ste- und Kinder-Modus bleiben private Seiten zu."}],si=[{key:"pin.leave",label:"Kinder- und G\xE4ste-Modus verlassen",type:"boolean",default:!0,help:"Auch der Weg zum Dashboard und zu den Ger\xE4te-Dialogen von Home Assistant, solange einer der beiden an ist. Einschalten geht immer ohne PIN."},{key:"pin.locks",label:"Schloss, Alarmanlage, Garage und Tor",type:"boolean",default:!0,help:"Nur beim \xD6ffnen und Unscharfschalten. Zuschlie\xDFen, Schlie\xDFen und Scharfschalten gehen ohne PIN."},{key:"pin.entities",label:"Weitere Ger\xE4te mit PIN",type:"entities",help:"Zum Beispiel eine Steckdose, die Heizung oder ein Skript, das eine T\xFCr \xF6ffnet."},{key:"pin.minutes",label:"Nach richtiger Eingabe so viele Minuten nicht noch einmal fragen",type:"number",min:0,max:60,placeholder:"0 = jedes Mal"}],$t=[{key:"sound.mute",label:"Stumm",type:"boolean",help:"Keine T\xF6ne \u2013 Einblendungen bleiben"},{key:"sound.volume",label:"Lautst\xE4rke (%)",type:"number",min:0,max:100,placeholder:"100",help:"Skaliert die Lautst\xE4rke der Ereignisse; in Fully die Medienlautst\xE4rke des Tablets",when:e=>!e.sound?.mute},{key:"sound.quiet.after",label:"Ruhezeit ab",type:"text",placeholder:"22:00",help:"In dieser Zeit gibt es keine T\xF6ne \u2013 Momente erscheinen trotzdem.",when:e=>!e.sound?.mute},{key:"sound.quiet.before",label:"Ruhezeit bis",type:"text",placeholder:"07:00",when:e=>!e.sound?.mute}],ai=[{key:"photos.folder",label:"Fotos aus Home Assistant",type:"text",placeholder:"wie alle Displays",help:"Z. B. media-source://media_source/local/kueche"},{key:"photos.icloud",label:"iCloud-Album",type:"text",placeholder:"wie alle Displays"},{key:"photos.google",label:"Google-Fotos-Album",type:"text",placeholder:"wie alle Displays"},{key:"photos.placeholder",label:"Platzhalter-Bilder",type:"select",options:[[void 0,"wie alle Displays"],...Xt]},{key:"photos.placeholder_mix",label:"Platzhalter untermischen",type:"select",options:[[void 0,"wie alle Displays"],[!0,"ja"],[!1,"nein \u2013 nur, wenn nichts Eigenes da ist"]]}];var q=(e,n)=>Object.keys(e?.states??{}).find(t=>t.startsWith(`${n}.`)),R=(e,n)=>Object.keys(e?.states??{}).filter(t=>t.startsWith(`${n}.`)),Xe=(e,n)=>{switch(e){case"weather":return{entity:q(n,"weather"),variant:"card"};case"camera":return{entity:q(n,"camera")};case"calendar":return{entity:q(n,"calendar")};case"text":return{text:a("Text"),style:"title"};case"headline":return{text:a("Schlagzeile"),subtitle:a("Zeile darunter")};case"status":return{windows:"auto",lights:"auto"};case"chart":{let t=R(n,"sensor").find(i=>n?.states[i]?.attributes.device_class==="temperature");return{entities:t?[{entity:t}]:[]}}case"gauge":{let t=R(n,"sensor").find(i=>n?.states[i]?.attributes.unit_of_measurement==="%");return t?{entity:t}:{}}case"persons":return{persons:R(n,"person").map(t=>({entity:t}))};case"vacuum":return{vacuums:R(n,"vacuum").map(t=>({entity:t}))};case"activity":return{entities:"auto"};case"balance":return{energy:um(n)};case"year":{let t=fm(n);return t?{temperature:t}:{}}case"agenda":return{calendars:R(n,"calendar").slice(0,1)};case"timetable":return{times:"08:00, 08:50, 09:55, 10:45, 11:40, 12:30",children:[{name:a("Kind {n}",{n:1}),mo:a("Deutsch, Mathe, Mathe, Sport"),tu:a("Mathe, Englisch, Kunst, Kunst"),we:a("Deutsch, Deutsch, Sachunterricht, Musik"),th:a("Mathe, Deutsch, Sport, Sport"),fr:a("Englisch, Mathe, Deutsch, Musik"),bring:a("Sport: Turnbeutel")}]};case"chores":return{kids:[1,2].map(t=>({name:a("Kind {n}",{n:t})})),tasks:[{name:a("Z\xE4hne putzen")},{name:a("Bett machen")},{name:a("Hausaufgaben"),days:"school",stars:2},{name:a("Tisch decken"),turn:!0}],rewards:[{name:a("Kinoabend"),stars:30}]};case"media":return{entities:R(n,"media_player")};case"covers":return{covers:R(n,"cover").map(t=>({entity:t}))};case"infoline":return{items:[{type:"weather",entity:q(n,"weather")}]};case"news":return{feeds:Ve()};case"card":return{card:{type:"entities",entities:[]}};default:return{}}},um=e=>Object.entries({power:"energy",gas:"gas",water:"water"}).filter(([,n])=>R(e,"sensor").some(t=>e.states[t].attributes.device_class===n)).map(([n])=>n),Ae=e=>e.toLowerCase().replace(/ä/g,"ae").replace(/ö/g,"oe").replace(/ü/g,"ue").replace(/ß/g,"ss").replace(/[^a-z0-9]+/g,"_").replace(/^_+|_+$/g,"")||"neu",G=(e,n)=>{let t=new Set(n);if(!t.has(e))return e;let i=2;for(;t.has(`${e}_${i}`);)i++;return`${e}_${i}`},S=(e,n,t,i,s,r,o={})=>({id:e,type:n,x:t,y:i,w:s,h:r,options:o}),fe=/waste|abfall|muell|müll|trash|garbage/i,Es=e=>{let n=r=>`${r.replace(/_/g," ")} ${e?.states[r]?.attributes.friendly_name??""}`,t=R(e,"sensor").filter(r=>e?.states[r]?.attributes.device_class==="power"&&Number.isFinite(Number(e.states[r].state))&&!/prognose|forecast|estimat|solcast|peak|max/i.test(n(r))),i=r=>t.find(o=>r.test(n(o))),s={solar:i(/\bpv\b|solar|photovolt/i),grid:i(/\bgrid\b|\bnetz(bezug|leistung)?\b|smart ?meter|stromz(ä|ae)hler/i),battery:i(/hausakku|speicher|powerwall|home battery|battery power|batterieleistung/i),car:i(/wallbox|\bevcc\b|charger power/i)};return s.solar||s.grid?Object.fromEntries(Object.entries(s).filter(([,r])=>r)):{}},mm=e=>Object.values(e?.states??{}).filter(n=>n.entity_id.startsWith("sensor.")&&Number.isFinite(Number(n.state))&&/heute|today|daily|tages/i.test(`${n.entity_id} ${n.attributes.friendly_name??""}`)).map(n=>n.entity_id).slice(0,5),de=(e,n)=>`${n.slice(n.indexOf(".")+1).replace(/_/g," ")} ${e?.states[n]?.attributes.friendly_name??""}`,_s=(e,n)=>String(e?.states[n]?.attributes.friendly_name??n.slice(n.indexOf(".")+1).replace(/_/g," ").replace(/^./,t=>t.toUpperCase())),td=(e,n)=>!["unavailable","unknown",void 0].includes(e?.states[n]?.state),gm=e=>R(e,"sensor").filter(n=>fe.test(de(e,n))&&/^\d{1,3}$/.test(e.states[n].state)&&!e.states[n].attributes.device_class).slice(0,6).map(n=>({entity:n,name:_s(e,n)})),fm=e=>{let n=R(e,"sensor").filter(t=>e.states[t].attributes.device_class==="temperature"&&td(e,t)&&/outdoor|outside|au(ß|ss)en|drau(ß|ss)en|balkon|terrasse|garten|garden|ext[ée]rieur|buiten/i.test(de(e,t))&&!/vorlauf|wasser|water|pool|taupunkt|dew|gefühlt|feels|cpu/i.test(de(e,t)));return n.find(t=>e.states[t].attributes.state_class)??n[0]},bm=e=>{let n=s=>R(e,"sensor").filter(r=>e.states[r].attributes.device_class===s&&td(e,r)),t=n("humidity"),i=new Set;return n("temperature").filter(s=>!/outdoor|aussen|außen|draussen|draußen|cpu|battery|akku|prozessor|chip|vorlauf|kühl|fridge|freezer/i.test(de(e,s))).flatMap(s=>{let r=lt(e,s),o=r??(_s(e,s).replace(/\s*(temperatur|temperature)\s*/i," ").trim()||s);if(i.has(o))return[];i.add(o);let l=r&&t.find(d=>lt(e,d)===r);return[{name:o,temperature:s,...l&&{humidity:l}}]}).slice(0,8)},id=e=>[...R(e,"binary_sensor"),...R(e,"input_boolean")].filter(n=>/wasch|washer|washing|trockner|dryer|sp[üu]l|dishwash/i.test(de(e,n))&&!/t(ü|ue|u)r|door|leck|leak|problem|update|connect/i.test(de(e,n))).slice(0,4).map(n=>({name:_s(e,n),running:n,icon:/trockner|dryer/i.test(de(e,n))?"mdi:tumble-dryer":/sp[üu]l|dishwash/i.test(de(e,n))?"mdi:dishwasher":"mdi:washing-machine"})),ym=e=>{let n=id(e);return R(e,"sensor").filter(t=>e.states[t].attributes.device_class==="power"&&/wasch|washer|washing|trockner|dryer|sp[üu]l|dishwash/i.test(de(e,t))).slice(0,3).map(t=>{let i=[/trockner|dryer/i,/sp[üu]l|dishwash/i].findIndex(o=>o.test(de(e,t))),s=["mdi:washing-machine","mdi:tumble-dryer","mdi:dishwasher"][i+1],r=n.filter(o=>o.icon===s);return{name:_s(e,t).replace(/\s*(leistung|power|puissance|vermogen)\s*$/i,""),icon:s,power:t,...r.length===1&&{running:r[0].running}}})},km=e=>Object.values(e?.entities??{}).find(n=>n.platform==="ambiframe"&&n.translation_key==="unusual")?.entity_id,vm=e=>{let n=R(e,"sensor").find(l=>/reichweite|\brange\b|autonomie|actieradius/i.test(de(e,l))&&/^(km|mi)$/.test(String(e.states[l].attributes.unit_of_measurement??"km")));if(!n)return{};let t=e?.entities?.[n]?.device_id,i=n.slice(n.indexOf(".")+1).replace(/_?(rated_|estimated_|battery_)?(reichweite|range|autonomie|actieradius).*$/,""),s=l=>t?e?.entities?.[l]?.device_id===t:!!i&&l.slice(l.indexOf(".")+1).startsWith(i),r=(l,d,c)=>R(e,l).find(h=>s(h)&&(!c||e.states[h].attributes.device_class===c)&&(!d||d.test(de(e,h)))),o={battery:r("sensor",void 0,"battery"),range:n,location:r("device_tracker"),charging:r("binary_sensor",/l(ä|ae|a)dt|charging/i),lock:r("lock")};return o.battery?Object.fromEntries(Object.entries(o).filter(([,l])=>l)):{}},wm=e=>R(e,"sensor").filter(n=>["distance","route","destination","destination_name"].some(t=>t in e.states[n].attributes)&&Number.isFinite(Number(e.states[n].state))&&["min",void 0].includes(e.states[n].attributes.unit_of_measurement)).slice(0,3).map(n=>({entity:n})),xm=e=>[S("titel","text",0,0,6,1,{text:e,style:"label"}),S("uhr","clock",9,0,3,1,{size:"small",align:"end"})],V=(e,n)=>({duration:e,background:{type:"none"},palette:"normal",widgets:n}),St=[{id:"leer",name:"Leere Seite",build:()=>({duration:30,background:{type:"none"},palette:"normal",widgets:[]})},{id:"wetter",name:"Wetter",build:e=>({...V(20,[...xm(a("Wetter")),S("wetter","weather",0,1,12,7,{entity:q(e,"weather")})]),distance:"near"})},{id:"sonne",name:"Sonne & Tageslicht",build:()=>({...V(25,[S("sonne","sunlight",0,0,12,8,{})]),distance:"near"})},{id:"termine",name:"Termine",build:e=>V(25,[S("termine","agenda",0,0,12,8,{calendars:R(e,"calendar").filter(n=>!fe.test(de(e,n))).slice(0,4)})])},{id:"kalender",name:"Kalender",build:e=>V(30,[S("kalender","agenda",0,0,12,8,{view:"month",calendars:R(e,"calendar").filter(n=>!fe.test(de(e,n))).slice(0,4)})])},{id:"stundenplan",name:"Stundenplan",build:e=>V(30,[S("plan","timetable",0,0,12,8,Xe("timetable",e))])},{id:"essensplan",name:"Essensplan",build:()=>V(30,[S("essen","meals",0,0,12,8,{})])},{id:"aufgaben",name:"Aufgaben mit Sternen",build:e=>({...V(30,[S("aufgaben","chores",0,0,12,8,Xe("chores",e))]),kids:!0})},{id:"muell",name:"M\xFCll",build:e=>{let n=gm(e),t=R(e,"calendar").find(i=>fe.test(de(e,i)));return V(20,[!n.length&&t?S("muell","calendar",0,0,12,8,{entity:t,waste:!0}):S("muell","waste",0,0,12,8,{bins:n})])}},{id:"liste",name:"Einkaufsliste",build:e=>V(25,[S("liste","todo",0,0,12,8,{entity:q(e,"todo"),max:8})])},{id:"countdown",name:"Countdown",build:()=>V(25,[S("countdown","countdown",0,0,12,8,{items:[{name:a("Neujahr"),date:`${new Date().getFullYear()+1}-01-01`}]})])},{id:"raumklima",name:"Raumklima",build:e=>V(25,[S("raumklima","rooms",0,0,12,8,{rooms:bm(e),advice:!0})])},{id:"rolllaeden",name:"Rolll\xE4den",build:e=>V(20,[S("rolllaeden","covers",0,0,12,8,{covers:Ct(e).slice(0,8).map(n=>({entity:n}))})])},{id:"haushalt",name:"Haushaltsger\xE4te",build:e=>({...V(25,[S("geraete","appliances",0,0,12,8,{variant:"cards",items:id(e)})]),distance:"near"})},{id:"startzeit",name:"Beste Startzeit",build:e=>({...V(25,[S("start","beststart",0,0,12,8,{items:ym(e)})]),distance:"near"})},{id:"akkus",name:"Akkus und Batterien",build:()=>V(25,[S("akkus","batteries",0,0,12,8,{max:6})])},{id:"anders",name:"Heute ist etwas anders",build:e=>{let n=km(e);return{...V(25,[S("anders","unusual",0,0,12,8)]),...n&&{show_if:[{condition:"numeric",entity:n,above:0}]}}}},{id:"auto",name:"Auto",build:e=>V(25,[S("auto","car",0,0,12,8,vm(e))])},{id:"weg",name:"Weg zur Arbeit",build:e=>V(25,[S("weg","commute",0,0,12,8,{routes:wm(e)})])},{id:"mitteilungen",name:"Mitteilungen",build:()=>({duration:30,background:{type:"none"},palette:"normal",widgets:[S("mitteilungen","notifications",0,0,12,8,{})]})},{id:"kinder",name:"F\xFCr Kinder",build:e=>({duration:45,kids:!0,background:{type:"none"},palette:"normal",widgets:[S("uhr","analog",0,0,6,8,{}),S("tag","dayclock",6,0,6,4,{}),S("wetter","weather",6,4,6,4,{entity:q(e,"weather")})]})},{id:"wortuhr",name:"Wortuhr",build:()=>({duration:60,background:{type:"none"},palette:"normal",widgets:[S("wortuhr","wordclock",0,0,12,8,{face:"black"})]})},{id:"fern_uhr",name:"Fernseite: Uhrzeit",build:()=>({duration:30,background:{type:"none"},palette:"normal",widgets:[S("uhr","clock",0,1,12,5,{align:"center",valign:"center"}),S("datum","date",0,6,12,1,{align:"center",size:44})]})},{id:"fern_wert",name:"Fernseite: ein Wert",build:e=>({duration:30,background:{type:"none"},palette:"normal",widgets:[S("wert","value",0,0,12,8,{style:"huge",entity:q(e,"weather"),attribute:"temperature",name:a("Drau\xDFen"),unit:"\xB0",decimals:0})]})},{id:"fern_satz",name:"Fernseite: ein Satz",build:()=>({duration:30,background:{type:"none"},palette:"normal",widgets:[S("satz","text",0,0,12,8,{style:"huge",text:a("Guten Tag")})]})},{id:"schlagzeile",name:"Schlagzeile",build:e=>{let n=q(e,"calendar"),t=n?{text:`{{ state_attr('${n}', 'message') or "${a("Heute nichts geplant")}" }}`,subtitle:a("N\xE4chster Termin"),icon:"mdi:calendar"}:{text:`{{ "${a("Guten Morgen")}" if now().hour < 11 else "${a("Guten Tag")}" if now().hour < 18 else "${a("Guten Abend")}" }}`,subtitle:"{{ now().strftime('%d.%m.%Y') }}"};return{duration:30,background:{type:"none"},palette:"normal",widgets:[S("schlagzeile","headline",0,1,12,6,{size:"huge",valign:"center",...t})]}}},{id:"foto",name:"Bilderrahmen",build:e=>({duration:90,background:{type:"photo"},palette:"normal",widgets:[S("wichtig","important",0,3,8,1),S("uhr","clock",0,4,6,2,{valign:"end"}),S("datum","date",0,6,7,1),S("zeile","infoline",0,7,8,1,{items:[{type:"weather",entity:q(e,"weather")}]})]})},{id:"standby",name:"StandBy",build:e=>({duration:60,background:{type:"none"},palette:"normal",widgets:[S("uhr","clock",0,2,7,3,{valign:"end"}),S("datum","date",0,5,7,1,{color:"accent",size:28}),S("karte","weather",8,1,4,6,{entity:q(e,"weather"),variant:"card"})]})},{id:"morgen",name:"Guten Morgen (KI-Zusammenfassung)",build:e=>({duration:45,background:{type:"none"},palette:"normal",show_if:[{condition:"time",after:"05:00",before:"11:00"}],widgets:[S("uhr","clock",9,0,3,1,{size:"small",align:"end"}),S("ueberblick","summary",0,0,8,8),S("wetter","weather",8,1,4,6,{entity:q(e,"weather"),variant:"card"}),S("datum","date",8,7,4,1,{align:"end"})]})},{id:"abend",name:"Tagesr\xFCckblick am Abend (KI)",build:e=>({duration:45,background:{type:"none"},palette:"normal",show_if:[{condition:"time",after:"17:00",before:"23:00"}],widgets:[S("rueckblick","summary",0,0,8,8,{label:a("Dein Tag")}),S("heute","list",8,0,4,5,{label:a("Heute"),rows:mm(e).map(n=>({entity:n}))}),S("wetter","weather",8,5,4,3,{entity:q(e,"weather"),variant:"card"})]})},{id:"tagesschau100",name:"Video-Nachrichten",build:()=>({duration:110,background:{type:"none"},palette:"normal",widgets:[S("video","newsvideo",0,0,12,8,{label:!1,source:So()})]})},{id:"news",name:"Nachrichten",build:()=>({duration:60,background:{type:"none"},palette:"normal",widgets:[S("aufmacher","news",0,0,12,7,{feeds:Ve(),interval:12}),S("laufband","news",0,7,12,1,{feeds:Ve(),variant:"ticker"})]})},{id:"feiertage",name:"Feiertage",build:()=>({duration:30,background:{type:"none"},palette:"normal",widgets:[S("feiertage","holidays",0,0,12,8)]})},{id:"tagesvorschau",name:"Tagesvorschau am Morgen",build:e=>({distance:"near",duration:30,background:{type:"none"},palette:"normal",show_if:[{condition:"time",after:"05:00",before:"11:00"}],widgets:[S("vorschau","today",0,0,12,8,{calendars:R(e,"calendar").filter(n=>!fe.test(n)).slice(0,2),weather:q(e,"weather")})]})},{id:"energie",name:"Energiefluss",build:e=>({duration:30,background:{type:"none"},palette:"normal",widgets:[S("titel","text",0,0,6,1,{text:a("Energie"),style:"label"}),S("uhr","clock",9,0,3,1,{size:"small",align:"end"}),S("fluss","energyflow",0,1,12,7,Es(e))]})},{id:"jahr",name:"Unser Jahr als Bild",build:e=>({...V(30,[S("jahr","year",0,0,12,8,Xe("year",e))]),distance:"near"})},{id:"verbrauch",name:"Verbrauch",build:e=>({...V(30,[S("bilanz","balance",0,0,12,8,Xe("balance",e))]),distance:"near"})},{id:"personen",name:"Wer ist zuhause?",build:e=>({duration:20,background:{type:"none"},palette:"normal",widgets:[S("titel","text",0,0,6,1,{text:a("Wer ist zuhause?"),style:"label"}),S("uhr","clock",9,0,3,1,{size:"small",align:"end"}),S("personen","persons",0,1,12,7,{persons:R(e,"person").map(n=>({entity:n}))})]})},{id:"musik",name:"L\xE4uft gerade (ganze Seite)",build:e=>{let n=R(e,"media_player");return{duration:30,background:{type:"none"},palette:"normal",show_if:[{condition:"or",conditions:n.map(t=>({condition:"state",entity:t,state:"playing"}))}],widgets:[S("musik","media",0,0,12,8,{entities:n,variant:"full"})]}}},{id:"mein-zuhause",name:"Mein Zuhause (wie eine Smart-Home-App)",build:e=>{let n=[...R(e,"light"),...R(e,"lock"),...R(e,"switch")].slice(0,12);return{duration:30,background:{type:"none"},palette:"normal",widgets:[S("pillen","pills",0,0,12,1,{}),S("geraete","hometiles",0,1,12,7,{entities:n,label:a("Ger\xE4te"),only_on:!0})]}}},{id:"musik-vollbild",name:"Musik im Vollbild (wie beim Liedwechsel)",build:e=>{let n=R(e,"media_player");return{duration:30,background:{type:"music"},palette:"normal",tickers:"no_home",show_if:[{condition:"or",conditions:n.map(t=>({condition:"state",entity:t,state:"playing"}))}],widgets:[S("musik","media",0,0,12,8,{entities:n,variant:"side"})]}}},{id:"artikel",name:"Wikipedia-Artikel des Tages",build:()=>({duration:25,background:{type:"none"},palette:"normal",widgets:[S("artikel","daily",0,0,12,8)]})},{id:"zitat",name:"Zitat",build:()=>({duration:20,background:{type:"none"},palette:"normal",widgets:[S("zitat","daily",0,0,12,8,{kind:"quote"})]})},{id:"kamera",name:"Kamera als Hintergrund",build:e=>({duration:30,background:{type:"camera",entity:q(e,"camera"),refresh:20},palette:"normal",widgets:[S("uhr","clock",0,4,6,2,{valign:"end"}),S("datum","date",0,6,7,1),S("zeile","infoline",0,7,10,1,{items:[{type:"weather",entity:q(e,"weather")},{type:"waste"}]})]})},{id:"info",name:"Info mit Kopfzeile",build:()=>({duration:20,background:{type:"none"},palette:"normal",widgets:[S("titel","text",0,0,6,1,{text:a("Titel"),style:"label"}),S("uhr","clock",9,0,3,1,{size:"small",align:"end"})]})},{id:"bento",name:"Bento (viele Infos auf einen Blick)",build:e=>({duration:45,background:{type:"none"},palette:"normal",widgets:rr(e)})}],rr=e=>{let n=Object.values(e?.states??{}),t=y=>n.filter(k=>k.entity_id.startsWith("sensor.")&&k.attributes.device_class===y),i=q(e,"weather"),s=R(e,"calendar").filter(y=>!fe.test(y)),r=R(e,"calendar").find(y=>fe.test(y)),o=n.find(y=>y.entity_id.startsWith("sensor.")&&String(y.attributes.unit_of_measurement??"").endsWith("/kWh")&&/tibber/i.test(`${y.entity_id} ${y.attributes.attribution??""}`)),l=t("power").filter(y=>/pv|solar|photovolt|erzeug/i.test(`${y.entity_id} ${y.attributes.friendly_name??""}`)),d=t("temperature").filter(y=>!/outdoor|aussen|außen|draussen|draußen|cpu|battery|akku/i.test(`${y.entity_id} ${y.attributes.friendly_name??""}`)).slice(0,4).map(y=>({name:String(y.attributes.friendly_name??y.entity_id).replace(/\s*(temperatur|temperature)\s*/i," ").trim()||y.entity_id,temperature:y.entity_id})),c=R(e,"person"),h=[],u=[l.length?S("energie","power",0,0,0,2,{production:l.slice(0,2).map(y=>({entity:y.entity_id}))}):void 0,c.length?S("personen","persons",0,0,0,2,{persons:c.slice(0,3).map(y=>({entity:y}))}):void 0,r?S("muell","calendar",0,0,0,2,{entity:r,waste:!0,variant:"line"}):void 0].filter(y=>!!y),m=u.length?2:0;h.push(S("uhr","clock",0,0,o?5:8,2,{valign:"center"})),o&&h.push(S("preis","price",5,0,3,2,{entity:o.entity_id})),i?h.push(S("wetter","weather",0,2,8,6-m,{entity:i})):h[0].h=8-m;let b=[[8],[4,4],[3,3,2]][u.length-1]??[],f=0;u.forEach((y,k)=>{Object.assign(y,{x:f,y:8-m,w:b[k]}),f+=b[k]}),h.push(...u);let w=[s.length?S("termine","agenda",8,0,4,0,{calendars:s.slice(0,2),max:4}):void 0,d.length?S("raumklima","rooms",8,0,4,0,{rooms:d,columns:2}):void 0].filter(y=>!!y);if(w.length===2)Object.assign(w[0],{y:0,h:5}),Object.assign(w[1],{y:5,h:3});else if(w.length===1)Object.assign(w[0],{y:0,h:8});else for(let y of h)Object.assign(y,{x:y.x*1.5,w:y.w*1.5});return h.push(...w),h},$m=e=>Object.values(e?.states??{}).find(n=>n.entity_id.startsWith("binary_sensor.")&&["motion","occupancy","presence"].includes(n.attributes.device_class))?.entity_id,Sm=e=>{let n=t=>{let i=e?.states[t];return i?.state==="playing"?0:i?.state==="paused"?1:i?.attributes.media_title?2:3};return R(e,"media_player").sort((t,i)=>n(t)-n(i)).slice(0,3)},nd=[{id:"klingel",name:"Klingel \u2192 Vollbild",build:e=>({name:a("Klingel"),enabled:!0,entity:"",to:"on",kind:"alarm",camera:q(e,"camera"),title:a("Es klingelt"),where:a("Haust\xFCr"),max:120,hold_after:30})},{id:"bewegung",name:"Bewegung \u2192 Bild-im-Bild",build:e=>({name:a("Bewegung"),enabled:!0,entity:"",to:"on",kind:"live",camera:q(e,"camera"),title:a("Bewegung"),where:"",duration:30,cooldown:120})},{id:"geraet",name:"Ger\xE4t fertig \u2192 Hinweis",build:()=>({name:a("Ger\xE4t fertig"),enabled:!0,entity:"",from:"on",to:"off",kind:"info",icon:"washer",title:a("Waschmaschine fertig"),where:"",chip:a("W\xE4sche fertig")})},{id:"warnung",name:"Warnung \u2192 Vollbild",build:()=>({name:a("Warnung"),enabled:!0,entity:"",to:"on",kind:"info",icon:"warning",title:a("Warnung"),where:"",text_attribute:"headline",at_night:!0,info_layout:"urgent"})},{id:"seite",name:"Bewegung \u2192 Seite zeigen",build:(e,n)=>({name:a("Bewegung \u2192 Seite"),enabled:!0,entity:$m(e),to:"on",kind:"page",page:n?.pages[0]?.id,title:"",where:"",duration:60})},{id:"musik",name:"Musik \u2192 Cover",build:e=>({name:a("Musik"),enabled:!0,kind:"media",entities:Sm(e),title:"",where:""})}];var Em,_m=e=>Em??=(async()=>{let n=[],t=async(i,s,r)=>{if(n.length>=200)return;let o;try{o=await e.callWS({type:"media_source/browse_media",media_content_id:i})}catch{return}for(let l of o.children??[]){let d=r?`${r}/${l.title}`:l.title;l.can_expand?s<2&&await t(l.media_content_id,s+1,d):(l.media_class==="music"||l.media_content_type?.startsWith("audio/"))&&n.push([l.media_content_id,d])}};return await t("media-source://media_source/local",0,""),n})(),ji=class extends z{constructor(){super(...arguments);this.sounds=[];this.media=[]}firstUpdated(){this.hass&&_m(this.hass).then(t=>this.media=t)}emit(t,i){this.dispatchEvent(new CustomEvent("sounds-changed",{detail:{sounds:t,key:i}}))}render(){let t=this.sounds,i=(s,r,o)=>this.emit(t.map((l,d)=>d===s?{...l,[r]:o}:l),`sound-${t[s].id}-${r}`);return p`<h4>${a("Eigene T\xF6ne")}</h4>
      <p class="hint">${a("Audiodatei in HA unter Medien \u2192 Lokale Medien hochladen und hier ausw\xE4hlen \u2013 oder einen Link eintragen. Danach steht der Ton bei jedem Ereignis zur Wahl.")}</p>
      ${t.map((s,r)=>p`<div class="row">
          <input .value=${s.name} placeholder=${a("Name")} @input=${o=>i(r,"name",o.target.value)} />
          <input
            .value=${s.url}
            list="media"
            placeholder="media-source://…, /local/… ${a("oder")} https://…"
            @input=${o=>i(r,"url",o.target.value.trim())}
          />
          <button title=${a("Anh\xF6ren")} ?disabled=${!s.url} @click=${()=>{Rn(s.id,70,{hass:this.hass,library:t})}}>${$("play")}</button>
          <button class="danger" title=${a("L\xF6schen")} @click=${()=>this.emit(t.filter((o,l)=>l!==r))}>${$("close")}</button>
        </div>`)}
      <datalist id="media">${this.media.map(([s,r])=>p`<option value=${s}>${r}</option>`)}</datalist>
      <button @click=${()=>this.emit([...t,{id:G("ton",t.map(s=>s.id)),name:a("Mein Ton"),url:""}])}>${a("+ Ton hinzuf\xFCgen")}</button>`}};ji.properties={hass:{attribute:!1},sounds:{attribute:!1},media:{state:!0}},ji.styles=_`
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
  `;I("af-sound-library",ji);var Vi=class extends z{constructor(){super(...arguments);this.pageId="";this.displayId="";this.selected=null;this.selection=[];this.orientation="landscape";this.grid=!0;this.zones=!0;this.under="";this.scale=.5;this.resize=new ResizeObserver(()=>this.measure())}get stage(){let t=this.config?.displays.find(i=>i.id===this.displayId);return ro(Z[this.orientation],ao(t?.theme??this.config?.design?.theme))}measure(){let t=this.stage,i=Math.max(320,window.innerHeight-220),s=Math.min(this.offsetWidth/t.w,i/t.h);s>0&&Math.abs(s-this.scale)>.001&&(this.scale=s)}willUpdate(t){t.has("orientation")&&this.measure()}async updated(){let t=this.renderRoot.querySelector("af-display");await t?.updateComplete;let i=t?.shadowRoot?.querySelector(".zones .dock")?.getBoundingClientRect().top,s=8*this.scale;this.under=i===void 0?"":[...this.renderRoot.querySelectorAll(".box")].filter(r=>r.getBoundingClientRect().bottom>i+s).map(r=>r.dataset.id).join("|")}connectedCallback(){super.connectedCallback(),this.resize.observe(this)}disconnectedCallback(){super.disconnectedCallback(),this.resize.disconnect()}emit(t,i){this.dispatchEvent(new CustomEvent(t,{detail:i}))}down(t,i,s,r,o){t.stopPropagation(),t.preventDefault();let l=document.activeElement;for(;l?.shadowRoot?.activeElement;)l=l.shadowRoot.activeElement;if(l?.blur?.(),r==="move"&&(t.shiftKey||t.metaKey||t.ctrlKey)){this.emit("select",{id:i.id,toggle:!0});return}let d=r==="move"&&this.selection.length>1&&this.selection.includes(i.id)?this.selection:[i.id];this.emit("select",{id:i.id,keep:d.length>1});let c=d.filter(h=>o[h]).map(h=>({id:h,pos:{...o[h]}}));this.drag={id:i.id,mode:r,x0:t.clientX,y0:t.clientY,orig:{...s},group:c},t.currentTarget.setPointerCapture(t.pointerId)}move(t){let i=this.drag;if(!i)return;let s=this.stage,r=wa((t.clientX-i.x0)/this.scale/((s.w-2*s.padX+s.gap)/s.cols)),o=wa((t.clientY-i.y0)/this.scale/((s.h-2*s.padY+s.gap)/s.rows)),l=i.orig;if(i.mode==="resize"){let u={x:l.x,y:l.y,w:Math.min(Math.max(wi,l.w+r),s.cols-l.x),h:Math.min(Math.max(wi,l.h+o),s.rows-l.y)};this.emit("move",{moves:[{id:i.id,...u}],done:!1});return}let d=i.group.map(u=>u.pos),c=Math.min(Math.max(r,-Math.min(...d.map(u=>u.x))),Math.min(...d.map(u=>s.cols-u.x-u.w))),h=Math.min(Math.max(o,-Math.min(...d.map(u=>u.y))),Math.min(...d.map(u=>s.rows-u.y-u.h)));this.emit("move",{moves:i.group.map(({id:u,pos:m})=>({id:u,x:m.x+c,y:m.y+h,w:m.w,h:m.h})),done:!1})}guides(t){let i=this.drag;if(!i)return{v:[],h:[]};let s=new Set(i.group.map(u=>u.id)),r=u=>({v:[u.left,u.left+u.width/2,u.left+u.width],h:[u.top,u.top+u.height/2,u.top+u.height]}),o=[...t].filter(([u])=>s.has(u)).map(([,u])=>r(u)),l=[...t].filter(([u])=>!s.has(u)).map(([,u])=>r(u)),d=(u,m)=>u.filter(b=>m.some(f=>Math.abs(b-f)<.5)),c=new Set,h=new Set;for(let u of o)for(let m of l)d(u.v,m.v).forEach(b=>c.add(b)),d(u.h,m.h).forEach(b=>h.add(b));return{v:[...c],h:[...h]}}up(){this.drag&&(this.emit("move",{moves:[],done:!0}),this.drag=void 0,this.requestUpdate())}render(){let t=this.config?.pages.find(f=>f.id===this.pageId),i=this.scale,s=this.stage,r=xi(t?.widgets??[],this.orientation),o=t&&ct(Me(this.config,this.displayId),t,s,this.orientation,{framed:t.background?.type==="photo"&&!!t.background.layout}),l=t?Me(this.config,this.displayId).filter(f=>!o.away[f.id]):[];for(let f of l)r[f.id]=Ft(f,this.orientation);let{g:d,dx:c,dy:h}=o?.room?Oo(s,o.room):{g:s,dx:0,dy:0},u=new Map([...t?.widgets??[],...l].filter(f=>r[f.id]).map(f=>{if(l.includes(f))return[f.id,Ne(s,r[f.id])];let w=Ne(d,r[f.id]);return[f.id,{...w,left:w.left+c,top:w.top+h}]})),m=this.guides(u),b=this.selection.length>1;return p`<div class="frame" style="width:${s.w*i}px;height:${s.h*i}px">
      <af-display
        preview
        ?zones=${this.zones||!!this.drag}
        .hass=${this.hass}
        .config=${this.config}
        display-id=${this.displayId}
        .fixedPage=${this.pageId}
        .forceOrientation=${this.orientation}
      ></af-display>
      <div class="edit" @pointerdown=${()=>this.emit("select",{id:null})} @pointermove=${this.move} @pointerup=${this.up} @pointercancel=${this.up}>
        ${this.grid?Array.from({length:s.cols*s.rows},(f,w)=>{let y=Ne(d,{x:w%s.cols,y:Math.floor(w/s.cols),w:1,h:1});return p`<i class="cell" style="left:${(y.left+c)*i}px;top:${(y.top+h)*i}px;width:${y.width*i}px;height:${y.height*i}px"
                ><b class="half v"></b><b class="half h"></b
              ></i>`}):g}
        ${[...t?.widgets??[],...l].map(f=>{let w=r[f.id],y=u.get(f.id);if(!w||!y)return g;let k=l.includes(f),v=this.selected===f.id||this.selection.includes(f.id),x=this.under.split("|").includes(f.id),E=!mo(this.hass,f.show_if,{display:this.displayId,orientation:this.orientation});return p`<div
            class="box ${k?"fixed":""} ${v?"sel":""} ${E?"hidden":""} ${x?"under":""}"
            data-id=${f.id}
            style="left:${y.left*i}px;top:${y.top*i}px;width:${y.width*i}px;height:${y.height*i}px"
            @pointerdown=${D=>this.down(D,f,w,"move",r)}
          >
            ${k&&!v?p`<span class="tag pinned">${a("fest")}</span>`:g}
            <span class="tag">${a(N[f.type]?.name??f.type)}${k?` \xB7 ${a("auf allen Seiten")}`:""}${E?` \xB7 ${a("bedingt")}`:""}${x?` \xB7 ${a("ragt unter das Laufband")}`:""}</span>
            ${v&&!b?p`<span class="handle" @pointerdown=${D=>this.down(D,f,w,"resize",r)}></span>`:g}
          </div>`})}
        ${m.v.map(f=>p`<i class="guide v" style="left:${f*i}px"></i>`)}
        ${m.h.map(f=>p`<i class="guide h" style="top:${f*i}px"></i>`)}
      </div>
    </div>`}};Vi.properties={hass:{attribute:!1},config:{attribute:!1},pageId:{attribute:!1},displayId:{attribute:!1},selected:{attribute:!1},selection:{attribute:!1},orientation:{attribute:!1},scale:{state:!0},grid:{type:Boolean},zones:{attribute:!1},under:{state:!0}},Vi.styles=_`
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
    /* Sperrfläche: hier steht auf jeder Seite dieselbe Kachel – schraffiert wie das Laufband */
    .box.fixed {
      border: 2px dashed #ff9d3c;
      background: repeating-linear-gradient(45deg, rgba(255, 157, 60, 0.2) 0 8px, transparent 8px 16px);
    }
    .box.fixed.sel {
      border: 2px solid var(--primary-color, #f4b14a);
    }
    .box.fixed .tag {
      color: #ffc98f;
    }
    .box.fixed .pinned {
      opacity: 1;
    }
    .box.fixed:hover .pinned {
      opacity: 0;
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
    .box.under {
      border-color: #ff9d3c;
    }
    .box.under .tag {
      color: #ffc98f;
    }
    .box.under .tag,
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
  `;I("af-canvas",Vi);var Te=[{id:"always",name:"immer",show_if:[]},{id:"morning",name:"nur morgens",show_if:[{condition:"time",after:"05:00",before:"11:00"}]},{id:"day",name:"nur tags\xFCber",show_if:[{condition:"time",after:"08:00",before:"18:00"}]},{id:"evening",name:"nur abends",show_if:[{condition:"time",after:"17:00",before:"23:00"}]}],_t=e=>e?.length?Te.find(n=>JSON.stringify(n.show_if)===JSON.stringify(e))?.id??"custom":"always",lr=[{label:"Dein Tag",items:[{id:"wetter",title:"Wetter",hint:"Jetzt und die n\xE4chsten Tage",icon:"mdi:weather-partly-cloudy",asks:[["wetter",["entity"]]],must:["wetter.entity"],why:"Daf\xFCr fehlt ein Wetterdienst in Home Assistant."},{id:"sonne",title:"Sonne & Tageslicht",hint:"Aufgang und Untergang, wie lang Tag und Nacht sind und wie es weitergeht",icon:"mdi:weather-sunny",asks:[["sonne",["times","day","night","path","facts","fact_list","outlook","days","place"]]]},{id:"termine",title:"Termine",hint:"Was in den n\xE4chsten Tagen ansteht",icon:"mdi:calendar",asks:[["termine",["calendars","days"]]],must:["termine.calendars"],why:"Daf\xFCr fehlt ein Kalender in Home Assistant."},{id:"kalender",title:"Kalender",hint:"Monat oder Woche, eine Farbe je Person, zum Bl\xE4ttern und Eintragen",icon:"mdi:calendar-month",asks:[["kalender",["view","calendars","people","add"]]],must:["kalender.calendars"],why:"Daf\xFCr fehlt ein Kalender in Home Assistant."},{id:"tagesvorschau",title:"Tagesvorschau",hint:"Termine, Wetter und M\xFCll von heute auf einen Blick",icon:"mdi:calendar-today-outline",asks:[["vorschau",["calendars","weather"]]],must:["vorschau.calendars","vorschau.weather"],why:"Daf\xFCr fehlt ein Kalender oder ein Wetterdienst in Home Assistant."},{id:"liste",title:"Einkaufsliste",hint:"Oder jede andere Liste, zum Abhaken",icon:"mdi:format-list-checks",asks:[["liste",["entity","check"]]],must:["liste.entity"],why:"Daf\xFCr fehlt eine Liste in Home Assistant."},{id:"countdown",title:"Countdown",hint:"Noch so viele Tage bis Urlaub oder Geburtstag",icon:"mdi:calendar-clock",asks:[["countdown",["items"]]],must:["countdown.items"],why:"Trag ein Ereignis mit Datum ein."},{id:"stundenplan",title:"Stundenplan",hint:"Welche Stunden heute dran sind und was in die Tasche muss",icon:"mdi:school-outline",asks:[["plan",["children","times","week_ab"]]],must:["plan.children"],why:"Trag ein Kind mit seinen F\xE4chern ein."},{id:"essensplan",title:"Essensplan",hint:"Was es diese Woche gibt, am Display eingetragen",icon:"mdi:silverware-fork-knife",asks:[["essen",["view","edit","calendar"]]]},{id:"aufgaben",title:"Aufgaben mit Sternen",hint:"Kinder haken ab, sammeln Sterne und sparen auf eine Belohnung",icon:"mdi:star-check-outline",asks:[["aufgaben",["kids","tasks","rewards"]]],must:["aufgaben.kids"],why:"Trag ein Kind ein."},{id:"feiertage",title:"Feiertage",hint:"N\xE4chster Feiertag, Ferien und \u201EHeute ist \u2026\u201C",icon:"mdi:calendar-star",extra:"holidays"},{id:"morgen",title:"Guten Morgen",hint:"Eine KI fasst deinen Tag in wenigen S\xE4tzen zusammen",icon:"mdi:creation-outline",asks:[["wetter",["entity"]]],extra:"summary"},{id:"abend",title:"Tagesr\xFCckblick",hint:"Am Abend: was heute war, von einer KI geschrieben",icon:"mdi:weather-night",asks:[["heute",["rows"]]],extra:"summary"}]},{label:"Dein Zuhause",items:[{id:"bento",title:"Alles auf einen Blick",hint:"Uhr, Wetter, Termine und R\xE4ume als Kacheln",icon:"mdi:view-dashboard-outline"},{id:"mein-zuhause",title:"Mein Zuhause",hint:"Lichter, Schl\xF6sser und Schalter, zum Antippen",icon:"mdi:lightbulb-group",asks:[["geraete",["entities","only_on"]]],must:["geraete.entities"],why:"Daf\xFCr fehlen Lichter oder Schalter in Home Assistant."},{id:"personen",title:"Wer ist zuhause?",hint:"Deine Familie und wo sie gerade ist",icon:"mdi:account",asks:[["personen",["persons"]]],must:["personen.persons"],why:"Daf\xFCr fehlen Personen in Home Assistant."},{id:"raumklima",title:"Raumklima",hint:"Temperatur und Luftfeuchte je Raum, mit Tipp zum L\xFCften",icon:"mdi:home-thermometer-outline",asks:[["raumklima",["rooms"]]],must:["raumklima.rooms"],why:"Daf\xFCr fehlen Temperatursensoren in Home Assistant."},{id:"haushalt",title:"Haushaltsger\xE4te",hint:"Was gerade l\xE4uft: Waschmaschine, Trockner und Co.",icon:"mdi:washing-machine",asks:[["geraete",["items"]]],must:["geraete.items"],why:"Kein Ger\xE4t gefunden, das meldet, ob es l\xE4uft. Du kannst es hier selbst ausw\xE4hlen."},{id:"muell",title:"M\xFCll",hint:"Welche Tonne als N\xE4chstes rausmuss",icon:"mdi:trash-can",asks:[["muell",["bins","entity"]]],must:["muell.bins","muell.entity"],why:"Kein M\xFCllkalender gefunden. Du kannst die Tonnen hier selbst ausw\xE4hlen."},{id:"energie",title:"Energiefluss",hint:"Sonne, Netz, Akku und Haus in Bewegung",icon:"mdi:solar-power",asks:[["fluss",["solar","grid","battery","car"]]],must:["fluss.solar","fluss.grid"],why:"Kein Sensor f\xFCr Solar- oder Netzleistung gefunden. Du kannst ihn hier selbst ausw\xE4hlen."},{id:"verbrauch",title:"Verbrauch",hint:"Strom, Gas und Wasser von gestern, mit Kosten und Vergleich",icon:"mdi:chart-box-outline",asks:[["bilanz",["energy","gas.entity","water.entity","period"]]],must:["bilanz.energy","bilanz.gas","bilanz.water"],why:"Kein Z\xE4hler f\xFCr Strom, Gas oder Wasser gefunden. Du kannst ihn hier selbst ausw\xE4hlen."},{id:"jahr",title:"Unser Jahr als Bild",hint:"Jeder Tag ein feiner Strich aus W\xE4rme, Sonne und Strom, am Jahresende als Poster",icon:"mdi:chart-timeline-variant-shimmer",asks:[["jahr",["temperature","sun","power","shape","span"]]]},{id:"rolllaeden",title:"Rolll\xE4den",hint:"Was offen ist und wie weit",icon:"mdi:window-shutter",asks:[["rolllaeden",["covers"]]],must:["rolllaeden.covers"],why:"Daf\xFCr fehlen Rolll\xE4den in Home Assistant."},{id:"startzeit",title:"Beste Startzeit",hint:"Wann Waschmaschine und Co. am g\xFCnstigsten laufen",icon:"mdi:clock-start",asks:[["start",["items","from","to"]]],must:["start.items"],why:"Kein Ger\xE4t mit Leistungsmessung gefunden. Du kannst Dauer und Verbrauch hier selbst eintragen."},{id:"akkus",title:"Akkus und Batterien",hint:"Welche Batterie als N\xE4chstes leer ist, mit Datum",icon:"mdi:battery-heart-variant",asks:[["akkus",["part","forecast"]]]},{id:"anders",title:"Heute ist etwas anders",hint:"Erscheint nur, wenn im Haus etwas vom \xDCblichen abweicht",icon:"mdi:chart-bell-curve",asks:[["anders",["exclude"]]]},{id:"auto",title:"Auto",hint:"Akku, Reichweite und wo es steht",icon:"mdi:car-electric",asks:[["auto",["battery","range","location","charging","lock"]]],must:["auto.battery","auto.range"],why:"Kein Auto gefunden. Du kannst seine Sensoren hier selbst ausw\xE4hlen."},{id:"weg",title:"Weg zur Arbeit",hint:"Fahrzeit jetzt und wann du los musst",icon:"mdi:car-clock",asks:[["weg",["routes"]]],must:["weg.routes"],why:"Kein Sensor f\xFCr Reisezeiten gefunden, zum Beispiel von Waze. Du kannst ihn hier selbst ausw\xE4hlen."},{id:"kamera",title:"Kamera",hint:"Livebild oder Webcam \xFCber die ganze Fl\xE4che",icon:"mdi:cctv",asks:[["page",["background.entity","background.url","background.name"]]],must:["background.entity","background.url"],why:"Keine Kamera gefunden. Ein Webcam-Link geht auch."},{id:"mitteilungen",title:"Mitteilungen",hint:"Was Home Assistant dir zuletzt gemeldet hat",icon:"mdi:bell-outline"}]},{label:"Fotos und Musik",items:[{id:"foto",title:"Bilderrahmen",hint:"Deine Fotos, mit Uhr und Wetter",icon:"mdi:image-outline",asks:[["page",["background.layout","background.mix","background.pace","background.frame","background.photo_motion","background.quiz"]]],extra:"photos"},{id:"musik-vollbild",title:"Musik im Vollbild",hint:"Cover als Hintergrund, nur solange etwas l\xE4uft",icon:"mdi:music",asks:[["musik",["entities","variant","next"]]],must:["musik.entities"],why:"Daf\xFCr fehlt ein Abspielger\xE4t in Home Assistant."},{id:"musik",title:"Musik mit gro\xDFem Cover",hint:"Ruhiger Hintergrund, nur solange etwas l\xE4uft",icon:"mdi:album",asks:[["musik",["entities","variant","next"]]],must:["musik.entities"],why:"Daf\xFCr fehlt ein Abspielger\xE4t in Home Assistant."}]},{label:"Nachrichten und Wissen",items:[{id:"news",title:"Nachrichten",hint:"Gro\xDFe Meldung mit Bild, unten das Laufband",icon:"mdi:newspaper-variant-outline",asks:[["aufmacher",["feeds"]]],must:["aufmacher.feeds"],why:"W\xE4hle mindestens eine Quelle."},{id:"tagesschau100",title:"Video-Nachrichten",hint:"tagesschau, heute, ein Livestream, YouTube oder deine Adresse",icon:"mdi:television-play",asks:[["video",["source","address","layout"]]]},{id:"artikel",title:"Artikel des Tages",hint:"Jeden Tag etwas Neues aus Wikipedia",icon:"mdi:book-open-page-variant-outline"},{id:"zitat",title:"Zitat",hint:"Ein Gedanke f\xFCr den Tag",icon:"mdi:format-quote-close"}]},{label:"Uhren und Ruhiges",items:[{id:"standby",title:"Uhr mit Wetter",hint:"Gro\xDFe Uhr, Datum und das Wetter daneben",icon:"mdi:clock-outline",asks:[["karte",["entity"]]],must:["karte.entity"],why:"Daf\xFCr fehlt ein Wetterdienst in Home Assistant."},{id:"fern_uhr",title:"Gro\xDFe Uhr",hint:"Quer durch den Raum lesbar",icon:"mdi:clock-digital"},{id:"wortuhr",title:"Wortuhr",hint:"Die Zeit in Worten",icon:"mdi:format-text",asks:[["wortuhr",["face"]]]},{id:"fern_wert",title:"Ein gro\xDFer Wert",hint:"Zum Beispiel die Temperatur drau\xDFen",icon:"mdi:numeric",asks:[["wert",["entity","attribute","name","unit"]]],must:["wert.entity"],why:"W\xE4hle, welcher Wert gro\xDF dastehen soll."},{id:"fern_satz",title:"Ein gro\xDFer Satz",hint:"Dein eigener Text \xFCber die ganze Seite",icon:"mdi:format-title",asks:[["satz",["text"]]],must:["satz.text"],why:"Schreib deinen Satz."},{id:"schlagzeile",title:"N\xE4chster Termin, ganz gro\xDF",hint:"Ohne Kalender ein Gru\xDF zur Tageszeit",icon:"mdi:calendar-star",asks:[["schlagzeile",["text","subtitle"]]]},{id:"kinder",title:"F\xFCr Kinder",hint:"Uhr lesen lernen, Tagesablauf und Wetter",icon:"mdi:baby-face-outline",asks:[["wetter",["entity"]]]}]},{label:"Selbst gestalten",items:[{id:"leer",title:"Leere Seite",hint:"Du setzt jede Kachel selbst",icon:"mdi:plus"},{id:"info",title:"Kopfzeile und Uhr",hint:"Ein Anfang, darunter ist Platz f\xFCr deine Kacheln",icon:"mdi:page-layout-header",asks:[["titel",["text"]]]}]}],As=new Set(["leer","info"]),Et=(e,n)=>St.find(t=>t.id===e.id).build(n),sd=e=>Array.isArray(e)?e.length>0:e!==void 0&&e!==""&&e!==null,or=(e,n)=>!e.must||e.must.some(t=>{if(t.startsWith("background."))return sd(oe(n,t));let[i,s]=t.split(".");return sd(n.widgets.find(r=>r.id===i)?.options?.[s])}),Am=(e,n)=>!!n.summary?.enabled||Object.keys(e?.states??{}).some(t=>t.startsWith("ai_task.")),dr=(e,n,t,i)=>e.extra==="summary"&&!Am(t,i)?a("Daf\xFCr fehlt eine KI in Home Assistant, zum Beispiel Gemini."):or(e,n)?"":a(e.why),cr=(e,n)=>n.flatMap(t=>(e==="page"?le:He[e]??[]).filter(i=>i.key===t)),pr={photos:kt.filter(e=>["photos.folder","photos.icloud","photos.google"].includes(e.key)),summary:yt.filter(e=>e.key==="summary.enabled")},ad=(e,n,t=4)=>{let i=new Set(n.pages.flatMap(s=>s.widgets.map(r=>r.type)));return lr.flatMap(s=>s.items).filter(s=>{if(!s.must||s.id.startsWith("fern_")||or(s,Et(s)))return!1;let r=Et(s,e),o=s.must[0].split(".")[0],l=r.widgets.find(c=>c.id===o)?.type;return!(l?i.has(l):n.pages.some(c=>c.background.type===r.background.type))&&or(s,r)}).slice(0,t)},Ts=(e,n)=>{let t=G(Ae(n.name),e.pages.map(r=>r.id)),i=structuredClone(n.page),s=structuredClone(Te.find(r=>r.id===n.when)?.show_if??[]);n.when!=="custom"&&(delete i.show_if,s.length&&!n.displays.length&&(i.show_if=s)),e.pages.push({id:t,name:n.name,...i});for(let r of e.displays)n.displays.includes(r.id)&&r.playlist.push({page:t,...n.when!=="custom"&&s.length&&{show_if:s}});return n.photos&&(e.photos=structuredClone(n.photos)),n.summary&&(e.summary=structuredClone(n.summary)),n.holidays&&(e.holidays=n.holidays),t};var zs=_`
  :host {
    display: contents;
    --acc: var(--s-acc, var(--primary-color, #ee9a1f));
    --line: var(--divider-color, rgba(127, 127, 127, 0.25));
    --mute: var(--secondary-text-color, #9aa1ab);
    color: var(--primary-text-color, #eee);
  }
  * {
    box-sizing: border-box;
  }
  dialog::backdrop {
    background: rgba(0, 0, 0, 0.55);
  }
  dialog {
    width: min(1080px, calc(100% - 32px));
    max-width: none;
    height: min(820px, calc(100dvh - 32px));
    max-height: none;
    padding: 0;
    color: inherit;
    accent-color: var(--acc);
    background: var(--card-background-color, #181b20);
    border: 1px solid var(--line);
    border-radius: 18px;
    overflow: hidden;
  }
  dialog[open] {
    display: flex;
    flex-direction: column;
  }
  header,
  footer {
    display: flex;
    align-items: center;
    gap: 12px;
    padding: 12px 24px;
    flex: none;
  }
  header {
    border-bottom: 1px solid var(--line);
  }
  header .muted {
    flex: 1;
    margin: 0;
  }
  footer {
    border-top: 1px solid var(--line);
  }
  .grow {
    flex: 1;
  }
  main {
    scrollbar-width: thin;
    scrollbar-color: color-mix(in srgb, currentColor 30%, transparent) transparent;
    flex: 1;
    min-height: 0;
    overflow: auto;
    padding: 20px 24px 28px;
  }
  h2 {
    margin: 0 0 6px;
    font-size: 22px;
    font-weight: 600;
    text-wrap: balance;
  }
  h2:focus {
    outline: none;
  }
  h3 {
    margin: 26px 0 8px;
    font-size: 15px;
    font-weight: 600;
  }
  .muted {
    margin: 0 0 10px;
    color: var(--mute);
    font-size: 14px;
    line-height: 1.45;
  }
  button,
  input[type="text"],
  input[type="search"] {
    font: inherit;
    color: inherit;
    background: var(--primary-background-color, #0f1114);
    border: 1px solid var(--line);
    border-radius: 10px;
    padding: 9px 14px;
    min-height: 44px;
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
    border-color: transparent;
    color: var(--s-on-acc, var(--text-primary-color, #000));
  }
  button.ghost,
  button.icon {
    background: none;
    border-color: transparent;
  }
  button.icon {
    display: grid;
    place-items: center;
    width: 44px;
    padding: 0;
    margin-right: -10px;
  }
  :is(button, input):focus-visible,
  .chip:has(input:focus-visible) {
    outline: 2px solid var(--s-acc-ink, var(--acc));
    outline-offset: 2px;
  }
  .ic {
    width: 20px;
    height: 20px;
    flex: none;
  }
  .find {
    width: min(420px, 100%);
    margin-top: 8px;
  }
  .cards {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(290px, 1fr));
    gap: 10px;
  }
  .card {
    display: grid;
    grid-template-columns: 84px 1fr;
    gap: 14px;
    align-items: center;
    padding: 10px 14px 10px 10px;
    text-align: left;
    border-radius: 12px;
  }
  .live {
    grid-template-columns: repeat(auto-fill, minmax(220px, 1fr));
  }
  .live .card {
    grid-template-columns: minmax(0, 1fr);
    align-content: start;
    gap: 10px;
    padding: 10px 10px 14px;
  }
  .live .preview {
    margin: 0;
    border-radius: 8px;
  }
  .live .txt {
    padding: 0 4px;
  }
  .card:hover {
    border-color: color-mix(in srgb, currentColor 32%, transparent);
  }
  .pic {
    position: relative;
    display: grid;
  }
  .pic .thumb {
    width: 84px;
    height: 56px;
    border-radius: 8px;
  }
  .pic .thumb rect {
    fill: color-mix(in srgb, var(--acc) 22%, transparent);
  }
  .pic i {
    position: absolute;
    inset: 0;
    display: grid;
    place-items: center;
    font-size: 24px;
  }
  .pic i .ic {
    width: 24px;
    height: 24px;
  }
  .txt {
    display: grid;
    gap: 2px;
    min-width: 0;
    overflow-wrap: anywhere;
  }
  .txt b {
    font-size: 15px;
    font-weight: 600;
  }
  .txt span {
    color: var(--mute);
    font-size: 13px;
    line-height: 1.35;
  }
  .lack .pic {
    opacity: 0.45;
  }
  .adjust {
    display: grid;
    grid-template-columns: minmax(0, 1.15fr) minmax(320px, 1fr);
    gap: 28px;
    align-items: start;
  }
  .look {
    position: sticky;
    top: 0;
  }
  .preview {
    display: block;
    position: relative;
    aspect-ratio: 16 / 10;
    margin-bottom: 10px;
    border-radius: 12px;
    overflow: hidden;
    background: #000;
  }
  .preview.tall {
    aspect-ratio: 10 / 16;
    max-height: 60dvh;
    margin-inline: auto;
  }
  .preview af-display {
    position: absolute;
    inset: 0;
    pointer-events: none;
    transition-duration: 0.3s;
  }
  .lacking {
    display: flex;
    gap: 10px;
    margin: 14px 0 0;
    padding: 12px 14px;
    font-size: 14px;
    line-height: 1.4;
    border-radius: 10px;
    background: color-mix(in srgb, var(--warning-color, #ffb74d) 14%, transparent);
  }
  .chips {
    display: flex;
    flex-wrap: wrap;
    gap: 8px;
    margin: 0 0 10px;
  }
  .chip {
    position: relative;
    display: flex;
    align-items: center;
    min-height: 40px;
    padding: 6px 16px;
    font-size: 14px;
    border: 1px solid var(--line);
    border-radius: 999px;
    cursor: pointer;
  }
  .chip input {
    position: absolute;
    inset: 0;
    margin: 0;
    opacity: 0;
    cursor: pointer;
  }
  .chip:has(input:checked) {
    background: var(--acc);
    border-color: transparent;
    color: var(--s-on-acc, var(--text-primary-color, #000));
  }
  @media (max-width: 820px) {
    dialog {
      width: 100%;
      height: 100dvh;
      margin: 0;
      border: 0;
      border-radius: 0;
    }
    main {
      padding: 16px;
    }
    header,
    footer {
      padding: 10px 16px;
    }
    .adjust {
      grid-template-columns: minmax(0, 1fr);
      gap: 16px;
    }
    .look {
      position: static;
    }
    .cards {
      grid-template-columns: minmax(0, 1fr);
    }
    .live {
      grid-template-columns: none;
      grid-auto-flow: column;
      grid-auto-columns: 72%;
      margin-inline: -16px;
      padding-inline: 16px;
      overflow-x: auto;
      scroll-snap-type: x proximity;
      scroll-padding: 16px;
    }
    .live .card {
      scroll-snap-align: start;
    }
    footer {
      flex-wrap: wrap;
    }
    footer .grow {
      display: none;
    }
    footer button {
      flex: 1 1 auto;
    }
  }
`;var ae=(e,...n)=>e.widgets.some(t=>n.includes(t.type)),Ds=(e,n)=>n.test(e.id)||n.test(e.name),ze={photo:e=>e.background.type==="photo",camera:e=>e.background.type==="camera",standby:e=>e.background.type==="none"&&!ae(e,"pixel")&&ae(e,"clock")&&ae(e,"date")&&ae(e,"weather","value")&&!ae(e,"summary"),morning:e=>ae(e,"summary"),weather:e=>ae(e,"weather")&&!ae(e,"summary")&&!ae(e,"date")&&(Ds(e,/wetter|weather/i)||!ae(e,"clock")),agenda:e=>ae(e,"agenda","calendar")&&!Ds(e,/m[üu]ll|waste|bins/i),waste:e=>ae(e,"waste")||Ds(e,/m[üu]ll|waste|bins/i),home:e=>ae(e,"rooms","status","covers"),persons:e=>ae(e,"persons","car"),energy:e=>ae(e,"power","price","balance"),news:e=>ae(e,"news"),night:e=>Ds(e,/^nacht$|^night$/i)},Be=[{id:"kitchen",name:"K\xFCche",hint:"Alles im Blick: Wetter, Termine, M\xFCll, Haushalt und Energie. Antippen \xF6ffnet das Dashboard.",icon:"home",pages:["photo","morning","standby","agenda","weather","waste","home","energy","news","persons"],display:{orientation:"auto",text_size:"large",control:{enabled:!0,mode:"embedded",dashboard:"/",idle:60},touch:"details",sound:{volume:80,quiet:{after:"22:00",before:"07:00"}}}},{id:"hallway",name:"Flur",hint:"Kurz im Vorbeigehen: Uhr, Wetter, M\xFCll und wer zu Hause ist \u2013 gro\xDFe Schrift.",icon:"door",pages:["standby","photo","waste","persons","weather"],display:{orientation:"auto",text_size:"large",control:{enabled:!0,mode:"embedded",dashboard:"/",idle:30},touch:"details",sound:{volume:60,quiet:{after:"22:00",before:"07:00"}}}},{id:"bedroom",name:"Schlafzimmer",hint:"Ruhig und dunkel: Uhr und Wetter. Nur die Klingel meldet sich, abends leise, nachts stumm.",icon:"moon",pages:["standby","photo","weather"],eventKinds:["alarm"],display:{mode:"dark",control:{enabled:!0,mode:"embedded",dashboard:"/",idle:30},touch:"details",sound:{volume:35,quiet:{after:"21:00",before:"08:00"}},design:{ambient:{type:"none"}}}},{id:"tv",name:"Fernseher",hint:"Gro\xDFes Bild aus der Ferne: Webcams, Wetter, Nachrichten. Dunkel und ruhig (schont OLED), ohne Bedienung und Ton.",icon:"tv",pages:["photo","camera","weather","news","standby"],eventKinds:["alarm","live"],display:{orientation:"landscape",mode:"dark",text_size:"large",control:{enabled:!1,dashboard:"/",idle:60},sound:{mute:!0},oled:!0,design:{ambient:{type:"none"}}}}],ri=e=>{let n=new Set(e.pages.filter(ze.photo).map(t=>t.id));return e.displays.some(t=>t.playlist.some(i=>n.has(i.page)))},Ui=(e,n,t)=>{let i=new Set,s=c=>{let h=ze[c],u=h&&n.find(m=>!i.has(m.id)&&h(m));return u&&i.add(u.id),u},r=t&&e.pages.includes("photo")?s("photo"):void 0,o=e.pages.filter(c=>c!=="photo").map(s).filter(c=>!!c),l=[];r&&l.push(r.id),o.forEach((c,h)=>{l.push(c.id),r&&h%2===1&&h<o.length-1&&l.push(r.id)});let d=n.find(c=>t||!ze.photo(c))??n[0];return!l.length&&d&&l.push(d.id),l.map(c=>({page:c}))},rd=(e,n,t,i,s=ri(n))=>{let r=n.pages.find(l=>ze.night(l)),o=e.eventKinds?n.events.filter(l=>e.eventKinds.includes(l.kind)).map(l=>l.id):"all";return{id:t,name:i,profile:e.id,playlist:Ui(e,n.pages,s),night:r?{page:r.id}:{},control:{enabled:!0,dashboard:"/",idle:60},events:o,...structuredClone(e.display)}};var Y=(e,...n)=>Object.keys(e?.states??{}).filter(t=>n.includes(t.split(".")[0])),Ls=(e,n)=>String(e?.states[n]?.attributes.friendly_name??""),De=(e,n)=>String(e?.states[n]?.attributes.device_class??""),pe=(e,n)=>!["unavailable","unknown",void 0].includes(e?.states[n]?.state),ld=e=>{let n=Y(e,"binary_sensor");return[...n.filter(t=>["occupancy","presence"].includes(De(e,t))),...n.filter(t=>De(e,t)==="motion")]},dd=e=>Y(e,"sensor").filter(n=>De(e,n)==="illuminance"),Zi=e=>e?[...new Set(Object.keys(e.states).map(n=>lt(e,n)).filter(n=>!!n))].sort((n,t)=>n.localeCompare(t)):[],Tm=[[/k[üu]che|kitchen|cuisine|keuken|ess(zimmer|bereich)|dining/i,"kitchen"],[/flur|diele|eingang|garderobe|hall|entr|couloir|gang/i,"hallway"],[/schlaf|bedroom|chambre|slaap/i,"bedroom"]],hr=e=>({name:e,profile:Tm.find(([n])=>n.test(e))?.[1]}),qi=(e,n)=>{if(!e)return e;let t=i=>(pe(e,i)?0:2)+(n&&lt(e,i)===n?0:1);return{...e,states:Object.fromEntries(Object.entries(e.states).sort(([i],[s])=>t(i)-t(s)))}},cd=e=>{let n=(...r)=>Y(e,...r).filter(o=>pe(e,o)),t=n("calendar","sensor").some(r=>fe.test(`${r} ${Ls(e,r)}`)),i=(r,o,l,d)=>o>0&&{icon:r,text:o===1?l:d.replace("{n}",String(o))};return[i("home",Zi(e).length,a("1 Raum"),a("{n} R\xE4ume")),n("weather").length>0&&{icon:"partly",text:a("Wetter")},i("calendar",n("calendar").filter(r=>!fe.test(r)).length,a("1 Kalender"),a("{n} Kalender")),t&&{icon:"bin",text:a("M\xFCllabfuhr")},i("bulb",n("light").length,a("1 Lampe"),a("{n} Lampen")),i("cam",n("camera").length,a("1 Kamera"),a("{n} Kameras")),Object.keys(Es(e)).length>0&&{icon:"plug",text:a("Strom")},i("music",n("media_player").length,a("1 Player"),a("{n} Player")),i("person",n("person").length,a("1 Person"),a("{n} Personen"))].filter(r=>!!r)},pd=(e,n)=>{let t=h=>h.filter(u=>pe(e,u)).map(u=>Ls(e,u)||u),i=(...h)=>n.some(u=>u.widgets.some(m=>h.includes(m.type))),s=h=>n.some(u=>ze[h](u)),r=t(Y(e,"calendar").filter(h=>!fe.test(h))),o=t(Y(e,"media_player")),l=t(Y(e,"light","lock","switch")),d=Es(e);return[r.length>0&&!i("today")&&{id:"tagesvorschau",kind:"agenda",from:r},rr(e).length>3&&!n.some(h=>h.id.startsWith("bento"))&&{id:"bento",from:[]},Object.keys(d).length>0&&!s("energy")&&{id:"energie",kind:"energy",from:t(Object.values(d))},Y(e,"person").length>0&&!s("persons")&&{id:"personen",kind:"persons",from:t(Y(e,"person"))},l.length>2&&!i("hometiles")&&{id:"mein-zuhause",from:l},o.length>0&&!i("media")&&{id:"musik",from:o},Y(e,"camera").length>0&&!s("camera")&&{id:"kamera",kind:"camera",from:t(Y(e,"camera"))},!s("news")&&{id:"news",kind:"news",from:[]},Y(e,"ai_task").length>0&&!s("morning")&&{id:"morgen",from:t(Y(e,"ai_task"))}].filter(h=>!!h)},li=[{id:"klingel",name:"Es klingelt",hint:"Kamera gro\xDF auf dem Display, mit Gong",icon:"bell",event:{kind:"alarm",to:"on",title:"Es klingelt",sound:"gong"}},{id:"bewegung",name:"Bewegung an der T\xFCr",hint:"Das Kamerabild klein in der Ecke",icon:"cam",event:{kind:"live",to:"on",title:"Bewegung",duration:30,cooldown:120}},{id:"waesche",name:"W\xE4sche ist fertig",hint:"Auch f\xFCr Trockner und Sp\xFClmaschine",icon:"washer",event:{kind:"info",from:"on",to:"off",title:"W\xE4sche fertig",icon:"washer"}},{id:"musik",name:"Musik l\xE4uft",hint:"Cover und Titel, solange etwas spielt",icon:"music",event:{kind:"media",style:"mini"}},{id:"geburtstag",name:"Geburtstag",hint:"Konfetti, wenn ein Termin im Geburtstagskalender beginnt",icon:"sparkle",event:{kind:"effect",effect:"confetti",to:"on",title:"Alles Gute!"}},{id:"warnung",name:"Wetterwarnung",hint:"Unwetter und amtliche Warnungen, auch nachts",icon:"warning",event:{kind:"info",to:"on",title:"Wetterwarnung",icon:"warning",info_layout:"urgent",at_night:!0}},{id:"taste",name:"Taste bl\xE4ttert weiter",hint:"Ein Wandtaster oder Drehrad steuert das Display",icon:"forward",event:{kind:"control",to:"*",title:""}},{id:"zuhause",name:"Willkommen zuhause",hint:"Ein Gru\xDF, wenn jemand nach Hause kommt",icon:"home",event:{kind:"info",to:"home",title:"Willkommen zuhause",icon:"home",enter:"soft",duration:12}},{id:"nacht",name:"Gute Nacht",hint:"Ein leiser Gru\xDF, wenn der Nachtmodus angeht",icon:"moon",event:{kind:"info",to:"on",title:"Gute Nacht",icon:"moon",enter:"fade",enter_duration:2.5,exit_duration:3,duration:15,at_night:!0}},{id:"muell",name:"M\xFCll morgen",hint:"Am Vorabend daran denken, die Tonne rauszustellen",icon:"bin",event:{kind:"info",to:"on",title:"Morgen ist M\xFCll",icon:"bin",enter:"rise"}},{id:"fenster",name:"Fenster offen bei Regen",hint:"Meldet sich, wenn es regnet und noch ein Fenster offen ist",icon:"window",needs:!0,why:"Daf\xFCr fehlen Fensterkontakte oder ein Wetterdienst in Home Assistant.",only:"Nur wenn noch ein Fenster offen ist.",event:{kind:"info",to:"on",title:"Fenster offen \u2013 es regnet",icon:"rain",at_night:!0}},{id:"strom",name:"Strom gerade g\xFCnstig",hint:"Der richtige Moment f\xFCr Waschmaschine und Auto",icon:"bolt",event:{kind:"info",to:"on",title:"Strom ist gerade g\xFCnstig",icon:"bolt",info_layout:"edge",cooldown:3600}},{id:"post",name:"Post ist da",hint:"Wenn der Briefkasten aufgeht oder ein Paket kommt",icon:"door",event:{kind:"info",to:"on",title:"Post ist da",icon:"door",enter:"rise",cooldown:1800}},{id:"heizung",name:"Fenster auf, Heizung l\xE4uft",hint:"Mit einem Knopf, der die Heizung ausschaltet",icon:"thermo",needs:!0,why:"Daf\xFCr fehlen ein Fensterkontakt und eine Heizung im selben Raum.",only:"Nur wenn die Heizung l\xE4uft.",event:{kind:"info",to:"on",title:"Fenster offen \u2013 die Heizung l\xE4uft",icon:"window"}},{id:"markise",name:"Regen, Markise drau\xDFen",hint:"Mit einem Knopf, der sie einf\xE4hrt",icon:"awning",needs:!0,why:"Daf\xFCr fehlen eine Markise oder ein Wetterdienst in Home Assistant.",only:"Nur wenn die Markise ausgefahren ist.",event:{kind:"info",to:"on",title:"Es regnet \u2013 die Markise ist drau\xDFen",icon:"rain"}},{id:"rolladen",name:"Abends Rolll\xE4den schlie\xDFen",hint:"Bei Sonnenuntergang, mit einem Knopf f\xFCr alle",icon:"shutter",needs:!0,why:"Daf\xFCr fehlen Rolll\xE4den in Home Assistant.",only:"Nur wenn noch einer offen ist.",event:{kind:"info",to:"below_horizon",title:"Die Sonne ist untergegangen",icon:"moon",enter:"soft"}},{id:"garage",name:"Abends Garage noch offen",hint:"Bei Sonnenuntergang, mit einem Knopf zum Schlie\xDFen",icon:"door",needs:!0,why:"Daf\xFCr fehlt ein Garagentor in Home Assistant.",only:"Nur wenn die Garage noch offen ist.",event:{kind:"info",to:"below_horizon",title:"Die Garage ist noch offen",icon:"door"}},{id:"seite",name:"Seite zeigen",hint:"Eine deiner Seiten nach vorn holen, zum Beispiel bei Bewegung im Flur",icon:"page",event:{kind:"page",to:"on",title:"",duration:60}},{id:"eigen",name:"Eigener Moment",hint:"Irgendein Ger\xE4t meldet sich, du bestimmst den Rest",icon:"plus",event:{kind:"info",to:"on",title:""}}],hd=/w[aä]sch|\bwama\b|washer|washing|trockner|dryer|sp[üu]l|dishwash/i,oi=(e,n)=>`${n.slice(n.indexOf(".")+1).replace(/_/g," ")} ${Ls(e,n)}`,Is=e=>[...Y(e,"input_boolean"),...Y(e,"binary_sensor")].filter(n=>["","running","power"].includes(De(e,n))&&hd.test(oi(e,n))),zm=/^(finished|complete|completed|done|end|ended|fertig|beendet)$/i,Cs=e=>e.find(n=>zm.test(n)),ud=(e,n)=>e?.states[n]?.attributes.options??[],At=(e,n)=>{let t=oi(e,n);return/trockner|dryer/i.test(t)?{title:a("Trockner fertig"),chip:a("Trockner fertig"),icon:"dryer"}:/sp[üu]l|dishwash/i.test(t)?{title:a("Sp\xFClmaschine fertig"),chip:a("Sp\xFClmaschine fertig"),icon:"washer"}:{title:a("Waschmaschine fertig"),chip:a("W\xE4sche fertig"),icon:"washer"}},Yi=(e,n)=>{let t=Cs(ud(e,n));return t?{to:t,from:void 0}:/fertig|finished|\bdone\b|beendet/i.test(oi(e,n))?{to:"on",from:void 0}:{to:"off",from:"on"}},od=e=>{let n=(s,r)=>Y(e,s).filter(o=>r.test(oi(e,o))&&["","moisture"].includes(De(e,o))&&!/batter|akku|tamper|sabotage|firmware|update|verbind|connect|online/i.test(oi(e,o))).sort((o,l)=>Number(pe(e,l))-Number(pe(e,o)))[0],t=n("binary_sensor",/regen|rain|pluie/i),i=n("weather",/./);return t?{entity:t,to:"on"}:i?{entity:i,to:"rainy"}:void 0},md=e=>e?Y(e,"binary_sensor").filter(n=>De(e,n)==="window"&&On(e,n)).flatMap(n=>{let t=Y(e,"climate").find(i=>On(e,i)===On(e,n)&&(e.states[i].attributes.hvac_modes??[]).includes("off"));return t?[{window:n,climate:t}]:[]}):[],Os=(e,n)=>{switch(n){case"fenster":return Y(e,"binary_sensor").filter(t=>De(e,t)==="window"&&pe(e,t));case"heizung":return md(e).map(t=>t.window);case"markise":return Ct(e).filter(t=>De(e,t)==="awning");case"rolladen":return Ct(e).filter(t=>_o(e.states[t]));case"garage":return Ct(e).filter(t=>De(e,t)==="garage");default:return[]}},et=(e,n,t=[],i)=>{let s=new Set(t.flatMap(u=>[u.entity,...u.entities??[]])),r=u=>(pe(e,u)?0:2)+(s.has(u)?1:0),o=Object.keys(e?.states??{}).sort((u,m)=>r(u)-r(m)),l=u=>oi(e,u),d=i??Os(e,n),c=(u,m,b)=>{let f=o.filter(y=>u.includes(y.split(".")[0])),w=b?f.filter(y=>De(e,y)===b):f;return w.find(y=>m.test(l(y)))??(b?w[0]:void 0)},h=o.find(u=>u.startsWith("camera.")&&/t[uü]r|door|front|haus|eingang/i.test(l(u)));switch(n){case"klingel":{let u=c(["binary_sensor","event"],/klingel|doorbell|\bring\b|besucher|visitor|\bbell\b/i);return{entity:u,camera:h,...u?.startsWith("event.")&&{to:"*"}}}case"bewegung":return{entity:c(["binary_sensor"],/t[uü]r|door|front|eingang|einfahrt/i,"motion"),camera:h};case"waesche":{let m=Is(e).sort((f,w)=>r(f)-r(w))[0]??o.find(f=>f.startsWith("sensor.")&&hd.test(l(f))&&Cs(ud(e,f)));if(!m)return{};let b=At(e,m);return{entity:m,name:b.title,...b,...Yi(e,m)}}case"musik":return{entities:o.filter(u=>u.startsWith("media_player."))};case"geburtstag":return{entity:c(["calendar"],/geburtstag|birthday|anniversaire|verjaardag/i)};case"warnung":return{entity:c(["binary_sensor"],/\bnina\b|warnung|warning|\bdwd\b|unwetter/i)};case"zuhause":return{entity:c(["person"],/./)??c(["device_tracker"],/./)};case"nacht":return{entity:c(["input_boolean","binary_sensor"],/nacht|night|schlaf|sleep/i)};case"muell":{let u=c(["binary_sensor","input_boolean"],/m(ü|ue|u)ll|abfall|tonne\b|waste|trash|garbage|\bbins?\b/i);if(u)return{entity:u};let[m,...b]=Y(e,"sensor").filter(f=>fe.test(l(f))&&/tage|days|jours|dagen/i.test(l(f))&&/^\d+$/.test(e.states[f].state));return m?{entity:m,...b.length&&{entities:b},to:"1"}:{}}case"fenster":{let u=od(e);if(!u||!d.length)return{};let m={condition:"any_state",entities:d,state:"on"};return u.to==="on"?{...u,entities:d,show_if:[m,{condition:"state",entity:u.entity,state:"on"}]}:{...u,show_if:[m]}}case"strom":return{entity:c(["binary_sensor","input_boolean"],/g(ü|ue|u)nstig|cheap|tibber|strompreis|energy price/i)};case"post":return{entity:c(["binary_sensor"],/\bpost\b|briefkasten|mailbox|letterbox|paket|parcel/i)};case"heizung":{let u=md(e).filter(b=>d.includes(b.window)),m=u.find(b=>!t.some(f=>f.entity===b.window&&f.answers?.length))??u[0];return m?{entity:m.window,where:lt(e,m.window)??"",show_if:[{condition:"not_state",entity:m.climate,state:["off","unavailable","unknown"]}],answers:[{action:"perform",perform:"climate.set_hvac_mode",entity:m.climate,data:{hvac_mode:"off"},name:a("Heizung aus"),icon:"mdi:radiator-off"}]}:{}}case"markise":{let u=d[0],m=od(e);return!u||!m?{}:{...m,show_if:[{condition:"not_state",entity:u,state:["closed","unavailable","unknown"]}],answers:[{action:"perform",perform:"cover.close_cover",entity:u,name:a("Einfahren"),icon:"mdi:awning-outline"}]}}case"rolladen":{let u=d;return!u.length||!e?.states["sun.sun"]?{}:{entity:"sun.sun",show_if:[{condition:"any_state",entities:u,state:"open"}],answers:[{action:"perform",perform:"cover.close_cover",data:{entity_id:u},name:a("Alle schlie\xDFen"),icon:"mdi:window-shutter"}]}}case"garage":{let u=d[0];return!u||!e?.states["sun.sun"]?{}:{entity:"sun.sun",show_if:[{condition:"state",entity:u,state:"open"}],answers:[{action:"perform",perform:"cover.close_cover",entity:u,name:a("Schlie\xDFen"),icon:"mdi:garage"}]}}case"seite":return{entity:c(["binary_sensor"],/bewegung|motion|flur|hall/i,"motion")??c(["binary_sensor"],/./,"occupancy")};default:return{}}},Fs=(e,n,t,i=[])=>{let s=Object.fromEntries(Object.entries(et(e,n.id,i)).filter(([,o])=>o!==void 0&&!(Array.isArray(o)&&!o.length))),r={id:t,name:a(n.name),enabled:!0,where:"",...structuredClone(n.event),title:n.event.title?a(n.event.title):"",...s};return s.to&&!s.from&&delete r.from,r},Dm=["warnung","muell","post","zuhause","musik","geburtstag","strom","nacht","heizung","markise","rolladen","garage"],gd=new Set(["warnung","muell","post"]),Ns=(e,n)=>{let t=new Set(n.flatMap(i=>[i.entity,...i.entities??[]]));return Dm.flatMap(i=>{let s=li.find(l=>l.id===i),r=et(e,i),o=(r.entities??[r.entity]).filter(l=>!!l&&pe(e,l)&&!t.has(l));return o.length?[{id:i,name:s.name,icon:s.icon,from:o.map(l=>Ls(e,l)||l).join(", ")}]:[]})};var tt="Empfohlen",Ms="klartext",fd=[[tt,["signature","klartext","glass","editorial","daheim","bauhaus","farbfeld","papierschnitt","sternkarte","ruhig","wohnapp","saisonal"]],["Ruhig",["klar","rams","galerie","lobby","japandi","landhaus","softui","boho","nachtwache"]],["Kr\xE4ftig",["liquid","aurora","cockpit","axel","swiss","leitsystem"]],["Verspielt",["verspielt","bilderbuch"]],["Retro",["pixel","arcade","fallblatt","roehre","terminal","artdeco"]],["Spezial",["papier","analog","eink"]],["Aus Home Assistant",["ha_theme","hemma","hemma_schlicht"]]],it=(e="")=>{let n=U.filter(i=>!i.hidden&&(!e||!!i.tiles==(e==="tiles"))).map(i=>i.id),t=new Set(fd.flatMap(([,i])=>i));return[...fd,["Weitere",n.filter(i=>!t.has(i))]].map(([i,s])=>[i,s.filter(r=>n.includes(r))]).filter(([,i])=>i.length)},di=(e,n,t={})=>{let i=U.find(d=>d.id===(e==="saisonal"?Cn(new Date):e))??U[0],s=lo(i.id,n,t),r={...i[n],...t.set?.ink?{ink:t.set.ink}:{},...s},o={...i.shared,...s},l={"--af-bg":r.bg,"--af-ink":r.ink,"--af-accent":r.accent,"--art":r["bg-art"]??"none","--bs":o["bg-size"]??r["bg-size"]??"auto","--card":r.card??"transparent","--cb":r["card-border"]??o["card-border"]??"0 solid transparent","--cr":o["card-radius"]??r["card-radius"]??"0px","--font":o.display,"--sans":o.sans,"--w":o["clock-weight"]??"400","--mute":r["ink-3"],"--flap":o["flap-bg"],"--f1":r["field-3"],"--f2":r["field-2"],"--f3":r["field-4"],"--p2":r["paper-2"],"--p3":r["paper-3"],"--well":r["well-dark"]&&`inset 4px 4px 8px ${r["well-dark"]}, inset -4px -4px 8px ${r["well-light"]}`};return p`<span class="sthumb ${ba[e]??""}" aria-hidden="true" style=${Object.entries(l).filter(([,d])=>d!==void 0).map(([d,c])=>`${d}:${c}`).join(";")}>
    <span class="a"><i></i><b>14°</b><u></u></span>
    <span class="b"><u></u><u></u><u></u></span>
    <span class="b"><u></u><u></u></span>
    ${ba[e]==="season"?yo(i.id):g}
  </span>`},nt=e=>p`<svg class="thumb" viewBox="0 0 12 8" aria-hidden="true">
  ${(e?.widgets??[]).map(n=>H`<rect x=${n.x+.15} y=${n.y+.15} width=${Math.max(.3,n.w-.3)} height=${Math.max(.3,n.h-.3)} rx="0.35" />`)}
</svg>`,st=_`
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
    background: linear-gradient(155deg, color-mix(in srgb, var(--af-accent) 79%, #0a1440), color-mix(in srgb, var(--af-accent) 62%, #0a1440));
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
    stroke-width: 0.6;
    overflow: visible;
  }
  .sthumb .season * {
    vector-effect: non-scaling-stroke;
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
    border: 2px solid var(--af-ink);
    border-radius: 50%;
  }
  .sthumb.enso b {
    font-size: 21px;
  }
  .sthumb.field {
    gap: 0;
    padding: 0;
  }
  .sthumb.field > span {
    padding: 9px;
    background: var(--f1);
  }
  /* das Studio hat selbst eine Klasse „field“ mit grauer Schrift */
  .sthumb.field b {
    color: var(--af-ink);
  }
  .sthumb.field > .b {
    background: var(--f2);
  }
  .sthumb.field > .b:last-of-type {
    background: var(--f3);
  }
  .sthumb:is(.paper, .chart) .a {
    justify-self: center;
    align-self: center;
    align-content: center;
    justify-items: center;
    aspect-ratio: 1;
    padding: 0;
    height: min(100%, 74px);
    border-radius: 50%;
  }
  .sthumb:is(.paper, .chart) .a > :is(i, u) {
    display: none;
  }
  .sthumb:is(.paper, .chart) b {
    font-size: 21px;
  }
  .sthumb.paper .a {
    background: var(--p3);
    box-shadow: inset 0 3px 5px rgba(0, 0, 0, 0.4), inset 0 0 0 5px var(--p2);
  }
  .sthumb.chart .a {
    border: 1px solid var(--af-accent);
    outline: 2px dotted var(--mute);
    outline-offset: 2px;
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
    border-width: 1px;
    border-radius: 56% 44% 48% 52% / 50% 56% 44% 50%;
    background: var(--af-accent);
    color: var(--card);
  }
  .sthumb.frame .a {
    border: 1.5px solid color-mix(in srgb, var(--af-ink) 72%, transparent);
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
    border: 1px dotted var(--af-ink);
    border-bottom: 0;
    border-radius: 60px 60px 0 0;
  }
  .sthumb.neon .b {
    border: 1px solid var(--af-accent);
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
    border-bottom: 1px solid var(--af-ink);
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
    border-top: 7px solid color-mix(in srgb, var(--af-ink) 12%, transparent);
  }
  .sthumb.device .a {
    background: radial-gradient(circle, color-mix(in srgb, var(--af-ink) 50%, transparent) 0 0.7px, transparent 1.1px) 0 0 / 4px 4px, var(--card);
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
`;var ur="neue_seite_vorschau",Qi=class extends z{constructor(){super(...arguments);this.displayId="";this.existing=!1;this.find="";this.recipe=null;this.page=null;this.name="";this.displays=new Set;this.when="always";this.shown=new Map}get display(){return this.config?.displays.find(t=>t.id===this.displayId)}get near(){let t=this.display?.room;return qi(this.hass,t&&this.hass?.areas?.[t]?.name||"")}pick(t){let i=Et(t,this.near);this.recipe=t,this.page=i,this.name=a(t.title),this.when=_t(i.show_if);let s=this.config.displays.length===1?this.config.displays[0].id:"";this.displays=new Set([this.displayId||s].filter(Boolean)),this.photos=this.summary=this.place=void 0,this.focusHead()}back(){let t=this.recipe?.id;this.recipe=this.page=null,this.updateComplete.then(()=>this.renderRoot.querySelector(`[data-recipe="${t}"]`)?.focus())}focusHead(){this.updateComplete.then(()=>{this.renderRoot.querySelector("main")?.scrollTo?.(0,0),this.renderRoot.querySelector("h2")?.focus()})}emit(t,i){this.dispatchEvent(new CustomEvent(t,{detail:i,bubbles:!0,composed:!0}))}get result(){return{name:this.name.trim()||a(this.recipe.title),page:this.page,displays:[...this.displays],when:this.when,...this.photos&&{photos:this.photos},...this.summary&&{summary:this.summary},...this.place&&{holidays:this.place}}}done(t){this.missing||(this.recipe.extra==="holidays"&&!this.config.holidays&&(this.place??=this.renderRoot.querySelector("af-holiday-place")?.place),this.emit("page-wizard-done",{result:this.result,edit:t}))}get missing(){return dr(this.recipe,this.page,this.hass,this.config)}setWidget(t,i){let s=structuredClone(this.page),r=s.widgets.find(o=>o.id===t);for(let o of new Set([...Object.keys(r.options),...Object.keys(i)])){let l=JSON.stringify(r.options[o]);if(!(l===void 0||l===JSON.stringify(i[o])))for(let d of s.widgets)d!==r&&JSON.stringify(d.options?.[o])===l&&(d.options={...d.options,[o]:i[o]})}if(r.options=i,r.type==="media"){let o=i.entities??[];s.show_if=[{condition:"or",conditions:o.map(l=>({condition:"state",entity:l,state:"playing"}))}]}this.page=s}get dialog(){return this.renderRoot.querySelector("dialog")}updated(){this.dialog&&!this.dialog.open&&this.dialog.showModal?.()}onCancel(t){t.preventDefault(),this.recipe?this.back():this.emit("page-wizard-close")}render(){if(!this.config)return g;let t=this.recipe,i=t?this.missing:"";return p`<dialog aria-labelledby="titel" @cancel=${this.onCancel}>
      <header>
        <b id="titel">${a("Neue Seite")}</b>
        <span class="muted" aria-live="polite">${t?a("Schritt {n} von {all}: {name}",{n:2,all:2,name:a("Anpassen")}):a("Schritt {n} von {all}: {name}",{n:1,all:2,name:a("Aussuchen")})}</span>
        <button class="icon" aria-label=${a("Schlie\xDFen")} title=${a("Schlie\xDFen")} @click=${()=>this.emit("page-wizard-close")}>${$("close")}</button>
      </header>
      <main>${t?this.renderAdjust(t,i):this.renderChoose()}</main>
      ${t?p`<footer>
            <button class="ghost" @click=${()=>this.back()}>${a("Zur\xFCck")}</button>
            <span class="grow"></span>
            ${As.has(t.id)?g:p`<button ?disabled=${!!i} @click=${()=>this.done(!0)}>${a("Anlegen und weiter gestalten")}</button>`}
            <button class="primary" ?disabled=${!!i} @click=${()=>this.done(As.has(t.id))}>${As.has(t.id)?a("Anlegen und gestalten"):a("Seite anlegen")}</button>
          </footer>`:g}
    </dialog>`}card(t){let i=Et(t,this.near),s=dr(t,i,this.hass,this.config);return p`<button class="card ${s?"lack":""}" data-recipe=${t.id} @click=${()=>this.pick(t)}>
      ${this.picture(i,t.icon)}
      <span class="txt"><b>${a(t.title)}</b><span>${s||a(t.hint)}</span></span>
    </button>`}picture(t,i){return p`<span class="pic" aria-hidden="true">${nt(t)}<i>${C(i)}</i></span>`}renderChoose(){let t=this.config,i=this.find.trim().toLowerCase(),s=(...c)=>!i||c.some(h=>h.toLowerCase().includes(i)),r=lr.map(c=>({label:c.label,items:c.items.filter(h=>s(a(h.title),a(h.hint),a(c.label)))})).filter(c=>c.items.length),o=i?[]:ad(this.near,t),l=new Set(this.display?.playlist.map(c=>c.page)),d=this.existing&&this.display?t.pages.filter(c=>!l.has(c.id)&&s(c.name)):[];return p`<h2 tabindex="-1">${a("Was soll die Seite zeigen?")}</h2>
      <input class="find" type="search" placeholder=${a("Suchen, zum Beispiel M\xFCll oder Musik")} aria-label=${a("Seite suchen")} .value=${this.find} @input=${c=>this.find=c.target.value} />
      ${o.length?p`<section>
            <h3>${a("Passt zu deinem Zuhause")}</h3>
            <p class="muted">${a("Alles daf\xFCr ist in Home Assistant schon da.")}</p>
            <div class="cards live">
              ${o.map(c=>p`<button class="card" data-recipe=${c.id} @click=${()=>this.pick(c)}>
                  ${this.renderScreen(Et(c,this.near),c.id)}
                  <span class="txt"><b>${a(c.title)}</b><span>${a(c.hint)}</span></span>
                </button>`)}
            </div>
          </section>`:g}
      ${r.map(c=>this.section(a(c.label),c.items.map(h=>this.card(h))))}
      ${d.length?this.section(a("Schon vorhanden"),d.map(c=>p`<button class="card" @click=${()=>this.emit("page-wizard-existing",c.id)}>
                <span class="pic" aria-hidden="true">${nt(c)}</span><span class="txt"><b>${c.name}</b><span>${a("Auf \u201E{name}\u201C zeigen",{name:this.display.name})}</span></span>
              </button>`),a("Diese Seiten gibt es schon, sie laufen hier nur noch nicht.")):g}
      ${!r.length&&!d.length?p`<p class="muted">${a("Nichts gefunden.")}</p>`:g}`}section(t,i,s=""){return p`<section><h3>${t}</h3>${s?p`<p class="muted">${s}</p>`:g}<div class="cards">${i}</div></section>`}form(t,i,s){return p`<af-form
      .hass=${this.hass}
      .fields=${t}
      .value=${i}
      @value-changed=${r=>{r.stopPropagation();let o=r.detail?.value;o&&typeof o=="object"&&!Array.isArray(o)&&s(o)}}
    ></af-form>`}renderAdjust(t,i){let s=this.config,r=this.page,o=(t.asks??[]).flatMap(([d,c])=>{if(d==="page")return[this.form(cr("page",c),r,u=>this.page={...r,...u})];let h=r.widgets.find(u=>u.id===d);return h?[this.form(cr(h.type,c),h.options,u=>this.setWidget(d,u))]:[]}),l=!!(s.photos?.folder||s.photos?.icloud||s.photos?.google);return t.extra==="photos"&&!l&&o.unshift(p`<p class="muted">${a("Welche Fotos? Das Album gilt f\xFCr alle Seiten mit Fotos. Ohne Angabe laufen Beispielbilder, dein Album siehst du nach dem Speichern.")}</p>`,this.form(pr.photos,{photos:this.photos??s.photos},d=>this.photos=d.photos)),t.extra==="summary"&&!s.summary?.enabled&&o.unshift(this.form(pr.summary,{summary:this.summary??s.summary??{}},d=>this.summary=d.summary),this.summary?.enabled?p``:p`<p class="muted">${a("Ohne die KI-Zusammenfassung bleibt der gro\xDFe Text auf dieser Seite leer.")}</p>`),t.extra==="holidays"&&!s.holidays&&o.unshift(p`<af-holiday-place .hass=${this.hass} .value=${this.place} @holiday-place=${d=>(d.stopPropagation(),this.place=d.detail)}></af-holiday-place>`),p`<div class="adjust">
      <div class="look">
        ${this.renderScreen(r,"")}
        ${this.target?p`<p class="muted">${a("Vorschau mit deinen echten Daten, im Stil von \u201E{name}\u201C.",{name:this.target.name})}</p>`:g}
      </div>
      <div class="ask">
        <h2 tabindex="-1">${a(t.title)}</h2>
        <p class="muted">${a(t.hint)}</p>
        ${i?p`<p class="lacking" role="status">${$("warning")}<span>${i}</span></p>`:g}
        ${o.length?p`<h3>${a("Womit?")}</h3>${o}`:g}
        <h3>${a("Wo und wann?")}</h3>
        ${s.displays.length>1||!this.displays.size?p`<div class="chips" role="group" aria-label=${a("Displays")}>
                ${s.displays.map(d=>p`<label class="chip"><input type="checkbox" .checked=${this.displays.has(d.id)} @change=${()=>{let c=new Set(this.displays);c.delete(d.id)||c.add(d.id),this.displays=c}} /><span>${d.name}</span></label>`)}
              </div>
              ${this.displays.size?g:p`<p class="muted">${a("Ohne Display liegt die Seite nur in der Bibliothek.")}</p>`}`:g}
        ${this.when==="custom"?p`<p class="muted">${a("Erscheint von selbst, sobald Musik l\xE4uft.")}</p>`:p`<div class="chips" role="radiogroup" aria-label=${a("Wann?")}>
              ${Te.map(d=>p`<label class="chip"><input type="radio" name="when" .checked=${this.when===d.id} @change=${()=>this.when=d.id} /><span>${a(d.name)}</span></label>`)}
            </div>`}
        ${this.form(le.filter(d=>d.key==="duration"||d.key==="name"),{duration:r.duration,name:this.name},d=>{this.name=d.name??"",d.duration!==r.duration&&(this.page={...r,duration:d.duration??Et(t,this.near).duration})})}
      </div>
    </div>`}get target(){let t=this.config.displays;return t.find(i=>this.displays.has(i.id))??this.display??t[0]}renderScreen(t,i){let s=this.config,r=this.target;if(!r)return g;let o=JSON.stringify([t,r.id]);if(this.shown.get(i)?.text!==o){let{show_if:l,...d}=structuredClone(t);this.shown.set(i,{text:o,config:{...s,pages:[{id:ur,name:"",...d}],displays:[{...r,playlist:[{page:ur}],night:{}}]}})}return p`<span class="preview ${r.orientation==="portrait"?"tall":""}" inert>
      <af-display preview .hass=${this.hass} .config=${this.shown.get(i).config} display-id=${r.id} .fixedPage=${ur}></af-display>
    </span>`}};Qi.properties={hass:{attribute:!1},config:{attribute:!1},displayId:{attribute:!1},existing:{type:Boolean},find:{state:!0},recipe:{state:!0},page:{state:!0},name:{state:!0},displays:{state:!0},when:{state:!0},photos:{state:!0},summary:{state:!0},place:{state:!0}},Qi.styles=[st,zs];I("af-page-wizard",Qi);var ci=9,Lm={photo:()=>a("Foto"),camera:()=>a("Kamera"),music:()=>a("Musik")},Ji=(e,n,t=[])=>{let i=e.trim().toLowerCase().split(/\s+/).filter(Boolean);if(!i.length)return!0;let s=[n?.name,...(n?.widgets??[]).map(r=>a(N[r.type]?.name??r.type)),Lm[n?.background?.type??""]?.(),...t].join(" ").toLowerCase();return i.every(r=>s.includes(r))};var Im=["motion","motion_duration"],bd=(e,n)=>Object.fromEntries(Object.entries(e.look??{}).filter(([t])=>Im.includes(t)===n)),yd=e=>(He[e.type]??[]).find(n=>n.key==="form"&&(!n.when||n.when(e.options??{}))),kd=(e,n)=>{let t={...n.options},i=yd(e);for(let s of[...mt.map(r=>r.key),...i&&i===yd(n)?["form"]:[]])e.options?.[s]===void 0?delete t[s]:t[s]=e.options[s];return{look:{...bd(e,!1),...bd(n,!0)},options:t}},Ps=(e={})=>JSON.stringify(Object.entries(e).sort(([n],[t])=>n.localeCompare(t))),mr=(e,n)=>{let t=e.pages.some(s=>s.palette==="night"&&s.widgets.includes(n));return[...e.pages.filter(s=>s.palette==="night"===t).flatMap(s=>s.widgets),...t?[]:e.fixed??[]].filter(s=>{if(s===n||s.type!==n.type)return!1;let r=kd(n,s);return Ps(r.look)!==Ps(s.look)||Ps(r.options)!==Ps(s.options)})},vd=(e,n)=>{for(let t of mr(e,n)){let{look:i,options:s}=kd(n,t);t.options=structuredClone(s),Object.keys(i??{}).length?t.look=structuredClone(i):delete t.look}};var gr=[{key:"displays",label:"Nur auf diesen Displays",type:"multi",options:()=>F.displays,help:"Nichts gew\xE4hlt = auf allen"},{key:"private",label:"Im G\xE4ste- und Kinder-Modus ausblenden",type:"boolean"}],wd=(e,n)=>G(`fest_${n}`,fi(e).map(t=>t.id)),xd=(e,n,t)=>{let i=e.pages.find(o=>o.id===n),s=i?.widgets.find(o=>o.id===t);if(!i||!s)return"";i.widgets=i.widgets.filter(o=>o!==s);let r={...s,id:wd(e,s.type)};return(e.fixed??=[]).push(r),r.id},fr=(e,n)=>{let t=(e.fixed??[]).filter(i=>!n.includes(i.id));t.length?e.fixed=t:delete e.fixed},$d=(e,n,t)=>{let i=e.pages.find(h=>h.id===n),s=e.fixed?.find(h=>h.id===t);if(!i||!s)return"";fr(e,[t]);let{displays:r,private:o,portrait:l,...d}=s,c={...d,id:G(s.type,i.widgets.map(h=>h.id))};return l&&i.widgets.every(h=>h.portrait)&&(c.portrait=l),i.widgets.push(c),c.id},Sd=(e,n,t)=>{let[i,s]=N[n].size,r=wd(e,n);return(e.fixed??=[]).push({id:r,type:n,x:12-i,y:0,w:i,h:s,options:{...Xe(n,t),align:"end"}}),r},Rs=(e,n,t)=>{let i=Me(e,n.displays?.length?n.displays[0]:t),s={shown:0,close:0,own:[],frame:0,full:0};for(let r of e.pages){let{away:o,room:l}=ct(i,r,Z.landscape,"landscape",{framed:r.background?.type==="photo"&&!!r.background.layout}),d=o[n.id];d||s.shown++,!d&&l&&s.close++,d==="own"&&s.own.push(r.id),d==="frame"&&s.frame++,d==="full"&&s.full++}return s},Ws=(e,n)=>[a("Steht auf {n} von {of} Seiten",{n:e.shown,of:n}),e.close&&a("{n} davon r\xFCcken f\xFCr sie zusammen",{n:e.close}),e.own.length&&a("{n} zeigen dasselbe selbst",{n:e.own.length}),e.full&&a("auf {n} ist kein Platz",{n:e.full}),e.frame&&a("{n} mit gerahmten Fotos bleiben frei",{n:e.frame})].filter(Boolean).join(" \xB7 "),Ed=(e,n,t)=>{for(let i of e.pages.filter(s=>t.includes(s.id)))i.widgets=i.widgets.filter(s=>!Co(s,n))};var Tt=e=>JSON.parse(JSON.stringify(e)),_d=[["Zeit",["clock","date","dayclock","analog","wordclock","pixel","countdown","timer"]],["Wetter und Natur",["weather","radar","sunlight","sky","air"]],["Zuhause",["rooms","status","warnings","unusual","activity","covers","vacuum","batteries","persons","map","pet","camera","doorlog","notifications"]],["Energie und Auto",["power","energyflow","price","consumers","balance","year","appliances","beststart","car","commute"]],["Alltag",["important","today","agenda","calendar","timetable","meals","chores","holidays","waste","todo","board","departures","qr","job"]],["Medien und Inhalte",["media","playlists","news","newsvideo","daily","summary","infoline","image","text","headline"]],["Werte und Diagramme",["value","list","gauge","chart","card"]]],zd=["show_if","boost_if","kids","private","no_fixed"],Dd=e=>["name","duration","tickers"].includes(e.key)||e.key.startsWith("background."),Cm=le.filter(Dd),Om=le.filter(e=>zd.includes(e.key)),Ad=le.filter(e=>!Dd(e)&&!zd.includes(e.key)),Fm=()=>{let e=new Set(_d.flatMap(([,t])=>t)),n=Object.keys(N).filter(t=>!e.has(t));return[..._d,["Weitere",n]].map(([t,i])=>[t,i.filter(s=>!!N[s])]).filter(([,t])=>t.length)},Nm=[["Ziehen","verschiebt eine Kachel"],["Punkt unten rechts","\xE4ndert die Gr\xF6\xDFe"],["Pfeiltasten","verschieben, mit \u21E7 Gr\xF6\xDFe \xE4ndern"],["\u21E7/\u2318-Klick","w\xE4hlt mehrere aus"],["\u2318C und \u2318V","kopieren und einf\xFCgen"],["\u2318D","dupliziert"],["\u232B","l\xF6scht"],["\u2318Z","macht r\xFCckg\xE4ngig"]],Le=null,Td="input:not([type=checkbox], [type=radio], [type=range], [type=color]), textarea, [contenteditable]",Xi=class extends z{constructor(){super(...arguments);this.pageId="";this.displayId="";this.hoverWidget="";this.find="";this.pageFind="";this.zones=!1;this.widgetId=null;this.multi=[];this.pageImport=null;this.remap=null;this.menu="";this.wizard=!1;this.layout="landscape";this.onCopy=t=>{if(t.composedPath()[0]?.matches?.(Td)||!this.selection.length)return;let s=this.selectedWidgets();t.preventDefault(),t.clipboardData?.setData("text/plain",Se({ambiframe_widgets:s},{lineWidth:120})),Le=s,this.requestUpdate(),this.message={kind:"ok",text:s.length===1?a("Kachel kopiert."):a("{n} Kacheln kopiert.",{n:s.length})}};this.onPaste=t=>{if(t.composedPath()[0]?.matches?.(Td))return;let s=t.clipboardData?.getData("text/plain")??"";this.pasteText(s)?t.preventDefault():Le&&(t.preventDefault(),this.pasteWidgets(Le))};this.onKey=t=>{let i=t.composedPath()[0]?.matches?.("input, textarea, select, [contenteditable]"),s=t.metaKey||t.ctrlKey;if(!i&&this.widgetId){let r=wi,o={ArrowLeft:[-r,0],ArrowRight:[r,0],ArrowUp:[0,-r],ArrowDown:[0,r]};if(t.key==="Delete"||t.key==="Backspace")t.preventDefault(),this.removeWidget();else if(t.key==="Escape")this.widgetId=null,this.multi=[];else if(o[t.key]){t.preventDefault();let[l,d]=o[t.key],c=Z[this.layout],u=this.tiles.filter(m=>this.selection.includes(m.id)).map(m=>({id:m.id,pos:this.posOf(m)}));if(!u.length)return;if(t.shiftKey){let m=u[0].pos,b={...m,w:Math.min(Math.max(r,m.w+l),c.cols-m.x),h:Math.min(Math.max(r,m.h+d),c.rows-m.y)};this.blocked([{id:u[0].id,pos:b}])||this.updatePage((f,w)=>this.setPos(f,u[0].id,b,w),"keys")}else{let m=u.every(({pos:f})=>f.x+l>=0&&f.x+f.w+l<=c.cols&&f.y+d>=0&&f.y+f.h+d<=c.rows),b=u.map(({id:f,pos:w})=>({id:f,pos:{...w,x:w.x+l,y:w.y+d}}));m&&!this.blocked(b)&&this.updatePage((f,w)=>b.forEach(({id:y,pos:k})=>this.setPos(f,y,k,w)),"keys")}}else s&&t.key.toLowerCase()==="d"&&(t.preventDefault(),this.duplicateWidget())}};this.isFixed=t=>!!this.config?.fixed?.some(i=>i.id===t)}mutate(t,i=""){this.dispatchEvent(new CustomEvent("change",{detail:{fn:t,coalesce:i}}))}set message(t){t&&this.dispatchEvent(new CustomEvent("note",{detail:t}))}set coalesceKey(t){t||this.dispatchEvent(new CustomEvent("change-end"))}connectedCallback(){super.connectedCallback(),window.addEventListener("keydown",this.onKey),window.addEventListener("copy",this.onCopy),window.addEventListener("paste",this.onPaste)}disconnectedCallback(){super.disconnectedCallback(),window.removeEventListener("keydown",this.onKey),window.removeEventListener("copy",this.onCopy),window.removeEventListener("paste",this.onPaste)}render(){return this.config?this.renderPages():g}willUpdate(t){(t.has("pageId")||t.has("layout"))&&(this.multi=[]),this.config&&!this.config.pages.some(i=>i.id===this.pageId)&&(this.pageId=this.config.pages[0]?.id??""),this.widgetId&&!this.tiles.some(i=>i.id===this.widgetId)&&(this.widgetId=null)}get selection(){let t=new Set(this.tiles.map(i=>i.id));return this.widgetId?[this.widgetId,...this.multi.filter(i=>i!==this.widgetId&&t.has(i))]:[]}onSelect(t){let{id:i,toggle:s,keep:r}=t.detail,o=this.selection;if(!i)this.widgetId=null,this.multi=[];else if(s)if(o.includes(i)){let l=o.filter(d=>d!==i);this.widgetId=l[0]??null,this.multi=l.slice(1)}else this.widgetId?this.multi=[...this.multi,i]:this.widgetId=i;else r&&o.includes(i)?(this.widgetId=i,this.multi=o.filter(l=>l!==i)):(this.widgetId=i,this.multi=[])}selectedWidgets(){let t=this.selection;return Tt(this.tiles.filter(i=>t.includes(i.id)))}async copyWidgets(t=this.selectedWidgets()){if(t.length){Le=t,this.requestUpdate();try{await navigator.clipboard.writeText(Se({ambiframe_widgets:t},{lineWidth:120}))}catch{}this.message={kind:"ok",text:t.length===1?a("Kachel kopiert \u2013 mit \u2318V oder \u201EEinf\xFCgen\u201C auf einer Seite einsetzen."):a("{n} Kacheln kopiert \u2013 mit \u2318V oder \u201EEinf\xFCgen\u201C auf einer Seite einsetzen.",{n:t.length})}}}pasteWidgets(t){let i=this.page;if(!i||!t.length)return;let s=this.tiles.map(c=>c.id),r=[],{dx:o,dy:l}=this.pasteShift(i,t),d=i.widgets.some(c=>c.portrait);this.updatePage(c=>{for(let h of t){if(!h?.type||!N[h.type])continue;let u=Tt(h);u.id=G(u.id||u.type,[...s,...r]),r.push(u.id),u.w=Math.min(Math.max(1,u.w??2),12),u.h=Math.min(Math.max(1,u.h??1),8),u.x=Math.min(Math.max(0,(u.x??0)+o),12-u.w),u.y=Math.min(Math.max(0,(u.y??0)+l),8-u.h),u.options??={},delete u.displays,delete u.private,d?u.portrait||(u.portrait={x:0,y:Math.max(0,Z.portrait.rows-Math.min(u.h,Z.portrait.rows)),w:Z.portrait.cols,h:Math.min(u.h,Z.portrait.rows)}):delete u.portrait,c.widgets.push(u)}}),this.widgetId=r[0]??null,this.multi=r.slice(1)}pasteShift(t,i){let s=u=>i.every(m=>t.widgets.some(b=>b.x===m.x+u&&b.y===m.y+u&&b.type===m.type)),r=0;for(;s(r);)r++;if(r)return{dx:r,dy:r};let o=(u,m)=>i.every(b=>[...t.widgets,...this.pillars("landscape")].every(f=>b.x+u>=f.x+f.w||b.x+u+b.w<=f.x||b.y+m>=f.y+f.h||b.y+m+b.h<=f.y));if(o(0,0))return{dx:0,dy:0};let[l,d]=[Math.min(...i.map(u=>u.x)),Math.min(...i.map(u=>u.y))],[c,h]=[Math.max(...i.map(u=>u.x+u.w)),Math.max(...i.map(u=>u.y+u.h))];for(let u=-d;h+u<=8;u++)for(let m=-l;c+m<=12;m++)if(o(m,u))return{dx:m,dy:u};return{dx:0,dy:0}}pasteText(t){let i;try{i=$e(t)}catch{return!1}return Array.isArray(i?.ambiframe_widgets)?(this.pasteWidgets(i.ambiframe_widgets),!0):i?.ambiframe_page&&typeof i.ambiframe_page=="object"?(this.importPage(i.ambiframe_page),!0):!1}saveWidgetTemplate(){let t=this.selectedWidgets();if(!t.length)return;let i=prompt(a("Name der Vorlage"),t.length===1?a(N[t[0].type]?.name??t[0].type):a("{n} Kacheln",{n:t.length}));i?.trim()&&(this.mutate(s=>{let r=(s.templates??={}).widgets??=[],o=r.find(l=>l.name===i.trim());o?o.widgets=t:r.push({name:i.trim(),widgets:t})}),this.message={kind:"ok",text:a("Vorlage \u201E{name}\u201C gespeichert \u2013 unter \u201EEigene Vorlagen\u201C.",{name:i.trim()})})}savePageTemplate(){let t=this.page;if(!t)return;let i=prompt(a("Name der Seitenvorlage"),t.name);if(!i?.trim())return;let{id:s,name:r,...o}=Tt(t);this.mutate(l=>{let d=(l.templates??={}).pages??=[],c=d.find(h=>h.name===i.trim());c?c.page=o:d.push({name:i.trim(),page:o})}),this.menu="",this.message={kind:"ok",text:a("Seitenvorlage \u201E{name}\u201C gespeichert \u2013 unter \u201E+ Neu\u201C.",{name:i.trim()})}}async exportPage(){let t=this.page;if(!t)return;let i=Se({ambiframe_page:t},{lineWidth:120});try{await navigator.clipboard.writeText(i),this.message={kind:"ok",text:a("Seite \u201E{name}\u201C als YAML kopiert \u2013 woanders mit \u201E+ Neu \u2192 Seite importieren\u201C oder \u2318V einsetzen.",{name:t.name})}}catch{this.pageImport=i,this.message={kind:"ok",text:a("Seite unten als YAML \u2013 zum Kopieren markieren.")}}}async importFile(){this.menu="";let t=await Qt();if(t!==null)try{let i=$e(t);this.importPage(i?.ambiframe_page??i)}catch(i){this.message={kind:"error",text:a("Import fehlgeschlagen: {error}",{error:te(i)})}}}remapEntity(t,i){let s=this.remap;if(!s||!i.trim())return;this.mutate(o=>{let l=o.pages.findIndex(d=>d.id===s.page);l>=0&&(o.pages[l]=Yl(o.pages[l],t,i.trim()))});let r=s.missing.filter(o=>o!==t);this.remap=r.length?{...s,missing:r}:null}open(t){this.widgetId=t}importPage(t,i){if(!Array.isArray(t.widgets)){this.message={kind:"error",text:a("Keine Seite erkannt (es fehlen \u201Ewidgets\u201C).")};return}let s=i??t.name??a("Importierte Seite"),r=G(Ae(s),this.config?.pages.map(d=>d.id)??[]),o={duration:30,background:{type:"none"},palette:"normal",...Tt(t),id:r,name:s};this.mutate(d=>{d.pages.push(o),(d.displays.find(h=>h.id===this.displayId)??d.displays[0])?.playlist.push({page:r})}),this.pageId=r,this.widgetId=null,this.menu="",this.pageImport=null;let l=ns(o,this.hass);this.remap=l.length?{page:r,missing:l}:null,this.message={kind:"ok",text:a("Seite \u201E{name}\u201C angelegt \u2013 Seiten-IDs in Aktionen ggf. anpassen.",{name:s})}}get page(){return this.config?.pages.find(t=>t.id===this.pageId)}get tiles(){return[...this.page?.widgets??[],...Me(this.config,this.displayId)]}get widget(){return this.tiles.find(t=>t.id===this.widgetId)}pillars(t=this.layout){let i=this.page,s=Me(this.config,this.displayId);if(!i||!s.length)return[];let{away:r,room:o}=ct(s,i,Z[t],t);return o?[]:s.filter(l=>!r[l.id]).map(l=>Ft(l,t))}blocked(t){let i=Z[this.layout],s=this.pillars().map(r=>Ne(i,r));return t.some(({id:r,pos:o})=>!this.isFixed(r)&&s.some(l=>xa(l,Ne(i,o))))}updatePage(t,i=""){let s=this.pageId;this.mutate(r=>{let o=r.pages.find(l=>l.id===s);o&&t(o,r)},i)}posOf(t){return this.isFixed(t.id)?Ft(t,this.layout):this.layout==="landscape"?{x:t.x,y:t.y,w:t.w,h:t.h}:xi(this.page?.widgets??[],"portrait")[t.id]??{x:0,y:0,w:Z.portrait.cols,h:1}}setPos(t,i,s,r){let o=r.fixed?.find(d=>d.id===i);if(o){this.layout==="landscape"?Object.assign(o,s):o.portrait={...s};return}let l=t.widgets.find(d=>d.id===i);if(l){if(this.layout==="landscape"){Object.assign(l,s);return}if(t.widgets.some(d=>!d.portrait)){let d=xi(t.widgets,"portrait");for(let c of t.widgets)c.portrait??=d[c.id]??{x:0,y:Z.portrait.rows-1,w:Z.portrait.cols,h:1}}l.portrait={...s}}}updateWidget(t,i=""){let s=this.widgetId;this.updatePage((r,o)=>{let l=r.widgets.find(d=>d.id===s)??o.fixed?.find(d=>d.id===s);l&&t(l)},i)}addPage(t){this.wizard=!1;let i="";this.mutate(s=>i=Ts(s,t)),this.pageId=i,this.widgetId=null}get targetDisplay(){return this.config?.displays.find(t=>t.id===this.displayId)??this.config?.displays[0]}showOnDisplay(){let t=this.page,i=this.targetDisplay?.id;!t||!i||(this.mutate(s=>s.displays.find(r=>r.id===i)?.playlist.push({page:t.id})),this.message={kind:"ok",text:a("\u201E{page}\u201C l\xE4uft jetzt auf \u201E{name}\u201C \u2013 Dauer und \u201EWann?\u201C unter Inhalte.",{page:t.name,name:this.targetDisplay.name})})}duplicatePage(){let t=this.page;if(!t)return;let i=G(`${t.id}_kopie`,this.config?.pages.map(o=>o.id)??[]),s=(this.config?.displays??[]).filter(o=>o.playlist.some(l=>l.page===t.id)).map(o=>o.name);this.mutate(o=>{o.pages.push({...Tt(t),id:i,name:`${t.name} (Kopie)`});let l=o.displays.filter(d=>d.playlist.some(c=>c.page===t.id));for(let d of l){let c=d.playlist.findIndex(h=>h.page===t.id);d.playlist.splice(c+1,0,{...Tt(d.playlist[c]),page:i})}l.length||(o.displays.find(d=>d.id===this.displayId)??o.displays[0])?.playlist.push({page:i})});let r=s.length?s.join(", "):(this.config?.displays.find(o=>o.id===this.displayId)??this.config?.displays[0])?.name;r&&(this.message={kind:"ok",text:a("Kopie l\xE4uft auf: {list} \u2013 wie das Original, direkt dahinter.",{list:r})}),this.pageId=i}removePage(){let t=this.page;if(!t)return;if((this.config?.pages.length??0)<=1){this.message={kind:"error",text:a("Die letzte Seite l\xE4sst sich nicht l\xF6schen \u2013 lege vorher eine andere an.")};return}let i=[],s=[];this.mutate(o=>{o.pages=o.pages.filter(d=>d.id!==t.id);let l=o.events.filter(d=>(d.kind==="page"||d.kind==="control"&&d.action==="page")&&d.page===t.id);i=l.map(d=>d.name||d.title||d.id),o.events=o.events.filter(d=>!l.includes(d));for(let d of o.events)d.page===t.id&&delete d.page;for(let d of o.displays)d.playlist=d.playlist.filter(c=>c.page!==t.id),d.playlist.length||(d.playlist=[{page:o.pages[0].id}],s.push(d.name)),d.night?.page===t.id&&delete d.night.page,Array.isArray(d.events)&&(d.events=d.events.filter(c=>!l.some(h=>h.id===c)));for(let d of o.pages)for(let c of d.widgets)for(let h of["tap_action","hold_action"])c[h]?.action==="page"&&c[h]?.page===t.id&&delete c[h]}),this.widgetId=null;let r=i.length?a("Seite \u201E{name}\u201C und der Moment \u201E{events}\u201C, der sie zeigt, gel\xF6scht \u2013 mit \u21B6 zur\xFCckholen.",{name:t.name,events:i.join("\u201C, \u201E")}):a("Seite \u201E{name}\u201C gel\xF6scht \u2013 mit \u21B6 zur\xFCckholen.",{name:t.name});this.message={kind:"ok",text:s.length?`${r} ${a("{list} zeigt jetzt \u201E{page}\u201C, weil dort sonst keine Seite mehr liefe.",{list:s.join(", "),page:this.config?.pages[0]?.name??""})}`:r}}place(t){let i=this.page;if(!i)return null;let[s,r]=N[t].size,o=[...i.widgets,...this.pillars("landscape")],l=(c,h)=>o.some(u=>c<u.x+u.w&&c+s>u.x&&h<u.y+u.h&&h+r>u.y),d=(c,h)=>({id:G(t,this.tiles.map(u=>u.id)),type:t,x:c,y:h,w:s,h:r,options:Xe(t,this.hass)});for(let c=0;c+r<=8;c++)for(let h=0;h+s<=12;h++)if(!l(h,c))return d(h,c);return d(0,0)}withGhost(t){let i=this.hoverWidget?this.place(this.hoverWidget):null;return i?{...t,pages:t.pages.map(s=>s.id===this.pageId?{...s,widgets:[...s.widgets,i]}:s)}:t}addWidget(t){this.hoverWidget="";let i=this.place(t);if(!i)return;let{w:s,h:r}=i,o=this.pillars("portrait");this.updatePage(l=>{if(l.widgets.some(d=>d.portrait)){let d=Z.portrait,c=Math.min(d.cols,Math.max(2,Math.round(s*d.cols/12))),h=[...l.widgets.flatMap(b=>b.portrait?[b.portrait]:[]),...o],u=(b,f)=>h.some(w=>b<w.x+w.w&&b+c>w.x&&f<w.y+w.h&&f+r>w.y),m={x:0,y:Math.max(0,d.rows-r)};e:for(let b=0;b+r<=d.rows;b++)for(let f=0;f+c<=d.cols;f++)if(!u(f,b)){m={x:f,y:b};break e}i.portrait={...m,w:c,h:Math.min(r,d.rows)}}l.widgets.push(i)}),this.widgetId=i.id,this.menu=""}duplicateWidget(){let t=this.selectedWidgets();if(!t.length)return;let i=this.tiles.map(r=>r.id),s=[];this.updatePage(r=>{for(let o of t){let l=G(o.id,[...i,...s]);s.push(l);let d={...Tt(o),id:l,x:Math.min(o.x+1,12-o.w),y:Math.min(o.y+1,8-o.h)};o.portrait&&(d.portrait={...o.portrait,x:Math.min(o.portrait.x+1,8-o.portrait.w),y:Math.min(o.portrait.y+1,12-o.portrait.h)}),r.widgets.push(d)}}),this.widgetId=s[0]??null,this.multi=s.slice(1)}removeWidget(){let t=this.selection;if(!t.length)return;let i=t.some(this.isFixed);this.updatePage((s,r)=>{s.widgets=s.widgets.filter(o=>!t.includes(o.id)),i&&fr(r,t)}),i&&(this.message={kind:"ok",text:a("Feste Kachel gel\xF6scht \u2013 auf allen Seiten. Mit \u21B6 zur\xFCckholen.")}),this.widgetId=null,this.multi=[]}onMove(t){let{moves:i,done:s}=t.detail;if(s){this.coalesceKey="";return}let r=i.filter(o=>{let l=this.tiles.find(c=>c.id===o.id);if(!l)return!1;let d=this.posOf(l);return d.x!==o.x||d.y!==o.y||d.w!==o.w||d.h!==o.h});!r.length||this.blocked(r.map(({id:o,...l})=>({id:o,pos:l})))||this.updatePage((o,l)=>r.forEach(({id:d,...c})=>this.setPos(o,d,c,l)),`drag-${i[0]?.id}-${this.layout}`)}form(t,i,s,r){return p`<af-form
      .hass=${this.hass}
      .fields=${t}
      .value=${i}
      @value-changed=${o=>{!o.detail?.value||typeof o.detail.value!="object"||Array.isArray(o.detail.value)||(s(o.detail.value),this.coalesceKey=r)}}
    ></af-form>`}whenText(t){let i=this.targetDisplay,s=i?.playlist.find(o=>o.page===t.id&&o.show_if?.length),r=Te.find(o=>o.id===_t(s?.show_if))?.name??"eigene Bedingung";return[s&&a("auf \u201E{name}\u201C {when}",{name:i.name,when:a(r)}),t.show_if?.length&&a("{n} Bedingungen",{n:t.show_if.length}),t.boost_if?.length&&a("manchmal \xF6fter"),t.kids&&a("F\xFCr Kinder"),t.private&&a("Privat"),t.no_fixed&&!!this.config?.fixed?.length&&a("ohne feste Kacheln")].filter(Boolean).join(" \xB7 ")||a("immer")}pageForm(t,i){let s=`page-${this.pageId}`;return this.form(this.config?.fixed?.length?i:i.filter(r=>r.key!=="no_fixed"),t,r=>this.updatePage(o=>Object.assign(o,r,{widgets:o.widgets,id:o.id}),s),s)}renderSpread(t){let i=mr(this.config,t).length;if(!i)return g;let s=a(N[t.type]?.name??t.type);return p`<p class="actions-row"><button class="small" @click=${()=>this.spread(i)}>${a("Aussehen auf {n} weitere \xFCbertragen",{n:i})}</button></p>
      <p class="hint">${a("Gilt f\xFCr alle Kacheln \u201E{name}\u201C, auch auf anderen Seiten. Inhalt, Gr\xF6\xDFe und Platz bleiben; Nachtseiten bleiben f\xFCr sich.",{name:s})}</p>`}spread(t){let[i,s]=[this.pageId,this.widgetId];this.mutate(r=>{let o=r.pages.find(l=>l.id===i)?.widgets.find(l=>l.id===s)??r.fixed?.find(l=>l.id===s);o&&vd(r,o)}),this.message={kind:"ok",text:a("Aussehen auf {n} Kacheln \xFCbertragen. Mit \u21B6 zur\xFCckholen.",{n:t})}}renderFixed(t){let i=this.config,s=this.isFixed(t.id),r=s?Rs(i,t,this.displayId):void 0;return p`<div class="everywhere">
      <label>
        <input
          type="checkbox"
          .checked=${s}
          @change=${o=>{let l=o.target.checked,d="";this.mutate(c=>d=l?xd(c,this.pageId,t.id):$d(c,this.pageId,t.id)),this.widgetId=d||null}}
        />
        <span><b>${a("Auf allen Seiten zeigen")}</b>${s?g:p`<small>${a("Bleibt stehen, w\xE4hrend die Seiten wechseln. Ihr Platz ist dann \xFCberall gesperrt.")}</small>`}</span>
      </label>
      ${r?p`<p>${Ws(r,i.pages.length)}</p>
            ${r.own.length?p`<button class="small" @click=${()=>{this.mutate(o=>Ed(o,t,r.own)),this.message={kind:"ok",text:a("Auf {n} Seiten entfernt \u2013 dort steht jetzt die feste Kachel. Mit \u21B6 zur\xFCckholen.",{n:r.own.length})}}}>${a("Dort die eigene entfernen")}</button>`:g}
            ${this.form(i.displays.length>1?gr:gr.filter(o=>o.key!=="displays"),t,o=>this.updateWidget(l=>{let d=l;o.displays?.length?d.displays=o.displays:delete d.displays,o.private?d.private=!0:delete d.private},`fix-${t.id}`),`fix-${t.id}`)}`:g}
    </div>`}renderFixedNote(){let t=this.page,i=Me(this.config,this.displayId);if(!t||!i.length||this.isFixed(this.widgetId))return g;let{away:s,room:r}=ct(i,t,Z[this.layout],this.layout,{framed:t.background?.type==="photo"&&!!t.background.layout}),o=c=>a(N[i.find(h=>h.id===c).type]?.name??""),l={off:"",own:a("zeigt diese Seite selbst"),frame:a("fehlt neben gerahmten Fotos"),full:a("hat hier keinen Platz")},d=Object.entries(s).filter(([,c])=>l[c]).map(([c,h])=>`${o(c)} ${l[h]}`);if(r){let c=Z[this.layout],h=i.filter(m=>!s[m.id]).map(m=>Ne(c,Ft(m,this.layout))),u=t.widgets.filter(m=>h.some(b=>xa(b,Ne(c,this.posOf(m))))).map(m=>a(N[m.type]?.name??m.type));d.unshift(a("Die Seite r\xFCckt zusammen, weil am Platz der festen Kachel schon etwas steht: {list}",{list:[...new Set(u)].join(", ")}))}return d.length?p`<p class="hint fixednote">${d.join(" \xB7 ")}</p>`:g}renderPages(){let t=this.config,i=t.displays.find(o=>o.id===this.displayId),s=new Set(i?.playlist.map(o=>o.page)),r=this.widget;return p`<h1 class="sr">${this.page?.name??a("Seiten")}</h1>${this.wizard?p`<af-page-wizard
          .hass=${this.hass}
          .config=${t}
          .displayId=${this.targetDisplay?.id??""}
          @page-wizard-close=${()=>this.wizard=!1}
          @page-wizard-done=${o=>this.addPage(o.detail.result)}
        ></af-page-wizard>`:g}<div class="pages">
      <aside class="list">
        <div class="head">
          <h2>${a("Seiten")}</h2>
          <span class="rel">
            <button class="small" @click=${()=>this.wizard=!0}>${a("+ Neu")}</button>
            <button class="small" aria-haspopup="menu" aria-expanded=${this.menu==="page"?"true":"false"} title=${a("Eigene Vorlagen und Import")} aria-label=${a("Eigene Vorlagen und Import")} @click=${()=>this.menu=this.menu==="page"?"":"page"}>⋯</button>
            ${this.menu==="page"?p`<div class="menu">
                  ${t.templates?.pages?.length?p`<div class="sep">${a("Eigene Vorlagen")}</div>
                        ${t.templates.pages.map((o,l)=>p`<div class="menu-row">
                            <button @click=${()=>this.importPage(o.page,o.name)}>${o.name}</button>
                            <button
                              class="x"
                              title=${a("Vorlage l\xF6schen")}
                              @click=${()=>this.mutate(d=>d.templates.pages.splice(l,1))}
                            >
                              ${$("close")}
                            </button>
                          </div>`)}<div class="sep"></div>`:g}
                  <button @click=${()=>(this.pageImport="",this.menu="")}>${a("Seite importieren \u2026")}</button>
                  <button @click=${()=>{this.importFile()}}>${a("Seite aus Datei \u2026")}</button>
                </div>`:g}
          </span>
        </div>
        ${this.remap?p`<div class="import-box remap">
              <span>${a("Diese Entit\xE4ten gibt es bei dir nicht \u2013 eigene w\xE4hlen:")}</span>
              ${this.remap.missing.map(o=>{let l=o.split(".")[0],d=`af-ent-${l}`;return p`<label
                  ><code>${o}</code>
                  <input
                    list=${d}
                    placeholder=${`${l}.\u2026`}
                    @change=${c=>this.remapEntity(o,c.target.value)}
                  />
                </label>`})}
              ${[...new Set(this.remap.missing.map(o=>o.split(".")[0]))].map(o=>p`<datalist id=${`af-ent-${o}`}>${Object.keys(this.hass?.states??{}).filter(l=>l.startsWith(`${o}.`)).map(l=>p`<option value=${l}></option>`)}</datalist>`)}
              <span><button class="small" @click=${()=>this.remap=null}>${a("Sp\xE4ter")}</button></span>
            </div>`:g}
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
                  @click=${()=>{try{let o=$e(this.pageImport??"");this.importPage(o?.ambiframe_page??o)}catch(o){this.message={kind:"error",text:a("Import fehlgeschlagen: {error}",{error:te(o)})}}}}
                >
                  ${a("Importieren")}
                </button>
                <button class="small" @click=${()=>this.pageImport=null}>${a("Abbrechen")}</button>
              </span>
            </div>`:g}
        <details class="all-pages">
        <summary>${this.page?.name??a("Seiten")}</summary>
        ${t.pages.length>=ci?p`<input class="find" type="search" placeholder=${a("Seite suchen")} aria-label=${a("Seite suchen")} .value=${this.pageFind} @input=${o=>this.pageFind=o.target.value} />`:g}
        <div class="entries">
        ${t.pages.filter(o=>Ji(this.pageFind,o)).map(o=>p`<button class="entry ${o.id===this.pageId?"on":""}" aria-current=${o.id===this.pageId?"true":"false"} @click=${l=>(this.pageId=o.id,this.widgetId=null,this.pageFind="",l.currentTarget.closest("details").open=!1)}>
            <span class="name">${o.name}</span>
            <span class="meta"
              >${[o.background?.type==="photo"?a("Foto"):"",o.palette==="night"?a("Nacht"):"",o.show_if?.length?a("bedingt"):"",s.has(o.id)?"":a("nicht in Wiedergabe")].filter(Boolean).join(" \xB7 ")||`${o.duration} s`}</span
            >
          </button>`)}
        </div>
        </details>
      </aside>
      <aside class="catalog">
        <details class="add" ?open=${window.innerWidth>760||!this.page?.widgets.length||!!this.find}>
        <summary><h2>${a("Kachel hinzuf\xFCgen")}</h2></summary>
        <input
          class="find"
          type="search"
          placeholder=${a("Kachel suchen")}
          aria-label=${a("Kachel suchen")}
          .value=${this.find}
          @input=${o=>this.find=o.target.value}
        />
        <p class="hint by-mouse">${a("Mit der Maus dar\xFCberfahren zeigt die Kachel in der Seite, Klicken f\xFCgt sie hinzu.")}</p>
        <div @mouseleave=${()=>this.hoverWidget=""}>
          ${Fm().map(([o,l])=>[o,l.filter(d=>a(N[d].name).toLowerCase().includes(this.find.trim().toLowerCase()))]).filter(([,o])=>o.length).map(([o,l])=>p`<div class="palette">
                <span class="glabel">${a(o)}</span>
                <span class="chips">
                  ${l.map(d=>p`<button
                        class="chip pick"
                        @mouseenter=${()=>this.hoverWidget=d}
                        @focus=${()=>this.hoverWidget=d}
                        @blur=${()=>this.hoverWidget=""}
                        @click=${()=>this.addWidget(d)}
                      >
                        <span class="mini" aria-hidden="true"><i style="width:${N[d].size[0]/12*100}%;height:${N[d].size[1]/8*100}%"></i>${C(N[d].icon)}</span>${a(N[d].name)}
                      </button>`)}
                </span>
              </div>`)}
        </div>
        ${t.templates?.widgets?.length?p`<div class="palette">
              <span class="hint">${a("Eigene Vorlagen:")}</span>
              ${(t.templates?.widgets??[]).map((o,l)=>p`<span class="chip tpl">
                  <button @click=${()=>this.pasteWidgets(o.widgets)}>${o.name}</button>
                  <button
                    class="x"
                    title=${a("Vorlage l\xF6schen")}
                    @click=${()=>this.mutate(d=>d.templates.widgets.splice(l,1))}
                  >
                    ${$("close")}
                  </button>
                </span>`)}
            </div>`:g}
        </details>
      </aside>
      <section class="stage">
        <div class="row-head">
          <span class="seg">
            ${["landscape","portrait"].map(o=>p`<button class="small ${this.layout===o?"on":""}" aria-pressed=${this.layout===o?"true":"false"} @click=${()=>this.layout=o}>${o==="landscape"?a("Quer"):a("Hoch")}</button>`)}
          </span>
          <button
            class="small ${this.zones?"on":""}"
            aria-pressed=${this.zones?"true":"false"}
            title=${a("Zeigt, wo Laufband, Musik, Kamera und Erinnerungen \xFCber der Seite liegen. Laufb\xE4nder lassen sich je Seite ausblenden.")}
            @click=${()=>this.zones=!this.zones}
          >${a("Verdeckte Bereiche")}</button>
          ${Le?p`<button class="small" title=${a("Einf\xFCgen (\u2318V)")} @click=${()=>this.pasteWidgets(Le)}>
                ${a("Einf\xFCgen")} (${Le.length===1?a(N[Le[0].type]?.name??Le[0].type):a("{n} Kacheln",{n:Le.length})})
              </button>`:g}
          ${this.layout==="portrait"?this.page?.widgets.some(o=>o.portrait)?p`<span class="hint"
                  >${a("Eigene Hochformat-Anordnung")} ·
                  <button class="small" @click=${()=>this.updatePage(o=>o.widgets.forEach(l=>delete l.portrait))}>${a("Automatisch anordnen")}</button></span
                >`:p`<span class="hint">${a("Automatisch gestapelt \u2013 verschieben legt eine eigene Anordnung an")}</span>`:g}
        </div>
        <af-canvas
          .hass=${this.hass}
          .config=${this.withGhost(t)}
          .pageId=${this.pageId}
          .displayId=${this.displayId}
          .orientation=${this.layout}
          .zones=${this.zones}
          .selected=${this.widgetId}
          .selection=${this.selection}
          @select=${this.onSelect}
          @move=${this.onMove}
        ></af-canvas>
        ${this.renderFixedNote()}
        <details class="keys">
          <summary title=${a("Tastenk\xFCrzel")} aria-label=${a("Tastenk\xFCrzel")}>?</summary>
          <dl>
            ${Nm.map(([o,l])=>p`<dt>${a(o)}</dt><dd>${a(l)}</dd>`)}
          </dl>
        </details>
      </section>
      <aside class="inspector">
        ${this.selection.length>1?p`<div class="head">
                <h2>${a("{n} Kacheln ausgew\xE4hlt",{n:this.selection.length})}</h2>
              </div>
              <p class="actions-row">
                <button class="small" @click=${()=>{this.copyWidgets()}}>${a("Kopieren")}</button>
                <button class="small" @click=${this.duplicateWidget}>${a("Duplizieren")}</button>
                <button class="small" @click=${this.saveWidgetTemplate}>${a("Als Vorlage")}</button>
                <button class="small danger" @click=${this.removeWidget}>${a("L\xF6schen")}</button>
              </p>
              <p class="hint">${a("Ziehen oder Pfeiltasten verschieben alle gemeinsam. \u21E7/\u2318-Klick nimmt eine heraus, Esc hebt die Auswahl auf.")}</p>`:r?p`<div class="head">
                <h2>${C(N[r.type]?.icon)} ${a(N[r.type]?.name??r.type)}</h2>
                <span>
                  <button class="small" @click=${()=>{this.copyWidgets()}} title=${a("Kopieren (\u2318C)")}>${a("Kopieren")}</button>
                  <button class="small" @click=${this.saveWidgetTemplate} title=${a("Als eigene Vorlage speichern")}>${a("Vorlage")}</button>
                  ${this.isFixed(r.id)?g:p`<button class="small" @click=${this.duplicateWidget} title=${a("Duplizieren")}>${a("Duplizieren")}</button>`}
                  <button class="small danger" @click=${this.removeWidget} title=${a("L\xF6schen")}>${a("L\xF6schen")}</button>
                </span>
              </div>
              ${this.renderFixed(r)}
              <div class="pos">
                ${["x","y","w","h"].map(o=>{let l=Z[this.layout],d=this.posOf(r);return p`<label
                    >${a({x:"Spalte",y:"Zeile",w:"Breite",h:"H\xF6he"}[o])}
                    <input
                      type="number"
                      min=${o==="w"||o==="h"?1:0}
                      max=${o==="x"||o==="w"?l.cols:l.rows}
                      .value=${String(d[o])}
                      @input=${c=>{let h=Number(c.target.value);Number.isFinite(h)&&this.updatePage((u,m)=>this.setPos(u,r.id,{...d,[o]:h},m),`pos-${o}-${this.layout}`)}}
                  /></label>`})}
              </div>
              ${this.form(He[r.type]??[],r.options,o=>this.updateWidget(l=>l.options=o,`opt-${r.id}`),`opt-${r.id}`)}
              <details class="sect" open>
              <summary>${a("Sichtbarkeit")}<small>${r.show_if?.length?a("{n} Bedingungen",{n:r.show_if.length}):a("immer")}</small></summary>
              ${this.form([{key:"show_if",label:"Nur anzeigen wenn \u2026",type:"conditions"}],{show_if:r.show_if},o=>this.updateWidget(l=>l.show_if=o.show_if??[],`if-${r.id}`),`if-${r.id}`)}
              </details>
              <details class="sect" open>
              <summary>${a("Darstellung")}<small>${r.look&&Object.keys(r.look).length||mt.some(o=>r.options?.[o.key])?a("angepasst"):a("wie die Seite")}</small></summary>
              ${this.form(mt,r.options,o=>this.updateWidget(l=>l.options=o,`opt-${r.id}`),`opt-${r.id}`)}
              ${this.form(vs,{look:r.look},o=>this.updateWidget(l=>{o.look&&Object.keys(o.look).length?l.look=o.look:delete l.look},`look-${r.id}`),`look-${r.id}`)}
              ${this.renderSpread(r)}
              </details>
              <details class="sect" open>
              <summary>${a("Antippen")}<small>${r.tap_action?.action||r.hold_action?.action?a("eigene Aktion"):a("Standard")}</small></summary>
              ${this.form(xs,{tap_action:r.tap_action,hold_action:r.hold_action},o=>this.updateWidget(l=>{for(let d of["tap_action","hold_action"])o[d]?.action?l[d]=o[d]:delete l[d]},`act-${r.id}`),`act-${r.id}`)}
              </details>`:this.page?p`<div class="head">
                  <h2>${a("Seite")}</h2>
                  <span>
                    <button class="small" @click=${()=>{this.exportPage()}} title=${a("Als YAML kopieren")}>${a("Exportieren")}</button>
                    <button class="small" @click=${()=>Yt(`ambiframe-${this.page.id}.yaml`,Se({ambiframe_page:this.page},{lineWidth:120}))} title=${a("Als Datei speichern")}>${a("Datei")}</button>
                    <button class="small" @click=${this.savePageTemplate} title=${a("Als eigene Seitenvorlage speichern")}>${a("Vorlage")}</button>
                    ${this.targetDisplay&&!this.targetDisplay.playlist.some(o=>o.page===this.page.id)?p`<button class="small primary" @click=${this.showOnDisplay}>${a("Auf \u201E{name}\u201C zeigen",{name:this.targetDisplay.name})}</button>`:g}
                    <button class="small" @click=${this.duplicatePage}>${a("Duplizieren")}</button>
                    <button class="small danger" @click=${this.removePage}>${a("L\xF6schen")}</button>
                  </span>
                </div>
                ${this.pageForm(this.page,Cm)}
                <details class="sect" open>
                  <summary>${a("Sichtbarkeit")}<small>${this.whenText(this.page)}</small></summary>
                  ${this.pageForm(this.page,Om)}
                </details>
                <details class="sect" open>
                  <summary>${a("Darstellung")}<small>${Ad.some(o=>o.key!=="palette"&&oe(this.page,o.key)!==void 0)||this.page.palette==="night"?a("angepasst"):a("wie das Display")}</small></summary>
                  ${this.pageForm(this.page,Ad)}
                </details>
                <p class="hint">${a("Tipp: Eine Kachel anklicken, um sie zu bearbeiten.")}</p>`:p`<p class="hint">${a("Noch keine Seite \u2013 oben \u201E+ Neu\u201C.")}</p>`}
      </aside>
    </div>`}};Xi.properties={hoverWidget:{state:!0},find:{state:!0},pageFind:{state:!0},hass:{attribute:!1},config:{attribute:!1},pageId:{attribute:!1},displayId:{attribute:!1},widgetId:{state:!0},multi:{state:!0},clip:{state:!0},pageImport:{state:!0},remap:{state:!0},menu:{state:!0},wizard:{state:!0},layout:{state:!0},zones:{state:!0}},Xi.styles=_`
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
    .everywhere {
      margin: 4px 0 12px;
      padding: 12px;
      border: 1px solid var(--divider-color, rgba(127, 127, 127, 0.25));
      border-radius: 10px;
    }
    .everywhere label {
      display: flex;
      gap: 10px;
      align-items: flex-start;
      cursor: pointer;
    }
    .everywhere input[type="checkbox"] {
      width: 18px;
      height: 18px;
      margin: 1px 0 0;
      accent-color: var(--primary-color, #f4b14a);
    }
    .everywhere b {
      font-weight: 600;
    }
    .everywhere small {
      display: block;
      margin-top: 2px;
      font-size: 13px;
      color: var(--secondary-text-color);
    }
    .everywhere p {
      margin: 8px 0;
      color: var(--secondary-text-color);
    }
    .fixednote {
      margin-top: 10px;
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
    @media (min-width: 1051px) and (max-width: 1250px) {
      /* Einstellungen bleiben neben dem Bild, der Katalog rückt darunter */
      .pages {
        grid-template: "stage inspector" auto "list inspector" auto "catalog inspector" 1fr / minmax(0, 1fr) 340px;
      }
      .stage {
        position: static;
      }
    }
    @media (max-width: 1050px) {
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
    /* Viele Knöpfe neben „Seite“ oder dem Namen der Kachel: in eigener Zeile darunter */
    .inspector > .head {
      flex-wrap: wrap;
    }
    .inspector > .head > span {
      display: flex;
      flex-wrap: wrap;
      gap: 6px;
    }
    .row-head > .on {
      border-color: #ff9d3c;
      color: #ff9d3c;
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
  `;I("af-page-editor",Xi);var Mm=2500,Pm=12e4,Rm=4e3,Ld=e=>/^(localhost|127\.\d+\.\d+\.\d+|\[::1\])$/.test(e),br=(e,n=location)=>{let t=Ld(n.hostname);if(!t&&!/\.ui\.nabu\.casa$/.test(n.hostname))return{base:n.origin,warn:""};try{let i=new URL(e?.config?.internal_url??"");if(!Ld(i.hostname))return{base:i.origin,warn:""}}catch{}return{base:n.origin,warn:t?"local":"cloud"}},en=class extends z{constructor(){super(...arguments);this.displayId="";this.name="";this.kind="";this.many=!1;this.live=!1;this.late=!1;this.pairMsg="";this.copied=!1;this.poll=0;this.lateTimer=0;this.greetTimer=0;this.ipadUrl=t=>`ambiframe-${t.replace(/_/g,"-")}`}connectedCallback(){super.connectedCallback(),this.live&&(this.check(),this.poll=window.setInterval(()=>{this.check()},Mm),this.lateTimer=window.setTimeout(()=>this.late=!0,Pm))}disconnectedCallback(){super.disconnectedCallback(),clearInterval(this.poll),clearTimeout(this.lateTimer),clearTimeout(this.greetTimer)}async check(){if(!this.hass)return;let t=await this.hass.callWS({type:"ambiframe/displays/status"}).catch(()=>{});if(!t||!this.isConnected)return;let i=!!this.status?.online;this.status=t[this.displayId]??{};let s=!!this.status.online;this.wasOn??=s,!(!s||i)&&(this.dispatchEvent(new CustomEvent("connected",{bubbles:!0,composed:!0})),!this.wasOn&&(this.wasOn=!0,this.greetTimer=window.setTimeout(()=>{this.greet()},Rm)))}async greet(){let t={id:"willkommen",kind:"effect",effect:"none",enabled:!0,title:a("Willkommen"),where:this.name,duration:8,enter:"soft"};await this.hass?.callWS({type:"ambiframe/display/test",display_id:this.displayId,event:t}).catch(()=>{})}get path(){return`/ambiframe-display?display=${encodeURIComponent(this.displayId)}`}async copy(t){try{await navigator.clipboard.writeText(t),this.copied=!0}catch{let i=this.renderRoot.querySelector(".url");i&&getSelection()?.selectAllChildren(i)}}async assign(t){t.preventDefault();let i=t.target.elements.namedItem("code");if(/^\d{4}$/.test(i.value))try{await this.hass.callWS({type:"ambiframe/pair/assign",code:i.value,display_id:this.displayId}),this.pairMsg=a("Gesendet. Stimmt der Code, wechselt das Ger\xE4t gleich zu diesem Display."),i.value=""}catch{this.pairMsg=a("Das hat nicht geklappt \u2013 erst speichern, wenn das Display neu ist.")}}async ipadExists(t){return(await this.hass.callWS({type:"lovelace/dashboards/list"})).some(s=>s.url_path===t)}willUpdate(){this.hass&&this.displayId&&(!this.kind||this.kind==="ipad")&&this.ipad?.id!==this.displayId&&this.checkIpad(this.displayId)}async checkIpad(t){this.ipad={id:t,state:"busy"};let i=await this.ipadExists(this.ipadUrl(t)).catch(()=>!1);this.ipad?.id===t&&(this.ipad={id:t,state:i?"exists":"missing"})}async createIpad(){let t=this.displayId,i=this.ipadUrl(t);this.ipad={id:t,state:"busy"};try{if(await this.ipadExists(i))this.ipad={id:t,state:"exists"};else if(this.hass.panels?.[i])this.ipad={id:t,state:"error",msg:a("Die Adresse /{url} ist schon belegt.",{url:i})};else{let s=await this.hass.callWS({type:"lovelace/dashboards/create",url_path:i,title:`Ambiframe ${this.name}`,icon:"mdi:image-frame",show_in_sidebar:!0,require_admin:!1,mode:"storage"});try{await this.hass.callWS({type:"lovelace/config/save",url_path:i,config:{views:[{type:"panel",path:"ambiframe",title:this.name,cards:[{type:"custom:ambiframe-card",display:t}]}]}})}catch(r){throw await this.hass.callWS({type:"lovelace/dashboards/delete",dashboard_id:s.id}).catch(()=>{}),r}this.ipad={id:t,state:"created"}}}catch(s){this.ipad={id:t,state:"error",msg:te(s)}}}render(){let{kind:t}=this;return p`${this.live?this.renderState():g}
      ${t==="ipad"?g:t==="tv"?this.renderTv():this.renderTablet()}
      ${t==="tablet"||t==="tv"?g:this.renderIpad()}
      ${this.live&&!this.status?.online?this.renderHelp():g}`}renderState(){let t=!!this.status?.online,i=this.status?.clients?.map(s=>s.name).join(", ");return p`<div class="state ${t?"on":""}" role="status">
      <span class="mark" aria-hidden="true">${t?$("check","ic"):g}</span>
      <span><b>${t?a("\u201E{name}\u201C ist verbunden",{name:this.name}):a("Warte auf \u201E{name}\u201C \u2026",{name:this.name})}</b>
      <small>${t?i||a("Das Ger\xE4t zeigt jetzt deine Seiten."):a("Sobald das Ger\xE4t die Seite \xF6ffnet, erscheint es hier von selbst.")}</small></span>
    </div>`}renderWarn(){let{warn:t}=br(this.hass);return t?p`<p class="warn">${$("warning","ic")}<span>${t==="local"?a("Diese Adresse gilt nur auf diesem Computer. \xD6ffne Home Assistant \xFCber seine Adresse im Heimnetz, dann stimmt sie auch auf anderen Ger\xE4ten."):a("Du bist \xFCber die Cloud verbunden. \xD6ffne Home Assistant besser \xFCber seine Adresse im Heimnetz, sonst l\xE4uft das Display \xFCbers Internet.")}</span></p>`:g}renderTablet(){let t=br(this.hass).base+this.path;return p`<div class="pair">
        <div class="qr">${ko(t)}</div>
        <div class="txt">
          <span>${a("Mit der Kamera des Tablets scannen \u2013 oder die Adresse eintippen:")}</span>
          <code class="url">${t}</code>
          <span class="row">
            <button @click=${()=>this.copy(t)}>${this.copied?a("Kopiert"):a("Adresse kopieren")}</button>
            <a href=${this.path} target="_top">${a("Auf diesem Ger\xE4t \xF6ffnen")}</a>
          </span>
          <small>${a("Beim ersten Mal einmal bei Home Assistant anmelden. In Fully Kiosk die Adresse als Start-URL eintragen.")}</small>
        </div>
      </div>
      ${this.renderWarn()} ${this.many?this.renderCode():g}`}renderTv(){return p`<div class="txt">
        <b>${a("Fernseher mit Browser oder Fire TV")}</b>
        <span>${a("Diese kurze Adresse im Browser des Fernsehers \xF6ffnen und einmal bei Home Assistant anmelden:")}</span>
        <code class="url">${br(this.hass).base}/ambiframe-display</code>
      </div>
      ${this.renderWarn()} ${this.many?this.renderCode():g}
      <div class="txt box">
        <b>${a("Apple TV, Chromecast oder ohne Browser")}</b>
        <span>${a("Dann kommt das Bild als Videostream. Du schaltest ihn im Studio ein, unter Ger\xE4t \u2192 Videostream.")}</span>
      </div>`}renderCode(){return p`<form class="txt" @submit=${t=>this.assign(t)}>
      <label for="code">${a("Zeigt ein Ger\xE4t schon die Display-Auswahl mit einem Code? Hier eingeben:")}</label>
      <span class="row">
        <input id="code" name="code" inputmode="numeric" autocomplete="off" maxlength="4" pattern="\\d{4}" placeholder="1234" />
        <button type="submit">${a("Verbinden")}</button>
      </span>
      <small role="status">${this.pairMsg}</small>
    </form>`}renderIpad(){let t=this.ipad,i=this.ipadUrl(this.displayId),s=`Ambiframe ${this.name}`;return p`<div class="ipad txt ${this.kind?"":"box"}">
      <b>${a("iPad oder iPhone (Home-Assistant-App)")}</b>
      <span>${a("Ohne Fully: Ambiframe l\xE4uft als Karte auf einem eigenen Dashboard. Das legt Ambiframe hier f\xFCr dich an.")}</span>
      <ol>
        <li>
          ${t?.state==="exists"||t?.state==="created"?p`<span class="ok">${$("check","ic")}${t.state==="created"?a("Dashboard \u201E{name}\u201C angelegt.",{name:s}):a("Dashboard \u201E{name}\u201C ist schon da.",{name:s})}</span> <a href=${`/${i}`} target="_top">${a("\xD6ffnen")}</a>`:p`<button ?disabled=${t?.state==="busy"} @click=${()=>this.createIpad()}>${a("Dashboard f\xFCr dieses Display anlegen")}</button>
                ${t?.state==="error"?p`<small role="alert">${a("Das hat nicht geklappt: {error}",{error:t.msg??""})}</small>`:g}`}
        </li>
        <li>${a("Auf dem iPad die Home-Assistant-App \xF6ffnen, mit dem Benutzer des Ger\xE4ts anmelden.")}</li>
        <li>${a("Unten links auf den Namen tippen (Profil) \u2192 \u201EDashboard\u201C \u2192 \u201E{name}\u201C w\xE4hlen. Das gilt nur f\xFCr dieses Ger\xE4t.",{name:s})}</li>
      </ol>
      <slot name="ipad"></slot>
    </div>`}renderHelp(){return p`<details class="help" ?open=${this.late}>
      <summary>${this.late?a("Noch nichts angekommen? Das hilft meistens"):a("Es klappt nicht?")}</summary>
      <ul>
        <li>${a("Steht auf dem Ger\xE4t die Anmeldung? Einmal bei Home Assistant anmelden, am besten mit einem eigenen Benutzer ohne Adminrechte.")}</li>
        <li>${a("Seite nicht gefunden? Viele Android-Ger\xE4te kennen Adressen mit \u201E.local\u201C nicht. Nimm stattdessen die IP-Adresse von Home Assistant.")}</li>
        <li>${a("Ist das Ger\xE4t im selben WLAN wie Home Assistant, nicht im Gastnetz?")}</li>
      </ul>
    </details>`}};en.properties={hass:{attribute:!1},displayId:{attribute:!1},name:{attribute:!1},kind:{attribute:!1},many:{type:Boolean},live:{type:Boolean},status:{state:!0},late:{state:!0},pairMsg:{state:!0},copied:{state:!0},ipad:{state:!0}},en.styles=_`
    :host {
      --acc: var(--s-acc, var(--primary-color, #ee9a1f));
      --line: var(--divider-color, rgba(127, 127, 127, 0.25));
      --mute: var(--secondary-text-color, #9aa1ab);
      display: grid;
      gap: 18px;
      font-size: 15px;
      line-height: 1.45;
    }
    * {
      box-sizing: border-box;
    }
    .state {
      display: flex;
      align-items: center;
      gap: 14px;
      padding: 14px 16px;
      border: 1px solid var(--line);
      border-radius: 14px;
    }
    .state b,
    small {
      display: block;
    }
    small {
      color: var(--mute);
      font-size: 13px;
    }
    .state.on {
      border-color: var(--success-color, #43a047);
      background: color-mix(in srgb, var(--success-color, #43a047) 12%, transparent);
    }
    .mark {
      flex: none;
      display: grid;
      place-items: center;
      width: 28px;
      height: 28px;
      border-radius: 50%;
      border: 2px solid color-mix(in srgb, var(--acc) 30%, transparent);
      border-top-color: var(--acc);
      animation: turn 1.4s linear infinite;
    }
    .on .mark {
      border: 0;
      color: #fff;
      background: var(--success-color, #43a047);
      animation: none;
    }
    @keyframes turn {
      to {
        transform: rotate(1turn);
      }
    }
    @media (prefers-reduced-motion: reduce) {
      .mark {
        animation: none;
      }
    }
    svg {
      display: block;
    }
    .ic {
      width: 18px;
      height: 18px;
      flex: none;
      fill: none;
      stroke: currentColor;
      stroke-width: 1.8;
      stroke-linecap: round;
      stroke-linejoin: round;
    }
    .pair {
      display: flex;
      flex-wrap: wrap;
      gap: 18px;
    }
    .qr {
      flex: none;
      width: 168px;
      height: 168px;
      padding: 12px;
      background: #fff;
      border-radius: 12px;
    }
    .txt {
      display: grid;
      align-content: start;
      gap: 8px;
      min-width: 0;
    }
    .pair .txt {
      flex: 1 1 220px;
    }
    .box {
      padding-top: 16px;
      border-top: 1px solid var(--line);
    }
    .row {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      gap: 8px 16px;
    }
    code {
      overflow-wrap: anywhere;
      font-size: 14px;
      user-select: all;
    }
    a {
      color: var(--s-acc-ink, var(--acc));
    }
    .row a {
      display: inline-flex;
      align-items: center;
      min-height: 44px;
    }
    button,
    input {
      font: inherit;
      color: inherit;
      min-height: 44px;
      padding: 8px 14px;
      background: var(--primary-background-color, #0f1114);
      border: 1px solid var(--line);
      border-radius: 10px;
    }
    button {
      cursor: pointer;
    }
    button:disabled {
      opacity: 0.45;
      cursor: default;
    }
    input {
      width: 9ch;
      font-size: 16px;
      letter-spacing: 0.15em;
    }
    :is(button, input, a, summary):focus-visible {
      outline: 2px solid var(--s-acc-ink, var(--acc));
      outline-offset: 2px;
    }
    ol,
    ul {
      display: grid;
      gap: 10px;
      margin: 0;
      padding-left: 20px;
    }
    .ok {
      display: inline-flex;
      align-items: center;
      gap: 6px;
    }
    .warn {
      display: flex;
      gap: 10px;
      margin: 0;
      padding: 12px 14px;
      font-size: 14px;
      border-radius: 10px;
      background: color-mix(in srgb, var(--warning-color, #ffb74d) 14%, transparent);
    }
    .help {
      color: var(--mute);
      font-size: 14px;
    }
    summary {
      cursor: pointer;
      padding: 10px 0;
    }
  `;I("af-connect",en);var yr="#3f7d8c",Wm=[{h:345,s:.7,l:.5},{h:28,s:.75,l:.5},{h:265,s:.5,l:.5}],Hm=[{h:165,s:.45,l:.4},{h:200,s:.5,l:.5},{h:45,s:.6,l:.5}],at=(e,n,t,i)=>e==="tagesverlauf"?{tones:fa({h:io(new Date),s:.6,l:.5})}:e==="eigen"?{tones:fa(ga(i??yr)??ga(yr))}:{set:we[e??""]?.[oo(n,t)]},Id=e=>{let n=/^(.*?) \((.*)\)$/.exec(e);return n?[n[1],n[2]]:[e,""]},Hs=e=>e==="tagesverlauf"?a("Tagesverlauf"):e==="eigen"?a("Eigene Farbe"):we[e??""]?Id(a(we[e].name))[0]:a("Farben des Stils"),Ks=e=>{let{theme:n,mode:t,value:i,set:s,peek:r}=e;if(U.find(h=>h.id===n)?.still)return p`<p class="muted">${a("Dieser Stil bleibt schwarz-wei\xDF \u2013 Farben gelten, sobald du einen anderen w\xE4hlst.")}</p>`;let o=h=>({onEnter:()=>r?.(h),onLeave:()=>r?.()}),l=(h,u,m,b,f,w=g)=>{let{onEnter:y,onLeave:k}=o(f);return p`<button class="pal ${b?"on":""}" aria-pressed=${b?"true":"false"} title=${u} @mouseenter=${y} @mouseleave=${k} @focus=${y} @blur=${k} @click=${()=>(r?.(),s(f))}>
      <span class="pic">${di(n,t,m)}${w}</span><b>${h}</b><small>${u}</small>
    </button>`},d=h=>{let[u,m]=Id(a(we[h].name)),{light:b,dark:f}=we[h],w=p`<i class="dots">${[b.accent,f.accent,f.bg].map(y=>p`<i style="background:${y}"></i>`)}</i>`;return l(u,m,at(h,n,t),i.palette===h,{palette:h},w)},c=i.tone??yr;return p`<div class="group auto-colors">
      <span class="glabel">${a("Folgt von selbst")}</span>
      <div class="pals">
        ${l(a("Cover"),a("solange Musik l\xE4uft"),{tones:Wm},!!i.cover_colors,{cover_colors:!i.cover_colors},p`<i class="badge cover"></i>`)}
        ${l(a("Foto"),a("bis zum n\xE4chsten Foto"),{tones:Hm},!!i.photo_colors,{photo_colors:!i.photo_colors},p`<i class="badge photo"></i>`)}
        ${l(a("Tagesverlauf"),a("wandert mit der Uhrzeit"),at("tagesverlauf",n,t),i.palette==="tagesverlauf",{palette:i.palette==="tagesverlauf"?void 0:"tagesverlauf"},p`<i class="badge day"></i>`)}
      </div>
      <p class="muted small">${a("Der ganze Stil f\xE4rbt sich mit, auch sein Bild im Hintergrund. Vorrang hat das Cover, dann das Foto, dann die Palette.")}</p>
    </div>
    <div class="group palettes">
      <span class="glabel">${a("Palette")}</span>
      <div class="pals">
        ${l(a("Farben des Stils"),a("wie entworfen"),{},!i.palette,{palette:void 0})}
        ${l(a("Eigene Farbe"),a("f\xE4rbt den ganzen Stil"),at("eigen",n,t,c),i.palette==="eigen",{palette:"eigen",tone:c})}
      </div>
      ${i.palette==="eigen"?p`<label class="tone"><input type="color" aria-label=${a("Eigene Farbe")} .value=${c} @change=${h=>s({tone:h.target.value})} /><span>${a("Ton w\xE4hlen \u2013 Helligkeit und Kontrast passt der Stil an")}</span></label>`:g}
      ${to.map(([h,u])=>p`<span class="glabel">${a(h)}</span><div class="pals">${u.map(d)}</div>`)}
    </div>
    ${Ge(n)?p`<div class="group motif">
          <span class="glabel">${a("Bild im Hintergrund")}</span>
          <div class="chips">
            ${[[void 0,"in den gew\xE4hlten Farben"],["style","immer in den Farben des Stils"],["none","ohne Bild"]].map(([h,u])=>p`<button class="chip ${i.motif===h?"on":""}" aria-pressed=${i.motif===h?"true":"false"} @click=${()=>s({motif:h})}>${a(u)}</button>`)}
          </div>
        </div>`:g}`},Bs=_`
  .pals {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(118px, 1fr));
    gap: 8px;
  }
  .glabel {
    display: block;
    margin-bottom: 8px;
    font-size: 14px;
    font-weight: 500;
    opacity: 0.8;
  }
  .group + .group {
    margin-top: 18px;
  }
  .pals + p {
    margin-top: 10px;
  }
  .pals + .glabel {
    margin-top: 16px;
  }
  .pal {
    display: grid;
    align-content: start;
    padding: 0;
    overflow: hidden;
    text-align: left;
    border-radius: 10px;
  }
  .pal .pic {
    position: relative;
    display: block;
    min-width: 0;
  }
  .pal b,
  .pal small {
    padding: 0 10px;
    overflow: hidden;
    text-overflow: ellipsis;
  }
  .pal b {
    padding-top: 7px;
    font-size: 13px;
    font-weight: 500;
  }
  .pal small {
    padding-bottom: 8px;
    line-height: 1.3;
    font-size: 11.5px;
    opacity: 0.7;
  }
  .pal.on {
    border-color: var(--s-acc, var(--acc));
    box-shadow: 0 0 0 2px var(--s-acc, var(--acc));
  }
  .badge {
    position: absolute;
    right: 8px;
    bottom: 8px;
    width: 30px;
    height: 30px;
    border-radius: 5px;
    box-shadow: 0 2px 8px rgba(0, 0, 0, 0.35);
  }
  .dots {
    position: absolute;
    right: 7px;
    bottom: 7px;
    display: flex;
  }
  .dots i {
    width: 20px;
    height: 20px;
    margin-left: -6px;
    border: 2px solid #fff;
    border-radius: 50%;
    box-shadow: 0 1px 5px rgba(0, 0, 0, 0.3);
  }
  .badge.cover {
    background: radial-gradient(circle at 68% 34%, #f6a25c 0 24%, transparent 25%), linear-gradient(160deg, #c22d52, #5b2f86);
  }
  .badge.photo {
    width: 40px;
    border: 2px solid #fff;
    background: linear-gradient(168deg, transparent 52%, #2c6b58 53%), linear-gradient(192deg, transparent 44%, #4d8f7c 45%), linear-gradient(#a9d3e6, #f5e3b8);
  }
  .badge.day {
    border-radius: 50%;
    background: conic-gradient(#33489c, #7c5fc0, #f0935a, #f3cf62, #57b6d8, #f0a552, #c05aa6, #33489c);
  }
  .tone {
    display: flex;
    align-items: center;
    gap: 12px;
    margin: 12px 0 4px;
  }
  .tone input {
    flex: none;
    width: 52px;
    height: 36px;
    padding: 2px;
    cursor: pointer;
  }
`;var Gs=H`<rect x="4" y="4" width="112" height="68" rx="9" class="s"/>`,Km={view:H`${Gs}<rect x="16" y="16" width="40" height="44" rx="5" class="f"/><rect x="64" y="16" width="40" height="19" rx="5" class="f"/><rect x="64" y="41" width="40" height="19" rx="5" class="f"/><path d="M44 38s6-9 16-9 16 9 16 9-6 9-16 9-16-9-16-9Z" class="b"/><circle cx="60" cy="38" r="4" class="a"/>`,own:H`${Gs}<rect x="16" y="16" width="40" height="44" rx="5" class="f"/><rect x="64" y="16" width="40" height="19" rx="5" class="f"/><rect x="64" y="41" width="40" height="19" rx="5" class="f"/><rect x="73" y="19.500" width="22" height="12" rx="6" class="a"/><circle cx="89" cy="25.500" r="4" class="w"/>`,details:H`${Gs}<rect x="16" y="16" width="26" height="18" rx="4" class="f"/><rect x="34" y="22" width="70" height="42" rx="6" class="b"/><path d="m42 56 14-16 10 11 8-7 14 12" class="l"/><circle cx="88" cy="33" r="4" class="a"/>`,control:H`${Gs}<rect x="14" y="14" width="92" height="48" rx="6" class="b"/><rect x="22" y="22" width="76" height="7" rx="3.500" class="f"/><rect x="22" y="22" width="46" height="7" rx="3.500" class="a"/><circle cx="68" cy="25.500" r="6" class="k"/><rect x="22" y="40" width="22" height="13" rx="6.500" class="f"/><rect x="49" y="40" width="22" height="13" rx="6.500" class="f"/><rect x="76" y="40" width="22" height="13" rx="6.500" class="a"/>`},Vs=["touch","touch_idle","touch_ground","touch_order","voice.enabled","voice.pipeline","voice.speak","voice.button"],js=[{touch:"view",pic:"view",name:"Nur ansehen",text:"Nichts schaltet, nichts \xF6ffnet sich. Bl\xE4ttern und Hinweise wegtippen geht."},{touch:void 0,pic:"own",name:"Nur eigene Schalter",text:"Schalter, Timer und eigene Aktionen in Kacheln gehen. Daneben tippen \xF6ffnet das Dashboard."},{touch:"details",pic:"details",name:"Gro\xDF \xF6ffnen",text:"Dazu \xF6ffnen sich Kameras, Nachrichten, Videos und Musik bildschirmf\xFCllend."},{touch:"control",pic:"control",name:"Bedienen",text:"Dazu Licht, Rolll\xE4den, Heizung, Musik und Szenen je Raum. Die Seiten bleiben frei von Kn\xF6pfen."}],kr=e=>p`<svg viewBox="0 0 120 76" aria-hidden="true">${Km[e]}</svg>`,vr=_`
  .s {
    fill: none;
    stroke: var(--s-mute);
    stroke-width: 2;
  }
  .f {
    fill: color-mix(in srgb, var(--s-mute) 26%, transparent);
  }
  .b {
    fill: var(--s-card);
    stroke: var(--s-acc);
    stroke-width: 2;
  }
  .l {
    fill: none;
    stroke: var(--s-acc);
    stroke-width: 2;
    stroke-linejoin: round;
  }
  .a {
    fill: var(--s-acc);
  }
  .w {
    fill: var(--s-card);
  }
  .k {
    fill: var(--s-card);
    stroke: var(--s-acc);
    stroke-width: 2.5;
  }
`,Bm={light:"bulb",switch:"plug",fan:"fan",media_player:"music",cover:"shutter",climate:"thermo",vacuum:"robot"},Gm=Nn,tn=class extends z{constructor(){super(...arguments);this.highlight="";this.roomless=new Map}lacksRooms(t){return this.roomless.has(t)||(this.roomless.set(t,!1),Do(this.hass,t).then(i=>(this.roomless.set(t,i?.length===0),this.requestUpdate()))),this.roomless.get(t)}updated(t){t.has("highlight")&&this.highlight==="touch"&&this.scrollIntoView?.({block:"center"})}symbol(t){if(!["scene","script"].includes(dt(t)))return $(Bm[dt(t)]??"plus");let i=this.hass?.states[t]?.attributes.icon;return i?C(i):$(To(ye(this.hass,t)))}change(t,i=this.display?.id){this.mutate(s=>{let r=s.displays.find(o=>o.id===i);r&&t(r,s)})}pick(t,i){let s=i.name.trim().toLowerCase(),r=t==="control"&&!i.room?xe(this.hass).find(o=>o.name.toLowerCase()===s)?.id:void 0;this.change((o,l)=>{t?o.touch=t:delete o.touch,r&&this.setOwn(o,l,r)},i.id)}setOwn(t,i,s){t.room=s,i.rooms?.some(r=>r.id===s)||(i.rooms=[...i.rooms??[],Ot(this.hass,s)])}own(t){this.open=void 0,this.change((i,s)=>i.room===t?delete i.room:this.setOwn(i,s,t))}toggleRoom(t,i){this.mutate(s=>{if(s.rooms=(s.rooms??[]).filter(r=>r.id!==t),i)s.rooms.push(Ot(this.hass,t));else for(let r of s.displays)r.room===t&&delete r.room})}setDevice(t,i,s){this.mutate(r=>{let o=r.rooms?.find(d=>d.id===t);if(!o)return;o.entities=o.entities.filter(d=>d!==i);let l=(o.skip??[]).filter(d=>d!==i);(s?o.entities:l).push(i),l.length?o.skip=l:delete o.skip})}replace(t,i,s){this.mutate(r=>{let o=r.rooms?.find(l=>l.id===t);o&&(o.entities=o.entities.map(l=>l===i?s:l))})}renderDevices(t){let i=Mn(this.hass,t.id),s=new Set([...t.entities,...t.skip??[]]),r=[...new Set([...t.entities,...t.skip??[],...i])],o=d=>Gm.indexOf(dt(d));r.sort((d,c)=>o(d)-o(c)||ye(this.hass,d).localeCompare(ye(this.hass,c)));let l=[{key:"add",label:"Ger\xE4t erg\xE4nzen",type:"entity",domains:Nn,help:"Zum Beispiel Szenen ohne Bereich oder die Leuchte nebenan."}];return p`<div class="devices">
      <div class="chips">
        ${r.map(d=>{let c=t.entities.includes(d),h=!this.hass?.states[d];return p`<button class="dev ${c?"on":""} ${h?"gone":""}" aria-pressed=${c?"true":"false"} title=${d} @click=${()=>this.setDevice(t.id,d,!c)}>
            ${c?$("check"):g}${this.symbol(d)}<span>${ye(this.hass,d)}</span>${h?p`<em>${a("fehlt")}</em>`:s.has(d)?g:p`<em>${a("neu")}</em>`}
          </button>`})}
      </div>
      ${t.entities.filter(d=>this.hass&&!this.hass.states[d]).map(d=>{let c=zo(this.hass,t,d);return p`<p class="hint lost" role="status">${$("warning","ic")}<span>${a("{id} gibt es in Home Assistant nicht mehr.",{id:d})}</span>
            ${c?p`<button class="dev on" @click=${()=>this.replace(t.id,d,c)}>${a("Durch \u201E{name}\u201C ersetzen",{name:ye(this.hass,c)})}</button>`:g}
            <button class="dev" @click=${()=>this.mutate(h=>{let u=h.rooms?.find(m=>m.id===t.id);u&&(u.entities=u.entities.filter(m=>m!==d))})}>${a("Entfernen")}</button></p>`})}
      ${t.entities.filter(d=>dt(d)==="vacuum"&&this.hass?.states[d]&&this.lacksRooms(d)).map(d=>p`<p class="hint">${a("{name} kann einzelne R\xE4ume saugen. Ordne daf\xFCr in Home Assistant einmal seine Zimmer den Bereichen zu: Sauger \xF6ffnen, dann aufs Zahnrad. Danach steht am Display die Taste \u201ER\xE4ume\u201C.",{name:ye(this.hass,d)})}</p>`)}
      ${i.some(d=>/^(switch|media_player)\./.test(d)&&!s.has(d))?p`<p class="hint">${a("Steckdosen und Player sind anfangs aus: Hinter einer Steckdose kann auch die K\xFChltruhe h\xE4ngen.")}</p>`:g}
      <af-form
        .hass=${this.hass}
        .fields=${l}
        .value=${{}}
        @value-changed=${d=>{d.stopPropagation();let c=d.detail?.value?.add;c&&this.hass?.states[c]&&Nn.includes(dt(c))&&this.setDevice(t.id,c,!0)}}
      ></af-form>
    </div>`}renderVoice(t){let i=t.filter(s=>s.touch==="control"&&s.profile!=="tv");return i.length?p`<h3>${a("Sprechen")}</h3>
      <div class="chips voice">
        ${i.map(s=>{let r=!!s.voice?.enabled;return p`<button class="dev ${r?"on":""}" aria-pressed=${r?"true":"false"} @click=${()=>this.change(o=>{let{enabled:l,...d}=o.voice??{};r?Object.keys(d).length?o.voice=d:delete o.voice:o.voice={...d,enabled:!0}},s.id)}>${r?$("check"):g}${$("mic")}<span>${s.name}</span></button>`})}
      </div>
      <p class="hint">${a("Ein Mikrofon am Rand des Displays, hier f\xFCr jedes ein- und ausschaltbar. Assistent und Vorlesen stehen weiter unten.")}</p>`:g}renderAll(){let t=this.config.displays.filter(r=>!r.stream?.enabled),i=new Set(t.map(r=>r.control?.dashboard??"")),s=se(this.config).filter(r=>r.key==="control.dashboard"&&r.type==="select").map(r=>({...r,when:void 0}));return p`<h3>${a("Was darf man hier?")}</h3>
      <div class="rooms">
        ${t.map(r=>p`<label class="room level"><b>${r.name}</b>
            <select @change=${o=>this.pick(o.target.value||void 0,r)}>
              ${js.map(o=>p`<option value=${o.touch??""} ?selected=${r.touch===o.touch}>${a(o.name)}</option>`)}
            </select></label>`)}
      </div>
      ${this.renderDevicesOfRooms()}
      <h3>${a("Welches Dashboard \xF6ffnet sich?")}</h3>
      ${i.size>1?p`<p class="hint">${a("Zurzeit je Display verschieden. Eine Auswahl hier gilt f\xFCr alle.")}</p>`:g}
      <af-form
        .hass=${this.hass}
        .fields=${s}
        .value=${{control:{dashboard:i.size===1&&[...i][0]||void 0}}}
        @value-changed=${r=>{r.stopPropagation();let o=r.detail?.value?.control?.dashboard;this.mutate(l=>{for(let d of l.displays){if(d.stream?.enabled)continue;let c={...d.control};o?c.dashboard=o:delete c.dashboard,d.control=c}})}}
      ></af-form>
      ${this.renderVoice(t)}
      <h3>${a("Seiten per Sprache")}</h3>
      <af-form
        .hass=${this.hass}
        .fields=${ni}
        .value=${this.config}
        .highlight=${this.highlight}
        @value-changed=${r=>{r.stopPropagation();let o=r.detail?.value?.voice_pages;this.mutate(l=>{o?l.voice_pages=!0:delete l.voice_pages})}}
      ></af-form>
      ${this.config.voice_pages?this.renderSayings():g}`}renderSayings(){let t=this.config.pages.filter(s=>s.palette!=="night"&&s.background?.type!=="photo").slice(0,3),i=this.config.displays[0]?.name;return!t.length||!i?g:p`<p class="hint">
      ${a("Das kannst du sagen:")}
      ${t.map((s,r)=>p`<br />${r===1?a("\u201EZeig mir {page} auf {display}\u201C",{page:s.name,display:i}):a("\u201EZeig mir {page}\u201C",{page:s.name})}`)}
      <br />${a("Weitere Namen gibst du einer Seite in ihren Einstellungen unter \u201EH\xF6rt auch auf\u201C. Nach dem Speichern gilt es sofort.")}
    </p>`}renderRooms(t){let i=xe(this.hass);return p`${i.length?p`<h3>${a("In welchem Raum h\xE4ngt es?")}</h3>
            <p class="hint">${a("Dieser Raum \xF6ffnet sich, wenn man auf eine freie Stelle tippt. Die anderen sind \xFCber den Raumnamen oder langes Dr\xFCcken erreichbar.")}</p>
            <div class="chips" role="group" aria-label=${a("In welchem Raum h\xE4ngt es?")}>
              ${i.map(s=>p`<button class="dev ${t.room===s.id?"on":""}" aria-pressed=${t.room===s.id?"true":"false"} @click=${()=>this.own(s.id)}>${s.name}</button>`)}
            </div>`:g}
      ${this.toAll?p`<div class="chips"><button class="dev on toall" @click=${this.toAll}>${$("bulb")}<span>${a("R\xE4ume und Ger\xE4te zum Bedienen")}</span>${$("forward")}</button></div>`:this.renderDevicesOfRooms(t)}`}renderDevicesOfRooms(t){let i=xe(this.hass),s=this.config.rooms??[],r=[...i,...s.filter(l=>!i.some(d=>d.id===l.id)).map(l=>({id:l.id,name:Pn(this.hass,l)}))];if(!r.length)return p`<p class="hint">${a("In Home Assistant ist noch kein Bereich mit Licht, Rolll\xE4den, Heizung oder Szenen angelegt. Lege dort Bereiche an und ordne die Ger\xE4te zu \u2013 dann erscheinen sie hier.")}</p>`;r.sort((l,d)=>+(d.id===t?.room)-+(l.id===t?.room));let o=Object.keys(this.hass?.states??{}).filter(l=>["light","cover","climate","scene"].includes(dt(l))&&!Ao(this.hass,l)&&!this.hass.entities?.[l]?.entity_category).length;return p`<h3>${a(t?"Was l\xE4sst sich dort bedienen?":"R\xE4ume und Ger\xE4te zum Bedienen")}</h3>
      <p class="hint">${a("Gilt f\xFCr alle Displays. Nur Angehaktes l\xE4sst sich schalten \u2013 neue Ger\xE4te kommen nie von allein dazu.")}</p>
      <div class="rooms">
        ${r.map(l=>{let d=s.find(u=>u.id===l.id),c=(this.open??t?.room)===l.id&&!!d,h=d?Mn(this.hass,l.id).filter(u=>!d.entities.includes(u)&&!d.skip?.includes(u)).length:0;return p`<div class="room ${d?"on":""}">
            <div class="rh">
              <button class="name" ?disabled=${!d} aria-expanded=${c?"true":"false"} @click=${()=>this.open=c?"":l.id}>
                <span class="chev ${c?"up":""}">${d?$("forward"):g}</span>
                <span><b>${l.name}</b><small>${d?ki(this.hass,d.entities)||a("nichts ausgew\xE4hlt"):ki(this.hass,Mn(this.hass,l.id))}</small></span>
                ${h?p`<em>${a("{n} neu",{n:h})}</em>`:g}
              </button>
              <label class="switch"><input type="checkbox" aria-label=${l.name} .checked=${!!d} @change=${u=>this.toggleRoom(l.id,u.target.checked)} /><span></span></label>
            </div>
            ${c?this.renderDevices(d):g}
          </div>`})}
      </div>
      ${o?p`<p class="hint">${a("{n} Ger\xE4te haben in Home Assistant noch keinen Bereich. Dort zuordnen \u2013 oder oben bei \u201EGer\xE4t erg\xE4nzen\u201C ausw\xE4hlen.",{n:o})}</p>`:g}`}render(){let t=this.display;if(!t)return this.renderAll();let i=se(this.config).filter(s=>s.key!=="touch"&&Vs.includes(s.key));return p`<div class="cards" role="radiogroup" aria-label=${a("Was darf man hier?")}>
        ${js.map(s=>p`<button class="card ${t.touch===s.touch?"on":""}" role="radio" aria-checked=${t.touch===s.touch?"true":"false"} @click=${()=>this.pick(s.touch,t)}>
            ${kr(s.pic)}<b>${a(s.name)}</b><small>${a(s.text)}</small>
          </button>`)}
      </div>
      <p class="hint">${a("Sch\xFCtzt vor versehentlichem Bedienen, ersetzt aber keine Benutzerrechte in Home Assistant.")}</p>
      ${t.touch==="control"?this.renderRooms(t):g}
      ${t.touch==="details"||t.touch==="control"?p`<af-form
            .hass=${this.hass}
            .fields=${i}
            .value=${t}
            .highlight=${this.highlight}
            @value-changed=${s=>{s.stopPropagation();let{touch_idle:r,touch_ground:o,touch_order:l,voice:d}=s.detail.value;this.change(c=>{Object.assign(c,{touch_idle:r,touch_ground:o,touch_order:l,voice:d}),r===void 0&&delete c.touch_idle,o===void 0&&delete c.touch_ground,l===void 0&&delete c.touch_order,d===void 0&&delete c.voice})}}
          ></af-form>`:g}
      ${t.touch==="control"&&t.voice?.enabled?p`<p class="hint">${a("Beim Sprechen gilt die PIN nicht. Was der Sprachassistent schalten darf, legst du in Home Assistant unter Einstellungen \u2192 Sprachassistenten fest. Garagentore sind dort meist von selbst freigegeben: Nimm sie heraus, wenn sie nur mit PIN aufgehen sollen.")}</p>
            ${this.config.voice_pages?g:p`<p class="hint">${a("Zum Beispiel \u201EZeig mir das Wetter\u201C: Seiten per Sprache \xF6ffnen schaltest du unter Alle Displays \u2192 Bedienung ein.")}</p>`}`:g}`}};tn.properties={hass:{attribute:!1},config:{attribute:!1},display:{attribute:!1},mutate:{attribute:!1},toAll:{attribute:!1},highlight:{},open:{state:!0}},tn.styles=[vr,_`
    :host {
      display: grid;
      gap: 12px;
    }
    h3 {
      margin: 12px 0 0;
      font-size: 15px;
      font-weight: 600;
    }
    .hint {
      margin: 0;
      font-size: 13px;
      line-height: 1.45;
      color: var(--s-mute);
    }
    button {
      font: inherit;
      color: inherit;
      cursor: pointer;
      border: 1px solid var(--s-line);
      background: var(--s-card);
    }
    button:focus-visible {
      outline: 2px solid var(--s-acc);
      outline-offset: 2px;
    }
    .cards {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(clamp(140px, 45%, 240px), 1fr));
      gap: 10px;
    }
    .card {
      display: grid;
      align-content: start;
      gap: 6px;
      padding: 14px;
      border-radius: 14px;
      text-align: left;
    }
    .card.on {
      border-color: var(--s-acc);
      background: color-mix(in srgb, var(--s-acc) 12%, var(--s-card));
    }
    .card svg {
      width: 100%;
      max-width: 150px;
      margin-bottom: 4px;
    }
    .card b {
      font-size: 15px;
    }
    small {
      color: var(--s-mute);
      font-size: 12.5px;
      line-height: 1.4;
    }
    .chips {
      display: flex;
      flex-wrap: wrap;
      gap: 8px;
    }
    .dev {
      display: inline-flex;
      align-items: center;
      gap: 8px;
      min-height: 40px;
      padding: 0 14px;
      border-radius: 20px;
      font-size: 14px;
      color: var(--s-mute);
    }
    .dev.on {
      color: inherit;
      border-color: var(--s-acc);
      background: color-mix(in srgb, var(--s-acc) 14%, var(--s-card));
    }
    .lost {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      gap: 8px 12px;
    }
    .lost .dev.on {
      color: var(--s-ink);
    }
    .dev.gone span {
      text-decoration: line-through;
    }
    svg.ic,
    .dev > svg,
    .chev svg {
      width: 17px;
      height: 17px;
      flex: none;
    }
    em {
      white-space: nowrap;
      padding: 2px 8px;
      border-radius: 9px;
      font-size: 12px;
      font-style: normal;
      font-weight: 600;
      color: var(--s-acc-ink, var(--s-acc));
      background: color-mix(in srgb, var(--s-acc) 20%, transparent);
    }
    .rooms {
      border: 1px solid var(--s-line);
      border-radius: 14px;
      overflow: hidden;
    }
    .room + .room {
      border-top: 1px solid var(--s-line);
    }
    .level {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 12px;
      min-height: 56px;
      padding: 6px 14px;
    }
    .level select {
      min-height: 44px;
      max-width: 60%;
      padding: 0 12px;
      border: 1px solid var(--s-line);
      border-radius: 10px;
      font: inherit;
      color: inherit;
      background: var(--s-card);
    }
    .rh {
      display: flex;
      align-items: center;
      gap: 12px;
      padding-right: 14px;
    }
    .name {
      flex: 1;
      min-width: 0;
      display: flex;
      align-items: center;
      gap: 10px;
      min-height: 56px;
      padding: 8px 14px;
      border: 0;
      background: none;
      text-align: left;
    }
    .name:disabled {
      cursor: default;
      opacity: 0.65;
    }
    .name > span:nth-child(2) {
      display: grid;
      gap: 1px;
    }
    .name b {
      font-size: 14.5px;
      font-weight: 600;
    }
    .chev {
      width: 17px;
      transform: rotate(90deg);
      transition: transform 0.2s;
      color: var(--s-mute);
    }
    .chev.up {
      transform: rotate(-90deg);
    }
    .devices {
      display: grid;
      gap: 12px;
      padding: 4px 14px 16px 41px;
    }
    .switch {
      position: relative;
      flex: none;
      width: 46px;
      height: 44px;
      display: grid;
      align-items: center;
      cursor: pointer;
    }
    .switch input {
      position: absolute;
      inset: 0;
      margin: 0;
      opacity: 0;
      cursor: pointer;
    }
    .switch span {
      height: 26px;
      border-radius: 13px;
      background: color-mix(in srgb, var(--s-mute) 40%, transparent);
      transition: background 0.2s;
    }
    .switch span::after {
      content: "";
      display: block;
      width: 20px;
      height: 20px;
      margin: 3px;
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
    .switch input:focus-visible + span {
      outline: 2px solid var(--s-acc);
      outline-offset: 2px;
    }
    @media (max-width: 560px) {
      .cards {
        grid-template-columns: 1fr 1fr;
      }
      .devices {
        padding-left: 14px;
      }
    }
    @media (prefers-reduced-motion: reduce) {
      * {
        transition: none !important;
      }
    }
  `];customElements.get("af-touch-editor")||customElements.define("af-touch-editor",tn);var wr=e=>`ambiframe-setup-${e}`,Cd="ambiframe-first-steps",xr=e=>{try{return localStorage.getItem(e)}catch{return null}},Us=(e,n)=>{try{n===null?localStorage.removeItem(e):localStorage.setItem(e,n)}catch{}},nn=e=>{try{let n=JSON.parse(xr(wr(e))??"null");return n?.v===1&&n.answers&&typeof n.answers=="object"?n:void 0}catch{return}},Od=(e,n,t)=>Us(wr(e),JSON.stringify({v:1,step:n,answers:t})),sn=e=>Us(wr(e),null),Fd="ambiframe-setup-paused",Nd=()=>xr(Fd)==="1",Zs=e=>Us(Fd,e?"1":null),Md=()=>xr(Cd)==="1",$r=e=>Us(Cd,e?"1":null);var jm=["welcome","place","style","review","connect"],Vm=["place","style","review","connect"],Pd={kitchen:"signature",hallway:"klartext",bedroom:"ruhig",tv:"editorial"},Sr="device room other profileId name named pages extras language theme themePicked colors backdrop backdropStrength distance source doorbell motion appliances moments control dashboard presence lux touch area voice ticker".split(" "),Um=e=>structuredClone(e),pi=(e,n)=>Object.keys(e?.states??{}).filter(t=>t.startsWith(`${n}.`)),Hd=e=>{let n=e.slice(e.indexOf(".")+1).replace(/_/g," ").trim();return n?n[0].toUpperCase()+n.slice(1):e},Rd=e=>{let n=e.design.ambient?.type;return n==="scene"||Fe(n)?n:""},Dt=(e,n)=>String(e?.states[n]?.attributes.friendly_name||Hd(n)),zt=(e,n,t)=>t.test(Hd(n))||t.test(Dt(e,n)),Wd=/klingel|doorbell|besucher|visitor|\bding\b|\bring\b|\bbell\b/i,qs=/t[üu]r|door|front|eingang|haus|entrance/i,an=class extends z{constructor(){super(...arguments);this.mode="first";this.unsaved=!1;this.step="welcome";this.sub="";this.saving=!1;this.failed="";this.resumed=!1;this.linked=!1;this.device="tablet";this.named=!1;this.other=!1;this.profileId="kitchen";this.name="";this.pages=new Set;this.extras=new Set;this.language="auto";this.theme="ruhig";this.themePicked=!1;this.colors={};this.backdrop="";this.backdropStrength=1;this.distance="normal";this.source="none";this.doorbell={on:!1,entity:"",camera:"",sound:"klangschale"};this.motion={on:!1,entity:"",camera:"",sound:"hinweis"};this.appliances=new Set;this.ticker="off";this.photos={folder:"",icloud:"",google:"",placeholder:"samples"};this.control="embedded";this.dashboard="/";this.presence="";this.lux="";this.room="";this.touch="details";this.area="";this.voice=!1;this.peek="";this.moments=new Set;this.prepared=!1}get steps(){return this.mode==="first"?jm:Vm}get profile(){return Be.find(t=>t.id===this.profileId)??Be[0]}willUpdate(){if(this.prepared||!this.config)return;this.prepared=!0;let t=this.config;this.step=this.steps[0],this.language=t.design.language??"auto",this.theme=t.design.theme,this.backdrop=Rd(t),this.backdropStrength=t.design.ambient?.strength??1,this.photos={folder:t.photos.folder??"",icloud:t.photos.icloud??"",google:t.photos.google??"",placeholder:Fn(t.photos)},this.ticker=t.design.news_band?.enabled?t.design.news_band.flow==="fade"?"fade":"scroll":"off",this.source=ri(t)?t.photos.folder?"folder":t.photos.icloud?"icloud":t.photos.google?"google":"samples":"none",this.dashboard=t.displays[0]?.control?.dashboard??"/",this.other=!Zi(this.hass).length,this.pickProfile("kitchen"),this.other&&this.suggestName(),this.detectEvents(),this.resume()}get self(){return this}resume(){let t=nn(this.mode),i=t&&this.steps.find(d=>d===t.step&&d!=="connect");if(!t||!i)return;for(let d of Sr){let c=t.answers[d];c!==void 0&&(this.self[d]=this.self[d]instanceof Set?new Set(c):c)}this.touch=t.answers.touch;let s=d=>this.hass?.states[d]?d:"",r=Zi(this.hass);this.room&&!r.includes(this.room)&&(this.room=""),this.area&&!xe(this.hass).some(d=>d.id===this.area)&&(this.area=""),this.presence=s(this.presence),this.lux=s(this.lux);for(let d of["doorbell","motion"]){let c=s(this[d].entity);this[d]={...this[d],entity:c,camera:s(this[d].camera),on:this[d].on&&!!c}}let o=(d,c)=>new Set([...d].filter(c));this.pages=o(this.pages,d=>this.config.pages.some(c=>c.id===d)),this.extras=o(this.extras,d=>this.offers().some(c=>c.id===d)),this.appliances=o(this.appliances,d=>!!s(d));let l=Ns(this.hass,this.config.events);this.moments=o(this.moments,d=>l.some(c=>c.id===d)),this.step=i==="welcome"||this.placed?i:"place",this.resumed=!0}remember(){!this.prepared||this.saved||this.saving||this.step===this.steps[0]&&!this.room&&!this.resumed||Od(this.mode,this.step,Object.fromEntries(Sr.map(t=>[t,this.self[t]instanceof Set?[...this.self[t]]:this.self[t]])))}restart(){sn(this.mode);let t=new this.constructor;for(let i of Sr)this.self[i]=t.self[i];this.resumed=!1,this.sub="",this.prepared=!1,this.requestUpdate()}doorbellCandidates(){let t=this.hass;return[...pi(t,"binary_sensor"),...pi(t,"event")].filter(i=>zt(t,i,Wd)||t?.states[i]?.attributes.device_class==="doorbell")}motionCandidates(){let t=this.hass,i=pi(t,"binary_sensor").filter(s=>["motion","occupancy","presence"].includes(t?.states[s]?.attributes.device_class)||zt(t,s,/bewegung|motion/i));return[...i.filter(s=>zt(t,s,qs)),...i.filter(s=>!zt(t,s,qs))]}detectEvents(){let t=this.config?.events??[],i=new Set(t.flatMap(u=>[u.entity,...u.entities??[]])),s=pi(this.hass,"camera"),r=s.find(u=>zt(this.hass,u,qs))??s[0]??"",o=t.find(u=>u.kind==="alarm"&&u.entity&&zt(this.hass,u.entity,Wd)),l=t.find(u=>u.kind==="live"),d=u=>u.find(m=>pe(this.hass,m))??"",c=o?.entity??d(this.doorbellCandidates()),h=l?.entity??d(this.motionCandidates());this.doorbell={...this.doorbell,on:!!c&&!o,entity:c,camera:o?.camera??r},this.motion={...this.motion,on:!!h&&!l&&!!r&&zt(this.hass,h,qs),entity:h,camera:l?.camera??r},this.appliances=new Set(Is(this.hass).filter(u=>!i.has(u)&&pe(this.hass,u))),this.moments=new Set(Ns(this.hass,t).map(u=>u.id).filter(u=>gd.has(u)))}get placed(){return!!this.room||this.other&&!!this.name.trim()}pickRoom(t){this.room=t,this.other=!t;let i=hr(t);this.presence=this.lux="",this.area=xe(this.hass).find(s=>s.name===t)?.id??"",this.pickProfile(this.device==="tv"?"tv":i.profile??"kitchen"),this.named=!1,this.suggestName()}pickDevice(t){if(t===this.device)return;let i=t==="tv"||this.device==="tv";this.device=t,i&&this.pickProfile(t==="tv"?"tv":hr(this.room).profile??"kitchen"),t!=="tablet"&&this.control==="screensaver"&&(this.control="embedded"),this.suggestName()}suggestName(){this.named||(this.name=this.freeName(this.room||a(this.profile.name)))}freeName(t){let i=new Set(this.mode==="first"?[]:this.config.displays.map(o=>o.name)),s=2,r=t;for(;i.has(r);)r=`${t} ${s++}`;return r}pickProfile(t){this.profileId=t;let i=this.profile;this.pages=new Set(Ui(i,this.config?.pages??[],this.source!=="none").map(r=>r.page)),this.distance=i.display.text_size??"normal",this.touch=i.display.touch,!this.themePicked&&this.mode==="first"&&(this.theme=Pd[t]??this.theme);let s=i.display.control;this.control=s?.enabled===!1?"off":s?.mode??"embedded",this.extras=new Set(this.offers().filter(r=>r.kind&&i.pages.includes(r.kind)).map(r=>r.id))}offers(){return pd(this.hass,this.config?.pages??[])}build(){let t=Um(this.config);if(this.mode==="first"){t.design.theme=this.theme,Object.assign(t.design,this.colors),this.language==="auto"?delete t.design.language:t.design.language=this.language,this.ticker!=="off"?t.design.news_band={...t.design.news_band,enabled:!0,flow:this.ticker==="fade"?"fade":void 0}:t.design.news_band?.enabled&&(t.design.news_band={...t.design.news_band,enabled:!1}),t.photos={...t.photos,placeholder:this.photos.placeholder};let f=this.source;if(f!=="samples"&&f!=="none"){let w=this.photos[f].trim();w||f==="folder"?t.photos[f]=w:delete t.photos[f]}this.addEvents(t)}let i=[],s=qi(this.hass,this.room);for(let f of this.extras){let w=St.find(k=>k.id===f);if(!w)continue;let y=G(f,t.pages.map(k=>k.id));t.pages.push({id:y,name:a(w.name),...w.build(s)}),i.push(y)}let r=this.profile,o=this.name.trim()||a(r.name),l=this.mode==="first"?t.displays[0]:void 0,d=l?l.id:G(Ae(o)||"display",["ambiframe",...t.displays.map(f=>f.id)]),c=rd(r,t,d,o,t.pages.some(f=>ze.photo(f)&&this.pages.has(f.id))),h=c.playlist.map(f=>f.page).filter(f=>this.pages.has(f)),u=t.pages.map(f=>f.id).filter(f=>this.pages.has(f)&&!h.includes(f)),m=[...h,...u,...i];c.playlist=(m.length?m:[t.pages[0].id]).map(f=>({page:f})),c.control=this.control==="off"?{enabled:!1,dashboard:this.dashboard,idle:60}:{...c.control,enabled:!0,mode:this.control,dashboard:this.dashboard};let b=this.fullyButton();if(b&&(c.watchdog={button:b,after:120}),this.distance==="normal"?delete c.text_size:c.text_size=this.distance,this.presence&&(c.presence={entities:[this.presence],idle:"dim"}),this.lux&&(c.brightness={entity:this.lux}),!l&&this.themePicked&&this.theme!==t.design.theme&&(c.theme=this.theme),!l&&Object.keys(this.colors).length&&(c.design={...c.design,...this.colors}),this.backdrop!==Rd(t)||this.backdrop&&this.backdropStrength!==(t.design.ambient?.strength??1)){let f={...t.design.ambient,type:this.backdrop||"signature",...this.backdrop?{strength:this.backdropStrength}:{}};l?t.design.ambient=f:c.design={...c.design,ambient:f}}return l?t.displays[0]={...l,...c,night:c.night.page?c.night:l.night}:t.displays.push(c),this.control!=="off"&&this.applyTouch(t,t.displays.find(f=>f.id===d)),t.setup_complete=!0,{config:t,displayId:d}}applyTouch(t,i){if(this.touch?i.touch=this.touch:delete i.touch,this.touch==="control"&&this.voice&&(i.voice={enabled:!0},t.voice_pages=!0),this.touch!=="control"||!this.area)return void delete i.room;i.room=this.area,t.rooms?.some(s=>s.id===this.area)||(t.rooms=[...t.rooms??[],Ot(this.hass,this.area)])}addEvents(t){let i=()=>t.events.map(l=>l.id),s=(l,d)=>{let c=nd.find(h=>h.id===l);t.events.push({...c.build(this.hass,t),...d,id:G(l,i())})},r=this.doorbell;if(r.on&&r.entity){let l=r.entity.startsWith("event.");s("klingel",{entity:r.entity,to:l?"*":"on",camera:r.camera||void 0,sound:r.sound||void 0,volume:80})}let o=this.motion;o.on&&o.entity&&s("bewegung",{entity:o.entity,camera:o.camera||void 0,sound:o.sound||void 0,volume:30,quiet:{after:"22:00",before:"07:00"},quiet_action:"mute"});for(let l of li)this.moments.has(l.id)&&t.events.push(Fs(this.hass,l,G(l.id,i())));for(let l of this.appliances)s("geraet",{name:Dt(this.hass,l),entity:l,...At(this.hass,l),...Yi(this.hass,l),sound:"glas",volume:50,quiet:{after:"22:00",before:"07:00"},quiet_action:"mute"})}fullyButton(){if(this.control==="off"||this.device!=="tablet")return;let t=new Set((this.config?.displays??[]).slice(this.mode==="first"?1:0).map(s=>s.watchdog?.button)),i=pi(this.hass,"button").filter(s=>/start_?url/i.test(s)&&!t.has(s));return i.length===1?i[0]:void 0}go(t,i=""){this.peek="",this.failed="",this.step=t,this.sub=i,this.updateComplete.then(()=>{this.renderRoot.querySelector("main")?.scrollTo?.(0,0),this.renderRoot.querySelector("h2")?.focus()})}get index(){return this.steps.indexOf(this.step)}back(){if(!this.saving){if(this.saved)return this.finish();if(this.sub){let t=this.sub;return this.go("review"),void this.updateComplete.then(()=>this.renderRoot.querySelector(`[data-part="${t}"]`)?.focus())}this.index>0?this.go(this.steps[this.index-1]):this.close()}}get dialog(){return this.renderRoot.querySelector("dialog")}updated(){this.dialog&&!this.dialog.open&&this.dialog.showModal?.(),this.remember()}onCancel(t){t.preventDefault(),this.back()}async store(){if(this.saving)return;let t=this.build();this.saving=!0,this.failed="";let i=await this.save?.(t.config)??"";if(this.saving=!1,i)return void(this.failed=i);this.saved=t,sn(this.mode),this.go("connect")}finish(){this.dispatchEvent(new CustomEvent("wizard-done",{detail:{displayId:this.saved.displayId,linked:this.linked},bubbles:!0,composed:!0}))}close(){if(!this.saving){if(this.saved)return this.finish();this.dispatchEvent(new CustomEvent("wizard-close",{bubbles:!0,composed:!0}))}}stepName(t){return{welcome:a("Willkommen"),place:a("Ort"),style:a("Stil"),review:a("\xDCberblick"),connect:a("Verbinden")}[t]}render(){if(!this.config)return g;let{steps:t,step:i}=this;return p`<dialog class=${i} aria-labelledby="titel" @cancel=${s=>this.onCancel(s)} @close=${()=>this.isConnected&&this.dialog?.showModal?.()}>
      <header>
        <b id="titel">${In(22)}${this.mode==="first"?a("Ambiframe einrichten"):a("Neues Display")}</b>
        <span class="where" aria-live="polite">${a("Schritt {n} von {all}: {name}",{n:this.index+1,all:t.length,name:this.stepName(i)})}</span>
        <button class="icon" aria-label=${a("Schlie\xDFen")} title=${this.saved?a("Schlie\xDFen"):a("Schlie\xDFen \u2013 deine Antworten bleiben gemerkt")} @click=${()=>this.close()}>${$("close","ic")}</button>
        <i class="bar" style="width:${(this.index+1)/t.length*100}%"></i>
      </header>
      <main>
        <div class="split">
          <div class="look">${this.renderLook()}</div>
          <div class="ask">
            ${this.resumed&&!this.sub&&i!=="connect"?p`<p class="resumed">${a("Du machst weiter, wo du aufgeh\xF6rt hast.")} <button class="link" @click=${()=>this.restart()}>${a("Von vorn beginnen")}</button></p>`:g}
            ${this.renderStep()}
          </div>
        </div>
      </main>
      ${this.renderFooter()}
    </dialog>`}renderFooter(){let{step:t}=this;return t==="connect"?p`<footer><span class="grow"></span><button class=${this.linked?"primary":""} @click=${()=>this.finish()}>${this.linked?a("Fertig"):a("Sp\xE4ter verbinden")}</button></footer>`:this.sub?p`<footer><span class="grow"></span><button class="primary" @click=${()=>this.back()}>${a("\xDCbernehmen")}</button></footer>`:p`<footer>
      ${this.index>0?p`<button class="ghost" ?disabled=${this.saving} @click=${()=>this.back()}>${a("Zur\xFCck")}</button>`:g}
      <span class="grow"></span>
      ${t==="review"?p`<button class="primary" ?disabled=${this.saving} @click=${()=>this.store()}>${this.saving?a("Speichert \u2026"):a("Speichern und verbinden")}</button>`:p`<button class="primary" ?disabled=${t==="place"&&!this.placed} @click=${()=>this.go(this.steps[this.index+1])}>${t==="welcome"?a("Los geht\u2019s"):a("Weiter")}</button>`}
    </footer>`}renderLook(){let{step:t}=this,i=o=>o.widgets.filter(l=>l.type==="weather").length,s=[...this.config.pages].sort((o,l)=>i(l)-i(o)).find(i)?.id,r=t==="connect"?g:p`<p class="muted">${t==="welcome"?a("Das ist keine Beispielgrafik: So sieht dein Zuhause auf dem Display aus."):a("Vorschau mit deinen echten Daten.")}</p>`;return p`${this.renderPreview(t==="style"?s:this.sub==="photos"?this.photoPage():void 0)}${r}`}renderStep(){switch(this.step){case"welcome":return this.renderWelcome();case"place":return this.renderPlace();case"style":return this.renderStyle();case"connect":return this.renderConnect();default:switch(this.sub){case"place":return this.renderName();case"pages":return this.renderContent();case"moments":return this.renderEvents();case"photos":return this.renderPhotos();case"ticker":return this.renderTicker();case"device":return this.renderDevice();default:return this.renderReview()}}}renderPreview(t){let{config:i,displayId:s}=this.saved??this.build(),r=JSON.stringify(i);return this.shown?.text!==r&&(this.shown={text:r,config:i}),p`<div class="preview" inert><af-display preview .hass=${this.hass} .config=${this.shown.config} display-id=${s} .fixedPage=${i.pages.some(o=>o.id===this.peek)?this.peek:t??null} .speed=${.15}></af-display></div>`}renderWelcome(){let t=cd(this.hass);return p`<h2 tabindex="-1">${a("Willkommen bei Ambiframe")}</h2>
      <p class="lead">${a("Dein Zuhause auf einem ruhigen Bildschirm. In vier kurzen Schritten h\xE4ngt es an der Wand.")}</p>
      ${t.length?p`<h3>${a("In deinem Home Assistant gefunden")}</h3>
            <ul class="finds">${t.map(i=>p`<li>${$(i.icon,"ic")}<span>${i.text}</span></li>`)}</ul>
            <p class="muted">${a("Daraus baut Ambiframe deine ersten Seiten. \xC4ndern kannst du sp\xE4ter alles.")}</p>`:p`<p class="muted">${a("In deinem Home Assistant gibt es noch wenig zu zeigen. Uhr und Datum laufen trotzdem, der Rest kommt dazu, sobald du Ger\xE4te hast.")}</p>`}
      ${this.renderLanguage()}`}renderLanguage(){let t=[["auto",a("automatisch (wie der HA-Benutzer)")],["de","Deutsch"],["en","English"],["nl","Nederlands"],["fr","Fran\xE7ais"]];return p`<label class="field"
      ><span>${a("Sprache auf dem Display")}</span>
      <select @change=${i=>this.language=i.target.value}>
        ${t.map(([i,s])=>p`<option value=${i} ?selected=${this.language===i}>${s}</option>`)}
      </select></label
    >`}renderPlace(){let t=Zi(this.hass),i=[["tablet","tablet",a("Tablet oder Bilderrahmen"),a("Android, Fire, Fully Kiosk oder ein Browser")],["ipad","phone",a("iPad oder iPhone"),a("Mit der Home-Assistant-App")],["tv","tv",a("Fernseher"),a("Nur anzeigen, ohne Bedienung und Ton")]];return p`<h2 tabindex="-1">${a("Wo h\xE4ngt das Display?")}</h2>
      ${t.length?p`<p class="lead">${a("Tippe den Raum an. Ambiframe stellt danach alles Passende ein.")}</p>
            <div class="chips" role="radiogroup" aria-label=${a("Raum")}>
              ${t.map(s=>this.chip("room",s,s===this.room,()=>this.pickRoom(s)))} ${this.chip("room",a("Anderer Ort"),this.other,()=>this.pickRoom(""))}
            </div>`:g}
      ${this.other?p`<h3>${a("Was passt am ehesten?")}</h3>
            <div class="grid">
              ${Be.filter(s=>s.id==="tv"==(this.device==="tv")).map(s=>p`<button class="choice ${this.profileId===s.id?"on":""}" aria-pressed=${this.profileId===s.id?"true":"false"} @click=${()=>{this.pickProfile(s.id),this.suggestName()}}>
                  <b>${$(s.icon,"ic")}${a(s.name)}</b><span>${a(s.hint)}</span>
                </button>`)}
            </div>
            ${this.nameField()}`:g}
      <h3>${a("Welches Ger\xE4t ist es?")}</h3>
      <div class="grid">
        ${i.map(([s,r,o,l])=>p`<button class="choice ${this.device===s?"on":""}" aria-pressed=${this.device===s?"true":"false"} @click=${()=>this.pickDevice(s)}>
            <b>${$(r,"ic")}${o}</b><span>${l}</span>
          </button>`)}
      </div>`}chip(t,i,s,r){return p`<label class="chip"><input type="radio" name=${t} .checked=${s} @change=${r} /><span>${i}</span></label>`}nameField(){return p`<label class="field"
      ><span>${a("Name")}</span><input .value=${this.name} @input=${t=>{this.name=t.target.value,this.named=!!this.name.trim()}}
    /></label>`}renderStyle(){let t=this.mode==="first",i=it(),s=Pd[this.profileId],r=[...new Set([s,...i.find(([m])=>m===tt)[1]])].filter(m=>Oe.some(b=>b.id===m)).slice(0,6),o=i.flatMap(([,m])=>m).filter(m=>!r.includes(m)),l=(this.profile.display.mode??this.config.design.mode)==="dark"?"dark":"light",d=!t&&!this.themePicked,c={...this.config.design,...this.colors};c.palette==="stil"&&(c.palette=void 0);let h=c.motif==="none"?void 0:vi(this.theme),u=m=>{let b=Oe.find(y=>y.id===m);if(!b)return g;let f=this.theme===m&&!d,w=m===s?a("Vorschlag f\xFCr \u201E{name}\u201C",{name:this.name||a(this.profile.name)}):m===Ms?a("Am besten lesbar"):"";return p`<button
        class="choice pic ${f?"on":""}"
        aria-pressed=${f?"true":"false"}
        title=${a(b.hint)}
        @click=${()=>{this.theme=m,this.themePicked=!0}}
      >
        ${di(m,l)}<b>${a(b.name)}</b>${w?p`<span>${w}</span>`:g}
      </button>`};return p`<h2 tabindex="-1">${a("Wie soll es aussehen?")}</h2>
      ${t?p`<p class="lead">${a("Tippe einen Stil an, die Vorschau wechselt sofort mit.")}</p>`:p`<button class="choice same ${d?"on":""}" aria-pressed=${d?"true":"false"} @click=${()=>{this.themePicked=!1,this.theme=this.config.design.theme}}>
            <b>${a("Wie deine anderen Displays")}</b><span>${a("Ein anderer Stil gilt nur f\xFCr dieses Display.")}</span>
          </button>`}
      <div class="grid pics">${r.map(u)}</div>
      <details ?open=${this.themePicked&&o.includes(this.theme)}>
        <summary>${a("Mehr Stile ({n})",{n:o.length})}</summary>
        <div class="grid pics">${o.map(u)}</div>
      </details>
      <details class="colors" ?open=${!!Object.keys(this.colors).length}>
        <summary>${a("Farben")} · ${Hs(c.palette)}</summary>
        ${Ks({theme:this.theme,mode:l,value:c,set:m=>this.colors={...this.colors,...m,..."palette"in m&&!m.palette&&this.config.design.palette?{palette:"stil"}:{}}})}
      </details>
      ${vi(this.theme)?this.renderScene(h,l,c):g}`}renderScene(t,i,s){let r=Fe(this.backdrop)?this.backdrop:t;return p`<label class="check"
        ><input type="checkbox" .checked=${!!this.backdrop} @change=${()=>this.backdrop=this.backdrop?"":t?"scene":"cutout"} /><span
          >${a("Bewegter Hintergrund")}<small>${r?a(me[r][1]):a("Formen und Linien bewegen sich leise hinter den Kacheln")}</small></span
        ></label
      >
      ${this.backdrop?p`<div class="strength" role="group" aria-label=${a("Wie deutlich?")}>
              ${is.map(([o,l])=>p`<button class="chip ${this.backdropStrength===o?"on":""}" aria-pressed=${this.backdropStrength===o?"true":"false"} @click=${()=>this.backdropStrength=o}>${a(l)}</button>`)}
            </div>
            <details>
              <summary>${a("Anderes Bild w\xE4hlen")} · ${Fe(this.backdrop)?a(me[this.backdrop][0]):a("Passend zum Stil")}</summary>
              <div style=${Ut(this.theme,i,at(s.palette,this.theme,i,s.tone))}>
                ${t?p`<div class="scns">${Vt(t,this.backdrop==="scene",()=>this.backdrop="scene",i,a("Passend zum Stil"),void 0,this.backdropStrength)}</div>`:g}
                ${Zt(this.backdrop,o=>this.backdrop=o,i)}
              </div>
            </details>`:g}`}renderReview(){let t=(m,b=4)=>m.slice(0,b).join(", ")+(m.length>b?` +${m.length-b}`:""),i={normal:a("Nah davor"),large:a("Zwei bis drei Meter"),far:a("Quer durch den Raum")}[this.distance]??"",s=[...this.config.pages.filter(m=>this.pages.has(m.id)).map(m=>m.name),...[...this.extras].map(m=>a(St.find(b=>b.id===m)?.name??""))],r=[this.doorbell.on&&this.doorbell.entity&&Dt(this.hass,this.doorbell.entity),this.motion.on&&this.motion.entity&&Dt(this.hass,this.motion.entity),...[...this.appliances].map(m=>a("{name} fertig",{name:Dt(this.hass,m)})),...li.filter(m=>this.moments.has(m.id)).map(m=>a(m.name))].filter(m=>!!m),o=this.source==="icloud"||this.source==="google"?this.photos[this.source].trim():"x",l={none:a("Aus"),samples:a("Beispielfotos"),icloud:a("iCloud-Album"),google:a("Google-Fotos-Album"),folder:a("Ordner in Home Assistant")}[this.source],d={view:a("Nur ansehen"),own:a("Eigene Schalter antippen"),details:a("Antippen \xF6ffnet Kameras, Nachrichten und Musik gro\xDF"),control:a("Licht, Rolll\xE4den, Heizung und Musik antippen")}[this.touch??"own"],c=[this.control==="off"?a("Nur anzeigen"):d,this.presence&&a("ruht, wenn niemand da ist"),this.lux&&a("Helligkeit nach Raumlicht"),this.touch==="control"&&this.voice&&a("Sprechen")].filter(Boolean).join(" \xB7 "),h=(m,b,f,w)=>p`<li>
      <button data-part=${m} @click=${()=>this.go("review",m)}>
        ${$(b,"ic")}<span><b>${f}</b><span>${w}</span></span><em>${a("\xC4ndern")}</em>
      </button>
    </li>`,u=!this.pages.size&&!this.extras.size;return p`<h2 tabindex="-1">${a("Passt das so?")}</h2>
      <p class="lead">${a("Das hat Ambiframe f\xFCr dich vorbereitet. Du kannst direkt speichern oder einzelne Punkte \xE4ndern.")}</p>
      <ul class="rows-list">
        ${h("place","home",this.name.trim()||a(this.profile.name),i)}
        ${h("pages","page",a("{n} Seiten",{n:s.length}),u?a("Noch keine gew\xE4hlt \u2013 dann l\xE4uft nur die erste Seite."):t(s))}
        ${this.mode==="first"?p`${h("moments","bell",a("Momente"),r.length?t(r,3):a("Keine \u2013 das Display bleibt ruhig."))}
              ${h("photos","image",a("Fotos"),o?l:a("{name}: Der Link fehlt noch, bis dahin laufen Beispielfotos.",{name:l}))}
              ${h("ticker","news",a("Laufband"),{off:a("Aus"),fade:a("Schlagzeilen nacheinander"),scroll:a("Schlagzeilen laufen durch")}[this.ticker])}`:g}
        ${h("device","tablet",a("Bedienung"),c)}
      </ul>
      ${this.mode==="display"?p`<p class="muted">${a("Momente, Fotoalbum und Laufband gelten f\xFCr alle Displays und bleiben, wie sie sind.")}</p>`:g}
      ${this.unsaved?p`<p class="muted">${a("Im Studio sind noch \xC4nderungen offen. Sie werden mitgespeichert.")}</p>`:g}
      ${this.failed?p`<p class="failed" role="alert">${$("warning","ic")}<span>${this.failed}</span></p>`:g}`}renderName(){let t=[["normal",a("Nah davor"),a("bis etwa 1 Meter, z. B. am Bett")],["large",a("Zwei bis drei Meter"),a("im Vorbeigehen, vom Esstisch aus")],["far",a("Quer durch den Raum"),a("Schrift noch gr\xF6\xDFer, Nebens\xE4chliches entf\xE4llt")]];return p`<h2 tabindex="-1">${a("Name und Entfernung")}</h2>
      ${this.nameField()}
      <h3>${a("Aus welcher Entfernung schaust du meistens?")}</h3>
      <div class="grid">
        ${t.map(([i,s,r])=>p`<button class="choice ${this.distance===i?"on":""}" aria-pressed=${this.distance===i?"true":"false"} @click=${()=>this.distance=i}>
            <b>${s}</b><span>${r}</span>
          </button>`)}
      </div>`}renderConnect(){let{config:t,displayId:i}=this.saved,s=t.displays.find(r=>r.id===i).name;return p`<h2 tabindex="-1">${this.linked?a("Geschafft!"):a("Jetzt das Ger\xE4t verbinden")}</h2>
      <p class="lead">${this.linked?a("Dein Display l\xE4uft. Alles Weitere stellst du im Studio ein."):a("Gespeichert ist schon alles. Du kannst das Ger\xE4t auch sp\xE4ter verbinden.")}</p>
      <af-connect .hass=${this.hass} .displayId=${i} .name=${s} .kind=${this.device} ?many=${t.displays.length>1} live @connected=${()=>this.linked=!0}></af-connect>`}pickSource(t){this.source=t;let i=(this.config?.pages??[]).filter(ze.photo).map(r=>r.id),s=new Set(this.pages);if(t==="none")for(let r of i)s.delete(r);else i[0]&&!i.some(r=>s.has(r))&&s.add(i[0]);this.pages=s}photoPage(){return this.config?.pages.find(t=>this.pages.has(t.id)&&t.background.type==="photo")?.id}toggled(t,i){let s=new Set(t);return s.has(i)?s.delete(i):s.add(i),s}renderContent(){let t=this.offers(),i=qi(this.hass,this.room);return p`<h2 tabindex="-1">${a("Was soll das Display zeigen?")}</h2>
      <p class="lead">${a("Angehakt ist, was zum Ort passt. Die Vorschau zeigt, was du gerade antippst.")}</p>
      <div class="checks">
        ${this.config.pages.map(s=>p`<label class="check"
            ><input type="checkbox" .checked=${this.pages.has(s.id)} @change=${()=>{this.pages=this.toggled(this.pages,s.id),this.peek=this.pages.has(s.id)?s.id:"";let r=this.config.pages.some(o=>ze.photo(o)&&this.pages.has(o.id));r!==(this.source!=="none")&&(this.source=r?"samples":"none")}} />${nt(s)}<span
              >${s.name}</span
            ></label
          >`)}
      </div>
      ${t.length?p`<h3>${a("Neue Seiten dazu")}</h3>
            <div class="checks">
              ${t.map(s=>p`<label class="check"
                  ><input type="checkbox" .checked=${this.extras.has(s.id)} @change=${()=>{this.extras=this.toggled(this.extras,s.id),this.peek=this.extras.has(s.id)?s.id:""}} />${nt(St.find(r=>r.id===s.id).build(i))}<span
                    >${a(St.find(r=>r.id===s.id).name)}${s.from.length?p`<small>${s.from.slice(0,3).join(", ")}${s.from.length>3?` +${s.from.length-3}`:""}</small>`:g}</span
                  ></label
                >`)}
            </div>`:g}
      ${this.extras.has("morgen")&&!this.config.summary?.enabled?p`<p class="hint">${a("Die Zusammenfassung schreibt eine KI. Einschalten: Studio \u2192 Alle Displays \u2192 Fotos & KI.")}</p>`:g}`}entitySelect(t,i,s){return p`<select @change=${r=>s(r.target.value)}>
      <option value="" ?selected=${!t}>${a("keine")}</option>
      ${i.map(r=>p`<option value=${r} ?selected=${r===t}>${Dt(this.hass,r)}${pe(this.hass,r)?"":` (${a("nicht verf\xFCgbar")})`}</option>`)}
    </select>`}soundSelect(t,i,s){return p`<span class="sound">
      <select @change=${r=>i(r.target.value)}>
        <option value="" ?selected=${!t}>${a("ohne Ton")}</option>
        ${Ue.filter(([r])=>r!=="alarm").map(([r,o])=>p`<option value=${r} ?selected=${r===t}>${a(o)}</option>`)}
      </select>
      <button class="small" ?disabled=${!t} title=${a("Anh\xF6ren")} aria-label=${a("Anh\xF6ren")} @click=${()=>t&&Rn(t,s)}>${$("play","ic")}</button>
    </span>`}renderEvent(t,i,s,r,o,l,d,c){return!o.length&&!s.entity?p`<div class="event off"><b>${$(t,"ic")}${i}</b><p class="hint">${c}</p></div>`:p`<div class="event ${s.on?"":"off"}">
      <label class="switch"
        ><input type="checkbox" .checked=${s.on} @change=${()=>r({...s,on:!s.on})} /><b>${$(t,"ic")}${i}</b></label
      >
      ${s.on?p`<div class="rows">
        <label><span>${a("Ausl\xF6ser")}</span>${this.entitySelect(s.entity,o,h=>r({...s,entity:h}))}</label>
        <label><span>${a("Kamera")}</span>${this.entitySelect(s.camera,pi(this.hass,"camera"),h=>r({...s,camera:h}))}</label>
        <label><span>${a("Ton")}</span>${this.soundSelect(s.sound,h=>r({...s,sound:h}),l)}</label>
      </div>`:g}
      ${s.on&&d?p`<p class="hint">${d}</p>`:g}
    </div>`}renderMoments(){let t=Ns(this.hass,this.config?.events??[]);return t.length?p`<h3>${a("Weitere Momente")}</h3>
      <div class="checks">
        ${t.map(i=>p`<label class="check"
            ><input type="checkbox" .checked=${this.moments.has(i.id)} @change=${()=>this.moments=this.toggled(this.moments,i.id)} /><span
              >${a(i.name)}<small>${i.from}</small></span
            ></label
          >`)}
      </div>`:g}renderEvents(){let t=Is(this.hass);return p`<h2 tabindex="-1">${a("Worauf soll es reagieren?")}</h2>
      <p class="lead">${a("Gefunden in deinem Home Assistant. T\xF6ne sind dezent, daneben kannst du sie anh\xF6ren.")}</p>
      ${this.renderEvent("bell",a("Klingel \u2192 Vollbild mit Kamera"),this.doorbell,i=>this.doorbell=i,this.doorbellCandidates(),80,void 0,a("Keine Klingel in Home Assistant gefunden \u2013 l\xE4sst sich sp\xE4ter im Studio unter Momente einrichten."))}
      ${this.renderEvent("motion",a("Bewegung an der T\xFCr \u2192 Kamera als Bild-im-Bild"),this.motion,i=>this.motion=i,this.motionCandidates(),30,a("Leiser als die Klingel, nachts (22\u20137 Uhr) stumm."),a("Kein Bewegungsmelder gefunden \u2013 l\xE4sst sich sp\xE4ter im Studio unter Momente einrichten."))}
      ${t.length?p`<div class="event">
            <b>${$("washer","ic")}${a("Ger\xE4t fertig \u2192 Hinweis und Erinnerung")}</b>
            <div class="checks">
              ${t.map(i=>p`<label class="check"
                  ><input type="checkbox" .checked=${this.appliances.has(i)} @change=${()=>this.appliances=this.toggled(this.appliances,i)} /><span
                    >${Dt(this.hass,i)}</span
                  ></label
                >`)}
            </div>
          </div>`:g}
      ${this.renderMoments()}`}renderTicker(){let t=[["off",a("Kein Laufband"),a("Der untere Rand bleibt frei. Einschalten geht sp\xE4ter jederzeit im Studio.")],["fade",a("Schlagzeilen nacheinander"),a("Eine Meldung steht ruhig unten am Rand und blendet dann weich zur n\xE4chsten \xFCber.")],["scroll",a("Schlagzeilen laufen durch"),this.profileId==="tv"?a("Am Fernseher ruckelt das \u2013 dort bleibt dieses Laufband aus."):a("Die Meldungen ziehen langsam von rechts nach links.")]];return p`<h2 tabindex="-1">${a("Nachrichten am unteren Rand?")}</h2>
      <p class="lead">${a("Das Laufband liegt \xFCber allen Seiten. Quellen, Gr\xF6\xDFe und Uhrzeiten stellst du sp\xE4ter im Studio ein.")}</p>
      <div class="grid gap">
        ${t.map(([i,s,r])=>p`<button class="choice ${this.ticker===i?"on":""}" aria-pressed=${this.ticker===i?"true":"false"} @click=${()=>this.ticker=i}>
            <b>${s}</b><span>${r}</span>
          </button>`)}
      </div>`}renderPhotos(){let t=this.photos,i=[["none",a("Keine Fotos"),a("Das Display zeigt Uhr und Info-Seiten im gew\xE4hlten Stil. Fotos lassen sich sp\xE4ter jederzeit einschalten.")],["samples",a("Erst einmal Beispielfotos"),a("Eigene Fotos lassen sich sp\xE4ter im Studio eintragen.")],["icloud",a("iCloud-Album"),a("Fotos-App \u2192 Album teilen \u2192 \u201E\xD6ffentliche Website\u201C an \u2192 Link kopieren.")],["google",a("Google-Fotos-Album"),a("Album teilen \u2192 Link kopieren.")],["folder",a("Ordner in Home Assistant"),a("HA \u2192 Medien \u2192 Lokale Medien \u2192 Ordner \u201Eambiframe\u201C anlegen und Fotos hochladen.")]],s=(r,o,l)=>p`<label class="field"
        ><span>${o}</span><input .value=${t[r]} placeholder=${l} @input=${d=>this.photos={...this.photos,[r]:d.target.value}}
      /></label>`;return p`<h2 tabindex="-1">${a("M\xF6chtest du Fotos zeigen?")}</h2>
      <div class="grid gap">
        ${i.map(([r,o,l])=>p`<button class="choice ${this.source===r?"on":""}" aria-pressed=${this.source===r?"true":"false"} @click=${()=>this.pickSource(r)}>
            <b>${o}</b><span>${l}</span>
          </button>`)}
      </div>
      ${this.source==="icloud"?s("icloud",a("Link zum Album"),"https://photos.icloud.com/shared/album/\u2026"):this.source==="google"?s("google",a("Link zum Album"),"https://photos.app.goo.gl/\u2026"):this.source==="folder"?s("folder",a("Fotoordner"),"media-source://media_source/local/ambiframe"):this.source==="none"?g:p`<label class="field"
                ><span>${a("Platzhalter-Bilder")}</span
                ><select @change=${r=>this.photos={...t,placeholder:r.target.value}}>
                  ${Xt.map(([r,o])=>p`<option value=${r} ?selected=${t.placeholder===r}>${a(o)}</option>`)}
                </select></label
              >`}`}renderDevice(){let t=[["embedded",a("Dashboard \xFCber Ambiframe"),a("Ambiframe l\xE4uft immer; Antippen blendet das HA-Dashboard ein, danach geht es von selbst zur\xFCck.")],["screensaver",a("Ambiframe als Bildschirmschoner"),a("Fully zeigt das Dashboard; nach einer Minute ohne Ber\xFChrung erscheint Ambiframe. Klingel und Kamera holen es sofort nach vorn.")],["off",a("Nur anzeigen"),a("Keine Bedienung \u2013 z. B. f\xFCr den Fernseher.")]];return p`<h2 tabindex="-1">${a("Bedienung")}</h2>
      <div class="grid">
        ${t.filter(([i])=>i!=="screensaver"||this.device==="tablet").map(([i,s,r])=>p`<button class="choice ${this.control===i?"on":""}" aria-pressed=${this.control===i?"true":"false"} @click=${()=>this.control=i}>
            <b>${s}</b><span>${r}</span>
          </button>`)}
      </div>
      ${this.control!=="off"?p`<label class="field"
            ><span>${a("Dashboard")}</span
            ><select @change=${i=>this.dashboard=i.target.value}>
              ${ps(this.dashboard,cs(this.hass)).map(([i,s])=>p`<option value=${i??"/"} ?selected=${(i??"/")===this.dashboard}>${a(s)}</option>`)}
            </select></label
          >`:g}
      ${this.control!=="off"?this.renderTouch():g}
      ${this.renderRoom()}
      ${this.device!=="tablet"?g:p`<p class="hint">
            ${this.fullyButton()?a("Fully Kiosk gefunden: Ambiframe stellt Start-Seite und Bildschirmschoner selbst ein und startet das Tablet neu, falls es h\xE4ngt."):a("Tipp: Mit Fully Kiosk (und dessen HA-Integration) stellt Ambiframe das Tablet selbst ein.")}
          </p>`}`}renderTouch(){let t=xe(this.hass),i=this.touch==="control"&&this.area?this.config.rooms?.find(s=>s.id===this.area)??Ot(this.hass,this.area):void 0;return p`<h3>${a("Was darf man hier?")}</h3>
      <div class="grid touch">
        ${js.map(s=>p`<button class="choice ${this.touch===s.touch?"on":""}" aria-pressed=${this.touch===s.touch?"true":"false"} @click=${()=>this.touch=s.touch}>
            ${kr(s.pic)}<b>${a(s.name)}</b><span>${a(s.text)}</span>
          </button>`)}
      </div>
      ${this.touch!=="control"?g:t.length?p`<label class="field"
                ><span>${a("Antippen \xF6ffnet den Raum")}</span
                ><select @change=${s=>this.area=s.target.value}>
                  <option value="" ?selected=${!this.area}>${a("bitte w\xE4hlen")}</option>
                  ${t.map(s=>p`<option value=${s.id} ?selected=${s.id===this.area}>${s.name}</option>`)}
                </select></label
              >
              <p class="hint">${i?a("Zum Bedienen dabei: {list}. Einzelne Ger\xE4te und weitere R\xE4ume w\xE4hlst du sp\xE4ter im Studio unter Ger\xE4t.",{list:ki(this.hass,i.entities)||a("nichts ausgew\xE4hlt")}):a("Ohne Raum \xF6ffnet Antippen das Dashboard.")}</p>`:p`<p class="hint">${a("In Home Assistant ist noch kein Bereich mit Licht, Rolll\xE4den, Heizung oder Szenen angelegt. Lege dort Bereiche an und ordne die Ger\xE4te zu \u2013 dann erscheinen sie hier.")}</p>`}
      ${this.touch==="control"?p`<div class="checks">
            <label class="check"
              ><input type="checkbox" .checked=${this.voice} @change=${()=>this.voice=!this.voice} /><span
                >${a("Sprechen")}<small>${a("Mikrofon-Knopf f\xFCr den Sprachassistenten von Home Assistant. \u201EZeig mir das Wetter\u201C \xF6ffnet die passende Seite.")}</small></span
              ></label
            >
          </div>`:g}`}renderRoom(){let t=ld(this.hass),i=dd(this.hass);return!t.length&&!i.length?g:p`<h3>${a("Im Raum")}</h3>
      ${t.length?p`<label class="field"
              ><span>${a("Ruhen, wenn niemand da ist")}</span>${this.entitySelect(this.presence,t,s=>this.presence=s)}</label
            >
            <p class="hint">${a("Nach 10 Minuten ohne Bewegung dunkelt das Display ab; wer kommt, weckt es.")}</p>`:g}
      ${i.length?p`<label class="field"
              ><span>${a("Helligkeit nach Raumlicht")}</span>${this.entitySelect(this.lux,i,s=>this.lux=s)}</label
            >
            <p class="hint">${a("Im dunklen Raum ged\xE4mpft, bei Tageslicht voll.")}</p>`:g}`}};an.properties={hass:{attribute:!1},config:{attribute:!1},mode:{},save:{attribute:!1},unsaved:{attribute:!1},step:{state:!0},sub:{state:!0},device:{state:!0},other:{state:!0},themePicked:{state:!0},saving:{state:!0},failed:{state:!0},saved:{state:!0},resumed:{state:!0},linked:{state:!0},profileId:{state:!0},name:{state:!0},pages:{state:!0},extras:{state:!0},language:{state:!0},theme:{state:!0},colors:{state:!0},backdrop:{state:!0},backdropStrength:{state:!0},doorbell:{state:!0},motion:{state:!0},appliances:{state:!0},photos:{state:!0},ticker:{state:!0},control:{state:!0},dashboard:{state:!0},presence:{state:!0},lux:{state:!0},room:{state:!0},moments:{state:!0},distance:{state:!0},source:{state:!0},touch:{state:!0},area:{state:!0},voice:{state:!0}},an.styles=[st,Bs,vr,qt,_`
    :host {
      --acc: var(--s-acc, var(--primary-color, #ee9a1f));
      --line: var(--divider-color, rgba(127, 127, 127, 0.25));
      --mute: var(--secondary-text-color, #9aa1ab);
      display: contents;
      color: var(--primary-text-color, #eee);
      font-family: var(--paper-font-body1_-_font-family, system-ui, sans-serif);
    }
    * {
      box-sizing: border-box;
    }
    dialog::backdrop {
      background: rgba(0, 0, 0, 0.55);
    }
    dialog {
      width: min(1080px, calc(100% - 32px));
      max-width: none;
      height: min(700px, calc(100dvh - 32px));
      max-height: none;
      padding: 0;
      color: inherit;
      accent-color: var(--acc);
      background: var(--card-background-color, #181b20);
      border: 1px solid var(--line);
      border-radius: 18px;
      overflow: hidden;
    }
    dialog[open] {
      display: flex;
      flex-direction: column;
    }
    header,
    footer {
      display: flex;
      align-items: center;
      gap: 12px;
      padding: 12px 24px;
      flex: none;
    }
    header {
      position: relative;
      border-bottom: 1px solid var(--line);
    }
    header b {
      display: flex;
      align-items: center;
      gap: 10px;
    }
    footer {
      border-top: 1px solid var(--line);
    }
    .where {
      flex: 1;
      color: var(--mute);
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
    main {
      flex: 1;
      min-height: 0;
      overflow: auto;
      scrollbar-width: thin;
      scrollbar-color: color-mix(in srgb, currentColor 30%, transparent) transparent;
      padding: 24px;
    }
    .split {
      display: grid;
      grid-template-columns: minmax(0, 1.05fr) minmax(0, 1fr);
      gap: 32px;
      align-items: start;
    }
    .welcome .split {
      grid-template-columns: minmax(0, 1.45fr) minmax(0, 1fr);
    }
    .look {
      position: sticky;
      top: 0;
    }
    .preview {
      position: relative;
      aspect-ratio: 16 / 10;
      border-radius: 14px;
      overflow: hidden;
      background: #000;
    }
    .preview af-display {
      position: absolute;
      inset: 0;
      pointer-events: none;
      /* Farbwechsel des Displays dauert sonst 2 s – das erste Bild käme aus dem Schwarzen */
      transition-duration: 0.3s;
    }
    .look .muted {
      margin: 10px 0 0;
      font-size: 13px;
    }
    .ic {
      width: 20px;
      height: 20px;
      flex: none;
      fill: none;
      stroke: currentColor;
      stroke-width: 1.5;
      stroke-linecap: round;
      stroke-linejoin: round;
    }
    h2 {
      margin: 0 0 6px;
      font-size: 24px;
      font-weight: 600;
      line-height: 1.2;
      text-wrap: balance;
    }
    h2:focus {
      outline: none;
    }
    h3 {
      margin: 24px 0 10px;
      font-size: 15px;
      font-weight: 600;
    }
    .lead,
    .muted,
    .hint {
      margin: 0 0 16px;
      color: var(--mute);
      font-size: 15px;
      line-height: 1.45;
      text-wrap: pretty;
    }
    .muted,
    .hint {
      font-size: 14px;
    }
    .hint {
      margin: 8px 0 0;
    }
    .resumed {
      margin: 0 0 16px;
      font-size: 14px;
      color: var(--mute);
    }
    .finds {
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(150px, 1fr));
      gap: 10px 16px;
      margin: 0 0 16px;
      padding: 0;
      list-style: none;
      font-size: 15px;
    }
    .finds li {
      display: flex;
      align-items: center;
      gap: 10px;
      min-width: 0;
    }
    .finds .ic,
    .rows-list .ic {
      color: var(--s-acc-ink, var(--acc));
    }
    .failed {
      display: flex;
      gap: 10px;
      margin: 14px 0 0;
      font-size: 14px;
      line-height: 1.4;
    }
    .failed {
      padding: 12px 14px;
      border-radius: 10px;
      background: color-mix(in srgb, var(--error-color, #db4437) 16%, transparent);
    }
    button,
    select,
    input:not([type="checkbox"], [type="radio"]) {
      font: inherit;
      color: inherit;
      background: var(--primary-background-color, #0f1114);
      border: 1px solid var(--line);
      border-radius: 10px;
      padding: 9px 14px;
      min-height: 44px;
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
      border-color: transparent;
      color: var(--s-on-acc, var(--text-primary-color, #000));
    }
    button.ghost,
    button.icon {
      background: none;
      border-color: transparent;
    }
    button.icon {
      display: grid;
      place-items: center;
      width: 44px;
      padding: 0;
      margin-right: -10px;
    }
    button.link {
      min-height: 0;
      padding: 4px 0;
      border: 0;
      background: none;
      color: var(--s-acc-ink, var(--acc));
      text-decoration: underline;
    }
    :is(button, select, input, summary):focus-visible,
    .chip:has(input:focus-visible) {
      outline: 2px solid var(--s-acc-ink, var(--acc));
      outline-offset: 2px;
    }
    .grow {
      flex: 1;
    }
    .chips {
      display: flex;
      flex-wrap: wrap;
      gap: 8px;
    }
    .chip {
      position: relative;
      display: flex;
      align-items: center;
      min-height: 44px;
      padding: 6px 18px;
      font-size: 15px;
      border: 1px solid var(--line);
      border-radius: 999px;
      cursor: pointer;
    }
    .chip input {
      position: absolute;
      inset: 0;
      margin: 0;
      opacity: 0;
      cursor: pointer;
    }
    .chip.on,
    .chip:has(input:checked) {
      background: var(--acc);
      border-color: transparent;
      color: var(--s-on-acc, var(--text-primary-color, #000));
    }
    .grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(150px, 1fr));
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
      gap: 8px;
      font-size: 15px;
      font-weight: 600;
    }
    .choice > span:not(.sthumb) {
      color: var(--mute);
      font-size: 13px;
      line-height: 1.35;
    }
    .choice.on {
      border-color: var(--acc);
      box-shadow: inset 0 0 0 1px var(--acc);
    }
    .choice.same {
      width: 100%;
      margin: 8px 0 12px;
    }
    .choice.pic {
      padding: 0 0 10px;
      gap: 6px;
      overflow: hidden;
    }
    .choice.pic .sthumb {
      width: 100%;
    }
    .choice.pic > :is(b, span:not(.sthumb)) {
      padding: 0 12px;
    }
    .choice > svg:not(.ic) {
      width: 100%;
      max-width: 120px;
      margin-bottom: 4px;
    }
    .grid.touch {
      grid-template-columns: repeat(auto-fit, minmax(clamp(130px, 42%, 160px), 1fr));
    }
    summary {
      cursor: pointer;
      padding: 14px 0;
      font-weight: 500;
    }
    .rows-list {
      margin: 0 0 16px;
      padding: 0;
      list-style: none;
      border: 1px solid var(--line);
      border-radius: 14px;
      overflow: hidden;
    }
    .rows-list li + li {
      border-top: 1px solid var(--line);
    }
    .rows-list button {
      display: grid;
      grid-template-columns: auto minmax(0, 1fr) auto;
      align-items: center;
      gap: 14px;
      width: 100%;
      padding: 12px 16px;
      text-align: left;
      border: 0;
      border-radius: 0;
      background: none;
    }
    .rows-list button:hover {
      background: color-mix(in srgb, currentColor 5%, transparent);
    }
    .rows-list button:focus-visible {
      outline-offset: -3px;
    }
    .rows-list b {
      display: block;
      font-weight: 600;
    }
    .rows-list span span {
      color: var(--mute);
      font-size: 14px;
      line-height: 1.4;
      overflow-wrap: anywhere;
    }
    .rows-list em {
      color: var(--s-acc-ink, var(--acc));
      font-size: 14px;
      font-style: normal;
    }
    .field {
      display: grid;
      grid-template-columns: 140px 1fr;
      align-items: center;
      gap: 10px;
      margin: 16px 0 0;
    }
    .field span,
    .rows label > span:first-child {
      color: var(--mute);
      font-size: 14px;
    }
    .checks {
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(190px, 1fr));
      gap: 4px 14px;
    }
    .check {
      display: flex;
      align-items: center;
      gap: 10px;
      min-height: 44px;
      font-size: 14px;
      cursor: pointer;
    }
    .check span {
      min-width: 0;
      overflow-wrap: anywhere;
    }
    .strength {
      display: flex;
      flex-wrap: wrap;
      gap: 8px;
      margin: 4px 0 12px;
    }
    .check small {
      display: block;
      color: var(--mute);
      font-size: 12px;
    }
    input[type="checkbox"] {
      width: 18px;
      height: 18px;
      flex: none;
      margin: 0;
    }
    .event {
      margin: 12px 0;
      padding: 12px 14px;
      border: 1px solid var(--line);
      border-radius: 12px;
    }
    .event b {
      display: flex;
      align-items: center;
      gap: 8px;
      font-weight: 600;
    }
    .switch {
      display: flex;
      align-items: center;
      gap: 10px;
      min-height: 32px;
      cursor: pointer;
    }
    .rows {
      display: grid;
      gap: 8px;
      margin-top: 10px;
    }
    .rows label {
      display: grid;
      grid-template-columns: 90px minmax(0, 1fr);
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
    @media (max-width: 820px) {
      dialog {
        width: 100%;
        height: 100dvh;
        margin: 0;
        border: 0;
        border-radius: 0;
      }
      main {
        padding: 16px;
      }
      header,
      footer {
        padding: 10px 16px;
      }
      .split,
      .welcome .split {
        grid-template-columns: minmax(0, 1fr);
        gap: 20px;
      }
      /* Vorschau bleibt beim Wählen im Blick, nimmt aber höchstens ein Drittel der Höhe */
      .look {
        top: -16px;
        z-index: 2;
        margin: -16px -16px 0;
        padding: 16px 16px 10px;
        background: var(--card-background-color, #181b20);
      }
      .preview {
        width: min(100%, 48dvh);
        margin-inline: auto;
      }
      .look .muted {
        text-align: center;
      }
      .connect .look {
        display: none;
      }
      footer .primary {
        flex: 1;
      }
      .grow {
        display: none;
      }
      .connect footer button {
        flex: 1;
      }
    }
    @media (max-width: 480px) {
      header b {
        font-size: 15px;
      }
      .field,
      .rows label {
        grid-template-columns: 1fr;
        gap: 4px;
      }
      .grid.pics {
        grid-template-columns: 1fr 1fr;
      }
    }
  `];I("af-wizard",an);var Zm={error:"warning",heal:"mdi:bandage",safe:"mdi:lifebuoy",start:"mdi:restart"},qm=e=>e<3600?a("{n} min",{n:Math.max(1,Math.round(e/60))}):e<86400?a("{n} h",{n:Math.round(e/3600)}):a("{n} Tage",{n:Math.round(e/86400)}),rn=class extends z{constructor(){super(...arguments);this.status={};this.issues=[];this.version=""}go(t){t&&this.dispatchEvent(new CustomEvent("go",{detail:t}))}renderClient(t){let i=t.health,s=this.version&&t.version&&t.version!==this.version,r=[[a("Zuletzt gemeldet"),It(t.last_seen)],[a("L\xE4uft seit"),i?qm(i.uptime):t.connected?It(t.connected):"\u2013"],[a("Seite"),t.page??"\u2013"],[a("Version"),s?p`<span style="color:var(--warning-color)">${a("veraltet")}</span>`:t.version?a("aktuell"):"\u2013"],[a("Akku"),i?.battery?`${Math.round(i.battery.level*100)} %${i.battery.charging?` \xB7 ${a("l\xE4dt")}`:""}`:"\u2013"],[a("Speicher"),i?.memory!=null?`${Math.round(i.memory*100)} %`:"\u2013"],[a("Bildschirm"),i?.screen??"\u2013"],[a("Kamera-Pannen"),i?String(i.stalls):"\u2013"],...i?.fps||i?.saver?[[a("Bilder je Sekunde"),`${i.fps??"\u2013"}${i.saver?` \xB7 ${a("Grafik wird geschont")}`:""}`]]:[]],o=[...i?.log??[]].reverse();return p`<div class="client">
      <div class="head">
        ${t.safe?p`<span class="dot bad"></span>`:g}<span>${t.name||a("Ger\xE4t")}</span>
        ${t.hidden?p`<span class="muted">· ${a("Bildschirm aus")}</span>`:g}
        ${t.safe?p`<span class="muted">· ${a("Notfallmodus")}: ${t.safe}</span>`:g}
      </div>
      <div class="facts">${r.map(([l,d])=>p`<div>${l}<b>${d}</b></div>`)}</div>
      ${i?.why?.length?p`<div class="why">
            <b>${a("Warum diese Seite?")}</b>
            <p>${i.why[0]}</p>
            ${i.why.length>1?p`<ul class="plain">${i.why.slice(1).map(l=>p`<li>${l}</li>`)}</ul>`:g}
          </div>`:g}
      ${o.length?p`<ul>
            ${o.map(l=>p`<li class=${l.kind}>${C(Zm[l.kind]??"info")}<span>${l.text}</span><span class="when">${new Date(l.at).toLocaleString(be(),{weekday:"short",hour:"2-digit",minute:"2-digit"})}</span></li>`)}
          </ul>`:g}
    </div>`}render(){let t=this.config;if(!t)return g;let i={error:"warning",warn:"info",info:"info"};return p`
      <h2>${a("Gesundheitscheck")}</h2>
      <div class="card">
        ${this.issues.length?p`<ul>
              ${this.issues.map(s=>p`<li class=${s.level}>${C(i[s.level])}<span>${s.text}</span>${s.go?p`<button class="go" @click=${()=>this.go(s.go)}>${a("Zeigen")}</button>`:g}</li>`)}
            </ul>`:p`<span class="ok">${C("check")} ${a("Alles in Ordnung: alle Entit\xE4ten da, Ger\xE4te verbunden, Fotos vorhanden.")}</span>`}
        <p class="muted report">${a("Etwas klappt nicht und steht hier nicht?")} <button class="go" @click=${()=>this.dispatchEvent(new CustomEvent("report"))}>${a("Fehler melden")}</button></p>
      </div>
      <h2>${a("Displays und Ger\xE4te")}</h2>
      ${t.displays.map(s=>{let r=this.status[s.id],o=r?.clients??[];return p`<div class="card">
          <div class="head">
            <span class="dot ${r?.online?"on":""}"></span>${s.name}
            <span class="muted">· ${r?.online?a("online"):r?.last_seen?a("zuletzt {when}",{when:It(r.last_seen)}):a("nicht verbunden")}</span>
          </div>
          ${o.length?o.map(l=>this.renderClient(l)):p`<p class="muted">${a("Gerade ist kein Ger\xE4t mit diesem Display verbunden.")}</p>`}
        </div>`})}
    `}};rn.properties={config:{attribute:!1},status:{attribute:!1},issues:{attribute:!1},version:{}},rn.styles=_`
    :host {
      display: block;
      padding: 24px;
      max-width: 1100px;
      margin: 0 auto;
      color: var(--s-ink);
    }
    h2 {
      font-size: 18px;
      margin: 28px 0 10px;
    }
    .card {
      background: var(--s-card);
      border: 1px solid var(--s-line);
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
      color: var(--s-mute);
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
      color: var(--s-mute);
    }
    .facts b {
      display: block;
      font-size: 15px;
      color: var(--s-ink);
      font-weight: 500;
    }
    .client + .client {
      border-top: 1px solid var(--s-line);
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
      color: var(--s-mute);
      white-space: nowrap;
    }
    button.go {
      margin-left: auto;
      border: 1px solid var(--s-line);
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
      color: var(--s-mute);
    }
    .why ul.plain li {
      display: list-item;
      padding: 1px 0;
      border: 0;
    }
  `;I("af-status-view",rn);var Ym=new Set(["name","control.mode","watchdog.button","watchdog.app","stream.enabled","stream.resolution","stream.tv","stream.interval","stream.renderer"]),Qm=new Set(["theme","mode","text_size","contrast","transition.type","transition.duration","touch","voice.enabled","control.dashboard"]),rt=e=>{let n=se(e).filter(o=>!Ym.has(o.key)&&!Qm.has(o.key)),t=n.filter(o=>o.key.startsWith("night.")),i=n.filter(o=>o.group==="Bedienung"),s=n.filter(o=>o.key==="home_ticker"||o.key==="ticker"),r=n.filter(o=>![...t,...i,...s].includes(o));return{touch:i.map(o=>({...o,group:void 0})),tickers:s.map(o=>o.key==="home_ticker"?{...o,help:void 0}:o),device:[["Display",r],["Nachts",t],["Anwesenheit und Helligkeit",wt(e)],["Ohne Verbindung",xt],["T\xF6ne",$t]]}};var ln="__verschieden",Jm=new Set(["name","css","icon","show_if","boost_if","background.entity","background.url","background.refresh","background.name","background.sources"]),Kd=[...le.filter(e=>!Jm.has(e.key)),...gt],Xm=e=>n=>(gt.includes(n)?"motion":n.key.startsWith("background.")?"back":["duration","tickers","no_fixed","kids","private"].includes(n.key)?"run":"look")===e,eg=[["run",()=>a("Ablauf")],["back",()=>a("Hintergrund und Fotos")],["motion",()=>a("Bewegung")],["look",()=>a("Aussehen")]],Bd=(e,n)=>!e.when||!!e.when(n),Gd=(e,n)=>e.type!=="select"?[]:typeof e.options=="function"?e.options(n):e.options,Er=(e,n)=>{let t=oe(n,e.key);if(t!==void 0)return t;if(e.type==="boolean")return e.default??!1;let i=Gd(e,n);return i.some(([s])=>s===void 0)?void 0:i[0]?.[0]},_r=(e,n,t="Gilt f\xFCr {n} der {of} Seiten.")=>{let i={},s=[];for(let r of n){let o=e.filter(h=>Bd(r,h));if(!o.length)continue;let l=new Set(o.map(h=>JSON.stringify(Er(r,h))??"")).size>1,d={...r,when:void 0};if(o.length<e.length&&(d.label=`${a(r.label)} \xB7 ${o.length}/${e.length}`,d.help=[r.help&&a(r.help),a(t,{n:o.length,of:e.length})].filter(Boolean).join(" ")),r.type==="select"||r.type==="boolean"&&l){let h=!l&&Er(r,o[0])==="camera",u=r.type==="boolean"?[[!0,"an"],[!1,"aus"]]:Gd(r,o[0]).filter(([b])=>r.key!=="background.type"||b!=="camera"||h),m=r.type==="select"?r.pictures:void 0;d={key:d.key,label:d.label,help:d.help,group:d.group,type:"select",pictures:m,options:l&&!m?[[ln,"verschieden"],...u]:u}}else l&&(d.type==="number"?d.placeholder="verschieden":d.label=`${a(d.label)} (${a("verschieden")})`);s.push(d);let c=l?d.type==="select"?ln:void 0:Er(r,o[0]);c!==void 0&&(i=Oi(i,r.key,c))}return{fields:s,value:i}},Ar=(e,n,t)=>e.map(i=>[i.key,oe(t,i.key)]).filter(([i,s])=>JSON.stringify(s)!==JSON.stringify(oe(n,i))),Tr=(e,n,t)=>{let i=t===!1&&n.type==="boolean"&&!n.default?void 0:t;return e.map(s=>Bd(n,s)?Oi(s,n.key,i):s)},tg=(e,n,t,i)=>{let s=Kd.find(r=>r.key===t);!s||i===ln||t==="duration"&&!i||(e.pages=e.pages.map(r=>n.includes(r.id)?Tr([r],s,i)[0]:r))},ig=(e,n,t,i)=>{let s=e.displays.find(o=>o.id===n);if(!s)return!1;if(i)return s.playlist.push(...t.filter(o=>!s.playlist.some(l=>l.page===o)).map(o=>({page:o}))),!0;let r=s.playlist.filter(o=>!t.includes(o.page));if(!r.length)return!1;for(let o of r)o.follows&&t.includes(o.follows)&&delete o.follows;return s.playlist=r,!0},on=class extends z{constructor(){super(...arguments);this.ids=[];this.note=""}change(t,i,s){for(let[r,o]of Ar(t,i,s))this.mutate(l=>tg(l,this.ids,r,o),`bulk:${r}:${this.ids.join()}`)}toggle(t,i,s){let r=!0;this.mutate(o=>{r=ig(o,t,this.ids,s)},`bulk-on:${t}:${s}`),this.note=r?"":a("\u201E{name}\u201C braucht mindestens eine Seite.",{name:i})}render(){let t=this.config,i=t.pages.filter(r=>this.ids.includes(r.id));if(!i.length)return g;let s=t.displays.flatMap(r=>r.playlist).filter(r=>r.duration&&this.ids.includes(r.page)).length;return p`
      <section>
        <h3>${a("Zu sehen auf")}</h3>
        <div class="chips">
          ${t.displays.map(r=>{let o=i.filter(d=>r.playlist.some(c=>c.page===d.id)).length,l=o===i.length?"true":o?"mixed":"false";return p`<button role="checkbox" aria-checked=${l} class=${l} @click=${()=>this.toggle(r.id,r.name,o<i.length)}>
              <i aria-hidden="true"></i>${r.name}<small>${o} / ${i.length}</small>
            </button>`})}
        </div>
        ${this.note?p`<p class="hint" role="alert">${this.note}</p>`:g}
      </section>
      ${eg.map(([r,o])=>{let{fields:l,value:d}=_r(i,Kd.filter(c=>Xm(r)(c)&&(c.key!=="no_fixed"||!!t.fixed?.length)));return l.length?p`<section>
              <h3>${o()}</h3>
              <af-form
                .hass=${this.hass}
                .fields=${l}
                .value=${d}
                @value-changed=${c=>{c.stopPropagation(),c.target===c.currentTarget&&c.detail?.value&&this.change(l,d,c.detail.value)}}
              ></af-form>
              ${r==="run"&&s?p`<p class="hint">
                    ${a("Eigene Dauer auf einem Display: {n}\xD7 \u2013 sie gilt dort weiter.",{n:s})}
                    <button class="small" @click=${()=>this.mutate(c=>c.displays.forEach(h=>h.playlist.forEach(u=>this.ids.includes(u.page)&&delete u.duration)))}>${a("Eigene Dauer entfernen")}</button>
                  </p>`:g}
            </section>`:g})}`}};on.properties={hass:{attribute:!1},config:{attribute:!1},ids:{attribute:!1},mutate:{attribute:!1},note:{state:!0}},on.styles=_`
    :host {
      display: grid;
      gap: 28px;
    }
    section {
      display: grid;
      gap: 12px;
    }
    h3 {
      margin: 0;
      font-size: 15px;
      font-weight: 600;
    }
    .hint {
      margin: 0;
      font-size: 13px;
      line-height: 1.45;
      color: var(--s-mute);
    }
    .chips {
      display: flex;
      flex-wrap: wrap;
      gap: 8px;
    }
    button {
      display: inline-flex;
      align-items: center;
      gap: 8px;
      min-height: 44px;
      padding: 0 14px;
      border: 1px solid var(--s-line);
      border-radius: 12px;
      font: inherit;
      color: inherit;
      background: var(--s-card);
      cursor: pointer;
    }
    button.small {
      min-height: 32px;
      margin-left: 6px;
      padding: 0 10px;
      border-radius: 9px;
    }
    button small {
      color: var(--s-mute);
      font-variant-numeric: tabular-nums;
    }
    i {
      width: 16px;
      height: 16px;
      box-sizing: border-box;
      border: 1.5px solid var(--s-mute);
      border-radius: 5px;
    }
    .true i {
      border-color: var(--s-acc);
      background: var(--s-acc);
    }
    .mixed i {
      border-color: var(--s-acc);
      background: linear-gradient(var(--s-acc), var(--s-acc)) center / 8px 2px no-repeat;
    }
    button:focus-visible {
      outline: 2px solid var(--s-acc);
      outline-offset: 2px;
    }
  `;customElements.get("af-bulk-pages")||customElements.define("af-bulk-pages",on);var zr=e=>{let n=e.playlist.map(t=>t.page);return n.filter(t=>n.indexOf(t)===n.lastIndexOf(t))},jd=(e,n,t)=>{let i=t.map(s=>e.find(r=>n(r)===s)).filter(s=>s!==void 0);return e.map(s=>t.includes(n(s))?i.shift():s)},Vd=e=>e.displays.filter(n=>{let t=zr(n).filter(i=>e.pages.some(s=>s.id===i));return e.pages.filter(i=>t.includes(i.id)).map(i=>i.id).join()!==t.join()}),Dr=(e,n)=>{let t=e.displays.find(i=>i.id===n);t&&(e.pages=jd(e.pages,i=>i.id,[...new Set(t.playlist.map(i=>i.page))]));for(let i of e.displays){let s=zr(i);i.playlist=jd(i.playlist,r=>r.page,e.pages.map(r=>r.id).filter(r=>s.includes(r)))}},Ud=(e,n,t)=>{if(![n,t].every(r=>Number.isInteger(r)&&e.pages[r])||n===t)return!1;let i=e.pages[n].id;e.pages.splice(t,0,...e.pages.splice(n,1));let s=e.pages.map(r=>r.id);for(let{playlist:r,...o}of e.displays){let l=m=>r.findIndex(b=>b.page===m);if(l(i)<0)continue;let[d]=r.splice(l(i),1),c=zr({...o,playlist:r}),h=s.slice(0,t).reverse().find(m=>c.includes(m)),u=s.slice(t+1).find(m=>c.includes(m));r.splice(t===0?0:t===s.length-1?r.length:h?l(h)+1:u?l(u):r.length,0,d)}return!0};var dn=class extends z{constructor(){super(...arguments);this.highlight="";this.editing=!1;this.typed="";this.note=""}firstUpdated(){this.hass?.callWS({type:"ambiframe/pin"}).then(t=>this.length=t?.length??0).catch(()=>this.note=a("Daf\xFCr muss Home Assistant einmal neu gestartet werden."))}updated(t){t.has("highlight")&&this.highlight.startsWith("pin.")&&this.scrollIntoView?.({block:"center"})}async set(t){try{this.length=(await this.hass.callWS({type:"ambiframe/pin/set",pin:t})).length,this.editing=!1,this.typed="",this.note=t?a("Die PIN gilt ab sofort auf allen Displays."):a("Die PIN ist entfernt.")}catch(i){this.note=a("Fehlgeschlagen: {error}",{error:te(i)})}}render(){let t=/^\d{4,8}$/.test(this.typed),i=this.length===0||this.editing;return p`<h3>${a("PIN")}</h3>
      <p class="hint">${a("Fragt am Display nach, bevor jemand den Kinder- oder G\xE4ste-Modus verl\xE4sst oder ein Schloss \xF6ffnet. Sie h\xE4lt Kinder und G\xE4ste auf, ersetzt aber keine Benutzerrechte in Home Assistant.")}</p>
      ${this.length===void 0?g:i?p`<form
              @submit=${s=>{s.preventDefault(),t&&this.set(this.typed)}}
            >
              <input
                type="text"
                inputmode="numeric"
                autocomplete="off"
                maxlength="8"
                aria-label=${a("Neue PIN")}
                placeholder=${a("4 bis 8 Ziffern")}
                .value=${this.typed}
                @input=${s=>this.typed=s.target.value.trim()}
              />
              <button class="main" ?disabled=${!t}>${a("PIN setzen")}</button>
              ${this.editing?p`<button type="button" @click=${()=>(this.editing=!1,this.typed="")}>${a("Abbrechen")}</button>`:g}
            </form>`:p`<div class="set">
              <span>${$("lock")}${a("PIN mit {n} Ziffern gesetzt",{n:this.length})}</span>
              <button @click=${()=>(this.editing=!0,this.note="")}>${a("\xC4ndern")}</button>
              <button @click=${()=>{this.set(null)}}>${a("Entfernen")}</button>
            </div>`}
      ${this.note?p`<p class="hint" role="status">${this.note}</p>`:g}
      ${this.length?p`<af-form
            .hass=${this.hass}
            .fields=${si}
            .value=${this.config}
            .highlight=${this.highlight}
            @value-changed=${s=>{s.stopPropagation();let r=s.detail?.value?.pin;r&&this.mutate(o=>{o.pin=r})}}
          ></af-form>`:g}`}};dn.properties={hass:{attribute:!1},config:{attribute:!1},mutate:{attribute:!1},highlight:{},length:{state:!0},editing:{state:!0},typed:{state:!0},note:{state:!0}},dn.styles=_`
    :host {
      display: grid;
      gap: 12px;
      margin-top: 24px;
    }
    h3 {
      margin: 0;
      font-size: 15px;
      font-weight: 600;
    }
    .hint {
      margin: 0;
      font-size: 13px;
      line-height: 1.45;
      color: var(--s-mute);
    }
    form,
    .set {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      gap: 10px;
    }
    .set span {
      display: inline-flex;
      align-items: center;
      gap: 8px;
      margin-right: auto;
      font-weight: 600;
    }
    .set svg {
      width: 18px;
      height: 18px;
    }
    input,
    button {
      min-height: 44px;
      padding: 0 16px;
      border: 1px solid var(--s-line);
      border-radius: 12px;
      font: inherit;
      color: inherit;
      background: var(--s-card);
    }
    input {
      width: 170px;
      box-sizing: border-box;
      font-variant-numeric: tabular-nums;
      letter-spacing: 0.08em;
    }
    input::placeholder {
      letter-spacing: normal;
    }
    button {
      cursor: pointer;
    }
    button.main {
      border-color: var(--s-acc);
      background: color-mix(in srgb, var(--s-acc) 16%, var(--s-card));
      font-weight: 600;
    }
    button:disabled {
      opacity: 0.5;
      cursor: default;
    }
    :is(input, button):focus-visible {
      outline: 2px solid var(--s-acc);
      outline-offset: 2px;
    }
  `;customElements.get("af-pin-editor")||customElements.define("af-pin-editor",dn);var cn=class extends z{constructor(){super(...arguments);this.ids=[];this.pics=new Map;this.note=""}firstUpdated(){this.load()}async load(){let t=this.hass,i=await t?.callWS({type:"ambiframe/photos/hidden"}).catch(()=>[]);if(!t||!i?.length)return;this.ids=[...i].reverse();let s=[this.config.photos,...this.config.displays.map(c=>c.photos)],r=["icloud","google"].flatMap(c=>[...new Set(s.map(h=>h?.[c]))].filter(Boolean).map(h=>({type:`ambiframe/photos/${c}`,url:h}))),o=(await Promise.all(r.map(c=>t.callWS(c).catch(()=>[])))).flat(),l=new Map(o.map(c=>[go(c),c.url.replace(/=w\d+-h\d+$/,"=w400-h400")])),d=await Promise.all(this.ids.map(async c=>c.startsWith("media-source://")?[c,await t.callWS({type:"media_source/resolve_media",media_content_id:c}).then(h=>h.url,()=>null)]:[c,l.get(c)??(/^(https?:\/)?\//.test(c)?c:null)]));this.pics=new Map(d)}async back(t){try{await this.hass.callWS({type:"ambiframe/photos/hide",photo:t,on:!1}),this.ids=this.ids.filter(i=>i!==t),this.note=a("Das Foto kommt wieder")}catch(i){this.note=a("Fehlgeschlagen: {error}",{error:te(i)})}}render(){return!this.ids.length&&!this.note?g:p`${this.ids.length?p`<h3>${a("Ausgeblendete Fotos ({n})",{n:this.ids.length})}</h3>`:g}
      <div class="grid">
        ${this.ids.map(t=>{let i=this.pics.get(t);return p`<figure>
            ${i?p`<img src=${i} alt="" loading="lazy" />`:p`<span class="none">${i===null?a("nicht mehr im Album"):g}</span>`}
            <button @click=${()=>{this.back(t)}}>${$("eye")}${a("Wieder zeigen")}</button>
          </figure>`})}
      </div>
      ${this.note?p`<p role="status">${this.note}</p>`:g}`}};cn.properties={hass:{attribute:!1},config:{attribute:!1},ids:{state:!0},pics:{state:!0},note:{state:!0}},cn.styles=_`
    h3 {
      margin: 18px 0 10px;
      font-size: 15px;
      font-weight: 600;
    }
    .grid {
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(150px, 1fr));
      gap: 12px;
      max-height: 420px;
      overflow-y: auto;
    }
    figure {
      margin: 0;
      border: 1px solid var(--s-line);
      border-radius: 12px;
      overflow: hidden;
      background: var(--s-card);
    }
    img,
    .none {
      display: grid;
      place-items: center;
      width: 100%;
      height: 110px;
      box-sizing: border-box;
      padding: 0 10px;
      object-fit: cover;
      text-align: center;
      font-size: 13px;
      color: var(--s-mute);
    }
    img {
      padding: 0;
    }
    button {
      display: flex;
      align-items: center;
      justify-content: center;
      gap: 8px;
      width: 100%;
      min-height: 44px;
      border: 0;
      border-top: 1px solid var(--s-line);
      background: none;
      color: inherit;
      font: inherit;
      font-size: 14px;
      cursor: pointer;
    }
    button:focus-visible {
      outline: 2px solid var(--s-acc);
      outline-offset: -3px;
    }
    svg {
      width: 18px;
      height: 18px;
    }
    p {
      margin: 8px 0 0;
      font-size: 13px;
      color: var(--s-mute);
    }
  `;customElements.get("af-hidden-photos")||customElements.define("af-hidden-photos",cn);var Zd="https://raw.githubusercontent.com/diggi-85/ambiframe/main/gallery/",ng="https://github.com/diggi-85/ambiframe/discussions",qd={page:["mdi:file-document-outline","Seite"],style:["mdi:palette-outline","Stil"],moment:["mdi:bell-ring-outline","Moment"]},pn=class extends z{constructor(){super(...arguments);this.error="";this.paste=!1}connectedCallback(){super.connectedCallback(),this.items||this.load()}async load(){try{let t=await fetch(`${Zd}index.json`,{cache:"no-cache"});if(!t.ok)throw new Error(String(t.status));this.items=(await t.json()).items??[]}catch{this.items=[],this.error=a("Die Galerie ist gerade nicht erreichbar \u2013 Dateien und Texte lassen sich trotzdem laden.")}}emit(t,i){this.dispatchEvent(new CustomEvent("import",{detail:{text:t,name:i}}))}async take(t){if(/^[\w-]+\.ya?ml$/.test(t.file))try{let i=await fetch(Zd+t.file,{cache:"no-cache"});if(!i.ok)throw new Error(String(i.status));this.emit(await i.text(),t.name)}catch{this.error=a("\u201E{name}\u201C lie\xDF sich nicht laden.",{name:t.name})}}render(){return p`
      <h2>${a("Galerie")}</h2>
      <p class="muted">${a("Seiten, Stile und Momente von anderen \xFCbernehmen. Fremde Entit\xE4ten tauschst du danach gegen deine eigenen; gespeichert wird erst mit \u201ESpeichern\u201C.")}</p>
      <div class="row">
        <button @click=${async()=>{let t=await Qt();t!==null&&this.emit(t)}}>${C("mdi:file-upload-outline")} ${a("Datei laden \u2026")}</button>
        <button @click=${()=>this.paste=!this.paste}>${C("mdi:clipboard-text-outline")} ${a("Text einf\xFCgen")}</button>
        <a class="btn" href=${ng} target="_blank" rel="noopener">${C("mdi:share-variant-outline")} ${a("Eigenes teilen (GitHub)")}</a>
      </div>
      ${this.paste?p`<textarea placeholder="ambiframe_page: …"></textarea>
            <div class="row"><button @click=${()=>this.emit(this.renderRoot.querySelector("textarea").value)}>${a("\xDCbernehmen")}</button></div>`:g}
      ${this.error?p`<p class="muted">${this.error}</p>`:g}
      ${this.items===void 0?p`<p class="muted">${a("L\xE4dt \u2026")}</p>`:p`<div class="grid">
            ${this.items.map(t=>p`<div class="card">
                <div class="head">${C(qd[t.kind]?.[0]??"info")}<span>${t.name}</span></div>
                <span class="kind">${a(qd[t.kind]?.[1]??"Seite")}${t.author?` \xB7 ${t.author}`:""}</span>
                ${t.description?p`<span class="muted">${t.description}</span>`:g}
                <div><button @click=${()=>this.take(t)}>${a("\xDCbernehmen")}</button></div>
              </div>`)}
          </div>`}
    `}};pn.properties={items:{state:!0},error:{state:!0},paste:{state:!0}},pn.styles=_`
    :host {
      display: block;
      padding: 24px;
      max-width: 1100px;
      margin: 0 auto;
      color: var(--s-ink);
    }
    .ic {
      flex: none;
      width: 20px;
      height: 20px;
    }
    h2 {
      font-size: 18px;
      margin: 0 0 6px;
    }
    .muted {
      color: var(--s-mute);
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
      border: 1px solid var(--s-line);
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
      background: var(--s-card);
      border: 1px solid var(--s-line);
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
      color: var(--s-mute);
    }
  `;I("af-gallery-view",pn);function un([e,n,t]){let i={pages:{added:a("Seite \u201E{name}\u201C neu",{name:t}),removed:a("Seite \u201E{name}\u201C gel\xF6scht",{name:t}),changed:a("Seite \u201E{name}\u201C ge\xE4ndert",{name:t})},displays:{added:a("Display \u201E{name}\u201C neu",{name:t}),removed:a("Display \u201E{name}\u201C entfernt",{name:t}),changed:a("Display \u201E{name}\u201C ge\xE4ndert",{name:t})},events:{added:a("Moment \u201E{name}\u201C neu",{name:t}),removed:a("Moment \u201E{name}\u201C gel\xF6scht",{name:t}),changed:a("Moment \u201E{name}\u201C ge\xE4ndert",{name:t})}};return i[e]?i[e][n]:e==="design"?a("Aussehen ge\xE4ndert"):e==="photos"?a("Fotos ge\xE4ndert"):a("Weitere Einstellungen ge\xE4ndert")}var hn=class extends z{constructor(){super(...arguments);this.error=""}connectedCallback(){super.connectedCallback(),this.load()}async load(){try{this.items=await this.hass?.callWS({type:"ambiframe/config/versions"})??[]}catch{this.items=[],this.error=a("Den Verlauf gibt es nach einem Neustart von Home Assistant.")}}async restore(t){try{let i=await this.hass.callWS({type:"ambiframe/config/version",n:t});this.dispatchEvent(new CustomEvent("restore",{detail:i}))}catch{this.error=a("Diese Fassung ist nicht mehr im Verlauf.")}}when(t){return t?new Date(t).toLocaleString(be(),{weekday:"short",day:"numeric",month:"short",hour:"2-digit",minute:"2-digit"}):a("vor Beginn des Verlaufs")}render(){let t=this.items;return p`<h2>${a("Verlauf")}</h2>
      <p class="muted">${a("Die letzten Fassungen deiner Einstellungen. \u201EZur\xFCckholen\u201C l\xE4dt eine Fassung in den Entwurf \u2013 g\xFCltig wird sie erst mit \u201ESpeichern\u201C.")}</p>
      ${this.error?p`<p class="muted">${this.error}</p>`:g}
      ${t===void 0?g:t.length?p`<ol>
              ${t.map((i,s)=>p`<li class="version">
                  <span><span class="when">${this.when(i.at)}</span>${i.user?` \xB7 ${i.user}`:""}${s===0?p`<span class="now">${a("gilt gerade")}</span>`:g}</span>
                  ${s>0?p`<button @click=${()=>this.restore(i.n)}>${C("mdi:history")}${a("Zur\xFCckholen")}</button>`:g}
                  ${i.changes.length?p`<ul>
                        ${i.changes.slice(0,6).map(r=>p`<li>${un(r)}</li>`)}
                        ${i.changes.length>6?p`<li>${a("\u2026 und {n} weitere",{n:i.changes.length-6})}</li>`:g}
                      </ul>`:g}
                </li>`)}
            </ol>`:this.error?g:p`<p class="muted">${a("Noch nichts gespeichert.")}</p>`}`}};hn.properties={hass:{attribute:!1},items:{state:!0},error:{state:!0}},hn.styles=_`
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
  `;I("af-versions-view",hn);var Ie=()=>es(e=>{let n=e;n&&!n.open&&queueMicrotask(()=>n.isConnected&&!n.open&&n.showModal?.())}),Ce=_`
  dialog {
    width: min(620px, calc(100vw - 24px));
    max-height: min(84vh, 860px);
    box-sizing: border-box;
    padding: 0;
    border: 1px solid var(--s-line);
    border-radius: 18px;
    background: var(--s-card);
    color: var(--s-ink);
    font-size: 14px;
    box-shadow: 0 24px 70px rgba(0, 0, 0, 0.45);
    overflow: hidden;
  }
  dialog[open] {
    display: flex;
    flex-direction: column;
  }
  dialog::backdrop {
    background: rgba(0, 0, 0, 0.45);
  }
  .dhead {
    display: flex;
    align-items: center;
    gap: 12px;
    padding: 18px 12px 12px 24px;
  }
  .dhead h2 {
    flex: 1;
    margin: 0;
    font-size: 20px;
    font-weight: 600;
  }
  .dbody {
    flex: 1;
    min-height: 0;
    overflow: auto;
    padding: 0 24px 16px;
  }
  .dbody p {
    margin: 0 0 14px;
    line-height: 1.5;
    color: var(--s-mute);
  }
  .dfoot {
    display: flex;
    flex-wrap: wrap;
    justify-content: flex-end;
    gap: 10px;
    padding: 14px 24px;
    border-top: 1px solid var(--s-line);
  }
  dialog button {
    font: inherit;
    min-height: 40px;
    padding: 8px 16px;
    border: 1px solid var(--s-line);
    border-radius: 10px;
    background: none;
    color: inherit;
    cursor: pointer;
  }
  dialog button.primary {
    border-color: var(--s-acc);
    background: var(--s-acc);
    color: var(--s-on-acc);
    font-weight: 600;
  }
  dialog button.danger {
    color: var(--s-bad);
  }
  dialog button.x {
    display: grid;
    place-items: center;
    min-width: 44px;
    min-height: 44px;
    padding: 0;
    border: 0;
  }
  dialog button.x .ic {
    width: 20px;
    height: 20px;
  }
  dialog button:disabled {
    opacity: 0.45;
    cursor: default;
  }
  dialog :focus-visible {
    outline: 2px solid var(--s-acc);
    outline-offset: 2px;
  }
`;var Lr=6,mn=class extends z{constructor(){super(...arguments);this.changes=[];this.conflict=!1;this.open=new Set}send(t,i){this.dispatchEvent(new CustomEvent(t,{detail:i}))}render(){return p`<dialog aria-labelledby="title" ${Ie()} @cancel=${()=>this.send("close")}>
      <div class="dhead">
        <h2 id="title">${a("Noch nicht gespeichert")}</h2>
        <button class="x" aria-label=${a("Schlie\xDFen")} @click=${()=>this.send("close")}>${$("close")}</button>
      </div>
      <div class="dbody">
        ${this.conflict?p`<p class="conflict">${a("Inzwischen wurde anderswo gespeichert. Die Liste vergleicht mit dem neuen Stand \u2013 \u201ESpeichern\u201C \xFCberschreibt ihn.")}</p>`:g}
        ${this.changes.length?p`<ul>
              ${this.changes.map(t=>{let i=this.open.has(t)||t.details.length<=Lr+1;return p`<li class="change ${t.kind}">
                  <div class="title"><span>${t.title}</span>${t.go?p`<button @click=${()=>this.send("go",t.go)}>${a("Zeigen")}</button>`:g}</div>
                  ${t.details.length?p`<ul class="details">
                        ${(i?t.details:t.details.slice(0,Lr)).map(s=>p`<li><b>${s.label}</b>${s.to!==void 0?p`<span><s>${s.from}</s> → <ins>${s.to}</ins></span>`:g}</li>`)}
                      </ul>
                      ${i?g:p`<button class="more" @click=${()=>this.open=new Set([...this.open,t])}>${a("{n} weitere zeigen",{n:t.details.length-Lr})}</button>`}`:g}
                </li>`})}
            </ul>`:p`<p>${a("Nichts, was man sieht: Nur die Schreibweise der Konfiguration ist anders.")}</p>`}
      </div>
      <div class="dfoot">
        <button class="danger" @click=${()=>this.send("discard")}>${a("Alles verwerfen")}</button>
        <button class="primary" @click=${()=>this.send("save")}>${a("Speichern")}</button>
      </div>
    </dialog>`}};mn.properties={changes:{attribute:!1},conflict:{type:Boolean},open:{state:!0}},mn.styles=[Ce,_`
    ul {
      list-style: none;
      margin: 0;
      padding: 0;
    }
    .change {
      padding: 12px 0;
      border-top: 1px solid var(--s-line);
    }
    .change:first-child {
      border-top: 0;
    }
    .title {
      display: flex;
      align-items: center;
      gap: 10px;
      font-weight: 600;
    }
    .title::before {
      content: "";
      flex: none;
      width: 8px;
      height: 8px;
      border-radius: 50%;
      background: var(--s-warn);
    }
    .added .title::before {
      background: var(--s-ok);
    }
    .removed .title::before {
      background: var(--s-bad);
    }
    .title span {
      flex: 1;
      min-width: 0;
      overflow-wrap: anywhere;
    }
    .title button {
      min-height: 32px;
      padding: 4px 12px;
      font-size: 13px;
      font-weight: 400;
    }
    .details {
      margin: 6px 0 0 18px;
      display: grid;
      gap: 4px;
    }
    .details li {
      display: flex;
      flex-wrap: wrap;
      gap: 2px 10px;
      color: var(--s-mute);
      overflow-wrap: anywhere;
    }
    .details b {
      font-weight: 400;
      color: var(--s-ink);
    }
    .details s {
      opacity: 0.75;
    }
    .details ins {
      text-decoration: none;
      color: var(--s-ink);
      font-weight: 600;
    }
    .more {
      min-height: 32px;
      padding: 4px 0;
      border: 0;
      color: var(--s-acc-ink);
      font-size: 13px;
    }
    .dbody p.conflict {
      color: var(--s-ink);
      padding: 10px 14px;
      border-radius: 10px;
      background: color-mix(in srgb, var(--s-warn) 16%, transparent);
    }
  `];I("af-changes",mn);var Yd=e=>a(U.find(n=>n.id===e)?.name??e),gn=class extends z{constructor(){super(...arguments);this.display="";this.portrait=!1;this.theme="";this.page="";this.pair=[];this.built=new Map}get ids(){return it().flatMap(([,t])=>t)}willUpdate(t){if((t.has("config")||t.has("display"))&&this.built.clear(),this.pair.length)return;let i=(it().find(([s])=>s===tt)?.[1]??this.ids).find(s=>s!==this.theme);this.pair=[this.theme,i??this.theme]}choose(t,i){this.pair=this.pair.map((s,r)=>r===t?i:s)}step(t,i){let s=this.ids;this.choose(t,s[(s.indexOf(this.pair[t])+i+s.length)%s.length])}get pages(){return(this.config?.pages??[]).filter(t=>t.background?.type!=="photo"&&!t.theme&&t.widgets.length)}configFor(t){return this.built.has(t)||this.built.set(t,this.withTheme(t)),this.built.get(t)}renderSide(t){let i=this.pair[t],s=t?a("Rechter Stil"):a("Linker Stil");return p`<section class="side" aria-label=${s}>
      <div class="pick">
        <button title=${a("Vorheriger Stil")} aria-label=${`${s}: ${a("Vorheriger Stil")}`} @click=${()=>this.step(t,-1)}>${$("back")}</button>
        <select aria-label=${s} .value=${i} @change=${r=>this.choose(t,r.target.value)}>
          ${it().map(([r,o])=>p`<optgroup label=${a(r)}>${o.map(l=>p`<option value=${l} ?selected=${l===i}>${Yd(l)}</option>`)}</optgroup>`)}
        </select>
        <button title=${a("N\xE4chster Stil")} aria-label=${`${s}: ${a("N\xE4chster Stil")}`} @click=${()=>this.step(t,1)}>${$("forward")}</button>
      </div>
      <div class="screen ${this.portrait?"portrait":""}">
        <af-display preview .hass=${this.hass} .config=${this.configFor(i)} display-id=${this.display} .fixedPage=${this.shownPage??null} .modeOverride=${this.mode}></af-display>
      </div>
      <button class="take ${i===this.theme?"":"primary"}" ?disabled=${i===this.theme} @click=${()=>this.dispatchEvent(new CustomEvent("pick",{detail:i}))}>
        ${i===this.theme?a("Dein jetziger Stil"):a("\u201E{name}\u201C \xFCbernehmen",{name:Yd(i)})}
      </button>
    </section>`}get shownPage(){let t=this.pages;return(t.find(i=>i.id===this.page)??t[0])?.id}render(){let t=this.pages;return p`<dialog aria-labelledby="ct" ${Ie()} @close=${()=>this.dispatchEvent(new CustomEvent("close"))}>
      <div class="dhead">
        <h2 id="ct">${a("Zwei Stile vergleichen")}</h2>
        <button class="x" aria-label=${a("Schlie\xDFen")} @click=${()=>this.renderRoot.querySelector("dialog")?.close()}>${$("close")}</button>
      </div>
      <div class="dbody">
        <div class="bar">
          ${t.length>1?p`<label>${a("Seite")}
                <select @change=${i=>this.page=i.target.value}>
                  ${t.map(i=>p`<option value=${i.id} ?selected=${i.id===this.shownPage}>${i.name}</option>`)}
                </select></label>`:g}
          <div class="seg">
            ${[[void 0,"Automatisch"],["light","Hell"],["dark","Dunkel"]].map(([i,s])=>p`<button aria-pressed=${this.mode===i?"true":"false"} @click=${()=>this.mode=i}>${a(s)}</button>`)}
          </div>
        </div>
        <div class="two">${this.renderSide(0)} ${this.renderSide(1)}</div>
      </div>
    </dialog>`}};gn.properties={hass:{attribute:!1},config:{attribute:!1},display:{},portrait:{type:Boolean},theme:{},page:{},mode:{},withTheme:{attribute:!1},pair:{state:!0}},gn.styles=[Ce,_`
    dialog {
      width: min(1320px, calc(100vw - 24px));
      max-height: calc(100vh - 24px);
    }
    .bar {
      display: flex;
      flex-wrap: wrap;
      gap: 10px 16px;
      align-items: center;
      margin-bottom: 16px;
    }
    .bar label {
      display: flex;
      align-items: center;
      gap: 8px;
      min-width: 0;
      color: var(--s-mute);
    }
    .seg {
      display: flex;
      border: 1px solid var(--s-line);
      border-radius: 10px;
      overflow: hidden;
    }
    .seg button {
      border: 0;
      border-radius: 0;
    }
    .seg button[aria-pressed="true"] {
      background: var(--s-acc);
      color: var(--s-on-acc);
    }
    select {
      min-width: 0;
      max-width: 100%;
      min-height: 40px;
      padding: 0 10px;
      border: 1px solid var(--s-line);
      border-radius: 10px;
      background: var(--s-bg);
      color: var(--s-ink);
      font: inherit;
    }
    .two {
      display: grid;
      grid-template-columns: repeat(2, minmax(0, 1fr));
      gap: 20px;
    }
    .side {
      display: grid;
      gap: 12px;
      align-content: start;
      margin: 0;
    }
    .pick {
      display: grid;
      grid-template-columns: auto minmax(0, 1fr) auto;
      gap: 6px;
    }
    .pick button {
      display: grid;
      place-items: center;
      width: 40px;
      padding: 0;
    }
    .pick .ic {
      width: 18px;
      height: 18px;
    }
    .screen {
      position: relative;
      aspect-ratio: 16 / 10;
      border-radius: 12px;
      overflow: hidden;
      background: #000;
    }
    .screen.portrait {
      aspect-ratio: 10 / 16;
      max-height: 56vh;
      justify-self: center;
    }
    .screen af-display {
      position: absolute;
      inset: 0;
      pointer-events: none;
    }
    .take:disabled {
      opacity: 1;
      color: var(--s-mute);
    }
    /* Handy: untereinander, jeder so breit wie der Schirm */
    @media (max-width: 760px) {
      .two {
        grid-template-columns: minmax(0, 1fr);
      }
      .dbody {
        padding: 0 16px 16px;
      }
    }
  `];I("af-style-compare",gn);var Ys=6e4,sg=45*Ys,ag=100,Qd=2*Ys,rg=1500,og={list:()=>a("In der Runde dran"),chain:()=>a("Folgt auf die Seite davor"),boost:()=>a("Gerade wichtig \u2013 kommt nach jeder anderen wieder"),slot:()=>a("Feste Uhrzeit"),night:()=>a("Nachtmodus")},lg=(e,n)=>{let t=new Map;for(let s of e){let r=t.get(s.page)??{page:s.page,count:0,bands:[]};t.set(s.page,r),r.count++;let o=r.bands.at(-1),l=s.why==="slot";o&&!l&&!r.slot&&s.at-o[1]<=sg?o[1]=s.end:r.bands.push([s.at,s.end]),r.slot=l}let i=s=>n.includes(s)?n.indexOf(s):n.length;return[...t.values()].sort((s,r)=>i(s.page)-i(r.page)).map(({page:s,count:r,bands:o})=>({page:s,count:r,bands:o}))},fn=class extends z{constructor(){super(...arguments);this.display="";this.at=Date.now();this.playing=!1;this.noHistory=!1;this.steps=[];this.rows=[];this.from=po(new Date).getTime();this.timer=0;this.shownAt=0;this.pct=t=>(t-this.from)/Nt*100}connectedCallback(){super.connectedCallback(),this.load()}disconnectedCallback(){super.disconnectedCallback(),this.stop()}get to(){return this.from+Nt}async load(){await this.updateComplete;let t=this.hass,i=Date.now(),{plain:s,attrs:r}=Ro(this.config,this.display);try{let[o,l]=await Promise.all([$a(t,i-Nt,s,!1),$a(t,i-Nt,r,!0)]),d={...o,...l};this.world=Mo(new Fo(t,d),t,Object.keys(d),i)}catch{this.noHistory=!0,this.world=Wn(t)}}willUpdate(t){!this.world||!(t.has("world")||t.has("config")||t.has("display"))||(this.steps=Po(this.config,this.display,this.world,this.from,this.to),this.rows=lg(this.steps,this.list.map(i=>i.page)))}get list(){return this.config?.displays.find(t=>t.id===this.display)?.playlist??[]}nameOf(t){return this.config?.pages.find(i=>i.id===t)?.name??(t===No?a("Nachtuhr"):t)}stop(){clearInterval(this.timer),this.playing=!1}play(){if(this.playing)return this.stop();this.at>=this.to-Qd&&(this.at=this.from),this.playing=!0,this.timer=window.setInterval(()=>{this.at=Math.min(this.to-1,this.at+Qd),this.at>=this.to-1&&this.stop()},ag)}jump(t){let i=this.steps.filter(s=>s.page===t);this.stop(),this.at=(i.find(s=>s.at>this.at)??i[0]).at}stepAt(){let t=this.steps.findIndex(i=>i.at>this.at);return(t<0?this.steps.length:t)-1}preview(t){return t!==this.shown&&(!this.playing||Date.now()-this.shownAt>=rg)&&(this.shown=t,this.shownAt=Date.now()),this.shown}renderBody(){let t=this.stepAt(),i=this.steps[t],s=this.config.displays.find(c=>c.id===this.display)?.orientation==="portrait",r=new Set(this.steps.map(c=>c.page)),o=this.list.filter((c,h)=>!r.has(c.page)&&this.list.findIndex(u=>u.page===c.page)===h),l=this.steps.slice(t+1,t+4).map(c=>this.nameOf(c.page)),d=ho(new Date(this.at));return p`
      <div class="now">
        <div class="screen ${s?"portrait":""}">
          <af-display preview .hass=${this.hass} .config=${this.config} display-id=${this.display} .fixedPage=${this.preview(i?.page)??null}></af-display>
        </div>
        <div>
          <div class="time">${d}</div>
          <div class="name">${i?this.nameOf(i.page):a("keine Seite")}</div>
          <p>${i?og[i.why]?.():a("Keine Seite erf\xFCllt gerade ihre Bedingung.")}</p>
          ${l.length?p`<p>${a("Danach: {pages}",{pages:l.join(" \xB7 ")})}</p>`:g}
          <button class="play" @click=${this.play}>${$(this.playing?"pause":"play")} ${this.playing?a("Anhalten"):a("Tag abspielen")}</button>
        </div>
      </div>
      <div class="scrub">
        <div class="row">
          <span></span>
          <input
            type="range"
            min="0"
            max="1439"
            aria-label=${a("Uhrzeit")}
            aria-valuetext=${`${d}, ${i?this.nameOf(i.page):a("keine Seite")}`}
            .value=${String(Math.floor((this.at-this.from)/Ys))}
            @input=${c=>(this.stop(),this.at=this.from+Number(c.target.value)*Ys)}
          />
          <span></span>
          <span></span>
          <div class="hours" aria-hidden="true">${[0,3,6,9,12,15,18,21,24].map(c=>p`<span>${c}</span>`)}</div>
        </div>
      </div>
      <div class="dbody">
        <div class="rows">
          ${this.rows.map(c=>p`<div class="row ${i?.page===c.page?"on":""}">
              <button title=${a("Zum n\xE4chsten Mal springen")} @click=${()=>this.jump(c.page)}>${this.nameOf(c.page)}</button>
              <div class="track">${c.bands.map(([h,u])=>p`<i style="left:${this.pct(h)}%;width:${this.pct(u)-this.pct(h)}%"></i>`)}</div>
              <span class="count">${a("{n}\xD7",{n:c.count})}</span>
            </div>`)}
          ${this.rows.length?p`<div class="cursor" style="--f:${(this.at-this.from)/Nt}"></div>`:g}
        </div>
        ${o.length?p`<h3>${a("Kommt heute nicht ({n})",{n:o.length})}</h3>
              <ul class="never">
                ${o.map(c=>p`<li><b>${this.nameOf(c.page)}</b><span>${Hn(this.config,this.display,c,this.world,this.at)}</span></li>`)}
              </ul>`:g}
        <p>
          ${this.noHistory?a("Gerechnet mit deinen Regeln. Der Verlauf ist nicht lesbar, darum gelten den ganzen Tag die Zust\xE4nde von jetzt."):a("Gerechnet mit deinen Regeln und den Zust\xE4nden der letzten 24 Stunden. Nach jetzt gilt also, was gestern um diese Zeit war.")}
          ${a("Momente, Antippen und Pausen kommen dazu.")}
        </p>
      </div>`}render(){return p`<dialog aria-labelledby="dt" ${Ie()} @close=${()=>this.dispatchEvent(new CustomEvent("close"))}>
      <div class="dhead">
        <h2 id="dt">${a("Ein Tag im Zeitraffer")}</h2>
        <button class="x" aria-label=${a("Schlie\xDFen")} @click=${()=>this.renderRoot.querySelector("dialog")?.close()}>${$("close")}</button>
      </div>
      ${this.world?this.renderBody():p`<div class="dbody"><p role="status">${a("Rechne den Tag durch \u2026")}</p></div>`}
    </dialog>`}};fn.properties={hass:{attribute:!1},config:{attribute:!1},display:{},at:{state:!0},playing:{state:!0},world:{state:!0}},fn.styles=[Ce,_`
    dialog {
      width: min(1080px, calc(100vw - 24px));
      height: min(860px, calc(100vh - 24px));
      max-height: none;
      --name: 170px;
      --count: 48px;
      --gap: 12px;
    }
    .now {
      display: grid;
      grid-template-columns: minmax(0, 340px) minmax(0, 1fr);
      gap: 24px;
      align-items: center;
      padding: 0 24px 16px;
    }
    .screen {
      position: relative;
      aspect-ratio: 16 / 10;
      border-radius: 12px;
      overflow: hidden;
      background: #000;
    }
    .screen.portrait {
      aspect-ratio: 10 / 16;
      max-height: 300px;
      justify-self: center;
    }
    .screen af-display {
      position: absolute;
      inset: 0;
      pointer-events: none;
    }
    .now p {
      margin: 4px 0 0;
      color: var(--s-mute);
      line-height: 1.45;
    }
    .time {
      font-size: 40px;
      font-weight: 300;
      line-height: 1.1;
      font-variant-numeric: tabular-nums;
    }
    .name {
      font-size: 18px;
      font-weight: 600;
      overflow-wrap: anywhere;
    }
    .play {
      display: inline-flex;
      align-items: center;
      gap: 8px;
      margin-top: 14px;
    }
    .play .ic {
      width: 18px;
      height: 18px;
    }
    .row {
      display: grid;
      grid-template-columns: var(--name) minmax(0, 1fr) var(--count);
      gap: var(--gap);
      align-items: center;
    }
    .scrub {
      padding: 0 24px 8px;
      border-bottom: 1px solid var(--s-line);
    }
    /* Der Griff steht mittig über seiner Uhrzeit: die Leiste ragt links und rechts um den halben Griff heraus */
    input[type="range"] {
      width: calc(100% + 16px);
      margin: 0 -8px;
      height: 32px;
      accent-color: var(--s-acc);
    }
    .hours {
      display: flex;
      justify-content: space-between;
      font-size: 12px;
      color: var(--s-mute);
      font-variant-numeric: tabular-nums;
    }
    .hours span {
      width: 0;
      display: flex;
      justify-content: center;
    }
    .rows {
      position: relative;
      padding: 8px 0;
    }
    .rows .row {
      min-height: 30px;
    }
    .cursor {
      position: absolute;
      inset-block: 0;
      width: 2px;
      margin-left: -1px;
      background: var(--s-acc);
      pointer-events: none;
      left: calc(var(--name) + var(--gap) + (100% - var(--name) - var(--count) - 2 * var(--gap)) * var(--f));
    }
    dialog .rows button {
      min-height: 30px;
      padding: 0;
      border: 0;
      border-radius: 4px;
      text-align: left;
      overflow: hidden;
      text-overflow: ellipsis;
      white-space: nowrap;
    }
    .rows .on button {
      font-weight: 600;
      color: var(--s-acc);
    }
    .track {
      position: relative;
      height: 12px;
      border-radius: 6px;
      background: var(--s-bg);
      overflow: hidden;
    }
    .track i {
      position: absolute;
      inset-block: 0;
      min-width: 3px;
      border-radius: 3px;
      background: var(--s-mute);
    }
    .on .track i {
      background: var(--s-acc);
    }
    .count {
      font-size: 12px;
      text-align: right;
      color: var(--s-mute);
      font-variant-numeric: tabular-nums;
    }
    h3 {
      margin: 16px 0 8px;
      font-size: 15px;
      font-weight: 600;
    }
    .never {
      margin: 0 0 16px;
      padding: 0;
      list-style: none;
    }
    .never li {
      display: flex;
      flex-wrap: wrap;
      gap: 2px 10px;
      padding: 6px 0;
      border-top: 1px solid var(--s-line);
    }
    .never span {
      color: var(--s-mute);
    }
    @media (max-width: 760px) {
      dialog {
        --name: 96px;
        --count: 34px;
        --gap: 8px;
      }
      .now {
        grid-template-columns: minmax(0, 1fr);
        gap: 12px;
        padding: 0 16px 12px;
      }
      .screen {
        max-height: 24vh;
        width: auto;
        justify-self: center;
        height: 24vh;
      }
      .time {
        font-size: 28px;
      }
      .play {
        margin-top: 8px;
      }
      .scrub {
        padding: 0 16px 8px;
      }
      .dbody {
        padding: 0 16px 16px;
      }
      .rows .row {
        font-size: 13px;
      }
      .hours span:nth-child(even) {
        visibility: hidden;
      }
    }
  `];I("af-day-view",fn);var dg=e=>e<90?a("{n} s",{n:e}):e<5400?a("{n} min",{n:Math.round(e/60)}):a("{n} h",{n:(e/3600).toLocaleString(be(),{maximumFractionDigits:1})}),bn=class extends z{constructor(){super(...arguments);this.display="";this.days=7;this.error=""}connectedCallback(){super.connectedCallback(),this.updateComplete.then(()=>this.load(this.days))}async load(t){this.days=t;try{let i=await this.hass.callWS({type:"ambiframe/stats",days:t});this.days===t&&(this.stats=i)}catch{this.error=a("Die Statistik gibt es nach einem Neustart von Home Assistant.")}}open(t){this.dispatchEvent(new CustomEvent("open-page",{detail:t}))}renderBody(t){let i=this.config,s=u=>i.pages.find(m=>m.id===u)?.name??u,r=t.displays[this.display]??{},o=Object.entries(r).filter(([u])=>i.pages.some(m=>m.id===u)).sort((u,m)=>m[1][0]-u[1][0]||m[1][1]-u[1][1]),l=Math.max(1,...o.map(([,[u]])=>u)),d=i.displays.find(u=>u.id===this.display)?.playlist??[],c=d.filter((u,m)=>!r[u.page]&&d.findIndex(b=>b.page===u.page)===m),h=Wn(this.hass);return p`
      <div class="seg" role="group" aria-label=${a("Zeitraum")}>
        ${[[1,a("Heute")],[7,a("7 Tage")],[30,a("30 Tage")]].map(([u,m])=>p`<button class=${this.days===u?"on":""} aria-pressed=${this.days===u?"true":"false"} @click=${()=>{this.load(u)}}>${m}</button>`)}
      </div>
      ${o.length?p`<ul>
              ${o.map(([u,[m,b]])=>p`<li class="row">
                  <button title=${a("Seite bearbeiten")} @click=${()=>this.open(u)}>${s(u)}</button>
                  <div class="track"><i style="width:${m/l*100}%"></i></div>
                  <span class="num">${a("{n}\xD7",{n:m.toLocaleString(be())})}</span>
                  <span class="num mute">${dg(b)}</span>
                </li>`)}
            </ul>
            ${c.length?p`<h3>${a("Lief nicht ({n})",{n:c.length})}</h3>
                  <ul class="never">
                    ${c.map(u=>p`<li>
                        <button title=${a("Seite bearbeiten")} @click=${()=>this.open(u.page)}>${s(u.page)}</button>
                        <span class="mute">${Hn(i,this.display,u,h,Date.now(),a("d\xFCrfte kommen, war aber noch nicht dran"))}</span>
                      </li>`)}
                  </ul>`:g}
            <p>
              ${a("Gez\xE4hlt seit {date}. Zeigen mehrere Ger\xE4te dasselbe Display, z\xE4hlt eines davon.",{date:new Date(`${t.since}T12:00`).toLocaleDateString(be(),{day:"numeric",month:"long"})})}
              ${c.length?a("Bei den Seiten, die nicht liefen, steht der Grund von jetzt gerade."):g}
            </p>`:p`<p>${a("Noch keine Zahlen f\xFCr diesen Zeitraum. Sobald das Display l\xE4uft, z\xE4hlt Home Assistant mit.")}</p>`}
    `}render(){return p`<dialog aria-labelledby="st" ${Ie()} @close=${()=>this.dispatchEvent(new CustomEvent("close"))}>
      <div class="dhead">
        <h2 id="st">${a("Seitenstatistik")}</h2>
        <button class="x" aria-label=${a("Schlie\xDFen")} @click=${()=>this.renderRoot.querySelector("dialog")?.close()}>${$("close")}</button>
      </div>
      <div class="dbody">${this.error?p`<p role="alert">${this.error}</p>`:this.stats?this.renderBody(this.stats):p`<p role="status">${a("L\xE4dt \u2026")}</p>`}</div>
    </dialog>`}};bn.properties={hass:{attribute:!1},config:{attribute:!1},display:{},days:{state:!0},stats:{state:!0},error:{state:!0}},bn.styles=[Ce,_`
    dialog {
      width: min(760px, calc(100vw - 24px));
    }
    .seg {
      display: inline-flex;
      margin-bottom: 14px;
      border: 1px solid var(--s-line);
      border-radius: 10px;
      overflow: hidden;
    }
    dialog .seg button {
      border: 0;
      border-radius: 0;
    }
    dialog .seg button:focus-visible {
      outline-offset: -3px;
    }
    dialog .seg .on {
      background: var(--s-acc);
      color: var(--s-on-acc);
    }
    dialog .seg .on:focus-visible {
      outline-color: var(--s-on-acc);
    }
    ul {
      margin: 0 0 18px;
      padding: 0;
      list-style: none;
    }
    .row {
      display: grid;
      grid-template-columns: minmax(0, 190px) minmax(0, 1fr) 56px 64px;
      gap: 12px;
      align-items: center;
      min-height: 32px;
    }
    dialog li button {
      min-height: 30px;
      padding: 0;
      border: 0;
      border-radius: 4px;
      text-align: left;
      overflow: hidden;
      text-overflow: ellipsis;
      white-space: nowrap;
    }
    dialog li button:hover {
      text-decoration: underline;
    }
    .track {
      height: 12px;
      border-radius: 6px;
      background: var(--s-bg);
      overflow: hidden;
    }
    .track i {
      display: block;
      height: 100%;
      min-width: 3px;
      border-radius: 6px;
      background: var(--s-acc);
    }
    .num {
      text-align: right;
      font-variant-numeric: tabular-nums;
    }
    .mute {
      color: var(--s-mute);
    }
    h3 {
      margin: 0 0 6px;
      font-size: 15px;
      font-weight: 600;
    }
    .never li {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      gap: 0 10px;
      padding: 4px 0;
      border-top: 1px solid var(--s-line);
    }
    .never button {
      font-weight: 600;
    }
    @media (max-width: 600px) {
      .row {
        grid-template-columns: minmax(0, 104px) minmax(0, 1fr) 44px 52px;
        gap: 8px;
        font-size: 13px;
      }
    }
  `];I("af-stats-view",bn);var Qs="https://github.com/diggi-85/ambiframe",Jd="ambiframe_star";var Ir=(e,n)=>e.callWS({type:"frontend/set_user_data",key:Jd,value:n}),Xd=async(e,n=Date.now())=>{try{let{value:t}=await e.callWS({type:"frontend/get_user_data",key:Jd});if(!t)return await Ir(e,{since:n,days:0}),!1;if(n-t.since<18144e5)return!1;let i=new Date(n).toDateString();return t.last===i?!0:t.days>=3?!1:(await Ir(e,{...t,days:t.days+1,last:i}),!0)}catch{return!1}},ec=e=>Ir(e,{since:0,days:3}).catch(()=>{});var cg=e=>`${Qs}/issues/new?${new URLSearchParams({template:"bug.yml",version:e.version,ha:e.ha})}`,yn=class extends z{constructor(){super(...arguments);this.error="";this.copied=null}connectedCallback(){super.connectedCallback(),this.updateComplete.then(async()=>{try{this.report=await this.hass.callWS({type:"ambiframe/bugreport"})}catch{this.error=a("Den Bericht gibt es nach einem Neustart von Home Assistant.")}})}async copy(){try{await navigator.clipboard.writeText(this.report.text),this.copied=!0}catch{this.renderRoot.querySelector("textarea").select(),this.copied=!!document.execCommand?.("copy")}}renderBody(t){return p`<div class="dbody">
        <p>${a("Dieser Bericht hilft beim Finden des Fehlers. Darin stehen Fassungen, Anzahlen, Stil und Sprache, die Art der Ger\xE4te mit Bildschirmgr\xF6\xDFe und Fehlermeldungen des Browsers. Namen, Entit\xE4ten, Adressen und eigene Texte fehlen. Von selbst wird nichts verschickt.")}</p>
        <textarea readonly aria-label=${a("Bericht")} .value=${t.text}></textarea>
        <ol>
          <li>${a("Bericht kopieren.")}</li>
          <li>${a("Formular auf GitHub \xF6ffnen und kurz beschreiben, was passiert. Daf\xFCr brauchst du dort ein kostenloses Konto.")}</li>
          <li>${a("Den Bericht unten bei \u201EDiagnostics \xB7 Diagnose\u201C einf\xFCgen. Was du absendest, ist \xF6ffentlich.")}</li>
        </ol>
      </div>
      <div class="dfoot">
        <span role="status">${this.copied===null?g:this.copied?a("Kopiert."):a("Der Text ist markiert \u2013 bitte selbst kopieren.")}</span>
        <button class="primary" @click=${this.copy}>${a("Bericht kopieren")}</button>
        <a href=${cg(t)} target="_blank" rel="noopener noreferrer">${a("Formular \xF6ffnen")}</a>
      </div>`}render(){return p`<dialog aria-labelledby="br" ${Ie()} @close=${()=>this.dispatchEvent(new CustomEvent("close"))}>
      <div class="dhead">
        <h2 id="br">${a("Fehler melden")}</h2>
        <button class="x" aria-label=${a("Schlie\xDFen")} @click=${()=>this.renderRoot.querySelector("dialog")?.close()}>${$("close")}</button>
      </div>
      ${this.report?this.renderBody(this.report):p`<div class="dbody"><p role=${this.error?"alert":"status"}>${this.error||a("L\xE4dt \u2026")}</p></div>`}
    </dialog>`}};yn.properties={hass:{attribute:!1},report:{state:!0},error:{state:!0},copied:{state:!0}},yn.styles=[Ce,_`
    dialog {
      width: min(720px, calc(100vw - 24px));
    }
    textarea {
      display: block;
      width: 100%;
      height: min(38vh, 340px);
      box-sizing: border-box;
      margin-bottom: 14px;
      padding: 12px 14px;
      border: 1px solid var(--s-line);
      border-radius: 10px;
      background: var(--s-bg);
      color: var(--s-ink);
      font: 12.5px/1.55 ui-monospace, SFMono-Regular, Menlo, monospace;
      resize: vertical;
    }
    ol {
      margin: 0;
      padding-left: 20px;
      line-height: 1.6;
    }
    .dfoot {
      align-items: center;
    }
    .dfoot span {
      flex: 1;
      min-width: 160px;
      color: var(--s-mute);
    }
    a {
      display: inline-flex;
      align-items: center;
      min-height: 40px;
      box-sizing: border-box;
      padding: 8px 16px;
      border: 1px solid var(--s-line);
      border-radius: 10px;
      color: inherit;
      text-decoration: none;
    }
  `];I("af-bug-report",yn);var ic=[...ti("light"),...ti("dark")],pg={key:"design.theme",label:"Stil",type:"select",options:Oe.map(e=>[e.id,e.name])},hg={key:"design.presets",label:"Eigene Stile",type:"conditions"},ug={key:"design.home_ticker",label:"Laufband f\xFCr Zuhause",type:"conditions"},mg=[{key:"events",label:"Momente",type:"conditions"},{key:"room",label:"Raum",type:"conditions"},{key:"profile",label:"Profil",type:"conditions"}],gg=["design.transition","design.motion","design.chart_motion","design.ambient"],tc=e=>gg.some(n=>e.key.startsWith(n)),nc=[{name:"Aussehen",step:"aussehen",fields:[pg,...[...bt,...ve].filter(e=>!tc(e)),...Hi,...ic,hg]},{name:"Bewegung",step:"bewegung",fields:[...[...ve,...bt].filter(tc),...vt,...ft]},{name:"Laufb\xE4nder",step:"laufband",fields:[ug,...Bi,...Ki]},{name:"Fotos & KI",step:"technik",fields:[...kt,...yt]},{name:"Bedienung",step:"steuerung",fields:[...ni,...si]}],sc=e=>[...se(e),...mg,..._e,...wt(e),...xt,...$t,...Gi,...ai,...ii,...ve,...vt,...ft,...ic,...Hi];var ac=e=>!!e&&typeof e=="object"&&!Array.isArray(e),Cr=(e,n)=>JSON.stringify(e)===JSON.stringify(n),kn=(e,n,t="")=>Cr(e,n)?[]:(ac(e)||e===void 0)&&(ac(n)||n===void 0)?[...new Set([...Object.keys(e??{}),...Object.keys(n??{})])].flatMap(i=>kn(e?.[i],n?.[i],t?`${t}.${i}`:i)):[t],fg=/url|link|icloud|google|token|passw|ssid|address|latitude|longitude/i,rc=(e,n,t,i)=>{if(fg.test(e.key)||typeof n=="string"&&/^https?:/.test(n))return;if(Array.isArray(n))return a("{n} ausgew\xE4hlt",{n:n.length});if(e.type==="boolean")return n??e.default??!1?a("an"):a("aus");if(e.type==="select"){let o=(typeof e.options=="function"?e.options(t):e.options).find(([l])=>l===n);return o?Ln(o[1]):n===void 0?a("Standard"):String(n)}if(n===void 0)return"placeholder"in e&&e.placeholder&&e.type!=="entity"?a(e.placeholder):e.type==="multi"||e.type==="entities"?a("{n} ausgew\xE4hlt",{n:0}):a("leer");if(e.type==="entity")return ye(i,String(n));if(!["text","number","color","icon"].includes(e.type))return;let s=String(n);return s.length>40?`${s.slice(0,38)}\u2026`:s},Or=(e,n)=>!!e.label&&(n===e.key||n.startsWith(`${e.key}.`)),lc=(e,n,t,i,s)=>[...new Set(n.map(r=>e.find(o=>Or(o,r))?.key))].flatMap(r=>{let o=e.filter(h=>h.key===r&&h.label);if(!o.length)return[];let l=o.find(h=>!h.when||h.when(i))??o[0],[d,c]=[rc(l,oe(t,l.key),t,s),rc(l,oe(i,l.key),i,s)];return d===void 0||c===void 0||d===c?[{label:a(l.label)}]:[{label:a(l.label),from:d,to:c}]}),ea=(e,n,t,i,s=[])=>{let r=kn(n,t).filter(o=>!s.some(l=>o===l||o.startsWith(`${l}.`)));return[...lc(e,r,n,t,i),...r.some(o=>!e.some(l=>Or(l,o)))?[{label:a("Weitere Einstellungen")}]:[]]},bg=["id","type","x","y","w","h","portrait"],yg=e=>({...e,key:`options.${e.key}`,when:void 0,...e.type==="select"&&typeof e.options=="function"&&{options:n=>e.options(n.options??{})}}),dc=(e,n,t)=>{let s=[...[...(He[n.type]??[]).filter(o=>!o.when||o.when(n.options??{})),...He[n.type]??[],...mt].map(yg),...vs,...ws,...xs,{key:"show_if",label:"Nur anzeigen wenn \u2026",type:"conditions"},{key:"displays",label:"Displays",type:"conditions"},{key:"private",label:"Privat",type:"boolean"}],r=o=>`${o.w} \xD7 ${o.h}`;return[...e.x!==n.x||e.y!==n.y?[{label:a("Platz")}]:[],...r(e)!==r(n)?[{label:a("Gr\xF6\xDFe"),from:r(e),to:r(n)}]:[],...Cr(e.portrait,n.portrait)?[]:[{label:a("Platz im Hochformat")}],...ea(s,e,n,t,bg)]},Xs=e=>a(N[e.type]?.name??e.type),kg=(e,n,t)=>{let i=new Map((e.widgets??[]).map(r=>[r.id,r])),s=new Set((n.widgets??[]).map(r=>r.id));return[...ea([...le,...gt],e,n,t,["id","widgets"]),...(n.widgets??[]).flatMap(r=>{let o=i.get(r.id);return o?dc(o,r,t).map(l=>({...l,label:`${Xs(r)}: ${l.label}`})):[{label:a("Kachel \u201E{name}\u201C neu",{name:Xs(r)})}]}),...(e.widgets??[]).filter(r=>!s.has(r.id)).map(r=>({label:a("Kachel \u201E{name}\u201C gel\xF6scht",{name:Xs(r)})}))]},vg=(e,n,t,i,s)=>{let r=k=>(k.playlist??[]).map(v=>v.page),[o,l]=[r(e),r(n)],d=(k,v)=>[...new Set(k)].filter(x=>k.filter(E=>E===x).length>v.filter(E=>E===x).length),c=k=>k.map(i).join(", "),[h,u]=[d(l,o),d(o,l)],m=k=>r(k).filter(v=>!h.includes(v)&&!u.includes(v)),b=k=>new Map((k.playlist??[]).map(v=>[v.page,v])),[f,w]=[b(e),b(n)],y=[...new Set(m(n))].filter(k=>kn(f.get(k),w.get(k)).length);return[...h.length?[{label:a("Seiten dazu: {list}",{list:c(h)})}]:[],...u.length?[{label:a("Seiten entfernt: {list}",{list:c(u)})}]:[],...m(e).join()!==m(n).join()?[{label:a("Reihenfolge der Seiten")}]:[],...y.length?[{label:a("Wann und wie oft: {list}",{list:c(y)})}]:[],...ea(sc(t),e,n,s,["id","playlist"])]},Js=(e=[],n=[],t,i,s,r)=>{let[o,l]=[new Map(e.map(c=>[c.id,c])),new Map(n.map(c=>[c.id,c]))],d=c=>c.map(h=>h.id).filter(h=>o.has(h)&&l.has(h)).join(`
`);return[...n.flatMap(c=>{let h=o.get(c.id);if(!h)return[{title:t(c,"added"),kind:"added",details:[],go:s(c)}];let u=Cr(h,c)?[]:i(h,c);return u.length?[{title:t(c,"changed"),kind:"changed",details:u,go:s(c)}]:[]}),...e.filter(c=>!l.has(c.id)).map(c=>({title:t(c,"removed"),kind:"removed",details:[]})),...d(e)!==d(n)?[{title:r,kind:"changed",details:[]}]:[]]},oc={rooms:["R\xE4ume und Ger\xE4te zum Bedienen","steuerung"],templates:["Eigene Vorlagen","inhalte"],holidays:["Feiertage","inhalte"],sounds:["Eigene T\xF6ne","technik"]},Fr=(e,n,t)=>{let i=c=>(n.pages.find(h=>h.id===c)??e.pages.find(h=>h.id===c))?.name??c,s=[...Js(e.pages,n.pages,(c,h)=>un(["pages",h,c.name]),(c,h)=>kg(c,h,t),c=>({page:c.id}),a("Reihenfolge der Seiten")),...Js(e.displays,n.displays,(c,h)=>un(["displays",h,c.name]),(c,h)=>vg(c,h,n,i,t),c=>({display:c.id}),a("Reihenfolge der Displays")),...Js(e.events,n.events,(c,h)=>un(["events",h,c.name||c.title||c.id]),(c,h)=>ea([...Ke(n),...Ss],c,h,t,["id"]),c=>({event:c.id}),a("Reihenfolge der Momente")),...Js(e.fixed,n.fixed,(c,h)=>`${a("Feste Kachel \u201E{name}\u201C",{name:Xs(c)})} ${h==="added"?a("neu"):h==="removed"?a("entfernt"):a("ge\xE4ndert")}`,(c,h)=>dc(c,h,t),c=>({page:n.pages[0]?.id,tile:c.id}),a("Reihenfolge der festen Kacheln"))],r=c=>Object.fromEntries(Object.entries(c).filter(([h])=>!["pages","displays","events","fixed","version","setup_complete",...Object.keys(oc)].includes(h))),[o,l]=[r(e),r(n)],d=kn(o,l);for(let c of nc){let h=d.filter(u=>c.fields.some(m=>Or(m,u)));d=d.filter(u=>!h.includes(u)),h.length&&s.push({title:a("Alle Displays: {what}",{what:a(c.name)}),kind:"changed",details:lc(c.fields,h,o,l,t),go:{step:c.step}})}for(let[c,[h,u]]of Object.entries(oc))kn(e[c],n[c]).length&&s.push({title:a("Alle Displays: {what}",{what:a(h)}),kind:"changed",details:[],go:{step:u}});return d.length&&s.push({title:a("Weitere Einstellungen ge\xE4ndert"),kind:"changed",details:[]}),s},cc=e=>e.reduce((n,t)=>n+Math.max(1,t.details.length),0);var Nr="ambiframe-studio-draft",ta=e=>{let n=5381;for(let t=0;t<e.length;t++)n=(n*33^e.charCodeAt(t))>>>0;return`${e.length}-${n.toString(36)}`},pc=e=>{try{localStorage.setItem(Nr,JSON.stringify(e))}catch{}},ia=()=>{try{localStorage.removeItem(Nr)}catch{}},hc=e=>{try{let n=JSON.parse(localStorage.getItem(Nr)??"null");if(n?.user===e&&Array.isArray(n.config?.pages)&&Array.isArray(n.config.displays)&&Array.isArray(n.config.events))return n}catch{}};var na=[{id:"ipad10",name:"iPad (10./11. Gen.)",w:1180,h:820,approx:!0},{id:"ipadmini",name:"iPad mini",w:1133,h:744,approx:!0},{id:"ipadpro11",name:"iPad Pro 11\u2033",w:1210,h:834,approx:!0},{id:"ipadpro13",name:"iPad Pro / Air 13\u2033",w:1376,h:1032,approx:!0},{id:"taba9plus",name:"Galaxy Tab A9+",w:1280,h:800,approx:!0},{id:"taba9",name:"Galaxy Tab A9",w:1005,h:600,approx:!0},{id:"tabs9fe",name:"Galaxy Tab S9 FE",w:1152,h:720,approx:!0},{id:"firehd8",name:"Fire HD 8 / Lenovo M8",w:962,h:601,approx:!0},{id:"firehd10",name:"Fire HD 10 / Lenovo M10",w:1280,h:800,approx:!0},{id:"firemax11",name:"Fire Max 11",w:1333,h:800,approx:!0},{id:"echoshow15",name:"Echo Show 15",w:1920,h:1080,approx:!0},{id:"shellyxl",name:"Shelly Wall Display XL",w:1280,h:752},{id:"shellyx2i",name:"Shelly Wall Display X2i",w:720,h:1440},{id:"shellyx1i",name:"Shelly Wall Display X1i (4\u2033)",w:480,h:480,approx:!0},{id:"nspanel86",name:"SONOFF NSPanel Pro 86",w:480,h:480},{id:"nspanel120",name:"SONOFF NSPanel Pro 120",w:375,h:667},{id:"panel7",name:"7\u2033-Wandpanel (1024\xD7600)",w:1024,h:600,approx:!0},{id:"rpi2",name:"Raspberry Pi Touch Display 2",w:1280,h:720},{id:"tv",name:"Fernseher (Full HD)",w:1920,h:1080}],uc=["nspanel86","nspanel120","shellyx2i","taba9","ipad10","tv"],mc=(e,n)=>e.w===e.h||e.h>e.w===n?{w:e.w,h:e.h}:{w:e.h,h:e.w};var wg=new Set("sensor binary_sensor weather camera calendar light switch media_player person device_tracker input_boolean input_number input_select input_text input_datetime input_button cover climate vacuum fan lock button event image todo zone sun alarm_control_panel automation script scene select number update ai_task water_heater humidifier siren valve lawn_mower text time date schedule counter timer group remote".split(" ")),xg=/^([a-z_]+)\.[a-z0-9_]+$/,sa=(e,n=new Set)=>{if(typeof e=="string"){let t=xg.exec(e);t&&wg.has(t[1])&&n.add(e)}else if(Array.isArray(e))for(let t of e)sa(t,n);else if(e&&typeof e=="object")for(let[t,i]of Object.entries(e))t!=="perform"&&sa(i,n);return n},$g=15,Mr=(e,n,t={},i,s)=>{let r=[],o=n?.states??{},l=Object.keys(o).length>0,d=new Map,c,h=v=>(c??=new Set(Object.values(n?.entities??{}).flatMap(x=>x.device_id&&o[x.entity_id]&&o[x.entity_id].state!=="unavailable"?[x.device_id]:[])),c.has(v)),u=new Set([...sa([...e.pages.map(v=>v.show_if),...fi(e).map(v=>v.show_if)])].map(v=>n?.entities?.[v]?.device_id)),m=(v,x,E)=>{if(l)for(let D of sa(v)){let j=o[D];if(j&&j.state!=="unavailable")continue;let ee=j&&n?.entities?.[D]?.device_id||void 0,ha=ee&&!h(ee),Zc=j?ee?ha?u.has(ee)?"info":"warn":j.attributes.restored?"warn":"info":"warn":"error",Ur=ha?ee:D,ua=d.get(Ur)??{level:Zc,device:ha?ee:void 0,wheres:[],go:E};ua.wheres.includes(x)||ua.wheres.push(x),d.set(Ur,ua)}};for(let v of e.pages){m([v.show_if,v.background],a("Seite \u201E{name}\u201C",{name:v.name}),{tab:"seiten",pageId:v.id});for(let x of v.widgets)m([x.options,x.show_if,x.tap_action,x.hold_action],a("Seite \u201E{name}\u201C",{name:v.name}),{tab:"seiten",pageId:v.id,widgetId:x.id})}for(let v of l?e.pages:[])for(let x of v.widgets)x.type==="agenda"&&x.options.add&&x.options.calendars?.length&&!fo(n,x.options.calendars).length&&r.push({level:"warn",text:a("Seite \u201E{name}\u201C: Keiner der Kalender nimmt Eintr\xE4ge vom Display an",{name:v.name}),go:{tab:"seiten",pageId:v.id,widgetId:x.id}});for(let v of e.fixed??[])m([v.options,v.show_if,v.tap_action,v.hold_action],a("Feste Kachel \u201E{name}\u201C",{name:a(N[v.type]?.name??v.type)}),{tab:"seiten",pageId:e.pages[0]?.id,widgetId:v.id});for(let v of e.events)v.enabled!==!1&&m(v,a("Ereignis \u201E{name}\u201C",{name:v.name||v.title||v.id}),{tab:"ereignisse",eventId:v.id});for(let v of e.displays)m([v.night,v.watchdog,v.playlist],a("Display \u201E{name}\u201C",{name:v.name}),{tab:"wiedergabe",displayId:v.id}),v.watchdog?.app&&n?.services?.notify&&!n.services.notify[v.watchdog.app]&&r.push({level:"warn",text:a("\u201E{name}\u201C: Die HA-App zum Neuladen gibt es nicht mehr \u2013 w\xE4hle sie neu aus",{name:v.name}),go:{tab:"wiedergabe",displayId:v.id}});let b=e.displays.filter(v=>v.touch==="control");if(b.length&&l){let v=n?.areas??{};for(let x of e.rooms??[]){let E={tab:"wiedergabe",displayId:(b.find(ee=>ee.room===x.id)??b[0]).id,touch:!0},D=Pn(n,x),j=x.entities.filter(ee=>!o[ee]);j.length&&r.push({level:"error",text:a("Raum \u201E{name}\u201C: {list} gibt es nicht (mehr)",{name:D,list:j.join(", ")}),go:E}),Object.keys(v).length&&!v[x.id]&&r.push({level:"warn",text:a("Raum \u201E{name}\u201C: Den Bereich gibt es in Home Assistant nicht mehr",{name:D}),go:E})}for(let x of b)x.room&&!e.rooms?.some(E=>E.id===x.room&&E.entities.length)&&r.push({level:"warn",text:a("Display \u201E{name}\u201C: F\xFCr seinen Raum ist nichts zum Bedienen ausgew\xE4hlt",{name:x.name}),go:{tab:"wiedergabe",displayId:x.id,touch:!0}})}m(e.summary,a("KI-Zusammenfassung"),{tab:"design"});for(let[v,x]of d){let E=x.wheres.length>2?`${x.wheres.slice(0,2).join(", ")} \u2026`:x.wheres.join(", ");r.push({level:x.level,text:x.device?a("\u201E{name}\u201C ist aus oder nicht erreichbar \u2013 {where}",{name:n?.devices?.[v]?.name_by_user||n?.devices?.[v]?.name||v,where:E}):x.level==="error"?a("{id} gibt es nicht (mehr) \u2013 {where}",{id:v,where:E}):a("{id} ist nicht verf\xFCgbar \u2013 {where}",{id:v,where:E}),go:x.go})}let f=Date.now();for(let v of Object.keys(t).length?e.displays:[]){let x=t[v.id],E={tab:"wiedergabe",displayId:v.id};if(!x||!x.online&&!x.last_seen){r.push({level:"warn",text:a("Display \u201E{name}\u201C ist mit keinem Ger\xE4t verbunden",{name:v.name}),go:E});continue}if(!x.online&&x.last_seen&&f-new Date(x.last_seen).getTime()>$g*6e4){let D=Math.round((f-new Date(x.last_seen).getTime())/36e5);r.push({level:"warn",text:D>=1?a("Display \u201E{name}\u201C meldet sich seit {n} h nicht",{name:v.name,n:D}):a("Display \u201E{name}\u201C meldet sich nicht",{name:v.name}),go:E})}for(let D of x.clients){D.safe?r.push({level:"warn",text:a("\u201E{name}\u201C ist im Notfallmodus: {reason}",{name:D.name,reason:a(D.safe)}),go:E}):s&&D.version&&D.version!==s&&r.push({level:"info",text:a("\u201E{name}\u201C hat noch eine \xE4ltere Version",{name:D.name}),go:E});let j=bo(D.health?.log??[]);j&&r.push({level:"warn",text:a("\u201E{name}\u201C wird etwa alle {n} Minuten von au\xDFen neu geladen \u2013 in Fully \u201EAuto Reload\u201C, in der HA-App oder am Ger\xE4t pr\xFCfen",{name:D.name,n:j}),go:E})}}let w=new Set;for(let v of e.displays){for(let x of v.playlist)w.add(x.page);v.night?.page&&w.add(v.night.page)}for(let v of e.events)v.page&&w.add(v.page);for(let v of fi(e))for(let x of[v.tap_action,v.hold_action])x?.page&&w.add(x.page);for(let v of e.pages)w.has(v.id)||r.push({level:"info",text:a("Seite \u201E{name}\u201C wird nirgends gezeigt",{name:v.name}),go:{tab:"seiten",pageId:v.id}});e.pages.some(v=>v.background.type==="photo"&&w.has(v.id))&&i&&(!((i.folder??0)+(i.icloud??0))&&!e.photos.google&&Fn(e.photos)==="none"?r.push({level:"error",text:a("Der Bilderrahmen hat keine Fotos (eigene Quellen leer, keine Platzhalter)"),go:{tab:"design"}}):e.photos.folder&&i.folder===0&&r.push({level:"warn",text:a("Der Fotoordner ist leer oder fehlt"),go:{tab:"design"}}),e.photos.icloud&&i.icloud===0&&r.push({level:"warn",text:a("Das iCloud-Album liefert keine Fotos"),go:{tab:"design"}})),e.summary?.enabled&&l&&!e.summary.ai_task&&!Object.keys(o).some(v=>v.startsWith("ai_task."))&&r.push({level:"warn",text:a("KI-Zusammenfassung ist an, aber es gibt keine KI (ai_task) in Home Assistant"),go:{tab:"design"}});let k={error:0,warn:1,info:2};return r.sort((v,x)=>k[v.level]-k[x.level])};var gc={run:"Wenn {name} l\xE4uft",running:"Wenn {name} l\xE4uft",playing:"Wenn {name} spielt",finished:"Wenn {name} fertig ist",complete:"Wenn {name} fertig ist",completed:"Wenn {name} fertig ist",done:"Wenn {name} fertig ist",open:"Wenn {name} aufgeht",closed:"Wenn {name} zugeht",home:"Wenn {name} nach Hause kommt",not_home:"Wenn {name} das Haus verl\xE4sst",unlocked:"Wenn {name} aufgeschlossen wird",locked:"Wenn {name} abgeschlossen wird",below_horizon:"Wenn die Sonne untergeht",above_horizon:"Wenn die Sonne aufgeht",rainy:"Wenn es regnet",pouring:"Wenn es stark regnet",snowy:"Wenn es schneit",lightning:"Wenn es gewittert"},vn={alarm:"Vollbild",live:"Bild-im-Bild",info:"Hinweis",page:"Seite zeigen",media:"Musik-Cover",effect:"Anlass-Animation"},fc={alarm:"bell",live:"cam",info:"info",media:"music",page:"page",effect:"sparkle",control:"carousel"},Sg={next:"n\xE4chste Seite",prev:"vorherige Seite",pause:"anhalten oder weiter",page:"zu \u201E{page}\u201C springen"},hi=(e,n)=>n?e?.states[n]?.attributes.friendly_name??n.split(".").pop().replace(/_/g," "):"\u2026",Pr=(e,n,t)=>{let i=n?e?.states[n]:void 0;try{return i&&e?.formatEntityState?.(i,t)||t}catch{return t}},Rr=(e,n)=>{if(n.kind==="media")return a("Wenn Musik l\xE4uft");let t=n.entities?.length??0,i=hi(e,n.entity)+(t&&n.kind!=="page"?` ${a("(oder {n} weitere)",{n:t})}`:""),s=n.entity??"",r=n.to??"on",o=["door","window","garage_door","opening"].includes(String(e?.states[s]?.attributes.device_class));return r==="*"?a("Wenn {name} sich meldet",{name:i}):s.startsWith("calendar.")&&r==="on"?a("Wenn in \u201E{name}\u201C ein Termin beginnt",{name:i}):r==="on"?a(o?"Wenn {name} aufgeht":/^(binary_sensor|event)\./.test(s)?"Wenn {name} ausl\xF6st":"Wenn {name} angeht",{name:i}):r==="off"?a(o?"Wenn {name} zugeht":"Wenn {name} ausgeht",{name:i}):gc[r]?a(gc[r],{name:i}):a("Wenn {name} \u201E{state}\u201C meldet",{name:i,state:Pr(e,n.entity,r)})},wn=(e,n,t=[],i=!1)=>{let s=Rr(e,n),r=n.kind==="control"?a(Sg[n.action??"next"],{page:t.find(l=>l.id===n.page)?.name??"\u2026"}):a(vn[n.kind]??n.kind),o=n.sound?a(" mit Ton"):"";return i&&vn[n.kind]?`${s}${o}`:`${s}, ${a("dann {what}",{what:r})}${o}`};var xn=e=>li.find(n=>n.id===e),yc=[{label:"An der T\xFCr",ids:["klingel","bewegung","post","zuhause"]},{label:"Im Haushalt",ids:["waesche","muell","strom","fenster","heizung","markise","rolladen","garage"]},{label:"F\xFCr dich",ids:["musik","geburtstag","warnung","nacht"]},{label:"Selbst bestimmen",ids:["eigen","seite","taste"]}],kc={bewegung:["binary_sensor"],geburtstag:["calendar"],zuhause:["person","device_tracker"]},aa=new Set(["fenster","rolladen"]),Eg={person:["home","not_home"],device_tracker:["home","not_home"],cover:["open","closed"],lock:["unlocked","locked"],sun:["below_horizon","above_horizon"],media_player:["playing","paused","off"],vacuum:["cleaning","docked","error"],alarm_control_panel:["triggered","armed_away","disarmed"],timer:["active","idle"],weather:["rainy","pouring","snowy","lightning","fog","sunny"],event:["*"],button:["*"],input_button:["*"],scene:["*"]},_g=new Set("binary_sensor input_boolean switch light fan calendar schedule siren automation script remote humidifier update".split(" ")),vc=(e,n)=>{let t=e?.states[n];return/^(number|input_number|counter)\./.test(n)?!0:!t||!n.startsWith("sensor.")?!1:t.attributes.unit_of_measurement!==void 0||t.attributes.device_class==="timestamp"||t.state!==""&&Number.isFinite(Number(t.state))},ra=(e,n)=>{let t=n.split(".")[0];if(_g.has(t))return["on","off"];let i=e?.states[n]?.attributes;return Eg[t]??i?.options??(t==="climate"?i?.hvac_modes:void 0)??[]},Wr=(e,n,t)=>{let i={...n,entity:t};if(delete i.event_types,delete i.entities,!t)return i;let s=ra(e,t),r=Cs(s);return $n(i,s.includes(n.to??"")?n.to:r??s[0]??(n.kind==="control"?"*":""))},$n=(e,n)=>{let t={...e,to:n};return n==="off"&&e.kind==="info"?t.from="on":delete t.from,t},Ag=(e,n)=>JSON.stringify(e)===JSON.stringify(n),Tg=(e,n,t)=>{let i=r=>[r.entity,...r.entities??[]].filter(o=>!!o).map(o=>hi(e,o)),s=i(t);return n.some(r=>t.show_if?Ag(r.show_if,t.show_if):!r.show_if?.length&&i(r).some(o=>s.includes(o)))},bc={klingel:"alarm",bewegung:"live",musik:"media"},wc=(e,n,t=6)=>["klingel","bewegung","waesche","fenster","heizung","warnung","muell","post","markise","garage","rolladen","musik","geburtstag","strom"].flatMap(i=>{let s=et(e,i,n),r=s.entity??s.entities?.[0];if(!r||!pe(e,r)||Tg(e,n,s)||i==="bewegung"&&!s.camera)return[];if(bc[i]&&n.some(l=>l.kind===bc[i]))return[];let o=aa.has(i)||(s.entities?.length??0)>1?void 0:i==="heizung"?r:s.answers?.[0]?.entity??r;return[{template:xn(i),entity:o}]}).slice(0,t),xc=(e,n,t)=>{let i=Fs(e,n,n.id,t.events);i.kind==="page"&&(i.page=t.pages[0]?.id);let s=i.entity&&!n.needs?ra(e,i.entity):[];return s.length&&!s.includes(i.to??"")?Wr(e,i,i.entity):i},$c=(e,n,t,i)=>{let s={...t};for(let r of["entity","entities","show_if","answers"])delete s[r];return{...s,...et(e,n.id,[],i)}},Sc=(e,n,t,i)=>n.kind==="media"?n.entities?.length?"":a("W\xE4hle mindestens einen Player."):n.entity?n.to?n.kind==="live"&&!n.camera?a("W\xE4hle eine Kamera."):["alarm","live","info"].includes(n.kind)&&!n.title.trim()?a("Gib dem Moment einen Titel."):(n.kind==="page"||n.action==="page")&&!i.pages.some(s=>s.id===n.page)?a("W\xE4hle die Seite, die erscheinen soll."):"":a("W\xE4hle, wobei es sich melden soll."):e.needs?et(t,e.id).entity?a("W\xE4hle mindestens ein Ger\xE4t."):a(e.why):a("W\xE4hle das Ger\xE4t, das sich melden soll."),Ec=(e,n,t)=>Ke(e).filter(i=>t.includes(i.key)&&(!i.when||i.when(n))).sort((i,s)=>t.indexOf(i.key)-t.indexOf(s.key)).map(i=>i.key==="sound"?{key:"sound",label:"Ton",type:"select",options:[[void 0,a("kein Ton")],...(e.sounds??[]).map(s=>[s.id,s.name]),...Ue]}:i),_c=(e,n)=>{let t=e.events.map(r=>r.id),i=G(n.event.id,t),s=n.event.name?.trim()||n.event.title;e.events.push({...structuredClone(n.event),id:i,name:s});for(let r of e.displays){let o=n.displays.includes(r.id);r.events==="all"?o||(r.events=[...t]):o&&(r.events=[...r.events,i])}return i};var ui=[{id:"still",name:"Still",hint:"Nichts bewegt sich \u2013 Seiten blenden sanft \xFCber",set:{chart_motion:"off",transition:{type:"fade",duration:1.5}}},{id:"calm",name:"Ruhig",hint:"Zahlen z\xE4hlen, Balken wachsen \u2013 danach lebt die Seite leise weiter, passend zum Stil",set:{}},{id:"lively",name:"Lebendig",hint:"Flotter, Karten deutlich nacheinander, neue Werte leuchten auf, Seitenwechsel jedes Mal anders",set:{chart_motion:"soft",motion:{duration:.9,strength:"strong",stagger:"strong",highlight:"both"},transition:{type:"random",duration:1.6}}},{id:"playful",name:"Verspielt",hint:"Federnd mit Nachschwingen, Seiten drehen sich um",set:{chart_motion:"spring",motion:{strength:"strong",stagger:"strong",highlight:"both"},transition:{type:"flip",duration:1.4}}},{id:"stage",name:"B\xFChne",hint:"Gro\xDFer Auftritt: Karten kommen aus der Tiefe, schwingen nach und reagieren auf Ger\xE4te",set:{chart_motion:"spring",motion:{duration:1.4,strength:"stage",stagger:"strong",highlight:"both",react:"pulse"},transition:{type:"cube",duration:1.8}}}],oa=(e,n)=>JSON.stringify(e??null)===JSON.stringify(n??null),Ac=e=>e&&Object.keys(e).length?e:void 0,Tc=e=>ui.find(n=>oa(e.chart_motion,n.set.chart_motion)&&oa(Ac(e.motion),n.set.motion)&&oa(Ac(e.transition),n.set.transition))?.id,zg={soft:"weich",spring:"federnd",fade:"einblenden",off:"aus"},Dg={fade:"\xDCberblenden",blur:"Weich (Unsch\xE4rfe)",slide:"Schieben",zoom:"Zoom",cube:"W\xFCrfel (3D)",flip:"Umdrehen (3D)",page:"Bl\xE4ttern",curtain:"Vorhang",circle:"Kreis aus der Mitte",rise:"Aufsteigen (Karten nacheinander)",morph:"Verwandeln (gleiche Kacheln gleiten an ihren neuen Platz)",depth:"Tiefe (alt tritt zur\xFCck, neu kommt nach vorn)",light:"Lichtkante (weicher Schein deckt auf)",cascade:"Kaskade (Karten kommen einzeln)",random:"Zuf\xE4llig \u2013 jedes Mal anders"},zc=e=>{let n=e.motion??{},t=a(Dg[e.transition?.type??"fade"]);return e.chart_motion==="off"?[a("Zahlen und Diagramme still"),t].join(" \xB7 "):[a(zg[e.chart_motion??""]??"wie der Stil"),`${String(n.duration??1.1).replace(".",",")} s`,n.stagger==="off"?a("alle Karten zugleich"):n.stagger==="strong"?a("Karten deutlich nacheinander"):a("Karten nacheinander"),n.highlight==="off"?a("ohne Hervorhebung"):n.highlight==="arrow"?a("Pfeil bei neuen Werten"):a("neue Werte leuchten auf"),t].join(" \xB7 ")},Sn=["pip_size","pip_layout","open_full","full_duration"],mi=[{id:"small",name:"Klein in der Ecke",hint:"Nur das Bild, Titel darauf",set:{pip_size:"small",pip_layout:"video"}},{id:"normal",name:"Normal",hint:"Bild mit Text darunter \u2013 Antippen zeigt es gro\xDF",set:{}},{id:"large",name:"Gro\xDF",hint:"Gut aus der Entfernung zu sehen",set:{pip_size:"large"}},{id:"full",name:"Gleich Vollbild",hint:"Sofort die ganze Fl\xE4che, nach 2 min zur\xFCck",set:{open_full:!0,full_duration:120}}],En=["style","mini_layout"],gi=[{id:"pill",name:"Pille",hint:"Eine Zeile mit rundem Cover, solange Musik l\xE4uft",set:{style:"mini",mini_layout:"pill"}},{id:"card",name:"Karte",hint:"Cover und Titel in der Ecke, solange Musik l\xE4uft",set:{style:"mini"}},{id:"cover",name:"Gro\xDFes Cover",hint:"Cover gro\xDF, Text darunter",set:{style:"mini",mini_layout:"cover"}},{id:"full",name:"Vollbild beim Liedwechsel",hint:"Kurz das Cover \xFCber den ganzen Bildschirm",set:{style:"fullscreen"}}],_n=(e,n,t)=>n.find(i=>t.every(s=>oa(e[s],i.set[s])))?.id,la=(e,n,t)=>{let i={...e};for(let s of t)delete i[s];return{...i,...n.set}},da=[{id:"trigger",title:"Ausl\xF6ser",keys:["entity","entities","from","to","event_types"]},{id:"look",title:"Darstellung",keys:["action","page","style","mini_layout","mini_full","cover_style","cover_next","mini_position","mini_size","mini_cover","mini_progress","mini_background","camera","effect","title","where","icon","text","text_attribute","cost","open_full","both_full","pip_tap","full_duration","pip_position","pip_size","pip_layout","pip_snooze","info_layout","art","reply_select","answers"]},{id:"time",title:"Dauer und Erinnerung",keys:["duration","max","hold_after","cooldown","interval","mini_duration","mini_paused","reminder","chip","reminder_clear"]},{id:"sound",title:"Ton",keys:["sound","sound_repeat","sound_interval","volume"]},{id:"where",title:"Auf mehreren Displays",keys:["target","wave_delay"]},{id:"limits",title:"Wann nicht",keys:["at_night","quiet.after","quiet.before","quiet_action","only_home","show_if","displays"]}],Dc=e=>da.find(n=>n.keys.includes(e))?.id,Hr=[{id:"type",title:"Schrift und Lesbarkeit",keys:["design.fonts.display","design.fonts.text","design.type_breathe","design.text_size","design.contrast","design.language"]},{id:"color",title:"Farben im Detail",keys:["design.accent","design.evening","design.cover_players","design.photo_colors","design.photo_tint","design.data_color.entity","design.data_color.scale","design.data_color.low","design.data_color.high"]},{id:"tiles",title:"Kacheln",keys:["design.glass"]},{id:"ambient",title:"Hintergrund-Animation im Detail",keys:["design.ambient.strength","design.ambient.speed","design.ambient.color"]}],Lc=e=>e.startsWith("design.motion")||e.startsWith("design.transition")||e==="design.chart_motion"?"motion":Hr.find(n=>n.keys.includes(e))?.id,Lg=new Set(["theme","mode","transition","text_size","contrast"]),Ic=(e,n)=>{let t=[];for(let i of e.displays){let s=i,r=i.design??{},o=!1;for(let l of n)l!=="css"&&(Lg.has(l)&&s[l]!==void 0&&(delete s[l],o=!0),r[l]!==void 0&&(delete r[l],o=!0));i.design&&!Object.keys(i.design).length&&delete s.design,o&&t.push(i.name)}return t},Cc=(e,n)=>{let t=e,i=n;return[...new Set([...Object.keys(t),...Object.keys(i)])].filter(s=>JSON.stringify(t[s])!==JSON.stringify(i[s]))};var Oc="neuer_moment_vorschau",Ig={id:Oc,name:"",duration:30,background:{type:"none"},palette:"normal",widgets:[]},Cg=["kind","info_layout","effect","page"],Fc=[{id:"stage",name:"Gro\xDF",hint:"Mit Zeichnung, danach eine kleine Erinnerung",set:{kind:"info"}},{id:"edge",name:"Leise",hint:"Eine kleine Karte am Rand",set:{kind:"info",info_layout:"edge"}},{id:"urgent",name:"Dringend",hint:"In der Warnfarbe, bis jemand reagiert",set:{kind:"info",info_layout:"urgent"}},{id:"headline",name:"Schlagzeile",hint:"Der Titel riesig, daneben die Zeichnung",set:{kind:"info",info_layout:"headline"}}],Og=[...Fc.filter(e=>e.id!=="urgent"),{id:"alarm",name:"Vollbild",hint:"In der Warnfarbe, kommt auch nachts",set:{kind:"alarm"}},{id:"effect",name:"Konfetti",hint:"F\xFCr einen Anlass, mit gro\xDFem Titel",set:{kind:"effect",effect:"confetti"}}],Fg=e=>{let n={alarm:[0,0,12,8],live:[7,4.2,4.4,3.2],info:e.info_layout==="edge"?[7,5,4.4,2.4]:e.info_layout==="card"?[2.5,2,7,4]:[0,0,12,8],page:[.6,.6,10.8,6.8],media:[6.4,5.6,5,1.8]}[e.kind];return p`<svg class="thumb" viewBox="0 0 12 8" aria-hidden="true">
    ${n?H`<rect x=${n[0]} y=${n[1]} width=${n[2]} height=${n[3]} rx="0.5" />`:g}
    ${e.kind==="effect"?[[1.5,2],[4,1],[6.5,5.8],[9,1.6],[10.5,4.6],[2.4,5.6]].map(([t,i])=>H`<rect x=${t} y=${i} width="0.9" height="0.9" rx="0.2" />`):g}
  </svg>`},An=class extends z{constructor(){super(...arguments);this.displayId="";this.find="";this.recipe=null;this.ev=null;this.devices=[];this.displays=new Set;this.timer=0;this.lastKind=""}pick(t){let i=Os(this.hass,t.id);this.recipe=t,this.ev=xc(this.hass,t,this.config);let s=this.ev.answers?.[0]?.entity;this.devices=aa.has(t.id)?i:i.filter(r=>r===this.ev.entity||r===s).slice(0,1),this.displays=new Set(this.config.displays.map(r=>r.id)),this.focusHead(),this.replay(900)}back(){let t=this.recipe?.id;clearTimeout(this.timer),this.recipe=this.ev=null,this.updateComplete.then(()=>this.renderRoot.querySelector(`[data-recipe="${t}"]`)?.focus())}focusHead(){this.updateComplete.then(()=>{this.renderRoot.querySelector("main")?.scrollTo?.(0,0),this.renderRoot.querySelector("h2")?.focus()})}emit(t,i){this.dispatchEvent(new CustomEvent(t,{detail:i,bubbles:!0,composed:!0}))}get missing(){return Sc(this.recipe,this.ev,this.hass,this.config)||(this.displays.size?"":a("W\xE4hle mindestens ein Display."))}done(t){if(this.missing)return;let s={event:this.recipe.id==="eigen"?{...this.ev,name:""}:this.ev,displays:[...this.displays]};this.emit("moment-wizard-done",{result:s,edit:t})}set(t,i=250){this.ev=t,this.replay(i)}setEntity(t){let i=this.ev;if(t===i.entity)return;let s=Wr(this.hass,i,t||void 0);this.recipe.id==="waesche"&&t&&(!i.entity||i.title===At(this.hass,i.entity).title||i.title===a(this.recipe.event.title))&&Object.assign(s,{name:At(this.hass,t).title},At(this.hass,t)),this.recipe.id==="waesche"&&t&&Object.assign(s,Yi(this.hass,t)),this.set(s)}setDevices(t){this.devices=t,this.set($c(this.hass,this.recipe,this.ev,t))}replay(t){clearTimeout(this.timer),this.timer=window.setTimeout(()=>this.play(),t)}play(t=!1){let i=this.ev;if(!i||!this.shows)return;let{sound:s,...r}=structuredClone(i);this.renderRoot.querySelector("af-display")?.testEvent({...r,...t&&i.sound&&{sound:i.sound,sound_repeat:"once"},id:Oc,title:i.title||(i.kind==="media"?"":a(this.recipe.name)),...i.kind!=="media"&&{duration:900,max:900}})}get shows(){return this.ev.kind!=="control"&&this.ev.kind!=="page"}renderScreen(){let t=this.config,i=this.ev,s=t.displays.find(d=>this.displays.has(d.id))??t.displays.find(d=>d.id===this.displayId)??t.displays[0];if(!s)return g;let r=t.pages.find(d=>d.id===(i.kind==="page"?i.page:s.playlist[0]?.page))??t.pages[0]??Ig,o=`${s.id}|${r.id}`;this.shown?.text!==o&&(this.shown={text:o,config:{...t,events:[],pages:[{...r,show_if:[]}],displays:[{...s,playlist:[{page:r.id}],night:{}}]}});let l=[o,this.recipe.id,i.kind,i.info_layout,i.open_full,i.style,i.mini_layout].join("|");return this.lastKind!==l&&(this.lastKind=l,this.replay(900)),Jr(l,p`<span class="preview ${s.orientation==="portrait"?"tall":""}" inert>
        <af-display preview .hass=${this.hass} .config=${this.shown.config} display-id=${s.id} .fixedPage=${r.id}></af-display>
      </span>`)}disconnectedCallback(){super.disconnectedCallback(),clearTimeout(this.timer)}updated(){let t=this.renderRoot.querySelector("dialog");t&&!t.open&&t.showModal?.()}onCancel(t){t.preventDefault(),this.recipe?this.back():this.emit("moment-wizard-close")}render(){if(!this.config)return g;let t=this.recipe,i=t?this.missing:"";return p`<dialog aria-labelledby="titel" @cancel=${this.onCancel}>
      <header>
        <b id="titel">${a("Neuer Moment")}</b>
        <span class="muted" aria-live="polite">${t?a("Schritt {n} von {all}: {name}",{n:2,all:2,name:a("Anpassen")}):a("Schritt {n} von {all}: {name}",{n:1,all:2,name:a("Aussuchen")})}</span>
        <button class="icon" aria-label=${a("Schlie\xDFen")} title=${a("Schlie\xDFen")} @click=${()=>this.emit("moment-wizard-close")}>${$("close")}</button>
      </header>
      <main>${t?this.renderAdjust(t,i):this.renderChoose()}</main>
      ${t?p`<footer>
            <button class="ghost" @click=${()=>this.back()}>${a("Zur\xFCck")}</button>
            <span class="grow"></span>
            <button ?disabled=${!!i} @click=${()=>this.done(!0)}>${a("Anlegen und mehr einstellen")}</button>
            <button class="primary" ?disabled=${!!i} @click=${()=>this.done(!1)}>${a("Moment anlegen")}</button>
          </footer>`:g}
    </dialog>`}card(t,i,s=!1){return p`<button class="card ${s?"lack":""}" data-recipe=${t.id} @click=${()=>this.pick(t)}>
      <span class="pic" aria-hidden="true">${Fg(t.event)}<i>${C(t.icon)}</i></span>
      <span class="txt"><b>${a(t.name)}</b><span>${i}</span></span>
    </button>`}renderChoose(){let t=this.find.trim().toLowerCase(),i=t?[]:wc(this.hass,this.config.events),s=new Set(i.map(o=>o.template.id)),r=yc.map(o=>({label:o.label,items:o.ids.map(xn).filter(l=>!s.has(l.id)&&(!t||[a(l.name),a(l.hint),a(o.label)].some(d=>d.toLowerCase().includes(t))))})).filter(o=>o.items.length);return p`<h2 tabindex="-1">${a("Wann soll sich dein Display melden?")}</h2>
      <input class="find" type="search" placeholder=${a("Suchen, zum Beispiel Klingel oder Fenster")} aria-label=${a("Moment suchen")} .value=${this.find} @input=${o=>this.find=o.target.value} />
      ${i.length?p`<section>
            <h3>${a("Passt zu deinem Zuhause")}</h3>
            <p class="muted">${a("Alles daf\xFCr ist in Home Assistant schon da.")}</p>
            <div class="cards">${i.map(o=>this.card(o.template,o.entity?a("Mit \u201E{name}\u201C",{name:hi(this.hass,o.entity)}):a(o.template.hint)))}</div>
          </section>`:g}
      ${r.map(o=>p`<section>
          <h3>${a(o.label)}</h3>
          <div class="cards">${o.items.map(l=>{let d=!!l.needs&&!et(this.hass,l.id).entity;return this.card(l,d?a(l.why):a(l.hint),d)})}</div>
        </section>`)}
      ${r.length?g:p`<p class="muted">${a("Nichts gefunden.")}</p><div class="cards">${this.card(xn("eigen"),a(xn("eigen").hint))}</div>`}`}form(t,i,s){return t.length?p`<af-form
          .hass=${this.hass}
          .fields=${t}
          .value=${i}
          @value-changed=${r=>{r.stopPropagation();let o=r.detail?.value;o&&typeof o=="object"&&!Array.isArray(o)&&s(o)}}
        ></af-form>`:g}fields(...t){return this.form(Ec(this.config,this.ev,t),this.ev,i=>this.set(i,700))}looks(t,i,s){let r=_n(this.ev,i,s);return p`<div class="looks" role="group" aria-label=${t}>
      ${i.map(o=>p`<button class="look-pick" aria-pressed=${r===o.id?"true":"false"} @click=${()=>this.set(la(this.ev,o,s))}><b>${a(o.name)}</b><span>${a(o.hint)}</span></button>`)}
    </div>`}renderWhen(t){let i=this.ev;if(i.kind==="media")return this.fields("entities");if(t.needs){let l=Os(this.hass,t.id).map(d=>[d,hi(this.hass,d)]);return l.length<2?g:aa.has(t.id)?this.form([{key:"list",label:"Welche?",type:"multi",options:()=>l}],{list:this.devices},d=>this.setDevices(d.list??[])):this.form([{key:"one",label:"Welches Ger\xE4t?",type:"select",options:l}],{one:this.devices[0]},d=>this.setDevices([d.one]))}let s=i.entity?ra(this.hass,i.entity):[],r=l=>Rr(this.hass,{...i,to:l}),o=i.entity?this.hass?.states[i.entity]?.state:void 0;return p`${this.form([{key:"entity",label:"Welches Ger\xE4t?",type:"entity",domains:kc[t.id]}],{entity:i.entity},l=>this.setEntity(l.entity))}
      ${i.entity?s.length>3?this.form([{key:"to",label:"Wobei?",type:"select",options:s.map(l=>[l,r(l)])}],{to:i.to},l=>this.set($n(i,l.to))):s.length>1?p`<div class="chips" role="radiogroup" aria-label=${a("Wobei?")}>
                ${s.map(l=>p`<label class="chip"><input type="radio" name="to" .checked=${i.to===l} @change=${()=>this.set($n(i,l))} /><span>${r(l)}</span></label>`)}
              </div>`:s.length?g:this.form([{key:"to",label:"Bei welchem Zustand?",type:"text",placeholder:o}],{to:i.to},l=>this.set($n(i,l.to??""),700)):g}
      ${i.to==="*"&&i.entity?.startsWith("event.")?this.fields("event_types"):g}
      ${i.entity&&vc(this.hass,i.entity)?p`<p class="muted">${a("Dieses Ger\xE4t meldet Zahlen. Der Moment kommt nur bei genau diesem Wert. F\xFCr \u201Emehr als\u201C oder \u201Eweniger als\u201C lege in Home Assistant einen Schwellwert-Helfer an.")}</p>`:g}
      ${o!==void 0&&i.to!=="*"?p`<p class="muted">${a("Gerade: {state}",{state:Pr(this.hass,i.entity,o)})}</p>`:g}`}renderAdjust(t,i){let s=this.config,r=this.ev,o=t.id==="eigen",l=this.renderWhen(t);return p`<div class="adjust">
      <div class="look">
        ${this.renderScreen()}
        ${this.shows?p`<div class="again">
              <button @click=${()=>this.play()}>${$("play")}${a("Noch einmal zeigen")}</button>
              ${r.sound&&r.kind!=="media"?p`<button @click=${()=>this.play(!0)}>${$("bell")}${a("Mit Ton")}</button>`:g}
            </div>`:p`<p class="muted">${r.kind==="page"?a("Diese Seite kommt nach vorn, danach l\xE4uft alles weiter wie vorher."):a("Eine Taste blendet nichts ein, sie steuert nur das Display.")}</p>`}
      </div>
      <div class="ask">
        <h2 tabindex="-1">${a(t.name)}</h2>
        <p class="muted">${a(t.hint)}</p>
        ${i?p`<p class="lacking" role="status">${$("warning")}<span>${i}</span></p>`:p`<p class="says" role="status">${t.needs?this.needsText(t,r):`${wn(this.hass,r,s.pages)}.`}</p>`}
        ${l===g?g:p`<h3>${a("Wann?")}</h3>${l}`}
        <h3>${a("Was passiert?")}</h3>
        ${this.fields("action","page","camera","effect")}
        ${r.kind==="live"?this.looks(a("Darstellung"),mi,Sn):r.kind==="media"?this.looks(a("Darstellung"),gi,En):o||r.kind==="info"?this.looks(a("Darstellung"),o?Og:Fc,Cg):g}
        ${this.fields("title",...o?["icon"]:[],"sound",...r.kind==="alarm"?[]:["duration"],"at_night")}
        ${s.displays.length>1?p`<h3>${a("Auf welchen Displays?")}</h3>
              <div class="chips" role="group" aria-label=${a("Displays")}>
                ${s.displays.map(d=>p`<label class="chip"><input type="checkbox" .checked=${this.displays.has(d.id)} @change=${()=>{let c=new Set(this.displays);c.delete(d.id)||c.add(d.id),this.displays=c}} /><span>${d.name}</span></label>`)}
              </div>`:g}
      </div>
    </div>`}needsText(t,i){let s=`${wn(this.hass,{...i,entities:void 0},this.config.pages)}. ${a(t.only)}`,r=i.answers?.[0]?.name;return r?`${s} ${a("Knopf am Hinweis: \u201E{name}\u201C.",{name:r})}`:s}};An.properties={hass:{attribute:!1},config:{attribute:!1},displayId:{attribute:!1},find:{state:!0},recipe:{state:!0},ev:{state:!0},devices:{state:!0},displays:{state:!0}},An.styles=[st,zs,_`
      .says {
        margin: 14px 0 0;
        padding: 12px 14px;
        font-size: 15px;
        line-height: 1.4;
        border-radius: 10px;
        background: color-mix(in srgb, var(--acc) 12%, transparent);
      }
      .again {
        display: flex;
        flex-wrap: wrap;
        gap: 8px;
      }
      .again button {
        display: flex;
        align-items: center;
        gap: 8px;
        font-size: 14px;
      }
      .looks {
        display: grid;
        grid-template-columns: repeat(auto-fit, minmax(150px, 1fr));
        gap: 8px;
        margin: 0 0 14px;
      }
      .look-pick {
        display: grid;
        gap: 2px;
        align-content: start;
        text-align: left;
        border-radius: 12px;
      }
      .look-pick b {
        font-size: 14px;
        font-weight: 600;
      }
      .look-pick span {
        color: var(--mute);
        font-size: 13px;
        line-height: 1.35;
      }
      .look-pick[aria-pressed="true"] {
        border-color: var(--acc);
        box-shadow: inset 0 0 0 1px var(--acc);
      }
    `];I("af-moment-wizard",An);var J="__all",Tn=e=>Se(e,{lineWidth:120,noRefs:!0}),Kr=(e,n)=>{for(let t of Object.keys(e))delete e[t];Object.assign(e,structuredClone(n))},Gc="ambiframe-preview-device",Ng=()=>{try{return JSON.parse(localStorage.getItem(Gc)??"{}")}catch{return{}}},Br=[["inhalte","Inhalte","Was soll es zeigen?"],["aussehen","Aussehen","Wie soll es wirken?"],["bewegung","Bewegung","Wie lebendig soll es sein?"],["momente","Momente","Wann soll etwas passieren?"],["ort","Ger\xE4t","Wo h\xE4ngt es, wie wird es bedient?"]],Nc={inhalte:"mdi:view-carousel-outline",aussehen:"mdi:palette-outline",bewegung:"mdi:motion-play-outline",momente:"mdi:bell-ring-outline",ort:"mdi:tablet",laufband:"mdi:ticker",steuerung:"mdi:lightbulb-outline",technik:"mdi:image-multiple-outline"},Mc=[["aussehen","Aussehen","Stil, Farben und Schrift aller Displays"],["bewegung","Bewegung","\xDCberg\xE4nge, Animation, Fotos und Momente an einer Stelle"],["momente","Momente","Wenn \u2026 dann \u2026 \u2013 f\xFCr alle Displays"],["laufband","Laufb\xE4nder","Was unten durchl\xE4uft: Zuhause und Nachrichten"],["inhalte","Seiten","Alle Seiten, die Displays zeigen k\xF6nnen"],["steuerung","Bedienung","Was man an den Displays bedienen darf: R\xE4ume, Ger\xE4te und Szenen"],["ort","Ger\xE4t","Bildschirm, Mitteilungen, Nacht, Anwesenheit und T\xF6ne aller Displays"],["technik","Fotos & KI","Gemeinsame Quellen und Dienste"]],pa=[["wann","Wann?",["trigger","limits"]],["was","Was?",["look"]],["wie","Wie?",["time","sound","where","rest"]]],Mg=e=>pa.find(([,,n])=>n.includes(e))?.[0]??"was",Pc=[["Karten","card_style",[[void 0,"wie der Stil"],["solid","gef\xFCllt"],["glass","Glas"],["outline","nur Umriss"],["none","ohne Fl\xE4che"]]],["Abstand","gap",[[8,"eng"],[void 0,"normal"],[28,"luftig"]]],["Ecken","radius",[[0,"eckig"],[12,"leicht rund"],[void 0,"wie der Stil"],[40,"rund"]]]],Gr=[["","jede Runde"],["2","jede 2. Runde"],["3","jede 3. Runde"],["4","jede 4. Runde"],["5","jede 5. Runde"],["10","jede 10. Runde"],["at","zu festen Zeiten"]],Pg=["gap","per_day","weekdays","new_if","follows"],jc=["mon","tue","wed","thu","fri","sat","sun"],Vc=e=>uo(new Date(2024,0,1+jc.indexOf(e))),Rg=e=>[{key:"gap",label:"Fr\xFChestens wieder nach (Minuten)",type:"number",min:1,placeholder:"\u2013",help:"Verl\xE4sslicher als \u201Ejede N-te Runde\u201C: z\xE4hlt echte Zeit, egal wie lang eine Runde gerade dauert."},{key:"per_day",label:"H\xF6chstens pro Tag",type:"number",min:1,placeholder:"\u2013",help:"1 = einmal am Tag, z. B. f\xFCr einen R\xFCckblick oder die Morgen\xFCbersicht."},{key:"weekdays",label:"Nur an diesen Tagen",type:"multi",options:()=>jc.map(n=>[n,Vc(n)])},{key:"new_if",label:"Nur wenn neu",type:"entity",placeholder:"aus",help:"Die Seite kommt nur, wenn sich der Zustand dieser Entit\xE4t seit dem letzten Mal ge\xE4ndert hat \u2013 etwa eine neue Folge oder ein neues Paket."},{key:"follows",label:"Immer direkt nach",type:"select",options:[["","\u2013 (normal in der Runde)"],...e]}],Rc=(e,n)=>[e.gap?a("alle \u2265 {n} min",{n:e.gap}):"",e.per_day?a("{n}\xD7 am Tag",{n:e.per_day}):"",e.weekdays?.length?e.weekdays.map(Vc).join(", "):"",e.new_if?a("nur wenn neu"):"",e.follows?a("direkt nach \u201E{name}\u201C",{name:n(e.follows)}):""].filter(Boolean).join(" \xB7 "),Wg=e=>[...new Set(e.split(/[,;\s]+/).map(n=>n.trim().match(/^(\*|[01]?\d|2[0-3])[:.]([0-5]\d)$/)).filter(n=>!!n).map(n=>`${n[1]==="*"?"*":n[1].padStart(2,"0")}:${n[2]}`))],Hg=["accent","evening","fonts","ambient","colors","radius","card_style","gap","css","cover_colors","photo_colors","photo_tint","type_breathe","glass","data_color","palette","tone","motif","chart_motion","motion","ha_theme"],Wc=new Set(["name","theme","mode","transition.type","transition.duration","ticker","home_ticker",...Vs]),Hc=["home_ticker","ticker"],jr=e=>e.key==="design.ticker_look"||e.key==="design.ticker_size",Kg=new Set(["design.palette","design.tone","design.motif","design.ambient.type","design.ambient.strength","design.cover_colors","design.photo_colors","design.card_style","design.gap","design.radius"]),Lt=e=>e.filter(n=>!Kg.has(n.key)),Bg=(e,n)=>{if(!n.length)return 0;let t=n.findIndex(i=>e<i.bottom);return t===-1?n.length-1:t},Gg=[["Ruhig",["particles","flow","hue","bokeh","mist","aurora"]],["Gem\xFCtlich",["fire","lava","waves","glitter"]]],ca=e=>We.find(([n])=>n===e)?.[1]??"Aus",Vr=e=>e.startsWith("design.ambient")||e.startsWith("design.transition")||e==="design.chart_motion"||e.startsWith("design.motion")||e.startsWith("transition."),jg=[{id:"klassisch",name:"Klassisch",hint:"Fraunces \xFCberall \u2013 warm und klassisch",display:"fraunces",text:"fraunces"},{id:"modern",name:"Modern",hint:"Geist \xFCberall \u2013 klar, technisch, ruhige Ziffern",display:"geist",text:"geist"},{id:"magazin",name:"Magazin",hint:"Playfair \xFCberall \u2013 elegant wie eine Zeitschrift",display:"playfair",text:"playfair"}],Vg=(e,n)=>[a(e?Je.find(([t])=>t===e)?.[1]??"\xDCberblenden":"wie der Stil"),n?`${n} s`:""].filter(Boolean).join(" \xB7 "),Ug=e=>a({off:"aus",soft:"sanft",strong:"deutlich"}[e??""]??"normal"),Zg=e=>{let n=e.events.filter(i=>i.enter||i.enter_duration||i.exit_duration).length,t=a($s.find(([i])=>i===e.design.moments?.enter)?.[1]??"wie der Stil");return n?`${t} \xB7 ${a("{n} eigene",{n})}`:t},Uc=e=>{let n=e.widgets.filter(t=>t.look?.motion||t.look?.motion_duration).length;return[e.transition?.type||e.transition?.duration?a("eigener Seitenwechsel"):"",e.motion&&Object.keys(e.motion).length?a("eigene Bewegung"):"",e.background?.ambient?a("eigene Hintergrund-Animation"):"",n?a("{n} Kacheln eigen",{n}):""].filter(Boolean).join(" \xB7 ")||a("wie das Display")},qg=e=>{let n=e.pages.filter(t=>Uc(t)!==a("wie das Display")).length;return n?a("{n} mit eigener Bewegung",{n}):a("alle wie das Display")},Kc=e=>(e.kind==="media"||!e.entity)&&!e.entities?.length,Yg=(e,n)=>{e.displays=e.displays.filter(i=>i.id!==n);let t=i=>{if(Array.isArray(i))i.forEach(t);else if(i&&typeof i=="object")for(let[s,r]of Object.entries(i))s==="displays"&&Array.isArray(r)&&r.includes(n)&&r.length>1?i[s]=r.filter(o=>o!==n):t(r)};t({...e,displays:void 0})},Qg=(e,n)=>{let t=e.displays.find(l=>l.id===n);if(!t)return"";let i=new Set(e.displays.map(l=>l.name)),s=a("{name} (Kopie)",{name:t.name});for(let l=2;i.has(s);l++)s=a("{name} (Kopie {n})",{name:t.name,n:l});let r=G(Ae(s)||"display",["ambiframe",...e.displays.map(l=>l.id)]);e.displays.splice(e.displays.indexOf(t)+1,0,{...structuredClone(t),id:r,name:s}),delete e.displays.find(l=>l.id===r).watchdog;let o=l=>{if(Array.isArray(l))l.forEach(o);else if(l&&typeof l=="object")for(let[d,c]of Object.entries(l))d==="displays"&&Array.isArray(c)&&c.includes(n)?c.push(r):o(c)};return o({...e,displays:void 0}),e.displays.forEach(o),r},Bc=e=>{let n=[...e.currentTarget.querySelectorAll("[role=tab]")],t=n.indexOf(e.target),i={ArrowRight:t+1,ArrowLeft:t-1,Home:0,End:n.length-1}[e.key];if(t<0||i===void 0)return;e.preventDefault();let s=n[(i+n.length)%n.length];s.click(),s.focus()};var zn=class extends z{constructor(){super(...arguments);this.view="overview";this.narrow=!1;this.editPage="";this.compareOpen=!1;this.dayOpen=!1;this.statsOpen=!1;this.reportOpen=!1;this.pageQuery="";this.pageWizard=!1;this.bulk=null;this.bulkEdit=!1;this.momentWizard=!1;this.backView="overview";this.note=null;this.yaml="";this.importText=null;this.presetName="";this.variantAccent="";this.condOpen=-1;this.rulesOpen=-1;this.summaryNote="";this.canUndo=!1;this.canRedo=!1;this.history=[];this.future=[];this.coalesceKey="";this.formKey="";this.displayId="";this.step="ort";this.setup="";this.showSteps=Md();this.star=!1;this.pageIdx=0;this.previewMode="";this.previewDevices=Ng();this.hoverTheme="";this.themeFilter="";this.openEvent="";this.dirty=!1;this.saving=!1;this.status={};this.saved="";this.base="";this.external="";this.changesOpen=!1;this.newVersion=!1;this.onVisible=()=>{document.hidden?this.keep():this.checkVersion()};this.keep=()=>{clearTimeout(this.keepTimer),this.keepTimer=void 0,this.dirty&&this.draft&&pc({at:Date.now(),user:this.hass?.user?.id??"",base:ta(this.base),config:this.draft})};this.onLeave=t=>{this.dirty&&t.preventDefault()};this.overwrite=!1;this.fitObserver=new ResizeObserver(()=>this.fitDevices());this.onKey=t=>{let i=t.composedPath()[0]?.matches?.("input, textarea, select, [contenteditable]"),s=t.metaKey||t.ctrlKey;if(t.key==="Escape"&&(this.rowMenu||this.moreOpen)){let r=this.renderRoot.querySelector(".rel > .menu")?.previousElementSibling;this.rowMenu="",this.moreOpen=!1,r?.focus()}else s&&t.key.toLowerCase()==="k"||t.key==="/"&&!i?(t.preventDefault(),this.openSearch()):s&&t.key.toLowerCase()==="s"?(t.preventDefault(),this.dirty&&this.save()):s&&t.key.toLowerCase()==="z"&&!i?(t.preventDefault(),t.shiftKey?this.redo():this.undo()):s&&t.key.toLowerCase()==="y"&&!i&&(t.preventDefault(),this.redo())};this.momentLast={};this.changeList={list:[]};this.settingQuery="";this.findKey="";this.openFolds=new Set(["look:color","look:tiles","look:type","look:photos","look:own","look:presets","look:transition","look:motion","look:ambient","move:photos","move:moments","momente:notify"]);this.searchOpen=!1;this.moreOpen=!1;this.rowMenu="";this.onOutside=t=>{!this.rowMenu&&!this.moreOpen||t.composedPath().some(i=>i.classList?.contains("rel"))||(this.rowMenu="",this.moreOpen=!1)};this.momentTab="wann";this.mouseDrag=t=>{let i=t.target.closest?.("li[data-i]"),s=i?Number(i.dataset.i):void 0;if(t.type==="dragstart"){this.dragFrom=s,t.dataTransfer?.setData("text/plain",i?.querySelector(".rowname")?.textContent??"");return}if(this.dragFrom!==void 0){if(t.preventDefault(),t.type==="dragover"){if(s===void 0||s===this.dragOver)return;this.dragOver=s}else{let r=this.dragFrom;this.dragFrom=this.dragOver=void 0,t.type==="drop"&&s!==void 0&&this.moveRow(r,s)}this.requestUpdate()}};this.withTheme=t=>this.previewConfig(t);this.fitDevices=()=>{for(let t of this.renderRoot.querySelectorAll(".dev")){let i=t.parentElement;t.style.transform=`scale(${i.clientWidth/Number(t.dataset.w)})`}};this.dropStar=()=>{this.star=!1,ec(this.hass)};this.previewHidden=(()=>{try{return localStorage.getItem("ambiframe-studio-nopreview")==="1"}catch{return!1}})();this.openControl=()=>{this.openDisplay(J),this.goStep("steuerung")};this.placeAsked=!1;this.saveSetup=async t=>{this.mutate(s=>Kr(s,t));let i=await this.save(!0);return i?(this.undo(),this.future=[],this.syncUndo()):Zs(!1),i}}async checkVersion(){try{let t=await fetch("/ambiframe_static/version.json",{cache:"no-store"}),i=t.ok?(await t.json()).version:void 0;if(!i||i==="2026-12-30T09:20:11.256Z")return;this.newVersion=!0}catch{}}async reloadFresh(){let t=fetch(new URL("./ambiframe.js",import.meta.url),{cache:"reload"}).catch(()=>{});await Promise.race([t,new Promise(i=>setTimeout(i,8e3))]),location.reload()}updated(){this.fitDevices();let t=this.renderRoot.querySelector(".tablist .tab.on"),i=t?.parentElement;t&&i&&i.scrollWidth>i.clientWidth&&(t.offsetLeft<i.scrollLeft||t.offsetLeft+t.offsetWidth>i.scrollLeft+i.clientWidth)&&(i.scrollLeft=t.offsetLeft-24);for(let s of this.renderRoot.querySelectorAll(".dev-screen"))this.fitObserver.observe(s)}connectedCallback(){super.connectedCallback(),this.draft&&this.dirty?(this.watchConfig(),this.watchLast(),this.loadStatus()):this.load(),window.addEventListener("keydown",this.onKey),window.addEventListener("pointerdown",this.onOutside),this.statusTimer=window.setInterval(()=>{this.loadStatus()},15e3),this.versionTimer=window.setInterval(()=>{this.checkVersion()},12e4),document.addEventListener("visibilitychange",this.onVisible),window.addEventListener("beforeunload",this.onLeave),window.addEventListener("pagehide",this.keep),this.checkVersion()}disconnectedCallback(){super.disconnectedCallback(),this.keep(),window.removeEventListener("beforeunload",this.onLeave),window.removeEventListener("pagehide",this.keep),this.fitObserver.disconnect(),window.removeEventListener("keydown",this.onKey),window.removeEventListener("pointerdown",this.onOutside),document.removeEventListener("visibilitychange",this.onVisible),clearInterval(this.statusTimer),clearInterval(this.versionTimer),this.stopConfig?.(),this.stopLast?.(),this.stopConfig=this.stopLast=void 0}watchConfig(){this.hass&&(this.stopConfig??=ya(this.hass,t=>{let i=JSON.stringify(t.config);!this.draft||this.saving||i===this.saved||i===this.base||(this.dirty?(this.external=i,this.showNote({kind:"error",text:a("Inzwischen anderswo gespeichert. \u201EVerwerfen\u201C l\xE4dt den neuen Stand, \u201ESpeichern\u201C \xFCberschreibt ihn.")})):(this.saved=this.base=i,this.draft=structuredClone(t.config),this.history=[],this.future=[],this.syncUndo(),this.showNote({kind:"ok",text:a("Anderswo ge\xE4ndert \u2013 neuer Stand \xFCbernommen.")})))},{type:"ambiframe/config/subscribe"}))}watchLast(){this.hass&&(this.stopLast??=ya(this.hass,t=>{this.momentLast=t.last??{},this.requestUpdate()},{type:"ambiframe/history/subscribe"}))}async showOnDisplay(t,i){try{await this.hass.callWS({type:"ambiframe/display/test",display_id:i.id,event:t}),this.showNote({kind:"ok",text:a("\u201E{moment}\u201C erscheint jetzt auf \u201E{name}\u201C.",{moment:t.name||t.title||t.id,name:i.name})})}catch(s){let r=s?.code;this.showNote({kind:"error",text:r==="unknown_command"?a("Das geht nach einem Neustart von Home Assistant."):r==="offline"?a("\u201E{name}\u201C zeigt gerade kein Ambiframe.",{name:i.name}):a("Das hat nicht geklappt: {error}",{error:te(s)})})}}async loadStatus(){if(this.hass)try{this.status=await this.hass.callWS({type:"ambiframe/displays/status"})}catch{}}async load(){if(!this.hass)return;let t=this.hass,i=await t.callWS({type:"ambiframe/config"}).catch(()=>new Promise(l=>{let d;t.connection.subscribeMessage(c=>{l(c.config),d?.()},{type:"ambiframe/config/subscribe"}).then(c=>d=c)}));this.saved=this.base=JSON.stringify(i),this.draft=structuredClone(i);let s=hc(t.user?.id??"");this.offer=s&&Fr(i,s.config).length?s:void 0,this.dirty=!1,this.external="",this.overwrite=!1,this.watchConfig(),this.watchLast(),this.history=[],this.future=[],this.coalesceKey="",this.yaml="",this.syncUndo(),i.setup_complete===!1&&!Nd()&&(this.setup="first");let r=new URLSearchParams(location.search),o=r.get("studio");if(o&&(o===J||i.displays.some(l=>l.id===o))&&this.view==="overview"){this.openDisplay(o);let l=r.get("step");l&&this.goStep(l)}t.callWS({type:"assist_pipeline/pipeline/list"}).then(l=>(F.pipelines=[F.pipelines[0],...l.pipelines.map(d=>[d.id,d.name])],this.requestUpdate())).catch(()=>{}),this.view==="overview"&&Xd(t).then(l=>this.star=l),await this.loadStatus()}discard(){ia(),this.changesOpen=!1,this.load()}resume(t){this.mutate(i=>Kr(i,t.config)),t.base!==ta(this.base)&&(this.external=this.base),this.offer=void 0}changes(){let t=this.external||this.saved;return(this.changeList.draft!==this.draft||this.changeList.saved!==t)&&(this.changeList={draft:this.draft,saved:t,list:Fr(JSON.parse(t),this.draft,this.hass)}),this.changeList.list}goToChange(t){if(this.changesOpen=!1,t.page)return this.openPage(t.page,t.tile);if(t.event)return this.goTo({tab:"ereignisse",eventId:t.event});this.openDisplay(t.display??J),t.step&&this.goStep(t.step)}willUpdate(t){if((t.has("draft")||t.has("dirty"))&&(this.dirty?this.keepTimer??=window.setTimeout(this.keep,1e3):t.get("dirty")&&(clearTimeout(this.keepTimer),this.keepTimer=void 0,ia())),t.has("hass")&&!this.draft&&this.hass&&this.load(),this.draft){F.displays=this.draft.displays.map(s=>[s.id,s.name]),F.pages=this.draft.pages.map(s=>[s.id,s.name]),F.holidays=this.draft.holidays,F.voicePages=!!this.draft.voice_pages,F.theme=this.previewDisplay?.theme??this.draft.design.theme,F.mode=this.lookMode;let i={...this.draft.design,...this.previewDisplay?.design};F.colors=at(i.palette,F.theme,F.mode,i.tone)}t.has("hass")&&(F.dashboards=cs(this.hass),F.apps=Object.keys(this.hass?.services?.notify??{}).filter(i=>i.startsWith("mobile_app_")).sort().map(i=>[i,i.slice(11).replace(/_/g," ")]),F.themes=Object.keys(this.hass?.themes?.themes??{}).sort((i,s)=>i.localeCompare(s)))}get all(){return this.displayId===J}get display(){return this.draft?.displays.find(t=>t.id===this.displayId)}get previewDisplay(){return this.all?this.draft?.displays[0]:this.display}mutate(t,i=""){if(!this.draft)return;let s=i||this.formKey;(!s||s!==this.coalesceKey)&&(this.history.push(JSON.stringify(this.draft)),this.history.length>100&&this.history.shift(),this.future=[]),this.coalesceKey=s;let r=structuredClone(this.draft);t(r),this.draft=r,this.dirty=JSON.stringify(r)!==this.saved,this.syncUndo()}restoreVersion(t){this.mutate(i=>Kr(i,t),"restore-version"),this.view="overview",this.showNote({kind:"ok",text:a("Fassung geladen \u2013 mit \u201ESpeichern\u201C wiederherstellen oder r\xFCckg\xE4ngig machen.")})}undo(){let t=this.history.pop();!t||!this.draft||(this.future.push(JSON.stringify(this.draft)),this.draft=JSON.parse(t),this.coalesceKey="",this.dirty=t!==this.saved,this.syncUndo())}redo(){let t=this.future.pop();!t||!this.draft||(this.history.push(JSON.stringify(this.draft)),this.draft=JSON.parse(t),this.coalesceKey="",this.dirty=t!==this.saved,this.syncUndo())}syncUndo(){this.canUndo=this.history.length>0,this.canRedo=this.future.length>0}showNote(t){this.note=t,clearTimeout(this.noteTimer),this.noteTimer=window.setTimeout(()=>this.note=null,t.kind==="error"?12e3:6e3)}settingsIndex(){let t=this.draft,i=(o,l)=>l.filter(d=>d.label).map(d=>({step:o,label:a(d.label),key:d.key,help:d.help?a(d.help):""})),s=this.all?[...i("aussehen",Lt(bt.filter(o=>o.key!=="design.mode"))),...i("aussehen",Lt(ve.filter(o=>!Vr(o.key)))),...i("bewegung",Lt(ve.filter(o=>Vr(o.key)))),...i("bewegung",vt),...i("bewegung",ft),...i("momente",Ke(t).filter(o=>!["name","enabled","kind"].includes(o.key))),...i("momente",ii),...i("laufband",Bi),...i("laufband",Ki),...i("technik",kt),...i("technik",t.pages.some(o=>o.background?.type==="photo")?nr:[]),...i("technik",yt),...i("steuerung",[...ni,...si,...rt(t).touch]),...i("laufband",rt(t).tickers),...rt(t).device.flatMap(([,o])=>i("ort",o))]:[...i("inhalte",se(t).filter(o=>o.key.startsWith("night.")||Hc.includes(o.key))),...i("inhalte",_e.filter(jr)),...i("aussehen",Lt(_e.filter(o=>o.key!=="design.css"&&!jr(o)&&!Vr(o.key)))),...i("bewegung",[...Lt(_e.filter(o=>o.key.startsWith("design.ambient"))),...this.displayMotionFields(t)]),...i("bewegung",vt),...i("bewegung",ft),...i("momente",Ke(t).filter(o=>!["name","enabled","kind"].includes(o.key))),...i("technik",se(t).filter(o=>Vs.includes(o.key))),...i("technik",se(t).filter(o=>!Wc.has(o.key)&&!o.key.startsWith("night."))),...i("technik",wt(t)),...i("technik",xt),...i("momente",ii),...i("technik",$t),...i("technik",Gi),...i("aussehen",ai)],r=new Set;return s.filter(o=>!r.has(`${o.step}|${o.key}|${o.label}`)&&!!r.add(`${o.step}|${o.key}|${o.label}`))}displayMotionFields(t){return[...ve.filter(i=>i.key==="design.chart_motion"||i.key.startsWith("design.motion.")),...se(t).filter(i=>i.key.startsWith("transition."))]}fold(t,i,s,r){let o=this.openFolds.has(t);return p`<details
      class="fold"
      ?open=${o}
      @toggle=${l=>{let d=l.target.open;d!==this.openFolds.has(t)&&(d?this.openFolds.add(t):this.openFolds.delete(t),typeof r=="function"&&this.requestUpdate())}}
    >
      <summary><b>${a(i)}</b><span>${s}</span></summary>
      <div class="fold-body">${typeof r=="function"?o?r():g:r}</div>
    </details>`}moods(t,i,s,r){return p`<div class="moods">
        ${t.map(o=>p`<button class="mood ${i===o.id?"on":""}" aria-pressed=${i===o.id?"true":"false"} @click=${()=>s(o.id)}>
            ${t===ui?p`<span class="mood-demo m-${o.id}" aria-hidden="true"><i></i><i></i><i></i></span>`:g}
            <b>${a(o.name)}</b><small>${a(o.hint)}</small>
          </button>`)}
        ${r??g}
      </div>
      ${i?g:p`<p class="muted small">${a("Eigene Mischung \u2013 unter \u201EAnpassen\u201C eingestellt.")}</p>`}`}places(){return[{step:"inhalte",label:a("Seite bearbeiten \u2013 Kacheln anordnen und einstellen"),key:"page-edit",help:a("Dashboard, Widgets, Layout, Inhalt, Seiten gestalten")},{step:"inhalte",label:a("Feste Kachel auf allen Seiten"),key:"fixed",help:a("Uhr, Datum oder Wetter immer sichtbar, Sperrfl\xE4che")},{step:"inhalte",label:a("Reihenfolge der Seiten"),key:"order",help:a("Sortieren, verschieben, nach oben, nach unten, auf allen Displays gleich")},{step:"inhalte",label:a("Mehrere Seiten auf einmal \xE4ndern"),key:"bulk",help:a("Auswahl, alle Seiten, Dauer, Hintergrund, \xDCbergang, Stil gemeinsam einstellen")},{step:"bewegung",label:a("Bewegtes Bild im Hintergrund"),key:"ambient",help:a("Hintergrund-Animation, St\xE4rke, dezent bis deutlich, Papierschnitt, Sternkarte, Formen, Linien")},{step:"steuerung",label:a("R\xE4ume und Ger\xE4te zum Bedienen"),key:"touch",help:a("Dashboard bearbeiten, Licht, Szenen, Skripte, Schalter")}]}settingMatches(){let t=this.settingQuery.trim().toLowerCase();if(t.length<2)return[];let i=t.split(/\s+/);return[...this.places(),...this.settingsIndex()].filter(s=>i.every(r=>`${s.label} ${s.help}`.toLowerCase().includes(r))).slice(0,8)}goToSetting(t){if((t.step==="steuerung"||t.key==="fixed"||t.key==="bulk")&&!this.all&&this.openDisplay(J),this.step=!this.all&&t.step==="technik"?"ort":t.step,t.key==="bulk"&&(this.bulk=[],this.bulkEdit=!1),t.step==="aussehen"){let i=t.key.startsWith("photos.")?"photos":Lc(t.key);i&&this.openFolds.add(`look:${i}`)}else if(t.step==="bewegung")this.openFolds.add(t.key==="photos.motion"?"move:photos":t.key.startsWith("design.moments")?"move:moments":t.key.includes("ambient")?"look:ambient":t.key.includes("transition")?"look:transition":"look:motion");else if(t.step==="momente"){let i=Ke(this.draft).find(o=>o.key===t.key),s=this.draft.events.find(o=>!i?.when||i.when(o))??this.draft.events[0],r=Dc(t.key);s&&(this.openEvent=s.id,this.momentTab=Mg(r??"rest"))}this.settingQuery="",this.searchOpen=!1,this.findKey=t.key,this.requestUpdate(),window.setTimeout(()=>{this.findKey="",this.requestUpdate()},3e3)}openSearch(){this.view==="display"&&(this.searchOpen=!0,this.requestUpdate(),this.updateComplete.then(()=>this.renderRoot.querySelector(".searchbox input")?.focus()))}renderSearchOverlay(){return p`<div class="scrim" @click=${t=>t.target===t.currentTarget&&this.closeSearch()}>
      <div class="searchbox" role="dialog" aria-label=${a("Einstellung suchen")} @keydown=${t=>t.key==="Escape"&&this.closeSearch()}>${this.renderSettingSearch()}</div>
    </div>`}closeSearch(){this.searchOpen=!1,this.settingQuery="",this.requestUpdate()}renderSettingSearch(){let t=this.settingMatches(),i=new Map((this.all?Mc:Br).map(([s,r])=>[s,a(r)]));return this.all||i.set("technik",a("Ger\xE4t")),p`<div class="setsearch">
      <input
        type="search"
        placeholder=${a("Einstellung suchen \u2026")}
        .value=${this.settingQuery}
        @input=${s=>{this.settingQuery=s.target.value,this.requestUpdate()}}
      />
      ${t.length?p`<div class="hits">${t.map(s=>p`<button @click=${()=>this.goToSetting(s)}><b>${s.label}</b><span>${i.get(s.step)??""}</span></button>`)}</div>`:this.settingQuery.trim().length>=2?p`<div class="hits"><span class="muted">${a("Nichts gefunden")}</span></div>`:g}
    </div>`}touchDrag(t,i){if(t.pointerType==="mouse")return;t.preventDefault();let s=t.currentTarget,r=[...s.closest("ol").children],o=c=>Bg(c.clientY,r.map(h=>h.getBoundingClientRect()));s.setPointerCapture?.(t.pointerId);let l=c=>{let h=o(c);h!==i&&r[h+Math.sign(h-i)]?.scrollIntoView?.({block:"nearest"}),this.dragOver=h,this.requestUpdate()},d=c=>{s.removeEventListener("pointermove",l),s.removeEventListener("pointerup",d),s.removeEventListener("pointercancel",d);let h=c.type==="pointerup"?o(c):i;this.dragOver=void 0,h!==i?this.moveRow(i,h):this.requestUpdate()};s.addEventListener("pointermove",l),s.addEventListener("pointerup",d),s.addEventListener("pointercancel",d)}moveRow(t,i){if(!this.all)return this.movePlaylist(t,i);let s=!1;this.mutate(r=>s=Ud(r,t,i)),s&&(this.pageIdx=i)}moveItems(t,i,s){let r=i-1;return[{icon:$("back","up"),text:a("Nach oben"),off:s||t===0,run:()=>this.moveRow(t,t-1)},{icon:$("back","down"),text:a("Nach unten"),off:s||t===r,run:()=>this.moveRow(t,t+1)},{icon:$("back","up"),text:a("Ganz nach oben"),off:t===0,run:()=>this.moveRow(t,0)},{icon:$("back","down"),text:a("Ganz nach unten"),off:t===r,run:()=>this.moveRow(t,r)}]}grip(t,i){return p`<span class="num ${this.findKey==="order"?"find":""}" title=${i?"":a("Ziehen zum Sortieren")} @pointerdown=${s=>!i&&this.touchDrag(s,t)}>${i?g:$("grip")}${t+1}</span>`}movePlaylist(t,i){!Number.isInteger(t)||t===i||(this.mutateDisplay(s=>{t<0||t>=s.playlist.length||i<0||i>=s.playlist.length||s.playlist.splice(i,0,...s.playlist.splice(t,1))}),this.pageIdx=i,this.condOpen=this.rulesOpen=-1)}mutateDisplay(t){this.mutate(i=>{let s=i.displays.find(r=>r.id===this.displayId);s&&t(s)})}async save(t=!1){if(!this.hass||!this.draft)return a("Home Assistant ist gerade nicht erreichbar.");let i=this.draft.events.find(Kc);if(i){let s=a("Beim Moment \u201E{name}\u201C fehlt noch der Ausl\xF6ser \u2013 bitte unter \u201EAnpassen\u201C w\xE4hlen oder den Moment l\xF6schen.",{name:i.name||i.id});return t||(this.view="display",this.displayId||(this.displayId=J),this.step="momente",this.openEvent=i.id,alert(s)),s}if(this.external&&!this.overwrite){this.overwrite=!0;let s=a("Inzwischen anderswo ge\xE4ndert \u2013 noch einmal \u201ESpeichern\u201C \xFCberschreibt diese \xC4nderungen.");return t||this.showNote({kind:"error",text:s}),s}this.saving=!0;try{let s=this.base?xo(JSON.parse(this.base),this.draft):[],r=JSON.stringify(this.draft),o=await this.hass.callWS({type:"ambiframe/config/save",config:this.draft,language:Dn(),...s.length&&{renamed:s}});return this.saved=r,this.base=o?.pages?JSON.stringify(o):r,this.external="",this.overwrite=!1,this.dirty=JSON.stringify(this.draft)!==r,t||this.showNote({kind:"ok",text:a("Gespeichert \u2013 alle Displays zeigen es sofort.")}),""}catch(s){let r=a("Speichern fehlgeschlagen: {msg}",{msg:te(s)});return t||alert(r),r}finally{this.saving=!1}}openPage(t,i){this.view!=="page"&&(this.backView=this.view==="status"||this.view==="gallery"||this.view==="versions"?"overview":this.view),this.editPage=t,this.view="page",i&&this.updateComplete.then(()=>this.renderRoot.querySelector("af-page-editor")?.open(i))}previewHass(){let t=this.hass;if(!t||this.previewMode!=="night")return t;let i={...t.states},s=this.previewDisplay?.night?.entity;return this.previewMode==="night"&&s&&(i[s]={...i[s]??{entity_id:s,attributes:{},last_changed:"",last_updated:""},state:"on"}),{...t,states:i}}previewConfig(t=this.hoverTheme){let i=this.draft,s=this.previewDisplay;if(!i||!s||!t&&!this.hoverColor&&!this.all)return i;let r=structuredClone(i),o=r.displays.find(l=>l.id===s.id);return this.all&&(delete o.theme,delete o.mode,delete o.design),t&&(this.all?r.design.theme=t:o.theme=t),this.hoverColor&&Object.assign(this.all?r.design:o.design??={},"palette"in this.hoverColor?{cover_colors:!1,photo_colors:!1}:{},this.hoverColor,"palette"in this.hoverColor&&!this.hoverColor.palette?{palette:"stil"}:{}),r}styleWeight(t){let i=this.draft?.pages.find(r=>r.id===t),s=i?.background;return!i||s?.type==="photo"||this.step==="bewegung"&&((s?.type??"none")!=="none"||s?.weather_art||s?.ambient)?0:i.widgets.some(r=>r.type==="weather"||r.type==="forecast")?100:i.widgets.length}previewPages(){let t=(this.draft?.pages??[]).map(o=>({page:o.id}));if(this.all&&this.step==="inhalte")return t;let i=this.all&&this.step==="technik"?(this.draft?.pages??[]).filter(o=>o.background?.type==="photo"):[];if(i.length)return i.map(o=>({page:o.id}));let s=this.previewDisplay?.playlist??[];if(!["aussehen","bewegung"].includes(this.step)||s.some(o=>this.styleWeight(o.page)))return s;let r=t.filter(o=>this.styleWeight(o.page));return r.length?r:s}currentPage(){let t=this.previewDisplay;if(!t)return;if(this.previewMode==="night")return t.night?.page??"__nacht";let i=this.previewPages();return i.length?i[(this.pageIdx%i.length+i.length)%i.length].page:void 0}setPreviewDevice(t,i){this.previewDevices={...this.previewDevices,[t]:i};try{localStorage.setItem(Gc,JSON.stringify(this.previewDevices))}catch{}this.requestUpdate()}renderScreens(t,i){let s=this.previewDevices[t.id]??"",r=t.orientation==="portrait"&&!this.all,o=l=>{let d=p`<af-display preview .hass=${this.previewHass()} .config=${this.previewConfig()} display-id=${t.id} .fixedPage=${this.currentPage()??null} .modeOverride=${i}></af-display>`;if(!l)return p`<div class="screen ${r?"portrait":""}">${d}</div>`;let{w:c,h}=mc(l,r);return p`<div class="screen dev-screen" style="aspect-ratio:${c} / ${h};${h>c?"max-height:70vh;align-self:center;":""}" title="${l.name} · ${c}×${h}${l.approx?" \u2248":""}">
        <div class="dev" style="width:${c}px;height:${h}px" data-w=${c}>${d}</div>
      </div>`};return s==="__side"&&!matchMedia("(max-width: 1000px)").matches?p`<div class="side">
        ${uc.map(l=>na.find(d=>d.id===l)).map(l=>p`<figure>${o(l)}<figcaption>${l.name}</figcaption></figure>`)}
      </div>`:o(na.find(l=>l.id===s))}renderPreview(){let t=this.previewDisplay;if(!t)return g;let i=this.draft?.pages.find(o=>o.id===this.currentPage()),s=this.previewMode==="light"||this.previewMode==="dark"?this.previewMode:void 0,r=this.previewDevices[t.id]??"";return p`<aside class="preview">
      ${this.renderScreens(t,s)}
      <label class="inline"
        >${a("Ger\xE4t")}
        <select @change=${o=>this.setPreviewDevice(t.id,o.target.value)}>
          <option value="" ?selected=${!r}>${a("Frei (Breite der Vorschau)")}</option>
          <option value="__side" ?selected=${r==="__side"}>${a("Mehrere Ger\xE4te nebeneinander")}</option>
          ${na.map(o=>p`<option value=${o.id} ?selected=${r===o.id}>${o.name} · ${o.w}×${o.h}${o.approx?" \u2248":""}</option>`)}
        </select>
      </label>
      <div class="controls">
        <div class="pager">
          <button class="icon" title=${a("Vorherige Seite")} aria-label=${a("Vorherige Seite")} @click=${()=>this.pageIdx--}>${$("back")}</button>
          <span>${i?.name??a("keine Seite")}</span>
          <button class="icon" title=${a("N\xE4chste Seite")} aria-label=${a("N\xE4chste Seite")} @click=${()=>this.pageIdx++}>${$("forward")}</button>
          <button class="icon" title=${a("Bewegung abspielen")} aria-label=${a("Bewegung abspielen")} @click=${()=>this.renderRoot.querySelector(".preview af-display")?.replay()}>${$("play")}</button>
        </div>
        <div class="seg">
          ${[["","Automatisch"],["light","Hell"],["dark","Dunkel"],["night","Nacht"]].map(([o,l])=>p`<button class=${this.previewMode===o?"on":""} aria-pressed=${this.previewMode===o?"true":"false"} @click=${()=>this.previewMode=o}>${a(l)}</button>`)}
        </div>
      </div>
      <p class="hint">
        ${this.all?a("Vorschau: so sieht ein Display ohne eigene Abweichungen aus."):a("Vorschau mit deinen echten Daten \u2013 ge\xE4ndert wird erst beim Speichern.")}
      </p>
    </aside>`}renderOverview(){let t=this.draft;return p`<div class="overview">
      <header class="top">
        <div>
          <h1>${a("Deine Displays")}</h1>
          <p class="muted">${a("{on} von {n} verbunden",{on:t.displays.filter(i=>this.status[i.id]?.online).length,n:t.displays.length})}</p>
        </div>
        <button class="primary" @click=${()=>this.setup="display"}>+ ${a("Display hinzuf\xFCgen")}</button>
      </header>
      ${this.renderResume()} ${this.renderFirstSteps()}
      <article class="allcard" @click=${i=>i.target instanceof HTMLButtonElement||this.openDisplay(J)}>
        <span class="ic big">${$("sparkle")}</span>
        <div>
          <h2><button class="cardlink" @click=${()=>this.openDisplay(J)}>${a("Alle Displays")}</button></h2>
          <span class="muted">${a("Gemeinsames Aussehen, Momente, Seiten-Bibliothek, Fotos & KI \u2013 gilt \xFCberall, wo ein Display nichts Eigenes festlegt.")}</span>
        </div>
        <div class="chips">
          <span class="chip">${$("page")} ${a("{n} Seiten",{n:t.pages.length})}</span>
          <span class="chip">${$("bell")} ${a("{n} Momente",{n:t.events.length})}</span>
        </div>
      </article>
      <div class="cards ${t.displays.length===1?"one":""}">
        ${t.displays.map(i=>{let s=this.status[i.id],r=Be.find(l=>l.id===i.profile),o=[i.theme&&a("eigener Stil"),i.mode&&a("eigenes Hell/Dunkel"),i.design&&Object.keys(i.design).length&&a("eigenes Design")].filter(Boolean);return p`<article class="dcard" @click=${l=>l.target.closest("button")||this.openDisplay(i.id)}>
            <div class="mini"><af-display preview still .hass=${this.hass} .config=${t} display-id=${i.id} .speed=${.15}></af-display></div>
            <div class="meta">
              <div>
                <h2><button class="cardlink" @click=${()=>this.openDisplay(i.id)}>${i.name}</button></h2>
                <span class="muted">${r?a(r.name):a("eigenes Profil")} · ${a("{n} Seiten",{n:i.playlist.length})}${o.length?` \xB7 ${o.join(", ")}`:""}</span>
              </div>
              <span class="pill ${s?.online?"ok":""}">${s?.online?a("verbunden"):a("nicht verbunden")}</span>
            </div>
            ${this.renderDevices(s)}
            <div class="quick">
              ${Br.map(([l,d])=>p`<button class="small ghost" aria-label=${`${i.name}: ${a(d)}`} @click=${()=>(this.openDisplay(i.id),this.goStep(l))}>${C(Nc[l])}${a(d)}</button>`)}
              <button class="small ghost" aria-label=${`${i.name}: ${a("Kopieren")}`} title=${a("Neues Display mit allen Einstellungen von diesem")} @click=${()=>this.duplicateDisplay(i)}>${C("mdi:content-copy")}${a("Kopieren")}</button>
            </div>
          </article>`})}
      </div>
      ${this.star?p`<p class="star">
            <span>${a("Gef\xE4llt dir Ambiframe? Ein Stern auf GitHub hilft anderen, es zu finden.")}</span>
            <a href=${Qs} target="_blank" rel="noopener" @click=${this.dropStar}>${a("Stern geben")}</a>
            <button class="icon" title=${a("Nicht mehr zeigen")} aria-label=${a("Nicht mehr zeigen")} @click=${this.dropStar}>${$("close")}</button>
          </p>`:g}
    </div>`}renderDevices(t){if(!t?.clients?.length)return g;let i=r=>this.draft?.pages.find(o=>o.id===r)?.name??r??"\u2013",s=r=>{if(!r)return a("nie");let o=Math.round((Date.now()-new Date(r).getTime())/1e3);return o<60?a("gerade eben"):o<3600?a("vor {n} min",{n:Math.round(o/60)}):a("vor {n} h",{n:Math.round(o/3600)})};return p`<ul class="devices">
      ${t.clients.map(r=>p`<li>
          <span class="dot ${r.hidden?"sleep":"on"}"></span>
          <b>${r.name}</b>
          <span class="muted"
            >${r.safe?`${a("Notfallmodus")} (${a(r.safe)})`:r.hidden?a("Bildschirm aus"):i(r.page)} · ${s(r.last_seen)}${r.version&&r.version!=="2026-12-30T09:20:11.256Z"?` \xB7 ${a("\xE4ltere Version")}`:""}</span
          >
        </li>`)}
      ${t.paused?p`<li class="muted">${a("Pausiert")}${t.until?` ${a("bis {when}",{when:new Date(t.until).toLocaleTimeString(be(),{hour:"2-digit",minute:"2-digit"})})}`:""}</li>`:g}
    </ul>`}goStep(t){if(this.step=t,this.pageIdx=0,this.bulk=null,this.bulkEdit=!1,t==="aussehen"||t==="bewegung"){let i=this.previewPages();this.pageIdx=i.reduce((s,r,o)=>this.styleWeight(r.page)>this.styleWeight(i[s].page)?o:s,0)}this.renderRoot.querySelector(".content")?.scrollTo?.({top:0})}openDisplay(t){this.displayId=t,this.view="display",this.goStep(t===J?"aussehen":"inhalte"),this.hoverTheme="",this.hoverColor=void 0,this.openEvent=""}isSaved(t){try{return JSON.parse(this.saved).displays.some(i=>i.id===t)}catch{return!1}}renderOrt(t){let i=t.profile==="tv"||!!t.stream?.enabled;return p`
      <label class="field">${a("Name")}<input .value=${t.name} @input=${s=>this.mutateDisplay(r=>r.name=s.target.value)} /></label>
      <h2>${a("Wo h\xE4ngt es?")}</h2>
      <p class="muted">${a("Der Ort setzt passende Vorgaben \u2013 alles l\xE4sst sich danach \xE4ndern.")}</p>
      <div class="grid3">
        ${Be.map(s=>p`<button class="choice ${t.profile===s.id?"on":""}" @click=${()=>this.applyProfile(s.id)}>
            <span class="ic">${$(s.icon)}</span><b>${a(s.name)}</b><small>${a(s.hint)}</small>
          </button>`)}
      </div>
      <h2>${a("Auf welchem Ger\xE4t?")}</h2>
      <div class="grid3">
        <button class="choice ${i?"":"on"}" @click=${()=>this.mutateDisplay(s=>s.stream&&(s.stream.enabled=!1))}>
          <span class="ic">${$("tablet")}</span><b>${a("Tablet, iPad oder Bilderrahmen")}</b>
          <small>${a("Fully Kiosk, ein Browser im Vollbild oder die Karte in der Home-Assistant-App")}</small>
        </button>
        <button
          class="choice ${i?"on":""}"
          @click=${()=>this.mutateDisplay(s=>{s.stream={...s.stream??{},enabled:!0},s.profile="tv"})}
        >
          <span class="ic">${$("tv")}</span><b>${a("Fernseher")}</b><small>${a("Als Videostream an Apple TV, Chromecast oder LG webOS")}</small>
        </button>
      </div>
      ${i?g:p`<h2>${a("Was darf man hier?")}</h2>
            <af-touch-editor .hass=${this.hass} .config=${this.draft} .display=${t} .highlight=${this.findKey} .mutate=${s=>this.mutate(s)} .toAll=${this.openControl}></af-touch-editor>`}
      ${this.isSaved(t.id)?p`<div class="howto">
        <b>${a("Ger\xE4t verbinden")}</b>
        <af-connect .hass=${this.hass} .displayId=${t.id} .name=${t.name} ?many=${this.draft.displays.length>1}>${this.renderCardReload(t)}</af-connect>
      </div>`:p`<p class="muted">${a("Nach dem Speichern erscheint hier der QR-Code, mit dem du das Ger\xE4t verbindest.")}</p>`}
    `}duplicateDisplay(t){let i="";this.mutate(r=>i=Qg(r,t.id)),this.openDisplay(i),this.goStep("ort");let s=t.watchdog?` ${a("Die \xDCberwachung stellst du f\xFCr das neue Ger\xE4t selbst ein.")}`:"";this.showNote({kind:"ok",text:a("Kopie angelegt \u2013 gib ihr einen Namen und speichere.")+s})}deleteDisplay(t){let i=a("\u201E{name}\u201C l\xF6schen? Ger\xE4te, die es zeigen, fragen danach, welches Display sie zeigen sollen. Bis zum Speichern l\xE4sst sich das r\xFCckg\xE4ngig machen.",{name:t.name});confirm(i)&&(this.mutate(s=>Yg(s,t.id)),this.view="overview")}async importShared(t,i){let s=l=>this.showNote({kind:"error",text:a("Import fehlgeschlagen: {error}",{error:te(l)})}),r;try{r=$e(t)}catch(l){return s(l)}if(!r||typeof r!="object")return s(a("nichts erkannt"));if(r.ambiframe_style&&typeof r.ambiframe_style=="object")return this.mutate(l=>{let d=Object.fromEntries(Object.entries(l.design).filter(([c])=>Li.includes(c)));l.design={...structuredClone(qe(r.ambiframe_style)),...d}}),this.showNote({kind:"ok",text:a("Stil \xFCbernommen \u2013 mit \u201ESpeichern\u201C dauerhaft machen.")});if(r.ambiframe_moment&&typeof r.ambiframe_moment=="object"){let l=structuredClone(r.ambiframe_moment);l.id=G(Ae(i??l.name??l.title??"moment"),this.draft.events.map(c=>c.id)),i&&(l.name=i),this.mutate(c=>{c.events.push(l)});let d=ns(l,this.hass);return this.view="overview",this.showNote({kind:"ok",text:d.length?a("Moment \u201E{name}\u201C angelegt \u2013 bitte unter Momente \u2192 Anpassen diese Entit\xE4ten tauschen: {list}",{name:l.name||l.title,list:d.join(", ")}):a("Moment \u201E{name}\u201C angelegt.",{name:l.name||l.title})})}let o=r.ambiframe_page??r;if(!Array.isArray(o.widgets))return s(a("keine Seite, kein Stil und kein Moment erkannt"));this.backView="overview",this.view="page",await this.updateComplete,this.renderRoot.querySelector("af-page-editor")?.importPage(o,i)}renderCardReload(t){return p`<label class="check" slot="ipad">
      <input
        type="checkbox"
        .checked=${t.card_reload===!0}
        @change=${i=>{let s=i.target.checked;this.mutateDisplay(r=>{s?r.card_reload=!0:delete r.card_reload})}}
      />
      <span><b>${a("iPad/HA-App: selbst neu laden")}</b><br /><span class="muted">${a("Einschalten, wenn das Ger\xE4t nur Ambiframe zeigt: dann holt es Updates und heilt sich selbst. Sonst zeigt die Karte einen Hinweis mit \u201ENeu laden\u201C, weil ein Neuladen die ganze App neu startet.")}</span></span>
    </label>`}applyProfile(t){let i=Be.find(s=>s.id===t);i&&this.mutateDisplay(s=>{Object.assign(s,structuredClone(i.display)),s.profile=i.id})}setOften(t,i){if(i==="rules"){this.rulesOpen=t,this.requestUpdate();return}this.mutateDisplay(s=>{let r=s.playlist[t];delete r.every,i==="at"?r.at=r.at?.length?r.at:["*:00"]:(delete r.at,Number(i)>1&&(r.every=Number(i)))})}setTimes(t,i){let s=Wg(i);this.mutateDisplay(r=>{s.length?r.playlist[t].at=s:delete r.playlist[t].at})}renderInhalte(t){let i=this.draft,s=c=>i.pages.find(h=>h.id===c),r=Be.find(c=>c.id===t.profile),o=(this.pageIdx%Math.max(1,t.playlist.length)+t.playlist.length)%Math.max(1,t.playlist.length),l=t.playlist.length>=ci&&!!this.pageQuery.trim(),d=t.playlist.map(c=>!l||Ji(this.pageQuery,s(c.page)));return p`
      <p class="muted">${a("Die Seiten laufen nacheinander. Antippen zeigt eine Seite in der Vorschau und \xF6ffnet ihre Einstellungen, Ziehen \xE4ndert die Reihenfolge.")}</p>
      ${t.playlist.length?p`<div class="adder bulkpick"><button aria-haspopup="dialog" @click=${()=>this.dayOpen=!0}>${$("play")} ${a("Ein Tag im Zeitraffer")}</button>
            <button aria-haspopup="dialog" @click=${()=>this.statsOpen=!0}>${$("chart")} ${a("Seitenstatistik")}</button></div>`:g}
      ${this.renderPageSearch(t.playlist.length,d.filter(Boolean).length)}
      <ol class="playlist sort" @dragstart=${this.mouseDrag} @dragover=${this.mouseDrag} @drop=${this.mouseDrag} @dragend=${this.mouseDrag}>
        ${t.playlist.map((c,h)=>{if(!d[h])return g;let u=s(c.page),m=_t(c.show_if);return p`<li
            class="${o===h?"on":""} ${this.dragOver===h?"over":""}"
            data-i=${h}
            draggable=${l?"false":"true"}
            @click=${()=>this.pageIdx=h}
          >
            ${this.grip(h,l)}
            <div class="what thumbed">
              ${nt(u)}
              <div>
                <button class="rowname" aria-expanded=${o===h?"true":"false"}>${u?.name??c.page}</button>
                <span class="types">${this.rowSummary(c,u)}</span>
                ${Rc(c,b=>s(b)?.name??b)?p`<button class="rules-sum" title=${a("Regeln bearbeiten")} @click=${b=>(b.stopPropagation(),this.rulesOpen=this.rulesOpen===h?-1:h)}>
                      ${Rc(c,b=>s(b)?.name??b)}
                    </button>`:g}
              </div>
            </div>
            <span class="btns" @click=${b=>b.stopPropagation()}>
              <button class="small ghost ${this.findKey==="page-edit"?"find":""}" aria-label=${`${a("Seite bearbeiten")}: ${u?.name??c.page}`} title=${a("Kacheln der Seite anordnen und einstellen")} @click=${()=>this.openPage(c.page)}>${a("Seite bearbeiten")}</button>
              ${this.rowMenuFor(`p:${h}`,u?.name??c.page,[...this.moveItems(h,t.playlist.length,l),{icon:$("clock"),text:a("Bedingung \u2026"),run:()=>(this.pageIdx=h,this.condOpen=this.condOpen===h?-1:h)},{icon:$("timer"),text:a("Regeln \u2026"),run:()=>(this.pageIdx=h,this.rulesOpen=this.rulesOpen===h?-1:h)},{icon:$("close"),text:a("Entfernen"),danger:!0,run:()=>{this.condOpen>=h&&(this.condOpen=this.condOpen===h?-1:this.condOpen-1),this.rulesOpen>=h&&(this.rulesOpen=this.rulesOpen===h?-1:this.rulesOpen-1),this.mutateDisplay(b=>b.playlist.splice(h,1))}}])}
            </span>
            ${o===h?p`<div class="opts" @click=${b=>b.stopPropagation()}>
            <label class="opt"><span>${a("Wann?")}</span><select @change=${b=>this.setWhen(h,b.target.value)}>
              ${Te.map(b=>p`<option value=${b.id} ?selected=${m===b.id}>${a(b.name)}</option>`)}
              <option value="custom" ?selected=${m==="custom"}>${a("eigene Bedingung \u2026")}</option>
            </select></label>
            <label class="opt"><span>${a("Wie oft?")}</span><select @change=${b=>{let f=b.target,w=f.value;w==="rules"&&(f.value=c.at?.length?"at":String(c.every??"")),this.setOften(h,w)}}>
              ${Gr.map(([b,f])=>p`<option value=${b} ?selected=${(c.at?.length?"at":String(c.every??""))===b}>${a(f)}</option>`)}
              ${c.every&&!Gr.some(([b])=>b===String(c.every))?p`<option value=${String(c.every)} selected>${a("jede {n}. Runde",{n:c.every})}</option>`:g}
              <option value="rules">${a("weitere Regeln \u2026")}</option>
            </select></label>
            <label class="opt dur"><span>${a("Dauer")}</span>
              <input
                type="number"
                min="5"
                aria-label=${a("Sekunden")}
                placeholder=${String(u?.duration??30)}
                .value=${c.duration?String(c.duration):""}
                @change=${b=>this.mutateDisplay(f=>{let w=Number(b.target.value);w>0?f.playlist[h].duration=w:delete f.playlist[h].duration})}
              /><i>s</i>
            </label>
              </div>`:g}
            ${o===h&&c.at?.length?p`<label class="cond at" @click=${b=>b.stopPropagation()}>
                  ${a("Uhrzeiten")}
                  <input
                    .value=${c.at.join(", ")}
                    placeholder="*:00, 07:30"
                    @change=${b=>this.setTimes(h,b.target.value)}
                  />
                  <span class="hint">${a("\u201E*:00\u201C = jede volle Stunde, \u201E07:30\u201C = t\xE4glich um halb acht. Die Seite schiebt sich dann dazwischen und kommt sonst nicht.")}</span>
                </label>`:g}
            ${this.rulesOpen===h?p`<div class="cond" @click=${b=>b.stopPropagation()}>
                  ${this.form(Rg(t.playlist.filter(b=>b.page!==c.page&&!b.follows).map(b=>[b.page,s(b.page)?.name??b.page])),{gap:c.gap,per_day:c.per_day,weekdays:c.weekdays??[],new_if:c.new_if??"",follows:c.follows??""},b=>this.mutateDisplay(f=>{let w=f.playlist[h];for(let y of Pg){let k=b[y];k===void 0||k===""||k===null||Array.isArray(k)&&!k.length||typeof k=="number"&&!(k>0)?delete w[y]:w[y]=k}}))}
                </div>`:g}
            ${this.condOpen===h||o===h&&m==="custom"?p`<div class="cond" @click=${b=>b.stopPropagation()}>
                  ${this.form([{key:"show_if",label:"Nur zeigen, wenn \u2026",type:"conditions"}],{show_if:c.show_if??[]},b=>this.mutateDisplay(f=>{b.show_if?.length?f.playlist[h].show_if=b.show_if:delete f.playlist[h].show_if}))}
                </div>`:g}
          </li>`})}
      </ol>
      <div class="adder">
        <button class="primary" @click=${()=>this.pageWizard=!0}>${$("plus")} ${a("Seite hinzuf\xFCgen")}</button>
        ${r?p`<button class="ghost" @click=${()=>this.mutateDisplay(c=>c.playlist=Ui(r,i.pages,ri(i)))}>
              ${a("Vorschlag f\xFCr \u201E{name}\u201C \xFCbernehmen",{name:a(r.name)})}
            </button>`:g}
        ${t.playlist.length>1?p`<button class="ghost" @click=${()=>(this.openDisplay(J),this.goStep("inhalte"),this.bulk=i.pages.filter(c=>t.playlist.some(h=>h.page===c.id)).map(c=>c.id))}>${a("Mehrere Seiten auf einmal \xE4ndern")}</button>`:g}
      </div>
      <h2>${a("Laufband")}</h2>
      <p class="muted">
        ${a("Zuhause: {on} von {n} Zeilen an \xB7 Nachrichten: {news}",{on:(i.design.home_ticker??[]).filter(c=>c.enabled!==!1&&(!c.displays?.length||c.displays.includes(t.id))).length,n:(i.design.home_ticker??[]).length,news:i.design.news_band?.enabled?a("an"):a("aus")})}
      </p>
      ${this.form([...Hc.map(c=>se(i).find(h=>h.key===c)),..._e.filter(jr)].filter(Boolean),t,c=>this.replaceDisplay(c))}
      <p>
        <button class="small ghost" @click=${()=>(this.openDisplay(J),this.step="laufband")}>${a("Zeilen und Quellen bearbeiten")} ↗</button>
      </p>
      <h2>${a("Nachts")}</h2>
      ${this.form(se(i).filter(c=>c.key.startsWith("night.")),t,c=>this.replaceDisplay(c))}
    `}rowSummary(t,i){let s=_t(t.show_if),r=t.at?.length?t.at.join(", "):t.every?Gr.find(([o])=>o===String(t.every))?.[1]??a("jede {n}. Runde",{n:t.every}):"";return[a(Te.find(o=>o.id===s)?.name??"eigene Bedingung \u2026"),r&&a(r),`${t.duration||i?.duration||30} s`].filter(Boolean).join(" \xB7 ")}widgetTags(t){let i=[...new Set((t?.widgets??[]).map(s=>a(N[s.type]?.name??s.type)))];return i.slice(0,3).join(" \xB7 ")+(i.length>3?` +${i.length-3}`:"")}rowMenuFor(t,i,s){let r=this.rowMenu===t;return p`<span class="rel">
      <button
        class="icon"
        aria-haspopup="menu"
        aria-expanded=${r?"true":"false"}
        title=${a("Weitere Aktionen")}
        aria-label=${`${a("Weitere Aktionen")}: ${i}`}
        @click=${()=>{this.rowMenu=r?"":t,r||this.updateComplete.then(()=>{let o=this.renderRoot.querySelector(".rel > .menu.rowmenu"),l=o?.closest(".row, article, .moment")?.getBoundingClientRect();o&&l&&o.getBoundingClientRect().left<l.left&&Object.assign(o.style,{left:"0",right:"auto"}),o?.querySelector("[role=menuitem]:not([disabled])")?.focus()})}}
      >
        ${$("dots")}
      </button>
      ${r?p`<div class="menu rowmenu" role="menu" aria-label=${i} @click=${()=>this.rowMenu=""}>
            ${s.map(o=>p`<button role="menuitem" class=${o.danger?"danger":""} ?disabled=${o.off} @click=${o.run}>
                  ${o.icon}<span>${o.text}</span>${o.hint?p`<small>${o.hint}</small>`:g}
                </button>`)}
          </div>`:g}
    </span>`}renderPageSearch(t,i){return t<ci?g:p`<div class="pagesearch">
      ${C("mdi:magnify")}
      <input type="search" placeholder=${a("Seite suchen: Name oder Kachel")} aria-label=${a("Seite suchen: Name oder Kachel")} .value=${this.pageQuery} @input=${s=>this.pageQuery=s.target.value} />
      <span class="muted" role="status">${this.pageQuery.trim()?i?a("{n} von {of}",{n:i,of:t}):a("Nichts gefunden"):""}</span>
    </div>`}renderLibrary(){let t=this.draft,i=(this.pageIdx%Math.max(1,t.pages.length)+t.pages.length)%Math.max(1,t.pages.length);if(this.bulk&&this.bulkEdit)return this.renderBulk();let s=this.bulk,r=Vd(t),o=h=>t.displays.filter(u=>u.playlist.some(m=>m.page===h.id)||u.night?.page===h.id).map(u=>u.name),l=t.pages.length>=ci&&!!this.pageQuery.trim(),d=new Set(t.pages.filter(h=>!l||Ji(this.pageQuery,h,o(h))).map(h=>h.id)),c=h=>this.bulk=s.includes(h)?s.filter(u=>u!==h):[...s,h];return p`
      <p class="muted">${a("Jede Seite gibt es nur einmal \u2013 die Displays w\xE4hlen in \u201EInhalte\u201C, welche sie zeigen. Ziehen \xE4ndert die Reihenfolge auf allen Displays.")}</p>
      ${s||!r.length?g:p`<div class="order">
            <p>${a("Andere Reihenfolge als in dieser Liste: {names}.",{names:r.map(h=>h.name).join(", ")})} ${a("Alle angleichen an:")}</p>
            <div class="adder bulkpick">
              ${r.map(h=>p`<button @click=${()=>this.mutate(u=>Dr(u,h.id))}>${h.name}</button>`)}
              <button @click=${()=>this.mutate(h=>Dr(h))}>${a("diese Liste")}</button>
            </div>
          </div>`}
      ${s?p`<div class="adder bulkpick">
            <button ?disabled=${!d.size} @click=${()=>this.bulk=[...new Set([...l?s:[],...d])]}>${l?a("Alle Treffer dazu"):a("Alle")}</button>
            ${t.displays.map(h=>p`<button @click=${()=>this.bulk=t.pages.filter(u=>h.playlist.some(m=>m.page===u.id)).map(u=>u.id)}>${h.name}</button>`)}
            ${t.pages.some(h=>h.background?.type==="photo")?p`<button @click=${()=>this.bulk=t.pages.filter(h=>h.background?.type==="photo").map(h=>h.id)}>${a("Seiten mit Fotos")}</button>`:g}
            <button @click=${()=>this.bulk=[]}>${a("Keine")}</button>
          </div>`:t.pages.length>1?p`<div class="adder bulkpick"><button @click=${()=>this.bulk=[]}>${a("Mehrere Seiten auf einmal \xE4ndern")}</button></div>`:g}
      ${this.renderPageSearch(t.pages.length,d.size)}
      <ol class="playlist lib ${s?"":"sort"}" @dragstart=${this.mouseDrag} @dragover=${this.mouseDrag} @drop=${this.mouseDrag} @dragend=${this.mouseDrag}>
        ${t.pages.map((h,u)=>{if(!d.has(h.id))return g;if(s){let b=s.includes(h.id);return p`<li class=${b?"on":""}>
              <label class="pickrow">
                <input type="checkbox" .checked=${b} @change=${()=>(this.pageIdx=u,c(h.id))} />
                <span class="what"><b>${h.name}</b><span class="types">${this.widgetTags(h)}</span></span>
              </label>
            </li>`}let m=o(h);return p`<li class="${i===u?"on":""} ${this.dragOver===u?"over":""}" data-i=${u} draggable=${l?"false":"true"} @click=${()=>this.pageIdx=u}>
            ${this.grip(u,l)}
            <div class="what">
              <button class="rowname" aria-current=${i===u?"true":"false"}>${h.name}</button>
              <span class="types">${this.widgetTags(h)}</span>
            </div>
            <span class="muted users">${m.length?m.join(", "):a("von keinem Display gezeigt")}</span>
            <span class="btns" @click=${b=>b.stopPropagation()}>
              <button class="small ghost ${this.findKey==="page-edit"?"find":""}" aria-label=${`${a("Seite bearbeiten")}: ${h.name}`} title=${a("Kacheln der Seite anordnen und einstellen")} @click=${()=>this.openPage(h.id)}>${a("Seite bearbeiten")}</button>
              ${this.rowMenuFor(`s:${h.id}`,h.name,this.moveItems(u,t.pages.length,l))}
            </span>
          </li>`})}
      </ol>
      ${s?p`<div class="bulkbar">
            <b role="status">${a("Gew\xE4hlt: {n}",{n:s.length})}</b>
            <button @click=${()=>this.bulk=null}>${a("Abbrechen")}</button>
            <button class="primary" ?disabled=${!s.length} @click=${()=>this.openBulk()}>${a("\xC4ndern \u2026")}</button>
          </div>`:p`<div class="adder">
              <button class="primary" @click=${()=>this.pageWizard=!0}>${$("plus")} ${a("Neue Seite")}</button>
            </div>
            ${this.renderFixedTiles()}`}
    `}openBulk(){this.bulkEdit=!0,this.pageIdx=Math.max(0,this.draft.pages.findIndex(t=>this.bulk.includes(t.id))),this.renderRoot.querySelector(".content")?.scrollTo?.({top:0})}renderBulk(){let t=this.draft,i=t.pages.filter(s=>this.bulk.includes(s.id));return p`
      <div class="adder bulkpick">
        <button @click=${()=>this.bulkEdit=!1}>${$("back")} ${a("Auswahl")}</button>
        <button @click=${()=>(this.bulk=null,this.bulkEdit=!1)}>${a("Fertig")}</button>
      </div>
      <h2>${a("Gew\xE4hlte Seiten \xE4ndern ({n})",{n:i.length})}</h2>
      <p class="muted">${a("Nur was du anfasst, \xE4ndert sich \u2013 auf allen gew\xE4hlten Seiten. Antippen zeigt eine Seite in der Vorschau.")}</p>
      <div class="adder bulkpick">
        ${i.map(s=>{let r=t.pages.indexOf(s);return p`<button class=${this.pageIdx===r?"on":""} aria-pressed=${this.pageIdx===r?"true":"false"} @click=${()=>this.pageIdx=r}>${s.name}</button>`})}
      </div>
      <af-bulk-pages .hass=${this.hass} .config=${t} .ids=${i.map(s=>s.id)} .mutate=${(s,r)=>this.mutate(s,r)}></af-bulk-pages>
    `}renderFixedTiles(){let t=this.draft,i=t.fixed??[],s=t.pages.find(o=>o.palette!=="night"&&o.background?.type!=="photo")??t.pages[0],r=o=>{let l="";this.mutate(d=>l=Sd(d,o,this.hass)),this.openPage(s.id,l)};return p`<h2 class=${this.findKey==="fixed"?"find":""}>${a("Feste Kacheln")}</h2>
      <p class="muted">${a("Stehen auf jeder Seite an derselben Stelle und bleiben beim Seitenwechsel ruhig stehen. Im Seiteneditor ist ihr Platz gesperrt; wo schon etwas steht, r\xFCckt die Seite zusammen.")}</p>
      ${i.length?p`<ol class="playlist lib">
            ${i.map(o=>{let l=a(N[o.type]?.name??o.type),d=o.displays?.length?t.displays.filter(c=>o.displays.includes(c.id)).map(c=>c.name).join(", "):a("alle Displays");return p`<li>
                <span class="num">${C(N[o.type]?.icon)}</span>
                <div class="what"><button class="rowname" @click=${()=>this.openPage(s.id,o.id)}>${l}</button><span class="types muted wrap">${Ws(Rs(t,o),t.pages.length)}</span></div>
                <span class="muted users">${d}</span>
                <button class="small ghost" aria-label=${`${a("Bearbeiten")}: ${l}`} @click=${()=>this.openPage(s.id,o.id)}>${a("Bearbeiten")}</button>
              </li>`})}
          </ol>`:g}
      ${s?p`<div class="adder">${["clock","date","weather","infoline"].map(o=>p`<button @click=${()=>r(o)}>${$("plus")} ${a(N[o].name)}</button>`)}</div>
            <p class="muted">${a("Jede andere Kachel: auf einer Seite anklicken und \u201EAuf allen Seiten zeigen\u201C ankreuzen.")}</p>`:g}`}setWhen(t,i){this.condOpen=i==="custom"?t:-1;let s=Te.find(r=>r.id===i);s&&this.mutateDisplay(r=>{s.show_if.length?r.playlist[t].show_if=structuredClone(s.show_if):delete r.playlist[t].show_if})}renderPageWizard(){if(!this.pageWizard||!this.draft)return g;let t=()=>this.pageWizard=!1;return p`<af-page-wizard
      .hass=${this.hass}
      .config=${this.draft}
      .displayId=${this.all?"":this.displayId}
      existing
      @page-wizard-close=${t}
      @page-wizard-existing=${i=>{t(),this.mutateDisplay(s=>s.playlist.push({page:i.detail})),this.pageIdx=(this.display?.playlist.length??1)-1}}
      @page-wizard-done=${i=>{t();let s="";this.mutate(o=>s=Ts(o,i.detail.result));let r=this.all?this.draft.pages.length-1:this.display?.playlist.findIndex(o=>o.page===s)??-1;r>=0&&(this.pageIdx=r),this.showNote({kind:"ok",text:a("\u201E{name}\u201C ist angelegt. Mit \u201ESpeichern\u201C kommt sie aufs Display.",{name:i.detail.result.name})}),i.detail.edit&&this.openPage(s)}}
    ></af-page-wizard>`}origin(t,i){return this.all?g:t!==void 0?p`<button class="origin own" title=${a("Auf \u201Ewie alle Displays\u201C zur\xFCcksetzen")} @click=${i}>${a("eigener Wert")} ↺</button>`:p`<button class="origin" title=${a("Zur Seite \u201EAlle Displays\u201C")} @click=${()=>this.openDisplay(J)}>${a("wie alle Displays")} ↗</button>`}renderAussehen(){let t=this.draft,i=this.all?void 0:this.display,s=ot(i?.theme??t.design.theme).theme,r=i?.design?.palette??t.design.palette,o=r==="stil"?void 0:r,l=i?.design?.motif??t.design.motif,d=l==="dye"?void 0:l,c=i?.design?.cover_colors??t.design.cover_colors,h=i?.design?.photo_colors??t.design.photo_colors,u=i?.mode??t.design.mode??"auto",m=i?.design?.card_style??t.design.card_style,b=i?.design?.gap??t.design.gap,f=i?.design?.radius??t.design.radius,w=i?.design?.glass??t.design.glass;return p`
      <div class="row-head">
        <h2>${a("Stil")}</h2>
        ${this.origin(i?.theme,()=>this.mutateDisplay(y=>delete y.theme))}
      </div>
      <p class="muted">
        <span class="by-mouse">${a("Mit der Maus \xFCber einen Stil fahren zeigt ihn in der Vorschau mit deinen Inhalten, Klicken \xFCbernimmt ihn. R\xFCckg\xE4ngig geht oben in der Leiste.")}</span>
        <span class="by-touch">${a("Antippen \xFCbernimmt einen Stil. R\xFCckg\xE4ngig geht oben \xFCber das Men\xFC.")}</span>
      </p>
      ${this.renderLookSuggest()}
      ${this.all&&t.displays.some(y=>y.theme&&ot(y.theme).theme!==ot(t.design.theme).theme)?p`<p class="hint">${a("Eigener Stil bisher: {list}. W\xE4hlst du hier einen Stil, gilt er f\xFCr alle Displays.",{list:t.displays.filter(y=>y.theme&&ot(y.theme).theme!==ot(t.design.theme).theme).map(y=>y.name).join(", ")})}</p>`:g}
      <div class="seg">
        ${[["","Alle"],["tiles","Mit Kacheln"],["plain","Ohne Kacheln"]].map(([y,k])=>p`<button class=${this.themeFilter===y?"on":""} aria-pressed=${this.themeFilter===y?"true":"false"} @click=${()=>this.themeFilter=y}>${a(k)}</button>`)}
      </div>
      <button class="small ghost compare" aria-haspopup="dialog" @click=${()=>(this.hoverTheme="",this.compareOpen=!0)}>${a("Zwei Stile vergleichen")}</button>
      <div @mouseleave=${()=>this.hoverTheme=""}>
        ${(()=>{let y=it(this.themeFilter),k=y.filter(([D])=>D===tt),v=y.filter(([D])=>D!==tt),x=v.reduce((D,[,j])=>D+j.length,0),E=!k.length||v.some(([,D])=>D.includes(s));return p`${k.map(D=>this.themeGroup(D,s))}
            ${x?p`<details class="more-themes" ?open=${E}>
                  <summary>${a("Mehr Stile ({n})",{n:x})}</summary>
                  ${v.map(D=>this.themeGroup(D,s))}
                </details>`:g}`})()}
      </div>

      ${this.form((i?_e:bt).filter(y=>y.key==="design.ha_theme"),i??t,y=>i?this.replaceDisplay(y):this.setAllDesign(y),i?this.shared():void 0)}
      <div class="row-head">
        <h2>${a("Hell oder dunkel")}</h2>
        ${this.origin(i?.mode,()=>this.mutateDisplay(y=>delete y.mode))}
      </div>
      <div class="seg wide">
        ${[["auto","Nach der Sonne"],["light","Immer hell"],["dark","Immer dunkel"]].map(([y,k])=>p`<button class=${u===y?"on":""} aria-pressed=${u===y?"true":"false"} @click=${()=>this.setTop("mode",y)}>${a(k)}</button>`)}
      </div>

      <h2 class="sub">${a("Im Detail")}</h2>
      ${this.fold("look:color","Farben",[Hs(o),c?a("passend zum Cover"):"",h?a("passend zum Foto"):""].filter(Boolean).join(" \xB7 "),p`${this.originRow(i?.design?.palette??i?.design?.motif??i?.design?.cover_colors??i?.design?.photo_colors,()=>this.mutateDisplay(y=>(delete y.design?.palette,delete y.design?.tone,delete y.design?.motif,delete y.design?.cover_colors,delete y.design?.photo_colors)))}
          ${Ks({theme:s,mode:this.lookMode,value:{palette:o,tone:i?.design?.tone??t.design.tone,cover_colors:c,photo_colors:h,motif:d},set:y=>this.setDesigns({...y,..."palette"in y&&!y.palette&&i&&t.design.palette?{palette:"stil"}:{},..."motif"in y&&!y.motif&&i&&t.design.motif?{motif:"dye"}:{}}),peek:y=>this.hoverColor=y})}
          ${this.lookForm("color")}`)}
      ${this.fold("look:tiles","Kacheln",Pc.filter(([,y])=>({card_style:m,gap:b,radius:f})[y]!==void 0).map(([,y,k])=>a(k.find(([v])=>v==={card_style:m,gap:b,radius:f}[y])?.[1]??"angepasst")).concat(w==="liquid"?[a("Liquid Glass")]:[]).join(" \xB7 ")||a("wie der Stil"),p`${this.originRow(i?.design?.card_style??i?.design?.gap??i?.design?.radius??i?.design?.glass,()=>this.mutateDisplay(y=>(delete y.design?.card_style,delete y.design?.gap,delete y.design?.radius,delete y.design?.glass)))}
          <p class="muted">${a("Wie die Karten der Kacheln aussehen \u2013 einzelne Kacheln stellst du beim Bearbeiten einer Seite ein.")}</p>
          ${Pc.map(([y,k,v])=>{let x={card_style:m,gap:b,radius:f}[k];return p`<div class="group">
              <span class="glabel">${a(y)}</span>
              <div class="chips">
                ${v.map(([E,D])=>p`<button class="chip ${x===E?"on":""}" @click=${()=>this.setDesign(k,E)}>${a(D)}</button>`)}
              </div>
            </div>`})}
          ${this.lookForm("tiles")}`)}
      ${this.fold("look:type","Schrift und Lesbarkeit",[(i??t).design?.fonts?.display?a("eigene Schrift"):a("Schrift des Stils"),((i?i.text_size:t.design.text_size)??"normal")!=="normal"?a("Text gr\xF6\xDFer"):"",(i?i.contrast:t.design.contrast)==="high"?a("hoher Kontrast"):""].filter(Boolean).join(" \xB7 "),p`${this.fontPairs()}${this.lookForm("type")}`)}
      ${i?this.fold("look:photos","Fotos",ai.some(y=>oe(i,y.key)!==void 0)?a("eigene Fotos"):a("wie alle Displays"),this.form(ai,i,y=>this.replaceDisplay(y),this.shared())):g}
      ${this.fold("look:own","Eigene Farben und CSS",(i??t).design?.colors||(i??t).design?.css?a("eigene Farben gesetzt"):a("keine"),this.renderOwnColors())}
      ${this.fold("look:presets","Eigene Stile",a("{n} gespeichert",{n:(t.design.presets??[]).length}),this.renderPresets())}
    `}shared(){let t=this.draft.design;return{design:t,theme:t.theme,mode:t.mode,text_size:t.text_size,contrast:t.contrast,transition:t.transition,photos:this.draft.photos}}originRow(t,i){return this.all?g:p`<div class="origin-row">${this.origin(t,i)}</div>`}fontPairs(){let t=this.draft,s=((this.all?void 0:this.display)??t).design?.fonts??{},r=o=>this.setDesign("fonts",o?{display:o.display,text:o.text}:void 0);return p`<div class="chips">
      <span class="glabel">${a("Schrift")}</span>
      <button class="chip ${!s.display&&!s.text?"on":""}" @click=${()=>r()}>${a("Schrift des Stils")}</button>
      ${jg.map(o=>p`<button class="chip ${s.display===o.display&&s.text===o.text?"on":""}" title=${a(o.hint)} @click=${()=>r(o)}>${a(o.name)}</button>`)}
    </div>`}async suggestLook(){let t=this.renderRoot.querySelector(".preview af-display")?.currentPhotoUrl;if(!t)return void(this.look={error:a("In der Vorschau ist gerade kein Foto zu sehen.")});this.look={busy:!0};let i=await eo(t);if(!i)return void(this.look={error:a("Die Farben dieses Fotos lassen sich nicht lesen.")});try{this.look=await this.hass.callWS({type:"ambiframe/look/suggest",colors:i.slice(0,5).map(Xr)})}catch(s){this.look={error:te(s)}}}applyLook(){let t=this.look;if(!t?.theme)return;let i=this.draft,s=this.all?void 0:this.display;this.setTop("theme",t.theme),this.setDesign("accent",t.accent),this.setDesign("ambient",{...(this.all?i.design.ambient:s?.design?.ambient)??{},type:!t.ambient||t.ambient==="none"?"signature":t.ambient}),this.look=void 0}renderLookSuggest(){let t=this.look;return p`<div class="look-ai">
      <button class="small ghost" ?disabled=${t?.busy} @click=${()=>this.suggestLook()}>
        ${$("sparkle")} ${t?.busy?a("Gemini \xFCberlegt \u2026"):a("Look zum Foto vorschlagen")}
      </button>
      ${t?.error?p`<p class="hint">${t.error}</p>`:g}
      ${t?.theme?p`<div class="look-card">
            <span class="sw" style="background:${t.accent}"></span>
            <div>
              <b>${a(U.find(i=>i.id===t.theme)?.name??t.theme)}</b> · ${a(ca(!t.ambient||t.ambient==="none"?"signature":t.ambient))}
              ${t.reason?p`<small>${t.reason}</small>`:g}
            </div>
            <button class="small" @click=${()=>this.applyLook()}>${a("\xDCbernehmen")}</button>
            <button class="small ghost" @click=${()=>this.look=void 0}>✕</button>
          </div>`:g}
    </div>`}renderBewegung(){let t=this.draft,i=this.all?void 0:this.display,s=(this.all?t.design.ambient:i?.design?.ambient)??{},r=i?.design?.ambient?.type??t.design.ambient?.type??"signature",o=i?.design?.ambient?.strength??t.design.ambient?.strength??1,l=v=>this.setDesign("ambient",{...s,type:v}),d=i?.theme??t.design.theme,c=this.lookMode,h=so(d),u=(i?.design?.motif??t.design.motif)==="none"?void 0:vi(d),m=r==="scene"&&!u?"signature":r,b=We.some(([v])=>v===m&&v!=="none"),f=Fe(m)?m:m==="scene"?u:void 0,w=no({...t.design,...i?.design,theme:d},void 0,d).idle==="off",y={...t.design,...i?.design},k=Ut(d,c,at(y.palette,d,c,y.tone));return p`
      <p class="muted">${a("Seitenwechsel, Zahlen, Hintergrund, Fotos und Momente \u2013 alles, was sich bewegt, an einer Stelle. Die Vorschau spielt jede Wahl gleich ab.")}</p>
      <label class="bg-life" data-key="ambient">
        <span class="switch"><input type="checkbox" .checked=${b} @change=${v=>{if(v.target.checked)return l(this.lastAmbient??"signature");this.lastAmbient=r,l("none")}} /><span></span></span>
        <span class="txt"
          ><b>${a("Hintergrund-Animation")}</b>
          <small>${b?f?a(me[f][1]):m!=="signature"?a(ca(m)):h?a(h.hint):a("Dieser Stil bleibt ganz still."):a("Aus \u2013 der Hintergrund steht still.")}</small></span
        >
      </label>
      ${h?p`${this.originRow(i?.design?.ambient,()=>this.mutateDisplay(v=>delete v.design?.ambient))}
            ${b&&w?p`<p class="hint">${a("Steht gerade still, weil unter Stimmung \u201EStill\u201C oder \u201EStillstehen\u201C gew\xE4hlt ist.")}</p>`:g}
            <div class="scns" style=${k}>
              <button type="button" class="scn ${m==="signature"?"on":""}" aria-pressed=${m==="signature"?"true":"false"} title=${a(h.hint)} @click=${()=>l("signature")}>
                <span class="scn-pic lit" aria-hidden="true"></span><b>${a("Signatur des Stils")}</b><small>${a("Leises Licht, kaum zu merken")}</small>
              </button>
              ${u?Vt(u,m==="scene",()=>l("scene"),c,a("Passend zum Stil"),a("{name} \u2013 wechselt mit dem Stil",{name:a(me[u][0])}),o):g}
              ${Fe(m)?Vt(m,!0,()=>l(m),c,void 0,a("Bleibt bei jedem Stil"),o):g}
            </div>
            <div class="group" data-key="design.ambient.strength">
              <span class="glabel">${a("Wie deutlich?")}</span>
              <div class="seg">${is.map(([v,x])=>p`<button class=${o===v?"on":""} aria-pressed=${o===v?"true":"false"} @click=${()=>this.setDesign("ambient",{...s,strength:v})}>${a(x)}</button>`)}</div>
              <p class="muted small">${a("Jede Stufe bewegt sich deutlich weiter und schneller als die davor.")}</p>
            </div>
            ${this.fold("look:scenes","Alle bewegten Bilder",a("{n} Bilder, jedes in den Farben deines Stils",{n:Object.keys(me).length}),()=>p`<div style=${k}>${Zt(m,l,c)}</div>`)}
            ${this.fold("look:ambient","Lichtstimmung, Tempo und Farbe",f||m==="signature"?"":a(ca(m)),p`<p class="muted">${a("Nachts automatisch aus. Je Seite \xE4nderbar.")}</p>
                ${Gg.map(([v,x])=>p`<div class="group">
                    <span class="glabel">${a(v)}</span>
                    <div class="chips">${x.map(E=>p`<button class="chip ${m===E?"on":""}" @click=${()=>l(E)}>${a(ca(E))}</button>`)}</div>
                  </div>`)}
                ${this.lookForm("ambient")}`)}`:g}
      ${this.renderMotion()}
      ${this.all?g:p`<h2 class="sub">${a("F\xFCr alle Displays")}</h2>`}
      ${this.globalFold("move:photos","Fotos",Ug(t.photos?.motion),()=>this.form(vt,t,v=>this.mutate(x=>x.photos=v.photos)))}
      ${this.globalFold("move:moments","Momente erscheinen",Zg(t),()=>this.renderMomentMotion())}
      ${this.globalFold("move:pages","Seiten und Kacheln",qg(t),()=>this.renderPagesMotion())}`}globalFold(t,i,s,r){return this.all?this.fold(t,i,s,r):this.fold(t,i,`${s} \xB7 ${a("gilt f\xFCr alle Displays")}`,()=>p`<p class="hint">${a("Gilt f\xFCr alle Displays \u2013 eine \xC4nderung hier \xE4ndert den gemeinsamen Wert.")}</p>${r()}`)}renderMotion(){let t=this.draft,i=this.all?void 0:this.display,s=i?{chart_motion:i.design?.chart_motion,motion:i.design?.motion,transition:i.transition}:{chart_motion:t.design.chart_motion,motion:t.design.motion,transition:t.design.transition},r=m=>{let b=ui.find(w=>w.id===m).set,f=(w,y)=>{for(let k of["chart_motion","motion"])b[k]===void 0?delete w[k]:w[k]=structuredClone(b[k]);b.transition?y.transition={...b.transition}:delete y.transition};i?this.mutateDisplay(w=>{w.design={...w.design??{}},f(w.design,w)}):this.forAll(["chart_motion","motion","transition"],w=>f(w.design,w.design)),window.setTimeout(()=>this.renderRoot.querySelector(".preview af-display")?.replay(),50)},o=ve.filter(m=>m.key==="design.chart_motion"||m.key.startsWith("design.motion.")),l=i?se(t).filter(m=>m.key.startsWith("transition.")):ve.filter(m=>m.key.startsWith("design.transition.")),d=()=>window.setTimeout(()=>this.renderRoot.querySelector(".preview af-display")?.replay(),50),c=m=>i?this.form(m,i,b=>(this.replaceDisplay(b),d()),this.shared()):this.form(m,t,b=>(this.setAllDesign(b),d())),h=Tc(s),u=i?i.transition:t.design.transition;return p`<div class="row-head">
        <h2>${a("Stimmung")}</h2>
        ${this.origin(i?.design?.chart_motion??i?.design?.motion??i?.transition,()=>this.mutateDisplay(m=>(delete m.design?.chart_motion,delete m.design?.motion,delete m.transition)))}
      </div>
      ${this.moods(ui,h,r)}
      ${this.fold("look:transition","Seitenwechsel",Vg(u?.type,u?.duration),c(l))}
      ${this.fold("look:motion","Zahlen, Balken und Karten",h?a(ui.find(m=>m.id===h).name):zc(s),c(o))}`}renderMomentMotion(){let t=this.draft;return p`${this.form(ft,t,i=>this.setAllDesign(i))}
      ${t.events.length?this.fold("move:events","Je Moment",String(t.events.length),()=>p`<div class="motion-list">
            ${t.events.map(i=>p`<div class="motion-item">
                <b>${i.name||i.title||i.id}</b>
                ${this.form(Ss,i,s=>this.mutate(r=>{let o=r.events.findIndex(l=>l.id===i.id);o>=0&&(r.events[o]=s)},`move-ev-${i.id}`))}
              </div>`)}
          </div>`):p`<p class="muted">${a("Noch keine Momente angelegt.")}</p>`}`}renderPagesMotion(){let t=this.draft,i=(s,r)=>this.mutate(o=>{let l=o.pages.find(d=>d.id===s);l&&r(l)},`move-page-${s}`);return p`<p class="muted">${a("Leer hei\xDFt: wie das Display. Gilt auf jedem Display, das die Seite zeigt.")}</p>
      ${t.pages.map(s=>this.fold(`move:page:${s.id}`,s.name||s.id,Uc(s),()=>p`${this.form(gt,s,r=>i(s.id,o=>Object.assign(o,r,{widgets:o.widgets,id:o.id})))}
            ${s.widgets.length?p`<div class="motion-list">
                  ${s.widgets.map(r=>p`<div class="motion-item">
                      <b>${r.options?.name||a(N[r.type]?.name??r.type)}</b>
                      ${this.form(ws,r,o=>i(s.id,l=>{let d=l.widgets.findIndex(c=>c.id===r.id);d>=0&&(l.widgets[d]=o)}))}
                    </div>`)}
                </div>`:g}
            <button class="small ghost" @click=${()=>this.openPage(s.id)}>${a("Seite bearbeiten")}</button>`))}`}lookForm(t){let i=this.draft,s=this.all?void 0:this.display,r=Lt(s?_e.filter(d=>d.key!=="design.css"):[...bt.filter(d=>d.key!=="design.mode"),...ve]),o=Hr.find(d=>d.id===t)?.keys??[],l=r.filter(d=>o.includes(d.key));return l.length?this.form(l,s??i,d=>s?this.replaceDisplay(d):this.setAllDesign(d),s?this.shared():void 0):g}forAll(t,i){let s=[];this.mutate(r=>{i(r),s=Ic(r,t)}),s.length&&this.showNote({kind:"ok",text:s.length===1?a("F\xFCr alle Displays \xFCbernommen \u2013 {list} hatte eigene Werte (\u21B6 macht es r\xFCckg\xE4ngig).",{list:s[0]}):a("F\xFCr alle Displays \xFCbernommen \u2013 {list} hatten eigene Werte (\u21B6 macht es r\xFCckg\xE4ngig).",{list:s.join(", ")})})}setAllDesign(t){let i=t.design,s=Cc(this.draft.design,i);this.forAll(s,r=>r.design=i)}setTop(t,i){this.all?this.forAll([t],s=>s.design[t]=i):this.mutateDisplay(s=>s[t]=i)}setDesign(t,i){this.setDesigns({[t]:i})}setDesigns(t){let i=s=>{for(let[r,o]of Object.entries(t))o===void 0?delete s[r]:s[r]=o};this.all?this.forAll(Object.keys(t),s=>i(s.design)):this.mutateDisplay(s=>{s.design={...s.design??{}},i(s.design)})}renderOwnColors(){let t=this.draft,i=this.all?void 0:this.display,s=i??t,r=l=>i?this.replaceDisplay(l):this.setAllDesign(l),o=i?i.design?.colors:t.design.colors;return p`<details open>
        <summary>${a("Eigene Farben \xB7 Dunkel")}</summary>
        ${this.form(ti("dark"),s,r)}
      </details>
      <details open>
        <summary>${a("Eigene Farben \xB7 Hell")}</summary>
        ${this.form(ti("light"),s,r)}
      </details>
      ${o?p`<p><button class="small ghost" @click=${()=>i?this.mutateDisplay(l=>delete l.design?.colors):this.mutate(l=>delete l.design.colors)}>
            ${a("Eigene Farben zur\xFCcksetzen")}
          </button></p>`:g}
      <details open>
        <summary>${a("Eigenes CSS")}</summary>
        ${this.form(i?_e.filter(l=>l.key==="design.css"):Hi.filter(l=>l.key==="design.css"),s,r)}
      </details>`}renderPresets(){let t=this.draft,i=this.all?void 0:this.display,s=t.design.presets??[],r=()=>{let f=qe(structuredClone(t.design));return delete f.presets,i?{...f,...qe(structuredClone(i.design??{})),theme:i.theme??t.design.theme,...i.mode||t.design.mode?{mode:i.mode??t.design.mode}:{}}:f},o=f=>this.mutate(w=>{if(i){let k=w.displays.find(x=>x.id===i.id),v=Object.fromEntries(Object.entries(qe(f)).filter(([x])=>Hg.includes(x)));k.theme=f.theme,f.mode&&(k.mode=f.mode),k.design={...Object.fromEntries(Object.entries(k.design??{}).filter(([x])=>Li.includes(x))),...structuredClone(v)};return}let y=Object.fromEntries(Object.entries(w.design).filter(([k])=>Li.includes(k)||k==="presets"));w.design={...structuredClone(qe(f)),...y}}),l=(f,w)=>this.mutate(y=>{let k=y.design.presets??=[],v=k.find(x=>x.name===f);v?v.design=w:k.push({name:f,design:w})}),d=f=>JSON.stringify(qe(f))===JSON.stringify(r()),c=(f=r(),w)=>Se({ambiframe_style:f,...w?{name:w}:{}},{lineWidth:120}),h=f=>{try{let w=$e(f),y=w?.ambiframe_style??w?.design??w;if(!y||typeof y!="object"||Array.isArray(y))throw new Error(a("kein Stil gefunden"));let k=qe(y);delete k.presets,typeof w?.name=="string"&&w.name.trim()&&l(w.name.trim(),k),o(k),this.importText=null,this.showNote({kind:"ok",text:a("Stil \xFCbernommen \u2013 mit \u201ESpeichern\u201C dauerhaft machen.")})}catch(w){this.showNote({kind:"error",text:a("Import fehlgeschlagen: {error}",{error:te(w)})})}},u=f=>U.find(w=>w.id===f)?.name??String(f??""),m=f=>typeof f.accent=="string"?f.accent:void 0,b=r();return p`${i?p`<p class="muted">${a("Anwenden gilt nur f\xFCr dieses Display; gespeicherte Stile stehen allen Displays zur Verf\xFCgung.")}</p>`:g}
      ${s.length?p`<div class="presets">
            ${s.map((f,w)=>p`<div class="preset ${d(f.design)?"on":""}">
                <i class="swatch" style=${m(f.design)?`background:${m(f.design)}`:""}></i>
                <span><b>${f.name}</b> <small class="muted">${a(u(f.design.theme))}${d(f.design)?` \xB7 ${a("aktiv")}`:""}</small></span>
                <button class="small ghost" @click=${()=>o(f.design)}>${i?a("Hier anwenden"):a("Anwenden")}</button>
                <button class="icon" title=${a("Teilen")} @click=${()=>Yt(`ambiframe-stil-${Ae(f.name)}.yaml`,c(f.design,f.name))}>${$("share")}</button>
                <button class="icon" title=${a("L\xF6schen")} @click=${()=>this.mutate(y=>y.design.presets.splice(w,1))}>${$("close")}</button>
              </div>`)}
          </div>`:p`<p class="muted">${a("Noch keine eigenen Stile \u2013 stelle Stil, Farben und Schriften ein und speichere sie hier.")}</p>`}
      <div class="preset-new">
        <input placeholder=${a("Name, z. B. Herbst")} .value=${this.presetName} @input=${f=>this.presetName=f.target.value} />
        <button
          class="small"
          ?disabled=${!this.presetName.trim()}
          @click=${()=>{l(this.presetName.trim(),r()),this.presetName=""}}
        >
          ${a("Aktuellen Stil speichern")}
        </button>
      </div>
      <div class="preset-new">
        <input
          type="color"
          aria-label=${a("Akzentfarbe der Variante")}
          .value=${this.variantAccent||String(m(b)??"#c8783c")}
          @input=${f=>this.variantAccent=f.target.value}
        />
        <span class="muted small">${a("Variante von \u201E{name}\u201C mit dieser Akzentfarbe",{name:a(u(b.theme))})}</span>
        <button
          class="small ghost"
          ?disabled=${!this.variantAccent}
          @click=${()=>{let f=this.variantAccent,w=this.presetName.trim()||`${a(u(b.theme))} ${f}`,y={...b,accent:f};l(w,y),o(y),this.variantAccent="",this.presetName=""}}
        >
          ${a("Variante anlegen")}
        </button>
      </div>
      <p>
        <button
          class="small ghost"
          @click=${async()=>{let f=c();try{await navigator.clipboard.writeText(f),this.showNote({kind:"ok",text:a("Stil als YAML in die Zwischenablage kopiert.")})}catch{this.importText=f,this.showNote({kind:"ok",text:a("Stil unten als YAML \u2013 zum Kopieren markieren.")})}}}
        >
          ${a("Exportieren")}
        </button>
        <button class="small ghost" @click=${()=>Yt("ambiframe-stil.yaml",c())}>${a("Als Datei speichern")}</button>
        <button class="small ghost" @click=${()=>this.importText=this.importText===null?"":null}>${a("Importieren \u2026")}</button>
        <button class="small ghost" @click=${async()=>{let f=await Qt();f!==null&&h(f)}}>${a("Datei laden \u2026")}</button>
      </p>
      ${this.importText!==null?p`<textarea
              class="code"
              rows="8"
              placeholder="ambiframe_style: …"
              .value=${this.importText}
              @input=${f=>this.importText=f.target.value}
            ></textarea>
            <p>
              <button
                class="small"
                @click=${()=>h(this.importText??"")}
              >
                ${a("\xDCbernehmen")}
              </button>
            </p>`:g}`}renderYaml(){return!this.yaml&&this.draft&&(this.yaml=Tn(this.draft)),p`<textarea class="code yaml" spellcheck="false" .value=${this.yaml} @input=${t=>this.yaml=t.target.value}></textarea>
      <p class="actions">
        <button
          class="small"
          @click=${()=>{try{let t=$e(this.yaml);if(!t||typeof t!="object"||!Array.isArray(t.displays))throw new Error(a("keine Ambiframe-Konfiguration"));this.mutate(i=>Object.assign(i,t)),this.showNote({kind:"ok",text:a("\xDCbernommen \u2013 mit \u201ESpeichern\u201C dauerhaft machen.")})}catch(t){this.showNote({kind:"error",text:a("YAML ist nicht lesbar: {error}",{error:t.message})})}}}
        >
          ${a("In den Entwurf \xFCbernehmen")}
        </button>
        <button class="small ghost" @click=${()=>this.yaml=Tn(this.draft)}>${a("Neu laden")}</button>
        <button
          class="small ghost"
          @click=${async()=>{let t=await this.hass?.callWS({type:"ambiframe/config/default"});t&&(this.yaml=Tn(t))}}
        >
          ${a("Startkonfiguration anzeigen")}
        </button>
        <button
          class="small ghost"
          title=${a("Die Fassung vor dem letzten Speichern in den Entwurf holen (danach \u201ESpeichern\u201C)")}
          @click=${async()=>{let t=await this.hass?.callWS({type:"ambiframe/config/previous"}).catch(()=>null);if(!t){this.showNote({kind:"error",text:a("Es gibt noch keine vorherige Fassung.")});return}this.yaml=Tn(t),this.showNote({kind:"ok",text:a("Vorherige Fassung geladen \u2013 mit \u201EIn den Entwurf \xFCbernehmen\u201C und \u201ESpeichern\u201C wiederherstellen.")})}}
        >
          ${a("Vorherige Fassung laden")}
        </button>
      </p>`}async generateSummary(){this.summaryNote=a("Gemini schreibt \u2026");try{let t=await this.hass.callWS({type:"ambiframe/summary/generate"});this.summaryNote=a("Fertig: \u201E{headline}\u201C",{headline:t.headline})}catch(t){this.summaryNote=te(t)}}get lookMode(){if(this.previewMode==="light"||this.previewMode==="dark")return this.previewMode;let t=(this.all?void 0:this.display?.mode)??this.draft?.design.mode??"auto";return t==="auto"?this.hass?.states["sun.sun"]?.state==="below_horizon"?"dark":"light":t}themeGroup([t,i],s){return p`<span class="glabel">${a(t)}</span>
      <div class="themes">
        ${i.map(r=>U.find(o=>o.id===r)).map(r=>p`<button
            class="theme ${s===r.id?"on":""}"
            aria-pressed=${s===r.id?"true":"false"}
            @mouseenter=${()=>this.hoverTheme=r.id}
            @focus=${()=>this.hoverTheme=r.id}
            @blur=${()=>this.hoverTheme=""}
            @click=${()=>{this.hoverTheme="",this.setTop("theme",r.id)}}
          >
            ${di(r.id,this.lookMode)}
            <b>${a(r.name)}</b>${r.id===Ms?p`<small class="best">${a("Am besten lesbar")}</small>`:g}
          </button>`)}
      </div>`}renderLaufband(){let t=this.draft,i=r=>this.mutate(o=>o.design=r.design),s=t.design.home_ticker??[];return p`
      <h2>${a("Laufband f\xFCr Zuhause")}</h2>
      <p class="muted">${a("Ein Band am unteren Rand \xFCber allen Seiten \u2013 es erscheint nur, solange eine Zeile zutrifft: Fenster offen, Waschmaschine fertig, Akku leer.")}</p>
      <p class="hint">${a("{on} von {n} Zeilen sind an. Jede Zeile l\xE4sst sich abschalten, \xE4ndern oder auf einzelne Displays beschr\xE4nken.",{on:s.filter(r=>r.enabled!==!1).length,n:s.length})}</p>
      ${this.formAll(rt(t).tickers.filter(r=>r.key==="home_ticker"))}
      ${this.form(Bi,t,i)}
      <h2>${a("Nachrichten-Laufband")}</h2>
      ${this.form(Ki,t,i)}
      ${t.design.news_band?.enabled?this.formAll(rt(t).tickers.filter(r=>r.key==="ticker")):g}
      <h2>${a("Auf welchen Seiten")}</h2>
      <p class="muted">${a("F\xFCr jede Seite einzeln \u2013 z. B. keine Laufb\xE4nder \xFCber Webcams, Fotos oder Videos. Dieselbe Einstellung steht auch bei der Seite selbst.")}</p>
      ${this.form(t.pages.map(r=>({...le.find(o=>o.key==="tickers"),key:r.id,label:r.name,help:void 0})),Object.fromEntries(t.pages.map(r=>[r.id,r.tickers])),r=>this.mutate(o=>{for(let l of o.pages)r[l.id]?l.tickers=r[l.id]:delete l.tickers}))}
    `}renderMomente(){let t=this.draft,i=this.all?void 0:this.display,s=r=>!i||i.events==="all"||i.events.includes(r.id);return p`
      <p class="muted">
        ${this.all?a("Momente gelten f\xFCr alle Displays. Auf der Seite eines Displays schaltest du einzelne f\xFCr dieses Display ab."):a("Momente gelten f\xFCr alle Displays \u2013 hier legst du fest, welche dieses Display zeigt.")}
      </p>
      <div class="adder">
        <button class="primary" @click=${()=>this.momentWizard=!0}>${$("plus")} ${a("Neuer Moment")}</button>
      </div>
      <div class="moments">
        ${t.events.map(r=>{let o=this.openEvent===r.id,l=t.displays.filter(d=>d.events==="all"||d.events.includes(r.id)).map(d=>d.name);return p`<article class="moment ${s(r)&&r.enabled!==!1?"":"off"}">
            <div class="sentence">
              ${i?p`<label class="switch" title=${a("Auf diesem Display")}
                    ><input type="checkbox" .checked=${s(r)} @change=${d=>this.toggleEvent(r.id,d.target.checked)} /><span></span
                  ></label>`:p`<label class="switch" title=${a("Aktiv")}
                    ><input
                      type="checkbox"
                      .checked=${r.enabled!==!1}
                      @change=${d=>this.mutate(c=>c.events.find(h=>h.id===r.id).enabled=d.target.checked)}
                    /><span></span
                  ></label>`}
              <div class="mtext">
                <span class="mic">${C(r.icon||fc[r.kind])}</span>
                <div>
                  <b>${r.name||r.title||r.id}</b>
                  ${vn[r.kind]?p`<span class="kind">${a(vn[r.kind])}</span>`:g}
                  <span class="muted said" title=${this.sentence(r)}>${this.sentence(r,!0)}</span>
                  ${Kc(r)?p`<span class="missing">${r.kind==="media"?a("Player fehlt \u2013 bitte unter \u201EAnpassen\u201C w\xE4hlen"):a("Ausl\xF6ser fehlt \u2013 bitte unter \u201EAnpassen\u201C w\xE4hlen")}</span>`:g}
                  ${this.momentLast[r.id]?p`<span class="muted small">${a("Zuletzt {when}",{when:It(new Date(this.momentLast[r.id]))})}</span>`:g}
                  ${this.all?p`<span class="muted small">${a("Auf: {list}",{list:l.join(", ")||a("keinem Display")})}</span>`:g}
                </div>
              </div>
              <span class="btns">
                <button class="small" @click=${()=>this.testMoment(r.id)}>${$("play")}${a("Testen")}</button>
                <button class="small ghost" @click=${()=>this.toggleEventEditor(r,o)}>${o?a("Fertig"):a("Anpassen")}</button>
                ${this.rowMenuFor(`m:${r.id}`,r.name||r.title||r.id,[...(r.kind==="control"?[]:i?[i]:t.displays).map(d=>({icon:$("play"),text:a("Jetzt auf \u201E{name}\u201C zeigen",{name:d.name}),hint:this.status[d.id]?.clients?.length?a("Auf dem echten Display, mit Ton"):a("Gerade nicht verbunden"),off:!this.status[d.id]?.clients?.length,run:()=>{this.showOnDisplay(r,d)}})),{icon:$("share"),text:a("Teilen"),hint:a("Als Datei speichern \u2013 zum Teilen oder f\xFCr die Galerie"),run:()=>Yt(`ambiframe-moment-${r.id}.yaml`,Tn({ambiframe_moment:r}))},{icon:$("bin"),text:a("L\xF6schen"),danger:!0,run:()=>{this.showNote({kind:"ok",text:a("Moment \u201E{name}\u201C gel\xF6scht \u2013 mit \u21B6 zur\xFCckholen.",{name:r.name||r.title||r.id})}),this.mutate(d=>{d.events=d.events.filter(c=>c.id!==r.id);for(let c of d.displays)Array.isArray(c.events)&&(c.events=c.events.filter(h=>h!==r.id))})}}])}
              </span>
            </div>
            ${o?this.renderEventEditor(r):g}
          </article>`})}
      </div>
      ${this.fold("momente:notify","Benachrichtigungen aus Home Assistant",this.notifySummary(),this.renderNotify())}
      <af-sound-library
        .hass=${this.hass}
        .sounds=${t.sounds??[]}
        @sounds-changed=${r=>this.mutate(o=>{o.sounds=r.detail.sounds})}
      ></af-sound-library>
    `}toggleEventEditor(t,i){this.openEvent=i?"":t.id,this.momentTab="wann"}renderEventEditor(t){let i=this.draft,s=k=>this.mutate(v=>v.events[v.events.findIndex(x=>x.id===t.id)]=k),r=Ke(i),o=r.filter(k=>["name","enabled","kind"].includes(k.key)&&(k.key!=="enabled"||!this.all)),l=k=>!k.when||k.when(t),d=new Set(da.flatMap(k=>k.keys)),c=r.filter(k=>!["name","enabled","kind"].includes(k.key)&&!d.has(k.key)&&l(k)),h=(k,v)=>x=>{let E=k.find(D=>D.id===x);this.mutate(D=>{let j=D.events.findIndex(ee=>ee.id===t.id);D.events[j]={...la(D.events[j],E,v),enabled:!0},t.kind==="media"&&(D.design.home_ticker=D.design.home_ticker?.filter(ee=>ee.kind!=="music"))})},u=t.kind==="media"&&t.enabled===!1&&!!i.design.home_ticker?.some(k=>k.kind==="music"&&k.enabled!==!1),m=p`<button
      class="mood ${u?"on":""}"
      aria-pressed=${u?"true":"false"}
      @click=${()=>this.mutate(k=>{k.events.find(x=>x.id===t.id).enabled=!1;let v=k.design.home_ticker??[];v.some(x=>x.kind==="music")||(k.design.home_ticker=[...v,{kind:"music",entities:t.entities}])})}
    >
      <b>${a("Im Laufband")}</b><small>${a("Nur eine Zeile unten im Laufband f\xFCr Zuhause, mit kleinem Cover")}</small>
    </button>`,b=this.momentTab,f=k=>{if(k==="rest")return c.length?p`<h3>${a("Weitere")}</h3>${this.form(c,t,s)}`:g;let v=da.find(E=>E.id===k),x=r.filter(E=>v.keys.includes(E.key)&&l(E)&&E.key!=="mini_full");return x.length?p`${k==="trigger"?g:p`<h3>${a(v.title)}</h3>`}${this.form(x,t,s)}`:g},w=pa.findIndex(([k])=>k===b),y=pa[w+1];return p`<div class="event-editor">
      <div class="mtabs" role="tablist" aria-label=${t.name||t.title||t.id} @keydown=${Bc}>
        ${pa.map(([k,v],x)=>p`<button role="tab" id=${`mtab-${k}`} aria-controls="mtabpanel" tabindex=${b===k?"0":"-1"} aria-selected=${b===k?"true":"false"} class=${b===k?"on":""} @click=${()=>this.setMomentTab(k)}>
            <span class="n">${x+1}</span>${a(v)}
          </button>`)}
      </div>
      <div id="mtabpanel" role="tabpanel" aria-labelledby=${`mtab-${b}`}>
      ${b==="wann"?p`${this.form(o,t,s)}${f("trigger")}${f("limits")}`:g}
      ${b==="was"?p`${this.renderEventMoods(t,h,u,m)}${f("look")}`:g}
      ${b==="wie"?p`${f("time")}${f("sound")}${f("where")}${f("rest")}`:g}
      </div>
      <div class="mfoot">
        ${y?p`<button class="primary small" @click=${()=>this.setMomentTab(y[0])}>${a("Weiter")}: ${a(y[1])}</button>`:p`<button class="primary small" @click=${()=>this.toggleEventEditor(t,!0)}>${a("Fertig")}</button>`}
        <button class="small" @click=${()=>this.testMoment(t.id)}>${$("play")}${a("Testen")}</button>
      </div>
    </div>`}setMomentTab(t){this.momentTab=t,this.requestUpdate()}renderEventMoods(t,i,s,r){return p`
      ${t.kind==="live"?p`<h3>${a("Wie soll die Kamera erscheinen?")}</h3>${this.moods(mi,_n(t,mi,Sn),i(mi,Sn))}`:t.kind==="media"?p`<h3>${a("Wie soll die Musik erscheinen?")}</h3>${this.moods(gi,s?"ticker":_n(t,gi,En),i(gi,En),r)}
              ${t.style==="mini"&&!s?p`<label class="mood-extra"
                    ><input
                      type="checkbox"
                      .checked=${!!t.mini_full}
                      @change=${o=>this.mutate(l=>{let d=l.events.find(c=>c.id===t.id);o.target.checked?d.mini_full=!0:delete d.mini_full})}
                    /><span>${a("Zus\xE4tzlich Vollbild beim Liedwechsel")}<small>${a("Bei jedem neuen Lied kurz das Cover \xFCber den ganzen Bildschirm, danach wieder die gew\xE4hlte Form")}</small></span></label
                  >`:g}`:g}
    `}sentence(t,i=!1){return wn(this.hass,t,this.draft?.pages,i)}toggleEvent(t,i){let s=this.draft.events.map(r=>r.id);this.mutateDisplay(r=>{let o=r.events==="all"?s:[...r.events],l=i?[...new Set([...o,t])]:o.filter(d=>d!==t);r.events=l.length===s.length?"all":l})}notifySummary(){let t=this.draft?.notify??{},i=t.target==="present"?a("nur wo jemand ist"):t.target==="wave"?a("nacheinander"):a("\xFCberall");return[`${t.duration??30} s`,a(Wi.find(([s])=>s===t.layout)?.[1]??"wie alle Momente"),i].join(" \xB7 ")}renderNotify(){let t=this.draft,i=this.hass?.entities??{},s=Object.entries(i).filter(([r,o])=>o.platform==="ambiframe"&&r.startsWith("notify.")).map(([r])=>r).sort();return p`<p class="muted">
        ${a("Jede Automation oder die HA-App kann etwas aufs Display schicken: Aktion \u201EBenachrichtigung senden\u201C mit dem Display als Ziel \u2013 oder \u201ENachricht auf Displays zeigen\u201C (ambiframe.notify) mit Bild, Symbol und Ton.")}
      </p>
      ${s.length?p`<p class="muted small">${a("Ziele")}: ${s.map((r,o)=>p`${o?", ":""}<code>${r}</code>`)}</p>`:g}
      ${this.form(ii,t,r=>this.mutate(o=>o.notify=r.notify))}
      <p>
        <button
          class="small"
          @click=${()=>this.renderRoot.querySelector(".preview af-display")?.showMessage({id:`notify-test-${Date.now()}`,title:a("Essen ist fertig"),message:a("Kommt ihr runter?")})}
        >
          ${$("play")}${a("Testen")}
        </button>
      </p>`}testMoment(t){this.renderRoot.querySelector(".preview af-display")?.testEvent(t)}renderMomentWizard(){if(!this.momentWizard||!this.draft)return g;let t=()=>this.momentWizard=!1;return p`<af-moment-wizard
      .hass=${this.hass}
      .config=${this.draft}
      .displayId=${this.all?"":this.displayId}
      @moment-wizard-close=${t}
      @moment-wizard-done=${i=>{t();let s="";this.mutate(r=>s=_c(r,i.detail.result)),this.openEvent=i.detail.edit?s:"",this.momentTab="wann",this.showNote({kind:"ok",text:a("\u201E{name}\u201C ist angelegt. Mit \u201ESpeichern\u201C kommt der Moment auf deine Displays.",{name:i.detail.result.event.name||i.detail.result.event.title})}),this.updateComplete.then(()=>{let r=[...this.renderRoot.querySelectorAll(".moments > .moment")].pop();r?.scrollIntoView?.({block:i.detail.edit?"start":"center"}),r?.querySelector(".btns button")?.focus({preventScroll:!0})})}}
    ></af-moment-wizard>`}renderFrames(){let t=this.draft.pages.filter(i=>i.background?.type==="photo");return t.length?t.map(i=>p`${t.length>1?p`<h4>${i.name}</h4>`:g}
        ${this.form(nr,i,s=>this.mutate(r=>{let o=r.pages.find(l=>l.id===i.id);o&&Object.assign(o,s,{widgets:o.widgets,id:o.id})}))}`):p`<p class="muted">${a("Noch keine Seite zeigt Fotos. Lege unter \u201ESeiten\u201C eine mit der Vorlage \u201EBilderrahmen\u201C an.")}</p>`}renderTechnik(){let t=this.draft;if(this.all)return p`
        <details open><summary>${a("Fotos")}</summary>${this.form(kt,t,s=>this.mutate(r=>r.photos=s.photos))}<af-hidden-photos .hass=${this.hass} .config=${t}></af-hidden-photos></details>
        <details open><summary>${a("Bilderrahmen")}</summary>${this.renderFrames()}</details>
        <details open>
          <summary>${a("KI-Zusammenfassung")}</summary>
          ${this.form(yt,t,s=>this.mutate(r=>r.summary=s.summary))}
          ${t.summary?.enabled?p`<p><button class="small ghost" @click=${()=>{this.generateSummary()}}>${a("Jetzt erstellen")}</button> <span class="muted">${this.summaryNote}</span></p>`:g}
        </details>
        <details><summary>${a("F\xFCr Fortgeschrittene: YAML")}</summary>${this.renderYaml()}</details>
      `;let i=this.display;return p`
      <p class="muted">${a("Einmal einrichten und vergessen: Bedienung, Neustart, Ton und Videostream.")}</p>
      <details open><summary>${a("Display")}</summary>${this.form(se(t).filter(s=>!Wc.has(s.key)&&!s.key.startsWith("night.")),i,s=>this.replaceDisplay(s))}</details>
      <details open><summary>${a("Anwesenheit und Helligkeit")}</summary>${this.form(wt(t),i,s=>this.replaceDisplay(s))}</details>
      <details open><summary>${a("Ohne Verbindung")}</summary>${this.form(xt,i,s=>this.replaceDisplay(s))}</details>
      <details open><summary>${a("T\xF6ne")}</summary>${this.form($t,i,s=>this.replaceDisplay(s))}</details>
      <details open><summary>${a("Videostream")}</summary>${this.form(Gi,i,s=>this.replaceDisplay(s))}</details>
    `}renderAllDevices(){return p`
      <p class="muted">${a("Eine \xC4nderung hier gilt f\xFCr alle vorhandenen Displays. Wo sie sich unterscheiden, steht \u201Everschieden\u201C, bis du etwas ausw\xE4hlst.")}</p>
      ${rt(this.draft).device.map(([t,i])=>p`<details open><summary>${a(t)}</summary>${this.formAll(i)}</details>`)}
      <p class="muted">${a("Raum, Neustart-Taste, HA-App, Dashboard in Fully und Videostream geh\xF6ren zu einem bestimmten Ger\xE4t. Sie stehen beim einzelnen Display unter Ger\xE4t.")}</p>
    `}formAll(t){let{fields:i,value:s}=_r(this.draft.displays,t,"Gilt f\xFCr {n} der {of} Displays.");return this.form(i,s,r=>{for(let[o,l]of Ar(i,s,r)){let d=t.find(c=>c.key===o);d&&l!==ln&&this.mutate(c=>c.displays=Tr(c.displays,d,l),`all:${o}`)}})}replaceDisplay(t){this.mutate(i=>{let s=i.displays.findIndex(r=>r.id===this.displayId);s>=0&&(i.displays[s]=t)})}form(t,i,s,r){let o=`form-${t.map(l=>l.key).join(",")}`;return p`<af-form
      .hass=${this.hass}
      .inherit=${r}
      .highlight=${this.findKey}
      .fields=${t}
      .value=${i}
      @value-changed=${l=>{l.target!==l.currentTarget||!l.detail?.value||typeof l.detail.value!="object"||(this.formKey=o,s(l.detail.value),this.formKey="")}}
      ></af-form>`}renderDisplay(){let t=this.display;if(!this.all&&!t)return g;let i=this.all?Mc:Br,s=!this.all&&this.step==="technik"?"ort":this.step,r=Math.max(0,i.findIndex(([l])=>l===s)),o=s==="ort"&&t?p`${this.renderOrt(t)}
              <h2>${a("Technik")}</h2>
              ${this.renderTechnik()}
              <div class="display-end">
              <button class="ghost" @click=${()=>this.duplicateDisplay(t)}>${C("mdi:content-copy")}<span>${a("Display kopieren")}</span></button>
              <button class="ghost danger delete-display" @click=${()=>this.deleteDisplay(t)}>${C("mdi:delete-outline")}<span>${a("Display l\xF6schen \u2026")}</span></button>
              </div>`:s==="inhalte"?this.all?this.renderLibrary():this.renderInhalte(t):s==="aussehen"?this.renderAussehen():s==="bewegung"?this.renderBewegung():s==="momente"?this.renderMomente():s==="laufband"?this.renderLaufband():s==="steuerung"?p`<af-touch-editor .hass=${this.hass} .config=${this.draft} .highlight=${this.findKey} .mutate=${l=>this.mutate(l)}></af-touch-editor>
                    <h2>${a("So reagieren die Displays")}</h2>
                    ${this.formAll(rt(this.draft).touch)}
                    <af-pin-editor .hass=${this.hass} .config=${this.draft} .highlight=${this.findKey} .mutate=${l=>this.mutate(l)}></af-pin-editor>`:s==="ort"?this.renderAllDevices():this.renderTechnik();return p`<div class="workspace ${this.previewHidden?"nopreview":""}">
      <div class="tabs">
        <div class="tablist" role="tablist" aria-label=${this.all?a("Alle Displays"):t.name} @keydown=${Bc}>
          ${i.map(([l,d,c])=>p`<button
              role="tab"
              id=${`tab-${l}`}
              aria-controls="tabpanel"
              aria-selected=${s===l?"true":"false"}
              tabindex=${s===l?"0":"-1"}
              class="tab ${s===l?"on":""}"
              title=${a(c)}
              @click=${()=>this.goStep(l)}
            >
              ${C(Nc[l])}<span>${a(d)}</span>
            </button>`)}
        </div>
        <button class="tab prevtoggle" aria-pressed=${this.previewHidden?"false":"true"} title=${a("Vorschau ein- oder ausblenden")} aria-label=${a("Vorschau ein- oder ausblenden")} @click=${()=>this.togglePreview()}>
          ${C(this.previewHidden?"mdi:eye-off-outline":"mdi:eye-outline")}
        </button>
      </div>
      ${this.previewHidden?g:this.renderPreview()}
      <main class="content">
        <h1 class="sr">${this.all?a("Alle Displays"):t.name}</h1>
        <div id="tabpanel" role="tabpanel" aria-labelledby=${`tab-${i[r][0]}`}>
          <p class="lead">${a(i[r][2])}</p>
          ${o}
        </div>
      </main>
    </div>`}togglePreview(){this.previewHidden=!this.previewHidden;try{localStorage.setItem("ambiframe-studio-nopreview",this.previewHidden?"1":"0")}catch{}this.requestUpdate()}async checkPhotos(){let t=this.hass,i=this.draft?.photos;if(!t||!i)return;let s=null,r=null;if(i.folder)try{s=((await t.callWS({type:"media_source/browse_media",media_content_id:i.folder})).children??[]).filter(l=>l.media_class==="image"||/\.(jpe?g|png|webp|avif)$/i.test(l.title)).length}catch{s=0}if(i.icloud)try{r=(await t.callWS({type:"ambiframe/photos/icloud",url:i.icloud})).length}catch{r=0}this.photoHealth={folder:s,icloud:r}}goTo(t){if(t){if(t.tab==="seiten"&&t.pageId)return this.openPage(t.pageId,t.widgetId);if(t.tab==="ereignisse"){this.openDisplay(J),this.step="momente",this.openEvent=t.eventId??"";return}if(t.touch)return this.openControl();if(t.tab==="wiedergabe"){this.openDisplay(t.displayId??this.draft?.displays[0]?.id??J),this.step="inhalte",this.findKey="";return}this.openDisplay(J),this.step="technik"}}renderHealth(){let t=Mr(this.draft,this.hass,this.status,this.photoHealth,"2026-12-30T09:20:11.256Z"),i=t.filter(o=>o.level==="error").length,s=t.filter(o=>o.level==="warn").length,r=i||s?[i?i===1?a("1 Fehler"):a("{n} Fehler",{n:i}):"",s?s===1?a("1 Hinweis"):a("{n} Hinweise",{n:s}):""].filter(Boolean).join(" \xB7 "):a("Alles gut");return p`<button
      class="ghost health ${i?"bad":s?"warn":"ok"} ${this.view==="status"?"on":""}"
      title=${a("Zustand aller Displays und Ger\xE4te: Akku, Speicher, Fehler, Selbstheilung")}
      aria-label=${`${a("Zustand")}: ${r}`}
      @click=${()=>{this.view=this.view==="status"?"overview":"status",this.view==="status"&&(this.loadStatus(),this.checkPhotos())}}
    >
      <span class="dot"></span><span class="hl">${r}</span>
    </button>`}renderPlace(){let t=this.draft;if(!t||t.holidays||this.placeAsked||t.setup_complete===!1||!t.pages.some(s=>s.widgets?.some(r=>r.type==="holidays")))return g;let i=s=>{let r=this.renderRoot.querySelector("dialog.place af-holiday-place")?.place;this.placeAsked=!0,s&&r&&this.mutate(o=>o.holidays=r),this.requestUpdate()};return p`<dialog class="place" aria-labelledby="place-title" ${es(s=>s&&!s.open&&queueMicrotask(()=>s.isConnected&&s.showModal?.()))}
      @holiday-place=${s=>(s.stopPropagation(),this.placeChoice=s.detail)} @cancel=${()=>i(!1)}>
      <h2 id="place-title">${a("Welche Feiertage gelten bei dir?")}</h2>
      <p>${a("Feiertage und Schulferien h\xE4ngen von Land und Region ab. Du kannst das sp\xE4ter in der Kachel \u201EFeiertage\u201C \xE4ndern.")}</p>
      <af-holiday-place .hass=${this.hass} .value=${this.placeChoice}></af-holiday-place>
      <div class="btns"><button class="ghost" @click=${()=>i(!1)}>${a("Sp\xE4ter")}</button><button class="primary" @click=${()=>i(!0)}>${a("\xDCbernehmen")}</button></div>
    </dialog>`}openSetup(){this.setup=this.draft?.setup_complete===!1?"first":"display"}renderWizard(){return!this.setup||!this.draft?g:p`<af-wizard
      .hass=${this.hass}
      .config=${this.draft}
      .mode=${this.setup}
      .unsaved=${this.dirty}
      .save=${this.saveSetup}
      @wizard-done=${t=>{if(this.setup==="first"&&($r(!0),this.showSteps=!0),this.setup="",this.loadStatus(),this.showSteps||t.detail.linked)return void(this.view="overview");this.openDisplay(t.detail.displayId),this.goStep("ort")}}
      @wizard-close=${()=>{this.setup==="first"&&Zs(!0),this.setup=""}}
    ></af-wizard>`}renderResume(){if(this.setup)return g;let t=this.draft.setup_complete===!1;return!t&&!nn("display")?g:p`<section class="setupcard">
      <span class="ic big">${$("sparkle")}</span>
      <div>
        <h2>${t?a("Einrichtung fortsetzen"):a("Neues Display fertig einrichten")}</h2>
        <span class="muted">${nn(t?"first":"display")?a("Deine Antworten sind noch da. Es dauert nur ein paar Minuten."):a("Es dauert nur ein paar Minuten.")}</span>
      </div>
      <div class="btns">
        <button class="ghost" @click=${()=>this.dropSetup(t)}>${a("Nicht mehr zeigen")}</button>
        <button class="primary" @click=${()=>this.setup=t?"first":"display"}>${a("Fortsetzen")}</button>
      </div>
    </section>`}dropSetup(t){if(sn(t?"first":"display"),this.requestUpdate(),!t)return;Zs(!1);let i=!this.dirty;this.mutate(s=>s.setup_complete=!0),i&&this.save()}renderFirstSteps(){let t=this.draft;if(!this.showSteps||t.setup_complete===!1)return g;let i=t.displays[0],s=!!(t.photos.icloud||t.photos.google||t.photos.folder&&this.photoHealth?.folder),r=[[Object.values(this.status).some(l=>l.online||l.last_seen),a("Ger\xE4t verbinden"),a("Tablet, iPad oder Fernseher"),()=>(this.openDisplay(i.id),this.goStep("ort"))],[s&&ri(t),a("Eigene Fotos zeigen"),a("Aus iCloud, Google Fotos oder Home Assistant"),()=>(this.openDisplay(J),this.goStep("technik"))]];t.events.length&&r.push([Object.keys(this.momentLast).length>0,a("Einen Moment ausprobieren"),a("Zum Beispiel die Klingel"),()=>(this.openDisplay(J),this.goStep("momente"))]),xe(this.hass).length&&r.push([t.displays.some(l=>l.touch==="control"),a("Licht und Heizung antippen"),a("R\xE4ume direkt am Display bedienen"),()=>(this.openDisplay(i.id),this.goStep("ort"))]);let o=r.filter(([l])=>!l).length;return o?p`<section class="firststeps" aria-labelledby="firststeps">
      <header>
        <h2 id="firststeps">${a("Erste Schritte")}</h2>
        <span class="muted">${a("{n} von {all} erledigt",{n:r.length-o,all:r.length})}</span>
        <button class="ghost small" @click=${()=>{$r(!1),this.showSteps=!1}}>${a("Ausblenden")}</button>
      </header>
      <ul>
        ${r.map(([l,d,c,h])=>p`<li class=${l?"done":""}>
            <button ?disabled=${l} @click=${h}><i aria-hidden="true">${l?$("check"):g}</i><span><b>${d}</b><small>${l?a("Erledigt"):c}</small></span></button>
          </li>`)}
      </ul>
    </section>`:g}renderPageView(){let t=this.backView==="display"?this.all?a("Alle Displays"):this.display?.name??a("Zur\xFCck"):a("\xDCbersicht");return p`<div class="pageview">
      <div class="pagehead">
        <button class="back" @click=${()=>this.view=this.backView}>${$("back")} ${t}</button>
        <span class="muted">${a("Seite bearbeiten \u2013 Kacheln anordnen und einstellen")}</span>
      </div>
      <af-page-editor
        .hass=${this.hass}
        .config=${this.draft}
        .pageId=${this.editPage}
        .displayId=${(this.all?this.draft?.displays[0]?.id:this.displayId)??""}
        @change=${i=>this.mutate(i.detail.fn,i.detail.coalesce)}
        @change-end=${()=>this.coalesceKey=""}
        @note=${i=>this.showNote(i.detail)}
      ></af-page-editor>
    </div>`}changesLabel(){let t=cc(this.changes());return t===1?a("1 \xC4nderung"):t?a("{n} \xC4nderungen",{n:t}):a("\xC4nderungen")}renderOffer(t){let i=new Date(t.at).toLocaleString(be(),{weekday:"long",day:"numeric",month:"long",hour:"2-digit",minute:"2-digit"});return p`<div class="offer" role="status">
      ${C("mdi:content-save-alert-outline")}
      <span><b>${a("Nicht gespeicherte \xC4nderungen gefunden")}</b> ${a("Stand: {when}.",{when:i})}${t.base!==ta(this.base)?` ${a("Seitdem wurde anderswo gespeichert.")}`:""}</span>
      <button class="ghost" @click=${()=>(ia(),this.offer=void 0)}>${a("Verwerfen")}</button>
      <button class="primary" @click=${()=>this.resume(t)}>${a("Weitermachen")}</button>
    </div>`}render(){if(!this.draft)return p`<div class="loading">${a("L\xE4dt \u2026")}</div>`;let t=this.view==="display"||this.view==="page"&&this.backView==="display";return p`<div class="app" @holiday-place=${i=>this.mutate(s=>s.holidays=i.detail,"holidays")}>
      <div class="bar">
        <ha-menu-button .hass=${this.hass} .narrow=${this.narrow}></ha-menu-button>
        <button class="brand" title=${a("\xDCbersicht")} @click=${()=>this.view="overview"}>${In(22)}<b>Ambiframe</b></button>
        <select
          class="switcher"
          aria-label=${a("Display w\xE4hlen")}
          @change=${i=>{let s=i.target.value;s===""?this.view="overview":this.openDisplay(s)}}
        >
          <option value="" ?selected=${!t}>${a("\xDCbersicht")}</option>
          <option value=${J} ?selected=${t&&this.all}>${a("Alle Displays")}</option>
          ${this.draft.displays.map(i=>p`<option value=${i.id} ?selected=${t&&!this.all&&i.id===this.displayId}>${i.name}</option>`)}
        </select>
        <span class="spacer"></span>
        ${this.renderHealth()}
        ${this.view==="display"?p`<button class="icon hist" title=${a("Einstellung suchen (\u2318K)")} aria-label=${a("Einstellung suchen (\u2318K)")} @click=${()=>this.openSearch()}>${C("mdi:magnify")}</button>`:g}
        <button class="icon hist undo" title=${a("R\xFCckg\xE4ngig (\u2318Z)")} aria-label=${a("R\xFCckg\xE4ngig (\u2318Z)")} ?disabled=${!this.canUndo} @click=${()=>this.undo()}>${$("undo")}</button>
        <button class="icon hist redo" title=${a("Wiederholen (\u21E7\u2318Z)")} aria-label=${a("Wiederholen (\u21E7\u2318Z)")} ?disabled=${!this.canRedo} @click=${()=>this.redo()}>${$("redo")}</button>
        <span class="rel">
          <button class="icon hist" aria-haspopup="menu" aria-expanded=${this.moreOpen?"true":"false"} title=${a("Mehr")} aria-label=${a("Mehr")} @click=${()=>this.moreOpen=!this.moreOpen}>${C("mdi:dots-vertical")}</button>
          ${this.moreOpen?p`<div class="menu" role="menu" @click=${()=>this.moreOpen=!1}>
                <button role="menuitem" class="phone" ?disabled=${!this.canUndo} @click=${()=>this.undo()}>${$("undo")}<span>${a("R\xFCckg\xE4ngig")}</span></button>
                <button role="menuitem" class="phone" ?disabled=${!this.canRedo} @click=${()=>this.redo()}>${$("redo")}<span>${a("Wiederholen")}</span></button>
                ${this.dirty?p`<button role="menuitem" class="phone" @click=${()=>this.changesOpen=!0}>${C("mdi:format-list-bulleted")}<span>${this.changesLabel()}</span></button>`:g}
                <button role="menuitem" @click=${()=>this.openSetup()}>${C("mdi:auto-fix")}<span>${a("Einrichtungsassistent")}</span><small>${a("Ein weiteres Display Schritt f\xFCr Schritt \u2013 vorhandene bleiben, wie sie sind")}</small></button>
                <button role="menuitem" @click=${()=>this.view="gallery"}>${C("mdi:image-multiple-outline")}<span>${a("Galerie")}</span><small>${a("Seiten, Stile und Momente teilen und \xFCbernehmen")}</small></button>
                <button role="menuitem" @click=${()=>this.view="status"}>${C("mdi:heart-pulse")}<span>${a("Zustand")}</span><small>${a("Ger\xE4te, Akku, Fehler, Selbstheilung")}</small></button>
                <button role="menuitem" @click=${()=>this.view="versions"}>${C("mdi:history")}<span>${a("Verlauf")}</span><small>${a("Fr\xFChere Fassungen ansehen und zur\xFCckholen")}</small></button>
                <button role="menuitem" @click=${()=>this.reportOpen=!0}>${C("mdi:bug-outline")}<span>${a("Fehler melden")}</span><small>${a("Fertiger Bericht ohne private Daten")}</small></button>
                ${this.dirty?p`<button role="menuitem" class="danger" @click=${()=>this.discard()}>${C("mdi:undo-variant")}<span>${a("Verwerfen")}</span><small>${a("Alle ungespeicherten \xC4nderungen zur\xFCcknehmen")}</small></button>`:g}
              </div>`:g}
        </span>
        ${this.dirty?p`<button class="ghost changes" title=${a("Ansehen, was du ge\xE4ndert hast")} aria-haspopup="dialog" @click=${()=>this.changesOpen=!0}>${this.changesLabel()}</button>`:g}
        ${this.dirty||this.saving?p`<button class="primary save" ?disabled=${this.saving} @click=${()=>this.save()}>${this.saving?a("Speichert \u2026"):a("Speichern")}</button>`:p`<span class="saved" role="status">${$("check")}<span class="hl">${a("Gespeichert")}</span></span>`}
      </div>
      ${this.note?p`<div class="note ${this.note.kind}" role=${this.note.kind==="error"?"alert":"status"}>
            ${$(this.note.kind==="error"?"warning":"check")}<span>${this.note.text}</span>
            <button class="icon" aria-label=${a("Schlie\xDFen")} @click=${()=>this.note=null}>${$("close")}</button>
          </div>`:g}
      ${this.newVersion?p`<div class="offer" role="status">
            ${C("mdi:update")}
            <span><b>${a("Ambiframe wurde aktualisiert.")}</b> ${a("Dieses Fenster zeigt noch die alte Fassung. Neue Einstellungen fehlen hier.")}</span>
            <button
              class="primary"
              @click=${async()=>{this.dirty&&await this.save(),this.dirty||await this.reloadFresh()}}
            >
              ${this.dirty?a("Speichern und neue Fassung laden"):a("Neue Fassung laden")}
            </button>
          </div>`:g}
      ${this.offer?this.renderOffer(this.offer):g}
      ${this.searchOpen?this.renderSearchOverlay():g}
      ${this.dayOpen&&this.display?p`<af-day-view .hass=${this.hass} .config=${this.draft} display=${this.display.id} @close=${()=>this.dayOpen=!1}></af-day-view>`:g}
      ${this.statsOpen&&this.display?p`<af-stats-view
            .hass=${this.hass}
            .config=${this.draft}
            display=${this.display.id}
            @open-page=${i=>{this.statsOpen=!1,this.openPage(i.detail)}}
            @close=${()=>this.statsOpen=!1}
          ></af-stats-view>`:g}
      ${this.reportOpen?p`<af-bug-report .hass=${this.hass} @close=${()=>this.reportOpen=!1}></af-bug-report>`:g}
      ${this.compareOpen&&this.previewDisplay?p`<af-style-compare
            .hass=${this.hass}
            .config=${this.draft}
            .withTheme=${this.withTheme}
            display=${this.previewDisplay.id}
            ?portrait=${!this.all&&this.previewDisplay.orientation==="portrait"}
            theme=${ot((this.all?void 0:this.display?.theme)??this.draft.design.theme).theme}
            page=${this.currentPage()??""}
            .mode=${this.previewMode==="light"||this.previewMode==="dark"?this.previewMode:void 0}
            @close=${()=>this.compareOpen=!1}
            @pick=${i=>{this.compareOpen=!1,this.setTop("theme",i.detail)}}
          ></af-style-compare>`:g}
      ${this.changesOpen?p`<af-changes
            .changes=${this.changes()}
            .conflict=${!!this.external}
            @close=${()=>this.changesOpen=!1}
            @go=${i=>this.goToChange(i.detail)}
            @discard=${()=>this.discard()}
            @save=${()=>{this.changesOpen=!1,this.save()}}
          ></af-changes>`:g}
      ${this.view==="overview"?this.renderOverview():this.view==="page"?this.renderPageView():this.view==="versions"?p`<af-versions-view .hass=${this.hass} @restore=${i=>this.restoreVersion(i.detail)}></af-versions-view>`:this.view==="gallery"?p`<af-gallery-view @import=${i=>{this.importShared(i.detail.text,i.detail.name)}}></af-gallery-view>`:this.view==="status"?p`<af-status-view
                .config=${this.draft}
                .status=${this.status}
                .issues=${Mr(this.draft,this.hass,this.status,this.photoHealth,"2026-12-30T09:20:11.256Z")}
                .version=${"2026-12-30T09:20:11.256Z"}
                @go=${i=>this.goTo(i.detail)}
                @report=${()=>this.reportOpen=!0}
              ></af-status-view>`:this.renderDisplay()}
      ${this.renderWizard()}
      ${this.renderPageWizard()}${this.renderMomentWizard()}
      ${this.renderPlace()}
    </div>`}};zn.properties={hass:{attribute:!1},draft:{state:!0},newVersion:{state:!0},view:{state:!0},displayId:{state:!0},step:{state:!0},setup:{state:!0},showSteps:{state:!0},star:{state:!0},pageIdx:{state:!0},previewMode:{state:!0},hoverTheme:{state:!0},hoverColor:{state:!0},themeFilter:{state:!0},look:{state:!0},openEvent:{state:!0},dirty:{state:!0},saving:{state:!0},status:{state:!0},narrow:{attribute:!1},editPage:{state:!0},pageWizard:{state:!0},bulk:{state:!0},bulkEdit:{state:!0},momentWizard:{state:!0},note:{state:!0},moreOpen:{state:!0},rowMenu:{state:!0},searchOpen:{state:!0},photoHealth:{state:!0},yaml:{state:!0},importText:{state:!0},presetName:{state:!0},variantAccent:{state:!0},condOpen:{state:!0},rulesOpen:{state:!0},summaryNote:{state:!0},canUndo:{state:!0},canRedo:{state:!0},offer:{state:!0},changesOpen:{state:!0},pageQuery:{state:!0},compareOpen:{state:!0},dayOpen:{state:!0},statsOpen:{state:!0},reportOpen:{state:!0}},zn.styles=[st,Bs,qt,_`
    :host {
      display: block;
      height: 100%;
      /* vererbt sich in alle Rollbereiche und Unterelemente – sonst weiße Leisten im dunklen Studio */
      scrollbar-color: color-mix(in srgb, currentColor 30%, transparent) transparent;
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
    .bar .save,
    .bar .changes {
      min-height: 40px;
      white-space: nowrap;
    }
    .offer {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      gap: 10px 12px;
      padding: 10px 16px;
      border-bottom: 1px solid var(--s-line);
      background: color-mix(in srgb, var(--s-warn) 14%, var(--s-bg));
    }
    .offer span {
      flex: 1 1 260px;
    }
    .offer .ic {
      flex: none;
      width: 22px;
      height: 22px;
      color: var(--s-warn);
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
    /* aus der Suche: hier geht es weiter */
    button.small.find {
      outline: 2px solid var(--primary-color);
      outline-offset: 2px;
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
    .setupcard {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      gap: 16px;
      margin-bottom: 16px;
      padding: 16px 20px;
      border: 1px solid var(--s-acc);
      border-radius: 14px;
      background: color-mix(in srgb, var(--s-acc) 8%, var(--s-card));
    }
    .setupcard > div:not(.btns) {
      flex: 1 1 240px;
    }
    .setupcard .btns {
      display: flex;
      flex-wrap: wrap;
      gap: 8px;
    }
    .setupcard h2,
    .firststeps h2 {
      margin: 0;
      font-size: 17px;
    }
    .firststeps {
      margin-bottom: 16px;
      padding: 16px 20px;
      border: 1px solid var(--s-line);
      border-radius: 14px;
      background: var(--s-card);
    }
    .firststeps header {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      gap: 4px 12px;
    }
    .firststeps header .muted {
      flex: 1;
    }
    .firststeps ul {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
      gap: 4px 16px;
      margin: 8px 0 0;
      padding: 0;
      list-style: none;
    }
    .firststeps li button {
      display: flex;
      align-items: center;
      gap: 12px;
      width: 100%;
      padding: 8px 0;
      border: 0;
      background: none;
      text-align: left;
    }
    .firststeps li button:disabled {
      opacity: 1;
      cursor: default;
    }
    .firststeps li small {
      display: block;
      color: var(--s-mute);
    }
    .firststeps li i {
      flex: none;
      display: grid;
      place-items: center;
      width: 26px;
      height: 26px;
      border: 2px solid var(--s-line);
      border-radius: 50%;
    }
    .firststeps li.done i {
      border-color: transparent;
      background: var(--s-acc);
      color: var(--s-on-acc);
    }
    .firststeps li.done b {
      font-weight: 400;
      color: var(--s-mute);
    }
    .star {
      display: flex;
      flex-wrap: wrap;
      justify-content: center;
      align-items: center;
      gap: 0 8px;
      margin: 24px 0 0;
      font-size: 13px;
      text-align: center;
      color: var(--s-mute);
    }
    .star a {
      padding: 8px 0;
      color: inherit;
    }
    .star button {
      border: 0;
      background: none;
      padding: 8px;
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
    }
    .mini af-display {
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
    .howto .check {
      display: flex;
      gap: 8px;
      align-items: flex-start;
      margin-top: 8px;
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
    .pagesearch {
      display: flex;
      align-items: center;
      gap: 10px;
      margin: 0 0 12px;
      padding: 0 14px;
      border: 1px solid var(--s-line);
      border-radius: 12px;
      background: var(--s-card);
    }
    .pagesearch:focus-within {
      border-color: var(--s-acc);
    }
    .pagesearch .ic {
      flex: none;
      width: 18px;
      height: 18px;
      color: var(--s-mute);
    }
    .pagesearch input {
      flex: 1;
      min-width: 0;
      min-height: 44px;
      padding: 0;
      border: 0;
      outline: 0;
      background: none;
    }
    .pagesearch .muted {
      white-space: nowrap;
      font-size: 13px;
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
    .playlist.sort li {
      grid-template-columns: 40px minmax(0, 1fr) auto;
    }
    .playlist.lib.sort li {
      grid-template-columns: 40px minmax(0, 1fr) auto auto;
    }
    .sort .num {
      display: inline-flex;
      align-items: center;
      font-size: 13px;
    }
    .sort .num .ic {
      width: 20px;
      height: 20px;
      margin-left: -4px;
    }
    .sort li:hover .num .ic {
      color: var(--s-ink);
    }
    .order {
      margin: 0 0 16px;
      padding: 12px 14px;
      border: 1px solid var(--s-line);
      border-radius: 12px;
      font-size: 14px;
    }
    .order p {
      margin: 0;
    }
    .order .bulkpick {
      margin: 10px 0 0;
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
    .types.wrap {
      white-space: normal;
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
    .bulkpick {
      margin: 0 0 12px;
    }
    .bulkpick button {
      padding: 6px 12px;
      font-size: 13px;
    }
    .bulkpick .on {
      border-color: var(--s-acc);
    }
    .pickrow {
      grid-column: 1 / -1;
      display: grid;
      grid-template-columns: 28px minmax(0, 1fr);
      gap: 8px;
      align-items: center;
      cursor: pointer;
    }
    .pickrow input {
      width: 18px;
      height: 18px;
      margin: 0 auto;
      accent-color: var(--s-acc);
    }
    /* bleibt beim Blättern durch viele Seiten erreichbar */
    .bulkbar {
      position: sticky;
      bottom: 12px;
      z-index: 2;
      display: flex;
      align-items: center;
      gap: 8px;
      margin-top: 12px;
      padding: 10px 12px;
      border: 1px solid var(--s-acc);
      border-radius: 14px;
      background: var(--s-card);
      box-shadow: 0 10px 30px #0006;
    }
    .bulkbar b {
      margin-right: auto;
    }
    .adder + .moments {
      margin-top: 16px;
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
    .display-end {
      margin-top: 24px;
      display: flex;
      flex-wrap: wrap;
      gap: 8px;
    }
    .display-end button {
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
    /* Signatur: weiches Licht statt einer Zeichnung */
    .scn-pic.lit {
      background: radial-gradient(60% 70% at 30% 30%, color-mix(in srgb, var(--af-accent) 34%, transparent), transparent), var(--scn-art, none) center / cover, var(--af-bg);
    }
    /* Hintergrund-Animation: ein Schalter, darunter in einem Satz, was man sieht */
    .bg-life {
      display: flex;
      align-items: center;
      gap: 14px;
      margin: 0 0 12px;
      padding: 14px 16px;
      border: 1px solid var(--s-line);
      border-radius: 12px;
      cursor: pointer;
    }
    .bg-life .switch {
      flex: none;
    }
    .bg-life small {
      display: block;
      margin-top: 2px;
      font-size: 14px;
      opacity: 0.72;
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
      .bar .changes,
      .bar .hist.undo,
      .bar .hist.redo {
        display: none;
      }
      .menu button[class].phone {
        display: grid;
      }
      /* Neben „Speichern“ ragte das Menü links aus dem Bild */
      .bar {
        position: relative;
      }
      .bar > .rel {
        position: static;
      }
      .bar > .rel > .menu {
        right: 8px;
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
    dialog.place {
      width: min(460px, calc(100vw - 32px));
      box-sizing: border-box;
      padding: 24px;
      border: 1px solid var(--s-line);
      border-radius: 18px;
      background: var(--s-card);
      color: var(--s-ink);
      box-shadow: 0 24px 70px rgba(0, 0, 0, 0.45);
    }
    dialog.place::backdrop {
      background: rgba(0, 0, 0, 0.45);
    }
    dialog.place h2 {
      margin: 0 0 8px;
      font-size: 20px;
      font-weight: 600;
    }
    dialog.place p {
      margin: 0 0 18px;
      line-height: 1.5;
      color: var(--s-mute);
    }
    dialog.place .btns {
      display: flex;
      justify-content: flex-end;
      gap: 10px;
      margin-top: 20px;
    }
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
  `];I("ambiframe-studio",zn);export{zn as AmbiframeStudio,tt as RECOMMENDED,Qg as copyDisplay,Bg as dropIndex,Kc as needsTrigger,Wg as parseTimes,Yg as removeDisplay,Rc as rulesText,it as themeGroups};
