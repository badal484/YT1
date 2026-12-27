import json,sys,urllib.request,urllib.parse,re,time
UA={'User-Agent':'ReelEditBot/1.0 (video editing)'}
def get(p):
    for k in range(5):
        try: return json.load(urllib.request.urlopen(urllib.request.Request('https://commons.wikimedia.org/w/api.php?'+urllib.parse.urlencode(p),headers=UA),timeout=30))
        except Exception as e: time.sleep(3*(k+1))
def cat(c,n=60):
    r=get(dict(action='query',format='json',generator='categorymembers',gcmtitle='Category:'+c,gcmtype='file',gcmlimit=n,prop='imageinfo',iiprop='url|size|extmetadata',iiurlwidth=1400))
    res=[]
    if not r or 'query' not in r: print('none',c,str(r)[:200]); return res
    for pg in r['query']['pages'].values():
        ii=pg['imageinfo'][0];m=ii.get('extmetadata',{})
        res.append(dict(t=pg['title'][5:],w=ii['width'],h=ii['height'],lic=m.get('LicenseShortName',{}).get('value',''),art=re.sub('<[^>]+>','',m.get('Artist',{}).get('value','')).strip()[:60],url=ii.get('thumburl'),page=ii.get('descriptionurl')))
    return res
allr={}
for c in sys.argv[1:]:
    r=cat(c);allr[c]=r;print('##',c,len(r))
    for o in r[:60]: print('  ',o['t'][:75],o['w'],'x',o['h'],'|',o['lic'])
    time.sleep(3)
json.dump(allr,open('cats.json','w'),indent=1)
