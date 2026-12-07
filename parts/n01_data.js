/* ================= 기본 데이터 (2026-11 대개편) ================= */
const H=3600000, MIN=60000;
const EL=['fire','water','wood','earth','metal'];
const GAUGES=['fire','water','wood','earth','metal','yy'];
const ELK={fire:'불',water:'물',wood:'나무',earth:'땅',metal:'쇠',yang:'양',yin:'음',neutral:'중립',yy:'음양',cheon:'천',ji:'지',in:'인'};
const ELC={yang:'#e07a10',yin:'#6a4ad0',neutral:'#7a7a8a',fire:'#e5484d',water:'#3b8beb',wood:'#3fa34d',earth:'#c9822b',metal:'#d4a20a',yy:'#8a5ad0',cheon:'#3a8fd0',ji:'#9a6a2a',in:'#c0392b'};
const ELBG={yang:'#fff1cf',yin:'#ece6ff',neutral:'#eeeef2',fire:'#ffe3d6',water:'#dfeefc',wood:'#e3f5e1',earth:'#f7e7cf',metal:'#f8efcc',yy:'#efe6ff',cheon:'#e2f1ff',ji:'#f3e6d2',in:'#fde3df'};
const ELG={fire:'#8e1f1a,#e5484d 45%,#ff9a52 80%,#ffe08a',water:'#1b4f96,#3b8beb 60%,#a9d6ff',wood:'#1f6b2b,#3fa34d 60%,#9fe08f',earth:'#7a4512,#c9822b 60%,#f0c98a',metal:'#8a6a04,#d4a20a 60%,#ffe58a',yy:'#3a1f7a,#8a5ad0 55%,#ffd36e'};
// 도감: [이름, 단계, 부모(null=분기 풀/알), 속성, 진화 조건(분기점만), 등급(0환수~4신수), 배치 특성]
const SP=[["알",1,null,'neutral',0,0,'jeong'],
["유체",2,0,'neutral',0,0,'gong'],
["강아지",3,1,'earth',0,0,'yeong'],
["백구",4,2,'water',{water:10},0,'jeong'],
["풍운개",5,3,'water',0,0,'jeong'],
["해태",6,4,'yang',0,2,'seup'],
["황구",4,2,'fire',{fire:10},0,'do'],
["화염개",5,6,'fire',0,0,'do'],
["구미호",6,7,'yin',0,2,'yeong'],
["아기새",3,1,'fire',{fire:5},0,'do'],
["적원앙",4,9,'fire',{fire:10},0,'gong'],
["진'적원앙",5,10,'fire',0,0,'gong'],
["보라부엉이",6,11,'fire',0,1,'yeong'],
["청원앙",4,9,'water',{water:10},0,'jeong'],
["진'청원앙",5,13,'water',0,0,'jeong'],
["흑부엉이",6,14,'water',0,1,'yeong'],
["까마귀",7,12,'earth',{earth:25},1,'gong'],
["월영오",8,16,'earth',0,2,'gong'],
["삼족오",9,17,'earth',0,3,'gong'],
["화염뱁새",7,12,'fire',{fire:25},1,'yeong'],
["아기주작",8,19,'fire',0,2,'do'],
["화조",9,20,'fire',0,2,'do'],
["적봉",10,21,'fire',0,3,'do'],
["봉황",11,22,'fire',0,3,'do'],
["주작",12,23,'yang|fire',0,4,'do'],
["아기뱀",3,1,'wood',{wood:5},0,'seup'],
["쪽빛뱀",4,25,'water',{water:10},0,'jeong'],
["청사",5,26,'water',0,0,'jeong'],
["금사",6,27,'metal',0,1,'seup'],
["붉은뱀",4,25,'fire',{fire:10},0,'do'],
["홍사",5,29,'fire',0,0,'do'],
["혈사",6,30,'fire',0,1,'do'],
["지룡",7,28,'earth',{earth:25},1,'yeong'],
["지맥룡",8,32,'earth',0,2,'yeong'],
["황룡",9,33,'yang',0,3,'seup'],
["이무기",7,28,'water',{water:25},1,'jeong'],
["교룡",8,35,'water',0,2,'jeong'],
["수룡",9,36,'water',0,2,'jeong'],
["벽파룡",10,37,'water',0,3,'jeong'],
["천우룡",11,38,'wood',0,3,'yeong'],
["청룡",12,39,'yin|wood',0,4,'do'],
["아기거북",3,1,'water',{water:5},0,'jeong'],
["바다거북",4,41,'water',{water:10},0,'jeong'],
["장수거북",5,42,'water',0,0,'jeong'],
["흑갑장수거북",6,43,'water',0,1,'yeong'],
["거북",4,41,'earth',{earth:10},0,'yeong'],
["늑대거북",5,45,'earth',0,0,'yeong'],
["붉은늑대거북",6,46,'earth',0,1,'yeong'],
["화염거북",7,44,'fire',{fire:25},1,'do'],
["폭염거구",8,48,'fire',0,2,'do'],
["뇌명신귀",9,49,'wood',0,3,'gong'],
["파도거북",7,44,'water',{water:25},1,'jeong'],
["빙하거북",8,51,'water',0,2,'jeong'],
["설산거구",9,52,'water',0,2,'jeong'],
["쌍두흑사거북",10,53,'yin',0,3,'gong'],
["쌍두흑룡거북",11,54,'yin',0,3,'gong'],
["현무",12,55,'yin|water',0,4,'jeong'],
["아기호랑이",3,1,'metal',{metal:5},0,'gong'],
["청호",4,57,'water',{water:10},0,'jeong'],
["자호",5,58,'water',0,0,'jeong'],
["눈빛털대호",6,59,'water',0,1,'jeong'],
["적호",4,57,'fire',{fire:10},0,'do'],
["대호",5,61,'metal',0,0,'gong'],
["백두산호랑이",6,62,'metal',0,1,'gong'],
["흰갈기적호",7,60,'fire',{fire:25},1,'do'],
["비호",8,64,'fire',0,2,'do'],
["기린",9,65,'yang',0,3,'yeong'],
["흰갈기호랑이",7,60,'metal',{earth:25},1,'gong'],
["산군",8,67,'wood',0,2,'gong'],
["아기백호",9,68,'metal',0,2,'gong'],
["어린백호",10,69,'yang',0,3,'gong'],
["환령백호",11,70,'yang',0,3,'gong'],
["백호",12,71,'yang|metal',0,4,'gong'],
["아기곰",3,1,'earth',{earth:5},0,'yeong'],
["곰돌이",4,73,'earth',{earth:10},0,'yeong'],
["흑곰",5,74,'earth',0,0,'yeong'],
["반달곰",6,75,'earth',0,1,'yeong'],
["보라곰돌이",4,73,'water',{water:10},0,'jeong'],
["청웅",5,77,'water',0,0,'jeong'],
["백곰",6,78,'water',0,1,'jeong'],
["숲여우",3,null,'wood',0,0,'do'],
["잎여우",4,80,'wood',0,0,'do'],
["등불여우",5,81,'wood',0,0,'do'],
["녹림여우",6,82,'wood',0,1,'do'],
["흙너구리",3,null,'earth',0,0,'seup'],
["돌너구리",4,84,'earth',0,0,'seup'],
["산너구리",5,85,'earth',0,0,'seup'],
["너구리도사",6,86,'earth',0,1,'seup'],
["은늑대",3,null,'metal',0,0,'gong'],
["쇠늑대",4,88,'metal',0,0,'gong'],
["검광늑대",5,89,'metal',0,0,'gong'],
["철령늑대",6,90,'metal',0,1,'gong'],
["흙학",4,null,'earth',0,0,'yeong'],
["지맥학",5,92,'earth',0,0,'yeong'],
["대지학",6,93,'earth',0,1,'yeong'],
["나무까치",4,null,'wood',0,0,'do'],
["연리까치",5,95,'wood',0,0,'do'],
["고목까치",6,96,'wood',0,1,'do'],
["흙뱀",4,null,'earth',0,0,'seup'],
["지룡뱀",5,98,'earth',0,0,'seup'],
["황토구렁이",6,99,'earth',0,1,'seup'],
["녹사",4,null,'wood',0,0,'gong'],
["수풀뱀",5,101,'wood',0,0,'gong'],
["수풀구렁이",6,102,'wood',0,1,'gong'],
["쇠거북",4,null,'metal',0,0,'do'],
["철갑거북",5,104,'metal',0,0,'do'],
["흑철거북",6,105,'metal',0,1,'do'],
["흙거북",4,null,'earth',0,0,'yeong'],
["반석거북",5,107,'earth',0,0,'yeong'],
["대지거북",6,108,'earth',0,1,'yeong'],
["마당냥",4,null,'earth',0,0,'seup'],
["흙요묘",5,110,'earth',0,0,'seup'],
["지령냥",6,111,'earth',0,1,'seup'],
["쇠표범",4,null,'metal',0,0,'gong'],
["광폭표범",5,113,'metal',0,0,'gong'],
["백철표범",6,114,'metal',0,1,'gong'],
["물곰",4,null,'water',0,0,'jeong'],
["수맥곰",5,116,'water',0,0,'jeong'],
["옥천곰",6,117,'water',0,1,'jeong'],
["불곰",4,null,'fire',0,0,'do'],
["열기곰",5,119,'fire',0,0,'do'],
["홍염곰",6,120,'fire',0,1,'do'],
["안개박쥐",7,null,'water',0,1,'jeong'],
["수월박쥐",8,122,'water',0,1,'jeong'],
["심연박쥐",9,123,'water',0,2,'jeong'],
["처마제비",7,null,'wood',0,1,'do'],
["영목제비",8,125,'wood',0,1,'do'],
["비익제비",9,126,'wood',0,2,'do'],
["불이무기",7,null,'fire',0,1,'do'],
["업화이무기",8,128,'fire',0,2,'do'],
["화룡",9,129,'fire',0,3,'do'],
["쇠이무기",7,null,'metal',0,1,'seup'],
["천철무기",8,131,'metal',0,2,'seup'],
["파괴룡",9,132,'metal',0,3,'seup'],
["갑옷거북",7,null,'metal',0,1,'yeong'],
["천검거북",8,134,'metal',0,1,'yeong'],
["금강거북",9,135,'metal',0,2,'yeong'],
["거석거북",7,null,'earth',0,1,'yeong'],
["산악거북",8,137,'earth',0,1,'yeong'],
["지맥거북",9,138,'earth',0,2,'yeong'],
["물호랑이",7,null,'water',0,1,'jeong'],
["벽파호랑이",8,140,'water',0,2,'jeong'],
["천수호랑이",9,141,'water',0,3,'jeong'],
["쇠호랑이",7,null,'metal',0,1,'gong'],
["천검호랑이",8,143,'metal',0,2,'gong'],
["금강호랑이",9,144,'metal',0,3,'gong'],
["음양알",1,null,'neutral',0,0,'do'],
["음양유체",2,146,'neutral',0,0,'jeong'],
["일요의정",3,147,'yang',{fire:5,water:5},1,'seup'],
["양기씨앗",4,148,'yang',{fire:10,water:10},1,'seup'],
["열풍유체",5,149,'yang',0,1,'seup'],
["양기아기수",6,150,'yang',0,2,'seup'],
["양기범",4,148,'yang',{fire:10,wood:10},1,'seup'],
["태양맹호",5,152,'yang',0,1,'seup'],
["일양신호",6,153,'yang',0,2,'seup'],
["질풍야수",7,151,'yang',{wood:25,yy:25},2,'seup'],
["광풍맹호",8,155,'yang',0,2,'seup'],
["악풍비수",9,156,'yang',0,2,'seup'],
["폭풍의흉조",10,157,'yang',0,3,'seup'],
["파멸질풍수",11,158,'yang',0,3,'seup'],
["궁기",12,159,'yang|wood',0,4,'seup'],
["철턱짐승",7,151,'yang',{yy:25,fire:25},2,'seup'],
["포식야수",8,161,'yang',0,2,'seup'],
["탐욕의맹수",9,162,'yang',0,2,'seup'],
["폭식거수",10,163,'yang',0,3,'seup'],
["무한포식자",11,164,'yang',0,3,'seup'],
["도철",12,165,'yang|fire',0,4,'seup'],
["월요의정",3,147,'yin',{metal:5,earth:5},1,'yeong'],
["음영씨앗",4,167,'yin',{water:10,wood:10},1,'yeong'],
["심연유체",5,168,'yin',0,1,'yeong'],
["음기아기수",6,169,'yin',0,2,'yeong'],
["음영룡아",4,167,'yin',{water:10,earth:10},1,'yeong'],
["심음교룡",5,171,'yin',0,1,'yeong'],
["태음신룡",6,172,'yin',0,2,'yeong'],
["기류정령",7,170,'yin',{yy:25,water:25},2,'yeong'],
["몽환수",8,174,'yin',0,2,'yeong'],
["와류괴수",9,175,'yin',0,2,'yeong'],
["심연의사자",10,176,'yin',0,3,'yeong'],
["혼세마수",11,177,'yin',0,3,'yeong'],
["혼돈",12,178,'yin|water',0,4,'yeong'],
["철완맹수",7,170,'yin',{yy:25,metal:25},2,'yeong'],
["분노의괴수",8,180,'yin',0,2,'yeong'],
["파쇄거수",9,181,'yin',0,2,'yeong'],
["불굴의흉수",10,182,'yin',0,3,'yeong'],
["광폭대괴수",11,183,'yin',0,3,'yeong'],
["도올",12,184,'yin|metal',0,4,'yeong'],
["화요의정",3,147,'fire',{fire:5},1,'do'],
["불씨병아리",4,186,'fire',{fire:10,wood:5},1,'do'],
["화계",5,187,'fire',0,1,'do'],
["염화신계",6,188,'fire|wood',0,2,'do'],
["불꽃강아지",4,186,'fire',{fire:10,earth:5},1,'do'],
["열화견",5,190,'fire',0,1,'do'],
["홍련신견",6,191,'fire|earth',0,2,'do'],
["수요의정",3,147,'water',{water:5},1,'jeong'],
["물방울뱀",4,193,'water',{water:10,earth:5},1,'jeong'],
["수류사",5,194,'water',0,1,'jeong'],
["벽수신사",6,195,'water|earth',0,2,'jeong'],
["이슬양",4,193,'water',{water:10,wood:5},1,'jeong'],
["수연양",5,197,'water',0,1,'jeong'],
["천수신양",6,198,'water|wood',0,2,'jeong'],
["목요의정",3,147,'wood',{wood:5},1,'gong'],
["가지원숭이",4,200,'wood',{wood:10,water:5},1,'gong'],
["거목원숭이",5,201,'wood',0,1,'gong'],
["울목신원",6,202,'wood|water',0,2,'gong'],
["새싹토끼",4,200,'wood',{wood:10,earth:5},1,'seup'],
["수목토끼",5,204,'wood',0,1,'seup'],
["청목신토",6,205,'wood|earth',0,2,'seup'],
["금요의정",3,147,'metal',{metal:5},1,'seup'],
["철쥐",4,207,'metal',{metal:10,wood:5},1,'seup'],
["강철쥐",5,208,'metal',0,1,'seup'],
["금속신서",6,209,'metal|wood',0,2,'seup'],
["송아지철우",4,207,'metal',{metal:10,earth:5},1,'gong'],
["청동소",5,211,'metal',0,1,'gong'],
["철갑신우",6,212,'metal|earth',0,2,'gong'],
["토요의정",3,147,'earth',{earth:5},1,'gong'],
["흙망아지",4,214,'earth',{earth:10,metal:5},1,'gong'],
["대지준마",5,215,'earth',0,1,'gong'],
["후토신마",6,216,'earth|metal',0,2,'gong'],
["흙돼지",4,214,'earth',{earth:10,fire:5},1,'do'],
["대지멧돼지",5,218,'earth',0,1,'do'],
["지덕신돈",6,219,'earth|fire',0,2,'do'],
["성탄알",1,null,'neutral',0,0,'gong'],
["눈꽃유체",2,221,'neutral',0,0,'jeong'],
["눈요정",3,222,'water',{water:5},1,'jeong'],
["눈덩이요정",4,223,'water',{water:10},1,'jeong'],
["꼬마눈사람",5,224,'water',0,1,'jeong'],
["목도리눈사람",6,225,'water',0,1,'jeong'],
["눈꽃요정",4,223,'water',{wood:10},1,'jeong'],
["서리마녀",5,227,'water',0,1,'jeong'],
["눈의여왕",6,228,'yin',0,2,'yeong'],
["신사모자눈사람",7,226,'water',{water:25},2,'jeong'],
["산타모자눈사람",8,230,'water',0,2,'jeong'],
["큰눈사람",9,231,'water',0,2,'jeong'],
["눈눈사람",10,232,'water',0,3,'jeong'],
["눈눈눈사람",11,233,'water',0,3,'jeong'],
["산타클로스노우",12,234,'yang|water',0,4,'jeong'],
["네모눈사람",7,226,'water',{wood:25},2,'yeong'],
["얼어붙은눈사람",8,236,'water',0,2,'yeong'],
["고드름요정",9,237,'water',0,2,'yeong'],
["혹한의요정",10,238,'yin',0,3,'yeong'],
["겨울밤의요정",11,239,'yin',0,3,'yeong'],
["잭프로스트",12,240,'yin|water',0,4,'yeong'],
["장난감요정",3,222,'fire',{fire:5},1,'gong'],
["선물요정",4,242,'fire',{fire:10},1,'gong'],
["붉은모자선물요정",5,243,'fire',0,1,'gong'],
["아기산타",6,244,'fire',0,2,'gong'],
["선물상자",4,242,'wood',{wood:10},1,'do'],
["커다란선물상자",5,246,'wood',0,1,'do'],
["잭인더박스",6,247,'wood',0,1,'do'],
["재뭍은산타",7,245,'fire',{fire:25},2,'gong'],
["하나별산타",8,249,'fire',0,2,'gong'],
["둘별산타",9,250,'fire',0,2,'gong'],
["샛별산타",10,251,'yang',0,3,'seup'],
["겨울별산타",11,252,'yang',0,3,'seup'],
["산타클로스",12,253,'yang|fire',0,4,'seup'],
["졸린산타",7,245,'water',{water:25},2,'do'],
["눈토끼정령",8,255,'water',0,2,'do'],
["북극여우정령",9,256,'water',0,2,'do'],
["북극곰정령",10,257,'water',0,3,'do'],
["예티정령",11,258,'water',0,3,'do'],
["크람푸스",12,259,'yin|wood',0,4,'do'],
["나뭇가지요정",3,222,'wood',{wood:5},1,'do'],
["나무요정",4,261,'wood',{wood:10},1,'do'],
["리스요정",5,262,'wood',0,1,'do'],
["트리요정",6,263,'wood',0,2,'do'],
["깎인나무요정",4,261,'wood',{earth:10},1,'yeong'],
["장난감병정",5,265,'wood',0,1,'yeong'],
["호두까기왕자",6,266,'wood',0,2,'yeong'],
["종요정",3,222,'metal',{metal:5},1,'seup'],
["징글벨요정",4,268,'metal',{metal:10},1,'seup'],
["캐롤요정",5,269,'metal',0,1,'seup'],
["성탄대종정령",6,270,'metal',0,2,'seup'],
["쿠키반죽요정",4,268,'earth',{earth:10},1,'gong'],
["진저브레드맨",5,272,'earth',0,1,'gong'],
["진저브레드킹",6,273,'earth',0,2,'gong'],
["아기순록",3,222,'earth',{earth:5},1,'yeong'],
["반짝코순록",4,275,'earth',{earth:10},1,'yeong'],
["썰매순록",5,276,'earth',0,1,'yeong'],
["루돌프",6,277,'earth',0,2,'yeong'],
["흰사슴",4,275,'water',{water:10},1,'jeong'],
["얼음꽃사슴",5,279,'water',0,1,'jeong'],
["설화사슴",6,280,'water',0,2,'jeong']];
const POOL={"1": [2, 80, 84, 88], "9": [92, 95], "25": [98, 101], "41": [104, 107], "57": [110, 113], "73": [116, 119], "12": [122, 125], "28": [128, 131], "44": [134, 137], "60": [140, 143]};

