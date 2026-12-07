import{e as us,m as $s,r as fs}from"./screenStyle-bh3r0Bty.js";import{an as vs,O as bs,Q as xs,N as ms,a3 as gs,K as B,Z as ys,as as _s,at as K,au as ws,a8 as E,av as ks,ab as Os,aw as Fs,ax as z,af as W,ay as X,az as G,J as M,ak as U,ac as Y,aA as L,aj as Ss,ad as As,al as V,ah as Cs,aB as Ms,aC as Ts,aD as T,aE as Z,aF as J,ag as Ds,ap as Rs}from"./index-W7YugTFv.js";import{n as v,i as Q,e as o,h as N,t as q,f as S,w as P,b as Hs,a as Es}from"./format-DgJpjZZz.js";const Ls=50,ss=820,Ns=260,Ps=180,ts=54,as=14,es=12,cs=26,w=5,ns=24,A=150,k=34,js=14,is=28,Is=6,ls=8;function Bs(_,s){return typeof _!="number"||!Number.isFinite(_)?null:_/s}const ds={holdRuns:"30 秒耐えた割合",outside:"跳弾距離の外に居た割合",pellet:"粒の回避率",shieldIg:"1 発ごとの成功率",feint:"成功率（本物の弾だけ）",round:"成功率（大成功・成功）"};function j(_,s){const t=Ds(_);return t&&ds[t]?ds[t]:s==="hold"?"保てた割合（最長 ÷ 1 本の長さ）":"成功率"}class Xs{constructor(){this.open=!1,this.drill=null,this.axis="n",this.benchOnly=!0,this._ctx=null,this._layer=null,this._root=null,this._body=null,this._onClick=null}build(s){if(typeof document>"u")return;this._ctx=s,us(s.data.ui.screen);const t=$s({id:"progress-layer",zIndex:Ls});this._layer=t,this._root=t.el,this._body=t.body,this._onClick=e=>this._onMouse(e),this._root.addEventListener("click",this._onClick),t.resize(window.innerWidth,window.innerHeight)}resize(s,t){this._layer&&this._layer.resize(s,t)}dispose(){this.close(),this._root&&this._onClick&&this._root.removeEventListener("click",this._onClick),this._layer&&this._layer.dispose(),fs(),this._layer=null,this._root=null,this._body=null,this._onClick=null}show(s,t,e){if(!this._root)return;(t==="n"||t==="day")&&(this.axis=t),(e==="bench"||e==="all")&&(this.benchOnly=e==="bench"),this.drill=s||null,this.open=!0,this._root.style.display="block";const a=this._layers;a&&a.push({name:"progress",layer:1,root:this._root,pauses:!0,suspends:!0,replacesLayer1:!0,reopen:()=>this.show(this.drill),onKey:c=>this._handleKey(c),onClose:()=>this._hide()}),this._render()}get _layers(){const s=this._ctx?this._ctx.peek("ui"):null;return s&&s.layers||null}close(){if(!this._root||!this.open)return;const s=this._layers;s&&s.has("progress")?s.pop("progress"):this._hide()}_hide(){this._root&&(this.open=!1,this._root.style.display="none")}toggle(s){this.open?this.close():this.show(s)}_handleKey(s){return s.code==="Escape"?this.drill?(this.drill=null,this._render(),!0):(this.close(),!0):s.code==="KeyH"?(this.close(),!0):!1}_onMouse(s){const t=s.target;if(!t||typeof t.closest!="function")return;const e=t.closest("[data-test-progress-details-toggle]");if(e){s.preventDefault();const r=e.closest("[data-test-progress-details]"),i=r?r.querySelector(".sc-details-body"):null,p=e.getAttribute("aria-expanded")==="true";e.setAttribute("aria-expanded",p?"false":"true"),i&&(i.hidden=p),!p&&i&&i.scrollIntoView({block:"nearest"});return}const a=t.closest("[data-open-drill]");if(a){this.drill=a.dataset.openDrill,this._render();return}const c=t.closest("[data-act]");if(c)switch(s.preventDefault(),c.dataset.act){case"close":this.close();return;case"all":this.drill=null,this._render();return;case"axis":this.axis=this.axis==="n"?"day":"n",this._render();return;case"bench":this.benchOnly=!this.benchOnly,this._render();return}}_opt(){const s=this._ctx.data,t=s.ui&&s.ui.progress||{};return{hz:s.time.hz,sessionFramesOf:e=>ms(s,e),dayStartHour:t.dayStartHour||0,band:t.challengeBand||{low:0,high:1},recentSessions:t.recentSessions||1,steps:xs(s),now:Date.now(),sameCondition:vs,transferBands:bs(s.training?s.training.transferBandOrder:[]),transferRecent:t.transferRecent||1,mixPairMaxGapDays:t.mixPairMaxGapDays,mixMinPairs:t.mixMinPairs||1}}_tierOf(s){const t=this._ctx.data.training&&this._ctx.data.training.drillCells||[];return gs(t,s)}_render(){if(!this._body)return;const s=this._focusMark();this._body.innerHTML=this.drill?this._detailHtml():this._overviewHtml(),s&&this._restoreFocus(s)}_focusMark(){if(typeof document>"u")return null;const s=document.activeElement;if(!s||!this._body||!this._body.contains(s))return null;const t=s.closest?s.closest("[data-act], [data-open-drill]"):null;if(!t||!this._body.contains(t))return{sel:null,idx:0};const e=t.hasAttribute("data-act")?`[data-act="${t.getAttribute("data-act")}"]`:`[data-open-drill="${t.getAttribute("data-open-drill")}"]`,a=t.tagName.toLowerCase()+e,c=Array.from(this._body.querySelectorAll(a)).indexOf(t);return{sel:a,idx:Math.max(0,c)}}_restoreFocus(s){let t=null;s.sel&&(t=this._body.querySelectorAll(s.sel)[s.idx]||null),t||(t=this._root,t&&!t.hasAttribute("tabindex")&&t.setAttribute("tabindex","-1")),t&&(this._layers&&typeof this._layers.focusByKey=="function"?this._layers.focusByKey(t):t.focus())}_overviewHtml(){const s=this._ctx,t=this._opt(),e=B(),a=s.data.training&&s.data.training.drills||[],c=ys(e,a,{...t,sparkPoints:js}),r=s.data.training&&s.data.training.drillCells||[],{current:i,retired:p}=_s(c,r),n=K(e,null,{...t,span:is}),l=ws(e,(this._ctx.data.ui.progress||{}).warnRemaining);return`
      <div class="sc-page sc-page--dense">
        <div class="sc-head">
          <div class="sc-title">戦績</div>
          <div class="sc-drill">全種目</div>
          <div class="sc-when">記録 ${v(l.count)} 本　／　残り ${v(l.remaining)} 本</div>
        </div>
        <div class="sc-cols">
          <div class="sc-col">
            ${this._calendarCard(n,"練習した日（全種目）")}
          </div>
          <div class="sc-col">
            <div class="sc-cap sc-cap--bar">種目ごとの戦績<span class="sc-dim">　押すと 1 種目の詳しい線が出ます</span></div>
            <div class="sc-scroll">
              <table class="sc-mlist">${i.map(d=>this._overviewRow(d)).join("")}</table>
            </div>
            ${p.length>0?`
            <div class="sc-cap sc-cap--bar">終わった種目<span class="sc-dim">　記録が残っている、終わった種目です</span></div>
            <div class="sc-scroll sc-scroll--fit">
              <table class="sc-mlist">${p.map(d=>this._overviewRow(d)).join("")}</table>
            </div>`:""}
          </div>
        </div>
        <div class="sc-foot">
          <button class="sc-footkey" data-act="close"><b>Esc</b>閉じる</button>
          <button class="sc-footkey" data-act="close"><b>H</b>同じ</button>
          <span class="sc-dim">数はどれも記録から数えたものです。推測は 1 つも入っていません</span>
        </div>
      </div>`}_overviewRow(s){const t=this._ctx,e=Q(t.data,s.drill),a=i=>`<button type="button" class="sc-mrowbtn" data-open-drill="${o(s.drill)}">${o(e)}${i||""}</button>`;if(s.count===0)return`
        <tr class="sc-mrow" data-open-drill="${o(s.drill)}">
          <td class="sc-mkey">${N(s.index)}</td>
          <td class="sc-mname" title="${o(e)}">${a()}</td>
          <td class="pg-sparkcell"></td>
          <td class="sc-mcount">—</td>
          <td class="sc-mwhen sc-dim">まだ 1 本も</td>
        </tr>`;const c=s.latest?s.latest.text:"—",r=s.ready?' <span class="sc-live">■</span>':"";return`
      <tr class="sc-mrow" data-open-drill="${o(s.drill)}">
        <td class="sc-mkey">${N(s.index)}</td>
        <td class="sc-mname" title="${o(e)}">${a(r)}</td>
        <td class="pg-sparkcell">${this._sparkSvg(s.spark)}</td>
        <td class="sc-mcount"><span class="sc-arrow">»</span>${o(c)}</td>
        <td class="sc-mwhen">${v(s.count)} 本　${o(E(s.daysSince))}</td>
      </tr>`}_sparkSvg(s){const t=Array.isArray(s)?s:[];if(t.filter(n=>typeof n=="number").length<2)return"";const e=t.length,a=n=>e<=1?A/2:n/(e-1)*(A-2)+1,c=n=>k-3-n*(k-6),r=[];let i=[];for(let n=0;n<e;n++){const l=t[n];if(typeof l!="number"){i.length>1&&r.push(i),i=[];continue}i.push(`${a(n).toFixed(1)},${c(l).toFixed(1)}`)}i.length>1&&r.push(i);const p=r.map(n=>`<polyline class="pg-spark" points="${n.join(" ")}"/>`).join("");return`<svg viewBox="0 0 ${A} ${k}" width="${A}" height="${k}">
      <line class="pg-sparkbase" x1="0" y1="${k-3}" x2="${A}" y2="${k-3}"/>
      ${p}
    </svg>`}_calendarCard(s,t){const e=s.cells.map(c=>`<i class="pg-cell${c.count>0?" pg-cell--on":""}" title="${o(c.label)}　${c.count>0?`${c.count} 本`:"練習なし"}"></i>`).join(""),a=s.longestGap===null?"—":`${v(s.longestGap)} 日`;return`
      <div class="sc-cap sc-cap--bar">${o(t)}</div>
      <div class="pg-cal">${e}</div>
      <div class="sc-sub">${v(s.span)} 日のうち <b>${v(s.practiced)}</b> 日　／　一番長く空いたのは ${a}</div>
      <div class="sc-sub sc-dim">左が ${o(s.cells.length?s.cells[0].label:"—")}、右が今日。空いている日は練習していません</div>`}_detailHtml(){const s=this._ctx,t=this._opt(),e=B(),a=this.drill,c=Q(s.data,a),i=(s.data.training&&s.data.training.drills||[]).indexOf(a),p=this._tierOf(a),n=ks(e,a,t),l=K(e,a,{...t,span:is}),d=Os(e,a,t),h=n.last?n.last.rec:null,$=Fs(e,a,{...t,timeScale:h&&h.cond?h.cond.timeScale:1});return`
      <div class="sc-page sc-page--dense">
        <div class="sc-head">
          <div class="sc-title">戦績</div>
          ${q(p)?`<div class="sc-tag">${q(p)}</div>`:""}
          <div class="sc-drill">${o(N(i))} ${o(c)}</div>
          <div class="sc-when">${v(n.points.length)} 本　／　${v(n.days.length)} 日</div>
        </div>
        <div class="sc-cols sc-cols--progress-detail">
          <div class="sc-col sc-col--scroll" data-scroll-stop tabindex="-1">
            ${this._curveCard(n,t,z(e,a).filter(x=>W(x)==="old").length)}
            ${this._recentCard(e,a,t,h)}
            ${this._benchCard(e,a,t)}
          </div>
          <div class="sc-col sc-col--scroll" data-scroll-stop tabindex="-1">
            ${this._stairsCard($)}
            ${this._calendarCard(l,"この種目を練習した日")}
            ${this._detailsHtml(e,a,t,n,d)}
          </div>
        </div>
        <div class="sc-foot">
          <button class="sc-footkey" data-act="all"><b>Esc</b>全種目へ戻る</button>
          <button class="sc-footkey" data-act="axis"><b>横軸</b>${this.axis==="n"?"本数 → 日付へ":"日付 → 本数へ"}</button>
          <button class="sc-footkey" data-act="bench"><b>結ぶ点</b>${this.benchOnly?"測定だけ → 全部":"全部 → 測定だけ"}</button>
          <button class="sc-footkey" data-act="close"><b>H</b>閉じる</button>
        </div>
      </div>`}_benchCard(s,t,e){const a=X(G(z(s,t)));if(a.length===0)return`
        <div class="sc-cap sc-cap--bar">測定</div>
        <div class="sc-sub sc-dim">測定はまだ 1 本もありません（その日の 1 本目を標準の条件で走らせると付きます）。</div>`;const c=e.dayStartHour,r=M(e.now,c),i=a[0],p=a[a.length-1],n=U(a),l=Y(p,e),d=n?Y(n,e):null,h=M(p.savedAt,c);return`
      <div class="sc-cap sc-cap--bar">測定</div>
      <table class="sc-table sc-table--dense">
        <tr><td class="sc-k">測定</td>
          <td>${v(a.length)} 本<span class="sc-dim">　／　最初 ${o(L(M(i.savedAt,c)))}</span></td></tr>
        <tr><td class="sc-k">前回の測定</td>
          <td>${l?o(l.text):"—"}<span class="sc-dim">（${o(E(r-h))}）</span></td></tr>
        <tr><td class="sc-k">自己ベスト</td>
          <td>${d?o(d.text):"—"}<span class="sc-dim">（${n?o(L(M(n.savedAt,c))):"—"}）</span></td></tr>
      </table>`}_recentCard(s,t,e,a){const c=a?Ss(s,t,a,e.sameCondition,Rs):[];if(c.length<=1)return`
        <div class="sc-cap sc-cap--bar">同じ条件の直近の記録</div>
        <div class="sc-sub sc-dim">まだ並べられる記録がありません（同じ条件の記録が 2 本要ります）。</div>`;const r=U(G(c)),i=e.hz,p=c.slice(-ls).reverse().map(d=>{const h=r&&d.savedAt===r.savedAt&&d.toFrame===r.toFrame;let $;As(d)?d.pa.used?d.pa.grade?d.pa.grade==="late"?$="スタッガーのあと":$=`${v(Math.round((d.pa.acsRatio||0)*100))}%`:$=d.pa.deployed?`肩代わり ${v(d.pa.blocked)}`:"張れなかった":$="未使用":V(d)?$=o(V(d)):Cs(d)?$=`AP ${Math.round(d.ap.pct*100)}%`:d.sustain?$=`${S(Bs(d.sustain.bestFrames,i))} 秒`:$=`${v(d.successes)} / ${v(d.attempts)}`,W(d)==="old"&&($+=' <span class="sc-dim" data-test-old-measure>前の物差し</span>');const x=d.sdOffsetFrames===null||d.sdOffsetFrames===void 0?"—":`${S(d.sdOffsetFrames)}F`;return`
        <tr>
          <td class="sc-k">${o(P(d.savedAt))}</td>
          <td>${$}</td>
          <td class="sc-dim">ばらつき ${x}</td>
          <td class="sc-dim" data-lag-slot></td>
          <td class="sc-dim">${h?"自己ベスト":""}</td>
        </tr>`}).join(""),n=Math.min(c.length,ls),l=n<c.length?`${v(n)} 本（全 ${v(c.length)} 本）`:`${v(n)} 本`;return`
      <div class="sc-cap sc-cap--bar" data-recent-shown="${n}" data-recent-total="${c.length}">同じ条件の直近の記録<span class="sc-dim">　${l}</span></div>
      <table class="sc-table" data-test-progress-recent>${p}</table>`}_detailsHtml(s,t,e,a,c){return`
      <div class="sc-card sc-details" data-test-progress-details>
        <button type="button" class="sc-details-toggle"
          data-test-progress-details-toggle aria-expanded="false">
          <span class="sc-cap">詳しく</span>
        </button>
        <div class="sc-details-body" hidden>${`${this._spreadCard(a)}${this._retentionCard(c)}${this._mixPairsCard(s,t,e)}${this._transferCard(s,t,e)}`}</div>
      </div>`}_transferCard(s,t,e){const c=(this._ctx.data.training&&this._ctx.data.training.drillCells||[]).find(u=>(u.types||[]).some(f=>f.drill===t));if(!c||c.benchBand===void 0)return"";const r=c.types||[],i=r.findIndex(u=>u.type===c.benchType);if((r[i>=0?i:0]||{}).drill!==t)return"";const n=this._ctx.data.training&&this._ctx.data.training.bandLabels||{},l=Ms(s,t,e);if(l.bands.reduce((u,f)=>u+f.count,0)===0)return`
        <div class="sc-cap sc-cap--bar">練習していない間合い</div>
        <div class="sc-sub sc-dim">まだ 1 本もありません（種目を選ぶ画面の「練習していない間合い」の行から、測定のあとで始められます）。</div>`;const h=l.bands.map(u=>{const f=Hs(u.band,u.distanceM,this._ctx.data)||n[u.band]||u.band,g="";if(u.count===0)return`<tr data-transfer-band="${o(u.band)}"><td class="sc-k">${o(f)}</td><td class="sc-dim">まだ 0 本</td></tr>`;const D=`${Math.round(u.first*100)}%`,R=`${Math.round(u.recent*100)}%`,O=u.daysSince===null?"":`<span class="sc-dim">（前回 ${o(E(u.daysSince))}）</span>`;return`<tr data-transfer-band="${o(u.band)}"><td class="sc-k">${o(f+g)}</td><td>${v(u.count)} 本　${o(D)} » ${o(R)}${O}</td></tr>`}).join(""),$=l.bench.count>0&&l.bench.recent!==null?`${Math.round(l.bench.recent*100)}%<span class="sc-dim">　／　${v(l.bench.count)} 本</span>`:'<span class="sc-dim">この期間に測定がありません</span>',x=l.window.fromDay===null?"—":L(l.window.fromDay);return`
      <div class="sc-cap sc-cap--bar">練習していない間合い</div>
      <table class="sc-table sc-table--dense">
        ${h}
        <tr data-transfer-row="bench"><td class="sc-k">参考：同じ期間の測定</td><td>${$}</td></tr>
      </table>
      <div class="sc-sub sc-dim">
        期間は ${o(x)} から（練習していない間合いの直近 ${v(l.window.want)} 本がまたぐ範囲）。
        測定は休止明けの 1 本目、練習していない間合いはその次の 1 本です。上下の差には構えの立て直しぶんが
        混ざるので、差そのものは読まないでください。
      </div>`}_mixPairsCard(s,t,e){const a=Ts(s,t,e);if(a.pairs+a.droppedTotal===0)return`
        <div class="sc-cap sc-cap--bar">ミックスの前後<span class="sc-dim">　測定どうしの差</span></div>
        <div class="sc-sub sc-dim">まだ組になる測定がありません（隣り合う 2 本の測定が要ります）。</div>`;const r=(p,n,l)=>{const d=`${v(p.length)} 組`;if(n===null)return`<tr><td class="sc-k">${o(l)}</td><td>${d}<span class="sc-dim">　／　平均はまだ出しません</span></td></tr>`;const h=n>0?"+":"";return`<tr><td class="sc-k">${o(l)}</td><td>${h}${S(n)}pt<span class="sc-dim">　／　${d}</span></td></tr>`},i=[["invalid","時刻が無い"],["sameDay","同じ練習日"],["gap",`間隔が ${v(e.mixPairMaxGapDays)} 日超`],["between","練習日が挟まる"],["build","条件が違う"],["value","測れない"]].filter(([p])=>a.dropped[p]>0).map(([p,n])=>`<span data-mix-reason="${p}">${o(n)} ${v(a.dropped[p])}</span>`).join(" ／ ");return`
      <div class="sc-cap sc-cap--bar">ミックスの前後<span class="sc-dim">　測定どうしの差</span></div>
      <table class="sc-table sc-table--dense">
        ${r(a.mixed,a.avg.mixed,"ミックスした翌回")}
        ${r(a.blocked,a.avg.blocked,"ブロックだけの翌回")}
        <tr><td class="sc-k">混在で数えられない</td><td>${v(a.mixedInSame)} 組</td></tr>
        <tr><td class="sc-k">あいだに練習が無い</td><td>${v(a.restOnly)} 組</td></tr>
      </table>
      <div class="sc-sub sc-dim">
        ${a.droppedTotal>0?`除外 ${v(a.droppedTotal)} 組（${i}）。`:""}
        両端に測定が要ります。${a.avg.enough?"":`両側が ${v(e.mixMinPairs)} 組そろうまで平均は出しません。`}
      </div>`}_curveCard(s,t,e){const a=s.points,c=e>0?`<div class="sc-sub sc-dim" data-test-old-measure-note="${e}">前の物差しの記録 ${v(e)} 本は線に入れていません（記録は消えていません）</div>`:"";if(a.length===0)return`
        <div class="sc-cap sc-cap--bar">成績の推移</div>
        <div class="sc-sub sc-dim">まだ 1 本もありません。1 本やると、ここに点が 1 つ出ます。</div>
        ${c}`;if(this.benchOnly&&X(a).length===0)return`
        <div class="sc-cap sc-cap--bar">成績の推移</div>
        <div class="sc-sub sc-dim">測定はまだ 1 本もありません（その日の 1 本目を標準の条件で走らせると付きます）。</div>
        ${c}`;const r=a[a.length-1],i=r.kind,p=a.filter(h=>h.value!==null),n=p.length>0&&p.every(h=>T(h.rec)!==null),l=n?`直近 ${w} 本の${/^[0-9]/.test(j(r.rec,i))?" ":""}${j(r.rec,i)}`:j(r.rec,i),d=this.axis==="n"?"累積の本数":"日付";if(n){const h=T(r.rec),$=h==="held"||h==="broke"?"○ 耐えた／× 崩れた":"● 大成功／○ 成功／× 失敗";return`
      <div class="sc-cap sc-cap--bar">成績の推移<span class="sc-dim">　縦 ${o(l)}　／　横 ${o(d)}</span></div>
      ${this._curveSvg(a,t,this.benchOnly,!0)}
      <div class="sc-sub sc-dim" data-test-outcome-legend>
        線＝直近 ${w} 本の割合（${w} 本目から）・線の形＝速さ（実線 等速／破線 1/2／点線 1/4）
        下の列＝1 本ごとの結果（${$}）　□ の枠＝その練習日の 1 本目${this.benchOnly?"　薄い印＝練習（線に入れない）":""}
        うすい範囲＝目安（${Math.round(t.band.low*100)}〜${Math.round(t.band.high*100)}%）
      </div>
      ${c}`}return`
      <div class="sc-cap sc-cap--bar">成績の推移<span class="sc-dim">　縦 ${o(l)}　／　横 ${o(d)}</span></div>
      ${this._curveSvg(a,t,this.benchOnly)}
      <div class="sc-sub sc-dim">
        線の形＝速さ（実線 等速／破線 1/2／点線 1/4）　■ 中空の四角＝その練習日の 1 本目
        結んである点＝測定／薄い点＝練習　うすい範囲＝目安（${Math.round(t.band.low*100)}〜${Math.round(t.band.high*100)}%）
      </div>
      ${c}`}_positions(s){const t=s.length;if(this.axis!=="day")return s.map((l,d)=>({p:l,x:t<=1?.5:d/(t-1)}));const e=new Map;for(const l of s)l.day!==null&&e.set(l.day,(e.get(l.day)||0)+1);const a=new Map,c=s.map(l=>{if(l.day===null)return null;const d=e.get(l.day),h=a.get(l.day)||0;a.set(l.day,h+1);const $=d<=1?0:(h/(d-1)-.5)*.6;return l.day+$}),r=c.filter(l=>l!==null);if(r.length===0)return s.map(l=>({p:l,x:null}));const i=Math.min(...r),n=Math.max(...r)-i;return s.map((l,d)=>({p:l,x:c[d]===null?null:n>0?(c[d]-i)/n:.5}))}_curveSvg(s,t,e,a){const c=ss,r=Ns,i=ts,p=c-as,n=es,l=r-cs-(a?ns:0),d=b=>i+b*(p-i),h=b=>l-b*(l-n),$=this._positions(s),x=t.steps,u=x.length-1;let f="";for(const b of[0,.25,.5,.75,1]){const y=h(b);f+=`<line class="pg-grid" x1="${i}" y1="${y.toFixed(1)}" x2="${p}" y2="${y.toFixed(1)}"/>`,(b===0||b===.5||b===1)&&(f+=`<text class="pg-tick" x="${i-8}" y="${(y+5).toFixed(1)}" text-anchor="end">${Math.round(b*100)}%</text>`)}const g=h(t.band.high),D=h(t.band.low)-g,R=`<rect class="pg-band" x="${i}" y="${g.toFixed(1)}" width="${(p-i).toFixed(1)}" height="${D.toFixed(1)}"/>`;let O="",H="";if(a){const b=this._outcomeSvg($,x,e,{px:d,py:h,y1:l});O=b.lines,H=b.marks}for(let b=0;b<x.length&&!a;b++){const y=$.filter(m=>m.p.step===b&&m.x!==null&&m.p.value!==null),F=e?y.filter(m=>m.p.bench):y;if(F.length<2)continue;const C=F.map(m=>`${d(m.x).toFixed(1)},${h(m.p.value).toFixed(1)}`).join(" ");O+=`<polyline class="pg-line pg-line--${u-b}" points="${C}"/>`}for(const b of $){if(a)break;if(b.x===null||b.p.value===null)continue;const y=d(b.x),F=h(b.p.value),C=this._pointTitle(b.p,x),m=!!e&&!b.p.bench,I=m?" pg-dot--practice":"";H+=b.p.firstOfDay?`<rect class="pg-dot pg-dot--first${I}" x="${(y-4.5).toFixed(1)}" y="${(F-4.5).toFixed(1)}" width="9" height="9">${C}</rect>`:`<circle class="pg-dot${I}" cx="${y.toFixed(1)}" cy="${F.toFixed(1)}" r="${m?2.5:4}">${C}</circle>`}const rs=s[0],os=s[s.length-1],ps=this.axis==="n"?"1 本目":Z(rs.day),hs=this.axis==="n"?`${s.length} 本目`:Z(os.day);return`<svg class="pg-chart" viewBox="0 0 ${c} ${r}" width="${c}" height="${r}">
      <rect class="pg-plot" x="${i}" y="${n}" width="${p-i}" height="${l-n}"/>
      ${R}
      ${f}
      ${O}
      ${H}
      <line class="pg-axis" x1="${i}" y1="${l}" x2="${p}" y2="${l}"/>
      <text class="pg-tick" x="${i}" y="${r-8}">${o(ps)}</text>
      <text class="pg-tick" x="${p}" y="${r-8}" text-anchor="end">${o(hs)}</text>
    </svg>`}_pointTitle(s,t){const e=s.rec.cond||{},a=[P(s.savedAt),s.text];t[s.step]&&a.push(t[s.step].label);const c=Es(this._ctx.data,e.weapon,e.weaponLabel);return c&&a.push(c),e.leadFrames&&a.push(`猶予 ${v(e.leadFrames)}F`),s.rec.mix&&a.push(`ミックス ${v(s.rec.mix.index)}/${v(s.rec.mix.total)}`),s.firstOfDay&&a.push("その練習日の 1 本目"),a.push(s.bench?"測定":"練習"),`<title>${o(a.join("　／　"))}</title>`}_outcomeSvg(s,t,e,a){const c=t.length-1;let r="";for(let n=0;n<t.length;n++){const l=s.filter(u=>u.p.step===n&&u.x!==null&&u.p.value!==null),d=e?l.filter(u=>u.p.bench):l,h=[];for(let u=w-1;u<d.length;u++){let f=0;for(let g=u-w+1;g<=u;g++)J(T(d[g].p.rec))&&(f+=1);h.push({x:d[u].x,v:f/w})}if(h.length===0)continue;const $=h.map(u=>Math.round(u.v*100)).join(",");if(h.length===1){r+=`<circle class="pg-dot" data-test-roll="${n}" data-test-roll-values="${$}" cx="${a.px(h[0].x).toFixed(1)}" cy="${a.py(h[0].v).toFixed(1)}" r="4"/>`;continue}const x=h.map(u=>`${a.px(u.x).toFixed(1)},${a.py(u.v).toFixed(1)}`).join(" ");r+=`<polyline class="pg-line pg-line--${c-n}" data-test-roll="${n}" data-test-roll-values="${$}" points="${x}"/>`}const i=a.y1+ns/2+2;let p="";for(const n of s){if(n.x===null||n.p.value===null)continue;const l=T(n.p.rec),d=a.px(n.x),h=this._pointTitle(n.p,t),$=e&&!n.p.bench?" pg-mark--practice":"";if(n.p.firstOfDay&&(p+=`<rect class="pg-mark-first${$}" x="${(d-7.5).toFixed(1)}" y="${(i-7.5).toFixed(1)}" width="15" height="15"/>`),J(l))p+=`<circle class="${l==="great"?"pg-mark pg-mark--great":"pg-mark pg-mark--ok"}${$}" data-test-mark="${l}" cx="${d.toFixed(1)}" cy="${i.toFixed(1)}" r="4.5">${h}</circle>`;else{const u=`M${(d-4).toFixed(1)},${(i-4).toFixed(1)}L${(d+4).toFixed(1)},${(i+4).toFixed(1)}M${(d+4).toFixed(1)},${(i-4).toFixed(1)}L${(d-4).toFixed(1)},${(i+4).toFixed(1)}`;p+=`<path class="pg-mark pg-mark--fail${$}" data-test-mark="${l}" d="${u}">${h}</path>`}}return{lines:r,marks:p}}_spreadCard(s){const t=s.points.filter(r=>r.spread);if(t.length<2)return`
        <div class="sc-cap sc-cap--bar">ばらつき</div>
        <div class="sc-sub sc-dim">まだ並べられる記録がありません（2 本要ります）。</div>`;const e=t[t.length-1].spread.unit.trim(),a=t[t.length-1].spread.label,c=e&&!a.includes(e)?`（${e}）`:"";return`
      <div class="sc-cap sc-cap--bar">ばらつき<span class="sc-dim">　${o(a)}${o(c)}　小さくなっていくのが上達</span></div>
      ${this._spreadSvg(s.points)}`}_spreadSvg(s){const t=ss,e=Ps,a=ts,c=t-as,r=es,i=e-cs,p=this._positions(s),n=s.filter(f=>f.spread).map(f=>f.spread.value),l=Math.max(1,...n),d=f=>a+f*(c-a),h=f=>i-f/l*(i-r),$=p.filter(f=>f.x!==null&&f.p.spread),x=$.map(f=>`${d(f.x).toFixed(1)},${h(f.p.spread.value).toFixed(1)}`).join(" "),u=$.map(f=>{const g=`${P(f.p.savedAt)}　${S(f.p.spread.value)}${f.p.spread.unit}`;return`<circle class="pg-dot" cx="${d(f.x).toFixed(1)}" cy="${h(f.p.spread.value).toFixed(1)}" r="3"><title>${o(g)}</title></circle>`}).join("");return`<svg class="pg-chart" viewBox="0 0 ${t} ${e}" width="${t}" height="${e}">
      <rect class="pg-plot" x="${a}" y="${r}" width="${c-a}" height="${i-r}"/>
      <line class="pg-grid" x1="${a}" y1="${r}" x2="${c}" y2="${r}"/>
      <text class="pg-tick" x="${a-8}" y="${r+5}" text-anchor="end">${S(l)}</text>
      <text class="pg-tick" x="${a-8}" y="${i}" text-anchor="end">0</text>
      ${$.length>1?`<polyline class="pg-line pg-line--0" points="${x}"/>`:""}
      ${u}
      <line class="pg-axis" x1="${a}" y1="${i}" x2="${c}" y2="${i}"/>
    </svg>`}_retentionCard(s){if(!s||s.length===0)return`
        <div class="sc-cap sc-cap--bar">日をまたいだ変化</div>
        <div class="sc-sub sc-dim">練習した日が 2 日ぶんそろうと、ここに出ます。
          今日の 1 本目は、昨日の練習が残っているかを見るテストです。</div>`;const t=(this._ctx.data.training||{}).warmupAttempts||0;return`
      <div class="sc-cap sc-cap--bar">日をまたいだ変化<span class="sc-dim">　前の練習日の終わり » その日の 1 本目</span></div>
      <table class="sc-table sc-table--dense">
        <tr><th>いつ</th><th>間隔</th><th>終わり » 1 本目</th><th>差</th></tr>
        ${s.slice(0,Is).map(a=>{const c=a.before?a.before.text:"—",r=a.after?a.after.text:"—",i=a.deltaPt,p=i===null?"—":`${i>0?"+":""}${i} ポイント`;return`
        <tr>
          <td class="sc-k">${o(a.dayLabel)}</td>
          <td class="sc-dim">${v(a.gapDays)} 日ぶり</td>
          <td>${o(c)} <span class="sc-arrow">»</span> ${o(r)}</td>
          <td class="sc-num">${o(p)}</td>
        </tr>`}).join("")}
      </table>
      <div class="sc-sub sc-dim">1 本目は最初の ${v(t)} 回だけで数えるので、もともと振れます。数の少なさも含めて見てください。</div>`}_stairsCard(s){const t=s.steps.map(r=>{const i=r.current?'<span class="sc-live">■</span>':'<span class="sc-dim">□</span>',p=r.recent===null?"—":`${Math.round(r.recent*100)}%`;return`
        <tr class="${r.current?"sc-now":""}">
          <td class="sc-k">${i} ${o(r.label)}</td>
          <td class="sc-num">${v(r.count)} 本</td>
          <td class="sc-num">${o(p)}</td>
        </tr>`}).join(""),e=s.advice?`<div class="sc-sub">${o(s.advice.text)}</div>`:'<div class="sc-sub sc-dim">直近の記録がそろうと、ここに「上げる／下げる」の案内が出ます。</div>',a=`目安（${Math.round(s.band.low*100)}〜${Math.round(s.band.high*100)}%）`,c=s.advice&&s.advice.text.includes("目安")?"目安は、練習にちょうどよい成績の範囲です。":`${a}は、練習にちょうどよい成績の範囲です。`;return`
      <div class="sc-cap sc-cap--bar">速さ<span class="sc-dim">　速さごとの直近の成績</span></div>
      <table class="sc-table sc-table--dense">
        <tr><th>速さ</th><th>本数</th><th>直近</th></tr>
        ${t}
      </table>
      ${e}
      <div class="sc-sub sc-dim">
        ${o(c)}
      </div>`}}export{Xs as Progress};
