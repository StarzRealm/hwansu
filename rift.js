/* ===== 차원의 틈 · 계산부 (화면과 분리 — 난이도 시뮬레이터도 그대로 씀) =====
   본 게임(app.js)이 import('./rift.js') 로 불러와요 · A = 본 게임에서 빌려 쓰는 함수 묶음
   판(R)은 화면이 열려 있는 동안만 살아 있어요 (이어하기 없음) · 10라운드마다 acc.rf.run 에 정산용 기록만 저장 */
const TB=[[["선계 초입",0,2,"S",0,"rf/rf_bg_start.webp","*",[485,435,73,2,402,395,362,429,447,200,310,186,207,505,565,136,349,25,41,559,1109,556,21,24,1301,1344,1407,1428,1365,1315,1302,1386]],["운무 계곡",1,1,"m",0,"m/t01.webp","wood|water",[411,1155,193,423,547,80,477,1191,194,81,201,58,424,1002,26,1160,326,1192,204,95,116,1157,581,482,1344,1323,1361,1451,1353,1373,1324,1450]],["아랫마을 장터",1,2,"m",0,"m/e30.webp","earth|fire",[562,1163,284,84,388,441,214,417,10,110,92,1180,98,107,61,394,476,29,74,215,442,99,1168,1186,1365,1302,1374,1366,1303,1406,1452,1382]],["청류 연못",1,3,"m",0,"m/t02.webp","water|wood",[411,1191,429,193,565,25,41,477,101,77,197,1156,42,3,548,379,366,13,412,195,102,27,414,40,1323,1344,1332,1324,1450,1375,1340,1451]],["송운 숲",2,0,"m",0,"m/t03.webp","wood|earth",[311,418,1164,430,472,45,563,85,108,82,96,86,202,1077,1165,330,323,219,205,203,87,83,321,392,1344,1365,1353,1345,1361,1426,1374,1366]],["대숲 오솔길",2,1,"m",0,"m/e60.webp","wood|yin",[168,1188,403,171,551,454,1156,95,172,169,1189,101,103,1132,1190,335,320,430,548,1158,173,312,432,179,1407,1408,1424,1416,1454,1349,1361,1451]],["랜덤 지역 A",2,2,"r",0,"","",[]],["황토 평원",2,3,"m",0,"m/t05.webp","earth|metal",[389,104,466,218,89,1172,113,211,208,46,93,337,111,1099,554,18,1170,114,460,216,90,94,420,352,1386,1395,1403,1453,1387,1342,1382,1374]],["연화 나루터",2,4,"m",0,"m/e120.webp","water|yang",[566,363,560,149,152,436,396,1196,1197,43,4,153,78,14,1198,142,56,59,478,117,150,196,37,440,1428,1429,1455,1445,1332,1322,1437,1324]],["나무의 땅",3,0,"e",0,"rf/rf_bg_wood.webp","wood",[1157,82,424,205,102,202,96,311,549,97,206,199,210,1078,189,315,332,83,203,431,1003,580,327,428,1345,1353,1361,1457,1451,1360,1384,1362]],["구름 고갯길",3,1,"m",0,"m/e240.webp","metal|yang",[209,1173,212,105,62,150,554,113,5,1174,115,561,63,1122,154,573,595,213,106,91,397,28,69,160,1387,1428,1403,1395,1453,1397,1455,1429]],["랜덤 지역 H",3,2,"r",0,"","",[]],["흙의 땅",3,3,"e",0,"rf/rf_bg_earth.webp","earth",[75,216,93,389,111,92,219,108,1166,109,564,217,100,1100,76,139,422,47,220,112,137,1167,391,458,1452,1366,1382,1374,1427,1462,1417,1433]],["물의 땅",3,4,"e",0,"rf/rf_bg_water.webp","water",[1193,198,478,117,27,43,412,566,79,60,118,1194,44,15,567,370,381,552,199,140,1111,35,367,416,1323,1332,1450,1340,1324,1341,1394,1370]],["천상 약초원",4,0,"m",1,"m/e10.webp","wood|yang",[151,1182,558,1158,549,1197,97,103,155,125,334,400,1159,1007,425,333,585,161,437,568,1145,68,318,165,1455,1445,1429,1437,1465,1441,1345,1399]],["랜덤 지역 B",4,1,"r",0,"","",[]],["신규 알 지역",4,2,"n",1,"rf/rf_bg_nest.webp","*",[1365,1386,1302,1319,1340,1382,1445,1437,1456,1458,1449,1452,1381,1339,1444,1355,1306,1345,1311,1388,1328,1331,1418,1327]],["홍염 고개",4,3,"m",0,"m/t04.webp","fire|earth",[31,1181,30,188,192,7,120,191,390,449,19,16,64,1092,473,575,303,32,443,574,1030,582,301,300,1311,1449,1319,1303,1336,1312,1430,1415]],["백금 협곡",4,4,"m",0,"m/t06.webp","metal|earth",[63,91,76,555,210,47,62,213,393,338,360,67,131,1039,576,341,72,467,134,461,1101,1175,350,1178,1403,1395,1453,1387,1307,1321,1402,1438]],["랜덤 지역 C",5,0,"r",0,"","",[]],["별무리 하늘길",5,1,"m",0,"m/e720.webp","yin|yang",[174,455,154,404,170,155,407,180,570,578,1183,397,162,181,156,183,587,175,437,182,1147,176,456,185,1408,1454,1416,1424,1310,1343,1405,1420]],["선계 상단 행렬",5,2,"m",0,"m/e480.webp","earth|metal",[143,32,1174,217,137,28,473,16,572,419,576,131,17,1034,132,356,589,135,33,474,1123,138,421,358,1366,1452,1364,1404,1391,1376,1388,1417]],["불의 땅",5,3,"e",0,"rf/rf_bg_fire.webp","fire",[128,308,48,31,189,1182,192,558,286,449,582,1183,129,49,65,298,452,20,443,583,444,307,1184,294,1449,1303,1446,1311,1459,1354,1319,1318]],["쇠의 땅",5,4,"e",0,"rf/rf_bg_metal.webp","metal",[106,67,338,461,467,360,143,134,1175,144,572,361,132,1125,135,462,355,359,344,1176,468,145,347,340,1403,1387,1448,1395,1438,1364,1333,1357]],["은하 운해",6,0,"m",1,"m/t11.webp","yin|water",[479,123,1199,36,413,52,1200,51,141,578,181,364,571,1135,385,579,178,53,408,177,1017,586,54,372,1436,1363,1447,1425,1412,1349,1405,1420]],["양의 땅",6,1,"e",0,"rf/rf_bg_yang.webp","yang",[162,400,161,156,568,574,401,1159,438,163,157,34,289,1148,569,70,166,66,367,164,1146,158,398,159,1441,1399,1465,1381,1446,1431,1444,1447]],["오행 제단",6,2,"m",0,"m/t08.webp","*",[525,519,534,516,510,515,126,509,528,1167,49,144,376,1104,124,511,291,544,353,127,538,426,373,369,1458,1457,1468,1467,1325,1379,1304,1343]],["랜덤 지역 D",6,3,"r",0,"","",[]],["현수 심연",6,4,"m",0,"m/t07.webp","water|yin",[122,364,175,51,36,570,1200,1199,123,141,382,52,387,1013,480,377,597,292,324,365,1137,380,38,55,1416,1424,1363,1370,1375,1425,1322,1352]],["랜덤 지역 E",7,0,"r",0,"","",[]],["천계 문턱",7,1,"m",0,"m/t09.webp","yang|metal",[304,401,468,34,157,573,356,438,348,342,351,357,594,1149,345,463,399,1177,339,439,1045,71,588,470,1463,1307,1346,1402,1358,1347,1389,1334]],["랜덤 지역 I",7,2,"r",0,"","",[]],["음의 땅",7,3,"e",0,"rf/rf_bg_yin.webp","yin",[182,176,579,571,408,456,370,1168,405,290,325,316,457,1071,596,184,406,354,1169,592,1072,1201,445,317,1331,1310,1464,1415,1411,1350,1427,1410]],["태초의 천궁",7,4,"m",1,"m/t12.webp","yin|yang",[163,315,344,292,289,318,1160,575,374,287,293,368,313,1140,469,427,434,475,415,451,1185,584,590,593,1433,1331,1343,1420,1413,1421,1432,1400]],["천의 문",8,0,"e",0,"rf/rf_bg_gate_heaven.webp","cheon",[512,537,22,1161,328,322,398,383,371,598,433,331,513,1024,514,536,599,517,522,39,1028,591,375,532,1330,1326,1335,1393,1380,1351,1414,1440]],["선계 정상",8,1,"m",0,"m/t10.webp","yang|fire",[299,302,305,296,319,1185,164,293,23,159,70,598,306,1150,297,288,464,71,165,314,1060,346,160,291,1368,1392,1305,1316,1442,1434,1439,1313]],["신규 알 왕좌",8,2,"n",1,"rf/rf_bg_throne.webp","*",[1378,1304,1325,1409,1396,1357,1346,1367,1352,1423,1383,1320,1463,1464,1461,1308,1348,1466,1460,1385,1448,1435,1419,1369]],["지의 문",8,3,"e",0,"rf/rf_bg_gate_earth.webp","ji",[521,526,427,368,421,405,596,374,594,475,463,391,522,1059,523,541,520,539,540,524,1064,518,384,24,1371,1329,1390,1314,1377,1398,1443,1356]],["인의 문",8,4,"e",0,"rf/rf_bg_gate_human.webp","in",[530,529,305,457,377,290,158,287,22,351,592,38,532,531,543,542,535,533,544,184,1023,326,349,343,1338,1337,1309,1317,1359,1401,1372,1422]],["랜덤 지역 F",1,4,"r",0,"","",[]],["랜덤 지역 G",1,0,"r",0,"","",[]]],[[0,1,0],[0,2,0],[0,3,0],[1,4,0],[1,5,50],[2,6,0],[2,7,0],[3,8,0],[3,7,50],[4,9,0],[5,10,0],[5,4,50],[6,11,0],[6,5,50],[7,12,0],[7,6,0],[8,13,0],[8,7,50],[9,14,33],[9,10,0],[10,15,0],[11,16,50],[11,10,0],[12,17,0],[12,18,50],[13,18,0],[13,12,50],[14,19,0],[14,20,0],[15,20,0],[15,14,33],[16,21,0],[16,15,50],[17,22,0],[17,16,33],[18,23,0],[18,17,50],[19,24,33],[19,20,0],[20,25,0],[20,24,33],[21,26,0],[21,20,50],[22,21,0],[22,27,0],[23,28,0],[23,22,50],[24,29,0],[24,30,50],[25,30,0],[26,25,50],[26,31,0],[27,32,0],[27,26,50],[28,32,0],[28,33,33],[29,34,33],[29,30,0],[30,35,0],[30,31,0],[31,36,33],[31,32,0],[32,33,33],[32,37,0],[32,38,50],[33,37,33],[33,38,33],[33,28,0],[35,34,0],[35,36,33],[1,40,0],[40,4,0],[3,39,0],[39,8,0]],{"s1":[603,620,605,614,613,612,619,608,616,610,611,606,607,615,618,604,609,617],"s2":[625,629,628,631,632,623,630,626,627,624],"s03":[636,638,639,637,641,640,635,642],"s04":[658,647,646,652,650,654,651,657,649,659,653,656,655,648,660,645,661],"s05":[696,691,686,672,698,683,693,681,676,697,666,677,673,667,687,668,688,692,682,678,671],"s06":[762,760,761,757,755,765,764,771,753,759,758,774,754,772,773,769,756,766,767,768,770,763],"s07":[787,791,780,785,783,777,778,779,786,784,781,782,789,790,788],"s08":[809,798,797,802,807,799,801,795,803,805,808,796,800,794,804,806],"s09":[832,821,817,812,834,825,816,822,835,831,829,838,814,837,840,824,826,830,823,828,819,815,841,839]},{"s1":["0-","0-","0-","0-","0-","0-","1-","1-","1-","2-","2-","3-","4-","0b","1b","2b","3b","4b"],"s2":["0-","0-","1-","1-","2-","3-","4-","0b","2b","4b"],"s03":["0-","1-","2-","3-","4-","0b","2b","4b"],"s04":["0-","0-","0-","0-","0-","1-","1-","1-","2-","2-","3-","4-","0b","1b","2b","3b","4b"],"s05":["0-","0-","0-","0-","0-","0-","1-","1-","1-","1-","2-","2-","3-","4-","0b","0b","1b","1b","2b","3b","4b"],"s06":["0-","0-","0-","0-","0-","0-","1-","1-","1-","1-","2-","2-","2-","3-","4-","0b","0b","1b","1b","2b","3b","4b"],"s07":["0-","0-","0-","0-","1-","1-","2-","2-","3-","4-","0b","1b","2b","3b","4b"],"s08":["0-","0-","0-","0-","1-","1-","1-","2-","2-","3-","4-","0b","1b","2b","3b","4b"],"s09":["0-","0-","0-","0-","0-","0-","0-","0-","1-","1-","1-","1-","2-","2-","2-","3-","4-","0b","0b","1b","1b","2b","3b","4b"]},["0-","0-","0-","0-","0d","0d","0n","0n","1-","1-","1w","1w","2-","2-","2s","3-","4-","0b","0b","1b","1b","2b","3b","4b","0-","0-","1-","1-","2-","3-","0b","1b"]];
const [RM,RE,RG,RGR,RNR]=TB; // 지역 [이름,열,행,종류,희귀,배경,속성,환수24] · 길 [부터,까지,열릴 확률(0=항상)] · 게스트 계열별 환수
/* 자리 = 등급(0 일반·1 드묾·2 희귀·3 초희귀·4 전설) + 조건(- 항상 · d 낮 · n 밤 · w 특수 날씨 · s 차원 폭풍 · b 보스) */
const TRN=['일반','드묾','희귀','초희귀','전설'],CDN={'-':'','d':'낮','n':'밤','w':'날씨','s':'차원 폭풍','b':'보스'};
/* 만날 확률(포켓로그와 같은 뼈대): 보통 라운드 · 정예 · 10라운드 보스 · 지역 보스 · 마지막 보스 */
const ENC={n:[69.5,24.2,5.1,1,.2],elite:[69.5,24.2,5.1,1,.2],cap:[69.5,24.2,5.1,1,.2],ev:[35,40,19,5,1],b10:[60,24,11,4,1],map:[32,31,22,11,4],end:[0,0,55,32,13]};
const TPW=[1,1.03,1.08,1.16,1.28],TKI=[1,1.5,2,4,8],TKB=[1,1.4,1.8,2.4,3];/* TKB: 보스 등급 배율 (줄이려면 [1,1.4,1.8,2.4,3]) */
const WX={clear:['맑음',46],rain:['비',14],snow:['눈',11],fog:['안개',11],wind:['바람',11],storm:['차원 폭풍',7]};
const WXK=['rain','snow','fog','wind'];
/* 날씨 효과: 속성별 주는 피해 배율 */
const WXE={clear:{},rain:{water:1.2,fire:.85},snow:{metal:1.2,wood:.85},fog:{yin:1.2,yang:.85},wind:{wood:1.2,earth:.85},storm:{cheon:1.15,ji:1.15,in:1.15}};
const EGG_OK=['base','yy','dk','zd','tal','hw'];
const KIN={fire:'불',water:'물',wood:'나무',earth:'땅',metal:'쇠',yy:'음양'};
/* ===== 수치 (운영자 cfg.rf 로 일부 덮어쓰기) ===== */
const DEF={open:0,hp:100,atk:100,coin:30,coinClr:140,ki:15,kiClr:120,coinMax:500,kiMax:300,shMax:60,nDay:1,dDay:5,capSt:6,capBoss:9};
const K={ // 난이도
 /* fp 일반(계열 보정 없음) · fpD·fam 환몽경계 전용 (1.2.011) */fpD:[32,108,192,530,1580,2320,3150,4150,5600,7600,9400,11900,14300,17000,20000,23500,27200,31200],fp:[32,108,175,350,690,1020,1420,1880,2520,3350,4250,5400,6600,7900,9400,11100,12900,14800],elite:.72,cap:.60,b10:1.32,bMap:1.62,bEnd:1.95,
 /* 계열 보정(틈 안에서만): 출발 유체 → [2 · 4 · 6 · 9단계부터 능력 배율, 자라는 속도(경험치 ↑ · 진화 기운 ↓)] */
 fam:{1:[1.18,.92,2.7,2.8,2.6],147:[.96,.75,2.5,2.8,3],283:[1.19,1.45,1.1,1.6,.6],410:[.92,1.35,1.06,.87,.7],546:[.86,1.31,1.02,1.26,.6],1154:[.9,1.12,.87,1.06,.95],1301:[.95,1.1,1.1,1.1,1]},scM:.72,ref:[0,0,215,420,685,1050,1800,2550,3600,5050,6900,8700,11600],
 lvN:20,roll:750,tg:.12,tgM:.8,lvS:[1,1,1,1,1,1,.9,.75,.58,.4,.28,.22,1],kiS:[1,1,1,1,1,1,1.3,1.7,2.2,3,4,5,5],capA:2,mut:1.12,misKi:1.6,pxp:.1,misSt:[3,6,6,9,9,12],bench:.2,bki:4,adv:1.25,weak:.82,turnMax:70};
const POW=[0,160,250,430,600,800,1340,1800,2300,3500,4900,6200,8600];
const powAt=s=>{s=Math.max(1,Math.min(12,s));const i=Math.floor(s),f=s-i;return i>=12?POW[12]*(1+(s-12)*.12):POW[i]*Math.pow(POW[i+1]/POW[i],f);};
const DROP=[0,0,1,1,2,2,3,3,4,4,5,5,6]; // 단계별 떨어지는 기운
const STONE=[0,.015,.028,.04,.05,.06,.06,.06,.06];
function mkRng(s){s=s>>>0;return function(){s=s+0x6D2B79F5>>>0;let t=s;t=Math.imul(t^t>>>15,t|1);t^=t+Math.imul(t^t>>>7,t|61);return((t^t>>>14)>>>0)/4294967296;};}
/* 포켓로그 식 라운드 돈: 라운드가 오를수록 값과 버는 돈이 같이 올라요 */
const waveMoney=w=>{const i=Math.ceil(w/10)-1;return Math.max(10,Math.floor(Math.pow((i+1+(.75+(((w-1)%10)+1)/10))*100,1+.005*i)/10)*10);};
const rollCost=(w,n)=>K.roll*Math.ceil(w/10)*Math.pow(2,n);
/* ===== 아이템 ===== t: 등급 0 일반 · 1 고급 · 2 희귀 · 3 전설 · 4 신화 */
const IT={
 po1:{n:'하급 회복약',d:'한 마리 체력 20% 회복',i:'po1',t:0,w:30,to:'heal',v:.2,from:1,till:60},
 po2:{n:'중급 회복약',d:'한 마리 체력 45% 회복',i:'po2',t:1,w:22,to:'heal',v:.45,from:15},
 po3:{n:'고급 회복약',d:'한 마리 체력 75% 회복',i:'po3',t:2,w:16,to:'heal',v:.75,from:60},
 po4:{n:'최고급 회복약',d:'한 마리 체력 모두 회복',i:'po4',t:2,w:10,to:'heal',v:1,from:100},
 herb:{n:'부활초',d:'쓰러진 환수를 체력 50%로 되살려요',i:'herb',t:1,w:16,to:'rev',v:.5,from:1,need:'dead'},
 herb2:{n:'상급 부활초',d:'쓰러진 환수를 체력 가득 되살려요',i:'herb2',t:2,w:12,to:'rev',v:1,from:50,need:'dead'},
 tree:{n:'소생의 나무',d:'쓰러진 환수를 모두 체력 가득 되살려요',i:'tree',t:3,w:20,to:'all',from:30,need:'dead'},
 m1:{n:'틈돈 주머니',d:'차원화폐를 받아요',i:'pouch1',t:0,w:16,to:'money',v:.6,from:1},
 m2:{n:'틈돈 보따리',d:'차원화폐를 듬뿍 받아요',i:'pouch2',t:1,w:12,to:'money',v:1.5,from:1},
 xp1:{n:'작은 경험 구슬',d:'한 마리 경험치 게이지 +10%',i:'exp',t:0,w:16,to:'lv',v:.1,from:1},
 xp2:{n:'중간 경험 구슬',d:'한 마리 경험치 게이지 +30%',i:'exp',t:1,w:12,to:'lv',v:.3,from:1},
 xp4:{n:'큰 경험 구슬',d:'한 마리 경험치 게이지 +50%',i:'exp',t:2,w:12,to:'lv',v:.5,from:1},
 xp5:{n:'깨달음 구슬',d:'한 마리 레벨 +1',i:'exp',t:2,w:8,to:'lv',v:1,from:1},
 xp3:{n:'빛나는 경험 구슬',d:'모두 경험치 게이지 +50%',i:'exp',t:3,w:14,to:'lvall',v:.5,from:1},
 ki1:{n:'기운 조각',d:'이 지역 속성 기운을 얻어요',i:'ki',t:0,w:18,to:'ki',v:2,from:1},
 ki2:{n:'기운 덩이',d:'원하는 기운을 골라 얻어요',i:'ki',t:1,w:14,to:'kis',v:4,from:1},
 /* 속성 문장: 그 속성 환수가 주는 피해만 올라요 (둘째 속성은 절반) */
 el_fire:{n:'불의 문장',d:'이 판 동안 불 속성이 주는 피해 +3%',i:'el',el:'fire',t:0,w:8,to:'perm',v:'el_fire',from:1,max:10},
 el_water:{n:'물의 문장',d:'이 판 동안 물 속성이 주는 피해 +3%',i:'el',el:'water',t:0,w:8,to:'perm',v:'el_water',from:1,max:10},
 el_wood:{n:'나무의 문장',d:'이 판 동안 나무 속성이 주는 피해 +3%',i:'el',el:'wood',t:0,w:8,to:'perm',v:'el_wood',from:1,max:10},
 el_earth:{n:'땅의 문장',d:'이 판 동안 땅 속성이 주는 피해 +3%',i:'el',el:'earth',t:0,w:8,to:'perm',v:'el_earth',from:1,max:10},
 el_metal:{n:'쇠의 문장',d:'이 판 동안 쇠 속성이 주는 피해 +3%',i:'el',el:'metal',t:0,w:8,to:'perm',v:'el_metal',from:1,max:10},
 el_yin:{n:'음의 문장',d:'이 판 동안 음 속성이 주는 피해 +3%',i:'el',el:'yin',t:0,w:8,to:'perm',v:'el_yin',from:1,max:10},
 el_yang:{n:'양의 문장',d:'이 판 동안 양 속성이 주는 피해 +3%',i:'el',el:'yang',t:0,w:8,to:'perm',v:'el_yang',from:1,max:10},
 bA:{n:'투지의 향',d:'3라운드 동안 주는 피해 +12%',i:'fan',t:0,w:9,to:'buf',v:'atk',from:1},
 bD:{n:'수호의 향',d:'3라운드 동안 받는 피해 -10%',i:'fan',t:0,w:9,to:'buf',v:'def',from:1},
 pA:{n:'맹수의 발톱',d:'이 판 동안 주는 피해 +3%',i:'claw',t:1,w:9,to:'perm',v:'atk',from:1,max:8},
 pD:{n:'거북 등껍질',d:'이 판 동안 받는 피해 -3%',i:'shell',t:1,w:9,to:'perm',v:'def',from:1,max:8},
 pH:{n:'생명의 열매',d:'이 판 동안 모두 최대 체력 +4%',i:'fruit',t:2,w:14,to:'perm',v:'hp',from:1,max:8},
 pM:{n:'샘물 이끼',d:'라운드를 이길 때마다 모두 체력 2% 회복',i:'moss',t:3,w:16,to:'perm',v:'moss',from:1,max:3},
 pX:{n:'깨달음의 부적',d:'이 판 동안 경험치 +10%',i:'exp',t:3,w:14,to:'perm',v:'xp',from:1,max:3},
 pG:{n:'재물의 부적',d:'이 판 동안 차원화폐 +15%',i:'coin',t:2,w:7,to:'perm',v:'gold',from:1,max:3},
 th:{n:'마지막 실',d:'쓰러질 피해를 한 번 체력 1로 버텨요',i:'thread',t:3,w:26,to:'perm',v:'thread',from:1,max:2},
 pF:{n:'넉넉한 손',d:'이 판 동안 보상 카드가 한 장 더 나와요',i:'fan',t:4,w:8,to:'perm',v:'card',from:1,max:1},
 pA2:{n:'신수의 발톱',d:'이 판 동안 주는 피해 +8%',i:'claw',t:4,w:8,to:'perm',v:'atk2',from:40,max:3},
 sp:{n:'태초의 샘',d:'모두 되살리고 체력을 가득 채워요',i:'po4',t:4,w:10,to:'full',from:1},
 st:{n:'응축된 기운',d:'원하는 기운 하나가 가득 차요',i:'stone',t:4,w:0,to:'stone',from:1}};
