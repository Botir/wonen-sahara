{
const $=i=>document.getElementById(i),cv=$('c'),still=matchMedia('(prefers-reduced-motion:reduce)').matches,LOW=matchMedia('(pointer:coarse)').matches;
const {sin,cos,abs,min,max,PI,exp,floor,hypot,random,round}=Math,cl=(x,a,b)=>min(max(x,a),b),mix=(a,b,t)=>a+(b-a)*t,ss=(a,b,x)=>{x=cl((x-a)/(b-a),0,1);return x*x*(3-2*x)},{nrm,cross,dot,sub}=V3;
const gl=cv.getContext('webgl2',{antialias:false,alpha:false,powerPreference:'high-performance'});
if(!gl){$('start').querySelector('p').textContent='This game needs WebGL 2, which this browser does not offer.';$('fly').hidden=true;throw Error('no webgl2')}
const U0={NOI:3,SHT:4,RUGT:5,CLO:6};
const prog=([vs,fs],name)=>{const p=gl.createProgram();for(const[t,s]of[[gl.VERTEX_SHADER,vs],[gl.FRAGMENT_SHADER,fs]]){const h=gl.createShader(t);gl.shaderSource(h,s);gl.compileShader(h);gl.attachShader(p,h)}gl.linkProgram(p);return{p,name}};
const ready=P=>{const{p,name}=P;if(!gl.getProgramParameter(p,gl.LINK_STATUS)){const e=name+': '+gl.getAttachedShaders(p).map(h=>gl.getShaderInfoLog(h)).join(' ')+gl.getProgramInfoLog(p);window.GLERR=e;$('start').querySelector('p').textContent='The graphics could not start on this device.';throw Error(e)}
 P.u={};for(let i=0,n=gl.getProgramParameter(p,gl.ACTIVE_UNIFORMS);i<n;i++){const a=gl.getActiveUniform(p,i),k=a.name.replace('[0]','');P.u[k]=[gl.getUniformLocation(p,a.name),a.type]}};
const set=(P,o)=>{for(const k in o){const e=P.u[k];if(!e)continue;const[l,t]=e,v=o[k];t===gl.FLOAT?gl.uniform1f(l,v):t===gl.FLOAT_VEC2?gl.uniform2fv(l,v):t===gl.FLOAT_VEC3?gl.uniform3fv(l,v):t===gl.FLOAT_VEC4?gl.uniform4fv(l,v):t===gl.FLOAT_MAT3?gl.uniformMatrix3fv(l,false,v):t===gl.FLOAT_MAT4?gl.uniformMatrix4fv(l,false,v):gl.uniform1i(l,v)}};
const PR={};for(const k in SH)PR[k]=prog(SH[k],k);for(const k in PR)ready(PR[k]);
const use=(k,o)=>{const P=PR[k];gl.useProgram(P.p);set(P,U0);if(o)set(P,o);return P};
const buf=(d,t=gl.ARRAY_BUFFER,h=gl.STATIC_DRAW)=>{const b=gl.createBuffer();gl.bindBuffer(t,b);gl.bufferData(t,d,h);return b};
const attr=(sizes)=>{const st=sizes.reduce((a,b)=>a+b)*4;sizes.reduce((o,n,i)=>{gl.enableVertexAttribArray(i);gl.vertexAttribPointer(i,n,gl.FLOAT,false,st,o);return o+n*4},0)};
const vao=()=>{const a=gl.createVertexArray();gl.bindVertexArray(a);return a};
const flat=(data,size)=>{const a=vao();buf(new Float32Array(data));attr([size]);return{a,n:data.length/size}};
const strip=n=>{const d=[];for(let i=0;i<=n;i++)for(const s of[-1,1])d.push(i/n,s);return d};
const COLS=LOW?120:190,NR=LOW?1:.7,FR=LOW?1.8:1.4;
const G={tri:flat([-1,-1,3,-1,-1,3],2),row:flat(strip(COLS).map((v,i)=>i%2?v:v*2-1),2),row2:flat(strip(COLS/2).map((v,i)=>i%2?v:v*2-1),2),warp:flat(strip(96),2),quad:flat([-1,-1,1,-1,-1,1,1,1],2)};
{const d=[],q=(a,b,c,e)=>d.push(...a,...b,...c,...c,...b,...e),X=30,Y=56;for(let i=0;i<X;i++)for(let j=0;j<Y;j++){const p=(a,b)=>[(i+a)/X*2-1,(j+b)/Y*2-1,0];q(p(0,0),p(1,0),p(0,1),p(1,1))}
 for(const s of[-1,1])for(let i=0;i<110;i++)for(let k=0;k<5;k++){const x=(i+.5)/110*2-1,w=.0052;q([x-w,s,k/5+.001],[x+w,s,k/5+.001],[x-w,s,(k+1)/5],[x+w,s,(k+1)/5])}G.rug=flat(d,3)}
{const a=vao();buf(CAT.v);attr([3,3,3]);buf(CAT.i,gl.ELEMENT_ARRAY_BUFFER);G.cat={a,n:CAT.i.length};if(CAT.v.length/9>65535)throw Error('cat')}
const MAXI=200,O3={},inst=ib=>{gl.bindBuffer(gl.ARRAY_BUFFER,ib);for(const i of[5,6]){gl.enableVertexAttribArray(i);gl.vertexAttribPointer(i,4,gl.FLOAT,false,32,(i-5)*16);gl.vertexAttribDivisor(i,1)}};
for(const k in SHAPES){const s=SHAPES[k],a=vao();if(s.v.length/13>65535)throw Error(k);buf(new Float32Array(s.v));attr([3,3,3,2,2]);buf(new Uint16Array(s.i),gl.ELEMENT_ARRAY_BUFFER);const ib=buf(MAXI*32,gl.ARRAY_BUFFER,gl.DYNAMIC_DRAW);inst(ib);let rad=0;for(let i=0;i<s.v.length;i+=13)rad=Math.max(rad,Math.hypot(s.v[i],s.v[i+2]));O3[k]={a,ib,n:s.i.length,d:new Float32Array(MAXI*8),c:0,rad:rad+1,L:[[],[],[]]}}
for(const k of['devil','puff']){const a=vao();buf(new Float32Array([-1,-1,1,-1,-1,1,1,1]));attr([2]);const ib=buf(MAXI*32,gl.ARRAY_BUFFER,gl.DYNAMIC_DRAW);inst(ib);O3[k]={a,ib,n:0,d:new Float32Array(MAXI*8),c:0,rad:6,L:[[],[],[]]}}
let VIEW=null;const NEARD=118;
const put=(k,x,y,z,rot,sx,sy,p,seed)=>{const o=O3[k],dx=x-VIEW.C[0],dz=z-VIEW.C[2],d=dx*VIEW.F[0]+dz*VIEW.F[2],rd=o.rad*sx,vis=d>-rd&&Math.abs(dx*VIEW.R[0]+dz*VIEW.R[2])<Math.max(d,0)*VIEW.w+rd*1.6+2,near=z<VIEW.pz+NEARD;if(vis||near)o.L[vis?near?1:2:0].push(x,y,z,rot,sx,sy,p,seed)};
const upload=()=>{for(const k in O3){const o=O3[k],[a,b,c]=o.L;o.s=a.length/8;o.m=(a.length+b.length)/8;let n=0;for(const l of o.L)for(let i=0;i<l.length&&n<MAXI*8;i++)o.d[n++]=l[i];o.c=n/8;a.length=b.length=c.length=0;if(o.c){gl.bindBuffer(gl.ARRAY_BUFFER,o.ib);gl.bufferSubData(gl.ARRAY_BUFFER,0,o.d,0,n)}}};
const I3=[1,0,0,0,1,0,0,0,1],SOLID=Object.keys(SHAPES);
const from=(o,k)=>{gl.bindVertexArray(o.a);gl.bindBuffer(gl.ARRAY_BUFFER,o.ib);for(const i of[5,6])gl.vertexAttribPointer(i,4,gl.FLOAT,false,32,(i-5)*16+k*32)};
const objects=(P,sh)=>{for(const k of SOLID){const o=O3[k],a=sh?0:o.s,b=sh?Math.min(o.m,o.c):o.c;if(b<=a)continue;set(PR[P],{M:I3});from(o,a);gl.drawElementsInstanced(gl.TRIANGLES,o.n,gl.UNSIGNED_SHORT,0,b-a)}};
const par=(t,o)=>{for(const k in o)gl.texParameteri(t,gl[k],o[k])},aniso=gl.getExtension('EXT_texture_filter_anisotropic'),AN=()=>aniso&&gl.texParameterf(gl.TEXTURE_2D,aniso.TEXTURE_MAX_ANISOTROPY_EXT,LOW?4:12);
{const t=gl.createTexture(),f=gl.createFramebuffer();gl.activeTexture(gl.TEXTURE3);gl.bindTexture(gl.TEXTURE_2D,t);gl.texStorage2D(gl.TEXTURE_2D,10,gl.RGBA8,512,512);par(gl.TEXTURE_2D,{TEXTURE_MIN_FILTER:gl.NEAREST});gl.bindFramebuffer(gl.FRAMEBUFFER,f);gl.framebufferTexture2D(gl.FRAMEBUFFER,gl.COLOR_ATTACHMENT0,gl.TEXTURE_2D,t,0);gl.viewport(0,0,512,512);gl.useProgram(PR.noise.p);gl.bindVertexArray(G.tri.a);gl.drawArrays(gl.TRIANGLES,0,3);par(gl.TEXTURE_2D,{TEXTURE_MIN_FILTER:gl.LINEAR_MIPMAP_LINEAR,TEXTURE_MAG_FILTER:gl.LINEAR,TEXTURE_WRAP_S:gl.REPEAT,TEXTURE_WRAP_T:gl.REPEAT});AN();gl.generateMipmap(gl.TEXTURE_2D);gl.deleteFramebuffer(f)}
{gl.activeTexture(gl.TEXTURE5);gl.bindTexture(gl.TEXTURE_2D,gl.createTexture());gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL,true);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA8,gl.RGBA,gl.UNSIGNED_BYTE,rugPicture());gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL,false);par(gl.TEXTURE_2D,{TEXTURE_MIN_FILTER:gl.LINEAR_MIPMAP_LINEAR,TEXTURE_MAG_FILTER:gl.LINEAR,TEXTURE_WRAP_S:gl.CLAMP_TO_EDGE,TEXTURE_WRAP_T:gl.CLAMP_TO_EDGE});AN();gl.generateMipmap(gl.TEXTURE_2D)}
{gl.activeTexture(gl.TEXTURE6);gl.bindTexture(gl.TEXTURE_2D,gl.createTexture());gl.texStorage2D(gl.TEXTURE_2D,1,gl.RGBA32F,11,17);par(gl.TEXTURE_2D,{TEXTURE_MIN_FILTER:gl.NEAREST,TEXTURE_MAG_FILTER:gl.NEAREST,TEXTURE_WRAP_S:gl.CLAMP_TO_EDGE,TEXTURE_WRAP_T:gl.CLAMP_TO_EDGE})}
const SM=2048,smf=gl.createFramebuffer();{const t=gl.createTexture();gl.activeTexture(gl.TEXTURE4);gl.bindTexture(gl.TEXTURE_2D,t);gl.texStorage2D(gl.TEXTURE_2D,1,gl.DEPTH_COMPONENT24,SM,SM);par(gl.TEXTURE_2D,{TEXTURE_MIN_FILTER:gl.LINEAR,TEXTURE_MAG_FILTER:gl.LINEAR,TEXTURE_WRAP_S:gl.CLAMP_TO_EDGE,TEXTURE_WRAP_T:gl.CLAMP_TO_EDGE,TEXTURE_COMPARE_MODE:gl.COMPARE_REF_TO_TEXTURE,TEXTURE_COMPARE_FUNC:gl.LEQUAL});gl.bindFramebuffer(gl.FRAMEBUFFER,smf);gl.framebufferTexture2D(gl.FRAMEBUFFER,gl.DEPTH_ATTACHMENT,gl.TEXTURE_2D,t,0);gl.drawBuffers([gl.NONE]);gl.readBuffer(gl.NONE)}
gl.activeTexture(gl.TEXTURE0);
const hf=gl.getExtension('EXT_color_buffer_float')||gl.getExtension('EXT_color_buffer_half_float');gl.getExtension('OES_texture_float_linear');
const IF=hf?gl.RGBA16F:gl.RGBA8,TY=hf?gl.HALF_FLOAT:gl.UNSIGNED_BYTE;let RT=null,scale=1,W=0,H=0;
const tex=(w,h)=>{const t=gl.createTexture();gl.bindTexture(gl.TEXTURE_2D,t);gl.texImage2D(gl.TEXTURE_2D,0,IF,w,h,0,gl.RGBA,TY,null);par(gl.TEXTURE_2D,{TEXTURE_MIN_FILTER:gl.LINEAR,TEXTURE_MAG_FILTER:gl.LINEAR,TEXTURE_WRAP_S:gl.CLAMP_TO_EDGE,TEXTURE_WRAP_T:gl.CLAMP_TO_EDGE});const f=gl.createFramebuffer();gl.bindFramebuffer(gl.FRAMEBUFFER,f);gl.framebufferTexture2D(gl.FRAMEBUFFER,gl.COLOR_ATTACHMENT0,gl.TEXTURE_2D,t,0);return{t,f,w,h}};
const size=()=>{const cw=innerWidth||1,ch=innerHeight||1,d=min(devicePixelRatio||1,2),k=min(1,Math.sqrt((LOW?1.3e6:2.4e6)/(cw*ch*d*d)))*d*scale,w=max(2,cw*k|0),h=max(2,ch*k|0);if(w===W&&h===H)return;W=w;H=h;cv.width=W;cv.height=H;
 if(RT){for(const x of RT.all){gl.deleteTexture(x.t);gl.deleteFramebuffer(x.f)}gl.deleteFramebuffer(RT.m);gl.deleteRenderbuffer(RT.r);gl.deleteRenderbuffer(RT.z)}
 const s=min(4,gl.getInternalformatParameter(gl.RENDERBUFFER,IF,gl.SAMPLES)[0]||0),m=gl.createFramebuffer(),r=gl.createRenderbuffer(),z=gl.createRenderbuffer();gl.bindFramebuffer(gl.FRAMEBUFFER,m);for(const[b,f,a]of[[r,IF,gl.COLOR_ATTACHMENT0],[z,gl.DEPTH_COMPONENT24,gl.DEPTH_ATTACHMENT]]){gl.bindRenderbuffer(gl.RENDERBUFFER,b);gl.renderbufferStorageMultisample(gl.RENDERBUFFER,s,f,W,H);gl.framebufferRenderbuffer(gl.FRAMEBUFFER,a,gl.RENDERBUFFER,b)}
 const q=n=>tex(max(1,W>>n),max(1,H>>n));RT={m,r,z,c:tex(W,H),a:q(2),b:q(2),a2:q(4),b2:q(4),r1:q(2),r2:q(2)};RT.all=[RT.c,RT.a,RT.b,RT.a2,RT.b2,RT.r1,RT.r2]};
