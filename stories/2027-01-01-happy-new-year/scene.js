const BUR=[[790,250,120],[1130,200,115],[960,520,120],[760,470,95],[1160,470,105],[960,130,110]];
function big(s,x,y,z,col,sc){txt(s,x,y,z,col,'',sc)}
draw=function(T){g=T;const L=TL.scenes[0].l,t=T,S=TL.scenes[0].dur,h0=L[8].s,m=w=>{for(const l of L)if(l.who==w&&t>=l.s&&t<l.e)return l.env[(t-l.s)*24|0]||0;return 0},pop=(n,o=0,d=.5)=>back((t-L[n].s-o)/d);
 viewV();const party=t>h0;
 sky();const mx=1150;if(!party){el0(mx,150,170,170,G(mx,150,170,['rgba(255,235,180,.35)','rgba(255,235,180,0)']));paper(ell(mx,150,56,56),'#f8e8b8');el0(mx-16,160,10,10,'#ead092');el0(mx+18,136,13,13,'#ead092')}
 if(party)for(let j=0;j<40;j++){const q=h0+j*.75;if(q>S-1.5)break;const b=BUR[j%6];burst(b[0],b[1],t-q,b[2],j)}
 const hop=i=>party?-abs(sin(g*4+i))*26:0;
 waves(770,0);
 const bo=E((t-L[4].s+.3)/.8),by=mix(1250,790,bo);whale(1010,by,.56,{fx:-1,m:0,ly:-.6});
 const cr=pop(6,-.2);if(t>L[6].s-.2)crab(1040,by-168+(1-cr)*-60+hop(2)*.6,.42*cr,{m:party&&t<h0+1.2?.8:0,ly:-.6});
 if(party){const k=t-h0;for(let j=0;j<46;j++){const a=(k*.55+h(j))%1,d=(h(j+5)-.5)*2;if(k<a/.55&&k<1.9&&a>k*.55)continue;at(948+d*260*a,by-140-520*a*(1-a)*1.6+a*60,1,()=>{c.fillStyle=COL[j%6];c.fillRect(-7,-4,14,8)},g*4+j)}}
 const tu=E((t-L[3].s+.3)/.8);waves(872,1);turtle(mix(1400,1150,tu),915+hop(1)*.6,.4,{fx:-1,ly:-.5});
 pippy(mix(560,875,E(t/1.4)),930+hop(0),.82,{m:m('p'),ly:-.6,lx:.3,wave:party,a:party?sin(g*4)*.08:-.05});
 const st=E((t-L[5].s+.3)/.7);if(t>L[5].s-.3)star(party?mix(790,760,E((t-h0)/.6)):790,party?mix(150,590,E((t-h0)/.8)):mix(-120,150,st),.5,{b:1,m:party&&t<h0+1.2?.7:0,a:party?sin(g*4)*.2:0});
 for(let j=0;j<5;j++)if(t>L[3+j].s&&t<L[4+j].s)big(5-j,960,370,360,COL[j],pop(3+j,0,.35));
 if(party){'2027'.split('').forEach((q,j)=>{const k=back((t-h0-.25-j*.1)/.5);txt(q,960+(j-1.5)*118,350+sin(g*3+j)*8,190,COL[j],'',k)});strip('Happy New Year!',960,165,62,back((t-h0)/.45))}
 for(let j=0;j<44;j++)if(party){const k=t-h0-h(j)*3;if(k<0)continue;const y=(k*(70+h(j+2)*70))%1150-40;at(660+h(j+9)*600+sin(g*2+j)*14,y,1,()=>{c.scale(1,cos(g*4+j));c.fillStyle=COL[j%6];c.fillRect(-8,-5,16,10)},g+j)}
 const cap=(n,s,z=50)=>{const a=L[n].s,e=L[n].e+.3;if(t>a&&t<e)strip(s,960,250,z,back((t-a)/.35)*E((e-t)/.2))};
 cap(0,'A brand new year is here!',46);cap(1,'Shh…',76);cap(2,'Count with Pippy!',62);
 const fd=max(1-t/.3,(t-S+.6)/.6);if(fd>0){c.fillStyle=`rgba(12,20,60,${cl(fd)})`;c.fillRect(X0,0,620,1100)}
 frameV()};
thumbnail=()=>draw(TL.scenes[0].l[8].s+1.7);