const TW=[82.5,15.2,2,.27,.03],UPG=1/128;
/* 상점: [아이템, 값 배율, 나오는 라운드부터, 까지] */
const SHOP=[['po1',.25,1,60],['herb',2,1,99],['po2',.65,21,140],['po3',1.3,61,999],['herb2',3.5,100,999],['po4',2.4,111,999],['bA',1.5,11,999],['tree',10,171,999]];
/* 보스 알: [알, 무게, 정산 때 받을 확률] */
const EGGS=[['egg_n',34,.70],['egg_yy',20,.50],['egg_dk',14,.10],['egg_zd',10,.05],['egg_tal',7,.03],['egg_hwatu',7,.20],['egg_g3',1.2,.20],['egg_g1',1,.20],['egg_g2',1,.20],['egg_g4',1,.20],['egg_g6',1,.20],['egg_g7',1,.20],['egg_g8',1,.20],['egg_g9',1,.20],['egg_g5',.4,.20]];
/* 1지역 확정 알(동료 전용) 비중 % */
const EGG1=[['egg_n',50],['egg_yy',30],['egg_dk',9],['egg_zd',5],['egg_tal',3],['egg_hwatu',3]];
const EGP=[.05,.14]; // 10라운드 보스 · 지역 보스에게서 알이 나올 확률
const EGN0={egg_n:0,egg_yy:146,egg_dk:282,egg_zd:409,egg_tal:545,egg_hwatu:1153,egg_ch:1300},EGS={egg_g1:'s1',egg_g2:'s2',egg_g3:'s03',egg_g4:'s04',egg_g5:'s05',egg_g6:'s06',egg_g7:'s07',egg_g8:'s08',egg_g9:'s09'};
/* 처치 도감: 등급별로 채워야 하는 처치 수 3칸 (보통 자리 · 보스 자리) */
const DXT=[[30,150,500],[25,120,400],[10,50,180],[5,25,100],[1,5,20]],DXB=[[10,40,120],[8,30,90],[8,30,90],[3,15,45],[1,4,12]];

/* ===== 뜻밖의 만남 ===== 보통 라운드 사이에 끼어드는 선택 이벤트 (라운드 수는 그대로) · t 등급 0 흔함 · 1 가끔 · 2 드묾 · 3 아주 드묾 · 한 판에 같은 만남은 한 번
   o: 선택지 {n 이름, d 설명, a 필요한 선택(pet·ko), w 조건 → 안 되는 까닭, f 결과 글, au 자동 진행 때 고르는 순서(클수록 먼저)} */
const EVW=[60,28,10,2];
const cash=(R,x)=>Math.max(10,Math.round(waveMoney(R.w)*x/10)*10);
const poor=(R,x)=>R.money<cash(R,x)?'차원화폐가 모자라요':'';
const EVT={
 chest:{n:'수상한 보물상자',t:0,i:'card',x:'길 한가운데에 낡은 보물상자가 놓여 있어요. 어쩐지 상자가 살짝 움직인 것 같아요.',o:[
  {n:'열어 본다',d:'좋은 보상 65% · 함정 35%',au:2,f:(R,E)=>{const r=R.rng();if(r<.35)return E.evFight(R,{m:1.12,min:1,rw:1},'상자가 입을 쩍 벌렸어요! 상자에 숨어 있던 환수가 덤벼들어요!');return E.evGift(R,r<.72?1:r<.94?2:3,'찰칵! 상자 안에서 빛이 새어 나와요.');}},
  {n:'그냥 지나간다',d:'아무 일도 일어나지 않아요',au:1,f:()=>'상자를 두고 조용히 지나갔어요.'}]},
 sleep:{n:'길을 막고 잠든 환수',t:0,i:'foe',x:'커다란 환수가 길 한가운데에서 쿨쿨 자고 있어요. 옆으로 돌아갈 틈이 보이지 않아요.',o:[
  {n:'깨워서 겨룬다',d:'강한 환수와 싸우고 희귀 이상 보상',au:1,f:(R,E)=>E.evFight(R,{m:1.22,min:2,rw:2},'눈을 번쩍 뜬 환수가 화를 내며 일어났어요!')},
  {n:'옆에서 함께 쉰다',d:'쓰러지지 않은 환수 체력 30% 회복',au:2,f:R=>{R.team.forEach(q=>{if(q.hp>0)q.hp=Math.min(1,q.hp+.3);});return '따뜻한 숨소리를 들으며 푹 쉬었어요. 일어나 보니 환수는 사라지고 없어요.';}}]},
 spring:{n:'달빛 샘터',t:0,i:'moss',x:'바위틈에서 은은하게 빛나는 샘물이 솟아나요.',o:[
  {n:'다 함께 마신다',d:'모두 체력 40% 회복',au:2,f:R=>{R.team.forEach(q=>{if(q.hp>0)q.hp=Math.min(1,q.hp+.4);});return '시원한 샘물에 기운이 돌아왔어요.';}},
  {n:'쓰러진 환수를 담근다',d:'쓰러진 환수 1마리를 체력 60%로 되살려요',a:'ko',au:3,w:R=>R.team.some(q=>q.hp<=0)?'':'쓰러진 환수가 없어요',f:(R,E,q)=>{q.hp=.6;return '샘물에 담그자 환수가 천천히 눈을 떴어요.';}},
  {n:'물을 병에 담는다',d:'물 기운과 음양 기운을 얻어요',au:1,f:R=>{const n=3+R.n;R.bag.water+=n;R.bag.yy+=n;return '물 기운 +'+n+', 음양 기운 +'+n;}}]},
 rival:{n:'정체 모를 도전자',t:0,i:'elite',x:'삿갓을 눌러쓴 도전자가 앞을 막아요. "실력을 보여 주겠나? 상대는 직접 고르게."',o:[
  {n:'가볍게 겨룬다',d:'보통 상대 · 고급 이상 보상',au:3,f:(R,E)=>E.evFight(R,{m:.95,min:0,rw:1},'"좋다. 몸풀기로 하지."')},
  {n:'제대로 겨룬다',d:'강한 상대 · 희귀 이상 보상',au:1,f:(R,E)=>E.evFight(R,{m:1.2,min:1,rw:2},'"눈빛이 좋군. 봐주지 않겠다."')},
  {n:'목숨을 걸고 겨룬다',d:'아주 강한 상대 · 전설 이상 보상',au:0,f:(R,E)=>E.evFight(R,{m:1.5,min:3,rw:3},'"후회하지 마라!"')}]},
 quack:{n:'떠돌이 약장수',t:0,i:'po3',x:'"자자, 이 약으로 말할 것 같으면! 한 번 먹으면 힘이 불끈!" 약장수가 보따리를 풀어요.',o:[
  {n:'싼 약을 산다',d:R=>'차원화폐 '+cash(R,.2)+' · 한 마리 경험치 게이지 +50%, 대신 체력이 절반으로',a:'pet',au:0,w:R=>poor(R,.2),f:(R,E,q)=>{R.money-=cash(R,.2);E.lvUp(q,.5);q.hp=q.hp>0?q.hp*.5:0;return '효과는 있는데… 배가 아픈 모양이에요.';}},
  {n:'비싼 약을 산다',d:R=>'차원화폐 '+cash(R,.6)+' · 한 마리 레벨 +1',a:'pet',au:2,w:R=>poor(R,.6),f:(R,E,q)=>{R.money-=cash(R,.6);E.lvUp(q,1);return '진짜 명약이었어요! 환수의 눈빛이 달라졌어요.';}},
  {n:'지나간다',d:'약장수의 외침을 뒤로해요',au:1,f:()=>'"에잇, 다음에 또 봅시다!"'}]},
 ssireum:{n:'도깨비 씨름판',t:0,i:'atk',x:'도깨비가 모래판에서 손짓해요. "씨름 한판 하자! 이기면 보물을 주지!"',o:[
  {n:'나가서 씨름한다',d:'체력이 많이 남은 환수일수록 잘 이겨요 (30~80%)',a:'pet',au:2,f:(R,E,q)=>{if(R.rng()<.3+.5*q.hp){R.pm.atk=(R.pm.atk||0)+1;const c=cash(R,1.5);R.money+=c;return '으랏차! 도깨비를 넘어뜨렸어요. 맹수의 발톱과 차원화폐 '+c+'을(를) 받았어요!';}q.hp=Math.max(.05,q.hp*.55);return '왼쪽 다리를 걸렸어요! 모래판에 나뒹굴어 체력이 크게 줄었어요.';}},
  {n:'막걸리를 대접한다',d:R=>'차원화폐 '+cash(R,.8)+' · 투지와 수호의 향 효과 3라운드',au:1,w:R=>poor(R,.8),f:R=>{R.money-=cash(R,.8);R.bf.atk=4;R.bf.def=4;return '기분이 좋아진 도깨비가 등을 두드려 줬어요. 힘이 솟아나요!';}},
  {n:'사양한다',d:'도깨비가 아쉬워해요',au:0,f:()=>'"쳇, 재미없기는."'}]},
 mask:{n:'탈놀이 한마당',t:0,i:'fan',x:'장단 소리와 함께 탈꾼들이 놀이판을 벌였어요.',o:[
  {n:'야바위에 돈을 건다',d:'가진 차원화폐의 절반을 걸고, 절반의 확률로 3배',au:0,w:R=>R.money<20?'걸 돈이 없어요':'',f:R=>{const b=Math.floor(R.money/20)*10;if(R.rng()<.5){R.money+=b*2;return '맞혔어요! 차원화폐 +'+b*2;}R.money-=b;return '아뿔싸, 빈 그릇이었어요. 차원화폐 -'+b;}},
  {n:'춤을 배운다',d:'투지의 향 효과 3라운드',au:2,f:R=>{R.bf.atk=4;return '어깨가 절로 들썩여요. 투지가 솟아나요!';}},
  {n:'구경만 한다',d:'모두 체력 10% 회복',au:1,f:R=>{R.team.forEach(q=>{if(q.hp>0)q.hp=Math.min(1,q.hp+.1);});return '한바탕 웃고 나니 몸이 가벼워졌어요.';}}]},
 market:{n:'반짝 난장',t:1,i:'pouch2',x:'갈라진 틈 사이로 장이 섰어요. 오늘만 특별히 싸게 판다고 해요.',o:[
  {n:'둘러본다',d:'희귀 이상 물건 3개 중 하나를 싸게 살 수 있어요',au:2,f:(R,E)=>E.evMarket(R)},
  {n:'지나간다',d:'갈 길이 바빠요',au:1,f:()=>'북적이는 장터를 뒤로하고 걸음을 옮겼어요.'}]},
 bag:{n:'잃어버린 봇짐',t:1,i:'pouch1',x:'주인 잃은 봇짐이 떨어져 있어요. 꽤 묵직해요.',o:[
  {n:'주인을 찾아 준다',d:'희귀 이상 보상',au:2,f:(R,E)=>E.evGift(R,2,'멀리서 달려온 상인이 고마워하며 보답을 내밀어요.')},
  {n:'챙겨서 달아난다',d:R=>'차원화폐 '+cash(R,4)+' · 5라운드 동안 받는 피해 +20%',au:0,f:R=>{const c=cash(R,4);R.money+=c;R.bf.curse=6;return '차원화폐 +'+c+' … 뒤통수가 따끔거려요.';}}]},
 vortex:{n:'일렁이는 소용돌이',t:1,i:'storm',ic:1,x:'공중에 작은 틈이 열려 있어요. 안쪽에서 낯선 울음소리가 들려요.',o:[
  {n:'손을 넣어 틈을 벌린다',d:'10라운드 동안 드문 환수가 훨씬 자주 나와요',au:2,f:R=>{R.bf.luck=11;return '틈이 넓어지며 낯선 기척이 몰려와요!';}},
  {n:'흘러나온 기운을 모은다',d:'모든 기운을 조금씩 얻어요',au:1,f:R=>{const n=2+Math.floor(R.n/2);KSX.forEach(g=>{R.bag[g]+=n;});return '모든 기운 +'+n;}},
  {n:'틈을 닫는다',d:'수호의 향 효과 3라운드',au:0,f:R=>{R.bf.def=4;return '고요해진 틈이 보답하듯 우리를 감싸요.';}}]},
 axe:{n:'산신령의 연못',t:2,i:'coin',x:'연못에서 산신령이 솟아올라요. "이 금도끼가 네 것이냐, 은도끼가 네 것이냐?"',o:[
  {n:'"쇠도끼가 제 것입니다"',d:'정직한 대답',au:2,f:(R,E)=>E.evGift(R,3,'"정직하구나! 상을 내리마."')},
  {n:'"금도끼가 제 것입니다"',d:'신화 보상 25% · 들키면 차원화폐를 모두 잃어요',au:0,f:(R,E)=>{if(R.rng()<.25)return E.evGift(R,4,'"그, 그러하냐?" 산신령이 고개를 갸웃하며 보물을 건네요.');R.money=0;return '"거짓말쟁이로구나!" 차원화폐가 모두 연못에 빠졌어요.';}}]},
 dream:{n:'이상한 꿈',t:2,i:'night',ic:1,x:'안개가 짙어지더니 꿈속에서 누군가 속삭여요. "다른 모습이 되어 보고 싶지 않니?"',o:[
  {n:'꿈을 따라간다',d:'한 마리가 같은 단계의 다른 갈래로 모습이 바뀌고 레벨이 가득 차요',a:'alt',au:0,w:(R,E)=>R.team.some(q=>E.alts(q).length)?'':'모습을 바꿀 수 있는 환수가 없어요',f:(R,E,q)=>{const L=E.alts(q);q.no=L[Math.floor(R.rng()*L.length)];q.h[q.h.length-1]=[q.no,q.st];q.lv=A_.maxLv(q.st);q.x=0;return '눈을 떠 보니 모습이 달라져 있어요!';}},
  {n:'꿈에서 깬다',d:'모두 체력 20% 회복',au:1,f:R=>{R.team.forEach(q=>{if(q.hp>0)q.hp=Math.min(1,q.hp+.2);});return '개운하게 잠에서 깼어요.';}}]},
 pact:{n:'어둠의 거래',t:2,i:'boss',x:'그림자가 손을 내밀어요. "생명을 조금 나눠 주면 힘을 주지."',o:[
  {n:'거래한다',d:'이 판 동안 모두 최대 체력 -6% · 주는 피해 +8%',au:1,f:R=>{R.pm.hpx=(R.pm.hpx||0)+1;R.pm.atk2=(R.pm.atk2||0)+1;return '차가운 힘이 몸속으로 스며들어요.';}},
  {n:'거절한다',d:'그림자가 화를 내며 덤벼요 · 희귀 이상 보상',au:0,f:(R,E)=>E.evFight(R,{m:1.2,min:2,rw:2},'"감히 나를 거절해?"')}]},
 lost:{n:'길 잃은 아기 환수',t:3,i:'here',x:'풀숲에서 어린 환수가 떨고 있어요. 우리를 보더니 조심스레 다가와요.',o:[
  {n:'함께 가자고 한다',d:'새 동료가 돼요 (최대 6마리)',au:2,w:R=>R.team.length>=6?'자리가 없어요':'',f:(R,E)=>{const L=EGGS.slice(0,6);let s=L.reduce((a,b)=>a+b[1],0)*R.rng(),k='egg_n';for(const e of L)if((s-=e[1])<0){k=e[0];break;}const i=E.hatch(R,k);R.team[i].eg=0;return ['새 동료가 되었어요!',i];}},
  {n:'집을 찾아 준다',d:'희귀 이상 보상',au:1,f:(R,E)=>E.evGift(R,2,'어미 환수가 고마움을 담아 선물을 두고 갔어요.')}]}};
const KSX=['fire','water','wood','earth','metal','yy'];let A_=null;

const BDG=[.25,.6];
/* ===== 환몽경계 시즌 규칙 ===== 한 시즌에 하나 · p: 상대 세기 보정 · v: 그림(뜻밖의 만남 그림을 같이 써요) */
const SEA={
 solo:{n:'외길 인연',s:'한 마리로만 끝까지',d:['동료 알이 나오지 않고 처음 환수 1마리로만 싸워요','회복약이 보상에 훨씬 자주 나와요','상점 회복약이 반값이에요'],v:'lost',c:'#5fb8e8',p:.6},
 one:{n:'한 빛깔 꿈',s:'한 가지 속성으로만',d:['들어갈 때 속성을 하나 골라요','고른 속성으로 갈 수 있는 길이 있으면 그 길로만 진화해요','고른 속성 기운이 더 많이 떨어져요'],v:'spring',c:'#58c98a',p:1.1,pick:'el'},
 egg:{n:'한 둥지의 꿈',s:'한 종류의 알로만',d:['들어갈 때 알을 하나 골라요','시작 환수도, 만나는 동료도 모두 그 알에서 태어나요'],v:'sleep',c:'#e8b45f',p:0.9,pick:'egg'},
 inv:{n:'뒤집힌 꿈',s:'유리와 불리가 반대로',d:['상성이 모두 뒤집혀요','원래 불리하던 상대에게 강해지고, 유리하던 상대에게 약해져요'],v:'dream',c:'#b48aff',p:1},
 mut:{n:'일그러진 꿈',s:'돌연변이가 나타나요',d:['정예 무리가 모두 돌연변이가 되어 더 강해요','돌연변이를 이기면 내 환수 1마리에게 그 돌연변이를 줄 수 있어요'],v:'pact',c:'#ff6a7a',p:1},
 norg:{n:'맨몸의 꿈',s:'보상 카드도 상점도 없이',d:['보상 카드, 상점, 뜻밖의 만남이 없어요','이길 때마다 쓰러지지 않은 모두가 체력 20%를 회복해요','지역 보스를 이기면 모두 되살아나요'],v:'ssireum',c:'#d99a6a',p:0.66},
 noel:{n:'빛바랜 꿈',s:'상성이 없어요',d:['모든 공격이 1.0배로 들어가요','날씨에 따른 속성 피해 변화도 없어요'],v:'axe',c:'#c9c9d8',p:1},
 shop:{n:'뽑기 난장',s:'무엇이 나올지 몰라요',d:['보상 카드가 뒤집혀 나와서 고르기 전에는 알 수 없어요','상점 물건과 값이 매번 제멋대로 바뀌어요'],v:'market',c:'#ffb84a',p:0.8},
 evo:{n:'제멋대로 꿈',s:'진화가 무작위예요',d:['진화할 때 모든 갈래 중 하나로 무작위로 자라요','어떤 기운이든 가장 많이 모은 것으로 진화해요'],v:'vortex',c:'#6ad0d8',p:1.07}};