const NAMES=[],FORMS={},ELOF=[],GRADE_N=[],TRAIT=[];
SP.forEach((r,no)=>{NAMES[no]=r[0];FORMS[no]={st:r[1],parent:r[2],cond:r[4]||null};ELOF[no]=r[3];GRADE_N[no]=r[5];TRAIT[no]=r[6];});
const TRAITN={gong:'공력',do:'도력',yeong:'영력',jeong:'정화력',seup:'습득력'};
/* ===== 스타즈렐름 등급 환수 (도감 282~ · s1-00 형식 표시) ===== */
const GBASE=600,GBASE_OLD=282,GOLD_N=33,GSER=[['s1',21],['s2',12],['s03',10],['s04',19],['s05',37]],GUEST_ST=9,GUEST_MAX=99,G_DUAL_W=.1,G_EGG_LV=10,G_BABY_LV=30;
const GUEST_INFO={
 's1-00':['우주비행사알','fire'],'s1-01':['휴먼유체','yin'],'s1-02':['컴패니언유체','yin'],
 's1-03':['아이쓰','yin|water'],'s1-04':['눈보','yin|water'],'s1-05':['퍄퍄','yang|wood'],'s1-06':['레피','yang|wood'],
 's1-07':['꼬리','fire'],'s1-08':['루비','fire'],'s1-09':['세이','wood'],'s1-10':['고목령','wood'],'s1-11':['들레','yin'],'s1-12':['포우','yin'],
 's1-13':['와플','yang'],'s1-14':['동지·옹심·조랭이','yang'],'s1-15':['지구인','earth'],'s1-16':['크리미','earth'],'s1-17':['아롬','metal'],'s1-18':['루파핑','metal'],
 's1-19':['해달','water'],'s1-20':['루미','water'],
 's2-00':['치이카와알','fire'],'s2-01':['치이카와유체','yang'],'s2-02':['아이쓰','yang|water'],'s2-03':['퍄퍄','yang|wood'],'s2-04':['꼬리','fire'],
 's2-05':['세이','metal'],'s2-06':['들레','metal'],'s2-07':['와플','earth'],'s2-08':['지구','yang'],'s2-09':['아롬','yin'],'s2-10':['해달','water'],'s2-11':['군','yin'],
 's03-00':['구름알','yang'],'s03-01':['팔괘구름유체','yin'],'s03-02':['하늘몽','yang|metal'],'s03-03':['포근소','yin'],'s03-04':['우릉이','wood'],'s03-05':['살랑다람','yang'],'s03-06':['퐁꿀이','water'],'s03-07':['따끈삐','fire'],'s03-08':['산들멍','earth'],'s03-09':['방글양','metal'],
 's04-00':['타로환수알','yin|yang'],'s04-01':['별빛타로냥','yin|yang'],'s04-02':['아이스스타','yin|yang'],'s04-03':['퍄퍄','yin|yang'],'s04-04':['주디','yin|yang'],'s04-05':['육감','yin|yang'],'s04-06':['꼬리','yin|yang'],
 's04-07':['군','yin|yang'],'s04-08':['너츠','yin|yang'],'s04-09':['솔티','yin|yang'],'s04-10':['들레&노들레','yin|yang'],'s04-11':['세이','yin|yang'],'s04-12':['볼라모트','yin|yang'],
 's05-00':['북두성알','neutral'],'s05-01':['별빛유체','neutral'],'s05-02':['탐랑그리핀','yang'],'s05-03':['꼬마 탐랑','yang'],'s05-04':['탐랑 별왕자','yang'],'s05-05':['천추성 탐랑','yang'],'s05-06':['탐랑성군','yang'],'s05-07':['거문올빼미','yin'],'s05-08':['꼬마 거문','yin'],'s05-09':['거문 밤마녀','yin'],'s05-10':['천선성 거문','yin'],'s05-11':['거문성군','yin'],'s05-12':['녹존불사조','fire'],'s05-13':['꼬마 녹존','fire'],'s05-14':['녹존 불꽃검사','fire'],'s05-15':['천기성 녹존','fire'],'s05-16':['녹존성군','fire'],'s05-17':['문곡물뱀','water'],'s05-18':['꼬마 문곡','water'],'s05-19':['문곡 시간술사','water'],'s05-20':['천권성 문곡','water'],'s05-21':['문곡성군','water'],'s05-22':['염정골렘','earth'],'s05-23':['꼬마 염정','earth'],'s05-24':['염정 별모래심판관','earth'],'s05-25':['옥형성 염정','earth'],'s05-26':['염정성군','earth'],'s05-27':['무곡아기사슴','wood'],'s05-28':['꼬마 무곡','wood'],'s05-29':['무곡 번개드루이드','wood'],'s05-30':['개양성 무곡','wood'],'s05-31':['무곡성군','wood'],'s05-32':['파군늑대','metal'],'s05-33':['꼬마 파군','metal'],'s05-34':['파군 별기사','metal'],'s05-35':['요광성 파군','metal'],'s05-36':['파군성군','metal'],
 's04-13':['와플&조랭&옹심&동지','yin|yang'],'s04-14':['주니','yin|yang'],'s04-15':['지구인','yin|yang'],'s04-16':['아롬','yin|yang'],'s04-17':['끄곰','yin|yang'],'s04-18':['해달','yin|yang']};
