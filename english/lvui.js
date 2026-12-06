(function(){
var LV=window.LEVELS;
function E(){return window.ENG}
function esc(s){return E().esc(s)}
function st(){var S=E().S;S.lv=S.lv||{};S.lvx=S.lvx||{};return S}
function rec(n,i){var S=st(),k=n+'_'+i;S.lv[k]=S.lv[k]||{dl:0,sp:[0,0,0],gm:0,qz:[null,null,null,null],done:0,pts:0};return S.lv[k]}
function pts(r){var p=r.dl+r.gm+r.sp.reduce(function(a,b){return a+b},0);r.qz.forEach(function(q){if(q&&q.first&&q.ok)p++});return p+(r.done?1:0)}
function say(t,rate){if(window.CALL&&CALL.say)CALL.say(t,rate||.85,null,rate&&rate<.7?'slow':undefined)}
function sp(t){return '<button class="sq" data-say="'+esc(t)+'" aria-label="🔊">🔊</button><button class="sq" data-say="'+esc(t)+'" data-r="0.6" aria-label="بطيء">🐢</button>'}
function bindSay(root){root.querySelectorAll('[data-say]').forEach(function(b){b.onclick=function(e){e.stopPropagation();say(b.dataset.say,b.dataset.r?+b.dataset.r:.85)}})}
function rerender(fn){var y=window.scrollY;fn();window.scrollTo(0,y)}
function nextSession(n){for(var i=0;i<7;i++){var r=(st().lv[n+'_'+i]);if(!r||!r.done)return i}return 7}
function curLevel(){for(var k=1;k<LV.length;k++){var x=st().lvx[k];if(!(x&&x.pass))return k}return LV.length}
function lvCard(n){var L=LV[n-1],i=nextSession(n);var x=st().lvx[n];
 return '<a class="card callrow '+L.color+'" style="display:flex;gap:12px;align-items:center;text-decoration:none;color:inherit;margin-top:12px" href="#/level/'+n+'"><span style="font-size:34px">'+(x&&x.pass?'🏅':'📘')+'</span><span style="flex:1"><b>الشهر '+L.month+'، المستوى '+n+': '+esc(L.title)+'</b><br><span class="sm">'+(i<7?'الدرس التالي: '+(i+1)+' · '+esc(L.sessions[i].t):'الامتحان الشهري')+'</span></span><span>◀</span></a>'}
function homeCard(){var c=curLevel(),h=lvCard(c);if(c<LV.length)h+=lvCard(c+1);return h}
function list(app,n){
 var L=LV[n-1],S=st(),x=S.lvx[n],h='<div class="hero '+L.color+'"><span class="ico">'+(x&&x.pass?'🏅':'📘')+'</span><div><div class="n">الشهر '+L.month+' · المستوى '+n+'</div><div class="t">'+esc(L.title)+'</div><div class="s">'+esc(L.ar)+'</div></div></div>';
 h+='<p class="sm" style="margin:0 4px 10px">٨ دروس: ٧ دروس وامتحان الشهر. كل درس ١٠ نقاط. درس واحد في اليوم، حوالي ١٠ إلى ١٥ دقيقة.</p><div class="'+L.color+'">';
 L.sessions.forEach(function(s,i){var r=S.lv[n+'_'+i];h+='<a class="card callrow" style="display:flex;gap:12px;align-items:center;text-decoration:none;color:inherit" href="#/lv/'+n+'/'+i+'"><span class="min">'+(i+1)+'</span><span style="flex:1"><b dir="ltr" style="display:block;text-align:right">'+esc(s.t)+'</b><span class="sm">'+esc(s.ar)+'</span></span><span class="'+(r&&r.done?'':'sm')+'">'+(r&&r.done?'✅ '+pts(r)+'/10':'◀')+'</span></a>'});
 h+='<a class="card callrow" style="display:flex;gap:12px;align-items:center;text-decoration:none;color:inherit" href="#/lv/'+n+'/exam"><span class="min">🏆</span><span style="flex:1"><b>الامتحان الشهري</b><br><span class="sm">من ٢٠، النجاح من ١٤</span></span><span>'+(x?(x.pass?'🏅 ':'')+x.score+'/20':'◀')+'</span></a></div>';
 app.innerHTML=h;}
function chips(r){var c=[['🔥 تسخين',1,r.dl],['✨ جديد',2,0],['🔁 مراجعة',5,0],['💬 كلّم سام',6,0],['🏁 ختام',7,r.done]];
 return '<div class="chips">'+c.map(function(x,k){return '<button class="chip'+(x[2]?' dn':'')+(k===0?' on':'')+'" data-go="'+x[1]+'">'+x[0]+(x[2]?' ✓':'')+'</button>'}).join('')+'</div>'}
function bindChips(root){var cs=root.querySelectorAll('.chip');cs.forEach(function(b){b.onclick=function(){var t=b.dataset.go,el=document.getElementById('st-'+t)||document.getElementById('fin');if(t==='6')el=root.querySelector('.callbtn');if(t==='7')el=document.getElementById('fin');if(el)el.scrollIntoView({behavior:'smooth',block:'start'});cs.forEach(function(x){x.classList.toggle('on',x===b)})}})}
function session(app,n,i){
 var L=LV[n-1],s=L.sessions[i];if(!s)return list(app,n);
 var r=rec(n,i),h='<div class="'+L.color+'"><div class="hero"><span class="ico">📘</span><div><div class="n">المستوى '+n+' · درس '+(i+1)+' من ٨</div><div class="t" dir="ltr" style="text-align:right">'+esc(s.t)+'</div><div class="s" style="direction:rtl">'+esc(s.ar)+'</div></div></div>';
 h+=chips(r)+'<div class="card" id="st-0"><h3>🎯 الهدف</h3><p>'+esc(s.goal)+'</p></div>';
 h+='<div class="card" id="st-1"><h3>🎭 مثّلوا الحوار (بدلوا الأدوار)</h3>'+s.dlg.map(function(l){return '<div class="line" data-w="'+(l[0]==='Hamza'?'Child':'You')+'"><span class="who">'+(l[0]==='Hamza'?'حمزة':esc(l[0]))+'</span><span class="en">'+esc(l[1])+' '+sp(l[1])+'</span></div>'}).join('')+'<button class="btn '+(r.dl?'done':'alt')+'" id="dl" style="margin-top:8px">'+(r.dl?'✅ مثلناه (+١)':'مثلنا الحوار ✅')+'</button></div>';
 h+='<div class="card" id="st-2"><h3>📌 القاعدة في سطر</h3>'+s.pat.map(function(p){return SAYC.card(p)}).join('')+'<p style="margin-top:6px">'+esc(s.pata)+'</p></div>';
 h+='<div class="card" id="st-3"><h3>🗣 اتكلم (نجمة لكل إجابة)</h3>'+s.speak.map(function(q,k){return '<div class="sk"><div class="en" style="direction:ltr;text-align:left;font-weight:800">'+esc(q[0])+' '+sp(q[0].replace(/\s*\(.*\)/,''))+'</div><details><summary>الإجابة النموذجية</summary>'+SAYC.card(q[1].split(' / ')[0])+'</details><button class="btn '+(r.sp[k]?'done':'alt')+'" data-sp="'+k+'" style="margin-top:6px">'+(r.sp[k]?'⭐ قالها':'قالها بجملة كاملة ⭐')+'</button></div>'}).join('')+'</div>';
 h+='<div class="card" id="st-4"><h3>🎲 لعبة</h3><p>'+esc(s.game)+'</p><button class="btn '+(r.gm?'done':'alt')+'" id="gm">'+(r.gm?'✅ لعبناها (+١)':'لعبناها ✅')+'</button></div>';
 h+='<div class="card" id="st-5" style="--b:#c9b6f2"><h3>📝 اختبار صغير (٤ أسئلة)</h3>'+s.quiz.map(function(q,k){var a=r.qz[k];return '<div class="qz"><div class="qq" style="direction:ltr;text-align:left">'+(k+1)+'. '+esc(q[0])+'</div>'+q[1].map(function(o,oi){var c='';if(a){c=oi===q[2]?' r':(a.pick===oi?' w':' dim')}return '<button class="opt'+c+'" data-q="'+k+'" data-o="'+oi+'"'+(a&&a.ok?' disabled':'')+'><bdi>'+esc(o)+'</bdi></button>'}).join('')+'</div>'}).join('')+'</div>';
 h+='<div class="card"><h3>🔤 كلمات الدرس</h3>'+s.words.map(function(w){return '<div class="rs"><b dir="ltr">'+esc(w[0])+'</b> '+sp(w[0])+' = '+esc(w[1])+'</div>'}).join('')+'</div>';
 var p=pts(r);h+='<div class="card"><h3>⭐ نقاطي اليوم</h3><div class="bar"><i style="width:'+p*10+'%"></i></div><div class="big" style="text-align:center">'+p+' / 10</div></div>';
 h+='<a class="btn callbtn" style="margin:10px 0" href="#/call">📞 كلّم مستر سام</a>';
 h+='<button class="btn '+(r.done?'done':'')+'" id="fin">'+(r.done?'✅ خلصنا الدرس':'خلصنا الدرس ✅')+'</button>';
 h+='<div class="pager" style="margin-top:12px">'+(i>0?'<a class="btn alt" href="#/lv/'+n+'/'+(i-1)+'">▶ السابق</a>':'<a class="btn alt" href="#/level/'+n+'">▶ القائمة</a>')+'<a class="btn alt" href="#/'+(i<6?'lv/'+n+'/'+(i+1):'lv/'+n+'/exam')+'">'+(i<6?'التالي ◀':'الامتحان ◀')+'</a></div></div>';
 app.innerHTML=h;bindSay(app);SAYC.bind(app);bindChips(app);
 var re=function(){rerender(function(){session(app,n,i)})};
 document.getElementById('dl').onclick=function(){r.dl=r.dl?0:1;r.pts=pts(r);E().save();re()};
 document.getElementById('gm').onclick=function(){r.gm=r.gm?0:1;r.pts=pts(r);E().save();re()};
 app.querySelectorAll('[data-sp]').forEach(function(b){b.onclick=function(){var k=+b.dataset.sp;r.sp[k]=r.sp[k]?0:1;r.pts=pts(r);E().save();re()}});
 app.querySelectorAll('.opt').forEach(function(b){b.onclick=function(){var k=+b.dataset.q,o=+b.dataset.o,q=s.quiz[k],a=r.qz[k],ok=o===q[2];if(!a)r.qz[k]={ok:ok,first:ok,pick:o};else if(!a.ok)r.qz[k]={ok:ok,first:false,pick:o};r.pts=pts(r);E().save();re()}});
 document.getElementById('fin').onclick=function(){if(window.CONF)CONF.go(90);r.done=1;r.pts=pts(r);var t=new Date();E().S.days[t.getFullYear()+'-'+(t.getMonth()+1)+'-'+t.getDate()]=1;E().save();location.hash='#/level/'+n}}
function exam(app,n){
 var L=LV[n-1],ex=L.exam,S=st();S.lvx[n+'_d']=S.lvx[n+'_d']||{A:[null,null,null,null,null,null,null],B:null,C:null};var d=S.lvx[n+'_d'];
 function score(){var a=d.A.reduce(function(x,y){return x+(y||0)},0);return a+(d.B||0)+(d.C||0)}
 var h='<div class="'+L.color+'"><div class="hero"><span class="ico">🏆</span><div><div class="n">المستوى '+n+' · درس ٨</div><div class="t">الامتحان الشهري</div><div class="s" style="direction:rtl">'+esc(L.title)+'</div></div></div><p class="sm" style="margin:0 4px 10px">الأب يسأل بالإنجليزي وحمزة يجاوب بجملة كاملة. الأب يختار الدرجة بعد كل سؤال. من ٢٠، والنجاح من ١٤.</p>';
 h+='<div class="card"><h3>أ. أسئلة شفهية (١٤ درجة)</h3>'+ex.A.map(function(q,k){return '<div class="sk"><div class="en" style="direction:ltr;text-align:left;font-weight:800">'+(k+1)+'. '+esc(q[0])+' '+sp(q[0].replace(/\s*\(.*\)/,''))+'</div><details><summary>الإجابة النموذجية</summary><div class="big" style="direction:ltr;text-align:left">'+esc(q[1])+'</div></details><div class="row">'+[0,1,2].map(function(v){return '<button class="btn '+(d.A[k]===v?'':'alt')+'" data-a="'+k+'" data-v="'+v+'">'+v+'</button>'}).join('')+'</div><div class="sm">٢ جملة كاملة صح · ١ كلمة أو جملة ناقصة · ٠ ما جاوبش</div></div>'}).join('')+'</div>';
 h+='<div class="card"><h3>ب. جمل عن نفسه (٤ درجات)</h3><p>'+esc(ex.B)+'</p><p class="sm">مثال: <bdi dir="ltr">'+esc(ex.Bm)+'</bdi></p><div class="row">'+[0,1,2,3,4].map(function(v){return '<button class="btn '+(d.B===v?'':'alt')+'" data-b="'+v+'" style="padding:8px">'+v+'</button>'}).join('')+'</div></div>';
 h+='<div class="card"><h3>ج. قراءة بصوت عالي (٢ درجة)</h3><p>'+esc(ex.C)+'</p><div class="row">'+[0,1,2].map(function(v){return '<button class="btn '+(d.C===v?'':'alt')+'" data-c="'+v+'">'+v+'</button>'}).join('')+'</div></div>';
 var sc=score(),all=d.A.every(function(v){return v!==null})&&d.B!==null&&d.C!==null;
 h+='<div class="card"><h3>النتيجة</h3><div class="score" style="text-align:center">'+sc+' / 20</div><div class="bar"><i style="width:'+sc*5+'%"></i></div>'+(all?'<p class="big" style="text-align:center">'+(sc>=ex.pass?'🏅 نجح! شاطر يا حمزة. خلصت المستوى '+n+'!':'قريب! أعد الدروس اللي صعبت وحاول تاني بعد أسبوع.')+'</p>':'<p class="sm" style="text-align:center">كمّل كل الدرجات لتظهر النتيجة النهائية.</p>')+'<button class="btn" id="sv"'+(all?'':' disabled')+'>احفظ النتيجة</button></div>';
 h+='<a class="btn alt" href="#/level/'+n+'">▶ القائمة</a></div>';
 app.innerHTML=h;bindSay(app);
 var re=function(){rerender(function(){exam(app,n)})};
 app.querySelectorAll('[data-a]').forEach(function(b){b.onclick=function(){d.A[+b.dataset.a]=+b.dataset.v;E().save();re()}});
 app.querySelectorAll('[data-b]').forEach(function(b){b.onclick=function(){d.B=+b.dataset.b;E().save();re()}});
 app.querySelectorAll('[data-c]').forEach(function(b){b.onclick=function(){d.C=+b.dataset.c;E().save();re()}});
 document.getElementById('sv').onclick=function(){var s2=score();S.lvx[n]={score:s2,pass:s2>=ex.pass};E().save();location.hash='#/level/'+n}}
window.LVUI={list:list,session:session,exam:exam,homeCard:homeCard};
})();
