import{t as e,m as p,l as u,r as y,n as b}from"./index-CWN6B5fy.js";import"./three-loaders-DbMtEjj4.js";const m="drawing-layer-window",f=60;class ${constructor(t){this.visible=!1,this.message=null,this.pending=null,this.unsubscribe=[],this.deps=t;const i=t.container??document.body,l=i.ownerDocument;this.el=l.createElement("div"),this.el.id=m,this.el.className="drawing-layer-window",this.el.style.display="none",this.el.innerHTML=`
      <div class="dlw-header" data-role="header">
        <span class="dlw-title">${s(e("도면층"))}</span>
        <button class="dlw-close" data-role="close" title="${s(e("닫기"))}">✕</button>
      </div>
      <div class="dlw-add">
        <input data-role="name" type="text" placeholder="${s(e("새 도면층 이름"))}">
        <button data-role="add">+ ${s(e("추가"))}</button>
      </div>
      <label class="dlw-option" data-role="lineweight-row" title="${s(e("도면층의 선 굵기로 그립니다 — 0.25 mm 이하는 1 px, 그 위는 0.25 mm 마다 1 px"))}">
        <input data-role="lineweights" type="checkbox"> ${s(e("선 굵기 보기"))}
      </label>
      <div class="dlw-body" data-role="body"></div>
    `,i.appendChild(this.el),this.body=this.el.querySelector('[data-role="body"]'),this.nameInput=this.el.querySelector('[data-role="name"]'),this.lineweightBox=this.el.querySelector('[data-role="lineweights"]'),t.lineweights||(this.el.querySelector('[data-role="lineweight-row"]').style.display="none"),this.lineweightBox.addEventListener("change",()=>this.onLineweights()),this.el.querySelector('[data-role="close"]').addEventListener("click",()=>this.hide()),this.el.querySelector('[data-role="add"]').addEventListener("click",()=>this.add()),this.nameInput.addEventListener("keydown",a=>{a.key==="Enter"&&this.add(),a.stopPropagation()}),this.body.addEventListener("click",a=>this.onClick(a)),this.body.addEventListener("change",a=>this.onColour(a)),this.unsubscribe.push(t.bridge.onHistoryChanged(()=>this.refresh())),t.onModelChanged&&this.unsubscribe.push(t.onModelChanged(()=>this.refreshSoon())),t.onSelectionChange(()=>this.refresh()),p(this.el,{storageKey:"axia:drawing-layer-window-pos",handle:this.el.querySelector('[data-role="header"]')}),x(l)}show(){this.visible=!0,this.el.style.display="flex",this.refresh()}hide(){this.visible=!1,this.el.style.display="none"}toggle(){this.visible?this.hide():this.show()}isVisible(){return this.visible}dispose(){for(const t of this.unsubscribe)t();this.pending!==null&&clearTimeout(this.pending),this.el.remove()}refresh(){this.pending!==null&&(clearTimeout(this.pending),this.pending=null),this.visible&&(this.lineweightBox.checked=this.deps.lineweights?.get()??!1,this.render(this.deps.bridge.getDrawingLayers()))}refreshSoon(){!this.visible||this.pending!==null||(this.pending=setTimeout(()=>{this.pending=null,this.refresh()},f))}render(t){const i=this.deps.getSelectedFaces().length,l=this.deps.getSelectedEdges().length,a=i+l>0,d=t.map(r=>{const w=r.on&&!r.frozen,c=r.frozen?e("동결됨 — 누르면 켜고 동결을 풉니다"):w?e("켜짐 — 누르면 끕니다"):e("꺼짐 — 누르면 켭니다"),h=r.locked?e("잠김 — 보이고 스냅되지만 고르거나 편집할 수 없습니다. 누르면 풉니다"):e("풀림 — 누르면 잠급니다"),g=u(r)??this.deps.inkColour?.()??657940;return`<div class="dlw-layer${r.current?" dlw-current":""}${w?"":" dlw-off"}${r.locked?" dlw-locked":""}" data-layer-id="${r.id}">
          <button class="dlw-cur" data-role="current" title="${s(r.current?e("현재 도면층"):e("현재 도면층으로"))}">${r.current?"◉":"○"}</button>
          <button class="dlw-eye" data-role="eye" data-on="${w}" title="${s(c)}">${w?"●":"○"}</button>
          <button class="dlw-lock" data-role="lock" data-locked="${r.locked}" title="${s(h)}">${r.locked?"🔒":"🔓"}</button>
          <input class="dlw-color" data-role="color" type="color" value="${y(g)}" title="${s(e("선 색 (색 번호 {n})",{n:r.color}))}">
          <span class="dlw-name" title="${s(r.name)}">${s(r.name)}</span>
          <span class="dlw-count">${s(e("입체 {n} · 선 {m}",{n:r.objects,m:r.lines}))}</span>
          <button class="dlw-move" data-role="move"${a?"":" disabled"} title="${s(e("선택한 것을 이 도면층으로 옮깁니다"))}">${s(e("옮기기"))}</button>
        </div>`}).join(""),n=a?e("선택: 면 {f} · 선 {e} — 옮길 도면층의 [옮기기] 를 누르세요",{f:i,e:l}):e("면이나 선을 고르면 도면층을 옮길 수 있습니다.");this.body.innerHTML=`
      <div class="dlw-list">${d||`<div class="dlw-hint">${s(e("엔진이 도면층을 지원하지 않습니다."))}</div>`}</div>
      <div class="dlw-hint" data-role="selection">${s(n)}</div>
      ${this.message?`<div class="dlw-msg${this.message.error?" dlw-error":""}" data-role="message">${s(this.message.text)}</div>`:""}
    `}onClick(t){const i=t.target.closest("button"),l=i?.closest("[data-layer-id]");if(!i||!l)return;const a=Number(l.dataset.layerId),d=this.deps.bridge.getDrawingLayers().find(n=>n.id===a);if(d){switch(i.dataset.role){case"eye":{const n=i.dataset.on!=="true";this.answer(this.deps.bridge.setDrawingLayerOn(a,n),n?e("'{name}' 도면층을 켰습니다",{name:d.name}):e("'{name}' 도면층을 껐습니다",{name:d.name}))&&this.deps.redraw();break}case"lock":{const n=i.dataset.locked!=="true";this.answer(this.deps.bridge.setDrawingLayerLocked(a,n),n?e("'{name}' 도면층을 잠갔습니다 — 보이고 스냅되지만 고르거나 편집할 수 없습니다",{name:d.name}):e("'{name}' 도면층의 잠금을 풀었습니다",{name:d.name}))&&n&&this.deps.dropLocked?.();break}case"current":d.current||this.answer(this.deps.bridge.setCurrentDrawingLayer(a),e("이제 그리는 것은 '{name}' 도면층에 놓입니다",{name:d.name}));break;case"move":{const n=this.deps.bridge.moveToDrawingLayer(this.deps.getSelectedFaces(),this.deps.getSelectedEdges(),a);this.answer(n,e("{n} 개를 '{name}' 도면층으로 옮겼습니다",{n:n&&n.ok?n.value:0,name:d.name}))&&this.deps.redraw();break}default:return}this.refresh()}}onColour(t){const i=t.target;if(i.dataset.role!=="color")return;const l=i.closest("[data-layer-id]");if(!l)return;const a=Number(l.dataset.layerId),d=this.deps.bridge.getDrawingLayers().find(r=>r.id===a),n=Number.parseInt(i.value.replace("#",""),16);!d||!Number.isFinite(n)||(this.answer(this.deps.bridge.setDrawingLayerColor(a,b(n),n),e("'{name}' 도면층의 선 색을 바꿨습니다",{name:d.name}))&&this.deps.redraw(),this.refresh())}onLineweights(){const t=this.lineweightBox.checked;this.deps.lineweights?.set(t),this.message={text:t?e("선을 도면층의 선 굵기로 그립니다"):e("모든 선을 같은 굵기로 그립니다"),error:!1},this.refresh()}add(){const t=this.nameInput.value,i=this.deps.bridge.addDrawingLayer(t);this.answer(i,e("'{name}' 도면층을 만들었습니다",{name:t.trim()}))&&(this.nameInput.value=""),this.refresh()}answer(t,i){return t===null?(this.message={text:e("엔진이 도면층을 지원하지 않습니다."),error:!0},!1):(this.message=t.ok?{text:i,error:!1}:{text:t.error,error:!0},t.ok)}}function s(o){return o.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;")}function x(o){const t="drawing-layer-window-styles";if(o.getElementById(t))return;const i=o.createElement("style");i.id=t,i.textContent=`
    .drawing-layer-window {
      position: fixed; top: 80px; right: 460px; width: 430px; max-height: 80vh;
      /* The floating-panel layer (index.html, 6000), as the build-up window. */
      flex-direction: column; z-index: 6000;
      background: #1c1c20; color: #e8e8e8;
      border: 1px solid #444; border-radius: 6px; box-shadow: 0 4px 24px rgba(0,0,0,.45);
      font: 12px -apple-system, system-ui, sans-serif;
    }
    .drawing-layer-window .dlw-header {
      display: flex; justify-content: space-between; align-items: center;
      padding: 8px 12px; border-bottom: 1px solid #444; cursor: grab;
      background: rgba(0,0,0,.3); border-radius: 6px 6px 0 0;
    }
    .drawing-layer-window .dlw-title { font-weight: 600; font-size: 13px; }
    .drawing-layer-window .dlw-add { display: flex; gap: 6px; padding: 8px 12px 0; }
    .drawing-layer-window .dlw-add input { flex: 1; }
    .drawing-layer-window .dlw-option { display: flex; gap: 6px; align-items: center; padding: 6px 12px 0; color: #ccc; cursor: pointer; }
    .drawing-layer-window .dlw-option input { margin: 0; }
    .drawing-layer-window .dlw-body { overflow-y: auto; padding: 8px 12px; display: flex; flex-direction: column; gap: 8px; }
    .drawing-layer-window button, .drawing-layer-window input {
      background: rgba(255,255,255,.08); color: #ddd; border: 1px solid #555;
      border-radius: 3px; padding: 3px 8px; font-size: 12px;
    }
    .drawing-layer-window button { cursor: pointer; }
    .drawing-layer-window button:disabled { opacity: .4; cursor: default; }
    .drawing-layer-window .dlw-list { display: flex; flex-direction: column; gap: 2px; }
    .drawing-layer-window .dlw-layer {
      display: grid; grid-template-columns: 24px 24px 26px 24px 1fr auto auto; gap: 4px; align-items: center;
      padding: 1px 2px; border-radius: 3px;
    }
    .drawing-layer-window .dlw-layer button.dlw-cur, .drawing-layer-window .dlw-layer button.dlw-eye,
    .drawing-layer-window .dlw-layer button.dlw-lock { padding: 1px 0; }
    .drawing-layer-window .dlw-layer input.dlw-color { width: 22px; height: 18px; padding: 0; border: 1px solid #555; cursor: pointer; }
    .drawing-layer-window .dlw-locked .dlw-name { font-style: italic; }
    .drawing-layer-window .dlw-current { background: rgba(106,168,224,.18); }
    .drawing-layer-window .dlw-off .dlw-name, .drawing-layer-window .dlw-off .dlw-count { color: #777; }
    .drawing-layer-window .dlw-name { overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
    .drawing-layer-window .dlw-count { color: #aaa; font-variant-numeric: tabular-nums; font-size: 11px; }
    .drawing-layer-window .dlw-hint { color: #999; font-size: 11px; }
    .drawing-layer-window .dlw-msg { color: #9c9; }
    .drawing-layer-window .dlw-error { color: #e08080; }
  `,o.head.appendChild(i)}export{$ as DrawingLayerWindow};
