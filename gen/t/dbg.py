import asyncio,json,sys
from playwright.async_api import async_playwright
sys.argv+=['A_all12']
exec(open('/home/claude/gen/t/sim.py').read().split('async def main')[0])
async def main():
  async with async_playwright() as p:
    b=await p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox'])
    pg=await b.new_page()
    await pg.goto('http://localhost:8765/index.html?test');await pg.wait_for_timeout(2500)
    src=open('/home/claude/gen/t/sim.js').read().replace("R.push([","window.__LG=G;R.push([")
    await pg.add_script_tag(content=src)
    sc=SC['A_all12']
    r=await pg.evaluate('''([sc])=>{__SIM(sc,1,1);const G=window.__LG;window.__LG2=1;return [G.pass.map(x=>x.t+':'+x.k),G.pots.map(p=>p.st+':'+p.items.join('+')),G.tasks.map(k=>k.r),G.workers.map(w=>Object.keys(w.roles).join('/')+(w.busy?'*':''))].concat(G.cust.slice(-3).map(c=>[c.type,Math.round(c.at),c.st,c.paid?1:0,Math.round(c.pat),c.orders.map(o=>o.d+(o.dd?'+':'-')+(o.kd?'+':'-')).join(','),c.tb,c.score]))}''',[sc])
    for x in r: print(x)
    await b.close()
asyncio.run(main())
