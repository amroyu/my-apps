import{api as h,html as s,raw as v,state as g,rerenderCurrent as y,whoChip as R,dueButton as A,fmtDate as w,fmtWhen as f,fmtSize as F,statusButton as S,run as p,dialog as m,toast as k,undoJournal as D,unconfirmedBadge as $,tierDot as P,flagLabel as _,tagChips as T,fmtMoney as j,marginOf as x,marginTone as O,PAPERS as q,paperLink as E}from"../app.js";import*as L from"./assistant.js";import{checkTab as M,wireCheck as B}from"../check.js";import{filingSlot as W,wireFiling as J}from"../filing.js";import{choosePlaces as Q}from"../picker.js";import{keyFilesSlot as I,wireKeyFiles as U}from"../keyfiles.js";import{newMap as H}from"./maps.js";import{updatesLog as z,wireUpdates as G}from"../updates.js";const Y=[["overview","Overview"],["decisions","Decisions"],["flags","Flags"],["review","Review"],["files","Files"],["check","Release check"],["rules","Rules"],["activity","Activity"]],K=["compliance","brand","naming","style","process"];let b="open";export async function renderJob(o,[l,a="overview"]){const c=await h("GET",`/api/jobs/${l}`),e=c.job,r=c.flags.filter(n=>n.status==="open"),d=c.decisions.filter(n=>n.status==="current"),t=c.decisions.filter(n=>n.status!=="current"),i=c.review.filter(n=>n.status!=="done"),u={decisions:d.length,flags:r.length,review:i.length,files:c.families.length,rules:c.rules.length};o.innerHTML=s`
  <div class="page job">
    <header class="job-head">
      <div class="crumbs"><a href="#/today">Jobs</a><span>/</span><span>${e.client_name}</span><span>/</span><span>${e.brand_name}</span></div>
      <div class="job-title-row">
        <div>
          <h1 dir="auto">${e.title}</h1>
          <div class="job-meta">
            <span class="code-hint" title="File code: client + brand + material. Files whose names carry it are linked to this job.">File code ${e.code}</span>
            ${S(e)}
            <span class="chip ghost">${e.market}</span>
            ${e.approval_code?s`<span class="chip ghost" title="Approval code">${e.approval_code}</span>`:""}
            <span class="meta-who">Responsible ${R(e)}</span> <span class="meta-who">Due ${A(e)}</span>
            ${$(e,"jobs")}
          </div>
        </div>
        <div class="job-actions">
          <button class="btn ghost" data-action="ask">Ask about this job</button>
          <button class="btn ghost" data-action="edit">Edit</button>
        </div>
      </div>
      ${T(e.tags)}
      <section class="job-updates"><h3>Updates</h3>${z(e.id,c.updates)}</section>
      <section class="job-updates job-key-files">${I(e.id)}</section>
      <p class="job-maps small"><span class="muted">Mind maps</span> ${c.maps.map(n=>s`<a class="chip job-chip" href="#/map/${n.id}" dir="auto">${n.title}</a> `)}<button class="link" data-action="new-map">+ New</button></p>
      ${e.waiting_on?s`<p class="waiting" dir="auto">Waiting on ${e.waiting_on}</p>`:""}
    </header>
    ${X(c)}
    ${te(e)}

    <div class="job-layout">
      <div class="job-main">
        <nav class="tabs" role="tablist">${Y.map(([n,N])=>s`<a role="tab" href="#/job/${e.id}/${n}" class="${a===n?"on":""}" aria-selected="${a===n}">${N}${u[n]?s`<em>${u[n]}</em>`:""}</a>`)}</nav>
        <div class="tab-body">${ee(a,c,{openFlags:r,current:d,past:t,openReview:i})}</div>
      </div>
      <aside class="job-side">
        ${Z(c)}
        ${V(e)}
        <section class="side-card">
          <h3>Folder</h3>
          ${e.folder_path?s`<p class="path" dir="auto">${e.folder_path.split("/").slice(-3).join(" / ")}</p><button class="btn small ghost" data-action="reveal">Show in Finder</button> <button class="btn small ghost" data-action="pick-folder">Change…</button>`:s`<p class="muted">No job folder yet. Pick this job’s Dropbox folder, or let Diwan create one.</p><button class="btn small" data-action="pick-folder">Pick folder…</button> <button class="btn small ghost" data-action="folders">Create job folders</button>`}
          ${W(e.id)}
        </section>
        <section class="side-card">
          <h3>File name for this job</h3>
          <p class="mono small" title="Diwan naming system">${c.suggested_name}</p>
          <p class="muted small">Code, market, title, version. The approval code is added once approved.</p>
        </section>
        ${e.notes?s`<section class="side-card"><h3>Notes</h3><p dir="auto" class="small">${e.notes}</p></section>`:""}
      </aside>
    </div>
  </div>`.toString(),ae(o,c)}function V(o){const l=x(o),a=[["Account",o.account||o.company||o.client_name],o.client_contact?["Client",o.client_contact]:null,o.quote_no?["Quotation",o.quote_no]:null,o.price!=null?["Price",j(o.price,o.currency)]:null,o.cost!=null?["Cost",j(o.cost,o.currency)]:null].filter(Boolean);return s`<section class="side-card money">
    <h3>Account and quotation</h3>
    <dl class="kv">${a.map(([c,e])=>s`<dt>${c}</dt><dd dir="auto">${e}</dd>`)}${l!=null?s`<dt>Margin</dt><dd><span class="margin m-${O(l)}">${l}%</span></dd>`:""}</dl>
    ${q.some(([c])=>o[c])?s`<div class="papers">${q.map(([c,e])=>E(o,c,e,"btn small ghost"))}</div>`:s`<p class="muted small">No quotation, invoice or PO linked.</p>`}
    <button class="btn small ghost" data-action="edit">Edit</button>
  </section>`}function C(o){const l=o.job;return[...l.confirmed?[]:[{table:"jobs",id:l.id,kind:"Job",text:`${l.title}, ${l.brand_name}${l.due_date?`, due ${w(l.due_date)}`:""}`}],...o.decisions.filter(a=>!a.confirmed).map(a=>({table:"decisions",id:a.id,kind:a.topic||"Decision",text:a.text})),...o.flags.filter(a=>!a.confirmed).map(a=>({table:"flags",id:a.id,kind:"Flag",text:a.text}))]}function X(o){const l=C(o);return l.length?s`<details class="confirm-bar"><summary><span>${l.length} thing${l.length===1?"":"s"} on this job to confirm</span><button type="button" class="btn small" data-confirm-job>All right</button></summary>
    <ul class="items compact">${l.map(a=>s`<li class="item"><div class="item-main"><span class="topic">${a.kind}</span> <span dir="auto">${a.text}</span></div><div class="item-actions"><button type="button" class="btn small" data-action="confirm-one" data-table="${a.table}" data-id="${a.id}">Right</button></div></li>`)}</ul></details>`:""}function Z(o){const l=o.job;if(l.status==="released")return s`<section class="side-card release ok"><h3>Released</h3><p class="small">${l.approval_code?`Approval code ${l.approval_code}`:"No approval code recorded."}</p></section>`;const a=o.release;return s`<section class="side-card release ${a.clear?"ok":"blocked"}">
    <h3>${a.clear?"Clear to release":"Not ready to release"}</h3>
    ${a.clear?s`<p class="small">No open flags and no open review comments.</p>`:s`<ul class="small">
      ${a.flags.length?s`<li><a href="#/job/${l.id}/flags">${a.flags.length} open flag${a.flags.length===1?"":"s"}</a></li>`:""}
      ${a.openReview?s`<li><a href="#/job/${l.id}/review">${a.openReview} review comment${a.openReview===1?"":"s"} not done</a></li>`:""}
    </ul>`}
    <p class="small"><a href="#/job/${l.id}/check">Check the PDF first</a></p>
    <button class="btn ${a.clear?"danger":"ghost"} small" data-action="release" ${a.clear?"":v('disabled title="Close or waive the flags first"')}>Release…</button>
  </section>`}function ee(o,l,a){const c=l.job;if(o==="decisions")return s`
    <form class="inline-form" data-form="decision">
      <input name="topic" placeholder="Topic (e.g. Print spec)" class="w-sm" dir="auto">
      <input name="text" placeholder="What was decided" required dir="auto" class="grow">
      <input name="source" placeholder="Who asked, where" class="w-md" dir="auto">
      ${a.current.length?s`<select name="supersedes" class="w-md"><option value="">Replaces nothing</option>${a.current.map(e=>s`<option value="${e.id}">Replaces: ${e.topic||e.text.slice(0,40)}</option>`)}</select>`:""}
      <button class="btn primary">Record</button>
    </form>
    <h3 class="section-title">Current spec</h3>
    ${a.current.length?s`<ul class="items">${a.current.map(e=>s`<li class="item">
      <div class="item-main"><span class="topic">${e.topic}</span><span dir="auto">${e.text}</span>
        <div class="item-meta">${e.source?s`<span dir="auto">${e.source}</span>`:""}${e.decided_on?s`<span>${w(e.decided_on)}</span>`:""} ${$(e,"decisions")}</div></div>
      <div class="item-actions"><button class="link" data-action="retire" data-id="${e.id}">Cross out</button><button class="link danger" data-action="delete" data-table="decisions" data-id="${e.id}">Delete</button></div>
    </li>`)}</ul>`:s`<p class="empty">No decisions recorded yet.</p>`}
    ${a.past.length?s`<h3 class="section-title">Replaced or crossed out</h3><ul class="items past">${a.past.map(e=>s`<li class="item"><div class="item-main"><span class="topic">${e.topic}</span><s dir="auto">${e.text}</s>
      <div class="item-meta">${e.superseded_by?s`<span>Replaced by a later decision</span>`:""}${e.retire_note?s`<span dir="auto">${e.retire_note}</span>`:""}</div></div></li>`)}</ul>`:""}`;if(o==="flags")return s`
    <form class="inline-form" data-form="flag">
      <input name="text" placeholder="What must be checked or fixed before release" required class="grow" dir="auto">
      <select name="kind" class="w-sm"><option value="blocker">Blocker</option><option value="check">Check</option></select>
      <button class="btn primary">Raise flag</button>
    </form>
    ${a.openFlags.length?s`<ul class="items">${a.openFlags.map(e=>s`<li class="item flag-${e.kind}">
      <div class="item-main"><span class="pill ${e.kind==="blocker"?"red":"amber"}" title="${e.kind}">${_(e.kind)}</span> <span dir="auto">${e.text}</span>
        <div class="item-meta">${e.source?s`<span dir="auto">${e.source}</span>`:""} ${$(e,"flags")}</div></div>
      <div class="item-actions"><button class="btn small" data-action="close-flag" data-id="${e.id}">Close</button><button class="link danger" data-action="waive" data-id="${e.id}">Waive…</button><button class="link" data-action="delete" data-table="flags" data-id="${e.id}">Delete</button></div>
    </li>`)}</ul>`:s`<p class="empty">No open flags.</p>`}
    ${l.flags.some(e=>e.status!=="open")?s`<h3 class="section-title">Closed and waived</h3><ul class="items past">${l.flags.filter(e=>e.status!=="open").map(e=>s`<li class="item">
      <div class="item-main"><span class="pill ${e.status==="waived"?"red":"green"}">${e.status}</span> <s dir="auto">${e.text}</s><div class="item-meta"><span dir="auto">${e.resolution}</span></div></div>
      <div class="item-actions"><button class="link" data-action="reopen" data-id="${e.id}">Reopen</button></div></li>`)}</ul>`:""}`;if(o==="review"){const e=b==="open"?a.openReview:l.review,r=new Map;for(const d of e){const t=d.intake_title||"Added by hand";r.has(t)||r.set(t,[]),r.get(t).push(d)}return s`
    <div class="toolbar">
      <div class="seg"><button class="${b==="open"?"on":""}" data-rf="open">Open (${a.openReview.length})</button><button class="${b==="all"?"on":""}" data-rf="all">All (${l.review.length})</button></div>
      <a class="btn ghost small" href="#/intake">Drop a reviewer's PDF</a>
    </div>
    <form class="inline-form" data-form="review"><input name="page" type="number" min="1" placeholder="Page" class="w-xs"><input name="text" placeholder="Add a comment by hand" required class="grow" dir="auto"><button class="btn">Add</button></form>
    ${e.length?s`${[...r].map(([d,t])=>s`<h3 class="section-title" dir="auto">${d}</h3><ul class="items checklist">${t.map(i=>s`<li class="item ${i.status}">
      <label class="check"><input type="checkbox" data-action="tick" data-id="${i.id}" ${i.status==="done"?v("checked"):""}><span></span></label>
      <div class="item-main"><div class="item-meta">${i.page?s`<span>p.${i.page}</span>`:""}${i.author?s`<span dir="auto">${i.author}</span>`:""}${i.status==="query"?s`<span class="pill amber">query for client</span>`:""}</div>
        <span dir="auto">${i.text}</span>${i.quoted&&!i.text.includes(i.quoted)?s`<q dir="auto">${i.quoted}</q>`:""}${i.note?s`<div class="item-meta"><span dir="auto">${i.note}</span></div>`:""}</div>
      <div class="item-actions"><button class="link" data-action="query" data-id="${i.id}" data-status="${i.status}">${i.status==="query"?"Not a query":"Query"}</button></div>
    </li>`)}</ul>`)}`:s`<p class="empty">${b==="open"?"No open review comments.":"No review comments yet."}</p>`}`}if(o==="files")return s`
    <div class="toolbar"><input class="search" type="search" placeholder="Find files to link to this job" data-filesearch dir="auto"><span class="muted small">Files are never moved; linking only tells Diwan they belong here.</span></div>
    <div data-fileresults></div>
    ${l.families.length?s`<ul class="items files">${l.families.map(e=>s`<li class="item">
      <div class="item-main"><span class="file-name" dir="auto">${e.latest.name}</span>${e.latest.version?s` <span class="pill">V${e.latest.version}</span>`:""}<span class="pill green">latest</span>
        <div class="item-meta"><span dir="auto">${e.latest.dir==="."?"":e.latest.dir}</span><span>${f(e.latest.mtime)}</span><span>${F(e.latest.size)}</span>${e.older.length?s`<span>${e.older.length} older version${e.older.length===1?"":"s"}</span>`:""}</div>
        ${e.older.length?s`<details><summary>Older versions</summary><ul>${e.older.map(r=>s`<li class="small" dir="auto">${r.name} · ${f(r.mtime)}</li>`)}</ul></details>`:""}</div>
      <div class="item-actions"><button class="link" data-action="reveal-file" data-id="${e.latest.id}">Show</button><button class="link" data-action="unlink" data-id="${e.latest.id}">Unlink</button></div>
    </li>`)}</ul>`:s`<p class="empty">No files linked yet. Files whose names carry ${c.code} are linked automatically.</p>`}`;if(o==="check")return M(l);if(o==="rules"){const e=new Map;for(const r of l.rules)e.has(r.scope_label)||e.set(r.scope_label,[]),e.get(r.scope_label).push(r);return s`
    <form class="inline-form" data-form="rule">
      <select name="scope" class="w-md"><option value="job">This job only</option><option value="brand">All ${c.brand_name} work</option><option value="client">All ${c.client_name} work</option><option value="global">All work</option></select>
      <input name="text" placeholder="A rule to apply every time" required class="grow" dir="auto">
      <select name="category" class="w-sm">${K.map(r=>s`<option>${r}</option>`)}</select>
      <button class="btn primary">Add rule</button>
    </form>
    ${[...e].map(([r,d])=>s`<h3 class="section-title">${r}</h3><ul class="items">${d.map(t=>s`<li class="item"><div class="item-main"><span class="chip cat-${t.category}">${t.category}</span> <span dir="auto">${t.text}</span> ${$(t,"rules")}</div></li>`)}</ul>`)}`}return o==="activity"?l.activity.length?s`<ul class="items journal">${l.activity.map(e=>s`<li class="item ${e.undone_at?"undone":""}">
    <div class="item-main">${P(e.tier)} <span dir="auto">${e.summary}</span><div class="item-meta"><span>${e.actor==="assistant"?"Assistant, approved by you":e.actor==="diwan"?"Diwan":"You"}</span><span>${f(e.at)}</span>${e.undone_at?s`<span>undone</span>`:""}</div></div>
    <div class="item-actions">${!e.undone_at&&e.capability!=="undo"&&e.capability!=="seed"?s`<button class="link" data-action="undo" data-id="${e.id}">Undo</button>`:""}</div></li>`)}</ul>`:s`<p class="empty">Nothing has happened on this job in Diwan yet.</p>`:s`
    <div class="overview">
      <section>
        <h3 class="section-title">Current spec <a class="small" href="#/job/${c.id}/decisions">all decisions</a></h3>
        ${a.current.length?s`<dl class="spec">${a.current.map(e=>s`<dt>${e.topic||"Decision"}</dt><dd dir="auto">${e.text}</dd>`)}</dl>`:s`<p class="empty">No decisions yet. Record them as they are made, or ask the assistant to read an email.</p>`}
      </section>
      <section>
        <h3 class="section-title">Open flags <a class="small" href="#/job/${c.id}/flags">manage</a></h3>
        ${a.openFlags.length?s`<ul class="items compact">${a.openFlags.map(e=>s`<li class="item"><span class="pill ${e.kind==="blocker"?"red":"amber"}" title="${e.kind}">${_(e.kind)}</span> <span dir="auto">${e.text}</span></li>`)}</ul>`:s`<p class="empty">None.</p>`}
      </section>
      <section>
        <h3 class="section-title">Rules that apply <a class="small" href="#/job/${c.id}/rules">${l.rules.length}</a></h3>
        <ul class="items compact">${l.rules.filter(e=>e.scope!=="global").slice(0,6).map(e=>s`<li class="item"><span class="chip cat-${e.category}">${e.category}</span> <span dir="auto">${e.text}</span></li>`)}</ul>
      </section>
    </div>`}function ae(o,l){const a=l.job,c=t=>o.querySelectorAll(t),e=(t,i)=>c(t).forEach(u=>u.onclick=n=>{n.preventDefault(),i(u,n)});e('[data-action="ask"]',()=>L.openForJob(a.id)),e("[data-confirm-job]",()=>p("confirm_items",{items:C(l).map(({table:t,id:i})=>({table:t,id:i}))})),B(o,l),e("[data-quick]",t=>p("quick_action",{job_id:a.id,action_id:t.dataset.quick})),e('[data-action="edit"]',async()=>{const t=Object.entries(g.boot.statuses).filter(([u])=>u!=="released"),i=await m({title:`Edit ${a.code}`,fields:[{name:"title",label:"Title",value:a.title,required:!0},{name:"tags",label:"Tags",type:"tags",value:a.tags},{name:"account",label:"Account",value:a.account||a.company,placeholder:`Pick or type, e.g. ${a.client_name}`,list:"accounts"},{name:"client_contact",label:"Client",value:a.client_contact,placeholder:"Pick or type the client’s name",list:"clients"},{name:"status",label:"Status",type:"select",options:s`${t.map(([u,n])=>s`<option value="${u}" ${u===a.status?v("selected"):""}>${n}</option>`)}`},{name:"due_date",label:"Due date",type:"date",value:a.due_date||""},{name:"waiting_on",label:"Waiting on",value:a.waiting_on,placeholder:"e.g. Client approval of the cover"},{name:"code",label:"Job code",value:a.code,hint:"Client + brand + material, e.g. CLIPRODRO"},{name:"aliases",label:"Other codes used in file names",value:a.aliases,hint:"Separated by spaces. Diwan links files that carry them."},{name:"market",label:"Market",value:a.market},{name:"approval_code",label:"Approval code",value:a.approval_code},{name:"quote_no",label:"Quotation no.",value:a.quote_no},{name:"price",label:"Price",type:"number",value:a.price??""},{name:"cost",label:"Cost",type:"number",value:a.cost??"",hint:"The margin is worked out from price and cost."},{name:"currency",label:"Currency",value:a.currency,placeholder:"EGP"},{name:"quote_url",label:"Quotation link",value:a.quote_url,placeholder:"https://… or a file path"},{name:"invoice_url",label:"Invoice link",value:a.invoice_url,placeholder:"https://… or a file path"},{name:"po_url",label:"PO link",value:a.po_url,placeholder:"https://… or a file path"},{name:"notes",label:"Quick action notes",type:"textarea",value:a.notes,hint:"Lines your quick actions wrote. Your own updates are in Updates."}]});i&&await p("update_job",{job_id:a.id,...i,due_date:i.due_date||null,price:i.price===""?null:i.price,cost:i.cost===""?null:i.cost})}),e('[data-action="release"]',async()=>{const t=await m({title:`Release ${a.code}?`,tone:"red",confirmLabel:"Release",body:s`<p>This marks the job as released to the client or the printer. It is recorded in the journal.</p>`,fields:[{name:"approval_code",label:"Approval code (if any)",value:a.approval_code}]});t&&await p("release_job",{job_id:a.id,approval_code:t.approval_code||void 0},{confirmed:!0})}),e('[data-action="new-map"]',()=>H(a.id)),e('[data-action="folders"]',()=>p("create_job_folders",{job_id:a.id})),e('[data-action="pick-folder"]',async()=>{const[t]=await Q({label:"Job folder",what:"folder",start:a.folder_path,job_id:a.id});t&&await p("update_job",{job_id:a.id,folder_path:t}).catch(()=>{})}),J(o.querySelector(`[data-filing="${a.id}"]`),a.id,{limit:6}),U(o.querySelector(`[data-key-files="${a.id}"]`),a.id,{onPapers:()=>y()}),G(o.querySelector(`[data-updates="${a.id}"]`),a.id,()=>y()),e('[data-action="reveal"]',async()=>{const t=await h("POST",`/api/jobs/${a.id}/reveal`);t.note&&k(t.note)}),e('[data-action="reveal-file"]',async t=>{const i=await h("POST",`/api/files/${t.dataset.id}/reveal`);i.note&&k(i.note)}),e('[data-action="unlink"]',t=>p("link_files",{file_ids:[Number(t.dataset.id)],job_id:null})),e('[data-action="retire"]',async t=>{const i=await m({title:"Cross out this decision?",fields:[{name:"note",label:"Why (optional)"}],confirmLabel:"Cross out"});i&&await p("retire_decision",{decision_id:Number(t.dataset.id),note:i.note})}),e('[data-action="delete"]',t=>p("delete_record",{table:t.dataset.table,id:Number(t.dataset.id)})),e('[data-action="close-flag"]',async t=>{const i=await m({title:"Close flag",fields:[{name:"resolution",label:"How was it resolved?",required:!0,placeholder:"e.g. Checked against the Saudi SmPC, values updated"}],confirmLabel:"Close flag"});i&&await p("close_flag",{flag_id:Number(t.dataset.id),resolution:i.resolution})}),e('[data-action="waive"]',async t=>{const i=l.flags.find(n=>n.id===Number(t.dataset.id)),u=await m({title:"Waive this flag?",tone:"red",confirmLabel:"Waive flag",body:s`<p dir="auto">"${i.text}"</p><p class="muted small">The job can then be released with this issue unresolved. Your reason is kept on record.</p>`,fields:[{name:"reason",label:"Reason",type:"textarea",required:!0,minlength:4}]});u&&await p("waive_flag",{flag_id:i.id,reason:u.reason},{confirmed:!0})}),e('[data-action="reopen"]',t=>p("reopen_flag",{flag_id:Number(t.dataset.id)})),e('[data-action="undo"]',t=>D(Number(t.dataset.id))),e('[data-action="query"]',t=>p("set_review_status",{item_id:Number(t.dataset.id),status:t.dataset.status==="query"?"open":"query"},{quiet:!0})),c('[data-action="tick"]').forEach(t=>t.onchange=()=>p("set_review_status",{item_id:Number(t.dataset.id),status:t.checked?"done":"open"},{quiet:!0})),c("[data-rf]").forEach(t=>t.onclick=()=>{b=t.dataset.rf,renderJob(o,[String(a.id),"review"])});const r=(t,i)=>c(`[data-form="${t}"]`).forEach(u=>u.onsubmit=async n=>{n.preventDefault(),await i(Object.fromEntries(new FormData(u)))});r("decision",t=>p("add_decision",{job_id:a.id,text:t.text,topic:t.topic,source:t.source,supersedes:t.supersedes?[Number(t.supersedes)]:[]})),r("flag",t=>p("add_flag",{job_id:a.id,text:t.text,kind:t.kind})),r("review",t=>p("add_review_items",{job_id:a.id,items:[{text:t.text,page:t.page?Number(t.page):void 0}]})),r("rule",t=>p("add_rule",{scope:t.scope,scope_id:t.scope==="job"?a.id:t.scope==="brand"?a.brand_id:t.scope==="client"?a.client_id:void 0,text:t.text,category:t.category}));const d=o.querySelector("[data-filesearch]");if(d){let t;d.oninput=()=>{clearTimeout(t),t=setTimeout(async()=>{const i=o.querySelector("[data-fileresults]");if(d.value.trim().length<2){i.innerHTML="";return}const u=await h("GET",`/api/files?q=${encodeURIComponent(d.value.trim())}&limit=20`);i.innerHTML=s`<ul class="items files search-results">${u.files.filter(n=>n.job_id!==a.id).map(n=>s`<li class="item"><div class="item-main"><span class="file-name" dir="auto">${n.name}</span><div class="item-meta"><span dir="auto">${n.rel}</span>${n.job_code?s`<span>linked to ${n.job_code}</span>`:""}</div></div><div class="item-actions"><button class="btn small" data-link="${n.id}">Link here</button></div></li>`)}</ul>`.toString(),i.querySelectorAll("[data-link]").forEach(n=>n.onclick=()=>p("link_files",{file_ids:[Number(n.dataset.link)],job_id:a.id}))},200)}}}function te(o){const l=g.boot?.settings||{},a=l.quick_actions||[],c=new Map((l.people||[]).map(d=>[d.id,d])),e=new Map((l.stages||[]).map(d=>[d.id,d.label])),r=d=>{const t=c.get(d.who),i=t?t.id==="me"?"then it is on you":t.id==="client"?`then it waits on ${o.client_name}`:`then it waits on ${t.name}${t.org?` · ${t.org}`:""}`:"";return[d.stage==="same"?"":`Moves to ${e.get(d.stage)||d.stage}`,i].filter(Boolean).join(", ")};return s`<div class="quick-bar" role="toolbar" aria-label="Quick actions">
    <span class="qb-label">Quick actions</span>
    <div class="qb-buttons">${a.length?a.map(d=>s`<button class="qb" data-quick="${d.id}" title="${r(d)}" dir="auto">${d.label}</button>`):s`<span class="muted small">None yet.</span>`}</div>
    <a class="link small qb-edit" href="#/settings/quick">Customize</a>
  </div>`}
