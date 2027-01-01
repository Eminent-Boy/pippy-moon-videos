const W=1920,H=1080,c=document.getElementById('c').getContext('2d');
const {sin,cos,PI,abs,min,max}=Math,cl=(x,a=0,b=1)=>max(a,min(b,x)),E=x=>{x=cl(x);return x*x*(3-2*x)},mix=(a,b,k)=>a+(b-a)*k;
const h=i=>{let x=sin(i*127.1+3.7)*43758.5453;return x-Math.floor(x)};
let g=0; // global time
function G(x,y,r,s){const q=c.createRadialGradient(x,y,0,x,y,r);s.forEach((k,i)=>q.addColorStop(i/(s.length-1),k));return q}
function LG(y0,y1,s){const q=c.createLinearGradient(0,y0,0,y1);s.forEach((k,i)=>q.addColorStop(i/(s.length-1),k));return q}
function el(x,y,rx,ry,f,a=0){c.beginPath();c.ellipse(x,y,abs(rx),abs(ry),a,0,2*PI);c.fillStyle=f;c.fill()}
function P(d,f,s,w){const p=new Path2D(d);if(f){c.fillStyle=f;c.fill(p)}if(s){c.strokeStyle=s;c.lineWidth=w;c.lineCap=c.lineJoin='round';c.stroke(p)}}
function at(x,y,s,fn,a=0,fx=1){c.save();c.translate(x,y);c.rotate(a);c.scale(s*fx,s);fn();c.restore()}
function eye(x,y,r,lx=0,ly=0,shut=0){const bl=max(shut,((g+x*.013)%3.7)<.13?1:0);
 if(bl>.5){P(`M${x-r*.7} ${y} Q${x} ${y+r*.7} ${x+r*.7} ${y}`,null,'#3a2546',r*.2);return}
 el(x,y,r,r*1.08,'#fff');el(x+lx*r*.3,y+ly*r*.3,r*.66,r*.72,'#3a2546');el(x+lx*r*.3+r*.2,y+ly*r*.3-r*.26,r*.24,r*.24,'#fff');el(x+lx*r*.3-r*.22,y+ly*r*.3+r*.25,r*.11,r*.11,'#fff')}
function mouth(x,y,w,m,sad=0){if(m>.08){c.save();c.beginPath();c.ellipse(x,y+w*.12,w*.55,w*(.15+.5*m),0,0,2*PI);c.fillStyle='#8a2742';c.fill();c.clip();el(x,y+w*(.35+.4*m),w*.4,w*.3,'#ff8fa0');c.restore()}
 else P(sad?`M${x-w*.5} ${y+w*.25} Q${x} ${y-w*.2} ${x+w*.5} ${y+w*.25}`:`M${x-w*.6} ${y} Q${x} ${y+w*.55} ${x+w*.6} ${y}`,null,'#7a2a3c',w*.16)}
function pippy(x,y,s,o={}){at(x,y+sin(g*2.1)*10,s,()=>{const t=sin(g*7)*.28;
 at(-105,0,1,()=>{P('M10 0 C-40 -30 -80 -85 -112 -72 C-128 -40 -92 -20 -88 0 C-92 20 -128 40 -112 72 C-80 85 -40 30 10 0Z','#ff7a2f');P('M-20 -8 L-90 -48 M-20 8 L-90 48',null,'#ffb14d',7)},t*.7);
 P('M-60 -85 C-30 -155 50 -140 62 -82Z','#ff7a2f');P('M-20 -100 L-8 -125 M18 -100 L26 -122',null,'#ffb14d',7);
 P('M-30 85 C-40 125 5 128 20 88Z','#ff7a2f');
 c.save();c.beginPath();c.ellipse(0,0,128,98,0,0,2*PI);c.fillStyle=G(20,-40,190,['#ffc44d','#ff9d2e','#f97a25']);c.fill();c.clip();
 el(20,75,110,55,'#ffe3a1');P('M-52 -110 Q-22 0 -52 110',null,'#fff6e2',26);c.restore();
 el(12,-68,60,14,'rgba(255,255,255,.3)',-.08);
 eye(40,-20,31,o.lx??.5,o.ly||0,o.shut);eye(97,-20,23,o.lx??.5,o.ly||0,o.shut);el(36,28,17,11,'rgba(255,100,110,.5)');el(108,22,10,9,'rgba(255,100,110,.5)');
 mouth(76,28,30,o.m||0,o.sad);
 at(-22,28,1,()=>P('M0 0 C-20 -28 -72 -22 -74 6 C-70 34 -22 34 0 0Z','#ff7a2f','#e8621c',4),o.wave?.9+sin(g*9)*.5:sin(g*5)*.3);
 },o.a||0,o.fx||1)}
