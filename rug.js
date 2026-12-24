const PALS=[['#c8741f','#8e161c','#ead0a0','#1c5a60'],['#1d6e72','#dca03a','#7a1f3a','#e8dcc4'],['#8a3f22','#e8dcc4','#23506a','#5a6b34'],['#a8342a','#1d6e72','#1b2a5e','#dca03a'],['#161c40','#b8862e','#3f6f8a','#d9c8a4']];
function drawRug(log,dist,yarn,no){
 const W=1080,H=1350,c=document.createElement('canvas');c.width=W;c.height=H;const g=c.getContext('2d');
 {const w=Math.max(2,Math.round(log.length/26)),xs=log.map(l=>l.x);log=log.map((l,i)=>{let s=0,n=0;for(let k=-w;k<=w;k++){const q=xs[i+k];if(q!==undefined){const f=1-Math.abs(k)/(w+1);s+=q*f;n+=f}}return{...l,hx:l.x,x:s/n}});const m=Math.max(.25,...log.map(l=>Math.abs(l.x)));log.forEach(l=>l.x/=m)}
 const S=9,NX=95,NY=119,X0=(W-NX*S)/2,Y0=62,mid=(NX-1)/2,ink='#1a1420',gold='#d99a35',cream='#ead0a0';
 g.fillStyle='#2a1512';g.fillRect(0,0,W,H);
 let sd=no;const rnd=()=>(sd=(sd*16807+11)%2147483647)/2147483647;
 const shade=(h,f)=>{const n=parseInt(h.slice(1),16);return`rgb(${[n>>16,n>>8&255,n&255].map(v=>Math.max(0,Math.min(255,v*f|0))).join()})`};
 const knot=(i,j,col)=>{const x=X0+i*S,y=Y0+j*S,f=.88+rnd()*.24;g.fillStyle=shade(col,f*.8);g.fillRect(x,y,S,S);g.fillStyle=shade(col,f*1.08);
  g.beginPath();g.moveTo(x+.5,y+1);g.lineTo(x+S/2,y+S*.42);g.lineTo(x+S-.5,y+1);g.lineTo(x+S-.5,y+S*.6);g.lineTo(x+S/2,y+S);g.lineTo(x+.5,y+S*.6);g.fill()};
 g.shadowColor='#0008';g.shadowBlur=36;g.shadowOffsetY=14;g.fillStyle=ink;g.fillRect(X0,Y0,NX*S,NY*S);g.shadowColor='transparent';g.shadowBlur=0;g.shadowOffsetY=0;
 g.lineWidth=3;for(let i=0;i<NX;i+=1){const x=X0+i*S+S/2;for(const[y,d]of[[Y0,-1],[Y0+NY*S,1]]){g.strokeStyle=i%2?cream:shade(cream,.8);g.beginPath();g.moveTo(x,y);g.quadraticCurveTo(x+(rnd()-.5)*8,y+d*14,x+(rnd()-.5)*10,y+d*(24+rnd()*8));g.stroke()}}
 const B=11,at=j=>{const f=(1-(j-B)/(NY-2*B-1))*(log.length-1),i=Math.max(0,Math.min(log.length-1,f|0)),n=log[Math.min(i+1,log.length-1)],k=f-i,a=log[i];return{...a,x:a.x+(n.x-a.x)*k}};
 const step=log.length/(NY-2*B),holes=[];
 for(let j=0;j<NY;j++){const e=j>=B&&j<NY-B?at(j):null;let got=0;
  if(e){const a=Math.floor((1-(j-B+1)/(NY-2*B))*log.length),b=Math.max(a+1,Math.ceil(a+step));for(let k=Math.max(a,0);k<Math.min(b,log.length);k++){got+=log[k].g;if(log[k].h&&!log[k].d){log[k].d=1;holes.push([log[k].hx,j])}}}
  for(let i=0;i<NX;i++){const ed=Math.min(i,NX-1-i,j,NY-1-j);let col;
   if(ed<B){const al=Math.min(j,NY-1-j)<Math.min(i,NX-1-i)?Math.abs(i-mid):Math.abs(j-(NY-1)/2),z=Math.abs(al%10-5);col=ed===0||ed===B-1?gold:ed===1||ed===B-2?ink:z>=Math.abs(ed-5)+1?PALS[log[0].b][1]:z===Math.abs(ed-5)?gold:cream}
   else{const P=PALS[e.b],m=Math.abs(i-mid),w=7+Math.round((e.x*.5+.5)*10)*2,q=m-w,di=Math.abs(j%16-8);
    const r=Math.round(q);col=r===0?gold:Math.abs(r)===1?ink:r<0?(((-r+di)>>2)%4===0?P[2]:((-r+di)>>2)%4===1?P[1]:((-r+di)>>2)%4===2?P[0]:P[3]):(((r+di)/3|0)%4===0?P[3]:((r+di)/3|0)%4===1?P[0]:((r+di)/3|0)%4===2?P[1]:P[2]);
    if(got&&(Math.abs(r)<=1||(m<2&&got>1)))col=Math.abs(r)===1?cream:gold}
   knot(i,j,col)}}
 for(const[x,j]of holes){const cx=X0+(mid+x*30)*S,cy=Y0+j*S;g.fillStyle='#2a1512';g.beginPath();for(let k=0;k<=26;k++){const a=k/26*6.283,r=30+rnd()*15;g.lineTo(cx+Math.cos(a)*r,cy+Math.sin(a)*r)}g.fill();
  g.lineWidth=2.5;for(let k=0;k<20;k++){const a=rnd()*6.283,r=36,q=8+rnd()*20;g.strokeStyle=[cream,gold,'#8e161c'][k%3];g.beginPath();g.moveTo(cx+Math.cos(a)*r,cy+Math.sin(a)*r);g.quadraticCurveTo(cx+Math.cos(a)*(r-q)+6,cy+Math.sin(a)*(r-q),cx+Math.cos(a+.3)*(r-q),cy+Math.sin(a+.3)*(r-q)+5);g.stroke()}}
 g.textBaseline='alphabetic';g.fillStyle=cream;g.font='64px "Yeseva One",Georgia,serif';g.fillText('Woven',X0,H-58);
 g.textAlign='right';g.font='700 34px Figtree,system-ui,sans-serif';g.fillText(`${dist.toLocaleString('en-US')} m, ${yarn} yarn`,X0+NX*S,H-80);
 g.font='500 25px Figtree,system-ui,sans-serif';g.globalAlpha=.8;g.fillText(`Rug no. ${no}  |  @xbotir`,X0+NX*S,H-44);
 return c}
