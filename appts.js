// ===== المواعيد والسداد =====
// bookings: الميعاد وحالته. receipts: صورة الإيصال بنفس رقم الميعاد.
// القراءة لصاحب المنصة بس، وكل أم تشوف ميعادها هي بس (القواعد في إعدادات القاعدة)
window.APPT=(()=>{
let db=null,uid=null,admin=false,list=[],mine=null,ready=false,cb=()=>{};const pics={}
const C='bookings',R='receipts',MIN=15,LIM=MIN*6e4
async function init(onchange){cb=onchange
try{db=window.claude?.use?await claude.use('db'):null
const u=window.claude?.use?await claude.use('user'):null
admin=!!(db&&u&&await u.canEdit());uid=u&&u.id?await u.id():null
if(admin)db.collection(C).onSnapshot(s=>{list=s.docs.map(d=>({...d.data(),id:d.id}));ready=true;cb()},()=>{ready=true;cb()})
else if(db&&uid)db.doc(C+'/'+uid).onSnapshot(s=>{mine=s.exists?{...s.data(),id:uid}:null;cb()},()=>{})
}catch(e){db=null}cb()}
// الحالة بتتحسب من الوقت نفسه، فالإلغاء بيحصل حتى لو محدش فاتح الصفحة
// m = ميعاد الإدارة سجلته بإيدها، مابيتلغيش لوحده
const state=x=>x.s=='x'?'x':x.s=='done'?'done':x.p?'paid':x.r?'rec':!x.m&&Date.now()>=x.at+LIM?'exp':'due'
const live=x=>!['x','exp'].includes(state(x))
// بيرجع رقم الميعاد لو اتسجل فعلًا في الجدول
async function add(b,m){if(!db||!uid)return null
const id=admin?'b'+Date.now().toString(36)+Math.random().toString(36).slice(2,6):uid
try{await db.doc(C+'/'+id).set({n:b.n,day:b.day,h:b.h,y:b.y,c:b.c,amt:b.amt,s:'new',p:0,r:0,m:m?1:0,at:b.at});return id}catch(e){return null}}
const set=async(id,o)=>{try{await db.doc(C+'/'+id).update(o);return true}catch(e){return false}}
const del=async id=>{try{await db.doc(R+'/'+id).delete();await db.doc(C+'/'+id).delete();delete pics[id];return true}catch(e){return false}}
// بنصغّر صورة الإيصال قبل ما تتحفظ
async function shrink(file){const u=URL.createObjectURL(file);try{const i=new Image;i.src=u;await i.decode()
for(const [mx,q] of [[1100,.72],[900,.6],[700,.5]]){const k=Math.min(1,mx/Math.max(i.naturalWidth,i.naturalHeight)),c=document.createElement('canvas');c.width=Math.max(1,i.naturalWidth*k);c.height=Math.max(1,i.naturalHeight*k)
const g=c.getContext('2d');g.fillStyle='#fff';g.fillRect(0,0,c.width,c.height);g.drawImage(i,0,0,c.width,c.height);const d=c.toDataURL('image/jpeg',q);if(d.length<2e5||mx==700)return d}}finally{URL.revokeObjectURL(u)}}
async function receipt(id,d){try{const at=Date.now();await db.doc(R+'/'+id).set({d,at});await db.doc(C+'/'+id).update({r:at});pics[id]=d;return true}catch(e){return false}}
async function pic(id){if(!pics[id]){const s=await db.doc(R+'/'+id).get();const d=s.exists?String(s.data().d):'';if(!/^data:image\/(jpeg|png);base64,[A-Za-z0-9+/=]+$/.test(d))return null;pics[id]=d}return pics[id]}
return {init,add,set,del,state,live,shrink,receipt,pic,LIM,get admin(){return admin},get list(){return list},get mine(){return mine},get ready(){return ready},
taken:(day,h)=>list.some(x=>x.day==day&&x.h==h&&live(x))}})()