function starP(r,q=.56){c.beginPath();for(let i=0;i<=10;i++){const a=-PI/2+i*PI/5,R=i%2?r*q:r;c[i?'lineTo':'moveTo'](cos(a)*R,sin(a)*R)}c.closePath()}
function star(x,y,s,o={}){const b=o.b??1,p=1+.05*sin(g*3);c.save();c.globalCompositeOperation='lighter';el(x,y,(150+260*b)*s*p,(150+260*b)*s*p,G(x,y,(150+260*b)*s*p,[`rgba(255,225,120,${.15+.5*b})`,`rgba(255,200,90,${.14*b})`,'rgba(255,200,90,0)']));c.restore();
 at(x,y,s,()=>{c.lineJoin='round';starP(82);c.lineWidth=38;const f=G(0,-15,115,b>.45?['#fff7b8','#ffe05e','#ffc233']:['#efe2a8','#d8bf6c','#b89a55']);c.strokeStyle=c.fillStyle=f;c.stroke();c.fill();
 eye(-24,-8,17,o.lx||0,o.ly||0,o.shut);eye(24,-8,17,o.lx||0,o.ly||0,o.shut);el(-44,16,11,7,'rgba(255,120,110,.55)');el(44,16,11,7,'rgba(255,120,110,.55)');mouth(0,17,22,o.m||0,o.sad);
 if(o.tear){const k=(g*.6)%1;c.globalAlpha=1-k;el(-30,14+k*45,5,8,'#8fdcff');c.globalAlpha=1}},(o.a||0)+sin(g*1.7)*.07)}
function turtle(x,y,s,o={}){at(x,y+sin(g*1.3)*9,s,()=>{const f=sin(g*2.2)*.3;
 at(-120,60,1,()=>el(-35,18,55,24,'#5cae5e',.5),f*.6);at(-150,25,1,()=>P('M0 -14 L-45 6 L0 18Z','#5cae5e'));
 P('M130 20 C170 40 165 -40 195 -50 L235 0 C220 50 170 80 120 60Z','#7ccf76');el(215,-42,62,56,G(200,-60,90,['#a5e795','#7ccf76']));
 P('M-170 48 C-160 -110 -70 -150 5 -150 C85 -150 160 -100 165 48 C100 78 -100 78 -170 48Z',LG(-150,70,['#3fae93','#23836f']));
 for(const[a,b,r]of[[-5,-65,44],[-92,-22,32],[82,-22,32],[-48,22,24],[40,22,24]]){c.beginPath();for(let i=0;i<7;i++)c.lineTo(a+r*cos(i*PI/3),b+r*sin(i*PI/3));c.lineJoin='round';c.fillStyle=c.strokeStyle='#7fdcb4';c.lineWidth=9;c.fill();c.stroke()}
 P('M-172 50 Q0 92 168 50',null,'#f4dc9a',20);
 at(70,62,1,()=>el(-25,48,34,76,'#7ccf76',.45),f);
 eye(212,-54,20,o.lx||.3,o.ly||0,o.shut);eye(252,-54,16,o.lx||.3,o.ly||0,o.shut);el(208,-24,13,8,'rgba(255,130,130,.5)');mouth(238,-20,24,o.m||0);
 P('M170 -92 C185 -125 238 -128 252 -94Z','#ff86ae');el(214,-118,9,9,'#fff')},o.a||0,o.fx||1)}
