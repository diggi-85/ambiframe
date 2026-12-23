import{a as rd,b as sd}from"./chunk-5BEVYMCJ.js";var Zo=rd((Ko,Go)=>{var Vo=(function(){var i=function(x,S){var k=236,T=17,M=x,A=e[S],v=null,y=0,N=null,L=[],C={},Y=function(D,H){y=M*4+17,v=(function(E){for(var I=new Array(E),R=0;R<E;R+=1){I[R]=new Array(E);for(var U=0;U<E;U+=1)I[R][U]=null}return I})(y),ee(0,0),ee(y-7,0),ee(0,y-7),be(),fe(),Ie(D,H),M>=7&&Te(D),N==null&&(N=ha(M,A,L)),Ee(N,H)},ee=function(D,H){for(var E=-1;E<=7;E+=1)if(!(D+E<=-1||y<=D+E))for(var I=-1;I<=7;I+=1)H+I<=-1||y<=H+I||(0<=E&&E<=6&&(I==0||I==6)||0<=I&&I<=6&&(E==0||E==6)||2<=E&&E<=4&&2<=I&&I<=4?v[D+E][H+I]=!0:v[D+E][H+I]=!1)},ce=function(){for(var D=0,H=0,E=0;E<8;E+=1){Y(!0,E);var I=n.getLostPoint(C);(E==0||D>I)&&(D=I,H=E)}return H},fe=function(){for(var D=8;D<y-8;D+=1)v[D][6]==null&&(v[D][6]=D%2==0);for(var H=8;H<y-8;H+=1)v[6][H]==null&&(v[6][H]=H%2==0)},be=function(){for(var D=n.getPatternPosition(M),H=0;H<D.length;H+=1)for(var E=0;E<D.length;E+=1){var I=D[H],R=D[E];if(v[I][R]==null)for(var U=-2;U<=2;U+=1)for(var X=-2;X<=2;X+=1)U==-2||U==2||X==-2||X==2||U==0&&X==0?v[I+U][R+X]=!0:v[I+U][R+X]=!1}},Te=function(D){for(var H=n.getBCHTypeNumber(M),E=0;E<18;E+=1){var I=!D&&(H>>E&1)==1;v[Math.floor(E/3)][E%3+y-8-3]=I}for(var E=0;E<18;E+=1){var I=!D&&(H>>E&1)==1;v[E%3+y-8-3][Math.floor(E/3)]=I}},Ie=function(D,H){for(var E=A<<3|H,I=n.getBCHTypeInfo(E),R=0;R<15;R+=1){var U=!D&&(I>>R&1)==1;R<6?v[R][8]=U:R<8?v[R+1][8]=U:v[y-15+R][8]=U}for(var R=0;R<15;R+=1){var U=!D&&(I>>R&1)==1;R<8?v[8][y-R-1]=U:R<9?v[8][15-R-1+1]=U:v[8][15-R-1]=U}v[y-8][8]=!D},Ee=function(D,H){for(var E=-1,I=y-1,R=7,U=0,X=n.getMaskFunction(H),Z=y-1;Z>0;Z-=2)for(Z==6&&(Z-=1);;){for(var me=0;me<2;me+=1)if(v[I][Z-me]==null){var ye=!1;U<D.length&&(ye=(D[U]>>>R&1)==1);var J=X(I,Z-me);J&&(ye=!ye),v[I][Z-me]=ye,R-=1,R==-1&&(U+=1,R=7)}if(I+=E,I<0||y<=I){I-=E,E=-E;break}}},Ze=function(D,H){for(var E=0,I=0,R=0,U=new Array(H.length),X=new Array(H.length),Z=0;Z<H.length;Z+=1){var me=H[Z].dataCount,ye=H[Z].totalCount-me;I=Math.max(I,me),R=Math.max(R,ye),U[Z]=new Array(me);for(var J=0;J<U[Z].length;J+=1)U[Z][J]=255&D.getBuffer()[J+E];E+=me;var Re=n.getErrorCorrectPolynomial(ye),Oe=s(U[Z],Re.getLength()-1),$s=Oe.mod(Re);X[Z]=new Array(Re.getLength()-1);for(var J=0;J<X[Z].length;J+=1){var Ms=J+$s.getLength()-X[Z].length;X[Z][J]=Ms>=0?$s.getAt(Ms):0}}for(var Ss=0,J=0;J<H.length;J+=1)Ss+=H[J].totalCount;for(var Qn=new Array(Ss),oi=0,J=0;J<I;J+=1)for(var Z=0;Z<H.length;Z+=1)J<U[Z].length&&(Qn[oi]=U[Z][J],oi+=1);for(var J=0;J<R;J+=1)for(var Z=0;Z<H.length;Z+=1)J<X[Z].length&&(Qn[oi]=X[Z][J],oi+=1);return Qn},ha=function(D,H,E){for(var I=o.getRSBlocks(D,H),R=l(),U=0;U<E.length;U+=1){var X=E[U];R.put(X.getMode(),4),R.put(X.getLength(),n.getLengthInBits(X.getMode(),D)),X.write(R)}for(var Z=0,U=0;U<I.length;U+=1)Z+=I[U].dataCount;if(R.getLengthInBits()>Z*8)throw"code length overflow. ("+R.getLengthInBits()+">"+Z*8+")";for(R.getLengthInBits()+4<=Z*8&&R.put(0,4);R.getLengthInBits()%8!=0;)R.putBit(!1);for(;!(R.getLengthInBits()>=Z*8||(R.put(k,8),R.getLengthInBits()>=Z*8));)R.put(T,8);return Ze(R,I)};C.addData=function(D,H){H=H||"Byte";var E=null;switch(H){case"Numeric":E=c(D);break;case"Alphanumeric":E=h(D);break;case"Byte":E=f(D);break;case"Kanji":E=u(D);break;default:throw"mode:"+H}L.push(E),N=null},C.isDark=function(D,H){if(D<0||y<=D||H<0||y<=H)throw D+","+H;return v[D][H]},C.getModuleCount=function(){return y},C.make=function(){if(M<1){for(var D=1;D<40;D++){for(var H=o.getRSBlocks(D,A),E=l(),I=0;I<L.length;I++){var R=L[I];E.put(R.getMode(),4),E.put(R.getLength(),n.getLengthInBits(R.getMode(),D)),R.write(E)}for(var U=0,I=0;I<H.length;I++)U+=H[I].dataCount;if(E.getLengthInBits()<=U*8)break}M=D}Y(!1,ce())},C.createTableTag=function(D,H){D=D||2,H=typeof H>"u"?D*4:H;var E="";E+='<table style="',E+=" border-width: 0px; border-style: none;",E+=" border-collapse: collapse;",E+=" padding: 0px; margin: "+H+"px;",E+='">',E+="<tbody>";for(var I=0;I<C.getModuleCount();I+=1){E+="<tr>";for(var R=0;R<C.getModuleCount();R+=1)E+='<td style="',E+=" border-width: 0px; border-style: none;",E+=" border-collapse: collapse;",E+=" padding: 0px; margin: 0px;",E+=" width: "+D+"px;",E+=" height: "+D+"px;",E+=" background-color: ",E+=C.isDark(I,R)?"#000000":"#ffffff",E+=";",E+='"/>';E+="</tr>"}return E+="</tbody>",E+="</table>",E},C.createSvgTag=function(D,H,E,I){var R={};typeof arguments[0]=="object"&&(R=arguments[0],D=R.cellSize,H=R.margin,E=R.alt,I=R.title),D=D||2,H=typeof H>"u"?D*4:H,E=typeof E=="string"?{text:E}:E||{},E.text=E.text||null,E.id=E.text?E.id||"qrcode-description":null,I=typeof I=="string"?{text:I}:I||{},I.text=I.text||null,I.id=I.text?I.id||"qrcode-title":null;var U=C.getModuleCount()*D+H*2,X,Z,me,ye,J="",Re;for(Re="l"+D+",0 0,"+D+" -"+D+",0 0,-"+D+"z ",J+='<svg version="1.1" xmlns="http://www.w3.org/2000/svg"',J+=R.scalable?"":' width="'+U+'px" height="'+U+'px"',J+=' viewBox="0 0 '+U+" "+U+'" ',J+=' preserveAspectRatio="xMinYMin meet"',J+=I.text||E.text?' role="img" aria-labelledby="'+Ye([I.id,E.id].join(" ").trim())+'"':"",J+=">",J+=I.text?'<title id="'+Ye(I.id)+'">'+Ye(I.text)+"</title>":"",J+=E.text?'<description id="'+Ye(E.id)+'">'+Ye(E.text)+"</description>":"",J+='<rect width="100%" height="100%" fill="white" cx="0" cy="0"/>',J+='<path d="',me=0;me<C.getModuleCount();me+=1)for(ye=me*D+H,X=0;X<C.getModuleCount();X+=1)C.isDark(me,X)&&(Z=X*D+H,J+="M"+Z+","+ye+Re);return J+='" stroke="transparent" fill="black"/>',J+="</svg>",J},C.createDataURL=function(D,H){D=D||2,H=typeof H>"u"?D*4:H;var E=C.getModuleCount()*D+H*2,I=H,R=E-H;return _(E,E,function(U,X){if(I<=U&&U<R&&I<=X&&X<R){var Z=Math.floor((U-I)/D),me=Math.floor((X-I)/D);return C.isDark(me,Z)?0:1}else return 1})},C.createImgTag=function(D,H,E){D=D||2,H=typeof H>"u"?D*4:H;var I=C.getModuleCount()*D+H*2,R="";return R+="<img",R+=' src="',R+=C.createDataURL(D,H),R+='"',R+=' width="',R+=I,R+='"',R+=' height="',R+=I,R+='"',E&&(R+=' alt="',R+=Ye(E),R+='"'),R+="/>",R};var Ye=function(D){for(var H="",E=0;E<D.length;E+=1){var I=D.charAt(E);switch(I){case"<":H+="&lt;";break;case">":H+="&gt;";break;case"&":H+="&amp;";break;case'"':H+="&quot;";break;default:H+=I;break}}return H},fa=function(D){var H=1;D=typeof D>"u"?H*2:D;var E=C.getModuleCount()*H+D*2,I=D,R=E-D,U,X,Z,me,ye,J={"\u2588\u2588":"\u2588","\u2588 ":"\u2580"," \u2588":"\u2584","  ":" "},Re={"\u2588\u2588":"\u2580","\u2588 ":"\u2580"," \u2588":" ","  ":" "},Oe="";for(U=0;U<E;U+=2){for(Z=Math.floor((U-I)/H),me=Math.floor((U+1-I)/H),X=0;X<E;X+=1)ye="\u2588",I<=X&&X<R&&I<=U&&U<R&&C.isDark(Z,Math.floor((X-I)/H))&&(ye=" "),I<=X&&X<R&&I<=U+1&&U+1<R&&C.isDark(me,Math.floor((X-I)/H))?ye+=" ":ye+="\u2588",Oe+=D<1&&U+1>=R?Re[ye]:J[ye];Oe+=`
`}return E%2&&D>0?Oe.substring(0,Oe.length-E-1)+Array(E+1).join("\u2580"):Oe.substring(0,Oe.length-1)};return C.createASCII=function(D,H){if(D=D||1,D<2)return fa(H);D-=1,H=typeof H>"u"?D*2:H;var E=C.getModuleCount()*D+H*2,I=H,R=E-H,U,X,Z,me,ye=Array(D+1).join("\u2588\u2588"),J=Array(D+1).join("  "),Re="",Oe="";for(U=0;U<E;U+=1){for(Z=Math.floor((U-I)/D),Oe="",X=0;X<E;X+=1)me=1,I<=X&&X<R&&I<=U&&U<R&&C.isDark(Z,Math.floor((X-I)/D))&&(me=0),Oe+=me?ye:J;for(Z=0;Z<D;Z+=1)Re+=Oe+`
`}return Re.substring(0,Re.length-1)},C.renderTo2dContext=function(D,H){H=H||2;for(var E=C.getModuleCount(),I=0;I<E;I++)for(var R=0;R<E;R++)D.fillStyle=C.isDark(I,R)?"black":"white",D.fillRect(I*H,R*H,H,H)},C};i.stringToBytesFuncs={default:function(x){for(var S=[],k=0;k<x.length;k+=1){var T=x.charCodeAt(k);S.push(T&255)}return S}},i.stringToBytes=i.stringToBytesFuncs.default,i.createStringToBytes=function(x,S){var k=(function(){for(var M=w(x),A=function(){var fe=M.read();if(fe==-1)throw"eof";return fe},v=0,y={};;){var N=M.read();if(N==-1)break;var L=A(),C=A(),Y=A(),ee=String.fromCharCode(N<<8|L),ce=C<<8|Y;y[ee]=ce,v+=1}if(v!=S)throw v+" != "+S;return y})(),T=63;return function(M){for(var A=[],v=0;v<M.length;v+=1){var y=M.charCodeAt(v);if(y<128)A.push(y);else{var N=k[M.charAt(v)];typeof N=="number"?(N&255)==N?A.push(N):(A.push(N>>>8),A.push(N&255)):A.push(T)}}return A}};var a={MODE_NUMBER:1,MODE_ALPHA_NUM:2,MODE_8BIT_BYTE:4,MODE_KANJI:8},e={L:1,M:0,Q:3,H:2},t={PATTERN000:0,PATTERN001:1,PATTERN010:2,PATTERN011:3,PATTERN100:4,PATTERN101:5,PATTERN110:6,PATTERN111:7},n=(function(){var x=[[],[6,18],[6,22],[6,26],[6,30],[6,34],[6,22,38],[6,24,42],[6,26,46],[6,28,50],[6,30,54],[6,32,58],[6,34,62],[6,26,46,66],[6,26,48,70],[6,26,50,74],[6,30,54,78],[6,30,56,82],[6,30,58,86],[6,34,62,90],[6,28,50,72,94],[6,26,50,74,98],[6,30,54,78,102],[6,28,54,80,106],[6,32,58,84,110],[6,30,58,86,114],[6,34,62,90,118],[6,26,50,74,98,122],[6,30,54,78,102,126],[6,26,52,78,104,130],[6,30,56,82,108,134],[6,34,60,86,112,138],[6,30,58,86,114,142],[6,34,62,90,118,146],[6,30,54,78,102,126,150],[6,24,50,76,102,128,154],[6,28,54,80,106,132,158],[6,32,58,84,110,136,162],[6,26,54,82,110,138,166],[6,30,58,86,114,142,170]],S=1335,k=7973,T=21522,M={},A=function(v){for(var y=0;v!=0;)y+=1,v>>>=1;return y};return M.getBCHTypeInfo=function(v){for(var y=v<<10;A(y)-A(S)>=0;)y^=S<<A(y)-A(S);return(v<<10|y)^T},M.getBCHTypeNumber=function(v){for(var y=v<<12;A(y)-A(k)>=0;)y^=k<<A(y)-A(k);return v<<12|y},M.getPatternPosition=function(v){return x[v-1]},M.getMaskFunction=function(v){switch(v){case t.PATTERN000:return function(y,N){return(y+N)%2==0};case t.PATTERN001:return function(y,N){return y%2==0};case t.PATTERN010:return function(y,N){return N%3==0};case t.PATTERN011:return function(y,N){return(y+N)%3==0};case t.PATTERN100:return function(y,N){return(Math.floor(y/2)+Math.floor(N/3))%2==0};case t.PATTERN101:return function(y,N){return y*N%2+y*N%3==0};case t.PATTERN110:return function(y,N){return(y*N%2+y*N%3)%2==0};case t.PATTERN111:return function(y,N){return(y*N%3+(y+N)%2)%2==0};default:throw"bad maskPattern:"+v}},M.getErrorCorrectPolynomial=function(v){for(var y=s([1],0),N=0;N<v;N+=1)y=y.multiply(s([1,r.gexp(N)],0));return y},M.getLengthInBits=function(v,y){if(1<=y&&y<10)switch(v){case a.MODE_NUMBER:return 10;case a.MODE_ALPHA_NUM:return 9;case a.MODE_8BIT_BYTE:return 8;case a.MODE_KANJI:return 8;default:throw"mode:"+v}else if(y<27)switch(v){case a.MODE_NUMBER:return 12;case a.MODE_ALPHA_NUM:return 11;case a.MODE_8BIT_BYTE:return 16;case a.MODE_KANJI:return 10;default:throw"mode:"+v}else if(y<41)switch(v){case a.MODE_NUMBER:return 14;case a.MODE_ALPHA_NUM:return 13;case a.MODE_8BIT_BYTE:return 16;case a.MODE_KANJI:return 12;default:throw"mode:"+v}else throw"type:"+y},M.getLostPoint=function(v){for(var y=v.getModuleCount(),N=0,L=0;L<y;L+=1)for(var C=0;C<y;C+=1){for(var Y=0,ee=v.isDark(L,C),ce=-1;ce<=1;ce+=1)if(!(L+ce<0||y<=L+ce))for(var fe=-1;fe<=1;fe+=1)C+fe<0||y<=C+fe||ce==0&&fe==0||ee==v.isDark(L+ce,C+fe)&&(Y+=1);Y>5&&(N+=3+Y-5)}for(var L=0;L<y-1;L+=1)for(var C=0;C<y-1;C+=1){var be=0;v.isDark(L,C)&&(be+=1),v.isDark(L+1,C)&&(be+=1),v.isDark(L,C+1)&&(be+=1),v.isDark(L+1,C+1)&&(be+=1),(be==0||be==4)&&(N+=3)}for(var L=0;L<y;L+=1)for(var C=0;C<y-6;C+=1)v.isDark(L,C)&&!v.isDark(L,C+1)&&v.isDark(L,C+2)&&v.isDark(L,C+3)&&v.isDark(L,C+4)&&!v.isDark(L,C+5)&&v.isDark(L,C+6)&&(N+=40);for(var C=0;C<y;C+=1)for(var L=0;L<y-6;L+=1)v.isDark(L,C)&&!v.isDark(L+1,C)&&v.isDark(L+2,C)&&v.isDark(L+3,C)&&v.isDark(L+4,C)&&!v.isDark(L+5,C)&&v.isDark(L+6,C)&&(N+=40);for(var Te=0,C=0;C<y;C+=1)for(var L=0;L<y;L+=1)v.isDark(L,C)&&(Te+=1);var Ie=Math.abs(100*Te/y/y-50)/5;return N+=Ie*10,N},M})(),r=(function(){for(var x=new Array(256),S=new Array(256),k=0;k<8;k+=1)x[k]=1<<k;for(var k=8;k<256;k+=1)x[k]=x[k-4]^x[k-5]^x[k-6]^x[k-8];for(var k=0;k<255;k+=1)S[x[k]]=k;var T={};return T.glog=function(M){if(M<1)throw"glog("+M+")";return S[M]},T.gexp=function(M){for(;M<0;)M+=255;for(;M>=256;)M-=255;return x[M]},T})();function s(x,S){if(typeof x.length>"u")throw x.length+"/"+S;var k=(function(){for(var M=0;M<x.length&&x[M]==0;)M+=1;for(var A=new Array(x.length-M+S),v=0;v<x.length-M;v+=1)A[v]=x[v+M];return A})(),T={};return T.getAt=function(M){return k[M]},T.getLength=function(){return k.length},T.multiply=function(M){for(var A=new Array(T.getLength()+M.getLength()-1),v=0;v<T.getLength();v+=1)for(var y=0;y<M.getLength();y+=1)A[v+y]^=r.gexp(r.glog(T.getAt(v))+r.glog(M.getAt(y)));return s(A,0)},T.mod=function(M){if(T.getLength()-M.getLength()<0)return T;for(var A=r.glog(T.getAt(0))-r.glog(M.getAt(0)),v=new Array(T.getLength()),y=0;y<T.getLength();y+=1)v[y]=T.getAt(y);for(var y=0;y<M.getLength();y+=1)v[y]^=r.gexp(r.glog(M.getAt(y))+A);return s(v,0).mod(M)},T}var o=(function(){var x=[[1,26,19],[1,26,16],[1,26,13],[1,26,9],[1,44,34],[1,44,28],[1,44,22],[1,44,16],[1,70,55],[1,70,44],[2,35,17],[2,35,13],[1,100,80],[2,50,32],[2,50,24],[4,25,9],[1,134,108],[2,67,43],[2,33,15,2,34,16],[2,33,11,2,34,12],[2,86,68],[4,43,27],[4,43,19],[4,43,15],[2,98,78],[4,49,31],[2,32,14,4,33,15],[4,39,13,1,40,14],[2,121,97],[2,60,38,2,61,39],[4,40,18,2,41,19],[4,40,14,2,41,15],[2,146,116],[3,58,36,2,59,37],[4,36,16,4,37,17],[4,36,12,4,37,13],[2,86,68,2,87,69],[4,69,43,1,70,44],[6,43,19,2,44,20],[6,43,15,2,44,16],[4,101,81],[1,80,50,4,81,51],[4,50,22,4,51,23],[3,36,12,8,37,13],[2,116,92,2,117,93],[6,58,36,2,59,37],[4,46,20,6,47,21],[7,42,14,4,43,15],[4,133,107],[8,59,37,1,60,38],[8,44,20,4,45,21],[12,33,11,4,34,12],[3,145,115,1,146,116],[4,64,40,5,65,41],[11,36,16,5,37,17],[11,36,12,5,37,13],[5,109,87,1,110,88],[5,65,41,5,66,42],[5,54,24,7,55,25],[11,36,12,7,37,13],[5,122,98,1,123,99],[7,73,45,3,74,46],[15,43,19,2,44,20],[3,45,15,13,46,16],[1,135,107,5,136,108],[10,74,46,1,75,47],[1,50,22,15,51,23],[2,42,14,17,43,15],[5,150,120,1,151,121],[9,69,43,4,70,44],[17,50,22,1,51,23],[2,42,14,19,43,15],[3,141,113,4,142,114],[3,70,44,11,71,45],[17,47,21,4,48,22],[9,39,13,16,40,14],[3,135,107,5,136,108],[3,67,41,13,68,42],[15,54,24,5,55,25],[15,43,15,10,44,16],[4,144,116,4,145,117],[17,68,42],[17,50,22,6,51,23],[19,46,16,6,47,17],[2,139,111,7,140,112],[17,74,46],[7,54,24,16,55,25],[34,37,13],[4,151,121,5,152,122],[4,75,47,14,76,48],[11,54,24,14,55,25],[16,45,15,14,46,16],[6,147,117,4,148,118],[6,73,45,14,74,46],[11,54,24,16,55,25],[30,46,16,2,47,17],[8,132,106,4,133,107],[8,75,47,13,76,48],[7,54,24,22,55,25],[22,45,15,13,46,16],[10,142,114,2,143,115],[19,74,46,4,75,47],[28,50,22,6,51,23],[33,46,16,4,47,17],[8,152,122,4,153,123],[22,73,45,3,74,46],[8,53,23,26,54,24],[12,45,15,28,46,16],[3,147,117,10,148,118],[3,73,45,23,74,46],[4,54,24,31,55,25],[11,45,15,31,46,16],[7,146,116,7,147,117],[21,73,45,7,74,46],[1,53,23,37,54,24],[19,45,15,26,46,16],[5,145,115,10,146,116],[19,75,47,10,76,48],[15,54,24,25,55,25],[23,45,15,25,46,16],[13,145,115,3,146,116],[2,74,46,29,75,47],[42,54,24,1,55,25],[23,45,15,28,46,16],[17,145,115],[10,74,46,23,75,47],[10,54,24,35,55,25],[19,45,15,35,46,16],[17,145,115,1,146,116],[14,74,46,21,75,47],[29,54,24,19,55,25],[11,45,15,46,46,16],[13,145,115,6,146,116],[14,74,46,23,75,47],[44,54,24,7,55,25],[59,46,16,1,47,17],[12,151,121,7,152,122],[12,75,47,26,76,48],[39,54,24,14,55,25],[22,45,15,41,46,16],[6,151,121,14,152,122],[6,75,47,34,76,48],[46,54,24,10,55,25],[2,45,15,64,46,16],[17,152,122,4,153,123],[29,74,46,14,75,47],[49,54,24,10,55,25],[24,45,15,46,46,16],[4,152,122,18,153,123],[13,74,46,32,75,47],[48,54,24,14,55,25],[42,45,15,32,46,16],[20,147,117,4,148,118],[40,75,47,7,76,48],[43,54,24,22,55,25],[10,45,15,67,46,16],[19,148,118,6,149,119],[18,75,47,31,76,48],[34,54,24,34,55,25],[20,45,15,61,46,16]],S=function(M,A){var v={};return v.totalCount=M,v.dataCount=A,v},k={},T=function(M,A){switch(A){case e.L:return x[(M-1)*4+0];case e.M:return x[(M-1)*4+1];case e.Q:return x[(M-1)*4+2];case e.H:return x[(M-1)*4+3];default:return}};return k.getRSBlocks=function(M,A){var v=T(M,A);if(typeof v>"u")throw"bad rs block @ typeNumber:"+M+"/errorCorrectionLevel:"+A;for(var y=v.length/3,N=[],L=0;L<y;L+=1)for(var C=v[L*3+0],Y=v[L*3+1],ee=v[L*3+2],ce=0;ce<C;ce+=1)N.push(S(Y,ee));return N},k})(),l=function(){var x=[],S=0,k={};return k.getBuffer=function(){return x},k.getAt=function(T){var M=Math.floor(T/8);return(x[M]>>>7-T%8&1)==1},k.put=function(T,M){for(var A=0;A<M;A+=1)k.putBit((T>>>M-A-1&1)==1)},k.getLengthInBits=function(){return S},k.putBit=function(T){var M=Math.floor(S/8);x.length<=M&&x.push(0),T&&(x[M]|=128>>>S%8),S+=1},k},c=function(x){var S=a.MODE_NUMBER,k=x,T={};T.getMode=function(){return S},T.getLength=function(v){return k.length},T.write=function(v){for(var y=k,N=0;N+2<y.length;)v.put(M(y.substring(N,N+3)),10),N+=3;N<y.length&&(y.length-N==1?v.put(M(y.substring(N,N+1)),4):y.length-N==2&&v.put(M(y.substring(N,N+2)),7))};var M=function(v){for(var y=0,N=0;N<v.length;N+=1)y=y*10+A(v.charAt(N));return y},A=function(v){if("0"<=v&&v<="9")return v.charCodeAt(0)-48;throw"illegal char :"+v};return T},h=function(x){var S=a.MODE_ALPHA_NUM,k=x,T={};T.getMode=function(){return S},T.getLength=function(A){return k.length},T.write=function(A){for(var v=k,y=0;y+1<v.length;)A.put(M(v.charAt(y))*45+M(v.charAt(y+1)),11),y+=2;y<v.length&&A.put(M(v.charAt(y)),6)};var M=function(A){if("0"<=A&&A<="9")return A.charCodeAt(0)-48;if("A"<=A&&A<="Z")return A.charCodeAt(0)-65+10;switch(A){case" ":return 36;case"$":return 37;case"%":return 38;case"*":return 39;case"+":return 40;case"-":return 41;case".":return 42;case"/":return 43;case":":return 44;default:throw"illegal char :"+A}};return T},f=function(x){var S=a.MODE_8BIT_BYTE,k=x,T=i.stringToBytes(x),M={};return M.getMode=function(){return S},M.getLength=function(A){return T.length},M.write=function(A){for(var v=0;v<T.length;v+=1)A.put(T[v],8)},M},u=function(x){var S=a.MODE_KANJI,k=x,T=i.stringToBytesFuncs.SJIS;if(!T)throw"sjis not supported.";(function(v,y){var N=T(v);if(N.length!=2||(N[0]<<8|N[1])!=y)throw"sjis not supported."})("\u53CB",38726);var M=T(x),A={};return A.getMode=function(){return S},A.getLength=function(v){return~~(M.length/2)},A.write=function(v){for(var y=M,N=0;N+1<y.length;){var L=(255&y[N])<<8|255&y[N+1];if(33088<=L&&L<=40956)L-=33088;else if(57408<=L&&L<=60351)L-=49472;else throw"illegal char at "+(N+1)+"/"+L;L=(L>>>8&255)*192+(L&255),v.put(L,13),N+=2}if(N<y.length)throw"illegal char at "+(N+1)},A},g=function(){var x=[],S={};return S.writeByte=function(k){x.push(k&255)},S.writeShort=function(k){S.writeByte(k),S.writeByte(k>>>8)},S.writeBytes=function(k,T,M){T=T||0,M=M||k.length;for(var A=0;A<M;A+=1)S.writeByte(k[A+T])},S.writeString=function(k){for(var T=0;T<k.length;T+=1)S.writeByte(k.charCodeAt(T))},S.toByteArray=function(){return x},S.toString=function(){var k="";k+="[";for(var T=0;T<x.length;T+=1)T>0&&(k+=","),k+=x[T];return k+="]",k},S},b=function(){var x=0,S=0,k=0,T="",M={},A=function(y){T+=String.fromCharCode(v(y&63))},v=function(y){if(!(y<0)){if(y<26)return 65+y;if(y<52)return 97+(y-26);if(y<62)return 48+(y-52);if(y==62)return 43;if(y==63)return 47}throw"n:"+y};return M.writeByte=function(y){for(x=x<<8|y&255,S+=8,k+=1;S>=6;)A(x>>>S-6),S-=6},M.flush=function(){if(S>0&&(A(x<<6-S),x=0,S=0),k%3!=0)for(var y=3-k%3,N=0;N<y;N+=1)T+="="},M.toString=function(){return T},M},w=function(x){var S=x,k=0,T=0,M=0,A={};A.read=function(){for(;M<8;){if(k>=S.length){if(M==0)return-1;throw"unexpected end of file./"+M}var y=S.charAt(k);if(k+=1,y=="=")return M=0,-1;if(y.match(/^\s$/))continue;T=T<<6|v(y.charCodeAt(0)),M+=6}var N=T>>>M-8&255;return M-=8,N};var v=function(y){if(65<=y&&y<=90)return y-65;if(97<=y&&y<=122)return y-97+26;if(48<=y&&y<=57)return y-48+52;if(y==43)return 62;if(y==47)return 63;throw"c:"+y};return A},$=function(x,S){var k=x,T=S,M=new Array(x*S),A={};A.setPixel=function(L,C,Y){M[C*k+L]=Y},A.write=function(L){L.writeString("GIF87a"),L.writeShort(k),L.writeShort(T),L.writeByte(128),L.writeByte(0),L.writeByte(0),L.writeByte(0),L.writeByte(0),L.writeByte(0),L.writeByte(255),L.writeByte(255),L.writeByte(255),L.writeString(","),L.writeShort(0),L.writeShort(0),L.writeShort(k),L.writeShort(T),L.writeByte(0);var C=2,Y=y(C);L.writeByte(C);for(var ee=0;Y.length-ee>255;)L.writeByte(255),L.writeBytes(Y,ee,255),ee+=255;L.writeByte(Y.length-ee),L.writeBytes(Y,ee,Y.length-ee),L.writeByte(0),L.writeString(";")};var v=function(L){var C=L,Y=0,ee=0,ce={};return ce.write=function(fe,be){if(fe>>>be)throw"length over";for(;Y+be>=8;)C.writeByte(255&(fe<<Y|ee)),be-=8-Y,fe>>>=8-Y,ee=0,Y=0;ee=fe<<Y|ee,Y=Y+be},ce.flush=function(){Y>0&&C.writeByte(ee)},ce},y=function(L){for(var C=1<<L,Y=(1<<L)+1,ee=L+1,ce=N(),fe=0;fe<C;fe+=1)ce.add(String.fromCharCode(fe));ce.add(String.fromCharCode(C)),ce.add(String.fromCharCode(Y));var be=g(),Te=v(be);Te.write(C,ee);var Ie=0,Ee=String.fromCharCode(M[Ie]);for(Ie+=1;Ie<M.length;){var Ze=String.fromCharCode(M[Ie]);Ie+=1,ce.contains(Ee+Ze)?Ee=Ee+Ze:(Te.write(ce.indexOf(Ee),ee),ce.size()<4095&&(ce.size()==1<<ee&&(ee+=1),ce.add(Ee+Ze)),Ee=Ze)}return Te.write(ce.indexOf(Ee),ee),Te.write(Y,ee),Te.flush(),be.toByteArray()},N=function(){var L={},C=0,Y={};return Y.add=function(ee){if(Y.contains(ee))throw"dup key:"+ee;L[ee]=C,C+=1},Y.size=function(){return C},Y.indexOf=function(ee){return L[ee]},Y.contains=function(ee){return typeof L[ee]<"u"},Y};return A},_=function(x,S,k){for(var T=$(x,S),M=0;M<S;M+=1)for(var A=0;A<x;A+=1)T.setPixel(A,M,k(A,M));var v=g();T.write(v);for(var y=b(),N=v.toByteArray(),L=0;L<N.length;L+=1)y.writeByte(N[L]);return y.flush(),"data:image/gif;base64,"+y};return i})();(function(){Vo.stringToBytesFuncs["UTF-8"]=function(i){function a(e){for(var t=[],n=0;n<e.length;n++){var r=e.charCodeAt(n);r<128?t.push(r):r<2048?t.push(192|r>>6,128|r&63):r<55296||r>=57344?t.push(224|r>>12,128|r>>6&63,128|r&63):(n++,r=65536+((r&1023)<<10|e.charCodeAt(n)&1023),t.push(240|r>>18,128|r>>12&63,128|r>>6&63,128|r&63))}return t}return a(i)}})();(function(i){typeof define=="function"&&define.amd?define([],i):typeof Ko=="object"&&(Go.exports=i())})(function(){return Vo})});var Ts=[{id:"fraunces",name:"Fraunces",kind:"serif",pkg:"@fontsource-variable/fraunces",file:"fraunces-latin-full-normal.woff2",weight:"100 900"},{id:"newsreader",name:"Newsreader",kind:"serif",pkg:"@fontsource-variable/newsreader",file:"newsreader-latin-opsz-normal.woff2",weight:"200 800"},{id:"instrument",name:"Instrument Serif",kind:"serif",pkg:"@fontsource/instrument-serif",file:"instrument-serif-latin-400-normal.woff2",weight:"400"},{id:"playfair",name:"Playfair Display",kind:"serif",pkg:"@fontsource-variable/playfair-display",file:"playfair-display-latin-wght-normal.woff2",weight:"400 900"},{id:"cormorant",name:"Cormorant Garamond",kind:"serif",pkg:"@fontsource-variable/cormorant-garamond",file:"cormorant-garamond-latin-wght-normal.woff2",weight:"500 700"},{id:"inter",name:"Inter",kind:"sans",pkg:"@fontsource-variable/inter",file:"inter-latin-opsz-normal.woff2",weight:"100 900"},{id:"geist",name:"Geist",kind:"sans",pkg:"@fontsource-variable/geist",file:"geist-latin-wght-normal.woff2",weight:"100 900"},{id:"manrope",name:"Manrope",kind:"sans",pkg:"@fontsource-variable/manrope",file:"manrope-latin-wght-normal.woff2",weight:"200 800"},{id:"outfit",name:"Outfit",kind:"sans",pkg:"@fontsource-variable/outfit",file:"outfit-latin-wght-normal.woff2",weight:"100 900"},{id:"jakarta",name:"Plus Jakarta Sans",kind:"sans",pkg:"@fontsource-variable/plus-jakarta-sans",file:"plus-jakarta-sans-latin-wght-normal.woff2",weight:"200 800"},{id:"space-grotesk",name:"Space Grotesk",kind:"sans",pkg:"@fontsource-variable/space-grotesk",file:"space-grotesk-latin-wght-normal.woff2",weight:"300 700"},{id:"nunito",name:"Nunito (rund)",kind:"sans",pkg:"@fontsource-variable/nunito",file:"nunito-latin-wght-normal.woff2",weight:"200 1000"},{id:"doto",name:"Doto (LED-Punkte)",kind:"sans",pkg:"@fontsource-variable/doto",file:"doto-latin-full-normal.woff2",weight:"800 900"}];var li=Ts,ld={serif:'Georgia, "Times New Roman", serif',sans:'system-ui, -apple-system, "Segoe UI", sans-serif'},zs=i=>`Ambiframe ${i.name.replace(/ \(.*\)$/,"")}`,K=i=>{let a=li.find(e=>e.id===i);return a?`"${zs(a)}", ${ld[a.kind]}`:""},Of=()=>{if(document.getElementById("ambiframe-fonts"))return;let i=document.createElement("style");i.id="ambiframe-fonts",i.textContent=li.map(a=>{let e=new URL(`./fonts/${a.file}`,import.meta.url).href,t=a.weight.includes(" ")?"woff2-variations":"woff2";return`@font-face { font-family: "${zs(a)}"; font-style: normal; font-display: swap; font-weight: ${a.weight}; src: url("${e}") format("${t}"); }`}).join(`
`),document.head.appendChild(i)};var cd=["de","en","nl","fr"],ci={},dd={en:()=>import("./i18n-en-6PZTK7W7.js").then(i=>i.EN),nl:()=>import("./i18n-nl-54MV5DU7.js").then(i=>i.NL),fr:()=>import("./i18n-fr-VGFO3EPA.js").then(i=>i.FR)},_s={},Cs="ambiframe.lang",pd={de:"de-DE",en:"en-GB",nl:"nl-NL",fr:"fr-FR"},Xe="de",ke=()=>Xe,Es=i=>!!i&&cd.includes(i),Jn=(i,a)=>{if(Es(i))return i;let e=(a||(typeof navigator<"u"?navigator.language:"")||"de").toLowerCase().split("-")[0];return Es(e)?e:"en"},As=i=>i==="de"||ci[i]?Promise.resolve():_s[i]??=dd[i]().then(a=>{ci[i]=a,Xe===i&&typeof document<"u"&&Ds(document)},()=>{delete _s[i]}),Ds=i=>{for(let a of i.querySelectorAll("*"))a.requestUpdate?.(),a.shadowRoot&&Ds(a.shadowRoot)},Ff=()=>{let i;try{i=localStorage.getItem(Cs)??void 0}catch{}return Xe=Jn(i),As(Xe)},Ls=i=>{if(i!==Xe){Xe=i;try{localStorage.setItem(Cs,i)}catch{}}return As(i)},re=()=>pd[Xe],hd=typeof navigator<"u"&&/Mac|iPhone|iPad/i.test(navigator.platform||navigator.userAgent),fd={de:["Strg","Umschalt"],en:["Ctrl","Shift"],nl:["Ctrl","Shift"],fr:["Ctrl","Maj"]},md=(i,a=hd,e=Xe)=>{if(a||!/[⌘⇧]/.test(i))return i;let[t,n]=fd[e];return i.replace(/⇧⌘(\w)/g,`${t}+${n}+$1`).replace(/⌘(\w)/g,`${t}+$1`).replace(/⌘/g,t).replace(/⇧/g,n)},p=(i,a)=>{let e=md(Xe==="de"?i:ci[Xe]?.[i]??ci.en?.[i]??i);return a?e.replace(/\{(\w+)\}/g,(t,n)=>String(a[n]??"")):e};var di=globalThis,pi=di.ShadowRoot&&(di.ShadyCSS===void 0||di.ShadyCSS.nativeShadow)&&"adoptedStyleSheets"in Document.prototype&&"replace"in CSSStyleSheet.prototype,er=Symbol(),Ns=new WeakMap,ma=class{constructor(a,e,t){if(this._$cssResult$=!0,t!==er)throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");this.cssText=a,this.t=e}get styleSheet(){let a=this.o,e=this.t;if(pi&&a===void 0){let t=e!==void 0&&e.length===1;t&&(a=Ns.get(e)),a===void 0&&((this.o=a=new CSSStyleSheet).replaceSync(this.cssText),t&&Ns.set(e,a))}return a}toString(){return this.cssText}},Ce=i=>new ma(typeof i=="string"?i:i+"",void 0,er),P=(i,...a)=>{let e=i.length===1?i[0]:a.reduce((t,n,r)=>t+(s=>{if(s._$cssResult$===!0)return s.cssText;if(typeof s=="number")return s;throw Error("Value passed to 'css' function must be a 'css' function result: "+s+". Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.")})(n)+i[r+1],i[0]);return new ma(e,i,er)},Ps=(i,a)=>{if(pi)i.adoptedStyleSheets=a.map(e=>e instanceof CSSStyleSheet?e:e.styleSheet);else for(let e of a){let t=document.createElement("style"),n=di.litNonce;n!==void 0&&t.setAttribute("nonce",n),t.textContent=e.cssText,i.appendChild(t)}},tr=pi?i=>i:i=>i instanceof CSSStyleSheet?(a=>{let e="";for(let t of a.cssRules)e+=t.cssText;return Ce(e)})(i):i;var{is:ud,defineProperty:gd,getOwnPropertyDescriptor:bd,getOwnPropertyNames:vd,getOwnPropertySymbols:xd,getPrototypeOf:yd}=Object,hi=globalThis,Hs=hi.trustedTypes,wd=Hs?Hs.emptyScript:"",kd=hi.reactiveElementPolyfillSupport,ua=(i,a)=>i,ar={toAttribute(i,a){switch(a){case Boolean:i=i?wd:null;break;case Object:case Array:i=i==null?i:JSON.stringify(i)}return i},fromAttribute(i,a){let e=i;switch(a){case Boolean:e=i!==null;break;case Number:e=i===null?null:Number(i);break;case Object:case Array:try{e=JSON.parse(i)}catch{e=null}}return e}},Rs=(i,a)=>!ud(i,a),Is={attribute:!0,type:String,converter:ar,reflect:!1,useDefault:!1,hasChanged:Rs};Symbol.metadata??=Symbol("metadata"),hi.litPropertyMetadata??=new WeakMap;var it=class extends HTMLElement{static addInitializer(a){this._$Ei(),(this.l??=[]).push(a)}static get observedAttributes(){return this.finalize(),this._$Eh&&[...this._$Eh.keys()]}static createProperty(a,e=Is){if(e.state&&(e.attribute=!1),this._$Ei(),this.prototype.hasOwnProperty(a)&&((e=Object.create(e)).wrapped=!0),this.elementProperties.set(a,e),!e.noAccessor){let t=Symbol(),n=this.getPropertyDescriptor(a,t,e);n!==void 0&&gd(this.prototype,a,n)}}static getPropertyDescriptor(a,e,t){let{get:n,set:r}=bd(this.prototype,a)??{get(){return this[e]},set(s){this[e]=s}};return{get:n,set(s){let o=n?.call(this);r?.call(this,s),this.requestUpdate(a,o,t)},configurable:!0,enumerable:!0}}static getPropertyOptions(a){return this.elementProperties.get(a)??Is}static _$Ei(){if(this.hasOwnProperty(ua("elementProperties")))return;let a=yd(this);a.finalize(),a.l!==void 0&&(this.l=[...a.l]),this.elementProperties=new Map(a.elementProperties)}static finalize(){if(this.hasOwnProperty(ua("finalized")))return;if(this.finalized=!0,this._$Ei(),this.hasOwnProperty(ua("properties"))){let e=this.properties,t=[...vd(e),...xd(e)];for(let n of t)this.createProperty(n,e[n])}let a=this[Symbol.metadata];if(a!==null){let e=litPropertyMetadata.get(a);if(e!==void 0)for(let[t,n]of e)this.elementProperties.set(t,n)}this._$Eh=new Map;for(let[e,t]of this.elementProperties){let n=this._$Eu(e,t);n!==void 0&&this._$Eh.set(n,e)}this.elementStyles=this.finalizeStyles(this.styles)}static finalizeStyles(a){let e=[];if(Array.isArray(a)){let t=new Set(a.flat(1/0).reverse());for(let n of t)e.unshift(tr(n))}else a!==void 0&&e.push(tr(a));return e}static _$Eu(a,e){let t=e.attribute;return t===!1?void 0:typeof t=="string"?t:typeof a=="string"?a.toLowerCase():void 0}constructor(){super(),this._$Ep=void 0,this.isUpdatePending=!1,this.hasUpdated=!1,this._$Em=null,this._$Ev()}_$Ev(){this._$ES=new Promise(a=>this.enableUpdating=a),this._$AL=new Map,this._$E_(),this.requestUpdate(),this.constructor.l?.forEach(a=>a(this))}addController(a){(this._$EO??=new Set).add(a),this.renderRoot!==void 0&&this.isConnected&&a.hostConnected?.()}removeController(a){this._$EO?.delete(a)}_$E_(){let a=new Map,e=this.constructor.elementProperties;for(let t of e.keys())this.hasOwnProperty(t)&&(a.set(t,this[t]),delete this[t]);a.size>0&&(this._$Ep=a)}createRenderRoot(){let a=this.shadowRoot??this.attachShadow(this.constructor.shadowRootOptions);return Ps(a,this.constructor.elementStyles),a}connectedCallback(){this.renderRoot??=this.createRenderRoot(),this.enableUpdating(!0),this._$EO?.forEach(a=>a.hostConnected?.())}enableUpdating(a){}disconnectedCallback(){this._$EO?.forEach(a=>a.hostDisconnected?.())}attributeChangedCallback(a,e,t){this._$AK(a,t)}_$ET(a,e){let t=this.constructor.elementProperties.get(a),n=this.constructor._$Eu(a,t);if(n!==void 0&&t.reflect===!0){let r=(t.converter?.toAttribute!==void 0?t.converter:ar).toAttribute(e,t.type);this._$Em=a,r==null?this.removeAttribute(n):this.setAttribute(n,r),this._$Em=null}}_$AK(a,e){let t=this.constructor,n=t._$Eh.get(a);if(n!==void 0&&this._$Em!==n){let r=t.getPropertyOptions(n),s=typeof r.converter=="function"?{fromAttribute:r.converter}:r.converter?.fromAttribute!==void 0?r.converter:ar;this._$Em=n;let o=s.fromAttribute(e,r.type);this[n]=o??this._$Ej?.get(n)??o,this._$Em=null}}requestUpdate(a,e,t,n=!1,r){if(a!==void 0){let s=this.constructor;if(n===!1&&(r=this[a]),t??=s.getPropertyOptions(a),!((t.hasChanged??Rs)(r,e)||t.useDefault&&t.reflect&&r===this._$Ej?.get(a)&&!this.hasAttribute(s._$Eu(a,t))))return;this.C(a,e,t)}this.isUpdatePending===!1&&(this._$ES=this._$EP())}C(a,e,{useDefault:t,reflect:n,wrapped:r},s){t&&!(this._$Ej??=new Map).has(a)&&(this._$Ej.set(a,s??e??this[a]),r!==!0||s!==void 0)||(this._$AL.has(a)||(this.hasUpdated||t||(e=void 0),this._$AL.set(a,e)),n===!0&&this._$Em!==a&&(this._$Eq??=new Set).add(a))}async _$EP(){this.isUpdatePending=!0;try{await this._$ES}catch(e){Promise.reject(e)}let a=this.scheduleUpdate();return a!=null&&await a,!this.isUpdatePending}scheduleUpdate(){return this.performUpdate()}performUpdate(){if(!this.isUpdatePending)return;if(!this.hasUpdated){if(this.renderRoot??=this.createRenderRoot(),this._$Ep){for(let[n,r]of this._$Ep)this[n]=r;this._$Ep=void 0}let t=this.constructor.elementProperties;if(t.size>0)for(let[n,r]of t){let{wrapped:s}=r,o=this[n];s!==!0||this._$AL.has(n)||o===void 0||this.C(n,void 0,r,o)}}let a=!1,e=this._$AL;try{a=this.shouldUpdate(e),a?(this.willUpdate(e),this._$EO?.forEach(t=>t.hostUpdate?.()),this.update(e)):this._$EM()}catch(t){throw a=!1,this._$EM(),t}a&&this._$AE(e)}willUpdate(a){}_$AE(a){this._$EO?.forEach(e=>e.hostUpdated?.()),this.hasUpdated||(this.hasUpdated=!0,this.firstUpdated(a)),this.updated(a)}_$EM(){this._$AL=new Map,this.isUpdatePending=!1}get updateComplete(){return this.getUpdateComplete()}getUpdateComplete(){return this._$ES}shouldUpdate(a){return!0}update(a){this._$Eq&&=this._$Eq.forEach(e=>this._$ET(e,this[e])),this._$EM()}updated(a){}firstUpdated(a){}};it.elementStyles=[],it.shadowRootOptions={mode:"open"},it[ua("elementProperties")]=new Map,it[ua("finalized")]=new Map,kd?.({ReactiveElement:it}),(hi.reactiveElementVersions??=[]).push("2.1.2");var nr=globalThis,Os=i=>i,fi=nr.trustedTypes,qs=fi?fi.createPolicy("lit-html",{createHTML:i=>i}):void 0,rr="$lit$",nt=`lit$${Math.random().toFixed(9).slice(2)}$`,sr="?"+nt,$d=`<${sr}>`,Mt=document,ba=()=>Mt.createComment(""),va=i=>i===null||typeof i!="object"&&typeof i!="function",or=Array.isArray,Vs=i=>or(i)||typeof i?.[Symbol.iterator]=="function",ir=`[ 	
\f\r]`,ga=/<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g,Fs=/-->/g,Bs=/>/g,kt=RegExp(`>|${ir}(?:([^\\s"'>=/]+)(${ir}*=${ir}*(?:[^ 	
\f\r"'\`<>=]|("|')|))|$)`,"g"),Ws=/'/g,Us=/"/g,Ks=/^(?:script|style|textarea|title)$/i,lr=i=>(a,...e)=>({_$litType$:i,strings:a,values:e}),d=lr(1),z=lr(2),Kf=lr(3),Ue=Symbol.for("lit-noChange"),m=Symbol.for("lit-nothing"),js=new WeakMap,$t=Mt.createTreeWalker(Mt,129);function Gs(i,a){if(!or(i)||!i.hasOwnProperty("raw"))throw Error("invalid template strings array");return qs!==void 0?qs.createHTML(a):a}var Zs=(i,a)=>{let e=i.length-1,t=[],n,r=a===2?"<svg>":a===3?"<math>":"",s=ga;for(let o=0;o<e;o++){let l=i[o],c,h,f=-1,u=0;for(;u<l.length&&(s.lastIndex=u,h=s.exec(l),h!==null);)u=s.lastIndex,s===ga?h[1]==="!--"?s=Fs:h[1]!==void 0?s=Bs:h[2]!==void 0?(Ks.test(h[2])&&(n=RegExp("</"+h[2],"g")),s=kt):h[3]!==void 0&&(s=kt):s===kt?h[0]===">"?(s=n??ga,f=-1):h[1]===void 0?f=-2:(f=s.lastIndex-h[2].length,c=h[1],s=h[3]===void 0?kt:h[3]==='"'?Us:Ws):s===Us||s===Ws?s=kt:s===Fs||s===Bs?s=ga:(s=kt,n=void 0);let g=s===kt&&i[o+1].startsWith("/>")?" ":"";r+=s===ga?l+$d:f>=0?(t.push(c),l.slice(0,f)+rr+l.slice(f)+nt+g):l+nt+(f===-2?o:g)}return[Gs(i,r+(i[e]||"<?>")+(a===2?"</svg>":a===3?"</math>":"")),t]},xa=class i{constructor({strings:a,_$litType$:e},t){let n;this.parts=[];let r=0,s=0,o=a.length-1,l=this.parts,[c,h]=Zs(a,e);if(this.el=i.createElement(c,t),$t.currentNode=this.el.content,e===2||e===3){let f=this.el.content.firstChild;f.replaceWith(...f.childNodes)}for(;(n=$t.nextNode())!==null&&l.length<o;){if(n.nodeType===1){if(n.hasAttributes())for(let f of n.getAttributeNames())if(f.endsWith(rr)){let u=h[s++],g=n.getAttribute(f).split(nt),b=/([.?@])?(.*)/.exec(u);l.push({type:1,index:r,name:b[2],strings:g,ctor:b[1]==="."?ui:b[1]==="?"?gi:b[1]==="@"?bi:Tt}),n.removeAttribute(f)}else f.startsWith(nt)&&(l.push({type:6,index:r}),n.removeAttribute(f));if(Ks.test(n.tagName)){let f=n.textContent.split(nt),u=f.length-1;if(u>0){n.textContent=fi?fi.emptyScript:"";for(let g=0;g<u;g++)n.append(f[g],ba()),$t.nextNode(),l.push({type:2,index:++r});n.append(f[u],ba())}}}else if(n.nodeType===8)if(n.data===sr)l.push({type:2,index:r});else{let f=-1;for(;(f=n.data.indexOf(nt,f+1))!==-1;)l.push({type:7,index:r}),f+=nt.length-1}r++}}static createElement(a,e){let t=Mt.createElement("template");return t.innerHTML=a,t}};function St(i,a,e=i,t){if(a===Ue)return a;let n=t!==void 0?e._$Co?.[t]:e._$Cl,r=va(a)?void 0:a._$litDirective$;return n?.constructor!==r&&(n?._$AO?.(!1),r===void 0?n=void 0:(n=new r(i),n._$AT(i,e,t)),t!==void 0?(e._$Co??=[])[t]=n:e._$Cl=n),n!==void 0&&(a=St(i,n._$AS(i,a.values),n,t)),a}var mi=class{constructor(a,e){this._$AV=[],this._$AN=void 0,this._$AD=a,this._$AM=e}get parentNode(){return this._$AM.parentNode}get _$AU(){return this._$AM._$AU}u(a){let{el:{content:e},parts:t}=this._$AD,n=(a?.creationScope??Mt).importNode(e,!0);$t.currentNode=n;let r=$t.nextNode(),s=0,o=0,l=t[0];for(;l!==void 0;){if(s===l.index){let c;l.type===2?c=new Rt(r,r.nextSibling,this,a):l.type===1?c=new l.ctor(r,l.name,l.strings,this,a):l.type===6&&(c=new vi(r,this,a)),this._$AV.push(c),l=t[++o]}s!==l?.index&&(r=$t.nextNode(),s++)}return $t.currentNode=Mt,n}p(a){let e=0;for(let t of this._$AV)t!==void 0&&(t.strings!==void 0?(t._$AI(a,t,e),e+=t.strings.length-2):t._$AI(a[e])),e++}},Rt=class i{get _$AU(){return this._$AM?._$AU??this._$Cv}constructor(a,e,t,n){this.type=2,this._$AH=m,this._$AN=void 0,this._$AA=a,this._$AB=e,this._$AM=t,this.options=n,this._$Cv=n?.isConnected??!0}get parentNode(){let a=this._$AA.parentNode,e=this._$AM;return e!==void 0&&a?.nodeType===11&&(a=e.parentNode),a}get startNode(){return this._$AA}get endNode(){return this._$AB}_$AI(a,e=this){a=St(this,a,e),va(a)?a===m||a==null||a===""?(this._$AH!==m&&this._$AR(),this._$AH=m):a!==this._$AH&&a!==Ue&&this._(a):a._$litType$!==void 0?this.$(a):a.nodeType!==void 0?this.T(a):Vs(a)?this.k(a):this._(a)}O(a){return this._$AA.parentNode.insertBefore(a,this._$AB)}T(a){this._$AH!==a&&(this._$AR(),this._$AH=this.O(a))}_(a){this._$AH!==m&&va(this._$AH)?this._$AA.nextSibling.data=a:this.T(Mt.createTextNode(a)),this._$AH=a}$(a){let{values:e,_$litType$:t}=a,n=typeof t=="number"?this._$AC(a):(t.el===void 0&&(t.el=xa.createElement(Gs(t.h,t.h[0]),this.options)),t);if(this._$AH?._$AD===n)this._$AH.p(e);else{let r=new mi(n,this),s=r.u(this.options);r.p(e),this.T(s),this._$AH=r}}_$AC(a){let e=js.get(a.strings);return e===void 0&&js.set(a.strings,e=new xa(a)),e}k(a){or(this._$AH)||(this._$AH=[],this._$AR());let e=this._$AH,t,n=0;for(let r of a)n===e.length?e.push(t=new i(this.O(ba()),this.O(ba()),this,this.options)):t=e[n],t._$AI(r),n++;n<e.length&&(this._$AR(t&&t._$AB.nextSibling,n),e.length=n)}_$AR(a=this._$AA.nextSibling,e){for(this._$AP?.(!1,!0,e);a!==this._$AB;){let t=Os(a).nextSibling;Os(a).remove(),a=t}}setConnected(a){this._$AM===void 0&&(this._$Cv=a,this._$AP?.(a))}},Tt=class{get tagName(){return this.element.tagName}get _$AU(){return this._$AM._$AU}constructor(a,e,t,n,r){this.type=1,this._$AH=m,this._$AN=void 0,this.element=a,this.name=e,this._$AM=n,this.options=r,t.length>2||t[0]!==""||t[1]!==""?(this._$AH=Array(t.length-1).fill(new String),this.strings=t):this._$AH=m}_$AI(a,e=this,t,n){let r=this.strings,s=!1;if(r===void 0)a=St(this,a,e,0),s=!va(a)||a!==this._$AH&&a!==Ue,s&&(this._$AH=a);else{let o=a,l,c;for(a=r[0],l=0;l<r.length-1;l++)c=St(this,o[t+l],e,l),c===Ue&&(c=this._$AH[l]),s||=!va(c)||c!==this._$AH[l],c===m?a=m:a!==m&&(a+=(c??"")+r[l+1]),this._$AH[l]=c}s&&!n&&this.j(a)}j(a){a===m?this.element.removeAttribute(this.name):this.element.setAttribute(this.name,a??"")}},ui=class extends Tt{constructor(){super(...arguments),this.type=3}j(a){this.element[this.name]=a===m?void 0:a}},gi=class extends Tt{constructor(){super(...arguments),this.type=4}j(a){this.element.toggleAttribute(this.name,!!a&&a!==m)}},bi=class extends Tt{constructor(a,e,t,n,r){super(a,e,t,n,r),this.type=5}_$AI(a,e=this){if((a=St(this,a,e,0)??m)===Ue)return;let t=this._$AH,n=a===m&&t!==m||a.capture!==t.capture||a.once!==t.once||a.passive!==t.passive,r=a!==m&&(t===m||n);n&&this.element.removeEventListener(this.name,this,t),r&&this.element.addEventListener(this.name,this,a),this._$AH=a}handleEvent(a){typeof this._$AH=="function"?this._$AH.call(this.options?.host??this.element,a):this._$AH.handleEvent(a)}},vi=class{constructor(a,e,t){this.element=a,this.type=6,this._$AN=void 0,this._$AM=e,this.options=t}get _$AU(){return this._$AM._$AU}_$AI(a){St(this,a)}},Ys={M:rr,P:nt,A:sr,C:1,L:Zs,R:mi,D:Vs,V:St,I:Rt,H:Tt,N:gi,U:bi,B:ui,F:vi},Md=nr.litHtmlPolyfillSupport;Md?.(xa,Rt),(nr.litHtmlVersions??=[]).push("3.3.3");var xi=(i,a,e)=>{let t=e?.renderBefore??a,n=t._$litPart$;if(n===void 0){let r=e?.renderBefore??null;t._$litPart$=n=new Rt(a.insertBefore(ba(),r),r,void 0,e??{})}return n._$AI(i),n};var cr=globalThis,$e=class extends it{constructor(){super(...arguments),this.renderOptions={host:this},this._$Do=void 0}createRenderRoot(){let a=super.createRenderRoot();return this.renderOptions.renderBefore??=a.firstChild,a}update(a){let e=this.render();this.hasUpdated||(this.renderOptions.isConnected=this.isConnected),super.update(a),this._$Do=xi(e,this.renderRoot,this.renderOptions)}connectedCallback(){super.connectedCallback(),this._$Do?.setConnected(!0)}disconnectedCallback(){super.disconnectedCallback(),this._$Do?.setConnected(!1)}render(){return Ue}};$e._$litElement$=!0,$e.finalized=!0,cr.litElementHydrateSupport?.({LitElement:$e});var Sd=cr.litElementPolyfillSupport;Sd?.({LitElement:$e});(cr.litElementVersions??=[]).push("4.2.2");var yi={ATTRIBUTE:1,CHILD:2,PROPERTY:3,BOOLEAN_ATTRIBUTE:4,EVENT:5,ELEMENT:6},dt=i=>(...a)=>({_$litDirective$:i,values:a}),ct=class{constructor(a){}get _$AU(){return this._$AM._$AU}_$AT(a,e,t){this._$Ct=a,this._$AM=e,this._$Ci=t}_$AS(a,e){return this.update(a,e)}update(a,e){return this.render(...e)}};var zt=class extends ct{constructor(a){if(super(a),this.it=m,a.type!==yi.CHILD)throw Error(this.constructor.directiveName+"() can only be used in child bindings")}render(a){if(a===m||a==null)return this._t=void 0,this.it=a;if(a===Ue)return a;if(typeof a!="string")throw Error(this.constructor.directiveName+"() called with a non-string value");if(a===this.it)return this._t;this.it=a;let e=[a];return e.raw=e,this._t={_$litType$:this.constructor.resultType,strings:e,values:[]}}};zt.directiveName="unsafeHTML",zt.resultType=1;var cm=dt(zt);var ya=class extends zt{};ya.directiveName="unsafeSVG",ya.resultType=2;var Qe=dt(ya);var pr="M7.2 18.5h9.6a3.9 3.9 0 0 0 .5-7.77 5.3 5.3 0 0 0-10.2 1.37A3.2 3.2 0 0 0 7.2 18.5z",Ot="M7.2 14.8h9.6a3.9 3.9 0 0 0 .5-7.77 5.3 5.3 0 0 0-10.2 1.37A3.2 3.2 0 0 0 7.2 14.8z",Xs='<rect x="4" y="3" width="16" height="18" rx="2.5"/><path d="M4 7.5h16M7 5.3h.01M9.5 5.3h.01"/><circle cx="12" cy="14" r="4.2"/>',wa={sun:'<circle cx="12" cy="12" r="4.2"/><path d="M12 2.6v2.1M12 19.3v2.1M2.6 12h2.1M19.3 12h2.1M5.4 5.4l1.5 1.5M17.1 17.1l1.5 1.5M5.4 18.6l1.5-1.5M17.1 6.9l1.5-1.5"/>',moon:'<path d="M19.5 14.6A7.8 7.8 0 0 1 9.4 4.5a7.8 7.8 0 1 0 10.1 10.1z"/>',cloud:`<path d="${pr}"/>`,partly:'<path d="M8 3.2v1.3M3.2 8h1.3M4.6 4.6l.9.9M11.4 4.6l-.9.9M5.4 10.6A3 3 0 1 1 10.9 6.9"/><path d="M9.2 19.5h8.3a3.4 3.4 0 0 0 .4-6.78 4.6 4.6 0 0 0-8.9 1.2 2.8 2.8 0 0 0 .2 5.58z"/>',rain:`<path d="${Ot}"/><path d="M8.6 17.6l-1 2.4M12.6 17.6l-1 2.4M16.6 17.6l-1 2.4"/>`,pour:`<path d="${Ot}"/><path d="M8.2 17.4l-1.4 3.4M11.4 17.4l-1.4 3.4M14.6 17.4l-1.4 3.4M17.8 17.4l-1.4 3.4"/>`,snow:`<path d="${Ot}"/><path d="M8.5 18.2h.01M12 19.8h.01M15.5 18.2h.01M10.2 21.4h.01M13.8 21.4h.01" stroke-width="2.2"/>`,fog:'<path d="M4 8.5h16M6.5 12.5h11M4 16.5h16"/>',bolt:`<path d="${Ot}"/><path d="M12.8 15.6l-2.2 3.3h3l-2.2 3.3"/>`,wind:'<path d="M3 8.5h10.5A2.5 2.5 0 1 0 11 6M3 12.5h15a2.5 2.5 0 1 1-2.5 2.5M3 16.5h7"/>',washer:Xs,dryer:Xs+'<path d="M9.6 14.4c.8-.9 1.6-.9 2.4 0s1.6.9 2.4 0"/>',bell:'<path d="M6 16.5V11a6 6 0 0 1 12 0v5.5l1.5 1.8h-15z"/><path d="M10 20.5a2.1 2.1 0 0 0 4 0"/>',window:'<rect x="5" y="3" width="14" height="18" rx="1.5"/><path d="M12 3v18M5 12h14"/>',door:'<path d="M6 21V3.5h12V21M4 21h16"/><path d="M14.5 12.5h.01" stroke-width="2.2"/>',bulb:'<path d="M9.5 17.5h5M10.3 20.5h3.4"/><path d="M12 3a6 6 0 0 0-3.6 10.8c.7.5 1.1 1.3 1.1 2.1v.1h5v-.1c0-.8.4-1.6 1.1-2.1A6 6 0 0 0 12 3z"/>',bin:'<path d="M4.5 6.5h15M9.5 6.5V4h5v2.5M6.5 6.5l1 14h9l1-14M10 10.5v6M14 10.5v6"/>',check:'<circle cx="12" cy="12" r="9"/><path d="M8 12.3l2.7 2.7L16 9.7"/>',cam:'<path d="M3.5 7.5h3l1.8-2.5h7.4l1.8 2.5h3v12h-17z"/><circle cx="12" cy="13" r="3.6"/>',thermo:'<path d="M10 14.5V5a2 2 0 0 1 4 0v9.5a4 4 0 1 1-4 0z"/>',drop:'<path d="M12 3.5s6 6.4 6 10.5a6 6 0 0 1-12 0c0-4.1 6-10.5 6-10.5z"/>',calendar:'<rect x="3.5" y="5" width="17" height="15.5" rx="2"/><path d="M3.5 10h17M8 3v4M16 3v4"/>',pylon:'<path d="M7.5 21.5L11 3h2l3.5 18.5M3.5 7h17M5.5 11h13M4.2 7v1.8M19.8 7v1.8M6.2 11v1.8M17.8 11v1.8M10.2 7l5 7.5M13.8 7l-5 7.5M8.8 14.5h6.4"/>',plug:'<path d="M9 3v5M15 3v5M6.5 8h11v3a5.5 5.5 0 0 1-11 0zM12 16.5V21"/>',info:'<circle cx="12" cy="12" r="9"/><path d="M12 11v5.5M12 7.8h.01"/>',clock:'<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3.2 2"/>',text:'<path d="M5 6h14M12 6v12M9 18h6"/>',chart:'<path d="M4 19h16"/><path d="M5 15l4.5-5 4 3L20 6"/>',image:'<rect x="3.5" y="5" width="17" height="14" rx="2.5"/><circle cx="9" cy="10" r="1.6"/><path d="M4 17l5-4.5 4 3.5 3-2.5 4.5 3.5"/>',list:'<path d="M9 7h11M9 12h11M9 17h11"/><path d="M4.5 7h.01M4.5 12h.01M4.5 17h.01"/>',dots:'<circle cx="6" cy="12" r="1"/><circle cx="12" cy="12" r="1"/><circle cx="18" cy="12" r="1"/>',grid:'<rect x="4" y="4" width="6.5" height="6.5" rx="1.5"/><rect x="13.5" y="4" width="6.5" height="6.5" rx="1.5"/><rect x="4" y="13.5" width="6.5" height="6.5" rx="1.5"/><rect x="13.5" y="13.5" width="6.5" height="6.5" rx="1.5"/>',back:'<path d="M15 6l-6 6 6 6"/>',undo:'<path d="M9 14 4 9l5-5"/><path d="M4 9h10.5a5.5 5.5 0 0 1 0 11H11"/>',redo:'<path d="m15 14 5-5-5-5"/><path d="M20 9H9.5a5.5 5.5 0 0 0 0 11H13"/>',forward:'<path d="M9 6l6 6-6 6"/>',shutter:'<rect x="4" y="3.5" width="16" height="17" rx="1.5"/><path d="M4 7.5h16M4 11h16M4 14.5h16M4 18h16"/>',shutter_open:'<rect x="4" y="3.5" width="16" height="17" rx="1.5"/><path d="M4 7h16"/>',awning:'<path d="M3 5h18"/><path d="M4.5 5v2.5h15V5"/>',awning_out:'<path d="M3 4.5h18l-2.5 8h-13z"/><path d="M5.5 12.5q1.6 2 3.25 0q1.6 2 3.25 0q1.6 2 3.25 0q1.6 2 3.25 0"/>',pause:'<path d="M9 5.5v13M15 5.5v13"/>',play:'<path d="M8 5.5l11 6.5-11 6.5z"/>',mute:'<path d="M4.5 9.5h3.5l4.5-4v13l-4.5-4H4.5z"/><path d="M16 9.5l5 5M21 9.5l-5 5"/>',speaker:'<path d="M4.5 9.5h3.5l4.5-4v13l-4.5-4H4.5z"/><path d="M16 9a4.5 4.5 0 0 1 0 6M18.5 6.5a8 8 0 0 1 0 11"/>',reload:'<path d="M19.5 12a7.5 7.5 0 1 1-2.2-5.3"/><path d="M19.5 4.5v4h-4"/>',close:'<path d="M6 6l12 12M18 6L6 18"/>',phone:'<rect x="7" y="2.5" width="10" height="19" rx="2.2"/><path d="M11 18.5h2"/>',tablet:'<rect x="4.5" y="3" width="15" height="18" rx="2"/><path d="M11 18h2"/>',reply:'<path d="M4 5h16v11H9l-5 4z"/><path d="M8 9h8M8 12h5"/>',search:'<circle cx="10.5" cy="10.5" r="6"/><path d="m15 15 5 5"/>',share:'<circle cx="17.5" cy="5.5" r="2.5"/><circle cx="6.5" cy="12" r="2.5"/><circle cx="17.5" cy="18.5" r="2.5"/><path d="m8.7 10.7 6.6-3.9M8.7 13.3l6.6 3.9"/>',eye:'<path d="M2.5 12S6 5.5 12 5.5 21.5 12 21.5 12 18 18.5 12 18.5 2.5 12 2.5 12z"/><circle cx="12" cy="12" r="3"/>',eye_off:'<path d="M2.5 12S6 5.5 12 5.5 21.5 12 21.5 12 18 18.5 12 18.5 2.5 12 2.5 12z"/><circle cx="12" cy="12" r="3"/><path d="m4 4 16 16"/>',palette:'<path d="M12 3.5a8.5 8.5 0 1 0 0 17c1.2 0 1.8-.8 1.8-1.7 0-1.3-1.1-1.6-1.1-2.7 0-.9.7-1.6 1.6-1.6h2.2a4 4 0 0 0 4-4C20.5 6.6 16.7 3.5 12 3.5z"/><circle cx="7.5" cy="11.5" r="1"/><circle cx="9.5" cy="7.5" r="1"/><circle cx="14.5" cy="7.5" r="1"/>',carousel:'<rect x="6.5" y="5" width="11" height="14" rx="2"/><path d="M3 7v10M21 7v10"/>',pulse:'<path d="M3 12h4l2-4 3 8 2-4h7"/>',check_on:'<rect x="4" y="4" width="16" height="16" rx="3"/><path d="m8 12 3 3 5-6"/>',check_off:'<rect x="4" y="4" width="16" height="16" rx="3"/>',watch:'<rect x="7" y="6.5" width="10" height="11" rx="2.6"/><path d="M9 6.5l.6-3.5h4.8l.6 3.5M9 17.5l.6 3.5h4.8l.6-3.5"/>',battery:'<rect x="3" y="7.5" width="16" height="9" rx="2"/><path d="M21 10.5v3"/><path d="M6 10.5v3" stroke-width="2.2"/>',car:'<path d="M3.7 16.5H2.7a.7.7 0 0 1-.7-.7v-2c0-.7.4-1.2 1-1.4l2.6-.8C7.4 9.6 9.4 8.2 12 8.2h1.6c1.4 0 2.6.6 3.5 1.6l1.6 1.9 2.2.5c.9.2 1.5.9 1.5 1.8v1.8a.7.7 0 0 1-.7.7h-1.6"/><path d="M7.5 16.5h8"/><circle cx="5.6" cy="16.5" r="1.9"/><circle cx="17.4" cy="16.5" r="1.9"/><path d="M6.2 11.5h12.3"/>',robot:'<circle cx="12" cy="12" r="8.5"/><circle cx="12" cy="12" r="2.6"/><path d="M6.6 8.6a6.8 6.8 0 0 1 10.8 0"/>',person:'<circle cx="12" cy="8" r="3.6"/><path d="M5 20c.8-3.6 3.6-5.6 7-5.6s6.2 2 7 5.6"/>',home:'<path d="M4 11l8-6.5 8 6.5M6 9.5V20h12V9.5"/><path d="M10 20v-5h4v5"/>',solar:'<path d="M3.5 18l2-8h13l2 8z"/><path d="M4.6 14h14.8M9.2 10l-.9 8M14.8 10l.9 8"/><path d="M12 2.8v2.4M7.4 4.3l1.1 1.6M16.6 4.3l-1.1 1.6"/>',charge:'<path d="M13 3L6 13.5h5L10 21l7-10.5h-5z"/>',leaf:'<path d="M5 19c0-8 5-13 14-14 0 9-5 14-13 14z"/><path d="M5 19c3-4 6-6.5 9-8"/>',warning:'<path d="M12 4l9 16H3z"/><path d="M12 10v4.5M12 17.3h.01"/>',pin:'<path d="M12 21s-6.5-5.6-6.5-11a6.5 6.5 0 0 1 13 0c0 5.4-6.5 11-6.5 11z"/><circle cx="12" cy="10" r="2.4"/>',euro:'<circle cx="12" cy="12" r="8.5"/><path d="M15.5 8.6a4 4 0 1 0 0 6.8M7.5 11h6M7.5 13.2h6"/>',motion:'<path d="M12 12h.01" stroke-width="2.4"/><path d="M8.6 8.6a4.8 4.8 0 0 0 0 6.8M15.4 8.6a4.8 4.8 0 0 1 0 6.8M5.6 5.6a9 9 0 0 0 0 12.8M18.4 5.6a9 9 0 0 1 0 12.8"/>',lock:'<rect x="5" y="10.5" width="14" height="10" rx="2"/><path d="M8 10.5V8a4 4 0 0 1 8 0v2.5"/>',unlock:'<rect x="5" y="10.5" width="14" height="10" rx="2"/><path d="M8 10.5V8a4 4 0 0 1 7.7-1.5"/>',gauge:'<path d="M4.5 17a8 8 0 1 1 15 0"/><path d="M12 13l3.5-4"/>',leak:'<path d="M12 3.5s6 6.4 6 10.5a6 6 0 0 1-12 0c0-4.1 6-10.5 6-10.5z"/><path d="M9 14.5a3 3 0 0 0 3 3"/>',music:'<path d="M9 17.5V5.5l10-2v12"/><circle cx="6.5" cy="17.5" r="2.5"/><circle cx="16.5" cy="15.5" r="2.5"/><path d="M9 9.5l10-2"/>',page:'<rect x="3.5" y="4.5" width="17" height="15" rx="2"/><path d="M3.5 9h17M9 9v10.5"/>',tv:'<rect x="2.5" y="4.5" width="19" height="12.5" rx="1.8"/><path d="M8.5 20.5h7M12 17v3.5"/>',sparkle:'<path d="M12 3.5l1.9 5.1 5.1 1.9-5.1 1.9-1.9 5.1-1.9-5.1-5.1-1.9 5.1-1.9z"/><path d="M18.5 15.5l.8 2 2 .8-2 .8-.8 2-.8-2-2-.8 2-.8z"/>',cat:'<path d="M5 9.5V4l4 3h6l4-3v5.5c0 5-3.1 9.5-7 9.5s-7-4.5-7-9.5z"/><path d="M9.5 12h.01M14.5 12h.01" stroke-width="2.2"/><path d="M10.8 15c.7.5 1.7.5 2.4 0"/>',printer:'<rect x="4" y="3.5" width="16" height="17" rx="2"/><path d="M4 8h16M8 13.5h8M10 16.5h4M12 8v3.5"/>',wifi:'<path d="M3 9.5a13 13 0 0 1 18 0M6 13a8.5 8.5 0 0 1 12 0M9 16.5a4 4 0 0 1 6 0"/><path d="M12 19.5h.01" stroke-width="2.4"/>',timer:'<circle cx="12" cy="13.5" r="7.5"/><path d="M12 13.5V9.5M9.5 3h5M12 3v2.5M18.5 6.5l1.5-1.5"/>',train:'<rect x="5.5" y="3" width="13" height="14" rx="3"/><path d="M5.5 10.5h13M9 14h.01M15 14h.01M8.5 17l-2 3.5M15.5 17l2 3.5"/>',flower:'<circle cx="12" cy="9" r="2.2"/><path d="M12 6.8c0-2.4 1.2-3.8 2.4-3.8s1.6 1.6.6 3.4M14.2 9c2.4 0 3.8 1.2 3.8 2.4s-1.6 1.6-3.4.6M12 11.2c0 2.4-1.2 3.8-2.4 3.8S8 13.4 9 11.6M9.8 9C7.4 9 6 7.8 6 6.6s1.6-1.6 3.4-.6M12 11.5V21M12 17c1.5-2 3.5-2.5 5-2"/>'},le=(i,a="")=>z`<svg class="ic ${a}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"
    stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${Qe(wa[i??""]??wa.info)}</svg>`,xm=(i=20)=>z`<svg class="brand-mark" viewBox="0 0 128 128" width=${i} height=${i} style="flex:none" aria-hidden="true">
    <path d="M110 61.81V80A18 18 0 0 1 92 98H36A18 18 0 0 1 18 80V48A18 18 0 0 1 36 30H78.19" fill="none"
      stroke="currentColor" stroke-width="11" stroke-linecap="round"/>
    <circle cx="104" cy="36" r="15" fill="#F4B14A"/></svg>`,dr={sunny:["sun","Sonnig"],"clear-night":["moon","Klar"],partlycloudy:["partly","Teils bew\xF6lkt"],cloudy:["cloud","Bew\xF6lkt"],rainy:["rain","Regen"],pouring:["pour","Starkregen"],snowy:["snow","Schnee"],"snowy-rainy":["snow","Schneeregen"],hail:["snow","Hagel"],fog:["fog","Nebel"],lightning:["bolt","Gewitter"],"lightning-rainy":["bolt","Gewitter"],windy:["wind","Windig"],"windy-variant":["wind","Windig"],exceptional:["bolt","Unwetter"]},qe=i=>dr[i??""]?.[0]??"cloud",Ae=i=>dr[i??""]?p(dr[i??""][1]):i??"\u2013",pt={"mdi:account-alert":"person","mdi:account-multiple":"person","mdi:alert-circle":"warning","mdi:battery-alert":"battery","mdi:bell-outline":"bell","mdi:car-battery":"battery","mdi:car-door":"car","mdi:car-door-lock":"lock","mdi:home-alert":"home","mdi:party-popper":"sparkle","mdi:cake-variant":"sparkle","mdi:printer-3d-nozzle-alert":"printer","mdi:printer-3d-off":"printer","mdi:robot-vacuum-alert":"robot","mdi:sun-wireless-outline":"solar","mdi:weather-pouring":"pour","mdi:window-open-variant":"window","mdi:walk":"motion","mdi:radiator":"thermo","mdi:air-humidifier":"drop","mdi:pine-tree":"leaf","mdi:beach":"sun","mdi:view-carousel-outline":"carousel","mdi:motion-play-outline":"pulse","mdi:palette-outline":"palette","mdi:bell-ring-outline":"bell","mdi:tablet":"tablet","mdi:ticker":"text","mdi:image-multiple-outline":"image","mdi:share-variant-outline":"share","mdi:eye-outline":"eye","mdi:eye-off-outline":"eye_off","mdi:magnify":"search","mdi:dots-vertical":"dots","mdi:heart-pulse":"pulse","mdi:checkbox-marked-outline":"check_on","mdi:checkbox-blank-outline":"check_off","mdi:undo-variant":"undo","mdi:washing-machine":"washer","mdi:power-plug":"plug","mdi:transmission-tower":"pylon","mdi:fan":"wind","mdi:thermostat":"thermo","mdi:tumble-dryer":"dryer","mdi:bell":"bell","mdi:timer-outline":"timer","mdi:timer-sand":"timer","mdi:train":"train","mdi:bus":"train","mdi:flower-pollen":"flower","mdi:flower":"flower","mdi:pin-outline":"pin","mdi:calendar-clock":"calendar","mdi:radar":"rain","mdi:weather-sunset":"sun","mdi:doorbell":"bell","mdi:window-open":"window","mdi:door-open":"door","mdi:lightbulb":"bulb","mdi:lightbulb-outline":"bulb","mdi:message-reply-text-outline":"reply","mdi:trash-can":"bin","mdi:thermometer":"thermo","mdi:water-percent":"drop","mdi:calendar":"calendar","mdi:cctv":"cam","mdi:car":"car","mdi:clock-outline":"clock","mdi:clock-time-four-outline":"clock","mdi:clock-digital":"clock","mdi:calendar-today":"calendar","mdi:calendar-today-outline":"calendar","mdi:format-text":"text","mdi:chart-line":"chart","mdi:chart-box-outline":"chart","mdi:podium":"chart","mdi:gauge":"gauge","mdi:image-outline":"image","mdi:weather-partly-cloudy":"partly","mdi:numeric":"text","mdi:home-thermometer-outline":"thermo","mdi:list-status":"list","mdi:format-list-bulleted":"list","mdi:format-list-checks":"list","mdi:dots-horizontal":"dots","mdi:dots-grid":"grid","mdi:battery-heart-variant":"battery","mdi:window-shutter":"shutter","mdi:creation-outline":"page","mdi:qrcode":"wifi","mdi:newspaper-variant-outline":"page","mdi:book-open-page-variant-outline":"page","mdi:map-marker-radius":"pin","mdi:car-clock":"car","mdi:doorbell-video":"bell","mdi:card-outline":"page","mdi:car-electric":"car","mdi:robot-vacuum":"robot","mdi:account":"person","mdi:home":"home","mdi:solar-power":"solar","mdi:solar-panel":"solar","mdi:lightning-bolt":"charge","mdi:flash":"charge","mdi:leaf":"leaf","mdi:alert":"warning","mdi:map-marker":"pin","mdi:currency-eur":"euro","mdi:motion-sensor":"motion","mdi:lock":"lock","mdi:lock-open":"unlock","mdi:water-alert":"leak","mdi:weather-sunny":"sun","mdi:weather-rainy":"rain","mdi:air-filter":"leaf","mdi:brightness-5":"sun","mdi:music":"music","mdi:cat":"cat","mdi:printer-3d":"printer","mdi:wifi":"wifi","mdi:music-note":"music","mdi:speaker":"music"},j=(i,a="")=>i?wa[i]?le(i,a):pt[i]?le(pt[i],a):i.includes(":")&&customElements.get("ha-icon")?d`<ha-icon class="ic ${a}" icon=${i} style="--mdc-icon-size:1em;width:1em;height:1em;display:inline-flex"></ha-icon>`:le(void 0,a):le(void 0,a),Qs={bio:"#7a5532",braun:"#7a5532",gelb:"#f0c419",wertstoff:"#f0c419",verpackung:"#f0c419",papier:"#2f6fb8",blau:"#2f6fb8",glas:"#3f8f4e",gr\u00FCn:"#3f8f4e",rest:"#4a4e54",grau:"#4a4e54",schwarz:"#2e3135",brown:"#7a5532",yellow:"#f0c419",jaune:"#f0c419",geel:"#f0c419",blue:"#2f6fb8",bleu:"#2f6fb8",blauw:"#2f6fb8",green:"#3f8f4e",verte:"#3f8f4e",groen:"#3f8f4e",black:"#2e3135",organic:"#7a5532",compost:"#7a5532",food:"#7a5532",gft:"#7a5532",paper:"#2f6fb8",cardboard:"#2f6fb8",carton:"#2f6fb8",karton:"#2f6fb8",recycl:"#f0c419",plasti:"#f0c419",pmd:"#f0c419",verre:"#3f8f4e"},Td=(i="",a)=>a??Qs[Object.keys(Qs).find(e=>i.toLowerCase().includes(e))??"rest"],ht=(i,a=new Date().getHours())=>i===1&&a>=15?"sc-open-lid sc-roll":i===0||i===1?"sc-open-lid":"",ft=(i="",a,e="")=>{let t=Td(i,a),n=e.includes("roll")?z`<path class="sc-curb" d="M-2 23.6h28"/>`:m;return/sack|beutel/i.test(i)?z`<svg class="binic sc ${e}" style="filter:var(--af-bin-filter,none)" viewBox="0 0 24 24" aria-hidden="true">${n}<g class="sc-bin">
      <path d="M8.4 8.2C5.6 10.6 4.6 15.4 5.6 19.2c.5 1.8 2.6 2.6 6.4 2.6s5.9-.8 6.4-2.6c1-3.8 0-8.6-2.8-11z" fill=${t} fill-opacity=".9"/>
      <path d="M8.4 8.2C5.6 10.6 4.6 15.4 5.6 19.2c.5 1.8 2.6 2.6 6.4 2.6s5.9-.8 6.4-2.6c1-3.8 0-8.6-2.8-11z" fill="none" stroke="#000" stroke-opacity=".28" stroke-width=".8"/>
      <path d="M9.2 12.5c.6 2.6.4 5.2-.4 7.5M14.4 11.8c-.3 2.8.1 5.6 1 8" fill="none" stroke="#000" stroke-opacity=".16" stroke-width=".8" stroke-linecap="round"/>
      <path d="M7.6 10.8c-.9 1.6-1.2 3.6-1 5.4" fill="none" stroke="#fff" stroke-opacity=".45" stroke-width="1" stroke-linecap="round"/>
      <path d="M8.4 8.2h7.2L13 6.6h-2z" fill=${t}/>
      <path d="M8.4 8.2h7.2" stroke="#000" stroke-opacity=".3" stroke-width=".8"/>
      <path d="M12 6.6 9.4 3.4M12 6.6l2.8-3" fill="none" stroke=${t} stroke-width="1.6" stroke-linecap="round"/>
      <circle cx="12" cy="6.4" r="1.1" fill=${t}/><circle cx="12" cy="6.4" r="1.1" fill="#000" fill-opacity=".25"/>
    </g></svg>`:z`<svg class="binic sc ${e}" style="filter:var(--af-bin-filter,none)" viewBox="0 0 24 24" aria-hidden="true">${n}<g class="sc-bin">
    <path d="M5.4 6.6h13.2l-1.3 13.2a1.2 1.2 0 0 1-1.2 1.1H7.9a1.2 1.2 0 0 1-1.2-1.1z" fill=${t}/>
    <path d="M6.2 6.6h2.2l.9 14.3H7.9a1.2 1.2 0 0 1-1.2-1.1z" fill="#fff" fill-opacity=".18"/>
    <path d="M10 9.4v8.6M14 9.4v8.6" stroke="#000" stroke-opacity=".2" stroke-width="1.1" stroke-linecap="round"/>
    <g class="sc-lid"><rect x="6" y="2.2" width="12" height="1.6" rx=".8" fill="#2a2c30"/>
    <rect x="3.8" y="3.6" width="16.4" height="3.4" rx="1.1" fill=${t}/>
    <rect x="3.8" y="3.6" width="16.4" height="3.4" rx="1.1" fill="#000" fill-opacity=".22"/>
    <rect x="4.6" y="4.2" width="14.8" height=".8" rx=".4" fill="#fff" fill-opacity=".22"/></g>
    <circle cx="8" cy="21" r="2" fill="#26282b"/><circle cx="8" cy="21" r=".7" fill="#6b6f75"/>
    <circle cx="16" cy="21" r="2" fill="#26282b"/><circle cx="16" cy="21" r=".7" fill="#6b6f75"/>
  </g></svg>`};var Js=P`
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
    animation: sc-tear 1.5s cubic-bezier(0.5, 0, 0.7, 0.6) var(--sc-in) backwards;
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
  .sc-plane .sc-all {
    animation: sc-fly calc(4s * var(--sc-t, 1)) ease-in-out infinite;
  }
  .sc-heart .sc-all {
    animation: sc-heart calc(1.7s * var(--sc-t, 1)) ease-in-out infinite;
  }
  .sc-ball .sc-all {
    animation: sc-bounce calc(1.5s * var(--sc-t, 1)) cubic-bezier(0.3, 0, 0.6, 1) infinite alternate;
  }
  :is(.sc-egg, .sc-baby, .sc-music, .sc-suitcase, .sc-gift, .sc-ticket) .sc-all {
    transform-origin: 24px 42px;
    animation: sc-rock calc(3.4s * var(--sc-t, 1)) ease-in-out infinite;
  }
  :is(.sc-train, .sc-car) .sc-all {
    animation: sc-rattle calc(1.2s * var(--sc-t, 1)) ease-in-out infinite;
  }
  .sc-school .a {
    transform-origin: 44px 19px;
    animation: sc-swing calc(2.6s * var(--sc-t, 1)) ease-in-out infinite;
  }
  :is(.sc-pumpkin, .sc-home, .sc-tent, .sc-rings, .sc-calendar, .sc-mountain) .a {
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
  @keyframes sc-curl { 0%, 40%, 100% { transform: none; } 50% { transform: scale(1.7); } 60% { transform: scale(1.1); } 72% { transform: scale(1.5); } }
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
`;var so=K("fraunces"),_e=K("inter"),ae={bg:"#0a0d0b","bg-art":"none",ink:"#ede7db","ink-2":"rgba(237, 231, 219, 0.66)","ink-3":"rgba(237, 231, 219, 0.4)",line:"rgba(237, 231, 219, 0.1)",surface:"rgba(237, 231, 219, 0.045)",accent:"#d6a865","accent-soft":"rgba(214, 168, 101, 0.14)",cold:"#9dbad6",alert:"#ef8b63",good:"#9cc5a1",panel:"rgba(18, 21, 19, 0.92)",chip:"rgba(10, 13, 11, 0.62)",shadow:"0 30px 80px rgba(0, 0, 0, 0.55)",veil:"rgba(6, 9, 7, 0.52)",colon:"inherit","colon-opacity":"0.55",mist:"rgba(255, 255, 255, 0.07)"},se={bg:"#f2ede3","bg-art":"none",ink:"#1e1b16","ink-2":"rgba(30, 27, 22, 0.64)","ink-3":"rgba(30, 27, 22, 0.42)",line:"rgba(30, 27, 22, 0.11)",surface:"rgba(255, 255, 255, 0.55)",accent:"#9a7334","accent-soft":"rgba(154, 115, 52, 0.13)",cold:"#3d6a8f",alert:"#a94b29",good:"#4f8a5b",panel:"rgba(250, 247, 240, 0.95)",chip:"rgba(250, 247, 240, 0.8)",shadow:"0 30px 80px rgba(60, 45, 20, 0.16)",veil:"rgba(242, 237, 227, 0.55)",colon:"inherit","colon-opacity":"0.5",mist:"rgba(120, 100, 70, 0.07)"},ne={display:so,sans:_e,"clock-weight":"300","clock-track":"-0.02em"},ka={card:"transparent","card-tint":"transparent","card-border":"0 solid transparent","card-radius":"0px","card-pad":"26px 0 0"},de=(i,a,e)=>`radial-gradient(60% 70% at 12% 18%, ${i}, transparent 62%), radial-gradient(55% 65% at 88% 26%, ${a}, transparent 62%), radial-gradient(75% 70% at 58% 100%, ${e}, transparent 64%)`,eo='ui-monospace, "SF Mono", "Cascadia Mono", Menlo, Consolas, "Liberation Mono", monospace',to={...ae,bg:"#000000","bg-art":"none",ink:"#8c2616","ink-2":"rgba(140, 38, 22, 0.72)","ink-3":"rgba(140, 38, 22, 0.5)",lead:"#c23a22",line:"rgba(140, 38, 22, 0.2)",surface:"rgba(140, 38, 22, 0.05)",accent:"#a32d1a","accent-soft":"rgba(163, 45, 26, 0.12)",cold:"#6a2d45",good:"#8f4a18",alert:"#c03a20",card:"transparent","card-filter":"none","card-shadow":"none",panel:"rgba(10, 2, 1, 0.96)",chip:"rgba(0, 0, 0, 0.8)",shadow:"none",veil:"rgba(0, 0, 0, 0.6)",colon:"inherit","colon-opacity":"0.5",mist:"rgba(140, 38, 22, 0.05)"},oo={display:K("newsreader"),"clock-weight":"400","clock-track":"-0.02em"},rt=(i,a,e,t,n)=>({id:i,name:a,hint:"",ambient:e,hidden:!0,shared:{...ne,...oo,"label-case":"none","label-track":"0.02em","label-weight":"600","label-color":"var(--af-accent-text)"},dark:{...ae,panel:`color-mix(in srgb, ${t.bg} 97%, transparent)`,...t},light:{...se,...n}}),ao={...ne,display:_e,"clock-weight":"500","clock-track":"-0.03em","card-radius":"24px","card-pad":"22px","label-case":"none","label-track":"0","label-weight":"600","label-color":"var(--af-ink-2)"},io={accent:"#00c3d0","accent-soft":"rgba(0, 195, 208, 0.16)",cold:"#3cd3fe",good:"#30d158",alert:"#ff4245"},no={accent:"#00808a","accent-soft":"rgba(0, 128, 138, 0.12)",cold:"#0a74b8",good:"#1d8a3c",alert:"#c9282b"},ue=i=>({ink:`rgb(${i})`,"ink-2":`rgba(${i}, 0.72)`,"ink-3":`rgba(${i}, 0.48)`,line:`rgba(${i}, 0.12)`}),lo=[rt("saison-weihnachten","Weihnachten","snow",{bg:"#0f1d17","bg-art":de("rgba(168, 50, 42, 0.32)","rgba(212, 169, 79, 0.2)","rgba(40, 110, 70, 0.32)"),...ue("245, 239, 228"),accent:"#d4a94f","accent-soft":"rgba(212, 169, 79, 0.15)",alert:"#d0574a"},{bg:"#f6f1e7","bg-art":de("rgba(190, 60, 50, 0.16)","rgba(212, 169, 79, 0.2)","rgba(60, 120, 80, 0.16)"),...ue("35, 52, 43"),accent:"#a8322a","accent-soft":"rgba(168, 50, 42, 0.12)"}),rt("saison-silvester","Silvester","fireworks",{bg:"#08090f","bg-art":de("rgba(120, 80, 200, 0.26)","rgba(232, 198, 107, 0.18)","rgba(40, 80, 180, 0.26)"),...ue("244, 240, 230"),accent:"#e8c66b","accent-soft":"rgba(232, 198, 107, 0.15)"},{bg:"#f5f0e6","bg-art":de("rgba(168, 129, 47, 0.18)","rgba(120, 90, 180, 0.12)","rgba(80, 110, 190, 0.12)"),...ue("30, 28, 40"),accent:"#a8812f","accent-soft":"rgba(168, 129, 47, 0.12)"}),rt("saison-valentin","Valentinstag","hearts",{bg:"#1f0f16","bg-art":de("rgba(255, 107, 139, 0.3)","rgba(180, 60, 120, 0.24)","rgba(255, 160, 140, 0.18)"),...ue("255, 236, 240"),accent:"#ff6b8b","accent-soft":"rgba(255, 107, 139, 0.16)"},{bg:"#fff1f3","bg-art":de("rgba(255, 150, 170, 0.35)","rgba(240, 120, 160, 0.22)","rgba(255, 200, 180, 0.3)"),...ue("70, 30, 45"),accent:"#d94a6a","accent-soft":"rgba(217, 74, 106, 0.12)"}),rt("saison-ostern","Ostern","blossoms",{bg:"#1b1d26","bg-art":de("rgba(201, 182, 255, 0.24)","rgba(250, 220, 120, 0.18)","rgba(140, 220, 180, 0.2)"),...ue("243, 241, 250"),accent:"#c9b6ff","accent-soft":"rgba(201, 182, 255, 0.15)"},{bg:"#f7f5ec","bg-art":de("rgba(250, 225, 120, 0.4)","rgba(170, 225, 190, 0.38)","rgba(205, 185, 245, 0.4)"),...ue("50, 45, 70"),accent:"#8a6fd1","accent-soft":"rgba(138, 111, 209, 0.12)"}),rt("saison-halloween","Halloween","none",{bg:"#120d14","bg-art":de("rgba(255, 138, 42, 0.26)","rgba(110, 50, 140, 0.3)","rgba(80, 140, 60, 0.14)"),...ue("243, 231, 214"),accent:"#ff8a2a","accent-soft":"rgba(255, 138, 42, 0.15)"},{bg:"#f6ece0","bg-art":de("rgba(240, 140, 60, 0.26)","rgba(140, 90, 170, 0.18)","rgba(200, 160, 90, 0.2)"),...ue("45, 30, 40"),accent:"#d4641c","accent-soft":"rgba(212, 100, 28, 0.12)"}),rt("saison-fruehling","Fr\xFChling","blossoms",{bg:"#13181a","bg-art":de("rgba(244, 166, 192, 0.24)","rgba(140, 200, 130, 0.22)","rgba(250, 230, 150, 0.14)"),...ue("240, 244, 236"),accent:"#f4a6c0","accent-soft":"rgba(244, 166, 192, 0.15)"},{bg:"#f4f6ee","bg-art":de("rgba(244, 180, 200, 0.35)","rgba(160, 210, 150, 0.35)","rgba(250, 235, 160, 0.3)"),...ue("38, 50, 36"),accent:"#4f9a5c","accent-soft":"rgba(79, 154, 92, 0.12)"}),rt("saison-sommer","Sommer","none",{bg:"#1a1410","bg-art":de("rgba(255, 170, 70, 0.28)","rgba(255, 220, 110, 0.2)","rgba(60, 170, 180, 0.2)"),...ue("252, 242, 226"),accent:"#ffb54d","accent-soft":"rgba(255, 181, 77, 0.15)"},{bg:"#fdf6e8","bg-art":de("rgba(255, 190, 110, 0.38)","rgba(255, 230, 140, 0.4)","rgba(110, 200, 210, 0.3)"),...ue("55, 40, 25"),accent:"#e07a2f","accent-soft":"rgba(224, 122, 47, 0.12)"}),rt("saison-herbst","Herbst","leaves",{bg:"#1a120c","bg-art":de("rgba(200, 90, 40, 0.3)","rgba(220, 160, 60, 0.2)","rgba(120, 70, 40, 0.28)"),...ue("245, 234, 220"),accent:"#e0913a","accent-soft":"rgba(224, 145, 58, 0.15)"},{bg:"#f5ece0","bg-art":de("rgba(210, 120, 60, 0.28)","rgba(230, 180, 90, 0.3)","rgba(160, 100, 60, 0.2)"),...ue("58, 38, 24"),accent:"#b45a24","accent-soft":"rgba(180, 90, 36, 0.12)"}),rt("saison-winter","Winter","snow",{bg:"#0d131c","bg-art":de("rgba(120, 170, 220, 0.24)","rgba(200, 220, 240, 0.12)","rgba(80, 110, 170, 0.24)"),...ue("236, 242, 248"),accent:"#9cc9f0","accent-soft":"rgba(156, 201, 240, 0.15)"},{bg:"#eef3f7","bg-art":de("rgba(150, 190, 230, 0.35)","rgba(220, 230, 245, 0.5)","rgba(130, 160, 210, 0.25)"),...ue("30, 42, 56"),accent:"#3f7bb3","accent-soft":"rgba(63, 123, 179, 0.12)"})],zd=i=>{let a=i%19,e=Math.floor(i/100),t=i%100,n=Math.floor(e/4),r=e%4,s=Math.floor((e+8)/25),o=Math.floor((e-s+1)/3),l=(19*a+e-n-o+15)%30,c=Math.floor(t/4),h=t%4,f=(32+2*r+2*c-l-h)%7,u=Math.floor((a+11*l+22*f)/451),g=Math.floor((l+f-7*u+114)/31);return new Date(i,g-1,(l+f-7*u+114)%31+1)},br=i=>{let a=i.getMonth()+1,e=i.getDate();if(a===12&&e===31||a===1&&e===1)return"saison-silvester";if(a===12&&e<=26)return"saison-weihnachten";if(a===2&&e===14)return"saison-valentin";if(a===10&&e>=24)return"saison-halloween";let t=new Date(i.getFullYear(),i.getMonth(),i.getDate()).getTime(),n=zd(i.getFullYear()).getTime();return t>=n-7*864e5&&t<=n+864e5?"saison-ostern":a>=3&&a<=5?"saison-fruehling":a>=6&&a<=8?"saison-sommer":a>=9&&a<=11?"saison-herbst":"saison-winter"},Fe=[{id:"signature",name:"Ambiframe",hint:"Der Stil der Marke: Tinte und Papier, feine runde Rahmen, ein Lichtpunkt in Bernstein \u2013 modern und klar",ambient:"none",tiles:!0,air:1.08,shared:{...ne,display:K("outfit"),sans:K("geist"),"clock-weight":"200","clock-track":"-0.03em","card-radius":"22px","label-weight":"500","label-track":"0.14em","bar-radius":"999px","bar-fill":"color-mix(in srgb, var(--af-ink) 60%, transparent)","curve-w":"2.5"},dark:{...ae,bg:"#0f1012",ink:"#f4f1ea","ink-2":"rgba(244, 241, 234, 0.68)","ink-3":"rgba(244, 241, 234, 0.46)",line:"rgba(244, 241, 234, 0.1)",surface:"rgba(244, 241, 234, 0.04)",accent:"#f4b14a","accent-soft":"rgba(244, 177, 74, 0.14)",card:"rgba(244, 241, 234, 0.025)","card-border":"1.5px solid rgba(244, 241, 234, 0.16)","card-shadow":"none",panel:"rgba(22, 23, 26, 0.96)",chip:"rgba(15, 16, 18, 0.72)",veil:"rgba(15, 16, 18, 0.55)",colon:"var(--af-accent)","colon-opacity":"1"},light:{...se,bg:"#f4f1ea",ink:"#0f1012","ink-2":"rgba(15, 16, 18, 0.66)","ink-3":"rgba(15, 16, 18, 0.48)",line:"rgba(15, 16, 18, 0.1)",surface:"rgba(255, 255, 255, 0.5)",accent:"#c97a0a","accent-soft":"rgba(238, 154, 31, 0.14)",card:"rgba(255, 255, 255, 0.35)","card-border":"1.5px solid rgba(15, 16, 18, 0.14)","card-shadow":"none",panel:"rgba(250, 248, 243, 0.96)",chip:"rgba(244, 241, 234, 0.82)",shadow:"0 30px 80px rgba(15, 16, 18, 0.12)",veil:"rgba(244, 241, 234, 0.55)",colon:"#ee9a1f","colon-opacity":"1"}},{id:"ruhig",name:"Ruhig",hint:"Serifen-Uhr, warmes Wei\xDF, Bambus \u2013 ein leiser Lichtschein wie von einer Leselampe",ambient:"none",shared:ne,dark:{...ae,"bg-art":"radial-gradient(75% 85% at 0% 0%, rgba(214, 168, 101, 0.09), transparent 70%)"},light:{...se,"bg-art":"radial-gradient(75% 85% at 0% 0%, rgba(255, 246, 228, 0.9), transparent 70%)"}},{id:"klar",name:"Klar",hint:"StandBy-Stil: reines Schwarz, d\xFCnne Ziffern, gef\xFCllte Fl\xE4chen ohne Rahmen, Salbei",ambient:"none",shared:{...ne,display:_e,"clock-weight":"200","clock-track":"-0.05em"},dark:{...ae,bg:"#000000",ink:"#f4f6f4","ink-2":"rgba(244, 246, 244, 0.68)","ink-3":"rgba(244, 246, 244, 0.44)",line:"rgba(244, 246, 244, 0.1)",surface:"rgba(244, 246, 244, 0.06)",accent:"#a8cab5","accent-soft":"rgba(168, 202, 181, 0.14)",good:"#7fd99a",card:"#131514","card-border":"0 solid transparent",panel:"rgba(19, 21, 20, 0.95)",chip:"rgba(0, 0, 0, 0.62)"},light:{...se,card:"#f1f2ef","card-border":"0 solid transparent",bg:"#ffffff",ink:"#141714","ink-2":"rgba(20, 23, 20, 0.64)","ink-3":"rgba(20, 23, 20, 0.42)",line:"rgba(20, 23, 20, 0.1)",surface:"rgba(255, 255, 255, 0.7)",accent:"#4f7d63","accent-soft":"rgba(79, 125, 99, 0.13)",good:"#1f8f4a",panel:"rgba(250, 251, 249, 0.95)",chip:"rgba(250, 251, 249, 0.8)",shadow:"0 30px 80px rgba(20, 30, 20, 0.14)",veil:"rgba(243, 244, 241, 0.55)"}},{id:"glass",name:"Glas",hint:"Glasfl\xE4chen mit Lichtkante \xFCber weichen Farben",ambient:"flow",shared:{...ne,display:_e,"clock-weight":"300","clock-track":"-0.04em","card-radius":"34px"},dark:{...ae,bg:"#0b1020","bg-art":de("rgba(90, 120, 255, 0.5)","rgba(255, 120, 175, 0.38)","rgba(60, 210, 195, 0.36)"),"flow-1":"rgba(90, 120, 255, 0.55)","flow-2":"rgba(255, 120, 175, 0.42)","flow-3":"rgba(60, 210, 195, 0.4)",ink:"#ffffff","ink-2":"rgba(255, 255, 255, 0.74)","ink-3":"rgba(255, 255, 255, 0.5)",line:"rgba(255, 255, 255, 0.16)",surface:"rgba(255, 255, 255, 0.08)",accent:"#9fd4ff","accent-soft":"rgba(159, 212, 255, 0.16)",cold:"#a8c8ff",good:"#8fe3b0",alert:"#ff9f7a",card:"linear-gradient(140deg, rgba(255, 255, 255, 0.18), rgba(255, 255, 255, 0.05) 55%, rgba(255, 255, 255, 0.1))","card-border":"1px solid rgba(255, 255, 255, 0.24)","card-filter":"blur(24px) saturate(1.8)","card-shadow":"inset 0 1px 0 rgba(255, 255, 255, 0.4), inset 0 -1px 0 rgba(255, 255, 255, 0.08), 0 20px 50px rgba(0, 0, 30, 0.3)",panel:"rgba(28, 32, 58, 0.7)",chip:"rgba(255, 255, 255, 0.14)",veil:"rgba(10, 14, 30, 0.4)",shadow:"0 30px 80px rgba(0, 0, 30, 0.5)",mist:"rgba(255, 255, 255, 0.09)"},light:{...se,bg:"#e9edf7","bg-art":de("rgba(150, 140, 255, 0.5)","rgba(255, 175, 150, 0.5)","rgba(120, 215, 205, 0.45)"),"flow-1":"rgba(150, 140, 255, 0.55)","flow-2":"rgba(255, 175, 150, 0.55)","flow-3":"rgba(120, 215, 205, 0.5)",ink:"#0f1320","ink-2":"rgba(15, 19, 32, 0.66)","ink-3":"rgba(15, 19, 32, 0.44)",line:"rgba(15, 19, 32, 0.09)",surface:"rgba(255, 255, 255, 0.5)",accent:"#2f6fe0","accent-soft":"rgba(47, 111, 224, 0.12)",cold:"#2164da",good:"#2f8a5b",alert:"#b14828",card:"linear-gradient(140deg, rgba(255, 255, 255, 0.62), rgba(255, 255, 255, 0.26) 55%, rgba(255, 255, 255, 0.42))","card-border":"1px solid rgba(255, 255, 255, 0.85)","card-filter":"blur(24px) saturate(1.6)","card-shadow":"inset 0 1px 0 rgba(255, 255, 255, 0.95), 0 18px 44px rgba(40, 50, 100, 0.14)",panel:"rgba(255, 255, 255, 0.75)",chip:"rgba(255, 255, 255, 0.62)",veil:"rgba(233, 237, 247, 0.45)",shadow:"0 30px 80px rgba(40, 50, 100, 0.18)",mist:"rgba(255, 255, 255, 0.55)"}},{id:"daheim",name:"Daheim",hint:"Wie eine Smart-Home-App: rauchige Glaskacheln \xFCber warmem, unscharfem Himmel, gro\xDFe runde Ecken",ambient:"none",tiles:!0,shared:{...ne,display:`-apple-system, "SF Pro Display", ${_e}`,sans:`-apple-system, "SF Pro Text", ${_e}`,"clock-weight":"600","clock-track":"-0.03em","card-radius":"28px"},dark:{...ae,bg:"#3a2f45","bg-art":"radial-gradient(80% 46% at 72% 100%, rgba(255, 150, 80, 0.55), transparent 68%), radial-gradient(60% 50% at 12% 92%, rgba(150, 60, 70, 0.55), transparent 70%), linear-gradient(180deg, #131c36 0%, #2c3358 34%, #5b4465 62%, #7a4a4a 84%, #4a2c30 100%)",ink:"#ffffff","ink-2":"rgba(255, 255, 255, 0.78)","ink-3":"rgba(255, 255, 255, 0.58)",line:"rgba(255, 255, 255, 0.18)",surface:"rgba(255, 255, 255, 0.12)",accent:"#ffcc00","accent-soft":"rgba(255, 204, 0, 0.2)",cold:"#5ac8fa",good:"#34c759",alert:"#ff9f0a",card:"rgba(22, 18, 38, 0.42)","card-border":"1px solid rgba(255, 255, 255, 0.1)","card-filter":"blur(30px) saturate(1.6)","card-shadow":"inset 0 1px 0 rgba(255, 255, 255, 0.16), 0 10px 30px rgba(40, 25, 10, 0.18)",panel:"rgba(44, 36, 58, 0.8)",chip:"rgba(40, 38, 62, 0.55)",veil:"rgba(24, 20, 40, 0.38)",shadow:"0 24px 60px rgba(40, 25, 10, 0.35)",mist:"rgba(255, 255, 255, 0.1)"},light:{...se,bg:"#eef1ee","bg-art":"radial-gradient(75% 50% at 78% 104%, rgba(255, 196, 120, 0.6), transparent 70%), radial-gradient(60% 45% at 14% 100%, rgba(255, 220, 186, 0.7), transparent 72%), linear-gradient(180deg, #bcdcf4 0%, #d9eaf5 42%, #f6eee0 78%, #fbe6cb 100%)",ink:"#14202c","ink-2":"rgba(20, 32, 44, 0.74)","ink-3":"rgba(20, 32, 44, 0.56)",line:"rgba(20, 32, 44, 0.12)",surface:"rgba(255, 255, 255, 0.6)",accent:"#d98200","accent-soft":"rgba(255, 170, 30, 0.2)",cold:"#0f7fbf",good:"#1f8a43",alert:"#cf4a12",card:"rgba(255, 255, 255, 0.72)","card-border":"1px solid rgba(255, 255, 255, 0.8)","card-filter":"blur(30px) saturate(1.4)","card-shadow":"0 12px 34px rgba(60, 90, 120, 0.12)",panel:"rgba(255, 255, 255, 0.92)",chip:"rgba(255, 255, 255, 0.72)",veil:"rgba(226, 236, 242, 0.5)",shadow:"0 24px 60px rgba(60, 90, 120, 0.2)",mist:"rgba(255, 255, 255, 0.4)"}},{id:"aurora",name:"Aurora",hint:"Ruhig flie\xDFende Farben wie Nordlicht",ambient:"flow",shared:{...ne,display:K("outfit"),"clock-weight":"200","clock-track":"-0.03em"},dark:{...ae,bg:"#060a14","bg-art":de("rgba(60, 220, 170, 0.36)","rgba(130, 90, 255, 0.36)","rgba(40, 120, 255, 0.3)"),"flow-1":"rgba(60, 220, 170, 0.42)","flow-2":"rgba(130, 90, 255, 0.4)","flow-3":"rgba(40, 120, 255, 0.34)",ink:"#eef3f7","ink-2":"rgba(238, 243, 247, 0.7)","ink-3":"rgba(238, 243, 247, 0.45)",line:"rgba(238, 243, 247, 0.12)",surface:"rgba(238, 243, 247, 0.06)",accent:"#7fe0c4","accent-soft":"rgba(127, 224, 196, 0.14)",good:"#b4ec8a",cold:"#8fb8ff",card:"rgba(255, 255, 255, 0.06)","card-border":"1px solid rgba(255, 255, 255, 0.1)","card-filter":"blur(18px) saturate(1.4)",panel:"rgba(12, 18, 32, 0.85)",chip:"rgba(12, 18, 32, 0.6)",veil:"rgba(6, 10, 20, 0.5)"},light:{...se,bg:"#f7f3ef","bg-art":de("rgba(255, 175, 125, 0.7)","rgba(190, 150, 255, 0.66)","rgba(120, 220, 195, 0.62)"),"flow-1":"rgba(255, 175, 125, 0.72)","flow-2":"rgba(190, 150, 255, 0.68)","flow-3":"rgba(120, 220, 195, 0.64)",ink:"#1b1820","ink-2":"rgba(27, 24, 32, 0.64)","ink-3":"rgba(27, 24, 32, 0.42)",line:"rgba(27, 24, 32, 0.09)",surface:"rgba(255, 255, 255, 0.45)",accent:"#7457d6","accent-soft":"rgba(116, 87, 214, 0.12)",cold:"#2f6bce",card:"rgba(255, 255, 255, 0.45)","card-border":"1px solid rgba(255, 255, 255, 0.75)","card-filter":"blur(18px) saturate(1.3)",panel:"rgba(255, 252, 249, 0.85)",chip:"rgba(255, 252, 249, 0.65)",veil:"rgba(247, 243, 239, 0.5)",mist:"rgba(255, 255, 255, 0.5)"}},{id:"editorial",name:"Editorial",hint:"Wie ein Magazin: gro\xDFe Serifen, Papier, feine Linien",ambient:"none",shared:{...ne,"text-adjust":"0.58",...ka,display:K("instrument"),"clock-weight":"400","clock-track":"-0.01em","card-rule":"1.5px solid currentColor"},dark:{...ae,bg:"#141311",ink:"#ece5d8","ink-2":"rgba(236, 229, 216, 0.68)","ink-3":"rgba(236, 229, 216, 0.44)",line:"rgba(236, 229, 216, 0.16)",surface:"rgba(236, 229, 216, 0.05)",accent:"#e08d63","accent-soft":"rgba(224, 141, 99, 0.14)",alert:"#f0604f",good:"#a6b98a",panel:"rgba(24, 23, 20, 0.95)",chip:"rgba(20, 19, 17, 0.7)",veil:"rgba(10, 9, 8, 0.55)"},light:{...se,bg:"#f3eee4",ink:"#1c1915","ink-2":"rgba(28, 25, 21, 0.7)","ink-3":"rgba(28, 25, 21, 0.48)",line:"rgba(28, 25, 21, 0.16)",surface:"rgba(28, 25, 21, 0.05)",accent:"#a8432a","accent-soft":"rgba(168, 67, 42, 0.1)",cold:"#2f5d8a",alert:"#b5172f",good:"#3f7a4b",panel:"rgba(246, 242, 234, 0.97)",chip:"rgba(246, 242, 234, 0.85)",veil:"rgba(243, 238, 228, 0.6)",shadow:"0 30px 80px rgba(40, 30, 20, 0.14)"}},{id:"pixel",name:"Pixel",hint:"LED-Punktmatrix wie eine Pixel-Uhr \u2013 kr\xE4ftige Farben auf Schwarz",ambient:"none",shared:{wide:"0.7",...ne,display:K("doto"),sans:K("geist"),"clock-weight":"800","clock-track":"0.02em","card-radius":"18px","label-weight":"800","label-track":"0.12em","bar-h":"12px","bar-radius":"0","bar-mask":"repeating-linear-gradient(90deg, #000 0 6px, transparent 6px 9px)","curve-dash":"1 7","curve-w":"4","curve-area":"0"},dark:{...ae,bg:"#000000","bg-art":"radial-gradient(rgba(255, 255, 255, 0.055) 1.2px, transparent 1.6px)","bg-size":"9px 9px",ink:"#f4f4f4","ink-2":"rgba(244, 244, 244, 0.68)","ink-3":"rgba(244, 244, 244, 0.42)",line:"rgba(255, 255, 255, 0.1)",surface:"rgba(255, 255, 255, 0.05)",accent:"#ffc21a","accent-soft":"rgba(255, 194, 26, 0.16)",cold:"#3fb6ff",good:"#3ddc84",alert:"#ff5146",card:"#0b0b0b","card-border":"1px solid #1f1f1f","label-color":"var(--af-accent-text)",glow:"0 0 18px rgba(255, 255, 255, 0.22)",colon:"var(--af-accent)","colon-opacity":"1",panel:"rgba(12, 12, 12, 0.96)",chip:"rgba(0, 0, 0, 0.75)",veil:"rgba(0, 0, 0, 0.55)"},light:{...se,bg:"#e9e9e6","bg-art":"radial-gradient(rgba(0, 0, 0, 0.06) 1.2px, transparent 1.6px)","bg-size":"9px 9px",ink:"#111111","ink-2":"rgba(17, 17, 17, 0.66)","ink-3":"rgba(17, 17, 17, 0.44)",line:"rgba(17, 17, 17, 0.1)",surface:"rgba(255, 255, 255, 0.6)",accent:"#d9480f","accent-soft":"rgba(217, 72, 15, 0.12)",cold:"#1971c2",good:"#2b8a3e",alert:"#e03131",card:"#ffffff","card-border":"1px solid rgba(0, 0, 0, 0.08)","label-color":"var(--af-accent-text)",colon:"var(--af-accent)","colon-opacity":"1"}},{id:"arcade",name:"Arcade",hint:"Neon wie in der Spielhalle: Magenta, T\xFCrkis, Leuchtschrift, Raster am Horizont",ambient:"stars",shared:{wide:"0.7",...ne,display:K("doto"),sans:K("space-grotesk"),"clock-weight":"900","clock-track":"0.04em","card-radius":"6px","label-weight":"900","label-track":"0.18em","bar-h":"12px","bar-radius":"0","bar-mask":"repeating-linear-gradient(90deg, #000 0 6px, transparent 6px 9px)","curve-dash":"1 7","curve-w":"4","curve-area":"0"},dark:{...ae,bg:"#0a0518","bg-art":"radial-gradient(80% 45% at 50% 100%, rgba(255, 61, 242, 0.28), transparent 70%), repeating-linear-gradient(90deg, rgba(0, 229, 255, 0.07) 0 1px, transparent 1px 64px), linear-gradient(180deg, transparent 58%, rgba(255, 61, 242, 0.1))",ink:"#f6f0ff","ink-2":"rgba(246, 240, 255, 0.72)","ink-3":"rgba(246, 240, 255, 0.48)",line:"rgba(255, 61, 242, 0.25)",surface:"rgba(255, 61, 242, 0.06)",accent:"#ff3df2","accent-soft":"rgba(255, 61, 242, 0.18)",cold:"#00e5ff",good:"#39ff88",alert:"#ff5c5c",card:"rgba(20, 8, 42, 0.72)","card-border":"1px solid rgba(255, 61, 242, 0.5)","card-shadow":"0 0 26px rgba(255, 61, 242, 0.22), inset 0 0 22px rgba(0, 229, 255, 0.07)","label-color":"var(--af-cold)",glow:"0 0 6px var(--af-accent), 0 0 24px rgba(255, 61, 242, 0.55)",colon:"var(--af-cold)","colon-opacity":"1",panel:"rgba(16, 6, 34, 0.94)",chip:"rgba(16, 6, 34, 0.72)",veil:"rgba(10, 5, 24, 0.55)",mist:"rgba(255, 61, 242, 0.08)"},light:{...se,bg:"#f7f2ff","bg-art":"radial-gradient(80% 45% at 50% 100%, rgba(195, 0, 159, 0.14), transparent 70%), repeating-linear-gradient(90deg, rgba(0, 136, 168, 0.07) 0 1px, transparent 1px 64px)",ink:"#1a0b2e","ink-2":"rgba(26, 11, 46, 0.68)","ink-3":"rgba(26, 11, 46, 0.46)",line:"rgba(195, 0, 159, 0.2)",surface:"rgba(255, 255, 255, 0.6)",accent:"#c3009f","accent-soft":"rgba(195, 0, 159, 0.12)",cold:"#007794",good:"#1f9d55",alert:"#d6336c",card:"rgba(255, 255, 255, 0.8)","card-border":"1px solid rgba(195, 0, 159, 0.35)","card-shadow":"0 0 22px rgba(195, 0, 159, 0.12)","label-color":"var(--af-cold)",glow:"0 0 14px rgba(195, 0, 159, 0.3)",colon:"var(--af-cold)","colon-opacity":"1"}},{id:"cockpit",name:"Cockpit",hint:"Wie ein modernes Auto-Display: tiefes Grau, klare Karten, ein Blau",ambient:"none",tiles:!0,shared:{...ne,"bar-h":"12px","bar-radius":"0","bar-fill":"var(--af-accent)","bar-mask":"repeating-linear-gradient(90deg, #000 0 2px, transparent 2px 5px)",display:K("geist"),sans:K("geist"),"clock-weight":"250","clock-track":"-0.04em","card-radius":"22px","card-pad":"34px","label-case":"none","label-track":"0","label-weight":"500"},dark:{...ae,bg:"#0b0c0d","bg-art":"linear-gradient(180deg, var(--af-bg) 0 97.6%, transparent 97.6%), repeating-linear-gradient(90deg, color-mix(in srgb, var(--af-ink) 35%, transparent) 0 1px, transparent 1px 2.0833%)",ink:"#f2f3f5","ink-2":"rgba(242, 243, 245, 0.62)","ink-3":"rgba(242, 243, 245, 0.4)",line:"rgba(242, 243, 245, 0.08)",surface:"rgba(242, 243, 245, 0.05)",accent:"#4d7cfe","accent-soft":"rgba(77, 124, 254, 0.16)",cold:"#4d7cfe",good:"#3ecf8e",alert:"#e5484d",card:"#17191c","card-border":"0 solid transparent","card-shadow":"0 1px 0 rgba(255, 255, 255, 0.04) inset",panel:"rgba(23, 25, 28, 0.97)",chip:"rgba(23, 25, 28, 0.85)",veil:"rgba(11, 12, 13, 0.55)"},light:{...se,bg:"#f4f5f7","bg-art":"linear-gradient(180deg, var(--af-bg) 0 97.6%, transparent 97.6%), repeating-linear-gradient(90deg, color-mix(in srgb, var(--af-ink) 35%, transparent) 0 1px, transparent 1px 2.0833%)",ink:"#171a20","ink-2":"rgba(23, 26, 32, 0.62)","ink-3":"rgba(23, 26, 32, 0.42)",line:"rgba(23, 26, 32, 0.08)",surface:"rgba(23, 26, 32, 0.04)",accent:"#3e6ae1","accent-soft":"rgba(62, 106, 225, 0.12)",cold:"#3e6ae1",good:"#1f9d6b",alert:"#d93036",card:"#ffffff","card-border":"0 solid transparent","card-shadow":"0 1px 2px rgba(23, 26, 32, 0.06), 0 8px 24px rgba(23, 26, 32, 0.05)",panel:"rgba(255, 255, 255, 0.97)",chip:"rgba(255, 255, 255, 0.85)"}},{id:"axel",name:"Axel",hint:"Wie ein Sprachassistent mit Bildschirm: k\xFChles Blaugrau mit weichem Verlauf, Milchglas-Kacheln, Cyan als Akzent \u2013 dunkel in Nachtblau",ambient:"none",tiles:!0,shared:{...ne,display:_e,"clock-weight":"400","clock-track":"-0.02em","card-radius":"16px","card-pad":"22px","label-case":"none","label-track":"0","label-weight":"600","label-color":"var(--af-ink-2)"},dark:{...ae,bg:"#0e1922","bg-art":de("rgba(40, 110, 140, 0.45)","rgba(30, 70, 110, 0.4)","rgba(190, 140, 90, 0.18)"),ink:"#f2f7fa","ink-2":"rgba(242, 247, 250, 0.72)","ink-3":"rgba(242, 247, 250, 0.48)",line:"rgba(255, 255, 255, 0.1)",surface:"rgba(255, 255, 255, 0.08)",accent:"#1fc6e8","accent-soft":"rgba(31, 198, 232, 0.16)",cold:"#5fb8e6",good:"#3bc47a",alert:"#ff6a5c",card:"rgba(30, 48, 62, 0.62)","card-border":"0 solid transparent","card-filter":"blur(24px) saturate(1.3)","card-shadow":"none",panel:"rgba(24, 38, 50, 0.95)",chip:"rgba(24, 38, 50, 0.8)",veil:"rgba(14, 25, 34, 0.5)"},light:{...se,bg:"#d6e1e8","bg-art":de("rgba(255, 255, 255, 0.7)","rgba(150, 190, 210, 0.5)","rgba(235, 215, 190, 0.45)"),ink:"#14232e","ink-2":"rgba(20, 35, 46, 0.7)","ink-3":"rgba(20, 35, 46, 0.48)",line:"rgba(20, 35, 46, 0.1)",surface:"rgba(255, 255, 255, 0.6)",accent:"#0a8fb3","accent-soft":"rgba(10, 143, 179, 0.14)",cold:"#176795",good:"#1f9d55",alert:"#ba281d",card:"rgba(255, 255, 255, 0.66)","card-border":"0 solid transparent","card-filter":"blur(24px) saturate(1.3)","card-shadow":"0 2px 12px rgba(20, 50, 70, 0.08)",panel:"rgba(255, 255, 255, 0.95)",chip:"rgba(255, 255, 255, 0.78)",veil:"rgba(214, 225, 232, 0.5)"}},{id:"wohnapp",name:"Wohn-App",hint:"Wie eine Smart-Home-App: helles Grau, wei\xDFe Kacheln mit runden Ecken, kr\xE4ftige Statuspunkte \u2013 dunkel als Anthrazit",ambient:"none",tiles:!0,shared:{...ne,"bar-h":"10px","bar-radius":"5px","curve-w":"3.5",display:_e,"clock-weight":"700","clock-track":"-0.03em","card-radius":"20px","card-pad":"24px","label-case":"none","label-track":"0","label-weight":"700","label-color":"var(--af-ink)"},dark:{...ae,bg:"#141518",ink:"#f5f6f8","ink-2":"rgba(245, 246, 248, 0.7)","ink-3":"rgba(245, 246, 248, 0.45)",line:"rgba(255, 255, 255, 0.08)",surface:"#2a2c32",accent:"#3d8bff","accent-soft":"rgba(61, 139, 255, 0.16)",cold:"#4fb3ff",good:"#3ddc6a",alert:"#ff5a4f",card:"#232529","card-border":"0 solid transparent","card-filter":"none","card-shadow":"none",panel:"rgba(35, 37, 41, 0.96)",chip:"rgba(35, 37, 41, 0.92)",veil:"rgba(20, 21, 24, 0.5)"},light:{...se,bg:"#f1f2f6",ink:"#15171c","ink-2":"rgba(21, 23, 28, 0.66)","ink-3":"rgba(21, 23, 28, 0.44)",line:"rgba(21, 23, 28, 0.08)",surface:"#ffffff",accent:"#2f7cf6","accent-soft":"rgba(47, 124, 246, 0.12)",cold:"#147bb3",good:"#1fb85a",alert:"#e41f11",card:"#ffffff","card-border":"0 solid transparent","card-filter":"none","card-shadow":"0 2px 10px rgba(20, 30, 60, 0.07)",panel:"rgba(255, 255, 255, 0.97)",chip:"rgba(255, 255, 255, 0.94)",veil:"rgba(241, 242, 246, 0.5)"}},{id:"klartext",air:.75,name:"Klartext",hint:"Gro\xDFe, kr\xE4ftige Schrift mit starkem Kontrast \u2013 gut lesbar aus der Ferne",ambient:"none",shared:{...ne,face:"var(--af-ink)","face-shadow":"none","face-ink":"var(--af-bg)","face-pad":"0.06em 0.14em 0.08em","face-size":"160px",display:_e,"clock-weight":"650","clock-track":"-0.03em","card-radius":"20px","label-case":"none","label-track":"0","label-weight":"700","label-color":"var(--af-ink-2)",fs:"1.2",c2:"0.92",c3:"0.78","bar-h":"10px","curve-w":"4"},dark:{...ae,bg:"#000000",ink:"#ffffff","ink-2":"rgba(255, 255, 255, 0.9)","ink-3":"rgba(255, 255, 255, 0.74)",line:"rgba(255, 255, 255, 0.35)",surface:"rgba(255, 255, 255, 0.08)",accent:"#ffd60a","accent-soft":"rgba(255, 214, 10, 0.2)",cold:"#64d2ff",good:"#32d74b",alert:"#ff453a",card:"#111111","card-border":"2px solid rgba(255, 255, 255, 0.35)",colon:"var(--af-accent)","colon-opacity":"1"},light:{...se,bg:"#ffffff",ink:"#000000","ink-2":"rgba(0, 0, 0, 0.88)","ink-3":"rgba(0, 0, 0, 0.72)",line:"rgba(0, 0, 0, 0.35)",surface:"rgba(0, 0, 0, 0.05)",accent:"#0040dd","accent-soft":"rgba(0, 64, 221, 0.12)",cold:"#0071a4",good:"#007d2a",alert:"#c1001a",card:"#f2f2f2","card-border":"2px solid rgba(0, 0, 0, 0.3)",colon:"var(--af-accent)","colon-opacity":"1"}},{id:"fallblatt",name:"Fallblatt",hint:"Wie eine alte Bahnhofstafel: Uhr und Abfahrten auf klappernden Bl\xE4ttern",ambient:"none",tiles:!0,flap:!0,shared:{...ne,face:"linear-gradient(transparent calc(50% - 1px), rgba(0, 0, 0, 0.75) 0 calc(50% + 2px), transparent 0), var(--af-flap-bg)","face-ink":"var(--af-flap-ink)","face-shadow":"none","face-pad":"0.1em 0.14em","face-radius":"0.08em","face-size":"150px","bar-h":"14px","bar-radius":"2px","bar-fill":"var(--af-accent)","bar-mask":"repeating-linear-gradient(90deg, #000 0 11px, transparent 11px 14px)","curve-w":"3.5","curve-area":"0",display:_e,"clock-weight":"700","clock-track":"0","card-radius":"10px","card-pad":"28px","label-weight":"700","label-track":"0.2em","label-color":"var(--af-accent-text)","flap-bg":"linear-gradient(180deg, #2a2b2e 0%, #232427 50%, #1d1e21 50%, #252629 100%)","flap-ink":"#f4f1e8"},dark:{...ae,bg:"#101112",ink:"#f4f1e8","ink-2":"rgba(244, 241, 232, 0.7)","ink-3":"rgba(244, 241, 232, 0.46)",line:"rgba(244, 241, 232, 0.1)",surface:"rgba(244, 241, 232, 0.05)",accent:"#f5c400","accent-soft":"rgba(245, 196, 0, 0.16)",cold:"#7fb3e6",good:"#7ccf8a",alert:"#ff6a4d",card:"#18191b","card-border":"1px solid rgba(255, 255, 255, 0.06)",colon:"var(--af-accent)","colon-opacity":"1"},light:{...se,bg:"#e8e6e0",ink:"#18191b","ink-2":"rgba(24, 25, 27, 0.7)","ink-3":"rgba(24, 25, 27, 0.46)",line:"rgba(24, 25, 27, 0.1)",surface:"rgba(255, 255, 255, 0.6)",accent:"#b88a00","accent-soft":"rgba(184, 138, 0, 0.14)",cold:"#2f6fa8",good:"#2f8a4b",alert:"#c4432b",card:"#f7f6f2","card-border":"1px solid rgba(0, 0, 0, 0.08)",colon:"var(--af-accent)","colon-opacity":"1"}},{id:"bauhaus",name:"Bauhaus",hint:"Grundfarben, klare Formen, kr\xE4ftige Kanten",ambient:"none",tiles:!0,shared:{...ne,display:K("outfit"),sans:K("space-grotesk"),"clock-weight":"800","clock-track":"-0.03em","card-radius":"0px","label-weight":"800","label-track":"0.14em","bar-h":"14px","bar-radius":"0","bar-fill":"var(--af-accent)","curve-w":"5","curve-area":"0"},dark:{...ae,bg:"#161616","bg-art":"radial-gradient(circle at 90% 96%, #c9a227 0 11%, transparent 11.2%), radial-gradient(circle at 57% -2%, #b53a28 0 8%, transparent 8.2%), linear-gradient(90deg, transparent 74%, rgba(40, 80, 160, 0.55) 74% 76.5%, transparent 76.5%)",ink:"#f2ead8","ink-2":"rgba(242, 234, 216, 0.74)","ink-3":"rgba(242, 234, 216, 0.5)",line:"rgba(242, 234, 216, 0.2)",surface:"rgba(242, 234, 216, 0.06)",accent:"#e04a35","accent-soft":"rgba(224, 74, 53, 0.16)",cold:"#5b88d9",good:"#e9b931",card:"#202020","card-border":"3px solid #f2ead8","card-shadow":"7px 7px 0 #e04a35",colon:"var(--af-accent)","colon-opacity":"1"},light:{...se,bg:"#efe7d6","bg-art":"radial-gradient(circle at 90% 96%, #f0b323 0 11%, transparent 11.2%), radial-gradient(circle at 57% -2%, #d33f2b 0 8%, transparent 8.2%), linear-gradient(90deg, transparent 74%, #1d4e9e 74% 76.5%, transparent 76.5%)",ink:"#111111","ink-2":"rgba(17, 17, 17, 0.72)","ink-3":"rgba(17, 17, 17, 0.5)",line:"rgba(17, 17, 17, 0.25)",surface:"rgba(255, 255, 255, 0.6)",accent:"#d33f2b","accent-soft":"rgba(211, 63, 43, 0.12)",cold:"#1d4e9e",good:"#c48a00",card:"#ffffff","card-border":"3px solid #111111","card-shadow":"7px 7px 0 #111111",colon:"var(--af-accent)","colon-opacity":"1"}},{id:"softui",name:"Soft-UI",hint:"Weiche, herausgepr\xE4gte Fl\xE4chen aus einem Guss \u2013 ruhig und plastisch",ambient:"none",tiles:!0,shared:{...ne,"bar-h":"12px","bar-radius":"6px","curve-w":"4",display:K("nunito"),sans:K("nunito"),"clock-weight":"300","clock-track":"-0.03em","card-radius":"30px","label-case":"none","label-track":"0","label-weight":"700"},dark:{...ae,"well-dark":"#1e2025","well-light":"#383c45",bg:"#2b2e35",ink:"#e3e6ec","ink-2":"rgba(227, 230, 236, 0.7)","ink-3":"rgba(227, 230, 236, 0.46)",line:"rgba(255, 255, 255, 0.07)",surface:"rgba(255, 255, 255, 0.04)",accent:"#8f9bff","accent-soft":"rgba(143, 155, 255, 0.16)",good:"#8fd6b8",card:"#2b2e35","card-border":"0 solid transparent","card-shadow":"9px 9px 18px #1e2025, -9px -9px 18px #383c45"},light:{...se,"well-dark":"#c3c8d1","well-light":"#ffffff",bg:"#e6e9ef",ink:"#3b4252","ink-2":"rgba(59, 66, 82, 0.72)","ink-3":"rgba(59, 66, 82, 0.48)",line:"rgba(59, 66, 82, 0.08)",surface:"rgba(255, 255, 255, 0.4)",accent:"#5b6cff","accent-soft":"rgba(91, 108, 255, 0.12)",good:"#2f9a78",card:"#e6e9ef","card-border":"0 solid transparent","card-shadow":"10px 10px 22px #c3c8d1, -10px -10px 22px #ffffff"}},{id:"boho",name:"Boho",hint:"Terrakotta, Sand und Salbei, weiche B\xF6gen und eine elegante Serifenschrift",ambient:"none",tiles:!0,shared:{...ne,"bar-h":"12px","bar-radius":"6px","curve-w":"4.5",display:K("playfair"),sans:K("jakarta"),"clock-weight":"500","clock-track":"-0.01em","card-radius":"28px","label-case":"none","label-track":"0.02em","label-weight":"600","label-color":"var(--af-accent-text)"},dark:{...ae,bg:"#2a201b","bg-art":"radial-gradient(circle at 90% 104%, transparent 0 11%, color-mix(in srgb, var(--af-accent) 60%, transparent) 11% 13%, transparent 13% 15.5%, color-mix(in srgb, var(--af-accent) 38%, transparent) 15.5% 17.5%, transparent 17.5% 20%, color-mix(in srgb, var(--af-accent) 20%, transparent) 20% 22%, transparent 22%), radial-gradient(60% 80% at 100% 100%, rgba(224, 154, 116, 0.18) 0 40%, transparent 40.5%), radial-gradient(40% 55% at 100% 100%, rgba(214, 170, 90, 0.16) 0 60%, transparent 60.5%), radial-gradient(30% 30% at 6% 10%, rgba(140, 160, 100, 0.14) 0 50%, transparent 51%)",ink:"#f3e6d6","ink-2":"rgba(243, 230, 214, 0.72)","ink-3":"rgba(243, 230, 214, 0.48)",line:"rgba(243, 230, 214, 0.12)",surface:"rgba(243, 230, 214, 0.05)",accent:"#e09a74","accent-soft":"rgba(224, 154, 116, 0.16)",cold:"#9fbcbc",good:"#a9b77a",alert:"#e07a5f",card:"#36291f","card-border":"0 solid transparent","card-shadow":"0 10px 26px rgba(0, 0, 0, 0.25)"},light:{...se,bg:"#f3e7d7","bg-art":"radial-gradient(circle at 90% 104%, transparent 0 11%, color-mix(in srgb, var(--af-accent) 60%, transparent) 11% 13%, transparent 13% 15.5%, color-mix(in srgb, var(--af-accent) 38%, transparent) 15.5% 17.5%, transparent 17.5% 20%, color-mix(in srgb, var(--af-accent) 20%, transparent) 20% 22%, transparent 22%), radial-gradient(60% 80% at 100% 100%, rgba(192, 108, 70, 0.22) 0 40%, transparent 40.5%), radial-gradient(40% 55% at 100% 100%, rgba(224, 169, 86, 0.25) 0 60%, transparent 60.5%), radial-gradient(30% 30% at 6% 10%, rgba(138, 154, 91, 0.2) 0 50%, transparent 51%)",ink:"#3d2b22","ink-2":"rgba(61, 43, 34, 0.72)","ink-3":"rgba(61, 43, 34, 0.48)",line:"rgba(61, 43, 34, 0.1)",surface:"rgba(255, 255, 255, 0.45)",accent:"#b8603c","accent-soft":"rgba(184, 96, 60, 0.12)",cold:"#537576",good:"#6f7f45",alert:"#c0392b",card:"#fbf4ea","card-border":"0 solid transparent","card-shadow":"0 10px 26px rgba(120, 70, 40, 0.08)"}},{id:"landhaus",name:"Landhaus",hint:"Leinen, Salbeigr\xFCn und Creme, klassische Serifen \u2013 gem\xFCtlich wie ein Bauernhaus",ambient:"none",tiles:!0,shared:{...ne,"bar-h":"6px","bar-mask":"repeating-linear-gradient(90deg, #000 0 12px, transparent 12px 17px)","curve-w":"3","curve-dash":"9 6","curve-area":"0",plate:"var(--af-card)","plate-border":"2px solid color-mix(in srgb, var(--af-accent) 55%, transparent)","plate-shadow":"inset 0 0 0 8px var(--af-bg), inset 0 0 0 9px color-mix(in srgb, var(--af-accent) 55%, transparent)","plate-top":"60px","plate-pad":"44px 88px 52px","plate-pad-tall":"44px 32px 52px",display:K("newsreader"),sans:K("manrope"),"clock-weight":"400","clock-track":"-0.01em","card-radius":"12px","label-weight":"700","label-track":"0.16em","label-color":"var(--af-accent-text)","bg-size":"56px 56px, 56px 56px, 3px 3px, 3px 3px"},dark:{...ae,bg:"#1d211b","bg-art":"linear-gradient(90deg, color-mix(in srgb, var(--af-accent) 4%, transparent) 50%, transparent 50%), linear-gradient(color-mix(in srgb, var(--af-accent) 4%, transparent) 50%, transparent 50%), linear-gradient(rgba(255, 255, 255, 0.025) 1px, transparent 1px), linear-gradient(90deg, rgba(255, 255, 255, 0.025) 1px, transparent 1px)",ink:"#ece6d6","ink-2":"rgba(236, 230, 214, 0.72)","ink-3":"rgba(236, 230, 214, 0.48)",line:"rgba(236, 230, 214, 0.12)",surface:"rgba(236, 230, 214, 0.05)",accent:"#a8bd8c","accent-soft":"rgba(168, 189, 140, 0.16)",cold:"#9ab5c4",alert:"#d98a6a",good:"#7fcf74",card:"#262b23","card-border":"1px solid rgba(236, 230, 214, 0.1)"},light:{...se,bg:"#f4efe4","bg-art":"linear-gradient(90deg, color-mix(in srgb, var(--af-accent) 4%, transparent) 50%, transparent 50%), linear-gradient(color-mix(in srgb, var(--af-accent) 4%, transparent) 50%, transparent 50%), linear-gradient(rgba(120, 100, 70, 0.045) 1px, transparent 1px), linear-gradient(90deg, rgba(120, 100, 70, 0.045) 1px, transparent 1px)",ink:"#3a3426","ink-2":"rgba(58, 52, 38, 0.72)","ink-3":"rgba(58, 52, 38, 0.48)",line:"rgba(58, 52, 38, 0.12)",surface:"rgba(255, 255, 255, 0.55)",accent:"#6f8a5b","accent-soft":"rgba(111, 138, 91, 0.13)",cold:"#577489",alert:"#b0573a",good:"#3d8f38",card:"#fbf8f1","card-border":"1px solid #e3d9c4"}},{id:"galerie",air:1.35,name:"Galerie",hint:"Wie ein Ausstellungsraum: Spots von der Decke, Fotos im Passepartout, still und ohne Zoom \u2013 kleine Schilder statt Kacheln",ambient:"none",shared:{...ne,"text-adjust":"0.58","bar-h":"3px","bar-radius":"0","bar-fill":"var(--af-ink-2)","curve-w":"1.5","curve-area":"0",display:K("instrument"),sans:K("geist"),"clock-weight":"400","clock-track":"-0.01em","label-track":"0.24em","label-weight":"500",...ka,"photo-inset":"34px 40px","photo-motion":"none"},dark:{...ae,bg:"#1b1b1a","bg-art":"radial-gradient(26% 62% at 24% -12%, rgba(255, 236, 205, 0.17), transparent 72%), radial-gradient(26% 62% at 76% -12%, rgba(255, 236, 205, 0.17), transparent 72%), linear-gradient(180deg, transparent 96%, rgba(0, 0, 0, 0.42) 96%)",ink:"#f1eee8","ink-2":"rgba(241, 238, 232, 0.7)","ink-3":"rgba(241, 238, 232, 0.46)",line:"rgba(241, 238, 232, 0.14)",accent:"#c8b89a","accent-soft":"rgba(200, 184, 154, 0.14)",good:"#8cc79a","card-rule":"1px solid rgba(241, 238, 232, 0.22)","photo-frame":"0 0 0 22px #f4f1ea, 0 0 0 23px rgba(0, 0, 0, 0.6), 0 30px 70px rgba(0, 0, 0, 0.55)"},light:{...se,bg:"#eceae5","bg-art":"radial-gradient(26% 62% at 24% -12%, rgba(255, 255, 255, 0.95), transparent 72%), radial-gradient(26% 62% at 76% -12%, rgba(255, 255, 255, 0.95), transparent 72%), linear-gradient(180deg, transparent 96%, rgba(40, 35, 25, 0.08) 96%)",ink:"#1c1c1b","ink-2":"rgba(28, 28, 27, 0.66)","ink-3":"rgba(28, 28, 27, 0.44)",line:"rgba(28, 28, 27, 0.12)",accent:"#7d6a4f","accent-soft":"rgba(125, 106, 79, 0.12)",good:"#56794e","card-rule":"1px solid rgba(28, 28, 27, 0.2)","photo-frame":"0 0 0 22px #ffffff, 0 0 0 23px rgba(40, 35, 25, 0.35), 0 26px 60px rgba(40, 35, 25, 0.22)"}},{id:"papier",name:"Papier",hint:"Schwarz auf Papier: Papierton mit feiner Struktur, schwarze Linien, Serifenschrift \u2013 wie gedruckt",ambient:"none",tiles:!0,shared:{...ne,display:K("newsreader"),sans:K("inter"),"clock-weight":"400","clock-track":"-0.02em","card-radius":"0px","label-weight":"700","label-track":"0.14em","photo-motion":"none","bar-h":"3px","bar-radius":"0","bar-fill":"var(--af-ink)","curve-w":"1.5","curve-area":"0"},dark:{...ae,bg:"#12100d","bg-art":"url('data:image/svg+xml,%3Csvg xmlns=%22http://www.w3.org/2000/svg%22 width=%22220%22 height=%22220%22%3E%3Cfilter id=%22p%22%3E%3CfeTurbulence type=%22fractalNoise%22 baseFrequency=%220.8%22 numOctaves=%223%22 stitchTiles=%22stitch%22/%3E%3CfeColorMatrix values=%220 0 0 0 1 0 0 0 0 1 0 0 0 0 1 0.07 0 0 0 0%22/%3E%3C/filter%3E%3Crect width=%22100%25%22 height=%22100%25%22 filter=%22url(%23p)%22/%3E%3C/svg%3E')",ink:"#efe8d8","ink-2":"rgba(239, 232, 216, 0.82)","ink-3":"rgba(239, 232, 216, 0.62)",line:"rgba(239, 232, 216, 0.4)",surface:"transparent",accent:"#efe8d8","accent-soft":"rgba(255, 255, 255, 0.12)",cold:"#efe8d8",alert:"#efe8d8",good:"#efe8d8",card:"transparent","card-tint":"transparent","card-border":"1.5px solid #efe8d8","card-shadow":"none","card-filter":"none","colon-opacity":"1"},light:{...se,bg:"#f4eee1","bg-art":"url('data:image/svg+xml,%3Csvg xmlns=%22http://www.w3.org/2000/svg%22 width=%22220%22 height=%22220%22%3E%3Cfilter id=%22p%22%3E%3CfeTurbulence type=%22fractalNoise%22 baseFrequency=%220.8%22 numOctaves=%223%22 stitchTiles=%22stitch%22/%3E%3CfeColorMatrix values=%220 0 0 0 0.35 0 0 0 0 0.29 0 0 0 0 0.2 0.16 0 0 0 0%22/%3E%3C/filter%3E%3Crect width=%22100%25%22 height=%22100%25%22 filter=%22url(%23p)%22/%3E%3C/svg%3E')",ink:"#231c13","ink-2":"rgba(35, 28, 19, 0.78)","ink-3":"rgba(35, 28, 19, 0.58)",line:"rgba(35, 28, 19, 0.36)",surface:"transparent",accent:"#231c13","accent-soft":"rgba(0, 0, 0, 0.08)",cold:"#231c13",alert:"#231c13",good:"#231c13",card:"transparent","card-tint":"transparent","card-border":"1.5px solid #231c13","card-shadow":"none","card-filter":"none","colon-opacity":"1"}},{id:"analog",name:"Analog",hint:"Wie gedruckt: feines Papierkorn, Serifen-Ziffern, Zinnober als Druckfarbe, feine Linien statt Schatten",ambient:"none",tiles:!0,shared:{...ne,display:so,"clock-weight":"400","clock-track":"-0.03em","card-radius":"4px","card-pad":"26px","label-weight":"600","label-track":"0.18em","label-color":"var(--af-accent-text)","bar-h":"3px","bar-radius":"0","bar-fill":"var(--af-accent)","curve-w":"1.5","curve-area":"0"},dark:{...ae,bg:"#1b1c1e","bg-art":"url('data:image/svg+xml,%3Csvg xmlns=%22http://www.w3.org/2000/svg%22 width=%22220%22 height=%22220%22%3E%3Cfilter id=%22p%22%3E%3CfeTurbulence type=%22fractalNoise%22 baseFrequency=%220.85%22 numOctaves=%223%22 stitchTiles=%22stitch%22/%3E%3CfeColorMatrix values=%220 0 0 0 1 0 0 0 0 0.95 0 0 0 0 0.88 0.045 0 0 0 0%22/%3E%3C/filter%3E%3Crect width=%22100%25%22 height=%22100%25%22 filter=%22url(%23p)%22/%3E%3C/svg%3E')",ink:"#ece5d8","ink-2":"rgba(236, 229, 216, 0.72)","ink-3":"rgba(236, 229, 216, 0.5)",line:"rgba(236, 229, 216, 0.16)",surface:"rgba(236, 229, 216, 0.03)",accent:"#ec6a4c","accent-soft":"rgba(236, 106, 76, 0.14)",cold:"#8fb0c8",good:"#9bbf8a",alert:"#ec6a4c",card:"rgba(236, 229, 216, 0.025)","card-tint":"transparent","card-border":"1px solid rgba(236, 229, 216, 0.2)","card-shadow":"none","card-filter":"none","flap-bg":"linear-gradient(180deg, #2c2d30 0%, #27282b 50%, #212225 50%, #292a2d 100%)","flap-ink":"#ece5d8",panel:"rgba(30, 31, 33, 0.97)",chip:"rgba(27, 28, 30, 0.8)",veil:"rgba(27, 28, 30, 0.55)",colon:"var(--af-accent)","colon-opacity":"1"},light:{...se,bg:"#f3eee3","bg-art":"url('data:image/svg+xml,%3Csvg xmlns=%22http://www.w3.org/2000/svg%22 width=%22220%22 height=%22220%22%3E%3Cfilter id=%22p%22%3E%3CfeTurbulence type=%22fractalNoise%22 baseFrequency=%220.85%22 numOctaves=%223%22 stitchTiles=%22stitch%22/%3E%3CfeColorMatrix values=%220 0 0 0 0.35 0 0 0 0 0.29 0 0 0 0 0.2 0.1 0 0 0 0%22/%3E%3C/filter%3E%3Crect width=%22100%25%22 height=%22100%25%22 filter=%22url(%23p)%22/%3E%3C/svg%3E')",ink:"#221d17","ink-2":"rgba(34, 29, 23, 0.72)","ink-3":"rgba(34, 29, 23, 0.52)",line:"rgba(34, 29, 23, 0.16)",surface:"rgba(255, 252, 244, 0.4)",accent:"#b8361a","accent-soft":"rgba(184, 54, 26, 0.1)",cold:"#35607f",good:"#4a7a45",alert:"#b8361a",card:"rgba(255, 252, 244, 0.35)","card-tint":"transparent","card-border":"1px solid rgba(34, 29, 23, 0.22)","card-shadow":"none","card-filter":"none","flap-bg":"linear-gradient(180deg, #fbf8f1 0%, #f4efe4 50%, #ebe5d8 50%, #f2ede2 100%)","flap-ink":"#221d17",panel:"rgba(247, 243, 234, 0.97)",chip:"rgba(243, 238, 227, 0.85)",shadow:"0 20px 50px rgba(60, 45, 20, 0.12)",veil:"rgba(243, 238, 227, 0.55)",colon:"var(--af-accent)","colon-opacity":"1"}},{id:"eink",name:"E-Ink",hint:"F\xFCr E-Ink-Displays: ohne Bewegung und \xDCberg\xE4nge, kr\xE4ftige Schrift, Schwarz-Wei\xDF mit wenigen Graustufen, Fotos in Graustufen",ambient:"none",tiles:!0,still:!0,shared:{...ne,display:K("inter"),sans:K("inter"),"clock-weight":"600","clock-track":"-0.03em","card-radius":"6px","label-weight":"700","label-track":"0.12em","photo-motion":"none","photo-filter":"grayscale(1) contrast(1.3)",sun:"var(--af-ink)","bin-filter":"grayscale(1)",still:"1","bar-h":"8px","bar-radius":"0","bar-fill":"var(--af-ink)","curve-w":"3.5","curve-area":"0"},light:{...se,bg:"#ffffff","bg-art":"none",ink:"#000000","ink-2":"#333333","ink-3":"#666666",line:"#999999",surface:"#ffffff",accent:"#000000","accent-soft":"#e6e6e6",cold:"#000000",alert:"#000000",good:"#000000",card:"#ffffff","card-tint":"transparent","card-border":"2px solid #000000","card-shadow":"none","card-filter":"none",panel:"#ffffff",chip:"#ffffff",shadow:"none",veil:"rgba(255, 255, 255, 0.85)",mist:"transparent","colon-opacity":"1"},dark:{...ae,bg:"#000000","bg-art":"none",ink:"#ffffff","ink-2":"#cccccc","ink-3":"#999999",line:"#666666",surface:"#000000",accent:"#ffffff","accent-soft":"#333333",cold:"#ffffff",alert:"#ffffff",good:"#ffffff",card:"#000000","card-tint":"transparent","card-border":"2px solid #ffffff","card-shadow":"none","card-filter":"none",panel:"#000000",chip:"#000000",shadow:"none",veil:"rgba(0, 0, 0, 0.85)",mist:"transparent","colon-opacity":"1"}},{id:"artdeco",name:"Art d\xE9co",hint:"Gold auf Schwarz, Strahlen und doppelte Rahmen \u2013 Glanz der Zwanziger",ambient:"none",tiles:!0,shared:{...ne,"text-adjust":"0.52","bar-h":"10px","bar-radius":"0","bar-fill":"repeating-linear-gradient(90deg, var(--af-accent) 0 2px, transparent 2px 5px)","curve-w":"2","axis-rule":"linear-gradient(90deg, var(--af-accent) 0 calc(50% - 22px), transparent 0 calc(50% + 22px), var(--af-accent) 0) 50% 50% / 100% 2px no-repeat","axis-gem":"var(--af-accent)","axis-pic":"none","axis-crown":"14cqh","card-clip":"polygon(14px 0, calc(100% - 14px) 0, 100% 14px, 100% calc(100% - 14px), calc(100% - 14px) 100%, 14px 100%, 0 calc(100% - 14px), 0 14px)",display:K("cormorant"),sans:K("outfit"),"clock-weight":"500","clock-track":"0.03em","card-radius":"0px","label-weight":"500","label-track":"0.32em","label-color":"var(--af-accent-text)"},dark:{...ae,bg:"#0d0c0a","bg-art":"radial-gradient(circle at 50% 0%, transparent 0 12.4%, var(--af-accent) 12.5% 12.65%, transparent 12.75% 13.2%, var(--af-bg) 13.3%), repeating-conic-gradient(from 90deg at 50% 0%, color-mix(in srgb, var(--af-accent) 45%, transparent) 0 0.6deg, transparent 0.6deg 6deg)",ink:"#efe6d2","ink-2":"rgba(239, 230, 210, 0.72)","ink-3":"rgba(239, 230, 210, 0.48)",line:"rgba(201, 164, 92, 0.22)",surface:"rgba(201, 164, 92, 0.04)",accent:"#c9a45c","accent-soft":"rgba(201, 164, 92, 0.14)",good:"#b8c98f",card:"rgba(13, 12, 10, 0.72)","card-border":"1px solid rgba(201, 164, 92, 0.6)","card-shadow":"inset 0 0 0 5px #0d0c0a, inset 0 0 0 6px rgba(201, 164, 92, 0.35)",glow:"0 0 22px rgba(201, 164, 92, 0.25)",colon:"var(--af-accent)","colon-opacity":"1"},light:{...se,bg:"#f1eadb","bg-art":"radial-gradient(circle at 50% 0%, transparent 0 12.4%, var(--af-accent) 12.5% 12.65%, transparent 12.75% 13.2%, var(--af-bg) 13.3%), repeating-conic-gradient(from 90deg at 50% 0%, color-mix(in srgb, var(--af-accent) 45%, transparent) 0 0.6deg, transparent 0.6deg 6deg)",ink:"#1a1712","ink-2":"rgba(26, 23, 18, 0.72)","ink-3":"rgba(26, 23, 18, 0.5)",line:"rgba(156, 122, 52, 0.3)",surface:"rgba(255, 255, 255, 0.4)",accent:"#9c7a34","accent-soft":"rgba(156, 122, 52, 0.12)",good:"#5f7a3a",card:"rgba(250, 246, 236, 0.8)","card-border":"1px solid rgba(156, 122, 52, 0.7)","card-shadow":"inset 0 0 0 5px #f1eadb, inset 0 0 0 6px rgba(156, 122, 52, 0.4)",colon:"var(--af-accent)","colon-opacity":"1"}},{id:"terminal",name:"Terminal",hint:"Gr\xFCne Monitorschrift mit feinen Zeilen \u2013 wie ein Rechner aus den Achtzigern",ambient:"none",tiles:!0,shared:{...ne,display:eo,sans:eo,"time-col":"calc(104px * var(--af-fs, 1))",wide:"0.72","clock-weight":"500","clock-track":"0","card-radius":"0px","label-weight":"500","label-track":"0.12em","bar-h":"12px","bar-radius":"0","bar-mask":"repeating-linear-gradient(90deg, #000 0 6px, transparent 6px 9px)","curve-dash":"1 7","curve-w":"4","curve-area":"0"},dark:{...ae,bg:"#030805","bg-art":"repeating-linear-gradient(0deg, rgba(80, 255, 140, 0.035) 0 1px, transparent 1px 3px), radial-gradient(120% 90% at 50% 50%, transparent 58%, rgba(0, 0, 0, 0.65))",ink:"#7dff9b","ink-2":"rgba(125, 255, 155, 0.72)","ink-3":"rgba(125, 255, 155, 0.48)",line:"rgba(125, 255, 155, 0.2)",surface:"rgba(125, 255, 155, 0.04)",accent:"#c6ff7d","accent-soft":"rgba(198, 255, 125, 0.12)",cold:"#7de0ff",alert:"#ffb35c",good:"#7dff9b",card:"rgba(3, 8, 5, 0.6)","card-border":"1px solid rgba(125, 255, 155, 0.35)","card-shadow":"0 0 24px rgba(125, 255, 155, 0.06)",glow:"0 0 10px rgba(125, 255, 155, 0.45)","colon-opacity":"1"},light:{...se,bg:"#eeeee4","bg-art":"repeating-linear-gradient(0deg, rgba(30, 80, 40, 0.04) 0 1px, transparent 1px 3px)",ink:"#173a22","ink-2":"rgba(23, 58, 34, 0.74)","ink-3":"rgba(23, 58, 34, 0.52)",line:"rgba(23, 58, 34, 0.22)",surface:"rgba(23, 58, 34, 0.04)",accent:"#2f7d3c","accent-soft":"rgba(47, 125, 60, 0.12)",good:"#14907f",card:"rgba(255, 255, 255, 0.45)","card-border":"1px solid rgba(23, 58, 34, 0.35)","card-shadow":"none","colon-opacity":"1"}},{id:"verspielt",name:"Verspielt",hint:"Runde Formen, fr\xF6hliche Farben, dicke Schrift \u2013 f\xFCrs Kinderzimmer und die Familienk\xFCche",ambient:"none",tiles:!0,shared:{...ne,display:K("nunito"),sans:K("nunito"),"clock-weight":"800","clock-track":"-0.02em","card-radius":"34px","label-case":"none","label-track":"0","label-weight":"800","label-color":"var(--af-accent-text)","bar-h":"14px","bar-radius":"7px","curve-w":"5"},dark:{...ae,bg:"#1d1a33","bg-art":de("rgba(255, 111, 145, 0.32)","rgba(80, 200, 190, 0.26)","rgba(255, 179, 71, 0.24)"),ink:"#f6f1ff","ink-2":"rgba(246, 241, 255, 0.74)","ink-3":"rgba(246, 241, 255, 0.5)",line:"rgba(246, 241, 255, 0.12)",surface:"rgba(255, 255, 255, 0.06)",accent:"#ffb347","accent-soft":"rgba(255, 179, 71, 0.16)",cold:"#6fc8ff",good:"#6ee7a8",alert:"#ff7a8a",card:"rgba(255, 255, 255, 0.08)","card-border":"0 solid transparent","card-shadow":"0 10px 0 rgba(0, 0, 0, 0.22)",colon:"var(--af-accent)","colon-opacity":"1"},light:{...se,"pill-ink":"#ffffff",bg:"#fff7ef","bg-art":de("rgba(255, 170, 150, 0.45)","rgba(140, 220, 200, 0.45)","rgba(190, 170, 255, 0.4)"),ink:"#3a2f4a","ink-2":"rgba(58, 47, 74, 0.74)","ink-3":"rgba(58, 47, 74, 0.5)",line:"rgba(58, 47, 74, 0.1)",surface:"rgba(255, 255, 255, 0.7)",accent:"#ff6f61","accent-soft":"rgba(255, 111, 97, 0.14)",cold:"#207ab7",good:"#3fbf7f",alert:"#e1292f",card:"#ffffff","card-border":"0 solid transparent","card-shadow":"0 10px 0 rgba(58, 47, 74, 0.08)",colon:"var(--af-accent)","colon-opacity":"1"}},{id:"leitsystem",air:.75,name:"Leitsystem",hint:"Wie Wegweiser am Flughafen: Gelb auf Anthrazit, gro\xDFe klare Schrift \u2013 auch aus der Ferne lesbar",ambient:"none",tiles:!0,shared:{...ne,face:"#ffc400","face-shadow":"none","face-ink":"#141414","face-pad":"0.08em 0.16em","face-size":"160px",display:K("inter"),sans:K("inter"),"clock-weight":"700","clock-track":"-0.02em","card-radius":"6px","label-weight":"800","label-track":"0.08em","bar-h":"10px","bar-radius":"0","bar-fill":"var(--af-accent)","curve-w":"4"},dark:{...ae,bg:"#1b1e21","bg-art":"linear-gradient(180deg, #ffc400 0 10px, transparent 10px)",ink:"#ffffff","ink-2":"rgba(255, 255, 255, 0.8)","ink-3":"rgba(255, 255, 255, 0.56)",line:"rgba(255, 255, 255, 0.16)",surface:"rgba(255, 255, 255, 0.06)",accent:"#ffc400","accent-soft":"rgba(255, 196, 0, 0.16)",cold:"#5fb4ff",good:"#4cd28a",alert:"#ff6b4a",card:"#25292d","card-border":"0 solid transparent","card-shadow":"none","label-color":"#ffc400",colon:"var(--af-accent)","colon-opacity":"1"},light:{...se,bg:"#ececea","bg-art":"linear-gradient(180deg, #ffc400 0 10px, transparent 10px)",ink:"#141414","ink-2":"rgba(20, 20, 20, 0.76)","ink-3":"rgba(20, 20, 20, 0.54)",line:"rgba(20, 20, 20, 0.14)",surface:"rgba(255, 255, 255, 0.7)",accent:"#b88600","accent-soft":"rgba(255, 196, 0, 0.25)","card-rule":"8px solid #ffc400",cold:"#1f6fc4",good:"#1f8a4c",alert:"#d23f1f",card:"#ffffff","card-border":"0 solid transparent","card-shadow":"none","label-color":"#141414",colon:"var(--af-accent)","colon-opacity":"1"}},{id:"swiss",name:"Swiss Grid",hint:"Schweizer Typografie: strenges Raster, riesige Zahlen, Schwarz-Wei\xDF mit Signalrot",ambient:"none",shared:{...ne,...ka,display:K("inter"),sans:K("inter"),"clock-weight":"800","clock-track":"-0.05em","label-case":"none","label-weight":"700","label-track":"0","label-color":"var(--af-accent-text)","card-rule":"4px solid currentColor","bg-size":"calc(100% / 12) 100%","bar-h":"2px","bar-radius":"0","bar-fill":"var(--af-ink)","curve-w":"1.5","curve-area":"0"},dark:{...ae,bg:"#0f0f0f","bg-art":"linear-gradient(90deg, rgba(255, 255, 255, 0.05) 1px, transparent 1px)",ink:"#f4f3ef","ink-2":"rgba(244, 243, 239, 0.74)","ink-3":"rgba(244, 243, 239, 0.5)",line:"rgba(244, 243, 239, 0.18)",surface:"transparent",accent:"#ff3321","accent-soft":"rgba(255, 51, 33, 0.16)",cold:"#f4f3ef",good:"#f4f3ef",alert:"#ff3321","colon-opacity":"1"},light:{...se,bg:"#f4f3ef","bg-art":"linear-gradient(90deg, rgba(0, 0, 0, 0.06) 1px, transparent 1px)",ink:"#111111","ink-2":"rgba(17, 17, 17, 0.74)","ink-3":"rgba(17, 17, 17, 0.5)",line:"rgba(17, 17, 17, 0.16)",surface:"transparent",accent:"#e30613","accent-soft":"rgba(227, 6, 19, 0.1)",cold:"#111111",good:"#111111",alert:"#dc0612","colon-opacity":"1"}},{id:"rams",name:"Rams",hint:"Wie Ger\xE4te von Dieter Rams: warmes Grau, ein orangener Akzent, Lautsprecher-Raster \u2013 ruhig und funktional",ambient:"none",tiles:!0,shared:{...ne,"bar-h":"10px","bar-radius":"5px","bar-fill":"var(--af-ink)","card-art":"radial-gradient(circle at 13px 13px, color-mix(in srgb, var(--af-ink) 38%, transparent) 0 2.5px, transparent 3.2px), radial-gradient(circle at calc(100% - 13px) 13px, color-mix(in srgb, var(--af-ink) 38%, transparent) 0 2.5px, transparent 3.2px), radial-gradient(circle at 13px calc(100% - 13px), color-mix(in srgb, var(--af-ink) 38%, transparent) 0 2.5px, transparent 3.2px), radial-gradient(circle at calc(100% - 13px) calc(100% - 13px), color-mix(in srgb, var(--af-ink) 38%, transparent) 0 2.5px, transparent 3.2px)",display:K("manrope"),sans:K("manrope"),"clock-weight":"300","clock-track":"-0.03em","card-radius":"16px","label-weight":"600","label-track":"0.12em","bg-size":"14px 14px"},dark:{...ae,bg:"#1e1e1c","bg-art":"radial-gradient(circle, rgba(255, 255, 255, 0.06) 1.3px, transparent 1.7px)",ink:"#eae8e2","ink-2":"rgba(234, 232, 226, 0.7)","ink-3":"rgba(234, 232, 226, 0.46)",line:"rgba(234, 232, 226, 0.12)",surface:"rgba(234, 232, 226, 0.05)",accent:"#ff6a13","accent-soft":"rgba(255, 106, 19, 0.16)",cold:"#8fb3c9",good:"#9cbf7a",alert:"#ff6a13",card:"#2a2a27","card-border":"1px solid rgba(234, 232, 226, 0.08)","card-shadow":"0 2px 0 rgba(0, 0, 0, 0.35)",colon:"var(--af-accent)","colon-opacity":"1"},light:{...se,bg:"#d9d7d0","bg-art":"radial-gradient(circle, rgba(0, 0, 0, 0.08) 1.3px, transparent 1.7px)",ink:"#2b2a27","ink-2":"rgba(43, 42, 39, 0.7)","ink-3":"rgba(43, 42, 39, 0.48)",line:"rgba(43, 42, 39, 0.12)",surface:"rgba(255, 255, 255, 0.4)",accent:"#e85a0c","accent-soft":"rgba(232, 90, 12, 0.13)",cold:"#456d84",good:"#5c8a3f",alert:"#b34509",card:"#eceae4","card-border":"1px solid rgba(255, 255, 255, 0.7)","card-shadow":"0 2px 0 rgba(43, 42, 39, 0.12)",colon:"var(--af-accent)","colon-opacity":"1"}},{id:"lobby",air:1.5,name:"Lobby",hint:"Wie die Rezeption eines guten Hotels: Flaschengr\xFCn, doppelter Messingrahmen, viel Luft, feine Serifen \u2013 nur das N\xF6tigste",ambient:"none",shared:{...ne,"text-adjust":"0.58","bar-h":"3px","bar-fill":"var(--af-accent)","curve-w":"1.5","axis-rule":"linear-gradient(90deg, transparent, var(--af-accent) 20% 80%, transparent) 50% 0 / 100% 1px no-repeat, linear-gradient(90deg, transparent, var(--af-accent) 20% 80%, transparent) 50% 100% / 70% 1px no-repeat",...ka,display:K("instrument"),sans:K("jakarta"),"clock-weight":"400","clock-track":"0","label-weight":"500","label-track":"0.32em","label-color":"var(--af-accent-text)"},dark:{...ae,bg:"#0c1611","bg-art":"linear-gradient(180deg, transparent 2%, color-mix(in srgb, var(--af-accent) 70%, transparent) 2% 2.2%, transparent 2.2% 2.9%, color-mix(in srgb, var(--af-accent) 40%, transparent) 2.9% 3.05%, transparent 3.05% 96.95%, color-mix(in srgb, var(--af-accent) 40%, transparent) 96.95% 97.1%, transparent 97.1% 97.8%, color-mix(in srgb, var(--af-accent) 70%, transparent) 97.8% 98%, transparent 98%), linear-gradient(90deg, transparent 16px, color-mix(in srgb, var(--af-accent) 70%, transparent) 16px 17px, transparent 17px 23px, color-mix(in srgb, var(--af-accent) 40%, transparent) 23px 24px, transparent 24px calc(100% - 24px), color-mix(in srgb, var(--af-accent) 40%, transparent) calc(100% - 24px) calc(100% - 23px), transparent calc(100% - 23px) calc(100% - 17px), color-mix(in srgb, var(--af-accent) 70%, transparent) calc(100% - 17px) calc(100% - 16px), transparent calc(100% - 16px)), radial-gradient(120% 90% at 50% 0%, rgba(195, 164, 107, 0.1), transparent 70%), linear-gradient(180deg, #0f1c15, #0a120e)",ink:"#efe6d6","ink-2":"rgba(239, 230, 214, 0.68)","ink-3":"rgba(239, 230, 214, 0.44)",line:"rgba(195, 164, 107, 0.22)",surface:"transparent",accent:"#c3a46b","accent-soft":"rgba(195, 164, 107, 0.12)",cold:"#a9bccb",good:"#a8bf9a",alert:"#d98c6a","card-rule":"1px solid rgba(195, 164, 107, 0.45)",colon:"var(--af-accent)","colon-opacity":"0.8"},light:{...se,bg:"#f5f0e8","bg-art":"linear-gradient(180deg, transparent 2%, color-mix(in srgb, var(--af-accent) 70%, transparent) 2% 2.2%, transparent 2.2% 2.9%, color-mix(in srgb, var(--af-accent) 40%, transparent) 2.9% 3.05%, transparent 3.05% 96.95%, color-mix(in srgb, var(--af-accent) 40%, transparent) 96.95% 97.1%, transparent 97.1% 97.8%, color-mix(in srgb, var(--af-accent) 70%, transparent) 97.8% 98%, transparent 98%), linear-gradient(90deg, transparent 16px, color-mix(in srgb, var(--af-accent) 70%, transparent) 16px 17px, transparent 17px 23px, color-mix(in srgb, var(--af-accent) 40%, transparent) 23px 24px, transparent 24px calc(100% - 24px), color-mix(in srgb, var(--af-accent) 40%, transparent) calc(100% - 24px) calc(100% - 23px), transparent calc(100% - 23px) calc(100% - 17px), color-mix(in srgb, var(--af-accent) 70%, transparent) calc(100% - 17px) calc(100% - 16px), transparent calc(100% - 16px)), radial-gradient(120% 90% at 50% 0%, rgba(140, 109, 58, 0.07), transparent 70%)",ink:"#1c3326","ink-2":"rgba(28, 51, 38, 0.7)","ink-3":"rgba(28, 51, 38, 0.48)",line:"rgba(140, 109, 58, 0.22)",surface:"transparent",accent:"#8c6d3a","accent-soft":"rgba(140, 109, 58, 0.1)",cold:"#4d6a80",good:"#5a7a4d",alert:"#a8522e","card-rule":"1px solid rgba(140, 109, 58, 0.45)",colon:"var(--af-accent)","colon-opacity":"0.8"}},{id:"bilderbuch",name:"Bilderbuch",hint:"Wie ein Kinderbuch: H\xFCgel mit Sonne oder Mond und Sternen, Karten wie ausgeschnitten mit dicker Kontur",ambient:"none",tiles:!0,shared:{...ne,"display-axes":'"opsz" 20, "SOFT" 100, "WONK" 0',display:K("fraunces"),sans:K("nunito"),"clock-weight":"800","clock-track":"-0.02em","card-radius":"22px","label-case":"none","label-track":"0","label-weight":"800","label-color":"var(--af-accent-text)","bar-h":"14px","bar-radius":"7px","curve-w":"5"},dark:{...ae,bg:"#1c2552","bg-art":"radial-gradient(circle at 62% 8%, #fff3c4 0 3.2%, transparent 3.5%), radial-gradient(circle at 20% 7%, #fff3c4 0 0.35%, transparent 0.5%), radial-gradient(circle at 46% 4%, #fff3c4 0 0.3%, transparent 0.45%), radial-gradient(circle at 34% 9%, #fff3c4 0 0.3%, transparent 0.45%), radial-gradient(circle at 7% 3.5%, #fff3c4 0 0.25%, transparent 0.4%), radial-gradient(ellipse 62% 15% at 18% 109%, #24603f 0 99%, transparent 100%), radial-gradient(ellipse 60% 38% at 92% 112%, #1d4f34 0 99%, transparent 100%)",ink:"#fff6e0","ink-2":"rgba(255, 246, 224, 0.8)","ink-3":"rgba(255, 246, 224, 0.56)",line:"rgba(255, 246, 224, 0.16)",surface:"rgba(255, 255, 255, 0.08)",accent:"#ffc94a","accent-soft":"rgba(255, 201, 74, 0.18)",cold:"#8cc8ff",good:"#7fdc8f",alert:"#ff8a6b",card:"#2b3670","card-border":"3px solid #fff6e0","card-shadow":"6px 6px 0 rgba(0, 0, 0, 0.4)",colon:"var(--af-accent)","colon-opacity":"1"},light:{...se,bg:"#bfe4f2","bg-art":"radial-gradient(circle at 62% 8%, #ffd24a 0 3.6%, transparent 3.9%), radial-gradient(ellipse 9% 4.5% at 16% 15%, #ffffff 0 99%, transparent 100%), radial-gradient(ellipse 6% 4% at 21% 12%, #ffffff 0 99%, transparent 100%), radial-gradient(ellipse 62% 15% at 18% 109%, #9fd38a 0 99%, transparent 100%), radial-gradient(ellipse 60% 38% at 92% 112%, #7cc46e 0 99%, transparent 100%)",ink:"#2b2340","ink-2":"rgba(43, 35, 64, 0.76)","ink-3":"rgba(43, 35, 64, 0.54)",line:"rgba(43, 35, 64, 0.14)",surface:"rgba(255, 255, 255, 0.7)",accent:"#e8553a","accent-soft":"rgba(232, 85, 58, 0.14)",cold:"#2c74bb",good:"#2f9a4e",alert:"#d72f2f",card:"#fffaf0","card-border":"3px solid #2b2340","card-shadow":"6px 6px 0 #2b2340",colon:"var(--af-accent)","colon-opacity":"1"}},{id:"saisonal",name:"Jahreszeiten",hint:"Wechselt von selbst: Fr\xFChling, Sommer, Herbst, Winter \u2013 und zu Weihnachten, Silvester, Valentinstag, Ostern und Halloween",ambient:"none",shared:{...ne,...oo},dark:{...ae},light:{...se}},{id:"hemma",name:"Hemma Glas",hint:"Passt zu Hemma: rauchige Milchglas-Kacheln \xFCber Fotos, Inter, T\xFCrkis als Akzent \u2013 folgt den Farben deines Hemma-Themes",ambient:"none",tiles:!0,shared:{...ao},dark:{...ae,bg:"#1b1d20","bg-art":"radial-gradient(70% 80% at 18% 12%, rgba(120, 104, 86, 0.45), transparent 70%), radial-gradient(60% 70% at 92% 90%, rgba(60, 84, 96, 0.5), transparent 70%)",...ue("255, 255, 255"),"ink-2":"rgba(255, 255, 255, 0.78)","ink-3":"rgba(255, 255, 255, 0.54)",surface:"rgba(255, 255, 255, 0.08)",...io,card:"rgba(0, 0, 0, 0.24)","card-border":"0 solid transparent","card-filter":"blur(22px) saturate(1.4)","card-shadow":"none",panel:"rgba(32, 33, 36, 0.9)",chip:"rgba(0, 0, 0, 0.34)",veil:"rgba(12, 12, 14, 0.36)"},light:{...se,bg:"#e9e6e1","bg-art":"radial-gradient(70% 80% at 18% 12%, rgba(255, 236, 210, 0.9), transparent 70%), radial-gradient(60% 70% at 92% 90%, rgba(190, 214, 222, 0.8), transparent 70%)",...ue("22, 24, 27"),"ink-2":"rgba(22, 24, 27, 0.68)","ink-3":"rgba(22, 24, 27, 0.46)",surface:"rgba(255, 255, 255, 0.55)",...no,card:"rgba(255, 255, 255, 0.5)","card-border":"0 solid transparent","card-filter":"blur(22px) saturate(1.4)","card-shadow":"0 8px 30px rgba(30, 30, 40, 0.08)",panel:"rgba(250, 249, 247, 0.94)",chip:"rgba(255, 255, 255, 0.7)",veil:"rgba(233, 230, 225, 0.45)"}},{id:"hemma_schlicht",name:"Hemma Schlicht",hint:"Passt zu Hemma: ruhige, flache Farbfl\xE4che ohne Glas, nachts dunkler \u2013 folgt den Farben deines Hemma-Themes",ambient:"none",tiles:!0,shared:{...ao},dark:{...ae,bg:"#1e2023",...ue("244, 244, 245"),"ink-2":"rgba(244, 244, 245, 0.74)","ink-3":"rgba(244, 244, 245, 0.5)",surface:"#2a2d31",...io,card:"#2a2d31","card-border":"0 solid transparent","card-filter":"none","card-shadow":"none",panel:"rgba(42, 45, 49, 0.97)",chip:"rgba(42, 45, 49, 0.94)",veil:"rgba(30, 32, 35, 0.5)"},light:{...se,bg:"#e6e2dc",...ue("27, 28, 30"),"ink-2":"rgba(27, 28, 30, 0.68)","ink-3":"rgba(27, 28, 30, 0.46)",surface:"#f2efeb",...no,card:"#f2efeb","card-border":"0 solid transparent","card-filter":"none","card-shadow":"none",panel:"rgba(242, 239, 235, 0.97)",chip:"rgba(242, 239, 235, 0.94)",veil:"rgba(230, 226, 220, 0.5)"}},{id:"roehre",name:"R\xF6hre",hint:"Ziffern, die glimmen wie Nixie-R\xF6hren (dunkel, Orange) oder ein HiFi-Display (hell, T\xFCrkis) \u2013 hinter Rauchglas mit feinem Gitter",ambient:"none",tiles:!0,shared:{...ne,face:"linear-gradient(100deg, transparent 12%, rgba(255, 255, 255, 0.1) 16% 19%, transparent 25%), radial-gradient(70% 60% at 50% 55%, color-mix(in srgb, var(--af-accent) 20%, transparent), transparent)","face-pad":"0.2em 0.14em 0.1em","face-radius":"0.3em 0.3em 0.06em 0.06em","face-line":"inset 0 0 0 1px color-mix(in srgb, var(--af-accent) 34%, transparent)","face-size":"150px","bar-mask":"repeating-linear-gradient(90deg, #000 0 4px, transparent 4px 7px)",display:K("outfit"),sans:K("space-grotesk"),"clock-weight":"300","clock-track":"0.02em","card-radius":"10px","card-pad":"24px","label-weight":"500","label-track":"0.2em","label-color":"var(--af-accent-text)","bar-h":"8px","bar-radius":"2px","curve-w":"2.5","card-art":"radial-gradient(circle, color-mix(in srgb, var(--af-accent) 7%, transparent) 0.9px, transparent 1.3px) 0 0 / 7px 7px"},dark:{...ae,bg:"#060708","bg-art":"radial-gradient(60% 50% at 30% 20%, rgba(255, 120, 30, 0.07), transparent 70%), radial-gradient(50% 45% at 85% 90%, rgba(255, 90, 20, 0.05), transparent 70%)",ink:"#ffb168","ink-2":"rgba(255, 177, 104, 0.7)","ink-3":"rgba(255, 177, 104, 0.46)",line:"rgba(255, 150, 60, 0.14)",surface:"rgba(255, 150, 60, 0.05)",accent:"#ff8a2a","accent-soft":"rgba(255, 138, 42, 0.14)",cold:"#7fc4d6",good:"#c9e070",alert:"#ff5a3c",card:"linear-gradient(180deg, #121314, #0b0c0d)","card-border":"1px solid rgba(255, 150, 60, 0.12)","card-shadow":"inset 0 1px 0 rgba(255, 255, 255, 0.04), inset 0 0 40px rgba(0, 0, 0, 0.6)",glow:"0 0 4px rgba(255, 140, 40, 0.75), 0 0 18px rgba(255, 110, 20, 0.45), 0 0 42px rgba(255, 90, 10, 0.25)",colon:"var(--af-accent)","colon-opacity":"0.9",panel:"rgba(14, 15, 16, 0.96)",chip:"rgba(8, 9, 10, 0.8)",veil:"rgba(4, 5, 6, 0.6)",mist:"rgba(255, 150, 60, 0.06)"},light:{...ae,bg:"#0a1013","bg-art":"radial-gradient(60% 50% at 30% 20%, rgba(60, 230, 210, 0.07), transparent 70%), radial-gradient(50% 45% at 85% 90%, rgba(40, 180, 220, 0.05), transparent 70%)",ink:"#8ff7e4","ink-2":"rgba(143, 247, 228, 0.7)","ink-3":"rgba(143, 247, 228, 0.46)",line:"rgba(90, 240, 215, 0.14)",surface:"rgba(90, 240, 215, 0.05)",accent:"#4ff0d6","accent-soft":"rgba(79, 240, 214, 0.14)",cold:"#6fb8ff",good:"#b8f06a",alert:"#ff7a6a",card:"linear-gradient(180deg, #111a1e, #0b1215)","card-border":"1px solid rgba(90, 240, 215, 0.12)","card-shadow":"inset 0 1px 0 rgba(255, 255, 255, 0.04), inset 0 0 40px rgba(0, 0, 0, 0.55)",glow:"0 0 4px rgba(80, 240, 215, 0.7), 0 0 18px rgba(60, 220, 200, 0.4), 0 0 40px rgba(40, 200, 190, 0.22)",colon:"var(--af-accent)","colon-opacity":"0.9",panel:"rgba(14, 22, 26, 0.96)",chip:"rgba(8, 14, 16, 0.8)",veil:"rgba(5, 9, 11, 0.6)",mist:"rgba(90, 240, 215, 0.06)"}},{id:"japandi",name:"Japandi",hint:"Washi-Papier, Tusche und Eiche, ein leiser Ens\u014D-Kreis \u2013 sehr viel Luft, d\xFCnne Ziffern, fast keine Rahmen",ambient:"none",air:1.3,shared:{...ne,display:K("manrope"),sans:K("manrope"),"clock-weight":"200","clock-track":"-0.01em","card-radius":"6px","card-pad":"26px","label-case":"none","label-weight":"500","label-track":"0.08em","label-color":"var(--af-ink-3)","bar-h":"4px","bar-radius":"2px","curve-w":"1.5","curve-area":"0"},dark:{...ae,bg:"#1b1a18","bg-art":"repeating-linear-gradient(97deg, rgba(255, 255, 255, 0.012) 0 1px, transparent 1px 9px)",ink:"#e7e1d5","ink-2":"rgba(231, 225, 213, 0.66)","ink-3":"rgba(231, 225, 213, 0.44)",line:"rgba(231, 225, 213, 0.1)",surface:"rgba(231, 225, 213, 0.04)",accent:"#c98a63","accent-soft":"rgba(201, 138, 99, 0.13)",cold:"#9fb2bd",good:"#a6b98e",alert:"#e0705a",card:"rgba(231, 225, 213, 0.035)","card-border":"0 solid transparent","card-shadow":"none",panel:"rgba(30, 29, 27, 0.96)",chip:"rgba(27, 26, 24, 0.75)",veil:"rgba(20, 19, 18, 0.5)"},light:{...se,bg:"#efeae1","bg-art":"repeating-linear-gradient(97deg, rgba(120, 100, 70, 0.025) 0 1px, transparent 1px 9px)",ink:"#2b2824","ink-2":"rgba(43, 40, 36, 0.66)","ink-3":"rgba(43, 40, 36, 0.46)",line:"rgba(43, 40, 36, 0.1)",surface:"rgba(255, 255, 255, 0.4)",accent:"#9b4a33","accent-soft":"rgba(155, 74, 51, 0.1)",cold:"#4f6b7a",good:"#5c7a48",alert:"#b8322a",card:"rgba(255, 253, 248, 0.55)","card-border":"0 solid transparent","card-shadow":"none",panel:"rgba(245, 241, 234, 0.96)",chip:"rgba(245, 241, 234, 0.8)",veil:"rgba(239, 234, 225, 0.5)",shadow:"0 30px 80px rgba(60, 50, 30, 0.1)"}},{id:"liquid",name:"Liquid Glass",hint:"Klare Glaslinsen \xFCber leuchtenden Farben: Lichtkante wandert mit der Sonne, Glanz an den R\xE4ndern, gro\xDFe runde Ecken",ambient:"flow",tiles:!0,shared:{...ne,"bar-h":"12px","bar-radius":"6px","curve-w":"3.5",display:`-apple-system, "SF Pro Display", ${_e}`,sans:`-apple-system, "SF Pro Text", ${_e}`,"clock-weight":"600","clock-track":"-0.045em","card-radius":"30px","card-pad":"24px","label-case":"none","label-track":"0","label-weight":"600","label-color":"var(--af-ink-2)","card-art":"linear-gradient(155deg, rgba(255, 255, 255, 0.22), rgba(255, 255, 255, 0) 32%, rgba(255, 255, 255, 0) 72%, rgba(255, 255, 255, 0.08))"},dark:{...ae,bg:"#0c0f2a","bg-art":de("rgba(255, 120, 90, 0.55)","rgba(110, 90, 255, 0.55)","rgba(40, 200, 255, 0.5)"),"flow-1":"rgba(255, 120, 90, 0.6)","flow-2":"rgba(110, 90, 255, 0.6)","flow-3":"rgba(40, 200, 255, 0.55)",...ue("255, 255, 255"),"ink-2":"rgba(255, 255, 255, 0.78)","ink-3":"rgba(255, 255, 255, 0.56)",surface:"rgba(255, 255, 255, 0.08)",accent:"#ffffff","accent-soft":"rgba(255, 255, 255, 0.18)",cold:"#7cc8ff",good:"#6ee7a0",alert:"#ff8a6a",card:"rgba(255, 255, 255, 0.07)","card-border":"1px solid rgba(255, 255, 255, 0.3)","card-filter":"blur(14px) saturate(2) brightness(1.08)","card-shadow":"inset 0 1px 0 rgba(255, 255, 255, 0.5), inset 0 -1px 0 rgba(255, 255, 255, 0.12), 0 18px 50px rgba(0, 0, 30, 0.3)",colon:"inherit","colon-opacity":"0.6",panel:"rgba(30, 32, 70, 0.6)",chip:"rgba(255, 255, 255, 0.16)",veil:"rgba(10, 12, 40, 0.35)",mist:"rgba(255, 255, 255, 0.1)"},light:{...se,bg:"#eef1fb","bg-art":de("rgba(255, 170, 130, 0.6)","rgba(170, 150, 255, 0.55)","rgba(110, 210, 255, 0.55)"),"flow-1":"rgba(255, 170, 130, 0.65)","flow-2":"rgba(170, 150, 255, 0.6)","flow-3":"rgba(110, 210, 255, 0.6)",...ue("16, 20, 40"),"ink-2":"rgba(16, 20, 40, 0.66)","ink-3":"rgba(16, 20, 40, 0.46)",surface:"rgba(255, 255, 255, 0.4)",accent:"#2a5bd7","accent-soft":"rgba(42, 91, 215, 0.12)",cold:"#2769ce",good:"#1f8a50",alert:"#bf4227",card:"rgba(255, 255, 255, 0.26)","card-border":"1px solid rgba(255, 255, 255, 0.9)","card-filter":"blur(14px) saturate(1.9) brightness(1.04)","card-shadow":"inset 0 1px 0 rgba(255, 255, 255, 1), 0 16px 44px rgba(40, 50, 110, 0.16)",colon:"inherit","colon-opacity":"0.55",panel:"rgba(255, 255, 255, 0.7)",chip:"rgba(255, 255, 255, 0.6)",veil:"rgba(238, 241, 251, 0.4)",mist:"rgba(255, 255, 255, 0.5)"}},{id:"nachtwache",name:"Nachtwache",hint:"F\xFCrs Schlafzimmer: ged\xE4mpftes Rot auf reinem Schwarz, keine Fl\xE4chen, kein Glanz \u2013 immer dunkel, auch bei \u201Ehell\u201C",ambient:"none",shared:{...ne,...ka,display:_e,"clock-weight":"200","clock-track":"-0.04em","card-rule":"1px solid var(--af-line)","label-weight":"500","label-track":"0.16em","bar-h":"4px","curve-w":"1.5","curve-area":"0",sun:"var(--af-accent)","bin-filter":"grayscale(1) sepia(1) hue-rotate(-45deg) saturate(5) brightness(0.55)"},dark:{...to},light:{...to}},{id:"ha_theme",name:"Wie mein HA-Theme",hint:"\xDCbernimmt Farben, Schrift und Ecken eines installierten Home-Assistant-Themes \u2013 live, wenn du das Theme \xE4nderst",ambient:"none",tiles:!0,shared:{...ne,display:_e,"clock-weight":"500","card-radius":"18px","label-case":"none","label-track":"0","label-weight":"600","label-color":"var(--af-ink-2)"},dark:{...ae,"card-border":"0 solid transparent","card-shadow":"none"},light:{...se,"card-border":"0 solid transparent","card-shadow":"none"}},...lo],_d=/^(#[0-9a-f]{3,8}|(rgba?|hsla?|hwb|lab|lch|oklab|oklch|color-mix|color)\(.*\)|[a-z]+)$/i,co=(i,a,e)=>{let t=a?i?.themes?.[a]:void 0;if(!t)return{colors:{}};let n={...t,...t.modes?.[e]},r=(u,g=0)=>{let b=n[u];if(typeof b!="string"||!b.trim())return;let w=/^var\(--([\w-]+)/.exec(b.trim());return w?g<5?r(w[1],g+1):void 0:b.trim()},s=(...u)=>u.map(g=>r(g)).find(g=>g&&_d.test(g)),o=s("primary-background-color"),l=s("primary-text-color"),c=!!(o&&l),h=u=>u&&e==="light"&&!c?`color-mix(in srgb, ${u} 62%, #000)`:u,f={...c&&{bg:o,ink:l,card:s("ha-card-background","card-background-color")},accent:h(s("accent-color","primary-color")),good:h(s("hemma-color-green","success-color")),alert:h(s("hemma-color-red","error-color")),cold:h(s("hemma-color-ice"))};return{colors:Object.fromEntries(Object.entries(f).filter(([,u])=>u)),warn:h(s("hemma-color-orange","warning-color")),font:r("primary-font-family"),radius:/^\d+(\.\d+)?px$/.test(r("ha-card-border-radius")??"")?r("ha-card-border-radius"):void 0}},po=(i,a,e)=>i?.startsWith("hemma")?"Hemma":i==="ha_theme"?a||e?.theme:void 0,ho={nordisch:{name:"Nordisch (k\xFChl, Fjordblau)",dark:{bg:"#2e3440",ink:"#eceff4",accent:"#88c0d0",card:"#3b4252",good:"#a3be8c",alert:"#bf616a",cold:"#81a1c1"},light:{bg:"#eceff4",ink:"#2e3440",accent:"#5e81ac",card:"#e5e9f0",good:"#6f8f55",alert:"#bf616a",cold:"#5e81ac"}},vampir:{name:"Vampir (Lila, Pink, Gr\xFCn)",dark:{bg:"#282a36",ink:"#f8f8f2",accent:"#bd93f9",card:"#343746",good:"#50fa7b",alert:"#ff5555",cold:"#8be9fd"},light:{bg:"#f8f8f2",ink:"#282a36",accent:"#7c5cc4",card:"#ffffff",good:"#2e9e4f",alert:"#d73a49",cold:"#2a8fb0"}},mocha:{name:"Mocha (Pastell)",dark:{bg:"#1e1e2e",ink:"#cdd6f4",accent:"#cba6f7",card:"#313244",good:"#a6e3a1",alert:"#f38ba8",cold:"#89b4fa"},light:{bg:"#eff1f5",ink:"#4c4f69",accent:"#8839ef",card:"#e6e9ef",good:"#40a02b",alert:"#d20f39",cold:"#1e66f5"}},retro:{name:"Retro (Senf, Rost, Oliv)",dark:{bg:"#282828",ink:"#ebdbb2",accent:"#fabd2f",card:"#3c3836",good:"#b8bb26",alert:"#fb4934",cold:"#83a598"},light:{bg:"#fbf1c7",ink:"#3c3836",accent:"#b57614",card:"#f2e5bc",good:"#79740e",alert:"#9d0006",cold:"#076678"}},nachtstadt:{name:"Nachtstadt (Neonblau)",dark:{bg:"#1a1b26",ink:"#c0caf5",accent:"#7aa2f7",card:"#24283b",good:"#9ece6a",alert:"#f7768e",cold:"#7dcfff"},light:{bg:"#e1e2e7",ink:"#3760bf",accent:"#2e7de9",card:"#d5d6db",good:"#587539",alert:"#f52a65",cold:"#007197"}}},hr=[[0,235],[5,255],[7,25],[10,45],[13,195],[17,32],[19,320],[21,255],[24,235]],fo=(i,a)=>{let e=a?.entity?Number(i?.states[a.entity]?.state):NaN;if(!a||!Number.isFinite(e)||!Number.isFinite(Number(a.low))||!Number.isFinite(Number(a.high))||a.low===a.high)return;let t=Math.max(0,Math.min(1,(e-a.low)/(a.high-a.low)));return a.scale==="temperature"?Math.round(215-205*t):Math.round(135*(1-t))},mo=i=>{let a=i.getHours()+i.getMinutes()/60,e=hr.findIndex(([l])=>l>a),[t,n]=hr[e-1],[r,s]=hr[e],o=(s-n+540)%360-180;return(n+o*((a-t)/(r-t))+360)%360},vr={"ink-2":6.5,"ink-3":4.5,accent:3.6,"accent-text":4.5,"good-text":4.5,cold:4.5,alert:4.5},_t=i=>{if(!i)return null;let a=i.trim(),e=/^#([0-9a-f]{3,8})$/i.exec(a);if(e){let n=e[1];n.length<=4&&(n=[...n].map(s=>s+s).join(""));let r=s=>parseInt(n.slice(s,s+2),16);return[r(0),r(2),r(4),n.length===8?r(6)/255:1]}if(e=/^rgba?\(([^)]+)\)$/.exec(a),!e)return null;let t=e[1].split(/[\s,/]+/).filter(Boolean).map(parseFloat);return t.length>=3&&t.every(Number.isFinite)?[t[0],t[1],t[2],t[3]??1]:null},ro=([i,a,e])=>{let t=n=>(n/=255)<=.03928?n/12.92:((n+.055)/1.055)**2.4;return .2126*t(i)+.7152*t(a)+.0722*t(e)},uo=(i,a)=>[0,1,2].map(e=>i[e]*i[3]+a[e]*(1-i[3])).concat(1),Ed=(i,a)=>{let e=_t(i),t=_t(a);if(!e||!t)return null;let[n,r]=[ro(uo(e,t)),ro(t)].sort((s,o)=>o-s);return(n+.05)/(r+.05)},Cd=(i,a)=>{let e=_t(i),t=_t(a);if(!e||!t||!t[3])return[i];let[n,r,s]=uo(t,e).map(Math.round);return[i,`rgb(${n}, ${r}, ${s})`]},fr=(i,a,e)=>{let t=Cd(a,e).map(n=>Ed(i,n));return t.some(n=>n==null)?null:Math.min(...t)},xr=(i,a,e,t,n)=>{let r=_t(i),s=_t(e)??[0,0,0,1],o=Math.min(a,(fr(e,t,n)??21)*.92);if(!r||(fr(i,t,n)??99)>=o)return i;let[l,c,h,f]=r;for(let g=0;g<60&&(fr(`rgba(${l}, ${c}, ${h}, ${f})`,t,n)??99)<o;g++)f<1?f=Math.min(1,+(f+.02).toFixed(2)):[l,c,h]=[l,c,h].map((b,w)=>b+(s[w]-b)*.06);let u=(g,b)=>s[b]>g?Math.ceil(g):Math.floor(g);return[l,c,h]=[l,c,h].map(u),f<1?`rgba(${l}, ${c}, ${h}, ${f})`:`#${[l,c,h].map(g=>g.toString(16).padStart(2,"0")).join("")}`},mr=i=>{let a={...i,"accent-text":i.accent,"good-text":i.good};if(!_t(i.bg))return a;for(let[e,t]of Object.entries(vr))a[e]=xr(a[e],t,i.ink,i.bg,i.card);return a};for(let i of Fe)i.dark=mr(i.dark),i.light=mr(i.light);var Ad=new Set(["verspielt","bilderbuch","arcade"]),Dd=new Set(["galerie","lobby","papier","analog","editorial"]),Ld=(i,a)=>{if(i?.chart_motion)return i.chart_motion;if(i?.count_up===!1)return"off";let e=a??i?.theme??"",t=qt[e]??e;return Ad.has(t)?"spring":Dd.has(t)?"fade":"soft"},Nd={ruhig:{duration:3},klar:{duration:1.8},klartext:{duration:1.2},japandi:{duration:3.2},galerie:{duration:3.2},landhaus:{duration:2.8},boho:{duration:2.8},nachtwache:{duration:3},roehre:{duration:1.6},glass:{type:"blur"},aurora:{type:"blur",duration:3},liquid:{type:"blur",duration:2},daheim:{type:"blur"},hemma:{type:"blur"},hemma_schlicht:{type:"blur"},softui:{type:"blur"},papier:{type:"page",duration:1.8},editorial:{type:"page",duration:1.8},analog:{type:"page",duration:1.8},artdeco:{type:"curtain",duration:2.2},lobby:{type:"curtain",duration:2.6},terminal:{type:"curtain",duration:1.2},swiss:{type:"slide",duration:1.4},bauhaus:{type:"slide",duration:1.6},rams:{type:"slide",duration:1.8},leitsystem:{type:"slide",duration:1.4},cockpit:{type:"zoom",duration:1.8},wohnapp:{type:"rise",duration:2},axel:{type:"rise",duration:2},verspielt:{type:"rise",duration:2.2},bilderbuch:{type:"rise",duration:2.2},fallblatt:{type:"flip",duration:1.6},pixel:{type:"circle",duration:1.6},arcade:{type:"circle",duration:1.6}},go=i=>Nd[qt[i??""]??i??""]??{},Pd={ruhig:"ink",japandi:"ink",papier:"ink",editorial:"ink",analog:"ink",galerie:"ink",landhaus:"ink",boho:"ink",klartext:"fade",nachtwache:"fade",glass:"lens",aurora:"lens",liquid:"lens",daheim:"lens",hemma:"lens",hemma_schlicht:"lens",softui:"lens",fallblatt:"flap",leitsystem:"flap",roehre:"glow",terminal:"type",pixel:"pixel",arcade:"pixel",verspielt:"pop",bilderbuch:"pop",artdeco:"unfold",lobby:"unfold",swiss:"wipe",bauhaus:"wipe",rams:"wipe"},bo=i=>Pd[qt[i??""]??i??""]??"rise",Hd={soft:{},spring:{bar:"af-grow 1.1s cubic-bezier(0.34, 1.56, 0.64, 1) both",curve:"af-reveal 1.1s cubic-bezier(0.34, 1.3, 0.64, 1) both",ring:"af-sweep 1.1s cubic-bezier(0.34, 1.45, 0.64, 1) both",card:"af-card-in 1.1s cubic-bezier(0.34, 1.4, 0.64, 1) both"},fade:{bar:"af-fade 1.1s ease both",curve:"af-fade 1.1s ease both",ring:"af-fade 1.1s ease both",dot:"af-show 1.1s ease both",card:"af-fade 1.1s ease both"},off:{bar:"none",curve:"none",ring:"none",dot:"none",card:"none"}},$a=1.1,Ma=(i,a,e)=>{let t={...i?.motion,...a?.motion},n=Number(t.duration),r=a?.motion?.style??Ld(i,e);return{style:r,duration:Number.isFinite(n)&&n>0?Math.max(.2,Math.min(5,n)):$a,strength:t.strength??"normal",stagger:t.stagger??"soft",highlight:t.highlight??"glow",count:t.count??"all",when:t.when??"always",react:t.react??"off",change:t.change??"roll",idle:r==="off"?"off":t.idle??"live"}},Id={signature:"glow",ruhig:"glow",klar:"glow",axel:"glow",daheim:"glow",wohnapp:"glow",hemma:"glow",hemma_schlicht:"glow",ha_theme:"glow",verspielt:"glow","saison-weihnachten":"candle","saison-halloween":"candle","saison-sommer":"glow",japandi:"window",boho:"window",landhaus:"window",galerie:"window",papier:"window",editorial:"window",analog:"window",rams:"window",softui:"window",glass:"sheen",liquid:"sheen",artdeco:"sheen",lobby:"sheen",cockpit:"sheen",roehre:"scan",terminal:"scan",pixel:"scan",arcade:"scan"},Tm=i=>Id[qt[i??""]??i??""],vo=i=>{let a=Hd[i.style],e=i.duration/$a,t=i.style==="off",n=t||i.stagger==="off"?0:i.stagger==="strong"?140:70;return{"--af-bar-anim":a.bar,"--af-curve-anim":a.curve,"--af-ring-anim":a.ring,"--af-dot-anim":a.dot,"--af-card-anim":n?a.card:"none","--af-tempo":e===1?void 0:String(e),"--af-from":i.strength==="subtle"?"0.65":void 0,"--af-rise":i.strength==="subtle"?"6px":i.strength==="strong"?"28px":i.strength==="stage"?"64px":void 0,"--af-card-scale":i.strength==="strong"?"0.94":i.strength==="stage"?"0.84":void 0,"--af-stagger":`${Math.round(n*e)}ms`,"--af-live":!t&&i.idle==="live"?"running":void 0,"--af-glide":!t&&i.when==="always"?`${(.9*e).toFixed(2)}s`:"0s"}},xo=(i,a)=>{let e=Number(i),t=Number(a),n=Number.isFinite(e)&&Number.isFinite(t)&&t>0?-Math.sin(e*Math.PI/180)*(1-.6*Math.min(t,60)/60):0,r=(Math.round((180+n*75)/15)*15+360)%360,s=r*Math.PI/180;return{angle:r,x:+Math.sin(s).toFixed(2)||0,y:+(-Math.cos(s)).toFixed(2)||0}},yo=(i,a,e,t)=>{if(!i||!i.includes("blur"))return{};let[n,r,s]=e==="light"?[.95,.55,.35]:[.55,.2,.14],o=(c,h)=>`${+(c*h).toFixed(2)}px`,l=(a??"").split(/,(?![^(]*\))/).map(c=>c.trim()).filter(c=>c&&c!=="none"&&!c.startsWith("inset"));return{"--af-card-filter":`${i} saturate(1.25)`,"--af-card-shadow":[`inset ${o(1.5,t.x)} ${o(1.5,t.y)} 0 rgba(255, 255, 255, ${n})`,`inset ${o(12,t.x)} ${o(12,t.y)} 18px -10px rgba(255, 255, 255, ${r})`,`inset ${o(-1,t.x)} ${o(-1,t.y)} 0 rgba(255, 255, 255, ${s})`,...l].join(", ")}},zm=Fe.filter(i=>!i.hidden).map(({id:i,name:a,hint:e,ambient:t,tiles:n,flap:r})=>({id:i,name:a,hint:e,ambient:t,tiles:n,flap:r})),Rd=new Set(["signature","glass","aurora","softui","verspielt","bilderbuch","boho","daheim","wohnapp","axel","hemma","hemma_schlicht","ha_theme","liquid"]),Od=new Set(["editorial","swiss","rams","galerie","papier","analog","klartext","lobby","japandi","nachtwache"]),wo=(i,a)=>a==="bar"||a==="float"||a==="line"?a:Rd.has(i??"")||(i??"").startsWith("saison")?"float":Od.has(i??"")?"line":"bar",ko=i=>{let a=qt[i??""]??i;return Fe.find(e=>e.id===(a==="saisonal"?br(new Date):a))?.air??1},$o=(i,a)=>a===1?i:{...i,padX:Math.round(i.padX*a),padY:Math.round(i.padY*a)},qt={gold:"ruhig",minimal:"klar",weissgold:"ruhig",pastell:"wohnapp",tonal:"wohnapp",kacheln:"daheim",zeitung:"editorial",weihnachten:"saisonal",natur:"landhaus",glanz:"glass",millennium:"glass",handheld:"pixel",rgb:"arcade"},qd="signature",Mo=i=>{let a=qt[i??""]??i;return{theme:Fe.some(e=>e.id===a)?a:qd,light:i==="weissgold"}},ur=i=>Object.entries(i).map(([a,e])=>`--af-${a}: ${e};`).join(`
    `),Fd=i=>({...i,sans:i.display}),Bd=i=>{if(!i.card||i.panel!==ae.panel&&i.panel!==se.panel)return i;let a=!i["card-border"]||i["card-border"].startsWith("0 "),e=i["card-shadow"]&&i["card-shadow"]!=="none"?`${i["card-shadow"]}, `:"";return{...i,panel:"var(--af-card)","panel-base":"var(--af-bg)","panel-shadow":`${e}var(--af-shadow)`,...!a&&{"panel-border":"var(--af-card-border)"}}},gr=i=>Bd(Fd(i)),mt=`url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 200 200'%3E%3Cpath d='M128 10C82-6 28 18 10 66c-20 54 6 108 56 124 50 17 104-8 122-56 14-38 4-78-24-102-2-2-5 1-3 3 23 25 30 60 17 93-17 44-65 65-109 50C25 163 5 115 22 70 38 28 84 5 127 15c4 1 5-4 1-5z'/%3E%3Cpath d='M134 13c10 3 19 8 27 15l-2 2c-8-6-16-11-26-14z' opacity='.45'/%3E%3C/svg%3E")`,Wd=Fe.map(i=>`
  :host([theme="${i.id}"]) {
    ${ur(gr({...i.shared,...i.dark}))}
  }
  :host([theme="${i.id}"][mode="light"]) {
    ${ur(gr({...i.shared,...i.light}))}
  }`).join(`
`),So=[P`
    :host {
      --af-ease: cubic-bezier(0.22, 0.8, 0.24, 1);
      --af-ease-io: cubic-bezier(0.65, 0, 0.35, 1);
      --af-ease-soft: cubic-bezier(0.45, 0, 0.25, 1);
    }
  `,Ce(`:host { ${ur(gr({...ne,...mr(ae)}))} }`),Ce(Wd),P`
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
  `],wi={signature:"mark",klartext:"band",glass:"pane",editorial:"print",papier:"mast",analog:"slab",daheim:"tile",wohnapp:"bento",hemma:"dock",hemma_schlicht:"half",ha_theme:"app",bauhaus:"block",swiss:"poster",klar:"split",axel:"low",liquid:"lens",fallblatt:"flap",leitsystem:"sign",roehre:"tube",japandi:"enso",boho:"arch",softui:"well",bilderbuch:"cut",verspielt:"pill",galerie:"frame",cockpit:"dial",rams:"device",terminal:"term",pixel:"led",arcade:"neon",artdeco:"axis",lobby:"axis",landhaus:"axis",aurora:"axis",saisonal:"season",...Object.fromEntries(lo.map(i=>[i.id,"season"]))},To=new Set(["pane","block","arch","cut","pill","axis","enso","dial","frame","slab","well"]),zo=(i,a)=>{let e=Fe.find(r=>r.id===i);if(!e)return"";let t=["bg","accent","accent-soft","card","card-border","card-shadow","card-filter","card-rule","card-tint","good-text","alert"].map(r=>[r,e.dark[r]]),n=["face","face-ink","plate","label-color"].map(r=>[r,e.dark[r]??e.shared[r]]);return[...t,...n,["pill-ink",e.dark["pill-ink"]??"initial"]].filter(([r,s])=>s&&!a(`--af-${r}`)).map(([r,s])=>`--af-${r}:${s};`).join("")},_o=P`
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
`,_m=P`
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
    --af-colon: inherit;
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
  }
`,Sa=P`
/* E-Ink (--af-still: 1): keine Animationen und Übergänge – jedes Zwischenbild zeichnet den Bildschirm neu */
@container style(--af-still: 1) {
  *,
  *::before,
  *::after {
    animation: none !important;
    transition: none !important;
  }
}
`,B=[Sa,Js,P`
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
`],De=P`
  :host {
    display: flex;
    flex-direction: column;
    justify-content: var(--af-valign, flex-start);
    align-items: var(--af-align, flex-start);
    text-align: var(--af-text-align, left);
  }
`;var Eo=i=>typeof i=="string"&&(i.includes("{{")||i.includes("{%")),Ft=new Map,Co=(i,a,e)=>{let t=Ft.get(a);if(!t){let r={listeners:new Set};t=r,Ft.set(a,r);let s=o=>{r.last=o,r.listeners.forEach(l=>l(o))};r.unsub=i.connection.subscribeMessage(o=>s(o.error!==void 0?{error:o.error}:{value:o.result}),{type:"ambiframe/template/subscribe",template:a}).catch(o=>{Ft.get(a)===r&&Ft.delete(a),s({error:o?.message??p("Vorlage nicht verf\xFCgbar")})})}let n=t;return clearTimeout(n.closeTimer),n.listeners.add(e),n.last&&e(n.last),()=>{n.listeners.delete(e),!n.listeners.size&&(n.closeTimer=window.setTimeout(()=>{n.listeners.size||Ft.get(a)!==n||(Ft.delete(a),n.unsub?.then(r=>r?.()))},3e3))}},Ao=i=>i==null?"":typeof i=="number"?i.toLocaleString(re(),{useGrouping:!1,maximumFractionDigits:10}):typeof i=="boolean"?i?p("ja"):p("nein"):Array.isArray(i)?i.map(Ao).join(", "):typeof i=="object"?JSON.stringify(i):String(i),Ud=i=>{if(typeof i=="boolean")return i;if(typeof i=="number")return i!==0;let a=String(i??"").trim().toLowerCase();if(["true","on","yes","ja","home","open"].includes(a))return!0;let e=Number(a);return a!==""&&Number.isFinite(e)?e!==0:!1},Je=class{constructor(a){this.host=a;a.addController(this)}set(a,e){if(!a||!Eo(e)){this.key&&this.clear();return}e!==this.key&&(this.clear(),this.key=e,this.stop=Co(a,e,t=>{this.result=t,this.host.requestUpdate()}))}text(a){if(!Eo(a))return a==null?"":String(a);if(this.result)return this.result.error!==void 0?`\u26A0 ${this.result.error}`:Ao(this.result.value)}clear(){this.stop?.(),this.stop=void 0,this.key=void 0,this.result=void 0}hostConnected(){this.host.requestUpdate()}hostDisconnected(){this.clear()}},jd=new EventTarget,Ta=new Map,Do=(i,a)=>(Ta.has(a)||(Ta.set(a,!1),Co(i,a,e=>{let t=e.error===void 0&&Ud(e.value);Ta.get(a)!==t&&(Ta.set(a,t),jd.dispatchEvent(new Event("change")))})),Ta.get(a)??!1);var q=(i,a=1)=>{let e=typeof i=="number"?i:parseFloat(String(i));return Number.isFinite(e)?e.toLocaleString(re(),{minimumFractionDigits:a,maximumFractionDigits:a}):"\u2013"},ve=(i,a,e)=>{let t=q(i,a);return t==="\u2013"?t:`${t}${e}`},W=i=>i.toLocaleTimeString(re(),{hour:"2-digit",minute:"2-digit"}),$i=(i,a="long")=>a==="long"?i.toLocaleDateString(re(),{weekday:"long",day:"numeric",month:"long"}):i.toLocaleDateString(re(),{weekday:"short",day:"numeric",month:"short"}),Et=i=>i.toLocaleDateString(re(),{weekday:"short"}).replace(".",""),Bt=i=>{let a=new Date(i);return a.setHours(0,0,0,0),a},ie=i=>Math.round((Bt(i).getTime()-Bt(new Date).getTime())/864e5),Me=i=>[p("heute"),p("morgen"),p("\xFCbermorgen")][ie(i)]??i.toLocaleDateString(re(),{weekday:"long"}),Ct=i=>{let a=Math.max(1,Math.round(i/6e4));return a<60?`${a} min`:`${Math.floor(a/60)}:${String(a%60).padStart(2,"0")} h`},Io=i=>typeof i=="number"?["N","NO","O","SO","S","SW","W","NW"][Math.round(i/45)%8]:String(i??""),G=i=>{if(!i)return null;let a=new Date(String(i).replace(" ","T"));return Number.isNaN(a.getTime())?null:a},O=(i,a)=>a?i?.states[a]:void 0,ge=(i,a,e)=>{let t=O(i,a);if(t)return e?t.attributes?.[e]:t.state},te=(i,a,e)=>{let t=parseFloat(String(ge(i,a,e)));return Number.isFinite(t)?t:null},oe=(i,a)=>O(i,a)?.attributes.friendly_name??a??"",Le=i=>!!i&&i.state!=="unavailable"&&i.state!=="unknown",et=(i,a)=>{let e=i.entities?.[a],t=e?.area_id??(e?.device_id?i.devices?.[e.device_id]?.area_id:void 0);return t?i.areas?.[t]?.name:void 0},Lo=i=>{let a=i?.match(/^(\d{1,2}):(\d{2})$/);return a?Number(a[1])*60+Number(a[2]):null};function tt(i,a,e){switch(a.condition){case"and":return(a.conditions??[]).every(t=>tt(i,t,e));case"or":return(a.conditions??[]).some(t=>tt(i,t,e));case"not":return!(a.conditions??[]).some(t=>tt(i,t,e));case"display":return!e?.display||!a.displays?.length||a.displays.includes(e.display);case"orientation":return!e?.orientation||e.orientation===a.orientation;case"template":return!!i&&!!a.value_template&&Do(i,a.value_template);case"changed":{let t=O(i,a.entity);if(!t)return!1;let n=a.state===void 0||a.state===""?null:(Array.isArray(a.state)?a.state:[a.state]).map(String);return n&&!n.includes(t.state)?!1:Date.now()-new Date(t.last_changed).getTime()<=(Number(a.minutes)||10)*6e4}}if(a.condition==="time"){let t=new Date().getHours()*60+new Date().getMinutes(),n=Lo(a.after),r=Lo(a.before);return n!==null&&r!==null&&n>r?t>=n||t<r:(n===null||t>=n)&&(r===null||t<r)}if(!i)return!0;switch(a.condition){case"state":case"not_state":{let t=String(ge(i,a.entity,a.attribute)),n=(Array.isArray(a.state)?a.state:[a.state]).map(String).includes(t);return a.condition==="state"?n:!n}case"numeric":{let t=te(i,a.entity,a.attribute);return t===null?!1:(a.above===void 0||t>a.above)&&(a.below===void 0||t<a.below)}case"any_state":{let t=(Array.isArray(a.state)?a.state:[a.state]).map(String);return(a.entities??[]).some(n=>t.includes(String(i.states[n]?.state)))}case"within_days":{let t=G(ge(i,a.entity,a.attribute??(a.entity.startsWith("calendar.")?"start_time":void 0)));if(!t)return!1;let n=ie(t);return n>=0&&n<=a.days}default:return!0}}var Ve=(i,a,e)=>!a?.length||a.every(t=>tt(i,t,e)),_a=(i,a,e)=>{if(!a)return null;let t=G(ge(i,a,a.startsWith("calendar.")?"start_time":void 0));if(!t)return null;let n=ie(t);return n>=0&&n<=e?t:null},Vd={minor:["Warnung","warn"],moderate:["Markante Warnung","warn"],severe:["Unwetter","bad"],extreme:["Extrem","bad"]},ki=["minor","moderate","severe","extreme"],Kd=i=>{let a=String(i??"").toLowerCase();return ki.includes(a)?a:"moderate"},Gd=(i,a)=>{let e=i?.entities,t=e?.[a]?.device_id,n=/_(\d+)$/.exec(a)?.[1];if(!e||!t||!n)return{};let r={};for(let s of Object.values(e)){if(s.device_id!==t||s.entity_id===a||!s.entity_id.startsWith("sensor.")||!s.entity_id.endsWith(`_${n}`))continue;let o=`${s.translation_key??""} ${s.entity_id}`,l=/headline|uberschrift|ueberschrift/.test(o)?"headline":/sender|absender/.test(o)?"sender":/severity|schweregrad/.test(o)?"severity":/description|beschreibung/.test(o)?"description":/recommended|instruction|empfehlung/.test(o)?"instruction":/expires|ablauf|gultig_bis/.test(o)?"expires":/affected|betroffen/.test(o)?"areas":/url|informationen|web/.test(o)?"url":"",c=i.states[s.entity_id];l&&c&&Le(c)&&(r[l]=c.state)}return r},Ro=(i,a)=>Object.values(i?.states??{}).filter(e=>a?.length?a.includes(e.entity_id)||i.entities?.[e.entity_id]?.platform==="nina":e.entity_id.startsWith("binary_sensor.")&&(e.attributes.device_class==="safety"||e.attributes.headline!==void 0)||e.attributes.warning_count!==void 0||i.entities?.[e.entity_id]?.platform==="nina").map(e=>e.entity_id),Ea=(i,a)=>{let e=i?.states??{},t=a?.length?a:Object.keys(e),n=[],r=new Set,s=l=>{let c=l.headline.toLowerCase().replace(/\s+/g," ").trim();!c||r.has(c)||(r.add(c),n.push(l))},o=l=>l==null||l===""?void 0:String(l).trim();for(let l of t){let c=e[l];if(!c||!Le(c))continue;let h=c.attributes;if(l.startsWith("binary_sensor.")&&c.state==="on"){let f=h.headline?{}:Gd(i,l),u=h.headline??f.headline,g=u??(a?.length?h.friendly_name:void 0);if(!g||!(a?.length||u))continue;s({headline:String(g),level:Kd(h.severity??f.severity),start:G(h.start??h.onset),end:G(h.expires??f.expires),description:o(h.description??f.description),instruction:o(h.recommended_actions??h.instruction??f.instruction),sender:o(h.sender??f.sender),source:"nina",areas:o(h.affected_areas??f.areas),url:o(h.web??f.url)})}else if(l.startsWith("sensor.")&&Number(h.warning_count)>0)for(let f=1;f<=Number(h.warning_count);f++){let u=h[`warning_${f}_headline`]??h[`warning_${f}_name`];u&&s({headline:String(u),level:ki[Number(h[`warning_${f}_level`])-1]??"moderate",start:G(h[`warning_${f}_start`]),end:G(h[`warning_${f}_end`]),description:o(h[`warning_${f}_description`]),instruction:o(h[`warning_${f}_instruction`]),sender:"Deutscher Wetterdienst",source:"dwd",event:o(h[`warning_${f}_name`]),areas:o(h.region_name),color:o(h[`warning_${f}_color`]),params:Object.entries(h[`warning_${f}_parameters`]??{}).map(([g,b])=>`${g}: ${String(b).replace(/\[(.+?)\]/g,"$1")}`)})}}return n.sort((l,c)=>ki.indexOf(c.level)-ki.indexOf(l.level))},Oo=i=>{let a=e=>`${Me(e)} ${W(e)}`;return i.start&&i.end?ie(i.start)===ie(i.end)?`${Me(i.start)} ${W(i.start)} \u2013 ${W(i.end)}`:`${a(i.start)} \u2013 ${a(i.end)}`:i.start?p("ab {when}",{when:a(i.start)}):i.end?p("bis {when}",{when:a(i.end)}):""},Wt=i=>{let[a,e]=Vd[i.level];return[p(a),e]},wr=i=>i?`https://brands.home-assistant.io/_/${i==="dwd"?"dwd_weather_warnings":"nina"}/icon.png`:void 0,Zd=(i,a)=>Ea(i,a).map(e=>{let[t,n]=Wt(e),r=e.headline.replace(/\s+/g," ").trim().slice(0,160),s=c=>`${Me(c)} ${W(c)}`,o=[e.description,e.instruction].filter(Boolean).join(`

`).slice(0,1200),l=[{name:p("Stufe"),value:t},...e.sender?[{name:p("Sender"),value:e.sender}]:[],...e.start?[{name:p("G\xFCltig ab"),value:s(e.start)}]:[],...e.end?[{name:p("G\xFCltig bis"),value:s(e.end)}]:[]];return{icon:"mdi:alert",logo:wr(e.source),tone:n,text:`${t}: ${r}${e.end?` \xB7 ${p("bis {when}",{when:s(e.end)})}`:""}`,detail:{title:r,body:o||void 0,rows:l}}}),za=(i,a)=>Math.floor((a-new Date(i.last_changed).getTime())/6e4),kr=i=>i>=1?i<90?p("seit {n} min",{n:i}):p("seit {n} h",{n:Math.round(i/60)}):"",je=(i,a)=>i?.attributes.friendly_name||a||"",No=(i,a)=>{if(!Le(a))return"\u2013";let e=a.attributes.unit_of_measurement;if(a.attributes.device_class==="timestamp"){let r=G(a.state);return r?`${ie(r)===0?"":`${Me(r)} `}${W(r)}`:"\u2013"}let t=Number(a.state);if(a.state!==""&&Number.isFinite(t))return`${q(t,Math.abs(t)>=100||Number.isInteger(t)?0:1)}${e?` ${e}`:""}`;let n=i?.formatEntityState;return n?n(a):a.state},Yd=(i,a,e)=>a.replace(/\{([a-z_]+(?:\.[a-z0-9_]+)?)\}/g,(t,n)=>{if(n.includes("."))return i?.states[n]?No(i,i.states[n]):t;if(n==="state")return No(i,e);let r=e?.attributes[n];return r==null?t:String(r)}),Po=(i,a,e)=>{if(!Le(i))return!1;let t=a.above!=null||a.below!=null,n=parseFloat(i.state),r=String(a.state??"on").trim(),s=r.startsWith("!"),o=(s?r.slice(1):r).split(",").map(c=>c.trim());return(t?Number.isFinite(n)&&(a.above==null||n>Number(a.above))&&(a.below==null||n<Number(a.below)):o.includes(i.state)!==s)&&!(a.after&&za(i,e)<Number(a.after))},Xd=(i,a,e)=>{if(a.above!=null||a.below!=null){let t=parseFloat(i.state),n=i.attributes.unit_of_measurement;return`${q(t,Math.abs(t)>=100?0:1)}${n?` ${n}`:""}`}return kr(za(i,e))||p("gerade")},Qd=(i,a)=>{let e=a.entities?.length?a.entities:Object.keys(i?.states??{}).filter(r=>r.startsWith("media_player.")),t=new Set,n=[];for(let r of e){let s=O(i,r),o=s?.attributes??{};if(s?.state!=="playing"||!o.media_title)continue;let l=`${o.media_title}|${o.media_artist??""}`;if(t.has(l))continue;t.add(l);let c=je(s,r),h=a.text?a.text.replace(/\{title\}/g,String(o.media_title)).replace(/\{artist\}/g,String(o.media_artist??"")).replace(/\{album\}/g,String(o.media_album_name??"")).replace(/\{where\}/g,c):[[o.media_title,o.media_artist].filter(Boolean).join(" \u2013 "),c].join(" \xB7 "),f=a.cover===!1?void 0:o.entity_picture,u={icon:a.icon??(f?void 0:"music"),img:f,text:h,base:h},g=[[p("Titel"),o.media_title],[p("K\xFCnstler"),o.media_artist],[p("Album"),o.media_album_name],[p("Raum"),c]].filter(([,b])=>b).map(([b,w])=>({name:String(b),value:String(w)}));n.push(a.detail===!1?u:{...u,detail:{title:String(o.media_title),rows:g}})}return n},Jd=["rainy","pouring","lightning-rainy","snowy-rainy","hail"],ep=(i,a,e)=>{if(!i)return[];let t=a.checks?.length?a.checks:["heating","rain","away"],n=Number(a.after??2),s=(a.entities?.length?a.entities:Object.keys(i.states).filter(b=>b.startsWith("binary_sensor.")&&["window","door","opening"].includes(String(i.states[b].attributes.device_class)))).filter(b=>!a.exclude?.includes(b)&&i.states[b]?.state==="on"&&za(i.states[b],e)>=n);if(!s.length)return[];let o=b=>et(i,b)||je(i.states[b],b),l=b=>b.map(w=>({name:`${o(w)} \xB7 ${je(i.states[w],w)}`,value:kr(za(i.states[w],e))||p("gerade")})),c=(b,w,$)=>{let _={icon:a.icon??b,text:w,base:w,tone:"warn"};return a.detail===!1?_:{..._,detail:{title:w,rows:l($)}}},h=[];if(t.includes("heating")){let b=Object.keys(i.states).filter($=>{let _=i.states[$];if(!$.startsWith("climate.")||!Le(_))return!1;let x=_.attributes;return x.hvac_action!=null?x.hvac_action==="heating":_.state==="heat"&&Number(x.temperature)>Number(x.current_temperature)}),w=new Map;for(let $ of b){let _=et(i,$),x=_?s.filter(S=>et(i,S)===_):[];_&&x.length&&w.set(_,[...new Set([...w.get(_)??[],...x])])}for(let[$,_]of w)h.push(c("mdi:radiator",(a.text||p("{area}: Fenster offen, Heizung l\xE4uft")).replace(/\{area\}/g,$),_))}let f=[...new Set(s.map(o))].join(", "),u=Object.values(i.states).find(b=>b.entity_id.startsWith("weather.")&&Le(b));t.includes("rain")&&u&&Jd.includes(u.state)&&h.push(c("mdi:weather-pouring",p("Regen \u2013 offen: {places}",{places:f}),s));let g=Object.values(i.states).filter(b=>b.entity_id.startsWith("person."));return t.includes("away")&&g.length&&!g.some(b=>b.state==="home")&&h.push(c("mdi:home-export-outline",p("Niemand zu Hause \u2013 offen: {places}",{places:f}),s)),h},tp=(i,a,e)=>{let t=[];try{t=JSON.parse(localStorage.getItem(`ambiframe-history-${e??""}`)??"[]")}catch{return[]}let n=a-(Number(i.minutes)||60)*6e4,r=[];for(let s of t.filter(o=>o.at>=n).reverse()){let o=r.find(l=>l.title===s.title);o?o.count=(o.count??1)+(s.count??1):r.push({...s})}return r.slice(0,5).map(s=>{let o=`${s.title}${(s.count??1)>1?` ${s.count}\xD7`:""}`;return{icon:s.icon??(s.kind==="alarm"?"mdi:doorbell":s.kind==="live"?"mdi:cctv":i.icon??"mdi:bell-outline"),text:`${o} \xB7 ${xe(new Date(s.at))}`,base:s.title}})},ap=(i,a,e,t)=>{let n=(g,b)=>a.detail===!1?g:{...g,detail:b};if(a.kind==="history")return tp(a,e,t);if(a.kind==="conflicts")return ep(i,a,e);if(a.kind==="warnings")return Zd(i,a.warn_entities).map(g=>({...g,icon:a.icon??g.icon,detail:a.detail===!1?void 0:g.detail}));if(a.kind==="batteries"){let g=Si(i,{threshold:Number(a.below??15),exclude:a.exclude}).low,b=g.map(w=>({name:w.name,value:w.level==null?p("schwach"):`${q(w.level,0)} %`}));return g.map(w=>n({icon:a.icon??"mdi:battery-alert",text:`${a.text||p("Akku")} ${w.name}${w.level==null?"":` ${q(w.level,0)} %`}`},{title:p("Schwache Akkus"),rows:b}))}if(a.kind==="music")return Qd(i,a);if(a.kind==="group"){let g=(a.entities??[]).map(_=>({id:_,s:O(i,_)})).filter(_=>Po(_.s,a,e));if(g.length<Math.max(1,Number(a.min)||1))return[];let b=a.names==="area"?[...new Set(g.map(_=>i&&et(i,_.id)||je(_.s,_.id)))]:g.map(_=>je(_.s,_.id)),w=(a.text||"{names}").replace(/\{n\}/g,String(g.length)).replace(/\{names\}/g,b.join(", ")),$=g.map(_=>({name:a.names==="area"?`${i&&et(i,_.id)||je(_.s,_.id)} \xB7 ${je(_.s,_.id)}`:je(_.s,_.id),value:Xd(_.s,a,e)}));return[n({icon:a.icon,text:w,base:w},{title:w,rows:$})]}let r=O(i,a.entity);if(!Po(r,a,e))return[];let s=a.above!=null||a.below!=null,o=parseFloat(r.state),l=za(r,e),c=a.text?Yd(i,a.text,r):je(r,a.entity),h=r.attributes.unit_of_measurement,f=s&&a.text&&/\{[a-z_.0-9]+\}/.test(a.text)?"":s?` ${q(o,Math.abs(o)>=100?0:1)}${h?` ${h}`:""}`:l>=1?` \xB7 ${kr(l)}`:"",u=new Date(r.last_changed);return[n({icon:a.icon,text:`${c}${f}`,base:c},{title:c,rows:[{name:p("Zustand"),value:s?`${q(o,1)}${h?` ${h}`:""}`:r.state},{name:p("Seit"),value:`${W(u)} \xB7 ${xe(u)}`}]})]},$r=i=>`${i.icon??""}|${(i.base??i.text).replace(/\d+([.,]\d+)?\s*(%|°\w?|kWh|kW|W|km|min|h|€)/g,"#")}`,Mr=(i,a,e)=>{let t=i.find(n=>!a.has(e(n)));return t||(a.clear(),t=i[0]),a.add(e(t)),t},qo=(i,a)=>Mr(i,a,$r),Fo=(i,a,e=Date.now(),t,n)=>{let r=[];if((a??[]).forEach((s,o)=>{if(s.enabled===!1||s.displays?.length&&t&&!s.displays.includes(t)||s.show_if?.length&&!Ve(i,s.show_if,{display:t}))return;let l=ap(i,s,e,t),c=Number(s.hold)||0;if(c>0){let h=new Set;for(let u of l){let g=`${o}|${u.base??u.text}`;h.add(g),n?.set(g,{at:e,line:u})}for(let[u,g]of n??[])!u.startsWith(`${o}|`)||h.has(u)||e-g.at>=c*6e4||(l.push({...g.line,text:`${g.line.base??g.line.text} \xB7 ${xe(new Date(g.at))}`}),h.add(u));let f=s.kind?void 0:O(i,s.entity);!l.length&&f&&Le(f)&&(s.state??"on")==="on"&&f.state==="off"&&/^(binary_sensor|input_boolean|switch)\./.test(s.entity??"")&&e-new Date(f.last_changed).getTime()<c*6e4&&l.push({icon:s.icon,text:`${s.text||je(f,s.entity)} \xB7 ${xe(new Date(f.last_changed))}`,base:s.text||je(f,s.entity)})}r.push(...l)}),n)for(let[s,o]of n)e-o.at>36e5&&n.delete(s);return r.sort((s,o)=>(o.tone==="bad"?2:o.tone?1:0)-(s.tone==="bad"?2:s.tone?1:0))},xe=i=>{if(!i)return"";let a=typeof i=="string"?new Date(i):i,e=Math.round((Date.now()-a.getTime())/6e4);return e<1?p("gerade"):e<60?p("vor {n} min",{n:e}):e<720?p("vor {n} h",{n:Math.round(e/60)}):ie(a)===-1?p("gestern {time}",{time:W(a)}):a.toLocaleDateString(re(),{weekday:"short",day:"numeric",month:"short"})},Sr=(i,a)=>a?a==="home"?p("Zuhause"):a==="not_home"?p("Unterwegs"):Object.values(i?.states??{}).find(t=>t.entity_id.startsWith("zone.")&&(t.attributes.friendly_name===a||t.entity_id===`zone.${a}`))?.attributes.friendly_name??a:"\u2013",Tr=(i,a,e,t)=>{let n=s=>s*Math.PI/180,r=Math.sin(n(e-i)/2)**2+Math.cos(n(i))*Math.cos(n(e))*Math.sin(n(t-a)/2)**2;return 6371*2*Math.atan2(Math.sqrt(r),Math.sqrt(1-r))},Mi=(i,a)=>{let e=O(i,a);if(!e)return null;let t=parseFloat(e.state);if(Number.isFinite(t)&&/^\d+(\.\d+)?$/.test(e.state.trim()))return t;let n=e.state.match(/(\d{1,2})\.(\d{1,2})\.(\d{4})/);if(n)return ie(new Date(Number(n[3]),Number(n[2])-1,Number(n[1])));let s=Object.keys(e.attributes).filter(o=>/^\d{4}-\d{2}-\d{2}$/.test(o)).sort().map(o=>G(o)).find(o=>o&&ie(o)>=0);return s?ie(s):null},Bo=(i,a)=>{let e=[...i.children].find(t=>t.classList.contains("af-custom"));if(!a?.trim()){e?.remove();return}e||(e=document.createElement("style"),e.className="af-custom",i.appendChild(e)),e.textContent!==a&&(e.textContent=a)},Ho=i=>!!i&&typeof i=="object"&&!Array.isArray(i),yr=(i,a)=>{if(!a)return i;let e={...i};for(let[t,n]of Object.entries(a))n==null||n===""||(e[t]=Ho(n)&&Ho(e[t])?yr(e[t],n):n);return e},zr=(i,a)=>{let e=i?.displays.find(n=>n.id===a);if(!i||!e||!e.design&&!e.photos)return i;let t=yr(i.design,e.design);return e.design?.css&&i.design.css&&(t.css=`${i.design.css}
${e.design.css}`),{...i,design:t,photos:yr(i.photos,e.photos)}},ip=/\s*(battery level|batteriestand|batterie|battery|akku)\s*$/i,np=/^(low|niedrig|schwach|critical|kritisch)$/i,rp=i=>/watch/i.test(i)?"watch":/ipad|tablet|tab[ _]/i.test(i)?"tablet":/iphone|phone|pixel|galaxy/i.test(i)?"phone":"other",Si=(i,a={})=>{let e=i?.states??{},t=Number(a.threshold??21),n=new Set(a.exclude??[]),r=f=>String(e[f]?.attributes.friendly_name??f).replace(ip,"").trim(),s=(a.devices??[]).map(f=>typeof f=="string"?{entity:f}:f).filter(f=>f.entity),o=Object.keys(e).filter(f=>f.startsWith("sensor.")&&f.endsWith("_battery_level")&&e[f.replace(/_level$/,"_state")]).map(f=>({entity:f,name:void 0})),l=(s.length?s:o).filter(f=>e[f.entity]&&!n.has(f.entity)).map(f=>{let u=e[f.entity],g=parseFloat(u.state),b=e[f.entity.replace(/_level$/,"_state")]?.state??"",w=f.name||r(f.entity);return{id:f.entity,name:w,level:Number.isFinite(g)?g:null,charging:/^(charging|full|lädt|voll)$/i.test(b)||u.attributes.is_charging===!0,kind:rp(`${f.entity} ${w}`)}}),c=new Set(l.flatMap(f=>[f.id,f.id.replace(/_level$/,"_state")])),h=[];for(let[f,u]of Object.entries(e)){if(c.has(f)||n.has(f)||u.attributes.device_class!=="battery"||u.state==="unavailable"||u.state==="unknown")continue;if(f.startsWith("binary_sensor.")){u.state==="on"&&h.push({id:f,name:r(f),level:null,charging:!1,kind:"other"});continue}if(!f.startsWith("sensor."))continue;let g=parseFloat(u.state);(Number.isFinite(g)?u.attributes.unit_of_measurement==="%"&&g<t:np.test(u.state))&&h.push({id:f,name:r(f),level:Number.isFinite(g)?g:null,charging:!1,kind:"other"})}return h.sort((f,u)=>(f.level??-1)-(u.level??-1)),{devices:l,low:h}},Ca=i=>{let a=i.target;a.videoWidth&&a.videoHeight&&a.style.setProperty("--ar",String(a.videoWidth/a.videoHeight))},Wo=i=>{try{return JSON.parse(localStorage.getItem(`ambiframe-history-${i??""}`)??"[]")}catch{return[]}},Ti=i=>{let a=[],e=(...t)=>[...new Set(t.flatMap(n=>(n??"").split(", ")).filter(Boolean))].join(", ")||void 0;for(let t of[...i].reverse()){let n=t.kind!=="alarm"&&a.find(r=>r.kind===t.kind&&r.title===t.title&&new Date(r.at).toDateString()===new Date(t.at).toDateString());n?(n.count=(n.count??1)+(t.count??1),n.first=t.first??t.at,n.where=e(n.where,t.where)):a.push({...t})}return a};var Uo=[[.94,1],[.85,1],[.65,1],[.45,.94],[.35,.88],[.3,.82]],sp=i=>{let a=/^([^\d]*?)([-−]?)(\d+(?:[.,]\d+)?)([^\d]*)$/s.exec(i);if(!a)return null;let[,e,t,n,r]=a,s=/[.,]/.exec(n)?.[0]??"",o=s?n.length-n.indexOf(s)-1:0;return o===3?null:{pre:e,post:r,sep:s,decimals:o,minus:t||"-",value:(t?-1:1)*parseFloat(n.replace(",","."))}},Be={weather:{compact:[220,190],full:[700,330]},value:{compact:[140,80]},price:{compact:[330,300]},agenda:{compact:[260,200]},rooms:{compact:[330,300]},power:{compact:[300,190]},persons:{compact:[240,200]}},jo=(i,a,e,t)=>{if(t==="compact"||t==="normal"||t==="full")return t;if(!i||!a)return"normal";let{compact:n,full:r}=e;return n&&(i<n[0]||a<n[1])?"compact":r&&i>=r[0]&&a>=r[1]?"full":"normal"},op=new Set(["on","open","opening","playing","home","detected","unlocked","heat","cool","cleaning","active","triggered","running"]),V=class extends $e{constructor(){super(...arguments);this.options={};this.counts=new WeakMap;this.dropRows=!1}density(e,t=!1){if(t)return this.removeAttribute("density"),"normal";let n=jo(this.offsetWidth,this.offsetHeight,e,this.options.density);return!this.sizeWatch&&typeof ResizeObserver<"u"&&(this.sizeWatch=new ResizeObserver(()=>{jo(this.offsetWidth,this.offsetHeight,e,this.options.density)!==this.stage&&this.requestUpdate()}),this.sizeWatch.observe(this)),this.stage=n,this.setAttribute("density",n),n}get lively(){let e=this.ctx;if(!e||e.still||e.night||this.options?.animate===!1)return!1;let t=e.motion??Ma(e.config?.design,void 0,e.theme);return t.style!=="off"&&t.idle!=="off"}update(e){this.toggleAttribute("lively",this.lively),super.update(e)}disconnectedCallback(){super.disconnectedCallback(),this.sizeWatch?.disconnect(),this.sizeWatch=void 0}watched(){return[]}updated(e){super.updated?.(e),this.fitToBox(),this.countUp()}countUp(){let e=this.ctx;if(!e||e.still||e.ticker===!1||document.hidden||matchMedia("(prefers-reduced-motion: reduce)").matches)return;let t=e.motion??Ma(e.config?.design,void 0,e.theme),n=t.style==="soft"||t.style==="spring",r=this.renderRoot.querySelectorAll(".big.num, .v.num, .now.num, .val.num");if(!r.length)return;let s=t.duration*1e3,o;for(let l of r){let c=[...l.childNodes].find(M=>M.nodeType===Node.TEXT_NODE&&/\d/.test(M.data)),h=this.counts.get(l);if(!c||c.data===h?.last)continue;cancelAnimationFrame(h?.raf??0),clearTimeout(h?.safety),h?.reel?.remove();let f=c.data,u=sp(f),g=n&&(t.count==="all"||t.count==="big"&&!l.classList.contains("val")),b=!!h&&!!u&&u.value!==h.value;b&&t.style!=="off"&&this.highlight(l,u.value>h.value,t,h);let w=h?h.value:u?e.calm?u.value:u.value*(t.strength==="subtle"?.65:0):0;if(b&&t.change==="roll"&&t.when!=="page"&&t.style!=="off"&&(t.count==="all"||t.count==="big"&&!l.classList.contains("val"))){let M=this.roll(l,c,h.shown??h.last,u.value>h.value,s);if(M){let A={last:"",value:u.value,raf:0,trend:h.trend,reel:M,shown:f,safety:0};A.safety=window.setTimeout(()=>{M.remove(),A.last=c.data=f},s+60),this.counts.set(l,A);continue}}if(!u||!g||u.value===w||h&&t.when==="page"){this.counts.set(l,{...h,shown:void 0,reel:void 0,last:f,value:u?.value??w,raf:0});continue}if(o===void 0){let M=getComputedStyle(this),A=(parseFloat(M.getPropertyValue("--af-i"))||0)*(parseFloat(M.getPropertyValue("--af-stagger"))||0);o=h?0:Math.max(0,(e.motionAt??0)+A-performance.now())}let $={last:f,value:w,raf:0,trend:h?.trend};this.counts.set(l,$),$.safety=window.setTimeout(()=>{cancelAnimationFrame($.raf),$.value=u.value,$.last=c.data=f},o+s+300);let _=performance.now()+o,x=Math.min(1,Math.abs(u.value-w)/Math.max(Math.abs(u.value),Math.abs(w),1e-9)),S=t.style==="spring"?1.2*x:0,k=M=>1+(S+1)*(M-1)**3+S*(M-1)**2,T=M=>{let A=Math.max(0,Math.min(1,(M-_)/s));$.value=w+(u.value-w)*k(A);let v=Math.abs($.value).toFixed(u.decimals).replace(".",u.sep||".");$.last=c.data=A===1?f:`${u.pre}${$.value<0?u.minus:""}${v}${u.post}`,A<1&&($.raf=requestAnimationFrame(T))};T(performance.now())}}roll(e,t,n,r,s){let o=t.data;if(n===o||typeof e.animate!="function"||getComputedStyle(e).backgroundClip==="text")return;let l=document.createElement("span");l.className="reel";let c=n.trim().padStart(o.trim().length," ").slice(-o.trim().length);return[...o.trim()].forEach((h,f)=>{if(!/\d/.test(h)||h===c[f])return l.append(h);let g=[/\d/.test(c[f])?Number(c[f]):0];for(;g.at(-1)!==Number(h);)g.push((g.at(-1)+(r?1:9))%10);r||g.reverse();let b=document.createElement("span");b.className="rd";let w=document.createElement("span"),$=x=>Object.assign(document.createElement("i"),{textContent:String(x)});w.append(...g.map($)),b.append($(h),w),l.append(b);let _=`translateY(-${(g.length-1)/g.length*100}%)`;w.animate(r?[{transform:"none"},{transform:_}]:[{transform:_},{transform:"none"}],{duration:s,easing:"cubic-bezier(0.3, 0.1, 0.2, 1)",fill:"both"})}),t.data="",t.after(l),l}highlight(e,t,n,r){if(n.highlight==="glow"||n.highlight==="both"){let s=getComputedStyle(e).getPropertyValue("--af-accent").trim()||"currentColor",o=n.strength==="subtle"?8:n.strength==="strong"?28:n.strength==="stage"?40:16;e.animate?.([{color:s,textShadow:`0 0 ${o}px ${s}`},{}],{duration:1800*(n.duration/$a),easing:"ease-out"})}if(n.highlight==="arrow"||n.highlight==="both"){let s=e;clearTimeout(r.trend),s.dataset.trend="",delete s.dataset.trend,s.offsetWidth,s.dataset.trend=t?"up":"down",r.trend=window.setTimeout(()=>delete s.dataset.trend,6e3)}}fitToBox(){this.style.removeProperty("--af-dense"),this.style.removeProperty("--af-fs"),this.removeAttribute("tight"),this.removeAttribute("bare");for(let n of this.fitRows())n.style.removeProperty("display");if(!this.clientHeight||this.scrollHeight<=this.clientHeight+2)return;for(let[n,r]of Uo){if(r!==1)break;if(this.style.setProperty("--af-dense",String(n)),this.scrollHeight<=this.clientHeight+2)return}if(this.style.removeProperty("--af-dense"),this.setAttribute("bare",""),this.scrollHeight<=this.clientHeight+2)return;let e=parseFloat(getComputedStyle(this).getPropertyValue("--af-fs"))||1;for(let n of[!1,!0]){this.toggleAttribute("tight",n);for(let[r,s]of Uo)if(this.style.setProperty("--af-dense",String(r)),this.style.setProperty("--af-fs",String(e*s)),this.scrollHeight<=this.clientHeight+2)return}let t=this.fitRows();for(;t.length>1&&this.scrollHeight>this.clientHeight+2;)t.pop().style.display="none"}fitRows(){return this.dropRows?[...this.renderRoot.querySelectorAll(".row")]:[]}shouldUpdate(e){if(e.size===1&&e.has("hass")){let t=e.get("hass");if(!t||!this.hass)return!0;let n=this.watched().filter(r=>r&&t.states[r]!==this.hass.states[r]);return n.length&&this.react(t,n),n.length>0}return!0}react(e,t){let n=this.ctx,r=n?.motion;if(!r||r.react!=="pulse"||r.style==="off"||n.still||n.ticker===!1||document.hidden||matchMedia("(prefers-reduced-motion: reduce)").matches)return;let s=t.map(f=>[e.states[f]?.state,this.hass.states[f]?.state]).find(([f,u])=>f!==u&&f!=null&&u!=null&&isNaN(Number(u))&&!["unavailable","unknown"].includes(f)&&!["unavailable","unknown"].includes(u));if(!s)return;let o=this.parentElement??this,l=r.strength==="subtle"?.5:r.strength==="strong"||r.strength==="stage"?1.6:1,c=getComputedStyle(this).getPropertyValue("--af-accent").trim()||"currentColor",h=op.has(s[1]);o.animate?.(h?[{transform:"scale(1)",boxShadow:`0 0 0 0 ${c}`},{transform:`scale(${1+.04*l})`,boxShadow:`0 0 0 ${10*l}px color-mix(in srgb, ${c} 35%, transparent)`,offset:.25},{transform:"scale(1)",offset:.5},{transform:`scale(${1+.025*l})`,boxShadow:`0 0 0 ${6*l}px color-mix(in srgb, ${c} 20%, transparent)`,offset:.75},{transform:"scale(1)",boxShadow:"0 0 0 0 transparent"}]:[{transform:"translateY(0)"},{transform:`translateY(${-14*l}px)`,offset:.35,easing:"cubic-bezier(0.3, 0, 0.5, 1)"},{transform:"translateY(0)",offset:.7},{transform:`translateY(${-4*l}px)`,offset:.85},{transform:"translateY(0)"}],{duration:1400*(r.duration/$a),easing:"ease-out",composite:"add"})}};V.properties={hass:{attribute:!1},options:{attribute:!1},ctx:{attribute:!1}},V.styles=B;var Q=class extends V{connectedCallback(){super.connectedCallback();let a=()=>{let e=6e4-Date.now()%6e4+50;this.tickTimer=window.setTimeout(()=>{this.requestUpdate(),a()},e)};a()}disconnectedCallback(){super.disconnectedCallback(),clearTimeout(this.tickTimer)}},F=(i,a)=>{customElements.get(i)||customElements.define(i,a)};var{I:lp}=Ys,Yo=i=>i;var Xo=()=>document.createComment(""),Ut=(i,a,e)=>{let t=i._$AA.parentNode,n=a===void 0?i._$AB:a._$AA;if(e===void 0){let r=t.insertBefore(Xo(),n),s=t.insertBefore(Xo(),n);e=new lp(r,s,i,i.options)}else{let r=e._$AB.nextSibling,s=e._$AM,o=s!==i;if(o){let l;e._$AQ?.(i),e._$AM=i,e._$AP!==void 0&&(l=i._$AU)!==s._$AU&&e._$AP(l)}if(r!==n||o){let l=e._$AA;for(;l!==r;){let c=Yo(l).nextSibling;Yo(t).insertBefore(l,n),l=c}}}return e},ut=(i,a,e=i)=>(i._$AI(a,e),i),cp={},zi=(i,a=cp)=>i._$AH=a,Qo=i=>i._$AH,_i=i=>{i._$AR(),i._$AA.remove(),i._$AB?.remove()};var he=dt(class extends ct{constructor(){super(...arguments),this.key=m}render(i,a){return this.key=i,a}update(i,[a,e]){return a!==this.key&&(zi(i),this.key=a),e}});var dp=/(\*\*[^*]+\*\*|__[^_]+__|\*[^*\s][^*]*\*|_[^_\s][^_]*_|`[^`]+`|\[mdi:[a-z0-9-]+\])/g,jt=i=>i.split(dp).filter(a=>a!=="").map(a=>/^(\*\*|__).+\1$/.test(a)?d`<strong>${a.slice(2,-2)}</strong>`:/^`.+`$/.test(a)?d`<code>${a.slice(1,-1)}</code>`:/^\[mdi:[a-z0-9-]+\]$/.test(a)?j(a.slice(1,-1),"md-ic"):/^([*_]).+\1$/.test(a)?d`<em>${a.slice(1,-1)}</em>`:a),Jo=i=>{let a=[],e=()=>a[a.length-1];for(let t of i.replace(/\r/g,"").split(`
`)){let n=t.trimEnd(),r;if(!n.trim())a.push({kind:"p",lines:[]});else if(r=n.match(/^(#{1,3})\s+(.*)$/))a.push({kind:"h",level:r[1].length,text:r[2]});else if(/^\s*(---+|\*\*\*+)\s*$/.test(n))a.push({kind:"hr"});else if(r=n.match(/^\s*[-*•]\s+(.*)$/)){let s=e();s?.kind==="ul"?s.items.push(r[1]):a.push({kind:"ul",items:[r[1]]})}else if(r=n.match(/^\s*\d+[.)]\s+(.*)$/)){let s=e();s?.kind==="ol"?s.items.push(r[1]):a.push({kind:"ol",items:[r[1]]})}else{let s=e();s?.kind==="p"?s.lines.push(n):a.push({kind:"p",lines:[n]})}}return d`<div class="md">
    ${a.map(t=>{switch(t.kind){case"h":return t.level===1?d`<h1 class="display">${jt(t.text)}</h1>`:t.level===2?d`<h2 class="display">${jt(t.text)}</h2>`:d`<h3>${jt(t.text)}</h3>`;case"hr":return d`<hr />`;case"ul":return d`<ul>
            ${t.items.map(n=>d`<li>${jt(n)}</li>`)}
          </ul>`;case"ol":return d`<ol>
            ${t.items.map(n=>d`<li>${jt(n)}</li>`)}
          </ol>`;default:return t.lines.length?d`<p>${t.lines.map((n,r)=>d`${r?d`<br />`:m}${jt(n)}`)}</p>`:m}})}
  </div>`},el=P`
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
    font-weight: calc(var(--af-clock-weight) + var(--af-clock-weight-shift, 0));
  }
  .md h2 {
    font-size: 1.5em;
    line-height: 1.1;
    margin: 0.9em 0 0.35em;
    font-weight: calc(var(--af-clock-weight) + var(--af-clock-weight-shift, 0));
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
`;var pp=["XII","I","II","III","IIII","V","VI","VII","VIII","IX","X","XI"],hp=i=>{let a=i.getSeconds()+i.getMilliseconds()/1e3,e=i.getMinutes()*60+a;return{h:i.getHours()%12*3600+e,m:e,s:a}},fp=(i,a)=>{if(!a)return i;try{return new Date(i.toLocaleString("en-US",{timeZone:a}))}catch{return i}},Ei=class extends Q{render(){let a=this.options,e=["bahnhof","schlicht","elegant","punkte"].includes(a.face)?a.face:"schlicht",t=a.seconds!==!1,n=a.numbers??e==="elegant",r=fp(new Date,a.timezone),s=a.timezone?.split("/").pop()?.replace(/_/g," "),o=hp(r),l=`--dh:-${o.h}s;--dm:-${o.m}s;--ds:-${o.s}s`,c=e==="bahnhof"?"#111":"var(--af-ink)",h=e==="bahnhof"?"#d62d20":"var(--af-accent)",f=Array.from({length:60},(u,g)=>g);return d`<svg viewBox=${s?"0 0 200 226":"0 0 200 200"} class=${e} style=${l} role="img" aria-label=${[s,r.toLocaleTimeString()].filter(Boolean).join(" ")}>
      ${e==="bahnhof"?z`<circle cx="100" cy="100" r="98" fill="#f7f7f4" stroke="#d8d8d4" stroke-width="2" />`:e==="elegant"?z`<circle cx="100" cy="100" r="97" fill="var(--af-surface)" stroke="var(--af-accent)" stroke-width="1.5" /><circle cx="100" cy="100" r="91" fill="none" stroke="var(--af-line)" stroke-width="0.8" />`:m}
      ${s?z`<text x="100" y="220" text-anchor="middle" font-size="16" fill="var(--af-ink-2)">${s}</text>`:m}
      ${f.map(u=>{let g=u%5===0;return e==="punkte"?g?z`<circle cx="100" cy=${u%15===0?12:11} r=${u%15===0?4.2:2.8} fill="var(--af-ink)" transform="rotate(${u*6} 100 100)" />`:m:e==="schlicht"?g?z`<line x1="100" y1="8" x2="100" y2=${u%15===0?24:18} stroke="var(--af-ink-2)" stroke-width=${u%15===0?3:2} stroke-linecap="round" transform="rotate(${u*6} 100 100)" />`:m:e==="elegant"?z`<line x1="100" y1="12" x2="100" y2=${g?20:15} stroke=${g?"var(--af-accent)":"var(--af-ink-3)"} stroke-width=${g?1.6:.8} transform="rotate(${u*6} 100 100)" />`:z`<rect x=${g?97:99} y="6" width=${g?6:2} height=${g?24:7} fill="#111" transform="rotate(${u*6} 100 100)" />`})}
      ${n?Array.from({length:12},(u,g)=>{let b=g*30*Math.PI/180,w=e==="elegant"?72:70,$=e==="elegant"?pp[g]:String(g||12);return z`<text class="num" x=${100+w*Math.sin(b)} y=${100-w*Math.cos(b)} text-anchor="middle" dominant-baseline="central"
              font-size=${e==="elegant"?12:16} fill=${c}>${$}</text>`}):m}
      ${e==="bahnhof"?z`<g class="hand hh"><polygon points="96.2,36 103.8,36 105,122 95,122" fill=${c} /></g>
            <g class="hand mh"><polygon points="97,12 103,12 104,124 96,124" fill=${c} /></g>`:e==="punkte"?z`<g class="hand hh"><line x1="100" y1="100" x2="100" y2="52" stroke="var(--af-ink)" stroke-width="9" stroke-linecap="round" /></g>
              <g class="hand mh"><line x1="100" y1="100" x2="100" y2="26" stroke="var(--af-ink)" stroke-width="6" stroke-linecap="round" /></g>`:z`<g class="hand hh"><line x1="100" y1="112" x2="100" y2="50" stroke=${c} stroke-width=${e==="elegant"?3.2:5} stroke-linecap="round" /></g>
              <g class="hand mh"><line x1="100" y1="114" x2="100" y2="22" stroke=${c} stroke-width=${e==="elegant"?2:3.4} stroke-linecap="round" /></g>`}
      ${t?e==="bahnhof"?z`<g class="hand sh"><rect x="98.8" y="30" width="2.4" height="98" fill=${h} /><circle cx="100" cy="36" r="8.5" fill=${h} /></g>`:z`<g class="hand sh"><line x1="100" y1="122" x2="100" y2="16" stroke=${h} stroke-width="1.4" stroke-linecap="round" /></g>`:m}
      <circle cx="100" cy="100" r=${e==="bahnhof"?3:4} fill=${t?h:c} />
    </svg>`}};Ei.styles=[B,P`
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
        font-weight: calc(var(--af-clock-weight) + var(--af-clock-weight-shift, 0));
      }
    `];var Aa=" 0123456789:ABCDEFGHIJKLMNOPQRSTUVWXYZ\xC4\xD6\xDC.-+'/",mp=(i,a,e=6)=>{if(i===a)return[];let t=Aa.indexOf(i),n=Aa.indexOf(a);if(t<0||n<0)return[a];let r=[];for(let s=(t+1)%Aa.length;s!==n;s=(s+1)%Aa.length)r.push(Aa[s]);return[...r.slice(-(e-1)),a]},up=()=>matchMedia("(prefers-reduced-motion: reduce)").matches,Da=class extends $e{constructor(){super(...arguments);this.text="";this.cells=[]}disconnectedCallback(){super.disconnectedCallback(),clearInterval(this.timer),this.timer=void 0}willUpdate(){let e=[...(this.text??"").toUpperCase()];for(;this.cells.length<e.length;)this.cells.push({cur:" ",prev:" ",n:0,queue:[]});this.cells.length=e.length,e.forEach((t,n)=>{let r=this.cells[n];(r.queue.length?r.queue[r.queue.length-1]:r.cur)!==t&&(r.queue=mp(r.cur,t))}),this.cells.some(t=>t.queue.length)&&!this.timer&&this.isConnected&&(this.timer=window.setInterval(()=>this.step(),150))}step(){let e=!1;for(let t of this.cells){let n=t.queue.shift();n!==void 0&&(t.prev=t.cur,t.cur=n,t.n++,up()&&(t.prev=t.cur),e=!0)}if(!e){clearInterval(this.timer),this.timer=void 0;return}this.requestUpdate()}render(){return this.cells.map(e=>d`<span class="c ${"MW\xC4\xD6".includes(e.cur)||"MW\xC4\xD6".includes(e.prev)?"wide":""}">
        <span class="half top"><span>${e.cur}</span></span>
        <span class="half bot"><span>${e.prev}</span></span>
        ${e.n?he(e.n,d`<span class="half flip-top"><span>${e.prev}</span></span
                ><span class="half flip-bot" @animationend=${()=>this.settle(e)}><span>${e.cur}</span></span>`):m}
      </span>`)}settle(e){e.prev=e.cur,this.requestUpdate()}};Da.properties={text:{}},Da.styles=[Sa,P`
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
  `];F("af-analog",Ei);F("af-flap",Da);var gp={ink:"var(--af-ink)",muted:"var(--af-ink-2)",faint:"var(--af-ink-3)",accent:"var(--af-accent)"},Ni=(i,a)=>gp[String(i)]??(i?String(i):a),Ci=class extends Q{constructor(){super(...arguments);this.lastTime="";this.shownTime=""}digits(e,t,n){return this.ctx?.motion?.idle!=="live"||this.ctx?.still||n.length<t+e.length?e:[...e].map((r,s)=>r===n[t+s]?r:he(r,d`<span class="turn">${r}</span>`))}connectedCallback(){super.connectedCallback(),this.options.seconds&&(this.secTimer=window.setInterval(()=>this.requestUpdate(),1e3))}disconnectedCallback(){super.disconnectedCallback(),clearInterval(this.secTimer)}render(){let e=new Date,[t,n]=W(e).split(":"),r=this.options.size==="small",s=this.options.font==="sans"?"":"display",o=this.options.seconds?d`<span class="col">:</span>${String(e.getSeconds()).padStart(2,"0")}`:m;if(!r&&(this.options.style==="flap"||this.ctx?.flap&&this.options.style!=="plain"))return d`<af-flap .text=${`${t}:${n}${this.options.seconds?`:${String(e.getSeconds()).padStart(2,"0")}`:""}`}></af-flap>`;let l=`${t}:${n}`;return l!==this.shownTime&&(this.lastTime=this.shownTime,this.shownTime=l),d`<div class="clock num ${s} ${r?"small":""} ${this.options.seconds?"tick":""}" style="color:${Ni(this.options.color,"")}">
      ${this.digits(t,0,this.lastTime)}<span class="col">:</span>${this.digits(n,3,this.lastTime)}${o}
    </div>`}};Ci.styles=[B,De,P`
      :host {
        container-type: size;
      }
      .clock {
        line-height: 0.86;
        white-space: nowrap;
        /* breite Schriften (LED-Punkte, Monospace) setzen --af-wide kleiner, sonst ragt die Uhr aus der Kachel */
        font-size: min(110cqh, calc(35cqw * var(--af-wide, 1)));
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
        animation: af-tick 4s ease-in-out infinite;
        animation-play-state: var(--af-live, paused);
      }
      @keyframes af-tick {
        50% {
          opacity: calc(var(--af-colon-opacity, 0.55) * 0.62);
        }
      }
      /* klein und grau wäre er sonst kurz ganz weg */
      .clock.small .col {
        animation: none;
      }
      /* neue Minute: die geänderte Ziffer kommt weich von unten */
      .turn {
        display: inline-block;
        animation: af-turn 0.9s cubic-bezier(0.22, 0.8, 0.24, 1) both;
      }
      @keyframes af-turn {
        from {
          opacity: 0;
          transform: translateY(0.16em);
        }
      }
      @media (prefers-reduced-motion: reduce) {
        .col,
        .turn {
          animation: none;
        }
      }
    `];var Ai=class extends Q{render(){let a=new Date;if(this.options.style==="card")return d`<div class="card" style="width:100%">
        <div class="label">${a.toLocaleDateString(re(),{weekday:"long"})}</div>
        <div class="day display num">${a.getDate()}</div>
        <div class="month">${a.toLocaleDateString(re(),{month:"long",year:"numeric"})}</div>
      </div>`;let e=Number(this.options.size)||26,t=this.options.color?"":"var(--af-ink-2)";return d`<div class="date" style="font-size:${e}px;color:${Ni(this.options.color,t)}">
      ${$i(a,this.options.format==="short"?"short":"long")}
    </div>`}};Ai.styles=[B,De,P`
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
    `];var tl=i=>i>=5&&i<10?"Morgen":i>=10&&i<12?"Vormittag":i>=12&&i<14?"Mittag":i>=14&&i<18?"Nachmittag":i>=18&&i<22?"Abend":"Nacht",bp={Morgen:()=>p("Tageszeit: Morgen"),Vormittag:()=>p("Tageszeit: Vormittag"),Mittag:()=>p("Tageszeit: Mittag"),Nachmittag:()=>p("Tageszeit: Nachmittag"),Abend:()=>p("Tageszeit: Abend"),Nacht:()=>p("Tageszeit: Nacht")},vp=i=>ke()==="de"?tl(i):bp[tl(i)](),Di=class extends Q{render(){let a=new Date,e=this.options,t=a.toLocaleDateString(re(),{weekday:"long"}),n=t.charAt(0).toLocaleUpperCase(re())+t.slice(1),r=vp(a.getHours());return d`<div style="color:${Ni(e.color,"")};--n:${Math.max(n.length,r.length)}">
      <div class="day display">${n}</div>
      <div class="part display">${r}</div>
      ${e.date===!1&&!e.time?m:d`<div class="date num">
            ${e.date===!1?"":a.toLocaleDateString(re(),{day:"numeric",month:"long",year:"numeric"})}${e.date!==!1&&e.time?" \xB7 ":""}${e.time?W(a):""}
          </div>`}
    </div>`}};Di.styles=[B,De,P`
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
        color: var(--af-accent-text);
        margin-top: 0.12em;
      }
      .date {
        font-size: min(9cqh, 5.5cqw);
        color: var(--af-ink-2);
        margin-top: min(6cqh, 3cqw);
      }
    `];var al={label:"font-size: calc(16px * var(--af-fs, 1));letter-spacing:.16em;text-transform:uppercase;font-weight:500;color:var(--af-ink-3)",title:"font-size:44px;line-height:1.05",body:"font-size: calc(21px * var(--af-fs, 1));line-height:1.45;color:var(--af-ink-2)",big:"font-size:84px;line-height:1",huge:"font-size:min(62cqh, calc(165cqw / var(--n, 8)));line-height:1.05;white-space:nowrap;width:100%;text-align:center"},Li=class extends V{constructor(){super(...arguments);this.tpl=new Je(this);this.typed=0;this.typedFor=""}willUpdate(){this.tpl.set(this.hass,this.options.text)}disconnectedCallback(){super.disconnectedCallback(),clearInterval(this.typeTimer),this.typeTimer=void 0,this.typedFor=""}typewriter(e){return e!==this.typedFor&&(this.typedFor=e,this.typed=0,clearInterval(this.typeTimer),this.typeTimer=window.setInterval(()=>{this.typed++,this.typed>=this.typedFor.length&&(clearInterval(this.typeTimer),this.typeTimer=void 0),this.requestUpdate()},55)),e.slice(0,this.typed)}render(){let e=this.options,t=al[e.style]??al.body,n=this.tpl.text(e.text),r=e.style==="huge";this.toggleAttribute("huge",r);let s=[e.size&&!r?`font-size:${Number(e.size)}px`:"",e.color?`color:${Ni(e.color,"")}`:"",r?`--n:${Math.max(2,...(n??"").split(`
`).map(c=>c.length))}`:""].join(";"),o=e.font==="display"||e.style==="title"||e.style==="big"||r?"display":"";if(n===void 0)return d`<div class="wait" style="${t};${s}">…</div>`;let l=e.icon?d`${j(e.icon)} `:m;return e.markdown?d`<div style="${t};${s};width:100%">${l}${Jo(n)}</div>`:e.typewriter&&!matchMedia("(prefers-reduced-motion: reduce)").matches?d`<div class="${o}" style="${t};${s};white-space:pre-line">${l}${this.typewriter(n)}<span class="cursor">▍</span></div>`:d`<div class="${o}" style="${t};${s};white-space:pre-line">${l}${n}</div>`}};Li.styles=[B,De,el,P`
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
        color: var(--af-accent-text);
        margin-left: 0.04em;
      }
      @keyframes blink {
        50% {
          opacity: 0;
        }
      }
    `];F("af-clock",Ci);F("af-date",Ai);F("af-dayclock",Di);F("af-text",Li);var il={accent:"var(--af-accent)",cold:"var(--af-cold)",good:"var(--af-good)",alert:"var(--af-alert)",ink:"var(--af-ink)",muted:"var(--af-ink-2)"},nl=["accent","cold","good","alert","muted"],rl=(i,a=0)=>il[String(i)]??(i?String(i):il[nl[a%nl.length]]),xp=new Set(["on","home","open","true","playing","heat","cool","detected"]),yp=new Set(["off","not_home","closed","false","idle","paused","standby","clear"]),_r=i=>{let a=parseFloat(i);return Number.isFinite(a)?a:xp.has(i)?1:yp.has(i)?0:null},At=(i,a)=>{let t=(a===void 0||a===""?void 0:Number(a))??(Number.isInteger(i)||Math.abs(i)>=100?0:Math.abs(i)>=1?1:2);return i.toLocaleString(re(),{minimumFractionDigits:t,maximumFractionDigits:t})},Er=i=>i?.attributes.unit_of_measurement??"",We=36e5,wp=(i,a,e)=>{if(i.length<=a)return i;let t=i[0][0],n=i[i.length-1][0]-t||1,r=new Map;for(let[s,o]of i){let l=Math.min(a-1,Math.floor((s-t)/n*a)),c=r.get(l);c?e?r.set(l,[c[0],o,1]):r.set(l,[c[0],c[1]+o,c[2]+1]):r.set(l,[s,o,1])}return[...r.values()].map(([s,o,l])=>[s,o/l])},La=class La extends V{constructor(){super(...arguments);this.series=[];this.loadedKey="";this.loading=!1;this.failed="";this.gid=La.gid++}get ids(){let e=this.options;return(Array.isArray(e.entities)?e.entities:e.entity?[{entity:e.entity}]:[]).map(n=>typeof n=="string"?{entity:n}:n).filter(n=>!!n?.entity)}get hours(){return Math.max(1,Number(this.options.hours)||24)}get period(){return this.options.period??(this.hours>72?"day":"hour")}watched(){return this.ids.map(e=>e.entity)}connectedCallback(){super.connectedCallback(),this.timer=window.setInterval(()=>{this.load()},5*6e4)}disconnectedCallback(){super.disconnectedCallback(),clearInterval(this.timer),this.loadedKey=""}willUpdate(){let e=JSON.stringify([this.ids,this.hours,this.options.kind,this.period]);this.hass&&e!==this.loadedKey&&(this.loadedKey=e,this.load())}async load(){let e=this.hass,t=this.ids;if(!e||!t.length||this.loading)return;this.loading=!0;let n=this.options.kind??"line",r=new Date(Date.now()-this.hours*We);try{let s={},o={};if(n==="bar"||this.hours>72){let l=n==="bar"?this.period:this.hours>336?"day":"hour",c=l==="day"?Bt(r):new Date(Math.floor(r.getTime()/We)*We),h=await e.callWS({type:"recorder/statistics_during_period",statistic_ids:t.map(f=>f.entity),period:l,start_time:c.toISOString(),types:n==="bar"?["change","mean"]:["mean","state"]});for(let f of t)s[f.entity]=(h[f.entity]??[]).map(u=>[u.start,Number(n==="bar"?u.change??u.mean:u.mean??u.state)]).filter(([,u])=>Number.isFinite(u))}else{let l=await e.callWS({type:"history/history_during_period",start_time:r.toISOString(),entity_ids:t.map(c=>c.entity),minimal_response:!0,no_attributes:!0,significant_changes_only:!1});for(let c of t){let h=l[c.entity]??[];o[c.entity]=!/^(sensor|input_number|number)\./.test(c.entity),s[c.entity]=h.map(f=>[Math.max(r.getTime(),(f.lc??f.lu??0)*1e3),_r(f.s)]).filter(f=>f[1]!==null)}}this.series=t.map((l,c)=>({id:l.entity,name:l.name??oe(e,l.entity),color:rl(l.color,c),step:!!o[l.entity],points:n==="bar"?s[l.entity]:wp(s[l.entity],360,!!o[l.entity])})),this.failed=""}catch(s){this.failed=s?.message??p("Verlauf nicht verf\xFCgbar")}finally{this.loading=!1,this.requestUpdate()}}current(e){let t=O(this.hass,e);return t?_r(t.state):null}domain(e,t){let n=this.options,r=Math.min(...e),s=Math.max(...e);t&&(r=Math.min(0,r)),(!Number.isFinite(r)||!Number.isFinite(s))&&([r,s]=[0,1]),s-r<1e-9&&([r,s]=[r-1,s+1]);let o=t?0:(s-r)*.1,l=c=>c!==void 0&&c!==""&&Number.isFinite(Number(c));return[l(n.min)?Number(n.min):r-o,l(n.max)?Number(n.max):s+o]}renderLines(e){let t=e-this.hours*We,n=this.options.kind==="area",r=this.series.map(b=>{let w=this.current(b.id),$=w!==null&&this.hours<=72?[...b.points,[e,w]]:b.points;return{...b,pts:$}}),s=r.flatMap(b=>b.pts.map(([,w])=>w));if(!s.length)return d`<div class="calm">${p("Noch keine Daten im Zeitraum")}</div>`;let[o,l]=this.domain(s,!1),c=b=>(Math.min(e,Math.max(t,b))-t)/(e-t)*1e3,h=b=>300-(Math.min(l,Math.max(o,b))-o)/(l-o)*300,f=r.map((b,w)=>{if(!b.pts.length)return m;let $="";b.pts.forEach(([S,k],T)=>{let M=c(S).toFixed(1),A=h(k).toFixed(1);T===0?$+=`M${M},${A}`:b.step?$+=`H${M}V${A}`:$+=`L${M},${A}`}),c(b.pts[b.pts.length-1][0])<1e3&&($+="H1000");let _=c(b.pts[0][0]).toFixed(1),x=n||b.step?z`<path class="fill" d="${$}V300H${_}Z" fill="url(#g${this.gid}-${w})"></path>`:m;return z`<defs><linearGradient id="g${this.gid}-${w}" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stop-color="${b.color}" stop-opacity="0.3"></stop>
          <stop offset="1" stop-color="${b.color}" stop-opacity="0"></stop></linearGradient></defs>
        ${x}<path d="${$}" style="stroke:${b.color}"></path>`}),u=this.options.unit??Er(O(this.hass,this.series[0]?.id)),g=this.options.decimals;return d`<div class="plot">
        <svg class="chart-reveal" viewBox="0 0 1000 300" preserveAspectRatio="none">
          <line class="grid" x1="0" x2="1000" y1="0" y2="0"></line>
          <line class="grid" x1="0" x2="1000" y1="150" y2="150"></line>
          <line class="grid" x1="0" x2="1000" y1="300" y2="300"></line>
          ${f}
        </svg>
        ${r.map(b=>{let w=b.pts[b.pts.length-1];return w?d`<span class="chart-dot" style="left:100%;top:${(h(w[1])/3).toFixed(2)}%;--c:${b.color}"></span>`:m})}
        <span class="ylab num" style="top:0;transform:translateY(-130%)">${At(l,g)} ${u}</span>
        <span class="ylab num" style="top:100%;transform:translateY(-130%)">${At(o,g)} ${u}</span>
      </div>
      ${this.renderTimeAxis(t,e)}`}renderTimeAxis(e,t){let n=t-e,r=[1,2,3,6,12,24,48,168].map(f=>f*We),s=r.find(f=>n/f<=5)??r[r.length-1],o=[],l=new Date().getTimezoneOffset()*6e4,c=s>=24*We?Bt(new Date(e+s)).getTime():Math.ceil((e-l)/s)*s+l;for(let f=c;f<t-s*.3;f+=s)f>e+s*.15&&o.push(f);let h=f=>s>=24*We?Et(new Date(f)):W(new Date(f));return d`<div class="x">
      ${o.map(f=>d`<span style="left:${(f-e)/n*100}%">${h(f)}</span>`)}
    </div>`}renderBars(){let e=this.period,t=e==="day"?24*We:We,n=Date.now(),r=e==="day"?Math.max(1,Math.round(this.hours/24)):this.hours,s=Array.from({length:r},(g,b)=>e==="day"?Bt(new Date(n-(r-1-b)*864e5)).getTime():Math.floor(n/We)*We-(r-1-b)*We),o=(g,b)=>g.points.find(([w])=>Math.abs(w-b)<t/2)?.[1],l=this.series.flatMap(g=>s.map(b=>o(g,b)??0));if(!l.some(g=>g!==0))return d`<div class="calm">${p("Noch keine Statistik im Zeitraum")}</div>`;let[c,h]=this.domain(l,!0),f=r>30?2:r>14?4:8,u=(g,b)=>{let w=new Date(g);return e==="day"?r<=14||b%Math.ceil(r/10)===0?r<=8?Et(w):`${w.getDate()}.`:"":w.getHours()%(r>12?6:3)===0?`${w.getHours()}`:""};return d`<div class="plot" style="--gap:${f}px">
        <div class="bars">
          ${s.map((g,b)=>d`<div class="slot">
              ${this.series.map(w=>{let $=o(w,g),_=$===void 0?0:(Math.max(c,$)-c)/(h-c)*100;return d`<div class="bar grow-y ${b===r-1?"dim":""}" style="--af-j:${(b/r).toFixed(3)};height:${_}%;background:${w.color}"></div>`})}
            </div>`)}
        </div>
      </div>
      <div class="x slots" style="--gap:${f}px">${s.map((g,b)=>d`<span>${u(g,b)}</span>`)}</div>`}render(){let e=this.options,t=this.ids,n;t.length?this.failed?n=d`<div class="calm">${this.failed}</div>`:this.series.length?n=e.kind==="bar"?this.renderBars():this.renderLines(Date.now()):n=d`<div class="calm">${p("Verlauf wird geladen \u2026")}</div>`:n=d`<div class="calm">${p("Entit\xE4t w\xE4hlen")}</div>`;let r=O(this.hass,t[0]?.entity),s=r?_r(r.state):null,o=e.value!==!1&&t.length===1&&s!==null&&e.kind!=="bar",l=t.length>1?d`<div class="legend">
            ${this.series.map(h=>{let f=this.current(h.id);return d`<span><i style="background:${h.color}"></i>${h.name}${f!==null&&e.value!==!1?d` <b class="num">${At(f,e.decimals)}</b>`:m}</span>`})}
          </div>`:m,c=o||t.length>1||e.label?d`<div class="head">
            <div>
              ${e.label?d`<div class="label">${e.label}</div>`:m}
              ${o?d`<div class="now display num">${At(s,e.decimals)}<small>${e.unit??Er(r)}</small></div>`:m}
            </div>
            ${l}
          </div>`:m;return d`<div class="wrap ${e.style==="card"?"card":""}">${c}${n}</div>`}};La.styles=[B,P`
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
    `],La.gid=0;var Cr=La,Pi=class extends V{watched(){return[this.options.entity]}render(){let a=this.options,e=O(this.hass,a.entity),t=a.attribute?e?.attributes[a.attribute]:e?.state,n=parseFloat(String(t)),r=Number(a.min??0),s=Number(a.max??100),o=Number.isFinite(n),l=o?Math.min(100,Math.max(0,(n-r)/(s-r||1)*100)):0,c=(Array.isArray(a.severity)?a.severity:[]).filter(_=>_&&_.from!==""&&Number.isFinite(Number(_.from))).sort((_,x)=>Number(_.from)-Number(x.from)),h=o?c.filter(_=>n>=Number(_.from)).pop():void 0,f=rl(h?.color??a.color??"accent"),u=a.kind==="half",g=u?"M 16 100 A 84 84 0 0 1 184 100":"M 100 16 A 84 84 0 1 1 99.99 16",b=a.unit??(a.attribute?"":Er(e)),w=a.name??(e?oe(this.hass,a.entity):""),$=w?d`<div class="name">${a.icon?j(a.icon):m}${w}</div>`:m;return d`<div class="wrap ${u?"half":""} ${a.style==="card"?"card":""}">
      <div class="dial">
        <svg viewBox=${u?"0 0 200 108":"0 0 200 200"} preserveAspectRatio="xMidYMid meet">
          <path class="track" d=${g} pathLength="100" stroke-width="12"></path>
          <path class="val ring-sweep" d=${g} pathLength="100" stroke-width="12" style="stroke:${f};stroke-dasharray:${l} 100;${l?"":"opacity:0"}"></path>
        </svg>
        <div class="center">
          <div class="v display num">${o?At(n,a.decimals):"\u2013"}${o&&b?d`<small>${b}</small>`:m}</div>
          ${u?m:$}
        </div>
      </div>
      ${u?d`<div class="range"><span class="num">${At(r,0)}</span><span class="num">${At(s,0)}</span></div>
            ${$}`:m}
    </div>`}};Pi.styles=[B,P`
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
    `];var Hi=class extends V{constructor(){super(...arguments);this.urlTpl=new Je(this);this.capTpl=new Je(this);this.tick=0;this.resolved=new Map;this.failed=!1}shouldUpdate(e){if(e.size===1&&e.has("hass")&&this.options.entity&&!this.options.url){let t=e.get("hass"),n=this.options.entity;return t?.states[n]?.attributes.entity_picture!==this.hass?.states[n]?.attributes.entity_picture}return super.shouldUpdate(e)}connectedCallback(){super.connectedCallback(),this.restartTimer()}disconnectedCallback(){super.disconnectedCallback(),clearInterval(this.timer)}restartTimer(){clearInterval(this.timer);let e=Number(this.options.refresh)||0;e>0&&(this.timer=window.setInterval(()=>{this.tick++,this.requestUpdate()},Math.max(5,e)*1e3))}willUpdate(e){e.has("options")&&this.restartTimer(),this.urlTpl.set(this.hass,this.options.url),this.capTpl.set(this.hass,this.options.caption),this.pick()}async pick(){let e=this.options,t;if(e.url?(t=this.urlTpl.text(e.url)?.trim(),t?.startsWith("\u26A0")&&(t=void 0)):e.entity&&(t=O(this.hass,e.entity)?.attributes.entity_picture),!t){this.wanted=void 0;return}if(t.startsWith("media-source://")){let s=this.resolved.get(t);if(s&&Date.now()-s.at<45*6e4)t=s.url;else if(this.hass){let o=t;try{let l=await this.hass.callWS({type:"media_source/resolve_media",media_content_id:o,expires:3600});this.resolved.set(o,{url:l.url,at:Date.now()}),t=l.url}catch{this.failed=!0,this.requestUpdate();return}}}let n=this.tick&&!t.includes("authSig")?`${t}${t.includes("?")?"&":"?"}_wb=${this.tick}`:t;if(n===this.wanted)return;this.wanted=n;let r=new Image;r.onload=()=>{this.wanted===n&&(this.shown=n,this.failed=!1,this.requestUpdate())},r.onerror=()=>{this.wanted===n&&(this.failed=!this.shown,this.requestUpdate())},r.src=n}render(){let e=this.options,t=e.caption?this.capTpl.text(e.caption):"";this.style.setProperty("--fit",e.fit==="contain"?"contain":"cover"),this.style.setProperty("--r",`${Number(e.radius??28)}px`);let n=!e.url&&!e.entity?p("Bild-Link oder Entit\xE4t w\xE4hlen"):this.failed?p("Bild nicht ladbar"):"";return d`${this.shown?d`<img src=${this.shown} alt="" @error=${r=>r.target.style.visibility="hidden"} />`:d`<div class="ph">${n}</div>`}
    ${t?d`<div class="cap">${t}</div>`:m}`}};Hi.styles=[B,P`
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
    `];F("af-chart",Cr);F("af-gauge",Pi);F("af-image",Hi);var kp=10*6e4,Ar=new Map,sl=()=>new Date().toDateString(),$p=(i,a,e)=>{let t=[a,e.language??"",e.source??""].join("|"),n=Ar.get(t);if(n?.pending)return n.pending;if(n&&n.day===sl()&&(n.data||Date.now()-n.at<kp))return Promise.resolve(n.data);let r=i.callWS({type:"ambiframe/daily",kind:a,...e}).catch(()=>null).then(s=>{let o=s??n?.data??null;return Ar.set(t,{day:s?sl():n?.day??"",at:Date.now(),data:o}),o});return Ar.set(t,{day:n?.day??"",at:n?.at??0,data:n?.data??null,pending:r}),r},Na=class extends V{constructor(){super(...arguments);this.data=null;this.loaded=!1}get kind(){return this.options.kind==="quote"?"quote":"article"}connectedCallback(){super.connectedCallback(),this.timer=window.setInterval(()=>{this.load()},60*6e4)}disconnectedCallback(){super.disconnectedCallback(),clearInterval(this.timer)}shouldUpdate(e){return!(e.size===1&&e.has("hass"))||!this.loaded}willUpdate(e){this.hass&&(!this.loaded||e.has("options"))&&(this.loaded=!0,this.load())}async load(){if(!this.hass)return;let e=this.options,t=await $p(this.hass,this.kind,this.kind==="quote"?{source:e.source||void 0}:{language:e.language||void 0});(t||!this.data)&&(this.data=t),this.requestUpdate()}label(e){return this.options.label===!1?m:d`<div class="label">${this.options.label??e}</div>`}render(){let e=this.data;if(!e)return d`<div class="calm">${this.loaded?p("Wird geladen \u2026"):""}</div>`;if(this.kind==="quote"){let n=e.text.length>220?34:e.text.length>120?40:46;return d`<div class="quote" style="--q:${n}px">
        ${this.label(e.period==="week"?p("Zitat der Woche"):p("Zitat des Tages"))}
        <div class="mark display">“</div>
        <div class="q display">${e.text}</div>
        ${e.author?d`<div class="who">${e.author}</div>`:m}
      </div>`}let t=this.options.image===!1?"":e.image;return d`<div class="art">
      <div class="body">
        ${this.label(p("Artikel des Tages \xB7 Wikipedia"))}
        <div class="title display">${e.title}</div>
        <div class="text">${e.text}</div>
      </div>
      ${t?d`<div class="pic" style="background-image:url('${t}')"></div>`:m}
    </div>`}};Na.properties={...V.properties,data:{state:!0}},Na.styles=[B,P`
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
        color: var(--af-accent-text);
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
    `];F("af-daily",Na);var Pa=i=>{let a=/-360-(\d{1,2})x(\d{1,2})\.\w+(?:[?#].*)?$/.exec(String(i??""));return a&&+a[1]&&+a[2]?[+a[1],+a[2]]:void 0},Mp=(i,a,e)=>{let t=((a-i)%e+e)%e;return t>e/2?t-e:t},Sp=7e3,Tp=globalThis.HTMLElement??class{},Dr=class extends Tp{constructor(){super(...arguments);this.raf=0;this.wait=0;this.run=0}set scene(e){let t=this.now;this.now=e,t?.src!==e.src&&(this.at=void 0),this.isConnected&&(t?.src!==e.src||t.frame!==e.frame||t.lively&&!e.lively)&&this.go()}connectedCallback(){this.now&&this.go()}disconnectedCallback(){this.halt(),this.at=void 0}halt(){this.run++,cancelAnimationFrame(this.raf),clearTimeout(this.wait),this.sheet?.close(),this.sheet=void 0,this.removeAttribute("turning")}async go(){this.halt();let e=this.run,{src:t,frame:n,lively:r}=this.now,s=Pa(t);if(!s)return;let o=s[0]*s[1],l=Math.min(Math.max(0,n),o-1),c=r&&!document.hidden&&!matchMedia("(prefers-reduced-motion: reduce)").matches,h=this.at===void 0,f=h?0:this.at,u=h&&!l?o:Mp(f,l,o);this.toggleAttribute("turning",c&&!!u&&(!h||!!l));let g=new Image;g.src=t;try{await g.decode();let b=await createImageBitmap(g);if(e!==this.run)return b.close();this.sheet=b}catch{return this.removeAttribute("turning")}if(!c||!u)return this.draw(l,s),this.halt();this.draw(f,s),this.wait=window.setTimeout(()=>{let b=Math.max(900,Math.abs(u)/o*Sp),w=performance.now(),$=()=>{let _=Math.min(1,(performance.now()-w)/b),x=Math.round(f+u*(1-Math.cos(Math.PI*_))/2);this.draw((x%o+o)%o,s),_<1?this.raf=requestAnimationFrame($):this.halt()};$()},h?1200:0)}draw(e,[t,n]){let r=this.sheet,[s,o]=[Math.floor(r.width/t),Math.floor(r.height/n)],l=this.querySelector("canvas");if(l&&this.at===e&&l.width===s)return;l||this.append(l=document.createElement("canvas")),(l.width!==s||l.height!==o)&&Object.assign(l,{width:s,height:o}),this.at=e;let c=l.getContext("2d");c.clearRect(0,0,s,o),c.drawImage(r,e%t*s,Math.floor(e/t)*o,s,o,0,0,s,o)}};F("af-turntable",Dr);var ol='<path d="M12 10.500c-1.600-2-1.600-5.500.6-6 2.200-.3 2.600 2.800.8 6M13.300 12.700c2.500-.4 5.500 1.300 4.900 3.500-.7 2.100-3.600 1-5.500-2.200M10.700 12.800c-.9 2.400-3.900 4.200-5.500 2.600-1.400-1.700 1-3.700 4.700-3.800"/><circle cx="12" cy="12" r="1.500"/>',ll='<rect x="4" y="3" width="16" height="18" rx="2"/><path d="M4 7h16M7 5h2"/><circle cx="12" cy="14" r="4.700"/>',dl={fan:`<circle cx="12" cy="12" r="9.300"/><g class="dv-turn">${ol}</g>`,heatpump:`<rect x="2.500" y="4" width="19" height="15" rx="2"/><path d="M5.500 19v2M18.500 19v2M17.500 8v7"/><g transform="translate(-2 -.500)"><circle cx="12" cy="12" r="5.300"/><g class="dv-turn"><g transform="translate(5.400 5.400) scale(.55)">${ol}</g></g></g>`,radiator:'<path d="M4 10.500h16M4 18.500h16M6 9v11M10 9v11M14 9v11M18 9v11"/><g class="dv-rise"><path d="M8 6.500q-1.200-1.200 0-2.300t0-2.300"/></g><g class="dv-rise d2"><path d="M12 6.500q-1.200-1.200 0-2.300t0-2.300"/></g><g class="dv-rise d3"><path d="M16 6.500q-1.200-1.200 0-2.300t0-2.300"/></g>',flame:'<g class="dv-flame"><path d="M12 2.800c.6 3.600 6 6 6 11.200a6 6 0 0 1-12 0c0-2.600 1.500-4.200 2.600-5.600.3 1.500 1 2.300 1.900 2.700C10.200 8 10.600 5 12 2.800z"/></g><g class="dv-flame d2"><path d="M12 13.500c.3 1.500 2 2 2 3.800a2 2 0 0 1-4 0c0-1.700 1.600-2.200 2-3.800z"/></g>',bulb:'<path d="M9.500 17.500h5M10.300 20.500h3.400"/><path class="dv-glow" d="M12 5a5 5 0 0 0-3 9c.6.5 1 1.200 1 2v0h4v0c0-.8.4-1.500 1-2a5 5 0 0 0-3-9z"/><g class="dv-blink dv-rays"><path d="M12 1.500v1.200M4 9.500h1.200M18.800 9.500H20M6 3.800l.9.900M18 3.800l-.9.900"/></g>',plug:'<path d="M9 3v5M15 3v5M6.500 8h11v3a5.500 5.500 0 0 1-11 0zM12 16.500V21"/><g class="dv-blink dv-rays"><path d="M12.700 9.200l-1.700 2.300h2l-1.700 2.300"/></g>',tv:'<rect class="dv-glow dv-flicker" x="2.500" y="4.500" width="19" height="12.500" rx="1.800"/><path d="M8.500 20.500h7M12 17v3.500"/>',speaker:'<path d="M4.500 9.500h3.500l4.500-4v13l-4.500-4H4.500z"/><g class="dv-blink"><path d="M16 9a4.500 4.500 0 0 1 0 6"/></g><g class="dv-blink d2"><path d="M18.500 6.500a8 8 0 0 1 0 11"/></g>',coffee:'<path d="M4.500 10h12v6a4 4 0 0 1-4 4h-4a4 4 0 0 1-4-4zM16.500 11.500h1.500a2.300 2.300 0 0 1 0 4.700h-1.500"/><g class="dv-rise"><path d="M8.500 7.500q-1.200-1.200 0-2.300t0-2.300"/></g><g class="dv-rise d2"><path d="M12.500 7.500q-1.200-1.200 0-2.300t0-2.300"/></g>',dishwasher:'<rect x="4" y="3" width="16" height="18" rx="2"/><path d="M4 7h16M7 5h.01M10 5h.01"/><path d="M8.500 18.500h7"/><g class="dv-swing"><path d="M8 11.500h8M12 11.500v2"/></g><g class="dv-fall"><path d="M8.500 13.500v1M12 14.500v1M15.500 13.500v1"/></g>',washer:`${ll}<g class="dv-turn2"><path d="M8.300 14.600q1.900-1.500 3.700 0t3.700 0"/></g>`,dryer:`${ll}<g class="dv-turn2"><path d="M12 10.500q2.500 1.700 0 3.500t0 3.500"/></g>`,oven:'<rect x="4" y="3" width="16" height="18" rx="2"/><path d="M4 7.500h16M7 5.300h.01M10 5.300h.01M17 5.300h.01"/><rect x="7" y="10.500" width="10" height="7" rx="1"/><g class="dv-blink dv-rays"><path d="M9 15.500q.8-1.300 0-2.500M12 15.500q.8-1.300 0-2.500M15 15.500q.8-1.300 0-2.500"/></g>',sprinkler:'<path d="M12 21v-8M9 21h6M10 13h4"/><g class="dv-blink dv-rays"><path d="M10 11Q8 6.500 3.500 8.500M14 11q2-4.500 6.500-2.500"/></g><g class="dv-blink d2 dv-rays"><path d="M11 10.500Q10 4 6 3.800M13 10.500q1-6.500 5-6.700"/></g>',mower:'<g class="dv-drive"><path d="M3 16v-2.500q0-5 6-5h5.500q5 0 6.500 5V16z"/><path d="M8 8.500q1.500-2.500 4-2.500h1"/><circle cx="7.500" cy="16.500" r="2.500"/><circle cx="17.500" cy="17" r="2"/></g><path d="M2 21l1-1.800 1 1.800M20 21l1-1.800 1 1.800M6 21h12"/>',pool:'<path d="M8 14V5.500A2.300 2.300 0 0 1 12.500 5M15 14V5.500A2.300 2.300 0 0 1 19.500 5M8 8.500h7M8 11.500h7"/><g class="dv-wave"><path d="M2 17q2-1.700 4 0t4 0 4 0 4 0 4 0"/></g><g class="dv-wave d2"><path d="M2 20.500q2-1.700 4 0t4 0 4 0 4 0 4 0"/></g>',air:'<rect x="6" y="9" width="12" height="12" rx="2"/><path d="M9 13h6M9 16h6"/><g class="dv-rise"><path d="M9 6.500q-1-1 0-2t0-2"/></g><g class="dv-rise d2"><path d="M12 6.500q-1-1 0-2t0-2"/></g><g class="dv-rise d3"><path d="M15 6.500q-1-1 0-2t0-2"/></g>',bell:'<g class="dv-ring"><path d="M6 16.500V11a6 6 0 0 1 12 0v5.500l1.500 1.800h-15z"/><path d="M10 20.500a2.100 2.100 0 0 0 4 0"/></g>',smoke:'<circle cx="12" cy="13" r="8"/><circle cx="12" cy="13" r="3"/><g class="dv-blink dv-rays"><path d="M4.500 4.500L3 3M12 2.800V1M19.500 4.500L21 3"/></g>',leak:'<path d="M4 5h9a4 4 0 0 1 4 4v1.500M4 9h8a1 1 0 0 1 1 1v.5M12 10.500h6"/><g class="dv-fall"><path d="M15 13.500s1.700 1.900 1.700 3a1.700 1.700 0 0 1-3.400 0c0-1.100 1.700-3 1.700-3z"/></g>',motion:'<path d="M12 12h.01" stroke-width="2.400"/><g class="dv-blink"><path d="M8.600 8.600a4.800 4.800 0 0 0 0 6.800M15.400 8.600a4.800 4.800 0 0 1 0 6.800"/></g><g class="dv-blink d2"><path d="M5.600 5.600a9 9 0 0 0 0 12.800M18.400 5.600a9 9 0 0 1 0 12.800"/></g>',cam:'<path d="M3.500 7.500h3l1.800-2.500h7.400l1.800 2.500h3v12h-17z"/><circle cx="12" cy="13" r="3.600"/><g class="dv-blink"><path d="M18 10h.01" stroke-width="2.600"/></g>',tree:'<path d="M12 3l4 5h-2l4 5h-2.500l3.500 5H5l3.500-5H6l4-5H8zM12 18v3"/><g class="dv-blink dv-rays"><path d="M12 8h.01M14 15.500h.01" stroke-width="2.400"/></g><g class="dv-blink d2 dv-rays"><path d="M10.500 12h.01M9 16h.01" stroke-width="2.400"/></g>',turbine:'<path d="M12 10l-1 11h2z"/><g class="dv-turn" style="transform-origin:12px 8.500px"><path d="M12 8.500V1.500M12 8.500l6 3.500M12 8.500L6 12"/></g><circle cx="12" cy="8.500" r="1.100"/>',charger:'<rect x="4" y="3" width="10" height="18" rx="2"/><path d="M2.500 21h13M14 9h2a2 2 0 0 1 2 2v5a1.700 1.700 0 0 0 3.400 0V9L19 6.500"/><g class="dv-blink dv-rays"><path d="M9.700 7l-2.200 4h3l-2.200 4"/></g>',pump:'<circle cx="12" cy="12" r="6.500"/><path d="M1.500 12h4M18.500 12h4"/><g class="dv-turn"><path d="M10 8.500l5 3.500-5 3.500z"/></g>'},zp=[["heatpump",/heat-pump|hvac|air-conditioner/],["radiator",/radiator|heating-coil|underfloor/],["flame",/^fire(place)?($|-(?!work|truck|ext|hydrant|alert))|water-boiler|gas-burner|campfire/],["fan",/(^|-)fan($|-)/],["tree",/pine-tree|string-lights/],["bulb",/bulb|^lamp|ceiling-light|floor-lamp|desk-lamp|chandelier|track-light|wall-sconce|outdoor-lamp|led-strip|spotlight/],["charger",/ev-station|ev-plug/],["plug",/power-(plug|socket)/],["dishwasher",/dishwasher/],["washer",/washing-machine/],["dryer",/tumble-dryer/],["oven",/stove|oven|microwave/],["coffee",/coffee/],["mower",/mower/],["sprinkler",/sprinkler|watering-can/],["pool",/(^|-)pool|hot-tub/],["pump",/pump(?!k)/],["air",/air-purifier|air-humidifier/],["turbine",/wind-turbine|wind-power/],["smoke",/smoke-detector/],["leak",/pipe-leak|water-alert/],["tv",/television/],["speaker",/speaker|soundbar/],["cam",/cctv|camera|webcam|doorbell-video/],["bell",/(^|-|door)bell($|-)/],["motion",/motion-sensor|walk$/]],_p=new Set(["bulb","plug","tv","speaker","washer","dryer","bell","cam","motion","leak"]),Lr=(i="")=>_p.has(i)?i:i.startsWith("mdi:")&&!i.endsWith("-off")?zp.find(([,a])=>a.test(i.slice(4)))?.[0]:void 0,cl=new Set(["on","open","opening","playing","heating","cooling","drying","fan","cleaning","mowing","running","run","active","charging","recording","streaming","detected","printing"]),pl=(i,a=i?.state,e=i?.attributes.unit_of_measurement)=>{if(!i)return!1;let t=i.attributes.hvac_action;if(t)return cl.has(t)||t==="preheating";let n=Number(a);return a!==""&&a!=null&&Number.isFinite(n)?e==="W"?n>=5:e==="kW"?n>=.005:["l/min","L/min","m\xB3/h","L/h","rpm"].includes(String(e))&&n>0:cl.has(String(a))},Ii=i=>Math.max(.35,Math.min(1.3,1.3/(1+Math.max(0,i)/1500))),at=(i,a,e=1)=>z`<svg class="ic sc sc-dev dv-${i} ${a?"sc-on":""}" style="--sc-t:${e.toFixed(2)}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${Qe(dl[i])}</svg>`,Vt=i=>!!i&&i in dl,Kt=i=>Lr(i.icon)??(/spül|dish/i.test(i.name??"")?"dishwasher":/ofen|oven|backen/i.test(i.name??"")?"oven":/kaffee|coffee/i.test(i.name??"")?"coffee":void 0);var Ne=(i,a)=>z`<svg class="ic sc ${i}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${a}</svg>`,Ke=i=>Math.max(0,Math.min(1,i)),Ge=(i=new Date,a=!1)=>{let e=new Date(i);return e.setDate(i.getDate()-1),d`${he(i.toDateString(),Ne("sc-cal",z`<rect x="3.5" y="5" width="17" height="15.5" rx="2"/><path d="M3.5 10h17M8 3v4M16 3v4"/>
        <text class="sc-day" x="12" y="18.2">${i.getDate()}</text>
        ${a?z`<path class="sc-fold" d="M20.5 16v2.500a2 2 0 0 1-2 2H16z"/>`:m}
        <g class="sc-leaf"><path d="M3.500 10h17v8.500a2 2 0 0 1-2 2h-13a2 2 0 0 1-2-2z"/><text x="12" y="18.2">${e.getDate()}</text></g>`))}`},Ep=()=>Ne("sc-open-lid",z`<path class="sc-lid" d="M4.500 6.500h15M9.500 6.500V4h5v2.500"/><path d="M6.500 6.500l1 14h9l1-14M10 10.500v6M14 10.500v6"/>`),ml=i=>Ne(`sc-check ${i?"sc-now":""}`,z`<path d="M5 12.800l4.800 4.700L19 7.500" pathLength="1" stroke-width="3"/>`),Dt=()=>Ne("sc-check",z`<circle cx="12" cy="12" r="9" pathLength="1"/><path d="M8 12.300l2.700 2.700L16 9.700" pathLength="1"/>`),Ha=(i,a)=>Ne(`sc-batt ${a?"sc-low":""}`,z`<rect x="7" y="5" width="10" height="16" rx="2"/><path d="M10 5V3h4v2"/>
      <svg x="8.500" y="6.500" width="7" height="13" viewBox="0 0 7 13"><g class="sc-level" style="transform:translateY(${((1-Ke(i/100))*12).toFixed(1)}px)"><path class="sc-wave" d="M-7 .6q1.750-1.300 3.500 0t3.500 0 3.500 0 3.500 0V14H-7z"/></g></svg>`),Pr=()=>z`${le("euro","sc sc-coin")}`,Ia=i=>Ne(`sc-bars ${i?"":"sc-paused"}`,z`<rect x="3" y="9" width="3" height="11" rx="1"/><rect x="8" y="4" width="3" height="16" rx="1"/><rect x="13" y="11" width="3" height="9" rx="1"/><rect x="18" y="6" width="3" height="14" rx="1"/>`),Hr=i=>z`<svg class="sc sc-vinyl ${i?"":"sc-paused"}" viewBox="0 0 100 100" width="78%" height="78%" aria-hidden="true">
  <g class="sc-disc"><circle cx="50" cy="50" r="48" fill="#17181b"/><g fill="none" stroke="#fff" stroke-opacity=".13"><circle cx="50" cy="50" r="42"/><circle cx="50" cy="50" r="36"/><circle cx="50" cy="50" r="30"/><circle cx="50" cy="50" r="24"/></g>
  <path d="M50 50L20 12A48 48 0 0 1 40 3zM50 50L80 88A48 48 0 0 1 60 97z" fill="#fff" fill-opacity=".12"/>
  <circle cx="50" cy="50" r="17" style="fill:var(--af-accent)"/><path d="M42 44h16" stroke="#fff" stroke-opacity=".7" stroke-width="2"/><circle cx="50" cy="50" r="2.500" fill="#17181b"/></g></svg>`,hl=i=>i==="on"||i==="open"||i==="opening",we=(i,a,e=a?.state,t=a?.attributes.unit_of_measurement)=>{let n=i?pt[i]??i:"",r=parseFloat(String(e));if(n==="calendar"&&!a)return Ge();if(n==="bin"&&!a)return Ep();if(n==="check"&&!a)return Dt();if(n==="thermo"&&Number.isFinite(r)&&/^°?[CF]?$/.test(String(t??""))){let o=String(t??"").includes("F")?(r-32)*5/9:r;return Ne("sc-temp",z`<path d="M10 14.500V5a2 2 0 0 1 4 0v9.500a4 4 0 1 1-4 0z"/><circle class="sc-bulb" cx="12" cy="18" r="2.100"/><rect class="sc-merc" x="11.200" y="5.500" width="1.600" height="12.500" style="--l:${(.12+.88*Ke((o+10)/50)).toFixed(2)}"/>`)}if(n==="drop"&&r>=65&&r<=100&&(t==="%"||a?.attributes.device_class==="humidity"))return Ne("sc-damp",z`<path d="M12 3.500s6 6.400 6 10.500a6 6 0 0 1-12 0c0-4.100 6-10.500 6-10.500z"/><circle class="sc-drip" cx="12" cy="21" r="1.300"/>`);if(n==="solar"&&Number.isFinite(r)&&(t==="W"||t==="kW"))return Rr(t==="kW"?r*1e3:r);if(n==="battery"&&Number.isFinite(r)&&t==="%")return Ha(r,r<21);if(a&&(n==="door"||n==="window")&&["on","off","open","closed","opening","closing"].includes(a.state)){let o=hl(a.state)?"sc-open":"";return n==="door"?Ne(`sc-door ${o}`,z`<path d="M6 21V3.500h12V21M4 21h16"/><g class="sc-wing"><path d="M6 3.500h12V21H6z"/><path d="M14.500 12.500h.01" stroke-width="2.200"/></g>`):Ne(`sc-window ${o}`,z`<rect x="5" y="3" width="14" height="18" rx="1.500"/><path d="M12 3v18M5 12h7"/><g class="sc-wing"><path d="M12 3h5.500a1.500 1.500 0 0 1 1.500 1.500v15a1.500 1.500 0 0 1-1.500 1.500H12zM12 12h7"/></g>`)}if(a&&(n==="lock"||n==="unlock")&&["on","off","locked","unlocked","locking","unlocking","open"].includes(a.state)){let o=hl(a.state)||a.state.startsWith("unlock");return Ne(`sc-lock ${o?"sc-open":""}`,z`<rect x="5" y="10.500" width="14" height="10" rx="2"/><path class="sc-bow" d="M8 10.500V8a4 4 0 0 1 8 0v2.500"/>`)}if(a?.entity_id?.startsWith("cover.")&&/shutter|blinds|garage|curtain/.test(i??"")&&a.attributes.device_class!=="awning"){let o=a.attributes.current_position??(a.state==="closed"||a.state==="closing"?0:a.state==="open"||a.state==="opening"?100:null);if(o!=null)return Ir(Number(o),a.attributes.device_class==="garage"||/garage/.test(i??""))}let s=Lr(i)??(n==="thermo"&&a?.attributes.hvac_action==="heating"?"radiator":void 0);return a&&Vt(s)?at(s,pl(a,e,t),t==="W"||t==="kW"?Ii(t==="kW"?r*1e3:r):1):j(i)},Ir=(i,a=!1)=>{let e=-15*Ke(i/100);return a?Ne("sc-cover",z`<path d="M3 21V9l9-5.500L21 9v12"/><svg x="6" y="10.500" width="12" height="10.500" viewBox="6 10.500 12 10.500"><g class="sc-slats" style="transform:translateY(${(e*.7).toFixed(1)}px)"><path d="M6.700 11v11M17.300 11v11M6 13.500h12M6 16.500h12M6 19.500h12"/></g></svg>`):Ne("sc-cover",z`<rect x="4" y="3.500" width="16" height="17" rx="1.500"/><path d="M4 6h16"/><svg x="4.800" y="6" width="14.400" height="13.800" viewBox="4.800 6 14.400 13.800"><g class="sc-slats" style="transform:translateY(${e.toFixed(1)}px)"><path d="M4 9.200h16M4 12.400h16M4 15.600h16M4 18.800h16"/></g></svg>`)},Rr=i=>z`<svg class="ic sc sc-pv ${i>=5?"sc-on":""}" style="--sc-t:${Ii(i).toFixed(2)}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
  <path d="M3.500 18l2-8h13l2 8z"/><path d="M4.600 14h14.800M9.200 10l-.9 8M14.800 10l.9 8"/><path class="sc-gleam" d="M5.700 10.500h2l-2 7h-2z" fill="currentColor" stroke="none"/><path class="sc-rays" d="M12 2.800v2.400M7.400 4.300l1.100 1.600M16.600 4.300l-1.100 1.600"/></svg>`,ul=(i,a,e)=>{let t=i>=5,n=Number(a?.attributes.elevation??35),r=Number(a?.attributes.azimuth??150),s=a?n>-2:!0,o=22+96*Ke((r-80)/200),l=44-28*Ke(n/60);return z`<svg class="sc sc-house sc-pv ${t?"sc-on":""}" style="--sc-t:${Ii(i).toFixed(2)};--sc-way:52px" viewBox="0 0 240 120" aria-hidden="true">
    ${s?z`<circle class="sc-sun" cx=${o.toFixed(1)} cy=${l.toFixed(1)} r="8"/><circle class="sc-corona" cx=${o.toFixed(1)} cy=${l.toFixed(1)} r="13" stroke-dasharray="1 7.170"/>`:z`<path d="M46 14a11 11 0 1 0 11 15 9 9 0 0 1-11-15z"/>`}
    ${t&&s?z`<path class="sc-beam" d="M${(o+17).toFixed(1)} ${(l+5).toFixed(1)}L138 46"/>`:m}
    <path d="M4 114h232"/><path d="M116 62v52h88V62M108 66l24-36h56l24 36z"/>
    <path class="sc-panel" d="M126 58l13-20h42l13 20z"/><path d="M132.500 48h55M150 38l-5 20M170 38l5 20" stroke-width="1.200"/>
    <svg x="126" y="38" width="68" height="20" viewBox="126 38 68 20"><path class="sc-gleam" d="M136 38h7l-10 20h-7z"/></svg>
    <rect class=${t?"sc-lamp":""} x="128" y="78" width="18" height="16" rx="1"/><path d="M137 78v16M172 114V82h18v32M186 98h.01"/>
    ${t?z`<path class="sc-current" d="M160 60v32"/>`:m}
    ${e==null?m:z`<rect x="212" y="78" width="18" height="36" rx="3"/><rect class="sc-store" x="215" y=${(111-30*Ke(e/100)).toFixed(1)} width="12" height=${(30*Ke(e/100)).toFixed(1)} rx="1.500"/>`}
  </svg>`},Cp={auto:[7,142,953,393],tuer:[312,181,287,282],haube:[133,167,750,236],heck:[25,47,620,329]},Nr=i=>new URL(`./car/${i}.webp`,import.meta.url).href,Ri=(i,a="")=>{let[e,t,n,r]=Cp[i];return z`<g class=${a}><mask id="car-${i}" maskUnits="userSpaceOnUse" x=${e} y=${t} width=${n} height=${r}><image href=${Nr(`${i}-maske`)} x=${e} y=${t} width=${n} height=${r}/></mask>
    <rect class="sc-paint" x=${e} y=${t} width=${n} height=${r} mask="url(#car-${i})"/><image href=${Nr(i)} x=${e} y=${t} width=${n} height=${r}/></g>`},fl=i=>z`<g transform="matrix(${i})"><image class="sc-spoke" href=${Nr("felge")} x="-100" y="-100" width="200" height="200"/></g>`,gl=i=>z`<g class="sc-air ${i==="cool"?"sc-cool":""}"><path d="M330 124q-14-11 0-24t0-24"/><path d="M400 120q-14-11 0-24t0-24"/><path d="M470 124q-14-11 0-24t0-24"/></g>`,bl=z`<rect class="sc-post" x="-118" y="214" width="84" height="252" rx="18"/><rect class="sc-screen" x="-103" y="232" width="54" height="86" rx="9"/><rect class="sc-cell" x="-97" y="238" width="42" height="74" rx="5"/><path class="sc-bolt" d="M-72 252l-16 27h11l-5 21 18-28h-11z"/>`,vl=i=>{let a=/^\s*(\d+(?:\.\d+)?)\s*%?\s*[,;/ ]\s*(\d+(?:\.\d+)?)\s*%?\s*$/.exec(String(i??""));return a&&+a[1]<=100&&+a[2]<=100?[+a[1],+a[2]]:void 0},Or=(i,{pct:a,plugged:e,charging:t,driving:n,air:r},s,o=0,l=!1)=>{let[c,h]=s??[12,60],f=s?`M-7 72C-7 118 ${c-16} 124 ${c-5} 106S${c-7} ${h+12} ${c} ${h}`:`M-7 72C-7 104 -1 100 1 84S6 ${h} ${c} ${h}`;return d`<div class="own sc ${e?"plugged":""} ${s?"front":""} ${n?"sc-go":""}" style="--l:${Ke((a??0)/100).toFixed(2)}">
    ${Pa(i)?d`<af-turntable .scene=${{src:i,frame:o,lively:l}}></af-turntable>`:d`<img src=${i} alt="" />`}
    ${e?d`<svg class="sc sc-auto post" viewBox="-118 214 84 252" aria-hidden="true">${bl}</svg>
          <svg class="sc sc-auto wire" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true"><path class="sc-cable" d=${f} />${t?z`<path class="sc-flow" d=${f}/>`:m}</svg>`:m}
    ${r?d`<svg class="sc sc-auto air" viewBox="310 70 180 60" aria-hidden="true">${gl(r)}</svg>`:m}
  </div>`},xl=({pct:i,plugged:a,charging:e,driving:t,air:n,open:r,color:s})=>{let[o,l]=[a?-130:0,t?1100:965],[c,h]=[r?.trunk?40:n?62:134,t?600:540],f="M-34 330C10 330-6 452 36 452S66 287 108 287";return z`<svg class="sc sc-auto ${t?"sc-go":""}" viewBox="${o} ${c} ${l-o} ${h-c}" preserveAspectRatio="xMinYMid meet" aria-hidden="true"
  style="--l:${Ke((i??0)/100).toFixed(2)};${s?`--sc-paint:${s};`:""}">
  ${t?z`<defs><linearGradient id="car-beam"><stop offset="0" stop-color="#ffe9a8" stop-opacity=".7"/><stop offset="1" stop-color="#ffe9a8" stop-opacity="0"/></linearGradient></defs><path class="sc-speed" d="M0 484L1095 599"/>`:m}
  <g class="sc-shell">${Ri("auto")}</g>
  ${fl("0.4768 0.0467 0.0045 0.5765 167.8 397.5")}${fl("0.5293 0.0518 -0.0019 0.6067 635.3 443.3")}
  <g class="sc-shell">${r?.trunk?Ri("heck","sc-flap"):m}${r?.door?Ri("tuer","sc-flap"):m}${r?.hood?Ri("haube","sc-flap"):m}</g>
  ${t?z`<path d="M775 352L1095 330V470L790 374z" fill="url(#car-beam)"/>`:m}
  ${a?z`${bl}
      <path class="sc-cable" d=${f}/>${e?z`<path class="sc-flow" d=${f}/>`:m}<circle class="sc-plug" cx="108" cy="287" r="9"/>`:m}
  ${n?gl(n):m}
</svg>`},yl=(i,a)=>{let e=52*Ke(i/100),t="M39 80C32 68 34 60 41 52C46 46 45 38 40 28H60C55 38 54 46 59 52C66 60 68 68 61 80z";return z`<svg class="sc sc-print ${a?"sc-run":""}" viewBox="4 4 92 92" aria-hidden="true">
    <path d="M16 86V8h68v78"/><rect x="8" y="86" width="84" height="8" rx="3"/><path d="M27 81.500h46"/>
    <path class="sc-ghost" d=${t}/>
    ${e>0?z`<svg x="28" y=${(80-e).toFixed(1)} width="44" height=${e.toFixed(1)} viewBox="28 ${(80-e).toFixed(1)} 44 ${e.toFixed(1)}"><path class="sc-part" d=${t}/></svg>`:m}
    <g class="sc-gantry" style="transform:translateY(${(80-e).toFixed(1)}px)"><path d="M16-11h68" stroke-width="2"/><g class="sc-head"><path class="sc-headbox" d="M43.500-15h13v8.500L50-1.500l-6.500-5z"/></g></g>
  </svg>`},wl=(i,a=!1)=>d`<div class="sc sc-lane ${i==null?"sc-free":""} ${a?"sc-lawn":""}" style="--p:${Math.round(100*Ke((i??0)/100))}">
  <div class="sc-clean"></div><div class="sc-dust"></div><div class="sc-bot">${a?at("mower",!0):le("robot")}</div>
</div>`,kl=()=>d`<span class="sc sc-zz" aria-hidden="true"><i>z</i><i>z</i></span>`,$l=(i,a)=>{let e=d`<svg viewBox="0 0 32 14"><path fill-rule="evenodd" d="M1 11V7.500Q1 6 2.500 5.700L6 5Q9.500.5 14 .5h3q5 0 8.500 4.700l3.500.8q2 .5 2 2.500V11zM8.500 5H14V2.200Q10.500 2.200 8.500 5zM16 5h6.500Q20 2.200 16 2.200z"></path><circle cx="8" cy="11" r="2.800"></circle><circle cx="24" cy="11" r="2.800"></circle></svg>`;return d`<div class="sc sc-road ${a?"sc-jam":""}" style="--sc-t:${(12*Math.max(.8,Math.min(2.5,i))*(a?1.6:1)).toFixed(1)}s" aria-hidden="true">${e}${a?[e,e]:m}</div>`};var Pe={at:0,homes:{}},Ap=i=>(Pe.loading||(Pe.loading=i.callWS({type:"ambiframe/tibber/prices"}).then(a=>{Pe.homes=Object.fromEntries(Object.entries(a.homes??{}).map(([e,t])=>[e,t.map(n=>({start:new Date(n.start),price:n.price}))])),Pe.error=void 0}).catch(a=>{Pe.error=a?.message??String(a)}).finally(()=>{Pe.at=Date.now(),Pe.loading=void 0})),Pe.loading),Oi=(i,a=1)=>`${q(i*100,a)} ct`,gt=i=>i==null?"\u2013":Math.abs(i)>=1e3?`${q(i/1e3,1)} kW`:`${q(i,0)} W`,Dp=i=>{let a=new Map;for(let e of i){let t=new Date(e.start);t.setMinutes(0,0,0);let n=a.get(t.getTime())??[];n.push(e.price),a.set(t.getTime(),n)}return[...a.entries()].sort((e,t)=>e[0]-t[0]).map(([e,t])=>({start:new Date(e),price:t.reduce((n,r)=>n+r,0)/t.length}))},Lp=(i,a)=>{let e=Date.now()-36e5,t=i.filter(r=>r.start.getTime()>=e),n=null;for(let r=0;r+a<=t.length;r++){let s=t.slice(r,r+a),o=s.reduce((l,c)=>l+c.price,0)/a;(!n||o<n.avg)&&(n={start:s[0].start,end:new Date(s[a-1].start.getTime()+36e5),avg:o})}return n},qi=class extends Q{constructor(){super(...arguments);this.size={w:0,h:0};this.resize=new ResizeObserver(()=>{this.size={w:this.offsetWidth,h:this.offsetHeight},this.requestUpdate()})}connectedCallback(){super.connectedCallback(),this.resize.observe(this)}disconnectedCallback(){super.disconnectedCallback(),this.resize.disconnect()}shouldUpdate(){return!0}render(){let e=this.options;this.hass&&Date.now()-Pe.at>15*6e4&&Ap(this.hass).then(()=>this.requestUpdate());let t=Pe.homes,n=t[e.home]??Object.values(t)[0]??[],r=d`<div class="label">${e.label??p("Strompreis heute")}</div>`;if(!n.length)return d`${r}<div class="muted" style="margin-top:16px">${Pe.error??(Pe.at?p("Keine Preisdaten"):p("L\xE4dt \u2026"))}</div>`;let s=new Date;s.setHours(0,0,0,0);let o=s.getTime()+2*864e5,l=Dp(n.filter(C=>C.start.getTime()>=s.getTime()&&C.start.getTime()<o)),c=l.filter(C=>C.start.getTime()<s.getTime()+864e5),h=e.tomorrow===!1?c:l,f=[...n].reverse().find(C=>C.start.getTime()<=Date.now()),u=e.entity?te(this.hass,e.entity)??f?.price:f?.price,g=[...c].map(C=>C.price).sort((C,Y)=>C-Y),b=C=>g[Math.floor((g.length-1)*C)],w=u==null?"":u<=b(1/3)?"good":u>=b(2/3)?"bad":"",$=p({good:"g\xFCnstig",bad:"teuer","":"normal"}[w]),_=g[0],x=g[g.length-1],S=g.reduce((C,Y)=>C+Y,0)/g.length,k=Lp(l,Number(e.window??2));if(this.density(Be.price)==="compact")return d`${r}<div class="tiny">
          <div class="now display num ${w}">${u!=null?d`${q(u*100,1)}<small>ct</small>`:"\u2013"}</div>
          <div class="level ${w}">${w==="good"?Pr():m}${$}</div>
        </div>`;let T=this.size.w||600,M=Math.max(90,Math.min(380,(this.size.h||360)-240)),A=Math.min(...h.map(C=>C.price))*.92,v=Math.max(...h.map(C=>C.price)),y=T/h.length,N=new Date;N.setMinutes(0,0,0);let L=h.map((C,Y)=>{let ee=Math.max(3,(C.price-A)/(v-A||1)*(M-22)),ce=C.start.getTime()<N.getTime(),fe=C.start.getTime()===N.getTime(),be=fe?"var(--af-ink)":C.price<=b(1/3)?"var(--af-good)":C.price>=b(2/3)?"var(--af-accent)":"var(--af-ink-3)",Te=C.start.getHours()%6===0?z`<text class="t3" x=${Y*y+y/2} y=${M} text-anchor="middle">${C.start.getHours()===0&&Y>0?p("morgen"):`${C.start.getHours()}`}</text>`:m;return z`<rect class="grow-y" style="--af-j:${(Y/h.length).toFixed(3)}" x=${Y*y+1.5} y=${M-20-ee} width=${Math.max(2,y-3)} height=${ee} rx="2" fill=${be} opacity=${ce?.3:fe?1:.75}></rect>${Te}`});return d`${r}
      <div class="top">
        <div class="now display num">${u!=null?d`${q(u*100,1)}<small>ct/kWh</small>`:"\u2013"}</div>
        <div>
          <div class="level ${w}">${w==="good"?Pr():m}${$}</div>
          <div class="facts num">Ø ${Oi(S)} · ${Oi(_)} – ${Oi(x)}</div>
        </div>
      </div>
      ${k?d`<div class="best">${j("charge")}<span>${p("Am g\xFCnstigsten")} <b class="num">${W(k.start)}–${W(k.end)}</b> · Ø ${Oi(k.avg)}</span></div>`:m}
      <svg width=${T} height=${M} viewBox="0 0 ${T} ${M}">${L}</svg>
      ${e.note?d`<div class="note">${e.note}</div>`:m}`}};qi.styles=[B,P`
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
      .level .ic {
        font-size: 1.15em;
        margin-right: 0.35em;
        vertical-align: -0.2em;
      }
      .level.good {
        color: var(--af-good-text);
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
      /* kompakt: nur der Preis in der Ampelfarbe und die Einordnung */
      :host([density="compact"]) {
        container-type: size;
      }
      .tiny .now {
        font-size: min(104px, 42cqh, 24cqw);
        margin-top: 8px;
      }
      .tiny .now.good {
        color: var(--af-good-text);
      }
      .tiny .now.bad {
        color: var(--af-alert);
      }
      .tiny .level {
        margin: 6px 0 0;
      }
    `];var Fi=class extends Q{watched(){let a=this.options;return[...(a.production??[]).map(e=>e.entity),a.consumption?.entity,a.forecast,a.forecast_remaining,a.extra,a.battery_soc,"sun.sun"]}render(){let a=this.options,e=a.production??[],t=e.map(g=>({name:g.name??O(this.hass,g.entity)?.attributes.friendly_name??g.entity,w:te(this.hass,g.entity)})),n=t.reduce((g,b)=>g+(b.w??0),0),r=a.consumption?.entity?te(this.hass,a.consumption.entity):null,s=r?Math.min(100,n/r*100):null,o=a.forecast?te(this.hass,a.forecast):null,l=a.forecast_remaining?te(this.hass,a.forecast_remaining):null,c=a.extra?O(this.hass,a.extra):void 0,h=this.density(Be.power)==="compact",f=d`<div>
      <div class="k">${j("solar")}${a.production_label??p("Erzeugung")}</div>
      <div class="v display num" style="--n:${gt(n).length}">${gt(n)}</div>
      ${h?m:d`<div class="src num">${t.map(g=>d`${g.name} ${gt(g.w)}<br />`)}</div>`}
    </div>`,u=a.consumption?.entity?d`<div>
              <div class="k">${j("home")}${a.consumption.name??p("Verbrauch")}</div>
              <div class="v display num" style="--n:${gt(r).length}">${gt(r)}</div>
              ${o!=null&&!h?d`<div class="src num">${p("Prognose heute {n} kWh",{n:q(o,1)})}${l!=null?d`<br />${p("noch {n} kWh",{n:q(l,1)})}`:m}</div>`:m}
            </div>`:m;return d`<div class="label">${a.label??p("Energie jetzt")}</div>
      <div class="row">${a.consumption_first?d`${u}${f}`:d`${f}${u}`}</div>
      ${s!=null&&!h?d`<div class="bar"><i style="width:${s}%"></i></div>
            <div class="share num">
              <span>${p("{n} % aus eigener Sonne",{n:q(s,0)})}</span>
              <span>${c?`${a.extra_name??c.attributes.friendly_name??""} ${q(ge(this.hass,a.extra),0)} ${c.attributes.unit_of_measurement??""}`:""}</span>
            </div>`:m}
      ${a.picture===!1||h||!e.length?m:d`<div class="house">${ul(n,O(this.hass,"sun.sun"),a.battery_soc?te(this.hass,a.battery_soc):null)}</div>`}`}};Fi.styles=[B,P`
      :host {
        display: flex;
        flex-direction: column;
      }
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
      /* Haus mit Solardach: nimmt nur den Platz, der unter den Zahlen übrig ist */
      .house {
        flex: 1 1 0;
        min-height: 0;
        max-height: 300px;
        margin-top: 14px;
        container-type: size;
      }
      .house svg {
        display: block;
        width: 100%;
        height: 100%;
      }
      @container (max-height: 100px) {
        .house svg {
          display: none;
        }
      }
      .share {
        font-size: calc(16px * var(--af-fs, 1));
        color: var(--af-ink-3);
        margin-top: 10px;
        display: flex;
        justify-content: space-between;
      }
    `];F("af-price",qi);F("af-power",Fi);var Ra={home:[150,100],solar:[150,-42],grid:[-26,100],battery:[150,242],car:[326,100]},Oa={home:40,solar:27,grid:27,battery:27,car:27},El={solar:"right",battery:"right",grid:"below",car:"below"},Ml=10,Sl=17,Tl={solar:"var(--af-sun, #f2b441)",grid:"var(--af-cold, #7fb2e5)",battery:"var(--af-good, #6fbf73)",car:"var(--af-accent)",home:"var(--af-ink)"},zl={solar:"solar",grid:"pylon",battery:"battery",car:"car",home:"home"},Cl=(i,a)=>[Math.min(i[0],a[0]),Math.min(i[1],a[1]),Math.max(i[2],a[2]),Math.max(i[3],a[3])],_l=i=>{let[a,e]=Ra[i],t=Oa[i],n=[a-t,e-t,a+t,e+t];return i==="home"?n:Cl(n,El[i]==="right"?[a+t,e-22,a+t+78,e+22]:[a-44,e+t,a+44,e+t+40])},Np=i=>{let a=i.reduce((t,n)=>Cl(t,_l(n)),_l("home")),e=6;return[a[0]-e,a[1]-e,a[2]-a[0]+2*e,a[3]-a[1]+2*e]},Bi=class extends V{watched(){let a=this.options;return[a.solar,a.grid,a.battery,a.battery_soc,a.home,a.car]}power(a,e){let t=te(this.hass,a);if(t==null)return null;let n=O(this.hass,a)?.attributes.unit_of_measurement==="kW";return t*(n?1e3:1)*(e?-1:1)}render(){let a=this.options,e=this.power(a.solar),t=this.power(a.grid,a.grid_invert),n=this.power(a.battery,a.battery_invert),r=this.power(a.car),s=a.home?this.power(a.home):Math.max(0,(e??0)+(t??0)+(n??0)-Math.max(0,r??0)),o=te(this.hass,a.battery_soc),l=!!this.ctx&&!this.lively||!!window.matchMedia?.("(prefers-reduced-motion: reduce)").matches,c=[["solar",a.solar?e:void 0],["grid",a.grid?t:void 0],["battery",a.battery?n:void 0],["car",a.car?r==null?null:-r:void 0]].filter(([,v])=>v!==void 0),h=v=>v==null||Math.abs(v)<Ml?"idle":v>0?"in":"out",[f,u,g,b]=Np(c.map(([v])=>v)),w=v=>`left:${(Ra[v][0]-f)/g*100}%;top:${(Ra[v][1]-u)/b*100}%`,$=Math.max(1,...c.map(([,v])=>Math.abs(v??0))),[_,x]=Ra.home,S=c.map(([v,y])=>{let[N,L]=Ra[v],C=h(y),Y=Math.hypot(N-_,L-x),[ee,ce]=[(N-_)/Y,(L-x)/Y],[fe,be]=[Oa.home+11,Oa[v]+6],Te=[N-ee*be,L-ce*be],Ie=[_+ee*fe,x+ce*fe],[Ee,Ze,ha,Ye]=C==="out"?[...Ie,...Te]:[...Te,...Ie],fa=`M${Ee} ${Ze}L${ha} ${Ye}`,D=Math.max(.55,3.2/(1+Math.abs(y??0)/900)),H=Math.atan2(Ye-Ze,ha-Ee)*180/Math.PI,E=C==="idle"?m:l?z`<path class="arrow" d="M-5 -6L4 0L-5 6" transform="translate(${(Ee+ha)/2} ${(Ze+Ye)/2}) rotate(${H})"></path>`:z`<path class="halo" d=${fa} style="--d:${D.toFixed(2)}s"></path><path class="dot" d=${fa} style="--d:${D.toFixed(2)}s"></path>`;return z`<g class="flow ${v} ${C}" style="--c:${Tl[v]}"><path class="line" d=${fa}></path>${E}</g>`}),k=(v,y)=>v==="grid"?y==="in"?p("Bezug"):y==="out"?p("Einspeisung"):p("Netz"):v==="battery"?y==="in"?p("Entladen"):y==="out"?p("Laden"):p("Akku"):v==="solar"?p("Sonne"):p("Auto"),T=([v,y])=>{let N=h(y),L=v==="battery"&&o!=null?d`<div class="soc num">${q(o,0)} %</div>`:m;return d`<div
        class="n ${v} ${N==="idle"?"idle":"on"}"
        style="${w(v)};--c:${Tl[v]};--r:${Oa[v]};--g:${(Math.abs(y??0)/$).toFixed(2)}"
      >
        ${v==="solar"?Rr(y??0):v==="battery"&&o!=null?Ha(o,o<11):j(zl[v])}
        <div class="t ${El[v]}"><div class="name">${k(v,N)}</div><div class="w num">${gt(y==null?null:Math.abs(y))}</div>${L}</div>
      </div>`},M=a.solar||a.battery?Math.max(0,e??0)+Math.max(0,n??0):null,A=M!=null&&s!=null&&s>0?Math.min(1,M/s):null;return d`<div class="label">${a.label??p("Energiefluss")}</div>
      <div class="area">
        <div class="box ${l?"still":""}" style="--ar:${(g/b).toFixed(4)};--vw:${g.toFixed(2)}">
          <svg viewBox="${f} ${u} ${g} ${b}" preserveAspectRatio="none" aria-hidden="true">${S}</svg>
          ${c.map(T)}
          <div class="n home ${s!=null&&s>=Ml?"on":"idle"}" style="${w("home")};--c:var(--af-line);--r:${Oa.home};--g:0.5">
            ${A!=null?d`<div class="ring" style="--p:${A.toFixed(3)}"></div>`:m}
            ${j(zl.home)}
            <div class="w num">${gt(s)}</div>
            ${A!=null?d`<div class="share">${q(A*100,0)} % ${p("selbst")}</div>`:m}
          </div>
        </div>
      </div>`}};Bi.styles=[B,P`
      :host {
        display: flex;
        flex-direction: column;
      }
      .area {
        flex: 1;
        min-height: 0;
        container-type: size;
        display: flex;
      }
      /* Kasten im Seitenverhältnis des Ausschnitts: SVG und Knoten (in %) liegen deckungsgleich; --u = eine Einheit */
      .box {
        position: relative;
        width: min(100cqw, calc(100cqh * var(--ar)));
        aspect-ratio: var(--ar);
        margin: auto;
        container-type: inline-size;
        --u: calc(100cqw / var(--vw));
      }
      svg {
        position: absolute;
        inset: 0;
        width: 100%;
        height: 100%;
        overflow: visible;
      }
      .line {
        fill: none;
        stroke: var(--c);
        stroke-width: 3.5;
        stroke-linecap: round;
        opacity: 0.3;
      }
      .idle .line {
        stroke: var(--af-line);
        opacity: 1;
        stroke-dasharray: 1 7;
      }
      .dot,
      .halo {
        fill: none;
        stroke: var(--c);
        stroke-linecap: round;
        stroke-dasharray: 0 ${Sl};
        animation: af-flow var(--d, 2s) linear infinite;
      }
      .dot {
        stroke-width: 6.5;
      }
      .halo {
        stroke-width: 12;
        opacity: 0.16;
      }
      .arrow {
        fill: none;
        stroke: var(--c);
        stroke-width: 3;
        stroke-linecap: round;
        stroke-linejoin: round;
      }
      @keyframes af-flow {
        to {
          stroke-dashoffset: -${Sl};
        }
      }
      /* Knoten: getönte Fläche, Ring, und bei Leistung ein Leuchten, das langsam atmet */
      .n {
        position: absolute;
        transform: translate(-50%, -50%);
        width: calc(var(--u) * var(--r) * 2);
        aspect-ratio: 1;
        border-radius: 50%;
        border: calc(var(--u) * 2.2) solid var(--c);
        box-sizing: border-box;
        color: var(--c);
      }
      .n::before,
      .n::after {
        content: "";
        position: absolute;
        inset: calc(var(--u) * -2.2);
        border-radius: 50%;
        pointer-events: none;
      }
      .n::before {
        background: var(--c);
        opacity: 0.13;
      }
      .n.on::after {
        box-shadow: 0 0 calc(var(--u) * 18) calc(var(--u) * 2) var(--c);
        opacity: calc(0.18 + var(--g, 0) * 0.32);
      }
      .n.idle {
        opacity: 0.55;
      }
      .n > .ic {
        position: absolute;
        inset: 0;
        margin: auto;
        width: 46%;
        height: 46%;
      }
      @media (prefers-reduced-motion: no-preference) {
        .box:not(.still) .n.on::after {
          animation: af-glow 3.6s ease-in-out infinite alternate;
        }
      }
      @media (prefers-reduced-motion: reduce) {
        .dot,
        .halo {
          animation: none;
        }
      }
      @keyframes af-glow {
        from {
          transform: scale(0.96);
        }
        to {
          transform: scale(1.08);
        }
      }
      /* Haus: Symbol oben, Verbrauch groß in der Mitte, Ring = Anteil aus eigener Kraft */
      .home {
        display: flex;
        flex-direction: column;
        align-items: center;
        justify-content: center;
        color: var(--af-ink);
      }
      .home > .ic {
        position: static;
        margin: 0;
        width: 30%;
        height: 30%;
        color: var(--af-ink-2);
      }
      .home .w {
        font-size: calc(var(--u) * 15);
        line-height: 1.05;
      }
      .home .share {
        font-size: calc(var(--u) * 7.5);
        color: var(--af-ink-3);
        white-space: nowrap;
      }
      .ring {
        position: absolute;
        inset: calc(var(--u) * -7.5);
        border-radius: 50%;
        background: conic-gradient(var(--af-sun, #f2b441) calc(var(--p) * 1turn), var(--af-line) 0);
        -webkit-mask: radial-gradient(farthest-side, transparent calc(100% - var(--u) * 3), #000 calc(100% - var(--u) * 3 + 0.5px));
        mask: radial-gradient(farthest-side, transparent calc(100% - var(--u) * 3), #000 calc(100% - var(--u) * 3 + 0.5px));
      }
      /* Werte neben dem Kreis */
      .t {
        position: absolute;
        white-space: nowrap;
        color: var(--af-ink);
        line-height: 1.1;
      }
      .t.right {
        left: calc(100% + var(--u) * 7);
        top: 50%;
        transform: translateY(-50%);
      }
      .t.below {
        left: 50%;
        top: calc(100% + var(--u) * 5);
        transform: translateX(-50%);
        text-align: center;
      }
      .name {
        font-size: calc(var(--u) * 8.5);
        color: var(--af-ink-3);
        letter-spacing: 0.02em;
      }
      .t .w {
        font-size: calc(var(--u) * 15);
      }
      .soc {
        font-size: calc(var(--u) * 8.5);
        color: var(--af-ink-2);
      }
    `];F("af-energyflow",Bi);var Wi=class extends V{constructor(){super(...arguments);this.head=new Je(this);this.sub=new Je(this)}willUpdate(){this.head.set(this.hass,this.options.text),this.sub.set(this.hass,this.options.subtitle)}updated(e){this.fit(),super.updated(e)}fit(){let e=this.renderRoot.querySelector(".hl"),t=this.clientHeight;if(!e||!t)return;let n=Math.min(t*(this.options.size==="huge"?.9:.5),this.clientWidth*.4),r=()=>this.scrollHeight>t+2||e.scrollHeight>n*3.1||e.scrollWidth>e.clientWidth+2;for(let s=0;s<40;s++){if(e.style.fontSize=`${n}px`,!r()||n<14)return;n*=.92}}render(){let e=this.options,t=this.head.text(e.text),n=this.sub.text(e.subtitle);return d`${e.icon?d`<div class="ic">${j(e.icon)}</div>`:m}
      <h2 class="hl display ${e.accent?"accent":""} ${t===void 0?"wait":""}" lang=${ke()}>${t??"\u2026"}</h2>
      ${n?d`<div class="sub">${n}</div>`:m}`}};Wi.styles=[B,De,P`
      :host {
        overflow: hidden;
        gap: 0.4em;
      }
      .hl {
        margin: 0;
        line-height: 1;
        font-size: 64px;
        hyphens: auto;
        -webkit-hyphens: auto;
        overflow-wrap: break-word;
        display: -webkit-box;
        -webkit-line-clamp: 3;
        -webkit-box-orient: vertical;
        overflow: hidden;
        max-width: 100%;
        /* nicht stauchen lassen – sonst läuft die Kachel nie über und die Einpassung merkt nichts */
        flex-shrink: 0;
      }
      .hl.accent {
        color: var(--af-accent-text);
      }
      .ic {
        color: var(--af-accent);
        font-size: calc(36px * var(--af-fs, 1));
      }
      .sub {
        font-size: calc(22px * var(--af-fs, 1));
        line-height: 1.3;
        color: var(--af-ink-2);
      }
      .wait {
        opacity: 0.35;
      }
    `];F("af-headline",Wi);var Al=(i,a,e)=>{let t=new Map;for(let n=a;n<=e;n++)t.set(i[n],n);return t},Gt=dt(class extends ct{constructor(i){if(super(i),i.type!==yi.CHILD)throw Error("repeat() can only be used in text expressions")}dt(i,a,e){let t;e===void 0?e=a:a!==void 0&&(t=a);let n=[],r=[],s=0;for(let o of i)n[s]=t?t(o,s):s,r[s]=e(o,s),s++;return{values:r,keys:n}}render(i,a,e){return this.dt(i,a,e).values}update(i,[a,e,t]){let n=Qo(i),{values:r,keys:s}=this.dt(a,e,t);if(!Array.isArray(n))return this.ut=s,r;let o=this.ut??=[],l=[],c,h,f=0,u=n.length-1,g=0,b=r.length-1;for(;f<=u&&g<=b;)if(n[f]===null)f++;else if(n[u]===null)u--;else if(o[f]===s[g])l[g]=ut(n[f],r[g]),f++,g++;else if(o[u]===s[b])l[b]=ut(n[u],r[b]),u--,b--;else if(o[f]===s[b])l[b]=ut(n[f],r[b]),Ut(i,l[b+1],n[f]),f++,b--;else if(o[u]===s[g])l[g]=ut(n[u],r[g]),Ut(i,n[f],n[u]),u--,g++;else if(c===void 0&&(c=Al(s,g,b),h=Al(o,f,u)),c.has(o[f]))if(c.has(o[u])){let w=h.get(s[g]),$=w!==void 0?n[w]:null;if($===null){let _=Ut(i,n[f]);ut(_,r[g]),l[g]=_}else l[g]=ut($,r[g]),Ut(i,n[f],$),n[w]=null;g++}else _i(n[u]),u--;else _i(n[f]),f++;for(;g<=b;){let w=Ut(i,l[b+1]);ut(w,r[g]),l[g++]=w}for(;f<=u;){let w=n[f++];w!==null&&_i(w)}return this.ut=s,zi(i,l),Ue}});var Ui=class extends EventTarget{constructor(){super(...arguments);this.data=new Map;this.subs=new Map}setHass(e){this.hass=e}get(e,t){if(!e)return;let n=`${e}|${t}`;if(!this.subs.has(n)&&this.hass){let r=this.hass.connection.subscribeMessage(s=>{this.data.set(n,s.forecast??[]),this.dispatchEvent(new Event("change"))},{type:"weather/subscribe_forecast",entity_id:e,forecast_type:t}).catch(()=>{});this.subs.set(n,r)}return this.data.get(n)}dispose(){for(let e of this.subs.values())e.then(t=>t?.());this.subs.clear()}},qr=i=>i.mediaId??(i.url??"").split("?")[0],Fr=i=>{for(let a=i.length-1;a>0;a--){let e=Math.floor(Math.random()*(a+1));[i[a],i[e]]=[i[e],i[a]]}return i},Pp=6*36e5,Hp=i=>i.placeholder??(i.bing===!1?"none":"bing"),ji=class{constructor(a,e){this.getHass=a;this.getConfig=e;this.items=[];this.index=-1;this.loadedAt=0;this.seen=new Set}reload(){this.loading=void 0}async load(){let a=this.getHass(),e=this.getConfig();if(!a||!e)return;let t=[];if(e.folder)try{t=((await a.callWS({type:"media_source/browse_media",media_content_id:e.folder})).children??[]).filter(o=>o.media_class==="image"||/\.(jpe?g|png|webp|avif)$/i.test(o.title)).map(o=>({mediaId:o.media_content_id,credit:""}))}catch{}if(e.icloud)try{let s=await a.callWS({type:"ambiframe/photos/icloud",url:e.icloud});t=[...t,...s.map(o=>({url:o.url,credit:o.credit}))]}catch{}if(e.google)try{let s=await a.callWS({type:"ambiframe/photos/google",url:e.google});t=[...t,...s.map(o=>({url:o.url,credit:o.credit}))]}catch{}let n=Hp(e);if(n!=="none"&&(!t.length||(e.placeholder_mix??e.bing_mix)))try{let s=await a.callWS({type:"ambiframe/photos/placeholder",source:n});t=[...t,...s.map(o=>({url:o.url,credit:o.credit}))]}catch{}let r=t.filter(s=>!this.seen.has(qr(s)));r.length||this.seen.clear(),this.items=r.length?[...Fr(r),...Fr(t.filter(s=>this.seen.has(qr(s))))]:Fr(t),this.index=-1,this.loadedAt=Date.now()}async next(){let a=this.getConfig()?.icloud?3e5:Pp;if((!this.loading||Date.now()-this.loadedAt>a)&&(this.loading=this.load()),await this.loading,!this.items.length)return null;this.index=(this.index+1)%this.items.length;let e=this.items[this.index];this.seen.add(qr(e));let t=this.getConfig()?.credit?e.credit:"";if(e.url)return{url:e.url,credit:t};let n=this.getHass();if(!n||!e.mediaId)return null;try{return{url:(await n.callWS({type:"media_source/resolve_media",media_content_id:e.mediaId,expires:3600})).url,credit:t}}catch{return null}}},Br=new Map,bt=(i,a,e=2)=>{let t=`${[...a].sort().join(",")}|${e}`,n=Br.get(t);if(n?.pending)return n.pending;if(n&&Date.now()-n.at<10*6e4)return Promise.resolve(n.events);let r=i.callWS({type:"call_service",domain:"calendar",service:"get_events",target:{entity_id:a},service_data:{duration:{days:e}},return_response:!0}).then(s=>Object.entries(s.response??{}).flatMap(([o,l])=>l.events.map(c=>({...c,calendar:o}))).sort((o,l)=>new Date(o.start).getTime()-new Date(l.start).getTime())).catch(()=>n?.events??[]).then(s=>(Br.set(t,{at:Date.now(),events:s}),s));return Br.set(t,{at:n?.at??0,events:n?.events??[],pending:r}),r},Se=i=>!i.start.includes("T"),Wr=i=>i.h>i.w*1.1,Vi=i=>new Promise(a=>{let e=new Image;e.onload=()=>a({w:e.naturalWidth,h:e.naturalHeight}),e.onerror=()=>a(null),e.src=i});var Ki=i=>(i.icon??"").includes("dryer")||/trockn|dryer/i.test(i.name),Gi=i=>d`<svg class="sc mach ${i?"dryer":"washer"}" viewBox="0 0 100 120" aria-hidden="true">
  <rect class="case" x="6" y="6" width="88" height="108" rx="12"></rect>
  <path class="panel" d="M6 30h88"></path>
  <circle class="knob" cx="78" cy="18" r="5"></circle>
  <rect class="led" x="16" y="15" width="22" height="6" rx="3"></rect>
  <circle class="door" cx="50" cy="72" r="30"></circle>
  <clipPath id="glass-${i?"d":"w"}"><circle cx="50" cy="72" r="24"></circle></clipPath>
  <g clip-path="url(#glass-${i?"d":"w"})">
    <rect class="glass" x="20" y="42" width="60" height="60"></rect>
    ${i?m:z`<path class="water" d="M2 78q9-5 18 0t18 0 18 0 18 0 18 0 18 0v40H2z"></path>`}
    <g class="drum">
      <circle class="cloth c1" cx="40" cy="62" r="7"></circle>
      <circle class="cloth c2" cx="60" cy="68" r="6"></circle>
      <circle class="cloth c3" cx="48" cy="84" r="8"></circle>
      <circle class="bubble" cx="56" cy="56" r="2.5"></circle>
    </g>
  </g>
  ${i?z`<path class="heat h1" d="M36 0q-4-5 0-10t0-10"></path><path class="heat h2" d="M50 0q-4-5 0-10t0-10"></path><path class="heat h3" d="M64 0q-4-5 0-10t0-10"></path>`:m}
</svg>`,Zi=P`
  .mach .case {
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
`;var Yt=90*6e4,jr=(i,a=new Date)=>{let e=Vr(i,a)[0],t=e?G(e.start).getTime()-a.getTime():-1;return t>0&&t<Yt},Ll=50,Nl=/waste|abfall|muell|müll|trash|garbage/i,Yi=new Set(["rainy","pouring","lightning-rainy","snowy-rainy","hail"]),Xi=i=>i.length>1?`${i.slice(0,-1).join(", ")} ${p("und")} ${i.at(-1)}`:i[0]??"",Ji=(i,a)=>a?.length?a:Object.keys(i?.states??{}).filter(e=>e.startsWith("calendar.")&&!Nl.test(e)).slice(0,3),en=i=>Object.keys(i?.states??{}).find(a=>a.startsWith("weather.")),tn=(i,a=Date.now())=>(i??[]).map(e=>({t:new Date(e.datetime),temp:Number(e.temperature),cond:e.condition,pp:e.precipitation_probability??0})).filter(e=>e.t.getTime()>a-30*6e4&&Number.isFinite(e.temp)),Zt=(i,a,e=40)=>{let t=s=>s.pp>=e||Yi.has(s.cond??"");if(a){let s=i.find(o=>!t(o));return{title:p("Es regnet gerade"),sub:s?p("Trocken ab etwa {h} Uhr",{h:s.t.getHours()}):p("Bleibt vorerst nass"),wet:!0}}let n=i.find(t);if(n)return{title:p("Regen ab {h} Uhr",{h:n.t.getHours()}),sub:p("{n} % Wahrscheinlichkeit",{n:q(n.pp,0)}),wet:!0};let r=i.at(-1);return{title:p("Trocken"),sub:r?p("Kein Regen bis {h} Uhr",{h:r.t.getHours()}):"",wet:!1}},Qi=(i,a,e)=>{let t=qa(i,{bins:e,days:1}).find(n=>n.days===a);return t?t.bins.map(n=>n.name):e?.length?[]:Object.keys(i?.states??{}).filter(n=>n.startsWith("calendar.")&&Nl.test(n)).filter(n=>{let r=_a(i,n,1);return!!r&&ie(r)===a}).map(n=>String(ge(i,n,"message")??p("M\xFCll")))},Ip=i=>{let a=(i?.pages??[]).flatMap(e=>e.widgets??[]).filter(e=>e.type==="appliances").flatMap(e=>e.options?.items??[]);return a.filter((e,t)=>e.running&&a.findIndex(n=>n.running===e.running)===t)},Pl=(i,a)=>G(ge(i,a.end)),Vr=(i,a)=>(i??[]).filter(e=>{let t=G(e.start);return!!t&&!Se(e)&&ie(t)===0&&t.getTime()>a.getTime()-10*6e4}),Hl=i=>`${W(G(i.start))} ${i.summary}`,Kr=(i,a={})=>{if(!i)return[];let e=a.now??new Date,t=e.getHours(),n=Object.values(i.states).filter(x=>Le(x)&&!a.exclude?.includes(x.entity_id)),r=[],s=(...x)=>n.filter(S=>S.entity_id.startsWith("binary_sensor.")&&S.state==="on"&&x.includes(S.attributes.device_class));for(let x of s("smoke","gas","carbon_monoxide","moisture")){let S=x.attributes.device_class,k=S==="moisture"?p("Wasser gemeldet"):S==="smoke"?p("Rauch gemeldet"):p("Gas gemeldet");r.push({topic:"danger",weight:100,tone:"bad",icon:"warning",text:k,sub:oe(i,x.entity_id)})}let o=Ea(i)[0];if(o){let[x,S]=Wt(o);r.push({topic:"warning",weight:o.level==="extreme"?98:o.level==="severe"?95:o.level==="moderate"?80:45,tone:S,icon:"warning",text:o.headline.replace(/\s+/g," ").trim(),sub:[x,o.end?p("bis {when}",{when:W(o.end)}):""].filter(Boolean).join(" \xB7 ")})}let l=O(i,a.weather??en(i)),c=Yi.has(l?.state??""),h=tn(a.hourly,e.getTime()),f=x=>h.filter(S=>S.t.getTime()<e.getTime()+x*36e5),u=s("window"),g=Zt(f(1.5),c,50);if(u.length&&g.wet&&r.push({topic:"window",weight:85,tone:"warn",icon:"window",text:u.length===1?p("{name} schlie\xDFen",{name:oe(i,u[0].entity_id)}):p("{n} Fenster schlie\xDFen",{n:u.length}),sub:g.title}),!a.discreet&&(t>=22||t<5))for(let x of n.filter(S=>S.entity_id.startsWith("lock.")&&["unlocked","open"].includes(S.state)))r.push({topic:"lock",weight:75,tone:"warn",icon:"lock",text:p("{name} ist nicht abgeschlossen",{name:oe(i,x.entity_id)})});let b=Qi(i,0,a.bins),w=Qi(i,1,a.bins);b.length&&t<9&&r.push({topic:"waste",weight:72,icon:"bin",text:p("{bins} an die Stra\xDFe",{bins:Xi(b)}),sub:p("Abholung {when}",{when:p("heute")})}),w.length&&r.push({topic:"waste",weight:t>=15?70:25,icon:"bin",text:p("{bins} rausstellen",{bins:Xi(w)}),sub:t>=15?p("Abholung {when}",{when:p("morgen")}):p("heute Abend")});let $=a.discreet?void 0:Vr(a.events,e)[0];if($){let x=Math.round((G($.start).getTime()-e.getTime())/6e4);r.push({topic:"event",weight:x<=90?65:30,icon:"calendar",soon:x>0&&x<=90,text:Hl($),sub:x>0&&x<=90?p("in {n} min",{n:x}):p("heute")})}for(let x of Ip(a.config)){let S=O(i,x.running);if(!S||!Le(S))continue;let k=G(S.last_changed),T=Pl(i,x);S.state!=="on"&&T&&k&&e.getTime()-k.getTime()<36e5&&Math.abs(k.getTime()-T.getTime())<30*6e4?r.push({topic:"done",weight:55,icon:x.icon??"washer",text:p("{name} ist fertig",{name:x.name}),sub:p("seit {time}",{time:W(k)})}):S.state==="on"&&T&&T>e&&r.push({topic:"running",weight:20,icon:x.icon??"washer",text:p("{name} fertig um {time}",{name:x.name,time:W(T)})})}let _=Zt(f(4),c,50);return _.wet&&!c&&r.push({topic:"rain",weight:40,icon:"rain",text:_.title,sub:_.sub}),r.filter(x=>!a.off?.includes(x.topic)).sort((x,S)=>S.weight-x.weight)},Rp=new Set(["weather","appliances","today","balance"]),Ur=i=>i.w*i.h,Op=i=>["infoline","date","important"].includes(i.type)||i.type==="clock"&&Ur(i)<=6||i.type==="text"&&i.options?.style==="label",qp=(i,a)=>a.type==="weather"?Le(O(i,a.options?.entity))&&a.options?.variant!=="line":a.type==="appliances"?(a.options?.items??[]).some(e=>O(i,e.running)?.state==="on"):!0,Il=(i,a,e)=>{if(!a||a.distance==="near"||a.palette==="night")return;let t=a.distance==="far";if(!t&&!["none","color"].includes(a.background?.type??"none"))return;let n=(a.widgets??[]).filter(s=>Ve(i,s.show_if,e)),r=n.filter(s=>Rp.has(s.type)&&qp(i,s)).sort((s,o)=>Ur(o)-Ur(s))[0];if(!(!r||!t&&n.some(s=>s.type!==r.type&&!Op(s))))return r},Dl=i=>i?.temperature==null?"":i.templow==null?ve(i.temperature,0,"\xB0"):p("{lo}\xB0 bis {hi}\xB0",{lo:q(i.templow,0),hi:q(i.temperature,0)}),an=(i,a,e={})=>{let t=e.now??new Date,n=a.options??{},r=tn(e.hourly,t.getTime()).slice(0,12),s=(e.daily??[]).find(o=>ie(new Date(o.datetime))===0);if(a.type==="weather"){let o=O(i,n.entity);if(!o)return;let l=Yi.has(o.state),c=Zt(r,l,50);return{big:ve(o.attributes.temperature,0,"\xB0"),icon:qe(o.state),text:c.wet?c.title:Ae(o.state),sub:[c.wet&&!l?Ae(o.state):c.sub,Dl(s)].filter(Boolean).join(" \xB7 ")}}if(a.type==="appliances"){let o=(n.items??[]).filter($=>O(i,$.running)?.state==="on").map($=>({a:$,end:Pl(i,$)})).sort(($,_)=>($.end?.getTime()??1/0)-(_.end?.getTime()??1/0));if(!o.length)return;let[{a:l,end:c},...h]=o,f=te(i,l.progress),u=te(i,l.power),g=te(i,l.cost),b=u!=null?`${q(u,0)} W`:void 0,w=c?W(c):f!=null?`${q(f,0)} %`:b;return{big:w,icon:l.icon??"washer",device:Kt(l),machine:Ki(l)?"dryer":/wasch|wash|\bwama\b/i.test(`${l.icon??"washer"} ${l.name}`)&&!/dish|spül/i.test(`${l.icon} ${l.name}`)?"washer":void 0,text:c?p("{name} fertig",{name:l.name}):p("{name} l\xE4uft",{name:l.name}),sub:[b!==w?b:"",g!=null&&g>0?p("bisher {cost}",{cost:`${q(g,2)} \u20AC`}):"",...h.map($=>$.end?`${$.a.name} ${W($.end)}`:p("{name} l\xE4uft",{name:$.a.name}))].filter(Boolean).join(" \xB7 ")}}if(a.type==="today"){let o=Qi(i,1,n.bins),l=t.getHours()<9?Qi(i,0,n.bins):[],c=Vr(e.events,t),h=(e.events??[]).find(w=>{let $=G(w.start);return!!$&&Se(w)&&ie($)<=0&&(G(w.end)?.getTime()??0)>t.getTime()}),f=[l.length?p("{bins} an die Stra\xDFe",{bins:Xi(l)}):"",c.length?Hl(c[0]):"",o.length?p("{bins} rausstellen",{bins:Xi(o)}):"",h?.summary??""].filter(Boolean),u=O(i,n.weather??en(i)),g=u&&Zt(r.filter(w=>ie(w.t)===0),Yi.has(u.state),50),b=u?[Dl(s)||ve(u.attributes.temperature,0,"\xB0"),g?.wet?g.title:Ae(s?.condition??u.state)]:[];return{icon:l.length?"bin":c.length?"calendar":o.length?"bin":h?"calendar":"check",soon:jr(c,t),text:f[0]??p("Heute steht nichts an"),sub:[f[1]??"",...b].filter(Boolean).join(" \xB7 ")}}};var Qt=i=>{let a=Number(i.wind_speed);return i.wind_speed==null||!Number.isFinite(a)?null:a*({"m/s":3.6,mph:1.609,kn:1.852,"ft/s":1.097}[String(i.wind_speed_unit??"km/h")]??1)},Fp=25,Bp="M12 2.6v2.1M12 19.3v2.1M2.6 12h2.1M19.3 12h2.1M5.4 5.4l1.5 1.5M17.1 17.1l1.5 1.5M5.4 18.6l1.5-1.5M17.1 6.9l1.5-1.5",Wp="M8 3.2v1.3M3.2 8h1.3M4.6 4.6l.9.9M11.4 4.6l-.9.9",Rl="M12.8 15.2l-2.2 3.3h3l-2.2 3.3",Up=[[8.6,0],[12.6,.45],[16.6,.2],[10.6,.7],[14.6,.95]],Xt=(i,a)=>Up.slice(0,i).map(([e,t],n)=>{let r=a==="mix"?n%2?"flake":"drop":a,s=r==="drop"?`<path d="M${e} 16.6l-0.7 1.9"/>`:`<circle cx="${e-.3}" cy="17.4" r="${r==="hail"?.95:.85}" fill="currentColor" stroke="none"/>`;return z`<g class="p ${r}" style="animation-delay:-${(t*(r==="flake"?3:1)).toFixed(2)}s">${Qe(s)}</g>`}),vt=(i=!0)=>z`<path class="cl" d=${i?Ot:pr}></path>`,Ol=()=>z`<circle class="flash" cx="12" cy="10" r="9" fill="currentColor" stroke="none"></circle>`,xt=(i,a=null,e)=>{let t=a!=null&&a>=Fp?"gusty":"",n;switch(i){case"sunny":n=z`<circle class="disc" cx="12" cy="12" r="4.2"></circle><path class="rays" d=${Bp}></path>`;break;case"clear-night":n=z`<path d="M19.5 14.6A7.8 7.8 0 0 1 9.4 4.5a7.8 7.8 0 1 0 10.1 10.1z"></path>
        <circle class="star" cx="18" cy="4.6" r="0.75" fill="currentColor" stroke="none"></circle>
        <circle class="star s2" cx="21" cy="8.6" r="0.55" fill="currentColor" stroke="none"></circle>
        <circle class="star s3" cx="15.2" cy="2.4" r="0.45" fill="currentColor" stroke="none"></circle>`;break;case"partlycloudy":n=z`<path class="rays-s" d=${Wp}></path><path d="M5.4 10.6A3 3 0 1 1 10.9 6.9"></path>
        <path class="cl" d="M9.2 19.5h8.3a3.4 3.4 0 0 0 .4-6.78 4.6 4.6 0 0 0-8.9 1.2 2.8 2.8 0 0 0 .2 5.58z"></path>`;break;case"cloudy":n=z`<path class="cl back" d="M13 9.2h6a2.6 2.6 0 0 0 .3-5.2 3.6 3.6 0 0 0-6.9 1" opacity="0.55"></path>${vt(!1)}`;break;case"rainy":n=[vt(),z`<g class="fall rain">${Xt(3,"drop")}</g>`];break;case"pouring":n=[vt(),z`<g class="fall pour">${Xt(5,"drop")}</g>`];break;case"snowy":n=[vt(),z`<g class="fall snow">${Xt(4,"flake")}</g>`];break;case"snowy-rainy":n=[vt(),z`<g class="fall mix">${Xt(4,"mix")}</g>`];break;case"hail":n=[vt(),z`<g class="fall hail">${Xt(4,"hail")}</g>`];break;case"lightning":case"exceptional":n=[Ol(),vt(),z`<path class="bolt" d=${Rl}></path>`];break;case"lightning-rainy":n=[Ol(),vt(),z`<path class="bolt" d=${Rl}></path>`,z`<g class="fall rain">${Xt(5,"drop").filter((r,s)=>s!==1)}</g>`];break;case"fog":n=z`<path class="fog f1" d="M4 8.5h16"></path><path class="fog f2" d="M6.5 12.5h11"></path><path class="fog f3" d="M4 16.5h16"></path>`;break;case"windy":case"windy-variant":n=z`<path class="gust g1" d="M3 8.5h10.5A2.5 2.5 0 1 0 11 6"></path><path class="gust g2" d="M3 12.5h15a2.5 2.5 0 1 1-2.5 2.5"></path><path class="gust g3" d="M3 16.5h7"></path>`;break;default:return le(qe(i))}return z`<svg class="ic art ${i} ${t}" width=${e??m} height=${e??m} viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"
    stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${n}</svg>`},Jt=P`
  .art {
    overflow: visible;
  }
  @media (prefers-reduced-motion: no-preference) {
    .art .rays {
      transform-origin: 12px 12px;
      animation: wa-spin 40s linear infinite;
    }
    .art .disc {
      transform-origin: 12px 12px;
      animation: wa-pulse 5s ease-in-out infinite alternate;
    }
    .art .rays-s {
      transform-origin: 8px 8px;
      animation: wa-spin 30s linear infinite;
    }
    .art .star {
      animation: wa-twinkle 3.2s ease-in-out infinite alternate;
    }
    .art .s2 {
      animation-delay: -1.1s;
    }
    .art .s3 {
      animation-delay: -2.2s;
    }
    .art .cl {
      animation: wa-drift 9s ease-in-out infinite alternate;
    }
    .art .cl.back {
      animation-duration: 13s;
      animation-direction: alternate-reverse;
    }
    .art.gusty .cl {
      animation-duration: 3.5s;
    }
    /* Niederschlag: jedes Teil fällt aus der Wolke und verblasst */
    .art .p {
      animation: wa-fall 1.1s linear infinite;
    }
    .art .pour .p {
      animation-duration: 0.62s;
    }
    .art .hail .p {
      animation-duration: 0.7s;
    }
    .art .p.flake {
      animation: wa-flake 3s linear infinite;
    }
    .art.gusty .fall {
      transform: skewX(-18deg);
      transform-origin: 12px 17px;
    }
    .art .bolt {
      animation: wa-bolt 4.5s linear infinite;
    }
    .art .flash {
      opacity: 0;
      animation: wa-flash 4.5s linear infinite;
    }
    .art .fog {
      animation: wa-fog 7s ease-in-out infinite alternate;
    }
    .art .f2 {
      animation-delay: -2.5s;
      animation-direction: alternate-reverse;
    }
    .art .f3 {
      animation-delay: -4.5s;
    }
    .art .gust {
      stroke-dasharray: 16 5;
      animation: wa-gust 2.2s linear infinite;
    }
    .art .g2 {
      animation-duration: 2.9s;
    }
    .art .g3 {
      animation-duration: 1.7s;
    }
  }
  .art .flash {
    opacity: 0;
  }
  @keyframes wa-spin {
    to {
      transform: rotate(360deg);
    }
  }
  @keyframes wa-pulse {
    to {
      transform: scale(1.08);
    }
  }
  @keyframes wa-twinkle {
    from {
      opacity: 0.15;
    }
    to {
      opacity: 1;
    }
  }
  @keyframes wa-drift {
    from {
      transform: translateX(-0.7px);
    }
    to {
      transform: translateX(0.7px);
    }
  }
  @keyframes wa-fall {
    from {
      transform: translate(0, -1px);
      opacity: 0;
    }
    20% {
      opacity: 1;
    }
    to {
      transform: translate(-0.9px, 4.6px);
      opacity: 0;
    }
  }
  @keyframes wa-flake {
    from {
      transform: translate(0, -1px);
      opacity: 0;
    }
    15% {
      opacity: 1;
    }
    50% {
      transform: translate(0.9px, 2px);
    }
    to {
      transform: translate(-0.4px, 5px);
      opacity: 0;
    }
  }
  @keyframes wa-bolt {
    0%,
    60%,
    66%,
    100% {
      opacity: 1;
    }
    62%,
    68% {
      opacity: 0.15;
    }
  }
  @keyframes wa-flash {
    0%,
    63%,
    69%,
    100% {
      opacity: 0;
    }
    64%,
    70% {
      opacity: 0.22;
    }
  }
  @keyframes wa-fog {
    from {
      transform: translateX(-1.6px);
      opacity: 0.55;
    }
    to {
      transform: translateX(1.6px);
      opacity: 1;
    }
  }
  @keyframes wa-gust {
    to {
      stroke-dashoffset: -21;
    }
  }
`;var Lt=i=>le(i?pt[i]??i:void 0),Bl=i=>i==="\xB0C"||i==="\xB0F"?"\xB0":i?` ${i}`:"",Wl=P`
  .card .bigic {
    font-size: 60px;
    color: var(--af-accent-text);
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
`,nn=class extends V{watched(){let a=this.options;return[a.entity,a.sub?.entity,...(a.secondary??[]).map(e=>e.entity)]}formatted(a,e,t=1,n){let r=O(this.hass,a),s=ge(this.hass,a,e),o=parseFloat(String(s)),l=n??(e?"":r?.attributes.unit_of_measurement);return Number.isFinite(o)?`${q(o,t)}${Bl(l)}`:String(s??"\u2013")}render(){let a=this.options,e=a.decimals??1,t=this.formatted(a.entity,a.attribute,e,a.unit),n=a.name??oe(this.hass,a.entity),r=(u,g)=>{let b=te(this.hass,u,g);return a.cold!=null&&b!=null&&b<Number(a.cold)},s=O(this.hass,a.entity),o=ge(this.hass,a.entity,a.attribute),l=a.unit??(a.attribute?"\xB0":s?.attributes.unit_of_measurement);if(this.toggleAttribute("huge",a.style==="huge"),this.density(Be.value,a.style!=null)==="compact")return d`<div class="huge"><div class="big display num ${r(a.entity,a.attribute)?"cold":""}" style="--n:${Math.max(2,t.length)}">${t}</div></div>`;if(a.style==="huge")return d`<div class="huge">
        <div class="name">${a.icon?d`${we(a.icon,s,o,l)} `:m}${n}</div>
        <div class="big display num ${r(a.entity,a.attribute)?"cold":""}" style="--n:${Math.max(2,t.length)}">${t}</div>
      </div>`;let c=Math.max(2,[...t].reduce((u,g)=>u+(/[.,°\s]/.test(g)?.45:1),0)).toFixed(2);if(a.style!=="card")return d`<div class="plain">
        <div class="name">${a.icon?d`${we(a.icon,s,o,l)} `:m}${n}</div>
        <div class="big display num ${r(a.entity,a.attribute)?"cold":""}" style="--n:${c}">${t}</div>
      </div>`;let h=a.sub?.entity?`${this.formatted(a.sub.entity,a.sub.attribute,0,"")} ${a.sub.suffix??""}`:"",f=a.secondary??[];return d`<div class="card" style="width:100%">
      <div class="label">${a.label??""}</div>
      <div class="bigic">${we(a.icon??"thermo",s,o,l)}</div>
      <div class="big display num ${r(a.entity,a.attribute)?"cold":""}" style="--n:${c}">${t}</div>
      <div class="cond">${n}</div>
      ${h?d`<div class="sub num">${h}</div>`:m}
      ${f.length?d`<div class="split">
            ${f.map(u=>d`<div class="r num ${r(u.entity,u.attribute)?"cold":""}">
                <span>${u.name??oe(this.hass,u.entity)}</span><span>${this.formatted(u.entity,u.attribute,u.decimals??1)}</span>
              </div>`)}
          </div>`:m}
    </div>`}};nn.styles=[B,De,Wl,P`
      .plain .name {
        font-size: calc(19px * var(--af-fs, 1));
        color: var(--af-ink-2);
      }
      .plain {
        width: 100%;
        container-type: inline-size;
      }
      .plain .big {
        font-size: min(88px, calc(100cqi / (var(--n, 4) * 0.64) * var(--af-wide, 1)));
        white-space: nowrap;
        line-height: 1;
        margin-top: 12px;
      }
      /* Karte: die Zahl wird kleiner, bevor sie am Rand abgeschnitten wird (--n = Zeichen, Komma und Grad zählen halb) */
      .card {
        container-type: inline-size;
      }
      .card .big {
        font-size: min(128px, calc(100cqi / (var(--n, 4) * 0.64) * var(--af-wide, 1)));
        white-space: nowrap;
      }
      /* Riesig: ein Wert füllt das Feld – lesbar von weit weg */
      :host([huge]),
      :host([density="compact"]) {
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
    `];var ql=i=>i==null?null:i>=65?{tone:"bad",text:"l\xFCften"}:i>=60?{tone:"warn",text:"etwas feucht"}:i<35?{tone:"dry",text:"zu trocken"}:{tone:"good",text:"gut"},rn=class extends V{rooms(){return this.options.rooms??[]}adviceLine(){let a=s=>this.rooms().filter(o=>ql(te(this.hass,o.humidity))?.tone===s).map(o=>o.name),e=[...a("bad"),...a("warn")],t=a("dry"),n=s=>s.length>1?`${s.slice(0,-1).join(", ")} ${p("und")} ${s.at(-1)}`:s[0],r=[e.length?p("L\xFCften: {rooms}",{rooms:n(e)}):"",t.length?p("Zu trocken: {rooms}",{rooms:n(t)}):""].filter(Boolean);return d`<div class="advice ${r.length?"":"ok"}">${Lt(r.length?"window":"check")}<span>${r.length?r.join(" \xB7 "):p("\xDCberall gutes Raumklima")}</span></div>`}watched(){return this.rooms().flatMap(a=>[a.temperature,a.humidity,a.climate,...a.windows??[]])}render(){let a=Number(this.options.cold??16),e=Number(this.options.warm??26),t=this.rooms().length,n=Number(this.options.columns??(t===4?2:Math.min(3,t||1))),r=!this.options.columns&&!this.ctx?.night&&wi[this.ctx?.theme??""]||"";if(this.setAttribute("comp",r),this.toggleAttribute("rows",!this.options.columns&&!To.has(r)),this.density(Be.rooms)==="compact")return d`<div class="clist">
        ${this.rooms().map(l=>{let c=te(this.hass,l.temperature,l.temperature?.startsWith("climate.")?"current_temperature":void 0),h=te(this.hass,l.humidity),f=c==null?"":c<a?"cold":c>e?"warm":"";return d`<div class="cr ${f}">
            <span class="n">${l.name}</span>${h!=null?d`<span class="hm num">${we("drop",void 0,h,"%")}${q(h,0)} %</span>`:m}<span class="t display num">${ve(c,1,"\xB0")}</span>
          </div>`})}
      </div>`;let s=l=>te(this.hass,l.temperature,l.temperature?.startsWith("climate.")?"current_temperature":void 0)??-1/0,o=this.rooms().reduce((l,c)=>!l||s(c)>s(l)?c:l,void 0);return d`${this.options.advice?this.adviceLine():m}<div class="grid ${this.rooms().length>5?"two":""}" style="grid-template-columns:repeat(${n},1fr);--rows:${Math.ceil(this.rooms().length/n)||1};--count:${this.rooms().length||1}">
      ${this.rooms().map(l=>{let c=l.temperature?.startsWith("climate."),h=te(this.hass,l.temperature,c?"current_temperature":void 0),f=te(this.hass,l.humidity),u=(l.windows??[]).some(S=>O(this.hass,S)?.state==="on"),g=O(this.hass,l.climate??(c?l.temperature:void 0)),b=u?p("Fenster offen"):"";!b&&g?.attributes.hvac_action==="heating"&&g.attributes.temperature!=null&&(b=p("heizt auf {temp}\xB0",{temp:q(g.attributes.temperature,0)}));let w=this.options.advice?ql(f):null,$=!b&&f!=null?d`${we("drop",void 0,f,"%")}${q(f,0)} %`:void 0,_=h==null?"":h<a?"cold":h>e?"warm":"",x=h==null||e<=a?void 0:Math.max(0,Math.min(100,(h-a)/(e-a)*100));return d`<div class="${_} ${l===o?"top":""}" style=${x==null?"":`--p:${x.toFixed(0)}`}>
          ${x==null?m:d`<span class="scale" style="--af-b:${Math.round(x)%7}"><i class="beat"></i></span>`}
          <div class="n">${l.name}</div>
          <div class="v display num">${ve(h,1,"\xB0")}</div>
          <div class="s num">${$??(b||d`&nbsp;`)}${w&&!u?d` <b class="adv ${w.tone}">${p(w.text)}</b>`:m}</div>
        </div>`})}
    </div>`}};rn.styles=[B,P`
      /* Schrift nach freiem Platz: wenige Räume in einer hohen Kachel werden groß (--rows = Zeilen des Rasters) */
      :host {
        container-type: size;
        --rh: calc(100cqh / var(--rows, 2));
      }
      /* In einer Karte stehen die Werte mittig (sonst oben angeklebt, unten leer); frei stehend bündig mit den Nachbarn */
      .grid {
        display: grid;
        column-gap: 24px;
        row-gap: clamp(28px, calc(var(--rh) * 0.16), 64px);
        box-sizing: border-box;
        min-height: 100%;
        align-content: var(--af-fill-align, start);
        padding-top: var(--af-fill-pad, 40px);
      }
      .n {
        font-size: calc(clamp(20px, var(--rh) * 0.09, 32px) * var(--af-fs, 1));
        color: var(--af-ink-2);
      }
      .grid > div {
        container-type: inline-size;
        min-width: 0;
      }
      /* passt in die Spalte – breite Schriften (LED-Punkte, Monospace) setzen --af-wide kleiner */
      .v {
        font-size: min(clamp(72px, calc(var(--rh) * 0.34), 140px), calc(36cqi * var(--af-wide, 1)));
        line-height: 1;
        margin-top: 14px;
        white-space: nowrap;
      }
      .s {
        font-size: calc(clamp(18px, var(--rh) * 0.07, 26px) * var(--af-fs, 1));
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
        color: var(--af-good-text);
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
        color: var(--af-good-text);
      }
      .advice .ic {
        font-size: 1.2em;
      }
      /* Bogenfenster, Farbkleckse, Pillen: getönte Flächen ohne eigenen Rahmen */
      :host(:is([comp="arch"], [comp="cut"], [comp="pill"], [comp="axis"])) .grid {
        gap: 20px;
        padding-top: 0;
        align-content: stretch;
        grid-auto-rows: 1fr;
        text-align: center;
      }
      :host(:is([comp="arch"], [comp="cut"], [comp="pill"], [comp="axis"])) .grid > div {
        min-height: 0;
        display: flex;
        flex-direction: column;
        justify-content: center;
        padding: 20px 14px;
      }
      :host(:is([comp="arch"], [comp="cut"], [comp="pill"])) .v {
        margin-top: 8px;
        font-size: min(clamp(52px, calc(var(--rh) * 0.3), 140px), calc(34cqi * var(--af-wide, 1)));
      }
      :host([comp="arch"]) .grid {
        gap: 12px 20px;
      }
      :host([comp="arch"]) .s {
        margin-top: 4px;
      }
      :host([comp="arch"]) .grid > div {
        border-radius: 999px 999px 10px 10px;
        padding: clamp(14px, calc(var(--rh) * 0.24 - 32px), 90px) 14px 10px;
        background: color-mix(in srgb, var(--af-accent) 20%, transparent);
      }
      :host(:is([comp="cut"], [comp="pill"])) .grid > div {
        --tint: var(--af-accent);
        border-radius: 40px;
        background: color-mix(in srgb, var(--tint) 24%, transparent);
      }
      :host(:is([comp="cut"], [comp="pill"])) .grid > div:nth-child(3n + 2) {
        --tint: var(--af-cold);
      }
      :host(:is([comp="cut"], [comp="pill"])) .grid > div:nth-child(3n) {
        --tint: var(--af-good);
      }
      :host([comp="axis"]) .grid > div + div {
        border-left: 1px solid var(--af-line);
      }
      /* Räume im Motiv der Fernansicht. --p = Lage zwischen „kalt“ (0) und „warm“ (100) */
      :host(:is([comp="enso"], [comp="dial"], [comp="frame"], [comp="well"], [comp="slab"])) .grid {
        gap: 20px;
        padding-top: 0;
        align-content: stretch;
        grid-auto-rows: 1fr;
      }
      :host(:is([comp="enso"], [comp="dial"], [comp="frame"], [comp="well"])) .grid > div {
        display: grid;
        align-content: center;
        justify-items: center;
        text-align: center;
      }
      :host(:is([comp="enso"], [comp="dial"], [comp="frame"], [comp="well"])) .v {
        --d: min(100cqi, calc(var(--rh) * 0.62));
        order: -1;
        position: relative;
        display: grid;
        place-items: center;
        box-sizing: border-box;
        width: var(--d);
        height: var(--d);
        margin: 0 0 12px;
        font-size: calc(var(--d) * 0.3 * var(--af-wide, 1));
      }
      :host(:is([comp="enso"], [comp="dial"], [comp="frame"], [comp="well"], [comp="slab"])) .n {
        color: var(--af-ink);
        font-size: calc(clamp(20px, min(var(--rh) * 0.075, 11cqi), 30px) * var(--af-fs, 1));
        line-height: 1.2;
        overflow-wrap: break-word;
        hyphens: auto;
      }
      :host(:is([comp="enso"], [comp="dial"], [comp="frame"], [comp="well"])) .s {
        margin-top: 4px;
      }
      /* Japandi: jeder Raum ein Tuschekreis, jeder anders gedreht */
      :host([comp="enso"]) .v::before {
        content: "";
        position: absolute;
        inset: 0;
        background: var(--af-ink);
        opacity: 0.78;
        -webkit-mask: ${Ce(mt)} center / contain no-repeat;
        mask: ${Ce(mt)} center / contain no-repeat;
      }
      :host([comp="enso"]) .grid > div:nth-child(3n + 2) .v::before {
        transform: rotate(130deg);
      }
      :host([comp="enso"]) .grid > div:nth-child(3n) .v::before {
        transform: rotate(-105deg);
      }
      /* Cockpit: der farbige Bogen reicht bis zur gemessenen Temperatur */
      :host([comp="dial"]) .v::before,
      :host([comp="dial"]) .v::after {
        content: "";
        position: absolute;
        inset: 0;
      }
      :host([comp="dial"]) .v::before {
        background: repeating-conic-gradient(from 224.4deg, var(--af-ink-2) 0 1.2deg, transparent 1.2deg 13.5deg);
        -webkit-mask: radial-gradient(closest-side, transparent 90%, #000 90.6% 99%, transparent 99.6%);
        mask: radial-gradient(closest-side, transparent 90%, #000 90.6% 99%, transparent 99.6%);
        clip-path: polygon(0 0, 100% 0, 100% 100%, 86% 86%, 50% 50%, 14% 86%, 0 100%);
      }
      :host([comp="dial"]) .v::after {
        background: conic-gradient(from 225deg, var(--af-dial, var(--af-accent)) 0 calc(var(--p, 0) * 2.7deg), var(--af-line) 0 270deg, transparent 0);
        -webkit-mask: radial-gradient(closest-side, transparent 80%, #000 80.8% 86%, transparent 86.8%);
        mask: radial-gradient(closest-side, transparent 80%, #000 80.8% 86%, transparent 86.8%);
      }
      :host([comp="dial"]) .cold {
        --af-dial: var(--af-cold);
      }
      :host([comp="dial"]) .warm {
        --af-dial: var(--af-alert);
      }
      /* Galerie: drei gerahmte Werte, darunter das Schildchen */
      :host([comp="frame"]) .v {
        height: calc(var(--d) * 1.1);
        margin-bottom: 22px;
        border: 8px solid color-mix(in srgb, var(--af-ink) 82%, var(--af-bg));
        background: color-mix(in srgb, var(--af-ink) 5%, var(--af-bg));
        box-shadow: inset 0 0 0 calc(var(--d) * 0.09) color-mix(in srgb, #fff 9%, var(--af-bg)), inset 0 0 0 calc(var(--d) * 0.09 + 1px) var(--af-ink-3), 0 30px 26px -26px rgba(0, 0, 0, 0.55);
      }
      /* Soft UI: Werte in Mulden */
      :host([comp="well"]) .v {
        border-radius: 26%;
        box-shadow: inset 8px 8px 20px var(--af-well-dark, rgba(0, 0, 0, 0.4)), inset -8px -8px 20px var(--af-well-light, rgba(255, 255, 255, 0.07));
      }
      /* Analog: hohe Druckflächen, Name oben, Wert unten */
      :host([comp="slab"]) .grid > div {
        display: grid;
        grid-template-rows: auto auto 1fr;
        align-items: end;
        box-sizing: border-box;
        min-height: 0;
        padding: 24px 22px;
      }
      :host([comp="slab"]) .s {
        order: 1;
        margin-top: 4px;
      }
      :host([comp="slab"]) .v {
        order: 2;
        margin: 0;
        font-size: min(calc(var(--rh) * 0.36), 130px, calc(37cqi * var(--af-wide, 1)));
      }
      /* App-Stile: jeder Raum eine breite Kachel, der Wert groß rechts */
      :host(:is([comp="half"], [comp="dock"], [comp="bento"], [comp="tile"])) .grid > div {
        box-sizing: border-box;
        min-height: 0;
        overflow: hidden;
        border-radius: calc(var(--af-card-radius, 28px) * 0.75);
        background: color-mix(in srgb, var(--af-ink) 7%, transparent);
      }
      /* Der wärmste Raum trägt die Farbe: Analog als Druckfläche, Wohn-App als Kachel in Akzentfarbe */
      :host(:is([comp="slab"], [comp="bento"])) .grid > .top {
        --af-ink: #fff;
        --af-ink-2: rgba(255, 255, 255, 0.92);
        --af-ink-3: rgba(255, 255, 255, 0.92);
        --af-lead: #fff;
        --af-alert: #fff;
        --af-cold: #fff;
        --af-good-text: #fff;
        --af-warn: #fff;
        color: #fff;
        background: var(--af-accent);
      }
      :host([comp="slab"]) .grid {
        gap: 14px;
      }
      :host([comp="slab"]) .grid > div {
        border-radius: 0;
      }
      :host([comp="slab"]) .grid > div:not(.top) {
        background: none;
        border-top: 2px solid var(--af-ink);
      }
      /* Hemma Schlicht: die Fläche geht mit der Temperatur von kühl nach warm */
      :host([comp="half"]) .grid > div {
        background: color-mix(in srgb, color-mix(in srgb, var(--af-warn, var(--af-alert)) calc(var(--p, 50) * 1%), var(--af-cold)) 26%, var(--af-card, transparent));
      }
      /* Hemma Glas: ein Licht von oben, stärker, je wärmer der Raum */
      :host([comp="dock"]) .grid > div {
        background: radial-gradient(60% 160% at 100% 0, color-mix(in srgb, var(--af-accent) calc(10% + var(--p, 50) * 0.4%), transparent), transparent), color-mix(in srgb, var(--af-ink) 6%, transparent);
      }
      .scale {
        display: none;
      }
      /* Zeilen (Standard, solange keine Spaltenzahl eingestellt ist): Name links, Wert groß rechts, darunter eine Linie von
         „kalt“ bis „warm“ mit der Temperatur als Marke. Breite, flache Kacheln behalten die Spalten. */
      @container (aspect-ratio <= 2.2) {
        :host([rows]) .grid {
          --lines: var(--count, 3);
          --rh: calc(100cqh / var(--lines));
          grid-template-columns: 1fr !important;
          grid-auto-rows: 1fr;
          gap: 0;
          padding: 0 var(--af-side-pad, min(44px, 5cqw)) 0 0;
          align-content: stretch;
        }
        :host([rows]) .grid.two {
          --lines: calc((var(--count, 3) + 1) / 2);
          grid-template-columns: 1fr 1fr !important;
          column-gap: 44px;
        }
        :host([rows]) .grid > div {
          position: relative;
          display: grid;
          grid-template: "n v" auto "s v" auto / 1fr auto;
          align-content: center;
          column-gap: 24px;
        }
        :host([rows]) .n {
          grid-area: n;
          align-self: end;
          color: var(--af-ink);
          font-size: calc(clamp(22px, var(--rh) * 0.17, 36px) * var(--af-fs, 1));
        }
        :host([rows]) .s {
          grid-area: s;
          margin-top: 6px;
        }
        :host([rows]) .v {
          grid-area: v;
          align-self: center;
          margin: 0;
          font-size: min(calc(var(--rh) * 0.6), 150px, calc(27cqi * var(--af-wide, 1)));
        }
        :host([rows]) .n {
          min-width: 0;
          overflow-wrap: break-word;
          hyphens: auto;
        }
        :host([rows]) .scale {
          display: block;
          position: absolute;
          inset: auto 0 max(5px, calc(var(--rh) * 0.07));
          height: 2px;
          background: var(--af-line);
        }
        .scale i {
          position: absolute;
          left: calc(var(--p, 50) * 1%);
          top: -5px;
          width: 12px;
          height: 12px;
          margin-left: -6px;
          border-radius: var(--af-mark-radius, 50%);
          background: var(--af-accent);
        }
        .cold .scale i {
          background: var(--af-cold);
        }
        .warm .scale i {
          background: var(--af-alert);
        }
        /* App-Stile: Kacheln mit Abstand statt Linien */
        :host(:is([comp="half"], [comp="dock"], [comp="bento"], [comp="tile"])) .grid {
          gap: 14px;
          padding: 0;
        }
        :host(:is([comp="half"], [comp="dock"], [comp="bento"], [comp="tile"])) .grid > div {
          padding: 0 28px;
        }
        :host(:is([comp="half"], [comp="dock"], [comp="bento"], [comp="tile"])) .s {
          color: var(--af-ink-2);
        }
        :host(:is([comp="half"], [comp="dock"], [comp="bento"], [comp="tile"])) .v {
          font-size: min(calc(var(--rh) * 0.52), 130px, calc(25cqi * var(--af-wide, 1)));
        }
        /* Linien in Schriftfarbe statt der Skala */
        :host(:is([comp="half"], [comp="dock"], [comp="bento"], [comp="tile"], [comp="band"], [comp="print"], [comp="mast"], [comp="sign"], [comp="flap"])) .scale {
          display: none;
        }
        :host([comp="band"]) .grid > div + div {
          border-top: 4px solid var(--af-ink);
        }
        :host(:is([comp="print"], [comp="mast"])) .grid > div + div {
          border-top: 1px solid var(--af-ink);
        }
        :host(:is([comp="sign"], [comp="flap"])) .grid > div + div {
          border-top: 1px solid var(--af-line);
        }
        :host(:is([comp="band"], [comp="tile"], [comp="bento"], [comp="dock"], [comp="half"], [comp="app"], [comp="sign"], [comp="poster"])) .n {
          font-weight: 700;
        }
        :host([comp="band"]) .n {
          font-size: calc(clamp(24px, var(--rh) * 0.24, 44px) * var(--af-fs, 1));
        }
        /* zwei Spalten: die obere Reihe hat keine Linie über sich, die Werte lassen Platz für lange Namen */
        :host([rows]) .grid.two > div:nth-child(2) {
          border-top: 0;
        }
        /* Editorial: der erste Raum ist der Aufmacher, die anderen stehen als Meldungen darunter */
        :host([comp="print"]) .grid:not(.two) {
          grid-template-rows: 1.9fr;
        }
        :host(:is([comp="print"], [comp="mast"])) .n {
          font-family: var(--af-display);
        }
        :host([comp="print"]) .v {
          font-size: min(calc(var(--rh) * 0.44), 90px, calc(20cqi * var(--af-wide, 1)));
        }
        :host([comp="print"]) .grid:not(.two) > div:first-child .v {
          font-size: min(calc(var(--rh) * 0.95), 200px, calc(34cqi * var(--af-wide, 1)));
        }
        /* Fallblatt und Leitsystem: der Wert steht auf seinem Blatt oder Schild */
        :host(:is([comp="flap"], [comp="sign"])) .v {
          padding: 0.06em 0.18em;
          font-size: min(calc(var(--rh) * 0.52), 130px, calc(26cqi * var(--af-wide, 1)));
        }
        :host([comp="flap"]) .v {
          border-radius: 0.08em;
          color: var(--af-flap-ink);
          background: linear-gradient(transparent calc(50% - 1px), rgba(0, 0, 0, 0.75) 0 calc(50% + 2px), transparent 0), var(--af-flap-bg);
        }
        /* Mittelachse: untereinander wie auf einer Speisekarte */
        :host([comp="axis"]) .grid {
          --rh: calc(100cqh / var(--count, 3));
          grid-template-columns: 1fr !important;
          gap: 0;
        }
        :host([comp="axis"]) .grid.two {
          --rh: calc(200cqh / (var(--count, 3) + 1));
          grid-template-columns: 1fr 1fr !important;
        }
        :host([comp="axis"]) .grid > div {
          padding: 0;
        }
        :host([comp="axis"]) .grid > div + div {
          border-left: 0;
          border-top: 1px solid var(--af-line);
        }
        :host([comp="axis"]) .v {
          margin-top: 4px;
          font-size: min(calc(var(--rh) * 0.46), 120px, calc(26cqi * var(--af-wide, 1)));
        }
        :host([comp="axis"]) .s {
          margin-top: 2px;
        }
        :host([rows]) .grid.two .v {
          font-size: min(calc(var(--rh) * 0.5), 100px, calc(17cqi * var(--af-wide, 1)));
        }
        :host([rows]) .grid.two > div {
          column-gap: 12px;
        }
        :host([rows]) .grid.two .n {
          font-size: calc(clamp(18px, min(var(--rh) * 0.12, 5.4cqi), 26px) * var(--af-fs, 1));
        }
        :host([comp="sign"]) .v {
          background: #ffc400;
          --af-photo-shadow: none;
          color: #141414;
          --af-lead: #141414;
        }
      }
      /* Glas: je Raum eine Scheibe über die ganze Höhe – steht die Kachel schon in einer Karte, ohne eigene Scheiben */
      :host([comp="pane"]) .v {
        font-size: min(clamp(72px, calc(var(--rh) * 0.34), 140px), calc(34cqi * var(--af-wide, 1)));
      }
      :host([comp="pane"]) .grid {
        gap: 20px;
        padding-top: 0;
        align-content: stretch;
        grid-auto-rows: 1fr;
        text-align: center;
      }
      :host([comp="pane"]) .grid > div {
        display: grid;
        align-content: center;
        padding: 24px 16px;
        border-radius: var(--af-card-radius, 34px);
        background: var(--af-pane, var(--af-card));
        border: var(--af-pane-border, var(--af-card-border, 0));
        box-shadow: var(--af-pane-shadow, var(--af-card-shadow, none));
        backdrop-filter: var(--af-pane-filter, var(--af-card-filter, none));
        -webkit-backdrop-filter: var(--af-pane-filter, var(--af-card-filter, none));
      }
      /* Bauhaus: jeder Raum eine Farbfläche */
      :host([comp="block"]) .grid {
        gap: 0;
        padding: 0;
        align-content: stretch;
      }
      :host([comp="block"]) .grid > div {
        display: grid;
        align-content: end;
        padding: 24px;
        --af-ink-2: currentColor;
        --af-ink-3: currentColor;
        --af-cold: currentColor;
        --af-alert: currentColor;
        --af-good-text: currentColor;
        --af-warn: currentColor;
        background: #f2b21b;
        color: #14110d;
      }
      :host([comp="block"]) .grid > div:is(:nth-child(6n + 1), :nth-child(6n + 6)) {
        background: #c8321f;
        color: #fff;
      }
      :host([comp="block"]) .grid > div:is(:nth-child(6n + 2), :nth-child(6n + 4)) {
        background: #1d4486;
        color: #fff;
      }
      :host([comp="block"]) .v {
        --af-photo-shadow: none;
        font-size: min(clamp(64px, calc(var(--rh) * 0.34), 140px), calc(32cqi * var(--af-wide, 1)));
      }
      /* kompakt: eine Zeile je Raum – Name links, Temperatur rechts */
      .clist {
        margin-top: calc(10px * var(--af-dense, 1));
      }
      .cr {
        display: flex;
        align-items: baseline;
        gap: 12px;
        padding: calc(8px * var(--af-dense, 1)) 0;
        border-top: 1px solid var(--af-line);
        font-size: calc(19px * var(--af-fs, 1));
      }
      .cr:first-child {
        border-top: 0;
      }
      .cr .n {
        flex: 1;
        min-width: 0;
        white-space: nowrap;
        overflow: hidden;
        text-overflow: ellipsis;
      }
      .cr .hm {
        font-size: calc(16px * var(--af-fs, 1));
        color: var(--af-ink-3);
      }
      .cr .t {
        font-size: calc(24px * var(--af-fs, 1));
      }
      .cold .t {
        color: var(--af-cold);
      }
      .warm .t {
        color: var(--af-alert);
      }
    `];var jp=new Set(["window","door","garage_door","opening"]),Vp=(i,a)=>{let e=i.states[a]?.attributes;return Array.isArray(e?.entity_id)||!!e?.is_hue_group},sn=class extends Q{shouldUpdate(){return!0}items(){let a=this.hass;if(!a)return[];let e=this.options,t=[],n=Date.now(),r=(this.ctx?.told??[]).filter(o=>O(a,o)?.state==="on");if(e.windows==="auto")for(let o of Object.values(a.states))o.entity_id.startsWith("binary_sensor.")&&o.state==="on"&&jp.has(o.attributes.device_class)&&!r.includes(o.entity_id)&&t.push({icon:o.attributes.device_class==="window"?"window":"door",pic:we(o.attributes.device_class==="window"?"window":"door",o),title:p("{name} offen",{name:o.attributes.friendly_name??o.entity_id}),sub:et(a,o.entity_id)??""});else if(Array.isArray(e.windows))for(let o of e.windows)O(a,o.entity)?.state==="on"&&t.push({icon:"window",pic:we("window",O(a,o.entity)),title:p("{name} offen",{name:o.name??oe(a,o.entity)}),sub:o.room??et(a,o.entity)??""});for(let o of e.appliances??[]){let l=O(a,o.entity);l&&l.state===(o.on??"on")&&t.push({icon:o.icon??"washer",title:p("{name} l\xE4uft",{name:o.name??oe(a,o.entity)}),sub:p("seit {time}",{time:Ct(n-new Date(l.last_changed).getTime())})})}if(e.lights==="auto"){let o=Object.values(a.states).filter(l=>l.entity_id.startsWith("light.")&&l.state==="on"&&!Vp(a,l.entity_id));if(o.length){let l=o.map(c=>c.attributes.friendly_name??c.entity_id);t.push({icon:"bulb",title:o.length===1?p("1 Licht an"):p("{n} Lichter an",{n:o.length}),sub:l.slice(0,3).join(", ")+(l.length>3?" \u2026":"")})}}let s=_a(a,e.waste,Number(e.waste_days??2));if(s&&e.waste){let o=String(ge(a,e.waste,"message")??p("M\xFCll"));t.push({icon:"bin",pic:ft(o,void 0,ht(ie(s))),title:o,sub:p("Abholung {when}",{when:Me(s)})})}for(let o of e.extra??[])O(a,o.entity)?.state===(o.state??"on")&&t.push({icon:o.icon??"info",title:o.text??oe(a,o.entity),sub:""});return t.length||t.push({icon:"check",pic:Dt(),title:e.calm_title??p("Alles ruhig"),sub:e.calm_text??(r.length?p("Sonst nichts offen"):p("Nichts offen, nichts l\xE4uft"))}),t.slice(0,Number(e.max??5))}render(){return d`${this.options.label===!1?m:d`<div class="label">${this.options.label??p("Gerade")}</div>`}
      ${this.items().map(a=>d`<div class="item">${a.pic??Lt(a.icon)}<div><div class="a">${a.title}</div>${a.sub?d`<div class="b">${a.sub}</div>`:m}</div></div>`)}`}};sn.styles=[B,P`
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
    `];var on=class extends Q{watched(){return[this.options.entity]}fitToBox(){super.fitToBox();let a=this.renderRoot.querySelector(".card");if(a)for(let e=1;e>.34&&(a.style.setProperty("--k",e.toFixed(2)),!(a.scrollHeight<=a.clientHeight+2&&a.scrollWidth<=a.clientWidth+2));e-=.06);}titlesOn(a,e){let t=this.options,n=`${t.entity}|${a.getTime()}`;if(this.hass&&this.sameDay?.key!==n&&this.loadingKey!==n){this.loadingKey=n;let s=a.toLocaleDateString("sv");bt(this.hass,[t.entity],Math.max(1,ie(a)+1)).then(o=>{let l=c=>Se(c)?c.start.slice(0,10):G(c.start)?.toLocaleDateString("sv");this.sameDay={key:n,titles:[...new Set(o.filter(c=>l(c)===s).map(c=>c.summary).filter(Boolean))]},this.requestUpdate()})}let r=this.sameDay?.key===n&&this.sameDay.titles.length?this.sameDay.titles:[e];return r.includes(e)||!e?r:[e,...r]}nextPickup(){let a=`${this.options.entity}|${new Date().toLocaleDateString("sv")}`;if(this.hass&&this.upcoming?.key!==a&&this.loadingKey!==a){this.loadingKey=a;let e=new Date().toLocaleDateString("sv");bt(this.hass,[this.options.entity],31).then(t=>{let n=o=>Se(o)?o.start.slice(0,10):G(o.start)?.toLocaleDateString("sv"),r=t.find(o=>(n(o)??"")>e),s=r&&n(r);this.upcoming=r&&s?{key:a,start:Se(r)?new Date(`${s}T00:00:00`):G(r.start),titles:[...new Set(t.filter(o=>n(o)===s).map(o=>o.summary).filter(Boolean))]}:{key:a,start:new Date(NaN),titles:[]},this.requestUpdate()})}return this.upcoming?.key===a?this.upcoming.titles.length?this.upcoming:null:void 0}render(){let a=this.options,e=O(this.hass,a.entity),t=G(e?.attributes.start_time);if(!e||!t)return m;let n=a.waste??/waste|abfall|muell|müll|trash/i.test(a.entity??""),r;if(n&&ie(t)<=0){let h=this.nextPickup();if(!h)return m;t=h.start,r=h.titles}if(a.days!=null&&(ie(t)<0||ie(t)>Number(a.days)))return m;r??=this.titlesOn(t,String(e.attributes.message??""));let s=r.length>1?`${r.slice(0,-1).join(", ")} ${p("und")} ${r.at(-1)}`:r[0]??"",o=`${Me(t)}${e.attributes.all_day?"":`, ${p("{time} Uhr",{time:W(t)})}`}`,l=n&&!a.icon?r.map(h=>ft(h,void 0,ht(ie(t)))):!a.icon&&!n?Ge(t,!e.attributes.all_day&&t.getTime()>Date.now()&&t.getTime()-Date.now()<Yt):Lt(a.icon??"bin");if(a.variant==="line")return d`<div class="line">${l}<span>${s} ${o}</span></div>`;let c=ie(t)===1?p("heute Abend"):p("{day} Abend",{day:Me(new Date(t.getTime()-864e5))});return d`<div class="card" style="width:100%">
      <div class="label">${a.label??(n?p("M\xFCll"):p("Termin"))}</div>
      <div class="bigic">${l}</div>
      <div class="big title display" lang=${ke()}>${s}</div>
      <div class="cond">${n?p("Abholung"):""} ${o}</div>
      <div class="sub">${t.toLocaleDateString(re(),{weekday:"long",day:"numeric",month:"long"})}</div>
      ${n?d`<div class="split"><div class="r"><span>${p("Rausstellen")}</span><span>${c}</span></div></div>`:m}
    </div>`}};on.styles=[B,De,Wl,P`
    /* --k: fitToBox verkleinert Bild, Titel und Abstände zusammen, bis alles in die Karte passt */
    .card .bigic { margin-top: calc(26px * var(--k, 1)); }
    .card .bigic .binic { width: calc(92px * var(--k, 1)); height: calc(92px * var(--k, 1)); }
    .card .title { font-size: calc(72px * var(--k, 1)); margin-top: calc(28px * var(--k, 1)); hyphens: auto; }
    .card .cond { font-size: max(20px, calc(28px * var(--k, 1))); }
    .line { font-size: calc(21px * var(--af-fs, 1)); color: var(--af-ink-2); display:flex; gap:10px; align-items:center } .line .ic { color: var(--af-accent); font-size: 22px }`];var Ul=i=>Object.keys(i?.states??{}).filter(a=>a.startsWith("sensor.")&&/waste|abfall|muell|müll|tonne/i.test(a)&&/_(tage|days)$/.test(a)).map(a=>({entity:a,name:a.replace(/^sensor\.(waste_collection_schedule_)?/,"").replace(/_(tage|days)$/,"").split("_").map(e=>e.charAt(0).toUpperCase()+e.slice(1)).join(" ")})),qa=(i,a)=>{let e=a.bins?.length?a.bins:Ul(i),t=new Map;for(let n of e){let r=Mi(i,n.entity);if(r==null||r<0||r>Number(a.days??7))continue;let s=n.name||oe(i,n.entity);t.set(r,[...t.get(r)??[],{name:s,color:n.color}])}return[...t.entries()].sort((n,r)=>n[0]-r[0]).map(([n,r])=>({days:n,bins:r}))},Gr=i=>{if(i<=2)return[p("heute"),p("morgen"),p("\xFCbermorgen")][i];if(i>=7)return p("in {n} Tagen",{n:i});let a=new Date;return a.setDate(a.getDate()+i),p("am {day}",{day:a.toLocaleDateString(re(),{weekday:"long"})})},jl=i=>(i??[]).flatMap(a=>[a.entity??"",...jl(a.conditions)]).filter(Boolean),Fl=520,Kp=["on","run","running","printing","prepare","pause","paused","delayedstart","cleaning"],Gp=(i,a)=>{let e=O(i,a);if(!e||["unknown","unavailable",""].includes(e.state))return null;if(e.attributes.device_class==="timestamp"||/^\d{4}-\d{2}-\d{2}T/.test(e.state)){let r=G(e.state),s=r?r.getTime()-Date.now():0;return s>0?s:null}let t=parseFloat(e.state);if(!Number.isFinite(t)||t<=0)return null;let n=String(e.attributes.unit_of_measurement??"min");return t*(n==="h"?36e5:n==="s"?1e3:6e4)},ln=class extends Q{constructor(){super(...arguments);this.turn=0;this.shown=!1;this.events=[];this.eventsKey="";this.lastParts=new Map;this.leaving=new Map;this.rects=new Map}connectedCallback(){super.connectedCallback(),this.turnTimer=window.setInterval(()=>{(this.options.items??[]).some(e=>e.type==="waste")&&(this.turn++,this.requestUpdate())},6e3)}disconnectedCallback(){super.disconnectedCallback(),clearInterval(this.turnTimer)}updated(e){super.updated(e);for(let t of this.renderRoot.querySelectorAll(".part")){let n=t.dataset.key?this.rects.get(t.dataset.key):void 0;if(n&&this.shown&&!t.classList.contains("out")){let s=t.getBoundingClientRect(),o=n.left-s.left,l=n.top-s.top;(Math.abs(o)>1||Math.abs(l)>1)&&t.animate([{transform:`translate(${o}px, ${l}px)`},{transform:"none"}],{duration:700,easing:"cubic-bezier(0.22, 0.8, 0.24, 1)"})}let r=(t.textContent??"").replace(/\s+/g," ").trim();this.shown&&t.dataset.text!==r&&!t.querySelector(".rot")&&!t.classList.contains("out")&&(t.classList.remove("in"),t.offsetWidth,t.classList.add("in")),t.dataset.text=r}this.shown=!0}watched(){return(this.options.items??[]).flatMap(e=>[e.entity,e.remaining,e.progress,e.detail,...e.entities??[],...(e.list??[]).map(t=>t.entity),...jl(e.show_if),...e.type==="waste"?(e.bins?.length?e.bins:Ul(this.hass)).map(t=>t.entity):[]])}agenda(e){let t=e.entities?.length?e.entities:Object.keys(this.hass?.states??{}).filter(g=>g.startsWith("calendar.")).slice(0,3),n=t.join(",");this.hass&&t.length&&bt(this.hass,t,2).then(g=>{(g!==this.events||n!==this.eventsKey)&&(this.events=g,this.eventsKey=n,this.requestUpdate())});let r=Date.now(),s=r+Number(e.hours??24)*36e5,o=this.events.filter(g=>{let b=G(g.start)?.getTime()??0;return(G(g.end)?.getTime()??0)>r&&b<s&&!(Se(g)&&ie(new Date(b))<0)}),l=o.find(g=>!Se(g))??o[0];if(!l)return null;let c=G(l.start),h=G(l.end),f=Me(c).replace(/^./,g=>g.toUpperCase()),u=Se(l)?`${f}: ${l.summary}`:c.getTime()<=r?p("Jetzt: {what} bis {time}",{what:l.summary,time:W(h)}):`${f} ${W(c)} ${l.summary}`;return d`${e.icon?Lt(e.icon):Ge(c,c.getTime()>r&&c.getTime()-r<Yt&&!Se(l))}<span>${u}</span>`}willUpdate(e){super.willUpdate?.(e),this.rects.clear();for(let t of this.renderRoot?.querySelectorAll?.(".part")??[])t.dataset.key&&this.rects.set(t.dataset.key,t.getBoundingClientRect())}render(){let t=(this.options.items??[]).map(s=>s.show_if?.length&&!s.show_if.every(o=>tt(this.hass,o))?null:s).map(s=>{if(!s)return null;let o=O(this.hass,s.entity);switch(s.type){case"weather":return o?d`${this.ctx?.still?le(qe(o.state)):xt(o.state,Qt(o.attributes))}<span class="num">${ve(o.attributes.temperature,0,"\xB0")}</span><span>${Ae(o.state)}</span>`:null;case"calendar":{let l=_a(this.hass,s.entity,Number(s.days??2));return l?d`<span>${o?.attributes.message??""} ${Me(l)}</span>`:null}case"entity":{if(!o)return null;let l=parseFloat(o.state),c=Number.isFinite(l)?`${q(l,1)}${Bl(o.attributes.unit_of_measurement)}`:o.state;return d`${s.icon?we(s.icon,o):m}<span>${s.name?`${s.name} `:""}${c}</span>`}case"text":return s.text?d`<span>${s.text}</span>`:null;case"agenda":return this.agenda(s);case"status":{if(!o||o.state!==String(s.state??"on"))return null;let l=(s.list??[]).filter(h=>O(this.hass,h.entity)?.state==="on");if(s.list?.length&&!l.length)return null;let c=l.map(h=>h.name??oe(this.hass,h.entity)).join(", ");return d`${we(s.icon??"info",l.length?O(this.hass,l[0].entity):o)}<span>${s.text??s.name??oe(this.hass,s.entity)}${c?` \xB7 ${c}`:""}</span>`}case"device":{let l=s.state?s.state.split(",").map(g=>g.trim()):Kp;if(!o||!l.includes(o.state))return null;let c=te(this.hass,s.progress),h=Gp(this.hass,s.remaining),f=ge(this.hass,s.detail),u=[s.name??oe(this.hass,s.entity),f&&!["unknown","unavailable"].includes(String(f))?String(f):"",c!=null?`${q(c,0)} %`:"",h!=null?s.show_end?p("fertig {time}",{time:W(new Date(Date.now()+h))}):p("noch {time}",{time:Ct(h)}):"",o.state.startsWith("pause")?p("pausiert"):""].filter(Boolean);return d`${Lt(s.icon??"washer")}<span>${u.join(" \xB7 ")}</span>`}case"media":{let c=(s.entities?.length?s.entities:s.entity?[s.entity]:[]).map(g=>O(this.hass,g)).find(g=>g?.state==="playing");if(!c)return null;let h=c.attributes,f=[h.media_title,h.media_series_title??h.media_artist].filter(Boolean).join(" \u2013 ");if(!f)return null;let u=`${f}${h.app_name?` (${h.app_name})`:""}`;return d`${s.icon?Lt(s.icon):Ia(!0)}<span>${s.name??String(h.friendly_name??"").replace(/\s+/g," ")}: ${u}</span>`}case"waste":{let l=qa(this.hass,s);if(!l.length)return null;let c=l[this.turn%l.length],h=c.bins.map(u=>u.name),f=h.length>1?`${h.slice(0,-1).join(", ")} ${p("und")} ${h.at(-1)}`:h[0];return he(`${c.days}|${f}`,d`<span class="rot">${s.icon?Lt(s.icon):m}${c.bins.map(u=>ft(u.name,u.color,ht(c.days)))}<span>${f} ${Gr(c.days)}</span></span>`)}default:return null}}),n=Date.now();t.forEach((s,o)=>{let l=String(o);s?(this.lastParts.set(l,s),this.leaving.delete(l)):this.lastParts.has(l)&&this.shown&&!this.leaving.has(l)&&(this.leaving.set(l,{tpl:this.lastParts.get(l),until:n+Fl}),this.lastParts.delete(l),window.setTimeout(()=>this.requestUpdate(),Fl+20))});for(let[s,o]of this.leaving)o.until<=n&&this.leaving.delete(s);let r=t.map((s,o)=>{let l=String(o),c=this.leaving.get(l);return s?{key:l,tpl:s,out:!1}:c?{key:l,tpl:c.tpl,out:!0}:null}).filter(s=>!!s);return d`<div class="line">
      ${Gt(r,s=>s.key,(s,o)=>d`<span class="part ${s.out?"out":""}" data-key=${s.key}>${o?d`<span class="dot"></span>`:m}${s.tpl}</span>`)}
    </div>`}};ln.styles=[Jt,B,De,P`
      .line {
        display: flex;
        align-items: center;
        flex-wrap: wrap;
        gap: 12px;
        font-size: calc(21px * var(--af-fs, 1));
        color: var(--af-ink-2);
        text-shadow: var(--af-photo-shadow, none);
      }
      .ic {
        filter: var(--af-photo-filter, none);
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
    `];F("af-value",nn);F("af-rooms",rn);F("af-status",sn);F("af-calendar",on);F("af-infoline",ln);var yt=(i,a,e=0)=>Array.from({length:i},(t,n)=>a(n,e+n*360/i)),Yr=(i,a,e=0,t=1)=>`translate(${i} ${a}) rotate(${e}) scale(${t})`,cn="M0 0C34 -28 40 -84 0 -128C-40 -84 -34 -28 0 0Z",ea=(i,a,e,t,n)=>z`<g transform=${Yr(i,a,e,t)}>
  <path d=${cn} fill=${n} /><path d="M0 16V-108M0 -28L20 -48M0 -28L-20 -48M0 -56L19 -76M0 -56L-19 -76" fill="none" stroke="rgba(255, 255, 255, 0.45)" stroke-width="3" stroke-linecap="round" />
</g>`,Fa=(i,a,e,t)=>z`<g transform=${Yr(i,a,t,e)}>
  ${yt(5,(n,r)=>z`<path d="M0 0C30 -16 34 -54 8 -62L0 -54L-8 -62C-34 -54 -30 -16 0 0Z" fill="#eba3ad" transform="rotate(${r})" />`)}
  ${yt(5,(n,r)=>z`<path d="M0 -4V-26" stroke="#b9566a" stroke-width="3" stroke-linecap="round" transform="rotate(${r+36})" />`)}
  <circle r="8" fill="#f3c95f" />
</g>`,Zr=(i,a,e,t,n)=>z`<g transform=${Yr(i,a)} stroke=${n} fill=${n} stroke-linecap="round">
  ${yt(t,(r,s)=>{let o=r%2?e*.72:e;return z`<g transform="rotate(${s})"><path d="M0 ${-e*.24}V${-o}" stroke-width=${e/38} /><circle cy=${-o-e*.09} r=${e/30} stroke="none" /></g>`})}
</g>`,Zp={"saison-winter":()=>z`<g transform="translate(200 200)" stroke="var(--af-accent)" stroke-width="7" stroke-linecap="round" stroke-linejoin="round" fill="none">
    ${yt(6,(i,a)=>z`<g transform="rotate(${a})"><path d="M0 0V-172M0 -64L30 -90M0 -64L-30 -90M0 -100L38 -134M0 -100L-38 -134M0 -138L20 -158M0 -138L-20 -158" /><path d="M0 -44L38.1 -22" /></g>`)}
  </g>`,"saison-weihnachten":()=>z`<g transform="translate(200 190)">
    ${[0,1,2].map(i=>yt(22,(a,e)=>z`<g transform="rotate(${e}) translate(0 ${-(118+i*18)}) rotate(${i===1?68:i?38:108})"><path d=${cn} transform="scale(0.44)" fill=${["#2f6b4c","#4b8a63","#3b7a56"][(a+i)%3]} /></g>`,i*5))}
    ${yt(7,(i,a)=>z`<g transform="rotate(${a}) translate(0 ${-134-i%2*14})"><circle r="9" fill="#c0473c" /><circle cx="15" cy="9" r="7" fill="#d9695c" /></g>`,26)}
    <path d="M0 146C-26 112 -78 104 -82 138C-84 172 -28 168 0 146C26 112 78 104 82 138C84 172 28 168 0 146Z" fill="#c0473c" />
    <path d="M-6 150L-44 206L-24 202L-16 216L4 158ZM6 150L44 206L24 202L16 216L-4 158Z" fill="#a8382f" /><circle cy="146" r="15" fill="#d9695c" />
  </g>`,"saison-silvester":()=>z`${Zr(170,226,150,28,"var(--af-accent)")}${Zr(318,92,66,18,"#b79be8")}${Zr(74,74,44,14,"#7fa6e8")}`,"saison-valentin":()=>z`<g transform="translate(200 214)">
    <path d="M0 150C-176 34 -168 -122 -78 -122C-36 -122 -10 -98 0 -66C10 -98 36 -122 78 -122C168 -122 176 34 0 150Z" fill="var(--af-accent)" />
    <path d="M0 150C-176 34 -168 -122 -78 -122C-36 -122 -10 -98 0 -66C10 -98 36 -122 78 -122C168 -122 176 34 0 150Z" fill="none" stroke="rgba(255, 255, 255, 0.55)" stroke-width="4" transform="translate(0 2) scale(0.82)" />
  </g>`,"saison-ostern":()=>z`<g transform="translate(200 206) rotate(12)">
    <clipPath id="egg"><path d="M0 -172C78 -172 126 -40 126 40C126 118 70 160 0 160C-70 160 -126 118 -126 40C-126 -40 -78 -172 0 -172Z" /></clipPath>
    <g clip-path="url(#egg)">
      <rect x="-140" y="-180" width="280" height="350" fill="#f0c66a" />
      <rect x="-140" y="-92" width="280" height="54" fill="#8fb98b" /><rect x="-140" y="42" width="280" height="54" fill="#e59a8c" />
      <path d=${`M-140 2 ${Array.from({length:14},(i,a)=>`L${-130+a*20} ${a%2?18:-14}`).join(" ")}`} fill="none" stroke="#fffaf0" stroke-width="9" stroke-linejoin="round" />
      ${Array.from({length:9},(i,a)=>z`<circle cx=${-128+a*32} cy="-65" r="8" fill="#fffaf0" /><circle cx=${-128+a*32} cy="69" r="8" fill="#fffaf0" />`)}
    </g>
  </g>`,"saison-halloween":()=>z`<g transform="translate(200 214)">
    <path d="M-10 -96C-16 -132 4 -152 34 -160L42 -136C22 -128 16 -116 18 -94Z" fill="#6f7f45" />
    <ellipse cx="-92" cy="20" rx="72" ry="104" fill="#c9621f" /><ellipse cx="92" cy="20" rx="72" ry="104" fill="#c9621f" />
    <ellipse cx="-48" cy="18" rx="70" ry="114" fill="#dd7428" /><ellipse cx="48" cy="18" rx="70" ry="114" fill="#dd7428" /><ellipse cy="18" rx="58" ry="118" fill="#ee8a36" />
    <g fill="#33180a"><path d="M-84 -4L-54 -48L-26 -4ZM84 -4L54 -48L26 -4ZM-13 24L0 2L13 24Z" /><path d="M-96 42C-50 66 50 66 96 42C82 98 40 112 0 112C-40 112 -82 98 -96 42Z" /></g>
    <path d="M-34 57H-10V78H-34ZM14 112V92H38V107Z" fill="#ee8a36" />
  </g>`,"saison-fruehling":()=>z`<path d="M52 380C110 300 150 250 232 196C286 160 322 110 344 40M170 246C196 262 236 268 280 262M128 288C104 256 92 220 94 178" fill="none" stroke="#8a6a55" stroke-width="9" stroke-linecap="round" />
    ${ea(212,208,-34,.46,"#86a96b")}${ea(306,132,74,.44,"#9dbb7c")}${ea(116,272,112,.42,"#86a96b")}
    ${Fa(246,178,1.12,10)}${Fa(290,262,.94,40)}${Fa(94,166,1,0)}${Fa(338,58,.84,24)}${Fa(158,254,.72,52)}`,"saison-sommer":()=>z`<g transform="translate(200 200)">
    ${yt(20,(i,a)=>z`<path d=${cn} fill="#dd9420" transform="rotate(${a}) translate(0 -58) scale(0.62 0.98)" />`,9)}
    ${yt(20,(i,a)=>z`<path d=${cn} fill="#f2b632" transform="rotate(${a}) translate(0 -54) scale(0.6 0.86)" />`)}
    <circle r="76" fill="#6b4226" />
    ${Array.from({length:90},(i,a)=>{let e=7.4*Math.sqrt(a+.5),t=a*2.39996;return z`<circle cx=${(e*Math.cos(t)).toFixed(1)} cy=${(e*Math.sin(t)).toFixed(1)} r=${a>55?3.2:2.5} fill=${a>55?"#d99a4a":"#a06a3a"} />`})}
  </g>`,"saison-herbst":()=>z`${ea(214,346,16,2.25,"#c8642c")}${ea(150,300,-46,1.35,"#dba23a")}${ea(292,330,62,1.05,"#8f3f2b")}`},Vl=i=>{let a=Zp[i??""];return a?z`<svg class="season" viewBox="0 0 400 400" aria-hidden="true">${a()}</svg>`:m};var Yp=["danger","warning","window","lock","waste","event","done","rain","running"],Ba=class extends Q{constructor(){super(...arguments);this.events=[];this.onForecast=()=>this.requestUpdate()}shouldUpdate(){return!0}willUpdate(e){let t=this.ctx?.forecasts;t&&this.listening!==t&&(this.listening?.removeEventListener("change",this.onForecast),t.addEventListener("change",this.onForecast),this.listening=t);let n=Ji(this.hass,this.source.calendars);this.hass&&n.length&&!this.ctx?.discreet&&bt(this.hass,n,2).then(r=>{r!==this.events&&(this.events=r)})}disconnectedCallback(){super.disconnectedCallback(),this.listening?.removeEventListener("change",this.onForecast),this.listening=void 0}data(e=this.source.weather??en(this.hass)){return{hourly:this.ctx?.forecasts?.get(e,"hourly"),daily:this.ctx?.forecasts?.get(e,"daily"),events:this.ctx?.discreet?[]:this.events}}};Ba.properties={...Q.properties,events:{state:!0}};var dn=class extends Ba{get source(){return this.options}render(){let a=this.options,e=Kr(this.hass,{...this.data(),config:this.ctx?.config,weather:a.weather,bins:a.bins,exclude:a.exclude,discreet:this.ctx?.discreet,off:Yp.filter(t=>a[t]===!1)}).slice(0,Math.max(1,Number(a.max)||1));return e.length?e.map((t,n)=>d`<div class="say ${t.tone??""} ${n?"rest":""}">${t.topic==="done"?Dt():t.icon==="calendar"?Ge(new Date,t.soon):j(t.icon)}<div class="a">${t.text}</div>${t.sub?d`<div class="s num">${t.sub}</div>`:m}</div>`):a.calm?d`<div class="say">${j("check")}<div class="a">${a.calm}</div></div>`:m}};dn.styles=[B,De,P`
      .say {
        display: flex;
        align-items: center;
        gap: 18px;
        max-width: 100%;
        padding: calc(6px * var(--af-dense, 1)) 0;
        text-align: left;
        text-shadow: var(--af-photo-shadow, none);
      }
      .ic {
        font-size: calc(38px * var(--af-fs, 1));
        color: var(--af-accent-text);
      }
      .bad .ic {
        color: var(--af-alert);
      }
      .warn .ic {
        color: var(--af-warn, var(--af-alert));
      }
      .a {
        font-size: calc(34px * var(--af-fs, 1));
        line-height: 1.15;
        font-weight: 500;
        overflow-wrap: anywhere;
        display: -webkit-box;
        -webkit-line-clamp: 2;
        -webkit-box-orient: vertical;
        overflow: hidden;
      }
      .s {
        font-size: calc(22px * var(--af-fs, 1));
        color: inherit;
        opacity: 0.85;
        white-space: nowrap;
      }
      .rest .a {
        font-size: calc(24px * var(--af-fs, 1));
        font-weight: 400;
      }
      .rest .ic {
        font-size: calc(26px * var(--af-fs, 1));
      }
    `];var pn=class extends Ba{get lively(){return super.lively&&this.main.options?.animate!==!1&&this.main.look?.motion!=="off"}get main(){return this.options}get source(){let a=this.main.options??{};return{weather:this.main.type==="weather"?a.entity:a.weather,calendars:a.calendars}}updated(a){this.fit(),document.fonts?.status==="loading"&&document.fonts.ready.then(()=>this.fit()),super.updated(a)}fit(){for(let a=1;a>.3&&(this.style.setProperty("--k",a.toFixed(3)),!(this.scrollHeight<=this.clientHeight+2&&this.scrollWidth<=this.clientWidth+2));a*=.92);}render(){let a=this.main,e=this.data(),t=an(this.hass,a,e);if(!t)return m;let n=a.type==="weather"?["rain"]:a.type==="today"?["event","waste"]:["running"],r=Kr(this.hass,{...e,config:this.ctx?.config,discreet:this.ctx?.discreet,off:n}).find(h=>h.weight>=Ll);this.toggleAttribute("also",!!r);let s=wi[this.ctx?.theme??""]??"";this.setAttribute("comp",s);let o=t.big&&(s==="flap"||s==="tube")?[...t.big].filter(h=>h.trim()).map(h=>d`<i class=${/[\d\p{L}]/u.test(h)?"":"thin"}>${h}</i>`):t.big,l=a.type==="weather"?O(this.hass,a.options?.entity):void 0,c=l&&!this.ctx?.still&&a.options?.animate!==!1?xt(l.state,Qt(l.attributes)):t.machine?d`${Gi(t.machine==="dryer")}`:Vt(t.device)?at(t.device,!0):t.icon==="calendar"?Ge(new Date,t.soon):we(t.icon);return d`<div class="now display num">${W(new Date)}</div>
      ${s==="season"?Vl(this.ctx?.theme):m}
      <div class="body">
        ${t.big?d`<div class="main" style="--n:${t.big.length+2}"><span class="big display num ${t.big.startsWith("1")?"one":""}">${o}</span><span class="pic">${c}</span></div>`:d`<div class="main solo"><span class="pic">${c}</span></div>`}
        <div class="say">
          <h2 class="display" lang=${ke()}>${t.text}</h2>
          ${t.sub?d`<div class="sub num">${t.sub}</div>`:m}
        </div>
      </div>
      ${r?d`<div class="also ${r.tone??""}">${j(r.icon)}<span>${r.text}</span></div>`:m}`}};pn.styles=[Jt,Zi,B,P`
      :host {
        container-type: size;
        display: flex;
        flex-direction: column;
        justify-content: center;
        position: relative;
        overflow: hidden;
      }
      .now {
        position: absolute;
        top: 0;
        right: 0;
        font-size: 44px;
        line-height: 1;
      }
      .main {
        display: flex;
        align-items: center;
        gap: 0.22em;
        font-size: calc(var(--k, 1) * min(48cqh, 112cqw / var(--n, 3)));
      }
      .big {
        line-height: 0.95;
        white-space: nowrap;
      }
      /* Eine 1 hat links viel Luft: große Zahlen stünden sonst eingerückt über ihrem Satz */
      :host(:is([comp=""], [comp="band"], [comp="mark"], [comp="dock"], [comp="bento"], [comp="season"], [comp="tile"], [comp="term"], [comp="device"], [comp="split"], [comp="mast"], [comp="print"], [comp="slab"])) .big.one {
        margin-left: -0.035em;
      }
      .pic {
        display: grid;
        color: var(--af-accent);
        font-size: 0.62em;
      }
      .solo {
        font-size: calc(var(--k, 1) * 190px);
      }
      h2 {
        margin: 0.35em 0 0;
        font-size: max(48px, calc(var(--k, 1) * min(96px, 11cqw)));
        line-height: 1.08;
        text-wrap: balance;
        overflow-wrap: break-word;
        hyphens: auto;
      }
      .sub {
        margin-top: 18px;
        font-size: 34px;
        line-height: 1.3;
        color: var(--af-ink-2);
      }
      .also {
        position: absolute;
        left: 0;
        right: 0;
        /* bündig ragte die Unterlänge vergrößerter Schriften (font-size-adjust) hinaus und fit() schrumpfte die ganze Seite */
        bottom: 0.3em;
        display: flex;
        align-items: center;
        gap: 16px;
        font-size: 34px;
        line-height: 1.2;
      }
      .also .ic {
        color: var(--af-accent-text);
      }
      .also.bad .ic {
        color: var(--af-alert);
      }
      .also.warn .ic {
        color: var(--af-warn, var(--af-alert));
      }
      /* die Zeile unten braucht Platz, damit der Satz nicht hineinläuft */
      :host([also]) {
        padding-bottom: 72px;
      }

      /* Wäsche: die Maschine selbst statt eines Symbols, einfarbig in der Farbe des Zeichens – hält auch auf Farbflächen */
      .mach {
        height: 1.5em;
        width: auto;
        aspect-ratio: 100 / 120;
        overflow: visible;
      }
      .pic .mach :is(.case, .panel, .knob, .door) {
        fill: none;
        stroke: currentColor;
        stroke-width: 3;
      }
      .pic .mach .door {
        stroke-width: 4;
      }
      .pic .mach :is(.led, .cloth, .bubble) {
        fill: currentColor;
      }
      .pic .mach .glass {
        fill: color-mix(in srgb, currentColor 12%, transparent);
      }
      .pic .mach .water {
        fill: color-mix(in srgb, currentColor 38%, transparent);
      }
      .pic .mach .heat {
        stroke: currentColor;
      }
      /* steht sie über oder unter der Zahl, ist Platz für mehr */
      :host(:is([comp="axis"], [comp="enso"], [comp="arch"], [comp="well"], [comp="cut"], [comp="frame"], [comp="dial"], [comp="block"], [comp="half"], [comp="low"], [comp="print"])) .mach {
        height: 2.3em;
      }
      :host([comp="slab"]) .mach {
        height: calc(var(--k, 1) * min(54cqh, 58cqw));
      }

      /* Klartext: Zahl so groß wie möglich, der Satz auf einem Balken über die ganze Breite */
      :host([comp="band"]) .main {
        font-size: calc(var(--k, 1) * min(56cqh, 100cqw / var(--n, 3)));
      }
      :host([comp="band"]) .solo {
        font-size: calc(var(--k, 1) * 220px);
      }
      :host([comp="band"]) .say {
        margin-top: 28px;
        padding: 26px 36px 30px;
        background: var(--af-ink);
        color: var(--af-bg);
        --af-photo-shadow: none;
      }
      :host([comp="band"]) h2 {
        margin: 0;
      }
      :host([comp="band"]) .sub {
        color: inherit;
        margin-top: 10px;
      }

      /* Glas: eine Scheibe in der Mitte */
      :host([comp="pane"]) .body {
        align-self: center;
        box-sizing: border-box;
        max-width: 100%;
        padding: 44px 72px 50px;
        text-align: center;
        border-radius: 48px;
        background: var(--af-card);
        border: var(--af-card-border, 1px solid var(--af-line));
        box-shadow: var(--af-card-shadow, none);
        backdrop-filter: var(--af-card-filter, none);
        -webkit-backdrop-filter: var(--af-card-filter, none);
      }
      :host([comp="pane"]) .main {
        justify-content: center;
        font-size: calc(var(--k, 1) * min(38cqh, 70cqw / var(--n, 3)));
      }

      /* Editorial: die Schlagzeile führt, die Zahl steht in der Randspalte */
      :host([comp="print"]) .body {
        display: grid;
        grid-template-columns: 1.7fr 1fr;
        align-items: center;
        gap: 56px;
      }
      :host([comp="print"]) .say {
        order: -1;
      }
      :host([comp="print"]) h2 {
        margin: 0;
        font-size: max(48px, calc(var(--k, 1) * min(132px, 12cqw)));
        line-height: 1;
      }
      :host([comp="print"]) .main {
        flex-direction: column-reverse;
        align-items: flex-start;
        gap: 0.1em;
        padding-left: 48px;
        border-left: 1px solid var(--af-ink);
        font-size: calc(var(--k, 1) * min(34cqh, 54cqw / var(--n, 3)));
      }

      /* Daheim: zwei große Kacheln nebeneinander, Zeichen oben, Aussage unten */
      :host([comp="tile"]) .body {
        display: grid;
        grid-template-columns: 1fr 1.25fr;
        gap: 24px;
        height: 66cqh;
        margin-top: 64px;
      }
      :host([comp="tile"]) :is(.main, .say) {
        display: flex;
        flex-direction: column;
        justify-content: flex-end;
        min-width: 0;
        box-sizing: border-box;
        padding: 36px 40px;
        border-radius: var(--af-card-radius, 36px);
        background: var(--af-card);
        border: var(--af-card-border, 0);
        backdrop-filter: var(--af-card-filter, none);
        -webkit-backdrop-filter: var(--af-card-filter, none);
      }
      :host([comp="tile"]) .main {
        flex-direction: column-reverse;
        justify-content: space-between;
        align-items: flex-start;
        font-size: calc(var(--k, 1) * min(34cqh, 66cqw / var(--n, 3)));
      }

      /* schmale Kachel: lange Wörter („Waschmaschine“) passen ohne Trennung */
      :host([comp="tile"]) h2 {
        font-size: max(48px, calc(var(--k, 1) * min(104px, 8cqw)));
      }

      /* gemeinsame Fläche der App-Stile */
      :host([comp="bento"]) :is(.main, .say),
      :host([comp="dock"]) .body,
      :host([comp="app"]) .body {
        box-sizing: border-box;
        border-radius: var(--af-card-radius, 36px);
        background: var(--af-card, var(--af-surface));
        border: var(--af-card-border, 0);
        box-shadow: var(--af-card-shadow, none);
        backdrop-filter: var(--af-card-filter, none);
        -webkit-backdrop-filter: var(--af-card-filter, none);
      }
      :host(:is([comp="bento"], [comp="dock"], [comp="half"], [comp="app"])) h2 {
        margin: 0;
        font-size: max(48px, calc(var(--k, 1) * min(88px, 8cqw)));
      }
      /* Wohn-App: eine große Kachel in Akzentfarbe mit Zahl und Zeichen, darunter der Satz */
      :host([comp="bento"]) .body {
        display: grid;
        grid-template-rows: 1fr auto;
        gap: 20px;
        height: 78cqh;
        margin-top: 60px;
      }
      :host([comp="bento"]) .main {
        justify-content: space-between;
        padding: 0 56px;
        background: var(--af-accent);
        color: #fff;
        --af-lead: #fff;
        font-size: calc(var(--k, 1) * min(44cqh, 84cqw / var(--n, 3)));
      }
      :host([comp="bento"]) .solo {
        justify-content: center;
      }
      :host([comp="bento"]) .pic {
        color: inherit;
      }
      :host([comp="bento"]) .say {
        padding: 30px 56px 34px;
      }
      /* Hemma Glas: eine Karte mit einer linken Kante, das Zeichen steht im Lichtkegel wie unter einer Lampe */
      :host([comp="dock"]) .body {
        position: relative;
        display: flex;
        flex-direction: column;
        justify-content: flex-end;
        height: 80cqh;
        margin-top: 60px;
        padding: 44px 56px 50px;
        overflow: hidden;
      }
      :host([comp="dock"]) .body::before {
        content: "";
        position: absolute;
        right: calc(56px + 11cqh - 60cqh);
        top: calc(44px + 11cqh - 60cqh);
        width: 120cqh;
        height: 120cqh;
        background: radial-gradient(closest-side, color-mix(in srgb, var(--af-accent) 34%, transparent), color-mix(in srgb, var(--af-accent) 12%, transparent) 45%, transparent);
        animation: far-ember 9s ease-in-out infinite;
        animation-play-state: var(--af-live, paused);
        --ember: 0.7;
      }
      :host([comp="dock"]) .main {
        font-size: calc(var(--k, 1) * min(44cqh, 92cqw / var(--n, 3)));
      }
      :host([comp="dock"]) :is(.big, .say) {
        position: relative;
      }
      :host([comp="dock"]) .main:not(.solo) .pic {
        position: absolute;
        right: 56px;
        top: 44px;
        font-size: 22cqh;
      }
      :host([comp="dock"]) .say {
        margin-top: 20px;
      }
      /* Hemma Schlicht: eine getönte Fläche mit der Zahl, der Satz ohne Rahmen daneben */
      :host([comp="half"]) .body {
        display: grid;
        grid-template-columns: 1.1fr 1fr;
        align-items: center;
        gap: 64px;
        height: 100%;
      }
      :host([comp="half"]) .main {
        flex-direction: column;
        justify-content: center;
        gap: 0.12em;
        box-sizing: border-box;
        height: 100%;
        min-width: 0;
        border-radius: var(--af-card-radius, 36px);
        background: color-mix(in srgb, var(--af-accent) 16%, var(--af-card, var(--af-surface)));
        font-size: calc(var(--k, 1) * min(48cqh, 84cqw / var(--n, 3)));
      }
      :host([comp="half"]) .main:not(.solo) .pic {
        font-size: 0.4em;
      }
      /* Wie mein HA-Theme: die Kachel-Karte von Home Assistant, ganz groß */
      :host([comp="app"]) .body {
        margin-top: 64px;
        padding: 48px 56px 54px;
      }
      :host([comp="app"]) .main {
        flex-direction: row-reverse;
        justify-content: flex-end;
        gap: 0.24em;
        margin-bottom: 30px;
        font-size: calc(var(--k, 1) * min(40cqh, 78cqw / var(--n, 3)));
      }
      :host([comp="app"]) .pic {
        padding: 0.42em;
        border-radius: 50%;
        background: color-mix(in srgb, var(--af-accent) 20%, transparent);
        font-size: 0.46em;
      }

      /* Bauhaus: die Zahl im Kreis, der Satz auf der Fläche daneben */
      :host([comp="block"]) .body {
        display: grid;
        grid-template-columns: auto 1fr;
        align-items: center;
        gap: 48px;
      }
      :host([comp="block"]) .main {
        --d: calc(var(--k, 1) * min(64cqh, 44cqw));
        flex-direction: column;
        justify-content: center;
        gap: 0;
        width: var(--d);
        height: var(--d);
        border-radius: 50%;
        background: var(--af-accent);
        color: var(--af-on-accent, #fff);
        font-size: min(var(--d) * 0.46, var(--d) * 1.4 / (var(--n, 3) - 1.95));
      }
      :host([comp="block"]) .pic {
        color: inherit;
        font-size: 0.42em;
      }
      :host([comp="block"]) .solo .pic {
        font-size: 1em;
      }
      :host([comp="block"]) h2 {
        margin: 0;
      }
      /* deckend, damit die Formen des Hintergrunds nicht durch die Schrift laufen */
      :host([comp="block"]) .say {
        padding: 32px 36px 36px;
        margin-right: 10px;
        background: var(--af-card);
        border: var(--af-card-border, 0);
        box-shadow: var(--af-card-shadow, none);
      }

      /* ── Eigene Aufbauten je Stil (COMPOSITION in styles.ts). Schmuck bleibt im Kasten: Überstand würde die Zahl schrumpfen ── */
      /* Ambiframe: feiner runder Rahmen wie das Zeichen, der Lichtpunkt oben rechts */
      :host([comp="mark"]) .body {
        position: relative;
        margin-top: 64px;
        padding: 44px 56px 50px;
        border: var(--af-card-border, 1px solid var(--af-line));
        border-radius: 56px;
        background: var(--af-card);
      }
      :host([comp="mark"]) .body::after {
        content: "";
        position: absolute;
        top: 36px;
        right: 36px;
        width: 22px;
        height: 22px;
        border-radius: 50%;
        background: var(--af-accent);
      }
      :host([comp="mark"]) .main {
        font-size: calc(var(--k, 1) * min(46cqh, 104cqw / var(--n, 3)));
      }
      :host([comp="mark"]) .pic {
        color: var(--af-ink-2);
      }

      /* Flächen, die mit einem langen Satz bis unter die Uhr wachsen, beginnen darunter */
      :host(:is([comp="cut"], [comp="block"])) .body {
        margin-top: 60px;
      }

      /* Zahl in einer Form, Satz daneben */
      :host(:is([comp="enso"], [comp="arch"], [comp="well"], [comp="cut"], [comp="frame"])) .body {
        display: grid;
        grid-template-columns: auto 1fr;
        align-items: center;
        gap: 64px;
      }
      :host(:is([comp="enso"], [comp="arch"], [comp="well"], [comp="cut"], [comp="frame"])) .main {
        --d: calc(var(--k, 1) * min(70cqh, 44cqw));
        position: relative;
        box-sizing: border-box;
        flex-direction: column-reverse;
        justify-content: center;
        gap: 0.04em;
        width: var(--d);
        height: var(--d);
        font-size: min(var(--d) * 0.46, var(--d) * 1.4 / (var(--n, 3) - 1.95));
      }
      :host(:is([comp="enso"], [comp="arch"], [comp="well"], [comp="cut"], [comp="frame"])) .pic {
        font-size: 0.34em;
      }
      :host(:is([comp="enso"], [comp="arch"], [comp="well"], [comp="cut"], [comp="frame"])) .solo .pic {
        font-size: 1em;
      }
      :host(:is([comp="enso"], [comp="arch"], [comp="well"], [comp="cut"], [comp="frame"])) h2 {
        margin: 0;
      }
      /* Japandi: Tuschekreis, mit einem Zug gemalt */
      :host([comp="enso"]) .main {
        font-size: min(var(--d) * 0.4, var(--d) * 1.2 / (var(--n, 3) - 1.95));
      }
      :host([comp="enso"]) .main::before {
        content: "";
        position: absolute;
        inset: 0;
        background: var(--af-ink);
        opacity: 0.82;
        -webkit-mask: var(--enso) center / contain no-repeat;
        mask: var(--enso) center / contain no-repeat;
        --enso: ${Ce(mt)};
      }
      /* Boho: Bogenfenster */
      :host([comp="arch"]) .main {
        height: calc(var(--d) * 1.16);
        width: calc(var(--d) * 0.9);
        padding-top: calc(var(--d) * 0.1);
        border-radius: 999px 999px 14px 14px;
        background: var(--af-accent);
        color: var(--af-bg);
        --af-lead: var(--af-bg);
        font-size: min(var(--d) * 0.42, var(--d) * 1.26 / (var(--n, 3) - 1.95));
        box-shadow: inset 0 0 0 12px var(--af-accent), inset 0 0 0 14px color-mix(in srgb, var(--af-bg) 55%, transparent);
      }
      :host(:is([comp="arch"], [comp="cut"])) .pic {
        color: inherit;
      }
      /* Soft-UI: Mulde aus einem Guss */
      :host([comp="well"]) .main {
        border-radius: 25%;
        background: var(--af-bg);
        box-shadow: inset 14px 14px 32px var(--af-well-dark, rgba(0, 0, 0, 0.4)), inset -14px -14px 32px var(--af-well-light, rgba(255, 255, 255, 0.07));
      }
      /* Bilderbuch: mit der Schere ausgeschnitten, der Satz als Sprechblase */
      :host([comp="cut"]) .main {
        border-radius: 56% 44% 48% 52% / 50% 56% 44% 50%;
        background: var(--af-accent);
        color: var(--af-card);
        --af-lead: var(--af-card);
        border: var(--af-card-border, 0);
        box-shadow: var(--af-card-shadow, none);
      }
      :host([comp="cut"]) .say {
        position: relative;
        margin-right: 10px;
        padding: 34px 40px 38px;
        background: var(--af-card);
        border: var(--af-card-border, 0);
        border-radius: 34px;
        box-shadow: var(--af-card-shadow, none);
      }
      :host([comp="cut"]) .say::before {
        content: "";
        position: absolute;
        left: -19px;
        top: calc(50% - 16px);
        width: 32px;
        height: 32px;
        box-sizing: border-box;
        transform: rotate(45deg);
        background: var(--af-card);
        border: var(--af-card-border, 0);
        border-top-color: transparent;
        border-right-color: transparent;
        clip-path: polygon(0 0, 100% 100%, 0 100%);
      }
      /* Galerie: Bild im Passepartout, daneben das Schildchen */
      :host([comp="frame"]) .body {
        align-items: end;
        gap: 48px;
      }
      :host([comp="frame"]) .main {
        width: calc(var(--d) * 1.12);
        background: color-mix(in srgb, var(--af-ink) 5%, var(--af-bg));
        border: 12px solid color-mix(in srgb, var(--af-ink) 82%, var(--af-bg));
        box-shadow: inset 0 0 0 calc(var(--d) * 0.09) color-mix(in srgb, #fff 9%, var(--af-bg)), inset 0 0 0 calc(var(--d) * 0.09 + 1px) var(--af-ink-3), 0 44px 36px -38px rgba(0, 0, 0, 0.6);
        font-size: min(var(--d) * 0.42, var(--d) * 1.26 / (var(--n, 3) - 1.95));
      }
      :host([comp="frame"]) .say {
        padding: 22px 28px 26px;
        border: 1px solid var(--af-line);
        background: color-mix(in srgb, #fff 6%, var(--af-bg));
      }
      :host([comp="frame"]) h2 {
        font-size: max(48px, calc(var(--k, 1) * min(64px, 5cqw)));
      }

      /* Mittelachse: Art déco, Lobby, Landhaus, Aurora – Zierlinie und Schild kommen vom Stil */
      :host(:is([comp="axis"], [comp="dial"], [comp="neon"], [comp="lens"])) .body {
        align-self: center;
        box-sizing: border-box;
        max-width: 100%;
        text-align: center;
      }
      :host([comp="axis"]) .body {
        margin-top: var(--af-plate-top, 0);
        padding: var(--af-plate-pad, 0);
        background: var(--af-plate, none);
        border: var(--af-plate-border, 0);
        box-shadow: var(--af-plate-shadow, none);
      }
      :host([comp="axis"]) .main {
        flex-direction: column-reverse;
        justify-content: center;
        gap: 0.14em;
        font-size: calc(var(--k, 1) * min(48cqh, 88cqw / var(--n, 3)));
      }
      :host([comp="axis"]) .main:not(.solo) .pic {
        display: var(--af-axis-pic, grid);
        font-size: 0.3em;
      }
      :host([comp="axis"]) .solo {
        padding-top: var(--af-axis-crown, 0);
      }
      :host([comp="axis"]) .solo .pic {
        font-size: 0.9em;
      }
      :host([comp="axis"]) .say::before {
        content: "";
        display: block;
        box-sizing: border-box;
        width: min(420px, 60cqw);
        height: 9px;
        margin: 26px auto 22px;
        background: var(--af-axis-rule, none);
      }
      :host([comp="axis"]) .say {
        position: relative;
      }
      :host([comp="axis"]) .say::after {
        content: "";
        position: absolute;
        left: calc(50% - 7px);
        top: -3px;
        width: 14px;
        height: 14px;
        transform: rotate(45deg);
        background: var(--af-axis-gem, none);
      }
      :host([comp="axis"]) h2 {
        margin: 0;
      }

      /* Cockpit: Skalenbogen wie im Kombiinstrument – nur Teilung, kein erfundener Zeigerwert */
      :host([comp="dial"]) .main {
        --d: calc(var(--k, 1) * min(92cqh, 62cqw));
        position: relative;
        flex-direction: column-reverse;
        justify-content: center;
        gap: 0.05em;
        box-sizing: border-box;
        width: var(--d);
        height: calc(var(--d) * 0.72);
        padding-top: calc(var(--d) * 0.06);
        margin: 0 auto;
        font-size: min(var(--d) * 0.46, var(--d) * 1.4 / (var(--n, 3) - 1.95));
      }
      :host([comp="dial"]) .pic {
        font-size: 0.26em;
      }
      :host([comp="dial"]) .main::before,
      :host([comp="dial"]) .main::after {
        content: "";
        position: absolute;
        inset: 0 0 auto;
        height: var(--d);
        clip-path: inset(0 0 28% 0);
      }
      :host([comp="dial"]) .main::before {
        background: repeating-conic-gradient(from 239.6deg, var(--af-ink) 0 0.8deg, transparent 0.8deg 24deg), repeating-conic-gradient(from 239.7deg, var(--af-ink-3) 0 0.5deg, transparent 0.5deg 4.8deg);
        -webkit-mask: radial-gradient(closest-side, transparent 91%, #000 91.4% 99.6%, transparent);
        mask: radial-gradient(closest-side, transparent 91%, #000 91.4% 99.6%, transparent);
      }
      :host([comp="dial"]) .main::after {
        background: conic-gradient(from 240deg, transparent, var(--af-accent) 120deg, transparent 240deg);
        -webkit-mask: radial-gradient(closest-side, transparent 87.6%, #000 88% 88.8%, transparent 89.2%);
        mask: radial-gradient(closest-side, transparent 87.6%, #000 88% 88.8%, transparent 89.2%);
      }
      :host([comp="dial"]) .solo .pic {
        font-size: 0.7em;
      }
      :host([comp="dial"]) h2 {
        margin: 0;
      }

      /* Arcade: Zahl frei, der Satz in einer Leuchtröhre */
      :host(:is([comp="neon"], [comp="lens"])) .main {
        justify-content: center;
        font-size: calc(var(--k, 1) * min(50cqh, 90cqw / var(--n, 3)));
      }
      :host([comp="neon"]) .say {
        margin-top: 30px;
        padding: 26px 44px 30px;
        border: 4px solid var(--af-accent);
        border-radius: 26px;
        box-shadow: 0 0 22px color-mix(in srgb, var(--af-accent) 55%, transparent), inset 0 0 22px color-mix(in srgb, var(--af-accent) 35%, transparent);
      }
      :host(:is([comp="neon"], [comp="lens"])) h2 {
        margin: 0;
      }
      /* Liquid Glass: der Satz schwebt in einer Kapsel */
      :host([comp="lens"]) .body {
        width: 100%;
      }
      :host([comp="lens"]) .say {
        margin-top: 34px;
        padding: 30px 64px 36px;
        border-radius: 110px;
        background: var(--af-card-art, none), var(--af-card);
        border: var(--af-card-border, 0);
        box-shadow: var(--af-card-shadow, none);
        backdrop-filter: var(--af-card-filter, none);
        -webkit-backdrop-filter: var(--af-card-filter, none);
      }

      /* Verspielt: zwei dicke Pillen, leicht versetzt */
      :host([comp="pill"]) .body {
        display: grid;
        justify-items: start;
      }
      :host([comp="pill"]) .main {
        padding: 0.06em 0.34em 0.1em 0.4em;
        border-radius: 999px;
        background: var(--af-accent);
        color: var(--af-pill-ink, #2a1b3d);
        --af-lead: var(--af-pill-ink, #2a1b3d);
        box-shadow: 0 12px 0 color-mix(in srgb, var(--af-accent) 62%, #2a1b3d);
        font-size: calc(var(--k, 1) * min(42cqh, 80cqw / var(--n, 3)));
      }
      :host([comp="pill"]) .pic {
        color: inherit;
      }
      :host([comp="pill"]) .say {
        margin: 34px 0 12px min(12cqw, 140px);
        padding: 28px 56px 34px;
        border-radius: 72px;
        background: var(--af-card);
        box-shadow: var(--af-card-shadow, none);
      }
      :host([comp="pill"]) h2 {
        margin: 0;
      }

      /* Fallblatt: jede Ziffer auf ihrem Blatt, der Satz als Zeile der Tafel */
      :host([comp="flap"]) .main {
        gap: 0.16em;
        font-size: calc(var(--k, 1) * min(46cqh, 110cqw / var(--n, 3)));
      }
      :host(:is([comp="flap"], [comp="tube"])) .big {
        display: flex;
        gap: 0.05em;
      }
      :host(:is([comp="flap"], [comp="tube"])) .big i {
        position: relative;
        display: grid;
        place-items: center;
        min-width: 0.78em;
        height: 1.16em;
        font-style: normal;
      }
      :host(:is([comp="flap"], [comp="tube"])) .big i.thin {
        min-width: 0.44em;
      }
      :host([comp="flap"]) .big i {
        border-radius: 0.07em;
        background: var(--af-flap-bg);
        color: var(--af-flap-ink);
        box-shadow: 0 0.04em 0.08em rgba(0, 0, 0, 0.4), inset 0 1px 0 rgba(255, 255, 255, 0.14);
      }
      :host([comp="flap"]) .big i::after,
      :host([comp="flap"]) .say::after {
        content: "";
        position: absolute;
        left: 0;
        right: 0;
        top: 50%;
        height: max(3px, 0.014em);
        margin-top: -1px;
        background: rgba(0, 0, 0, 0.72);
      }
      :host([comp="flap"]) .say {
        position: relative;
        margin-top: 34px;
        padding: 24px 32px 28px;
        border-radius: 12px;
        background: var(--af-card);
        border: var(--af-card-border, 0);
      }
      :host([comp="flap"]) .say::after {
        display: none;
      }
      :host([comp="flap"]) h2 {
        margin: 0;
      }

      /* Röhre: jede Ziffer glimmt in ihrem Glaskolben */
      :host([comp="tube"]) .main {
        font-size: calc(var(--k, 1) * min(40cqh, 100cqw / var(--n, 3)));
      }
      :host([comp="tube"]) .big {
        gap: 0.08em;
      }
      :host([comp="tube"]) .big i {
        height: 1.4em;
        border-radius: 0.36em 0.36em 0.08em 0.08em;
        border: 1px solid color-mix(in srgb, var(--af-accent) 34%, transparent);
        border-bottom: 0.05em solid color-mix(in srgb, var(--af-accent) 26%, #17181a);
        background:
          linear-gradient(100deg, transparent 12%, rgba(255, 255, 255, 0.13) 17% 21%, transparent 27%),
          radial-gradient(circle, color-mix(in srgb, var(--af-accent) 15%, transparent) 1px, transparent 1.5px) 0 0 / 9px 9px,
          radial-gradient(75% 55% at 50% 52%, color-mix(in srgb, var(--af-accent) 24%, transparent), transparent);
      }
      :host([comp="tube"]) .big i.thin {
        min-width: 0.5em;
        border-radius: 0.24em 0.24em 0.08em 0.08em;
      }

      /* Leitsystem: gelbes Schild mit Piktogramm, darunter der Hinweis */
      :host([comp="sign"]) .main {
        flex-direction: row-reverse;
        justify-content: flex-end;
        gap: 0.24em;
        padding: 0.1em 0.16em;
        background: #ffc400;
        color: #141414;
        --af-lead: #141414;
        --af-photo-shadow: none;
        font-size: calc(var(--k, 1) * min(46cqh, 84cqw / var(--n, 3)));
      }
      :host([comp="sign"]) .big {
        line-height: 1.02;
      }
      :host([comp="sign"]) .pic {
        padding: 0.16em;
        border-radius: 0.08em;
        background: #141414;
        color: #ffc400;
      }
      /* die Uhr stünde auf dem Schild */
      :host([comp="sign"]) .body {
        margin-top: 40px;
      }
      :host([comp="sign"]) h2 {
        margin-top: 30px;
      }

      /* Swiss: Satz oben, darunter die Zahl so groß wie die Fläche */
      :host([comp="poster"]) .body {
        display: flex;
        flex-direction: column;
        justify-content: space-between;
        gap: 24px;
        height: 100%;
      }
      :host([comp="poster"]) .say {
        order: -1;
        padding-right: 170px;
      }
      :host([comp="poster"]) h2 {
        margin: 0;
        line-height: 0.98;
      }
      :host([comp="poster"]) .main {
        justify-content: space-between;
        align-items: flex-end;
        padding-top: 26px;
        border-top: 14px solid var(--af-ink);
        font-size: calc(var(--k, 1) * min(78cqh, 92cqw / (var(--n, 3) * 0.5)));
      }
      :host([comp="poster"]) .big {
        line-height: 0.76;
        margin-left: -0.04em;
        padding-bottom: 0.02em;
      }
      :host([comp="poster"]) .pic {
        font-size: 0.36em;
      }

      /* immer mit Platz für die Zeile darunter: Ohne ihn ragt die Unterlänge der Riesenzahl hinaus und fit() schrumpft alles */
      :host([comp="poster"]) {
        padding-bottom: 92px;
      }

      /* Klar: zwei Hälften wie im StandBy */
      :host([comp="split"]) .body {
        display: grid;
        grid-template-columns: 1.15fr 1fr;
        align-items: center;
        gap: 40px;
      }
      :host([comp="split"]) .main {
        flex-direction: column;
        align-items: flex-start;
        gap: 0.05em;
        font-size: calc(var(--k, 1) * min(72cqh, 54cqw / (var(--n, 3) * 0.36)));
      }
      :host([comp="split"]) .big {
        line-height: 0.8;
      }
      :host([comp="split"]) .main:not(.solo) .pic {
        display: none;
      }
      :host([comp="split"]) h2 {
        margin: 0;
        font-size: max(48px, calc(var(--k, 1) * min(84px, 7cqw)));
      }

      /* Axel: unten auf einer Linie, die Zahl rechts */
      :host([comp="low"]) {
        justify-content: flex-end;
      }
      :host([comp="low"]) .body {
        display: grid;
        grid-template-columns: 1fr auto;
        align-items: end;
        gap: 48px;
        padding-bottom: 24px;
      }
      :host([comp="low"]) .say {
        order: -1;
      }
      :host([comp="low"]) .main {
        flex-direction: column-reverse;
        align-items: flex-end;
        gap: 0.1em;
        font-size: calc(var(--k, 1) * min(56cqh, 92cqw / var(--n, 3)));
      }
      /* Luft für die Unterlänge, sonst schrumpft fit() die ganze Seite */
      :host([comp="low"]) .big {
        line-height: 0.8;
        padding-bottom: 0.14em;
      }
      :host([comp="low"]) .pic {
        font-size: 0.5em;
      }

      /* Papier: Zeitungskopf – Schlagzeile zwischen den Linien, die Zahl darunter */
      :host([comp="mast"]) .body {
        margin-top: 56px;
      }
      :host([comp="mast"]) .say {
        padding: 26px 0 30px;
        border-top: 8px double var(--af-ink);
        border-bottom: 1px solid var(--af-ink);
      }
      :host([comp="mast"]) .body {
        display: flex;
        flex-direction: column-reverse;
      }
      :host([comp="mast"]) h2 {
        margin: 0;
        font-size: max(48px, calc(var(--k, 1) * min(128px, 11cqw)));
        line-height: 1;
      }
      :host([comp="mast"]) .main {
        justify-content: space-between;
        padding-top: 24px;
        font-size: calc(var(--k, 1) * min(40cqh, 80cqw / var(--n, 3)));
      }

      /* Analog: Zahl aus der Druckfarbe ausgespart */
      :host([comp="slab"]) .body {
        display: grid;
        grid-template-columns: 1.1fr 1fr;
        gap: 56px;
        height: 100%;
      }
      :host([comp="slab"]) .say {
        order: -1;
        align-self: end;
        padding-top: 24px;
        border-top: 2px solid var(--af-ink);
      }
      :host([comp="slab"]) h2 {
        margin: 0;
        font-size: max(48px, calc(var(--k, 1) * min(96px, 7.6cqw)));
      }
      :host([comp="slab"]) .main {
        flex-direction: column-reverse;
        justify-content: space-between;
        align-items: flex-start;
        box-sizing: border-box;
        min-width: 0;
        padding: 40px;
        background: var(--af-accent);
        color: var(--af-slab-ink, #fbf6ea);
        --af-lead: var(--af-slab-ink, #fbf6ea);
        font-size: calc(var(--k, 1) * min(50cqh, 88cqw / var(--n, 3)));
      }
      :host([comp="slab"]) .pic {
        color: inherit;
      }
      /* Ohne Zahl trägt das Bild die Farbfläche allein */
      :host([comp="slab"]) .solo .pic {
        font-size: calc(var(--k, 1) * min(50cqh, 60cqw));
      }
      :host([comp="slab"]) .now {
        right: auto;
        left: 0;
      }

      /* Rams: Gerätefront – Anzeige links, Lautsprecher rechts */
      :host([comp="device"]) .body {
        display: grid;
        grid-template-columns: 1fr auto;
        align-items: center;
        column-gap: 48px;
        margin-top: 60px;
        padding: 44px 48px 48px;
        border-radius: 28px;
        background: var(--af-card);
        border: var(--af-card-border, 0);
        box-shadow: var(--af-card-shadow, none);
      }
      :host([comp="device"]) .body::after {
        content: "";
        grid-area: 1 / 2 / 3 / 3;
        width: min(52cqh, 32cqw);
        aspect-ratio: 1;
        border-radius: 50%;
        background: radial-gradient(circle, color-mix(in srgb, var(--af-ink) 62%, var(--af-bg)) 0 4.4px, transparent 5.2px) 50% 50% / 21px 21px;
      }
      :host([comp="device"]) .main {
        font-size: calc(var(--k, 1) * min(42cqh, 58cqw / var(--n, 3)));
      }

      /* Terminal: Fenster mit Kopfzeile, Eingabezeile und Schreibmarke */
      :host([comp="term"]) .body {
        margin-top: 60px;
        padding: 0 40px 40px;
        border: 2px solid var(--af-ink);
      }
      :host([comp="term"]) .body::before {
        content: "";
        display: block;
        height: 34px;
        margin: 0 -40px 30px;
        background: repeating-linear-gradient(0deg, var(--af-ink) 0 3px, transparent 3px 6px);
      }
      :host([comp="term"]) .main {
        font-size: calc(var(--k, 1) * min(42cqh, 80cqw / var(--n, 3)));
      }
      :host([comp="term"]) h2::before {
        content: "> ";
        color: var(--af-accent);
      }
      :host([comp="term"]) h2::after {
        content: "";
        display: inline-block;
        width: 0.56em;
        height: 0.92em;
        margin-left: 0.2em;
        vertical-align: -0.12em;
        background: var(--af-ink);
      }

      /* Pixel: die Matrix füllt die Wand */
      :host([comp="led"]) .main {
        justify-content: space-between;
        font-size: calc(var(--k, 1) * min(66cqh, 92cqw / (var(--n, 3) * 0.7)));
      }
      :host([comp="led"]) .big {
        line-height: 0.86;
        margin-left: -0.04em;
      }
      :host([comp="led"]) h2 {
        margin-top: 24px;
        color: var(--af-accent-text);
      }

      /* Jahreszeiten: die Aussage links, rechts die Zeichnung der Jahreszeit */
      .season {
        position: absolute;
        right: 1cqw;
        top: calc(50% - min(36cqh, 21cqw) + 18px);
        width: min(72cqh, 42cqw);
        height: min(72cqh, 42cqw);
        overflow: visible;
        animation: far-float 11s ease-in-out infinite;
        animation-play-state: var(--af-live, paused);
      }
      :host([comp="season"]) .body {
        max-width: 54cqw;
      }
      :host([comp="season"]) .main {
        font-size: calc(var(--k, 1) * min(44cqh, 74cqw / var(--n, 3)));
      }
      :host([comp="season"]) h2 {
        font-size: max(48px, calc(var(--k, 1) * min(88px, 8cqw)));
      }

      /* Leises Leben je Aufbau (motion.idle: live, sonst angehalten). Bewegung nur nach oben: nach unten würde fit() messen */
      :host([comp="mark"]) .body::after,
      :host([comp="enso"]) .main::before,
      :host([comp="dial"]) .main::after,
      :host([comp="axis"]) .say::after,
      :host([comp="tube"]) .big i,
      :host([comp="neon"]) .say {
        animation: far-ember 6s ease-in-out infinite;
        animation-play-state: var(--af-live, paused);
      }
      :host([comp="tube"]) .big i:nth-child(2n) {
        animation-duration: 7.3s;
      }
      :host([comp="tube"]) .big i,
      :host([comp="neon"]) .say {
        --ember: 0.8;
      }
      :host([comp="enso"]) .main::before {
        --ember: 0.6;
      }
      @keyframes far-ember {
        50% {
          opacity: var(--ember, 0.35);
        }
      }
      :host([comp="pill"]) :is(.main, .say),
      :host([comp="cut"]) .say,
      :host([comp="lens"]) .say {
        animation: far-float 7s ease-in-out infinite;
        animation-play-state: var(--af-live, paused);
      }
      :host([comp="pill"]) .say {
        animation-duration: 8.6s;
      }
      @keyframes far-float {
        50% {
          transform: translateY(-9px);
        }
      }
      :host([comp="term"]) h2::after {
        animation: far-cursor 1.2s steps(1) infinite;
        animation-play-state: var(--af-live, paused);
      }
      @keyframes far-cursor {
        50% {
          opacity: 0;
        }
      }
      @media (prefers-reduced-motion: reduce) {
        :host .body,
        :host .body *,
        :host .body::after,
        :host .body *::before,
        :host .body *::after,
        .season {
          animation: none !important;
        }
      }

      /* hochkant: untereinander */
      @container (aspect-ratio < 1) {
        .main {
          font-size: calc(var(--k, 1) * min(30cqh, 165cqw / var(--n, 3)));
        }
        :host(:is([comp="band"], [comp="low"], [comp="season"])) .main {
          font-size: calc(var(--k, 1) * min(30cqh, 165cqw / var(--n, 3)));
        }
        :host(:is([comp="pane"], [comp="pill"], [comp="sign"], [comp="flap"], [comp="tube"], [comp="mast"], [comp="term"])) .main {
          font-size: calc(var(--k, 1) * min(28cqh, 128cqw / var(--n, 3)));
        }
        :host([comp="tile"]) .main {
          font-size: calc(var(--k, 1) * min(24cqh, 150cqw / var(--n, 3)));
        }
        :host([comp="print"]) .body,
        :host([comp="tile"]) .body,
        :host([comp="block"]) .body {
          grid-template-columns: 1fr;
        }
        :host([comp="tile"]) .body {
          grid-template-rows: 1fr 1fr;
        }
        :host([comp="half"]) .body {
          grid-template: 1fr auto / 1fr;
          gap: 44px;
          box-sizing: border-box;
          padding: 72px 0 24px;
        }
        :host([comp="half"]) .main {
          font-size: calc(var(--k, 1) * min(26cqh, 135cqw / var(--n, 3)));
        }
        :host([comp="dock"]) .main,
        :host([comp="bento"]) .main {
          font-size: calc(var(--k, 1) * min(32cqh, 165cqw / var(--n, 3)));
        }
        :host([comp="dock"]) .body {
          padding: 40px 40px 46px;
        }
        :host([comp="dock"]) .main:not(.solo) .pic {
          right: 40px;
          top: 40px;
          font-size: 26cqw;
        }
        :host([comp="dock"]) .body::before {
          right: calc(40px + 13cqw - 80cqw);
          top: calc(40px + 13cqw - 80cqw);
          width: 160cqw;
          height: 160cqw;
        }
        :host([comp="bento"]) .main {
          flex-direction: column-reverse;
          align-items: flex-start;
          padding: 44px 40px;
        }
        :host([comp="bento"]) .say {
          padding: 28px 40px 32px;
        }
        :host([comp="season"]) .body {
          max-width: none;
          margin-top: auto;
          padding-bottom: 4cqh;
        }
        .season {
          right: 4cqw;
          top: 9cqh;
          width: min(44cqh, 84cqw);
          height: min(44cqh, 84cqw);
        }
        :host([comp="app"]) .main {
          font-size: calc(var(--k, 1) * min(28cqh, 135cqw / var(--n, 3)));
        }
        /* die Zahl füllt gut die halbe Breite – sonst ist sie schmaler als ihr eigener Satz */
        :host(:is([comp="axis"], [comp="lens"], [comp="neon"], [comp="mark"])) .main {
          font-size: calc(var(--k, 1) * min(30cqh, 175cqw / var(--n, 3)));
        }
        :host([comp="mark"]) .main {
          flex-direction: column;
          align-items: flex-start;
          gap: 0.1em;
        }
        :host([comp="mark"]) .main:not(.solo) .pic {
          font-size: 0.42em;
        }
        :host([comp="print"]) .main {
          padding: 32px 0 0;
          border-left: 0;
          border-top: 1px solid var(--af-ink);
          font-size: calc(var(--k, 1) * min(28cqh, 135cqw / var(--n, 3)));
        }
        :host([comp="block"]) .main {
          --d: calc(var(--k, 1) * min(44cqh, 84cqw));
        }
        :host([comp="pane"]) .body {
          padding: 40px 36px 46px;
        }
        :host(:is([comp="enso"], [comp="arch"], [comp="well"], [comp="cut"], [comp="frame"], [comp="split"], [comp="low"], [comp="slab"], [comp="device"])) .body {
          grid-template-columns: 1fr;
          gap: 44px;
        }
        :host(:is([comp="enso"], [comp="arch"], [comp="well"], [comp="cut"], [comp="frame"])) .main {
          --d: calc(var(--k, 1) * min(44cqh, 74cqw));
        }
        :host([comp="cut"]) .say::before {
          left: 72px;
          top: -19px;
          transform: rotate(135deg);
        }
        :host([comp="low"]) .main {
          align-items: flex-start;
          order: -1;
        }
        :host([comp="split"]) h2 {
          font-size: max(48px, calc(var(--k, 1) * min(96px, 11cqw)));
        }
        :host([comp="split"]) .main {
          font-size: calc(var(--k, 1) * min(40cqh, 90cqw / (var(--n, 3) * 0.42)));
        }
        :host([comp="slab"]) .body {
          grid-template-rows: 1fr auto;
          box-sizing: border-box;
          padding-top: 72px;
        }
        :host([comp="slab"]) .say {
          order: 0;
        }
        :host([comp="slab"]) .main {
          font-size: calc(var(--k, 1) * min(34cqh, 165cqw / var(--n, 3)));
        }
        :host([comp="device"]) .main {
          font-size: calc(var(--k, 1) * min(30cqh, 100cqw / var(--n, 3)));
        }
        :host([comp="device"]) .body::after {
          grid-area: auto;
          order: -1;
          width: min(26cqh, 60cqw);
        }
        :host([comp="mark"]) .body {
          padding: 40px 36px 46px;
        }
        :host([comp="axis"]) .body {
          padding: var(--af-plate-pad-tall, 0);
        }
        :host([comp="lens"]) .say {
          padding: 34px 40px 40px;
          border-radius: 64px;
        }
        :host([comp="pill"]) .say {
          margin-left: 0;
          padding: 28px 40px 34px;
        }
      }
    `];F("af-important",dn);F("af-far",pn);var aa=P`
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
`,Xr=i=>i?.state==="on",Xp={full:[520,460]},fn=class extends Q{watched(){let a=this.options;return[a.battery,a.range,a.charging,a.plugged,a.charger_power,a.time_full,a.location,a.lock,a.limit,a.inside_temp,a.outside_temp,a.odometer,a.driving,a.climate,a.door,a.trunk,a.hood,...a.tires??[]]}picture(a){let e=this.options,t=a.plugged&&e.image_charging,n=t?vl(e.plug_at):void 0;if(!Pa(e.image))return Or(t||e.image,a,n);let r=this.lively&&!this.ctx?.calm&&this.ctx?.ticker!==!1;return Or(e.image,a,n,t?(parseInt(e.image_charging,10)||1)-1:0,r)}render(){let a=this.options,e=this.hass;this.density(Xp);let t=te(e,a.battery),n=te(e,a.range),r=te(e,a.limit),s=O(e,a.location),o=Xr(O(e,a.charging)),l=Xr(O(e,a.plugged)),c=te(e,a.charger_power),h=G(ge(e,a.time_full)),f=O(e,a.lock),u=te(e,a.inside_temp),g=te(e,a.outside_temp),b=te(e,a.odometer),w=(a.tires??[]).map(N=>te(e,N)).filter(N=>N!=null).map(N=>N>10?N*.0689476:N),$=Sr(e,s?.state),_=O(e,"zone.home");if(s&&s.state!=="home"&&_&&s.attributes.latitude!=null){let N=Tr(_.attributes.latitude,_.attributes.longitude,s.attributes.latitude,s.attributes.longitude);$=`${$} \xB7 ${q(N,N<10?1:0)} km`}let x=O(e,a.driving),S=!o&&!l&&(x?Xr(x)||["d","r","driving"].includes(x.state.toLowerCase())||Number(x.state)>0:Number(s?.attributes.speed)>1),k=O(e,a.climate),T=!!k&&!["off","unavailable","unknown"].includes(k.state)&&k.attributes.hvac_action!=="off",M=k?.attributes.hvac_action==="cooling"||k?.state==="cool"||k?.state!=="heat"&&k?.attributes.hvac_action!=="heating"&&(g??0)>20,A={door:Qr(O(e,a.door)),trunk:Qr(O(e,a.trunk)),hood:Qr(O(e,a.hood))},v=o?d`${j("charge")}${p("L\xE4dt")}${c?` \xB7 ${q(c,1)} kW`:""}${h?` \xB7 ${p("voll um {time}",{time:W(h)})}`:""}`:l?d`${j("plug")}${p("Angesteckt")}`:d`${j("car")}${S?p("F\xE4hrt"):s?.state==="home"?p("Steht zuhause"):p("Unterwegs")}`,y={pct:t,plugged:l||o,charging:o,driving:S,air:T?M?"cool":"heat":void 0,open:A,color:a.color};return d`<div class="head">
        <div class="label">${a.name??p("Auto")}</div>
        ${s?d`<div class="place">${j("pin")}${$}</div>`:m}
      </div>
      ${a.image?this.picture(y):d`<div class="car">${xl(y)}</div>`}
      <div class="main">
        <div class="pct display num">${q(t,0)}<small>%</small></div>
        ${n!=null?d`<div class="km display num">${q(n,0)}<small>km</small></div>`:m}
      </div>
      <div class="battery">
        <i style="width:${Math.max(0,Math.min(100,t??0))}%"></i>
        ${r!=null&&r<100?d`<b style="left:${r}%"></b>`:m}
      </div>
      <div class="status">${v}</div>
      <div class="facts num">
        ${f?d`<span>${we("lock",f)}${f.state==="locked"?p("Verriegelt"):p("Offen")}</span>`:m}
        ${A.door?d`<span class="open">${j("warning")}${p("T\xFCr offen")}</span>`:m}
        ${A.trunk?d`<span class="open">${j("warning")}${p("Kofferraum offen")}</span>`:m}
        ${A.hood?d`<span class="open">${j("warning")}${p("Motorhaube offen")}</span>`:m}
        ${T?d`<span>${j("wind")}${M?p("Klima k\xFChlt"):p("Klima heizt")}</span>`:m}
        ${u!=null?d`<span>${j("thermo")}${p("Innen {temp}\xB0",{temp:q(u,0)})}</span>`:m}
        ${r!=null?d`<span>${p("Ladelimit {n} %",{n:q(r,0)})}</span>`:m}
        ${g!=null?d`<span>${p("Au\xDFen {temp}\xB0",{temp:q(g,0)})}</span>`:m}
        ${b!=null?d`<span>${q(b,0)} km</span>`:m}
        ${w.length?d`<span class="tires">${j("car")}${w.map(N=>q(N,1)).join(" \xB7 ")} bar</span>`:m}
      </div>`}};fn.styles=[B,P`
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
    `];var Qr=i=>!!i&&["on","open","opening"].includes(i.state),mn=class extends Q{watched(){return(this.options.persons??[]).flatMap(a=>[a.entity,a.location])}render(){let a=this.hass,e=O(a,"zone.home"),t=this.options.persons??[],n=this.density(Be.persons)==="compact";return d`${this.options.label===!1?m:d`<div class="label">${this.options.label??p("Familie")}</div>`}
      ${t.map(r=>{let s=O(a,r.entity);if(!s)return m;let o=r.name??s.attributes.friendly_name??r.entity,l=s.attributes.entity_picture,c=O(a,r.location),h=Sr(a,s.state);if(s.state!=="home"){let f=c?.attributes["Sub Locality"]||c?.attributes.Locality;if(f&&s.state==="not_home"&&(h=f),e&&s.attributes.latitude!=null){let u=Tr(e.attributes.latitude,e.attributes.longitude,s.attributes.latitude,s.attributes.longitude);u>=.3&&(h=`${h} \xB7 ${q(u,u<10?1:0)} km`)}}return d`<div class="row">
          <div class="avatar ${s.state==="home"?"home":""}" style=${l?`background-image:url('${l}')`:""}>${l?"":o.slice(0,1)}</div>
          <div class="grow">
            <div class="a">${o}</div>
            ${n?m:d`<div class="b">${j(s.state==="home"?"home":"pin")}${h}<span class="since">· ${xe(s.last_changed)}</span></div>`}
          </div>
        </div>`})}`}};mn.styles=[B,aa,P`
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
    `];var Kl={cleaning:"Saugt",mowing:"M\xE4ht",docked:"In der Station",returning:"F\xE4hrt zur\xFCck",paused:"Pausiert",idle:"Bereit",error:"St\xF6rung"},ta=(i,a,e)=>{let t=a.split(".")[1];return e.map(n=>`sensor.${t}_${n}`).find(n=>i?.states[n])},Qp=(i,a)=>{let e=i?.entities,t=e?.[a]?.device_id,n=t?Object.values(e??{}).filter(s=>s.device_id===t&&s.entity_id.startsWith("image.")).map(s=>s.entity_id):[],r=a.split(".")[1];return n.find(s=>/map|karte/.test(s))??n[0]??[`image.${r}_map_0`,`image.${r}_map`].find(s=>i?.states[s])},un=class extends Q{vacuums(){return(this.options.vacuums??[]).map(a=>({...a,battery:a.battery??ta(this.hass,a.entity,["batterie","battery"]),status:a.status??ta(this.hass,a.entity,["status"]),room:a.room??ta(this.hass,a.entity,["aktueller_raum","current_room"]),progress:a.progress??ta(this.hass,a.entity,["reinigungsfortschritt","cleaning_progress"]),last_end:a.last_end??ta(this.hass,a.entity,["letztes_reinigungsende","last_clean_end"]),area:a.area??ta(this.hass,a.entity,["reinigungsbereich","cleaning_area"]),map:this.options.maps===!1||a.map===!1?void 0:a.map??Qp(this.hass,a.entity)}))}watched(){return this.vacuums().flatMap(a=>[a.entity,a.battery,a.status,a.room,a.progress,a.last_end,a.area,a.map||void 0]).concat(this.options.map)}render(){let a=this.hass,e=this.vacuums(),t=O(a,this.options.map);return d`${this.options.label===!1?m:d`<div class="label">${this.options.label??(e.length&&e.every(n=>n.entity.startsWith("lawn_mower."))?p("M\xE4hroboter"):p("Saugroboter"))}</div>`}
      ${e.map(n=>{let r=O(a,n.entity);if(!r)return m;let s=ge(a,n.status),o=n.entity.startsWith("lawn_mower."),l=r.state==="cleaning"||r.state==="mowing"||r.state==="returning",c=Kl[r.state]?p(Kl[r.state]):r.state;r.state==="docked"&&s==="charging"&&(c=p("L\xE4dt in der Station"));let h=te(a,n.battery),f=ge(a,n.room),u=te(a,n.progress),g=G(ge(a,n.last_end)),b=te(a,n.area),w=n.map?O(a,n.map)?.attributes.entity_picture:void 0,$=l?`${f??""}${u?` \xB7 ${q(u,0)} %`:""}`:g?`${p("Zuletzt fertig {when}",{when:`${Me(g)} ${W(g)}`})}${b?` \xB7 ${q(b,0)} m\xB2`:""}`:"";return d`<div class="row">
          <div class="badge ${l?"active":""}">${o?at("mower",l):j("robot")}${r.state==="docked"&&s!=="charging"?kl():m}</div>
          <div class="grow">
            <div class="a">${n.name??r.attributes.friendly_name??n.entity}</div>
            <div class="b">${c}${$?` \xB7 ${$}`:""}</div>
            ${l?wl(u,o):m}
          </div>
          ${h!=null?d`<div class="end"><div class="val num">${q(h,0)} %</div><div class="meter"><i style="width:${h}%"></i></div></div>`:m}
          ${w?d`<div class="mini" style="background-image:url('${w}')"></div>`:m}
        </div>`})}
      ${t?.attributes.entity_picture?d`<div class="map"><img src=${t.attributes.entity_picture} alt="Karte" @error=${n=>n.target.style.visibility="hidden"} /></div>`:m}`}};un.styles=[B,aa,P`
      .badge {
        width: 52px;
        height: 52px;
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
    `];var gn=class extends Q{watched(){return(this.options.bins??[]).flatMap(a=>[a.entity,a.out])}render(){let a=this.options,e=Number(a.highlight??1),t=(a.bins??[]).map(n=>({...n,days:Mi(this.hass,n.entity)})).filter(n=>n.days!=null&&n.days>=0).sort((n,r)=>(n.days??99)-(r.days??99)).slice(0,Number(a.max??4));return d`${a.label===!1?m:d`<div class="label">${a.label??p("M\xFCllabfuhr")}</div>`}
      ${t.map(n=>{let r=n.days,s=new Date;s.setDate(s.getDate()+r);let o=r<=2?Me(s):p("in {n} Tagen",{n:q(r,0)});return d`<div class="row ${r<=e?"soon":""}">
          ${ft(n.name,n.color,n.out&&this.hass?.states[n.out]?.state==="on"?"":ht(r))}
          <div class="grow">
            <div class="a">${n.name}</div>
            ${n.out&&this.hass?.states[n.out]?.state==="on"?d`<div class="b" style="color:var(--af-good)">${p("Steht drau\xDFen")} ✓</div>`:r===1?d`<div class="b">${p("Heute Abend rausstellen")}</div>`:r===0?d`<div class="b">${p("Wird heute abgeholt")}</div>`:m}
          </div>
          <div class="end"><div class="val">${o}</div><div class="b num">${s.toLocaleDateString(re(),{weekday:"short",day:"numeric",month:"numeric"})}</div></div>
        </div>`})}`}};gn.styles=[B,aa,P`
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
    `];var Jp=new Set(["motion","occupancy","presence"]),eh=/\s*(bewegungsmelder|bewegungssensor|bewegung|anwesenheitssensor|belegung|occupancy|presence|motion)\s*\d*/gi,bn=class extends Q{shouldUpdate(){return!0}sensors(){let a=this.hass;if(!a)return[];let e=this.options,t=new Set(e.exclude??[]);return(Array.isArray(e.entities)?e.entities:Object.keys(a.states).filter(r=>r.startsWith("binary_sensor.")&&Jp.has(a.states[r].attributes.device_class))).filter(r=>!t.has(r)).map(r=>a.states[r]).filter(Boolean)}render(){let a=this.hass,e=this.options,t=Number(e.within??120)*6e4,n=this.sensors().map(o=>({name:a&&et(a,o.entity_id)||oe(a,o.entity_id).replace(eh,"").trim()||o.entity_id,on:o.state==="on",at:new Date(o.last_changed)})).filter(o=>o.on||Date.now()-o.at.getTime()<t).sort((o,l)=>Number(l.on)-Number(o.on)||l.at.getTime()-o.at.getTime()),r=new Set,s=n.filter(o=>r.has(o.name)?!1:(r.add(o.name),!0)).slice(0,Number(e.max??3));return e.variant==="list"?d`${e.label===!1?m:d`<div class="label">${e.label??p("Bewegung")}</div>`}
        ${s.length?s.map(o=>d`<div class="row">${j("motion")}<div class="grow"><div class="a">${o.name}</div></div><div class="end b ${o.on?"now":""}">${o.on?p("jetzt"):xe(o.at)}</div></div>`):d`<div class="b">${p("Keine Bewegung in letzter Zeit")}</div>`}`:s.length?d`<div class="line">
      ${j("motion")}
      ${s.map((o,l)=>d`${l?d`<span>·</span>`:m}<b>${o.name}</b><span class=${o.on?"now":""}>${o.on?p("jetzt"):xe(o.at)}</span>`)}
    </div>`:e.hide_empty===!1?d`<div class="line">${j("motion")}${p("Ruhig")}</div>`:m}};bn.styles=[B,aa,P`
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
    `];var hn=(i,a)=>{for(let[t,n,r]of a)if(i<=t)return[n,r];let e=a[a.length-1];return[e[1],e[2]]},th=(i,a)=>{switch(i.format){case"aqi":return hn(a,[[50,"gut","good"],[100,"m\xE4\xDFig","warn"],[150,"empfindliche Gruppen","bad"],[1/0,"ungesund","bad"]]);case"uv":return hn(a,[[2,"niedrig","good"],[5,"m\xE4\xDFig","warn"],[7,"hoch","bad"],[1/0,"sehr hoch","bad"]]);case"lux":return hn(a,[[10,"dunkel",""],[300,"d\xE4mmrig",""],[5e3,"hell",""],[1/0,"sonnig","warn"]]);case"humidity":return hn(a,[[34,"trocken","warn"],[60,"gut","good"],[65,"feucht",""],[1/0,"zu feucht","warn"]]);default:return["",""]}},vn=class extends Q{watched(){return(this.options.rows??[]).map(a=>a.entity)}render(){let a=this.options.rows??[];return d`${this.options.label===!1?m:d`<div class="label">${this.options.label??p("Umwelt")}</div>`}
      ${a.map(e=>{let t=O(this.hass,e.entity);if(!t)return m;let n=ge(this.hass,e.entity,e.attribute),r,s=["",""];if(e.format==="rain"||e.format==="onoff"||t.entity_id.startsWith("binary_sensor.")||!e.attribute&&(n==="on"||n==="off")){let o=n==="on";r=o?e.on_text??(e.format==="rain"?p("Regnet"):p("An")):e.off_text??(e.format==="rain"?p("Trocken"):p("Aus")),s=o?["",e.format==="rain"?"warn":""]:["",""]}else{let o=parseFloat(String(n)),l=e.unit??(e.attribute?"":t.attributes.unit_of_measurement??"");r=Number.isFinite(o)?`${q(o,e.decimals??(Math.abs(o)>=100?0:1))}${l?` ${l}`:""}`:String(n??"\u2013"),Number.isFinite(o)&&(s=th(e,o))}return d`<div class="row">
          ${we(e.icon??"info",t,n,e.unit??(e.attribute?"\xB0":t.attributes.unit_of_measurement))}
          <div class="grow"><div class="a">${e.name??t.attributes.friendly_name??e.entity}</div></div>
          <div class="end"><div class="val num ${s[0]?"":s[1]}">${r}</div>${s[0]?d`<div class="q ${s[1]}">${p(s[0])}</div>`:m}</div>
        </div>`})}`}};vn.styles=[B,aa,P`
      .q {
        font-size: calc(16px * var(--af-fs, 1));
        margin-top: 4px;
      }
    `];var xn=class extends Q{watched(){return Ro(this.hass,this.options.entities)}logo(a){let e=wr(a.source);return e?d`<img class="src-logo" src=${e} alt=${a.sender??""} @error=${t=>t.target.hidden=!0} />`:m}card(a){let[e,t]=Wt(a),n=Oo(a),r=a.url?a.url.replace(/^https?:\/\//,"").replace(/\/$/,""):"";return d`<div class="wc ${t}" style=${a.color?`--wc:${a.color}`:""}>
      <div class="h">${this.logo(a)}${a.headline}</div>
      <div class="m">${[d`<span class="lvl">${e}${a.event?` \xB7 ${a.event}`:""}</span>`,n,a.sender].filter(Boolean).map((s,o)=>d`${o?" \xB7 ":""}${s}`)}</div>
      ${a.description?d`<p>${a.description}</p>`:m}
      ${a.instruction?d`<p><span class="k">${p("Empfehlung")}</span>${a.instruction}</p>`:m}
      ${a.params?.length?d`<div class="small">${a.params.join(" \xB7 ")}</div>`:m}
      ${a.areas?d`<div class="small areas">${p("Betroffen")}: ${a.areas}</div>`:m}
      ${r?d`<div class="small">${p("Mehr")}: ${r}</div>`:m}
    </div>`}render(){let a=Ea(this.hass,this.options.entities),e=this.options.label===!1?m:d`<div class="label">${this.options.label??p("Warnungen")}</div>`;return this.options.variant==="full"&&a.length?d`${e}<div class="cards" style="--cols:${Math.min(3,a.length===4?2:a.length)}">${a.map(t=>this.card(t))}</div>`:d`${e}
      ${a.length?a.map(t=>{let[n,r]=Wt(t),s=l=>`${Me(l)} ${W(l)}`,o=t.start&&t.start.getTime()>Date.now()?p("ab {when}",{when:s(t.start)}):t.end?p("bis {when}",{when:s(t.end)}):"";return d`<div class="row">
              <span class=${r}>${j("warning")}</span>
              <div class="grow">
                <div class="a">${this.logo(t)}${t.headline}</div>
                <div class="b ${r}">${[n,o,t.sender].filter(Boolean).join(" \xB7 ")}</div>
                ${t.description?d`<div class="desc">${t.description}</div>`:m}
              </div>
            </div>`}):d`<div class="calm">${j("check")}${this.options.calm_text??p("Keine Warnungen")}</div>`}`}};xn.styles=[B,aa,P`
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
    `];F("af-car",fn);F("af-persons",mn);F("af-vacuum",un);F("af-waste",gn);F("af-activity",bn);F("af-list",vn);F("af-warnings",xn);var Zl="ambiframe-health-log",ah=30,Yl=0,Xl=()=>{Yl++},Ql=()=>{try{return JSON.parse(localStorage.getItem(Zl)??"[]")}catch{return[]}},Wa=(i,a,e)=>{try{localStorage.setItem(Zl,JSON.stringify([...Ql(),{at:Date.now(),kind:i,text:a.slice(0,160),...e?{cause:e}:{}}].slice(-ah)))}catch{}},Jr="ambiframe-heal-reason",Jl="ambiframe-alive",Gl=!1,ec=i=>{try{sessionStorage.setItem(Jr,i)}catch{}},ih=(i=!1)=>{try{localStorage.setItem(Jl,`${Date.now()}${i?" closed":""}`)}catch{}},hg=()=>{let i="",a="";try{i=sessionStorage.getItem(Jr)??"",sessionStorage.removeItem(Jr),a=localStorage.getItem(Jl)??""}catch{}let e=Gl;if(Gl=!0,ih(),i)return Wa("start",p("Neu gestartet: {reason}",{reason:i}));if(e)return Wa("start",p("Karte neu eingeh\xE4ngt (Seite nicht neu geladen)"),"mount");let t=performance.getEntriesByType?.("navigation")[0]?.type,n=Date.now()-parseInt(a,10);if(a&&!a.endsWith("closed")&&n<5*6e4)return Wa("start",p("Browser wurde beendet oder ist abgest\xFCrzt"),"crash");if(t==="reload")return Wa("start",p("Von au\xDFen neu geladen (Fully, HA-App oder Browser)"),"outside");Wa("start",p("Seite ge\xF6ffnet"),a?"outside":void 0)},fg=i=>{let a=i.filter(n=>n.cause==="outside").map(n=>n.at).slice(-4);if(a.length<4)return;let e=a.slice(1).map((n,r)=>n-a[r]),t=e.reduce((n,r)=>n+r,0)/e.length;return t>=5*6e4&&e.every(n=>Math.abs(n-t)<=t*.15)?Math.round(t/6e4):void 0},nh=()=>{let i=performance.memory;return i?.jsHeapSizeLimit?Math.round(i.usedJSHeapSize/i.jsHeapSizeLimit*100)/100:void 0},mg=async()=>{let i;try{let a=await navigator.getBattery?.();a&&(i={level:Math.round(a.level*100)/100,charging:a.charging})}catch{}return{battery:i,memory:nh(),uptime:Math.round(performance.now()/1e3),screen:`${innerWidth}\xD7${innerHeight}@${Math.round(devicePixelRatio*100)/100}`,stalls:Yl,online:navigator.onLine,log:Ql().slice(-15)}};var tc,rh=(i,a)=>customElements.get("ha-camera-stream")?Promise.resolve(!0):window.loadCardHelpers?(tc??=(async()=>{try{let t=await(await window.loadCardHelpers()).createCardElement({type:"picture-entity",entity:a,camera_view:"live",show_name:!1,show_state:!1});t.hass=i,t.style.cssText="position:fixed;left:-9999px;width:10px;height:10px;opacity:0;pointer-events:none",document.body.appendChild(t);let n=await Promise.race([customElements.whenDefined("ha-camera-stream").then(()=>!0),new Promise(r=>setTimeout(()=>r(!1),8e3))]);return t.remove(),n}catch{return!1}})(),tc):Promise.resolve(!1),ac=i=>{let a=i.match(/(?:youtube(?:-nocookie)?\.com\/(?:watch\?v=|live\/|embed\/)|youtu\.be\/)([\w-]{11})/);if(a)return{kind:"youtube",id:a[1]};let e=i.match(/youtube\.com\/channel\/(UC[\w-]+)/);return e?{kind:"youtube",id:`live_stream?channel=${e[1]}`}:/\.m3u8(\?|$)/i.test(i)?{kind:"hls"}:/mjpe?g|video\.cgi|faststream|nphMotionJpeg/i.test(i)?{kind:"mjpeg"}:{kind:"image"}},es=i=>{let a=ac(i);return a.kind==="image"?[i]:a.kind==="youtube"&&a.id&&!a.id.startsWith("live_stream")?[`https://i.ytimg.com/vi/${a.id}/maxresdefault_live.jpg`,`https://i.ytimg.com/vi/${a.id}/hqdefault_live.jpg`]:null},Mg=[["https://www.youtube.com/watch?v=w3zcgctSvFA","Norderney \u2013 Hafen und Wattenmeer (Livebild von YouTube)"],["https://www.youtube.com/watch?v=OmyDLXvaus4","Hamburg \u2013 Michel mit Hafenpanorama (Livebild von YouTube)"],["https://www.youtube.com/watch?v=JwEoLt8NXU8","Hamburg \u2013 Stadt (Livebild von YouTube)"],["https://www.youtube.com/watch?v=SZp1Q6LX7Wk","Cuxhaven-Duhnen \u2013 Strand und Watt (Livebild von YouTube)"],["https://www.youtube.com/watch?v=EH6GNSEvmQE","Renesse \u2013 Strand (Livebild von YouTube)"],["https://webcam.datacreate.de/hasenhorn/webcam-hasenhorn.jpg","Todtnau im Schwarzwald \u2013 Ort und Hasenhorn (Bild)"],["https://imgproxy.windy.com/_/full/plain/current/1615294555/original.jpg","Amrum \u2013 Nebel, Blick aufs Wattenmeer und die Halligen (Bild)"],["https://imgproxy.windy.com/_/full/plain/current/1279200146/original.jpg","Feldberg im Schwarzwald \u2013 Todtnauer H\xFCtte (Bild)"],["https://imgproxy.windy.com/_/full/plain/current/1595461776/original.jpg","Bostalsee im Saarland \u2013 Westufer mit Segelhafen (Bild)"],["https://www.foto-webcam.eu/webcam/zugspitze/current/1200.jpg","Zugspitze (Bild, alle 10 min)"],["https://www.foto-webcam.eu/webcam/wendelstein-ost/current/1200.jpg","Wendelstein Ost (Bild, alle 10 min)"],["https://www.foto-webcam.eu/webcam/herzogstand/current/1200.jpg","Herzogstand \u2013 Kochel- und Walchensee (Bild)"],["https://www.foto-webcam.eu/webcam/muenchen/current/1200.jpg","M\xFCnchen \u2013 Panorama (Bild)"]],sh=15e3,oh=3e3,lh=6e4,ch=1e3,dh=i=>{let a=[i];for(;a.length;){let e=a.shift(),t=e;t.shadowRoot&&a.push(t.shadowRoot);for(let n of Array.from(e.querySelectorAll("*"))){if(n instanceof HTMLVideoElement||n instanceof HTMLImageElement)return n;n.shadowRoot&&a.push(n.shadowRoot)}}return null},Ua=class extends $e{constructor(){super(...arguments);this.mode="live";this.osd="";this.refresh=0;this.fallback="proxy";this.pulling=!1;this.attempt=0;this.native=!1;this.nativeFailed=!1;this.broken=!1;this.stalled=!1;this.watchStart=0;this.onBroken=()=>{this.isConnected&&(this.broken=!0,this.src=void 0,clearTimeout(this.retryTimer),this.retryTimer=window.setTimeout(()=>this.broken=!1,2e4))};this.onLoaded=()=>{this.broken&&(this.broken=!1)}}willUpdate(e){if(e.has("entity")&&(this.src=void 0,this.stalled=!1,this.pulled=void 0,clearInterval(this.stillTimer)),this.fallback==="shared"&&this.hass&&this.entity&&!this.pullTimer&&(this.pull(),this.pullTimer=window.setInterval(()=>{this.pull()},ch)),e.has("url")&&(this.shown=void 0,this.url&&es(this.url)&&this.loadWebcamImage()),e.has("refresh")||e.has("url")){clearInterval(this.refreshTimer);let t=this.url?this.refresh||60:this.refresh;t>0&&(this.refreshTimer=window.setInterval(()=>{this.url?this.loadWebcamImage():(this.src=void 0,this.requestUpdate())},t*1e3))}this.hass&&this.entity&&!this.url&&this.mode==="live"&&!this.native&&!this.nativeFailed&&(customElements.get("ha-camera-stream")?this.native=!0:rh(this.hass,this.entity).then(t=>{t?this.native=!0:this.nativeFailed=!0,this.requestUpdate()}))}async pull(){let e=this.entity;if(!(this.pulling||this.nativeFailed||this.hasAttribute("streaming")||!this.hass?.callWS)){this.pulling=!0;try{let{image:t}=await this.hass.callWS({type:"ambiframe/still",entity:e}),n=new Image;n.src=t,await n.decode?.(),this.isConnected&&e===this.entity&&!this.hasAttribute("streaming")&&(this.pulled=t)}catch{}finally{this.pulling=!1}}}loadWebcamImage(e=this.url?es(this.url):null){let t=this.url;if(!t||!e?.length)return;let[n,...r]=e,s=`${n}${n.includes("?")?"&":"?"}_=${Math.floor(Date.now()/1e3)}`,o=new Image;o.onload=()=>{this.url===t&&(this.shown=s)},o.onerror=()=>{this.url===t&&r.length&&this.loadWebcamImage(r)},o.src=s}renderWebcam(e){if(es(e))return this.shown?d`<img src=${this.shown} alt="" />`:this.placeholder();let t=ac(e);switch(t.kind){case"youtube":{let n=t.id.startsWith("live_stream"),r="autoplay=1&mute=1&controls=0&playsinline=1&modestbranding=1&rel=0&iv_load_policy=3",s=n?`https://www.youtube-nocookie.com/embed/${t.id}&${r}`:`https://www.youtube-nocookie.com/embed/${t.id}?${r}&loop=1&playlist=${t.id}`;return d`<iframe src=${s} allow="autoplay; encrypted-media" title="Webcam"></iframe>`}case"hls":return d`<video src=${e} autoplay muted playsinline loop @loadedmetadata=${Ca}></video>`;case"mjpeg":return this.broken?this.renderBroken():d`<img src=${e} alt="" @error=${this.onBroken} />`;default:return this.shown?d`<img src=${this.shown} alt="" />`:this.placeholder()}}renderBroken(){return this.placeholder()}placeholder(){return this.poster?d`<img class="poster" src=${this.poster} alt="" />`:d`<div class="ph">${le("cam")}<span>${this.osd}</span></div>`}updated(){let e=this.renderRoot.querySelector("ha-camera-stream");if(!e){clearInterval(this.watch),this.watch=void 0,this.removeAttribute("streaming");return}this.watch||(this.watchStart=Date.now(),this.watch=window.setInterval(()=>{let t=dh(e),n=t instanceof HTMLVideoElement&&!!t.error,r=t instanceof HTMLVideoElement?!n&&t.readyState>=2:!!t&&t.complete&&t.naturalWidth>0;e.classList.toggle("playing",r),this.toggleAttribute("streaming",r),r?this.watchStart=Date.now():(n||Date.now()-this.watchStart>sh)&&this.stall()},1e3))}stall(){if(Xl(),clearInterval(this.watch),this.watch=void 0,this.fallback!=="proxy"){this.attempt++,this.requestUpdate();return}this.stalled=!0;let e=()=>{let t=O(this.hass,this.entity)?.attributes.access_token;this.stillSrc=t?`/api/camera_proxy/${this.entity}?token=${t}&t=${Date.now()}`:void 0,this.requestUpdate()};e(),clearInterval(this.stillTimer),this.stillTimer=window.setInterval(e,oh),clearTimeout(this.liveTimer),this.liveTimer=window.setTimeout(()=>{clearInterval(this.stillTimer),this.stalled=!1,this.requestUpdate()},lh)}render(){if(this.url)return this.renderWebcam(this.url);let e=O(this.hass,this.entity);if(this.broken)return this.renderBroken();if(e&&this.entity?.startsWith("image.")){let s=e.attributes.entity_picture;return s?d`<img src=${s} alt="" style="object-fit:contain;background:var(--af-surface)" @error=${this.onBroken} @load=${this.onLoaded} />`:this.placeholder()}if(!e)return this.placeholder();let t=this.pulled??this.poster??e.attributes.entity_picture,n=t?d`<img class="poster" src=${t} alt="" />`:d`<div class="ph poster">${le("cam")}<span>${p("Kamera wird verbunden \u2026")}</span></div>`;if(this.mode==="live"&&this.stalled)return this.stillSrc?d`${n}<img src=${this.stillSrc} alt="" />`:n;if(this.mode==="live"&&this.native)return d`${n}${he(this.attempt,d`<ha-camera-stream .hass=${this.hass} .stateObj=${e} .muted=${!0} .controls=${!1} .fitMode=${"contain"} allow-exoplayer></ha-camera-stream>`)}`;if(this.mode==="live"&&!this.nativeFailed)return n;let r=e.attributes.access_token;if(!this.src&&r){let s=this.mode==="live"?"camera_proxy_stream":"camera_proxy";this.src=`/api/${s}/${this.entity}?token=${r}${this.mode==="snapshot"?`&t=${Date.now()}`:""}`}return this.src?d`<img src=${this.src} alt="" @error=${this.onBroken} @load=${this.onLoaded} />`:this.placeholder()}disconnectedCallback(){super.disconnectedCallback(),this.renderRoot.querySelector("img")?.setAttribute("src","data:,"),clearInterval(this.refreshTimer),clearTimeout(this.retryTimer),clearInterval(this.watch),clearInterval(this.stillTimer),clearTimeout(this.liveTimer),clearInterval(this.pullTimer),this.pullTimer=void 0,this.watch=void 0,this.stalled=!1,this.src=void 0}};Ua.properties={hass:{attribute:!1},entity:{},url:{},mode:{},osd:{},poster:{},refresh:{type:Number},fallback:{},pulled:{state:!0},native:{state:!0},shown:{state:!0},broken:{state:!0}},Ua.styles=P`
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
    :host([streaming]) .ph.poster .ic,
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
    /* Platzhalter bis zum ersten Kamerabild: ruhige dunkle Fläche mit kleinem Kamera-Zeichen – kein großes Logo */
    .ph {
      background: radial-gradient(ellipse 60% 70% at 50% 45%, rgba(255, 255, 255, 0.045), transparent 72%),
        linear-gradient(180deg, #1c1d20 0%, #141517 55%, #0e0f11 100%);
    }
    .ph .ic {
      position: absolute;
      inset: 0;
      margin: auto;
      /* Rückfall für Geräte ohne Container-Einheiten – sonst wäre das SVG 300×150 groß */
      width: 36px;
      height: 36px;
      width: clamp(24px, 9cqmin, 48px);
      height: clamp(24px, 9cqmin, 48px);
      color: rgba(255, 255, 255, 0.26);
    }
    .ph span {
      position: absolute;
      right: 24px;
      top: 22px;
      font: 500 13px/1 ui-monospace, Menlo, monospace;
      color: rgba(255, 255, 255, 0.55);
      letter-spacing: 0.06em;
    }
  `;var yn=class extends V{shouldUpdate(){return!0}render(){let a=this.options.radius??28,e=this.options,t=e.text?this.hass?.states[e.text]:void 0,n=t?.state,r=t&&n&&n!=="unknown"&&n!=="unavailable"?this.hass?.formatEntityState?.(t)??n:void 0;return d`<af-camera-view style="--af-radius:${a}px" .hass=${this.hass} .entity=${e.url?void 0:e.entity} .url=${e.url}
        .mode=${e.mode??"live"} .refresh=${Number(e.refresh??0)} .osd=${e.url?"WEBCAM":"KAMERA"}></af-camera-view>
      ${e.title||r?d`<div class="cap">${e.title?d`<b>${e.title}</b>`:""}${r?d`<span>${r}</span>`:""}</div>`:""}`}};yn.styles=[B,P`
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
    `];var wn=class extends V{constructor(){super(...arguments);this.cardKey="";this.error=""}shouldUpdate(){return!0}updated(){let e=JSON.stringify(this.options.card??null);e!==this.cardKey&&(this.cardKey=e,this.createCard()),this.card&&this.hass&&(this.card.hass=this.hass)}async createCard(){let e=this.options.card;if(this.card=void 0,this.error="",!e?.type)this.error=p("Keine Karte konfiguriert");else if(!window.loadCardHelpers)this.error=p("Karte \u201E{type}\u201C (nur in Home Assistant sichtbar)",{type:String(e.type)});else try{let t=await window.loadCardHelpers();this.card=await t.createCardElement(e),this.card.hass=this.hass}catch(t){this.error=p("Karte nicht ladbar: {error}",{error:String(t)})}this.requestUpdate()}render(){return this.card??(this.error?d`<div class="hint">${this.error}</div>`:m)}};wn.styles=[B,P`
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
    `];F("af-camera-view",Ua);F("af-camera",yn);F("af-card",wn);var ia=P`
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
`,kn=class extends Q{constructor(){super(...arguments);this.events=[];this.loadedAt=0;this.loading=!1}shouldUpdate(){return!0}async load(){let e=this.options.calendars??[];if(!(!this.hass||!e.length||this.loading)){this.loading=!0;try{let t=await this.hass.callWS({type:"call_service",domain:"calendar",service:"get_events",target:{entity_id:e},service_data:{duration:{days:Number(this.options.days??7)}},return_response:!0});this.events=Object.entries(t.response??{}).flatMap(([n,r])=>r.events.map(s=>({...s,calendar:n}))).sort((n,r)=>(G(n.start)?.getTime()??0)-(G(r.start)?.getTime()??0))}catch{this.events=[]}finally{this.loadedAt=Date.now(),this.loading=!1,this.requestUpdate()}}}render(){Date.now()-this.loadedAt>10*6e4&&this.load();let e=this.options,t=Date.now(),n=this.density(Be.agenda)==="compact"?1:Number(e.max??6),r=this.events.filter(l=>(G(l.end)?.getTime()??0)>t).slice(0,n),s=e.label===!1?m:d`<div class="label">${e.label??p("Termine")}</div>`;if(!r.length)return d`${s}<div class="calm">${j("check")}${this.loadedAt?e.empty_text??p("Keine Termine in den n\xE4chsten Tagen"):p("L\xE4dt \u2026")}</div>`;let o="";return d`${s}
      ${r.map(l=>{let c=G(l.start),h=!l.start.includes("T"),f=c.toDateString(),u=f!==o?d`<div class="day">${Ge(c,c.getTime()>t&&c.getTime()-t<Yt&&!h)}${ie(c)<=2?Me(c):c.toLocaleDateString(re(),{weekday:"long",day:"numeric",month:"long"})}</div>`:m;return o=f,d`${u}
          <div class="row">
            <div class="time num ${h?"allday":""}">${h?p("ganztags"):W(c)}</div>
            <div class="grow">
              <div class="a">${l.summary}</div>
              ${e.location!==!1&&l.location?d`<div class="b">${l.location.split(",")[0]}</div>`:m}
            </div>
          </div>`})}`}};kn.styles=[B,ia,P`
      .day {
        font-size: calc(16px * var(--af-fs, 1));
        letter-spacing: 0.14em;
        text-transform: uppercase;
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
      }
    `];var ph=i=>{let a=Number(i.attributes.media_position);if(!Number.isFinite(a))return;let e=i.attributes.media_position_updated_at;return i.state==="playing"&&e&&(a+=(Date.now()-new Date(e).getTime())/1e3),a},ic=i=>{let a=Math.max(0,Math.round(i)),e=Math.floor(a/3600),t=Math.floor(a%3600/60),n=String(a%60).padStart(2,"0");return e?`${e}:${String(t).padStart(2,"0")}:${n}`:`${t}:${n}`},$n=class extends Q{disconnectedCallback(){super.disconnectedCallback(),clearInterval(this.secTimer)}shouldUpdate(){return!0}tickEverySecond(a){a&&!this.secTimer&&(this.secTimer=window.setInterval(()=>this.requestUpdate(),1e3)),!a&&this.secTimer&&(clearInterval(this.secTimer),this.secTimer=void 0)}renderFull(a,e=!1){let t=a.attributes,n=t.entity_picture,r=Number(t.media_duration),s=ph(a),o=r>0&&s!=null,l=o?Math.min(1,Math.max(0,s/r)):0,c=[t.friendly_name,a.state==="paused"?p("pausiert"):""].filter(Boolean).join(" \xB7 "),h=d`<div class="pic" style=${n?`background-image:url('${n}')`:""}>${n?"":Hr(a.state==="playing")}</div>`;return d`<div class=${e?"side":"full"}>
      ${e?he(n??t.media_title,h):d`<div class="art">
            ${n?d`<div class="glow" style="background-image:url('${n}')"></div>`:m}
            ${h}
          </div>`}
      <div class="text">
        ${this.options.label===!1?m:d`<div class="label">${Ia(a.state==="playing")}${this.options.label??p("L\xE4uft gerade")}${c?` \xB7 ${c}`:""}</div>`}
        <div class="title display">${t.media_title??t.app_name??p("Musik")}</div>
        ${t.media_artist?d`<div class="artist">${t.media_artist}</div>`:m}
        ${t.media_album_name&&t.media_album_name!==t.media_title?d`<div class="album">${t.media_album_name}</div>`:m}
        ${o?d`<div class="prog">
              <div class="bar"><i style="transform:scaleX(${l})"></i></div>
              <div class="times num tick"><span>${ic(s)}</span><span>−${ic(r-s)}</span></div>
            </div>`:m}
      </div>
    </div>`}render(){let a=this.options,e=(a.entities??[]).map(l=>O(this.hass,l)).filter(l=>!!l),t=e.find(l=>l.state==="playing")??(a.show_paused?e.find(l=>l.state==="paused"):void 0),n=a.variant==="full"||a.variant==="side";if(this.tickEverySecond(n&&t?.state==="playing"),t&&n)return this.renderFull(t,a.variant==="side");let r=a.label===!1?m:d`<div class="label">${a.label??p("L\xE4uft gerade")}</div>`;if(!t)return d`${r}<div class="calm">${j("check")}${a.empty_text??p("Gerade l\xE4uft nichts")}</div>`;let s=t.attributes,o=s.entity_picture;return d`${r}
      <div class="wrap">
        <div class="cover" style=${o?`background-image:url('${o}')`:""}>${o?"":Hr(t.state==="playing")}</div>
        <div class="grow">
          <div class="title display">${s.media_title??s.app_name??p("Musik")}</div>
          ${s.media_artist?d`<div class="artist">${s.media_artist}</div>`:m}
          <div class="where">${Ia(t.state==="playing")}${s.friendly_name}${t.state==="paused"?` \xB7 ${p("pausiert")}`:""}${s.source?` \xB7 ${s.source}`:""}</div>
        </div>
      </div>`}};$n.styles=[B,ia,P`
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
        color: var(--af-accent-text);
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
      .sc-bars {
        color: var(--af-accent);
        flex: none;
      }
      .label .sc-bars {
        font-size: 1.25em;
        margin-right: 0.5em;
        vertical-align: -0.18em;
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
        width: min(56cqh, 80cqw);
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
        filter: blur(70px) saturate(1.3);
        opacity: 0.35;
        transform: scale(1.02) translateY(10px);
      }
      :is(.full, .side) .pic {
        border: 1px solid var(--af-line);
        box-shadow: 0 14px 40px rgba(0, 0, 0, 0.2);
        display: grid;
        place-items: center;
        font-size: 120px;
        color: var(--af-accent-text);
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
        font-size: calc(60px * var(--af-fs, 1));
        line-height: 1.1;
        margin-top: 10px;
        -webkit-line-clamp: 2;
        text-wrap: balance;
      }
      :is(.full, .side) .artist {
        font-size: calc(34px * var(--af-fs, 1));
        margin-top: 8px;
      }
      :is(.full, .side) .album {
        font-size: calc(22px * var(--af-fs, 1));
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
        margin-top: 10px;
        font-size: calc(20px * var(--af-fs, 1));
        color: var(--af-ink-2);
      }
    `];var nc={cotton:"Baumwolle",synthetic:"Pflegeleicht",mix:"Mix",super_40:"Super 40'",outdoor:"Outdoor",time_cold:"Zeitprogramm kalt",time_warm:"Zeitprogramm warm",jeans:"Jeans",down_feathers:"Daunen",pillow:"Kopfkissen",business_shirts:"Hemden",dessous:"Dessous",hygiene:"Hygiene",towels:"Handt\xFCcher",wool:"Wolle",delicate_silk:"Fein/Seide",quick_15:"Super 15'",sport_fitness:"Sport/Fitness",easy_care:"Pflegeleicht"},rc=(i,a)=>{let e=a?O(i,a):void 0,t=String(e?.state??"");if(!t||["unknown","unavailable","none","off","idle"].includes(t.toLowerCase()))return"";let n=i?.formatEntityState?.(e);if(n&&n!==t)return n;let r=t.replace(/^.*_program_/,"");if(nc[r])return p(nc[r]);let s=t.includes("_")&&!t.includes(" ")?r.replace(/_/g," "):t;return s.charAt(0).toUpperCase()+s.slice(1)},Mn=class extends Q{watched(){return(this.options.items??[]).flatMap(a=>[a.running,a.power,a.progress,a.end,a.cost,a.program])}render(){let a=this.options,e=this.hass,t=(a.items??[]).filter(r=>O(e,r.running)?.state==="on"),n=a.label===!1?m:d`<div class="label">${a.label??p("Ger\xE4te")}</div>`;return t.length?(this.toggleAttribute("variant",!1),a.variant==="cards"&&this.setAttribute("variant","cards"),a.variant==="cards"?d`${n}
        <div class="cards">
          ${t.map(r=>{let s=G(O(e,r.running)?.last_changed),o=te(e,r.power),l=te(e,r.progress),c=G(ge(e,r.end)),h=te(e,r.cost),f=rc(e,r.program),u=Kt(r);return d`<div class="unit">
              ${u&&!["washer","dryer"].includes(u)?d`<div class="mach dev">${at(u,!0)}</div>`:Gi(Ki(r))}
              <div class="info">
                <div class="name">${r.name}</div>
                ${f?d`<div class="prog">${f}</div>`:m}
                ${c?d`<div class="watt display num">${W(c)}</div><div class="done">${p("fertig")}</div>`:l!=null?d`<div class="watt display num">${q(l,0)}<small>%</small></div>`:o!=null?d`<div class="watt display num">${q(o,0)}<small>W</small></div>`:m}
                <div class="facts num">
                  ${s?d`<span>${p("l\xE4uft seit {time}",{time:Ct(Date.now()-s.getTime())})}</span>`:m}
                  <span>${[o!=null&&(c||l!=null)?`${q(o,0)} W`:"",h!=null&&h>0?p("bisher {cost}",{cost:`${q(h,2)} \u20AC`}):""].filter(Boolean).join(" \xB7 ")}</span>
                </div>
                ${l!=null?d`<div class="meter"><i style="width:${l}%"></i></div>`:m}
              </div>
            </div>`})}
        </div>`:d`${n}
      ${t.map(r=>{let s=G(O(e,r.running)?.last_changed),o=te(e,r.power),l=te(e,r.progress),c=G(ge(e,r.end)),h=te(e,r.cost),f=[rc(e,r.program),s?p("seit {time}",{time:W(s)}):"",c&&l!=null?`${q(l,0)} %`:"",o!=null?`${q(o,0)} W`:"",h!=null&&h>0?`${q(h,2)} \u20AC`:""].filter(Boolean);return d`<div class="row">
          ${Vt(Kt(r))?at(Kt(r),!0):j(r.icon??"washer")}
          <div class="grow">
            <div class="a">${r.name}</div>
            <div class="b num">${f.join(" \xB7 ")}</div>
            ${l!=null?d`<div class="meter"><i style="width:${l}%"></i></div>`:m}
          </div>
          ${c?d`<div class="end num">${W(c)}</div>`:l!=null?d`<div class="end num">${q(l,0)} %</div>`:m}
        </div>`})}`):d`${n}<div class="calm">${Dt()}${a.empty_text??p("Nichts l\xE4uft gerade")}</div>`}};Mn.styles=[B,ia,Zi,P`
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
      .mach.dev svg {
        display: block;
        width: 100%;
        height: 100%;
        color: var(--af-ink-2);
      }
      .mach {
        flex: none;
        height: min(38cqh, 260px);
        width: auto;
        aspect-ratio: 100 / 120;
        overflow: visible;
        margin-top: 24px; /* Platz für die aufsteigende Wärme */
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
      .info .watt {
        font-size: min(clamp(48px, 13cqh, 96px), calc(24cqw * var(--af-wide, 1)));
        line-height: 1;
        margin-top: 12px;
      }
      .info .watt small {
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
      .info .meter {
        margin-top: 12px;
      }
      /* hochkant: Karten untereinander, Maschine links, Zahlen rechts */
      @container geraete (aspect-ratio < 1) {
        .cards {
          grid-auto-flow: row;
          grid-auto-columns: auto;
          grid-auto-rows: minmax(0, 1fr);
        }
        .unit {
          flex-direction: row;
          justify-content: center;
          gap: 40px;
          padding: 16px 36px;
          text-align: left;
        }
        .mach {
          height: min(62cqh, 240px);
        }
        .info {
          width: auto;
          flex: 0 1 320px;
        }
        .info .watt {
          font-size: min(clamp(44px, 22cqh, 96px), calc(18cqw * var(--af-wide, 1)));
        }
        .info .meter {
          margin-left: 0;
        }
      }
    `];var Sn=class extends Q{watched(){return(this.options.covers??[]).map(a=>a.entity)}render(){let a=this.options,e=(a.covers??[]).map(l=>({...l,s:O(this.hass,l.entity)})).filter(l=>l.s),t=l=>{let c=l.s,h=typeof c.attributes.current_position=="number"?c.attributes.current_position:c.state==="closed"||c.state==="closing"?0:c.state==="open"||c.state==="opening"?100:null;return h!=null&&l.invert&&(h=100-h),h},n=l=>l.s.attributes.device_class==="awning",r=e.filter(l=>!n(l)),s=r.filter(l=>(t(l)??100)<10).length,o=a.only_open?e.filter(l=>(t(l)??100)>=10):e;return d`${a.label===!1?m:d`<div class="label">${a.label??p("Rolll\xE4den")}</div>`}
      ${r.length?d`<div class="sum display num">${s}<small>${p("von {n} geschlossen",{n:r.length})}</small></div>`:m}
      ${o.map(l=>{let c=t(l),h=n(l),f=c!=null&&c<=2,u=h?c!=null&&c>2?"awning_out":"awning":f?"shutter":"shutter_open",g=c==null?"\u2013":h?c<=2?p("eingefahren"):c>=98?p("ausgefahren"):`${q(c,0)} %`:c>=98?p("offen"):c<=2?p("zu"):`${q(c,0)} %`;return d`<div class="row ${f?"shut":""}">
          ${!h&&c!=null?Ir(c,l.s.attributes.device_class==="garage"):j(u)}
          <div class="grow">
            <div class="a">${l.name??l.s.attributes.friendly_name}</div>
            ${c!=null&&c>2&&c<98?d`<div class="pos"><i style="width:${h?c:100-c}%"></i></div>`:m}
          </div>
          <div class="end num">${g}</div>
        </div>`})}`}};Sn.styles=[B,ia,P`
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
    `];var Tn=class extends Q{watched(){let{devices:a,low:e}=Si(this.hass,this.options);return[...a.flatMap(t=>[t.id,t.id.replace(/_level$/,"_state")]),...e.map(t=>t.id)]}row(a,e){let t=Number(this.options.threshold??21),n=a.level!=null&&a.level<t;return d`<div class="row ${e?"lowrow":""}">
      ${(e||a.kind==="other")&&a.level!=null?Ha(a.level,n||e):j(e||a.kind==="other"?"battery":a.kind)}
      <div class="grow">
        <div class="a">${a.name}${a.charging?j("bolt","bolt"):m}</div>
        ${a.level!=null?d`<div class="meter"><i class=${a.charging?"charging":n||e?"low sc sc-low":""} style="width:${Math.max(2,Math.min(100,a.level))}%"></i></div>`:m}
      </div>
      <div class="end pct num">${a.level!=null?`${q(a.level,0)} %`:p("schwach")}</div>
    </div>`}render(){let a=this.options,{devices:e,low:t}=Si(this.hass,a),n=a.part??"both",r=Number(a.max??(n==="low"?7:5)),s=n==="low"?p("Batterie wechseln"):p("Akkus"),o=a.label===!1?m:d`<div class="label">${a.label??s}</div>`,l=t.length?d`${n==="both"?d`<div class="sub">${p("Batterie wechseln")}</div>`:m}
          ${t.slice(0,r).map(c=>this.row(c,!0))}
          ${t.length>r?d`<div class="more">${p("+ {n} weitere",{n:t.length-r})}</div>`:m}`:d`<div class="calm">${j("check")}${n==="low"?p("Alle Batterien in Ordnung"):p("Zubeh\xF6r: alle Batterien in Ordnung")}</div>`;return d`${o} ${n!=="low"?e.map(c=>this.row(c,!1)):m} ${n!=="devices"?l:m}`}};Tn.styles=[B,ia,P`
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
    `];var zn=class extends Q{constructor(){super(...arguments);this.rows=[];this.loaded=!1;this.key=""}willUpdate(){let e=`${new Date().toDateString()}|${Math.floor(Date.now()/6e5)}|${JSON.stringify([this.options.devices,this.options.exclude])}`;this.hass&&e!==this.key&&(this.key=e,this.load())}async devices(){let e=(this.options.devices??[]).filter(t=>t.entity);if(e.length)return e.map(t=>({id:t.entity,name:t.name}));try{return((await this.hass.callWS({type:"energy/get_prefs"})).device_consumption??[]).map(n=>({id:n.stat_consumption,name:n.name}))}catch{return[]}}async load(){let e=new Set(this.options.exclude??[]),t=(await this.devices()).filter(r=>!e.has(r.id)),n=await Promise.all(t.map(async r=>{try{let s=await this.hass.callWS({type:"recorder/statistic_during_period",statistic_id:r.id,calendar:{period:"day"},types:["change"]}),o=typeof s.change=="number"?s.change:NaN,l=String(O(this.hass,r.id)?.attributes.unit_of_measurement??"kWh");if(l==="Wh"&&(o/=1e3),l==="MWh"&&(o*=1e3),!Number.isFinite(o)||o<=0)return null;let c=r.name||String(O(this.hass,r.id)?.attributes.friendly_name??r.id).replace(/\s*(energie|energy|energieverbrauch|verbrauch)$/i,"");return{id:r.id,name:c,kwh:o}}catch{return null}}));this.rows=n.filter(r=>!!r).sort((r,s)=>s.kwh-r.kwh),this.loaded=!0,this.requestUpdate()}render(){let e=this.options,t=this.rows.slice(0,Number(e.count??3)),n=t[0]?.kwh??1,r=e.label===!1?m:d`<div class="label">${e.label??p("Gr\xF6\xDFte Verbraucher heute")}</div>`;return t.length?d`${r}
      ${t.map((s,o)=>d`<div class="row">
          <div class="rank num">${o+1}</div>
          <div class="grow">
            <div class="a">${s.name}</div>
            <div class="meter"><i style="width:${Math.max(3,s.kwh/n*100)}%"></i></div>
          </div>
          <div class="end pct num">${q(s.kwh,s.kwh<10?2:1)} kWh</div>
        </div>`)}`:d`${r}<div class="calm">${j("plug")}${this.loaded?p("Heute noch kein Verbrauch gemessen"):p("Wird berechnet \u2026")}</div>`}};zn.styles=[B,ia,P`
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
    `];F("af-agenda",kn);F("af-consumers",zn);F("af-batteries",Tn);F("af-media",$n);F("af-appliances",Mn);F("af-covers",Sn);var cc=sd(Zo(),1);var wt=(i=new Date)=>new Date(i.getFullYear(),i.getMonth(),i.getDate()),na=(i,a)=>new Date(i.getFullYear(),i.getMonth(),i.getDate()+a),hh=i=>i.toLocaleDateString(re(),{weekday:"short"}).replace(".",""),ja=class extends Q{constructor(){super(...arguments);this.times=[];this.history=[];this.loadedFor="";this.loadedAt=0}watched(){return[this.options.visits]}willUpdate(){let e=O(this.hass,this.options.visits)?.state??"";this.hass&&this.options.visits&&(e!==this.loadedFor||Date.now()-this.loadedAt>30*6e4)&&(this.loadedFor=e,this.loadedAt=Date.now(),this.load())}async load(){let e=this.hass,t=this.options.visits,n=Number(this.options.days??7);try{let s=(await e.callWS({type:"history/history_during_period",start_time:wt().toISOString(),entity_ids:[t],minimal_response:!0,no_attributes:!0}))[t]??[],o=[],l=NaN;for(let c of s){let h=parseFloat(c.s),f=(c.lc??c.lu??0)*1e3;Number.isFinite(h)&&Number.isFinite(l)&&h>l&&f&&o.push(new Date(f)),Number.isFinite(h)&&(l=h)}this.times=o}catch{}try{let r=wt(new Date(Date.now()-(n-1)*864e5)),s=await e.callWS({type:"recorder/statistics_during_period",statistic_ids:[t],period:"day",start_time:r.toISOString(),types:["change"]});this.history=(s[t]??[]).map(o=>({day:new Date(o.start),count:Math.max(0,Math.round(o.change??0))}))}catch{this.history=[]}}render(){let e=this.options,t=O(this.hass,e.visits),n=t?Math.round(parseFloat(t.state)):NaN,r=this.times.at(-1),s=f=>wt(f).getTime()===wt().getTime(),o=this.history.map(f=>s(f.day)&&Number.isFinite(n)?{...f,count:n}:f),l=Math.max(1,...o.map(f=>f.count)),c=o.filter(f=>!s(f.day)),h=c.length?c.reduce((f,u)=>f+u.count,0)/c.length:NaN;return d`<div class="wrap">
      <div class="left">
        <div class="head">${j(e.icon??"cat")}<span>${e.name??p("Haustier")}</span></div>
        <div class="big display num">${Number.isFinite(n)?d`${n}<span style="font-size:.4em">×</span>`:"\u2013"}</div>
        <div class="unit">${e.unit??p("Besuche heute")}</div>
        ${r?d`<div class="last">${p("zuletzt {time}",{time:W(r)})} · ${xe(r)}</div>`:m}
        ${this.times.length?d`<div class="times">${this.times.map(f=>d`<span class="num">${W(f)}</span>`)}</div>`:m}
      </div>
      ${o.length>1?d`<div class="chart">
            <div class="label">${e.label??p("Letzte Tage")}</div>
            <div class="bars">
              ${o.map((f,u)=>d`<div class="bar ${s(f.day)?"today":""}">
                  <b class="num">${f.count}</b>
                  <i class="grow-y" style="height:${Math.max(4,f.count/l*150)}px;--af-j:${(u/o.length).toFixed(3)}"></i>
                  <span>${hh(f.day)}</span>
                </div>`)}
            </div>
            ${Number.isFinite(h)?d`<div class="avg">${p("\xD8 {n} pro Tag",{n:q(h,1)})}</div>`:m}
          </div>`:m}
    </div>`}};ja.properties={...V.properties,times:{state:!0},history:{state:!0}},ja.styles=[B,P`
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
    `];var fh=i=>i==="Wh"?.001:i==="MWh"?1e3:1,mh=(i,a,e,t=1)=>{let n=Array(e?7:24).fill(null);for(let r of i){if(r.change==null)continue;let s=new Date(r.start),o=e?Math.round((wt(s).getTime()-a.getTime())/864e5):wt(s).getTime()===a.getTime()?s.getHours():-1;o>=0&&o<n.length&&(n[o]=(n[o]??0)+Math.max(0,r.change)*t)}return n},uh=i=>{let a=i.filter(e=>e!=null&&Number.isFinite(e));return a.length>=3?a.reduce((e,t)=>e+t,0)/a.length:null},gh=(i,a)=>i==="same"?"":i==="up"===a?"down":"up",sc=i=>/solar|sun/.test(i.icon??""),oc=(i,a)=>{if(a==null||a<.05)return null;let e=Math.round((i-a)/a*100);return{dir:Math.abs(e)<5?"same":e>0?"up":"down",pct:Math.abs(e)}},bh=i=>{let a=-1;i.forEach((t,n)=>t!=null&&(a<0||t>(i[a]??0))&&(a=n));let e=i.slice(0,6).filter(t=>t!=null);return{peak:a>=0&&(i[a]??0)>0?{hour:a,kwh:i[a]}:null,base:e.length>=3?Math.min(...e)*1e3:null,total:i.reduce((t,n)=>t+(n??0),0)}},Va=class extends Q{constructor(){super(...arguments);this.values={};this.hours=null;this.key="";this.profileReq=0;this.loadReq=0}get week(){return this.options.period==="week"}get offset(){let e=new Date().getHours()>=Number(this.options.switch_hour??18);return this.week?new Date().getDay()===0&&e?0:-1:e?0:-1}get start(){let e=wt();return this.week?na(e,-((e.getDay()+6)%7)+this.offset*7):na(e,this.offset)}willUpdate(){let e=`${wt().getTime()}|${this.offset}|${this.week}|${Math.floor(Date.now()/9e5)}|${JSON.stringify(this.options.groups??[])}`;this.hass&&e!==this.key&&(this.key=e,this.load())}async stat(e,t){try{let r=(await this.hass.callWS({type:"recorder/statistic_during_period",statistic_id:e,calendar:{period:this.week?"week":"day",offset:this.offset},types:[t]}))[t];return typeof r=="number"&&Number.isFinite(r)?r:null}catch{return null}}async averages(e){if(!e.length||this.options.compare===!1)return{};try{let t=this.start,n=await this.hass.callWS({type:"recorder/statistics_during_period",statistic_ids:e,period:this.week?"week":"day",start_time:na(t,this.week?-28:-7).toISOString(),end_time:t.toISOString(),types:["change"]});return Object.fromEntries(e.map(r=>[r,uh((n[r]??[]).filter(s=>s.start<t.getTime()).map(s=>s.change??null))]))}catch{return{}}}async profile(){let e=this.options.profile,t=++this.profileReq;if(!e?.entity)return void(this.hours=null);try{let n=this.start,r=this.week?7:24,s=[e.entity,e.solar].filter(Boolean),o=await this.hass.callWS({type:"recorder/statistics_during_period",statistic_ids:s,period:this.week?"day":"hour",start_time:n.toISOString(),end_time:na(n,this.week?7:1).toISOString(),types:["change"]});if(t!==this.profileReq)return;let l=c=>c?mh(o[c]??[],n,this.week,fh(O(this.hass,c)?.attributes.unit_of_measurement)):Array(r).fill(null);this.hours={use:l(e.entity),solar:l(e.solar)}}catch{t===this.profileReq&&(this.hours=null)}}async load(){let e=++this.loadReq,t=(this.options.groups??[]).flatMap(s=>s.rows??[]);this.profile();let n=await this.averages([...new Set(t.filter(s=>(s.type??"change")==="change").map(s=>s.entity))]),r=await Promise.all(t.map(async s=>{let o=await this.stat(s.entity,s.type??"change"),l=s.cost?await this.stat(s.cost,"change"):o!=null&&s.price!=null?o*s.price:null;return[`${s.entity}|${s.cost??""}`,{value:o,cost:l,avg:n[s.entity]??null}]}));e===this.loadReq&&(this.values=Object.fromEntries(r))}compare(e,t,n){if(this.offset===0)return m;let r=oc(e,t);if(!r)return m;let s=r.dir==="same"?p("wie im \xD8"):r.dir==="up"?p("\u25B2 {n} % \xFCber \xD8",{n:r.pct}):p("\u25BC {n} % unter \xD8",{n:r.pct});return d`<span class="vs ${gh(r.dir,n)}">${s}</span>`}solarShare(e){let t=e.find(sc),n=e.find(l=>l!==t&&(l.type??"change")==="change"&&this.unitOf(l)===(t?this.unitOf(t):""));if(!t||!n)return m;let r=this.values[`${t.entity}|${t.cost??""}`]?.value??0,s=this.values[`${n.entity}|${n.cost??""}`]?.value??0;if(r<=.01||s+r<=0)return m;let o=Math.round(r/(s+r)*100);return d`<div class="share">
      <div class="sbar"><i style="width:${o}%"></i></div>
      <span>${p("{name} deckte {n} % vom Verbrauch",{name:t.name,n:o})}</span>
    </div>`}hero(e){let t=e&&this.values[`${e.entity}|${e.cost??""}`];if(!e||t?.value==null)return m;let n=this.offset===0?null:oc(t.value,t.avg),r=`${q(t.value,Math.abs(t.value)>=100?0:1)} ${this.unitOf(e)}`,s=this.week?this.offset<0?p("Letzte Woche"):p("Diese Woche"):this.offset<0?p("Gestern"):p("Heute bis jetzt"),o=n?n.dir==="same"?p("so viel wie sonst"):n.dir==="up"?p("{n} % mehr als sonst",{n:n.pct}):p("{n} % weniger als sonst",{n:n.pct}):"",l=t.cost!=null&&t.cost>.004?`${q(t.cost,2)} \u20AC`:"";return d`<div class="hero display num ${this.ctx?.far?"far":""}">${s} ${r}${o||l?d`<small class=${n?.dir??""}>${[o,l].filter(Boolean).join(" \xB7 ")}</small>`:m}</div>`}renderProfile(){let e=this.hours;if(!e||!e.use.some(h=>h!=null))return m;let t=this.week,n=bh(e.use),r=Math.max(.01,...e.use.map(h=>h??0),...e.solar.map(h=>h??0)),s=this.offset<0?99:t?(new Date().getDay()+6)%7:new Date().getHours(),o=(h,f)=>na(this.start,h).toLocaleDateString(re(),{weekday:f}),l=e.use.filter(h=>h!=null),c=e.solar.some(h=>(h??0)>.005);return d`<div class="profile">
      <div class="phead">
        <div class="label">${t?p("Welcher Tag wie viel Strom"):p("Wann wie viel Strom")}</div>
        <div class="facts">
          ${n.peak?d`<span><b>${p("Spitze")}</b> ${t?o(n.peak.hour,"long"):p("{from}\u2013{to} Uhr",{from:n.peak.hour,to:n.peak.hour+1})} · ${q(n.peak.kwh,t?1:2)} kWh</span>`:m}
          ${t&&l.length?d`<span><b>${p("\xD8 pro Tag")}</b> ${q(l.reduce((h,f)=>h+f,0)/l.length,1)} kWh</span>`:m}
          ${!t&&n.base!=null?d`<span><b>${p("Grundlast nachts")}</b> ≈ ${q(n.base,0)} W</span>`:m}
          ${c?d`<span class="leg"><i class="k use"></i>${p("Netz")}<i class="k sol"></i>${p("PV")}</span>`:m}
        </div>
      </div>
      <div class="hours" style="grid-template-columns:repeat(${e.use.length},1fr)">
        ${e.use.map((h,f)=>{let u=e.solar[f]??0,g=(f/e.use.length).toFixed(3);return d`<div class="h ${f===n.peak?.hour?"peak":""} ${f>s||!t&&f===s?"later":""}">
            <div class="stack">
              ${u>.005?d`<i class="sol grow-y" style="height:${u/r*100}%;--af-j:${g}"></i>`:m}
              <i class="use grow-y" style="height:${Math.max(h?2:0,(h??0)/r*100)}%;--af-j:${g}"></i>
            </div>
            <span>${t?o(f,"short"):f%3===0?f:""}</span>
          </div>`})}
      </div>
    </div>`}unitOf(e){return e.unit??O(this.hass,e.entity)?.attributes.unit_of_measurement??""}render(){let e=this.options,t=this.start,n=(o,l)=>o.toLocaleDateString(re(),l),r=this.week?this.offset<0?p("Letzte Woche, {from} \u2013 {to}",{from:n(t,{day:"numeric",month:"numeric"}),to:n(na(t,6),{day:"numeric",month:"long"})}):p("Diese Woche bis jetzt"):this.offset<0?p("Gestern, {date}",{date:n(t,{weekday:"long",day:"numeric",month:"long"})}):p("Heute bis jetzt"),s=(e.groups??[]).map(o=>({...o,rows:(o.rows??[]).filter(l=>{let c=this.values[`${l.entity}|${l.cost??""}`];return c&&c.value!=null&&!(l.hide_zero&&Math.abs(c.value)<.05)})})).filter(o=>o.rows.length);return d`<div class="bal"><div class="label">${e.label??p("Energie-Bilanz")} · ${r}</div>
      ${this.hero(s[0]?.rows[0])}
      ${this.ctx?.far?m:s.length?d`<div class="groups">
            ${s.map(o=>d`<div class="group">
                <div class="label">${o.label}</div>
                ${o.rows.map(l=>{let c=this.values[`${l.entity}|${l.cost??""}`],h=this.unitOf(l),f=c.value,u=l.decimals??(Math.abs(f)>=100?0:Math.abs(f)>=10?1:2);return d`<div class="row">
                    ${j(l.icon??"charge")}
                    <span class="name">${l.name}</span>
                    <span class="val display num"
                      >${q(f,u)}<small>${h}</small>${c.cost!=null&&c.cost>.004?d`<span class="cost">${q(c.cost,2)} €</span>`:m}${this.compare(f,c.avg,sc(l))}</span
                    >
                  </div>`})}
                ${this.solarShare(o.rows)}
              </div>`)}
          </div>`:d`<div class="calm">${p("Noch keine Werte f\xFCr diesen Tag.")}</div>`}
      ${this.renderProfile()}</div>`}};Va.properties={...V.properties,values:{state:!0},hours:{state:!0}},Va.styles=[B,P`
      /* Spalte über die ganze Kachel: der Stundenverlauf nimmt den Rest der Höhe */
      .bal {
        height: 100%;
        display: flex;
        flex-direction: column;
      }
      :host {
        container-type: inline-size;
      }
      /* Ein Satz vorn: wie viel, und ist das viel? */
      .hero {
        font-size: calc(52px * var(--af-fs, 1));
        line-height: 1.08;
        margin-top: 14px;
        text-wrap: balance;
      }
      .hero.far {
        font-size: min(96px, 9cqw);
      }
      .hero small {
        display: block;
        font-family: var(--af-sans);
        font-weight: 400;
        letter-spacing: 0;
        font-size: max(24px, 0.5em);
        margin-top: 8px;
        color: var(--af-ink-2);
      }
      .hero small.up {
        color: var(--af-warn, var(--af-alert));
      }
      .hero small.down {
        color: var(--af-good-text);
      }
      /* zwei Spalten und ungerade viele Karten: die letzte über die ganze Breite */
      @container (min-width: 622px) and (max-width: 943px) {
        .group:last-child:nth-child(odd) {
          grid-column: 1 / -1;
        }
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
      /* passen Name und Wert nicht nebeneinander, rutscht der Wert in die nächste Zeile */
      .row {
        display: flex;
        flex-wrap: wrap;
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
        overflow-wrap: break-word;
        font-size: calc(19px * var(--af-fs, 1));
        color: var(--af-ink-2);
      }
      .val {
        flex: none;
        margin-left: auto;
        font-size: 34px;
        text-align: right;
      }
      .val small {
        font-size: calc(18px * var(--af-fs, 1));
        color: var(--af-ink-3);
        margin-left: 4px;
      }
      .val small,
      .cost,
      .vs {
        font-weight: 400;
        letter-spacing: 0;
      }
      .cost {
        display: block;
        font-size: calc(17px * var(--af-fs, 1));
        color: var(--af-ink-2);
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
        font-size: calc(17px * var(--af-fs, 1));
        color: var(--af-ink-3);
        margin-top: 2px;
      }
      .vs.up {
        color: var(--af-warn, var(--af-alert));
      }
      .vs.down {
        color: var(--af-good-text);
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
    `];var lc=i=>i.replace(/([\\;,:"])/g,"\\$1"),_n=class extends V{render(){let a=this.options,e=a.label===!1?m:d`<div class="label">${a.label??p("G\xE4ste-WLAN")}</div>`;if(a.image)return d`<div class="wrap">
        ${e}
        <div class="tile"><div class="qrimg" role="img" aria-label="QR-Code" style=${`background-image:url("${String(a.image).replace(/"/g,"%22")}")`}></div></div>
        ${a.ssid?d`<div class="ssid display">${a.ssid}</div>`:m}
        <div class="hint">${a.hint??p("Handy-Kamera auf den Code halten")}</div>
      </div>`;if(!a.ssid)return d`<div class="wrap">${e}<div class="hint">${p("Netzname und Passwort im Studio eintragen.")}</div></div>`;let t=a.encryption??(a.password?"WPA":"nopass"),n=`WIFI:T:${t};S:${lc(String(a.ssid))};${t==="nopass"?"":`P:${lc(String(a.password??""))};`}${a.hidden?"H:true;":""};`,r=(0,cc.default)(0,"M");r.addData(n,"Byte"),r.make();let s=r.getModuleCount(),o="";for(let l=0;l<s;l++)for(let c=0;c<s;c++)r.isDark(l,c)&&(o+=`M${c} ${l}h1v1h-1z`);return d`<div class="wrap">
      ${e}
      <div class="tile">${z`<svg viewBox="0 0 ${s} ${s}" shape-rendering="crispEdges" aria-label="QR-Code"><path d=${o} fill="#000"/></svg>`}</div>
      <div class="ssid display">${a.ssid}</div>
      ${a.show_password&&a.password?d`<div class="pass num">${p("Passwort")}: ${a.password}</div>`:m}
      <div class="hint">${a.hint??p("Handy-Kamera auf den Code halten")}</div>
    </div>`}};_n.styles=[B,P`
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
    `];var vh=(i,a)=>{let e=O(i,a),t=e?parseFloat(e.state):NaN;if(!e||!Number.isFinite(t))return null;let n=String(e.attributes.unit_of_measurement??"min");return n==="h"?t*60:n==="s"?t/60:n==="d"?t*1440:t},xh=i=>i>=60?`${Math.floor(i/60)}:${String(Math.round(i%60)).padStart(2,"0")} h`:`${Math.round(i)} min`,En=class extends Q{watched(){let a=this.options;return[a.title,a.progress,a.remaining,a.end,a.layer,a.layers,a.status,...(a.temps??[]).map(e=>e.entity)]}render(){let a=this.options,e=c=>{let h=O(this.hass,c);return h&&h.state!=="unknown"&&h.state!=="unavailable"?h.state:void 0},t=parseFloat(e(a.progress)??""),n=vh(this.hass,a.remaining),r=e(a.end),s=r?new Date(r):null,o=[];n!=null&&n>0&&o.push([p("Noch"),xh(n)]),s&&!isNaN(s.getTime())&&o.push([p("Fertig um"),W(s)]),e(a.layer)&&e(a.layers)&&o.push([p("Schicht"),`${e(a.layer)} / ${e(a.layers)}`]);for(let c of a.temps??[]){let h=parseFloat(e(c.entity)??"");Number.isFinite(h)&&o.push([c.name,`${q(h,0)}\xB0`])}e(a.status)&&o.push([p("Status"),String(e(a.status))]);let l=a.picture==="printer"||a.picture!==!1&&!!(a.layer||a.layers);return d`<div class="label">${a.label??p("Auftrag")}</div>
      ${e(a.title)?d`<div class="title display">${e(a.title)}</div>`:m}
      ${Number.isFinite(t)?d`<div class="top"><div class="pct display num">${q(t,0)}<small>%</small></div>${l?yl(t,t<100&&!/paus|idle|finish|fail|fertig|abgebrochen|offline/i.test(String(e(a.status)??""))):m}</div>
            <div class="bar"><i style="width:${Math.max(0,Math.min(100,t))}%"></i></div>`:m}
      <div class="rows">${o.map(([c,h])=>d`<div class="r"><span>${c}</span><span class="num">${h}</span></div>`)}</div>`}};En.styles=[B,P`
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
      .top {
        display: flex;
        align-items: flex-end;
        justify-content: space-between;
        gap: 12px;
      }
      .sc-print {
        flex: 0 1 132px;
        min-width: 0;
        height: 124px;
        color: var(--af-ink-2);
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
    `];F("af-pet",ja);F("af-balance",Va);F("af-qr",_n);F("af-job",En);var Cn=(i,a,e,t="")=>d`<span class="${t} ${i.tone??""} ${a?"tap":""}" @click=${e}>${i.img?d`<b class="tk-art" style="background-image:url(${JSON.stringify(i.img)})"></b>`:i.icon?j(i.icon):m}${i.logo?d`<img class="tk-logo" src=${i.logo} alt="" @error=${n=>n.target.hidden=!0} />`:m}${i.text}</span>`,ra=class{constructor(a){this.opts=a;this.raf=0;this.x=0;this.prev=0;this.gap=0;this.frame=a=>{let e=this.opts.find();if(!e)return this.stop();let{band:t,lane:n}=e;n!==this.lane&&(this.lane=n,this.x=t.clientWidth,this.prev=a,this.gap=parseFloat(getComputedStyle(n).columnGap)||0,this.opts.reset?.());let r=Math.min(.5,(a-this.prev)/1e3);if(this.prev=a,t.checkVisibility?.()===!1){this.raf=requestAnimationFrame(this.frame);return}this.x-=r*this.opts.speed();for(let s=n.firstElementChild;s&&s.offsetWidth+this.gap<=-this.x;s=n.firstElementChild)this.x+=s.offsetWidth+this.gap,s.remove();for(let s=0;s<40&&n.scrollWidth+this.x<t.clientWidth+200;s++){let o=this.opts.next();if(!o)break;let l=document.createElement("div");l.className="q",xi(o,l),n.append(l)}n.style.transform=`translateX(${this.x}px)`,this.raf=requestAnimationFrame(this.frame)}}start(){this.raf||(this.raf=requestAnimationFrame(this.frame))}stop(){cancelAnimationFrame(this.raf),this.raf=0,this.lane&&(this.lane.querySelectorAll(":scope > .q").forEach(a=>a.remove()),this.lane.style.transform=""),this.lane=void 0}};var yh=(i,a,e)=>{let t=[],n=[...a.values()],r=Math.min(e,i.length),s=i.filter(o=>!a.has(o.title));for(;t.length<r&&!(!s.length&&(a.clear(),s=i.filter(l=>!t.includes(l)),!s.length));){let o=s.reduce((l,c)=>n.lastIndexOf(c.source)<n.lastIndexOf(l.source)?c:l);s=s.filter(l=>l!==o),n.push(o.source),t.push(o)}return t},ts=new Map,An=i=>i.icon?d`<img class="src-ico" src=${i.icon} alt="" loading="lazy" @error=${a=>a.target.hidden=!0} />`:m,hc=P`
  .src-ico {
    height: 1.1em;
    width: 1.1em;
    object-fit: contain;
    border-radius: 0.22em;
    vertical-align: -0.2em;
    margin-right: 0.4em;
    background: #fff;
  }
`,a1=[["tagesschau","tagesschau (DE)"],["ntv","n-tv (DE)"],["spiegel","SPIEGEL (DE)"],["zdf","ZDFheute (DE)"],["dlf","Deutschlandfunk (DE)"],["zeit","ZEIT ONLINE (DE)"],["faz","FAZ (DE)"],["sz","S\xFCddeutsche Zeitung (DE)"],["heise","heise online (DE)"],["orf","ORF (AT)"],["srf","SRF News (CH)"],["bbc","BBC News (UK)"],["bbc_world","BBC World (UK)"],["guardian","The Guardian (UK)"],["sky","Sky News (UK)"],["npr","NPR (US)"],["nyt","New York Times (US)"],["abc_us","ABC News (US)"],["cbc","CBC News (CA)"],["abc_au","ABC News (AU)"],["aljazeera","Al Jazeera (EN)"],["dw_en","DW (EN)"],["nos","NOS (NL)"],["nunl","NU.nl (NL)"],["vrtnws","VRT NWS (BE)"],["lemonde","Le Monde (FR)"],["franceinfo","franceinfo (FR)"],["rfi","RFI (FR)"],["lefigaro","Le Figaro (FR)"]],dc={de:["tagesschau","ntv","spiegel"],en:["bbc","guardian","npr"],nl:["nos","nunl","vrtnws"],fr:["lemonde","franceinfo","rfi"]},wh=()=>dc[ke()]??dc.en,Dn=10*6e4,as=new Map,fc=(i,a,e=30)=>{let t=`${e}|${a.join("|")}`,n=as.get(t);if(n?.pending)return n.pending;if(n&&Date.now()-n.at<Dn)return Promise.resolve(n.items);let r=i.callWS({type:"ambiframe/news",feeds:a,limit:e}).then(s=>s.items??[]).catch(()=>n?.items??[]).then(s=>(as.set(t,{at:s.length?Date.now():Date.now()-Dn+6e4,items:s}),s));return as.set(t,{at:n?.at??0,items:n?.items??[],pending:r}),r},mc=(i,a)=>{let e=(Array.isArray(i)?i:[]).map(t=>typeof t=="string"?t:t?.value).filter(t=>!!t);return e.length?e:a},kh=i=>new Promise(a=>{if(!i)return a();let e=new Image;e.onload=e.onerror=()=>a(),e.src=i}),pc=i=>{let a=0;for(let s of i)a=a*31+s.charCodeAt(0)|0;let e=Math.abs(a),t=e%2?1:-1,n=(e>>1)%3===0,r=[35,50,65][(e>>3)%3];return`--kb:${t};--ox:${r}%;--s0:${n?1.16:1.04};--s1:${n?1.04:1.16}`},Ka=class extends V{constructor(){super(...arguments);this.lead=[];this.items=[];this.idx=0;this.prevImage="";this.prevTransform="";this.feedsKey="";this.batch=[];this.batchKey="";this.seen=new Set;this.lane=new ra({find:()=>{let e=this.renderRoot.querySelector(".tick"),t=e?.querySelector(".lane");return e&&t?{band:e,lane:t}:void 0},next:()=>{let e=this.tickerEntries();return this.options.interleave&&e.length&&e.every(t=>this.seen.has(t.key))&&(this.nextBatch(),this.seen.clear(),e=this.tickerEntries()),e.length?Mr(e,this.seen,t=>t.key).tpl:void 0},speed:()=>Number(this.options.speed??45),reset:()=>this.seen.clear()})}openDetail(e,t){t&&(e.stopPropagation(),this.dispatchEvent(new CustomEvent("af-ticker",{detail:t,bubbles:!0,composed:!0})))}get feeds(){return mc(this.options.feeds,wh())}get variant(){return this.options.variant??"hero"}get shown(){let e=`${this.variant}|${this.feedsKey}`;return ts.has(e)||ts.set(e,new Map),ts.get(e)}markShown(e){for(let t of e)this.shown.delete(t.title),this.shown.set(t.title,t.source)}nextBatch(){this.batch=yh(this.pool,this.shown,this.max),this.variant!=="hero"&&this.markShown(this.batch)}get max(){return Number(this.options.max??{hero:8,list:4}[this.variant]??12)}get pool(){let e=this.variant==="hero"?this.items.filter(t=>t.image):[];return e.length?e:this.items}get current(){return this.options.interleave?this.batch:this.pool.slice(0,this.max)}connectedCallback(){super.connectedCallback(),this.refreshTimer=window.setInterval(()=>{this.load(!0)},Dn+5e3)}disconnectedCallback(){super.disconnectedCallback(),clearInterval(this.refreshTimer),clearTimeout(this.rotateTimer),this.lane.stop()}shouldUpdate(e){return!(e.size===1&&e.has("hass"))||!this.items.length}willUpdate(e){let t=this.feeds.join("|");this.hass&&(t!==this.feedsKey||e.has("options"))&&(this.feedsKey=t,this.load())}async load(e=!1){if(!this.hass)return;let t=!!this.options.interleave,n=await fc(this.hass,this.feeds,t?100:30);if(!(!n.length&&this.items.length)){if(this.items=n,t){let r=`${this.variant}|${this.feedsKey}|${this.max}`;(r!==this.batchKey||!this.batch.length||this.variant==="list"&&e)&&(this.batchKey=r,this.idx=0,this.nextBatch())}this.idx>=this.current.length&&(this.idx=0),this.variant==="hero"&&(this.markShown(this.current.slice(this.idx,this.idx+1)),this.schedule())}}schedule(){clearTimeout(this.rotateTimer);let e=Math.max(5,Number(this.options.interval??14));this.rotateTimer=window.setTimeout(()=>{this.advance()},e*1e3)}async advance(){let e=this.current;if(e.length>1){let t=e[this.idx]?.image??"",n=(this.idx+1)%e.length;!n&&this.options.interleave&&(this.nextBatch(),e=this.batch),await kh(e[n].image);let r=this.renderRoot.querySelector(".img.cur");this.prevTransform=r?getComputedStyle(r).transform:"",this.prevImage=t,this.idx=n,this.markShown([e[n]])}this.schedule()}tickerEntries(){return[...this.lead.map(e=>({key:`h|${$r(e)}`,tpl:d`${Cn(e,!!e.detail,t=>this.openDetail(t,e.detail),"home")}<span class="sep">•</span>`})),...this.current.map(e=>({key:`n|${e.title}`,tpl:d`<span><b>${An(e)}${e.source}</b>${e.title}</span><span class="sep">•</span>`}))]}updated(){this.renderRoot.querySelector(".lane")&&this.lane.start()}render(){let e=this.variant;if(!this.items.length&&!(e==="ticker"&&this.lead.length))return d`<div class="calm">${this.options.empty_text??p("Nachrichten werden geladen \u2026")}</div>`;if(e==="ticker")return this.ctx?.ticker===!1?m:matchMedia("(prefers-reduced-motion: reduce)").matches?d`<div class="tick"><div class="track">${this.tickerEntries().map(s=>s.tpl)}</div></div>`:d`<div class="tick"><div class="track lane"></div></div>`;if(e==="list"){let s=this.current;return d`${this.options.label===!1?m:d`<div class="label">${this.options.label??p("Nachrichten")}</div>`}
        <div class="rows">
          ${s.map(o=>d`<div class="row">
              ${o.image?d`<div class="thumb" style="background-image:url('${o.image}')"></div>`:m}
              <div>
                <div class="rt">${o.title}</div>
                <div class="rm">${An(o)}${o.source}${o.published?` \xB7 ${xe(o.published)}`:""}</div>
              </div>
            </div>`)}
        </div>`}let t=this.current,n=t[this.idx]??t[0],r=Math.max(5,Number(this.options.interval??14));return d`<div class="hero">
      ${this.prevImage?d`<div class="img" style="background-image:url('${this.prevImage}');${pc(this.prevImage)};transform:${this.prevTransform||"none"}"></div>`:m}
      ${n.image?he(n.image,d`<div class="img cur" style="background-image:url('${n.image}');--t:${r+2}s;${pc(n.image)}"></div>`):m}
      <div class="grad"></div>
      ${he(n.title,d`<div class="txt">
          <div class="meta"><b>${An(n)}${n.source}</b>${n.published?` \xB7 ${xe(n.published)}`:""}</div>
          <div class="title display">${n.title}</div>
          ${n.summary?d`<div class="sum">${n.summary}</div>`:m}
        </div>`)}
      ${t.length>1?d`<div class="dots">${t.map((s,o)=>d`<i class=${o===this.idx?"on":""}></i>`)}</div>`:m}
    </div>`}};Ka.properties={...V.properties,items:{state:!0},idx:{state:!0},lead:{attribute:!1}},Ka.styles=[B,hc,P`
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
        color: var(--af-accent-text);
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
    `];F("af-news",Ka);var Ga=class extends V{constructor(){super(...arguments);this.items=[];this.done=()=>{this.dispatchEvent(new CustomEvent("af-video-end",{bubbles:!0,composed:!0}))}}connectedCallback(){super.connectedCallback(),this.timer=window.setInterval(()=>{this.refresh()},Dn)}disconnectedCallback(){super.disconnectedCallback(),clearInterval(this.timer)}firstUpdated(){this.refresh()}updated(e){super.updated(e),e.has("options")&&e.get("options")!==void 0&&this.refresh();let t=this.renderRoot.querySelector("video");t&&this.options.until_end&&t.dataset.tried!==t.src&&(t.dataset.tried=t.src,t.play?.()?.catch?.(()=>this.done()))}async refresh(){if(!this.hass)return;let e=String(this.options.source??"tagesschau100"),t=await this.hass.callWS({type:"ambiframe/news_video",source:e}).catch(()=>{});t&&(this.video=t.video??null),this.options.headlines!==!1&&(this.items=await fc(this.hass,mc(this.options.feeds,["tagesschau"])))}render(){let e=this.video,t=this.options.label===!1?m:d`<div class="label">${this.options.label??p("tagesschau in 100 Sekunden")}</div>`;if(e===void 0)return d`${t}<div class="calm">${p("Nachrichten werden geladen \u2026")}</div>`;let n=e?.edition?new Date(e.edition):null,r=!!this.ctx?.still,s=this.options.layout==="fullscreen",o=!!this.options.until_end,l=e?d`<div class="screen ${s?"full":""}">
          ${r?e.poster?d`<img src=${e.poster} alt="" />`:m:e.url?he(e.url,o?d`<video src=${e.url} poster=${e.poster||m} muted autoplay playsinline preload="auto" disablepictureinpicture @loadedmetadata=${Ca} @ended=${this.done} @error=${this.done}></video>`:d`<video src=${e.url} poster=${e.poster||m} muted autoplay loop playsinline preload="auto" disablepictureinpicture @loadedmetadata=${Ca}></video>`):m}
          ${n&&!Number.isNaN(n.getTime())?d`<span class="edition">${p("Ausgabe {time}",{time:W(n)})}</span>`:m}
        </div>`:d`<div class="calm">${p("Gerade keine Ausgabe abrufbar")}</div>`,c=this.options.headlines!==!1&&!s,h=this.items.slice(0,Number(this.options.max??5));return d`${s?m:t}<div class="wrap ${c?this.options.layout==="below"?"below":"":"only"}">
      ${l}
      ${c?d`<div class="rows">
            ${h.map(f=>d`<div><div class="rt">${f.title}</div><div class="rm">${An(f)}${f.source}${f.published?` \xB7 ${xe(f.published)}`:""}</div></div>`)}
          </div>`:m}
    </div>`}};Ga.properties={...V.properties,video:{state:!0},items:{state:!0}},Ga.styles=[B,hc,P`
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
    `];F("af-newsvideo",Ga);var gc={tree:'<path class="f" d="M24 8l8 10h-4l8 10h-5l8 10H9l8-10h-5l8-10h-4z"/><path d="M24 38v6M20 44h8"/><path class="a s" d="M24 .8l1.700 3.500 3.900.500-2.900 2.700.8 3.800L24 9.500l-3.500 1.800.8-3.800-2.900-2.700 3.900-.5z"/><path class="a t1" d="M21 23h.01M29 34h.01"/><path class="a t2" d="M27 28h.01M19 33h.01"/>',party:'<path class="f" d="M7 42l9-24 15 15z"/><path d="M12 29l8 8M15 21l13 13"/><path class="a" d="M26 16c3-2 2-6 0-9M33 24c2-4 6-3 9-5M31 14l5-5"/><path class="a c" d="M35 5h.01M42 11h.01M40 29h.01M20 9h.01"/>',beach:'<path class="f" d="M7 22a16 16 0 0 1 30-6z"/><path d="M22 19l7 20M17 7.500q-3 6-2 12M22.500 6q5 4 7 12"/><path class="w" d="M5 41q4-4 8 0t8 0t8 0t8 0t7-1"/><circle class="a" cx="40" cy="26" r="3.500"/>',cake:'<path class="f" d="M8 26a4 4 0 0 1 4-4h24a4 4 0 0 1 4 4v14H8z"/><path d="M5 40h38M8 29q4 5 8 0t8 0t8 0t8 0"/><path d="M16 22v-7M24 22v-7M32 22v-7"/><path class="a" d="M16 11q-2-2 0-5q2 3 0 5zM24 11q-2-2 0-5q2 3 0 5zM32 11q-2-2 0-5q2 3 0 5z"/>',gift:'<rect class="f" x="8" y="21" width="32" height="21" rx="2"/><rect x="5" y="14" width="38" height="7" rx="1.500"/><path class="a" d="M24 14v28M24 14c-9 0-11-9-5-9 4 0 5 5 5 9zM24 14c9 0 11-9 5-9-4 0-5 5-5 9z"/>',plane:'<path class="f" d="M43 6c-2-2-5-1-7 1l-7 7L10 9l-3 3 15 9-7 7-6-1-3 3 8 4 4 8 3-3-1-6 7-7 9 15 3-3-5-19 7-7c2-2 3-4 2-6z"/>',suitcase:'<rect class="f" x="6" y="15" width="36" height="25" rx="4"/><path d="M17 15V9a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v6"/><path class="a" d="M14 15v25M34 15v25"/>',heart:'<path class="f" d="M24 41C12 32 6 26 6 18a9 9 0 0 1 18-3 9 9 0 0 1 18 3c0 8-6 14-18 23z"/><path class="a" d="M12 18a4 4 0 0 1 4-4"/>',rings:'<circle class="f" cx="17" cy="29" r="12"/><circle cx="31" cy="29" r="12"/><path class="a" d="M12 12l5 5 5-5-2.500-4h-5z"/>',egg:'<path class="f" d="M24 5c8 0 14 13 14 23a14 14 0 0 1-28 0C10 18 16 5 24 5z"/><path class="a" d="M12 20l4 4 4-4 4 4 4-4 4 4 4-4"/><path d="M11 32h26"/>',pumpkin:'<path class="f" d="M24 15c4-3 18-2 18 12S32 42 24 40c-8 2-18 1-18-13s14-15 18-12z"/><path d="M24 15q0-7 5-8"/><path class="a" d="M14 25l3-4 3 4zM28 25l3-4 3 4zM14 31q10 7 20 0"/>',school:'<path class="f" d="M24 10L4 19l20 9 20-9z"/><path d="M12 23v10q12 8 24 0V23"/><path class="a" d="M44 19v11l-2 6h4l-2-6"/>',ball:'<circle class="f" cx="24" cy="24" r="18"/><path class="a" d="M24 16l8 6-3 9H19l-3-9z"/><path d="M24 16V6M32 22l9-3M29 31l6 8M19 31l-6 8M16 22l-9-3"/>',music:'<circle class="f" cx="13" cy="37" r="5"/><circle class="f" cx="35" cy="33" r="5"/><path d="M18 37V12l22-5v26"/><path class="a" d="M18 19l22-5"/>',ticket:'<path class="f" d="M5 14h38v7a4 4 0 0 0 0 8v7H5v-7a4 4 0 0 0 0-8z"/><path class="a" d="M31 15v4M31 23v4M31 31v4"/><path d="M12 22h12M12 28h8"/>',home:'<path class="f" d="M9 22v20h30V22"/><path d="M4 25L24 7l20 18"/><path class="a" d="M20 42V30h8v12"/>',train:'<rect class="f" x="11" y="5" width="26" height="30" rx="6"/><path d="M11 21h26M16 35l-5 8M32 35l5 8M14 40h20"/><path class="a" d="M18 28h.01M30 28h.01"/>',car:'<path class="f" d="M5 34v-8l6-3 4-10h18l4 10 6 3v8z"/><path d="M12 23h25"/><circle class="a" cx="14" cy="35" r="4"/><circle class="a" cx="34" cy="35" r="4"/>',tent:'<path class="f" d="M24 9L5 40h38z"/><path class="a" d="M24 22l-7 18h14z"/><path d="M24 9l-3-4M24 9l3-4"/>',baby:'<circle class="f" cx="24" cy="26" r="16"/><path d="M24 10q-1-6 4-5M8 26q-4 0-3 4M40 26q4 0 3 4"/><path class="a" d="M18 25h.01M30 25h.01M18 32q6 5 12 0"/>',sun:'<circle class="f" cx="24" cy="24" r="9"/><path class="a" d="M24 4v5M24 39v5M4 24h5M39 24h5M10 10l3.500 3.500M34.500 34.500L38 38M10 38l3.500-3.500M34.500 13.500L38 10"/>',mountain:'<path class="f" d="M4 40l14-24 8 13 5-8 13 19z"/><path class="a" d="M13 25l5 4 5-5"/><circle cx="36" cy="11" r="4"/>',calendar:'<rect class="f" x="7" y="10" width="34" height="32" rx="4"/><path d="M7 19h34M16 6v8M32 6v8"/><path class="a" d="M24 25l1.800 3.700 4 .6-2.900 2.800.7 4-3.600-1.900-3.600 1.900.7-4-2.900-2.800 4-.6z"/>'},$h=[["tree",/pine-tree|weihnacht|heiligabend|advent|christmas|xmas|no[eë]l\b|kerst/],["party",/party|firework|champagne|glass-wine|balloon|silvester|neujahr|new year|nouvel an|nieuwjaar|oud en nieuw|karneval|fasching|carnaval/],["cake",/cake|cupcake|geburtstag|birthday|anniversaire|verjaardag/],["egg",/egg|ostern|easter|p[aâ]ques|pasen/],["pumpkin",/pumpkin|halloween/],["rings",/ring\b|hochzeit|wedding|mariage|bruiloft|trouw/],["heart",/heart|valentin|jahrestag|anniversary|jubil/],["gift",/gift|geschenk|nikolaus|cadeau|sinterklaas|bescherung/],["baby",/baby|geburt\b|taufe|naissance|geboorte/],["tent",/tent|camp|zelt|festival/],["mountain",/mountain|\bski|snowboard|wander|berge?\b|hiking/],["beach",/beach|umbrella-beach|palm|island|strand|meer\b|nordsee|ostsee|plage|\bzee\b|sea\b/],["plane",/airplane|flug|flight|\bvol\b|vlucht/],["train",/train|bahn|zugfahrt|trein/],["suitcase",/suitcase|bag-|urlaub|ferien|reise|holiday|vacation|vacances|vakantie|\btrip\b|voyage/],["school",/school|schul|einschul|abitur|[eé]cole|graduat|abschluss|studium/],["ball",/soccer|football|fu(ß|ss)ball|voetbal|\bspiel\b|\bwm\b|\bem\b/],["music",/music|guitar|konzert|concert/],["ticket",/ticket|theater|kino|cinema|movie/],["home",/home|house|umzug|einzug|moving|d[eé]m[eé]nagement|verhuiz/],["car",/\bcar\b|t[üu]v|auto\b|voiture/],["sun",/sunny|sommer|summer|[eé]t[eé]\b|zomer/]],uc=i=>$h.find(([,a])=>a.test(i.toLowerCase()))?.[0],Mh=(i,a="")=>i?gc[i]?i:uc(i.replace(/^mdi:/,"")):uc(a)??"calendar",Sh=i=>i<=1?.6:i<=7?.8:i<=30?1.2:1.8,bc=(i,a,e)=>{let t=Mh(i,a);return t?z`<svg class="picto ${e==null?"":`sc sc-pic sc-${t}`}" style="--sc-t:${Sh(e??0)}" viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><g class="sc-all">${Qe(gc[t])}</g></svg>`:j(i)};var He=i=>(Array.isArray(i)?i:typeof i=="string"?i.split(","):[]).map(a=>typeof a=="string"?a:a?.value??a?.entity).filter(a=>!!a&&!!a.trim()).map(a=>a.trim()),Pt=(i,a)=>Object.entries(i?.states??{}).filter(([e,t])=>a(e,t)).map(([e])=>e),ze=(i,a)=>i.label===!1?m:d`<div class="label">${i.label??a}</div>`,Sc=(i,a)=>{let e=Number(a.latitude??i?.states["zone.home"]?.attributes.latitude),t=Number(a.longitude??i?.states["zone.home"]?.attributes.longitude);return Number.isFinite(e)&&Number.isFinite(t)?{lat:e,lon:t}:null},Th=i=>{let a=Math.max(0,Math.round(i/1e3)),e=Math.floor(a/3600),t=Math.floor(a%3600/60),n=String(a%60).padStart(2,"0");return e?`${e}:${String(t).padStart(2,"0")}:${n}`:`${t}:${n}`},vc=i=>{let a=String(i??"").split(":").map(Number);return a.some(e=>!Number.isFinite(e))?0:a.reduce((e,t)=>e*60+t,0)*1e3},zh=(i,a=Date.now())=>{if(!i||i.state!=="active"&&i.state!=="paused")return null;if(i.state==="active"){let e=G(i.attributes.finishes_at);return e?Math.max(0,e.getTime()-a):Math.max(0,vc(i.attributes.remaining)-(a-new Date(i.last_changed).getTime()))}return vc(i.attributes.remaining)},Nn=class extends V{get timers(){let a=He(this.options.entities);return a.length?a:Pt(this.hass,e=>e.startsWith("timer."))}watched(){return this.timers}disconnectedCallback(){super.disconnectedCallback(),clearInterval(this.ticker),this.ticker=void 0}updated(a){super.updated(a);let e=this.timers.some(t=>this.hass?.states[t]?.state==="active");e&&!this.ticker&&(this.ticker=window.setInterval(()=>this.requestUpdate(),1e3)),!e&&this.ticker&&(clearInterval(this.ticker),this.ticker=void 0)}act(a,e,t,n={}){a.stopPropagation(),this.hass?.callService("timer",e,{entity_id:t,...n})}render(){let a=this.timers,e=He(this.options.presets??"5, 10, 15").map(Number).filter(r=>r>0),t=this.options.target??a[0],n=a.map(r=>({id:r,s:this.hass?.states[r],left:zh(this.hass?.states[r])})).filter(r=>r.s&&(r.left!==null||this.options.show_idle));return d`${ze(this.options,p("Timer"))}
      ${n.length?n.map(r=>d`<div class="row ${r.left===null?"idle":r.s.state}">
              ${le("timer")}
              <span class="name">${oe(this.hass,r.id)}</span>
              <span class="left display num tick">${r.left===null?p("bereit"):Th(r.left)}</span>
              ${r.left===null?m:d`<button class="ctl" title=${r.s.state==="active"?p("Anhalten"):p("Weiter")} @click=${s=>this.act(s,r.s.state==="active"?"pause":"start",r.id)}>
                      ${le(r.s.state==="active"?"pause":"play")}
                    </button>
                    <button class="ctl" title=${p("Abbrechen")} @click=${s=>this.act(s,"cancel",r.id)}>${le("close")}</button>`}
            </div>`):d`<div class="calm">${a.length?p("Kein Timer l\xE4uft"):p("Kein Timer gefunden \u2013 in HA unter Helfer einen Timer anlegen.")}</div>`}
      ${e.length&&t?d`<div class="presets">
            ${e.map(r=>d`<button @click=${s=>this.act(s,"start",t,{duration:`00:${String(r).padStart(2,"0")}:00`})}>
                ${p("{n} min",{n:r})}
              </button>`)}
          </div>`:m}`}};Nn.styles=[B,P`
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
    `];var Pn=class extends V{get sources(){let a=He(this.options.entities);return a.length?a:Pt(this.hass,e=>/^(input_text|text)\..*(pinnwand|board|nachricht|message|notiz|note)/.test(e))}watched(){return this.sources}render(){let a=Number(this.options.expire_hours??0),e=this.sources.map(n=>this.hass?.states[n]).filter(n=>!!n&&!!n.state.trim()&&!["unknown","unavailable"].includes(n.state)).filter(n=>!a||Date.now()-new Date(n.last_changed).getTime()<a*36e5),t=this.options.size?`--size:${Number(this.options.size)}px`:"";return d`${ze(this.options,p("Pinnwand"))}
      ${e.length?e.map(n=>d`<div class="note" style=${t}>
              <div class="text">${n.state}</div>
              <div class="meta">${oe(this.hass,n.entity_id)} · ${xe(n.last_changed)}</div>
            </div>`):d`<div class="calm">${this.options.empty_text??p("Keine Nachrichten")}</div>`}`}};Pn.styles=[B,P`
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
    `];var xc=(i,a)=>{if(a.date)return G(a.date.length===10?`${a.date}T00:00:00`:a.date);let e=O(i,a.entity);if(!e)return null;if(a.entity.startsWith("calendar."))return G(e.attributes.start_time);let t=e.attributes;if(t.has_date&&t.year)return new Date(Number(t.year),Number(t.month)-1,Number(t.day),Number(t.hour??0),Number(t.minute??0));let n=e.state.length===10?`${e.state}T00:00:00`:e.state;return G(n)},yc=i=>i===0?p("heute"):i===1?p("morgen"):i<0?p("vor {n} Tagen",{n:-i}):i>=21?p("noch {n} Wochen",{n:Math.round(i/7)}):p("noch {n} Tage",{n:i}),_h=(i,a,e,t=Date.now())=>{let n=e?a.getTime()-e.getTime():0,r=i<=0?1:n>0?(t-e.getTime())/n:1-Math.log(1+i)/Math.log(366);return Math.min(1,Math.max(0,r))},Hn=class extends V{watched(){return(this.options.items??[]).map(a=>a.entity)}render(){let a=(this.options.items??[]).map(t=>{let n=xc(this.hass,t);return n?{...t,d:n,days:ie(n),name:t.name||(t.entity?oe(this.hass,t.entity):"")}:null}).filter(t=>!!t&&(t.days>=0||!!this.options.show_past)).sort((t,n)=>t.days-n.days).slice(0,Number(this.options.max??5));if(!a.length)return d`${ze(this.options,p("Countdown"))}<div class="calm">${p("Nichts geplant")}</div>`;let e=Math.max(0,a.findIndex(t=>t.days>=0));return a.unshift(...a.splice(e,1)),d`${ze(this.options,p("Countdown"))}
      <div class="body">
        <div class="list ${a.length===1?"solo":""}" style="--n:${a.length}">${a.map((t,n)=>this.event(t,!n))}</div>
      </div>`}event(a,e){let t=_h(a.days,a.d,a.start?xc(void 0,{date:a.start}):null);return d`<div class="ev ${e?"one":""}">
      ${this.options.pictograms===!1?m:d`<span class="pic">${bc(a.icon,a.name,e?a.days:void 0)}</span>`}
      <div class="num">${a.days>1?d`<span class="n display">${a.days}</span><span class="unit">${ke()==="de"?p("Tage"):p("Tage").toLowerCase()}</span>`:d`<span class="n display word">${yc(a.days)}</span>`}</div>
      <div class="txt">
        <div class="name">${a.name}</div>
        <div class="date">${$i(a.d)}${a.days>=21&&e?d`<span class="weeks"> · ${yc(a.days)}</span>`:m}</div>
      </div>
      ${this.options.progress===!1?m:d`<div class="bar" role="progressbar" aria-label=${a.name} aria-valuemin="0" aria-valuemax="100" aria-valuenow=${Math.round(t*100)}><i style="width:${(t*100).toFixed(1)}%"></i></div>`}
    </div>`}};Hn.styles=[B,P`
      :host {
        display: flex;
        flex-direction: column;
        gap: 14px;
      }
      .body {
        flex: 1;
        min-height: 0;
        container-type: size;
      }
      .list {
        height: 100cqh;
        display: grid;
        grid-template-rows: repeat(var(--n), minmax(0, 1fr));
        --rh: calc(100cqh / var(--n));
        --rw: 100cqw;
      }
      .ev {
        /* Maß einer Zeile: aus Höhe und Breite, damit nichts überläuft */
        --u: clamp(15px, min(calc(var(--rh) * 0.2), calc(var(--rw) * 0.05)), 38px);
        min-width: 0;
        min-height: 0;
        display: grid;
        grid-template: "pic txt num" auto "pic bar bar" auto / auto minmax(0, 1fr) auto;
        align-content: center;
        align-items: center;
        column-gap: calc(var(--u) * 0.9);
        row-gap: calc(var(--u) * 0.4);
        font-size: calc(var(--u) * var(--af-fs, 1));
      }
      .ev + .ev {
        border-top: 1px solid var(--af-line);
      }
      .pic {
        grid-area: pic;
        display: grid;
        place-items: center;
        width: min(calc(var(--u) * 3), calc(var(--rh) * 0.86));
        height: min(calc(var(--u) * 3), calc(var(--rh) * 0.86));
        font-size: calc(var(--u) * 2.4);
        color: var(--af-ink);
      }
      .picto {
        width: 100%;
        height: 100%;
        overflow: visible;
      }
      .picto .f {
        fill: color-mix(in srgb, var(--af-accent) 22%, transparent);
      }
      .picto .a {
        stroke: var(--af-accent);
      }
      .picto .s {
        fill: var(--af-accent);
        stroke-width: 1;
      }
      .txt {
        grid-area: txt;
        min-width: 0;
      }
      .name,
      .date {
        overflow: hidden;
        text-overflow: ellipsis;
        white-space: nowrap;
        line-height: 1.25;
      }
      .date {
        font-size: 0.7em;
        color: var(--af-ink-2);
      }
      .num {
        grid-area: num;
        white-space: nowrap;
        line-height: 1;
      }
      .n {
        font-size: 1.7em;
      }
      .n.word {
        font-size: 1.2em;
        color: var(--af-accent-text);
      }
      .unit {
        font-size: 0.66em;
        color: var(--af-ink-2);
        margin-left: 0.35em;
      }
      .bar {
        grid-area: bar;
        height: var(--af-bar-h, 8px);
        border-radius: var(--af-bar-radius, 4px);
        background: color-mix(in srgb, var(--af-ink) 13%, transparent);
        -webkit-mask-image: var(--af-bar-mask, none);
        mask-image: var(--af-bar-mask, none);
        overflow: hidden;
      }
      .bar i {
        display: block;
        height: 100%;
        border-radius: inherit;
        background: var(--af-bar-fill, linear-gradient(90deg, color-mix(in srgb, var(--af-accent) 45%, transparent), var(--af-accent)));
      }
      .calm {
        font-size: calc(20px * var(--af-fs, 1));
        color: var(--af-ink-3);
      }
      /* Flache Kacheln: nur Name und Balken, höchstens drei Ereignisse */
      @container (max-height: 130px) {
        .ev + .ev .date,
        .ev:has(+ .ev) .date,
        .ev:nth-child(n + 4) {
          display: none;
        }
      }

      .weeks {
        display: none;
      }
      /* Ein einzelnes Ereignis steht schon in kleinen Kacheln groß */
      @container (min-height: 100px) {
        .solo .one {
          --u: clamp(14px, min(calc(100cqh * 0.12), 5cqw), 54px);
          grid-template: "num pic" auto "txt pic" auto "bar bar" auto / minmax(0, 1fr) auto;
          row-gap: calc(var(--u) * 0.6);
        }
        .solo .one .pic {
          width: calc(var(--u) * 6.4);
          height: calc(var(--u) * 6.4);
          font-size: calc(var(--u) * 5);
        }
        .solo .one .n {
          font-size: 4.2em;
          line-height: 0.95;
        }
        .solo .one .n.word {
          font-size: 3em;
        }
        .solo .one .unit {
          font-size: 1.1em;
        }
        .solo .one .name {
          font-size: 1.35em;
        }
        .solo .one .date {
          font-size: 0.85em;
        }
        .solo .one .bar {
          height: calc(var(--af-bar-h, 8px) * 1.5);
        }
      }
      @container (max-height: 170px) {
        .solo .date {
          display: none;
        }
      }

      /* Genug Platz: das nächste Ereignis als Bühne – oben, in breiten Kacheln links */
      @container (min-height: 300px) {
        .list {
          grid-template-rows: minmax(0, 2fr) repeat(calc(var(--n) - 1), minmax(0, 1fr));
          --rh: calc(100cqh / (var(--n) + 1));
          --hh: calc(var(--rh) * 2);
          --hw: 100cqw;
        }
        .list.solo {
          grid-template-rows: minmax(0, 1fr);
          --hh: 100cqh;
        }
        .weeks {
          display: inline;
        }
        .one {
          --u: clamp(16px, min(calc(var(--hh) * 0.085), calc(var(--hw) * 0.05)), 54px);
          grid-template: "num pic" auto "txt pic" auto "bar bar" auto / minmax(0, 1fr) auto;
          row-gap: calc(var(--u) * 0.6);
        }
        .one .pic {
          width: calc(var(--u) * 6.4);
          height: calc(var(--u) * 6.4);
          font-size: calc(var(--u) * 5);
        }
        .one .n {
          font-size: 4.2em;
          line-height: 0.95;
        }
        .one .n.word {
          font-size: 3em;
        }
        .one .unit {
          font-size: 1.1em;
        }
        .one .name {
          font-size: 1.35em;
        }
        .one .date {
          font-size: 0.85em;
        }
        .one .bar {
          height: calc(var(--af-bar-h, 8px) * 1.5);
        }
      }
      @container (min-width: 700px) and (min-height: 300px) {
        .list:not(.solo) {
          grid-template: repeat(calc(var(--n) - 1), minmax(0, 1fr)) / minmax(0, 0.8fr) minmax(0, 1fr);
          column-gap: 5cqw;
          --rh: min(calc(100cqh / (var(--n) - 1)), 190px);
          --rw: 52cqw;
          --hh: 100cqh;
          --hw: 42cqw;
        }
        .list:not(.solo) .one {
          --u: clamp(16px, min(calc(100cqh * 0.055), calc(var(--hw) * 0.075)), 44px);
          grid-row: 1 / -1;
          grid-template: "pic" auto "num" auto "txt" auto "bar" auto / minmax(0, 1fr);
        }
        .list:not(.solo) .one .pic {
          width: calc(var(--u) * 7.6);
          height: calc(var(--u) * 7.6);
          margin-left: calc(var(--u) * -0.6);
        }
        .list:not(.solo) .one .name {
          white-space: normal;
          display: -webkit-box;
          -webkit-box-orient: vertical;
          -webkit-line-clamp: 2;
        }
        .ev.one + .ev {
          border-top: 0;
        }
      }
    `];var Nt=(i,a)=>{let e=Object.fromEntries(Object.entries(i).map(([t,n])=>[t.toLowerCase(),n]));for(let t of a)if(e[t]!=null&&e[t]!=="")return e[t]},Eh=(i,a)=>{if(typeof i=="number")return new Date(a+i*6e4);let e=String(i??"").trim();if(/^\d{1,2}:\d{2}$/.test(e)){let[t,n]=e.split(":").map(Number),r=new Date(a);return r.setHours(t,n,0,0),r.getTime()<a-6*36e5&&r.setDate(r.getDate()+1),r}return/^\d+$/.test(e)?new Date(a+Number(e)*6e4):G(e)},Ch=["line","name","number","train","route","product"],Ah=["direction","destination","to","final_destination","headsign"],wc=["departure","departure_time","time","planned","scheduled","when","minutes"],Dh=["delay","delay_minutes","delay_departure"],kc=["platform","track","gleis"],Lh=(i,a,e=Date.now())=>{if(!i)return[];let t=i.attributes,n=a?t[a]:Object.values(t).find(s=>Array.isArray(s)&&s.some(o=>o&&typeof o=="object"));return(Array.isArray(n)?n:[{...t,departure:Nt(t,wc)??i.state}]).map(s=>{let o=Eh(Nt(s,wc),e);if(!o)return null;let l=Number(Nt(s,Dh)??0)||0,c=Nt(s,Ch);return{line:String(typeof c=="object"&&c?c.name??"":c??""),destination:String(Nt(s,Ah)??""),time:o,delay:l,platform:Nt(s,kc)!=null?String(Nt(s,kc)):void 0}}).filter(s=>!!s)},In=class extends V{constructor(){super(...arguments);this.dropRows=!0}connectedCallback(){super.connectedCallback(),this.ticker=window.setInterval(()=>this.requestUpdate(),3e4)}disconnectedCallback(){super.disconnectedCallback(),clearInterval(this.ticker)}get sources(){let e=He(this.options.entities);return e.length?e:Pt(this.hass,(t,n)=>Object.values(n.attributes).some(r=>Array.isArray(r)&&r.some(s=>s&&typeof s=="object"&&("departure"in s||"direction"in s))))}watched(){return this.sources}render(){let e=Date.now(),t=He(this.options.lines).map(o=>o.toLowerCase()),n=Number(this.options.walk??0)*6e4,r=this.options.flap??!!this.ctx?.flap,s=this.sources.flatMap(o=>Lh(this.hass?.states[o],this.options.attribute,e)).filter(o=>o.time.getTime()+o.delay*6e4>=e+n).filter(o=>!t.length||t.includes(o.line.toLowerCase())).sort((o,l)=>o.time.getTime()+o.delay*6e4-(l.time.getTime()+l.delay*6e4)).slice(0,Number(this.options.max??6));return d`${ze(this.options,p("Abfahrten"))}
      ${s.length?s.map(o=>{let l=Math.round((o.time.getTime()+o.delay*6e4-e)/6e4);return r?d`<div class="row flap">
                <af-flap .text=${o.line.slice(0,3).padEnd(3)}></af-flap>
                <af-flap class="dest" .text=${o.destination.slice(0,14).padEnd(14)}></af-flap>
                <af-flap .text=${(l<=0?"0":l<100?String(l):"99").padStart(2)}></af-flap>
              </div>`:d`<div class="row">
              <span class="line">${o.line||le("train")}</span>
              <span class="dest">${o.destination}${this.options.show_platform&&o.platform?d` <span class="plat">· ${p("Gleis {n}",{n:o.platform})}</span>`:m}</span>
              <span class="in num">${l<=0?p("jetzt"):l<60?p("{n} min",{n:l}):W(o.time)}${o.delay>0?d`<span class="late">+${o.delay}</span>`:m}</span>
            </div>`}):d`<div class="calm">${this.sources.length?p("Keine Abfahrten"):p("Keinen \xD6PNV-Sensor gefunden \u2013 unter Sensoren eintragen.")}</div>`}`}};In.styles=[B,P`
      :host {
        display: flex;
        flex-direction: column;
      }
      .label {
        margin-bottom: 8px;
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
        background: color-mix(in srgb, var(--af-accent) 18%, transparent);
        color: var(--af-accent-text);
        font-weight: 600;
        font-size: 0.85em;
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
    `];var Xa=(i,a,e)=>{let t=2**e,n=i*Math.PI/180;return{x:(a+180)/360*t,y:(1-Math.log(Math.tan(n)+1/Math.cos(n))/Math.PI)/2*t}},$c="https://server.arcgisonline.com/ArcGIS/rest/services/Canvas",Ln={light:{url:`${$c}/World_Light_Gray_Base/MapServer/tile/{z}/{y}/{x}`,credit:"\xA9 Esri, HERE, OpenStreetMap"},dark:{url:`${$c}/World_Dark_Gray_Base/MapServer/tile/{z}/{y}/{x}`,credit:"\xA9 Esri, HERE, OpenStreetMap"},osm:{url:"https://tile.openstreetmap.org/{z}/{x}/{y}.png",credit:"\xA9 OpenStreetMap"}},ns=(i,a)=>{let e=String(a.map_url??"");if(e.includes("{z}"))return{url:e,credit:""};let t=String(a.map??"auto");if(Ln[t])return Ln[t];if(t==="voyager")return Ln.osm;let n=i;for(;n&&!(n instanceof Element&&n.tagName==="AF-DISPLAY");)n=n.parentNode??n.host??null;return Ln[n?.getAttribute("mode")==="light"?"light":"dark"]},Za,Ya=class extends V{constructor(){super(...arguments);this.frame=0;this.frames=[];this.host="";this.loaded=1;this.lastLoad=0}connectedCallback(){super.connectedCallback(),this.load(),this.reload=window.setInterval(()=>{this.load()},10*6e4),this.resize=new ResizeObserver(()=>this.requestUpdate()),this.resize.observe(this)}disconnectedCallback(){super.disconnectedCallback(),clearInterval(this.reload),clearTimeout(this.anim),this.resize?.disconnect()}shouldUpdate(e){return!(e.size===1&&e.has("hass"))||!this.frames.length}get shown(){let e=Math.min(13,Math.max(1,Number(this.options.frames??6)));return this.frames.slice(-e)}async load(){if(!Za||Date.now()-Za.at>9*6e4)try{let t=await(await fetch("https://api.rainviewer.com/public/weather-maps.json")).json();Za={at:Date.now(),host:t.host,frames:t.radar?.past??[]}}catch{return}this.host=Za.host,this.frames=Za.frames,this.frame=this.shown.length-1,this.lastLoad=Date.now(),this.step()}step(){clearTimeout(this.anim);let e=this.shown.length;if(e<2||this.ctx?.still)return;let t=this.frame>=e-1;this.anim=window.setTimeout(()=>{this.loaded<e&&Date.now()-this.lastLoad>1500&&(this.loaded++,this.lastLoad=Date.now()),this.frame=t?e-Math.min(this.loaded,e):this.frame+1,this.step()},t?2500:Number(this.options.speed??500))}map(){return ns(this,this.options)}render(){let e=Sc(this.hass,this.options);if(!e)return d`<div class="calm">${p("Kein Ort \u2013 Zuhause in HA eintragen oder Breite/L\xE4nge angeben.")}</div>`;let t=Math.min(7,Math.max(3,Number(this.options.zoom??7))),n=Xa(e.lat,e.lon,t),r=[],s=(this.clientWidth||512)/512,o=(this.clientHeight||512)/512;for(let g=Math.floor(n.x-s);g<=Math.floor(n.x+s);g++)for(let b=Math.floor(n.y-o);b<=Math.floor(n.y+o);b++)r.push({x:g,y:b,dx:Math.round((g-n.x)*256),dy:Math.round((b-n.y)*256)});let l=g=>`left:calc(50% + ${g.dx}px);top:calc(50% + ${g.dy}px)`,c=this.map(),h=this.shown,f=h[this.frame],u=h.length-Math.min(this.loaded,h.length);return d`<div class="map">
        ${r.map(g=>d`<img alt="" src=${c.url.replace("{z}",String(t)).replace("{x}",String(g.x)).replace("{y}",String(g.y))} style=${l(g)} />`)}
      </div>
      ${h.slice(u).map((g,b)=>d`<div class="rain ${b+u===this.frame?"":"hidden"}">
          ${r.map(w=>d`<img alt="" src="${this.host}${g.path}/256/${t}/${w.x}/${w.y}/2/1_1.png" style=${l(w)} />`)}
        </div>`)}
      <div class="home"></div>
      ${this.options.label===!1?m:d`<div class="info">${this.options.label??p("Regenradar")}${f?d` · <span class="num">${W(new Date(f.time*1e3))}</span>`:m}</div>`}
      <div class="credit">${c.credit?`${c.credit} \xB7 `:""}RainViewer</div>`}};Ya.properties={...V.properties,frame:{state:!0}},Ya.styles=[B,P`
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
    `];var Mc=(i,a,e)=>{let t=Math.PI/180,n=Date.UTC(i.getFullYear(),i.getMonth(),i.getDate()),s=Math.round((n-Date.UTC(2e3,0,1,12))/864e5)-e/360,o=(357.5291+.98560028*s)%360,l=1.9148*Math.sin(o*t)+.02*Math.sin(2*o*t)+3e-4*Math.sin(3*o*t),c=(o+l+180+102.9372)%360,h=2451545+s+.0053*Math.sin(o*t)-.0069*Math.sin(2*c*t),f=Math.asin(Math.sin(c*t)*Math.sin(23.4397*t)),u=(Math.sin(-.833*t)-Math.sin(a*t)*Math.sin(f))/(Math.cos(a*t)*Math.cos(f));if(u<-1||u>1)return null;let g=Math.acos(u)/t/360,b=w=>new Date((w-24405875e-1)*864e5);return{rise:b(h-g),set:b(h+g)}},Nh=["Neumond","Zunehmende Sichel","Erstes Viertel","Zunehmender Mond","Vollmond","Abnehmender Mond","Letztes Viertel","Abnehmende Sichel"],Ph=i=>{let a=29.530588853,e=Date.UTC(2e3,0,6,18,14)/864e5,n=((i.getTime()/864e5-e)%a+a)%a/a,r=(1-Math.cos(2*Math.PI*n))/2,s=(.5-n+1)%1*a,o=new Date(i.getTime()+(.5-n)*a*864e5),l=Math.round(n*8)%8,c=l===4&&o.toDateString()!==i.toDateString()?n<.5?"Zunehmend, fast voll":"Abnehmend, noch fast voll":Nh[l];return{phase:n,lit:r,name:c,next_full:new Date(i.getTime()+s*864e5)}},Hh=i=>{let a=i<.5,e=Math.cos(2*Math.PI*i),t=(Math.abs(e)*20).toFixed(2),n=a===e>0?0:1;return`M24 4 A20 20 0 0 ${a?1:0} 24 44 A${t} 20 0 0 ${n} 24 4 Z`},Rn=class extends V{connectedCallback(){super.connectedCallback(),this.timer=window.setInterval(()=>this.requestUpdate(),36e5)}disconnectedCallback(){super.disconnectedCallback(),clearInterval(this.timer)}shouldUpdate(a){return!(a.size===1&&a.has("hass"))}moonSvg(a,e){return d`<svg class="moon" viewBox="0 0 48 48" style=${e?"transform:scaleX(-1)":""}>
      <circle cx="24" cy="24" r="20" class="dark" />
      <path d=${Hh(a)} fill="var(--af-accent)" opacity="0.9" />
    </svg>`}render(){let a=He(this.options.show),e=f=>!a.length||a.includes(f),t=Sc(this.hass,this.options),n=new Date,r=t?Mc(n,t.lat,t.lon):null,s=t?Mc(new Date(n.getTime()-864e5),t.lat,t.lon):null,o=f=>f?f.set.getTime()-f.rise.getTime():0,l=Math.round((o(r)-o(s))/6e4),c=o(r),h=Ph(n);return d`${ze(this.options,p("Sonne & Mond"))}
      <div class="grid">
        ${e("sun")&&r?d`<div class="big">
                ${le("sun")}
                <div>
                  <div class="v display num">${W(r.rise)} – ${W(r.set)}</div>
                  <div class="s num">
                    ${p("{h} h {m} min Tageslicht",{h:Math.floor(c/36e5),m:Math.round(c%36e5/6e4)})}
                    · ${l===0?p("wie gestern"):p("{n} min zu gestern",{n:`${l>0?"+":"\u2212"}${Math.abs(l)}`})}
                  </div>
                </div>
              </div>`:m}
        ${e("moon")?d`<div class="big">
              ${this.moonSvg(h.phase,(t?.lat??1)<0)}
              <div>
                <div class="v display">${p(h.name)}</div>
                <div class="s num">
                  ${p("{n} % beleuchtet",{n:Math.round(h.lit*100)})} · ${p("Vollmond {when}",{when:h.next_full.toLocaleDateString(re(),{weekday:"short",day:"numeric",month:"short"})})}
                </div>
              </div>
            </div>`:m}
      </div>`}};Rn.styles=[B,P`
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
    `];var Ih=(i,a,e=3)=>{if(!Number.isFinite(a))return-1;let t={pollen:e===5?[.5,2,3.5]:[.25,1.25,2.25],aqi:[50,100,150],pm25:[10,25,50],pm10:[20,50,100],ozone:[60,120,180],no2:[40,100,200]},[n,r,s]=t[i];return a<n?0:a<r?1:a<s?2:3},is=(i,a)=>{let e=String(a?.attributes.device_class??"");return/pollen|pollenflug/i.test(i)?"pollen":e==="aqi"||/_aqi|luftqualitat|air_quality_index/.test(i)?"aqi":e==="pm25"||/pm2_?5/.test(i)?"pm25":e==="pm10"||/pm10/.test(i)?"pm10":e==="ozone"||/ozon/.test(i)?"ozone":e==="nitrogen_dioxide"||/no2|stickstoffdioxid/.test(i)?"no2":null},Rh=i=>i.charAt(0).toUpperCase()+i.slice(1),Oh=i=>{if(i.length<2)return i;let a=i[0];for(let n of i)for(;a&&!n.startsWith(a);)a=a.slice(0,-1);let e=a.search(/[\s,·:–-]+[^\s,·:–-]*$/),t=/[\s,·:–-]$/.test(a)?a.length:e;return t<=0?i:i.map(n=>n.slice(t).replace(/^[\s,·:–-]+/,"")||n)},qh=["keine","gering","mittel","hoch"],Fh=["gut","m\xE4\xDFig","schlecht","sehr schlecht"],On=class extends V{constructor(){super(...arguments);this.dropRows=!0}get items(){let t=(this.options.entities??[]).map(n=>typeof n=="string"?{entity:n}:n).filter(n=>!!n?.entity).map(n=>({...n,kind:n.kind??is(n.entity,this.hass?.states[n.entity])??"aqi"}));return t.length?t:Pt(this.hass,(n,r)=>n.startsWith("sensor.")&&!!is(n,r)&&Number.isFinite(parseFloat(r.state))).map(n=>({entity:n,kind:is(n,this.hass?.states[n])}))}watched(){return this.items.map(e=>e.entity)}render(){let e=this.items.map(n=>{let r=parseFloat(this.hass?.states[n.entity]?.state??"");return{...n,level:Ih(n.kind,r,Number(n.scale??3))}}).filter(n=>n.level>=0&&(!this.options.only_elevated||n.level>=1)).sort((n,r)=>r.level-n.level).slice(0,Number(this.options.max??8)),t=Oh(e.map(n=>oe(this.hass,n.entity)));return d`${ze(this.options,p("Pollen & Luft"))}
      ${e.length?e.map((n,r)=>d`<div class="row">
              <span class="dot l${n.level}"></span>
              <span class="name">${n.name||Rh(t[r].replace(/^(Pollenflug|Pollen)\s*/i,""))}</span>
              <span class="lvl">${p((n.kind==="pollen"?qh:Fh)[n.level])}</span>
            </div>`):d`<div class="calm">${this.items.length?p("Alles im gr\xFCnen Bereich"):p("Keine Pollen- oder Luftsensoren gefunden.")}</div>`}`}};On.styles=[B,P`
      :host {
        display: flex;
        flex-direction: column;
      }
      .label {
        margin-bottom: 8px;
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
    `];F("af-timer",Nn);F("af-board",Pn);F("af-countdown",Hn);F("af-departures",In);F("af-radar",Ya);F("af-sky",Rn);F("af-air",On);var rs=i=>{let a=Number(i?.attributes.latitude),e=Number(i?.attributes.longitude);return i&&Number.isFinite(a)&&Number.isFinite(e)&&(a||e)?{lat:a,lon:e}:null},Bh=(i,a,e,t=60,n=15)=>{for(let r=n;r>=2;r--){let s=i.map(g=>Xa(g.lat,g.lon,r)),o=s.map(g=>g.x),l=s.map(g=>g.y),[c,h,f,u]=[Math.min(...o),Math.max(...o),Math.min(...l),Math.max(...l)];if((h-c)*256<=a-2*t&&(u-f)*256<=e-2*t)return{z:r,x:(c+h)/2,y:(f+u)/2}}return{z:2,...Xa(i[0].lat,i[0].lon,2)}},Wh=(i,a)=>156543.03*Math.cos(i*Math.PI/180)/2**a,Qa=class extends Q{constructor(){super(...arguments);this.paths={};this.loadedRoutes=""}connectedCallback(){super.connectedCallback(),this.resize=new ResizeObserver(()=>this.requestUpdate()),this.resize.observe(this)}disconnectedCallback(){super.disconnectedCallback(),this.resize?.disconnect(),clearInterval(this.routeTimer),this.loadedRoutes=""}updated(e){super.updated(e);let t=He(this.options.routes);this.hass&&t.join()!==this.loadedRoutes&&(this.loadedRoutes=t.join(),clearInterval(this.routeTimer),this.loadRoutes(t),t.length&&(this.routeTimer=window.setInterval(()=>{this.loadRoutes(t)},30*6e4)))}async loadRoutes(e){let t={};for(let n of e)try{let r=await this.hass.callWS({type:"ambiframe/route",entity:n});r?.path?.length&&(t[n]=r.path)}catch{}this.paths=t}ids(){let e=He(this.options.entities),t=new Set(He(this.options.exclude));return(e.length?e:Pt(this.hass,(r,s)=>r.startsWith("person.")&&!!rs(s))).filter(r=>!t.has(r)&&!(this.options.away_only&&this.hass?.states[r]?.state==="home"))}watched(){return[...this.ids(),"zone.home",...He(this.options.routes)]}avatar(e,t){let n=t.attributes.entity_picture,r=e.startsWith("person.")?void 0:t.attributes.icon??"mdi:car";return d`<div class="avatar" style=${n?`background-image:url('${n}')`:""}>${n?"":r?j(r):oe(this.hass,e).slice(0,1)}</div>`}where(e){return e.state==="home"?p("Zuhause"):e.state==="not_home"?p("unterwegs"):e.state}render(){let e=this.clientWidth,t=this.clientHeight,n=O(this.hass,"zone.home"),r=rs(n),s=this.ids().map($=>({id:$,s:O(this.hass,$)})).map($=>({...$,at:rs($.s)})).filter($=>!!$.at),o=Object.values(this.paths),l=[...s.map($=>$.at),...this.options.zone!==!1&&r?[r]:[],...o.flat().map(([$,_])=>({lat:$,lon:_}))];if(!e||!t)return m;if(!l.length)return d`<div class="calm" style="padding:20px">${p("Keine Standorte \u2013 Personen oder Ger\xE4te mit GPS w\xE4hlen.")}</div>`;let c=Bh(l,e,t,70,Math.min(18,Number(this.options.max_zoom??15))),h=($,_)=>{let x=Xa($,_,c.z);return{x:e/2+(x.x-c.x)*256,y:t/2+(x.y-c.y)*256}},f=[];for(let $=Math.floor(c.x-e/512)-1;$<=Math.floor(c.x+e/512)+1;$++)for(let _=Math.floor(c.y-t/512)-1;_<=Math.floor(c.y+t/512)+1;_++)f.push({x:$,y:_,left:Math.round(e/2+($-c.x)*256),top:Math.round(t/2+(_-c.y)*256)});let u=ns(this,this.options),g=2**c.z,b=[];for(let $ of s){let _=h($.at.lat,$.at.lon),x=b.find(S=>Math.hypot(S.x-_.x,S.y-_.y)<40);x?x.members.push($):b.push({..._,members:[$]})}let w=this.options.zone!==!1&&r?{...h(r.lat,r.lon),r:Math.max(8,Number(n?.attributes.radius??100)/Wh(r.lat,c.z))}:null;return d`<div class="map">
        ${f.map($=>d`<img alt="" src=${u.url.replace("{z}",String(c.z)).replace("{x}",String(($.x%g+g)%g)).replace("{y}",String($.y))} style="left:${$.left}px;top:${$.top}px" />`)}
      </div>
      ${w?d`<div class="zone" style="left:${w.x}px;top:${w.y}px;width:${2*w.r}px;height:${2*w.r}px"></div>`:m}
      ${o.length?z`<svg class="chart-reveal">${o.map($=>{let _=$.map(([k,T])=>h(k,T)),x=_.map(k=>`${Math.round(k.x)},${Math.round(k.y)}`).join(" "),S=_[_.length-1];return z`<polyline class="casing" points=${x}></polyline><polyline class="route" points=${x}></polyline><circle class="goal" cx=${S.x} cy=${S.y} r="9"></circle>`})}</svg>`:m}
      ${b.map($=>{let _=$.members[0].s,x=$.members.map(S=>S.s.last_changed).sort().at(-1);return d`<div class="pin" style="left:${$.x}px;top:${$.y}px">
          <div class="stack">${$.members.map(S=>this.avatar(S.id,S.s))}</div>
          ${this.options.tags==="none"?m:d`<div class="tag">
                ${$.members.map(S=>oe(this.hass,S.id)).join(", ")}${this.options.tags==="name"?m:d`<small>${this.where(_)} · ${xe(x)}</small>`}
              </div>`}
        </div>`})}
      ${this.options.label===!1?m:d`<div class="info">${this.options.label??p("Karte")}</div>`}
      <div class="credit">${u.credit}</div>`}};Qa.properties={...Q.properties,paths:{state:!0}},Qa.styles=[B,P`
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
    `];var Uh=4e3,Ja=class extends V{constructor(){super(...arguments);this.items=[];this.pending={}}entity(){return this.options.entity??Pt(this.hass,e=>e.startsWith("todo."))[0]}watched(){return[this.entity()]}updated(e){super.updated(e);let t=this.entity();this.hass&&t&&t!==this.subscribedTo&&this.subscribe(t)}disconnectedCallback(){super.disconnectedCallback(),this.unsub?.then(e=>e()).catch(()=>{}),this.unsub=void 0,this.subscribedTo=void 0;for(let e of Object.values(this.pending))clearTimeout(e);this.pending={}}subscribe(e){this.unsub?.then(t=>t()).catch(()=>{}),this.subscribedTo=e,this.unsub=this.hass.connection.subscribeMessage(t=>this.items=t.items??[],{type:"todo/item/subscribe",entity_id:e}),this.unsub.catch(()=>this.subscribedTo=void 0)}tap(e,t){if(this.options.check===!1)return;e.stopPropagation();let{[t.uid]:n,...r}=this.pending;if(n){clearTimeout(n),this.pending=r;return}let s=this.subscribedTo;this.pending={...this.pending,[t.uid]:window.setTimeout(()=>{let{[t.uid]:o,...l}=this.pending;this.pending=l,this.hass?.callService("todo","update_item",{entity_id:s,item:t.uid,status:"completed"})},Uh)}}render(){let e=this.entity();if(!e)return d`${ze(this.options,p("To-do"))}<div class="calm">${p("Keine To-do-Liste \u2013 in HA z. B. \u201ELokale To-do-Liste\u201C hinzuf\xFCgen.")}</div>`;let t=this.items.filter(l=>l.status==="needs_action"),n=this.options.show_completed?[...t,...this.items.filter(l=>l.status==="completed")]:t,r=Number(this.options.max??8),s=this.options.check!==!1,o=Number(this.options.size);return d`${ze(this.options,oe(this.hass,e))}
      ${n.length?d`<ul style=${o?`--size:${o}px`:""}>
              ${n.slice(0,r).map(l=>d`<li
                    class="${s&&l.status!=="completed"?"tap":""} ${l.status==="completed"?"done":""} ${this.pending[l.uid]?"pending":""}"
                    @click=${c=>l.status!=="completed"&&this.tap(c,l)}
                  >
                    <div class="box">${l.status==="completed"||this.pending[l.uid]?ml(!!this.pending[l.uid]):m}</div>
                    <span>${l.summary}</span>
                    ${this.pending[l.uid]?d`<em class="undo">${p("Zur\xFCcknehmen")}</em>`:m}
                  </li>`)}
            </ul>
            ${n.length>r?d`<div class="more">${p("+ {n} weitere",{n:n.length-r})}</div>`:m}`:d`<div class="calm">${this.options.empty_text??p("Alles erledigt")}</div>`}`}};Ja.properties={...V.properties,items:{state:!0},pending:{state:!0}},Ja.styles=[B,P`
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
        color: var(--af-accent-text);
      }
      .more {
        margin-top: 10px;
        font-size: calc(16px * var(--af-fs, 1));
        color: var(--af-ink-3);
      }
    `];var jh=(i,a,e=new Date)=>{let t=/^(\d{1,2}):(\d{2})$/.exec(i.trim());if(!t)return null;let n=new Date(e);return n.setHours(Number(t[1]),Number(t[2]),0,0),new Date(n.getTime()-a*6e4)},qn=class extends Q{routes(){return(this.options.routes??[]).filter(a=>a.entity)}watched(){return this.routes().map(a=>a.entity)}render(){let a=this.routes();if(!a.length)return d`${ze(this.options,p("Pendelzeit"))}<div class="calm">${p("Reisezeit-Sensor w\xE4hlen (z. B. Waze Travel Time).")}</div>`;let e=new Date;return d`${ze(this.options,p("Pendelzeit"))}
      ${a.map(t=>{let n=O(this.hass,t.entity),r=Number(n?.state),s=t.name??oe(this.hass,t.entity);if(!n||!Number.isFinite(r))return d`<div class="route"><div class="name">${s}</div><div class="sub">${p("nicht verf\xFCgbar")}</div></div>`;let o=t.usual?Math.round(r-Number(t.usual)):0,l=t.arrive?jh(t.arrive,r,e):null,c=l?Math.round((l.getTime()-e.getTime())/6e4):null,h=Number(n.attributes.distance),f=n.attributes.route?.trim();return d`<div class="route">
          <div>
            <div class="name">${s}</div>
            <div class="sub">
              ${l&&c!==null?d`<span class=${c<5?"late":c<15?"":"ok"}
                    >${c<0?p("{n} min zu sp\xE4t losgefahren",{n:-c}):p("losfahren bis {time}",{time:W(l)})}</span
                  >`:m}${f?d`${l?" \xB7 ":""}${p("\xFCber {route}",{route:f})}`:m}${Number.isFinite(h)&&h>0?`${l||f?" \xB7 ":""}${Math.round(h)} km`:""}
            </div>
          </div>
          <div class="min display num ${o>=5?"late":""}">${Math.round(r)}<small>min</small>${o>=5?d`<div class="sub late">+${o} min</div>`:m}</div>
          ${this.options.animate===!1?m:$l(t.usual?r/Number(t.usual):1,o>=5)}
        </div>`})}`}};qn.styles=[B,P`
      .route {
        display: grid;
        grid-template-columns: 1fr auto;
        align-items: end;
        gap: 4px 16px;
        padding: calc(12px * var(--af-dense, 1) + 4px) 0;
        border-top: 1px solid var(--af-line);
        position: relative;
      }
      :host(:not([bare])) .route:has(.sc-road) {
        border-top: 0;
        padding-bottom: 19px;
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
        color: var(--af-good-text);
      }
    `];var Ht=class extends Q{constructor(){super(...arguments);this.entries=[]}connectedCallback(){super.connectedCallback(),this.poll=window.setInterval(()=>{this.load()},5*6e4),this.load()}disconnectedCallback(){super.disconnectedCallback(),clearInterval(this.poll),clearTimeout(this.refresh)}watched(){return(this.ctx?.config?.events??[]).filter(e=>(e.kind==="alarm"||e.kind==="live")&&e.camera).flatMap(e=>[e.entity,...e.entities??[]])}updated(e){super.updated(e);let t=e.get("hass");t&&this.watched().some(n=>n&&t.states[n]!==this.hass?.states[n])&&(clearTimeout(this.refresh),this.refresh=window.setTimeout(()=>{this.load()},4e3))}async load(){if(this.hass)try{this.entries=await this.hass.callWS({type:"ambiframe/doorlog"})}catch{}}render(){let e=this.entries.slice(0,Number(this.options.max??4));return d`${ze(this.options,p("Wer war an der T\xFCr?"))}
      ${e.length?d`<ul>
            ${e.map(t=>d`<li>
                <img alt="" src=${t.url} loading="lazy" />
                <div>
                  <div class="t">${t.title}</div>
                  <div class="s num">${[t.where,W(new Date(t.at)),xe(t.at)].filter(Boolean).join(" \xB7 ")}</div>
                </div>
              </li>`)}
          </ul>`:d`<div class="calm">${p("Noch niemand \u2013 Klingel und Bewegung an Kameras erscheinen hier mit Bild.")}</div>`}`}};Ht.properties={...Q.properties,entries:{state:!0}},Ht.styles=[B,P`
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
    `];var Fn=class extends Ht{connectedCallback(){super.connectedCallback(),this.tick=window.setInterval(()=>this.requestUpdate(),1e4)}disconnectedCallback(){super.disconnectedCallback(),clearInterval(this.tick)}pictureOf(a){let e=(a.first??a.at)-6e4,t=this.entries.find(r=>(r.event===a.id||r.title===a.title)&&+new Date(r.at)>=e&&+new Date(r.at)<=a.at+12e4);if(t)return t.url;let n=this.ctx?.config?.events?.find(r=>r.id===a.id);return O(this.hass,n?.entity)?.attributes.entity_picture||void 0}render(){let a=Ti(Wo(this.ctx?.displayId)).slice(0,Number(this.options.max??8)),e=l=>l.icon??(l.kind==="alarm"?"mdi:doorbell":l.kind==="live"?"mdi:cctv":"mdi:bell-outline"),t=l=>d`<div class="s num">${(l.count??1)>1?d`<span class="n">${l.count}×</span> · `:m}${[l.where,`${l.first?`${W(new Date(l.first))}\u2013`:""}${W(new Date(l.at))}`,xe(new Date(l.at))].filter(Boolean).join(" \xB7 ")}</div>`,n=l=>{let c=this.pictureOf(l);return c?d`<img alt="" src=${c} loading="lazy" />`:d`<div class="ph">${j(e(l))}</div>`};if(!a.length)return d`${ze(this.options,p("Mitteilungen"))}<div class="calm">${p("Keine Mitteilungen")}</div>`;let[r,...s]=a,o=this.options.photo!==!1?this.pictureOf(r):void 0;return d`${ze(this.options,p("Mitteilungen"))}
      ${o?d`<div class="hero"><img class="pic" alt="" src=${o} /><div><div class="t">${r.title}</div>${t(r)}</div></div>`:m}
      <ul>
        ${(o?s:a).map(l=>d`<li>${n(l)}<div><div class="t">${l.title}</div>${t(l)}</div></li>`)}
      </ul>`}};Fn.styles=[...Ht.styles,P`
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
        color: var(--af-accent-text);
        font-weight: 600;
      }
      :host {
        container-type: size;
      }
    `];F("af-doorlog",Ht);F("af-notifications",Fn);F("af-map",Qa);F("af-todo",Ja);F("af-commute",qn);var Vh={y:"#ffc21a",o:"#ff8a1f",r:"#ff4d4d",p:"#ff4fd8",b:"#3fa9ff",c:"#3fe0f0",G:"#3ddc84",w:"#f2f2f2",g:"#8a8f98"},Tc={sun:["y..y..y.",".y.y.y..","..yyy...","yyyyyyy.","..yyy...",".y.y.y..","y..y..y.","........"],moon:["..yyy...",".yy.....","yy......","yy......","yy......",".yy.....","..yyy...","........"],cloud:["........","...ww...","..wwww..",".wwwwww.","wwwwwwww","wwwwwwww",".wwwwww.","........"],partly:["y.y.....",".yyy....","yyyww...",".ywwww..","y.wwwwww",".wwwwwww","..wwwww.","........"],rain:["...ww...","..wwww..",".wwwwww.","wwwwwwww",".wwwwww.","........",".b.b.b..","b.b.b..."],snow:["...ww...","..wwww..",".wwwwww.","wwwwwwww",".wwwwww.","........",".w..w..w","w..w..w."],bolt:["....yy..","...yy...","..yy....",".yyyyy..","...yy...","..yy....",".yy.....",".y......"],drop:["...b....","...b....","..bbb...",".bbbbb..",".bbbbb..",".bbbbb..","..bbb...","........"],thermo:["...rr...","...wr...","...wr...","...wr...","...rr...","..rrrr..","..rrrr..","...rr..."],home:["...o....","..ooo...",".ooooo..","ooooooo.",".w...w..",".w.o.w..",".w.o.w..",".wwwww.."],bell:["...y....","..yyy...",".yyyyy..",".yyyyy..",".yyyyy..","yyyyyyy.","........","...y...."],music:["..pppppp","..p....p","..p....p","..p....p","ppp..ppp","ppp..ppp","........","........"],bin:["..gggg..","gggggggg",".gGgGgg.",".gGgGgg.",".gGgGgg.",".gGgGgg.",".gggggg.","........"],car:["........","..cccc..",".c.cc.c.","cccccccc","cccccccc",".w....w.","........","........"],heart:[".rr.rr..","rrrrrrr.","rrrrrrr.","rrrrrrr.",".rrrrr..","..rrr...","...r....","........"],check:["........","......G.",".....GG.","G...GG..","GG.GG...",".GGG....","..G.....","........"],clock:["..www...",".w.y.w..","w..y..w.","w..yy.w.","w.....w.",".w...w..","..www...","........"],calendar:["r.r.r...","rrrrrrr.","wwwwwww.","w.w.w.w.","wwwwwww.","w.w.w.w.","wwwwwww.","........"],leaf:[".....GG.","...GGGG.","..GGGGG.",".GGGGGG.",".GGGGG..",".GGGG...","G.......","........"],battery:["..gg....",".gggg...",".gGGg...",".gGGg...",".gGGg...",".gGGg...",".gggg...","........"],euro:["..oooo..",".o....o.","oooo....",".o......","oooo....",".o....o.","..oooo..","........"]},Kh={sunny:"sun","clear-night":"moon",partlycloudy:"partly",cloudy:"cloud",fog:"cloud",rainy:"rain",pouring:"rain","snowy-rainy":"snow",snowy:"snow",lightning:"bolt","lightning-rainy":"bolt",windy:"cloud"},Gh=(i,a,e=new Date)=>{if(a.type==="time")return{icon:a.icon??"clock",text:e.toLocaleTimeString(re(),{hour:"2-digit",minute:"2-digit"})};if(a.type==="date")return{icon:a.icon??"calendar",text:e.toLocaleDateString(re(),{weekday:"short",day:"numeric"}).replace(/[.,]/g,"").toUpperCase()};if(a.text)return{icon:a.icon??"check",text:a.text.toUpperCase()};let t=O(i,a.entity);if(!t||!Le(t))return{icon:a.icon??"check",text:"--"};if(a.entity.startsWith("weather.")&&!a.attribute){let c=Number(t.attributes.temperature);return{icon:a.icon??Kh[t.state]??"cloud",text:Number.isFinite(c)?`${Math.round(c)}\xB0`:"--"}}let n=String(a.attribute?t.attributes[a.attribute]:t.state).trim(),r=a.unit??(a.attribute?"":t.attributes.unit_of_measurement??""),s=Number(n),o=n!==""&&Number.isFinite(s)?q(s,a.decimals??(Math.abs(s)>=100||Number.isInteger(s)?0:1)):n,l=r==="\xB0C"||r==="\xB0F"?"\xB0":r==="%"?"%":r?` ${r}`:"";return{icon:a.icon??"check",text:`${o}${l}`.toUpperCase()}},ei=class extends V{constructor(){super(...arguments);this.idx=0}get items(){let e=this.options.items??[];if(e.length)return e;let t=Object.keys(this.hass?.states??{}).find(n=>n.startsWith("weather."));return[{type:"time"},...t?[{entity:t}]:[],{type:"date"}]}watched(){return this.items.map(e=>e.entity)}connectedCallback(){super.connectedCallback();let e=()=>{this.idx++,this.requestUpdate(),this.timer=window.setTimeout(e,Math.max(2,Number(this.options.interval??6))*1e3)};this.timer=window.setTimeout(e,Math.max(2,Number(this.options.interval??6))*1e3)}disconnectedCallback(){super.disconnectedCallback(),clearTimeout(this.timer)}icon(e){let t=Tc[e]??Tc.check;return z`<svg viewBox="0 0 8 8">${t.flatMap((n,r)=>[...n].map((s,o)=>s==="."?m:z`<rect x=${o+.08} y=${r+.08} width="0.84" height="0.84" rx="0.12" fill=${Vh[s]??"#fff"} />`))}</svg>`}render(){let e=this.items,t=this.idx%e.length,n=e[t],r=Gh(this.hass,n),s=`min(46cqh, calc((100cqw - 96cqh) / ${(Math.max(3,r.text.length)*.72).toFixed(2)}))`;return d`<div class="dev ${this.options.frame===!1?"":"frame"}" style="--pixel-font:${K("doto")};${n.color?`--c:${n.color}`:""}">
      ${he(t,d`<div class="slide">${this.icon(r.icon)}<div class="text num" style="font-size:${s}">${r.text}</div></div>`)}
      ${e.length>1?d`<div class="dots">${e.map((o,l)=>d`<i class=${l===t?"on":""}></i>`)}</div>`:m}
    </div>`}};ei.properties={...V.properties,idx:{state:!0}},ei.styles=[B,P`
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
    `];F("af-pixel",ei);var sa=i=>(i+11)%12+1,Zh=["","EINS@5","ZWEI@5","DREI@6","VIER@6","F\xDCNF@4","SECHS@7","SIEBEN@8","ACHT@7","NEUN@9","ZEHN@9","ELF@4","ZW\xD6LF@8"],zc=["","ONE@5","TWO@6","THREE@5","FOUR@6","FIVE@6","SIX@5","SEVEN@8","EIGHT@7","NINE@4","TEN@9","ELEVEN@7","TWELVE@8"],_c=["","EEN@4","TWEE@5","DRIE@5","VIER@6","VIJF@6","ZES@6","ZEVEN@7","ACHT@8","NEGEN@7","TIEN@8","ELF@8","TWAALF@9"],Yh=["","UNE@2","DEUX@0","TROIS@1","QUATRE@1","CINQ@3","SIX@3","SEPT@2","HUIT@3","NEUF@2","DIX@4","ONZE@5"],ss={de:{rows:["ESKISTAF\xDCNF","ZEHNZWANZIG","DREIVIERTEL","VORFUNKNACH","HALBAELF\xDCNF","EINSXAMZWEI","DREIPMJVIER","SECHSNLACHT","SIEBENZW\xD6LF","ZEHNEUNKUHR"],words:(i,a)=>{let e=n=>Zh[sa(n)],t=e(i+1);return["ES","IST",...[[sa(i)===1?"EIN@5":e(i),"UHR"],["F\xDCNF","NACH",e(i)],["ZEHN","NACH",e(i)],["VIERTEL","NACH",e(i)],["ZWANZIG","NACH",e(i)],["F\xDCNF","VOR","HALB",t],["HALB",t],["F\xDCNF","NACH","HALB",t],["ZWANZIG","VOR",t],["VIERTEL","VOR",t],["ZEHN","VOR",t],["F\xDCNF","VOR",t]][a/5]]}},en:{rows:["ITLISASAMPM","ACQUARTERDC","TWENTYFIVEX","HALFSTENFTO","PASTERUNINE","ONESIXTHREE","FOURFIVETWO","EIGHTELEVEN","SEVENTWELVE","TENSEOCLOCK"],words:(i,a)=>{let e=zc[sa(i)],t=zc[sa(i+1)];return["IT","IS",...[[e,"OCLOCK"],["FIVE","PAST",e],["TEN","PAST",e],["A@1","QUARTER","PAST",e],["TWENTY","PAST",e],["TWENTY","FIVE","PAST",e],["HALF","PAST",e],["TWENTY","FIVE","TO",t],["TWENTY","TO",t],["A@1","QUARTER","TO",t],["TEN","TO",t],["FIVE","TO",t]][a/5]]}},nl:{rows:["HETKISAVIJF","TIENATZVOOR","OVERMEKWART","HALFSPMOVER","VOORTHGEENS","TWEEAMCDRIE","VIERVIJFZES","ZEVENONEGEN","ACHTTIENELF","TWAALFPMUUR"],words:(i,a)=>{let e=_c[sa(i)],t=_c[sa(i+1)];return["HET","IS",...[[e,"UUR"],["VIJF","OVER",e],["TIEN","OVER",e],["KWART","OVER",e],["TIEN","VOOR","HALF",t],["VIJF","VOOR","HALF",t],["HALF",t],["VIJF","OVER","HALF",t],["TIEN","OVER","HALF",t],["KWART","VOOR",t],["TIEN","VOOR",t],["VIJF","VOOR",t]][a/5]]}},fr:{rows:["ILNESTODEUX","QUATRETROIS","NEUFUNESEPT","HUITSIXCINQ","MIDIXMINUIT","ONZERHEURES","MOINSOLEDIX","ETRQUARTPMD","VINGT-CINQU","ETSDEMIEPAM"],words:(i,a)=>{let e=(a>=35?i+1:i)%24,t=e===0||e===12;return["IL","EST",...e===0?["MINUIT@4"]:e===12?["MIDI@4"]:[Yh[e%12],e%12===1?"HEURE@5":"HEURES@5"],...[[],["CINQ@8"],["DIX@6"],["ET@7","QUART"],["VINGT@8"],["VINGT-CINQ@8"],["ET@9",t?"DEMI":"DEMIE"],["MOINS","VINGT-CINQ@8"],["MOINS","VINGT@8"],["MOINS","LE","QUART"],["MOINS","DIX@6"],["MOINS","CINQ@8"]][a/5]]}}},Xh=(i,a,e,t=0)=>{let n=ss[i],r=e-e%5,s=new Set,o=0,l=0;return n.words(a,r).forEach((c,h)=>{if(o<0)return;let[f,u]=c.split("@");for(let g=Math.max(o,Number(u??0));g<n.rows.length;g++){let b=n.rows[g].indexOf(f,g===o?l:0);if(!(b<0)){if(h>=t)for(let w=0;w<f.length;w++)s.add(`${g},${b+w}`);o=g,l=b+f.length;return}}o=-1}),o<0?null:s},Qh={black:"--face:#0c0c0c;--lit:#ffffff;--dim:rgba(255,255,255,0.08)",white:"--face:#f3f2ee;--lit:#141414;--dim:rgba(0,0,0,0.07)",brass:"--face:linear-gradient(135deg,#b8945c,#7a5d33);--lit:#fff8e6;--dim:rgba(40,25,5,0.18)",copper:"--face:linear-gradient(135deg,#b06a48,#6e3a22);--lit:#ffeee2;--dim:rgba(40,15,5,0.2)",accent:"--face:var(--af-accent);--lit:#ffffff;--dim:rgba(0,0,0,0.12)"},Bn=class extends Q{render(){let a=this.options,e=ss[a.language]?a.language:ke(),t=new Date,n=Xh(e,t.getHours(),t.getMinutes(),a.prefix===!1?2:0)??new Set,r=a.color,s=[Qh[a.face]??"",r?`--lit:${r}`:"",a.glow===!1?"":"--shine:0 0 0.45em color-mix(in srgb, var(--lit, var(--af-ink)) 55%, transparent)"].filter(Boolean).join(";"),o=t.getMinutes()%5;return d`<div class="face ${a.font==="display"?"display":""}" style=${s} role="img" aria-label=${t.toLocaleTimeString()}>
      ${ss[e].rows.map((l,c)=>[...l].map((h,f)=>d`<span class=${n.has(`${c},${f}`)?"on":""}>${h}</span>`))}
      ${a.dots===!1?m:[1,2,3,4].map(l=>d`<i class="dot d${l} ${l<=o?"on":""}"></i>`)}
    </div>`}};Bn.styles=[B,P`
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
    `];F("af-wordclock",Bn);var Jh={morning:"Heute",midday:"Heute Nachmittag",evening:"Heute Abend & morgen"},os,ls=new Set,Ec,ef=i=>{Ec??=i.connection.subscribeMessage(a=>{os=a.summary,ls.forEach(e=>e())},{type:"ambiframe/summary/subscribe"}).catch(()=>{Ec=void 0})},Wn=class extends V{constructor(){super(...arguments);this.onUpdate=()=>this.requestUpdate()}connectedCallback(){super.connectedCallback(),ls.add(this.onUpdate)}disconnectedCallback(){super.disconnectedCallback(),ls.delete(this.onUpdate)}shouldUpdate(){return!0}willUpdate(){this.hass&&ef(this.hass)}render(){let e=this.options,t=os,n=e.label===!1?m:d`<div class="label">${e.label??(t?p(Jh[t.period]??"Heute"):p("\xDCberblick"))}</div>`,r=t?d`${t.headline?d`<div class="headline display">${t.headline}</div>`:m}
          <ul style=${e.size?`--size:${Number(e.size)}px`:""}>
            ${t.points.map((s,o)=>d`<li style="animation-delay:${.15+o*.12}s"><i></i><span>${s}</span></li>`)}
          </ul>
          <div class="meta">${le("info")}<span>${p("KI-Zusammenfassung")} · ${W(new Date(t.generated_at))}</span></div>`:d`<div class="calm">${os===void 0?p("Wird geladen \u2026"):p("Noch keine Zusammenfassung \u2013 sie entsteht zu den eingestellten Zeiten.")}</div>`;return d`<div class="wrap ${e.style==="card"?"card":""}">${n}${r}</div>`}};Wn.styles=[B,P`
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
    `];F("af-summary",Wn);var ti=class extends Q{constructor(){super(...arguments);this.events=[];this.onForecast=()=>this.requestUpdate()}get calendars(){return Ji(this.hass,this.options.calendars)}get weather(){return this.options.weather??Object.keys(this.hass?.states??{}).find(e=>e.startsWith("weather."))}disconnectedCallback(){super.disconnectedCallback(),this.listening?.removeEventListener("change",this.onForecast),this.listening=void 0}shouldUpdate(e){return e.has("ctx")||e.has("options")||e.has("events")||super.shouldUpdate(e)}watched(){return[this.weather,...(this.options.bins??[]).map(e=>e.entity)]}willUpdate(){let e=this.ctx?.forecasts;e&&this.listening!==e&&(this.listening?.removeEventListener("change",this.onForecast),e.addEventListener("change",this.onForecast),this.listening=e),this.hass&&this.calendars.length&&bt(this.hass,this.calendars,2).then(t=>{t!==this.events&&(this.events=t)})}renderEvents(){let e=Date.now(),t=this.events.filter(r=>{let s=G(r.start),o=G(r.end);return!s||!o?!1:Se(r)?ie(s)<=0&&o.getTime()>e:ie(s)===0}),n=this.events.find(r=>{let s=G(r.start);return!!s&&ie(s)===1});return d`<div class="col">
      <div class="ct">${Ge(new Date,jr(this.events))}${p("Termine heute")}</div>
      ${t.length?t.slice(0,5).map(r=>{let s=!Se(r)&&(G(r.end)?.getTime()??0)<e;return d`<div class="ev ${s?"past":""}">
              <span class="when num">${Se(r)?p("ganztags"):W(G(r.start))}</span><span class="what">${r.summary}</span>
            </div>`}):d`<div class="calm">${p("Heute keine Termine")}</div>`}
      ${n?d`<div class="note">${p("Morgen")}: ${Se(n)?"":`${W(G(n.start))} `}${n.summary}</div>`:m}
    </div>`}renderWeather(){let e=O(this.hass,this.weather);if(!e)return m;let t=this.ctx?.forecasts.get(this.weather,"daily")??[],n=this.ctx?.forecasts.get(this.weather,"hourly")??[],r=t.find(c=>ie(new Date(c.datetime))===0)??t[0],s=r?.condition??e.state,o=n.find(c=>{let h=new Date(c.datetime);return ie(h)===0&&h.getTime()>Date.now()-36e5&&(c.precipitation_probability??0)>=50}),l=r?.precipitation_probability;return d`<div class="col">
      <div class="ct">${le("sun")}${p("Wetter heute")}</div>
      <div class="wx">
        ${le(qe(s))}
        <div>
          <div class="hi display num">${ve(r?.temperature??e.attributes.temperature,0,"\xB0")}</div>
          ${r?.templow!=null?d`<div class="lo num">${ve(r.templow,0,"\xB0")}</div>`:m}
        </div>
      </div>
      <div class="cond">${Ae(s)}</div>
      <div class="note">
        ${o?p("Regen ab etwa {time} Uhr",{time:W(new Date(o.datetime))}):l!=null&&l>=30?p("Regenrisiko {n} %",{n:q(l,0)}):p("Trocken")}
      </div>
    </div>`}renderWaste(){let e=qa(this.hass,{bins:this.options.bins,days:2});return d`<div class="col">
      <div class="ct">${le("bin")}${p("M\xFCll")}</div>
      ${e.length?e.flatMap(t=>t.bins.map(n=>d`<div class="bin ${t.days<=1?"soon":""}">
                ${ft(n.name,n.color,ht(t.days))}<span>${n.name}</span><span class="d">${Gr(t.days)}</span>
              </div>`)):d`<div class="calm">${p("Keine Abholung")}</div>`}
      ${e.some(t=>t.days===1)?d`<div class="note">${p("Heute Abend rausstellen")}</div>`:m}
    </div>`}render(){let e=new Date,t=e.getHours(),n=t<11?p("Guten Morgen"):t<18?p("Guten Tag"):p("Guten Abend");return d`${this.options.label===!1?m:d`<div class="head display">${this.options.label??an(this.hass,{type:"today",options:this.options},{events:this.events})?.text}</div>
            <div class="sub">${n} · ${e.toLocaleDateString(re(),{weekday:"long",day:"numeric",month:"long"})}</div>`}
      <div class="cols">${this.renderEvents()} ${this.renderWeather()} ${this.renderWaste()}</div>`}};ti.properties={...Q.properties,events:{state:!0}},ti.styles=[B,P`
      :host {
        display: flex;
        flex-direction: column;
        /* Kopf und Spalten gehören zusammen: gemeinsam mittig statt mit einer Lücke dazwischen */
        justify-content: safe center;
        container-type: inline-size;
      }
      .head {
        font-size: calc(58px * var(--af-fs, 1));
        line-height: 1.08;
        text-wrap: balance;
      }
      .sub {
        font-size: calc(22px * var(--af-fs, 1));
        color: var(--af-ink-2);
        margin-top: 10px;
      }
      /* Spalten so hoch wie der längste Inhalt – statt leerer Kästen bis unten */
      .cols {
        display: grid;
        grid-template-columns: 1.5fr 1fr 1fr;
        gap: 28px;
        margin-top: 34px;
      }
      /* Hochformat und schmale Kacheln: Termine über die ganze Breite, Wetter und Müll darunter */
      @container (max-width: 860px) {
        .cols {
          grid-template-columns: 1fr 1fr;
        }
        .col:first-child:not(:last-child) {
          grid-column: 1 / -1;
        }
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
        color: var(--af-accent-text);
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
        color: var(--af-accent-text);
      }
      @media (prefers-reduced-motion: reduce) {
        .col {
          animation: none;
        }
      }
    `];F("af-today",ti);var tf=i=>(i??[]).map(a=>({t:new Date(a.datetime),hi:Number(a.temperature),lo:Number(a.templow??a.temperature),cond:a.condition,pp:a.precipitation_probability??0})).filter(a=>ie(a.t)>=0),Un=class extends V{constructor(){super(...arguments);this.size={w:0,h:0};this.onForecast=()=>this.requestUpdate()}watched(){return[this.options.entity]}connectedCallback(){super.connectedCallback(),this.resize=new ResizeObserver(()=>{let e=this.offsetWidth,t=this.offsetHeight;(e!==this.size.w||t!==this.size.h)&&(this.size={w:e,h:t},this.options.variant==="hourly"&&this.requestUpdate())}),this.resize.observe(this),this.listen()}disconnectedCallback(){super.disconnectedCallback(),this.resize?.disconnect(),this.listeningTo?.forecasts.removeEventListener("change",this.onForecast),this.listeningTo=void 0}updated(e){e.has("ctx")&&this.listen(),this.fitToBox()}listen(){this.listeningTo!==this.ctx&&(this.listeningTo?.forecasts.removeEventListener("change",this.onForecast),this.ctx?.forecasts.addEventListener("change",this.onForecast),this.listeningTo=this.ctx)}shouldUpdate(e){return e.has("ctx")||e.has("options")||super.shouldUpdate(e)}art(e,t){return this.calm?le(qe(e)):xt(e,Qt(t))}get calm(){return!!this.ctx?.still||this.options.animate===!1}small(e){return this.calm?le(qe(e)):xt(e)}hours(){return tn(this.ctx?.forecasts.get(this.options.entity,"hourly"))}days(){return tf(this.ctx?.forecasts.get(this.options.entity,"daily"))}render(){let e=O(this.hass,this.options.entity);if(!e)return d`<div class="faint">${p("Wetter-Entit\xE4t fehlt")}</div>`;let t=e.attributes;switch(this.options.variant??"now"){case"line":return d`<div class="line">${this.small(e.state)}<span class="num">${ve(t.temperature,0,"\xB0")}</span><span>${Ae(e.state)}</span></div>`;case"card":return this.renderCard(e.state,t);case"hourly":return this.renderHourly();case"rain":return this.renderRain();case"daily":return this.renderDaily();default:{let n=this.density(Be.weather,this.options.variant!=null);if(n==="compact")return d`<div class="tiny">${this.art(e.state,t)}<div class="temp display num">${ve(t.temperature,0,"\xB0")}</div></div>`;let r=this.days().find(s=>ie(s.t)===0);return n==="full"?d`<div class="wide">
            <div class="now">
              ${this.art(e.state,t)}
              <div class="temp display num">${ve(t.temperature,0,"\xB0")}</div>
              <div class="cond">${Ae(e.state)}</div>
              ${r?d`<div class="range num">${p("Heute {lo}\xB0 bis {hi}\xB0",{lo:q(r.lo,0),hi:q(r.hi,0)})}</div>`:m}
            </div>
            <div>${this.renderDaily(Math.max(2,Math.min(5,Math.floor((this.offsetHeight-40)/50))))}</div>
          </div>`:d`<div class="now">
          ${this.art(e.state,t)}
          <div class="temp display num">${ve(t.temperature,0,"\xB0")}</div>
          <div class="cond">${Ae(e.state)}</div>
          ${r?d`<div class="range num">${p("Heute {lo}\xB0 bis {hi}\xB0",{lo:q(r.lo,0),hi:q(r.hi,0)})}</div>`:m}
          <div class="meta num">
            ${p("Wind")} ${q(t.wind_speed,0)} ${t.wind_speed_unit??"km/h"} ${Io(t.wind_bearing)}<br />
            ${p("Luftfeuchte")} ${q(t.humidity,0)} %${t.uv_index!=null?` \xB7 UV ${q(t.uv_index,0)}`:""}
          </div>
        </div>`}}}renderCard(e,t){let n=this.days().find(s=>ie(s.t)===0),r=this.hours().filter((s,o)=>o%3===0).slice(0,4);return d`<div class="cardbox"><div class="card">
      <div>
        <div class="label">${this.options.name??t.friendly_name??""}</div>
        <div class="bigic">${this.art(e,t)}</div>
        <div class="big display num">${ve(t.temperature,0,"\xB0")}</div>
        <div class="cond">${Ae(e)}</div>
        ${n?d`<div class="sub num">${p("Bis {hi}\xB0, nachts {lo}\xB0",{hi:q(n.hi,0),lo:q(n.lo,0)})}</div>`:m}
      </div>
      ${r.length?d`<div class="mini">
            ${r.map(s=>d`<div><div class="h num">${p("{h} Uhr",{h:s.t.getHours()})}</div>${this.small(s.cond)}<div class="v num">${ve(s.temp,0,"\xB0")}</div></div>`)}
          </div>`:m}
    </div></div>`}renderHourly(){let e=this.hours().slice(0,Number(this.options.hours)||12),t=this.size.w||668,n=Math.max(88,Math.min(220,(this.size.h||254)-40)),r=n<140,s=r?e.find(x=>x.pp>=30):void 0,o=d`<div class="label">${this.options.label??p("N\xE4chste Stunden")}${s?d` · <span class="wet">${p("Regen ab {h} Uhr",{h:s.t.getHours()})}, ${q(s.pp,0)} %</span>`:m}</div>`;if(e.length<2)return o;let l=r?52:76,c=n-(r?26:34),h=e.map(x=>x.temp),f=Math.min(...h)-1,u=Math.max(...h)+1,g=x=>24+x*(t-48)/(e.length-1),b=x=>l+(c-l)*(1-(x-f)/(u-f||1)),w=`M${g(0)},${b(h[0])}`;for(let x=0;x<e.length-1;x++){let S=(g(x)+g(x+1))/2;w+=` C${S},${b(h[x])} ${S},${b(h[x+1])} ${g(x+1)},${b(h[x+1])}`}let $=`${w} L${g(e.length-1)},${c+10} L${g(0)},${c+10} Z`,_=e.length>8?2:1;return d`${o}
      <svg class="chart chart-reveal" width=${t} height=${n} viewBox="0 0 ${t} ${n}">
        <defs>
          <linearGradient id="wg" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stop-color="var(--af-accent)" stop-opacity=".22" />
            <stop offset="1" stop-color="var(--af-accent)" stop-opacity="0" />
          </linearGradient>
        </defs>
        <path d=${$} fill="url(#wg)" style="opacity:var(--af-curve-area, 1)" />
        <path d=${w} fill="none" stroke="var(--af-accent)" stroke-linecap="round" style="stroke-width:var(--af-curve-w, 2.4);stroke-dasharray:var(--af-curve-dash, none)" />
        ${e.map((x,S)=>{if(S%_)return m;let k=g(S),T=b(x.temp);return z`
            ${this.calm?z`<g class="gi" transform="translate(${k-13},0) scale(1.08)" fill="none" stroke="currentColor" stroke-width="1.4"
              stroke-linecap="round" stroke-linejoin="round">${Qe(wa[qe(x.cond)])}</g>`:z`<g class="gi" transform="translate(${k-13},0)">${xt(x.cond,null,26)}</g>`}
            ${x.pp>=30&&!r?z`<text class="tc" x=${k} y="46" text-anchor="middle">${q(x.pp,0)} %</text>`:m}
            <text class="t1" x=${k} y=${T-14} text-anchor="middle">${ve(x.temp,0,"\xB0")}</text>
            <circle cx=${k} cy=${T} r="3.5" fill="var(--af-bg)" stroke="var(--af-accent)" stroke-width="2" />
            <text class="t3" x=${k} y=${n-6} text-anchor="middle">${p("{h} Uhr",{h:x.t.getHours()})}</text>`})}
      </svg>`}renderRain(){let e=this.options,t=e.rain_sensor?this.hass?.states[e.rain_sensor]?.state==="on":!1,{title:n,sub:r,wet:s}=Zt(this.hours().slice(0,Number(e.hours??12)),t,Number(e.threshold??40));return d`<div class="line" style="align-items:flex-start">
      <span style="font-size:30px;color:var(--af-accent)">${le(s?"rain":"sun")}</span>
      <div><div style="font-size: calc(24px * var(--af-fs, 1));color:var(--af-ink)">${n}</div><div style="font-size: calc(17px * var(--af-fs, 1));color:var(--af-ink-3);margin-top:6px">${r}</div></div>
    </div>`}renderDaily(e){let t=this.days().filter(l=>ie(l.t)>=1).slice(0,e??(Number(this.options.days)||5)),n=d`<div class="label">${this.options.label??p("N\xE4chste Tage")}</div>`;if(!t.length)return n;let r=Math.min(...t.map(l=>l.lo)),s=Math.max(...t.map(l=>l.hi)),o=l=>(l-r)/(s-r||1)*100;return d`${n}
      <div class="days">
        ${t.map(l=>d`<div class="day num">
            <span>${ie(l.t)===1?p("Morgen"):Et(l.t)}</span>
            ${this.small(l.cond)}
            <span class="pp">${l.pp>=20?`${q(l.pp,0)} %`:""}</span>
            <span class="lo">${ve(l.lo,0,"\xB0")}</span>
            <span class="bar"><i style="left:${o(l.lo)}%;right:${100-o(l.hi)}%"></i></span>
            <span>${ve(l.hi,0,"\xB0")}</span>
          </div>`)}
      </div>`}};Un.styles=[B,Jt,P`
      .now > .ic {
        font-size: 76px;
        color: var(--af-accent);
      }
      .now .temp {
        /* face-…: Material der großen Zahl (Fallblatt, Schild, Röhre) kommt vom Stil */
        box-sizing: border-box;
        width: fit-content;
        padding: var(--af-face-pad, 0);
        border-radius: var(--af-face-radius, 0);
        background: var(--af-face, none);
        box-shadow: var(--af-face-line, none);
        text-shadow: var(--af-face-shadow, var(--af-photo-shadow, var(--af-glow, none)));
        color: var(--af-face-ink, var(--af-lead, inherit));
        font-size: var(--af-face-size, 184px);
        line-height: 0.9;
        margin-top: 32px;
      }
      .now .cond {
        font-size: 32px;
        margin-top: 20px;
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
      /* Stundenzeile ganz oder gar nicht: Passt sie nicht mehr unter den Rest (erstes Kind, bricht nie um), wandert
         sie in eine zweite Spalte rechts daneben – außerhalb der Karte, also abgeschnitten statt halb zu sehen */
      .card {
        flex-wrap: wrap;
        align-content: flex-start;
        column-gap: 100%;
      }
      .card > * {
        width: 100%;
      }
      .card .bigic {
        font-size: 60px;
        color: var(--af-accent-text);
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
      .cardbox {
        height: 100%;
        container-type: size;
      }
      /* niedrige Kachel: Symbol, Temperatur und Text nebeneinander – nichts wird abgeschnitten */
      @container (max-height: 420px) {
        .card .bigic {
          margin-top: 12px;
          font-size: 48px;
        }
        .card .big {
          margin-top: 10px;
          font-size: clamp(44px, 26cqh, 104px);
        }
        .card .cond {
          margin-top: 10px;
          font-size: 24px;
        }
      }
      @container (max-height: 420px) and (min-width: 440px) {
        .card > div:first-child {
          flex: 1 0 auto;
          display: grid;
          grid-template: "l l l" auto "i b c" 1fr "i b s" 1fr / auto auto 1fr;
          column-gap: 28px;
          align-items: center;
        }
        .card .label {
          grid-area: l;
          margin-bottom: 14px;
        }
        .card .bigic {
          grid-area: i;
          margin: 0;
          font-size: clamp(48px, 24cqh, 92px);
        }
        .card .big {
          grid-area: b;
          margin: 0;
          font-size: clamp(56px, 32cqh, 120px);
        }
        .card .cond {
          grid-area: c;
          align-self: end;
          margin: 0;
        }
        .card .sub {
          grid-area: s;
          align-self: start;
        }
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
      @container (max-height: 420px) {
        .mini {
          padding-top: 12px;
        }
        .mini .ic {
          margin: 4px auto;
        }
      }
      svg.chart {
        display: block;
        overflow: visible;
        margin-top: 12px;
      }
      svg.chart text {
        font-family: var(--af-sans);
      }
      .wet {
        color: var(--af-cold);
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
        grid-template-columns: calc(100px * var(--af-fs, 1)) 30px calc(56px * var(--af-fs, 1)) calc(44px * var(--af-fs, 1)) 1fr calc(44px * var(--af-fs, 1));
        white-space: nowrap;
        align-items: center;
        column-gap: 12px;
        height: calc(50px * var(--af-dense, 1));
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
      /* kompakt: Symbol und Temperatur füllen die Kachel */
      :host([density="compact"]) {
        container-type: size;
      }
      .tiny {
        height: 100%;
        display: flex;
        flex-direction: column;
        justify-content: center;
        align-items: var(--af-align, flex-start);
      }
      .tiny .ic {
        font-size: min(76px, 26cqh);
        color: var(--af-accent);
      }
      .tiny .temp {
        font-size: min(184px, 56cqh, 48cqw);
        line-height: 0.9;
        margin-top: 6px;
      }
      /* ausführlich: jetzt links, die nächsten Tage rechts */
      .wide {
        display: grid;
        grid-template-columns: auto 1fr;
        column-gap: 56px;
      }
      .wide .temp {
        font-size: 128px;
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
    `];F("af-weather",Un);var af=new Set(["on","open","opening","playing","unlocked","heat","cool","heat_cool","auto","cleaning"]),nf=new Set(["light","switch","fan","input_boolean"]),rf={light:"mdi:lightbulb",switch:"mdi:power-plug",fan:"mdi:fan",lock:"mdi:lock",cover:"mdi:window-shutter",climate:"mdi:thermostat",media_player:"mdi:speaker",input_boolean:"mdi:toggle-switch",sensor:"mdi:gauge"},Cc=i=>!!i&&af.has(i.state),sf=(i,a)=>{if(!a)return"\u2013";let e=a.entity_id.split(".")[0];if(e==="light"&&a.state==="on"&&a.attributes.brightness!=null)return`${Math.round(Number(a.attributes.brightness)/255*100)} %`;if(e==="sensor")return`${a.state}${a.attributes.unit_of_measurement?` ${a.attributes.unit_of_measurement}`:""}`;let t=i?.formatEntityState;try{if(t)return t(a)}catch{}return a.state==="on"?p("Ein"):a.state==="off"?p("Aus"):a.state},jn=class extends V{toggle(a){this.ctx?.preview||!nf.has(a.split(".")[0])||this.hass?.callService("homeassistant","toggle",{entity_id:a})}render(){let a=He(this.options.entities),e=this.options.only_on?a.filter(n=>Cc(O(this.hass,n))):a,t=this.options.label?d`<div class="label">${this.options.label}</div>`:m;return e.length?d`${t}
      <div class="grid">
        ${e.map(n=>{let r=O(this.hass,n),s=Cc(r),o=r?.attributes.icon??rf[n.split(".")[0]]??"mdi:circle-outline";return d`<div class="tile ${s?"on":""} ${r?.state==="locked"?"safe":""}" @click=${()=>this.toggle(n)}>
            <span class="ic">${we(o,r)}</span>
            <div><div class="n">${oe(this.hass,n)}</div><div class="s">${sf(this.hass,r)}</div></div>
          </div>`})}
      </div>`:d`${t}<div class="calm">${a.length?p("Alles aus"):p("Ger\xE4te w\xE4hlen")}</div>`}};jn.styles=[B,P`
      :host {
        display: flex;
        flex-direction: column;
      }
      .label {
        margin-bottom: 12px;
      }
      /* Kacheln wachsen in freien Platz hinein, statt ein Loch darunter zu lassen */
      .grid {
        flex: 1 1 auto;
        min-height: 0;
        grid-auto-rows: minmax(min-content, 190px);
        align-content: start;
        display: grid;
        grid-template-columns: repeat(auto-fill, minmax(min(100%, 250px), 1fr));
        gap: 12px;
      }
      .tile {
        display: flex;
        align-items: center;
        gap: 14px;
        padding: 14px 18px 14px 14px;
        border-radius: 22px;
        /* aus = nur ein Umriss: der Blick geht zu dem, was an ist */
        background: var(--af-tile-off, transparent);
        box-shadow: inset 0 0 0 1.5px var(--af-line);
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
        box-shadow: 0 2px 14px rgba(0, 0, 0, 0.1);
      }
      /* abgeschlossen: gut und sicher, nicht „aus“ */
      .safe .ic {
        background: color-mix(in srgb, var(--af-good) 20%, transparent);
        color: var(--af-good-text);
      }
      .ic {
        width: 52px;
        height: 52px;
        border-radius: 50%;
        flex: none;
        display: grid;
        place-items: center;
        font-size: 28px;
        background: color-mix(in srgb, var(--af-ink) 9%, transparent);
        color: var(--af-ink-2);
      }
      .on .ic {
        background: var(--af-accent);
        color: #fff;
      }
      .n {
        font-size: calc(19px * var(--af-fs, 1));
        font-weight: 600;
        line-height: 1.2;
        display: -webkit-box;
        -webkit-line-clamp: 2;
        -webkit-box-orient: vertical;
        overflow: hidden;
        overflow-wrap: anywhere;
      }
      .s {
        font-size: calc(16px * var(--af-fs, 1));
        opacity: 0.75;
        white-space: nowrap;
        overflow: hidden;
        text-overflow: ellipsis;
      }
      .tile > div:last-child {
        min-width: 0;
      }
    `];var of=i=>{let a=Object.values(i?.states??{}),e=l=>a.filter(c=>c.entity_id.startsWith(`${l}.`)),t=[...e("climate").map(l=>Number(l.attributes.current_temperature)),...e("sensor").filter(l=>l.attributes.device_class==="temperature"&&!/au(ss|ß)en|outdoor|outside/i.test(String(l.attributes.friendly_name??""))).map(l=>Number(l.state))].filter(l=>Number.isFinite(l)&&l>5&&l<35),n=e("light").filter(l=>l.state==="on"&&!Array.isArray(l.attributes.entity_id)).length,r=e("lock").filter(l=>l.state==="unlocked").length,s=e("media_player").filter(l=>l.state==="playing").length,o=[];if(t.length){let l=Math.min(...t),c=Math.max(...t);o.push({icon:"mdi:fan",name:p("Klima"),value:Math.round(l)===Math.round(c)?`${q(l,1)}\xB0`:`${Math.round(l)}\u2013${Math.round(c)}\xB0`,color:"#5ac8fa"})}return o.push({icon:"mdi:lightbulb",name:p("Licht"),value:n?p("{n} an",{n}):p("alle aus"),color:"#ffcc00"}),e("lock").length&&o.push({icon:r?"mdi:lock-open-variant":"mdi:lock",name:p("Sicherheit"),value:r?p("{n} aufgeschlossen",{n:r}):p("alles zu"),color:"#5ce1c6"}),e("media_player").length&&o.push({icon:"mdi:speaker",name:p("Lautsprecher & TVs"),value:s?p("{n} spielt",{n:s}):p("nichts l\xE4uft"),color:"#b9c4d0"}),o},Vn=class extends V{render(){return d`<div class="row">
      ${of(this.hass).map(a=>d`<div class="pill"><span class="ic" style="color:${a.color}">${j(a.icon)}</span><div><b>${a.name}</b><span>${a.value}</span></div></div>`)}
    </div>`}};Vn.styles=[B,P`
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
    `];F("af-hometiles",jn);F("af-pills",Vn);var Fb={clock:{tag:"af-clock",name:"Uhr",icon:"mdi:clock-outline",size:[6,2]},date:{tag:"af-date",name:"Datum",icon:"mdi:calendar-today",size:[6,1]},dayclock:{tag:"af-dayclock",name:"Tagesuhr (Wochentag und Tageszeit)",icon:"mdi:calendar-clock",size:[12,8]},text:{tag:"af-text",name:"Text & Vorlage",icon:"mdi:format-text",size:[4,1]},headline:{tag:"af-headline",name:"Schlagzeile",icon:"mdi:format-title",size:[12,5]},important:{tag:"af-important",name:"Das Wichtigste",icon:"mdi:star-outline",size:[8,1]},chart:{tag:"af-chart",name:"Verlauf",icon:"mdi:chart-line",size:[6,3]},gauge:{tag:"af-gauge",name:"Anzeige (Ring)",icon:"mdi:gauge",size:[3,3]},image:{tag:"af-image",name:"Bild",icon:"mdi:image-outline",size:[4,4]},weather:{tag:"af-weather",name:"Wetter",icon:"mdi:weather-partly-cloudy",size:[4,6]},value:{tag:"af-value",name:"Wert",icon:"mdi:numeric",size:[3,2]},rooms:{tag:"af-rooms",name:"R\xE4ume",icon:"mdi:home-thermometer-outline",size:[8,6]},status:{tag:"af-status",name:"Status",icon:"mdi:list-status",size:[4,6]},calendar:{tag:"af-calendar",name:"Kalender",icon:"mdi:calendar",size:[4,6]},infoline:{tag:"af-infoline",name:"Infozeile",icon:"mdi:dots-horizontal",size:[8,1]},camera:{tag:"af-camera",name:"Kamera",icon:"mdi:cctv",size:[6,4]},price:{tag:"af-price",name:"Strompreis",icon:"mdi:currency-eur",size:[8,6]},power:{tag:"af-power",name:"Energie jetzt",icon:"mdi:solar-power",size:[6,4]},energyflow:{tag:"af-energyflow",name:"Energiefluss",icon:"mdi:transmission-tower",size:[8,6]},car:{tag:"af-car",name:"Auto",icon:"mdi:car-electric",size:[5,7]},persons:{tag:"af-persons",name:"Personen",icon:"mdi:account",size:[5,4]},vacuum:{tag:"af-vacuum",name:"Saugroboter",icon:"mdi:robot-vacuum",size:[6,4]},waste:{tag:"af-waste",name:"M\xFClltonnen",icon:"mdi:trash-can",size:[5,5]},activity:{tag:"af-activity",name:"Bewegung",icon:"mdi:motion-sensor",size:[7,1]},list:{tag:"af-list",name:"Werte-Liste",icon:"mdi:format-list-bulleted",size:[5,6]},warnings:{tag:"af-warnings",name:"Warnungen",icon:"mdi:alert",size:[6,3]},agenda:{tag:"af-agenda",name:"Termine",icon:"mdi:calendar",size:[6,6]},media:{tag:"af-media",name:"L\xE4uft gerade",icon:"mdi:music",size:[6,3]},appliances:{tag:"af-appliances",name:"Ger\xE4te",icon:"mdi:washing-machine",size:[6,4]},batteries:{tag:"af-batteries",name:"Akkus",icon:"mdi:battery-heart-variant",size:[6,7]},consumers:{tag:"af-consumers",name:"Gr\xF6\xDFte Verbraucher",icon:"mdi:podium",size:[6,3]},covers:{tag:"af-covers",name:"Rolll\xE4den",icon:"mdi:window-shutter",size:[5,7]},summary:{tag:"af-summary",name:"KI-Zusammenfassung",icon:"mdi:creation-outline",size:[7,7]},pet:{tag:"af-pet",name:"Haustier",icon:"mdi:cat",size:[12,8]},balance:{tag:"af-balance",name:"Tagesbilanz",icon:"mdi:chart-box-outline",size:[12,8]},qr:{tag:"af-qr",name:"WLAN-QR-Code",icon:"mdi:qrcode",size:[6,7]},job:{tag:"af-job",name:"Auftrag/Druck",icon:"mdi:printer-3d",size:[4,6]},news:{tag:"af-news",name:"Nachrichten",icon:"mdi:newspaper-variant-outline",size:[12,7]},newsvideo:{tag:"af-newsvideo",name:"Video-Nachrichten (tagesschau in 100 Sekunden)",icon:"mdi:television-play",size:[12,6]},daily:{tag:"af-daily",name:"Tagesinhalt (Wikipedia, Zitat)",icon:"mdi:book-open-page-variant-outline",size:[12,8]},today:{tag:"af-today",name:"Tagesvorschau",icon:"mdi:calendar-today-outline",size:[12,7]},timer:{tag:"af-timer",name:"Timer",icon:"mdi:timer-outline",size:[5,4]},board:{tag:"af-board",name:"Pinnwand",icon:"mdi:pin-outline",size:[5,4]},countdown:{tag:"af-countdown",name:"Countdown",icon:"mdi:calendar-clock",size:[4,4]},departures:{tag:"af-departures",name:"Abfahrten",icon:"mdi:train",size:[6,5]},notifications:{tag:"af-notifications",name:"Mitteilungen",icon:"mdi:bell-outline",size:[6,8]},doorlog:{tag:"af-doorlog",name:"Wer war an der T\xFCr?",icon:"mdi:doorbell-video",size:[5,6]},map:{tag:"af-map",name:"Karte (Personen und Fahrzeuge)",icon:"mdi:map-marker-radius",size:[6,6]},todo:{tag:"af-todo",name:"To-do- und Einkaufsliste",icon:"mdi:format-list-checks",size:[4,6]},commute:{tag:"af-commute",name:"Pendelzeit",icon:"mdi:car-clock",size:[5,3]},radar:{tag:"af-radar",name:"Regenradar",icon:"mdi:radar",size:[6,6]},sky:{tag:"af-sky",name:"Sonne & Mond",icon:"mdi:weather-sunset",size:[8,2]},air:{tag:"af-air",name:"Pollen & Luft",icon:"mdi:flower-pollen",size:[4,5]},analog:{tag:"af-analog",name:"Analoge Uhr",icon:"mdi:clock-time-four-outline",size:[4,4]},wordclock:{tag:"af-wordclock",name:"Wortuhr",icon:"mdi:clock-digital",size:[8,8]},pixel:{tag:"af-pixel",name:"Pixel-Anzeige",icon:"mdi:dots-grid",size:[5,2]},hometiles:{tag:"af-hometiles",name:"Ger\xE4te-Kacheln",icon:"mdi:lightbulb-group",size:[6,3]},pills:{tag:"af-pills",name:"\xDCbersicht-Pillen",icon:"mdi:pill",size:[12,1]},card:{tag:"af-card",name:"HA-Karte",icon:"mdi:card-outline",size:[4,4]}};var lf=i=>{let a=Array.from({length:24},()=>({w:0,h:0,s:0,l:0})),e={w:0,l:0};for(let n=0;n+3<i.length;n+=4){if(i[n+3]<128)continue;let r=cf(i[n],i[n+1],i[n+2]);if(r.l<.08||r.l>.94||r.s<.15){e={w:e.w+1,l:e.l+r.l};continue}let s=r.s*(1-Math.abs(r.l-.5)),o=a[Math.floor(r.h/15)%24];o.w+=s,o.h+=r.h*s,o.s+=r.s*s,o.l+=r.l*s}let t=[];for(let n of a.filter(r=>r.w>0).sort((r,s)=>s.w-r.w)){let r={h:n.h/n.w,s:n.s/n.w,l:n.l/n.w};if(!t.some(s=>Math.min(Math.abs(s.h-r.h),360-Math.abs(s.h-r.h))<28)&&(t.push(r),t.length===3))break}if(!t.length)return e.w?[0,1,2].map(()=>({h:0,s:0,l:e.l/e.w})):[];for(;t.length<3;)t.push({...t[0],h:(t[0].h+25*t.length)%360});return t},cf=(i,a,e)=>{i/=255,a/=255,e/=255;let t=Math.max(i,a,e),n=Math.min(i,a,e),r=(t+n)/2;if(t===n)return{h:0,s:0,l:r};let s=t-n,o=r>.5?s/(2-t-n):s/(t+n);return{h:(t===i?(a-e)/s+(a<e?6:0):t===a?(e-i)/s+2:(i-a)/s+4)*60,s:o,l:r}},oa=(i,a,e,t=1)=>`hsl(${Math.round(i.h)} ${Math.round(Math.min(i.s,a)*100)}% ${Math.round(e*100)}% / ${t})`,Ac=(i,a)=>{let[e,t,n]=i,r=a==="dark";return{"--af-accent":oa(e,.8,r?.7:.38),"--af-bg":oa(e,.45,r?.07:.94),"--af-cover-tint":oa(t,.5,r?.5:.6,r?.1:.12),"--af-cover-1":oa(e,.8,r?.45:.68,r?.42:.5),"--af-cover-2":oa(t,.8,r?.42:.7,r?.36:.45),"--af-cover-3":oa(n,.8,r?.4:.72,r?.32:.42)}},Dc=()=>{let i=[["--af-accent","#d6a865"],["--af-bg","#0a0d0b"],["--af-cover-tint","transparent"],["--af-cover-1","transparent"],["--af-cover-2","transparent"],["--af-cover-3","transparent"]];for(let[a,e]of i)try{CSS.registerProperty({name:a,syntax:"<color>",inherits:!0,initialValue:e})}catch{}},Wb=i=>{let a=e=>{let t=(e+i.h/30)%12,n=i.l-i.s*Math.min(i.l,1-i.l)*Math.max(-1,Math.min(t-3,9-t,1));return Math.round(n*255).toString(16).padStart(2,"0")};return`#${a(0)}${a(8)}${a(4)}`},Lc=(i,a,e)=>new Promise(t=>{let n=new Image;/^https?:/.test(i)&&!i.startsWith(location.origin)&&(n.crossOrigin="anonymous"),n.onload=()=>{try{let r=document.createElement("canvas");r.width=a,r.height=e;let s=r.getContext("2d",{willReadFrequently:!0});if(!s)return t(null);s.drawImage(n,0,0,a,e),t({data:s.getImageData(0,0,a,e).data,aspect:n.naturalWidth/n.naturalHeight||1})}catch{t(null)}},n.onerror=()=>t(null),n.src=i}),ds=i=>Lc(i,48,48).then(a=>{let e=a?lf(a.data):[];return e.length?e:null});var la=new Map,cs=new Map,Nc=i=>{let a=la.get(i);if(!a){if(la.size>=24){let e=la.keys().next().value;la.delete(e),cs.delete(e)}a=Lc(i,32,32).then(e=>{let t=e&&{data:Float32Array.from({length:1024},(n,r)=>(.2126*e.data[r*4]+.7152*e.data[r*4+1]+.0722*e.data[r*4+2])/255),w:32,h:32,aspect:e.aspect};return la.has(i)&&cs.set(i,t),t}),la.set(i,a)}return a},Ub=i=>cs.get(i),jb=(i,a,e)=>{let t=Math.min(1,a/i.aspect),n=Math.min(1,i.aspect/a),r=(l,c,h)=>Math.max(0,Math.min(h,Math.round(((1-c)/2+l*c)*h))),s=e.map(l=>{let[c,h,f,u]=[r(l.x,t,i.w),r(l.x+l.w,t,i.w),r(l.y,n,i.h),r(l.y+l.h,n,i.h)],g=0,b=0,w=0,$=0;for(let x=f;x<u;x++)for(let S=c;S<h;S++){let k=x*i.w+S,T=i.data[k];g++,b+=T,w+=T*T,S+1<h&&($+=Math.abs(i.data[k+1]-T)),x+1<u&&($+=Math.abs(i.data[k+i.w]-T))}if(!g)return 1/0;let _=b/g;return Math.sqrt(Math.max(0,w/g-_*_))+2*$/g+.15*_}),o=0;return s.forEach((l,c)=>l<s[o]&&(o=c)),o&&s[o]<s[0]*.85?o:0};var Pc=(i,a=40)=>{let e=Math.floor((i.getHours()*60+i.getMinutes())/5)*5;return Math.round(a*Math.cos(2*Math.PI*(e/60-9)/24))||0},Hc=i=>{let a=/^"Ambiframe ([^"]+)"/.exec(i??"");return!!a&&li.some(e=>e.name.replace(/ \(.*\)$/,"")===a[1]&&e.weight.includes(" "))};var df=new Set(["unavailable","unknown"]),Ic=(i,a,e)=>{if(!a||!e||a.state===e.state||i.from&&a.state!==i.from)return!1;if(i.to!=="*")return e.state===i.to;if(df.has(e.state)||a.state==="unavailable")return!1;if(e.entity_id.startsWith("event.")){let t=Date.parse(e.state);if(!Number.isFinite(t)||Date.now()-t>12e4||i.event_types?.length&&!i.event_types.includes(String(e.attributes.event_type)))return!1}return!0};var pf=[["klangschale","Klangschale (tief, schwebend)"],["marimba","Marimba (zwei Holzt\xF6ne)"],["glas","Glas (klares Ding-Dong)"],["kalimba","Kalimba (drei gezupfte T\xF6ne)"],["windspiel","Windspiel (zart)"],["hinweis","Hinweis (sehr leise, kurz)"],["gong","Gong (warm, tief)"],["dingdong","Ding-Dong"],["glocke","Glocke (kurz, hell)"],["alarm","Alarm (eindringlich, wiederholt)"]],hf=new Set(pf.map(([i])=>i)),ff=i=>hf.has(i)?new URL(`./sounds/${i}.wav`,import.meta.url).href:new URL(i,location.href).href,Rc=new Map,mf=async(i,a={})=>{let t=a.library?.find(o=>o.id===i)?.url??i;if(!t.startsWith("media-source://"))return ff(t);let n=Rc.get(t);if(n&&n.until>Date.now())return n.url;if(!a.hass)throw new Error("media-source ohne Home Assistant");let r=await a.hass.callWS({type:"media_source/resolve_media",media_content_id:t,expires:3600}),s=new URL(r.url,location.href).href;return Rc.set(t,{url:s,until:Date.now()+50*6e4}),s},uf=3,ai,gf="data:audio/wav;base64,UklGRiQAAABXQVZFZm10IBAAAAABAAEAQB8AAIA+AAACABAAZGF0YQAAAAA=",Oc=async(i,a=70,e={})=>{let t=window.fully,n;t?.playSound||(ai?.pause(),n=ai=new Audio(gf),n.play().catch(()=>{}));let r;try{r=await mf(i,e)}catch(s){console.warn("Ambiframe: Ton nicht abspielbar:",i,s);return}if(t?.playSound){try{t.setAudioVolume?.(Math.max(0,Math.min(100,Math.round(a))),uf)}catch{}t.playSound(r,!1);return}!n||ai!==n||(n.src=r,n.volume=Math.max(0,Math.min(1,a/100)),n.play().catch(()=>{}))},qc=()=>{window.fully?.stopSound?.(),ai?.pause(),ai=void 0};var Kn={landscape:{w:1280,h:800,padX:56,padY:48,gap:16,cols:12,rows:8},portrait:{w:800,h:1280,padX:40,padY:56,gap:16,cols:8,rows:12}},Bc=(i,a)=>{let e=Kn[i];if(!a||!Number.isFinite(a))return e;let t=e.w/e.h,[n,r]=i==="landscape"?[1.25,2.2]:[.45,.8],s=Math.min(r,Math.max(n,a));return s>t?{...e,w:Math.round(e.h*s)}:{...e,h:Math.round(e.w/s)}},Fc=.5,Xb=i=>Math.round(i/Fc)*Fc,Qb=(i,a)=>{let e=(i.w-2*i.padX-(i.cols-1)*i.gap)/i.cols,t=(i.h-2*i.padY-(i.rows-1)*i.gap)/i.rows;return{left:i.padX+a.x*(e+i.gap),top:i.padY+a.y*(t+i.gap),width:a.w*e+(a.w-1)*i.gap,height:a.h*t+(a.h-1)*i.gap}},bf=i=>{let a=Kn.portrait;if(!i.length)return{};let e=[...i].sort((w,$)=>w.y-$.y||w.x-$.x),t=[],n=-1;for(let w of e)t.length&&w.y<n?(t[t.length-1].push(w),n=Math.max(n,w.y+w.h)):(t.push([w]),n=w.y+w.h);let r=[];for(let w of t){let $=Math.min(...w.map(x=>x.y)),_=Math.max(...w.map(x=>x.y+x.h))-$;if(_<=2&&w.length>1){let x=0,S=[...w].sort((k,T)=>k.x-T.x).map(k=>{let T=Math.max(2,Math.round(k.w*a.cols/12)),M=Math.max(x,Math.min(a.cols-T,Math.round(k.x*a.cols/12)));return x=M+T,{widget:k,x:M,dy:k.y-$,w:T,h:k.h}});if(x<=a.cols){r.push({items:S,h:_,flex:!1});continue}}for(let x of[...w].sort((S,k)=>S.x-k.x||S.y-k.y))r.push({items:[{widget:x,x:0,dy:0,w:a.cols,h:x.h}],h:x.h,flex:x.h>1})}if(r.reduce((w,$)=>w+$.h,0)>a.rows){let w=r.filter(k=>!k.flex).reduce((k,T)=>k+T.h,0),$=r.filter(k=>k.flex),_=$.reduce((k,T)=>k+T.h,0),x=Math.max($.length,a.rows-w);for(let k of $)k.h=Math.max(1,Math.floor(k.h*x/_));let S=a.rows-r.reduce((k,T)=>k+T.h,0);for(let k of[...$].sort((T,M)=>M.h-T.h)){if(S<=0)break;k.h++,S--}for(let k of r)for(let T of k.items)T.h=Math.min(T.h,k.h-T.dy)}let o=Math.min(...i.map(w=>w.y)),l=8-Math.max(...i.map(w=>w.y+w.h)),c=a.rows-r.reduce((w,$)=>w+$.h,0),h=r.filter(w=>w.flex);if(c>0&&o+l===0&&h.length){let w=h.reduce((_,x)=>_+x.h,0),$=c;for(let _ of h){let x=Math.floor(c*_.h/w);_.h+=x,$-=x}for(let _ of[...h].sort((x,S)=>S.h-x.h)){if($<=0)break;_.h++,$--}for(let _ of h)for(let x of _.items)x.h=_.h}let f=r.reduce((w,$)=>w+$.h,0),u=Math.max(0,a.rows-f),g=o+l>0?Math.round(u*o/(o+l)):0,b={};for(let w of r){for(let $ of w.items){let _=g+$.dy;_<a.rows&&(b[$.widget.id]={x:$.x,y:_,w:$.w,h:Math.max(1,Math.min($.h,a.rows-_))})}g+=w.h}return b},ps=(i,a)=>{if(a==="landscape")return Object.fromEntries(i.map(t=>[t.id,{x:t.x,y:t.y,w:t.w,h:t.h}]));let e=i.some(t=>!t.portrait)?bf(i):{};return Object.fromEntries(i.map(t=>[t.id,t.portrait??e[t.id]]).filter(t=>!!t[1]))};var ca=Math.PI*2,st=(i,a=80,e=60,t=1)=>`hsla(${i%360},${a}%,${e}%,${t})`,ii=(i,a,e)=>Array.from({length:a},()=>({x:i.rnd()*i.w,y:i.rnd()*i.h,vx:0,vy:0,r:1,a:1,ph:i.rnd()*ca,rot:i.rnd()*ca,vr:0,hue:0,...e()})),Gn=(i,a,e=30)=>{i.x<-e&&(i.x=a.w+e),i.x>a.w+e&&(i.x=-e),i.y<-e&&(i.y=a.h+e),i.y>a.h+e&&(i.y=-e)},Wc=[28,18,38,8,45],Uc=(i,a,e,t)=>{let{ctx:n}=i;n.save(),n.translate(a.x,a.y),n.rotate(a.rot),n.scale(1,Math.cos(a.rot*1.7+a.ph)*.8+.2),n.fillStyle=e,n.beginPath(),t?n.ellipse(0,0,a.r,a.r*.62,0,0,ca):(n.moveTo(-a.r,0),n.quadraticCurveTo(0,-a.r*.7,a.r,0),n.quadraticCurveTo(0,a.r*.7,-a.r,0)),n.fill(),t||(n.strokeStyle="rgba(0,0,0,0.18)",n.lineWidth=Math.max(.6,a.r*.06),n.beginPath(),n.moveTo(-a.r,0),n.lineTo(a.r,0),n.stroke()),n.restore()},vf=(i,a,e,t)=>{i.beginPath(),i.moveTo(a,e+t*.3),i.bezierCurveTo(a,e,a-t*.5,e,a-t*.5,e+t*.3),i.bezierCurveTo(a-t*.5,e+t*.6,a,e+t*.8,a,e+t),i.bezierCurveTo(a,e+t*.8,a+t*.5,e+t*.6,a+t*.5,e+t*.3),i.bezierCurveTo(a+t*.5,e,a,e,a,e+t*.3),i.fill()},ni={fireflies:{counts:[18,30,48],init:(i,a)=>ii(i,a,()=>({r:(1.6+i.rnd()*1.8)*i.u*1.4,hue:70+i.rnd()*25,vr:.3+i.rnd()*.5})),draw:(i,a)=>{let{ctx:e}=i;for(let t of a){t.x+=Math.cos(i.t/3e3+t.ph)*.35*i.u*i.dt*i.k,t.y+=Math.sin(i.t/2300+t.ph*1.3)*.25*i.u*i.dt*i.k,Gn(t,i);let n=Math.max(0,Math.sin(i.t/1e3*t.vr+t.ph))**2;if(n<.02)continue;let r=e.createRadialGradient(t.x,t.y,0,t.x,t.y,t.r*7);r.addColorStop(0,st(t.hue,100,70,.9*n)),r.addColorStop(.25,st(t.hue,100,60,.35*n)),r.addColorStop(1,st(t.hue,100,50,0)),e.fillStyle=r,e.beginPath(),e.arc(t.x,t.y,t.r*7,0,ca),e.fill()}}},leaves:{counts:[14,24,38],init:(i,a)=>ii(i,a,()=>({r:(7+i.rnd()*9)*i.u*1.3,vy:(.5+i.rnd()*.7)*i.u,vx:(.2+i.rnd()*.4)*i.u,vr:(i.rnd()-.5)*.04,hue:Wc[Math.floor(i.rnd()*Wc.length)]})),draw:(i,a)=>{for(let e of a)e.x+=(e.vx+Math.sin(i.t/1400+e.ph)*.9*i.u)*i.dt*i.k,e.y+=e.vy*i.dt*i.k,e.rot+=e.vr*i.dt*i.k,Gn(e,i),Uc(i,e,st(e.hue,70,45,.85),!1)}},blossoms:{counts:[24,40,60],init:(i,a)=>ii(i,a,()=>({r:(3.5+i.rnd()*4)*i.u*1.3,vy:(.35+i.rnd()*.5)*i.u,vx:(.35+i.rnd()*.5)*i.u,vr:(i.rnd()-.5)*.06,hue:330+i.rnd()*25,a:.6+i.rnd()*.35})),draw:(i,a)=>{for(let e of a)e.x+=(e.vx+Math.sin(i.t/1100+e.ph)*.6*i.u)*i.dt*i.k,e.y+=e.vy*i.dt*i.k,e.rot+=e.vr*i.dt*i.k,Gn(e,i),Uc(i,e,st(e.hue,80,86,e.a),!0)}},confetti:{counts:[70,120,180],init:(i,a)=>ii(i,a,()=>({y:-i.rnd()*i.h,r:(5+i.rnd()*5)*i.u*1.3,vy:(1.2+i.rnd()*1.8)*i.u,vr:(i.rnd()-.5)*.25,hue:i.rnd()*360})),draw:(i,a)=>{let{ctx:e}=i;for(let t of a)t.x+=Math.sin(i.t/500+t.ph)*.8*i.u*i.dt,t.y+=t.vy*i.dt*i.k,t.rot+=t.vr*i.dt*i.k,t.y>i.h+20&&(t.y=-20,t.x=i.rnd()*i.w),e.save(),e.translate(t.x,t.y),e.rotate(t.rot),e.scale(1,Math.cos(t.rot*2.3)),e.fillStyle=st(t.hue,85,60),e.fillRect(-t.r/2,-t.r/4,t.r,t.r/2),e.restore()}},fireworks:{counts:[3,5,7],trails:.12,init:(i,a)=>({max:a,rockets:[],sparks:[],next:0}),draw:(i,a)=>{let{ctx:e}=i;i.t>a.next&&a.rockets.length<a.max&&(a.rockets.push({x:i.w*(.15+i.rnd()*.7),y:i.h,vx:(i.rnd()-.5)*1.5*i.u,vy:-(9+i.rnd()*4)*i.u,life:1,hue:i.rnd()*360}),a.next=i.t+250+i.rnd()*700);for(let t of a.rockets)if(t.x+=t.vx*i.dt,t.y+=t.vy*i.dt,t.vy+=.16*i.u*i.dt,e.fillStyle=st(t.hue,60,85),e.fillRect(t.x,t.y,2.5*i.u,6*i.u),t.vy>-1.2*i.u){t.life=0;let n=60+Math.floor(i.rnd()*40);for(let r=0;r<n;r++){let s=r/n*ca,o=(2+i.rnd()*3.5)*i.u;a.sparks.push({x:t.x,y:t.y,vx:Math.cos(s)*o,vy:Math.sin(s)*o,life:1,hue:t.hue+(i.rnd()-.5)*30})}}a.rockets=a.rockets.filter(t=>t.life>0);for(let t of a.sparks)t.x+=t.vx*i.dt,t.y+=t.vy*i.dt,t.vx*=.985,t.vy=t.vy*.985+.05*i.u*i.dt,t.life-=.008*i.dt,e.fillStyle=st(t.hue,90,65,Math.max(0,t.life)),e.beginPath(),e.arc(t.x,t.y,2*i.u,0,ca),e.fill();a.sparks=a.sparks.filter(t=>t.life>0)}},hearts:{counts:[16,26,40],init:(i,a)=>ii(i,a,()=>({r:(10+i.rnd()*18)*i.u*1.2,vy:-(.5+i.rnd()*.8)*i.u,a:.35+i.rnd()*.45,hue:340+i.rnd()*30})),draw:(i,a)=>{let{ctx:e}=i;for(let t of a)t.x+=Math.sin(i.t/900+t.ph)*.5*i.u*i.dt,t.y+=t.vy*i.dt*i.k,Gn(t,i,t.r*2),e.fillStyle=st(t.hue,85,62,t.a),vf(e,t.x,t.y,t.r)}}};var ri=i=>()=>{i=i+1831565813|0;let a=Math.imul(i^i>>>15,1|i);return a=a+Math.imul(a^a>>>7,61|a)^a,((a^a>>>14)>>>0)/4294967296},jc=(i,a,e)=>`url("data:image/svg+xml,${encodeURIComponent(`<svg xmlns='http://www.w3.org/2000/svg' width='640' height='400'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='${a} ${e}' numOctaves='3' seed='${i}' stitchTiles='stitch'/><feColorMatrix values='0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  2.2 0 0 0 -0.85'/></filter><rect width='100%' height='100%' filter='url(#n)'/></svg>`)}")`,xf=jc(7,.0035,.009),yf=jc(23,.005,.012),wf=new Set(["particles","snow","stars","glitter"]),hs={has:i=>wf.has(i)||i in ni},fs=()=>matchMedia("(prefers-reduced-motion: reduce)").matches,si=class extends $e{constructor(){super(...arguments);this.type="none";this.strength=1;this.speed="slow";this.calm=!1;this.small=!1;this.raf=0;this.particles=[];this.color="255,255,255";this.colorAt=0;this.last=0;this.nextShoot=0;this.onVisibility=()=>{cancelAnimationFrame(this.raf),!document.hidden&&hs.has(this.type)&&!fs()&&(this.raf=requestAnimationFrame(this.frame))};this.frame=e=>{if(this.raf=requestAnimationFrame(this.frame),e-this.last<33)return;let t=this.last?Math.min(3,(e-this.last)/33):1;this.last=e;let n=(this.speed==="normal"?1.8:1)*(this.calm?.6:1),r=this.canvas;if(!r)return;if(ni[this.type]){this.draw(e,t*n);return}let s=this.type==="snow"?.35:this.type==="stars"?0:this.type==="glitter"?.12:.05;for(let o of this.particles)o.x+=(o.vx+Math.sin(e/4e3+o.ph)*s)*t*n,o.y+=o.vy*t*n,o.y<-10&&(o.y=r.height+10),o.y>r.height+10&&(o.y=-10),o.x<-10&&(o.x=r.width+10),o.x>r.width+10&&(o.x=-10);this.draw(e)};this.fxRnd=ri(29)}connectedCallback(){super.connectedCallback(),document.addEventListener("visibilitychange",this.onVisibility)}disconnectedCallback(){super.disconnectedCallback(),document.removeEventListener("visibilitychange",this.onVisibility),cancelAnimationFrame(this.raf),this.resize?.disconnect()}updated(e){if(!hs.has(this.type)){cancelAnimationFrame(this.raf);return}(e.has("type")||e.has("strength")||e.has("small"))&&this.setupParticles(),e.has("tint")&&(this.colorAt=0)}get canvas(){return this.renderRoot.querySelector("canvas")}setupParticles(){let e=this.canvas;if(!e)return;this.resize?.disconnect(),this.resize=new ResizeObserver(()=>this.sizeCanvas()),this.resize.observe(this),this.sizeCanvas();let t=ri(11),n=e.width,r=e.height,s=n/1280,o=ni[this.type];if(o){let c=o.counts[this.strength-1];this.fxState=o.init(this.fxContext(e,0,0),this.small?Math.max(1,Math.ceil(c/3)):c),cancelAnimationFrame(this.raf),fs()?this.draw(0):this.raf=requestAnimationFrame(this.frame);return}let l=(c,h)=>Array.from({length:this.small?Math.ceil(c/3):c},()=>({x:t()*n,y:t()*r,ph:t()*Math.PI*2,...h()}));this.type==="snow"?this.particles=l([60,100,150][this.strength-1],()=>{let c=t()*t();return{r:(1+c*4)*s*1.3,vx:(t()-.5)*.15*s,vy:(.35+c*1.1)*s,a:.35+c*.5,tw:.3+t()*.5}}):this.type==="stars"?(this.particles=l([110,170,240][this.strength-1],()=>({r:(.5+t()*t()*1.6)*s*1.3,vx:.004*s,vy:0,a:.25+t()*.6,tw:.3+t()*1.4})),this.nextShoot=0):this.type==="glitter"?this.particles=l([45,75,110][this.strength-1],()=>{let c=t()*Math.PI*2,h=(.15+t()*.35)*s;return{r:(1.2+t()*t()*3.2)*s*1.4,vx:Math.cos(c)*h,vy:Math.sin(c)*h,a:.5+t()*.5,tw:.8+t()*2.2}}):this.particles=l([30,48,72][this.strength-1],()=>({r:(.6+t()*t()*2.2)*s*1.4,vx:(t()-.5)*.12*s,vy:-(.08+t()*.22)*s,a:.12+t()*.38,tw:.2+t()*.6})),cancelAnimationFrame(this.raf),fs()?this.draw(0):this.raf=requestAnimationFrame(this.frame)}sizeCanvas(){let e=this.canvas;if(!e)return;let t=Math.min(1.5,window.devicePixelRatio||1),n=Math.round(this.offsetWidth*t),r=Math.round(this.offsetHeight*t);if(n&&r&&(e.width!==n||e.height!==r)){let s=e.width?n/e.width:1,o=e.height?r/e.height:1;e.width=n,e.height=r;for(let l of this.particles)l.x*=s,l.y*=o}}fxContext(e,t,n){return{ctx:e.getContext("2d"),w:e.width,h:e.height,u:e.width/1280,t,dt:n,k:1,strength:this.strength,rgb:this.color,rnd:this.fxRnd}}draw(e,t=0){let n=this.canvas,r=n?.getContext("2d");if(!n||!r)return;if(!e||e-this.colorAt>1e3){this.colorAt=e||1;let h=this.tint||(this.type==="glitter"?getComputedStyle(this).getPropertyValue("--af-accent").trim():getComputedStyle(this).getPropertyValue("--af-ink").trim()),f=h.match(/^#([0-9a-f]{6})$/i);if(f)this.color=[0,2,4].map(u=>parseInt(f[1].slice(u,u+2),16)).join(",");else if(h.startsWith("rgb"))this.color=h.replace(/rgba?\(|\)/g,"").split(",").slice(0,3).join(",");else if(h){r.fillStyle="#000",r.fillStyle=h;let u=String(r.fillStyle).match(/^#([0-9a-f]{6})$/i);u&&(this.color=[0,2,4].map(g=>parseInt(u[1].slice(g,g+2),16)).join(","))}}let s=ni[this.type];if(s){s.trails&&e?(r.globalCompositeOperation="destination-out",r.fillStyle=`rgba(0,0,0,${s.trails*Math.max(1,t)})`,r.fillRect(0,0,n.width,n.height),r.globalCompositeOperation="source-over"):r.clearRect(0,0,n.width,n.height),s.draw({...this.fxContext(n,e,t),k:1},this.fxState);return}r.clearRect(0,0,n.width,n.height);let o=[.8,1,1.2][this.strength-1],l=this.type==="snow"?.1:this.type==="stars"?.55:.4;if(this.type==="glitter"){this.drawGlitter(r,e,o);return}let c=this.type==="snow"&&!this.tint&&this.color.split(",").reduce((h,f)=>h+Number(f),0)<384;for(let h of this.particles){let f=h.a*o*(1-l+l*Math.sin(e/1e3*h.tw+h.ph));if(c){r.fillStyle=`rgba(104, 128, 160, ${Math.max(0,Math.min(1,f*.3))})`,r.beginPath(),r.arc(h.x,h.y+h.r*.25,h.r*1.35,0,Math.PI*2),r.fill(),r.fillStyle=`rgba(255, 255, 255, ${Math.max(0,Math.min(1,f+.3))})`,r.beginPath(),r.arc(h.x,h.y,h.r,0,Math.PI*2),r.fill();continue}r.fillStyle=`rgba(${this.color},${Math.max(0,Math.min(1,f))})`,r.beginPath(),r.arc(h.x,h.y,h.r,0,Math.PI*2),r.fill()}this.type==="stars"&&e&&this.drawShootingStar(r,n,e)}drawGlitter(e,t,n){for(let r of this.particles){let s=Math.max(0,Math.sin(t/1e3*r.tw+r.ph))**8,o=Math.min(1,r.a*n*(.35+.65*s));if(e.fillStyle=`rgba(${this.color},${o})`,e.beginPath(),e.arc(r.x,r.y,r.r*.6,0,Math.PI*2),e.fill(),s<.15)continue;let l=r.r*(2+4*s);e.strokeStyle=`rgba(${this.color},${o*s})`,e.lineWidth=Math.max(.8,r.r*.35),e.beginPath(),e.moveTo(r.x-l,r.y),e.lineTo(r.x+l,r.y),e.moveTo(r.x,r.y-l),e.lineTo(r.x,r.y+l),e.stroke();let c=e.createRadialGradient(r.x,r.y,0,r.x,r.y,l);c.addColorStop(0,`rgba(${this.color},${.35*s})`),c.addColorStop(1,`rgba(${this.color},0)`),e.fillStyle=c,e.beginPath(),e.arc(r.x,r.y,l,0,Math.PI*2),e.fill()}}drawShootingStar(e,t,n){if(this.nextShoot||(this.nextShoot=n+8e3+Math.random()*2e4),!this.shoot&&n>this.nextShoot){let h=t.width*(.12+Math.random()*.1);this.shoot={t:n,x:t.width*(.2+Math.random()*.6),y:t.height*Math.random()*.35,dx:h,dy:h*.35}}let r=this.shoot;if(!r)return;let s=(n-r.t)/1100;if(s>=1){this.shoot=void 0,this.nextShoot=n+25e3+Math.random()*35e3;return}let o=r.x+r.dx*s,l=r.y+r.dy*s,c=e.createLinearGradient(o-r.dx*.5,l-r.dy*.5,o,l);c.addColorStop(0,`rgba(${this.color},0)`),c.addColorStop(1,`rgba(${this.color},${.8*Math.sin(Math.PI*s)})`),e.strokeStyle=c,e.lineWidth=Math.max(1,t.width/1280)*1.4,e.beginPath(),e.moveTo(o-r.dx*.5,l-r.dy*.5),e.lineTo(o,l),e.stroke()}renderBokeh(){let e=ri(5),t=this.small?6:[8,12,16][this.strength-1],n=[.45,.6,.75][this.strength-1];return d`<div class="layer bokeh">
      ${Array.from({length:t},(r,s)=>{let o=60+e()*180,l=s%3===0?"var(--af-ink)":"var(--af-accent)",c=[`left:${e()*100-8}%`,`top:${e()*100-8}%`,`width:${o}px`,`--c:color-mix(in srgb, ${l} ${s%3===0?14:26}%, transparent)`,`--d:${22+e()*26}s`,`--delay:${-e()*40}s`,`--o:${n*(.5+e()*.5)}`,`--dx:${(e()-.5)*80}px`,`--dy:${(e()-.5)*60}px`].join(";");return d`<i style=${c}></i>`})}
    </div>`}renderLava(e){let t=ri(23);return d`<div class="layer lava" style=${e}>
      ${["var(--af-accent)","var(--af-alert)","var(--af-cold)","var(--af-accent)","var(--af-good)"].map((r,s)=>{let o=18+t()*22;return d`<i
          style="left:${t()*85}%;width:${o}%;aspect-ratio:1;--c:color-mix(in srgb, ${r} 45%, transparent);--d:${30+t()*30}s;--delay:${-t()*40}s;--s:${.7+t()*.6};opacity:${.5+s*.05}"
        ></i>`})}
    </div>`}renderWaves(e){let t=(n,r,s)=>d`<svg class=${n} viewBox="0 0 1200 100" preserveAspectRatio="none">
        <path d="M0 ${50-s} Q150 ${50+s} 300 ${50-s} T600 ${50-s} T900 ${50-s} T1200 ${50-s} V100 H0 Z" fill=${r} />
      </svg>`;return d`<div class="layer waves" style=${e}>
      ${t("w1","color-mix(in srgb, var(--af-cold) 18%, transparent)",14)} ${t("w2","color-mix(in srgb, var(--af-accent) 14%, transparent)",10)}
      ${t("w3","color-mix(in srgb, var(--af-cold) 22%, transparent)",8)}
    </div>`}renderFire(e){let t=ri(37),n=this.small?6:[12,20,32][this.strength-1];return d`<div class="layer fire" style=${e}>
      <div class="glow"></div>
      <div class="glow g2"></div>
      ${Array.from({length:n},()=>d`<i class="ember" style="left:${20+t()*60}%;--d:${4+t()*5}s;--delay:${-t()*9}s;--dx:${(t()-.5)*120}px"></i>`)}
    </div>`}render(){let e=(this.speed==="normal"?.55:1)*(this.calm?1.6:1),t=[.6,.85,1][this.strength-1],n=`--k:${e};opacity:${t}`;switch(this.type){case"lava":return this.renderLava(n);case"waves":return this.renderWaves(n);case"fire":return this.renderFire(n);case"hue":return d`<div class="layer hue" style=${n}></div>`;case"aurora":return d`<div class="layer aurora" style=${n}><i class="a1"></i><i class="a2"></i><i class="a3"></i></div>`;case"flow":return d`<div class="layer flow" style=${n}><i class="b1"></i><i class="b2"></i><i class="b3"></i><i class="b4"></i></div>`;case"bokeh":return d`<div class="layer" style="--k:${e}">${this.renderBokeh()}</div>`;case"mist":return d`<div class="layer mist" style="${n};--m1:${xf};--m2:${yf}"><div class="layer m1"></div><div class="layer m2"></div></div>`;default:return hs.has(this.type)?d`<canvas></canvas>`:m}}};si.properties={type:{},strength:{type:Number},speed:{},calm:{type:Boolean},tint:{},small:{type:Boolean}},si.styles=P`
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
      .lava i,
      .waves svg,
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
  `;F("af-ambient",si);var Zn=class{constructor(a,e){this.host=a;this.env=e;this.now=[];this.seen=new Set;this.memory=new Map;this.bandKey="";this.bandOptions={};this.lane=new ra({find:()=>{let a=this.host.shadowRoot?.querySelector(".hticker.run"),e=a?.querySelector(".lane");return a&&e?{band:a,lane:e}:void 0},next:()=>this.now.length?this.item(qo(this.now,this.seen)):void 0,speed:()=>Number(this.env().config?.design.home_ticker_speed)||45,reset:()=>this.seen.clear()});a.addController(this)}hostDisconnected(){this.lane.stop()}afterUpdate(a){this.host.getAttribute("ticker")!==a&&this.host.setAttribute("ticker",a);let e=this.host.shadowRoot?.querySelectorAll(".newsband, .hticker").length??0;this.host.style.setProperty("--af-dock",`${e*38+(e&&a==="float"?14:0)}px`),this.measure()}item(a){let e=this.env();return d`${Cn(a,!!a.detail&&e.detailOn,t=>e.openDetail(t,a.detail))}<i>•</i>`}render(){let a=this.renderHome(),e=this.renderNews();return a===m&&e===m?m:d`<div class="dock">${a}${e}</div>`}renderHome(){if(this.mixed)return m;let a=this.homeLines();if(this.now=a,!a.length)return m;let e=this.env(),t=a.map(o=>this.item(o)),r=e.ctx?.ticker!==!1&&!matchMedia("(prefers-reduced-motion: reduce)").matches&&(this.runs??a.length>2),s=e.config?.design.news_band?.enabled&&e.ctx?.ticker!==!1&&e.tickers.news;return d`<div class="hticker ${r?"run":""} ${s?"up":""}"><div class="tick"><div class="track measure" aria-hidden="true">${t}</div><div class="track lane">${r?m:t}</div></div></div>`}homeLines(){let a=this.env();return a.night||!a.homeOn||!a.tickers.home?[]:Fo(a.hass,a.config?.design.home_ticker,Date.now(),a.displayId,this.memory)}measure(){let a=this.host.shadowRoot?.querySelector(".hticker"),e=a?.querySelector(".measure");if(!a||!e||!a.clientWidth)return;let t=e.scrollWidth>a.clientWidth-24;if(t!==this.runs){this.runs=t,this.host.requestUpdate();return}a.classList.contains("run")&&this.lane.start()}get mixed(){let a=this.env(),e=a.config?.design.news_band;return!!e?.enabled&&!!e.mix&&!a.night&&a.ctx?.ticker!==!1&&a.tickers.news}renderNews(){let a=this.env(),e=a.config?.design.news_band;if(!e?.enabled||a.night||a.ctx?.ticker===!1||!a.tickers.news)return m;let t=JSON.stringify(e);return t!==this.bandKey&&(this.bandKey=t,this.bandOptions={...e,variant:"ticker"}),d`<af-news class="newsband" .hass=${a.hass} .ctx=${a.ctx} .options=${this.bandOptions} .lead=${e.mix?this.homeLines():[]} @af-ticker=${n=>a.openDetail(n,n.detail)}></af-news>`}},Vc=P`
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
`;var Kc=["pointerdown","touchstart","wheel","keydown"],Yn,ms=()=>location.pathname+location.search,Gc=i=>{history.pushState(null,"",i),window.dispatchEvent(new CustomEvent("location-changed",{detail:{replace:!1}}))};function Zc(i,a){Yn?.stop();let e=ms(),t=a,n=document.createElement("button");n.type="button",n.setAttribute("style",["position:fixed","left:50%","bottom:calc(16px + env(safe-area-inset-bottom, 0px))","transform:translateX(-50%)","z-index:2147483647","border:0","border-radius:999px","padding:10px 18px","font:500 15px/1.2 system-ui,-apple-system,sans-serif","color:#fff","background:rgba(20,20,20,.78)","-webkit-backdrop-filter:blur(12px)","backdrop-filter:blur(12px)","box-shadow:0 6px 24px rgba(0,0,0,.25)","cursor:pointer"].join(";"));let r=()=>{n.textContent=`\u2190 ${p("Zur\xFCck zu Ambiframe")} \xB7 ${t} s`},s=()=>{t=a,r()},o=()=>{clearInterval(h);for(let f of Kc)window.removeEventListener(f,s,!0);window.removeEventListener("location-changed",c),window.removeEventListener("popstate",c),n.remove(),Yn?.stop===o&&(Yn=void 0)},l=()=>{o(),ms()!==e&&Gc(e)},c=()=>{ms()===e&&o()},h=window.setInterval(()=>{t-=1,t<=0?l():r()},1e3);n.addEventListener("click",f=>{f.stopPropagation(),l()});for(let f of Kc)window.addEventListener(f,s,{capture:!0,passive:!0});window.addEventListener("location-changed",c),window.addEventListener("popstate",c),Yn={stop:o},r(),document.body.appendChild(n),Gc(i)}var kf=new Set(["on","home","detected","occupied","unknown","unavailable"]),us=(i,a=[])=>a.some(e=>{let t=i?.states[e]?.state;if(t===void 0)return!1;let n=Number(t);return kf.has(t)||t!==""&&Number.isFinite(n)&&n>0}),Xc=(i,a={})=>{let e=(a.min??20)/100,t=Math.max(e,(a.max??100)/100),n=Math.max(.1,a.dark_lux??5),r=Math.max(n*1.01,a.bright_lux??300),s=(Math.log(Math.max(i,.1))-Math.log(n))/(Math.log(r)-Math.log(n));return Math.round((e+(t-e)*Math.min(1,Math.max(0,s)))*100)/100},$f=55,Qc=(i,a,e,t)=>{let n=e.target??"all";if(n==="all"||!i||!a)return 0;let r=e.id.startsWith("notify-"),s=i.displays.filter(c=>(!e.displays?.length||e.displays.includes(c.id))&&(r||c.events==="all"||c.events.includes(e.id))),o=s.findIndex(c=>c.id===a);if(o<0)return 0;if(n==="wave")return Math.min(o*(e.wave_delay??6),$f);let l=c=>!!c.presence?.entities?.length&&us(t,c.presence.entities);return l(s[o])?0:s.some(l)?null:0},Yc=new Set(["unavailable","unknown"]),Xn=class{constructor(){this.good=new Map}remember(a,e){if(a)for(let[t,n]of Object.entries(a.states))e?.states[t]!==n&&(Yc.has(n.state)||this.good.set(t,n))}patch(a){if(!a)return a;let e;for(let[t,n]of Object.entries(a.states)){let r=Yc.has(n.state)?this.good.get(t):void 0;r&&((e??={...a.states})[t]=r)}return e?{...a,states:e}:a}};var Jc=i=>{if(i.moment)return i.moment.trigger?p("Moment \u201E{title}\u201C \u2013 ausgel\xF6st von {trigger}",{title:i.moment.title,trigger:i.moment.trigger}):p("Moment \u201E{title}\u201C",{title:i.moment.title});let a=i.why;switch(a.kind){case"list":return p("Ist in der Wiedergabeliste dran ({pos})",{pos:a.detail??""});case"browse":return p("Von Hand gebl\xE4ttert");case"chain":return p("Folgt immer direkt auf \u201E{page}\u201C",{page:a.detail??""});case"boost":return p("Gerade wichtig \u2013 die Seite kommt nach jeder anderen wieder");case"slot":return p("Feste Uhrzeit {time}",{time:a.detail??""});case"jump":return p("Ausgew\xE4hlt \u2013 im Schnellmen\xFC, im Studio oder aus Home Assistant");case"moment":return p("Moment \u201E{title}\u201C",{title:a.detail??""});case"wake":return p("Aufwach-Seite: Jemand ist gerade gekommen");case"night":return i.night?p("Nachtmodus \u2013 {entity} ist an",{entity:i.night}):p("Nachtmodus");case"fixed":return p("Fest eingestellt in Home Assistant (Auswahl \u201ESeite\u201C des Displays)");case"rest":return p("Ruhe-Seite: Seit {n} min ist niemand da",{n:i.restingMin??0});default:return p("Gerade gestartet")}};function ed(i){let a=[i.page?p("\u201E{page}\u201C: {reason}",{page:i.page,reason:Jc(i)}):Jc(i)];if(i.paused?a.push(p("Angehalten \u2013 bl\xE4ttert nicht von selbst weiter")):i.nextAt>i.now&&!i.moment&&a.push(p("N\xE4chster Wechsel um {time}",{time:W(new Date(i.nextAt))})),i.guest&&a.push(p("G\xE4ste-Modus: private Seiten werden \xFCbersprungen")),i.kids&&a.push(p("Kinder-Modus: nur Seiten \u201EF\xFCr Kinder\u201C")),i.offlineSince&&a.push(p("Keine Verbindung zu Home Assistant seit {time} \u2013 zeigt die letzten Werte",{time:W(new Date(i.offlineSince))})),i.shade>.01){let e=Math.round(i.shade*100);i.restingMin!==void 0?a.push(p("Um {pct} % abgedunkelt: Seit {n} min ist niemand da",{pct:e,n:i.restingMin})):i.lux!==void 0?a.push(p("Um {pct} % abgedunkelt: Raumlicht {lux} lx",{pct:e,lux:Math.round(i.lux)})):a.push(p("Um {pct} % abgedunkelt",{pct:e}))}for(let e of i.skipped.slice(0,8))a.push(p("\u201E{page}\u201C wird \xFCbersprungen: {reason}",e));return i.skipped.length>8&&a.push(p("\u2026 und {n} weitere \xFCbersprungen",{n:i.skipped.length-8})),a}var td={type:"fade",duration:2.4},Mf,Sf=()=>Mf??=typeof CSS<"u"&&!!(CSS.supports?.("backdrop-filter","blur(1px)")||CSS.supports?.("-webkit-backdrop-filter","blur(1px)"))&&!globalThis.matchMedia?.("(prefers-reduced-transparency: reduce)").matches,Tf=["--af-card-filter","--af-card-border","--af-card-rule","--af-card-shadow","--af-card-tint"],zf={solid:{"--af-card":"color-mix(in srgb, var(--af-ink) 7%, var(--af-bg))","--af-card-filter":"none","--af-card-border":"1px solid var(--af-line)","--af-card-rule":"1px solid var(--af-line)"},glass:{"--af-card":"color-mix(in srgb, var(--af-bg) 40%, transparent)","--af-card-filter":"blur(22px) saturate(1.4)","--af-card-border":"1px solid color-mix(in srgb, var(--af-ink) 14%, transparent)","--af-card-rule":"1px solid color-mix(in srgb, var(--af-ink) 22%, transparent)","--af-card-shadow":"0 14px 40px rgba(0, 0, 0, 0.18)"},outline:{"--af-card":"transparent","--af-card-filter":"none","--af-card-border":"1.5px solid color-mix(in srgb, var(--af-ink) 24%, transparent)","--af-card-rule":"1.5px solid color-mix(in srgb, var(--af-ink) 24%, transparent)","--af-card-shadow":"none","--af-card-tint":"transparent"},none:{"--af-card":"transparent","--af-card-filter":"none","--af-card-border":"none","--af-card-rule":"none","--af-card-shadow":"none","--af-card-tint":"transparent"}},It=i=>[...new Set([i.entity,...i.entities??[]].filter(a=>!!a))],ot=i=>{let a=i?.state==="playing"?i.attributes.media_title:void 0;return a?`${a}|${i.attributes.media_artist??""}`:""},_f=i=>({entity_id:i,state:"playing",attributes:{friendly_name:"K\xFCche",media_title:"Harvest Moon",media_artist:"Neil Young",media_album_name:"Harvest Moon",media_duration:303,media_position:74,media_position_updated_at:new Date().toISOString()},last_changed:new Date().toISOString(),last_updated:new Date().toISOString()}),ad=i=>`${Math.floor(i/60)}:${String(Math.floor(i%60)).padStart(2,"0")}`,gs={id:"__nacht",name:"Nacht",duration:60,background:{type:"none"},palette:"night",widgets:[{id:"uhr",type:"clock",x:3,y:3,w:6,h:2,options:{align:"center",valign:"end"}},{id:"datum",type:"date",x:3,y:5,w:6,h:1,options:{align:"center"}}]},da=i=>{try{return localStorage.getItem(i)}catch{return null}},lt=(i,a)=>{try{localStorage.setItem(i,a)}catch{}},Ef=30,bs=["sun","mon","tue","wed","thu","fri","sat"],pe=i=>le(i?pt[i]??i:void 0),ws=()=>window.fully,vs=()=>{try{ws()?.turnScreenOn?.()}catch{}},Cf=()=>{if(document.getElementById("af-fade"))return;let i=document.createElement("style");i.id="af-fade",i.textContent="::view-transition-old(root),::view-transition-new(root){animation-duration:1.6s;animation-timing-function:ease}",document.head.append(i)},id=["fade","blur","slide","zoom","flip","curtain","circle","rise"],Af=(i,a,e)=>{let t=i.background??{type:"none"},n=a.background??{type:"none"};if(i.id===a.id||t.type!==n.type||t.color!==n.color||t.type==="camera"||i.palette!==a.palette)return;let r=ps(i.widgets??[],e),s=ps(a.widgets??[],e),o=(f,u)=>u[f.id]?JSON.stringify([f.type,f.options??{},f.look??{},u[f.id]]):"",l=new Map((i.widgets??[]).map(f=>[o(f,r),f.id]).filter(([f])=>f)),c=new Set,h=new Set;for(let f of a.widgets??[]){let u=l.get(o(f,s));u&&(c.add(u),h.add(f.id),l.delete(o(f,s)))}return h.size?{prev:c,next:h}:void 0},Df=(i,a)=>i.also?i.also.id===a.id?{ev:i.ev,also:i.also}:{ev:i.also,also:a}:{ev:i.ev,also:a},Lf=()=>{let i=navigator.deviceMemory;return i!==void 0?i<=2:(navigator.hardwareConcurrency||8)<=4},Nf=".effect, .ov:not(.control), .camfull, .pip, .mcard, .mmini, .chips > .chip:not(.clear), .toast",xs=i=>[`pos-${i.mini_position??"bottom-right"}`,i.mini_size?`size-${i.mini_size}`:"",i.mini_background==="none"?"bare":"",i.mini_layout&&i.mini_layout!=="card"?`lay-${i.mini_layout}`:""].join(" "),nd=["pip","mcard","notice","alarm","chip"],Pf=90,ys=45e3,Hf=800,pa=class pa extends $e{constructor(){super(...arguments);this.streamMode=!1;this.shift=[0,0];this.shiftStep=0;this.effFor="";this.preview=!1;this.still=!1;this.eink=!1;this.fixedPage=null;this.speed=1;this.theme="ruhig";this.mode="dark";this.orient="landscape";this.grid=Kn.landscape;this.evening=!1;this.dimming=!1;this.lastPresent=Date.now();this.resting=!1;this.level=1;this.offlineSince=0;this.offlineShown=!1;this.holdUntil=0;this.stale=new Xn;this.paused=!1;this.ringFor="";this.layers=[];this.chips=[];this.chipsOpen=!1;this.history=[];this.historyLoaded="";this.historyOpen=!1;this.historyFilter="all";this.miniKey="";this.miniSince=0;this.miniShown=!1;this.controlOpen=!1;this.menu=!1;this.menuPages=!1;this.menuWhy=!1;this.guest=!1;this.kids=!1;this.swallowTap=!1;this.muteUntil=Number(da("ambiframe-mute-until")??0);this.controlLeft=0;this.scale=1;this.night=!1;this.started=!1;this.idx=-1;this.seq=0;this.layerSeq=0;this.nextAt=0;this.why={kind:"start"};this.coverGen=0;this.boosted=!1;this.passes=new Map;this.slotsDone=new Set;this.slotQueue=[];this.shown=new Map;this.lastMediaKey="";this.lastMediaAt=0;this.mediaShown=new Map;this.lastFired=new Map;this.forecasts=new Ui;this.photos=new ji(()=>this.hass,()=>this.config?.photos);this.screenOff=!1;this.onConnDown=()=>{this.offlineSince||(this.offlineSince=Date.now()),this.checkOffline()};this.onConnUp=()=>{this.offlineSince&&(this.holdUntil=Date.now()+(this.display?.offline?.keep??10)*6e4),this.offlineSince=0,this.checkOffline()};this.onVideoEnd=e=>{let t=e.composedPath().find(n=>n.tagName==="AF-PAGE");this.paused||this.takeover||this.fixedPage||t?.page?.id!==this.currentPageId||!this.waitsForVideo(t?.page)||(clearTimeout(this.rotationTimer),this.next())};this.camPoster=new Map;this.parked=[];this.dock=new Zn(this,()=>({hass:this.hass,config:this.config,ctx:this.ctx,displayId:this.display?.id,homeOn:this.display?.home_ticker!==!1,night:this.night,tickers:this.pageTickers,detailOn:this.detailOn,openDetail:(e,t)=>this.openTickerDetail(e,t)}));this.sharedHistory=!1;this.acked=new Map;this.clearAsk=!1;this.onAction=async e=>{let{action:t}=e.detail,n=this.hass,r=s=>s?n?.states[s]?.attributes.friendly_name??s:"";if(this.preview){this.showToast(`${p("Vorschau")}: ${t.action}${t.entity?` \xB7 ${r(t.entity)}`:t.page?` \xB7 ${t.page}`:""}`);return}if(!(t.confirm&&!await this.confirmFirst(typeof t.confirm=="string"?t.confirm:p("{name} \u2013 wirklich?",{name:r(t.entity)||p("Aktion")}))))try{switch(t.action){case"toggle":if(!t.entity||!n)return;await n.callService("homeassistant","toggle",{entity_id:t.entity}),this.showToast(`${r(t.entity)} umgeschaltet`);break;case"perform":{let[s,o]=(t.perform??"").split(".");if(!s||!o||!n)return;await n.callService(s,o,{...t.data??{},...t.entity?{entity_id:t.entity}:{}}),this.showToast(t.title??(r(t.entity)||p("Erledigt")));break}case"more_info":t.entity&&this.dispatchEvent(new CustomEvent("hass-more-info",{detail:{entityId:t.entity},bubbles:!0,composed:!0}));break;case"page":t.page&&this.showPage(t.page);break;case"popup":clearTimeout(this.popupTimer),this.popup={action:t,seq:++this.seq},this.popupTimer=window.setTimeout(()=>this.closePopup(),(t.timeout??30)*1e3);break;case"pause":if(!n||!this.display)return;await n.callWS({type:"ambiframe/display/pause",display_id:this.display.id,paused:!this.paused}),this.showToast(this.paused?p("Weiter geht's"):p("Angehalten"));break;case"dashboard":this.openControl();break}}catch(s){this.showToast(p("Fehlgeschlagen: {error}",{error:String(s?.message??s)}),!0)}};this.touchControl=()=>{this.controlOpen&&(this.controlLeft=this.display?.control.idle??60,clearInterval(this.controlTimer),this.controlTimer=window.setInterval(()=>{this.controlLeft-=1,this.controlLeft<=0&&this.closeControl()},1e3))};this.touched=!1;this.onPress=e=>{clearTimeout(this.pressTimer),clearTimeout(this.touchedTimer),this.touched=!0,this.touchedTimer=window.setTimeout(()=>(this.touched=!1,this.requestUpdate()),8e3),this.requestUpdate();let t=e.composedPath().find(r=>r.classList&&!r.classList.contains("ask")&&nd.some(s=>r.classList.contains(s)));if(t&&!this.preview){let r=nd.find(s=>t.classList.contains(s));this.swipe={el:r==="notice"?t.querySelector(".box")??t:t,kind:r,x:e.clientX,y:e.clientY,dx:0}}!this.touchable||this.menu||this.alarm||this.controlOpen||this.popup||this.tickerDetail||this.ask||e.composedPath().some(r=>r.classList&&["act","nav","mmini","mcard","pip","camfull","chip","ov"].some(s=>r.classList.contains(s)))||(this.pressAt={x:e.clientX,y:e.clientY},this.pressTimer=window.setTimeout(()=>{this.swallowTap=!0,this.openMenu()},700))};this.onPressMove=e=>{this.pressAt&&Math.hypot(e.clientX-this.pressAt.x,e.clientY-this.pressAt.y)>12&&clearTimeout(this.pressTimer);let t=this.swipe;if(!t)return;let n=e.clientX-t.x;!t.dx&&Math.abs(e.clientY-t.y)>Math.abs(n)||(t.dx=n,t.el.style.transition="none",t.el.style.transform=`translateX(${n}px)`,t.el.style.opacity=String(Math.max(.2,1-Math.abs(n)/320)))};this.onPressEnd=()=>{clearTimeout(this.pressTimer),this.pressAt=void 0;let e=this.swipe;if(this.swipe=void 0,!e||Math.abs(e.dx)<8)return;this.swallowTap=!0;let t=()=>{Object.assign(e.el.style,{transition:"",transform:"",opacity:""})};if(Math.abs(e.dx)<Pf)return t();e.kind==="pip"?this.closePip():e.kind==="mcard"?this.closeMedia():e.kind==="notice"?this.closeNotice():e.kind==="alarm"?this.closeAlarm():e.kind==="chip"&&this.removeChip(e.el.dataset.id??""),t()}}get config(){return this.effConfig}set config(e){if(e===this.rawConfig)return;let t=this.effConfig;this.rawConfig=e,this.effConfig=zr(e,this.displayId),this.effFor=`${this.displayId}`,this.requestUpdate("config",t)}get display(){return this.config?.displays.find(e=>e.id===this.displayId)??this.config?.displays[0]}pageById(e){return this.config?.pages.find(t=>t.id===e)??(e===gs.id?gs:void 0)}connectedCallback(){super.connectedCallback(),Dc(),/Home ?Assistant\//.test(navigator.userAgent)&&this.setAttribute("app",""),this.resize=new ResizeObserver(()=>this.measure()),this.resize.observe(this),this.mediaPoll=window.setInterval(()=>this.mediaTick(),15e3),this.slotTicker=window.setInterval(()=>(this.checkSlots(),this.checkLater()),1e4),this.presenceTicker=window.setInterval(()=>{this.updatePresence(),this.updateScreenOff(),this.checkOffline()},1e4),this.miniTicker=window.setInterval(()=>{(this.nowPlaying()||this.miniShown||this.config?.design.home_ticker?.length)&&this.requestUpdate(),this.pruneChips()},5e3),this.started&&this.restart()}disconnectedCallback(){super.disconnectedCallback(),this.resize?.disconnect(),this.historyUnsub?.then(e=>e()).catch(()=>{}),this.historyUnsub=void 0;for(let e of[this.menuTimer,this.pressTimer,this.rotationTimer,this.alarmTimer,this.pipTimer,this.noticeTimer,this.takeoverTimer,this.mediaTimer,this.mediaQueue,this.popupTimer,this.tickerDetailTimer,this.toastTimer,this.clearTimer,this.touchedTimer,this.nearTimer])clearTimeout(e);for(let e of[this.shiftTimer,this.controlTimer,this.mediaTicker,this.mediaPoll,this.miniTicker,this.ringTimer,this.slotTicker,this.presenceTicker])clearInterval(e);this.unwatchConnection()}measure(){let e=this.offsetWidth,t=this.offsetHeight;if(!e||!t)return;let n=e/t,r=this.forceOrientation??this.display?.orientation,s=r==="portrait"||r==="landscape"?r:n<1?"portrait":"landscape",o=Bc(s,n),l=$o(o,ko(this.theme)),c=Math.min(e/l.w,t/l.h);s!==this.orient&&(this.orient=s),(l.w!==this.grid.w||l.h!==this.grid.h||l.padX!==this.grid.padX)&&(this.grid=l),c>0&&Math.abs(c-this.scale)>5e-4&&(this.scale=c)}update(e){let t=this.shadowRoot,n=t&&this.started&&!this.preview?[...t.querySelectorAll(Nf)].filter(r=>!r.classList.contains("leaving")).map(r=>[r,r.parentElement]):[];super.update(e);for(let[r,s]of n){if(r.isConnected||!s?.isConnected)continue;r.querySelectorAll("af-camera-view").forEach(l=>l.remove()),r.classList.add("leaving"),s.prepend(r);let o=parseFloat(r.style.getPropertyValue("--m-out"));window.setTimeout(()=>r.remove(),o?o*1e3+100:r.classList.contains("effect")?1500:500)}}willUpdate(e){if(e.has("displayId")&&this.effFor!==`${this.displayId}`&&(e.has("config")||e.set("config",this.effConfig),this.effConfig=zr(this.rawConfig,this.displayId),this.effFor=`${this.displayId}`),Ls(Jn(this.config?.design.language,this.hass?.language)),(e.has("config")||e.has("forceOrientation")||e.has("displayId"))&&this.measure(),e.has("hass")){this.forecasts.setHass(this.hass);let c=e.get("hass");c&&this.hass&&this.started&&this.processChanges(c,this.hass),this.stale.remember(this.hass,c)}let t=this.display,n=this.config?.design,r=Mo(t?.theme??n?.theme);r.theme==="saisonal"&&(r.theme=br(new Date));let s=this.theme!==r.theme;if(this.theme=r.theme,s&&this.measure(),this.eink=!!Fe.find(c=>c.id===r.theme)?.still,e.has("config")||e.has("preview")||e.has("still")||e.has("displayId")||e.has("streamMode")||e.has("eink")){let c=n?.ambient,h={type:this.still||this.eink?"none":c?.type??Fe.find(g=>g.id===r.theme)?.ambient??"none",strength:c?.strength??1,speed:c?.speed??"slow",color:c?.color},f=!this.streamMode&&!this.eink&&(t?.ticker??t?.profile!=="tv"),u=Fe.find(g=>g.id===r.theme);this.ctx=this.config?{forecasts:this.forecasts,config:this.config,preview:this.preview,ambient:h,displayId:t?.id,ticker:f,tiles:!!u?.tiles,flap:!!u?.flap,still:this.still||this.eink,gap:this.config.design?.gap,theme:this.theme,discreet:this.guest||this.kids}:void 0,e.has("config")&&this.photos.reload()}this.applyMode(r.light),(e.has("hass")||e.has("config"))&&this.watchCover(),this.watchPhoto(),this.updateShift();let o=t?.night?.entity,l=!!o&&this.hass?.states[o]?.state==="on";if(!this.started&&this.hass&&this.config&&t)this.started=!0,this.night=l,this.restart();else if(this.started&&this.fixedPage&&e.has("config")&&!e.has("fixedPage")&&l===this.night){let c=this.pageById(this.fixedPage);c&&(this.layers=this.layers.map(h=>h.leaving?h:{...h,page:c}))}else this.started&&(l!==this.night||e.has("config")||e.has("fixedPage")||e.has("displayId"))&&(this.night=l,this.restart())}applyMode(e){let t=this.config?.design,n=this.hass?.states["sun.sun"]?.state==="below_horizon",r=this.display?.mode??t?.mode??(e?"light":"auto"),s=this.modeOverride??(r==="auto"?n?"dark":"light":r),o=(t?.evening??"sun")==="sun"&&n&&s==="dark";if(s===this.mode){this.modeTimer||(this.evening=o);return}if(!this.started||this.preview){clearTimeout(this.modeTimer),this.modeTimer=void 0,this.dimming=!1,this.mode=s,this.evening=o;return}if(this.modeTimer)return;let l=document;if(l.startViewTransition&&!this.eink&&!matchMedia("(prefers-reduced-motion: reduce)").matches){Cf(),this.modeTimer=-1,l.startViewTransition(async()=>{this.mode=s,this.evening=o,await this.updateComplete}),window.setTimeout(()=>this.modeTimer=void 0,2e3);return}this.dimming=!0,this.modeTimer=window.setTimeout(()=>{this.modeTimer=void 0,this.dimming=!1,this.requestUpdate(),this.mode=s,this.evening=o},1600)}updateScreenOff(){let e=this.display?.screen_off?.away??[],t=l=>!["home","unknown","unavailable",void 0].includes(this.hass?.states[l]?.state),n=e.length>0&&e.every(t),r=this.resting&&this.display?.presence?.idle==="off",s=!this.preview&&!this.streamMode&&(n||r)&&!this.alarm&&!this.pip&&!this.takeover;if(s===this.screenOff)return;this.screenOff=s,this.toggleAttribute("asleep",s);let o=window.fully;try{s?o?.turnScreenOff?.(!0):o?.turnScreenOn?.()}catch{}}updatePresence(e=Date.now()){let t=this.display?.presence;if(!t?.entities?.length||this.preview||this.streamMode){this.resting&&this.setResting(!1);return}if(us(this.hass,t.entities)){if(this.lastPresent=e,!this.resting)return;this.setResting(!1);let n=this.pageById(t.wake_page);n&&this.started&&!this.night&&!this.fixedPage&&!this.takeover&&this.openTakeover({id:"__wake",kind:"page",enabled:!0,title:"",where:"",page:n.id,duration:t.wake_seconds??30},!0)}else!this.resting&&e-this.lastPresent>(t.idle_after??10)*6e4&&this.setResting(!0)}setResting(e){this.resting=e,this.display?.presence?.idle==="page"&&this.started&&this.restart()}wakeUp(){this.lastPresent=Date.now(),this.resting&&this.setResting(!1)}updateBrightness(){let e=this.display?.brightness,t=e?.entity?parseFloat(this.hass?.states[e.entity]?.state??""):NaN,n=!this.preview&&Number.isFinite(t)?Xc(t,e):1;(Math.abs(n-this.level)>=.05||(n===1||n===(e?.min??20)/100)&&n!==this.level)&&(this.level=n);let r=window.fully;if(r?.setScreenBrightness)try{if(e?.hardware&&Number.isFinite(t)&&!this.preview){this.fullyBefore??=Number(r.getScreenBrightness?.());let s=Math.round(this.level*255);s!==this.hwLevel&&r.setScreenBrightness(s),this.hwLevel=s}else this.fullyBefore!==void 0&&(Number.isFinite(this.fullyBefore)&&r.setScreenBrightness(this.fullyBefore),this.fullyBefore=this.hwLevel=void 0)}catch{}}shade(){let t=!!this.display?.brightness?.hardware&&this.hwLevel!==void 0,n=this.display?.presence,r=this.resting&&(n?.idle??"dim")==="dim"?(n?.dim??25)/100:1;return Math.round((1-Math.min(t?1:this.level,r))*100)/100}watchConnection(){let e=this.hass?.connection;!e?.addEventListener||e===this.watchedConn||(this.unwatchConnection(),this.watchedConn=e,e.addEventListener("disconnected",this.onConnDown),e.addEventListener("ready",this.onConnUp),e.connected===!1&&this.onConnDown())}unwatchConnection(){let e=this.watchedConn;e?.removeEventListener?.("disconnected",this.onConnDown),e?.removeEventListener?.("ready",this.onConnUp),this.watchedConn=void 0}checkOffline(e=Date.now()){let t=this.display?.offline,n=!this.preview&&!!this.offlineSince&&(t?.look??"calm")!=="none"&&e-this.offlineSince>=(t?.after??15)*1e3;n!==this.offlineShown&&(this.offlineShown=n),this.holdUntil&&e>this.holdUntil&&(this.holdUntil=0,this.requestUpdate())}get viewHass(){return this.offlineSince||this.holdUntil>Date.now()?this.stale.patch(this.hass):this.hass}showMessage(e){let t=this.config?.notify??{},n={id:e.id,kind:"info",enabled:!0,where:"",title:e.title||e.message||"",message:e.title?e.message:void 0,image:e.image,icon:e.icon??t.icon??"mdi:message-text-outline",duration:e.duration??t.duration??30,sound:e.sound??t.sound,reminder:t.reminder,info_layout:e.layout??t.layout,later:t.later,at_night:e.at_night??t.at_night,target:e.target??t.target,displays:e.displays};this.fire(n)}updated(){this.updateScreenOff(),this.updatePresence(),this.updateBrightness(),this.watchConnection(),this.subscribeHistory();let e=this.eink?"bar":wo(this.theme,this.display?.design?.ticker_look??this.config?.design.ticker_look);this.dock.afterUpdate(e);let t=this.config?.design,n=(v,y)=>y?this.style.setProperty(v,y):this.style.removeProperty(v),r=this.hass?.themes,s=co(r,po(this.theme,this.display?.design?.ha_theme??t?.ha_theme,r),this.mode),o={...s.colors,...t?.accent&&{accent:t.accent},...ho[t?.palette??""]?.[this.mode],...t?.colors?.[this.mode]},l=(v,y)=>v?`color-mix(in srgb, ${v} ${y}%, transparent)`:void 0,c=this.kids&&this.display?.kids_text_size||(this.display?.text_size??t?.text_size??"normal");n("--af-fs",c==="large"?"1.15":c==="xlarge"||c==="far"?"1.3":void 0),n("--af-far",c==="far"?"1":void 0);for(let[v,y]of Object.entries(vo(Ma(t,void 0,this.theme))))n(v,y);n("--af-night-rgb",this.display?.night?.tone==="red"?"122, 30, 18":void 0);let h=(this.display?.contrast??t?.contrast)==="high";n("--af-c2",h?"0.9":void 0),n("--af-c3",h?"0.72":void 0);let f=o.ink??(h?"var(--af-ink)":void 0);n("--af-accent",o.accent??t?.accent),n("--af-accent-soft",l(o.accent??t?.accent,14)),n("--af-bg",o.bg),n("--af-bg-art",o.bg?"none":void 0),n("--af-ink",o.ink),n("--af-ink-2",l(f,h?86:66)),n("--af-ink-3",l(f,h?66:40));let u=Fe.find(v=>v.id===this.theme)?.[this.mode],g=v=>v&&xr(v,vr["accent-text"],o.ink??u?.ink??"",o.bg??u?.bg??"",o.card?void 0:u?.card);n("--af-accent-text",g(o.accent??t?.accent??(o.bg?u?.accent:void 0))),n("--af-good-text",g(o.good??(o.bg?u?.good:void 0))),n("--af-lead",o.ink),n("--af-line",l(f,h?20:12)),n("--af-surface",l(o.ink,5));let b=Fe.find(v=>v.id===this.theme),w={...t?.card_style?zf[t.card_style]:{}};if((t?.glass==="liquid"||this.theme==="liquid"&&t?.glass!=="classic")&&!this.eink&&Sf()){let v=this.hass?.states["sun.sun"]?.attributes,y=N=>w[`--af-${N}`]??b?.[this.mode][N];Object.assign(w,yo(y("card-filter"),y("card-shadow"),this.mode,xo(v?.azimuth,v?.elevation)))}let _=t?.card_style==="outline"||t?.card_style==="none";for(let v of Tf)n(v,w[v]);n("--af-card",o.card&&!_?l(o.card,Number(o.card_opacity??100)):w["--af-card"]),n("--af-good",o.good),n("--af-alert",o.alert),n("--af-cold",o.cold),n("--af-warn",s.warn),n("--af-card-radius",t?.radius!=null?`${t.radius}px`:s.radius),n("--af-display",K(t?.fonts?.display)||s.font),n("--af-sans",K(t?.fonts?.text)||K(t?.fonts?.display)||s.font);let x=t?.type_breathe&&!this.eink&&!this.still&&!matchMedia("(prefers-reduced-motion: reduce)").matches&&Hc(K(t?.fonts?.display)||s.font||b?.shared.display);n("--af-clock-weight-shift",x?String(Pc(new Date)):void 0);let S=t?.palette==="tagesverlauf"&&!this.eink?mo(new Date):void 0,T=fo(this.hass,t?.data_color)??S,M=this.eink?void 0:this.coverPal??this.photoPal??(T===void 0?void 0:[0,30,-30].map(v=>({h:(T+v+360)%360,s:.6,l:.5}))),A=M?Ac(M,this.mode):{};for(let v of["--af-cover-tint","--af-cover-1","--af-cover-2","--af-cover-3"])n(v,A[v]);if(A["--af-accent"])for(let v of["--af-accent","--af-accent-text"])n(v,A["--af-accent"]);A["--af-bg"]&&n("--af-bg",A["--af-bg"]),Bo(this.renderRoot,t?.css)}watchCover(){let e=this.config?.design,t=this.hass?.states??{},n=e?.cover_players?.length?e.cover_players:Object.keys(t).filter(o=>o.startsWith("media_player.")),r=e?.cover_colors?n.map(o=>t[o]).find(o=>o?.state==="playing"&&o.attributes.entity_picture)?.attributes.entity_picture:void 0;if(typeof r=="string"){if(clearTimeout(this.coverClear),this.coverClear=void 0,r===this.coverUrl)return;this.coverUrl=r;let o=++this.coverGen;ds(r).then(l=>{o!==this.coverGen||!l||(this.coverPal=l,this.requestUpdate())});return}if(!this.coverPal||this.coverClear)return;let s=()=>{this.coverPal=this.coverUrl=this.coverClear=void 0,this.coverGen++,this.requestUpdate()};e?.cover_colors?this.coverClear=window.setTimeout(s,15e3):s()}watchPhoto(){let e=this.layers.filter(n=>!n.leaving).at(-1),t=this.config?.design?.photo_colors&&!this.eink&&e?.page.background?.type==="photo"?e.photo?.url:void 0;if(t!==this.photoUrl){if(this.photoUrl=t,!t){this.photoPal&&(this.photoPal=void 0,this.requestUpdate());return}ds(t).then(n=>{t===this.photoUrl&&(this.photoPal=n??void 0,this.requestUpdate())})}}get dusk(){if(this.config?.design?.evening!=="flow"||this.eink)return 0;let e=this.currentPageId?this.pageById(this.currentPageId):void 0;if(e?.background?.type==="photo"&&e.background.original)return 0;let t=Number(this.hass?.states["sun.sun"]?.attributes.elevation);return Number.isFinite(t)?Math.max(0,Math.min(1,(8-t)/14)):0}transitionFor(e){let t={...td,...go(this.theme),...this.config?.design.transition,...this.display?.transition,...e.transition},n=Math.max(.2,Math.min(10,Number(t.duration)||td.duration));return this.eink?{type:"fade",duration:0}:(t.type==="random"&&(t.type=id[Math.floor(Math.random()*id.length)]),t.type==="blur"&&(Lf()||this.streamMode)&&(t.type="fade"),{type:t.type??"fade",duration:this.preview?Math.min(.5,n):n})}restart(){clearTimeout(this.takeoverTimer),this.takeover=void 0,this.idx=-1,this.next()}waitsForVideo(e){return!!e&&!this.ctx?.still&&e.widgets.some(t=>t.type==="newsvideo"&&t.options?.until_end)}pageMs(e,t){return this.waitsForVideo(e)?pa.VIDEO_MAX_MS*this.speed:(t??e.duration??30)*1e3*this.speed}replay(){let e=this.layers.filter(n=>!n.leaving).at(-1)?.page;if(!e)return;let t=this.nextAt;this.show(e,this.why),this.nextAt=t}scheduleNext(e){clearTimeout(this.rotationTimer),this.nextAt=Date.now()+e,this.rotationTimer=window.setTimeout(()=>{this.nextAt=0,this.next()},e)}skipReason(e,t,n=new Date){let r=this.display,s=this.pageById(e.page);if(!s)return p("die Seite gibt es nicht mehr");if(e.at?.length)return p("kommt nur um {times}",{times:e.at.join(", ")});if(e.follows)return p("kommt nur direkt nach \u201E{page}\u201C",{page:this.pageById(e.follows)?.name??e.follows});if((this.guest||this.kids)&&s.private)return p("privat");if(!this.pageAllowed(s))return p("nicht \u201EF\xFCr Kinder\u201C");let o={display:r.id,orientation:this.orient},l=[...e.show_if??[],...s.show_if??[]].filter(h=>!tt(this.hass,h,o));if(l.length){let h=l.map(f=>"entity"in f&&f.entity?oe(this.hass,f.entity):f.condition==="time"?p("Uhrzeit"):"").filter(Boolean);return h.length?p("Bedingung nicht erf\xFCllt ({names})",{names:[...new Set(h)].join(", ")}):p("Bedingung nicht erf\xFCllt")}if(e.weekdays?.length&&!e.weekdays.includes(bs[n.getDay()]))return p("nur {days}",{days:e.weekdays.map(h=>Et(new Date(2024,0,7+bs.indexOf(h)))).join(", ")});let c=this.shown.get(`${t}:${e.page}`);return c&&e.gap&&n.getTime()-c.last<e.gap*6e4?p("fr\xFChestens wieder um {time}",{time:W(new Date(c.last+e.gap*6e4))}):c&&e.per_day&&c.day===n.toDateString()&&c.count>=e.per_day?p("heute schon {n}\xD7 gezeigt",{n:c.count}):c&&e.new_if&&this.hass?.states[e.new_if]&&c.seen===this.newSig(e.new_if)?p("nichts Neues bei {entity}",{entity:oe(this.hass,e.new_if)}):null}explain(e=Date.now()){let t=this.display;if(!t)return[];let n=this.currentPageId,r=this.takeover,s=this.resting&&!!t.presence?.entities?.length,o=t.brightness,l=o?.entity?parseFloat(this.hass?.states[o.entity]?.state??""):NaN,c=this.night||this.fixedPage||r?[]:t.playlist.flatMap((h,f)=>{if(h.page===n)return[];let u=this.skipReason(h,f,new Date(e));return u?[{page:this.pageById(h.page)?.name??h.page,reason:u}]:[]});return ed({page:this.pageById(n)?.name,why:this.why.page===n?this.why:{kind:"start"},moment:r&&r.ev.id!=="__wake"?{title:r.ev.title||r.ev.name||r.ev.id,trigger:r.ev.entity?oe(this.hass,r.ev.entity):void 0}:void 0,paused:this.paused,guest:this.guest,kids:this.kids,night:this.night&&t.night?.entity?oe(this.hass,t.night.entity):void 0,nextAt:this.nextAt,now:e,shade:this.shade(),restingMin:s?Math.round((e-this.lastPresent)/6e4):void 0,lux:Number.isFinite(l)?l:void 0,offlineSince:this.offlineSince||void 0,skipped:c})}next(){this.step(1)}prev(){this.step(-1)}browse(e){this.step(e,Ef)}step(e,t){clearTimeout(this.rotationTimer);let n=this.display;if(!n||this.takeover)return;if(this.fixedPage){let f=this.pageById(this.fixedPage);f&&this.show(f,{kind:"fixed"});return}if(this.night){this.show(this.pageById(n.night?.page)??gs,{kind:"night"});return}let r=this.resting&&n.presence?.idle==="page"?this.pageById(n.presence.idle_page):void 0;if(r){this.show(r,{kind:"rest"});return}let s=n.playlist,o={display:n.id,orientation:this.orient},l=(f,u)=>!!u&&this.pageAllowed(u)&&Ve(this.hass,f.show_if,o)&&Ve(this.hass,u.show_if,o),c=e>0&&t===void 0;if(c&&!this.paused&&this.showSlot())return;let h=this.chainFrom;if(this.chainFrom=void 0,c&&h){let f=s.findIndex((u,g)=>u.follows===h&&l(u,this.pageById(u.page))&&this.ruleOk(u,g,!0));if(f>=0){let u=this.pageById(s[f].page);this.show(u,{kind:"chain",detail:this.pageById(h)?.name??h}),this.markShown(s[f],f),this.paused?this.pausedPage=u.id:this.scheduleNext(this.pageMs(u,s[f].duration));return}}if(c&&!this.boosted){let f=this.currentPageId,u=s.map(g=>[g,this.pageById(g.page)]).find(([g,b])=>b?.boost_if?.length&&b.id!==f&&l(g,b)&&Ve(this.hass,b.boost_if,o));if(u){this.boosted=!0,this.show(u[1],{kind:"boost"}),this.paused?this.pausedPage=u[1].id:this.scheduleNext(this.pageMs(u[1],u[0].duration));return}}this.boosted=!1;for(let f=0;f<s.length;f++){this.idx=(((this.idx<0&&e<0?0:this.idx)+e)%s.length+s.length)%s.length;let u=s[this.idx],g=this.pageById(u.page);if(!(u.at?.length||c&&u.follows)&&l(u,g)&&this.ruleOk(u,this.idx,c)){if(c&&(u.every??1)>1){let b=this.passes.get(this.idx)??0;if(this.passes.set(this.idx,b+1),b%u.every!==0)continue}c&&this.markShown(u,this.idx),this.show(g,c?{kind:"list",detail:`${this.idx+1}/${s.length}`}:{kind:"browse"},e<0),this.paused?this.pausedPage=g.id:this.scheduleNext(t!==void 0?t*1e3*this.speed:this.pageMs(g,u.duration));return}}this.scheduleNext(6e4)}ruleOk(e,t,n,r=new Date){if(e.weekdays?.length&&!e.weekdays.includes(bs[r.getDay()]))return!1;let s=n?this.shown.get(`${t}:${e.page}`):void 0;return s?!(e.gap&&r.getTime()-s.last<e.gap*6e4||e.per_day&&s.day===r.toDateString()&&s.count>=e.per_day||e.new_if&&this.hass?.states[e.new_if]&&s.seen===this.newSig(e.new_if)):!0}newSig(e){let t=this.hass?.states[e];return t?`${t.state}|${t.last_changed}`:""}markShown(e,t,n=new Date){let r=`${t}:${e.page}`,s=n.toDateString(),o=this.shown.get(r);this.shown.set(r,{last:n.getTime(),day:s,count:o?.day===s?o.count+1:1,seen:e.new_if?this.newSig(e.new_if):void 0}),this.chainFrom=e.page}checkSlots(e=new Date){let t=this.display;if(!t||this.preview||this.fixedPage||this.night||this.paused||this.takeover)return;let n=`${String(e.getHours()).padStart(2,"0")}:${String(e.getMinutes()).padStart(2,"0")}`,r=`*:${n.slice(3)}`,s={display:t.id,orientation:this.orient},o=[];if(t.playlist.forEach((c,h)=>{if(!c.at?.includes(n)&&!c.at?.includes(r))return;let f=`${h}@${e.toDateString()} ${n}`,u=this.pageById(c.page);this.slotsDone.has(f)||!u||!this.pageAllowed(u)||!this.ruleOk(c,h,!0,e)||!Ve(this.hass,c.show_if,s)||!Ve(this.hass,u.show_if,s)||(this.slotsDone.add(f),this.slotsDone.size>200&&(this.slotsDone=new Set([...this.slotsDone].slice(-50))),o.push({item:c,i:h,hm:n}))}),!o.length)return;let l=this.slotQueue.length>0;this.slotQueue.push(...o),l||this.showSlot()}showSlot(){for(let e=this.slotQueue.shift();e;e=this.slotQueue.shift()){let t=this.pageById(e.item.page);if(!(!t||!this.pageAllowed(t)))return this.markShown(e.item,e.i),this.show(t,{kind:"slot",detail:e.hm}),this.scheduleNext(this.pageMs(t,e.item.duration)),!0}return!1}get currentPhotoUrl(){return this.layers.filter(e=>!e.leaving).at(-1)?.photo?.url}get currentPageId(){return this.layers.filter(e=>!e.leaving).at(-1)?.page.id}get busy(){return!!(this.alarm||this.pip||this.notice||this.takeover||this.media||this.controlOpen||this.popup||this.tickerDetail||this.ask)}showPage(e){let t=this.pageById(e);if(!t)return;clearTimeout(this.rotationTimer),clearTimeout(this.takeoverTimer),this.takeover=void 0,this.chainFrom=void 0;let n=this.display?.playlist??[],r=n.findIndex(s=>s.page===e);r>=0&&(this.idx=r),this.boosted=!1,this.show(t,{kind:"jump"}),this.paused?this.pausedPage=e:this.scheduleNext(this.pageMs(t,r>=0?n[r].duration:void 0))}pageAllowed(e){return(this.guest||this.kids)&&e.private?!1:!this.kids||e.kids===!0||!this.config?.pages.some(t=>t.kids)}setKids(e){if(e===this.kids)return;this.kids=e,this.ctx&&(this.ctx={...this.ctx,discreet:this.guest||this.kids}),this.requestUpdate();let t=this.pageById(this.currentPageId);e&&t&&!this.pageAllowed(t)&&!this.fixedPage&&this.next()}setGuest(e){e!==this.guest&&(this.guest=e,this.ctx&&(this.ctx={...this.ctx,discreet:this.guest||this.kids}),this.requestUpdate(),e&&this.pageById(this.currentPageId)?.private&&!this.fixedPage&&this.next())}control(e){let t=e.action??"next";t==="next"||t==="prev"?this.browse(t==="next"?1:-1):t==="pause"?this.togglePause():t==="page"&&e.page&&this.showPage(e.page),vs()}async togglePause(){!this.hass||!this.display||(await this.hass.callWS({type:"ambiframe/display/pause",display_id:this.display.id,paused:!this.paused}).catch(()=>{}),this.showToast(this.paused?p("Weiter geht's"):p("Angehalten")))}setPaused(e){if(e===this.paused)return;if(this.paused=e,this.requestUpdate(),clearTimeout(this.rotationTimer),e){this.pausedPage=this.currentPageId;return}if(this.pausedPage=void 0,this.takeover||this.night||this.fixedPage)return;let t=this.pageById(this.currentPageId);this.scheduleNext((t?.duration??30)*1e3*this.speed)}async loadPhoto(){let e=await this.photos.next(),t=e?await Vi(e.url):null;return e&&!t&&(this.photos.reload(),e=await this.photos.next(),t=e?await Vi(e.url):null),e&&t?{photo:e,size:t}:null}async show(e,t,n=!1){this.why={...t,page:e.id,at:Date.now()},this.nextAt=0;let r=++this.layerSeq,s=null;if(e.background?.type==="photo"){let g=this.pendingPhoto&&Date.now()-this.pendingPhoto.at<3e5?this.pendingPhoto:void 0,b=g?Promise.resolve(g):this.loadPhoto(),w=this.layers.length?void 0:new Promise(k=>setTimeout(()=>k("late"),Hf)),$=await(w?Promise.race([b,w]):b);$==="late"&&b.then(k=>{if(!k||r!==this.layerSeq)return;this.pendingPhoto={...k,at:Date.now()};let T=this.nextAt;this.show(e,t),this.nextAt=T});let _=$==="late"?null:$;this.pendingPhoto=void 0,s=_?.photo??null;let x=this.config?.photos?.portrait??"pair",S=this.getBoundingClientRect();if(_&&s&&x!=="fill"&&Wr(_.size)&&S.width>S.height){let k=x==="pair"?await this.loadPhoto():null;k&&Wr(k.size)&&k.photo.url!==s.url?s={...s,pair:k.photo.url,credit:[s.credit,k.photo.credit].filter(Boolean).join(" \xB7 ")}:(this.pendingPhoto=k&&k.photo.url!==s.url?{...k,at:Date.now()}:void 0,s={...s,fit:!0})}}if(s&&e.background?.smart_place&&await Promise.race([Nc(s.url),new Promise(g=>setTimeout(g,1200))]),r!==this.layerSeq)return;let o=this.transitionFor(e),l=this.layers.filter(g=>!g.leaving).at(-1),c=(g,b)=>this.farView&&this.near!==b&&!!this.farMainOf(g),h=l&&!c(l.page,l.key)&&!c(e)&&(o.type==="fade"||o.type==="blur")&&o.duration?Af(l.page,e,this.orient):void 0,f=Math.round(o.duration*.62*100)/100,u={key:r,page:e,photo:s,leaving:!1,trans:o,delay:f,at:performance.now()+f*1e3,back:n,keep:h?.next};this.layers=[...this.layers.filter(g=>!g.leaving).map(g=>({...g,leaving:!0,trans:o,back:n,keep:g===l?h?.prev:void 0})),u],window.setTimeout(()=>{this.layers=this.layers.filter(g=>!g.leaving||g.key>=r)},o.duration*1e3+150),window.setTimeout(()=>{this.layers=this.layers.map(g=>g.key===r?{...g,delay:0}:g)},f*1e3+8e3),this.dispatchEvent(new CustomEvent("af-page",{detail:e.id,bubbles:!0,composed:!0}))}eventsForDisplay(){let e=this.display;return!e||!this.config?[]:this.config.events.filter(t=>t.enabled!==!1&&(e.events==="all"||e.events.includes(t.id))&&(!t.displays||t.displays.includes(e.id)))}processChanges(e,t){if(this.fixedPage)return;for(let r of this.eventsForDisplay())for(let s of It(r)){let o=e.states[s],l=t.states[s];if(r.kind==="media"){let c=ot(l);c&&c!==ot(o)&&this.fire(r,o,l);continue}if(!(!o||!l||o.state===l.state)&&!(this.holdUntil>Date.now()&&(o.state==="unavailable"||o.state==="unknown"))){if(Ic(r,o,l)){this.fire(r,o,l);continue}r.to!=="*"&&(r.kind==="info"&&r.from&&l.state===r.from&&r.reminder_clear!==!1&&this.removeChip(r.id),this.alarm?.ev.id===r.id&&l.state!==r.to&&this.holdAlarm(),this.takeover?.ev.id===r.id&&l.state!==r.to&&this.checkTakeover())}}let n=this.pip?.ev.text;if(this.pip&&n&&t.states[n]!==e.states[n]){let r=this.eventText(this.pip.ev,t);r&&(this.pip={...this.pip,text:r})}}fire(e,t,n){if(e.only_home&&!Object.values(this.hass?.states??{}).some(l=>l.entity_id.startsWith("person.")&&l.state==="home")||!Ve(this.hass,e.show_if,{display:this.display?.id,orientation:this.orient}))return;if(e.kind==="control")return this.control(e);let r=this.preview?0:Qc(this.config,this.display?.id,e,this.hass);if(r===null)return;if(r>0){window.setTimeout(()=>this.fire({...e,target:"all"},t,n),r*1e3*this.speed);return}if(e.kind==="page"&&e.page&&this.pageById(e.page)&&!this.pageAllowed(this.pageById(e.page))||this.kids&&(e.kids??e.kind!=="live")===!1)return;let s=this.inQuiet(e);if(s&&e.quiet_action==="skip")return;let o=e.at_night??e.kind==="alarm";if(this.night&&!o){e.kind==="info"&&(this.addChip(e,new Date),this.remember(e));return}if(!(e.kind==="live"&&this.snoozed(e.id))){if(e.kind!=="media"&&this.remember(e),e.sound&&e.kind!=="media"&&!s&&!this.displayMuted()&&this.ring(e),e.kind==="media"){n&&(e.style!=="mini"||e.mini_full)&&this.queueMedia(e,n.entity_id);return}if(this.wakeUp(),(e.kind==="alarm"||e.kind==="live")&&e.camera&&!(this.pip?.ev.id===e.id||this.alarm?.ev.id===e.id)&&this.fetchPoster(e),e.kind==="alarm")this.openAlarm(e);else if(e.kind==="live"){let l=this.pip?.ev.id===e.id,c=this.lastFired.get(e.id)??0;if(!l&&e.cooldown&&Date.now()-c<e.cooldown*1e3)return;this.lastFired.set(e.id,Date.now()),this.openPip(e)}else if(e.kind==="page"){if(!this.openTakeover(e))return}else if(e.kind==="effect")this.openEffect(e);else{let l=n?new Date(n.last_changed):new Date,c=t&&n?l.getTime()-new Date(t.last_changed).getTime():void 0,h=e.cost?parseFloat(this.hass?.states[e.cost]?.state??""):NaN;this.openNotice(e,l,c,Number.isFinite(h)&&h>0?h:null)}vs()}}eventText(e,t=this.hass){if(e.message)return e.message;if(!e.text)return"";let n=t?.states[e.text],r=e.text_attribute?n?.attributes[e.text_attribute]:n?.state;return r==null||r==="unknown"||r==="unavailable"?"":String(r)}inQuiet(e){return!!(e.quiet?.after||e.quiet?.before)&&tt(this.hass,{condition:"time",after:e.quiet.after,before:e.quiet.before})}displayMuted(){if(Date.now()<this.muteUntil)return!0;let e=this.display?.sound;return e?e.mute?!0:!!(e.quiet?.after||e.quiet?.before)&&tt(this.hass,{condition:"time",after:e.quiet.after,before:e.quiet.before}):!1}volumeFor(e){return(e.volume??70)*(this.display?.sound?.volume??100)/100}showing(e){return[this.alarm?.ev,this.pip?.ev,this.notice?.ev,this.takeover?.ev].some(t=>t?.id===e.id)}ring(e){clearInterval(this.ringTimer),this.ringFor=e.id;let t=()=>{Oc(e.sound,this.volumeFor(e),{hass:this.hass,library:this.config?.sounds})};t();let n=e.sound_repeat??(e.sound==="alarm"&&e.kind==="alarm"?"loop":"once");if(n==="once")return;let r=n==="loop"?1/0:Number(n)-1,s=Date.now()+12e4;this.ringTimer=window.setInterval(()=>{if(r<=0||Date.now()>s||n==="loop"&&!this.showing(e)){clearInterval(this.ringTimer);return}r-=1,t()},(e.sound_interval??4)*1e3)}testEvent(e){let t=typeof e=="string"?this.config?.events.find(n=>n.id===e):e;if(t){if(t.kind==="control")return this.control(t);if(t.sound&&t.kind!=="media"&&this.ring(t),t.kind==="info")this.closePip(),this.openNotice(t,new Date,102*6e4,.63);else if(t.kind==="live")this.openPip(t);else if(t.kind==="page")this.openTakeover(t,!0);else if(t.kind==="effect")this.openEffect(t);else if(t.kind==="media"){let n=It(t).find(r=>ot(this.hass?.states[r]));this.openMedia(t,n??It(t)[0]??"media_player.demo",{force:!0,demo:!n})}else this.openAlarm(t)}}openEffect(e){this.eink||(clearTimeout(this.effectTimer),this.effect={ev:e,seq:++this.seq},this.effectTimer=window.setTimeout(()=>{this.effect=void 0,this.requestUpdate()},this.secs(e.duration??30)*1e3),this.requestUpdate())}renderEffect(){let e=this.effect;if(!e)return m;let t=e.ev.title??"",n=this.momentLook(e.ev);return d`<div class="effect ${t?"titled":""}${n.cls}" style=${n.style} @click=${()=>(this.effect=void 0,this.requestUpdate())}>
      <af-ambient .type=${e.ev.effect??"confetti"} .strength=${3} .speed=${"normal"}></af-ambient>
      ${t?d`<div class="effect-title display">${t}${e.ev.where?d`<small>${e.ev.where}</small>`:m}</div>`:m}
    </div>`}momentLook(e){let t=this.config?.design.moments,n=e.enter??t?.enter,r=e.enter_duration??t?.duration,s=e.exit_duration??t?.exit;if(this.still||this.eink)return{cls:"",style:m};let o=n==="quick"?void 0:n===void 0?`t-${bo(this.theme)}`:n;if(!o&&s===void 0)return{cls:"",style:m};let l=[r===void 0?"":`--m-in:${r}s`,s===void 0?"":`--m-out:${s}s`].filter(Boolean).join(";");return{cls:` m-in${o?` m-${o}`:""}`,style:l||m}}secs(e){return Math.max(3,e*this.speed)}fetchPoster(e){if(!e.camera||!this.hass?.callWS)return;this.camPoster.delete(e.id);let t=Date.now()-7e4,n=Date.now()-3e4,r=async s=>{let o=!1;try{let l=await this.hass.callWS({type:"ambiframe/doorlog"}),c=l.find(f=>f.event===e.id&&Date.parse(f.at)>=t),h=c??l.find(f=>f.camera===e.camera&&Date.parse(f.at)>=n);o=!!c,h&&(c||!this.camPoster.has(e.id))&&(this.camPoster.set(e.id,h.url),this.requestUpdate())}catch{}!o&&s>0&&window.setTimeout(()=>{r(s-1)},1e3)};window.setTimeout(()=>{r(19)},500)}openAlarm(e){let t=this.secs(e.max??120);this.alarm={ev:e,at:new Date,secs:t,seq:++this.seq},this.closePip(),this.closeMedia(),this.closeMenu(),this.closePopup(),this.closeTickerDetail(),this.historyOpen&&this.openHistory(!1),this.ask?.answer(!1),this.parkNotice(),clearTimeout(this.alarmTimer),this.alarmTimer=window.setTimeout(()=>this.closeAlarm(),t*1e3)}holdAlarm(){if(!this.alarm)return;let e=this.secs(this.alarm.ev.hold_after??30);this.alarm={...this.alarm,secs:e,seq:++this.seq},clearTimeout(this.alarmTimer),this.alarmTimer=window.setTimeout(()=>this.closeAlarm(),e*1e3)}closeAlarm(){clearTimeout(this.alarmTimer),this.alarm&&this.ringFor===this.alarm.ev.id&&(this.alarm.ev.sound_repeat??(this.alarm.ev.sound==="alarm"?"loop":"once"))!=="once"&&(clearInterval(this.ringTimer),qc()),this.alarm=void 0,this.showParked()}openPip(e){if(this.alarm)return;this.media?.style==="card"&&this.closeMedia(),this.parkNotice();let t=this.secs(e.duration??30),n=this.pip?.ev.id===e.id?this.pip.text:e.text_attribute&&this.eventText(e)||p("Bewegung erkannt");if(this.pip&&this.pip.ev.id!==e.id&&this.pip.ev.kind==="live"){if(this.pip={...this.pip,...Df(this.pip,e)},!this.pip.full&&(e.both_full||this.pip.ev.both_full))return this.fullPip(e.duration??30);this.pip.full||(clearTimeout(this.pipTimer),this.pipTimer=window.setTimeout(()=>this.closePip(),t*1e3));return}if(this.pip?.full&&this.pip.ev.id===e.id){this.pip={...this.pip,text:n};return}if(this.pip={ev:e,at:new Date,secs:t,seq:++this.seq,text:n,also:this.pip?.ev.id===e.id?this.pip.also:void 0},clearTimeout(this.pipTimer),e.open_full)return this.fullPip();this.pipTimer=window.setTimeout(()=>this.closePip(),t*1e3)}fullPip(e=0){let t=this.pip;if(!t)return;let n=Number(t.ev.full_duration)||e,r=n>0?this.secs(n):0;this.pip={...t,full:!0,secs:r,seq:++this.seq},clearTimeout(this.pipTimer),r&&(this.pipTimer=window.setTimeout(()=>this.closePip(),r*1e3))}closePip(){clearTimeout(this.pipTimer),this.pip=void 0,this.showParked()}park(...e){this.parked=[...this.parked.filter(([t])=>t.id!==e[0].id),e]}parkNotice(){let e=this.notice;if(e){for(let t of[...e.earlier??[]].reverse())this.park(t.ev,t.at);this.park(e.ev,e.at,e.duration,e.cost),this.closeNotice()}}showParked(){if(this.alarm||this.pip||!this.parked.length)return;let e=this.parked;this.parked=[];let t=this.config?.design.moments?.stack!==!1;e.forEach((n,r)=>t||r===e.length-1?this.openNotice(...n):this.addChip(n[0],n[1]))}openNotice(e,t,n,r){if(this.alarm||this.pip)return this.park(e,t,n,r);let s=this.secs(e.duration??60),o=this.notice,l=o&&this.config?.design.moments?.stack!==!1?[{ev:o.ev,at:o.at},...o.earlier??[]].filter(c=>c.ev.id!==e.id).slice(0,5):[];this.notice={ev:e,at:t,secs:s,seq:++this.seq,duration:n,cost:r,earlier:l},clearTimeout(this.noticeTimer),this.noticeTimer=window.setTimeout(()=>this.leaveNotice(),s*1e3)}leaveNotice(){let e=this.notice;if(e){for(let t of[...e.earlier??[]].reverse())this.addChip(t.ev,t.at);this.addChip(e.ev,e.at),this.closeNotice()}}closeNotice(){clearTimeout(this.noticeTimer),this.notice=void 0}openTakeover(e,t=!1){let n=this.pageById(e.page);if(!n)return!1;let r=Date.now(),s=this.takeover?.ev.id===e.id;return!s&&!t&&e.cooldown&&r-(this.lastFired.get(e.id)??0)<e.cooldown*1e3*this.speed?!1:(clearTimeout(this.rotationTimer),this.takeover={ev:e,firstAt:s?this.takeover.firstAt:r,lastAt:r,test:t},this.layers.find(o=>!o.leaving)?.page.id!==n.id&&this.show(n,{kind:e.id==="__wake"?"wake":"moment",detail:e.title||e.name||e.id,entity:e.entity}),this.checkTakeover(),!0)}checkTakeover(){let e=this.takeover;if(clearTimeout(this.takeoverTimer),!e)return;let{ev:t}=e,n=Date.now(),r=c=>c*1e3*this.speed,s=e.firstAt+r(t.max??600),o=e.test?[]:It(t).map(c=>this.hass?.states[c]).filter(c=>!!c),l;if(o.some(c=>c.state===t.to))l=s;else{let c=Math.max(e.lastAt,...o.map(h=>new Date(h.last_changed).getTime()));l=Math.min(s,Math.max(e.lastAt+r(t.duration??60),c+r(t.hold_after??0)))}l-n<50?this.closeTakeover():this.takeoverTimer=window.setTimeout(()=>this.checkTakeover(),l-n)}closeTakeover(){let e=this.takeover;if(!e)return;clearTimeout(this.takeoverTimer),this.lastFired.set(e.ev.id,Date.now()),this.takeover=void 0;let t=this.paused?this.pageById(this.pausedPage):void 0;t?this.show(t,{kind:"jump"}):this.next()}queueMedia(e,t){clearTimeout(this.mediaQueue),this.mediaQueue=window.setTimeout(()=>{this.openMedia(e,t)},1500)}async openMedia(e,t,n={}){if(!n.force&&(this.alarm||this.notice||this.controlOpen))return;let r=e.style==="fullscreen"||e.style==="mini"&&e.mini_full?"fullscreen":"card";if(r==="card"&&this.pip&&!n.force)return;let s=n.demo?_f(t):void 0,o=ot(this.hass?.states[t]);!s&&o&&(t=It(e).find(u=>ot(this.hass?.states[u])===o)??t);let l=s??this.hass?.states[t],c=ot(l);if(!c||!n.force&&c===this.lastMediaKey&&Date.now()-this.lastMediaAt<45e3)return;this.lastMediaKey=c,this.lastMediaAt=Date.now(),this.mediaShown.set(e.id,Date.now());let h=l.attributes.entity_picture;if(h&&await Promise.race([Vi(h),new Promise(u=>setTimeout(u,4e3))]),!n.force&&ot(this.hass?.states[t])!==c)return;let f=this.secs(e.duration??(r==="fullscreen"?15:12));this.media={ev:e,at:new Date,secs:f,seq:++this.seq,entity:t,style:r,key:c,demo:s},clearTimeout(this.mediaTimer),this.mediaTimer=window.setTimeout(()=>this.closeMedia(),f*1e3),clearInterval(this.mediaTicker),this.mediaTicker=window.setInterval(()=>this.requestUpdate(),1e3)}closeMedia(){clearTimeout(this.mediaTimer),clearInterval(this.mediaTicker),this.media=void 0}mediaTick(){if(!(!this.started||this.fixedPage))for(let e of this.eventsForDisplay()){if(e.kind!=="media"||!e.interval||e.style==="mini"&&!e.mini_full)continue;let t=It(e).map(n=>this.hass?.states[n]).find(n=>ot(n));t&&Date.now()-(this.mediaShown.get(e.id)??0)>=e.interval*6e4*this.speed&&(this.lastMediaKey="",this.fire(e,void 0,t))}}addChip(e,t){if(e.reminder==="off"||this.display?.reminders===!1)return;let n=typeof e.reminder=="number"?Date.now()+e.reminder*6e4*this.speed:void 0;this.chips=[...this.chips.filter(r=>r.id!==e.id),{id:e.id,icon:e.icon,text:e.chip??e.title,at:t,until:n}]}get pageTickers(){let e=this.pageById(this.currentPageId)?.tickers;return{news:e!=="no_news"&&e!=="none",home:e!=="no_home"&&e!=="none"}}get detailOn(){return this.config?.design.ticker_detail!==!1&&!this.preview}openTickerDetail(e,t){!t||!this.detailOn||(e.stopPropagation(),clearTimeout(this.tickerDetailTimer),this.tickerDetail=t,this.requestUpdate(),this.tickerDetailTimer=window.setTimeout(()=>this.closeTickerDetail(),6e4))}closeTickerDetail(){clearTimeout(this.tickerDetailTimer),this.tickerDetail=void 0,this.requestUpdate()}renderTickerDetail(){let e=this.tickerDetail;return e?d`<div class="ov popup">
      <div class="pbox tdetail">
        <div class="ptitle display">${e.title}</div>
        ${e.body?d`<p class="tbody">${e.body}</p>`:m}
        ${e.rows?.length?d`<div class="trows">${e.rows.map(t=>d`<span>${t.name}</span><b class="num">${t.value}</b>`)}</div>`:m}
      </div>
    </div>`:m}renderBadge(){if(this.preview||this.alarm||this.historyOpen||this.night||this.display?.history===!1||this.display?.history_badge===!1)return m;let e=this.unread,t=this.display?.history_badge_pos??"top-left";return e?he(e,d`<button class="hbadge ${t}" data-history="1" aria-label=${p("Mitteilungen")}>${pe("bell")}<span class="num">${e>99?"99+":e}</span></button>`):m}renderChips(){if(!this.chips.length||this.alarm)return m;let e=r=>d`<div class="chip" data-id=${r.id}>${pe(r.icon)}<span>${r.text}</span><span class="faint num">${W(r.at)}</span></div>`,t=this.display?.reminders_stack??3,n=[...this.chips].reverse();return!t||this.chips.length<t?d`<div class="chips">${Gt(this.chips,r=>r.id,e)}</div>`:this.chipsOpen?d`<div class="chips open">
      ${Gt(n,r=>r.id,e)}
      <div class="chip clear" data-clear="1">${pe("close")}<span>${p("Alle entfernen")}</span></div>
      ${this.display?.history===!1?m:d`<div class="chip clear" data-history="1">${pe("bell")}<span>${p("Verlauf")}</span></div>`}
    </div>`:d`<div class="chips stack" data-open="1">
        ${e(n[0])}
        <span class="layer l1"></span><span class="layer l2"></span>
        <span class="count num">${this.chips.length}</span>
      </div>`}toggleChips(e){clearTimeout(this.chipsTimer),this.chipsOpen=e,e&&(this.chipsTimer=window.setTimeout(()=>this.chipsOpen=!1,2e4))}snoozed(e){try{return(JSON.parse(da(`ambiframe-snooze-${this.display?.id??""}`)??"{}")[e]??0)>Date.now()}catch{return!1}}snooze(e,t){let n=`ambiframe-snooze-${this.display?.id??""}`,r={};try{r=JSON.parse(da(n)??"{}")}catch{}r=Object.fromEntries(Object.entries(r).filter(([,s])=>s>Date.now()));for(let s of e)r[s.id]=Date.now()+t*6e4;lt(n,JSON.stringify(r)),this.closePip(),this.showToast(p("{name} bis {time} ausgeblendet",{name:e.map(s=>s.title).join(" \xB7 "),time:W(new Date(r[e[0].id]))}))}get laterKey(){return`ambiframe-later-${this.display?.id??""}`}laterList(){try{let e=JSON.parse(da(this.laterKey)??"[]");return Array.isArray(e)?e:[]}catch{return[]}}laterChoices(e=new Date){let t=this.config?.design.moments,n=(o,l)=>{let[c,h]=o.split(":").map(Number),f=new Date(e);return f.setHours(c,h,0,0),l&&f.setDate(f.getDate()+1),f.getTime()},r=n(t?.evening??"18:00",!1),s=r-e.getTime()>60*6e4?["evening",p("Heute Abend"),r]:["morning",p("Morgen fr\xFCh"),n(t?.morning??"07:00",!0)];return[["10",p("In 10 min"),e.getTime()+10*6e4],["60",p("In 1 Std."),e.getTime()+60*6e4],s]}remindLater(e,t,n){let r=this.laterChoices().find(([l])=>l===n);if(!r)return;let s=e.id.startsWith("notify-")?e:{id:e.id},o=[...this.laterList().filter(l=>l.ev.id!==e.id),{due:r[2],at:t.getTime(),ev:s}];lt(this.laterKey,JSON.stringify(o)),this.closeNotice(),this.showToast(p("Kommt wieder um {time}",{time:W(new Date(r[2]))}))}checkLater(e=Date.now()){let t=this.laterList(),n=t.filter(r=>r.due<=e);if(!(!n.length||!this.display)){lt(this.laterKey,JSON.stringify(t.filter(r=>r.due>e)));for(let r of n){let s=r.ev.id.startsWith("notify-")?r.ev:this.config?.events.find(o=>o.id===r.ev.id&&o.enabled!==!1);if(s){if(this.night&&!(s.at_night??!1)){this.addChip(s,new Date(r.at));continue}s.sound&&!this.inQuiet(s)&&!this.displayMuted()&&this.ring(s),this.wakeUp(),this.openNotice(s,new Date(r.at)),vs()}}}}get historyKey(){return`ambiframe-history-${this.display?.id??""}`}subscribeHistory(){this.historyUnsub||this.preview||!this.display||!this.hass?.connection?.subscribeMessage||(this.historyUnsub=this.hass.connection.subscribeMessage(e=>{this.sharedHistory=!0,this.history=e.entries,this.historyLoaded=this.historyKey,lt(this.historyKey,JSON.stringify(e.entries)),lt(this.seenKey,String(e.seen)),this.requestUpdate()},{type:"ambiframe/history/subscribe"}),this.historyUnsub.catch(()=>{}))}loadHistory(){if(this.sharedHistory)return this.history;if(this.historyLoaded===this.historyKey)return this.history;this.historyLoaded=this.historyKey;try{this.history=JSON.parse(da(this.historyKey)??"[]")}catch{this.history=[]}return this.pruneHistory()}pruneHistory(){let e=Date.now()-(this.display?.history_hours??24)*36e5,t=this.history.filter(n=>n.at>=e&&n.kind!=="alarm").slice(-100);return this.history=this.history.filter(n=>n.at>=e&&(n.kind==="alarm"||t.includes(n))).slice(-300),this.history}get seenKey(){return`${this.historyKey}-seen`}get unread(){let e=Math.max(Number(da(this.seenKey)??0),Date.now()-216e5);return this.loadHistory().filter(t=>t.at>Math.max(e,this.acked.get(t.id)??0)).length}ack(...e){for(let t of e)this.acked.set(t.id,Date.now()+5e3)}remember(e){if(this.preview||this.display?.history===!1||e.history===!1)return;if(this.sharedHistory&&this.display){let o=e.title||e.name||e.chip||e.id;this.hass?.callWS({type:"ambiframe/history/add",display_id:this.display.id,entry:{id:e.id,kind:e.kind,title:o,icon:e.icon??null,where:e.where||null}}).catch(()=>{});return}this.loadHistory();let t=Date.now(),n=e.title||e.name||e.chip||e.id,r=this.history.map(o=>o.id===e.id||o.title===n&&o.kind===e.kind).lastIndexOf(!0),s=this.history[r];if(s&&t-s.at<15*6e4){let o=[...new Set([...(s.where??"").split(", "),e.where??""].filter(Boolean))].join(", ")||void 0;this.history=[...this.history.filter((l,c)=>c!==r),{...s,title:n,where:o,count:(s.count??1)+1,first:s.first??s.at,at:t}]}else this.history=[...this.history,{id:e.id,kind:e.kind,icon:e.icon,title:n,where:e.where||void 0,at:t}];this.pruneHistory(),lt(this.historyKey,JSON.stringify(this.history)),this.requestUpdate()}openHistory(e){e&&this.alarm||(clearTimeout(this.historyTimer),clearTimeout(this.clearTimer),this.clearAsk=!1,this.historyOpen=e,this.historyFilter="all",e&&(lt(this.seenKey,String(Date.now())),this.sharedHistory&&this.hass?.callWS({type:"ambiframe/history/seen"}).catch(()=>{})),this.toggleChips(!1),e&&(this.historyTimer=window.setTimeout(()=>this.historyOpen=!1,6e4)))}renderHistory(){if(!this.historyOpen)return m;let e=c=>c.kind==="alarm"?"door":c.kind==="live"?"camera":"info",t=Ti(this.loadHistory()),n=["door","camera","info"].filter(c=>t.some(h=>e(h)===c)),r=this.historyFilter==="all"?t:t.filter(c=>e(c)===this.historyFilter),s={all:p("Alle"),door:p("T\xFCr"),camera:p("Kameras"),info:p("Hinweise")},o=c=>{let h=new Date(c),f=new Date,u=Math.round((new Date(f.toDateString()).getTime()-new Date(h.toDateString()).getTime())/864e5);return u===0?p("Heute"):u===1?p("Gestern"):h.toLocaleDateString(re(),{weekday:"long",day:"numeric",month:"long"})},l="";return d`<div class="hcenter" role="dialog" aria-label=${p("Mitteilungen")}>
      <div class="qhead">
        <span>${p("Mitteilungen")}</span>
        <button class="qclose" data-hclose="1" aria-label=${p("Schlie\xDFen")}>${pe("close")}</button>
      </div>
      ${n.length>1?d`<div class="hfilter">${["all",...n].map(c=>d`<button class=${this.historyFilter===c?"on":""} data-hfilter=${c}>${s[c]}</button>`)}</div>`:m}
      <div class="hlist">
        ${r.length?r.map(c=>{let h=o(c.at),f=h!==l?d`<div class="hday">${h}</div>`:m;return l=h,d`${f}<div class="hrow">
                  ${pe(c.icon??(c.kind==="alarm"?"bell":c.kind==="live"?"camera":"info"))}
                  <div class="htext"><div>${c.title}${(c.count??1)>1?d` <span class="hcount num">${c.count}×</span>`:m}</div>${c.where?d`<div class="faint">${c.where}</div>`:m}</div>
                  <span class="faint num">${c.first?`${W(new Date(c.first))}\u2013`:""}${W(new Date(c.at))}</span>
                </div>`}):d`<div class="hempty">${p("Keine Mitteilungen")}</div>`}
      </div>
      ${t.length?d`<button data-hclear="1" class=${`hclear ${this.clearAsk?"ask":""}`}>${this.clearAsk?this.sharedHistory?p("F\xFCr alle Displays leeren?"):p("Wirklich leeren?"):p("Verlauf leeren")}</button>`:m}
    </div>`}pruneChips(){let e=Date.now();this.chips.some(t=>t.until&&t.until<=e)&&(this.chips=this.chips.filter(t=>!t.until||t.until>e))}removeChip(e){this.chips=this.chips.filter(t=>t.id!==e)}showToast(e,t=!1){clearTimeout(this.toastTimer),this.toast={text:e,seq:++this.seq,bad:t},this.toastTimer=window.setTimeout(()=>this.toast=void 0,2600)}confirmFirst(e){return new Promise(t=>{let n=window.setTimeout(()=>r(!1),15e3),r=s=>{clearTimeout(n),this.ask=void 0,t(s)};this.ask={text:e,answer:r}})}closePopup(){clearTimeout(this.popupTimer),this.popup=void 0}renderPopup(){let e=this.popup;return e?d`<div class="ov popup">
      <div class="pbox">
        ${e.action.title?d`<div class="ptitle display">${e.action.title}</div>`:m}
        <af-card .hass=${this.hass} .options=${{card:e.action.card}}></af-card>
      </div>
    </div>`:m}renderAsk(){let e=this.ask;return e?d`<div class="ov notice ask">
      <div class="box">
        <h2 class="display">${e.text}</h2>
        <div class="choices">
          <button class="no" @click=${t=>(t.stopPropagation(),e.answer(!1))}>${p("Abbrechen")}</button>
          <button class="yes" @click=${t=>(t.stopPropagation(),e.answer(!0))}>${p("Ja")}</button>
        </div>
      </div>
    </div>`:m}renderToast(){let e=this.toast;return e?he(e.seq,d`<div class="toast ${e.bad?"bad":""}">${pe(e.bad?"warning":"check")}<span>${e.text}</span></div>`):m}openControl(){let e=this.display?.control;if(!(this.preview||!e?.enabled)){if(this.hasAttribute("app")){Zc(e.dashboard||"/",e.idle??60);return}this.closeMedia(),this.controlOpen=!0,this.touchControl()}}closeControl(){clearInterval(this.controlTimer),this.controlOpen=!1}onFrameLoad(e){try{let t=e.target.contentWindow;for(let n of["pointerdown","touchstart","wheel","keydown"])t?.addEventListener(n,this.touchControl,{passive:!0})}catch{}}onTap(e){if(this.swallowTap){this.swallowTap=!1;return}let t=e.composedPath();if(this.menu){t.some(c=>c.classList?.contains("qmenu"))||this.closeMenu();return}let n=c=>t.some(h=>h.classList?.contains(c));if(this.historyOpen){if(t.some(h=>h.dataset?.hclear)){if(clearTimeout(this.clearTimer),this.clearAsk=!this.clearAsk,this.requestUpdate(),this.clearAsk){this.clearTimer=window.setTimeout(()=>(this.clearAsk=!1,this.requestUpdate()),5e3);return}this.sharedHistory&&this.hass?.callWS({type:"ambiframe/history/clear"}).catch(()=>{}),this.history=[],lt(this.historyKey,"[]"),this.requestUpdate();return}let c=t.find(h=>h.dataset?.hfilter)?.dataset?.hfilter;if(c){this.historyFilter=c;return}(t.some(h=>h.dataset?.hclose)||!t.some(h=>h.classList?.contains("hcenter")))&&this.openHistory(!1);return}if(t.some(c=>c.dataset?.history))return this.openHistory(!0);if(t.some(c=>c.dataset?.open))return this.toggleChips(!0);if(t.some(c=>c.dataset?.clear))return this.chips=[],this.toggleChips(!1);let r=t.find(c=>c.classList?.contains("chip"));if(r){this.removeChip(r.dataset.id??""),this.chipsOpen&&this.toggleChips(this.chips.length>0);return}if(this.ask)return;if(this.popup){n("pbox")||this.closePopup();return}if(this.tickerDetail)return this.closeTickerDetail();if(this.alarm){let c=t.find(h=>h.dataset?.reply!==void 0||h.dataset?.answer!==void 0);return c?void this.answer(c):n("ahd")?(this.alarm={...this.alarm,hd:!this.alarm.hd},this.holdAlarm()):!n("aclose")&&Date.now()-this.alarm.at.getTime()<3e3?void 0:(this.ack(this.alarm.ev),this.closeAlarm())}let s=t.find(c=>c.dataset?.later)?.dataset.later;if(this.notice&&s)return this.remindLater(this.notice.ev,this.notice.at,s);if(this.notice)return this.ack(this.notice.ev,...(this.notice.earlier??[]).map(c=>c.ev)),t.some(c=>c.dataset?.done)?this.closeNotice():this.leaveNotice();if(this.media&&(this.media.style==="fullscreen"||n("mcard")))return this.closeMedia();let o=t.find(c=>c.dataset?.snooze);if(o&&this.pip)return this.snooze(this.pip.also?[this.pip.ev,this.pip.also]:[this.pip.ev],Number(o.dataset.snooze));if(this.pip&&(n("camfull")||n("pip"))&&this.ack(this.pip.ev,...this.pip.also?[this.pip.also]:[]),n("camfull"))return this.closePip();if(n("pip"))return this.pip?.ev.pip_tap==="close"?this.closePip():this.fullPip();let l=t.find(c=>c.classList?.contains("mmini"));if(l?.dataset.entity){this.dispatchEvent(new CustomEvent("hass-more-info",{detail:{entityId:l.dataset.entity},bubbles:!0,composed:!0}));return}if(this.display?.control?.mode==="screensaver"&&ws()?.stopScreensaver)return ws().stopScreensaver();this.toggleNear()||this.controlOpen||this.openControl()}get farView(){return this.display?.far_view!==!1}farMainOf(e){return Il(this.viewHass,e,{display:this.display?.id,orientation:this.orient})}toggleNear(){let e=this.layers.filter(t=>!t.leaving).at(-1);return!e||this.viewOnly||!this.farView||!this.farMainOf(e.page)?!1:(clearTimeout(this.nearTimer),this.near===e.key?this.display?.control?.enabled?!1:(this.near=void 0,!0):(this.near=e.key,this.nearTimer=window.setTimeout(()=>this.near=void 0,ys),this.nextAt&&this.nextAt-Date.now()<ys&&this.scheduleNext(ys),!0))}renderTimer(e,t){return he(e.seq,d`<div class="timer"><i style="background:${t};animation-duration:${e.secs}s"></i></div>`)}renderAnswers(e){let t=e.reply_select?(this.hass?.states[e.reply_select]?.attributes.options??[]).slice(0,6):[],n=e.answers??[];return!t.length&&!n.length||this.viewOnly?m:d`<div class="answers">
      ${t.map(r=>d`<button data-reply=${r}>${j("mdi:message-reply-text-outline")}<span>${r}</span></button>`)}
      ${n.map((r,s)=>d`<button data-answer=${s}>${r.icon?j(r.icon):m}<span>${r.name??r.title??p("Aktion")}</span></button>`)}
    </div>`}async answer(e){let t=this.alarm?.ev;if(!t)return;if(this.holdAlarm(),e.dataset.reply!==void 0&&t.reply_select){if(this.preview)return this.showToast(`${p("Vorschau")}: ${e.dataset.reply}`);try{await this.hass?.callService(t.reply_select.split(".")[0],"select_option",{entity_id:t.reply_select,option:e.dataset.reply}),this.showToast(p("Antwort wird abgespielt: {text}",{text:e.dataset.reply}))}catch{this.showToast(p("Antwort ging nicht"))}return}let n=t.answers?.[Number(e.dataset.answer)];n&&await this.onAction(new CustomEvent("af-action",{detail:{action:n}}))}onCamera(e){return`${this.getAttribute("mode")==="light"?zo(this.theme,n=>!!this.style.getPropertyValue(n)):""}${e===m?"":String(e)}`||m}renderAlarm(){let e=this.alarm;if(!e)return m;let t=this.momentLook(e.ev);return d`<div class="ov alarm${e.ev.camera?" onphoto":""}${t.cls}" style=${e.ev.camera?this.onCamera(t.style):t.style}>
      ${e.ev.camera?d`<af-camera-view .hass=${this.hass} .entity=${e.ev.camera} .fallback=${"shared"} .poster=${this.camPoster.get(e.ev.id)??""} .osd=${`DEMO \xB7 ${e.ev.where.toUpperCase()}`}></af-camera-view>
            ${e.hd?d`<af-camera-view class="hd" .hass=${this.hass} .entity=${e.ev.camera_hd} .fallback=${"retry"} .poster=${""}></af-camera-view>`:m}
            <div class="shade"></div>
            <div class="live"><i></i>${p("Live")}${e.ev.where?` \xB7 ${e.ev.where}`:""}</div>`:d`<div class="plain"></div>`}
      <div class="msg">
        <div class="bell">${pe(e.ev.icon??"bell")}</div>
        <div><h1 class="display">${e.ev.title}</h1><p class="num">${[e.ev.where,W(e.at)].filter(Boolean).join(" \xB7 ")}</p>${this.renderAnswers(e.ev)}</div>
      </div>
      ${!this.viewOnly&&e.ev.camera&&e.ev.camera_hd&&e.ev.camera_hd!==e.ev.camera?d`<button class="ahd" aria-pressed=${e.hd?"true":"false"} aria-label=${p("Kamera in gro\xDF")}>HD</button>`:m}
      ${this.viewOnly?m:d`<button class="aclose">${pe("close")}<span>${p("Schlie\xDFen")}</span></button>`}
      ${this.renderTimer(e,"var(--af-accent)")}
    </div>`}renderPip(){let e=this.pip;if(!e)return m;let t=e.ev,n=e.text!==p("Bewegung erkannt")?`\u201E${e.text}\u201C`:/beweg|motion|mouvement/i.test(t.title)?t.title.includes(t.where)?"":t.where:e.text,r=n?d`<div class="q">${n}</div>`:m,s=t.pip_snooze===!1||this.viewOnly?m:d`<div class="snz">
            <button data-snooze="30">${p("30 min ausblenden")}</button>
            <button data-snooze="60">${p("1 h ausblenden")}</button>
          </div>`,o=t.pip_layout==="video",l=e.full?"camfull":["pip",`pos-${t.pip_position??"bottom-right"}`,t.pip_size?`size-${t.pip_size}`:"",o?"lay-video":"",e.also?"two":""].join(" "),c=e.also?[t,e.also]:[t],h=this.momentLook(t);return d`<div class=${`${l}${e.full&&e.also?" two":""}${h.cls}`} style=${e.full?this.onCamera(h.style):h.style}>
      <div class=${e.also?"v two":"v"}>
        ${c.map(f=>d`<af-camera-view ?contain=${e.full} .hass=${this.hass} .entity=${e.full&&f.camera_hd||f.camera} .poster=${this.camPoster.get(f.id)??""} .osd=${`DEMO \xB7 ${f.title.toUpperCase()}`}></af-camera-view>`)}
        ${e.full?m:d`<div class="live small"><i></i>${p("Live")}</div>`}
        ${!e.full&&o?d`<div class="vt">${pe(t.icon??"cam")}<span>${t.title}</span><span class="tm num">${W(e.at)}</span></div>`:m}
      </div>
      ${e.full?d`<div class="cf-top">
              <div class="live small"><i></i>${p("Live")}</div>
              <div class="cf-t">${pe(t.icon??"cam")}<span>${t.title}</span><span class="tm num">${[t.where,W(e.at)].filter(Boolean).join(" \xB7 ")}</span></div>
              ${this.viewOnly?m:d`<div class="cf-x" title=${p("Schlie\xDFen")}>✕</div>`}
            </div>
            <div class="cf-bottom">${r}${s}${this.viewOnly?m:d`<div class="hint">${p("Tippen zum Schlie\xDFen")}</div>`}</div>`:o?t.pip_snooze===!1?m:d`<div class="m">${s}</div>`:d`<div class="m">
              <div class="r">${pe(t.icon??"cam")}<span>${c.map(f=>f.title).join(" \xB7 ")}</span><span class="tm num">${W(e.at)}</span></div>
              ${r}
              ${s}
            </div>`}
      ${!e.full||e.secs?this.renderTimer(e,"var(--af-accent)"):m}
    </div>`}imageSrc(e){return/^camera\.[\w]+$/.test(e)?String(this.hass?.states[e]?.attributes.entity_picture??""):e}renderNotice(){let e=this.notice;if(!e)return m;let t=[];e.duration&&e.duration>6e4&&t.push([p("Dauer"),Ct(e.duration)]),e.cost!=null&&t.push([p("Kosten"),`${q(e.cost,2)} \u20AC`]);let n=this.momentLook(e.ev),r=this.eventText(e.ev)||[e.ev.where,e.ev.kind==="info"&&e.ev.from?p("fertig um {time}",{time:W(e.at)}):p("seit {time}",{time:W(e.at)})].filter(Boolean).join(" \xB7 "),s=t.length?d`<div class="stats">${t.map(([f,u])=>d`<div><div class="k">${f}</div><div class="val display num">${u}</div></div>`)}</div>`:m,o=e.earlier??[],l=o.length?d`<ul class="stack" aria-label=${p("Au\xDFerdem")}>
          ${o.map(f=>d`<li>${pe(f.ev.icon??"info")}<span>${[f.ev.title,f.ev.where].filter(Boolean).join(" \xB7 ")}</span><time class="num">${W(f.at)}</time></li>`)}
        </ul>`:m,c=e.ev.later!==!1?d`<div class="later" role="group" aria-label=${p("Sp\xE4ter erinnern")}>
            ${this.laterChoices().map(([f,u])=>d`<button class="lbtn" data-later=${f}>${u}</button>`)}
          </div>`:m,h=this.viewOnly?m:d`<button class="pill" data-done="1">${p("Erledigt")}</button>
          ${c}
          ${e.ev.reminder==="off"||this.display?.reminders===!1?m:d`<div class="fine">${p("Ohne \u201EErledigt\u201C bleibt oben rechts eine kleine Erinnerung.")}</div>`}`;if(e.ev.info_layout==="headline"){let f=Math.max(4,(e.ev.title??"").length);return d`<div class="ov notice headline${n.cls}" style=${n.style}>
        <div class="hl" style="--hl-fs:${Math.min(430/f,66/Math.sqrt(f)).toFixed(2)}cqw">
          <h2 class="display" lang=${ke()}>${e.ev.title}</h2>
          <div class="sub">${r}</div>
          ${s}${l}${h}
        </div>
      </div>`}return d`<div class="ov notice${n.cls}" style=${n.style}>
      <div class="box ${o.length?`stacked s${Math.min(2,o.length)}`:""}">
        ${e.ev.image?d`<img class="pic" src=${this.imageSrc(e.ev.image)} alt="" />`:d`<div class="icw">${pe(e.ev.icon??"info")}${o.length?d`<span class="more num">+${o.length}</span>`:m}</div>`}
        <h2 class="display">${e.ev.title}</h2>
        <div class="sub">${r}</div>
        ${s}${l}${h}
      </div>
    </div>`}renderMedia(){let e=this.media;if(!e)return m;if(this.pageById(this.currentPageId)?.widgets.some(g=>g.type==="media"))return m;let t=e.demo??this.hass?.states[e.entity],n=t?.attributes??{},r=n.entity_picture,s=e.ev.where||n.friendly_name||"",o=Number(n.media_duration),l=Number(n.media_position);t?.state==="playing"&&n.media_position_updated_at&&(l+=(Date.now()-new Date(n.media_position_updated_at).getTime())/1e3);let c=e.ev.mini_progress!==!1&&o>0&&Number.isFinite(l)?d`<div class="prog">
            <div class="bar"><i style="transform:scaleX(${Math.min(1,Math.max(0,l/o))})"></i></div>
            <div class="times num tick"><span>${ad(Math.min(l,o))}</span><span>${ad(o)}</span></div>
          </div>`:m,h=he(r??e.key,d`<div class="art" style=${r?`background-image:url('${r}')`:""}>${r?m:pe("music")}</div>`),f=he(e.key,d`<div class="mtext">
        <div class="mlabel">${pe("music")}<span>${t?.state==="paused"?p("Pausiert"):p("L\xE4uft gerade")}${s?` \xB7 ${s}`:""}</span></div>
        <div class="mtitle display">${n.media_title??""}</div>
        ${n.media_artist?d`<div class="martist">${n.media_artist}</div>`:m}
        ${e.style==="fullscreen"&&n.media_album_name&&n.media_album_name!==n.media_title?d`<div class="malbum">${n.media_album_name}</div>`:m}
        ${c}
      </div>`),u=this.momentLook(e.ev);return e.style==="fullscreen"?d`<div class="ov mfull${u.cls}" style=${u.style}>
        <div class="mbg ${r?"":"none"}" style=${r?`background-image:url('${r}')`:""}></div>
        <div class="mveil"></div>
        <div class="mwrap">${h}${f}</div>
      </div>`:d`<div class="mcard ${xs(e.ev)}${u.cls}" style=${u.style}>${e.ev.mini_cover===!1?m:h}${f}</div>`}nowPlaying(){let e=this.findPlaying();return this.miniShown=!!e,e}findPlaying(){if(!(this.fixedPage&&!this.preview))for(let e of this.eventsForDisplay()){if(e.kind!=="media"||e.style!=="mini"||this.night&&!e.at_night||this.inQuiet(e)&&e.quiet_action==="skip"||!Ve(this.hass,e.show_if,{display:this.display?.id,orientation:this.orient}))continue;let t=It(e).map(c=>this.hass?.states[c]).filter(c=>!!c?.attributes.media_title),n=(e.mini_paused??120)*1e3,r=t.find(c=>c.state==="playing"),s=t.find(c=>c.state==="paused"&&Date.now()-new Date(c.last_changed).getTime()<n),o=r??s;if(!o)continue;let l=`${e.id}|${ot(o)}`;if(l!==this.miniKey&&(this.miniKey=l,this.miniSince=Date.now()),!(e.mini_duration&&Date.now()-this.miniSince>e.mini_duration*1e3*this.speed))return{ev:e,s:o}}}renderMini(){if(this.media||this.alarm||this.pip?.full||this.takeover||this.controlOpen)return m;if(this.pageById(this.currentPageId)?.widgets.some(w=>w.type==="media"))return m;let e=this.nowPlaying();if(!e)return m;let{ev:t,s:n}=e,r=n.attributes,s=r.entity_picture,o=t.where||r.friendly_name||"",l=Number(r.media_duration),c=Number(r.media_position);n.state==="playing"&&r.media_position_updated_at&&(c+=(Date.now()-new Date(r.media_position_updated_at).getTime())/1e3);let h=`${r.media_title}|${r.media_artist??""}`,f=t.mini_position??"bottom-right",u=!!this.pip&&(this.pip.ev.pip_position??"bottom-right")===f,g=xs(u?{...t,mini_position:f.startsWith("bottom")?f.replace("bottom","top"):f.replace("top","bottom"),mini_layout:"pill"}:t),b=this.momentLook(t);return he(u,d`<div class="mmini ${n.state} ${g}${b.cls}" style=${b.style} data-entity=${n.entity_id}>
      ${t.mini_cover===!1?m:he(h,d`<div class="art" style=${s?`background-image:url('${s}')`:""}>${s?m:pe("music")}</div>`)}
      ${he(h,d`<div class="mtext">
          <div class="mlabel">${pe("music")}<span>${n.state==="paused"?p("Pausiert"):p("L\xE4uft gerade")}${o?` \xB7 ${o}`:""}</span></div>
          <div class="mtitle display">${r.media_title??""}</div>
          ${r.media_artist?d`<div class="martist">${r.media_artist}</div>`:m}
          ${t.mini_progress!==!1&&l>0&&Number.isFinite(c)?d`<div class="bar"><i style="transform:scaleX(${Math.min(1,Math.max(0,c/l))})"></i></div>`:m}
        </div>`)}
    </div>`)}get viewOnly(){return this.streamMode||this.display?.profile==="tv"}get touchable(){return!this.preview&&!this.streamMode&&this.display?.control?.enabled!==!1}updateShift(){if(!(!!this.display?.oled&&!this.preview)){clearInterval(this.shiftTimer),this.shiftTimer=void 0,(this.shift[0]||this.shift[1])&&(this.shift=[0,0]);return}if(this.shiftTimer)return;let t=()=>{this.shiftStep=(this.shiftStep+1)%8;let n=this.shiftStep/8*2*Math.PI;this.shift=[Math.round(Math.cos(n)*6),Math.round(Math.sin(n)*6)]};t(),this.shiftTimer=window.setInterval(t,18e4)}openMenu(){this.menu=!0,this.touchMenu()}touchMenu(){clearTimeout(this.menuTimer),this.menuTimer=window.setTimeout(()=>this.closeMenu(),1e4)}closeMenu(){clearTimeout(this.menuTimer),this.menu=!1,this.menuPages=!1,this.menuWhy=!1}fully(){return window.fully}async menuAction(e){this.touchMenu();let t=this.fully();switch(e){case"pause":await this.togglePause();break;case"pages":this.menuPages=!0;break;case"why":this.menuWhy=!0,clearTimeout(this.menuTimer),this.menuTimer=window.setTimeout(()=>this.closeMenu(),45e3);break;case"guest":if(this.hass){let n=!this.guest;await this.hass.callWS({type:"ambiframe/guest",on:n}).catch(()=>{}),this.showToast(n?p("G\xE4ste-Modus an \u2013 private Seiten sind ausgeblendet"):p("G\xE4ste-Modus aus"))}break;case"kids":if(this.hass){let n=!this.kids;await this.hass.callWS({type:"ambiframe/kids",on:n}).catch(()=>{}),this.showToast(n?p("Kinder-Modus an"):p("Kinder-Modus aus"))}break;case"next":this.browse(1);break;case"mute":{let n=Date.now()<this.muteUntil;this.muteUntil=n?0:Date.now()+36e5,lt("ambiframe-mute-until",String(this.muteUntil)),this.showToast(n?p("T\xF6ne wieder an"):p("Eine Stunde stumm")),this.requestUpdate();break}case"brighter":case"darker":{let n=Number(t?.getScreenBrightness?.()??150),r=Math.max(5,Math.min(255,Math.round(n+(e==="brighter"?40:-40))));t?.setScreenBrightness?.(r),this.showToast(p("Helligkeit {n} %",{n:Math.round(r/255*100)}));break}case"screen":this.closeMenu(),t?.turnScreenOff?.(!0);break;case"dashboard":this.closeMenu(),this.openControl();break;case"history":this.closeMenu(),this.openHistory(!0);break;case"reload":ec(p("Am Ger\xE4t neu geladen")),location.reload();break;case"edit":location.assign(`${location.pathname}?edit=1`);break}}renderMenu(){if(!this.menu)return m;if(this.menuPages)return this.renderMenuPages();if(this.menuWhy)return this.renderMenuWhy();let e=this.fully(),t=Date.now()<this.muteUntil,n=[["pause",this.paused?"play":"pause",this.paused?p("Weiter abspielen"):p("Anhalten"),!0],["next","forward",p("N\xE4chste Seite"),!0],["pages","page",p("Seite w\xE4hlen"),!this.fixedPage&&!this.night],["why","info",p("Warum diese Seite?"),!0],["guest","person",this.guest?p("G\xE4ste-Modus aus"):p("G\xE4ste-Modus"),!!this.config?.pages.some(r=>r.private)],["kids","person",this.kids?p("Kinder-Modus aus"):p("Kinder-Modus"),!!this.config?.pages.some(r=>r.kids)],["mute",t?"speaker":"mute",t?p("T\xF6ne an"):p("1 Stunde stumm"),!0],["darker","moon",p("Dunkler"),!!e?.setScreenBrightness],["brighter","sun",p("Heller"),!!e?.setScreenBrightness],["screen","moon",p("Bildschirm aus"),!!e?.turnScreenOff],["dashboard","home",p("Dashboard"),this.display?.control?.enabled!==!1],["history","bell",this.loadHistory().length?p("Mitteilungen ({n})",{n:this.history.length}):p("Mitteilungen"),this.display?.history!==!1],["reload","reload",p("Neu laden"),!0],["edit","grid",p("Karte bearbeiten"),this.hasAttribute("in-card")&&!!this.hass?.user?.is_admin]];return d`<div class="qmenu" role="dialog" aria-label=${p("Schnellmen\xFC")}>
      <div class="qhead">
        <span>${this.display?.name??"Ambiframe"}</span>
        <button class="qclose" aria-label=${p("Schlie\xDFen")} @click=${r=>(r.stopPropagation(),this.closeMenu())}>${pe("close")}</button>
      </div>
      <div class="qgrid">
        ${n.filter(([,,,r])=>r).map(([r,s,o])=>d`<button class=${r==="mute"&&t||r==="pause"&&this.paused?"on":""} @click=${l=>(l.stopPropagation(),void this.menuAction(r))}>
              ${pe(s)}<span>${o}</span>
            </button>`)}
      </div>
    </div>`}renderMenuWhy(){let[e,...t]=this.explain();return d`<div class="qmenu" role="dialog" aria-label=${p("Warum diese Seite?")}>
      <div class="qhead">
        <button class="qclose" aria-label=${p("Zur\xFCck")} @click=${n=>(n.stopPropagation(),this.touchMenu(),this.menuWhy=!1)}>${pe("back")}</button>
        <span>${p("Warum diese Seite?")}</span>
        <button class="qclose" aria-label=${p("Schlie\xDFen")} @click=${n=>(n.stopPropagation(),this.closeMenu())}>${pe("close")}</button>
      </div>
      <div class="qwhy">
        <p class="lead">${e}</p>
        ${t.length?d`<ul>${t.map(n=>d`<li>${n}</li>`)}</ul>`:m}
      </div>
    </div>`}renderMenuPages(){let t=[...new Set((this.display?.playlist??[]).map(r=>r.page))].map(r=>this.pageById(r)).filter(r=>!!r&&this.pageAllowed(r)),n=this.currentPageId;return d`<div class="qmenu" role="dialog" aria-label=${p("Seite w\xE4hlen")}>
      <div class="qhead">
        <button class="qclose" aria-label=${p("Zur\xFCck")} @click=${r=>(r.stopPropagation(),this.touchMenu(),this.menuPages=!1)}>${pe("back")}</button>
        <span>${p("Seite w\xE4hlen")}</span>
        <button class="qclose" aria-label=${p("Schlie\xDFen")} @click=${r=>(r.stopPropagation(),this.closeMenu())}>${pe("close")}</button>
      </div>
      <div class="qpages" @scroll=${()=>this.touchMenu()}>
        ${t.map(r=>d`<button class=${r.id===n?"on":""} @click=${s=>(s.stopPropagation(),this.closeMenu(),this.showPage(r.id))}>${r.name}</button>`)}
      </div>
    </div>`}renderNav(){let e=this.display;if(!(e?.nav??e?.control?.enabled!==!1)||this.streamMode||this.preview||this.fixedPage||this.night||this.takeover)return m;if(this.alarm||this.controlOpen||this.popup||this.tickerDetail||this.ask||this.media?.style==="fullscreen")return m;let n=(r,s)=>{r.stopPropagation(),this.browse(s)};return d`<button class="nav prev" aria-label=${p("Vorherige Seite")} @click=${r=>n(r,-1)}>${pe("back")}</button>
      <button class="nav next" aria-label=${p("N\xE4chste Seite")} @click=${r=>n(r,1)}>${pe("forward")}</button>`}renderControl(){if(!this.controlOpen)return m;let e=!!(this.alarm||this.notice||this.pip);return d`<div class="ov control ${e?"covered":""}">
      <iframe src=${this.display?.control.dashboard||"/"} title="Home Assistant" @load=${this.onFrameLoad}></iframe>
      <div class="back" @click=${()=>this.closeControl()}>${pe("back")}${p("Zur\xFCck zu Ambiframe")} <span class="num tick">· ${this.controlLeft} s</span></div>
    </div>`}render(){if(!this.config||!this.display)return d`<div class="empty">${p("Kein Display konfiguriert")}</div>`;let e=this.grid;return d`<div
      class="stage ${this.dimming?"dim":""} ${this.offlineShown?"offline":""} ${this.touched?"touched":""}"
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
      ${Gt(this.layers,t=>t.key,t=>d`<af-page
            class="layer t-${t.trans.type} ${t.leaving?"out":""} ${t.back?"back":""} ${t.keep?"keep":""}"
            .keep=${t.keep}
            style="--t:${t.trans.duration}s;--af-motion-delay:${t.delay}s"
            .motionAt=${t.at}
            .hass=${this.viewHass}
            .page=${t.page}
            .ctx=${this.ctx}
            .photo=${t.photo}
            .grid=${e}
            .far=${this.farView&&this.near!==t.key}
            .orientation=${this.orient}
          ></af-page>`)}
      ${this.dusk?d`<div class="dusk" style="opacity:${(this.dusk*.16).toFixed(3)}"></div>`:m}
      ${this.renderChips()} ${this.renderBadge()} ${this.dock.render()}
      ${this.renderEffect()} ${this.renderMini()} ${this.renderMedia()} ${this.renderPip()} ${this.renderPopup()} ${this.renderTickerDetail()} ${this.renderNotice()} ${this.renderAlarm()}
      ${this.renderAsk()} ${this.renderToast()} ${this.renderNav()} ${this.renderMenu()} ${this.renderHistory()}
      ${this.offlineShown?d`<div class="offline-note" role="status">${pe("wifi")}<span>${p("Keine Verbindung zu Home Assistant")} · ${p("Stand {time}",{time:W(new Date(this.offlineSince))})}</span></div>`:m}
      <div class="dimmer" style="opacity:${this.shade()}"></div>
    </div>
    ${this.renderControl()}`}};pa.properties={hass:{attribute:!1},config:{attribute:!1,noAccessor:!0},displayId:{attribute:"display-id"},streamMode:{type:Boolean,attribute:"stream-mode"},shift:{state:!0},preview:{type:Boolean},still:{type:Boolean},eink:{type:Boolean,reflect:!0},fixedPage:{attribute:!1},speed:{type:Number},theme:{reflect:!0},mode:{reflect:!0},modeOverride:{attribute:!1},orient:{reflect:!0},forceOrientation:{attribute:!1},grid:{state:!0},evening:{type:Boolean,reflect:!0},dimming:{state:!0},resting:{state:!0},level:{state:!0},offlineShown:{state:!0},layers:{state:!0},near:{state:!0},alarm:{state:!0},pip:{state:!0},notice:{state:!0},media:{state:!0},chips:{state:!0},chipsOpen:{state:!0},historyOpen:{state:!0},historyFilter:{state:!0},controlOpen:{state:!0},controlLeft:{state:!0},popup:{state:!0},tickerDetail:{state:!0},ask:{state:!0},menu:{state:!0},menuPages:{state:!0},menuWhy:{state:!0},toast:{state:!0},scale:{state:!0},night:{state:!0}},pa.VIDEO_MAX_MS=5*6e4,pa.styles=[So,_o,Sa,Vc,P`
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
        /* Momente (Kamera-Bild-im-Bild, Musik-Karte, Hinweis) als eine Familie: Ecken folgen dem Stil */
        --af-moment-radius: min(var(--af-card-radius, 30px), 32px);
        --af-moment-shadow: var(--af-panel-shadow, var(--af-shadow));
        /* Knöpfe eckig wie die Karten: ab etwa 20 px Eckenradius werden sie zur Pille */
        --af-btn-radius: calc(var(--af-card-radius, 30px) * 1.3);
        --af-moment-pad: 26px;
        --af-moment-label: calc(15px * var(--af-fs, 1));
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
      /* Abend fließend: warmer Schleier, der dem Sonnenstand folgt (über den Seiten, unter allen Einblendungen) */
      .dusk {
        position: absolute;
        inset: 0;
        pointer-events: none;
        background: #ff8a2a;
        mix-blend-mode: multiply;
        transition: opacity 120s linear;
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
        font-variant-numeric: lining-nums;
        font-size-adjust: var(--af-text-adjust, none);
        overflow: hidden;
        -webkit-font-smoothing: antialiased;
      }
      .display {
        font-family: var(--af-display);
        font-size-adjust: none;
        font-variation-settings: var(--af-display-axes, normal);
        font-weight: calc(var(--af-clock-weight) + var(--af-clock-weight-shift, 0));
        letter-spacing: var(--af-clock-track);
      }
      .tick {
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
      /* Raumlicht und Ruhen: Schwarz über allem, weich – Tippen geht hindurch */
      .dimmer {
        position: absolute;
        inset: 0;
        background: #000;
        pointer-events: none;
        z-index: 9000;
        transition: opacity 6s ease;
      }
      /* Ohne Verbindung zu HA: Kacheln gedämpft, ein ruhiger Hinweis unten */
      .stage.offline af-page {
        filter: saturate(0.3) brightness(0.86);
        transition: filter 2s ease;
      }
      .offline-note {
        position: absolute;
        left: 50%;
        bottom: 34px;
        translate: -50% 0;
        z-index: 8000;
        display: flex;
        align-items: center;
        gap: 10px;
        padding: 10px 18px;
        border-radius: 999px;
        font-size: calc(15px * var(--af-fs, 1));
        color: var(--af-ink-2);
        background: color-mix(in srgb, var(--af-bg, #000) 82%, transparent);
        border: 1px solid var(--af-line);
        animation: m-fade 1.2s ease both;
      }
      .offline-note .ic {
        width: 18px;
        height: 18px;
        opacity: 0.8;
      }
      .ov.notice .box .pic {
        width: min(100%, 440px);
        max-height: 46cqh;
        object-fit: cover;
        border-radius: calc(var(--af-radius, 18px) * 0.7);
        margin: 0 auto 14px;
        display: block;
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
        /* ohne Ziel springt es: „none“ lässt sich nicht überblenden */
        to {
          clip-path: inset(0);
        }
      }
      @keyframes curtain-in-back {
        from {
          clip-path: inset(0 0 0 100%);
        }
        /* ohne Ziel springt es: „none“ lässt sich nicht überblenden */
        to {
          clip-path: inset(0);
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
      /* Momente mit eigenem Erscheinen (design.moments / Ereignis): sanft statt plötzlich */
      .m-in:is(.m-fade, .m-soft, .m-rise, .m-zoom, .m-t-rise, .m-t-fade, .m-t-ink, .m-t-lens, .m-t-flap, .m-t-glow, .m-t-type, .m-t-pixel, .m-t-pop, .m-t-unfold, .m-t-wipe) {
        animation: var(--m-anim) var(--m-in, var(--m-def, 0.8s)) var(--m-ease, var(--af-ease-soft, ease)) backwards !important;
      }
      /* Erscheinen je Stil (nichts eingestellt): eigene Bewegung, eigene Grunddauer */
      .m-t-rise {
        --m-anim: m-t-rise;
        --m-def: 0.9s;
      }
      .m-t-fade {
        --m-anim: m-fade;
        --m-def: 0.6s;
      }
      .m-t-ink {
        --m-anim: m-t-ink;
        --m-def: 1.4s;
      }
      .m-t-lens {
        --m-anim: m-t-lens;
        --m-def: 1s;
        --m-ease: cubic-bezier(0.2, 0.9, 0.25, 1.05);
      }
      .m-t-flap {
        --m-anim: m-t-flap;
        --m-def: 0.7s;
        --m-ease: cubic-bezier(0.5, 0, 0.2, 1.25);
        transform-origin: 50% 0;
      }
      .m-t-glow {
        --m-anim: m-t-glow;
        --m-def: 1.1s;
        --m-ease: linear;
      }
      .m-t-type {
        --m-anim: m-t-type;
        --m-def: 0.7s;
        --m-ease: steps(14, end);
      }
      .m-t-pixel {
        --m-anim: m-t-pixel;
        --m-def: 0.6s;
        --m-ease: steps(6, end);
      }
      .m-t-pop {
        --m-anim: m-t-pop;
        --m-def: 0.8s;
        --m-ease: cubic-bezier(0.34, 1.56, 0.64, 1);
      }
      .m-t-unfold {
        --m-anim: m-t-unfold;
        --m-def: 1.1s;
        --m-ease: var(--af-ease-io, ease-in-out);
      }
      .m-t-wipe {
        --m-anim: m-t-wipe;
        --m-def: 0.7s;
        --m-ease: cubic-bezier(0.7, 0, 0.2, 1);
      }
      @keyframes m-t-rise {
        from {
          opacity: 0;
          transform: translateY(24px);
        }
      }
      @keyframes m-t-ink {
        from {
          opacity: 0;
          filter: blur(8px);
        }
        40% {
          opacity: 0.5;
        }
      }
      @keyframes m-t-lens {
        from {
          opacity: 0;
          transform: scale(0.92);
          filter: blur(12px) saturate(1.6);
        }
      }
      @keyframes m-t-flap {
        from {
          opacity: 0;
          transform: perspective(900px) rotateX(-88deg);
        }
        30% {
          opacity: 1;
        }
      }
      @keyframes m-t-glow {
        0% {
          opacity: 0;
          filter: brightness(2.2) blur(2px);
        }
        12% {
          opacity: 0.85;
        }
        20% {
          opacity: 0.2;
        }
        34% {
          opacity: 1;
        }
        44% {
          opacity: 0.55;
        }
        60% {
          opacity: 1;
          filter: brightness(1.4) blur(0.5px);
        }
      }
      @keyframes m-t-type {
        from {
          clip-path: inset(0 100% 0 0);
        }
        to {
          clip-path: inset(0 0 0 0);
        }
      }
      @keyframes m-t-pixel {
        from {
          opacity: 0;
          clip-path: inset(46% 46% 46% 46%);
        }
        20% {
          opacity: 1;
        }
        to {
          clip-path: inset(0 0 0 0);
        }
      }
      @keyframes m-t-pop {
        from {
          opacity: 0;
          transform: scale(0.6) rotate(-3deg);
        }
        50% {
          opacity: 1;
        }
      }
      @keyframes m-t-unfold {
        from {
          opacity: 0;
          clip-path: inset(0 50% 0 50%);
        }
        45% {
          opacity: 1;
        }
        to {
          clip-path: inset(0 0 0 0);
        }
      }
      @keyframes m-t-wipe {
        from {
          clip-path: inset(0 100% 0 0);
        }
        to {
          clip-path: inset(0 0 0 0);
        }
      }
      .m-fade {
        --m-anim: m-fade;
      }
      .m-soft {
        --m-anim: m-soft;
      }
      .m-rise {
        --m-anim: m-rise;
      }
      .m-zoom {
        --m-anim: m-zoom;
      }
      .m-in.m-none {
        animation: none !important;
      }
      .m-in.m-in.m-in.leaving {
        animation: ov-out var(--m-out, 0.4s) var(--af-ease-soft, ease) forwards !important;
      }
      @keyframes m-fade {
        from {
          opacity: 0;
        }
      }
      @keyframes m-soft {
        from {
          opacity: 0;
          filter: blur(14px);
          transform: scale(1.02);
        }
      }
      @keyframes m-rise {
        from {
          opacity: 0;
          transform: translateY(48px);
        }
      }
      @keyframes m-zoom {
        from {
          opacity: 0;
          transform: scale(0.9);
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
        background: linear-gradient(var(--af-panel), var(--af-panel)), var(--af-panel-base, transparent);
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
        padding: 5px 12px 5px 10px;
        border: 0;
        border-radius: 999px;
        background: var(--af-chip);
        color: var(--af-ink);
        font: 600 17px / 1 var(--af-sans);
        -webkit-backdrop-filter: blur(16px);
        backdrop-filter: blur(16px);
      }
      /* oben im Rand, damit Seitentitel und Uhr frei bleiben */
      .hbadge.top-left {
        top: 4px;
        left: 40px;
      }
      .hbadge.top-right {
        top: 4px;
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
        color: #fff;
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
        background: linear-gradient(var(--af-panel), var(--af-panel)), var(--af-panel-base, transparent);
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
      .qwhy {
        max-width: 620px;
        max-height: min(560px, 62vh);
        overflow-y: auto;
        overscroll-behavior: contain;
        font-size: calc(17px * var(--af-fs, 1));
        line-height: 1.45;
      }
      .qwhy .lead {
        margin: 0 0 12px;
        font-size: 1.15em;
        color: var(--af-ink);
      }
      .qwhy ul {
        margin: 0;
        padding: 0;
        list-style: none;
        display: grid;
        gap: 8px;
        color: var(--af-ink-2);
      }
      .qwhy li {
        padding-left: 14px;
        border-left: 2px solid var(--af-line);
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
        color: var(--af-accent-text);
      }
      .qclose {
        width: 40px;
        height: 40px;
        display: grid;
        place-items: center;
        padding: 0;
        font-size: 20px;
      }
      :host([orient="portrait"]) {
        --af-side-pad: 0px;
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
        background: linear-gradient(var(--af-panel), var(--af-panel)), var(--af-panel-base, transparent);
        color: var(--af-ink);
        font-size: 20px;
        /* in Ruhe kaum da, nach jeder Berührung einige Sekunden deutlich */
        opacity: 0.12;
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
      .stage.touched .nav {
        opacity: 0.6;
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
        /* dunkle Pille über dem Kamerabild: helle Schrift auch im hellen Modus */
        color: #fff;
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
      /* Das scharfe Bild erscheint erst, wenn es läuft – bis dahin bleibt das schnelle darunter sichtbar */
      .alarm af-camera-view.hd {
        animation: none;
      }
      .alarm af-camera-view.hd:not([streaming]) {
        opacity: 0;
      }
      @keyframes cam-in {
        from {
          transform: scale(1.05);
        }
      }
      .alarm .plain {
        position: absolute;
        inset: 0;
        background: radial-gradient(ellipse 70% 60% at 30% 70%, var(--af-accent-soft), transparent 70%), var(--af-bg);
      }
      .alarm .shade {
        position: absolute;
        inset: 0;
        background: linear-gradient(to top, color-mix(in srgb, var(--af-bg) 92%, transparent), transparent 52%), linear-gradient(to bottom, color-mix(in srgb, var(--af-bg) 55%, transparent), transparent 22%);
      }
      .msg {
        position: absolute;
        left: 64px;
        right: 64px;
        bottom: 66px;
        display: flex;
        align-items: center;
        gap: 34px;
      }
      .msg > :last-child {
        flex: 1;
        min-width: 0;
      }
      .bell {
        position: relative;
        width: 96px;
        height: 96px;
        border-radius: min(50%, calc(var(--af-card-radius, 30px) * 3));
        background: var(--af-accent);
        color: var(--af-bg);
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
        border-radius: inherit;
        border: 2px solid var(--af-accent);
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
      /* über dem Kamerabild: helle Schrift auch im hellen Modus (Farbe sonst von der Bühne geerbt) */
      .alarm.onphoto {
        color: var(--af-ink);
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
        border-radius: min(var(--af-btn-radius), 30px);
        border: 1px solid color-mix(in srgb, var(--af-accent) 55%, transparent);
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
      .alarm .ahd {
        right: 48px;
        top: 116px;
        font-weight: 600;
      }
      .alarm .ahd[aria-pressed="true"] {
        color: var(--af-bg);
      }
      .alarm .aclose {
        right: 48px;
        top: 40px;
      }
      .alarm :is(.aclose, .ahd) {
        position: absolute;
        display: inline-flex;
        align-items: center;
        gap: 10px;
        min-height: 60px;
        padding: 0 26px 0 20px;
        border-radius: min(var(--af-btn-radius), 30px);
        border: 1px solid color-mix(in srgb, var(--af-accent) 55%, transparent);
        background: color-mix(in srgb, var(--af-bg) 60%, transparent);
        backdrop-filter: blur(12px);
        color: var(--af-ink);
        font: inherit;
        font-size: calc(20px * var(--af-fs, 1));
        cursor: pointer;
      }
      .camfull .live,
      .alarm.onphoto :is(.live, .aclose, .ahd, .answers button) {
        background: color-mix(in srgb, var(--af-bg) 72%, transparent);
      }
      .alarm .ahd[aria-pressed="true"],
      .alarm.onphoto .ahd[aria-pressed="true"] {
        background: var(--af-accent);
      }

      /* Waagerechtes Wischen gehört der Einblendung (wegwischen), senkrecht bleibt dem Browser */
      .pip,
      .mcard,
      .chip,
      .ov.notice .box,
      .ov.notice .hl,
      .ov.alarm {
        touch-action: pan-y;
      }
      :is(.pip, .camfull) .snz {
        display: flex;
        gap: 8px;
        margin-top: 8px;
      }
      :is(.pip, .camfull) .snz button {
        font: inherit;
        font-size: calc(17px * var(--af-fs, 1));
        min-height: 48px;
        padding: 0 18px;
        border-radius: min(var(--af-btn-radius), 24px);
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
        border-radius: var(--af-moment-radius);
        overflow: hidden;
        /* Fläche deckend: sonst scheinen Zahlen der Seite durch den Text */
        background: linear-gradient(var(--af-panel), var(--af-panel)), var(--af-bg);
        border: var(--af-panel-border, 1px solid var(--af-line));
        box-shadow: var(--af-moment-shadow);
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
        padding: 20px var(--af-moment-pad) var(--af-moment-pad);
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
        font-size: var(--af-moment-label);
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
        background: linear-gradient(color-mix(in srgb, var(--af-bg) 70%, transparent), transparent);
      }
      .cf-bottom {
        bottom: 0;
        padding-top: 60px;
        background: linear-gradient(transparent, color-mix(in srgb, var(--af-bg) 85%, transparent));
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
        border-radius: min(var(--af-btn-radius), 50%);
        border: 1px solid color-mix(in srgb, var(--af-accent) 55%, transparent);
        display: grid;
        place-items: center;
        font-size: 24px;
        background: color-mix(in srgb, var(--af-bg) 72%, transparent);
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
      /* Vollbild: Knöpfe als dunkles Glas über dem Kamerabild – helle Schrift auch im hellen Modus */
      .camfull .snz button {
        background: color-mix(in srgb, var(--af-bg) 72%, transparent);
        border-color: color-mix(in srgb, var(--af-accent) 55%, transparent);
        color: #fff;
        backdrop-filter: blur(10px);
        -webkit-backdrop-filter: blur(10px);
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
        background: linear-gradient(var(--af-panel), var(--af-panel)), var(--af-panel-base, transparent);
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
        border-radius: var(--af-btn-radius);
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
        padding: calc(var(--af-moment-pad) * 2) calc(var(--af-moment-pad) * 2) calc(var(--af-moment-pad) * 1.6);
        border-radius: var(--af-moment-radius);
        background: linear-gradient(var(--af-panel), var(--af-panel)), var(--af-panel-base, transparent);
        border: var(--af-panel-border, 1px solid var(--af-line));
        box-shadow: var(--af-moment-shadow);
        text-align: center;
        animation: box-in 0.6s var(--af-ease) backwards;
      }
      @keyframes box-in {
        from {
          transform: translateY(18px) scale(0.98);
        }
      }
      /* Gestapelte Hinweise: Kartenkanten darunter, „+N“ am Symbol, die übrigen als ruhige Zeilen */
      .box.stacked {
        box-shadow:
          0 14px 0 -7px color-mix(in srgb, var(--af-panel-base, var(--af-panel)) 82%, transparent),
          var(--af-moment-shadow);
      }
      .box.stacked.s2 {
        box-shadow:
          0 14px 0 -7px color-mix(in srgb, var(--af-panel-base, var(--af-panel)) 82%, transparent),
          0 28px 0 -14px color-mix(in srgb, var(--af-panel-base, var(--af-panel)) 60%, transparent),
          var(--af-moment-shadow);
      }
      .icw .more {
        position: absolute;
        right: -6px;
        top: -4px;
        min-width: 40px;
        height: 40px;
        padding: 0 8px;
        border-radius: 20px;
        display: grid;
        place-items: center;
        font-size: 19px;
        font-weight: 600;
        color: #fff;
        background: var(--af-accent);
        box-shadow: 0 0 0 4px var(--af-panel-base, var(--af-panel));
      }
      .stack {
        list-style: none;
        margin: 22px 0 0;
        padding: 14px 0 0;
        border-top: 1px solid var(--af-line);
        display: grid;
        gap: 10px;
        text-align: left;
      }
      .stack li {
        display: grid;
        grid-template-columns: 28px 1fr auto;
        align-items: center;
        gap: 12px;
        font-size: 21px;
        color: var(--af-ink-2);
        animation: box-in 0.5s var(--af-ease) backwards;
      }
      .stack li svg {
        width: 26px;
        height: 26px;
        color: var(--af-accent);
      }
      .stack li span {
        overflow: hidden;
        white-space: nowrap;
        text-overflow: ellipsis;
        color: var(--af-ink);
      }
      .stack time {
        color: var(--af-ink-3, var(--af-ink-2));
      }
      .icw {
        position: relative;
        width: 112px;
        height: 112px;
        margin: 0 auto;
        border-radius: min(50%, calc(var(--af-card-radius, 30px) * 3));
        display: grid;
        place-items: center;
        background: var(--af-accent-soft);
        color: var(--af-accent);
        font-size: 56px;
      }
      /* Das Zeichen trägt das Motiv der Fernansicht (COMPOSITION), damit auch der Hinweis nach dem Stil aussieht */
      :host(:is([theme="bauhaus"], [theme="wohnapp"], [theme="swiss"], [theme="analog"], [theme="verspielt"], [theme="boho"], [theme="bilderbuch"])) .icw {
        background: var(--af-accent);
        color: var(--af-on-accent, #fff);
      }
      :host([theme="bauhaus"]) .icw {
        border-radius: 50%;
      }
      :host([theme="verspielt"]) .icw {
        width: 150px;
        border-radius: 999px;
        color: var(--af-pill-ink, #2a1b3d);
      }
      :host([theme="boho"]) .icw {
        height: 130px;
        border-radius: 999px 999px 10px 10px;
        color: var(--af-bg);
        box-shadow: inset 0 0 0 6px var(--af-accent), inset 0 0 0 7px color-mix(in srgb, var(--af-bg) 55%, transparent);
      }
      :host([theme="bilderbuch"]) .icw {
        border-radius: 56% 44% 48% 52% / 50% 56% 44% 50%;
        border: var(--af-card-border, 0);
        color: var(--af-card);
      }
      :host([theme="leitsystem"]) .icw {
        background: #ffc400;
        color: #141414;
      }
      :host(:is([theme="klartext"], [theme="eink"])) .icw {
        background: var(--af-ink);
        color: var(--af-bg);
      }
      :host([theme="softui"]) .icw {
        border-radius: 28%;
        background: var(--af-bg);
        box-shadow: inset 6px 6px 14px var(--af-well-dark, rgba(0, 0, 0, 0.4)), inset -6px -6px 14px var(--af-well-light, rgba(255, 255, 255, 0.07));
      }
      :host([theme="galerie"]) .icw {
        border-radius: 0;
        border: 6px solid color-mix(in srgb, var(--af-ink) 82%, var(--af-bg));
        background: var(--af-bg);
        font-size: 48px;
      }
      :host(:is([theme="artdeco"], [theme="lobby"], [theme="landhaus"], [theme="aurora"], [theme="papier"])) .icw {
        border-radius: 50%;
        background: none;
        border: 1px solid var(--af-accent);
      }
      :host([theme="fallblatt"]) .icw {
        border-radius: 10px;
        color: var(--af-flap-ink);
        background: linear-gradient(transparent calc(50% - 1px), rgba(0, 0, 0, 0.72) 0 calc(50% + 2px), transparent 0), var(--af-flap-bg);
      }
      :host([theme="roehre"]) .icw {
        width: 96px;
        height: 130px;
        border-radius: 34px 34px 8px 8px;
        border: 1px solid color-mix(in srgb, var(--af-accent) 34%, transparent);
        background: radial-gradient(75% 55% at 50% 52%, color-mix(in srgb, var(--af-accent) 26%, transparent), transparent);
      }
      :host(:is([theme="terminal"], [theme="arcade"])) .icw {
        background: none;
        border: 3px solid var(--af-accent);
      }
      :host([theme="japandi"]) .icw {
        width: 132px;
        height: 132px;
        background: none;
        color: var(--af-ink);
      }
      :host([theme="japandi"]) .icw::before {
        content: "";
        position: absolute;
        inset: 0;
        background: var(--af-ink);
        opacity: 0.82;
        -webkit-mask: ${Ce(mt)} center / contain no-repeat;
        mask: ${Ce(mt)} center / contain no-repeat;
      }
      :host([theme="cockpit"]) .icw {
        width: 132px;
        height: 132px;
        border-radius: 50%;
        background: none;
      }
      :host([theme="cockpit"]) .icw::before {
        content: "";
        position: absolute;
        inset: 0;
        background: repeating-conic-gradient(from 239deg, var(--af-ink) 0 2deg, transparent 2deg 24deg);
        -webkit-mask: radial-gradient(closest-side, transparent 88%, #000 89%);
        mask: radial-gradient(closest-side, transparent 88%, #000 89%);
        clip-path: inset(0 0 24% 0);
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
        font-size: var(--af-moment-label);
        letter-spacing: 0.14em;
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
        border: 0;
        border-radius: var(--af-btn-radius);
        font-family: inherit;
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
      /* „Später erinnern“: leiser als „Erledigt“ – Umriss statt Fläche */
      .later {
        display: flex;
        flex-wrap: wrap;
        justify-content: center;
        gap: 10px;
        margin-top: 16px;
      }
      .notice.headline .later {
        justify-content: flex-start;
      }
      .lbtn {
        padding: 12px 22px;
        border-radius: var(--af-btn-radius);
        border: 1px solid var(--af-line);
        background: none;
        color: var(--af-ink-2);
        font: inherit;
        font-size: calc(16px * var(--af-fs, 1));
        cursor: pointer;
      }
      /* Hinweis als Schlagzeile: keine Karte, Titel riesig über die Seite, Seite dahinter dunkel und unscharf */
      .notice.headline {
        container-type: size;
        place-items: center start;
        background: color-mix(in srgb, var(--af-bg) 82%, transparent);
        backdrop-filter: blur(44px) saturate(0.9);
        -webkit-backdrop-filter: blur(44px) saturate(0.9);
      }
      .notice.headline .hl {
        box-sizing: border-box;
        width: 100%;
        padding: 0 7cqw;
        animation: box-in 0.8s var(--af-ease) backwards;
      }
      .notice.headline h2 {
        margin: 0;
        font-size: min(24cqh, var(--hl-fs, 10cqw));
        line-height: 0.98;
        hyphens: auto;
        -webkit-hyphens: auto;
        overflow-wrap: break-word;
        display: -webkit-box;
        -webkit-line-clamp: 3;
        -webkit-box-orient: vertical;
        overflow: hidden;
      }
      .notice.headline .sub {
        font-size: calc(26px * var(--af-fs, 1));
        color: var(--af-ink-2);
        margin-top: 0.9em;
      }
      .notice.headline .stats {
        justify-content: flex-start;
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
        padding: 22px var(--af-moment-pad) 22px 22px;
        border-radius: var(--af-moment-radius);
        background: linear-gradient(var(--af-panel), var(--af-panel)), var(--af-panel-base, transparent);
        border: var(--af-panel-border, 1px solid var(--af-line));
        box-shadow: var(--af-moment-shadow);
        backdrop-filter: blur(24px) saturate(1.2);
        -webkit-backdrop-filter: blur(24px) saturate(1.2);
        animation: pip-in 0.75s var(--af-ease) backwards;
        cursor: pointer;
      }
      .art {
        flex: none;
        width: 176px;
        height: 176px;
        border-radius: calc(var(--af-moment-radius) * 0.6);
        background-color: var(--af-surface);
        background-image: radial-gradient(circle at 30% 25%, var(--af-accent-soft), transparent 70%);
        background-position: center;
        background-size: cover;
        background-repeat: no-repeat;
        border: 1px solid var(--af-line);
        display: grid;
        place-items: center;
        color: var(--af-accent-text);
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
        border-radius: calc(var(--af-moment-radius) * 0.75);
        background: linear-gradient(var(--af-panel), var(--af-panel)), var(--af-panel-base, transparent);
        border: var(--af-panel-border, 1px solid var(--af-line));
        box-shadow: var(--af-moment-shadow);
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
        border-radius: calc(var(--af-moment-radius) * 0.65);
        animation-name: ov-in;
      }
      :is(.mmini, .mcard).lay-bar .art {
        width: 64px;
        height: 64px;
        border-radius: calc(var(--af-moment-radius) * 0.4);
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
        background: color-mix(in srgb, var(--af-panel-base, var(--af-panel)) 58%, transparent);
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
        border-radius: calc(var(--af-moment-radius) * 0.45);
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
        font-size: var(--af-moment-label);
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
        border-radius: var(--af-moment-radius);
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
      /* nur der Knopf: „back“ tragen auch zurückgeblätterte Seiten (.layer.back) */
      .control .back {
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
      .control .back span {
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
        /* Momente: nur überblenden, ohne Bewegung und Unschärfe */
        .m-in:is(.m-soft, .m-rise, .m-zoom, .m-t-rise, .m-t-ink, .m-t-lens, .m-t-flap, .m-t-glow, .m-t-type, .m-t-pixel, .m-t-pop, .m-t-unfold, .m-t-wipe) {
          --m-anim: m-fade;
          --m-ease: ease;
        }
        .pip,
        .mcard,
        .mbg,
        .art,
        .box,
        .notice.headline .hl,
        .alarm af-camera-view,
        .bell::before,
        .bell::after,
        .live i {
          animation-duration: 0.01s;
        }
      }
    `];var ks=pa;F("af-display",ks);export{li as a,K as b,Of as c,ke as d,Jn as e,Ff as f,Ls as g,re as h,p as i,P as j,d as k,z as l,Kf as m,m as n,$e as o,he as p,Qe as q,le as r,xm as s,qe as t,Ae as u,j as v,br as w,Fe as x,ho as y,$a as z,Ma as A,Tm as B,vo as C,zm as D,ko as E,$o as F,Mo as G,wi as H,zo as I,_o as J,_m as K,Sa as L,jd as M,Et as N,et as O,Ve as P,xe as Q,Bo as R,zr as S,F as T,Gt as U,Hp as V,Il as W,Qt as X,xt as Y,Jt as Z,Vl as _,Ql as $,Wa as aa,ec as ba,ih as ca,hg as da,fg as ea,nh as fa,mg as ga,Mg as ha,Zo as ia,a1 as ja,wh as ka,Tc as la,Fb as ma,Kn as na,Fc as oa,Xb as pa,Qb as qa,ps as ra,Wb as sa,ds as ta,Nc as ua,Ub as va,jb as wa,pf as xa,Oc as ya};
