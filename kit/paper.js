let SH=0;const NAVY='#1a2140',EDGE='rgba(255,255,255,.42)';
function shOn(b=16,y=7,a=.36){c.shadowColor=`rgba(12,14,45,${a})`;c.shadowBlur=b;c.shadowOffsetY=y;c.shadowOffsetX=3}
function shOff(){c.shadowColor='rgba(0,0,0,0)';c.shadowBlur=0;c.shadowOffsetY=c.shadowOffsetX=0}
function paper(p,f,edge=EDGE,b){if(typeof p=='string')p=new Path2D(p);shOn(b);c.fillStyle=f;c.fill(p);shOff();if(edge){c.strokeStyle=edge;c.lineWidth=2.5;c.lineJoin='round';c.stroke(p)}}
function ell(x,y,rx,ry,a=0){const p=new Path2D();p.ellipse(x,y,rx,ry,a,0,2*PI);return p}
P=function(d,f,s,w){const p=new Path2D(d);if(f){if(SH)paper(p,f);else{c.fillStyle=f;c.fill(p)}}if(s){if(SH&&w>10)shOn(10,5);c.strokeStyle=s;c.lineWidth=w;c.lineCap=c.lineJoin='round';c.stroke(p);shOff()}};
const el0=el;el=function(x,y,rx,ry,f,a=0){if(SH&&rx>60&&typeof f!='string')paper(ell(x,y,rx,ry,a),f);else el0(x,y,rx,ry,f,a)};
const wrap=f=>function(...a){SH=1;f(...a);SH=0};
eye=function(x,y,r,lx=0,ly=0,shut=0){const bl=max(shut,((g+x*.013)%3.7)<.13?1:0);if(bl>.5){P(`M${x-r*.7} ${y} Q${x} ${y+r*.75} ${x+r*.7} ${y}`,null,NAVY,max(4,r*.17));return}
 paper(ell(x,y,r,r),'#fbf7ee',null,8);el0(x+lx*r*.32,y+ly*r*.32,r*.6,r*.6,NAVY);el0(x+lx*r*.32+r*.2,y+ly*r*.32-r*.22,r*.19,r*.19,'#fff')};
mouth=function(x,y,w,m,sad=0,col='#5a1f22'){if(m>.08)el0(x,y+w*.12,w*.42,w*(.12+.45*m),'#6b2236');else P(sad?`M${x-w*.5} ${y+w*.25} Q${x} ${y-w*.2} ${x+w*.5} ${y+w*.25}`:`M${x-w*.6} ${y} Q${x} ${y+w*.6} ${x+w*.6} ${y}`,null,col,max(4,w*.15))};
pippy=function(x,y,s,o={}){at(x,y+sin(g*2.1)*10,s,()=>{
 at(-118,2,1,()=>paper('M12 0 L-78 -62 Q-48 0 -58 88 Z','#ef6f86'),sin(g*7)*.2);
 paper('M-30 -82 Q-20 -112 10 -108 L40 -80Z','#ef6f86');
 const b=new Path2D('M-128 2 C-80 -72 -40 -98 12 -98 C66 -96 104 -58 130 2 C100 62 56 92 4 92 C-52 92 -96 52 -128 2Z');paper(b,'#f7c23c');
 c.save();c.clip(b);el0(32,78,92,66,'#fbe59a');for(const[a,d,r]of[[-76,-14,15],[-42,-46,12],[-36,4,13],[4,-22,11],[-96,14,8],[-4,-62,9],[-58,30,8]])el0(a,d,r,r,'#f58a5b');c.restore();
 el0(50,28,15,15,'rgba(240,130,100,.6)');eye(76,-22,34,o.lx??.5,o.ly||0,o.shut);mouth(94,30,30,o.m||0,o.sad);
 at(-22,36,1,()=>paper(ell(-22,4,36,20,.2),'#ef6f86'),o.wave?1.1+sin(g*9)*.5:sin(g*5)*.25);
 at(26,-90,1,()=>{paper('M-46 6 C-40 -50 -22 -72 2 -72 C28 -72 42 -48 48 6Z','#dc3c4c');paper('M-46 -8 H48 Q60 -8 60 6 Q60 20 48 20 H-46 Q-58 20 -58 6 Q-58 -8 -46 -8Z','#2f6fae');paper(ell(2,-84,20,20),'#f7c95a')},.12+sin(g*2.1-.6)*.03);
 },o.a||0,o.fx||1)};
