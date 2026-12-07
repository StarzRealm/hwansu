import asyncio
from playwright.async_api import async_playwright
SIZES=[(1600,900,'w'),(1280,800,'d'),(1024,700,'s'),(390,844,'m')]
async def main():
  async with async_playwright() as p:
    b=await p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox'])
    errs=[]
    for w,h,n in SIZES:
      mob=n=='m'
      ctx=await b.new_context(viewport={'width':w,'height':h},is_mobile=mob,has_touch=mob)
      pg=await ctx.new_page();pg.on('pageerror',lambda e:errs.append(n+':'+str(e)))
      await pg.goto('http://localhost:8765/index.html?test');await pg.wait_for_timeout(1200)
      if True:
        await pg.evaluate("()=>localStorage.removeItem('hs_test_v1')");await pg.goto('http://localhost:8765/index.html?test');await pg.wait_for_timeout(2500)
        await pg.evaluate('''()=>{const T=window.__T,a=T.acc;T.vilInit();const v=a.vil;v.b.find(b=>b.k==='center').lv=6;
          for(let i=0;i<5;i++){const p=a.slots[i];if(!p)continue;a.slots[i]=null;p.restAt=Date.now();p.en=50;p.vx=8+i*3;p.vy=8;v.pets.push(p);}
          const J=__JM.jmSt();J.tut=99;J.name='달빛주막';
          ['jm_house','jm_gather','jm_brew','jm_fish'].forEach((k,i)=>{v.b.push({u:'b'+k,k,lv:1,x:26+(i%4)*5,y:26,pets:[]});});
          v.b.push({u:'bon4',k:'onsen4',lv:1,x:30,y:34,pets:[]},{u:'bgd',k:'garden',lv:1,x:36,y:34,pets:[]});
          __OG.ogIn('bon4',v.pets[0].born);__OG.ogPlant(0);__JM.jmAssign(v.b.find(b=>b.k==='jm_house'),0,v.pets[1].born);
          T.view='village';T.commit();}''')
      await pg.evaluate("()=>{document.getElementById('layer').innerHTML=''}")
      for nm,js in [('vil',"__T.view='village';__T.render()"),('garden',"__OG.ogGdModal()"),('onsen',"__OG.ogOnModal('bon4')"),('house',"__JM.jmHouseModal('bjm_house')"),('menu',"__JM.jmMenuModal()"),('fish',"__JF.jmFishOpen()"),('jmgame',"document.getElementById('layer').innerHTML='';__T.view='jm';__T.render()"),('pr',"document.getElementById('layer').innerHTML='';__T.view='pr';__T.render()"),('prex',"__PR.PRV.tab='lobby';__PR.prDraw();setTimeout(()=>document.querySelector('[data-pr=ex]').click(),300)"),('hands',"document.getElementById('layer').innerHTML='';document.querySelector('[data-pr=hands]').click()"),('bag',"document.getElementById('layer').innerHTML='';__T.view='bag';__T.render()"),('home',"__T.view='home';__T.render()")]:
        try:
          await pg.evaluate('()=>{'+js+'}');await pg.wait_for_timeout(700)
          await pg.screenshot(path='/tmp/look/a_%s_%s.png'%(n,nm))
        except Exception as e: errs.append(n+nm+':'+str(e)[:120])
      await ctx.close()
    print('ERR',errs[:10])
    await b.close()
asyncio.run(main())
