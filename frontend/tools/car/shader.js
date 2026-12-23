// Modell: x nach vorn, z nach oben, y zur Seite (Meter). Profile kommen als Abstandsfelder aus Kurven.
export const X0=-2.9,X1=2.7,Z0=-0.2,Z1=2.0,TW=1400,TH=550;
const spline=(P,closed,n=14)=>{const o=[],L=P.length,g=(i)=>closed?P[(i+L)%L]:P[Math.max(0,Math.min(L-1,i))];
  for(let i=0;i<(closed?L:L-1);i++){const a=g(i-1),b=g(i),c=g(i+1),d=g(i+2);
    if(b[2]&&c[2]){o.push(b);continue}
    const t=(p,q)=>Math.max(1e-4,Math.hypot(p[0]-q[0],p[1]-q[1])**.5);const t0=0,t1=t0+t(a,b),t2=t1+t(b,c),t3=t2+t(c,d);
    for(let k=0;k<n;k++){const s=t1+(t2-t1)*k/n;const r=[0,1].map(m=>{const A1=((t1-s)*a[m]+(s-t0)*b[m])/(t1-t0),A2=((t2-s)*b[m]+(s-t1)*c[m])/(t2-t1),A3=((t3-s)*c[m]+(s-t2)*d[m])/(t3-t2);const B1=((t2-s)*A1+(s-t0)*A2)/(t2-t0),B2=((t3-s)*A2+(s-t1)*A3)/(t3-t1);return((t2-s)*B1+(s-t1)*B2)/(t2-t1)});o.push(r)}}
  return o};
// drittes Feld 1 = gerade Kante zum nächsten Punkt
export const SIDE=[[2.285,.62],[2.275,.73],[2.215,.825],[2.04,.90],[1.76,.975],[1.42,1.04],[1.14,1.09],[.95,1.135],[.72,1.265],[.45,1.42],[.15,1.555],[-.16,1.64],[-.50,1.672],[-.85,1.655],[-1.20,1.595],[-1.55,1.495],[-1.88,1.365],[-2.10,1.265],[-2.26,1.19],[-2.35,1.13],[-2.335,1.04],[-2.36,.86],[-2.40,.72],[-2.40,.52],[-2.34,.34],[-2.2,.235],[-1.9,.20],[0,.185],[1.7,.185],[2.05,.20],[2.2,.27],[2.262,.40]];
export const DLO=[[.83,1.09],[.62,1.225],[.38,1.36],[.12,1.475],[-.18,1.552],[-.5,1.58],[-.85,1.562],[-1.2,1.497],[-1.5,1.41],[-1.74,1.31],[-1.83,1.245],[-1.77,1.20],[-1.4,1.16],[-.8,1.11],[0,1.06],[.5,1.035],[.77,1.035]];
export const DOORF=[[.90,.99],[.80,1.11],[.49,1.295],[.14,1.465],[-.18,1.558],[-.27,1.55],[-.285,1.2],[-.29,.8],[-.29,.42],[-.24,.335],[.0,.325],[.6,.325],[.85,.335],[.93,.42],[.955,.65],[.945,.85]];
export const DOORR=[[-.30,1.55],[-.36,1.58],[-.6,1.578],[-.95,1.545],[-1.25,1.475],[-1.43,1.40],[-1.46,1.25],[-1.42,1.08],[-1.27,.93],[-1.10,.80],[-1.0,.62],[-.97,.42],[-.93,.34],[-.8,.325],[-.36,.325],[-.31,.40],[-.305,.8]];
const SECT=[[-.2,.80],[.15,.875],[.24,.918],[.34,.940],[.46,.944],[.58,.951],[.70,.962],[.80,.966],[.88,.957],[.96,.938],[1.05,.908],[1.17,.857],[1.31,.792],[1.46,.707],[1.60,.615],[1.70,.53],[2.0,.25]];
export const field=()=>{const S=[SIDE,DLO,DOORF,DOORR].map(P=>spline(P,true)),out=new Float32Array(TW*TH*4);
  S.forEach((P,c)=>{const n=P.length;for(let j=0;j<TH;j++){const z=Z0+(Z1-Z0)*(j+.5)/TH;for(let i=0;i<TW;i++){const x=X0+(X1-X0)*(i+.5)/TW;let m=1e9,s=false;
    for(let a=0,b=n-1;a<n;b=a++){const ax=P[a][0],az=P[a][1],bx=P[b][0],bz=P[b][1],ex=bx-ax,ez=bz-az,wx=x-ax,wz=z-az;let t=(wx*ex+wz*ez)/(ex*ex+ez*ez);t=t<0?0:t>1?1:t;const dx=wx-ex*t,dz=wz-ez*t,d=dx*dx+dz*dz;if(d<m)m=d;if((az>z)!==(bz>z)&&x<(bx-ax)*(z-az)/(bz-az)+ax)s=!s}
    out[(j*TW+i)*4+c]=(s?-1:1)*Math.sqrt(m)}}});return out};
