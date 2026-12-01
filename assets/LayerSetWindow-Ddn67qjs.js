import{t as i,m as f,g as m}from"./index-CWN6B5fy.js";import"./three-loaders-DbMtEjj4.js";const g="layer-set-window",x=["System","Project","User"];class S{constructor(t){this.visible=!1,this.draft={id:null,name:"",layers:[]},this.message=null,this.onKey=s=>{this.visible&&s.key==="Escape"&&this.hide()},this.deps=t;const e=t.container??document.body,n=e.ownerDocument;this.el=n.createElement("div"),this.el.id=g,this.el.className="layer-set-window",this.el.style.display="none",this.el.innerHTML=`
      <div class="lsw-header" data-role="header">
        <span class="lsw-title">${a(i("복층 구성"))}</span>
        <button class="lsw-close" data-role="close" title="${a(i("닫기"))}">✕</button>
      </div>
      <div class="lsw-body" data-role="body"></div>
    `,e.appendChild(this.el),this.body=this.el.querySelector('[data-role="body"]'),this.el.querySelector('[data-role="close"]').addEventListener("click",()=>this.hide()),this.body.addEventListener("click",s=>this.onClick(s)),this.body.addEventListener("change",s=>this.onChange(s)),this.body.addEventListener("input",s=>this.onInput(s)),n.addEventListener("keydown",this.onKey),this.unsubscribe=t.bridge.onHistoryChanged(()=>this.refresh()),t.onSelectionChange(()=>this.refresh()),f(this.el,{storageKey:"axia:layer-set-window-pos",handle:this.el.querySelector('[data-role="header"]')}),v(n)}show(){this.visible=!0,this.el.style.display="flex",this.refresh()}hide(){this.visible=!1,this.el.style.display="none"}toggle(){this.visible?this.hide():this.show()}isVisible(){return this.visible}dispose(){this.unsubscribe(),this.el.ownerDocument.removeEventListener("keydown",this.onKey),this.el.remove()}refresh(){if(!this.visible)return;const t=this.deps.bridge.getLayerSets();this.draft.id!==null&&!t.some(e=>e.id===this.draft.id)&&(this.draft={...this.draft,id:null}),this.render(t)}render(t){const e=this.materials(),n=o=>e.find(d=>d.id===o)?.label??i("재질 {id}",{id:o}),s=o=>o===null?i("없음"):t.find(d=>d.id===o)?.name??`#${o}`,l=t.map(o=>`<button class="lsw-set${o.id===this.draft.id?" lsw-current":""}" data-role="pick-set" data-set-id="${o.id}">
          <span>${a(o.name)}</span><span class="lsw-mm">${y(o.totalMm)} mm</span></button>`).join(""),r=o=>e.map(d=>`<option value="${d.id}"${d.id===o?" selected":""}>${a(d.label)}</option>`).join(""),w=this.draft.layers.map((o,d)=>`<div class="lsw-layer" data-index="${d}">
          <span class="lsw-n">${d+1}</span>
          <select data-role="layer-material">${r(o.material)}</select>
          <input data-role="layer-thickness" type="number" min="0" step="any" value="${o.thicknessMm}">
          <span class="lsw-unit">mm</span>
          <button data-role="layer-up" title="${a(i("위로"))}"${d===0?" disabled":""}>↑</button>
          <button data-role="layer-down" title="${a(i("아래로"))}"${d===this.draft.layers.length-1?" disabled":""}>↓</button>
          <button data-role="layer-remove" title="${a(i("겹 지우기"))}">✕</button>
        </div>`).join(""),u=this.draft.layers.reduce((o,d)=>o+(Number.isFinite(d.thicknessMm)?d.thicknessMm:0),0);this.body.innerHTML=`
      <section class="lsw-list">
        ${l||`<div class="lsw-empty">${a(i("구성이 없습니다."))}</div>`}
        <button class="lsw-new" data-role="new-set">+ ${a(i("새 구성"))}</button>
      </section>
      <section class="lsw-edit">
        <label class="lsw-row">${a(i("이름"))}
          <input data-role="name" type="text" value="${a(this.draft.name)}">
        </label>
        <div class="lsw-hint">${a(i("바깥 겹부터"))}</div>
        <div class="lsw-layers">${w}</div>
        <div class="lsw-row">
          <button data-role="add-layer">+ ${a(i("겹 추가"))}</button>
          <span class="lsw-mm">${a(i("합계"))} ${y(u)} mm</span>
        </div>
        <div class="lsw-row">
          <button class="lsw-primary" data-role="save">${a(this.draft.id===null?i("만들기"):i("저장"))}</button>
          ${this.draft.id===null?"":`<button class="lsw-danger" data-role="delete">${a(i("구성 삭제"))}</button>`}
        </div>
        ${this.message?`<div class="lsw-msg${this.message.error?" lsw-error":""}" data-role="message">${a(this.message.text)}</div>`:""}
      </section>
      ${this.selectionSection(s,n,t)}
    `}selectionSection(t,e,n){const{xia:s,faces:l,count:r}=this.selectedXia();if(s===null){const c=r>1?i("입체를 하나만 선택하세요 ({n} 개 선택됨).",{n:r}):i("입체를 선택하면 구성을 걸 수 있습니다.");return`<section class="lsw-sel"><div class="lsw-hint" data-role="selection">${a(c)}</div></section>`}const w=this.deps.bridge.getXiaLayerSet(s),u=this.draft.id!==null,o=new Map;for(const c of l){const p=this.deps.bridge.getFaceMaterial(c);p===0||o.has(p)||o.set(p,this.deps.bridge.getFaceFinish(c))}const d=c=>`<option value="-1"${c===null?" selected":""}>${a(i("없음"))}</option>`+n.map(p=>`<option value="${p.id}"${p.id===c?" selected":""}>${a(p.name)}</option>`).join(""),b=[...o].map(([c,p])=>`<label class="lsw-row" data-paint="${c}">${a(e(c))}
          <select data-role="finish">${d(p)}</select></label>`).join("");return`<section class="lsw-sel">
      <div class="lsw-row" data-role="selection">${a(i("선택한 입체 #{id}",{id:s}))} — <b>${a(t(w))}</b></div>
      <div class="lsw-row">
        <button data-role="apply-body"${u?"":" disabled"} title="${a(u?"":i("먼저 구성을 만들거나 고르세요"))}">${a(i("편집 중인 구성 걸기"))}</button>
        <button data-role="clear-body"${w===null?" disabled":""}>${a(i("구성 떼기"))}</button>
      </div>
      <div class="lsw-sub">${a(i("면 마감 — 선택한 면에 칠한 재질별"))}</div>
      ${b||`<div class="lsw-hint">${a(i("선택한 면에 칠한 재질이 없습니다."))}</div>`}
    </section>`}onClick(t){const e=t.target.closest("button");if(!e)return;const n=e.dataset.role,s=Number(e.closest(".lsw-layer")?.dataset.index),l=this.draft.layers;switch(n){case"pick-set":{const r=this.deps.bridge.getLayerSets().find(w=>w.id===Number(e.dataset.setId));r&&(this.draft={id:r.id,name:r.name,layers:r.layers.map(w=>({...w}))}),this.message=null;break}case"new-set":this.draft={id:null,name:"",layers:[]},this.message=null;break;case"add-layer":{const r=this.materials()[0];r&&l.push({material:l.at(-1)?.material??r.id,thicknessMm:10});break}case"layer-up":s>0&&([l[s-1],l[s]]=[l[s],l[s-1]]);break;case"layer-down":s<l.length-1&&([l[s],l[s+1]]=[l[s+1],l[s]]);break;case"layer-remove":l.splice(s,1);break;case"save":this.save();break;case"delete":this.draft.id!==null&&this.answer(this.deps.bridge.removeLayerSet(this.draft.id),i("구성을 지웠습니다."))&&(this.draft={id:null,name:"",layers:[]});break;case"apply-body":{const{xia:r}=this.selectedXia();r!==null&&this.draft.id!==null&&this.answer(this.deps.bridge.setXiaLayerSet(r,this.draft.id),i("입체에 구성을 걸었습니다."));break}case"clear-body":{const{xia:r}=this.selectedXia();r!==null&&this.answer(this.deps.bridge.setXiaLayerSet(r,null),i("입체의 구성을 뗐습니다."));break}default:return}this.refresh()}onChange(t){const e=t.target;if(e.dataset.role==="layer-material"){const n=Number(e.closest(".lsw-layer")?.dataset.index);this.draft.layers[n]&&(this.draft.layers[n].material=Number(e.value))}else if(e.dataset.role==="finish"){const n=Number(e.closest("[data-paint]")?.dataset.paint),{xia:s}=this.selectedXia(),l=Number(e.value);s!==null&&this.answer(this.deps.bridge.setFinish(s,n,l<0?null:l),i("면 마감을 바꿨습니다.")),this.refresh()}}onInput(t){const e=t.target;if(e.dataset.role==="name")this.draft.name=e.value;else if(e.dataset.role==="layer-thickness"){const n=Number(e.closest(".lsw-layer")?.dataset.index);this.draft.layers[n]&&(this.draft.layers[n].thicknessMm=e.valueAsNumber)}}save(){const{id:t,name:e,layers:n}=this.draft;if(t===null){const s=this.deps.bridge.createLayerSet(e,n);this.answer(s,i("구성을 만들었습니다."))&&s&&s.ok&&s.id!==void 0&&(this.draft={...this.draft,id:s.id})}else this.answer(this.deps.bridge.updateLayerSet(t,e,n),i("구성을 저장했습니다."))}answer(t,e){return t===null?(this.message={text:i("엔진이 복층 구성을 지원하지 않습니다."),error:!0},!1):(this.message=t.ok?{text:e,error:!1}:{text:t.error,error:!0},t.ok)}selectedXia(){const t=new Map;for(const s of this.deps.getSelectedFaces()){const l=this.deps.bridge.getXiaForFace(s);if(l<0)continue;const r=t.get(l)??[];r.push(s),t.set(l,r)}if(t.size!==1)return{xia:null,faces:[],count:t.size};const[[e,n]]=[...t];return{xia:e,faces:n,count:1}}materials(){const t=m()==="en";return x.flatMap(e=>this.deps.bridge.listMaterialsByTier(e)).filter(e=>e.id!==0).map(e=>({id:e.id,label:t&&e.nameEn?e.nameEn:e.name}))}}function y(h){return Number.isFinite(h)?String(Math.round(h*1e3)/1e3):"—"}function a(h){return h.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;")}function v(h){const t="layer-set-window-styles";if(h.getElementById(t))return;const e=h.createElement("style");e.id=t,e.textContent=`
    .layer-set-window {
      position: fixed; top: 80px; right: 24px; width: 420px; max-height: 80vh;
      /* Above the floating toolbar (5000), below the side panels (8000) —
         the same layer as the other floating panels (index.html, 6000). */
      flex-direction: column; z-index: 6000;
      background: #1c1c20; color: #e8e8e8; /* opaque: panels sit under it */
      border: 1px solid #444; border-radius: 6px; box-shadow: 0 4px 24px rgba(0,0,0,.45);
      font: 12px -apple-system, system-ui, sans-serif;
    }
    .layer-set-window .lsw-header {
      display: flex; justify-content: space-between; align-items: center;
      padding: 8px 12px; border-bottom: 1px solid #444; cursor: grab;
      background: rgba(0,0,0,.3); border-radius: 6px 6px 0 0;
    }
    .layer-set-window .lsw-title { font-weight: 600; font-size: 13px; }
    .layer-set-window .lsw-body { overflow-y: auto; padding: 8px 12px; display: flex; flex-direction: column; gap: 10px; }
    .layer-set-window section { display: flex; flex-direction: column; gap: 6px; }
    .layer-set-window section + section { border-top: 1px solid #333; padding-top: 10px; }
    .layer-set-window button, .layer-set-window select, .layer-set-window input {
      background: rgba(255,255,255,.08); color: #ddd; border: 1px solid #555;
      border-radius: 3px; padding: 3px 8px; font-size: 12px;
    }
    .layer-set-window button { cursor: pointer; }
    .layer-set-window button:disabled { opacity: .4; cursor: default; }
    .layer-set-window .lsw-set { display: flex; justify-content: space-between; text-align: left; }
    .layer-set-window .lsw-current { border-color: #6aa8e0; background: rgba(106,168,224,.18); }
    .layer-set-window .lsw-row { display: flex; align-items: center; gap: 6px; flex-wrap: wrap; }
    .layer-set-window .lsw-row input[type="text"] { flex: 1; }
    .layer-set-window .lsw-layer { display: grid; grid-template-columns: 16px 1fr 70px 24px 24px 24px 24px; gap: 4px; align-items: center; }
    .layer-set-window .lsw-layer button { padding: 2px 0; }
    .layer-set-window .lsw-n, .layer-set-window .lsw-unit, .layer-set-window .lsw-hint { color: #999; font-size: 11px; }
    .layer-set-window .lsw-mm { color: #aaa; font-variant-numeric: tabular-nums; margin-left: auto; }
    .layer-set-window .lsw-sub { color: #bbb; font-weight: 600; margin-top: 4px; }
    .layer-set-window .lsw-empty { color: #888; font-style: italic; }
    .layer-set-window .lsw-primary { border-color: #6aa8e0; }
    .layer-set-window .lsw-danger { color: #e08080; }
    .layer-set-window .lsw-msg { color: #9c9; }
    .layer-set-window .lsw-error { color: #e08080; }
  `,h.head.appendChild(e)}export{S as LayerSetWindow};
