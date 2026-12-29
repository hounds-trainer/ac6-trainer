import{r as E,q as it,b as H,c as at,S as nt,d as rt,e as ct,f as lt,g as ht,h as pt}from"./staggers-CYap8HWH.js";import{b as ft}from"./impacts-C_x_ShOD.js";import{d as dt,j as ut}from"./shapeTable-BRkYp73p.js";import{cd as A,P as gt,au as mt,aw as vt,ax as _t,av as yt,D as wt,ce as bt,C as P,a as j,S as Mt,b as Z,cf as kt,cg as xt,ch as K,G as m,B as C}from"./index-CFzbWRTv.js";import{B as Lt}from"./billboards-DtK-O1u_.js";import{S as g,L as M,F as Q,G as tt,I as et,J as st,e as Dt,K as St,M as ot,N as zt,O as X}from"./pose-BD5hUgP3.js";const O=Math.PI/180,V=10,$={biped:"midBiped",reverse:"midReverse",tetra:"midTetra",tank:"heavyTank"},Y=[0,0],Bt=`
attribute vec3 aBase;
attribute vec3 aAxis;
attribute vec3 aLook;
varying vec3 vPos;
varying vec3 vBase;
varying vec3 vDir;
varying vec4 vLook;
void main() {
  vec3 a = (viewMatrix * vec4(aBase, 1.0)).xyz;
  vec3 ax = (viewMatrix * vec4(aAxis, 0.0)).xyz;
  float len = length(ax);
  vec3 dir = ax / max(len, 1e-4);
  vBase = a;
  vDir = dir;
  vLook = vec4(aLook, len);
  float use = len;
  if (a.z + dir.z * use > -1.0 && dir.z > 0.0) use = max(0.0, (-1.0 - a.z) / dir.z);
  vec3 b = a + dir * use;
  vec3 e = normalize(a + b);
  vec3 side = cross(dir, e);
  float sl = length(side);
  side = sl > 1e-3 ? side / sl : normalize(cross(vec3(0.0, 1.0, 0.0), e));
  vec3 along = cross(e, side);
  float pad = aLook.x * 1.25;
  vec3 p = position.y > 0.0 ? b : a;
  p += side * position.x * pad + along * position.y * pad * (dot(along, dir) < 0.0 ? -1.0 : 1.0);
  vPos = p;
  gl_Position = projectionMatrix * vec4(p, 1.0);
}
`,Ft=`
uniform vec3 uCore;
uniform vec3 uMid;
uniform vec3 uEdge;
uniform float uFlow;
uniform float uCover;
uniform vec2 uNear;
varying vec3 vPos;
varying vec3 vBase;
varying vec3 vDir;
varying vec4 vLook;

float hash2(vec2 p) {
  vec3 q = fract(vec3(p.xyx) * 0.1031);
  q += dot(q, q.yzx + 33.33);
  return fract((q.x + q.y) * q.z);
}
float noise2(vec2 p) {
  vec2 i = floor(p);
  vec2 f = fract(p);
  f = f * f * (3.0 - 2.0 * f);
  return mix(mix(hash2(i), hash2(i + vec2(1.0, 0.0)), f.x),
             mix(hash2(i + vec2(0.0, 1.0)), hash2(i + vec2(1.0, 1.0)), f.x), f.y);
}

void main() {
  float r = vLook.x;
  float len = vLook.w;
  vec3 d = normalize(vPos);
  float b = dot(vDir, d);
  float s = (b * dot(vBase, d) - dot(vBase, vDir)) / max(1.0 - b * b, 1e-3);
  float s1 = clamp(s, 0.0, len);
  vec3 p = vBase + vDir * s1;
  vec3 off = p - d * dot(p, d);
  float dist = length(off);
  float u = s1 / max(len, 1e-3);
  float lat = dot(off, normalize(cross(vDir, d) + vec3(1e-5))) / r;
  float n = noise2(vec2(s1 * 0.55 / r - uFlow / r, lat * 1.3 + vLook.z * 37.0));
  float n2 = noise2(vec2(s1 * 1.3 / r - uFlow * 2.0 / r, lat * 2.6 + vLook.z * 91.0));
  float grain = n * 0.65 + n2 * 0.35;

  float w = r * (0.5 + 0.5 * smoothstep(0.0, 0.14, u)) * pow(max(1.0 - u, 0.0), 0.62);
  w *= 0.72 + 0.56 * grain;
  float x = dist / max(w, 1e-3);
  float body = exp(-2.3 * x * x) * (1.0 - smoothstep(1.0, 1.3, x));
  float torn = smoothstep(0.0, 0.3, grain - (u * 1.1 - 0.56));
  body *= torn;
  vec3 q = vBase - d * dot(vBase, d);
  float ball = exp(-3.2 * dot(q, q) / (r * r * 0.42)) * 0.8;
  float heat = max(body * (1.1 - 0.8 * u), ball);
  float a = max(body * (1.0 - 0.35 * u), ball);

  a *= vLook.y * smoothstep(uNear.x, uNear.y, length(p));
  if (a < 0.004) discard;
  vec3 c = mix(uEdge, uMid, smoothstep(0.1, 0.48, heat));
  c = mix(c, uCore, smoothstep(0.55, 0.92, heat));
  gl_FragColor = vec4(c, 1.0);
  #include <colorspace_fragment>
  gl_FragColor = vec4(gl_FragColor.rgb * a, a * uCover);
}
`;function At(r,t,e,i,o,a){let s=r,c=t;const n=Math.hypot(s,c);if(n<1e-9?(s=e,c=i):(s/=n,c/=n),Math.acos(Math.min(1,Math.max(-1,e*s+i*c)))<=o){a.set(s,0,c);return}const h=(e*c-i*s<0?-1:1)*o,w=Math.cos(h),v=Math.sin(h);a.set(e*w-i*v,0,e*v+i*w)}function I(r,t){const e=Math.cos(t*O);r.set(r.x*e,-Math.sin(t*O),r.z*e)}class Tt{constructor(){this.mesh=null,this._geom=null,this._mat=null,this._jet=null,this._startupF=0,this._who="player",this._legType="biped",this._ports=[],this._n=0,this._look=null,this._phase={phase:"none",age:1/0},this._rec=null,this._get=t=>{const e=this._rec.get(t);return e?e[this._who==="player"?"mech":"enemy"]:null},this._attrs=[],this._p=new A,this._dirs={back:new A,waist:new A,leg:new A,front:new A,side:new A},this._size={back:[0,0],waist:[0,0],side:[0,0],leg:[0,0],front:[0,0]}}build(t,e,i){const o=e.ui.jet;this._jet=o,this._who=i,this._startupF=e.mech.abStartupFrames,this._look=o.looks[i];const a=new gt(2,2),s=new mt;s.index=a.index,s.setAttribute("position",a.getAttribute("position"));for(const n of["aBase","aAxis","aLook"]){const l=new vt(new Float32Array(V*3),3);l.setUsage(_t),s.setAttribute(n,l),this._attrs.push(l)}s.instanceCount=0,this._geom=s,this._mat=new yt({vertexShader:Bt,fragmentShader:Ft,uniforms:{uCore:{value:new P(o.colors[0])},uMid:{value:new P(o.colors[1])},uEdge:{value:new P(o.colors[2])},uFlow:{value:0},uCover:{value:o.cover},uNear:{value:new bt(o.nearFadeM[0],o.nearFadeM[1])}},transparent:!0,depthWrite:!1,premultipliedAlpha:!0,side:wt});const c=new j(s,this._mat);return c.frustumCulled=!1,c.visible=!1,c.renderOrder=-2,this.mesh=c,t.add(c),this.setLegType("biped",null),this}setLegType(t,e){if(!this._jet)return;const i=this._jet.nozzles;this._legType=$[t]?t:"biped";const o=e&&i[e]?e:$[this._legType];let a=i[o];if(this._who==="player"){const s=i.player;a=dt(o)?s:a.map(c=>c.part==="body"?s.find(n=>n.role===c.role):c)}this._ports=[];for(const s of a)for(const c of[1,-1]){const{joint:n,at:l}=ut(s.part,o,s.at,c);this._ports.push({role:s.role,side:c,joint:n,at:l})}}_fillSizes(t,e){const i=this._look,o=this._jet.time,a=(s,c,n)=>{for(const l in this._size){const f=s[l]||Y,h=c[l]||Y;this._size[l][0]=f[0]+(h[0]-f[0])*n,this._size[l][1]=f[1]+(h[1]-f[1])*n}};if(t==="normal")a(i.normal,i.normal,0);else if(t==="cut")a(i.normal,Y,E(e+1,0,o.cutF));else if(t==="qb"){const s=it(o,e);s<0?a(i.normal,Y,-s):a(i.normal,i.qb,s)}else if(t==="charge")a(Y,i.charge,E(e+1,0,this._startupF));else{a(i.ab,i.abBurst,H(o,e));const s=E(e+1,0,3);if(s<1)for(const c in this._size)this._size[c][0]*=s}}sync(t,e,i,o){if(!this.mesh)return;const a=this._jet,s=t.jetMode;if(this._n=0,s!=="normal"&&s!=="qb"&&s!=="ab"){this._flush();return}this._fillSizes(o.phase,o.age);const c=Math.sin(t.yaw),n=Math.cos(t.yaw),l=t.jetDirX*-c+t.jetDirZ*n,f=t.jetDirX*n+t.jetDirZ*c,h=this._dirs,w=s==="ab"?a.turnLimitAbDeg:s==="qb"?a.turnLimitQbDeg:a.turnLimitNormalDeg;At(t.jetDirX,t.jetDirZ,-c,n,w*O,h.back),h.waist.copy(h.back),I(h.waist,a.waistDownDeg),h.leg.copy(h.back),I(h.leg,s==="ab"?0:a.legDownDeg),h.front.set(c,0,-n),I(h.front,a.frontDownDeg);const v=Math.sin(a.sideBackDeg*O),_=Math.cos(a.sideBackDeg*O),[L,y]=a.abSplayDeg[this._who],G=Math.tan((y+(L-y)*H(a.time,o.age))*O),W=s==="ab"?Math.tan(a.abLegSplayDeg[this._who]*O):0,q=E(-l,.3,.8),R=this._attrs[0].array,D=this._attrs[1].array,S=this._attrs[2].array,B=Math.floor(e/Math.max(1,a.flickerFrames));for(let z=0;z<this._ports.length&&this._n<V;z++){const d=this._ports[z],T=this._size[d.role];let u=1,p=h[d.role];d.role==="side"?(u=E(f*d.side,.2,.6),p=h.side,p.set(n*d.side*_-c*v,0,c*d.side*_+n*v)):d.role==="back"?(p=h.side,p.set(h.back.x+n*d.side*G,0,h.back.z+c*d.side*G).normalize()):u=d.role==="front"?q:1-q,d.role==="leg"&&W>0&&(p=h.side,p.set(h.leg.x+n*d.side*W,h.leg.y,h.leg.z+c*d.side*W).normalize());const b=ft(z+(this._who==="player"?32:0),B),k=T[0]*u*(1-a.flickerRate*b),F=T[1]*(.5+.5*u);if(!(k>.05)||!(F>0))continue;const J=i[d.joint];J.updateWorldMatrix(!0,!1),this._p.set(d.at[0],d.at[1],d.at[2]).applyMatrix4(J.matrixWorld);const x=this._n*3;R[x]=this._p.x,R[x+1]=this._p.y,R[x+2]=this._p.z,D[x]=p.x*k,D[x+1]=p.y*k,D[x+2]=p.z*k,S[x]=F,S[x+1]=this._look.bright,S[x+2]=z/V,this._n++}const N=this._mat.uniforms;N.uFlow.value=e%3600*a.flowMPerFrame,this._flush()}phaseOf(t,e){return t.jetPhase?t.jetPhase:(this._rec=e.recorder,this._rec?at(this._get,e.time.frame,this._startupF,this._phase):(this._phase.phase=t.jetMode,this._phase.age=1/0,this._phase))}_flush(){if(this._geom.instanceCount=this._n,this.mesh.visible=this._n>0,this._n!==0)for(const t of this._attrs)t.needsUpdate=!0}dispose(){this.mesh&&(this.mesh.parent&&this.mesh.parent.remove(this.mesh),this._geom.dispose(),this._mat.dispose(),this.mesh=null)}}function Ot(r){const t=r&&r.ui&&r.ui.paView;if(!t||typeof t.centerYM!="number")throw new Error(`tuning.ui.paView が見つかりません。
　ui: { paView: { … } } の中に次を足してください:
　　centerYM: 5.5, startupScaleFrom: 0.25, opacityStartup: 0.10,
　　opacityOpen: 0.34, opacityActive: 0.20, opacityMin: 0.05, segments: 16`);return t}function jt(r,t){const e=r&&r.mech?r.mech.expansion:null,i=t&&t!=="none"?t:e?e.active:null,o=e&&e.presets?e.presets[i]:null;return o&&typeof o.radiusM=="number"?o.radiusM:0}class Vt{constructor(){this.pa=null,this.paWire=null,this._paMat=null,this._paWireMat=null,this._paView=null,this._colors=null,this._scene=null,this._warned=!1}build(t,e){const i=t.data.ui.colors;this._colors={pa:new P(i.pa),paOpen:new P(i.paOpen),paStartup:new P(i.paStartup)};const o=Ot(t.data),a=jt(t.data,e),s=new Mt(a,o.segments,Math.max(4,o.segments>>1)),c=new Z({color:this._colors.pa,transparent:!0,opacity:o.opacityActive,depthWrite:!1,side:kt});this.pa=new j(s,c),this.pa.visible=!1,this.pa.position.y=o.centerYM;const n=new Z({color:this._colors.pa,transparent:!0,opacity:o.opacityActive,wireframe:!0,depthWrite:!1});this.paWire=new j(s,n),this.paWire.visible=!1,this.paWire.position.y=o.centerYM,t.scene.add(this.pa),t.scene.add(this.paWire),this._scene=t.scene,this._paMat=c,this._paWireMat=n,this._paView=o}sync(t,e,i,o){if(!this.pa)return;if(!t||typeof t.stateAt!="function"){this._warned||(this._warned=!0,console.error((o||"view")+": 渡された写しに pulse がありません（パルスアーマーが描けません）")),this.pa.visible=!1,this.paWire.visible=!1;return}const a=t.stateAt(i),s=this._paView;if(a!=="startup"&&a!=="open"&&a!=="active"){this.pa.visible=!1,this.paWire.visible=!1;return}let c=this._colors.pa,n=s.opacityActive,l=1;if(a==="startup"){const f=t.startupFrames,h=f>0?1-t.startupLeft(i)/f:1;l=s.startupScaleFrom+(1-s.startupScaleFrom)*h,c=this._colors.paStartup,n=s.opacityStartup}else if(a==="open")c=this._colors.paOpen,n=s.opacityOpen;else{const f=t.gaugeMax,h=f>0?t.gauge/f:0;n=s.opacityMin+(s.opacityActive-s.opacityMin)*(h>0?h:0)}this.pa.visible=!0,this.paWire.visible=!0,this.pa.position.set(e[0],e[1]+s.centerYM,e[2]),this.paWire.position.copy(this.pa.position),this.pa.scale.setScalar(l),this.paWire.scale.setScalar(l),this._paMat.color.copy(c),this._paWireMat.color.copy(c),this._paMat.opacity=n,this._paWireMat.opacity=n*1.3}dispose(){this._scene&&this.pa&&(this._scene.remove(this.pa),this._scene.remove(this.paWire)),this.pa&&(this.pa.geometry.dispose(),this._paMat.dispose(),this._paWireMat.dispose()),this.pa=null,this.paWire=null,this._paMat=null,this._paWireMat=null,this._scene=null}}const Rt=`
varying vec2 vUv;
varying vec3 vInfo;
varying vec4 vColor;

float hash1(float n) { return fract(sin(n * 12.9898) * 43758.5453); }

float bolt(vec2 p, float r0, float r1, float knots, float amp, float w, float id) {
  float u = (p.x - r0) / max(0.001, r1 - r0);
  if (u < 0.0 || u > 1.0) return 0.0;
  float s = u * knots;
  float k = floor(s);
  float o = mix(hash1(id + k), hash1(id + k + 1.0), s - k) - 0.5;
  float half_ = w * (1.0 - 0.6 * u);
  return 1.0 - smoothstep(half_ * 0.45, half_, abs(p.y - o * amp));
}

void main() {
  vec2 p = vUv;
  if (length(p) > 1.0) discard;
  float t = vInfo.y;
  float seed = vInfo.z * 97.0;
  float v = 0.0;

  if (vInfo.x < 0.5) {
    // burst
    for (int i = 0; i < 6; i++) {
      float fi = float(i);
      float a = 6.2831853 * (vInfo.z + (fi + 0.6 * hash1(seed + fi)) / 6.0);
      float c = cos(a);
      float s = sin(a);
      vec2 q = vec2(c * p.x + s * p.y, c * p.y - s * p.x);
      float head = (0.75 + 0.25 * hash1(seed + fi + 20.0)) * (0.85 + 0.15 * t);
      v = max(v, bolt(q, 0.3 + 0.25 * t, head, 5.0, 0.2, 0.042, seed + fi * 11.0));
    }
    v *= 1.0 - t * t;
  } else {
    // spark
    float a = 6.2831853 * vInfo.z;
    float c = cos(a);
    float s = sin(a);
    vec2 q = vec2(c * p.x + s * p.y, c * p.y - s * p.x);
    v = bolt(q, -0.9, 0.9, 5.0, 0.6, 0.13, seed);
    v *= smoothstep(0.0, 0.2, t + 0.1) * (1.0 - t);
  }

  float k = v * vColor.a;
  if (k <= 0.0) discard;
  gl_FragColor = vec4(vColor.rgb, 1.0);
  #include <colorspace_fragment>
  gl_FragColor = vec4(gl_FragColor.rgb * k, k);
}
`;class It extends Lt{constructor(){super(nt,Rt),this._at=new A,this._spark={start:0,age:0,x:0,y:0,z:0,seed:0}}build(t){super.build(t),this.mesh.renderOrder=-1}sync(t,e,i,o,a,s,c=1){if(!this.mesh)return;this.begin();const n=a.ui.staggerFx;if(t&&c>0){const l=n[s],f=g.body;i.updateWorldMatrix(!0,!1);const h=l.burst,w=e>=0?o-e:h.frames+l.spark.frames;w<h.frames&&(this._at.set(0,f.offsetYM,f.offsetZM).applyMatrix4(i.matrixWorld),this.put(this._at.x,this._at.y,this._at.z,rt,w/h.frames,e*.381966%1,h.radiusM,n.color,h.opacity*c));const v=l.spark,_=this._spark,L=ct(l);for(let y=0;y<L;y++)lt(l,s,y,o,_)&&(o-_.start>w-h.frames||(this._at.set(_.x*n.spreadXM,f.offsetYM+n.spreadYM[0]+(_.y*.5+.5)*(n.spreadYM[1]-n.spreadYM[0]),f.offsetZM+_.z*n.spreadZM).applyMatrix4(i.matrixWorld),this.put(this._at.x,this._at.y,this._at.z,ht,_.age/v.frames,_.seed,v.radiusM,n.color,v.opacity*c)))}this.end(n.pullM)}}const Pt={spineDeg:0,waistDeg:0,foldSpineDeg:0,foldWaistDeg:0,gunUpDeg:0,neckDeg:0,twistDeg:0,rollDeg:0,sinkM:0,flingLDeg:0,flingRDeg:0,armFwdDeg:0,droop:0},U={spineDeg:0,neckDeg:0};function Ut(r){return typeof r.staggerPoseBegin=="number"?r.staggerPoseBegin:r.staggerBeginFrame}function Jt(r,t,e,i,o,a,s){return!t||!(e>=0)?null:(U.spineDeg=r.mech.lookAt.staggerSpineDeg,U.neckDeg=r.mech.lookAt.staggerNeckDeg,pt(r.ui.staggerPose,i-e,r.mech.staggerDirectHitFrames,o,1-Math.min(a,s),U,Pt))}function Ht(r,t,e,i=1){const o=[],a=[];for(const c of r.pieces)for(const{v:n,tone:l}of c)for(const f of i>0?n:[n[0],n[2],n[1]])r.joint?o.push(i*f[0]-e[0],f[1]-e[1],f[2]-e[2]):o.push(i*f[0]*t.width/2,f[1]*t.height/2,f[2]*t.depth/2),a.push(l,l,l);const s=new xt;return s.setAttribute("position",new K(o,3)),s.setAttribute("color",new K(a,3)),s.computeVertexNormals(),s.parameters={width:t.width,height:t.height,depth:t.depth},s}function Zt(r,t,e,i,o){const a=new C(r,o,t),s=a.attributes.position,c=e/r,n=i/t;for(let l=0;l<s.count;l+=1)s.getY(l)<0&&(s.setX(l,s.getX(l)*c),s.setZ(l,s.getZ(l)*n));return s.needsUpdate=!0,a.computeVertexNormals(),a}function Kt(r,t,e="arm"){const i=zt(r,e),o=new m;if(r==="thrown")return Wt(i,o,t);const a=new C(i.widthM,i.heightM,i.lengthM),s=new j(a,t);return s.position.set(0,i.centerYM,-i.lengthM/2),o.add(s),{group:o,barrel:s,geometries:[a]}}function Wt(r,t,e){const i=[],o=(n,l,f,h,w,v,_=0)=>{const L=new C(n,l,f);i.push(L);const y=new j(L,e);return y.position.set(h,w,v),y.rotation.y=_,t.add(y),y},a=r.lengthM,s=r.centerYM,c=o(.7,r.heightM,a,0,s,-a/2);for(const n of[-1,1])o(1.5,.45,.45,n*.95,s,-a*.72,n*.28);for(let n=-3;n<=3;n+=1){const l=n*.5;o(.36,.6,.8,l,s,-a+.1+Math.abs(l)*.28)}return{group:t,barrel:c,geometries:i}}function Xt(r,t){const e=ot(),i=new C(e.widthM,e.heightM,e.depthM),o=new j(i,t);return o.position.set(0,e.centerYM,e.centerZM),r.add(o),{mesh:o,geometry:i}}function $t(r,t){const e=ot(),i=new C(e.widthM,e.depthM,e.heightM),o=new j(i,t);return o.position.set(0,-g.arm.forearmM-e.depthM/2,0),r.add(o),{mesh:o,geometry:i}}function Qt(r,t){const e=new m;e.rotation.order=M,r.add(e);const i=new m;i.rotation.order=M,e.add(i);const o=new m;o.position.y=g.torsoPivotYM,o.rotation.order=M,e.add(o);const a=new m;a.position.set(0,g.spineAPivotYM-g.torsoPivotYM,g.spineAPivotZM),a.rotation.order=M,o.add(a);const s=new m;s.position.y=g.neckYM,s.rotation.order=M,a.add(s);const c=u=>{const p=new m;p.position.set(u*g.arm.shoulderXM,g.arm.shoulderYM,0),p.rotation.order=M,a.add(p);const b=new m;return b.position.set(0,-g.arm.upperArmM,0),b.rotation.order=M,p.add(b),{shoulder:p,elbow:b}},n=c(-1),l=c(1),f=u=>{const p=new m;return p.position.set(u*g.back.xM,g.back.yM,g.back.zM),a.add(p),p},h=f(-1),w=f(1),v=u=>{const p=new m;return p.position.set(u*g.hand.xM,g.hand.yM,g.hand.zM),a.add(p),p},_=v(-1),L=v(1),y=Q(t),G=tt(t),W=et(t),q=st(t),R=u=>{const p=new m;p.position.set(u*g.leg.sideXM,y,0),p.rotation.order=M,i.add(p);const b=new m;b.position.set(0,-G,0),b.rotation.order=M,p.add(b);const k=new m;k.position.set(0,-W,0),k.rotation.order=M,b.add(k);const F=new m;return F.position.set(0,-q,0),F.rotation.order=M,k.add(F),{hipJoint:p,knee:b,ankle:k,foot:F}},D=R(-1),S=R(1),B=u=>{const p=new m;return p.rotation.order=M,u.add(p),p},N=B(i),z=B(i),d={legsFront:N,legsBack:z,shinsFront:B(N),shinsBack:B(z)},T=Object.fromEntries(Dt.map(u=>[u,B(d[St(u)])]));return{lean:e,hip:i,torso:o,spineA:a,neck:s,shoulderL:n.shoulder,elbowL:n.elbow,shoulderR:l.shoulder,elbowR:l.elbow,handL:_,handR:L,hipL:D.hipJoint,kneeL:D.knee,ankleL:D.ankle,footL:D.foot,hipR:S.hipJoint,kneeR:S.knee,ankleR:S.ankle,footR:S.foot,...d,...T,backL:h,backR:w}}function te(r,t){const e=Q(t),i=tt(t);r.hipL.position.y=e,r.hipR.position.y=e,r.kneeL.position.y=-i,r.kneeR.position.y=-i;const o=et(t);r.ankleL.position.y=-o,r.ankleR.position.y=-o;const a=st(t);r.footL.position.y=-a,r.footR.position.y=-a}function ee(r,t){if(!(!r||!t)){for(let e=0;e<X.length;e++){const i=X[e],o=r[i];if(!o)throw new Error(`rig.js: 関節 '${i}' が rig にありません。
　buildRig() の返り値と pose.js の JOINT_KEYS を突き合わせてください。`);const a=t.joints[i];o.rotation.set(a.x,a.y,a.z)}if(t.offsets){const e=Object.keys(t.offsets);for(let i=0;i<e.length;i++){const o=e[i],a=r[o];if(!a)throw new Error(`rig.js: offsets の '${o}' が rig にありません。
　buildRig() の返り値と pose.js の offsets のキーを突き合わせてください。`);const s=t.offsets[o];a.position.set(s[0],s[1],s[2])}}}}export{Tt as J,Vt as P,It as S,$t as a,Qt as b,te as c,Ht as d,Kt as e,Xt as f,ee as g,Ut as p,Jt as s,Zt as t};