const BL=650,NB=5,bio=z=>{const b=max(z,0)/BL;return[floor(b),ss(.84,1,b-floor(b))]},pick=(v,z)=>{const[i,f]=bio(z);return mix(v[i%NB],v[(i+1)%NB],f)};
const cen=z=>sin(z*.0109)*13+sin(z*.0047+1)*20;
const dune=(x,z)=>{const u=x*.0165+z*.0098+.5*sin(x*.013-z*.017)+.3*sin(z*.019+1.3),f=u-floor(u);return(f<.7?(f/.7)**1.6:((1-f)/.3)**1.2)*(.62+.38*sin(x*.017+z*.011+2))};
const crag=(x,z)=>{const q=v=>Math.sqrt(v*v+.012),a=1-q(sin(x*.027+1.4*sin(z*.013))),b=1-q(sin(z*.037+x*.021+1.1*sin(x*.031))),c=1-q(sin(x*.093-z*.071+sin(z*.09)));return a*a*.55+b*b*.35+c*c*.13*(a+b)};
const land=(x,z)=>{const a=abs(x-cen(z)),s=ss(12,78,a),d=pick([1,0,0,0,1],z),m=pick([0,0,1,0,0],z),c=pick([0,1,0,1,0],z);return d*(dune(x,z)*(1.1+15*s)+dune(x*2.3+40,z*2.1)*(.5+2.2*s)+s*3)+m*(crag(x,z)*66*s+s*4+.3*sin(x*.21)*sin(z*.17)-1.7*(1-ss(4.5,9,a)))+c*(s*8*(.6+.4*sin(x*.05)*sin(z*.043))+.25*sin(x*.13+z*.1))};
const LT=[
 [[.07,.17,.42],[.78,.50,.31],[1.0,.52,.20],[6.0,3.7,1.9],[.30,.36,.52],[.34,.19,.10],.27,0,0,0,.86],
 [[.06,.19,.47],[.80,.62,.46],[1.0,.60,.28],[6.0,4.1,2.4],[.34,.40,.54],[.36,.23,.14],.33,.75,0,0,.84],
 [[.055,.17,.46],[.62,.61,.60],[.85,.66,.44],[5.8,4.5,3.1],[.32,.42,.58],[.27,.20,.14],.40,0,0,1,.84],
 [[.10,.11,.30],[.86,.36,.19],[1.25,.42,.12],[5.6,2.5,.95],[.34,.29,.42],[.36,.17,.09],.20,1,0,0,.92],
 [[.006,.014,.045],[.045,.075,.15],[.10,.13,.20],[.62,.82,1.25],[.050,.075,.145],[.045,.05,.07],.34,1,1,.5,1.55]];
