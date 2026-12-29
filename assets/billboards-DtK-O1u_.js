import{P as m,au as v,av as d,a as p,C as g,aw as y,ax as b}from"./index-CFzbWRTv.js";const x=`
attribute vec3 aPos;
attribute vec4 aInfo;
attribute vec4 aColor;
uniform float uPull;
varying vec2 vUv;
varying vec3 vInfo;
varying vec4 vColor;
void main() {
  vUv = position.xy;
  vInfo = aInfo.xyz;
  vColor = aColor;
  vec4 mv = modelViewMatrix * vec4(aPos, 1.0);
  float d = length(mv.xyz);
  float k = max(0.2, (d - uPull) / d);
  mv.xyz *= k;
  mv.xy += position.xy * aInfo.w * k;
  gl_Position = projectionMatrix * mv;
}
`;class w{constructor(e,t){this._pool=e,this._frag=t,this._n=0,this.mesh=null,this._scene=null,this._geom=null,this._mat=null,this._colors=new Map}build(e){const t=new m(2,2),o=new v;o.index=t.index,o.setAttribute("position",t.getAttribute("position"));const a=n=>{const r=new y(new Float32Array(this._pool*n),n);return r.setUsage(b),r};this._aPos=a(3),this._aInfo=a(4),this._aColor=a(4),o.setAttribute("aPos",this._aPos),o.setAttribute("aInfo",this._aInfo),o.setAttribute("aColor",this._aColor),o.instanceCount=0,this._geom=o,this._mat=new d({vertexShader:x,fragmentShader:this._frag,uniforms:{uPull:{value:0}},transparent:!0,depthWrite:!1,premultipliedAlpha:!0});const i=new p(o,this._mat);i.frustumCulled=!1,i.visible=!1,this.mesh=i,this._scene=e,e.add(i)}begin(){this._n=0}put(e,t,o,a,i,n,r,c,f){const s=this._n;if(s>=this._pool)return;const u=this._aPos.array,l=this._aInfo.array,h=this._aColor.array;u[s*3]=e,u[s*3+1]=t,u[s*3+2]=o,l[s*4]=a,l[s*4+1]=i,l[s*4+2]=n,l[s*4+3]=r;const _=this._colorOf(c);h[s*4]=_.r,h[s*4+1]=_.g,h[s*4+2]=_.b,h[s*4+3]=f,this._n=s+1}end(e){const t=this._n;this._geom.instanceCount=t,this.mesh.visible=t>0,t!==0&&(this._mat.uniforms.uPull.value=e,this._aPos.needsUpdate=!0,this._aInfo.needsUpdate=!0,this._aColor.needsUpdate=!0)}_colorOf(e){let t=this._colors.get(e);return t||(t=new g(e),this._colors.set(e,t)),t}dispose(){this.mesh&&(this._scene&&this._scene.remove(this.mesh),this._geom.dispose(),this._mat.dispose(),this.mesh=null)}}export{w as B};
