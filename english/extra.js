(function(){
var E=window.ENG,$=function(s){return document.querySelector(s)};
function S(){return E.S}
function dk(d){d=d||new Date();return d.getFullYear()+'-'+(d.getMonth()+1)+'-'+d.getDate()}
function esc(s){return E.esc(s)}
var DAY=86400000,STEPS=[1,3,7];
/* ---------- sounds ---------- */
var AC=null;
function ctx(){if(!AC){var C=window.AudioContext||window.webkitAudioContext;if(C)try{AC=new C()}catch(e){}}if(AC&&AC.state==='suspended')try{AC.resume()}catch(e){}return AC}
function tone(f,t0,d,type,g){var c=ctx();if(!c||S().mute)return;var o=c.createOscillator(),v=c.createGain();o.type=type||'sine';o.frequency.value=f;var t=c.currentTime+t0;v.gain.setValueAtTime(0,t);v.gain.linearRampToValueAtTime(g||.18,t+.02);v.gain.exponentialRampToValueAtTime(.001,t+d);o.connect(v);v.connect(c.destination);o.start(t);o.stop(t+d+.05)}
var SND={tap:function(){tone(660,0,.07,'triangle',.08)},ok:function(){tone(660,0,.14,'triangle');tone(880,.12,.2,'triangle')},win:function(){[523,659,784,1047].forEach(function(f,i){tone(f,i*.11,.25,'triangle',.2)})},no:function(){tone(300,0,.18,'sine',.14);tone(240,.14,.22,'sine',.14)}};
window.SND=SND;
document.addEventListener('click',function(e){var t=e.target.closest&&e.target.closest('.btn,.sb,.tile,.chip,.opt,.sq,.lplay,.tabs a');if(t)SND.tap()},true);
function muteBtn(){var b=$('#mutebtn');if(!b){b=document.createElement('button');b.id='mutebtn';b.setAttribute('aria-label','كتم المؤثرات');var top=$('.top');if(top)top.insertBefore(b,top.children[1]||null)}
 b.textContent=S().mute?'🔇':'🔔';b.onclick=function(){S().mute=S().mute?0:1;E.save();muteBtn();if(!S().mute)SND.ok()}}
/* ---------- minutes ---------- */
var lastAct=Date.now();['touchstart','click','scroll','keydown'].forEach(function(ev){document.addEventListener(ev,function(){lastAct=Date.now()},{passive:true,capture:true})});
setInterval(function(){if(document.hidden||Date.now()-lastAct>60000)return;var m=S().min=S().min||{},k=dk();m[k]=(m[k]||0)+10;E.save()},10000);
/* ---------- stars / rewards ---------- */
function sayStars(){var s=0,o=S().say||{};for(var k in o)s+=o[k];return s}
function quizStars(){var s=0,q=S().quiz||{};for(var k in q)s+=q[k];return s}
function doneN(){var n=Object.keys(S().done||{}).length,l=S().lv||{};for(var k in l)if(l[k]&&l[k].done)n++;return n}
function total(){return quizStars()+sayStars()+doneN()*2+(S().stories?Object.keys(S().stories).length*3:0)}
var STK=[['🦄',5],['🚀',10],['🐶',18],['🦁',28],['🐼',40],['🦖',55],['🌟',75],['🏆',100],['🐲',130],['👑',170]];
var HATS=[['','بدون',0],['🧢','كاب',10],['🎉','حفلة',25],['🎓','تخرّج',45],['👑','تاج',80],['🎩','قبعة',120]];
function hat(){var h=S().hat||'';return HATS.some(function(x){return x[0]===h&&total()>=x[2]})?h:''}
/* ---------- spaced repetition ---------- */
function srs(){return S().srs=S().srs||{}}
function addMiss(t){var s=srs();if(!s[t]){s[t]={step:0,due:Date.now()+DAY,ok:0,miss:1,m:0}}else{if(!s[t].m){s[t].step=0;s[t].due=Date.now()+DAY}s[t].miss++}E.save()}
function dueList(){var s=srs(),n=Date.now();return Object.keys(s).filter(function(t){return !s[t].m&&s[t].due<=n})}
function pending(){var s=srs();return Object.keys(s).filter(function(t){return !s[t].m}).length}
var cur=null;
window.addEventListener('sayres',function(e){var t=e.detail.text,st=e.detail.stars;
 if(st===3)SND.ok();else if(st===1)SND.no();
 if(location.hash==='#/review'&&cur&&cur.t===t){if(st>=2){cur.r++;var d=$('#rd');if(d)d.innerHTML=dots(cur.r);if(cur.r>=2)setTimeout(function(){adv(t)},900)}}
 else if(st<3&&location.hash!=='#/review'){addMiss(t)}});
function dots(r){return [0,1].map(function(i){return '<span class="rdot'+(i<r?' on':'')+'">'+(i<r?'⭐':'☆')+'</span>'}).join('')}
function adv(t){var x=srs()[t];if(!x)return;x.ok++;x.step++;if(x.step>=STEPS.length){x.m=1;x.due=0}else x.due=Date.now()+STEPS[x.step]*DAY;E.save();if(window.CONF)CONF.go(50);SND.win();cur=null;review($('#app'))}
function review(app){tabs('home');var L=dueList(),h='<div class="owlhero" style="margin-bottom:8px"><div class="obub">🔁 مراجعة الجمل اللي غلطنا فيها</div></div>';
 if(!L.length){var s=srs(),nx=Object.keys(s).filter(function(t){return !s[t].m}).map(function(t){return s[t].due}).sort()[0];
  h+='<div class="card" style="text-align:center"><div style="font-size:56px">🎉</div><h3>مفيش مراجعة النهاردة</h3><p class="sm">'+(nx?'المراجعة الجاية: '+when(nx):'أي جملة نغلط فيها في التمرين بتجي هنا تلقائياً.')+'</p><a class="btn" href="#/">رجوع للرئيسية</a></div>';app.innerHTML=h;cur=null;return}
 var t=L[0];cur={t:t,r:0};
 h+='<div class="card"><p class="sm" style="text-align:center">باقي '+L.length+' جملة · قولها صح <b>مرتين</b> وتتحسب</p><div id="rd" class="rdots">'+dots(0)+'</div></div>'+SAYC.card(t);
 app.innerHTML=h;SAYC.bind(app)}
function when(ts){var d=Math.ceil((ts-Date.now())/DAY);return d<=0?'النهاردة':d===1?'بكرة':'بعد '+d+' أيام'}
function tabs(t){document.querySelectorAll('#tabs a').forEach(function(a){a.classList.toggle('on',a.dataset.t===t)})}
/* ---------- parent dashboard ---------- */
function parent(app){tabs('more');var m=S().min||{},bars=[],mx=10,i,d,k,v;
 for(i=6;i>=0;i--){d=new Date(Date.now()-i*DAY);k=dk(d);v=Math.round((m[k]||0)/60);bars.push([['ح','ن','ث','ر','خ','ج','س'][d.getDay()],v,i===0]);if(v>mx)mx=v}
 var s=srs(),mast=0,learn=0,t;for(t in s){if(s[t].m)mast++;else learn++}
 var q=S().quiz||{},qk=Object.keys(q),sp=S().say||{};
 var week=bars.reduce(function(a,b){return a+b[1]},0);
 var h='<div class="hero"><span class="ico">👨‍👩‍👦</span><div><div class="t">لوحة ولي الأمر</div><div class="s" style="direction:rtl">متابعة حمزة</div></div></div>';
 h+='<div class="stats"><div class="stat"><b>'+doneN()+'</b><span>دروس خلصت</span></div><div class="stat"><b>'+week+'د</b><span>آخر ٧ أيام</span></div><div class="stat"><b>'+total()+'⭐</b><span>مجموع النجوم</span></div></div>';
 h+='<div class="card"><h3>⏱ الدقايق كل يوم</h3><div class="mbars">'+bars.map(function(b){return '<div class="mb"><i style="height:'+Math.max(4,Math.round(b[1]/mx*90))+'px" class="'+(b[2]?'now':'')+'"></i><b>'+b[1]+'</b><span>'+b[0]+'</span></div>'}).join('')+'</div><p class="sm">الهدف ١٠ دقايق في اليوم. الوقت بيتحسب لما حمزة يستخدم التطبيق فعلاً.</p></div>';
 h+='<div class="card"><h3>🧠 الجمل: متقنة ولا محتاجة مراجعة</h3><div class="split"><div class="sp ok"><b>'+mast+'</b><span>متقنة ✅</span></div><div class="sp no"><b>'+learn+'</b><span>تحت المراجعة 🔁</span></div><div class="sp"><b>'+Object.keys(sp).length+'</b><span>جمل اتدرّب عليها</span></div></div>'+
  (learn?'<ul class="l" style="margin-top:8px">'+Object.keys(s).filter(function(t){return !s[t].m}).slice(0,8).map(function(t){return '<li dir="ltr" style="text-align:left">'+esc(t)+' <span class="sm">('+when(s[t].due)+')</span></li>'}).join('')+'</ul>':'<p class="sm">لسه مفيش جمل محتاجة مراجعة.</p>')+'</div>';
 h+='<div class="card"><h3>📝 نتائج الاختبارات</h3>'+(qk.length?qk.map(function(k){return '<div class="rs">اختبار '+esc(k.replace('q','يوم '))+': '+q[k]+' ⭐</div>'}).join(''):'<p class="sm">لسه ما حلّش اختبارات.</p>')+'</div>';
 h+='<div class="card"><h3>💾 نسخة احتياطية</h3><p class="sm">التقدم محفوظ على الجوال ده بس. سفاري ممكن يمسحه لو التطبيق ما اتفتحش أسبوع. انسخ الكود ده واحفظه في ملاحظاتك، ولو ضاع التقدم الصقه هنا واضغط استرجاع.</p><textarea id="bk" dir="ltr" rows="3" style="width:100%;border-radius:12px;border:2px solid #cfe1f7;padding:8px;font-size:13px"></textarea><div style="display:flex;gap:8px;margin-top:8px"><button class="btn" id="bkx" style="flex:1">📋 اعمل كود</button><button class="btn alt" id="bki" style="flex:1">♻️ استرجاع</button></div><div class="sm" id="bkm"></div></div>';
 h+='<div class="card"><h3>🆕 الجديد</h3><ul class="l"><li>كلمة النهاردة على الصفحة الرئيسية، بالصوت</li><li>هدف ١٠ دقايق يومياً بشريط تقدم</li><li>زر فتح المايك في سفاري</li></ul></div>';
 h+='<a class="btn alt" href="#/">رجوع</a>';app.innerHTML=h;
 var bk=$('#bk'),bm=$('#bkm');
 $('#bkx').onclick=function(){try{bk.value='HZ1:'+btoa(unescape(encodeURIComponent(JSON.stringify(S()))));bk.select();S().bk=Date.now();E.save();bm.textContent='الكود جاهز. انسخه واحفظه.'}catch(e){bm.textContent='ما نفعش'}};
 $('#bki').onclick=function(){try{var v=bk.value.trim();if(v.indexOf('HZ1:')!==0)throw 0;var o=JSON.parse(decodeURIComponent(escape(atob(v.slice(4)))));if(!o||typeof o!=='object'||!o.done)throw 0;if(!confirm('تسترجع التقدم من الكود؟ ده هيستبدل اللي موجود.'))return;try{localStorage.setItem('eng_hamza_v1',JSON.stringify(o))}catch(e){}location.hash='#/';location.reload()}catch(e){bm.textContent='الكود مش صح. انسخه كامل.'}}}
/* ---------- stickers & owl ---------- */
function rewards(app){tabs('home');var tt=total(),w=hat(),h='<div class="owlhero"><div class="owlbox"><img class="oimg" src="icons/owl.jpg" alt="" width="150" height="150">'+(w?'<span class="hat">'+w+'</span>':'')+'</div><div class="obub">عندك '+tt+' ⭐ · كل نجمة بتفتح حاجة جديدة!</div></div>';
 h+='<div class="card"><h3>🎩 لبس البومة</h3><div class="hats">'+HATS.map(function(x){var ok=tt>=x[2],on=(S().hat||'')===x[0]&&ok;return '<button class="hatb'+(on?' on':'')+(ok?'':' lock')+'" data-h="'+x[0]+'" data-n="'+x[2]+'"><span class="e">'+(x[0]||'🚫')+'</span><small>'+(ok?x[1]:'🔒 '+x[2]+'⭐')+'</small></button>'}).join('')+'</div></div>';
 h+='<div class="card"><h3>🌟 ستيكراتي</h3><div class="stk">'+STK.map(function(x){var ok=tt>=x[1];return '<div class="sk2'+(ok?'':' lock')+'"><span class="e">'+(ok?x[0]:'❓')+'</span><small>'+(ok?'✓':x[1]+'⭐')+'</small></div>'}).join('')+'</div></div><a class="btn alt" href="#/">رجوع</a>';
 app.innerHTML=h;app.querySelectorAll('.hatb').forEach(function(b){b.onclick=function(){if(b.classList.contains('lock')){if(window.AUD)AUD.toast('محتاج '+b.dataset.n+' نجمة عشان تفتحها');SND.no();return}S().hat=b.dataset.h;E.save();SND.ok();rewards(app)}})}
/* ---------- home hooks ---------- */
function homeExtras(){var app=$('#app');if(!app||location.hash!==''&&location.hash!=='#/')return;var o=app.querySelector('.owlhero .oimg');if(!o||app.querySelector('.hat'))return;
 var w=hat(),bx=document.createElement('div');bx.className='owlbox';o.parentNode.insertBefore(bx,o);bx.appendChild(o);if(w){var s=document.createElement('span');s.className='hat';s.textContent=w;bx.appendChild(s)}
 var n=dueList().length,st=app.querySelector('.stats'),x='';
 if(st){if(navigator.standalone||(window.matchMedia&&matchMedia('(display-mode: standalone)').matches)||/[?&]sa=1/.test(location.search)){st.insertAdjacentHTML('beforebegin','<a class="btn alt" id="opsaf" href="x-safari-https://ahmedalhosiny.github.io/mdr-fe7d74ed/english/" style="display:block;text-align:center;margin:8px 0">🎤 افتح في سفاري للمايك</a>')}try{var WL=[];(window.LEVELS||[]).forEach(function(L){L.sessions.forEach(function(s){s.words.forEach(function(w){if(w[0].split(' ').length<3)WL.push(w)})})});if(WL.length){var wd=WL[Math.floor(Date.now()/DAY)%WL.length];st.insertAdjacentHTML('beforebegin','<div class="wod"><div><small>⭐ كلمة النهاردة</small><b dir="ltr">'+esc(wd[0])+'</b><span>'+esc(wd[1])+'</span></div><button class="sq" id="wodp" aria-label="اسمع">🔊</button><button class="sq" id="wods" aria-label="ببطء">🐢</button></div>');$('#wodp').onclick=function(){CALL.say(wd[0],.85)};$('#wods').onclick=function(){CALL.say(wd[0],.6,null,'slow')}}}catch(x){}
var mn=Math.min(10,Math.round(((S().min||{})[dk()]||0)/60));st.insertAdjacentHTML('beforebegin','<div class="goal"><span>⏱ النهاردة: '+mn+' من ١٠ دقايق'+(mn>=10?' 🎉':'')+'</span><div class="gbar"><i style="width:'+mn*10+'%"></i></div></div>');var bkOld=doneN()>0&&(Date.now()-(S().bk||0)>7*DAY);x=(bkOld?'<a class="pill hot" href="#/parent" style="display:block;margin-bottom:8px;text-align:center">💾 احفظ نسخة احتياطية من التقدم</a>':'')+'<div class="pills">'+(n?'<a class="pill hot" href="#/review">🔁 مراجعة جاهزة ('+n+')</a>':(pending()?'<span class="pill">🔁 مراجعة بكرة</span>':''))+'<a class="pill" href="#/stories">🎭 قصص</a><a class="pill" href="#/rewards">🎁 جوائزي ('+total()+'⭐)</a><a class="pill" href="#/parent">👨‍👩‍👦 ولي الأمر</a></div>';st.insertAdjacentHTML('beforebegin',x)}}
var TT={'#/review':'مراجعة','#/parent':'ولي الأمر','#/rewards':'جوائزي','#/stories':'قصص'};
function route(h,app){try{document.title='إنجليزي حمزة'+(TT[h]?' · '+TT[h]:'')}catch(x){}
 if(h!=='#/review')cur=null;
 if(h==='#/review'){review(app);return true}
 if(h==='#/parent'){parent(app);return true}
 if(h==='#/rewards'){rewards(app);return true}
 if(window.STORY&&STORY.route(h,app))return true;
 return false}
window.EXTRA={route:route,homeExtras:homeExtras,total:total,hat:hat};
muteBtn();
window.dispatchEvent(new HashChangeEvent('hashchange'));
})();