const NAMES=['Erg Chebbi','The Grand Souk','The High Atlas','The Red Medina','Sahara Night'];
const CX=11,CY=17,REST=[],LINK=[];for(let j=0;j<CY;j++)for(let i=0;i<CX;i++){const u=i/(CX-1)*2-1,v=j/(CY-1)*2-1;REST.push([u*1.9,v*2.7,u,v,1-exp(-(u*u*1.5+(v-.05)**2*2)*1.7)]);const k=j*CX+i;for(const[a,b,w]of[[1,0,1],[0,1,1],[1,1,.5],[-1,1,.5],[2,0,.35],[0,2,.35]])if(i+a<CX&&i+a>=0&&j+b<CY)LINK.push([k,k+b*CX+a,hypot(a*3.8/(CX-1),b*5.4/(CY-1)),w])}
const newCloth=()=>{const p=new Float32Array(CX*CY*4);REST.forEach((r,i)=>{p[i*4]=r[0];p[i*4+2]=r[1]});return{p,o:p.slice(),t:0}};
const clothStep=(S,dt,kick)=>{const C=S.rug,p=C.p,o=C.o,h=1/120;C.t=min(C.t+dt,.05);if(kick)for(let k=0;k<REST.length;k++){const r=REST[k];o[k*4+1]-=(sin(r[2]*4+kick)*.5-.5)*.10*r[4]}
 while(C.t>=h){C.t-=h;const t=S.t,sp=S.v/50,ix=cl(-S.ax*.30,-22,22),iy=cl(-S.ay*.34,-26,26),ra=cl(S.ra||0,-60,60)*.22;for(let k=0;k<REST.length;k++){const[X,Z,u,v,f]=REST[k],q=k*4,w=.35+.65*(.5-.5*v),ty=sin(v*3.4-t*6.5*sp-.4)*.11*w+sin(v*2+u*2.4+t*3.3)*.05+max(v,0)**4*.40+u*u*.07-(1-f)*.05,K=300-262*f,gust=sin(t*9.1*sp+v*5+u*2.3)*sin(t*3.7+u*1.7)*5*sp*f*w;
   const vx=(p[q]-o[q])*.972,vy=(p[q+1]-o[q+1])*.972,vz=(p[q+2]-o[q+2])*.972;o[q]=p[q];o[q+1]=p[q+1];o[q+2]=p[q+2];p[q]+=vx+((X-p[q])*K+ix*f)*h*h;p[q+1]+=vy+((ty-p[q+1])*K+iy*f-ra*u*1.9*f+gust)*h*h;p[q+2]+=vz+((Z-p[q+2])*K)*h*h}
  for(let n=0;n<3;n++)for(const[a,b,L,w]of LINK){const i=a*4,j=b*4,x=p[j]-p[i],y=p[j+1]-p[i+1],z=p[j+2]-p[i+2],d=Math.sqrt(x*x+y*y+z*z)||1,g=(d-L)/d*.5*w;p[i]+=x*g;p[i+1]+=y*g;p[i+2]+=z*g;p[j]-=x*g;p[j+1]-=y*g;p[j+2]-=z*g}}};
