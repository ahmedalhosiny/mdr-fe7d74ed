(function(){
var WAV='data:audio/wav;base64,UklGRiQAAABXQVZFZm10IBAAAAABAAEAQB8AAEAfAAABAAgAZGF0YQAAAAA=';
var A=new Audio();A.preload='auto';A.setAttribute('playsinline','');A.setAttribute('webkit-playsinline','');
var tok=0,unlocked=false,tt=null;
function unlock(){if(unlocked)return;unlocked=true;try{A.src=WAV;var p=A.play();if(p&&p.catch)p.catch(function(){unlocked=false})}catch(e){unlocked=false}}
['touchstart','touchend','click','keydown'].forEach(function(ev){document.addEventListener(ev,unlock,{capture:true,passive:true})});
function toast(m){var t=document.getElementById('toast');if(!t){t=document.createElement('div');t.id='toast';document.body.appendChild(t)}t.textContent=m;t.className='show';clearTimeout(tt);tt=setTimeout(function(){t.className=''},3200)}
function stopTTS(){try{if(window.speechSynthesis)speechSynthesis.cancel()}catch(e){}}
function play(url,o){o=o||{};var my=++tok,r=o.rate||1;stopTTS();
 try{A.pause();A.defaultPlaybackRate=r;A.onended=function(){if(my===tok&&o.onend)o.onend()};
  A.onerror=function(){if(my===tok&&o.onerr)o.onerr('error')};
  A.onplaying=function(){if(my===tok){A.playbackRate=r;if('preservesPitch' in A)A.preservesPitch=true;if('webkitPreservesPitch' in A)A.webkitPreservesPitch=true}};
  A.src=url;A.playbackRate=r;A.load();var p=A.play();
  if(p&&p.catch)p.catch(function(e){if(my===tok&&o.onerr)o.onerr(e&&e.name||'play')})}catch(e){if(o.onerr)o.onerr('exc')}}
function stop(){tok++;try{A.pause()}catch(e){}stopTTS()}
window.AUD={play:play,stop:stop,unlock:unlock,toast:toast,el:A};
})();