SEA.mis={n:'미션의 악마',s:'여섯 환수를 만들어라',d:['악마가 환수·음양·도깨비 알에서 자라는 환수 6마리를 골라요 (3단계 1 · 6단계 2 · 9단계 2 · 12단계 1)','판 안에서 진화로 만들면 흑백 그림에 불이 켜져요 (한 번 켜지면 더 자라도 그대로예요)','동료가 6마리가 될 때까지 보스가 꼭 알을 줘요. 알은 모두 유체로 태어나요','끝날 때 만든 수만큼 환수코인을 받아요'],v:'mission',c:'#ff7a4a',p:1.4};
const MISC=[0,0,0,100,200,300,500],MISR=[1,147,283],MISE=['egg_n','egg_yy','egg_dk'];
/* 돌연변이: 좋은 점과 나쁜 점이 하나씩 */
const MUT={fury:{n:'광폭',d:'공격 +35% · 체력 -15%',atk:1.35,hp:.85,def:1,c:'255,74,60'},iron:{n:'강철 살갗',d:'방어 +60% · 공격 -8%',atk:.92,hp:1,def:1.6,c:'120,190,255'},giant:{n:'거대화',d:'체력 +45% · 방어 -20%',atk:1,hp:1.45,def:.8,c:'255,176,56'},leech:{n:'흡혈',d:'준 피해의 20%만큼 회복 · 체력 -10%',atk:1,hp:.9,def:1,lee:.2,c:'214,80,255'},star:{n:'별빛',d:'공격·체력·방어 +12%',atk:1.12,hp:1.12,def:1.12,c:'255,244,150'}};
const SEGG=['egg_n','egg_yy','egg_dk','egg_zd','egg_tal','egg_hwatu','egg_ch'],SEL=['fire','water','wood','earth','metal','yin','yang'];
/* 점수: 라운드 100 · 처치 20 · 동료 단계 합 50 · 끝까지 5000 · 꿈조각은 점수 400마다 1개 */
const SCO={w:100,k:20,st:50,end:5000,sh:640};
function Core(A,rnd0){A_=A;
 const C=Object.assign({},DEF,A.cfgRf?A.cfgRf():{}),E={},F=A.FORMS;
 E.C=C;E.K=K;
 const el1=e=>String(e||'neutral').split('|')[0],gOf=e=>['yin','yang','cheon','ji','in'].includes(e)?'yy':KIN[e]?e:null;
 E.gOf=gOf;E.el1=el1;
 const pub=no=>!!F[no]&&!(A.isPd(no)&&!A.relOn('pd'))&&!(A.isKk(no)&&!A.relOn('kk'));
 /* 도감 */
 E.zoneKey=(mi,sr)=>RM[mi][3]==='r'?(sr||''):'m'+mi;
 E.zoneList=k=>k[0]==='m'?RM[+k.slice(1)][7]:(RG[k]||[]);
 E.zoneRole=(k,i)=>(k[0]==='m'?RNR:RGR[k])[i]||'0-';E.tier=(k,no)=>{const i=E.zoneList(k).indexOf(no);return i<0?0:+E.zoneRole(k,i)[0];};
 E.dexT=(k,i)=>{const r=E.zoneRole(k,i);return(r[1]==='b'?DXB:DXT)[+r[0]];};
 E.dexGet=(D,k)=>{const o={};String(D&&D[k]||'').split(',').forEach(q=>{const [a,b]=q.split('.');if(b)o[a]=+b;});return o;};
 E.dexPut=(D,k,o)=>{D[k]=Object.entries(o).map(([a,b])=>a+'.'+b).join(',');};
 E.dexPt=(D,k)=>{const o=E.dexGet(D,k),L=E.zoneList(k);let p=0,m=0;L.forEach((no,i)=>{if(!pub(no))return;const T=E.dexT(k,i);m+=3;p+=T.filter(t=>(o[no]||0)>=t).length;});return[p,m||1];};
 /* 지역 효과: 도감을 채운 만큼 (다 채우면 아래 값) — 차원의 틈 안에서만 */
 E.dexEff=k=>{if(k[0]!=='m')return{all:1.5};const M=RM[+k.slice(1)];if(M[4])return{hp:3};if(M[3]==='e'||M[3]==='S'){return M[3]==='S'?{all:3}:{[M[6]]:8};}const L=M[6]==='*'?null:M[6].split('|');return L?Object.fromEntries(L.map(e=>[e,4])):{all:2};};
 E.dexSum=D=>{const s={};RM.map((m,i)=>m[3]==='r'?null:'m'+i).filter(Boolean).concat(Object.keys(RG)).forEach(k=>{if(!D||!D[k])return;const [p,m]=E.dexPt(D,k),e=E.dexEff(k);for(const q in e)s[q]=(s[q]||0)+e[q]*p/m;});return s;};
 /* 뱃지: 지역 도감을 채운 만큼 1 동 · 2 은 · 3 금 */
 E.badges=D=>{const o={};RM.map((m,i)=>m[3]==='r'?null:'m'+i).filter(Boolean).concat(Object.keys(RG)).forEach(k=>{if(!D||!D[k])return;const [p,m]=E.dexPt(D,k),q=p/m,g=q>=1?3:q>=BDG[1]?2:q>=BDG[0]?1:0;if(g)o[k]=g;});return o;};
 /* 새 판 */
 E.start=(pets,dex,seed,dream,rl)=>{const R={rl:rl||{},s:seed>>>0,w:1,r:1,n:1,m:0,sr:'',path:[0],team:pets.map(p=>({no:p.no,st:p.st,lv:p.lv||1,x:0,hp:1,b:p.born,h:[[p.no,p.st]],...(p.sc?{sc:1}:{})})),act:0,bag:{fire:0,water:0,wood:0,earth:0,metal:0,yy:0},money:600,pm:{},bf:{},day:1,wx:'clear',dex:{},kills:0,eggs:[],roll:0,evo:0,used:{},end:0,dream:dream?1:0};
  E.rl=R.rl.k||'';R.rng=mkRng(R.s);R.ds=E.dexSum(dex);R.day=R.rng()<.5?1:0;R.wx='clear';if(E.rl==='mis')E.misPick(R);E.newFoe(R);return R;};
 /* 미션의 악마: 알 셋에서 2마리씩, K.misSt 단계(3·6·6·9·9·12)로 서로 다른 갈래 6마리 */
 E.par=n=>{const o=[];let p=F[n]&&F[n].parent;while(p!=null&&F[p]&&!o.includes(p)){o.push(p);p=F[p].parent;}return o;};
 E.under=(no,L)=>{if(!L.length)return 0;const S=new Set([no]),Q=[no];while(Q.length)(A.CHILD[Q.shift()]||[]).forEach(c=>{if(!S.has(c)&&F[c].st<=12){S.add(c);Q.push(c);}});return L.filter(n=>S.has(n)).length;};
 E.misPick=R=>{const o=[],own={},cnt={},pool={},shuf=L=>{for(let i=L.length-1;i>0;i--){const j=Math.floor(R.rng()*(i+1));[L[i],L[j]]=[L[j],L[i]];}return L;};
  MISR.forEach(root=>{const S=new Set([root]),Q=[root];while(Q.length)(A.CHILD[Q.shift()]||[]).forEach(c=>{if(!S.has(c)&&pub(c)&&F[c].st<=12){S.add(c);Q.push(c);}});own[root]=[];pool[root]=[...S].filter(n=>F[n].st>=3&&E.par(n).includes(root));});
  /* 높은 단계부터: 그 단계 환수가 있는 알 가운데 덜 뽑힌 알에서 (알마다 2마리씩 · 서로 다른 갈래) */
  K.misSt.slice().sort((a,b)=>b-a).forEach(w=>{const can=(root,d)=>pool[root].filter(n=>Math.abs(F[n].st-w)<=d&&!own[root].some(q=>q===n||E.par(q).includes(n)||E.par(n).includes(q)));
   for(let d=0;d<4;d++){const Z=shuf(MISR.filter(x=>own[x].length<2&&can(x,d).length));if(!Z.length)continue;const x=Z[0],L=can(x,d),no=L[Math.floor(R.rng()*L.length)];own[x].push(no);o.push(no);break;}});
  R.ms=o.sort((a,b)=>F[a].st-F[b].st||a-b).map(no=>({no,ok:0}));};
 E.misN=R=>(R.ms||[]).filter(z=>z.ok).length;
 E.misLeft=R=>(R.ms||[]).filter(z=>!z.ok).map(z=>z.no);
 E.zone=R=>E.zoneKey(R.m,R.sr);
 E.isBoss=R=>R.r%10===0;E.kind=R=>R.r===20?'map':R.r===10?'b10':R.r===17?'cap':R.r===5||R.r===13?'elite':'n';
 E.isEnd=mi=>!RE.some(e=>e[0]===mi);
 /* 라운드별 상대 세기 */
 E.foePow=(R,kd)=>{const a=E.rl?K.fpD:K.fp,i=Math.min(a.length-2,R.n-1),f=(R.r-1)/20,k=C.hp/100;return a[i]*Math.pow(a[i+1]/a[i],f)*k*(SEA[E.rl]?SEA[E.rl].p*(K.rp&&K.rp[E.rl]||1):1)*(kd==='ev'?(R.evm||1):kd==='elite'?K.elite:kd==='cap'?K.cap:kd==='b10'?K.b10:kd==='map'?(E.isEnd(R.m)?K.bEnd:K.bMap):1);};
 E.roll=(R,kd,min)=>{const k=E.zone(R),bs=kd==='map'||kd==='b10',W=ENC[kd==='map'&&E.isEnd(R.m)?'end':kd],P=[[],[],[],[],[]];
  E.zoneList(k).forEach((no,i)=>{if(!pub(no))return;const r=E.zoneRole(k,i),c=r[1];if((c==='b')!==bs)return;if(c==='d'&&!R.day||c==='n'&&R.day||c==='s'&&R.wx!=='storm'||c==='w'&&WXK[(i+R.m)%4]!==R.wx&&WXK[(i+R.m+2)%4]!==R.wx)return;P[+r[0]].push(no,...(c==='w'||c==='s'?[no]:[]));});
  const w=P.map((l,t)=>l.length?W[t]*(R.wx==='storm'&&t>=2?2:1)*(R.bf.luck>0&&t>=2?3:1):0);if(min&&w.some((x,t)=>t>=min&&x))w.forEach((x,t)=>{if(t<min)w[t]=0;});let s=w.reduce((a,b)=>a+b,0);if(!s){const L=P.flat();return[L[Math.floor(R.rng()*L.length)],0];}s*=R.rng();for(let t=0;t<5;t++)if((s-=w[t])<0)return[P[t][Math.floor(R.rng()*P[t].length)],t];const t=P.findIndex(l=>l.length);return[P[t][0],t];};
 /* 출현 확률: 조건(낮밤·날씨)을 바꿔 가며 볼 수 있어요 · {자리: 확률} */
 E.rates=(R,kd,day,wx)=>{const k=E.zone(R),bs=kd==='map'||kd==='b10',W=ENC[kd==='map'&&E.isEnd(R.m)?'end':kd],o={},c=[0,0,0,0,0],n={};
  E.zoneList(k).forEach((no,i)=>{if(!pub(no))return;const r=E.zoneRole(k,i),q=r[1];if((q==='b')!==bs)return;if(q==='d'&&!day||q==='n'&&day||q==='s'&&wx!=='storm'||q==='w'&&WXK[(i+R.m)%4]!==wx&&WXK[(i+R.m+2)%4]!==wx)return;n[i]=[+r[0],q==='w'||q==='s'?2:1];c[+r[0]]+=n[i][1];});
  const w=c.map((x,t)=>x?W[t]*(wx==='storm'&&t>=2?2:1)*(R.bf.luck>0&&t>=2?3:1):0),s=w.reduce((a,b)=>a+b,0)||1;for(const i in n)o[i]=w[n[i][0]]/s*n[i][1]/c[n[i][0]];return o;};
 E.wxOf=(R,i)=>[WXK[(i+R.m)%4],WXK[(i+R.m+2)%4]];
 E.foeOf=(R,z,kd)=>{const [no,tr]=z;const st=F[no].st,lv=A.maxLv(st),bs=A.petStats(no,st,lv,0),p=A.powerOf(bs),f=E.foePow(R,kd)*TPW[tr]*(.94+R.rng()*.12)/p,S={el:A.ELOF[no]};for(const q in bs)S[q]=bs[q];['hp','atk','def'].forEach(q=>{S[q]=Math.max(1,Math.round(bs[q]*f));});S.atk=Math.max(1,Math.round(S.atk*C.atk/100));if(kd==='map'||kd==='b10'){S.hp=Math.round(S.hp*1.35);}{/* 중후반: 한 방에 끝나지 않게 체력은 높고 공격은 조금 낮게 */const g=1+Math.min(K.tgM,Math.max(0,R.n-2)*K.tg);S.hp=Math.round(S.hp*g);S.atk=Math.max(1,Math.round(S.atk/Math.pow(g,.55)));}
  const mt=R.mt&&(kd==='elite'||kd==='cap')?R.mt:'';if(mt){const M=MUT[mt];S.hp=Math.round(S.hp*M.hp*K.mut);S.atk=Math.round(S.atk*M.atk*K.mut);S.def=Math.round(S.def*M.def);}
  return{no,st,kd,tr,mt,S,hp:S.hp,mx:S.hp,lv:Math.max(1,Math.round(R.w*.42)+ (kd==='map'?4:kd==='n'?0:2))};};
 E.newFoe=R=>{const kd=E.kind(R),n=kd==='elite'||kd==='cap'?3:1;R.foe=[];R.mt=E.rl==='mut'&&n>1?Object.keys(MUT)[Math.floor(R.rng()*5)]:'';for(let i=0;i<n;i++)R.foe.push(E.foeOf(R,E.roll(R,kd),kd));R.kd=kd;R.t=0;R.turn=0;R.ph='fight';R.fi=0;};
 /* 능력치: 단계·레벨만 (장비·호감도는 틈에 못 가져와요) */
 const EGF={egg_n:1,egg_yy:147,egg_dk:283,egg_zd:410,egg_tal:546,egg_hwatu:1154,egg_ch:1301};
 E.famO=q=>E.rl&&K.fam[q.egg?EGF[q.egg]:q.h[0][0]];
 E.famK=(R,q)=>{const a=E.famO(q),X=[2,4,6,9];if(!a)return 1;if(q.st<=2)return a[0];if(q.st>=9)return a[3];const i=q.st<4?0:q.st<6?1:2;return a[i]*Math.pow(a[i+1]/a[i],(q.st-X[i])/(X[i+1]-X[i]));};
 /* 꿈속에서 처음부터 함께하는 게스트(q.sc): 9단계지만 힘은 지금 지역의 다른 환수만큼 */
 E.scK=(R,q)=>{const m=A.maxLv(q.st),t=Math.max(q.lv/m,q.st>E.stCap(R)?Math.min(1,.35+.65*(R.r-1)/19):0);return K.scM*K.ref[Math.min(q.st,E.stCap(R))]*(.45+.55*t)/A.powerOf(A.petStats(q.no,q.st,q.lv,0));};
 /* 꿈속 시작 환수: 일곱 알 중 하나 (gst=1이면 게스트도 — 시즌 규칙용) */
 E.oneOk=(no,el,d)=>(A.CHILD[no]||[]).some(n=>pub(n)&&F[n].st<=4&&(String(A.ELOF[n]).split('|').includes(el)||d>0&&E.oneOk(n,el,d-1)));
 E.dreamPet=(gst,rl)=>{if(rl&&rl.k==='mis')return{no:MISR[Math.floor(Math.random()*3)],st:2,lv:1};if(rl&&rl.k==='one'){const Z=[1,147,283,410,546,1154,1301].filter(n=>pub(n)&&E.oneOk(n,rl.el,1));if(Z.length)return{no:Z[Math.floor(Math.random()*Z.length)],st:2,lv:1};}if(rl&&rl.k==='egg')return{no:EGF[rl.egg],st:2,lv:1};const L=[1,147,283,410,546,1154,1301].filter(pub).concat(!gst?[]:Object.keys(RG).filter(k=>RG[k].some(n=>pub(n)&&F[n].st===9))),k=L[Math.floor(Math.random()*L.length)];if(typeof k==='number')return{no:k,st:2,lv:1};const Z=RG[k].filter(n=>pub(n)&&F[n].st===9);return{no:Z[Math.floor(Math.random()*Z.length)],st:9,lv:1,sc:1};};
 E.stat=(R,q)=>{const sk=q.sc?E.scK(R,q):1,fk=E.famK(R,q)*sk;const s=A.petStats(q.no,q.st,q.lv,0),h=(1+.04*(R.pm.hp||0))*Math.pow(.94,R.pm.hpx||0)*(1+(R.ds.hp||0)/100);s.hp=Math.round(s.hp*h*fk);s.atk=Math.round(s.atk*fk);s.def=Math.round(s.def*sk);if(q.mt){const M=MUT[q.mt];s.hp=Math.round(s.hp*M.hp);s.atk=Math.round(s.atk*M.atk);s.def=Math.round(s.def*M.def);}s.el=A.ELOF[q.no];return s;};
 E.mulA=(R,el)=>{let m=(1+.03*(R.pm.atk||0)+.08*(R.pm.atk2||0))*(1+(R.ds.all||0)/100);const L=String(el||'').split('|');L.forEach((e,i)=>{m*=1+((R.ds[e]||0)/100+.03*(R.pm['el_'+e]||0))*(i?.5:1);});if(R.bf.atk>0)m*=1.12;return m;};
 E.mulD=R=>Math.pow(.97,R.pm.def||0)*(R.bf.def>0?.9:1)*(R.bf.curse>0?1.2:1);
 const wxm=(R,el)=>E.rl==='noel'?1:WXE[R.wx][el1(el)]||1;
 E.alive=R=>R.team.map((q,i)=>i).filter(i=>R.team[i].hp>0);
 E.rl='';E.advOf=(a,b)=>{if(E.rl==='noel')return 0;const v=(A.isAdv(a,b)?1:0)-(A.isAdv(b,a)?1:0);return E.rl==='inv'?-v:v;};
 E.foeNow=R=>R.kd==='cap'?R.foe.findIndex(f=>f.hp>0):R.fi;
 /* 가장 알맞은 동료: 상성 → 남은 체력 → 전투력 */
 E.best=(R,el)=>{let b=-1,bs=-1e9;E.alive(R).forEach(i=>{const q=R.team[i],s=E.stat(R,q),v=A.powerOf(s)*(.35+.65*q.hp)*(1+.35*E.advOf(s.el,el));if(v>bs){bs=v;b=i;}});return b;};
 /* 다음 출전 예약(R.nx): 지금 환수가 쓰러지거나 다음 상대가 나올 때 나가요 */
 E.nxt=R=>{const i=R.nx;R.nx=null;return i!=null&&R.team[i]&&R.team[i].hp>0?i:-1;};
 E.swap=(R,i)=>{if(i===R.act||!R.team[i]||R.team[i].hp<=0)return false;R.act=i;R.used[i]=1;return true;};
 /* 한 번 공격 · 대장 무리(cap)는 살아 있는 동료 최대 3마리와 적 3마리가 번갈아 */
 E.hit=R=>{const P=E.alive(R);if(!P.length||R.ph!=='fight')return null;const FL=R.foe.map((f,i)=>i).filter(i=>R.foe[i].hp>0),mine=R.turn%2===0;let a,d;
  if(R.kd==='cap'){const me=P.slice(0,3),k=Math.floor(R.turn/2);if(!me.includes(R.act))R.act=me[0];a=mine?me[k%me.length]:FL[k%FL.length];if(mine){d=FL.slice().sort((x,y)=>E.advOf(A.ELOF[R.team[a].no],R.foe[y].S.el)-E.advOf(A.ELOF[R.team[a].no],R.foe[x].S.el)||R.foe[x].hp-R.foe[y].hp)[0];}else d=me[Math.floor(R.rng()*me.length)];}
  else{a=mine?R.act:R.fi;d=mine?R.fi:R.act;}
  const i=mine?a:d,j=mine?d:a,q=R.team[i],fo=R.foe[j],S=E.stat(R,q);R.used[i]=1;
  const X=mine?S:fo.S,Y=mine?fo.S:S,rg=R.turn>24?1+.06*(R.turn-24):1,av=E.advOf(X.el,Y.el);let m=(mine?E.mulA(R,X.el):E.mulD(R))*wxm(R,X.el)*rg*(av>0?K.adv:av<0?K.weak:1);if(E.rl==='inv'||E.rl==='noel'){if(A.isAdv(X.el,Y.el))m/=1.2;if(E.rl==='inv'&&av>0)m*=1.2;}
  const h=A.hitCalc(X,Y,R.rng,m);let ko=0,th=0;
  if(mine){fo.hp=Math.max(0,fo.hp-h.dmg);ko=fo.hp<=0;}else{let v=q.hp*S.hp-h.dmg;if(v<1&&(R.pm.thread||0)>0){v=1;R.pm.thread--;th=1;}q.hp=Math.max(0,v/S.hp);if(q.hp*S.hp<1)q.hp=0;ko=q.hp<=0;}
  if(!h.miss){const mt=mine?q.mt:fo.mt,L=mt&&MUT[mt].lee;if(L){if(mine)q.hp=Math.min(1,q.hp+h.dmg*L/S.hp);else fo.hp=Math.min(fo.mx,fo.hp+h.dmg*L);}}
  R.turn++;const o={mine,i,j,dmg:h.dmg,crit:h.crit,miss:h.miss,av,ko,th};
  if(ko&&mine){E.slain(R,fo);const left=R.foe.findIndex(f=>f.hp>0);if(left<0)o.win=1;else{R.fi=left;o.next=1;if(R.kd!=='cap')R.turn=0;}}
  if(ko&&!mine){const L=E.alive(R);if(!L.length){o.lose=1;R.ph='end';}else{o.down=1;const nx=R.kd==='cap'?-1:E.nxt(R);R.act=nx>=0?nx:E.best(R,fo.S.el);R.used[R.act]=1;}}
  return o;};
 E.slain=(R,f)=>{const k=E.zone(R),D=R.dex[k]=R.dex[k]||{};D[f.no]=(D[f.no]||0)+1;R.kills++;const L=String(A.ELOF[f.no]).split('|').map(gOf).filter(Boolean),g=E.rl==='one'&&R.rng()<.6?gOf(R.rl.el):L.length?L[R.rng()<.7?0:L.length-1]:Object.keys(KIN)[Math.floor(R.rng()*6)],n=Math.round(DROP[f.st]*(f.kd==='map'||f.kd==='b10'?(E.rl?5:K.bki):1)*(f.kd==='map'||f.kd==='b10'?K.tkb||TKB:TKI)[f.tr||0]*(E.rl==='mis'?K.misKi:1));R.bag[g]+=n;(R.got=R.got||[]).push([g,n]);};
 /* 라운드 승리 */
 E.win=R=>{const kd=R.kd,o={lv:[],ki:R.got||[],money:0,heal:0};R.got=[];const mul=kd==='map'?3:kd==='b10'?2:kd==='n'||kd==='ev'?1:1.6;
  R.team.forEach((q,i)=>{if(q.hp<=0)return;const mx=A.maxLv(q.st);if(q.lv>=mx)return;const l0=q.lv;q.x+=mx/K.lvN*(K.lvS[q.st]||1)*mul*(R.used[i]||E.rl==='mis'?1:K.bench*(q.st<=6?2:1))*(1+K.pxp*(R.pm.xp||0))*(q.st<=2?1.5:1)*(1.15-.3*q.lv/mx)*((E.famO(q)||[1,1,1,1,1])[4]);while(q.x>=1&&q.lv<mx){q.x--;q.lv++;}if(q.lv>=mx)q.x=0;if(q.lv>l0)o.lv.push([i,q.lv-l0]);});
  const gd=1+.15*(R.pm.gold||0);if(kd!=='n'&&kd!=='ev')o.money=Math.round(waveMoney(R.w)*(kd==='map'?1.2:kd==='b10'?.85:kd==='cap'?.8:.55)*gd/10)*10;else o.money=Math.round(waveMoney(R.w)*.07*gd/10)*10;R.money+=o.money;
  if(R.pm.moss)R.team.forEach(q=>{if(q.hp>0)q.hp=Math.min(1,q.hp+.02*R.pm.moss);});
  for(const b in R.bf)if(R.bf[b]>0)R.bf[b]--;R.used={};
  if(kd==='map'||kd==='b10'){if(kd==='map'){R.team.forEach(q=>{q.hp=1;});o.heal=1;}if(E.rl!=='solo'&&(E.eggFix(R)||R.rng()<EGP[kd==='map'?1:0])&&!(kd==='map'&&E.isEnd(R.m)))R.egg=E.eggRoll(R);}
  if(kd==='map'&&E.isEnd(R.m)){R.ph='end';R.end=1;return o;}
  R.ph=R.egg?'egg':kd==='map'?'route':'reward';if(R.ph==='reward'&&E.rl==='norg'){R.team.forEach(q=>{if(q.hp>0)q.hp=Math.min(1,q.hp+.2);});o.h20=1;R.ph='next';}if(R.ph==='reward')E.offer(R);if(R.mt&&(kd==='elite'||kd==='cap')){R.mph=R.ph;R.ph='mut';}return o;};
 /* 돌연변이를 이기면: 한 마리에게 주기 (이미 있으면 바뀌어요) · i<0 이면 받지 않기 */
 E.mutGive=(R,i)=>{const q=R.team[i];if(q){q.mt=R.mt;}R.mt='';R.ph=R.mph;};
 /* 유체 1마리로 시작 → 첫 지역 보스 둘은 알을 꼭 줘요(동료 3마리까지 · 이 알도 정산 때 확률을 굴려요) */
 E.eggFix=R=>E.rl==='mis'?R.team.length<6:E.rl!=='solo'&&R.n===1&&R.team.length<3;
 E.eggRoll=R=>{if(E.rl==='egg'){R.eggF=0;return[R.rl.egg];}if(E.rl==='mis'){R.eggF=0;const L=E.misLeft(R),w=MISR.map(root=>{const need=E.under(root,L),have=R.team.filter(q=>E.under(q.no,L)&&q.h[0][0]===root).length;return Math.max(.15,need-have);});let s=w.reduce((a,b)=>a+b,0)*R.rng();for(let i=0;i<3;i++)if((s-=w[i])<0)return[MISE[i]];return[MISE[0]];}const G=E.eggFix(R)?EGG1:EGGS;R.eggF=G===EGG1?1:0;let s=G.reduce((a,b)=>a+b[1],0)*R.rng();for(const e of G)if((s-=e[1])<0)return [e[0]];return ['egg_n'];}; // 비중대로 1개 (확정 알은 게스트 빼고)
 /* 알에서 나온 동료: 게스트는 바로 9단계, 나머지는 우리 팀보다 한 단계 낮은 모습 */
 E.hatch=(R,k)=>{const min=Math.min(E.stCap(R),...R.team.map(q=>q.st));let no,st;if(EGS[k]){const L=RG[EGS[k]].filter(pub),Z=L.filter(n=>F[n].st===9);no=(Z.length?Z:L)[Math.floor(R.rng()*(Z.length?Z:L).length)];st=F[no].st;}
  else{no=EGN0[k];const goal=E.rl==='mis'?2:Math.max(2,min-1);let g=0;while(g++<14){let c=(A.CHILD[no]||[]).filter(n=>F[n].st<=goal&&pub(n));if(!c.length)break;if(E.rl==='one'){const z=c.filter(n=>E.elHas(R,n));if(z.length)c=z;}no=c[Math.floor(R.rng()*c.length)];}st=Math.max(F[no].st,Math.min(goal,F[no].st2||F[no].st));}
  R.team.push({no,st,lv:Math.max(1,Math.round(A.maxLv(st)*.5)),x:0,hp:1,b:0,h:[[no,st]],egg:k,eg:R.dream?0:1});return R.team.length-1;};
 E.elHas=(R,n)=>String(A.ELOF[n]).split('|').includes(R.rl.el);
 /* 6마리가 다 찼으면 한 마리(out)를 보내고 그 자리에 · 정산 때 팀에 남아 있는 동료(eg)의 알만 확률을 굴려요 · 데려온 내 환수를 보내면 그때까지 자란 만큼 정산해요 (R.left) */
 /* 알 확률을 굴리는 개수: 4·6·8·10·12지역 돌파마다 하나씩 (팀 앞에서부터) */
 E.eggN=R=>{const c=R.path.length-1+(R.end?1:0);return R.end?5:c<4?0:Math.min(5,Math.floor(c/2)-1);};
 E.eggFull=R=>R.team.length>=6;E.eggOut=(R,i)=>!!R.team[i];
 E.eggDone=(R,k,out)=>{const full=E.eggFull(R);let i=-1;if(k&&!full)i=E.hatch(R,k);else if(k&&out!=null&&E.eggOut(R,out)){E.hatch(R,k);if(R.team[out].b&&!R.dream)(R.left=R.left||[]).push(R.team[out]);R.team[out]=R.team.pop();i=out;}
  R.egg=null;R.eggF=0;R.ph=R.r===20?'route':'next';if(full&&R.ph==='next'&&E.rl!=='norg'){R.ph='reward';E.offer(R);}return i;};
 /* 보상 카드 */
 E.stoneP=R=>E.isBoss(R)?0:STONE[Math.min(8,Math.floor((R.w-1)/10))];
 E.stoneNeed=R=>R.team.some(q=>{const o=E.evoOpt(R,q,1);return q.lv>=A.maxLv(q.st)&&q.st<E.stCap(R)&&!E.isFinal(q)&&!o.length;});
 E.itemOk=(R,k)=>{const t=IT[k];if(R.w<(t.from||1)||R.w>(t.till||999))return false;if(t.need==='dead'&&!R.team.some(q=>q.hp<=0))return false;if(t.max&&(R.pm[t.v]||0)>=t.max)return false;if(t.to==='heal'&&!R.team.some(q=>q.hp>0&&q.hp<.98))return false;if((t.to==='lv'||t.to==='lvall')&&!R.team.some(q=>q.lv<A.maxLv(q.st)))return false;if(t.to==='buf'&&R.bf[t.v]>1)return false;if(t.to==='full'&&!R.team.some(q=>q.hp<.9))return false;return true;};
 E.offer=R=>{R.hid=0;R.op=0;const n=3+(R.pm.card||0),L=[];let g=0;if(R.rng()<E.stoneP(R)*n/3&&E.stoneNeed(R))L.push('st');
  while(L.length<n&&g++<200){let s=TW.reduce((a,b)=>a+b,0)*R.rng(),t=0;for(;t<4;t++)if((s-=TW[t])<0)break;if(R.evr)t=Math.max(t,g>120?1:R.evr);while(t<4&&R.rng()<UPG)t++;const P=Object.keys(IT).filter(k=>IT[k].t===t&&IT[k].w>0&&!L.includes(k)&&E.itemOk(R,k));if(!P.length)continue;const wt=k=>IT[k].w*(E.rl==='solo'&&IT[k].to==='heal'?2.5:1);let q=P.reduce((a,k)=>a+wt(k),0)*R.rng();for(const k of P)if((q-=wt(k))<0){L.push(k);break;}}
  R.off=L;R.shop=SHOP.filter(z=>R.w>=z[2]&&R.w<=z[3]).map(z=>[z[0],Math.max(10,Math.round(waveMoney(R.w)*z[1]*(E.rl==='solo'&&IT[z[0]].to==='heal'?.5:1)/10)*10)]);if(E.rl==='shop'){R.hid=1;const G=Object.keys(IT).filter(k=>IT[k].t<4&&IT[k].w>0&&!IT[k].dud&&E.itemOk(R,k)&&!['money'].includes(IT[k].to)),Z=[];while(Z.length<4&&G.length)Z.push(G.splice(Math.floor(R.rng()*G.length),1)[0]);R.shop=Z.map(k=>[k,Math.max(10,Math.round(waveMoney(R.w)*[.45,.9,1.7,3.6][IT[k].t]*(.4+R.rng()*1.2)/10)*10)]);}R.roll=R.roll||0;};
 E.reroll=R=>{const c=rollCost(R.w,R.roll);if(R.money<c)return false;R.money-=c;R.roll++;E.offer(R);return true;};
 E.canUse=(R,k,i)=>{const t=IT[k],q=R.team[i];if(!q)return false;return t.to==='heal'?q.hp>0&&q.hp<1:t.to==='rev'?q.hp<=0:t.to==='lv'?q.lv<A.maxLv(q.st):true;};
 E.needPet=k=>['heal','rev','lv'].includes(IT[k].to);E.needKi=k=>['kis','stone'].includes(IT[k].to);
 E.kiCap=R=>Math.max(5,...R.team.filter(q=>!E.isFinal(q)).map(q=>E.cost(q)));
 E.use=(R,k,a)=>{const t=IT[k],q=R.team[a];const lv=E.lvUp;
  if(t.to==='heal')q.hp=Math.min(1,q.hp+t.v);else if(t.to==='rev')q.hp=t.v;else if(t.to==='all')R.team.forEach(q=>{if(q.hp<=0)q.hp=1;});else if(t.to==='full')R.team.forEach(q=>{q.hp=1;});
  else if(t.to==='money')R.money+=Math.round(waveMoney(R.w)*t.v*(1+.15*(R.pm.gold||0))/10)*10;else if(t.to==='lv')lv(q,t.v);else if(t.to==='lvall')R.team.forEach(q=>lv(q,t.v));
  else if(t.to==='ki'){const L=RM[R.m][6]&&RM[R.m][6]!=='*'?RM[R.m][6].split('|').map(gOf):Object.keys(KIN),g=L[Math.floor(R.rng()*L.length)]||'yy';R.bag[g]+=t.v+Math.floor(R.n/2);}else if(t.to==='kis')R.bag[a]+=t.v+R.n;else if(t.to==='stone')R.bag[a]=Math.max(R.bag[a],0)+E.kiCap(R);
  else if(t.to==='buf')R.bf[t.v]=4;else if(t.to==='perm')R.pm[t.v]=(R.pm[t.v]||0)+1;};
 E.buy=(R,k,a)=>{const s=R.shop.find(z=>z[0]===k);if(!s||R.money<s[1])return false;R.money-=s[1];E.use(R,k,a);return true;};
 /* 다음 라운드 */
 E.next=R=>{R.roll=0;R.off=null;R.evr=null;if(R.evd){R.evd=0;return E.newFoe(R);}R.w++;R.r++;if(R.r===11){R.day=R.day?0:1;E.weather(R);}if(!R.team[R.act]||R.team[R.act].hp<=0)R.act=E.alive(R)[0]||0;if(E.evTry(R))return;E.newFoe(R);};
 E.weather=R=>{let s=Object.values(WX).reduce((a,b)=>a+b[1],0)*R.rng();for(const k in WX)if((s-=WX[k][1])<0){R.wx=k;return;}};
 /* 뜻밖의 만남: 보통 라운드 앞에서만 · 지역마다 1~2번쯤 */
 E.evTry=R=>{if(E.rl==='norg')return false;R.evp=(R.evp||0)+(E.kind(R)==='n'&&R.w>3?.012:0);if(E.kind(R)!=='n'||R.w<=3||R.rng()>=R.evp)return false;const S=R.evs=R.evs||[],L=Object.keys(EVT).filter(k=>!S.includes(k)&&!(k==='lost'&&(R.team.length>=6||['solo','egg','mis'].includes(E.rl))));if(!L.length)return false;
  let s=L.reduce((a,k)=>a+EVW[EVT[k].t]/Object.values(EVT).filter(e=>e.t===EVT[k].t).length,0)*R.rng(),id=L[0];for(const k of L){id=k;if((s-=EVW[EVT[k].t]/Object.values(EVT).filter(e=>e.t===EVT[k].t).length)<0)break;}
  S.push(id);if(S.length>=Object.keys(EVT).length-2)S.splice(0,6);R.evp=0;R.ev=id;R.ph='event';if(id==='sleep')R.evz=E.roll(R,'ev',2);return true;};
 E.evOpts=R=>EVT[R.ev].o.map((o,i)=>({i,n:o.n,d:typeof o.d==='function'?o.d(R):o.d,a:o.a,why:o.w?o.w(R,E):''}));
 E.evOk=(R,o,q)=>o.a==='ko'?q.hp<=0:o.a==='alt'?E.alts(q).length>0:o.a?q.hp>0:true;
 /* 결과: {t 글, go:'fight'|'reward'|'market'|'', pet} */
 E.evPick=(R,i,pi)=>{const o=EVT[R.ev].o[i],q=R.team[pi];if(!o||o.w&&o.w(R,E)||o.a&&(!q||!E.evOk(R,o,q)))return null;R.evd=1;R.evg='';const r=o.f(R,E,q);R.evz=null;const out={t:Array.isArray(r)?r[0]:r,go:R.evg,pet:Array.isArray(r)?r[1]:o.a?pi:-1};if(!R.evg){R.evd=0;E.newFoe(R);}return out;};
 E.evFight=(R,z,t)=>{R.evm=z.m;R.evr=z.rw;const f=E.foeOf(R,R.evz||E.roll(R,'ev',z.min),'ev');R.foe=[f];R.kd='ev';R.t=0;R.turn=0;R.fi=0;R.ph='fight';R.evg='fight';return t;};
 E.evGift=(R,tr,t)=>{R.evr=tr;R.kd='n';R.ph='reward';E.offer(R);R.shop=[];R.evg='reward';return t;};
 E.evMarket=R=>{R.evr=2;R.kd='n';E.offer(R);R.hid=0;const L=R.off;R.shop=L.map(k=>[k,cash(R,[.5,.9,1.6,3,8][IT[k].t])]);R.off=[];R.ph='reward';R.evg='market';return '물건을 천천히 둘러봐요.';};
 /* v: 1 = 레벨 하나 · 0.4 = 경험치 게이지 40% */
 E.lvUp=(q,v)=>{const m=A.maxLv(q.st);if(q.lv>=m)return;q.x+=v;while(q.x>=1-1e-9&&q.lv<m){q.x=Math.max(0,q.x-1);q.lv++;}if(q.lv>=m)q.x=0;};
 /* 같은 부모에서 갈라진 같은 단계의 다른 모습 */
 E.alts=q=>{if(q.hp<=0||q.h.length<2)return[];const p=q.h[q.h.length-2][0];if(p===q.no)return[];return(A.CHILD[p]||[]).filter(n=>n!==q.no&&F[n].st===F[q.no].st&&pub(n));};
 /* 갈림길 */
 E.routes=R=>{if(R.rt)return R.rt;const L=RE.filter(e=>e[0]===R.m);let o=L.map(e=>[e[1],!e[2]||R.rng()*100<e[2],e[2]]);if(!o.some(z=>z[1]))o[Math.floor(R.rng()*o.length)][1]=true;return R.rt=o;};
 E.go=(R,to)=>{const z=E.routes(R).find(q=>q[0]===to);if(!z||!z[1])return false;R.rt=null;R.m=to;R.n++;R.path.push(to);R.sr='';if(RM[to][3]==='r'){const U=R.srs=R.srs||[],L=Object.keys(RG).filter(k=>!U.includes(k)),q=(L.length?L:Object.keys(RG));R.sr=q[Math.floor(R.rng()*q.length)];U.push(R.sr);}
  R.roll=0;R.off=null;R.w++;R.r=1;R.day=R.day?0:1;E.weather(R);if(R.team[R.act].hp<=0)R.act=E.alive(R)[0]||0;E.newFoe(R);return true;};
 /* 진화: 쌓인 기운으로 갈 수 있는 모든 길 */
 E.cost=q=>Math.max(3,Math.round(Math.min(75,A.gCap(q.st,q.no)||5)*(K.kiS[q.st]||1)*Math.max(.3,Math.min(1.8,1/(E.famO(q)||[1,1,1,1,1])[4]))));
 E.isFinal=q=>{const T=A.evoTargets({no:q.no,st:q.st,lv:q.lv,g:{},gT:{}});return !!T.done||A.isGFinal(q.no);};
 const GS=Object.keys(KIN),SUB=[[]].concat(GS.map(g=>[g]));for(let i=0;i<6;i++)for(let j=i+1;j<6;j++)SUB.push([GS[i],GS[j]]);SUB.push(GS.slice());
 /* 지역마다 자랄 수 있는 단계: n번째 지역에서는 n+K.capA 단계까지 (상대보다 너무 앞서 크지 않게) */
 E.stCap=R=>Math.min(12,R.n+K.capA);
 E.evoSt=(q,no)=>no===q.no?q.st+1:Math.max(q.st+1,F[no].st);
 E.evoOpt=(R,q,free)=>{if(q.lv<A.maxLv(q.st)&&!free||A.isGFinal(q.no)||q.st>=E.stCap(R))return[];const c=E.cost(q),o={},cp=E.stCap(R);if(E.rl==='one'&&!E.isFinal(q)){const g=gOf(R.rl.el),L=(A.CHILD[q.no]||[]).filter(n=>pub(n)&&E.evoSt(q,n)<=cp&&E.elHas(R,n));if(L.length&&!(F[q.no].st2>q.st))return R.bag[g]<c?[]:[{g:[g],c,l:L,w:null}];}if(E.rl==='evo'){const g=GS.slice().sort((a,b)=>R.bag[b]-R.bag[a])[0];if(R.bag[g]<c)return[];if(E.isFinal(q))return[];const L=F[q.no].st2>q.st?[q.no]:(A.CHILD[q.no]||[]).filter(n=>pub(n)&&E.evoSt(q,n)<=cp);return L.length?[{g:[g],c,l:L,w:null,rnd:1}]:[];}
  for(const s of SUB){if(!free||1)if(s.some(g=>R.bag[g]<c))continue;const g={},t={};GS.forEach(k=>{g[k]=0;t[k]=0;});s.forEach((k,i)=>{g[k]=9999;t[k]=i+1;});const T=A.evoTargets({no:q.no,st:q.st,lv:q.lv,g,gT:t});if(T.done)return[];if(T.stuck||T.fuse||T.guess||!T.list||!T.list.length)continue;const L=T.list.filter(n=>(n===q.no||pub(n))&&E.evoSt(q,n)<=cp);if(!L.length)continue;const key=L.slice().sort().join();if(!o[key]||o[key].g.length>s.length)o[key]={g:s,c,l:L,w:T.w&&T.w.length===T.list.length?T.w.filter((x,i)=>L.includes(T.list[i])):null,out:!!T.pool};}
  return Object.values(o);};
 E.evolve=(R,q,o)=>{o.g.forEach(g=>{R.bag[g]-=o.c;});let no=o.l[0];if(o.l.length>1){const W=o.w||o.l.map(()=>1);let s=W.reduce((a,b)=>a+b,0)*R.rng();for(let i=0;i<o.l.length;i++)if((s-=W[i])<0){no=o.l[i];break;}}
  const same=no===q.no;q.st=same?q.st+1:Math.max(q.st+1,F[no].st);q.no=no;q.lv=1;q.x=0;q.h.push([no,q.st]);R.evo++;if(R.ms){const z=R.ms.find(z=>z.no===no&&!z.ok);if(z){z.ok=1;R.msN=no;}}return no;};
 /* 정산 */
 E.kiOf=R=>{const o={};let lf=Math.max(0,C.kiMax-(R.end?C.kiClr:0));R.path.forEach((m,i)=>{const L=RM[m][6]&&RM[m][6]!=='*'?RM[m][6].split('|').map(gOf).filter(Boolean):[],g=L.length?L[0]:Object.keys(KIN)[(R.s+i*7)%6];const n=Math.min(C.ki,lf);lf-=n;if(n>0)o[g]=(o[g]||0)+n;});if(R.end)Object.keys(KIN).forEach(g=>{o[g]=(o[g]||0)+Math.round(C.kiClr/6);});return o;};
 E.score=R=>{const w=(R.w-1+(R.end?1:0))*SCO.w,k=R.kills*SCO.k,st=R.team.reduce((a,q)=>a+q.st,0)*SCO.st,end=R.end?SCO.end:0,sum=w+k+st+end;return{w,k,st,end,sum,sh:Math.min(C.shMax,Math.floor(sum/SCO.sh))};};
 E.settle=(R)=>{const cap=C.capSt,out=[];const cut=(q,lim)=>{let b=q.h[0];for(const h of q.h)if(h[1]<=lim)b=h;const last=q.h[q.h.length-1];return{b:q.b,no:b[0],st:b[1],lv:b===last?q.lv:A.maxLv(b[1])/* 더 자랐다가 잘린 환수: 그 단계는 만렙을 찍고 지나왔어요 */,h:q.h.filter(h=>h[1]<=b[1]).map(h=>h[0]),cut:b!==last,top:last[1]};};
  const mine=R.dream?[]:R.team.filter(q=>q.b);let star=null;if(R.end)star=mine.slice().sort((a,b)=>b.st-a.st||b.lv-a.lv)[0];mine.forEach(q=>out.push(cut(q,q===star?C.capBoss:cap)));if(!R.dream)(R.left||[]).forEach(q=>out.push(cut(q,cap)));
  return{pets:out,dream:R.dream?1:0,coins:R.dream?0:Math.min(C.coinMax,R.path.length*C.coin+(R.end?C.coinClr:0)),ki:R.dream?{}:E.kiOf(R),cl:R.path.length-1+(R.end?1:0),maps:R.path.length,w:R.w,kills:R.kills,evo:R.evo,end:R.end,dex:R.dex,eggs:R.dream?[]:R.team.filter(q=>q.eg).slice(0,E.eggN(R)).map(q=>q.egg),rl:R.rl,sc:R.rl.k?E.score(R):null,ms:R.ms?E.misN(R):0,msl:R.ms||null,ts:R.team.reduce((a,q)=>a+q.st,0),tm:R.team.slice().sort((a,b)=>b.st-a.st||b.lv-a.lv).map(q=>q.no)};};
 E.pub=pub;return E;}