let S;const best=()=>{try{return+localStorage.getItem('woven-sahara-best')||0}catch(e){return 0}},FRONT=172;
const fresh=demo=>({demo,t:0,z:demo?180:30,x:0,y:7,vx:0,vy:0,tx:0,ty:6,v:demo?28:36,yarn:0,combo:0,ct:0,mend:0,hole:[0,0,0],hs:[0,0,0],inv:0,flash:0,shake:0,dead:0,things:[],nz:0,nd:0,log:[],lz:0,lg:0,lh:0,bi:-1,cam:null,ns:0,ax:0,ay:0,ra:0,kick:0,spd:36,roll:0,rv:0,pt:0,pv:0,boost:0,hop:0,hv:0,lean:0,pit:0,ear:0,puff:0,paw:[0,0],look:0,tl:[0,0,0,0,0,0,0,0],puffs:[],low:0,rug:newCloth(),no:1000+floor(random()*98999)});
const add=(k,z,off,y,o={})=>S.things.push({k,z,x:cen(z)+off,y,off,rot:0,sx:1,sy:1,seed:random(),...o}),ground=(z,off)=>land(cen(z)+off,z);
const spawn=()=>{const far=S.z+FRONT+56,trip=S.demo?S.z:S.z-30;
 while(S.nd<far){const z=S.nd,b=bio(z+20)[0]%NB;S.nd+=[13,6.2,6.5,8.5,15][b];for(const sd of[-1,1]){if(random()<.14)continue;const r=random();let off=sd*(17+random()*random()*60);const face=sd*PI/2,at=(k,o={},sink=0)=>add(k,z,off,ground(z,off)-sink,{rot:random()*6.28,...o}),tree=()=>at(random()<.55?'palm':'palm2',{sx:.8+random()*.45,sy:.75+random()*.5});
  const crowd=(n,a,w)=>{for(let i=0;i<n;i++){const f=sd*(a+random()*w),zz=z+random()*7-3;add('man',zz,f,ground(zz,f),{rot:random()<.6?face+random()-.5:random()*6.28,sx:1.1,sy:1.05+random()*.2})}};
  const stall=()=>{off=sd*(15.6+random()*1.2);at(['stall','stall','rugshop','potshop'][floor(random()*4)],{rot:face+random()*.16-.08,sx:1.08,sy:1.08},.05)};
  const house=(a,w)=>{off=sd*(a+random()*random()*w);const q=random();if(q<.36)at('house',{rot:floor(random()*4)*PI/2+random()*.1,sx:.95+random()*.5,sy:.9+random()*.7},.3);else if(q<.68)at('shop',{rot:face,sx:1+random()*.15,sy:.95+random()*.35},.2);else if(q<.80)at('dome',{rot:face,sx:.95+random()*.3,sy:1},.2);else if(q<.91)at('arcade',{rot:face,sx:1,sy:1},.2);else at('minaret',{rot:0,sx:1,sy:.9+random()*.35})};
  if(b===0||b===4){if(r<.10){off=sd*(24+random()*12);at('tent',{rot:random()*.8-.4,sx:1+random()*.3,sy:1.1});add('man',z-6,off-sd*3,ground(z-6,off-sd*3),{sx:1.1,sy:1.1,rot:3})}else if(r<.34){const n=1+floor(random()*3);for(let i=0;i<n;i++){off+=sd*(2+random()*3);tree()}}else if(r<.42)at('rock',{sx:.5+random(),sy:.5+random()*.8},.4);else if(r<.47){off=sd*(38+random()*30);at('kasbah',{rot:random()*.6-.3,sx:1,sy:.9},.8)}
   else if(r<(trip>500?.58:.50)&&z>(S.cv||0)){S.cv=z+170;const f=sd*(15+random()*9),n=3+floor(random()*4);for(let i=0;i<n;i++){const zz=z+i*5.6;add('camel',zz,f,ground(zz,f)-.02,{rot:PI,sx:1.05,sy:1.05,walk:-1.1});if(i%2===0)add('man',zz-2.4,f+1.2,ground(zz-2.4,f+1.2),{rot:PI,sx:1.1,sy:1.1,walk:-1.1})}}
   else if(r<.62){off=sd*(26+random()*18);at('dome',{rot:face,sx:.9,sy:.9},.4)}
   if(b===4&&random()<.7)add('lantern',z+random()*8,sd*(7+random()*40),7+random()*34,{fl:1,sx:.8+random()*.5,sy:.8+random()*.5})}
  else if(b===1){if(r<.80)stall();else tree();house(26,14);if(random()<.5){const f=sd*(46+random()*30);add(random()<.7?'house':'minaret',z,f,ground(z,f)-.4,{rot:floor(random()*4)*PI/2,sx:1.2,sy:1.1+random()*.5})}crowd(1+floor(random()*3),12.6,2.2)}
  else if(b===2){if(r<.62){off=sd*(8.5+random()*13);tree()}else if(r<.84)at('rock',{sx:.6+random()*2.2,sy:.6+random()*2},.5);else if(r<.92){off=sd*(30+random()*16);at('kasbah',{rot:random()*.8-.4,sx:.9,sy:1},1.5)}}
  else{if(r<.30)stall();else if(r<.42)tree();house(24,40);if(random()<.12){off=sd*(38+random()*24);at('kasbah',{rot:random()*.4-.2},.6)}if(random()<.45)crowd(1,12.6,2);if(random()<.3)add('lantern',z+random()*6,sd*(13+random()*10),6+random()*7,{fl:1,sx:.7,sy:.7})}}}
 if(!S.ns)S.ns=S.z+30;while(S.ns<far){const z=S.ns,b=bio(z)[0]%NB;S.ns+=b===1?34:b===3?62:40;if(b===1||b===3)add('lamps',z,0,ground(z,0)-.1,{sx:1,sy:1})}
 if(!S.nz)S.nz=S.z+(S.demo?70:150);
 while(S.nz<far){const z=S.nz,hard=min(z/5500,1),b=bio(z)[0]%NB,city=b===1||b===3,off=(random()*2-1)*9,O=[['gate',city?3:1],['tower',b===1?1.5:3],['devil',city||b===2?.4:3],['bird',trip>350?2.4+hard:0],['rugline',trip>600||b===1?(city?3:1):0],['balloon',trip>1300?(city?1:2.2):0]];let q=random()*O.reduce((a,o)=>a+o[1],0),k='tower';for(const[n,w]of O){q-=w;if(q<=0){k=n;break}}
  if(k==='gate'){const g=off*.35;add('gate',z,g,ground(z,0)-1,{solid:'gate'});for(let i=-3;i<=3;i++)add('yarn',z+i*4.6,g,5.4+cos(i*.5)*2,{ball:1})}
  else if(k==='tower'){const n=random()<.35+hard*.4?2:1,s=random()<.5?-1:1;for(let i=0;i<n;i++)add('tower',z+i*14,(i?-1:1)*s*(2+random()*6),ground(z+i*14,0)-.8,{solid:'post',r:1.8,sy:.95+random()*.25,rot:random()*.5});line(z+4,-s*6,6)}
  else if(k==='devil'){const n=1+(random()<.35+hard*.5);for(let i=0;i<n;i++)add('devil',z+i*16,off*(i?-1:1),0,{solid:'devil',r:1.5,ph:random()*6,o0:off*(i?-1:1)});line(z-12,cl(-off,-8,8),7)}
  else if(k==='bird'){const n=2+floor(random()*(2+hard*2)),y=4.5+random()*5,s=random()<.5?-1:1;for(let i=0;i<n;i++)add('bird',z+34+abs(i-(n-1)/2)*5,off*.7+(i-(n-1)/2)*4.6,y+random()*.8,{solid:'bird',sx:.82,sy:.82,rot:PI,by:y,cr:-s*(1+random())});line(z,cl(-off,-9,9),7)}
  else if(k==='rugline'){add('rugline',z,off*.4,ground(z,0)-.2,{solid:'rugline'});for(let i=-3;i<=3;i++)add('yarn',z+i*4.6,off*.4,10.4-i*i*.35,{ball:1})}
  else{const s=random()<.5?-1:1;add('balloon',z,s*(3+random()*5),14.4,{solid:'balloon',by:14.4,rot:random()*6});line(z-10,-s*6,8)}
  S.nz+=mix(58,40,hard)+random()*13}};
