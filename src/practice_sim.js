/* ── 실전 연습장 계산 (설명용 모형) ── */
var PSIM=(function(){
'use strict';
var NZ=SIM.NZ;
function rms(a){return SIM.rms(a)}
function mean(a){return a.reduce(function(x,y){return x+y},0)/Math.max(1,a.length)}
/* 숫자 하나짜리 1차 모델 MPC: x' = a·x + b·u + d, 비용 Σ(x−r)² + λu², |u|≤f */
function mpc1(a,b,x0,r,N,lam,f,d,warm){var i,j,k,H=[],g=[];for(i=0;i<N;i++){H.push(new Float64Array(N));g.push(0)}
 for(i=1;i<=N;i++){var ai=Math.pow(a,i),c=ai*x0-(typeof r==='number'?r:r[Math.min(i-1,r.length-1)]);for(j=0;j<i;j++)c+=Math.pow(a,i-1-j)*d;
  for(j=0;j<i;j++){var gj=Math.pow(a,i-1-j)*b;g[j]+=2*gj*c;for(k=0;k<i;k++)H[j][k]+=2*gj*Math.pow(a,i-1-k)*b}}
 for(j=0;j<N;j++)H[j][j]+=2*lam+1e-9;
 var u=new Float64Array(N);if(warm)for(j=0;j<N;j++)u[j]=Math.max(-f,Math.min(f,warm[j+1]!=null?warm[j+1]:0));
 for(var sw=0;sw<60;sw++){var dm=0;for(j=0;j<N;j++){var s=g[j];for(k=0;k<N;k++)s+=H[j][k]*u[k];var nu=Math.max(-f,Math.min(f,u[j]-s/H[j][j]));dm=Math.max(dm,Math.abs(nu-u[j]));u[j]=nu}if(dm<1e-7)break}
 return Array.prototype.slice.call(u)}

/* 가마: 온도 편차 x(℃, 목표 1450℃ 기준), x' = 0.9x + 2u + d, 소프트센서 z = x + σ잡음 */
function kiln(p){var T=150,a=0.9,b=2,x=0,xh=0,P=10,Q=p.Qk||1,Rt=p.sig*p.sig,R=Rt*p.rmul,dh=0,warm=null,rows=[],uPrev=0,k;
 for(k=0;k<T;k++){var r=k<90?0:20,d=(k>=40?p.D:0)+0.5*NZ[k+2100];
  var z=x+p.sig*NZ[k+2500],xe;
  if(p.kf){var xp=a*xh+b*uPrev+dh,Pp=a*a*P+Q,K=Pp/(Pp+R);xe=xp+K*(z-xp);P=(1-K)*Pp;dh+=(p.gd||0.1)*(xe-xp);xh=xe}
  else{xe=z;dh+=0.15*(z-(a*(rows.length?rows[rows.length-1].xe:0)+b*uPrev+dh))}
  var plan=mpc1(a,b,xe,r,p.N,p.lam,p.f,dh,warm);warm=plan;var u=plan[0];
  rows.push({k:k,x:x,z:z,xe:xe,r:r,u:u,du:Math.abs(u-uPrev),hit:Math.abs(u)>=p.f-1e-6});
  x=a*x+b*u+d;uPrev=u}
 var s=rows.slice(10),err=rms(s.map(function(o){return o.x-o.r})),jit=mean(s.map(function(o){return o.du})),hit=mean(s.map(function(o){return o.hit?1:0})),fuel=mean(s.map(function(o){return Math.abs(o.u)}));
 return{rows:rows,m:[err,jit,hit,fuel],score:err+4*jit}}

/* 드론: 높이 p(m), 속도 v, 추력 u(위로 가속), 돌풍 */
function kfCV(){return{x:0,s:0,P:[[1,0],[0,1]],step:function(z,q,R,u){u=u||0;var s=this.s+u,x=this.x+s,P=this.P,p00=P[0][0]+P[0][1]+P[1][0]+P[1][1]+q/4,p01=P[0][1]+P[1][1]+q/2,p10=P[1][0]+P[1][1]+q/2,p11=P[1][1]+q,S=p00+R,k0=p00/S,k1=p10/S,y=z-x;this.x=x+k0*y;this.s=s+k1*y;this.P=[[(1-k0)*p00,(1-k0)*p01],[p10-k1*p00,p11-k1*p01]];this.K=k0;return this}}}
function drone(p){var T=120,pz=0,v=0,kf=kfCV(),warm=null,rows=[],uPrev=0,dh=0,vPrev=0,xePrev=0,k,over=0;
 for(k=0;k<T;k++){var r=k<60?2:3,z=pz+p.sig*NZ[k+3100],xe,ve;
  if(p.kf){kf.step(z,p.qd||0.0005,p.sig*p.sig,uPrev);xe=kf.x;ve=kf.s}else{xe=z;ve=z-xePrev}
  var pl=SIM.mpcPlan(xe,ve,r,p.N,p.lam,0.3,p.f,warm,0);warm=pl.u;var u=pl.u[0];
  var g=p.G*NZ[k+3600];
  rows.push({k:k,x:pz,z:z,xe:xe,r:r,u:u,du:Math.abs(u-uPrev),hit:Math.abs(u)>=p.f-1e-6});
  v=v+u+g;pz=pz+v;if(pz<0){pz=0;v=0}xePrev=xe;uPrev=u;
  if(k>=60&&k<90)over=Math.max(over,pz-3);if(k<40)over=Math.max(over,pz-2)}
 var s=rows.filter(function(o){return (o.k>=25&&o.k<60)||o.k>=85}),err=rms(s.map(function(o){return o.x-o.r})),jit=mean(rows.slice(8).map(function(o){return o.du})),hit=mean(rows.slice(8).map(function(o){return o.hit?1:0}));
 return{rows:rows,m:[err*100,jit,hit,over*100],score:err*100+0.3*over*100+0.4*p.N}}

/* 태풍: 진로 위 위치(km). 진짜 속도는 천천히 바뀜, 모델은 20 km/h 고정으로 출발 */
function typhoon(p){var T=96,x=0,rows=[],kf=kfCV(),k,used=0,cover=0,n=0,mo=0;kf.x=0;kf.s=20;kf.P=[[100,0],[0,25]];
 for(k=1;k<=T;k++){var spd=20+8*k/96+4*Math.sin(2*Math.PI*k/40)+3*NZ[k+4100];x+=spd;mo+=20;
  var obs=(k%p.gap===0),z=obs?x+p.sig*NZ[k+4500]:null;
  /* 예측만 하는 시간은 관측 없이 예측 두 줄만 */
  var P=kf.P,q=p.q;kf.x+=kf.s;kf.P=[[P[0][0]+P[0][1]+P[1][0]+P[1][1]+q/4,P[0][1]+P[1][1]+q/2],[P[1][0]+P[1][1]+q/2,P[1][1]+q]];
  if(obs){used++;var R=p.sig*p.sig*p.rmul,S=kf.P[0][0]+R,k0=kf.P[0][0]/S,k1=kf.P[1][0]/S,y=z-kf.x;kf.x+=k0*y;kf.s+=k1*y;var Q2=kf.P;kf.P=[[(1-k0)*Q2[0][0],(1-k0)*Q2[0][1]],[Q2[1][0]-k1*Q2[0][0],Q2[1][1]-k1*Q2[0][1]]]}
  var sd=Math.sqrt(kf.P[0][0]);if(k>12){n++;if(Math.abs(kf.x-x)<=2*sd)cover++}
  rows.push({k:k,x:x,z:z,xe:kf.x,sd:sd,mo:mo})}
 var xf=x,t;for(t=1;t<=72;t++)xf+=20+8*(T+t)/96+4*Math.sin(2*Math.PI*(T+t)/40);var fc=kf.x+72*kf.s,mfc=mo+72*20;
 var s=rows.slice(12),err=rms(s.map(function(o){return o.xe-o.x})),merr=rms(s.map(function(o){return o.mo-o.x}));
 return{rows:rows,m:[err,Math.abs(fc-xf),cover/n,used],score:err+0.1*Math.abs(fc-xf),modelOnly:merr,mfc:Math.abs(mfc-xf)}}

return{kiln:kiln,drone:drone,typhoon:typhoon,mpc1:mpc1};
})();
if(typeof module!=='undefined')module.exports=PSIM;
