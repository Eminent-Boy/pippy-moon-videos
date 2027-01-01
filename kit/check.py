"""Automatic checks. Exits 1 (do not publish) if anything is wrong."""
import sys,json,subprocess,re
D=sys.argv[1];B=D+'/build';Y=json.load(open(D+'/story.json'));T=json.load(open(B+'/tl.json'))['total'];bad=[]
p=json.loads(subprocess.run(['ffprobe','-v','error','-show_streams','-show_format','-of','json',B+'/video.mp4'],capture_output=True,text=True).stdout)
v=[s for s in p['streams'] if s['codec_type']=='video'];a=[s for s in p['streams'] if s['codec_type']=='audio'];d=float(p['format']['duration'])
short=Y['format']=='short'
if not v or not a: bad.append('missing picture or sound')
elif (v[0]['width'],v[0]['height'])!=((1080,1920) if short else (1920,1080)): bad.append('wrong size')
if abs(d-T)>1: bad.append(f'length {d} but expected {T}')
if short and d>60: bad.append('Short is over 60 seconds')
if not short and not 120<=d<=300: bad.append('full story should be 2-5 minutes')
o=subprocess.run(['ffmpeg','-i',B+'/video.mp4','-vf','blackdetect=d=1.5:pix_th=0.08','-af','silencedetect=n=-50dB:d=4,ebur128','-f','null','-'],capture_output=True,text=True).stderr
if 'black_start' in o: bad.append('black screen')
if 'silence_start' in o: bad.append('long silence')
I=float(re.findall(r'I:\s+(-?[\d.]+) LUFS',o)[-1])
if not -20<I<-12: bad.append(f'loudness {I}')
if re.search(r'Error|corrupt',o): bad.append('decode error')
if not 5<=len(Y['title'])<=100: bad.append('title length')
if not Y['description'] or len(Y['description'])>4900: bad.append('description length')
print('length %.1fs, loudness %.1f, %.0f MB'%(d,I,int(p['format']['size'])/1e6)); print('FAILED: '+'; '.join(bad) if bad else 'CHECKS PASSED'); sys.exit(bool(bad))
