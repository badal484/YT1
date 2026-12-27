import urllib.request,urllib.parse,json,sys
UA={'User-Agent':'ReelEditBot/1.0 (video editing)'}
for q in sys.argv[1:]:
    u='https://commons.wikimedia.org/w/api.php?'+urllib.parse.urlencode(dict(action='query',generator='search',gsrsearch=q+' filetype:bitmap',gsrnamespace=6,gsrlimit=12,prop='imageinfo',iiprop='url|size|extmetadata',iiurlwidth=1280,format='json'))
    d=json.load(urllib.request.urlopen(urllib.request.Request(u,headers=UA),timeout=30))
    print('##',q)
    for p in sorted(d.get('query',{}).get('pages',{}).values(),key=lambda p:p.get('index',0)):
        ii=p['imageinfo'][0];m=ii.get('extmetadata',{})
        print(f"  {ii['width']}x{ii['height']} {m.get('LicenseShortName',{}).get('value','?')[:14]:14} {p['title'][5:80]} | {ii.get('thumburl')}")
