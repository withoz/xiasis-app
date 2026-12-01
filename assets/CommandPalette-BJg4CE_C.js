import{g as u}from"./CommandCatalog-B_yysXTx.js";import{t as r}from"./index-CWN6B5fy.js";import"./three-loaders-DbMtEjj4.js";const p="cmd-palette-style",h="cmd-palette-root",m=`
.cmd-palette-overlay {
  position: fixed; inset: 0; z-index: 9999;
  background: rgba(0, 0, 0, 0.45);
  display: flex; align-items: flex-start; justify-content: center;
  padding-top: 12vh;
  font-family: ui-sans-serif, system-ui, -apple-system, "Segoe UI", sans-serif;
}
.cmd-palette-box {
  background: #1f2128; color: #e8e8ec;
  width: min(520px, 92vw);
  max-height: 70vh; display: flex; flex-direction: column;
  border-radius: 10px;
  box-shadow: 0 16px 48px rgba(0, 0, 0, 0.5), 0 1px 0 rgba(255,255,255,0.04) inset;
  overflow: hidden;
}
.cmd-palette-input {
  background: transparent;
  border: none; outline: none;
  color: #e8e8ec;
  font-size: 15px; line-height: 1.4;
  padding: 14px 16px;
  border-bottom: 1px solid rgba(255, 255, 255, 0.06);
}
.cmd-palette-input::placeholder { color: rgba(255,255,255,0.35); }
.cmd-palette-list {
  list-style: none; padding: 6px 0; margin: 0;
  overflow-y: auto;
  max-height: calc(70vh - 56px);
}
.cmd-palette-row {
  display: flex; align-items: center; gap: 10px;
  padding: 8px 14px; cursor: pointer;
  font-size: 13px;
}
.cmd-palette-row.active {
  background: rgba(58, 151, 255, 0.18);
  box-shadow: inset 2px 0 0 #3a97ff;
}
.cmd-palette-row:hover { background: rgba(255,255,255,0.04); }
.cmd-palette-label { flex: 1; }
.cmd-palette-group {
  font-size: 10px; opacity: 0.55;
  padding: 2px 6px; border-radius: 4px;
  background: rgba(255,255,255,0.05);
  text-transform: uppercase; letter-spacing: 0.04em;
}
.cmd-palette-shortcut {
  font-size: 11px; opacity: 0.65; font-family: ui-monospace, monospace;
}
.cmd-palette-empty {
  padding: 16px; text-align: center; color: rgba(255,255,255,0.45);
}
`;class f{constructor(){this.root=null,this.input=null,this.list=null,this.results=[],this.activeIdx=0,this.boundKeydown=this.onKeydown.bind(this),this.boundDocClick=this.onDocClick.bind(this),this.injectStyle()}show(){this.root||(this.build(),setTimeout(()=>this.input?.focus(),0))}hide(){this.root&&(document.removeEventListener("keydown",this.boundKeydown,!0),document.removeEventListener("mousedown",this.boundDocClick,!0),this.root.remove(),this.root=null,this.input=null,this.list=null,this.results=[])}toggle(){this.root?this.hide():this.show()}injectStyle(){if(document.getElementById(p))return;const t=document.createElement("style");t.id=p,t.textContent=m,document.head.appendChild(t)}build(){const t=document.createElement("div");t.id=h,t.className="cmd-palette-overlay";const i=document.createElement("div");i.className="cmd-palette-box";const e=document.createElement("input");e.className="cmd-palette-input",e.placeholder=r("명령 검색… (예: line, push, 단면, undo)"),e.addEventListener("input",()=>this.refresh()),this.input=e;const s=document.createElement("ul");s.className="cmd-palette-list",s.addEventListener("click",o=>{const c=o.target.closest("li.cmd-palette-row");if(!c)return;const d=Number(c.dataset.idx??-1);d>=0&&this.run(d)}),this.list=s,i.appendChild(e),i.appendChild(s),t.appendChild(i),document.body.appendChild(t),this.root=t,document.addEventListener("keydown",this.boundKeydown,!0),document.addEventListener("mousedown",this.boundDocClick,!0),this.refresh()}onDocClick(t){this.root&&t.target===this.root&&this.hide()}onKeydown(t){if(this.root){if(t.key==="Escape"){t.preventDefault(),this.hide();return}if(t.key==="Enter"){t.preventDefault(),this.activeIdx>=0&&this.activeIdx<this.results.length&&this.run(this.activeIdx);return}if(t.key==="ArrowDown"){t.preventDefault(),this.activeIdx=Math.min(this.activeIdx+1,this.results.length-1),this.renderRows();return}if(t.key==="ArrowUp"){t.preventDefault(),this.activeIdx=Math.max(this.activeIdx-1,0),this.renderRows();return}}}refresh(){const t=(this.input?.value??"").trim().toLowerCase(),i=u().list(),e=[];for(const s of i){const o=x(s,t);o>=0&&e.push({cmd:s,score:o})}e.sort((s,o)=>o.score-s.score),this.results=e.slice(0,60).map(s=>s.cmd),this.activeIdx=0,this.renderRows()}renderRows(){if(!this.list)return;if(this.results.length===0){this.list.innerHTML=`<li class="cmd-palette-empty">${r("일치하는 명령이 없습니다")}</li>`;return}this.list.innerHTML="";for(let i=0;i<this.results.length;++i){const e=this.results[i],s=document.createElement("li");s.className="cmd-palette-row"+(i===this.activeIdx?" active":""),s.dataset.idx=String(i),s.innerHTML=`
        <span class="cmd-palette-label">${l(r(e.label))}</span>
        <span class="cmd-palette-group">${l(e.group)}</span>
        ${e.shortcut?`<span class="cmd-palette-shortcut">${l(e.shortcut)}</span>`:""}
      `,this.list.appendChild(s)}const t=this.list.querySelector(".cmd-palette-row.active");t&&typeof t.scrollIntoView=="function"&&t.scrollIntoView({block:"nearest"})}run(t){const i=this.results[t];this.hide(),i&&u().execute(i.id)}}function x(n,t){if(!t)return 1;const i=`${r(n.label)} ${n.label} ${n.id} ${n.group} ${n.shortcut??""}`.toLowerCase();if(!g(i,t))return-1;let e=0;return n.id.toLowerCase().startsWith(t)&&(e+=100),(r(n.label).toLowerCase().includes(t)||n.label.toLowerCase().includes(t))&&(e+=50),n.shortcut?.toLowerCase()===t&&(e+=200),n.toolbar&&(e+=5),n.isMode&&(e+=3),e-=Math.min(20,r(n.label).length/3),e}function g(n,t){let i=0;for(const e of t){const s=n.indexOf(e,i);if(s<0)return!1;i=s+1}return!0}function l(n){return n.replace(/[&<>"']/g,t=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[t]??t)}let a=null;function y(){return a||(a=new f),a}function k(){const n=t=>{(t.ctrlKey||t.metaKey)&&(t.key==="k"||t.key==="K"||t.shiftKey&&(t.key==="p"||t.key==="P"))&&(t.preventDefault(),y().toggle())};return window.addEventListener("keydown",n,!0),()=>window.removeEventListener("keydown",n,!0)}export{f as CommandPalette,k as bindCommandPaletteHotkey,y as getCommandPalette};
