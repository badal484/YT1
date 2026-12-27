import json,sys,urllib.request,urllib.parse,re
UA={'User-Agent':'ReelEditBot/1.0 (video editing; contact via project)'}
def q(term,n=8):
    p=dict(action='query',format='json',generator='search',gsrsearch=term,gsrnamespace=6,gsrlimit=n,prop='imageinfo',iiprop='url|size|extmetadata',iiurlwidth=1400)
    r=json.load(urllib.request.urlopen(urllib.request.Request('https://commons.wikimedia.org/w/api.php?'+urllib.parse.urlencode(p),headers=UA),timeout=30))
    out=[]
    for pg in sorted(r.get('query',{}).get('pages',{}).values(),key=lambda x:x['index']):
        ii=pg['imageinfo'][0];m=ii.get('extmetadata',{})
        lic=m.get('LicenseShortName',{}).get('value','');art=re.sub('<[^>]+>','',m.get('Artist',{}).get('value',''))[:40]
        out.append((pg['title'][5:][:70],ii['width'],ii['height'],lic,art,ii.get('thumburl')))
    return out
for term in sys.argv[1:]:
    print('##',term)
    for o in q(term): print('  ',o[0],o[1],'x',o[2],'|',o[3],'|',o[4])
