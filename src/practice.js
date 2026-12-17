(function(){
'use strict';
var $=function(id){return document.getElementById(id)};
var C={red:'#c9302c',gray:'#8a96a3',blue:'#1e55c8',green:'#13733a',purple:'#7a3fd6',pink:'#c42a6e',amber:'#a35c00',ink:'#16212b',rule:'#d5dbe2',soft:'#eef2f6'};
var FONT='"IBM Plex Sans KR",system-ui,sans-serif',FS=function(n){return Math.round(n*(window.innerWidth<600?1.2:1))};
var ALIAS=(typeof SPRITE_ALIAS!=='undefined')?SPRITE_ALIAS:{};
function src(w,m){var k=w+'_'+m;if(SPRITE[k])return SPRITE[k];if(ALIAS[k]&&SPRITE[ALIAS[k]])return SPRITE[ALIAS[k]];var d={doc:'doc_front',asst:'asst_smile',fly:'fly_clip',robo:'robo_smile'}[w];return SPRITE[d]||SPRITE[ALIAS[d]]||''}
function fill(){document.querySelectorAll('img[data-who]').forEach(function(i){var s=src(i.dataset.who,i.dataset.mood||'');if(s)i.src=s})}
function fit(cv){var r=cv.getBoundingClientRect(),d=window.devicePixelRatio||1,w=Math.max(1,Math.round(r.width*d)),h=Math.max(1,Math.round(r.height*d));if(cv.width!==w||cv.height!==h){cv.width=w;cv.height=h}var c=cv.getContext('2d');c.setTransform(d,0,0,d,0,0);c.clearRect(0,0,r.width,r.height);return{c:c,W:r.width,H:r.height}}
function label(c,t,x,y,col,size,align){c.font='700 '+FS(size||12)+'px '+FONT;c.textAlign=align||'left';c.textBaseline='middle';c.lineJoin='round';c.lineWidth=4;c.strokeStyle='#fff';c.strokeText(t,x,y);c.fillStyle=col||C.ink;c.fillText(t,x,y)}
function line(c,pts,col,w,dash){if(pts.length<2)return;c.save();c.strokeStyle=col;c.lineWidth=w||2;c.lineJoin='round';if(dash)c.setLineDash(dash);c.beginPath();pts.forEach(function(p,i){i?c.lineTo(p[0],p[1]):c.moveTo(p[0],p[1])});c.stroke();c.restore()}
function dots(c,pts,col,r){c.fillStyle=col;pts.forEach(function(p){c.beginPath();c.arc(p[0],p[1],r||2.4,0,7);c.fill()})}
function frame(c,W,H,o){var L=34,R=10,T=12,B=22,w=W-L-R,h=H-T-B,X=function(v){return L+(v-o.xmin)/(o.xmax-o.xmin)*w},Y=function(v){return T+h-(v-o.ymin)/(o.ymax-o.ymin)*h};
 c.save();c.strokeStyle=C.rule;c.font='500 '+FS(10)+'px '+FONT;c.fillStyle='#5b6874';c.textAlign='right';c.textBaseline='middle';(o.yt||[]).forEach(function(v){c.beginPath();c.moveTo(L,Y(v));c.lineTo(L+w,Y(v));c.stroke();c.fillText(o.yf?o.yf(v):v,L-4,Y(v))});
 c.strokeStyle='#aab4bf';c.beginPath();c.moveTo(L,T);c.lineTo(L,T+h);c.lineTo(L+w,T+h);c.stroke();c.textAlign='center';c.textBaseline='top';(o.xt||[]).forEach(function(v){c.fillText(o.xf?o.xf(v):v,X(v),T+h+4)});
 if(o.xlab){c.textAlign='right';c.textBaseline='bottom';c.fillText(o.xlab,L+w,H)}if(o.ylab){c.textAlign='left';c.textBaseline='top';c.fillText(o.ylab,2,0)}c.restore();return{X:X,Y:Y,L:L,T:T,w:w,h:h}}
function stamp(c,W,H){c.save();c.font='700 10px '+FONT;var t='설명용 모형 · 실제 데이터 아님',tw=c.measureText(t).width+14,y=H-46;c.fillStyle='rgba(253,243,225,.95)';c.fillRect(W-tw-14,y,tw,17);c.fillStyle=C.amber;c.textBaseline='middle';c.fillText(t,W-tw-7,y+8.5);c.restore()}
function f1(v){return (Math.round(v*10)/10).toFixed(1)}function f2(v){return (Math.round(v*100)/100).toFixed(2)}function pct(v){return Math.round(v*100)+'%'}
function ticks(a,b,n){var s=(b-a)/n,p=Math.pow(10,Math.floor(Math.log10(s))),e=s/p;s=(e>=5?5:e>=2?2:1)*p;var o=[];for(var v=Math.ceil(a/s)*s;v<=b+1e-9;v+=s)o.push(Math.round(v*1000)/1000);return o}

/* ── 장면 정의 ── */
var SC={
kiln:{name:'시멘트 가마',sim:PSIM.kiln,
 env:[['sig','소프트센서 잡음 (℃)',2,14,1,6,function(v){return v+' ℃'}],['D','원료 변화 크기',0,3,0.5,1.5,function(v){return f1(v)}],['f','연료 조절 한계 (±)',0.5,3,0.5,2,function(v){return '±'+f1(v)}]],
 dec:[['rmul','센서 믿음 — R을 실제의 몇 배로 적나',0,8,1,2,function(v){return RM[v]+'배'},function(v){return RM[v]}],['lam','연료 아끼는 무게 λ',0,10,1,3,function(v){return f1(v/10)},function(v){return v/10}],['kf','칼만 거르기',0,1,1,1,function(v){return v?'켬':'끔'},function(v){return !!v}]],
 fixed:{N:8},
 metrics:[['온도 평균 오차',function(v){return f1(v)+' ℃'},function(v){return v<4.5}],['연료 흔들림',function(v){return f2(v)},function(v){return v<0.5}],['한계에 닿은 시간',pct,function(v){return v<0.1}],['연료 평균 사용',function(v){return f2(v)},function(v){return v<0.8}]],
 sweep:{key:'rmul',vals:[0,1,2,3,4,5,6,7,8],xl:function(v){return RM[v]},title:'센서 믿음(R 배수)에 따른 종합 비용 = 오차 + 4 × 연료 흔들림'},
 g1:function(c,W,H,res){var rows=res.rows,F=frame(c,W,H,{xmin:0,xmax:rows.length,ymin:-30,ymax:40,yt:[-20,0,20,40],yf:function(v){return 1450+v},xt:[0,40,90,150],xlab:'분',ylab:'가마 온도 (℃)'});
  dots(c,rows.map(function(o){return[F.X(o.k),F.Y(Math.max(-30,Math.min(40,o.z)))]}),'rgba(138,150,163,.55)',1.8);line(c,rows.map(function(o){return[F.X(o.k),F.Y(o.r)]}),C.amber,1.6,[5,4]);line(c,rows.map(function(o){return[F.X(o.k),F.Y(o.x)]}),C.red,2.4);line(c,rows.map(function(o){return[F.X(o.k),F.Y(o.xe)]}),C.blue,1.8);
  label(c,'원료 변화',F.X(40),F.Y(36),C.green,10,'center');label(c,'목표 1470',F.X(118),F.Y(26),C.amber,10,'center');label(c,'진짜 온도',F.L+6,F.T+10,C.red,10);label(c,'추정',F.L+FS(66),F.T+10,C.blue,10);label(c,'센서',F.L+FS(102),F.T+10,'#6b7784',10)},
 lines:function(s){var m=s.res.m,b=s.best,gap=(s.res.score-b.v)/b.v;return{
  doc:gap<0.03?'좋은 판단입니다. 센서를 실제 흔들림만큼 믿으면 온도도 연료도 함께 안정됩니다.':s.p.rmul<0.3?'센서를 너무 믿고 있어요. 잡음까지 그대로 연료에 실리고 있습니다.':'아직 종합 비용이 최적보다 '+pct(gap)+' 큽니다. 오른쪽 곡선의 ★ 쪽으로 가 보세요.',
  asst:'온도 오차 '+f1(m[0])+' ℃, 연료 흔들림 '+f2(m[1])+', 한계에 닿은 시간 '+pct(m[2])+'. 최적 R 배수는 '+RM[b.i]+'배예요.',
  fly:s.p.kf?'원료가 더 크게 바뀌면? 센서가 더 흔들리면? 조건 손잡이도 돌려 봐.':'칼만을 끄면 연료가 센서 잡음을 그대로 따라가지. 흔들림 숫자를 봐.',
  robo:s.p.lam<0.2?'연료 아끼는 무게는 0이 최고! 온도만 맞추면 된다!':'연료 사용 '+f2(m[3])+'… 숫자가 작으니 돈이 남는다!'}},
 missions:[['최적 센서 믿음 찾기 (★에서 3% 안)',function(s){return s.t.rmul&&(s.res.score-s.best.v)/s.best.v<=0.03}],['함정: 센서를 0.1배 이하로 믿어 흔들림 보기',function(s){return s.t.rmul&&s.p.rmul<=0.1}],['센서 잡음 12 ℃ 이상에서도 칼만이 더 나은지',function(s){return s.t.sig&&s.p.sig>=12&&s.p.kf&&s.res.score<s.sim(Object.assign({},s.p,{kf:false})).score}]],
 back:[['../#lv2','② 두 숫자 섞기'],['../#lv3','③ 칼만 필터 완성'],['../#lv5','⑤ 다시 계산 · 오프셋 없는 MPC']],
 situ:'시멘트 가마 안 온도는 1450 ℃ 안팎을 지켜야 하지만 직접 재기 어렵습니다. 그래서 바깥 측정값으로 계산한 <b>소프트센서</b>가 흔들리는 숫자를 줍니다. 40분에 원료 성분이 바뀌고, 90분에 목표가 1470 ℃로 오릅니다. 칼만 필터로 거른 온도를 MPC가 받아 연료 한계 안에서 조절합니다.'},
drone:{name:'드론 제자리 비행',sim:PSIM.drone,
 env:[['sig','높이 센서 잡음 (cm)',5,30,5,10,function(v){return v+' cm'},function(v){return v/100}],['G','돌풍 세기',0,4,1,1,function(v){return ['없음','약함','보통','셈','매우 셈'][v]},function(v){return v/100}],['f','모터 힘 한계 (±)',4,15,1,10,function(v){return '±'+f1(v/10)},function(v){return v/10}]],
 dec:[['N','내다보기 N (걸음)',1,15,1,8,function(v){return v+'걸음'},function(v){return v}],['lam','모터 아끼는 무게 λ',1,20,1,5,function(v){return f1(v/10)},function(v){return v/10}],['kf','칼만 거르기',0,1,1,1,function(v){return v?'켬':'끔'},function(v){return !!v}]],
 fixed:{},
 metrics:[['제자리 높이 오차',function(v){return f1(v)+' cm'},function(v){return v<10}],['모터 흔들림',function(v){return f2(v)},function(v){return v<0.2}],['한계에 닿은 시간',pct,function(v){return v<0.1}],['목표 지나침 최대',function(v){return f1(v)+' cm'},function(v){return v<20}]],
 sweep:{key:'N',vals:[1,2,3,4,5,6,8,10,12,15],xl:function(v){return v},title:'내다보기 N에 따른 종합 비용 = 오차 + 0.3 × 지나침 + 0.4 × N (계산 부담)'},
 g1:function(c,W,H,res){var rows=res.rows,F=frame(c,W,H,{xmin:0,xmax:rows.length,ymin:-0.2,ymax:4,yt:[0,1,2,3,4],xt:[0,30,60,90,120],xlab:'초',ylab:'높이 (m)'});
  dots(c,rows.map(function(o){return[F.X(o.k),F.Y(Math.max(-0.2,Math.min(4,o.z)))]}),'rgba(138,150,163,.55)',1.8);line(c,rows.map(function(o){return[F.X(o.k),F.Y(o.r)]}),C.amber,1.6,[5,4]);line(c,rows.map(function(o){return[F.X(o.k),F.Y(o.x)]}),C.purple,2.4);line(c,rows.map(function(o){return[F.X(o.k),F.Y(o.xe)]}),C.blue,1.6);
  label(c,'진짜 높이',F.L+6,F.T+10,C.purple,10);label(c,'추정',F.L+FS(66),F.T+10,C.blue,10);label(c,'목표',F.L+FS(100),F.T+10,C.amber,10)},
 lines:function(s){var m=s.res.m,b=s.best,gap=(s.res.score-b.v)/b.v;return{
  doc:gap<0.03?'N = '+s.p.N+'이면 충분합니다. 더 멀리 봐도 좋아지지 않고 계산만 늘어요.':s.p.N===1?'한 걸음만 보면 목표 앞에서 멈출 때를 늦게 압니다. 지나침을 보세요.':'종합 비용이 최적보다 '+pct(gap)+' 큽니다. 계산 부담까지 생각해 보세요.',
  asst:'높이 오차 '+f1(m[0])+' cm, 지나침 '+f1(m[3])+' cm, 모터 흔들림 '+f2(m[1])+'. 최적 N은 '+b.x+'걸음이에요.',
  fly:'드론 컴퓨터는 작아. N을 15로 두면 1초에 몇 번 계산할 수 있을까?',
  robo:s.p.N>=12?'멀리 볼수록 좋다! N은 클수록 무조건 이득이다!':'N을 더 키우자! 15걸음이면 완벽하다!'}},
 missions:[['최적 N 찾기 (★에서 3% 안)',function(s){return s.t.N&&(s.res.score-s.best.v)/s.best.v<=0.03}],['함정: N = 1에서 지나침 보기',function(s){return s.t.N&&s.p.N===1}],['돌풍 "셈" 이상에서도 칼만이 더 나은지',function(s){return s.t.G&&s.p.G>=0.03&&s.p.kf&&s.res.score<s.sim(Object.assign({},s.p,{kf:false})).score}]],
 back:[['../#lv4','④ 몇 수 앞 계산'],['../#lv5','⑤ 한 수만 두고 다시'],['../#lv6','⑥ 합체 (두 상태 칼만)']],
 situ:'택배 드론이 2 m에서 제자리 비행을 하다가 60초에 3 m로 올라갑니다. 높이 센서는 흔들리고, 돌풍이 불며, 모터 힘에는 한계가 있습니다. 드론 안의 작은 컴퓨터가 매 초 MPC를 풀어야 해서, <b>내다보기 N이 길수록 계산 부담</b>이 커집니다.'},
typhoon:{name:'태풍 관측 섞기',sim:PSIM.typhoon,
 env:[['gap','관측 간격 (시간)',1,12,1,3,function(v){return v+'시간'}],['sig','관측 잡음 (km)',10,80,10,30,function(v){return v+' km'}]],
 dec:[['q','모델 의심 정도 Q',0,9,1,4,function(v){return QV[v]},function(v){return QV[v]}],['rmul','관측 믿음 — R 배수',0,8,1,4,function(v){return RM[v]+'배'},function(v){return RM[v]}]],
 fixed:{},
 metrics:[['지금 위치 오차',function(v){return f1(v)+' km'},function(v){return v<22}],['72시간 예보 오차',function(v){return Math.round(v)+' km'},function(v){return v<100}],['띠 안에 든 비율',pct,function(v){return v>=0.9&&v<=0.99}],['쓴 관측 수',function(v){return v+'번'},function(){return true}]],
 sweep:{key:'q',vals:[0,1,2,3,4,5,6,7,8,9],xl:function(v){return QV[v]},title:'모델 의심 Q에 따른 종합 비용 = 위치 오차 + 0.1 × 72시간 예보 오차'},
 g1:function(c,W,H,res){var rows=res.rows,F=frame(c,W,H,{xmin:0,xmax:rows.length,ymin:-150,ymax:600,yt:[0,200,400,600],xt:[0,24,48,72,96],xlab:'시간',ylab:'예보선보다 앞선 거리 (km)'});
  c.fillStyle='rgba(30,85,200,.13)';c.beginPath();rows.forEach(function(o,i){var y=F.Y(o.xe-o.mo+2*o.sd);i?c.lineTo(F.X(o.k),y):c.moveTo(F.X(o.k),y)});for(var i=rows.length-1;i>=0;i--){var o=rows[i];c.lineTo(F.X(o.k),F.Y(o.xe-o.mo-2*o.sd))}c.closePath();c.fill();
  line(c,[[F.X(0),F.Y(0)],[F.X(rows.length),F.Y(0)]],'#6b7784',1.6,[5,4]);dots(c,rows.filter(function(o){return o.z!=null}).map(function(o){return[F.X(o.k),F.Y(o.z-o.mo)]}),'rgba(138,150,163,.8)',2.6);
  line(c,rows.map(function(o){return[F.X(o.k),F.Y(o.x-o.mo)]}),C.red,2.4);line(c,rows.map(function(o){return[F.X(o.k),F.Y(o.xe-o.mo)]}),C.blue,2);
  label(c,'진짜 진로',F.L+6,F.T+10,C.red,10);label(c,'섞은 추정 ±2√P',F.L+FS(64),F.T+10,C.blue,10);label(c,'모델만 (시속 20 km)',F.X(rows.length*0.62),F.Y(0)+12,'#6b7784',10,'center')},
 lines:function(s){var m=s.res.m,b=s.best,gap=(s.res.score-b.v)/b.v;return{
  doc:gap<0.03?'좋은 균형입니다. 모델도 관측도 적당히 의심해야 72시간 예보까지 맞습니다.':s.p.q===0?'Q = 0은 "모델이 절대 안 틀린다"는 뜻이에요. 띠 안 비율을 보세요.':'종합 비용이 최적보다 '+pct(gap)+' 큽니다.',
  asst:'지금 위치 오차 '+f1(m[0])+' km, 72시간 예보 오차 '+Math.round(m[1])+' km. 모델만 쓰면 '+f1(s.res.modelOnly)+' km, '+Math.round(s.res.mfc)+' km예요.',
  fly:'관측이 12시간마다 한 번이면? 위성이 하루 쉬면? 그래도 섞는 게 나을까?',
  robo:s.p.q<=0.03?'예보 모델은 슈퍼컴퓨터다! 의심할 필요 없다!':'관측을 많이 쓸수록 좋다! 다 믿자!'}},
 missions:[['최적 Q 찾기 (★에서 3% 안)',function(s){return s.t.q&&(s.res.score-s.best.v)/s.best.v<=0.03}],['함정: Q = 0에서 띠 안 비율 보기',function(s){return s.t.q&&s.p.q===0}],['관측 간격 12시간에도 섞기가 모델만보다 나은지',function(s){return s.t.gap&&s.p.gap>=12&&s.res.m[0]<s.res.modelOnly}]],
 back:[['../#lv2','② 두 숫자 섞기'],['../#lv3','③ 칼만 필터 완성'],['https://adminmrobo.github.io/covariant_chase_lab/practice/typhoon.html','태풍 진로는 왜 어려울까']],
 situ:'태풍의 진로 위 위치를 1시간마다 계산합니다. 예보 모델은 "하루 내내 시속 20 km"로 출발하지만, 진짜 태풍은 점점 빨라지고 출렁입니다. 위성 관측은 몇 시간에 한 번, 수십 km씩 흔들립니다. 관측을 계산에 섞는 일(<b>자료 동화</b>)을 칼만 필터로 해 봅니다.'}};
var RM=[0.05,0.1,0.3,0.5,1,2,3,5,10],QV=[0,0.01,0.03,0.1,0.3,1,3,10,30,100];

/* ── 화면 만들기 ── */
var state={};
function slider(id,lab,min,max,step,val,cls){return '<div class="'+cls+'"><div class="glabel"><label for="'+id+'">'+lab+'</label><span class="val" id="'+id+'o"></span></div><input type="range" id="'+id+'" min="'+min+'" max="'+max+'" step="'+step+'" value="'+val+'"></div>'}
function build(key){var d=SC[key],h='';
 h+='<div class="situbox"><h3>상황</h3><p>'+d.situ+'</p></div><div class="pgrid"><div>';
 h+='<div class="fig"><canvas id="g1_'+key+'" aria-label="'+d.name+' 시간에 따른 진짜 값, 측정, 추정 그래프"></canvas></div>';
 h+='<div class="fig sweep"><canvas id="g2_'+key+'" aria-label="'+d.sweep.title+'"></canvas></div><p class="hint">'+d.sweep.title+'. 분홍 점 = 내 선택, ★ = 가장 낮은 곳.</p></div><div class="ctrl">';
 h+='<p class="ptag env">조건 (현장 환경)</p>';d.env.forEach(function(e){h+=slider(key+'_'+e[0],e[1],e[2],e[3],e[4],e[5],'env')});
 h+='<p class="ptag dec">내 결정</p>';d.dec.forEach(function(e){h+=slider(key+'_'+e[0],e[1],e[2],e[3],e[4],e[5],'dec')});
 h+='<div class="scard" id="sc_'+key+'"></div></div></div>';
 h+='<div class="talk" id="talk_'+key+'"></div>';
 h+='<div class="mission"><strong>미션</strong><div class="mlist" id="ms_'+key+'"></div></div>';
 h+='<p class="backs">배운 곳 다시 보기: '+d.back.map(function(b){return '<a href="'+b[0]+'">'+b[1]+'</a>'}).join(' · ')+'</p>';
 $('pane_'+key).innerHTML=h;
 var s=state[key]={key:key,d:d,t:{},done:d.missions.map(function(){return false}),sim:d.sim};
 d.env.concat(d.dec).forEach(function(e){var el=$(key+'_'+e[0]);el.addEventListener('input',function(){s.t[e[0]]=true;update(key)})});
 update(key)}
function params(s){var d=s.d,p=Object.assign({},d.fixed);d.env.concat(d.dec).forEach(function(e){var v=+$(s.key+'_'+e[0]).value;$(s.key+'_'+e[0]+'o').textContent=e[6](v);p[e[0]]=e[7]?e[7](v):v});return p}
function update(key){var s=state[key],d=s.d,p=params(s);s.p=p;s.res=d.sim(p);
 var sw=d.sweep,raw=sw.vals.map(function(v){var e=d.dec.filter(function(x){return x[0]===sw.key})[0],q=Object.assign({},p);q[sw.key]=e[7]?e[7](v):v;return d.sim(q).score});
 var bi=0;raw.forEach(function(v,i){if(v<raw[bi])bi=i});s.best={i:sw.vals[bi],x:sw.xl(sw.vals[bi]),v:raw[bi]};s.curve=raw;
 $('sc_'+key).innerHTML=d.metrics.map(function(m,i){var v=s.res.m[i],ok=m[2](v);return '<div class="mc '+(ok?'ok':'no')+'"><span>'+m[0]+'</span><b>'+m[1](v)+'</b></div>'}).join('');
 var L=d.lines(s);$('talk_'+key).innerHTML=[['doc','judge','박사','판정',L.doc],['asst','report','조수 하루','수치 보고',L.asst],['fly','point','초파리 연구원','의심',L.fly],['robo','coin','주판봇','성급한 확신',L.robo]].map(function(a){return '<div class="say" data-who="'+a[0]+'"><img class="who" data-who="'+a[0]+'" data-mood="'+a[1]+'" alt="" aria-hidden="true"><div><b class="name">'+a[2]+'<span class="team">'+a[3]+'</span></b><p>'+a[4]+'</p></div></div>'}).join('');fill();
 d.missions.forEach(function(m,i){if(!s.done[i]&&m[1](s))s.done[i]=true});
 $('ms_'+key).innerHTML=d.missions.map(function(m,i){return '<span class="mi'+(s.done[i]?' ok':'')+'">'+(s.done[i]?'✓ ':'○ ')+m[0]+'</span>'}).join('');
 draw(key)}
function draw(key){var s=state[key];if(!s||!$('pane_'+key).classList.contains('on'))return;var o=fit($('g1_'+key));s.d.g1(o.c,o.W,o.H,s.res);stamp(o.c,o.W,o.H);
 var g=fit($('g2_'+key)),c=g.c,sw=s.d.sweep,n=sw.vals.length,mx=Math.max.apply(null,s.curve),mn=Math.min.apply(null,s.curve),pad=(mx-mn)*0.15+0.01,
  F=frame(c,g.W,g.H,{xmin:-0.5,xmax:n-0.5,ymin:Math.max(0,mn-pad),ymax:mx+pad,yt:ticks(Math.max(0,mn-pad),mx+pad,3),xt:sw.vals.map(function(v,i){return i}),xf:function(i){return sw.xl(sw.vals[i])},ylab:'종합 비용 (작을수록 좋음)'});
 line(c,s.curve.map(function(v,i){return[F.X(i),F.Y(v)]}),C.green,2.2);dots(c,s.curve.map(function(v,i){return[F.X(i),F.Y(v)]}),C.green,3);
 var bi=sw.vals.indexOf(s.best.i);label(c,'★',F.X(bi),F.Y(s.curve[bi])-12,C.amber,18,'center');
 var e=s.d.dec.filter(function(x){return x[0]===sw.key})[0],my=+$(key+'_'+sw.key).value,mi=sw.vals.indexOf(my);if(mi<0){mi=0;sw.vals.forEach(function(v,i){if(Math.abs(v-my)<Math.abs(sw.vals[mi]-my))mi=i})}
 c.fillStyle='#fff';c.strokeStyle=C.pink;c.lineWidth=3;c.beginPath();c.arc(F.X(mi),F.Y(s.res.score),7,0,7);c.fill();c.stroke();label(c,'내 선택 '+f2(s.res.score),F.X(mi),F.Y(s.res.score)+16,C.pink,10,'center')}

/* ── 탭 ── */
var KEYS=['kiln','drone','typhoon'],HASH={kiln:'가마',drone:'드론',typhoon:'태풍'};
function show(key){KEYS.forEach(function(k){$('pane_'+k).classList.toggle('on',k===key);var b=$('tab_'+k);b.setAttribute('aria-selected',k===key?'true':'false')});if(!state[key])build(key);else draw(key);try{history.replaceState(null,'','#'+HASH[key])}catch(e){}}
KEYS.forEach(function(k){$('tab_'+k).addEventListener('click',function(){show(k)})});
var h=decodeURIComponent((location.hash||'').slice(1)),start='kiln';KEYS.forEach(function(k){if(HASH[k]===h||k===h)start=k});
fill();show(start);
var rt=null;window.addEventListener('resize',function(){clearTimeout(rt);rt=setTimeout(function(){KEYS.forEach(draw)},120)});
window.addEventListener('load',function(){KEYS.forEach(draw)});
window.__PR={state:state,show:show,update:update};
})();