const GID=[];GSER.forEach(([s,n])=>{for(let k=0;k<n;k++)GID.push(s+'-'+String(k).padStart(2,'0'));});
const gno=id=>GBASE+GID.indexOf(id);
const GTR={'s05-00':'yeong','s05-01':'yeong','s05-02':'do','s05-03':'do','s05-04':'do','s05-05':'do','s05-06':'do','s05-07':'yeong','s05-08':'yeong','s05-09':'yeong','s05-10':'yeong','s05-11':'yeong','s05-12':'gong','s05-13':'gong','s05-14':'gong','s05-15':'gong','s05-16':'gong','s05-17':'seup','s05-18':'seup','s05-19':'seup','s05-20':'seup','s05-21':'seup','s05-22':'jeong','s05-23':'jeong','s05-24':'jeong','s05-25':'jeong','s05-26':'jeong','s05-27':'jeong','s05-28':'jeong','s05-29':'jeong','s05-30':'jeong','s05-31':'jeong','s05-32':'gong','s05-33':'gong','s05-34':'gong','s05-35':'gong','s05-36':'gong','s03-00':'do','s03-01':'seup','s03-02':'gong','s03-03':'jeong','s03-04':'do','s03-05':'seup','s03-06':'jeong','s03-07':'gong','s03-08':'yeong','s03-09':'yeong',
 's04-00':'yeong','s04-01':'seup','s04-02':'jeong','s04-03':'gong','s04-04':'do','s04-05':'jeong','s04-06':'gong','s04-07':'seup','s04-08':'gong','s04-09':'yeong','s04-10':'jeong','s04-11':'do','s04-12':'seup','s04-13':'yeong','s04-14':'do','s04-15':'seup','s04-16':'jeong','s04-17':'gong','s04-18':'yeong'};
GID.forEach((id,k)=>{const no=GBASE+k,[sr,nn]=id.split('-'),n=+nn;NAMES[no]=(GUEST_INFO[id]&&GUEST_INFO[id][0])||('스타즈렐름 '+id);ELOF[no]=(GUEST_INFO[id]&&GUEST_INFO[id][1])||'neutral';GRADE_N[no]=-1;TRAIT[no]=GTR[id]||'seup';
 if(n===0)FORMS[no]={st:1,parent:null,cond:null};
 else if(sr==='s1'&&n<=2)FORMS[no]={st:2,parent:gno('s1-00'),cond:null};
 else if(sr!=='s1'&&n===1)FORMS[no]={st:2,parent:gno(sr+'-00'),cond:null};
 else FORMS[no]={st:GUEST_ST,parent:sr==='s1'?gno(n%2?'s1-01':'s1-02'):gno(sr+'-01'),cond:{guest:1}};});