const line=(z,off,n)=>{const a=random()*6,w=random()*4,h=4+random()*4;for(let i=0;i<n;i++)add('yarn',z+i*4.6,cl(off+sin(a+i*.45)*w,-11,11),h+sin(a*2+i*.5)*1.8,{ball:1})};
const puff=(x,y,z,s,c,a,life,vx=0,vy=0,vz=0,g=0,grow=0)=>{if(S.puffs.length<110)S.puffs.push({x:cen(z)+x,y,z,s,c,a,t:0,life,vx,vy,vz,g,grow})};
const say=t=>{const p=$('pop');p.textContent=t;p.classList.remove('go');void p.offsetWidth;p.classList.add('go')};
const hurt=(why,o)=>{if(S.inv>0||S.dead)return;S.inv=1.7;if(o&&why!=='gate')S.vx+=(S.x>=o.off?1:-1)*13;else S.vx-=(S.x>0?1:-1)*(why==='gate'?9:0);S.vy+=3;S.kick=random()*6+.1;S.hv=4.2;S.puff=1;for(let i=0;i<16;i++)puff(S.x+random()*2-1,S.y+random(),S.z+random()*2,.05+random()*.07,[[.75,.08,.05],[.9,.7,.4],[.05,.3,.35]][i%3],1,.9,random()*9-4.5,random()*6,S.v*.7+random()*12,9);S.flash=1;S.shake=still?0:1;S.combo=0;S.lh=1;if(!S.demo){Snd.hit();navigator.vibrate?.(60)}const i=S.hole.indexOf(0);if(S.demo)return;if(i<0){S.dead=.001;say('Unravelled');return}S.hole[i]=1;say({devil:'Dust devil',bird:'Stork!',balloon:'Bumped',rugline:'Tangled'}[why]||'Torn')};
const pilot=()=>{let bx=0,by=6,bc=1e9;for(let x=-10;x<=10;x+=2)for(let y=3;y<=11.4;y+=2.1){let c=abs(x-S.x)*.12+abs(y-S.y)*.12+abs(x)*.05;for(const o of S.things){const d=o.z-S.z;if(d<-2||d>46||o.fl)continue;const dx=o.off-x;if(o.ball){if(d<30)c-=2.2*exp(-(dx*dx+(o.y-y)**2)/5)*(1-d/34)}else if(o.solid==='gate'){if(abs(abs(dx)-9)<4.2)c+=30}else if(o.solid==='bird')c+=26*exp(-(dx*dx+(o.y-y)**2)/13);else if(o.solid==='rugline'){if(abs(dx)<10.8&&y<8.4)c+=30}else if(o.solid==='balloon'){c+=30*exp(-(dx*dx+(max(0,14.4-y)*.75)**2)/46)+(y<6.6?24*exp(-(dx*dx+(4.6-y)**2)/9):0)}else if(o.solid)c+=30*exp(-dx*dx/11)}if(c<bc){bc=c;bx=x;by=y}}S.tx=bx;S.ty=by};
const keys={},step=dt=>{S.t+=dt;const k=S.dead?max(0,1-S.dead*.55):1;S.v=S.demo?28:36+min(32,S.z/180);S.z+=S.v*k*dt;
 if(S.demo)pilot();else{const kx=(keys.ArrowRight||keys.KeyD?1:0)-(keys.ArrowLeft||keys.KeyA?1:0),ky=(keys.ArrowUp||keys.KeyW?1:0)-(keys.ArrowDown||keys.KeyS?1:0);S.tx=cl(S.tx+kx*30*dt,-12,12);S.ty=cl(S.ty+ky*21*dt,2.4,13)}
 const w=S.demo?14:60,c=S.demo?7.5:13.2,gy=ground(S.z+3,S.x),hg=S.y-gy;S.ax=cl((S.tx-S.x)*w-S.vx*c,-120,120)+(sin(S.t*.9)+sin(S.t*2.3))*.9;S.ay=cl((S.ty-S.y)*w-S.vy*c,-95,95)-abs(S.roll)*7+(hg<2.4?(2.4-hg)*70:0)+sin(S.t*1.7)*1.2;
 S.vx+=S.ax*dt;S.vy+=S.ay*dt;S.x+=S.vx*dt;S.y+=S.vy*dt;S.boost+=(cl(-S.vy*1.5,-7,13)-S.boost)*min(1,dt*1.6);S.z+=S.demo||S.dead?0:S.boost*dt;
 S.ra=(cl(-S.vx*.034-S.ax*.0035,-.72,.72)-S.roll)*130-S.rv*15;S.rv+=S.ra*dt;S.roll+=S.rv*dt;S.pv+=((cl(S.vy*.036+S.ay*.0012,-.5,.45)-S.pt)*110-S.pv*14)*dt;S.pt+=S.pv*dt;clothStep(S,dt,S.kick);S.kick=0;
 S.puff*=exp(-dt*1.1);S.hv-=17*dt;S.hop=S.hop+S.hv*dt;if(S.hop<0){S.hop=0;S.hv=S.hv<-2?-S.hv*.25:0}
 {let reach=0,side=0,eye=S.vx*.03,al=0;for(const o of S.things){const d=o.z-S.z;if(d<0||d>26)continue;const dx=o.off-S.x,dy=o.y-S.y;if(o.ball&&d<11&&abs(dx)<4.5&&abs(dy)<4){const q=1-d/11;if(q>reach){reach=q;side=dx;eye=Math.atan2(dx,d+3)}}if(o.solid&&abs(dx)<6&&d<20)al=max(al,1-d/20)}
  const k=min(1,dt*9),T=S.tl,wx=-S.vx*.032+sin(S.t*2.1)*.30,wy=-S.vy*.03+sin(S.t*1.5)*.08+S.puff*.35,sp=(i,to,K,D)=>{T[i+1]+=((to-T[i])*K-T[i+1]*D)*dt;T[i]+=T[i+1]*dt};sp(0,wx,70,7);sp(2,wy,70,8);sp(4,T[0]*1.5+sin(S.t*2.1-1.1)*.30,46,5);sp(6,T[2]*1.3+sin(S.t*2.9)*.10,46,6);
  S.paw[0]+=((side>=0?reach:0)-S.paw[0])*k;S.paw[1]+=((side<0?reach:0)-S.paw[1])*k;S.lean+=(cl(S.roll*.85-S.ax*.001,-.55,.55)-S.lean)*k;S.pit+=(cl((S.spd-36)*.006-S.pt*.5+reach*.16,-.25,.5)-S.pit)*k;S.ear+=(max(al,S.puff,(S.spd-46)*.02)-S.ear)*k;
  const turn=S.demo?ss(6,7,S.t%13)*(1-ss(9.6,10.6,S.t%13)):0;S.look+=(mix(cl(eye,-.8,.8)+sin(S.t*.5)*.1,-2.15,turn)-S.look)*min(1,dt*7)}
 S.spd=S.v+S.boost;
 if(!S.demo||1){const kd=bio(S.z)[0]%NB;if(hg<4.6&&(kd===0||kd===4)&&random()<dt*34)puff(S.x+random()*3-1.5,gy+.2,S.z-1+random()*2,.5+random()*.5,[.62,.38,.20],.30*(1-hg/6),1.1,random()*3-1.5,1+random()*1.4,S.v*.35,0,1.6)}
 for(const p of S.puffs){p.t+=dt;p.x+=p.vx*dt;p.y+=p.vy*dt;p.z+=p.vz*dt;p.vy-=p.g*dt;p.s+=p.grow*dt}if(S.puffs.length)S.puffs=S.puffs.filter(p=>p.t<p.life&&p.z>S.z-12);
 if(S.dead){S.dead+=dt;if(S.dead>2.3&&!S.done){S.done=1;finish()}}
 S.inv=max(0,S.inv-dt);S.flash*=exp(-dt*5);S.shake*=exp(-dt*4);S.ct-=dt;if(S.ct<0)S.combo=0;for(let i=0;i<3;i++)S.hs[i]+=(S.hole[i]-S.hs[i])*min(1,dt*9);
 spawn();
 for(const o of S.things){const d=o.z-S.z;if(d>70)continue;
  if(o.walk){o.z+=o.walk*dt;o.x=cen(o.z)+o.off;o.y=land(o.x,o.z)-.02}
  if(o.solid==='bird'){o.z-=dt*9;o.off+=(o.cr+sin(S.t*.8+o.seed*9)*1.4)*dt;o.y=o.by+sin(S.t*1.1+o.seed*7)*.7;o.x=cen(o.z)+o.off;o.rot=PI-o.cr*.10}
  if(o.solid==='balloon'){o.y=o.by+sin(S.t*.5+o.seed*9)*.5;o.x=cen(o.z)+o.off}
  if(o.got){o.got+=dt;continue}const dx=o.off-S.x,dy=o.y-S.y;
  if(o.solid&&!o.wh&&d<3&&abs(dx)<14&&!S.demo&&S.t-(S.wt||-9)>.35){o.wh=1;S.wt=S.t;Snd.whoosh(dx/12)}
  if(o.ball){if(abs(d)<2.6&&!S.dead&&hypot(dx,dy-.6)<2.7){o.got=.001;S.yarn++;for(let i=0;i<5;i++)puff(o.off+random()-.5,o.y+random()-.5,o.z,.05+random()*.05,[2.2,1.3,.35],1,.5,random()*5-2.5,random()*4,S.v*.75,5);S.lg++;S.combo++;S.ct=1.2;if(!S.demo)Snd.yarn(S.combo-1);S.mend++;if(S.mend>=30){S.mend=0;const h=S.hole.lastIndexOf(1);if(h>=0){S.hole[h]=0;say('Mended');Snd.good()}}}}
  else if(o.solid&&!o.past&&d<1.6&&d>-1.8&&!S.dead){
   if(o.solid==='gate'){if(abs(abs(dx)-9)<3.4)hurt('gate');else if(d<0){o.past=1;if(abs(dx)<6&&!S.demo){S.yarn+=5;S.lg+=2;say('Through the gate');Snd.good()}}}
   else if(o.solid==='bird'){if(abs(dx)<2.9&&abs(dy-.3)<1.5){o.past=1;hurt('bird',o)}}
   else if(o.solid==='rugline'){if(abs(dx)<9.6&&S.y<7.3){o.past=1;hurt('rugline',o)}}
   else if(o.solid==='balloon'){if(hypot(dx,dy)<6.4||abs(dx)<2.3&&abs(S.y-(o.y-9.9))<1.7){o.past=1;hurt('balloon',o)}}else if(abs(dx)<o.r+1.4)hurt(o.solid,o)}}
 S.things=S.things.filter(o=>o.z>S.z-18&&!(o.got>.35));
 const b=bio(S.z);if(b[0]!==S.bi){if(!S.demo)say(NAMES[b[0]%NB]);S.bi=b[0]}
 if(!S.demo&&!S.dead&&S.z>S.lz){S.lz=S.z+11;S.log.push({x:cl(S.x/11,-1,1),b:b[0]%NB,g:S.lg,h:S.lh});S.lg=S.lh=0}};
