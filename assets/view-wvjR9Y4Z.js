import{cj as A,ck as z,B as K,G as I,a as b,C as _,S as x,av as W,cd as N,cl as Z,cf as $,aV as B,cm as D,cn as X,b as L,co as Y}from"./index-CFzbWRTv.js";import{s as G}from"./index-BwdyCwq-.js";import{c as Q,d as J,e as ee,I as se}from"./impacts-C_x_ShOD.js";import{B as U}from"./billboards-DtK-O1u_.js";import{M as oe,a as te,b as ie,c as le}from"./muzzles-DP-Yk9M6.js";import"./pose-BD5hUgP3.js";import"./orbit-BIGmum6X.js";import"./shapeTable-BRkYp73p.js";import"./past-C5Uhk9wh.js";const F=8,C=Math.PI/2;function ae(a){const s=["missileBodyRadiusRatio","missileBodyLengthRatio","missileNoseLengthRatio","missileFinSpanRatio","missileFinLengthRatio","missileFinThicknessRatio","missileTrailRatio"];for(const n of s)if(typeof a[n]!="number")throw new Error(`tuning.weapons.view にミサイルの形の値が足りません。
　足りないのは ${n} です。次を weapons: { view: { … } } の中に足してください
　（すべて missileRadiusM に対する倍率）:
　　missileBodyRadiusRatio: 0.5, missileBodyLengthRatio: 2.6,
　　missileNoseLengthRatio: 1.2, missileFinSpanRatio: 1.1,
　　missileFinLengthRatio: 0.9, missileFinThicknessRatio: 0.12,
　　missileTrailRatio: 5`);return{bodyR:a.missileBodyRadiusRatio,bodyL:a.missileBodyLengthRatio,noseL:a.missileNoseLengthRatio,finSpan:a.missileFinSpanRatio,finL:a.missileFinLengthRatio,finT:a.missileFinThicknessRatio,trail:a.missileTrailRatio}}function re(a){const s=new A(a.bodyR,a.bodyR,a.bodyL,F);s.rotateX(C);const n=new z(a.bodyR,a.noseL,F);n.rotateX(C);const i=new K(a.finT,a.finSpan*2,a.finL),l=new z(a.bodyR,1,F);return l.rotateX(-C),{body:s,nose:n,fin:i,flame:l,list:[s,n,i,l]}}function ne(a,s,n,i=null){const l=new I,r=new b(a.body,n);l.add(r);const c=new b(a.nose,n);c.position.z=s.bodyL/2+s.noseL/2,l.add(c);const h=-s.bodyL/2+s.finL/2,d=new b(a.fin,n);d.position.z=h,l.add(d);const m=new b(a.fin,n);m.position.z=h,m.rotation.z=C,l.add(m);let t=null;return i&&(t=new b(a.flame,i),t.scale.set(1,1,s.trail),t.position.z=-s.bodyL/2-s.trail/2,l.add(t)),{group:l,flame:t}}const ce=16,he=.4,fe=5,me=`
varying vec3 vN;
varying vec3 vV;
varying float vY;
varying vec3 vP;
void main() {
  vP = position;
  vec4 wp = modelMatrix * vec4(position, 1.0);
  vec4 mv = viewMatrix * wp;
  vN = normalize(normalMatrix * normal);
  vV = normalize(-mv.xyz);
  vY = wp.y;
  gl_Position = projectionMatrix * mv;
}`,ue=`
uniform vec3 uColor;
uniform vec3 uRimColor;
uniform float uFill;
uniform float uRim;
uniform float uPower;
uniform float uBolt;
uniform float uSeed;
varying vec3 vN;
varying vec3 vV;
varying float vY;
varying vec3 vP;
float hash3(vec3 p) {
  return fract(sin(dot(p, vec3(127.1, 311.7, 74.7)) + uSeed * 17.3) * 43758.5453);
}
float noise3(vec3 p) {
  vec3 i = floor(p);
  vec3 f = fract(p);
  f = f * f * (3.0 - 2.0 * f);
  vec4 a = vec4(hash3(i), hash3(i + vec3(0, 1, 0)), hash3(i + vec3(0, 0, 1)), hash3(i + vec3(0, 1, 1)));
  vec4 b = vec4(hash3(i + vec3(1, 0, 0)), hash3(i + vec3(1, 1, 0)), hash3(i + vec3(1, 0, 1)), hash3(i + vec3(1, 1, 1)));
  vec4 x = mix(a, b, f.x);
  vec2 y = mix(x.xz, x.yw, f.y);
  return mix(y.x, y.y, f.z);
}
// 稲妻：ゆがめたノイズがある値を横切る所を、細い線と淡いにじみで光らせる。半分ほどの場所は消しておく
float boltAt(vec3 p) {
  vec3 q = p * 3.2;
  vec3 w = q + 0.55 * vec3(noise3(q * 2.3 + 7.0), noise3(q * 2.3 + 19.0), noise3(q * 2.3 + 31.0));
  float d = abs(noise3(w) + 0.35 * noise3(w * 3.1) - 0.67);
  float b = (1.0 - smoothstep(0.004, 0.022, d)) + 0.35 * (1.0 - smoothstep(0.0, 0.09, d));
  return b * smoothstep(0.35, 0.6, noise3(q * 0.8 + 50.0));
}
void main() {
  float edge = pow(1.0 - abs(dot(normalize(vN), normalize(vV))), uPower);
  float line = 1.0 - smoothstep(0.0, ${he.toFixed(2)}, abs(vY));
  float bolt = uBolt > 0.0 ? uBolt * boltAt(vP) : 0.0;
  float k = clamp(max(max(edge, line), bolt), 0.0, 1.0);
  gl_FragColor = vec4(mix(uColor, uRimColor, k), clamp(uFill + (uRim - uFill) * k, 0.0, 1.0));
  #include <colorspace_fragment>
}`;class de{constructor(s,n){this._look={};for(const i of Object.keys(n||{})){const l=n[i];this._look[i]={...l,colorObj:new _(l.color),rimObj:new _(l.rimColor)}}this._geo=new x(1,48,32),this._pool=[];for(let i=0;i<ce;i++){const l=new W({vertexShader:me,fragmentShader:ue,transparent:!0,depthWrite:!1,uniforms:{uColor:{value:new _},uRimColor:{value:new _},uFill:{value:0},uRim:{value:0},uPower:{value:1},uBolt:{value:0},uSeed:{value:0}}}),r=new b(this._geo,l);r.visible=!1,s.add(r),this._pool.push(r)}this._eye=new N;for(const i of this._pool)i.onBeforeRender=(l,r,c)=>{this._eye.setFromMatrixPosition(c.matrixWorld);const h=this._eye.distanceTo(i.position)<i.scale.x;i.material.side=h?Z:$}}owns(s){return Object.prototype.hasOwnProperty.call(this._look,s)}draw(s,n){let i=0;for(let l=0;l<s.length&&i<this._pool.length;l++){const r=s[l];if(!r.alive||!r.sphere||!this.owns(r.weaponId))continue;const c=n-r.spawnFrame,h=this._look[r.weaponId],d=this._pool[i++];d.visible=!0,d.position.set(r.pos[0],r.pos[1],r.pos[2]),d.scale.setScalar(G(r.sphere,c));const m=c<r.sphere.spreadFrames,t=d.material.uniforms;t.uColor.value.copy(h.colorObj),t.uRimColor.value.copy(h.rimObj);const e=h.fadeOut&&!m?(r.sphere.lifeFrames-c)/Math.max(1,r.sphere.lifeFrames-r.sphere.spreadFrames):1;t.uFill.value=m?h.growFill:h.holdFill*e,t.uRim.value=m?h.growRim:h.holdRim*e,t.uPower.value=h.rimPower,t.uBolt.value=(m?h.growBolt:h.holdBolt)||0,t.uSeed.value=Math.floor(c/fe)}for(;i<this._pool.length;i++)this._pool[i].visible=!1}dispose(){this._geo.dispose();for(const s of this._pool)s.parent&&s.parent.remove(s),s.material.dispose();this._pool.length=0}}const pe=`
varying vec2 vUv;
varying vec3 vInfo;
varying vec4 vColor;

float hash1(float n) { return fract(n * 7.317 + n * n * 3.1); }

float streak(vec2 p, float a, float r0, float r1, float w) {
  vec2 dir = vec2(cos(a), sin(a));
  float along = dot(p, dir);
  float side = abs(dot(p, vec2(-dir.y, dir.x)));
  float u = clamp((along - r0) / max(0.001, r1 - r0), 0.0, 1.0);
  float inside = step(r0, along) * step(along, r1);
  float half_ = w * (1.0 - 0.8 * u);
  return inside * (1.0 - smoothstep(half_ * 0.4, half_, side));
}

void main() {
  vec2 p = vUv;
  float r = length(p);
  if (r > 1.0) discard;
  float t = vInfo.y;
  float seed = vInfo.z;
  float v = 0.0;

  if (vInfo.x < 0.5) {
    // direct
    float core = 0.34 * (1.0 - t);
    v = (1.0 - smoothstep(core * 0.35, core, r)) * (1.0 - t);
    for (int i = 0; i < 5; i++) {
      float fi = float(i);
      float a = 6.2831853 * (seed + (fi + 0.7 * hash1(seed + fi * 0.19)) / 5.0);
      float reach = 0.55 + 0.4 * hash1(seed * 0.71 + fi * 0.37);
      float head = reach * (0.5 + 0.5 * t);
      v = max(v, streak(p, a, head * (0.2 + 0.7 * t), head, 0.07) * (1.0 - t * t));
    }
  } else if (vInfo.x < 1.5) {
    // ricochet
    float a = 6.2831853 * seed;
    float head = 0.6 + 0.35 * t;
    v = streak(p, a, head * (0.15 + 0.6 * t), head, 0.075);
    v = max(v, streak(p, a + 0.55, head * (0.15 + 0.6 * t) * 0.8, head * 0.75, 0.06));
    v *= 1.0 - t;
  } else {
    // guard
    float ring = 0.5 + 0.38 * sqrt(t);
    float w = 0.11 * (1.0 - 0.5 * t);
    v = (1.0 - smoothstep(w * 0.4, w, abs(r - ring))) * (1.0 - t);
  }

  float k = v * vColor.a;
  if (k <= 0.0) discard;
  gl_FragColor = vec4(vColor.rgb, 1.0);
  #include <colorspace_fragment>
  gl_FragColor = vec4(gl_FragColor.rgb * k, vInfo.x < 1.5 ? 0.0 : k);
}
`;class _e extends U{constructor(){super(Q,pe)}draw(s,n,i){if(!this.mesh)return;const l=i.weapons.view.impact,r=s.items;this.begin();for(let c=0;c<r.length;c++){const h=r[c];if(h.kind<0)continue;const d=h.kind===J?l.direct:h.kind===ee?l.ricochet:l.guard,m=n-h.frame;if(m<0||m>=d.frames)continue;let t=0;for(let e=0;e<r.length;e++)r[e].kind>=0&&r[e].frame===h.frame&&t++;this.put(h.x,h.y,h.z,h.kind,m/d.frames,h.seed,d.radiusM*(t<=l.soloMax?l.soloMul:1),d.color,d.opacity)}this.end(l.pullM)}}const ve=`
varying vec2 vUv;
varying vec3 vInfo;
varying vec4 vColor;

void main() {
  float t = vInfo.y;
  float r = length(vUv) / (1.0 - 0.35 * t);
  if (r > 1.0) discard;
  float a = atan(vUv.y, vUv.x) + 6.2831853 * vInfo.z;
  float lobe = pow(0.5 + 0.5 * cos(4.0 * a), 3.0);
  float glow = pow(1.0 - r, 2.0);
  float core = 1.0 - smoothstep(0.1, 0.34 + 0.4 * lobe, r);
  float k = max(core, 0.6 * glow) * (1.0 - t) * vColor.a;
  if (k <= 0.0) discard;
  gl_FragColor = vec4(vColor.rgb, 1.0);
  #include <colorspace_fragment>
  gl_FragColor = vec4(gl_FragColor.rgb * k, 0.0);
}
`;class we extends U{constructor(){super(oe,ve)}draw(s,n,i){if(!this.mesh)return;const l=i.weapons.view.muzzle;this.begin();for(let r=0;r<s.items.length;r++){const c=s.items[r];if(c.kind<0)continue;const h=te(l,c.kind),d=n-c.frame;if(d<0||d>=h)continue;const m=c.player?l.player:l.enemy,t=c.kind===ie?l.rapidMul:1,e=s.shooterPosOf(c),o=c.anchor;this.put(c.x+e[0]-o[0],c.y+e[1]-o[1],c.z+e[2]-o[2],c.kind,d/h,c.seed,m.radiusM*t,l.color,m.opacity*t)}this.end(l.pullM)}}const be=256,ge=8,ye=32,ke=4,R=8;class Te{constructor(){this.root=null,this._bullets=[],this._blasts=[],this._spheres=[],this._scene=null,this._geoms=[],this._mats=[],this._colorCore=null,this._colorTrail=null,this._colorBlast=null,this._colorSphere=null,this._missileColors=null,this._sphereColors=null,this._bulletLooks={},this._splitLooks={},this._orbLooks={},this._flashes=[],this._flashNext=0,this._aim=new N,this._laserInfo={length:0,radius:0,color:"#ffffff"},this.impacts=new se,this._impactView=null,this.muzzles=new le,this._muzzleView=null,this._events=null,this._onHit=s=>this.impacts.pushHit(s),this._onSpawn=s=>this._pushFlash(s),this._onFire=null}build(s){const n=s.data.ui.colors,i=s.data.weapons.view;this._colorCore=new _("#ffffff"),this._colorTrail=new _(n.projectile),this._colorBlast=new _(n.stagger),this._colorSphere=new _(i.sphereColor),this._missileColors=E(i.missileColors),this._sphereColors=E(i.sphereColors),this._bulletLooks={};for(const t of Object.keys(i.bulletLook||{})){const e=i.bulletLook[t];this._bulletLooks[t]={...e,coreObj:new _(e.coreColor),trailObj:new _(e.trailColor)}}this._splitLooks={};for(const t of Object.keys(i.splitLook||{})){const e=i.splitLook[t];this._splitLooks[t]={...e,childKey:B(t,1),darkObj:new _(e.darkColor),flameObj:new _(e.flameColor),wakeObj:new _(e.wakeColor),flashObj:new _(e.flashColor)}}this._orbLooks={};for(const t of Object.keys(i.orbLook||{}))for(const e of D){const o=e==="shard"?i.orbLook[t].shard:i.orbLook[t].body;for(let u=0;u<X;u++)this._orbLooks[B(t,u,e)]={...o,first:u===0,coreObj:new _(o.coreColor),colorObj:new _(o.color)}}this.root=new I;const l=new x(1,R,R),r=new z(1,1,R),c=new x(1,R*2,R);this._geoms.push(l,r,c);const h=ae(s.data.weapons.view),d=re(h);for(const t of d.list)this._geoms.push(t);const m=new A(1,1,1,R);this._geoms.push(m);for(let t=0;t<be;t++){const e=new L({color:this._colorCore}),o=new L({color:this._colorTrail,transparent:!0,opacity:.55});this._mats.push(e,o);const u=new I,p=new b(l,e),g=new b(r,o);g.rotation.x=-Math.PI/2,u.add(p),u.add(g);const v=ne(d,h,e,o);v.group.visible=!1,u.add(v.group);const w=new L({color:"#ffffff",transparent:!0,opacity:1});this._mats.push(w);const f=new b(m,w);f.rotation.x=Math.PI/2,f.visible=!1,u.add(f),u.visible=!1,this.root.add(u),this._bullets.push({group:u,core:p,trail:g,coreMat:e,trailMat:o,missile:v.group,flame:v.flame,laser:f,laserMat:w})}for(let t=0;t<ge;t++){const e=new L({color:this._colorBlast,transparent:!0,opacity:.5});this._mats.push(e);const o=new b(c,e);o.visible=!1,this.root.add(o),this._blasts.push({mesh:o,mat:e})}for(let t=0;t<ye;t++){const e=new L({color:this._colorSphere,transparent:!0,opacity:.5});this._mats.push(e);const o=new b(c,e);o.visible=!1,this.root.add(o),this._spheres.push({mesh:o,mat:e})}for(let t=0;t<ke;t++){const e=new L({transparent:!0,opacity:1,depthWrite:!1,blending:Y});this._mats.push(e);const o=new b(c,e);o.visible=!1,this.root.add(o),this._flashes.push({mesh:o,mat:e,look:null,frame:0,x:0,y:0,z:0})}this._residual=new de(this.root,i.sphereLook),this._scene=s.scene,s.scene.add(this.root),this._impactView=new _e,this._impactView.build(s.scene),this._muzzleView=new we,this._muzzleView.build(s.scene),s.events&&(this._events=s.events,this._events.on("projectile:hit",this._onHit),this._events.on("projectile:spawn",this._onSpawn),this._onFire=t=>this.muzzles.pushFire(t,s.data),this._events.on("weapon:fire",this._onFire))}_pushFlash(s){const n=s.child===!0?this._splitLooks[s.weaponId]:null;if(!n)return;const i=this._flashes.length,l=this._flashes[(this._flashNext+i-1)%i],r=s.position;if(l.look&&l.frame===s.frame&&l.x===r[0]&&l.y===r[1]&&l.z===r[2])return;const c=this._flashes[this._flashNext];this._flashNext=(this._flashNext+1)%i,c.look=n,c.frame=s.frame,c.x=r[0],c.y=r[1],c.z=r[2]}_drawFlashes(s){for(let n=0;n<this._flashes.length;n++){const i=this._flashes[n],l=s-i.frame,r=i.look!==null&&l>=0&&l<i.look.flashFrames;if(i.mesh.visible=r,!r)continue;const c=l/i.look.flashFrames;i.mesh.position.set(i.x,i.y,i.z),i.mesh.scale.setScalar(i.look.flashRadiusM*(.4+.6*Math.sqrt(c))),i.mat.color.copy(i.look.flashObj),i.mat.opacity=i.look.flashOpacity*(1-c)}}draw(s,n,i,l){if(!this.root)return;const r=l.data.weapons.view,c=Math.min(s.length,this._bullets.length);for(let t=0;t<c;t++){const e=s[t],o=this._bullets[t],u=Me(e,r);o.group.visible=!0,o.group.position.set(e.pos[0],e.pos[1],e.pos[2]),this._aim.set(e.pos[0]+e.dir[0],e.pos[1]+e.dir[1],e.pos[2]+e.dir[2]),o.group.lookAt(this._aim);const p=!!e.homing,g=p?null:Re(e,r,this._laserInfo),v=!!g,w=p||v?null:this._bulletLooks[e.weaponId]||null,f=p&&e.defKey&&this._orbLooks[e.defKey]||null;o.core.visible=!p&&!v||f!==null,o.trail.visible=!p&&!v||f!==null&&f.glowRadiusM>0,o.missile.visible=p&&f===null,o.laser.visible=v;const O=p&&e.defKey&&this._splitLooks[e.weaponId]||null,y=O&&e.defKey===O.childKey?O:null,j=y?l.time.frame-e.spawnFrame-y.igniteFrames:0,S=j<0;if(o.flame.visible=!S,f){o.core.scale.setScalar(f.coreRadiusM),o.trail.scale.set(f.glowRadiusM,f.glowLengthM,f.glowRadiusM),o.trail.position.set(0,0,-f.glowLengthM*.5);const k=f.first?Math.min(f.tailLengthM,e.traveled):f.tailLengthM;o.laser.visible=k>0,o.laser.scale.set(f.tailRadiusM,Math.max(k,.001),f.tailRadiusM),o.laser.position.set(0,0,-k*.5),o.laserMat.color.copy(f.colorObj),o.laserMat.opacity=e.homingState==="lost"?r.missileLostOpacity:f.tailOpacity}else if(p){if(o.missile.scale.setScalar(u),y&&!S&&e.homingState!=="lost"){const k=Math.min(y.wakeLengthM,(j+1)*e.speed/60);o.laser.visible=!0,o.laser.scale.set(y.wakeRadiusM,k,y.wakeRadiusM),o.laser.position.set(0,0,-k*.5),o.laserMat.color.copy(y.wakeObj),o.laserMat.opacity=y.wakeOpacity}}else if(v){const k=typeof e.traveled=="number"&&e.traveled>0?e.traveled:0,T=Math.min(k,g.length);o.laser.scale.set(g.radius,T,g.radius),o.laser.position.set(0,0,-T*.5),o.laserMat.color.set(g.color),o.laserMat.opacity=e.ricochet?.2:1}else{o.core.scale.setScalar(u);const k=w?w.trailLengthM:u*r.trailRatio;o.trail.scale.set(u*.9,k,u*.9),o.trail.position.set(0,0,-k*.5)}let M;p&&e.homingState==="lost"?M=r.missileLostOpacity:e.ricochet?M=.2:w?M=w.trailOpacity:f?M=f.glowOpacity:M=.55,o.trailMat.opacity=M;const P=p?this._missileColors[e.weaponId]:null,q=f?f.coreObj:w?w.coreObj:S?y.darkObj:P||this._colorCore,H=f?f.colorObj:w?w.trailObj:y?y.flameObj:P||this._colorTrail;o.coreMat.color.copy(e.ricochet?this._colorTrail:q),o.trailMat.color.copy(e.ricochet?this._colorTrail:H)}for(let t=c;t<this._bullets.length;t++)this._bullets[t].group.visible&&(this._bullets[t].group.visible=!1);const h=Math.min(n.length,this._blasts.length);for(let t=0;t<h;t++){const e=n[t],o=this._blasts[t];if(!e.alive){o.mesh.visible&&(o.mesh.visible=!1);continue}o.mesh.visible=!0,o.mesh.position.set(e.pos[0],e.pos[1],e.pos[2]);const u=1-e.left/Math.max(1,e.maxLeft||e.left||1),p=.35+.65*V(u,0,1);o.mesh.scale.setScalar(e.radius*p),o.mat.opacity=.55*(e.left/Math.max(1,e.maxLeft||e.left||1))}const d=Math.min(i.length,this._spheres.length),m=l.time.frame;for(let t=0;t<d;t++){const e=i[t],o=this._spheres[t];if(!e.alive||!e.sphere||this._residual.owns(e.weaponId)){o.mesh.visible&&(o.mesh.visible=!1);continue}o.mesh.visible=!0,o.mesh.position.set(e.pos[0],e.pos[1],e.pos[2]);const u=m-e.spawnFrame;o.mesh.scale.setScalar(G(e.sphere,u));const p=e.sphere.lifeFrames,g=p>0?V(1-u/p,0,1):1;o.mat.opacity=.5*g;const v=this._sphereColors[e.weaponId]||this._colorSphere;o.mat.color.copy(v)}this._drawFlashes(m),this._residual.draw(i,m),this._impactView.draw(this.impacts,m,l.data),this._muzzleView.draw(this.muzzles,m,l.data)}clearEffects(){this.impacts.clear(),this.muzzles.clear();for(let s=0;s<this._flashes.length;s++)this._flashes[s].look=null}resize(){}dispose(){if(this.root){this._events&&(this._events.off("projectile:hit",this._onHit),this._events.off("projectile:spawn",this._onSpawn),this._events.off("weapon:fire",this._onFire)),this._events=null,this._impactView.dispose(),this._impactView=null,this._muzzleView.dispose(),this._muzzleView=null,this._residual.dispose(),this._residual=null,this._scene&&this._scene.remove(this.root);for(const s of this._geoms)s.dispose();for(const s of this._mats)s.dispose();this.root=null,this._bullets.length=0,this._blasts.length=0,this._spheres.length=0,this._flashes.length=0}}}function Me(a,s){if(a.homing)return s.missileRadiusM;const n=s.bulletLook&&s.bulletLook[a.weaponId];return n?n.radiusM:a.weaponId==="bazooka"?s.bazookaRadiusM:a.weaponId==="rifle"||a.weaponId==="ransetsuRf"||a.weaponId==="coquillett"||a.weaponId==="duckett"?a.charged?s.rifleChargeRadiusM:s.rifleRadiusM:s.pelletRadiusM}const Le=new Set(["laserRifle","wlt","orbt"]);function Re(a,s,n){if(!Le.has(a.weaponId))return null;const i=a.charged?s.laserChargeMul:1;return n.length=s.laserLengthM*i,n.radius=s.laserRadiusM*i,n.color=s.laserColors&&s.laserColors[a.weaponId]||s.laserColors.default,n}function E(a){const s={};if(!a)return s;for(const n in a)s[n]=new _(a[n]);return s}function V(a,s,n){return a<s?s:a>n?n:a}export{Te as WeaponsView};
