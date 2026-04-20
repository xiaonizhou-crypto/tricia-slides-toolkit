/**
 * edit-kit.js — Tricia Notes 通用编辑套件
 * 嵌入任意 slide HTML 后，按 E 进入编辑模式
 */
(function(){
  let editMode=false;

  /* ── 注入 CSS ── */
  const css=`
#ek-btn{
  position:fixed;top:12px;right:12px;z-index:9999;
  width:32px;height:32px;border-radius:8px;
  background:rgba(0,0,0,0.6);border:1px solid rgba(255,255,255,0.15);
  color:rgba(255,255,255,0.5);font-size:13px;cursor:pointer;
  display:flex;align-items:center;justify-content:center;
  backdrop-filter:blur(8px);transition:all 0.2s;
  opacity:0;
}
body:hover #ek-btn{opacity:1;}
#ek-btn.on{background:rgba(94,106,210,0.8);color:#fff;border-color:rgba(94,106,210,0.5);opacity:1;}
#ek-toolbar{
  position:fixed;z-index:9999;
  background:rgba(20,20,20,0.95);
  border:1px solid rgba(255,255,255,0.12);
  border-radius:8px;padding:4px;
  display:none;gap:3px;align-items:center;
  backdrop-filter:blur(12px);
  box-shadow:0 8px 24px rgba(0,0,0,0.4);
}
#ek-toolbar.show{display:flex;}
.ek-tb{
  width:26px;height:26px;border-radius:5px;border:none;
  background:transparent;color:#ddd;font-size:11px;font-weight:600;
  cursor:pointer;transition:all 0.15s;font-family:inherit;
  display:flex;align-items:center;justify-content:center;
}
.ek-tb:hover{background:rgba(255,255,255,0.1);color:#fff;}
.ek-sep{width:1px;height:16px;background:rgba(255,255,255,0.1);}
.ek-color{
  width:16px;height:16px;border-radius:4px;
  cursor:pointer;border:2px solid transparent;transition:all 0.15s;
  flex-shrink:0;
}
.ek-color:hover{border-color:#fff;transform:scale(1.15);}
#ek-toast{
  position:fixed;bottom:20px;left:50%;transform:translateX(-50%);
  background:rgba(20,20,20,0.9);border:1px solid rgba(255,255,255,0.1);
  color:#aaa;font-size:11px;padding:6px 14px;border-radius:7px;
  backdrop-filter:blur(8px);z-index:9999;
  opacity:0;transition:opacity 0.3s;pointer-events:none;
  font-family:-apple-system,'Inter',sans-serif;
}
#ek-toast.show{opacity:1;}
[data-ek]{outline:none;}
[data-ek]:hover{outline:1px dashed rgba(94,106,210,0.35);outline-offset:2px;border-radius:2px;}
[data-ek]:focus{outline:2px dashed rgba(94,106,210,0.6);outline-offset:2px;border-radius:2px;}
[data-ek][contenteditable="true"]{user-select:text!important;-webkit-user-select:text!important;cursor:text!important;}
`;
  const styleEl=document.createElement('style');
  styleEl.textContent=css;
  document.head.appendChild(styleEl);

  /* ── 控件 HTML ── */
  const btn=document.createElement('button');
  btn.id='ek-btn'; btn.title='编辑模式 (E)'; btn.textContent='✏';
  document.body.appendChild(btn);

  const toolbar=document.createElement('div');
  toolbar.id='ek-toolbar';
  toolbar.innerHTML=`
    <button class="ek-tb" title="粗体" data-cmd="bold"><b>B</b></button>
    <button class="ek-tb" title="斜体" data-cmd="italic"><i>I</i></button>
    <div class="ek-sep"></div>
    <button class="ek-tb" data-cmd="size-" title="缩小字号">A−</button>
    <button class="ek-tb" data-cmd="size+" title="放大字号">A＋</button>
    <div class="ek-sep"></div>
    <div class="ek-color" style="background:#FFD600" data-color="#FFD600"></div>
    <div class="ek-color" style="background:#FF5F1F" data-color="#FF5F1F"></div>
    <div class="ek-color" style="background:#635BFF" data-color="#635BFF"></div>
    <div class="ek-color" style="background:#00D4AA" data-color="#00D4AA"></div>
    <div class="ek-color" style="background:#4ADE80" data-color="#4ADE80"></div>
    <div class="ek-color" style="background:#EF4444" data-color="#EF4444"></div>
    <div class="ek-color" style="background:#FFFFFF;border:2px solid rgba(255,255,255,0.2)" data-color="#FFFFFF"></div>
    <div class="ek-color" style="background:#111111;border:2px solid rgba(255,255,255,0.2)" data-color="#111111"></div>
    <div class="ek-sep"></div>
    <button class="ek-tb" id="ek-save" title="下载修改后的 HTML (Ctrl+S)">↓</button>
  `;
  document.body.appendChild(toolbar);

  const toast=document.createElement('div');
  toast.id='ek-toast';
  document.body.appendChild(toast);

  /* ── 自动检测所有文字元素 ── */
  const SKIP_TAGS=new Set(['SCRIPT','STYLE','NOSCRIPT','META','LINK','HEAD','HTML','BODY','SVG','PATH','BUTTON','INPUT','SELECT','TEXTAREA']);
  const SKIP_CLASSES=['nav','navigation','ek-','top-bar','prev-btn','next-btn','nav-btn','nav-dot'];

  function hasDirectText(el){
    return [...el.childNodes].some(n=>n.nodeType===3&&n.textContent.trim().length>2);
  }
  function isSkipped(el){
    if(SKIP_TAGS.has(el.tagName))return true;
    const cls=el.className||'';
    if(SKIP_CLASSES.some(c=>cls.includes(c)))return true;
    if(el.closest('button,nav,script,style,[id*="nav"],[id*="btn"],[class*="nav"],[class*="btn"]'))return true;
    return false;
  }

  function markEditable(){
    // Walk all elements, mark those with direct text content
    document.querySelectorAll('*').forEach(el=>{
      if(isSkipped(el))return;
      if(hasDirectText(el)){
        el.dataset.ek='1';
      }
    });
  }

  /* ── Toggle ── */
  function setEditMode(on){
    editMode=on;
    btn.classList.toggle('on',on);
    btn.textContent=on?'✓':'✏';

    // 覆盖 user-select:none，否则 contenteditable 无法输入
    document.body.style.userSelect=on?'text':'';
    document.body.style.webkitUserSelect=on?'text':'';
    markEditable();
    document.querySelectorAll('[data-ek]').forEach(el=>{
      el.contentEditable=on?'true':'false';
      el.style.cursor=on?'text':'';
    });

    showToast(on?'编辑模式 ON — 点文字直接改，Ctrl+S 保存':'已退出编辑模式');
  }

  /* ── 工具栏操作 ── */
  toolbar.querySelectorAll('[data-cmd]').forEach(el=>{
    el.addEventListener('mousedown',e=>{
      e.preventDefault();
      const cmd=el.dataset.cmd;
      if(cmd==='size-'||cmd==='size+'){
        const active=document.activeElement;
        if(active&&active.isContentEditable){
          const cur=parseInt(window.getComputedStyle(active).fontSize)||14;
          active.style.fontSize=(cur+(cmd==='size+'?2:-2))+'px';
        }
      } else {
        document.execCommand(cmd,false,null);
      }
    });
  });

  toolbar.querySelectorAll('[data-color]').forEach(el=>{
    el.addEventListener('mousedown',e=>{
      e.preventDefault();
      document.execCommand('foreColor',false,el.dataset.color);
    });
  });

  /* ── 浮动工具条定位 ── */
  document.addEventListener('selectionchange',()=>{
    if(!editMode)return;
    const sel=window.getSelection();
    if(!sel||sel.isCollapsed||!sel.toString().trim()){
      toolbar.classList.remove('show'); return;
    }
    const el=sel.anchorNode?.parentElement;
    if(!el?.closest('[data-ek]')){ toolbar.classList.remove('show'); return; }
    const rect=sel.getRangeAt(0).getBoundingClientRect();
    toolbar.style.top=Math.max(4,rect.top-40)+'px';
    toolbar.style.left=Math.max(4,rect.left+rect.width/2-toolbar.offsetWidth/2)+'px';
    toolbar.classList.add('show');
  });
  document.addEventListener('mousedown',e=>{
    if(!e.target.closest('#ek-toolbar')) toolbar.classList.remove('show');
  });

  /* ── 保存 ── */
  function saveHTML(){
    const clone=document.documentElement.cloneNode(true);
    // 关闭编辑模式标记
    clone.querySelectorAll('[data-ek]').forEach(el=>{
      el.removeAttribute('contenteditable');
      // 保留 data-ek 以便下次打开仍可编辑
    });
    // 移除工具栏 DOM（嵌入 JS 会重新创建）
    ['ek-btn','ek-toolbar','ek-toast'].forEach(id=>{
      clone.querySelector('#'+id)?.remove();
    });
    // 移除我们注入的 style（嵌入 JS 会重新创建）
    [...clone.querySelectorAll('style')].forEach(s=>{
      if(s.textContent.includes('#ek-btn'))s.remove();
    });
    const html='<!DOCTYPE html>\n'+clone.outerHTML;
    const blob=new Blob([html],{type:'text/html'});
    const a=document.createElement('a');
    a.href=URL.createObjectURL(blob);
    const ts=new Date().toISOString().slice(0,10);
    a.download=`slides-edited-${ts}.html`;
    a.click();
    showToast('已保存 ↓');
  }

  document.getElementById('ek-save').addEventListener('mousedown',e=>{
    e.preventDefault(); saveHTML();
  });

  /* ── 键盘 ── */
  document.addEventListener('keydown',e=>{
    if(e.key==='e'||e.key==='E'){
      if(!document.activeElement?.isContentEditable){
        setEditMode(!editMode); return;
      }
    }
    if((e.ctrlKey||e.metaKey)&&e.key==='s'){
      e.preventDefault(); saveHTML();
    }
  });

  btn.addEventListener('click',()=>setEditMode(!editMode));

  /* ── Toast ── */
  let toastTimer;
  function showToast(msg){
    toast.textContent=msg;
    toast.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer=setTimeout(()=>toast.classList.remove('show'),2200);
  }

  /* ── init ── */
  markEditable();
  showToast('按 E 进入编辑模式');
})();