star=function(x,y,s,o={}){const b=o.b??1,p=1+.05*sin(g*3),R=(150+260*b)*s*p;c.save();c.globalCompositeOperation='lighter';el0(x,y,R,R,G(x,y,R,[`rgba(255,214,120,${.12+.42*b})`,`rgba(255,180,90,${.13*b})`,'rgba(255,190,90,0)']));c.restore();
 at(x,y,s,()=>{c.lineJoin='round';const f=lerpC('#c9b67c','#fbd65e',cl(b*1.4));starP(92,.6);c.lineWidth=30;c.strokeStyle='#fdf3d0';shOn(18,8);c.stroke();shOff();starP(92,.6);c.lineWidth=22;c.strokeStyle=c.fillStyle=f;c.stroke();c.fill();
 eye(-25,-8,19,o.lx||0,o.ly||0,o.shut);eye(25,-8,19,o.lx||0,o.ly||0,o.shut);el0(-46,18,11,10,'rgba(240,120,100,.55)');el0(46,18,11,10,'rgba(240,120,100,.55)');mouth(0,18,24,o.m||0,o.sad);
 if(o.tear){const k=(g*.6)%1;c.globalAlpha=1-k;el0(-30,18+k*45,6,9,'#a8dcf5');c.globalAlpha=1}},(o.a||0)+sin(g*1.7)*.07)};
turtle=function(x,y,s,o={}){at(x,y+sin(g*1.3)*9,s,()=>{const f=sin(g*2.2)*.3;
 at(-150,40,1,()=>paper(ell(-22,18,46,22,.75),'#7cba6c'),f*.5);
 paper(ell(208,-38,72,74),'#86c674');
 paper('M-165 44 C-160 -80 -80 -150 0 -150 C85 -150 160 -80 168 44Z','#2f9c78');
 for(const[a,b,r]of[[-22,-98,25],[-92,-46,22],[60,-78,20],[4,-30,19],[104,-22,18],[-132,-2,14]])el0(a,b,r,r,'#f2cf63');
 paper('M-160 32 H165 Q182 32 182 51 Q182 70 165 70 H-160 Q-177 70 -177 51 Q-177 32 -160 32Z','#e9d6a4');
 at(60,62,1,()=>paper('M20 -8 C-10 60 -80 84 -150 54 C-90 50 -60 10 -30 -14Z','#86c674'),f);
 eye(222,-52,32,o.lx||.4,o.ly||0,o.shut);el0(196,-10,13,13,'rgba(235,130,110,.55)');mouth(236,-4,28,o.m||0,0,'#1f5a3c')},o.a||0,o.fx||1)};
whale=function(x,y,s,o={}){at(x,y+sin(g*.9)*12,s,()=>{
 at(-405,5,1,()=>paper('M30 -25 L-120 -140 Q-85 0 -130 150 L30 35Z','#2f6ea8'),sin(g*1.4)*.12);
 const b=new Path2D('M-430 -10 C-280 -70 -180 -235 80 -240 C320 -242 440 -110 440 20 C440 170 280 235 90 235 C-140 230 -300 100 -430 30Z');paper(b,'#3576b3');c.save();c.clip(b);
 paper('M-330 60 C-100 120 250 110 450 40 L450 300 L-330 300Z','#efe6d2');c.strokeStyle='rgba(90,80,90,.4)';c.lineWidth=4;for(let i=0;i<5;i++){c.beginPath();c.moveTo(-170+i*30,118+i*22);c.quadraticCurveTo(150,140+i*24,440,82+i*24);c.stroke()}
 for(let i=0;i<13;i++){const r=9+h(i+3)*14;el0(-190+h(i)*400,-190+h(i+31)*190,r,r,'rgba(190,220,245,.28)')}c.restore();
 el0(110,-236,32,8,'#1f4f80');eye(268,-52,40,o.lx||.3,o.ly||0,o.shut);el0(212,16,25,25,'rgba(215,110,140,.5)');
 if(o.m>.08)mouth(372,38,64,o.m);else P('M290 34 Q360 88 432 42',null,NAVY,8);
 at(40,100,1,()=>paper('M-30 0 L80 18 C50 100 -30 165 -140 160 C-70 110 -40 70 -30 0Z','#2f6ea8'),sin(g*1.6)*.16)},o.a||0,o.fx||1)};
