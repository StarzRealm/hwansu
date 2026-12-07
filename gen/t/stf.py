import asyncio,json,sys
exec(open('/home/claude/gen/t/sim.py').read().split('async def main')[0])
from playwright.async_api import async_playwright
async def main():
  async with async_playwright() as p:
    b=await p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox'])
    pg=await b.new_page();await pg.goto('http://localhost:8765/index.html?test');await pg.wait_for_timeout(2500)
    await pg.add_script_tag(path='/home/claude/gen/t/sim.js')
    for arr in json.loads(sys.argv[1]):
      await pg.evaluate('(a)=>{a.forEach((v,i)=>{__JMSTF[i]=v})}',arr)
      out=[]
      for k,sc in SC.items():
        r=await pg.evaluate('([sc,n,s])=>__SIM(sc,n,s)',[sc,5,float(sys.argv[2])])
        out.append((k,r['coins'],r['served'],r['left']))
      print(arr[4:],out,flush=True)
    await b.close()
asyncio.run(main())