const isGuest=no=>no>=GBASE&&no<GBASE+GID.length;
const isGFinal=no=>isGuest(no)&&!isBd(no)&&FORMS[no].st===GUEST_ST;
const gidOf=no=>GID[no-GBASE];
const gSer=no=>gidOf(no).split('-')[0];
/* 북두칠성(s05): 손님 등급이지만 1~12단계로 크는 시리즈 · 3단계에서 주속성으로 7성 분기 */
const isBd=no=>isGuest(no)&&gSer(no)==='s05';
const isXmasNo=no=>no>=221&&no<282;
const spSer=no=>isXmasNo(no)?'sx':isGuest(no)?gSer(no):null;
function parseDexNo(v){v=String(v||'').trim().toLowerCase();{const m=v.match(/^(\d+)-0?([123])$/);if(m){const r=TR_SP.find(x=>x[2]===+m[1]&&x[3]===+m[2]);if(r)return r[0];}}if(/^s\d+-\d+$/.test(v)){const [a,b]=v.split('-');const k=GID.indexOf(a+'-'+String(+b).padStart(2,'0'));return k<0?-1:GBASE+k;}if(!/^\d+$/.test(v))return -1;const n=+v;return n<GBASE&&NAMES[n]!=null?n:-1;}
const dexNo=no=>typeof isYs==='function'&&isYs(no)?'y-'+String(no-900).padStart(2,'0'):isGuest(no)?gidOf(no):isTr(no)?String(FORMS[no].base).padStart(2,'0')+'-0'+FORMS[no].tr:String(no).padStart(2,'0');
/* ===== 도깨비알 계통 (282~408) — 자동 생성: gen/dkdata.py ===== */
const DK_SP=[[282, "도깨비알", 1, 1, null, "neutral", 0, "do"], [283, "도깨비불", 2, 2, 282, "neutral", 0, "do"], [284, "너울불", 3, 3, 283, "fire", 5, "do"], [285, "불티동이", 4, 5, 284, "fire", 5, "do"], [286, "불도깨비", 6, 8, 285, "fire", 5, "do"], [287, "유성", 9, 11, 286, "fire|yang", 7, "do"], [288, "주작칠전사·유성", 12, 12, 287, "fire|yang", 9, "do"], [289, "성일마", 9, 9, 286, "fire|yang", 3, "do"], [290, "유귀", 9, 11, 286, "fire|yin", 7, "yeong"], [291, "주작칠전사·유귀", 12, 12, 290, "fire|yin", 9, "yeong"], [292, "귀금양", 9, 9, 286, "fire|yin", 3, "yeong"], [293, "유진", 9, 11, 286, "fire|yang", 7, "do"], [294, "주작칠전사·유진", 12, 12, 293, "fire|yang", 9, "do"], [295, "진수인", 9, 9, 286, "fire", 3, "do"], [296, "유정", 9, 11, 286, "fire|water", 7, "jeong"], [297, "주작칠전사·유정", 12, 12, 296, "fire|water", 9, "jeong"], [298, "정목한", 9, 9, 286, "fire|water", 3, "jeong"], [299, "유유", 9, 11, 286, "fire|wood", 7, "gong"], [300, "주작칠전사·유유", 12, 12, 299, "fire|wood", 9, "gong"], [301, "류토장", 9, 9, 286, "fire|wood", 3, "gong"], [302, "유익", 9, 11, 286, "fire|metal", 7, "gong"], [303, "주작칠전사·유익", 12, 12, 302, "fire|metal", 9, "gong"], [304, "익화사", 9, 9, 286, "fire|metal", 3, "gong"], [305, "유장", 9, 11, 286, "fire|earth", 7, "jeong"], [306, "주작칠전사·유장", 12, 12, 305, "fire|earth", 9, "jeong"], [307, "장월록", 9, 9, 286, "fire|earth", 3, "jeong"], [308, "지귀", 6, 8, 285, "fire", 5, "do"], [309, "화귀", 9, 9, 308, "fire", 5, "do"], [310, "아람불", 3, 3, 283, "wood", 5, "gong"], [311, "잎새동이", 4, 5, 310, "wood", 5, "gong"], [312, "독각귀", 6, 8, 311, "wood", 5, "gong"], [313, "뢰각", 9, 11, 312, "wood|yang", 7, "seup"], [314, "청룡칠전사·뢰각", 12, 12, 313, "wood|yang", 10, "seup"], [315, "각목교", 9, 9, 312, "wood|yang", 3, "seup"], [316, "뢰방", 9, 11, 312, "wood|yin", 7, "yeong"], [317, "청룡칠전사·뢰방", 12, 12, 316, "wood|yin", 10, "yeong"], [318, "방일토", 9, 9, 312, "wood|yin", 3, "yeong"], [319, "뢰항", 9, 11, 312, "wood|fire", 7, "do"], [320, "청룡칠전사·뢰항", 12, 12, 319, "wood|fire", 10, "do"], [321, "항금룡", 9, 9, 312, "wood|fire", 3, "do"], [322, "뢰기", 9, 11, 312, "wood|water", 7, "jeong"], [323, "청룡칠전사·뢰기", 12, 12, 322, "wood|water", 10, "jeong"], [324, "기수표", 9, 9, 312, "wood|water", 3, "jeong"], [325, "뢰미", 9, 11, 312, "wood|yin", 7, "gong"], [326, "청룡칠전사·뢰미", 12, 12, 325, "wood|yin", 10, "gong"], [327, "미화호", 9, 9, 312, "wood", 3, "gong"], [328, "뢰심", 9, 11, 312, "wood|metal", 7, "gong"], [329, "청룡칠전사·뢰심", 12, 12, 328, "wood|metal", 10, "gong"], [330, "심월호", 9, 9, 312, "wood|metal", 3, "gong"], [331, "뢰저", 9, 11, 312, "wood|earth", 7, "jeong"], [332, "청룡칠전사·뢰저", 12, 12, 331, "wood|earth", 10, "jeong"], [333, "저토학", 9, 9, 312, "wood|earth", 3, "jeong"], [334, "두두리", 6, 8, 311, "wood", 5, "gong"], [335, "이매", 9, 9, 334, "wood", 5, "gong"], [336, "벼림불", 3, 3, 283, "metal", 5, "seup"], [337, "벼림동이", 4, 5, 336, "metal", 5, "seup"], [338, "술불미또", 6, 8, 337, "metal", 5, "seup"], [339, "예규", 9, 11, 338, "metal|yang", 7, "seup"], [340, "백호칠전사·예규", 12, 12, 339, "metal|yang", 12, "seup"], [341, "규목랑", 9, 9, 338, "metal|yang", 3, "seup"], [342, "예묘", 9, 11, 338, "metal|yin", 7, "yeong"], [343, "백호칠전사·예묘", 12, 12, 342, "metal|yin", 12, "yeong"], [344, "묘일계", 9, 9, 338, "metal|yin", 3, "yeong"], [345, "예필", 9, 11, 338, "metal|fire", 7, "do"], [346, "백호칠전사·예필", 12, 12, 345, "metal|fire", 12, "do"], [347, "필월오", 9, 9, 338, "metal|fire", 3, "do"], [348, "예삼", 9, 11, 338, "metal|water", 7, "jeong"], [349, "백호칠전사·예삼", 12, 12, 348, "metal|water", 12, "jeong"], [350, "삼수원", 9, 9, 338, "metal|water", 3, "jeong"], [351, "예루", 9, 11, 338, "metal|wood", 7, "gong"], [352, "백호칠전사·예루", 12, 12, 351, "metal|wood", 12, "gong"], [353, "루금구", 9, 9, 338, "metal|wood", 3, "gong"], [354, "예자", 9, 11, 338, "metal|yin", 7, "gong"], [355, "백호칠전사·예자", 12, 12, 354, "metal|yin", 12, "gong"], [356, "자화후", 9, 9, 338, "metal", 3, "gong"], [357, "예위", 9, 11, 338, "metal|earth", 7, "jeong"], [358, "백호칠전사·예위", 12, 12, 357, "metal|earth", 12, "jeong"], [359, "위토치", 9, 9, 338, "metal|earth", 3, "jeong"], [360, "불가사리", 6, 8, 337, "metal", 5, "seup"], [361, "불가살", 9, 9, 360, "metal", 5, "seup"], [362, "여울불", 3, 3, 283, "water", 5, "jeong"], [363, "이슬동이", 4, 5, 362, "water", 5, "jeong"], [364, "물굽이", 6, 8, 363, "water", 5, "jeong"], [365, "월위", 9, 11, 364, "water|yang", 7, "seup"], [366, "현무칠전사·월위", 12, 12, 365, "water|yang", 11, "seup"], [367, "위월연", 9, 9, 364, "water|yang", 3, "seup"], [368, "월녀", 9, 11, 364, "water|yin", 7, "yeong"], [369, "현무칠전사·월녀", 12, 12, 368, "water|yin", 11, "yeong"], [370, "녀토복", 9, 9, 364, "water|yin", 3, "yeong"], [371, "월실", 9, 11, 364, "water|fire", 7, "do"], [372, "현무칠전사·월실", 12, 12, 371, "water|fire", 11, "do"], [373, "실화저", 9, 9, 364, "water|fire", 3, "do"], [374, "월허", 9, 11, 364, "water|yin", 7, "jeong"], [375, "현무칠전사·월허", 12, 12, 374, "water|yin", 11, "jeong"], [376, "허일서", 9, 9, 364, "water", 3, "jeong"], [377, "월벽", 9, 11, 364, "water|wood", 7, "gong"], [378, "현무칠전사·월벽", 12, 12, 377, "water|wood", 11, "gong"], [379, "벽수유", 9, 9, 364, "water|wood", 3, "gong"], [380, "월우", 9, 11, 364, "water|metal", 7, "gong"], [381, "현무칠전사·월우", 12, 12, 380, "water|metal", 11, "gong"], [382, "우금우", 9, 9, 364, "water|metal", 3, "gong"], [383, "월두", 9, 11, 364, "water|earth", 7, "jeong"], [384, "현무칠전사·월두", 12, 12, 383, "water|earth", 11, "jeong"], [385, "두목해", 9, 9, 364, "water|earth", 3, "jeong"], [386, "풍어귀", 6, 8, 363, "water", 5, "jeong"], [387, "망량", 9, 9, 386, "water", 5, "jeong"], [388, "마루불", 3, 3, 283, "earth", 5, "jeong"], [389, "옹기동이", 4, 5, 388, "earth", 5, "jeong"], [390, "철융신", 6, 8, 389, "earth", 6, "jeong"], [391, "터주대감", 9, 11, 390, "earth", 6, "jeong"], [392, "삼신·대지모", 12, 12, 391, "yin|earth", 8, "jeong"], [393, "업신도깨비", 6, 8, 389, "earth", 5, "jeong"], [394, "지신", 9, 9, 393, "earth", 6, "jeong"], [395, "해오름불", 3, 3, 283, "yang", 5, "seup"], [396, "화덕동이", 4, 5, 395, "yang", 5, "seup"], [397, "조왕신", 6, 8, 396, "yang", 6, "seup"], [398, "성주대신", 9, 11, 397, "yang", 6, "seup"], [399, "삼신·광명신", 12, 12, 398, "yang|fire", 8, "seup"], [400, "제석도깨비", 6, 8, 396, "yang", 5, "seup"], [401, "비형랑", 9, 9, 400, "yang", 6, "seup"], [402, "여우불", 3, 3, 283, "yin", 5, "yeong"], [403, "정화동이", 4, 5, 402, "yin", 5, "yeong"], [404, "우물신", 6, 8, 403, "yin", 6, "yeong"], [405, "문신장", 9, 11, 404, "yin", 6, "yeong"], [406, "삼신·수명신", 12, 12, 405, "yin|water", 8, "yeong"], [407, "측신도깨비", 6, 8, 403, "yin", 5, "yeong"], [408, "길달", 9, 9, 407, "yin", 6, "yeong"]];
const DK_RULE={"282": {"t": "one", "to": 283}, "283": {"t": "el", "m": {"fire": 284, "wood": 310, "metal": 336, "water": 362, "earth": 388}, "yy": [395, 402]}, "284": {"t": "one", "to": 285}, "285": {"t": "split", "l": [286, 308], "w": [1, 1]}, "287": {"t": "all6", "to": 288}, "290": {"t": "all6", "to": 291}, "293": {"t": "all6", "to": 294}, "296": {"t": "all6", "to": 297}, "299": {"t": "all6", "to": 300}, "302": {"t": "all6", "to": 303}, "305": {"t": "all6", "to": 306}, "286": {"t": "arrow", "s": [[287, 289], [290, 292], [293, 295], [296, 298], [299, 301], [302, 304], [305, 307]]}, "308": {"t": "one", "to": 309}, "310": {"t": "one", "to": 311}, "311": {"t": "split", "l": [312, 334], "w": [1, 1]}, "313": {"t": "all6", "to": 314}, "316": {"t": "all6", "to": 317}, "319": {"t": "all6", "to": 320}, "322": {"t": "all6", "to": 323}, "325": {"t": "all6", "to": 326}, "328": {"t": "all6", "to": 329}, "331": {"t": "all6", "to": 332}, "312": {"t": "arrow", "s": [[313, 315], [316, 318], [319, 321], [322, 324], [325, 327], [328, 330], [331, 333]]}, "334": {"t": "one", "to": 335}, "336": {"t": "one", "to": 337}, "337": {"t": "split", "l": [338, 360], "w": [1, 1]}, "339": {"t": "all6", "to": 340}, "342": {"t": "all6", "to": 343}, "345": {"t": "all6", "to": 346}, "348": {"t": "all6", "to": 349}, "351": {"t": "all6", "to": 352}, "354": {"t": "all6", "to": 355}, "357": {"t": "all6", "to": 358}, "338": {"t": "arrow", "s": [[339, 341], [342, 344], [345, 347], [348, 350], [351, 353], [354, 356], [357, 359]]}, "360": {"t": "one", "to": 361}, "362": {"t": "one", "to": 363}, "363": {"t": "split", "l": [364, 386], "w": [1, 1]}, "365": {"t": "all6", "to": 366}, "368": {"t": "all6", "to": 369}, "371": {"t": "all6", "to": 372}, "374": {"t": "all6", "to": 375}, "377": {"t": "all6", "to": 378}, "380": {"t": "all6", "to": 381}, "383": {"t": "all6", "to": 384}, "364": {"t": "arrow", "s": [[365, 367], [368, 370], [371, 373], [374, 376], [377, 379], [380, 382], [383, 385]]}, "386": {"t": "one", "to": 387}, "388": {"t": "one", "to": 389}, "389": {"t": "split", "l": [390, 393], "w": [1, 9]}, "390": {"t": "one", "to": 391}, "391": {"t": "all6", "to": 392}, "393": {"t": "one", "to": 394}, "395": {"t": "one", "to": 396}, "396": {"t": "split", "l": [397, 400], "w": [1, 9]}, "397": {"t": "one", "to": 398}, "398": {"t": "all6", "to": 399}, "400": {"t": "one", "to": 401}, "402": {"t": "one", "to": 403}, "403": {"t": "split", "l": [404, 407], "w": [1, 9]}, "404": {"t": "one", "to": 405}, "405": {"t": "all6", "to": 406}, "407": {"t": "one", "to": 408}};
const DK_SK={"282": ["뿔알 데굴박치기", "shock", "neutral"], "283": ["도깨비불 깜빡", "orbs", "neutral"], "284": ["너울 불꽃", "wave", "fire"], "285": ["불티 머리박치기", "burst", "fire"], "286": ["화염 방망이 뚝딱", "slash", "fire"], "287": ["주작 염광검", "slash", "fire"], "288": ["주작 비상검", "pillar", "fire"], "289": ["태양마 돌진", "shock", "fire"], "290": ["귀화 연권", "burst", "dark"], "291": ["주작 귀화권", "burst", "fire"], "292": ["요화 홀림불", "orbs", "dark"], "293": ["진화 철퇴", "rock", "fire"], "294": ["주작 진천퇴", "shock", "fire"], "295": ["지열 분출", "pillar", "fire"], "296": ["정화 석장", "orbs", "water"], "297": ["주작 정화진", "pillar", "holy"], "298": ["청염 흡기", "vortex", "water"], "299": ["유화 창격", "beam", "fire"], "300": ["주작 천화창", "beam", "fire"], "301": ["버들 탄막", "rain", "wood"], "302": ["익화 선풍", "vortex", "fire"], "303": ["주작 열풍선", "vortex", "fire"], "304": ["익사 관통", "beam", "fire"], "305": ["장염 부적", "orbs", "earth"], "306": ["주작 염서진", "rain", "fire"], "307": ["염장 확산", "shock", "fire"], "308": ["그리움의 불길", "burst", "blood"], "309": ["탑돌이 화염", "pillar", "fire"], "310": ["밤송이 톡", "ball", "wood"], "311": ["연잎 우산 빙글", "vortex", "wood"], "312": ["외다리 씨름", "shock", "wood"], "313": ["청룡 뇌각검", "slash", "wood"], "314": ["청룡 뇌광참", "thunder", "thunder"], "315": ["교룡 돌격", "shock", "wood"], "316": ["뢰방 연격", "burst", "dark"], "317": ["청룡 뇌권", "thunder", "thunder"], "318": ["월영 도약", "slash", "yin"], "319": ["항뢰 철퇴", "rock", "fire"], "320": ["청룡 낙뢰퇴", "thunder", "thunder"], "321": ["승룡 화염", "pillar", "fire"], "322": ["기류 석장", "wave", "water"], "323": ["청룡 해류진", "wave", "water"], "324": ["풍랑 질주", "slash", "water"], "325": ["뢰미 섬광창", "beam", "thunder"], "326": ["청룡 천뢰창", "thunder", "thunder"], "327": ["들불 꼬리", "rain", "fire"], "328": ["심풍 선", "vortex", "wood"], "329": ["청룡 폭풍선", "vortex", "thunder"], "330": ["심안 일격", "claw", "yin"], "331": ["저뢰 부적", "orbs", "earth"], "332": ["청룡 뇌서진", "rain", "thunder"], "333": ["뿌리 수호", "vine", "earth"], "334": ["두두리 방망이", "rock", "wood"], "335": ["홀림 안개", "orbs", "wood"], "336": ["담금 불똥", "spike", "metal"], "337": ["땅땅 망치질", "shock", "metal"], "338": ["불미질 강타", "rock", "metal"], "339": ["백호 예규검", "slash", "metal"], "340": ["백호 섬광참", "slash", "holy"], "341": ["늑대 무리 습격", "claw", "metal"], "342": ["묘영 연권", "claw", "yin"], "343": ["백호 월영권", "burst", "yin"], "344": ["새벽 쪼기", "rain", "yang"], "345": ["필화 철추", "rock", "fire"], "346": ["백호 열강추", "shock", "fire"], "347": ["화익 기습", "rain", "fire"], "348": ["삼수 석장", "wave", "water"], "349": ["백호 수륜진", "vortex", "water"], "350": ["물흐름 봉술", "slash", "water"], "351": ["루목 관창", "beam", "metal"], "352": ["백호 천금창", "beam", "holy"], "353": ["추적 포위", "orbs", "metal"], "354": ["자영 부채", "vortex", "yin"], "355": ["백호 월하선", "vortex", "dark"], "356": ["쇠부리 난격", "spike", "metal"], "357": ["위토 부적", "orbs", "earth"], "358": ["백호 금서진", "rain", "metal"], "359": ["곡식 방벽", "shock", "earth"], "360": ["쇠 먹어치우기", "bite", "metal"], "361": ["불멸 용광", "burst", "fire"], "362": ["여울 물보라", "wave", "water"], "363": ["꼬마 비구름", "rain", "water"], "364": ["물굽이 너울", "wave", "water"], "365": ["월위 수월검", "slash", "water"], "366": ["현무 월광참", "slash", "ice"], "367": ["절벽 활강", "beam", "water"], "368": ["월녀 파랑권", "burst", "yin"], "369": ["현무 흑파권", "burst", "dark"], "370": ["어둠의 축복", "orbs", "dark"], "371": ["실화 철퇴", "rock", "fire"], "372": ["현무 증기퇴", "shock", "water"], "373": ["불씨 반격", "burst", "fire"], "374": ["허공 석장", "vortex", "yin"], "375": ["현무 허공진", "vortex", "dark"], "376": ["틈새 흡기", "bite", "yin"], "377": ["벽류 창", "beam", "water"], "378": ["현무 심해창", "beam", "dark"], "379": ["비늘 방벽", "shock", "earth"], "380": ["월우 빗살선", "rain", "water"], "381": ["현무 폭우선", "rain", "ice"], "382": ["무쇠 들이받기", "shock", "metal"], "383": ["두목 부적", "orbs", "water"], "384": ["현무 북두진", "pillar", "ice"], "385": ["시비 가르기", "pillar", "holy"], "386": ["풍어 그물", "wave", "water"], "387": ["심해 도깨비불", "orbs", "dark"], "388": ["산마루 낙석", "rock", "earth"], "389": ["항아리 콩콩", "shock", "earth"], "390": ["금줄 결계", "vine", "earth"], "391": ["터주 축복", "pillar", "earth"], "392": ["만물 개화", "vine", "wood"], "393": ["흉내 곳간털기", "rain", "earth"], "394": ["지신밟기", "shock", "earth"], "395": ["해오름", "pillar", "yang"], "396": ["햇불 휘두르기", "burst", "yang"], "397": ["정화수 부뚜막불", "orbs", "yang"], "398": ["성주 상량", "pillar", "holy"], "399": ["광명 강림", "pillar", "holy"], "400": ["흉내 방울 주술", "orbs", "yang"], "401": ["귀신 다리 놓기", "beam", "yang"], "402": ["여우불 꼬리", "orbs", "yin"], "403": ["정화 불꽃 빙글", "orbs", "dark"], "404": ["우물 물거울", "vortex", "water"], "405": ["문신 수문격", "slash", "dark"], "406": ["운명의 실", "vine", "yin"], "407": ["머리카락 세기", "vine", "dark"], "408": ["여우 둔갑", "vortex", "yin"]};
DK_SP.forEach(([no,nm,st,st2,par,el,g,tr])=>{NAMES[no]=nm;FORMS[no]={st,st2,parent:par,cond:null,dk:1};ELOF[no]=el;GRADE_N[no]=g;TRAIT[no]=tr;});
/* 십이지수비대(409~482) · 삼재(483~544): 도깨비와 같은 방식(한 모습이 여러 단계) · 규칙은 DK_RULE에 합쳐요 */
NL_SP.forEach(([no,nm,st,st2,par,el,g,tr])=>{NAMES[no]=nm;FORMS[no]={st,st2,parent:par,cond:null,dk:1};ELOF[no]=el;GRADE_N[no]=g;TRAIT[no]=tr;});
Object.assign(DK_RULE,NL_RULE);Object.assign(DK_SK,NL_SK);
/* 북두칠성 진화: 알(1) → 유체(2) → 3~5 / 6~8 / 9~10 / 11 / 12 · 양 탐랑 · 음 거문 · 화 녹존 · 수 문곡 · 토 염정 · 목 무곡 · 금 파군 */
(()=>{const g=k=>gno('s05-'+String(k).padStart(2,'0')),R=[[3,5],[6,8],[9,10],[11,11],[12,12]];FORMS[g(0)]={st:1,st2:1,parent:null,cond:null,dk:1};FORMS[g(1)]={st:2,st2:2,parent:g(0),cond:null,dk:1};DK_RULE[g(0)]={t:'one',to:g(1)};
 for(let s=0;s<7;s++)for(let f=0;f<5;f++){const no=g(2+s*5+f);FORMS[no]={st:R[f][0],st2:R[f][1],parent:f?no-1:g(1),cond:null,dk:1};if(f<4)DK_RULE[no]={t:'one',to:no+1};}
 DK_RULE[g(1)]={t:'el',m:{fire:g(12),water:g(17),earth:g(22),wood:g(27),metal:g(32)},yy:[g(2),g(7)]};})();
