(function(){
var AI_URL='https://sam-teacher.masrybadran.workers.dev/',DAILY=150,IDLE=120000;
function dayKey(){var t=new Date();return t.getFullYear()+'-'+(t.getMonth()+1)+'-'+t.getDate()}
function used(){try{var o=JSON.parse(localStorage.getItem('eng_free_cap')||'{}');return o.d===dayKey()?o.n:0}catch(e){return 0}}
function bump(){try{localStorage.setItem('eng_free_cap',JSON.stringify({d:dayKey(),n:used()+1}))}catch(e){}}
function esc(s){return String(s).replace(/[&<>"]/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})}
var SRC=window.SpeechRecognition||window.webkitSpeechRecognition;
function start(el){
 CALL.unlock();
 var st={live:true,hist:[],log:[],rec:null,idle:null,sec:0,tm:null,ab:0};
 function stop(){st.live=false;clearTimeout(st.idle);clearInterval(st.tm);try{speechSynthesis.cancel()}catch(e){}try{st.rec&&st.rec.abort()}catch(e){}}
 window.__callStop=stop;
 function view(mode,note){
  var last=st.log.slice(-3).map(function(m){return '<div class="bub" style="'+(m[0]==='h'?'background:#e8f5e9;direction:ltr;text-align:left':'direction:ltr;text-align:left')+'">'+(m[0]==='h'?'🧒 ':'🧑‍🏫 ')+esc(m[1])+'</div>'}).join('');
  var h='<div class="phone live"><div class="ctop"><span class="tm" id="ftm">'+('0'+Math.floor(st.sec/60)).slice(-2)+':'+('0'+st.sec%60).slice(-2)+'</span><span>Mister Sam 🧑‍🏫</span><span>💬</span></div>';
  h+='<div class="av sm'+(mode==='sam'?' talk':'')+'">🧑‍🏫</div>'+last;
  if(mode==='listen')h+='<div class="micw"><div class="mic pulse">🎤</div><div class="mt">اسأل أي سؤال بالإنجليزي أو قول أي حاجة 👇</div><div class="heard" id="fh"></div></div>';
  if(mode==='sam')h+='<div class="mt">مستر سام بيتكلم... 🔊</div>';
  if(mode==='think')h+='<div class="mt">مستر سام بيفكر... 💭</div>';
  if(note)h+='<div class="fb">'+note+'</div>';
  h+='<div class="acts end"><button class="rd" id="fend" aria-label="إنهاء">✖</button></div></div>';
  el.innerHTML=h;document.getElementById('fend').onclick=function(){finish('bye')}}
 function finish(why){
  var wasLive=st.live;stop();
  var msg=why==='tired'?'Sam is tired now. See you tomorrow, Hamza! Bye!':why==='idle'?'I am here when you want to talk again. Bye, Hamza!':'Bye, Hamza! See you soon!';
  el.innerHTML='<div class="phone end"><div class="av">🧑‍🏫</div><div class="nm">'+(why==='tired'?'مستر سام تعب النهاردة 😴 نكمل بكرة':'انتهى الكلام')+'</div><div class="st">⏱ '+('0'+Math.floor(st.sec/60)).slice(-2)+':'+('0'+st.sec%60).slice(-2)+'</div><button class="btn" id="fagain">💬 نتكلم تاني</button><a class="btn alt" style="margin-top:10px" href="#/">🏠 الرئيسية</a></div>';
  document.getElementById('fagain').onclick=function(){start(el)};
  if(wasLive||why==='tired')CALL.tts(msg,.72)}
 function arm(){clearTimeout(st.idle);st.idle=setTimeout(function(){if(st.live)finish('idle')},IDLE)}
 function sam(text,then){view('sam');st.log.push(['s',text]);view('sam');CALL.tts(text,.75,function(){if(st.live)setTimeout(then,600)})}
 function listen(){
  if(!st.live)return;view('listen');arm();
  var r=new SRC();st.rec=r;r.lang='en-US';r.interimResults=true;r.maxAlternatives=1;r.continuous=false;
  var heard='',got=false,timer=setTimeout(function(){try{r.stop()}catch(e){}},12000);
  r.onresult=function(e){st.ab=0;heard=e.results[e.results.length-1][0].transcript;var d=document.getElementById('fh');if(d)d.textContent='"'+heard+'"'};
  r.onerror=function(e){clearTimeout(timer);got=true;
   if(e.error==='not-allowed'||e.error==='service-not-allowed'||e.error==='audio-capture'){view('',  'المايك مش شغال. افتح الرابط في Safari واسمح بالمايك.');return}
   if(e.error==='aborted'||e.error==='no-speech'){st.ab++;if(st.ab<=3&&st.live){setTimeout(listen,500)}return}
   if(st.live)setTimeout(listen,700)};
  r.onend=function(){clearTimeout(timer);if(got||!st.live)return;got=true;
   if(!heard){st.ab++;if(st.ab<=6)return listen();return}
   st.ab=0;handle(heard)};
  try{speechSynthesis.cancel()}catch(e){}try{r.start()}catch(e){view('','المايك مش شغال هنا.')}}
 function handle(said){
  if(!st.live)return;clearTimeout(st.idle);
  if(/^\s*(bye|goodbye|stop|end)\b/i.test(said))return finish('bye');
  if(used()>=DAILY)return finish('tired');
  st.log.push(['h',said]);view('think');bump();
  var done=false,fin=function(rep){if(done)return;done=true;if(!st.live)return;
   rep=rep||'I did not catch that. Can you say it again?';
   st.hist.push(said);st.hist.push(rep);if(st.hist.length>6)st.hist=st.hist.slice(-6);
   sam(rep,listen)};
  var ac=window.AbortController?new AbortController():null;setTimeout(function(){fin(null);try{ac&&ac.abort()}catch(e){}},6000);
  fetch(AI_URL,{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify({mode:'free',said:said,hist:st.hist}),signal:ac?ac.signal:undefined})
   .then(function(r){return r.json()}).then(function(j){fin(j&&j.ok&&j.reply?j.reply:null)}).catch(function(){fin(null)})}
 function intro(){
  el.innerHTML='<div class="phone ring"><div class="av">🧑‍🏫</div><div class="nm">كلام حر مع مستر سام</div><div class="st">اسأله أي سؤال، هو معاك طول ما تحب 💬</div><div class="acts"><button class="gr" id="fgo">🎤</button></div><p class="hintl">'+(SRC?'اضغط وتكلم بالإنجليزي. افتحه في Safari.':'المتصفح ده ما يدعمش المايك.')+'</p></div>';
  document.getElementById('fgo').onclick=function(){CALL.unlock();st.tm=setInterval(function(){st.sec++;var t=document.getElementById('ftm');if(t)t.textContent=('0'+Math.floor(st.sec/60)).slice(-2)+':'+('0'+st.sec%60).slice(-2)},1000);
   if(!SRC){el.innerHTML='<div class="card"><p>المتصفح ده ما يدعمش المايك. افتح الرابط في Safari على الآيفون.</p></div>';return}
   sam('Hello, Hamza! It is me, Mister Sam! What do you want to talk about?',listen)}}
 intro()}
window.FREE={start:start};
})();
