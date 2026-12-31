// ===== الرد والصوت المباشر =====
// window.ROBO_API: عنوان السيرفر. لو موجود: السؤال بيروح للذكاء الاصطناعي، والرد بيتحول لصوت في ساعتها.
// لو مش موجود: الردود الجاهزة من talk.js، وصوت الجهاز.
window.ROBO_API=window.ROBO_API||''
window.LIVE=(()=>{
const T=window.TALK,nz=s=>s.replace(/[\u064b-\u0652\u0640]/g,'').replace(/[أإآ]/g,'ا').replace(/ى/g,'ي').replace(/ة/g,'ه').replace(/ؤ/g,'و').replace(/ئ/g,'ي').replace(/[٠-٩]/g,d=>'٠١٢٣٤٥٦٧٨٩'.indexOf(d)).replace(/[^\u0621-\u064a0-9 ]/g,' ').replace(/\s+/g,' ').trim()
const KB=T.kb.map(k=>({ks:k[0].split('|').map(nz),a:[k[1],k[2]],b:k[3]})),LATE=T.late.split('|').map(nz)
const has=(q,k)=>k.length<4?new RegExp('(^| )(و|ب|ل)?(ال)?'+k+'( |$)').test(q):q.includes(k)
const NUM={سنه:12,سنتين:24,تلات:36,ثلاث:36,تلاته:36,ثلاثه:36,اربع:48,اربعه:48,خمس:60,خمسه:60,ست:72,سته:72,سبع:84,سبعه:84,تمن:96,ثمان:96,تسع:108,عشر:120}
// السن بالشهور
const age=(q,bare)=>{let m;if((m=/(\d+) ?(شهر|شهور|اشهر)/.exec(q)))return +m[1]
if((m=/(\d+)( و ?نص| ونصف)? ?(سنه|سنين|سنوات|سنة|اعوام)?/.exec(q))&&(m[3]||bare)&&+m[1]<19)return +m[1]*12+(m[2]?6:0)
if(/سنه و ?نص/.test(q))return 18;if(/سنتين/.test(q))return /سنتين و ?نص/.test(q)?30:24
if((m=/(تلات|ثلاث|اربع|خمس|ست|سبع|تمن|ثمان|تسع|عشر)ه? (سنين|سنوات)/.exec(q)))return NUM[m[1]]
if(bare&&NUM[q])return NUM[q];if(/(عنده|عندها|عمره|عمرها) سنه( |$)/.test(q))return 12;return 0}
let wait=0
const SOS=/(اذي|اموت|هموت|انتحر|اقتل|موت) ?(نفسي|ابني|بنتي|طفلي)|نفسي اموت|عايزه اموت|هاذي|اخلص من نفسي|منهاره/
function reply(raw){const q=nz(raw);if(SOS.test(q)){wait=0;return {a:T.sos,sos:1}}
const g=age(q,wait),by=n=>{const x=T.age.find(x=>n<=x[0]);return {a:[x[1],x[2]],b:x[3]}}
let best=0,hit=null;for(const k of KB){const n=k.ks.filter(x=>has(q,x)).reduce((a,x)=>a+x.length+(x.length<4?3:0),0);if(n>best){best=n;hit=k}}
const late=LATE.some(k=>has(q,k));if(wait&&g&&best<6){wait=0;return by(g)}
if(hit&&(best>4||!late)){wait=0;return {a:hit.a,b:hit.b}}
if(late){if(g){wait=0;return by(g)}wait=1;return {a:T.ask}}
if(hit)return {a:hit.a,b:hit.b};if(g){return by(g)}return {a:T.none,b:1}}
// ----- السيرفر -----
const on=()=>!!window.ROBO_API,post=(o,ms)=>{const c=new AbortController,x=setTimeout(()=>c.abort(),ms);return fetch(window.ROBO_API,{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify(o),signal:c.signal}).finally(()=>clearTimeout(x))}
const sig={}
async function chat(ms,ly){const r=await post({a:'chat',ly,m:ms},30000),j=await r.json();if(!r.ok||!j.t){const e=Error(j.e||'x');e.code=j.e;throw e}sig[j.t]=j.s;return j}
// الجمل المسموح تتحول لصوت: الثابتة بتاعتنا، أو رد السيرفر بتوقيعه
const FIX=new Set(),TPL=[];{const add=a=>a.forEach(x=>{FIX.add(x);FIX.add(T.fem(x))});for(const k of [...T.robo.nm,T.robo.nt,T.robo.nd,T.robo.nh,T.robo.ny])for(const x of k)for(const y of [x,T.fem(x)]){const [a,b]=y.split('{n}');TPL.push([a,b])}for(const k in DATA.words)add(DATA.words[k]);T.kb.forEach(k=>add([k[1],k[2]]));add(T.ask);add(T.none);add(T.sos);T.age.forEach(x=>add([x[1],x[2]]));Object.values(T.fu).forEach(add);T.tips.forEach(x=>add(x[1]));add(MAMA.hi);MAMA.faq.forEach(f=>add(f.a));const R=T.robo;['hi','yes','no','mic','bye','try'].forEach(k=>add(R[k]));R.pr.forEach(add);R.ts.forEach(t=>{add(t.q);t.o.forEach(o=>add([o[3],o[4]]))})}
const heard=/^قلتي? (.+)! برافو عليكي?!$/,named=x=>TPL.some(([a,b])=>x.startsWith(a)&&x.endsWith(b)&&x.length>a.length+b.length&&x.length<=a.length+b.length+15)
const can=x=>on()&&(FIX.has(x)||!!sig[x]||heard.test(x)||named(x))
const mem=new Map
async function audio(x,kid,ly){const k=(kid?'r':'m')+ly+x;if(mem.has(k))return mem.get(k);const r=await post({a:'say',w:kid?'r':'m',ly,t:x,s:sig[x]},25000);if(!r.ok)throw Error('say');const b=await r.arrayBuffer();mem.set(k,b);if(mem.size>40)mem.delete(mem.keys().next().value);return b}
// ----- السمع: الميكروفون -----
const SR=window.SpeechRecognition||window.webkitSpeechRecognition
let rec=null
function listen(ly,done){if(!SR)return 0;try{rec?.abort()}catch(e){}const r=rec=new SR;let got=0;r.lang=ly?'ar-LY':'ar-EG';r.interimResults=false;r.maxAlternatives=4;r.onresult=e=>{got=1;done([...e.results[0]].map(a=>a.transcript))};r.onerror=e=>{if(!got){got=1;done(null,e.error)}};r.onend=()=>{if(!got){got=1;done([])}};try{r.start()}catch(e){done(null,'x')}return 1}
// قريب من الكلمة المطلوبة؟ بنسامح في حرف أو اتنين، ده تشجيع مش تقييم
const dist=(a,b)=>{const d=[...Array(b.length+1).keys()];for(let i=1;i<=a.length;i++){let p=d[0];d[0]=i;for(let j=1;j<=b.length;j++){const t=d[j];d[j]=Math.min(d[j]+1,d[j-1]+1,p+(a[i-1]!=b[j-1]));p=t}}return d[b.length]}
const close=(l,w)=>{w=nz(w).replace(/^ال/,'');return l.some(h=>nz(h).split(' ').concat(nz(h).replace(/ /g,'')).some(x=>{x=x.replace(/^ال/,'');return x&&dist(x,w)<=Math.floor(w.length/3)}))}
const known=(l,W)=>{for(const h of l)for(const x of nz(h).split(' '))for(const w of W)if(!/ /.test(w)&&nz(w)==x.replace(/^ال(?=...)/,''))return w;return ''}
return {reply,on,chat,can,audio,listen,mic:!!SR,stop(){try{rec?.abort()}catch(e){}},close,known,nz}})()
