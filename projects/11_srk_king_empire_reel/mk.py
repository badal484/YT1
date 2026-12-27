import urllib.request,re,json,sys,time,html
res=json.load(open('mk2.json')) if len(sys.argv)>1 and sys.argv[1]=='+' else {}
for q in [a for a in sys.argv[1:] if a!='+']:
    try: s=urllib.request.urlopen(urllib.request.Request(f'https://mixkit.co/free-stock-video/{q}/',headers={'User-Agent':'Mozilla/5.0'}),timeout=30).read().decode()
    except Exception as e: print(q,'ERR',e); continue
    toks=[(m.start(),'a',html.unescape(m.group(1))) for m in re.finditer(r'alt="([^"]+)"',s) if m.group(1) not in('Envato Elements','Mixkit icon.')]
    toks+=[(m.start(),'v',m.group(1)) for m in re.finditer(r'assets\.mixkit\.co/videos/(\d+)/',s)]
    toks.sort(); items=[];last=None;seen=set()
    for _,k,v in toks:
        if k=='a': last=v
        elif v not in seen and last: items.append((v,last)); seen.add(v); last=None
    res[q]=items; print('##',q,len(items)); [print('  ',i,t[:90]) for i,t in items[:24]]
    time.sleep(1)
json.dump(res,open('mk2.json','w'))
