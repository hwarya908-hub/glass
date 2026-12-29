/* شكل البرنامج: ملف منفصل، تغيّر فيه براحتك من غير ما تلمس index.html */
(()=>{
const add=(tag,props,to=document.head)=>to.appendChild(Object.assign(document.createElement(tag),props));
add('link',{rel:'stylesheet',href:'https://fonts.googleapis.com/css2?family=Cairo:wght@400;600;800&display=swap'});
add('link',{rel:'icon',href:'data:image/svg+xml,'+encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><rect width="64" height="64" rx="14" fill="#0f5e55"/><path d="M16 14h32v36H16z" fill="#bfeee4"/><path d="M18 48 46 16" stroke="#ffc53d" stroke-width="5"/></svg>')});
add('style',{textContent:`
html:root:root{--bg:#edf3f2;--c:#fff;--t:#10262a;--l:#c5d8d5;--a:#0f5e55;--hi:#ffc53d;--side:200px}
@media(prefers-color-scheme:dark){html:root:root{--bg:#0e1b1e;--c:#17292d;--t:#e6f2f0;--l:#2d474c;--a:#157a6d}}
body{font:16px/1.6 Cairo,system-ui,sans-serif;padding-right:var(--side)}
#nav{position:fixed;top:0;right:0;bottom:0;width:var(--side);flex-direction:column;flex-wrap:nowrap;gap:4px;padding:16px 10px;overflow:auto;background:var(--a);z-index:5}
#nav button{width:100%;text-align:right;border-radius:10px;padding:10px 12px;font-weight:600;transition:background .15s}
#nav button:hover{background:#ffffff1f}
#nav button.on{background:var(--hi);color:#10262a}
#nav button::before{display:inline-block;width:1.9em}
#nav [data-t="0"]::before{content:"📥"}#nav [data-t="1"]::before{content:"✂️"}#nav [data-t="2"]::before{content:"📦"}#nav [data-t="3"]::before{content:"🗄️"}
#nav [data-t="4"]::before{content:"🔍"}#nav [data-t="5"]::before{content:"🔁"}#nav [data-t="6"]::before{content:"📋"}#nav [data-t="7"]::before{content:"🚚"}
#nav:empty{display:none}body:has(#nav:empty){padding-right:0}
main{max-width:1100px;margin:auto;padding:20px}
input,select,button{border-radius:10px;min-height:46px}
input:focus,select:focus,button:focus-visible{outline:3px solid var(--hi);outline-offset:1px}
label{font-weight:600}
button.p,label.p{font-weight:800;padding-inline:20px;border:0;border-radius:12px;transition:transform .12s,filter .12s}
button.p:hover,label.p:hover{filter:brightness(1.12)}button.p:active,label.p:active{transform:scale(.96)}
.f{gap:14px}
.box{border-radius:14px;padding:16px}
.x{border-radius:12px}th{background:var(--a);color:#fff}tr:nth-child(even) td{background:#7fb8ad1c}
.lb{border-radius:8px}#sz{display:block;max-width:260px}
#cambox{display:block;border-radius:16px;border:4px solid var(--hi)}
#msg{position:fixed;bottom:16px;left:50%;transform:translateX(-50%);top:auto;width:max-content;max-width:90vw;background:#10262a;color:#fff;border-radius:12px;padding:10px 20px;z-index:20;animation:pop .25s}
#msg:empty{display:none}
#v>*{animation:pop .25s ease-out}
@keyframes pop{from{opacity:0;translate:0 8px}}
body:has(#nav:empty) main{max-width:600px}
body:has(#nav:empty) button.p{width:100%;min-height:56px;font-size:19px}
@media(max-width:760px){
 body{padding-right:0;padding-bottom:84px}
 #nav{top:auto;left:0;width:auto;flex-direction:row;padding:6px 6px calc(6px + env(safe-area-inset-bottom,0px))}
 #nav button{width:auto;flex:none;text-align:center;font-size:12px;min-width:72px;padding:4px}
 #nav button::before{display:block;width:auto;font-size:20px}
 main{padding:12px}#msg{bottom:90px}}
#splash{position:fixed;inset:0;z-index:50;display:grid;place-content:center;justify-items:center;gap:18px;background:#0e2b2a;color:#e6f2f0;font-weight:800;font-size:22px;transition:opacity .4s}
#splash.out{opacity:0;pointer-events:none}
#splash .half{fill:#bfeee4;opacity:.85;animation:split 1.8s ease-in-out infinite}
#splash .b{animation-name:split2}
#splash .score{stroke:var(--hi);stroke-width:3;stroke-dasharray:170;animation:score 1.8s ease-in-out infinite}
@keyframes score{0%{stroke-dashoffset:170}45%,70%{stroke-dashoffset:0}100%{stroke-dashoffset:-170}}
@keyframes split{0%,45%,100%{translate:0}70%{translate:-7px -5px}}
@keyframes split2{0%,45%,100%{translate:0}70%{translate:7px 5px}}
@media(prefers-reduced-motion:reduce){*{animation:none!important;transition:none!important}}
@media print{#nav,#msg,#splash{display:none}body{padding:0}}
`});
/* شاشة التحميل: بتختفي أول ما البيانات توصل */
const msg=document.getElementById('msg'),loading=()=>msg.textContent.startsWith('جارٍ');
if(loading()){
 const s=add('div',{id:'splash',innerHTML:'<svg width="120" height="140" viewBox="0 0 120 140" aria-hidden="true"><path class="half" d="M10 10H100L10 130Z"/><path class="half b" d="M110 10V130H20Z"/><path class="score" d="M108 8 12 132"/></svg><div>مخزن الزجاج</div>'},document.body);
 const done=()=>{if(loading())return;o.disconnect();setTimeout(()=>{s.classList.add('out');setTimeout(()=>s.remove(),450)},600)};
 const o=new MutationObserver(done);o.observe(msg,{childList:true,characterData:true,subtree:true});
}
})();