/* 북두칠성 배율: 처음부터 신수급 보너스 · 단계가 오를수록 배율이 내려가요 (초반 강함 · 후반 약함 · 각성 없음) */
const BD_X=no=>{const s=FORMS[no].st;return s>=12?.85:s>=11?.87:s>=9?.9:s>=6?.95:1;},BD_T=st=>st<=2?0:st<=5?1:st<=8?2:st<=11?3:4;
/* 진·극·멸 신수(700~711): 원래 신수에서 초월 · 진화 가지(CHILD)에 넣지 않아서 원래 신수는 그대로 최종 형태 */
const TAL_TRB=[585,587,589,591];
const TR_SKN={585:[['진·서낭 강림','vine','wood']],587:[['진·강림 명부','beam','yin']],589:[['진·황제 진격','pillar','metal']],591:[['진·사자왕 포효','burst','fire']],24:[['진염 비상','pillar','fire'],['극염 천익','rain','fire'],['멸화 태양','burst','fire']],40:[['진뢰 여의주','thunder','thunder'],['극뢰 천룡파','beam','thunder'],['멸뢰 폭풍','vortex','thunder']],56:[['진수 성벽','wave','water'],['극빙 해일','rain','ice'],['멸성 심연','vortex','dark']],72:[['진금 월광참','slash','metal'],['극금 칼날폭풍','vortex','metal'],['멸광 백야','pillar','holy']]};
TR_SP.forEach(([no,nm,b,t])=>{NAMES[no]=nm;FORMS[no]={st:12,parent:null,cond:null,tr:t,base:b};ELOF[no]=ELOF[b];GRADE_N[no]=TAL_TRB.includes(b)?25:12+t;TRAIT[no]=TRAIT[b];if(TR_SKN[b])DK_SK[no]=TR_SKN[b][t-1];});
const CHILD={};Object.keys(FORMS).forEach(k=>CHILD[k]=[]);Object.keys(FORMS).forEach(k=>{const p=FORMS[k].parent;if(p!=null)CHILD[p].push(+k);});
Object.entries(POOL).forEach(([p,ks])=>ks.forEach(k=>{if(!CHILD[p].includes(k))CHILD[p].push(k);}));
const isFinalNo=no=>isGuest(no)&&!isBd(no)?isGFinal(no):!(CHILD[no]||[]).length;
const EGG_NO={egg_n:0,egg_yy:146,egg_x:221,egg_dk:282,egg_zd:409,egg_sj:483,egg_tal:545};
const isDk=no=>no>=DK_FIRST&&no<=DK_LAST;
const ZD_FIRST=409,ZD_LAST=482,SJ_FIRST=483,SJ_LAST=544,TAL_FIRST=545,TAL_LAST=599,TR_FIRST=700,TR_LAST=715;
const isZd=no=>no>=ZD_FIRST&&no<=ZD_LAST,isSj=no=>no>=SJ_FIRST&&no<=SJ_LAST,isTal=no=>no>=TAL_FIRST&&no<=TAL_LAST,isTalTr=no=>isTr(no)&&TAL_TRB.includes(FORMS[no].base),isTr=no=>no>=TR_FIRST&&no<=TR_LAST&&!!(FORMS[no]&&FORMS[no].tr);
const TR_BASES=[24,40,56,72],TR_BASES_ALL=TR_BASES.concat(TAL_TRB),trOf=(b,t)=>TR_SP.find(r=>r[2]===b&&r[3]===t)?TR_SP.find(r=>r[2]===b&&r[3]===t)[0]:null;
/* 신규 계통 공개 (운영자 설정 cfg.rel): 공개 전에는 도감·뽑기에 안 보여요 */
/* 이미 공개된 콘텐츠는 항상 켜짐 (운영자 체크 없음) */
/* 마크 금화 → 환수코인 하루 첫 교환 보너스 (매일 오전 6시 초기화) */
const COIN_DAY_BONUS=5;
const REL_ALWAYS={zd:1,sj:1,tal:1,trial:1};
function relOn(k){if(REL_ALWAYS[k])return true;return !!(typeof cfg!=='undefined'&&cfg&&cfg.rel&&cfg.rel[k]);}
function relLine(no){return isZd(no)?'zd':isSj(no)?'sj':isTal(no)||isTalTr(no)?'tal':isTr(no)?(FORMS[no].tr===1?'jin':'geuk'):'';}
/* 도감 순서: 진·극·멸 신수는 게스트처럼 맨 뒤에 따로 (진 4 → 극 4 → 멸 4) · 공개 안 된 계통은 빼요 (이미 가진 건 보여요) */
function dexOrder(){const L=[];NAMES.forEach((n,i)=>{if(n==null||isTr(i)||(typeof isYs==='function'&&isYs(i)))return;L.push(i);});TR_SP.slice().sort((a,b)=>(TAL_TRB.includes(a[2])-TAL_TRB.includes(b[2]))||a[3]-b[3]||TR_BASES_ALL.indexOf(a[2])-TR_BASES_ALL.indexOf(b[2])).forEach(r=>L.push(r[0]));
 return L.filter(i=>{const k=relLine(i);if(!k)return true;if(typeof acc!=='undefined'&&acc&&acc.dex&&acc.dex[i])return true;return k==='geuk'?relOn('geuk'):relOn(k);});}