let time=0;const LAY=LOW?12:22,M4=(rows,T4)=>{const m=new Float32Array(16);rows.forEach((r,i)=>{for(let j=0;j<3;j++)m[j*4+i]=r[j];m[12+i]=T4[i]});m[15]=T4[3]??m[15];return m};
const frame=dt=>{time+=dt;size();const O=floor(S.z),pz=S.z-O,px=cen(S.z)+S.x,py=S.y+(S.demo?sin(time*1.1)*.18:0);
 const asp=W/H,tall=ss(1.1,.6,asp),bank=S.roll,pit=S.pt,slope=(cen(S.z+6)-cen(S.z-6))/12,end=S.dead?ss(0,2.3,S.dead):0;
 const back=(S.demo?8.2:mix(9.6,12.6,tall))+end*7,sway=S.demo?sin(time*.17)*mix(3.2,1.2,tall):0,C=[cen(S.z-back)+S.x*(S.demo?1:.8)+sway,max(py*.84+(S.demo?2.3:3.5)+tall*1.4+end*5,2.2),pz-back],L=[mix(cen(S.z+16),cen(S.z)*2-cen(S.z-back),S.demo?tall:0)+S.x*(S.demo?1:.66),py*.72+(S.demo?2.6:2.0)-end*3,pz+16];
 if(!S.cam)S.cam=[0,C[1]];S.cam[1]+=(C[1]-S.cam[1])*min(1,dt*8);C[1]=max(S.cam[1],land(C[0],S.z-back)+1.5);
 const sh=S.shake*.45;C[0]+=sin(time*61)*sh+sin(time*1.3)*.05;C[1]+=sin(time*47)*sh+sin(time*1.7)*.05;
 const F=nrm(sub(L,C)),R=nrm(cross([bank*.17,1,0],F)),U=cross(F,R),fov=mix(.98,1.28,tall)+(S.spd-36)*.0034,ty=Math.tan(fov/2),tx=ty*asp,n=.3,f=1100,off=S.demo?(asp>1.1?[.50,-.03]:[0,.26]):[0,0];
 const rows=[R.map((v,i)=>v/tx+F[i]*off[0]),U.map((v,i)=>v/ty+F[i]*off[1]),F.map(v=>v*(f+n)/(f-n)),F],VP=M4(rows,rows.map((r,i)=>-dot(r,C)+(i===2?-2*f*n/(f-n):0)));
 const[bi,bf]=bio(S.z+40),A=LT[bi%NB],B=LT[(bi+1)%NB],q=k=>Array.isArray(A[k])?A[k].map((v,i)=>mix(v,B[k][i],bf)):mix(A[k],B[k],bf);
 const SUN=nrm([.36,q(6)*(1+.35*tall),.92]);
 const X=nrm(cross([0,1,0],SUN)),Y=cross(SUN,X),HX=66,HY=36,DZ=170,c0=[px,8,pz+38],ca=[c0[0],c0[1],c0[2]+O],snap=(ax,h)=>{const d=dot(ax,ca),s=2*h/SM;return round(d/s)*s-ax[2]*O},SHM=M4([X.map(v=>v/HX),Y.map(v=>v/HY),SUN.map(v=>-v/DZ)],[-snap(X,HX)/HX,-snap(Y,HY)/HY,dot(SUN,c0)/DZ,1]);
 const night=q(8);
 Object.assign(U0,{VP,SHM,CAM:C,SUN,SUNC:q(3),SKYT:q(0),SKYH:q(1),GLOW:q(2),AMBT:q(4),AMBB:q(5),O,T:time,NIGHT:night,LIT:q(7),FRONT,RES:[W,H],SPD:S.v,R,U,F:F.map((v,i)=>v-R[i]*off[0]*tx-U[i]*off[1]*ty),TAN:[tx,ty],SNOW:q(9)});
 VIEW={C,F,R,pz,w:tx*1.12+abs(off[0])*tx};
 for(const o of S.things){const d=o.z-S.z,z=o.z-O,p=cl((FRONT+34-d+o.seed*16)/46,0,1);if(d>FRONT+52||(o.ball||o.solid==='bird')&&d<-4.5)continue;
  if(o.ball){const g=o.got||0,s=(1+g*2)*(1-g/.36);put('yarn',mix(o.x,px,min(1,g*4)),o.y+sin(time*3+o.z)*.18+g*3,z+(g?S.z-o.z:0),time*1.6+o.z,s,s,cl(p*1.6,0,1),o.seed)}
  else put(o.k,o.x,o.solid==='devil'?land(o.x,o.z):o.fl?o.y+sin(time*.6+o.seed*9)*.8:o.y,z,o.rot,o.sx,o.sy,p,o.seed)}
 {const o=O3.puff;for(const p of S.puffs){const e=p.t/p.life;o.L[2].push(p.x,p.y,p.z-O,p.s,...p.c,p.a*(1-e)*min(1,p.t*12))}}
 upload();
 gl.activeTexture(gl.TEXTURE6);gl.texSubImage2D(gl.TEXTURE_2D,0,0,0,CX,CY,gl.RGBA,gl.FLOAT,S.rug.p);gl.activeTexture(gl.TEXTURE0);
 const yaw=slope*.7+S.vx*.018,cy=cos(yaw),sy=sin(yaw),cb=cos(bank),sb=sin(bank),cp=cos(pit),sp=sin(pit),fw=[sy*cp,sp,cy*cp],r0=[cy,0,-sy],u0=cross(fw,r0),rt=r0.map((v,i)=>v*cb+u0[i]*sb),up=u0.map((v,i)=>v*cb-r0[i]*sb),M=[...rt,...up,...fw],at=(x,y,z)=>[px,py,pz].map((v,i)=>v+rt[i]*x+up[i]*y+fw[i]*z);
 const spin=S.dead*2.1,cr=cos(spin),sr=sin(spin),mid=(CY>>1)*CX+(CX>>1),cq=S.rug.p,seat=at(0,(cq[mid*4+1]+cq[(mid+CX)*4+1]+cq[(mid-CX)*4+1])/3+.02+S.hop,.12);seat[1]-=S.dead*S.dead*1.3;const K=1.02,cM=[...[0,1,2].map(i=>(rt[i]*cr-fw[i]*sr)*K),...up.map(v=>v*K),...[0,1,2].map(i=>(rt[i]*sr+fw[i]*cr)*K)];
 const RUG={M,POS:[px,py,pz],HOLE:S.hs,DIS:S.dead?min(S.dead/1.7,1.2):0,FLASH:S.inv>0&&!S.dead&&sin(time*38)>.35?.5:0,RUGT:5},CATU={M:cM,POS:seat,LOOK:S.look,LEAN:S.lean,PIT:S.pit,EAR:S.ear,PUFF:S.puff,PAW:S.paw,TAIL:[S.tl[0],S.tl[2],S.tl[4],S.tl[6]],LAY};
 const rug=P=>{use(P,RUG);gl.bindVertexArray(G.rug.a);gl.drawArrays(gl.TRIANGLES,0,G.rug.n)},cat=(P,n)=>{use(P,CATU);gl.bindVertexArray(G.cat.a);gl.drawElementsInstanced(gl.TRIANGLES,G.cat.n,gl.UNSIGNED_SHORT,0,n)};
 gl.enable(gl.DEPTH_TEST);gl.depthMask(true);gl.disable(gl.BLEND);
 gl.activeTexture(gl.TEXTURE4);const smt=gl.getParameter(gl.TEXTURE_BINDING_2D);gl.bindTexture(gl.TEXTURE_2D,null);gl.bindFramebuffer(gl.FRAMEBUFFER,smf);gl.viewport(0,0,SM,SM);gl.clear(gl.DEPTH_BUFFER_BIT);gl.enable(gl.POLYGON_OFFSET_FILL);gl.polygonOffset(1.5,3);
 U0.VP=SHM;use('objd');objects('objd',1);rug('rugd');cat('catd',1);U0.VP=VP;gl.disable(gl.POLYGON_OFFSET_FILL);gl.bindTexture(gl.TEXTURE_2D,smt);gl.activeTexture(gl.TEXTURE0);
 gl.bindFramebuffer(gl.FRAMEBUFFER,RT.m);gl.viewport(0,0,W,H);gl.clear(gl.DEPTH_BUFFER_BIT);
 rug('rug');cat('cat',LAY);use('obj');objects('obj');
 use('land',{BASE:floor((O-18)/NR),STEP:NR});gl.bindVertexArray(G.row.a);gl.drawArraysInstanced(gl.TRIANGLE_STRIP,0,G.row.n,Math.ceil(104/NR));set(PR.land,{BASE:floor((O+84)/FR),STEP:FR});gl.bindVertexArray(G.row2.a);gl.drawArraysInstanced(gl.TRIANGLE_STRIP,0,G.row2.n,Math.ceil(200/FR));
 gl.depthFunc(gl.LEQUAL);use('sky');gl.bindVertexArray(G.tri.a);gl.drawArrays(gl.TRIANGLES,0,3);gl.depthFunc(gl.LESS);
 gl.enable(gl.BLEND);gl.blendFunc(gl.SRC_ALPHA,gl.ONE_MINUS_SRC_ALPHA);gl.depthMask(false);
 use('warp');gl.bindVertexArray(G.warp.a);gl.drawArraysInstanced(gl.TRIANGLE_STRIP,0,G.warp.n,72);
 for(const k of['devil','puff']){const o=O3[k],n=o.c-o.s;if(n>0){use(k);from(o,o.s);gl.drawArraysInstanced(gl.TRIANGLE_STRIP,0,4,n)}}
 use('mote');gl.bindVertexArray(G.quad.a);gl.drawArraysInstanced(gl.TRIANGLE_STRIP,0,4,220);
 gl.disable(gl.BLEND);gl.disable(gl.DEPTH_TEST);gl.depthMask(true);
 gl.bindFramebuffer(gl.READ_FRAMEBUFFER,RT.m);gl.bindFramebuffer(gl.DRAW_FRAMEBUFFER,RT.c.f);gl.blitFramebuffer(0,0,W,H,0,0,W,H,gl.COLOR_BUFFER_BIT,gl.NEAREST);
 gl.bindVertexArray(G.tri.a);const pass=(to,k,t,o)=>{gl.bindFramebuffer(gl.FRAMEBUFFER,to?to.f:null);gl.viewport(0,0,to?to.w:W,to?to.h:H);const P=PR[k];gl.useProgram(P.p);gl.activeTexture(gl.TEXTURE0);gl.bindTexture(gl.TEXTURE_2D,t.t);set(P,{A:0,...o});gl.drawArrays(gl.TRIANGLES,0,3)};
 const{a,b,a2,b2,c}=RT;pass(a,'down',c,{PX:[1/W,1/H],CUT:mix(1.1,.35,night)});for(const s of[1,2]){pass(b,'blur',a,{PX:[s/a.w,0]});pass(a,'blur',b,{PX:[0,s/a.h]})}pass(a2,'down',a,{PX:[1/a.w,1/a.h],CUT:-2});for(const s of[1,2.4]){pass(b2,'blur',a2,{PX:[s/a2.w,0]});pass(a2,'blur',b2,{PX:[0,s/a2.h]})}
 const sw=dot(F,SUN),sx=(dot(R,SUN)/sw/tx+off[0])*.5+.5,syy=(dot(U,SUN)/sw/ty+off[1])*.5+.5;gl.activeTexture(gl.TEXTURE1);gl.bindTexture(gl.TEXTURE_2D,a.t);gl.activeTexture(gl.TEXTURE2);gl.bindTexture(gl.TEXTURE_2D,a2.t);
 if(sw>0){pass(RT.r1,'mask',c,{SP:[sx,syy],ASP:asp});pass(RT.r2,'ray',RT.r1,{SP:[sx,syy],LEN:.75});pass(RT.r1,'ray',RT.r2,{SP:[sx,syy],LEN:.16})}
 gl.activeTexture(gl.TEXTURE1);gl.bindTexture(gl.TEXTURE_2D,a.t);gl.activeTexture(gl.TEXTURE2);gl.bindTexture(gl.TEXTURE_2D,a2.t);gl.activeTexture(gl.TEXTURE7);gl.bindTexture(gl.TEXTURE_2D,RT.r1.t);
 pass(null,'post',c,{B:1,C:2,Y:7,SP:[sx,syy],T:time%10,FLASH:S.flash,ASP:asp,SV:sw>0?1:0,SPD:still||S.demo?0:S.v/68*(S.dead?0:1),EXPO:q(10)})};