/* ===== 차원의 틈 · 화면부 ===== */
let A=null,LB={tab:'nm',pick:[],zone:null,sub:'go',rk:'cur',rule:''},V=null;
const Q=(s,r)=>(r||document).querySelector(s),QA=(s,r)=>[...(r||document).querySelectorAll(s)];
const im=n=>'i/rf/rf_'+n+'.webp',KIS=Object.keys(KIN);
const KIC={fire:'fire',water:'water',wood:'wood',earth:'earth',metal:'metal',yy:'yinyang'},kiI=g=>'i/ui/icon_ki_'+KIC[g]+'.png';
const elO=e=>'/hwansu-cards/ui/orb_'+e+'.webp',ic=n=>'i/rf/rf_ic_'+n+'.webp',ICO={claw:ic('claw'),shell:ic('shell'),herb:ic('herb'),stone:ic('stone')},ICK={bA:'buffA',bD:'buffD',pA2:'claw2',pX:'amuX',pG:'amuG',sp:'spring'},itI=k=>IT[k].el?elO(IT[k].el):ICK[k]?ic(ICK[k]):ICO[IT[k].i]||im(IT[k].i);
const hj=n=>'i/rf/hj_'+n+'.webp',hjI=(n,c)=>'<img class="'+(c||'hji')+'" src="'+hj(n)+'" alt="">';
const trT=t=>'<em class="trk k'+t+'">'+TRN[t]+'</em>';
const TN=['일반','고급','희귀','전설','신화'],DISK={norm:[.5,.49,.8],el:[.5,.49,.73],rand:[.5,.525,.72],rare:[.5,.53,.76],end:[.5,.54,.7]};
const KDN={n:'',elite:'정예 무리',cap:'정예 대장 무리',b10:'우두머리',map:'지역 보스',ev:'뜻밖의 대결'},KDB={elite:'elite',cap:'cap',b10:'boss',map:'land',ev:'elite'};
const btn=(b,t,k,x,dis)=>'<button class="rfbt '+b+'" data-rf="'+k+'"'+(x||'')+(dis?' disabled':'')+'><img src="'+im('bt_'+b)+'" alt=""><span>'+t+'</span></button>';
const ptI=(no,c)=>'<img class="px '+(c||'')+'" src="'+A.img0(no)+'" alt="">';
const elT=e=>A.elTag(e),nm=no=>A.esc(A.NAMES[no]||'');
const store=(k,v)=>{try{if(v===undefined)return localStorage.getItem(k);localStorage.setItem(k,v);}catch(e){return null;}};
export function init(a){A=a;document.addEventListener('click',onClick);addEventListener('resize',()=>{if(V)place();});return api;}
const api={SEA,lobby,resume:()=>!!V,busy:()=>!!V,Core,testDex(f){const E=core(),o={};RM.map((m,i)=>m[3]==='r'?null:'m'+i).filter(Boolean).concat(Object.keys(RG)).forEach((k,z)=>{const L=E.zoneList(k),q=z%3===0?1:z%3===1?f:f/2;o[k]=L.map((no,i)=>{const T=E.dexT(k,i),n=i/L.length<q?T[q===1?2:1]:i%4===0?T[0]:0;return n?no+'.'+n:'';}).filter(Boolean).join(',');});return o;}};

