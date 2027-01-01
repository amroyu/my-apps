import{api as b,holdPlace as N,html as a,raw as g,state as R,rerenderCurrent as f,whoChip as F,dueButton as S,fmtDate as y,fmtWhen as v,fmtSize as A,statusButton as T,run as p,dialog as $,toast as k,undoJournal as D,unconfirmedBadge as h,tierDot as x,flagLabel as w,tagChips as P,fmtMoney as _,marginOf as L,marginTone as M,paperLinks as j,materialName as B}from"../app.js";import*as E from"./assistant.js";import{checkTab as O,wireCheck as W}from"../check.js";import{filingSlot as J,wireFiling as U}from"../filing.js";import{changeType as H,editJob as I,jobMenuButton as Q}from"../jobmenu.js";import{choosePlaces as z}from"../picker.js";import{keyFilesSlot as G,wireKeyFiles as Y}from"../keyfiles.js";import{expensesSlot as K,wireExpenses as V}from"../expenses.js";import{newMap as X}from"./maps.js";import{linkToDialog as Z}from"../linkto.js";import{updatesLog as ee,wireUpdates as te}from"../updates.js";const ae=[["overview","Overview"],["decisions","Decisions"],["flags","Flags"],["review","Review"],["files","Files"],["check","Release check"],["rules","Rules"],["activity","Activity"]],se=["compliance","brand","naming","style","process"];let m="open";export async function renderJob(i,[o,s="overview"]){const c=await b("GET",`/api/jobs/${o}`),e=c.job,r=c.flags.filter(l=>l.status==="open"),d=c.decisions.filter(l=>l.status==="current"),t=c.decisions.filter(l=>l.status!=="current"),n=c.review.filter(l=>l.status!=="done"),u={decisions:d.length,flags:r.length,review:n.length,files:c.families.length,rules:c.rules.length};i.innerHTML=a`
  <div class="page job">
    <header class="job-head">
      <div class="crumbs"><button type="button" class="btn small back-btn" data-back="#/today">← Back</button><a href="#/today">Jobs</a><span>/</span><span>${e.client_name}</span><span>/</span><span>${e.brand_name}</span></div>
      <div class="job-title-row">
        <div>
          <h1 dir="auto">${e.title}</h1>
          <div class="job-meta">
            <span class="code-hint" title="File code: client + brand + material. Files whose names carry it are linked to this job.">File code ${e.code}</span>
            <button type="button" class="chip ghost type-btn" data-action="type" title="Type of work. Click to change.">${B(e.material)||"Set type"}<span class="who-caret" aria-hidden="true">▾</span></button>
            ${T(e)}
            <span class="chip ghost">${e.market}</span>
            ${e.approval_code?a`<span class="chip ghost" title="Approval code">${e.approval_code}</span>`:""}
            <span class="meta-who">Responsible ${F(e)}</span> <span class="meta-who">Due ${S(e)}</span>
            ${h(e,"jobs")}
          </div>
        </div>
        <div class="job-actions">
          <button class="btn ghost" data-action="ask">Ask about this job</button>
          <button class="btn ghost" data-action="edit">Edit</button>
          ${Q(e)}
        </div>
      </div>
      ${P(e.tags)}
      <section class="job-updates"><h3>Updates</h3>${ee(e.id,c.updates)}</section>
      <section class="job-updates job-key-files">${G(e.id)}</section>
      <section class="job-updates job-key-files mac-only">${K(e.id)}</section>
      <p class="job-maps small"><span class="muted">Mind maps</span> ${c.maps.map(l=>a`<a class="chip job-chip" href="#/map/${l.id}" dir="auto">${l.title}</a> `)}<button class="link" data-action="new-map">+ New</button></p>
      ${e.waiting_on?a`<p class="waiting" dir="auto">Waiting on ${e.waiting_on}</p>`:""}
    </header>
    ${oe(c)}
    ${de(e)}

    <div class="job-layout">
      <div class="job-main">
        <nav class="tabs" role="tablist">${ae.map(([l,C])=>a`<a role="tab" href="#/job/${e.id}/${l}" class="${s===l?"on":""}" aria-selected="${s===l}">${C}${u[l]?a`<em>${u[l]}</em>`:""}</a>`)}</nav>
        <div class="tab-body">${le(s,c,{openFlags:r,current:d,past:t,openReview:n})}</div>
      </div>
      <aside class="job-side">
        ${ne(c)}
        ${ie(e)}
        <section class="side-card">
          <h3>Folder</h3>
          ${e.folder_path?a`<p class="path" dir="auto">${e.folder_path.split("/").slice(-3).join(" / ")}</p><button class="btn small ghost" data-action="reveal">Show in Finder</button> <button class="btn small ghost" data-action="pick-folder">Change…</button>`:a`<p class="muted">No job folder yet. Pick this job’s Dropbox folder, or let Diwan create one.</p><button class="btn small" data-action="pick-folder">Pick folder…</button> <button class="btn small ghost" data-action="folders">Create job folders</button>`}
          ${J(e.id)}
        </section>
        <section class="side-card">
          <h3>File name for this job</h3>
          <p class="mono small" title="Diwan naming system">${c.suggested_name}</p>
          <p class="muted small">${c.name_from_folder?"Three capitals from each folder, title, version.":"Code, market, title, version. Pick the job’s folder and the capitals come from it."} The approval code is added once approved.</p>
        </section>
        ${e.notes?a`<section class="side-card"><h3>Notes</h3><p dir="auto" class="small">${e.notes}</p></section>`:""}
      </aside>
    </div>
  </div>`.toString(),ce(i,c)}function ie(i){const o=L(i),s=[["Account",i.account||i.company||i.client_name],i.client_contact?["Client",i.client_contact]:null,i.quote_no?["Quotation",i.quote_no]:null,i.price!=null?["Price",_(i.price,i.currency)]:null,i.cost!=null?["Cost",_(i.cost,i.currency)]:null].filter(Boolean);return a`<section class="side-card money">
    <h3>Account and quotation</h3>
    <dl class="kv">${s.map(([c,e])=>a`<dt>${c}</dt><dd dir="auto">${e}</dd>`)}${o!=null?a`<dt>Margin</dt><dd><span class="margin m-${M(o)}">${o}%</span></dd>`:""}</dl>
    ${j(i).length?a`<div class="papers">${j(i,"btn small ghost")}</div>`:a`<p class="muted small">No quotation, invoice or PO linked.</p>`}
    <button type="button" class="btn small mac-only" data-action="link-to" title="Link this task to an estimate, PO or invoice by its number">Link to…</button>
    <button class="btn small ghost" data-action="edit">Edit</button>
  </section>`}function q(i){const o=i.job;return[...o.confirmed?[]:[{table:"jobs",id:o.id,kind:"Job",text:`${o.title}, ${o.brand_name}${o.due_date?`, due ${y(o.due_date)}`:""}`}],...i.decisions.filter(s=>!s.confirmed).map(s=>({table:"decisions",id:s.id,kind:s.topic||"Decision",text:s.text})),...i.flags.filter(s=>!s.confirmed).map(s=>({table:"flags",id:s.id,kind:"Flag",text:s.text}))]}function oe(i){const o=q(i);return o.length?a`<details class="confirm-bar"><summary><span>${o.length} thing${o.length===1?"":"s"} on this job to confirm</span><button type="button" class="btn small" data-confirm-job>All right</button></summary>
    <ul class="items compact">${o.map(s=>a`<li class="item"><div class="item-main"><span class="topic">${s.kind}</span> <span dir="auto">${s.text}</span></div><div class="item-actions"><button type="button" class="btn small" data-action="confirm-one" data-table="${s.table}" data-id="${s.id}">Right</button></div></li>`)}</ul></details>`:""}function ne(i){const o=i.job;if(o.status==="released")return a`<section class="side-card release ok"><h3>Released</h3><p class="small">${o.approval_code?`Approval code ${o.approval_code}`:"No approval code recorded."}</p></section>`;const s=i.release;return a`<section class="side-card release ${s.clear?"ok":"blocked"}">
    <h3>${s.clear?"Clear to release":"Not ready to release"}</h3>
    ${s.clear?a`<p class="small">No open flags and no open review comments.</p>`:a`<ul class="small">
      ${s.flags.length?a`<li><a href="#/job/${o.id}/flags">${s.flags.length} open flag${s.flags.length===1?"":"s"}</a></li>`:""}
      ${s.openReview?a`<li><a href="#/job/${o.id}/review">${s.openReview} review comment${s.openReview===1?"":"s"} not done</a></li>`:""}
    </ul>`}
    <p class="small"><a href="#/job/${o.id}/check">Check the PDF first</a></p>
    <button class="btn ${s.clear?"danger":"ghost"} small" data-action="release" ${s.clear?"":g('disabled title="Close or waive the flags first"')}>Release…</button>
  </section>`}function le(i,o,s){const c=o.job;if(i==="decisions")return a`
    <form class="inline-form" data-form="decision">
      <input name="topic" placeholder="Topic (e.g. Print spec)" class="w-sm" dir="auto">
      <input name="text" placeholder="What was decided" required dir="auto" class="grow">
      <input name="source" placeholder="Who asked, where" class="w-md" dir="auto">
      ${s.current.length?a`<select name="supersedes" class="w-md"><option value="">Replaces nothing</option>${s.current.map(e=>a`<option value="${e.id}">Replaces: ${e.topic||e.text.slice(0,40)}</option>`)}</select>`:""}
      <button class="btn primary">Record</button>
    </form>
    <h3 class="section-title">Current spec</h3>
    ${s.current.length?a`<ul class="items">${s.current.map(e=>a`<li class="item">
      <div class="item-main"><span class="topic">${e.topic}</span><span dir="auto">${e.text}</span>
        <div class="item-meta">${e.source?a`<span dir="auto">${e.source}</span>`:""}${e.decided_on?a`<span>${y(e.decided_on)}</span>`:""} ${h(e,"decisions")}</div></div>
      <div class="item-actions"><button class="link" data-action="retire" data-id="${e.id}">Cross out</button><button class="link danger" data-action="delete" data-table="decisions" data-id="${e.id}">Delete</button></div>
    </li>`)}</ul>`:a`<p class="empty">No decisions recorded yet.</p>`}
    ${s.past.length?a`<h3 class="section-title">Replaced or crossed out</h3><ul class="items past">${s.past.map(e=>a`<li class="item"><div class="item-main"><span class="topic">${e.topic}</span><s dir="auto">${e.text}</s>
      <div class="item-meta">${e.superseded_by?a`<span>Replaced by a later decision</span>`:""}${e.retire_note?a`<span dir="auto">${e.retire_note}</span>`:""}</div></div></li>`)}</ul>`:""}`;if(i==="flags")return a`
    <form class="inline-form" data-form="flag">
      <input name="text" placeholder="What must be checked or fixed before release" required class="grow" dir="auto">
      <select name="kind" class="w-sm"><option value="blocker">Blocker</option><option value="check">Check</option></select>
      <button class="btn primary">Raise flag</button>
    </form>
    ${s.openFlags.length?a`<ul class="items">${s.openFlags.map(e=>a`<li class="item flag-${e.kind}">
      <div class="item-main"><span class="pill ${e.kind==="blocker"?"red":"amber"}" title="${e.kind}">${w(e.kind)}</span> <span dir="auto">${e.text}</span>
        <div class="item-meta">${e.source?a`<span dir="auto">${e.source}</span>`:""} ${h(e,"flags")}</div></div>
      <div class="item-actions"><button class="btn small" data-action="close-flag" data-id="${e.id}">Close</button><button class="link danger" data-action="waive" data-id="${e.id}">Waive…</button><button class="link" data-action="delete" data-table="flags" data-id="${e.id}">Delete</button></div>
    </li>`)}</ul>`:a`<p class="empty">No open flags.</p>`}
    ${o.flags.some(e=>e.status!=="open")?a`<h3 class="section-title">Closed and waived</h3><ul class="items past">${o.flags.filter(e=>e.status!=="open").map(e=>a`<li class="item">
      <div class="item-main"><span class="pill ${e.status==="waived"?"red":"green"}">${e.status}</span> <s dir="auto">${e.text}</s><div class="item-meta"><span dir="auto">${e.resolution}</span></div></div>
      <div class="item-actions"><button class="link" data-action="reopen" data-id="${e.id}">Reopen</button></div></li>`)}</ul>`:""}`;if(i==="review"){const e=m==="open"?s.openReview:o.review,r=new Map;for(const d of e){const t=d.intake_title||"Added by hand";r.has(t)||r.set(t,[]),r.get(t).push(d)}return a`
    <div class="toolbar">
      <div class="seg"><button class="${m==="open"?"on":""}" data-rf="open">Open (${s.openReview.length})</button><button class="${m==="all"?"on":""}" data-rf="all">All (${o.review.length})</button></div>
      <a class="btn ghost small" href="#/intake">Drop a reviewer's PDF</a>
    </div>
    <form class="inline-form" data-form="review"><input name="page" type="number" min="1" placeholder="Page" class="w-xs"><input name="text" placeholder="Add a comment by hand" required class="grow" dir="auto"><button class="btn">Add</button></form>
    ${e.length?a`${[...r].map(([d,t])=>a`<h3 class="section-title" dir="auto">${d}</h3><ul class="items checklist">${t.map(n=>a`<li class="item ${n.status}">
      <label class="check"><input type="checkbox" data-action="tick" data-id="${n.id}" ${n.status==="done"?g("checked"):""}><span></span></label>
      <div class="item-main"><div class="item-meta">${n.page?a`<span>p.${n.page}</span>`:""}${n.author?a`<span dir="auto">${n.author}</span>`:""}${n.status==="query"?a`<span class="pill amber">query for client</span>`:""}</div>
        <span dir="auto">${n.text}</span>${n.quoted&&!n.text.includes(n.quoted)?a`<q dir="auto">${n.quoted}</q>`:""}${n.note?a`<div class="item-meta"><span dir="auto">${n.note}</span></div>`:""}</div>
      <div class="item-actions"><button class="link" data-action="query" data-id="${n.id}" data-status="${n.status}">${n.status==="query"?"Not a query":"Query"}</button></div>
    </li>`)}</ul>`)}`:a`<p class="empty">${m==="open"?"No open review comments.":"No review comments yet."}</p>`}`}if(i==="files")return a`
    <div class="toolbar"><input class="search" type="search" placeholder="Find files to link to this job" data-filesearch dir="auto"><span class="muted small">Files are never moved; linking only tells Diwan they belong here.</span></div>
    <div data-fileresults></div>
    ${o.families.length?a`<ul class="items files">${o.families.map(e=>a`<li class="item">
      <div class="item-main"><span class="file-name" dir="auto">${e.latest.name}</span>${e.latest.version?a` <span class="pill">V${e.latest.version}</span>`:""}<span class="pill green">latest</span>
        <div class="item-meta"><span dir="auto">${e.latest.dir==="."?"":e.latest.dir}</span><span>${v(e.latest.mtime)}</span><span>${A(e.latest.size)}</span>${e.older.length?a`<span>${e.older.length} older version${e.older.length===1?"":"s"}</span>`:""}</div>
        ${e.older.length?a`<details><summary>Older versions</summary><ul>${e.older.map(r=>a`<li class="small" dir="auto">${r.name} · ${v(r.mtime)}</li>`)}</ul></details>`:""}</div>
      <div class="item-actions"><button class="link" data-action="reveal-file" data-id="${e.latest.id}">Show</button><button class="link" data-action="unlink" data-id="${e.latest.id}">Unlink</button></div>
    </li>`)}</ul>`:a`<p class="empty">No files linked yet. Files whose names carry ${c.code} are linked automatically.</p>`}`;if(i==="check")return O(o);if(i==="rules"){const e=new Map;for(const r of o.rules)e.has(r.scope_label)||e.set(r.scope_label,[]),e.get(r.scope_label).push(r);return a`
    <form class="inline-form" data-form="rule">
      <select name="scope" class="w-md"><option value="job">This job only</option><option value="brand">All ${c.brand_name} work</option><option value="client">All ${c.client_name} work</option><option value="global">All work</option></select>
      <input name="text" placeholder="A rule to apply every time" required class="grow" dir="auto">
      <select name="category" class="w-sm">${se.map(r=>a`<option>${r}</option>`)}</select>
      <button class="btn primary">Add rule</button>
    </form>
    ${[...e].map(([r,d])=>a`<h3 class="section-title">${r}</h3><ul class="items">${d.map(t=>a`<li class="item"><div class="item-main"><span class="chip cat-${t.category}">${t.category}</span> <span dir="auto">${t.text}</span> ${h(t,"rules")}</div></li>`)}</ul>`)}`}return i==="activity"?o.activity.length?a`<ul class="items journal">${o.activity.map(e=>a`<li class="item ${e.undone_at?"undone":""}">
    <div class="item-main">${x(e.tier)} <span dir="auto">${e.summary}</span><div class="item-meta"><span>${e.actor==="assistant"?"Assistant, approved by you":e.actor==="diwan"?"Diwan":"You"}</span><span>${v(e.at)}</span>${e.undone_at?a`<span>undone</span>`:""}</div></div>
    <div class="item-actions">${!e.undone_at&&e.capability!=="undo"&&e.capability!=="seed"?a`<button class="link" data-action="undo" data-id="${e.id}">Undo</button>`:""}</div></li>`)}</ul>`:a`<p class="empty">Nothing has happened on this job in Diwan yet.</p>`:a`
    <div class="overview">
      <section>
        <h3 class="section-title">Current spec <a class="small" href="#/job/${c.id}/decisions">all decisions</a></h3>
        ${s.current.length?a`<dl class="spec">${s.current.map(e=>a`<dt>${e.topic||"Decision"}</dt><dd dir="auto">${e.text}</dd>`)}</dl>`:a`<p class="empty">No decisions yet. Record them as they are made, or ask the assistant to read an email.</p>`}
      </section>
      <section>
        <h3 class="section-title">Open flags <a class="small" href="#/job/${c.id}/flags">manage</a></h3>
        ${s.openFlags.length?a`<ul class="items compact">${s.openFlags.map(e=>a`<li class="item"><span class="pill ${e.kind==="blocker"?"red":"amber"}" title="${e.kind}">${w(e.kind)}</span> <span dir="auto">${e.text}</span></li>`)}</ul>`:a`<p class="empty">None.</p>`}
      </section>
      <section>
        <h3 class="section-title">Rules that apply <a class="small" href="#/job/${c.id}/rules">${o.rules.length}</a></h3>
        <ul class="items compact">${o.rules.filter(e=>e.scope!=="global").slice(0,6).map(e=>a`<li class="item"><span class="chip cat-${e.category}">${e.category}</span> <span dir="auto">${e.text}</span></li>`)}</ul>
      </section>
    </div>`}function ce(i,o){const s=o.job,c=t=>i.querySelectorAll(t),e=(t,n)=>c(t).forEach(u=>u.onclick=l=>{l.preventDefault(),n(u,l)});e('[data-action="ask"]',()=>E.openForJob(s.id)),e("[data-confirm-job]",()=>p("confirm_items",{items:q(o).map(({table:t,id:n})=>({table:t,id:n}))})),W(i,o),e("[data-quick]",t=>p("quick_action",{job_id:s.id,action_id:t.dataset.quick})),e('[data-action="edit"]',()=>I(s)),e('[data-action="link-to"]',()=>Z(s)),e('[data-action="type"]',()=>H(s)),e('[data-action="release"]',async()=>{const t=await $({title:`Release ${s.code}?`,tone:"red",confirmLabel:"Release",body:a`<p>This marks the job as released to the client or the printer. It is recorded in the journal.</p>`,fields:[{name:"approval_code",label:"Approval code (if any)",value:s.approval_code}]});t&&await p("release_job",{job_id:s.id,approval_code:t.approval_code||void 0},{confirmed:!0})}),e('[data-action="new-map"]',()=>X(s.id)),e('[data-action="folders"]',()=>p("create_job_folders",{job_id:s.id})),e('[data-action="pick-folder"]',async()=>{const[t]=await z({label:"Job folder",what:"folder",start:s.folder_path,job_id:s.id});t&&await p("update_job",{job_id:s.id,folder_path:t}).catch(()=>{})}),U(i.querySelector(`[data-filing="${s.id}"]`),s.id,{limit:6}),Y(i.querySelector(`[data-key-files="${s.id}"]`),s.id,{onPapers:()=>f()}),V(i.querySelector(`[data-expenses="${s.id}"]`),s.id,{onChange:()=>f()}),te(i.querySelector(`[data-updates="${s.id}"]`),s.id,()=>f()),e('[data-action="reveal"]',async()=>{const t=await b("POST",`/api/jobs/${s.id}/reveal`);t.note&&k(t.note)}),e('[data-action="reveal-file"]',async t=>{const n=await b("POST",`/api/files/${t.dataset.id}/reveal`);n.note&&k(n.note)}),e('[data-action="unlink"]',t=>p("link_files",{file_ids:[Number(t.dataset.id)],job_id:null})),e('[data-action="retire"]',async t=>{const n=await $({title:"Cross out this decision?",fields:[{name:"note",label:"Why (optional)"}],confirmLabel:"Cross out"});n&&await p("retire_decision",{decision_id:Number(t.dataset.id),note:n.note})}),e('[data-action="delete"]',t=>p("delete_record",{table:t.dataset.table,id:Number(t.dataset.id)})),e('[data-action="close-flag"]',async t=>{const n=await $({title:"Close flag",fields:[{name:"resolution",label:"How was it resolved?",required:!0,placeholder:"e.g. Checked against the Saudi SmPC, values updated"}],confirmLabel:"Close flag"});n&&await p("close_flag",{flag_id:Number(t.dataset.id),resolution:n.resolution})}),e('[data-action="waive"]',async t=>{const n=o.flags.find(l=>l.id===Number(t.dataset.id)),u=await $({title:"Waive this flag?",tone:"red",confirmLabel:"Waive flag",body:a`<p dir="auto">"${n.text}"</p><p class="muted small">The job can then be released with this issue unresolved. Your reason is kept on record.</p>`,fields:[{name:"reason",label:"Reason",type:"textarea",required:!0,minlength:4}]});u&&await p("waive_flag",{flag_id:n.id,reason:u.reason},{confirmed:!0})}),e('[data-action="reopen"]',t=>p("reopen_flag",{flag_id:Number(t.dataset.id)})),e('[data-action="undo"]',t=>D(Number(t.dataset.id))),e('[data-action="query"]',t=>p("set_review_status",{item_id:Number(t.dataset.id),status:t.dataset.status==="query"?"open":"query"},{quiet:!0})),c('[data-action="tick"]').forEach(t=>t.onchange=()=>p("set_review_status",{item_id:Number(t.dataset.id),status:t.checked?"done":"open"},{quiet:!0})),c("[data-rf]").forEach(t=>t.onclick=()=>{m=t.dataset.rf,N(i),renderJob(i,[String(s.id),"review"])});const r=(t,n)=>c(`[data-form="${t}"]`).forEach(u=>u.onsubmit=async l=>{l.preventDefault(),await n(Object.fromEntries(new FormData(u)))});r("decision",t=>p("add_decision",{job_id:s.id,text:t.text,topic:t.topic,source:t.source,supersedes:t.supersedes?[Number(t.supersedes)]:[]})),r("flag",t=>p("add_flag",{job_id:s.id,text:t.text,kind:t.kind})),r("review",t=>p("add_review_items",{job_id:s.id,items:[{text:t.text,page:t.page?Number(t.page):void 0}]})),r("rule",t=>p("add_rule",{scope:t.scope,scope_id:t.scope==="job"?s.id:t.scope==="brand"?s.brand_id:t.scope==="client"?s.client_id:void 0,text:t.text,category:t.category}));const d=i.querySelector("[data-filesearch]");if(d){let t;d.oninput=()=>{clearTimeout(t),t=setTimeout(async()=>{const n=i.querySelector("[data-fileresults]");if(d.value.trim().length<2){n.innerHTML="";return}const u=await b("GET",`/api/files?q=${encodeURIComponent(d.value.trim())}&limit=20`);n.innerHTML=a`<ul class="items files search-results">${u.files.filter(l=>l.job_id!==s.id).map(l=>a`<li class="item"><div class="item-main"><span class="file-name" dir="auto">${l.name}</span><div class="item-meta"><span dir="auto">${l.rel}</span>${l.job_code?a`<span>linked to ${l.job_code}</span>`:""}</div></div><div class="item-actions"><button class="btn small" data-link="${l.id}">Link here</button></div></li>`)}</ul>`.toString(),n.querySelectorAll("[data-link]").forEach(l=>l.onclick=()=>p("link_files",{file_ids:[Number(l.dataset.link)],job_id:s.id}))},200)}}}function de(i){const o=R.boot?.settings||{},s=o.quick_actions||[],c=new Map((o.people||[]).map(d=>[d.id,d])),e=new Map((o.stages||[]).map(d=>[d.id,d.label])),r=d=>{const t=c.get(d.who),n=t?t.id==="me"?"then it is on you":t.id==="client"?`then it waits on ${i.client_name}`:`then it waits on ${t.name}${t.org?` · ${t.org}`:""}`:"";return[d.stage==="same"?"":`Moves to ${e.get(d.stage)||d.stage}`,n].filter(Boolean).join(", ")};return a`<div class="quick-bar" role="toolbar" aria-label="Quick actions">
    <span class="qb-label">Quick actions</span>
    <div class="qb-buttons">${s.length?s.map(d=>a`<button class="qb" data-quick="${d.id}" title="${r(d)}" dir="auto">${d.label}</button>`):a`<span class="muted small">None yet.</span>`}</div>
    <a class="link small qb-edit" href="#/settings/quick">Customize</a>
  </div>`}
