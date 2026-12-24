const HEAD=`#version 300 es
precision highp float;precision highp int;precision highp sampler2DShadow;
uniform mat4 VP,SHM;uniform vec3 CAM,SUN,SUNC,SKYT,SKYH,GLOW,AMBT,AMBB;uniform float O,T,NIGHT,LIT,FRONT;uniform sampler2D NOI;uniform sampler2DShadow SHT;
float hash(float n){return fract(sin(mod(n,997.)*12.9898)*43758.5453);}
float hash2(vec2 p){vec3 q=fract(vec3(p.xyx)*.1031);q+=dot(q,q.yzx+33.33);return fract((q.x+q.y)*q.z);}
vec3 skyc(vec3 d){float y=max(d.y,0.),s=max(dot(d,SUN),0.);return mix(SKYH,SKYT,1.-exp(-y*4.2))+GLOW*(pow(s,6.)*.28+pow(s,48.)*.5);}
vec3 fogc(vec3 d){return skyc(normalize(vec3(d.x,max(d.y,.0)*.4+.015,d.z)));}
vec3 fog(vec3 c,vec3 p){vec3 d=p-CAM;float l=length(d);d/=l;float h=exp(-max(p.y,0.)*.028);float a=1.-exp(-pow(l/260.,1.7)*(.45+.75*h));return mix(c,fogc(d),a);}
float shadow(vec3 p){vec3 s=(SHM*vec4(p,1.)).xyz*.5+.5;if(s.x<.005||s.x>.995||s.y<.005||s.y>.995||s.z>1.)return 1.;s.z-=.0012;vec2 e=vec2(1./2048.);float r=0.;
 r+=texture(SHT,s+vec3(-.7*e.x,-.4*e.y,0.));r+=texture(SHT,s+vec3(.7*e.x,-.7*e.y,0.));r+=texture(SHT,s+vec3(-.5*e.x,.8*e.y,0.));r+=texture(SHT,s+vec3(.8*e.x,.6*e.y,0.));return r*.25;}
vec3 lit(vec3 a,vec3 n,float sh,float ao){return a*(SUNC*max(dot(n,SUN),0.)*sh+mix(AMBB,AMBT,.5+.5*n.y)*ao);}
`;
const WORLD=`
const float BL=650.;
vec2 bio(float z){float b=max(z,0.)/BL;return vec2(floor(b),smoothstep(.84,1.,fract(b)));}
float isd(int i){return i==0||i==4?1.:0.;}float ism(int i){return i==2?1.:0.;}float isc(int i){return i==1||i==3?1.:0.;}
vec3 kinds(vec2 b){int i=int(b.x)%5,j=(i+1)%5;return mix(vec3(isd(i),ism(i),isc(i)),vec3(isd(j),ism(j),isc(j)),b.y);}
float cen(float z){return sin(z*.0109)*13.+sin(z*.0047+1.)*20.;}
float dune(float x,float z){float u=x*.0165+z*.0098+.5*sin(x*.013-z*.017)+.3*sin(z*.019+1.3),f=fract(u);
 return (f<.7?pow(f/.7,1.6):pow((1.-f)/.3,1.2))*(.62+.38*sin(x*.017+z*.011+2.));}
float ab(float v){return sqrt(v*v+.012);}
float crag(float x,float z){float a=1.-ab(sin(x*.027+1.4*sin(z*.013))),b=1.-ab(sin(z*.037+x*.021+1.1*sin(x*.031))),c=1.-ab(sin(x*.093-z*.071+sin(z*.09)));return a*a*.55+b*b*.35+c*c*.13*(a+b);}
float land(float x,float z){vec2 b=bio(z);float a=abs(x-cen(z)),s=smoothstep(12.,78.,a),h=0.;
 vec3 k=kinds(b);float d=k.x,m=k.y,c=k.z;
 if(d>0.)h+=d*(dune(x,z)*(1.1+15.*s)+dune(x*2.3+40.,z*2.1)*(.5+2.2*s)+s*3.);
 if(m>0.)h+=m*(crag(x,z)*66.*s+s*4.+.3*sin(x*.21)*sin(z*.17)-1.7*(1.-smoothstep(4.5,9.,a)));
 if(c>0.)h+=c*(s*8.*(.6+.4*sin(x*.05)*sin(z*.043))+.25*sin(x*.13+z*.1));
 return h;}
float sunsee(vec3 p){float zz=p.z+O,l=length(SUN.xz),k=SUN.y/l,r=1.;vec2 s=SUN.xz/l;float t=2.5;for(int i=0;i<6;i++){r=min(r,.55+(p.y+k*t-land(p.x+s.x*t,zz+s.y*t))/t*6.);t*=1.9;}return clamp(r,0.,1.);}
`;
const SILK=`vec3 silk(float r){vec3 a=vec3(.78,.42,.10),b=vec3(.55,.03,.05),c=vec3(.85,.68,.42),d=vec3(.04,.22,.30);return r<.45?a:r<.66?b:r<.9?c:d;}
`;
const objv=`
layout(location=0)in vec3 a;layout(location=1)in vec3 an;layout(location=2)in vec3 ac;layout(location=3)in vec2 auv;layout(location=4)in vec2 ai;
layout(location=5)in vec4 ia;layout(location=6)in vec4 ib;uniform mat3 M;
out vec3 P,N,L,LN;out vec2 uv;out float sd,q,sun,ax;flat out int st;
void main(){ax=ai.x;uv=auv;st=int(ai.y+.5);sd=ib.w;vec3 c=ac,r=a-ac,n=an;
 q=clamp(ib.z*2.2-auv.y*1.2,0.,1.);q=q*q*(3.-2.*q);float u=1.-q;L=a*vec3(ib.x,ib.y,ib.x);LN=an;
 if(u>.001){float h=hash(dot(ac,vec3(3.1,7.3,1.7))+sd*37.);r.y*=1.-.94*u;r*=(1.+u*(.4+1.3*h))*smoothstep(0.,.06,q);float w=u*(3.+3.*h);mat2 R=mat2(cos(w),sin(w),-sin(w),cos(w));r.xz=R*r.xz;n.xz=R*n.xz;
  r.y+=r.x*u*(h-.5);c.y+=u*u*(6.+20.*h);c.x+=u*sin(T*1.5+h*20.)*5.;}
 vec3 p=c+r;
 if(st==19){float e=sign(p.x),x=abs(p.x),g=smoothstep(-.5,.3,sin(T*.7+sd*30.)),w=T*4.6+sd*20.,an=.10+.42*g*sin(w-x*.55)+.05*x*g*cos(w);p.x=e*x*cos(an);p.y+=x*sin(an);n=normalize(vec3(-e*sin(an),cos(an),0.));}
 if(st==21)p.z+=(sin(T*1.7+sd*20.+a.x*1.1)*.22+sin(T*3.1+a.x*2.3+a.y)*.07)*(1.-auv.y);
 if(st==14)p.y+=sin(T*2.6+a.x*1.7+a.z*2.+sd*20.)*.05;
 if(st==17||st==25)p.x+=sin(T*3.4+sd*40.)*.035*a.y;
 if(st==20)p.z+=sin(T*2.1+sd*20.+(a.x>0.?0.:3.1)+(a.z>0.?0.:1.4))*.30*smoothstep(1.7,0.,a.y);
 if(st==4){float k=auv.y*auv.y;p+=vec3(sin(T*1.9+sd*30.+a.z),sin(T*2.7+a.x*2.)*.6,cos(T*1.6+a.x+sd*9.))*.13*length(a.xz);}
 p*=vec3(ib.x,ib.y,ib.x);n/=vec3(ib.x,ib.y,ib.x);float cr=cos(ia.w),sr=sin(ia.w);mat2 R=mat2(cr,sr,-sr,cr);p.xz=R*p.xz;n.xz=R*n.xz;
 P=M*p+ia.xyz;N=normalize(M*n);sun=1.;
#ifndef DEPTH
 sun=sunsee(P+vec3(0.,.6,0.));
#endif
 gl_Position=VP*vec4(P,1.);}`;
