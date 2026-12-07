import asyncio,json
from playwright.async_api import async_playwright
async def main():
  async with async_playwright() as p:
    b=await p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox'])
    pg=await b.new_page(viewport={'width':1280,'height':800})
    errs=[];pg.on('pageerror',lambda e:errs.append(str(e)))
    await pg.goto('http://localhost:8765/index.html?test');await pg.wait_for_timeout(1500)
    await pg.evaluate("()=>localStorage.removeItem('hs_test_v1')");await pg.goto('http://localhost:8765/index.html?test');await pg.wait_for_timeout(3000)
    await pg.evaluate('''()=>{const T=window.__T,a=T.acc;T.vilInit();const v=a.vil;v.b.find(b=>b.k==='center').lv=5;
      for(let i=0;i<5;i++){const p=a.slots[i];if(!p)continue;a.slots[i]=null;p.restAt=Date.now();p.en=50;p.vx=8+i*3;p.vy=8;v.pets.push(p);}
      const J=__JM.jmSt();J.tut=99;J.name='달빛주막';
      ['jm_house','jm_gather','jm_hunt','jm_orchard','jm_process','jm_brew','jm_smoke','jm_fish'].forEach((k,i)=>{v.b.push({u:'b'+k,k,lv:1,x:26+(i%4)*5,y:26+Math.floor(i/4)*6,pets:[]});});
      Object.keys(__JM.JM_ING).forEach(k=>__JM.whAdd(k,30));Object.keys(__JM.JM_FISH).slice(0,9).forEach(k=>__JM.whAdd(k,5));Object.keys(__JM.JM_PRC).forEach(k=>__JM.whAdd(k,20));Object.keys(__JM.JM_SNK).forEach(k=>__JM.whAdd(k,6));
      ['makgeolli','cheongju','sikhye'].forEach(k=>__JM.btAdd(k,1,6));
      const P=v.pets;__JM.jmAssign(v.b.find(b=>b.k==='jm_gather'),0,P[0].born);__JM.jmAssign(v.b.find(b=>b.k==='jm_process'),0,P[1].born);
      __JM.jmAssign(v.b.find(b=>b.k==='jm_house'),0,P[2].born);__JM.jmAssign(v.b.find(b=>b.k==='jm_house'),0,P[3].born);__JM.jmAssign(v.b.find(b=>b.k==='jm_house'),0,P[4].born);
      Object.keys(__JM.JM_DISH).slice(0,9).forEach(k=>J.dex[k]=1);J.menu=['jumeokbap','namul','tofufry','bibimbap','doenjangjjigae','quailgrill'];J.drinks=[{k:'makgeolli',a:1},{k:'sikhye',a:1}];__JM.jmShelfAuto();J.snack=['pheasantjerky','pheasantjerky'];
      const g=v.b.find(b=>b.k==='jm_gather');g.jm.s[0].job.e=Date.now()-1;__JM.jmTick();T.view='village';T.commit();}''')
    await pg.wait_for_timeout(600);await pg.evaluate("()=>{document.getElementById('layer').innerHTML=''}")
    await pg.screenshot(path='/tmp/look/j_vil.png')
    for n,js in [('house',"__JM.jmHouseModal('bjm_house')"),('gather',"__JM.jmPbModal('bjm_gather')"),('proc',"__JM.jmPbModal('bjm_process')"),('menu',"__JM.jmMenuModal()"),('wh',"__JM.jmWhModal()"),('fish',"__JF.jmFishModal()"),('rep',"__JM.jmRepModal()"),('dex',"__JM.jmDexModal()")]:
      await pg.evaluate('()=>'+js);await pg.wait_for_timeout(300);await pg.screenshot(path='/tmp/look/j_'+n+'.png')
    await pg.evaluate('()=>{__JF.jmFishOpen()}');await pg.wait_for_timeout(300);await pg.mouse.click(640,400);await pg.wait_for_timeout(300);await pg.screenshot(path='/tmp/look/j_fish1.png')
    await pg.evaluate('()=>{const F=__JF.JF.st;F.bite=0;}');await pg.wait_for_timeout(200);await pg.mouse.click(640,400);await pg.wait_for_timeout(1200);await pg.screenshot(path='/tmp/look/j_fish2.png')
    await pg.evaluate('()=>{const F=__JF.JF.st;F.g=.99;}');await pg.wait_for_timeout(600);await pg.screenshot(path='/tmp/look/j_fish3.png')
    print(await pg.evaluate('()=>[__JF.jmFishLeft(),JSON.stringify(__T.acc.jm.fdex)]'))
    await pg.evaluate("()=>{__JF.jmfPress&&0;document.querySelector('[data-jmfclose]').click()}");await pg.wait_for_timeout(300)
    # 실제 경영
    await pg.evaluate("()=>{document.getElementById('layer').innerHTML='';__T.view='jm';__T.render();__JMG.jmGameStart(false)}");await pg.wait_for_timeout(15000)
    await pg.screenshot(path='/tmp/look/j_game2.png')
    for w,h in [(1024,640),(1600,900)]:
      await pg.set_viewport_size({'width':w,'height':h});await pg.wait_for_timeout(500);await pg.screenshot(path='/tmp/look/j_game_%d.png'%w)
    await pg.evaluate("()=>{__T.view='village';__T.render()}");await pg.wait_for_timeout(600)
    print(await pg.evaluate('()=>[__T.acc.jm.play,__T.acc.jm.last]'))
    pg2=await b.new_page(viewport={'width':390,'height':844},has_touch=True,is_mobile=True)
    await pg2.goto('http://localhost:8765/index.html?test');await pg2.wait_for_timeout(3000)
    await pg2.evaluate("()=>{document.getElementById('layer').innerHTML='';__JM.jmHouseModal('bjm_house')}");await pg2.wait_for_timeout(400);await pg2.screenshot(path='/tmp/look/j_m_house.png')
    await pg2.evaluate("()=>{__JM.jmPbModal('bjm_gather')}");await pg2.wait_for_timeout(300);await pg2.screenshot(path='/tmp/look/j_m_gather.png')
    await pg2.evaluate("()=>{__JF.jmFishOpen()}");await pg2.wait_for_timeout(300);await pg2.screenshot(path='/tmp/look/j_m_fish.png')
    await pg2.evaluate("()=>{document.getElementById('layer').innerHTML='';__T.view='jm';__T.render()}");await pg2.wait_for_timeout(300);await pg2.screenshot(path='/tmp/look/j_m_game.png')
    print('ERR',errs[:6])
    await b.close()
asyncio.run(main())
