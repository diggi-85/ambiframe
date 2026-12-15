import{a as Eo,b as Co}from"./chunk-5BEVYMCJ.js";var Zn=Eo((Gn,Kn)=>{var Vn=(function(){var a=function(T,z){var x=236,_=17,$=T,H=e[z],w=null,b=0,I=null,D=[],S={},Z=function(E,A){b=$*4+17,w=(function(M){for(var N=new Array(M),P=0;P<M;P+=1){N[P]=new Array(M);for(var W=0;W<M;W+=1)N[P][W]=null}return N})(b),J(0,0),J(b-7,0),J(0,b-7),ye(),he(),Fe(E,A),$>=7&&_e(E),I==null&&(I=So($,H,D)),Be(I,A)},J=function(E,A){for(var M=-1;M<=7;M+=1)if(!(E+M<=-1||b<=E+M))for(var N=-1;N<=7;N+=1)A+N<=-1||b<=A+N||(0<=M&&M<=6&&(N==0||N==6)||0<=N&&N<=6&&(M==0||M==6)||2<=M&&M<=4&&2<=N&&N<=4?w[E+M][A+N]=!0:w[E+M][A+N]=!1)},le=function(){for(var E=0,A=0,M=0;M<8;M+=1){Z(!0,M);var N=r.getLostPoint(S);(M==0||E>N)&&(E=N,A=M)}return A},he=function(){for(var E=8;E<b-8;E+=1)w[E][6]==null&&(w[E][6]=E%2==0);for(var A=8;A<b-8;A+=1)w[6][A]==null&&(w[6][A]=A%2==0)},ye=function(){for(var E=r.getPatternPosition($),A=0;A<E.length;A+=1)for(var M=0;M<E.length;M+=1){var N=E[A],P=E[M];if(w[N][P]==null)for(var W=-2;W<=2;W+=1)for(var K=-2;K<=2;K+=1)W==-2||W==2||K==-2||K==2||W==0&&K==0?w[N+W][P+K]=!0:w[N+W][P+K]=!1}},_e=function(E){for(var A=r.getBCHTypeNumber($),M=0;M<18;M+=1){var N=!E&&(A>>M&1)==1;w[Math.floor(M/3)][M%3+b-8-3]=N}for(var M=0;M<18;M+=1){var N=!E&&(A>>M&1)==1;w[M%3+b-8-3][Math.floor(M/3)]=N}},Fe=function(E,A){for(var M=H<<3|A,N=r.getBCHTypeInfo(M),P=0;P<15;P+=1){var W=!E&&(N>>P&1)==1;P<6?w[P][8]=W:P<8?w[P+1][8]=W:w[b-15+P][8]=W}for(var P=0;P<15;P+=1){var W=!E&&(N>>P&1)==1;P<8?w[8][b-P-1]=W:P<9?w[8][15-P-1+1]=W:w[8][15-P-1]=W}w[b-8][8]=!E},Be=function(E,A){for(var M=-1,N=b-1,P=7,W=0,K=r.getMaskFunction(A),j=b-1;j>0;j-=2)for(j==6&&(j-=1);;){for(var pe=0;pe<2;pe+=1)if(w[N][j-pe]==null){var be=!1;W<E.length&&(be=(E[W]>>>P&1)==1);var X=K(N,j-pe);X&&(be=!be),w[N][j-pe]=be,P-=1,P==-1&&(W+=1,P=7)}if(N+=M,N<0||b<=N){N-=M,M=-M;break}}},bt=function(E,A){for(var M=0,N=0,P=0,W=new Array(A.length),K=new Array(A.length),j=0;j<A.length;j+=1){var pe=A[j].dataCount,be=A[j].totalCount-pe;N=Math.max(N,pe),P=Math.max(P,be),W[j]=new Array(pe);for(var X=0;X<W[j].length;X+=1)W[j][X]=255&E.getBuffer()[X+M];M+=pe;var Se=r.getErrorCorrectPolynomial(be),ze=s(W[j],Se.getLength()-1),en=ze.mod(Se);K[j]=new Array(Se.getLength()-1);for(var X=0;X<K[j].length;X+=1){var tn=X+en.getLength()-K[j].length;K[j][X]=tn>=0?en.getAt(tn):0}}for(var an=0,X=0;X<A.length;X+=1)an+=A[X].totalCount;for(var Za=new Array(an),xi=0,X=0;X<N;X+=1)for(var j=0;j<A.length;j+=1)X<W[j].length&&(Za[xi]=W[j][X],xi+=1);for(var X=0;X<P;X+=1)for(var j=0;j<A.length;j+=1)X<K[j].length&&(Za[xi]=K[j][X],xi+=1);return Za},So=function(E,A,M){for(var N=o.getRSBlocks(E,A),P=l(),W=0;W<M.length;W+=1){var K=M[W];P.put(K.getMode(),4),P.put(K.getLength(),r.getLengthInBits(K.getMode(),E)),K.write(P)}for(var j=0,W=0;W<N.length;W+=1)j+=N[W].dataCount;if(P.getLengthInBits()>j*8)throw"code length overflow. ("+P.getLengthInBits()+">"+j*8+")";for(P.getLengthInBits()+4<=j*8&&P.put(0,4);P.getLengthInBits()%8!=0;)P.putBit(!1);for(;!(P.getLengthInBits()>=j*8||(P.put(x,8),P.getLengthInBits()>=j*8));)P.put(_,8);return bt(P,N)};S.addData=function(E,A){A=A||"Byte";var M=null;switch(A){case"Numeric":M=d(E);break;case"Alphanumeric":M=f(E);break;case"Byte":M=h(E);break;case"Kanji":M=m(E);break;default:throw"mode:"+A}D.push(M),I=null},S.isDark=function(E,A){if(E<0||b<=E||A<0||b<=A)throw E+","+A;return w[E][A]},S.getModuleCount=function(){return b},S.make=function(){if($<1){for(var E=1;E<40;E++){for(var A=o.getRSBlocks(E,H),M=l(),N=0;N<D.length;N++){var P=D[N];M.put(P.getMode(),4),M.put(P.getLength(),r.getLengthInBits(P.getMode(),E)),P.write(M)}for(var W=0,N=0;N<A.length;N++)W+=A[N].dataCount;if(M.getLengthInBits()<=W*8)break}$=E}Z(!1,le())},S.createTableTag=function(E,A){E=E||2,A=typeof A>"u"?E*4:A;var M="";M+='<table style="',M+=" border-width: 0px; border-style: none;",M+=" border-collapse: collapse;",M+=" padding: 0px; margin: "+A+"px;",M+='">',M+="<tbody>";for(var N=0;N<S.getModuleCount();N+=1){M+="<tr>";for(var P=0;P<S.getModuleCount();P+=1)M+='<td style="',M+=" border-width: 0px; border-style: none;",M+=" border-collapse: collapse;",M+=" padding: 0px; margin: 0px;",M+=" width: "+E+"px;",M+=" height: "+E+"px;",M+=" background-color: ",M+=S.isDark(N,P)?"#000000":"#ffffff",M+=";",M+='"/>';M+="</tr>"}return M+="</tbody>",M+="</table>",M},S.createSvgTag=function(E,A,M,N){var P={};typeof arguments[0]=="object"&&(P=arguments[0],E=P.cellSize,A=P.margin,M=P.alt,N=P.title),E=E||2,A=typeof A>"u"?E*4:A,M=typeof M=="string"?{text:M}:M||{},M.text=M.text||null,M.id=M.text?M.id||"qrcode-description":null,N=typeof N=="string"?{text:N}:N||{},N.text=N.text||null,N.id=N.text?N.id||"qrcode-title":null;var W=S.getModuleCount()*E+A*2,K,j,pe,be,X="",Se;for(Se="l"+E+",0 0,"+E+" -"+E+",0 0,-"+E+"z ",X+='<svg version="1.1" xmlns="http://www.w3.org/2000/svg"',X+=P.scalable?"":' width="'+W+'px" height="'+W+'px"',X+=' viewBox="0 0 '+W+" "+W+'" ',X+=' preserveAspectRatio="xMinYMin meet"',X+=N.text||M.text?' role="img" aria-labelledby="'+vt([N.id,M.id].join(" ").trim())+'"':"",X+=">",X+=N.text?'<title id="'+vt(N.id)+'">'+vt(N.text)+"</title>":"",X+=M.text?'<description id="'+vt(M.id)+'">'+vt(M.text)+"</description>":"",X+='<rect width="100%" height="100%" fill="white" cx="0" cy="0"/>',X+='<path d="',pe=0;pe<S.getModuleCount();pe+=1)for(be=pe*E+A,K=0;K<S.getModuleCount();K+=1)S.isDark(pe,K)&&(j=K*E+A,X+="M"+j+","+be+Se);return X+='" stroke="transparent" fill="black"/>',X+="</svg>",X},S.createDataURL=function(E,A){E=E||2,A=typeof A>"u"?E*4:A;var M=S.getModuleCount()*E+A*2,N=A,P=M-A;return C(M,M,function(W,K){if(N<=W&&W<P&&N<=K&&K<P){var j=Math.floor((W-N)/E),pe=Math.floor((K-N)/E);return S.isDark(pe,j)?0:1}else return 1})},S.createImgTag=function(E,A,M){E=E||2,A=typeof A>"u"?E*4:A;var N=S.getModuleCount()*E+A*2,P="";return P+="<img",P+=' src="',P+=S.createDataURL(E,A),P+='"',P+=' width="',P+=N,P+='"',P+=' height="',P+=N,P+='"',M&&(P+=' alt="',P+=vt(M),P+='"'),P+="/>",P};var vt=function(E){for(var A="",M=0;M<E.length;M+=1){var N=E.charAt(M);switch(N){case"<":A+="&lt;";break;case">":A+="&gt;";break;case"&":A+="&amp;";break;case'"':A+="&quot;";break;default:A+=N;break}}return A},zo=function(E){var A=1;E=typeof E>"u"?A*2:E;var M=S.getModuleCount()*A+E*2,N=E,P=M-E,W,K,j,pe,be,X={"\u2588\u2588":"\u2588","\u2588 ":"\u2580"," \u2588":"\u2584","  ":" "},Se={"\u2588\u2588":"\u2580","\u2588 ":"\u2580"," \u2588":" ","  ":" "},ze="";for(W=0;W<M;W+=2){for(j=Math.floor((W-N)/A),pe=Math.floor((W+1-N)/A),K=0;K<M;K+=1)be="\u2588",N<=K&&K<P&&N<=W&&W<P&&S.isDark(j,Math.floor((K-N)/A))&&(be=" "),N<=K&&K<P&&N<=W+1&&W+1<P&&S.isDark(pe,Math.floor((K-N)/A))?be+=" ":be+="\u2588",ze+=E<1&&W+1>=P?Se[be]:X[be];ze+=`
`}return M%2&&E>0?ze.substring(0,ze.length-M-1)+Array(M+1).join("\u2580"):ze.substring(0,ze.length-1)};return S.createASCII=function(E,A){if(E=E||1,E<2)return zo(A);E-=1,A=typeof A>"u"?E*2:A;var M=S.getModuleCount()*E+A*2,N=A,P=M-A,W,K,j,pe,be=Array(E+1).join("\u2588\u2588"),X=Array(E+1).join("  "),Se="",ze="";for(W=0;W<M;W+=1){for(j=Math.floor((W-N)/E),ze="",K=0;K<M;K+=1)pe=1,N<=K&&K<P&&N<=W&&W<P&&S.isDark(j,Math.floor((K-N)/E))&&(pe=0),ze+=pe?be:X;for(j=0;j<E;j+=1)Se+=ze+`
`}return Se.substring(0,Se.length-1)},S.renderTo2dContext=function(E,A){A=A||2;for(var M=S.getModuleCount(),N=0;N<M;N++)for(var P=0;P<M;P++)E.fillStyle=S.isDark(N,P)?"black":"white",E.fillRect(N*A,P*A,A,A)},S};a.stringToBytesFuncs={default:function(T){for(var z=[],x=0;x<T.length;x+=1){var _=T.charCodeAt(x);z.push(_&255)}return z}},a.stringToBytes=a.stringToBytesFuncs.default,a.createStringToBytes=function(T,z){var x=(function(){for(var $=y(T),H=function(){var he=$.read();if(he==-1)throw"eof";return he},w=0,b={};;){var I=$.read();if(I==-1)break;var D=H(),S=H(),Z=H(),J=String.fromCharCode(I<<8|D),le=S<<8|Z;b[J]=le,w+=1}if(w!=z)throw w+" != "+z;return b})(),_=63;return function($){for(var H=[],w=0;w<$.length;w+=1){var b=$.charCodeAt(w);if(b<128)H.push(b);else{var I=x[$.charAt(w)];typeof I=="number"?(I&255)==I?H.push(I):(H.push(I>>>8),H.push(I&255)):H.push(_)}}return H}};var i={MODE_NUMBER:1,MODE_ALPHA_NUM:2,MODE_8BIT_BYTE:4,MODE_KANJI:8},e={L:1,M:0,Q:3,H:2},t={PATTERN000:0,PATTERN001:1,PATTERN010:2,PATTERN011:3,PATTERN100:4,PATTERN101:5,PATTERN110:6,PATTERN111:7},r=(function(){var T=[[],[6,18],[6,22],[6,26],[6,30],[6,34],[6,22,38],[6,24,42],[6,26,46],[6,28,50],[6,30,54],[6,32,58],[6,34,62],[6,26,46,66],[6,26,48,70],[6,26,50,74],[6,30,54,78],[6,30,56,82],[6,30,58,86],[6,34,62,90],[6,28,50,72,94],[6,26,50,74,98],[6,30,54,78,102],[6,28,54,80,106],[6,32,58,84,110],[6,30,58,86,114],[6,34,62,90,118],[6,26,50,74,98,122],[6,30,54,78,102,126],[6,26,52,78,104,130],[6,30,56,82,108,134],[6,34,60,86,112,138],[6,30,58,86,114,142],[6,34,62,90,118,146],[6,30,54,78,102,126,150],[6,24,50,76,102,128,154],[6,28,54,80,106,132,158],[6,32,58,84,110,136,162],[6,26,54,82,110,138,166],[6,30,58,86,114,142,170]],z=1335,x=7973,_=21522,$={},H=function(w){for(var b=0;w!=0;)b+=1,w>>>=1;return b};return $.getBCHTypeInfo=function(w){for(var b=w<<10;H(b)-H(z)>=0;)b^=z<<H(b)-H(z);return(w<<10|b)^_},$.getBCHTypeNumber=function(w){for(var b=w<<12;H(b)-H(x)>=0;)b^=x<<H(b)-H(x);return w<<12|b},$.getPatternPosition=function(w){return T[w-1]},$.getMaskFunction=function(w){switch(w){case t.PATTERN000:return function(b,I){return(b+I)%2==0};case t.PATTERN001:return function(b,I){return b%2==0};case t.PATTERN010:return function(b,I){return I%3==0};case t.PATTERN011:return function(b,I){return(b+I)%3==0};case t.PATTERN100:return function(b,I){return(Math.floor(b/2)+Math.floor(I/3))%2==0};case t.PATTERN101:return function(b,I){return b*I%2+b*I%3==0};case t.PATTERN110:return function(b,I){return(b*I%2+b*I%3)%2==0};case t.PATTERN111:return function(b,I){return(b*I%3+(b+I)%2)%2==0};default:throw"bad maskPattern:"+w}},$.getErrorCorrectPolynomial=function(w){for(var b=s([1],0),I=0;I<w;I+=1)b=b.multiply(s([1,n.gexp(I)],0));return b},$.getLengthInBits=function(w,b){if(1<=b&&b<10)switch(w){case i.MODE_NUMBER:return 10;case i.MODE_ALPHA_NUM:return 9;case i.MODE_8BIT_BYTE:return 8;case i.MODE_KANJI:return 8;default:throw"mode:"+w}else if(b<27)switch(w){case i.MODE_NUMBER:return 12;case i.MODE_ALPHA_NUM:return 11;case i.MODE_8BIT_BYTE:return 16;case i.MODE_KANJI:return 10;default:throw"mode:"+w}else if(b<41)switch(w){case i.MODE_NUMBER:return 14;case i.MODE_ALPHA_NUM:return 13;case i.MODE_8BIT_BYTE:return 16;case i.MODE_KANJI:return 12;default:throw"mode:"+w}else throw"type:"+b},$.getLostPoint=function(w){for(var b=w.getModuleCount(),I=0,D=0;D<b;D+=1)for(var S=0;S<b;S+=1){for(var Z=0,J=w.isDark(D,S),le=-1;le<=1;le+=1)if(!(D+le<0||b<=D+le))for(var he=-1;he<=1;he+=1)S+he<0||b<=S+he||le==0&&he==0||J==w.isDark(D+le,S+he)&&(Z+=1);Z>5&&(I+=3+Z-5)}for(var D=0;D<b-1;D+=1)for(var S=0;S<b-1;S+=1){var ye=0;w.isDark(D,S)&&(ye+=1),w.isDark(D+1,S)&&(ye+=1),w.isDark(D,S+1)&&(ye+=1),w.isDark(D+1,S+1)&&(ye+=1),(ye==0||ye==4)&&(I+=3)}for(var D=0;D<b;D+=1)for(var S=0;S<b-6;S+=1)w.isDark(D,S)&&!w.isDark(D,S+1)&&w.isDark(D,S+2)&&w.isDark(D,S+3)&&w.isDark(D,S+4)&&!w.isDark(D,S+5)&&w.isDark(D,S+6)&&(I+=40);for(var S=0;S<b;S+=1)for(var D=0;D<b-6;D+=1)w.isDark(D,S)&&!w.isDark(D+1,S)&&w.isDark(D+2,S)&&w.isDark(D+3,S)&&w.isDark(D+4,S)&&!w.isDark(D+5,S)&&w.isDark(D+6,S)&&(I+=40);for(var _e=0,S=0;S<b;S+=1)for(var D=0;D<b;D+=1)w.isDark(D,S)&&(_e+=1);var Fe=Math.abs(100*_e/b/b-50)/5;return I+=Fe*10,I},$})(),n=(function(){for(var T=new Array(256),z=new Array(256),x=0;x<8;x+=1)T[x]=1<<x;for(var x=8;x<256;x+=1)T[x]=T[x-4]^T[x-5]^T[x-6]^T[x-8];for(var x=0;x<255;x+=1)z[T[x]]=x;var _={};return _.glog=function($){if($<1)throw"glog("+$+")";return z[$]},_.gexp=function($){for(;$<0;)$+=255;for(;$>=256;)$-=255;return T[$]},_})();function s(T,z){if(typeof T.length>"u")throw T.length+"/"+z;var x=(function(){for(var $=0;$<T.length&&T[$]==0;)$+=1;for(var H=new Array(T.length-$+z),w=0;w<T.length-$;w+=1)H[w]=T[w+$];return H})(),_={};return _.getAt=function($){return x[$]},_.getLength=function(){return x.length},_.multiply=function($){for(var H=new Array(_.getLength()+$.getLength()-1),w=0;w<_.getLength();w+=1)for(var b=0;b<$.getLength();b+=1)H[w+b]^=n.gexp(n.glog(_.getAt(w))+n.glog($.getAt(b)));return s(H,0)},_.mod=function($){if(_.getLength()-$.getLength()<0)return _;for(var H=n.glog(_.getAt(0))-n.glog($.getAt(0)),w=new Array(_.getLength()),b=0;b<_.getLength();b+=1)w[b]=_.getAt(b);for(var b=0;b<$.getLength();b+=1)w[b]^=n.gexp(n.glog($.getAt(b))+H);return s(w,0).mod($)},_}var o=(function(){var T=[[1,26,19],[1,26,16],[1,26,13],[1,26,9],[1,44,34],[1,44,28],[1,44,22],[1,44,16],[1,70,55],[1,70,44],[2,35,17],[2,35,13],[1,100,80],[2,50,32],[2,50,24],[4,25,9],[1,134,108],[2,67,43],[2,33,15,2,34,16],[2,33,11,2,34,12],[2,86,68],[4,43,27],[4,43,19],[4,43,15],[2,98,78],[4,49,31],[2,32,14,4,33,15],[4,39,13,1,40,14],[2,121,97],[2,60,38,2,61,39],[4,40,18,2,41,19],[4,40,14,2,41,15],[2,146,116],[3,58,36,2,59,37],[4,36,16,4,37,17],[4,36,12,4,37,13],[2,86,68,2,87,69],[4,69,43,1,70,44],[6,43,19,2,44,20],[6,43,15,2,44,16],[4,101,81],[1,80,50,4,81,51],[4,50,22,4,51,23],[3,36,12,8,37,13],[2,116,92,2,117,93],[6,58,36,2,59,37],[4,46,20,6,47,21],[7,42,14,4,43,15],[4,133,107],[8,59,37,1,60,38],[8,44,20,4,45,21],[12,33,11,4,34,12],[3,145,115,1,146,116],[4,64,40,5,65,41],[11,36,16,5,37,17],[11,36,12,5,37,13],[5,109,87,1,110,88],[5,65,41,5,66,42],[5,54,24,7,55,25],[11,36,12,7,37,13],[5,122,98,1,123,99],[7,73,45,3,74,46],[15,43,19,2,44,20],[3,45,15,13,46,16],[1,135,107,5,136,108],[10,74,46,1,75,47],[1,50,22,15,51,23],[2,42,14,17,43,15],[5,150,120,1,151,121],[9,69,43,4,70,44],[17,50,22,1,51,23],[2,42,14,19,43,15],[3,141,113,4,142,114],[3,70,44,11,71,45],[17,47,21,4,48,22],[9,39,13,16,40,14],[3,135,107,5,136,108],[3,67,41,13,68,42],[15,54,24,5,55,25],[15,43,15,10,44,16],[4,144,116,4,145,117],[17,68,42],[17,50,22,6,51,23],[19,46,16,6,47,17],[2,139,111,7,140,112],[17,74,46],[7,54,24,16,55,25],[34,37,13],[4,151,121,5,152,122],[4,75,47,14,76,48],[11,54,24,14,55,25],[16,45,15,14,46,16],[6,147,117,4,148,118],[6,73,45,14,74,46],[11,54,24,16,55,25],[30,46,16,2,47,17],[8,132,106,4,133,107],[8,75,47,13,76,48],[7,54,24,22,55,25],[22,45,15,13,46,16],[10,142,114,2,143,115],[19,74,46,4,75,47],[28,50,22,6,51,23],[33,46,16,4,47,17],[8,152,122,4,153,123],[22,73,45,3,74,46],[8,53,23,26,54,24],[12,45,15,28,46,16],[3,147,117,10,148,118],[3,73,45,23,74,46],[4,54,24,31,55,25],[11,45,15,31,46,16],[7,146,116,7,147,117],[21,73,45,7,74,46],[1,53,23,37,54,24],[19,45,15,26,46,16],[5,145,115,10,146,116],[19,75,47,10,76,48],[15,54,24,25,55,25],[23,45,15,25,46,16],[13,145,115,3,146,116],[2,74,46,29,75,47],[42,54,24,1,55,25],[23,45,15,28,46,16],[17,145,115],[10,74,46,23,75,47],[10,54,24,35,55,25],[19,45,15,35,46,16],[17,145,115,1,146,116],[14,74,46,21,75,47],[29,54,24,19,55,25],[11,45,15,46,46,16],[13,145,115,6,146,116],[14,74,46,23,75,47],[44,54,24,7,55,25],[59,46,16,1,47,17],[12,151,121,7,152,122],[12,75,47,26,76,48],[39,54,24,14,55,25],[22,45,15,41,46,16],[6,151,121,14,152,122],[6,75,47,34,76,48],[46,54,24,10,55,25],[2,45,15,64,46,16],[17,152,122,4,153,123],[29,74,46,14,75,47],[49,54,24,10,55,25],[24,45,15,46,46,16],[4,152,122,18,153,123],[13,74,46,32,75,47],[48,54,24,14,55,25],[42,45,15,32,46,16],[20,147,117,4,148,118],[40,75,47,7,76,48],[43,54,24,22,55,25],[10,45,15,67,46,16],[19,148,118,6,149,119],[18,75,47,31,76,48],[34,54,24,34,55,25],[20,45,15,61,46,16]],z=function($,H){var w={};return w.totalCount=$,w.dataCount=H,w},x={},_=function($,H){switch(H){case e.L:return T[($-1)*4+0];case e.M:return T[($-1)*4+1];case e.Q:return T[($-1)*4+2];case e.H:return T[($-1)*4+3];default:return}};return x.getRSBlocks=function($,H){var w=_($,H);if(typeof w>"u")throw"bad rs block @ typeNumber:"+$+"/errorCorrectionLevel:"+H;for(var b=w.length/3,I=[],D=0;D<b;D+=1)for(var S=w[D*3+0],Z=w[D*3+1],J=w[D*3+2],le=0;le<S;le+=1)I.push(z(Z,J));return I},x})(),l=function(){var T=[],z=0,x={};return x.getBuffer=function(){return T},x.getAt=function(_){var $=Math.floor(_/8);return(T[$]>>>7-_%8&1)==1},x.put=function(_,$){for(var H=0;H<$;H+=1)x.putBit((_>>>$-H-1&1)==1)},x.getLengthInBits=function(){return z},x.putBit=function(_){var $=Math.floor(z/8);T.length<=$&&T.push(0),_&&(T[$]|=128>>>z%8),z+=1},x},d=function(T){var z=i.MODE_NUMBER,x=T,_={};_.getMode=function(){return z},_.getLength=function(w){return x.length},_.write=function(w){for(var b=x,I=0;I+2<b.length;)w.put($(b.substring(I,I+3)),10),I+=3;I<b.length&&(b.length-I==1?w.put($(b.substring(I,I+1)),4):b.length-I==2&&w.put($(b.substring(I,I+2)),7))};var $=function(w){for(var b=0,I=0;I<w.length;I+=1)b=b*10+H(w.charAt(I));return b},H=function(w){if("0"<=w&&w<="9")return w.charCodeAt(0)-48;throw"illegal char :"+w};return _},f=function(T){var z=i.MODE_ALPHA_NUM,x=T,_={};_.getMode=function(){return z},_.getLength=function(H){return x.length},_.write=function(H){for(var w=x,b=0;b+1<w.length;)H.put($(w.charAt(b))*45+$(w.charAt(b+1)),11),b+=2;b<w.length&&H.put($(w.charAt(b)),6)};var $=function(H){if("0"<=H&&H<="9")return H.charCodeAt(0)-48;if("A"<=H&&H<="Z")return H.charCodeAt(0)-65+10;switch(H){case" ":return 36;case"$":return 37;case"%":return 38;case"*":return 39;case"+":return 40;case"-":return 41;case".":return 42;case"/":return 43;case":":return 44;default:throw"illegal char :"+H}};return _},h=function(T){var z=i.MODE_8BIT_BYTE,x=T,_=a.stringToBytes(T),$={};return $.getMode=function(){return z},$.getLength=function(H){return _.length},$.write=function(H){for(var w=0;w<_.length;w+=1)H.put(_[w],8)},$},m=function(T){var z=i.MODE_KANJI,x=T,_=a.stringToBytesFuncs.SJIS;if(!_)throw"sjis not supported.";(function(w,b){var I=_(w);if(I.length!=2||(I[0]<<8|I[1])!=b)throw"sjis not supported."})("\u53CB",38726);var $=_(T),H={};return H.getMode=function(){return z},H.getLength=function(w){return~~($.length/2)},H.write=function(w){for(var b=$,I=0;I+1<b.length;){var D=(255&b[I])<<8|255&b[I+1];if(33088<=D&&D<=40956)D-=33088;else if(57408<=D&&D<=60351)D-=49472;else throw"illegal char at "+(I+1)+"/"+D;D=(D>>>8&255)*192+(D&255),w.put(D,13),I+=2}if(I<b.length)throw"illegal char at "+(I+1)},H},g=function(){var T=[],z={};return z.writeByte=function(x){T.push(x&255)},z.writeShort=function(x){z.writeByte(x),z.writeByte(x>>>8)},z.writeBytes=function(x,_,$){_=_||0,$=$||x.length;for(var H=0;H<$;H+=1)z.writeByte(x[H+_])},z.writeString=function(x){for(var _=0;_<x.length;_+=1)z.writeByte(x.charCodeAt(_))},z.toByteArray=function(){return T},z.toString=function(){var x="";x+="[";for(var _=0;_<T.length;_+=1)_>0&&(x+=","),x+=T[_];return x+="]",x},z},v=function(){var T=0,z=0,x=0,_="",$={},H=function(b){_+=String.fromCharCode(w(b&63))},w=function(b){if(!(b<0)){if(b<26)return 65+b;if(b<52)return 97+(b-26);if(b<62)return 48+(b-52);if(b==62)return 43;if(b==63)return 47}throw"n:"+b};return $.writeByte=function(b){for(T=T<<8|b&255,z+=8,x+=1;z>=6;)H(T>>>z-6),z-=6},$.flush=function(){if(z>0&&(H(T<<6-z),T=0,z=0),x%3!=0)for(var b=3-x%3,I=0;I<b;I+=1)_+="="},$.toString=function(){return _},$},y=function(T){var z=T,x=0,_=0,$=0,H={};H.read=function(){for(;$<8;){if(x>=z.length){if($==0)return-1;throw"unexpected end of file./"+$}var b=z.charAt(x);if(x+=1,b=="=")return $=0,-1;if(b.match(/^\s$/))continue;_=_<<6|w(b.charCodeAt(0)),$+=6}var I=_>>>$-8&255;return $-=8,I};var w=function(b){if(65<=b&&b<=90)return b-65;if(97<=b&&b<=122)return b-97+26;if(48<=b&&b<=57)return b-48+52;if(b==43)return 62;if(b==47)return 63;throw"c:"+b};return H},k=function(T,z){var x=T,_=z,$=new Array(T*z),H={};H.setPixel=function(D,S,Z){$[S*x+D]=Z},H.write=function(D){D.writeString("GIF87a"),D.writeShort(x),D.writeShort(_),D.writeByte(128),D.writeByte(0),D.writeByte(0),D.writeByte(0),D.writeByte(0),D.writeByte(0),D.writeByte(255),D.writeByte(255),D.writeByte(255),D.writeString(","),D.writeShort(0),D.writeShort(0),D.writeShort(x),D.writeShort(_),D.writeByte(0);var S=2,Z=b(S);D.writeByte(S);for(var J=0;Z.length-J>255;)D.writeByte(255),D.writeBytes(Z,J,255),J+=255;D.writeByte(Z.length-J),D.writeBytes(Z,J,Z.length-J),D.writeByte(0),D.writeString(";")};var w=function(D){var S=D,Z=0,J=0,le={};return le.write=function(he,ye){if(he>>>ye)throw"length over";for(;Z+ye>=8;)S.writeByte(255&(he<<Z|J)),ye-=8-Z,he>>>=8-Z,J=0,Z=0;J=he<<Z|J,Z=Z+ye},le.flush=function(){Z>0&&S.writeByte(J)},le},b=function(D){for(var S=1<<D,Z=(1<<D)+1,J=D+1,le=I(),he=0;he<S;he+=1)le.add(String.fromCharCode(he));le.add(String.fromCharCode(S)),le.add(String.fromCharCode(Z));var ye=g(),_e=w(ye);_e.write(S,J);var Fe=0,Be=String.fromCharCode($[Fe]);for(Fe+=1;Fe<$.length;){var bt=String.fromCharCode($[Fe]);Fe+=1,le.contains(Be+bt)?Be=Be+bt:(_e.write(le.indexOf(Be),J),le.size()<4095&&(le.size()==1<<J&&(J+=1),le.add(Be+bt)),Be=bt)}return _e.write(le.indexOf(Be),J),_e.write(Z,J),_e.flush(),ye.toByteArray()},I=function(){var D={},S=0,Z={};return Z.add=function(J){if(Z.contains(J))throw"dup key:"+J;D[J]=S,S+=1},Z.size=function(){return S},Z.indexOf=function(J){return D[J]},Z.contains=function(J){return typeof D[J]<"u"},Z};return H},C=function(T,z,x){for(var _=k(T,z),$=0;$<z;$+=1)for(var H=0;H<T;H+=1)_.setPixel(H,$,x(H,$));var w=g();_.write(w);for(var b=v(),I=w.toByteArray(),D=0;D<I.length;D+=1)b.writeByte(I[D]);return b.flush(),"data:image/gif;base64,"+b};return a})();(function(){Vn.stringToBytesFuncs["UTF-8"]=function(a){function i(e){for(var t=[],r=0;r<e.length;r++){var n=e.charCodeAt(r);n<128?t.push(n):n<2048?t.push(192|n>>6,128|n&63):n<55296||n>=57344?t.push(224|n>>12,128|n>>6&63,128|n&63):(r++,n=65536+((n&1023)<<10|e.charCodeAt(r)&1023),t.push(240|n>>18,128|n>>12&63,128|n>>6&63,128|n&63))}return t}return i(a)}})();(function(a){typeof define=="function"&&define.amd?define([],a):typeof Gn=="object"&&(Kn.exports=a())})(function(){return Vn})});var rn=[{id:"fraunces",name:"Fraunces",kind:"serif",pkg:"@fontsource-variable/fraunces",file:"fraunces-latin-full-normal.woff2",weight:"100 900"},{id:"newsreader",name:"Newsreader",kind:"serif",pkg:"@fontsource-variable/newsreader",file:"newsreader-latin-opsz-normal.woff2",weight:"200 800"},{id:"instrument",name:"Instrument Serif",kind:"serif",pkg:"@fontsource/instrument-serif",file:"instrument-serif-latin-400-normal.woff2",weight:"400"},{id:"playfair",name:"Playfair Display",kind:"serif",pkg:"@fontsource-variable/playfair-display",file:"playfair-display-latin-wght-normal.woff2",weight:"400 900"},{id:"cormorant",name:"Cormorant Garamond",kind:"serif",pkg:"@fontsource-variable/cormorant-garamond",file:"cormorant-garamond-latin-wght-normal.woff2",weight:"300 700"},{id:"inter",name:"Inter",kind:"sans",pkg:"@fontsource-variable/inter",file:"inter-latin-opsz-normal.woff2",weight:"100 900"},{id:"geist",name:"Geist",kind:"sans",pkg:"@fontsource-variable/geist",file:"geist-latin-wght-normal.woff2",weight:"100 900"},{id:"manrope",name:"Manrope",kind:"sans",pkg:"@fontsource-variable/manrope",file:"manrope-latin-wght-normal.woff2",weight:"200 800"},{id:"outfit",name:"Outfit",kind:"sans",pkg:"@fontsource-variable/outfit",file:"outfit-latin-wght-normal.woff2",weight:"100 900"},{id:"jakarta",name:"Plus Jakarta Sans",kind:"sans",pkg:"@fontsource-variable/plus-jakarta-sans",file:"plus-jakarta-sans-latin-wght-normal.woff2",weight:"200 800"},{id:"space-grotesk",name:"Space Grotesk",kind:"sans",pkg:"@fontsource-variable/space-grotesk",file:"space-grotesk-latin-wght-normal.woff2",weight:"300 700"},{id:"nunito",name:"Nunito (rund)",kind:"sans",pkg:"@fontsource-variable/nunito",file:"nunito-latin-wght-normal.woff2",weight:"200 1000"},{id:"doto",name:"Doto (LED-Punkte)",kind:"sans",pkg:"@fontsource-variable/doto",file:"doto-latin-full-normal.woff2",weight:"100 900"}];var nn=rn,Do={serif:'Georgia, "Times New Roman", serif',sans:'system-ui, -apple-system, "Segoe UI", sans-serif'},Ya=a=>`Ambiframe ${a.name.replace(/ \(.*\)$/,"")}`,G=a=>{let i=nn.find(e=>e.id===a);return i?`"${Ya(i)}", ${Do[i.kind]}`:""},Xa=a=>`${a} Ziffern`,No="U+0030-0039, U+002B-002E, U+003A, U+00B0, U+0025, U+2212",Ld=()=>{if(document.getElementById("ambiframe-fonts"))return;let a=document.createElement("style");a.id="ambiframe-fonts",a.textContent=nn.map(i=>{let e=new URL(`./fonts/${i.file}`,import.meta.url).href,t=i.weight.includes(" ")?"woff2-variations":"woff2",r=(n,s="")=>`@font-face { font-family: "${n}"; font-style: normal; font-display: swap; font-weight: ${i.weight}; src: url("${e}") format("${t}");${s} }`;return r(Ya(i))+`
`+r(Xa(Ya(i)),` unicode-range: ${No};`)}).join(`
`),document.head.appendChild(a)};var Po=["de","en","nl","fr"],wi={},Lo={en:()=>import("./i18n-en-THMCDK6D.js").then(a=>a.EN),nl:()=>import("./i18n-nl-VLFJKWVR.js").then(a=>a.NL),fr:()=>import("./i18n-fr-ZJWGY2DP.js").then(a=>a.FR)},sn={},ln="ambiframe.lang",Ho={de:"de-DE",en:"en-GB",nl:"nl-NL",fr:"fr-FR"},He="de",yt=()=>He,on=a=>!!a&&Po.includes(a),Qa=(a,i)=>{if(on(a))return a;let e=(i||(typeof navigator<"u"?navigator.language:"")||"de").toLowerCase().split("-")[0];return on(e)?e:"en"},cn=a=>a==="de"||wi[a]?Promise.resolve():sn[a]??=Lo[a]().then(i=>{wi[a]=i,He===a&&typeof document<"u"&&dn(document)},()=>{delete sn[a]}),dn=a=>{for(let i of a.querySelectorAll("*"))i.requestUpdate?.(),i.shadowRoot&&dn(i.shadowRoot)},Id=()=>{let a;try{a=localStorage.getItem(ln)??void 0}catch{}return He=Qa(a),cn(He)},pn=a=>{if(a!==He){He=a;try{localStorage.setItem(ln,a)}catch{}}return cn(a)},ee=()=>Ho[He],Io=typeof navigator<"u"&&/Mac|iPhone|iPad/i.test(navigator.platform||navigator.userAgent),Ro={de:["Strg","Umschalt"],en:["Ctrl","Shift"],nl:["Ctrl","Shift"],fr:["Ctrl","Maj"]},Oo=(a,i=Io,e=He)=>{if(i||!/[⌘⇧]/.test(a))return a;let[t,r]=Ro[e];return a.replace(/⇧⌘(\w)/g,`${t}+${r}+$1`).replace(/⌘(\w)/g,`${t}+$1`).replace(/⌘/g,t).replace(/⇧/g,r)},p=(a,i)=>{let e=Oo(He==="de"?a:wi[He]?.[a]??wi.en?.[a]??a);return i?e.replace(/\{(\w+)\}/g,(t,r)=>String(i[r]??"")):e};var ki=globalThis,$i=ki.ShadowRoot&&(ki.ShadyCSS===void 0||ki.ShadyCSS.nativeShadow)&&"adoptedStyleSheets"in Document.prototype&&"replace"in CSSStyleSheet.prototype,Ja=Symbol(),hn=new WeakMap,Rt=class{constructor(i,e,t){if(this._$cssResult$=!0,t!==Ja)throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");this.cssText=i,this.t=e}get styleSheet(){let i=this.o,e=this.t;if($i&&i===void 0){let t=e!==void 0&&e.length===1;t&&(i=hn.get(e)),i===void 0&&((this.o=i=new CSSStyleSheet).replaceSync(this.cssText),t&&hn.set(e,i))}return i}toString(){return this.cssText}},Ot=a=>new Rt(typeof a=="string"?a:a+"",void 0,Ja),L=(a,...i)=>{let e=a.length===1?a[0]:i.reduce((t,r,n)=>t+(s=>{if(s._$cssResult$===!0)return s.cssText;if(typeof s=="number")return s;throw Error("Value passed to 'css' function must be a 'css' function result: "+s+". Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.")})(r)+a[n+1],a[0]);return new Rt(e,a,Ja)},fn=(a,i)=>{if($i)a.adoptedStyleSheets=i.map(e=>e instanceof CSSStyleSheet?e:e.styleSheet);else for(let e of i){let t=document.createElement("style"),r=ki.litNonce;r!==void 0&&t.setAttribute("nonce",r),t.textContent=e.cssText,a.appendChild(t)}},er=$i?a=>a:a=>a instanceof CSSStyleSheet?(i=>{let e="";for(let t of i.cssRules)e+=t.cssText;return Ot(e)})(a):a;var{is:Fo,defineProperty:Bo,getOwnPropertyDescriptor:Wo,getOwnPropertyNames:qo,getOwnPropertySymbols:Uo,getPrototypeOf:jo}=Object,Ti=globalThis,un=Ti.trustedTypes,Vo=un?un.emptyScript:"",Go=Ti.reactiveElementPolyfillSupport,Ft=(a,i)=>a,tr={toAttribute(a,i){switch(i){case Boolean:a=a?Vo:null;break;case Object:case Array:a=a==null?a:JSON.stringify(a)}return a},fromAttribute(a,i){let e=a;switch(i){case Boolean:e=a!==null;break;case Number:e=a===null?null:Number(a);break;case Object:case Array:try{e=JSON.parse(a)}catch{e=null}}return e}},gn=(a,i)=>!Fo(a,i),mn={attribute:!0,type:String,converter:tr,reflect:!1,useDefault:!1,hasChanged:gn};Symbol.metadata??=Symbol("metadata"),Ti.litPropertyMetadata??=new WeakMap;var We=class extends HTMLElement{static addInitializer(i){this._$Ei(),(this.l??=[]).push(i)}static get observedAttributes(){return this.finalize(),this._$Eh&&[...this._$Eh.keys()]}static createProperty(i,e=mn){if(e.state&&(e.attribute=!1),this._$Ei(),this.prototype.hasOwnProperty(i)&&((e=Object.create(e)).wrapped=!0),this.elementProperties.set(i,e),!e.noAccessor){let t=Symbol(),r=this.getPropertyDescriptor(i,t,e);r!==void 0&&Bo(this.prototype,i,r)}}static getPropertyDescriptor(i,e,t){let{get:r,set:n}=Wo(this.prototype,i)??{get(){return this[e]},set(s){this[e]=s}};return{get:r,set(s){let o=r?.call(this);n?.call(this,s),this.requestUpdate(i,o,t)},configurable:!0,enumerable:!0}}static getPropertyOptions(i){return this.elementProperties.get(i)??mn}static _$Ei(){if(this.hasOwnProperty(Ft("elementProperties")))return;let i=jo(this);i.finalize(),i.l!==void 0&&(this.l=[...i.l]),this.elementProperties=new Map(i.elementProperties)}static finalize(){if(this.hasOwnProperty(Ft("finalized")))return;if(this.finalized=!0,this._$Ei(),this.hasOwnProperty(Ft("properties"))){let e=this.properties,t=[...qo(e),...Uo(e)];for(let r of t)this.createProperty(r,e[r])}let i=this[Symbol.metadata];if(i!==null){let e=litPropertyMetadata.get(i);if(e!==void 0)for(let[t,r]of e)this.elementProperties.set(t,r)}this._$Eh=new Map;for(let[e,t]of this.elementProperties){let r=this._$Eu(e,t);r!==void 0&&this._$Eh.set(r,e)}this.elementStyles=this.finalizeStyles(this.styles)}static finalizeStyles(i){let e=[];if(Array.isArray(i)){let t=new Set(i.flat(1/0).reverse());for(let r of t)e.unshift(er(r))}else i!==void 0&&e.push(er(i));return e}static _$Eu(i,e){let t=e.attribute;return t===!1?void 0:typeof t=="string"?t:typeof i=="string"?i.toLowerCase():void 0}constructor(){super(),this._$Ep=void 0,this.isUpdatePending=!1,this.hasUpdated=!1,this._$Em=null,this._$Ev()}_$Ev(){this._$ES=new Promise(i=>this.enableUpdating=i),this._$AL=new Map,this._$E_(),this.requestUpdate(),this.constructor.l?.forEach(i=>i(this))}addController(i){(this._$EO??=new Set).add(i),this.renderRoot!==void 0&&this.isConnected&&i.hostConnected?.()}removeController(i){this._$EO?.delete(i)}_$E_(){let i=new Map,e=this.constructor.elementProperties;for(let t of e.keys())this.hasOwnProperty(t)&&(i.set(t,this[t]),delete this[t]);i.size>0&&(this._$Ep=i)}createRenderRoot(){let i=this.shadowRoot??this.attachShadow(this.constructor.shadowRootOptions);return fn(i,this.constructor.elementStyles),i}connectedCallback(){this.renderRoot??=this.createRenderRoot(),this.enableUpdating(!0),this._$EO?.forEach(i=>i.hostConnected?.())}enableUpdating(i){}disconnectedCallback(){this._$EO?.forEach(i=>i.hostDisconnected?.())}attributeChangedCallback(i,e,t){this._$AK(i,t)}_$ET(i,e){let t=this.constructor.elementProperties.get(i),r=this.constructor._$Eu(i,t);if(r!==void 0&&t.reflect===!0){let n=(t.converter?.toAttribute!==void 0?t.converter:tr).toAttribute(e,t.type);this._$Em=i,n==null?this.removeAttribute(r):this.setAttribute(r,n),this._$Em=null}}_$AK(i,e){let t=this.constructor,r=t._$Eh.get(i);if(r!==void 0&&this._$Em!==r){let n=t.getPropertyOptions(r),s=typeof n.converter=="function"?{fromAttribute:n.converter}:n.converter?.fromAttribute!==void 0?n.converter:tr;this._$Em=r;let o=s.fromAttribute(e,n.type);this[r]=o??this._$Ej?.get(r)??o,this._$Em=null}}requestUpdate(i,e,t,r=!1,n){if(i!==void 0){let s=this.constructor;if(r===!1&&(n=this[i]),t??=s.getPropertyOptions(i),!((t.hasChanged??gn)(n,e)||t.useDefault&&t.reflect&&n===this._$Ej?.get(i)&&!this.hasAttribute(s._$Eu(i,t))))return;this.C(i,e,t)}this.isUpdatePending===!1&&(this._$ES=this._$EP())}C(i,e,{useDefault:t,reflect:r,wrapped:n},s){t&&!(this._$Ej??=new Map).has(i)&&(this._$Ej.set(i,s??e??this[i]),n!==!0||s!==void 0)||(this._$AL.has(i)||(this.hasUpdated||t||(e=void 0),this._$AL.set(i,e)),r===!0&&this._$Em!==i&&(this._$Eq??=new Set).add(i))}async _$EP(){this.isUpdatePending=!0;try{await this._$ES}catch(e){Promise.reject(e)}let i=this.scheduleUpdate();return i!=null&&await i,!this.isUpdatePending}scheduleUpdate(){return this.performUpdate()}performUpdate(){if(!this.isUpdatePending)return;if(!this.hasUpdated){if(this.renderRoot??=this.createRenderRoot(),this._$Ep){for(let[r,n]of this._$Ep)this[r]=n;this._$Ep=void 0}let t=this.constructor.elementProperties;if(t.size>0)for(let[r,n]of t){let{wrapped:s}=n,o=this[r];s!==!0||this._$AL.has(r)||o===void 0||this.C(r,void 0,n,o)}}let i=!1,e=this._$AL;try{i=this.shouldUpdate(e),i?(this.willUpdate(e),this._$EO?.forEach(t=>t.hostUpdate?.()),this.update(e)):this._$EM()}catch(t){throw i=!1,this._$EM(),t}i&&this._$AE(e)}willUpdate(i){}_$AE(i){this._$EO?.forEach(e=>e.hostUpdated?.()),this.hasUpdated||(this.hasUpdated=!0,this.firstUpdated(i)),this.updated(i)}_$EM(){this._$AL=new Map,this.isUpdatePending=!1}get updateComplete(){return this.getUpdateComplete()}getUpdateComplete(){return this._$ES}shouldUpdate(i){return!0}update(i){this._$Eq&&=this._$Eq.forEach(e=>this._$ET(e,this[e])),this._$EM()}updated(i){}firstUpdated(i){}};We.elementStyles=[],We.shadowRootOptions={mode:"open"},We[Ft("elementProperties")]=new Map,We[Ft("finalized")]=new Map,Go?.({ReactiveElement:We}),(Ti.reactiveElementVersions??=[]).push("2.1.2");var ar=globalThis,bn=a=>a,Mi=ar.trustedTypes,vn=Mi?Mi.createPolicy("lit-html",{createHTML:a=>a}):void 0,rr="$lit$",qe=`lit$${Math.random().toFixed(9).slice(2)}$`,nr="?"+qe,Ko=`<${nr}>`,rt=document,Wt=()=>rt.createComment(""),qt=a=>a===null||typeof a!="object"&&typeof a!="function",sr=Array.isArray,Tn=a=>sr(a)||typeof a?.[Symbol.iterator]=="function",ir=`[ 	
\f\r]`,Bt=/<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g,yn=/-->/g,xn=/>/g,it=RegExp(`>|${ir}(?:([^\\s"'>=/]+)(${ir}*=${ir}*(?:[^ 	
\f\r"'\`<>=]|("|')|))|$)`,"g"),wn=/'/g,kn=/"/g,Mn=/^(?:script|style|textarea|title)$/i,or=a=>(i,...e)=>({_$litType$:a,strings:i,values:e}),c=or(1),te=or(2),qd=or(3),De=Symbol.for("lit-noChange"),u=Symbol.for("lit-nothing"),$n=new WeakMap,at=rt.createTreeWalker(rt,129);function _n(a,i){if(!sr(a)||!a.hasOwnProperty("raw"))throw Error("invalid template strings array");return vn!==void 0?vn.createHTML(i):i}var Sn=(a,i)=>{let e=a.length-1,t=[],r,n=i===2?"<svg>":i===3?"<math>":"",s=Bt;for(let o=0;o<e;o++){let l=a[o],d,f,h=-1,m=0;for(;m<l.length&&(s.lastIndex=m,f=s.exec(l),f!==null);)m=s.lastIndex,s===Bt?f[1]==="!--"?s=yn:f[1]!==void 0?s=xn:f[2]!==void 0?(Mn.test(f[2])&&(r=RegExp("</"+f[2],"g")),s=it):f[3]!==void 0&&(s=it):s===it?f[0]===">"?(s=r??Bt,h=-1):f[1]===void 0?h=-2:(h=s.lastIndex-f[2].length,d=f[1],s=f[3]===void 0?it:f[3]==='"'?kn:wn):s===kn||s===wn?s=it:s===yn||s===xn?s=Bt:(s=it,r=void 0);let g=s===it&&a[o+1].startsWith("/>")?" ":"";n+=s===Bt?l+Ko:h>=0?(t.push(d),l.slice(0,h)+rr+l.slice(h)+qe+g):l+qe+(h===-2?o:g)}return[_n(a,n+(a[e]||"<?>")+(i===2?"</svg>":i===3?"</math>":"")),t]},Ut=class a{constructor({strings:i,_$litType$:e},t){let r;this.parts=[];let n=0,s=0,o=i.length-1,l=this.parts,[d,f]=Sn(i,e);if(this.el=a.createElement(d,t),at.currentNode=this.el.content,e===2||e===3){let h=this.el.content.firstChild;h.replaceWith(...h.childNodes)}for(;(r=at.nextNode())!==null&&l.length<o;){if(r.nodeType===1){if(r.hasAttributes())for(let h of r.getAttributeNames())if(h.endsWith(rr)){let m=f[s++],g=r.getAttribute(h).split(qe),v=/([.?@])?(.*)/.exec(m);l.push({type:1,index:n,name:v[2],strings:g,ctor:v[1]==="."?Si:v[1]==="?"?zi:v[1]==="@"?Ei:st}),r.removeAttribute(h)}else h.startsWith(qe)&&(l.push({type:6,index:n}),r.removeAttribute(h));if(Mn.test(r.tagName)){let h=r.textContent.split(qe),m=h.length-1;if(m>0){r.textContent=Mi?Mi.emptyScript:"";for(let g=0;g<m;g++)r.append(h[g],Wt()),at.nextNode(),l.push({type:2,index:++n});r.append(h[m],Wt())}}}else if(r.nodeType===8)if(r.data===nr)l.push({type:2,index:n});else{let h=-1;for(;(h=r.data.indexOf(qe,h+1))!==-1;)l.push({type:7,index:n}),h+=qe.length-1}n++}}static createElement(i,e){let t=rt.createElement("template");return t.innerHTML=i,t}};function nt(a,i,e=a,t){if(i===De)return i;let r=t!==void 0?e._$Co?.[t]:e._$Cl,n=qt(i)?void 0:i._$litDirective$;return r?.constructor!==n&&(r?._$AO?.(!1),n===void 0?r=void 0:(r=new n(a),r._$AT(a,e,t)),t!==void 0?(e._$Co??=[])[t]=r:e._$Cl=r),r!==void 0&&(i=nt(a,r._$AS(a,i.values),r,t)),i}var _i=class{constructor(i,e){this._$AV=[],this._$AN=void 0,this._$AD=i,this._$AM=e}get parentNode(){return this._$AM.parentNode}get _$AU(){return this._$AM._$AU}u(i){let{el:{content:e},parts:t}=this._$AD,r=(i?.creationScope??rt).importNode(e,!0);at.currentNode=r;let n=at.nextNode(),s=0,o=0,l=t[0];for(;l!==void 0;){if(s===l.index){let d;l.type===2?d=new xt(n,n.nextSibling,this,i):l.type===1?d=new l.ctor(n,l.name,l.strings,this,i):l.type===6&&(d=new Ci(n,this,i)),this._$AV.push(d),l=t[++o]}s!==l?.index&&(n=at.nextNode(),s++)}return at.currentNode=rt,r}p(i){let e=0;for(let t of this._$AV)t!==void 0&&(t.strings!==void 0?(t._$AI(i,t,e),e+=t.strings.length-2):t._$AI(i[e])),e++}},xt=class a{get _$AU(){return this._$AM?._$AU??this._$Cv}constructor(i,e,t,r){this.type=2,this._$AH=u,this._$AN=void 0,this._$AA=i,this._$AB=e,this._$AM=t,this.options=r,this._$Cv=r?.isConnected??!0}get parentNode(){let i=this._$AA.parentNode,e=this._$AM;return e!==void 0&&i?.nodeType===11&&(i=e.parentNode),i}get startNode(){return this._$AA}get endNode(){return this._$AB}_$AI(i,e=this){i=nt(this,i,e),qt(i)?i===u||i==null||i===""?(this._$AH!==u&&this._$AR(),this._$AH=u):i!==this._$AH&&i!==De&&this._(i):i._$litType$!==void 0?this.$(i):i.nodeType!==void 0?this.T(i):Tn(i)?this.k(i):this._(i)}O(i){return this._$AA.parentNode.insertBefore(i,this._$AB)}T(i){this._$AH!==i&&(this._$AR(),this._$AH=this.O(i))}_(i){this._$AH!==u&&qt(this._$AH)?this._$AA.nextSibling.data=i:this.T(rt.createTextNode(i)),this._$AH=i}$(i){let{values:e,_$litType$:t}=i,r=typeof t=="number"?this._$AC(i):(t.el===void 0&&(t.el=Ut.createElement(_n(t.h,t.h[0]),this.options)),t);if(this._$AH?._$AD===r)this._$AH.p(e);else{let n=new _i(r,this),s=n.u(this.options);n.p(e),this.T(s),this._$AH=n}}_$AC(i){let e=$n.get(i.strings);return e===void 0&&$n.set(i.strings,e=new Ut(i)),e}k(i){sr(this._$AH)||(this._$AH=[],this._$AR());let e=this._$AH,t,r=0;for(let n of i)r===e.length?e.push(t=new a(this.O(Wt()),this.O(Wt()),this,this.options)):t=e[r],t._$AI(n),r++;r<e.length&&(this._$AR(t&&t._$AB.nextSibling,r),e.length=r)}_$AR(i=this._$AA.nextSibling,e){for(this._$AP?.(!1,!0,e);i!==this._$AB;){let t=bn(i).nextSibling;bn(i).remove(),i=t}}setConnected(i){this._$AM===void 0&&(this._$Cv=i,this._$AP?.(i))}},st=class{get tagName(){return this.element.tagName}get _$AU(){return this._$AM._$AU}constructor(i,e,t,r,n){this.type=1,this._$AH=u,this._$AN=void 0,this.element=i,this.name=e,this._$AM=r,this.options=n,t.length>2||t[0]!==""||t[1]!==""?(this._$AH=Array(t.length-1).fill(new String),this.strings=t):this._$AH=u}_$AI(i,e=this,t,r){let n=this.strings,s=!1;if(n===void 0)i=nt(this,i,e,0),s=!qt(i)||i!==this._$AH&&i!==De,s&&(this._$AH=i);else{let o=i,l,d;for(i=n[0],l=0;l<n.length-1;l++)d=nt(this,o[t+l],e,l),d===De&&(d=this._$AH[l]),s||=!qt(d)||d!==this._$AH[l],d===u?i=u:i!==u&&(i+=(d??"")+n[l+1]),this._$AH[l]=d}s&&!r&&this.j(i)}j(i){i===u?this.element.removeAttribute(this.name):this.element.setAttribute(this.name,i??"")}},Si=class extends st{constructor(){super(...arguments),this.type=3}j(i){this.element[this.name]=i===u?void 0:i}},zi=class extends st{constructor(){super(...arguments),this.type=4}j(i){this.element.toggleAttribute(this.name,!!i&&i!==u)}},Ei=class extends st{constructor(i,e,t,r,n){super(i,e,t,r,n),this.type=5}_$AI(i,e=this){if((i=nt(this,i,e,0)??u)===De)return;let t=this._$AH,r=i===u&&t!==u||i.capture!==t.capture||i.once!==t.once||i.passive!==t.passive,n=i!==u&&(t===u||r);r&&this.element.removeEventListener(this.name,this,t),n&&this.element.addEventListener(this.name,this,i),this._$AH=i}handleEvent(i){typeof this._$AH=="function"?this._$AH.call(this.options?.host??this.element,i):this._$AH.handleEvent(i)}},Ci=class{constructor(i,e,t){this.element=i,this.type=6,this._$AN=void 0,this._$AM=e,this.options=t}get _$AU(){return this._$AM._$AU}_$AI(i){nt(this,i)}},zn={M:rr,P:qe,A:nr,C:1,L:Sn,R:_i,D:Tn,V:nt,I:xt,H:st,N:zi,U:Ei,B:Si,F:Ci},Zo=ar.litHtmlPolyfillSupport;Zo?.(Ut,xt),(ar.litHtmlVersions??=[]).push("3.3.3");var Ai=(a,i,e)=>{let t=e?.renderBefore??i,r=t._$litPart$;if(r===void 0){let n=e?.renderBefore??null;t._$litPart$=r=new xt(i.insertBefore(Wt(),n),n,void 0,e??{})}return r._$AI(a),r};var lr=globalThis,we=class extends We{constructor(){super(...arguments),this.renderOptions={host:this},this._$Do=void 0}createRenderRoot(){let i=super.createRenderRoot();return this.renderOptions.renderBefore??=i.firstChild,i}update(i){let e=this.render();this.hasUpdated||(this.renderOptions.isConnected=this.isConnected),super.update(i),this._$Do=Ai(e,this.renderRoot,this.renderOptions)}connectedCallback(){super.connectedCallback(),this._$Do?.setConnected(!0)}disconnectedCallback(){super.disconnectedCallback(),this._$Do?.setConnected(!1)}render(){return De}};we._$litElement$=!0,we.finalized=!0,lr.litElementHydrateSupport?.({LitElement:we});var Yo=lr.litElementPolyfillSupport;Yo?.({LitElement:we});(lr.litElementVersions??=[]).push("4.2.2");var Di={ATTRIBUTE:1,CHILD:2,PROPERTY:3,BOOLEAN_ATTRIBUTE:4,EVENT:5,ELEMENT:6},Ye=a=>(...i)=>({_$litDirective$:a,values:i}),Ze=class{constructor(i){}get _$AU(){return this._$AM._$AU}_$AT(i,e,t){this._$Ct=i,this._$AM=e,this._$Ci=t}_$AS(i,e){return this.update(i,e)}update(i,e){return this.render(...e)}};var ot=class extends Ze{constructor(i){if(super(i),this.it=u,i.type!==Di.CHILD)throw Error(this.constructor.directiveName+"() can only be used in child bindings")}render(i){if(i===u||i==null)return this._t=void 0,this.it=i;if(i===De)return i;if(typeof i!="string")throw Error(this.constructor.directiveName+"() called with a non-string value");if(i===this.it)return this._t;this.it=i;let e=[i];return e.raw=e,this._t={_$litType$:this.constructor.resultType,strings:e,values:[]}}};ot.directiveName="unsafeHTML",ot.resultType=1;var np=Ye(ot);var jt=class extends ot{};jt.directiveName="unsafeSVG",jt.resultType=2;var Ni=Ye(jt);var Xo="M7.2 18.5h9.6a3.9 3.9 0 0 0 .5-7.77 5.3 5.3 0 0 0-10.2 1.37A3.2 3.2 0 0 0 7.2 18.5z",Pi="M7.2 14.8h9.6a3.9 3.9 0 0 0 .5-7.77 5.3 5.3 0 0 0-10.2 1.37A3.2 3.2 0 0 0 7.2 14.8z",En='<rect x="4" y="3" width="16" height="18" rx="2.5"/><path d="M4 7.5h16M7 5.3h.01M9.5 5.3h.01"/><circle cx="12" cy="14" r="4.2"/>',Vt={sun:'<circle cx="12" cy="12" r="4.2"/><path d="M12 2.6v2.1M12 19.3v2.1M2.6 12h2.1M19.3 12h2.1M5.4 5.4l1.5 1.5M17.1 17.1l1.5 1.5M5.4 18.6l1.5-1.5M17.1 6.9l1.5-1.5"/>',moon:'<path d="M19.5 14.6A7.8 7.8 0 0 1 9.4 4.5a7.8 7.8 0 1 0 10.1 10.1z"/>',cloud:`<path d="${Xo}"/>`,partly:'<path d="M8 3.2v1.3M3.2 8h1.3M4.6 4.6l.9.9M11.4 4.6l-.9.9M5.4 10.6A3 3 0 1 1 10.9 6.9"/><path d="M9.2 19.5h8.3a3.4 3.4 0 0 0 .4-6.78 4.6 4.6 0 0 0-8.9 1.2 2.8 2.8 0 0 0 .2 5.58z"/>',rain:`<path d="${Pi}"/><path d="M8.6 17.6l-1 2.4M12.6 17.6l-1 2.4M16.6 17.6l-1 2.4"/>`,pour:`<path d="${Pi}"/><path d="M8.2 17.4l-1.4 3.4M11.4 17.4l-1.4 3.4M14.6 17.4l-1.4 3.4M17.8 17.4l-1.4 3.4"/>`,snow:`<path d="${Pi}"/><path d="M8.5 18.2h.01M12 19.8h.01M15.5 18.2h.01M10.2 21.4h.01M13.8 21.4h.01" stroke-width="2.2"/>`,fog:'<path d="M4 8.5h16M6.5 12.5h11M4 16.5h16"/>',bolt:`<path d="${Pi}"/><path d="M12.8 15.6l-2.2 3.3h3l-2.2 3.3"/>`,wind:'<path d="M3 8.5h10.5A2.5 2.5 0 1 0 11 6M3 12.5h15a2.5 2.5 0 1 1-2.5 2.5M3 16.5h7"/>',washer:En,dryer:En+'<path d="M9.6 14.4c.8-.9 1.6-.9 2.4 0s1.6.9 2.4 0"/>',bell:'<path d="M6 16.5V11a6 6 0 0 1 12 0v5.5l1.5 1.8h-15z"/><path d="M10 20.5a2.1 2.1 0 0 0 4 0"/>',window:'<rect x="5" y="3" width="14" height="18" rx="1.5"/><path d="M12 3v18M5 12h14"/>',door:'<path d="M6 21V3.5h12V21M4 21h16"/><path d="M14.5 12.5h.01" stroke-width="2.2"/>',bulb:'<path d="M9.5 17.5h5M10.3 20.5h3.4"/><path d="M12 3a6 6 0 0 0-3.6 10.8c.7.5 1.1 1.3 1.1 2.1v.1h5v-.1c0-.8.4-1.6 1.1-2.1A6 6 0 0 0 12 3z"/>',bin:'<path d="M4.5 6.5h15M9.5 6.5V4h5v2.5M6.5 6.5l1 14h9l1-14M10 10.5v6M14 10.5v6"/>',check:'<circle cx="12" cy="12" r="9"/><path d="M8 12.3l2.7 2.7L16 9.7"/>',cam:'<path d="M3.5 7.5h3l1.8-2.5h7.4l1.8 2.5h3v12h-17z"/><circle cx="12" cy="13" r="3.6"/>',thermo:'<path d="M10 14.5V5a2 2 0 0 1 4 0v9.5a4 4 0 1 1-4 0z"/>',drop:'<path d="M12 3.5s6 6.4 6 10.5a6 6 0 0 1-12 0c0-4.1 6-10.5 6-10.5z"/>',calendar:'<rect x="3.5" y="5" width="17" height="15.5" rx="2"/><path d="M3.5 10h17M8 3v4M16 3v4"/>',plug:'<path d="M9 3v5M15 3v5M6.5 8h11v3a5.5 5.5 0 0 1-11 0zM12 16.5V21"/>',info:'<circle cx="12" cy="12" r="9"/><path d="M12 11v5.5M12 7.8h.01"/>',clock:'<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3.2 2"/>',text:'<path d="M5 6h14M12 6v12M9 18h6"/>',chart:'<path d="M4 19h16"/><path d="M5 15l4.5-5 4 3L20 6"/>',image:'<rect x="3.5" y="5" width="17" height="14" rx="2.5"/><circle cx="9" cy="10" r="1.6"/><path d="M4 17l5-4.5 4 3.5 3-2.5 4.5 3.5"/>',list:'<path d="M9 7h11M9 12h11M9 17h11"/><path d="M4.5 7h.01M4.5 12h.01M4.5 17h.01"/>',dots:'<circle cx="6" cy="12" r="1"/><circle cx="12" cy="12" r="1"/><circle cx="18" cy="12" r="1"/>',grid:'<rect x="4" y="4" width="6.5" height="6.5" rx="1.5"/><rect x="13.5" y="4" width="6.5" height="6.5" rx="1.5"/><rect x="4" y="13.5" width="6.5" height="6.5" rx="1.5"/><rect x="13.5" y="13.5" width="6.5" height="6.5" rx="1.5"/>',back:'<path d="M15 6l-6 6 6 6"/>',undo:'<path d="M9 14 4 9l5-5"/><path d="M4 9h10.5a5.5 5.5 0 0 1 0 11H11"/>',redo:'<path d="m15 14 5-5-5-5"/><path d="M20 9H9.5a5.5 5.5 0 0 0 0 11H13"/>',forward:'<path d="M9 6l6 6-6 6"/>',shutter:'<rect x="4" y="3.5" width="16" height="17" rx="1.5"/><path d="M4 7.5h16M4 11h16M4 14.5h16M4 18h16"/>',shutter_open:'<rect x="4" y="3.5" width="16" height="17" rx="1.5"/><path d="M4 7h16"/>',awning:'<path d="M3 5h18"/><path d="M4.5 5v2.5h15V5"/>',awning_out:'<path d="M3 4.5h18l-2.5 8h-13z"/><path d="M5.5 12.5q1.6 2 3.25 0q1.6 2 3.25 0q1.6 2 3.25 0q1.6 2 3.25 0"/>',pause:'<path d="M9 5.5v13M15 5.5v13"/>',play:'<path d="M8 5.5l11 6.5-11 6.5z"/>',mute:'<path d="M4.5 9.5h3.5l4.5-4v13l-4.5-4H4.5z"/><path d="M16 9.5l5 5M21 9.5l-5 5"/>',speaker:'<path d="M4.5 9.5h3.5l4.5-4v13l-4.5-4H4.5z"/><path d="M16 9a4.5 4.5 0 0 1 0 6M18.5 6.5a8 8 0 0 1 0 11"/>',reload:'<path d="M19.5 12a7.5 7.5 0 1 1-2.2-5.3"/><path d="M19.5 4.5v4h-4"/>',close:'<path d="M6 6l12 12M18 6L6 18"/>',phone:'<rect x="7" y="2.5" width="10" height="19" rx="2.2"/><path d="M11 18.5h2"/>',tablet:'<rect x="4.5" y="3" width="15" height="18" rx="2"/><path d="M11 18h2"/>',reply:'<path d="M4 5h16v11H9l-5 4z"/><path d="M8 9h8M8 12h5"/>',search:'<circle cx="10.5" cy="10.5" r="6"/><path d="m15 15 5 5"/>',share:'<circle cx="17.5" cy="5.5" r="2.5"/><circle cx="6.5" cy="12" r="2.5"/><circle cx="17.5" cy="18.5" r="2.5"/><path d="m8.7 10.7 6.6-3.9M8.7 13.3l6.6 3.9"/>',eye:'<path d="M2.5 12S6 5.5 12 5.5 21.5 12 21.5 12 18 18.5 12 18.5 2.5 12 2.5 12z"/><circle cx="12" cy="12" r="3"/>',eye_off:'<path d="M2.5 12S6 5.5 12 5.5 21.5 12 21.5 12 18 18.5 12 18.5 2.5 12 2.5 12z"/><circle cx="12" cy="12" r="3"/><path d="m4 4 16 16"/>',palette:'<path d="M12 3.5a8.5 8.5 0 1 0 0 17c1.2 0 1.8-.8 1.8-1.7 0-1.3-1.1-1.6-1.1-2.7 0-.9.7-1.6 1.6-1.6h2.2a4 4 0 0 0 4-4C20.5 6.6 16.7 3.5 12 3.5z"/><circle cx="7.5" cy="11.5" r="1"/><circle cx="9.5" cy="7.5" r="1"/><circle cx="14.5" cy="7.5" r="1"/>',carousel:'<rect x="6.5" y="5" width="11" height="14" rx="2"/><path d="M3 7v10M21 7v10"/>',pulse:'<path d="M3 12h4l2-4 3 8 2-4h7"/>',check_on:'<rect x="4" y="4" width="16" height="16" rx="3"/><path d="m8 12 3 3 5-6"/>',check_off:'<rect x="4" y="4" width="16" height="16" rx="3"/>',watch:'<rect x="7" y="6.5" width="10" height="11" rx="2.6"/><path d="M9 6.5l.6-3.5h4.8l.6 3.5M9 17.5l.6 3.5h4.8l.6-3.5"/>',battery:'<rect x="3" y="7.5" width="16" height="9" rx="2"/><path d="M21 10.5v3"/><path d="M6 10.5v3" stroke-width="2.2"/>',car:'<path d="M3.7 16.5H2.7a.7.7 0 0 1-.7-.7v-2c0-.7.4-1.2 1-1.4l2.6-.8C7.4 9.6 9.4 8.2 12 8.2h1.6c1.4 0 2.6.6 3.5 1.6l1.6 1.9 2.2.5c.9.2 1.5.9 1.5 1.8v1.8a.7.7 0 0 1-.7.7h-1.6"/><path d="M7.5 16.5h8"/><circle cx="5.6" cy="16.5" r="1.9"/><circle cx="17.4" cy="16.5" r="1.9"/><path d="M6.2 11.5h12.3"/>',robot:'<circle cx="12" cy="12" r="8.5"/><circle cx="12" cy="12" r="2.6"/><path d="M6.6 8.6a6.8 6.8 0 0 1 10.8 0"/>',person:'<circle cx="12" cy="8" r="3.6"/><path d="M5 20c.8-3.6 3.6-5.6 7-5.6s6.2 2 7 5.6"/>',home:'<path d="M4 11l8-6.5 8 6.5M6 9.5V20h12V9.5"/><path d="M10 20v-5h4v5"/>',solar:'<path d="M3.5 18l2-8h13l2 8z"/><path d="M4.6 14h14.8M9.2 10l-.9 8M14.8 10l.9 8"/><path d="M12 2.8v2.4M7.4 4.3l1.1 1.6M16.6 4.3l-1.1 1.6"/>',charge:'<path d="M13 3L6 13.5h5L10 21l7-10.5h-5z"/>',leaf:'<path d="M5 19c0-8 5-13 14-14 0 9-5 14-13 14z"/><path d="M5 19c3-4 6-6.5 9-8"/>',warning:'<path d="M12 4l9 16H3z"/><path d="M12 10v4.5M12 17.3h.01"/>',pin:'<path d="M12 21s-6.5-5.6-6.5-11a6.5 6.5 0 0 1 13 0c0 5.4-6.5 11-6.5 11z"/><circle cx="12" cy="10" r="2.4"/>',euro:'<circle cx="12" cy="12" r="8.5"/><path d="M15.5 8.6a4 4 0 1 0 0 6.8M7.5 11h6M7.5 13.2h6"/>',motion:'<path d="M12 12h.01" stroke-width="2.4"/><path d="M8.6 8.6a4.8 4.8 0 0 0 0 6.8M15.4 8.6a4.8 4.8 0 0 1 0 6.8M5.6 5.6a9 9 0 0 0 0 12.8M18.4 5.6a9 9 0 0 1 0 12.8"/>',lock:'<rect x="5" y="10.5" width="14" height="10" rx="2"/><path d="M8 10.5V8a4 4 0 0 1 8 0v2.5"/>',unlock:'<rect x="5" y="10.5" width="14" height="10" rx="2"/><path d="M8 10.5V8a4 4 0 0 1 7.7-1.5"/>',gauge:'<path d="M4.5 17a8 8 0 1 1 15 0"/><path d="M12 13l3.5-4"/>',leak:'<path d="M12 3.5s6 6.4 6 10.5a6 6 0 0 1-12 0c0-4.1 6-10.5 6-10.5z"/><path d="M9 14.5a3 3 0 0 0 3 3"/>',music:'<path d="M9 17.5V5.5l10-2v12"/><circle cx="6.5" cy="17.5" r="2.5"/><circle cx="16.5" cy="15.5" r="2.5"/><path d="M9 9.5l10-2"/>',page:'<rect x="3.5" y="4.5" width="17" height="15" rx="2"/><path d="M3.5 9h17M9 9v10.5"/>',tv:'<rect x="2.5" y="4.5" width="19" height="12.5" rx="1.8"/><path d="M8.5 20.5h7M12 17v3.5"/>',sparkle:'<path d="M12 3.5l1.9 5.1 5.1 1.9-5.1 1.9-1.9 5.1-1.9-5.1-5.1-1.9 5.1-1.9z"/><path d="M18.5 15.5l.8 2 2 .8-2 .8-.8 2-.8-2-2-.8 2-.8z"/>',cat:'<path d="M5 9.5V4l4 3h6l4-3v5.5c0 5-3.1 9.5-7 9.5s-7-4.5-7-9.5z"/><path d="M9.5 12h.01M14.5 12h.01" stroke-width="2.2"/><path d="M10.8 15c.7.5 1.7.5 2.4 0"/>',printer:'<rect x="4" y="3.5" width="16" height="17" rx="2"/><path d="M4 8h16M8 13.5h8M10 16.5h4M12 8v3.5"/>',wifi:'<path d="M3 9.5a13 13 0 0 1 18 0M6 13a8.5 8.5 0 0 1 12 0M9 16.5a4 4 0 0 1 6 0"/><path d="M12 19.5h.01" stroke-width="2.4"/>',timer:'<circle cx="12" cy="13.5" r="7.5"/><path d="M12 13.5V9.5M9.5 3h5M12 3v2.5M18.5 6.5l1.5-1.5"/>',train:'<rect x="5.5" y="3" width="13" height="14" rx="3"/><path d="M5.5 10.5h13M9 14h.01M15 14h.01M8.5 17l-2 3.5M15.5 17l2 3.5"/>',flower:'<circle cx="12" cy="9" r="2.2"/><path d="M12 6.8c0-2.4 1.2-3.8 2.4-3.8s1.6 1.6.6 3.4M14.2 9c2.4 0 3.8 1.2 3.8 2.4s-1.6 1.6-3.4.6M12 11.2c0 2.4-1.2 3.8-2.4 3.8S8 13.4 9 11.6M9.8 9C7.4 9 6 7.8 6 6.6s1.6-1.6 3.4-.6M12 11.5V21M12 17c1.5-2 3.5-2.5 5-2"/>'},ne=(a,i="")=>te`<svg class="ic ${i}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"
    stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${Ni(Vt[a??""]??Vt.info)}</svg>`,mp=(a=20)=>te`<svg class="brand-mark" viewBox="0 0 128 128" width=${a} height=${a} style="flex:none" aria-hidden="true">
    <path d="M110 61.81V80A18 18 0 0 1 92 98H36A18 18 0 0 1 18 80V48A18 18 0 0 1 36 30H78.19" fill="none"
      stroke="currentColor" stroke-width="11" stroke-linecap="round"/>
    <circle cx="104" cy="36" r="15" fill="#F4B14A"/></svg>`,cr={sunny:["sun","Sonnig"],"clear-night":["moon","Klar"],partlycloudy:["partly","Teils bew\xF6lkt"],cloudy:["cloud","Bew\xF6lkt"],rainy:["rain","Regen"],pouring:["pour","Starkregen"],snowy:["snow","Schnee"],"snowy-rainy":["snow","Schneeregen"],hail:["snow","Hagel"],fog:["fog","Nebel"],lightning:["bolt","Gewitter"],"lightning-rainy":["bolt","Gewitter"],windy:["wind","Windig"],"windy-variant":["wind","Windig"],exceptional:["bolt","Unwetter"]},Ne=a=>cr[a??""]?.[0]??"cloud",Xe=a=>cr[a??""]?p(cr[a??""][1]):a??"\u2013",wt={"mdi:view-carousel-outline":"carousel","mdi:palette-outline":"palette","mdi:bell-ring-outline":"bell","mdi:tablet":"tablet","mdi:ticker":"text","mdi:image-multiple-outline":"image","mdi:share-variant-outline":"share","mdi:eye-outline":"eye","mdi:eye-off-outline":"eye_off","mdi:magnify":"search","mdi:dots-vertical":"dots","mdi:heart-pulse":"pulse","mdi:checkbox-marked-outline":"check_on","mdi:checkbox-blank-outline":"check_off","mdi:undo-variant":"undo","mdi:washing-machine":"washer","mdi:power-plug":"plug","mdi:fan":"wind","mdi:thermostat":"thermo","mdi:tumble-dryer":"dryer","mdi:bell":"bell","mdi:timer-outline":"timer","mdi:timer-sand":"timer","mdi:train":"train","mdi:bus":"train","mdi:flower-pollen":"flower","mdi:flower":"flower","mdi:pin-outline":"pin","mdi:calendar-clock":"calendar","mdi:radar":"rain","mdi:weather-sunset":"sun","mdi:doorbell":"bell","mdi:window-open":"window","mdi:door-open":"door","mdi:lightbulb":"bulb","mdi:lightbulb-outline":"bulb","mdi:message-reply-text-outline":"reply","mdi:trash-can":"bin","mdi:thermometer":"thermo","mdi:water-percent":"drop","mdi:calendar":"calendar","mdi:cctv":"cam","mdi:car":"car","mdi:clock-outline":"clock","mdi:clock-time-four-outline":"clock","mdi:clock-digital":"clock","mdi:calendar-today":"calendar","mdi:calendar-today-outline":"calendar","mdi:format-text":"text","mdi:chart-line":"chart","mdi:chart-box-outline":"chart","mdi:podium":"chart","mdi:gauge":"gauge","mdi:image-outline":"image","mdi:weather-partly-cloudy":"partly","mdi:numeric":"text","mdi:home-thermometer-outline":"thermo","mdi:list-status":"list","mdi:format-list-bulleted":"list","mdi:format-list-checks":"list","mdi:dots-horizontal":"dots","mdi:dots-grid":"grid","mdi:battery-heart-variant":"battery","mdi:window-shutter":"shutter","mdi:creation-outline":"page","mdi:qrcode":"wifi","mdi:newspaper-variant-outline":"page","mdi:book-open-page-variant-outline":"page","mdi:map-marker-radius":"pin","mdi:car-clock":"car","mdi:doorbell-video":"bell","mdi:card-outline":"page","mdi:car-electric":"car","mdi:robot-vacuum":"robot","mdi:account":"person","mdi:home":"home","mdi:solar-power":"solar","mdi:solar-panel":"solar","mdi:lightning-bolt":"charge","mdi:flash":"charge","mdi:leaf":"leaf","mdi:alert":"warning","mdi:map-marker":"pin","mdi:currency-eur":"euro","mdi:motion-sensor":"motion","mdi:lock":"lock","mdi:lock-open":"unlock","mdi:water-alert":"leak","mdi:weather-sunny":"sun","mdi:weather-rainy":"rain","mdi:air-filter":"leaf","mdi:brightness-5":"sun","mdi:music":"music","mdi:cat":"cat","mdi:printer-3d":"printer","mdi:wifi":"wifi","mdi:music-note":"music","mdi:speaker":"music"},U=(a,i="")=>a?Vt[a]?ne(a,i):wt[a]?ne(wt[a],i):a.includes(":")&&customElements.get("ha-icon")?c`<ha-icon class="ic ${i}" icon=${a} style="--mdc-icon-size:1em;width:1em;height:1em;display:inline-flex"></ha-icon>`:ne(void 0,i):ne(void 0,i),Cn={bio:"#7a5532",braun:"#7a5532",gelb:"#f0c419",wertstoff:"#f0c419",verpackung:"#f0c419",papier:"#2f6fb8",blau:"#2f6fb8",glas:"#3f8f4e",gr\u00FCn:"#3f8f4e",rest:"#4a4e54",grau:"#4a4e54",schwarz:"#2e3135"},Qo=(a="",i)=>i??Cn[Object.keys(Cn).find(e=>a.toLowerCase().includes(e))??"rest"],Qe=(a="",i)=>{let e=Qo(a,i);return/sack|beutel/i.test(a)?te`<svg class="binic" viewBox="0 0 24 24" aria-hidden="true">
      <path d="M8.4 8.2C5.6 10.6 4.6 15.4 5.6 19.2c.5 1.8 2.6 2.6 6.4 2.6s5.9-.8 6.4-2.6c1-3.8 0-8.6-2.8-11z" fill=${e} fill-opacity=".9"/>
      <path d="M8.4 8.2C5.6 10.6 4.6 15.4 5.6 19.2c.5 1.8 2.6 2.6 6.4 2.6s5.9-.8 6.4-2.6c1-3.8 0-8.6-2.8-11z" fill="none" stroke="#000" stroke-opacity=".28" stroke-width=".8"/>
      <path d="M9.2 12.5c.6 2.6.4 5.2-.4 7.5M14.4 11.8c-.3 2.8.1 5.6 1 8" fill="none" stroke="#000" stroke-opacity=".16" stroke-width=".8" stroke-linecap="round"/>
      <path d="M7.6 10.8c-.9 1.6-1.2 3.6-1 5.4" fill="none" stroke="#fff" stroke-opacity=".45" stroke-width="1" stroke-linecap="round"/>
      <path d="M8.4 8.2h7.2L13 6.6h-2z" fill=${e}/>
      <path d="M8.4 8.2h7.2" stroke="#000" stroke-opacity=".3" stroke-width=".8"/>
      <path d="M12 6.6 9.4 3.4M12 6.6l2.8-3" fill="none" stroke=${e} stroke-width="1.6" stroke-linecap="round"/>
      <circle cx="12" cy="6.4" r="1.1" fill=${e}/><circle cx="12" cy="6.4" r="1.1" fill="#000" fill-opacity=".25"/>
    </svg>`:te`<svg class="binic" viewBox="0 0 24 24" aria-hidden="true">
    <rect x="6" y="2.2" width="12" height="1.6" rx=".8" fill="#2a2c30"/>
    <path d="M5.4 6.6h13.2l-1.3 13.2a1.2 1.2 0 0 1-1.2 1.1H7.9a1.2 1.2 0 0 1-1.2-1.1z" fill=${e}/>
    <path d="M6.2 6.6h2.2l.9 14.3H7.9a1.2 1.2 0 0 1-1.2-1.1z" fill="#fff" fill-opacity=".18"/>
    <path d="M10 9.4v8.6M14 9.4v8.6" stroke="#000" stroke-opacity=".2" stroke-width="1.1" stroke-linecap="round"/>
    <rect x="3.8" y="3.6" width="16.4" height="3.4" rx="1.1" fill=${e}/>
    <rect x="3.8" y="3.6" width="16.4" height="3.4" rx="1.1" fill="#000" fill-opacity=".22"/>
    <rect x="4.6" y="4.2" width="14.8" height=".8" rx=".4" fill="#fff" fill-opacity=".22"/>
    <circle cx="8" cy="21" r="2" fill="#26282b"/><circle cx="8" cy="21" r=".7" fill="#6b6f75"/>
    <circle cx="16" cy="21" r="2" fill="#26282b"/><circle cx="16" cy="21" r=".7" fill="#6b6f75"/>
  </svg>`};var Jo=G("fraunces"),Ie=G("inter"),ie={bg:"#0a0d0b","bg-art":"none",ink:"#ede7db","ink-2":"rgba(237, 231, 219, 0.66)","ink-3":"rgba(237, 231, 219, 0.4)",line:"rgba(237, 231, 219, 0.1)",surface:"rgba(237, 231, 219, 0.045)",accent:"#d6a865","accent-soft":"rgba(214, 168, 101, 0.14)",cold:"#9dbad6",alert:"#ef8b63",good:"#9cc5a1",panel:"rgba(18, 21, 19, 0.92)",chip:"rgba(10, 13, 11, 0.62)",shadow:"0 30px 80px rgba(0, 0, 0, 0.55)",veil:"rgba(6, 9, 7, 0.52)",colon:"inherit","colon-opacity":"0.55",mist:"rgba(255, 255, 255, 0.07)"},ae={bg:"#f2ede3","bg-art":"none",ink:"#1e1b16","ink-2":"rgba(30, 27, 22, 0.64)","ink-3":"rgba(30, 27, 22, 0.42)",line:"rgba(30, 27, 22, 0.11)",surface:"rgba(255, 255, 255, 0.55)",accent:"#9a7334","accent-soft":"rgba(154, 115, 52, 0.13)",cold:"#3d6a8f",alert:"#c0552f",good:"#4f8a5b",panel:"rgba(250, 247, 240, 0.95)",chip:"rgba(250, 247, 240, 0.8)",shadow:"0 30px 80px rgba(60, 45, 20, 0.16)",veil:"rgba(242, 237, 227, 0.55)",colon:"inherit","colon-opacity":"0.5",mist:"rgba(120, 100, 70, 0.07)"},re={display:Jo,sans:Ie,"clock-weight":"300","clock-track":"-0.02em"},Li={card:"transparent","card-tint":"transparent","card-border":"0 solid transparent","card-radius":"0","card-pad":"26px 0 0"},de=(a,i,e)=>`radial-gradient(60% 70% at 12% 18%, ${a}, transparent 62%), radial-gradient(55% 65% at 88% 26%, ${i}, transparent 62%), radial-gradient(75% 70% at 58% 100%, ${e}, transparent 64%)`,An='ui-monospace, "SF Mono", "Cascadia Mono", Menlo, Consolas, "Liberation Mono", monospace',Ue=(a,i,e,t,r)=>({id:a,name:i,hint:"",ambient:e,hidden:!0,shared:{...re,"label-case":"none","label-track":"0.02em","label-weight":"600","label-color":"var(--af-accent)"},dark:{...ie,...t},light:{...ae,...r}}),Dn={...re,display:Ie,"clock-weight":"500","clock-track":"-0.03em","card-radius":"24px","card-pad":"22px","label-case":"none","label-track":"0","label-weight":"600","label-color":"var(--af-ink-2)"},Nn={accent:"#00c3d0","accent-soft":"rgba(0, 195, 208, 0.16)",cold:"#3cd3fe",good:"#30d158",alert:"#ff4245"},Pn={accent:"#00808a","accent-soft":"rgba(0, 128, 138, 0.12)",cold:"#0a74b8",good:"#1d8a3c",alert:"#c9282b"},ue=a=>({ink:`rgb(${a})`,"ink-2":`rgba(${a}, 0.72)`,"ink-3":`rgba(${a}, 0.48)`,line:`rgba(${a}, 0.12)`}),el=[Ue("saison-weihnachten","Weihnachten","snow",{bg:"#0f1d17","bg-art":de("rgba(168, 50, 42, 0.32)","rgba(212, 169, 79, 0.2)","rgba(40, 110, 70, 0.32)"),...ue("245, 239, 228"),accent:"#d4a94f","accent-soft":"rgba(212, 169, 79, 0.15)",alert:"#d0574a"},{bg:"#f6f1e7","bg-art":de("rgba(190, 60, 50, 0.16)","rgba(212, 169, 79, 0.2)","rgba(60, 120, 80, 0.16)"),...ue("35, 52, 43"),accent:"#a8322a","accent-soft":"rgba(168, 50, 42, 0.12)"}),Ue("saison-silvester","Silvester","fireworks",{bg:"#08090f","bg-art":de("rgba(120, 80, 200, 0.26)","rgba(232, 198, 107, 0.18)","rgba(40, 80, 180, 0.26)"),...ue("244, 240, 230"),accent:"#e8c66b","accent-soft":"rgba(232, 198, 107, 0.15)"},{bg:"#f5f0e6","bg-art":de("rgba(168, 129, 47, 0.18)","rgba(120, 90, 180, 0.12)","rgba(80, 110, 190, 0.12)"),...ue("30, 28, 40"),accent:"#a8812f","accent-soft":"rgba(168, 129, 47, 0.12)"}),Ue("saison-valentin","Valentinstag","hearts",{bg:"#1f0f16","bg-art":de("rgba(255, 107, 139, 0.3)","rgba(180, 60, 120, 0.24)","rgba(255, 160, 140, 0.18)"),...ue("255, 236, 240"),accent:"#ff6b8b","accent-soft":"rgba(255, 107, 139, 0.16)"},{bg:"#fff1f3","bg-art":de("rgba(255, 150, 170, 0.35)","rgba(240, 120, 160, 0.22)","rgba(255, 200, 180, 0.3)"),...ue("70, 30, 45"),accent:"#d94a6a","accent-soft":"rgba(217, 74, 106, 0.12)"}),Ue("saison-ostern","Ostern","blossoms",{bg:"#1b1d26","bg-art":de("rgba(201, 182, 255, 0.24)","rgba(250, 220, 120, 0.18)","rgba(140, 220, 180, 0.2)"),...ue("243, 241, 250"),accent:"#c9b6ff","accent-soft":"rgba(201, 182, 255, 0.15)"},{bg:"#f7f5ec","bg-art":de("rgba(250, 225, 120, 0.4)","rgba(170, 225, 190, 0.38)","rgba(205, 185, 245, 0.4)"),...ue("50, 45, 70"),accent:"#8a6fd1","accent-soft":"rgba(138, 111, 209, 0.12)"}),Ue("saison-halloween","Halloween","fireflies",{bg:"#120d14","bg-art":de("rgba(255, 138, 42, 0.26)","rgba(110, 50, 140, 0.3)","rgba(80, 140, 60, 0.14)"),...ue("243, 231, 214"),accent:"#ff8a2a","accent-soft":"rgba(255, 138, 42, 0.15)"},{bg:"#f6ece0","bg-art":de("rgba(240, 140, 60, 0.26)","rgba(140, 90, 170, 0.18)","rgba(200, 160, 90, 0.2)"),...ue("45, 30, 40"),accent:"#d4641c","accent-soft":"rgba(212, 100, 28, 0.12)"}),Ue("saison-fruehling","Fr\xFChling","blossoms",{bg:"#13181a","bg-art":de("rgba(244, 166, 192, 0.24)","rgba(140, 200, 130, 0.22)","rgba(250, 230, 150, 0.14)"),...ue("240, 244, 236"),accent:"#f4a6c0","accent-soft":"rgba(244, 166, 192, 0.15)"},{bg:"#f4f6ee","bg-art":de("rgba(244, 180, 200, 0.35)","rgba(160, 210, 150, 0.35)","rgba(250, 235, 160, 0.3)"),...ue("38, 50, 36"),accent:"#4f9a5c","accent-soft":"rgba(79, 154, 92, 0.12)"}),Ue("saison-sommer","Sommer","none",{bg:"#1a1410","bg-art":de("rgba(255, 170, 70, 0.28)","rgba(255, 220, 110, 0.2)","rgba(60, 170, 180, 0.2)"),...ue("252, 242, 226"),accent:"#ffb54d","accent-soft":"rgba(255, 181, 77, 0.15)"},{bg:"#fdf6e8","bg-art":de("rgba(255, 190, 110, 0.38)","rgba(255, 230, 140, 0.4)","rgba(110, 200, 210, 0.3)"),...ue("55, 40, 25"),accent:"#e07a2f","accent-soft":"rgba(224, 122, 47, 0.12)"}),Ue("saison-herbst","Herbst","leaves",{bg:"#1a120c","bg-art":de("rgba(200, 90, 40, 0.3)","rgba(220, 160, 60, 0.2)","rgba(120, 70, 40, 0.28)"),...ue("245, 234, 220"),accent:"#e0913a","accent-soft":"rgba(224, 145, 58, 0.15)"},{bg:"#f5ece0","bg-art":de("rgba(210, 120, 60, 0.28)","rgba(230, 180, 90, 0.3)","rgba(160, 100, 60, 0.2)"),...ue("58, 38, 24"),accent:"#b45a24","accent-soft":"rgba(180, 90, 36, 0.12)"}),Ue("saison-winter","Winter","snow",{bg:"#0d131c","bg-art":de("rgba(120, 170, 220, 0.24)","rgba(200, 220, 240, 0.12)","rgba(80, 110, 170, 0.24)"),...ue("236, 242, 248"),accent:"#9cc9f0","accent-soft":"rgba(156, 201, 240, 0.15)"},{bg:"#eef3f7","bg-art":de("rgba(150, 190, 230, 0.35)","rgba(220, 230, 245, 0.5)","rgba(130, 160, 210, 0.25)"),...ue("30, 42, 56"),accent:"#3f7bb3","accent-soft":"rgba(63, 123, 179, 0.12)"})],tl=a=>{let i=a%19,e=Math.floor(a/100),t=a%100,r=Math.floor(e/4),n=e%4,s=Math.floor((e+8)/25),o=Math.floor((e-s+1)/3),l=(19*i+e-r-o+15)%30,d=Math.floor(t/4),f=t%4,h=(32+2*n+2*d-l-f)%7,m=Math.floor((i+11*l+22*h)/451),g=Math.floor((l+h-7*m+114)/31);return new Date(a,g-1,(l+h-7*m+114)%31+1)},mr=a=>{let i=a.getMonth()+1,e=a.getDate();if(i===12&&e===31||i===1&&e===1)return"saison-silvester";if(i===12&&e<=26)return"saison-weihnachten";if(i===2&&e===14)return"saison-valentin";if(i===10&&e>=24)return"saison-halloween";let t=new Date(a.getFullYear(),a.getMonth(),a.getDate()).getTime(),r=tl(a.getFullYear()).getTime();return t>=r-7*864e5&&t<=r+864e5?"saison-ostern":i>=3&&i<=5?"saison-fruehling":i>=6&&i<=8?"saison-sommer":i>=9&&i<=11?"saison-herbst":"saison-winter"},Re=[{id:"signature",name:"Ambiframe",hint:"Der Stil der Marke: Tinte und Papier, feine runde Rahmen, ein Lichtpunkt in Bernstein \u2013 modern und klar",ambient:"none",tiles:!0,air:1.08,shared:{...re,display:G("outfit"),sans:G("geist"),"clock-weight":"200","clock-track":"-0.03em","card-radius":"22px","card-art":"radial-gradient(circle at calc(100% - 17px) 17px, var(--af-accent) 0 3.5px, transparent 4.2px)","label-weight":"500","label-track":"0.14em","bar-radius":"999px","bar-fill":"color-mix(in srgb, var(--af-ink) 60%, transparent)","curve-w":"2.5"},dark:{...ie,bg:"#0f1012",ink:"#f4f1ea","ink-2":"rgba(244, 241, 234, 0.68)","ink-3":"rgba(244, 241, 234, 0.46)",line:"rgba(244, 241, 234, 0.1)",surface:"rgba(244, 241, 234, 0.04)",accent:"#f4b14a","accent-soft":"rgba(244, 177, 74, 0.14)",card:"rgba(244, 241, 234, 0.025)","card-border":"1.5px solid rgba(244, 241, 234, 0.16)","card-shadow":"none",panel:"rgba(22, 23, 26, 0.96)",chip:"rgba(15, 16, 18, 0.72)",veil:"rgba(15, 16, 18, 0.55)",colon:"var(--af-accent)","colon-opacity":"1"},light:{...ae,bg:"#f4f1ea",ink:"#0f1012","ink-2":"rgba(15, 16, 18, 0.66)","ink-3":"rgba(15, 16, 18, 0.48)",line:"rgba(15, 16, 18, 0.1)",surface:"rgba(255, 255, 255, 0.5)",accent:"#c97a0a","accent-soft":"rgba(238, 154, 31, 0.14)",card:"rgba(255, 255, 255, 0.35)","card-border":"1.5px solid rgba(15, 16, 18, 0.14)","card-shadow":"none",panel:"rgba(250, 248, 243, 0.96)",chip:"rgba(244, 241, 234, 0.82)",shadow:"0 30px 80px rgba(15, 16, 18, 0.12)",veil:"rgba(244, 241, 234, 0.55)",colon:"#ee9a1f","colon-opacity":"1"}},{id:"ruhig",name:"Ruhig",hint:"Serifen-Uhr, warmes Wei\xDF, Bambus \u2013 ein leiser Lichtschein wie von einer Leselampe",ambient:"none",shared:re,dark:{...ie,"bg-art":"radial-gradient(75% 85% at 0% 0%, rgba(214, 168, 101, 0.09), transparent 70%)"},light:{...ae,"bg-art":"radial-gradient(75% 85% at 0% 0%, rgba(255, 246, 228, 0.9), transparent 70%)"}},{id:"klar",name:"Klar",hint:"StandBy-Stil: reines Schwarz, d\xFCnne Ziffern, gef\xFCllte Fl\xE4chen ohne Rahmen, Salbei",ambient:"none",shared:{...re,display:Ie,"clock-weight":"200","clock-track":"-0.05em"},dark:{...ie,bg:"#000000",ink:"#f4f6f4","ink-2":"rgba(244, 246, 244, 0.68)","ink-3":"rgba(244, 246, 244, 0.44)",line:"rgba(244, 246, 244, 0.1)",surface:"rgba(244, 246, 244, 0.06)",accent:"#a8cab5","accent-soft":"rgba(168, 202, 181, 0.14)",card:"#131514","card-border":"0 solid transparent",panel:"rgba(19, 21, 20, 0.95)",chip:"rgba(0, 0, 0, 0.62)"},light:{...ae,card:"#f1f2ef","card-border":"0 solid transparent",bg:"#ffffff",ink:"#141714","ink-2":"rgba(20, 23, 20, 0.64)","ink-3":"rgba(20, 23, 20, 0.42)",line:"rgba(20, 23, 20, 0.1)",surface:"rgba(255, 255, 255, 0.7)",accent:"#4f7d63","accent-soft":"rgba(79, 125, 99, 0.13)",panel:"rgba(250, 251, 249, 0.95)",chip:"rgba(250, 251, 249, 0.8)",shadow:"0 30px 80px rgba(20, 30, 20, 0.14)",veil:"rgba(243, 244, 241, 0.55)"}},{id:"glass",name:"Glas",hint:"Glasfl\xE4chen mit Lichtkante \xFCber weichen Farben",ambient:"flow",shared:{...re,display:Ie,"clock-weight":"300","clock-track":"-0.04em","card-radius":"34px"},dark:{...ie,bg:"#0b1020","bg-art":de("rgba(90, 120, 255, 0.5)","rgba(255, 120, 175, 0.38)","rgba(60, 210, 195, 0.36)"),"flow-1":"rgba(90, 120, 255, 0.55)","flow-2":"rgba(255, 120, 175, 0.42)","flow-3":"rgba(60, 210, 195, 0.4)",ink:"#ffffff","ink-2":"rgba(255, 255, 255, 0.74)","ink-3":"rgba(255, 255, 255, 0.5)",line:"rgba(255, 255, 255, 0.16)",surface:"rgba(255, 255, 255, 0.08)",accent:"#9fd4ff","accent-soft":"rgba(159, 212, 255, 0.16)",cold:"#a8c8ff",good:"#8fe3b0",alert:"#ff9f7a",card:"linear-gradient(140deg, rgba(255, 255, 255, 0.18), rgba(255, 255, 255, 0.05) 55%, rgba(255, 255, 255, 0.1))","card-border":"1px solid rgba(255, 255, 255, 0.24)","card-filter":"blur(24px) saturate(1.8)","card-shadow":"inset 0 1px 0 rgba(255, 255, 255, 0.4), inset 0 -1px 0 rgba(255, 255, 255, 0.08), 0 20px 50px rgba(0, 0, 30, 0.3)",panel:"rgba(28, 32, 58, 0.7)",chip:"rgba(255, 255, 255, 0.14)",veil:"rgba(10, 14, 30, 0.4)",shadow:"0 30px 80px rgba(0, 0, 30, 0.5)",mist:"rgba(255, 255, 255, 0.09)"},light:{...ae,bg:"#e9edf7","bg-art":de("rgba(150, 140, 255, 0.5)","rgba(255, 175, 150, 0.5)","rgba(120, 215, 205, 0.45)"),"flow-1":"rgba(150, 140, 255, 0.55)","flow-2":"rgba(255, 175, 150, 0.55)","flow-3":"rgba(120, 215, 205, 0.5)",ink:"#0f1320","ink-2":"rgba(15, 19, 32, 0.66)","ink-3":"rgba(15, 19, 32, 0.44)",line:"rgba(15, 19, 32, 0.09)",surface:"rgba(255, 255, 255, 0.5)",accent:"#2f6fe0","accent-soft":"rgba(47, 111, 224, 0.12)",cold:"#2f6fe0",good:"#2f8a5b",alert:"#d0552f",card:"linear-gradient(140deg, rgba(255, 255, 255, 0.78), rgba(255, 255, 255, 0.4) 55%, rgba(255, 255, 255, 0.58))","card-border":"1px solid rgba(255, 255, 255, 0.85)","card-filter":"blur(24px) saturate(1.6)","card-shadow":"inset 0 1px 0 rgba(255, 255, 255, 0.95), 0 18px 44px rgba(40, 50, 100, 0.14)",panel:"rgba(255, 255, 255, 0.75)",chip:"rgba(255, 255, 255, 0.62)",veil:"rgba(233, 237, 247, 0.45)",shadow:"0 30px 80px rgba(40, 50, 100, 0.18)",mist:"rgba(255, 255, 255, 0.55)"}},{id:"daheim",name:"Daheim",hint:"Wie eine Smart-Home-App: rauchige Glaskacheln \xFCber warmem, unscharfem Himmel, gro\xDFe runde Ecken",ambient:"none",tiles:!0,shared:{...re,display:`-apple-system, "SF Pro Display", ${Ie}`,sans:`-apple-system, "SF Pro Text", ${Ie}`,"clock-weight":"600","clock-track":"-0.03em","card-radius":"28px"},dark:{...ie,bg:"#6b5a44","bg-art":"radial-gradient(70% 55% at 75% 100%, rgba(255, 190, 90, 0.75), transparent 65%), radial-gradient(60% 50% at 20% 85%, rgba(150, 95, 40, 0.8), transparent 70%), linear-gradient(180deg, #7fa6cf 0%, #a9bfd2 32%, #c8b391 58%, #8a6a42 100%)",ink:"#ffffff","ink-2":"rgba(255, 255, 255, 0.78)","ink-3":"rgba(255, 255, 255, 0.58)",line:"rgba(255, 255, 255, 0.18)",surface:"rgba(255, 255, 255, 0.12)",accent:"#ffcc00","accent-soft":"rgba(255, 204, 0, 0.2)",cold:"#5ac8fa",good:"#34c759",alert:"#ff9f0a",card:"rgba(70, 52, 30, 0.42)","card-border":"1px solid rgba(255, 255, 255, 0.1)","card-filter":"blur(30px) saturate(1.6)","card-shadow":"inset 0 1px 0 rgba(255, 255, 255, 0.16), 0 10px 30px rgba(40, 25, 10, 0.18)",panel:"rgba(90, 70, 45, 0.72)",chip:"rgba(80, 90, 100, 0.45)",veil:"rgba(60, 45, 30, 0.35)",shadow:"0 24px 60px rgba(40, 25, 10, 0.35)",mist:"rgba(255, 255, 255, 0.1)"},light:{...ae,bg:"#d9cbb4","bg-art":"radial-gradient(70% 55% at 75% 100%, rgba(255, 200, 110, 0.7), transparent 65%), radial-gradient(60% 50% at 20% 85%, rgba(190, 140, 80, 0.6), transparent 70%), linear-gradient(180deg, #8fb4da 0%, #c2d3e2 34%, #e3cfa8 62%, #b48d5c 100%)",ink:"#ffffff","ink-2":"rgba(255, 255, 255, 0.82)","ink-3":"rgba(255, 255, 255, 0.64)",line:"rgba(255, 255, 255, 0.24)",surface:"rgba(255, 255, 255, 0.18)",accent:"#ffcc00","accent-soft":"rgba(255, 204, 0, 0.22)",cold:"#32ade6",good:"#30b350",alert:"#ff9500",card:"rgba(105, 78, 42, 0.5)","card-border":"1px solid rgba(255, 255, 255, 0.16)","card-filter":"blur(30px) saturate(1.6)","card-shadow":"inset 0 1px 0 rgba(255, 255, 255, 0.22), 0 10px 30px rgba(60, 40, 15, 0.14)",panel:"rgba(120, 95, 60, 0.7)",chip:"rgba(100, 110, 120, 0.4)",veil:"rgba(120, 95, 60, 0.3)",shadow:"0 24px 60px rgba(60, 40, 15, 0.25)",mist:"rgba(255, 255, 255, 0.14)"}},{id:"aurora",name:"Aurora",hint:"Ruhig flie\xDFende Farben wie Nordlicht",ambient:"flow",shared:{...re,display:G("outfit"),"clock-weight":"200","clock-track":"-0.03em"},dark:{...ie,bg:"#060a14","bg-art":de("rgba(60, 220, 170, 0.36)","rgba(130, 90, 255, 0.36)","rgba(40, 120, 255, 0.3)"),"flow-1":"rgba(60, 220, 170, 0.42)","flow-2":"rgba(130, 90, 255, 0.4)","flow-3":"rgba(40, 120, 255, 0.34)",ink:"#eef3f7","ink-2":"rgba(238, 243, 247, 0.7)","ink-3":"rgba(238, 243, 247, 0.45)",line:"rgba(238, 243, 247, 0.12)",surface:"rgba(238, 243, 247, 0.06)",accent:"#7fe0c4","accent-soft":"rgba(127, 224, 196, 0.14)",cold:"#8fb8ff",card:"rgba(255, 255, 255, 0.06)","card-border":"1px solid rgba(255, 255, 255, 0.1)","card-filter":"blur(18px) saturate(1.4)",panel:"rgba(12, 18, 32, 0.85)",chip:"rgba(12, 18, 32, 0.6)",veil:"rgba(6, 10, 20, 0.5)"},light:{...ae,bg:"#f7f3ef","bg-art":de("rgba(255, 185, 140, 0.5)","rgba(200, 165, 255, 0.45)","rgba(140, 225, 205, 0.42)"),"flow-1":"rgba(255, 185, 140, 0.55)","flow-2":"rgba(200, 165, 255, 0.5)","flow-3":"rgba(140, 225, 205, 0.45)",ink:"#1b1820","ink-2":"rgba(27, 24, 32, 0.64)","ink-3":"rgba(27, 24, 32, 0.42)",line:"rgba(27, 24, 32, 0.09)",surface:"rgba(255, 255, 255, 0.45)",accent:"#7457d6","accent-soft":"rgba(116, 87, 214, 0.12)",cold:"#4a7fd6",card:"rgba(255, 255, 255, 0.45)","card-border":"1px solid rgba(255, 255, 255, 0.75)","card-filter":"blur(18px) saturate(1.3)",panel:"rgba(255, 252, 249, 0.85)",chip:"rgba(255, 252, 249, 0.65)",veil:"rgba(247, 243, 239, 0.5)",mist:"rgba(255, 255, 255, 0.5)"}},{id:"editorial",name:"Editorial",hint:"Wie ein Magazin: gro\xDFe Serifen, Papier, feine Linien",ambient:"none",shared:{...re,...Li,display:G("instrument"),"clock-weight":"400","clock-track":"-0.01em","card-rule":"1.5px solid currentColor"},dark:{...ie,bg:"#141311",ink:"#ece5d8","ink-2":"rgba(236, 229, 216, 0.68)","ink-3":"rgba(236, 229, 216, 0.44)",line:"rgba(236, 229, 216, 0.16)",surface:"rgba(236, 229, 216, 0.05)",accent:"#e08d63","accent-soft":"rgba(224, 141, 99, 0.14)",panel:"rgba(24, 23, 20, 0.95)",chip:"rgba(20, 19, 17, 0.7)",veil:"rgba(10, 9, 8, 0.55)"},light:{...ae,bg:"#f3eee4",ink:"#1c1915","ink-2":"rgba(28, 25, 21, 0.7)","ink-3":"rgba(28, 25, 21, 0.48)",line:"rgba(28, 25, 21, 0.16)",surface:"rgba(28, 25, 21, 0.05)",accent:"#a8432a","accent-soft":"rgba(168, 67, 42, 0.1)",cold:"#2f5d8a",alert:"#b8401f",good:"#3f7a4b",panel:"rgba(246, 242, 234, 0.97)",chip:"rgba(246, 242, 234, 0.85)",veil:"rgba(243, 238, 228, 0.6)",shadow:"0 30px 80px rgba(40, 30, 20, 0.14)"}},{id:"pixel",name:"Pixel",hint:"LED-Punktmatrix wie eine Pixel-Uhr \u2013 kr\xE4ftige Farben auf Schwarz",ambient:"none",shared:{"num-font":"var(--af-sans)",wide:"0.7",...re,display:G("doto"),sans:G("geist"),"clock-weight":"800","clock-track":"0.02em","card-radius":"18px","label-font":G("doto"),"label-weight":"800","label-track":"0.12em","bar-h":"12px","bar-radius":"0","bar-mask":"repeating-linear-gradient(90deg, #000 0 6px, transparent 6px 9px)","curve-dash":"1 7","curve-w":"4","curve-area":"0"},dark:{...ie,bg:"#000000","bg-art":"radial-gradient(rgba(255, 255, 255, 0.055) 1.2px, transparent 1.6px)","bg-size":"9px 9px",ink:"#f4f4f4","ink-2":"rgba(244, 244, 244, 0.68)","ink-3":"rgba(244, 244, 244, 0.42)",line:"rgba(255, 255, 255, 0.1)",surface:"rgba(255, 255, 255, 0.05)",accent:"#ffc21a","accent-soft":"rgba(255, 194, 26, 0.16)",cold:"#3fb6ff",good:"#3ddc84",alert:"#ff5146",card:"#0b0b0b","card-border":"1px solid #1f1f1f","label-color":"var(--af-accent)",glow:"0 0 18px rgba(255, 255, 255, 0.22)",colon:"var(--af-accent)","colon-opacity":"1",panel:"rgba(12, 12, 12, 0.96)",chip:"rgba(0, 0, 0, 0.75)",veil:"rgba(0, 0, 0, 0.55)"},light:{...ae,bg:"#e9e9e6","bg-art":"radial-gradient(rgba(0, 0, 0, 0.06) 1.2px, transparent 1.6px)","bg-size":"9px 9px",ink:"#111111","ink-2":"rgba(17, 17, 17, 0.66)","ink-3":"rgba(17, 17, 17, 0.44)",line:"rgba(17, 17, 17, 0.1)",surface:"rgba(255, 255, 255, 0.6)",accent:"#d9480f","accent-soft":"rgba(217, 72, 15, 0.12)",cold:"#1971c2",good:"#2b8a3e",alert:"#e03131",card:"#ffffff","card-border":"1px solid rgba(0, 0, 0, 0.08)","label-color":"var(--af-accent)",colon:"var(--af-accent)","colon-opacity":"1"}},{id:"arcade",name:"Arcade",hint:"Neon wie in der Spielhalle: Magenta, T\xFCrkis, Leuchtschrift, Raster am Horizont",ambient:"stars",shared:{"num-font":"var(--af-sans)",wide:"0.7",...re,display:G("doto"),sans:G("space-grotesk"),"clock-weight":"900","clock-track":"0.04em","card-radius":"6px","label-font":G("doto"),"label-weight":"900","label-track":"0.18em","bar-h":"12px","bar-radius":"0","bar-mask":"repeating-linear-gradient(90deg, #000 0 6px, transparent 6px 9px)","curve-dash":"1 7","curve-w":"4","curve-area":"0"},dark:{...ie,bg:"#0a0518","bg-art":"radial-gradient(80% 45% at 50% 100%, rgba(255, 61, 242, 0.28), transparent 70%), repeating-linear-gradient(90deg, rgba(0, 229, 255, 0.07) 0 1px, transparent 1px 64px), linear-gradient(180deg, transparent 58%, rgba(255, 61, 242, 0.1))",ink:"#f6f0ff","ink-2":"rgba(246, 240, 255, 0.72)","ink-3":"rgba(246, 240, 255, 0.48)",line:"rgba(255, 61, 242, 0.25)",surface:"rgba(255, 61, 242, 0.06)",accent:"#ff3df2","accent-soft":"rgba(255, 61, 242, 0.18)",cold:"#00e5ff",good:"#39ff88",alert:"#ff5c5c",card:"rgba(20, 8, 42, 0.72)","card-border":"1px solid rgba(255, 61, 242, 0.5)","card-shadow":"0 0 26px rgba(255, 61, 242, 0.22), inset 0 0 22px rgba(0, 229, 255, 0.07)","label-color":"var(--af-cold)",glow:"0 0 6px var(--af-accent), 0 0 24px rgba(255, 61, 242, 0.55)",colon:"var(--af-cold)","colon-opacity":"1",panel:"rgba(16, 6, 34, 0.94)",chip:"rgba(16, 6, 34, 0.72)",veil:"rgba(10, 5, 24, 0.55)",mist:"rgba(255, 61, 242, 0.08)"},light:{...ae,bg:"#f7f2ff","bg-art":"radial-gradient(80% 45% at 50% 100%, rgba(195, 0, 159, 0.14), transparent 70%), repeating-linear-gradient(90deg, rgba(0, 136, 168, 0.07) 0 1px, transparent 1px 64px)",ink:"#1a0b2e","ink-2":"rgba(26, 11, 46, 0.68)","ink-3":"rgba(26, 11, 46, 0.46)",line:"rgba(195, 0, 159, 0.2)",surface:"rgba(255, 255, 255, 0.6)",accent:"#c3009f","accent-soft":"rgba(195, 0, 159, 0.12)",cold:"#0088a8",good:"#1f9d55",alert:"#d6336c",card:"rgba(255, 255, 255, 0.8)","card-border":"1px solid rgba(195, 0, 159, 0.35)","card-shadow":"0 0 22px rgba(195, 0, 159, 0.12)","label-color":"var(--af-cold)",glow:"0 0 14px rgba(195, 0, 159, 0.3)",colon:"var(--af-cold)","colon-opacity":"1"}},{id:"cockpit",name:"Cockpit",hint:"Wie ein modernes Auto-Display: tiefes Grau, klare Karten, ein Blau",ambient:"none",tiles:!0,shared:{...re,display:G("geist"),sans:G("geist"),"clock-weight":"250","clock-track":"-0.04em","card-radius":"22px","card-pad":"34px","label-case":"none","label-track":"0","label-weight":"500"},dark:{...ie,bg:"#0b0c0d","bg-art":"radial-gradient(circle at 100% 100%, transparent 0 21%, color-mix(in srgb, var(--af-accent) 70%, transparent) 21% 21.25%, transparent 21.25% 23.5%, color-mix(in srgb, var(--af-ink) 22%, transparent) 23.5% 23.65%, transparent 23.65%), linear-gradient(180deg, var(--af-bg) 0 97.6%, transparent 97.6%), repeating-linear-gradient(90deg, color-mix(in srgb, var(--af-ink) 35%, transparent) 0 1px, transparent 1px 2.0833%)",ink:"#f2f3f5","ink-2":"rgba(242, 243, 245, 0.62)","ink-3":"rgba(242, 243, 245, 0.4)",line:"rgba(242, 243, 245, 0.08)",surface:"rgba(242, 243, 245, 0.05)",accent:"#4d7cfe","accent-soft":"rgba(77, 124, 254, 0.16)",cold:"#4d7cfe",good:"#3ecf8e",alert:"#e5484d",card:"#17191c","card-border":"0 solid transparent","card-shadow":"0 1px 0 rgba(255, 255, 255, 0.04) inset",panel:"rgba(23, 25, 28, 0.97)",chip:"rgba(23, 25, 28, 0.85)",veil:"rgba(11, 12, 13, 0.55)"},light:{...ae,bg:"#f4f5f7","bg-art":"radial-gradient(circle at 100% 100%, transparent 0 21%, color-mix(in srgb, var(--af-accent) 70%, transparent) 21% 21.25%, transparent 21.25% 23.5%, color-mix(in srgb, var(--af-ink) 22%, transparent) 23.5% 23.65%, transparent 23.65%), linear-gradient(180deg, var(--af-bg) 0 97.6%, transparent 97.6%), repeating-linear-gradient(90deg, color-mix(in srgb, var(--af-ink) 35%, transparent) 0 1px, transparent 1px 2.0833%)",ink:"#171a20","ink-2":"rgba(23, 26, 32, 0.62)","ink-3":"rgba(23, 26, 32, 0.42)",line:"rgba(23, 26, 32, 0.08)",surface:"rgba(23, 26, 32, 0.04)",accent:"#3e6ae1","accent-soft":"rgba(62, 106, 225, 0.12)",cold:"#3e6ae1",good:"#1f9d6b",alert:"#d93036",card:"#ffffff","card-border":"0 solid transparent","card-shadow":"0 1px 2px rgba(23, 26, 32, 0.06), 0 8px 24px rgba(23, 26, 32, 0.05)",panel:"rgba(255, 255, 255, 0.97)",chip:"rgba(255, 255, 255, 0.85)"}},{id:"axel",name:"Axel",hint:"Wie ein Sprachassistent mit Bildschirm: k\xFChles Blaugrau mit weichem Verlauf, Milchglas-Kacheln, Cyan als Akzent \u2013 dunkel in Nachtblau",ambient:"none",tiles:!0,shared:{...re,display:Ie,"clock-weight":"400","clock-track":"-0.02em","card-radius":"16px","card-pad":"22px","label-case":"none","label-track":"0","label-weight":"600","label-color":"var(--af-ink-2)"},dark:{...ie,bg:"#0e1922","bg-art":de("rgba(40, 110, 140, 0.45)","rgba(30, 70, 110, 0.4)","rgba(190, 140, 90, 0.18)"),ink:"#f2f7fa","ink-2":"rgba(242, 247, 250, 0.72)","ink-3":"rgba(242, 247, 250, 0.48)",line:"rgba(255, 255, 255, 0.1)",surface:"rgba(255, 255, 255, 0.08)",accent:"#1fc6e8","accent-soft":"rgba(31, 198, 232, 0.16)",cold:"#5fb8e6",good:"#3bc47a",alert:"#ff6a5c",card:"rgba(30, 48, 62, 0.62)","card-border":"0 solid transparent","card-filter":"blur(24px) saturate(1.3)","card-shadow":"none",panel:"rgba(24, 38, 50, 0.95)",chip:"rgba(24, 38, 50, 0.8)",veil:"rgba(14, 25, 34, 0.5)"},light:{...ae,bg:"#d6e1e8","bg-art":de("rgba(255, 255, 255, 0.7)","rgba(150, 190, 210, 0.5)","rgba(235, 215, 190, 0.45)"),ink:"#14232e","ink-2":"rgba(20, 35, 46, 0.7)","ink-3":"rgba(20, 35, 46, 0.48)",line:"rgba(20, 35, 46, 0.1)",surface:"rgba(255, 255, 255, 0.6)",accent:"#0a8fb3","accent-soft":"rgba(10, 143, 179, 0.14)",cold:"#1d7fb8",good:"#1f9d55",alert:"#e0453a",card:"rgba(255, 255, 255, 0.66)","card-border":"0 solid transparent","card-filter":"blur(24px) saturate(1.3)","card-shadow":"0 2px 12px rgba(20, 50, 70, 0.08)",panel:"rgba(255, 255, 255, 0.95)",chip:"rgba(255, 255, 255, 0.78)",veil:"rgba(214, 225, 232, 0.5)"}},{id:"wohnapp",name:"Wohn-App",hint:"Wie eine Smart-Home-App: helles Grau, wei\xDFe Kacheln mit runden Ecken, kr\xE4ftige Statuspunkte \u2013 dunkel als Anthrazit",ambient:"none",tiles:!0,shared:{...re,display:Ie,"clock-weight":"700","clock-track":"-0.03em","card-radius":"20px","card-pad":"24px","label-case":"none","label-track":"0","label-weight":"700","label-color":"var(--af-ink)"},dark:{...ie,bg:"#141518",ink:"#f5f6f8","ink-2":"rgba(245, 246, 248, 0.7)","ink-3":"rgba(245, 246, 248, 0.45)",line:"rgba(255, 255, 255, 0.08)",surface:"#2a2c32",accent:"#3d8bff","accent-soft":"rgba(61, 139, 255, 0.16)",cold:"#4fb3ff",good:"#3ddc6a",alert:"#ff5a4f",card:"#232529","card-border":"0 solid transparent","card-filter":"none","card-shadow":"none",panel:"rgba(35, 37, 41, 0.96)",chip:"rgba(35, 37, 41, 0.92)",veil:"rgba(20, 21, 24, 0.5)"},light:{...ae,bg:"#f1f2f6",ink:"#15171c","ink-2":"rgba(21, 23, 28, 0.66)","ink-3":"rgba(21, 23, 28, 0.44)",line:"rgba(21, 23, 28, 0.08)",surface:"#ffffff",accent:"#2f7cf6","accent-soft":"rgba(47, 124, 246, 0.12)",cold:"#1ea0e6",good:"#1fb85a",alert:"#f04438",card:"#ffffff","card-border":"0 solid transparent","card-filter":"none","card-shadow":"0 2px 10px rgba(20, 30, 60, 0.07)",panel:"rgba(255, 255, 255, 0.97)",chip:"rgba(255, 255, 255, 0.94)",veil:"rgba(241, 242, 246, 0.5)"}},{id:"klartext",air:.75,name:"Klartext",hint:"Gro\xDFe, kr\xE4ftige Schrift mit starkem Kontrast \u2013 gut lesbar aus der Ferne",ambient:"none",shared:{...re,display:Ie,"clock-weight":"650","clock-track":"-0.03em","card-radius":"20px","label-case":"none","label-track":"0","label-weight":"700","label-color":"var(--af-ink-2)",fs:"1.2",c2:"0.92",c3:"0.78","bar-h":"10px","curve-w":"4"},dark:{...ie,bg:"#000000",ink:"#ffffff","ink-2":"rgba(255, 255, 255, 0.9)","ink-3":"rgba(255, 255, 255, 0.74)",line:"rgba(255, 255, 255, 0.35)",surface:"rgba(255, 255, 255, 0.08)",accent:"#ffd60a","accent-soft":"rgba(255, 214, 10, 0.2)",cold:"#64d2ff",good:"#32d74b",alert:"#ff453a",card:"#111111","card-border":"2px solid rgba(255, 255, 255, 0.35)",colon:"var(--af-accent)","colon-opacity":"1"},light:{...ae,bg:"#ffffff",ink:"#000000","ink-2":"rgba(0, 0, 0, 0.88)","ink-3":"rgba(0, 0, 0, 0.72)",line:"rgba(0, 0, 0, 0.35)",surface:"rgba(0, 0, 0, 0.05)",accent:"#0040dd","accent-soft":"rgba(0, 64, 221, 0.12)",cold:"#0071a4",good:"#007d2a",alert:"#c1001a",card:"#f2f2f2","card-border":"2px solid rgba(0, 0, 0, 0.3)",colon:"var(--af-accent)","colon-opacity":"1"}},{id:"fallblatt",name:"Fallblatt",hint:"Wie eine alte Bahnhofstafel: Uhr und Abfahrten auf klappernden Bl\xE4ttern",ambient:"none",tiles:!0,flap:!0,shared:{...re,display:Ie,"clock-weight":"700","clock-track":"0","card-radius":"10px","card-pad":"28px","label-weight":"700","label-track":"0.2em","label-color":"var(--af-accent)","flap-bg":"linear-gradient(180deg, #2a2b2e 0%, #232427 50%, #1d1e21 50%, #252629 100%)","flap-ink":"#f4f1e8"},dark:{...ie,bg:"#101112",ink:"#f4f1e8","ink-2":"rgba(244, 241, 232, 0.7)","ink-3":"rgba(244, 241, 232, 0.46)",line:"rgba(244, 241, 232, 0.1)",surface:"rgba(244, 241, 232, 0.05)",accent:"#f5c400","accent-soft":"rgba(245, 196, 0, 0.16)",cold:"#7fb3e6",good:"#7ccf8a",alert:"#ff6a4d",card:"#18191b","card-border":"1px solid rgba(255, 255, 255, 0.06)",colon:"var(--af-accent)","colon-opacity":"1"},light:{...ae,bg:"#e8e6e0",ink:"#18191b","ink-2":"rgba(24, 25, 27, 0.7)","ink-3":"rgba(24, 25, 27, 0.46)",line:"rgba(24, 25, 27, 0.1)",surface:"rgba(255, 255, 255, 0.6)",accent:"#b88a00","accent-soft":"rgba(184, 138, 0, 0.14)",cold:"#2f6fa8",good:"#2f8a4b",alert:"#c8442c",card:"#f7f6f2","card-border":"1px solid rgba(0, 0, 0, 0.08)",colon:"var(--af-accent)","colon-opacity":"1"}},{id:"bauhaus",name:"Bauhaus",hint:"Grundfarben, klare Formen, kr\xE4ftige Kanten",ambient:"none",tiles:!0,shared:{...re,display:G("outfit"),sans:G("space-grotesk"),"clock-weight":"800","clock-track":"-0.03em","card-radius":"0","label-weight":"800","label-track":"0.14em","bar-h":"14px","bar-radius":"0","bar-fill":"var(--af-accent)","curve-w":"5","curve-area":"0"},dark:{...ie,bg:"#161616","bg-art":"radial-gradient(circle at 90% 96%, #c9a227 0 11%, transparent 11.2%), radial-gradient(circle at 57% -2%, #b53a28 0 8%, transparent 8.2%), linear-gradient(90deg, transparent 74%, rgba(40, 80, 160, 0.55) 74% 76.5%, transparent 76.5%)",ink:"#f2ead8","ink-2":"rgba(242, 234, 216, 0.74)","ink-3":"rgba(242, 234, 216, 0.5)",line:"rgba(242, 234, 216, 0.2)",surface:"rgba(242, 234, 216, 0.06)",accent:"#e04a35","accent-soft":"rgba(224, 74, 53, 0.16)",cold:"#4f7fd6",good:"#e9b931",card:"#202020","card-border":"3px solid #f2ead8","card-shadow":"7px 7px 0 #e04a35",colon:"var(--af-accent)","colon-opacity":"1"},light:{...ae,bg:"#efe7d6","bg-art":"radial-gradient(circle at 90% 96%, #f0b323 0 11%, transparent 11.2%), radial-gradient(circle at 57% -2%, #d33f2b 0 8%, transparent 8.2%), linear-gradient(90deg, transparent 74%, #1d4e9e 74% 76.5%, transparent 76.5%)",ink:"#111111","ink-2":"rgba(17, 17, 17, 0.72)","ink-3":"rgba(17, 17, 17, 0.5)",line:"rgba(17, 17, 17, 0.25)",surface:"rgba(255, 255, 255, 0.6)",accent:"#d33f2b","accent-soft":"rgba(211, 63, 43, 0.12)",cold:"#1d4e9e",good:"#c48a00",card:"#ffffff","card-border":"3px solid #111111","card-shadow":"7px 7px 0 #111111",colon:"var(--af-accent)","colon-opacity":"1"}},{id:"softui",name:"Soft-UI",hint:"Weiche, herausgepr\xE4gte Fl\xE4chen aus einem Guss \u2013 ruhig und plastisch",ambient:"none",tiles:!0,shared:{...re,display:G("nunito"),sans:G("nunito"),"clock-weight":"300","clock-track":"-0.03em","card-radius":"30px","label-case":"none","label-track":"0","label-weight":"700"},dark:{...ie,bg:"#2b2e35",ink:"#e3e6ec","ink-2":"rgba(227, 230, 236, 0.7)","ink-3":"rgba(227, 230, 236, 0.46)",line:"rgba(255, 255, 255, 0.07)",surface:"rgba(255, 255, 255, 0.04)",accent:"#8f9bff","accent-soft":"rgba(143, 155, 255, 0.16)",card:"#2b2e35","card-border":"0 solid transparent","card-shadow":"9px 9px 18px #1e2025, -9px -9px 18px #383c45"},light:{...ae,bg:"#e6e9ef",ink:"#3b4252","ink-2":"rgba(59, 66, 82, 0.72)","ink-3":"rgba(59, 66, 82, 0.48)",line:"rgba(59, 66, 82, 0.08)",surface:"rgba(255, 255, 255, 0.4)",accent:"#5b6cff","accent-soft":"rgba(91, 108, 255, 0.12)",card:"#e6e9ef","card-border":"0 solid transparent","card-shadow":"10px 10px 22px #c3c8d1, -10px -10px 22px #ffffff"}},{id:"boho",name:"Boho",hint:"Terrakotta, Sand und Salbei, weiche B\xF6gen und eine elegante Serifenschrift",ambient:"none",tiles:!0,shared:{...re,display:G("playfair"),sans:G("jakarta"),"text-digits":"own","clock-weight":"500","clock-track":"-0.01em","card-radius":"28px","label-case":"none","label-track":"0.02em","label-weight":"600","label-color":"var(--af-accent)"},dark:{...ie,bg:"#2a201b","bg-art":"radial-gradient(circle at 90% 104%, transparent 0 11%, color-mix(in srgb, var(--af-accent) 60%, transparent) 11% 13%, transparent 13% 15.5%, color-mix(in srgb, var(--af-accent) 38%, transparent) 15.5% 17.5%, transparent 17.5% 20%, color-mix(in srgb, var(--af-accent) 20%, transparent) 20% 22%, transparent 22%), radial-gradient(60% 80% at 100% 100%, rgba(224, 154, 116, 0.18) 0 40%, transparent 40.5%), radial-gradient(40% 55% at 100% 100%, rgba(214, 170, 90, 0.16) 0 60%, transparent 60.5%), radial-gradient(30% 30% at 6% 10%, rgba(140, 160, 100, 0.14) 0 50%, transparent 51%)",ink:"#f3e6d6","ink-2":"rgba(243, 230, 214, 0.72)","ink-3":"rgba(243, 230, 214, 0.48)",line:"rgba(243, 230, 214, 0.12)",surface:"rgba(243, 230, 214, 0.05)",accent:"#e09a74","accent-soft":"rgba(224, 154, 116, 0.16)",cold:"#9fbcbc",good:"#a9b77a",alert:"#e07a5f",card:"#36291f","card-border":"0 solid transparent","card-shadow":"0 10px 26px rgba(0, 0, 0, 0.25)"},light:{...ae,bg:"#f3e7d7","bg-art":"radial-gradient(circle at 90% 104%, transparent 0 11%, color-mix(in srgb, var(--af-accent) 60%, transparent) 11% 13%, transparent 13% 15.5%, color-mix(in srgb, var(--af-accent) 38%, transparent) 15.5% 17.5%, transparent 17.5% 20%, color-mix(in srgb, var(--af-accent) 20%, transparent) 20% 22%, transparent 22%), radial-gradient(60% 80% at 100% 100%, rgba(192, 108, 70, 0.22) 0 40%, transparent 40.5%), radial-gradient(40% 55% at 100% 100%, rgba(224, 169, 86, 0.25) 0 60%, transparent 60.5%), radial-gradient(30% 30% at 6% 10%, rgba(138, 154, 91, 0.2) 0 50%, transparent 51%)",ink:"#3d2b22","ink-2":"rgba(61, 43, 34, 0.72)","ink-3":"rgba(61, 43, 34, 0.48)",line:"rgba(61, 43, 34, 0.1)",surface:"rgba(255, 255, 255, 0.45)",accent:"#b8603c","accent-soft":"rgba(184, 96, 60, 0.12)",cold:"#5f8586",good:"#6f7f45",alert:"#b5523b",card:"#fbf4ea","card-border":"0 solid transparent","card-shadow":"0 10px 26px rgba(120, 70, 40, 0.08)"}},{id:"landhaus",name:"Landhaus",hint:"Leinen, Salbeigr\xFCn und Creme, klassische Serifen \u2013 gem\xFCtlich wie ein Bauernhaus",ambient:"none",tiles:!0,shared:{...re,display:G("newsreader"),sans:G("manrope"),"clock-weight":"400","clock-track":"-0.01em","card-radius":"12px","label-weight":"700","label-track":"0.16em","label-color":"var(--af-accent)","bg-size":"56px 56px, 56px 56px, 3px 3px, 3px 3px"},dark:{...ie,bg:"#1d211b","bg-art":"linear-gradient(90deg, color-mix(in srgb, var(--af-accent) 8%, transparent) 50%, transparent 50%), linear-gradient(color-mix(in srgb, var(--af-accent) 8%, transparent) 50%, transparent 50%), linear-gradient(rgba(255, 255, 255, 0.025) 1px, transparent 1px), linear-gradient(90deg, rgba(255, 255, 255, 0.025) 1px, transparent 1px)",ink:"#ece6d6","ink-2":"rgba(236, 230, 214, 0.72)","ink-3":"rgba(236, 230, 214, 0.48)",line:"rgba(236, 230, 214, 0.12)",surface:"rgba(236, 230, 214, 0.05)",accent:"#a8bd8c","accent-soft":"rgba(168, 189, 140, 0.16)",cold:"#9ab5c4",alert:"#d98a6a",good:"#a8bd8c",card:"#262b23","card-border":"1px solid rgba(236, 230, 214, 0.1)"},light:{...ae,bg:"#f4efe4","bg-art":"linear-gradient(90deg, color-mix(in srgb, var(--af-accent) 8%, transparent) 50%, transparent 50%), linear-gradient(color-mix(in srgb, var(--af-accent) 8%, transparent) 50%, transparent 50%), linear-gradient(rgba(120, 100, 70, 0.045) 1px, transparent 1px), linear-gradient(90deg, rgba(120, 100, 70, 0.045) 1px, transparent 1px)",ink:"#3a3426","ink-2":"rgba(58, 52, 38, 0.72)","ink-3":"rgba(58, 52, 38, 0.48)",line:"rgba(58, 52, 38, 0.12)",surface:"rgba(255, 255, 255, 0.55)",accent:"#6f8a5b","accent-soft":"rgba(111, 138, 91, 0.13)",cold:"#5f7f95",alert:"#b0573a",good:"#6f8a5b",card:"#fbf8f1","card-border":"1px solid #e3d9c4"}},{id:"galerie",air:1.35,name:"Galerie",hint:"Wie ein Ausstellungsraum: Spots von der Decke, Fotos im Passepartout, still und ohne Zoom \u2013 kleine Schilder statt Kacheln",ambient:"none",shared:{...re,display:G("instrument"),sans:G("geist"),"text-digits":"own","clock-weight":"400","clock-track":"-0.01em","label-track":"0.24em","label-weight":"500",...Li,"photo-inset":"34px 40px","photo-motion":"none"},dark:{...ie,bg:"#1b1b1a","bg-art":"radial-gradient(26% 62% at 24% -12%, rgba(255, 236, 205, 0.17), transparent 72%), radial-gradient(26% 62% at 76% -12%, rgba(255, 236, 205, 0.17), transparent 72%), linear-gradient(180deg, transparent 96%, rgba(0, 0, 0, 0.42) 96%)",ink:"#f1eee8","ink-2":"rgba(241, 238, 232, 0.7)","ink-3":"rgba(241, 238, 232, 0.46)",line:"rgba(241, 238, 232, 0.14)",accent:"#c8b89a","accent-soft":"rgba(200, 184, 154, 0.14)","card-rule":"1px solid rgba(241, 238, 232, 0.22)","photo-frame":"0 0 0 22px #f4f1ea, 0 0 0 23px rgba(0, 0, 0, 0.6), 0 30px 70px rgba(0, 0, 0, 0.55)"},light:{...ae,bg:"#eceae5","bg-art":"radial-gradient(26% 62% at 24% -12%, rgba(255, 255, 255, 0.95), transparent 72%), radial-gradient(26% 62% at 76% -12%, rgba(255, 255, 255, 0.95), transparent 72%), linear-gradient(180deg, transparent 96%, rgba(40, 35, 25, 0.08) 96%)",ink:"#1c1c1b","ink-2":"rgba(28, 28, 27, 0.66)","ink-3":"rgba(28, 28, 27, 0.44)",line:"rgba(28, 28, 27, 0.12)",accent:"#7d6a4f","accent-soft":"rgba(125, 106, 79, 0.12)","card-rule":"1px solid rgba(28, 28, 27, 0.2)","photo-frame":"0 0 0 22px #ffffff, 0 0 0 23px rgba(40, 35, 25, 0.35), 0 26px 60px rgba(40, 35, 25, 0.22)"}},{id:"papier",name:"Papier",hint:"Schwarz auf Papier: Papierton mit feiner Struktur, schwarze Linien, Serifenschrift \u2013 wie gedruckt",ambient:"none",tiles:!0,shared:{...re,display:G("newsreader"),sans:G("inter"),"clock-weight":"400","clock-track":"-0.02em","card-radius":"0","label-weight":"700","label-track":"0.14em","photo-motion":"none","bar-h":"3px","bar-radius":"0","bar-fill":"var(--af-ink)","curve-w":"1.5","curve-area":"0"},dark:{...ie,bg:"#0d0c0b","bg-art":"url('data:image/svg+xml,%3Csvg xmlns=%22http://www.w3.org/2000/svg%22 width=%22220%22 height=%22220%22%3E%3Cfilter id=%22p%22%3E%3CfeTurbulence type=%22fractalNoise%22 baseFrequency=%220.8%22 numOctaves=%223%22 stitchTiles=%22stitch%22/%3E%3CfeColorMatrix values=%220 0 0 0 1 0 0 0 0 1 0 0 0 0 1 0.07 0 0 0 0%22/%3E%3C/filter%3E%3Crect width=%22100%25%22 height=%22100%25%22 filter=%22url(%23p)%22/%3E%3C/svg%3E')",ink:"#ffffff","ink-2":"rgba(255, 255, 255, 0.82)","ink-3":"rgba(255, 255, 255, 0.62)",line:"rgba(255, 255, 255, 0.45)",surface:"transparent",accent:"#ffffff","accent-soft":"rgba(255, 255, 255, 0.12)",cold:"#ffffff",alert:"#ffffff",good:"#ffffff",card:"transparent","card-tint":"transparent","card-border":"2px solid #ffffff","card-shadow":"none","card-filter":"none","colon-opacity":"1"},light:{...ae,bg:"#f7f3ea","bg-art":"url('data:image/svg+xml,%3Csvg xmlns=%22http://www.w3.org/2000/svg%22 width=%22220%22 height=%22220%22%3E%3Cfilter id=%22p%22%3E%3CfeTurbulence type=%22fractalNoise%22 baseFrequency=%220.8%22 numOctaves=%223%22 stitchTiles=%22stitch%22/%3E%3CfeColorMatrix values=%220 0 0 0 0.35 0 0 0 0 0.29 0 0 0 0 0.2 0.16 0 0 0 0%22/%3E%3C/filter%3E%3Crect width=%22100%25%22 height=%22100%25%22 filter=%22url(%23p)%22/%3E%3C/svg%3E')",ink:"#000000","ink-2":"rgba(0, 0, 0, 0.78)","ink-3":"rgba(0, 0, 0, 0.58)",line:"rgba(0, 0, 0, 0.4)",surface:"transparent",accent:"#000000","accent-soft":"rgba(0, 0, 0, 0.08)",cold:"#000000",alert:"#000000",good:"#000000",card:"transparent","card-tint":"transparent","card-border":"2px solid #000000","card-shadow":"none","card-filter":"none","colon-opacity":"1"}},{id:"eink",name:"E-Ink",hint:"F\xFCr E-Ink-Displays: ohne Bewegung und \xDCberg\xE4nge, kr\xE4ftige Schrift, Schwarz-Wei\xDF mit wenigen Graustufen, Fotos in Graustufen",ambient:"none",tiles:!0,still:!0,shared:{...re,display:G("inter"),sans:G("inter"),"clock-weight":"600","clock-track":"-0.03em","card-radius":"6px","label-weight":"700","label-track":"0.12em","photo-motion":"none","photo-filter":"grayscale(1) contrast(1.3)",still:"1","bar-h":"8px","bar-radius":"0","bar-fill":"var(--af-ink)","curve-w":"3.5","curve-area":"0"},light:{...ae,bg:"#ffffff","bg-art":"none",ink:"#000000","ink-2":"#333333","ink-3":"#666666",line:"#999999",surface:"#ffffff",accent:"#000000","accent-soft":"#e6e6e6",cold:"#000000",alert:"#000000",good:"#000000",card:"#ffffff","card-tint":"transparent","card-border":"2px solid #000000","card-shadow":"none","card-filter":"none",panel:"#ffffff",chip:"#ffffff",shadow:"none",veil:"rgba(255, 255, 255, 0.85)",mist:"transparent","colon-opacity":"1"},dark:{...ie,bg:"#000000","bg-art":"none",ink:"#ffffff","ink-2":"#cccccc","ink-3":"#999999",line:"#666666",surface:"#000000",accent:"#ffffff","accent-soft":"#333333",cold:"#ffffff",alert:"#ffffff",good:"#ffffff",card:"#000000","card-tint":"transparent","card-border":"2px solid #ffffff","card-shadow":"none","card-filter":"none",panel:"#000000",chip:"#000000",shadow:"none",veil:"rgba(0, 0, 0, 0.85)",mist:"transparent","colon-opacity":"1"}},{id:"artdeco",name:"Art d\xE9co",hint:"Gold auf Schwarz, Strahlen und doppelte Rahmen \u2013 Glanz der Zwanziger",ambient:"none",tiles:!0,shared:{...re,"card-clip":"polygon(14px 0, calc(100% - 14px) 0, 100% 14px, 100% calc(100% - 14px), calc(100% - 14px) 100%, 14px 100%, 0 calc(100% - 14px), 0 14px)",display:G("cormorant"),sans:G("outfit"),"clock-weight":"300","clock-track":"0.03em","card-radius":"0","label-weight":"500","label-track":"0.32em","label-color":"var(--af-accent)"},dark:{...ie,bg:"#0d0c0a","bg-art":"radial-gradient(circle at 50% 0%, transparent 0 16%, var(--af-bg) 16.2%), repeating-conic-gradient(from 90deg at 50% 0%, color-mix(in srgb, var(--af-accent) 45%, transparent) 0 0.6deg, transparent 0.6deg 6deg), repeating-conic-gradient(from -90deg at 50% 118%, rgba(201, 164, 92, 0.07) 0deg 1.2deg, transparent 1.2deg 7deg), radial-gradient(70% 60% at 50% 115%, rgba(201, 164, 92, 0.12), transparent 70%)",ink:"#efe6d2","ink-2":"rgba(239, 230, 210, 0.72)","ink-3":"rgba(239, 230, 210, 0.48)",line:"rgba(201, 164, 92, 0.22)",surface:"rgba(201, 164, 92, 0.04)",accent:"#c9a45c","accent-soft":"rgba(201, 164, 92, 0.14)",card:"rgba(13, 12, 10, 0.72)","card-border":"1px solid rgba(201, 164, 92, 0.6)","card-shadow":"inset 0 0 0 5px #0d0c0a, inset 0 0 0 6px rgba(201, 164, 92, 0.35)",glow:"0 0 22px rgba(201, 164, 92, 0.25)",colon:"var(--af-accent)","colon-opacity":"1"},light:{...ae,bg:"#f1eadb","bg-art":"radial-gradient(circle at 50% 0%, transparent 0 16%, var(--af-bg) 16.2%), repeating-conic-gradient(from 90deg at 50% 0%, color-mix(in srgb, var(--af-accent) 45%, transparent) 0 0.6deg, transparent 0.6deg 6deg), repeating-conic-gradient(from -90deg at 50% 118%, rgba(150, 110, 40, 0.08) 0deg 1.2deg, transparent 1.2deg 7deg), radial-gradient(70% 60% at 50% 115%, rgba(150, 110, 40, 0.1), transparent 70%)",ink:"#1a1712","ink-2":"rgba(26, 23, 18, 0.72)","ink-3":"rgba(26, 23, 18, 0.5)",line:"rgba(156, 122, 52, 0.3)",surface:"rgba(255, 255, 255, 0.4)",accent:"#9c7a34","accent-soft":"rgba(156, 122, 52, 0.12)",card:"rgba(250, 246, 236, 0.8)","card-border":"1px solid rgba(156, 122, 52, 0.7)","card-shadow":"inset 0 0 0 5px #f1eadb, inset 0 0 0 6px rgba(156, 122, 52, 0.4)",colon:"var(--af-accent)","colon-opacity":"1"}},{id:"terminal",name:"Terminal",hint:"Gr\xFCne Monitorschrift mit feinen Zeilen \u2013 wie ein Rechner aus den Achtzigern",ambient:"none",tiles:!0,shared:{...re,display:An,sans:An,"time-col":"calc(104px * var(--af-fs, 1))",wide:"0.72","clock-weight":"500","clock-track":"0","card-radius":"0","label-weight":"500","label-track":"0.12em","bar-h":"12px","bar-radius":"0","bar-mask":"repeating-linear-gradient(90deg, #000 0 6px, transparent 6px 9px)","curve-dash":"1 7","curve-w":"4","curve-area":"0"},dark:{...ie,bg:"#030805","bg-art":"repeating-linear-gradient(0deg, rgba(80, 255, 140, 0.035) 0 1px, transparent 1px 3px), radial-gradient(120% 90% at 50% 50%, transparent 58%, rgba(0, 0, 0, 0.65))",ink:"#7dff9b","ink-2":"rgba(125, 255, 155, 0.72)","ink-3":"rgba(125, 255, 155, 0.48)",line:"rgba(125, 255, 155, 0.2)",surface:"rgba(125, 255, 155, 0.04)",accent:"#c6ff7d","accent-soft":"rgba(198, 255, 125, 0.12)",cold:"#7de0ff",alert:"#ffb35c",good:"#7dff9b",card:"rgba(3, 8, 5, 0.6)","card-border":"1px solid rgba(125, 255, 155, 0.35)","card-shadow":"0 0 24px rgba(125, 255, 155, 0.06)",glow:"0 0 10px rgba(125, 255, 155, 0.45)","colon-opacity":"1"},light:{...ae,bg:"#eeeee4","bg-art":"repeating-linear-gradient(0deg, rgba(30, 80, 40, 0.04) 0 1px, transparent 1px 3px)",ink:"#173a22","ink-2":"rgba(23, 58, 34, 0.74)","ink-3":"rgba(23, 58, 34, 0.52)",line:"rgba(23, 58, 34, 0.22)",surface:"rgba(23, 58, 34, 0.04)",accent:"#2f7d3c","accent-soft":"rgba(47, 125, 60, 0.12)",card:"rgba(255, 255, 255, 0.45)","card-border":"1px solid rgba(23, 58, 34, 0.35)","card-shadow":"none","colon-opacity":"1"}},{id:"verspielt",name:"Verspielt",hint:"Runde Formen, fr\xF6hliche Farben, dicke Schrift \u2013 f\xFCrs Kinderzimmer und die Familienk\xFCche",ambient:"none",tiles:!0,shared:{...re,display:G("nunito"),sans:G("nunito"),"clock-weight":"800","clock-track":"-0.02em","card-radius":"34px","label-case":"none","label-track":"0","label-weight":"800","label-color":"var(--af-accent)","bar-h":"14px","bar-radius":"7px","curve-w":"5"},dark:{...ie,bg:"#1d1a33","bg-art":de("rgba(255, 111, 145, 0.32)","rgba(80, 200, 190, 0.26)","rgba(255, 179, 71, 0.24)"),ink:"#f6f1ff","ink-2":"rgba(246, 241, 255, 0.74)","ink-3":"rgba(246, 241, 255, 0.5)",line:"rgba(246, 241, 255, 0.12)",surface:"rgba(255, 255, 255, 0.06)",accent:"#ffb347","accent-soft":"rgba(255, 179, 71, 0.16)",cold:"#6fc8ff",good:"#6ee7a8",alert:"#ff7a8a",card:"rgba(255, 255, 255, 0.08)","card-border":"0 solid transparent","card-shadow":"0 10px 0 rgba(0, 0, 0, 0.22)",colon:"var(--af-accent)","colon-opacity":"1"},light:{...ae,bg:"#fff7ef","bg-art":de("rgba(255, 170, 150, 0.45)","rgba(140, 220, 200, 0.45)","rgba(190, 170, 255, 0.4)"),ink:"#3a2f4a","ink-2":"rgba(58, 47, 74, 0.74)","ink-3":"rgba(58, 47, 74, 0.5)",line:"rgba(58, 47, 74, 0.1)",surface:"rgba(255, 255, 255, 0.7)",accent:"#ff6f61","accent-soft":"rgba(255, 111, 97, 0.14)",cold:"#4aa3df",good:"#3fbf7f",alert:"#e5484d",card:"#ffffff","card-border":"0 solid transparent","card-shadow":"0 10px 0 rgba(58, 47, 74, 0.08)",colon:"var(--af-accent)","colon-opacity":"1"}},{id:"leitsystem",air:.75,name:"Leitsystem",hint:"Wie Wegweiser am Flughafen: Gelb auf Anthrazit, gro\xDFe klare Schrift \u2013 auch aus der Ferne lesbar",ambient:"none",tiles:!0,shared:{...re,display:G("inter"),sans:G("inter"),"clock-weight":"700","clock-track":"-0.02em","card-radius":"6px","label-weight":"800","label-track":"0.08em","bar-h":"10px","bar-radius":"0","bar-fill":"var(--af-accent)","curve-w":"4"},dark:{...ie,bg:"#1b1e21","bg-art":"linear-gradient(180deg, #ffc400 0 10px, transparent 10px)",ink:"#ffffff","ink-2":"rgba(255, 255, 255, 0.8)","ink-3":"rgba(255, 255, 255, 0.56)",line:"rgba(255, 255, 255, 0.16)",surface:"rgba(255, 255, 255, 0.06)",accent:"#ffc400","accent-soft":"rgba(255, 196, 0, 0.16)",cold:"#5fb4ff",good:"#4cd28a",alert:"#ff6b4a",card:"#25292d","card-border":"0 solid transparent","card-shadow":"none","label-color":"#ffc400",colon:"var(--af-accent)","colon-opacity":"1"},light:{...ae,bg:"#ececea","bg-art":"linear-gradient(180deg, #ffc400 0 10px, transparent 10px)",ink:"#141414","ink-2":"rgba(20, 20, 20, 0.76)","ink-3":"rgba(20, 20, 20, 0.54)",line:"rgba(20, 20, 20, 0.14)",surface:"rgba(255, 255, 255, 0.7)",accent:"#b88600","accent-soft":"rgba(255, 196, 0, 0.25)",cold:"#1f6fc4",good:"#1f8a4c",alert:"#d23f1f",card:"#ffffff","card-border":"0 solid transparent","card-shadow":"none","label-color":"#141414",colon:"var(--af-accent)","colon-opacity":"1"}},{id:"swiss",name:"Swiss Grid",hint:"Schweizer Typografie: strenges Raster, riesige Zahlen, Schwarz-Wei\xDF mit Signalrot",ambient:"none",shared:{...re,...Li,display:G("inter"),sans:G("inter"),"clock-weight":"800","clock-track":"-0.05em","label-case":"none","label-weight":"700","label-track":"0","label-color":"var(--af-accent)","card-rule":"4px solid currentColor","bg-size":"calc(100% / 12) 100%","bar-h":"2px","bar-radius":"0","bar-fill":"var(--af-ink)","curve-w":"1.5","curve-area":"0"},dark:{...ie,bg:"#0f0f0f","bg-art":"linear-gradient(90deg, rgba(255, 255, 255, 0.05) 1px, transparent 1px)",ink:"#f4f3ef","ink-2":"rgba(244, 243, 239, 0.74)","ink-3":"rgba(244, 243, 239, 0.5)",line:"rgba(244, 243, 239, 0.18)",surface:"transparent",accent:"#ff3321","accent-soft":"rgba(255, 51, 33, 0.16)",cold:"#f4f3ef",good:"#f4f3ef",alert:"#ff3321","colon-opacity":"1"},light:{...ae,bg:"#f4f3ef","bg-art":"linear-gradient(90deg, rgba(0, 0, 0, 0.06) 1px, transparent 1px)",ink:"#111111","ink-2":"rgba(17, 17, 17, 0.74)","ink-3":"rgba(17, 17, 17, 0.5)",line:"rgba(17, 17, 17, 0.16)",surface:"transparent",accent:"#e30613","accent-soft":"rgba(227, 6, 19, 0.1)",cold:"#111111",good:"#111111",alert:"#e30613","colon-opacity":"1"}},{id:"rams",name:"Rams",hint:"Wie Ger\xE4te von Dieter Rams: warmes Grau, ein orangener Akzent, Lautsprecher-Raster \u2013 ruhig und funktional",ambient:"none",tiles:!0,shared:{...re,"card-art":"radial-gradient(circle at 13px 13px, color-mix(in srgb, var(--af-ink) 38%, transparent) 0 2.5px, transparent 3.2px), radial-gradient(circle at calc(100% - 13px) 13px, color-mix(in srgb, var(--af-ink) 38%, transparent) 0 2.5px, transparent 3.2px), radial-gradient(circle at 13px calc(100% - 13px), color-mix(in srgb, var(--af-ink) 38%, transparent) 0 2.5px, transparent 3.2px), radial-gradient(circle at calc(100% - 13px) calc(100% - 13px), color-mix(in srgb, var(--af-ink) 38%, transparent) 0 2.5px, transparent 3.2px)",display:G("manrope"),sans:G("manrope"),"clock-weight":"300","clock-track":"-0.03em","card-radius":"16px","label-weight":"600","label-track":"0.12em","bg-size":"14px 14px"},dark:{...ie,bg:"#1e1e1c","bg-art":"radial-gradient(circle, rgba(255, 255, 255, 0.06) 1.3px, transparent 1.7px)",ink:"#eae8e2","ink-2":"rgba(234, 232, 226, 0.7)","ink-3":"rgba(234, 232, 226, 0.46)",line:"rgba(234, 232, 226, 0.12)",surface:"rgba(234, 232, 226, 0.05)",accent:"#ff6a13","accent-soft":"rgba(255, 106, 19, 0.16)",cold:"#8fb3c9",good:"#9cbf7a",alert:"#ff6a13",card:"#2a2a27","card-border":"1px solid rgba(234, 232, 226, 0.08)","card-shadow":"0 2px 0 rgba(0, 0, 0, 0.35)",colon:"var(--af-accent)","colon-opacity":"1"},light:{...ae,bg:"#d9d7d0","bg-art":"radial-gradient(circle, rgba(0, 0, 0, 0.08) 1.3px, transparent 1.7px)",ink:"#2b2a27","ink-2":"rgba(43, 42, 39, 0.7)","ink-3":"rgba(43, 42, 39, 0.48)",line:"rgba(43, 42, 39, 0.12)",surface:"rgba(255, 255, 255, 0.4)",accent:"#e85a0c","accent-soft":"rgba(232, 90, 12, 0.13)",cold:"#4f7c96",good:"#5c8a3f",alert:"#e85a0c",card:"#eceae4","card-border":"1px solid rgba(255, 255, 255, 0.7)","card-shadow":"0 2px 0 rgba(43, 42, 39, 0.12)",colon:"var(--af-accent)","colon-opacity":"1"}},{id:"lobby",air:1.5,name:"Lobby",hint:"Wie die Rezeption eines guten Hotels: Flaschengr\xFCn, doppelter Messingrahmen, viel Luft, feine Serifen \u2013 nur das N\xF6tigste",ambient:"none",shared:{...re,...Li,display:G("instrument"),sans:G("jakarta"),"text-digits":"own","clock-weight":"400","clock-track":"0","label-weight":"500","label-track":"0.32em","label-color":"var(--af-accent)"},dark:{...ie,bg:"#0c1611","bg-art":"linear-gradient(180deg, transparent 2%, color-mix(in srgb, var(--af-accent) 70%, transparent) 2% 2.2%, transparent 2.2% 2.9%, color-mix(in srgb, var(--af-accent) 40%, transparent) 2.9% 3.05%, transparent 3.05% 96.95%, color-mix(in srgb, var(--af-accent) 40%, transparent) 96.95% 97.1%, transparent 97.1% 97.8%, color-mix(in srgb, var(--af-accent) 70%, transparent) 97.8% 98%, transparent 98%), linear-gradient(90deg, transparent 16px, color-mix(in srgb, var(--af-accent) 70%, transparent) 16px 17px, transparent 17px 23px, color-mix(in srgb, var(--af-accent) 40%, transparent) 23px 24px, transparent 24px calc(100% - 24px), color-mix(in srgb, var(--af-accent) 40%, transparent) calc(100% - 24px) calc(100% - 23px), transparent calc(100% - 23px) calc(100% - 17px), color-mix(in srgb, var(--af-accent) 70%, transparent) calc(100% - 17px) calc(100% - 16px), transparent calc(100% - 16px)), radial-gradient(120% 90% at 50% 0%, rgba(195, 164, 107, 0.1), transparent 70%), linear-gradient(180deg, #0f1c15, #0a120e)",ink:"#efe6d6","ink-2":"rgba(239, 230, 214, 0.68)","ink-3":"rgba(239, 230, 214, 0.44)",line:"rgba(195, 164, 107, 0.22)",surface:"transparent",accent:"#c3a46b","accent-soft":"rgba(195, 164, 107, 0.12)",cold:"#a9bccb",good:"#a8bf9a",alert:"#d98c6a","card-rule":"1px solid rgba(195, 164, 107, 0.45)",colon:"var(--af-accent)","colon-opacity":"0.8"},light:{...ae,bg:"#f5f0e8","bg-art":"linear-gradient(180deg, transparent 2%, color-mix(in srgb, var(--af-accent) 70%, transparent) 2% 2.2%, transparent 2.2% 2.9%, color-mix(in srgb, var(--af-accent) 40%, transparent) 2.9% 3.05%, transparent 3.05% 96.95%, color-mix(in srgb, var(--af-accent) 40%, transparent) 96.95% 97.1%, transparent 97.1% 97.8%, color-mix(in srgb, var(--af-accent) 70%, transparent) 97.8% 98%, transparent 98%), linear-gradient(90deg, transparent 16px, color-mix(in srgb, var(--af-accent) 70%, transparent) 16px 17px, transparent 17px 23px, color-mix(in srgb, var(--af-accent) 40%, transparent) 23px 24px, transparent 24px calc(100% - 24px), color-mix(in srgb, var(--af-accent) 40%, transparent) calc(100% - 24px) calc(100% - 23px), transparent calc(100% - 23px) calc(100% - 17px), color-mix(in srgb, var(--af-accent) 70%, transparent) calc(100% - 17px) calc(100% - 16px), transparent calc(100% - 16px)), radial-gradient(120% 90% at 50% 0%, rgba(140, 109, 58, 0.07), transparent 70%)",ink:"#2a2420","ink-2":"rgba(42, 36, 32, 0.68)","ink-3":"rgba(42, 36, 32, 0.46)",line:"rgba(140, 109, 58, 0.22)",surface:"transparent",accent:"#8c6d3a","accent-soft":"rgba(140, 109, 58, 0.1)",cold:"#4d6a80",good:"#5a7a4d",alert:"#a8522e","card-rule":"1px solid rgba(140, 109, 58, 0.45)",colon:"var(--af-accent)","colon-opacity":"0.8"}},{id:"bilderbuch",name:"Bilderbuch",hint:"Wie ein Kinderbuch: H\xFCgel mit Sonne oder Mond und Sternen, Karten wie ausgeschnitten mit dicker Kontur",ambient:"none",tiles:!0,shared:{...re,display:G("fraunces"),sans:G("nunito"),"clock-weight":"800","clock-track":"-0.02em","card-radius":"22px","label-case":"none","label-track":"0","label-weight":"800","label-color":"var(--af-accent)","bar-h":"14px","bar-radius":"7px","curve-w":"5"},dark:{...ie,bg:"#1c2552","bg-art":"radial-gradient(circle at 62% 8%, #fff3c4 0 3.2%, transparent 3.5%), radial-gradient(circle at 20% 14%, #fff3c4 0 0.35%, transparent 0.5%), radial-gradient(circle at 48% 8%, #fff3c4 0 0.3%, transparent 0.45%), radial-gradient(circle at 66% 22%, #fff3c4 0 0.3%, transparent 0.45%), radial-gradient(circle at 8% 30%, #fff3c4 0 0.25%, transparent 0.4%), radial-gradient(ellipse 62% 15% at 18% 109%, #24603f 0 99%, transparent 100%), radial-gradient(ellipse 60% 38% at 92% 112%, #1d4f34 0 99%, transparent 100%)",ink:"#fff6e0","ink-2":"rgba(255, 246, 224, 0.8)","ink-3":"rgba(255, 246, 224, 0.56)",line:"rgba(255, 246, 224, 0.16)",surface:"rgba(255, 255, 255, 0.08)",accent:"#ffc94a","accent-soft":"rgba(255, 201, 74, 0.18)",cold:"#8cc8ff",good:"#7fdc8f",alert:"#ff8a6b",card:"#2b3670","card-border":"3px solid #fff6e0","card-shadow":"6px 6px 0 rgba(0, 0, 0, 0.4)",colon:"var(--af-accent)","colon-opacity":"1"},light:{...ae,bg:"#bfe4f2","bg-art":"radial-gradient(circle at 62% 8%, #ffd24a 0 3.6%, transparent 3.9%), radial-gradient(ellipse 9% 4.5% at 16% 15%, #ffffff 0 99%, transparent 100%), radial-gradient(ellipse 6% 4% at 21% 12%, #ffffff 0 99%, transparent 100%), radial-gradient(ellipse 62% 15% at 18% 109%, #9fd38a 0 99%, transparent 100%), radial-gradient(ellipse 60% 38% at 92% 112%, #7cc46e 0 99%, transparent 100%)",ink:"#2b2340","ink-2":"rgba(43, 35, 64, 0.76)","ink-3":"rgba(43, 35, 64, 0.54)",line:"rgba(43, 35, 64, 0.14)",surface:"rgba(255, 255, 255, 0.7)",accent:"#e8553a","accent-soft":"rgba(232, 85, 58, 0.14)",cold:"#2f7cc7",good:"#2f9a4e",alert:"#d93a3a",card:"#fffaf0","card-border":"3px solid #2b2340","card-shadow":"6px 6px 0 #2b2340",colon:"var(--af-accent)","colon-opacity":"1"}},{id:"saisonal",name:"Jahreszeiten",hint:"Wechselt von selbst: Fr\xFChling, Sommer, Herbst, Winter \u2013 und zu Weihnachten, Silvester, Valentinstag, Ostern und Halloween",ambient:"none",shared:{...re},dark:{...ie},light:{...ae}},{id:"hemma",name:"Hemma Glas",hint:"Passt zu Hemma: rauchige Milchglas-Kacheln \xFCber Fotos, Inter, T\xFCrkis als Akzent \u2013 folgt den Farben deines Hemma-Themes",ambient:"none",tiles:!0,shared:{...Dn},dark:{...ie,bg:"#1b1d20","bg-art":"radial-gradient(70% 80% at 18% 12%, rgba(120, 104, 86, 0.45), transparent 70%), radial-gradient(60% 70% at 92% 90%, rgba(60, 84, 96, 0.5), transparent 70%)",...ue("255, 255, 255"),"ink-2":"rgba(255, 255, 255, 0.78)","ink-3":"rgba(255, 255, 255, 0.54)",surface:"rgba(255, 255, 255, 0.08)",...Nn,card:"rgba(0, 0, 0, 0.24)","card-border":"0 solid transparent","card-filter":"blur(22px) saturate(1.4)","card-shadow":"none",panel:"rgba(32, 33, 36, 0.9)",chip:"rgba(0, 0, 0, 0.34)",veil:"rgba(12, 12, 14, 0.36)"},light:{...ae,bg:"#e9e6e1","bg-art":"radial-gradient(70% 80% at 18% 12%, rgba(255, 236, 210, 0.9), transparent 70%), radial-gradient(60% 70% at 92% 90%, rgba(190, 214, 222, 0.8), transparent 70%)",...ue("22, 24, 27"),"ink-2":"rgba(22, 24, 27, 0.68)","ink-3":"rgba(22, 24, 27, 0.46)",surface:"rgba(255, 255, 255, 0.55)",...Pn,card:"rgba(255, 255, 255, 0.5)","card-border":"0 solid transparent","card-filter":"blur(22px) saturate(1.4)","card-shadow":"0 8px 30px rgba(30, 30, 40, 0.08)",panel:"rgba(250, 249, 247, 0.94)",chip:"rgba(255, 255, 255, 0.7)",veil:"rgba(233, 230, 225, 0.45)"}},{id:"hemma_schlicht",name:"Hemma Schlicht",hint:"Passt zu Hemma: ruhige, flache Farbfl\xE4che ohne Glas, nachts dunkler \u2013 folgt den Farben deines Hemma-Themes",ambient:"none",tiles:!0,shared:{...Dn},dark:{...ie,bg:"#1e2023",...ue("244, 244, 245"),"ink-2":"rgba(244, 244, 245, 0.74)","ink-3":"rgba(244, 244, 245, 0.5)",surface:"#2a2d31",...Nn,card:"#2a2d31","card-border":"0 solid transparent","card-filter":"none","card-shadow":"none",panel:"rgba(42, 45, 49, 0.97)",chip:"rgba(42, 45, 49, 0.94)",veil:"rgba(30, 32, 35, 0.5)"},light:{...ae,bg:"#e6e2dc",...ue("27, 28, 30"),"ink-2":"rgba(27, 28, 30, 0.68)","ink-3":"rgba(27, 28, 30, 0.46)",surface:"#f2efeb",...Pn,card:"#f2efeb","card-border":"0 solid transparent","card-filter":"none","card-shadow":"none",panel:"rgba(242, 239, 235, 0.97)",chip:"rgba(242, 239, 235, 0.94)",veil:"rgba(230, 226, 220, 0.5)"}},{id:"ha_theme",name:"Wie mein HA-Theme",hint:"\xDCbernimmt Farben, Schrift und Ecken eines installierten Home-Assistant-Themes \u2013 live, wenn du das Theme \xE4nderst",ambient:"none",tiles:!0,shared:{...re,"card-radius":"18px","label-case":"none","label-track":"0","label-weight":"600","label-color":"var(--af-ink-2)"},dark:{...ie,"card-border":"0 solid transparent","card-shadow":"none"},light:{...ae,"card-border":"0 solid transparent","card-shadow":"none"}},...el],il=/^(#[0-9a-f]{3,8}|(rgba?|hsla?|hwb|lab|lch|oklab|oklch|color-mix|color)\(.*\)|[a-z]+)$/i,Hn=(a,i,e)=>{let t=i?a?.themes?.[i]:void 0;if(!t)return{colors:{}};let r={...t,...t.modes?.[e]},n=(m,g=0)=>{let v=r[m];if(typeof v!="string"||!v.trim())return;let y=/^var\(--([\w-]+)/.exec(v.trim());return y?g<5?n(y[1],g+1):void 0:v.trim()},s=(...m)=>m.map(g=>n(g)).find(g=>g&&il.test(g)),o=s("primary-background-color"),l=s("primary-text-color"),d=!!(o&&l),f=m=>m&&e==="light"&&!d?`color-mix(in srgb, ${m} 62%, #000)`:m,h={...d&&{bg:o,ink:l,card:s("ha-card-background","card-background-color")},accent:f(s("accent-color","primary-color")),good:f(s("hemma-color-green","success-color")),alert:f(s("hemma-color-red","error-color")),cold:f(s("hemma-color-ice"))};return{colors:Object.fromEntries(Object.entries(h).filter(([,m])=>m)),warn:f(s("hemma-color-orange","warning-color")),font:n("primary-font-family"),radius:/^\d+(\.\d+)?px$/.test(n("ha-card-border-radius")??"")?n("ha-card-border-radius"):void 0}},In=(a,i,e)=>a?.startsWith("hemma")?"Hemma":a==="ha_theme"?i||e?.theme:void 0,Rn={nordisch:{name:"Nordisch (k\xFChl, Fjordblau)",dark:{bg:"#2e3440",ink:"#eceff4",accent:"#88c0d0",card:"#3b4252",good:"#a3be8c",alert:"#bf616a",cold:"#81a1c1"},light:{bg:"#eceff4",ink:"#2e3440",accent:"#5e81ac",card:"#e5e9f0",good:"#6f8f55",alert:"#bf616a",cold:"#5e81ac"}},vampir:{name:"Vampir (Lila, Pink, Gr\xFCn)",dark:{bg:"#282a36",ink:"#f8f8f2",accent:"#bd93f9",card:"#343746",good:"#50fa7b",alert:"#ff5555",cold:"#8be9fd"},light:{bg:"#f8f8f2",ink:"#282a36",accent:"#7c5cc4",card:"#ffffff",good:"#2e9e4f",alert:"#d73a49",cold:"#2a8fb0"}},mocha:{name:"Mocha (Pastell)",dark:{bg:"#1e1e2e",ink:"#cdd6f4",accent:"#cba6f7",card:"#313244",good:"#a6e3a1",alert:"#f38ba8",cold:"#89b4fa"},light:{bg:"#eff1f5",ink:"#4c4f69",accent:"#8839ef",card:"#e6e9ef",good:"#40a02b",alert:"#d20f39",cold:"#1e66f5"}},retro:{name:"Retro (Senf, Rost, Oliv)",dark:{bg:"#282828",ink:"#ebdbb2",accent:"#fabd2f",card:"#3c3836",good:"#b8bb26",alert:"#fb4934",cold:"#83a598"},light:{bg:"#fbf1c7",ink:"#3c3836",accent:"#b57614",card:"#f2e5bc",good:"#79740e",alert:"#9d0006",cold:"#076678"}},nachtstadt:{name:"Nachtstadt (Neonblau)",dark:{bg:"#1a1b26",ink:"#c0caf5",accent:"#7aa2f7",card:"#24283b",good:"#9ece6a",alert:"#f7768e",cold:"#7dcfff"},light:{bg:"#e1e2e7",ink:"#3760bf",accent:"#2e7de9",card:"#d5d6db",good:"#587539",alert:"#f52a65",cold:"#007197"}}},dr=[[0,235],[5,255],[7,25],[10,45],[13,195],[17,32],[19,320],[21,255],[24,235]],On=a=>{let i=a.getHours()+a.getMinutes()/60,e=dr.findIndex(([l])=>l>i),[t,r]=dr[e-1],[n,s]=dr[e],o=(s-r+540)%360-180;return(r+o*((i-t)/(n-t))+360)%360},al={"ink-2":6.5,"ink-3":4.2,accent:3.6},Gt=a=>{if(!a)return null;let i=a.trim(),e=/^#([0-9a-f]{3,8})$/i.exec(i);if(e){let r=e[1];r.length<=4&&(r=[...r].map(s=>s+s).join(""));let n=s=>parseInt(r.slice(s,s+2),16);return[n(0),n(2),n(4),r.length===8?n(6)/255:1]}if(e=/^rgba?\(([^)]+)\)$/.exec(i),!e)return null;let t=e[1].split(/[\s,/]+/).filter(Boolean).map(parseFloat);return t.length>=3&&t.every(Number.isFinite)?[t[0],t[1],t[2],t[3]??1]:null},Ln=([a,i,e])=>{let t=r=>(r/=255)<=.03928?r/12.92:((r+.055)/1.055)**2.4;return .2126*t(a)+.7152*t(i)+.0722*t(e)},rl=(a,i)=>[0,1,2].map(e=>a[e]*a[3]+i[e]*(1-a[3])).concat(1),pr=(a,i)=>{let e=Gt(a),t=Gt(i);if(!e||!t)return null;let[r,n]=[Ln(rl(e,t)),Ln(t)].sort((s,o)=>o-s);return(r+.05)/(n+.05)},hr=a=>{let i=a.bg;if(!Gt(i))return a;let e={...a},t=Gt(a.ink)??[0,0,0,1],r=(pr(a.ink,i)??21)*.92;for(let[n,s]of Object.entries(al)){let o=Math.min(s,r),l=Gt(a[n]);if(!l||(pr(a[n],i)??99)>=o)continue;let[d,f,h,m]=l;for(let v=0;v<60&&(pr(`rgba(${d}, ${f}, ${h}, ${m})`,i)??99)<o;v++)m<1?m=Math.min(1,+(m+.02).toFixed(2)):[d,f,h]=[d,f,h].map((y,k)=>y+(t[k]-y)*.06);let g=(v,y)=>t[y]>v?Math.ceil(v):Math.floor(v);[d,f,h]=[d,f,h].map(g),e[n]=m<1?`rgba(${d}, ${f}, ${h}, ${m})`:`#${[d,f,h].map(v=>v.toString(16).padStart(2,"0")).join("")}`}return e};for(let a of Re)a.dark=hr(a.dark),a.light=hr(a.light);var nl=new Set(["verspielt","bilderbuch","arcade"]),sl=new Set(["galerie","lobby","papier","editorial"]),ol=(a,i)=>{if(a?.chart_motion)return a.chart_motion;if(a?.count_up===!1)return"off";let e=i??a?.theme??"",t=gr[e]??e;return nl.has(t)?"spring":sl.has(t)?"fade":"soft"},ll={soft:{},spring:{bar:"af-grow 1.1s cubic-bezier(0.34, 1.56, 0.64, 1) both",curve:"af-reveal 1.1s cubic-bezier(0.34, 1.3, 0.64, 1) both",ring:"af-sweep 1.1s cubic-bezier(0.34, 1.45, 0.64, 1) both",card:"af-card-in 1.1s cubic-bezier(0.34, 1.4, 0.64, 1) both"},fade:{bar:"af-fade 1.1s ease both",curve:"af-fade 1.1s ease both",ring:"af-fade 1.1s ease both",dot:"af-show 1.1s ease both",card:"af-fade 1.1s ease both"},off:{bar:"none",curve:"none",ring:"none",dot:"none",card:"none"}},Hi=1.1,Ii=(a,i,e)=>{let t={...a?.motion,...i?.motion},r=Number(t.duration);return{style:i?.motion?.style??ol(a,e),duration:Number.isFinite(r)&&r>0?Math.max(.2,Math.min(5,r)):Hi,strength:t.strength??"normal",stagger:t.stagger??"soft",highlight:t.highlight??"glow",count:t.count??"all",when:t.when??"always"}},Fn=a=>{let i=ll[a.style],e=a.duration/Hi,t=a.style==="off",r=t||a.stagger==="off"?0:a.stagger==="strong"?140:70;return{"--af-bar-anim":i.bar,"--af-curve-anim":i.curve,"--af-ring-anim":i.ring,"--af-dot-anim":i.dot,"--af-card-anim":r?i.card:"none","--af-tempo":e===1?void 0:String(e),"--af-from":a.strength==="subtle"?"0.65":void 0,"--af-rise":a.strength==="subtle"?"6px":a.strength==="strong"?"28px":void 0,"--af-card-scale":a.strength==="strong"?"0.94":void 0,"--af-stagger":`${Math.round(r*e)}ms`,"--af-glide":!t&&a.when==="always"?`${(.9*e).toFixed(2)}s`:"0s"}},yp=Re.filter(a=>!a.hidden).map(({id:a,name:i,hint:e,ambient:t,tiles:r,flap:n})=>({id:a,name:i,hint:e,ambient:t,tiles:r,flap:n})),cl=new Set(["signature","glass","aurora","softui","verspielt","bilderbuch","boho","daheim","wohnapp","axel","hemma","hemma_schlicht","ha_theme"]),dl=new Set(["editorial","swiss","rams","galerie","papier","klartext","lobby"]),Bn=(a,i)=>i==="bar"||i==="float"||i==="line"?i:cl.has(a??"")||(a??"").startsWith("saison")?"float":dl.has(a??"")?"line":"bar",Wn=a=>{let i=gr[a??""]??a;return Re.find(e=>e.id===(i==="saisonal"?mr(new Date):i))?.air??1},qn=(a,i)=>i===1?a:{...a,padX:Math.round(a.padX*i),padY:Math.round(a.padY*i)},gr={gold:"ruhig",minimal:"klar",weissgold:"ruhig",pastell:"wohnapp",tonal:"wohnapp",kacheln:"daheim",zeitung:"editorial",weihnachten:"saisonal",natur:"landhaus",glanz:"glass",millennium:"glass",handheld:"pixel",rgb:"arcade"},pl="signature",Un=a=>{let i=gr[a??""]??a;return{theme:Re.some(e=>e.id===i)?i:pl,light:a==="weissgold"}},fr=a=>Object.entries(a).map(([i,e])=>`--af-${i}: ${e};`).join(`
    `),br=a=>{let i=/^"(Ambiframe [^"]+)"/.exec(a??"");return i?`"${Xa(i[1])}"`:""},ur=a=>{if(a["num-font"]||a["text-digits"]==="own")return a;let i=br(a.display);return i?{...a,sans:`${i}, ${a.sans}`,"sans-plain":a.sans}:a},hl=Re.map(a=>`
  :host([theme="${a.id}"]) {
    ${fr(ur({...a.shared,...a.dark}))}
  }
  :host([theme="${a.id}"][mode="light"]) {
    ${fr(ur({...a.shared,...a.light}))}
  }`).join(`
`),jn=[L`
    :host {
      --af-ease: cubic-bezier(0.22, 0.8, 0.24, 1);
      --af-ease-io: cubic-bezier(0.65, 0, 0.35, 1);
      --af-ease-soft: cubic-bezier(0.45, 0, 0.25, 1);
    }
  `,Ot(`:host { ${fr(ur({...re,...hr(ie)}))} }`),Ot(hl),L`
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
  `],xp=L`
  .onphoto {
    --af-ink: #ffffff;
    --af-ink-2: rgba(255, 255, 255, var(--af-c2, 0.78));
    --af-ink-3: rgba(255, 255, 255, var(--af-c3, 0.55));
    --af-line: rgba(255, 255, 255, 0.16);
    --af-surface: rgba(10, 10, 10, 0.28);
    --af-cold: #b8d0e6;
  }
`,wp=L`
  .night {
    --af-bg-art: none;
    --af-cover-1: transparent;
    --af-cover-2: transparent;
    --af-cover-3: transparent;
    --af-cover-tint: transparent;
    --af-card: rgba(106, 82, 52, 0.06);
    --af-card-filter: none;
    --af-card-shadow: none;
    --af-card-border: 1px solid rgba(106, 82, 52, 0.2);
    --af-bg: #000;
    --af-ink: #6a5234;
    --af-ink-2: #4d3b24;
    --af-ink-3: #3a2c1a;
    --af-accent: #6a5234;
    --af-line: rgba(106, 82, 52, 0.2);
    --af-surface: rgba(106, 82, 52, 0.06);
  }
`,Kt=L`
/* E-Ink (--af-still: 1): keine Animationen und Übergänge – jedes Zwischenbild zeichnet den Bildschirm neu */
@container style(--af-still: 1) {
  *,
  *::before,
  *::after {
    animation: none !important;
    transition: none !important;
  }
}
`,F=[Kt,L`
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
  :host {
    display: block;
    box-sizing: border-box;
    width: 100%;
    height: 100%;
    color: var(--af-ink);
    font-family: var(--af-sans);
    -webkit-font-smoothing: antialiased;
  }
  /* Ziffern in der Schrift des Stils für Uhr und Titel, Wörter in der Textschrift (LED-Stile: ganz Textschrift) */
  .num {
    font-family: var(--af-num-font, var(--af-sans));
    font-variant-numeric: tabular-nums lining-nums;
  }
  .display {
    font-family: var(--af-display);
    font-weight: var(--af-clock-weight);
    letter-spacing: var(--af-clock-track);
    font-optical-sizing: auto;
    /* Leuchten (Neon, LED) – nur in Stilen, die es setzen */
    text-shadow: var(--af-glow, none);
  }
  /* Überschriften: Form kommt vom Stil (Versalien gesperrt oder z. B. farbig im Satzbau) */
  .label {
    font-size: calc(16px * var(--af-fs, 1));
    letter-spacing: var(--af-label-track, 0.16em);
    text-transform: var(--af-label-case, uppercase);
    color: var(--af-label-color, var(--af-ink-3));
    font-weight: var(--af-label-weight, 500);
    font-family: var(--af-label-font, inherit);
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
`],je=L`
  :host {
    display: flex;
    flex-direction: column;
    justify-content: var(--af-valign, flex-start);
    align-items: var(--af-align, flex-start);
    text-align: var(--af-text-align, left);
  }
`;var fl=[[.65,1],[.45,.94],[.35,.88],[.3,.82]],ul=a=>{let i=/^([^\d]*?)([-−]?)(\d+(?:[.,]\d+)?)([^\d]*)$/s.exec(a);if(!i)return null;let[,e,t,r,n]=i,s=/[.,]/.exec(r)?.[0]??"",o=s?r.length-r.indexOf(s)-1:0;return o===3?null:{pre:e,post:n,sep:s,decimals:o,minus:t||"-",value:(t?-1:1)*parseFloat(r.replace(",","."))}},V=class extends we{constructor(){super(...arguments);this.options={};this.counts=new WeakMap}watched(){return[]}updated(e){super.updated?.(e),this.fitToBox(),this.countUp()}countUp(){let e=this.ctx;if(!e||e.still||e.ticker===!1||document.hidden||matchMedia("(prefers-reduced-motion: reduce)").matches)return;let t=e.motion??Ii(e.config?.design,void 0,e.theme),r=t.style==="soft"||t.style==="spring",n=this.renderRoot.querySelectorAll(".big.num, .v.num, .now.num, .val.num");if(!n.length)return;let s=t.duration*1e3,o;for(let l of n){let d=[...l.childNodes].find($=>$.nodeType===Node.TEXT_NODE&&/\d/.test($.data)),f=this.counts.get(l);if(!d||d.data===f?.last)continue;cancelAnimationFrame(f?.raf??0),clearTimeout(f?.safety);let h=d.data,m=ul(h),g=r&&(t.count==="all"||t.count==="big"&&!l.classList.contains("val"));f&&m&&m.value!==f.value&&t.style!=="off"&&this.highlight(l,m.value>f.value,t,f);let y=f?f.value:m?e.calm?m.value:m.value*(t.strength==="subtle"?.65:0):0;if(!m||!g||m.value===y||f&&t.when==="page"){this.counts.set(l,{...f,last:h,value:m?.value??y,raf:0});continue}if(o===void 0){let $=getComputedStyle(this),H=(parseFloat($.getPropertyValue("--af-i"))||0)*(parseFloat($.getPropertyValue("--af-stagger"))||0);o=f?0:Math.max(0,(e.motionAt??0)+H-performance.now())}let k={last:h,value:y,raf:0,trend:f?.trend};this.counts.set(l,k),k.safety=window.setTimeout(()=>{cancelAnimationFrame(k.raf),k.value=m.value,k.last=d.data=h},o+s+300);let C=performance.now()+o,T=Math.min(1,Math.abs(m.value-y)/Math.max(Math.abs(m.value),Math.abs(y),1e-9)),z=t.style==="spring"?1.2*T:0,x=$=>1+(z+1)*($-1)**3+z*($-1)**2,_=$=>{let H=Math.max(0,Math.min(1,($-C)/s));k.value=y+(m.value-y)*x(H);let w=Math.abs(k.value).toFixed(m.decimals).replace(".",m.sep||".");k.last=d.data=H===1?h:`${m.pre}${k.value<0?m.minus:""}${w}${m.post}`,H<1&&(k.raf=requestAnimationFrame(_))};_(performance.now())}}highlight(e,t,r,n){if(r.highlight==="glow"||r.highlight==="both"){let s=getComputedStyle(e).getPropertyValue("--af-accent").trim()||"currentColor",o=r.strength==="subtle"?8:r.strength==="strong"?28:16;e.animate?.([{color:s,textShadow:`0 0 ${o}px ${s}`},{}],{duration:1800*(r.duration/Hi),easing:"ease-out"})}if(r.highlight==="arrow"||r.highlight==="both"){let s=e;clearTimeout(n.trend),s.dataset.trend="",delete s.dataset.trend,s.offsetWidth,s.dataset.trend=t?"up":"down",n.trend=window.setTimeout(()=>delete s.dataset.trend,6e3)}}fitToBox(){if(this.style.removeProperty("--af-dense"),this.style.removeProperty("--af-fs"),!this.clientHeight||this.scrollHeight<=this.clientHeight+2)return;let e=parseFloat(getComputedStyle(this).getPropertyValue("--af-fs"))||1;for(let[t,r]of fl)if(this.style.setProperty("--af-dense",String(t)),this.style.setProperty("--af-fs",String(e*r)),this.scrollHeight<=this.clientHeight+2)return}shouldUpdate(e){if(e.size===1&&e.has("hass")){let t=e.get("hass");return!t||!this.hass?!0:this.watched().some(r=>r&&t.states[r]!==this.hass.states[r])}return!0}};V.properties={hass:{attribute:!1},options:{attribute:!1},ctx:{attribute:!1}},V.styles=F;var Y=class extends V{connectedCallback(){super.connectedCallback();let i=()=>{let e=6e4-Date.now()%6e4+50;this.tickTimer=window.setTimeout(()=>{this.requestUpdate(),i()},e)};i()}disconnectedCallback(){super.disconnectedCallback(),clearTimeout(this.tickTimer)}},O=(a,i)=>{customElements.get(a)||customElements.define(a,i)};var ml=/(\*\*[^*]+\*\*|__[^_]+__|\*[^*\s][^*]*\*|_[^_\s][^_]*_|`[^`]+`|\[mdi:[a-z0-9-]+\])/g,kt=a=>a.split(ml).filter(i=>i!=="").map(i=>/^(\*\*|__).+\1$/.test(i)?c`<strong>${i.slice(2,-2)}</strong>`:/^`.+`$/.test(i)?c`<code>${i.slice(1,-1)}</code>`:/^\[mdi:[a-z0-9-]+\]$/.test(i)?U(i.slice(1,-1),"md-ic"):/^([*_]).+\1$/.test(i)?c`<em>${i.slice(1,-1)}</em>`:i),Yn=a=>{let i=[],e=()=>i[i.length-1];for(let t of a.replace(/\r/g,"").split(`
`)){let r=t.trimEnd(),n;if(!r.trim())i.push({kind:"p",lines:[]});else if(n=r.match(/^(#{1,3})\s+(.*)$/))i.push({kind:"h",level:n[1].length,text:n[2]});else if(/^\s*(---+|\*\*\*+)\s*$/.test(r))i.push({kind:"hr"});else if(n=r.match(/^\s*[-*•]\s+(.*)$/)){let s=e();s?.kind==="ul"?s.items.push(n[1]):i.push({kind:"ul",items:[n[1]]})}else if(n=r.match(/^\s*\d+[.)]\s+(.*)$/)){let s=e();s?.kind==="ol"?s.items.push(n[1]):i.push({kind:"ol",items:[n[1]]})}else{let s=e();s?.kind==="p"?s.lines.push(r):i.push({kind:"p",lines:[r]})}}return c`<div class="md">
    ${i.map(t=>{switch(t.kind){case"h":return t.level===1?c`<h1 class="display">${kt(t.text)}</h1>`:t.level===2?c`<h2 class="display">${kt(t.text)}</h2>`:c`<h3>${kt(t.text)}</h3>`;case"hr":return c`<hr />`;case"ul":return c`<ul>
            ${t.items.map(r=>c`<li>${kt(r)}</li>`)}
          </ul>`;case"ol":return c`<ol>
            ${t.items.map(r=>c`<li>${kt(r)}</li>`)}
          </ol>`;default:return t.lines.length?c`<p>${t.lines.map((r,n)=>c`${n?c`<br />`:u}${kt(r)}`)}</p>`:u}})}
  </div>`},Xn=L`
  .md > :first-child {
    margin-top: 0;
  }
  .md > :last-child {
    margin-bottom: 0;
  }
  .md h1 {
    font-size: 2.1em;
    line-height: 1.05;
    margin: 0 0 0.4em;
    font-weight: var(--af-clock-weight);
  }
  .md h2 {
    font-size: 1.5em;
    line-height: 1.1;
    margin: 0.9em 0 0.35em;
    font-weight: var(--af-clock-weight);
  }
  .md h3 {
    font-size: 0.7em;
    letter-spacing: 0.16em;
    text-transform: uppercase;
    font-weight: 500;
    color: var(--af-ink-3);
    margin: 1.2em 0 0.5em;
  }
  .md p {
    margin: 0 0 0.7em;
  }
  .md ul,
  .md ol {
    margin: 0 0 0.7em;
    padding-left: 1.2em;
  }
  .md li {
    margin: 0.25em 0;
  }
  .md li::marker {
    color: var(--af-accent);
  }
  .md strong {
    color: var(--af-ink);
    font-weight: 600;
  }
  .md em {
    color: var(--af-accent);
    font-style: normal;
  }
  .md code {
    font-family: ui-monospace, Menlo, monospace;
    font-size: 0.85em;
    background: var(--af-surface);
    padding: 0.1em 0.35em;
    border-radius: 6px;
  }
  .md hr {
    border: 0;
    border-top: 1px solid var(--af-line);
    margin: 0.9em 0;
  }
  .md .md-ic {
    width: 1.05em;
    height: 1.05em;
    vertical-align: -0.15em;
    color: var(--af-accent);
  }
`;var Qn=a=>typeof a=="string"&&(a.includes("{{")||a.includes("{%")),$t=new Map,Jn=(a,i,e)=>{let t=$t.get(i);if(!t){let n={listeners:new Set};t=n,$t.set(i,n);let s=o=>{n.last=o,n.listeners.forEach(l=>l(o))};n.unsub=a.connection.subscribeMessage(o=>s(o.error!==void 0?{error:o.error}:{value:o.result}),{type:"ambiframe/template/subscribe",template:i}).catch(o=>{$t.get(i)===n&&$t.delete(i),s({error:o?.message??p("Vorlage nicht verf\xFCgbar")})})}let r=t;return clearTimeout(r.closeTimer),r.listeners.add(e),r.last&&e(r.last),()=>{r.listeners.delete(e),!r.listeners.size&&(r.closeTimer=window.setTimeout(()=>{r.listeners.size||$t.get(i)!==r||($t.delete(i),r.unsub?.then(n=>n?.()))},3e3))}},es=a=>a==null?"":typeof a=="number"?a.toLocaleString(ee(),{useGrouping:!1,maximumFractionDigits:10}):typeof a=="boolean"?a?p("ja"):p("nein"):Array.isArray(a)?a.map(es).join(", "):typeof a=="object"?JSON.stringify(a):String(a),gl=a=>{if(typeof a=="boolean")return a;if(typeof a=="number")return a!==0;let i=String(a??"").trim().toLowerCase();if(["true","on","yes","ja","home","open"].includes(i))return!0;let e=Number(i);return i!==""&&Number.isFinite(e)?e!==0:!1},lt=class{constructor(i){this.host=i;i.addController(this)}set(i,e){if(!i||!Qn(e)){this.key&&this.clear();return}e!==this.key&&(this.clear(),this.key=e,this.stop=Jn(i,e,t=>{this.result=t,this.host.requestUpdate()}))}text(i){if(!Qn(i))return i==null?"":String(i);if(this.result)return this.result.error!==void 0?`\u26A0 ${this.result.error}`:es(this.result.value)}clear(){this.stop?.(),this.stop=void 0,this.key=void 0,this.result=void 0}hostConnected(){this.host.requestUpdate()}hostDisconnected(){this.clear()}},bl=new EventTarget,Zt=new Map,ts=(a,i)=>(Zt.has(i)||(Zt.set(i,!1),Jn(a,i,e=>{let t=e.error===void 0&&gl(e.value);Zt.get(i)!==t&&(Zt.set(i,t),bl.dispatchEvent(new Event("change")))})),Zt.get(i)??!1);var R=(a,i=1)=>{let e=typeof a=="number"?a:parseFloat(String(a));return Number.isFinite(e)?e.toLocaleString(ee(),{minimumFractionDigits:i,maximumFractionDigits:i}):"\u2013"},q=a=>a.toLocaleTimeString(ee(),{hour:"2-digit",minute:"2-digit"}),ss=(a,i="long")=>i==="long"?a.toLocaleDateString(ee(),{weekday:"long",day:"numeric",month:"long"}):a.toLocaleDateString(ee(),{weekday:"short",day:"numeric",month:"short"}),Xt=a=>a.toLocaleDateString(ee(),{weekday:"short"}).replace(".",""),Tt=a=>{let i=new Date(a);return i.setHours(0,0,0,0),i},se=a=>Math.round((Tt(a).getTime()-Tt(new Date).getTime())/864e5),ke=a=>[p("heute"),p("morgen"),p("\xFCbermorgen")][se(a)]??a.toLocaleDateString(ee(),{weekday:"long"}),ct=a=>{let i=Math.max(1,Math.round(a/6e4));return i<60?`${i} min`:`${Math.floor(i/60)}:${String(i%60).padStart(2,"0")} h`},os=a=>typeof a=="number"?["N","NO","O","SO","S","SW","W","NW"][Math.round(a/45)%8]:String(a??""),Q=a=>{if(!a)return null;let i=new Date(String(a).replace(" ","T"));return Number.isNaN(i.getTime())?null:i},B=(a,i)=>i?a?.states[i]:void 0,ve=(a,i,e)=>{let t=B(a,i);if(t)return e?t.attributes?.[e]:t.state},oe=(a,i,e)=>{let t=parseFloat(String(ve(a,i,e)));return Number.isFinite(t)?t:null},ce=(a,i)=>B(a,i)?.attributes.friendly_name??i??"",Ge=a=>!!a&&a.state!=="unavailable"&&a.state!=="unknown",Oe=(a,i)=>{let e=a.entities?.[i],t=e?.area_id??(e?.device_id?a.devices?.[e.device_id]?.area_id:void 0);return t?a.areas?.[t]?.name:void 0},is=a=>{let i=a?.match(/^(\d{1,2}):(\d{2})$/);return i?Number(i[1])*60+Number(i[2]):null};function Ve(a,i,e){switch(i.condition){case"and":return(i.conditions??[]).every(t=>Ve(a,t,e));case"or":return(i.conditions??[]).some(t=>Ve(a,t,e));case"not":return!(i.conditions??[]).some(t=>Ve(a,t,e));case"display":return!e?.display||!i.displays?.length||i.displays.includes(e.display);case"orientation":return!e?.orientation||e.orientation===i.orientation;case"template":return!!a&&!!i.value_template&&ts(a,i.value_template);case"changed":{let t=B(a,i.entity);if(!t)return!1;let r=i.state===void 0||i.state===""?null:(Array.isArray(i.state)?i.state:[i.state]).map(String);return r&&!r.includes(t.state)?!1:Date.now()-new Date(t.last_changed).getTime()<=(Number(i.minutes)||10)*6e4}}if(i.condition==="time"){let t=new Date().getHours()*60+new Date().getMinutes(),r=is(i.after),n=is(i.before);return r!==null&&n!==null&&r>n?t>=r||t<n:(r===null||t>=r)&&(n===null||t<n)}if(!a)return!0;switch(i.condition){case"state":case"not_state":{let t=String(ve(a,i.entity,i.attribute)),r=(Array.isArray(i.state)?i.state:[i.state]).map(String).includes(t);return i.condition==="state"?r:!r}case"numeric":{let t=oe(a,i.entity,i.attribute);return t===null?!1:(i.above===void 0||t>i.above)&&(i.below===void 0||t<i.below)}case"any_state":{let t=(Array.isArray(i.state)?i.state:[i.state]).map(String);return(i.entities??[]).some(r=>t.includes(String(a.states[r]?.state)))}case"within_days":{let t=Q(ve(a,i.entity,i.attribute??(i.entity.startsWith("calendar.")?"start_time":void 0)));if(!t)return!1;let r=se(t);return r>=0&&r<=i.days}default:return!0}}var Mt=(a,i,e)=>!i?.length||i.every(t=>Ve(a,t,e)),yr=(a,i,e)=>{if(!i)return null;let t=Q(ve(a,i,i.startsWith("calendar.")?"start_time":void 0));if(!t)return null;let r=se(t);return r>=0&&r<=e?t:null},vl={minor:["Warnung","warn"],moderate:["Markante Warnung","warn"],severe:["Unwetter","bad"],extreme:["Extrem","bad"]},Ri=["minor","moderate","severe","extreme"],yl=a=>{let i=String(a??"").toLowerCase();return Ri.includes(i)?i:"moderate"},xl=(a,i)=>{let e=a?.entities,t=e?.[i]?.device_id,r=/_(\d+)$/.exec(i)?.[1];if(!e||!t||!r)return{};let n={};for(let s of Object.values(e)){if(s.device_id!==t||s.entity_id===i||!s.entity_id.startsWith("sensor.")||!s.entity_id.endsWith(`_${r}`))continue;let o=`${s.translation_key??""} ${s.entity_id}`,l=/headline|uberschrift|ueberschrift/.test(o)?"headline":/sender|absender/.test(o)?"sender":/severity|schweregrad/.test(o)?"severity":/description|beschreibung/.test(o)?"description":/recommended|instruction|empfehlung/.test(o)?"instruction":/expires|ablauf|gultig_bis/.test(o)?"expires":/affected|betroffen/.test(o)?"areas":/url|informationen|web/.test(o)?"url":"",d=a.states[s.entity_id];l&&d&&Ge(d)&&(n[l]=d.state)}return n},ls=(a,i)=>Object.values(a?.states??{}).filter(e=>i?.length?i.includes(e.entity_id)||a.entities?.[e.entity_id]?.platform==="nina":e.entity_id.startsWith("binary_sensor.")&&(e.attributes.device_class==="safety"||e.attributes.headline!==void 0)||e.attributes.warning_count!==void 0||a.entities?.[e.entity_id]?.platform==="nina").map(e=>e.entity_id),xr=(a,i)=>{let e=a?.states??{},t=i?.length?i:Object.keys(e),r=[],n=new Set,s=l=>{let d=l.headline.toLowerCase().replace(/\s+/g," ").trim();!d||n.has(d)||(n.add(d),r.push(l))},o=l=>l==null||l===""?void 0:String(l).trim();for(let l of t){let d=e[l];if(!d||!Ge(d))continue;let f=d.attributes;if(l.startsWith("binary_sensor.")&&d.state==="on"){let h=f.headline?{}:xl(a,l),m=f.headline??h.headline,g=m??(i?.length?f.friendly_name:void 0);if(!g||!(i?.length||m))continue;s({headline:String(g),level:yl(f.severity??h.severity),start:Q(f.start??f.onset),end:Q(f.expires??h.expires),description:o(f.description??h.description),instruction:o(f.recommended_actions??f.instruction??h.instruction),sender:o(f.sender??h.sender),source:"nina",areas:o(f.affected_areas??h.areas),url:o(f.web??h.url)})}else if(l.startsWith("sensor.")&&Number(f.warning_count)>0)for(let h=1;h<=Number(f.warning_count);h++){let m=f[`warning_${h}_headline`]??f[`warning_${h}_name`];m&&s({headline:String(m),level:Ri[Number(f[`warning_${h}_level`])-1]??"moderate",start:Q(f[`warning_${h}_start`]),end:Q(f[`warning_${h}_end`]),description:o(f[`warning_${h}_description`]),instruction:o(f[`warning_${h}_instruction`]),sender:"Deutscher Wetterdienst",source:"dwd",event:o(f[`warning_${h}_name`]),areas:o(f.region_name),color:o(f[`warning_${h}_color`]),params:Object.entries(f[`warning_${h}_parameters`]??{}).map(([g,v])=>`${g}: ${String(v).replace(/\[(.+?)\]/g,"$1")}`)})}}return r.sort((l,d)=>Ri.indexOf(d.level)-Ri.indexOf(l.level))},cs=a=>{let i=e=>`${ke(e)} ${q(e)}`;return a.start&&a.end?se(a.start)===se(a.end)?`${ke(a.start)} ${q(a.start)} \u2013 ${q(a.end)}`:`${i(a.start)} \u2013 ${i(a.end)}`:a.start?p("ab {when}",{when:i(a.start)}):a.end?p("bis {when}",{when:i(a.end)}):""},Oi=a=>{let[i,e]=vl[a.level];return[p(i),e]},wr=a=>a?`https://brands.home-assistant.io/_/${a==="dwd"?"dwd_weather_warnings":"nina"}/icon.png`:void 0,wl=(a,i)=>xr(a,i).map(e=>{let[t,r]=Oi(e),n=e.headline.replace(/\s+/g," ").trim().slice(0,160),s=d=>`${ke(d)} ${q(d)}`,o=[e.description,e.instruction].filter(Boolean).join(`

`).slice(0,1200),l=[{name:p("Stufe"),value:t},...e.sender?[{name:p("Sender"),value:e.sender}]:[],...e.start?[{name:p("G\xFCltig ab"),value:s(e.start)}]:[],...e.end?[{name:p("G\xFCltig bis"),value:s(e.end)}]:[]];return{icon:"mdi:alert",logo:wr(e.source),tone:r,text:`${t}: ${n}${e.end?` \xB7 ${p("bis {when}",{when:s(e.end)})}`:""}`,detail:{title:n,body:o||void 0,rows:l}}}),Yt=(a,i)=>Math.floor((i-new Date(a.last_changed).getTime())/6e4),kr=a=>a>=1?a<90?p("seit {n} min",{n:a}):p("seit {n} h",{n:Math.round(a/60)}):"",Pe=(a,i)=>a?.attributes.friendly_name||i||"",as=(a,i)=>{if(!Ge(i))return"\u2013";let e=i.attributes.unit_of_measurement;if(i.attributes.device_class==="timestamp"){let n=Q(i.state);return n?`${se(n)===0?"":`${ke(n)} `}${q(n)}`:"\u2013"}let t=Number(i.state);if(i.state!==""&&Number.isFinite(t))return`${R(t,Math.abs(t)>=100||Number.isInteger(t)?0:1)}${e?` ${e}`:""}`;let r=a?.formatEntityState;return r?r(i):i.state},kl=(a,i,e)=>i.replace(/\{([a-z_]+(?:\.[a-z0-9_]+)?)\}/g,(t,r)=>{if(r.includes("."))return a?.states[r]?as(a,a.states[r]):t;if(r==="state")return as(a,e);let n=e?.attributes[r];return n==null?t:String(n)}),rs=(a,i,e)=>{if(!Ge(a))return!1;let t=i.above!=null||i.below!=null,r=parseFloat(a.state),n=String(i.state??"on").trim(),s=n.startsWith("!"),o=(s?n.slice(1):n).split(",").map(d=>d.trim());return(t?Number.isFinite(r)&&(i.above==null||r>Number(i.above))&&(i.below==null||r<Number(i.below)):o.includes(a.state)!==s)&&!(i.after&&Yt(a,e)<Number(i.after))},$l=(a,i,e)=>{if(i.above!=null||i.below!=null){let t=parseFloat(a.state),r=a.attributes.unit_of_measurement;return`${R(t,Math.abs(t)>=100?0:1)}${r?` ${r}`:""}`}return kr(Yt(a,e))||p("gerade")},Tl=(a,i)=>{let e=i.entities?.length?i.entities:Object.keys(a?.states??{}).filter(n=>n.startsWith("media_player.")),t=new Set,r=[];for(let n of e){let s=B(a,n),o=s?.attributes??{};if(s?.state!=="playing"||!o.media_title)continue;let l=`${o.media_title}|${o.media_artist??""}`;if(t.has(l))continue;t.add(l);let d=Pe(s,n),f=i.text?i.text.replace(/\{title\}/g,String(o.media_title)).replace(/\{artist\}/g,String(o.media_artist??"")).replace(/\{album\}/g,String(o.media_album_name??"")).replace(/\{where\}/g,d):[[o.media_title,o.media_artist].filter(Boolean).join(" \u2013 "),d].join(" \xB7 "),h=i.cover===!1?void 0:o.entity_picture,m={icon:i.icon??(h?void 0:"music"),img:h,text:f,base:f},g=[[p("Titel"),o.media_title],[p("K\xFCnstler"),o.media_artist],[p("Album"),o.media_album_name],[p("Raum"),d]].filter(([,v])=>v).map(([v,y])=>({name:String(v),value:String(y)}));r.push(i.detail===!1?m:{...m,detail:{title:String(o.media_title),rows:g}})}return r},Ml=["rainy","pouring","lightning-rainy","snowy-rainy","hail"],_l=(a,i,e)=>{if(!a)return[];let t=i.checks?.length?i.checks:["heating","rain","away"],r=Number(i.after??2),s=(i.entities?.length?i.entities:Object.keys(a.states).filter(v=>v.startsWith("binary_sensor.")&&["window","door","opening"].includes(String(a.states[v].attributes.device_class)))).filter(v=>!i.exclude?.includes(v)&&a.states[v]?.state==="on"&&Yt(a.states[v],e)>=r);if(!s.length)return[];let o=v=>Oe(a,v)||Pe(a.states[v],v),l=v=>v.map(y=>({name:`${o(y)} \xB7 ${Pe(a.states[y],y)}`,value:kr(Yt(a.states[y],e))||p("gerade")})),d=(v,y,k)=>{let C={icon:i.icon??v,text:y,base:y,tone:"warn"};return i.detail===!1?C:{...C,detail:{title:y,rows:l(k)}}},f=[];if(t.includes("heating")){let v=Object.keys(a.states).filter(k=>{let C=a.states[k];if(!k.startsWith("climate.")||!Ge(C))return!1;let T=C.attributes;return T.hvac_action!=null?T.hvac_action==="heating":C.state==="heat"&&Number(T.temperature)>Number(T.current_temperature)}),y=new Map;for(let k of v){let C=Oe(a,k),T=C?s.filter(z=>Oe(a,z)===C):[];C&&T.length&&y.set(C,[...new Set([...y.get(C)??[],...T])])}for(let[k,C]of y)f.push(d("mdi:radiator",(i.text||p("{area}: Fenster offen, Heizung l\xE4uft")).replace(/\{area\}/g,k),C))}let h=[...new Set(s.map(o))].join(", "),m=Object.values(a.states).find(v=>v.entity_id.startsWith("weather.")&&Ge(v));t.includes("rain")&&m&&Ml.includes(m.state)&&f.push(d("mdi:weather-pouring",p("Regen \u2013 offen: {places}",{places:h}),s));let g=Object.values(a.states).filter(v=>v.entity_id.startsWith("person."));return t.includes("away")&&g.length&&!g.some(v=>v.state==="home")&&f.push(d("mdi:home-export-outline",p("Niemand zu Hause \u2013 offen: {places}",{places:h}),s)),f},Sl=(a,i,e)=>{let t=[];try{t=JSON.parse(localStorage.getItem(`ambiframe-history-${e??""}`)??"[]")}catch{return[]}let r=i-(Number(a.minutes)||60)*6e4,n=[];for(let s of t.filter(o=>o.at>=r).reverse()){let o=n.find(l=>l.title===s.title);o?o.count=(o.count??1)+(s.count??1):n.push({...s})}return n.slice(0,5).map(s=>{let o=`${s.title}${(s.count??1)>1?` ${s.count}\xD7`:""}`;return{icon:s.icon??(s.kind==="alarm"?"mdi:doorbell":s.kind==="live"?"mdi:cctv":a.icon??"mdi:bell-outline"),text:`${o} \xB7 ${ge(new Date(s.at))}`,base:s.title}})},zl=(a,i,e,t)=>{let r=(g,v)=>i.detail===!1?g:{...g,detail:v};if(i.kind==="history")return Sl(i,e,t);if(i.kind==="conflicts")return _l(a,i,e);if(i.kind==="warnings")return wl(a,i.warn_entities).map(g=>({...g,icon:i.icon??g.icon,detail:i.detail===!1?void 0:g.detail}));if(i.kind==="batteries"){let g=Bi(a,{threshold:Number(i.below??15),exclude:i.exclude}).low,v=g.map(y=>({name:y.name,value:y.level==null?p("schwach"):`${R(y.level,0)} %`}));return g.map(y=>r({icon:i.icon??"mdi:battery-alert",text:`${i.text||p("Akku")} ${y.name}${y.level==null?"":` ${R(y.level,0)} %`}`},{title:p("Schwache Akkus"),rows:v}))}if(i.kind==="music")return Tl(a,i);if(i.kind==="group"){let g=(i.entities??[]).map(C=>({id:C,s:B(a,C)})).filter(C=>rs(C.s,i,e));if(g.length<Math.max(1,Number(i.min)||1))return[];let v=i.names==="area"?[...new Set(g.map(C=>a&&Oe(a,C.id)||Pe(C.s,C.id)))]:g.map(C=>Pe(C.s,C.id)),y=(i.text||"{names}").replace(/\{n\}/g,String(g.length)).replace(/\{names\}/g,v.join(", ")),k=g.map(C=>({name:i.names==="area"?`${a&&Oe(a,C.id)||Pe(C.s,C.id)} \xB7 ${Pe(C.s,C.id)}`:Pe(C.s,C.id),value:$l(C.s,i,e)}));return[r({icon:i.icon,text:y,base:y},{title:y,rows:k})]}let n=B(a,i.entity);if(!rs(n,i,e))return[];let s=i.above!=null||i.below!=null,o=parseFloat(n.state),l=Yt(n,e),d=i.text?kl(a,i.text,n):Pe(n,i.entity),f=n.attributes.unit_of_measurement,h=s&&i.text&&/\{[a-z_.0-9]+\}/.test(i.text)?"":s?` ${R(o,Math.abs(o)>=100?0:1)}${f?` ${f}`:""}`:l>=1?` \xB7 ${kr(l)}`:"",m=new Date(n.last_changed);return[r({icon:i.icon,text:`${d}${h}`,base:d},{title:d,rows:[{name:p("Zustand"),value:s?`${R(o,1)}${f?` ${f}`:""}`:n.state},{name:p("Seit"),value:`${q(m)} \xB7 ${ge(m)}`}]})]},$r=a=>`${a.icon??""}|${(a.base??a.text).replace(/\d+([.,]\d+)?\s*(%|°\w?|kWh|kW|W|km|min|h|€)/g,"#")}`,Tr=(a,i,e)=>{let t=a.find(r=>!i.has(e(r)));return t||(i.clear(),t=a[0]),i.add(e(t)),t},ds=(a,i)=>Tr(a,i,$r),ps=(a,i,e=Date.now(),t,r)=>{let n=[];if((i??[]).forEach((s,o)=>{if(s.enabled===!1||s.displays?.length&&t&&!s.displays.includes(t)||s.show_if?.length&&!Mt(a,s.show_if,{display:t}))return;let l=zl(a,s,e,t),d=Number(s.hold)||0;if(d>0){let f=new Set;for(let m of l){let g=`${o}|${m.base??m.text}`;f.add(g),r?.set(g,{at:e,line:m})}for(let[m,g]of r??[])!m.startsWith(`${o}|`)||f.has(m)||e-g.at>=d*6e4||(l.push({...g.line,text:`${g.line.base??g.line.text} \xB7 ${ge(new Date(g.at))}`}),f.add(m));let h=s.kind?void 0:B(a,s.entity);!l.length&&h&&Ge(h)&&(s.state??"on")==="on"&&h.state==="off"&&/^(binary_sensor|input_boolean|switch)\./.test(s.entity??"")&&e-new Date(h.last_changed).getTime()<d*6e4&&l.push({icon:s.icon,text:`${s.text||Pe(h,s.entity)} \xB7 ${ge(new Date(h.last_changed))}`,base:s.text||Pe(h,s.entity)})}n.push(...l)}),r)for(let[s,o]of r)e-o.at>36e5&&r.delete(s);return n.sort((s,o)=>(o.tone==="bad"?2:o.tone?1:0)-(s.tone==="bad"?2:s.tone?1:0))},ge=a=>{if(!a)return"";let i=typeof a=="string"?new Date(a):a,e=Math.round((Date.now()-i.getTime())/6e4);return e<1?p("gerade"):e<60?p("vor {n} min",{n:e}):e<720?p("vor {n} h",{n:Math.round(e/60)}):se(i)===-1?p("gestern {time}",{time:q(i)}):i.toLocaleDateString(ee(),{weekday:"short",day:"numeric",month:"short"})},Mr=(a,i)=>i?i==="home"?p("Zuhause"):i==="not_home"?p("Unterwegs"):Object.values(a?.states??{}).find(t=>t.entity_id.startsWith("zone.")&&(t.attributes.friendly_name===i||t.entity_id===`zone.${i}`))?.attributes.friendly_name??i:"\u2013",_r=(a,i,e,t)=>{let r=s=>s*Math.PI/180,n=Math.sin(r(e-a)/2)**2+Math.cos(r(a))*Math.cos(r(e))*Math.sin(r(t-i)/2)**2;return 6371*2*Math.atan2(Math.sqrt(n),Math.sqrt(1-n))},Fi=(a,i)=>{let e=B(a,i);if(!e)return null;let t=parseFloat(e.state);if(Number.isFinite(t)&&/^\d+(\.\d+)?$/.test(e.state.trim()))return t;let r=e.state.match(/(\d{1,2})\.(\d{1,2})\.(\d{4})/);if(r)return se(new Date(Number(r[3]),Number(r[2])-1,Number(r[1])));let s=Object.keys(e.attributes).filter(o=>/^\d{4}-\d{2}-\d{2}$/.test(o)).sort().map(o=>Q(o)).find(o=>o&&se(o)>=0);return s?se(s):null},hs=(a,i)=>{let e=[...a.children].find(t=>t.classList.contains("af-custom"));if(!i?.trim()){e?.remove();return}e||(e=document.createElement("style"),e.className="af-custom",a.appendChild(e)),e.textContent!==i&&(e.textContent=i)},ns=a=>!!a&&typeof a=="object"&&!Array.isArray(a),vr=(a,i)=>{if(!i)return a;let e={...a};for(let[t,r]of Object.entries(i))r==null||r===""||(e[t]=ns(r)&&ns(e[t])?vr(e[t],r):r);return e},Sr=(a,i)=>{let e=a?.displays.find(r=>r.id===i);if(!a||!e||!e.design&&!e.photos)return a;let t=vr(a.design,e.design);return e.design?.css&&a.design.css&&(t.css=`${a.design.css}
${e.design.css}`),{...a,design:t,photos:vr(a.photos,e.photos)}},El=/\s*(battery level|batteriestand|batterie|battery|akku)\s*$/i,Cl=/^(low|niedrig|schwach|critical|kritisch)$/i,Al=a=>/watch/i.test(a)?"watch":/ipad|tablet|tab[ _]/i.test(a)?"tablet":/iphone|phone|pixel|galaxy/i.test(a)?"phone":"other",Bi=(a,i={})=>{let e=a?.states??{},t=Number(i.threshold??21),r=new Set(i.exclude??[]),n=h=>String(e[h]?.attributes.friendly_name??h).replace(El,"").trim(),s=(i.devices??[]).map(h=>typeof h=="string"?{entity:h}:h).filter(h=>h.entity),o=Object.keys(e).filter(h=>h.startsWith("sensor.")&&h.endsWith("_battery_level")&&e[h.replace(/_level$/,"_state")]).map(h=>({entity:h,name:void 0})),l=(s.length?s:o).filter(h=>e[h.entity]&&!r.has(h.entity)).map(h=>{let m=e[h.entity],g=parseFloat(m.state),v=e[h.entity.replace(/_level$/,"_state")]?.state??"",y=h.name||n(h.entity);return{id:h.entity,name:y,level:Number.isFinite(g)?g:null,charging:/^(charging|full|lädt|voll)$/i.test(v)||m.attributes.is_charging===!0,kind:Al(`${h.entity} ${y}`)}}),d=new Set(l.flatMap(h=>[h.id,h.id.replace(/_level$/,"_state")])),f=[];for(let[h,m]of Object.entries(e)){if(d.has(h)||r.has(h)||m.attributes.device_class!=="battery"||m.state==="unavailable"||m.state==="unknown")continue;if(h.startsWith("binary_sensor.")){m.state==="on"&&f.push({id:h,name:n(h),level:null,charging:!1,kind:"other"});continue}if(!h.startsWith("sensor."))continue;let g=parseFloat(m.state);(Number.isFinite(g)?m.attributes.unit_of_measurement==="%"&&g<t:Cl.test(m.state))&&f.push({id:h,name:n(h),level:Number.isFinite(g)?g:null,charging:!1,kind:"other"})}return f.sort((h,m)=>(h.level??-1)-(m.level??-1)),{devices:l,low:f}},Qt=a=>{let i=a.target;i.videoWidth&&i.videoHeight&&i.style.setProperty("--ar",String(i.videoWidth/i.videoHeight))},fs=a=>{try{return JSON.parse(localStorage.getItem(`ambiframe-history-${a??""}`)??"[]")}catch{return[]}},Wi=a=>{let i=[],e=(...t)=>[...new Set(t.flatMap(r=>(r??"").split(", ")).filter(Boolean))].join(", ")||void 0;for(let t of[...a].reverse()){let r=t.kind!=="alarm"&&i.find(n=>n.kind===t.kind&&n.title===t.title&&new Date(n.at).toDateString()===new Date(t.at).toDateString());r?(r.count=(r.count??1)+(t.count??1),r.first=t.first??t.at,r.where=e(r.where,t.where)):i.push({...t})}return i};var{I:Dl}=zn,us=a=>a;var ms=()=>document.createComment(""),_t=(a,i,e)=>{let t=a._$AA.parentNode,r=i===void 0?a._$AB:i._$AA;if(e===void 0){let n=t.insertBefore(ms(),r),s=t.insertBefore(ms(),r);e=new Dl(n,s,a,a.options)}else{let n=e._$AB.nextSibling,s=e._$AM,o=s!==a;if(o){let l;e._$AQ?.(a),e._$AM=a,e._$AP!==void 0&&(l=a._$AU)!==s._$AU&&e._$AP(l)}if(n!==r||o){let l=e._$AA;for(;l!==n;){let d=us(l).nextSibling;us(t).insertBefore(l,r),l=d}}}return e},Je=(a,i,e=a)=>(a._$AI(i,e),a),Nl={},qi=(a,i=Nl)=>a._$AH=i,gs=a=>a._$AH,Ui=a=>{a._$AR(),a._$AA.remove()};var me=Ye(class extends Ze{constructor(){super(...arguments),this.key=u}render(a,i){return this.key=a,i}update(a,[i,e]){return i!==this.key&&(qi(a),this.key=i),e}});var Pl=["XII","I","II","III","IIII","V","VI","VII","VIII","IX","X","XI"],Ll=a=>{let i=a.getSeconds()+a.getMilliseconds()/1e3,e=a.getMinutes()*60+i;return{h:a.getHours()%12*3600+e,m:e,s:i}},ji=class extends Y{render(){let i=this.options,e=["bahnhof","schlicht","elegant","punkte"].includes(i.face)?i.face:"schlicht",t=i.seconds!==!1,r=i.numbers??e==="elegant",n=Ll(new Date),s=`--dh:-${n.h}s;--dm:-${n.m}s;--ds:-${n.s}s`,o=e==="bahnhof"?"#111":"var(--af-ink)",l=e==="bahnhof"?"#d62d20":"var(--af-accent)",d=Array.from({length:60},(f,h)=>h);return c`<svg viewBox="0 0 200 200" class=${e} style=${s} role="img" aria-label=${new Date().toLocaleTimeString()}>
      ${e==="bahnhof"?te`<circle cx="100" cy="100" r="98" fill="#f7f7f4" stroke="#d8d8d4" stroke-width="2" />`:e==="elegant"?te`<circle cx="100" cy="100" r="97" fill="var(--af-surface)" stroke="var(--af-accent)" stroke-width="1.5" /><circle cx="100" cy="100" r="91" fill="none" stroke="var(--af-line)" stroke-width="0.8" />`:u}
      ${d.map(f=>{let h=f%5===0;return e==="punkte"?h?te`<circle cx="100" cy=${f%15===0?12:11} r=${f%15===0?4.2:2.8} fill="var(--af-ink)" transform="rotate(${f*6} 100 100)" />`:u:e==="schlicht"?h?te`<line x1="100" y1="8" x2="100" y2=${f%15===0?24:18} stroke="var(--af-ink-2)" stroke-width=${f%15===0?3:2} stroke-linecap="round" transform="rotate(${f*6} 100 100)" />`:u:e==="elegant"?te`<line x1="100" y1="12" x2="100" y2=${h?20:15} stroke=${h?"var(--af-accent)":"var(--af-ink-3)"} stroke-width=${h?1.6:.8} transform="rotate(${f*6} 100 100)" />`:te`<rect x=${h?97:99} y="6" width=${h?6:2} height=${h?24:7} fill="#111" transform="rotate(${f*6} 100 100)" />`})}
      ${r?Array.from({length:12},(f,h)=>{let m=h*30*Math.PI/180,g=e==="elegant"?72:70,v=e==="elegant"?Pl[h]:String(h||12);return te`<text class="num" x=${100+g*Math.sin(m)} y=${100-g*Math.cos(m)} text-anchor="middle" dominant-baseline="central"
              font-size=${e==="elegant"?12:16} fill=${o}>${v}</text>`}):u}
      ${e==="bahnhof"?te`<g class="hand hh"><polygon points="96.2,36 103.8,36 105,122 95,122" fill=${o} /></g>
            <g class="hand mh"><polygon points="97,12 103,12 104,124 96,124" fill=${o} /></g>`:e==="punkte"?te`<g class="hand hh"><line x1="100" y1="100" x2="100" y2="52" stroke="var(--af-ink)" stroke-width="9" stroke-linecap="round" /></g>
              <g class="hand mh"><line x1="100" y1="100" x2="100" y2="26" stroke="var(--af-ink)" stroke-width="6" stroke-linecap="round" /></g>`:te`<g class="hand hh"><line x1="100" y1="112" x2="100" y2="50" stroke=${o} stroke-width=${e==="elegant"?3.2:5} stroke-linecap="round" /></g>
              <g class="hand mh"><line x1="100" y1="114" x2="100" y2="22" stroke=${o} stroke-width=${e==="elegant"?2:3.4} stroke-linecap="round" /></g>`}
      ${t?e==="bahnhof"?te`<g class="hand sh"><rect x="98.8" y="30" width="2.4" height="98" fill=${l} /><circle cx="100" cy="36" r="8.5" fill=${l} /></g>`:te`<g class="hand sh"><line x1="100" y1="122" x2="100" y2="16" stroke=${l} stroke-width="1.4" stroke-linecap="round" /></g>`:u}
      <circle cx="100" cy="100" r=${e==="bahnhof"?3:4} fill=${t?l:o} />
    </svg>`}};ji.styles=[F,L`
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
        font-weight: var(--af-clock-weight);
      }
    `];var Jt=" 0123456789:ABCDEFGHIJKLMNOPQRSTUVWXYZ\xC4\xD6\xDC.-+'/",Hl=(a,i,e=6)=>{if(a===i)return[];let t=Jt.indexOf(a),r=Jt.indexOf(i);if(t<0||r<0)return[i];let n=[];for(let s=(t+1)%Jt.length;s!==r;s=(s+1)%Jt.length)n.push(Jt[s]);return[...n.slice(-(e-1)),i]},Il=()=>matchMedia("(prefers-reduced-motion: reduce)").matches,ei=class extends we{constructor(){super(...arguments);this.text="";this.cells=[]}disconnectedCallback(){super.disconnectedCallback(),clearInterval(this.timer),this.timer=void 0}willUpdate(){let e=[...(this.text??"").toUpperCase()];for(;this.cells.length<e.length;)this.cells.push({cur:" ",prev:" ",n:0,queue:[]});this.cells.length=e.length,e.forEach((t,r)=>{let n=this.cells[r];(n.queue.length?n.queue[n.queue.length-1]:n.cur)!==t&&(n.queue=Hl(n.cur,t))}),this.cells.some(t=>t.queue.length)&&!this.timer&&this.isConnected&&(this.timer=window.setInterval(()=>this.step(),150))}step(){let e=!1;for(let t of this.cells){let r=t.queue.shift();r!==void 0&&(t.prev=t.cur,t.cur=r,t.n++,Il()&&(t.prev=t.cur),e=!0)}if(!e){clearInterval(this.timer),this.timer=void 0;return}this.requestUpdate()}render(){return this.cells.map(e=>c`<span class="c ${"MW\xC4\xD6".includes(e.cur)||"MW\xC4\xD6".includes(e.prev)?"wide":""}">
        <span class="half top"><span>${e.cur}</span></span>
        <span class="half bot"><span>${e.prev}</span></span>
        ${e.n?me(e.n,c`<span class="half flip-top"><span>${e.prev}</span></span
                ><span class="half flip-bot" @animationend=${()=>this.settle(e)}><span>${e.cur}</span></span>`):u}
      </span>`)}settle(e){e.prev=e.cur,this.requestUpdate()}};ei.properties={text:{}},ei.styles=[Kt,L`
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
      left: 0;
      right: 0;
      height: 1.18em;
      line-height: 1.18em;
      text-align: center;
    }
    /* breite Buchstaben schmaler, damit sie aufs Blatt passen (wie bei echten Fallblattschriften) */
    .c.wide .half span {
      transform: scaleX(0.78);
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
  `];O("af-analog",ji);O("af-flap",ei);var Rl={ink:"var(--af-ink)",muted:"var(--af-ink-2)",faint:"var(--af-ink-3)",accent:"var(--af-accent)"},Yi=(a,i)=>Rl[String(a)]??(a?String(a):i),Vi=class extends Y{connectedCallback(){super.connectedCallback(),this.options.seconds&&(this.secTimer=window.setInterval(()=>this.requestUpdate(),1e3))}disconnectedCallback(){super.disconnectedCallback(),clearInterval(this.secTimer)}render(){let i=new Date,[e,t]=q(i).split(":"),r=this.options.size==="small",n=this.options.font==="sans"?"":"display",s=this.options.seconds?c`<span class="col">:</span>${String(i.getSeconds()).padStart(2,"0")}`:u;return!r&&(this.options.style==="flap"||this.ctx?.flap&&this.options.style!=="plain")?c`<af-flap .text=${`${e}:${t}${this.options.seconds?`:${String(i.getSeconds()).padStart(2,"0")}`:""}`}></af-flap>`:c`<div class="clock num ${n} ${r?"small":""}" style="color:${Yi(this.options.color,"")}">
      ${e}<span class="col">:</span>${t}${s}
    </div>`}};Vi.styles=[F,je,L`
      :host {
        container-type: size;
      }
      .clock {
        line-height: 0.86;
        white-space: nowrap;
        font-size: min(110cqh, 36cqw);
      }
      .clock.small {
        font-size: calc(22px * var(--af-fs, 1));
        line-height: 1;
        color: var(--af-ink-2);
      }
      /* klein nicht so dünn wie die große Uhr, sonst kaum lesbar */
      .clock.small.display {
        font-weight: max(var(--af-clock-weight), 400);
        letter-spacing: 0;
      }
      af-flap {
        font-size: min(70cqh, 21cqw);
      }
      .col {
        color: var(--af-colon, inherit);
        opacity: var(--af-colon-opacity, 0.55);
        margin: 0 0.02em;
      }
    `];var Gi=class extends Y{render(){let i=new Date;if(this.options.style==="card")return c`<div class="card" style="width:100%">
        <div class="label">${i.toLocaleDateString(ee(),{weekday:"long"})}</div>
        <div class="day display num">${i.getDate()}</div>
        <div class="month">${i.toLocaleDateString(ee(),{month:"long",year:"numeric"})}</div>
      </div>`;let e=Number(this.options.size)||26,t=this.options.color?"":"var(--af-ink-2)";return c`<div class="date" style="font-size:${e}px;color:${Yi(this.options.color,t)}">
      ${ss(i,this.options.format==="short"?"short":"long")}
    </div>`}};Gi.styles=[F,je,L`
      .date {
        line-height: 1.2;
      }
      .card .day {
        font-size: 128px;
        line-height: 0.9;
        margin-top: auto;
      }
      .card .month {
        font-size: 28px;
        margin-top: 16px;
      }
    `];var bs=a=>a>=5&&a<10?"Morgen":a>=10&&a<12?"Vormittag":a>=12&&a<14?"Mittag":a>=14&&a<18?"Nachmittag":a>=18&&a<22?"Abend":"Nacht",Ol={Morgen:()=>p("Tageszeit: Morgen"),Vormittag:()=>p("Tageszeit: Vormittag"),Mittag:()=>p("Tageszeit: Mittag"),Nachmittag:()=>p("Tageszeit: Nachmittag"),Abend:()=>p("Tageszeit: Abend"),Nacht:()=>p("Tageszeit: Nacht")},Fl=a=>yt()==="de"?bs(a):Ol[bs(a)](),Ki=class extends Y{render(){let i=new Date,e=this.options,t=i.toLocaleDateString(ee(),{weekday:"long"}),r=t.charAt(0).toLocaleUpperCase(ee())+t.slice(1),n=Fl(i.getHours());return c`<div style="color:${Yi(e.color,"")};--n:${Math.max(r.length,n.length)}">
      <div class="day display">${r}</div>
      <div class="part display">${n}</div>
      ${e.date===!1&&!e.time?u:c`<div class="date num">
            ${e.date===!1?"":i.toLocaleDateString(ee(),{day:"numeric",month:"long",year:"numeric"})}${e.date!==!1&&e.time?" \xB7 ":""}${e.time?q(i):""}
          </div>`}
    </div>`}};Ki.styles=[F,je,L`
      :host {
        container-type: size;
      }
      /* so groß wie möglich, ohne Umbruch: --n = Zeichen des längeren Worts (Wochentag oder Tageszeit) */
      .day,
      .part {
        line-height: 1;
        white-space: nowrap;
        font-size: min(28cqh, calc(100cqw / (var(--n, 10) * 0.66)));
      }
      .part {
        color: var(--af-accent);
        margin-top: 0.12em;
      }
      .date {
        font-size: min(9cqh, 5.5cqw);
        color: var(--af-ink-2);
        margin-top: min(6cqh, 3cqw);
      }
    `];var vs={label:"font-size: calc(16px * var(--af-fs, 1));letter-spacing:.16em;text-transform:uppercase;font-weight:500;color:var(--af-ink-3)",title:"font-size:44px;line-height:1.05",body:"font-size: calc(21px * var(--af-fs, 1));line-height:1.45;color:var(--af-ink-2)",big:"font-size:84px;line-height:1",huge:"font-size:min(62cqh, calc(165cqw / var(--n, 8)));line-height:1.05;white-space:nowrap;width:100%;text-align:center"},Zi=class extends V{constructor(){super(...arguments);this.tpl=new lt(this);this.typed=0;this.typedFor=""}willUpdate(){this.tpl.set(this.hass,this.options.text)}disconnectedCallback(){super.disconnectedCallback(),clearInterval(this.typeTimer),this.typeTimer=void 0,this.typedFor=""}typewriter(e){return e!==this.typedFor&&(this.typedFor=e,this.typed=0,clearInterval(this.typeTimer),this.typeTimer=window.setInterval(()=>{this.typed++,this.typed>=this.typedFor.length&&(clearInterval(this.typeTimer),this.typeTimer=void 0),this.requestUpdate()},55)),e.slice(0,this.typed)}render(){let e=this.options,t=vs[e.style]??vs.body,r=this.tpl.text(e.text),n=e.style==="huge";this.toggleAttribute("huge",n);let s=[e.size&&!n?`font-size:${Number(e.size)}px`:"",e.color?`color:${Yi(e.color,"")}`:"",n?`--n:${Math.max(2,...(r??"").split(`
`).map(d=>d.length))}`:""].join(";"),o=e.font==="display"||e.style==="title"||e.style==="big"||n?"display":"";if(r===void 0)return c`<div class="wait" style="${t};${s}">…</div>`;let l=e.icon?c`${U(e.icon)} `:u;return e.markdown?c`<div style="${t};${s};width:100%">${l}${Yn(r)}</div>`:e.typewriter&&!matchMedia("(prefers-reduced-motion: reduce)").matches?c`<div class="${o}" style="${t};${s};white-space:pre-line">${l}${this.typewriter(r)}<span class="cursor">▍</span></div>`:c`<div class="${o}" style="${t};${s};white-space:pre-line">${l}${r}</div>`}};Zi.styles=[F,je,Xn,L`
      .md {
        width: 100%;
      }
      :host([huge]) {
        container-type: size;
        justify-content: center;
      }
      .wait {
        opacity: 0.35;
      }
      .cursor {
        animation: blink 1s steps(1) infinite;
        color: var(--af-accent);
        margin-left: 0.04em;
      }
      @keyframes blink {
        50% {
          opacity: 0;
        }
      }
    `];O("af-clock",Vi);O("af-date",Gi);O("af-dayclock",Ki);O("af-text",Zi);var ys={accent:"var(--af-accent)",cold:"var(--af-cold)",good:"var(--af-good)",alert:"var(--af-alert)",ink:"var(--af-ink)",muted:"var(--af-ink-2)"},xs=["accent","cold","good","alert","muted"],ws=(a,i=0)=>ys[String(a)]??(a?String(a):ys[xs[i%xs.length]]),Bl=new Set(["on","home","open","true","playing","heat","cool","detected"]),Wl=new Set(["off","not_home","closed","false","idle","paused","standby","clear"]),zr=a=>{let i=parseFloat(a);return Number.isFinite(i)?i:Bl.has(a)?1:Wl.has(a)?0:null},dt=(a,i)=>{let t=(i===void 0||i===""?void 0:Number(i))??(Number.isInteger(a)||Math.abs(a)>=100?0:Math.abs(a)>=1?1:2);return a.toLocaleString(ee(),{minimumFractionDigits:t,maximumFractionDigits:t})},Er=a=>a?.attributes.unit_of_measurement??"",Ee=36e5,ql=(a,i,e)=>{if(a.length<=i)return a;let t=a[0][0],r=a[a.length-1][0]-t||1,n=new Map;for(let[s,o]of a){let l=Math.min(i-1,Math.floor((s-t)/r*i)),d=n.get(l);d?e?n.set(l,[d[0],o,1]):n.set(l,[d[0],d[1]+o,d[2]+1]):n.set(l,[s,o,1])}return[...n.values()].map(([s,o,l])=>[s,o/l])},ti=class ti extends V{constructor(){super(...arguments);this.series=[];this.loadedKey="";this.loading=!1;this.failed="";this.gid=ti.gid++}get ids(){let e=this.options;return(Array.isArray(e.entities)?e.entities:e.entity?[{entity:e.entity}]:[]).map(r=>typeof r=="string"?{entity:r}:r).filter(r=>!!r?.entity)}get hours(){return Math.max(1,Number(this.options.hours)||24)}get period(){return this.options.period??(this.hours>72?"day":"hour")}watched(){return this.ids.map(e=>e.entity)}connectedCallback(){super.connectedCallback(),this.timer=window.setInterval(()=>{this.load()},5*6e4)}disconnectedCallback(){super.disconnectedCallback(),clearInterval(this.timer),this.loadedKey=""}willUpdate(){let e=JSON.stringify([this.ids,this.hours,this.options.kind,this.period]);this.hass&&e!==this.loadedKey&&(this.loadedKey=e,this.load())}async load(){let e=this.hass,t=this.ids;if(!e||!t.length||this.loading)return;this.loading=!0;let r=this.options.kind??"line",n=new Date(Date.now()-this.hours*Ee);try{let s={},o={};if(r==="bar"||this.hours>72){let l=r==="bar"?this.period:this.hours>336?"day":"hour",d=l==="day"?Tt(n):new Date(Math.floor(n.getTime()/Ee)*Ee),f=await e.callWS({type:"recorder/statistics_during_period",statistic_ids:t.map(h=>h.entity),period:l,start_time:d.toISOString(),types:r==="bar"?["change","mean"]:["mean","state"]});for(let h of t)s[h.entity]=(f[h.entity]??[]).map(m=>[m.start,Number(r==="bar"?m.change??m.mean:m.mean??m.state)]).filter(([,m])=>Number.isFinite(m))}else{let l=await e.callWS({type:"history/history_during_period",start_time:n.toISOString(),entity_ids:t.map(d=>d.entity),minimal_response:!0,no_attributes:!0,significant_changes_only:!1});for(let d of t){let f=l[d.entity]??[];o[d.entity]=!/^(sensor|input_number|number)\./.test(d.entity),s[d.entity]=f.map(h=>[Math.max(n.getTime(),(h.lc??h.lu??0)*1e3),zr(h.s)]).filter(h=>h[1]!==null)}}this.series=t.map((l,d)=>({id:l.entity,name:l.name??ce(e,l.entity),color:ws(l.color,d),step:!!o[l.entity],points:r==="bar"?s[l.entity]:ql(s[l.entity],360,!!o[l.entity])})),this.failed=""}catch(s){this.failed=s?.message??p("Verlauf nicht verf\xFCgbar")}finally{this.loading=!1,this.requestUpdate()}}current(e){let t=B(this.hass,e);return t?zr(t.state):null}domain(e,t){let r=this.options,n=Math.min(...e),s=Math.max(...e);t&&(n=Math.min(0,n)),(!Number.isFinite(n)||!Number.isFinite(s))&&([n,s]=[0,1]),s-n<1e-9&&([n,s]=[n-1,s+1]);let o=t?0:(s-n)*.1,l=d=>d!==void 0&&d!==""&&Number.isFinite(Number(d));return[l(r.min)?Number(r.min):n-o,l(r.max)?Number(r.max):s+o]}renderLines(e){let t=e-this.hours*Ee,r=this.options.kind==="area",n=this.series.map(v=>{let y=this.current(v.id),k=y!==null&&this.hours<=72?[...v.points,[e,y]]:v.points;return{...v,pts:k}}),s=n.flatMap(v=>v.pts.map(([,y])=>y));if(!s.length)return c`<div class="calm">${p("Noch keine Daten im Zeitraum")}</div>`;let[o,l]=this.domain(s,!1),d=v=>(Math.min(e,Math.max(t,v))-t)/(e-t)*1e3,f=v=>300-(Math.min(l,Math.max(o,v))-o)/(l-o)*300,h=n.map((v,y)=>{if(!v.pts.length)return u;let k="";v.pts.forEach(([z,x],_)=>{let $=d(z).toFixed(1),H=f(x).toFixed(1);_===0?k+=`M${$},${H}`:v.step?k+=`H${$}V${H}`:k+=`L${$},${H}`}),d(v.pts[v.pts.length-1][0])<1e3&&(k+="H1000");let C=d(v.pts[0][0]).toFixed(1),T=r||v.step?te`<path class="fill" d="${k}V300H${C}Z" fill="url(#g${this.gid}-${y})"></path>`:u;return te`<defs><linearGradient id="g${this.gid}-${y}" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stop-color="${v.color}" stop-opacity="0.3"></stop>
          <stop offset="1" stop-color="${v.color}" stop-opacity="0"></stop></linearGradient></defs>
        ${T}<path d="${k}" style="stroke:${v.color}"></path>`}),m=this.options.unit??Er(B(this.hass,this.series[0]?.id)),g=this.options.decimals;return c`<div class="plot">
        <svg class="chart-reveal" viewBox="0 0 1000 300" preserveAspectRatio="none">
          <line class="grid" x1="0" x2="1000" y1="0" y2="0"></line>
          <line class="grid" x1="0" x2="1000" y1="150" y2="150"></line>
          <line class="grid" x1="0" x2="1000" y1="300" y2="300"></line>
          ${h}
        </svg>
        ${n.map(v=>{let y=v.pts[v.pts.length-1];return y?c`<span class="chart-dot" style="left:100%;top:${(f(y[1])/3).toFixed(2)}%;--c:${v.color}"></span>`:u})}
        <span class="ylab num" style="top:0;transform:translateY(-130%)">${dt(l,g)} ${m}</span>
        <span class="ylab num" style="top:100%;transform:translateY(-130%)">${dt(o,g)} ${m}</span>
      </div>
      ${this.renderTimeAxis(t,e)}`}renderTimeAxis(e,t){let r=t-e,n=[1,2,3,6,12,24,48,168].map(h=>h*Ee),s=n.find(h=>r/h<=5)??n[n.length-1],o=[],l=new Date().getTimezoneOffset()*6e4,d=s>=24*Ee?Tt(new Date(e+s)).getTime():Math.ceil((e-l)/s)*s+l;for(let h=d;h<t-s*.3;h+=s)h>e+s*.15&&o.push(h);let f=h=>s>=24*Ee?Xt(new Date(h)):q(new Date(h));return c`<div class="x">
      ${o.map(h=>c`<span style="left:${(h-e)/r*100}%">${f(h)}</span>`)}
    </div>`}renderBars(){let e=this.period,t=e==="day"?24*Ee:Ee,r=Date.now(),n=e==="day"?Math.max(1,Math.round(this.hours/24)):this.hours,s=Array.from({length:n},(g,v)=>e==="day"?Tt(new Date(r-(n-1-v)*864e5)).getTime():Math.floor(r/Ee)*Ee-(n-1-v)*Ee),o=(g,v)=>g.points.find(([y])=>Math.abs(y-v)<t/2)?.[1],l=this.series.flatMap(g=>s.map(v=>o(g,v)??0));if(!l.some(g=>g!==0))return c`<div class="calm">${p("Noch keine Statistik im Zeitraum")}</div>`;let[d,f]=this.domain(l,!0),h=n>30?2:n>14?4:8,m=(g,v)=>{let y=new Date(g);return e==="day"?n<=14||v%Math.ceil(n/10)===0?n<=8?Xt(y):`${y.getDate()}.`:"":y.getHours()%(n>12?6:3)===0?`${y.getHours()}`:""};return c`<div class="plot" style="--gap:${h}px">
        <div class="bars">
          ${s.map((g,v)=>c`<div class="slot">
              ${this.series.map(y=>{let k=o(y,g),C=k===void 0?0:(Math.max(d,k)-d)/(f-d)*100;return c`<div class="bar grow-y ${v===n-1?"dim":""}" style="--af-j:${(v/n).toFixed(3)};height:${C}%;background:${y.color}"></div>`})}
            </div>`)}
        </div>
      </div>
      <div class="x slots" style="--gap:${h}px">${s.map((g,v)=>c`<span>${m(g,v)}</span>`)}</div>`}render(){let e=this.options,t=this.ids,r;t.length?this.failed?r=c`<div class="calm">${this.failed}</div>`:this.series.length?r=e.kind==="bar"?this.renderBars():this.renderLines(Date.now()):r=c`<div class="calm">${p("Verlauf wird geladen \u2026")}</div>`:r=c`<div class="calm">${p("Entit\xE4t w\xE4hlen")}</div>`;let n=B(this.hass,t[0]?.entity),s=n?zr(n.state):null,o=e.value!==!1&&t.length===1&&s!==null&&e.kind!=="bar",l=t.length>1?c`<div class="legend">
            ${this.series.map(f=>{let h=this.current(f.id);return c`<span><i style="background:${f.color}"></i>${f.name}${h!==null&&e.value!==!1?c` <b class="num">${dt(h,e.decimals)}</b>`:u}</span>`})}
          </div>`:u,d=o||t.length>1||e.label?c`<div class="head">
            <div>
              ${e.label?c`<div class="label">${e.label}</div>`:u}
              ${o?c`<div class="now display num">${dt(s,e.decimals)}<small>${e.unit??Er(n)}</small></div>`:u}
            </div>
            ${l}
          </div>`:u;return c`<div class="wrap ${e.style==="card"?"card":""}">${d}${r}</div>`}};ti.styles=[F,L`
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
    `],ti.gid=0;var Cr=ti,Xi=class extends V{watched(){return[this.options.entity]}render(){let i=this.options,e=B(this.hass,i.entity),t=i.attribute?e?.attributes[i.attribute]:e?.state,r=parseFloat(String(t)),n=Number(i.min??0),s=Number(i.max??100),o=Number.isFinite(r),l=o?Math.min(100,Math.max(0,(r-n)/(s-n||1)*100)):0,d=(Array.isArray(i.severity)?i.severity:[]).filter(C=>C&&C.from!==""&&Number.isFinite(Number(C.from))).sort((C,T)=>Number(C.from)-Number(T.from)),f=o?d.filter(C=>r>=Number(C.from)).pop():void 0,h=ws(f?.color??i.color??"accent"),m=i.kind==="half",g=m?"M 16 100 A 84 84 0 0 1 184 100":"M 100 16 A 84 84 0 1 1 99.99 16",v=i.unit??(i.attribute?"":Er(e)),y=i.name??(e?ce(this.hass,i.entity):""),k=y?c`<div class="name">${i.icon?U(i.icon):u}${y}</div>`:u;return c`<div class="wrap ${m?"half":""} ${i.style==="card"?"card":""}">
      <div class="dial">
        <svg viewBox=${m?"0 0 200 108":"0 0 200 200"} preserveAspectRatio="xMidYMid meet">
          <path class="track" d=${g} pathLength="100" stroke-width="12"></path>
          <path class="val ring-sweep" d=${g} pathLength="100" stroke-width="12" style="stroke:${h};stroke-dasharray:${l} 100;${l?"":"opacity:0"}"></path>
        </svg>
        <div class="center">
          <div class="v display num">${o?dt(r,i.decimals):"\u2013"}${v?c`<small>${v}</small>`:u}</div>
          ${m?u:k}
        </div>
      </div>
      ${m?c`<div class="range"><span class="num">${dt(n,0)}</span><span class="num">${dt(s,0)}</span></div>
            ${k}`:u}
    </div>`}};Xi.styles=[F,L`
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
    `];var Qi=class extends V{constructor(){super(...arguments);this.urlTpl=new lt(this);this.capTpl=new lt(this);this.tick=0;this.resolved=new Map;this.failed=!1}shouldUpdate(e){if(e.size===1&&e.has("hass")&&this.options.entity&&!this.options.url){let t=e.get("hass"),r=this.options.entity;return t?.states[r]?.attributes.entity_picture!==this.hass?.states[r]?.attributes.entity_picture}return super.shouldUpdate(e)}connectedCallback(){super.connectedCallback(),this.restartTimer()}disconnectedCallback(){super.disconnectedCallback(),clearInterval(this.timer)}restartTimer(){clearInterval(this.timer);let e=Number(this.options.refresh)||0;e>0&&(this.timer=window.setInterval(()=>{this.tick++,this.requestUpdate()},Math.max(5,e)*1e3))}willUpdate(e){e.has("options")&&this.restartTimer(),this.urlTpl.set(this.hass,this.options.url),this.capTpl.set(this.hass,this.options.caption),this.pick()}async pick(){let e=this.options,t;if(e.url?(t=this.urlTpl.text(e.url)?.trim(),t?.startsWith("\u26A0")&&(t=void 0)):e.entity&&(t=B(this.hass,e.entity)?.attributes.entity_picture),!t){this.wanted=void 0;return}if(t.startsWith("media-source://")){let s=this.resolved.get(t);if(s&&Date.now()-s.at<45*6e4)t=s.url;else if(this.hass){let o=t;try{let l=await this.hass.callWS({type:"media_source/resolve_media",media_content_id:o,expires:3600});this.resolved.set(o,{url:l.url,at:Date.now()}),t=l.url}catch{this.failed=!0,this.requestUpdate();return}}}let r=this.tick&&!t.includes("authSig")?`${t}${t.includes("?")?"&":"?"}_wb=${this.tick}`:t;if(r===this.wanted)return;this.wanted=r;let n=new Image;n.onload=()=>{this.wanted===r&&(this.shown=r,this.failed=!1,this.requestUpdate())},n.onerror=()=>{this.wanted===r&&(this.failed=!this.shown,this.requestUpdate())},n.src=r}render(){let e=this.options,t=e.caption?this.capTpl.text(e.caption):"";this.style.setProperty("--fit",e.fit==="contain"?"contain":"cover"),this.style.setProperty("--r",`${Number(e.radius??28)}px`);let r=!e.url&&!e.entity?p("Bild-Link oder Entit\xE4t w\xE4hlen"):this.failed?p("Bild nicht ladbar"):"";return c`${this.shown?c`<img src=${this.shown} alt="" @error=${n=>n.target.style.visibility="hidden"} />`:c`<div class="ph">${r}</div>`}
    ${t?c`<div class="cap">${t}</div>`:u}`}};Qi.styles=[F,L`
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
    `];O("af-chart",Cr);O("af-gauge",Xi);O("af-image",Qi);var Ul=10*6e4,Ar=new Map,ks=()=>new Date().toDateString(),jl=(a,i,e)=>{let t=[i,e.language??"",e.source??""].join("|"),r=Ar.get(t);if(r?.pending)return r.pending;if(r&&r.day===ks()&&(r.data||Date.now()-r.at<Ul))return Promise.resolve(r.data);let n=a.callWS({type:"ambiframe/daily",kind:i,...e}).catch(()=>null).then(s=>{let o=s??r?.data??null;return Ar.set(t,{day:s?ks():r?.day??"",at:Date.now(),data:o}),o});return Ar.set(t,{day:r?.day??"",at:r?.at??0,data:r?.data??null,pending:n}),n},ii=class extends V{constructor(){super(...arguments);this.data=null;this.loaded=!1}get kind(){return this.options.kind==="quote"?"quote":"article"}connectedCallback(){super.connectedCallback(),this.timer=window.setInterval(()=>{this.load()},60*6e4)}disconnectedCallback(){super.disconnectedCallback(),clearInterval(this.timer)}shouldUpdate(e){return!(e.size===1&&e.has("hass"))||!this.loaded}willUpdate(e){this.hass&&(!this.loaded||e.has("options"))&&(this.loaded=!0,this.load())}async load(){if(!this.hass)return;let e=this.options,t=await jl(this.hass,this.kind,this.kind==="quote"?{source:e.source||void 0}:{language:e.language||void 0});(t||!this.data)&&(this.data=t),this.requestUpdate()}label(e){return this.options.label===!1?u:c`<div class="label">${this.options.label??e}</div>`}render(){let e=this.data;if(!e)return c`<div class="calm">${this.loaded?p("Wird geladen \u2026"):""}</div>`;if(this.kind==="quote"){let r=e.text.length>220?34:e.text.length>120?40:46;return c`<div class="quote" style="--q:${r}px">
        ${this.label(e.period==="week"?p("Zitat der Woche"):p("Zitat des Tages"))}
        <div class="mark display">“</div>
        <div class="q display">${e.text}</div>
        ${e.author?c`<div class="who">${e.author}</div>`:u}
      </div>`}let t=this.options.image===!1?"":e.image;return c`<div class="art">
      <div class="body">
        ${this.label(p("Artikel des Tages \xB7 Wikipedia"))}
        <div class="title display">${e.title}</div>
        <div class="text">${e.text}</div>
      </div>
      ${t?c`<div class="pic" style="background-image:url('${t}')"></div>`:u}
    </div>`}};ii.properties={...V.properties,data:{state:!0}},ii.styles=[F,L`
      :host {
        position: relative;
      }
      .art {
        display: flex;
        gap: 48px;
        height: 100%;
        align-items: stretch;
      }
      .body {
        flex: 1 1 0;
        min-width: 0;
        display: flex;
        flex-direction: column;
        justify-content: center;
        animation: daily-in 1s var(--af-ease, ease) backwards;
      }
      .title {
        font-size: calc(54px * var(--af-fs, 1));
        line-height: 1.08;
        margin: 14px 0 22px;
        text-wrap: balance;
      }
      .text {
        font-size: calc(22px * var(--af-fs, 1));
        line-height: 1.55;
        color: var(--af-ink-2);
        display: -webkit-box;
        -webkit-line-clamp: 8;
        -webkit-box-orient: vertical;
        overflow: hidden;
      }
      .pic {
        flex: 0 0 42%;
        border-radius: var(--af-card-radius, 28px);
        background: var(--af-surface) center / cover no-repeat;
        animation: daily-in 1.4s var(--af-ease-soft, ease) backwards;
      }
      .quote {
        height: 100%;
        display: flex;
        flex-direction: column;
        justify-content: center;
        align-items: center;
        text-align: center;
        padding: 0 6%;
        animation: daily-in 1.2s var(--af-ease, ease) backwards;
      }
      .mark {
        font-size: calc(120px * var(--af-fs, 1));
        line-height: 0.6;
        height: calc(56px * var(--af-fs, 1));
        color: var(--af-accent);
        opacity: 0.55;
      }
      .q {
        font-size: calc(var(--q, 46px) * var(--af-fs, 1));
        line-height: 1.3;
        text-wrap: balance;
        max-width: 1300px;
        margin-top: 18px;
      }
      .who {
        margin-top: 34px;
        font-size: calc(20px * var(--af-fs, 1));
        letter-spacing: 0.12em;
        text-transform: uppercase;
        color: var(--af-ink-2);
      }
      .quote .label {
        margin-bottom: 34px;
      }
      .calm {
        color: var(--af-ink-3);
        font-size: calc(18px * var(--af-fs, 1));
      }
      @keyframes daily-in {
        from {
          opacity: 0;
          transform: translateY(8px);
        }
      }
      @media (prefers-reduced-motion: reduce) {
        .body,
        .pic,
        .quote {
          animation: none;
        }
      }
    `];O("af-daily",ii);var Te={at:0,homes:{}},Vl=a=>(Te.loading||(Te.loading=a.callWS({type:"ambiframe/tibber/prices"}).then(i=>{Te.homes=Object.fromEntries(Object.entries(i.homes??{}).map(([e,t])=>[e,t.map(r=>({start:new Date(r.start),price:r.price}))])),Te.error=void 0}).catch(i=>{Te.error=i?.message??String(i)}).finally(()=>{Te.at=Date.now(),Te.loading=void 0})),Te.loading),Ji=(a,i=1)=>`${R(a*100,i)} ct`,ai=a=>a==null?"\u2013":Math.abs(a)>=1e3?`${R(a/1e3,1)} kW`:`${R(a,0)} W`,Gl=a=>{let i=new Map;for(let e of a){let t=new Date(e.start);t.setMinutes(0,0,0);let r=i.get(t.getTime())??[];r.push(e.price),i.set(t.getTime(),r)}return[...i.entries()].sort((e,t)=>e[0]-t[0]).map(([e,t])=>({start:new Date(e),price:t.reduce((r,n)=>r+n,0)/t.length}))},Kl=(a,i)=>{let e=Date.now()-36e5,t=a.filter(n=>n.start.getTime()>=e),r=null;for(let n=0;n+i<=t.length;n++){let s=t.slice(n,n+i),o=s.reduce((l,d)=>l+d.price,0)/i;(!r||o<r.avg)&&(r={start:s[0].start,end:new Date(s[i-1].start.getTime()+36e5),avg:o})}return r},ea=class extends Y{constructor(){super(...arguments);this.size={w:0,h:0};this.resize=new ResizeObserver(()=>{this.size={w:this.offsetWidth,h:this.offsetHeight},this.requestUpdate()})}connectedCallback(){super.connectedCallback(),this.resize.observe(this)}disconnectedCallback(){super.disconnectedCallback(),this.resize.disconnect()}shouldUpdate(){return!0}render(){let e=this.options;this.hass&&Date.now()-Te.at>15*6e4&&Vl(this.hass).then(()=>this.requestUpdate());let t=Te.homes,r=t[e.home]??Object.values(t)[0]??[],n=c`<div class="label">${e.label??p("Strompreis heute")}</div>`;if(!r.length)return c`${n}<div class="muted" style="margin-top:16px">${Te.error??(Te.at?p("Keine Preisdaten"):p("L\xE4dt \u2026"))}</div>`;let s=new Date;s.setHours(0,0,0,0);let o=s.getTime()+2*864e5,l=Gl(r.filter(S=>S.start.getTime()>=s.getTime()&&S.start.getTime()<o)),d=l.filter(S=>S.start.getTime()<s.getTime()+864e5),f=e.tomorrow===!1?d:l,h=[...r].reverse().find(S=>S.start.getTime()<=Date.now()),m=e.entity?oe(this.hass,e.entity)??h?.price:h?.price,g=[...d].map(S=>S.price).sort((S,Z)=>S-Z),v=S=>g[Math.floor((g.length-1)*S)],y=m==null?"":m<=v(1/3)?"good":m>=v(2/3)?"bad":"",k=p({good:"g\xFCnstig",bad:"teuer","":"normal"}[y]),C=g[0],T=g[g.length-1],z=g.reduce((S,Z)=>S+Z,0)/g.length,x=Kl(l,Number(e.window??2)),_=this.size.w||600,$=Math.max(90,Math.min(380,(this.size.h||360)-240)),H=Math.min(...f.map(S=>S.price))*.92,w=Math.max(...f.map(S=>S.price)),b=_/f.length,I=new Date;I.setMinutes(0,0,0);let D=f.map((S,Z)=>{let J=Math.max(3,(S.price-H)/(w-H||1)*($-22)),le=S.start.getTime()<I.getTime(),he=S.start.getTime()===I.getTime(),ye=he?"var(--af-ink)":S.price<=v(1/3)?"var(--af-good)":S.price>=v(2/3)?"var(--af-accent)":"var(--af-ink-3)",_e=S.start.getHours()%6===0?te`<text class="t3" x=${Z*b+b/2} y=${$} text-anchor="middle">${S.start.getHours()===0&&Z>0?p("morgen"):`${S.start.getHours()}`}</text>`:u;return te`<rect class="grow-y" style="--af-j:${(Z/f.length).toFixed(3)}" x=${Z*b+1.5} y=${$-20-J} width=${Math.max(2,b-3)} height=${J} rx="2" fill=${ye} opacity=${le?.3:he?1:.75}></rect>${_e}`});return c`${n}
      <div class="top">
        <div class="now display num">${m!=null?R(m*100,1):"\u2013"}<small>ct/kWh</small></div>
        <div>
          <div class="level ${y}">${k}</div>
          <div class="facts num">Ø ${Ji(z)} · ${Ji(C)} – ${Ji(T)}</div>
        </div>
      </div>
      ${x?c`<div class="best">${U("charge")}<span>${p("Am g\xFCnstigsten")} <b class="num">${q(x.start)}–${q(x.end)}</b> · Ø ${Ji(x.avg)}</span></div>`:u}
      <svg width=${_} height=${$} viewBox="0 0 ${_} ${$}">${D}</svg>
      ${e.note?c`<div class="note">${e.note}</div>`:u}`}};ea.styles=[F,L`
      :host {
        display: flex;
        flex-direction: column;
      }
      .top {
        display: flex;
        align-items: flex-end;
        gap: 40px;
        margin-top: 18px;
      }
      .now {
        font-size: 104px;
        line-height: 0.9;
      }
      .now small {
        font-size: 0.32em;
        margin-left: 0.1em;
        color: var(--af-ink-2);
        font-family: var(--af-sans);
        letter-spacing: 0;
      }
      .level {
        font-size: calc(22px * var(--af-fs, 1));
        margin-bottom: 8px;
      }
      .level.good {
        color: var(--af-good);
      }
      .level.bad {
        color: var(--af-alert);
      }
      .facts {
        font-size: calc(17px * var(--af-fs, 1));
        color: var(--af-ink-3);
        margin-top: 6px;
      }
      .best {
        display: flex;
        align-items: center;
        gap: 10px;
        font-size: calc(19px * var(--af-fs, 1));
        margin-top: 18px;
        color: var(--af-ink-2);
      }
      .best .ic {
        color: var(--af-accent);
        font-size: calc(22px * var(--af-fs, 1));
      }
      .best b {
        color: var(--af-ink);
        font-weight: 500;
      }
      svg {
        display: block;
        margin-top: auto;
        overflow: visible;
      }
      .t3 {
        fill: var(--af-ink-3);
        font: calc(15px * var(--af-fs, 1)) var(--af-sans);
      }
      .note {
        font-size: calc(16px * var(--af-fs, 1));
        color: var(--af-ink-3);
        margin-top: 10px;
      }
      .muted {
        color: var(--af-ink-3);
        font-size: calc(17px * var(--af-fs, 1));
      }
    `];var ta=class extends Y{watched(){let i=this.options;return[...(i.production??[]).map(e=>e.entity),i.consumption?.entity,i.forecast,i.forecast_remaining,i.extra]}render(){let i=this.options,t=(i.production??[]).map(m=>({name:m.name??B(this.hass,m.entity)?.attributes.friendly_name??m.entity,w:oe(this.hass,m.entity)})),r=t.reduce((m,g)=>m+(g.w??0),0),n=i.consumption?.entity?oe(this.hass,i.consumption.entity):null,s=n?Math.min(100,r/n*100):null,o=i.forecast?oe(this.hass,i.forecast):null,l=i.forecast_remaining?oe(this.hass,i.forecast_remaining):null,d=i.extra?B(this.hass,i.extra):void 0,f=c`<div>
      <div class="k">${U("solar")}${i.production_label??p("Erzeugung")}</div>
      <div class="v display num" style="--n:${ai(r).length}">${ai(r)}</div>
      <div class="src num">${t.map(m=>c`${m.name} ${ai(m.w)}<br />`)}</div>
    </div>`,h=i.consumption?.entity?c`<div>
              <div class="k">${U("home")}${i.consumption.name??p("Verbrauch")}</div>
              <div class="v display num" style="--n:${ai(n).length}">${ai(n)}</div>
              ${o!=null?c`<div class="src num">${p("Prognose heute {n} kWh",{n:R(o,1)})}${l!=null?c`<br />${p("noch {n} kWh",{n:R(l,1)})}`:u}</div>`:u}
            </div>`:u;return c`<div class="label">${i.label??p("Energie jetzt")}</div>
      <div class="row">${i.consumption_first?c`${h}${f}`:c`${f}${h}`}</div>
      ${s!=null?c`<div class="bar"><i style="width:${s}%"></i></div>
            <div class="share num">
              <span>${p("{n} % aus eigener Sonne",{n:R(s,0)})}</span>
              <span>${d?`${i.extra_name??d.attributes.friendly_name??""} ${R(ve(this.hass,i.extra),0)} ${d.attributes.unit_of_measurement??""}`:""}</span>
            </div>`:u}`}};ta.styles=[F,L`
      .row {
        display: grid;
        grid-template-columns: 1fr 1fr;
        gap: 32px;
        margin-top: 18px;
      }
      .row > div {
        container-type: inline-size;
        min-width: 0;
      }
      .k {
        display: flex;
        align-items: center;
        gap: 10px;
        font-size: calc(18px * var(--af-fs, 1));
        color: var(--af-ink-2);
      }
      .k .ic {
        font-size: calc(22px * var(--af-fs, 1));
        color: var(--af-accent);
      }
      /* Zahl und Einheit in einer Zeile: kleiner, sobald der Wert nicht mehr in die Spalte passt (--n = Zeichen) */
      .v {
        font-size: min(72px, calc(100cqi / (var(--n, 4) * 0.75) * var(--af-wide, 1)));
        line-height: 1;
        margin-top: 10px;
        white-space: nowrap;
      }
      .src {
        font-size: calc(16px * var(--af-fs, 1));
        color: var(--af-ink-3);
        margin-top: 8px;
        line-height: 1.5;
      }
      .bar {
        position: relative;
        height: var(--af-bar-h, 8px);
        border-radius: var(--af-bar-radius, 4px);
        background: var(--af-line);
        margin-top: 26px;
        overflow: hidden;
        -webkit-mask-image: var(--af-bar-mask, none);
        mask-image: var(--af-bar-mask, none);
      }
      .bar i {
        position: absolute;
        left: 0;
        top: 0;
        bottom: 0;
        border-radius: 4px;
        background: var(--af-accent);
      }
      .share {
        font-size: calc(16px * var(--af-fs, 1));
        color: var(--af-ink-3);
        margin-top: 10px;
        display: flex;
        justify-content: space-between;
      }
    `];O("af-price",ea);O("af-power",ta);var $s=(a,i,e)=>{let t=new Map;for(let r=i;r<=e;r++)t.set(a[r],r);return t},St=Ye(class extends Ze{constructor(a){if(super(a),a.type!==Di.CHILD)throw Error("repeat() can only be used in text expressions")}dt(a,i,e){let t;e===void 0?e=i:i!==void 0&&(t=i);let r=[],n=[],s=0;for(let o of a)r[s]=t?t(o,s):s,n[s]=e(o,s),s++;return{values:n,keys:r}}render(a,i,e){return this.dt(a,i,e).values}update(a,[i,e,t]){let r=gs(a),{values:n,keys:s}=this.dt(i,e,t);if(!Array.isArray(r))return this.ut=s,n;let o=this.ut??=[],l=[],d,f,h=0,m=r.length-1,g=0,v=n.length-1;for(;h<=m&&g<=v;)if(r[h]===null)h++;else if(r[m]===null)m--;else if(o[h]===s[g])l[g]=Je(r[h],n[g]),h++,g++;else if(o[m]===s[v])l[v]=Je(r[m],n[v]),m--,v--;else if(o[h]===s[v])l[v]=Je(r[h],n[v]),_t(a,l[v+1],r[h]),h++,v--;else if(o[m]===s[g])l[g]=Je(r[m],n[g]),_t(a,r[h],r[m]),m--,g++;else if(d===void 0&&(d=$s(s,g,v),f=$s(o,h,m)),d.has(o[h]))if(d.has(o[m])){let y=f.get(s[g]),k=y!==void 0?r[y]:null;if(k===null){let C=_t(a,r[h]);Je(C,n[g]),l[g]=C}else l[g]=Je(k,n[g]),_t(a,r[h],k),r[y]=null;g++}else Ui(r[m]),m--;else Ui(r[h]),h++;for(;g<=v;){let y=_t(a,l[v+1]);Je(y,n[g]),l[g++]=y}for(;h<=m;){let y=r[h++];y!==null&&Ui(y)}return this.ut=s,qi(a,l),De}});var ia=class extends EventTarget{constructor(){super(...arguments);this.data=new Map;this.subs=new Map}setHass(e){this.hass=e}get(e,t){if(!e)return;let r=`${e}|${t}`;if(!this.subs.has(r)&&this.hass){let n=this.hass.connection.subscribeMessage(s=>{this.data.set(r,s.forecast??[]),this.dispatchEvent(new Event("change"))},{type:"weather/subscribe_forecast",entity_id:e,forecast_type:t}).catch(()=>{});this.subs.set(r,n)}return this.data.get(r)}dispose(){for(let e of this.subs.values())e.then(t=>t?.());this.subs.clear()}},Dr=a=>a.mediaId??(a.url??"").split("?")[0],Nr=a=>{for(let i=a.length-1;i>0;i--){let e=Math.floor(Math.random()*(i+1));[a[i],a[e]]=[a[e],a[i]]}return a},Zl=6*36e5,Yl=a=>a.placeholder??(a.bing===!1?"none":"bing"),aa=class{constructor(i,e){this.getHass=i;this.getConfig=e;this.items=[];this.index=-1;this.loadedAt=0;this.seen=new Set}reload(){this.loading=void 0}async load(){let i=this.getHass(),e=this.getConfig();if(!i||!e)return;let t=[];if(e.folder)try{t=((await i.callWS({type:"media_source/browse_media",media_content_id:e.folder})).children??[]).filter(o=>o.media_class==="image"||/\.(jpe?g|png|webp|avif)$/i.test(o.title)).map(o=>({mediaId:o.media_content_id,credit:""}))}catch{}if(e.icloud)try{let s=await i.callWS({type:"ambiframe/photos/icloud",url:e.icloud});t=[...t,...s.map(o=>({url:o.url,credit:o.credit}))]}catch{}if(e.google)try{let s=await i.callWS({type:"ambiframe/photos/google",url:e.google});t=[...t,...s.map(o=>({url:o.url,credit:o.credit}))]}catch{}let r=Yl(e);if(r!=="none"&&(!t.length||(e.placeholder_mix??e.bing_mix)))try{let s=await i.callWS({type:"ambiframe/photos/placeholder",source:r});t=[...t,...s.map(o=>({url:o.url,credit:o.credit}))]}catch{}let n=t.filter(s=>!this.seen.has(Dr(s)));n.length||this.seen.clear(),this.items=n.length?[...Nr(n),...Nr(t.filter(s=>this.seen.has(Dr(s))))]:Nr(t),this.index=-1,this.loadedAt=Date.now()}async next(){let i=this.getConfig()?.icloud?3e5:Zl;if((!this.loading||Date.now()-this.loadedAt>i)&&(this.loading=this.load()),await this.loading,!this.items.length)return null;this.index=(this.index+1)%this.items.length;let e=this.items[this.index];this.seen.add(Dr(e));let t=this.getConfig()?.credit?e.credit:"";if(e.url)return{url:e.url,credit:t};let r=this.getHass();if(!r||!e.mediaId)return null;try{return{url:(await r.callWS({type:"media_source/resolve_media",media_content_id:e.mediaId,expires:3600})).url,credit:t}}catch{return null}}},Pr=new Map,zt=(a,i,e=2)=>{let t=`${[...i].sort().join(",")}|${e}`,r=Pr.get(t);if(r?.pending)return r.pending;if(r&&Date.now()-r.at<10*6e4)return Promise.resolve(r.events);let n=a.callWS({type:"call_service",domain:"calendar",service:"get_events",target:{entity_id:i},service_data:{duration:{days:e}},return_response:!0}).then(s=>Object.entries(s.response??{}).flatMap(([o,l])=>l.events.map(d=>({...d,calendar:o}))).sort((o,l)=>new Date(o.start).getTime()-new Date(l.start).getTime())).catch(()=>r?.events??[]).then(s=>(Pr.set(t,{at:Date.now(),events:s}),s));return Pr.set(t,{at:r?.at??0,events:r?.events??[],pending:n}),n},Ce=a=>!a.start.includes("T"),Lr=a=>a.h>a.w*1.1,ra=a=>new Promise(i=>{let e=new Image;e.onload=()=>i({w:e.naturalWidth,h:e.naturalHeight}),e.onerror=()=>i(null),e.src=a});var Ae=a=>ne(a?wt[a]??a:void 0),_s=a=>a==="\xB0C"||a==="\xB0F"?"\xB0":a?` ${a}`:"",Ss=L`
  .card .bigic {
    font-size: 60px;
    color: var(--af-accent);
    margin-top: 26px;
    display: flex;
    gap: 14px;
  }
  .line .binic {
    width: 1.35em;
    height: 1.35em;
    flex: none;
  }
  .card .bigic .binic {
    width: 92px;
    height: 92px;
  }
  .card .big {
    font-size: 128px;
    line-height: 0.9;
    margin-top: 22px;
  }
  .card .cond {
    font-size: 28px;
    margin-top: 16px;
  }
  .card .sub {
    font-size: calc(19px * var(--af-fs, 1));
    color: var(--af-ink-2);
    margin-top: 8px;
    line-height: 1.4;
  }
  .split {
    margin-top: auto;
    padding-top: 22px;
    border-top: 1px solid var(--af-line);
    display: flex;
    flex-direction: column;
    gap: 14px;
  }
  .split .r {
    display: flex;
    justify-content: space-between;
    font-size: calc(20px * var(--af-fs, 1));
  }
  .split .r span:first-child {
    color: var(--af-ink-2);
  }
  .cold {
    color: var(--af-cold);
  }
`,na=class extends V{watched(){let i=this.options;return[i.entity,i.sub?.entity,...(i.secondary??[]).map(e=>e.entity)]}formatted(i,e,t=1,r){let n=B(this.hass,i),s=ve(this.hass,i,e),o=parseFloat(String(s)),l=r??(e?"":n?.attributes.unit_of_measurement);return Number.isFinite(o)?`${R(o,t)}${_s(l)}`:String(s??"\u2013")}render(){let i=this.options,e=i.decimals??1,t=this.formatted(i.entity,i.attribute,e,i.unit),r=i.name??ce(this.hass,i.entity),n=(l,d)=>{let f=oe(this.hass,l,d);return i.cold!=null&&f!=null&&f<Number(i.cold)};if(this.toggleAttribute("huge",i.style==="huge"),i.style==="huge")return c`<div class="huge">
        <div class="name">${i.icon?c`${Ae(i.icon)} `:u}${r}</div>
        <div class="big display num ${n(i.entity,i.attribute)?"cold":""}" style="--n:${Math.max(2,t.length)}">${t}</div>
      </div>`;if(i.style!=="card")return c`<div class="plain">
        <div class="name">${i.icon?c`${Ae(i.icon)} `:u}${r}</div>
        <div class="big display num ${n(i.entity,i.attribute)?"cold":""}">${t}</div>
      </div>`;let s=i.sub?.entity?`${this.formatted(i.sub.entity,i.sub.attribute,0,"")} ${i.sub.suffix??""}`:"",o=i.secondary??[];return c`<div class="card" style="width:100%">
      <div class="label">${i.label??""}</div>
      <div class="bigic">${Ae(i.icon??"thermo")}</div>
      <div class="big display num ${n(i.entity,i.attribute)?"cold":""}">${t}</div>
      <div class="cond">${r}</div>
      ${s?c`<div class="sub num">${s}</div>`:u}
      ${o.length?c`<div class="split">
            ${o.map(l=>c`<div class="r num ${n(l.entity,l.attribute)?"cold":""}">
                <span>${l.name??ce(this.hass,l.entity)}</span><span>${this.formatted(l.entity,l.attribute,l.decimals??1)}</span>
              </div>`)}
          </div>`:u}
    </div>`}};na.styles=[F,je,Ss,L`
      .plain .name {
        font-size: calc(19px * var(--af-fs, 1));
        color: var(--af-ink-2);
      }
      .plain .big {
        font-size: 88px;
        line-height: 1;
        margin-top: 12px;
      }
      /* Riesig: ein Wert füllt das Feld – lesbar von weit weg */
      :host([huge]) {
        container-type: size;
      }
      .huge {
        width: 100%;
        height: 100%;
        display: flex;
        flex-direction: column;
        justify-content: center;
        align-items: center;
      }
      .huge .name {
        font-size: max(22px, 7cqh);
        color: var(--af-ink-2);
      }
      .huge .big {
        font-size: min(62cqh, calc(165cqw / var(--n, 4)));
        line-height: 1.05;
        white-space: nowrap;
      }
    `];var Ts=a=>a==null?null:a>=65?{tone:"bad",text:"l\xFCften"}:a>=60?{tone:"warn",text:"etwas feucht"}:a<35?{tone:"dry",text:"zu trocken"}:{tone:"good",text:"gut"},sa=class extends V{rooms(){return this.options.rooms??[]}adviceLine(){let i=s=>this.rooms().filter(o=>Ts(oe(this.hass,o.humidity))?.tone===s).map(o=>o.name),e=[...i("bad"),...i("warn")],t=i("dry"),r=s=>s.length>1?`${s.slice(0,-1).join(", ")} ${p("und")} ${s.at(-1)}`:s[0],n=[e.length?p("L\xFCften: {rooms}",{rooms:r(e)}):"",t.length?p("Zu trocken: {rooms}",{rooms:r(t)}):""].filter(Boolean);return c`<div class="advice ${n.length?"":"ok"}">${Ae(n.length?"window":"check")}<span>${n.length?n.join(" \xB7 "):p("\xDCberall gutes Raumklima")}</span></div>`}watched(){return this.rooms().flatMap(i=>[i.temperature,i.humidity,i.climate,...i.windows??[]])}render(){let i=Number(this.options.cold??16),e=Number(this.options.warm??26),t=Number(this.options.columns??3);return c`${this.options.advice?this.adviceLine():u}<div class="grid" style="grid-template-columns:repeat(${t},1fr)">
      ${this.rooms().map(r=>{let n=r.temperature?.startsWith("climate."),s=oe(this.hass,r.temperature,n?"current_temperature":void 0),o=oe(this.hass,r.humidity),l=(r.windows??[]).some(g=>B(this.hass,g)?.state==="on"),d=B(this.hass,r.climate??(n?r.temperature:void 0)),f=l?p("Fenster offen"):"";!f&&d?.attributes.hvac_action==="heating"&&(f=p("heizt auf {temp}\xB0",{temp:R(d.attributes.temperature,0)}));let h=this.options.advice?Ts(o):null;!f&&o!=null&&(f=`${R(o,0)} %`);let m=s==null?"":s<i?"cold":s>e?"warm":"";return c`<div class="${m}">
          <div class="n">${r.name}</div>
          <div class="v display num">${R(s,1)}°</div>
          <div class="s num">${f||c`&nbsp;`}${h&&!l?c` <b class="adv ${h.tone}">${p(h.text)}</b>`:u}</div>
        </div>`})}
    </div>`}};sa.styles=[F,L`
      /* In einer Karte stehen die Werte mittig (sonst oben angeklebt, unten leer); frei stehend bündig mit den Nachbarn */
      .grid {
        display: grid;
        column-gap: 24px;
        row-gap: 64px;
        box-sizing: border-box;
        min-height: 100%;
        align-content: var(--af-fill-align, start);
        padding-top: var(--af-fill-pad, 40px);
      }
      .n {
        font-size: calc(19px * var(--af-fs, 1));
        color: var(--af-ink-2);
      }
      .grid > div {
        container-type: inline-size;
        min-width: 0;
      }
      /* passt in die Spalte – breite Schriften (LED-Punkte, Monospace) setzen --af-wide kleiner */
      .v {
        font-size: min(88px, calc(44cqi * var(--af-wide, 1)));
        line-height: 1;
        margin-top: 14px;
        white-space: nowrap;
      }
      .s {
        font-size: calc(16px * var(--af-fs, 1));
        color: var(--af-ink-3);
        margin-top: 10px;
      }
      .cold .v,
      .cold .s {
        color: var(--af-cold);
      }
      .warm .v {
        color: var(--af-alert);
      }
      .adv {
        font-weight: 500;
      }
      .adv.good {
        color: var(--af-good);
      }
      .adv.warn {
        color: var(--af-warn, var(--af-alert));
      }
      .adv.bad {
        color: var(--af-alert);
      }
      .adv.dry {
        color: var(--af-cold);
      }
      .advice {
        display: flex;
        align-items: center;
        gap: 12px;
        font-size: calc(22px * var(--af-fs, 1));
        color: var(--af-alert);
      }
      .advice.ok {
        color: var(--af-good);
      }
      .advice .ic {
        font-size: 1.2em;
      }
    `];var Xl=new Set(["window","door","garage_door","opening"]),Ql=(a,i)=>{let e=a.states[i]?.attributes;return Array.isArray(e?.entity_id)||!!e?.is_hue_group},oa=class extends Y{shouldUpdate(){return!0}items(){let i=this.hass;if(!i)return[];let e=this.options,t=[],r=Date.now();if(e.windows==="auto")for(let s of Object.values(i.states))s.entity_id.startsWith("binary_sensor.")&&s.state==="on"&&Xl.has(s.attributes.device_class)&&t.push({icon:s.attributes.device_class==="window"?"window":"door",title:`${s.attributes.friendly_name??s.entity_id} offen`,sub:Oe(i,s.entity_id)??""});else if(Array.isArray(e.windows))for(let s of e.windows)B(i,s.entity)?.state==="on"&&t.push({icon:"window",title:p("{name} offen",{name:s.name??ce(i,s.entity)}),sub:s.room??Oe(i,s.entity)??""});for(let s of e.appliances??[]){let o=B(i,s.entity);o&&o.state===(s.on??"on")&&t.push({icon:s.icon??"washer",title:p("{name} l\xE4uft",{name:s.name??ce(i,s.entity)}),sub:p("seit {time}",{time:ct(r-new Date(o.last_changed).getTime())})})}if(e.lights==="auto"){let s=Object.values(i.states).filter(o=>o.entity_id.startsWith("light.")&&o.state==="on"&&!Ql(i,o.entity_id));if(s.length){let o=s.map(l=>l.attributes.friendly_name??l.entity_id);t.push({icon:"bulb",title:s.length===1?p("1 Licht an"):p("{n} Lichter an",{n:s.length}),sub:o.slice(0,3).join(", ")+(o.length>3?" \u2026":"")})}}let n=yr(i,e.waste,Number(e.waste_days??2));if(n&&e.waste){let s=String(ve(i,e.waste,"message")??p("M\xFCll"));t.push({icon:"bin",pic:Qe(s),title:s,sub:p("Abholung {when}",{when:ke(n)})})}for(let s of e.extra??[])B(i,s.entity)?.state===(s.state??"on")&&t.push({icon:s.icon??"info",title:s.text??ce(i,s.entity),sub:""});return t.length||t.push({icon:"check",title:e.calm_title??p("Alles ruhig"),sub:e.calm_text??p("Nichts offen, nichts l\xE4uft")}),t.slice(0,Number(e.max??5))}render(){return c`${this.options.label===!1?u:c`<div class="label">${this.options.label??"Gerade"}</div>`}
      ${this.items().map(i=>c`<div class="item">${i.pic??Ae(i.icon)}<div><div class="a">${i.title}</div>${i.sub?c`<div class="b">${i.sub}</div>`:u}</div></div>`)}`}};oa.styles=[F,L`
      .item {
        display: flex;
        gap: 16px;
        align-items: flex-start;
        padding: calc(18px * var(--af-dense, 1)) 0;
        border-top: 1px solid var(--af-line);
      }
      .item .binic {
        width: 30px;
        height: 30px;
        flex: none;
        margin-top: -2px;
      }
      .item .ic {
        font-size: 26px;
        color: var(--af-accent);
        margin-top: 1px;
      }
      .a {
        font-size: calc(21px * var(--af-fs, 1));
      }
      .b {
        font-size: calc(16px * var(--af-fs, 1));
        color: var(--af-ink-3);
        margin-top: 5px;
        line-height: 1.4;
      }
      .label {
        margin-bottom: 14px;
        padding-top: 6px;
      }
    `];var la=class extends Y{watched(){return[this.options.entity]}titlesOn(i,e){let t=this.options,r=`${t.entity}|${i.getTime()}`;if(this.hass&&this.sameDay?.key!==r&&this.loadingKey!==r){this.loadingKey=r;let s=i.toLocaleDateString("sv");zt(this.hass,[t.entity],Math.max(1,se(i)+1)).then(o=>{let l=d=>Ce(d)?d.start.slice(0,10):Q(d.start)?.toLocaleDateString("sv");this.sameDay={key:r,titles:[...new Set(o.filter(d=>l(d)===s).map(d=>d.summary).filter(Boolean))]},this.requestUpdate()})}let n=this.sameDay?.key===r&&this.sameDay.titles.length?this.sameDay.titles:[e];return n.includes(e)||!e?n:[e,...n]}nextPickup(){let i=`${this.options.entity}|${new Date().toLocaleDateString("sv")}`;if(this.hass&&this.upcoming?.key!==i&&this.loadingKey!==i){this.loadingKey=i;let e=new Date().toLocaleDateString("sv");zt(this.hass,[this.options.entity],31).then(t=>{let r=o=>Ce(o)?o.start.slice(0,10):Q(o.start)?.toLocaleDateString("sv"),n=t.find(o=>(r(o)??"")>e),s=n&&r(n);this.upcoming=n&&s?{key:i,start:Ce(n)?new Date(`${s}T00:00:00`):Q(n.start),titles:[...new Set(t.filter(o=>r(o)===s).map(o=>o.summary).filter(Boolean))]}:{key:i,start:new Date(NaN),titles:[]},this.requestUpdate()})}return this.upcoming?.key===i?this.upcoming.titles.length?this.upcoming:null:void 0}render(){let i=this.options,e=B(this.hass,i.entity),t=Q(e?.attributes.start_time);if(!e||!t)return u;let r=i.waste??/waste|abfall|muell|müll|trash/i.test(i.entity??""),n;if(r&&se(t)<=0){let f=this.nextPickup();if(!f)return u;t=f.start,n=f.titles}if(i.days!=null&&(se(t)<0||se(t)>Number(i.days)))return u;n??=this.titlesOn(t,String(e.attributes.message??""));let s=n.length>1?`${n.slice(0,-1).join(", ")} ${p("und")} ${n.at(-1)}`:n[0]??"",o=`${ke(t)}${e.attributes.all_day?"":`, ${p("{time} Uhr",{time:q(t)})}`}`,l=r&&!i.icon?n.map(f=>Qe(f)):Ae(i.icon??(r?"bin":"calendar"));if(i.variant==="line")return c`<div class="line">${l}<span>${s} ${o}</span></div>`;let d=se(t)===1?p("heute Abend"):p("{day} Abend",{day:ke(new Date(t.getTime()-864e5))});return c`<div class="card" style="width:100%">
      <div class="label">${i.label??(r?p("M\xFCll"):p("Termin"))}</div>
      <div class="bigic">${l}</div>
      <div class="big display" style="font-size:72px;margin-top:28px">${s}</div>
      <div class="cond">${r?p("Abholung"):""} ${o}</div>
      <div class="sub">${t.toLocaleDateString(ee(),{weekday:"long",day:"numeric",month:"long"})}</div>
      ${r?c`<div class="split"><div class="r"><span>${p("Rausstellen")}</span><span>${d}</span></div></div>`:u}
    </div>`}};la.styles=[F,je,Ss,L`.line { font-size: calc(21px * var(--af-fs, 1)); color: var(--af-ink-2); display:flex; gap:10px; align-items:center } .line .ic { color: var(--af-accent); font-size: 22px }`];var zs=a=>Object.keys(a?.states??{}).filter(i=>i.startsWith("sensor.")&&/waste|abfall|muell|müll|tonne/i.test(i)&&/_(tage|days)$/.test(i)).map(i=>({entity:i,name:i.replace(/^sensor\.(waste_collection_schedule_)?/,"").replace(/_(tage|days)$/,"").split("_").map(e=>e.charAt(0).toUpperCase()+e.slice(1)).join(" ")})),Hr=(a,i)=>{let e=i.bins?.length?i.bins:zs(a),t=new Map;for(let r of e){let n=Fi(a,r.entity);if(n==null||n<0||n>Number(i.days??7))continue;let s=r.name||ce(a,r.entity);t.set(n,[...t.get(n)??[],{name:s,color:r.color}])}return[...t.entries()].sort((r,n)=>r[0]-n[0]).map(([r,n])=>({days:r,bins:n}))},Ir=a=>{if(a<=2)return[p("heute"),p("morgen"),p("\xFCbermorgen")][a];if(a>=7)return p("in {n} Tagen",{n:a});let i=new Date;return i.setDate(i.getDate()+a),p("am {day}",{day:i.toLocaleDateString(ee(),{weekday:"long"})})},Es=a=>(a??[]).flatMap(i=>[i.entity??"",...Es(i.conditions)]).filter(Boolean),Ms=520,Jl=["on","run","running","printing","prepare","pause","paused","delayedstart","cleaning"],ec=(a,i)=>{let e=B(a,i);if(!e||["unknown","unavailable",""].includes(e.state))return null;if(e.attributes.device_class==="timestamp"||/^\d{4}-\d{2}-\d{2}T/.test(e.state)){let n=Q(e.state),s=n?n.getTime()-Date.now():0;return s>0?s:null}let t=parseFloat(e.state);if(!Number.isFinite(t)||t<=0)return null;let r=String(e.attributes.unit_of_measurement??"min");return t*(r==="h"?36e5:r==="s"?1e3:6e4)},ca=class extends Y{constructor(){super(...arguments);this.turn=0;this.shown=!1;this.events=[];this.eventsKey="";this.lastParts=new Map;this.leaving=new Map;this.rects=new Map}connectedCallback(){super.connectedCallback(),this.turnTimer=window.setInterval(()=>{(this.options.items??[]).some(e=>e.type==="waste")&&(this.turn++,this.requestUpdate())},6e3)}disconnectedCallback(){super.disconnectedCallback(),clearInterval(this.turnTimer)}updated(e){super.updated(e);for(let t of this.renderRoot.querySelectorAll(".part")){let r=t.dataset.key?this.rects.get(t.dataset.key):void 0;if(r&&this.shown&&!t.classList.contains("out")){let s=t.getBoundingClientRect(),o=r.left-s.left,l=r.top-s.top;(Math.abs(o)>1||Math.abs(l)>1)&&t.animate([{transform:`translate(${o}px, ${l}px)`},{transform:"none"}],{duration:700,easing:"cubic-bezier(0.22, 0.8, 0.24, 1)"})}let n=(t.textContent??"").replace(/\s+/g," ").trim();this.shown&&t.dataset.text!==n&&!t.querySelector(".rot")&&!t.classList.contains("out")&&(t.classList.remove("in"),t.offsetWidth,t.classList.add("in")),t.dataset.text=n}this.shown=!0}watched(){return(this.options.items??[]).flatMap(e=>[e.entity,e.remaining,e.progress,e.detail,...e.entities??[],...(e.list??[]).map(t=>t.entity),...Es(e.show_if),...e.type==="waste"?(e.bins?.length?e.bins:zs(this.hass)).map(t=>t.entity):[]])}agenda(e){let t=e.entities?.length?e.entities:Object.keys(this.hass?.states??{}).filter(g=>g.startsWith("calendar.")).slice(0,3),r=t.join(",");this.hass&&t.length&&zt(this.hass,t,2).then(g=>{(g!==this.events||r!==this.eventsKey)&&(this.events=g,this.eventsKey=r,this.requestUpdate())});let n=Date.now(),s=n+Number(e.hours??24)*36e5,o=this.events.filter(g=>{let v=Q(g.start)?.getTime()??0;return(Q(g.end)?.getTime()??0)>n&&v<s&&!(Ce(g)&&se(new Date(v))<0)}),l=o.find(g=>!Ce(g))??o[0];if(!l)return null;let d=Q(l.start),f=Q(l.end),h=ke(d).replace(/^./,g=>g.toUpperCase()),m=Ce(l)?`${h}: ${l.summary}`:d.getTime()<=n?p("Jetzt: {what} bis {time}",{what:l.summary,time:q(f)}):`${h} ${q(d)} ${l.summary}`;return c`${Ae(e.icon??"calendar")}<span>${m}</span>`}willUpdate(e){super.willUpdate?.(e),this.rects.clear();for(let t of this.renderRoot?.querySelectorAll?.(".part")??[])t.dataset.key&&this.rects.set(t.dataset.key,t.getBoundingClientRect())}render(){let t=(this.options.items??[]).map(s=>s.show_if?.length&&!s.show_if.every(o=>Ve(this.hass,o))?null:s).map(s=>{if(!s)return null;let o=B(this.hass,s.entity);switch(s.type){case"weather":return o?c`${ne(Ne(o.state))}<span class="num">${R(o.attributes.temperature,0)}°</span><span>${Xe(o.state)}</span>`:null;case"calendar":{let l=yr(this.hass,s.entity,Number(s.days??2));return l?c`<span>${o?.attributes.message??""} ${ke(l)}</span>`:null}case"entity":{if(!o)return null;let l=parseFloat(o.state),d=Number.isFinite(l)?`${R(l,1)}${_s(o.attributes.unit_of_measurement)}`:o.state;return c`${s.icon?Ae(s.icon):u}<span>${s.name?`${s.name} `:""}${d}</span>`}case"text":return s.text?c`<span>${s.text}</span>`:null;case"agenda":return this.agenda(s);case"status":{if(!o||o.state!==String(s.state??"on"))return null;let l=(s.list??[]).filter(f=>B(this.hass,f.entity)?.state==="on");if(s.list?.length&&!l.length)return null;let d=l.map(f=>f.name??ce(this.hass,f.entity)).join(", ");return c`${Ae(s.icon??"info")}<span>${s.text??s.name??ce(this.hass,s.entity)}${d?` \xB7 ${d}`:""}</span>`}case"device":{let l=s.state?s.state.split(",").map(g=>g.trim()):Jl;if(!o||!l.includes(o.state))return null;let d=oe(this.hass,s.progress),f=ec(this.hass,s.remaining),h=ve(this.hass,s.detail),m=[s.name??ce(this.hass,s.entity),h&&!["unknown","unavailable"].includes(String(h))?String(h):"",d!=null?`${R(d,0)} %`:"",f!=null?s.show_end?p("fertig {time}",{time:q(new Date(Date.now()+f))}):p("noch {time}",{time:ct(f)}):"",o.state.startsWith("pause")?p("pausiert"):""].filter(Boolean);return c`${Ae(s.icon??"washer")}<span>${m.join(" \xB7 ")}</span>`}case"media":{let d=(s.entities?.length?s.entities:s.entity?[s.entity]:[]).map(g=>B(this.hass,g)).find(g=>g?.state==="playing");if(!d)return null;let f=d.attributes,h=[f.media_title,f.media_series_title??f.media_artist].filter(Boolean).join(" \u2013 ");if(!h)return null;let m=`${h}${f.app_name?` (${f.app_name})`:""}`;return c`${Ae(s.icon??"tv")}<span>${s.name??String(f.friendly_name??"").replace(/\s+/g," ")}: ${m}</span>`}case"waste":{let l=Hr(this.hass,s);if(!l.length)return null;let d=l[this.turn%l.length],f=d.bins.map(m=>m.name),h=f.length>1?`${f.slice(0,-1).join(", ")} ${p("und")} ${f.at(-1)}`:f[0];return me(`${d.days}|${h}`,c`<span class="rot">${s.icon?Ae(s.icon):u}${d.bins.map(m=>Qe(m.name,m.color))}<span>${h} ${Ir(d.days)}</span></span>`)}default:return null}}),r=Date.now();t.forEach((s,o)=>{let l=String(o);s?(this.lastParts.set(l,s),this.leaving.delete(l)):this.lastParts.has(l)&&this.shown&&!this.leaving.has(l)&&(this.leaving.set(l,{tpl:this.lastParts.get(l),until:r+Ms}),this.lastParts.delete(l),window.setTimeout(()=>this.requestUpdate(),Ms+20))});for(let[s,o]of this.leaving)o.until<=r&&this.leaving.delete(s);let n=t.map((s,o)=>{let l=String(o),d=this.leaving.get(l);return s?{key:l,tpl:s,out:!1}:d?{key:l,tpl:d.tpl,out:!0}:null}).filter(s=>!!s);return c`<div class="line">
      ${St(n,s=>s.key,(s,o)=>c`<span class="part ${s.out?"out":""}" data-key=${s.key}>${o?c`<span class="dot"></span>`:u}${s.tpl}</span>`)}
    </div>`}};ca.styles=[F,je,L`
      .line {
        display: flex;
        align-items: center;
        flex-wrap: wrap;
        gap: 12px;
        font-size: calc(21px * var(--af-fs, 1));
        color: var(--af-ink-2);
        text-shadow: 0 2px 28px rgba(0, 0, 0, 0.35);
      }
      .ic {
        font-size: calc(24px * var(--af-fs, 1));
        color: var(--af-accent);
      }
      .part {
        display: inline-flex;
        align-items: center;
        gap: 12px;
        white-space: nowrap;
      }
      .part .dot {
        margin-right: 0;
      }
      /* Verschwindendes Teil blendet aus, danach rücken die anderen weich nach */
      .part.out {
        animation: part-out 0.5s var(--af-ease) both;
      }
      @keyframes part-out {
        to {
          opacity: 0;
          filter: blur(2px);
        }
      }
      /* Neues oder geändertes Teil weich einblenden (z. B. „noch 2:09 h“ → „noch 2:08 h“) */
      .part.in {
        animation: part-in 0.9s var(--af-ease) both;
      }
      @keyframes part-in {
        from {
          opacity: 0;
          transform: translateY(5px);
          filter: blur(2px);
        }
      }
      @media (prefers-reduced-motion: reduce) {
        .part.in {
          animation: none;
        }
      }
      .rot {
        display: inline-flex;
        align-items: center;
        gap: 10px;
        animation: rot-in 0.8s var(--af-ease) backwards;
      }
      @keyframes rot-in {
        from {
          opacity: 0;
          transform: translateY(6px);
        }
      }
      .binic {
        width: 1.35em;
        height: 1.35em;
        flex: none;
      }
    `];O("af-value",na);O("af-rooms",sa);O("af-status",oa);O("af-calendar",la);O("af-infoline",ca);var Ct=L`
  .label {
    margin-bottom: calc(14px * var(--af-dense, 1));
  }
  .row {
    display: flex;
    align-items: center;
    gap: 16px;
    padding: calc(16px * var(--af-dense, 1)) 0;
    border-top: 1px solid var(--af-line);
  }
  .row:first-of-type {
    border-top: 0;
  }
  .row > .ic,
  .badge {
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
    color: var(--af-good);
  }
  .warn {
    color: var(--af-accent);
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
`,Cs=a=>a?.state==="on",pa=class extends Y{watched(){let i=this.options;return[i.battery,i.range,i.charging,i.plugged,i.charger_power,i.time_full,i.location,i.lock,i.limit,i.inside_temp,i.outside_temp,i.odometer,...i.tires??[]]}render(){let i=this.options,e=this.hass,t=oe(e,i.battery),r=oe(e,i.range),n=oe(e,i.limit),s=B(e,i.location),o=Cs(B(e,i.charging)),l=Cs(B(e,i.plugged)),d=oe(e,i.charger_power),f=Q(ve(e,i.time_full)),h=B(e,i.lock),m=oe(e,i.inside_temp),g=oe(e,i.outside_temp),v=oe(e,i.odometer),y=(i.tires??[]).map(z=>oe(e,z)).filter(z=>z!=null).map(z=>z>10?z*.0689476:z),k=Mr(e,s?.state),C=B(e,"zone.home");if(s&&s.state!=="home"&&C&&s.attributes.latitude!=null){let z=_r(C.attributes.latitude,C.attributes.longitude,s.attributes.latitude,s.attributes.longitude);k=`${k} \xB7 ${R(z,z<10?1:0)} km`}let T=o?c`${U("charge")}${p("L\xE4dt")}${d?` \xB7 ${R(d,1)} kW`:""}${f?` \xB7 ${p("voll um {time}",{time:q(f)})}`:""}`:l?c`${U("plug")}${p("Angesteckt")}`:c`${U("car")}${s?.state==="home"?p("Steht zuhause"):p("Unterwegs")}`;return c`<div class="head">
        <div class="label">${i.name??p("Auto")}</div>
        ${s?c`<div class="place">${U("pin")}${k}</div>`:u}
      </div>
      ${i.image?c`<img class="photo" src=${i.image} alt="" />`:c`<div class="car">${U("car")}</div>`}
      <div class="main">
        <div class="pct display num">${R(t,0)}<small>%</small></div>
        ${r!=null?c`<div class="km display num">${R(r,0)}<small>km</small></div>`:u}
      </div>
      <div class="battery">
        <i style="width:${Math.max(0,Math.min(100,t??0))}%"></i>
        ${n!=null&&n<100?c`<b style="left:${n}%"></b>`:u}
      </div>
      <div class="status">${T}</div>
      <div class="facts num">
        ${h?c`<span>${U(h.state==="locked"?"lock":"unlock")}${h.state==="locked"?p("Verriegelt"):p("Offen")}</span>`:u}
        ${m!=null?c`<span>${U("thermo")}${p("Innen {temp}\xB0",{temp:R(m,0)})}</span>`:u}
        ${n!=null?c`<span>${p("Ladelimit {n} %",{n:R(n,0)})}</span>`:u}
        ${g!=null?c`<span>${p("Au\xDFen {temp}\xB0",{temp:R(g,0)})}</span>`:u}
        ${v!=null?c`<span>${R(v,0)} km</span>`:u}
        ${y.length?c`<span class="tires">${U("car")}${y.map(z=>R(z,1)).join(" \xB7 ")} bar</span>`:u}
      </div>`}};pa.styles=[F,L`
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
        color: var(--af-accent);
        margin-top: 22px;
      }
      .photo {
        display: block;
        width: 100%;
        max-height: 34%;
        object-fit: contain;
        border-radius: 14px;
        margin-top: 12px;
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
      .facts span {
        display: inline-flex;
        align-items: center;
        gap: 6px;
      }
    `];var ha=class extends Y{watched(){return(this.options.persons??[]).flatMap(i=>[i.entity,i.location])}render(){let i=this.hass,e=B(i,"zone.home"),t=this.options.persons??[];return c`${this.options.label===!1?u:c`<div class="label">${this.options.label??p("Familie")}</div>`}
      ${t.map(r=>{let n=B(i,r.entity);if(!n)return u;let s=r.name??n.attributes.friendly_name??r.entity,o=n.attributes.entity_picture,l=B(i,r.location),d=Mr(i,n.state);if(n.state!=="home"){let f=l?.attributes["Sub Locality"]||l?.attributes.Locality;if(f&&n.state==="not_home"&&(d=f),e&&n.attributes.latitude!=null){let h=_r(e.attributes.latitude,e.attributes.longitude,n.attributes.latitude,n.attributes.longitude);h>=.3&&(d=`${d} \xB7 ${R(h,h<10?1:0)} km`)}}return c`<div class="row">
          <div class="avatar ${n.state==="home"?"home":""}" style=${o?`background-image:url('${o}')`:""}>${o?"":s.slice(0,1)}</div>
          <div class="grow">
            <div class="a">${s}</div>
            <div class="b">${U(n.state==="home"?"home":"pin")}${d}<span class="since">· ${ge(n.last_changed)}</span></div>
          </div>
        </div>`})}`}};ha.styles=[F,Ct,L`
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
    `];var As={cleaning:"Saugt",docked:"In der Station",returning:"F\xE4hrt zur\xFCck",paused:"Pausiert",idle:"Bereit",error:"St\xF6rung"},Et=(a,i,e)=>{let t=i.split(".")[1];return e.map(r=>`sensor.${t}_${r}`).find(r=>a?.states[r])},tc=(a,i)=>{let e=a?.entities,t=e?.[i]?.device_id,r=t?Object.values(e??{}).filter(s=>s.device_id===t&&s.entity_id.startsWith("image.")).map(s=>s.entity_id):[],n=i.split(".")[1];return r.find(s=>/map|karte/.test(s))??r[0]??[`image.${n}_map_0`,`image.${n}_map`].find(s=>a?.states[s])},fa=class extends Y{vacuums(){return(this.options.vacuums??[]).map(i=>({...i,battery:i.battery??Et(this.hass,i.entity,["batterie","battery"]),status:i.status??Et(this.hass,i.entity,["status"]),room:i.room??Et(this.hass,i.entity,["aktueller_raum","current_room"]),progress:i.progress??Et(this.hass,i.entity,["reinigungsfortschritt","cleaning_progress"]),last_end:i.last_end??Et(this.hass,i.entity,["letztes_reinigungsende","last_clean_end"]),area:i.area??Et(this.hass,i.entity,["reinigungsbereich","cleaning_area"]),map:this.options.maps===!1||i.map===!1?void 0:i.map??tc(this.hass,i.entity)}))}watched(){return this.vacuums().flatMap(i=>[i.entity,i.battery,i.status,i.room,i.progress,i.last_end,i.area,i.map||void 0]).concat(this.options.map)}render(){let i=this.hass,e=this.vacuums(),t=B(i,this.options.map);return c`${this.options.label===!1?u:c`<div class="label">${this.options.label??p("Saugroboter")}</div>`}
      ${e.map(r=>{let n=B(i,r.entity);if(!n)return u;let s=ve(i,r.status),o=n.state==="cleaning"||n.state==="returning",l=As[n.state]?p(As[n.state]):n.state;n.state==="docked"&&s==="charging"&&(l=p("L\xE4dt in der Station"));let d=oe(i,r.battery),f=ve(i,r.room),h=oe(i,r.progress),m=Q(ve(i,r.last_end)),g=oe(i,r.area),v=r.map?B(i,r.map)?.attributes.entity_picture:void 0,y=o?`${f??""}${h?` \xB7 ${R(h,0)} %`:""}`:m?`${p("Zuletzt fertig {when}",{when:`${ke(m)} ${q(m)}`})}${g?` \xB7 ${R(g,0)} m\xB2`:""}`:"";return c`<div class="row">
          <div class="badge ${o?"active":""}">${U("robot")}</div>
          <div class="grow">
            <div class="a">${r.name??n.attributes.friendly_name??r.entity}</div>
            <div class="b">${l}${y?` \xB7 ${y}`:""}</div>
            ${o&&h!=null?c`<div class="meter progress"><i style="width:${h}%"></i></div>`:u}
          </div>
          ${d!=null?c`<div class="end"><div class="val num">${R(d,0)} %</div><div class="meter"><i style="width:${d}%"></i></div></div>`:u}
          ${v?c`<div class="mini" style="background-image:url('${v}')"></div>`:u}
        </div>`})}
      ${t?.attributes.entity_picture?c`<div class="map"><img src=${t.attributes.entity_picture} alt="Karte" @error=${r=>r.target.style.visibility="hidden"} /></div>`:u}`}};fa.styles=[F,Ct,L`
      .badge {
        width: 52px;
        height: 52px;
        border-radius: 50%;
        display: grid;
        place-items: center;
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
      .progress {
        margin-top: 10px;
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
    `];var ua=class extends Y{watched(){return(this.options.bins??[]).flatMap(i=>[i.entity,i.out])}render(){let i=this.options,e=Number(i.highlight??1),t=(i.bins??[]).map(r=>({...r,days:Fi(this.hass,r.entity)})).filter(r=>r.days!=null&&r.days>=0).sort((r,n)=>(r.days??99)-(n.days??99)).slice(0,Number(i.max??4));return c`${i.label===!1?u:c`<div class="label">${i.label??p("M\xFCllabfuhr")}</div>`}
      ${t.map(r=>{let n=r.days,s=new Date;s.setDate(s.getDate()+n);let o=n<=2?ke(s):p("in {n} Tagen",{n:R(n,0)});return c`<div class="row ${n<=e?"soon":""}">
          ${Qe(r.name,r.color)}
          <div class="grow">
            <div class="a">${r.name}</div>
            ${r.out&&this.hass?.states[r.out]?.state==="on"?c`<div class="b" style="color:var(--af-good)">${p("Steht drau\xDFen")} ✓</div>`:n===1?c`<div class="b">${p("Heute Abend rausstellen")}</div>`:n===0?c`<div class="b">${p("Wird heute abgeholt")}</div>`:u}
          </div>
          <div class="end"><div class="val">${o}</div><div class="b num">${s.toLocaleDateString(ee(),{weekday:"short",day:"numeric",month:"numeric"})}</div></div>
        </div>`})}`}};ua.styles=[F,Ct,L`
      .binic {
        width: calc(34px * var(--af-fs, 1));
        height: calc(34px * var(--af-fs, 1));
        flex: none;
      }
      .soon .a {
        color: var(--af-accent);
      }
      .end .val {
        font-size: calc(20px * var(--af-fs, 1));
      }
      .end .b {
        margin-top: 2px;
      }
    `];var ic=new Set(["motion","occupancy","presence"]),ac=/\s*(bewegungsmelder|bewegungssensor|bewegung|anwesenheitssensor|belegung|occupancy|presence|motion)\s*\d*/gi,ma=class extends Y{shouldUpdate(){return!0}sensors(){let i=this.hass;if(!i)return[];let e=this.options,t=new Set(e.exclude??[]);return(Array.isArray(e.entities)?e.entities:Object.keys(i.states).filter(n=>n.startsWith("binary_sensor.")&&ic.has(i.states[n].attributes.device_class))).filter(n=>!t.has(n)).map(n=>i.states[n]).filter(Boolean)}render(){let i=this.hass,e=this.options,t=Number(e.within??120)*6e4,r=this.sensors().map(o=>({name:i&&Oe(i,o.entity_id)||ce(i,o.entity_id).replace(ac,"").trim()||o.entity_id,on:o.state==="on",at:new Date(o.last_changed)})).filter(o=>o.on||Date.now()-o.at.getTime()<t).sort((o,l)=>Number(l.on)-Number(o.on)||l.at.getTime()-o.at.getTime()),n=new Set,s=r.filter(o=>n.has(o.name)?!1:(n.add(o.name),!0)).slice(0,Number(e.max??3));return e.variant==="list"?c`${e.label===!1?u:c`<div class="label">${e.label??p("Bewegung")}</div>`}
        ${s.length?s.map(o=>c`<div class="row">${U("motion")}<div class="grow"><div class="a">${o.name}</div></div><div class="end b ${o.on?"now":""}">${o.on?p("jetzt"):ge(o.at)}</div></div>`):c`<div class="b">${p("Keine Bewegung in letzter Zeit")}</div>`}`:s.length?c`<div class="line">
      ${U("motion")}
      ${s.map((o,l)=>c`${l?c`<span>·</span>`:u}<b>${o.name}</b><span class=${o.on?"now":""}>${o.on?p("jetzt"):ge(o.at)}</span>`)}
    </div>`:e.hide_empty===!1?c`<div class="line">${U("motion")}${p("Ruhig")}</div>`:u}};ma.styles=[F,Ct,L`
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
        color: var(--af-accent);
      }
    `];var da=(a,i)=>{for(let[t,r,n]of i)if(a<=t)return[r,n];let e=i[i.length-1];return[e[1],e[2]]},rc=(a,i)=>{switch(a.format){case"aqi":return da(i,[[50,"gut","good"],[100,"m\xE4\xDFig","warn"],[150,"empfindliche Gruppen","bad"],[1/0,"ungesund","bad"]]);case"uv":return da(i,[[2,"niedrig","good"],[5,"m\xE4\xDFig","warn"],[7,"hoch","bad"],[1/0,"sehr hoch","bad"]]);case"lux":return da(i,[[10,"dunkel",""],[300,"d\xE4mmrig",""],[5e3,"hell",""],[1/0,"sonnig","warn"]]);case"humidity":return da(i,[[34,"trocken","warn"],[60,"gut","good"],[65,"feucht",""],[1/0,"zu feucht","warn"]]);default:return["",""]}},ga=class extends Y{watched(){return(this.options.rows??[]).map(i=>i.entity)}render(){let i=this.options.rows??[];return c`${this.options.label===!1?u:c`<div class="label">${this.options.label??p("Umwelt")}</div>`}
      ${i.map(e=>{let t=B(this.hass,e.entity);if(!t)return u;let r=ve(this.hass,e.entity,e.attribute),n,s=["",""];if(e.format==="rain"||e.format==="onoff"||t.entity_id.startsWith("binary_sensor.")){let o=r==="on";n=o?e.on_text??(e.format==="rain"?p("Regnet"):p("An")):e.off_text??(e.format==="rain"?p("Trocken"):p("Aus")),s=o?["",e.format==="rain"?"warn":""]:["",""]}else{let o=parseFloat(String(r)),l=e.unit??(e.attribute?"":t.attributes.unit_of_measurement??"");n=Number.isFinite(o)?`${R(o,e.decimals??(Math.abs(o)>=100?0:1))}${l?` ${l}`:""}`:String(r??"\u2013"),Number.isFinite(o)&&(s=rc(e,o))}return c`<div class="row">
          ${U(e.icon??"info")}
          <div class="grow"><div class="a">${e.name??t.attributes.friendly_name??e.entity}</div></div>
          <div class="end"><div class="val num ${s[0]?"":s[1]}">${n}</div>${s[0]?c`<div class="q ${s[1]}">${p(s[0])}</div>`:u}</div>
        </div>`})}`}};ga.styles=[F,Ct,L`
      .q {
        font-size: calc(16px * var(--af-fs, 1));
        margin-top: 4px;
      }
    `];var ba=class extends Y{watched(){return ls(this.hass,this.options.entities)}logo(i){let e=wr(i.source);return e?c`<img class="src-logo" src=${e} alt=${i.sender??""} @error=${t=>t.target.hidden=!0} />`:u}card(i){let[e,t]=Oi(i),r=cs(i),n=i.url?i.url.replace(/^https?:\/\//,"").replace(/\/$/,""):"";return c`<div class="wc ${t}" style=${i.color?`--wc:${i.color}`:""}>
      <div class="h">${this.logo(i)}${i.headline}</div>
      <div class="m">${[c`<span class="lvl">${e}${i.event?` \xB7 ${i.event}`:""}</span>`,r,i.sender].filter(Boolean).map((s,o)=>c`${o?" \xB7 ":""}${s}`)}</div>
      ${i.description?c`<p>${i.description}</p>`:u}
      ${i.instruction?c`<p><span class="k">${p("Empfehlung")}</span>${i.instruction}</p>`:u}
      ${i.params?.length?c`<div class="small">${i.params.join(" \xB7 ")}</div>`:u}
      ${i.areas?c`<div class="small areas">${p("Betroffen")}: ${i.areas}</div>`:u}
      ${n?c`<div class="small">${p("Mehr")}: ${n}</div>`:u}
    </div>`}render(){let i=xr(this.hass,this.options.entities),e=this.options.label===!1?u:c`<div class="label">${this.options.label??p("Warnungen")}</div>`;return this.options.variant==="full"&&i.length?c`${e}<div class="cards" style="--cols:${Math.min(3,i.length===4?2:i.length)}">${i.map(t=>this.card(t))}</div>`:c`${e}
      ${i.length?i.map(t=>{let[r,n]=Oi(t),s=l=>`${ke(l)} ${q(l)}`,o=t.start&&t.start.getTime()>Date.now()?p("ab {when}",{when:s(t.start)}):t.end?p("bis {when}",{when:s(t.end)}):"";return c`<div class="row">
              <span class=${n}>${U("warning")}</span>
              <div class="grow">
                <div class="a">${this.logo(t)}${t.headline}</div>
                <div class="b ${n}">${[r,o,t.sender].filter(Boolean).join(" \xB7 ")}</div>
                ${t.description?c`<div class="desc">${t.description}</div>`:u}
              </div>
            </div>`}):c`<div class="calm">${U("check")}${this.options.calm_text??p("Keine Warnungen")}</div>`}`}};ba.styles=[F,Ct,L`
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
        letter-spacing: 0.12em;
        text-transform: uppercase;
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
    `];O("af-car",pa);O("af-persons",ha);O("af-vacuum",fa);O("af-waste",ua);O("af-activity",ma);O("af-list",ga);O("af-warnings",ba);var Ds="ambiframe-health-log";var Ns=0,Ps=()=>{Ns++},Ls=()=>{try{return JSON.parse(localStorage.getItem(Ds)??"[]")}catch{return[]}},Vh=(a,i)=>{try{localStorage.setItem(Ds,JSON.stringify([...Ls(),{at:Date.now(),kind:a,text:i.slice(0,160)}].slice(-30)))}catch{}},nc=()=>{let a=performance.memory;return a?.jsHeapSizeLimit?Math.round(a.usedJSHeapSize/a.jsHeapSizeLimit*100)/100:void 0},Gh=async()=>{let a;try{let i=await navigator.getBattery?.();i&&(a={level:Math.round(i.level*100)/100,charging:i.charging})}catch{}return{battery:a,memory:nc(),uptime:Math.round(performance.now()/1e3),screen:`${innerWidth}\xD7${innerHeight}@${Math.round(devicePixelRatio*100)/100}`,stalls:Ns,online:navigator.onLine,log:Ls().slice(-15)}};var Hs,sc=(a,i)=>customElements.get("ha-camera-stream")?Promise.resolve(!0):window.loadCardHelpers?(Hs??=(async()=>{try{let t=await(await window.loadCardHelpers()).createCardElement({type:"picture-entity",entity:i,camera_view:"live",show_name:!1,show_state:!1});t.hass=a,t.style.cssText="position:fixed;left:-9999px;width:10px;height:10px;opacity:0;pointer-events:none",document.body.appendChild(t);let r=await Promise.race([customElements.whenDefined("ha-camera-stream").then(()=>!0),new Promise(n=>setTimeout(()=>n(!1),8e3))]);return t.remove(),r}catch{return!1}})(),Hs):Promise.resolve(!1),Is=a=>{let i=a.match(/(?:youtube(?:-nocookie)?\.com\/(?:watch\?v=|live\/|embed\/)|youtu\.be\/)([\w-]{11})/);if(i)return{kind:"youtube",id:i[1]};let e=a.match(/youtube\.com\/channel\/(UC[\w-]+)/);return e?{kind:"youtube",id:`live_stream?channel=${e[1]}`}:/\.m3u8(\?|$)/i.test(a)?{kind:"hls"}:/mjpe?g|video\.cgi|faststream|nphMotionJpeg/i.test(a)?{kind:"mjpeg"}:{kind:"image"}},Rr=a=>{let i=Is(a);return i.kind==="image"?[a]:i.kind==="youtube"&&i.id&&!i.id.startsWith("live_stream")?[`https://i.ytimg.com/vi/${i.id}/maxresdefault_live.jpg`,`https://i.ytimg.com/vi/${i.id}/hqdefault_live.jpg`]:null},tf=[["https://www.youtube.com/watch?v=w3zcgctSvFA","Norderney \u2013 Hafen und Wattenmeer (Livebild von YouTube)"],["https://www.youtube.com/watch?v=OmyDLXvaus4","Hamburg \u2013 Michel mit Hafenpanorama (Livebild von YouTube)"],["https://www.youtube.com/watch?v=JwEoLt8NXU8","Hamburg \u2013 Stadt (Livebild von YouTube)"],["https://www.youtube.com/watch?v=SZp1Q6LX7Wk","Cuxhaven-Duhnen \u2013 Strand und Watt (Livebild von YouTube)"],["https://www.youtube.com/watch?v=EH6GNSEvmQE","Renesse \u2013 Strand (Livebild von YouTube)"],["https://webcam.datacreate.de/hasenhorn/webcam-hasenhorn.jpg","Todtnau im Schwarzwald \u2013 Ort und Hasenhorn (Bild)"],["https://imgproxy.windy.com/_/full/plain/current/1615294555/original.jpg","Amrum \u2013 Nebel, Blick aufs Wattenmeer und die Halligen (Bild)"],["https://imgproxy.windy.com/_/full/plain/current/1279200146/original.jpg","Feldberg im Schwarzwald \u2013 Todtnauer H\xFCtte (Bild)"],["https://imgproxy.windy.com/_/full/plain/current/1595461776/original.jpg","Bostalsee im Saarland \u2013 Westufer mit Segelhafen (Bild)"],["https://www.foto-webcam.eu/webcam/zugspitze/current/1200.jpg","Zugspitze (Bild, alle 10 min)"],["https://www.foto-webcam.eu/webcam/wendelstein-ost/current/1200.jpg","Wendelstein Ost (Bild, alle 10 min)"],["https://www.foto-webcam.eu/webcam/herzogstand/current/1200.jpg","Herzogstand \u2013 Kochel- und Walchensee (Bild)"],["https://www.foto-webcam.eu/webcam/muenchen/current/1200.jpg","M\xFCnchen \u2013 Panorama (Bild)"]],oc=15e3,lc=3e3,cc=6e4,dc=a=>{let i=[a];for(;i.length;){let e=i.shift(),t=e;t.shadowRoot&&i.push(t.shadowRoot);for(let r of Array.from(e.querySelectorAll("*"))){if(r instanceof HTMLVideoElement||r instanceof HTMLImageElement)return r;r.shadowRoot&&i.push(r.shadowRoot)}}return null},ri=class extends we{constructor(){super(...arguments);this.mode="live";this.osd="";this.refresh=0;this.native=!1;this.nativeFailed=!1;this.broken=!1;this.stalled=!1;this.watchStart=0;this.onBroken=()=>{this.isConnected&&(this.broken=!0,this.src=void 0,clearTimeout(this.retryTimer),this.retryTimer=window.setTimeout(()=>this.broken=!1,2e4))};this.onLoaded=()=>{this.broken&&(this.broken=!1)}}willUpdate(e){if(e.has("entity")&&(this.src=void 0,this.stalled=!1,clearInterval(this.stillTimer)),e.has("url")&&(this.shown=void 0,this.url&&Rr(this.url)&&this.loadWebcamImage()),e.has("refresh")||e.has("url")){clearInterval(this.refreshTimer);let t=this.url?this.refresh||60:this.refresh;t>0&&(this.refreshTimer=window.setInterval(()=>{this.url?this.loadWebcamImage():(this.src=void 0,this.requestUpdate())},t*1e3))}this.hass&&this.entity&&!this.url&&this.mode==="live"&&!this.native&&!this.nativeFailed&&(customElements.get("ha-camera-stream")?this.native=!0:sc(this.hass,this.entity).then(t=>{t?this.native=!0:this.nativeFailed=!0,this.requestUpdate()}))}loadWebcamImage(e=this.url?Rr(this.url):null){let t=this.url;if(!t||!e?.length)return;let[r,...n]=e,s=`${r}${r.includes("?")?"&":"?"}_=${Math.floor(Date.now()/1e3)}`,o=new Image;o.onload=()=>{this.url===t&&(this.shown=s)},o.onerror=()=>{this.url===t&&n.length&&this.loadWebcamImage(n)},o.src=s}renderWebcam(e){if(Rr(e))return this.shown?c`<img src=${this.shown} alt="" />`:c`<div class="ph"><span>${this.osd}</span></div>`;let t=Is(e);switch(t.kind){case"youtube":{let r=t.id.startsWith("live_stream"),n="autoplay=1&mute=1&controls=0&playsinline=1&modestbranding=1&rel=0&iv_load_policy=3",s=r?`https://www.youtube-nocookie.com/embed/${t.id}&${n}`:`https://www.youtube-nocookie.com/embed/${t.id}?${n}&loop=1&playlist=${t.id}`;return c`<iframe src=${s} allow="autoplay; encrypted-media" title="Webcam"></iframe>`}case"hls":return c`<video src=${e} autoplay muted playsinline loop @loadedmetadata=${Qt}></video>`;case"mjpeg":return this.broken?this.renderBroken():c`<img src=${e} alt="" @error=${this.onBroken} />`;default:return this.shown?c`<img src=${this.shown} alt="" />`:c`<div class="ph"><span>${this.osd}</span></div>`}}renderBroken(){return c`<div class="ph"><span>${this.osd}</span></div>`}updated(){let e=this.renderRoot.querySelector("ha-camera-stream");if(!e){clearInterval(this.watch),this.watch=void 0,this.removeAttribute("streaming");return}this.watch||(this.watchStart=Date.now(),this.watch=window.setInterval(()=>{let t=dc(e),r=t instanceof HTMLVideoElement&&!!t.error,n=t instanceof HTMLVideoElement?!r&&t.readyState>=2:!!t&&t.complete&&t.naturalWidth>0;e.classList.toggle("playing",n),this.toggleAttribute("streaming",n),n?this.watchStart=Date.now():(r||Date.now()-this.watchStart>oc)&&this.stall()},1e3))}stall(){Ps(),clearInterval(this.watch),this.watch=void 0,this.stalled=!0;let e=()=>{let t=B(this.hass,this.entity)?.attributes.access_token;this.stillSrc=t?`/api/camera_proxy/${this.entity}?token=${t}&t=${Date.now()}`:void 0,this.requestUpdate()};e(),clearInterval(this.stillTimer),this.stillTimer=window.setInterval(e,lc),clearTimeout(this.liveTimer),this.liveTimer=window.setTimeout(()=>{clearInterval(this.stillTimer),this.stalled=!1,this.requestUpdate()},cc)}render(){if(this.url)return this.renderWebcam(this.url);let e=B(this.hass,this.entity);if(this.broken)return this.renderBroken();if(e&&this.entity?.startsWith("image.")){let s=e.attributes.entity_picture;return s?c`<img src=${s} alt="" style="object-fit:contain;background:var(--af-surface)" @error=${this.onBroken} @load=${this.onLoaded} />`:c`<div class="ph"><span>${this.osd}</span></div>`}if(!e)return c`<div class="ph"><span>${this.osd}</span></div>`;let t=this.poster??e.attributes.entity_picture,r=t?c`<img class="poster" src=${t} alt="" />`:c`<div class="ph poster"><span>${p("Kamera wird verbunden \u2026")}</span></div>`;if(this.mode==="live"&&this.stalled)return this.stillSrc?c`${r}<img src=${this.stillSrc} alt="" />`:r;if(this.mode==="live"&&this.native)return c`${r}<ha-camera-stream .hass=${this.hass} .stateObj=${e} .muted=${!0} .controls=${!1} .fitMode=${"contain"} allow-exoplayer></ha-camera-stream>`;if(this.mode==="live"&&!this.nativeFailed)return r;let n=e.attributes.access_token;if(!this.src&&n){let s=this.mode==="live"?"camera_proxy_stream":"camera_proxy";this.src=`/api/${s}/${this.entity}?token=${n}${this.mode==="snapshot"?`&t=${Date.now()}`:""}`}return this.src?c`<img src=${this.src} alt="" @error=${this.onBroken} @load=${this.onLoaded} />`:c`<div class="ph"><span>${this.osd}</span></div>`}disconnectedCallback(){super.disconnectedCallback(),this.renderRoot.querySelector("img")?.setAttribute("src","data:,"),clearInterval(this.refreshTimer),clearTimeout(this.retryTimer),clearInterval(this.watch),clearInterval(this.stillTimer),clearTimeout(this.liveTimer),this.watch=void 0,this.stalled=!1,this.src=void 0}};ri.properties={hass:{attribute:!1},entity:{},url:{},mode:{},osd:{},poster:{},refresh:{type:Number},native:{state:!0},shown:{state:!0},broken:{state:!0}},ri.styles=L`
    :host {
      position: relative;
      display: block;
      width: 100%;
      height: 100%;
      overflow: hidden;
    }
    img,
    ha-camera-stream,
    .ph {
      position: absolute;
      inset: 0;
      width: 100%;
      height: 100%;
      object-fit: cover;
      display: block;
    }
    /* Video immer ganz (nichts abgeschnitten) und mittig – HAs Player setzt es sonst oben an */
    ha-camera-stream {
      --video-max-height: 100%;
      display: flex;
      flex-direction: column;
      justify-content: center;
    }
    /* Bis das erste echte Bild läuft, bleibt das Standbild sichtbar – sonst zeigt Android eine graue Fläche mit
       durchgestrichener Kamera, wenn der Stream auf dem Gerät nicht anläuft */
    ha-camera-stream:not(.playing) {
      opacity: 0;
    }
    /* Läuft das Video, wird das Standbild zum unscharfen, dunklen Hintergrund für die freien Ränder – scharf sah es
       wie doppelte Bildzeilen aus */
    :host([streaming]) img.poster {
      object-fit: cover;
      filter: blur(28px) brightness(0.5) saturate(1.2);
      transform: scale(1.15);
    }
    :host([streaming]) .ph.poster::before,
    :host([streaming]) .ph.poster span {
      display: none;
    }
    /* Vollbild-Kamera: ganzes Bild im Originalformat, Ränder zeigen den Hintergrund des Stils */
    :host([contain]) img,
    :host([contain]) .ph {
      object-fit: contain;
    }
    /* Videos im Originalformat (wie object-fit: contain) – freie Ränder zeigen den Hintergrund des Stils */
    :host {
      container-type: size;
    }
    iframe {
      position: absolute;
      left: 50%;
      top: 50%;
      width: min(100cqw, 177.78cqh);
      height: min(100cqh, 56.25cqw);
      transform: translate(-50%, -50%);
      border: 0;
      pointer-events: none;
    }
    /* Webcam-Video so groß wie möglich im eigenen Seitenverhältnis (--ar aus den Metadaten), mittig, Ecken am Bild selbst */
    video {
      position: absolute;
      inset: 0;
      margin: auto;
      width: min(100cqw, calc(100cqh * var(--ar, 1.7778)));
      height: min(100cqh, calc(100cqw / var(--ar, 1.7778)));
      object-fit: contain;
      border-radius: var(--af-radius, 0);
    }
    /* Platzhalter bis zum ersten Kamerabild: das Ambiframe-Zeichen (Rahmen mit Punkt) – passt zu jeder Kamera */
    .ph {
      background: radial-gradient(ellipse 40% 50% at 50% 50%, rgba(255, 255, 255, 0.05), transparent 70%),
        linear-gradient(180deg, #1c1d20 0%, #131416 55%, #0d0e10 100%);
    }
    .ph::before {
      content: "";
      position: absolute;
      inset: 0;
      margin: auto;
      width: min(22%, 30cqh);
      aspect-ratio: 112 / 84;
      opacity: 0.55;
      background: center / contain no-repeat
        url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='10 22 112 84'%3E%3Cpath d='M110 57.17V80A18 18 0 0 1 92 98H36A18 18 0 0 1 18 80V48A18 18 0 0 1 36 30H82.83' fill='none' stroke='%23F4F1EA' stroke-width='8' stroke-linecap='round'/%3E%3Ccircle cx='104' cy='36' r='12' fill='%23F4B14A'/%3E%3C/svg%3E");
    }
    .ph span {
      position: absolute;
      right: 24px;
      top: 22px;
      font: 500 13px/1 ui-monospace, Menlo, monospace;
      color: rgba(255, 255, 255, 0.55);
      letter-spacing: 0.06em;
    }
  `;var va=class extends V{shouldUpdate(){return!0}render(){let i=this.options.radius??28,e=this.options,t=e.text?this.hass?.states[e.text]:void 0,r=t?.state,n=t&&r&&r!=="unknown"&&r!=="unavailable"?this.hass?.formatEntityState?.(t)??r:void 0;return c`<af-camera-view style="--af-radius:${i}px" .hass=${this.hass} .entity=${e.url?void 0:e.entity} .url=${e.url}
        .mode=${e.mode??"live"} .refresh=${Number(e.refresh??0)} .osd=${e.url?"WEBCAM":"KAMERA"}></af-camera-view>
      ${e.title||n?c`<div class="cap">${e.title?c`<b>${e.title}</b>`:""}${n?c`<span>${n}</span>`:""}</div>`:""}`}};va.styles=[F,L`
      :host {
        position: relative;
      }
      af-camera-view {
        border-radius: var(--af-radius, 28px);
      }
      .cap {
        position: absolute;
        left: 0;
        right: 0;
        bottom: 0;
        padding: 40px 22px 18px;
        border-radius: 0 0 var(--af-radius, 28px) var(--af-radius, 28px);
        background: linear-gradient(to top, rgba(0, 0, 0, 0.75), transparent);
        color: #fff;
      }
      .cap b {
        display: block;
        font-size: calc(19px * var(--af-fs, 1));
        font-weight: 500;
      }
      .cap span {
        display: block;
        font-size: calc(16px * var(--af-fs, 1));
        opacity: 0.8;
        margin-top: 4px;
      }
    `];var ya=class extends V{constructor(){super(...arguments);this.cardKey="";this.error=""}shouldUpdate(){return!0}updated(){let e=JSON.stringify(this.options.card??null);e!==this.cardKey&&(this.cardKey=e,this.createCard()),this.card&&this.hass&&(this.card.hass=this.hass)}async createCard(){let e=this.options.card;if(this.card=void 0,this.error="",!e?.type)this.error=p("Keine Karte konfiguriert");else if(!window.loadCardHelpers)this.error=p("Karte \u201E{type}\u201C (nur in Home Assistant sichtbar)",{type:String(e.type)});else try{let t=await window.loadCardHelpers();this.card=await t.createCardElement(e),this.card.hass=this.hass}catch(t){this.error=p("Karte nicht ladbar: {error}",{error:String(t)})}this.requestUpdate()}render(){return this.card??(this.error?c`<div class="hint">${this.error}</div>`:u)}};ya.styles=[F,L`
      :host {
        --ha-card-background: var(--af-surface);
        --card-background-color: var(--af-surface);
        --ha-card-border-color: var(--af-line);
        --ha-card-border-radius: 28px;
        --ha-card-box-shadow: none;
        --primary-text-color: var(--af-ink);
        --secondary-text-color: var(--af-ink-2);
        --primary-color: var(--af-accent);
        --state-icon-color: var(--af-accent);
        --divider-color: var(--af-line);
        overflow: hidden;
      }
      .hint {
        color: var(--af-ink-3);
        font-size: calc(16px * var(--af-fs, 1));
      }
    `];O("af-camera-view",ri);O("af-camera",va);O("af-card",ya);var At=L`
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
`,xa=class extends Y{constructor(){super(...arguments);this.events=[];this.loadedAt=0;this.loading=!1}shouldUpdate(){return!0}async load(){let e=this.options.calendars??[];if(!(!this.hass||!e.length||this.loading)){this.loading=!0;try{let t=await this.hass.callWS({type:"call_service",domain:"calendar",service:"get_events",target:{entity_id:e},service_data:{duration:{days:Number(this.options.days??7)}},return_response:!0});this.events=Object.entries(t.response??{}).flatMap(([r,n])=>n.events.map(s=>({...s,calendar:r}))).sort((r,n)=>(Q(r.start)?.getTime()??0)-(Q(n.start)?.getTime()??0))}catch{this.events=[]}finally{this.loadedAt=Date.now(),this.loading=!1,this.requestUpdate()}}}render(){Date.now()-this.loadedAt>10*6e4&&this.load();let e=this.options,t=Date.now(),r=this.events.filter(o=>(Q(o.end)?.getTime()??0)>t).slice(0,Number(e.max??6)),n=e.label===!1?u:c`<div class="label">${e.label??p("Termine")}</div>`;if(!r.length)return c`${n}<div class="calm">${U("check")}${this.loadedAt?e.empty_text??p("Keine Termine in den n\xE4chsten Tagen"):p("L\xE4dt \u2026")}</div>`;let s="";return c`${n}
      ${r.map(o=>{let l=Q(o.start),d=!o.start.includes("T"),f=l.toDateString(),h=f!==s?c`<div class="day">${se(l)<=2?ke(l):l.toLocaleDateString(ee(),{weekday:"long",day:"numeric",month:"long"})}</div>`:u;return s=f,c`${h}
          <div class="row">
            <div class="time num ${d?"allday":""}">${d?p("ganztags"):q(l)}</div>
            <div class="grow">
              <div class="a">${o.summary}</div>
              ${e.location!==!1&&o.location?c`<div class="b">${o.location.split(",")[0]}</div>`:u}
            </div>
          </div>`})}`}};xa.styles=[F,At,L`
      .day {
        font-size: calc(16px * var(--af-fs, 1));
        letter-spacing: 0.14em;
        text-transform: uppercase;
        color: var(--af-accent);
        margin: 18px 0 2px;
      }
      .day:first-of-type {
        margin-top: 0;
      }
      /* Breit genug für „ganztags“, auch bei großer Schrift */
      .time {
        width: max(calc(92px * var(--af-fs, 1)), var(--af-time-col, 0px));
        flex: none;
        font-size: calc(19px * var(--af-fs, 1));
        color: var(--af-ink-2);
        white-space: nowrap;
      }
      .time.allday {
        font-size: calc(16px * var(--af-fs, 1));
        letter-spacing: 0.02em;
      }
    `];var pc=a=>{let i=Number(a.attributes.media_position);if(!Number.isFinite(i))return;let e=a.attributes.media_position_updated_at;return a.state==="playing"&&e&&(i+=(Date.now()-new Date(e).getTime())/1e3),i},Rs=a=>{let i=Math.max(0,Math.round(a)),e=Math.floor(i/3600),t=Math.floor(i%3600/60),r=String(i%60).padStart(2,"0");return e?`${e}:${String(t).padStart(2,"0")}:${r}`:`${t}:${r}`},wa=class extends Y{disconnectedCallback(){super.disconnectedCallback(),clearInterval(this.secTimer)}shouldUpdate(){return!0}tickEverySecond(i){i&&!this.secTimer&&(this.secTimer=window.setInterval(()=>this.requestUpdate(),1e3)),!i&&this.secTimer&&(clearInterval(this.secTimer),this.secTimer=void 0)}renderFull(i,e=!1){let t=i.attributes,r=t.entity_picture,n=Number(t.media_duration),s=pc(i),o=n>0&&s!=null,l=o?Math.min(1,Math.max(0,s/n)):0,d=[t.friendly_name,i.state==="paused"?p("pausiert"):""].filter(Boolean).join(" \xB7 "),f=c`<div class="pic" style=${r?`background-image:url('${r}')`:""}>${r?"":U("mdi:music")}</div>`;return c`<div class=${e?"side":"full"}>
      ${e?me(r??t.media_title,f):c`<div class="art">
            ${r?c`<div class="glow" style="background-image:url('${r}')"></div>`:u}
            ${f}
          </div>`}
      <div class="text">
        ${this.options.label===!1?u:c`<div class="label">${this.options.label??p("L\xE4uft gerade")}${d?` \xB7 ${d}`:""}</div>`}
        <div class="title display">${t.media_title??t.app_name??p("Musik")}</div>
        ${t.media_artist?c`<div class="artist">${t.media_artist}</div>`:u}
        ${t.media_album_name&&t.media_album_name!==t.media_title?c`<div class="album">${t.media_album_name}</div>`:u}
        ${o?c`<div class="prog">
              <div class="bar"><i style="transform:scaleX(${l})"></i></div>
              <div class="times num"><span>${Rs(s)}</span><span>−${Rs(n-s)}</span></div>
            </div>`:u}
      </div>
    </div>`}render(){let i=this.options,e=(i.entities??[]).map(l=>B(this.hass,l)).filter(l=>!!l),t=e.find(l=>l.state==="playing")??(i.show_paused?e.find(l=>l.state==="paused"):void 0),r=i.variant==="full"||i.variant==="side";if(this.tickEverySecond(r&&t?.state==="playing"),t&&r)return this.renderFull(t,i.variant==="side");let n=i.label===!1?u:c`<div class="label">${i.label??p("L\xE4uft gerade")}</div>`;if(!t)return c`${n}<div class="calm">${U("check")}${i.empty_text??p("Gerade l\xE4uft nichts")}</div>`;let s=t.attributes,o=s.entity_picture;return c`${n}
      <div class="wrap">
        <div class="cover" style=${o?`background-image:url('${o}')`:""}>${o?"":U("mdi:music")}</div>
        <div class="grow">
          <div class="title display">${s.media_title??s.app_name??p("Musik")}</div>
          ${s.media_artist?c`<div class="artist">${s.media_artist}</div>`:u}
          <div class="where"><i></i>${s.friendly_name}${t.state==="paused"?` \xB7 ${p("pausiert")}`:""}${s.source?` \xB7 ${s.source}`:""}</div>
        </div>
      </div>`}};wa.styles=[F,At,L`
      .wrap {
        display: flex;
        gap: 22px;
        align-items: center;
      }
      .cover {
        width: 120px;
        height: 120px;
        border-radius: 18px;
        flex: none;
        background: var(--af-surface) center / cover;
        border: 1px solid var(--af-line);
        display: grid;
        place-items: center;
        font-size: 44px;
        color: var(--af-accent);
      }
      .title {
        font-size: 30px;
        line-height: 1.15;
        display: -webkit-box;
        -webkit-line-clamp: 2;
        -webkit-box-orient: vertical;
        overflow: hidden;
      }
      .artist {
        font-size: calc(19px * var(--af-fs, 1));
        color: var(--af-ink-2);
        margin-top: 6px;
      }
      .where {
        font-size: calc(16px * var(--af-fs, 1));
        color: var(--af-ink-3);
        margin-top: 10px;
        display: flex;
        gap: 8px;
        align-items: center;
      }
      .where i {
        width: 7px;
        height: 7px;
        border-radius: 50%;
        background: var(--af-accent);
      }

      /* Ganze Seite: großes Cover in der Mitte, darunter Titel und Fortschritt – alles zentriert */
      .full {
        height: 100%;
        container-type: size;
        display: flex;
        flex-direction: column;
        align-items: center;
        justify-content: center;
        text-align: center;
        gap: 36px;
      }
      .full .art {
        position: relative;
        /* so groß wie möglich und immer quadratisch – im Querformat nach Höhe, im Hochformat nach Breite */
        width: min(64cqh, 88cqw);
        aspect-ratio: 1;
        flex: none;
      }
      .full .glow,
      :is(.full, .side) .pic {
        position: absolute;
        inset: 0;
        border-radius: 26px;
        background: var(--af-surface) center / cover;
      }
      .full .glow {
        filter: blur(56px) saturate(1.4);
        opacity: 0.6;
        transform: scale(1.08) translateY(22px);
      }
      :is(.full, .side) .pic {
        border: 1px solid var(--af-line);
        box-shadow: 0 30px 80px rgba(0, 0, 0, 0.3);
        display: grid;
        place-items: center;
        font-size: 120px;
        color: var(--af-accent);
        animation: cover-in 1.2s var(--af-ease, ease) backwards;
      }
      @keyframes cover-in {
        from {
          opacity: 0;
          transform: scale(0.97);
        }
      }
      /* Wie das Vollbild beim Liedwechsel: Cover links, Text rechts (hochkant: untereinander) – Hintergrund „Musik-Cover“ der Seite */
      .side {
        height: 100%;
        container-type: size;
        display: flex;
        align-items: center;
        gap: 6cqw;
        padding: 0 4cqw;
        box-sizing: border-box;
      }
      .side .pic {
        position: relative;
        width: min(72cqh, 40cqw);
        aspect-ratio: 1;
        flex: none;
        border-radius: 30px;
        border: 0;
        box-shadow: 0 40px 110px rgba(0, 0, 0, 0.55);
        background: var(--af-surface) center / cover;
      }
      .side .text {
        flex: 1;
        min-width: 0;
      }
      .side .title {
        font-size: clamp(32px, 9cqh, 72px);
        line-height: 1.04;
        margin-top: 18px;
        -webkit-line-clamp: 3;
      }
      .side .artist {
        font-size: clamp(20px, 4.5cqh, 32px);
        margin-top: 14px;
      }
      .side .prog {
        margin-top: 44px;
        max-width: 620px;
      }
      @container (aspect-ratio < 1) {
        .side {
          flex-direction: column;
          justify-content: center;
          align-items: flex-start;
          gap: 6cqh;
        }
        .side .pic {
          width: min(80cqw, 50cqh);
          align-self: center;
        }
        .side .text {
          width: 100%;
          flex: none;
        }
      }
      .full .text {
        width: min(100%, 900px);
        display: flex;
        flex-direction: column;
        align-items: center;
      }
      :is(.full, .side) .title {
        font-size: calc(46px * var(--af-fs, 1));
        line-height: 1.1;
        margin-top: 10px;
        -webkit-line-clamp: 2;
        text-wrap: balance;
      }
      :is(.full, .side) .artist {
        font-size: calc(24px * var(--af-fs, 1));
        margin-top: 8px;
      }
      :is(.full, .side) .album {
        font-size: calc(17px * var(--af-fs, 1));
        color: var(--af-ink-3);
        margin-top: 4px;
      }
      :is(.full, .side) .prog {
        margin-top: 24px;
        width: min(100%, 560px);
      }
      :is(.full, .side) .bar {
        height: 4px;
        border-radius: 2px;
        background: var(--af-line);
        overflow: hidden;
      }
      :is(.full, .side) .bar i {
        display: block;
        height: 100%;
        background: var(--af-accent);
        transform-origin: left;
        transition: transform 1s linear;
      }
      :is(.full, .side) .times {
        display: flex;
        justify-content: space-between;
        margin-top: 8px;
        font-size: calc(16px * var(--af-fs, 1));
        color: var(--af-ink-3);
      }
    `];var Os={cotton:"Baumwolle",synthetic:"Pflegeleicht",mix:"Mix",super_40:"Super 40'",outdoor:"Outdoor",time_cold:"Zeitprogramm kalt",time_warm:"Zeitprogramm warm",jeans:"Jeans",down_feathers:"Daunen",pillow:"Kopfkissen",business_shirts:"Hemden",dessous:"Dessous",hygiene:"Hygiene",towels:"Handt\xFCcher",wool:"Wolle",delicate_silk:"Fein/Seide",quick_15:"Super 15'",sport_fitness:"Sport/Fitness",easy_care:"Pflegeleicht"},Fs=(a,i)=>{let e=i?B(a,i):void 0,t=String(e?.state??"");if(!t||["unknown","unavailable","none","off","idle"].includes(t.toLowerCase()))return"";let r=a?.formatEntityState?.(e);if(r&&r!==t)return r;let n=t.replace(/^.*_program_/,"");if(Os[n])return p(Os[n]);let s=t.includes("_")&&!t.includes(" ")?n.replace(/_/g," "):t;return s.charAt(0).toUpperCase()+s.slice(1)},hc=a=>c`<svg class="mach ${a?"dryer":"washer"}" viewBox="0 0 100 120" aria-hidden="true">
  <rect class="body" x="6" y="6" width="88" height="108" rx="12"></rect>
  <path class="panel" d="M6 30h88"></path>
  <circle class="knob" cx="78" cy="18" r="5"></circle>
  <rect class="led" x="16" y="15" width="22" height="6" rx="3"></rect>
  <circle class="door" cx="50" cy="72" r="30"></circle>
  <clipPath id="glass-${a?"d":"w"}"><circle cx="50" cy="72" r="24"></circle></clipPath>
  <g clip-path="url(#glass-${a?"d":"w"})">
    <rect class="glass" x="20" y="42" width="60" height="60"></rect>
    ${a?u:te`<path class="water" d="M2 78q9-5 18 0t18 0 18 0 18 0 18 0 18 0v40H2z"></path>`}
    <g class="drum">
      <circle class="cloth c1" cx="40" cy="62" r="7"></circle>
      <circle class="cloth c2" cx="60" cy="68" r="6"></circle>
      <circle class="cloth c3" cx="48" cy="84" r="8"></circle>
      <circle class="bubble" cx="56" cy="56" r="2.5"></circle>
    </g>
  </g>
  ${a?te`<path class="heat h1" d="M36 0q-4-5 0-10t0-10"></path><path class="heat h2" d="M50 0q-4-5 0-10t0-10"></path><path class="heat h3" d="M64 0q-4-5 0-10t0-10"></path>`:u}
</svg>`,ka=class extends Y{watched(){return(this.options.items??[]).flatMap(i=>[i.running,i.power,i.progress,i.end,i.cost,i.program])}render(){let i=this.options,e=this.hass,t=(i.items??[]).filter(n=>B(e,n.running)?.state==="on"),r=i.label===!1?u:c`<div class="label">${i.label??p("Ger\xE4te")}</div>`;return t.length?(this.toggleAttribute("variant",!1),i.variant==="cards"&&this.setAttribute("variant","cards"),i.variant==="cards"?c`${r}
        <div class="cards">
          ${t.map(n=>{let s=Q(B(e,n.running)?.last_changed),o=oe(e,n.power),l=oe(e,n.progress),d=Q(ve(e,n.end)),f=oe(e,n.cost),h=(n.icon??"").includes("dryer")||/trockn|dryer/i.test(n.name),m=Fs(e,n.program);return c`<div class="unit">
              ${hc(h)}
              <div class="info">
                <div class="name">${n.name}</div>
                ${m?c`<div class="prog">${m}</div>`:u}
                ${o!=null?c`<div class="watt display num">${R(o,0)}<small>W</small></div>`:u}
                <div class="facts num">
                  ${s?c`<span>${p("l\xE4uft seit {time}",{time:ct(Date.now()-s.getTime())})}</span>`:u}
                  ${d?c`<span>${p("fertig um {time}",{time:q(d)})}</span>`:u}
                  ${f!=null&&f>0?c`<span>${p("bisher {cost}",{cost:`${R(f,2)} \u20AC`})}</span>`:u}
                </div>
                ${l!=null?c`<div class="meter"><i style="width:${l}%"></i></div>`:u}
              </div>
            </div>`})}
        </div>`:c`${r}
      ${t.map(n=>{let s=Q(B(e,n.running)?.last_changed),o=oe(e,n.power),l=oe(e,n.progress),d=Q(ve(e,n.end)),f=oe(e,n.cost),h=[Fs(e,n.program),s?p("seit {time}",{time:q(s)}):"",d?p("fertig {time}",{time:q(d)}):"",o!=null?`${R(o,0)} W`:"",f!=null&&f>0?`${R(f,2)} \u20AC`:""].filter(Boolean);return c`<div class="row">
          ${U(n.icon??"washer")}
          <div class="grow">
            <div class="a">${n.name}</div>
            <div class="b num">${h.join(" \xB7 ")}</div>
            ${l!=null?c`<div class="meter"><i style="width:${l}%"></i></div>`:u}
          </div>
          ${l!=null?c`<div class="end num">${R(l,0)} %</div>`:u}
        </div>`})}`):c`${r}<div class="calm">${U("check")}${i.empty_text??p("Nichts l\xE4uft gerade")}</div>`}};ka.styles=[F,At,L`
      /* Karten: je laufendem Gerät eine, nebeneinander (hochkant untereinander) – füllen die Kachel unter der Überschrift */
      :host([variant="cards"]) {
        display: flex;
        flex-direction: column;
      }
      .cards {
        flex: 1;
        min-height: 0;
        display: grid;
        grid-auto-flow: column;
        grid-auto-columns: minmax(0, 1fr);
        gap: 18px;
        container-type: size;
      }
      @container (aspect-ratio < 1) {
        .cards {
          grid-auto-flow: row;
        }
      }
      .unit {
        display: flex;
        flex-direction: column;
        align-items: center;
        /* oben ausgerichtet statt mittig: Maschinen und Namen stehen in allen Karten auf einer Höhe, auch wenn eine weniger Zeilen hat */
        justify-content: flex-start;
        text-align: center;
        gap: 18px;
        padding: max(24px, 14cqh) 20px 24px;
        container-type: size;
        border-radius: var(--af-card-radius, 24px);
        background: var(--af-surface);
        border: 1px solid var(--af-line);
        min-width: 0;
      }
      .mach {
        flex: none;
        height: min(48cqh, 260px);
        width: auto;
        aspect-ratio: 100 / 120;
        overflow: visible;
        margin-top: 24px; /* Platz für die aufsteigende Wärme */
      }
      .mach .body {
        fill: var(--af-card, var(--af-bg));
        stroke: var(--af-ink-3);
        stroke-width: 2;
      }
      .mach .panel,
      .mach .knob {
        fill: none;
        stroke: var(--af-ink-3);
        stroke-width: 2;
      }
      .mach .led {
        fill: var(--af-accent);
        animation: led 2s ease-in-out infinite;
      }
      .mach .door {
        fill: none;
        stroke: var(--af-ink-2);
        stroke-width: 4;
      }
      .mach .glass {
        fill: color-mix(in srgb, var(--af-ink) 8%, transparent);
      }
      .mach .water {
        fill: rgba(90, 160, 216, 0.55);
        animation: slosh 2.6s ease-in-out infinite;
      }
      .mach .drum {
        transform-origin: 50px 72px;
        animation: tumble 6s cubic-bezier(0.45, 0, 0.55, 1) infinite;
      }
      .mach.dryer .drum {
        animation: spin 2.8s linear infinite;
      }
      .mach .cloth {
        fill: var(--af-accent);
        opacity: 0.75;
      }
      .mach .c2 {
        fill: var(--af-ink-2);
      }
      .mach .c3 {
        opacity: 0.5;
      }
      .mach .bubble {
        fill: #fff;
        opacity: 0.6;
      }
      .mach.dryer .bubble {
        display: none;
      }
      .mach .heat {
        fill: none;
        stroke: var(--af-alert, #e07a3c);
        stroke-width: 2.5;
        stroke-linecap: round;
        opacity: 0;
        animation: heat 2.4s ease-in-out infinite;
      }
      .mach .h2 {
        animation-delay: 0.8s;
      }
      .mach .h3 {
        animation-delay: 1.6s;
      }
      @keyframes tumble {
        0% {
          transform: rotate(0);
        }
        42% {
          transform: rotate(540deg);
        }
        50% {
          transform: rotate(540deg);
        }
        92% {
          transform: rotate(0);
        }
      }
      @keyframes spin {
        to {
          transform: rotate(360deg);
        }
      }
      @keyframes slosh {
        50% {
          transform: translateX(-18px) translateY(2px);
        }
      }
      @keyframes heat {
        0% {
          opacity: 0;
          transform: translateY(6px);
        }
        40% {
          opacity: 0.8;
        }
        100% {
          opacity: 0;
          transform: translateY(-10px);
        }
      }
      @keyframes led {
        50% {
          opacity: 0.35;
        }
      }
      @media (prefers-reduced-motion: reduce) {
        .mach * {
          animation: none !important;
        }
      }
      .info {
        min-width: 0;
        width: 100%;
      }
      .info .meter {
        max-width: 320px;
        margin-left: auto;
        margin-right: auto;
      }
      .info .name {
        font-size: calc(22px * var(--af-fs, 1));
        font-weight: 500;
      }
      .info .prog {
        display: inline-block;
        margin-top: 6px;
        padding: 3px 12px;
        border-radius: 999px;
        font-size: calc(15px * var(--af-fs, 1));
        color: var(--af-accent);
        background: color-mix(in srgb, var(--af-accent) 14%, transparent);
      }
      .info .watt {
        font-size: clamp(36px, 11cqh, 72px);
        line-height: 1;
        margin-top: 10px;
      }
      .info .watt small {
        font-size: 0.4em;
        color: var(--af-ink-3);
        margin-left: 4px;
      }
      .info .facts {
        margin-top: 10px;
        font-size: calc(16px * var(--af-fs, 1));
        color: var(--af-ink-2);
        display: grid;
        gap: 4px;
      }
      .info .meter {
        margin-top: 12px;
      }
    `];var $a=class extends Y{watched(){return(this.options.covers??[]).map(i=>i.entity)}render(){let i=this.options,e=(i.covers??[]).map(l=>({...l,s:B(this.hass,l.entity)})).filter(l=>l.s),t=l=>{let d=l.s,f=typeof d.attributes.current_position=="number"?d.attributes.current_position:d.state==="closed"||d.state==="closing"?0:d.state==="open"||d.state==="opening"?100:null;return f!=null&&l.invert&&(f=100-f),f},r=l=>l.s.attributes.device_class==="awning",n=e.filter(l=>!r(l)),s=n.filter(l=>(t(l)??100)<10).length,o=i.only_open?e.filter(l=>(t(l)??100)>=10):e;return c`${i.label===!1?u:c`<div class="label">${i.label??p("Rolll\xE4den")}</div>`}
      ${n.length?c`<div class="sum display num">${s}<small>${p("von {n} geschlossen",{n:n.length})}</small></div>`:u}
      ${o.map(l=>{let d=t(l),f=r(l),h=d!=null&&d<=2,m=f?d!=null&&d>2?"awning_out":"awning":h?"shutter":"shutter_open",g=d==null?"\u2013":f?d<=2?p("eingefahren"):d>=98?p("ausgefahren"):`${R(d,0)} %`:d>=98?p("offen"):d<=2?p("zu"):`${R(d,0)} %`;return c`<div class="row ${h?"shut":""}">
          ${U(m)}
          <div class="grow">
            <div class="a">${l.name??l.s.attributes.friendly_name}</div>
            ${d!=null&&d>2&&d<98?c`<div class="pos"><i style="width:${f?d:100-d}%"></i></div>`:u}
          </div>
          <div class="end num">${g}</div>
        </div>`})}`}};$a.styles=[F,At,L`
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
    `];var Ta=class extends Y{watched(){let{devices:i,low:e}=Bi(this.hass,this.options);return[...i.flatMap(t=>[t.id,t.id.replace(/_level$/,"_state")]),...e.map(t=>t.id)]}row(i,e){let t=Number(this.options.threshold??21),r=i.level!=null&&i.level<t;return c`<div class="row ${e?"lowrow":""}">
      ${U(e||i.kind==="other"?"battery":i.kind)}
      <div class="grow">
        <div class="a">${i.name}${i.charging?U("bolt","bolt"):u}</div>
        ${i.level!=null?c`<div class="meter"><i class=${i.charging?"charging":r||e?"low":""} style="width:${Math.max(2,Math.min(100,i.level))}%"></i></div>`:u}
      </div>
      <div class="end pct num">${i.level!=null?`${R(i.level,0)} %`:p("schwach")}</div>
    </div>`}render(){let i=this.options,{devices:e,low:t}=Bi(this.hass,i),r=i.part??"both",n=Number(i.max??(r==="low"?7:5)),s=r==="low"?p("Batterie wechseln"):p("Akkus"),o=i.label===!1?u:c`<div class="label">${i.label??s}</div>`,l=t.length?c`${r==="both"?c`<div class="sub">${p("Batterie wechseln")}</div>`:u}
          ${t.slice(0,n).map(d=>this.row(d,!0))}
          ${t.length>n?c`<div class="more">${p("+ {n} weitere",{n:t.length-n})}</div>`:u}`:c`<div class="calm">${U("check")}${r==="low"?p("Alle Batterien in Ordnung"):p("Zubeh\xF6r: alle Batterien in Ordnung")}</div>`;return c`${o} ${r!=="low"?e.map(d=>this.row(d,!1)):u} ${r!=="devices"?l:u}`}};Ta.styles=[F,At,L`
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
        color: var(--af-good);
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
        letter-spacing: 0.12em;
        text-transform: uppercase;
        color: var(--af-ink-3);
      }
      .lowrow > .ic,
      .lowrow .pct {
        color: var(--af-alert);
      }
      .calm {
        margin-top: 14px;
      }
      .more {
        font-size: calc(16px * var(--af-fs, 1));
        color: var(--af-ink-3);
        padding-top: 8px;
      }
    `];var Ma=class extends Y{constructor(){super(...arguments);this.rows=[];this.loaded=!1;this.key=""}willUpdate(){let e=`${new Date().toDateString()}|${Math.floor(Date.now()/6e5)}|${JSON.stringify([this.options.devices,this.options.exclude])}`;this.hass&&e!==this.key&&(this.key=e,this.load())}async devices(){let e=(this.options.devices??[]).filter(t=>t.entity);if(e.length)return e.map(t=>({id:t.entity,name:t.name}));try{return((await this.hass.callWS({type:"energy/get_prefs"})).device_consumption??[]).map(r=>({id:r.stat_consumption,name:r.name}))}catch{return[]}}async load(){let e=new Set(this.options.exclude??[]),t=(await this.devices()).filter(n=>!e.has(n.id)),r=await Promise.all(t.map(async n=>{try{let s=await this.hass.callWS({type:"recorder/statistic_during_period",statistic_id:n.id,calendar:{period:"day"},types:["change"]}),o=typeof s.change=="number"?s.change:NaN,l=String(B(this.hass,n.id)?.attributes.unit_of_measurement??"kWh");if(l==="Wh"&&(o/=1e3),l==="MWh"&&(o*=1e3),!Number.isFinite(o)||o<=0)return null;let d=n.name||String(B(this.hass,n.id)?.attributes.friendly_name??n.id).replace(/\s*(energie|energy|energieverbrauch|verbrauch)$/i,"");return{id:n.id,name:d,kwh:o}}catch{return null}}));this.rows=r.filter(n=>!!n).sort((n,s)=>s.kwh-n.kwh),this.loaded=!0,this.requestUpdate()}render(){let e=this.options,t=this.rows.slice(0,Number(e.count??3)),r=t[0]?.kwh??1,n=e.label===!1?u:c`<div class="label">${e.label??p("Gr\xF6\xDFte Verbraucher heute")}</div>`;return t.length?c`${n}
      ${t.map((s,o)=>c`<div class="row">
          <div class="rank num">${o+1}</div>
          <div class="grow">
            <div class="a">${s.name}</div>
            <div class="meter"><i style="width:${Math.max(3,s.kwh/r*100)}%"></i></div>
          </div>
          <div class="end pct num">${R(s.kwh,s.kwh<10?2:1)} kWh</div>
        </div>`)}`:c`${n}<div class="calm">${U("plug")}${this.loaded?p("Heute noch kein Verbrauch gemessen"):p("Wird berechnet \u2026")}</div>`}};Ma.styles=[F,At,L`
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
    `];O("af-agenda",xa);O("af-consumers",Ma);O("af-batteries",Ta);O("af-media",wa);O("af-appliances",ka);O("af-covers",$a);var Ws=Co(Zn(),1);var et=(a=new Date)=>new Date(a.getFullYear(),a.getMonth(),a.getDate()),Dt=(a,i)=>new Date(a.getFullYear(),a.getMonth(),a.getDate()+i),fc=a=>a.toLocaleDateString(ee(),{weekday:"short"}).replace(".",""),ni=class extends Y{constructor(){super(...arguments);this.times=[];this.history=[];this.loadedFor="";this.loadedAt=0}watched(){return[this.options.visits]}willUpdate(){let e=B(this.hass,this.options.visits)?.state??"";this.hass&&this.options.visits&&(e!==this.loadedFor||Date.now()-this.loadedAt>30*6e4)&&(this.loadedFor=e,this.loadedAt=Date.now(),this.load())}async load(){let e=this.hass,t=this.options.visits,r=Number(this.options.days??7);try{let s=(await e.callWS({type:"history/history_during_period",start_time:et().toISOString(),entity_ids:[t],minimal_response:!0,no_attributes:!0}))[t]??[],o=[],l=NaN;for(let d of s){let f=parseFloat(d.s),h=(d.lc??d.lu??0)*1e3;Number.isFinite(f)&&Number.isFinite(l)&&f>l&&h&&o.push(new Date(h)),Number.isFinite(f)&&(l=f)}this.times=o}catch{}try{let n=et(new Date(Date.now()-(r-1)*864e5)),s=await e.callWS({type:"recorder/statistics_during_period",statistic_ids:[t],period:"day",start_time:n.toISOString(),types:["change"]});this.history=(s[t]??[]).map(o=>({day:new Date(o.start),count:Math.max(0,Math.round(o.change??0))}))}catch{this.history=[]}}render(){let e=this.options,t=B(this.hass,e.visits),r=t?Math.round(parseFloat(t.state)):NaN,n=this.times.at(-1),s=h=>et(h).getTime()===et().getTime(),o=this.history.map(h=>s(h.day)&&Number.isFinite(r)?{...h,count:r}:h),l=Math.max(1,...o.map(h=>h.count)),d=o.filter(h=>!s(h.day)),f=d.length?d.reduce((h,m)=>h+m.count,0)/d.length:NaN;return c`<div class="wrap">
      <div class="left">
        <div class="head">${U(e.icon??"cat")}<span>${e.name??p("Haustier")}</span></div>
        <div class="big display num">${Number.isFinite(r)?r:"\u2013"}<span style="font-size:.4em">×</span></div>
        <div class="unit">${e.unit??p("Besuche heute")}</div>
        ${n?c`<div class="last">${p("zuletzt {time}",{time:q(n)})} · ${ge(n)}</div>`:u}
        ${this.times.length?c`<div class="times">${this.times.map(h=>c`<span class="num">${q(h)}</span>`)}</div>`:u}
      </div>
      ${o.length>1?c`<div class="chart">
            <div class="label">${e.label??p("Letzte Tage")}</div>
            <div class="bars">
              ${o.map((h,m)=>c`<div class="bar ${s(h.day)?"today":""}">
                  <b class="num">${h.count}</b>
                  <i class="grow-y" style="height:${Math.max(4,h.count/l*150)}px;--af-j:${(m/o.length).toFixed(3)}"></i>
                  <span>${fc(h.day)}</span>
                </div>`)}
            </div>
            ${Number.isFinite(f)?c`<div class="avg">${p("\xD8 {n} pro Tag",{n:R(f,1)})}</div>`:u}
          </div>`:u}
    </div>`}};ni.properties={...V.properties,times:{state:!0},history:{state:!0}},ni.styles=[F,L`
      :host {
        container-type: size;
      }
      .wrap {
        display: flex;
        flex-wrap: wrap;
        gap: 40px 72px;
        align-items: flex-end;
        height: 100%;
        align-content: center;
      }
      .left {
        min-width: 340px;
      }
      .head {
        display: flex;
        align-items: center;
        gap: 14px;
        font-size: 30px;
      }
      .head .ic {
        font-size: 40px;
        color: var(--af-accent);
      }
      .big {
        font-size: min(46cqh, 240px);
        line-height: 0.9;
        margin-top: 18px;
      }
      .unit {
        font-size: calc(24px * var(--af-fs, 1));
        color: var(--af-ink-2);
        margin-top: 10px;
      }
      .last {
        font-size: calc(19px * var(--af-fs, 1));
        color: var(--af-ink-3);
        margin-top: 8px;
      }
      .times {
        display: flex;
        flex-wrap: wrap;
        gap: 8px;
        margin-top: 22px;
      }
      .times span {
        padding: 6px 12px;
        border-radius: 999px;
        background: var(--af-surface);
        border: 1px solid var(--af-line);
        font-size: calc(17px * var(--af-fs, 1));
      }
      .chart {
        flex: 1;
        min-width: 360px;
      }
      .bars {
        display: flex;
        align-items: flex-end;
        gap: 14px;
        height: 220px;
        margin-top: 16px;
      }
      .bar {
        flex: 1;
        display: flex;
        flex-direction: column;
        align-items: center;
        justify-content: flex-end;
        gap: 8px;
        height: 100%;
      }
      .bar i {
        width: 100%;
        max-width: 48px;
        border-radius: 10px 10px 4px 4px;
        background: var(--af-accent-soft);
        border: 1px solid var(--af-line);
      }
      .bar.today i {
        background: var(--af-accent);
      }
      .bar b {
        font-weight: 500;
        font-size: calc(18px * var(--af-fs, 1));
      }
      .bar span {
        font-size: calc(16px * var(--af-fs, 1));
        color: var(--af-ink-3);
      }
      .avg {
        font-size: calc(17px * var(--af-fs, 1));
        color: var(--af-ink-3);
        margin-top: 14px;
      }
    `];var uc=a=>a==="Wh"?.001:a==="MWh"?1e3:1,mc=(a,i,e,t=1)=>{let r=Array(e?7:24).fill(null);for(let n of a){if(n.change==null)continue;let s=new Date(n.start),o=e?Math.round((et(s).getTime()-i.getTime())/864e5):et(s).getTime()===i.getTime()?s.getHours():-1;o>=0&&o<r.length&&(r[o]=(r[o]??0)+Math.max(0,n.change)*t)}return r},gc=a=>{let i=a.filter(e=>e!=null&&Number.isFinite(e));return i.length>=3?i.reduce((e,t)=>e+t,0)/i.length:null},bc=(a,i)=>{if(i==null||i<.05)return null;let e=Math.round((a-i)/i*100);return{dir:Math.abs(e)<5?"same":e>0?"up":"down",pct:Math.abs(e)}},vc=a=>{let i=-1;a.forEach((t,r)=>t!=null&&(i<0||t>(a[i]??0))&&(i=r));let e=a.slice(0,6).filter(t=>t!=null);return{peak:i>=0&&(a[i]??0)>0?{hour:i,kwh:a[i]}:null,base:e.length>=3?Math.min(...e)*1e3:null,total:a.reduce((t,r)=>t+(r??0),0)}},si=class extends Y{constructor(){super(...arguments);this.values={};this.hours=null;this.key="";this.profileReq=0;this.loadReq=0}get week(){return this.options.period==="week"}get offset(){let e=new Date().getHours()>=Number(this.options.switch_hour??18);return this.week?new Date().getDay()===0&&e?0:-1:e?0:-1}get start(){let e=et();return this.week?Dt(e,-((e.getDay()+6)%7)+this.offset*7):Dt(e,this.offset)}willUpdate(){let e=`${et().getTime()}|${this.offset}|${this.week}|${Math.floor(Date.now()/9e5)}|${JSON.stringify(this.options.groups??[])}`;this.hass&&e!==this.key&&(this.key=e,this.load())}async stat(e,t){try{let n=(await this.hass.callWS({type:"recorder/statistic_during_period",statistic_id:e,calendar:{period:this.week?"week":"day",offset:this.offset},types:[t]}))[t];return typeof n=="number"&&Number.isFinite(n)?n:null}catch{return null}}async averages(e){if(!e.length||this.options.compare===!1)return{};try{let t=this.start,r=await this.hass.callWS({type:"recorder/statistics_during_period",statistic_ids:e,period:this.week?"week":"day",start_time:Dt(t,this.week?-28:-7).toISOString(),end_time:t.toISOString(),types:["change"]});return Object.fromEntries(e.map(n=>[n,gc((r[n]??[]).filter(s=>s.start<t.getTime()).map(s=>s.change??null))]))}catch{return{}}}async profile(){let e=this.options.profile,t=++this.profileReq;if(!e?.entity)return void(this.hours=null);try{let r=this.start,n=this.week?7:24,s=[e.entity,e.solar].filter(Boolean),o=await this.hass.callWS({type:"recorder/statistics_during_period",statistic_ids:s,period:this.week?"day":"hour",start_time:r.toISOString(),end_time:Dt(r,this.week?7:1).toISOString(),types:["change"]});if(t!==this.profileReq)return;let l=d=>d?mc(o[d]??[],r,this.week,uc(B(this.hass,d)?.attributes.unit_of_measurement)):Array(n).fill(null);this.hours={use:l(e.entity),solar:l(e.solar)}}catch{t===this.profileReq&&(this.hours=null)}}async load(){let e=++this.loadReq,t=(this.options.groups??[]).flatMap(s=>s.rows??[]);this.profile();let r=await this.averages([...new Set(t.filter(s=>(s.type??"change")==="change").map(s=>s.entity))]),n=await Promise.all(t.map(async s=>{let o=await this.stat(s.entity,s.type??"change"),l=s.cost?await this.stat(s.cost,"change"):o!=null&&s.price!=null?o*s.price:null;return[`${s.entity}|${s.cost??""}`,{value:o,cost:l,avg:r[s.entity]??null}]}));e===this.loadReq&&(this.values=Object.fromEntries(n))}compare(e,t){if(this.offset===0)return u;let r=bc(e,t);if(!r)return u;let n=r.dir==="same"?p("wie im \xD8"):r.dir==="up"?p("\u25B2 {n} % \xFCber \xD8",{n:r.pct}):p("\u25BC {n} % unter \xD8",{n:r.pct});return c`<span class="vs ${r.dir}">${n}</span>`}solarShare(e){let t=e.find(l=>/solar|sun/.test(l.icon??"")),r=e.find(l=>l!==t&&(l.type??"change")==="change"&&this.unitOf(l)===(t?this.unitOf(t):""));if(!t||!r)return u;let n=this.values[`${t.entity}|${t.cost??""}`]?.value??0,s=this.values[`${r.entity}|${r.cost??""}`]?.value??0;if(n<=.01||s+n<=0)return u;let o=Math.round(n/(s+n)*100);return c`<div class="share">
      <div class="sbar"><i style="width:${o}%"></i></div>
      <span>${p("{name} deckte {n} % vom Verbrauch",{name:t.name,n:o})}</span>
    </div>`}renderProfile(){let e=this.hours;if(!e||!e.use.some(f=>f!=null))return u;let t=this.week,r=vc(e.use),n=Math.max(.01,...e.use.map(f=>f??0),...e.solar.map(f=>f??0)),s=this.offset<0?99:t?(new Date().getDay()+6)%7:new Date().getHours(),o=(f,h)=>Dt(this.start,f).toLocaleDateString(ee(),{weekday:h}),l=e.use.filter(f=>f!=null),d=e.solar.some(f=>(f??0)>.005);return c`<div class="profile">
      <div class="phead">
        <div class="label">${t?p("Welcher Tag wie viel Strom"):p("Wann wie viel Strom")}</div>
        <div class="facts">
          ${r.peak?c`<span><b>${p("Spitze")}</b> ${t?o(r.peak.hour,"long"):p("{from}\u2013{to} Uhr",{from:r.peak.hour,to:r.peak.hour+1})} · ${R(r.peak.kwh,t?1:2)} kWh</span>`:u}
          ${t&&l.length?c`<span><b>${p("\xD8 pro Tag")}</b> ${R(l.reduce((f,h)=>f+h,0)/l.length,1)} kWh</span>`:u}
          ${!t&&r.base!=null?c`<span><b>${p("Grundlast nachts")}</b> ≈ ${R(r.base,0)} W</span>`:u}
          ${d?c`<span class="leg"><i class="k use"></i>${p("Netz")}<i class="k sol"></i>${p("PV")}</span>`:u}
        </div>
      </div>
      <div class="hours" style="grid-template-columns:repeat(${e.use.length},1fr)">
        ${e.use.map((f,h)=>{let m=e.solar[h]??0,g=(h/e.use.length).toFixed(3);return c`<div class="h ${h===r.peak?.hour?"peak":""} ${h>s||!t&&h===s?"later":""}">
            <div class="stack">
              ${m>.005?c`<i class="sol grow-y" style="height:${m/n*100}%;--af-j:${g}"></i>`:u}
              <i class="use grow-y" style="height:${Math.max(f?2:0,(f??0)/n*100)}%;--af-j:${g}"></i>
            </div>
            <span>${t?o(h,"short"):h%3===0?h:""}</span>
          </div>`})}
      </div>
    </div>`}unitOf(e){return e.unit??B(this.hass,e.entity)?.attributes.unit_of_measurement??""}render(){let e=this.options,t=this.start,r=(o,l)=>o.toLocaleDateString(ee(),l),n=this.week?this.offset<0?p("Letzte Woche, {from} \u2013 {to}",{from:r(t,{day:"numeric",month:"numeric"}),to:r(Dt(t,6),{day:"numeric",month:"long"})}):p("Diese Woche bis jetzt"):this.offset<0?p("Gestern, {date}",{date:r(t,{weekday:"long",day:"numeric",month:"long"})}):p("Heute bis jetzt"),s=(e.groups??[]).map(o=>({...o,rows:(o.rows??[]).filter(l=>{let d=this.values[`${l.entity}|${l.cost??""}`];return d&&d.value!=null&&!(l.hide_zero&&Math.abs(d.value)<.05)})})).filter(o=>o.rows.length);return c`<div class="bal"><div class="label">${e.label??p("Energie-Bilanz")} · ${n}</div>
      ${s.length?c`<div class="groups">
            ${s.map(o=>c`<div class="group">
                <div class="label">${o.label}</div>
                ${o.rows.map(l=>{let d=this.values[`${l.entity}|${l.cost??""}`],f=this.unitOf(l),h=d.value,m=l.decimals??(Math.abs(h)>=100?0:Math.abs(h)>=10?1:2);return c`<div class="row">
                    ${U(l.icon??"charge")}
                    <span class="name">${l.name}</span>
                    <span class="val display num"
                      >${R(h,m)}<small>${f}</small>${d.cost!=null&&d.cost>.004?c`<span class="cost">${R(d.cost,2)} €</span>`:u}${this.compare(h,d.avg)}</span
                    >
                  </div>`})}
                ${this.solarShare(o.rows)}
              </div>`)}
          </div>`:c`<div class="calm">${p("Noch keine Werte f\xFCr diesen Tag.")}</div>`}
      ${this.renderProfile()}</div>`}};si.properties={...V.properties,values:{state:!0},hours:{state:!0}},si.styles=[F,L`
      /* Spalte über die ganze Kachel: der Stundenverlauf nimmt den Rest der Höhe */
      .bal {
        height: 100%;
        display: flex;
        flex-direction: column;
      }
      .groups {
        display: grid;
        grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
        gap: 22px;
        margin-top: 22px;
      }
      .group {
        background: var(--af-card, var(--af-surface));
        border: var(--af-card-border, 1px solid var(--af-line));
        border-top: var(--af-card-rule, var(--af-card-border, 1px solid var(--af-line)));
        border-radius: var(--af-card-radius, 32px);
        backdrop-filter: var(--af-card-filter, none);
        -webkit-backdrop-filter: var(--af-card-filter, none);
        box-shadow: var(--af-card-shadow, none);
        padding: 26px 30px;
      }
      .row {
        display: flex;
        align-items: baseline;
        gap: 14px;
        margin-top: 18px;
      }
      .row .ic {
        font-size: calc(24px * var(--af-fs, 1));
        color: var(--af-accent);
        align-self: center;
      }
      .name {
        flex: 1;
        font-size: calc(19px * var(--af-fs, 1));
        color: var(--af-ink-2);
      }
      .val {
        font-size: 34px;
        text-align: right;
      }
      .val small {
        font-size: calc(18px * var(--af-fs, 1));
        color: var(--af-ink-3);
        margin-left: 4px;
      }
      .cost {
        display: block;
        font-size: calc(17px * var(--af-fs, 1));
        color: var(--af-ink-3);
        margin-top: 2px;
      }
      .calm {
        color: var(--af-ink-3);
        font-size: calc(18px * var(--af-fs, 1));
        margin-top: 14px;
      }
      .vs {
        display: block;
        font-family: var(--af-sans);
        font-size: calc(15px * var(--af-fs, 1));
        color: var(--af-ink-3);
        margin-top: 2px;
      }
      .vs.up {
        color: var(--af-warn, var(--af-alert));
      }
      .vs.down {
        color: var(--af-good);
      }
      .share {
        margin-top: 18px;
        font-size: calc(16px * var(--af-fs, 1));
        color: var(--af-ink-2);
      }
      .sbar {
        height: 6px;
        border-radius: 3px;
        background: var(--af-line);
        overflow: hidden;
        margin-bottom: 8px;
      }
      .sbar i {
        display: block;
        height: 100%;
        border-radius: 3px;
        background: var(--af-good);
      }
      /* Stundenverlauf füllt den Rest der Kachel */
      .profile {
        flex: 1;
        min-height: 150px;
        display: flex;
        flex-direction: column;
        margin-top: 22px;
        background: var(--af-card, var(--af-surface));
        border: var(--af-card-border, 1px solid var(--af-line));
        border-radius: var(--af-card-radius, 32px);
        backdrop-filter: var(--af-card-filter, none);
        -webkit-backdrop-filter: var(--af-card-filter, none);
        box-shadow: var(--af-card-shadow, none);
        padding: 22px 30px 16px;
      }
      .phead {
        display: flex;
        align-items: baseline;
        justify-content: space-between;
        gap: 20px;
        flex-wrap: wrap;
      }
      .facts {
        display: flex;
        gap: 26px;
        flex-wrap: wrap;
        font-size: calc(17px * var(--af-fs, 1));
        color: var(--af-ink-2);
      }
      .facts b {
        font-weight: 500;
        color: var(--af-ink-3);
        margin-right: 4px;
      }
      .leg {
        display: inline-flex;
        align-items: center;
        gap: 6px;
        color: var(--af-ink-3);
      }
      .k {
        width: 10px;
        height: 10px;
        border-radius: 3px;
        margin-left: 8px;
      }
      .k.use,
      .h .use {
        background: var(--af-bar-fill, var(--af-accent));
      }
      .k.sol,
      .h .sol {
        background: var(--af-good);
      }
      .hours {
        flex: 1;
        display: grid;
        grid-template-columns: repeat(24, 1fr);
        gap: 5px;
        margin-top: 24px;
        min-height: 0;
      }
      .h {
        display: flex;
        flex-direction: column;
        min-height: 0;
      }
      .stack {
        flex: 1;
        position: relative;
        min-height: 0;
      }
      .stack i {
        position: absolute;
        left: 0;
        right: 0;
        bottom: 0;
        border-radius: 4px 4px 2px 2px;
        transform-origin: bottom;
      }
      .h .use {
        opacity: 0.55;
      }
      /* PV als schmaler Balken davor – man sieht, wann sie den Verbrauch deckt */
      .h .sol {
        left: 22%;
        right: 22%;
        opacity: 0.9;
        z-index: 1;
      }
      /* die Spitze in der Akzentfarbe – auch wenn der Stil die Balken neutral füllt */
      .h.peak .use {
        opacity: 1;
        background: var(--af-accent);
      }
      .h.later .use {
        opacity: 0.15;
      }
      .h span {
        text-align: left;
        font-size: calc(13px * var(--af-fs, 1));
        color: var(--af-ink-3);
        height: 1.4em;
        margin-top: 4px;
      }
    `];var Bs=a=>a.replace(/([\\;,:"])/g,"\\$1"),_a=class extends V{render(){let i=this.options,e=i.label===!1?u:c`<div class="label">${i.label??p("G\xE4ste-WLAN")}</div>`;if(i.image)return c`<div class="wrap">
        ${e}
        <div class="tile"><div class="qrimg" role="img" aria-label="QR-Code" style=${`background-image:url("${String(i.image).replace(/"/g,"%22")}")`}></div></div>
        ${i.ssid?c`<div class="ssid display">${i.ssid}</div>`:u}
        <div class="hint">${i.hint??p("Handy-Kamera auf den Code halten")}</div>
      </div>`;if(!i.ssid)return c`<div class="wrap">${e}<div class="hint">${p("Netzname und Passwort im Editor eintragen.")}</div></div>`;let t=i.encryption??(i.password?"WPA":"nopass"),r=`WIFI:T:${t};S:${Bs(String(i.ssid))};${t==="nopass"?"":`P:${Bs(String(i.password??""))};`}${i.hidden?"H:true;":""};`,n=(0,Ws.default)(0,"M");n.addData(r,"Byte"),n.make();let s=n.getModuleCount(),o="";for(let l=0;l<s;l++)for(let d=0;d<s;d++)n.isDark(l,d)&&(o+=`M${d} ${l}h1v1h-1z`);return c`<div class="wrap">
      ${e}
      <div class="tile">${te`<svg viewBox="0 0 ${s} ${s}" shape-rendering="crispEdges" aria-label="QR-Code"><path d=${o} fill="#000"/></svg>`}</div>
      <div class="ssid display">${i.ssid}</div>
      ${i.show_password&&i.password?c`<div class="pass num">${p("Passwort")}: ${i.password}</div>`:u}
      <div class="hint">${i.hint??p("Handy-Kamera auf den Code halten")}</div>
    </div>`}};_a.styles=[F,L`
      :host {
        container-type: size;
      }
      .wrap {
        height: 100%;
        display: flex;
        flex-direction: column;
        align-items: center;
        justify-content: center;
        gap: 22px;
        text-align: center;
      }
      .tile {
        background: #fff;
        border-radius: 28px;
        padding: 22px;
        box-shadow: var(--af-shadow);
      }
      svg,
      .qrimg {
        display: block;
        width: min(62cqh, 80cqw);
        height: min(62cqh, 80cqw);
      }
      /* Fertiges QR-Bild als Hintergrund: bleibt quadratisch, egal wie der Kasten ausfällt */
      .qrimg {
        background: center / contain no-repeat;
        image-rendering: pixelated;
      }
      .ssid {
        font-size: 30px;
      }
      .hint {
        font-size: calc(18px * var(--af-fs, 1));
        color: var(--af-ink-3);
      }
      .pass {
        font-size: calc(19px * var(--af-fs, 1));
        color: var(--af-ink-2);
      }
    `];var yc=(a,i)=>{let e=B(a,i),t=e?parseFloat(e.state):NaN;if(!e||!Number.isFinite(t))return null;let r=String(e.attributes.unit_of_measurement??"min");return r==="h"?t*60:r==="s"?t/60:r==="d"?t*1440:t},xc=a=>a>=60?`${Math.floor(a/60)}:${String(Math.round(a%60)).padStart(2,"0")} h`:`${Math.round(a)} min`,Sa=class extends Y{watched(){let i=this.options;return[i.title,i.progress,i.remaining,i.end,i.layer,i.layers,i.status,...(i.temps??[]).map(e=>e.entity)]}render(){let i=this.options,e=l=>{let d=B(this.hass,l);return d&&d.state!=="unknown"&&d.state!=="unavailable"?d.state:void 0},t=parseFloat(e(i.progress)??""),r=yc(this.hass,i.remaining),n=e(i.end),s=n?new Date(n):null,o=[];r!=null&&r>0&&o.push([p("Noch"),xc(r)]),s&&!isNaN(s.getTime())&&o.push([p("Fertig um"),q(s)]),e(i.layer)&&e(i.layers)&&o.push([p("Schicht"),`${e(i.layer)} / ${e(i.layers)}`]);for(let l of i.temps??[]){let d=parseFloat(e(l.entity)??"");Number.isFinite(d)&&o.push([l.name,`${R(d,0)}\xB0`])}return e(i.status)&&o.push([p("Status"),String(e(i.status))]),c`<div class="label">${i.label??p("Auftrag")}</div>
      ${e(i.title)?c`<div class="title display">${e(i.title)}</div>`:u}
      ${Number.isFinite(t)?c`<div class="pct display num">${R(t,0)}<small>%</small></div>
            <div class="bar"><i style="width:${Math.max(0,Math.min(100,t))}%"></i></div>`:u}
      <div class="rows">${o.map(([l,d])=>c`<div class="r"><span>${l}</span><span class="num">${d}</span></div>`)}</div>`}};Sa.styles=[F,L`
      .title {
        font-size: 32px;
        line-height: 1.12;
        margin-top: 12px;
        display: -webkit-box;
        -webkit-line-clamp: 2;
        -webkit-box-orient: vertical;
        overflow: hidden;
      }
      .pct {
        font-size: 96px;
        line-height: 1;
        margin-top: 22px;
      }
      .pct small {
        font-size: 0.4em;
        color: var(--af-ink-3);
      }
      .bar {
        height: 8px;
        border-radius: 4px;
        background: var(--af-line);
        overflow: hidden;
        margin-top: 16px;
      }
      .bar i {
        display: block;
        height: 100%;
        background: var(--af-accent);
        border-radius: 4px;
        transition: width 1s var(--af-ease, ease);
      }
      .rows {
        margin-top: 22px;
        display: grid;
        gap: 12px;
      }
      .r {
        display: flex;
        justify-content: space-between;
        font-size: calc(19px * var(--af-fs, 1));
      }
      .r span:first-child {
        color: var(--af-ink-3);
      }
    `];O("af-pet",ni);O("af-balance",si);O("af-qr",_a);O("af-job",Sa);var za=(a,i,e,t="")=>c`<span class="${t} ${a.tone??""} ${i?"tap":""}" @click=${e}>${a.img?c`<b class="tk-art" style="background-image:url(${JSON.stringify(a.img)})"></b>`:a.icon?U(a.icon):u}${a.logo?c`<img class="tk-logo" src=${a.logo} alt="" @error=${r=>r.target.hidden=!0} />`:u}${a.text}</span>`,Nt=class{constructor(i){this.opts=i;this.raf=0;this.x=0;this.prev=0;this.gap=0;this.frame=i=>{let e=this.opts.find();if(!e)return this.stop();let{band:t,lane:r}=e;r!==this.lane&&(this.lane=r,this.x=t.clientWidth,this.prev=i,this.gap=parseFloat(getComputedStyle(r).columnGap)||0,this.opts.reset?.());let n=Math.min(.5,(i-this.prev)/1e3);if(this.prev=i,t.checkVisibility?.()===!1){this.raf=requestAnimationFrame(this.frame);return}this.x-=n*this.opts.speed();for(let s=r.firstElementChild;s&&s.offsetWidth+this.gap<=-this.x;s=r.firstElementChild)this.x+=s.offsetWidth+this.gap,s.remove();for(let s=0;s<40&&r.scrollWidth+this.x<t.clientWidth+200;s++){let o=this.opts.next();if(!o)break;let l=document.createElement("div");l.className="q",Ai(o,l),r.append(l)}r.style.transform=`translateX(${this.x}px)`,this.raf=requestAnimationFrame(this.frame)}}start(){this.raf||(this.raf=requestAnimationFrame(this.frame))}stop(){cancelAnimationFrame(this.raf),this.raf=0,this.lane&&(this.lane.querySelectorAll(":scope > .q").forEach(i=>i.remove()),this.lane.style.transform=""),this.lane=void 0}};var wc=a=>{let i=new Map;for(let t of a)i.set(t.source,[...i.get(t.source)??[],t]);let e=[...i.values()];return Array.from({length:Math.max(0,...e.map(t=>t.length))},(t,r)=>e.map(n=>n[r]).filter(Boolean)).flat()},Ea=a=>a.icon?c`<img class="src-ico" src=${a.icon} alt="" loading="lazy" @error=${i=>i.target.hidden=!0} />`:u,js=L`
  .src-ico {
    height: 1.1em;
    width: 1.1em;
    object-fit: contain;
    border-radius: 0.22em;
    vertical-align: -0.2em;
    margin-right: 0.4em;
    background: #fff;
  }
`,Ef=[["tagesschau","tagesschau (DE)"],["ntv","n-tv (DE)"],["spiegel","SPIEGEL (DE)"],["zdf","ZDFheute (DE)"],["dlf","Deutschlandfunk (DE)"],["zeit","ZEIT ONLINE (DE)"],["faz","FAZ (DE)"],["sz","S\xFCddeutsche Zeitung (DE)"],["heise","heise online (DE)"],["orf","ORF (AT)"],["srf","SRF News (CH)"],["bbc","BBC News (UK)"],["bbc_world","BBC World (UK)"],["guardian","The Guardian (UK)"],["sky","Sky News (UK)"],["npr","NPR (US)"],["nyt","New York Times (US)"],["abc_us","ABC News (US)"],["cbc","CBC News (CA)"],["abc_au","ABC News (AU)"],["aljazeera","Al Jazeera (EN)"],["dw_en","DW (EN)"],["nos","NOS (NL)"],["nunl","NU.nl (NL)"],["vrtnws","VRT NWS (BE)"],["lemonde","Le Monde (FR)"],["franceinfo","franceinfo (FR)"],["rfi","RFI (FR)"],["lefigaro","Le Figaro (FR)"]],qs={de:["tagesschau","ntv","spiegel"],en:["bbc","guardian","npr"],nl:["nos","nunl","vrtnws"],fr:["lemonde","franceinfo","rfi"]},kc=()=>qs[yt()]??qs.en,Ca=10*6e4,Or=new Map,Vs=(a,i)=>{let e=i.join("|"),t=Or.get(e);if(t?.pending)return t.pending;if(t&&Date.now()-t.at<Ca)return Promise.resolve(t.items);let r=a.callWS({type:"ambiframe/news",feeds:i,limit:30}).then(n=>n.items??[]).catch(()=>t?.items??[]).then(n=>(Or.set(e,{at:n.length?Date.now():Date.now()-Ca+6e4,items:n}),n));return Or.set(e,{at:t?.at??0,items:t?.items??[],pending:r}),r},Gs=(a,i)=>{let e=(Array.isArray(a)?a:[]).map(t=>typeof t=="string"?t:t?.value).filter(t=>!!t);return e.length?e:i},$c=a=>new Promise(i=>{if(!a)return i();let e=new Image;e.onload=e.onerror=()=>i(),e.src=a}),Us=a=>{let i=0;for(let s of a)i=i*31+s.charCodeAt(0)|0;let e=Math.abs(i),t=e%2?1:-1,r=(e>>1)%3===0,n=[35,50,65][(e>>3)%3];return`--kb:${t};--ox:${n}%;--s0:${r?1.16:1.04};--s1:${r?1.04:1.16}`},oi=class extends V{constructor(){super(...arguments);this.lead=[];this.items=[];this.idx=0;this.prevImage="";this.prevTransform="";this.feedsKey="";this.seen=new Set;this.lane=new Nt({find:()=>{let e=this.renderRoot.querySelector(".tick"),t=e?.querySelector(".lane");return e&&t?{band:e,lane:t}:void 0},next:()=>{let e=this.tickerEntries();return e.length?Tr(e,this.seen,t=>t.key).tpl:void 0},speed:()=>Number(this.options.speed??45),reset:()=>this.seen.clear()})}openDetail(e,t){t&&(e.stopPropagation(),this.dispatchEvent(new CustomEvent("af-ticker",{detail:t,bubbles:!0,composed:!0})))}get feeds(){return Gs(this.options.feeds,kc())}get heroItems(){let e=this.items.filter(t=>t.image);return(e.length?e:this.items).slice(0,Number(this.options.max??8))}connectedCallback(){super.connectedCallback(),this.refreshTimer=window.setInterval(()=>{this.load()},Ca+5e3)}disconnectedCallback(){super.disconnectedCallback(),clearInterval(this.refreshTimer),clearTimeout(this.rotateTimer),this.lane.stop()}shouldUpdate(e){return!(e.size===1&&e.has("hass"))||!this.items.length}willUpdate(e){let t=this.feeds.join("|");this.hass&&(t!==this.feedsKey||e.has("options"))&&(this.feedsKey=t,this.load())}async load(){if(!this.hass)return;let e=await Vs(this.hass,this.feeds);!e.length&&this.items.length||(this.items=this.options.interleave?wc(e):e,this.idx>=this.heroItems.length&&(this.idx=0),(this.options.variant??"hero")==="hero"&&this.schedule())}schedule(){clearTimeout(this.rotateTimer);let e=Math.max(5,Number(this.options.interval??14));this.rotateTimer=window.setTimeout(()=>{this.advance()},e*1e3)}async advance(){let e=this.heroItems;if(e.length>1){let t=(this.idx+1)%e.length;await $c(e[t].image);let r=this.renderRoot.querySelector(".img.cur");this.prevTransform=r?getComputedStyle(r).transform:"",this.prevImage=e[this.idx]?.image??"",this.idx=t}this.schedule()}tickerEntries(){return[...this.lead.map(e=>({key:`h|${$r(e)}`,tpl:c`${za(e,!!e.detail,t=>this.openDetail(t,e.detail),"home")}<span class="sep">•</span>`})),...this.items.slice(0,Number(this.options.max??12)).map(e=>({key:`n|${e.title}`,tpl:c`<span><b>${Ea(e)}${e.source}</b>${e.title}</span><span class="sep">•</span>`}))]}updated(){this.renderRoot.querySelector(".lane")&&this.lane.start()}render(){let e=this.options.variant??"hero";if(!this.items.length&&!(e==="ticker"&&this.lead.length))return c`<div class="calm">${this.options.empty_text??p("Nachrichten werden geladen \u2026")}</div>`;if(e==="ticker")return this.ctx?.ticker===!1?u:matchMedia("(prefers-reduced-motion: reduce)").matches?c`<div class="tick"><div class="track">${this.tickerEntries().map(s=>s.tpl)}</div></div>`:c`<div class="tick"><div class="track lane"></div></div>`;if(e==="list"){let s=this.items.slice(0,Number(this.options.max??4));return c`${this.options.label===!1?u:c`<div class="label">${this.options.label??p("Nachrichten")}</div>`}
        <div class="rows">
          ${s.map(o=>c`<div class="row">
              ${o.image?c`<div class="thumb" style="background-image:url('${o.image}')"></div>`:u}
              <div>
                <div class="rt">${o.title}</div>
                <div class="rm">${Ea(o)}${o.source}${o.published?` \xB7 ${ge(o.published)}`:""}</div>
              </div>
            </div>`)}
        </div>`}let t=this.heroItems,r=t[this.idx]??t[0],n=Math.max(5,Number(this.options.interval??14));return c`<div class="hero">
      ${this.prevImage?c`<div class="img" style="background-image:url('${this.prevImage}');${Us(this.prevImage)};transform:${this.prevTransform||"none"}"></div>`:u}
      ${r.image?me(r.image,c`<div class="img cur" style="background-image:url('${r.image}');--t:${n+2}s;${Us(r.image)}"></div>`):u}
      <div class="grad"></div>
      ${me(r.title,c`<div class="txt">
          <div class="meta"><b>${Ea(r)}${r.source}</b>${r.published?` \xB7 ${ge(r.published)}`:""}</div>
          <div class="title display">${r.title}</div>
          ${r.summary?c`<div class="sum">${r.summary}</div>`:u}
        </div>`)}
      ${t.length>1?c`<div class="dots">${t.map((s,o)=>c`<i class=${o===this.idx?"on":""}></i>`)}</div>`:u}
    </div>`}};oi.properties={...V.properties,items:{state:!0},idx:{state:!0},lead:{attribute:!1}},oi.styles=[F,js,L`
      :host {
        position: relative;
      }
      /* Großbild: Foto der Meldung, darüber Quelle, Schlagzeile und Anriss – Schrift immer hell */
      .hero {
        position: absolute;
        inset: 0;
        overflow: hidden;
        border-radius: var(--af-card-radius, 28px);
        background: #111;
        --af-ink: #fff;
        --af-ink-2: rgba(255, 255, 255, 0.8);
        --af-ink-3: rgba(255, 255, 255, 0.6);
        color: var(--af-ink);
      }
      /* Gesichter sitzen bei Pressefotos meist im oberen Drittel: Ausschnitt dort statt mittig, sonst halbe Köpfe */
      .img {
        position: absolute;
        inset: 0;
        background: #1a1a1a 50% 22% / cover no-repeat;
        transform-origin: var(--ox, 50%) 25%;
      }
      .img.cur {
        animation: news-in 1.4s var(--af-ease-soft, ease) backwards, drift var(--t, 16s) ease-in-out both;
      }
      @keyframes news-in {
        from {
          opacity: 0;
        }
      }
      /* Ken Burns: je Bild anders (Richtung über --kb), Zoom zum oberen Bildteil hin – der Kopf bleibt im Bild */
      @keyframes drift {
        from {
          transform: scale(var(--s0, 1.04)) translateX(calc(var(--kb, 1) * -1.5%));
        }
        to {
          transform: scale(var(--s1, 1.16)) translateX(calc(var(--kb, 1) * 1.5%));
        }
      }
      .grad {
        position: absolute;
        inset: 0;
        background: linear-gradient(to top, rgba(0, 0, 0, 0.86) 0%, rgba(0, 0, 0, 0.5) 34%, rgba(0, 0, 0, 0) 62%);
      }
      .txt {
        position: absolute;
        left: 44px;
        right: 44px;
        bottom: 40px;
        animation: text-in 1s var(--af-ease, ease) 0.3s backwards;
      }
      @keyframes text-in {
        from {
          opacity: 0;
          transform: translateY(10px);
        }
      }
      .meta {
        font-size: calc(16px * var(--af-fs, 1));
        letter-spacing: 0.12em;
        text-transform: uppercase;
        color: var(--af-ink-3);
        font-weight: 500;
      }
      .meta b {
        color: #fff;
        font-weight: 600;
      }
      .title {
        font-size: 50px;
        line-height: 1.08;
        margin-top: 12px;
        display: -webkit-box;
        -webkit-line-clamp: 3;
        -webkit-box-orient: vertical;
        overflow: hidden;
        text-wrap: balance;
      }
      .sum {
        font-size: calc(20px * var(--af-fs, 1));
        line-height: 1.45;
        color: var(--af-ink-2);
        margin-top: 14px;
        max-width: 900px;
        display: -webkit-box;
        -webkit-line-clamp: 2;
        -webkit-box-orient: vertical;
        overflow: hidden;
      }
      .dots {
        position: absolute;
        right: 44px;
        top: 34px;
        display: flex;
        gap: 6px;
      }
      .dots i {
        width: 6px;
        height: 6px;
        border-radius: 3px;
        background: rgba(255, 255, 255, 0.35);
        transition: width 0.6s var(--af-ease, ease), background 0.6s;
      }
      .dots i.on {
        width: 22px;
        background: #fff;
      }

      /* Liste */
      .rows {
        display: flex;
        flex-direction: column;
        gap: 18px;
        margin-top: 18px;
      }
      .row {
        display: flex;
        gap: 18px;
        align-items: center;
      }
      .thumb {
        width: 132px;
        height: 84px;
        flex: none;
        border-radius: 12px;
        background: var(--af-surface) center / cover no-repeat;
      }
      .rt {
        font-size: calc(20px * var(--af-fs, 1));
        line-height: 1.25;
        display: -webkit-box;
        -webkit-line-clamp: 2;
        -webkit-box-orient: vertical;
        overflow: hidden;
      }
      .rm {
        font-size: calc(16px * var(--af-fs, 1));
        color: var(--af-ink-3);
        margin-top: 4px;
      }

      /* Laufband */
      .tick {
        height: 100%;
        display: flex;
        align-items: center;
        overflow: hidden;
        -webkit-mask-image: linear-gradient(to right, transparent, #000 4%, #000 96%, transparent);
        mask-image: linear-gradient(to right, transparent, #000 4%, #000 96%, transparent);
      }
      .track {
        display: flex;
        white-space: nowrap;
        flex: none;
        will-change: transform;
        font-size: calc(21px * var(--af-fs, 1));
        color: var(--af-ink-2);
      }
      .track span {
        padding-right: 22px;
      }
      .track b {
        color: var(--af-accent);
        font-weight: 500;
        margin-right: 10px;
      }
      .track .sep {
        color: var(--af-ink-3);
      }
      /* Zeilen von Zuhause im gemischten Band: kräftiger als die Meldungen */
      .track .home {
        color: var(--af-ink);
        font-weight: 500;
      }
      .track .home .ic {
        color: var(--af-accent);
        margin-right: 8px;
      }
      /* wie im Laufband für Zuhause: Musik-Cover und Logo der Warnquelle */
      .track .home .tk-art,
      .track .home .tk-logo {
        display: inline-block;
        vertical-align: -0.3em;
        height: 1.3em;
        margin-right: 8px;
        border-radius: 0.2em;
      }
      .track .home .tk-art {
        width: 1.3em;
        background: var(--af-surface) center / cover no-repeat;
      }
      .track .home .tk-logo {
        width: auto;
        max-width: 2.6em;
        object-fit: contain;
      }
      /* Warnungen (DWD, NINA) im gemischten Band: Warnfarbe, schwere fett */
      .track .home.warn,
      .track .home.bad,
      .track .home.warn .ic,
      .track .home.bad .ic {
        color: var(--af-alert);
      }
      .track .home.bad {
        font-weight: 700;
      }
      .track .home.tap {
        cursor: pointer;
      }
      .track .q {
        display: flex;
      }
      .calm {
        color: var(--af-ink-3);
        font-size: calc(18px * var(--af-fs, 1));
      }
      @media (prefers-reduced-motion: reduce) {
        .img.cur {
          animation: none;
        }
      }
    `];O("af-news",oi);var li=class extends V{constructor(){super(...arguments);this.items=[];this.done=()=>{this.dispatchEvent(new CustomEvent("af-video-end",{bubbles:!0,composed:!0}))}}connectedCallback(){super.connectedCallback(),this.timer=window.setInterval(()=>{this.refresh()},Ca)}disconnectedCallback(){super.disconnectedCallback(),clearInterval(this.timer)}firstUpdated(){this.refresh()}updated(e){super.updated(e),e.has("options")&&e.get("options")!==void 0&&this.refresh();let t=this.renderRoot.querySelector("video");t&&this.options.until_end&&t.dataset.tried!==t.src&&(t.dataset.tried=t.src,t.play?.()?.catch?.(()=>this.done()))}async refresh(){if(!this.hass)return;let e=String(this.options.source??"tagesschau100"),t=await this.hass.callWS({type:"ambiframe/news_video",source:e}).catch(()=>{});t&&(this.video=t.video??null),this.options.headlines!==!1&&(this.items=await Vs(this.hass,Gs(this.options.feeds,["tagesschau"])))}render(){let e=this.video,t=this.options.label===!1?u:c`<div class="label">${this.options.label??p("tagesschau in 100 Sekunden")}</div>`;if(e===void 0)return c`${t}<div class="calm">${p("Nachrichten werden geladen \u2026")}</div>`;let r=e?.edition?new Date(e.edition):null,n=!!this.ctx?.still,s=this.options.layout==="fullscreen",o=!!this.options.until_end,l=e?c`<div class="screen ${s?"full":""}">
          ${n?e.poster?c`<img src=${e.poster} alt="" />`:u:e.url?me(e.url,o?c`<video src=${e.url} poster=${e.poster||u} muted autoplay playsinline preload="auto" disablepictureinpicture @loadedmetadata=${Qt} @ended=${this.done} @error=${this.done}></video>`:c`<video src=${e.url} poster=${e.poster||u} muted autoplay loop playsinline preload="auto" disablepictureinpicture @loadedmetadata=${Qt}></video>`):u}
          ${r&&!Number.isNaN(r.getTime())?c`<span class="edition">${p("Ausgabe {time}",{time:q(r)})}</span>`:u}
        </div>`:c`<div class="calm">${p("Gerade keine Ausgabe abrufbar")}</div>`,d=this.options.headlines!==!1&&!s,f=this.items.slice(0,Number(this.options.max??5));return c`${s?u:t}<div class="wrap ${d?this.options.layout==="below"?"below":"":"only"}">
      ${l}
      ${d?c`<div class="rows">
            ${f.map(h=>c`<div><div class="rt">${h.title}</div><div class="rm">${Ea(h)}${h.source}${h.published?` \xB7 ${ge(h.published)}`:""}</div></div>`)}
          </div>`:u}
    </div>`}};li.properties={...V.properties,video:{state:!0},items:{state:!0}},li.styles=[F,js,L`
      :host {
        container-type: inline-size;
      }
      .wrap {
        display: grid;
        grid-template-columns: minmax(0, 1.6fr) minmax(0, 1fr);
        gap: 28px;
        height: 100%;
        align-items: center;
      }
      .wrap.below,
      .wrap.only {
        grid-template-columns: 1fr;
        align-content: center;
      }
      @container (max-width: 640px) {
        .wrap {
          grid-template-columns: 1fr;
        }
      }
      .screen {
        position: relative;
        aspect-ratio: 16 / 9;
        max-height: 100%;
        border-radius: var(--af-card-radius, 24px);
        display: flex;
        align-items: center;
        justify-content: center;
        container-type: size;
      }
      /* Originalformat der Quelle, nichts abschneiden: so groß wie möglich im Seitenverhältnis des Videos
         (--ar aus den Metadaten, bis dahin 16:9) – die Ecken runden das Bild selbst, keine leere Kastenfläche */
      video,
      .screen img {
        display: block;
        width: min(100cqw, calc(100cqh * var(--ar, 1.7778)));
        height: min(100cqh, calc(100cqw / var(--ar, 1.7778)));
        object-fit: contain;
        border-radius: var(--af-card-radius, 24px);
      }
      /* Bildschirmfüllend: über das Raster hinaus bis an die Ränder der Anzeige. Die Bühne ist transformiert,
         daher bezieht sich „fixed“ auf sie – nicht auf das Browserfenster. */
      .screen.full {
        position: fixed;
        inset: 0;
        aspect-ratio: auto;
        max-height: none;
        border-radius: 0;
        /* freie Ränder zeigen den Hintergrund des Stils statt der Karten dahinter */
        background-color: var(--af-bg);
        background-image: var(--af-bg-art, none);
        background-size: var(--af-bg-size, auto);
      }
      .screen.full video,
      .screen.full img {
        border-radius: 0;
      }
      .screen.full .edition {
        left: 48px;
        bottom: 48px;
      }
      .edition {
        position: absolute;
        left: 14px;
        bottom: 12px;
        padding: 5px 12px;
        border-radius: 999px;
        background: rgba(0, 0, 0, 0.55);
        color: #fff;
        font-size: calc(15px * var(--af-fs, 1));
      }
      .rows {
        display: flex;
        flex-direction: column;
        gap: 16px;
        min-width: 0;
      }
      .rt {
        font-size: calc(20px * var(--af-fs, 1));
        line-height: 1.25;
        display: -webkit-box;
        -webkit-line-clamp: 2;
        -webkit-box-orient: vertical;
        overflow: hidden;
      }
      .rm {
        font-size: calc(16px * var(--af-fs, 1));
        color: var(--af-ink-3);
        margin-top: 4px;
      }
      .calm {
        color: var(--af-ink-3);
        font-size: calc(18px * var(--af-fs, 1));
      }
    `];O("af-newsvideo",li);var Me=a=>(Array.isArray(a)?a:typeof a=="string"?a.split(","):[]).map(i=>typeof i=="string"?i:i?.value??i?.entity).filter(i=>!!i&&!!i.trim()).map(i=>i.trim()),ht=(a,i)=>Object.entries(a?.states??{}).filter(([e,t])=>i(e,t)).map(([e])=>e),$e=(a,i)=>a.label===!1?u:c`<div class="label">${a.label??i}</div>`,eo=(a,i)=>{let e=Number(i.latitude??a?.states["zone.home"]?.attributes.latitude),t=Number(i.longitude??a?.states["zone.home"]?.attributes.longitude);return Number.isFinite(e)&&Number.isFinite(t)?{lat:e,lon:t}:null},Tc=a=>{let i=Math.max(0,Math.round(a/1e3)),e=Math.floor(i/3600),t=Math.floor(i%3600/60),r=String(i%60).padStart(2,"0");return e?`${e}:${String(t).padStart(2,"0")}:${r}`:`${t}:${r}`},Ks=a=>{let i=String(a??"").split(":").map(Number);return i.some(e=>!Number.isFinite(e))?0:i.reduce((e,t)=>e*60+t,0)*1e3},Mc=(a,i=Date.now())=>{if(!a||a.state!=="active"&&a.state!=="paused")return null;if(a.state==="active"){let e=Q(a.attributes.finishes_at);return e?Math.max(0,e.getTime()-i):Math.max(0,Ks(a.attributes.remaining)-(i-new Date(a.last_changed).getTime()))}return Ks(a.attributes.remaining)},Da=class extends V{get timers(){let i=Me(this.options.entities);return i.length?i:ht(this.hass,e=>e.startsWith("timer."))}watched(){return this.timers}disconnectedCallback(){super.disconnectedCallback(),clearInterval(this.ticker),this.ticker=void 0}updated(i){super.updated(i);let e=this.timers.some(t=>this.hass?.states[t]?.state==="active");e&&!this.ticker&&(this.ticker=window.setInterval(()=>this.requestUpdate(),1e3)),!e&&this.ticker&&(clearInterval(this.ticker),this.ticker=void 0)}act(i,e,t,r={}){i.stopPropagation(),this.hass?.callService("timer",e,{entity_id:t,...r})}render(){let i=this.timers,e=Me(this.options.presets??"5, 10, 15").map(Number).filter(n=>n>0),t=this.options.target??i[0],r=i.map(n=>({id:n,s:this.hass?.states[n],left:Mc(this.hass?.states[n])})).filter(n=>n.s&&(n.left!==null||this.options.show_idle));return c`${$e(this.options,p("Timer"))}
      ${r.length?r.map(n=>c`<div class="row ${n.left===null?"idle":n.s.state}">
              ${ne("timer")}
              <span class="name">${ce(this.hass,n.id)}</span>
              <span class="left display num">${n.left===null?p("bereit"):Tc(n.left)}</span>
              ${n.left===null?u:c`<button class="ctl" title=${n.s.state==="active"?p("Anhalten"):p("Weiter")} @click=${s=>this.act(s,n.s.state==="active"?"pause":"start",n.id)}>
                      ${ne(n.s.state==="active"?"pause":"play")}
                    </button>
                    <button class="ctl" title=${p("Abbrechen")} @click=${s=>this.act(s,"cancel",n.id)}>${ne("close")}</button>`}
            </div>`):c`<div class="calm">${i.length?p("Kein Timer l\xE4uft"):p("Kein Timer gefunden \u2013 in HA unter Helfer einen Timer anlegen.")}</div>`}
      ${e.length&&t?c`<div class="presets">
            ${e.map(n=>c`<button @click=${s=>this.act(s,"start",t,{duration:`00:${String(n).padStart(2,"0")}:00`})}>
                ${p("{n} min",{n})}
              </button>`)}
          </div>`:u}`}};Da.styles=[F,L`
      :host {
        display: flex;
        flex-direction: column;
        gap: 14px;
      }
      .row {
        display: flex;
        align-items: center;
        gap: 16px;
        padding: calc(12px * var(--af-dense, 1)) 0;
        border-bottom: 1px solid var(--af-line);
      }
      .row:last-of-type {
        border-bottom: 0;
      }
      .row .ic {
        font-size: 30px;
        color: var(--af-accent);
      }
      .name {
        flex: 1;
        min-width: 0;
        font-size: calc(20px * var(--af-fs, 1));
        color: var(--af-ink-2);
      }
      .left {
        font-size: calc(46px * var(--af-fs, 1));
        line-height: 1;
      }
      .row.paused .left {
        opacity: 0.55;
      }
      .row.idle .left {
        font-size: calc(26px * var(--af-fs, 1));
        color: var(--af-ink-3);
      }
      button {
        font: inherit;
        color: var(--af-ink);
        background: var(--af-surface, transparent);
        border: 1px solid var(--af-line);
        border-radius: 999px;
        padding: 8px 16px;
        cursor: pointer;
        -webkit-tap-highlight-color: transparent;
      }
      button.ctl {
        width: 44px;
        height: 44px;
        padding: 0;
        display: grid;
        place-items: center;
        font-size: 20px;
      }
      .presets {
        display: flex;
        flex-wrap: wrap;
        gap: 10px;
        margin-top: 4px;
      }
      .presets button {
        font-size: calc(19px * var(--af-fs, 1));
        padding: 10px 20px;
      }
      .calm {
        font-size: calc(20px * var(--af-fs, 1));
        color: var(--af-ink-3);
      }
    `];var Na=class extends V{get sources(){let i=Me(this.options.entities);return i.length?i:ht(this.hass,e=>/^(input_text|text)\..*(pinnwand|board|nachricht|message|notiz|note)/.test(e))}watched(){return this.sources}render(){let i=Number(this.options.expire_hours??0),e=this.sources.map(r=>this.hass?.states[r]).filter(r=>!!r&&!!r.state.trim()&&!["unknown","unavailable"].includes(r.state)).filter(r=>!i||Date.now()-new Date(r.last_changed).getTime()<i*36e5),t=this.options.size?`--size:${Number(this.options.size)}px`:"";return c`${$e(this.options,p("Pinnwand"))}
      ${e.length?e.map(r=>c`<div class="note" style=${t}>
              <div class="text">${r.state}</div>
              <div class="meta">${ce(this.hass,r.entity_id)} · ${ge(r.last_changed)}</div>
            </div>`):c`<div class="calm">${this.options.empty_text??p("Keine Nachrichten")}</div>`}`}};Na.styles=[F,L`
      :host {
        display: flex;
        flex-direction: column;
        gap: 14px;
      }
      .note {
        padding: 18px 22px;
        border-radius: var(--af-card-radius, 20px);
        background: var(--af-surface);
        border: 1px solid var(--af-line);
      }
      .text {
        font-size: var(--size, calc(30px * var(--af-fs, 1)));
        line-height: 1.25;
        overflow-wrap: anywhere;
      }
      .meta {
        margin-top: 8px;
        font-size: calc(16px * var(--af-fs, 1));
        color: var(--af-ink-3);
      }
      .calm {
        font-size: calc(20px * var(--af-fs, 1));
        color: var(--af-ink-3);
      }
    `];var _c=(a,i)=>{if(i.date)return Q(i.date.length===10?`${i.date}T00:00:00`:i.date);let e=B(a,i.entity);if(!e)return null;if(i.entity.startsWith("calendar."))return Q(e.attributes.start_time);let t=e.attributes;if(t.has_date&&t.year)return new Date(Number(t.year),Number(t.month)-1,Number(t.day),Number(t.hour??0),Number(t.minute??0));let r=e.state.length===10?`${e.state}T00:00:00`:e.state;return Q(r)},Zs=a=>a===0?p("heute"):a===1?p("morgen"):a<0?p("vor {n} Tagen",{n:-a}):a>=21?p("noch {n} Wochen",{n:Math.round(a/7)}):p("noch {n} Tage",{n:a}),Pa=class extends V{watched(){return(this.options.items??[]).map(i=>i.entity)}render(){let i=(this.options.items??[]).map(e=>{let t=_c(this.hass,e);return t?{...e,days:se(t),name:e.name||(e.entity?ce(this.hass,e.entity):"")}:null}).filter(e=>!!e&&(e.days>=0||!!this.options.show_past)).sort((e,t)=>e.days-t.days).slice(0,Number(this.options.max??5));if(!i.length)return c`${$e(this.options,p("Countdown"))}<div class="calm">${p("Nichts geplant")}</div>`;if(i.length===1){let e=i[0];return c`${$e(this.options,p("Countdown"))}
        <div class="one">
          ${e.days>1?c`<div class="n display num">${e.days}</div><div class="unit">${p("Tage bis")}</div>`:c`<div class="n display">${Zs(e.days)}</div>`}
          <div class="what">${e.icon?ne(e.icon):u} ${e.name}</div>
        </div>`}return c`${$e(this.options,p("Countdown"))}
      ${i.map(e=>c`<div class="row"><span class="what">${e.icon?ne(e.icon):u} ${e.name}</span><span class="when num">${Zs(e.days)}</span></div>`)}`}};Pa.styles=[F,L`
      :host {
        display: flex;
        flex-direction: column;
        gap: 10px;
        container-type: size;
      }
      .one {
        flex: 1;
        display: flex;
        flex-direction: column;
        justify-content: center;
      }
      .one .n {
        font-size: min(46cqh, 200px);
        line-height: 0.95;
      }
      .one .unit {
        font-size: calc(26px * var(--af-fs, 1));
        color: var(--af-ink-2);
        margin-top: 8px;
      }
      .one .what {
        font-size: calc(30px * var(--af-fs, 1));
        margin-top: 6px;
      }
      .row {
        display: flex;
        align-items: baseline;
        gap: 14px;
        padding: calc(10px * var(--af-dense, 1)) 0;
        border-bottom: 1px solid var(--af-line);
        font-size: calc(22px * var(--af-fs, 1));
      }
      .row:last-of-type {
        border-bottom: 0;
      }
      .row .what {
        flex: 1;
        min-width: 0;
      }
      .row .when {
        color: var(--af-accent);
      }
      .calm {
        font-size: calc(20px * var(--af-fs, 1));
        color: var(--af-ink-3);
      }
    `];var pt=(a,i)=>{let e=Object.fromEntries(Object.entries(a).map(([t,r])=>[t.toLowerCase(),r]));for(let t of i)if(e[t]!=null&&e[t]!=="")return e[t]},Sc=(a,i)=>{if(typeof a=="number")return new Date(i+a*6e4);let e=String(a??"").trim();if(/^\d{1,2}:\d{2}$/.test(e)){let[t,r]=e.split(":").map(Number),n=new Date(i);return n.setHours(t,r,0,0),n.getTime()<i-6*36e5&&n.setDate(n.getDate()+1),n}return/^\d+$/.test(e)?new Date(i+Number(e)*6e4):Q(e)},zc=["line","name","number","train","route","product"],Ec=["direction","destination","to","final_destination","headsign"],Ys=["departure","departure_time","time","planned","scheduled","when","minutes"],Cc=["delay","delay_minutes","delay_departure"],Xs=["platform","track","gleis"],Ac=(a,i,e=Date.now())=>{if(!a)return[];let t=a.attributes,r=i?t[i]:Object.values(t).find(s=>Array.isArray(s)&&s.some(o=>o&&typeof o=="object"));return(Array.isArray(r)?r:[{...t,departure:pt(t,Ys)??a.state}]).map(s=>{let o=Sc(pt(s,Ys),e);if(!o)return null;let l=Number(pt(s,Cc)??0)||0,d=pt(s,zc);return{line:String(typeof d=="object"&&d?d.name??"":d??""),destination:String(pt(s,Ec)??""),time:o,delay:l,platform:pt(s,Xs)!=null?String(pt(s,Xs)):void 0}}).filter(s=>!!s)},La=class extends V{connectedCallback(){super.connectedCallback(),this.ticker=window.setInterval(()=>this.requestUpdate(),3e4)}disconnectedCallback(){super.disconnectedCallback(),clearInterval(this.ticker)}get sources(){let i=Me(this.options.entities);return i.length?i:ht(this.hass,(e,t)=>Object.values(t.attributes).some(r=>Array.isArray(r)&&r.some(n=>n&&typeof n=="object"&&("departure"in n||"direction"in n))))}watched(){return this.sources}render(){let i=Date.now(),e=Me(this.options.lines).map(s=>s.toLowerCase()),t=Number(this.options.walk??0)*6e4,r=this.options.flap??!!this.ctx?.flap,n=this.sources.flatMap(s=>Ac(this.hass?.states[s],this.options.attribute,i)).filter(s=>s.time.getTime()+s.delay*6e4>=i+t).filter(s=>!e.length||e.includes(s.line.toLowerCase())).sort((s,o)=>s.time.getTime()+s.delay*6e4-(o.time.getTime()+o.delay*6e4)).slice(0,Number(this.options.max??6));return c`${$e(this.options,p("Abfahrten"))}
      ${n.length?n.map(s=>{let o=Math.round((s.time.getTime()+s.delay*6e4-i)/6e4);return r?c`<div class="row flap">
                <af-flap .text=${s.line.slice(0,3).padEnd(3)}></af-flap>
                <af-flap class="dest" .text=${s.destination.slice(0,14).padEnd(14)}></af-flap>
                <af-flap .text=${(o<=0?"0":o<100?String(o):"99").padStart(2)}></af-flap>
              </div>`:c`<div class="row">
              <span class="line">${s.line||ne("train")}</span>
              <span class="dest">${s.destination}${this.options.show_platform&&s.platform?c` <span class="plat">· ${p("Gleis {n}",{n:s.platform})}</span>`:u}</span>
              <span class="in num">${o<=0?p("jetzt"):o<60?p("{n} min",{n:o}):q(s.time)}${s.delay>0?c`<span class="late">+${s.delay}</span>`:u}</span>
            </div>`}):c`<div class="calm">${this.sources.length?p("Keine Abfahrten"):p("Keinen \xD6PNV-Sensor gefunden \u2013 unter Sensoren eintragen.")}</div>`}`}};La.styles=[F,L`
      :host {
        display: flex;
        flex-direction: column;
      }
      .row {
        display: flex;
        align-items: center;
        gap: 14px;
        padding: calc(10px * var(--af-dense, 1)) 0;
        border-bottom: 1px solid var(--af-line);
        font-size: calc(22px * var(--af-fs, 1));
      }
      .row:last-of-type {
        border-bottom: 0;
      }
      .line {
        min-width: 3.2em;
        text-align: center;
        padding: 3px 10px;
        border-radius: 8px;
        background: var(--af-accent);
        color: var(--af-on-accent, var(--af-bg, #000));
        font-weight: 600;
        font-size: 0.85em;
        /* Linie ist ein Name (S1, RE5) – ganz in der Textschrift, ohne Ziffern der Titelschrift */
        font-family: var(--af-sans-plain, var(--af-sans));
      }
      .dest {
        flex: 1;
        min-width: 0;
        white-space: nowrap;
        overflow: hidden;
        text-overflow: ellipsis;
      }
      .plat {
        color: var(--af-ink-3);
        font-size: 0.8em;
      }
      .in {
        min-width: 4.2em;
        text-align: right;
      }
      .late {
        color: var(--af-warn, #e06c5c);
        font-size: 0.8em;
        margin-left: 6px;
      }
      .calm {
        font-size: calc(20px * var(--af-fs, 1));
        color: var(--af-ink-3);
      }
      .row.flap {
        gap: 0.5em;
        font-size: calc(24px * var(--af-fs, 1));
        border-bottom: 0;
        padding: calc(4px * var(--af-dense, 1)) 0;
      }
      .row.flap .dest {
        flex: 1;
      }
    `];var pi=(a,i,e)=>{let t=2**e,r=a*Math.PI/180;return{x:(i+180)/360*t,y:(1-Math.log(Math.tan(r)+1/Math.cos(r))/Math.PI)/2*t}},Qs="https://server.arcgisonline.com/ArcGIS/rest/services/Canvas",Aa={light:{url:`${Qs}/World_Light_Gray_Base/MapServer/tile/{z}/{y}/{x}`,credit:"\xA9 Esri, HERE, OpenStreetMap"},dark:{url:`${Qs}/World_Dark_Gray_Base/MapServer/tile/{z}/{y}/{x}`,credit:"\xA9 Esri, HERE, OpenStreetMap"},osm:{url:"https://tile.openstreetmap.org/{z}/{x}/{y}.png",credit:"\xA9 OpenStreetMap"}},Br=(a,i)=>{let e=String(i.map_url??"");if(e.includes("{z}"))return{url:e,credit:""};let t=String(i.map??"auto");if(Aa[t])return Aa[t];if(t==="voyager")return Aa.osm;let r=a;for(;r&&!(r instanceof Element&&r.tagName==="AF-DISPLAY");)r=r.parentNode??r.host??null;return Aa[r?.getAttribute("mode")==="light"?"light":"dark"]},ci,di=class extends V{constructor(){super(...arguments);this.frame=0;this.frames=[];this.host="";this.loaded=1;this.lastLoad=0}connectedCallback(){super.connectedCallback(),this.load(),this.reload=window.setInterval(()=>{this.load()},10*6e4),this.resize=new ResizeObserver(()=>this.requestUpdate()),this.resize.observe(this)}disconnectedCallback(){super.disconnectedCallback(),clearInterval(this.reload),clearTimeout(this.anim),this.resize?.disconnect()}shouldUpdate(e){return!(e.size===1&&e.has("hass"))||!this.frames.length}get shown(){let e=Math.min(13,Math.max(1,Number(this.options.frames??6)));return this.frames.slice(-e)}async load(){if(!ci||Date.now()-ci.at>9*6e4)try{let t=await(await fetch("https://api.rainviewer.com/public/weather-maps.json")).json();ci={at:Date.now(),host:t.host,frames:t.radar?.past??[]}}catch{return}this.host=ci.host,this.frames=ci.frames,this.frame=this.shown.length-1,this.lastLoad=Date.now(),this.step()}step(){clearTimeout(this.anim);let e=this.shown.length;if(e<2||this.ctx?.still)return;let t=this.frame>=e-1;this.anim=window.setTimeout(()=>{this.loaded<e&&Date.now()-this.lastLoad>1500&&(this.loaded++,this.lastLoad=Date.now()),this.frame=t?e-Math.min(this.loaded,e):this.frame+1,this.step()},t?2500:Number(this.options.speed??500))}map(){return Br(this,this.options)}render(){let e=eo(this.hass,this.options);if(!e)return c`<div class="calm">${p("Kein Ort \u2013 Zuhause in HA eintragen oder Breite/L\xE4nge angeben.")}</div>`;let t=Math.min(7,Math.max(3,Number(this.options.zoom??7))),r=pi(e.lat,e.lon,t),n=[],s=(this.clientWidth||512)/512,o=(this.clientHeight||512)/512;for(let g=Math.floor(r.x-s);g<=Math.floor(r.x+s);g++)for(let v=Math.floor(r.y-o);v<=Math.floor(r.y+o);v++)n.push({x:g,y:v,dx:Math.round((g-r.x)*256),dy:Math.round((v-r.y)*256)});let l=g=>`left:calc(50% + ${g.dx}px);top:calc(50% + ${g.dy}px)`,d=this.map(),f=this.shown,h=f[this.frame],m=f.length-Math.min(this.loaded,f.length);return c`<div class="map">
        ${n.map(g=>c`<img alt="" src=${d.url.replace("{z}",String(t)).replace("{x}",String(g.x)).replace("{y}",String(g.y))} style=${l(g)} />`)}
      </div>
      ${f.slice(m).map((g,v)=>c`<div class="rain ${v+m===this.frame?"":"hidden"}">
          ${n.map(y=>c`<img alt="" src="${this.host}${g.path}/256/${t}/${y.x}/${y.y}/2/1_1.png" style=${l(y)} />`)}
        </div>`)}
      <div class="home"></div>
      ${this.options.label===!1?u:c`<div class="info">${this.options.label??p("Regenradar")}${h?c` · <span class="num">${q(new Date(h.time*1e3))}</span>`:u}</div>`}
      <div class="credit">${d.credit?`${d.credit} \xB7 `:""}RainViewer</div>`}};di.properties={...V.properties,frame:{state:!0}},di.styles=[F,L`
      :host {
        position: relative;
        overflow: hidden;
        border-radius: var(--af-card-radius, 20px);
        background: var(--af-surface);
      }
      .map {
        position: absolute;
        inset: 0;
      }
      .map img,
      .rain img {
        position: absolute;
        /* 1 px Überlappung: keine feinen Linien zwischen den Kacheln */
        width: 257px;
        height: 257px;
        user-select: none;
        pointer-events: none;
      }
      .rain {
        /* Deckkraft auf der Ebene, nicht je Kachel – sonst wären die Überlappungen dunkler */
        opacity: 0.8;
        position: absolute;
        inset: 0;
      }
      .rain.hidden {
        visibility: hidden;
      }
      .home {
        position: absolute;
        left: 50%;
        top: 50%;
        width: 12px;
        height: 12px;
        margin: -6px 0 0 -6px;
        border-radius: 50%;
        background: var(--af-accent);
        box-shadow: 0 0 0 4px rgba(0, 0, 0, 0.25);
      }
      .info {
        position: absolute;
        left: 14px;
        top: 12px;
        padding: 4px 10px;
        border-radius: 999px;
        background: var(--af-chip);
        font-size: calc(16px * var(--af-fs, 1));
      }
      .credit {
        position: absolute;
        right: 10px;
        bottom: 6px;
        font-size: 10px;
        color: var(--af-ink-3);
      }
      .calm {
        padding: 20px;
        color: var(--af-ink-3);
      }
    `];var Js=(a,i,e)=>{let t=Math.PI/180,r=Date.UTC(a.getFullYear(),a.getMonth(),a.getDate()),s=Math.round((r-Date.UTC(2e3,0,1,12))/864e5)-e/360,o=(357.5291+.98560028*s)%360,l=1.9148*Math.sin(o*t)+.02*Math.sin(2*o*t)+3e-4*Math.sin(3*o*t),d=(o+l+180+102.9372)%360,f=2451545+s+.0053*Math.sin(o*t)-.0069*Math.sin(2*d*t),h=Math.asin(Math.sin(d*t)*Math.sin(23.4397*t)),m=(Math.sin(-.833*t)-Math.sin(i*t)*Math.sin(h))/(Math.cos(i*t)*Math.cos(h));if(m<-1||m>1)return null;let g=Math.acos(m)/t/360,v=y=>new Date((y-24405875e-1)*864e5);return{rise:v(f-g),set:v(f+g)}},Dc=["Neumond","Zunehmende Sichel","Erstes Viertel","Zunehmender Mond","Vollmond","Abnehmender Mond","Letztes Viertel","Abnehmende Sichel"],Nc=a=>{let i=29.530588853,e=Date.UTC(2e3,0,6,18,14)/864e5,r=((a.getTime()/864e5-e)%i+i)%i/i,n=(1-Math.cos(2*Math.PI*r))/2,s=Dc[Math.round(r*8)%8],o=(.5-r+1)%1*i;return{phase:r,lit:n,name:s,next_full:new Date(a.getTime()+o*864e5)}},Pc=a=>{let i=a<.5,e=Math.cos(2*Math.PI*a),t=(Math.abs(e)*20).toFixed(2),r=i===e>0?0:1;return`M24 4 A20 20 0 0 ${i?1:0} 24 44 A${t} 20 0 0 ${r} 24 4 Z`},Ha=class extends V{connectedCallback(){super.connectedCallback(),this.timer=window.setInterval(()=>this.requestUpdate(),36e5)}disconnectedCallback(){super.disconnectedCallback(),clearInterval(this.timer)}shouldUpdate(i){return!(i.size===1&&i.has("hass"))}moonSvg(i,e){return c`<svg class="moon" viewBox="0 0 48 48" style=${e?"transform:scaleX(-1)":""}>
      <circle cx="24" cy="24" r="20" class="dark" />
      <path d=${Pc(i)} fill="var(--af-accent)" opacity="0.9" />
    </svg>`}render(){let i=Me(this.options.show),e=h=>!i.length||i.includes(h),t=eo(this.hass,this.options),r=new Date,n=t?Js(r,t.lat,t.lon):null,s=t?Js(new Date(r.getTime()-864e5),t.lat,t.lon):null,o=h=>h?h.set.getTime()-h.rise.getTime():0,l=Math.round((o(n)-o(s))/6e4),d=o(n),f=Nc(r);return c`${$e(this.options,p("Sonne & Mond"))}
      <div class="grid">
        ${e("sun")&&n?c`<div class="big">
                ${ne("sun")}
                <div>
                  <div class="v display num">${q(n.rise)} – ${q(n.set)}</div>
                  <div class="s num">
                    ${p("{h} h {m} min Tageslicht",{h:Math.floor(d/36e5),m:Math.round(d%36e5/6e4)})}
                    · ${l===0?p("wie gestern"):p("{n} min zu gestern",{n:`${l>0?"+":"\u2212"}${Math.abs(l)}`})}
                  </div>
                </div>
              </div>`:u}
        ${e("moon")?c`<div class="big">
              ${this.moonSvg(f.phase,(t?.lat??1)<0)}
              <div>
                <div class="v display">${p(f.name)}</div>
                <div class="s num">
                  ${p("{n} % beleuchtet",{n:Math.round(f.lit*100)})} · ${p("Vollmond {when}",{when:f.next_full.toLocaleDateString(ee(),{weekday:"short",day:"numeric",month:"short"})})}
                </div>
              </div>
            </div>`:u}
      </div>`}};Ha.styles=[F,L`
      :host {
        display: flex;
        flex-direction: column;
        gap: calc(14px * var(--af-dense, 1));
        container-type: inline-size;
      }
      .grid {
        display: grid;
        grid-template-columns: repeat(auto-fit, minmax(min(220px, 100%), 1fr));
        gap: calc(18px * var(--af-dense, 1)) 28px;
      }
      .big {
        display: flex;
        align-items: center;
        gap: 16px;
      }
      .big .ic {
        font-size: calc(46px * var(--af-fs, 1));
        color: var(--af-accent);
      }
      /* passt sich der Breite an – auch bei großer Schrift läuft nichts über */
      .v {
        font-size: min(calc(40px * var(--af-fs, 1)), 3.6cqw);
        line-height: 1.05;
      }
      .s {
        font-size: min(calc(17px * var(--af-fs, 1)), 2.5cqw);
        color: var(--af-ink-3);
        margin-top: 4px;
      }
      .moon .dark {
        fill: color-mix(in srgb, var(--af-ink) 13%, transparent);
      }
      .moon {
        width: calc(46px * var(--af-fs, 1));
        height: calc(46px * var(--af-fs, 1));
        flex: none;
      }
    `];var Lc=(a,i,e=3)=>{if(!Number.isFinite(i))return-1;let t={pollen:e===5?[.5,2,3.5]:[.25,1.25,2.25],aqi:[50,100,150],pm25:[10,25,50],pm10:[20,50,100],ozone:[60,120,180],no2:[40,100,200]},[r,n,s]=t[a];return i<r?0:i<n?1:i<s?2:3},Fr=(a,i)=>{let e=String(i?.attributes.device_class??"");return/pollen|pollenflug/i.test(a)?"pollen":e==="aqi"||/_aqi|luftqualitat|air_quality_index/.test(a)?"aqi":e==="pm25"||/pm2_?5/.test(a)?"pm25":e==="pm10"||/pm10/.test(a)?"pm10":e==="ozone"||/ozon/.test(a)?"ozone":e==="nitrogen_dioxide"||/no2|stickstoffdioxid/.test(a)?"no2":null},Hc=a=>a.charAt(0).toUpperCase()+a.slice(1),Ic=a=>{if(a.length<2)return a;let i=a[0];for(let r of a)for(;i&&!r.startsWith(i);)i=i.slice(0,-1);let e=i.search(/[\s,·:–-]+[^\s,·:–-]*$/),t=/[\s,·:–-]$/.test(i)?i.length:e;return t<=0?a:a.map(r=>r.slice(t).replace(/^[\s,·:–-]+/,"")||r)},Rc=["keine","gering","mittel","hoch"],Oc=["gut","m\xE4\xDFig","schlecht","sehr schlecht"],Ia=class extends V{get items(){let e=(this.options.entities??[]).map(t=>typeof t=="string"?{entity:t}:t).filter(t=>!!t?.entity).map(t=>({...t,kind:t.kind??Fr(t.entity,this.hass?.states[t.entity])??"aqi"}));return e.length?e:ht(this.hass,(t,r)=>t.startsWith("sensor.")&&!!Fr(t,r)&&Number.isFinite(parseFloat(r.state))).map(t=>({entity:t,kind:Fr(t,this.hass?.states[t])}))}watched(){return this.items.map(i=>i.entity)}render(){let i=this.items.map(t=>{let r=parseFloat(this.hass?.states[t.entity]?.state??"");return{...t,level:Lc(t.kind,r,Number(t.scale??3))}}).filter(t=>t.level>=0&&(!this.options.only_elevated||t.level>=1)).sort((t,r)=>r.level-t.level).slice(0,Number(this.options.max??8)),e=Ic(i.map(t=>ce(this.hass,t.entity)));return c`${$e(this.options,p("Pollen & Luft"))}
      ${i.length?i.map((t,r)=>c`<div class="row">
              <span class="dot l${t.level}"></span>
              <span class="name">${t.name||Hc(e[r].replace(/^(Pollenflug|Pollen)\s*/i,""))}</span>
              <span class="lvl">${p((t.kind==="pollen"?Rc:Oc)[t.level])}</span>
            </div>`):c`<div class="calm">${this.items.length?p("Alles im gr\xFCnen Bereich"):p("Keine Pollen- oder Luftsensoren gefunden.")}</div>`}`}};Ia.styles=[F,L`
      :host {
        display: flex;
        flex-direction: column;
      }
      .row {
        display: flex;
        align-items: center;
        gap: 14px;
        padding: calc(9px * var(--af-dense, 1)) 0;
        border-bottom: 1px solid var(--af-line);
        font-size: calc(21px * var(--af-fs, 1));
      }
      .row:last-of-type {
        border-bottom: 0;
      }
      .dot {
        width: 14px;
        height: 14px;
        border-radius: 50%;
        flex: none;
      }
      .l0 {
        background: var(--af-good, #6fbf73);
      }
      .l1 {
        background: #d8c24a;
      }
      .l2 {
        background: #e39a3c;
      }
      .l3 {
        background: var(--af-warn, #e06c5c);
      }
      .name {
        flex: 1;
        min-width: 0;
      }
      .lvl {
        color: var(--af-ink-2);
        font-size: 0.85em;
      }
      .calm {
        font-size: calc(20px * var(--af-fs, 1));
        color: var(--af-ink-3);
      }
    `];O("af-timer",Da);O("af-board",Na);O("af-countdown",Pa);O("af-departures",La);O("af-radar",di);O("af-sky",Ha);O("af-air",Ia);var Wr=a=>{let i=Number(a?.attributes.latitude),e=Number(a?.attributes.longitude);return a&&Number.isFinite(i)&&Number.isFinite(e)&&(i||e)?{lat:i,lon:e}:null},Fc=(a,i,e,t=60,r=15)=>{for(let n=r;n>=2;n--){let s=a.map(g=>pi(g.lat,g.lon,n)),o=s.map(g=>g.x),l=s.map(g=>g.y),[d,f,h,m]=[Math.min(...o),Math.max(...o),Math.min(...l),Math.max(...l)];if((f-d)*256<=i-2*t&&(m-h)*256<=e-2*t)return{z:n,x:(d+f)/2,y:(h+m)/2}}return{z:2,...pi(a[0].lat,a[0].lon,2)}},Bc=(a,i)=>156543.03*Math.cos(a*Math.PI/180)/2**i,hi=class extends Y{constructor(){super(...arguments);this.paths={};this.loadedRoutes=""}connectedCallback(){super.connectedCallback(),this.resize=new ResizeObserver(()=>this.requestUpdate()),this.resize.observe(this)}disconnectedCallback(){super.disconnectedCallback(),this.resize?.disconnect(),clearInterval(this.routeTimer),this.loadedRoutes=""}updated(e){super.updated(e);let t=Me(this.options.routes);this.hass&&t.join()!==this.loadedRoutes&&(this.loadedRoutes=t.join(),clearInterval(this.routeTimer),this.loadRoutes(t),t.length&&(this.routeTimer=window.setInterval(()=>{this.loadRoutes(t)},30*6e4)))}async loadRoutes(e){let t={};for(let r of e)try{let n=await this.hass.callWS({type:"ambiframe/route",entity:r});n?.path?.length&&(t[r]=n.path)}catch{}this.paths=t}ids(){let e=Me(this.options.entities),t=new Set(Me(this.options.exclude));return(e.length?e:ht(this.hass,(n,s)=>n.startsWith("person.")&&!!Wr(s))).filter(n=>!t.has(n)&&!(this.options.away_only&&this.hass?.states[n]?.state==="home"))}watched(){return[...this.ids(),"zone.home",...Me(this.options.routes)]}avatar(e,t){let r=t.attributes.entity_picture,n=e.startsWith("person.")?void 0:t.attributes.icon??"mdi:car";return c`<div class="avatar" style=${r?`background-image:url('${r}')`:""}>${r?"":n?U(n):ce(this.hass,e).slice(0,1)}</div>`}where(e){return e.state==="home"?p("Zuhause"):e.state==="not_home"?p("unterwegs"):e.state}render(){let e=this.clientWidth,t=this.clientHeight,r=B(this.hass,"zone.home"),n=Wr(r),s=this.ids().map(k=>({id:k,s:B(this.hass,k)})).map(k=>({...k,at:Wr(k.s)})).filter(k=>!!k.at),o=Object.values(this.paths),l=[...s.map(k=>k.at),...this.options.zone!==!1&&n?[n]:[],...o.flat().map(([k,C])=>({lat:k,lon:C}))];if(!e||!t)return u;if(!l.length)return c`<div class="calm" style="padding:20px">${p("Keine Standorte \u2013 Personen oder Ger\xE4te mit GPS w\xE4hlen.")}</div>`;let d=Fc(l,e,t,70,Math.min(18,Number(this.options.max_zoom??15))),f=(k,C)=>{let T=pi(k,C,d.z);return{x:e/2+(T.x-d.x)*256,y:t/2+(T.y-d.y)*256}},h=[];for(let k=Math.floor(d.x-e/512)-1;k<=Math.floor(d.x+e/512)+1;k++)for(let C=Math.floor(d.y-t/512)-1;C<=Math.floor(d.y+t/512)+1;C++)h.push({x:k,y:C,left:Math.round(e/2+(k-d.x)*256),top:Math.round(t/2+(C-d.y)*256)});let m=Br(this,this.options),g=2**d.z,v=[];for(let k of s){let C=f(k.at.lat,k.at.lon),T=v.find(z=>Math.hypot(z.x-C.x,z.y-C.y)<40);T?T.members.push(k):v.push({...C,members:[k]})}let y=this.options.zone!==!1&&n?{...f(n.lat,n.lon),r:Math.max(8,Number(r?.attributes.radius??100)/Bc(n.lat,d.z))}:null;return c`<div class="map">
        ${h.map(k=>c`<img alt="" src=${m.url.replace("{z}",String(d.z)).replace("{x}",String((k.x%g+g)%g)).replace("{y}",String(k.y))} style="left:${k.left}px;top:${k.top}px" />`)}
      </div>
      ${y?c`<div class="zone" style="left:${y.x}px;top:${y.y}px;width:${2*y.r}px;height:${2*y.r}px"></div>`:u}
      ${o.length?te`<svg class="chart-reveal">${o.map(k=>{let C=k.map(([x,_])=>f(x,_)),T=C.map(x=>`${Math.round(x.x)},${Math.round(x.y)}`).join(" "),z=C[C.length-1];return te`<polyline class="casing" points=${T}></polyline><polyline class="route" points=${T}></polyline><circle class="goal" cx=${z.x} cy=${z.y} r="9"></circle>`})}</svg>`:u}
      ${v.map(k=>{let C=k.members[0].s,T=k.members.map(z=>z.s.last_changed).sort().at(-1);return c`<div class="pin" style="left:${k.x}px;top:${k.y}px">
          <div class="stack">${k.members.map(z=>this.avatar(z.id,z.s))}</div>
          ${this.options.tags==="none"?u:c`<div class="tag">
                ${k.members.map(z=>ce(this.hass,z.id)).join(", ")}${this.options.tags==="name"?u:c`<small>${this.where(C)} · ${ge(T)}</small>`}
              </div>`}
        </div>`})}
      ${this.options.label===!1?u:c`<div class="info">${this.options.label??p("Karte")}</div>`}
      <div class="credit">${m.credit}</div>`}};hi.properties={...Y.properties,paths:{state:!0}},hi.styles=[F,L`
      :host {
        position: relative;
        overflow: hidden;
        border-radius: var(--af-card-radius, 20px);
        background: var(--af-surface);
      }
      .map {
        position: absolute;
        inset: 0;
      }
      .map img {
        position: absolute;
        width: 257px;
        height: 257px;
        user-select: none;
        pointer-events: none;
      }
      .zone {
        position: absolute;
        border-radius: 50%;
        background: var(--af-accent-soft);
        border: 2px solid var(--af-accent);
        transform: translate(-50%, -50%);
      }
      .pin {
        position: absolute;
        display: flex;
        flex-direction: column;
        align-items: center;
        transform: translate(-50%, -24px);
      }
      .avatar {
        width: 48px;
        height: 48px;
        border-radius: 50%;
        background: var(--af-accent) center / cover no-repeat;
        color: var(--af-on-accent, #fff);
        display: grid;
        place-items: center;
        font-size: 22px;
        font-weight: 700;
        border: 3px solid var(--af-bg);
        box-shadow: 0 4px 14px rgba(0, 0, 0, 0.35);
      }
      .avatar .ic {
        font-size: 28px;
        stroke-width: 2.2;
      }
      .stack {
        display: flex;
      }
      /* Stapel: Avatare überlappen wie in einer Gruppe */
      .stack .avatar + .avatar {
        margin-left: -18px;
      }
      .tag {
        margin-top: 6px;
        padding: 3px 10px;
        border-radius: 999px;
        background: var(--af-chip);
        font-size: calc(15px * var(--af-fs, 1));
        white-space: nowrap;
        line-height: 1.3;
        text-align: center;
      }
      .tag small {
        display: block;
        color: var(--af-ink-2);
        font-size: 0.85em;
      }
      .info {
        position: absolute;
        left: 14px;
        top: 12px;
        padding: 4px 10px;
        border-radius: 999px;
        background: var(--af-chip);
        font-size: calc(16px * var(--af-fs, 1));
      }
      .credit {
        position: absolute;
        right: 8px;
        bottom: 6px;
        font-size: 10px;
        color: var(--af-ink-3);
      }
      svg {
        position: absolute;
        inset: 0;
        width: 100%;
        height: 100%;
        pointer-events: none;
      }
      .route {
        fill: none;
        stroke: var(--af-accent);
        stroke-width: 5;
        stroke-linecap: round;
        stroke-linejoin: round;
      }
      .casing {
        fill: none;
        stroke: var(--af-bg);
        stroke-width: 9;
        stroke-linecap: round;
        stroke-linejoin: round;
        opacity: 0.8;
      }
      .goal {
        fill: var(--af-accent);
        stroke: var(--af-bg);
        stroke-width: 3;
      }
    `];var Wc=4e3,fi=class extends V{constructor(){super(...arguments);this.items=[];this.pending={}}entity(){return this.options.entity??ht(this.hass,e=>e.startsWith("todo."))[0]}watched(){return[this.entity()]}updated(e){super.updated(e);let t=this.entity();this.hass&&t&&t!==this.subscribedTo&&this.subscribe(t)}disconnectedCallback(){super.disconnectedCallback(),this.unsub?.then(e=>e()).catch(()=>{}),this.unsub=void 0,this.subscribedTo=void 0;for(let e of Object.values(this.pending))clearTimeout(e);this.pending={}}subscribe(e){this.unsub?.then(t=>t()).catch(()=>{}),this.subscribedTo=e,this.unsub=this.hass.connection.subscribeMessage(t=>this.items=t.items??[],{type:"todo/item/subscribe",entity_id:e}),this.unsub.catch(()=>this.subscribedTo=void 0)}tap(e,t){if(this.options.check===!1)return;e.stopPropagation();let{[t.uid]:r,...n}=this.pending;if(r){clearTimeout(r),this.pending=n;return}let s=this.subscribedTo;this.pending={...this.pending,[t.uid]:window.setTimeout(()=>{let{[t.uid]:o,...l}=this.pending;this.pending=l,this.hass?.callService("todo","update_item",{entity_id:s,item:t.uid,status:"completed"})},Wc)}}render(){let e=this.entity();if(!e)return c`${$e(this.options,p("To-do"))}<div class="calm">${p("Keine To-do-Liste \u2013 in HA z. B. \u201ELokale To-do-Liste\u201C hinzuf\xFCgen.")}</div>`;let t=this.items.filter(l=>l.status==="needs_action"),r=this.options.show_completed?[...t,...this.items.filter(l=>l.status==="completed")]:t,n=Number(this.options.max??8),s=this.options.check!==!1,o=Number(this.options.size);return c`${$e(this.options,ce(this.hass,e))}
      ${r.length?c`<ul style=${o?`--size:${o}px`:""}>
              ${r.slice(0,n).map(l=>c`<li
                    class="${s&&l.status!=="completed"?"tap":""} ${l.status==="completed"?"done":""} ${this.pending[l.uid]?"pending":""}"
                    @click=${d=>l.status!=="completed"&&this.tap(d,l)}
                  >
                    <div class="box">${l.status==="completed"||this.pending[l.uid]?ne("check"):u}</div>
                    <span>${l.summary}</span>
                    ${this.pending[l.uid]?c`<em class="undo">${p("Zur\xFCcknehmen")}</em>`:u}
                  </li>`)}
            </ul>
            ${r.length>n?c`<div class="more">${p("+ {n} weitere",{n:r.length-n})}</div>`:u}`:c`<div class="calm">${this.options.empty_text??p("Alles erledigt")}</div>`}`}};fi.properties={...V.properties,items:{state:!0},pending:{state:!0}},fi.styles=[F,L`
      ul {
        list-style: none;
        margin: 12px 0 0;
        padding: 0;
      }
      li {
        display: flex;
        align-items: center;
        gap: 14px;
        padding: calc(10px * var(--af-dense, 1) + 2px) 0;
        border-top: 1px solid var(--af-line);
        font-size: var(--size, calc(26px * var(--af-fs, 1)));
        line-height: 1.2;
      }
      li.tap {
        cursor: pointer;
      }
      .box {
        flex: none;
        width: 0.9em;
        height: 0.9em;
        border-radius: 0.22em;
        border: 2px solid var(--af-ink-3);
        display: grid;
        place-items: center;
        color: var(--af-on-accent, #fff);
        font-size: 0.8em;
      }
      li.done .box,
      li.pending .box {
        background: var(--af-accent);
        border-color: var(--af-accent);
      }
      li.done span,
      li.pending span {
        color: var(--af-ink-3);
        text-decoration: line-through;
      }
      .undo {
        margin-left: auto;
        font-size: 0.6em;
        font-style: normal;
        color: var(--af-accent);
      }
      .more {
        margin-top: 10px;
        font-size: calc(16px * var(--af-fs, 1));
        color: var(--af-ink-3);
      }
    `];var qc=(a,i,e=new Date)=>{let t=/^(\d{1,2}):(\d{2})$/.exec(a.trim());if(!t)return null;let r=new Date(e);return r.setHours(Number(t[1]),Number(t[2]),0,0),new Date(r.getTime()-i*6e4)},Ra=class extends Y{routes(){return(this.options.routes??[]).filter(i=>i.entity)}watched(){return this.routes().map(i=>i.entity)}render(){let i=this.routes();if(!i.length)return c`${$e(this.options,p("Pendelzeit"))}<div class="calm">${p("Reisezeit-Sensor w\xE4hlen (z. B. Waze Travel Time).")}</div>`;let e=new Date;return c`${$e(this.options,p("Pendelzeit"))}
      ${i.map(t=>{let r=B(this.hass,t.entity),n=Number(r?.state),s=t.name??ce(this.hass,t.entity);if(!r||!Number.isFinite(n))return c`<div class="route"><div class="name">${s}</div><div class="sub">${p("nicht verf\xFCgbar")}</div></div>`;let o=t.usual?Math.round(n-Number(t.usual)):0,l=t.arrive?qc(t.arrive,n,e):null,d=l?Math.round((l.getTime()-e.getTime())/6e4):null,f=Number(r.attributes.distance),h=r.attributes.route?.trim();return c`<div class="route">
          <div>
            <div class="name">${s}</div>
            <div class="sub">
              ${l&&d!==null?c`<span class=${d<5?"late":d<15?"":"ok"}
                    >${d<0?p("{n} min zu sp\xE4t losgefahren",{n:-d}):p("losfahren bis {time}",{time:q(l)})}</span
                  >`:u}${h?c`${l?" \xB7 ":""}${p("\xFCber {route}",{route:h})}`:u}${Number.isFinite(f)&&f>0?` \xB7 ${Math.round(f)} km`:""}
            </div>
          </div>
          <div class="min display num ${o>=5?"late":""}">${Math.round(n)}<small>min</small>${o>=5?c`<div class="sub late">+${o} min</div>`:u}</div>
        </div>`})}`}};Ra.styles=[F,L`
      .route {
        display: grid;
        grid-template-columns: 1fr auto;
        align-items: end;
        gap: 4px 16px;
        padding: calc(12px * var(--af-dense, 1) + 4px) 0;
        border-top: 1px solid var(--af-line);
      }
      .route:first-of-type {
        border-top: 0;
      }
      .name {
        font-size: calc(22px * var(--af-fs, 1));
      }
      .min {
        font-size: calc(54px * var(--af-fs, 1));
        line-height: 1;
        text-align: right;
        white-space: nowrap;
      }
      .min small {
        font-size: 0.4em;
        color: var(--af-ink-2);
        margin-left: 4px;
      }
      .sub {
        font-size: calc(16px * var(--af-fs, 1));
        color: var(--af-ink-2);
      }
      .late {
        color: var(--af-alert);
      }
      .ok {
        color: var(--af-good);
      }
    `];var ft=class extends Y{constructor(){super(...arguments);this.entries=[]}connectedCallback(){super.connectedCallback(),this.poll=window.setInterval(()=>{this.load()},5*6e4),this.load()}disconnectedCallback(){super.disconnectedCallback(),clearInterval(this.poll),clearTimeout(this.refresh)}watched(){return(this.ctx?.config?.events??[]).filter(e=>(e.kind==="alarm"||e.kind==="live")&&e.camera).flatMap(e=>[e.entity,...e.entities??[]])}updated(e){super.updated(e);let t=e.get("hass");t&&this.watched().some(r=>r&&t.states[r]!==this.hass?.states[r])&&(clearTimeout(this.refresh),this.refresh=window.setTimeout(()=>{this.load()},4e3))}async load(){if(this.hass)try{this.entries=await this.hass.callWS({type:"ambiframe/doorlog"})}catch{}}render(){let e=this.entries.slice(0,Number(this.options.max??4));return c`${$e(this.options,p("Wer war an der T\xFCr?"))}
      ${e.length?c`<ul>
            ${e.map(t=>c`<li>
                <img alt="" src=${t.url} loading="lazy" />
                <div>
                  <div class="t">${t.title}</div>
                  <div class="s num">${[t.where,q(new Date(t.at)),ge(t.at)].filter(Boolean).join(" \xB7 ")}</div>
                </div>
              </li>`)}
          </ul>`:c`<div class="calm">${p("Noch niemand \u2013 Klingel und Bewegung an Kameras erscheinen hier mit Bild.")}</div>`}`}};ft.properties={...Y.properties,entries:{state:!0}},ft.styles=[F,L`
      ul {
        list-style: none;
        margin: 12px 0 0;
        padding: 0;
        display: grid;
        gap: 12px;
      }
      li {
        display: grid;
        grid-template-columns: auto minmax(0, 1fr);
        gap: 12px;
        align-items: center;
      }
      img {
        width: calc(96px * var(--af-fs, 1));
        aspect-ratio: 4 / 3;
        object-fit: cover;
        border-radius: 8px;
        background: var(--af-surface);
      }
      .t {
        font-size: calc(19px * var(--af-fs, 1));
      }
      .s {
        font-size: calc(16px * var(--af-fs, 1));
        color: var(--af-ink-2);
      }
    `];var Oa=class extends ft{connectedCallback(){super.connectedCallback(),this.tick=window.setInterval(()=>this.requestUpdate(),1e4)}disconnectedCallback(){super.disconnectedCallback(),clearInterval(this.tick)}pictureOf(i){let e=(i.first??i.at)-6e4,t=this.entries.find(n=>(n.event===i.id||n.title===i.title)&&+new Date(n.at)>=e&&+new Date(n.at)<=i.at+12e4);if(t)return t.url;let r=this.ctx?.config?.events?.find(n=>n.id===i.id);return B(this.hass,r?.entity)?.attributes.entity_picture||void 0}render(){let i=Wi(fs(this.ctx?.displayId)).slice(0,Number(this.options.max??8)),e=l=>l.icon??(l.kind==="alarm"?"mdi:doorbell":l.kind==="live"?"mdi:cctv":"mdi:bell-outline"),t=l=>c`<div class="s num">${(l.count??1)>1?c`<span class="n">${l.count}×</span> · `:u}${[l.where,`${l.first?`${q(new Date(l.first))}\u2013`:""}${q(new Date(l.at))}`,ge(new Date(l.at))].filter(Boolean).join(" \xB7 ")}</div>`,r=l=>{let d=this.pictureOf(l);return d?c`<img alt="" src=${d} loading="lazy" />`:c`<div class="ph">${U(e(l))}</div>`};if(!i.length)return c`${$e(this.options,p("Mitteilungen"))}<div class="calm">${p("Keine Mitteilungen")}</div>`;let[n,...s]=i,o=this.options.photo!==!1?this.pictureOf(n):void 0;return c`${$e(this.options,p("Mitteilungen"))}
      ${o?c`<div class="hero"><img class="pic" alt="" src=${o} /><div><div class="t">${n.title}</div>${t(n)}</div></div>`:u}
      <ul>
        ${(o?s:i).map(l=>c`<li>${r(l)}<div><div class="t">${l.title}</div>${t(l)}</div></li>`)}
      </ul>`}};Oa.styles=[...ft.styles,L`
      .hero {
        display: grid;
        gap: 10px;
        margin-top: 12px;
      }
      .hero .pic {
        width: 100%;
        aspect-ratio: 16 / 9;
        max-height: 48cqh;
        border-radius: var(--af-radius, 14px);
        object-fit: cover;
        background: var(--af-surface);
      }
      .hero .t {
        font-size: calc(26px * var(--af-fs, 1));
        font-weight: 600;
      }
      .ph {
        width: calc(96px * var(--af-fs, 1));
        aspect-ratio: 4 / 3;
        border-radius: 8px;
        background: var(--af-surface);
        display: grid;
        place-items: center;
        color: var(--af-ink-2);
      }
      /* Zeichen sind 1em groß (auch HAs ha-icon, im Inline-Stil) – die Schriftgröße bestimmt sie */
      .ph {
        font-size: calc(32px * var(--af-fs, 1));
      }
      .n {
        color: var(--af-accent);
        font-weight: 600;
      }
      :host {
        container-type: size;
      }
    `];O("af-doorlog",ft);O("af-notifications",Oa);O("af-map",hi);O("af-todo",fi);O("af-commute",Ra);var Uc={y:"#ffc21a",o:"#ff8a1f",r:"#ff4d4d",p:"#ff4fd8",b:"#3fa9ff",c:"#3fe0f0",G:"#3ddc84",w:"#f2f2f2",g:"#8a8f98"},to={sun:["y..y..y.",".y.y.y..","..yyy...","yyyyyyy.","..yyy...",".y.y.y..","y..y..y.","........"],moon:["..yyy...",".yy.....","yy......","yy......","yy......",".yy.....","..yyy...","........"],cloud:["........","...ww...","..wwww..",".wwwwww.","wwwwwwww","wwwwwwww",".wwwwww.","........"],partly:["y.y.....",".yyy....","yyyww...",".ywwww..","y.wwwwww",".wwwwwww","..wwwww.","........"],rain:["...ww...","..wwww..",".wwwwww.","wwwwwwww",".wwwwww.","........",".b.b.b..","b.b.b..."],snow:["...ww...","..wwww..",".wwwwww.","wwwwwwww",".wwwwww.","........",".w..w..w","w..w..w."],bolt:["....yy..","...yy...","..yy....",".yyyyy..","...yy...","..yy....",".yy.....",".y......"],drop:["...b....","...b....","..bbb...",".bbbbb..",".bbbbb..",".bbbbb..","..bbb...","........"],thermo:["...rr...","...wr...","...wr...","...wr...","...rr...","..rrrr..","..rrrr..","...rr..."],home:["...o....","..ooo...",".ooooo..","ooooooo.",".w...w..",".w.o.w..",".w.o.w..",".wwwww.."],bell:["...y....","..yyy...",".yyyyy..",".yyyyy..",".yyyyy..","yyyyyyy.","........","...y...."],music:["..pppppp","..p....p","..p....p","..p....p","ppp..ppp","ppp..ppp","........","........"],bin:["..gggg..","gggggggg",".gGgGgg.",".gGgGgg.",".gGgGgg.",".gGgGgg.",".gggggg.","........"],car:["........","..cccc..",".c.cc.c.","cccccccc","cccccccc",".w....w.","........","........"],heart:[".rr.rr..","rrrrrrr.","rrrrrrr.","rrrrrrr.",".rrrrr..","..rrr...","...r....","........"],check:["........","......G.",".....GG.","G...GG..","GG.GG...",".GGG....","..G.....","........"],clock:["..www...",".w.y.w..","w..y..w.","w..yy.w.","w.....w.",".w...w..","..www...","........"],calendar:["r.r.r...","rrrrrrr.","wwwwwww.","w.w.w.w.","wwwwwww.","w.w.w.w.","wwwwwww.","........"],leaf:[".....GG.","...GGGG.","..GGGGG.",".GGGGGG.",".GGGGG..",".GGGG...","G.......","........"],battery:["..gg....",".gggg...",".gGGg...",".gGGg...",".gGGg...",".gGGg...",".gggg...","........"],euro:["..oooo..",".o....o.","oooo....",".o......","oooo....",".o....o.","..oooo..","........"]},jc={sunny:"sun","clear-night":"moon",partlycloudy:"partly",cloudy:"cloud",fog:"cloud",rainy:"rain",pouring:"rain","snowy-rainy":"snow",snowy:"snow",lightning:"bolt","lightning-rainy":"bolt",windy:"cloud"},Vc=(a,i,e=new Date)=>{if(i.type==="time")return{icon:i.icon??"clock",text:e.toLocaleTimeString(ee(),{hour:"2-digit",minute:"2-digit"})};if(i.type==="date")return{icon:i.icon??"calendar",text:e.toLocaleDateString(ee(),{weekday:"short",day:"numeric"}).replace(/[.,]/g,"").toUpperCase()};if(i.text)return{icon:i.icon??"check",text:i.text.toUpperCase()};let t=B(a,i.entity);if(!t||!Ge(t))return{icon:i.icon??"check",text:"--"};if(i.entity.startsWith("weather.")&&!i.attribute){let d=Number(t.attributes.temperature);return{icon:i.icon??jc[t.state]??"cloud",text:Number.isFinite(d)?`${Math.round(d)}\xB0`:"--"}}let r=String(i.attribute?t.attributes[i.attribute]:t.state).trim(),n=i.unit??(i.attribute?"":t.attributes.unit_of_measurement??""),s=Number(r),o=r!==""&&Number.isFinite(s)?R(s,i.decimals??(Math.abs(s)>=100||Number.isInteger(s)?0:1)):r,l=n==="\xB0C"||n==="\xB0F"?"\xB0":n==="%"?"%":n?` ${n}`:"";return{icon:i.icon??"check",text:`${o}${l}`.toUpperCase()}},ui=class extends V{constructor(){super(...arguments);this.idx=0}get items(){let e=this.options.items??[];if(e.length)return e;let t=Object.keys(this.hass?.states??{}).find(r=>r.startsWith("weather."));return[{type:"time"},...t?[{entity:t}]:[],{type:"date"}]}watched(){return this.items.map(e=>e.entity)}connectedCallback(){super.connectedCallback();let e=()=>{this.idx++,this.requestUpdate(),this.timer=window.setTimeout(e,Math.max(2,Number(this.options.interval??6))*1e3)};this.timer=window.setTimeout(e,Math.max(2,Number(this.options.interval??6))*1e3)}disconnectedCallback(){super.disconnectedCallback(),clearTimeout(this.timer)}icon(e){let t=to[e]??to.check;return te`<svg viewBox="0 0 8 8">${t.flatMap((r,n)=>[...r].map((s,o)=>s==="."?u:te`<rect x=${o+.08} y=${n+.08} width="0.84" height="0.84" rx="0.12" fill=${Uc[s]??"#fff"} />`))}</svg>`}render(){let e=this.items,t=this.idx%e.length,r=e[t],n=Vc(this.hass,r),s=`min(46cqh, calc((100cqw - 96cqh) / ${(Math.max(3,n.text.length)*.72).toFixed(2)}))`;return c`<div class="dev ${this.options.frame===!1?"":"frame"}" style="--pixel-font:${G("doto")};${r.color?`--c:${r.color}`:""}">
      ${me(t,c`<div class="slide">${this.icon(n.icon)}<div class="text num" style="font-size:${s}">${n.text}</div></div>`)}
      ${e.length>1?c`<div class="dots">${e.map((o,l)=>c`<i class=${l===t?"on":""}></i>`)}</div>`:u}
    </div>`}};ui.properties={...V.properties,idx:{state:!0}},ui.styles=[F,L`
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
    `];O("af-pixel",ui);var Pt=a=>(a+11)%12+1,Gc=["","EINS@5","ZWEI@5","DREI@6","VIER@6","F\xDCNF@4","SECHS@7","SIEBEN@8","ACHT@7","NEUN@9","ZEHN@9","ELF@4","ZW\xD6LF@8"],io=["","ONE@5","TWO@6","THREE@5","FOUR@6","FIVE@6","SIX@5","SEVEN@8","EIGHT@7","NINE@4","TEN@9","ELEVEN@7","TWELVE@8"],ao=["","EEN@4","TWEE@5","DRIE@5","VIER@6","VIJF@6","ZES@6","ZEVEN@7","ACHT@8","NEGEN@7","TIEN@8","ELF@8","TWAALF@9"],Kc=["","UNE@2","DEUX@0","TROIS@1","QUATRE@1","CINQ@3","SIX@3","SEPT@2","HUIT@3","NEUF@2","DIX@4","ONZE@5"],qr={de:{rows:["ESKISTAF\xDCNF","ZEHNZWANZIG","DREIVIERTEL","VORFUNKNACH","HALBAELF\xDCNF","EINSXAMZWEI","DREIPMJVIER","SECHSNLACHT","SIEBENZW\xD6LF","ZEHNEUNKUHR"],words:(a,i)=>{let e=r=>Gc[Pt(r)],t=e(a+1);return["ES","IST",...[[Pt(a)===1?"EIN@5":e(a),"UHR"],["F\xDCNF","NACH",e(a)],["ZEHN","NACH",e(a)],["VIERTEL","NACH",e(a)],["ZWANZIG","NACH",e(a)],["F\xDCNF","VOR","HALB",t],["HALB",t],["F\xDCNF","NACH","HALB",t],["ZWANZIG","VOR",t],["VIERTEL","VOR",t],["ZEHN","VOR",t],["F\xDCNF","VOR",t]][i/5]]}},en:{rows:["ITLISASAMPM","ACQUARTERDC","TWENTYFIVEX","HALFSTENFTO","PASTERUNINE","ONESIXTHREE","FOURFIVETWO","EIGHTELEVEN","SEVENTWELVE","TENSEOCLOCK"],words:(a,i)=>{let e=io[Pt(a)],t=io[Pt(a+1)];return["IT","IS",...[[e,"OCLOCK"],["FIVE","PAST",e],["TEN","PAST",e],["A@1","QUARTER","PAST",e],["TWENTY","PAST",e],["TWENTY","FIVE","PAST",e],["HALF","PAST",e],["TWENTY","FIVE","TO",t],["TWENTY","TO",t],["A@1","QUARTER","TO",t],["TEN","TO",t],["FIVE","TO",t]][i/5]]}},nl:{rows:["HETKISAVIJF","TIENATZVOOR","OVERMEKWART","HALFSPMOVER","VOORTHGEENS","TWEEAMCDRIE","VIERVIJFZES","ZEVENONEGEN","ACHTTIENELF","TWAALFPMUUR"],words:(a,i)=>{let e=ao[Pt(a)],t=ao[Pt(a+1)];return["HET","IS",...[[e,"UUR"],["VIJF","OVER",e],["TIEN","OVER",e],["KWART","OVER",e],["TIEN","VOOR","HALF",t],["VIJF","VOOR","HALF",t],["HALF",t],["VIJF","OVER","HALF",t],["TIEN","OVER","HALF",t],["KWART","VOOR",t],["TIEN","VOOR",t],["VIJF","VOOR",t]][i/5]]}},fr:{rows:["ILNESTODEUX","QUATRETROIS","NEUFUNESEPT","HUITSIXCINQ","MIDIXMINUIT","ONZERHEURES","MOINSOLEDIX","ETRQUARTPMD","VINGT-CINQU","ETSDEMIEPAM"],words:(a,i)=>{let e=(i>=35?a+1:a)%24,t=e===0||e===12;return["IL","EST",...e===0?["MINUIT@4"]:e===12?["MIDI@4"]:[Kc[e%12],e%12===1?"HEURE@5":"HEURES@5"],...[[],["CINQ@8"],["DIX@6"],["ET@7","QUART"],["VINGT@8"],["VINGT-CINQ@8"],["ET@9",t?"DEMI":"DEMIE"],["MOINS","VINGT-CINQ@8"],["MOINS","VINGT@8"],["MOINS","LE","QUART"],["MOINS","DIX@6"],["MOINS","CINQ@8"]][i/5]]}}},Zc=(a,i,e,t=0)=>{let r=qr[a],n=e-e%5,s=new Set,o=0,l=0;return r.words(i,n).forEach((d,f)=>{if(o<0)return;let[h,m]=d.split("@");for(let g=Math.max(o,Number(m??0));g<r.rows.length;g++){let v=r.rows[g].indexOf(h,g===o?l:0);if(!(v<0)){if(f>=t)for(let y=0;y<h.length;y++)s.add(`${g},${v+y}`);o=g,l=v+h.length;return}}o=-1}),o<0?null:s},Yc={black:"--face:#0c0c0c;--lit:#ffffff;--dim:rgba(255,255,255,0.08)",white:"--face:#f3f2ee;--lit:#141414;--dim:rgba(0,0,0,0.07)",brass:"--face:linear-gradient(135deg,#b8945c,#7a5d33);--lit:#fff8e6;--dim:rgba(40,25,5,0.18)",copper:"--face:linear-gradient(135deg,#b06a48,#6e3a22);--lit:#ffeee2;--dim:rgba(40,15,5,0.2)",accent:"--face:var(--af-accent);--lit:#ffffff;--dim:rgba(0,0,0,0.12)"},Fa=class extends Y{render(){let i=this.options,e=qr[i.language]?i.language:yt(),t=new Date,r=Zc(e,t.getHours(),t.getMinutes(),i.prefix===!1?2:0)??new Set,n=i.color,s=[Yc[i.face]??"",n?`--lit:${n}`:"",i.glow===!1?"":"--shine:0 0 0.45em color-mix(in srgb, var(--lit, var(--af-ink)) 55%, transparent)"].filter(Boolean).join(";"),o=t.getMinutes()%5;return c`<div class="face ${i.font==="display"?"display":""}" style=${s} role="img" aria-label=${t.toLocaleTimeString()}>
      ${qr[e].rows.map((l,d)=>[...l].map((f,h)=>c`<span class=${r.has(`${d},${h}`)?"on":""}>${f}</span>`))}
      ${i.dots===!1?u:[1,2,3,4].map(l=>c`<i class="dot d${l} ${l<=o?"on":""}"></i>`)}
    </div>`}};Fa.styles=[F,L`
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
    `];O("af-wordclock",Fa);var Xc={morning:"Heute",midday:"Heute Nachmittag",evening:"Heute Abend & morgen"},Ur,jr=new Set,ro,Qc=a=>{ro??=a.connection.subscribeMessage(i=>{Ur=i.summary,jr.forEach(e=>e())},{type:"ambiframe/summary/subscribe"}).catch(()=>{ro=void 0})},Ba=class extends V{constructor(){super(...arguments);this.onUpdate=()=>this.requestUpdate()}connectedCallback(){super.connectedCallback(),jr.add(this.onUpdate)}disconnectedCallback(){super.disconnectedCallback(),jr.delete(this.onUpdate)}shouldUpdate(){return!0}willUpdate(){this.hass&&Qc(this.hass)}render(){let e=this.options,t=Ur,r=e.label===!1?u:c`<div class="label">${e.label??(t?p(Xc[t.period]??"Heute"):p("\xDCberblick"))}</div>`,n=t?c`${t.headline?c`<div class="headline display">${t.headline}</div>`:u}
          <ul style=${e.size?`--size:${Number(e.size)}px`:""}>
            ${t.points.map((s,o)=>c`<li style="animation-delay:${.15+o*.12}s"><i></i><span>${s}</span></li>`)}
          </ul>
          <div class="meta">${ne("info")}<span>${p("KI-Zusammenfassung")} · ${q(new Date(t.generated_at))}</span></div>`:c`<div class="calm">${Ur===void 0?p("Wird geladen \u2026"):p("Noch keine Zusammenfassung \u2013 sie entsteht zu den eingestellten Zeiten.")}</div>`;return c`<div class="wrap ${e.style==="card"?"card":""}">${r}${n}</div>`}};Ba.styles=[F,L`
      .wrap {
        display: flex;
        flex-direction: column;
        height: 100%;
      }
      .headline {
        font-size: 52px;
        line-height: 1.06;
        margin-top: 14px;
        text-wrap: balance;
      }
      ul {
        list-style: none;
        margin: 26px 0 0;
        padding: 0;
        display: flex;
        flex-direction: column;
        gap: 14px;
      }
      li {
        display: flex;
        gap: 14px;
        align-items: baseline;
        font-size: var(--size, 22px);
        line-height: 1.35;
        color: var(--af-ink-2);
        animation: point-in 0.7s var(--af-ease, ease) backwards;
      }
      li i {
        width: 7px;
        height: 7px;
        border-radius: 50%;
        background: var(--af-accent);
        flex: none;
        transform: translateY(-3px);
      }
      @keyframes point-in {
        from {
          opacity: 0;
          transform: translateY(6px);
        }
      }
      .meta {
        margin-top: auto;
        padding-top: 18px;
        display: flex;
        align-items: center;
        gap: 8px;
        font-size: calc(16px * var(--af-fs, 1));
        color: var(--af-ink-3);
      }
      .meta .ic {
        font-size: calc(17px * var(--af-fs, 1));
        color: var(--af-accent);
      }
      .calm {
        color: var(--af-ink-3);
        font-size: calc(18px * var(--af-fs, 1));
        margin-top: 14px;
      }
    `];O("af-summary",Ba);var mi=class extends Y{constructor(){super(...arguments);this.events=[];this.onForecast=()=>this.requestUpdate()}get calendars(){let e=this.options.calendars??[];return e.length?e:Object.keys(this.hass?.states??{}).filter(t=>t.startsWith("calendar.")).slice(0,3)}get weather(){return this.options.weather??Object.keys(this.hass?.states??{}).find(e=>e.startsWith("weather."))}disconnectedCallback(){super.disconnectedCallback(),this.listening?.removeEventListener("change",this.onForecast),this.listening=void 0}shouldUpdate(e){return e.has("ctx")||e.has("options")||e.has("events")||super.shouldUpdate(e)}watched(){return[this.weather,...(this.options.bins??[]).map(e=>e.entity)]}willUpdate(){let e=this.ctx?.forecasts;e&&this.listening!==e&&(this.listening?.removeEventListener("change",this.onForecast),e.addEventListener("change",this.onForecast),this.listening=e),this.hass&&this.calendars.length&&zt(this.hass,this.calendars,2).then(t=>{t!==this.events&&(this.events=t)})}renderEvents(){let e=Date.now(),t=this.events.filter(n=>{let s=Q(n.start),o=Q(n.end);return!s||!o?!1:Ce(n)?se(s)<=0&&o.getTime()>e:se(s)===0}),r=this.events.find(n=>{let s=Q(n.start);return!!s&&se(s)===1});return c`<div class="col">
      <div class="ct">${ne("calendar")}${p("Termine heute")}</div>
      ${t.length?t.slice(0,5).map(n=>{let s=!Ce(n)&&(Q(n.end)?.getTime()??0)<e;return c`<div class="ev ${s?"past":""}">
              <span class="when num">${Ce(n)?p("ganztags"):q(Q(n.start))}</span><span class="what">${n.summary}</span>
            </div>`}):c`<div class="calm">${p("Heute keine Termine")}</div>`}
      ${r?c`<div class="note">${p("Morgen")}: ${Ce(r)?"":`${q(Q(r.start))} `}${r.summary}</div>`:u}
    </div>`}renderWeather(){let e=B(this.hass,this.weather);if(!e)return u;let t=this.ctx?.forecasts.get(this.weather,"daily")??[],r=this.ctx?.forecasts.get(this.weather,"hourly")??[],n=t.find(d=>se(new Date(d.datetime))===0)??t[0],s=n?.condition??e.state,o=r.find(d=>{let f=new Date(d.datetime);return se(f)===0&&f.getTime()>Date.now()-36e5&&(d.precipitation_probability??0)>=50}),l=n?.precipitation_probability;return c`<div class="col">
      <div class="ct">${ne("sun")}${p("Wetter heute")}</div>
      <div class="wx">
        ${ne(Ne(s))}
        <div>
          <div class="hi display num">${R(n?.temperature??e.attributes.temperature,0)}°</div>
          ${n?.templow!=null?c`<div class="lo num">${R(n.templow,0)}°</div>`:u}
        </div>
      </div>
      <div class="cond">${Xe(s)}</div>
      <div class="note">
        ${o?p("Regen ab etwa {time} Uhr",{time:q(new Date(o.datetime))}):l!=null&&l>=30?p("Regenrisiko {n} %",{n:R(l,0)}):p("Trocken")}
      </div>
    </div>`}renderWaste(){let e=Hr(this.hass,{bins:this.options.bins,days:2});return c`<div class="col">
      <div class="ct">${ne("bin")}${p("M\xFCll")}</div>
      ${e.length?e.flatMap(t=>t.bins.map(r=>c`<div class="bin ${t.days<=1?"soon":""}">
                ${Qe(r.name,r.color)}<span>${r.name}</span><span class="d">${Ir(t.days)}</span>
              </div>`)):c`<div class="calm">${p("Keine Abholung")}</div>`}
      ${e.some(t=>t.days===1)?c`<div class="note">${p("Heute Abend rausstellen")}</div>`:u}
    </div>`}render(){let e=new Date,t=e.getHours(),r=t<11?p("Guten Morgen"):t<18?p("Guten Tag"):p("Guten Abend");return c`${this.options.label===!1?u:c`<div class="head display">${this.options.label??r}</div>
            <div class="sub">${e.toLocaleDateString(ee(),{weekday:"long",day:"numeric",month:"long"})}</div>`}
      <div class="cols">${this.renderEvents()} ${this.renderWeather()} ${this.renderWaste()}</div>`}};mi.properties={...Y.properties,events:{state:!0}},mi.styles=[F,L`
      :host {
        display: flex;
        flex-direction: column;
      }
      .head {
        font-size: calc(46px * var(--af-fs, 1));
        line-height: 1.1;
      }
      .sub {
        font-size: calc(19px * var(--af-fs, 1));
        color: var(--af-ink-3);
        margin-top: 8px;
      }
      /* Spalten so hoch wie der längste Inhalt und gemeinsam mittig im freien Platz – statt leerer Kästen bis unten */
      .cols {
        flex: 1;
        min-height: 0;
        display: grid;
        grid-template-columns: 1.5fr 1fr 1fr;
        align-content: center;
        gap: 28px;
        margin-top: 34px;
      }
      /* Spalten in der Kartenform des Stils – deckend, damit Hintergrundmotive nicht durch die Schrift laufen */
      .col {
        min-width: 0;
        padding: 26px 28px;
        border-radius: var(--af-card-radius, 24px);
        background:
          var(--af-card-art, none),
          linear-gradient(var(--af-card-tint, var(--af-cover-tint, transparent)), var(--af-card-tint, var(--af-cover-tint, transparent))),
          var(--af-card, var(--af-surface));
        border: var(--af-card-border, 1px solid var(--af-line));
        border-top: var(--af-card-rule, var(--af-card-border, 1px solid var(--af-line)));
        box-shadow: var(--af-card-shadow, none);
        clip-path: var(--af-card-clip, none);
        backdrop-filter: var(--af-card-filter, none);
        -webkit-backdrop-filter: var(--af-card-filter, none);
        animation: col-in 0.9s var(--af-ease) backwards;
      }
      .col:nth-child(2) {
        animation-delay: 0.12s;
      }
      .col:nth-child(3) {
        animation-delay: 0.24s;
      }
      @keyframes col-in {
        from {
          opacity: 0;
          transform: translateY(10px);
        }
      }
      .ct {
        display: flex;
        align-items: center;
        gap: 10px;
        font-size: calc(16px * var(--af-fs, 1));
        letter-spacing: 0.14em;
        text-transform: uppercase;
        color: var(--af-accent);
        margin-bottom: 18px;
      }
      .ev {
        display: flex;
        gap: 16px;
        align-items: baseline;
        padding: calc(9px * var(--af-dense, 1)) 0;
        border-bottom: 1px solid var(--af-line);
      }
      .ev:last-of-type {
        border-bottom: 0;
      }
      .ev .when {
        /* Breit genug für „ganztags“ – Stile mit breiter Schrift (Terminal) setzen --af-time-col */
        width: var(--af-time-col, calc(78px * var(--af-fs, 1)));
        flex: none;
        white-space: nowrap;
        font-size: calc(19px * var(--af-fs, 1));
        color: var(--af-ink-2);
      }
      .ev .what {
        font-size: calc(22px * var(--af-fs, 1));
        line-height: 1.25;
        min-width: 0;
        overflow: hidden;
        text-overflow: ellipsis;
        white-space: nowrap;
      }
      .ev.past {
        opacity: 0.45;
      }
      .note {
        font-size: calc(17px * var(--af-fs, 1));
        color: var(--af-ink-3);
        margin-top: 14px;
        line-height: 1.4;
      }
      .calm {
        font-size: calc(21px * var(--af-fs, 1));
        color: var(--af-ink-2);
      }
      .wx {
        display: flex;
        align-items: center;
        gap: 18px;
      }
      .wx .ic {
        font-size: calc(64px * var(--af-fs, 1));
        color: var(--af-accent);
      }
      .wx .hi {
        font-size: calc(56px * var(--af-fs, 1));
        line-height: 1;
      }
      .wx .lo {
        font-size: calc(26px * var(--af-fs, 1));
        color: var(--af-ink-3);
      }
      .cond {
        font-size: calc(21px * var(--af-fs, 1));
        margin-top: 14px;
      }
      .bin {
        display: flex;
        align-items: center;
        gap: 12px;
        font-size: calc(22px * var(--af-fs, 1));
        padding: calc(6px * var(--af-dense, 1)) 0;
      }
      .bin .binic {
        width: 1.3em;
        height: 1.3em;
        flex: none;
      }
      .bin .d {
        color: var(--af-ink-3);
        margin-left: auto;
        font-size: calc(18px * var(--af-fs, 1));
      }
      .bin.soon .d {
        color: var(--af-accent);
      }
      @media (prefers-reduced-motion: reduce) {
        .col {
          animation: none;
        }
      }
    `];O("af-today",mi);var Jc=a=>{let i=Date.now()-18e5;return(a??[]).map(e=>({t:new Date(e.datetime),temp:Number(e.temperature),cond:e.condition,pp:e.precipitation_probability??0})).filter(e=>e.t.getTime()>i&&Number.isFinite(e.temp))},ed=a=>(a??[]).map(i=>({t:new Date(i.datetime),hi:Number(i.temperature),lo:Number(i.templow??i.temperature),cond:i.condition,pp:i.precipitation_probability??0})).filter(i=>se(i.t)>=0),Wa=class extends V{constructor(){super(...arguments);this.size={w:0,h:0};this.onForecast=()=>this.requestUpdate()}watched(){return[this.options.entity]}connectedCallback(){super.connectedCallback(),this.resize=new ResizeObserver(()=>{let e=this.offsetWidth,t=this.offsetHeight;(e!==this.size.w||t!==this.size.h)&&(this.size={w:e,h:t},this.options.variant==="hourly"&&this.requestUpdate())}),this.resize.observe(this),this.listen()}disconnectedCallback(){super.disconnectedCallback(),this.resize?.disconnect(),this.listeningTo?.forecasts.removeEventListener("change",this.onForecast),this.listeningTo=void 0}updated(e){e.has("ctx")&&this.listen()}listen(){this.listeningTo!==this.ctx&&(this.listeningTo?.forecasts.removeEventListener("change",this.onForecast),this.ctx?.forecasts.addEventListener("change",this.onForecast),this.listeningTo=this.ctx)}shouldUpdate(e){return e.has("ctx")||e.has("options")||super.shouldUpdate(e)}hours(){return Jc(this.ctx?.forecasts.get(this.options.entity,"hourly"))}days(){return ed(this.ctx?.forecasts.get(this.options.entity,"daily"))}render(){let e=B(this.hass,this.options.entity);if(!e)return c`<div class="faint">${p("Wetter-Entit\xE4t fehlt")}</div>`;let t=e.attributes;switch(this.options.variant??"now"){case"line":return c`<div class="line">${ne(Ne(e.state))}<span class="num">${R(t.temperature,0)}°</span><span>${Xe(e.state)}</span></div>`;case"card":return this.renderCard(e.state,t);case"hourly":return this.renderHourly();case"rain":return this.renderRain();case"daily":return this.renderDaily();default:{let r=this.days().find(n=>se(n.t)===0);return c`<div class="now">
          ${ne(Ne(e.state))}
          <div class="temp display num">${R(t.temperature,0)}°</div>
          <div class="cond">${Xe(e.state)}</div>
          ${r?c`<div class="range num">${p("Heute {lo}\xB0 bis {hi}\xB0",{lo:R(r.lo,0),hi:R(r.hi,0)})}</div>`:u}
          <div class="meta num">
            ${p("Wind")} ${R(t.wind_speed,0)} ${t.wind_speed_unit??"km/h"} ${os(t.wind_bearing)}<br />
            ${p("Luftfeuchte")} ${R(t.humidity,0)} %${t.uv_index!=null?` \xB7 UV ${R(t.uv_index,0)}`:""}
          </div>
        </div>`}}}renderCard(e,t){let r=this.days().find(s=>se(s.t)===0),n=this.hours().filter((s,o)=>o%3===0).slice(0,4);return c`<div class="card">
      <div class="label">${this.options.name??t.friendly_name??""}</div>
      <div class="bigic">${ne(Ne(e))}</div>
      <div class="big display num">${R(t.temperature,0)}°</div>
      <div class="cond">${Xe(e)}</div>
      ${r?c`<div class="sub num">${p("Bis {hi}\xB0, nachts {lo}\xB0",{hi:R(r.hi,0),lo:R(r.lo,0)})}</div>`:u}
      ${n.length?c`<div class="mini">
            ${n.map(s=>c`<div><div class="h num">${p("{h} Uhr",{h:s.t.getHours()})}</div>${ne(Ne(s.cond))}<div class="v num">${R(s.temp,0)}°</div></div>`)}
          </div>`:u}
    </div>`}renderHourly(){let e=this.hours().slice(0,Number(this.options.hours)||12),t=this.size.w||668,r=Math.max(140,Math.min(220,(this.size.h||254)-40)),n=c`<div class="label">${this.options.label??p("N\xE4chste Stunden")}</div>`;if(e.length<2)return n;let s=76,o=r-34,l=e.map(k=>k.temp),d=Math.min(...l)-1,f=Math.max(...l)+1,h=k=>24+k*(t-48)/(e.length-1),m=k=>s+(o-s)*(1-(k-d)/(f-d||1)),g=`M${h(0)},${m(l[0])}`;for(let k=0;k<e.length-1;k++){let C=(h(k)+h(k+1))/2;g+=` C${C},${m(l[k])} ${C},${m(l[k+1])} ${h(k+1)},${m(l[k+1])}`}let v=`${g} L${h(e.length-1)},${o+10} L${h(0)},${o+10} Z`,y=e.length>8?2:1;return c`${n}
      <svg class="chart chart-reveal" width=${t} height=${r} viewBox="0 0 ${t} ${r}">
        <defs>
          <linearGradient id="wg" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stop-color="var(--af-accent)" stop-opacity=".22" />
            <stop offset="1" stop-color="var(--af-accent)" stop-opacity="0" />
          </linearGradient>
        </defs>
        <path d=${v} fill="url(#wg)" style="opacity:var(--af-curve-area, 1)" />
        <path d=${g} fill="none" stroke="var(--af-accent)" stroke-linecap="round" style="stroke-width:var(--af-curve-w, 2.4);stroke-dasharray:var(--af-curve-dash, none)" />
        ${e.map((k,C)=>{if(C%y)return u;let T=h(C),z=m(k.temp);return te`
            <g class="gi" transform="translate(${T-13},0) scale(1.08)" fill="none" stroke="currentColor" stroke-width="1.4"
              stroke-linecap="round" stroke-linejoin="round">${Ni(Vt[Ne(k.cond)])}</g>
            ${k.pp>=30?te`<text class="tc" x=${T} y="46" text-anchor="middle">${R(k.pp,0)} %</text>`:u}
            <text class="t1" x=${T} y=${z-14} text-anchor="middle">${R(k.temp,0)}°</text>
            <circle cx=${T} cy=${z} r="3.5" fill="var(--af-bg)" stroke="var(--af-accent)" stroke-width="2" />
            <text class="t3" x=${T} y=${r-6} text-anchor="middle">${p("{h} Uhr",{h:k.t.getHours()})}</text>`})}
      </svg>`}renderRain(){let e=this.options,t=e.rain_sensor?this.hass?.states[e.rain_sensor]?.state==="on":!1,r=Number(e.threshold??40),n=this.hours().slice(0,Number(e.hours??12)),s=m=>m.pp>=r||["rainy","pouring","lightning-rainy","snowy-rainy"].includes(m.cond??""),o=n.find(s),l=t?n.find(m=>!s(m)):void 0,d=n[n.length-1],f,h="";return t?(f=p("Es regnet gerade"),h=l?p("Trocken ab etwa {h} Uhr",{h:l.t.getHours()}):p("Bleibt vorerst nass")):o?(f=p("Regen ab {h} Uhr",{h:o.t.getHours()}),h=p("{n} % Wahrscheinlichkeit",{n:R(o.pp,0)})):(f=p("Trocken"),h=d?p("Kein Regen bis {h} Uhr",{h:d.t.getHours()}):""),c`<div class="line" style="align-items:flex-start">
      <span style="font-size:30px;color:var(--af-accent)">${ne(t||o?"rain":"sun")}</span>
      <div><div style="font-size: calc(24px * var(--af-fs, 1));color:var(--af-ink)">${f}</div><div style="font-size: calc(17px * var(--af-fs, 1));color:var(--af-ink-3);margin-top:6px">${h}</div></div>
    </div>`}renderDaily(){let e=this.days().filter(o=>se(o.t)>=1).slice(0,Number(this.options.days)||5),t=c`<div class="label">${this.options.label??p("N\xE4chste Tage")}</div>`;if(!e.length)return t;let r=Math.min(...e.map(o=>o.lo)),n=Math.max(...e.map(o=>o.hi)),s=o=>(o-r)/(n-r||1)*100;return c`${t}
      <div class="days">
        ${e.map(o=>c`<div class="day num">
            <span>${se(o.t)===1?p("Morgen"):Xt(o.t)}</span>
            ${ne(Ne(o.cond))}
            <span class="pp">${o.pp>=20?`${R(o.pp,0)} %`:""}</span>
            <span class="lo">${R(o.lo,0)}°</span>
            <span class="bar"><i style="left:${s(o.lo)}%;right:${100-s(o.hi)}%"></i></span>
            <span>${R(o.hi,0)}°</span>
          </div>`)}
      </div>`}};Wa.styles=[F,L`
      .now > .ic {
        font-size: 76px;
        color: var(--af-accent);
      }
      .now .temp {
        font-size: 184px;
        line-height: 0.9;
        margin-top: 10px;
      }
      .now .cond {
        font-size: 32px;
        margin-top: 12px;
      }
      .now .range {
        font-size: calc(22px * var(--af-fs, 1));
        color: var(--af-ink-2);
        margin-top: 12px;
      }
      .now .meta {
        font-size: calc(18px * var(--af-fs, 1));
        color: var(--af-ink-3);
        margin-top: 28px;
        line-height: 1.75;
      }
      .card .bigic {
        font-size: 60px;
        color: var(--af-accent);
        margin-top: 26px;
      }
      .card .big {
        font-size: 128px;
        line-height: 0.9;
        margin-top: 22px;
      }
      .card .cond {
        font-size: 28px;
        margin-top: 16px;
      }
      .card .sub {
        font-size: calc(19px * var(--af-fs, 1));
        color: var(--af-ink-2);
        margin-top: 8px;
      }
      .mini {
        display: grid;
        grid-template-columns: repeat(4, 1fr);
        margin-top: auto;
        padding-top: 22px;
        border-top: 1px solid var(--af-line);
        text-align: center;
      }
      .mini .h {
        font-size: calc(16px * var(--af-fs, 1));
        color: var(--af-ink-3);
      }
      .mini .ic {
        font-size: 26px;
        color: var(--af-ink-2);
        margin: 10px auto;
        display: block;
      }
      .mini .v {
        font-size: calc(20px * var(--af-fs, 1));
      }
      svg.chart {
        display: block;
        overflow: visible;
        margin-top: 12px;
      }
      svg.chart text {
        font-family: var(--af-sans);
        font-variant-numeric: tabular-nums;
      }
      .t1 {
        fill: var(--af-ink);
        font-size: calc(18px * var(--af-fs, 1));
      }
      .t3 {
        fill: var(--af-ink-3);
        font-size: calc(16px * var(--af-fs, 1));
      }
      .tc {
        fill: var(--af-cold);
        font-size: calc(16px * var(--af-fs, 1));
      }
      .gi {
        color: var(--af-ink-2);
      }
      .days {
        margin-top: 14px;
      }
      .day {
        display: grid;
        grid-template-columns: calc(100px * var(--af-fs, 1)) 30px 52px 44px 1fr 44px;
        align-items: center;
        column-gap: 12px;
        height: 50px;
        border-top: 1px solid var(--af-line);
        font-size: calc(20px * var(--af-fs, 1));
      }
      .day .ic {
        font-size: 26px;
        color: var(--af-ink-2);
      }
      .pp {
        font-size: calc(16px * var(--af-fs, 1));
        color: var(--af-cold);
      }
      .lo {
        color: var(--af-ink-3);
        text-align: right;
      }
      /* Balken in der Handschrift des Stils: Höhe, Ecken, Füllung, auf Wunsch in Segmenten (Maske) */
      .bar {
        position: relative;
        height: var(--af-bar-h, 6px);
        border-radius: var(--af-bar-radius, 3px);
        background: var(--af-line);
        -webkit-mask-image: var(--af-bar-mask, none);
        mask-image: var(--af-bar-mask, none);
      }
      .bar i {
        position: absolute;
        top: 0;
        bottom: 0;
        border-radius: var(--af-bar-radius, 3px);
        background: var(--af-bar-fill, linear-gradient(90deg, var(--af-cold), var(--af-accent)));
      }
      .line {
        display: flex;
        align-items: center;
        gap: 12px;
        font-size: calc(21px * var(--af-fs, 1));
        color: var(--af-ink-2);
      }
      .line .ic {
        font-size: calc(24px * var(--af-fs, 1));
        color: var(--af-accent);
      }
    `];O("af-weather",Wa);var td=new Set(["on","open","opening","playing","unlocked","heat","cool","heat_cool","auto","cleaning"]),id=new Set(["light","switch","fan","input_boolean"]),ad={light:"mdi:lightbulb",switch:"mdi:power-plug",fan:"mdi:fan",lock:"mdi:lock",cover:"mdi:window-shutter",climate:"mdi:thermostat",media_player:"mdi:speaker",input_boolean:"mdi:toggle-switch",sensor:"mdi:gauge"},rd=a=>!!a&&td.has(a.state),nd=(a,i)=>{if(!i)return"\u2013";let e=i.entity_id.split(".")[0];if(e==="light"&&i.state==="on"&&i.attributes.brightness!=null)return`${Math.round(Number(i.attributes.brightness)/255*100)} %`;if(e==="sensor")return`${i.state}${i.attributes.unit_of_measurement?` ${i.attributes.unit_of_measurement}`:""}`;let t=a?.formatEntityState;try{if(t)return t(i)}catch{}return i.state==="on"?p("Ein"):i.state==="off"?p("Aus"):i.state},qa=class extends V{toggle(i){this.ctx?.preview||!id.has(i.split(".")[0])||this.hass?.callService("homeassistant","toggle",{entity_id:i})}render(){let i=Me(this.options.entities),e=this.options.label?c`<div class="label">${this.options.label}</div>`:u;return i.length?c`${e}
      <div class="grid">
        ${i.map(t=>{let r=B(this.hass,t),n=rd(r),s=r?.attributes.icon??ad[t.split(".")[0]]??"mdi:circle-outline";return c`<div class="tile ${n?"on":""}" @click=${()=>this.toggle(t)}>
            <span class="ic">${U(s)}</span>
            <div><div class="n">${ce(this.hass,t)}</div><div class="s">${nd(this.hass,r)}</div></div>
          </div>`})}
      </div>`:c`${e}<div class="calm">${p("Ger\xE4te w\xE4hlen")}</div>`}};qa.styles=[F,L`
      .grid {
        display: grid;
        grid-template-columns: repeat(auto-fill, minmax(min(100%, 210px), 1fr));
        gap: 12px;
      }
      .tile {
        display: flex;
        align-items: center;
        gap: 14px;
        padding: 14px 18px 14px 14px;
        border-radius: 22px;
        background: var(--af-tile-off, rgba(0, 0, 0, 0.22));
        backdrop-filter: blur(24px) saturate(1.5);
        -webkit-backdrop-filter: blur(24px) saturate(1.5);
        color: var(--af-ink);
        cursor: pointer;
        transition:
          background 0.3s ease,
          color 0.3s ease,
          transform 0.15s ease;
        min-width: 0;
      }
      .tile:active {
        transform: scale(0.97);
      }
      .tile.on {
        background: var(--af-tile-on, rgba(255, 255, 255, 0.94));
        color: #1c1c1e;
      }
      .ic {
        width: 52px;
        height: 52px;
        border-radius: 50%;
        flex: none;
        display: grid;
        place-items: center;
        font-size: 28px;
        background: rgba(0, 0, 0, 0.2);
        color: var(--af-ink-2);
      }
      .on .ic {
        background: var(--af-accent);
        color: #fff;
      }
      .n {
        font-size: calc(19px * var(--af-fs, 1));
        font-weight: 600;
        white-space: nowrap;
        overflow: hidden;
        text-overflow: ellipsis;
      }
      .s {
        font-size: calc(16px * var(--af-fs, 1));
        opacity: 0.66;
        white-space: nowrap;
        overflow: hidden;
        text-overflow: ellipsis;
      }
      .tile > div:last-child {
        min-width: 0;
      }
    `];var sd=a=>{let i=Object.values(a?.states??{}),e=l=>i.filter(d=>d.entity_id.startsWith(`${l}.`)),t=[...e("climate").map(l=>Number(l.attributes.current_temperature)),...e("sensor").filter(l=>l.attributes.device_class==="temperature"&&!/au(ss|ß)en|outdoor|outside/i.test(String(l.attributes.friendly_name??""))).map(l=>Number(l.state))].filter(l=>Number.isFinite(l)&&l>5&&l<35),r=e("light").filter(l=>l.state==="on"&&!Array.isArray(l.attributes.entity_id)).length,n=e("lock").filter(l=>l.state==="unlocked").length,s=e("media_player").filter(l=>l.state==="playing").length,o=[];if(t.length){let l=Math.min(...t),d=Math.max(...t);o.push({icon:"mdi:fan",name:p("Klima"),value:Math.round(l)===Math.round(d)?`${R(l,1)}\xB0`:`${Math.round(l)}\u2013${Math.round(d)}\xB0`,color:"#5ac8fa"})}return o.push({icon:"mdi:lightbulb",name:p("Licht"),value:r?p("{n} an",{n:r}):p("alle aus"),color:"#ffcc00"}),e("lock").length&&o.push({icon:n?"mdi:lock-open-variant":"mdi:lock",name:p("Sicherheit"),value:n?p("{n} aufgeschlossen",{n}):p("alles zu"),color:"#5ce1c6"}),e("media_player").length&&o.push({icon:"mdi:speaker",name:p("Lautsprecher & TVs"),value:s?p("{n} spielt",{n:s}):p("nichts l\xE4uft"),color:"#b9c4d0"}),o},Ua=class extends V{render(){return c`<div class="row">
      ${sd(this.hass).map(i=>c`<div class="pill"><span class="ic" style="color:${i.color}">${U(i.icon)}</span><div><b>${i.name}</b><span>${i.value}</span></div></div>`)}
    </div>`}};Ua.styles=[F,L`
      .row {
        display: flex;
        gap: 10px;
        flex-wrap: wrap;
        align-items: center;
        height: 100%;
      }
      .pill {
        display: flex;
        align-items: center;
        gap: 10px;
        padding: 10px 22px 10px 14px;
        border-radius: 999px;
        background: var(--af-chip, rgba(120, 130, 140, 0.45));
        backdrop-filter: blur(20px) saturate(1.4);
        -webkit-backdrop-filter: blur(20px) saturate(1.4);
      }
      .pill .ic {
        font-size: 26px;
        display: grid;
      }
      .pill b {
        display: block;
        font-size: calc(17px * var(--af-fs, 1));
        font-weight: 600;
      }
      .pill span {
        font-size: calc(15px * var(--af-fs, 1));
        color: var(--af-ink-2);
      }
    `];O("af-hometiles",qa);O("af-pills",Ua);var em={clock:{tag:"af-clock",name:"Uhr",icon:"mdi:clock-outline",size:[6,2]},date:{tag:"af-date",name:"Datum",icon:"mdi:calendar-today",size:[6,1]},dayclock:{tag:"af-dayclock",name:"Tagesuhr (Wochentag und Tageszeit)",icon:"mdi:calendar-clock",size:[12,8]},text:{tag:"af-text",name:"Text & Vorlage",icon:"mdi:format-text",size:[4,1]},chart:{tag:"af-chart",name:"Verlauf",icon:"mdi:chart-line",size:[6,3]},gauge:{tag:"af-gauge",name:"Anzeige (Ring)",icon:"mdi:gauge",size:[3,3]},image:{tag:"af-image",name:"Bild",icon:"mdi:image-outline",size:[4,4]},weather:{tag:"af-weather",name:"Wetter",icon:"mdi:weather-partly-cloudy",size:[4,6]},value:{tag:"af-value",name:"Wert",icon:"mdi:numeric",size:[3,2]},rooms:{tag:"af-rooms",name:"R\xE4ume",icon:"mdi:home-thermometer-outline",size:[8,6]},status:{tag:"af-status",name:"Status",icon:"mdi:list-status",size:[4,6]},calendar:{tag:"af-calendar",name:"Kalender",icon:"mdi:calendar",size:[4,6]},infoline:{tag:"af-infoline",name:"Infozeile",icon:"mdi:dots-horizontal",size:[8,1]},camera:{tag:"af-camera",name:"Kamera",icon:"mdi:cctv",size:[6,4]},price:{tag:"af-price",name:"Strompreis",icon:"mdi:currency-eur",size:[8,6]},power:{tag:"af-power",name:"Energie jetzt",icon:"mdi:solar-power",size:[6,4]},car:{tag:"af-car",name:"Auto",icon:"mdi:car-electric",size:[5,7]},persons:{tag:"af-persons",name:"Personen",icon:"mdi:account",size:[5,4]},vacuum:{tag:"af-vacuum",name:"Saugroboter",icon:"mdi:robot-vacuum",size:[6,4]},waste:{tag:"af-waste",name:"M\xFClltonnen",icon:"mdi:trash-can",size:[5,5]},activity:{tag:"af-activity",name:"Bewegung",icon:"mdi:motion-sensor",size:[7,1]},list:{tag:"af-list",name:"Werte-Liste",icon:"mdi:format-list-bulleted",size:[5,6]},warnings:{tag:"af-warnings",name:"Warnungen",icon:"mdi:alert",size:[6,3]},agenda:{tag:"af-agenda",name:"Termine",icon:"mdi:calendar",size:[6,6]},media:{tag:"af-media",name:"L\xE4uft gerade",icon:"mdi:music",size:[6,3]},appliances:{tag:"af-appliances",name:"Ger\xE4te",icon:"mdi:washing-machine",size:[6,4]},batteries:{tag:"af-batteries",name:"Akkus",icon:"mdi:battery-heart-variant",size:[6,7]},consumers:{tag:"af-consumers",name:"Gr\xF6\xDFte Verbraucher",icon:"mdi:podium",size:[6,3]},covers:{tag:"af-covers",name:"Rolll\xE4den",icon:"mdi:window-shutter",size:[5,7]},summary:{tag:"af-summary",name:"KI-Zusammenfassung",icon:"mdi:creation-outline",size:[7,7]},pet:{tag:"af-pet",name:"Haustier",icon:"mdi:cat",size:[12,8]},balance:{tag:"af-balance",name:"Tagesbilanz",icon:"mdi:chart-box-outline",size:[12,8]},qr:{tag:"af-qr",name:"WLAN-QR-Code",icon:"mdi:qrcode",size:[6,7]},job:{tag:"af-job",name:"Auftrag/Druck",icon:"mdi:printer-3d",size:[4,6]},news:{tag:"af-news",name:"Nachrichten",icon:"mdi:newspaper-variant-outline",size:[12,7]},newsvideo:{tag:"af-newsvideo",name:"Video-Nachrichten (tagesschau in 100 Sekunden)",icon:"mdi:television-play",size:[12,6]},daily:{tag:"af-daily",name:"Tagesinhalt (Wikipedia, Zitat)",icon:"mdi:book-open-page-variant-outline",size:[12,8]},today:{tag:"af-today",name:"Tagesvorschau",icon:"mdi:calendar-today-outline",size:[12,7]},timer:{tag:"af-timer",name:"Timer",icon:"mdi:timer-outline",size:[5,4]},board:{tag:"af-board",name:"Pinnwand",icon:"mdi:pin-outline",size:[5,4]},countdown:{tag:"af-countdown",name:"Countdown",icon:"mdi:calendar-clock",size:[4,4]},departures:{tag:"af-departures",name:"Abfahrten",icon:"mdi:train",size:[6,5]},notifications:{tag:"af-notifications",name:"Mitteilungen",icon:"mdi:bell-outline",size:[6,8]},doorlog:{tag:"af-doorlog",name:"Wer war an der T\xFCr?",icon:"mdi:doorbell-video",size:[5,6]},map:{tag:"af-map",name:"Karte (Personen und Fahrzeuge)",icon:"mdi:map-marker-radius",size:[6,6]},todo:{tag:"af-todo",name:"To-do- und Einkaufsliste",icon:"mdi:format-list-checks",size:[4,6]},commute:{tag:"af-commute",name:"Pendelzeit",icon:"mdi:car-clock",size:[5,3]},radar:{tag:"af-radar",name:"Regenradar",icon:"mdi:radar",size:[6,6]},sky:{tag:"af-sky",name:"Sonne & Mond",icon:"mdi:weather-sunset",size:[8,2]},air:{tag:"af-air",name:"Pollen & Luft",icon:"mdi:flower-pollen",size:[4,5]},analog:{tag:"af-analog",name:"Analoge Uhr",icon:"mdi:clock-time-four-outline",size:[4,4]},wordclock:{tag:"af-wordclock",name:"Wortuhr",icon:"mdi:clock-digital",size:[8,8]},pixel:{tag:"af-pixel",name:"Pixel-Anzeige",icon:"mdi:dots-grid",size:[5,2]},hometiles:{tag:"af-hometiles",name:"Ger\xE4te-Kacheln",icon:"mdi:lightbulb-group",size:[6,3]},pills:{tag:"af-pills",name:"\xDCbersicht-Pillen",icon:"mdi:pill",size:[12,1]},card:{tag:"af-card",name:"HA-Karte",icon:"mdi:card-outline",size:[4,4]}};var od=new Set(["unavailable","unknown"]),no=(a,i,e)=>{if(!i||!e||i.state===e.state||a.from&&i.state!==a.from)return!1;if(a.to!=="*")return e.state===a.to;if(od.has(e.state)||i.state==="unavailable")return!1;if(e.entity_id.startsWith("event.")){let t=Date.parse(e.state);if(!Number.isFinite(t)||Date.now()-t>12e4||a.event_types?.length&&!a.event_types.includes(String(e.attributes.event_type)))return!1}return!0};var ld=[["klangschale","Klangschale (tief, schwebend)"],["marimba","Marimba (zwei Holzt\xF6ne)"],["glas","Glas (klares Ding-Dong)"],["kalimba","Kalimba (drei gezupfte T\xF6ne)"],["windspiel","Windspiel (zart)"],["hinweis","Hinweis (sehr leise, kurz)"],["gong","Gong (warm, tief)"],["dingdong","Ding-Dong"],["glocke","Glocke (kurz, hell)"],["alarm","Alarm (eindringlich, wiederholt)"]],cd=new Set(ld.map(([a])=>a)),dd=a=>cd.has(a)?new URL(`./sounds/${a}.wav`,import.meta.url).href:new URL(a,location.href).href,so=new Map,pd=async(a,i={})=>{let t=i.library?.find(o=>o.id===a)?.url??a;if(!t.startsWith("media-source://"))return dd(t);let r=so.get(t);if(r&&r.until>Date.now())return r.url;if(!i.hass)throw new Error("media-source ohne Home Assistant");let n=await i.hass.callWS({type:"media_source/resolve_media",media_content_id:t,expires:3600}),s=new URL(n.url,location.href).href;return so.set(t,{url:s,until:Date.now()+50*6e4}),s},hd=3,gi,fd="data:audio/wav;base64,UklGRiQAAABXQVZFZm10IBAAAAABAAEAQB8AAIA+AAACABAAZGF0YQAAAAA=",oo=async(a,i=70,e={})=>{let t=window.fully,r;t?.playSound||(gi?.pause(),r=gi=new Audio(fd),r.play().catch(()=>{}));let n;try{n=await pd(a,e)}catch(s){console.warn("Ambiframe: Ton nicht abspielbar:",a,s);return}if(t?.playSound){try{t.setAudioVolume?.(Math.max(0,Math.min(100,Math.round(i))),hd)}catch{}t.playSound(n,!1);return}!r||gi!==r||(r.src=n,r.volume=Math.max(0,Math.min(1,i/100)),r.play().catch(()=>{}))},lo=()=>{window.fully?.stopSound?.(),gi?.pause(),gi=void 0};var ja={landscape:{w:1280,h:800,padX:56,padY:48,gap:16,cols:12,rows:8},portrait:{w:800,h:1280,padX:40,padY:56,gap:16,cols:8,rows:12}},po=(a,i)=>{let e=ja[a];if(!i||!Number.isFinite(i))return e;let t=e.w/e.h,[r,n]=a==="landscape"?[1.25,2.2]:[.45,.8],s=Math.min(n,Math.max(r,i));return s>t?{...e,w:Math.round(e.h*s)}:{...e,h:Math.round(e.w/s)}},co=.5,rm=a=>Math.round(a/co)*co,nm=(a,i)=>{let e=(a.w-2*a.padX-(a.cols-1)*a.gap)/a.cols,t=(a.h-2*a.padY-(a.rows-1)*a.gap)/a.rows;return{left:a.padX+i.x*(e+a.gap),top:a.padY+i.y*(t+a.gap),width:i.w*e+(i.w-1)*a.gap,height:i.h*t+(i.h-1)*a.gap}},ud=a=>{let i=ja.portrait;if(!a.length)return{};let e=[...a].sort((y,k)=>y.y-k.y||y.x-k.x),t=[],r=-1;for(let y of e)t.length&&y.y<r?(t[t.length-1].push(y),r=Math.max(r,y.y+y.h)):(t.push([y]),r=y.y+y.h);let n=[];for(let y of t){let k=Math.min(...y.map(T=>T.y)),C=Math.max(...y.map(T=>T.y+T.h))-k;if(C<=2&&y.length>1){let T=0,z=[...y].sort((x,_)=>x.x-_.x).map(x=>{let _=Math.max(2,Math.round(x.w*i.cols/12)),$=Math.max(T,Math.min(i.cols-_,Math.round(x.x*i.cols/12)));return T=$+_,{widget:x,x:$,dy:x.y-k,w:_,h:x.h}});if(T<=i.cols){n.push({items:z,h:C,flex:!1});continue}}for(let T of[...y].sort((z,x)=>z.x-x.x||z.y-x.y))n.push({items:[{widget:T,x:0,dy:0,w:i.cols,h:T.h}],h:T.h,flex:T.h>1})}if(n.reduce((y,k)=>y+k.h,0)>i.rows){let y=n.filter(x=>!x.flex).reduce((x,_)=>x+_.h,0),k=n.filter(x=>x.flex),C=k.reduce((x,_)=>x+_.h,0),T=Math.max(k.length,i.rows-y);for(let x of k)x.h=Math.max(1,Math.floor(x.h*T/C));let z=i.rows-n.reduce((x,_)=>x+_.h,0);for(let x of[...k].sort((_,$)=>$.h-_.h)){if(z<=0)break;x.h++,z--}for(let x of n)for(let _ of x.items)_.h=Math.min(_.h,x.h-_.dy)}let o=Math.min(...a.map(y=>y.y)),l=8-Math.max(...a.map(y=>y.y+y.h)),d=i.rows-n.reduce((y,k)=>y+k.h,0),f=n.filter(y=>y.flex);if(d>0&&o+l===0&&f.length){let y=f.reduce((C,T)=>C+T.h,0),k=d;for(let C of f){let T=Math.floor(d*C.h/y);C.h+=T,k-=T}for(let C of[...f].sort((T,z)=>z.h-T.h)){if(k<=0)break;C.h++,k--}for(let C of f)for(let T of C.items)T.h=C.h}let h=n.reduce((y,k)=>y+k.h,0),m=Math.max(0,i.rows-h),g=o+l>0?Math.round(m*o/(o+l)):0,v={};for(let y of n){for(let k of y.items){let C=g+k.dy;C<i.rows&&(v[k.widget.id]={x:k.x,y:C,w:k.w,h:Math.max(1,Math.min(k.h,i.rows-C))})}g+=y.h}return v},Vr=(a,i)=>{if(i==="landscape")return Object.fromEntries(a.map(t=>[t.id,{x:t.x,y:t.y,w:t.w,h:t.h}]));let e=a.some(t=>!t.portrait)?ud(a):{};return Object.fromEntries(a.map(t=>[t.id,t.portrait??e[t.id]]).filter(t=>!!t[1]))};var Le=Math.PI*2,xe=(a,i=80,e=60,t=1)=>`hsla(${a%360},${i}%,${e}%,${t})`,tt=(a,i,e)=>Array.from({length:i},()=>({x:a.rnd()*a.w,y:a.rnd()*a.h,vx:0,vy:0,r:1,a:1,ph:a.rnd()*Le,rot:a.rnd()*Le,vr:0,hue:0,...e()})),Lt=(a,i,e=30)=>{a.x<-e&&(a.x=i.w+e),a.x>i.w+e&&(a.x=-e),a.y<-e&&(a.y=i.h+e),a.y>i.h+e&&(a.y=-e)},Va=[28,18,38,8,45],Gr=(a,i,e,t)=>{let{ctx:r}=a;r.save(),r.translate(i.x,i.y),r.rotate(i.rot),r.scale(1,Math.cos(i.rot*1.7+i.ph)*.8+.2),r.fillStyle=e,r.beginPath(),t?r.ellipse(0,0,i.r,i.r*.62,0,0,Le):(r.moveTo(-i.r,0),r.quadraticCurveTo(0,-i.r*.7,i.r,0),r.quadraticCurveTo(0,i.r*.7,-i.r,0)),r.fill(),t||(r.strokeStyle="rgba(0,0,0,0.18)",r.lineWidth=Math.max(.6,i.r*.06),r.beginPath(),r.moveTo(-i.r,0),r.lineTo(i.r,0),r.stroke()),r.restore()},md=(a,i,e,t)=>{a.beginPath(),a.moveTo(i,e+t*.3),a.bezierCurveTo(i,e,i-t*.5,e,i-t*.5,e+t*.3),a.bezierCurveTo(i-t*.5,e+t*.6,i,e+t*.8,i,e+t),a.bezierCurveTo(i,e+t*.8,i+t*.5,e+t*.6,i+t*.5,e+t*.3),a.bezierCurveTo(i+t*.5,e,i,e,i,e+t*.3),a.fill()},gd=[[1,0],[0,1],[-1,0],[0,-1]],ho=[[1,3],[0,2],[1,3],[0,2]],fo=(a,i)=>{let e=34*a.u;return{x:Math.round(a.rnd()*a.w/e)*e,y:Math.round(a.rnd()*a.h/e)*e,dir:Math.floor(a.rnd()*4),hue:(i*137+a.rnd()*60)%360,acc:0}},bi={fireflies:{counts:[18,30,48],init:(a,i)=>tt(a,i,()=>({r:(1.6+a.rnd()*1.8)*a.u*1.4,hue:70+a.rnd()*25,vr:.3+a.rnd()*.5})),draw:(a,i)=>{let{ctx:e}=a;for(let t of i){t.x+=Math.cos(a.t/3e3+t.ph)*.35*a.u*a.dt*a.k,t.y+=Math.sin(a.t/2300+t.ph*1.3)*.25*a.u*a.dt*a.k,Lt(t,a);let r=Math.max(0,Math.sin(a.t/1e3*t.vr+t.ph))**2;if(r<.02)continue;let n=e.createRadialGradient(t.x,t.y,0,t.x,t.y,t.r*7);n.addColorStop(0,xe(t.hue,100,70,.9*r)),n.addColorStop(.25,xe(t.hue,100,60,.35*r)),n.addColorStop(1,xe(t.hue,100,50,0)),e.fillStyle=n,e.beginPath(),e.arc(t.x,t.y,t.r*7,0,Le),e.fill()}}},leaves:{counts:[14,24,38],init:(a,i)=>tt(a,i,()=>({r:(7+a.rnd()*9)*a.u*1.3,vy:(.5+a.rnd()*.7)*a.u,vx:(.2+a.rnd()*.4)*a.u,vr:(a.rnd()-.5)*.04,hue:Va[Math.floor(a.rnd()*Va.length)]})),draw:(a,i)=>{for(let e of i)e.x+=(e.vx+Math.sin(a.t/1400+e.ph)*.9*a.u)*a.dt*a.k,e.y+=e.vy*a.dt*a.k,e.rot+=e.vr*a.dt*a.k,Lt(e,a),Gr(a,e,xe(e.hue,70,45,.85),!1)}},blossoms:{counts:[24,40,60],init:(a,i)=>tt(a,i,()=>({r:(3.5+a.rnd()*4)*a.u*1.3,vy:(.35+a.rnd()*.5)*a.u,vx:(.35+a.rnd()*.5)*a.u,vr:(a.rnd()-.5)*.06,hue:330+a.rnd()*25,a:.6+a.rnd()*.35})),draw:(a,i)=>{for(let e of i)e.x+=(e.vx+Math.sin(a.t/1100+e.ph)*.6*a.u)*a.dt*a.k,e.y+=e.vy*a.dt*a.k,e.rot+=e.vr*a.dt*a.k,Lt(e,a),Gr(a,e,xe(e.hue,80,86,e.a),!0)}},bubbles:{counts:[14,24,36],init:(a,i)=>tt(a,i,()=>({r:(6+a.rnd()*a.rnd()*26)*a.u*1.3,vy:-(.25+a.rnd()*.5)*a.u,a:.25+a.rnd()*.35})),draw:(a,i)=>{let{ctx:e}=a;for(let t of i)t.x+=Math.sin(a.t/1200+t.ph)*.3*a.u*a.dt*a.k,t.y+=t.vy*a.dt*a.k*(1+10/(t.r+10)),Lt(t,a,t.r+10),e.strokeStyle=`rgba(${a.rgb},${t.a})`,e.lineWidth=Math.max(1,t.r*.06),e.fillStyle=`rgba(${a.rgb},${t.a*.12})`,e.beginPath(),e.arc(t.x,t.y,t.r,0,Le),e.fill(),e.stroke(),e.fillStyle=`rgba(255,255,255,${Math.min(1,t.a*1.4)})`,e.beginPath(),e.ellipse(t.x-t.r*.38,t.y-t.r*.42,t.r*.22,t.r*.12,-.6,0,Le),e.fill()}},wind:{counts:[10,16,24],init:(a,i)=>({gusts:tt(a,i,()=>({r:(120+a.rnd()*260)*a.u,vx:(6+a.rnd()*8)*a.u,a:.1+a.rnd()*.14})),bits:tt(a,Math.round(i*.7),()=>({r:(4+a.rnd()*5)*a.u*1.3,vx:(5+a.rnd()*6)*a.u,vr:.08+a.rnd()*.1,hue:Va[Math.floor(a.rnd()*Va.length)]}))}),draw:(a,i)=>{let{ctx:e}=a;e.lineCap="round";for(let t of i.gusts){t.x+=t.vx*a.dt*a.k,t.x-t.r>a.w&&(t.x=-t.r*2*a.rnd(),t.y=a.rnd()*a.h),e.strokeStyle=`rgba(${a.rgb},${t.a})`,e.lineWidth=Math.max(1,1.6*a.u),e.beginPath();for(let r=0;r<=20;r++){let n=t.x-t.r+r/20*t.r,s=t.y+Math.sin(r/3+t.ph+a.t/500)*6*a.u;r?e.lineTo(n,s):e.moveTo(n,s)}e.stroke()}for(let t of i.bits)t.x+=t.vx*a.dt*a.k,t.y+=Math.sin(a.t/300+t.ph)*1.2*a.u*a.dt,t.rot+=t.vr*a.dt*a.k,Lt(t,a),Gr(a,t,xe(t.hue,65,45,.75),!1)}},matrix:{counts:[40,60,90],trails:.09,init:(a,i)=>Array.from({length:i},()=>({x:a.rnd()*a.w,y:a.rnd()*a.h,v:(4+a.rnd()*7)*a.u,s:(14+a.rnd()*8)*a.u})),draw:(a,i)=>{let{ctx:e}=a,t="\uFF71\uFF72\uFF73\uFF74\uFF75\uFF76\uFF77\uFF78\uFF79\uFF7A\uFF7B\uFF7C\uFF7D\uFF7E\uFF7F\uFF80\uFF81\uFF82\uFF83\uFF840123456789";for(let r of i)r.y+=r.v*a.dt*a.k,r.y>a.h+40&&(r.y=-40,r.x=a.rnd()*a.w),e.font=`${r.s}px monospace`,e.fillStyle=`rgba(${a.rgb},0.9)`,e.fillText(t[Math.floor(a.rnd()*t.length)],r.x,r.y)}},warp:{counts:[120,200,320],init:(a,i)=>Array.from({length:i},()=>({a:a.rnd()*Le,d:a.rnd(),v:.004+a.rnd()*.01})),draw:(a,i)=>{let{ctx:e}=a,t=a.w/2,r=a.h/2,n=Math.hypot(t,r);e.lineCap="round";for(let s of i){let o=s.d;if(s.d+=s.v*(.3+s.d*2)*a.dt*a.k,s.d>1.1){s.d=a.rnd()*.05,s.a=a.rnd()*Le;continue}let l=o*o*n,d=s.d*s.d*n;e.strokeStyle=`rgba(${a.rgb},${Math.min(1,s.d*1.4)})`,e.lineWidth=Math.max(.6,s.d*2.6*a.u),e.beginPath(),e.moveTo(t+Math.cos(s.a)*l,r+Math.sin(s.a)*l),e.lineTo(t+Math.cos(s.a)*d,r+Math.sin(s.a)*d),e.stroke()}}},mystify:{counts:[1,2,3],trails:.06,init:(a,i)=>Array.from({length:i},(e,t)=>({hue:t*120,pts:Array.from({length:4},()=>({x:a.rnd()*a.w,y:a.rnd()*a.h,vx:(a.rnd()-.5)*7*a.u,vy:(a.rnd()-.5)*7*a.u}))})),draw:(a,i)=>{let{ctx:e}=a;for(let t of i){t.hue+=.3*a.dt;for(let r of t.pts)r.x+=r.vx*a.dt*a.k*.6,r.y+=r.vy*a.dt*a.k*.6,(r.x<0||r.x>a.w)&&(r.vx*=-1),(r.y<0||r.y>a.h)&&(r.vy*=-1);e.strokeStyle=xe(t.hue,90,62,.9),e.lineWidth=1.6*a.u,e.beginPath(),t.pts.forEach((r,n)=>n?e.lineTo(r.x,r.y):e.moveTo(r.x,r.y)),e.closePath(),e.stroke()}}},logo:{counts:[1,1,1],init:a=>({x:a.w*.3,y:a.h*.3,vx:2.2*a.u,vy:1.7*a.u,hue:200}),draw:(a,i)=>{let{ctx:e}=a,t=90*a.u,r=t+230*a.u;i.x+=i.vx*a.dt*a.k,i.y+=i.vy*a.dt*a.k,(i.x<0||i.x+r>a.w)&&(i.vx*=-1,i.x=Math.max(0,Math.min(a.w-r,i.x)),i.hue+=67),(i.y<0||i.y+t>a.h)&&(i.vy*=-1,i.y=Math.max(0,Math.min(a.h-t,i.y)),i.hue+=67),e.strokeStyle=e.fillStyle=xe(i.hue,85,62,.9),e.lineWidth=5*a.u,e.beginPath(),e.roundRect(i.x,i.y,t,t,10*a.u),e.stroke(),e.beginPath(),e.roundRect(i.x+t*.22,i.y+t*.22,t*.56,t*.56,4*a.u),e.stroke(),e.font=`700 ${34*a.u}px system-ui, sans-serif`,e.textBaseline="middle",e.fillText("Ambiframe",i.x+t+14*a.u,i.y+t/2)}},pipes:{counts:[1,2,3],init:(a,i)=>({pipes:Array.from({length:i},(e,t)=>fo(a,t)),segs:[],fade:0}),draw:(a,i)=>{let{ctx:e}=a,t=34*a.u;if(i.segs.length>260*i.pipes.length&&(i.fade=Math.min(1,i.fade+.02*a.dt)),i.fade>=1&&(i.segs=[],i.fade=0,i.pipes=i.pipes.map((n,s)=>fo(a,s))),!i.fade)for(let n of i.pipes)for(n.acc+=.5*a.dt*a.k;n.acc>1;){n.acc-=1,a.rnd()<.25&&(n.dir=ho[n.dir][Math.floor(a.rnd()*2)]);let[s,o]=gd[n.dir],l=n.x+s*t,d=n.y+o*t;if(l<0||d<0||l>a.w||d>a.h){n.dir=ho[n.dir][Math.floor(a.rnd()*2)];continue}i.segs.push({x0:n.x,y0:n.y,x1:l,y1:d,hue:n.hue}),n.x=l,n.y=d}let r=7*a.u;e.globalAlpha=1-i.fade;for(let n of i.segs){let s=n.y0===n.y1?e.createLinearGradient(0,n.y0-r,0,n.y0+r):e.createLinearGradient(n.x0-r,0,n.x0+r,0);s.addColorStop(0,xe(n.hue,70,30)),s.addColorStop(.35,xe(n.hue,80,72)),s.addColorStop(1,xe(n.hue,70,22)),e.strokeStyle=s,e.lineWidth=r*2,e.lineCap="butt",e.beginPath(),e.moveTo(n.x0,n.y0),e.lineTo(n.x1,n.y1),e.stroke();let o=e.createRadialGradient(n.x1-r*.4,n.y1-r*.4,r*.1,n.x1,n.y1,r*1.3);o.addColorStop(0,xe(n.hue,80,80)),o.addColorStop(1,xe(n.hue,70,25)),e.fillStyle=o,e.beginPath(),e.arc(n.x1,n.y1,r*1.25,0,Le),e.fill()}e.globalAlpha=1}},confetti:{counts:[70,120,180],init:(a,i)=>tt(a,i,()=>({y:-a.rnd()*a.h,r:(5+a.rnd()*5)*a.u*1.3,vy:(1.2+a.rnd()*1.8)*a.u,vr:(a.rnd()-.5)*.25,hue:a.rnd()*360})),draw:(a,i)=>{let{ctx:e}=a;for(let t of i)t.x+=Math.sin(a.t/500+t.ph)*.8*a.u*a.dt,t.y+=t.vy*a.dt*a.k,t.rot+=t.vr*a.dt*a.k,t.y>a.h+20&&(t.y=-20,t.x=a.rnd()*a.w),e.save(),e.translate(t.x,t.y),e.rotate(t.rot),e.scale(1,Math.cos(t.rot*2.3)),e.fillStyle=xe(t.hue,85,60),e.fillRect(-t.r/2,-t.r/4,t.r,t.r/2),e.restore()}},fireworks:{counts:[3,5,7],trails:.12,init:(a,i)=>({max:i,rockets:[],sparks:[],next:0}),draw:(a,i)=>{let{ctx:e}=a;a.t>i.next&&i.rockets.length<i.max&&(i.rockets.push({x:a.w*(.15+a.rnd()*.7),y:a.h,vx:(a.rnd()-.5)*1.5*a.u,vy:-(9+a.rnd()*4)*a.u,life:1,hue:a.rnd()*360}),i.next=a.t+250+a.rnd()*700);for(let t of i.rockets)if(t.x+=t.vx*a.dt,t.y+=t.vy*a.dt,t.vy+=.16*a.u*a.dt,e.fillStyle=xe(t.hue,60,85),e.fillRect(t.x,t.y,2.5*a.u,6*a.u),t.vy>-1.2*a.u){t.life=0;let r=60+Math.floor(a.rnd()*40);for(let n=0;n<r;n++){let s=n/r*Le,o=(2+a.rnd()*3.5)*a.u;i.sparks.push({x:t.x,y:t.y,vx:Math.cos(s)*o,vy:Math.sin(s)*o,life:1,hue:t.hue+(a.rnd()-.5)*30})}}i.rockets=i.rockets.filter(t=>t.life>0);for(let t of i.sparks)t.x+=t.vx*a.dt,t.y+=t.vy*a.dt,t.vx*=.985,t.vy=t.vy*.985+.05*a.u*a.dt,t.life-=.008*a.dt,e.fillStyle=xe(t.hue,90,65,Math.max(0,t.life)),e.beginPath(),e.arc(t.x,t.y,2*a.u,0,Le),e.fill();i.sparks=i.sparks.filter(t=>t.life>0)}},hearts:{counts:[16,26,40],init:(a,i)=>tt(a,i,()=>({r:(10+a.rnd()*18)*a.u*1.2,vy:-(.5+a.rnd()*.8)*a.u,a:.35+a.rnd()*.45,hue:340+a.rnd()*30})),draw:(a,i)=>{let{ctx:e}=a;for(let t of i)t.x+=Math.sin(a.t/900+t.ph)*.5*a.u*a.dt,t.y+=t.vy*a.dt*a.k,Lt(t,a,t.r*2),e.fillStyle=xe(t.hue,85,62,t.a),md(e,t.x,t.y,t.r)}}},om=a=>{switch(a){case"snowy":case"snowy-rainy":return"snow";case"rainy":case"pouring":case"lightning-rainy":return"raindrops";case"windy":case"windy-variant":case"exceptional":return"wind";case"fog":return"mist";case"cloudy":case"partlycloudy":return"clouds";case"clear-night":return"stars";case"sunny":return"bokeh";default:return"none"}};var ut=a=>()=>{a=a+1831565813|0;let i=Math.imul(a^a>>>15,1|a);return i=i+Math.imul(i^i>>>7,61|i)^i,((i^i>>>14)>>>0)/4294967296},uo=(a,i,e)=>`url("data:image/svg+xml,${encodeURIComponent(`<svg xmlns='http://www.w3.org/2000/svg' width='640' height='400'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='${i} ${e}' numOctaves='3' seed='${a}' stitchTiles='stitch'/><feColorMatrix values='0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  2.2 0 0 0 -0.85'/></filter><rect width='100%' height='100%' filter='url(#n)'/></svg>`)}")`,bd=uo(7,.0035,.009),vd=uo(23,.005,.012),yd=new Set(["particles","snow","stars","glitter"]),Kr={has:a=>yd.has(a)||a in bi},Zr=()=>matchMedia("(prefers-reduced-motion: reduce)").matches,vi=class extends we{constructor(){super(...arguments);this.type="none";this.strength=1;this.speed="slow";this.calm=!1;this.small=!1;this.raf=0;this.particles=[];this.color="255,255,255";this.colorAt=0;this.last=0;this.nextShoot=0;this.onVisibility=()=>{cancelAnimationFrame(this.raf),!document.hidden&&Kr.has(this.type)&&!Zr()&&(this.raf=requestAnimationFrame(this.frame))};this.frame=e=>{if(this.raf=requestAnimationFrame(this.frame),e-this.last<33)return;let t=this.last?Math.min(3,(e-this.last)/33):1;this.last=e;let r=(this.speed==="normal"?1.8:1)*(this.calm?.6:1),n=this.canvas;if(!n)return;if(bi[this.type]){this.draw(e,t*r);return}let s=this.type==="snow"?.35:this.type==="stars"?0:this.type==="glitter"?.12:.05;for(let o of this.particles)o.x+=(o.vx+Math.sin(e/4e3+o.ph)*s)*t*r,o.y+=o.vy*t*r,o.y<-10&&(o.y=n.height+10),o.y>n.height+10&&(o.y=-10),o.x<-10&&(o.x=n.width+10),o.x>n.width+10&&(o.x=-10);this.draw(e)};this.fxRnd=ut(29)}connectedCallback(){super.connectedCallback(),document.addEventListener("visibilitychange",this.onVisibility)}disconnectedCallback(){super.disconnectedCallback(),document.removeEventListener("visibilitychange",this.onVisibility),cancelAnimationFrame(this.raf),this.resize?.disconnect()}updated(e){if(!Kr.has(this.type)){cancelAnimationFrame(this.raf);return}(e.has("type")||e.has("strength")||e.has("small"))&&this.setupParticles(),e.has("tint")&&(this.colorAt=0)}get canvas(){return this.renderRoot.querySelector("canvas")}setupParticles(){let e=this.canvas;if(!e)return;this.resize?.disconnect(),this.resize=new ResizeObserver(()=>this.sizeCanvas()),this.resize.observe(this),this.sizeCanvas();let t=ut(11),r=e.width,n=e.height,s=r/1280,o=bi[this.type];if(o){let d=o.counts[this.strength-1];this.fxState=o.init(this.fxContext(e,0,0),this.small?Math.max(1,Math.ceil(d/3)):d),cancelAnimationFrame(this.raf),Zr()?this.draw(0):this.raf=requestAnimationFrame(this.frame);return}let l=(d,f)=>Array.from({length:this.small?Math.ceil(d/3):d},()=>({x:t()*r,y:t()*n,ph:t()*Math.PI*2,...f()}));this.type==="snow"?this.particles=l([60,100,150][this.strength-1],()=>{let d=t()*t();return{r:(1+d*4)*s*1.3,vx:(t()-.5)*.15*s,vy:(.35+d*1.1)*s,a:.35+d*.5,tw:.3+t()*.5}}):this.type==="stars"?(this.particles=l([110,170,240][this.strength-1],()=>({r:(.5+t()*t()*1.6)*s*1.3,vx:.004*s,vy:0,a:.25+t()*.6,tw:.3+t()*1.4})),this.nextShoot=0):this.type==="glitter"?this.particles=l([45,75,110][this.strength-1],()=>{let d=t()*Math.PI*2,f=(.15+t()*.35)*s;return{r:(1.2+t()*t()*3.2)*s*1.4,vx:Math.cos(d)*f,vy:Math.sin(d)*f,a:.5+t()*.5,tw:.8+t()*2.2}}):this.particles=l([30,48,72][this.strength-1],()=>({r:(.6+t()*t()*2.2)*s*1.4,vx:(t()-.5)*.12*s,vy:-(.08+t()*.22)*s,a:.12+t()*.38,tw:.2+t()*.6})),cancelAnimationFrame(this.raf),Zr()?this.draw(0):this.raf=requestAnimationFrame(this.frame)}sizeCanvas(){let e=this.canvas;if(!e)return;let t=Math.min(1.5,window.devicePixelRatio||1),r=Math.round(this.offsetWidth*t),n=Math.round(this.offsetHeight*t);if(r&&n&&(e.width!==r||e.height!==n)){let s=e.width?r/e.width:1,o=e.height?n/e.height:1;e.width=r,e.height=n;for(let l of this.particles)l.x*=s,l.y*=o}}fxContext(e,t,r){return{ctx:e.getContext("2d"),w:e.width,h:e.height,u:e.width/1280,t,dt:r,k:1,strength:this.strength,rgb:this.color,rnd:this.fxRnd}}draw(e,t=0){let r=this.canvas,n=r?.getContext("2d");if(!r||!n)return;if(!e||e-this.colorAt>1e3){this.colorAt=e||1;let d=this.tint||(this.type==="glitter"?getComputedStyle(this).getPropertyValue("--af-accent").trim():this.type==="matrix"?"#46ff8c":getComputedStyle(this).getPropertyValue("--af-ink").trim()),f=d.match(/^#([0-9a-f]{6})$/i);if(f)this.color=[0,2,4].map(h=>parseInt(f[1].slice(h,h+2),16)).join(",");else if(d.startsWith("rgb"))this.color=d.replace(/rgba?\(|\)/g,"").split(",").slice(0,3).join(",");else if(d){n.fillStyle="#000",n.fillStyle=d;let h=String(n.fillStyle).match(/^#([0-9a-f]{6})$/i);h&&(this.color=[0,2,4].map(m=>parseInt(h[1].slice(m,m+2),16)).join(","))}}let s=bi[this.type];if(s){s.trails&&e?(n.globalCompositeOperation="destination-out",n.fillStyle=`rgba(0,0,0,${s.trails*Math.max(1,t)})`,n.fillRect(0,0,r.width,r.height),n.globalCompositeOperation="source-over"):n.clearRect(0,0,r.width,r.height),s.draw({...this.fxContext(r,e,t),k:1},this.fxState);return}n.clearRect(0,0,r.width,r.height);let o=[.8,1,1.2][this.strength-1],l=this.type==="snow"?.1:this.type==="stars"?.55:.4;if(this.type==="glitter"){this.drawGlitter(n,e,o);return}for(let d of this.particles){let f=d.a*o*(1-l+l*Math.sin(e/1e3*d.tw+d.ph));n.fillStyle=`rgba(${this.color},${Math.max(0,Math.min(1,f))})`,n.beginPath(),n.arc(d.x,d.y,d.r,0,Math.PI*2),n.fill()}this.type==="stars"&&e&&this.drawShootingStar(n,r,e)}drawGlitter(e,t,r){for(let n of this.particles){let s=Math.max(0,Math.sin(t/1e3*n.tw+n.ph))**8,o=Math.min(1,n.a*r*(.35+.65*s));if(e.fillStyle=`rgba(${this.color},${o})`,e.beginPath(),e.arc(n.x,n.y,n.r*.6,0,Math.PI*2),e.fill(),s<.15)continue;let l=n.r*(2+4*s);e.strokeStyle=`rgba(${this.color},${o*s})`,e.lineWidth=Math.max(.8,n.r*.35),e.beginPath(),e.moveTo(n.x-l,n.y),e.lineTo(n.x+l,n.y),e.moveTo(n.x,n.y-l),e.lineTo(n.x,n.y+l),e.stroke();let d=e.createRadialGradient(n.x,n.y,0,n.x,n.y,l);d.addColorStop(0,`rgba(${this.color},${.35*s})`),d.addColorStop(1,`rgba(${this.color},0)`),e.fillStyle=d,e.beginPath(),e.arc(n.x,n.y,l,0,Math.PI*2),e.fill()}}drawShootingStar(e,t,r){if(this.nextShoot||(this.nextShoot=r+8e3+Math.random()*2e4),!this.shoot&&r>this.nextShoot){let f=t.width*(.12+Math.random()*.1);this.shoot={t:r,x:t.width*(.2+Math.random()*.6),y:t.height*Math.random()*.35,dx:f,dy:f*.35}}let n=this.shoot;if(!n)return;let s=(r-n.t)/1100;if(s>=1){this.shoot=void 0,this.nextShoot=r+25e3+Math.random()*35e3;return}let o=n.x+n.dx*s,l=n.y+n.dy*s,d=e.createLinearGradient(o-n.dx*.5,l-n.dy*.5,o,l);d.addColorStop(0,`rgba(${this.color},0)`),d.addColorStop(1,`rgba(${this.color},${.8*Math.sin(Math.PI*s)})`),e.strokeStyle=d,e.lineWidth=Math.max(1,t.width/1280)*1.4,e.beginPath(),e.moveTo(o-n.dx*.5,l-n.dy*.5),e.lineTo(o,l),e.stroke()}renderBokeh(){let e=ut(5),t=this.small?6:[8,12,16][this.strength-1],r=[.45,.6,.75][this.strength-1];return c`<div class="layer bokeh">
      ${Array.from({length:t},(n,s)=>{let o=60+e()*180,l=s%3===0?"var(--af-ink)":"var(--af-accent)",d=[`left:${e()*100-8}%`,`top:${e()*100-8}%`,`width:${o}px`,`--c:color-mix(in srgb, ${l} ${s%3===0?14:26}%, transparent)`,`--d:${22+e()*26}s`,`--delay:${-e()*40}s`,`--o:${r*(.5+e()*.5)}`,`--dx:${(e()-.5)*80}px`,`--dy:${(e()-.5)*60}px`].join(";");return c`<i style=${d}></i>`})}
    </div>`}renderRain(){let e=ut(17),t=this.small?8:[16,26,40][this.strength-1];return c`<div class="layer rain">
      ${Array.from({length:t},(r,n)=>{let s=14+e()*e()*46,o=n%4===0,l=[`left:${e()*100}%`,`top:${o?e()*40:e()*100}%`,`width:${s}px`,`height:${s*1.08}px`,`--d:${o?5+e()*6:6+e()*10}s`,`--delay:${-e()*16}s`].join(";");return c`<i class=${o?"run":""} style=${l}></i>`})}
    </div>`}renderLava(e){let t=ut(23);return c`<div class="layer lava" style=${e}>
      ${["var(--af-accent)","var(--af-alert)","var(--af-cold)","var(--af-accent)","var(--af-good)"].map((n,s)=>{let o=18+t()*22;return c`<i
          style="left:${t()*85}%;width:${o}%;aspect-ratio:1;--c:color-mix(in srgb, ${n} 45%, transparent);--d:${30+t()*30}s;--delay:${-t()*40}s;--s:${.7+t()*.6};opacity:${.5+s*.05}"
        ></i>`})}
    </div>`}renderWaves(e){let t=(r,n,s)=>c`<svg class=${r} viewBox="0 0 1200 100" preserveAspectRatio="none">
        <path d="M0 ${50-s} Q150 ${50+s} 300 ${50-s} T600 ${50-s} T900 ${50-s} T1200 ${50-s} V100 H0 Z" fill=${n} />
      </svg>`;return c`<div class="layer waves" style=${e}>
      ${t("w1","color-mix(in srgb, var(--af-cold) 18%, transparent)",14)} ${t("w2","color-mix(in srgb, var(--af-accent) 14%, transparent)",10)}
      ${t("w3","color-mix(in srgb, var(--af-cold) 22%, transparent)",8)}
    </div>`}renderClouds(e){let t=ut(31),r=this.small?3:[4,6,8][this.strength-1];return c`<div class="layer clouds" style=${e}>
      ${Array.from({length:r},()=>c`<i style="top:${t()*60}%;--w:${30+t()*30}vw;--d:${90+t()*90}s;--delay:${-t()*180}s"></i>`)}
    </div>`}renderFire(e){let t=ut(37),r=this.small?6:[12,20,32][this.strength-1];return c`<div class="layer fire" style=${e}>
      <div class="glow"></div>
      <div class="glow g2"></div>
      ${Array.from({length:r},()=>c`<i class="ember" style="left:${20+t()*60}%;--d:${4+t()*5}s;--delay:${-t()*9}s;--dx:${(t()-.5)*120}px"></i>`)}
    </div>`}render(){let e=(this.speed==="normal"?.55:1)*(this.calm?1.6:1),t=[.6,.85,1][this.strength-1],r=`--k:${e};opacity:${t}`;switch(this.type){case"raindrops":return this.renderRain();case"lava":return this.renderLava(r);case"waves":return this.renderWaves(r);case"clouds":return this.renderClouds(r);case"fire":return this.renderFire(r);case"hue":return c`<div class="layer hue" style=${r}></div>`;case"aurora":return c`<div class="layer aurora" style=${r}><i class="a1"></i><i class="a2"></i><i class="a3"></i></div>`;case"flow":return c`<div class="layer flow" style=${r}><i class="b1"></i><i class="b2"></i><i class="b3"></i><i class="b4"></i></div>`;case"bokeh":return c`<div class="layer" style="--k:${e}">${this.renderBokeh()}</div>`;case"mist":return c`<div class="layer mist" style="${r};--m1:${bd};--m2:${vd}"><div class="layer m1"></div><div class="layer m2"></div></div>`;default:return Kr.has(this.type)?c`<canvas></canvas>`:u}}};vi.properties={type:{},strength:{type:Number},speed:{},calm:{type:Boolean},tint:{},small:{type:Boolean}},vi.styles=L`
    :host {
      position: absolute;
      inset: 0;
      overflow: hidden;
      pointer-events: none;
      display: block;
    }
    canvas,
    .layer {
      position: absolute;
      inset: 0;
      width: 100%;
      height: 100%;
    }

    /* Fließender Verlauf: große, weiche Farbflächen wandern über Minuten */
    .flow i {
      position: absolute;
      width: 85%;
      aspect-ratio: 1;
      border-radius: 50%;
      background: radial-gradient(circle at center, var(--c) 0%, transparent 68%);
      will-change: transform;
      animation: var(--n) calc(var(--d) * var(--k)) var(--af-ease-soft, ease-in-out) infinite alternate;
    }
    .flow .b1 {
      --c: var(--af-flow-1, var(--af-accent-soft));
      --d: 70s;
      --n: f1;
      left: -22%;
      top: -34%;
    }
    .flow .b2 {
      --c: var(--af-flow-2, color-mix(in srgb, var(--af-cold) 20%, transparent));
      --d: 86s;
      --n: f2;
      right: -28%;
      top: -12%;
    }
    .flow .b3 {
      --c: var(--af-flow-3, var(--af-accent-soft));
      --d: 98s;
      --n: f3;
      left: 18%;
      bottom: -48%;
    }
    .flow .b4 {
      --c: var(--af-flow-1, color-mix(in srgb, var(--af-cold) 14%, transparent));
      --d: 112s;
      --n: f4;
      right: 6%;
      bottom: -42%;
      width: 60%;
    }
    @keyframes f1 {
      to {
        transform: translate(26%, 20%) scale(1.15);
      }
    }
    @keyframes f2 {
      to {
        transform: translate(-22%, 24%) scale(0.9);
      }
    }
    @keyframes f3 {
      to {
        transform: translate(12%, -20%) scale(1.2);
      }
    }
    @keyframes f4 {
      to {
        transform: translate(-28%, -12%) scale(1.1);
      }
    }

    /* Lichtschimmer: weiche Lichtpunkte blenden langsam auf und ab */
    .bokeh i {
      position: absolute;
      border-radius: 50%;
      aspect-ratio: 1;
      background: radial-gradient(circle, var(--c) 0%, transparent 70%);
      opacity: 0;
      will-change: transform, opacity;
      animation: glow calc(var(--d) * var(--k)) ease-in-out var(--delay) infinite;
    }
    @keyframes glow {
      0%,
      100% {
        opacity: 0;
        transform: translate(0, 0) scale(0.9);
      }
      50% {
        opacity: var(--o);
        transform: translate(var(--dx), var(--dy)) scale(1.05);
      }
    }

    /* Nebel: zwei Schwaden ziehen gegeneinander */
    .mist .layer {
      inset: -8% auto -8% 0;
      width: 200%;
      height: 116%;
      background: var(--af-mist);
      -webkit-mask-size: 50% 100%;
      mask-size: 50% 100%;
      -webkit-mask-repeat: repeat-x;
      mask-repeat: repeat-x;
      will-change: transform;
    }
    .mist .m1 {
      -webkit-mask-image: var(--m1);
      mask-image: var(--m1);
      animation: drift calc(170s * var(--k)) linear infinite;
    }
    .mist .m2 {
      -webkit-mask-image: var(--m2);
      mask-image: var(--m2);
      animation: drift calc(240s * var(--k)) linear infinite reverse;
      opacity: 0.75;
    }
    @keyframes drift {
      to {
        transform: translateX(-50%);
      }
    }

    /* Farbwechsel: ein weicher Verlauf, dessen Farbton über Minuten einmal rundum wandert */
    .hue {
      background:
        radial-gradient(70% 90% at 15% 20%, var(--af-flow-1, color-mix(in srgb, var(--af-accent) 45%, transparent)), transparent 70%),
        radial-gradient(70% 90% at 85% 80%, var(--af-flow-2, color-mix(in srgb, var(--af-cold) 40%, transparent)), transparent 70%);
      animation: hue calc(240s * var(--k)) linear infinite;
    }
    @keyframes hue {
      to {
        filter: hue-rotate(360deg);
      }
    }

    /* Polarlicht: drei weiche Lichtbänder wehen oben über den Himmel */
    .aurora {
      filter: blur(38px);
      mix-blend-mode: var(--af-aurora-blend, screen);
    }
    .aurora i {
      position: absolute;
      left: -20%;
      width: 140%;
      height: 34%;
      border-radius: 50%;
      background: linear-gradient(90deg, transparent, var(--c) 25%, var(--c2) 55%, transparent 85%);
      transform-origin: 50% 100%;
      animation: sway calc(var(--d) * var(--k)) var(--af-ease-soft, ease-in-out) infinite alternate;
    }
    .aurora .a1 {
      --c: rgba(70, 230, 160, 0.55);
      --c2: rgba(60, 200, 210, 0.45);
      --d: 38s;
      top: 2%;
    }
    .aurora .a2 {
      --c: rgba(60, 210, 200, 0.4);
      --c2: rgba(140, 100, 255, 0.4);
      --d: 52s;
      top: 14%;
      animation-delay: -20s;
    }
    .aurora .a3 {
      --c: rgba(150, 110, 255, 0.32);
      --c2: rgba(70, 230, 160, 0.3);
      --d: 64s;
      top: -6%;
      animation-delay: -35s;
    }
    @keyframes sway {
      0% {
        transform: translateX(-6%) skewX(-12deg) scaleY(0.8);
        opacity: 0.55;
      }
      50% {
        opacity: 1;
      }
      100% {
        transform: translateX(6%) skewX(10deg) scaleY(1.15);
        opacity: 0.7;
      }
    }

    /* Regentropfen auf der Scheibe: kleine Linsen, die den Inhalt dahinter weich zeigen; einige rinnen herunter */
    .rain i {
      position: absolute;
      border-radius: 50% 50% 48% 48% / 46% 46% 54% 54%;
      /* Linse: dahinter unscharf und heller, oben ein Lichtpunkt, unten ein heller Rand, darunter ein Schatten */
      -webkit-backdrop-filter: blur(3px) brightness(1.3) saturate(1.4) contrast(1.1);
      backdrop-filter: blur(3px) brightness(1.3) saturate(1.4) contrast(1.1);
      background:
        radial-gradient(circle at 32% 26%, rgba(255, 255, 255, 0.85) 0 8%, rgba(255, 255, 255, 0.12) 22%, transparent 45%),
        radial-gradient(circle at 50% 80%, rgba(255, 255, 255, 0.28), transparent 42%),
        radial-gradient(circle at 50% 50%, transparent 58%, rgba(0, 0, 0, 0.28) 100%);
      border: 1px solid rgba(255, 255, 255, 0.22);
      box-shadow:
        inset 0 -2px 4px rgba(255, 255, 255, 0.4),
        0 3px 5px rgba(0, 0, 0, 0.3);
      opacity: 0;
      animation: drop var(--d) ease-in var(--delay) infinite;
    }
    .rain i.run {
      animation: run var(--d) cubic-bezier(0.55, 0, 0.9, 0.6) var(--delay) infinite;
    }
    @keyframes drop {
      0% {
        opacity: 0;
        transform: scale(0.4);
      }
      8%,
      80% {
        opacity: 1;
        transform: scale(1);
      }
      100% {
        opacity: 0;
        transform: scale(1);
      }
    }
    @keyframes run {
      0% {
        opacity: 0;
        transform: translateY(0);
      }
      6% {
        opacity: 1;
        transform: translateY(0);
      }
      30% {
        transform: translateY(2vh);
      }
      100% {
        opacity: 0.9;
        transform: translateY(80vh);
      }
    }

    /* Lavalampe: weiche Farbblasen steigen und sinken */
    .lava i {
      position: absolute;
      bottom: -20%;
      border-radius: 50%;
      background: radial-gradient(circle at 40% 35%, var(--c), transparent 70%);
      filter: blur(8px);
      animation: lava calc(var(--d) * var(--k)) ease-in-out var(--delay) infinite alternate;
    }
    @keyframes lava {
      to {
        transform: translateY(-115%) scale(var(--s));
      }
    }

    /* Wellen am unteren Rand */
    .waves svg {
      position: absolute;
      left: 0;
      bottom: 0;
      width: 200%;
      height: 34%;
    }
    .waves .w1 {
      animation: wave calc(26s * var(--k)) linear infinite;
    }
    .waves .w2 {
      animation: wave calc(38s * var(--k)) linear infinite reverse;
      bottom: -3%;
    }
    .waves .w3 {
      animation: wave calc(52s * var(--k)) linear infinite;
      bottom: -6%;
    }
    @keyframes wave {
      to {
        transform: translateX(-50%);
      }
    }

    /* Wolken ziehen langsam vorbei */
    .clouds i {
      position: absolute;
      width: var(--w);
      height: calc(var(--w) * 0.42);
      border-radius: 50%;
      background:
        radial-gradient(40% 60% at 30% 60%, var(--af-cloud, rgba(255, 255, 255, 0.16)), transparent 70%),
        radial-gradient(45% 70% at 60% 45%, var(--af-cloud, rgba(255, 255, 255, 0.16)), transparent 70%),
        radial-gradient(35% 55% at 80% 65%, var(--af-cloud, rgba(255, 255, 255, 0.14)), transparent 70%);
      filter: blur(6px);
      animation: cloud calc(var(--d) * var(--k)) linear var(--delay) infinite;
    }
    @keyframes cloud {
      from {
        transform: translateX(-60vw);
      }
      to {
        transform: translateX(130vw);
      }
    }

    /* Kaminfeuer: warmer, flackernder Schein von unten, dazu aufsteigende Funken */
    .fire .glow {
      position: absolute;
      left: -10%;
      right: -10%;
      bottom: 0;
      height: 70%;
      background: radial-gradient(55% 75% at 50% 100%, rgba(255, 140, 40, 0.6), rgba(255, 80, 20, 0.28) 45%, transparent 78%);
      transform-origin: 50% 100%;
      animation: flicker 2.3s ease-in-out infinite;
    }
    .fire .glow.g2 {
      background: radial-gradient(35% 55% at 42% 100%, rgba(255, 200, 90, 0.5), transparent 70%);
      animation-duration: 1.7s;
      animation-delay: -0.6s;
    }
    @keyframes flicker {
      0%,
      100% {
        opacity: 0.85;
        transform: scale(1, 1);
      }
      23% {
        opacity: 1;
        transform: scale(1.03, 1.08);
      }
      41% {
        opacity: 0.75;
        transform: scale(0.98, 0.95);
      }
      67% {
        opacity: 0.95;
        transform: scale(1.02, 1.04);
      }
    }
    .fire .ember {
      position: absolute;
      bottom: 0;
      width: 3px;
      height: 3px;
      border-radius: 50%;
      background: #ffb347;
      box-shadow: 0 0 6px #ff8a1f;
      opacity: 0;
      animation: ember var(--d) ease-out var(--delay) infinite;
    }
    @keyframes ember {
      0% {
        opacity: 0;
        transform: translate(0, 0);
      }
      10% {
        opacity: 1;
      }
      100% {
        opacity: 0;
        transform: translate(var(--dx), -55vh);
      }
    }

    @media (prefers-reduced-motion: reduce) {
      .rain i,
      .lava i,
      .waves svg,
      .clouds i,
      .fire .glow,
      .fire .ember,
      .hue,
      .aurora i,
      .flow i,
      .bokeh i,
      .mist .layer {
        animation: none;
      }
      .bokeh i {
        opacity: calc(var(--o) * 0.6);
      }
    }
  `;O("af-ambient",vi);var Ga=class{constructor(i,e){this.host=i;this.env=e;this.now=[];this.seen=new Set;this.memory=new Map;this.bandKey="";this.bandOptions={};this.lane=new Nt({find:()=>{let i=this.host.shadowRoot?.querySelector(".hticker.run"),e=i?.querySelector(".lane");return i&&e?{band:i,lane:e}:void 0},next:()=>this.now.length?this.item(ds(this.now,this.seen)):void 0,speed:()=>Number(this.env().config?.design.home_ticker_speed)||45,reset:()=>this.seen.clear()});i.addController(this)}hostDisconnected(){this.lane.stop()}afterUpdate(i){this.host.getAttribute("ticker")!==i&&this.host.setAttribute("ticker",i);let e=this.host.shadowRoot?.querySelectorAll(".newsband, .hticker").length??0;this.host.style.setProperty("--af-dock",`${e*38+(e&&i==="float"?14:0)}px`),this.measure()}item(i){let e=this.env();return c`${za(i,!!i.detail&&e.detailOn,t=>e.openDetail(t,i.detail))}<i>•</i>`}render(){let i=this.renderHome(),e=this.renderNews();return i===u&&e===u?u:c`<div class="dock">${i}${e}</div>`}renderHome(){if(this.mixed)return u;let i=this.homeLines();if(this.now=i,!i.length)return u;let e=this.env(),t=i.map(o=>this.item(o)),n=e.ctx?.ticker!==!1&&!matchMedia("(prefers-reduced-motion: reduce)").matches&&(this.runs??i.length>2),s=e.config?.design.news_band?.enabled&&e.ctx?.ticker!==!1&&e.tickers.news;return c`<div class="hticker ${n?"run":""} ${s?"up":""}"><div class="tick"><div class="track measure" aria-hidden="true">${t}</div><div class="track lane">${n?u:t}</div></div></div>`}homeLines(){let i=this.env();return i.night||!i.homeOn||!i.tickers.home?[]:ps(i.hass,i.config?.design.home_ticker,Date.now(),i.displayId,this.memory)}measure(){let i=this.host.shadowRoot?.querySelector(".hticker"),e=i?.querySelector(".measure");if(!i||!e||!i.clientWidth)return;let t=e.scrollWidth>i.clientWidth-24;if(t!==this.runs){this.runs=t,this.host.requestUpdate();return}i.classList.contains("run")&&this.lane.start()}get mixed(){let i=this.env(),e=i.config?.design.news_band;return!!e?.enabled&&!!e.mix&&!i.night&&i.ctx?.ticker!==!1&&i.tickers.news}renderNews(){let i=this.env(),e=i.config?.design.news_band;if(!e?.enabled||i.night||i.ctx?.ticker===!1||!i.tickers.news)return u;let t=JSON.stringify(e);return t!==this.bandKey&&(this.bandKey=t,this.bandOptions={...e,variant:"ticker"}),c`<af-news class="newsband" .hass=${i.hass} .ctx=${i.ctx} .options=${this.bandOptions} .lead=${e.mix?this.homeLines():[]} @af-ticker=${r=>i.openDetail(r,r.detail)}></af-news>`}},mo=L`
  /* Behälter der Laufbänder am unteren Rand: trägt Fläche, Rand und Form; die Bänder selbst sind durchsichtig */
  .dock {
    position: absolute;
    left: 0;
    right: 0;
    bottom: 0;
    z-index: 19;
    display: flex;
    flex-direction: column;
    background: var(--af-chip);
    border-top: 1px solid var(--af-line);
  }
  /* zwei Bänder: dazwischen nur eine feine Linie */
  .dock > * + * {
    border-top: 1px solid color-mix(in srgb, var(--af-line) 45%, transparent);
  }
  .hticker {
    position: relative;
    flex: none;
    height: 38px;
    display: flex;
    align-items: center;
    justify-content: center;
    overflow: hidden;
    white-space: nowrap;
    box-sizing: border-box;
    /* Schrift genau wie das Nachrichten-Laufband: 21 px × 0,82, normales Gewicht, Zweittext-Farbe */
    color: var(--af-ink-2);
    font: 400 calc(21px * 0.82) / 1 var(--af-sans);
  }
  /* Nachrichten-Laufband: im selben Behälter unter dem Laufband für Zuhause */
  .newsband {
    position: relative;
    flex: none;
    height: 38px;
    box-sizing: border-box;
    --af-fs: 0.82;
  }
  /* Schwebend: abgerundete Karte mit Abstand zum Rand – Material, Rahmen und Schatten aus dem Stil */
  :host([ticker="float"]) .dock {
    left: 18px;
    right: 18px;
    bottom: 14px;
    border: var(--af-card-border, 1px solid var(--af-line));
    border-radius: min(var(--af-card-radius, 18px), 19px);
    -webkit-backdrop-filter: blur(18px) saturate(1.3);
    backdrop-filter: blur(18px) saturate(1.3);
    box-shadow: var(--af-card-shadow, 0 10px 30px rgba(0, 0, 0, 0.18));
    overflow: hidden;
  }
  /* Nur Linie: keine Fläche, nur ein sanfter Verlauf für die Lesbarkeit und eine feine Linie */
  :host([ticker="line"]) .dock {
    background: linear-gradient(to top, var(--af-veil) 45%, transparent);
  }
  .hticker .track {
    display: flex;
    align-items: center;
    gap: 22px;
    padding: 0 22px;
  }
  .hticker span {
    display: inline-flex;
    align-items: center;
    gap: 8px;
  }
  .hticker span.tap {
    cursor: pointer;
  }
  /* Logo der Quelle (DWD, NINA) vor dem Text – fehlt das Bild, verschwindet es einfach */
  .tk-logo {
    height: 1.25em;
    width: auto;
    max-width: 2.6em;
    object-fit: contain;
    border-radius: 0.2em;
    flex: none;
  }
  .tk-art {
    width: 1.5em;
    height: 1.5em;
    border-radius: 0.3em;
    background: var(--af-surface) center / cover no-repeat;
    flex: none;
  }
  .hticker svg,
  .hticker ha-icon {
    width: 1.1em;
    height: 1.1em;
    color: var(--af-accent);
  }
  /* Warnungen (DWD, NINA): in Warnfarbe */
  .hticker span.warn,
  .hticker span.bad {
    color: var(--af-alert);
  }
  .hticker span.bad {
    font-weight: 700;
  }
  .hticker span.warn svg,
  .hticker span.bad svg,
  .hticker span.warn ha-icon,
  .hticker span.bad ha-icon {
    color: inherit;
  }
  .hticker i {
    font-style: normal;
    color: var(--af-ink-3);
  }
  .hticker:not(.run) i:last-child {
    display: none;
  }
  .hticker .tick {
    display: flex;
    align-items: center;
    height: 100%;
    overflow: hidden;
  }
  .hticker.run {
    justify-content: flex-start;
  }
  /* läuft es, blendet nur der Text an den Rändern weich aus – der Hintergrund bleibt durchgehend wie beim Nachrichten-Laufband */
  .hticker.run .tick {
    flex: 1;
    min-width: 0;
    -webkit-mask-image: linear-gradient(to right, transparent, #000 4%, #000 96%, transparent);
    mask-image: linear-gradient(to right, transparent, #000 4%, #000 96%, transparent);
  }
  /* unsichtbare Messspur: wie breit wären alle Zeilen? */
  .hticker .measure {
    position: absolute;
    left: 0;
    visibility: hidden;
    pointer-events: none;
  }
  .hticker .measure i:last-child {
    display: none;
  }
  .hticker .lane {
    flex: none;
    will-change: transform;
  }
  .hticker .q {
    display: flex;
    align-items: center;
    gap: 22px;
  }
`;var go=["pointerdown","touchstart","wheel","keydown"],Ka,Yr=()=>location.pathname+location.search,bo=a=>{history.pushState(null,"",a),window.dispatchEvent(new CustomEvent("location-changed",{detail:{replace:!1}}))};function vo(a,i){Ka?.stop();let e=Yr(),t=i,r=document.createElement("button");r.type="button",r.setAttribute("style",["position:fixed","left:50%","bottom:calc(16px + env(safe-area-inset-bottom, 0px))","transform:translateX(-50%)","z-index:2147483647","border:0","border-radius:999px","padding:10px 18px","font:500 15px/1.2 system-ui,-apple-system,sans-serif","color:#fff","background:rgba(20,20,20,.78)","-webkit-backdrop-filter:blur(12px)","backdrop-filter:blur(12px)","box-shadow:0 6px 24px rgba(0,0,0,.25)","cursor:pointer"].join(";"));let n=()=>{r.textContent=`\u2190 ${p("Zur\xFCck zu Ambiframe")} \xB7 ${t} s`},s=()=>{t=i,n()},o=()=>{clearInterval(f);for(let h of go)window.removeEventListener(h,s,!0);window.removeEventListener("location-changed",d),window.removeEventListener("popstate",d),r.remove(),Ka?.stop===o&&(Ka=void 0)},l=()=>{o(),Yr()!==e&&bo(e)},d=()=>{Yr()===e&&o()},f=window.setInterval(()=>{t-=1,t<=0?l():n()},1e3);r.addEventListener("click",h=>{h.stopPropagation(),l()});for(let h of go)window.addEventListener(h,s,{capture:!0,passive:!0});window.addEventListener("location-changed",d),window.addEventListener("popstate",d),Ka={stop:o},n(),document.body.appendChild(r),bo(a)}var xd=a=>{let i=Array.from({length:24},()=>({w:0,h:0,s:0,l:0})),e={w:0,l:0};for(let r=0;r+3<a.length;r+=4){if(a[r+3]<128)continue;let n=wd(a[r],a[r+1],a[r+2]);if(n.l<.08||n.l>.94||n.s<.15){e={w:e.w+1,l:e.l+n.l};continue}let s=n.s*(1-Math.abs(n.l-.5)),o=i[Math.floor(n.h/15)%24];o.w+=s,o.h+=n.h*s,o.s+=n.s*s,o.l+=n.l*s}let t=[];for(let r of i.filter(n=>n.w>0).sort((n,s)=>s.w-n.w)){let n={h:r.h/r.w,s:r.s/r.w,l:r.l/r.w};if(!t.some(s=>Math.min(Math.abs(s.h-n.h),360-Math.abs(s.h-n.h))<28)&&(t.push(n),t.length===3))break}if(!t.length)return e.w?[0,1,2].map(()=>({h:0,s:0,l:e.l/e.w})):[];for(;t.length<3;)t.push({...t[0],h:(t[0].h+25*t.length)%360});return t},wd=(a,i,e)=>{a/=255,i/=255,e/=255;let t=Math.max(a,i,e),r=Math.min(a,i,e),n=(t+r)/2;if(t===r)return{h:0,s:0,l:n};let s=t-r,o=n>.5?s/(2-t-r):s/(t+r);return{h:(t===a?(i-e)/s+(i<e?6:0):t===i?(e-a)/s+2:(a-i)/s+4)*60,s:o,l:n}},Ht=(a,i,e,t=1)=>`hsl(${Math.round(a.h)} ${Math.round(Math.min(a.s,i)*100)}% ${Math.round(e*100)}% / ${t})`,yo=(a,i)=>{let[e,t,r]=a,n=i==="dark";return{"--af-accent":Ht(e,.8,n?.7:.38),"--af-bg":Ht(e,.45,n?.07:.94),"--af-cover-tint":Ht(t,.5,n?.5:.6,n?.1:.12),"--af-cover-1":Ht(e,.8,n?.45:.68,n?.42:.5),"--af-cover-2":Ht(t,.8,n?.42:.7,n?.36:.45),"--af-cover-3":Ht(r,.8,n?.4:.72,n?.32:.42)}},xo=()=>{let a=[["--af-accent","#d6a865"],["--af-bg","#0a0d0b"],["--af-cover-tint","transparent"],["--af-cover-1","transparent"],["--af-cover-2","transparent"],["--af-cover-3","transparent"]];for(let[i,e]of a)try{CSS.registerProperty({name:i,syntax:"<color>",inherits:!0,initialValue:e})}catch{}},wo=a=>new Promise(i=>{let e=new Image;/^https?:/.test(a)&&!a.startsWith(location.origin)&&(e.crossOrigin="anonymous"),e.onload=()=>{try{let t=document.createElement("canvas");t.width=t.height=48;let r=t.getContext("2d",{willReadFrequently:!0});if(!r)return i(null);r.drawImage(e,0,0,48,48);let n=xd(r.getImageData(0,0,48,48).data);i(n.length?n:null)}catch{i(null)}},e.onerror=()=>i(null),e.src=a});var ko={type:"fade",duration:2.4},kd=["--af-card-filter","--af-card-border","--af-card-rule","--af-card-shadow","--af-card-tint"],$d={solid:{"--af-card":"color-mix(in srgb, var(--af-ink) 7%, var(--af-bg))","--af-card-filter":"none","--af-card-border":"1px solid var(--af-line)","--af-card-rule":"1px solid var(--af-line)"},glass:{"--af-card":"color-mix(in srgb, var(--af-bg) 40%, transparent)","--af-card-filter":"blur(22px) saturate(1.4)","--af-card-border":"1px solid color-mix(in srgb, var(--af-ink) 14%, transparent)","--af-card-rule":"1px solid color-mix(in srgb, var(--af-ink) 22%, transparent)","--af-card-shadow":"0 14px 40px rgba(0, 0, 0, 0.18)"},outline:{"--af-card":"transparent","--af-card-filter":"none","--af-card-border":"1.5px solid color-mix(in srgb, var(--af-ink) 24%, transparent)","--af-card-rule":"1.5px solid color-mix(in srgb, var(--af-ink) 24%, transparent)","--af-card-shadow":"none","--af-card-tint":"transparent"},none:{"--af-card":"transparent","--af-card-filter":"none","--af-card-border":"none","--af-card-rule":"none","--af-card-shadow":"none","--af-card-tint":"transparent"}},mt=a=>[...new Set([a.entity,...a.entities??[]].filter(i=>!!i))],Ke=a=>{let i=a?.state==="playing"?a.attributes.media_title:void 0;return i?`${i}|${a.attributes.media_artist??""}`:""},Td=a=>({entity_id:a,state:"playing",attributes:{friendly_name:"K\xFCche",media_title:"Harvest Moon",media_artist:"Neil Young",media_album_name:"Harvest Moon",media_duration:303,media_position:74,media_position_updated_at:new Date().toISOString()},last_changed:new Date().toISOString(),last_updated:new Date().toISOString()}),$o=a=>`${Math.floor(a/60)}:${String(Math.floor(a%60)).padStart(2,"0")}`,Md={id:"__nacht",name:"Nacht",duration:60,background:{type:"none"},palette:"night",widgets:[{id:"uhr",type:"clock",x:3,y:3,w:6,h:2,options:{align:"center",valign:"end"}},{id:"datum",type:"date",x:3,y:5,w:6,h:1,options:{align:"center"}}]},yi=a=>{try{return localStorage.getItem(a)}catch{return null}},gt=(a,i)=>{try{localStorage.setItem(a,i)}catch{}},_d=30,fe=a=>ne(a?wt[a]??a:void 0),Qr=()=>window.fully,To=()=>{try{Qr()?.turnScreenOn?.()}catch{}},Sd=()=>{if(document.getElementById("af-fade"))return;let a=document.createElement("style");a.id="af-fade",a.textContent="::view-transition-old(root),::view-transition-new(root){animation-duration:1.6s;animation-timing-function:ease}",document.head.append(a)},Mo=["fade","blur","slide","zoom","flip","curtain","circle","rise"],zd=(a,i,e)=>{let t=a.background??{type:"none"},r=i.background??{type:"none"};if(a.id===i.id||t.type!==r.type||t.color!==r.color||t.type==="camera"||a.palette!==i.palette)return;let n=Vr(a.widgets??[],e),s=Vr(i.widgets??[],e),o=(h,m)=>m[h.id]?JSON.stringify([h.type,h.options??{},h.look??{},m[h.id]]):"",l=new Map((a.widgets??[]).map(h=>[o(h,n),h.id]).filter(([h])=>h)),d=new Set,f=new Set;for(let h of i.widgets??[]){let m=l.get(o(h,s));m&&(d.add(m),f.add(h.id),l.delete(o(h,s)))}return f.size?{prev:d,next:f}:void 0},Ed=(a,i)=>a.also?a.also.id===i.id?{ev:a.ev,also:a.also}:{ev:a.also,also:i}:{ev:a.ev,also:i},Cd=()=>{let a=navigator.deviceMemory;return a!==void 0?a<=2:(navigator.hardwareConcurrency||8)<=4},Ad=".effect, .ov:not(.control), .camfull, .pip, .mcard, .mmini, .chips > .chip:not(.clear), .toast",Xr=a=>[`pos-${a.mini_position??"bottom-right"}`,a.mini_size?`size-${a.mini_size}`:"",a.mini_background==="none"?"bare":"",a.mini_layout&&a.mini_layout!=="card"?`lay-${a.mini_layout}`:""].join(" "),_o=["pip","mcard","notice","alarm","chip"],Dd=90,It=class It extends we{constructor(){super(...arguments);this.streamMode=!1;this.shift=[0,0];this.shiftStep=0;this.effFor="";this.preview=!1;this.still=!1;this.eink=!1;this.fixedPage=null;this.speed=1;this.theme="ruhig";this.mode="dark";this.orient="landscape";this.grid=ja.landscape;this.evening=!1;this.dimming=!1;this.paused=!1;this.ringFor="";this.layers=[];this.chips=[];this.chipsOpen=!1;this.history=[];this.historyLoaded="";this.historyOpen=!1;this.historyFilter="all";this.miniKey="";this.miniSince=0;this.miniShown=!1;this.controlOpen=!1;this.menu=!1;this.menuPages=!1;this.guest=!1;this.kids=!1;this.swallowTap=!1;this.muteUntil=Number(yi("ambiframe-mute-until")??0);this.controlLeft=0;this.scale=1;this.night=!1;this.started=!1;this.idx=-1;this.seq=0;this.layerSeq=0;this.coverGen=0;this.lastMediaKey="";this.lastMediaAt=0;this.mediaShown=new Map;this.lastFired=new Map;this.forecasts=new ia;this.photos=new aa(()=>this.hass,()=>this.config?.photos);this.screenOff=!1;this.onVideoEnd=e=>{let t=e.composedPath().find(r=>r.tagName==="AF-PAGE");this.paused||this.takeover||this.fixedPage||t?.page?.id!==this.currentPageId||!this.waitsForVideo(t?.page)||(clearTimeout(this.rotationTimer),this.next())};this.camPoster=new Map;this.dock=new Ga(this,()=>({hass:this.hass,config:this.config,ctx:this.ctx,displayId:this.display?.id,homeOn:this.display?.home_ticker!==!1,night:this.night,tickers:this.pageTickers,detailOn:this.detailOn,openDetail:(e,t)=>this.openTickerDetail(e,t)}));this.sharedHistory=!1;this.onAction=async e=>{let{action:t}=e.detail,r=this.hass,n=s=>s?r?.states[s]?.attributes.friendly_name??s:"";if(this.preview){this.showToast(`${p("Vorschau")}: ${t.action}${t.entity?` \xB7 ${n(t.entity)}`:t.page?` \xB7 ${t.page}`:""}`);return}if(!(t.confirm&&!await this.confirmFirst(typeof t.confirm=="string"?t.confirm:p("{name} \u2013 wirklich?",{name:n(t.entity)||p("Aktion")}))))try{switch(t.action){case"toggle":if(!t.entity||!r)return;await r.callService("homeassistant","toggle",{entity_id:t.entity}),this.showToast(`${n(t.entity)} umgeschaltet`);break;case"perform":{let[s,o]=(t.perform??"").split(".");if(!s||!o||!r)return;await r.callService(s,o,{...t.data??{},...t.entity?{entity_id:t.entity}:{}}),this.showToast(t.title??(n(t.entity)||p("Erledigt")));break}case"more_info":t.entity&&this.dispatchEvent(new CustomEvent("hass-more-info",{detail:{entityId:t.entity},bubbles:!0,composed:!0}));break;case"page":t.page&&this.showPage(t.page);break;case"popup":clearTimeout(this.popupTimer),this.popup={action:t,seq:++this.seq},this.popupTimer=window.setTimeout(()=>this.closePopup(),(t.timeout??30)*1e3);break;case"pause":if(!r||!this.display)return;await r.callWS({type:"ambiframe/display/pause",display_id:this.display.id,paused:!this.paused}),this.showToast(this.paused?p("Weiter geht's"):p("Angehalten"));break;case"dashboard":this.openControl();break}}catch(s){this.showToast(p("Fehlgeschlagen: {error}",{error:String(s?.message??s)}),!0)}};this.touchControl=()=>{this.controlOpen&&(this.controlLeft=this.display?.control.idle??60,clearInterval(this.controlTimer),this.controlTimer=window.setInterval(()=>{this.controlLeft-=1,this.controlLeft<=0&&this.closeControl()},1e3))};this.onPress=e=>{clearTimeout(this.pressTimer);let t=e.composedPath().find(n=>n.classList&&!n.classList.contains("ask")&&_o.some(s=>n.classList.contains(s)));if(t&&!this.preview){let n=_o.find(s=>t.classList.contains(s));this.swipe={el:n==="notice"?t.querySelector(".box")??t:t,kind:n,x:e.clientX,y:e.clientY,dx:0}}!this.touchable||this.menu||this.alarm||this.controlOpen||this.popup||this.tickerDetail||this.ask||e.composedPath().some(n=>n.classList&&["act","nav","mmini","mcard","pip","camfull","chip","ov"].some(s=>n.classList.contains(s)))||(this.pressAt={x:e.clientX,y:e.clientY},this.pressTimer=window.setTimeout(()=>{this.swallowTap=!0,this.openMenu()},700))};this.onPressMove=e=>{this.pressAt&&Math.hypot(e.clientX-this.pressAt.x,e.clientY-this.pressAt.y)>12&&clearTimeout(this.pressTimer);let t=this.swipe;if(!t)return;let r=e.clientX-t.x;!t.dx&&Math.abs(e.clientY-t.y)>Math.abs(r)||(t.dx=r,t.el.style.transition="none",t.el.style.transform=`translateX(${r}px)`,t.el.style.opacity=String(Math.max(.2,1-Math.abs(r)/320)))};this.onPressEnd=()=>{clearTimeout(this.pressTimer),this.pressAt=void 0;let e=this.swipe;if(this.swipe=void 0,!e||Math.abs(e.dx)<8)return;this.swallowTap=!0;let t=()=>{Object.assign(e.el.style,{transition:"",transform:"",opacity:""})};if(Math.abs(e.dx)<Dd)return t();e.kind==="pip"?this.closePip():e.kind==="mcard"?this.closeMedia():e.kind==="notice"?this.closeNotice():e.kind==="alarm"?this.closeAlarm():e.kind==="chip"&&this.removeChip(e.el.dataset.id??""),t()}}get config(){return this.effConfig}set config(e){if(e===this.rawConfig)return;let t=this.effConfig;this.rawConfig=e,this.effConfig=Sr(e,this.displayId),this.effFor=`${this.displayId}`,this.requestUpdate("config",t)}get display(){return this.config?.displays.find(e=>e.id===this.displayId)??this.config?.displays[0]}pageById(e){return this.config?.pages.find(t=>t.id===e)}connectedCallback(){super.connectedCallback(),xo(),/Home ?Assistant\//.test(navigator.userAgent)&&this.setAttribute("app",""),this.resize=new ResizeObserver(()=>this.measure()),this.resize.observe(this),this.mediaPoll=window.setInterval(()=>this.mediaTick(),15e3),this.miniTicker=window.setInterval(()=>{(this.nowPlaying()||this.miniShown||this.config?.design.home_ticker?.length)&&this.requestUpdate(),this.pruneChips()},5e3),this.started&&this.restart()}disconnectedCallback(){super.disconnectedCallback(),this.resize?.disconnect(),this.historyUnsub?.then(e=>e()).catch(()=>{}),this.historyUnsub=void 0;for(let e of[this.menuTimer,this.pressTimer,this.rotationTimer,this.alarmTimer,this.pipTimer,this.noticeTimer,this.takeoverTimer,this.mediaTimer,this.mediaQueue,this.popupTimer,this.tickerDetailTimer,this.toastTimer])clearTimeout(e);for(let e of[this.shiftTimer,this.controlTimer,this.mediaTicker,this.mediaPoll,this.miniTicker,this.ringTimer])clearInterval(e)}measure(){let e=this.offsetWidth,t=this.offsetHeight;if(!e||!t)return;let r=e/t,n=this.forceOrientation??this.display?.orientation,s=n==="portrait"||n==="landscape"?n:r<1?"portrait":"landscape",o=po(s,r),l=qn(o,Wn(this.theme)),d=Math.min(e/l.w,t/l.h);s!==this.orient&&(this.orient=s),(l.w!==this.grid.w||l.h!==this.grid.h||l.padX!==this.grid.padX)&&(this.grid=l),d>0&&Math.abs(d-this.scale)>5e-4&&(this.scale=d)}update(e){let t=this.shadowRoot,r=t&&this.started&&!this.preview?[...t.querySelectorAll(Ad)].filter(n=>!n.classList.contains("leaving")).map(n=>[n,n.parentElement]):[];super.update(e);for(let[n,s]of r)n.isConnected||!s?.isConnected||(n.querySelectorAll("af-camera-view").forEach(o=>o.remove()),n.classList.add("leaving"),s.prepend(n),window.setTimeout(()=>n.remove(),500))}willUpdate(e){if(e.has("displayId")&&this.effFor!==`${this.displayId}`&&(e.has("config")||e.set("config",this.effConfig),this.effConfig=Sr(this.rawConfig,this.displayId),this.effFor=`${this.displayId}`),pn(Qa(this.config?.design.language,this.hass?.language)),(e.has("config")||e.has("forceOrientation")||e.has("displayId"))&&this.measure(),e.has("hass")){this.forecasts.setHass(this.hass);let d=e.get("hass");d&&this.hass&&this.started&&this.processChanges(d,this.hass)}let t=this.display,r=this.config?.design,n=Un(t?.theme??r?.theme);n.theme==="saisonal"&&(n.theme=mr(new Date));let s=this.theme!==n.theme;if(this.theme=n.theme,s&&this.measure(),this.eink=!!Re.find(d=>d.id===n.theme)?.still,e.has("config")||e.has("preview")||e.has("still")||e.has("displayId")||e.has("streamMode")||e.has("eink")){let d=r?.ambient,f={type:this.still||this.eink?"none":d?.type??Re.find(g=>g.id===n.theme)?.ambient??"none",strength:d?.strength??1,speed:d?.speed??"slow",color:d?.color,weather:d?.weather},h=!this.streamMode&&!this.eink&&(t?.ticker??t?.profile!=="tv"),m=Re.find(g=>g.id===n.theme);this.ctx=this.config?{forecasts:this.forecasts,config:this.config,preview:this.preview,ambient:f,displayId:t?.id,ticker:h,tiles:!!m?.tiles,flap:!!m?.flap,still:this.still||this.eink,gap:this.config.design?.gap,theme:this.theme}:void 0,e.has("config")&&this.photos.reload()}this.applyMode(n.light),(e.has("hass")||e.has("config"))&&this.watchCover(),this.updateShift();let o=t?.night?.entity,l=!!o&&this.hass?.states[o]?.state==="on";if(!this.started&&this.hass&&this.config&&t)this.started=!0,this.night=l,this.restart();else if(this.started&&this.fixedPage&&e.has("config")&&!e.has("fixedPage")&&l===this.night){let d=this.pageById(this.fixedPage);d&&(this.layers=this.layers.map(f=>f.leaving?f:{...f,page:d}))}else this.started&&(l!==this.night||e.has("config")||e.has("fixedPage")||e.has("displayId"))&&(this.night=l,this.restart())}applyMode(e){let t=this.config?.design,r=this.hass?.states["sun.sun"]?.state==="below_horizon",n=this.display?.mode??t?.mode??(e?"light":"auto"),s=this.modeOverride??(n==="auto"?r?"dark":"light":n),o=t?.evening!=="off"&&r&&s==="dark";if(s===this.mode){this.modeTimer||(this.evening=o);return}if(!this.started||this.preview){clearTimeout(this.modeTimer),this.modeTimer=void 0,this.dimming=!1,this.mode=s,this.evening=o;return}if(this.modeTimer)return;let l=document;if(l.startViewTransition&&!this.eink&&!matchMedia("(prefers-reduced-motion: reduce)").matches){Sd(),this.modeTimer=-1,l.startViewTransition(async()=>{this.mode=s,this.evening=o,await this.updateComplete}),window.setTimeout(()=>this.modeTimer=void 0,2e3);return}this.dimming=!0,this.modeTimer=window.setTimeout(()=>{this.modeTimer=void 0,this.dimming=!1,this.requestUpdate(),this.mode=s,this.evening=o},1600)}updateScreenOff(){let e=this.display?.screen_off?.away??[],t=s=>!["home","unknown","unavailable",void 0].includes(this.hass?.states[s]?.state),r=!this.preview&&!this.streamMode&&e.length>0&&e.every(t)&&!this.alarm&&!this.pip&&!this.takeover;if(r===this.screenOff)return;this.screenOff=r,this.toggleAttribute("asleep",r);let n=window.fully;try{r?n?.turnScreenOff?.(!0):n?.turnScreenOn?.()}catch{}}updated(){this.updateScreenOff(),this.subscribeHistory();let e=this.eink?"bar":Bn(this.theme,this.display?.design?.ticker_look??this.config?.design.ticker_look);this.dock.afterUpdate(e);let t=this.config?.design,r=(x,_)=>_?this.style.setProperty(x,_):this.style.removeProperty(x),n=this.hass?.themes,s=Hn(n,In(this.theme,this.display?.design?.ha_theme??t?.ha_theme,n),this.mode),o={...s.colors,...t?.accent&&{accent:t.accent},...Rn[t?.palette??""]?.[this.mode],...t?.colors?.[this.mode]},l=(x,_)=>x?`color-mix(in srgb, ${x} ${_}%, transparent)`:void 0,d=this.kids&&this.display?.kids_text_size||(this.display?.text_size??t?.text_size??"normal");r("--af-fs",d==="large"?"1.15":d==="xlarge"?"1.3":d==="far"?"1.6":void 0),r("--af-far",d==="far"?"1":void 0);for(let[x,_]of Object.entries(Fn(Ii(t,void 0,this.theme))))r(x,_);let f=(this.display?.contrast??t?.contrast)==="high";r("--af-c2",f?"0.9":void 0),r("--af-c3",f?"0.72":void 0);let h=o.ink??(f?"var(--af-ink)":void 0);r("--af-accent",o.accent??t?.accent),r("--af-accent-soft",l(o.accent??t?.accent,14)),r("--af-bg",o.bg),r("--af-bg-art",o.bg?"none":void 0),r("--af-ink",o.ink),r("--af-ink-2",l(h,f?86:66)),r("--af-ink-3",l(h,f?66:40)),r("--af-line",l(h,f?20:12)),r("--af-surface",l(o.ink,5));let m=t?.card_style?$d[t.card_style]:{},g=t?.card_style==="outline"||t?.card_style==="none";for(let x of kd)r(x,m[x]);r("--af-card",o.card&&!g?l(o.card,Number(o.card_opacity??100)):m["--af-card"]),r("--af-good",o.good),r("--af-alert",o.alert),r("--af-cold",o.cold),r("--af-warn",s.warn),r("--af-card-radius",t?.radius!=null?`${t.radius}px`:s.radius),r("--af-display",G(t?.fonts?.display)||s.font);let v=Re.find(x=>x.id===this.theme),y=t?.fonts?.display||t?.fonts?.text,k=v?.shared["num-font"]?"":br(G(t?.fonts?.display)||v?.shared.display);r("--af-sans",y?[k,G(t?.fonts?.text)||v?.shared.sans].filter(Boolean).join(", "):s.font),r("--af-sans-plain",y?G(t?.fonts?.text)||v?.shared.sans:s.font);let C=t?.palette==="tagesverlauf"&&!this.eink?On(new Date):void 0,T=this.eink?void 0:this.coverPal??(C===void 0?void 0:[0,30,-30].map(x=>({h:(C+x+360)%360,s:.6,l:.5}))),z=T?yo(T,this.mode):{};for(let x of["--af-cover-tint","--af-cover-1","--af-cover-2","--af-cover-3"])r(x,z[x]);z["--af-accent"]&&r("--af-accent",z["--af-accent"]),z["--af-bg"]&&r("--af-bg",z["--af-bg"]),hs(this.renderRoot,t?.css)}watchCover(){let e=this.config?.design,t=this.hass?.states??{},r=e?.cover_players?.length?e.cover_players:Object.keys(t).filter(o=>o.startsWith("media_player.")),n=e?.cover_colors?r.map(o=>t[o]).find(o=>o?.state==="playing"&&o.attributes.entity_picture)?.attributes.entity_picture:void 0;if(typeof n=="string"){if(clearTimeout(this.coverClear),this.coverClear=void 0,n===this.coverUrl)return;this.coverUrl=n;let o=++this.coverGen;wo(n).then(l=>{o!==this.coverGen||!l||(this.coverPal=l,this.requestUpdate())});return}if(!this.coverPal||this.coverClear)return;let s=()=>{this.coverPal=this.coverUrl=this.coverClear=void 0,this.coverGen++,this.requestUpdate()};e?.cover_colors?this.coverClear=window.setTimeout(s,15e3):s()}transitionFor(e){let t={...ko,...this.config?.design.transition,...this.display?.transition,...e.transition},r=Math.max(.2,Math.min(10,Number(t.duration)||ko.duration));return this.eink?{type:"fade",duration:0}:(t.type==="random"&&(t.type=Mo[Math.floor(Math.random()*Mo.length)]),t.type==="blur"&&(Cd()||this.streamMode)&&(t.type="fade"),{type:t.type??"fade",duration:this.preview?Math.min(.5,r):r})}restart(){clearTimeout(this.takeoverTimer),this.takeover=void 0,this.idx=-1,this.next()}waitsForVideo(e){return!!e&&!this.ctx?.still&&e.widgets.some(t=>t.type==="newsvideo"&&t.options?.until_end)}pageMs(e,t){return this.waitsForVideo(e)?It.VIDEO_MAX_MS*this.speed:(t??e.duration??30)*1e3*this.speed}replay(){let e=this.layers.filter(t=>!t.leaving).at(-1)?.page;e&&this.show(e)}next(){this.step(1)}prev(){this.step(-1)}browse(e){this.step(e,_d)}step(e,t){clearTimeout(this.rotationTimer);let r=this.display;if(!r||this.takeover)return;if(this.fixedPage){let o=this.pageById(this.fixedPage);o&&this.show(o);return}if(this.night){this.show(this.pageById(r.night?.page)??Md);return}let n=r.playlist,s={display:r.id,orientation:this.orient};for(let o=0;o<n.length;o++){this.idx=(((this.idx<0&&e<0?0:this.idx)+e)%n.length+n.length)%n.length;let l=n[this.idx],d=this.pageById(l.page);if(d&&this.pageAllowed(d)&&Mt(this.hass,l.show_if,s)&&Mt(this.hass,d.show_if,s)){this.show(d,e<0),this.paused?this.pausedPage=d.id:this.rotationTimer=window.setTimeout(()=>this.next(),t!==void 0?t*1e3*this.speed:this.pageMs(d,l.duration));return}}this.rotationTimer=window.setTimeout(()=>this.next(),6e4)}get currentPageId(){return this.layers.filter(e=>!e.leaving).at(-1)?.page.id}get busy(){return!!(this.alarm||this.pip||this.notice||this.takeover||this.media||this.controlOpen||this.popup||this.tickerDetail||this.ask)}showPage(e){let t=this.pageById(e);if(!t)return;clearTimeout(this.rotationTimer),clearTimeout(this.takeoverTimer),this.takeover=void 0;let r=this.display?.playlist??[],n=r.findIndex(s=>s.page===e);n>=0&&(this.idx=n),this.show(t),this.paused?this.pausedPage=e:this.rotationTimer=window.setTimeout(()=>this.next(),this.pageMs(t,n>=0?r[n].duration:void 0))}pageAllowed(e){return(this.guest||this.kids)&&e.private?!1:!this.kids||e.kids===!0||!this.config?.pages.some(t=>t.kids)}setKids(e){if(e===this.kids)return;this.kids=e,this.requestUpdate();let t=this.pageById(this.currentPageId);e&&t&&!this.pageAllowed(t)&&!this.fixedPage&&this.next()}setGuest(e){e!==this.guest&&(this.guest=e,this.requestUpdate(),e&&this.pageById(this.currentPageId)?.private&&!this.fixedPage&&this.next())}control(e){let t=e.action??"next";t==="next"||t==="prev"?this.browse(t==="next"?1:-1):t==="pause"?this.togglePause():t==="page"&&e.page&&this.showPage(e.page),To()}async togglePause(){!this.hass||!this.display||(await this.hass.callWS({type:"ambiframe/display/pause",display_id:this.display.id,paused:!this.paused}).catch(()=>{}),this.showToast(this.paused?p("Weiter geht's"):p("Angehalten")))}setPaused(e){if(e===this.paused)return;if(this.paused=e,this.requestUpdate(),clearTimeout(this.rotationTimer),e){this.pausedPage=this.currentPageId;return}if(this.pausedPage=void 0,this.takeover||this.night||this.fixedPage)return;let t=this.pageById(this.currentPageId);this.rotationTimer=window.setTimeout(()=>this.next(),(t?.duration??30)*1e3*this.speed)}async loadPhoto(){let e=await this.photos.next(),t=e?await ra(e.url):null;return e&&!t&&(this.photos.reload(),e=await this.photos.next(),t=e?await ra(e.url):null),e&&t?{photo:e,size:t}:null}async show(e,t=!1){let r=++this.layerSeq,n=null;if(e.background?.type==="photo"){let m=(this.pendingPhoto&&Date.now()-this.pendingPhoto.at<3e5?this.pendingPhoto:void 0)??await this.loadPhoto();this.pendingPhoto=void 0,n=m?.photo??null;let g=this.config?.photos?.portrait??"pair",v=this.getBoundingClientRect();if(m&&n&&g!=="fill"&&Lr(m.size)&&v.width>v.height){let y=g==="pair"?await this.loadPhoto():null;y&&Lr(y.size)&&y.photo.url!==n.url?n={...n,pair:y.photo.url,credit:[n.credit,y.photo.credit].filter(Boolean).join(" \xB7 ")}:(this.pendingPhoto=y&&y.photo.url!==n.url?{...y,at:Date.now()}:void 0,n={...n,fit:!0})}}if(r!==this.layerSeq)return;let s=this.transitionFor(e),o=this.layers.filter(h=>!h.leaving).at(-1),l=o&&(s.type==="fade"||s.type==="blur")&&s.duration?zd(o.page,e,this.orient):void 0,d=Math.round(s.duration*.62*100)/100,f={key:r,page:e,photo:n,leaving:!1,trans:s,delay:d,at:performance.now()+d*1e3,back:t,keep:l?.next};this.layers=[...this.layers.filter(h=>!h.leaving).map(h=>({...h,leaving:!0,trans:s,back:t,keep:h===o?l?.prev:void 0})),f],window.setTimeout(()=>{this.layers=this.layers.filter(h=>!h.leaving||h.key>r)},s.duration*1e3+150),window.setTimeout(()=>{this.layers=this.layers.map(h=>h.key===r?{...h,delay:0}:h)},d*1e3+8e3),this.dispatchEvent(new CustomEvent("af-page",{detail:e.id,bubbles:!0,composed:!0}))}eventsForDisplay(){let e=this.display;return!e||!this.config?[]:this.config.events.filter(t=>t.enabled!==!1&&(e.events==="all"||e.events.includes(t.id))&&(!t.displays||t.displays.includes(e.id)))}processChanges(e,t){if(this.fixedPage)return;for(let n of this.eventsForDisplay())for(let s of mt(n)){let o=e.states[s],l=t.states[s];if(n.kind==="media"){let d=Ke(l);d&&d!==Ke(o)&&this.fire(n,o,l);continue}if(!(!o||!l||o.state===l.state)){if(no(n,o,l)){this.fire(n,o,l);continue}n.to!=="*"&&(n.kind==="info"&&n.from&&l.state===n.from&&n.reminder_clear!==!1&&this.removeChip(n.id),this.alarm?.ev.id===n.id&&l.state!==n.to&&this.holdAlarm(),this.takeover?.ev.id===n.id&&l.state!==n.to&&this.checkTakeover())}}let r=this.pip?.ev.text;if(this.pip&&r&&t.states[r]!==e.states[r]){let n=this.eventText(this.pip.ev,t);n&&(this.pip={...this.pip,text:n})}}fire(e,t,r){if(e.only_home&&!Object.values(this.hass?.states??{}).some(o=>o.entity_id.startsWith("person.")&&o.state==="home")||!Mt(this.hass,e.show_if,{display:this.display?.id,orientation:this.orient}))return;if(e.kind==="control")return this.control(e);if(e.kind==="page"&&e.page&&this.pageById(e.page)&&!this.pageAllowed(this.pageById(e.page))||this.kids&&(e.kids??e.kind!=="live")===!1)return;let n=this.inQuiet(e);if(n&&e.quiet_action==="skip")return;let s=e.at_night??e.kind==="alarm";if(this.night&&!s){e.kind==="info"&&(this.addChip(e,new Date),this.remember(e));return}if(!(e.kind==="live"&&this.snoozed(e.id))){if(e.kind!=="media"&&this.remember(e),e.sound&&e.kind!=="media"&&!n&&!this.displayMuted()&&this.ring(e),e.kind==="media"){r&&(e.style!=="mini"||e.mini_full)&&this.queueMedia(e,r.entity_id);return}if((e.kind==="alarm"||e.kind==="live")&&e.camera&&!(this.pip?.ev.id===e.id||this.alarm?.ev.id===e.id)&&this.fetchPoster(e),e.kind==="alarm")this.openAlarm(e);else if(e.kind==="live"){let o=this.pip?.ev.id===e.id,l=this.lastFired.get(e.id)??0;if(!o&&e.cooldown&&Date.now()-l<e.cooldown*1e3)return;this.lastFired.set(e.id,Date.now()),this.openPip(e)}else if(e.kind==="page"){if(!this.openTakeover(e))return}else if(e.kind==="effect")this.openEffect(e);else{let o=r?new Date(r.last_changed):new Date,l=t&&r?o.getTime()-new Date(t.last_changed).getTime():void 0,d=e.cost?parseFloat(this.hass?.states[e.cost]?.state??""):NaN;this.openNotice(e,o,l,Number.isFinite(d)&&d>0?d:null)}To()}}eventText(e,t=this.hass){if(!e.text)return"";let r=t?.states[e.text],n=e.text_attribute?r?.attributes[e.text_attribute]:r?.state;return n==null||n==="unknown"||n==="unavailable"?"":String(n)}inQuiet(e){return!!(e.quiet?.after||e.quiet?.before)&&Ve(this.hass,{condition:"time",after:e.quiet.after,before:e.quiet.before})}displayMuted(){if(Date.now()<this.muteUntil)return!0;let e=this.display?.sound;return e?e.mute?!0:!!(e.quiet?.after||e.quiet?.before)&&Ve(this.hass,{condition:"time",after:e.quiet.after,before:e.quiet.before}):!1}volumeFor(e){return(e.volume??70)*(this.display?.sound?.volume??100)/100}showing(e){return[this.alarm?.ev,this.pip?.ev,this.notice?.ev,this.takeover?.ev].some(t=>t?.id===e.id)}ring(e){clearInterval(this.ringTimer),this.ringFor=e.id;let t=()=>{oo(e.sound,this.volumeFor(e),{hass:this.hass,library:this.config?.sounds})};t();let r=e.sound_repeat??(e.sound==="alarm"&&e.kind==="alarm"?"loop":"once");if(r==="once")return;let n=r==="loop"?1/0:Number(r)-1,s=Date.now()+12e4;this.ringTimer=window.setInterval(()=>{if(n<=0||Date.now()>s||r==="loop"&&!this.showing(e)){clearInterval(this.ringTimer);return}n-=1,t()},(e.sound_interval??4)*1e3)}testEvent(e){let t=this.config?.events.find(r=>r.id===e);if(t){if(t.kind==="control")return this.control(t);if(t.sound&&t.kind!=="media"&&this.ring(t),t.kind==="info")this.openNotice(t,new Date,102*6e4,.63);else if(t.kind==="live")this.openPip(t);else if(t.kind==="page")this.openTakeover(t,!0);else if(t.kind==="effect")this.openEffect(t);else if(t.kind==="media"){let r=mt(t).find(n=>Ke(this.hass?.states[n]));this.openMedia(t,r??mt(t)[0]??"media_player.demo",{force:!0,demo:!r})}else this.openAlarm(t)}}openEffect(e){this.eink||(clearTimeout(this.effectTimer),this.effect={ev:e,seq:++this.seq},this.effectTimer=window.setTimeout(()=>{this.effect=void 0,this.requestUpdate()},this.secs(e.duration??30)*1e3),this.requestUpdate())}renderEffect(){let e=this.effect;if(!e)return u;let t=e.ev.title??"";return c`<div class="effect ${t?"titled":""}" @click=${()=>(this.effect=void 0,this.requestUpdate())}>
      <af-ambient .type=${e.ev.effect??"confetti"} .strength=${3} .speed=${"normal"}></af-ambient>
      ${t?c`<div class="effect-title display">${t}${e.ev.where?c`<small>${e.ev.where}</small>`:u}</div>`:u}
    </div>`}secs(e){return Math.max(3,e*this.speed)}fetchPoster(e){if(!e.camera||!this.hass?.callWS)return;this.camPoster.delete(e.id);let t=Date.now()-7e4,r=[1500,3500,6e3],n=async s=>{try{let l=(await this.hass.callWS({type:"ambiframe/doorlog"})).find(d=>d.event===e.id&&Date.parse(d.at)>=t);if(l){this.camPoster.set(e.id,l.url),this.requestUpdate();return}}catch{return}s+1<r.length&&window.setTimeout(()=>{n(s+1)},r[s+1]-r[s])};window.setTimeout(()=>{n(0)},r[0])}openAlarm(e){this.closePip(),this.closeMedia();let t=this.secs(e.max??120);this.alarm={ev:e,at:new Date,secs:t,seq:++this.seq},clearTimeout(this.alarmTimer),this.alarmTimer=window.setTimeout(()=>this.closeAlarm(),t*1e3)}holdAlarm(){if(!this.alarm)return;let e=this.secs(this.alarm.ev.hold_after??30);this.alarm={...this.alarm,secs:e,seq:++this.seq},clearTimeout(this.alarmTimer),this.alarmTimer=window.setTimeout(()=>this.closeAlarm(),e*1e3)}closeAlarm(){clearTimeout(this.alarmTimer),this.alarm&&this.ringFor===this.alarm.ev.id&&(this.alarm.ev.sound_repeat??(this.alarm.ev.sound==="alarm"?"loop":"once"))!=="once"&&(clearInterval(this.ringTimer),lo()),this.alarm=void 0}openPip(e){if(this.alarm)return;this.media?.style==="card"&&this.closeMedia();let t=this.secs(e.duration??30),r=this.pip?.ev.id===e.id?this.pip.text:e.text_attribute&&this.eventText(e)||p("Bewegung erkannt");if(this.pip&&this.pip.ev.id!==e.id&&this.pip.ev.kind==="live"){if(this.pip={...this.pip,...Ed(this.pip,e)},!this.pip.full&&(e.both_full||this.pip.ev.both_full))return this.fullPip(e.duration??30);this.pip.full||(clearTimeout(this.pipTimer),this.pipTimer=window.setTimeout(()=>this.closePip(),t*1e3));return}if(this.pip?.full&&this.pip.ev.id===e.id){this.pip={...this.pip,text:r};return}if(this.pip={ev:e,at:new Date,secs:t,seq:++this.seq,text:r,also:this.pip?.ev.id===e.id?this.pip.also:void 0},clearTimeout(this.pipTimer),e.open_full)return this.fullPip();this.pipTimer=window.setTimeout(()=>this.closePip(),t*1e3)}fullPip(e=0){let t=this.pip;if(!t)return;let r=Number(t.ev.full_duration)||e,n=r>0?this.secs(r):0;this.pip={...t,full:!0,secs:n,seq:++this.seq},clearTimeout(this.pipTimer),n&&(this.pipTimer=window.setTimeout(()=>this.closePip(),n*1e3))}closePip(){clearTimeout(this.pipTimer),this.pip=void 0}openNotice(e,t,r,n){let s=this.secs(e.duration??60);this.notice={ev:e,at:t,secs:s,seq:++this.seq,duration:r,cost:n},clearTimeout(this.noticeTimer),this.noticeTimer=window.setTimeout(()=>{this.addChip(e,t),this.closeNotice()},s*1e3)}closeNotice(){clearTimeout(this.noticeTimer),this.notice=void 0}openTakeover(e,t=!1){let r=this.pageById(e.page);if(!r)return!1;let n=Date.now(),s=this.takeover?.ev.id===e.id;return!s&&!t&&e.cooldown&&n-(this.lastFired.get(e.id)??0)<e.cooldown*1e3*this.speed?!1:(clearTimeout(this.rotationTimer),this.takeover={ev:e,firstAt:s?this.takeover.firstAt:n,lastAt:n,test:t},this.layers.find(o=>!o.leaving)?.page.id!==r.id&&this.show(r),this.checkTakeover(),!0)}checkTakeover(){let e=this.takeover;if(clearTimeout(this.takeoverTimer),!e)return;let{ev:t}=e,r=Date.now(),n=d=>d*1e3*this.speed,s=e.firstAt+n(t.max??600),o=e.test?[]:mt(t).map(d=>this.hass?.states[d]).filter(d=>!!d),l;if(o.some(d=>d.state===t.to))l=s;else{let d=Math.max(e.lastAt,...o.map(f=>new Date(f.last_changed).getTime()));l=Math.min(s,Math.max(e.lastAt+n(t.duration??60),d+n(t.hold_after??0)))}l-r<50?this.closeTakeover():this.takeoverTimer=window.setTimeout(()=>this.checkTakeover(),l-r)}closeTakeover(){let e=this.takeover;if(!e)return;clearTimeout(this.takeoverTimer),this.lastFired.set(e.ev.id,Date.now()),this.takeover=void 0;let t=this.paused?this.pageById(this.pausedPage):void 0;t?this.show(t):this.next()}queueMedia(e,t){clearTimeout(this.mediaQueue),this.mediaQueue=window.setTimeout(()=>{this.openMedia(e,t)},1500)}async openMedia(e,t,r={}){if(!r.force&&(this.alarm||this.notice||this.controlOpen))return;let n=e.style==="fullscreen"||e.style==="mini"&&e.mini_full?"fullscreen":"card";if(n==="card"&&this.pip&&!r.force)return;let s=r.demo?Td(t):void 0,o=Ke(this.hass?.states[t]);!s&&o&&(t=mt(e).find(m=>Ke(this.hass?.states[m])===o)??t);let l=s??this.hass?.states[t],d=Ke(l);if(!d||!r.force&&d===this.lastMediaKey&&Date.now()-this.lastMediaAt<45e3)return;this.lastMediaKey=d,this.lastMediaAt=Date.now(),this.mediaShown.set(e.id,Date.now());let f=l.attributes.entity_picture;if(f&&await Promise.race([ra(f),new Promise(m=>setTimeout(m,4e3))]),!r.force&&Ke(this.hass?.states[t])!==d)return;let h=this.secs(e.duration??(n==="fullscreen"?15:12));this.media={ev:e,at:new Date,secs:h,seq:++this.seq,entity:t,style:n,key:d,demo:s},clearTimeout(this.mediaTimer),this.mediaTimer=window.setTimeout(()=>this.closeMedia(),h*1e3),clearInterval(this.mediaTicker),this.mediaTicker=window.setInterval(()=>this.requestUpdate(),1e3)}closeMedia(){clearTimeout(this.mediaTimer),clearInterval(this.mediaTicker),this.media=void 0}mediaTick(){if(!(!this.started||this.fixedPage))for(let e of this.eventsForDisplay()){if(e.kind!=="media"||!e.interval||e.style==="mini"&&!e.mini_full)continue;let t=mt(e).map(r=>this.hass?.states[r]).find(r=>Ke(r));t&&Date.now()-(this.mediaShown.get(e.id)??0)>=e.interval*6e4*this.speed&&(this.lastMediaKey="",this.fire(e,void 0,t))}}addChip(e,t){if(e.reminder==="off"||this.display?.reminders===!1)return;let r=typeof e.reminder=="number"?Date.now()+e.reminder*6e4*this.speed:void 0;this.chips=[...this.chips.filter(n=>n.id!==e.id),{id:e.id,icon:e.icon,text:e.chip??e.title,at:t,until:r}]}get pageTickers(){let e=this.pageById(this.currentPageId)?.tickers;return{news:e!=="no_news"&&e!=="none",home:e!=="no_home"&&e!=="none"}}get detailOn(){return this.config?.design.ticker_detail!==!1&&!this.preview}openTickerDetail(e,t){!t||!this.detailOn||(e.stopPropagation(),clearTimeout(this.tickerDetailTimer),this.tickerDetail=t,this.requestUpdate(),this.tickerDetailTimer=window.setTimeout(()=>this.closeTickerDetail(),6e4))}closeTickerDetail(){clearTimeout(this.tickerDetailTimer),this.tickerDetail=void 0,this.requestUpdate()}renderTickerDetail(){let e=this.tickerDetail;return e?c`<div class="ov popup">
      <div class="pbox tdetail">
        <div class="ptitle display">${e.title}</div>
        ${e.body?c`<p class="tbody">${e.body}</p>`:u}
        ${e.rows?.length?c`<div class="trows">${e.rows.map(t=>c`<span>${t.name}</span><b class="num">${t.value}</b>`)}</div>`:u}
      </div>
    </div>`:u}renderBadge(){if(this.preview||this.alarm||this.historyOpen||this.display?.history===!1||this.display?.history_badge===!1)return u;let e=this.unread,t=this.display?.history_badge_pos??"top-left";return e?me(e,c`<button class="hbadge ${t}" data-history="1" aria-label=${p("Mitteilungen")}>${fe("bell")}<span class="num">${e>99?"99+":e}</span></button>`):u}renderChips(){if(!this.chips.length||this.alarm)return u;let e=n=>c`<div class="chip" data-id=${n.id}>${fe(n.icon)}<span>${n.text}</span><span class="faint num">${q(n.at)}</span></div>`,t=this.display?.reminders_stack??3,r=[...this.chips].reverse();return!t||this.chips.length<t?c`<div class="chips">${St(this.chips,n=>n.id,e)}</div>`:this.chipsOpen?c`<div class="chips open">
      ${St(r,n=>n.id,e)}
      <div class="chip clear" data-clear="1">${fe("close")}<span>${p("Alle entfernen")}</span></div>
      ${this.display?.history===!1?u:c`<div class="chip clear" data-history="1">${fe("bell")}<span>${p("Verlauf")}</span></div>`}
    </div>`:c`<div class="chips stack" data-open="1">
        ${e(r[0])}
        <span class="layer l1"></span><span class="layer l2"></span>
        <span class="count num">${this.chips.length}</span>
      </div>`}toggleChips(e){clearTimeout(this.chipsTimer),this.chipsOpen=e,e&&(this.chipsTimer=window.setTimeout(()=>this.chipsOpen=!1,2e4))}snoozed(e){try{return(JSON.parse(yi(`ambiframe-snooze-${this.display?.id??""}`)??"{}")[e]??0)>Date.now()}catch{return!1}}snooze(e,t){let r=`ambiframe-snooze-${this.display?.id??""}`,n={};try{n=JSON.parse(yi(r)??"{}")}catch{}n=Object.fromEntries(Object.entries(n).filter(([,s])=>s>Date.now()));for(let s of e)n[s.id]=Date.now()+t*6e4;gt(r,JSON.stringify(n)),this.closePip(),this.showToast(p("{name} bis {time} ausgeblendet",{name:e.map(s=>s.title).join(" \xB7 "),time:q(new Date(n[e[0].id]))}))}get historyKey(){return`ambiframe-history-${this.display?.id??""}`}subscribeHistory(){this.historyUnsub||this.preview||!this.display||!this.hass?.connection?.subscribeMessage||(this.historyUnsub=this.hass.connection.subscribeMessage(e=>{this.sharedHistory=!0,this.history=e.entries,this.historyLoaded=this.historyKey,gt(this.historyKey,JSON.stringify(e.entries)),gt(this.seenKey,String(e.seen)),this.requestUpdate()},{type:"ambiframe/history/subscribe"}),this.historyUnsub.catch(()=>{}))}loadHistory(){if(this.sharedHistory)return this.history;if(this.historyLoaded===this.historyKey)return this.history;this.historyLoaded=this.historyKey;try{this.history=JSON.parse(yi(this.historyKey)??"[]")}catch{this.history=[]}return this.pruneHistory()}pruneHistory(){let e=Date.now()-(this.display?.history_hours??24)*36e5,t=this.history.filter(r=>r.at>=e&&r.kind!=="alarm").slice(-100);return this.history=this.history.filter(r=>r.at>=e&&(r.kind==="alarm"||t.includes(r))).slice(-300),this.history}get seenKey(){return`${this.historyKey}-seen`}get unread(){let e=Number(yi(this.seenKey)??0);return this.loadHistory().filter(t=>t.at>e).length}remember(e){if(this.preview||this.display?.history===!1||e.history===!1)return;if(this.sharedHistory&&this.display){let o=e.title||e.name||e.chip||e.id;this.hass?.callWS({type:"ambiframe/history/add",display_id:this.display.id,entry:{id:e.id,kind:e.kind,title:o,icon:e.icon??null,where:e.where||null}}).catch(()=>{});return}this.loadHistory();let t=Date.now(),r=e.title||e.name||e.chip||e.id,n=this.history.map(o=>o.id===e.id||o.title===r&&o.kind===e.kind).lastIndexOf(!0),s=this.history[n];if(s&&t-s.at<15*6e4){let o=[...new Set([...(s.where??"").split(", "),e.where??""].filter(Boolean))].join(", ")||void 0;this.history=[...this.history.filter((l,d)=>d!==n),{...s,title:r,where:o,count:(s.count??1)+1,first:s.first??s.at,at:t}]}else this.history=[...this.history,{id:e.id,kind:e.kind,icon:e.icon,title:r,where:e.where||void 0,at:t}];this.pruneHistory(),gt(this.historyKey,JSON.stringify(this.history)),this.requestUpdate()}openHistory(e){clearTimeout(this.historyTimer),this.historyOpen=e,this.historyFilter="all",e&&(gt(this.seenKey,String(Date.now())),this.sharedHistory&&this.hass?.callWS({type:"ambiframe/history/seen"}).catch(()=>{})),this.toggleChips(!1),e&&(this.historyTimer=window.setTimeout(()=>this.historyOpen=!1,6e4))}renderHistory(){if(!this.historyOpen)return u;let e=d=>d.kind==="alarm"?"door":d.kind==="live"?"camera":"info",t=Wi(this.loadHistory()),r=["door","camera","info"].filter(d=>t.some(f=>e(f)===d)),n=this.historyFilter==="all"?t:t.filter(d=>e(d)===this.historyFilter),s={all:p("Alle"),door:p("T\xFCr"),camera:p("Kameras"),info:p("Hinweise")},o=d=>{let f=new Date(d),h=new Date,m=Math.round((new Date(h.toDateString()).getTime()-new Date(f.toDateString()).getTime())/864e5);return m===0?p("Heute"):m===1?p("Gestern"):f.toLocaleDateString(ee(),{weekday:"long",day:"numeric",month:"long"})},l="";return c`<div class="hcenter" role="dialog" aria-label=${p("Mitteilungen")}>
      <div class="qhead">
        <span>${p("Mitteilungen")}</span>
        <button class="qclose" data-hclose="1" aria-label=${p("Schlie\xDFen")}>${fe("close")}</button>
      </div>
      ${r.length>1?c`<div class="hfilter">${["all",...r].map(d=>c`<button class=${this.historyFilter===d?"on":""} data-hfilter=${d}>${s[d]}</button>`)}</div>`:u}
      <div class="hlist">
        ${n.length?n.map(d=>{let f=o(d.at),h=f!==l?c`<div class="hday">${f}</div>`:u;return l=f,c`${h}<div class="hrow">
                  ${fe(d.icon??(d.kind==="alarm"?"bell":d.kind==="live"?"camera":"info"))}
                  <div class="htext"><div>${d.title}${(d.count??1)>1?c` <span class="hcount num">${d.count}×</span>`:u}</div>${d.where?c`<div class="faint">${d.where}</div>`:u}</div>
                  <span class="faint num">${d.first?`${q(new Date(d.first))}\u2013`:""}${q(new Date(d.at))}</span>
                </div>`}):c`<div class="hempty">${p("Keine Mitteilungen")}</div>`}
      </div>
      ${t.length?c`<button class="hclear" data-hclear="1">${p("Verlauf leeren")}</button>`:u}
    </div>`}pruneChips(){let e=Date.now();this.chips.some(t=>t.until&&t.until<=e)&&(this.chips=this.chips.filter(t=>!t.until||t.until>e))}removeChip(e){this.chips=this.chips.filter(t=>t.id!==e)}showToast(e,t=!1){clearTimeout(this.toastTimer),this.toast={text:e,seq:++this.seq,bad:t},this.toastTimer=window.setTimeout(()=>this.toast=void 0,2600)}confirmFirst(e){return new Promise(t=>{let r=window.setTimeout(()=>n(!1),15e3),n=s=>{clearTimeout(r),this.ask=void 0,t(s)};this.ask={text:e,answer:n}})}closePopup(){clearTimeout(this.popupTimer),this.popup=void 0}renderPopup(){let e=this.popup;return e?c`<div class="ov popup">
      <div class="pbox">
        ${e.action.title?c`<div class="ptitle display">${e.action.title}</div>`:u}
        <af-card .hass=${this.hass} .options=${{card:e.action.card}}></af-card>
      </div>
    </div>`:u}renderAsk(){let e=this.ask;return e?c`<div class="ov notice ask">
      <div class="box">
        <h2 class="display">${e.text}</h2>
        <div class="choices">
          <button class="no" @click=${t=>(t.stopPropagation(),e.answer(!1))}>${p("Abbrechen")}</button>
          <button class="yes" @click=${t=>(t.stopPropagation(),e.answer(!0))}>${p("Ja")}</button>
        </div>
      </div>
    </div>`:u}renderToast(){let e=this.toast;return e?me(e.seq,c`<div class="toast ${e.bad?"bad":""}">${fe(e.bad?"warning":"check")}<span>${e.text}</span></div>`):u}openControl(){let e=this.display?.control;if(!(this.preview||!e?.enabled)){if(this.hasAttribute("app")){vo(e.dashboard||"/",e.idle??60);return}this.closeMedia(),this.controlOpen=!0,this.touchControl()}}closeControl(){clearInterval(this.controlTimer),this.controlOpen=!1}onFrameLoad(e){try{let t=e.target.contentWindow;for(let r of["pointerdown","touchstart","wheel","keydown"])t?.addEventListener(r,this.touchControl,{passive:!0})}catch{}}onTap(e){if(this.swallowTap){this.swallowTap=!1;return}let t=e.composedPath();if(this.menu){t.some(l=>l.classList?.contains("qmenu"))||this.closeMenu();return}let r=l=>t.some(d=>d.classList?.contains(l));if(this.historyOpen){if(t.some(d=>d.dataset?.hclear)){this.sharedHistory&&this.hass?.callWS({type:"ambiframe/history/clear"}).catch(()=>{}),this.history=[],gt(this.historyKey,"[]"),this.requestUpdate();return}let l=t.find(d=>d.dataset?.hfilter)?.dataset?.hfilter;if(l){this.historyFilter=l;return}(t.some(d=>d.dataset?.hclose)||!t.some(d=>d.classList?.contains("hcenter")))&&this.openHistory(!1);return}if(t.some(l=>l.dataset?.history))return this.openHistory(!0);if(t.some(l=>l.dataset?.open))return this.toggleChips(!0);if(t.some(l=>l.dataset?.clear))return this.chips=[],this.toggleChips(!1);let n=t.find(l=>l.classList?.contains("chip"));if(n){this.removeChip(n.dataset.id??""),this.chipsOpen&&this.toggleChips(this.chips.length>0);return}if(this.ask)return;if(this.popup){r("pbox")||this.closePopup();return}if(this.tickerDetail)return this.closeTickerDetail();if(this.alarm){let l=t.find(d=>d.dataset?.reply!==void 0||d.dataset?.answer!==void 0);return l?void this.answer(l):this.closeAlarm()}if(this.notice)return this.closeNotice();if(this.media&&(this.media.style==="fullscreen"||r("mcard")))return this.closeMedia();let s=t.find(l=>l.dataset?.snooze);if(s&&this.pip)return this.snooze(this.pip.also?[this.pip.ev,this.pip.also]:[this.pip.ev],Number(s.dataset.snooze));if(r("camfull"))return this.closePip();if(r("pip"))return this.pip?.ev.pip_tap==="close"?this.closePip():this.fullPip();let o=t.find(l=>l.classList?.contains("mmini"));if(o?.dataset.entity){this.dispatchEvent(new CustomEvent("hass-more-info",{detail:{entityId:o.dataset.entity},bubbles:!0,composed:!0}));return}if(this.display?.control?.mode==="screensaver"&&Qr()?.stopScreensaver)return Qr().stopScreensaver();this.controlOpen||this.openControl()}renderTimer(e,t){return me(e.seq,c`<div class="timer"><i style="background:${t};animation-duration:${e.secs}s"></i></div>`)}renderAnswers(e){let t=e.reply_select?(this.hass?.states[e.reply_select]?.attributes.options??[]).slice(0,6):[],r=e.answers??[];return!t.length&&!r.length||this.viewOnly?u:c`<div class="answers">
      ${t.map(n=>c`<button data-reply=${n}>${U("mdi:message-reply-text-outline")}<span>${n}</span></button>`)}
      ${r.map((n,s)=>c`<button data-answer=${s}>${n.icon?U(n.icon):u}<span>${n.name??n.title??p("Aktion")}</span></button>`)}
    </div>`}async answer(e){let t=this.alarm?.ev;if(!t)return;if(this.holdAlarm(),e.dataset.reply!==void 0&&t.reply_select){if(this.preview)return this.showToast(`${p("Vorschau")}: ${e.dataset.reply}`);try{await this.hass?.callService(t.reply_select.split(".")[0],"select_option",{entity_id:t.reply_select,option:e.dataset.reply}),this.showToast(p("Antwort wird abgespielt: {text}",{text:e.dataset.reply}))}catch{this.showToast(p("Antwort ging nicht"))}return}let r=t.answers?.[Number(e.dataset.answer)];r&&await this.onAction(new CustomEvent("af-action",{detail:{action:r}}))}renderAlarm(){let e=this.alarm;return e?c`<div class="ov alarm">
      ${e.ev.camera?c`<af-camera-view .hass=${this.hass} .entity=${e.ev.camera_hd||e.ev.camera} .poster=${this.camPoster.get(e.ev.id)??""} .osd=${`DEMO \xB7 ${e.ev.where.toUpperCase()}`}></af-camera-view>
            <div class="shade"></div>
            <div class="live"><i></i>${p("Live")}${e.ev.where?` \xB7 ${e.ev.where}`:""}</div>`:c`<div class="plain"></div>`}
      <div class="msg">
        <div class="bell">${fe(e.ev.icon??"bell")}</div>
        <div><h1 class="display">${e.ev.title}</h1><p class="num">${[e.ev.where,q(e.at)].filter(Boolean).join(" \xB7 ")}</p>${this.renderAnswers(e.ev)}</div>
      </div>
      ${this.viewOnly?u:c`<div class="hint">${p("Tippen zum Schlie\xDFen")}</div>`}
      ${this.renderTimer(e,"var(--af-alert)")}
    </div>`:u}renderPip(){let e=this.pip;if(!e)return u;let t=e.ev,r=e.text===p("Bewegung erkannt")?e.text:`\u201E${e.text}\u201C`,n=t.pip_snooze===!1||this.viewOnly?u:c`<div class="snz">
            <button data-snooze="30">${p("30 min ausblenden")}</button>
            <button data-snooze="60">${p("1 h ausblenden")}</button>
          </div>`,s=t.pip_layout==="video",o=e.full?"camfull":["pip",`pos-${t.pip_position??"bottom-right"}`,t.pip_size?`size-${t.pip_size}`:"",s?"lay-video":"",e.also?"two":""].join(" "),l=e.also?[t,e.also]:[t];return c`<div class=${`${o}${e.full&&e.also?" two":""}`}>
      <div class=${e.also?"v two":"v"}>
        ${l.map(d=>c`<af-camera-view ?contain=${e.full} .hass=${this.hass} .entity=${e.full&&d.camera_hd||d.camera} .poster=${this.camPoster.get(d.id)??""} .osd=${`DEMO \xB7 ${d.title.toUpperCase()}`}></af-camera-view>`)}
        ${e.full?u:c`<div class="live small"><i></i>${p("Live")}</div>`}
        ${!e.full&&s?c`<div class="vt">${fe(t.icon??"cam")}<span>${t.title}</span><span class="tm num">${q(e.at)}</span></div>`:u}
      </div>
      ${e.full?c`<div class="cf-top">
              <div class="live small"><i></i>${p("Live")}</div>
              <div class="cf-t">${fe(t.icon??"cam")}<span>${t.title}</span><span class="tm num">${[t.where,q(e.at)].filter(Boolean).join(" \xB7 ")}</span></div>
              ${this.viewOnly?u:c`<div class="cf-x" title=${p("Schlie\xDFen")}>✕</div>`}
            </div>
            <div class="cf-bottom"><div class="q">${r}</div>${n}${this.viewOnly?u:c`<div class="hint">${p("Tippen zum Schlie\xDFen")}</div>`}</div>`:s?t.pip_snooze===!1?u:c`<div class="m">${n}</div>`:c`<div class="m">
              <div class="r">${fe(t.icon??"cam")}<span>${l.map(d=>d.title).join(" \xB7 ")}</span><span class="tm num">${q(e.at)}</span></div>
              <div class="q">${r}</div>
              ${n}
            </div>`}
      ${!e.full||e.secs?this.renderTimer(e,"var(--af-accent)"):u}
    </div>`}renderNotice(){let e=this.notice;if(!e)return u;let t=[];return e.duration&&e.duration>6e4&&t.push([p("Dauer"),ct(e.duration)]),e.cost!=null&&t.push([p("Kosten"),`${R(e.cost,2)} \u20AC`]),c`<div class="ov notice">
      <div class="box">
        <div class="icw">${fe(e.ev.icon??"info")}</div>
        <h2 class="display">${e.ev.title}</h2>
        <div class="sub">${this.eventText(e.ev)||[e.ev.where,e.ev.kind==="info"&&e.ev.from?p("fertig um {time}",{time:q(e.at)}):p("seit {time}",{time:q(e.at)})].filter(Boolean).join(" \xB7 ")}</div>
        ${t.length?c`<div class="stats">${t.map(([r,n])=>c`<div><div class="k">${r}</div><div class="val display num">${n}</div></div>`)}</div>`:u}
        ${this.viewOnly?u:c`<div class="pill">${p("Erledigt")}</div>
              <div class="fine">${p("Bleibt danach als kleine Erinnerung oben rechts.")}</div>`}
      </div>
    </div>`}renderMedia(){let e=this.media;if(!e)return u;if(this.pageById(this.currentPageId)?.widgets.some(m=>m.type==="media"))return u;let t=e.demo??this.hass?.states[e.entity],r=t?.attributes??{},n=r.entity_picture,s=e.ev.where||r.friendly_name||"",o=Number(r.media_duration),l=Number(r.media_position);t?.state==="playing"&&r.media_position_updated_at&&(l+=(Date.now()-new Date(r.media_position_updated_at).getTime())/1e3);let d=e.ev.mini_progress!==!1&&o>0&&Number.isFinite(l)?c`<div class="prog">
            <div class="bar"><i style="transform:scaleX(${Math.min(1,Math.max(0,l/o))})"></i></div>
            <div class="times num"><span>${$o(Math.min(l,o))}</span><span>${$o(o)}</span></div>
          </div>`:u,f=me(n??e.key,c`<div class="art" style=${n?`background-image:url('${n}')`:""}>${n?u:fe("music")}</div>`),h=me(e.key,c`<div class="mtext">
        <div class="mlabel">${fe("music")}<span>${t?.state==="paused"?"Pausiert":"L\xE4uft gerade"}${s?` \xB7 ${s}`:""}</span></div>
        <div class="mtitle display">${r.media_title??""}</div>
        ${r.media_artist?c`<div class="martist">${r.media_artist}</div>`:u}
        ${e.style==="fullscreen"&&r.media_album_name&&r.media_album_name!==r.media_title?c`<div class="malbum">${r.media_album_name}</div>`:u}
        ${d}
      </div>`);return e.style==="fullscreen"?c`<div class="ov mfull">
        <div class="mbg ${n?"":"none"}" style=${n?`background-image:url('${n}')`:""}></div>
        <div class="mveil"></div>
        <div class="mwrap">${f}${h}</div>
      </div>`:c`<div class="mcard ${Xr(e.ev)}">${e.ev.mini_cover===!1?u:f}${h}</div>`}nowPlaying(){let e=this.findPlaying();return this.miniShown=!!e,e}findPlaying(){if(!(this.fixedPage&&!this.preview))for(let e of this.eventsForDisplay()){if(e.kind!=="media"||e.style!=="mini"||this.night&&!e.at_night||this.inQuiet(e)&&e.quiet_action==="skip"||!Mt(this.hass,e.show_if,{display:this.display?.id,orientation:this.orient}))continue;let t=mt(e).map(d=>this.hass?.states[d]).filter(d=>!!d?.attributes.media_title),r=(e.mini_paused??120)*1e3,n=t.find(d=>d.state==="playing"),s=t.find(d=>d.state==="paused"&&Date.now()-new Date(d.last_changed).getTime()<r),o=n??s;if(!o)continue;let l=`${e.id}|${Ke(o)}`;if(l!==this.miniKey&&(this.miniKey=l,this.miniSince=Date.now()),!(e.mini_duration&&Date.now()-this.miniSince>e.mini_duration*1e3*this.speed))return{ev:e,s:o}}}renderMini(){if(this.media||this.alarm||this.pip?.full||this.takeover||this.controlOpen)return u;if(this.pageById(this.currentPageId)?.widgets.some(v=>v.type==="media"))return u;let e=this.nowPlaying();if(!e)return u;let{ev:t,s:r}=e,n=r.attributes,s=n.entity_picture,o=t.where||n.friendly_name||"",l=Number(n.media_duration),d=Number(n.media_position);r.state==="playing"&&n.media_position_updated_at&&(d+=(Date.now()-new Date(n.media_position_updated_at).getTime())/1e3);let f=`${n.media_title}|${n.media_artist??""}`,h=t.mini_position??"bottom-right",m=!!this.pip&&(this.pip.ev.pip_position??"bottom-right")===h,g=Xr(m?{...t,mini_position:h.startsWith("bottom")?h.replace("bottom","top"):h.replace("top","bottom"),mini_layout:"pill"}:t);return me(m,c`<div class="mmini ${r.state} ${g}" data-entity=${r.entity_id}>
      ${t.mini_cover===!1?u:me(f,c`<div class="art" style=${s?`background-image:url('${s}')`:""}>${s?u:fe("music")}</div>`)}
      ${me(f,c`<div class="mtext">
          <div class="mlabel">${fe("music")}<span>${r.state==="paused"?p("Pausiert"):p("L\xE4uft gerade")}${o?` \xB7 ${o}`:""}</span></div>
          <div class="mtitle display">${n.media_title??""}</div>
          ${n.media_artist?c`<div class="martist">${n.media_artist}</div>`:u}
          ${t.mini_progress!==!1&&l>0&&Number.isFinite(d)?c`<div class="bar"><i style="transform:scaleX(${Math.min(1,Math.max(0,d/l))})"></i></div>`:u}
        </div>`)}
    </div>`)}get viewOnly(){return this.streamMode||this.display?.profile==="tv"}get touchable(){return!this.preview&&!this.streamMode&&this.display?.control?.enabled!==!1}updateShift(){if(!(!!this.display?.oled&&!this.preview)){clearInterval(this.shiftTimer),this.shiftTimer=void 0,(this.shift[0]||this.shift[1])&&(this.shift=[0,0]);return}if(this.shiftTimer)return;let t=()=>{this.shiftStep=(this.shiftStep+1)%8;let r=this.shiftStep/8*2*Math.PI;this.shift=[Math.round(Math.cos(r)*6),Math.round(Math.sin(r)*6)]};t(),this.shiftTimer=window.setInterval(t,18e4)}openMenu(){this.menu=!0,this.touchMenu()}touchMenu(){clearTimeout(this.menuTimer),this.menuTimer=window.setTimeout(()=>this.closeMenu(),1e4)}closeMenu(){clearTimeout(this.menuTimer),this.menu=!1,this.menuPages=!1}fully(){return window.fully}async menuAction(e){this.touchMenu();let t=this.fully();switch(e){case"pause":await this.togglePause();break;case"pages":this.menuPages=!0;break;case"guest":if(this.hass){let r=!this.guest;await this.hass.callWS({type:"ambiframe/guest",on:r}).catch(()=>{}),this.showToast(r?p("G\xE4ste-Modus an \u2013 private Seiten sind ausgeblendet"):p("G\xE4ste-Modus aus"))}break;case"kids":if(this.hass){let r=!this.kids;await this.hass.callWS({type:"ambiframe/kids",on:r}).catch(()=>{}),this.showToast(r?p("Kinder-Modus an"):p("Kinder-Modus aus"))}break;case"next":this.browse(1);break;case"mute":{let r=Date.now()<this.muteUntil;this.muteUntil=r?0:Date.now()+36e5,gt("ambiframe-mute-until",String(this.muteUntil)),this.showToast(r?p("T\xF6ne wieder an"):p("Eine Stunde stumm")),this.requestUpdate();break}case"brighter":case"darker":{let r=Number(t?.getScreenBrightness?.()??150),n=Math.max(5,Math.min(255,Math.round(r+(e==="brighter"?40:-40))));t?.setScreenBrightness?.(n),this.showToast(p("Helligkeit {n} %",{n:Math.round(n/255*100)}));break}case"screen":this.closeMenu(),t?.turnScreenOff?.(!0);break;case"dashboard":this.closeMenu(),this.openControl();break;case"history":this.closeMenu(),this.openHistory(!0);break;case"reload":location.reload();break;case"edit":location.assign(`${location.pathname}?edit=1`);break}}renderMenu(){if(!this.menu)return u;if(this.menuPages)return this.renderMenuPages();let e=this.fully(),t=Date.now()<this.muteUntil,r=[["pause",this.paused?"play":"pause",this.paused?p("Weiter abspielen"):p("Anhalten"),!0],["next","forward",p("N\xE4chste Seite"),!0],["pages","page",p("Seite w\xE4hlen"),!this.fixedPage&&!this.night],["guest","person",this.guest?p("G\xE4ste-Modus aus"):p("G\xE4ste-Modus"),!!this.config?.pages.some(n=>n.private)],["kids","person",this.kids?p("Kinder-Modus aus"):p("Kinder-Modus"),!!this.config?.pages.some(n=>n.kids)],["mute",t?"speaker":"mute",t?p("T\xF6ne an"):p("1 Stunde stumm"),!0],["darker","moon",p("Dunkler"),!!e?.setScreenBrightness],["brighter","sun",p("Heller"),!!e?.setScreenBrightness],["screen","moon",p("Bildschirm aus"),!!e?.turnScreenOff],["dashboard","home",p("Dashboard"),this.display?.control?.enabled!==!1],["history","bell",this.loadHistory().length?p("Mitteilungen ({n})",{n:this.history.length}):p("Mitteilungen"),this.display?.history!==!1],["reload","reload",p("Neu laden"),!0],["edit","grid",p("Karte bearbeiten"),this.hasAttribute("in-card")&&!!this.hass?.user?.is_admin]];return c`<div class="qmenu" role="dialog" aria-label=${p("Schnellmen\xFC")}>
      <div class="qhead">
        <span>${this.display?.name??"Ambiframe"}</span>
        <button class="qclose" aria-label=${p("Schlie\xDFen")} @click=${n=>(n.stopPropagation(),this.closeMenu())}>${fe("close")}</button>
      </div>
      <div class="qgrid">
        ${r.filter(([,,,n])=>n).map(([n,s,o])=>c`<button class=${n==="mute"&&t||n==="pause"&&this.paused?"on":""} @click=${l=>(l.stopPropagation(),void this.menuAction(n))}>
              ${fe(s)}<span>${o}</span>
            </button>`)}
      </div>
    </div>`}renderMenuPages(){let t=[...new Set((this.display?.playlist??[]).map(n=>n.page))].map(n=>this.pageById(n)).filter(n=>!!n&&this.pageAllowed(n)),r=this.currentPageId;return c`<div class="qmenu" role="dialog" aria-label=${p("Seite w\xE4hlen")}>
      <div class="qhead">
        <button class="qclose" aria-label=${p("Zur\xFCck")} @click=${n=>(n.stopPropagation(),this.touchMenu(),this.menuPages=!1)}>${fe("back")}</button>
        <span>${p("Seite w\xE4hlen")}</span>
        <button class="qclose" aria-label=${p("Schlie\xDFen")} @click=${n=>(n.stopPropagation(),this.closeMenu())}>${fe("close")}</button>
      </div>
      <div class="qpages" @scroll=${()=>this.touchMenu()}>
        ${t.map(n=>c`<button class=${n.id===r?"on":""} @click=${s=>(s.stopPropagation(),this.closeMenu(),this.showPage(n.id))}>${n.name}</button>`)}
      </div>
    </div>`}renderNav(){let e=this.display;if(!(e?.nav??e?.control?.enabled!==!1)||this.streamMode||this.preview||this.fixedPage||this.night||this.takeover)return u;if(this.alarm||this.controlOpen||this.popup||this.tickerDetail||this.ask||this.media?.style==="fullscreen")return u;let r=(n,s)=>{n.stopPropagation(),this.browse(s)};return c`<button class="nav prev" aria-label=${p("Vorherige Seite")} @click=${n=>r(n,-1)}>${fe("back")}</button>
      <button class="nav next" aria-label=${p("N\xE4chste Seite")} @click=${n=>r(n,1)}>${fe("forward")}</button>`}renderControl(){if(!this.controlOpen)return u;let e=!!(this.alarm||this.notice||this.pip);return c`<div class="ov control ${e?"covered":""}">
      <iframe src=${this.display?.control.dashboard||"/"} title="Home Assistant" @load=${this.onFrameLoad}></iframe>
      <div class="back" @click=${()=>this.closeControl()}>${fe("back")}${p("Zur\xFCck zu Ambiframe")} <span class="num">· ${this.controlLeft} s</span></div>
    </div>`}render(){if(!this.config||!this.display)return c`<div class="empty">${p("Kein Display konfiguriert")}</div>`;let e=this.grid;return c`<div
      class="stage ${this.dimming?"dim":""}"
      style="width:${e.w}px;height:${e.h}px;transform:translate(-50%,-50%) scale(${this.scale})${this.display?.oled?`;translate:${this.shift[0]*this.scale}px ${this.shift[1]*this.scale}px;transition:translate 30s linear`:""}"
      @click=${this.onTap}
      @pointerdown=${this.onPress}
      @pointermove=${this.onPressMove}
      @pointerup=${this.onPressEnd}
      @pointercancel=${this.onPressEnd}
      @pointerleave=${this.onPressEnd}
      @contextmenu=${t=>t.preventDefault()}
      @af-action=${this.onAction}
      @af-video-end=${this.onVideoEnd}
    >
      ${St(this.layers,t=>t.key,t=>c`<af-page
            class="layer t-${t.trans.type} ${t.leaving?"out":""} ${t.back?"back":""} ${t.keep?"keep":""}"
            .keep=${t.keep}
            style="--t:${t.trans.duration}s;--af-motion-delay:${t.delay}s"
            .motionAt=${t.at}
            .hass=${this.hass}
            .page=${t.page}
            .ctx=${this.ctx}
            .photo=${t.photo}
            .grid=${e}
            .orientation=${this.orient}
          ></af-page>`)}
      ${this.renderChips()} ${this.renderBadge()} ${this.dock.render()}
      ${this.renderEffect()} ${this.renderMini()} ${this.renderMedia()} ${this.renderPip()} ${this.renderPopup()} ${this.renderTickerDetail()} ${this.renderNotice()} ${this.renderAlarm()}
      ${this.renderAsk()} ${this.renderToast()} ${this.renderNav()} ${this.renderMenu()} ${this.renderHistory()}
    </div>
    ${this.renderControl()}`}};It.properties={hass:{attribute:!1},config:{attribute:!1,noAccessor:!0},displayId:{attribute:"display-id"},streamMode:{type:Boolean,attribute:"stream-mode"},shift:{state:!0},preview:{type:Boolean},still:{type:Boolean},eink:{type:Boolean,reflect:!0},fixedPage:{attribute:!1},speed:{type:Number},theme:{reflect:!0},mode:{reflect:!0},modeOverride:{attribute:!1},orient:{reflect:!0},forceOrientation:{attribute:!1},grid:{state:!0},evening:{type:Boolean,reflect:!0},dimming:{state:!0},layers:{state:!0},alarm:{state:!0},pip:{state:!0},notice:{state:!0},media:{state:!0},chips:{state:!0},chipsOpen:{state:!0},historyOpen:{state:!0},historyFilter:{state:!0},controlOpen:{state:!0},controlLeft:{state:!0},popup:{state:!0},tickerDetail:{state:!0},ask:{state:!0},menu:{state:!0},menuPages:{state:!0},toast:{state:!0},scale:{state:!0},night:{state:!0}},It.VIDEO_MAX_MS=5*6e4,It.styles=[jn,Kt,mo,L`
      /* E-Ink: die alte Seite sofort weg – sonst stünden kurz zwei Seiten übereinander */
      :host([asleep])::after {
        content: "";
        position: fixed;
        inset: 0;
        z-index: 2147483647;
        background: #000;
      }
      :host([eink]) .layer.out {
        display: none;
      }
      /* E-Ink: Farben wechseln hart (hell/dunkel), nicht in zwei Sekunden Überblendung */
      :host([eink]) {
        transition: none !important;
      }
      :host {
        position: relative;
        display: block;
        width: 100%;
        height: 100%;
        overflow: hidden;
        /* Falls doch Ränder bleiben (extreme Seitenverhältnisse): in der Farbe des Stils statt schwarz */
        background: var(--af-bg);
        /* Cover-Farben und Stilwechsel weich überblenden (die Werte sind als <color> angemeldet) */
        transition:
          --af-accent 2s ease,
          --af-bg 2s ease,
          --af-cover-tint 2s ease,
          --af-cover-1 2s ease,
          --af-cover-2 2s ease,
          --af-cover-3 2s ease;
        -webkit-tap-highlight-color: transparent;
        user-select: none;
        /* Android/Fully: kein automatisches Vergrößern einzelner Textblöcke („Text-Autosizing“) */
        -webkit-text-size-adjust: none;
        text-size-adjust: none;
      }
      .empty {
        color: #888;
        font: 16px system-ui;
        padding: 24px;
      }
      .stage {
        position: absolute;
        left: 50%;
        top: 50%;
        width: 1280px;
        height: 800px;
        background-color: var(--af-bg);
        color: var(--af-ink);
        font-family: var(--af-sans);
        overflow: hidden;
        -webkit-font-smoothing: antialiased;
      }
      .display {
        font-family: var(--af-display);
        font-weight: var(--af-clock-weight);
        letter-spacing: var(--af-clock-track);
      }
      .num {
        font-variant-numeric: tabular-nums lining-nums;
      }
      .faint {
        color: var(--af-ink-3);
      }
      .ic {
        width: 1em;
        height: 1em;
        flex: none;
      }
      /* Hell/Dunkel-Wechsel: kurz ausblenden statt hart umschalten */
      .stage {
        transition: opacity 1.5s var(--af-ease-soft);
        perspective: 2400px;
      }
      .stage.dim {
        opacity: 0;
      }

      /*
       * Seitenwechsel (Dauer --t für den ganzen Wechsel). Die alte Seite geht zuerst, die neue kommt
       * überlappend nach – Texte stehen nie gleichzeitig deutlich übereinander.
       */
      .layer {
        /* backwards: nach dem Einblenden keine eigene GPU-Ebene mehr (Android rastert sie sonst teils falsch skaliert) */
        animation: var(--in) calc(var(--t) * 0.62) var(--af-ease-soft) calc(var(--t) * 0.38) backwards;
      }
      .layer.out {
        animation: var(--out) calc(var(--t) * 0.48) var(--af-ease-soft) both;
      }
      .t-fade {
        --in: fade-in;
        --out: fade-out;
      }
      .t-blur {
        --in: blur-in;
        --out: blur-out;
      }
      .t-slide {
        --in: slide-in;
        --out: slide-out;
      }
      .t-zoom {
        --in: zoom-in;
        --out: zoom-out;
      }
      /* Würfel, Karte umdrehen, Blättern: in 3D, die Bühne hat Perspektive */
      .t-cube,
      .t-flip,
      .t-page {
        backface-visibility: hidden;
      }
      .t-cube {
        --in: cube-in;
        --out: cube-out;
        transform-origin: 50% 50% -640px;
      }
      .t-flip {
        --in: flip-in;
        --out: flip-out;
      }
      .t-page {
        --in: fade-in;
        --out: page-out;
        transform-origin: 0 50%;
      }
      /* Vorhang: die neue Seite wird von links aufgedeckt · Kreis: öffnet sich aus der Mitte · Aufsteigen: Karten gehen nacheinander */
      .t-curtain {
        --in: curtain-in;
        --out: hold;
      }
      .t-curtain.back {
        --in: curtain-in-back;
      }
      .t-circle {
        --in: circle-in;
        --out: hold;
      }
      .t-rise {
        --in: fade-in;
        --out: rise-out;
      }
      /* Bleibende Widgets: die Seite selbst bewegt sich nicht – af-page blendet alles außer ihnen über */
      .layer.keep,
      .layer.keep.out {
        animation: none;
      }
      @keyframes curtain-in {
        from {
          clip-path: inset(0 100% 0 0);
        }
      }
      @keyframes curtain-in-back {
        from {
          clip-path: inset(0 0 0 100%);
        }
      }
      @keyframes circle-in {
        from {
          clip-path: circle(0% at 50% 50%);
        }
        to {
          clip-path: circle(75% at 50% 50%);
        }
      }
      @keyframes hold {
        to {
          opacity: 1;
        }
      }
      @keyframes rise-out {
        70% {
          opacity: 1;
        }
        to {
          opacity: 0;
        }
      }
      @keyframes cube-in {
        from {
          transform: rotateY(-90deg);
        }
      }
      @keyframes cube-out {
        to {
          transform: rotateY(90deg);
          opacity: 0.4;
        }
      }
      @keyframes flip-in {
        from {
          opacity: 0;
          transform: rotateY(-90deg) scale(0.92);
        }
      }
      @keyframes flip-out {
        to {
          opacity: 0;
          transform: rotateY(90deg) scale(0.92);
        }
      }
      @keyframes page-out {
        to {
          transform: rotateY(-115deg);
          opacity: 0.2;
          box-shadow: 40px 0 60px rgba(0, 0, 0, 0.5);
        }
      }
      /* Anlass-Effekt über allem */
      .effect {
        position: absolute;
        inset: 0;
        z-index: 40;
        display: grid;
        place-items: center;
        /* leichter Schleier, damit der Titel über der Seite lesbar bleibt */
        background: var(--af-veil);
        animation: fade-in 1s var(--af-ease-soft) both;
      }
      .effect af-ambient {
        position: absolute;
        inset: 0;
      }
      /* mit Titel tritt die Seite deutlich zurück – sonst konkurriert die Uhr mit dem Glückwunsch */
      .effect.titled {
        background: color-mix(in srgb, var(--af-bg) 55%, transparent);
        -webkit-backdrop-filter: blur(10px);
        backdrop-filter: blur(10px);
      }
      .effect-title {
        position: relative;
        text-align: center;
        font-size: 96px;
        line-height: 1.05;
        color: var(--af-ink);
        text-shadow: 0 4px 30px var(--af-bg);
        animation: title-pop 1s cubic-bezier(0.34, 1.56, 0.64, 1) 0.3s both;
      }
      @keyframes title-pop {
        from {
          opacity: 0;
          transform: scale(0.85);
        }
      }
      /* Anlass klingt aus, statt abzubrechen */
      .effect.leaving {
        animation-duration: 1.4s !important;
      }
      .effect-title small {
        display: block;
        margin-top: 16px;
        font-size: 34px;
        color: var(--af-ink-2);
      }
      @keyframes fade-in {
        from {
          opacity: 0;
        }
      }
      @keyframes fade-out {
        to {
          opacity: 0;
        }
      }
      @keyframes blur-in {
        from {
          opacity: 0;
          filter: blur(16px);
          transform: scale(1.012);
        }
      }
      @keyframes blur-out {
        to {
          opacity: 0;
          filter: blur(16px);
        }
      }
      /* Zurückgeblättert: gespiegelt */
      .t-slide.back {
        --in: slide-in-back;
        --out: slide-out-back;
      }
      .t-cube.back {
        --in: cube-in-back;
        --out: cube-out-back;
      }
      .t-flip.back {
        --in: flip-in-back;
        --out: flip-out-back;
      }
      .t-page.back {
        --in: page-in-back;
        --out: fade-out;
      }
      @keyframes slide-in-back {
        from {
          opacity: 0;
          transform: translateX(-4%);
        }
      }
      @keyframes slide-out-back {
        to {
          opacity: 0;
          transform: translateX(4%);
        }
      }
      @keyframes cube-in-back {
        from {
          transform: rotateY(90deg);
        }
      }
      @keyframes cube-out-back {
        to {
          transform: rotateY(-90deg);
          opacity: 0.4;
        }
      }
      @keyframes flip-in-back {
        from {
          opacity: 0;
          transform: rotateY(90deg) scale(0.92);
        }
      }
      @keyframes flip-out-back {
        to {
          opacity: 0;
          transform: rotateY(-90deg) scale(0.92);
        }
      }
      @keyframes page-in-back {
        from {
          transform: rotateY(-115deg);
          opacity: 0.2;
        }
      }
      /* Geschlossene Einblendungen gleiten dorthin zurück, woher sie kamen */
      .leaving {
        pointer-events: none;
        animation: ov-out 0.4s var(--af-ease) forwards !important;
      }
      :is(.pip, .mcard, .mmini).leaving {
        animation-name: pip-out !important;
      }
      :is(.pip, .mcard, .mmini).leaving:is(.pos-bottom-left, .pos-top-left) {
        animation-name: pip-out-left !important;
      }
      :is(.mcard, .mmini).leaving:is(.lay-bar, .lay-pill, .lay-cover) {
        animation-name: ov-out !important;
      }
      @keyframes ov-out {
        to {
          opacity: 0;
        }
      }
      @keyframes pip-out {
        to {
          transform: translateX(calc(100% + 64px));
        }
      }
      @keyframes pip-out-left {
        to {
          transform: translateX(calc(-100% - 64px));
        }
      }
      @keyframes slide-in {
        from {
          opacity: 0;
          transform: translateX(4%);
        }
      }
      @keyframes slide-out {
        to {
          opacity: 0;
          transform: translateX(-4%);
        }
      }
      @keyframes zoom-in {
        from {
          opacity: 0;
          transform: scale(0.97);
        }
      }
      @keyframes zoom-out {
        to {
          opacity: 0;
          transform: scale(1.03);
        }
      }

      /* Schnellmenü: ruhige Glaskarte unten in der Mitte, große Ziele für Finger */
      .hcenter {
        position: absolute;
        top: 30px;
        right: 40px;
        bottom: 30px;
        z-index: 58;
        width: min(560px, calc(100% - 80px));
        box-sizing: border-box;
        display: flex;
        flex-direction: column;
        padding: 18px 20px 20px;
        border-radius: 30px;
        background: var(--af-panel);
        border: 1px solid var(--af-line);
        box-shadow: var(--af-shadow);
        backdrop-filter: blur(28px) saturate(1.2);
        -webkit-backdrop-filter: blur(28px) saturate(1.2);
        animation: pip-in 0.5s var(--af-ease) backwards;
      }
      .hlist {
        flex: 1;
        min-height: 0;
        overflow-y: auto;
      }
      .hday {
        margin: 14px 4px 6px;
        font-size: calc(14px * var(--af-fs, 1));
        letter-spacing: 0.12em;
        text-transform: uppercase;
        color: var(--af-ink-3);
      }
      .hrow {
        display: flex;
        align-items: center;
        gap: 14px;
        padding: 12px 14px;
        margin-bottom: 8px;
        border-radius: 18px;
        background: var(--af-chip);
        border: 1px solid var(--af-line);
        font-size: calc(18px * var(--af-fs, 1));
      }
      .hrow .ic {
        font-size: 24px;
        color: var(--af-accent);
      }
      .htext {
        flex: 1;
        min-width: 0;
      }
      .htext .faint {
        font-size: 0.8em;
      }
      .hempty {
        padding: 40px 0;
        text-align: center;
        color: var(--af-ink-3);
      }
      .hbadge {
        position: absolute;
        z-index: 20;
        display: flex;
        align-items: center;
        gap: 6px;
        padding: 8px 14px 8px 11px;
        border: 0;
        border-radius: 999px;
        background: var(--af-chip);
        color: var(--af-ink);
        font: 600 17px / 1 var(--af-sans);
        -webkit-backdrop-filter: blur(16px);
        backdrop-filter: blur(16px);
      }
      .hbadge.top-left {
        top: 30px;
        left: 40px;
      }
      .hbadge.top-right {
        top: 30px;
        right: 40px;
      }
      .hbadge.bottom-left {
        bottom: 70px;
        left: 40px;
      }
      .hbadge.bottom-right {
        bottom: 70px;
        right: 40px;
      }
      .hbadge .ic {
        width: 20px;
        height: 20px;
        transform-origin: 50% 10%;
        animation: af-bell 1.4s ease-in-out 0.3s 2;
      }
      .hbadge {
        animation: af-bell-in 0.4s ease-out;
      }
      @keyframes af-bell {
        0%, 60%, 100% { transform: rotate(0); }
        10% { transform: rotate(14deg); }
        20% { transform: rotate(-12deg); }
        30% { transform: rotate(8deg); }
        40% { transform: rotate(-5deg); }
        50% { transform: rotate(2deg); }
      }
      @keyframes af-bell-in {
        from { opacity: 0; transform: scale(0.85); }
      }
      @media (prefers-reduced-motion: reduce) {
        .hbadge,
        .hbadge .ic {
          animation: none;
        }
      }
      .hfilter {
        display: flex;
        gap: 8px;
        padding: 0 4px 10px;
        flex-wrap: wrap;
      }
      .hfilter button {
        border: 1px solid var(--af-line);
        background: none;
        color: var(--af-ink-2);
        border-radius: 999px;
        padding: 6px 14px;
        font: 500 15px / 1 var(--af-sans);
      }
      .hfilter button.on {
        background: var(--af-accent);
        border-color: var(--af-accent);
        color: var(--af-on-accent, #fff);
      }
      .hcount {
        color: var(--af-ink-2);
        font-weight: 600;
      }
      .hcenter .hclear,
      .hcenter .qclose {
        font: inherit;
        color: var(--af-ink);
        background: var(--af-surface, transparent);
        border: 1px solid var(--af-line);
        border-radius: 999px;
        cursor: pointer;
      }
      .hcenter .hclear {
        margin-top: 12px;
        padding: 10px;
      }
      .qmenu {
        position: absolute;
        left: 50%;
        bottom: 40px;
        transform: translateX(-50%);
        z-index: 58;
        width: min(860px, calc(100% - 80px));
        box-sizing: border-box;
        padding: 18px 20px 20px;
        border-radius: 30px;
        background: var(--af-panel);
        border: 1px solid var(--af-line);
        box-shadow: var(--af-shadow);
        backdrop-filter: blur(28px) saturate(1.2);
        -webkit-backdrop-filter: blur(28px) saturate(1.2);
        animation: pip-in 0.5s var(--af-ease) backwards;
      }
      .qhead {
        display: flex;
        align-items: center;
        justify-content: space-between;
        padding: 0 4px 12px;
        font-size: calc(15px * var(--af-fs, 1));
        letter-spacing: 0.14em;
        text-transform: uppercase;
        color: var(--af-ink-3);
      }
      .qgrid {
        display: grid;
        grid-template-columns: repeat(4, 1fr);
        gap: 10px;
      }
      .qmenu button {
        font: inherit;
        color: var(--af-ink);
        background: var(--af-surface, transparent);
        border: 1px solid var(--af-line);
        border-radius: 18px;
        cursor: pointer;
        -webkit-tap-highlight-color: transparent;
      }
      .qgrid button {
        display: flex;
        flex-direction: column;
        align-items: center;
        gap: 10px;
        padding: 18px 8px 16px;
        font-size: calc(17px * var(--af-fs, 1));
        transition: transform 0.15s var(--af-ease);
      }
      .qgrid button .ic {
        font-size: 30px;
        color: var(--af-ink-2);
      }
      .qgrid button.on .ic {
        color: var(--af-accent);
      }
      .qgrid button:active,
      .qpages button:active {
        transform: scale(0.96);
      }
      .qpages {
        display: grid;
        grid-template-columns: repeat(3, 1fr);
        gap: 10px;
        max-height: min(560px, 60vh);
        overflow-y: auto;
        overscroll-behavior: contain;
      }
      .qpages button {
        padding: 16px 14px;
        font-size: calc(17px * var(--af-fs, 1));
        text-align: left;
        overflow: hidden;
        text-overflow: ellipsis;
        white-space: nowrap;
        transition: transform 0.15s var(--af-ease);
      }
      .qpages button.on {
        border-color: var(--af-accent);
        color: var(--af-accent);
      }
      .qclose {
        width: 40px;
        height: 40px;
        display: grid;
        place-items: center;
        padding: 0;
        font-size: 20px;
      }
      :host([orient="portrait"]) .qgrid {
        grid-template-columns: repeat(3, 1fr);
      }
      /* Pfeile zum Blättern: klein, halb durchsichtig, im freien Rand der unteren Ecken */
      .nav {
        position: absolute;
        bottom: 6px;
        z-index: 24;
        width: 40px;
        height: 40px;
        padding: 0;
        display: grid;
        place-items: center;
        border-radius: 50%;
        border: 1px solid var(--af-line);
        background: var(--af-panel);
        color: var(--af-ink);
        font-size: 20px;
        opacity: 0.28;
        cursor: pointer;
        -webkit-tap-highlight-color: transparent;
        backdrop-filter: blur(12px);
        -webkit-backdrop-filter: blur(12px);
        transition: opacity 0.4s var(--af-ease), transform 0.2s var(--af-ease);
      }
      /* HA-App (Kiosk-Modus auf iPad/iPhone): in einer Ecke liegt das Zahnrad der App – Pfeile mittig an die Seiten */
      :host([app]) .nav {
        bottom: auto;
        top: calc(50% - 20px);
      }
      .nav.prev {
        left: 6px;
      }
      .nav.next {
        right: 6px;
      }
      .nav:active {
        opacity: 0.9;
        transform: scale(0.94);
      }
      .chips {
        position: absolute;
        top: 30px;
        right: 40px;
        display: flex;
        gap: 10px;
        z-index: 20;
      }
      .chip {
        display: flex;
        align-items: center;
        gap: 10px;
        padding: 10px 18px 10px 14px;
        border-radius: 999px;
        background: var(--af-chip);
        border: 1px solid var(--af-line);
        backdrop-filter: blur(14px);
        -webkit-backdrop-filter: blur(14px);
        font-size: calc(17px * var(--af-fs, 1));
        animation: chip-in 0.6s var(--af-ease) backwards;
        cursor: pointer;
      }
      .chip .ic {
        font-size: calc(20px * var(--af-fs, 1));
        color: var(--af-accent);
      }
      /* Stapel wie bei iOS: oberste Erinnerung, darunter angedeutete Karten, Zahl in der Ecke */
      .chips.stack {
        position: absolute;
        cursor: pointer;
      }
      .chips.stack .chip {
        position: relative;
        z-index: 2;
      }
      .chips.stack .layer {
        position: absolute;
        left: 10px;
        right: 10px;
        height: 100%;
        border-radius: 999px;
        background: var(--af-chip);
        border: 1px solid var(--af-line);
        backdrop-filter: blur(14px);
        -webkit-backdrop-filter: blur(14px);
      }
      .chips.stack .l1 {
        top: 9px;
        z-index: 1;
        opacity: 0.85;
        transform: scale(0.95);
      }
      .chips.stack .l2 {
        top: 17px;
        z-index: 0;
        opacity: 0.6;
        transform: scale(0.88);
      }
      .chips.stack .count {
        position: absolute;
        top: -9px;
        right: -9px;
        z-index: 3;
        min-width: 26px;
        height: 26px;
        padding: 0 7px;
        box-sizing: border-box;
        border-radius: 999px;
        display: grid;
        place-items: center;
        font-size: 14px;
        font-weight: 600;
        color: var(--af-bg, #000);
        background: var(--af-accent);
      }
      .chips.open {
        flex-direction: column;
        align-items: flex-end;
      }
      .chip.clear {
        opacity: 0.8;
      }
      @keyframes chip-in {
        from {
          opacity: 0;
          transform: translateY(-8px) scale(0.96);
        }
      }

      .ov {
        position: absolute;
        inset: 0;
        animation: ov-in 0.35s var(--af-ease) backwards;
      }
      @keyframes ov-in {
        from {
          opacity: 0;
        }
      }
      .live {
        position: absolute;
        left: 40px;
        top: 36px;
        display: flex;
        align-items: center;
        gap: 10px;
        padding: 9px 16px;
        border-radius: 999px;
        background: rgba(0, 0, 0, 0.42);
        backdrop-filter: blur(10px);
        -webkit-backdrop-filter: blur(10px);
        font-size: calc(16px * var(--af-fs, 1));
        letter-spacing: 0.14em;
        text-transform: uppercase;
        font-weight: 500;
        z-index: 2;
      }
      .live.small {
        left: 16px;
        top: 16px;
        font-size: calc(14px * var(--af-fs, 1));
        padding: 7px 12px;
      }
      .live i {
        width: 8px;
        height: 8px;
        border-radius: 50%;
        background: var(--af-alert);
        animation: blink 1.6s ease-in-out infinite;
      }
      @keyframes blink {
        50% {
          opacity: 0.25;
        }
      }
      .timer {
        position: absolute;
        left: 0;
        right: 0;
        bottom: 0;
        height: 3px;
        background: rgba(255, 255, 255, 0.08);
        z-index: 2;
      }
      .timer i {
        display: block;
        height: 100%;
        transform-origin: left center;
        animation: shrink linear both;
      }
      @keyframes shrink {
        from {
          transform: scaleX(1);
        }
        to {
          transform: scaleX(0);
        }
      }

      .alarm {
        z-index: 40;
        background: #000;
      }
      .alarm af-camera-view {
        position: absolute;
        inset: 0;
        animation: cam-in 0.6s var(--af-ease) backwards;
      }
      @keyframes cam-in {
        from {
          transform: scale(1.05);
        }
      }
      .alarm .plain {
        position: absolute;
        inset: 0;
        background: radial-gradient(ellipse 70% 60% at 30% 70%, rgba(239, 139, 99, 0.22), transparent 70%), var(--af-bg);
      }
      .alarm .shade {
        position: absolute;
        inset: 0;
        background: linear-gradient(to top, rgba(0, 0, 0, 0.82), rgba(0, 0, 0, 0) 48%), linear-gradient(to bottom, rgba(0, 0, 0, 0.45), rgba(0, 0, 0, 0) 22%);
      }
      .msg {
        position: absolute;
        left: 64px;
        bottom: 66px;
        display: flex;
        align-items: center;
        gap: 34px;
      }
      .bell {
        position: relative;
        width: 96px;
        height: 96px;
        border-radius: 50%;
        background: var(--af-alert);
        color: #22120b;
        display: grid;
        place-items: center;
        font-size: 46px;
        flex: none;
      }
      .bell::before,
      .bell::after {
        content: "";
        position: absolute;
        inset: 0;
        border-radius: 50%;
        border: 2px solid var(--af-alert);
        animation: ring 2.4s var(--af-ease) infinite;
      }
      .bell::after {
        animation-delay: 1.2s;
      }
      @keyframes ring {
        from {
          transform: scale(1);
          opacity: 0.75;
        }
        to {
          transform: scale(1.9);
          opacity: 0;
        }
      }
      .alarm h1 {
        margin: 0;
        font-size: 84px;
        line-height: 1;
      }
      .alarm p {
        margin: 12px 0 0;
        font-size: calc(24px * var(--af-fs, 1));
        color: var(--af-ink-2);
      }
      .alarm .answers {
        margin-top: 20px;
        max-width: calc(100vw - 260px);
        display: flex;
        flex-wrap: wrap;
        gap: 12px;
      }
      .alarm .answers button {
        display: inline-flex;
        align-items: center;
        gap: 10px;
        min-height: 56px;
        padding: 0 22px;
        border-radius: 999px;
        border: 1px solid color-mix(in srgb, var(--af-ink) 25%, transparent);
        background: color-mix(in srgb, var(--af-bg) 55%, transparent);
        backdrop-filter: blur(12px);
        color: var(--af-ink);
        font: inherit;
        font-size: calc(19px * var(--af-fs, 1));
        cursor: pointer;
      }
      .alarm .answers ha-icon,
      .alarm .answers svg {
        width: 1.2em;
        height: 1.2em;
      }
      .alarm .hint {
        position: absolute;
        right: 56px;
        bottom: 74px;
        font-size: calc(17px * var(--af-fs, 1));
        color: var(--af-ink-3);
      }

      /* Waagerechtes Wischen gehört der Einblendung (wegwischen), senkrecht bleibt dem Browser */
      .pip,
      .mcard,
      .chip,
      .ov.notice .box,
      .ov.alarm {
        touch-action: pan-y;
      }
      .pip .snz {
        display: flex;
        gap: 8px;
        margin-top: 8px;
      }
      .pip .snz button {
        font: inherit;
        font-size: calc(13px * var(--af-fs, 1));
        padding: 4px 12px;
        border-radius: 8px;
        border: 1px solid var(--af-line);
        background: var(--af-chip);
        color: var(--af-ink);
        cursor: pointer;
      }
      .pip {
        position: absolute;
        right: 40px;
        bottom: 40px;
        width: 540px;
        z-index: 27;
        border-radius: 30px;
        overflow: hidden;
        background: var(--af-panel);
        border: 1px solid var(--af-line);
        box-shadow: var(--af-shadow);
        animation: pip-in 0.75s var(--af-ease) backwards;
        cursor: pointer;
      }
      @keyframes pip-in {
        from {
          transform: translateX(calc(100% + 64px));
        }
      }
      .pip .v {
        position: relative;
        height: 304px;
      }
      .pip .m {
        padding: 20px 26px 26px;
      }
      .pip .r {
        display: flex;
        align-items: center;
        gap: 12px;
        font-size: calc(22px * var(--af-fs, 1));
        font-weight: 500;
      }
      .pip .r .ic {
        color: var(--af-accent);
        font-size: calc(24px * var(--af-fs, 1));
      }
      .pip .tm {
        margin-left: auto;
        font-size: calc(17px * var(--af-fs, 1));
        color: var(--af-ink-3);
        font-weight: 400;
      }
      .pip .q {
        font-size: calc(18px * var(--af-fs, 1));
        color: var(--af-ink-2);
        margin-top: 8px;
      }

      /* Bild-im-Bild nur als Bild: Titel liegt unten auf dem Video */
      .pip.lay-video .vt {
        position: absolute;
        left: 0;
        right: 0;
        bottom: 0;
        display: flex;
        align-items: center;
        gap: 10px;
        padding: 40px 20px 16px;
        background: linear-gradient(transparent, rgba(0, 0, 0, 0.6));
        color: #fff;
        font-size: calc(20px * var(--af-fs, 1));
        font-weight: 500;
      }
      .pip.lay-video .vt .tm {
        margin-left: auto;
        color: rgba(255, 255, 255, 0.75);
        font-weight: 400;
      }
      .pip.lay-video .m {
        padding: 4px 20px 14px;
      }
      /* Kamera im Vollbild: angetippt oder „gleich im Vollbild“ – bis zur eingestellten Zeit oder bis man schließt */
      .camfull {
        position: absolute;
        inset: 0;
        z-index: 26;
        background-color: var(--af-bg);
        background-image: var(--af-bg-art, none);
        background-size: var(--af-bg-size, auto);
        color: #fff;
        cursor: pointer;
        animation: ov-in 0.5s var(--af-ease) backwards;
      }
      .camfull .v,
      .camfull af-camera-view {
        position: absolute;
        inset: 0;
      }
      /* Zwei Kameras gleichzeitig: Streams nebeneinander */
      .v.two {
        display: grid;
        grid-template-columns: 1fr 1fr;
        gap: 4px;
      }
      .pip.pip.two {
        width: min(1080px, calc(100% - 80px));
      }
      .v.two af-camera-view {
        position: relative;
        inset: auto;
        min-width: 0;
        height: 100%;
      }
      .cf-top,
      .cf-bottom {
        position: absolute;
        left: 0;
        right: 0;
        display: flex;
        align-items: center;
        gap: 18px;
        padding: 28px 36px;
        z-index: 2;
      }
      .cf-top {
        top: 0;
        background: linear-gradient(rgba(0, 0, 0, 0.55), transparent);
      }
      .cf-bottom {
        bottom: 0;
        padding-top: 60px;
        background: linear-gradient(transparent, rgba(0, 0, 0, 0.55));
      }
      .cf-top .live {
        position: static;
      }
      .cf-t {
        display: flex;
        align-items: center;
        gap: 12px;
        flex: 1;
        min-width: 0;
        font-size: calc(26px * var(--af-fs, 1));
        font-weight: 500;
      }
      .cf-t .tm {
        color: rgba(255, 255, 255, 0.75);
        font-size: calc(18px * var(--af-fs, 1));
        font-weight: 400;
      }
      .cf-x {
        width: 56px;
        height: 56px;
        border-radius: 50%;
        display: grid;
        place-items: center;
        font-size: 24px;
        background: rgba(0, 0, 0, 0.42);
        backdrop-filter: blur(10px);
        -webkit-backdrop-filter: blur(10px);
      }
      .cf-bottom .q {
        flex: 1;
        font-size: calc(20px * var(--af-fs, 1));
      }
      .cf-bottom .hint {
        font-size: calc(16px * var(--af-fs, 1));
        color: rgba(255, 255, 255, 0.7);
      }
      .cf-bottom .snz {
        margin: 0;
      }
      .camfull .timer {
        z-index: 3;
      }

      .notice {
        z-index: 30;
        display: grid;
        place-items: center;
        background: var(--af-veil);
        backdrop-filter: blur(22px) saturate(1.1);
        -webkit-backdrop-filter: blur(22px) saturate(1.1);
      }
      .popup {
        z-index: 25;
        display: grid;
        place-items: center;
        background: var(--af-veil);
        backdrop-filter: blur(18px);
        -webkit-backdrop-filter: blur(18px);
      }
      .pbox {
        width: min(760px, 86%);
        max-height: 86%;
        overflow: auto;
        padding: 28px;
        border-radius: 36px;
        background: var(--af-panel);
        border: 1px solid var(--af-line);
        box-shadow: var(--af-shadow);
        animation: box-in 0.5s var(--af-ease) backwards;
      }
      .ptitle {
        font-size: 34px;
        margin: 4px 4px 18px;
      }
      /* Einzelheiten einer Laufband-Zeile */
      .tdetail .tbody {
        margin: 0 4px 18px;
        font-size: 21px;
        line-height: 1.45;
        color: var(--af-ink-2);
        white-space: pre-line;
      }
      .tdetail .trows {
        display: grid;
        grid-template-columns: 1fr auto;
        gap: 10px 28px;
        margin: 0 4px;
        font-size: 22px;
        color: var(--af-ink-2);
      }
      .tdetail .trows b {
        font-weight: 500;
        color: var(--af-ink);
        text-align: right;
      }
      .ask {
        z-index: 45;
      }
      .ask h2 {
        font-size: 40px;
        overflow-wrap: anywhere;
      }
      .choices {
        display: flex;
        justify-content: center;
        gap: 16px;
        margin-top: 34px;
      }
      .choices button {
        font: 500 22px/1 var(--af-sans);
        padding: 18px 40px;
        border-radius: 999px;
        border: 1px solid var(--af-line);
        background: transparent;
        color: var(--af-ink);
        cursor: pointer;
      }
      .choices .yes {
        background: var(--af-accent);
        border-color: transparent;
        color: var(--af-bg);
      }
      .toast {
        position: absolute;
        z-index: 60;
        left: 50%;
        bottom: 34px;
        transform: translateX(-50%);
        display: flex;
        align-items: center;
        gap: 10px;
        padding: 13px 22px;
        border-radius: 999px;
        background: var(--af-chip);
        backdrop-filter: blur(14px);
        -webkit-backdrop-filter: blur(14px);
        border: 1px solid var(--af-line);
        color: var(--af-ink);
        font-size: calc(18px * var(--af-fs, 1));
        white-space: nowrap;
        animation: toast 2.6s var(--af-ease) both;
        pointer-events: none;
      }
      .toast .ic {
        color: var(--af-good);
        font-size: calc(20px * var(--af-fs, 1));
      }
      .toast.bad .ic {
        color: var(--af-alert);
      }
      @keyframes toast {
        0% {
          opacity: 0;
          transform: translate(-50%, 10px);
        }
        12%,
        82% {
          opacity: 1;
          transform: translate(-50%, 0);
        }
        100% {
          opacity: 0;
          transform: translate(-50%, 0);
        }
      }
      .box {
        width: 620px;
        padding: 56px 56px 42px;
        border-radius: 44px;
        background: var(--af-panel);
        border: 1px solid var(--af-line);
        box-shadow: var(--af-shadow);
        text-align: center;
        animation: box-in 0.6s var(--af-ease) backwards;
      }
      @keyframes box-in {
        from {
          transform: translateY(18px) scale(0.98);
        }
      }
      .icw {
        width: 112px;
        height: 112px;
        margin: 0 auto;
        border-radius: 50%;
        display: grid;
        place-items: center;
        background: var(--af-accent-soft);
        color: var(--af-accent);
        font-size: 56px;
      }
      .box h2 {
        margin: 28px 0 0;
        font-size: 56px;
        line-height: 1.05;
      }
      .box .sub {
        font-size: calc(21px * var(--af-fs, 1));
        color: var(--af-ink-2);
        margin-top: 12px;
      }
      .stats {
        display: flex;
        justify-content: center;
        gap: 64px;
        margin-top: 34px;
      }
      .stats .k {
        font-size: calc(15px * var(--af-fs, 1));
        letter-spacing: 0.16em;
        text-transform: uppercase;
        color: var(--af-ink-3);
      }
      .stats .val {
        font-size: 34px;
        margin-top: 6px;
      }
      .pill {
        display: inline-block;
        margin-top: 38px;
        padding: 17px 44px;
        border-radius: 999px;
        background: var(--af-ink);
        color: var(--af-bg);
        font-size: calc(19px * var(--af-fs, 1));
        font-weight: 500;
        cursor: pointer;
      }
      .fine {
        font-size: calc(16px * var(--af-fs, 1));
        color: var(--af-ink-3);
        margin-top: 18px;
      }

      /* Musik-Cover: Karte unten rechts (wie das Kamera-Bild-im-Bild) oder Vollbild */
      .mcard {
        position: absolute;
        right: 40px;
        bottom: 40px;
        width: 620px;
        box-sizing: border-box;
        z-index: 27;
        display: flex;
        align-items: center;
        gap: 26px;
        padding: 22px 30px 22px 22px;
        border-radius: 32px;
        background: var(--af-panel);
        border: 1px solid var(--af-line);
        box-shadow: var(--af-shadow);
        backdrop-filter: blur(24px) saturate(1.2);
        -webkit-backdrop-filter: blur(24px) saturate(1.2);
        animation: pip-in 0.75s var(--af-ease) backwards;
        cursor: pointer;
      }
      .art {
        flex: none;
        width: 176px;
        height: 176px;
        border-radius: 20px;
        background-color: var(--af-surface);
        background-image: radial-gradient(circle at 30% 25%, var(--af-accent-soft), transparent 70%);
        background-position: center;
        background-size: cover;
        background-repeat: no-repeat;
        border: 1px solid var(--af-line);
        display: grid;
        place-items: center;
        color: var(--af-accent);
        font-size: 64px;
        animation: art-in 0.6s var(--af-ease) backwards;
      }
      @keyframes art-in {
        from {
          opacity: 0;
          transform: scale(0.96);
        }
      }
      /* Mini-Karte: klein, ruhig, bleibt während der Wiedergabe */
      .mmini {
        position: absolute;
        right: 32px;
        bottom: 32px;
        width: 440px;
        box-sizing: border-box;
        z-index: 26;
        display: flex;
        align-items: center;
        gap: 18px;
        padding: 14px 22px 14px 14px;
        border-radius: 24px;
        background: var(--af-panel);
        border: 1px solid var(--af-line);
        box-shadow: var(--af-shadow);
        backdrop-filter: blur(24px) saturate(1.2);
        -webkit-backdrop-filter: blur(24px) saturate(1.2);
        animation: pip-in 0.75s var(--af-ease) backwards;
        cursor: pointer;
        transition: opacity 0.6s var(--af-ease);
      }
      .mmini.paused {
        opacity: 0.7;
      }
      /* Optik pro Ereignis (Musik-Banner und Kamera-Bild-im-Bild): Ecke, Größe, ohne Hintergrund, Form */
      .mmini {
        --edge: 32px;
      }
      .mcard,
      .pip {
        --edge: 40px;
      }
      :is(.mmini, .mcard, .pip).pos-bottom-left {
        right: auto;
        left: var(--edge);
      }
      :is(.mmini, .mcard, .pip).pos-top-right,
      :is(.mmini, .mcard, .pip).pos-top-left {
        bottom: auto;
        top: var(--edge);
      }
      :is(.mmini, .mcard, .pip).pos-top-left {
        right: auto;
        left: var(--edge);
      }
      :is(.mmini, .mcard, .pip):is(.pos-bottom-left, .pos-top-left) {
        animation-name: pip-in-left;
      }
      @keyframes pip-in-left {
        from {
          transform: translateX(calc(-100% - 64px));
        }
      }
      :is(.mmini, .mcard, .pip).size-small {
        zoom: 0.8;
      }
      :is(.mmini, .mcard, .pip).size-large {
        zoom: 1.3;
      }
      :is(.mmini, .mcard).bare {
        background: none;
        border-color: transparent;
        box-shadow: none;
        backdrop-filter: none;
        -webkit-backdrop-filter: none;
        text-shadow: 0 1px 12px rgba(0, 0, 0, 0.45);
      }
      /* Leiste über die ganze Breite */
      :is(.mmini, .mcard).lay-bar {
        left: var(--edge);
        right: var(--edge);
        width: auto;
        padding: 10px 26px 10px 10px;
        border-radius: 20px;
        animation-name: ov-in;
      }
      :is(.mmini, .mcard).lay-bar .art {
        width: 64px;
        height: 64px;
        border-radius: 12px;
        font-size: 28px;
      }
      :is(.mmini, .mcard).lay-bar .mtitle {
        font-size: 24px;
        margin-top: 4px;
        -webkit-line-clamp: 1;
      }
      :is(.mmini, .mcard).lay-bar .martist {
        margin-top: 2px;
      }
      :is(.mmini, .mcard).lay-bar .prog .times {
        display: none;
      }
      /* Pille: klein, eine Zeile – rundes Cover, Titel · Künstler */
      .mmini.lay-pill,
      .mcard.lay-pill {
        width: auto;
        /* wächst mit Titel und Künstler – höchstens bis an den anderen Rand */
        max-width: calc(100% - 2 * var(--edge));
        box-sizing: border-box;
        gap: 12px;
        padding: 6px 22px 6px 6px;
        border-radius: 999px;
        /* leicht durchscheinend wie Milchglas – das Bild dahinter bleibt zu ahnen */
        background: color-mix(in srgb, var(--af-panel) 58%, transparent);
        -webkit-backdrop-filter: blur(20px) saturate(1.4);
        backdrop-filter: blur(20px) saturate(1.4);
      }
      :is(.mmini, .mcard).lay-pill .art {
        width: 48px;
        height: 48px;
        border-radius: 50%;
        font-size: 22px;
      }
      :is(.mmini, .mcard).lay-pill .mtext {
        display: flex;
        align-items: baseline;
        gap: 10px;
        min-width: 0;
        white-space: nowrap;
      }
      :is(.mmini, .mcard).lay-pill :is(.mlabel, .bar, .prog, .malbum) {
        display: none;
      }
      :is(.mmini, .mcard).lay-pill .mtitle {
        font-size: 19px;
        margin: 0;
        flex: 0 1 auto;
        min-width: 0;
        overflow: hidden;
        text-overflow: ellipsis;
        -webkit-line-clamp: 1;
      }
      :is(.mmini, .mcard).lay-pill .martist {
        font-size: calc(15px * var(--af-fs, 1));
        margin: 0;
        flex: 0 1 auto;
        min-width: 0;
        overflow: hidden;
        text-overflow: ellipsis;
      }
      :host([orient="portrait"]) :is(.mmini, .mcard).lay-pill {
        width: auto;
        max-width: calc(100% - 64px);
      }
      :host([orient="portrait"]) :is(.mmini, .mcard).lay-pill:is(.pos-bottom-right, .pos-top-right) {
        left: auto;
      }
      /* Großes Cover, Text darunter */
      :is(.mmini, .mcard).lay-cover {
        flex-direction: column;
        align-items: stretch;
        gap: 14px;
        width: 300px;
        padding: 14px 14px 18px;
      }
      .mcard.lay-cover {
        width: 380px;
      }
      :is(.mmini, .mcard).lay-cover .art {
        width: 100%;
        height: auto;
        aspect-ratio: 1;
      }
      .mmini .art {
        width: 84px;
        height: 84px;
        border-radius: 14px;
        font-size: 34px;
      }
      .mmini .mlabel {
        font-size: calc(12px * var(--af-fs, 1));
      }
      .mmini .mtitle {
        font-size: 22px;
        margin-top: 6px;
        -webkit-line-clamp: 1;
      }
      .mmini .martist {
        font-size: calc(15px * var(--af-fs, 1));
        margin-top: 3px;
      }
      .mmini .bar {
        margin-top: 10px;
        height: 3px;
      }
      .mtext {
        flex: 1;
        min-width: 0;
        animation: ov-in 0.5s var(--af-ease) backwards;
      }
      .mlabel {
        display: flex;
        align-items: center;
        gap: 8px;
        font-size: calc(15px * var(--af-fs, 1));
        letter-spacing: 0.14em;
        text-transform: uppercase;
        font-weight: 500;
        color: var(--af-ink-3);
        white-space: nowrap;
        overflow: hidden;
        text-overflow: ellipsis;
      }
      .mlabel .ic {
        font-size: calc(17px * var(--af-fs, 1));
        color: var(--af-accent);
      }
      .mtitle {
        font-size: 32px;
        line-height: 1.12;
        margin-top: 10px;
        display: -webkit-box;
        -webkit-line-clamp: 2;
        -webkit-box-orient: vertical;
        overflow: hidden;
      }
      .martist {
        font-size: calc(19px * var(--af-fs, 1));
        color: var(--af-ink-2);
        margin-top: 6px;
        white-space: nowrap;
        overflow: hidden;
        text-overflow: ellipsis;
      }
      .malbum {
        font-size: calc(19px * var(--af-fs, 1));
        color: var(--af-ink-3);
        margin-top: 6px;
      }
      .prog {
        margin-top: 18px;
      }
      .bar {
        height: 4px;
        border-radius: 2px;
        background: var(--af-line);
        overflow: hidden;
      }
      .bar i {
        display: block;
        height: 100%;
        background: var(--af-ink);
        border-radius: 2px;
        transform-origin: left center;
        transition: transform 1s linear;
      }
      .times {
        display: flex;
        justify-content: space-between;
        font-size: calc(15px * var(--af-fs, 1));
        color: var(--af-ink-3);
        margin-top: 8px;
      }
      .mfull {
        z-index: 25;
        background: #000;
        overflow: hidden;
        cursor: pointer;
        /* Über dem unscharfen Cover ist Schrift immer hell */
        --af-ink: #fff;
        --af-ink-2: rgba(255, 255, 255, 0.78);
        --af-ink-3: rgba(255, 255, 255, 0.55);
        --af-line: rgba(255, 255, 255, 0.2);
        color: var(--af-ink);
      }
      .mbg {
        position: absolute;
        inset: -80px;
        background: center / cover no-repeat;
        filter: blur(70px) saturate(1.5) brightness(0.62);
        transform: scale(1.1);
        animation: kb-slow 40s linear both;
      }
      .mbg.none {
        background: radial-gradient(ellipse 60% 70% at 30% 40%, var(--af-accent), transparent 70%), #111;
        filter: blur(40px) brightness(0.5);
      }
      @keyframes kb-slow {
        to {
          transform: scale(1.25) rotate(2deg);
        }
      }
      .mveil {
        position: absolute;
        inset: 0;
        background: linear-gradient(to right, rgba(0, 0, 0, 0.12), rgba(0, 0, 0, 0.38));
      }
      .mwrap {
        position: absolute;
        inset: 0;
        display: flex;
        align-items: center;
        gap: 76px;
        padding: 0 110px;
      }
      .mfull .art {
        width: 470px;
        height: 470px;
        border-radius: 30px;
        font-size: 150px;
        border: 0;
        box-shadow: 0 40px 110px rgba(0, 0, 0, 0.55);
        animation-duration: 0.9s;
      }
      .mfull .mlabel {
        font-size: calc(16px * var(--af-fs, 1));
      }
      .mfull .mtitle {
        font-size: 66px;
        line-height: 1.04;
        margin-top: 18px;
        -webkit-line-clamp: 3;
      }
      .mfull .martist {
        font-size: 30px;
        margin-top: 14px;
      }
      .mfull .prog {
        margin-top: 44px;
      }
      .mfull .bar {
        height: 5px;
      }
      .mfull .times {
        font-size: calc(16px * var(--af-fs, 1));
        margin-top: 10px;
      }

      .control {
        z-index: 26;
        background: var(--af-bg);
        color: var(--af-ink);
        font-family: var(--af-sans);
      }
      .control.covered {
        visibility: hidden;
      }
      .control iframe {
        position: absolute;
        inset: 0;
        width: 100%;
        height: 100%;
        border: 0;
        /* Stilfarbe statt Grau, solange das Dashboard lädt – der Wechsel bleibt ruhig */
        background: var(--af-bg);
      }
      .back {
        position: absolute;
        left: 50%;
        bottom: 22px;
        transform: translateX(-50%);
        display: flex;
        align-items: center;
        gap: 10px;
        padding: 13px 22px;
        border-radius: 999px;
        background: var(--af-chip);
        backdrop-filter: blur(14px);
        -webkit-backdrop-filter: blur(14px);
        border: 1px solid var(--af-line);
        font-size: calc(17px * var(--af-fs, 1));
        font-weight: 500;
        cursor: pointer;
      }
      .back span {
        color: var(--af-ink-3);
        font-weight: 400;
      }

      /* Hochformat: Overlays auf die schmale Bühne anpassen */
      :host([orient="portrait"]) .msg {
        left: 48px;
        right: 48px;
        bottom: 120px;
        flex-direction: column;
        align-items: flex-start;
        gap: 26px;
      }
      :host([orient="portrait"]) .alarm h1 {
        font-size: 68px;
      }
      :host([orient="portrait"]) .alarm .hint {
        right: auto;
        left: 48px;
        bottom: 56px;
      }
      :host([orient="portrait"]) .pip,
      :host([orient="portrait"]) .mmini {
        left: 32px;
        right: 32px;
        width: auto;
      }
      :host([orient="portrait"]) .mcard {
        right: 32px;
        left: 32px;
        width: auto;
        bottom: 40px;
      }
      :host([orient="portrait"]) :is(.mmini, .mcard).lay-cover {
        width: 340px;
      }
      :host([orient="portrait"]) :is(.mmini, .mcard).lay-cover:is(.pos-bottom-right, .pos-top-right) {
        left: auto;
      }
      :host([orient="portrait"]) .pip .v {
        height: 420px;
      }
      :host([orient="portrait"]) .box {
        width: auto;
        margin: 0 40px;
      }
      :host([orient="portrait"]) .mwrap {
        flex-direction: column;
        justify-content: center;
        align-items: flex-start;
        gap: 56px;
        padding: 0 72px;
      }
      :host([orient="portrait"]) .mfull .art {
        width: 560px;
        height: 560px;
        align-self: center;
      }
      :host([orient="portrait"]) .mtext {
        width: 100%;
      }

      @media (prefers-reduced-motion: reduce) {
        /* Seitenwechsel: kurz überblenden statt hart umschalten */
        .layer {
          animation: fade-in 0.3s ease backwards;
        }
        .layer.out {
          animation: fade-out 0.3s ease both;
        }
        .leaving.leaving.leaving.leaving {
          animation: ov-out 0.2s linear forwards !important;
        }
        .pip,
        .mcard,
        .mbg,
        .art,
        .box,
        .alarm af-camera-view,
        .bell::before,
        .bell::after,
        .live i {
          animation-duration: 0.01s;
        }
      }
    `];var Jr=It;O("af-display",Jr);export{nn as a,G as b,Ld as c,yt as d,Qa as e,Id as f,pn as g,ee as h,p as i,L as j,c as k,te as l,qd as m,u as n,we as o,Ni as p,ne as q,mp as r,Ne as s,Xe as t,U as u,mr as v,Re as w,Rn as x,Hi as y,Ii as z,Fn as A,yp as B,Wn as C,qn as D,Un as E,xp as F,wp as G,Kt as H,bl as I,Mt as J,ge as K,hs as L,Sr as M,O as N,St as O,Yl as P,Ls as Q,Vh as R,nc as S,Gh as T,tf as U,Zn as V,Ef as W,kc as X,to as Y,em as Z,om as _,ja as $,co as aa,rm as ba,nm as ca,Vr as da,ld as ea,oo as fa};
