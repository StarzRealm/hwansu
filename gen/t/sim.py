import asyncio,json,sys
from playwright.async_api import async_playwright
SC={
 'A_all12':{'staff':[{'st':12,'cp':13000,'el':e} for e in ['fire','water','wood','metal','earth']],'menu':['sinseollo','skydeergrill','dragoncarpsteam','bandojeonggwa','moonherbbibim','gujeolpan'],'drinks':[['bandowine',3],['moonwine',3],['seonokwater',3]],'rank':4},
 'B_fire12':{'staff':[{'st':12,'cp':12000,'el':'fire'},{'st':9,'cp':5500,'el':'water'},{'st':8,'cp':4500,'el':'wood'},{'st':7,'cp':3500,'el':'yin'}],'menu':['cloudgalbijjim','eelgrill','neobiani','sinseollo','carpsteam','yaksik'],'drinks':[['cheongju',2],['omijawine',2],['ginsengtea',2]],'rank':2},
 'B2_nofire':{'staff':[{'st':12,'cp':12000,'el':'water'},{'st':9,'cp':5500,'el':'fire'},{'st':8,'cp':4500,'el':'wood'},{'st':7,'cp':3500,'el':'yin'}],'menu':['carpsteam','yaksik','deodeokgrill','catfishstew','boarsuyuk','matsutakeskewer'],'drinks':[['peachwine',2],['ihwaju',2],['dewtea',2]],'rank':2},
 'C_newbie':{'staff':[{'st':6,'cp':1500,'el':'fire'},{'st':5,'cp':1200,'el':'water'},{'st':4,'cp':900,'el':'yang'}],'menu':['jumeokbap','bibimbap','janchiguksu','doenjangjjigae','chestnuttteok','tofufry'],'drinks':[['makgeolli',1],['sikhye',1]],'rank':0},
}
async def main():
  async with async_playwright() as p:
    b=await p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox'])
    pg=await b.new_page()
    await pg.goto('http://localhost:8765/index.html?test');await pg.wait_for_timeout(2500)
    await pg.add_script_tag(path='/home/claude/gen/t/sim.js')
    for k,sc in SC.items():
      r=await pg.evaluate('([sc,n,s])=>__SIM(sc,n,s)',[sc,int(sys.argv[1]) if len(sys.argv)>1 else 6,float(sys.argv[2]) if len(sys.argv)>2 else 1])
      print(k,r)
    await b.close()
asyncio.run(main())
