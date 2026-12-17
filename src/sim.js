/* ── 계산 핵심 (화면과 분리: 검산 스크립트도 이 파일을 그대로 씀) ── */
var SIM=(function(){
'use strict';
function rng(a){return function(){a|=0;a=a+0x6D2B79F5|0;var t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}}
function normals(seed,n){var r=rng(seed),o=new Float64Array(n),i,u,v;for(i=0;i<n;i+=2){u=Math.max(1e-12,r());v=r();var m=Math.sqrt(-2*Math.log(u));o[i]=m*Math.cos(2*Math.PI*v);if(i+1<n)o[i+1]=m*Math.sin(2*Math.PI*v)}return o}
var NZ=normals(20261217,6000),NW=normals(777,6000),NW2=normals(4242,6000);
function rms(a){var s=0;for(var i=0;i<a.length;i++)s+=a[i]*a[i];return Math.sqrt(s/a.length)}

/* ① 이동 평균 */
function fly1(t,turn){if(turn){var p=20,ph=((t%p)+p)%p;return ph<p/2?-5+ph:5-(ph-p/2)}return 4*Math.sin(2*Math.PI*t/70)+1.2*Math.sin(2*Math.PI*t/31)}
function lv1(sig,n,turn,T0,T){T0=T0||40;T=T||400;var err=[],ema=[],lag=[],radarErr=[],i,t,k;
 for(i=0;i<T;i++){t=T0+i;var s=0,s0=0;for(k=0;k<n;k++){s+=fly1(t-k,turn)+sig*NZ[(t-k+6000)%6000];s0+=fly1(t-k,turn)}
  var x=fly1(t,turn);radarErr.push(sig*NZ[t%6000]);ema.push(s/n-x);lag.push(s0/n-x)}
 return{radar:rms(radarErr),ma:rms(ema),lag:rms(lag),radarErr:radarErr}}
function lv1best(sig,turn){var b=1,bv=1e9;for(var n=1;n<=15;n++){var v=lv1(sig,n,turn).ma;if(v<bv-1e-12){bv=v;b=n}}return{n:b,v:bv}}

/* ③ 칼만 필터 (위치 하나, 모델: 1초에 1 m) */
function truth3(T){var x=[0],i;for(i=1;i<=T;i++)x.push(x[i-1]+1+0.5*Math.sin(2*Math.PI*i/30)+0.3*NW[i]);return x}
function kf3(Q,R,T,sigR){T=T||300;sigR=sigR||1.5;var X=truth3(T),xh=0,P=3,rows=[],i;
 for(i=1;i<=T;i++){var xp=xh+1,Pp=P+Q,K=Pp/(Pp+R),z=X[i]+sigR*NZ[i+100];xh=xp+K*(z-xp);P=(1-K)*Pp;rows.push({t:i,x:X[i],z:z,xp:xp,Pp:Pp,K:K,xh:xh,P:P})}
 return rows}
function kf3stats(rows,skip){skip=skip||20;var a=[],b=[],c=0,n=0;rows.forEach(function(r,i){if(i<skip)return;a.push(r.z-r.x);b.push(r.xh-r.x);if(Math.abs(r.xh-r.x)<=2*Math.sqrt(r.P))c++;n++});return{radar:rms(a),kf:rms(b),cover:c/n}}

/* ④ 두 번 밟기 비용 */
function J4(u1,u2,lam){var p1=u1,p2=2*u1+u2;return (p1-3)*(p1-3)+(p2-3)*(p2-3)+lam*(u1*u1+u2*u2)}
function parts4(u1,u2,lam){var p1=u1,p2=2*u1+u2;return[(p1-3)*(p1-3),(p2-3)*(p2-3),lam*(u1*u1+u2*u2)]}
function free4(lam){/* ∂J/∂u = 0 : [[5+λ,2],[2,1+λ]]u=[9,3] */var a=5+lam,b=2,c=2,d=1+lam,det=a*d-b*c;if(Math.abs(det)<1e-12)return[3,-3];return[(9*d-3*b)/det,(a*3-c*9)/det]}
function box4(lam,f){/* 상자 안 이차식 최소: 좌표 하강 */var u=[0,0],it;for(it=0;it<400;it++){u[0]=Math.max(-f,Math.min(f,(9-2*u[1])/(5+lam)));if(5+lam===0)u[0]=f;u[1]=Math.max(-f,Math.min(f,(3-2*u[0])/(1+lam)))}return u}

/* MPC: 속도 v'=v+u, 위치 p'=p+v', 비용 Σ(p−r)²+qv·v²+λu², |u|≤f */
function mpcPlan(p0,v0,r,N,lam,qv,f,warm,d){d=d||0;var i,j,k;
 var H=[],g=[];for(i=0;i<N;i++){H.push(new Float64Array(N));g.push(0)}
 for(i=1;i<=N;i++){var ri=(typeof r==='number')?r:r[Math.min(i-1,r.length-1)],cp=p0+i*v0+d*i*(i+1)/2-ri,cv=v0+i*d;
  for(j=0;j<i;j++){var gpj=i-j;g[j]+=2*(gpj*cp+qv*cv);for(k=0;k<i;k++){H[j][k]+=2*(gpj*(i-k)+qv)}}}
 for(j=0;j<N;j++)H[j][j]+=2*lam;
 var u=new Float64Array(N);if(warm)for(j=0;j<N;j++)u[j]=Math.max(-f,Math.min(f,warm[j+1]!=null?warm[j+1]:(warm[warm.length-1]||0)));
 for(var sw=0;sw<80;sw++){var dmax=0;for(j=0;j<N;j++){var s=g[j];for(k=0;k<N;k++)s+=H[j][k]*u[k];var nu=Math.max(-f,Math.min(f,u[j]-s/H[j][j]));dmax=Math.max(dmax,Math.abs(nu-u[j]));u[j]=nu}if(dmax<1e-7)break}
 var P=[],V=[],p=p0,v=v0;for(j=0;j<N;j++){v+=u[j]+d;p+=v;P.push(p);V.push(v)}
 return{u:Array.prototype.slice.call(u),p:P,v:V}}

/* ⑤ 목표 바뀜 + 바람 */
var TG5=[5,-4,2,-6,6,0,-3,4];
function target5(k){return TG5[Math.floor(k/12)%TG5.length]}
function wind5(k,w){return w*(0.6+0.9*NW2[k%6000])}
var RAIL=9;
function railStep(p,v){/* 레일 끝(±9 m)에 닿으면 멈춘다 */if(p>RAIL){p=RAIL;v=0}else if(p<-RAIL){p=-RAIL;v=0}return[p,v]}
/* mode: 'mpc' 매 초 다시 계산 · 'open' 목표가 바뀌는 순간에만 계획 · west: 바람도 추정(X1 도움) */
function lv5(mode,N,w,f,T,lam,qv,west){T=T||96;lam=lam==null?0.5:lam;qv=qv==null?0.3:qv;var p=0,v=0,out=[],warm=null,plan=null,pi=0,viol=0,k,dh=0,vPred=null;
 for(k=0;k<T;k++){var r=target5(k),u,pl=null;
  if(mode==='mpc'){pl=mpcPlan(p,v,r,N,lam,qv,f,warm,west?dh:0);warm=pl.u;u=pl.u[0]}
  else{if(k%12===0||!plan){plan=mpcPlan(p,v,r,Math.max(N,12),lam,qv,f,null,0);pi=0}u=plan.u[pi]!=null?plan.u[pi]:0;pl={u:plan.u.slice(pi),p:plan.p.slice(pi)};pi++}
  if(Math.abs(u)>f+1e-9)viol++;
  var wd=wind5(k,w),vp=v+u+dh;v=v+u+wd;p=p+v;var pv=railStep(p,v);p=pv[0];v=pv[1];
  if(west)dh=dh+0.3*(v-vp);
  out.push({k:k,r:r,p:p,v:v,u:u,wd:wd,dh:dh,plan:pl})}
 var e=out.map(function(o){return Math.abs(o.p-o.r)}),m=e.reduce(function(a,b){return a+b},0)/e.length;
 var over=0;out.forEach(function(o,i){var r=o.r,prev=i>=12?target5(i-12):0,dir=Math.sign(r-prev);if(dir!==0){var ov=(o.p-r)*dir;if(ov>over)over=ov}});
 var ss=out.filter(function(o){return o.k%12>=6}).map(function(o){return o.p-o.r}),off=ss.reduce(function(a,b){return a+b},0)/ss.length;/* 정착 구간의 한쪽 치우침(부호 있음) */
 return{rows:out,mean:m,viol:viol,over:over,offset:off}}

/* ⑥ 합체 — 칼만 팀 업그레이드: 위치와 속도 두 개를 함께 추정 (같은 다섯 줄을 2×2 행렬로) */
function fly6(t,spd,turn){if(turn){var p=24,ph=((t%p)+p)%p;return ph<p/2?-6+ph:6-(ph-p/2)}var a=spd===1?0.6:spd===3?1.9:1;return 5*Math.sin(2*Math.PI*t*a/80)+1.5*Math.sin(2*Math.PI*t*a/37+0.7)}
function kfCV(){/* 상태 [위치, 속도], A=[[1,1],[0,1]], H=[1,0] */
 return{x:0,s:0,P:[[4,0],[0,1]],
  step:function(z,q,R){var x=this.x+this.s,s=this.s,P=this.P;
   var p00=P[0][0]+P[0][1]+P[1][0]+P[1][1]+q/4,p01=P[0][1]+P[1][1]+q/2,p10=P[1][0]+P[1][1]+q/2,p11=P[1][1]+q;
   var S=p00+R,k0=p00/S,k1=p10/S,y=z-x;
   this.x=x+k0*y;this.s=s+k1*y;this.P=[[(1-k0)*p00,(1-k0)*p01],[p10-k1*p00,p11-k1*p01]];this.K=k0;this.xp=x;return this}}}
function lv6(useKF,sig,spd,T,o){o=o||{};T=T||200;var f=o.fence||1,q=o.q==null?0.005:o.q,R=sig*sig,N=o.N||8,lam=0.5,qv=0.3,turn=!!o.turn;
 var kf=kfCV();kf.x=fly6(0,spd,turn);var p=0,v=0,warm=null,rows=[],uPrev=0,k,i;
 for(k=1;k<=T;k++){var x=fly6(k,spd,turn),z=x+sig*NZ[k+900];
  kf.step(z,q,R);var tgt,tr;
  if(useKF){tgt=kf.x;tr=[];for(i=1;i<=N;i++)tr.push(kf.x+kf.s*i)}else{tgt=z;tr=z}
  var pl=mpcPlan(p,v,tr,N,lam,qv,f,warm);warm=pl.u;var u=pl.u[0];
  v+=u;p+=v;var pv=railStep(p,v);p=pv[0];v=pv[1];rows.push({k:k,x:x,z:z,xh:kf.x,sh:kf.s,P:kf.P[0][0],K:kf.K,tgt:tgt,tr:tr,p:p,v:v,u:u,du:Math.abs(u-uPrev),hit:Math.abs(u)>=f-1e-6,plan:pl});uPrev=u}
 var sk=10,est=[],dist=[],du=[];rows.forEach(function(r,i){if(i<sk)return;est.push(r.tgt-r.x);dist.push(r.p-r.x);du.push(r.du)});
 var hit=rows.filter(function(r){return r.hit}).length/rows.length,hitLate=rows.slice(20).filter(function(r){return r.hit}).length/(rows.length-20);
 return{rows:rows,est:rms(est),dist:rms(dist),jit:du.reduce(function(a,b){return a+b},0)/du.length,raw:rms(rows.slice(sk).map(function(r){return r.z-r.x})),hit:hit,hitLate:hitLate}}

function score(){var base=lv6(true,1.5,2),raw=lv6(false,1.5,2);
 var cutKF=1-base.est/base.raw,cutJ=1-base.jit/raw.jit;
 function stars(c){var p=c*100;return p>=40?5:p>=30?4:p>=20?3:p>=10?2:1}
 var n2=lv6(true,3,2),c1=n2.est<n2.raw;
 var half=lv6(true,1.5,2,200,{fence:0.5}),c2=half.dist<=1.5*base.dist;
 var fast=lv6(true,1.5,3),c3=fast.est<fast.raw;
 var fastFix=lv6(true,1.5,3,200,{q:0.05}),c3fix=fastFix.est<fastFix.raw,normFix=lv6(true,1.5,2,200,{q:0.05}),slowFix=lv6(true,1.5,1,200,{q:0.05});
 return{base:base,raw:raw,cutKF:cutKF,cutJ:cutJ,starK:stars(cutKF),starM:stars(cutJ),
  checks:[{ok:c1,a:n2.est,b:n2.raw},{ok:c2,a:half.dist,b:base.dist},{ok:c3,a:fast.est,b:fast.raw,fix:c3fix,fa:fastFix.est,na:normFix.est,nb:normFix.raw,sa:slowFix.est,sb:slowFix.raw}],half:half,fast:fast,fastFix:fastFix,n2:n2}}

return{RAIL:RAIL,railStep:railStep,rng:rng,NZ:NZ,rms:rms,fly1:fly1,lv1:lv1,lv1best:lv1best,truth3:truth3,kf3:kf3,kf3stats:kf3stats,J4:J4,parts4:parts4,free4:free4,box4:box4,mpcPlan:mpcPlan,target5:target5,wind5:wind5,lv5:lv5,fly6:fly6,lv6:lv6,score:score};
})();
if(typeof module!=='undefined')module.exports=SIM;