const frond=`if(st==4){float s=uv.y*30.-abs(uv.x)*2.4;float w=.40*(1.-abs(uv.x)*.72);if(abs(uv.x)>.05&&abs(fract(s)-.5)>w)discard;}`;
const rugv=`
layout(location=0)in vec3 a;uniform mat3 M;uniform vec3 POS;uniform float DIS;out vec2 u;out vec3 P,N,TX;out float fr;
uniform highp sampler2D CLO;
vec3 cp(ivec2 i){return texelFetch(CLO,clamp(i,ivec2(0),ivec2(10,16)),0).xyz;}
vec3 cloth(vec2 p){vec2 g=(p*.5+.5)*vec2(10.,16.),i=floor(g+.5),f=g-i;vec3 x=vec3(.5*(.5-f.x)*(.5-f.x),.75-f.x*f.x,.5*(.5+f.x)*(.5+f.x)),y=vec3(.5*(.5-f.y)*(.5-f.y),.75-f.y*f.y,.5*(.5+f.y)*(.5+f.y));vec3 r=vec3(0.);for(int k=0;k<3;k++)for(int j=0;j<3;j++)r+=cp(ivec2(i)+ivec2(j-1,k-1))*x[j]*y[k];return r;}
void main(){u=a.xy;fr=a.z;vec2 p=clamp(a.xy,-1.,1.);vec3 q=cloth(p),dx=cloth(p+vec2(.05,0.))-cloth(p-vec2(.05,0.)),dy=cloth(p+vec2(0.,.05))-cloth(p-vec2(0.,.05));
 if(fr>0.){float s=sign(p.y),h=fract(p.x*37.7),l=(s<0.?.78:.34)*(.8+.4*h);vec3 t=normalize(dy)*s;q+=t*fr*l;q.y+=-fr*fr*(s<0.?.20:.12)+sin(T*10.+p.x*17.+fr*2.6)*fr*.06;q.x+=sin(T*6.+p.x*19.+fr*2.)*fr*.06+(h-.5)*.05*fr;}
 if(DIS>0.){float d=DIS*DIS;q+=vec3(sin(p.y*5.+T*2.)*2.6,2.2+sin(p.y*7.+p.x*2.+T*2.)*1.7+p.y,-2.*(1.-p.y))*d;q.x*=1.+d*1.6;q.z*=1.+d*.9;}
 N=M*normalize(cross(dy,dx));TX=M*normalize(dx);
 P=M*q+POS;gl_Position=VP*vec4(P,1.);}`;
const rugcut=`uniform vec3 HOLE;uniform float DIS;
float cut(vec2 p,vec2 u,float fr){float h=1e3;if(fr<=0.){vec2 hp[3]=vec2[3](vec2(.42,-.72),vec2(-.45,-.15),vec2(.45,.72));float hs[3]=float[3](HOLE.x,HOLE.y,HOLE.z);
 for(int i=0;i<3;i++){if(hs[i]>.01){vec2 q=p-hp[i];float a=atan(q.y,q.x);float r=hs[i]*(.34+.05*sin(a*7.)+.03*sin(a*17.)+.02*sin(a*41.));h=min(h,length(q)-r);}}}
 if(DIS>0.){float k=(fr>0.?u.x*22.:p.y*23.);if(fract(k)>1.02-DIS*.86*(.75+.25*hash(floor(k)+40.)))h=-1.;}return h;}
`;
const catv=`
layout(location=0)in vec3 a;layout(location=1)in vec3 an;layout(location=2)in vec3 aw;uniform mat3 M;uniform vec3 POS;uniform float LOOK,LAY,LEAN,PIT,EAR,PUFF;uniform vec2 PAW;uniform vec4 TAIL;
out vec3 B,N,P,CB;out float h,ln;flat out float tl;out float sh0;out float tw;
void main(){h=float(gl_InstanceID)/LAY;ln=aw.x*(1.+PUFF*(aw.z>0.?1.5:.7));tw=aw.z;B=a;vec3 c=normalize(vec3(sin(a.y*9.)*.12,-1.,-.55-.6*tw));vec3 t=c-an*dot(c,an);
 vec3 w=vec3(sin(T*5.+a.y*4.+a.z*3.)*.25,.05,-.55+.25*sin(T*7.+a.x*5.));
 vec3 p=a+(an*h*(1.-.35*h)+(t*.75+w*.45)*h*h)*ln,n=an;
 p.xz*=1.+.014*sin(T*2.2)*smoothstep(1.2,.5,a.y);
 float pw=(a.x>0.?PAW.x:PAW.y)*smoothstep(.82,.45,a.y)*smoothstep(.26,.42,a.z)*smoothstep(.31,.23,abs(a.x))*1.7;if(pw>0.){vec2 d=p.yz-vec2(.80,.36);float c1=cos(pw),s1=sin(pw);p.yz=vec2(d.x*c1+d.y*s1,-d.x*s1+d.y*c1)+vec2(.80,.36);}
 float er=smoothstep(1.88,2.12,a.y);p.z-=EAR*er*.15;p.y-=EAR*er*.12;
 float g=LOOK*aw.y,cg=cos(g),sg=sin(g);mat2 R=mat2(cg,-sg,sg,cg);vec2 o=vec2(0.,.3);p.xz=R*(p.xz-o)+o;n.xz=R*n.xz;t.xz=R*t.xz;
 float k=tw,k2=k*k;p.xy+=TAIL.xy*k2+(TAIL.zw-TAIL.xy)*k2*k2;
 if(k<.01){float b=smoothstep(.1,1.9,a.y);p.x+=LEAN*b*a.y*.5;p.z+=PIT*b*a.y*.42;p.y-=abs(PIT)*b*.20;}
 P=M*p+POS;N=normalize(M*n);CB=normalize(M*(t+n*.6));tl=0.;sh0=1.;gl_Position=VP*vec4(P,1.);}`;
