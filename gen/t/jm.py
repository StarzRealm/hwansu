import asyncio,sys,json
from playwright.async_api import async_playwright
async def main():
  async with async_playwright() as p:
    b=await p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox'])
    pg=await b.new_page(viewport={'width':1366,'height':860})
    errs=[];pg.on('pageerror',lambda e:errs.append(str(e)))
    await pg.goto('http://localhost:8765/index.html?test');await pg.wait_for_timeout(1500)
    await pg.evaluate("()=>localStorage.removeItem('hs_test_v1')");await pg.goto('http://localhost:8765/index.html?test');await pg.wait_for_timeout(3000)
    await pg.evaluate('''()=>{const T=window.__T,a=T.acc;T.vilInit();const v=a.vil;v.b.find(b=>b.k==='center').lv=5;
      for(let i=0;i<5;i++){const p=a.slots[i];if(!p)continue;a.slots[i]=null;p.restAt=Date.now();p.en=50;p.vx=8+i*3;p.vy=8;v.pets.push(p);}
      T.view='village';T.commit();}''')
    await pg.wait_for_timeout(800)
    await pg.evaluate("()=>{document.getElementById('layer').innerHTML=''}")
    await pg.wait_for_timeout(3600)
    await pg.screenshot(path='/tmp/look/j_tut1.png')
    # 튜토리얼 진행
    steps=[]
    for i in range(14):
      s=await pg.evaluate('''()=>{const J=__T.acc.jm||{};const L=document.querySelector('#layer');const btn=L.querySelector('[data-jmt],[data-jmpick],[data-jmas],[data-jmnamego]');return [J.tut||0, btn?btn.outerHTML.slice(0,90):null]}''')
      steps.append(s)
      if s[0]==11: break
      if s[1] is None: break
      if 'data-jmnamego' in s[1]:
        await pg.fill('#jmNameI','달빛주막');await pg.click('[data-jmnamego]')
      elif 'data-jmpick' in s[1]:
        await pg.click('#layer [data-jmpick]');await pg.wait_for_timeout(200);await pg.click('#layer [data-jmas]')
      else:
        await pg.click('#layer [data-jmt]:not([data-jmt=skip])')
      await pg.wait_for_timeout(300)
      if i==3: await pg.screenshot(path='/tmp/look/j_tut4.png')
    print('tut',steps)
    await pg.wait_for_timeout(800)
    await pg.screenshot(path='/tmp/look/j_practice.png')
    # 연습 경영: 자동으로 주먹밥 만들기
    for k in range(60):
      st=await pg.evaluate('''()=>{const G=__JMG.JMG.G;if(!G)return 'nog';if(G.done)return 'done';
        const P=G.pots[0];if(P.st==='idle'&&G.cust.some(c=>c.st==='wait'&&c.orders.some(o=>!o.dd))){const si=G.shelf.findIndex(s=>s.k==='rice'&&s.n>0);__JMG.jmgPotAdd(G,0,si);__JMG.jmgCook(G,0);}
        if(P.st==='done')__JMG.jmgPotTake(G,0);
        G.pass.forEach(x=>{if(x.t!=='fail'){const c=G.cust.find(c=>c.st==='wait'&&c.orders.some((o,j)=>x.t==='cup'?x.c===c.id:!o.dd&&o.d===x.k));if(c){const j=x.t==='cup'?x.j:c.orders.findIndex(o=>!o.dd&&o.d===x.k);__JMG.jmgManual(G,'serve',{x:x.id,c:c.id,j});}}});
        G.cust.forEach(c=>{if(c.st==='pay')__JMG.jmgManual(G,'pay',{c:c.id});c.orders.forEach((o,j)=>{if(o.dk&&!o.kd&&!o.cupQ)__JMG.jmgManual(G,'bar',{c:c.id,j});});});
        G.tables.forEach(t=>{if(t.dirty)__JMG.jmgManual(G,'clean',{tb:t.i});});
        for(let i=0;i<40;i++)__JMG.jmgStep(G,.25);return [G.t|0,G.score,G.served];}''')
      if k==2: await pg.screenshot(path='/tmp/look/j_game.png')
      if st=='done' or st=='nog': break
    print('practice',st)
    await pg.wait_for_timeout(500);await pg.screenshot(path='/tmp/look/j_res.png')
    r=await pg.evaluate('''()=>{const J=__T.acc.jm;return {tut:J.tut,dex:J.dex,wh:J.wh,bt:J.bt,name:J.name,staff:J.staff}}''');print(json.dumps(r,ensure_ascii=False))
    print('ERR',errs[:8])
    await b.close()
asyncio.run(main())