/* ----- 입장 화면 ----- */
let CX=null;const core=()=>CX||(CX=Core(A));
function zBg(mi,sr){const m=RM[mi];return m[3]==='r'?(sr&&A.GSP[sr]?A.GSP[sr].bg:im('bg_yin')):m[5].startsWith('rf/')?'i/'+m[5]:m[5];}
const zName=(mi,sr)=>RM[mi][3]==='r'?(sr&&A.GSP[sr]?A.GSP[sr].n:'알 수 없는 지역'):RM[mi][0];
const ndK=mi=>{const m=RM[mi];return core().isEnd(mi)?'end':m[4]?'rare':m[3]==='r'?'rand':m[3]==='e'?'el':'norm';};
function node(mi,sr,cls){const k=ndK(mi),d=DISK[k],r=RM[mi][3]==='r'&&!sr;return '<div class="rfnd '+(cls||'')+'"><img src="'+im('nd_'+k)+'" alt="">'+(r?'<b class="q" style="left:'+d[0]*100+'%;top:'+d[1]*100+'%">?</b>':'<i style="left:'+d[0]*100+'%;top:'+d[1]*100+'%;width:'+d[2]*97+'%;background-image:url('+zBg(mi,sr)+')"></i>')+'</div>';}
function lobby(){CX=null;const E=core(),C=E.C,T=A.tickets(),rf=A.rf(),D=rf.dex||{},tabs=[['nm','차원의 틈 <small>일반</small>'],['dr','차원의 틈 <small>환몽경계</small>'],['dex','지역 도감'],['bdg','뱃지'],['how','안내']];A.setBadges(E.badges(D));
 let h='<div class="rflob">'+(LB.tab==='nm'?'<section class="rfhero'+(LB.tab==='dr'?' dr':'')+'" style="background-image:url('+im(LB.tab==='dr'?'banner_dream':'banner')+')"><div class="rftt"><img src="'+im('title')+'" alt=""><b>'+(LB.tab==='dr'?'환몽경계':'차원의 틈')+'</b></div></section>':'')+'<nav class="rftabs">'+tabs.map(t=>'<button data-rf="tab" data-v="'+t[0]+'" class="'+(LB.tab===t[0]?'on':'')+'">'+t[1]+'</button>').join('')+'</nav>';
 if(LB.tab==='dex')return h+dexHtml(E,D)+'</div>';if(LB.tab==='bdg')return h+bdgHtml(E,D)+'</div>';if(LB.tab==='how')return h+howHtml(C)+'</div>';
 const rec=(b,n,c)=>'<div class="rfrec"><span>최고 기록</span><b>'+(b?b[0]+'번째 지역 · '+b[1]+'라운드':'아직 없어요')+'</b><span>다녀온 횟수</span><b>'+(n||0)+'번</b><span>끝까지 간 횟수</span><b>'+(c||0)+'번</b></div>',cnt=(n,l,m,x)=>'<div class="rftk"><img src="'+im('ticket')+'" alt=""><div><b>오늘 '+l+' / '+m+'번 남음</b>'+(x?'<small>추가 입장권 '+x+'장</small>':'')+'<small>'+n+'</small></div></div>';
 if(LB.tab==='dr')return h+dreamHtml(E,T,rf,cnt,rec)+'</div>';
 const L=A.elig();LB.pick=LB.pick.filter(b=>L.some(x=>x.p.born===b&&!x.why));const n=LB.pick.length,ok=n===1&&T.all>0;
 h+='<div class="rfgrid"><section class="card rfpk"><h2>함께 갈 유체 <small>'+n+' / 1</small></h2><p class="muted">환수알에서 태어난 2단계 유체 1마리를 골라 주세요. 첫 지역의 보스 둘이 알을 하나씩 줘서 동료가 3마리까지 모여요. 장비·호감도 효과는 틈 안에서 쓰이지 않아요.</p>'+
  (L.length?'<div class="rfel">'+L.map(({p,why})=>{const i=LB.pick.indexOf(p.born);return '<button data-rf="pet" data-b="'+p.born+'" class="'+(i>=0?'on':'')+'"'+(why?' disabled':'')+'>'+ptI(p.no)+'<b>'+nm(p.no)+'</b><small>'+(why||'Lv '+p.lv)+'</small></button>';}).join('')+'</div>':'<div class="rfno">데려갈 수 있는 유체가 없어요.<br>환수알을 부화해 2단계 유체로 키워 주세요.</div>')+rwHtml(C)+'</section>'+
  '<section class="card rfgo">'+cnt('매일 오전 6시에 다시 채워져요',T.nm,T.nmMax,T.item)+btn('go','틈으로 들어가기','start','',!ok)+'<p class="rfwhy">'+(T.all<=0?'오늘은 다녀왔어요. 환몽경계에서 도감을 채워 보세요.':n<1?'함께 갈 유체를 골라 주세요.':'중간에 나가면 그 자리에서 정산하고 끝나요.')+'</p>'+rec(rf.best,rf.runs,rf.clr)+'</section></div>';
 return h+'</div>';}
function rwHtml(C){return '<div class="rfrwt"><h3>돌아올 때 받는 보상</h3><table><tr><th>지역마다</th><td>환수코인 '+C.coin+' · 그 지역 속성 기운 '+C.ki+'</td></tr><tr><th>4번째 지역 돌파</th><td>장비 1개 <small>고급 70% · 희귀 30%</small></td></tr><tr><th>8번째 지역 돌파</th><td>장비 1개 <small>희귀 70% · 영웅 30%</small></td></tr><tr><th>끝까지 돌파</th><td>환수코인 '+C.coinClr+' · 6가지 기운 '+Math.round(C.kiClr/6)+'씩</td></tr><tr><th>한 판 최대</th><td>환수코인 '+C.coinMax+' · 기운 '+C.kiMax+'</td></tr><tr><th>동료의 알</th><td>4 · 6 · 8 · 10 · 12번째 지역 돌파마다 1개씩, 팀 앞의 동료부터 알 확률을 굴려요 <small>종류에 따라 3~70%</small></td></tr></table></div>';}
/* ----- 환몽경계 시즌 ----- */
const evI=k=>im('ev_'+k);
const seaK=()=>LB.rule&&A.test()?LB.rule:A.sea().k;
const shd=(n,c)=>'<span class="rfsd '+(c||'')+'">'+hjI('shard','')+A.fmt(n)+'</span>';
function dreamHtml(E,T,rf,cnt,rec){const S=A.sea(),k=seaK(),Z=SEA[k],sr=A.seaRec(),wl=A.weekLeft();
 let h='<section class="rfsea" style="--c:'+Z.c+'"><img src="'+evI(Z.v)+'" alt=""><div>'+hjI('ru_'+k,'rui')+'<em>환몽경계 시즌 '+S.n+'</em><h2>'+Z.n+'</h2><b>'+Z.s+'</b></div><span>'+shd(sr.sh)+'<small>꿈조각</small></span></section>'+
  (S.end?'<p class="rfdl'+(S.over?' over':'')+'">'+hjI('time')+(S.over?'이번 시즌이 끝났어요. 다음 시즌을 준비하고 있어요.':'시즌 '+S.n+'은 <b>'+S.endT+'</b>까지예요 · '+S.left+' 남음 · 다음 규칙은 무작위로 정해져요')+'</p>':'')+'<nav class="rfsub">'+[['go','도전하기','moon'],['rank','주간 랭킹','cup'],['shop','꿈조각 상점','shop']].map(t=>'<button data-rf="sub" data-v="'+t[0]+'" class="'+(LB.sub===t[0]?'on':'')+'"><span>'+hjI(t[2])+t[1]+'</span></button>').join('')+'</nav>';
 if(LB.sub==='rank')return h+rankHtml(sr,wl);if(LB.sub==='shop')return h+shopHtml(sr,S);
 return h+'<div class="rfgrid"><section class="card rfpk"><h2>이번 시즌 규칙</h2><ul class="rfru">'+Z.d.map(x=>'<li>'+x+'</li>').join('')+'</ul>'+(k==='mut'?'<div class="rfmu">'+Object.entries(MUT).map(([q,m])=>'<div style="--mc:'+m.c+'">'+hjI('mt_'+q,'mti')+'<b>'+m.n+'</b><small>'+m.d+'</small></div>').join('')+'</div>':'')+
  (k==='mis'?'<div class="rfmc">'+hjI('chest','mcc')+[3,4,5,6].map(n=>'<span><b>'+n+'마리</b>환수코인 '+MISC[n]+'</span>').join('')+'</div>':'')+'<h3 class="rfh3">점수와 보상</h3><div class="rfsc"><span>이긴 라운드<b>'+SCO.w+'점</b></span><span>처치<b>'+SCO.k+'점</b></span><span>환수 단계<b>'+SCO.st+'점</b></span><span>끝까지 돌파<b>'+A.fmt(SCO.end)+'점</b></span></div><p class="muted">점수 '+SCO.sh+'점마다 꿈조각 1개를 받아요. 도중에 져도 간 만큼 받고, 처치한 환수는 지역 도감에 쌓여요. 환수 성장·장비·알은 가져오지 못해요.</p></section>'+
  '<section class="card rfgo">'+cnt('매일 오전 6시에 다시 채워져요',T.dr,T.drMax,T.dit)+btn('go',S.over&&!A.test()?'다음 시즌 준비 중':'꿈속으로 들어가기','dream','',T.dall<=0||S.over&&!A.test())+'<p class="rfwhy">'+(k==='egg'?'함께할 알을 골라 들어가요.':k==='one'?'함께할 속성을 골라 들어가요.':'무작위 유체 1마리와 함께해요.')+'</p><div class="rfrec"><span>이번 주 최고 점수</span><b>'+A.fmt(sr.wb||0)+'점</b><span>시즌 최고 점수</span><b>'+A.fmt(sr.sb||0)+'점</b></div>'+rec(rf.dbest,rf.druns,rf.dclr).replace('<div class="rfrec">','<div class="rfrec nb">')+'</section></div>'+
  (A.test()?'<section class="card rfts"><h2>규칙 미리 해 보기 <small>테스트 모드에서만 보여요</small></h2><div class="rfrl">'+Object.keys(SEA).map(q=>'<button data-rf="rule" data-v="'+q+'" class="'+(q===k?'on':'')+'" style="--c:'+SEA[q].c+'"><img src="'+evI(SEA[q].v)+'" alt="" loading="lazy">'+hjI('ru_'+q,'rui')+'<b>'+SEA[q].n+'</b><small>'+SEA[q].s+'</small></button>').join('')+'</div></section>':'');}
/* 단상: 그림 속 받침대 위(가운데·왼쪽·오른쪽)에 1~3위 환수가 서요 */
const POD=[[69.6,45.5],[52.4,62],[86.9,62]];
function rankHtml(sr,wl){const K=A.rank(LB.rk),L=K&&K.list,pt=(x,c)=>A.FORMS[x.no]?ptI(x.no,c):'';return '<section class="hjrk"><div class="hjpod"><div class="in"><img src="'+hj('podium')+'" alt="">'+(L||[]).slice(0,3).map((x,i)=>'<span class="p'+i+'" style="left:'+POD[i][0]+'%;top:'+POD[i][1]+'%">'+pt(x)+'</span>').join('')+'</div><header><h2>주간 랭킹</h2><p>'+(LB.rk==='cur'?hjI('time')+wl+' 뒤 초기화':'지난주 결과')+'</p></header></div>'+
 '<div class="rfrt">'+[['cur','이번 주'],['prev','지난주']].map(t=>'<button data-rf="rk" data-v="'+t[0]+'" class="'+(LB.rk===t[0]?'on':'')+'"><span>'+t[1]+'</span></button>').join('')+'</div><p class="hjnote">한 판에서 얻은 가장 높은 점수로 겨뤄요. 매주 일요일 오전 6시에 초기화돼요.</p>'+
 (!L?'<p class="rfno">불러오는 중…</p>':K.err?'<p class="rfno">순위를 불러오지 못했어요.</p>':!L.length?'<p class="rfno">아직 기록이 없어요. 첫 번째 주인공이 되어 보세요!</p>':'<ol>'+L.map((x,i)=>'<li class="r'+(i<3?i+1:0)+(x.uid===A.uid()?' me':'')+'"><em'+(i<3?' style="background-image:url('+hj('md'+(i+1))+')"':'')+'>'+(i+1)+'</em><span class="pf"'+(i<3?' style="background-image:url('+hj('fr'+(i+1))+')"':'')+'>'+pt(x)+'</span><span class="nm"><b>'+A.esc(x.nick||'?')+'</b><small>'+x.w+'라운드 · 처치 '+x.k+' · 단계 합 '+x.ts+(x.end?' · 끝까지 돌파':'')+'</small></span><strong>'+A.fmt(x.score)+'</strong></li>').join('')+'</ol>')+'</section>'+A.spNote();}
const BF='<i class="bf"></i>';
const ICN={skin:'moon',big:'box',ki:'pouch',coin:'shards'};
function shopHtml(sr,S){const L=A.seaShop(),C=t=>L.filter(z=>(z.g||'etc')===t),card=z=>{const l=z.lim?z.lim-(sr.by[z.id]||0):99,ow=z.own&&z.own(),no=z.demo||ow||l<=0||sr.sh<z.c;return '<div class="hjc '+(z.g||'etc')+(ow?' own':'')+(z.demo?' demo':'')+'">'+(z.demo?'<em>'+(z.demo===2?'그림 준비 중':'예시')+'</em>':'')+'<span class="pic"><img class="px" src="'+z.i+'" alt=""></span><b>'+z.n+'</b><small>'+z.d+(z.lim&&!z.demo?(z.d?' · ':'')+'남은 횟수 '+Math.max(0,l):'')+'</small><button data-rf="sbuy" data-v="'+z.id+'"'+(no?' disabled':'')+'><span>'+(ow?'보유 중':shd(z.c))+'</span></button></div>';},sec=(t,n,d)=>{const l=C(t);return l.length?'<h3>'+(ICN[t]?hjI(ICN[t]):'')+n+'<small>'+d+'</small></h3><div class="hjg '+t+'">'+l.map(card).join('')+'</div>':'';};
 return '<section class="hjs"><div class="hjsky">'+BF+BF+BF+'</div><header><div class="sign"><h2>호접몽 상점</h2></div><p>나비가 된 꿈인가, 꿈을 꾸는 나비인가</p><div class="have">'+shd(sr.sh)+'<small>가진 꿈조각</small></div></header>'+'<p class="hjdl">'+hjI('time')+'<b>'+A.shopEnd().n+'</b>에 새 상점으로 바뀌어요</p>'+sec('skin','나비의 옷','도깨비 7종 스킨')+sec('big','꿈속의 물건','한 번씩만 살 수 있어요')+sec('egg','차원의 알','한 달에 2개')+sec('ki','기운','종류마다 한 달 10번')+sec('coin','환수코인','')+sec('etc','꿈결 진열대','')+'<footer>상점이 바뀌면 산 횟수가 처음으로 돌아가고, 남은 꿈조각은 저절로 환수코인으로 바뀌어요.'+'</footer></section>';}
/* 들어갈 때 고르기 (속성 · 알) */
function pickHtml(E,k){const eg=k==='egg',L=eg?SEGG.filter(z=>A.ITEMS[z]):SEL;return '<div class="rfpk2"><h2>'+(eg?'어떤 알과 함께할까요?':'어떤 속성으로 갈까요?')+'</h2><div>'+L.map(z=>'<button data-rf="dgo" data-v="'+z+'">'+(eg?'<img class="px" src="'+A.ITEMS[z].img+'" alt=""><b>'+A.esc(A.ITEMS[z].n)+'</b>':'<img class="px" src="'+kiI(E.gOf(z))+'" alt="">'+elT(z))+'</button>').join('')+'</div><button class="rfx" data-rf="dno">돌아가기</button></div>';}
function dgo(v){const k=seaK();LB.ov&&LB.ov.remove();LB.ov=null;if(V)return;if(!A.startDream())return;CX=null;const E=core(),rl={k};if(k==='egg')rl.egg=v;if(k==='one')rl.el=v;const p=Object.assign({born:1},E.dreamPet(0,rl)),R=E.start([p],A.rf().dex||{},Math.floor(Math.random()*4294967296),1,rl);A.SFX.play('mystic');A.toast('꿈속에서 '+nm(p.no)+'와(과) 함께해요!');open(R);}
/* 뱃지 */
function bdg(k,g,cls){return '<div class="rfbgd g'+g+' '+(cls||'')+'"><img class="em" src="'+im('bd_'+k)+'" alt="">'+(g?'<img class="fr" src="'+im('bf_'+g)+'" alt="">':'')+'</div>';}
const BN=['','동','은','금'];
function bdgHtml(E,D){const B=E.badges(D),Z=zones(),c=g=>Z.filter(k=>(B[k]||0)>=g).length,rf=A.rf(),cl=rf.bc||{};
 return '<section class="card rfdx"><h2>차원 뱃지 <small>'+c(1)+' / '+Z.length+'</small></h2><p class="muted">지역 도감을 25% 채우면 동, 60% 채우면 은, 모두 채우면 금 뱃지가 돼요.</p><div class="rfbs"><span class="g1">동 이상 <b>'+c(1)+'</b></span><span class="g2">은 이상 <b>'+c(2)+'</b></span><span class="g3">금 <b>'+c(3)+'</b></span></div><div class="rfml">'+A.miles().map((m,i)=>{const n=c(m.g),ok=n>=m.n,done=cl[m.id],egg=m.egg&&!A.eggOn();return '<div class="'+(done?'done':ok?'ok':'')+'"><b>'+BN[m.g]+(m.g<3?' 이상':'')+' '+m.n+'개</b><span>'+[m.t?'칭호 「'+m.t+'」':'',m.coin?'환수코인 '+m.coin:'',m.egg?'차원의 알 '+m.egg+'개':''].filter(Boolean).join(' · ')+'</span><u><s style="width:'+Math.min(100,n/m.n*100)+'%"></s></u>'+(done?'<em>받았어요</em>':ok?(egg?'<em>차원의 알이 공개되면 받을 수 있어요</em>':'<button class="btn teal sm" data-rf="mile" data-i="'+m.id+'">받기</button>'):'<em>'+n+' / '+m.n+'</em>')+'</div>';}).join('')+'</div><div class="rfbl">'+Z.map(k=>{const [p,m]=E.dexPt(D,k),g=B[k]||0,mi=k[0]==='m'?+k.slice(1):6;return '<button data-rf="zone" data-v="'+k+'" data-t="dex">'+bdg(k,g)+'<b>'+A.esc(D[k]||k==='m0'?zName(mi,k[0]==='m'?'':k):'???')+'</b><small>'+(g?BN[g]+' · ':'')+Math.floor(p/m*100)+'%</small></button>';}).join('')+'</div></section>';}
function howHtml(C){const R=[['nd_norm','20라운드마다 새 지역','5·13라운드는 정예 무리, 17라운드는 정예 대장 무리, 10·20라운드는 보스가 나와요. 20라운드 지역 보스를 이기면 모두 되살아나고 체력이 가득 차요. 그 사이에는 회복약과 부활초로 버텨야 해요.'],['cd2','이길 때마다 보상 하나','보상 카드 중 하나를 공짜로 골라요. 차원화폐로 상점에서 회복약과 부활초를 살 수 있어요.'],['ki','기운을 모아 진화','쓰러뜨린 환수가 기운을 떨어뜨려요. 만렙이 되면 모은 기운으로 진화해요. 지역마다 자랄 수 있는 단계가 있어요. (첫 지역 3단계, 지역을 넘을 때마다 +1)'],['bg_land','보스가 품은 알','보스에게서 드물게 알이 나와요. 고르면 그 자리에서 새 동료가 돼요 (최대 6마리).'],['pouch1','뜻밖의 만남','라운드 사이에 보물상자, 도전자, 샘터 같은 만남이 찾아와요. 무엇을 고르느냐에 따라 결과가 달라져요.'],['nd_rare','환수 등급','일반·드묾·희귀·초희귀·전설 순으로 만나기 어렵고, 귀할수록 강하고 기운을 많이 떨어뜨려요. 차원 폭풍이 불면 귀한 환수가 더 자주 나와요.'],['ticket','돌아올 때','일반은 하루 '+C.nDay+'번이에요. 환수는 '+C.capSt+'단계까지, 마지막 보스를 이기면 한 마리는 '+C.capBoss+'단계까지 자란 모습으로 돌아와요. 차원화폐와 틈에서 얻은 아이템은 사라져요.'],['nd_norm','동료 모으기','유체 1마리로 시작해요. 첫 지역의 10라운드 보스와 지역 보스는 알을 꼭 하나씩 줘요. 그 뒤로는 보스를 이기면 가끔 알이 나오고, 동료는 6마리까지예요. 장비와 호감도 효과는 틈 안에서 쓰이지 않아요.'],['clear','지역 도감','같은 지역에서 환수를 여러 번 쓰러뜨리면 도감이 채워지고, 틈 안에서만 힘이 되고 뱃지도 얻어요. 환몽경계(하루 '+C.dDay+'번)는 도감을 채우고 꿈조각을 모으는 곳이에요.']];
 return '<section class="card rfhow">'+R.map(r=>'<div><img src="'+im(r[0])+'" alt=""><p><b>'+r[1]+'</b><small>'+r[2]+'</small></p></div>').join('')+'</section>';}
const effT=e=>Object.entries(e).map(([k,v])=>(k==='all'?'모든 환수 피해':k==='hp'?'모든 환수 체력':(A.elName(k)+' 환수 피해'))+' +'+(Math.round(v*10)/10)+'%').join(' · ');
function zones(){return RM.map((m,i)=>m[3]==='r'?null:'m'+i).filter(Boolean).concat(Object.keys(RG));}
function dexHtml(E,D){const sum=E.dexSum(D);if(LB.zone){const k=LB.zone,o=E.dexGet(D,k),L=E.zoneList(k),[p,m]=E.dexPt(D,k),mi=k[0]==='m'?+k.slice(1):6,sr=k[0]==='m'?'':k;
  return '<section class="card rfdx"><button class="btn soft sm" data-rf="zone" data-v="">← 지역 목록</button><h2>'+A.esc(zName(mi,sr))+' <small>'+p+' / '+m+'</small></h2><p class="muted">다 채우면 '+effT(E.dexEff(k))+'</p><div class="rfds">'+L.map((no,i)=>[no,i]).sort((a,b)=>{const x=E.zoneRole(k,a[1]),y=E.zoneRole(k,b[1]);return(x[1]==='b')-(y[1]==='b')||x[0]-y[0];}).map(([no,i])=>{if(!E.pub(no))return '';const r=E.zoneRole(k,i),c=o[no]||0,T=E.dexT(k,i),g=T.filter(t=>c>=t).length;return '<div class="g'+g+'">'+ptI(no,c?'':'rfsil')+'<b>'+(c?nm(no):'???')+'</b><small>'+trT(+r[0])+(CDN[r[1]]?' '+CDN[r[1]]:'')+'</small><span>'+(g>=3?'완료':c+' / '+T[g])+'</span></div>';}).join('')+'</div></section>';}
 return '<section class="card rfdx"><h2>지역 도감</h2><p class="muted">지금 효과: '+(Object.keys(sum).length?effT(sum):'아직 없어요')+' <small>(차원의 틈 안에서만)</small></p><div class="rfzl">'+zones().map(k=>{const [p,m]=E.dexPt(D,k),mi=k[0]==='m'?+k.slice(1):6,sr=k[0]==='m'?'':k,seen=!!D[k];return '<button data-rf="zone" data-v="'+k+'"><i style="background-image:url('+zBg(mi,sr)+')" class="'+(seen?'':'dim')+'"></i><b>'+A.esc(seen||k==='m0'?zName(mi,sr):'가 보지 못한 지역')+'</b><u><s style="width:'+p/m*100+'%"></s></u><small>'+p+' / '+m+'</small></button>';}).join('')+'</div></section>';}

