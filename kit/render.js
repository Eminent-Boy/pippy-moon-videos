// node kit/render.js <storyDir> still <sec...|thumb>   |   node kit/render.js <storyDir> full <part 0-3>
const {chromium}=require('playwright'),fs=require('fs'),path=require('path'),{spawn}=require('child_process');
const [,,D,mode,...A]=process.argv,B=D+'/build',K=__dirname,rd=f=>fs.readFileSync(f,'utf8');
const Y=JSON.parse(rd(D+'/story.json')),tl=JSON.parse(rd(B+'/tl.json')),[w,h]=Y.format=='short'?[1080,1920]:[1920,1080];
const b64=f=>fs.readFileSync(path.join(K,'fonts',f)).toString('base64');
const html=`<style>@font-face{font-family:Baloo;font-weight:800;src:url(data:font/woff2;base64,${b64('baloo-2-latin-800-normal.woff2')})}@font-face{font-family:Barlow;font-weight:700;src:url(data:font/woff2;base64,${b64('barlow-semi-condensed-latin-700-normal.woff2')})}</style><canvas id=c width=${w} height=${h}></canvas>`;
(async()=>{const b=await chromium.launch(),p=await b.newPage();let bad=0;p.on('pageerror',e=>{bad=1;console.error('PAGE ERROR',e.message)});
await p.setContent(html);await p.evaluate(()=>Promise.all([document.fonts.load('800 50px Baloo'),document.fonts.load('700 50px Barlow')]));
await p.addScriptTag({content:'const TL='+JSON.stringify(tl)+';var draw,thumbnail;'});
for(const f of [K+'/base.js',K+'/paper.js',K+'/vertical.js',D+'/scene.js'])await p.addScriptTag({content:rd(f)});
if(bad)process.exit(1);
const shot=(t,q)=>p.evaluate(([t,q])=>{t=='thumb'?thumbnail():draw(t);return document.getElementById('c').toDataURL('image/jpeg',q)},[t,q]).then(u=>Buffer.from(u.split(',')[1],'base64'));
if(mode=='still')for(const a of A)fs.writeFileSync(`${B}/s_${a}.jpg`,await shot(a=='thumb'?a:+a,.92));
else{const N=Math.floor(tl.total*24),k=+A[0],s=Math.floor(N*k/4),z=Math.floor(N*(k+1)/4);
const ff=spawn('ffmpeg',['-y','-loglevel','error','-f','image2pipe','-c:v','mjpeg','-r','24','-i','-','-vf','scale=out_color_matrix=bt709:out_range=tv,format=yuv420p','-c:v','libx264','-preset','veryfast','-crf','21','-colorspace','bt709','-color_primaries','bt709','-color_trc','bt709',`${B}/p${k}.mp4`],{stdio:['pipe','inherit','inherit']});
for(let i=s;i<z;i++)if(!ff.stdin.write(await shot(i/24,.93)))await new Promise(r=>ff.stdin.once('drain',r));
ff.stdin.end();if(await new Promise(r=>ff.on('close',r)))process.exit(1)}
await b.close()})().catch(e=>{console.error(e);process.exit(1)});