export const sect=()=>{const P=spline(SECT,false,40),o=new Float32Array(512*4);let k=0;for(let i=0;i<512;i++){const z=Z0+(Z1-Z0)*(i+.5)/512;while(k<P.length-2&&P[k+1][0]<z)k++;const a=P[k],b=P[k+1];o[i*4]=a[1]+(b[1]-a[1])*Math.min(1,Math.max(0,(z-a[0])/(b[0]-a[0])))}return o};
export const FS=`#version 300 es
precision highp float;precision highp sampler2D;out vec4 O;
uniform sampler2D F,W;uniform vec2 R;uniform vec4 V;/*Mitte x,z der Bildebene, Höhe, Entfernung*/uniform vec2 A;/*Gier, Nick*/uniform int M;/*0 Bild,1 Maske*/uniform vec3 OP;/*Tür,Haube,Heck*/uniform int RIM;uniform int AAN;
const float PI=3.14159265;
vec4 bs(sampler2D t,vec2 uv){vec2 s=vec2(textureSize(t,0));vec2 p=uv*s-.5,f=fract(p);p-=f;vec2 f2=f*f,f3=f2*f;vec2 w0=(1.-f)*(1.-f)*(1.-f)/6.,w1=(4.-6.*f2+3.*f3)/6.,w2=(1.+3.*f+3.*f2-3.*f3)/6.,w3=f3/6.;vec2 a=w0+w1,b=w2+w3;vec2 u=(p-.5+w1/a)/s+.0,v=(p+1.5+w3/b)/s;u+=.0/s;v+=.0/s;
 return (texture(t,vec2(u.x,u.y))*a.x+texture(t,vec2(v.x,u.y))*b.x)*a.y+(texture(t,vec2(u.x,v.y))*a.x+texture(t,vec2(v.x,v.y))*b.x)*b.y;}
vec4 fld(vec2 q){return bs(F,(q-vec2(${X0},${Z0.toFixed(2)}))/vec2(${(X1-X0).toFixed(2)},${(Z1-Z0).toFixed(2)}));}
float hw(float x,float z){float w=bs(W,vec2((z-(${Z0}))/${(Z1-Z0).toFixed(2)},.5)).r;
 w-=smoothstep(-.5,-2.4,x)*(.05+.17*smoothstep(.95,1.35,z));w-=smoothstep(1.35,2.35,x)*.10;w-=smoothstep(.9,-.1,x)*0.;
 float ar=.012*(smoothstep(.62,.40,length(vec2(x-1.445,z-.37)))+smoothstep(.64,.41,length(vec2(x+1.445,z-.37))));return w+ar;}
float smax(float a,float b,float k){float h=max(k-abs(a-b),0.)/k;return max(a,b)+h*h*k*.25;}
float smin(float a,float b,float k){return -smax(-a,-b,k);}
vec2 warp(vec3 p){float y2=p.y*p.y;float x=p.x+y2*(p.x>0.?.30*smoothstep(.0,1.0,p.x):0.)-y2*.17*smoothstep(-1.2,-2.2,p.x);float z=p.z+y2*(.075*smoothstep(1.05,1.5,p.z)+.05*smoothstep(1.2,1.6,p.x)*smoothstep(.7,.85,p.z));return vec2(x,z);}
float shell(vec3 p){float s=fld(warp(p)).r;float w=(abs(p.y)-hw(p.x,p.z))*.93;float k=mix(.16,.085,smoothstep(.95,1.2,p.z));return smax(s,w,k);}
float box(vec3 p,vec3 b,float r){vec3 q=abs(p)-b+r;return length(max(q,0.))+min(max(q.x,max(q.y,q.z)),0.)-r;}
vec2 rot(vec2 p,float a){float c=cos(a),s=sin(a);return vec2(c*p.x-s*p.y,s*p.x+c*p.y);}
/* Materialien: 1 Hülle 2 Reifen 3 Felge 4 Radhaus 5 Spiegel 6 Innenraum 7 Klappe */
float hoodReg(vec3 p){vec2 q=warp(p);return max(max(abs(p.y)-.74+.05*smoothstep(1.2,2.1,p.x),.99-q.x),max(q.x-2.13,.74-p.z));}
float gateReg(vec3 p){vec2 q=warp(p);return max(max(abs(p.y)-hw(p.x,p.z)+.10,q.x+1.32),.84-p.z);}
vec3 qDoor(vec3 p){vec3 h=vec3(.93,.90,0.);p-=h;p.xy=rot(p.xy,1.12*OP.x);return p+h;}
vec3 qHood(vec3 p){vec3 h=vec3(1.02,0.,1.07);p-=h;p.xz=rot(p.xz,-.78*OP.y);return p+h;}
vec3 qGate(vec3 p){vec3 h=vec3(-1.32,0.,1.56);p-=h;p.xz=rot(p.xz,.92*OP.z);return p+h;}
float rim(vec3 p){/*Achse y, p.y nach außen*/float r=length(p.xz);if(r>.45)return r-.3;float d=max(abs(r-.279)-.012,abs(p.y+.012)-.03);
 float dish=-.055+.05*smoothstep(.04,.25,r);float a=atan(p.z,p.x);float n=2.*PI/5.;float b=mod(a+n*.5,n)-n*.5;vec2 s=r*vec2(cos(b),sin(b));
 float wd=mix(.034,.062,smoothstep(.06,.27,r));float sp=max(abs(s.y)-wd,abs(p.y-dish)-.014);sp=max(sp,-(max(abs(s.y)-wd+.019,.085-s.x)));sp=max(sp,r-.275);
 float hub=max(r-.058,abs(p.y+.04)-.022);return min(min(d,sp-.004),hub-.004);}
vec2 U(vec2 a,vec2 b){return a.x<b.x?a:b;}
vec2 map(vec3 p){if(RIM==2)return vec2(rim(p)*.8,3.);vec3 o=p;p.y=abs(p.y);float b=shell(o);
 vec2 fw=vec2(p.x-1.445,p.z-.37),rw=vec2(p.x+1.445,p.z-.37);float rf=length(fw),rr=length(rw);float r=min(rf,rr);
 vec2 res=vec2(b,1.);float arch=max(r-.418,.60-p.y);res.x=smax(res.x,-arch,.018);
 if(res.x>.06&&b<.3&&r<.45&&p.y<.9){}
 vec2 well=vec2(max(b+.05,max(r-.443,-(r-.423))),4.);if(p.y>.55)res=U(res,well);
 res=U(res,vec2(max(b+.03,abs(p.y)-.62),4.));
 if(OP.x>0.&&o.y>0.){float dr=fld(o.xz).b;float cut=max(dr,.55-o.y);float bo=max(res.x,-cut);res.x=bo;
  res=U(res,vec2(max(b+.02,abs(o.y)-.36),6.));{vec3 a=o-vec3(-.02,.62,.0);float seat=min(box(a-vec3(.08,0.,.62),vec3(.27,.21,.09),.07),box(vec3(rot(a.xz-vec2(-.24,.93),-.22),a.y).xzy,vec3(.075,.21,.33),.07));seat=min(seat,box(vec3(rot(a.xz-vec2(-.34,1.33),-.22),a.y).xzy,vec3(.05,.12,.09),.045));res=U(res,vec2(max(seat,b+.03),8.));}vec3 q=qDoor(o);float s2=shell(q);float dd=max(max(fld(q.xz).b+.006,abs(s2+.03)-.03),.4-q.y);res=U(res,vec2(dd*.8,7.));}
 if(OP.y>0.){float hr=hoodReg(o);res.x=max(res.x,-max(hr,-(b+.15)));res=U(res,vec2(b+.13,6.));vec3 q=qHood(o);float dd=max(hoodReg(q)+.006,abs(shell(q)+.018)-.018);res=U(res,vec2(dd*.7,7.));}
 if(OP.z>0.){float hr=gateReg(o);res.x=max(res.x,-max(hr,-(b+.25)));res=U(res,vec2(b+.24,6.));vec3 q=qGate(o);float dd=max(gateReg(q)+.006,abs(shell(q)+.02)-.02);res=U(res,vec2(dd*.7,7.));}
 /* Räder */
 {vec3 w=vec3(rf<rr?fw.x:rw.x,p.y-.925,p.z-.37);float ty=length(max(vec2(r-.34,abs(w.y+.115)-.085),0.))+min(max(r-.34,abs(w.y+.115)-.085),0.)-.03;ty=max(ty,-(max(r-.292,-.07-w.y)));res=U(res,vec2(ty,2.));
  if(r<.5&&RIM>0)res=U(res,vec2(rim(vec3(w.x,w.y-.005,w.z))*.8,3.));}
 /* Spiegel */
 {vec3 pp=p;if(OP.x>0.&&o.y>0.)pp=qDoor(o);vec3 m=pp-vec3(.70,1.035,1.105);m.x*=1.;float e=box(m-vec3(-.01*0.,0.,0.),vec3(.062,.105,.066),.05);e=smax(e,dot(m,normalize(vec3(-1.,0.,.12)))-.052,.02);float st=box(pp-vec3(.735,.93,1.045),vec3(.035,.10,.018),.015);res=U(res,vec2(smin(e,st,.03),5.));}
 return res;}
vec3 nrm(vec3 p){vec2 e=vec2(1,-1)*.0018;return normalize(e.xyy*map(p+e.xyy).x+e.yyx*map(p+e.yyx).x+e.yxy*map(p+e.yxy).x+e.xxx*map(p+e.xxx).x);}
float march(vec3 o,vec3 d,float t,float tm){for(int i=0;i<220;i++){float h=map(o+d*t).x;if(h<.0004*1.)return t;t+=h*.72;if(t>tm)break;}return -1.;}
float ao(vec3 p,vec3 n,float s){float a=0.,w=1.;for(int i=1;i<7;i++){float h=.02*float(i)*float(i)*s;a+=(h-max(map(p+n*h).x,0.))*w/(h+.0);w*=.75;}return clamp(1.-a*.30,0.,1.);}
float sb(float x,float a,float b,float s){return smoothstep(a-s,a+s,x)*(1.-smoothstep(b-s,b+s,x));}
/* Studio: große Lichtdecke, Lichtband, dunkler Horizont, heller Boden */
vec3 env(vec3 d,float r){float e=d.z;float s=.03+r;vec3 c=mix(vec3(.10,.115,.135),vec3(.30,.34,.40),smoothstep(-.02,.65,e));
 c=mix(c,vec3(.23,.225,.22),smoothstep(.0,-.25,e));
 float top=sb(e,.60,.97,s+.04);c+=vec3(1.0,1.02,1.05)*top*1.05;
 float az=atan(d.y,d.x);float strip=sb(e,.20,.34,s*.7)*sb(az,.35,2.75,.15+r);c+=vec3(1.05)*strip*.95;
 float fr=sb(e,.10,.55,s+.03)*sb(az,-.55,.12,.10+r);c+=vec3(1.05,1.03,1.)*fr*.55;return c;}
float line(float d,float w,float px){return 1.-smoothstep(w,w+px,abs(d));}
vec4 shade(vec3 p,vec3 rd,float m,float px){vec3 n=nrm(p);float occ=ao(p+n*.002,n,1.);vec3 rf=reflect(rd,n);float nv=clamp(-dot(n,rd),0.,1.);float fr=.04+.96*pow(1.-nv,5.);
 float gl=clamp(p.z/.5,0.,1.);float roc=smoothstep(-.02,.25,map(p+rf*.25).x*4.);
 float dif=.30+.52*clamp(n.z*.5+.5,0.,1.)+.30*clamp(dot(n,normalize(vec3(.55,.75,.45))),0.,1.);dif*=mix(.42,1.,smoothstep(-.75,.12,n.z));
 float k=0.;vec3 s=vec3(0.);vec3 q=p;float in7=m;
 if(m==7.){vec3 a=qDoor(p),b=qHood(p),c=qGate(p);float da=OP.x>0.?abs(shell(a)+.03):9.,db=OP.y>0.?abs(shell(b)+.018):9.,dc=OP.z>0.?abs(shell(c)+.02):9.;q=da<db&&da<dc?a:db<dc?b:c;if(shell(q)<-.012){return vec4(vec3(.055,.06,.066)*(.5+dif)*occ+env(rf,.5)*.03,0.);}m=1.;}
 if(m==8.){return vec4(vec3(.30,.29,.28)*(.35+dif*.7)*mix(.35,1.,occ),0.);}
 if(m==1.&&in7==1.&&shell(p)<-.012)return vec4(vec3(.02,.021,.023)*(.5+dif)*occ,0.);
 if(m==1.){vec4 f=fld(q.xz);vec2 w=warp(q);float ay=abs(q.y);float edge=hw(q.x,q.z)-ay;bool side=edge<.075&&q.x<1.9&&q.x>-2.2;
  float sd=fld(w).r;float sideness=smoothstep(.0,.02,sd+0.);
  float glass=0.,black=0.;
  float dlo=f.g;float vis=step(edge*.9,abs(sd)+.02);
  if(q.z>1.0&&edge<.10&&abs(sd)>edge*.5){glass=1.-smoothstep(-px,px,dlo);black=(1.-smoothstep(-px,px,dlo-.020))*(1.-glass);
    float bp=line(q.x+.292,.028,px)*glass;black=max(black,bp);glass*=1.-bp;float cp=line(q.x+1.43+(q.z-1.2)*.35,.012,px)*glass;black=max(black,cp);glass*=1.-cp;}
  float rail=.085;float tp=smoothstep(rail-px,rail+px,edge)*smoothstep(-px,px,q.z+ .0-(1.128+.035*smoothstep(.0,.9,ay)*0.))*step(-2.02,w.x)*step(abs(sd),edge);
  if(tp>glass&&w.x<1.02){glass=max(glass,tp);float hd=line(w.x-.30,.012,px)*0.;black=max(black,hd);}
  /* Scheibenrand unten schwarz */ 
  float cow=sb(w.x,.955,1.035,px)*step(ay,.80)*step(1.03,q.z)*step(abs(sd),edge+.02);black=max(black,cow);
  /* Schweller, Stoßfänger, Radlauf */
  float sill=1.-smoothstep(-px,px,q.z-(.315+.012*smoothstep(1.7,2.1,abs(q.x))));
  float rr=min(length(q.xz-vec2(1.445,.37)),length(q.xz-vec2(-1.445,.37)));
  float lip=(1.-smoothstep(-px,px,rr-.462))*step(.7,ay);
  black=max(black,sill);black=max(black,lip);
  float nose=smoothstep(1.95,2.05,w.x);
  float intake=nose*(1.-smoothstep(-px,px,box(vec3(q.y,q.z-.42,0.),vec3(.62+.5*(q.z-.42),.035,1.),.03)));black=max(black,intake);
  /* Fugen */
  float gap=0.;float sidey=step(edge,.12)*step(abs(sd)*-1.+edge,.05);
  if(edge<.10&&q.z<1.6){gap=max(gap,line(f.b,.0028,px)*(1.-glass));gap=max(gap,line(f.a,.0028,px)*(1.-glass));}
  {float hr=hoodReg(q);if(q.x>.95&&q.z>.72)gap=max(gap,line(hr,.0028,px));}
  /* Ladeklappe und Griffe */
  if(edge<.08){vec2 c=q.xz-vec2(-1.86,.93);float fl=box(vec3(c,0.),vec3(.075,.05,1.),.02);gap=max(gap,.7*line(fl,.002,px));
   for(int i=0;i<2;i++){vec2 h=q.xz-(i==0?vec2(-.13,.895):vec2(-1.03,.925));h.y-=h.x*-.03;float g=box(vec3(h,0.),vec3(.105,.0135,1.),.012);float in2=1.-smoothstep(-px,px,g);gap=max(gap,.75*line(g,.0022,px));gap=max(gap,.28*in2*smoothstep(.0,.012,h.y+.004));}}
  /* Scheinwerfer: schmal, nach hinten hochgezogen */
  float lx=q.x;float lc=.748+.27*(2.20-lx)-.10*(2.20-lx)*(2.20-lx);float lh=.036*smoothstep(1.62,1.98,lx)*mix(.55,1.,smoothstep(.40,.62,ay));float ld=max(abs(q.z-lc)-lh,.43-ay);float lamp=(1.-smoothstep(-px,px,ld))*step(1.66,lx);
  float bump=1.;
  vec3 e1=env(rf,.0);float kk=dif*mix(.45,1.,occ);k=pow(clamp(kk,0.,1.),.85);
  s=(e1*fr*1.0*mix(.35,1.,roc)+e1*e1*e1*.10*roc)*mix(.5,1.,occ);
  k*=1.-.12*fr;
  /* Sicke unten an den Türen */
  k*=1.-gap*.82;s*=1.-gap*.8;
  vec3 gls=vec3(.004,.005,.007)+e1*e1*(fr*1.2+.045)*mix(.4,1.,roc);
  /* Innenraum schimmert leicht durch die Seitenscheiben */
  if(edge<.10&&dlo<0.){float seat=smoothstep(.02,-.02,box(vec3(q.x-.02+.25*(q.z-1.1),q.z-1.12,0.),vec3(.09,.19,1.),.07));seat=max(seat,smoothstep(.02,-.02,box(vec3(q.x+.95+.25*(q.z-1.1),q.z-1.12,0.),vec3(.09,.15,1.),.07)));gls=mix(gls,gls*.5,seat*.5);}
  k=mix(k,0.,glass);s=mix(s,gls,glass);
  vec3 blk=vec3(.011,.012,.014)*(.5+dif)*mix(.4,1.,occ)+env(rf,.35)*(.008+fr*.12);
  k=mix(k,0.,black);s=mix(s,blk,black);
  if(lamp>0.){float u=(q.z-lc)/max(lh,.001);float drl=smoothstep(-.95,-.8,u)*(1.-smoothstep(-.45,-.25,u));float cells=smoothstep(.3,.05,abs(fract((ay-.43)*11.)-.5)-.14)*smoothstep(.55,.25,abs(u-.35))*step(1.86,lx);
   vec3 L=vec3(.012,.015,.02)+vec3(.95,.98,1.)*drl*1.05+vec3(.75,.82,.9)*cells*.42+e1*(.03+fr*.7);k=mix(k,0.,lamp);s=mix(s,L,lamp);}
  if(m!=in7)return vec4(s,k);
  return vec4(s,k);}
 if(m==2.){float r=min(length(p.xz-vec2(1.445,.37)),length(p.xz-vec2(-1.445,.37)));s=vec3(.010,.011,.012)*(.45+dif)*mix(.35,1.,occ)+env(rf,.5)*(.008+.06*fr);s*=1.-.35*line(r-.31,.002,px);return vec4(s,0.);}
 if(m==3.){vec3 c=vec3(.42,.44,.47);float r=RIM==2?length(p.xz):min(length(p.xz-vec2(1.445,.37)),length(p.xz-vec2(-1.445,.37)));s=(c*dif*.75+env(rf,.16)*.55)*mix(.3,1.,occ);if(r<.026)s=vec3(.06)+env(rf,.2)*.2;return vec4(s,0.);}
 if(m==5.){if(OP.x>0.&&p.y>0.)p=qDoor(p);k=dif*occ;s=env(rf,0.)*(fr+.08);if(p.z<1.065){k=0.;s=vec3(.03)+env(rf,.3)*.05;}return vec4(s,k);}
 if(m==6.){s=vec3(.075,.08,.088)*(.35+dif)*occ;return vec4(s,0.);}
 return vec4(vec3(.004),0.);}
void main(){vec2 px=gl_FragCoord.xy;vec4 acc=vec4(0.);float cy=cos(A.x),sy=sin(A.x),cp=cos(A.y),sp=sin(A.y);
 vec3 f=-vec3(sy*cp,cy*cp,sp);vec3 r=normalize(vec3(cy,-sy,0.));vec3 u=cross(r,f);if(u.z<0.)u=-u;
 float wpx=V.z/R.y;vec3 c0=vec3(0.,0.,0.)+r*V.x+u*V.y;
 for(int i=0;i<AAN;i++)for(int j=0;j<AAN;j++){vec2 q=(px+(vec2(i,j)+.5)/float(AAN)-.5-.5*R)*wpx;vec3 tg=c0+r*q.x+u*q.y;vec3 eye=c0-f*V.w;vec3 rd=normalize(tg-eye);
  float t=march(eye,rd,V.w-4.2,V.w+4.5);
  if(t>0.){vec3 p=eye+rd*t;if(M==1){acc+=vec4(1.);continue;}float m=map(p).y;vec4 c=shade(p,rd,m,wpx*.9);
    vec3 s=c.rgb;s=s/(1.+max(s-.75,0.)*.8);s=pow(clamp(s,0.,1.),vec3(1./2.2));/*s in Anzeigewerten; auf Lack dämpfen, damit s<=1-k bleibt*/
    float k=c.a;if(k>0.){s*=.62;k=min(k,1.-max(s.r,max(s.g,s.b))*.9);}float a=max(1.-k,max(s.r,max(s.g,s.b)));acc+=vec4(s,a);}
  else if(M==0&&RIM<2){/*Bodenschatten*/float tg2=-eye.z/rd.z;if(tg2>0.){vec3 g=eye+rd*tg2;float o=1.-smoothstep(.0,.45,box(g,vec3(2.25,.85,1.),.3));float a=0.;for(int h=1;h<9;h++){float hh=.045*float(h);vec3 pp=g+vec3(0.,0.,hh*1.2);a+=clamp(1.-map(pp).x/(hh*1.25),0.,1.)*.125;}a=smoothstep(.02,.95,a)*.62*o;acc+=vec4(0.,0.,0.,a);}}
 }
 O=acc/float(AAN*AAN);}`;
