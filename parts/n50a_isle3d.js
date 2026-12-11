/* ----- 섬살이 3D (Three.js · 섬에 들어갈 때만 불러와요) -----
   - 1칸 = 1 (그림 64px) · 고정 시점(회전 없음) · 휠로 확대만 · 빌보드는 카메라 기울기의 35%만큼 눕혀서 세워요
   - 지형은 섬마다 seed로 똑같이 다시 만들어요 (저장하지 않아요) */
const IS3_URL='https://cdn.jsdelivr.net/npm/three@0.170.0/build/three.module.min.js';
const IST={SEA:0,SAND:1,GRASS:2,PATH:3,RIVER:4,RAMP:5,PLAZA:6,BRIDGE:7,PIER:8};
const IS_W=80,IS_D=64;
/* 지형 만들기: 바다 · 모래사장 · 풀밭(1층) · 언덕(2층) · 강 · 비탈 · 광장 · 길 · 다리 · 건물 · 나무 · 주울 것 */
/* ex: 섬 확장 단계 (0 = 80×64 · 1 = 88×72 · 2 = 96×80) · 원래 섬은 그대로 두고 남동쪽으로 땅을 늘려요 */
function isleGen(seed,day,ex){ex=ex|0;const W=IS_W+8*ex,D=IS_D+8*ex,N=W*D,r=isRng(seed),ty=new Uint8Array(N),lv=new Uint8Array(N),blk=new Uint8Array(N),occ=new Uint8Array(N),I=(x,z)=>z*W+x,inb=(x,z)=>x>=0&&z>=0&&x<W&&z<D;
 const ph=[0,1,2,3,4].map(()=>r()*6.283);
 for(let z=0;z<D;z++)for(let x=0;x<W;x++){const nx=(x-39.5)/35.5,nz=(z-31.5)/27.5,a=Math.atan2(nz,nx),rr=1+.06*Math.sin(3*a+ph[0])+.04*Math.sin(5*a+ph[1])+.03*Math.sin(9*a+ph[2]);
  let land=Math.hypot(nx,nz)<rr&&x>=3&&z>=3&&x<IS_W-3&&z<IS_D-3;
  if(!land&&ex){const ex2=(x-39.5-4*ex)/(35.5+4*ex),ez2=(z-31.5-4*ex)/(27.5+4*ex),a2=Math.atan2(ez2,ex2);land=Math.hypot(ex2,ez2)<1+.05*Math.sin(4*a2+ph[1])&&x>=3&&z>=3&&x<W-3&&z<D-3;}ty[I(x,z)]=land?IST.GRASS:IST.SEA;lv[I(x,z)]=land?1:0;}
 /* 바다까지 거리 */
 const ds=new Int16Array(N).fill(999),q=[];for(let i=0;i<N;i++)if(!lv[i]){ds[i]=0;q.push(i);}
 for(let h=0;h<q.length;h++){const i=q[h],x=i%W,z=(i-x)/W;for(const [dx,dz] of [[1,0],[-1,0],[0,1],[0,-1]]){const X=x+dx,Z=z+dz;if(!inb(X,Z))continue;const j=I(X,Z);if(ds[j]>ds[i]+1){ds[j]=ds[i]+1;q.push(j);}}}
 for(let i=0;i<N;i++)if(lv[i]&&ds[i]<=2)ty[i]=IST.SAND;
 /* 언덕(북쪽) */
 for(let z=0;z<D;z++)for(let x=0;x<W;x++){const i=I(x,z);if(lv[i]&&ds[i]>=5&&z<19+2.5*Math.sin(x*.16+ph[3]))lv[i]=2;}
 /* 강: 북쪽에서 남쪽 바다로 */
 const xr=z=>Math.round(49+3*Math.sin(z*.13+ph[4]));
 for(let z=0;z<D;z++){const x0=xr(z);for(let k=0;k<2;k++){const i=I(x0+k,z);if(lv[i])ty[i]=IST.RIVER;}}
 /* 광장·건물 자리 */
 const P={cx:33,cz:37};const rect=(x0,z0,x1,z1,t)=>{for(let z=z0;z<=z1;z++)for(let x=x0;x<=x1;x++){const i=I(x,z);if(lv[i]===1&&ty[i]!==IST.RIVER&&ty[i]!==IST.SEA){ty[i]=t;occ[i]=1;}}};
 rect(28,34,38,39,IST.PLAZA);
 const line=(x0,z0,x1,z1)=>{const sx=Math.sign(x1-x0),sz=Math.sign(z1-z0);let x=x0,z=z0;for(let n=0;n<200;n++){const i=I(x,z);if(lv[i]===1&&(ty[i]===IST.GRASS||ty[i]===IST.SAND)){ty[i]=IST.PATH;}occ[i]=1;if(x===x1&&z===z1)break;if(x!==x1)x+=sx;else z+=sz;}};
 /* 다리 두 개 (아래층 강) */
 const bridges=[40,50].map(bz=>{const x0=xr(bz),x1=xr(bz+1);const xa=Math.min(x0,x1),xb=Math.max(x0,x1)+1;for(let z=bz;z<=bz+1;z++)for(let x=xa-1;x<=xb+1;x++){const i=I(x,z);if(ty[i]===IST.RIVER)ty[i]=IST.BRIDGE;occ[i]=1;}return{x:(xa+xb)/2,z:bz,xa:xa-1,xb:xb+1};});
 const B=bridges;
 /* 건물: x 가운데, z 앞줄 · 폭 칸 */
 const blds=[];const bld=(k,x,z,w,s)=>{blds.push({k,x,z,w,s:s||1.15});const x0=Math.round(x-w/2),x1=Math.round(x+w/2)-1;for(let zz=z-2;zz<=z;zz++)for(let xx=x0;xx<=x1;xx++){if(!inb(xx,zz))continue;occ[I(xx,zz)]=1;}for(let zz=z-3;zz<=z+3;zz++)for(let xx=x0-1;xx<=x1+1;xx++)if(inb(xx,zz))occ[I(xx,zz)]=1;};
 bld('office',33,33,4);bld('shop',24.5,37,5);bld('museum',40,32,4);bld('tailor',41,39,4);
 const hut={x:20,z:47};bld('house',hut.x,hut.z,3);
 /* 캠핑장 자리: 풀밭이 넉넉한 곳 하나 */let camp=null;for(const [cx,cz] of [[16,30],[22,27],[12,34],[64,56],[68,34]]){let ok=true;for(let zz=cz-3;zz<=cz+2;zz++)for(let xx=cx-2;xx<=cx+2;xx++){const i=I(xx,zz);if(!inb(xx,zz)||lv[i]!==1||ty[i]!==IST.GRASS||occ[i])ok=false;}if(ok){camp={x:cx,z:cz};bld('camp',cx,cz,3,1.15);break;}}
 const homes=[[58,36],[64,46],[57,55],[66,30],[60,24],[70,40],[52,30],[44,57],[30,52],[14,40]];
 homes.forEach(([hx,hz])=>{for(let zz=hz-3;zz<=hz+2;zz++)for(let xx=hx-3;xx<=hx+3;xx++)if(inb(xx,zz))occ[I(xx,zz)]=1;});
 /* 길 */
 line(33,40,B[0].xa,40);line(B[0].xb,40,58,40);line(58,40,58,37);
 line(33,40,33,50);line(33,48,20,48);line(33,50,B[1].xa,50);line(B[1].xb,50,64,50);line(64,50,64,47);
 /* 하늘 길: 남쪽 바닷가에서 바다로 뻗은 부두 (2칸 × 6칸) */
 let pier=null;for(const px of [34,30,38,26]){let zm=-1;for(let z=D-1;z>=0;z--)if(lv[I(px,z)]&&lv[I(px+1,z)]){zm=z;break;}if(zm<0||ty[I(px,zm)]!==IST.SAND)continue;
  let ok=true;for(let k=1;k<=6;k++)if(!inb(px,zm+k)||lv[I(px,zm+k)]||lv[I(px+1,zm+k)])ok=false;if(!ok)continue;
  for(let k=1;k<=6;k++)for(const xx of [px,px+1]){const i=I(xx,zm+k);ty[i]=IST.PIER;lv[i]=1;occ[i]=1;}for(let k=-2;k<=0;k++)for(const xx of [px-1,px,px+1,px+2])if(inb(xx,zm+k))occ[I(xx,zm+k)]=1;pier={x:px+.5,z0:zm+1,z1:zm+6};break;}
 /* 비탈 2곳 (언덕 오르기) */
 const ramps=[];for(const cx of [18,30,62,66]){if(ramps.length>=2)break;if(Math.abs(cx-xr(20))<5)continue;for(let z=5;z<D-2;z++){const a=I(cx,z),b=I(cx+1,z);if(lv[a]===2&&lv[b]===2&&lv[I(cx,z+1)]===1&&lv[I(cx+1,z+1)]===1&&ty[I(cx,z+1)]===IST.GRASS&&ty[I(cx+1,z+1)]===IST.GRASS){[I(cx,z+1),I(cx+1,z+1)].forEach(i=>{ty[i]=IST.RAMP;occ[i]=1;});for(let zz=z+2;zz<=z+3;zz++)for(let xx=cx-1;xx<=cx+2;xx++)occ[I(xx,zz)]=1;ramps.push({x:cx+.5,z:z+1});break;}}}
 /* 나무 · 바위 · 꽃 · 잡초 */
 const objs=[],near=(x,z,d)=>{for(let zz=z-d;zz<=z+d;zz++)for(let xx=x-d;xx<=x+d;xx++)if(inb(xx,zz)&&occ[I(xx,zz)])return true;return false;};
 const free=(x,z,d)=>inb(x,z)&&ty[I(x,z)]===IST.GRASS&&!near(x,z,d);
 const trees=[];const tree=(k,x,z,fruit)=>{const i=I(x,z);blk[i]=1;occ[i]=1;const o={t:'tree',k,x,z,fruit,id:'t'+trees.length};trees.push(o);objs.push(o);};
 const FRUITS=['persimmon','pear','apple','cherry','plum'],fruit=FRUITS[Math.floor(r()*5)];
 for(let n=0,c=0;n<4000&&c<8;n++){const x=Math.round(hut.x-9+r()*16),z=Math.round(hut.z-10+r()*14);if(free(x,z,1)&&lv[I(x,z)]===1&&Math.abs(x-hut.x)+Math.abs(z-hut.z)>5&&!(Math.abs(x-hut.x)<=3&&z>hut.z&&z<=hut.z+4)){tree(fruit,x,z,1);c++;}}
 for(let n=0,c=0;n<300&&c<1;n++){const x=Math.round(27+r()*4),z=Math.round(29+r()*3);if(free(x,z,1)){tree('peach',x,z,2);c++;}}
 for(let n=0,c=0;n<6000&&c<130;n++){const x=Math.floor(r()*IS_W),z=Math.floor(r()*IS_D);if(!free(x,z,1))continue;const i=I(x,z);let k;
  if(lv[i]===2)k=['pine','pine','zelkova','zelkova','bamboo'][Math.floor(r()*5)];else if(Math.abs(x-xr(z))<=4)k=r()<.7?'willow':'zelkova';else if(ds[i]<=4)k='pine';else k=['zelkova','zelkova','pine','pine','bamboo','willow'][Math.floor(r()*6)];
  tree(k,x,z,0);c++;}
 
 const FL=['azalea','chrys','mugung','cosmos','cockscomb','balsam'];
 for(let n=0,c=0;n<3000&&c<46;n++){const x=Math.floor(r()*IS_W),z=Math.floor(r()*IS_D);if(free(x,z,0)){occ[I(x,z)]=1;objs.push({t:'flower',k:FL[Math.floor(r()*6)],c:Math.floor(r()*3),x:x+(r()-.5)*.3,z:z+(r()-.5)*.3});c++;}}
 if(ex){const r2=isRng(seed+ex*977);for(let n=0,c=0;n<4000&&c<30*ex;n++){const x=Math.floor(r2()*W),z=Math.floor(r2()*D);if((x>=IS_W-3||z>=IS_D-3)&&free(x,z,1)){tree(['zelkova','pine','pine','bamboo'][Math.floor(r2()*4)],x,z,0);c++;}}
  for(let n=0,c=0;n<3000&&c<12*ex;n++){const x=Math.floor(r2()*W),z=Math.floor(r2()*D);if((x>=IS_W-3||z>=IS_D-3)&&free(x,z,0)){occ[I(x,z)]=1;objs.push({t:'flower',k:FL[Math.floor(r2()*6)],c:Math.floor(r2()*3),x,z});c++;}}}
 const picks=[];
 for(let n=0,c=0;n<5000&&c<90;n++){const x=Math.floor(r()*IS_W),z=Math.floor(r()*IS_D);if(free(x,z,0)){occ[I(x,z)]=1;picks.push({id:'w'+c,k:'weed',f:Math.floor(r()*3),x:x+(r()-.5)*.3,z:z+(r()-.5)*.3});c++;}}
 /* 날마다 바뀌는 것: 나뭇가지 6 · 조개 8 */
 const rd=isRng(seed^isHash(day||''));
 /* 땅에 생기는 나뭇가지는 당분간 없어요 */
 /* 바위: 매일 새 자리 후보 (건물·광장 둘레는 피해요) */const rockC=[];for(let n=0;n<3000&&rockC.length<10;n++){const x=Math.floor(rd()*W),z=Math.floor(rd()*D);if(free(x,z,2)&&lv[I(x,z)]===1&&!rockC.some(q=>Math.abs(q.x-x)+Math.abs(q.z-z)<6))rockC.push({x,z,k:rockC.length%3});}
 const SH=['clam','conch','scallop'];let glow=null;for(let n=0;n<500&&!glow;n++){const x=Math.floor(rd()*W),z=Math.floor(rd()*D);if(free(x,z,1)&&!picks.some(p=>Math.abs(p.x-x)<2&&Math.abs(p.z-z)<2))glow={x,z};}
 for(let n=0,c=0;n<2000&&c<8;n++){const x=Math.floor(rd()*W),z=Math.floor(rd()*D),i=I(x,z);if(inb(x,z)&&ty[i]===IST.SAND&&ds[i]<=2&&!picks.some(p=>Math.abs(p.x-x)<2&&Math.abs(p.z-z)<2)){const f=Math.floor(rd()*3);picks.push({id:'s'+c,k:SH[f],f,x,z});c++;}}
 return{camp,rockC,W,D,ex,pier,ty,lv,blk,occ,ds,xr,glow,blds,bridges,ramps,objs,picks,trees,homes,hut,plaza:P,fruit};}
/* 걸을 수 있는 높이 (비탈은 북쪽 끝 2 → 남쪽 끝 1) */
function isGroundY(G,x,z){const X=Math.round(x),Z=Math.round(z);if(X<0||Z<0||X>=G.W||Z>=G.D)return -9;const i=Z*G.W+X,t=G.ty[i];
 if(t===IST.RAMP)return 1.5-(z-Z);return G.lv[i];}
function isWalk(G,x,z,y0){const X=Math.round(x),Z=Math.round(z);if(X<0||Z<0||X>=G.W||Z>=G.D)return false;const i=Z*G.W+X,t=G.ty[i];
 if(!G.lv[i]||t===IST.RIVER||G.blk[i])return false;return Math.abs(isGroundY(G,x,z)-y0)<=.6;}
