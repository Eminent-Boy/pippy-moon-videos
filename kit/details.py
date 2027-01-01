"""Writes build/youtube.txt: title, description, tags and audience, ready to copy."""
import json,sys
d=sys.argv[1];y=json.load(open(d+'/story.json'))
t='TITLE\n'+y['title']+'\n\nDESCRIPTION\n'+y['description']+'\n\nTAGS\n'+', '.join(y['tags'])+"\n\nAUDIENCE\nYes, it's made for kids\n"
open(d+'/build/youtube.txt','w').write(t);print(t)
