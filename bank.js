// ===== بنك الأسئلة: كل تمرين ليه مئات الأسئلة، والسحب عشوائي =====
// BANK.pool(g): كل الأسئلة الممكنة. BANK.draw(g): جولة جديدة، بتبدأ باللي الطفل ماشافوش قبل كده، ولما يخلصوا تبدأ من الأول.
{const D=window.DATA,Q=window.QD,CUT=window.CUT
for(const k of 'sun'.split(' '))delete CUT[k]
Object.assign(D.words,{rose:['وردة','وردة'],gift:['هدية','هدية'],pl_dry:['زرعة دبلانة','نبتة ذابلة'],i_ice:['آيس كريم','آيس كريم'],i_glass:['كوباية سليمة','كوب سليم'],i_ball:['بالونة منفوخة','بالونة منفوخة']})
const sp=(s,d='|')=>s.split(d).map(x=>x.trim()).filter(Boolean),head=x=>{const i=x.indexOf(' ');return [x.slice(0,i),x.slice(i+1)]}
const range=(a,b)=>Array.from({length:b-a+1},(_,i)=>a+i)
// أرقام عشوائية ثابتة: عشان ترتيب البنك مايتغيرش من جهاز لجهاز
const rng=s=>()=>{s=s*1664525+1013904223>>>0;return s/4294967296}
const pickN=(a,n,r)=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(r()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a.slice(0,n)}
// ----- المذكر والمؤنث -----
const PL='teeth crayon blocks rings gloves tissue p_nail paint mango tomato potato story'.split(' '),FEMW=['شمس','مناخير','عين','إيد','يد','ودن','وذن','رِجل','مية','كابوريا','بطاطا','بيتزا','كمثرى','فاصوليا']
const fem=w=>{const h=w.split(' ')[0];return h.endsWith('ة')||FEMW.includes(h)}
const CATN=[0,1,2,3,4,8,9,10,11,12,13],catOf={};window.QFEM=fem;D.cats.forEach((c,i)=>c.w.forEach(k=>catOf[k]??=i))
const NOUN=[...new Set(CATN.flatMap(i=>D.cats[i].w))].filter(k=>!PL.includes(k))
// ----- تحويل النص المصري لليبي: مسودة -----
const DIC={'فين':'وين','إيه':'شن','ليه':'علاش','إزاي':'كيف','إمتى':'وقتاش','مين':'من','لمين':'لمن','كام':'كم','مزيكا':'موسيقى','أبص':'نشوف','أشوف':'نشوف','عيانين':'مرضى','جواها':'داخلها','إيد':'يد','إيده':'يده','إيدين':'يدين','الإيدين':'اليدين','إيدينا':'يدينا','مناخيرنا':'خشمنا','نايم':'راقد','نايمين':'راقدين','محدش':'ما فيش واحد','كده':'هكي','بيه':'بيه','بيها':'بيها','تيتة':'حناي','الصحرا':'الصحراء','نعيط':'نبكوا','بابا':'بابا','الأوضة':'الدار','الإيد':'اليد','ودانه':'وذانه','قرن':'قرن','ديله':'ذيله','بالراحة':'بشوية','دلوقتي':'توا','ده':'هذا','دي':'هذي','جوه':'داخل','بره':'برا','جنب':'بجنب','عايز':'يبي','عايزة':'تبي','عايزين':'نبوا','العيان':'المريض','عيان':'مريض','تيتة':'حناي','وإحنا':'ونحنا','حد':'واحد','بالليل':'في الليل','السما':'السماء','كويس':'كويس','نضيفة':'نظيفة','نضيف':'نظيف','دبلانة':'ذابلة','هييجي':'يجي','نديها':'نعطوها','نديله':'نعطوله','نرميله':'نرموله','ناخد':'ناخذوا','نروح':'نمشوا','ننام':'نرقدوا','ناكل':'ناكلوا','نشرب':'نشربوا','نلبس':'نلبسوا','نكلم':'نكلموا','نسأل':'نسألوا','نحط':'نحطوا','نحطه':'نحطوه','نحطها':'نحطوها','نفتح':'نفتحوا','نجري':'نجروا','نشوف':'نشوفوا','نشغّل':'نشغلوا','نشيل':'نرفعوا','نلعب':'نلعبوا','نقدر':'نقدروا','نقص':'نقصوا','نكتب':'نكتبوا','نغسل':'نغسلوا','نستخدم':'نستخدموا','نلاقيه':'نلقوه','نلاقيها':'نلقوها','نمشي':'نمشوا','نسمع':'نسمعوا','نطبخ':'نطبخوا','نعمل':'نديروا','هيعمل':'يدير','هتعمل':'تدير','بيعمل':'يدير','بتعمل':'تدير','عمل':'دار','عملت':'دارت','هيحصل':'يصير','هيبقى':'يولي','هتبقى':'تولي','وبعدين':'وبعدها','النهاردة':'اليوم','البق':'الفم','صوابع':'صوابع','ودانه':'وذانه','بتدينا':'تعطينا','وش':'وجه','الوش':'الوجه','زلومة':'خرطوم','لبن':'حليب','اللبن':'الحليب','أيوه':'أيوه','لأ':'لا','تلج':'ثلج','التلج':'الثلج','بالمية':'بالماء','المية':'الماء','مية':'ماء','بيض':'دحي','رايحين':'ماشيين','تيجي':'تجي','قرت':'قرت','كنسنا':'كنسنا','البيجامة':'البيجامة'}
const NM={};for(const k in D.words){const [e,l]=D.words[k];if(e!=l&&!/ /.test(e+l)&&!(e in DIC)){NM[e]=l}}
const VN=new Set('نوصل نسافر نبري نمسح ننشف ننضف نعصر نسقيها نكوي نكنس نقفل ندفى نهوّي نعدي نمسك نغمض نولّع نلزق نستعد نقرا نغسل نعرف نلوّن نعطش نبرد نزعل نتعب نفرح نخرج نستحمى نعطس نتخانق نصحى ننط نتزحلق نجيب نشتري نطير ننوّر نخبط نغلي نركّب نقطع نرسم نصفّر نتمرجح نحضن نحمي نودي نطفي نحرت نحرك ننقل نرفع نحفر نشم نتكلم نمضغ نشوط نشاور ندوق نحلّي ندفي نجهز نطيّر نبني نسخن نبرّد نغرف نتفرج نستقبل نعلّق نريّح نحتمي نطلع نزرع نستعمل نتبل'.split(' '))
const pl=w=>/وا$/.test(w)?w:/^ن.{2,}ها$/.test(w)?w.slice(0,-2).replace(/ي$/,'')+'وها':/^ن.{3,}ه$/.test(w)?w.slice(0,-1)+'وه':/[يىا]$/.test(w)?w.slice(0,-1)+'وا':w+'وا'
const tok=w=>{if(DIC[w])return DIC[w];if(NM[w])return NM[w];let m
if((m=/^(ال|بال|وال|فال)(.+)$/.exec(w))&&NM[m[2]])return m[1]+NM[m[2]]
if(VN.has(w))return pl(w)
if(/^بن(?!ت$|ى$|ي$|ية$|فسج)./.test(w)&&w.length>3)return DIC[w.slice(1)]||pl(w.slice(1))
if((m=/^مان(.+)ش$/.exec(w)))return 'ما ن'+m[1]+'وش';if((m=/^ما([يت].+ش)$/.exec(w)))return 'ما '+m[1]
if(/^و(بن|بي|بت|هي|هت|عاي|ودان|ما|إح|بيض)/.test(w)&&w.length>4&&!/^(وبيه|وبيها)$/.test(w))return 'و'+tok(w.slice(1))
if(/^ب[يت]./.test(w)&&w.length>3&&!/^(بيت|بيض|بيضا|بتنجان|بيجامة|بيضاوي|بيتها|بيه|بيها|بيتنا)$/.test(w))return DIC[w.slice(1)]||w.slice(1)
if(/^هينام$/.test(w))return 'يرقد';if(/^ه[يت]./.test(w)&&w.length>4)return w.slice(1)
if(/^هن./.test(w)&&w.length>4)return pl(w.slice(1))
return w}
const ly=s=>s.replace(/زلومة طويلة/,'خرطوم طويل').replace(/الأوتوبيس الكبير/,'الحافلة الكبيرة').replace(/المية تغلي/,'الماء يغلي').replace(/^عشان (?=(ن(?!ايم|عسان|ضيف)|ي|ما[نيت]|الزرع|رجلينا|الميكروب|إيدينا|تتعلم))/,'باش ').replace(/^عشان /,'على خاطر ')
.replace(/[\u0621-\u0652]+/g,tok).replace(/نضف/g,'نظف').replace(/ضهر/g,'ظهر').replace(/ضلم/g,'ظلم')
const LYP=p=>{const [a,...b]=p.split(' ');return [DIC[a]||pl(a),...b.map(x=>ly(x))].join(' ')}
// ----- المشاهد المركّبة: حاجة فوق أو تحت أو جنب أو جوه أو ورا أو قدام -----
const PREP={on:['فوق','فوق'],under:['تحت','تحت'],by:['جنب','بجنب'],in:['جوه','داخل'],behind:['ورا','ورا'],front:['قدام','قدام']}
const BASE={table:['on','under','by'],chair:['on','under','by'],sofa:['on','behind','front'],bucket:['in','by'],ward:['on','by','front']}
const GEO={table:{h:56,on:.87},chair:{h:80,on:.47},sofa:{h:38,on:.42},bucket:{h:44,on:.5},ward:{h:62,on:.985}}
const SM='apple banana orange lemon pomeg mango pine carrot cucum eggpl corn cabbage cat rooster hen pigeon parrot owl duck turtle mouse frog shoes cap boots bag glasses hijab what purse pot kettle phone iron lock lamp teddy doll toycar drum ball blocks rings top puzzle kite story watch gift whistle towel soap crayon key umbr'.split(' ').filter(k=>CUT[k])
const OKC=(x,b,p)=>!(p=='behind'&&CUT[x]>1.05)&&!(p=='under'&&['kite','umbr'].includes(x))&&!(b=='bucket'&&['bag','boots','purse','puzzle'].includes(x))
const COMP=[];for(const b in BASE)for(const p of BASE[b])for(const x of SM)if(OKC(x,b,p))COMP.push([x,b,p])
// ----- اختيارات مش شبه بعض -----
const FX=sp(Q.usex).map(x=>x.split(' '));const SHP=['orange peach apricot plum mango kiwi cantal lemon pomeg tomato onion potato pita egg plate cabbage beet apple prickly guava avoc mandar belt lady turtle what cap top','book stove ward tv phone soap towel paint eraser bus truck tram garbage minib metro train sofa story gift sharp hijab firet tuktuk ambul shorts skirt crayon crane pot bucket','pencil ruler comb tbrush broom cucum zucch corn eggpl sweetp glue banana chili okra beans peas carrot tie spoon fork knife whistle key','car taxi police toycar bus minib train metro','rings pear doll teddy blocks lamp bag vest pine cup kettle drum lock'].map(x=>x.split(' '))
let far=()=>true
const okd=(a,x)=>a!=x&&far(a,x)&&!FX.some(g=>g.includes(a)&&g.includes(x))
const USE=Q.use.split(/[|\n]/).map(head),PAIR=sp(Q.pair).map(x=>x.split(' ')),PART=k=>PAIR.filter(p=>p.includes(k)).map(p=>p[0]==k?p[1]:p[0])
const PAST={};for(const x of sp(Q.past,';')){const [k,t]=head(x);PAST[k]=t.split('|')}
const COL=sp(Q.color).map(x=>{const a=x.split(' ');return {k:a[0],m:a[1],f:a[2],w:a.slice(3).filter(y=>!/0$/.test(y))}}),COLI=COL.flatMap(c=>c.w.map(w=>[w,c]))
const RID=Q.rid.split(/[|\n]/).map(head),SIT=Q.sit.split(/[|\n]/).map(x=>{const i=x.lastIndexOf('؟')+1;return [x.slice(0,i),...x.slice(i).trim().split(' ')]})
const RANK={ant:1,lady:1,bee:1,butter:2,mouse:3,frog:3,sparrow:3,pigeon:4,crab:4,rabbit:5,cat:5,hen:5,duck:5,dog:7,goat:8,sheep:8,wolf:8,lion:10,tiger:10,donkey:10,horse:11,cow:11,bear:11,camel:12,rhino:13,hippo:13,giraf:14,eleph:15,whale:18},RANKV={toycar:1,scoot:5,bike:6,moto:7,car:10,taxi:10,truck:13,bus:13,train:16,ship:20}
const FOOD=[...D.cats[0].w,...D.cats[12].w],TOY='ball doll teddy blocks kite puzzle drum toycar rope whistle rings top crayon pencil book eraser bag bike scoot'.split(' '),CLO=D.cats[4].w,SEE=[...D.cats[1].w,...D.cats[10].w,...D.cats[8].w,...D.cats[11].w]
const BOYV=Object.keys(PAST).filter(k=>!/^g_/.test(k)),GIRLV=Object.keys(PAST).filter(k=>/^g_/.test(k))
const BN=['عمر','يوسف','كريم','مالك','آدم','ياسين'],GN=['سارة','مريم','نور','جنى','ملك','حبيبة']
let X,L,W,al,shuf,T,E
const setup=x=>{X=x;({L,W,shuf}=x);al=k=>MORE.AL[k]?L(...MORE.AL[k]):'ال'+W(k);far=MORE.far;T=a=>L(a[0],a[1]);E=s=>L(s,ly(s))}
const rnd=a=>a[Math.floor(Math.random()*a.length)],prep=p=>T(PREP[p]),cph=([x,b,p])=>al(x)+' '+prep(p)+' '+al(b)
const P=(q,a,o,x)=>({k:'pick',q,a,o:shuf([a,...o]),...x}),OPT=(q,o,x)=>{const r=shuf(o.map((_,i)=>i));return {k:'opt',q,o:r.map(i=>o[i]),a:r.indexOf(0),sy:o[0],...x}}
const SW=(img,w,x)=>{const e=(x&&x.x)||[];return {k:'sentw',q:L('كوّن الجملة','كوّن الجملة'),img,w,x:e,o:shuf([...w.keys(),...e.map((_,i)=>w.length+i)]),sy:w.join(' '),ms:2600,...x,x:e}}
const wrongs=(a,n,pool)=>shuf(pool.filter(x=>okd(a,x)&&W(x)!=W(a))).slice(0,n)
const NAMED=NOUN
// أول حرف في الكلمة، من غير فرق بين الألف بأشكالها
const F1=w=>w[0].replace(/[أإآ]/,'أ')
const CP=(q,c,x)=>{const [a,b,p]=c,o=BASE[b].filter(z=>z!=p&&OKC(a,b,z)).map(z=>[a,b,z]);while(o.length<2){const y=rnd(COMP);if(y[0]==a&&!(y[1]==b&&y[2]==p)&&!o.some(z=>z[1]==y[1]&&z[2]==y[2]))o.push(y)}
const l=shuf([c,...o]);return {k:'cmp',q,o:l,a:l.indexOf(c),sy:cph(c),...x}}
// ===== تعريف بنك كل تمرين: قايمة [النوع، دالة السؤال] =====
const B={
size(o){for(const k of NOUN)if(CUT[k]||['cup','plate','egg','penguin'].includes(k))for(const s of [0,1])o.push(['a',()=>{const f=fem(W(k));return {k:'size',q:L('فين ','وين ')+al(k)+' '+[['الكبير','الكبيرة'],['الصغير','الصغيرة']][s][+f]+'؟',x:k,a:s,o:shuf([0,1]),sy:W(k)+' '+[['كبير','كبيرة'],['صغير','صغيرة']][s][+f]}}])
const r=rng(7),pr=[];for(const R of [RANK,RANKV])for(const a in R)for(const b in R)if(R[a]-R[b]>=3)pr.push([a,b]);for(const [a,b] of pickN(pr,220,r)){const s=r()<.5;o.push(['b',()=>P((s?L('مين أكبر في الحقيقة: ','من أكبر في الحقيقة: '):L('مين أصغر في الحقيقة: ','من أصغر في الحقيقة: '))+shuf([a,b]).map(al).join(L(' ولا ',' وإلا '))+'؟',s?a:b,[s?b:a],{sy:al(s?a:b)+(s?L(' أكبر',' أكبر'):L(' أصغر',' أصغر'))})])}},
pos(o){for(const c of pickN(COMP,420,rng(11)))o.push(['a',()=>CP(L('فين «','وين «')+cph(c)+'»؟',c)])
for(const c of pickN(COMP,300,rng(12)))o.push(['b',()=>OPT(al(c[0])+L(' فين؟',' وين؟'),[c[2],...shuf(Object.keys(PREP).filter(p=>p!=c[2]&&(p!='by'||c[2]!='front')&&(p!='front'||c[2]!='by'))).slice(0,2)].map(p=>prep(p)+' '+al(c[1])),{cmp:c,sy:cph(c)})])
const BA=[['h_dirty','h_clean','الغسيل'],['p_full','p_empty','الأكل'],['pl_dry','pl_ok','ما نسقيها'],['q_or1','q_or3','العصر'],['q_pl1','q_pl3','ما تكبر'],['q_egg1','q_egg3','ما تفقس'],['i_ice','o_ice','ما يسيح'],['i_glass','o_glass','ما تقع'],['i_ball','o_ball','ما تفرقع']]
for(const [a,b,t] of BA)for(const s of [0,1])o.push(['c',()=>({k:'pick',q:L(s?'أنهي صورة بعد ':'أنهي صورة قبل ',s?'أي صورة بعد ':'أي صورة قبل ')+E(t)+'؟',a:s?b:a,o:shuf([a,b]),sy:s?L('بعد ','بعد ')+E(t):L('قبل ','قبل ')+E(t)})])
const V=BOYV.filter(k=>!['v_cry','v_laugh','v_wave'].includes(k)),r=rng(13);for(let i=0;i<60;i++){const [a,b]=pickN(V,2,r),s=i%2;o.push(['d',()=>({k:'pick',two:[a,b],q:L(`${BN[i%6]} ${PAST[a][0]}، وبعدين ${PAST[b][0]}. عمل إيه ${s?'بعد':'قبل'} كده؟`.replace('بعد كده','في الآخر').replace('قبل كده','في الأول'),`${BN[i%6]} ${PAST[a][1]}، وبعدها ${PAST[b][1]}. شن دار ${s?'في الآخر':'في الأول'}؟`),a:s?b:a,o:shuf([a,b]),sy:T(PAST[s?b:a])})])}},
gen(o){for(const v of ['eat','drink','sleep','run','read','write'])for(const g of [0,1]){o.push(['a',()=>P((g?L('فين البنت؟ هي ','وين البنت؟ هي '):L('فين الولد؟ هو ','وين الولد؟ هو '))+W((g?'g_':'b_')+v),(g?'g_':'b_')+v,[(g?'b_':'g_')+v],{sy:(g?L('هي ','هي '):L('هو ','هو '))+W((g?'g_':'b_')+v)})]);o.push(['a',()=>{const k=(g?'g_':'b_')+v,n=(g?'b_':'g_')+v,h=[L('هو ','هو '),L('هي ','هي ')];return OPT(L('نقول إيه؟','شن نقولوا؟'),[h[g]+W(k),h[1-g]+W(n)],{big:k})}])}
for(const k of NOUN){o.push(['b',()=>{const f=+fem(W(k)),d=[L('ده ','هذا '),L('دي ','هذي ')];return OPT(L('ده ولا دي؟','هذا وإلا هذي؟'),[d[f]+W(k),d[1-f]+W(k)],{big:k})}]);o.push(['c',()=>{const f=+fem(W(k)),d=[['حلو','حلوة'],['كبير','كبيرة'],['جديد','جديدة'],['جميل','جميلة']][k.length%4];return OPT(L('أنهي جملة صح؟','أي جملة صحيحة؟'),[al(k)+' '+d[f],al(k)+' '+d[1-f]],{big:k})}])}
for(const k of Object.keys(Q.job)){const f=/ة$/.test(D.words[k][0].split(' ')[0]);o.push(['a',()=>OPT(L('هو ولا هي؟','هو وإلا هي؟'),[L(f?'هي ':'هو ',f?'هي ':'هو ')+W(k),L(f?'هو ':'هي ',f?'هو ':'هي ')+W(k)],{big:k})])}},
use(o){for(const [k,p] of USE){const t=()=>L(p,LYP(p));o.push(['a',()=>P(L('عايزين ','نبوا ')+t()+L('. نستخدم إيه؟','. شن نستخدموا؟'),k,wrongs(k,3,USE.map(u=>u[0])),{sy:W(k)+'، '+t()})])
o.push(['b',()=>OPT(L('بنعمل إيه ب','شن نديروا ب')+al(k)+'؟',[p,...wrongs(k,2,USE.map(u=>u[0])).map(x=>USE.find(u=>u[0]==x)[1])].map(x=>L(x,LYP(x))),{big:k})])
o.push(['c',()=>{const w=wrongs(k,1,USE.map(u=>u[0]))[0],y=Math.random()<.5,n=al(y?k:w);return OPT(L('نقدر ','نقدروا ')+t()+' ب'+n+'؟',y?[L('أيوه، نقدر','أيوه، نقدروا'),L('لأ، ماينفعش','لا، ما ينفعش')]:[L('لأ، ماينفعش','لا، ما ينفعش'),L('أيوه، نقدر','أيوه، نقدروا')],{big:y?k:w})}])}
for(const x of sp(Q.jobt)){const [k,j]=x.split(' '),J=Object.keys(Q.job);o.push(['d',()=>P(L('مين بيستخدم ','من يستخدم ')+al(k)+L(' في شغله؟',' في خدمته؟'),j,wrongs(j,2,J.filter(z=>!(k=='knife'&&z=='j_chef'))),{big:k,sy:W(j)+' و'+W(k)})]);o.push(['d',()=>P(al(j)+(fem(W(j))?L(' بتشتغل بإيه؟',' بشن تخدم؟'):L(' بيشتغل بإيه؟',' بشن يخدم؟')),k,wrongs(k,2,sp(Q.jobt).map(z=>z.split(' ')[0]).filter(z=>!(j=='j_chef'&&z=='knife'))),{big:j,sy:W(j)+' و'+W(k)})])}},
pair(o){const ALLP=[...new Set(PAIR.flat())];for(const p of PAIR)for(const s of [0,1]){const b=p[s],a=p[1-s];o.push(['a',()=>P(L('إيه يمشي مع ','شن يمشي مع ')+al(b)+'؟',a,shuf(ALLP.filter(x=>okd(a,x)&&okd(b,x)&&!PART(b).includes(x)&&catOf[x]!=catOf[a]&&catOf[x]!=catOf[b])).slice(0,2),{big:b,sy:W(b)+' '+L('مع','مع')+' '+W(a)})])}
for(const i of [0,1,2,4,8,10,14])for(const b of D.cats[i].w)o.push(['b',()=>P(L('مين من نفس مجموعة ','من من نفس مجموعة ')+al(b)+'؟',rnd(D.cats[i].w.filter(x=>x!=b)),shuf(NOUN.filter(x=>catOf[x]!=i&&!(i==1&&[10,11].includes(catOf[x]))&&!(i==10&&[1,11].includes(catOf[x]))&&!([0,2].includes(i)&&[0,2,12].includes(catOf[x])))).slice(0,2),{big:b})])
for(const i of [0,1,2,4,8,10,12,14])for(let n=0;n<16;n++)o.push(['c',()=>{const s=shuf(D.cats[i].w).slice(0,3),a=rnd(NOUN.filter(x=>catOf[x]!=i&&!(i==1&&[10,11].includes(catOf[x]))&&!(i==10&&[1,11].includes(catOf[x]))&&!([0,2,12].includes(i)&&[0,1,2,10,11,12].includes(catOf[x]))));return P(L('مين مختلف عن الباقي؟','من المختلف عن الباقي؟'),a,s)}])},
wh(o){const PK=Object.keys(Q.place);for(const p of PK){const [n,l,no,ks]=Q.place[p],N=no.split(' ');for(const k of ks.split(' '))o.push(['a',()=>OPT(L('نلاقي ','وين نلقوا ')+al(k)+L(' فين؟','؟'),[p,...shuf(PK.filter(x=>x!=p&&!N.includes(x)&&!Q.place[x][3].split(' ').includes(k))).slice(0,2)].map(x=>L(Q.place[x][0],Q.place[x][1])),{big:k})])}
const J=Object.keys(Q.job);for(const j of J){o.push(['b',()=>P(L('مين اللي ','من اللي ')+E(Q.job[j])+'؟',j,wrongs(j,2,J))]);o.push(['b',()=>OPT(al(j)+(fem(W(j))?L(' بتعمل إيه؟',' شن تدير؟'):L(' بيعمل إيه؟',' شن يدير؟')),[j,...wrongs(j,2,J.filter(x=>/^بت/.test(Q.job[x])==/^بت/.test(Q.job[j])||true))].map(x=>E(Q.job[x]).replace(L(/^(بي|بت)/,/^[يت]/),()=>L('ب','')+(/^بت/.test(Q.job[j])?'ت':'ي'))),{big:j})])}
for(const [t,y] of [['why','c'],['how','d'],['when','e']])for(const l of sp(Q[t],'\n')){const [h,...a]=l.split('/'),[k,q]=head(h);o.push([y,()=>OPT(E(q),a.map(E),{big:k})])}
const VB=D.cats[5].w,VG=GIRLV;for(const k of [...VB,...VG]){const g=/^g_/.test(k);o.push(['f',()=>OPT(g?L('البنت بتعمل إيه؟','شن تدير البنت؟'):L('الولد بيعمل إيه؟','شن يدير الولد؟'),[k,...shuf((g?VG:VB).filter(x=>x!=k&&far(k,x)&&W(x)!=W(k))).slice(0,2)].map(W),{big:k})])}},
seq(o){for(const l of sp(Q.chain,'\n')){const m=l.split(' '),s=m.filter(x=>/^[a-z]/.test(x)),t=m.filter(x=>!/^[a-z]/.test(x)).join(' ');for(let i=0;i<3;i++)if(!i)o.push(['a',()=>ORD(L('رتّب: إيه حصل الأول؟','رتّب: شن صار الأول؟'),s,{sy:E(t),ms:3200})])}
const r=rng(21),seen={};while(Object.keys(seen).length<360){const g=r()<.3,V=(g?GIRLV:BOYV),s=pickN(V,3,r),z=s.findIndex(x=>/_sleep$/.test(x));if(z>=0)s.push(s.splice(z,1)[0]);const id=s.join();if(seen[id])continue;seen[id]=1;const n=(g?GN:BN)[Math.floor(r()*6)];o.push(['b',()=>ORD(L(`${n} ${PAST[s[0]][0]}، وبعدين ${PAST[s[1]][0]}، وفي الآخر ${PAST[s[2]][0]}. رتّب الصور`,`${n} ${PAST[s[0]][1]}، وبعدها ${PAST[s[1]][1]}، وفي الآخر ${PAST[s[2]][1]}. رتّب الصور`),s,{ms:1600})])}},
sent2(o){for(const [k,c] of COLI)o.push(['a',()=>{const f=fem(W(k)),d=rnd(COL.filter(z=>z!=c));return SW(k,[W(k),f?c.f:c.m],{x:[f?d.f:d.m]})}])
for(const k of NOUN)o.push(['b',()=>{const f=+fem(W(k)),d=[L('ده','هذا'),L('دي','هذي')];return SW(k,[d[f],W(k)],{x:[d[1-f]]})}])
for(const k of [...D.cats[5].w,...GIRLV]){const g=/^g_/.test(k);o.push(['c',()=>SW(k,[g?L('البنت','البنت'):L('الولد','الولد'),W(k)],{x:[g?L('الولد','الولد'):L('البنت','البنت')]})])}},
sent3(o){for(const k of [...FOOD,...TOY,...CLO])o.push(['a',()=>SW(k,[L('أنا','أنا'),L('عايز','نبي'),W(k)],{x:[W(rnd(FOOD.filter(z=>okd(k,z)&&W(z)!=W(k))))]})])
for(const k of SEE)o.push(['b',()=>SW(k,[L('أنا','أنا'),L('شايف','نشوف'),W(k)],{x:[W(rnd(SEE.filter(z=>okd(k,z)&&W(z)!=W(k))))]})])
for(const c of pickN(COMP,260,rng(31)))o.push(['c',()=>SW('',[al(c[0]),prep(c[2]),al(c[1])],{cmp:c,x:[prep(rnd(Object.keys(PREP).filter(p=>p!=c[2]&&!(['by','front'].includes(p)&&['by','front'].includes(c[2])))))]})])},
sent5(o){for(const l of sp(Q.long,'\n')){const [k,t]=head(l);o.push(['a',()=>SW(k,E(t).split(' '),{ms:3400})])}
for(const [k,c] of COLI)if([0,2,4,13].includes(catOf[k]))o.push(['b',()=>SW(k,[L('أنا','أنا'),L('عايز','نبي'),W(k),fem(W(k))?c.f:c.m],{ms:3000,x:[(z=>fem(W(k))?z.f:z.m)(rnd(COL.filter(z=>z!=c)))]})])
for(const k of FOOD)o.push(['c',()=>SW(k,[L('أنا','أنا'),L('عايز','نبي'),['juice','tea','bottle','milk','soup'].includes(k)?L('أشرب','نشرب'):L('آكل','ناكل'),W(k)],{ms:3000})])
for(const c of pickN(COMP,300,rng(41)))o.push(['d',()=>SW('',[L('أنا','أنا'),L('شايف','نشوف'),al(c[0]),prep(c[2]),al(c[1])],{ms:3400,cmp:c})])},
story(o){for(const l of sp(Q.chain,'\n').slice(-2)){const s=l.split(' ').filter(x=>/^[a-z]/.test(x)),t=l.split(' ').filter(x=>!/^[a-z]/.test(x)).join(' ');o.push(['a',()=>ORD(L('رتّب ','رتّب ')+E(t),s,{ms:1800})])}
for(const m of TALES(1))o.push(['b',()=>ORD(taleT(m),m.s,{ms:1800})]);for(const m of TALES(0))o.push(['c',()=>ORD(taleT(m),m.s,{ms:1800})])},
infer(o){const RK=RID.map(r=>r[0]);for(const [k,t] of RID)o.push(['a',()=>P(E(t)+L('. أنا مين؟','. من أنا؟'),k,[...shuf(RK.filter(x=>okd(k,x)&&catOf[x]==catOf[k])).slice(0,1),...shuf(RK.filter(x=>okd(k,x)&&catOf[x]!=catOf[k])).slice(0,2)].slice(0,3))])
for(const [q,a,b,c,big] of SIT)o.push(['b',()=>P(E(q),a,[b,c],big?{big}:{})])
for(const [k,p] of USE)o.push(['c',()=>P(L(`أنا عايز ${p.replace(/^ن/,'أ')}. أجيب إيه؟`,`نبي ${p.split(' ')[0]} ${ly(p.split(' ').slice(1).join(' '))}. شن نجيب؟`.replace(/ \./,'.')),k,wrongs(k,2,USE.map(u=>u[0])),{sy:W(k)})])},
tale1(o){TALES(1,1).forEach(m=>o.push(['a',()=>m]))},tale2(o){TALES(0,1).forEach(m=>o.push(['a',()=>m]))},
// ----- المرحلة الأولى -----
find(o){for(const c of D.cats)for(const a of c.w)o.push(['c'+c.n[0],()=>P(c.t==1?L('مين ','من ')+W(a)+'؟':L('فين ','وين ')+(c.t==2?'اللون ':'')+al(a)+'؟',a,shuf(NOUN.filter(x=>okd(a,x))).slice(0,3))])},
shadow(o){const K=Object.keys(CUT).filter(k=>D.words[k]&&catOf[k]!=null&&!'coco kite ball cake'.includes(k)),wr=a=>shuf(K.filter(x=>x!=a&&catOf[x]!=catOf[a]&&!SHP.some(g=>g.includes(a)&&g.includes(x)))).slice(0,3)
for(const a of K){o.push(['a',()=>({...P(L('ده ظل إيه؟','هذا ظل شنو؟'),a,wr(a)),k:'sil',sy:W(a)})]);o.push(['b',()=>({...P(L('فين ظل ','وين ظل ')+al(a)+'؟',a,wr(a)),k:'sil',rv:1,sy:W(a)})])}},
match(o){const r=rng(51);for(let i=0;i<260;i++){let s;do{s=pickN(NOUN,3,r)}while(new Set(s.map(x=>catOf[x])).size<2||new Set(s.map(x=>D.words[x][0])).size<3);o.push(['a',()=>({k:'match',q:L('وصّل الصورة باسمها','وصّل الصورة باسمها'),s,w:shuf(s)})])}},
sort(o){D.cats.forEach((c,i)=>{if(![3,5].includes(i))for(const a of c.w)o.push(['a'+i,()=>{const x=rnd(D.cats.map((_,j)=>j).filter(j=>j!=i&&!D.cats[j].w.includes(a)&&![[0,2,12],[1,10,11]].some(g=>g.includes(i)&&g.includes(j)))),l=shuf([i,x]);return {k:'sort',q:L('تبع أنهي مجموعة؟','من أي مجموعة؟'),big:a,a:l.indexOf(i),o:l.map(j=>T(D.cats[j].n))}}])})},
// ----- الأكاديمي -----
snd1(o){for(const b of NOUN)o.push(['a',()=>{const c=F1(W(b)),A=NOUN.filter(x=>x!=b&&F1(W(x))==c&&W(x)!=W(b));if(!A.length)return null;return P(L('مين بيبدأ زي «','من يبدأ مثل «')+W(b)+'»؟',rnd(A),shuf(NOUN.filter(x=>F1(W(x))!=c)).slice(0,2),{big:b,hint:L('اسمع أول صوت: ','اسمع أول صوت: ')+W(b)+'، '+c})}])},
let(o){for(const a of NOUN)o.push(['a',()=>{const c=F1(W(a)),r=LTR.a.find(z=>z[0]==c);if(!r)return null;return P(L('مين بيبدأ بحرف ال','من يبدأ بحرف ال')+r[1]+'؟',a,shuf(NOUN.filter(x=>F1(W(x))!=c)).slice(0,3),{tx:c,sy:W(a),hint:L('أول حرف في ','أول حرف في ')+W(a)+'، '+c})}])},
read(o){for(const a of NOUN)if(!/ /.test(D.words[a][0])&&D.words[a][0].length<=7)o.push(['a',()=>P(L('اقرا الكلمة، واختار صورتها','اقرأ الكلمة، واختر صورتها'),a,shuf(NOUN.filter(x=>okd(a,x)&&F1(W(x))!=F1(W(a)))).slice(0,3),{rd:W(a),hint:L('ابدأ بأول حرف: ','ابدأ بأول حرف: ')+W(a)[0]})])},
spell(o){for(const a of [...NOUN,...PL,...D.cats[5].w,...D.cats[6].w,...D.cats[7].w].filter(k=>D.words[k])){const e=D.words[a][0],l=D.words[a][1];if(/^[\u0621-\u064a]{2,5}$/.test(e)&&/^[\u0621-\u064a]{2,5}$/.test(l))o.push(['a',()=>{const c=[...W(a)];return {k:'spell',big:a,l:c,q:L('كوّن كلمة «','كوّن كلمة «')+W(a)+'»',o:shuf([...c.keys()]),sy:W(a),done:W(a),hint:L('اسمع الكلمة، وفكّر في الصوت اللي عليه الدور','اسمع الكلمة، وفكّر في الصوت التالي')}}])}},
mem(o){const r=rng(61);for(let i=0;i<300;i++){const n=[2,2,3][i%3],s=pickN(NOUN,n,r);o.push(['n'+i%3,()=>({k:'mem',q:L('المس بالترتيب: ','المس بالترتيب: ')+s.map(W).join(L('، وبعدها ','، ثم ')),s,o:shuf([...s,...shuf(NOUN.filter(x=>!s.includes(x))).slice(0,4-n)]),hint:L('اسمعها تاني، وابدأ من الأول','اسمعها مرة أخرى، وابدأ من البداية')})])}},
cnt(o){for(const [i,x] of pickN(NOUN.filter(k=>CUT[k]),130,rng(62)).entries())for(const n of [2+i%2,4+i%2])o.push(['n'+n,()=>({k:'count',x,n,q:L('المس كل صورة وعِدّ','المس كل صورة وعُدّ'),o:near3(n),a:n,sy:X.nw(n),hint:L('عدّ من الأول. آخر رقم هو العدد كله','عُدّ من البداية. آخر رقم هو العدد كله')})])},
sub(o){for(const [i,x] of [...pickN(NOUN.filter(k=>CUT[k]),130,rng(63)),...pickN(NOUN.filter(k=>CUT[k]),130,rng(639))].entries()){const n=1+(i+(i>129))%3;o.push(['n'+n,()=>({k:'txt',many:[x,n],q:L('كام ','كم ')+W(x)+L('؟ قول من غير ما تعد','؟ قل بدون عدّ'),a:n-1,o:[1,2,3].map(X.dig),sy:X.nw(n),hint:L('بصّ تاني على مهلك','انظر مرة أخرى بهدوء')})])}},
more(o){const N=pickN(NOUN.filter(k=>CUT[k]),110,rng(64));for(const [i,x] of N.entries())for(const m of [0,1])o.push(['m'+m,()=>{const p=1+i%3,q=p+1+Math.floor(Math.random()*(5-p)),l=shuf([p,q]),b=m?q:p;return {k:'sets',x,o:l,a:l.indexOf(b),q:m?L('فين الأكتر؟','وين الأكثر؟'):L('فين الأقل؟','وين الأقل؟'),sy:X.nw(b),hint:L('عدّ كل ناحية وقارن','عُدّ كل جهة وقارن')}}])},
num(o){for(const [i,x] of [...pickN(NOUN.filter(k=>CUT[k]),130,rng(65)),...pickN(NOUN.filter(k=>CUT[k]),130,rng(659))].entries()){const n=1+(i+(i>129?2:0))%5;o.push(['n'+n,()=>{const l=near3(n);return {k:'sets',tx:X.dig(n),x,o:l,a:l.indexOf(n),q:L('فين المجموعة اللي عددها ','أي مجموعة عددها ')+X.nw(n)+'؟',sy:X.nw(n),hint:L('عدّ كل مجموعة واحدة واحدة','عُدّ كل مجموعة واحدة واحدة')}}])}},
add(o){const F=[];for(let a=1;a<5;a++)for(let b=1;a+b<6;b++)F.push(['+',a,b]);for(let a=2;a<6;a++)for(let b=1;b<a;b++)F.push(['-',a,b]);const N=[...pickN(NOUN.filter(k=>CUT[k]),130,rng(66)),...pickN(NOUN.filter(k=>CUT[k]),130,rng(669))];N.forEach((x,i)=>{const [s,p,q]=F[(i+(i>129?7:0))%F.length],a=s=='+'?p+q:p-q;o.push([s,()=>{const l=near3(a);return {k:'txt',op:[s,p,q,x],q:s=='+'?X.nw(p)+L(' وكمان ',' مع ')+X.nw(q)+L('، يبقوا كام؟','، كم المجموع؟'):L('كانوا ','كانوا ')+X.nw(p)+L('، وراح ','، ونقص ')+X.nw(q)+L('، فضل كام؟','، كم بقي؟'),o:l.map(X.dig),a:l.indexOf(a),sy:X.nw(a),done:`${X.dig(p)} ${s=='+'?'+':'−'} ${X.dig(q)} = ${X.dig(a)}`,hint:L('عدّ الكل سوا','عُدّ الكل معًا')}}])})},
pat(o){const r=rng(67),F=['ababa|b','aabaa|b','abcab|c','abbab|b'];for(let i=0;i<240;i++){const n=pickN(NOUN.filter(k=>CUT[k]),3,r),[s,a]=F[i%4].split('|'),m=c=>n['abc'.indexOf(c)];o.push(['f'+i%4,()=>({k:'pat',seq:[...s].map(m),a:m(a),o:shuf(n),q:L('إيه اللي ييجي بعد كده؟','ما الذي يأتي بعد ذلك؟'),hint:L('قولوا الصور بالترتيب بصوت عالي','قولا الصور بالترتيب بصوت مسموع')})])}},
comp(o){const FU={on:'فوق',under:'تحت',by:'بجانب',in:'داخل',behind:'خلف',front:'أمام'},FB={table:'الطاولة',chair:'الكرسي',sofa:'الأريكة',bucket:'الدلو',ward:'الخزانة'},FX={apple:'التفاحة',banana:'الموزة',orange:'البرتقالة',lemon:'الليمونة',carrot:'الجزرة',cat:'القطة',hen:'الدجاجة',duck:'البطة',turtle:'السلحفاة',mouse:'الفأر',bag:'الحقيبة',ball:'الكرة',teddy:'الدب',doll:'الدمية',drum:'الطبلة',phone:'الهاتف',lock:'القفل',cap:'القبعة',shoes:'الحذاء',gift:'الهدية',key:'المفتاح',owl:'البومة',parrot:'الببغاء',frog:'الضفدع'}
for(const c of COMP.filter(c=>FX[c[0]])){const t=FX[c[0]]+' '+FU[c[2]]+' '+FB[c[1]];o.push(['a',()=>CP(L('اقرا الجملة، واختار صورتها','اقرأ الجملة، واختر صورتها'),c,{rd:t,sy:t,hint:L('اقرا كلمة كلمة، وبعدين بصّ على الصور','اقرأ كلمة كلمة، ثم انظر إلى الصور')})])}},
sylb(o){}}
const near3=n=>{const c=[1,2,3,4,5].filter(x=>x!=n&&Math.abs(x-n)<3);return shuf([n,...shuf(c).slice(0,2)]).sort((a,b)=>a-b)}
const ORD=(q,s,x)=>({k:'ord',q,s,o:shuf([...s.keys()]),...x})
// ----- الحكايات: 4 أحداث، والنوم دايمًا في الآخر -----
const TALES=(b,full)=>{const r=rng(b?71:72),V=b?BOYV:GIRLV,out=[],seen={};let i=0;while(out.length<(full?300:160)&&i++<9000){const s=pickN(V.filter(x=>!/_sleep$/.test(x)),4,r);if(r()<.6)s[3]=b?'b_sleep':'g_sleep';if(b&&s.includes('v_cry')&&s.includes('v_laugh'))continue;const id=(full?'f':'')+s.join();if(seen[id])continue;seen[id]=1;out.push({s,n:(b?BN:GN)[Math.floor(r()*6)],b})}return out}
const LINK=[['في يوم من الأيام','في يوم من الأيام'],['وبعد كده','وبعد هكي'],['وبعدين','وبعدها'],['وفي الآخر','وفي الآخر']]
const lines=m=>m.s.map((k,i)=>T(LINK[i])+(i?' ':'، '+m.n+' ')+T(PAST[k]))
const taleT=m=>L('رتّب حكاية ','رتّب حكاية ')+m.n+': '+m.s.map((k,i)=>(i==0?'':i==3?L('وفي الآخر ','وفي الآخر '):L('وبعدين ','وبعدها '))+T(PAST[k])).join('، ')
const taleR=m=>{const f=!m.b,D1=f?L('عملت إيه','شن دارت'):L('عمل إيه','شن دار'),V=(m.b?BOYV:GIRLV).filter(x=>!m.s.includes(x)),l=lines(m),oth=(a,n)=>shuf([...m.s,...shuf(V).slice(0,1)].filter(x=>x!=a)).slice(0,n)
const i=Math.floor(Math.random()*3),j=1+Math.floor(Math.random()*3),y=rnd(m.s),n=rnd(V)
const qs=[()=>P(`${m.n} ${D1} ${L('في الأول؟','في الأول؟')}`,m.s[0],oth(m.s[0],2),{sy:T(PAST[m.s[0]])}),()=>P(`${m.n} ${D1} ${L('في الآخر؟','في الآخر؟')}`,m.s[3],oth(m.s[3],2),{sy:T(PAST[m.s[3]])}),
()=>P(`${m.n} ${D1} ${L('بعد ما','بعد ما')} ${T(PAST[m.s[i]])}؟`,m.s[i+1],oth(m.s[i+1],2).filter(x=>x!=m.s[i]||m.s.length<3),{sy:T(PAST[m.s[i+1]])}),()=>P(`${m.n} ${D1} ${L('قبل ما','قبل ما')} ${T(PAST[m.s[j]])}؟`.replace(/قبل ما (.*)؟/,(_,x)=>L('قبل كده: «','قبل هذا: «')+x+'»؟'),m.s[j-1],oth(m.s[j-1],2),{sy:T(PAST[m.s[j-1]])}),
()=>P(L('إيه اللي ماحصلش في الحكاية؟','شن اللي ما صارش في الحكاية؟'),n,shuf(m.s).slice(0,2),{sy:L('ده ماحصلش','هذا ما صارش')}),()=>{const t=Math.random()<.5;return OPT(L('في الحكاية، ','في الحكاية، ')+m.n+' '+T(PAST[t?y:n])+'؟',t?[L('أيوه، حصل','أيوه، صار'),L('لأ، ماحصلش','لا، ما صارش')]:[L('لأ، ماحصلش','لا، ما صارش'),L('أيوه، حصل','أيوه، صار')],{big:t?y:n})},
()=>{const o=[m.n,...shuf((m.b?BN:GN).filter(x=>x!=m.n)).slice(0,2)];return OPT(L('الحكاية كانت عن مين؟','الحكاية على من؟'),o,{big:m.s[0]})}]
return [...m.s.map((img,k)=>({k:'scene',q:l[k],img})),...shuf(qs).slice(0,4).map(x=>x()),{k:'retell',q:L('احكي إنت الحكاية','احكي أنت الحكاية'),s:m.s,all:l.join('. ')}]}
// ===== السحب =====
const PO={},KEY='takhatub-bank';let ST={};try{ST=JSON.parse(localStorage.getItem(KEY)||'{}')}catch(e){}
const pool=g=>PO[g]??=(()=>{const o=[];B[g](o);return o})()
const N={match:6,sent2:8,sent3:8,sent5:6,seq:6,story:4,spell:6,mem:8,cnt:6,comp:8}
function idx(g,n){const p=pool(g),ty={};let s=ST[g];if(!s||s.n!=p.length)s=ST[g]={n:p.length,s:[]}
let S=new Set(s.s);if(p.length-S.size<n){S=new Set}
p.forEach((x,i)=>{if(!S.has(i))(ty[x[0]]??=[]).push(i)})
// بنسحب من كل نوع بالدور، عشان الجولة الواحدة تبقى متنوعة
const ks=shuf(Object.keys(ty)),out=[];for(const k of ks)ty[k]=shuf(ty[k]);for(let i=0;out.length<n&&i<9999;i++){const a=ty[ks[i%ks.length]];if(a.length)out.push(a.pop())}
out.forEach(i=>S.add(i));s.s=[...S];try{localStorage.setItem(KEY,JSON.stringify(ST))}catch(e){}return shuf(out)}
window.BANK={B,pool,setup,comps:COMP.length,count:g=>B[g]?pool(g).length:0,
draw(g){const p=pool(g);if(/^tale/.test(g)){return taleR(p[idx(g,1)[0]][1]())}
const o=[];let t=0;while(o.length<(N[g]||10)&&t++<5){for(const i of idx(g,(N[g]||10)-o.length)){const r=p[i][1]();if(r)o.push(r)}}return o},
games(x){setup(x);return Object.fromEntries(Object.keys(B).filter(g=>g!='sylb').map(g=>[g,()=>BANK.last=BANK.draw(g)]))},
views(x){const {im,W,ico}=x,s1=(x,c='')=>`<button class="spk ${c}" data-a="ltsay" data-x="${x}" aria-label="اسمع ${x}">${ico('M4 9v6h4l5 4V5L8 9zM16 9a4 4 0 0 1 0 6')}</button>`
const lay=(k,cx,bt,h,w,ex='')=>{const r=CUT[k];if(w&&h*r>w)h=w/r;return `<img src="${im(k+'_c')}" alt="" style="height:${h.toFixed(1)}%;bottom:${bt.toFixed(1)}%;left:${(cx-h*r/2).toFixed(1)}%;${ex}">`}
const cmp=([k,b,p])=>{const G=GEO[b],r=CUT[b];let h=G.h,side=p=='by',cx=50,bb=8;if(side){h*=.82;cx=3+h*r/2;if(cx*2-3>66){h=63/r;cx=34.5}}else if(h*r>88)h=88/r
if(p=='front')bb=b=='sofa'?24:22;if(p=='front'&&b=='ward')h*=.95;const B1=lay(b,cx,bb,h),top=bb+h*G.on,o=
p=='on'?lay(k,cx+(b=='chair'?-1:0),top,b=='ward'?27:b=='chair'?26:30,34):p=='under'?lay(k,cx,bb+1,b=='chair'?h*.3:h*.5,b=='chair'?19:34):p=='by'?lay(k,Math.min(82,cx*2+15),bb,32,30):p=='front'?lay(k,b=='ward'?42:52,3,30,36):''
if(p=='behind')return lay(k,cx,bb+h*.72,44,40)+B1;if(p=='in')return B1+lay(k,cx,bb+h*.42,40,h*r*.66)+lay(b,cx,bb,h,0,'clip-path:inset(27% 0 0 0)');return B1+o}
const box=c=>`<span class="cmp" role="img" aria-label="${cph(c)}">${cmp(c)}</span>`,top=r=>r.cmp?`<div class="big ph2">${box(r.cmp)}</div>`:r.big||r.img?`<div class="big ph2"><img src="${im(r.big||r.img)}" alt=""></div>`:''
return {box,
cmp:r=>(r.rd?`<div class="big rd">${r.rd}</div>`:'')+`<div class="gr">${r.o.map((c,i)=>`<button class="pic pcm" data-a="pick" data-x="${i}" aria-label="${cph(c)}">${box(c)}</button>`).join('')}</div>`,
sil:r=>`<div class="big${r.rv?' ph2':' silh'}"><img src="${im(r.a+'_c')}" alt=""></div><div class="gr lo${r.rv?' silh':''}">${r.o.map((o,i)=>`<button class="pic" data-a="pick" data-x="${o}" aria-label="${r.rv?'ظل '+(i+1):W(o)}"><img src="${im(r.rv?o+'_c':o)}" alt=""></button>`).join('')}</div>`,
size:r=>`<div class="gr">${r.o.map(i=>`<button class="pic" data-a="pick" data-x="${i}" aria-label="${i?'صغير':'كبير'}"><img src="${im(CUT[r.x]?r.x+'_c':r.x)}" alt="" style="width:${i?40:96}%;height:${i?40:96}%"></button>`).join('')}</div>`,
opt:r=>top(r)+`<div class="opl">${r.o.map((o,i)=>`<div>${s1(o)}<button class="wd" data-a="pick" data-x="${i}">${o}</button></div>`).join('')}</div>`,
sentw:r=>{const c=x.c(),n=r.w.length;return top(r)+`<div class="slots s${n}">${r.w.map((w,i)=>`<div class="${i<c?'ok':''}">${i<c?w:''}</div>`).join('')}</div><div class="wds">${r.o.map(i=>`<button class="wd" data-a="chip" data-x="${i}" ${i<c?'disabled':''}>${i<n?r.w[i]:r.x[i-n]}</button>`).join('')}</div>`}}}}}
