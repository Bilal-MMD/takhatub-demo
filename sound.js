// ===== الصوت =====
// 1) لو فيه تسجيل في window.REC للجملة، يتشغّل هو. 2) غير كده صوت الجهاز بلهجة البلد. 3) نغمات خفيفة للصح والغلط
window.SND=(()=>{
let on=1,ac=null,cur=null,seq=0,tt;try{on=+(localStorage.getItem('takhatub-snd')??1)}catch(e){}
const ss=window.speechSynthesis;let vs=[];const load=()=>{try{vs=ss?.getVoices()||[]}catch(e){}};load();try{ss?.addEventListener('voiceschanged',load)}catch(e){}
const n=l=>l.replace('_','-').toLowerCase()
const voice=ly=>{const a=vs.filter(v=>n(v.lang).startsWith('ar')),f=c=>{const x=a.filter(v=>n(v.lang)==c);return x.find(v=>/salma|iman|natural|online/i.test(v.name))||x[0]};return (ly?f('ar-ly')||f('ar-tn'):0)||f('ar-eg')||a[0]}
const stop=()=>{seq++;try{ss?.cancel()}catch(e){}try{tt?.stop()}catch(e){}if(cur){cur.pause();cur=null}}
// لو الجهاز مافيهوش صوت عربي: صوت Claude (بيشتغل جوه Claude بس)
async function cloud(x){const me=seq;try{tt??=window.claude?.use?await claude.use('tts'):null;if(me!=seq)return;if(!tt)throw 0;await tt.speak(x,{rate:.9})}catch(e){if(me==seq&&!tt){const m=document.getElementById('msg');if(m&&!m.textContent)m.textContent='مفيش صوت عربي على الجهاز ده. جرّب من الموبايل أو من Edge.'}}}
function say(text,ly,kid=1){if(!on||!text)return 0;stop();const r=window.REC?.[ly?'ly':'eg']?.[text]
if(r){cur=new Audio(r);cur.play().catch(()=>{});return 1}
load();const v=voice(ly);if(!ss||!v){cloud(text);return 2}
const u=new SpeechSynthesisUtterance(text.replace(/[«»]/g,''));u.voice=v;u.lang=v.lang;u.rate=.88;u.pitch=kid?1.25:1;const me=seq;setTimeout(()=>{if(me==seq)ss.speak(u)},60);return 1}
function note(fs,vol=.09){if(!on)return;try{ac=ac||new (window.AudioContext||webkitAudioContext)();ac.resume();let t=ac.currentTime+.01;for(const f of fs){const o=ac.createOscillator(),g=ac.createGain();o.type='sine';o.frequency.value=f;g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(vol,t+.02);g.gain.exponentialRampToValueAtTime(.0008,t+.4);o.connect(g).connect(ac.destination);o.start(t);o.stop(t+.42);t+=.12}}catch(e){}}
return {say,stop,ok:()=>note([523,659,784]),no:()=>note([294],.05),win:()=>note([523,659,784,1047]),get on(){return on},has:ly=>!!voice(ly),toggle(){on=on?0:1;if(!on)stop();try{localStorage.setItem('takhatub-snd',on)}catch(e){}}}})()