const SH={
land:[HEAD+WORLD+`
layout(location=0)in vec2 a;uniform float BASE,STEP;out vec3 P,N;out float v,row,d,wz,q,sun;
void main(){float id=float(gl_InstanceID)+BASE;row=id;v=a.y;float zc=id*STEP,t=a.x;d=sign(t)*(abs(t)*30.+pow(abs(t),2.3)*190.);
 float D=zc-O,side=mod(id,2.)<1.?1.:-1.;float p=clamp((FRONT+hash(id)*46.-D-side*d*.12)/42.,0.,1.);p=p*p*(3.-2.*p);q=p;float u=1.-p;
 float z=zc+v*.515*STEP*p;wz=z;float x=cen(z)+d,y=land(x,z);N=normalize(vec3(land(x-.6,z)-land(x+.6,z),1.2,land(x,z-.6)-land(x,z+.6)));
 sun=u<.5?sunsee(vec3(x,y+.15,z-O)):1.;
 float r=hash(id*1.7),r2=hash(id*3.1),zz=z-O;
 if(u>0.){y=mix(y,land(cen(z)+d*.5,z)*.4,u)+u*u*(16.+44.*r)+u*sin(d*.05+T*(.8+r)+r*40.)*7.+u*sin(d*.16-T*1.7+r2*30.)*2.;x+=u*(sin(T*.6+r2*9.)*14.);
  zz+=u*(r2-.5)*50.+u*sin(d*.07+T+r*20.)*5.;y+=v*.07*u;N=normalize(mix(vec3(0.,.4,-1.),N,p));}
 P=vec3(x,y,zz);gl_Position=VP*vec4(P,1.);}`,
HEAD+WORLD+SILK+`
in vec3 P,N;in float v,row,d,wz,q,sun;out vec4 o;
void main(){vec2 b=bio(wz),w=vec2(P.x,wz);float dist=length(P-CAM);vec3 V=(CAM-P)/dist,n=normalize(N);
 vec3 kd=kinds(b);float wd=kd.x,wm=kd.y,wc=kd.z,a=abs(d);
 vec4 n1=texture(NOI,w*.0061),n2=texture(NOI,w*.047),n3=texture(NOI,w*.43),n4=texture(NOI,w*1.9);
 float near=exp(-dist/38.),mid=exp(-dist/110.);
 vec3 sand=mix(vec3(.50,.215,.075),vec3(.66,.36,.155),smoothstep(.3,.72,n1.b*.6+n2.b*.4));sand*=.86+.28*n3.b;
 vec2 rd=normalize(vec2(.55,.83));float ph=dot(w,rd)*8.2+n1.b*30.+n2.b*8.,fw=fwidth(ph),rk=(1.-smoothstep(.7,2.6,fw))*smoothstep(.72,.93,n.y);
 float rs=sin(ph);vec3 sn=n;sn.xz-=rd*cos(ph)*.19*rk*(.45+.9*n2.b);sn.xz+=(n3.rg-.5)*.32*mid+(n4.rg-.5)*.34*near;sand*=1.-.09*rk*(.5-.5*rs);
 float bed=P.y*.33+n1.b*5.+d*.012;vec3 rock=mix(vec3(.30,.125,.07),vec3(.50,.27,.155),smoothstep(.25,.75,fract(bed)));rock=mix(rock,vec3(.36,.22,.17),smoothstep(.45,.7,n2.b)*.7);rock*=.62+.75*n3.b;
 vec3 rn=n;rn.xz+=(n2.rg-.5)*1.25+(n3.rg-.5)*.95*mid;rn.y*=.8;
 float dust=smoothstep(.72,.9,n.y+(n2.b-.5)*.35);rock=mix(rock,vec3(.46,.27,.15),dust*.8);rn=mix(rn,sn,dust*.6);
 float snow=smoothstep(37.,45.,P.y+n2.b*12.-6.)*smoothstep(.45,.72,n.y+(n3.b-.5)*.4);rock=mix(rock,vec3(.80,.83,.88),snow);
 float veg=wm*smoothstep(4.5,7.,a+n2.b*2.)*(1.-smoothstep(11.,20.,a+n2.b*10.));rock=mix(rock,mix(vec3(.05,.085,.02),vec3(.17,.19,.05),n3.b),veg*.9);
 vec3 dirt=mix(vec3(.42,.21,.11),vec3(.55,.33,.19),n2.b)*(.75+.5*n3.b);
 if(wc>0.){vec2 g=w*vec2(.95,1.35);g.x+=.5*mod(floor(g.y),2.);g+=(n2.rg-.5)*.22;vec2 f=abs(fract(g)-.5);float jt=smoothstep(.38,.485,max(f.x,f.y)),hs=hash2(floor(g));vec3 st=mix(vec3(.40,.235,.145),vec3(.60,.41,.27),hs*.6+n2.b*.4)*(.75+.5*n3.b);st=mix(st,vec3(.20,.12,.08),jt*.75*mid);float pv=1.-smoothstep(16.,30.,a+n1.b*16.);dirt=mix(dirt,st,pv);vec3 pn=n;pn.xz+=(n3.rg-.5)*.35*mid+sign(fract(g)-.5)*jt*.35*mid+(vec2(hs,fract(hs*7.))-.5)*.10;sn=mix(sn,normalize(pn),wc*pv);}
 vec3 alb=mix(mix(dirt,sand,wd),rock,wm),nn=normalize(mix(mix(sn,normalize(n+vec3((n3.r-.5)*.3,0.,(n3.g-.5)*.3)),0.),rn,wm));
 float tsh=smoothstep(0.,1.,sun),sh=tsh*shadow(P+n*.12),ao=.72+.28*n.y;
 vec3 c=lit(alb,nn,sh,ao);
 float back=pow(max(dot(-V,SUN),0.),4.);c+=alb*SUNC*back*.10*sh;
 float gl=step(.985,hash2(floor(w*26.)))*pow(max(dot(normalize(nn+vec3(hash2(floor(w*26.)+7.)-.5,0.,hash2(floor(w*26.)+3.)-.5)*.9),normalize(V+SUN)),0.),30.);c+=SUNC*gl*sh*near*(1.-wm)*1.3;
 float bl=texture(NOI,vec2(w.x*.012+T*.05,w.y*.035+T*.16)).b*texture(NOI,vec2(w.x*.05+T*.21,w.y*.11+T*.5)).b;c=mix(c,fogc(-V)*.95+SUNC*.02,smoothstep(.24,.5,bl)*.34*wd*(1.-near*.4));
 float riv=wm*(1.-smoothstep(5.1,5.8,a+(n2.b-.5)*2.4));
 if(riv>0.){vec2 fl=vec2(0.,-T*.09);vec2 wn=(texture(NOI,w*.045+fl).rg+texture(NOI,w*vec2(.16,.1)+fl*1.7).rg-1.)*(.35*mid+.06);vec3 m=normalize(vec3(wn.x,1.,wn.y));vec3 R=reflect(-V,m);R.y=abs(R.y);
  float F=.03+.97*pow(1.-max(dot(V,m),0.),5.);vec3 wt=mix(vec3(.012,.075,.07),vec3(.05,.13,.10),n2.b)*(AMBT*1.6+SUNC*.12*sh);wt=mix(wt,skyc(R),F)+SUNC*pow(max(dot(R,SUN),0.),420.)*7.*sh;
  float foam=smoothstep(.56,.72,texture(NOI,w*vec2(.23,.1)+fl*2.4).b)*smoothstep(3.4,5.,a);wt+=foam*.22*(AMBT+SUNC*.25*sh);c=mix(c,wt,riv);}
 float u=1.-smoothstep(.55,1.,q);if(u>0.){vec3 s=silk(hash(row*5.3));float th=dot(vec3(1.,0.,0.),normalize(V+SUN));vec3 k=s*(AMBT+SUNC*.35)+SUNC*(s+.15)*pow(max(1.-th*th,0.),30.)*.4;c=mix(c,k,u);}
 float seam=smoothstep(.86,1.,q);c+=vec3(1.,.55,.16)*(1.-seam)*smoothstep(.3,.9,q)*.8*(.3+SUNC.r*.2)*step(.55,abs(v));
 o=vec4(fog(c,P),1.);}`],
warp:[HEAD+WORLD+`
layout(location=0)in vec2 a;uniform vec2 RES;out float t,s;flat out int id;out vec3 P;
vec3 at(float u,float i){float r=hash(i*2.3),x0=(i/71.-.5)*2.;x0=x0*50.+x0*abs(x0)*150.;
 float z=FRONT-14.+r*34.;float X=cen(z+O)+x0;vec3 g=vec3(X,land(X,z+O)+.3,z);vec3 S=CAM+SUN*620.+vec3((i/71.-.5)*34.,(r-.5)*20.,0.);
 float m=pow(u,1.5);vec3 p=mix(g,S,m);p.y+=sin(u*3.14)*(26.+r*16.+8.*sin(i*.21+T*.22))+sin(u*5.+T*.5+i*.16)*2.6*u;p.x+=sin(u*4.-T*.4+i*.13)*3.5*u;return p;}
void main(){id=gl_InstanceID;t=a.x;s=a.y;float i=float(id);vec3 p=at(t,i),p2=at(t+.012,i);P=p;vec4 A=VP*vec4(p,1.),B=VP*vec4(p2,1.);vec2 d=normalize((B.xy/B.w-A.xy/A.w)*RES+1e-5);
 A.xy+=vec2(-d.y,d.x)*a.y*(.8+RES.y*.0007)/RES*A.w*1.3;gl_Position=A;}`,
HEAD+SILK+`in float t,s;flat in int id;in vec3 P;out vec4 o;
void main(){float r=hash(float(id)*3.7);vec3 c=mix(silk(r),vec3(.95,.62,.26),.45+.4*smoothstep(.05,.5,t));float g=pow(.5+.5*sin(t*14.-T*(1.1+r)+r*50.),18.);vec3 V=normalize(CAM-P);float bk=pow(max(dot(-V,SUN),0.),8.);
 float al=smoothstep(0.,.08,t)*(1.-smoothstep(.22,.7,t))*(.26+.30*r);o=vec4(c*(AMBT+SUNC*(.22+.5*bk))+SUNC*g*.55*(c+.2),al);}`],
obj:[HEAD+WORLD+objv,
HEAD+WORLD+SILK+`
in vec3 P,N,L,LN;in vec2 uv;in float sd,q,sun,ax;flat in int st;out vec4 o;uniform sampler2D RUGT;
vec3 dye(float h){return h<.17?vec3(.62,.10,.06):h<.34?vec3(.78,.42,.07):h<.5?vec3(.05,.20,.36):h<.67?vec3(.06,.30,.26):h<.84?vec3(.55,.16,.24):vec3(.70,.58,.40);}
float box(vec2 p,vec2 b){vec2 d=abs(p)-b;return max(d.x,d.y);}
vec3 zel(vec2 p,out float gr){vec2 f=fract(p)-.5,a=abs(f);float s=min(max(a.x,a.y),(a.x+a.y)*.7071),k=min(max(.5-a.x,.5-a.y),1.-(a.x+a.y)*1.);vec2 g=abs(fract(p+.5)-.5);float t=min(max(g.x,g.y),(g.x+g.y)*.7071);
 float h=hash2(floor(p));vec3 c=h<.5?vec3(.015,.07,.26):vec3(.01,.19,.19);vec3 r=s<.17?vec3(.72,.42,.08):s<.29?c:t<.16?vec3(.03,.17,.07):vec3(.72,.68,.58);gr=min(abs(s-.29),min(abs(s-.17),abs(t-.16)));return r;}
void main(){${frond}
 if(q<.97&&st!=19&&st!=11&&fract(ax*1.5+.25)<.80*(1.-q))discard;if(q<.97&&abs(LN.y)>.7&&(st<2||st==5||st==10||st==13||st==15||st==26))discard;float dist=length(P-CAM);vec3 V=(CAM-P)/dist,n=normalize(N);if(st==4||st==7||st==14||st==19||st==21)n=faceforward(n,-V,n);
 vec3 al=abs(LN);vec2 f=al.y>.7?L.xz:al.x>al.z?L.zy:L.xy;float fc=al.x>al.z?LN.x:LN.z+3.;f.x+=sd*17.;
 vec4 n1=texture(NOI,f*.031+sd),n2=texture(NOI,f*.21),n3=texture(NOI,f*1.1);float near=exp(-dist/45.);
 vec3 c=vec3(.5),em=vec3(0.),bump=vec3(0.);float rough=1.,spec=0.,tr=0.,ao=1.,warm=LIT;
 vec3 tx=al.x>al.z?vec3(0.,0.,1.):vec3(1.,0.,0.);
 if(st==0||st==1){
  c=st==0?mix(vec3(.36,.155,.075),vec3(.52,.27,.145),n1.b*.7+sd*.3):mix(vec3(.45,.24,.13),vec3(.60,.37,.21),n1.b);
  c*=.72+.56*n2.b;c*=.88+.24*n3.b;float lift=abs(fract(f.y/1.5+n2.b*.05)-.5);c*=1.-.22*smoothstep(.47,.5,lift);
  float rain=texture(NOI,vec2(f.x*.22,f.y*.012)).b;c*=.74+.5*rain;bump=vec3((n2.rg-.5)*.55+(n3.rg-.5)*.7*near,0.);
  c*=mix(.55,1.,smoothstep(-.5,3.,L.y));
  if(al.y<.5){vec2 cs=st==0?vec2(2.3,3.1):vec2(9.,5.4);vec2 id=floor(f/cs+vec2(.5,0.)),p=(fract(f/cs+vec2(.5,0.))-.5)*cs;if(st==1){p.x=f.x-sd*17.;}
   float hh=hash2(id+fc*7.+sd*50.);vec2 wb=st==0?vec2(.26,.46):vec2(.34,.85);float arch=box(p,wb);if(p.y>wb.y-wb.x)arch=length(p-vec2(0.,wb.y-wb.x))-wb.x;
   bool on=st==0?hh>.5&&L.y>2.2&&uv.y<.86:L.y>3.;
   if(on){float fr=smoothstep(.2,.1,arch)*step(0.,arch);c=mix(c,c*1.35+.03,fr);if(arch<0.){float depth=smoothstep(0.,-.1,arch);c=mix(c*.35,vec3(.018,.011,.008),depth);float g=step(.38,hash2(id+fc*3.+sd*9.));float lat=step(.12,abs(fract(p.x*9.)-.5))*step(.12,abs(fract(p.y*9.)-.5));em=vec3(1.,.42,.10)*g*warm*(2.6*exp(-dot(p,p)*3.)+.5)*mix(1.,lat,near);}}
   if(st==0&&uv.y>.72&&uv.y<.9){vec2 k=abs(fract(vec2(f.x*.9,f.y*.9))-.5);float dm=k.x+k.y;float inc=smoothstep(.03,0.,abs(dm-.32))+smoothstep(.02,0.,dm-.12);c*=1.-.6*clamp(inc,0.,1.);}
   if(st==1){float pn=step(.42,uv.y)*step(uv.y,.80)*step(.5,abs(p.x));float s1=abs(sin(f.x*3.6+sin(f.y*3.1)*.9)),s2=abs(sin(f.x*3.6-sin(f.y*3.1)*.9));float sb=min(s1,s2);c*=1.-pn*.62*smoothstep(.34,.16,sb);
    if(uv.y>.835&&uv.y<.90){float g;vec3 z=zel(f*1.5,g);c=mix(z,vec3(.3,.25,.2),smoothstep(.025,.0,g));spec=.55;}}}
 }else if(st==2){c=vec3(.95,.55,.16);spec=2.2;rough=.3;}
 else if(st==3){float rg=fract(uv.y*26.+uv.x*2.);c=mix(vec3(.11,.065,.035),vec3(.30,.19,.105),rg*.7+n3.b*.4);bump=vec3(0.,(rg-.5)*.9,0.);ao=.6+.4*rg;}
 else if(st==4){c=mix(vec3(.045,.085,.018),vec3(.15,.19,.05),uv.y*.6+n2.b*.5);c=mix(c,vec3(.34,.22,.08),step(.82,hash(floor(sd*50.)+floor(LN.x*9.)))*.6);tr=.85;spec=.35;}
 else if(st==5){float x=uv.x;c=mix(vec3(.46,.22,.12),vec3(.58,.33,.19),n1.b)*(.72+.56*n2.b)*(.85+.3*n3.b);bump=vec3((n2.rg-.5)*.4,0.);
  if(al.z>.5){float A=uv.y*46.;if(x<.13){float k=fract(A),e=step(.5,fract(A*.5));c=mix(c*1.15,vec3(.72,.62,.46)*(.7+.5*n2.b),e);c*=1.-.6*smoothstep(.44,.5,abs(k-.5));}
   else if(x>.17&&x<.62&&L.y>8.5){float g;vec3 z=zel(L.xy*.95,g);c=mix(z*(.8+.4*n3.b),vec3(.34,.27,.2),smoothstep(.022,.0,g));spec=.6;}
   else{float s1=abs(sin(L.x*2.6+sin(L.y*2.4)*.9)),s2=abs(sin(L.x*2.6-sin(L.y*2.4)*.9));if(x>.66&&x<.93)c*=1.-.55*smoothstep(.34,.14,min(s1,s2));}
   c*=1.-.65*(smoothstep(.02,0.,abs(x-.15))+smoothstep(.015,0.,abs(x-.64))+smoothstep(.012,0.,abs(x-.95)));}
  c*=mix(.55,1.,smoothstep(-1.,3.,L.y));if(al.z<.5)c*=.8;}
 else if(st==6){c=vec3(.07,.035,.02)*(.6+.8*n2.b);}
 else if(st==7){float k=fract(uv.x*8.);c=mix(vec3(.055,.03,.022),vec3(.36,.2,.1),smoothstep(.40,.42,k)*smoothstep(.5,.48,k));c=mix(c,vec3(.42,.04,.03),smoothstep(.70,.72,k)*smoothstep(.76,.74,k));c*=.7+.6*n3.b;em=vec3(1.,.4,.1)*warm*.10*smoothstep(.5,0.,uv.y);}
 else if(st==9){c=vec3(.38,.25,.15)*(.6+.8*n3.b);tr=.3;}
 else if(st==10){c=mix(vec3(.27,.12,.07),vec3(.50,.28,.17),n1.b*.5+n2.b*.5)*(.6+.8*n3.b);bump=vec3((n2.rg-.5)*1.1+(n3.rg-.5)*.8,0.);c=mix(c,vec3(.55,.31,.15),smoothstep(.6,.95,LN.y)*.6);}
 else if(st==11){float w1=sin(dot(L,normalize(vec3(sin(floor(uv.y*3.)*2.1),.7,cos(floor(uv.y*3.)*2.1))))*62.);c=mix(vec3(.52,.23,.03),vec3(.95,.58,.14),.5+.5*w1);ao=.55+.45*(w1*.5+.5);spec=1.1;tr=.35;em=vec3(1.,.5,.1)*.16;}
 else if(st==12){float lat=smoothstep(.10,.16,abs(fract(uv.x*10.+uv.y*3.)-.5))*smoothstep(.10,.16,abs(fract(uv.x*10.-uv.y*3.)-.5));c=vec3(.2,.1,.03);em=mix(vec3(.05,.02,.005),vec3(1.,.46,.12)*4.2,lat)*(.85+.15*sin(T*9.+sd*40.));}
 else if(st==14){float k=step(.5,fract(uv.x*7.));vec3 A1=dye(fract(sd*7.3)),B1=vec3(.74,.64,.48);c=mix(A1,B1,k)*(.68+.5*n2.b)*(.85+.3*n3.b);tr=.8;ao=.85;}
 else if(st==15){float g=texture(NOI,vec2(f.x*1.6,f.y*.12)).b;c=mix(vec3(.12,.065,.035),vec3(.36,.21,.11),g)*(.7+.6*n3.b);bump=vec3((g-.5)*.8,0.,0.);}
 else if(st==16){float h=hash(floor(L.x*1.05+20.)+floor(sd*30.));c=h<.25?vec3(.72,.30,.015):h<.45?vec3(.50,.045,.015):h<.65?vec3(.62,.45,.10):h<.82?vec3(.20,.24,.05):vec3(.26,.10,.035);c*=.7+.6*n3.b;bump=vec3((n3.rg-.5)*.8,0.);}
 else if(st==17||st==25){vec3 A1=mix(dye(fract(sd*9.7)),vec3(.42,.34,.26),.55);c=A1*(.6+.5*n2.b)*(.82+.36*abs(sin(uv.x*40.+n2.b*4.)));if(st==25)c=mix(c,vec3(.03,.018,.012),smoothstep(.10,.16,L.z)*.95);}
 else if(st==18){float g=floor(uv.x*16.),z=floor(uv.y*9.);float h=mod(g+z,4.);c=h<1.?dye(fract(sd*3.1)):h<2.?vec3(.80,.70,.52):h<3.?dye(fract(sd*3.1+.37)):vec3(.72,.40,.08);float sm=min(fract(uv.x*16.),1.-fract(uv.x*16.));c*=.80+.35*smoothstep(0.,.35,sm);tr=.75;em=vec3(1.,.36,.08)*(.12+NIGHT*.55)*smoothstep(.75,0.,uv.y);}
 else if(st==19){float t=uv.y,s1=uv.x;c=vec3(.82,.79,.73);float fl=smoothstep(.40,.47,t+.55*s1*s1);c=mix(c,vec3(.022,.02,.024),fl*smoothstep(.10,.2,s1));float ft=abs(fract((s1*14.)+t*1.2)-.5);c*=.72+.28*smoothstep(0.,.12,ft);if(s1>.80&&abs(fract(t*6.)-.5)>.5-(s1-.80)*1.7)discard;tr=.45;}
 else if(st==20){c=mix(vec3(.33,.19,.095),vec3(.56,.36,.20),n2.b*.6+smoothstep(.8,2.6,L.y)*.4)*(.72+.56*n3.b);bump=vec3((n3.rg-.5)*.7,0.);}
 else if(st==21){vec3 rg=texture(RUGT,vec2(uv.x,uv.y*.96+.02)).rgb;rg*=rg;float h=fract(sd*5.1+floor(ax*.5+.5)*.29);c=h<.4?rg:h<.7?rg.grb*vec3(.75,.7,1.1)+rg*.25:mix(rg,rg.brg,.55);c*=.7+.6*n3.b;tr=.55;}
 else if(st==22){c=mix(vec3(.40,.16,.07),vec3(.60,.30,.15),n2.b);float z=fract(uv.y*7.);if(fract(sd*3.+floor(L.x))>.5)c=mix(vec3(.70,.66,.56),vec3(.02,.10,.32),step(.5,abs(fract(uv.x*9.+uv.y*2.)-.5)*2.*step(.3,z)));spec=.7;}
 else if(st==23){c=vec3(.80,.77,.71)*(.8+.3*n3.b);}
 else if(st==24){c=vec3(.62,.14,.03);}
 else if(st==26){c=mix(vec3(.62,.53,.42),vec3(.80,.72,.60),n1.b)*(.72+.45*n2.b);bump=vec3((n2.rg-.5)*.4,0.);if(al.y<.5&&L.z>0.&&abs(L.x)<1.&&L.y<3.){float h=abs(L.x)<.8?L.y-2.2-sqrt(max(.64-L.x*L.x,0.)):1.;if(h<0.)c=vec3(.02,.09,.13)*(.7+.6*n2.b);}}
 else {c=mix(vec3(.01,.10,.055),vec3(.03,.2,.12),n2.b);c*=.6+.4*abs(sin(uv.x*70.));spec=.7;}
 vec3 nn=normalize(n+tx*bump.x+vec3(0.,1.,0.)*bump.y);
 float sh=sun*shadow(P+n*.10);vec3 r=lit(c,nn,sh,ao);
 r+=c*SUNC*tr*sh*pow(max(dot(-V,SUN),0.),2.)*.9+c*SUNC*tr*sh*max(-dot(nn,SUN),0.)*.45;
 vec3 H=normalize(V+SUN);float fr=pow(1.-max(dot(nn,V),0.),5.);r+=SUNC*spec*pow(max(dot(nn,H),0.),rough<.5?90.:36.)*sh*(st==2||st==11?c:vec3(.35));if(spec>0.)r+=skyc(reflect(-V,nn))*(st==2?c*.7:vec3(.03+.5*fr)*min(spec,1.));
 r+=em;
 float u=1.-smoothstep(.6,1.,q);if(u>0.){vec3 s=silk(hash(floor(uv.y*53.)+sd*9.));r=mix(r,s*(AMBT+SUNC*.45)+vec3(1.,.5,.12)*.12*SUNC.r,u);}
 o=vec4(fog(r,P),1.);}`],
objd:[HEAD+'#define DEPTH\n'+objv,HEAD+`in vec2 uv;flat in int st;out vec4 o;void main(){if(st==12)discard;${frond}o=vec4(1.);}`],
rug:[HEAD+rugv,
HEAD+WORLD+rugcut+`in vec2 u;in vec3 P,N,TX;in float fr;uniform float FLASH;uniform sampler2D RUGT;out vec4 o;
void main(){vec2 p=u*vec2(1.,1.42);float h=cut(p,u,fr);if(h<0.)discard;
 vec3 V=normalize(CAM-P),n=normalize(N);bool bk=dot(n,V)<0.;if(bk)n=-n;
 vec2 t=u*.5+.5;vec3 c=texture(RUGT,t).rgb;c*=c;vec4 k=texture(NOI,p*2.7),k2=texture(NOI,p*.45);
 if(fr>0.){float s=fract(u.x*37.7);c=mix(vec3(.62,.50,.34),vec3(.78,.68,.5),s)*(.6+.4*fr);}
 else c*=.72+.56*k.b;c*=.85+.3*k2.b;
 c=mix(c,vec3(.05,.025,.02),(1.-smoothstep(0.,.05,h))*.85);
 vec3 tz=normalize(cross(TX,n));vec3 nn=normalize(n+TX*(k.r-.5)*.55+tz*(k.g-.5)*.55);
 vec2 q=(u*vec2(1.9,2.7)-vec2(0.,.12))/vec2(.62,.86);float ao=mix(.38,1.,smoothstep(.55,1.5,length(q)));if(fr>0.)ao=1.;
 float sh=shadow(P+n*.12);vec3 r=lit(c,nn,sh,ao);
 float back=max(-dot(n,SUN),0.);r+=c*SUNC*back*.32;                      
 float f=pow(1.-max(dot(nn,V),0.),3.);r+=(c+.04)*(SUNC*.22*sh*pow(max(dot(-V,SUN),0.),2.)+AMBT*.5)*f*ao;
 if(bk)r*=.8;r+=FLASH*vec3(.7,.12,.05);o=vec4(r,1.);}`],
rugd:[HEAD+rugv,HEAD+rugcut+`in vec2 u;in float fr;out vec4 o;void main(){if(cut(u*vec2(1.,1.42),u,fr)<0.)discard;o=vec4(1.);}`],
cat:[HEAD+catv,HEAD+`in vec3 B,N,P,CB;in float h,ln,tw;out vec4 o;
float vn(vec3 p){return texture(NOI,p.xy*.19+p.z*.13).b*.5+texture(NOI,p.zy*.23+p.x*.17).b*.5;}
void main(){
 vec3 g=B*74.,i=floor(g),f=fract(g)-.5;float r=hash2(i.xy+i.z*31.7),r2=hash2(i.zy+i.x*17.3);vec3 j=vec3(r-.5,r2-.5,fract(r*7.)-.5)*.5;float d=length(f-j);
 float tall=.45+.55*r2;if(h>0.02&&(h>tall||d>.62*(1.-h/tall*.75)))discard;
 float ns=vn(B*3.),x=abs(B.x),ey=B.z>.45&&B.y>1.5?length(vec2(x-.138,(B.y-1.69)*1.12)):9.;if(ey<.066&&h>.03)discard;bool nose=B.z>.68&&length(vec2(x*.8,B.y-1.585))<.030;
 vec3 gin=vec3(.60,.235,.06),dk=vec3(.27,.075,.018),cr=vec3(.82,.64,.44);
 float s;if(tw>.02)s=sin(tw*30.+ns*3.);else if(B.y>1.36)s=sin(x*30.+ns*5.+B.z*3.)*smoothstep(1.5,1.75,B.y)+sin(B.z*24.+B.y*10.)*(1.-smoothstep(1.5,1.75,B.y))*.7;else s=sin(B.y*17.+B.z*7.+ns*9.-x*4.);
 vec3 c=mix(gin,dk,smoothstep(.15,.75,s)*.85);c=mix(c,gin*1.25,.35*ns);
 float sp=smoothstep(.09,.03,x+(ns-.5)*.05)*step(B.z,.1)*step(tw,.02);c=mix(c,dk,sp*.75);
 float cm=smoothstep(.30,.5,B.z-abs(B.y-.9)*.12)*step(B.y,1.36)*smoothstep(.30,.16,x);cm=max(cm,smoothstep(.16,.07,B.y)*step(tw,.02)*step(.2,B.z));cm=max(cm,smoothstep(.55,.62,B.z)*step(1.36,B.y)*step(B.y,1.62));cm=max(cm,smoothstep(.88,.93,tw));c=mix(c,cr,cm);
 if(B.y>1.9)c=mix(c,vec3(.62,.30,.22),step(.38,B.z)*.8);
c*=.7+.5*r;if(nose)c=vec3(.50,.17,.14);c=mix(c,vec3(.03,.015,.01),smoothstep(.090,.068,ey));
 if(ey<.066){vec2 e=vec2(x-.138,B.y-1.69);c=mix(vec3(.75,.52,.05),vec3(.22,.36,.05),smoothstep(.02,.06,ey));c=mix(c,vec3(.004),smoothstep(.016,.010,length(e*vec2(1.,.36))));c=mix(c,vec3(.01),smoothstep(.056,.066,ey));c+=vec3(2.2)*smoothstep(.014,.008,length(e-vec2(-.016,.022)));}
 vec3 V=normalize(CAM-P),n=normalize(N),t=normalize(CB);float occ=mix(.30,1.,pow(h,.75));if(ln<.04)occ=.85;
 float sh=shadow(P+n*.16);float th=dot(t,normalize(V+SUN));float sp1=pow(max(1.-th*th,0.),26.);
 float df=.35*max(dot(n,SUN),0.)+.65*max((dot(n,SUN)+.35)/1.35,0.);
 float back=pow(max(dot(-V,SUN),0.),2.),rim=pow(1.-abs(dot(n,V)),2.);
 vec3 r3=c*(SUNC*df*mix(sh,1.,.12)+mix(AMBB,AMBT,.5+.5*n.y))*occ+SUNC*(c+.05)*sp1*.20*occ*max(dot(n,SUN)+.3,0.)+SUNC*(c*1.3+.05)*rim*(.16+back)*h*.85;
 r3*=mix(.55,1.,smoothstep(0.,.35,B.y));
 o=vec4(r3,1.);}`],
catd:[HEAD+catv,HEAD+`out vec4 o;void main(){o=vec4(1.);}`],
devil:[HEAD+`layout(location=0)in vec2 a;layout(location=5)in vec4 ia;layout(location=6)in vec4 ib;out vec2 u;out vec3 P;out float sd,al;
void main(){u=vec2(a.x,a.y*.5+.5);vec3 d=normalize(vec3(ia.x-CAM.x,0.,ia.z-CAM.z)),r=vec3(d.z,0.,-d.x);P=ia.xyz+r*a.x*5.2+vec3(0.,u.y*25.-.6,0.);P+=r*sin(u.y*3.+T*1.3+ib.w*9.)*1.5*u.y;sd=ib.w;al=ib.z;gl_Position=VP*vec4(P,1.);}`,
HEAD+`in vec2 u;in vec3 P;in float sd,al;out vec4 o;void main(){float y=u.y,w=.17+.55*pow(y,1.25)+.25*exp(-y*16.);float x=u.x/w;if(abs(x)>1.)discard;float a=asin(clamp(x,-1.,1.))/3.1416;
 float s=T*1.15;float d1=texture(NOI,vec2(a*.42+s*.55+sd,y*.62-s*.22+a*.3)).b,d2=texture(NOI,vec2(a*.9+s*.95+sd,y*1.7-s*.42+a*.6)).b,d3=texture(NOI,vec2(-a*.5+s*.6+sd*2.,y*.8-s*.3)).b;
 float edge=1.-x*x;float d=smoothstep(.34,.70,d1*.45+d2*.3+d3*.25)*pow(edge,.55);d*=(1.-smoothstep(.55,1.,y))*(.75+.6*exp(-y*7.));
 vec3 V=normalize(CAM-P);float bk=pow(max(dot(-V,SUN),0.),3.);vec3 c=vec3(.62,.36,.18)*(AMBT*1.1+AMBB*.6+SUNC*(.20+.12*x+.35*bk)*(.6+.8*d2));c=mix(c,c*.55,d*.45);
 float l=length(P-CAM);o=vec4(fog(c,P),d*al*.92*smoothstep(2.,9.,l));}`],
mote:[HEAD+`layout(location=0)in vec2 a;uniform float SPD;out vec2 u;out float al;
void main(){float i=float(gl_InstanceID);u=a;vec3 p=vec3(hash(i)*56.-28.,hash(i*1.7)*22.-6.,mod(hash(i*2.9)*90.-O-T*4.,90.)-6.);p.x+=CAM.x+sin(T*.7+i)*1.5;p.y+=CAM.y-4.+sin(T*.9+i*2.);
 vec4 A=VP*vec4(p,1.),B=VP*vec4(p+vec3(0.,0.,.02*SPD),1.);float s=max(.018*(.5+hash(i*4.)),A.w*.0011);A=a.x>0.?B:A;A.xy+=vec2(a.x*.4,a.y)*s;al=smoothstep(1.,6.,A.w)*(1.-smoothstep(50.,80.,A.w));gl_Position=A;}`,
HEAD+`in vec2 u;in float al;out vec4 o;void main(){float d=max(0.,1.-dot(u*vec2(.8,1.),u*vec2(.8,1.)));o=vec4(SUNC*.32+AMBT*.4,al*d*.55);}`],
sky:[HEAD+`layout(location=0)in vec2 a;out vec2 n;void main(){n=a;gl_Position=vec4(a,.99999,1.);}`,
HEAD+`in vec2 n;uniform vec3 R,U,F;uniform vec2 TAN;uniform float SNOW;out vec4 o;
float fb(vec2 p){return texture(NOI,p).b*.55+texture(NOI,p*2.17+.3).b*.28+texture(NOI,p*4.7+.7).b*.17;}
void main(){vec3 d=normalize(F+R*n.x*TAN.x+U*n.y*TAN.y);float y=max(d.y,0.),s=max(dot(d,SUN),0.);vec3 c=skyc(d);
 float ang=acos(clamp(dot(d,SUN),-1.,1.));
 if(NIGHT>.01){
  vec3 ax=normalize(vec3(.5,.55,-.35));float m=dot(d,ax);float az=atan(d.x,d.z);vec2 g=vec2(az*.32,d.y*.5);float cl=fb(g*.9),band=exp(-m*m*16.);float dustl=smoothstep(.42,.62,fb(g*1.7+4.));
  c+=NIGHT*band*(vec3(.10,.10,.17)*cl*1.5+vec3(.16,.10,.09)*pow(cl,3.)*2.)*(1.-.72*dustl)*smoothstep(0.,.25,d.y);
  for(int k=0;k<2;k++){float z=k==0?70.:150.;vec2 q=vec2(az*z*.9,d.y*z),i=floor(q),f=fract(q)-.5;float h=hash2(i+float(k)*91.);float w=k==0?.93:.80-.18*band;if(h>w){vec2 j=vec2(hash2(i+3.),hash2(i+9.))-.5;float r=length(f-j*.6);float b=pow(fract(h*771.),5.)*2.6+.22;c+=NIGHT*mix(vec3(1.,.8,.6),vec3(.7,.84,1.),fract(h*57.))*b*exp(-r*r*(k==0?90.:60.))*(.8+.2*sin(T*3.+h*99.))*smoothstep(.02,.22,d.y);}}
 }
 vec2 cp=d.xz/(d.y+.16);cp.y+=O*.00025;float cw=fb(cp*.055+vec2(T*.0006,0.)),c1=fb(vec2(cp.x*.05+cw*.22,cp.y*.17+cw*.1)),cov=smoothstep(.47,.74,c1)*smoothstep(.02,.16,d.y)*(1.-.55*NIGHT);
 vec3 cc=SKYH*.75+GLOW*(.22+1.2*pow(s,5.))+SUNC*.06;c=mix(c,cc,cov*.78);
 float disc=smoothstep(.0245,.0225,ang);if(NIGHT<.5)c+=SUNC*(disc*5.+.75*exp(-ang*17.)+.16*exp(-ang*4.2))*(1.-cov*.5);
 else{vec3 sr=normalize(cross(vec3(0,1,0),SUN)),su=cross(SUN,sr);vec2 p=vec2(dot(d,sr),dot(d,su));float md=smoothstep(.0400,.0385,ang);float ma=texture(NOI,p*2.3+.2).b;c=mix(c,vec3(2.3,2.25,2.05)*(.45+.75*smoothstep(.32,.62,ma)),md);c+=vec3(.5,.6,.8)*(.5*exp(-ang*14.)+.12*exp(-ang*4.));}
 float az=atan(d.x,d.z);for(int k=0;k<4;k++){float fk=float(k);vec2 q=vec2(az*(.16+.05*fk)+fk*.37+O*.0000035*(fk+1.),.13+fk*.21);float hh=(texture(NOI,q).b-.28)*.30*(1.-fk*.16)+(texture(NOI,q*5.1).b-.5)*.035+(texture(NOI,q*17.).b-.5)*.009;hh=max(hh,.0)+.012*(3.-fk);
  float e=smoothstep(-.0012,.0012,hh-d.y);if(e>0.){float far=1.-fk*.17;vec3 base=mix(vec3(.12,.075,.07),vec3(.09,.10,.15),far);float lt=texture(NOI,q*vec2(9.,9.)+d.y*3.).r;vec3 mc=base*(AMBT+SUNC*(.05+.22*smoothstep(.45,.75,lt)));mc=mix(mc,vec3(.75,.78,.84)*(AMBT*.8+SUNC*.18*lt),SNOW*smoothstep(.055,.085,d.y+(lt-.5)*.03));
   c=mix(c,mix(mc,fogc(d),.52+.40*far*exp(-d.y*7.)),e);}}
 o=vec4(c,1.);}`],
noise:[`#version 300 es
layout(location=0)in vec2 a;out vec2 u;void main(){u=a*.5+.5;gl_Position=vec4(a,0.,1.);}`,
`#version 300 es
precision highp float;in vec2 u;out vec4 o;
float h(vec2 p,float n){p=mod(p,n);vec3 q=fract(vec3(p.xyx)*.1031+n*.013);q+=dot(q,q.yzx+33.33);return fract((q.x+q.y)*q.z);}
float v(vec2 p,float n){vec2 i=floor(p),f=fract(p);f=f*f*f*(f*(f*6.-15.)+10.);return mix(mix(h(i,n),h(i+vec2(1,0),n),f.x),mix(h(i+vec2(0,1),n),h(i+vec2(1,1),n),f.x),f.y);}
float F(vec2 p){float s=0.,a=.5,n=5.;for(int i=0;i<7;i++){s+=a*v(p*n+float(i)*3.,n);a*=.52;n*=2.;}return s;}
void main(){float e=1./512.,c=F(u);o=vec4(.5+(F(u-vec2(e,0.))-F(u+vec2(e,0.)))*7.,.5+(F(u-vec2(0.,e))-F(u+vec2(0.,e)))*7.,clamp((c-.5)*1.7+.5,0.,1.),h(floor(u*512.),512.));}`],
down:[null,`#version 300 es
precision highp float;in vec2 u;uniform sampler2D A;uniform vec2 PX;uniform float CUT;out vec4 o;
void main(){vec3 c=vec3(0.);for(int i=0;i<4;i++){vec2 k=vec2(float(i&1),float(i>>1))*2.-1.;vec3 s=min(texture(A,u+k*PX).rgb,vec3(14.));c+=s/(1.+max(s.r,max(s.g,s.b))*.12);}c*=.25;float l=max(c.r,max(c.g,c.b));o=vec4(c*smoothstep(CUT,CUT+1.4,l),1.);}`],
blur:[null,`#version 300 es
precision highp float;in vec2 u;uniform sampler2D A;uniform vec2 PX;out vec4 o;
void main(){vec3 c=texture(A,u).rgb*.227;c+=(texture(A,u+PX*1.385).rgb+texture(A,u-PX*1.385).rgb)*.316;c+=(texture(A,u+PX*3.23).rgb+texture(A,u-PX*3.23).rgb)*.0703;o=vec4(c,1.);}`],
puff:[HEAD+`layout(location=0)in vec2 a;layout(location=5)in vec4 ia;layout(location=6)in vec4 ib;out vec2 u;out vec4 c;out vec3 P;out float s;
void main(){u=a;c=ib;s=ia.w;vec3 d=normalize(ia.xyz-CAM),r=normalize(vec3(d.z,0.,-d.x)),v=cross(d,r);P=ia.xyz+(r*a.x+v*a.y)*ia.w;gl_Position=VP*vec4(P,1.);}`,
HEAD+`in vec2 u;in vec4 c;in vec3 P;in float s;out vec4 o;void main(){float r=dot(u,u);if(r>1.)discard;float n=s>.3?smoothstep(.25,.75,texture(NOI,u*.16+c.a*.7+P.xz*.02).b):1.;vec3 V=normalize(CAM-P);o=vec4(c.rgb*(AMBT*1.2+SUNC*(.22+.3*pow(max(dot(-V,SUN),0.),3.))),(1.-r)*(1.-r)*c.a*n*smoothstep(1.,4.,length(P-CAM)));}`],
mask:[null,`#version 300 es
precision highp float;in vec2 u;uniform sampler2D A;uniform vec2 SP;uniform float ASP;out vec4 o;
void main(){vec3 c=min(texture(A,u).rgb,vec3(5.));vec2 d=(u-SP)*vec2(ASP,1.);float l=max(c.r,max(c.g,c.b));o=vec4(c*smoothstep(.75,2.4,l)*exp(-dot(d,d)*7.),1.);}`],
ray:[null,`#version 300 es
precision highp float;in vec2 u;uniform sampler2D A;uniform vec2 SP;uniform float LEN;out vec4 o;
void main(){vec2 k=(SP-u)*LEN/14.;float j=fract(sin(dot(gl_FragCoord.xy,vec2(12.9898,78.233)))*43758.5),w=1.,t=0.;vec2 p=u+k*j;vec3 c=vec3(0.);for(int i=0;i<14;i++){c+=texture(A,p).rgb*w;t+=w;p+=k;w*=.95;}o=vec4(c/t,1.);}`],
post:[null,`#version 300 es
precision highp float;in vec2 u;uniform sampler2D A,B,C,Y;uniform vec2 SP;uniform float T,FLASH,ASP,SV,SPD,EXPO;out vec4 o;
void main(){vec2 q=u-.5;float e=dot(q*vec2(1.,.9),q*vec2(1.,.9));vec3 c=vec3(0.);float j=fract(sin(dot(gl_FragCoord.xy,vec2(12.9898,78.233)))*43758.5);
 float am=SPD*smoothstep(.05,.42,e)*.075;for(int i=0;i<7;i++){float k=(float(i)+j)/7.;c+=texture(A,u-q*am*k).rgb;}c/=7.;
 vec2 sd=(u-SP)*vec2(ASP,1.);float an=atan(sd.y,sd.x),st=.80+.20*sin(an*7.+T*.13+sin(an*3.)*1.5)*sin(an*13.-T*.09);
 vec3 r=texture(Y,u).rgb*mix(1.,st,smoothstep(.04,.35,length(sd)));
 c+=texture(B,u).rgb*.16+texture(C,u).rgb*.20+r*vec3(1.,.86,.66)*.50*SV;c*=EXPO;c*=1.-e*.85;c=mix(c,c*vec3(1.15,.45,.4),FLASH*.55);
 c=mat3(.59719,.076,.0284,.35458,.90834,.13383,.04823,.01566,.83777)*c;c=(c*(c+.0245786)-.000090537)/(c*(.983729*c+.4329510)+.238081);c=mat3(1.60475,-.10208,-.00327,-.53108,1.10813,-.07276,-.07367,-.00605,1.07602)*c;
 c=pow(clamp(c,0.,1.),vec3(1./2.2));float l=dot(c,vec3(.3,.59,.11));c=mix(vec3(l),c,1.10);c=mix(c,c*vec3(.95,1.,1.06),(1.-l)*.5);
 c+=(fract(j*7.+T*13.7)-.5)*.026;o=vec4(c,1.);}`]
};
for(const k of['down','blur','mask','ray','post'])SH[k][0]=SH.noise[0];