const DEX_N0=NAMES.filter(x=>x!=null).length;let DEX_N=DEX_N0;function dexN(){return dexOrder().length;}
/* 손님 환수 번호 이전(282~314 → 600~632): 예전 기록을 새 번호로 */
function gFixDoc(d){if(!d||d.gm)return d;const off=GBASE-GBASE_OLD,inR=n=>typeof n==='number'&&n>=GBASE_OLD&&n<GBASE_OLD+GOLD_N;const walk=o=>{if(!o||typeof o!=='object')return;if(Array.isArray(o)){o.forEach(walk);return;}if(inR(o.no))o.no+=off;for(const k in o)if(o[k]&&typeof o[k]==='object')walk(o[k]);};walk(d);return d;}
function gMigrate(a){if(a.gmig)return a;const off=GBASE-GBASE_OLD,inR=n=>typeof n==='number'&&n>=GBASE_OLD&&n<GBASE_OLD+GOLD_N;
 const walk=o=>{if(!o||typeof o!=='object')return;if(Array.isArray(o)){o.forEach(walk);return;}if(inR(o.no)&&('st' in o||'lv' in o))o.no+=off;for(const k in o)if(o[k]&&typeof o[k]==='object')walk(o[k]);};
 ['slots','vil','gsp','mail','bench'].forEach(k=>walk(a[k]));if(a.tower&&inR(a.tower.bestNo))a.tower.bestNo+=off;
 if(a.dex){const nd={};for(const k in a.dex){const n=+k;nd[inR(n)?n+off:k]=a.dex[k];}a.dex=nd;}a.gmig=1;return a;}
