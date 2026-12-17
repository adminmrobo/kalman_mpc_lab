(function(){
'use strict';
var $=function(id){return document.getElementById(id)};
var reduce=window.matchMedia&&window.matchMedia('(prefers-reduced-motion: reduce)').matches;
var C={red:'#c9302c',gray:'#8a96a3',blue:'#1e55c8',green:'#13733a',purple:'#7a3fd6',pink:'#c42a6e',amber:'#a35c00',teal:'#0b7a86',ink:'#16212b',rule:'#d5dbe2',soft:'#eef2f6'};
var FONT='"IBM Plex Sans KR",system-ui,sans-serif';
var FS=function(n){return Math.round(n*(window.innerWidth<600?1.2:1))};

/* ── 캐릭터 ── */
var ALIAS=(typeof SPRITE_ALIAS!=='undefined')?SPRITE_ALIAS:{};
var DEF={doc:'doc_front',asst:'asst_smile',fly:'fly_clip',robo:'robo_smile',sia:'sia_smile',moa:'moa_smile',x1:'x1_hint',x2:'x2_hint',x3:'x3_hint'};
function key(who,mood){var k=who+'_'+mood;if(SPRITE[k])return k;if(ALIAS[k]&&SPRITE[ALIAS[k]])return ALIAS[k];var d=DEF[who];if(SPRITE[d])return d;if(ALIAS[d]&&SPRITE[ALIAS[d]])return ALIAS[d];return null}
var Cast={src:function(who,mood){var k=key(who,mood);return k?SPRITE[k]:''},
 fill:function(){document.querySelectorAll('img[data-who]').forEach(function(i){var s=Cast.src(i.dataset.who,i.dataset.mood||'');if(s)i.src=s})},
 set:function(img,who,mood){if(!img)return;img.style.transition='opacity .2s';img.style.opacity=0;setTimeout(function(){img.src=Cast.src(who,mood);img.dataset.mood=mood;img.style.opacity=1},reduce?0:200)}};
var imgCache={};
function cimg(who,mood){var k=key(who,mood);if(!k)return null;if(!imgCache[k]){var im=new Image();im.src=SPRITE[k];imgCache[k]=im}return imgCache[k]}
function drawChar(c,who,mood,cx,cy,s,flip){var im=cimg(who,mood);if(!im||!im.complete)return;c.save();c.imageSmoothingEnabled=false;c.translate(cx,cy);if(flip)c.scale(-1,1);c.drawImage(im,-s/2,-s/2,s,s);c.restore()}

/* ── 공용 그리기 ── */
function fit(cv){var r=cv.getBoundingClientRect(),d=window.devicePixelRatio||1,w=Math.max(1,Math.round(r.width*d)),h=Math.max(1,Math.round(r.height*d));if(cv.width!==w||cv.height!==h){cv.width=w;cv.height=h}var c=cv.getContext('2d');c.setTransform(d,0,0,d,0,0);c.clearRect(0,0,r.width,r.height);return{c:c,W:r.width,H:r.height}}
function label(c,t,x,y,col,size,align,base){c.font='700 '+FS(size||12)+'px '+FONT;c.textAlign=align||'left';c.textBaseline=base||'middle';c.lineJoin='round';c.lineWidth=4;c.strokeStyle='#fff';c.strokeText(t,x,y);c.fillStyle=col||C.ink;c.fillText(t,x,y)}
function stamp(c,W,txt,yy){c.save();c.font='700 10px '+FONT;var tw=c.measureText(txt).width+14,x=W-tw-6,y=yy==null?6:yy;c.fillStyle='rgba(253,243,225,.95)';c.strokeStyle='rgba(163,92,0,.6)';c.beginPath();if(c.roundRect)c.roundRect(x,y,tw,18,9);else c.rect(x,y,tw,18);c.fill();c.stroke();c.fillStyle=C.amber;c.textAlign='left';c.textBaseline='middle';c.fillText(txt,x+7,y+9);c.restore()}
var ST='설명용 모형 · 실제 데이터 아님';
function arrow(c,x1,y1,x2,y2,col,w){c.save();c.strokeStyle=col;c.fillStyle=col;c.lineWidth=w||2.5;c.lineCap='round';c.beginPath();c.moveTo(x1,y1);c.lineTo(x2,y2);c.stroke();var a=Math.atan2(y2-y1,x2-x1),L=Math.min(9,Math.hypot(x2-x1,y2-y1)*.7);c.beginPath();c.moveTo(x2,y2);c.lineTo(x2-L*Math.cos(a-.45),y2-L*Math.sin(a-.45));c.lineTo(x2-L*Math.cos(a+.45),y2-L*Math.sin(a+.45));c.closePath();c.fill();c.restore()}
function rr(c,x,y,w,h,r){c.beginPath();if(c.roundRect)c.roundRect(x,y,w,h,r);else c.rect(x,y,w,h)}
function setBar(id,v){var i=$(id);v=Math.max(0,Math.min(1,v));i.style.left='0';i.style.width=(v*100)+'%'}
function msg(id,t,ok){var m=$(id);m.textContent=t;m.className='insight'+(ok===true?' ok':ok===false?' no':'')}
function press(a,b){a.setAttribute('aria-pressed','true');b.setAttribute('aria-pressed','false')}
function f2(v){return (Math.round(v*100)/100).toFixed(2)}
function f1(v){return (Math.round(v*10)/10).toFixed(1)}
function pct(v){return Math.round(v*100)+'%'}

/* 좌표 상자: 축·눈금 */
function frame(c,W,H,o){var L=o.l==null?34:o.l,R=o.r==null?10:o.r,T=o.t==null?10:o.t,B=o.b==null?20:o.b,x0=L,y0=T,w=W-L-R,h=H-T-B;
 var X=function(v){return x0+(v-o.xmin)/(o.xmax-o.xmin)*w},Y=function(v){return y0+h-(v-o.ymin)/(o.ymax-o.ymin)*h};
 c.save();c.strokeStyle=C.rule;c.lineWidth=1;c.font='500 '+FS(10)+'px '+FONT;c.fillStyle='#5b6874';c.textBaseline='middle';c.textAlign='right';
 var yt=o.yt||niceTicks(o.ymin,o.ymax,4);yt.forEach(function(v){var y=Y(v);c.globalAlpha=.6;c.beginPath();c.moveTo(x0,y);c.lineTo(x0+w,y);c.stroke();c.globalAlpha=1;c.fillText(o.yf?o.yf(v):String(v),x0-4,y)});
 c.globalAlpha=1;c.strokeStyle='#aab4bf';c.beginPath();c.moveTo(x0,y0);c.lineTo(x0,y0+h);c.lineTo(x0+w,y0+h);c.stroke();
 if(o.xlab){c.textAlign='right';c.textBaseline='bottom';c.fillText(o.xlab,x0+w,H-1)}
 if(o.ylab){c.textAlign='left';c.textBaseline='top';c.fillText(o.ylab,2,0)}
 c.restore();return{X:X,Y:Y,x0:x0,y0:y0,w:w,h:h}}
function niceTicks(a,b,n){var span=b-a,step=Math.pow(10,Math.floor(Math.log10(span/n))),e=span/n/step;step*=e>=5?5:e>=2?2:1;var out=[],v=Math.ceil(a/step)*step;for(;v<=b+1e-9;v+=step)out.push(Math.round(v*1000)/1000);return out}
function line(c,pts,col,w,dash,alpha){if(pts.length<2)return;c.save();c.globalAlpha=alpha==null?1:alpha;c.strokeStyle=col;c.lineWidth=w||2;c.lineJoin='round';if(dash)c.setLineDash(dash);c.beginPath();pts.forEach(function(p,i){i?c.lineTo(p[0],p[1]):c.moveTo(p[0],p[1])});c.stroke();c.restore()}
function dots(c,pts,col,r,alpha){c.save();c.globalAlpha=alpha==null?1:alpha;c.fillStyle=col;pts.forEach(function(p){c.beginPath();c.arc(p[0],p[1],r||2.5,0,7);c.fill()});c.restore()}
/* 가로 막대 */
function hbars(c,W,H,items,max,fmt){var n=items.length,lw=Math.min(FS(118),W*.44),bh=Math.min(20,(H-8)/n-8),gap=(H-n*bh)/(n+1);c.font='500 '+FS(11)+'px '+FONT;
 items.forEach(function(it,i){var y=gap+i*(bh+gap),w=Math.max(0,(W-lw-48))*Math.min(1,it.v/max);c.fillStyle='#5b6874';c.textAlign='right';c.textBaseline='middle';c.fillText(it.l,lw-6,y+bh/2);
  c.fillStyle=C.soft;rr(c,lw,y,W-lw-48,bh,5);c.fill();c.fillStyle=it.c;rr(c,lw,y,Math.max(2,w),bh,5);c.fill();c.fillStyle=C.ink;c.textAlign='left';c.font='700 '+FS(11)+'px '+FONT;c.fillText(fmt?fmt(it.v):f2(it.v),lw+w+5,y+bh/2);c.font='500 '+FS(11)+'px '+FONT})}

/* ── 그리기 루프 ── */
var mods=[],vis=new Set();
var io=('IntersectionObserver' in window)?new IntersectionObserver(function(es){es.forEach(function(e){e.isIntersecting?vis.add(e.target):vis.delete(e.target)})},{rootMargin:'100px'}):null;
function addMod(el,fn){mods.push({el:el,fn:fn});if(io)io.observe(el);else vis.add(el)}

/* ── 미션 목록 ── */
function Mission(id,names){var el=$(id),st=names.map(function(){return false});
 function draw(){el.innerHTML=names.map(function(n,i){return '<span class="mi'+(st[i]?' ok':'')+'">'+(st[i]?'✓ ':'○ ')+n+'</span>'}).join('')}
 draw();return{set:function(i,ok){if(ok&&!st[i]){st[i]=true;draw()}},done:function(i){return st[i]}}}
function touch(ids,obj){ids.forEach(function(id){var e=$(id);['input','click'].forEach(function(ev){e.addEventListener(ev,function(){obj[id]=true})})})}

/* ═════════ ① 흔들리는 레이더 ═════════ */
var S1={t:60,play:!reduce,turn:false,touched:{}};
var M1=Mission('ms1',['가장 작은 오차 개수 찾기','급회전 + 15개 늦음 확인']);
touch(['sg1','nw1','tw1'],S1.touched);
function sig1(){return +$('sg1').value/10}
function n1(){return +$('nw1').value}
function stats1(){var s=sig1(),n=n1(),r=SIM.lv1(s,n,S1.turn),b=SIM.lv1best(s,S1.turn);S1.r=r;S1.best=b;
 $('sg1o').textContent=f1(s)+' m';$('nw1o').textContent=n+'개';
 $('n1a').textContent=f2(r.radar)+' m';$('n1b').textContent=f2(r.ma)+' m';$('n1c').textContent=f2(r.lag)+' m';
 setBar('b1a',r.radar/4);setBar('b1b',r.ma/4);setBar('b1c',r.lag/4);
 if(S1.touched.nw1&&n===b.n){M1.set(0,true)}
 if(S1.turn&&n>=13){M1.set(1,true)}
 if(S1.turn&&n>=13)msg('msg1','급회전에서 '+n+'개 평균은 진짜보다 평균 '+f2(r.lag)+' m 뒤처집니다. 흔들림은 줄었지만 방향을 바꿀 때 늦습니다.',false);
 else if(n===b.n)msg('msg1','지금 조건에서 가장 좋은 개수는 '+b.n+'개, 오차 '+f2(b.v)+' m입니다. 레이더 그대로('+f2(r.radar)+' m)보다 줄었어요. 그런데 잡음이나 초파리 움직임이 바뀌면 가장 좋은 개수도 바뀝니다.',true);
 else msg('msg1','개수를 바꿔 이동 평균 오차(초록 막대)가 가장 짧아지는 곳을 찾아보세요.');
 drawHist1();drawBars1()}
function drawHist1(){var o=fit($('cv1h')),c=o.c,W=o.W,H=o.H,s=sig1(),e=S1.r.radarErr,nb=15,lo=-3.5*s,hi=3.5*s,bins=new Array(nb).fill(0);
 e.forEach(function(v){var b=Math.floor((v-lo)/(hi-lo)*nb);if(b>=0&&b<nb)bins[b]++});var mx=Math.max.apply(null,bins);
 var F=frame(c,W,H,{xmin:lo,xmax:hi,ymin:0,ymax:mx*1.15,yt:[0],l:8,b:16,yf:function(){return ''}});
 bins.forEach(function(b,i){var x=F.X(lo+i*(hi-lo)/nb),x2=F.X(lo+(i+1)*(hi-lo)/nb);c.fillStyle='rgba(138,150,163,.55)';c.fillRect(x+1,F.Y(b),x2-x-2,F.Y(0)-F.Y(b))});
 var pts=[];for(var i=0;i<=60;i++){var v=lo+i*(hi-lo)/60;pts.push([F.X(v),F.Y(e.length*(hi-lo)/nb*Math.exp(-v*v/(2*s*s))/(s*Math.sqrt(2*Math.PI)))])}line(c,pts,C.red,2);
 c.font='500 10px '+FONT;c.fillStyle='#5b6874';c.textAlign='center';c.textBaseline='bottom';c.fillText('0',F.X(0),H-1);c.fillText('−'+f1(2*s),F.X(-2*s),H-1);c.fillText('+'+f1(2*s),F.X(2*s),H-1)}
function drawBars1(){var o=fit($('cv1b')),r=S1.r;hbars(o.c,o.W,o.H,[{l:'레이더 그대로',v:r.radar,c:C.gray},{l:'이동 평균 '+n1()+'개',v:r.ma,c:C.green},{l:'그중 늦음 몫',v:r.lag,c:C.amber}],Math.max(2,r.radar*1.3,r.ma*1.1),function(v){return f2(v)+' m'})}
function frame1(dt){if(S1.play)S1.t+=dt*4;var o=fit($('cv1')),c=o.c,W=o.W,H=o.H,t=S1.t,s=sig1(),n=n1(),span=40,t0=t-span;
 var F=frame(c,W,H,{xmin:t0,xmax:t,ymin:-8,ymax:8,ylab:'위치 (m)',xlab:'시간 →',l:30,r:40});
 var tr=[],rd=[],ma=[];for(var k=Math.ceil(t0);k<=Math.floor(t);k++){rd.push([F.X(k),F.Y(SIM.fly1(k,S1.turn)+s*SIM.NZ[(k+6000)%6000])]);var sm=0;for(var j=0;j<n;j++)sm+=SIM.fly1(k-j,S1.turn)+s*SIM.NZ[(k-j+6000)%6000];ma.push([F.X(k),F.Y(sm/n)])}
 for(var x=0;x<=120;x++){var tt=t0+x*span/120;tr.push([F.X(tt),F.Y(SIM.fly1(tt,S1.turn))])}
 dots(c,rd.map(function(p){return[p[0],Math.max(F.y0,Math.min(F.y0+F.h,p[1]))]}),C.gray,2.6,.85);line(c,tr,C.red,2.5);line(c,ma,C.green,2.5);
 var yf=F.Y(SIM.fly1(t,S1.turn));drawChar(c,'fly','point',W-20,Math.max(22,Math.min(H-40,yf)),34,true);
 label(c,'진짜',F.x0+4,F.y0+10,C.red,11);label(c,'레이더',F.x0+FS(40),F.y0+10,'#6b7784',11);label(c,'이동 평균',F.x0+FS(92),F.y0+10,C.green,11);stamp(c,W-36,ST,F.y0+F.h-24)}
$('sg1').addEventListener('input',stats1);$('nw1').addEventListener('input',stats1);
$('pl1').addEventListener('click',function(){S1.play=!S1.play;this.textContent=S1.play?'멈춤':'재생';this.setAttribute('aria-pressed',S1.play?'true':'false')});
$('tw1').addEventListener('click',function(){S1.turn=!S1.turn;this.textContent=S1.turn?'초파리 급회전 끄기':'초파리 급회전 켜기';this.setAttribute('aria-pressed',S1.turn?'true':'false');stats1()});
if(!S1.play){$('pl1').textContent='재생';$('pl1').setAttribute('aria-pressed','false')}

/* ═════════ ② 두 숫자 섞기 ═════════ */
var M2=Mission('ms2',['섞은 값 21.6 만들기','K < 0.2 만들기']),T2={};
touch(['p2','r2','z2'],T2);
function vals2(){var P=+$('p2').value/10,R=+$('r2').value/10,z=+$('z2').value/10,K=P/(P+R),x=20+K*(z-20),Pp=(1-K)*P;return{P:P,R:R,z:z,K:K,x:x,Pp:Pp}}
function upd2(){var v=vals2();$('p2o').textContent=f1(v.P);$('r2o').textContent=f1(v.R);$('z2o').textContent=f1(v.z);
 $('n2k').textContent=f2(v.K);$('n2x').textContent=f2(v.x);$('n2p').textContent=f2(v.Pp);setBar('b2k',v.K);setBar('b2x',(v.x-14)/12);setBar('b2p',v.Pp/8);
 $('cl2').innerHTML='K = '+f1(v.P)+' ÷ ('+f1(v.P)+' + '+f1(v.R)+') = <b>'+f2(v.K)+'</b><br>x̂ = 20 + '+f2(v.K)+' × ('+f1(v.z)+' − 20) = <b>'+f2(v.x)+'</b><br>P = (1 − '+f2(v.K)+') × '+f1(v.P)+' = <b>'+f2(v.Pp)+'</b>';
 var touched=T2.p2||T2.r2||T2.z2;
 if(touched&&Math.abs(v.z-22)<1e-9&&Math.abs(v.x-21.6)<0.05)M2.set(0,true);
 if(touched&&v.K<0.2)M2.set(1,true);
 if(v.K<0.2)msg('msg2','K = '+f2(v.K)+': 레이더 분산('+f1(v.R)+')이 예측 분산('+f1(v.P)+')보다 훨씬 큽니다. 많이 흔들리는 레이더라 조금만 옮겨 갑니다.',true);
 else if(Math.abs(v.x-21.6)<0.05&&Math.abs(v.z-22)<1e-9)msg('msg2','21.6 완성! K = 0.8이면 됩니다. 예: P⁻ = 4, R = 1 또는 P⁻ = 8, R = 2. 비율이 같으면 같은 답이에요.',true);
 else msg('msg2','섞은 뒤 분산 '+f2(v.Pp)+'은 예측('+f1(v.P)+')과 레이더('+f1(v.R)+') 중 작은 쪽보다도 작습니다.');
 draw2()}
function bell(c,F,mu,vr,col,fill){var pts=[],s=Math.sqrt(vr);for(var i=0;i<=160;i++){var x=F.xmin+i*(F.xmax-F.xmin)/160;pts.push([F.X(x),F.Y(Math.exp(-(x-mu)*(x-mu)/(2*vr))/(s*Math.sqrt(2*Math.PI)))])}
 c.save();c.fillStyle=fill;c.beginPath();c.moveTo(F.X(F.xmin),F.Y(0));pts.forEach(function(p){c.lineTo(p[0],p[1])});c.lineTo(F.X(F.xmax),F.Y(0));c.closePath();c.fill();c.restore();line(c,pts,col,2.2)}
function draw2(){var v=vals2(),o=fit($('cv2')),c=o.c,W=o.W,H=o.H,peak=1/Math.sqrt(2*Math.PI*Math.min(v.P,v.R,v.Pp));
 var F=frame(c,W,H,{xmin:12,xmax:30,ymin:0,ymax:peak*1.18,yt:[0],yf:function(){return ''},xlab:'위치 (m)',l:10});F.xmin=12;F.xmax=30;
 c.font='500 10px '+FONT;c.fillStyle='#5b6874';c.textAlign='center';c.textBaseline='bottom';[14,18,20,22,26].forEach(function(t){c.fillText(t,F.X(t),H-1)});
 bell(c,F,20,v.P,C.blue,'rgba(30,85,200,.10)');bell(c,F,v.z,v.R,C.gray,'rgba(138,150,163,.14)');bell(c,F,v.x,v.Pp,C.green,'rgba(19,115,58,.16)');
 [[20,C.blue,'예측 20'],[v.z,'#6b7784','레이더 '+f1(v.z)],[v.x,C.green,'섞은 값 '+f2(v.x)]].forEach(function(a,i){var x=F.X(a[0]);c.save();c.strokeStyle=a[1];c.setLineDash([4,4]);c.beginPath();c.moveTo(x,F.y0+14+i*16);c.lineTo(x,F.y0+F.h);c.stroke();c.restore();label(c,a[2],x,F.y0+8+i*16,a[1],11,'center')});
 arrow(c,F.X(20),F.y0+F.h-10,F.X(v.x),F.y0+F.h-10,C.pink,2.5);stamp(c,W,ST);
 var g=fit($('cv2g')),gc=g.c,cx=g.W/2,cy=g.H*.86,rad=Math.min(g.W*.38,g.H*.72);gc.lineWidth=14;gc.lineCap='round';gc.strokeStyle=C.soft;gc.beginPath();gc.arc(cx,cy,rad,Math.PI,2*Math.PI);gc.stroke();
 gc.strokeStyle=C.pink;gc.beginPath();gc.arc(cx,cy,rad,Math.PI,Math.PI+v.K*Math.PI);gc.stroke();var a=Math.PI+v.K*Math.PI;arrow(gc,cx,cy,cx+Math.cos(a)*(rad-16),cy+Math.sin(a)*(rad-16),C.ink,2.5);
 label(gc,'K = '+f2(v.K),cx,cy-rad*.42,C.pink,15,'center');label(gc,'예측만',cx-rad,cy+10,C.blue,10,'center');label(gc,'레이더만',cx+rad,cy+10,'#6b7784',10,'center');
 var b=fit($('cv2b'));hbars(b.c,b.W,b.H,[{l:'예측 P⁻',v:v.P,c:C.blue},{l:'레이더 R',v:v.R,c:C.gray},{l:'섞은 뒤 P',v:v.Pp,c:C.green}],8.5,f2)}
['p2','r2','z2'].forEach(function(id){$(id).addEventListener('input',upd2)});

/* ═════════ ③ 칼만 필터 ═════════ */
var S3={i:1,ph:0,play:!reduce,acc:0},T3={};var M3=Mission('ms3',['오차 70% 아래','Q = 0 해 보기','띠 안 90~98%']);
touch(['q3','r3'],T3);
function q3(){return +$('q3').value/40}function r3(){var s=+$('r3').value/10;return s*s}
function run3(){S3.rows=SIM.kf3(q3(),r3());S3.st=SIM.kf3stats(S3.rows);var st=S3.st;
 $('q3o').textContent=f2(q3());$('r3o').textContent=f2(r3());
 $('n3a').textContent=f2(st.radar)+' m';$('n3b').textContent=f2(st.kf)+' m';$('n3c').textContent=pct(st.cover);setBar('b3a',st.radar/3);setBar('b3b',st.kf/3);setBar('b3c',st.cover);
 var ratio=st.kf/st.radar,t=T3.q3||T3.r3;
 if(t&&ratio<0.7)M3.set(0,true);if(T3.q3&&q3()===0)M3.set(1,true);if(t&&st.cover>=0.9&&st.cover<=0.98)M3.set(2,true);
 if(q3()===0)msg('msg3','Q = 0: "모델이 절대 안 틀린다"고 적었습니다. K가 0으로 줄어 레이더를 무시하고, 띠는 좁은데 진짜가 띠 밖에 있는 비율이 '+pct(1-st.cover)+'입니다. 자신만만하게 틀린 것이에요.',false);
 else if(st.cover<0.85)msg('msg3','띠 안 비율 '+pct(st.cover)+': 스스로 매긴 자신감(P)이 실제보다 큽니다. Q나 R을 조금 키워 보세요.',false);
 else if(ratio<0.7&&st.cover>=0.9&&st.cover<=0.98)msg('msg3','좋은 설정! 칼만 오차는 레이더의 '+pct(ratio)+', 띠 안 비율 '+pct(st.cover)+'. 숫자와 자신감이 함께 맞았습니다.',true);
 else msg('msg3','칼만 오차는 레이더의 '+pct(ratio)+'입니다. 띠 안 비율 '+pct(st.cover)+'.')}
function table3(){var tb=$('tb3').querySelector('tbody'),i=Math.floor(S3.i),rows=S3.rows.slice(Math.max(0,i-5),i);tb.innerHTML=rows.map(function(r){return '<tr><td>'+r.t+'</td><td>'+f2(r.xp)+'</td><td>'+f2(r.K)+'</td><td>'+f2(r.z)+'</td><td><b>'+f2(r.xh)+'</b></td></tr>'}).join('')}
var lastRow3=-1;
function frame3(dt){if(S3.play){S3.ph+=dt*2.2;if(S3.ph>=1){S3.ph-=1;S3.i++;if(S3.i>S3.rows.length)S3.i=1}}
 var i=Math.floor(S3.i);if(i!==lastRow3){lastRow3=i;table3()}
 var o=fit($('cv3')),c=o.c,W=o.W,H=o.H,rows=S3.rows,a=Math.max(0,i-30),win=rows.slice(a,i);if(!win.length)return;
 var lo=1e9,hi=-1e9;win.forEach(function(r){lo=Math.min(lo,r.x,r.z,r.xh-2*Math.sqrt(r.P));hi=Math.max(hi,r.x,r.z,r.xh+2*Math.sqrt(r.P))});lo=Math.floor(lo-1);hi=Math.ceil(hi+1);
 var F=frame(c,W,H,{xmin:Math.max(1,i-30),xmax:Math.max(31,i)+1,ymin:lo,ymax:hi,ylab:'위치 (m)',xlab:'초 →',l:34});
 c.save();c.fillStyle='rgba(30,85,200,.13)';c.beginPath();win.forEach(function(r,j){var y=F.Y(r.xh+2*Math.sqrt(r.P));j?c.lineTo(F.X(r.t),y):c.moveTo(F.X(r.t),y)});for(var j=win.length-1;j>=0;j--){var r=win[j];c.lineTo(F.X(r.t),F.Y(r.xh-2*Math.sqrt(r.P)))}c.closePath();c.fill();c.restore();
 line(c,win.map(function(r){return[F.X(r.t),F.Y(r.x)]}),C.red,2.2);dots(c,win.map(function(r){return[F.X(r.t),F.Y(r.z)]}),C.gray,2.8);line(c,win.map(function(r){return[F.X(r.t),F.Y(r.xh)]}),C.blue,2.6);
 var cur=rows[i-1];if(cur){var ph=S3.ph,x=F.X(cur.t);var xp=F.X(cur.t+.001);var yp=F.Y(cur.xp),yz=F.Y(cur.z),yh=F.Y(cur.xh);
  c.save();c.strokeStyle=C.pink;c.setLineDash([3,3]);c.beginPath();c.moveTo(x,yp);c.lineTo(x,yz);c.stroke();c.restore();
  c.fillStyle='#fff';c.strokeStyle=C.blue;c.lineWidth=2;c.beginPath();c.arc(x,yp,5,0,7);c.fill();c.stroke();label(c,'예측',x+8,yp,C.blue,10);
  label(c,'K='+f2(cur.K),x+8,(yp+yz)/2,C.pink,10);drawChar(c,'asst','report',Math.min(W-20,x+58),Math.max(22,Math.min(H-40,yh+26)),30)}
 stamp(c,W,ST);
 /* 고리: 위 = 예측 두 줄, 아래 = 갱신 세 줄 */
 var g=fit($('cv3l')),gc=g.c,GW=g.W,GH=g.H,names=['예측 x̂⁻','예측 P⁻','K 계산','갱신 x̂','갱신 P'],act=Math.min(4,Math.floor(S3.ph*5)),r=rows[i-1]||rows[0];
 var vals=['x̂⁻ = '+f2(r.xp),'P⁻ = '+f2(r.Pp),'K = '+f2(r.K),'x̂ = '+f2(r.xh),'P = '+f2(r.P)],bw=Math.min(112,(GW-36)/3),bh=Math.min(40,GH*.3),gx=(GW-3*bw)/4,y1=GH*.12,y2=GH*.58;
 var pos=[[gx+bw*0.5+gx*0.5,y1],[gx*2.5+bw*1.5,y1],[gx,y2],[gx*2+bw,y2],[gx*3+bw*2,y2]];
 pos[0][0]=GW/2-bw-gx/2;pos[1][0]=GW/2+gx/2;
 var col=function(k){return k<2?C.blue:k===2?C.pink:C.green};
 gc.strokeStyle='#aab4bf';gc.lineWidth=1.5;
 arrow(gc,pos[0][0]+bw+2,y1+bh/2,pos[1][0]-2,y1+bh/2,'#8a96a3',1.8);
 gc.beginPath();gc.moveTo(pos[1][0]+bw/2,y1+bh);gc.lineTo(pos[1][0]+bw/2,(y1+bh+y2)/2);gc.lineTo(pos[2][0]+bw/2,(y1+bh+y2)/2);gc.stroke();arrow(gc,pos[2][0]+bw/2,(y1+bh+y2)/2,pos[2][0]+bw/2,y2-2,'#8a96a3',1.8);
 arrow(gc,pos[2][0]+bw+2,y2+bh/2,pos[3][0]-2,y2+bh/2,'#8a96a3',1.8);arrow(gc,pos[3][0]+bw+2,y2+bh/2,pos[4][0]-2,y2+bh/2,'#8a96a3',1.8);
 gc.save();gc.setLineDash([3,3]);gc.beginPath();gc.moveTo(pos[4][0]+bw/2,y2+bh);gc.lineTo(pos[4][0]+bw/2,GH-4);gc.lineTo(4,GH-4);gc.lineTo(4,y1+bh/2);gc.stroke();gc.restore();arrow(gc,4,y1+bh/2,pos[0][0]-2,y1+bh/2,'#8a96a3',1.5);
 for(var k=0;k<5;k++){var on=k===act,bx=pos[k][0],by=pos[k][1];gc.fillStyle=on?col(k):'#fff';gc.strokeStyle=col(k);gc.lineWidth=2;rr(gc,bx,by,bw,bh,8);gc.fill();gc.stroke();
  gc.fillStyle=on?'#fff':C.ink;gc.font='700 10px '+FONT;gc.textAlign='center';gc.textBaseline='middle';gc.fillText(names[k],bx+bw/2,by+bh*.32);gc.font='500 10px '+FONT;gc.fillText(vals[k],bx+bw/2,by+bh*.72)}
 label(gc,r.t+'초째 · 다음 초로 ↺',GW-6,GH-12,C.amber,10,'right');
 /* K·P */
 var kp=fit($('cv3k')),kc=kp.c,n=Math.min(60,rows.length),F2=frame(kc,kp.W,kp.H,{xmin:1,xmax:n,ymin:0,ymax:Math.max(4,rows[0].Pp)*1.05,l:24,xlab:'초'});
 var pk=[],pp=[];for(var t=0;t<n;t++){pk.push([F2.X(t+1),F2.Y(rows[t].K*4)]);pp.push([F2.X(t+1),F2.Y(rows[t].P)])}line(kc,pp,C.amber,2);line(kc,pk,C.pink,2);
 var ci=Math.min(n,i);if(ci>=1){dots(kc,[pk[ci-1]],C.pink,4);dots(kc,[pp[ci-1]],C.amber,4)}label(kc,'K×4',kp.W-34,F2.Y(rows[n-1].K*4)-9,C.pink,10);label(kc,'P',kp.W-16,F2.Y(rows[n-1].P)+9,C.amber,10)}
['q3','r3'].forEach(function(id){$(id).addEventListener('input',function(){run3();lastRow3=-1})});
$('pl3').addEventListener('click',function(){S3.play=!S3.play;this.textContent=S3.play?'멈춤':'재생';this.setAttribute('aria-pressed',S3.play?'true':'false')});
$('st3').addEventListener('click',function(){S3.play=false;$('pl3').textContent='재생';$('pl3').setAttribute('aria-pressed','false');S3.ph=0;S3.i++;if(S3.i>S3.rows.length)S3.i=1});
$('rs3').addEventListener('click',function(){S3.i=1;S3.ph=0});
$('hand3').addEventListener('click',function(){$('q3').value=40;$('r3').value=20;T3.q3=true;run3();S3.i=4;S3.ph=0;S3.play=false;$('pl3').textContent='재생';$('pl3').setAttribute('aria-pressed','false');lastRow3=4;table3()});
if(!S3.play){$('pl3').textContent='재생';$('pl3').setAttribute('aria-pressed','false')}

/* ═════════ ④ 비용 지도 ═════════ */
var S4={u1:1,u2:1},T4={};var M4=Mission('ms4',['울타리 안 4.85 아래','λ = 0 해 보기','울타리 ±0.5 테두리 확인']);
touch(['u41','u42','lm4','fn4','cv4','best4','free4'],T4);
var heat=document.createElement('canvas'),heatLam=-1,HR=150;
function lam4(){return +$('lm4').value/20}function fen4(){return +$('fn4').value/100}
function buildHeat(lam){heat.width=HR;heat.height=HR;var hc=heat.getContext('2d'),im=hc.createImageData(HR,HR),fr=SIM.free4(lam),jmin=SIM.J4(fr[0],fr[1],lam),jmax=SIM.J4(-2,-2,lam);
 for(var y=0;y<HR;y++)for(var x=0;x<HR;x++){var u1=-2+4*(x+.5)/HR,u2=2-4*(y+.5)/HR,j=SIM.J4(u1,u2,lam),t=Math.min(1,Math.log(1+j-jmin)/Math.log(1+jmax-jmin)),
  r=Math.round(58+(246-58)*t),g=Math.round(26+(240-26)*t),b=Math.round(110+(252-110)*t),k=(y*HR+x)*4;
  im.data[k]=r;im.data[k+1]=g;im.data[k+2]=b;im.data[k+3]=255}hc.putImageData(im,0,0);heatLam=lam}
function upd4(from){var lam=lam4(),f=fen4();if(from!=='slider'){$('u41').value=Math.round(S4.u1*100);$('u42').value=Math.round(S4.u2*100)}
 $('u41o').textContent=f2(S4.u1);$('u42o').textContent=f2(S4.u2);$('lm4o').textContent=f2(lam);$('fn4o').textContent='±'+f2(f);
 var j=SIM.J4(S4.u1,S4.u2,lam),bx=SIM.box4(lam,f),jb=SIM.J4(bx[0],bx[1],lam),inF=Math.abs(S4.u1)<=f+1e-9&&Math.abs(S4.u2)<=f+1e-9;
 $('n4a').textContent=f2(j);$('n4b').textContent=f2(jb);$('n4c').textContent=inF?'예':'아니오 (땡!)';setBar('b4a',j/12);setBar('b4b',jb/12);setBar('b4c',inF?1:0.04);
 var ok1=T4.u41||T4.u42||T4.cv4||T4.best4;if(ok1&&inF&&Math.abs(f-1)<1e-9&&j<4.85)M4.set(0,true);
 if(T4.lm4&&lam===0)M4.set(1,true);
 var onEdge=Math.abs(Math.max(Math.abs(bx[0]),Math.abs(bx[1]))-f)<1e-6;if(T4.fn4&&f<=0.5+1e-9&&onEdge)M4.set(2,true);
 var fr=SIM.free4(lam);
 if(!inF)msg('msg4','X3: 땡! ('+f2(S4.u1)+', '+f2(S4.u2)+')는 울타리 ±'+f2(f)+' 밖이라 수레가 실제로 할 수 없는 계획입니다. 비용이 작아도 고를 수 없어요.',false);
 else if(lam===0)msg('msg4','λ = 0이면 페달을 아낄 까닭이 없어, 울타리가 없을 때 최적은 (3, −3)입니다. 확 밟고 확 서기. 울타리 안 최적은 ('+f2(bx[0])+', '+f2(bx[1])+'), 비용 '+f2(jb)+'입니다.',true);
 else if(j<=jb+0.005)msg('msg4','울타리 안 최적 계획입니다! ('+f2(S4.u1)+', '+f2(S4.u2)+'), 비용 '+f2(j)+'. 울타리가 없다면 ('+f2(fr[0])+', '+f2(fr[1])+')로 '+f2(SIM.J4(fr[0],fr[1],lam))+'까지 내려갑니다.',true);
 else msg('msg4','지금 계획은 최적보다 '+f2(j-jb)+' 비쌉니다. 지도에서 더 진한 쪽으로 옮겨 보세요.');
 draw4()}
function draw4(){var lam=lam4(),f=fen4();if(heatLam!==lam)buildHeat(lam);var o=fit($('cv4')),c=o.c,W=o.W,H=o.H,pad=28,sz=Math.min(W,H)-pad-8,x0=pad,y0=6;
 c.imageSmoothingEnabled=true;c.drawImage(heat,x0,y0,sz,sz);var X=function(u){return x0+(u+2)/4*sz},Y=function(u){return y0+(2-u)/4*sz};
 c.strokeStyle='rgba(255,255,255,.5)';c.lineWidth=1;[-1,0,1].forEach(function(v){c.beginPath();c.moveTo(X(v),y0);c.lineTo(X(v),y0+sz);c.stroke();c.beginPath();c.moveTo(x0,Y(v));c.lineTo(x0+sz,Y(v));c.stroke()});
 c.font='500 10px '+FONT;c.fillStyle='#5b6874';c.textAlign='center';c.textBaseline='top';[-2,-1,0,1,2].forEach(function(v){c.fillText(v,X(v),y0+sz+3)});c.textAlign='right';c.textBaseline='middle';[-2,-1,0,1,2].forEach(function(v){c.fillText(v,x0-4,Y(v))});
 label(c,'u₁ →',x0+sz-14,y0+sz+14,C.ink,11,'center');label(c,'u₂',10,y0+8,C.ink,11,'center');
 c.save();c.strokeStyle='#fff';c.lineWidth=5;c.strokeRect(X(-f),Y(f),X(f)-X(-f),Y(-f)-Y(f));c.strokeStyle=C.amber;c.lineWidth=2.5;c.setLineDash([7,4]);c.strokeRect(X(-f),Y(f),X(f)-X(-f),Y(-f)-Y(f));c.restore();
 label(c,'울타리 ±'+f2(f),X(f)-4,Y(f)-9,C.amber,11,'right');
 var fr=SIM.free4(lam),bx=SIM.box4(lam,f),fx=Math.max(-2,Math.min(2,fr[0])),fy=Math.max(-2,Math.min(2,fr[1])),outside=fx!==fr[0]||fy!==fr[1];
 label(c,'☆',X(fx),Y(fy),'#fff',20,'center');if(outside)label(c,'☆ 지도 밖 ('+f1(fr[0])+', '+f1(fr[1])+')',X(fx)+(fx>0?-8:8),Y(fy)+(fy<0?-14:14),C.ink,10,fx>0?'right':'left');
 label(c,'★',X(bx[0]),Y(bx[1]),C.amber,22,'center');
 var px=X(Math.max(-2,Math.min(2,S4.u1))),py=Y(Math.max(-2,Math.min(2,S4.u2)));c.fillStyle='#fff';c.strokeStyle=C.pink;c.lineWidth=3;c.beginPath();c.arc(px,py,7,0,7);c.fill();c.stroke();
 drawChar(c,'x3','hint',X(f)+16>x0+sz?X(f)-14:X(f)+14,Y(-f)-14,26);
 /* 위치 그래프 */
 var t=fit($('cv4t')),tc=t.c,F=frame(tc,t.W,t.H,{xmin:0,xmax:2.2,ymin:-1,ymax:Math.max(5,2*S4.u1+S4.u2+0.5),xlab:'초',l:24,yt:[0,3]});
 tc.save();tc.strokeStyle=C.red;tc.setLineDash([5,4]);tc.beginPath();tc.moveTo(F.X(0),F.Y(3));tc.lineTo(F.X(2.2),F.Y(3));tc.stroke();tc.restore();label(tc,'목표 3',F.X(.05),F.Y(3)-9,C.red,10);
 var mine=[[0,0],[1,S4.u1],[2,2*S4.u1+S4.u2]],best=[[0,0],[1,bx[0]],[2,2*bx[0]+bx[1]]];
 line(tc,best.map(function(p){return[F.X(p[0]),F.Y(p[1])]}),C.amber,2,[4,3]);line(tc,mine.map(function(p){return[F.X(p[0]),F.Y(p[1])]}),C.pink,2.5);dots(tc,mine.map(function(p){return[F.X(p[0]),F.Y(p[1])]}),C.pink,4);
 /* 쌓은 막대 */
 var b=fit($('cv4b')),bc=b.c,pm=SIM.parts4(S4.u1,S4.u2,lam),pb=SIM.parts4(bx[0],bx[1],lam),mx=Math.max(8,pm[0]+pm[1]+pm[2],pb[0]+pb[1]+pb[2]),cols=[C.red,'#e07a5f',C.purple],lw=60,bw=b.W-lw-40;
 [['내 계획',pm],['★ 최적',pb]].forEach(function(row,i){var y=12+i*(b.H/2-4),h=Math.min(22,b.H/2-20),x=lw;bc.fillStyle='#5b6874';bc.font='500 11px '+FONT;bc.textAlign='right';bc.textBaseline='middle';bc.fillText(row[0],lw-6,y+h/2);
  row[1].forEach(function(v,k){var w=bw*v/mx;bc.fillStyle=cols[k];bc.fillRect(x,y,w,h);x+=w});bc.fillStyle=C.ink;bc.textAlign='left';bc.font='700 11px '+FONT;bc.fillText(f2(row[1][0]+row[1][1]+row[1][2]),x+4,y+h/2)});
 bc.font='500 10px '+FONT;bc.textAlign='left';bc.textBaseline='bottom';var lx=lw;[['1초 빗나감²',cols[0]],['2초 빗나감²',cols[1]],['λ×페달²',cols[2]]].forEach(function(a){bc.fillStyle=a[1];bc.fillRect(lx,b.H-12,9,9);bc.fillStyle='#5b6874';bc.fillText(a[0],lx+12,b.H-2);lx+=bc.measureText(a[0]).width+24})}
$('u41').addEventListener('input',function(){S4.u1=+this.value/100;upd4('slider')});$('u42').addEventListener('input',function(){S4.u2=+this.value/100;upd4('slider')});
$('lm4').addEventListener('input',function(){upd4()});$('fn4').addEventListener('input',function(){upd4()});
$('best4').addEventListener('click',function(){var b=SIM.box4(lam4(),fen4());S4.u1=Math.round(b[0]*100)/100;S4.u2=Math.round(b[1]*100)/100;if(Math.abs(S4.u1-b[0])>0.004||Math.abs(S4.u2-b[1])>0.004){S4.u1=b[0];S4.u2=b[1]}upd4()});
$('free4').addEventListener('click',function(){var b=SIM.free4(lam4());S4.u1=b[0];S4.u2=b[1];upd4()});
$('cv4').addEventListener('click',function(e){var r=this.getBoundingClientRect(),pad=28,sz=Math.min(r.width,r.height)-pad-8,u1=-2+(e.clientX-r.left-pad)/sz*4,u2=2-(e.clientY-r.top-6)/sz*4;if(u1<-2||u1>2||u2<-2||u2>2)return;S4.u1=Math.round(u1*100)/100;S4.u2=Math.round(u2*100)/100;upd4()});

/* ═════════ ⑤ 다시 계산 ═════════ */
var S5={mode:'mpc',play:!reduce,acc:0,visN:{}},T5={};var M5=Mission('ms5',['바람 0.3 이상 비교','N = 1과 N ≥ 10 비교','울타리 ±0.4에서 0회']);
touch(['n5','w5','f5','m5o','m5r','we5'],T5);S5.west=false;
function p5(){return{N:+$('n5').value,w:+$('w5').value/100,f:+$('f5').value/100}}
function reset5(){S5.dh=0;S5.k=0;S5.p=0;S5.v=0;S5.warm=null;S5.plan=null;S5.oplan=null;S5.pi=0;S5.hist=[];S5.viol=0;S5.sumE=0;S5.acc=0;S5.prevP=0;step5plan()}
function step5plan(){var q=p5(),r=SIM.target5(S5.k);if(S5.mode==='mpc'){S5.plan=SIM.mpcPlan(S5.p,S5.v,r,q.N,0.5,0.3,q.f,S5.warm,S5.west?S5.dh:0);S5.warm=S5.plan.u;S5.cu=S5.plan.u[0];S5.cp=S5.plan.p}
 else{if(S5.k%12===0||!S5.oplan){S5.oplan=SIM.mpcPlan(S5.p,S5.v,r,Math.max(q.N,12),0.5,0.3,q.f,null);S5.pi=0}S5.cu=S5.oplan.u[S5.pi]||0;S5.cp=S5.oplan.p.slice(S5.pi);S5.pi++}}
function adv5(){var q=p5(),r=SIM.target5(S5.k),wd=SIM.wind5(S5.k,q.w);if(Math.abs(S5.cu)>q.f+1e-9)S5.viol++;S5.prevP=S5.p;var vp=S5.v+S5.cu+S5.dh;S5.v+=S5.cu+wd;S5.p+=S5.v;var pv=SIM.railStep(S5.p,S5.v);S5.p=pv[0];S5.v=pv[1];if(S5.west&&S5.mode==='mpc')S5.dh+=0.3*(S5.v-vp);S5.hist.push({k:S5.k,r:r,p:S5.p,u:S5.cu,wd:wd});if(S5.hist.length>200)S5.hist.shift();S5.sumE+=Math.abs(S5.p-r);S5.k++;S5.wd=wd;
 if(S5.k>=96)reset5();else step5plan();upd5()}
function upd5(){var q=p5(),h=S5.hist,last=h[h.length-1];$('n5o').textContent=q.N+'걸음';$('w5o').textContent=f2(q.w);$('f5o').textContent='±'+f2(q.f);
 var cur=last?Math.abs(last.p-last.r):0,mean=h.length?S5.sumE/S5.k:0;$('n5a').textContent=f2(cur)+' m';$('n5b').textContent=f2(mean)+' m';$('n5c').textContent=S5.viol+'회';setBar('b5a',cur/8);setBar('b5b',mean/8);setBar('b5c',S5.viol/10)}
function cmp5(){var q=p5(),a=SIM.lv5('mpc',q.N,q.w,q.f,96,0.5,0.3,S5.west),b=SIM.lv5('open',q.N,q.w,q.f),a0=S5.west?SIM.lv5('mpc',q.N,q.w,q.f):a;S5.cmp={a:a,b:b};
 $('n5d').textContent=f2(a.offset)+' m';setBar('b5d',Math.abs(a.offset)/1);
 if(T5.w5&&q.w>=0.3)M5.set(0,true);S5.visN[q.N]=SIM.lv5('mpc',q.N,0.1,1).over;if(S5.visN[1]!=null&&Object.keys(S5.visN).some(function(k){return +k>=10}))M5.set(1,true);
 if(T5.f5&&q.f<=0.4+1e-9&&a.viol===0)M5.set(2,true);
 if(S5.west&&q.w>=0.1)msg('msg5','X1의 바람 추정 켬: 정착 뒤 한쪽 치우침 '+f2(a0.offset)+' m → '+f2(a.offset)+' m. 모델에 없던 바람을 추정해 넣으니 남은 오차가 줄었습니다(오프셋 없는 MPC).',true);
 else if(q.N===1)msg('msg5','N = 1: 한 걸음 앞만 봅니다. 목표 앞에서 멈춰야 한다는 걸 늦게 알아 최대 '+f2(S5.visN[1])+' m 지나칩니다. N을 10으로 올려 비교해 보세요.',false);
 else if(q.w>=0.3)msg('msg5','바람 '+f2(q.w)+': 매 초 다시 계산은 평균 '+f2(a.mean)+' m, 한 번 계획 고집은 '+f2(b.mean)+' m 빗나갑니다. 다만 다시 계산해도 한쪽으로 '+f2(a.offset)+' m 비켜 서 있어요. "X1의 바람 추정"을 켜 보세요.',true);
 else if(q.f<=0.4)msg('msg5','울타리 ±'+f2(q.f)+': 넘은 횟수 '+a.viol+'회. 계산 안에 울타리가 들어 있어 넘지 않습니다. 대신 평균 빗나감은 '+f2(a.mean)+' m로 늘었어요.',a.viol===0);
 else msg('msg5','지금 설정: 다시 계산 '+f2(a.mean)+' m, 한 번 계획 '+f2(b.mean)+' m. 바람을 키워 보세요.');
 var o=fit($('cv5c'));hbars(o.c,o.W,o.H,[{l:'매 초 다시 계산',v:a.mean,c:C.purple},{l:'한 번 계획 고집',v:b.mean,c:C.gray}],Math.max(2,a.mean,b.mean)*1.15,function(v){return f2(v)+' m'})}
function frame5(dt){var stepT=reduce?0.9:0.34;if(S5.play){S5.acc+=dt;if(S5.acc>=stepT){S5.acc=0;adv5()}}var fr=Math.min(1,S5.acc/stepT);
 var o=fit($('cv5')),c=o.c,W=o.W,H=o.H,X=function(v){return 30+(v+9)/18*(W-60)},ry=H*.62,q=p5(),r=SIM.target5(S5.k),pd=S5.prevP+(S5.p-S5.prevP)*(S5.play?fr:1);
 c.strokeStyle='#aab4bf';c.lineWidth=3;c.beginPath();c.moveTo(X(-9),ry);c.lineTo(X(9),ry);c.stroke();c.font='500 10px '+FONT;c.fillStyle='#5b6874';c.textAlign='center';c.textBaseline='top';for(var v=-8;v<=8;v+=2){c.fillRect(X(v)-.5,ry-4,1,8);c.fillText(v,X(v),ry+8)}
 c.strokeStyle=C.red;c.lineWidth=2;c.beginPath();c.moveTo(X(r),ry);c.lineTo(X(r),ry-46);c.stroke();c.fillStyle=C.red;c.beginPath();c.moveTo(X(r),ry-46);c.lineTo(X(r)+18,ry-40);c.lineTo(X(r),ry-34);c.fill();label(c,'목표 '+r+' m',X(r),ry-56,C.red,11,'center');
 if(S5.cp)S5.cp.forEach(function(pp,i){c.globalAlpha=Math.max(.15,1-i/(S5.cp.length+1));c.fillStyle=C.purple;c.beginPath();c.arc(X(Math.max(-9,Math.min(9,pp))),ry-14-i*2,3.5,0,7);c.fill()});c.globalAlpha=1;
 c.fillStyle=C.purple;rr(c,X(pd)-15,ry-14,30,18,5);c.fill();c.fillStyle='#fff';c.beginPath();c.arc(X(pd)-8,ry+5,4,0,7);c.arc(X(pd)+8,ry+5,4,0,7);c.fill();c.strokeStyle=C.ink;c.lineWidth=1.5;c.stroke();
 if(S5.wd)arrow(c,X(pd),ry+30,X(pd)+S5.wd*60,ry+30,C.green,3);label(c,'바람',X(pd),ry+42,C.green,10,'center');
 if(S5.cu!=null){arrow(c,X(pd),ry-24,X(pd)+S5.cu*40,ry-24,C.pink,2.5)}
 drawChar(c,'moa','report',22,22,36);label(c,S5.mode==='mpc'?'매 초 다시 계산 · N='+q.N:'한 번 계획 고집',44,18,C.purple,12);if(S5.west&&S5.mode==='mpc'){drawChar(c,'x1','hint',22,62,28);label(c,'X1 추정 바람 '+f2(S5.dh),44,62,C.green,11)}label(c,'초 '+S5.k+' / 96',44,36,'#5b6874',11);
 drawChar(c,'x3','hint',W-24,52,30);label(c,'X3 울타리 ±'+f2(q.f),W-44,52,C.amber,11,'right');stamp(c,W,ST);
 var h=S5.hist.slice(-48),tp=fit($('cv5p')),tc=tp.c,k0=h.length?h[0].k:0,F=frame(tc,tp.W,tp.H,{xmin:k0,xmax:k0+60,ymin:-9,ymax:9,l:22,yt:[-6,0,6],xlab:'초'});
 line(tc,h.map(function(o){return[F.X(o.k),F.Y(o.r)]}),C.red,2,[4,3]);line(tc,h.map(function(o){return[F.X(o.k),F.Y(o.p)]}),C.purple,2.4);
 if(S5.cp&&h.length){var lk=h[h.length-1].k;line(tc,[[F.X(lk),F.Y(h[h.length-1].p)]].concat(S5.cp.map(function(pp,i){return[F.X(lk+1+i),F.Y(Math.max(-9,Math.min(9,pp)))]})),C.purple,1.6,[2,3],.7)}
 var up=fit($('cv5u')),uc=up.c,F2=frame(uc,up.W,up.H,{xmin:k0,xmax:k0+60,ymin:-1.6,ymax:1.6,l:26,yt:[-1,0,1],xlab:'초'});uc.fillStyle='rgba(163,92,0,.10)';uc.fillRect(F2.x0,F2.Y(q.f),F2.w,F2.Y(-q.f)-F2.Y(q.f));
 uc.strokeStyle=C.amber;uc.setLineDash([4,3]);[q.f,-q.f].forEach(function(v){uc.beginPath();uc.moveTo(F2.x0,F2.Y(v));uc.lineTo(F2.x0+F2.w,F2.Y(v));uc.stroke()});uc.setLineDash([]);
 h.forEach(function(o){var x=F2.X(o.k),y=F2.Y(o.u);uc.fillStyle=C.pink;uc.fillRect(x-1.5,Math.min(y,F2.Y(0)),3,Math.abs(y-F2.Y(0)))})}
$('m5r').addEventListener('click',function(){S5.mode='mpc';press(this,$('m5o'));reset5();cmp5()});
$('m5o').addEventListener('click',function(){S5.mode='open';press(this,$('m5r'));reset5();cmp5()});
['n5','w5','f5'].forEach(function(id){$(id).addEventListener('input',function(){cmp5();upd5()});$(id).addEventListener('change',function(){reset5()})});
$('pl5').addEventListener('click',function(){S5.play=!S5.play;this.textContent=S5.play?'멈춤':'재생';this.setAttribute('aria-pressed',S5.play?'true':'false')});
$('rs5').addEventListener('click',function(){reset5();upd5()});
$('we5').addEventListener('click',function(){S5.west=!S5.west;this.setAttribute('aria-pressed',S5.west?'true':'false');this.lastChild.textContent=S5.west?'X1의 바람 추정 끄기':'X1의 바람 추정 켜기';reset5();cmp5();upd5()});
if(!S5.play){$('pl5').textContent='재생';$('pl5').setAttribute('aria-pressed','false')}

/* ═════════ ⑥ 합체 ═════════ */
var S6={kf:true,play:!reduce,i:0,acc:0},T6={};var M6=Mission('ms6',['두 방식 흔들림 비교','잡음 3 m에서 칼만 쪽 거리 확인','빠른 초파리 관찰']);
touch(['s6','v6','m6k','m6z'],T6);
var SPD=['','느림','보통','빠름'];
function p6(){return{sig:+$('s6').value/10,spd:+$('v6').value}}
function run6(){var q=p6();S6.A=SIM.lv6(true,q.sig,q.spd);S6.B=SIM.lv6(false,q.sig,q.spd);$('s6o').textContent=f1(q.sig)+' m';$('v6o').textContent=SPD[q.spd];
 var A=S6.A,B=S6.B;$('say6a').textContent=f2(A.jit);$('say6b').textContent=f2(B.jit);
 if(T6.m6k&&T6.m6z)M6.set(0,true);else if(T6.m6z)M6.set(0,true);
 if(T6.s6&&q.sig>=3&&A.dist<B.dist)M6.set(1,true);if(T6.v6&&q.spd===3)M6.set(2,true);
 if(q.spd===3)msg('msg6','빠른 초파리: 칼만 쪽 거리 '+f2(A.dist)+' m, 레이더 그대로 '+f2(B.dist)+' m. 칼만 팀이 "초파리는 방향을 천천히 바꾼다"(작은 Q)고 적어 둔 탓에 늦습니다. 채점의 검사 ③에서 다시 봅니다.',false);
 else if(q.sig>=3)msg('msg6','잡음 '+f1(q.sig)+' m: 칼만 쪽 거리 '+f2(A.dist)+' m, 레이더 그대로 '+f2(B.dist)+' m. 흔들림이 클수록 거르는 효과가 커집니다.',A.dist<B.dist);
 else msg('msg6','페달 흔들림: 칼만 '+f2(A.jit)+' vs 레이더 그대로 '+f2(B.jit)+' ('+pct(1-A.jit/B.jit)+' 줄어듦). 거리: '+f2(A.dist)+' m vs '+f2(B.dist)+' m. 울타리에 닿은 시간: 칼만 '+pct(A.hit)+', 레이더 그대로 '+pct(B.hit)+' — 튀는 목표를 쫓느라 페달을 끝까지 밟는 일이 잦습니다.',A.jit<B.jit);
 var o=fit($('cv6s'));hbars(o.c,o.W,o.H,[{l:'추정 오차 · 칼만',v:A.est,c:C.blue},{l:'추정 오차 · 레이더',v:B.est,c:C.gray},{l:'거리 · 칼만',v:A.dist,c:C.purple},{l:'거리 · 레이더',v:B.dist,c:'#b9a6dd'},{l:'흔들림 · 칼만',v:A.jit,c:C.pink},{l:'흔들림 · 레이더',v:B.jit,c:'#e7a9c2'}],Math.max(A.est,B.est,A.dist,B.dist,A.jit,B.jit)*1.12,f2);
 $('n6a').textContent=f2((S6.kf?A:B).est)+' m';$('n6b').textContent=f2((S6.kf?A:B).dist)+' m';$('n6c').textContent=f2((S6.kf?A:B).jit);setBar('b6a',(S6.kf?A:B).est/4);setBar('b6b',(S6.kf?A:B).dist/4);setBar('b6c',(S6.kf?A:B).jit/1.2);$('n6d').textContent=pct((S6.kf?A:B).hit);setBar('b6d',(S6.kf?A:B).hit)}
function frame6(dt){var stepT=reduce?0.9:0.3;if(S6.play){S6.acc+=dt;if(S6.acc>=stepT){S6.acc=0;S6.i=(S6.i+1)%S6.A.rows.length}}var fr=S6.play?Math.min(1,S6.acc/stepT):1;
 var run=S6.kf?S6.A:S6.B,oth=S6.kf?S6.B:S6.A,rows=run.rows,i=S6.i,r=rows[i],rp=rows[Math.max(0,i-1)],o=fit($('cv6')),c=o.c,W=o.W,H=o.H,X=function(v){return 30+(v+9)/18*(W-60)},ry=H*.7,q=p6();
 var lerp=function(a,b){return a+(b-a)*fr};
 c.strokeStyle='#aab4bf';c.lineWidth=3;c.beginPath();c.moveTo(X(-9),ry);c.lineTo(X(9),ry);c.stroke();c.font='500 10px '+FONT;c.fillStyle='#5b6874';c.textAlign='center';c.textBaseline='top';for(var v=-8;v<=8;v+=4){c.fillRect(X(v)-.5,ry-4,1,8);c.fillText(v,X(v),ry+8)}
 for(var j=Math.max(0,i-5);j<=i;j++){var rz=rows[j];c.globalAlpha=.25+.75*(j-i+5)/5;c.fillStyle=C.gray;c.beginPath();c.arc(X(Math.max(-9,Math.min(9,rz.z))),ry-62,4,0,7);c.fill()}c.globalAlpha=1;label(c,'레이더',X(-9)+2,ry-78,'#6b7784',10);
 var fx=lerp(rp.x,r.x);drawChar(c,'fly','point',X(fx),ry-96,40,true);c.strokeStyle='rgba(201,48,44,.35)';c.setLineDash([2,3]);c.beginPath();c.moveTo(X(fx),ry-76);c.lineTo(X(fx),ry);c.stroke();c.setLineDash([]);
 var tx=lerp(rp.tgt,r.tgt);c.strokeStyle=S6.kf?C.blue:'#6b7784';c.lineWidth=3;c.beginPath();c.arc(X(tx),ry-36,9,0,7);c.stroke();label(c,S6.kf?'칼만 추정 (MPC 목표)':'레이더 숫자 (MPC 목표)',X(tx),ry-52,S6.kf?C.blue:'#6b7784',10,'center');
 if(r.plan)r.plan.p.forEach(function(pp,k){c.globalAlpha=Math.max(.15,1-k/9);c.fillStyle=C.purple;c.beginPath();c.arc(X(Math.max(-9,Math.min(9,pp))),ry-16-k*1.5,3,0,7);c.fill()});c.globalAlpha=1;
 var px=lerp(rp.p,r.p);c.fillStyle=C.purple;rr(c,X(px)-15,ry-14,30,18,5);c.fill();c.fillStyle='#fff';c.strokeStyle=C.ink;c.lineWidth=1.5;c.beginPath();c.arc(X(px)-8,ry+5,4,0,7);c.arc(X(px)+8,ry+5,4,0,7);c.fill();c.stroke();
 arrow(c,X(px),ry+24,X(px)+r.u*40,ry+24,C.pink,2.5);label(c,'페달',X(px),ry+36,C.pink,10,'center');
 drawChar(c,S6.kf?'asst':'robo',S6.kf?'firm':'calc',22,22,36);label(c,S6.kf?'칼만 추정을 넣기':'레이더 그대로 넣기',44,18,S6.kf?C.blue:C.teal,12);label(c,'초 '+r.k+' / '+rows.length,44,36,'#5b6874',11);stamp(c,W,ST);
 var a=Math.max(0,i-60),win=rows.slice(a,i+1),tp=fit($('cv6p')),tc=tp.c,F=frame(tc,tp.W,tp.H,{xmin:a+1,xmax:a+61,ymin:-9,ymax:9,l:22,yt:[-6,0,6],xlab:'초'});
 line(tc,win.map(function(o){return[F.X(o.k),F.Y(o.x)]}),C.red,2.2);dots(tc,win.map(function(o){return[F.X(o.k),F.Y(Math.max(-9,Math.min(9,o.z)))]}),C.gray,1.6,.6);line(tc,win.map(function(o){return[F.X(o.k),F.Y(o.tgt)]}),S6.kf?C.blue:'#9aa5b1',1.8);line(tc,win.map(function(o){return[F.X(o.k),F.Y(o.p)]}),C.purple,2.4);
 var up=fit($('cv6u')),uc=up.c,F2=frame(uc,up.W,up.H,{xmin:a+1,xmax:a+61,ymin:-1.2,ymax:1.2,l:24,yt:[-1,0,1],xlab:'초'}),ow=oth.rows.slice(a,i+1);
 line(uc,ow.map(function(o){return[F2.X(o.k),F2.Y(o.u)]}),'#c3cad2',1.6);line(uc,win.map(function(o){return[F2.X(o.k),F2.Y(o.u)]}),C.pink,2.2);label(uc,'회색 = 다른 방식',F2.x0+4,F2.y0+8,'#8a96a3',10);
 /* 고리 흐름 */
 var g=fit($('cv6f')),gc=g.c,names=[['레이더','z = '+f1(r.z),C.gray],['칼만 필터','x̂ = '+f1(r.xh),C.blue],['MPC','u = '+f2(r.u),C.purple],['수레','p = '+f1(r.p),C.teal]],n=4,bw=Math.min(118,(g.W-40)/4-10),gap=(g.W-n*bw)/(n+1),by=g.H/2-18;
 var ph=fr*n;for(var k=0;k<n;k++){var bx=gap+k*(bw+gap),on=Math.floor(ph)===k,skip=(!S6.kf&&k===1);gc.globalAlpha=skip?.35:1;gc.fillStyle=on?names[k][2]:'#fff';gc.strokeStyle=names[k][2];gc.lineWidth=2;rr(gc,bx,by,bw,36,9);gc.fill();gc.stroke();
  gc.fillStyle=on?'#fff':C.ink;gc.font='700 11px '+FONT;gc.textAlign='center';gc.textBaseline='middle';gc.fillText(names[k][0],bx+bw/2,by+11);gc.font='500 10px '+FONT;gc.fillText(skip?'건너뜀':names[k][1],bx+bw/2,by+25);gc.globalAlpha=1;
  if(k<n-1)arrow(gc,bx+bw+3,by+18,bx+bw+gap-3,by+18,'#8a96a3',2)}
 gc.strokeStyle='#8a96a3';gc.lineWidth=1.5;gc.setLineDash([4,3]);gc.beginPath();gc.moveTo(gap+3*(bw+gap)+bw/2,by+36);gc.lineTo(gap+3*(bw+gap)+bw/2,by+50);gc.lineTo(gap+bw/2,by+50);gc.lineTo(gap+bw/2,by+38);gc.stroke();gc.setLineDash([]);
 var pk=Math.min(n-1,Math.floor(ph)),pf=ph-pk,pxl=gap+pk*(bw+gap)+bw/2+pf*(bw+gap);if(pk===n-1)pxl=gap+pk*(bw+gap)+bw/2;gc.fillStyle=C.amber;gc.beginPath();gc.arc(pxl,by-8,5,0,7);gc.fill();
 if(i%10===0){$('n6a').textContent=f2(run.est)+' m'}}
$('m6k').addEventListener('click',function(){S6.kf=true;press(this,$('m6z'));run6()});$('m6z').addEventListener('click',function(){S6.kf=false;press(this,$('m6k'));run6()});
['s6','v6'].forEach(function(id){$(id).addEventListener('input',function(){run6()})});
$('pl6').addEventListener('click',function(){S6.play=!S6.play;this.textContent=S6.play?'멈춤':'재생';this.setAttribute('aria-pressed',S6.play?'true':'false')});
$('rs6').addEventListener('click',function(){S6.i=0});
if(!S6.play){$('pl6').textContent='재생';$('pl6').setAttribute('aria-pressed','false')}

/* ═════════ 채점 ═════════ */
var SC=SIM.score();
$('kpiCut').textContent=pct(SC.cutKF);$('sumKpi').textContent='위치 오차 '+pct(SC.cutKF)+' ↓, 페달 흔들림 '+pct(SC.cutJ)+' ↓ (모형)';
var guess=null;document.querySelectorAll('.gs').forEach(function(b){b.addEventListener('click',function(){guess=+b.dataset.g;document.querySelectorAll('.gs').forEach(function(x){x.setAttribute('aria-pressed',x===b?'true':'false')})})});
function starStr(n){var s='';for(var i=0;i<5;i++)s+=i<n?'★':'☆';return s}
function drawScore(){var S=SC,a=fit($('cvS1'));hbars(a.c,a.W,a.H,[{l:'레이더 그대로',v:S.base.raw,c:C.gray},{l:'칼만 추정',v:S.base.est,c:C.blue}],S.base.raw*1.25,function(v){return f2(v)+' m'});
 var b=fit($('cvS2'));hbars(b.c,b.W,b.H,[{l:'흔들림 · 레이더',v:S.raw.jit,c:'#e7a9c2'},{l:'흔들림 · 칼만',v:S.base.jit,c:C.pink},{l:'거리 · 레이더',v:S.raw.dist,c:'#b9a6dd'},{l:'거리 · 칼만',v:S.base.dist,c:C.purple}],Math.max(S.raw.jit,S.raw.dist)*1.25,f2);
 /* 거미줄 */
 var r=fit($('cvS3')),c=r.c,W=r.W,H=r.H,cx=W/2,cy=H/2+8,R=Math.min(W,H)*.33,ax=['위치 정확도','페달 부드러움','따라가기','잡음 2배','빠른 초파리'],
  raw2=SIM.lv6(false,3,2),fastRaw=SIM.lv6(false,1.5,3),
  A=[S.base.est,S.base.jit,S.base.dist,S.n2.dist,S.fast.dist],B=[S.raw.est,S.raw.jit,S.raw.dist,raw2.dist,fastRaw.dist];
 var sa=A.map(function(v,i){return Math.min(A[i],B[i])/v}),sb=B.map(function(v,i){return Math.min(A[i],B[i])/v});
 for(var g=1;g<=4;g++){c.strokeStyle=C.rule;c.beginPath();for(var k=0;k<=5;k++){var an=-Math.PI/2+k*2*Math.PI/5,x=cx+Math.cos(an)*R*g/4,y=cy+Math.sin(an)*R*g/4;k?c.lineTo(x,y):c.moveTo(x,y)}c.stroke()}
 ax.forEach(function(t,k){var an=-Math.PI/2+k*2*Math.PI/5;c.strokeStyle=C.rule;c.beginPath();c.moveTo(cx,cy);c.lineTo(cx+Math.cos(an)*R,cy+Math.sin(an)*R);c.stroke();label(c,t,cx+Math.cos(an)*(R+22),cy+Math.sin(an)*(R+14),C.ink,11,'center')});
 [[sb,'rgba(138,150,163,.25)','#6b7784'],[sa,'rgba(30,85,200,.18)',C.blue]].forEach(function(s){c.fillStyle=s[1];c.strokeStyle=s[2];c.lineWidth=2;c.beginPath();s[0].forEach(function(v,k){var an=-Math.PI/2+k*2*Math.PI/5,x=cx+Math.cos(an)*R*v,y=cy+Math.sin(an)*R*v;k?c.lineTo(x,y):c.moveTo(x,y)});c.closePath();c.fill();c.stroke()});
 label(c,'파랑 = 칼만 + MPC',8,12,C.blue,11);label(c,'회색 = 레이더 그대로 + MPC',8,28,'#6b7784',11);label(c,'바깥일수록 좋음 (두 방식 중 나은 쪽 = 끝)',8,44,'#5b6874',10)}
$('reveal').addEventListener('click',function(){var S=SC,box=$('scorebox');box.classList.add('open');
 $('sk').innerHTML='<p class="stars">'+starStr(S.starK)+'</p><p>위치 오차: 레이더 '+f2(S.base.raw)+' m → 칼만 '+f2(S.base.est)+' m, <b>'+pct(S.cutKF)+' 감소</b></p>';
 $('sp').innerHTML='<p class="stars">'+starStr(S.starM)+'</p><p>페달 흔들림: '+f2(S.raw.jit)+' → '+f2(S.base.jit)+', <b>'+pct(S.cutJ)+' 감소</b>. 평균 거리 '+f2(S.raw.dist)+' → '+f2(S.base.dist)+' m. 울타리에 닿은 시간 '+pct(S.raw.hit)+' → '+pct(S.base.hit)+'</p>';
 var ch=S.checks,pass=ch.filter(function(x){return x.ok}).length,fixed=ch.filter(function(x){return !x.ok&&x.fix}).length,fs=pass+0.5*fixed;
 $('checks').innerHTML='<h4>초파리의 검사 목록</h4><ol>'+
  '<li class="'+(ch[0].ok?'ok':'no')+'">'+(ch[0].ok?'✓':'✗')+' 잡음 2배(3 m): 칼만 '+f2(ch[0].a)+' m &lt; 레이더 '+f2(ch[0].b)+' m</li>'+
  '<li class="'+(ch[1].ok?'ok':'no')+'">'+(ch[1].ok?'✓':'✗')+' 울타리 절반(±0.5): 거리 '+f2(ch[1].a)+' m (기준 '+f2(ch[1].b)+' m의 1.5배 = '+f2(1.5*ch[1].b)+' 이하)</li>'+
  '<li class="'+(ch[2].ok?'ok':'fix')+'">'+(ch[2].ok?'✓':'✗ → 고침')+' 빠른 초파리(모델이 틀림): 처음 칼만 '+f2(ch[2].a)+' m &gt; 레이더 '+f2(ch[2].b)+' m. 칼만 팀이 Q를 키우자 '+f2(ch[2].fa)+' m로 '+(ch[2].fix?'통과':'여전히 실패')+'. 고친 Q로 다른 초파리도 다시 재면: 보통 '+f2(ch[2].na)+' m, 느림 '+f2(ch[2].sa)+' m (레이더 '+f2(ch[2].nb)+' m). 모두 레이더보다 낫지만, 보통 속도에서는 처음 Q('+f2(S.base.est)+' m)보다 조금 나빠집니다 — 맞바꿈이 있습니다.</li></ol><p class="cscore">검사 점수 ★'+fs+' / 3</p>';
 $('sayA').textContent='칼만 팀 위치 오차 '+pct(S.cutKF)+' 감소, MPC 팀 페달 흔들림 '+pct(S.cutJ)+' 감소예요. 지는 숫자도 그대로 읽으면, 빠른 초파리에서는 처음에 레이더 그대로가 '+f2(ch[2].b)+' m로 칼만('+f2(ch[2].a)+' m)보다 나았어요.';
 $('sayF').textContent='검사 셋 중 '+pass+'개 통과, 하나는 고친 뒤 통과. 모델이 틀리면 띠도, 추정도 늦는다는 걸 칼만 팀이 직접 봤지.';
 $('sayR').textContent='기준표대로 칼만 팀 ★'+S.starK+', MPC 팀 ★'+S.starM+'. 숫자가 줄었으니 별은 정직하게!';
 $('verdict').innerHTML='<img data-who="doc" data-mood="judge" alt="" aria-hidden="true" style="width:40px;height:40px;vertical-align:middle;margin-right:8px">박사의 정리: 두 팀 부품을 이어 붙이니 흔들리는 레이더로도 부드럽게 쫓았다. 약점은 하나 — 모델(Q)을 현장에 맞게 다시 맞춰야 한다. 그래서 검사는 늘 결과를 본 뒤가 아니라 기준을 정해 두고 한다.';
 Cast.fill();
 $('sguess').textContent=guess==null?'(맞혀 보기를 고르지 않았어요)':(guess===pass||(guess===1&&pass<=1)?'맞혀 보기 적중! 처음 통과 '+pass+'개였어요.':'맞혀 보기: '+(guess===1?'1개 이하':guess+'개')+' → 실제로는 처음 통과 '+pass+'개였어요.');
 Cast.set($('srobo'),'robo','happy');Cast.set($('sfly'),'fly','arms');Cast.set($('sdoc'),'doc','magic');
 setTimeout(drawScore,30)});

/* ── AI 판단 코너 ── */
document.querySelectorAll('.aicheck').forEach(function(box){box.querySelectorAll('.opts .bt').forEach(function(b){b.addEventListener('click',function(){box.classList.add('open');box.querySelectorAll('.opts .bt').forEach(function(x){x.setAttribute('aria-pressed',x===b?'true':'false')});var a=box.querySelector('.ans');a.style.color=b.dataset.a==='1'?'var(--gfp)':'var(--eye)'})})});

/* ── 용어 ── */
var GL={'측정 잡음':['측정 잡음 v','기초','측정값이 진짜 값 주변에서 매번 다르게 튀는 몫. 평균은 0, 퍼진 정도는 분산 R.'],
'이동 평균':['이동 평균','기초','최근 숫자 몇 개의 평균. 흔들림은 줄지만 변화를 늦게 따라간다.'],
'상태 추정':['상태 추정','핵심 개념','직접 못 보는 진짜 상태(위치·속도·온도)를 흔들리는 측정으로 맞히는 일.'],
'칼만 이득':['칼만 이득 K','핵심 개념','레이더 쪽으로 옮겨 갈 비율. K = P⁻ ÷ (P⁻ + R). 0이면 예측만, 1이면 레이더만 믿음.'],
'칼만 필터':['칼만 필터 (KF)','핵심 개념','예측(모델로 다음 상태 계산)과 갱신(측정과 K만큼 섞기)을 반복하며 추정값과 그 불확실성 P를 함께 계산하는 방법.'],
'행렬':['행렬','기초','숫자를 가로·세로로 늘어놓은 표. 상태가 여럿이면 칼만 필터의 다섯 줄을 행렬 계산으로 한다.'],
'제약':['제약 (울타리)','핵심 개념','넘으면 안 되는 한계. 페달 −1~+1, 온도 상한처럼 계산 안에 직접 넣는다.'],
'모델 예측 제어':['모델 예측 제어 (MPC)','핵심 개념','모델로 N걸음 앞까지 계산해 울타리 안에서 비용이 가장 작은 계획을 고르고, 첫 수만 실행한 뒤 다시 계산하는 제어 방법.'],
'이차 계획법':['이차 계획법 (QP)','최적화','비용이 이차식, 제약이 일차식인 최적화 문제. MPC가 매 초 푸는 문제.'],
'오프셋 없는 MPC':['오프셋 없는 MPC (offset-free MPC)','현장 기법','모델에 없는 일정한 방해(바람·부하)를 추정기로 추정해 모델에 넣어, 목표에서 비켜 선 채 멈추는 남은 오차를 없애는 방법.'],
'이동 구간':['이동 구간 (receding horizon)','핵심 개념','내다보는 N걸음 구간이 시간과 함께 앞으로 밀려가는 방식. 매 초 첫 수만 쓰고 다시 계산.']};
var tip=$('tip'),glossOn=true;
document.querySelectorAll('.jt').forEach(function(s){s.tabIndex=0;s.setAttribute('role','button')});
function showTip(el){var g=GL[el.dataset.t];if(!g||!glossOn)return;tip.innerHTML='<b>'+g[0]+'</b><small>'+g[1]+'</small>'+g[2];tip.style.display='block';var r=el.getBoundingClientRect(),tw=Math.min(300,window.innerWidth-16);tip.style.left=Math.max(8,Math.min(window.innerWidth-tw-8,r.left))+'px';tip.style.top=(r.bottom+8+tip.offsetHeight>window.innerHeight?r.top-tip.offsetHeight-8:r.bottom+8)+'px'}
function hideTip(){tip.style.display='none'}
document.addEventListener('click',function(e){var j=e.target.closest&&e.target.closest('.jt');if(j){tip.style.display==='block'&&tip.dataset.k===j.dataset.t?hideTip():(showTip(j),tip.dataset.k=j.dataset.t)}else hideTip()});
document.querySelectorAll('.jt').forEach(function(s){s.addEventListener('mouseenter',function(){showTip(s);tip.dataset.k=s.dataset.t});s.addEventListener('mouseleave',hideTip);s.addEventListener('focus',function(){showTip(s)});s.addEventListener('blur',hideTip)});
document.addEventListener('keydown',function(e){if(e.key==='Escape')hideTip()});window.addEventListener('scroll',hideTip,{passive:true});
$('glossBtn').addEventListener('click',function(){glossOn=!glossOn;this.setAttribute('aria-pressed',glossOn?'true':'false');this.textContent='밑줄: '+(glossOn?'켬':'끔');document.querySelectorAll('.jt').forEach(function(s){s.style.borderBottom=glossOn?'':'0'});hideTip()});

/* ── 퀴즈 ── */
var QZ={lv1:[{q:'진짜 위치 5에 잡음 +0.8, −1.1, +0.4가 붙은 레이더 숫자 셋의 평균은?',o:['약 5.03','5.8','3.9'],a:0,why:'(5.8 + 3.9 + 5.4) ÷ 3 = 15.1 ÷ 3 ≈ 5.03. 잡음끼리 상쇄됐습니다.',hint:'5 + 0.8, 5 − 1.1, 5 + 0.4를 더해 3으로 나누세요.'},
{q:'평균 낼 개수를 크게 늘렸을 때 생기는 문제는?',o:['흔들림이 커진다','초파리가 방향을 바꿀 때 늦게 따라간다','레이더가 고장 난다'],a:1,why:'옛 숫자도 같은 무게로 섞여 변화에 늦습니다. 실험 ①의 "늦음" 막대.',hint:'급회전을 켜고 15개로 해 보세요.'}],
lv2:[{q:'예측 20(분산 4), 레이더 22(분산 1)를 칼만 방식으로 섞으면?',o:['21.0','21.6','22.0'],a:1,why:'K = 4 ÷ (4 + 1) = 0.8, 20 + 0.8 × 2 = 21.6.',hint:'K = P⁻ ÷ (P⁻ + R)부터.'},
{q:'K가 0에 가까워지는 경우는?',o:['레이더가 아주 많이 흔들릴 때 (R이 큼)','예측이 아주 불확실할 때 (P⁻이 큼)','레이더 숫자가 클 때'],a:0,why:'R이 크면 분모가 커져 K가 작아집니다. 흔들리는 레이더는 조금만 믿습니다.',hint:'K = P⁻ ÷ (P⁻ + R)에서 R만 키워 보세요.'}],
lv3:[{q:'처음 x̂ = 0, P = 3, Q = 1, R = 4, 모델은 1초에 1 m. 첫 레이더가 2.0이면 섞은 값은?',o:['1.0','1.5','2.0'],a:1,why:'예측 1, P⁻ = 4, K = 4 ÷ 8 = 0.5, 1 + 0.5 × (2 − 1) = 1.5.',hint:'손계산 표 첫 줄과 같은 조건입니다.'},
{q:'Q를 0으로 적으면 생기는 일은?',o:['추정이 레이더를 무시하고 모델만 믿어, 띠는 좁은데 진짜가 띠 밖에 있게 된다','추정이 레이더와 똑같아진다','아무 변화 없다'],a:0,why:'Q = 0이면 P가 계속 줄어 K → 0. 모델이 조금만 틀려도 "자신만만하게 틀립니다".',hint:'실험 ③에서 Q를 0으로 해 보세요.'}],
lv4:[{q:'0 m에서 두 번 밟기 (1, 1), 목표 3, λ = 0.5일 때 비용은?',o:['4.83','5.0','5.5'],a:1,why:'위치 1, 3 → (1 − 3)² + 0 + 0.5 × (1 + 1) = 4 + 0 + 1 = 5.0.',hint:'새 위치 = 2u₁ + u₂.'},
{q:'울타리 없는 최적점(☆)이 울타리 밖에 있으면, 울타리 안 최적점(★)은 보통 어디에?',o:['지도 한가운데','울타리 테두리 위','지도 밖'],a:1,why:'안쪽으로 들어올수록 비용이 커지므로 테두리에 붙습니다. 이때 울타리가 "일한다"고 합니다.',hint:'실험 ④에서 울타리를 ±0.5로 좁혀 보세요.'}],
lv5:[{q:'MPC가 매 초 실제로 쓰는 것은?',o:['N걸음 계획 전체','계획의 첫 페달 하나','마지막 페달'],a:1,why:'첫 페달만 밟고 1초 뒤 새 위치에서 다시 계산합니다(이동 구간).',hint:'실험 ⑤의 보라 점선이 매 초 새로 그려집니다.'},
{q:'바람이 셀 때 "한 번 계획 고집"이 크게 빗나가는 까닭은?',o:['계산이 틀려서','밀린 것을 다시 재서 고치지 않아서','울타리를 넘어서'],a:1,why:'다시 계산해야 새 측정이 들어가 되먹임이 생깁니다.',hint:'두 방식의 누적 빗나감 막대를 비교해 보세요.'}],
lv6:[{q:'흔들리는 레이더 숫자를 MPC에 그대로 넣으면 가장 먼저 나빠지는 것은?',o:['페달이 계속 바뀌어 덜덜 떤다','울타리를 넘는다','초파리가 빨라진다'],a:0,why:'튀는 목표를 성실하게 쫓느라 페달 흔들림이 커집니다. 울타리는 계산 안에 있어 넘지 않습니다.',hint:'실험 ⑥의 페달 그래프 회색과 분홍을 비교하세요.'},
{q:'"칼만 필터 + 제어기를 따로 최적으로 만들어 붙이면 전체도 최적"이 보장되는 조건은?',o:['언제나','선형 모델, 정규분포 잡음, 울타리 없음 (LQG)','울타리가 있을 때만'],a:1,why:'분리 원리는 LQG 조건에서 성립합니다. 울타리가 있는 MPC는 시뮬레이션으로 확인합니다.',hint:'정리의 "그림 원본 다시 읽기" 표 셋째 줄.'}]};
var solved={},NQ=12;
document.querySelectorAll('.quiz[data-quiz]').forEach(function(el){var k=el.dataset.quiz;(QZ[k]||[]).forEach(function(it,qi){var d=document.createElement('div');d.className='qi';d.innerHTML='<p class="qq">Q. '+it.q+'</p><div class="opts">'+it.o.map(function(o,i){return '<button class="bt" data-i="'+i+'">'+o+'</button>'}).join('')+'</div><p class="fb" aria-live="polite"></p>';
 d.querySelectorAll('.bt').forEach(function(b){b.addEventListener('click',function(){var ok=+b.dataset.i===it.a,fb=d.querySelector('.fb');d.querySelectorAll('.bt').forEach(function(x){x.setAttribute('aria-pressed',x===b?'true':'false')});fb.className='fb '+(ok?'ok':'no');fb.textContent=ok?'정답! '+it.why:'힌트: '+it.hint;if(ok)solved[k+qi]=1;study()})});el.appendChild(d)})});

/* ── 진행률 ── */
function study(){var h=document.documentElement,p=h.scrollTop/(h.scrollHeight-h.clientHeight||1);$('prog').style.width=(p*100)+'%';$('studyTxt').textContent='읽은 곳 '+Math.round(p*100)+'% · 퀴즈 '+Object.keys(solved).length+'/'+NQ}
window.addEventListener('scroll',study,{passive:true});

/* ── 대체 표지 (픽셀 레이더 화면) ── */
(function(){var s=$('pxcover');if(!s)return;var o=[],x,y;for(y=0;y<36;y++)for(x=0;x<64;x++){if(y%6===0&&x%2===0)o.push('<rect x="'+x+'" y="'+y+'" width="1" height="1" fill="#e3e9f1"/>')}
 for(x=0;x<64;x++){o.push('<rect x="'+x+'" y="29" width="1" height="1" fill="#b8c2cc"/>');if(x%5===0)o.push('<rect x="'+x+'" y="30" width="1" height="1" fill="#c9d1da"/>')}
 var r=SIM.rng(9);for(var i=0;i<26;i++){var px=Math.floor(r()*60)+2,py=Math.floor(8+r()*14);o.push('<rect x="'+px+'" y="'+py+'" width="1" height="1" fill="#c3cad2"/>')}
 for(x=4;x<60;x++){var yy=Math.round(15+4*Math.sin(x/7));o.push('<rect x="'+x+'" y="'+yy+'" width="1" height="1" fill="#9fb6e6"/>')}
 s.innerHTML=o.join('')})();

/* ── 받은 그림 자리에 넣기 ── */
(function(){var cov=$('cover');if(cov){var ci=new Image();ci.onload=function(){ci.className='cv';ci.alt='흐릿한 레이더 화면 앞에서 칼만 팀과 MPC 팀이 추적 수레를 조종하고, 초파리가 지그재그로 날며, 주판봇과 초파리 연구원이 채점표를 든 16비트 픽셀아트 표지';cov.prepend(ci);cov.classList.add('has-img')};ci.src='assets/img/cover_01.webp'}
 document.querySelectorAll('figure.scene').forEach(function(f){var k=f.dataset.img,im=new Image();im.onload=function(){im.className='sc';im.alt=f.querySelector('figcaption').textContent;f.querySelector('.frame').prepend(im);f.classList.add('has-img')};im.src='assets/img/'+k+'.webp'})})();

/* ── 시작 ── */
Cast.fill();stats1();upd2();run3();upd4();reset5();cmp5();upd5();run6();
addMod($('cv1').closest('.panel'),frame1);addMod($('cv3').closest('.panel'),frame3);addMod($('cv5').closest('.panel'),frame5);addMod($('cv6').closest('.panel'),frame6);
function redrawStatic(){try{stats1();draw2();draw4();cmp5();run6();if($('scorebox').classList.contains('open'))drawScore()}catch(e){console.error(e)}}
function all0(){mods.forEach(function(m){try{m.fn(0)}catch(e){console.error(e)}})}
var last=0;function loop(ts){var dt=last?Math.min(.05,(ts-last)/1000):.016;last=ts;mods.forEach(function(m){if(vis.has(m.el)){try{m.fn(dt)}catch(e){console.error(e)}}});requestAnimationFrame(loop)}
var rt=null;window.addEventListener('resize',function(){clearTimeout(rt);rt=setTimeout(function(){redrawStatic();all0()},120)});
window.addEventListener('load',function(){redrawStatic();all0();study()});
setTimeout(function(){redrawStatic();all0()},300);requestAnimationFrame(loop);study();
window.__LAB={SIM:SIM,S1:S1,S3:S3,S4:S4,S5:S5,S6:S6,SC:SC,M:[M1,M2,M3,M4,M5,M6]};
})();