/* ----- 싸움 화면 ----- */
function open(R){close();const w=document.createElement('div');w.id='rfw';V={R,E:core(),w,tok:0,sp:Math.min(3,Math.max(1,+(store('hs_rf_sp')||1))),sw:store('hs_rf_sw')!=='0',ap:store('hs_rf_ap')==='1',pn:null,hold:0,seen:{},fresh:1};
 w.innerHTML='<header class="rft"><div class="rfz">'+(R.dream?'<em class="drm">'+(SEA[R.rl.k]?SEA[R.rl.k].n:'환몽')+(R.rl.el?' · '+A.elName(R.rl.el):'')+'</em>':'')+'<img id="rfDay" alt=""><img id="rfWx" alt=""><b id="rfZn"></b><small id="rfRn"></small></div><div class="rfm"><img src="'+im('coin')+'" alt="차원화폐"><b id="rfMn"></b></div><div class="rfsp"><button data-rf="sp" data-v="1">×1</button><button data-rf="sp" data-v="2">×2</button><button data-rf="sp" data-v="3">×3</button></div><button class="rftg" data-rf="sw">자동 교체</button><button class="rftg" data-rf="ap">자동 진행</button><button class="rfq" data-rf="quit">나가기</button></header><div class="rfpip" id="rfPp"></div>'+(R.ms?'<div class="rfms" id="rfMi"></div>':'')+
  '<div class="rfs" id="rfS"><div class="rfbg" id="rfBg"></div><div class="rfwx" id="rfFxw"></div><div class="rfpl me" id="rfP0"></div><div class="rfpl op" id="rfP1"></div><div id="rfPets"></div><div id="abfx"></div><button class="rfapb" data-rf="app" id="rfAb" aria-expanded="false"></button><aside class="rfap" id="rfAp" hidden></aside><div class="rfban" id="rfBn"></div></div>'+
  '<footer class="rfb"><div class="rfmsg" id="rfMs"></div><div class="rfteam" id="rfTm"></div><div class="rfki" id="rfKi"></div></footer><div class="rfov" id="rfOv"></div>';
 document.body.appendChild(w);document.documentElement.classList.add('exon');draw();run();}
function close(){if(V){V.tok++;V.w.remove();V=null;document.documentElement.classList.remove('exon');}}
const E_=id=>document.getElementById(id);
const hpC=w=>w>.5?'#4fc46a':w>.2?'#f0b429':'#e5484d';
function draw(){const R=V.R,E=V.E,mi=R.m;E_('rfDay').src=im(R.day?'day':'night');E_('rfDay').alt=R.day?'낮':'밤';E_('rfWx').src=im(R.wx);E_('rfWx').alt=WX[R.wx][0];E_('rfWx').title=WX[R.wx][0]+Object.entries(WXE[R.wx]).map(([k,v])=>' · '+A.elName(k)+' 피해 ×'+v).join('');
 E_('rfZn').textContent=zName(mi,R.sr);E_('rfRn').textContent=R.n+'번째 지역 · '+R.r+'라운드';
 const u='url("'+zBg(mi,R.sr)+'")',b=E_('rfBg');if(b.dataset.u!==u){b.dataset.u=u;b.style.backgroundImage=u;}b.classList.toggle('nt',!R.day);E_('rfFxw').className='rfwx w_'+R.wx;weather();
 let h='';for(let i=1;i<=20;i++){const k=i===20?'map':i===10?'b10':i===17?'cap':i===5||i===13?'elite':'n';h+='<i class="'+(i<R.r?'dn':i===R.r?'cu':'')+(k!=='n'?' sp':'')+'" title="'+i+'라운드'+(KDN[k]?' · '+KDN[k]:'')+'">'+(k!=='n'?'<img src="'+im('bg_'+KDB[k])+'" alt="'+KDN[k]+'">':'')+'</i>';}E_('rfPp').innerHTML=h;
 QA('[data-rf=sp]',V.w).forEach(x=>x.classList.toggle('on',+x.dataset.v===V.sp));Q('[data-rf=sw]',V.w).classList.toggle('on',V.sw);Q('[data-rf=ap]',V.w).classList.toggle('on',V.ap);
 team();appear();}
/* ----- 출현 창 (처음엔 접혀 있음) ----- */
function seen(k){const E=V.E,o=E.dexGet(A.rf().dex||{},k),n=V.R.dex[k]||{};return no=>(o[no]||0)+(n[no]||0);}
const pct=p=>p>=.0995?Math.round(p*100)+'%':p>=.00995?(p*100).toFixed(1)+'%':(p*100).toFixed(2)+'%';
function appear(){const R=V.R,E=V.E,ek=E.kind(R)==='elite'||E.kind(R)==='cap'?E.kind(R):'n',b=E_('rfAb'),e=E_('rfAp');if(!b)return;const k=E.zone(R),L=E.zoneList(k),c=seen(k),P=L.map((no,i)=>[no,i]).filter(z=>E.pub(z[0])),met=P.filter(z=>c(z[0])>0).length;b.innerHTML='<img src="'+ic('app')+'" alt="">출현 <small>'+met+'/'+P.length+'</small>';b.setAttribute('aria-expanded',V.app?'true':'false');b.classList.toggle('on',!!V.app);e.hidden=!V.app;if(!V.app)return;
 const G=[['-','항상','',1,R.day,R.wx],['d','낮','day',R.day,1,R.wx],['n','밤','night',!R.day,0,R.wx]],W={};P.forEach(z=>{if(E.zoneRole(k,z[1])[1]==='w'){const w=E.wxOf(R,z[1]),q=w.includes(R.wx)?R.wx:w[0],id=w.slice().sort().join();(W[id]=W[id]||{w,q,on:w.includes(R.wx),l:[]}).l.push(z);}});
 const cell=(z,rt,on)=>{const [no,i]=z,n=c(no),t=+E.zoneRole(k,i)[0],T=E.dexT(k,i),g=T.filter(x=>n>=x).length;return '<button data-rf="apx" data-i="'+i+'" class="k'+t+(on?'':' off')+(V.apx===i?' sel':'')+'" aria-label="'+(n?nm(no):'아직 못 만난 환수')+'">'+ptI(no,n?'':'rfsil')+(g?'<i class="g'+g+'"></i>':'')+'<b>'+pct(rt||0)+'</b></button>';},sec=(t,ic,on,l,rt,sp)=>l.length?'<div class="gp'+(on?'':' off')+'"><h4>'+(ic?'<img src="'+im(ic)+'" alt="">':'')+t+(sp?'<small>'+sp+'</small>':'')+(on&&ic?'<em>지금</em>':'')+'</h4><div>'+l.sort((a,b)=>E.zoneRole(k,a[1])[0]-E.zoneRole(k,b[1])[0]).map(z=>cell(z,rt[z[1]],on)).join('')+'</div></div>':'';
 let h='<header><b>출현</b><span>'+A.esc(zName(R.m,R.sr))+'</span><em>'+met+' / '+P.length+'</em><button data-rf="app" aria-label="출현 창 닫기">✕</button></header>';const x=V.apx!=null&&L[V.apx]!=null?V.apx:null;
 if(x!=null){const no=L[x],n=c(no),r=E.zoneRole(k,x),T=E.dexT(k,x),g=T.filter(q=>n>=q).length,cd=r[1]==='w'?E.wxOf(R,x).map(w=>WX[w][0]).join('·')+' 날씨':r[1]==='b'?'10·20라운드 보스':CDN[r[1]]||'언제나';h+='<div class="dt">'+ptI(no,n?'':'rfsil')+'<div><b>'+(n?nm(no):'아직 못 만난 환수')+'</b>'+trT(+r[0])+(n?elT(A.ELOF[no]):'')+'<small>'+cd+'</small><small>'+(n?'처치 '+n+(g<3?' / '+T[g]:' · 도감 완료'):'만나서 이기면 모습이 드러나요')+'</small></div></div>';}
 G.forEach(z=>{h+=sec(z[1],z[2],z[3],P.filter(p=>E.zoneRole(k,p[1])[1]===z[0]),E.rates(R,ek,z[4],z[5]));});
 Object.values(W).forEach(w=>{h+=sec(w.w.map(q=>WX[q][0]).join('·'),w.q,w.on,w.l,E.rates(R,ek,R.day,w.q));});
 h+=sec('차원 폭풍','storm',R.wx==='storm',P.filter(p=>E.zoneRole(k,p[1])[1]==='s'),E.rates(R,ek,R.day,'storm'));
 const bn=R.r<=10?'b10':'map';h+=sec(bn==='b10'?'10라운드 보스':'지역 보스','bg_'+(bn==='b10'?'boss':'land'),E.isBoss(R),P.filter(p=>E.zoneRole(k,p[1])[1]==='b'),E.rates(R,bn,R.day,R.wx));
 const y=e.scrollTop;e.innerHTML=h+'<p>'+(ek==='n'?'정예 무리도 같은 확률로 나와요. 대신 능력치가 정예예요.':'보통 라운드와 같은 확률이에요 (한 마리마다 · 모두 3마리).')+'</p>';e.scrollTop=y;}
function team(){team0();arrows();mission();}
/* 미션의 악마: 흑백 초상 6칸 → 만들면 불이 켜져요 */
function msTiles(L){return L.map(z=>'<div class="'+(z.ok?'lit':'')+'"><span style="background-image:url('+hj(z.ok?'sl1':'sl0')+')">'+ptI(z.no)+'<i>'+A.FORMS[z.no].st+'</i></span><b>'+nm(z.no)+'</b></div>').join('');}
function mission(){const R=V.R,e=E_('rfMi');if(!e||!R.ms)return;const n=V.E.misN(R),c=MISC[n];e.innerHTML=hjI('devil','dv')+'<h4>미션 <b>'+n+'/6</b><small>'+(c?'코인 '+c:'3마리부터 보상')+'</small></h4>'+msTiles(R.ms);if(R.msN){const no=R.msN;R.msN=0;A.SFX.play('fanfare');A.toast('미션 달성! '+A.NAMES[no]+' ('+n+'/6)');const i=R.ms.findIndex(z=>z.no===no),d=e.querySelectorAll('div')[i];if(d){d.classList.add('new');const x=document.createElement('u');x.className='fxo';d.appendChild(x);setTimeout(()=>x.remove(),1300);}}}
function team0(){const R=V.R,E=V.E;E_('rfMn').textContent=A.fmt(R.money);
 E_('rfTm').innerHTML=R.team.map((q,i)=>{const mx=A.maxLv(q.st),ev=E.evoOpt(R,q).length>0,ful=q.lv>=mx,fin=E.isFinal(q);return '<div class="rfmb'+(i===R.act&&R.ph==='fight'&&R.kd!=='cap'?' on':'')+(q.hp<=0?' ko':'')+(ev?' ev':'')+(R.nx===i?' nx':'')+(q.mt?' mt':'')+'"'+(q.mt?' style="--mc:'+MUT[q.mt].c+'"':'')+'>'+(R.nx===i?'<i class="nxb">다음 출전</i>':'')+'<button data-rf="mb" data-i="'+i+'">'+ptI(q.no)+'<span><b>'+nm(q.no)+'</b><small>'+q.st+'단계 · Lv '+q.lv+(ful?' <em>'+(fin?'최종':q.st>=E.stCap(R)?'다음 지역에 진화':'만렙')+'</em>':'/'+mx)+'</small><u><s style="width:'+q.hp*100+'%;background:'+hpC(q.hp)+'"></s></u><u class="x"><s style="width:'+(ful?100:q.x*100)+'%"></s></u></span></button>'+(ev?'<button class="evb" data-rf="evo" data-i="'+i+'">진화</button>':'')+'</div>';}).join('');
 const nd={};R.team.forEach(q=>{if(E.isFinal(q))return;const c=E.cost(q);String(A.ELOF[q.no]).split('|').map(E.gOf).filter(Boolean).forEach(g=>{nd[g]=Math.max(nd[g]||0,c);});});
 const pm=[];const P=(k,i,t)=>{if(R.pm[k])pm.push('<span title="'+t+'"><img src="'+i+'" alt="'+t+'">×'+R.pm[k]+'</span>');};P('atk',ICO.claw,'맹수의 발톱');P('atk2',ic('claw2'),'신수의 발톱');P('def',ICO.shell,'거북 등껍질');P('hp',im('fruit'),'생명의 열매');P('moss',im('moss'),'샘물 이끼');P('xp',ic('amuX'),'깨달음의 부적');P('gold',ic('amuG'),'재물의 부적');P('thread',im('thread'),'마지막 실');P('card',im('fan'),'넉넉한 손');Object.keys(IT).filter(k=>IT[k].el).forEach(k=>P(k,itI(k),IT[k].n+' (피해 +'+3*(R.pm[k]||0)+'%)'));
 if(R.bf.atk>0)pm.push('<span title="투지의 향">투지 '+R.bf.atk+'</span>');if(R.bf.def>0)pm.push('<span title="수호의 향">수호 '+R.bf.def+'</span>');
 E_('rfKi').innerHTML=KIS.map(g=>'<span class="'+(nd[g]&&R.bag[g]>=nd[g]?'fl':'')+'"><img class="px" src="'+kiI(g)+'" alt="'+KIN[g]+'">'+R.bag[g]+(nd[g]?'<small>/'+nd[g]+'</small>':'')+'</span>').join('')+(pm.length?'<b></b>'+pm.join(''):'');}
/* ----- 날씨: 작은 캔버스에 도트 알갱이를 하나씩 움직여요 (PC의 '애니메이션 끄기'와 상관없이 움직임) ----- */
function weather(){const box=E_('rfFxw');if(!box||V.wxc)return;const c=V.wxc=document.createElement('canvas'),me=V,g=c.getContext('2d');box.appendChild(c);let P=[],kd='',W=0,H=0,S=3,t0=0,fl=0,nf=90;const rd=(a,b)=>a+Math.random()*(b-a);
 const mk=(top)=>{const z=Math.random();/* z: 0 멀리 · 1 가까이 */const o={z,x:rd(-20,W+20),y:top?rd(-30,-2):rd(-30,H)};if(kd==='rain'||kd==='storm'){o.v=5.5+z*5;o.l=Math.round(5+z*9);o.g=rd(H*.66,H*1.02);}else if(kd==='snow'){o.v=.28+z*.75;o.p=rd(0,6.3);o.w=rd(.012,.03);o.s=z>.9?3:z>.45?2:1;}else if(kd==='wind'){o.v=2.2+z*3.4;o.y=rd(0,H);o.leaf=Math.random()<.5;o.l=rd(10,34);o.p=rd(0,6.3);if(top)o.x=rd(-60,-5);}else if(kd==='fog'){o.v=.10+z*.22;o.y=rd(H*.35,H*.95);o.rx=rd(W*.18,W*.4);o.ry=o.rx*rd(.1,.17);if(top)o.x=-o.rx;}return o;};
 const num=()=>({rain:W*H/240,storm:W*H/330,snow:W*H/170,wind:W*H/1000,fog:14}[kd]||0);
 const loop=t=>{if(!V||V!==me||!c.isConnected)return;requestAnimationFrame(loop);if(document.hidden||t-t0<31)return;const dt=Math.min(3,(t-t0)/33);t0=t;const k=V.R.wx,w=Math.max(1,Math.round(box.clientWidth/S)),h=Math.max(1,Math.round(box.clientHeight/S));
  if(w!==W||h!==H||k!==kd){W=c.width=w;H=c.height=h;kd=k;P=[];const n=Math.min(900,Math.round(num()));for(let i=0;i<n;i++)P.push(mk(0));}
  g.clearRect(0,0,W,H);if(!P.length)return;
  if(kd==='rain'||kd==='storm'){const col=kd==='rain'?'205,228,255':'214,170,255';for(let i=0;i<P.length;i++){const o=P[i];if(o.hit!=null){o.hit+=dt;const q=Math.floor(o.hit/2);if(q>2){P[i]=mk(1);continue;}g.fillStyle='rgba('+col+','+(.85-q*.25)+')';const x=Math.round(o.x),y=Math.round(o.g);if(q===0)g.fillRect(x-1,y,3,1);else{g.fillRect(x-1-q,y-q,1,1);g.fillRect(x+1+q,y-q,1,1);g.fillRect(x-q,y,1+q*2,1);}continue;}
    o.y+=o.v*dt;o.x-=o.v*.22*dt;if(o.y>=o.g){o.hit=0;continue;}g.fillStyle='rgba('+col+','+(.38+o.z*.5)+')';const x=Math.round(o.x),y=Math.round(o.y),n=o.l;for(let j=0;j<n;j+=4)g.fillRect(x+Math.round(j*.22),y-j,o.z>.8?2:1,-Math.min(4,n-j));}
   if(kd==='storm'){if((nf-=dt)<0){fl=6;nf=rd(110,260);}if(fl>0){fl-=dt;g.fillStyle='rgba(220,190,255,'+Math.max(0,fl/6*.34)+')';g.fillRect(0,0,W,H);if(fl>3){g.fillStyle='rgba(255,245,255,.95)';let x=W*(.3+(nf%40)/100),y=0;while(y<H*.55){const n=3+Math.floor(Math.random()*5);g.fillRect(Math.round(x),y,2,n);y+=n;x+=rd(-5,5);}}}}}
  else if(kd==='snow'){for(let i=0;i<P.length;i++){const o=P[i];o.p+=o.w*dt*2;o.y+=o.v*dt;o.x+=(Math.sin(o.p)*.35+.16)*dt;if(o.y>H+3)P[i]=mk(1);if(o.x>W+4)o.x=-3;const x=Math.round(o.x),y=Math.round(o.y);g.fillStyle='rgba(70,100,160,.45)';if(o.s>1)g.fillRect(x,y+1,o.s,o.s);g.fillStyle='rgba(255,255,255,'+(.72+o.z*.28)+')';if(o.s===3){g.fillRect(x+1,y-1,1,5);g.fillRect(x-1,y+1,5,1);g.fillRect(x,y,3,3);}else g.fillRect(x,y,o.s,o.s);}}
  else if(kd==='wind'){for(let i=0;i<P.length;i++){const o=P[i];o.p+=.12*dt;o.x+=o.v*dt*(o.leaf?.6:1);if(o.x-40>W)P[i]=mk(1);const x=Math.round(o.x),y=Math.round(o.y+Math.sin(o.p*(o.leaf?1:.3))*(o.leaf?6:2));if(o.leaf){g.fillStyle=o.z>.5?'#e8a03c':'#8fc45a';const f=Math.sin(o.p*2)>0;g.fillRect(x,y,f?4:3,2);g.fillRect(x+1,y-1,2,f?1:4);}else{g.fillStyle='rgba(255,255,255,'+(.22+o.z*.4)+')';g.fillRect(x-Math.round(o.l),y,Math.round(o.l),1);}}}
  else if(kd==='fog'){for(let i=0;i<P.length;i++){const o=P[i];o.x+=o.v*dt;if(o.x-o.rx>W)P[i]=mk(1);const q=g.createRadialGradient(0,0,0,0,0,1);q.addColorStop(0,'rgba(238,243,252,.30)');q.addColorStop(1,'rgba(238,243,252,0)');g.save();g.translate(o.x,o.y);g.scale(o.rx,o.ry);g.fillStyle=q;g.beginPath();g.arc(0,0,1,0,6.3);g.fill();g.restore();}}};
 requestAnimationFrame(loop);}
/* 자리: 배경의 땅(그림 높이 78%)에 발을 맞춰요 */
function geo(){const s=E_('rfS'),w=s.clientWidth,h=s.clientHeight,sc=Math.max(w/1600,h/900);return{w,h,y:h-198*sc,sc};}
function place(){const R=V.R;if(!E_('rfPets'))return;const g=geo(),cap=R.kd==='cap',base=Math.min(g.w*(cap?.2:.34),g.h*(cap?.3:.44),300);
 QA('#rfPets>div',V.w).forEach(d=>{const n=+d.dataset.n,sd=+d.dataset.s,big=d.dataset.big==='1',z=base*(big?1.35:1);let x=cap?[.37,.22,.09][n]:.27,y=g.y+(cap?[0,.035,-.02][n]*g.h:0);if(sd)x=1-x;d.style.cssText='left:'+x*(g.w-(V.app&&innerWidth>=1000?330:0))+'px;top:'+y+'px;width:'+z+'px;height:'+z+'px;z-index:'+(cap?2+[1,2,0][n]:2)+(d.dataset.mc?';--mc:'+d.dataset.mc:'');});}
function pets(){const R=V.R,E=V.E,cap=R.kd==='cap',box=E_('rfPets');let h='';const mine=cap?E.alive(R).slice(0,3):[R.act];V.line=mine;
 const one=(no,sd,n,id,big,hp,mt)=>'<div'+(mt?' class="mt" style="--mc:'+MUT[mt].c+'" data-mc="'+MUT[mt].c+'"':'')+' data-s="'+sd+'" data-n="'+n+'" data-big="'+(big?1:0)+'" id="'+id+'">'+(mt?'<span class="au"><i></i><i></i><i></i><i></i><i></i><i></i></span>':'')+'<img class="px'+(A.petFlip({no},sd?-1:1)?' fl':'')+'" src="'+A.img0(no)+'" alt="">'+(cap?'<u class="h"><s style="width:'+hp*100+'%;background:'+(sd?'#e0604a':hpC(hp))+'"></s></u>':'')+'</div>';
 mine.forEach((i,n)=>{h+=one(R.team[i].no,0,n,'rfM'+i,0,R.team[i].hp,R.team[i].mt);});
 (cap?R.foe.map((f,i)=>i):[R.fi]).forEach((i,n)=>{const f=R.foe[i];if(f.hp>0||!cap)h+=one(f.no,1,n,'rfF'+i,R.kd==='map'||R.kd==='b10',f.hp/f.mx,f.mt);});
 box.innerHTML=h;QA('img',box).forEach(foot);place();plates();}
