// ===== الصوت =====
// 1) لو فيه تسجيل في window.REC للجملة، يتشغّل هو. 2) غير كده صوت الجهاز بلهجة البلد. 3) نغمات خفيفة للصح والغلط
window.SND=(()=>{
let on=1,ac=null,src=null,cur=null,seq=0,tt;try{on=+(localStorage.getItem('takhatub-snd')??1)}catch(e){}
const ss=window.speechSynthesis;let vs=[];const load=()=>{try{vs=ss?.getVoices()||[]}catch(e){}};load();try{ss?.addEventListener('voiceschanged',load)}catch(e){}
const n=l=>l.replace('_','-').toLowerCase()
const voice=ly=>{const a=vs.filter(v=>n(v.lang).startsWith('ar')),f=c=>{const x=a.filter(v=>n(v.lang)==c);return x.find(v=>/salma|iman|natural|online/i.test(v.name))||x[0]};return (ly?f('ar-ly')||f('ar-tn'):0)||f('ar-eg')||a[0]}
const stop=()=>{seq++;try{src?.stop()}catch(e){}src=null;try{ss?.cancel()}catch(e){}try{tt?.stop()}catch(e){}if(cur){cur.pause();cur=null}}
// لو الجهاز مافيهوش صوت عربي: صوت Claude (بيشتغل جوه Claude بس)
async function cloud(x,kid,then){const me=seq;try{tt??=window.claude?.use?await claude.use('tts'):null;if(me!=seq)return;if(!tt)throw 0;await tt.speak(x,{rate:.95,voice:kid?'glassy':'buttery'});if(me==seq)then?.()}catch(e){if(me==seq&&!tt){const m=document.getElementById('msg');if(m&&!m.textContent)m.textContent='مفيش صوت عربي على الجهاز ده. جرّب من الموبايل أو من Edge.'}}}
const ctx=()=>{ac=ac||new (window.AudioContext||webkitAudioContext)();ac.resume();return ac}
// صوت السيرفر. الروبوت الصغير: نفس الصوت بس أرفع، ومعاه رعشة خفيفة وصدى معدني قصير، والكلام يفضل واضح
async function live(x,ly,kid,back,then){const me=seq;try{const c=ctx(),b=await c.decodeAudioData((await LIVE.audio(x,kid,ly)).slice(0));if(me!=seq)return;const s=src=c.createBufferSource();s.buffer=b
if(kid){s.playbackRate.value=1.17;const g=c.createGain(),o=c.createOscillator(),m=c.createGain(),d=c.createDelay(.05),w=c.createGain();g.gain.value=.86;o.frequency.value=38;m.gain.value=.14;o.connect(m).connect(g.gain);d.delayTime.value=.011;w.gain.value=.3;s.connect(g).connect(c.destination);g.connect(d).connect(w).connect(c.destination);o.start();s.onended=()=>o.stop()}else s.connect(c.destination)
const oe=s.onended;s.onended=()=>{oe?.();if(me==seq)then?.()};s.start()}catch(e){if(me==seq)back()}}
// صوت ماما الروبوت: نقسم الرد على الجمل المتسجلة. لو جملة واحدة ناقصة نرجع لصوت الجهاز عشان مايبقاش صوتين في رد واحد
const VK=Object.keys(window.VO||{}).sort((a,b)=>b.length-a.length),buf=new Map
const parts=x=>{x=x.replace(/\s+/g,' ').trim();const r=[];while(x){const k=VK.find(k=>x.startsWith(k)&&(x.length==k.length||x[k.length]==' '));if(!k)return 0;r.push(k);x=x.slice(k.length).trim()}return r.length?r:0}
const clip=k=>{const i=VO[k];if(!buf.has(i)){const p=fetch(`voice/m${i}.mp3`).then(r=>{if(!r.ok)throw 0;return r.arrayBuffer()}).then(b=>ctx().decodeAudioData(b));p.catch(()=>buf.delete(i));buf.set(i,p)}return buf.get(i)}
async function mama(ks,back,then){const me=seq;try{const c=ctx(),bs=await Promise.all(ks.map(clip));if(me!=seq)return;const go=i=>{if(me!=seq)return;if(i==bs.length)return then?.();const s=src=c.createBufferSource();s.buffer=bs[i];s.connect(c.destination);s.onended=()=>go(i+1);s.start(c.currentTime+(i?(ks[i-1].endsWith(':')?.12:.3):0))};go(0)}catch(e){if(me==seq)back()}}
function say(text,ly,kid=1,then){if(!on||!text)return 0;stop();const ks=!ly&&!kid&&parts(text);const no=()=>{const m=document.getElementById('msg');if(m)m.textContent='صوت الرد ده لسه بيتجهز.';return 3};if(ks){mama(ks,no,then);return 1}
if(!ly&&!kid&&window.VO&&!window.LIVE?.can(text))return no() /* ماما المصرية مابتتكلمش بصوت الجهاز خالص */;if(window.LIVE?.can(text)){live(text,ly,kid,()=>local(text,ly,kid,then),then);return 1}return local(text,ly,kid,then)}
function local(text,ly,kid,then){if(!ly&&window.VO){const m=document.getElementById('msg');if(m&&!m.textContent)m.textContent='الصوت لسه بيتجهز.';return 3} /* المصري: مفيش صوت جهاز آلي، يا صوت متسجل يا كتابة */
load();const v=voice(ly);if(!ss||!v){cloud(text,kid,then);return 2}
const u=new SpeechSynthesisUtterance(text.replace(/[«»]/g,''));u.voice=v;u.lang=v.lang;u.rate=kid?.95:.92;u.pitch=kid?1.6:1;const me=seq;u.onend=()=>{if(me==seq)then?.()};setTimeout(()=>{if(me==seq)ss.speak(u)},60);return 1}
function note(fs,vol=.09){if(!on)return;try{ctx();let t=ac.currentTime+.01;for(const f of fs){const o=ac.createOscillator(),g=ac.createGain();o.type='sine';o.frequency.value=f;g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(vol,t+.02);g.gain.exponentialRampToValueAtTime(.0008,t+.4);o.connect(g).connect(ac.destination);o.start(t);o.stop(t+.42);t+=.12}}catch(e){}}
return {say,stop,parts,then:(a,ly)=>{const go=i=>{if(i<a.length)say(a[i],ly,1,()=>go(i+1))};go(0)},ok:()=>note([523,659,784]),no:()=>note([294],.05),win:()=>note([523,659,784,1047]),get on(){return on},has:ly=>!!voice(ly),toggle(){on=on?0:1;if(!on)stop();try{localStorage.setItem('takhatub-snd',on)}catch(e){}}}})()
