/* شكل البرنامج: ملف منفصل، تغيّر فيه براحتك من غير ما تلمس index.html */
(()=>{
const add=(tag,props,to=document.head)=>to.appendChild(Object.assign(document.createElement(tag),props));
add('link',{rel:'stylesheet',href:'https://fonts.googleapis.com/css2?family=IBM+Plex+Sans+Arabic:wght@400;500;700&display=swap'});
add('link',{rel:'icon',href:'data:image/svg+xml,'+encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><rect width="64" height="64" rx="10" fill="#1b2d4a"/><path d="M16 14h32v36H16z" fill="none" stroke="#fff" stroke-width="3"/><path d="M16 50 48 14" stroke="#fff" stroke-width="3"/></svg>')});
add('style',{textContent:`
html:root:root{--bg:#f4f5f7;--c:#fff;--t:#1d2430;--l:#d3d8e0;--a:#1b2d4a;--hi:#4a78b5;--side:210px}
@media(prefers-color-scheme:dark){html:root:root{--bg:#12161d;--c:#1b212b;--t:#e7eaf0;--l:#343d4c;--a:#263c60;--hi:#7ba4dc}}
body{font:15px/1.7 'IBM Plex Sans Arabic',system-ui,sans-serif;padding-right:var(--side)}
#nav{position:fixed;top:0;right:0;bottom:0;width:var(--side);flex-direction:column;flex-wrap:nowrap;gap:2px;padding:16px 0;overflow:auto;background:var(--a);z-index:5}
#nav button{width:100%;text-align:right;color:#fff;background:transparent;border:0;border-right:3px solid transparent;border-radius:0;padding:10px 18px;font-weight:500}
#nav button:hover{background:#ffffff14}
#nav button.on{background:#ffffff1f;border-right-color:#fff;color:#fff;font-weight:700}
#nav:empty{display:none}body:has(#nav:empty){padding-right:0}
main{max-width:1100px;margin:auto;padding:24px}
input,select,button{border-radius:6px;min-height:44px}
input:focus,select:focus,button:focus-visible{outline:2px solid var(--hi);outline-offset:1px}
label{font-weight:500}
button.p,label.p{font-weight:700;padding-inline:20px;border:0;border-radius:6px}
button.p:hover,label.p:hover{filter:brightness(1.12)}
.f{gap:14px}
.box{border-radius:8px;padding:16px;border:1px solid var(--l)}
.x{border-radius:6px}th{background:var(--a);color:#fff;font-weight:500}tr:nth-child(even) td{background:#7f8fa814}
.lb{border-radius:4px}#sz{display:block;max-width:260px}
#cambox{display:block;border-radius:8px;border:2px solid var(--a)}
#msg{position:fixed;bottom:16px;left:50%;transform:translateX(-50%);top:auto;width:max-content;max-width:90vw;background:#1d2430;color:#fff;border-radius:6px;padding:10px 20px;z-index:20}
#msg:empty{display:none}
body:has(#nav:empty) main{max-width:600px}
body:has(#nav:empty) button.p{width:100%;min-height:54px;font-size:18px}
@media(max-width:760px){
 body{padding-right:0;padding-bottom:76px}
 #nav{top:auto;left:0;width:auto;flex-direction:row;padding:0 0 env(safe-area-inset-bottom,0px)}
 #nav button{width:auto;flex:none;text-align:center;font-size:13px;min-width:80px;min-height:56px;padding:6px 10px;border-right:0;border-top:3px solid transparent}
 #nav button.on{border-top-color:#fff}
 main{padding:12px}#msg{bottom:84px}}
#splash{position:fixed;inset:0;z-index:50;display:grid;place-content:center;justify-items:center;gap:20px;background:#1b2d4a;color:#fff;font-weight:700;font-size:22px;transition:opacity .3s}
#splash.out{opacity:0;pointer-events:none}
#splash i{display:block;width:160px;height:3px;background:linear-gradient(#fff,#fff) no-repeat #ffffff33;background-size:40% 100%;animation:load 1.2s ease-in-out infinite alternate}
@keyframes load{from{background-position:right}to{background-position:left}}
@media(prefers-reduced-motion:reduce){*{animation:none!important;transition:none!important}}
@media print{#nav,#msg,#splash{display:none}body{padding:0}}
`});
/* شاشة التحميل: بتختفي أول ما البيانات توصل */
const msg=document.getElementById('msg'),loading=()=>msg.textContent.startsWith('جارٍ');
if(loading()){
 const s=add('div',{id:'splash',innerHTML:'<div>مخزن الزجاج</div><i></i>'},document.body);
 const done=()=>{if(loading())return;o.disconnect();setTimeout(()=>{s.classList.add('out');setTimeout(()=>s.remove(),350)},300)};
 const o=new MutationObserver(done);o.observe(msg,{childList:true,characterData:true,subtree:true});
}
})();
/* صوت وهزّة: نغمة للصح ونغمة للغلط */
(()=>{
let ac;
const unlock=()=>{const A=window.AudioContext||window.webkitAudioContext;if(!A)return;ac=ac||new A();if(ac.state!='running')ac.resume()};
['pointerdown','keydown'].forEach(e=>document.addEventListener(e,unlock,true));
/* الجملة اللي بيقولها عند الصح: غيّرها براحتك */
const WORDS='تمام يا مدير';
const speak=text=>{const sp=window.speechSynthesis;if(!sp)return;sp.cancel();
 const u=new SpeechSynthesisUtterance(text);u.lang='ar-EG';
 const v=sp.getVoices().find(v=>v.lang.replace('_','-')=='ar-EG')||sp.getVoices().find(v=>v.lang.startsWith('ar'));if(v)u.voice=v;
 sp.speak(u)};
/* الآيفون لازم أول لمسة علشان يسمح بالكلام */
document.addEventListener('pointerdown',()=>{if(window.speechSynthesis)speechSynthesis.speak(new SpeechSynthesisUtterance(''))},{once:true});
const tone=(freq,start,dur,type)=>{const o=ac.createOscillator(),g=ac.createGain(),t=ac.currentTime+start;
 o.type=type;o.frequency.value=freq;g.gain.setValueAtTime(.3,t);g.gain.setValueAtTime(.3,t+dur-.03);g.gain.linearRampToValueAtTime(0,t+dur);
 o.connect(g).connect(ac.destination);o.start(t);o.stop(t+dur)};
const signal=ok=>{unlock();
 if(ok)setTimeout(()=>speak(WORDS),300);else window.speechSynthesis?.cancel();
 if(ac){if(ok){tone(1200,0,.1,'sine');tone(1800,.12,.15,'sine')}else{tone(220,0,.25,'square');tone(180,.32,.4,'square')}}
 /* بعد هزّة الكاميرا القديمة علشان ما تلغيش دي */
 setTimeout(()=>navigator.vibrate?.(ok?150:[300,100,300]))};
/* أي رسالة مش من دول تعتبر غلط */
const result=()=>{const m=$('msg').textContent;signal(!m||/✅|^المكان:|^امسح المكان اللي هتحط|^هتنقل على|اتنقلت من/.test(m))};

/* الكاميرا ما تعيدش الكود اللي لسه قرأته، إلا لما يبعد عنها 6 ثواني */
let seen='',seenAt=0;
const scan=jobScan;
jobScan=async c=>{seen=c;say('');try{await scan(c)}catch(x){signal(false);throw x}finally{seenAt=Date.now()}result()};

const key=document.onkeydown;
document.onkeydown=async e=>{
 const mine=e.key=='Enter'&&e.target.id=='scan'&&tab!=6&&!busy;
 if(mine)say('');
 await key(e);if(mine)result()};

const click=document.onclick;
document.onclick=async e=>{
 const cut=e.target.closest('button')?.id=='cut'&&!busy;
 await click(e);if(cut)result()};

/* صورة الباركود مش واضحة */
const read=readCode;
readCode=async file=>{const live=file.tagName=='VIDEO';let code;
 try{code=await read(file)}catch(x){if(!live)signal(false);throw x}
 if(live&&code.toUpperCase()==seen&&Date.now()-seenAt<6000){seenAt=Date.now();throw Error('same code')}
 return code};
})();
