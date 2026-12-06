(function(){
var C=['#1e6fe0','#0fa89a','#f28a1a','#ffd23f','#2fa65a','#ffffff'];
function go(n){n=n||70;if(window.SND)SND.win();var cv=document.getElementById('conf');if(!cv){cv=document.createElement('canvas');cv.id='conf';document.body.appendChild(cv)}
 var w=cv.width=innerWidth,h=cv.height=innerHeight,x=cv.getContext('2d'),P=[],i;
 for(i=0;i<n;i++)P.push({x:w/2+(Math.random()-.5)*80,y:h*.55,vx:(Math.random()-.5)*11,vy:-Math.random()*13-4,s:5+Math.random()*7,r:Math.random()*6,vr:(Math.random()-.5)*.4,c:C[i%C.length]});
 var t0=Date.now();(function f(){var t=Date.now()-t0;x.clearRect(0,0,w,h);P.forEach(function(p){p.vy+=.45;p.x+=p.vx;p.y+=p.vy;p.r+=p.vr;x.save();x.translate(p.x,p.y);x.rotate(p.r);x.fillStyle=p.c;x.globalAlpha=Math.max(0,1-t/1900);x.fillRect(-p.s/2,-p.s/4,p.s,p.s/2);x.restore()});
  if(t<1900)requestAnimationFrame(f);else x.clearRect(0,0,w,h)})()}
window.CONF={go:go};
})();
