import{api as m,html as a,run as v,toast as u,fmtWhen as g,fmtDate as k,jobOptions as f,state as y,jobChip as _}from"../app.js";import*as h from"./assistant.js";const b={review_pdf:"Review PDF",email:"Email",transcript:"Meeting transcript",note:"Note"};let c=null;export async function renderIntake(t,[r]){if(r)return w(t,r);const s=await m("GET","/api/intakes");t.innerHTML=a`
  <div class="page intake">
    <header class="page-head"><div><h1>Intake</h1><p class="lede">Everything that arrives goes here first, then onto its job.</p></div></header>
    <div class="intake-grid">
      <section class="panel">
        <h2>A reviewer's PDF</h2>
        ${c?j():a`
        <label class="drop" data-drop>
          <input type="file" accept="application/pdf,.pdf" hidden data-file>
          <strong>Drop an annotated PDF here</strong>
          <span>or click to choose. Every comment becomes a checklist item on the job. The file is copied into Diwan; your original is untouched.</span>
        </label>`}
      </section>
      <section class="panel">
        <h2>An email, transcript or note</h2>
        <form class="stack" data-form="text">
          <div class="row">
            <select name="kind">${Object.entries(b).filter(([e])=>e!=="review_pdf").map(([e,n])=>a`<option value="${e}">${n}</option>`)}</select>
            <select name="job_id" class="grow">${f("",{noneLabel:"Which job? (optional)"})}</select>
          </div>
          <input name="title" placeholder="Title, e.g. Client email: cover feedback" required dir="auto">
          <textarea name="body" rows="8" placeholder="Paste the text here. Arabic or English." required dir="auto"></textarea>
          <div class="row end">
            <button class="btn ghost" name="mode" value="save">Save</button>
            <button class="btn primary" name="mode" value="read">Save and ask the assistant to read it</button>
          </div>
        </form>
      </section>
    </div>
    <section>
      <h2 class="section-title">Received</h2>
      ${s.length?a`<table class="table"><thead><tr><th>What</th><th>Kind</th><th>Job</th><th class="num">Comments</th><th>Added</th></tr></thead><tbody>
        ${s.map(e=>a`<tr data-href="#/intake/${e.id}" tabindex="0"><td><a href="#/intake/${e.id}" dir="auto">${e.title}</a></td><td>${b[e.kind]}</td>
          <td>${e.job_id?_(e.job_id,e.job_title,e.job_code):a`<span class="pill amber">not filed</span>`}</td>
          <td class="num">${e.items?a`${e.open_items}/${e.items} open`:""}</td><td>${g(e.created_at)}</td></tr>`)}
      </tbody></table>`:a`<p class="empty">Nothing yet.</p>`}
    </section>
  </div>`.toString(),t.querySelectorAll("tr[data-href]").forEach(e=>e.onclick=n=>{n.target.closest("a")||(location.hash=e.dataset.href)});const i=t.querySelector("[data-drop]");if(i){const e=i.querySelector("[data-file]"),n=async o=>{if(o){if(!/\.pdf$/i.test(o.name))return u("Drop a PDF file",null,"error");i.classList.add("busy"),i.querySelector("strong").textContent=`Reading ${o.name}…`;try{c=await m("POST",`/api/intake/pdf?name=${encodeURIComponent(o.name)}`,void 0,{rawBody:o,headers:{"content-type":"application/pdf"}})}catch(d){u(d.message,null,"error")}renderIntake(t,[])}};e.onchange=()=>n(e.files[0]),i.ondragover=o=>{o.preventDefault(),i.classList.add("over")},i.ondragleave=()=>i.classList.remove("over"),i.ondrop=o=>{o.preventDefault(),i.classList.remove("over"),n(o.dataTransfer.files[0])}}const p=t.querySelector('[data-form="pdf"]');p&&(p.onsubmit=async e=>{e.preventDefault();const n=Object.fromEntries(new FormData(p));try{const o=await m("POST","/api/intake/pdf/confirm",{token:c.token,job_id:n.job_id?Number(n.job_id):void 0,title:n.title,file_name:c.file_name});u(o.summary);const d=n.job_id;c=null,location.hash=d?`#/job/${d}/review`:`#/intake/${o.result.id}`}catch(o){u(o.message,null,"error")}},t.querySelector('[data-action="cancel-pdf"]').onclick=()=>{c=null,renderIntake(t,[])});const l=t.querySelector('[data-form="text"]');l.onsubmit=async e=>{e.preventDefault();const n=Object.fromEntries(new FormData(l)),o=e.submitter?.value||"save",d=await v("save_intake",{kind:n.kind,title:n.title,body:n.body,job_id:n.job_id?Number(n.job_id):void 0},{rerender:!1});o==="read"?(await $(d.result.id),location.hash=`#/intake/${d.result.id}`):location.hash=`#/intake/${d.result.id}`}}function j(){const t=c;return a`<form class="stack" data-form="pdf">
    <p><strong dir="auto">${t.file_name}</strong> · ${t.items.length} comment${t.items.length===1?"":"s"} found</p>
    <ol class="preview-list">${t.items.slice(0,60).map(r=>a`<li><span class="muted">p.${r.page}${r.author?` · ${r.author}`:""}</span> <span dir="auto">${r.text}</span></li>`)}</ol>
    ${t.items.length>60?a`<p class="muted small">and ${t.items.length-60} more</p>`:""}
    ${t.items.length===0?a`<p class="muted">No comments in this PDF. It is still saved, so the assistant can read it.</p>`:""}
    <label class="field"><span>Job</span><select name="job_id">${f(t.suggested_job_id,{noneLabel:"Not filed yet"})}</select>${t.suggested_job_id?a`<small>Matched from the file name.</small>`:""}</label>
    <label class="field"><span>Title</span><input name="title" value="${t.file_name.replace(/\.pdf$/i,"")}" dir="auto"></label>
    <div class="row end"><button type="button" class="btn ghost" data-action="cancel-pdf">Cancel</button><button class="btn primary">Add ${t.items.length} comments to the job</button></div>
  </form>`}async function $(t){if(y.boot?.settings){h.open(),h.showWorking("Reading it and preparing cards…");try{const r=await m("POST",`/api/intakes/${t}/extract`);h.showConversation(r)}catch(r){h.showError(r.message)}}}async function w(t,r){const{intake:s,items:i}=await m("GET",`/api/intakes/${r}`);t.innerHTML=a`
  <div class="page">
    <div class="crumbs"><button type="button" class="btn small back-btn" data-back="#/intake">← Back</button><a href="#/intake">Intake</a><span>/</span><span>${b[s.kind]}</span></div>
    <header class="page-head"><div><h1 dir="auto">${s.title}</h1><p class="lede">${b[s.kind]} · received ${k(s.received_at)}${s.file_name?a` · ${s.file_name}`:""}</p></div>
      <div class="job-actions"><button class="btn primary" data-action="read">Ask the assistant to read it</button></div></header>
    <form class="inline-form" data-form="assign"><span>Job</span><select name="job_id" class="grow">${f(s.job_id,{noneLabel:"Not filed yet"})}</select><button class="btn">${s.job_id?"Move":"File it"}</button>
      ${s.job_id?a`<a class="btn ghost" href="#/job/${s.job_id}/review">Open the job</a>`:""}</form>
    ${i.length?a`<h3 class="section-title">${i.length} comments</h3><ol class="preview-list">${i.map(l=>a`<li class="${l.status}"><span class="muted">p.${l.page??"-"}${l.author?` · ${l.author}`:""}</span> <span dir="auto">${l.text}</span> ${l.status==="done"?a`<span class="pill green">done</span>`:""}</li>`)}</ol>`:""}
    ${s.kind!=="review_pdf"?a`<h3 class="section-title">Text</h3><pre class="body-text" dir="auto">${s.body}</pre>`:""}
  </div>`.toString(),t.querySelector('[data-action="read"]').onclick=()=>$(s.id);const p=t.querySelector('[data-form="assign"]');p.onsubmit=async l=>{l.preventDefault();const e=Object.fromEntries(new FormData(p));e.job_id&&await v("assign_intake",{intake_id:s.id,job_id:Number(e.job_id)})}}