function crab(x,y,s,o={}){at(x,y+abs(sin(g*3))*-6,s,()=>{const sn=o.m?sin(g*14)*.22:sin(g*2)*.12;
 for(const d of[-1,1])for(let i=0;i<3;i++)P(`M${d*(70+i*18)} ${40-i*10} Q${d*(135+i*14)} ${35-i*12} ${d*(130+i*20)} ${98-i*16+sin(g*6+i)*4}`,null,'#d9434c',15);
 for(const d of[-1,1]){P(`M${d*95} 5 Q${d*165} -10 ${d*160} -70`,null,'#e8545a',24);at(d*162,-108,1,()=>{for(const q of[-1,1])at(0,28,1,()=>P(`M0 6 C${q*62} -8 ${q*60} -78 ${q*12} -92 C${q*26} -55 ${q*16} -34 0 -20Z`,'#ff6b6b'),q*(.12+sn))},d*.2)}
 for(const d of[-1,1])P(`M${d*34} -50 L${d*38} -98`,null,'#e8545a',14);
 el(0,8,126,82,G(-20,-30,170,['#ff8d7e','#f45b5f','#d9434c']));el(-30,-42,46,12,'rgba(255,255,255,.3)',-.1);
 eye(-40,-108,29,o.lx||0,o.ly||0);eye(40,-108,29,o.lx||0,o.ly||0);el(-66,10,17,11,'rgba(255,190,170,.7)');el(66,10,17,11,'rgba(255,190,170,.7)');mouth(0,8,42,o.m||0)},o.a||0)}
function whale(x,y,s,o={}){at(x,y+sin(g*.9)*12,s,()=>{
 at(-400,-20,1,()=>P('M30 40 C-60 20 -90 -60 -190 -110 C-170 -20 -130 10 -110 30 C-150 60 -180 110 -170 160 C-100 130 -50 100 30 90Z','#4a7fc9'),sin(g*1.4)*.14);
 c.save();const b=new Path2D('M-430 10 C-300 0 -270 -230 60 -240 C330 -245 440 -110 440 30 C440 190 250 250 50 245 C-190 240 -320 110 -430 60Z');c.fillStyle=LG(-240,250,['#7db4ee','#5a93dc','#4577bf']);c.fill(b);c.clip(b);
 el(190,235,400,150,'#dcecfb');c.strokeStyle='#b7d1ee';c.lineWidth=7;for(let i=0;i<5;i++){c.beginPath();c.ellipse(190,275+i*22,400-i*20,170,0,PI,2*PI);c.stroke()}el(60,-190,190,26,'rgba(255,255,255,.2)',-.03);c.restore();
 el(110,-238,34,9,'#33619f');eye(275,-28,33,o.lx||0,o.ly||0,o.shut);el(255,28,30,17,'rgba(255,140,160,.5)');
 if(o.m>.08)mouth(370,58,58,o.m);else P('M300 62 Q375 108 428 50',null,'#33619f',9);
 at(60,130,1,()=>P('M0 0 C-10 80 -70 150 -150 160 C-160 90 -110 20 -70 -10Z','#4a7fc9'),sin(g*1.6)*.2)},o.a||0,o.fx||1)}
