/* ----- 섬 효과음 · 징글 · 환경음 (is/sfx/*.mp3) -----
   - 사이트 효과음 끄기(🔇)를 따라요 · 같은 소리는 0.06초 안에 겹치지 않게 */
const IS_SFXT={};
function isSfx(k,v){if(typeof SFX!=='undefined'&&SFX.st&&!SFX.st.sfx)return;const t=performance.now();if(IS_SFXT[k]&&t-IS_SFXT[k]<60)return;IS_SFXT[k]=t;
 try{const a=new Audio(IS_DIR+'sfx/'+k+'.mp3');a.volume=Math.max(0,Math.min(1,v==null?.6:v));a.play().catch(()=>{});}catch(e){}}
/* 오늘의 할 일 기록에 맞춰 소리 */
const IS_TASKSND={chop:'sfx_axe',rock:'sfx_pickaxe',weed:'sfx_pull',shake:'sfx_tree_shake',water:'sfx_water',fish:'jingle_catch',sell:'sfx_coins',shell:'sfx_pickup',fruit:'sfx_pickup',talk:'sfx_emote',donate:'sfx_place'};
function isSfxTask(k){const s=IS_TASKSND[k];if(s)isSfx(s,s.startsWith('jingle')?.55:.6);}
/* 환경음: 비 · 눈(바람) · 별 보는 언덕(바람) */
const IS_AMB={a:null,k:''};
function isAmbSet(k){if(typeof SFX!=='undefined'&&SFX.st&&!SFX.st.sfx)k='';if(IS_AMB.k===k)return;if(IS_AMB.a){IS_AMB.a.pause();IS_AMB.a=null;}IS_AMB.k=k;if(!k)return;
 const a=new Audio(IS_DIR+'sfx/'+k+'.mp3');a.loop=true;a.volume=k==='sfx_rain_loop'?.32:.22;a.play().catch(()=>{});IS_AMB.a=a;}
/* 발소리: 걸은 거리마다 · 다리·부두·집 안은 나무 소리 */
const IS_STEP={d:0,x:null,z:null,i:0,at:0};
function isSndTick(dt){const W=IS3.W;if(!W||!W.S||!W.PL)return;const PL=W.PL,S=W.S;
 if(IS_STEP.x!=null){const m=Math.hypot(PL.x-IS_STEP.x,PL.z-IS_STEP.z);if(m<1){IS_STEP.d+=m;const run=!!W.K.Shift;if(IS_STEP.d>(run?.9:.7)){IS_STEP.d=0;
  let wood=S===W.in;if(!wood){const G=S.G,t=G.ty[Math.round(PL.z)*G.W+Math.round(PL.x)];wood=t===IST.BRIDGE||t===IST.PIER;}IS_STEP.i=(IS_STEP.i+1)%3;isSfx('sfx_footstep_'+(wood?'wood':'grass')+(IS_STEP.i?'_'+(IS_STEP.i+1):''),run?.3:.22);}}}
 IS_STEP.x=PL.x;IS_STEP.z=PL.z;IS_STEP.at-=dt;if(IS_STEP.at>0)return;IS_STEP.at=1.5;
 const wx=isWeather(),out=S===W.out;isAmbSet(!out?'':wx==='rain'?'sfx_rain_loop':wx==='snow'||(typeof ST!=='undefined'&&ST.sk>.5)?'sfx_wind':'');}
function isSndStop(){isAmbSet('');IS_STEP.x=null;}