/* ===== 등급 ===== */
/* 등급 번호(도감 6번째 칸): 0환수 1영물 2영수 3성수 4신수 / 신규 5도깨비(영수급) 6터주신(성수급) 7이십팔수(신수급) 8삼신(신수급) 9~12 주작·청룡·현무·백호칠전사(신수 ×1.2) */
const GRADES=['환수','영물','영수','성수','신수','도깨비','터주신','이십팔수','삼신','주작칠전사','청룡칠전사','현무칠전사','백호칠전사','진·신수','극·신수','멸·신수','수비대','정예수비대','십이신장','삼재','설화','천지인','개국시조','탈광대','무격','탈신'];
const GRADE_TIER=[0,1,2,3,4,2,3,4,4,4,4,4,4,4,4,4,2,3,4,3,4,4,4,3,3,4],GRADE_X=GRADE_TIER.map(()=>1);
/* 알 계통 보정 (전투 스탯 전체에 곱함): 일반 1 · 음양 1.2 · 성탄 1.1 · 손님 1.3 · 도깨비 1.3~1.5 (등급별) */
const DK_FIRST=282,DK_LAST=408;
function lineX(no,guest){if(guest)return 1.3;if(isTalTr(no))return 1.65;if(isTal(no))return no>=584&&no<=591?1.6:(no>=568&&no<=575)||no>=592?1.5:no>=576?1.45:1.4;if(isTr(no))return [1,1.5,1.6,1.7][FORMS[no].tr];if(isZd(no)){const g=GRADE_N[no];return g===18?1.5:g===17?1.4:1.3;}if(isSj(no)){const g=GRADE_N[no];return g===22?1.7:g===20?1.5:1.6;}if(no>=146&&no<221)return 1.2;if(no>=221&&no<282)return 1.1;if(no>=DK_FIRST&&no<=DK_LAST){const g=GRADE_N[no]||0;return g>=8?1.5:(g===3||g===6||g===7)?1.4:1.3;}return 1;}
function lineN(no){return isGuest(no)?'':isZd(no)?'십이지수비대알':isSj(no)?'삼재알':isTal(no)?'탈알':no>=146&&no<221?'음양알':no>=221&&no<282?'성탄알':no>=DK_FIRST&&no<=DK_LAST?'도깨비알':'환수알';}
const grTier=g=>GRADE_TIER[g]!=null?GRADE_TIER[g]:Math.max(0,Math.min(4,g|0));
const GRADE_KEY={'환수':'hwansu','영물':'yeongmul','영수':'yeongsu','성수':'seongsu','신수':'sinsu','스타즈렐름':'starz','게스트':'guest','팔괘운':'palgwae','도깨비':'dokkaebi','터주신':'teoju','이십팔수':'28su','삼신':'samsin','주작칠전사':'jujak7','청룡칠전사':'cheongryong7','현무칠전사':'hyeonmu7','백호칠전사':'baekho7','진·신수':'jinsinsu','극·신수':'geuksinsu','멸·신수':'myeolsinsu','수비대':'subidae','정예수비대':'jeongye','십이신장':'sibisinjang','삼재':'samjae','설화':'seolhwa','천지인':'cheonjiin','개국시조':'gaeguk','탈광대':'talgwangdae','무격':'mugyeok','탈신':'talsin','북두칠성':'bukdu'};
/* 아직 명패 그림이 없는 새 등급은 같은 급의 명패를 대신 보여 줘요 */
const GTAG_NEW={jinsinsu:'sinsu',geuksinsu:'sinsu',myeolsinsu:'sinsu',subidae:'yeongsu',jeongye:'seongsu',sibisinjang:'sinsu',samjae:'seongsu',seolhwa:'sinsu',cheonjiin:'sinsu',gaeguk:'sinsu',talgwangdae:'seongsu',mugyeok:'seongsu',talsin:'sinsu',bukdu:'starz'};
/* 전용 툴팁 그림이 없는 신규 등급은 같은 급의 툴팁을 씀 */
const TIP_KEY_FB={jinsinsu:'sinsu',geuksinsu:'sinsu',myeolsinsu:'sinsu',subidae:'yeongsu',jeongye:'seongsu',sibisinjang:'sinsu',samjae:'seongsu',seolhwa:'sinsu',cheonjiin:'sinsu',gaeguk:'sinsu',talgwangdae:'seongsu',mugyeok:'seongsu',talsin:'sinsu',bukdu:'sinsu',dokkaebi:'yeongsu',teoju:'seongsu','28su':'sinsu',samsin:'sinsu',jujak7:'sinsu',cheongryong7:'sinsu',hyeonmu7:'sinsu',baekho7:'sinsu'};
const GTAG_FB="this.outerHTML='<span class=&quot;badge b-g&quot;>GUEST</span>'";
function gradeOf(no){return isGuest(no)?(isBd(no)?'북두칠성':gSer(no)==='s03'?'팔괘운':'스타즈렐름'):GRADES[GRADE_N[no]||0];}
const finalIcon='<img class="gicon" src="i/ui_final_badge.png" alt="최종" title="최종 형태">',waitIcon='<img class="gicon" src="i/ui_wait_badge.png" alt="진화 대기" title="진화 조건 미충족">';
function gRoll(kids){const w=kids.map(k=>String(ELOF[k]).includes('|')?G_DUAL_W:1),t=w.reduce((a,b)=>a+b,0);let r=Math.random()*t;for(let i=0;i<kids.length;i++){r-=w[i];if(r<=0)return kids[i];}return kids[kids.length-1];}
/* ===== 단계 · 레벨 · 경험치 ===== */
const ST_MAX=[5,10,16,23,31,40,50,61,72,82,91,99];
const ST_G=[1,1.04,1.08,1.18,1.29,1.41,1.55,1.70,1.86,2.10,2.39,2.75];
const maxLv=st=>ST_MAX[Math.max(1,Math.min(12,st))-1];
// 수련지 시간당 경험치 · 단계별 권장 수련지에서 만렙까지 걸리는 수련 시간 (구간 배율 1~3단계 ×0.6 · 4~6 ×1 · 7~9 ×1.6 · 10~12 ×2.5 반영)
const XPH=[60,80,106,141,188,250,332,442,588,782,1040,1383];
const ST_HOURS=[.5,1.5,4,8,13,20,40,60,135,210,300,480];/* 9~12단계 ×1.5 */
const ST_TOT=ST_HOURS.map((h,i)=>h*XPH[i]);
const LV_W=(st)=>{let s=0;for(let l=1;l<maxLv(st);l++)s+=1+.06*(l-1);return s;};
const LVW=ST_MAX.map((_,i)=>LV_W(i+1));
const need=(lv,st)=>Math.max(1,Math.round(ST_TOT[st-1]*(1+.06*(lv-1))/LVW[st-1]));
/* ===== 전투 스탯 ===== */
const BASE={hp:40,atk:10,def:6},GROW={hp:8,atk:2.5,def:1.5},EVO_K=.7;
const ST_START=[];{let s=Object.assign({},BASE);for(let i=0;i<12;i++){ST_START[i]=s;const n={};for(const k in BASE)n[k]=(s[k]+(ST_MAX[i]-1)*GROW[k]*ST_G[i])*EVO_K;s=n;}}
const GRADE_PCT=[0,.04,.08,.12,.16],GRADE_RATE=[0,4,8,12,16];
const EL_STAT={cheon:['crit','atk'],ji:['def','hp'],in:['pen','atk'],yang:['crit','atk'],yin:['pen','eva'],wood:['hp','eva'],fire:['atk','crit'],earth:['def','hp'],metal:['pen','crit'],water:['eva','hp']};
const STAT_N={hp:'체력',atk:'공격력',def:'방어력',eva:'회피',pen:'직격',crit:'치명'};
const STAR_MAX=no=>{if(isGuest(no)||(typeof isYs==='function'&&isYs(no))||!isFinalNo(no))return 0;const s=FORMS[no].st;return s>=12?5:s>=9?3:s>=6?1:0;};
const STAR_COST=[60,100,160,240,360];
const HEART_T=[20,40,60,80,100], HEART_BON=[0,2,4,6,8,10];
/* ===== 오행 게이지 ===== */
/* 오행 게이지 최대치: 단계 × 등급. 환수 등급은 예전 값(5~50), 신수 등급으로 갈수록 늘어 11단계 신수급 99 */
const G_OLD=[0,5,10,15,20,25,30,35,40,45,50,50],G_TOP=[0,5,10,16,22,29,37,46,58,75,99,99],G_TF=[0,.25,.5,.75,1];
const gCap=(st,no)=>{st=Math.max(1,Math.min(12,st));if(st<=1)return 0;const t=no==null?0:isBd(no)?BD_T(st):isGuest(no)?2:grTier(GRADE_N[no]||0);return Math.round(G_OLD[st-1]+(G_TOP[st-1]-G_OLD[st-1])*G_TF[t]);};
const gCapP=p=>{const c=gCap(p.st,p.no);return typeof welKiK==='function'&&c>0?Math.ceil(c*welKiK(p)):c;};
/* 천·지·인(삼재)은 음양 게이지·음양 기운으로 키워요 */
const gEls=no=>[...new Set(String(ELOF[no]||'neutral').split('|').map(e=>e==='yang'||e==='yin'||e==='cheon'||e==='ji'||e==='in'?'yy':e).filter(e=>e!=='neutral'))];
const KI={fire:'ki_fire',water:'ki_water',wood:'ki_wood',earth:'ki_earth',metal:'ki_metal',yy:'ki_yy'};
/* ===== 상점 · 아이템 ===== */
const REFUND={4:10,5:15,6:25,7:40,8:60,9:85,10:110,11:150,12:200};
/* 선계 귀환: 2단계부터 아무 때나 · 단계 기본 코인 × 등급 급 배율 (환수1 · 영물1.2 · 영수·도깨비1.4 · 성수·터주신1.7 · 신수급2) */
const HOME_ST={2:2,3:5,4:10,5:15,6:25,7:40,8:60,9:85,10:110,11:150,12:200},HOME_GX=[1,1.2,1.4,1.7,2];
function homeCoin(p){if(isBd(p.no))return Math.round((HOME_ST[Math.max(2,Math.min(12,p.st))]||0)*HOME_GX[BD_T(p.st)]);if(isGuest(p.no))return REFUND[GUEST_ST];const b=HOME_ST[Math.max(2,Math.min(12,p.st))]||0;return Math.round(b*HOME_GX[grTier(GRADE_N[p.no]||0)]);}
function homeOk(p){return isGuest(p.no)&&!isBd(p.no)?isGFinal(p.no):p.st>=2;}
const LIB_RW={4:[10,1,0,null,0],5:[20,1,0,'sus_s',10],6:[30,2,0,'sus_l',10],7:[50,2,0,'tal_time',4],8:[100,3,0,'sec_t60',4],9:[120,0,1,'sec_t180',4],10:[150,0,1,'sec_t300',4],11:[250,0,2,'sec_t480',4],12:[400,0,3,'sec_t480',8]};
const LIB_IG={4:{ig_dp:1},5:{ig_dp:2},6:{ig_dp:4},7:{ig_ep:1},8:{ig_ep:2},9:{ig_ep:4},10:{ig_gp:1},11:{ig_gp:3},12:{ig_kp:1}};
function libMail(st){const r=LIB_RW[st];const m={title:st+'단계 해방 보상',from:'선계 관리소',coins:r[0]};if(r[1])m.eggs=r[1];if(r[2])m.yyEggs=r[2];m.items=Object.assign({},LIB_IG[st]||{});if(r[3])m.items[r[3]]=(m.items[r[3]]||0)+r[4];return m;}
/* 먹이 경험치: 1~3단계는 고정값(초반 빠르게), 4단계부터는 다음 수련 경험치 % */
const FOOD_XP={2:[500,.15],4:[1500,.4],5:[3000,.5]};
const foodXp=(fi,st)=>{const r=FOOD_XP[fi];return (st||1)<=3?{fx:r[0]}:{fm:r[1]};};
const fxTxt=p=>p.fxp?'+'+fmt(p.fxp):p.fxm?'+'+Math.round(p.fxm*100)+'%':'';
const FOOD=[null,{hu:15,p:1,n:'주먹밥'},{hu:25,p:3,n:'꿀떡'},{hu:40,p:5,n:'영초죽'},{hu:60,p:12,n:'선과 정식'},{hu:100,p:25,n:'어선만찬'}];
const ITEMS={
 ki_fire:{n:'불의 기운',p:0,img:'i/ui/icon_ki_fire.png',cat:'기운',d:'불 게이지 +1 (마을 생산)'},
 ki_water:{n:'물의 기운',p:0,img:'i/ui/icon_ki_water.png',cat:'기운',d:'물 게이지 +1 (마을 생산)'},
 ki_wood:{n:'나무의 기운',p:0,img:'i/ui/icon_ki_wood.png',cat:'기운',d:'나무 게이지 +1 (마을 생산)'},
 ki_earth:{n:'땅의 기운',p:0,img:'i/ui/icon_ki_earth.png',cat:'기운',d:'땅 게이지 +1 (마을 생산)'},
 ki_metal:{n:'쇠의 기운',p:0,img:'i/ui/icon_ki_metal.png',cat:'기운',d:'쇠 게이지 +1 (마을 생산)'},
 ki_yy:{n:'음양의 기운',p:0,img:'i/ui/icon_ki_yinyang.png',cat:'기운',d:'음양 게이지 +1 (마을 생산)'},
 food_1:{n:'주먹밥',p:1,img:'i/food_1.png',cat:'먹이',d:'포만감 +15'},
 food_2:{n:'꿀떡',p:3,img:'i/food_2.png',cat:'먹이',d:'포만감 +25 · 다음 수련 경험치 1~3단계 +500 / 4단계부터 +15% (1회)'},
 food_3:{n:'영초죽',p:5,img:'i/food_3.png',cat:'먹이',d:'포만감 +40 · 무작위 오행 +1 · 호감도 +2'},
 food_4:{n:'선과 정식',p:12,img:'i/food_4.png',cat:'먹이',d:'포만감 +60 · 다음 수련 경험치 1~3단계 +1,500 / 4단계부터 +40% (1회)'},
 food_5:{n:'어선만찬',p:25,img:'i/food_5.png',cat:'먹이',d:'포만감 +100 · 호감도 +5 · 다음 수련 경험치 1~3단계 +3,000 / 4단계부터 +50% (1회)'},
 dew:{n:'설화의 이슬',p:1,img:'i/dew.png',cat:'생활',d:'목마름 +40'},
 soap:{n:'비누',p:1,img:'i/soap.png',cat:'생활',d:'청결도 +50'},
 elixir:{n:'영약환단',p:30,img:'i/elixir.png',cat:'약',d:'50% 확률로 병 치료 (제작소에서도 만들 수 있어요)'},
 sus_s:{n:'수상한 기운 (소)',p:3,img:'i/sus_s.png',cat:'성장',d:'경험치 +100, 무작위 오행 +1 · 부작용: 포만감 -10',daily:5},
 sus_m:{n:'수상한 기운 (중)',p:0,img:'i/sus_m.png',cat:'성장',d:'레벨 경험치 50%, 무작위 오행 +2 · 부작용: 포만감·청결·목마름 -20 (마을 생산)'},
 sus_l:{n:'수상한 기운 (대)',p:0,img:'i/sus_l.png',cat:'성장',d:'즉시 레벨 +1 · 무작위 오행 +3 (마을 생산)'},star_shard:{n:'별조각',p:0,img:'jp/star_shard.png',cat:'기타',d:'별구름 너머에서 얻어요 · 10개를 모으면 북두성알 1개로 바꿀 수 있어요 (별구름 너머 화면)'},sinsu_tear:{n:'신수의 눈물',p:0,img:'i/sinsu_tear.png',cat:'기타',d:'신수의 제단에서 만드는 재료 · 마을 조각상을 세울 때 필요해요'},
 wish_note:{n:'소원 쪽지',p:0,img:'i/ui/icon_wish.png',cat:'보상',d:'가방에서 [열기]를 누르면 소원을 비는 탑과 같은 무작위 보상이 나와요 (환수코인·기운·알·금패)'},
 sec_active:{n:'환수행동력 회복 비서',p:10,img:'i/sec_active.gif',cat:'성장',d:'행동력 +50',daily:1},
 reset_ki:{n:'오행초기화기운',p:50,img:'i/reset_ki.gif',cat:'기타',d:'오행 게이지를 모두 0으로'},
 tal_time:{n:'시간단축비서 (30분)',p:5,img:'i/sec_t30.gif',cat:'성장',d:'수련·심부름·건설의 남은 시간 30분 단축 (생산에는 쓸 수 없어요)'},
 sec_t60:{n:'시간단축비서 (1시간)',p:0,img:'i/sec_t60.gif',cat:'보상',d:'수련·심부름·건설의 남은 시간 1시간 단축 (보상 전용)'},
 sec_t180:{n:'시간단축비서 (3시간)',p:0,img:'i/sec_t180.gif',cat:'보상',d:'수련·심부름·건설의 남은 시간 3시간 단축 (보상 전용)'},
 sec_t300:{n:'시간단축비서 (5시간)',p:0,img:'i/sec_t300.gif',cat:'보상',d:'수련·심부름·건설의 남은 시간 5시간 단축 (보상 전용)'},
 sec_t480:{n:'시간단축비서 (8시간)',p:0,img:'i/sec_t480.gif',cat:'보상',d:'수련·심부름·건설의 남은 시간 8시간 단축 (보상 전용)'},
 sec_slot:{n:'성장슬롯추가비서',p:0,img:'i/sec_slot.gif',cat:'보상',d:'성장 슬롯을 1칸 늘려요 (최대 5칸)'},
 sec_vil:{n:'마을확장비서',p:0,img:'i/ui/nav_village.png',cat:'보상',d:'마을에 머무는 환수 한도 +5 (최대 40) · 확장하면 섬도 커져요 (20·30·40마리)'},
 ev_ticket:{n:'설화 던전 입장권',p:0,img:'i/ev_ticket.png',cat:'보상',d:'크리스마스 동지 설화 던전에 1번 들어갈 수 있어요'},
 xm_seal:{n:'크리스마스 씰',p:0,img:'i/ev_seal.png',cat:'보상',d:'진행 중인 수련·심부름 남은 시간 50% 감소, 수련 경험치 1.5배'},
 sec_fix:{n:'생활수치고정비서',p:5,img:'i/sec_fix.gif',cat:'생활',d:'8시간 동안 포만감·목마름·청결도가 줄지 않아요',daily:1},
 sec_aff:{n:'호감도비서',p:30,img:'i/sec_aff.gif',cat:'성장',d:'호감도 +10',daily:1},
 sec_tower:{n:'탑재도전비서',p:20,img:'i/sec_tower.gif',cat:'성장',d:'구천탑 도전 기회 +1 (주 1회 구매)',weekly:1},
 sec_pvp:{n:'대전재도전비서',p:10,img:'i/sec_pvp.gif',cat:'성장',d:'대전 1회 추가 도전',daily:2},
 sec_boss:{n:'토벌재도전비서',p:15,img:'i/sec_boss.gif',cat:'성장',d:'오늘 월드보스 공격 횟수 +1',daily:1},
 egg_n:{n:'환수 알',p:0,img:'h/00.gif',cat:'알',d:'빈 슬롯이 생기면 부화시킬 수 있어요'},
 egg_g1:{n:'우주비행사알',p:0,img:'h/s1-00.gif',cat:'알',d:'스타즈렐름 등급 알. 휴먼·컴패니언 유체 중 하나로 깨어나요'},
 egg_g2:{n:'치이카와알',p:0,img:'h/s2-00.gif',cat:'알',d:'스타즈렐름 등급 알. 치이카와유체로 깨어나요'},
 egg_g5:{n:'북두성알',p:0,img:'h/s05-00.gif',cat:'알',d:'손님 등급 북두칠성 시리즈 알. 별빛유체로 깨어나 주속성에 따라 일곱 별 중 하나가 돼요'},
 egg_g4:{n:'타로환수알',p:0,img:'h/s04-00.gif',cat:'알',d:'스타즈렐름 등급 타로 시리즈 알. 별빛타로냥으로 깨어나 타로 카드 속 환수 중 하나가 돼요'},
 egg_g3:{n:'구름알',p:0,img:'h/s03-00.gif',cat:'알',d:'팔괘운 등급 알. 팔괘구름유체로 깨어나 여덟 괘의 구름 환수 중 하나가 돼요'},
 egg_x:{n:'성탄알',p:0,img:'h/221.gif',cat:'알',d:'크리스마스 한정 알'},
 egg_yy:{n:'음양알',p:0,img:'h/146.gif',cat:'알',d:'상위 알'},
 egg_dk:{n:'도깨비알',p:0,img:'h/282.png',cat:'알',d:'도깨비 계통 환수가 깨어나는 알 (도깨비 야행에서 얻어요)'},
 egg_zd:{n:'십이지수비대알',p:0,img:'h/409.gif',cat:'알',d:'십이지 수비대가 깨어나는 알 · 3단계로 갈 때 12띠 중 하나가 정해져요'},
 egg_tal:{n:'탈알',p:0,img:'h/545.gif',cat:'알',d:'조선의 탈과 무속 환수가 깨어나는 알 (주간 알 뽑기)'},
 egg_sj:{n:'삼재알',p:0,img:'h/483.gif',cat:'알',d:'천·지·인 삼재 환수가 깨어나는 알 (마인크래프트 콘텐츠 보상)'},
 trial_tix:{n:'시련 입장권',p:0,img:'t/trial/ui_trial_ticket.png',cat:'기타',d:'시련의탑 입장권 (시련 상점에서 환수코인으로 사요)'},
 trial_tok:{n:'시련의 증표',p:0,img:'t/trial/ui_trial_token.png',cat:'보상',d:'시련의탑 특별 보상 · 시련 상점에서 십이지수비대알로 바꿔요'},
 tr_ess:{n:'신수의 정수',p:0,img:'i/sinsu_essence.png',cat:'보상',d:'극·멸 신수 초월 재료 (중심부 6단계 제작소에서 만들 수 있어요 · 준비 중)',admin:1},
 sec_bless:{n:'강화축복비서',p:25,img:'i/sec_bless.gif',cat:'강화',d:'강화 성공 확률 +10%'},
 sec_protect:{n:'파괴방지비서',p:200,img:'i/sec_protect.gif',cat:'강화',d:'합성 파괴를 막아요'},
 sec_cure:{n:'질병치료비서',p:0,img:'i/sec_cure.gif',cat:'운영자',d:'확률 없이 즉시 치료',admin:1},
 sec_cancel:{n:'진화취소비서',p:0,img:'i/sec_cancel.gif',cat:'운영자',d:'직전 진화를 되돌려요',admin:1},
 sec_xp50:{n:'경험의 비서 (50%)',p:0,img:'i/sec_xp50.png',cat:'운영자',d:'다음 수련(또는 진행 중인 수련) 경험치 +50%',admin:1},
 sec_gm:{n:'귀문충전비서',p:0,img:'i/sec_gm.png',cat:'운영자',d:'오늘 귀문방어전 단계 도전 또는 무한 모드 입장 +1 (가방·귀문방어전 화면에서 사용, 그 모드 입장을 다 썼을 때)',admin:1},
 sec_kr:{n:'근두운충전비서',p:0,img:'i/sec_kr.png',cat:'운영자',d:'오늘 근두운 질주 입장 +1 (가방·근두운 질주 화면에서 사용, 오늘 입장을 다 썼을 때)',admin:1},
 sec_dg:{n:'야행충전비서',p:0,img:'i/sec_dg.png',cat:'운영자',d:'오늘 도깨비 야행 입장 +1 (가방·도깨비 야행 화면에서 사용, 입장 이용권이 없을 때)',admin:1},
 sec_errand:{n:'심부름충전비서',p:0,img:'i/sec_errand.gif',cat:'운영자',d:'오늘 심부름 횟수 +1 (가방·심부름 화면에서 사용)',admin:1},
 sec_xp100:{n:'경험의 비서 (100%)',p:0,img:'i/sec_xp100.png',cat:'운영자',d:'다음 수련(또는 진행 중인 수련) 경험치 +100%',admin:1}
};
/* 근두운 질주: 엽전·부적도 아이템으로 지급할 수 있게 (받으면 근두운 질주로 들어가요 · 가방에는 안 보임) */
const KR_CHN={glass:'유리 구름',bat:'도깨비 방망이',thread:'월하노인의 실',thunder:'천둥 부적',pouch:'복주머니',basket:'선도 바구니',bell:'수호 방울',pinwheel:'바람개비',orb:'여의주 조각',herb:'불로초',shell:'거북 등껍질',haetae:'해태 부적',feather:'질풍 깃털',toad:'금두꺼비',mirror:'청동 거울',lantern:'청사초롱'};
ITEMS.kr_tok={n:'엽전',p:0,img:'i/kr/kr_coin.png',cat:'근두운',d:'근두운 질주에서 갈래 트리와 부적에 쓰는 엽전',admin:1};
for(const k in KR_CHN)for(let L=0;L<=5;L++)ITEMS['kr_c_'+k+'_'+L]={n:'부적 '+KR_CHN[k]+' '+L+'강',p:0,img:'i/kr/kr_c_'+k+'_'+L+'.png',cat:'근두운',d:'근두운 질주 부적 (근두운 질주 화면에서 끼워요)',admin:1};
/* ===== 장비 ===== */
const GN=['일반','고급','희귀','영웅','전설','신화','신물·신기'], TN={w:'무기',a:'방어구',s:'보조무기',n:'노리개',b:'방울'}, GT=['w','a','s','n','b'];
const MAXP=[3,3,5,5,7,9,9], ECOST=[3,6,12,25,50,100,200], SFEE=[10,20,50,120,300,600];
const RATE={1:1,2:1,3:.9,4:.8,5:.7,6:.5,7:.5,8:.3,9:.1};
const SYN=[{s:.5,d:0,x:0},{s:.5,d:0,x:0},{s:.5,d:.1,x:0},{s:.3,d:.1,x:0},{s:.2,d:0,x:.1},{s:.1,d:0,x:.9}]; // 마지막: 신화→신물·신기 (실패 시 하나 파괴 · 파괴방지비서로 막기)
const GS={w:{atk:[8,20,50,120,250,400,500],pen:[2,5,12,25,45,70,87.5]},
 a:{def:[5,12,30,70,150,240,300],hp:[20,50,120,300,600,1000,1250],decay:[2,6,10,16,22,30,37.5]},
 s:{crit:[3,6,10,16,24,34,42.5],eva:[2,5,8,13,20,28,35],regen:[3,7,12,18,30,50,62.5],exp:[1,3,5,10,15,25,31.25]}};
