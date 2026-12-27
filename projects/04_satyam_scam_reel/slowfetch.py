import urllib.request,urllib.parse,json,time,re,sys
UA={'User-Agent':'ReelEditBot/1.0 (video editing)'}
def get(u):
    for a in range(4):
        try: return urllib.request.urlopen(urllib.request.Request(u,headers=UA),timeout=30).read()
        except Exception as e:
            print('  retry',str(e)[:40],flush=True)
            if '404' in str(e): return None
            time.sleep(40)
def api(**p):
    p.update(action='query',format='json');d=get('https://commons.wikimedia.org/w/api.php?'+urllib.parse.urlencode(p));return json.loads(d) if d else {}
res={}
for q in ['Ramalinga Raju','Satyam Computer Services','Satyam logo','Maytas','Satyam Infocity']:
    r=api(list='search',srsearch=q,srnamespace=6,srlimit=10);res[q]=[x['title'] for x in r.get('query',{}).get('search',[])];print(q,'->',res[q],flush=True);time.sleep(20)
json.dump(res,open('dl/search.json','w'),indent=1)
