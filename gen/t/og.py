import asyncio,sys
from playwright.async_api import async_playwright
async def main():
  async with async_playwright() as p:
    b=await p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox'])
    pg=await b.new_page(viewport={'width':1280,'height':860})
    errs=[];pg.on('pageerror',lambda e:errs.append(str(e)));pg.on('console',lambda m:errs.append('C:'+m.text) if m.type=='error' else None)
    await pg.goto('http://localhost:8765/index.html?test');await pg.wait_for_timeout(2500)
    await pg.evaluate('''()=>{localStorage.removeItem('hs_test_v1')}''');await pg.goto('http://localhost:8765/index.html?test');await pg.wait_for_timeout(3000)
    r=await pg.evaluate('''()=>{const T=window.__T,a=T.acc;T.vilInit();const v=a.vil;const c=v.b.find(b=>b.k==='center');c.lv=6;
      // 마을 환수 2마리 (슬롯에서 이동)
      for(let i=0;i<2;i++){const p=a.slots[i];a.slots[i]=null;p.restAt=Date.now();p.en=20;p.vx=10+i*4;p.vy=10;v.pets.push(p);}
      v.b.push({u:'bon4',k:'onsen4',lv:1,x:30,y:20,pets:[]},{u:'bgd',k:'garden',lv:1,x:30,y:28,pets:[]},{u:'bon6',k:'onsen6',lv:1,x:36,y:20,pets:[]});
      T.view='village';T.commit();return v.pets.map(p=>p.born);}''')
    await pg.wait_for_timeout(800)
    print('pets',r)
    # 온천에 넣기
    await pg.evaluate('''(id)=>{__OG.ogIn('bon4',id)}''',r[0]);await pg.wait_for_timeout(500)
    await pg.screenshot(path='/tmp/look/t_onsen.png')
    en=await pg.evaluate('''(id)=>{const a=__T.acc,p=a.vil.pets.find(q=>q.born===id);p.enAt=Date.now()-3600000;return [__OG.ogOnMul(p),__OG.restEn(p)]}''',r[0]);print('onsen mul,en after 1h',en)
    # 화원
    await pg.evaluate('''()=>{__OG.ogGdModal()}''');await pg.wait_for_timeout(400)
    await pg.evaluate('''()=>{__OG.ogPlant(0);__OG.ogPlant(1);}''');await pg.wait_for_timeout(400)
    st=await pg.evaluate('''()=>{const o=__OG.ogSt();return {seeds:o.seeds,pots:o.pots}}''');print('garden',st)
    # 시간 경과: 1번 화분 완료, 2번 마름
    await pg.evaluate('''()=>{const o=__OG.ogSt(),t=Date.now();o.pots[0].gr=__OG.ogNeed(o.pots[0]);o.pots[1].wu=t-3600000;o.pots[1].lt=t-3600000;__OG.ogTick();__OG.ogGdModal();}''');await pg.wait_for_timeout(500)
    st=await pg.evaluate('''()=>{const o=__OG.ogSt();return o.pots.slice(0,2).map(p=>[p.g,p.pen,p.done,__OG.ogPotState(p)])}''');print('after',st)
    await pg.screenshot(path='/tmp/look/t_garden.png')
    await pg.evaluate('''()=>{__OG.ogHarvest(0)}''');await pg.wait_for_timeout(400)
    await pg.screenshot(path='/tmp/look/t_harv.png')
    k=await pg.evaluate('''()=>Object.keys(__T.acc.inv).filter(k=>k.startsWith('fl_')&&__T.acc.inv[k]>0&&__T.acc.inv[k]<20)''');print('flowers',k)
    await pg.evaluate('''()=>{const a=__T.acc;a.inv.fl_goldlotus=1;a.inv.fl_dandelion=1;__OG.ogGiftModal();}''');await pg.wait_for_timeout(300)
    await pg.screenshot(path='/tmp/look/t_gift.png')
    g=await pg.evaluate('''(id)=>{__OG.ogGive(id,'goldlotus');const p=__T.acc.vil.pets.find(q=>q.born===id);return [p.fl,p.aff]}''',r[0]);print('gift',g)
    await pg.evaluate('''()=>{document.getElementById('layer').innerHTML='';__T.render()}''');await pg.wait_for_timeout(600)
    await pg.screenshot(path='/tmp/look/t_vil.png')
    for w,h,n in [(390,844,'m'),(900,700,'md')]:
      await pg.set_viewport_size({'width':w,'height':h});await pg.evaluate('''()=>{__OG.ogGdModal()}''');await pg.wait_for_timeout(400);await pg.screenshot(path='/tmp/look/t_garden_'+n+'.png')
      await pg.evaluate('''()=>{__OG.ogOnModal('bon6')}''');await pg.wait_for_timeout(300);await pg.screenshot(path='/tmp/look/t_onsen_'+n+'.png')
    print('ERR',errs[:10])
    await b.close()
asyncio.run(main())
