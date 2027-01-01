import{api as h,html as n,raw as m,toast as d,dialog as k,fmtWhen as $,fmtSize as T,rerenderCurrent as y,refreshBoot as D}from"../app.js";import{choosePlaces as A}from"../picker.js";export async function renderSettings(t,[l]=[]){const e=await h("GET","/api/settings"),s=e.providers.find(a=>a.id===e.provider);t.innerHTML=n`
  <div class="page settings">
    <header class="page-head"><div><h1>Settings</h1></div></header>

    <section class="panel mac-only">
      <h2>Assistant model</h2>
      ${e.ai_shared?n`<p class="muted">Set once for all your apps: <strong>${s.label}</strong>, ${s.models.find(a=>a.id===s.model)?.label||s.model}.</p>
      ${s.notice?n`<p class="notice" dir="auto">${s.notice}</p>`:""}
      <div class="row"><a class="btn" href="http://127.0.0.1:4400/ai" target="_top">Change it in Bawaba</a><button class="btn ghost" data-action="test">Test connection</button></div>`:n`
      <p class="muted">Diwan's assistant uses your own API key, kept in the ${e.key_store}. API use is billed by the provider, separately from any chat subscription.</p>
      <div class="seg provider-seg">${e.providers.map(a=>n`<button class="${a.id===e.provider?"on":""}" data-provider="${a.id}">${a.label}</button>`)}</div>
      ${s.notice?n`<p class="notice" dir="auto">${s.notice}</p>`:""}
      <div class="row">
        <span>${s.label} key: ${e.api_keys[s.id]?n`<span class="mono">${e.api_keys[s.id]}</span>`:n`<strong>not set</strong>`}</span>
        ${e.api_keys[s.id]?n`<button class="btn small" data-action="test">Test connection</button><button class="link danger" data-action="remove-key">Remove</button>`:n`<span class="muted small">Get one at ${s.console}</span>`}
      </div>
      <form class="inline-form" data-form="key"><input name="key" type="password" placeholder="${s.keyHint}" autocomplete="off" class="grow" required><button class="btn primary">${e.api_keys[s.id]?"Replace key":"Save key"}</button></form>
      <label class="field"><span>Model</span><select data-model>${s.models.map(a=>n`<option value="${a.id}" ${a.id===s.model?m("selected"):""}>${a.label}</option>`)}</select></label>
`}
    </section>

    <section class="panel mac-only">
      <h2>Work folders</h2>
      <p class="muted">Diwan indexes these folders read-only. The first one is where new job folders are created.</p>
      <ul class="items">${e.roots.map((a,o)=>n`<li class="item"><div class="item-main"><span class="mono" dir="auto">${a.path}</span><div class="item-meta">${o===0?n`<span>main work folder</span>`:""}${a.exists?"":n`<span class="pill red">not found</span>`}</div></div>
        <div class="item-actions">${o>0?n`<button class="link" data-main="${o}">Make main</button>`:""}${e.roots.length>1?n`<button class="link danger" data-remove-root="${o}">Remove</button>`:""}</div></li>`)}</ul>
      <form class="inline-form" data-form="root"><input name="path" placeholder="~/Documents/00 Work/Agency" class="grow" required dir="auto"><button type="button" class="btn ghost" data-pick-root>Choose…</button><button class="btn">Add folder</button></form>
      <label class="fl-toggle small" style="margin:10px 0 4px"><input type="checkbox" data-name-job-folder ${e.name_with_job_folder?m("checked"):""}> Job names include the job folder’s own letters (CLIENT/PRODUCT/Drop Card/First &amp; Only → ${e.name_with_job_folder,"CLIPRODRO"}_)</label>
      <p class="muted small">${e.scan.last?`Last scan ${$(e.scan.last)}.`:""} <a href="#/files">See the index</a></p>
    </section>

    <section class="panel" id="quick">
      <h2>People and quick actions</h2>
      <p class="muted">Your quick actions are the buttons at the top of every job. Each one moves the job and says who it is on now. The assistant knows them too.</p>
      <h3>People</h3>
      <div class="qa-table" data-people>
        <div class="qa-row qa-headrow"><span>Name</span><span>Works at</span><span>What they do</span><span></span></div>
        ${e.people.map(a=>_(a))}
      </div>
      <button class="link" data-action="add-person">+ Add person</button>
      <p class="muted small">Save after adding someone, then pick them for a quick action.</p>
      <h3>Quick actions</h3>
      <div class="qa-table" data-actions>
        <div class="qa-row qa-headrow act"><span>Button</span><span>Job goes to</span><span>Then it is on</span><span></span></div>
        ${e.quick_actions.map(a=>j(a,e))}
      </div>
      <button class="link" data-action="add-quick">+ Add quick action</button>
      <div class="row end"><button class="btn primary" data-action="save-quick">Save people and actions</button></div>
    </section>

    <section class="panel" id="statuses">
      <h2>Job statuses</h2>
      <p class="muted">Your statuses: Running, Pending, Done, Refused, and any you add. Click the status on any job to pick one. The tab decides where the job sits on the Dashboard: Active, Pending or Finished. Who has the job is separate.</p>
      <div class="qa-table" data-statuses>
        <div class="qa-row act st-row qa-headrow"><span>Status</span><span>Tab</span><span>Color</span><span></span></div>
        ${e.job_statuses.map(a=>C(a,e))}
      </div>
      <button class="link" data-action="add-status">+ Add status</button>
      <div class="row end"><button class="btn primary" data-action="save-statuses">Save statuses</button></div>
    </section>

    <section class="panel">
      <h2>How your work moves</h2>
      <p class="muted">Who does what, in your own words. The assistant follows it when you tell it what happened, for example "the client approved the booth" or "Veeva sent medical changes".</p>
      <label class="field"><span>One step per line</span><textarea rows="8" data-workflow dir="auto">${e.workflow}</textarea></label>
      <div class="row end"><button class="btn primary" data-action="save-workflow">Save</button></div>
    </section>

    <section class="panel mac-only">
      <h2>Masking</h2>
      <p class="muted">Before anything goes to Claude, these names, plus every email address and phone number, are replaced by tokens like [PERSON_1] and put back in the reply.</p>
      <label class="field"><span>Patient and other protected names, one per line</span><textarea rows="5" data-names dir="auto">${e.masking.names.join(`
`)}</textarea></label>
      <label class="toggle"><input type="checkbox" data-doctors ${e.masking.doctors!==!1?m("checked"):""}> Also mask any name after "Dr." or "د."</label>
      <div class="row end"><button class="btn primary" data-action="save-mask">Save masking</button></div>
    </section>

    <section class="panel" id="phone" data-phone-copy hidden></section>

    <section class="panel mac-only" id="deleted">
      <h2>Deleted files</h2>
      <p class="muted small">Files you delete or replace from a job stay here, so Undo can bring them back. Nothing is emptied by itself.</p>
      <div data-kept><p class="muted small">Loading…</p></div>
    </section>
    <section class="panel mac-only" id="backups">
      <h2>Backups</h2>
      <p class="muted">Diwan copies its database once a day and keeps the last 14 copies in its data folder.${e.last_backup?` Last backup ${$(e.last_backup)}.`:""}</p>
      <form class="inline-form" data-form="backup"><input name="dir" value="${e.backup_dir}" placeholder="Also copy to, e.g. /Volumes/Seagate Exp/Diwan backups" class="grow" dir="auto"><button class="btn">Save</button><button type="button" class="btn ghost" data-action="backup-now">Back up now</button></form>
      <div data-backups><p class="muted small">Loading the copies…</p></div>
    </section>

    <section class="panel about mac-only">
      <h2>About</h2>
      <p class="muted small">Diwan ${e.version} · data in <span class="mono">${e.data_dir.replace(/^\/Users\/[^/]+/,"~")}</span> · runs only on this Mac at 127.0.0.1</p>
    </section>
  </div>`.toString();const r=async(a,o)=>{try{await h("POST","/api/settings",a),d(o),await y()}catch(p){d(p.message,null,"error")}},u=t.querySelector('[data-form="key"]');u&&(u.onsubmit=async a=>{a.preventDefault();try{await h("POST","/api/settings/api-key",{key:new FormData(a.target).get("key"),provider:s.id}),d(`${s.label} key saved`),await y()}catch(o){d(o.message,null,"error")}}),t.querySelector('[data-action="test"]')?.addEventListener("click",async a=>{a.target.textContent="Testing…";try{const o=await h("POST","/api/settings/test-key");d(`Connected: ${o.provider}, ${o.model}`)}catch(o){d(o.message,null,"error")}a.target.textContent="Test connection"}),t.querySelector('[data-action="remove-key"]')?.addEventListener("click",async()=>{await h("DELETE",`/api/settings/api-key?provider=${s.id}`),d("Key removed"),y()});const c=t.querySelector("[data-model]");c&&(c.onchange=a=>r({model:a.target.value,model_provider:s.id},"Model saved")),t.querySelectorAll("[data-provider]").forEach(a=>a.onclick=()=>{a.dataset.provider!==e.provider&&r({provider:a.dataset.provider},`The assistant now uses ${e.providers.find(o=>o.id===a.dataset.provider).label}`)});const i=e.roots.map(a=>a.path);t.querySelector("[data-name-job-folder]").onchange=a=>r({name_with_job_folder:a.target.checked},a.target.checked?"Job names include the job folder":"Job names stop at the file type"),t.querySelector('[data-form="root"]').onsubmit=a=>{a.preventDefault(),r({roots:[...i,new FormData(a.target).get("path")]},"Folder added; scanning")},t.querySelector("[data-pick-root]").onclick=async()=>{const[a]=await A({label:"Work folder",what:"folder"});a&&r({roots:[...i,a]},"Folder added; scanning")},t.querySelectorAll("[data-remove-root]").forEach(a=>a.onclick=()=>r({roots:i.filter((o,p)=>p!==Number(a.dataset.removeRoot))},"Folder removed from the index")),t.querySelectorAll("[data-main]").forEach(a=>a.onclick=()=>{const o=Number(a.dataset.main);r({roots:[i[o],...i.filter((p,b)=>b!==o)]},"Main folder changed")}),t.querySelector('[data-action="save-mask"]').onclick=()=>r({masking:{names:t.querySelector("[data-names]").value.split(`
`),doctors:t.querySelector("[data-doctors]").checked}},"Masking saved"),t.querySelector('[data-action="save-workflow"]').onclick=()=>r({workflow:t.querySelector("[data-workflow]").value},"Saved. The assistant follows it from your next message."),O(t,e),B(t,e),l==="statuses"&&setTimeout(()=>t.querySelector("#statuses")?.scrollIntoView({block:"start"}),60),l==="quick"&&setTimeout(()=>t.querySelector("#quick")?.scrollIntoView({block:"start"}),60),g(t),E(t),w(t),l==="phone"&&setTimeout(()=>t.querySelector("#phone")?.scrollIntoView({block:"start"}),160),l==="backups"&&setTimeout(()=>t.querySelector("#backups")?.scrollIntoView({block:"start"}),60),t.querySelector('[data-form="backup"]').onsubmit=a=>{a.preventDefault(),r({backup_dir:new FormData(a.target).get("dir")},"Backup folder saved")},t.querySelector('[data-action="backup-now"]').onclick=async()=>{try{const a=await h("POST","/api/backup");d(a.copied?"Backed up and copied":"Backed up"),y()}catch(a){d(a.message,null,"error")}}}const P={otherPassword:"The copy in your cloud is locked with another password. Type that password, or replace the copy with the records on this Mac.",noKey:"This Mac no longer has the key. Type the password of your iPhone copy again.",newer:"The copy in your cloud was made by a newer Diwan. Update Diwan on this Mac.",badData:"The copy in your cloud looks damaged, so nothing was changed here. Replace it with the records on this Mac."};async function w(t,l=!1){const e=t.querySelector("[data-phone-copy]");let s;try{s=await h("GET","/api/phone-copy")}catch{return}if(s.web){e.hidden=!1,e.innerHTML=n`<h2>This device</h2><p class="muted">The records are locked on this device and in your cloud.${s.kept?" Diwan opens here without asking for its password.":" Diwan asks for its password every time it opens."} You choose the password on your Mac.</p>
      ${s.kept?n`<div class="row end"><button class="btn" data-lock>Lock Diwan now</button></div>`:""}`.toString(),e.querySelector("[data-lock]")?.addEventListener("click",()=>h("POST","/api/phone-copy/lock"));return}const r=!s.on||l||["otherPassword","noKey"].includes(s.problem),u=["otherPassword","noKey"].includes(s.problem);e.hidden=!1,e.innerHTML=n`<h2>iPhone copy</h2>
    <p class="muted">Use Diwan on your iPhone, also when this Mac is off. Your records are locked here with a password only you know, and only the locked copy goes to your own cloud. Your files, the assistant and the pictures in mind maps stay on this Mac.</p>
    ${P[s.problem]?n`<p class="notice">${P[s.problem]}</p>`:s.on?n`<p>${s.at?`On. Last in step ${$(s.at)}.`:"On. The first copy goes out within a minute, while Bawaba is open and logged in to the Cloud."}</p>`:""}
    ${r?n`<form data-form="phone" class="phone-form">
      <label class="field"><span>${u?"Password":l?"New password":"Choose a password"}</span><input name="one" type="password" minlength="10" required autocomplete="new-password" dir="ltr"></label>
      ${u?"":n`<label class="field"><span>The same again</span><input name="two" type="password" minlength="10" required autocomplete="new-password" dir="ltr"></label>
        <p class="muted small">At least 10 characters, different from your cloud login. A few words in a row work well. Nobody can recover it, but you can always choose a new one here: this Mac keeps all your records.</p>`}
      <div class="row end">${l?n`<button type="button" class="btn ghost" data-phone="keep">Cancel</button>`:""}<button class="btn primary">${u?"Unlock":l?"Change the password":"Turn on"}</button></div></form>`:""}
    ${s.on&&!l?n`<div class="row">${r?"":n`<button class="btn" data-phone="change">Change the password</button>`}${["otherPassword","badData"].includes(s.problem)?n`<button class="btn" data-phone="replace">Replace the cloud copy</button>`:""}<button class="link danger" data-phone="off">Turn off</button></div>`:""}`.toString();const c=async(o,p,b)=>{try{await h("POST",`/api/phone-copy/${o}`,p),d(b),await w(t)}catch(q){d(q.message,null,"error")}},i=e.querySelector("form");i&&(i.onsubmit=async o=>{o.preventDefault();const p=new FormData(i);if(!u&&p.get("one")!==p.get("two"))return d("The two passwords are not the same",null,"error");i.querySelector(".primary").disabled=!0,await c("on",{password:p.get("one")},u?"Unlocked":l?"Password changed. Your iPhone will ask for the new one.":"iPhone copy is on");const b=i.querySelector(".primary");b&&(b.disabled=!1)});const a={change:()=>w(t,!0),keep:()=>w(t),replace:async()=>{await k({title:"Replace the cloud copy?",body:n`<p>The records on this Mac go over the copy in your cloud. Changes made on the iPhone that never reached this Mac are lost.</p>`,confirmLabel:"Replace",tone:"red"})&&c("replace",{},"The cloud copy will be replaced within a minute")},off:async()=>{await k({title:"Turn off the iPhone copy?",body:n`<p>The locked copy is removed from your cloud. Your records on this Mac stay as they are. Wait for “In step” on the iPhone first, if you changed something there.</p>`,confirmLabel:"Turn off",tone:"red"})&&c("off",{},"iPhone copy is off")}};e.querySelectorAll("[data-phone]").forEach(o=>o.onclick=a[o.dataset.phone])}const v=t=>new Date(t).toLocaleDateString("en-GB",{weekday:"short",day:"numeric",month:"short",year:"numeric"}),S=t=>new Date(t).toLocaleTimeString("en-GB",{hour:"2-digit",minute:"2-digit"}),L={daily:"","before-restore":"kept before a restore","before-update":"kept before an update","before-phone":"kept before changes from the iPhone"};let M=!1;async function E(t){const l=t.querySelector("[data-kept]");if(!l)return;let e;try{e=await h("GET","/api/kept")}catch(r){l.innerHTML=n`<p class="small error">${r.message}</p>`.toString();return}const s=`${e.files} file${e.files===1?"":"s"}, ${T(e.bytes)}`;l.innerHTML=(e.files?n`<p>${s} <button type="button" class="btn small" data-kept-open>Show in Finder</button> <button type="button" class="btn small ghost" data-kept-empty>Empty…</button></p>`:n`<p class="small muted">Nothing here.</p>`).toString(),l.querySelector("[data-kept-open]")?.addEventListener("click",async()=>{try{const r=await h("POST","/api/kept/open",{});r.note&&d(r.note)}catch(r){d(r.message,null,"error")}}),l.querySelector("[data-kept-empty]")?.addEventListener("click",async()=>{if(await k({title:"Empty the deleted files?",tone:"red",confirmLabel:"Delete for good",body:n`<p>${s} will be deleted for good. They cannot come back, and Undo will not work for them.</p>`})){try{const r=await h("POST","/api/kept/empty",{sure:!0});d(`${T(r.bytes)} free again.`)}catch(r){d(r.message,null,"error")}E(t)}})}async function g(t){const l=t.querySelector("[data-backups]");let e;try{e=await h("GET","/api/backups")}catch(o){l.innerHTML=n`<p class="empty error">${o.message}</p>`.toString();return}const s=e.last_restore,r=s&&e.backups.find(o=>o.name===s.safety&&o.ok),u=s&&e.backups.find(o=>o.name===s.from),c=e.backups.filter(o=>o.big&&o.ok),i=o=>o>1e9?`${(o/1e9).toFixed(1)} GB`:`${Math.round(o/1e6)} MB`,a=M?e.backups:e.backups.slice(0,7);l.innerHTML=n`
    ${r?n`<p class="notice">You went back to ${u?n`the copy of ${v(u.at)}`:"an older copy"} on ${v(s.at)} at ${S(s.at)}. <button class="btn small" data-restore="${r.name}" data-undo>Undo the restore</button></p>`:""}
    <h3 class="bk-h">Go back to a copy</h3>
    ${e.backups.length?n`<ul class="items">${a.map(o=>n`<li class="item"><div class="item-main"><span>${v(o.at)}, ${S(o.at)}</span><div class="item-meta">${L[o.kind]?n`<span>${L[o.kind]}</span>`:""}${o.ok?n`<span>${o.jobs} jobs, ${o.open} open</span>`:n`<span class="tone-red">cannot be read</span>`}<span>${(o.size/1048576).toFixed(1)} MB</span></div></div>
      <div class="item-actions">${o.ok?n`<button class="btn small" data-restore="${o.name}">Restore</button>`:""}</div></li>`)}</ul>
      ${e.backups.length>a.length?n`<button class="link small" data-more-backups>Show all ${e.backups.length}</button>`:""}
      ${c.length?n`<p class="notice">${c.length} older ${c.length===1?"copy also holds":"copies also hold"} the long list of files on your Mac: ${i(c.reduce((o,p)=>o+p.size,0))} in all. Diwan can read that list again at any time. <button class="btn small" data-shrink>Make them smaller</button></p>`:""}`:n`<p class="empty small">No copies yet. Press Back up now to make the first one.</p>`}`.toString(),l.querySelector("[data-more-backups]")?.addEventListener("click",()=>{M=!0,g(t)}),l.querySelector("[data-shrink]")?.addEventListener("click",async o=>{if(await k({title:"Make the older copies smaller?",body:n`<p>Every job, update, rule, setting, chat and file linked by hand stays in each copy, and each one is checked before it takes the place of the old one. Only the list of files that Diwan found by itself is left out. This cannot be undone.</p>`,confirmLabel:"Make them smaller"})){o.target.disabled=!0,o.target.textContent="Working…";try{const b=await h("POST","/api/backups/shrink",{});d(`${i(b.saved)} free again.${b.failed?` ${b.failed} could not be made smaller and stay as they were.`:""}`)}catch(b){d(b.message,null,"error")}g(t)}}),l.querySelectorAll("[data-restore]").forEach(o=>o.onclick=async()=>{const p=e.backups.find(f=>f.name===o.dataset.restore),b="undo"in o.dataset;if(await k({title:b?"Undo the restore?":`Go back to ${v(p.at)}, ${S(p.at)}?`,body:n`<p>${b?"Diwan goes back to how it was just before the restore. What you changed since then is kept in a new copy.":n`Diwan goes back to how it was then: ${p.jobs} jobs, ${p.open} open. Jobs, updates, rules, settings and chats from after that time leave Diwan.`}</p>
        <p>First I keep a copy of what you have now, so you can undo this here. Your own files are not touched: files Diwan moved or renamed stay where they are.</p>`,confirmLabel:b?"Undo the restore":"Restore",tone:"red"})){l.querySelectorAll("button").forEach(f=>f.disabled=!0),o.textContent="Restoring…";try{await h("POST","/api/restore",{name:p.name}),location.hash="#/settings/backups",location.reload()}catch(f){d(f.message,null,"error"),g(t)}}})}const R=new Set(["me","client"]);function _(t={}){const l=R.has(t.id);return n`<div class="qa-row" data-id="${t.id||""}">
    <input data-f="name" value="${t.name||""}" placeholder="Name" dir="auto" aria-label="Name">
    <input data-f="org" value="${t.org||""}" placeholder="${l?"":"e.g. Agency, Client"}" dir="auto" aria-label="Works at" ${t.id==="client"?m('disabled title="Each job uses its own client"'):""}>
    <input data-f="role" value="${t.role||""}" placeholder="e.g. Medical reviewer" dir="auto" aria-label="What they do">
    <span class="qa-ctl">${l?n`<span class="muted small" title="Always there">built in</span>`:n`<button class="link danger" data-remove title="Remove">Remove</button>`}</span>
  </div>`}function j(t,l){return n`<div class="qa-row act" data-id="${t.id||""}">
    <input data-f="label" value="${t.label||""}" placeholder="e.g. Approval" dir="auto" aria-label="Button">
    <select data-f="stage" aria-label="Job goes to">${l.stages.map(e=>n`<option value="${e.id}" ${e.id===(t.stage||"same")?m("selected"):""}>${e.label}</option>`)}</select>
    <select data-f="who" aria-label="Then it is on"><option value="">Nobody in particular</option>${l.people.map(e=>n`<option value="${e.id}" ${e.id===t.who?m("selected"):""}>${e.name}${e.org&&e.id!=="client"?` · ${e.org}`:""}</option>`)}</select>
    <span class="qa-ctl"><button class="icon-btn" data-up title="Move up" aria-label="Move up">↑</button><button class="link danger" data-remove>Remove</button></span>
  </div>`}function O(t,l){const e=t.querySelector("[data-people]"),s=t.querySelector("[data-actions]"),r=(c,i)=>{c.insertAdjacentHTML("beforeend",i.toString()),c.lastElementChild.querySelector("input")?.focus()},u=(c,i)=>[...c.querySelectorAll(".qa-row:not(.qa-headrow)")].map(a=>Object.fromEntries([["id",a.dataset.id],...i.map(o=>[o,a.querySelector(`[data-f="${o}"]`).value])]));t.querySelector('[data-action="add-person"]').onclick=()=>r(e,_()),t.querySelector('[data-action="add-quick"]').onclick=()=>r(s,j({stage:"same"},l)),t.querySelector("#quick").addEventListener("click",c=>{const i=c.target.closest(".qa-row");if(c.target.closest("[data-remove]")&&(c.preventDefault(),i.remove()),c.target.closest("[data-up]")){c.preventDefault();const a=i.previousElementSibling;a&&!a.classList.contains("qa-headrow")&&i.parentNode.insertBefore(i,a)}}),t.querySelector('[data-action="save-quick"]').onclick=async()=>{const c=u(e,["name","org","role"]);try{await h("POST","/api/settings",{people:c,quick_actions:u(s,["label","stage","who"])}),await D(),d("Saved. Your quick actions are on every job."),await y()}catch(i){d(i.message,null,"error")}}}function C(t,l){return n`<div class="qa-row act st-row" data-id="${t.id||""}">
    <input data-f="label" value="${t.label||""}" placeholder="e.g. Waiting for the printer" dir="auto" aria-label="Status">
    <select data-f="base" aria-label="Kind">${l.status_bases.map(e=>n`<option value="${e.id}" ${e.id===(t.base||"in_progress")?m("selected"):""}>${e.label}</option>`)}</select>
    <select data-f="color" aria-label="Color" class="color-sel clr-${t.color||"gray"}">${(l.colors||[]).map(e=>n`<option value="${e}" ${e===(t.color||"gray")?m("selected"):""}>${e}</option>`)}</select>
    <span class="qa-ctl"><button class="icon-btn" data-up title="Move up" aria-label="Move up">↑</button><button class="link danger" data-remove>Remove</button></span>
  </div>`}function B(t,l){const e=t.querySelector("[data-statuses]");t.querySelector('[data-action="add-status"]').onclick=()=>{e.insertAdjacentHTML("beforeend",C({},l).toString()),e.lastElementChild.querySelector("input").focus()},t.querySelector("#statuses").addEventListener("change",s=>{const r=s.target.closest(".color-sel");r&&(r.className=`color-sel clr-${r.value}`)}),t.querySelector("#statuses").addEventListener("click",s=>{const r=s.target.closest(".qa-row");if(s.target.closest("[data-remove]")&&(s.preventDefault(),r.remove()),s.target.closest("[data-up]")){s.preventDefault();const u=r.previousElementSibling;u&&!u.classList.contains("qa-headrow")&&r.parentNode.insertBefore(r,u)}}),t.querySelector('[data-action="save-statuses"]').onclick=async()=>{const s=[...e.querySelectorAll(".qa-row:not(.qa-headrow)")].map(r=>({id:r.dataset.id,label:r.querySelector('[data-f="label"]').value,base:r.querySelector('[data-f="base"]').value,color:r.querySelector('[data-f="color"]').value}));try{await h("POST","/api/settings",{job_statuses:s}),await D(),d("Saved. Click any status to use them."),await y()}catch(r){d(r.message,null,"error")}}}