let run=true,last=0,acc=0,cnt=0,mode='start';
const loop=t=>{requestAnimationFrame(loop);if(!run)return;const raw=(t-last)/1000;last=t;const dt=cl(raw,.001,.05);
 if(raw<.2){acc+=raw;if(++cnt===45){const a=acc/45;if(a>.0215&&scale>.42)scale*=.85;acc=cnt=0}}
 if(mode!=='end'){const n=dt>.02?2:1;for(let i=0;i<n;i++)step(dt/n)}
 frame(dt);const m=S.z-30;Snd.level=mode!=='play'||S.dead?0:m<250?1:m<900?2:m<2200?3:4;Snd.update(dt,mode==='play'&&!S.dead?S.v/68:.2);
 if(mode==='play'){$('dist').textContent=floor(max(0,m)).toLocaleString('en-US');$('yarn').textContent=S.yarn}};
const go=()=>{Snd.init();S=fresh(false);mode='play';if(Snd.ac&&Snd.ac.state==='running')Snd.drum('boom',Snd.ac.currentTime+.02,.9);$('start').hidden=$('end').hidden=true;$('by').hidden=$('snd').hidden=true;$('hud').hidden=false;document.activeElement?.blur()};
let shareText='';
const finish=()=>{const d=floor(S.z-30),b=best(),top=d>b;if(top)try{localStorage.setItem('woven-sahara-best',d)}catch(e){}
 $('rug').src=drawRug(S.log.length?S.log:[{x:0,b:0,g:0,h:1}],d,S.yarn,S.no).toDataURL('image/jpeg',.9);$('e_t').textContent=`${d.toLocaleString('en-US')} m`;$('e_s').textContent=`${S.yarn} yarn. ${top?'Your longest rug so far.':`Your best is ${b.toLocaleString('en-US')} m.`}`;
 shareText=`I wove ${d.toLocaleString('en-US')} m of Sahara before my carpet unravelled. Woven, rug no. ${S.no}.`;mode='end';$('hud').hidden=true;$('end').hidden=false;$('by').hidden=$('snd').hidden=false;$('copy').textContent='Copy result';$('again').focus()};