/* 그림 아래 빈 칸만큼 내려서 발을 땅에 붙여요 */
const FT={};function foot(i){const k=i.getAttribute('src'),ap=()=>{if(FT[k])i.style.top=FT[k]*100+'%';};if(FT[k]!=null)return ap();const f=()=>{try{const c=document.createElement('canvas'),n=64;c.width=c.height=n;const g=c.getContext('2d',{willReadFrequently:true}),z=Math.min(n/i.naturalWidth,n/i.naturalHeight),w=i.naturalWidth*z,h=i.naturalHeight*z;g.drawImage(i,(n-w)/2,n-h,w,h);const d=g.getImageData(0,0,n,n).data;let y=n-1;for(;y>0;y--){let c=0;for(let x=0;x<n;x++)if(d[(y*n+x)*4+3]>90)c++;if(c>=3)break;}FT[k]=Math.min(.3,(n-1-y)/n);}catch(e){FT[k]=0;}ap();};if(i.complete&&i.naturalWidth)f();else i.addEventListener('load',f,{once:true});}
/* 전투력: 단계 대신 지금 실제로 싸우는 힘 (판에서 얻은 발톱·등껍질·향·도감 효과 포함) */
function myPw(q){const R=V.R,E=V.E,S=E.stat(R,q);S.atk*=E.mulA(R,S.el);S.hp/=E.mulD(R);return A.powerOf(S);}
const foePw=f=>A.powerOf(f.S);
function pwTag(me,fo){const k=fo/Math.max(1,me);return k>1.15?['hi','강해요']:k<.85?['lo','약해요']:['eq','비슷해요'];}
function plates(){arrows();const R=V.R,E=V.E,cap=R.kd==='cap',a=E_('rfP0'),b=E_('rfP1');if(cap){a.className='rfpl me off';b.className='rfpl op off';return;}
 const q=R.team[R.act],S=E.stat(R,q),f=R.foe[R.fi],left=R.foe.length>1?R.foe.filter(z=>z.hp>0).length:0;
 a.className='rfpl me';a.innerHTML='<div><b>'+nm(q.no)+'</b>'+elT(A.ELOF[q.no])+mtT(q.mt)+'</div><p class="pw">전투력 <b>'+A.fmt(myPw(q))+'</b></p><u><s style="width:'+q.hp*100+'%;background:'+hpC(q.hp)+'"></s></u><small>'+A.fmt(Math.ceil(q.hp*S.hp))+' / '+A.fmt(S.hp)+'</small>'+advHtml(E.advOf(S.el,f.S.el));
 const PT=pwTag(myPw(q),foePw(f));b.className='rfpl op k_'+R.kd+' t'+(f.tr||0);b.innerHTML=(KDB[R.kd]?'<img class="bd" src="'+im('bg_'+KDB[R.kd])+'" alt="'+KDN[R.kd]+'">':'')+'<div><b>'+nm(f.no)+'</b>'+elT(A.ELOF[f.no])+trT(f.tr||0)+mtT(f.mt)+'</div><p class="pw '+PT[0]+'">전투력 <b>'+A.fmt(foePw(f))+'</b><i>'+PT[1]+'</i></p><u><s style="width:'+f.hp/f.mx*100+'%;background:#e0604a"></s></u><small>'+A.fmt(Math.ceil(f.hp))+' / '+A.fmt(f.mx)+(left?' · 남은 상대 '+left:'')+'</small>';}
function bars(){const R=V.R;R.team.forEach((q,i)=>{const s=Q('#rfM'+i+' s',V.w);if(s){s.style.width=q.hp*100+'%';s.style.background=hpC(q.hp);}});R.foe.forEach((f,i)=>{const s=Q('#rfF'+i+' s',V.w);if(s)s.style.width=f.hp/f.mx*100+'%';});
 if(R.kd!=='cap'){const q=R.team[R.act],f=R.foe[R.fi],a=Q('#rfP0 s',V.w),b=Q('#rfP1 s',V.w);if(a){a.style.width=q.hp*100+'%';a.style.background=hpC(q.hp);const S=V.E.stat(R,q);Q('#rfP0>small',V.w).textContent=A.fmt(Math.ceil(q.hp*S.hp))+' / '+A.fmt(S.hp);}if(b){b.style.width=f.hp/f.mx*100+'%';E_('rfP1').lastChild.textContent=A.fmt(Math.ceil(f.hp))+' / '+A.fmt(f.mx);}}
 QA('.rfmb',V.w).forEach((d,i)=>{const s=Q('u s',d),q=R.team[i];if(s&&q){s.style.width=q.hp*100+'%';s.style.background=hpC(q.hp);d.classList.toggle('ko',q.hp<=0);}});}
/* 상성: 유리·불리·보통을 글자와 색과 배수로 */
function advHtml(av){const n=V.E.rl==='noel';return '<div class="rfadv '+(av>0?'up':av<0?'dn':'')+'"><b>'+(n?'상성 없음':av>0?'▲ 유리':av<0?'▼ 불리':'＝ 보통')+'</b><span>'+(n?'모든 공격 1.0배':av>0?'주는 피해 1.5배 · 받는 피해 0.8배':av<0?'주는 피해 0.8배 · 받는 피해 1.5배':'상성 차이 없음')+'</span></div>';}
function arrows(){const R=V.R,E=V.E,f=R.foe&&R.foe[E.foeNow(R)],on=f&&R.ph==='fight'&&E.rl!=='noel';QA('.rfmb',V.w).forEach((d,i)=>{let e=Q('.adv',d);const q=R.team[i],av=on&&q?E.advOf(A.ELOF[q.no],f.S.el):0;if(!av){if(e)e.remove();return;}if(!e){e=document.createElement('i');d.appendChild(e);}e.className='adv '+(av>0?'up':'dn');e.textContent=av>0?'▲ 유리':'▼ 불리';});}
const mtT=k=>k?'<em class="mtg" style="--mc:'+MUT[k].c+'" title="'+MUT[k].d+'">'+hjI('mt_'+k,'')+MUT[k].n+'</em>':'';
const msg=t=>{const e=E_('rfMs');if(e)e.innerHTML=t;};
function ban(h,c){const e=E_('rfBn');if(e){e.className='rfban'+(h?' on '+(c||''):'');e.innerHTML=h||'';}}
function num(t,x,c){const f=E_('rfS')&&Q('#abfx',V.w);if(!t||!f)return;const B=E_('rfS').getBoundingClientRect(),r=t.getBoundingClientRect(),n=document.createElement('div');n.className='abdmg '+(c||'');n.textContent=x;n.style.left=(r.left-B.left+r.width/2)+'px';n.style.top=(r.top-B.top+r.height*.1)+'px';f.appendChild(n);setTimeout(()=>n.remove(),1000);}
/* 화면이 가려지거나 창이 열려 있으면 시간이 멈춰요 */
const held=()=>document.hidden||V.pn||V.hold||(E_('layer')&&E_('layer').innerHTML);
function waiter(tok){return async ms=>{let t=ms;while(t>0){if(!V||V.tok!==tok)return false;const q=Math.min(50,Math.max(8,t/V.sp));await new Promise(r=>setTimeout(r,q));if(!V||V.tok!==tok)return false;if(!held())t-=q*V.sp;}while(V&&V.tok===tok&&held())await new Promise(r=>setTimeout(r,60));return !!V&&V.tok===tok;};}
/* 고를 때까지 기다리기 · 자동 진행이면 잠깐 보여 주고 고름 */
async function choose(tok,html,auto,ms){const ov=E_('rfOv');ov.className='rfov on';ov.innerHTML=html;ov.scrollTop=0;V.done=0;V.ms=0;while(V&&V.tok===tok&&!V.done){await new Promise(r=>setTimeout(r,50));if(!V||V.tok!==tok)return false;if(V.ap&&!held()){V.ms+=50*V.sp;if(V.ms>=(ms||1700)){auto();V.done=1;}}else if(!V.ap)V.ms=0;}if(!V||V.tok!==tok)return false;ov.className='rfov';ov.innerHTML='';return true;}
async function run(){const tok=++V.tok,W=waiter(tok);
 try{while(V&&V.tok===tok){const R=V.R,E=V.E;if(A.kicked()){close();return;}
  if(R.ph==='fight'){if(R.turn===0){const nx=R.kd==='cap'?-1:E.nxt(R);if(nx>=0)E.swap(R,nx);else if(V.sw&&R.kd!=='cap'){const b=E.best(R,R.foe[R.fi].S.el);if(b>=0)E.swap(R,b);}R.used[R.act]=1;if(nx>=0)team();}
   if(R.turn===0||V.fresh){V.fresh=0;draw();pets();const f=R.foe[R.fi];A.fxPreload(R.foe.map(z=>z.no).concat(R.team.map(z=>z.no)));V.w.classList.toggle('boss',R.kd==='map'||R.kd==='b10');
    if(R.kd!=='n'&&R.foe.every(z=>z.hp===z.mx)){A.SFX.play('thud');ban('<img src="'+im('bg_'+KDB[R.kd])+'" alt=""><b>'+(R.mt?'돌연변이 ':'')+KDN[R.kd]+'</b><span>'+(R.mt?mtT(R.mt)+' '+MUT[R.mt].d+'<br>':'')+(R.kd==='elite'?'강한 환수 3마리가 차례로 덤벼요':R.kd==='cap'?'3마리가 한꺼번에 덤벼요':(f.tr?TRN[f.tr]+' · ':'')+nm(f.no))+'</span>','k_'+R.kd);if(!await W(1300))return;ban('');}
    if(R.kd==='n'&&f.tr>=2){A.SFX.play(f.tr>=3?'mystic':'magic');ban('<b class="tk'+f.tr+'">'+TRN[f.tr]+' 환수!</b><span>'+nm(f.no)+'</span>','ap t'+f.tr);if(!await W(f.tr>=3?1500:900))return;ban('');}const av=E.advOf(A.ELOF[R.team[R.act].no],f.S.el);msg(R.kd==='cap'?'<b>정예 대장 무리</b>가 나타났다! 전투력 <b>'+A.fmt(E.alive(R).slice(0,3).reduce((a,i)=>a+myPw(R.team[i]),0))+'</b> 대 <b>'+A.fmt(R.foe.reduce((a,z)=>a+foePw(z),0))+'</b>':'<b>'+nm(f.no)+'</b>이(가) 나타났다!'+(av>0?' <b class="gd">상성 유리</b>':av<0?' <b class="bd">상성 불리</b>':''));if(!await W(R.kd==='n'?650:850))return;}
   const act0=R.act,o=E.hit(R);if(!o){R.ph='end';continue;}
   const me=E_((o.mine?'rfM':'rfF')+o.i),to=E_((o.mine?'rfF':'rfM')+o.j),P=o.mine?R.team[o.i]:R.foe[o.i];
   if(me&&to){const pp={no:P.no,el:A.ELOF[P.no]},sk=A.skillOf(pp),mi=Q('img',me),ti=Q('img',to);me.classList.remove('lg');void me.offsetWidth;me.classList.add('lg');msg(nm(P.no)+'의 <b class="sk">'+A.esc(sk.n)+'</b>!'+(o.crit?' <b class="gt">치명타!</b>':'')+(o.av>0&&!o.miss?' <b class="gd">효과가 굉장했다!</b>':''));let ht=240;try{const s=A.fxSprite(pp,sk,E_('rfS'),mi,ti);ht=s!=null?s:(A.skillFx(sk,E_('rfS'),mi,ti)||240);}catch(e){}if(!await W(Math.min(300,ht)))return;
    if(o.miss)num(ti,'빗나감','miss');else{to.classList.remove('sk');void to.offsetWidth;to.classList.add('sk');num(ti,'-'+A.fmt(o.dmg),o.crit?'crit':o.av>0?'adv':'');A.SFX.play(o.crit?'up':'clank');}if(o.th){num(ti,'버텼다!','heal');A.SFX.play('magic');}}
   if(!o.mine&&o.down){const s=R.act;R.act=act0;bars();R.act=s;}else if(o.next&&R.kd!=='cap'){const s=R.fi;R.fi=o.j;bars();R.fi=s;}else bars();if(!await W(430))return;
   if(o.ko&&to){to.classList.add('ft');if(!o.mine)A.SFX.play('sad');msg('<b>'+nm(o.mine?R.foe[o.j].no:R.team[o.j].no)+'</b>이(가) 쓰러졌다!');team();if(!await W(520))return;}
   if(o.down){pets();team();if(R.kd!=='cap'){msg('<b>'+nm(R.team[R.act].no)+'</b>, 부탁해!');if(!await W(380))return;}}
   if(o.next&&R.kd!=='cap'){/* 다음 상대: turn 0 이라 위에서 다시 등장 */continue;}
   if(o.lose)continue;
   if(o.win){const kd=R.kd,w0=R.w,w=E.win(R);A.SFX.play(kd==='map'?'fanfare':'coins');const kg={};w.ki.forEach(([g,n])=>{kg[g]=(kg[g]||0)+n;});
    msg('<b>승리!</b> '+Object.entries(kg).filter(z=>z[1]).map(([g,n])=>'<img class="px mk" src="'+kiI(g)+'" alt="'+KIN[g]+'">+'+n).join(' ')+(w.money?' <img class="mk" src="'+im('coin')+'" alt="차원화폐">+'+A.fmt(w.money):'')+(w.h20?' · 모두 체력 20% 회복':'')+(w.lv.length?' · 레벨 '+w.lv.map(([i,n])=>nm(R.team[i].no)+' +'+n).join(', '):''));
    team();bars();appear();if(w0%10===0&&kd!=='ev')A.snap(E.settle(R));if(w.heal){ban('<img src="'+im('tree')+'" alt=""><b>'+(kd==='map'?'지역 보스를 이겼어요!':'우두머리를 이겼어요!')+'</b><span>모두 되살아나고 체력이 가득 찼어요</span>','ok');if(!await W(1500))return;ban('');}else if(!await W(620))return;
    if(!await evoAuto(tok,W))return;}
   continue;}
  if(R.ph==='reward'){draw();if(!await choose(tok,rewardHtml(),autoReward))return;if(!await evoAuto(tok,W))return;E.next(R);V.fresh=1;continue;}
  if(R.ph==='event'){draw();E_('rfPets').innerHTML='';E_('rfP0').className='rfpl me off';E_('rfP1').className='rfpl op off';A.SFX.play('mystic');msg('<b>뜻밖의 만남</b>');V.eo=null;if(!await choose(tok,evHtml(),autoEv,2600))return;const o=V.eo;if(!o){R.evd=0;E.newFoe(R);V.fresh=1;continue;}draw();if(!await choose(tok,evRes(o),()=>{},1700))return;V.fresh=1;continue;}
  if(R.ph==='mut'){A.SFX.play('mystic');if(!await choose(tok,mutHtml(),()=>mutDo(E.alive(R).sort((a,b)=>(R.team[a].mt?1:0)-(R.team[b].mt?1:0)||R.team[b].st-R.team[a].st)[0]),2600))return;V.fresh=1;team();continue;}
  if(R.ph==='egg'){A.SFX.play('mystic');if(!await choose(tok,eggHtml(),()=>egg(V.E.eggFull(R)?'':R.egg[0]),2600))return;V.fresh=1;team();continue;}
  if(R.ph==='next'){E.next(R);V.fresh=1;continue;}
  if(R.ph==='route'){V.rs=null;if(!await choose(tok,routeHtml(),()=>{const o=E.routes(R).filter(z=>z[1]);V.rs=o[Math.floor(Math.random()*o.length)][0];},3000))return;if(V.rs==null)continue;const fr=R.m;E.go(R,V.rs);V.fresh=1;A.SFX.play('whoosh');draw();E_('rfPets').innerHTML='';plates&&(E_('rfP0').className='rfpl me off',E_('rfP1').className='rfpl op off');
   ban(node(R.m,R.sr)+'<b>'+A.esc(zName(R.m,R.sr))+'</b><span>'+(R.day?'낮':'밤')+' · '+WX[R.wx][0]+'</span>','zn');if(!await W(1500))return;ban('');continue;}
  if(R.ph==='end'){return finish();}
  return;}
 }catch(e){console.error(e);if(V&&V.tok===tok){A.toast('화면에 문제가 생겨 여기까지 정산할게요.');finish();}}}
/* ----- 진화 ----- */
async function evoAuto(tok,W){const R=V.R,E=V.E;let g=0;while(g++<12){const i=R.team.findIndex((q,i)=>{const o=E.evoOpt(R,q);if(!o.length)return false;const k=i+':'+q.no+':'+q.st+':'+o.map(z=>z.g.join('')).join('/');if(!V.ap&&V.seen[k])return false;V.seen[k]=1;return true;});if(i<0)break;
  if(V.ap){const q=R.team[i],n0=q.no,o=E.evoOpt(R,q).sort((a,b)=>a.g.length-b.g.length)[0];E.evolve(R,q,o);V.hold=1;await evoShow(n0,q.no,q.st);if(!V||V.tok!==tok)return false;V.hold=0;team();}
  else{evoPanel(i);while(V&&V.tok===tok&&V.pn)await new Promise(r=>setTimeout(r,60));if(!V||V.tok!==tok)return false;}}
 if(R.kd!=='cap'&&E_('rfM'+R.act)&&R.team[R.act])pets();return !!V&&V.tok===tok;}
function panel(h,c){const o=document.createElement('div');o.className='rfpn '+(c||'');o.innerHTML='<div class="rfpb">'+h+'</div>';if(V.pn)V.pn.remove();V.pn=o;V.w.appendChild(o);}
function unpanel(){if(V&&V.pn){V.pn.remove();V.pn=null;}}
function evoPanel(i){const R=V.R,E=V.E,q=R.team[i],L=E.evoOpt(R,q),dex=A.dex();if(!L.length)return;
 panel('<h3>'+nm(q.no)+' 진화</h3><p>'+(E.rl==='evo'?'무엇으로 자랄지는 아무도 몰라요!':'어떤 기운으로 진화할까요?')+'</p><div class="rfeo">'+L.map((o,j)=>'<button data-rf="doevo" data-i="'+i+'" data-j="'+j+'"><span class="ks">'+(o.g.length?o.g.map(g=>'<img class="px" src="'+kiI(g)+'" alt="">'+KIN[g]+' '+o.c).join(' '):'기운 없이')+'</span><span class="fm">'+(R.ms?o.l.slice().sort((a,b)=>E.misLeft(R).includes(b)-E.misLeft(R).includes(a)):o.l).slice(0,4).map(n=>ptI(n,dex[n]?'':'rfsil')).join('')+(o.l.length>4?'<em>+'+(o.l.length-4)+'</em>':'')+'</span>'+(R.ms&&o.l.some(n=>E.misLeft(R).includes(n))?'<span class="mst">미션 환수</span>':'')+'<b>'+(o.l.length===1?(dex[o.l[0]]?nm(o.l[0]):'아직 못 본 환수'):o.l.length+'종 중 하나')+'</b></button>').join('')+'</div><button class="rfx" data-rf="unpn">나중에 하기</button>');}
async function evoShow(a,b,st){const o=document.createElement('div');o.className='rfev';o.innerHTML='<div>'+ptI(a,'a')+ptI(b,'b')+'</div><p><b>'+nm(a)+'</b>이(가) '+(a===b?st+'단계로 자랐어요!':'<b>'+nm(b)+'</b>(으)로 진화했어요!')+'</p>';V.w.appendChild(o);A.SFX.play('fanfare');await new Promise(r=>setTimeout(r,V.sp>1?1300:1900));o.remove();}
/* ----- 보상 · 상점 ----- */
const price=k=>V.R.shop.find(z=>z[0]===k)[1];
function rewardHtml(){const R=V.R,E=V.E,rc=rollCost(R.w,R.roll);
 if(!R.off.length&&R.shop.length)return '<div class="rfsh one"><h3>반짝 난장 <span><img src="'+im('coin')+'" alt="차원화폐">'+A.fmt(R.money)+'</span></h3>'+R.shop.map(([k,c])=>{const t=IT[k],no=!E.itemOk(R,k);return '<button data-rf="buy" data-k="'+k+'"'+(no||R.money<c?' disabled':'')+'><img src="'+itI(k)+'" alt=""><span><b>'+t.n+'</b><small>'+TN[t.t]+' · '+t.d+'</small></span><em><img src="'+im('coin')+'" alt="">'+A.fmt(c)+'</em></button>';}).join('')+'<p>셋 중 하나만 살 수 있어요.</p>'+btn('out','그냥 나가기','skip')+'</div>';
 return '<div class="rfrw"><h3>'+(R.hid?'무엇이 나올까요? 하나를 뒤집어 보세요':R.op?'이런 게 나왔어요!':'보상을 하나 골라 주세요')+'</h3><div class="rfcs">'+R.off.map((k,i)=>{if(R.hid)return '<button class="rfcd hid" data-rf="hid" data-i="'+i+'"><span class="fr"><img class="bg" src="'+im('cd1')+'" alt=""><span><b class="q">?</b></span></span><em>???</em><small>눌러서 뒤집기</small></button>';const t=IT[k],no=!E.itemOk(R,k);return '<button class="rfcd t'+t.t+(t.dud?' dud':'')+'" data-rf="card" data-k="'+k+'"'+(no?' disabled':'')+'><span class="fr"><img class="bg" src="'+im('cd'+t.t)+'" alt=""><span><img src="'+itI(k)+'" alt=""><b>'+t.n+'</b></span></span><em>'+(t.dud?'꽝':TN[t.t])+'</em><small>'+t.d+'</small></button>';}).join('')+'</div><div class="rfro">'+(R.op?'':btn('buy','다시 뽑기 · '+A.fmt(rc),'reroll','',R.money<rc))+btn('out','받지 않고 넘어가기','skip')+'</div></div>'+(R.shop.length?
  '<div class="rfsh"><h3>틈새 상점 <span><img src="'+im('coin')+'" alt="차원화폐">'+A.fmt(R.money)+'</span></h3>'+R.shop.map(([k,c])=>{const t=IT[k],no=!E.itemOk(R,k);return '<button data-rf="buy" data-k="'+k+'"'+(no||R.money<c?' disabled':'')+'><img src="'+itI(k)+'" alt=""><span><b>'+t.n+'</b><small>'+t.d+'</small></span><em><img src="'+im('coin')+'" alt="">'+A.fmt(c)+'</em></button>';}).join('')+'<p>물건을 사도 보상은 그대로 고를 수 있어요.</p></div>':'');}
function reRw(){if(V&&V.R.ph==='reward'){const o=E_('rfOv');if(o.classList.contains('on')){const s=o.scrollTop;o.innerHTML=rewardHtml();o.scrollTop=s;}team();bars();}}
function target(k,src){const R=V.R,E=V.E,t=IT[k];
 if(E.needKi(k))return panel('<h3>'+t.n+'</h3><p>어떤 기운을 받을까요?</p><div class="rfkp">'+KIS.map(g=>'<button data-rf="tg" data-k="'+k+'" data-src="'+src+'" data-a="'+g+'"><img class="px" src="'+kiI(g)+'" alt=""><b>'+KIN[g]+'</b><small>지금 '+R.bag[g]+'</small></button>').join('')+'</div><button class="rfx" data-rf="unpn">돌아가기</button>');
 panel('<h3>'+t.n+'</h3><p>'+t.d+'</p><div class="rftp">'+R.team.map((q,i)=>'<button data-rf="tg" data-k="'+k+'" data-src="'+src+'" data-a="'+i+'"'+(E.canUse(R,k,i)?'':' disabled')+'>'+ptI(q.no)+'<span><b>'+nm(q.no)+'</b><small>'+q.st+'단계 · Lv '+q.lv+' · 체력 '+Math.round(q.hp*100)+'%</small><u><s style="width:'+q.hp*100+'%;background:'+hpC(q.hp)+'"></s></u></span></button>').join('')+'</div><button class="rfx" data-rf="unpn">돌아가기</button>');}