const ENH_K={w:.10,a:.10,s:.05,n:.05,b:.05};
const SL={atk:'공격력',pen:'직격',def:'방어력',hp:'체력',decay:'생활 수치 감소 속도 -',crit:'치명',eva:'회피',regen:'행동력 회복 속도 +',exp:'획득 경험치 +'};
const PCT={decay:1,regen:1,exp:1};
// 노리개: 주 옵션 1개(방어 수치 또는 치명·회피·직격) + 희귀부터 추가 옵션 (주 옵션의 40%)
const NG_OPT={def:{n:'방어',ic:'🛡️',v:[6,15,35,80,170,270,337.5]},hp:{n:'체력',ic:'❤️',v:[24,60,140,320,680,1080,1350]},crit:{n:'치명',ic:'💥',v:[3,6,10,16,25,36,45]},eva:{n:'회피',ic:'💨',v:[3,6,10,16,25,36,45]},pen:{n:'직격',ic:'🎯',v:[3,6,10,16,25,36,45]}};
const NG_KEYS=['def','hp','crit','eva','pen'],NG_MAIN=['def','crit','eva','pen'];
const NG_SUBS=[0,0,1,2,3,3,3];
const NG_ART={};
// 방울: 생산·심부름·수련 중 하나의 시간 감소
const BELL={prod:{n:'생산',d:'배치된 건물의 생산 시간'},errand:{n:'심부름',d:'심부름 시간'},train:{n:'수련',d:'수련 시간'}};
const BELL_R=[[1,4],[3,7],[5,10],[8,13],[11,16],[14,20]];
const uid36=p=>(p||'g')+Date.now().toString(36)+Math.floor(Math.random()*1e9).toString(36);
function enhK(g){return 1+ENH_K[g.t]*(g.p||0);}
function ngVal(o,g,p,r,sub){const v=NG_OPT[o].v[g]*(0.85+0.3*(r==null?.5:r))*(1+ENH_K.n*(p||0))*(sub?.4:1);return Math.round(v*10)/10;}
function ngFill(gr){gr.subs=(gr.subs||[]).filter(x=>NG_OPT[x.o]).slice(0,NG_SUBS[gr.g]);while(gr.subs.length<NG_SUBS[gr.g]){const left=NG_KEYS.filter(k=>k!==gr.o&&!gr.subs.some(x=>x.o===k));if(!left.length)break;gr.subs.push({o:left[Math.floor(Math.random()*left.length)],r:Math.random()});}return gr;}
function ngNew(g){return ngFill({u:uid36('n'),t:'n',g,p:0,o:NG_MAIN[Math.floor(Math.random()*4)],r:Math.random(),subs:[]});}
function ngLines(gr){return [[gr.o,ngVal(gr.o,gr.g,gr.p,gr.r,false),true]].concat((gr.subs||[]).map(x=>[x.o,ngVal(x.o,gr.g,gr.p,x.r,true),false]));}
function bellNew(g,k){g=Math.min(5,g);k=k||['prod','errand','train'][Math.floor(Math.random()*3)];return{u:uid36('b'),t:'b',g,p:0,k,r:Math.random()};}
function bellVal(gr){const [a,b]=BELL_R[Math.min(5,gr.g)];return Math.round((a+(b-a)*(gr.r==null?.5:gr.r))*(1+ENH_K.b*(gr.p||0))*10)/10;}
function gearNew(t,g){if(t==='b')g=Math.min(5,g);if(t==='n')return ngNew(g);if(t==='b')return bellNew(g);return{u:uid36('g'),t,g,p:0};}
const NG_IMG={def:'def',crit:'crit',eva:'eva',pen:'drain',hp:'def'};
function gearImg(g){if(g.t==='n')return NG_IMG[g.o]?'eq/n_'+NG_IMG[g.o]+'_'+g.g+'.gif':'eq/n.gif';if(g.t==='b')return 'eq/b_'+(g.k||'prod')+'_'+g.g+'.gif';return 'eq/'+g.g+'_'+g.t+'.gif';}
// 신물·신기 (7번째 등급 · g=6): 사신 고유 이름과 고유 효과 · 방울은 없음
const DV_G=6,DV={w:{n:'주작천염검',k:'신물',e:'치명타 피해 1.6배 → 1.8배'},a:{n:'현무귀갑',k:'신물',e:'받은 피해의 10%를 공격한 상대에게 되돌려줘요'},s:{n:'청룡여의주',k:'신기',e:'상성이 유리할 때 피해 1.2배 → 1.3배'},n:{n:'백호옥패',k:'신기',e:'공격을 피하면 50% 피해로 바로 반격해요'}};
const synMax=g=>g.t==='b'?5:DV_G;
function gearName(g){if(g.g===DV_G&&DV[g.t])return DV[g.t].k+': '+DV[g.t].n;return GN[g.g]+' '+(g.t==='n'&&NG_OPT[g.o]?NG_OPT[g.o].n+'의 ':g.t==='b'&&BELL[g.k]?BELL[g.k].n+'의 ':'')+TN[g.t];}
function gval(g,k){return Math.round(GS[g.t][k][g.g]*enhK(g)*10)/10;}
