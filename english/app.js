(function(){
var D=window.DATA, W=D.weeks, VER=document.getElementById('ver').textContent;
var KEY='eng_hamza_v1';
function load(){try{return JSON.parse(localStorage.getItem(KEY))||{}}catch(e){return {}}}
var S=load(); S.done=S.done||{}; S.quiz=S.quiz||{}; S.days=S.days||{};
function save(){try{localStorage.setItem(KEY,JSON.stringify(S))}catch(e){}}
var $=function(s){return document.querySelector(s)}, app=$('#app');

function esc(s){return String(s).replace(/[&<>"]/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})}
window.ENG={get S(){return S},save:function(){save()},esc:esc};
function idx(w,d){return w*6+d}
function nextDay(){for(var i=0;i<24;i++){if(!S.done[i])return i}return 23}
function today(){var t=new Date();return t.getFullYear()+'-'+(t.getMonth()+1)+'-'+t.getDate()}
function streak(){var ds=Object.keys(S.days).sort(function(a,b){return new Date(a)-new Date(b)});if(!ds.length)return 0;var n=0,t=new Date();t.setHours(12,0,0,0);
 if(!S.days[today()]){t.setDate(t.getDate()-1)}
 while(true){var k=t.getFullYear()+'-'+(t.getMonth()+1)+'-'+t.getDate();if(S.days[k]){n++;t.setDate(t.getDate()-1)}else break}return n}
function doneCount(){return Object.keys(S.done).length}
function stars(){var s=0;for(var k in S.quiz)s+=S.quiz[k];return s}
// audio
var player=null,curKey='';
var listeners=[];
function emit(k){curKey=k;listeners.forEach(function(f){f(k)})}
function play(key,onErr){
 if(curKey===key){AUD.stop();emit('');return}
 emit(key);AUD.play('a/'+key+'.mp3',{onend:function(){emit('')},onerr:function(){emit('');onErr&&onErr('ما اشتغل الصوت. اتأكد إن الجوال مش على الصامت وارفع الصوت، وبعدين اضغط تاني.')}})}
function stopAudio(){AUD.stop();emit('');}
function bindPhrases(root){
 root.querySelectorAll('[data-k]').forEach(function(b){
  b.addEventListener('click',function(){var m=root.querySelector('#msg-'+b.dataset.id);if(m)m.textContent='';play(b.dataset.k,function(t){if(m)m.textContent=t})})});
 var f=function(k){root.querySelectorAll('[data-k]').forEach(function(b){b.classList.toggle('play',b.dataset.k===k);var sp=b.querySelector('.sp');if(sp)sp.textContent=b.dataset.k===k?'⏸':'🔊'})};
 listeners=[f];}
// views
function setTab(t){document.querySelectorAll('#tabs a').forEach(function(a){a.classList.toggle('on',a.dataset.t===t)})}
function home(){
 setTab('home');var n=nextDay(),w=Math.floor(n/6),d=n%6,wk=W[w],di=D.dayInfo[d];
 var all=doneCount(),pct=Math.round(all/24*100),fin=all>=24;
 var h='<div class="owlhero"><img class="oimg" src="icons/owl.jpg" alt="المستر البومة" width="150" height="150"><br><div class="obub">'+(streak()>1?'أهلاً حمزة! '+streak()+' أيام ورا بعض، برافو! ':'أهلاً حمزة! ')+'جاهز نتكلم إنجليزي النهاردة؟ 🦉</div></div><div class="stats"><div class="stat"><b>'+streak()+'🔥</b><span>أيام متتالية</span></div><div class="stat"><b>'+all+'/24</b><span>دروس خلصت</span></div><div class="stat"><b>'+stars()+'⭐</b><span>نجوم الاختبار</span></div></div>';
 h+='<div class="bar"><i style="width:'+pct+'%"></i></div>';
 h+='<div class="hero c'+wk.n+'" style="margin-top:14px"><span class="ico">'+di.icon+'</span><div><div class="n">'+(fin?'خلصت الأربع أسابيع! 🎉':'درس اليوم · أسبوع '+wk.n+' · يوم '+(d+1))+'</div><div class="t">'+di.t+'</div><div class="s">'+esc(wk.title)+'</div></div></div>';
 h+='<p class="sm" style="margin:0 4px 10px">'+esc(di.x)+'</p>';
 h+='<div class="tiles"><a class="tile b" href="#/day/'+w+'/'+d+'"><span class="e">📘</span>درس اليوم<small>Today</small></a><a class="tile t" href="#/call/'+w+'/'+(d<3?0:1)+'"><span class="e">📞</span>كلّم مستر سام<small>Talk</small></a><a class="tile o" href="#/plan"><span class="e">📅</span>الأسابيع<small>Weeks</small></a><a class="tile n" href="#/level/2"><span class="e">🏆</span>المستويات<small>Levels</small></a></div>';
 h+='<a class="btn go" href="#/day/'+w+'/'+d+'">'+(fin?'راجع آخر درس ◀':'ابدأ درس اليوم ◀')+'</a>';
 if(S.days[today()]&&!fin)h+='<p class="sm" style="text-align:center;margin-top:10px">🎉 خلصتوا درس اليوم. الدرس اللي فوق هو التالي، كملوا بكرة.</p>';

 h+=LVUI.homeCard();
 h+='<div class="card" style="margin-top:18px"><h3>⏱ كل يوم ١٠ دقايق</h3><p class="sm">ابدأوا بجملة التحية، راجعوا، ٣ جمل جديدة، حوار، وختام. اضغط ابدأ وكل شيء قدامك.</p></div>';
 h+='<div class="card"><h3>🎯 هدف الأسبوع '+wk.n+'</h3><p>'+esc(wk.goal)+'</p></div>';
 app.innerHTML=h;listeners=[];if(window.EXTRA)EXTRA.homeExtras()}
function plan(){
 setTab('plan');var n=nextDay(),h='';
 for(var w=0;w<4;w++){var wk=W[w];h+='<div class="card wk c'+wk.n+'"><h4>'+D.icons[w]+' أسبوع '+wk.n+' · <bdi dir="ltr">'+esc(wk.title)+'</bdi></h4><div class="sm">'+esc(wk.goal)+'</div><div class="grid">';
  for(var d=0;d<6;d++){var i=idx(w,d);h+='<a class="dcell'+(S.done[i]?' ok':'')+(i===n?' cur':'')+'" href="#/day/'+w+'/'+d+'">'+(S.done[i]?'✓':(d+1))+'</a>'}
  h+='</div></div>'}
 h+=LVUI.homeCard();
 h+='<p class="sm">اليوم ٣ وـ٥ وـ٦ فيها اختبارات. الدرس المكتمل يتلون بالأخضر.</p>';
 app.innerHTML=h;listeners=[]}
function callList(){
 setTab('call');var h='<div class="card"><h3>📞 مكالمات مع مستر سام</h3><p class="sm">مستر سام بيتصل ويسأل حمزة بالإنجليزي، وحمزة يرد بصوته. الأسئلة من جمل الأسابيع. كل مكالمة دقيقتين.</p><p class="sm">'+(CALL.supports.sr?'المايك مدعوم على الجهاز ده. لو ما اشتغل، المكالمة تكمل بالأزرار.':'⚠️ الجهاز ده مش بيدعم التعرف على الصوت، فالمكالمة بالأزرار (قل الجملة بصوت عالي ثم اضغط ✅). افتح الرابط في Chrome أو Safari.')+'</p></div>';
 for(var w=0;w<4;w++){CALL.CALLS[w].forEach(function(c,ci){var r=(S.calls||{})['c'+w+'_'+ci];h+='<a class="card callrow c'+W[w].n+'" style="display:flex;gap:12px;align-items:center;text-decoration:none;color:inherit" href="#/call/'+w+'/'+ci+'"><span style="font-size:34px">📞</span><span style="flex:1"><b>'+esc(c.t)+'</b><br><span class="sm">أسبوع '+W[w].n+' · '+c.turns.length+' أسئلة'+(r?' · أفضل نتيجة '+r.best+'/'+r.of+' ⭐':'')+'</span></span><span>◀</span></a>'}) }
 app.innerHTML=h;listeners=[]}
function more(){
 setTab('more');var h='<div class="card"><h3>🗺️ خطة السنة</h3><p class="sm">الأسابيع الأربعة الأولى جاهزة في التطبيق. باقي المراحل خطة للأب، وتتحول لدروس هنا مع الوقت.</p></div>';
 D.stages.forEach(function(s){h+='<div class="card"><h3>'+esc(s.name)+' <span class="badge">'+esc(s.when)+'</span></h3><p>'+esc(s.what)+'</p><ul class="l">'+s.items.map(function(i){return '<li>'+esc(i)+'</li>'}).join('')+'</ul><p style="margin-top:8px"><b>الهدف:</b> '+esc(s.goal)+'</p></div>'});
 h+='<div class="card"><h3>📚 مصادر مجانية</h3><ul class="l">'+D.resources.map(function(r){return '<li><b>'+esc(r.name)+'</b><br><span class="sm">'+esc(r.detail)+'</span></li>'}).join('')+'</ul></div>';
 h+='<div class="card"><h3>🔄 إعادة البداية</h3><p class="sm">يمسح تقدم الدروس والنجوم والمراجعة والجوايز على الجوال ده.</p><button class="btn alt" id="reset">امسح التقدم</button></div>';
 app.innerHTML=h;listeners=[];
 $('#reset').onclick=function(){if(confirm('تمسح كل التقدم والمراجعة والنجوم؟')){S={done:{},quiz:{},days:{}};save();location.hash='#/';route()}}}
function phraseCard(wk,i,id){var p=wk.phrases[i],key='w'+wk.n+'p'+(i+1);
 return '<div class="pcard"><button class="pic" data-k="'+key+'n" data-id="'+key+'" aria-label="'+esc(p.en)+'"><img src="p/'+key+'.jpg" alt="'+esc(p.en)+'" width="360" height="360"><span class="cap">'+esc(p.en)+'</span></button>'+
 '<div class="prow"><button class="ph" data-k="'+key+'n" data-id="'+key+'"><span class="en">'+esc(p.en)+'</span><span class="ar">'+esc(p.ar)+'</span><span class="sp">🔊</span></button><button class="slow" data-k="'+key+'s" data-id="'+key+'" aria-label="بطيء">🐢<small>بطيء</small></button></div><div class="msg" id="msg-'+key+'"></div></div>'}
function day(w,d){
 setTab('plan');var wk=W[w],di=D.dayInfo[d],i=idx(w,d),total=di.plan.reduce(function(a,p){return a+p[0]},0),qs=D.quizCount[d];
 var h='<div class="c'+wk.n+'"><div class="hero"><span class="ico">'+di.icon+'</span><div><div class="n">الأسبوع '+wk.n+' · اليوم '+(d+1)+'</div><div class="t">'+di.t+'</div><div class="s">'+esc(wk.title)+'</div></div></div><p class="sm" style="margin:0 4px 10px">'+esc(di.x)+'</p>';
 if(d===0)h+='<div class="card"><h3>🎯 هدف الأسبوع</h3><p>'+esc(wk.goal)+'</p></div>';
 h+='<div class="card steps"><h3>⏱ '+total+' دقايق</h3>'+di.plan.map(function(p){return '<div class="st"><span class="min">'+p[0]+'د</span><span>'+esc(p[1])+'</span></div>'}).join('')+'</div>';
 h+='<div class="card"><h3>🔊 اضغط الصورة أو الجملة وتسمعها</h3>'+di.focus.map(function(k){return phraseCard(wk,k)}).join('')+'</div>';
 if(di.dlg>=0&&wk.scripts[di.dlg]){var s=wk.scripts[di.dlg];h+='<div class="card"><h3>💬 حوار اليوم: '+esc(s.name)+'</h3>'+s.lines.map(function(l){return '<div class="line" data-w="'+l.who+'"><span class="who">'+(l.who==='You'?'أنت':'حمزة')+'</span><span class="en">'+esc(l.en)+' <button class="lplay" data-say="'+esc(l.en)+'" aria-label="اسمع">🔊</button></span><span class="ar">'+esc(l.ar)+'</span></div>'}).join('')+'</div>'}
 if(qs>0)h+='<div id="quiz"></div>';
 if(d===4)h+='<div class="card"><h3>🏆 مراجعة نهاية الأسبوع</h3><ul class="l"><li>علّم كل جملة: قالها لوحده، بمساعدة، أو لسه.</li><li>٥ من ٦ لوحده: انتقل للأسبوع الجاي.</li><li>أقل: أعد الأسبوع، وبدون ضغط.</li></ul></div>';
 if(d>=4)h+='<div class="card"><h3>🎲 لعبة الأسبوع</h3><p>'+esc(wk.game)+'</p></div>';
 h+='<button class="btn'+(S.done[i]?' done':'')+'" id="fin">'+(S.done[i]?'✅ خلصنا الدرس ده':'خلصنا درس اليوم ✅')+'</button>';
 var pw=i>0?i-1:-1,nx=i<23?i+1:-1;
 h+='<div class="pager" style="margin-top:12px">'+(pw>=0?'<a class="btn alt" href="#/day/'+Math.floor(pw/6)+'/'+(pw%6)+'">▶ السابق</a>':'<span></span>')+(nx>=0?'<a class="btn alt" href="#/day/'+Math.floor(nx/6)+'/'+(nx%6)+'">التالي ◀</a>':'<span></span>')+'</div></div>';
 app.innerHTML=h;bindPhrases(app);app.querySelectorAll('.lplay').forEach(function(b){b.onclick=function(){CALL.say(b.dataset.say,.8)}});
 if(qs>0)quiz($('#quiz'),wk,D.quizIds[d],di.t,i);
 $('#fin').onclick=function(){if(window.CONF)CONF.go(90);S.done[i]=1;S.days[today()]=1;save();this.className='btn done';this.textContent='✅ برافو حمزة! خلصنا الدرس';setTimeout(function(){location.hash='#/'},1700)}}
function buildQ(ph,ids,seed){return ids.map(function(ix,qi){var oth=[];ph.forEach(function(_,k){if(k!==ix)oth.push(k)});
 var d1=oth[(qi+seed)%oth.length],d2=oth[(qi+seed+2)%oth.length]===d1?oth[(qi+seed+1)%oth.length]:oth[(qi+seed+2)%oth.length];
 var arr=[d1,d2];arr.splice([1,0,2,2,0,1][(qi+seed*2)%6],0,ix);return {idx:ix,mode:qi%2===0?'listen':'read',opts:arr}})}
function quiz(el,wk,ids,title,dayI){
 var qs=buildQ(wk.phrases,ids,wk.n),i=0,pick=null,score=0,st=false,done=false;
 function key(x){return 'w'+wk.n+'p'+(x+1)+'n'}
 function r(){
  var h='<div class="card" style="--b:#c9b6f2"><h3>📝 اختبار: '+esc(title)+'</h3>';
  if(!st){h+='<p class="sm">'+qs.length+' أسئلة. اسمع أو اقرأ، ثم اضغط الجواب الصح.</p><button class="btn" id="qs">ابدأ الاختبار ◀</button></div>';el.innerHTML=h;$('#qs').onclick=function(){st=true;r()};return}
  if(done){var sc='⭐'.repeat(score)+'☆'.repeat(qs.length-score);var m=score===qs.length?'ممتاز! كل الإجابات صح!':score>=Math.ceil(qs.length*.6)?'شاطر! كمل كذا.':'ما عليك، نعيدها بكرة ونتحسن.';
   h+='<div class="score">'+score+' من '+qs.length+'</div><div class="stars">'+sc+'</div><p class="big" style="text-align:center">'+m+'</p><button class="btn" id="qa">أعد الاختبار ↻</button></div>';el.innerHTML=h;$('#qa').onclick=function(){i=0;pick=null;score=0;done=false;r()};return}
  var q=qs[i];h+='<div class="qprog">'+qs.map(function(_,k){return '<span class="qd'+(k<i?' d':k===i?' c':'')+'"></span>'}).join('')+'</div><p class="sm">السؤال '+(i+1)+' من '+qs.length+'</p>';
  if(q.mode==='listen')h+='<p class="qq">🔊 اسمع الجملة، معناها إيه؟</p><button class="btn alt" id="ql">🔊 اسمع</button>';else h+='<p class="qq">إزاي تقول: '+esc(wk.phrases[q.idx].ar)+'</p>';
  h+=q.opts.map(function(o){var c=pick===null?'':o===q.idx?' r':o===pick?' w':' dim';return '<button class="opt'+c+'" data-o="'+o+'"'+(pick!==null?' disabled':'')+'>'+(q.mode==='listen'?esc(wk.phrases[o].ar):'<bdi>'+esc(wk.phrases[o].en)+'</bdi>')+(pick!==null&&o===q.idx?' ✅':'')+(pick!==null&&o===pick&&o!==q.idx?' ❌':'')+'</button>'}).join('');
  if(pick!==null)h+='<p class="big" style="margin-top:10px">'+(pick===q.idx?'برافو! إجابة صح 🎉':'قريب! الجواب الصح عليه علامة ✅')+'</p><p class="sm"><bdi>'+esc(wk.phrases[q.idx].en)+'</bdi> = '+esc(wk.phrases[q.idx].ar)+'</p><button class="btn" id="qn">'+(i+1>=qs.length?'شوف النتيجة':'السؤال التالي ◀')+'</button>';
  h+='</div>';el.innerHTML=h;
  var l=$('#ql');if(l)l.onclick=function(){play(key(q.idx))};
  el.querySelectorAll('.opt').forEach(function(b){b.onclick=function(){if(pick!==null)return;pick=+b.dataset.o;if(pick===q.idx)score++;if(q.mode==='read')play(key(q.idx));r()}});
  var n=$('#qn');if(n)n.onclick=function(){if(i+1>=qs.length){done=true;if(score>=Math.ceil(qs.length*.6)&&window.CONF)CONF.go(score===qs.length?90:50);var k='q'+dayI;S.quiz[k]=Math.max(S.quiz[k]||0,score);save()}else{i++;pick=null}r()}}
 r()}
function route(){
 stopAudio();if(window.__callStop)window.__callStop();var h=location.hash||'#/',m;window.scrollTo(0,0);if(window.EXTRA&&EXTRA.route(h,app))return;
 if((m=h.match(/^#\/day\/(\d)\/(\d)$/))&&W[+m[1]]&&D.dayInfo[+m[2]])return day(+m[1],+m[2]);
 if((m=h.match(/^#\/call\/(\d)\/(\d)$/))&&window.CALL&&CALL.CALLS[+m[1]]&&CALL.CALLS[+m[1]][+m[2]]){setTab('call');return CALL.start(app,+m[1],+m[2])}
 if(h==='#/call')return callList();
 if((m=h.match(/^#\/level\/(\d+)$/))&&LEVELS[+m[1]-1]){setTab('plan');return LVUI.list(app,+m[1])}
 if((m=h.match(/^#\/lv\/(\d+)\/(exam|\d)$/))&&LEVELS[+m[1]-1]){setTab('plan');return m[2]==='exam'?LVUI.exam(app,+m[1]):LVUI.session(app,+m[1],+m[2])}
 if(h==='#/plan')return plan();if(h==='#/more')return more();return home()}
window.addEventListener('hashchange',route);route();
if('serviceWorker' in navigator){navigator.serviceWorker.register('sw.js').catch(function(){})}
})();