function take(k,src,a){const R=V.R,E=V.E;V.ms=0;if(!E.itemOk(R,k))return;if(src==='shop'){if(!E.buy(R,k,a))return A.toast('차원화폐가 모자라요.');A.SFX.play('buy');if(!R.off.length){team();V.done=1;return;}reRw();}else{E.use(R,k,a);A.SFX.play('magic');team();V.done=1;}}
/* 자동 고르기 */
function tgt(R,E,k){const t=IT[k],ix=R.team.map((q,i)=>i);if(t.to==='heal')return ix.filter(i=>R.team[i].hp>0).sort((a,b)=>R.team[a].hp-R.team[b].hp)[0];if(t.to==='rev')return ix.filter(i=>R.team[i].hp<=0).sort((a,b)=>R.team[b].st-R.team[a].st)[0];if(t.to==='lv')return ix.filter(i=>R.team[i].lv<A.maxLv(R.team[i].st)).sort((a,b)=>R.team[b].st-R.team[a].st)[0];
 if(E.needKi(k)){const n={};R.team.forEach(q=>{const e=E.gOf(E.el1(A.ELOF[q.no]));if(e&&!E.isFinal(q))n[e]=(n[e]||0)+E.cost(q)-R.bag[e];});const s=Object.entries(n).sort((a,b)=>b[1]-a[1]);return s.length?s[0][0]:'yy';}return 0;}
function autoReward(){const R=V.R,E=V.E,low=()=>{const L=R.team.filter(q=>q.hp>0).map(q=>q.hp);return L.length?Math.min(...L):1;};
 for(let n=0;n<6;n++){const dead=R.team.some(q=>q.hp<=0);let did=0;for(const [k,c] of R.shop.slice().reverse()){const t=IT[k];if(R.money<c||!E.itemOk(R,k))continue;if(t.to==='rev'&&dead||t.to==='heal'&&low()<.6&&low()<1-t.v*.8){E.buy(R,k,tgt(R,E,k));did=1;break;}}if(!did)break;}
 const avg=R.team.reduce((a,q)=>a+Math.max(0,q.hp),0)/R.team.length,dead=R.team.filter(q=>q.hp<=0).length,val=k=>{const t=IT[k];return{heal:(1-avg)*9*Math.min(1,t.v+.3),rev:dead?9:0,all:dead*6,full:(1-avg)*12+dead*6,money:3.2*t.v,lv:3.2*Math.sqrt(t.v),lvall:7,ki:1.6*t.v,kis:5,stone:10,buf:3.5,perm:{atk:6.5,atk2:9,def:6,hp:7.5,moss:7.5,xp:6,gold:4,thread:8,card:7}[t.v]||(t.el?R.team.some(q=>String(A.ELOF[q.no]).split('|')[0]===t.el)?6:.5:0)}[t.to]||1;};
 const L=R.hid&&R.off.length?[R.off[Math.floor(Math.random()*R.off.length)]]:R.off.filter(k=>E.itemOk(R,k)).sort((a,b)=>val(b)-val(a));R.hid=0;if(L.length&&E.itemOk(R,L[0])){E.use(R,L[0],tgt(R,E,L[0]));A.SFX.play('magic');}team();}
/* ----- 뜻밖의 만남 ----- */
function evHtml(){const R=V.R,e=EVT[R.ev],O=V.E.evOpts(R);return '<div class="rfev2 t'+e.t+'"><div class="pic"><img src="'+im('ev_'+R.ev)+'" alt="">'+(R.ev==='sleep'&&R.evz?'<span>'+ptI(R.evz[0],'pt')+'</span>':'')+'</div><div class="hd"><div><em>뜻밖의 만남</em><h3>'+e.n+'</h3></div></div><p>'+e.x+'</p><div class="op">'+O.map(o=>'<button data-rf="ev" data-i="'+o.i+'"'+(o.why?' disabled':'')+'><b>'+o.n+'</b><small>'+(o.why||o.d)+'</small></button>').join('')+'</div></div>';}
function evRes(o){return '<div class="rfev2 t'+o.tr+'"><div class="pic sm"><img src="'+im('ev_'+(o.k||'chest'))+'" alt=""></div><div class="hd">'+(o.pet>=0&&V.R.team[o.pet]?ptI(V.R.team[o.pet].no,'pt'):'')+'<div><h3>'+o.n+'</h3></div></div><p>'+o.t+'</p>'+btn(o.go==='fight'?'buy':'go',o.go==='fight'?'싸운다!':o.go?'살펴본다':'계속 나아간다','evok')+'</div>';}
function evDo(i,pi){const R=V.R,e=EVT[R.ev],o=V.E.evPick(R,i,pi);if(!o)return A.toast('지금은 고를 수 없어요.');o.n=e.n;o.tr=e.t;o.k=R.ev;V.eo=o;A.SFX.play(o.go==='fight'?'thud':'magic');V.done=1;}
function autoEv(){const R=V.R,E=V.E,e=EVT[R.ev],O=E.evOpts(R).filter(o=>!o.why).sort((a,b)=>(e.o[b.i].au||0)-(e.o[a.i].au||0));for(const o of O){let pi=0;if(o.a){const c=R.team.map((q,i)=>i).filter(i=>E.evOk(R,e.o[o.i],R.team[i])).sort((a,b)=>R.team[b].hp-R.team[a].hp);if(!c.length)continue;pi=c[0];}evDo(o.i,pi);if(V.eo)return;}}
function evTarget(i){const R=V.R,E=V.E,o=EVT[R.ev].o[i];panel('<h3>'+o.n+'</h3><p>어느 환수로 할까요?</p><div class="rftp">'+R.team.map((q,j)=>'<button data-rf="evt" data-i="'+i+'" data-a="'+j+'"'+(E.evOk(R,o,q)?'':' disabled')+'>'+ptI(q.no)+'<span><b>'+nm(q.no)+'</b><small>'+q.st+'단계 · Lv '+q.lv+' · 체력 '+Math.round(q.hp*100)+'%</small><u><s style="width:'+q.hp*100+'%;background:'+hpC(q.hp)+'"></s></u></span></button>').join('')+'</div><button class="rfx" data-rf="unpn">돌아가기</button>');}
/* ----- 돌연변이 ----- */
function mutHtml(){const R=V.R,M=MUT[R.mt];return '<div class="rfmt" style="--mc:'+M.c+'"><div class="orb"><u class="fxv"></u>'+hjI('mt_'+R.mt,'')+'</div><h3>돌연변이 「'+M.n+'」</h3><p><b>'+M.d+'</b><br>한 마리에게 줄 수 있어요. 이미 돌연변이가 있으면 새것으로 바뀌어요.</p><div class="rftp">'+R.team.map((q,i)=>'<button data-rf="mut" data-i="'+i+'">'+ptI(q.no)+'<span><b>'+nm(q.no)+'</b><small>'+q.st+'단계 · Lv '+q.lv+(q.mt?' · 지금 '+MUT[q.mt].n:'')+'</small></span></button>').join('')+'</div><button class="rfx" data-rf="mut" data-i="-1">받지 않기</button></div>';}
function mutDo(i){const R=V.R,m=R.mt;V.E.mutGive(R,i);if(R.team[i]){A.SFX.play('magic');A.toast(A.NAMES[R.team[i].no]+'에게 「'+MUT[m].n+'」 돌연변이가 깃들었어요!');}}
/* ----- 알 ----- */
function eggHtml(){const R=V.R;V.eo=null;if(V.E.eggFull(R)){const k=R.egg[0],pc=Math.round((EGGS.find(e=>e[0]===k)||[0,0,0])[2]*100);return '<div class="rfrw wide"><h3>'+A.esc(A.ITEMS[k].n)+'을 얻었어요</h3><div class="rfegx"><img class="px" src="'+A.ITEMS[k].img+'" alt=""><p>팀이 6마리로 가득 찼어요.<br>6마리 중 하나를 골라 새 동료와 바꿀 수 있어요.'+(R.dream?'':'<br>내 환수를 바꾸면 지금까지 자란 만큼만 돌아올 때 반영돼요.')+'</p></div><div class="rfego">'+R.team.map((q,i)=>{const my=q.b&&!R.dream;return '<button data-rf="ego" data-i="'+i+'">'+ptI(q.no)+'<b>'+nm(q.no)+'</b><small>'+q.st+'단계 · Lv '+q.lv+(my?'<br>내 환수':'')+'</small></button>';}).join('')+'</div>'+btn('go','교체하기','egg',' id="rfEgS" data-x="1" data-k="'+k+'" disabled')+btn('out','받지 않기','egg',' data-k=""')+(R.dream?'':'<p class="rfegn">4·6·8·10·12지역을 돌파할 때마다 팀 앞의 동료부터 알 1개씩 확률을 굴려요 ('+A.esc(A.ITEMS[k].n)+' '+pc+'%)</p>')+'</div>';}return '<div class="rfrw wide"><h3>보스가 품고 있던 알이에요</h3><p>깨우면 바로 태어나 함께 싸워요. ('+R.team.length+' / 6마리)</p><div class="rfcs">'+R.egg.map(k=>'<button class="rfcd t3" data-rf="egg" data-k="'+k+'"><span class="fr"><img class="bg" src="'+im('cd3')+'" alt=""><span><img class="px" src="'+A.ITEMS[k].img+'" alt=""><b>'+A.esc(A.ITEMS[k].n)+'</b></span></span><small>'+(R.dream?'꿈속에서만 함께해요':'돌아올 때 '+Math.round((EGGS.find(e=>e[0]===k)||[0,0,0])[2]*100)+'% 확률로 알도 받아요')+'</small></button>').join('')+'</div>'+btn('go','깨우기','egg',' data-k="'+R.egg[0]+'"')+btn('out','받지 않기','egg',' data-k=""')+'</div>';}
function egg(k,o){const i=V.E.eggDone(V.R,k||null,o);if(i>=0){A.SFX.play('fanfare');A.toast(A.NAMES[V.R.team[i].no]+'이(가) 동료가 되었어요!');}}
/* ----- 지역 지도 ----- */
function routeHtml(){const R=V.R,E=V.E,CW=150,RH=Math.max(innerWidth<760?104:84,Math.min(112,(innerHeight*.58-42)/5)),X=c=>CW*(c+.5)+10,Y=r=>RH*(r+.5)+6,O=E.routes(R),P=R.path,on=(a,b)=>P.some((p,i)=>p===a&&P[i+1]===b);let ln='';
 RE.forEach(([a,b])=>{const p=on(a,b),c=a===R.m&&O.find(z=>z[0]===b),q=RM[a],w=RM[b];ln+='<line x1="'+X(q[1])+'" y1="'+Y(q[2])+'" x2="'+X(w[1])+'" y2="'+Y(w[2])+'" class="'+(p?'p':c?(c[1]?'o':'x'):'')+'"/>';});
 const vis=new Set(P),srOf=mi=>{const i=P.filter(p=>RM[p][3]==='r').indexOf(mi);return i>=0?(R.srs||[])[i]:'';};
 const nd=RM.map((m,i)=>{const z=O.find(q=>q[0]===i),c=i===R.m?'cur':z?(z[1]?'can':'cls'):vis.has(i)?'vis':'far';return '<'+(z&&z[1]?'button data-rf="go" data-m="'+i+'"':'div')+' class="rfn '+c+'" style="left:'+X(m[1])+'px;top:'+Y(m[2])+'px">'+node(i,srOf(i))+'<span>'+A.esc(zName(i,srOf(i)))+'</span>'+(i===R.m?'<img class="here" src="'+im('nd_here')+'" alt="지금 위치">':'')+'</'+(z&&z[1]?'button':'div')+'>';}).join('');
 setTimeout(()=>{const s=E_('rfMp');if(s){s.scrollLeft=X(RM[R.m][1]+.5)-s.clientWidth/2;s.scrollTop=Y(RM[R.m][2])-s.clientHeight/2;}},0);
 return '<div class="rfmp"><h3>다음 지역을 골라 주세요</h3><div class="rfmw" id="rfMp" style="background-image:url('+im('board')+')"><div style="width:'+(CW*9+20)+'px;height:'+(RH*5+34)+'px"><svg width="'+(CW*9+20)+'" height="'+(RH*5+34)+'">'+ln+'</svg>'+nd+'</div></div><div class="rfch">'+O.map(([t,ok])=>{const m=RM[t],k='m'+t,r=m[3]==='r',[p,x]=r?[0,1]:E.dexPt(A.rf().dex||{},k);return '<button data-rf="go" data-m="'+t+'"'+(ok?'':' disabled')+'>'+node(t)+'<span><b>'+A.esc(zName(t))+'</b><small>'+(!ok?'이번에는 길이 닫혀 있어요':r?'어떤 곳이 나올지 몰라요':(m[6]==='*'?'여러 속성':m[6].split('|').map(e=>A.elName(e)).join('·')+' 속성')+' · 도감 '+Math.floor(p/x*100)+'%')+'</small></span></button>';}).join('')+'</div></div>';}
/* ----- 정산 ----- */
function finish(){if(!V)return;V.tok++;unpanel();const R=V.R,r=V.E.settle(R),b0=V.E.badges(A.rf().dex||{}),o=A.finish(r),b1=V.E.badges(A.rf().dex||{}),nb=Object.keys(b1).filter(k=>b1[k]>(b0[k]||0));A.setBadges(b1);const ov=E_('rfOv');ov.className='rfov on';A.SFX.play(r.end?'fanfare':'ok');
 ov.innerHTML='<div class="rfend"><div class="rftt"><img src="'+im('title')+'" alt=""><b>'+(r.end?'틈의 끝에 닿았어요':r.dream?'꿈에서 깨어났어요':'틈에서 돌아왔어요')+'</b></div>'+(o.rec?'<em class="rc">최고 기록</em>':'')+'<div class="rfst"><span>지역<b>'+r.maps+'</b></span><span>라운드<b>'+r.w+'</b></span><span>처치<b>'+r.kills+'</b></span>'+(r.dream?'<span>새 뱃지<b>'+nb.length+'</b></span>':'<span>환수코인<b>+'+r.coins+'</b></span>')+'</div>'+(r.msl?'<div class="rfmse"><h4>'+hjI('devil')+'미션의 악마 <b>'+r.ms+' / 6</b></h4><div class="rfms big">'+msTiles(r.msl)+'</div><p>'+(o.mc?hjI('chest')+'환수코인 +'+o.mc:o.mcMax?'오늘 받을 수 있는 미션 보상은 모두 받았어요':'3마리부터 보상을 받을 수 있어요')+'</p></div>':'')+(r.sc?'<div class="rfsm"><div><small>이번 점수</small><b>'+A.fmt(r.sc.sum)+'</b>'+(o.wrec?'<em>이번 주 최고!</em>':'')+'</div><table><tr><td>이긴 라운드</td><td>'+A.fmt(r.sc.w)+'</td></tr><tr><td>처치 '+r.kills+'</td><td>'+A.fmt(r.sc.k)+'</td></tr><tr><td>환수 단계 합 '+r.ts+'</td><td>'+A.fmt(r.sc.st)+'</td></tr>'+(r.sc.end?'<tr><td>끝까지 돌파</td><td>'+A.fmt(r.sc.end)+'</td></tr>':'')+'</table><p>꿈조각 '+shd(r.sc.sh)+'</p></div>':'')+(r.dream?'<div class="rfdr">'+R.team.slice(0,6).map(q=>'<div>'+ptI(q.no)+'<b>'+nm(q.no)+'</b><small>'+q.st+'단계 · Lv '+q.lv+'</small></div>').join('')+'</div>':'')+'<div class="rfpr">'+o.pets.map(p=>'<div>'+ptI(p.no)+'<b>'+nm(p.no)+'</b><small>'+p.st+'단계 · Lv '+p.lv+'</small>'+(p.cut?'<small class="ct">틈에서는 '+p.cut+'단계까지 갔어요</small>':'')+'</div>').join('')+'</div>'+(o.items.length?'<div class="rfit">'+o.items.map(z=>'<span><img class="px" src="'+z.i+'" alt="">'+A.esc(z.n)+'</span>').join('')+'</div>':'')+(nb.length?'<div class="rfnb"><b>뱃지를 얻었어요!</b>'+nb.map(k=>'<div>'+bdg(k,b1[k])+'<small>'+A.esc(zName(k[0]==='m'?+k.slice(1):6,k[0]==='m'?'':k))+' · '+BN[b1[k]]+'</small></div>').join('')+'</div>':'')+
  (r.eggs.length?'<div class="rfeg">'+(o.eggs.length?'<b>알을 가지고 돌아왔어요!</b>'+o.eggs.map(k=>'<span><img class="px" src="'+A.ITEMS[k].img+'" alt="">'+A.esc(A.ITEMS[k].n)+'</span>').join(''):'<small>만났던 알 '+r.eggs.length+'개는 틈 속으로 돌아갔어요.</small>')+'</div>':'')+btn('go','확인','bye')+'</div>';}
/* ----- 누르기 ----- */
/* 싸우는 중에는 바로 못 바꾸고 다음 출전으로 예약 (다시 누르면 취소) */
function resv(i){const R=V.R,off=R.nx===i||(R.ph==='fight'&&i===R.act);if(off&&R.nx==null)return;R.nx=off?null:i;team();A.SFX.play('clank');msg(off?'다음 출전 예약을 취소했어요.':'다음 출전: <b>'+nm(R.team[i].no)+'</b>');}
function onClick(ev){const t=ev.target.closest&&ev.target.closest('[data-rf]');if(!t||t.disabled||!A)return;const d=t.dataset,k=d.rf;
 if(k==='tab'){LB.tab=d.v;LB.zone=null;return A.render();}if(k==='mile'){A.mile(d.i);return A.render();}if(k==='zone'){if(d.t)LB.tab=d.t;LB.zone=d.v||null;return A.render();}
 if(k==='pet'){const b=+d.b,i=LB.pick.indexOf(b);if(i>=0)LB.pick.splice(i,1);else LB.pick=[b];return A.render();}
 if(k==='start'){if(V||LB.pick.length!==1)return;const P=A.start(LB.pick);if(!P)return;CX=null;const E=core(),R=E.start(P,A.rf().dex||{},Math.floor(Math.random()*4294967296));LB.pick=[];A.SFX.play('whoosh');return open(R);}
 if(k==='sub'){LB.sub=d.v;return A.render();}if(k==='rk'){LB.rk=d.v;return A.render();}if(k==='rule'){LB.rule=d.v;A.SFX.play('tap');A.render();return scrollTo(0,0);}if(k==='sbuy'){A.seaBuy(d.v);return A.render();}if(k==='dno'){LB.ov&&LB.ov.remove();LB.ov=null;return;}if(k==='dgo')return dgo(d.v);
 if(k==='dream'){if(V||LB.ov)return;const q=SEA[seaK()].pick;if(!q)return dgo();if(A.tickets().dall<=0)return;const o=document.createElement('div');o.className='rfpkw';o.innerHTML=pickHtml(core(),seaK());document.body.appendChild(o);LB.ov=o;return;}
 if(!V)return;const R=V.R,E=V.E;
 if(k==='app'){V.app=!V.app;V.apx=null;appear();return place();}if(k==='apx'){V.apx=V.apx===+d.i?null:+d.i;return appear();}
 if(k==='ev'){if(R.ph!=='event'||V.done)return;return EVT[R.ev].o[+d.i].a?evTarget(+d.i):evDo(+d.i,0);}if(k==='evt'){unpanel();if(R.ph!=='event'||V.done)return;return evDo(+d.i,+d.a);}if(k==='evok'){V.done=1;return;}
 if(k==='hid'){if(R.ph!=='reward'||V.done||!R.hid)return;const c=R.off[+d.i];R.off=[c];R.hid=0;R.op=1;V.ms=0;A.SFX.play('magic');return reRw();}
 if(k==='sp'){V.sp=+d.v;store('hs_rf_sp',d.v);return draw();}if(k==='sw'){V.sw=!V.sw;store('hs_rf_sw',V.sw?'1':'0');A.toast(V.sw?'상대마다 상성이 좋은 환수로 바꿔요.':'아래 환수를 누르면 다음에 나가요.');return draw();}if(k==='ap'){V.ap=!V.ap;V.ms=0;store('hs_rf_ap',V.ap?'1':'0');return draw();}
 if(k==='quit'){if(R.ph==='end')return;return A.confirmBox('차원의 틈에서 나가기','여기서 나가면 지금까지 자란 만큼 정산하고 끝나요.\n오늘 입장 횟수는 돌아오지 않고, 이어서 할 수 없어요.',()=>{A.closeLayer();if(V){V.R.ph='end';finish();}});}
 if(k==='bye'){close();return A.back();}
 if(k==='mb'){const i=+d.i,q=R.team[i];if(!q)return;if(R.ph==='fight'){if(R.kd==='cap')return A.toast('대장 무리와는 앞의 환수들이 함께 싸워요.');if(q.hp<=0)return A.toast('쓰러진 환수예요. 부활초로 되살릴 수 있어요.');if(R.turn===0&&i!==R.act){R.nx=null;if(E.swap(R,i)){pets();team();A.SFX.play('whoosh');}return;}return resv(i);}if(E.evoOpt(R,q).length)return evoPanel(i);if(q.hp>0)resv(i);return;}
 if(k==='evo'){V.ms=0;return evoPanel(+d.i);}
 if(k==='unpn'){V.ms=0;return unpanel();}
 if(k==='doevo'){const q=R.team[+d.i],o=E.evoOpt(R,q)[+d.j];if(!o)return unpanel();const n0=q.no;E.evolve(R,q,o);unpanel();V.hold=1;return evoShow(n0,q.no,q.st).then(()=>{if(!V)return;V.hold=0;V.ms=0;team();if(R.ph==='fight'){pets();}reRw();});}
 if(k==='card'||k==='buy'){const c=d.k,src=k==='buy'?'shop':'free';if(R.ph!=='reward'||V.done||!E.itemOk(R,c))return;if(E.needPet(c)||E.needKi(c))return target(c,src);return take(c,src,0);}
 if(k==='tg'){unpanel();if(R.ph!=='reward'||V.done)return;const a=E.needKi(d.k)?d.a:+d.a;if(!E.needKi(d.k)&&!E.canUse(R,d.k,a))return;return take(d.k,d.src,a);}
 if(k==='reroll'){if(R.ph!=='reward'||V.done)return;if(E.reroll(R)){A.SFX.play('coins');V.ms=0;reRw();}return;}
 if(k==='skip'){if(R.ph==='reward')V.done=1;return;}
 if(k==='mut'){if(R.ph!=='mut'||V.done)return;mutDo(+d.i);V.done=1;return;}
 if(k==='ego'){if(R.ph!=='egg'||V.done||!V.E.eggOut(R,+d.i))return;V.eo=+d.i;document.querySelectorAll('.rfego button').forEach(z=>z.classList.toggle('on',+z.dataset.i===V.eo));const g=document.getElementById('rfEgS');if(g)g.disabled=false;return;}
 if(k==='egg'){if(R.ph!=='egg'||V.done)return;if(d.x&&V.eo==null)return;egg(d.k,d.x?V.eo:null);V.done=1;return;}
 if(k==='go'){if(R.ph!=='route'||V.done)return;V.rs=+d.m;V.done=1;}}
export const _t=()=>({V,LB,run,finish});