$('fly').onclick=$('again').onclick=go;
$('copy').onclick=()=>navigator.clipboard.writeText(shareText).then(()=>$('copy').textContent='Copied',()=>$('copy').textContent='Copy blocked');
$('snd').onclick=()=>{const first=!Snd.ac;Snd.init();$('snd').textContent=(first?Snd.on:Snd.toggle())?'Sound on':'Sound off'};
addEventListener('keydown',e=>{keys[e.code]=true;if(e.code.startsWith('Arrow')||(e.code==='Space'&&mode==='play'))e.preventDefault();if((e.code==='Space'||e.code==='Enter')&&mode==='start'&&document.activeElement===document.body)go()});
addEventListener('keyup',e=>{keys[e.code]=false});addEventListener('blur',()=>{for(const k in keys)keys[k]=false});
let drag=null;
addEventListener('pointerdown',e=>{if(mode==='play')drag=[e.clientX,e.clientY,S.tx,S.ty]});
addEventListener('pointermove',e=>{if(mode!=='play'||S.dead)return;if(e.pointerType==='mouse'){S.tx=cl((e.clientX/innerWidth-.5)*34,-12,12);S.ty=cl(13-(e.clientY/innerHeight-.12)*16,2.4,13)}
 else if(drag){const k=30/min(innerWidth,560);S.tx=cl(drag[2]+(e.clientX-drag[0])*k,-12,12);S.ty=cl(drag[3]-(e.clientY-drag[1])*k,2.4,13)}});
for(const n of['pointerup','pointercancel'])addEventListener(n,()=>drag=null);
document.addEventListener('visibilitychange',()=>{run=!document.hidden;last=performance.now();if(Snd.ac)document.hidden?Snd.ac.suspend():Snd.ac.resume()});
cv.addEventListener('webglcontextlost',()=>location.reload());
S=fresh(true);for(let i=0;i<90;i++)step(1/60);
window.W={get S(){return S},pilot,step,frame,go,finish,gl,stop(){run=false},at(z,sec=4){run=false;S=fresh(true);S.z=z;for(let i=0;i<sec*60;i++)step(1/60);time=S.t;frame(1/60)},play(z,sec){go();run=false;S.z=z;S.nd=S.nz=0;S.things=[];for(let i=0;i<sec*60;i++){pilot();step(1/60)}frame(1/60);return[S.yarn,S.hole,floor(S.z)]},get scale(){return scale},get mode(){return mode}};
requestAnimationFrame(t=>{last=t;loop(t)});
}
