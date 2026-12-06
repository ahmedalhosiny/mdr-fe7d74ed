(function(){
var E={get S(){return window.ENG.S},save:function(){window.ENG.save()},esc:function(s){return window.ENG.esc(s)}},W=window.DATA.weeks;
// Sam's scripted calls: say = Sam's line, ans = model answer, ar = Arabic hint, open = any short reply is fine
var CALLS=[
 [{t:'نتعرف',turns:[
  {say:'Hello, Hamza! It is me, Mister Sam!',ans:'Hello, Mister Sam!',ar:'قول: Hello, Mister Sam',kw:['hello','hi','hey'],any:1},
  {say:'What is your name?',ans:'My name is Hamza.',ar:'قول اسمك: My name is Hamza',kw:['name','hamza']},
  {say:'How old are you?',ans:'I am seven years old.',ar:'قول عمرك: I am seven years old',kw:['seven','7','years','old']},
  {say:'How are you today?',ans:'I am happy today.',ar:'قول: I am happy today',kw:['happy']},
  {say:'Great! Are you tired?',ans:'No, I am not tired.',ar:'قول: No, I am not tired',kw:['no','not','tired']},
  {say:'Nice to meet you! Goodbye, Hamza!',ans:'Goodbye! See you!',ar:'قول: Goodbye',kw:['goodbye','bye','see','you']}]},
  {t:'كيف حالك',turns:[
  {say:'Hi Hamza! How are you today?',ans:'I am happy today.',ar:'قول: I am happy today',kw:['happy']},
  {say:'Wonderful! Are you tired?',ans:'No, I am not tired.',ar:'قول: No, I am not tired',kw:['no','not','tired']},
  {say:'How old are you?',ans:'I am seven years old.',ar:'قول: I am seven years old',kw:['seven','7','years','old']},
  {say:'Good job! Goodbye!',ans:'Goodbye! See you!',ar:'قول: Goodbye',kw:['goodbye','bye','see','you']}]}],
 [{t:'على الغدا',turns:[
  {say:'Hello Hamza! Are you hungry?',ans:'Yes, I am hungry.',ar:'قول: Yes, I am hungry',kw:['yes','hungry']},
  {say:'Do you want rice or pasta?',ans:'I want rice, please.',ar:'قول: I want rice, please',kw:['rice','want','please','pasta']},
  {say:'Here you are.',ans:'Thank you very much!',ar:'قول: Thank you very much',kw:['thank','you']},
  {say:'Are you thirsty?',ans:'Yes, I am thirsty. I want water, please.',ar:'قول: I want water, please',kw:['thirsty','water','want','please']},
  {say:'Do you like fish?',ans:'No, I do not like fish.',ar:'قول: I do not like fish',kw:['not','fish','like']},
  {say:'OK! Goodbye, Hamza!',ans:'Goodbye!',ar:'قول: Goodbye',kw:['goodbye','bye','see'],any:1}]},
  {t:'المطعم',turns:[
  {say:'Hello! What do you want?',ans:'I want orange juice, please.',ar:'قول: I want juice, please',kw:['juice','want','please']},
  {say:'Orange or apple?',ans:'I want an apple, please.',ar:'قول: I want an apple, please',kw:['apple','orange','want','please']},
  {say:'Here you are.',ans:'Thank you very much!',ar:'قول: Thank you very much',kw:['thank','you']},
  {say:'Do you like it?',ans:'Yes, I like it very much!',ar:'قول: Yes, I like it very much',kw:['yes','like','it']},
  {say:'Great! Goodbye!',ans:'Goodbye!',ar:'قول: Goodbye',kw:['goodbye','bye'],any:1}]}],
 [{t:'صندوق الألعاب',turns:[
  {say:'Hi Hamza! Look! What is this?',ans:'It is a blue car.',ar:'قول: It is a blue car',kw:['car','ball','it']},
  {say:'What color is it?',ans:'The car is blue.',ar:'قول لونها: The car is blue',kw:['blue','red','green','yellow','color']},
  {say:'Let us play!',ans:'Yes! My turn!',ar:'قول: Yes! My turn',kw:['yes','my','turn']},
  {say:'Okay, your turn!',ans:'Can I have the ball, please?',ar:'قول: Can I have the ball, please',kw:['can','have','ball','please']},
  {say:'Yes, here you are.',ans:'Thank you very much!',ar:'قول: Thank you very much',kw:['thank','you']},
  {say:'Great playing! Goodbye!',ans:'Goodbye!',ar:'قول: Goodbye',kw:['goodbye','bye'],any:1}]},
  {t:'نتبادل اللعبة',turns:[
  {say:'Hello Hamza! What do you want to play with?',ans:'Can I have the ball, please?',ar:'قول: Can I have the ball, please',kw:['can','have','ball','please']},
  {say:'Yes, here you are.',ans:'Thank you very much!',ar:'قول: Thank you very much',kw:['thank','you']},
  {say:'Now, my turn?',ans:'OK. Your turn!',ar:'قول: OK. Your turn',kw:['ok','okay','your','turn']},
  {say:'Thank you! Let us play!',ans:'Yes! Let us play!',ar:'قول: Let us play',kw:['play','let','us','yes']},
  {say:'That was fun. Goodbye!',ans:'Goodbye!',ar:'قول: Goodbye',kw:['goodbye','bye'],any:1}]}],
 [{t:'عن عيلتي',turns:[
  {say:'Hello Hamza! Who is this? Is it your brother?',ans:'This is my brother.',ar:'قول: This is my brother',kw:['brother','sister','this','my']},
  {say:'What is his name?',ans:'His name is Ali.',ar:'قول اسمه (أي اسم): His name is ...',kw:['name','his'],any:1},
  {say:'Do you love him?',ans:'Yes, I love him!',ar:'قول: Yes, I love him',kw:['yes','love','him']},
  {say:'That is nice! Do you have a sister?',ans:'Yes, I have a sister.',ar:'قول: Yes, I have a sister',kw:['have','sister','brother']},
  {say:'Wonderful! Goodbye, Hamza!',ans:'Goodbye! I love you!',ar:'قول: Goodbye',kw:['goodbye','bye','love'],any:1}]},
  {t:'يومي',turns:[
  {say:'Hi Hamza! What do you do in the morning?',ans:'I eat breakfast in the morning.',ar:'قول: I eat breakfast in the morning',kw:['eat','breakfast']},
  {say:'Then?',ans:'I go to school.',ar:'قول: I go to school',kw:['go','school']},
  {say:'And at night?',ans:'I sleep at night.',ar:'قول: I sleep at night',kw:['sleep']},
  {say:'Great! Do you love your family?',ans:'Yes, I love my family!',ar:'قول: Yes, I love my family',kw:['love','yes','you','family']},
  {say:'Good job! Goodbye!',ans:'Goodbye!',ar:'قول: Goodbye',kw:['goodbye','bye'],any:1}]}]
];
var PRAISE=['Great job!','Very good!','Well done, Hamza!','Excellent!','Super!'];
var SR=window.SpeechRecognition||window.webkitSpeechRecognition;
var TTS=!!window.speechSynthesis;
var voice=null;
function pickVoice(){if(!TTS)return;var vs=speechSynthesis.getVoices()||[];var en=vs.filter(function(v){return /^en[-_](US|GB)/i.test(v.lang)});
 var pref=['Samantha','Daniel','Google US English','Google UK English','Karen','Alex'];for(var i=0;i<pref.length;i++){for(var j=0;j<en.length;j++){if(en[j].name.indexOf(pref[i])>=0){voice=en[j];return}}}
 voice=en[0]||vs.filter(function(v){return /^en/i.test(v.lang)})[0]||null}
if(TTS){pickVoice();speechSynthesis.onvoiceschanged=pickVoice}
var AV={n:{},s:{}},cp=null;
try{var xr=new XMLHttpRequest();xr.open('GET','a/c/avail.json?'+Date.now(),false);xr.send();if(xr.status===200)AV=JSON.parse(xr.responseText)}catch(e){}
function tts(text,rate,done){
 var fin=false,f=function(){if(fin)return;fin=true;clearTimeout(tm);done&&done()};
 var tm=setTimeout(f,Math.max(4500,text.length*190/(rate||.7)));
 if(!TTS){setTimeout(f,900);return}
 try{speechSynthesis.cancel();var u=new SpeechSynthesisUtterance(text);u.lang=(voice&&voice.lang)||'en-US';if(voice)u.voice=voice;u.rate=rate||.7;u.pitch=1.1;u.onend=f;u.onerror=f;speechSynthesis.speak(u)}catch(e){f()}}
function say(text,rate,done,mode){
 var id=(mode==='slow'?AV.s:AV.n)[text];
 if(!id)return tts(text,mode==='slow'?Math.min(rate||.6,.6):(rate||.72),done);
 var fin=false,f=function(){if(fin)return;fin=true;done&&done()};
 try{var A=getAudio();A.onended=f;A.onerror=function(){if(!fin){fin=true;tts(text,rate,done)}};A.src='a/c/'+id+'.mp3';var p=A.play();setTimeout(function(){if(!fin&&A.paused&&A.currentTime===0){fin=true;tts(text,rate,done)}},4000);if(p&&p.catch)p.catch(function(){if(!fin){fin=true;tts(text,rate,done)}})}catch(e){tts(text,rate,done)}}
function getAudio(){if(!cp)cp=new Audio();return cp}
function unlockAudio(){try{var A=getAudio();A.src='data:audio/wav;base64,UklGRiQAAABXQVZFZm10IBAAAAABAAEAQB8AAEAfAAABAAgAZGF0YQAAAAA=';var p=A.play();if(p&&p.catch)p.catch(function(){})}catch(e){}}
function chain(items,done){var k=0;(function nx(){if(k>=items.length)return done&&done();var it=items[k++];say(it[0],it[1],function(){setTimeout(nx,350)},it[2])})()}
function lev(a,b){var m=[],i,j;for(i=0;i<=a.length;i++){m[i]=[i]}for(j=0;j<=b.length;j++)m[0][j]=j;for(i=1;i<=a.length;i++)for(j=1;j<=b.length;j++)m[i][j]=Math.min(m[i-1][j]+1,m[i][j-1]+1,m[i-1][j-1]+(a[i-1]===b[j-1]?0:1));return m[a.length][b.length]}
function words(s){return String(s).toLowerCase().replace(/[^a-z0-9\u0600-\u06ff ]/g,' ').split(/\s+/).filter(Boolean)}
function judge(turn,heard){
 var hw=[];heard.forEach(function(h){hw=hw.concat(words(h))});if(!hw.length)return false;
 if(turn.any)return turn.kw.some(function(k){return hw.some(function(w){return w===k||(k.length>3&&lev(w,k)<=1)})})||(turn.kw.indexOf('name')>=0&&hw.length>=2);
 var hit=0;turn.kw.forEach(function(k){if(hw.some(function(w){return w===k||(k.length>3&&lev(w,k)<=(k.length>5?2:1))}))hit++});
 return hit>=Math.max(1,Math.ceil(turn.kw.length/2))}
function ring(on){
 if(!on){clearInterval(ring.t);return}
 try{var C=window.AudioContext||window.webkitAudioContext;ring.c=ring.c||new C();var c=ring.c;var b=function(){var o=c.createOscillator(),g=c.createGain();o.frequency.value=480;g.gain.value=.08;o.connect(g);g.connect(c.destination);o.start();o.stop(c.currentTime+.4)};b();ring.t=setInterval(b,1400)}catch(e){}}
function start(el,w,ci){unlockAudio();
 var call=CALLS[w][ci],turns=call.turns,wk=W[w],E_=E;
 var state={i:0,stars:0,res:[],mic:!!SR,sec:0,tm:null,rec:null,live:true,tries:0};
 function esc(s){return E.esc(s)}
 function stop(){state.live=false;clearInterval(state.tm);ring(false);try{speechSynthesis.cancel()}catch(e){}try{state.rec&&state.rec.abort()}catch(e){}}
 window.__callStop=stop;
 function incoming(){
  el.innerHTML='<div class="phone ring"><div class="av">🧑‍🏫</div><div class="nm">Mister Sam</div><div class="st">مكالمة واردة... 📞</div><div class="sm2">'+esc(call.t)+' · أسبوع '+wk.n+'</div>'+
  '<div class="acts"><button class="rd" id="dec">✖</button><button class="gr" id="ans">📞</button></div><p class="hintl">'+(SR?'اضغط الأخضر وتكلم مع مستر سام. محتاج مايك.':'المتصفح ده ما يدعمش المايك: هتكلمه وتختار بالأزرار.')+'</p></div>';
  ring(true);
  document.getElementById('dec').onclick=function(){stop();location.hash='#/call'};
  document.getElementById('ans').onclick=function(){unlockAudio();ring(false);state.live=true;begin()}}
 function top(){return '<div class="ctop"><span class="tm" id="tm">'+('0'+Math.floor(state.sec/60)).slice(-2)+':'+('0'+state.sec%60).slice(-2)+'</span><span>Mister Sam 🧑‍🏫</span><span>⭐ '+state.stars+'</span></div>'}
  function begin(){
  state.tm=setInterval(function(){state.sec++;var t=document.getElementById('tm');if(t)t.textContent=('0'+Math.floor(state.sec/60)).slice(-2)+':'+('0'+state.sec%60).slice(-2)},1000);
  turn()}
 function render(mode,extra){
  var t=turns[state.i];
  var h='<div class="phone live">'+top()+'<div class="prog">'+turns.map(function(_,k){return '<i class="'+(k<state.i?'d':k===state.i?'c':'')+'"></i>'}).join('')+'</div>';
  h+='<div class="av sm'+(mode==='sam'?' talk':'')+'">🧑‍🏫</div><div class="bub">'+esc(t.say)+'</div>';
  if(mode==='listen')h+='<div class="micw"><div class="mic pulse">🎤</div><div class="mt">دورك يا حمزة! تكلم 👇</div><div class="hnt">'+esc(t.ar)+'</div><div class="heard" id="heard"></div></div>';
  if(mode==='sam')h+='<div class="mt">مستر سام بيتكلم... 🔊</div>';
  if(mode==='manual')h+='<div class="micw"><div class="mt">قول الجملة بصوت عالي 👇</div><div class="model">'+esc(t.ans)+'</div><div class="hnt">'+esc(t.ar)+'</div><button class="btn alt" id="rep">🔊 اسمعها</button><div class="row" style="margin-top:8px"><button class="btn" id="ok">قلتها ✅</button><button class="btn alt" id="skip">بعدين ⏭</button></div></div>';
  if(extra)h+='<div class="fb">'+extra+'</div>';
  h+='<div class="acts end"><button class="rd" id="end" aria-label="إنهاء">✖</button>'+(SR&&mode==='listen'?'<button class="lnk" id="said">قلتها ✅ (لو الجهاز ما سمع)</button>':'')+(SR&&mode!=='manual'?'<button class="lnk" id="nomic">بدون مايك</button>':'')+'</div></div>';
  el.innerHTML=h;
  document.getElementById('end').onclick=function(){finish(true)};
  var nm=document.getElementById('nomic');if(nm)nm.onclick=function(){state.mic=false;try{state.rec&&state.rec.abort()}catch(e){}turn(true)};
  var sd=document.getElementById('said');if(sd)sd.onclick=function(){try{state.rec&&state.rec.abort()}catch(e){}pass(true)};
  if(mode==='manual'){document.getElementById('rep').onclick=function(){say(t.ans,.6,null,'slow')};document.getElementById('ok').onclick=function(){pass(true)};document.getElementById('skip').onclick=function(){fail(true)}}}
 var AI_URL='https://sam-teacher.masrybadran.workers.dev/';
 function askAI(t,said,cb){
  var done=false,fin=function(v){if(!done){done=true;cb(v)}};
  try{var ac=window.AbortController?new AbortController():null;setTimeout(function(){fin(null);try{ac&&ac.abort()}catch(e){}},2800);
  fetch(AI_URL,{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify({said:said,question:t.say,topic:'greetings',turn:state.i,model:t.ans}),signal:ac?ac.signal:undefined})
  .then(function(r){return r.json()}).then(function(j){fin(j&&j.ok&&j.reply&&!/go back to our lesson/i.test(j.reply)?j.reply:null)}).catch(function(){fin(null)})}catch(e){fin(null)}}
 function turn(noSay){
  if(!state.live)return;if(state.i>=turns.length)return finish(false);
  state.tries=0;var t=turns[state.i];
  render('sam');
  say(t.say,.72,function(){if(!state.live)return;setTimeout(function(){state.mic?listen():manualMode()},800)})}
 function manualMode(){render('manual')}
 function listen(){
  if(!state.live)return;var t=turns[state.i];render('listen');
  var r=new SR();state.rec=r;r.lang='en-US';r.interimResults=true;r.maxAlternatives=4;r.continuous=false;
  var heard=[],got=false,idx=state.i,timer=setTimeout(function(){try{r.stop()}catch(e){}},11000);
  r.onresult=function(e){state.ab=0;heard=[];var last=e.results[e.results.length-1];for(var k=0;k<last.length;k++)heard.push(last[k].transcript);
   var hd=document.getElementById('heard');if(hd)hd.textContent='"'+heard[0]+'"'};
  r.onerror=function(e){clearTimeout(timer);if(idx!==state.i)return;got=true;
   if(e.error==='not-allowed'||e.error==='service-not-allowed'||e.error==='audio-capture'||e.error==='language-not-supported'){state.mic=false;render('manual','المايك مش شغال هنا، كملنا بالأزرار.');setTimeout(function(){},0);return}
   if(e.error==='aborted'){state.ab=(state.ab||0)+1;if(state.ab<=2){setTimeout(function(){if(state.live&&idx===state.i)listen()},900);return}state.mic=false;render('manual','المايك ما اشتغلش، كملنا بالأزرار.');return}fail()};
  r.onend=function(){clearTimeout(timer);if(got||idx!==state.i||!state.live)return;got=true;if(judge(t,heard)){if(t.any&&heard[0]&&!/goodbye|bye/i.test(t.say+t.ans)){render('sam');askAI(t,heard[0],function(rep){if(idx!==state.i||!state.live)return;pass(false,rep)})}else pass()}else fail()};
  try{speechSynthesis.cancel()}catch(e){}try{r.start()}catch(e){state.mic=false;render('manual')}}
 function pass(manual,rep){
  var t=turns[state.i];state.stars++;state.res.push({s:t.ans,ok:1});
  var p=rep||PRAISE[state.i%PRAISE.length];render('sam','<b>'+esc(p)+' ⭐</b>');
  setTimeout(function(){if(!state.live)return;say(p,rep?.78:.8,function(){state.i++;setTimeout(turn,900)})},900)}
 function fail(manual){
  var t=turns[state.i];state.tries++;
  if(!manual&&state.tries<2&&state.mic){render('sam','قريب! اسمع وقلّدني 👂');setTimeout(function(){if(!state.live)return;chain([['Try again.',.72],[t.ans,.6,'slow']],function(){setTimeout(listen,700)})},800);return}
  state.res.push({s:t.ans,ok:0});
  render('sam','ولا يهمك! اسمعها: <b dir="ltr">'+esc(t.ans)+'</b>');
  setTimeout(function(){if(!state.live)return;chain([['That is okay. Listen.',.72],[t.ans,.6,'slow']],function(){state.i++;setTimeout(turn,900)})},800)}
 function finish(early){
  stop();var tot=turns.length,ok=state.stars,best='c'+w+'_'+ci;
  if(!early||state.res.length){E.S.calls=E.S.calls||{};var o=E.S.calls[best]||{n:0,best:0};o.n++;o.best=Math.max(o.best,ok);o.of=tot;E.S.calls[best]=o;E.S.days[(function(){var t=new Date();return t.getFullYear()+'-'+(t.getMonth()+1)+'-'+t.getDate()})()]=1;E.save()}
  var h='<div class="phone end"><div class="av">🧑‍🏫</div><div class="nm">انتهت المكالمة</div><div class="st">⏱ '+('0'+Math.floor(state.sec/60)).slice(-2)+':'+('0'+state.sec%60).slice(-2)+'</div><div class="score">'+ok+' من '+tot+'</div><div class="stars">'+'⭐'.repeat(ok)+'☆'.repeat(tot-ok)+'</div>';
  h+='<p class="big" style="text-align:center">'+(early&&!state.res.length?'قفلت بدري، ولا يهمك.':ok===tot?'ممتاز يا حمزة! كل الجمل صح!':ok>=Math.ceil(tot*.6)?'شاطر! كمل كده.':'بكرة نعيدها ونتحسن.')+'</p><div class="card" style="text-align:start"><h3>الجمل</h3>'+(state.res.length?state.res.map(function(r){return '<div class="rs">'+(r.ok?'✅':'🔁')+' <bdi dir="ltr">'+esc(r.s)+'</bdi></div>'}).join(''):'<p class="sm">لم تكتمل أي جملة.</p>')+'</div>';
  h+='<button class="btn" id="again">📞 اتصل تاني</button><a class="btn alt" style="margin-top:10px" href="#/">🏠 الرئيسية</a></div>';
  el.innerHTML=h;document.getElementById('again').onclick=function(){start(el,w,ci)};
  if(!early)say('Goodbye, Hamza! See you!',.72)}
 incoming()}
window.CALL={unlock:unlockAudio,tts:tts,SR:SR,say:say,CALLS:CALLS,start:start,supports:{sr:!!SR,tts:TTS}};
})();