crab=wrap(crab);shell=wrap(shell);
const wav=(y,a,A=34,px=0)=>{const p=new Path2D();p.moveTo(-20,H+20);for(let x=-20;x<=W+20;x+=30)p.lineTo(x,y+sin((x+px)*.0042+a)*A+sin((x+px)*.0095+a*2.3)*A*.35);p.lineTo(W+20,H+20);p.closePath();return p};
function fan(x,y,s,f){at(x,y,s,()=>{paper('M-20 10 L-100 -50 L-92 -105 L-52 -140 L0 -155 L52 -140 L92 -105 L100 -50 L20 10Z',f);for(const d of[-75,-40,0,40,75])P(`M${d*.12} 4 L${d} ${-128+abs(d)*.55}`,null,'rgba(255,255,255,.32)',3)})}
function tubes(x,y,s,f){at(x,y,s,()=>{[[-50,95],[-16,130],[18,105],[52,78]].forEach(([a,q])=>{paper(`M${a-17} 10 L${a-19} ${-q} H${a+19} L${a+17} 10Z`,f);el0(a,-q,19,7,'rgba(60,30,60,.55)')})})}
sea=function(d,o={}){const px=o.px||0,L=(a,b)=>lerpC(a,b,d);
 c.fillStyle=L('#c4ecdf','#4f4590');c.fillRect(0,0,W,H);c.save();c.globalAlpha=.3*(1-d*.75);for(let i=0;i<9;i++){c.fillStyle='#fff';const x=i*250+sin(g*.3)*30;c.beginPath();c.moveTo(x,0);c.lineTo(x+105,0);c.lineTo(x+60,900);c.lineTo(x-60,900);c.fill()}c.restore();
 [['#8fd6cf','#483f88',230],['#5fbfc0','#40387e',400],['#3da3b0','#383273',570],['#2c8199','#2f2b66',735]].forEach(([a,b,y],i)=>paper(wav(y+sin(g*.5+i)*7,i*1.9,38,px*(.2+i*.15)),L(a,b),`rgba(235,245,255,${.5-.15*d})`,24));
 for(let i=0;i<5;i++){const x=((g*(24+i*11)+i*470)%2300)-150,y=200+i*95+sin(g+i)*20,f=L(['#f7c95a','#ef8a72','#5aa9dc'][i%3],['#8f7a7c','#83608c','#5570b4'][i%3]);paper(`M${x+34} ${y} Q${x} ${y-26} ${x-26} ${y} L${x-50} ${y-16} L${x-46} ${y+16} L${x-26} ${y} Q${x} ${y+26} ${x+34} ${y}Z`,f,EDGE,8);el0(x+16,y-4,4,4,NAVY)}
 for(let i=0;i<9;i++){const x=((i*262+60-px*.8)%2358+2358)%2358-180,k=i%4;SH=1;if(k==0)for(let j=0;j<3;j++){const q=170+h(i*3+j)*190,X=x+j*46;const w=q=>sin(g*1.1+q*3+i+j)*24*q;P(`M${X-13} 1010 Q${X-20+w(.5)} ${1000-q*.5} ${X+w(1)} ${1000-q} Q${X+24+w(.5)} ${1000-q*.5} ${X+14} 1010Z`,L(['#2f9c78','#3bb48a','#237c69'][j],['#2c5a72','#34667a','#264e68'][j]))}
  else if(k==1)fan(x,985,1.05,L('#8f63c9','#5a4596'));else if(k==2)coral(x,990,.95,L('#ee6f62','#8a4a7e'));else tubes(x,990,.95,L('#f0a33c','#85627e'));SH=0}
 paper(wav(968,1,14,px),L('#f3dba0','#6c6296'),EDGE,20);for(let i=0;i<22;i++){const x=((h(i)*2100-px)%2100+2100)%2100-60;el0(x,1005+h(i+50)*50,6+h(i+9)*7,4+h(i+9)*3,L('#dcb673','#574e85'))}
 for(let i=0;i<14;i++){const y=H-((g*(34+h(i)*45)+h(i+7)*1200)%1200),r=7+h(i+3)*12;c.beginPath();c.arc(h(i+20)*W+sin(g*1.4+i)*18,y,r,0,7);c.strokeStyle='rgba(225,240,255,.6)';c.lineWidth=4;c.stroke()}};
