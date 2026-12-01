import{t as n,T as o}from"./index-CWN6B5fy.js";import"./three-loaders-DbMtEjj4.js";const u={albedo:"베이스 컬러 (Albedo)",normal:"노멀맵 (Normal)",roughness:"러프니스맵 (Roughness)",metallic:"메탈릭맵 (Metallic)"};async function h(s){const e=n(u[s]),t=await g();if(!t)return null;const a=await f(t),r=m(window.prompt(n(`{label}

UV 투영 방식
`,{label:e})+n(`  1 = planar (평면 — 바닥/벽)
`)+n(`  2 = box (박스 — 큐브 자동)
`)+n("  3 = cylindrical (원통 — 실린더)"),"1"));if(r===null)return null;const l=b(window.prompt(n(`{label}

타일 크기 (월드 단위 당 반복 횟수)
`,{label:e})+n(`  0.001 = 1m 타일
`)+n("  0.01  = 100mm 타일 (작은 패턴)"),"0.001"));return l===null?(o.warning(n("유효한 scale 값을 입력해주세요.")),null):{channel:s,info:{dataUrl:a,projection:r,scale:l,rotation:0,label:t.name}}}function m(s){if(s===null)return null;switch(s.trim()){case"2":return"box";case"3":return"cylindrical";default:return"planar"}}function b(s){if(s===null)return null;const e=parseFloat(s);return!Number.isFinite(e)||e<=0?null:e}function g(){return new Promise(s=>{const e=document.createElement("input");e.type="file",e.accept="image/png, image/jpeg, image/webp",e.style.display="none",document.body.appendChild(e);const t=()=>{e.remove()};e.addEventListener("change",()=>{const a=e.files?.[0]??null;t(),s(a)}),e.addEventListener("cancel",()=>{t(),s(null)}),e.click()})}function f(s){return new Promise((e,t)=>{const a=new FileReader;a.onload=()=>e(a.result),a.onerror=()=>t(a.error),a.readAsDataURL(s)})}const y=["albedo","normal","roughness","metallic"],x={albedo:"A",normal:"N",roughness:"R",metallic:"M"},p={System:"시스템",Project:"프로젝트",User:"사용자"};class k{constructor(e,t,a={}){this.visible=!1,this.container=e,this.bridge=t,this.callbacks=a,this.panelEl=document.createElement("div"),this.panelEl.id="asset-library-panel",this.panelEl.className="al-panel",this.panelEl.innerHTML=`
      <div class="al-header">
        <span class="al-title">${n("자산 라이브러리")}</span>
        <div class="al-actions">
          <button class="al-btn al-btn-add-project" title="${n("프로젝트 재질 추가")}">+ ${n("프로젝트")}</button>
          <button class="al-btn al-btn-add-user" title="${n("사용자 재질 추가")}">+ ${n("사용자")}</button>
          <button class="al-btn al-btn-refresh" title="${n("새로고침")}">⟳</button>
        </div>
      </div>
      <div class="al-list"></div>
    `,this.panelEl.style.display="none",this.container.appendChild(this.panelEl),this.listEl=this.panelEl.querySelector(".al-list"),this.panelEl.querySelector(".al-btn-add-project")?.addEventListener("click",()=>{this.handleAdd("Project")}),this.panelEl.querySelector(".al-btn-add-user")?.addEventListener("click",()=>{this.handleAdd("User")}),this.panelEl.querySelector(".al-btn-refresh")?.addEventListener("click",()=>{this.refresh()}),this.injectStyles()}show(){this.visible=!0,this.panelEl.style.display="block",this.refresh()}hide(){this.visible=!1,this.panelEl.style.display="none"}toggle(){this.visible?this.hide():this.show()}isVisible(){return this.visible}refresh(){const e=this.callbacks.userTierEnabled?.()??!0,t=e?["System","Project","User"]:["System","Project"],a=this.panelEl.querySelector(".al-btn-add-user");a&&(a.style.display=e?"":"none"),this.listEl.innerHTML="";for(const r of t){const l=this.bridge.listMaterialsByTier(r),i=document.createElement("div");i.className=`al-section al-section-${r.toLowerCase()}`,i.setAttribute("data-tier",r);const d=document.createElement("div");if(d.className="al-section-heading",d.textContent=n("{tier} ({count})",{tier:n(p[r]),count:l.length}),i.appendChild(d),l.length===0){const c=document.createElement("div");c.className="al-empty",c.textContent=n("비어 있음"),i.appendChild(c)}else for(const c of l)i.appendChild(this.renderMaterial(c));this.listEl.appendChild(i)}}renderMaterial(e){const t=document.createElement("div");t.className="al-row",t.setAttribute("data-id",String(e.id)),t.setAttribute("data-tier",e.tier);const a=document.createElement("span");a.className="al-swatch",a.style.background=e.color,t.appendChild(a);const r=document.createElement("span");if(r.className="al-label",r.textContent=e.name,r.title=`${e.nameEn} · id ${e.id}`,t.appendChild(r),t.appendChild(this.renderLayeredIndicator(e.id)),e.tier!=="System"){const l=document.createElement("button");l.className="al-btn al-btn-layered",l.textContent="⊞",l.title=n("Layered material 채널 추가 (Albedo/Normal/Roughness/Metallic)"),l.addEventListener("click",i=>{i.stopPropagation(),this.handleLayeredUpload(e)}),t.appendChild(l)}if(e.tier==="User"){const l=document.createElement("button");l.className="al-btn al-btn-remove",l.textContent="✕",l.title=n("사용자 재질 제거"),l.addEventListener("click",i=>{i.stopPropagation(),this.handleRemove(e)}),t.appendChild(l)}return t.addEventListener("click",()=>{this.callbacks.onMaterialClick?.(e)}),t}renderLayeredIndicator(e){const t=document.createElement("span");t.className="al-layered-indicator",t.setAttribute("data-material-id",String(e));const a=this.callbacks.hasLayeredMaterial?.(e)??!1;for(const r of y){const l=document.createElement("span");l.className="al-channel-cell",l.setAttribute("data-channel",r),l.textContent=x[r],a&&l.classList.add("al-channel-populated"),t.appendChild(l)}return t}async handleLayeredUpload(e){const t=window.prompt(n(`"{name}" 에 추가할 채널 선택
`,{name:e.name})+n(`  1 = Albedo (베이스 컬러)
`)+n(`  2 = Normal (노멀맵)
`)+n(`  3 = Roughness (러프니스)
`)+n("  4 = Metallic (메탈릭)"),"1"),a=t==="1"?"albedo":t==="2"?"normal":t==="3"?"roughness":t==="4"?"metallic":null;if(a===null)return;const r=await h(a);if(!r)return;if(!this.callbacks.onLayeredChannelUpload){o.error("Layered channel upload not wired (host callback missing)");return}if(!this.callbacks.onLayeredChannelUpload(e.id,a,r.info)){o.error(n("{channel} 채널 추가 실패",{channel:a}));return}o.success(n('재질 "{name}" 의 {channel} 채널 추가됨',{name:e.name,channel:a})),this.refresh(),this.callbacks.onChange?.()}handleAdd(e){const t=window.prompt(n("{tier} 재질 이름",{tier:n(p[e])}),e==="Project"?n("프로젝트 재질"):n("사용자 재질"));if(!t)return;const a=window.prompt(n("색상 (hex, 예: #b08040)"),"#888888");if(!a)return;const r=E(a);if(r===null){o.error(n("잘못된 색상 형식입니다."));return}if((e==="Project"?this.bridge.addProjectMaterial(t,t,r):this.bridge.addUserMaterial(t,t,r))===null){o.error(n("재질 추가 실패 — bridge 미준비"));return}o.success(n('{tier} 재질 "{name}" 추가됨',{tier:n(p[e]),name:t})),this.refresh(),this.callbacks.onChange?.()}handleRemove(e){if(!window.confirm(n('사용자 재질 "{name}" 을 제거하시겠습니까?',{name:e.name})))return;if(!this.bridge.removeUserMaterial(e.id)){o.error(n("재질 제거 실패 (사용 중이거나 다른 tier)."));return}o.success(n('재질 "{name}" 제거됨',{name:e.name})),this.refresh(),this.callbacks.onChange?.()}injectStyles(){if(document.getElementById("al-panel-styles"))return;const e=document.createElement("style");e.id="al-panel-styles",e.textContent=`
.al-panel {
  background: #1f2030; color: #e8e8ec; padding: 8px 10px;
  border-radius: 4px; font-family: system-ui, sans-serif; font-size: 12px;
  min-width: 240px; max-width: 320px;
}
.al-header { display: flex; justify-content: space-between; align-items: center;
  padding-bottom: 6px; border-bottom: 1px solid #3a3b4a; margin-bottom: 6px; }
.al-title { font-weight: 600; }
.al-actions { display: flex; gap: 4px; }
.al-btn { background: #3a3b4a; color: #e8e8ec; border: none; padding: 3px 8px;
  border-radius: 3px; cursor: pointer; font-size: 11px; }
.al-btn:hover { background: #4a4b5a; }
.al-btn-remove { padding: 1px 6px; margin-left: auto; background: transparent; color: #888; }
.al-btn-remove:hover { background: #5a3030; color: #fff; }
.al-section { margin-bottom: 8px; }
.al-section-heading { font-weight: 500; color: #aaa; padding: 2px 0; font-size: 11px; }
.al-empty { color: #666; font-style: italic; padding: 2px 8px; }
.al-row { display: flex; align-items: center; gap: 6px; padding: 3px 6px;
  cursor: pointer; border-radius: 3px; }
.al-row:hover { background: #2a2b3a; }
.al-swatch { width: 14px; height: 14px; border-radius: 2px; border: 1px solid #555; flex: none; }
.al-label { flex: 1; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.al-layered-indicator { display: inline-flex; gap: 2px; flex: none; margin-right: 4px; }
.al-channel-cell { display: inline-block; width: 10px; height: 14px; line-height: 14px;
  text-align: center; font-size: 9px; color: #555; background: #2a2b3a; border-radius: 1px; }
.al-channel-populated { color: #ffd760; background: #4a4b3a; font-weight: 600; }
.al-btn-layered { padding: 1px 6px; background: transparent; color: #888; }
.al-btn-layered:hover { background: #3a4b5a; color: #fff; }
    `,document.head.appendChild(e)}getPanelElement(){return this.panelEl}}function E(s){const e=s.trim().replace(/^#/,"");if(e.length===3){const t=parseInt(e[0]+e[0],16),a=parseInt(e[1]+e[1],16),r=parseInt(e[2]+e[2],16);return[t,a,r].some(Number.isNaN)?null:t<<16|a<<8|r}if(e.length===6){const t=parseInt(e,16);return Number.isNaN(t)?null:t}return null}export{k as AssetLibraryPanel};
