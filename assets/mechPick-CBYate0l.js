import{e as p,m as u,r as y}from"./screenStyle-BW-ToEJV.js";import{e as r}from"./format-BWY5FoTD.js";import{z as d,E as m}from"./index-CFzbWRTv.js";import{rememberPlayerBuild as _}from"./garageDraft-CD0W_NcA.js";import"./partpick-oAHWq6zq.js";const f=60,k=["訓練で使う機体を選んでください。あとからガレージで変更できます。","回避の種目では、射撃・盾・パルスアーマーは使えません。違いが出るのは機体の動きと AP・防御です。","「イニシャルガードを合わせる」は基準機で行います。機体を変えると、記録は機体ごとに分かれます。"],v=[["rightArm","右腕"],["leftArm","左腕"],["rightBack","右肩"],["leftBack","左肩"]],a=i=>typeof i=="number"&&Number.isFinite(i)?Math.round(i).toLocaleString("en-US"):"—",b=i=>i&&[i.kinetic,i.energy,i.explosive].every(t=>typeof t=="number")?(i.kinetic+i.energy+i.explosive)/3:null;class E{constructor(){this.open=!1,this._ctx=null,this._layer=null,this._root=null,this._body=null,this._onClick=null}build(t){if(typeof document>"u")return;this._ctx=t,p(t.data.ui.screen);const e=u({id:"mechpick-layer",zIndex:f});this._layer=e,this._root=e.el,this._body=e.body,this._onClick=s=>this._onMouse(s),this._root.addEventListener("click",this._onClick),e.resize(window.innerWidth,window.innerHeight)}resize(t,e){this._layer&&this._layer.resize(t,e)}dispose(){this.close(),this._root&&this._onClick&&this._root.removeEventListener("click",this._onClick),this._layer&&this._layer.dispose(),y(),this._layer=null,this._root=null,this._body=null,this._onClick=null}get _layers(){const t=this._ctx?this._ctx.peek("ui"):null;return t&&t.layers||null}show(){if(!this._root||this.open)return;this.open=!0,this._root.style.display="block",this._render();const t=this._layers;t&&t.push({name:"mechpick",layer:2,root:this._root,pauses:!0,suspends:!0,onKey:e=>this._handleKey(e),onClose:()=>this._hide(),focus:()=>this._root.querySelector("[data-test-mechpick-pick]")})}close(){if(!this._root||!this.open)return;const t=this._layers;t&&t.has("mechpick")?t.pop("mechpick"):this._hide()}_hide(){this._root&&(this.open=!1,this._root.style.display="none")}pick(t){const e=this._ctx,s=e?e.peek("training"):null,o=e?e.peek("ui"):null;if(!s||typeof s.setPlayerBuild!="function")return this._say("今は機体を替えられません（訓練が動いていません）。"),!1;try{_(s,o,t)}catch(n){return this._say(String(n&&n.message?n.message:n)),!1}return this.close(),!0}_say(t){const e=this._root?this._root.querySelector("[data-test-mechpick-say]"):null;e&&(e.textContent=t)}_handleKey(t){return t.code==="Escape"&&this.pick(null),!0}_onMouse(t){const e=t.target;if(!e||typeof e.closest!="function")return;const s=e.closest("[data-test-mechpick-pick]");if(s){t.preventDefault();const o=s.dataset.testMechpickPick,n=d().find(l=>l.id===o);this.pick(!n||n.id==="stock"?null:n.build);return}e.closest('[data-test-mechpick="later"]')&&(t.preventDefault(),this.pick(null))}_render(){this._body&&(this._body.innerHTML=this._html())}_html(){const t=d().map(e=>this._cardHtml(e)).join("");return`
      <div class="sc-page sc-page--dense" data-test-mechpick-root>
        <div class="sc-head">
          <div class="sc-title">機体を選ぶ</div>
        </div>
        <div class="sc-cols" style="flex-direction:column;gap:12px">
          <div>${k.map(e=>`<div class="sc-sub" data-test-mechpick-line>${r(e)}</div>`).join("")}</div>
          <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:12px">${t}</div>
          <div class="sc-sub sc-over" data-test-mechpick-say></div>
        </div>
        <div class="sc-foot">
          <button type="button" class="sc-footkey" data-test-mechpick="later"><b>Esc</b>あとで選ぶ</button>
        </div>
      </div>`}_cardHtml(t){const e=m(t.build),s=e.assembly||{},o=e.stats||{},n=c=>s[c]&&s[c].Name&&s[c].Name!=="(NOTHING)"?s[c].Name:"—",l=v.map(([c,h])=>`<div><span class="sc-dim">${h}</span>　${r(n(c))}</div>`).join("");return`
      <button type="button" class="sc-btn" data-test-mechpick-pick="${r(t.id)}"
        style="display:block;text-align:left;padding:12px 16px;height:auto;white-space:normal;line-height:1.5">
        <div style="font-size:24px;font-weight:bold">${r(t.name)}</div>
        <div class="sc-sub" style="min-height:3em">${r(t.desc||"")}</div>
        <div><span class="sc-dim">脚</span>　${r(n("legs"))}</div>
        ${l}
        <div><span class="sc-dim">AP</span>　${a(o.ap)}　<span class="sc-dim">防御（平均）</span>　${a(b(o.defense))}</div>
        <div><span class="sc-dim">ブースト速度</span>　${a(o.boostSpeed)} km/h</div>
      </button>`}}export{k as MECH_PICK_LINES,E as MechPick};
