(function(){
var E=window.ENG,ST=JSON.parse(document.getElementById('stjson').textContent),SR=window.SpeechRecognition||window.webkitSpeechRecognition;
function esc(s){return E.esc(s)}
function tabs(){document.querySelectorAll('#tabs a').forEach(function(a){a.classList.toggle('on',a.dataset.t==='home')})}
function say(t,slow,done){if(window.CALL)CALL.say(t,slow?.6:.85,done,slow?'slow':undefined);else done&&done()}
function list(app){tabs();var d=E.S.stories||{};
 app.innerHTML='<div class="owlhero" style="margin-bottom:8px"><div class="obub">🎭 قصص مع البومة: اختار وقول بالإنجليزي!</div></div><div class="tiles">'+ST.map(function(s,i){return '<a class="tile '+['b','t','o'][i%3]+'" href="#/story/'+s.id+'"><span class="e">'+s.e+'</span>'+esc(s.ar)+'<small>'+(d[s.id]?'✅ خلصتها':'Story '+(i+1))+'</small></a>'}).join('')+'</div><a class="btn alt" href="#/">رجوع</a>'}
function story(app,id){var s=ST.filter(function(x){return x.id===id})[0];if(!s)return list(app);tabs();var pick1=null,pick2=null,stage=0,busy=false,mic=false;
 function bubble(t){return '<div class="sbub"><img src="icons/owl.jpg" alt="" width="52" height="52"><div><div class="en" dir="ltr">'+esc(t)+'</div></div><button class="sq" data-p="'+esc(t)+'" aria-label="اسمع">🔊</button></div>'}
 function me(t){return '<div class="sbub me"><div><div class="en" dir="ltr">'+esc(t)+'</div></div><span style="font-size:28px">🧒</span></div>'}
 function r(){var h='<div class="shead"><a class="back" href="#/stories">→</a><b>'+s.e+' '+esc(s.ar)+'</b><span class="sdots">'+[0,1,2].map(function(i){return '<i class="'+(i<=stage?'on':'')+'"></i>'}).join('')+'</span></div><div class="card">';
  h+=bubble(s.o1);
  if(pick1!==null)h+=me(s.t1[pick1][0])+bubble(s.t1[pick1][1]);
  if(pick2!==null)h+=me(s.t2[pick2][0])+bubble(s.t2[pick2][1]);
  var opts=pick1===null?s.t1:pick2===null?s.t2:null;
  if(opts){h+='<p class="sm" style="text-align:center;margin:12px 0 6px">🗣 اضغط إجابة أو قولها بصوتك</p>'+opts.map(function(o,i){return '<button class="opt sopt" data-o="'+i+'" dir="ltr"><span class="oe">'+o[2]+'</span> '+esc(o[0])+'</button>'}).join('')+'<button class="sb orange wide" id="smic" style="margin-top:8px;min-height:72px"><span class="e">🎤</span>قول إجابتك<small>Say it</small></button><div class="sayr" id="smsg"></div>'}
  else h+='<div style="text-align:center;margin-top:14px"><div class="saystars">⭐⭐⭐</div><p class="big">برافو حمزة! خلصت القصة 🎉</p></div>';
  h+='</div>';if(!opts)h+='<a class="btn" href="#/stories">قصة تانية ◀</a>';
  app.innerHTML=h;
  app.querySelectorAll('[data-p]').forEach(function(b){b.onclick=function(){say(b.dataset.p)}});
  app.querySelectorAll('.sopt').forEach(function(b){b.onclick=function(){choose(+b.dataset.o)}});
  var m=document.getElementById('smic');if(m)m.onclick=listen;
  window.scrollTo(0,document.body.scrollHeight)}
 function choose(i){if(busy)return;busy=true;setTimeout(function(){busy=false},20000);var o,reply;
  if(pick1===null){pick1=i;stage=1;o=s.t1[i]}else{pick2=i;stage=2;o=s.t2[i];E.S.stories=E.S.stories||{};if(!E.S.stories[id]){E.S.stories[id]=1;E.save();if(window.CONF)setTimeout(function(){CONF.go(90)},300)}}
  if(window.SND)SND.ok();r();
  say(o[0],false,function(){setTimeout(function(){say(o[1],false,function(){busy=false})},250)})}
 var lis=false;function listen(){if(lis||busy)return;var msg=document.getElementById('smsg'),opts=pick1===null?s.t1:s.t2;
  if(!SR){msg.innerHTML='<div class="sayhint">المايك مش شغال هنا. اضغط على إجابة.</div>';return}
  var rc=new SR(),alts=[];lis=true;if(window.AUD)AUD.stop();rc.lang='en-US';rc.interimResults=false;rc.maxAlternatives=4;msg.innerHTML='<div class="sayhint">تكلم دلوقتي 👂</div>';
  rc.onresult=function(e){var l=e.results[e.results.length-1];for(var k=0;k<l.length;k++)alts.push(l[k].transcript)};
  rc.onerror=function(e){lis=false;msg.innerHTML='<div class="sayhint">'+(e.error==='not-allowed'?'المايك مش مسموح. افتح من Safari واسمح بالمايك.':'ما سمعتش. جرب تاني أو اضغط إجابة.')+'</div>'};
  rc.onend=function(){lis=false;if(!alts.length&&!msg.querySelector('.sayhint:not(:first-child)')&&msg.textContent.indexOf('تكلم')>=0)msg.innerHTML='<div class="sayhint">ما سمعتش. جرب تاني أو اضغط إجابة.</div>';
   if(!alts.length)return;var best=-1,bs=0;opts.forEach(function(o,i){var sc=SAYC.score(o[0],alts);var q=sc?sc.hit.filter(Boolean).length/sc.tw.length:0;if(q>bs){bs=q;best=i}});
   if(best>=0&&bs>=.6)choose(best);else msg.innerHTML='<div class="sayhint">سمعتك: <span dir="ltr">'+esc(alts[0])+'</span><br>مش واضح. جرب تاني أو اضغط إجابة.</div>'};
  try{rc.start()}catch(e){lis=false}}
 r();setTimeout(function(){say(s.o1)},200)}
window.STORY={route:function(h,app){if(h==='#/stories'){list(app);return true}var m=h.match(/^#\/story\/(\w+)$/);if(m){story(app,m[1]);return true}return false}};
})();