function shell(x,y,s,k,a=0){const col=['#ff9ec0','#ffd166','#8fe0c8','#b9a4f5','#ff9f7a'][k%5];at(x,y,s,()=>{P('M-24 38 L24 38 L14 20 L-14 20Z',col);P('M0 38 C-85 20 -80 -58 0 -60 C80 -58 85 20 0 38Z',col);for(const d of[-44,-22,0,22,44])P(`M${d*.15} 30 L${d} ${-46+abs(d)*.35}`,null,'rgba(255,255,255,.6)',5)},a)}
function weed(x,y,hh,col,i){c.beginPath();for(let k=0;k<=10;k++){const q=k/10;c.lineTo(x+sin(g*1.1+q*3+i)*28*q,y-hh*q)}c.strokeStyle=col;c.lineWidth=20;c.lineCap=c.lineJoin='round';c.stroke();for(let k=2;k<10;k+=2){const q=k/10;el(x+sin(g*1.1+q*3+i)*28*q+(k%4?20:-20),y-hh*q,24,10,col,k%4?-.5:.5)}}
function coral(x,y,s,col){at(x,y,s,()=>P('M0 0 L0 -90 M0 -40 Q-55 -55 -55 -115 M0 -60 Q50 -70 52 -135 M0 -90 Q-10 -130 -18 -160 M-52 -85 L-85 -118 M50 -100 L85 -128',null,col,26))}
// d = darkness 0..1
const lerpC=(a,b,k)=>{const p=s=>[1,3,5].map(i=>parseInt(s.substr(i,2),16)),x=p(a),y=p(b);return`rgb(${x.map((v,i)=>v+(y[i]-v)*k|0)})`};
function sea(d,o={}){const px=o.px||0,L=(a,b)=>lerpC(a,b,d);
 c.fillStyle=LG(0,H,[L('#7fe3f0','#1b3f7d'),L('#36b3dc','#152f66'),L('#1c7fc0','#0d1e49')]);c.fillRect(0,0,W,H);
 c.save();c.globalCompositeOperation='lighter';for(let i=0;i<6;i++){const x=180+i*330+sin(g*.3+i*2)*60;c.fillStyle=LG(0,900,[`rgba(255,255,220,${(.17+.05*sin(g*.6+i))*(1-d*.72)})`,'rgba(255,255,220,0)']);c.beginPath();c.moveTo(x,-10);c.lineTo(x+110,-10);c.lineTo(x-120,900);c.lineTo(x-380,900);c.fill()}c.restore();
 if(!o.open){const hill=(y,a,f,k)=>{c.beginPath();c.moveTo(0,H);for(let x=0;x<=W;x+=40)c.lineTo(x,y+sin((x+px*k)*.004+a)*48+sin((x+px*k)*.011+a)*16);c.lineTo(W,H);c.fillStyle=f;c.fill()};
 hill(800,1,L('#2a9fc4','#14316a'),.3);hill(870,4,L('#2387b0','#112a5c'),.5);
 for(let i=0;i<7;i++){const x=((i*331+90-px*.8)%2300+2300)%2300-150;if(i%2)coral(x,985,.9+h(i)*.5,L(['#ff8fb3','#ffa36b','#c79bff'][i%3],['#6d4d8c','#735a80','#58509a'][i%3]));else for(let j=0;j<3;j++)weed(x+j*42,1000,180+h(i*3+j)*200,L(['#3cc48f','#2ba97a','#62d49a'][j],['#1f5c6c','#1b5063','#2a6a74'][j]),i+j)}
 c.beginPath();c.moveTo(0,H);for(let x=0;x<=W;x+=40)c.lineTo(x,968+sin((x+px)*.006)*16);c.lineTo(W,H);c.fillStyle=LG(940,H,[L('#ffe9b5','#5a6496'),L('#f0c987','#434d80')]);c.fill();
 for(let i=0;i<26;i++){const x=((h(i)*2100-px)%2100+2100)%2100-60;el(x,1000+h(i+50)*70,7+h(i+9)*9,5+h(i+9)*4,L('#dcae6d','#384274'))}}
 // little background fish
 for(let i=0;i<5;i++){const x=((g*(28+i*9)+i*470)%2300)-150,y=190+i*105+sin(g+i)*20;c.globalAlpha=.35*(1-d*.5);el(x,y,26,14,L('#ffffff','#7f9fe0'));P(`M${x-20} ${y} l-24 -14 l0 28Z`,L('#ffffff','#7f9fe0'));c.globalAlpha=1}
 for(let i=0;i<22;i++){const y=H-((g*(38+h(i)*55)+h(i+7)*1200)%1200),r=5+h(i+3)*15,x=h(i+20)*W+sin(g*1.4+i)*18;c.beginPath();c.arc(x,y,r,0,7);c.strokeStyle='rgba(255,255,255,.42)';c.lineWidth=3;c.stroke();el(x-r*.3,y-r*.35,r*.2,r*.2,'rgba(255,255,255,.7)')}}
