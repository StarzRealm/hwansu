import asyncio,json,sys
exec(open('/home/claude/gen/t/sim.py').read().split('async def main')[0])
from playwright.async_api import async_playwright
async def main():
  async with async_playwright() as p:
    b=await p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox'])
    pg=await b.new_page()
    await pg.goto('http://localhost:8765/index.html?test');await pg.wait_for_timeout(2500)
    await pg.add_script_tag(path='/home/claude/gen/t/sim.js')
    base=await pg.evaluate('()=>Object.fromEntries(Object.entries(__JM.JM_CUST).map(([k,v])=>[k,v.pat]))')
    for f in [float(x) for x in sys.argv[1].split(',')]:
      await pg.evaluate('([b,f])=>{for(const k in b)__JM.JM_CUST[k].pat=b[k]*f}',[base,f])
      out=[]
      for k,sc in SC.items():
        r=await pg.evaluate('([sc,n,s])=>__SIM(sc,n,s)',[sc,6,float(sys.argv[2])])
        out.append((k,r['coins'],r['served'],r['left'],r['perfect']))
      print(f,out)
    await b.close()
asyncio.run(main())