sky=function(oy=0){c.fillStyle='#1d2460';c.fillRect(0,0,W,H);
 [['#2b2a70',330],['#3f3080',520],['#5a3a86',700],['#74427f',880]].forEach(([f,y],i)=>paper(wav(y+oy*.5,i*1.7,40),f,'rgba(220,200,255,.28)',22));
 for(let i=0;i<54;i++){const z=.1+h(i)*.13,x=h(i+100)*W,y=h(i+200)*1350-600+oy*.5;if(y<-20||y>H)continue;at(x,y,z*(1+.15*sin(g*(1+h(i))+i)),()=>{starP(80,.45);c.fillStyle='#fbeebc';c.fill()},h(i)*2)}
 const mx=1590,my=230+oy*.5;el0(mx,my,300,300,G(mx,my,300,['rgba(255,235,180,.4)','rgba(255,235,180,0)']));paper(ell(mx,my,108,108),'#f8e8b8');el0(mx-34,my+18,18,18,'#ead092');el0(mx+38,my-30,25,25,'#ead092');el0(mx+22,my+48,13,13,'#ead092');
 for(const[a,b,s]of[[340,300,1],[1080,190,.7],[1750,500,.9]]){const x=(a+g*7)%2300-150,y=b+oy*.5;at(x,y,s,()=>paper('M-140 34 Q-150 -14 -92 -14 Q-80 -70 -14 -62 Q30 -84 60 -36 Q136 -44 140 34Z','#8d86bd'))}};
waves=function(y0,front){for(let j=front?1:0;j<(front?3:1);j++){const p=new Path2D();p.moveTo(-20,H+800);for(let x=-20;x<=W+20;x+=24)p.lineTo(x,y0+j*62+sin(x*.0062+g*(1+j*.3)+j*2)*20+sin(x*.014-g*.8+j)*6);p.lineTo(W+20,H+800);p.closePath();paper(p,['#2f7f92','#23657f','#1b4b6a'][j],'rgba(225,245,250,.6)',22)}};
function strip(s,x,y,z,k=1,a=-.025){if(k<=0)return;at(x,y,k,()=>{c.font=`700 ${z}px Barlow`;const w=c.measureText(s).width/2+z*.55,q=z*.82;paper(`M${-w} ${-q+5} L${w-6} ${-q} L${w} ${q-4} L${-w+7} ${q}Z`,'#f6f1e4',null);c.fillStyle=NAVY;c.textAlign='center';c.textBaseline='middle';c.fillText(s,0,z*.04)},a)}
const txt0=txt;txt=function(s,x,y,z,f,st,sc=1,a=0){if(sc<=0)return;if(s=='👋')return at(x,y,sc,()=>{c.font=`${z}px "Noto Color Emoji"`;c.textAlign='center';c.textBaseline='middle';c.fillText(s,0,0)},a);if((''+s).length>7)return strip(s,x,y,z*.72,sc);
 if(s=='?'||s=='z')return txt0(s,x,y,z,f,st,sc,a);at(x,y,sc,()=>{c.font=`800 ${z}px Baloo`;c.textAlign='center';c.textBaseline='middle';c.lineJoin='round';c.strokeStyle='#fbf5e6';c.lineWidth=z*.16;shOn(20,10,.5);c.strokeText(s,0,0);shOff();c.fillStyle=f;c.fillText(s,0,0)},a)};
const FR=(()=>{const p=new Path2D();p.rect(-60,-60,W+120,H+120);const pts=[[150,34],[520,44],[980,26],[1450,38],[1740,24],[1868,96],[1884,300],[1896,620],[1886,880],[1800,1010],[1500,1040],[1000,1052],[480,1044],[190,1050],[62,960],[40,700],[26,420],[44,170]];pts.reverse().forEach((q,i)=>p[i?'lineTo':'moveTo'](...q));p.closePath();return p})();
const GR=(()=>{const n=document.createElement('canvas');n.width=n.height=512;const q=n.getContext('2d'),d=q.createImageData(512,512);let s=7;for(let i=0;i<d.data.length;i+=4){s=(s*16807)%2147483647;const v=s%2?255:0;d.data[i]=d.data[i+1]=d.data[i+2]=v;d.data[i+3]=s%15}q.putImageData(d,0,0);return c.createPattern(n,'repeat')})();
function frame(){c.setTransform(1,0,0,1,0,0);c.fillStyle=GR;c.fillRect(0,0,W,H);shOn(34,8,.6);c.fillStyle='#14375c';c.fill(FR,'evenodd');shOff();c.strokeStyle='rgba(200,225,245,.45)';c.lineWidth=2.5;c.stroke(FR)}