function sky(oy=0,o={}){c.fillStyle=LG(0,H,['#151a4e','#2c2f7c','#6a5bb0']);c.fillRect(0,0,W,H);
 for(let i=0;i<90;i++){const r=1.5+h(i)*3.5,x=h(i+100)*W,y=(h(i+200)*1500-600+oy*.5);c.globalAlpha=.45+.5*sin(g*(1+h(i))+i);c.globalAlpha=max(.1,c.globalAlpha);el(x,y,r,r,'#fff6d0')}c.globalAlpha=1;
 const mx=1590,my=210+oy*.5;el(mx,my,330,330,G(mx,my,330,['rgba(255,240,190,.45)','rgba(255,240,190,0)']));el(mx,my,112,112,G(mx-30,my-30,170,['#fffbe0','#ffe9a6']));el(mx-34,my+18,18,16,'rgba(230,195,120,.4)');el(mx+38,my-30,25,22,'rgba(230,195,120,.4)');el(mx+22,my+48,13,12,'rgba(230,195,120,.4)');
 for(const[a,b,s]of[[340,300,1],[1080,170,.7],[1750,480,.9]]){const x=(a+g*7)%2300-150,y=b+oy*.5;c.globalAlpha=.3;for(const[p,q,r]of[[-70,10,42],[0,-15,62],[70,8,46]])el(x+p*s,y+q*s,r*s*1.3,r*s*.8,'#c9c4ff');c.globalAlpha=1}}
function waves(y0,front){for(let j=front?1:0;j<(front?3:1);j++){c.beginPath();c.moveTo(0,H+5);for(let x=0;x<=W;x+=20)c.lineTo(x,y0+j*62+sin(x*.008+g*(1.1+j*.3)+j*2)*20+sin(x*.019-g+j)*7);c.lineTo(W,H+5);c.fillStyle=LG(y0,H,[['#4a7fd0','#3a68bd','#2a51a3'][j],'#152f6d']);c.fill();c.strokeStyle='rgba(210,230,255,.35)';c.lineWidth=6;c.stroke()}}
function txt(s,x,y,z,f='#fff',st='#1e3a7a',sc=1,a=0){at(x,y,sc,()=>{c.font=`800 ${z}px Baloo`;c.textAlign='center';c.textBaseline='middle';c.lineJoin='round';c.strokeStyle=st;c.lineWidth=z*.24;c.strokeText(s,0,0);c.fillStyle=f;c.fillText(s,0,0)},a)}
const back=x=>{x=cl(x);return 1+2.7*(x-1)**3+1.7*(x-1)**2};
function sparkle(x,y,t,n=16,R=260){if(t<0||t>1.5)return;for(let i=0;i<n;i++){const a=i/n*2*PI+h(i),r=R*E(t/1.2)*(.6+h(i+4)*.6);c.globalAlpha=cl(1.5-t);at(x+cos(a)*r,y+sin(a)*r,.16+.1*h(i),()=>{starP(80,.35);c.fillStyle=i%2?'#fff':'#ffe57a';c.fill()},t*3)}c.globalAlpha=1}
