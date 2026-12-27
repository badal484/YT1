import json,sys,urllib.request,urllib.parse,re,time
UA={'User-Agent':'ReelEditBot/1.0 (video editing)'}
def get(p):
    for k in range(4):
        try: return json.load(urllib.request.urlopen(urllib.request.Request('https://commons.wikimedia.org/w/api.php?'+urllib.parse.urlencode(p),headers=UA),timeout=30))
        except Exception as e: print('  retry',str(e)[:60]); time.sleep(8*(k+1))
for c in sys.argv[1:]:
    r=get(dict(action='query',format='json',generator='categorymembers',gcmtitle='Category:'+c,gcmtype='file',gcmlimit=40,prop='imageinfo',iiprop='url|size|extmetadata'))
    print('##',c)
    if not r or 'query' not in r: print('  none'); time.sleep(4); continue
    for pg in r['query']['pages'].values():
        ii=pg['imageinfo'][0];m=ii.get('extmetadata',{})
        if ii['width']<500: continue
        print('  ',pg['title'][5:][:70],ii['width'],'x',ii['height'],'|',m.get('LicenseShortName',{}).get('value',''),'|',ii['url'])
    time.sleep(5)
