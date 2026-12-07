import asyncio,json
from playwright.async_api import async_playwright
LOGJS="""()=>{window.__W=[];const D=__T.db;const od=D.doc;D.doc=p=>{const r=od(p);const os=r.set;r.set=async d=>{__W.push([Date.now()%100000,p,p.startsWith('yeop')?d.bal:(d.paid?JSON.stringify(d.paid):'')]);return os(d)};return r;};}"""
async def main():
  async with async_playwright() as p:
    b=await p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox'])
    ctx=await b.new_context(viewport={'width':1280,'height':860})
    A=await ctx.new_page();await A.goto('http://localhost:8765/index.html?test');await A.wait_for_timeout(1500)
    await A.evaluate("()=>localStorage.removeItem('hs_test_v1')");await A.goto('http://localhost:8765/index.html?test');await A.wait_for_timeout(3000)
    B=await ctx.new_page();await B.goto('http://localhost:8765/index.html?test&as=b');await B.wait_for_timeout(3500)
    for P in (A,B):
      await P.evaluate("()=>{document.getElementById('layer').innerHTML='';__T.view='pr';__T.render()}");await P.wait_for_timeout(300)
      await P.evaluate("()=>__PR.prExchange('buy',100)");await P.wait_for_timeout(400)
      await P.evaluate(LOGJS)
    await A.evaluate("()=>{__PR.PRV.tab='race';__PR.prRaceMake()}");await A.wait_for_timeout(800)
    rid=await A.evaluate("()=>__PR.PRV.rid")
    await A.evaluate("()=>__PR.prRaceBet(0,100)");await A.wait_for_timeout(500)
    await B.evaluate("(r)=>{__PR.PRV.tab='race';__PR.prEnter('race',r)}",rid);await B.wait_for_timeout(800)
    await B.evaluate("()=>__PR.prRaceBet(0,200)");await B.wait_for_timeout(800)
    await A.evaluate("(r)=>{const k='hs_test_v1',st=JSON.parse(localStorage.getItem(k));st.docs['prrace/'+r].t-=125000;localStorage.setItem(k,JSON.stringify(st));}",rid)
    await A.wait_for_timeout(3500)
    await A.evaluate("(r)=>{const k='hs_test_v1',st=JSON.parse(localStorage.getItem(k));st.docs['prrace/'+r].go-=21000;localStorage.setItem(k,JSON.stringify(st));}",rid)
    await A.wait_for_timeout(5000)
    print('A',await A.evaluate("()=>__W"));print('B',await B.evaluate("()=>__W"))
    print(await A.evaluate("()=>{const st=JSON.parse(localStorage.getItem('hs_test_v1'));return Object.keys(st.docs).filter(k=>k.startsWith('yeop')).map(k=>st.docs[k].bal)}"))
    await b.close()
asyncio.run(main())
