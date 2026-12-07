/* ================= 그림 보호: 실루엣 · 드래그 · 우클릭 저장 막기 ================= */
const SIL_BLANK='data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7';
const SILC={},SILW={};
// 실루엣 칸: 진짜 그림 주소는 HTML에 넣지 않아요. 그림을 몰래 읽어 검은 실루엣으로만 바꿔서 보여 줘요.
function silTag(no){const u=SILC[no];return '<img class="px sil silg" src="'+(u||SIL_BLANK)+'" data-sil="'+no+'" alt="" draggable="false">';}
function silMake(no,cb){if(SILC[no])return cb(SILC[no]);(SILW[no]=SILW[no]||[]).push(cb);if(SILW[no].length>1)return;
 const im=new Image();im.onload=()=>{try{const c=document.createElement('canvas'),w=im.naturalWidth||64,h=im.naturalHeight||64;c.width=w;c.height=h;const x=c.getContext('2d');x.drawImage(im,0,0);x.globalCompositeOperation='source-in';x.fillStyle='#000';x.fillRect(0,0,w,h);SILC[no]=c.toDataURL('image/png');}catch(e){SILC[no]=SIL_BLANK;}const L=SILW[no];delete SILW[no];L.forEach(f=>f(SILC[no]));};
 im.onerror=()=>{SILC[no]=SIL_BLANK;const L=SILW[no];delete SILW[no];L.forEach(f=>f(SIL_BLANK));};im.src=img(no);}
function silFill(root){(root||document).querySelectorAll('img[data-sil]').forEach(el=>{if(el.dataset.done)return;el.dataset.done=1;silMake(+el.dataset.sil,u=>{el.src=u;});});}
try{new MutationObserver(ms=>{for(const m of ms)for(const n of m.addedNodes)if(n.nodeType===1){if(n.matches&&n.matches('img[data-sil]'))silFill(n.parentNode);else if(n.querySelector&&n.querySelector('img[data-sil]'))silFill(n);}}).observe(document.documentElement,{childList:true,subtree:true});}catch(e){}
// 플레이어 화면: 그림 끌기 · 우클릭 저장 막기 (운영자 사이트는 그대로)
document.addEventListener('dragstart',e=>{if(e.target&&e.target.tagName==='IMG'&&typeof MODE!=='undefined'&&MODE==='player')e.preventDefault();},true);
document.addEventListener('contextmenu',e=>{const t=e.target;if(typeof MODE==='undefined'||MODE!=='player')return;if(t&&(t.tagName==='IMG'||t.tagName==='CANVAS'||t.closest&&t.closest('.dc,.cm,.xsc,.gt-img,.grp,.stagebox,.groom,#uew,#ocw')))e.preventDefault();},true);
