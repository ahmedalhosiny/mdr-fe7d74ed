(function(){
var SR=window.SpeechRecognition||window.webkitSpeechRecognition;
function E(){return window.ENG}
function esc(s){return E().esc(s)}
function lev(a,b){var m=[],i,j;for(i=0;i<=a.length;i++)m[i]=[i];for(j=0;j<=b.length;j++)m[0][j]=j;for(i=1;i<=a.length;i++)for(j=1;j<=b.length;j++)m[i][j]=Math.min(m[i-1][j]+1,m[i][j-1]+1,m[i-1][j-1]+(a[i-1]===b[j-1]?0:1));return m[a.length][b.length]}
function toks(s){return String(s).toLowerCase().replace(/[^a-z0-9' ]/g,' ').split(/\s+/).filter(Boolean)}
function score(target,alts){
 var tw=toks(target),best=null;
 alts.forEach(function(a){var hw=toks(a),used=[],hit=tw.map(function(w){for(var k=0;k<hw.length;k++){if(used.indexOf(k)<0&&(hw[k]===w||(w.length>3&&lev(hw[k],w)<=1))){used.push(k);return true}}return false});
  var n=hit.filter(Boolean).length;if(!best||n>best.n)best={n:n,hit:hit,said:a}});
 if(!best)return null;
 var r=best.n/tw.length;return {stars:r>=.85?3:r>=.5?2:1,hit:best.hit,tw:tw,said:best.said}}
function st(){var S=E().S;S.say=S.say||{};return S.say}
function starStr(n){return n?'⭐'.repeat(n)+'☆'.repeat(3-n):'☆☆☆'}
var seq=0;
function card(text,o){o=o||{};var id='sc'+(++seq);var best=st()[text]||0;
 return '<div class="sayc" data-t="'+esc(text)+'" data-key="'+esc(o.key||'')+'" id="'+id+'"><div class="sayt" dir="ltr">'+(o.label?esc(o.label):esc(text))+'</div>'+
 '<div class="sayb"><button class="sb blue" data-a="l"><span class="e">🔊</span>اسمع<small>Listen</small></button><button class="sb teal" data-a="s"><span class="e">🐢</span>ببطء<small>Slow</small></button></div>'+
 '<button class="sb orange wide" data-a="m"><span class="e">🎤</span>قولها!<small>Tap &amp; Say it</small></button>'+
 '<div class="sayr" aria-live="polite"></div><div class="sayst">'+(best?'أحسن نتيجة: '+starStr(best):'')+'</div></div>'}
function say(t,slow,key){
  if(window.CALL&&CALL.say)CALL.say(t,slow?.6:.85,null,slow?'slow':undefined)}
function bind(root){
 root.querySelectorAll('.sayc').forEach(function(c){
  if(c.__b)return;c.__b=1;var t=c.dataset.t,key=c.dataset.key,res=c.querySelector('.sayr'),stt=c.querySelector('.sayst'),rec=null;
  c.querySelector('[data-a=l]').onclick=function(){say(t,false,key)};
  c.querySelector('[data-a=s]').onclick=function(){say(t,true,key)};
  var mb=c.querySelector('[data-a=m]');
  function done(r){mb.classList.remove('rec');mb.firstChild.nextSibling.nodeValue='قولها!';
   if(!r){res.innerHTML='<div class="sayhint">ما سمعتش حاجة. اضغط وقولها تاني 🎤</div>';return}
   var h='<div class="sayw" dir="ltr">'+r.tw.map(function(w,k){return '<span class="'+(r.hit[k]?'ok':'miss')+'">'+esc(w)+'</span>'}).join(' ')+'</div><div class="saystars">'+starStr(r.stars)+'</div><div class="sayhint" dir="ltr">'+esc(r.said)+'</div>'+(r.stars<3?'<div class="sayhint">الكلمات الحمرا محتاجة تعاد 👆</div>':'<div class="sayhint">برافو حمزة! 🎉</div>');
   res.innerHTML=h;window.dispatchEvent(new CustomEvent('sayres',{detail:{text:t,stars:r.stars}}));if(r.stars===3&&window.CONF)CONF.go(60);var S=st();if((S[t]||0)<r.stars){S[t]=r.stars;E().save();stt.textContent='أحسن نتيجة: '+starStr(r.stars)}}
  mb.onclick=function(){
   if(!SR){res.innerHTML='<div class="sayhint">المايك مش شغال هنا. قول الجملة بصوت عالي ثم اضغط:</div><button class="btn alt" data-a="d">✅ قلتها بصوت عالي</button>';res.querySelector('[data-a=d]').onclick=function(){done({stars:3,tw:toks(t),hit:toks(t).map(function(){return true}),said:'(بدون مايك)'})};return}
   if(rec){try{rec.stop()}catch(e){}return}
   try{if(window.speechSynthesis)speechSynthesis.cancel()}catch(e){}
   var alts=[],r=new SR();rec=r;r.lang='en-US';r.interimResults=true;r.maxAlternatives=4;r.continuous=false;
   mb.classList.add('rec');mb.firstChild.nextSibling.nodeValue='بسمعك... 🎧';res.innerHTML='<div class="sayhint">تكلم دلوقتي 👂</div>';
   var tm=setTimeout(function(){try{r.stop()}catch(e){}},9000);
   r.onresult=function(e){alts=[];var l=e.results[e.results.length-1];for(var k=0;k<l.length;k++)alts.push(l[k].transcript)};
   r.onerror=function(e){clearTimeout(tm);rec=null;if(e.error==='not-allowed'||e.error==='service-not-allowed'||e.error==='audio-capture'){mb.classList.remove('rec');mb.firstChild.nextSibling.nodeValue='قولها!';res.innerHTML='<div class="sayhint">المايك مش مسموح. افتح الرابط من Safari واسمح بالمايك.</div>';return}done(null)};
   r.onend=function(){clearTimeout(tm);if(!rec)return;rec=null;done(alts.length?score(t,alts):null)};
   try{r.start()}catch(e){rec=null;done(null)}}})}
window.SAYC={score:score,toks:toks,card:card,bind:bind,stars:starStr,SR:!!SR};
})();
