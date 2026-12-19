import sys
from playwright.sync_api import sync_playwright
base=sys.argv[1]; SCHEME=sys.argv[2]; pages=sys.argv[3:]
with sync_playwright() as p:
    b=p.webkit.launch(); print('webkit',b.version)
    for path in pages:
        ctx=b.new_context(viewport={'width':1024,'height':768},color_scheme=sys.argv[0].split('_')[-1] if False else SCHEME); pg=ctx.new_page()
        errs=[]; pg.on('pageerror',lambda e:errs.append('PAGEERROR '+str(e))); pg.on('console',lambda m:errs.append(f'console.{m.type}: {m.text}') if m.type in('error','warning') else None)
        pg.goto(base+path); pg.wait_for_timeout(2500)
        n=pg.evaluate("document.querySelectorAll('.book,.pg').length")
        name=path.strip('/').replace('/','_') or 'index'
        pg.screenshot(path=f'/out/{name}-{SCHEME}.png'); print(path,'elements:',n, errs[:6]); ctx.close()
    b.close()
