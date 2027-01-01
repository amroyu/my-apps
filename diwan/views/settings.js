import{api as p,html as o,raw as y,toast as c,dialog as k,fmtWhen as $,fmtSize as T,rerenderCurrent as m,refreshBoot as D}from"../app.js";import{choosePlaces as C}from"../picker.js";export async function renderSettings(a,[i]=[]){const e=await p("GET","/api/settings"),s=e.providers.find(t=>t.id===e.provider);a.innerHTML=o`
  <div class="page settings">
    <header class="page-head"><div><h1>Settings</h1></div></header>

    <section class="panel mac-only">
      <h2>Assistant model</h2>
      <p class="muted">Diwan's assistant uses your own API key, kept in the ${e.key_store}. API use is billed by the provider, separately from any chat subscription.</p>
      <div class="seg provider-seg">${e.providers.map(t=>o`<button class="${t.id===e.provider?"on":""}" data-provider="${t.id}">${t.label}</button>`)}</div>
      ${s.notice?o`<p class="notice" dir="auto">${s.notice}</p>`:""}
      <div class="row">
        <span>${s.label} key: ${e.api_keys[s.id]?o`<span class="mono">${e.api_keys[s.id]}</span>`:o`<strong>not set</strong>`}</span>
        ${e.api_keys[s.id]?o`<button class="btn small" data-action="test">Test connection</button><button class="link danger" data-action="remove-key">Remove</button>`:o`<span class="muted small">Get one at ${s.console}</span>`}
      </div>
      <form class="inline-form" data-form="key"><input name="key" type="password" placeholder="${s.keyHint}" autocomplete="off" class="grow" required><button class="btn primary">${e.api_keys[s.id]?"Replace key":"Save key"}</button></form>
      <label class="field"><span>Model</span><select data-model>${s.models.map(t=>o`<option value="${t.id}" ${t.id===s.model?y("selected"):""}>${t.label}</option>`)}</select></label>
    </section>

    <section class="panel mac-only">
      <h2>Work folders</h2>
      <p class="muted">Diwan indexes these folders read-only. The first one is where new job folders are created.</p>
      <ul class="items">${e.roots.map((t,l)=>o`<li class="item"><div class="item-main"><span class="mono" dir="auto">${t.path}</span><div class="item-meta">${l===0?o`<span>main work folder</span>`:""}${t.exists?"":o`<span class="pill red">not found</span>`}</div></div>
        <div class="item-actions">${l>0?o`<button class="link" data-main="${l}">Make main</button>`:""}${e.roots.length>1?o`<button class="link danger" data-remove-root="${l}">Remove</button>`:""}</div></li>`)}</ul>
      <form class="inline-form" data-form="root"><input name="path" placeholder="~/Documents/00 Work/Agency" class="grow" required dir="auto"><button type="button" class="btn ghost" data-pick-root>Choose…</button><button class="btn">Add folder</button></form>
      <label class="fl-toggle small" style="margin:10px 0 4px"><input type="checkbox" data-name-job-folder ${e.name_with_job_folder?y("checked"):""}> Job names include the job folder’s own letters (CLIENT/PRODUCT/Drop Card/First &amp; Only → ${e.name_with_job_folder,"CLIPRODRO"}_)</label>
      <p class="muted small">${e.scan.last?`Last scan ${$(e.scan.last)}.`:""} <a href="#/files">See the index</a></p>
    </section>

    <section class="panel" id="quick">
      <h2>People and quick actions</h2>
      <p class="muted">Your quick actions are the buttons at the top of every job. Each one moves the job and says who it is on now. The assistant knows them too.</p>
      <h3>People</h3>
      <div class="qa-table" data-people>
        <div class="qa-row qa-headrow"><span>Name</span><span>Works at</span><span>What they do</span><span></span></div>
        ${e.people.map(t=>_(t))}
      </div>
      <button class="link" data-action="add-person">+ Add person</button>
      <p class="muted small">Save after adding someone, then pick them for a quick action.</p>
      <h3>Quick actions</h3>
      <div class="qa-table" data-actions>
        <div class="qa-row qa-headrow act"><span>Button</span><span>Job goes to</span><span>Then it is on</span><span></span></div>
        ${e.quick_actions.map(t=>j(t,e))}
      </div>
      <button class="link" data-action="add-quick">+ Add quick action</button>
      <div class="row end"><button class="btn primary" data-action="save-quick">Save people and actions</button></div>
    </section>

    <section class="panel" id="statuses">
      <h2>Job statuses</h2>
      <p class="muted">Your statuses: Running, Pending, Done, Refused, and any you add. Click the status on any job to pick one. The tab decides where the job sits on the Dashboard: Active, Pending or Finished. Who has the job is separate.</p>
      <div class="qa-table" data-statuses>
        <div class="qa-row act st-row qa-headrow"><span>Status</span><span>Tab</span><span>Color</span><span></span></div>
        ${e.job_statuses.map(t=>A(t,e))}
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
      <label class="toggle"><input type="checkbox" data-doctors ${e.masking.doctors!==!1?y("checked"):""}> Also mask any name after "Dr." or "د."</label>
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
  </div>`.toString();const n=async(t,l)=>{try{await p("POST","/api/settings",t),c(l),await m()}catch(u){c(u.message,null,"error")}};a.querySelector('[data-form="key"]').onsubmit=async t=>{t.preventDefault();try{await p("POST","/api/settings/api-key",{key:new FormData(t.target).get("key"),provider:s.id}),c(`${s.label} key saved`),await m()}catch(l){c(l.message,null,"error")}},a.querySelector('[data-action="test"]')?.addEventListener("click",async t=>{t.target.textContent="Testing…";try{const l=await p("POST","/api/settings/test-key");c(`Connected: ${l.provider}, ${l.model}`)}catch(l){c(l.message,null,"error")}t.target.textContent="Test connection"}),a.querySelector('[data-action="remove-key"]')?.addEventListener("click",async()=>{await p("DELETE",`/api/settings/api-key?provider=${s.id}`),c("Key removed"),m()}),a.querySelector("[data-model]").onchange=t=>n({model:t.target.value,model_provider:s.id},"Model saved"),a.querySelectorAll("[data-provider]").forEach(t=>t.onclick=()=>{t.dataset.provider!==e.provider&&n({provider:t.dataset.provider},`The assistant now uses ${e.providers.find(l=>l.id===t.dataset.provider).label}`)});const d=e.roots.map(t=>t.path);a.querySelector("[data-name-job-folder]").onchange=t=>n({name_with_job_folder:t.target.checked},t.target.checked?"Job names include the job folder":"Job names stop at the file type"),a.querySelector('[data-form="root"]').onsubmit=t=>{t.preventDefault(),n({roots:[...d,new FormData(t.target).get("path")]},"Folder added; scanning")},a.querySelector("[data-pick-root]").onclick=async()=>{const[t]=await C({label:"Work folder",what:"folder"});t&&n({roots:[...d,t]},"Folder added; scanning")},a.querySelectorAll("[data-remove-root]").forEach(t=>t.onclick=()=>n({roots:d.filter((l,u)=>u!==Number(t.dataset.removeRoot))},"Folder removed from the index")),a.querySelectorAll("[data-main]").forEach(t=>t.onclick=()=>{const l=Number(t.dataset.main);n({roots:[d[l],...d.filter((u,r)=>r!==l)]},"Main folder changed")}),a.querySelector('[data-action="save-mask"]').onclick=()=>n({masking:{names:a.querySelector("[data-names]").value.split(`
`),doctors:a.querySelector("[data-doctors]").checked}},"Masking saved"),a.querySelector('[data-action="save-workflow"]').onclick=()=>n({workflow:a.querySelector("[data-workflow]").value},"Saved. The assistant follows it from your next message."),O(a,e),B(a,e),i==="statuses"&&setTimeout(()=>a.querySelector("#statuses")?.scrollIntoView({block:"start"}),60),i==="quick"&&setTimeout(()=>a.querySelector("#quick")?.scrollIntoView({block:"start"}),60),g(a),E(a),w(a),i==="phone"&&setTimeout(()=>a.querySelector("#phone")?.scrollIntoView({block:"start"}),160),i==="backups"&&setTimeout(()=>a.querySelector("#backups")?.scrollIntoView({block:"start"}),60),a.querySelector('[data-form="backup"]').onsubmit=t=>{t.preventDefault(),n({backup_dir:new FormData(t.target).get("dir")},"Backup folder saved")},a.querySelector('[data-action="backup-now"]').onclick=async()=>{try{const t=await p("POST","/api/backup");c(t.copied?"Backed up and copied":"Backed up"),m()}catch(t){c(t.message,null,"error")}}}const P={otherPassword:"The copy in your cloud is locked with another password. Type that password, or replace the copy with the records on this Mac.",noKey:"This Mac no longer has the key. Type the password of your iPhone copy again.",newer:"The copy in your cloud was made by a newer Diwan. Update Diwan on this Mac.",badData:"The copy in your cloud looks damaged, so nothing was changed here. Replace it with the records on this Mac."};async function w(a,i=!1){const e=a.querySelector("[data-phone-copy]");let s;try{s=await p("GET","/api/phone-copy")}catch{return}if(s.web){e.hidden=!1,e.innerHTML=o`<h2>This device</h2><p class="muted">The records are locked on this device and in your cloud.${s.kept?" Diwan opens here without asking for its password.":" Diwan asks for its password every time it opens."} You choose the password on your Mac.</p>
      ${s.kept?o`<div class="row end"><button class="btn" data-lock>Lock Diwan now</button></div>`:""}`.toString(),e.querySelector("[data-lock]")?.addEventListener("click",()=>p("POST","/api/phone-copy/lock"));return}const n=!s.on||i||["otherPassword","noKey"].includes(s.problem),d=["otherPassword","noKey"].includes(s.problem);e.hidden=!1,e.innerHTML=o`<h2>iPhone copy</h2>
    <p class="muted">Use Diwan on your iPhone, also when this Mac is off. Your records are locked here with a password only you know, and only the locked copy goes to your own cloud. Your files, the assistant and the pictures in mind maps stay on this Mac.</p>
    ${P[s.problem]?o`<p class="notice">${P[s.problem]}</p>`:s.on?o`<p>${s.at?`On. Last in step ${$(s.at)}.`:"On. The first copy goes out within a minute, while Bawaba is open and logged in to the Cloud."}</p>`:""}
    ${n?o`<form data-form="phone" class="phone-form">
      <label class="field"><span>${d?"Password":i?"New password":"Choose a password"}</span><input name="one" type="password" minlength="10" required autocomplete="new-password" dir="ltr"></label>
      ${d?"":o`<label class="field"><span>The same again</span><input name="two" type="password" minlength="10" required autocomplete="new-password" dir="ltr"></label>
        <p class="muted small">At least 10 characters, different from your cloud login. A few words in a row work well. Nobody can recover it, but you can always choose a new one here: this Mac keeps all your records.</p>`}
      <div class="row end">${i?o`<button type="button" class="btn ghost" data-phone="keep">Cancel</button>`:""}<button class="btn primary">${d?"Unlock":i?"Change the password":"Turn on"}</button></div></form>`:""}
    ${s.on&&!i?o`<div class="row">${n?"":o`<button class="btn" data-phone="change">Change the password</button>`}${["otherPassword","badData"].includes(s.problem)?o`<button class="btn" data-phone="replace">Replace the cloud copy</button>`:""}<button class="link danger" data-phone="off">Turn off</button></div>`:""}`.toString();const t=async(r,h,b)=>{try{await p("POST",`/api/phone-copy/${r}`,h),c(b),await w(a)}catch(q){c(q.message,null,"error")}},l=e.querySelector("form");l&&(l.onsubmit=async r=>{r.preventDefault();const h=new FormData(l);if(!d&&h.get("one")!==h.get("two"))return c("The two passwords are not the same",null,"error");l.querySelector(".primary").disabled=!0,await t("on",{password:h.get("one")},d?"Unlocked":i?"Password changed. Your iPhone will ask for the new one.":"iPhone copy is on");const b=l.querySelector(".primary");b&&(b.disabled=!1)});const u={change:()=>w(a,!0),keep:()=>w(a),replace:async()=>{await k({title:"Replace the cloud copy?",body:o`<p>The records on this Mac go over the copy in your cloud. Changes made on the iPhone that never reached this Mac are lost.</p>`,confirmLabel:"Replace",tone:"red"})&&t("replace",{},"The cloud copy will be replaced within a minute")},off:async()=>{await k({title:"Turn off the iPhone copy?",body:o`<p>The locked copy is removed from your cloud. Your records on this Mac stay as they are. Wait for “In step” on the iPhone first, if you changed something there.</p>`,confirmLabel:"Turn off",tone:"red"})&&t("off",{},"iPhone copy is off")}};e.querySelectorAll("[data-phone]").forEach(r=>r.onclick=u[r.dataset.phone])}const v=a=>new Date(a).toLocaleDateString("en-GB",{weekday:"short",day:"numeric",month:"short",year:"numeric"}),S=a=>new Date(a).toLocaleTimeString("en-GB",{hour:"2-digit",minute:"2-digit"}),L={daily:"","before-restore":"kept before a restore","before-update":"kept before an update","before-phone":"kept before changes from the iPhone"};let M=!1;async function E(a){const i=a.querySelector("[data-kept]");if(!i)return;let e;try{e=await p("GET","/api/kept")}catch(n){i.innerHTML=o`<p class="small error">${n.message}</p>`.toString();return}const s=`${e.files} file${e.files===1?"":"s"}, ${T(e.bytes)}`;i.innerHTML=(e.files?o`<p>${s} <button type="button" class="btn small" data-kept-open>Show in Finder</button> <button type="button" class="btn small ghost" data-kept-empty>Empty…</button></p>`:o`<p class="small muted">Nothing here.</p>`).toString(),i.querySelector("[data-kept-open]")?.addEventListener("click",async()=>{try{const n=await p("POST","/api/kept/open",{});n.note&&c(n.note)}catch(n){c(n.message,null,"error")}}),i.querySelector("[data-kept-empty]")?.addEventListener("click",async()=>{if(await k({title:"Empty the deleted files?",tone:"red",confirmLabel:"Delete for good",body:o`<p>${s} will be deleted for good. They cannot come back, and Undo will not work for them.</p>`})){try{const n=await p("POST","/api/kept/empty",{sure:!0});c(`${T(n.bytes)} free again.`)}catch(n){c(n.message,null,"error")}E(a)}})}async function g(a){const i=a.querySelector("[data-backups]");let e;try{e=await p("GET","/api/backups")}catch(r){i.innerHTML=o`<p class="empty error">${r.message}</p>`.toString();return}const s=e.last_restore,n=s&&e.backups.find(r=>r.name===s.safety&&r.ok),d=s&&e.backups.find(r=>r.name===s.from),t=e.backups.filter(r=>r.big&&r.ok),l=r=>r>1e9?`${(r/1e9).toFixed(1)} GB`:`${Math.round(r/1e6)} MB`,u=M?e.backups:e.backups.slice(0,7);i.innerHTML=o`
    ${n?o`<p class="notice">You went back to ${d?o`the copy of ${v(d.at)}`:"an older copy"} on ${v(s.at)} at ${S(s.at)}. <button class="btn small" data-restore="${n.name}" data-undo>Undo the restore</button></p>`:""}
    <h3 class="bk-h">Go back to a copy</h3>
    ${e.backups.length?o`<ul class="items">${u.map(r=>o`<li class="item"><div class="item-main"><span>${v(r.at)}, ${S(r.at)}</span><div class="item-meta">${L[r.kind]?o`<span>${L[r.kind]}</span>`:""}${r.ok?o`<span>${r.jobs} jobs, ${r.open} open</span>`:o`<span class="tone-red">cannot be read</span>`}<span>${(r.size/1048576).toFixed(1)} MB</span></div></div>
      <div class="item-actions">${r.ok?o`<button class="btn small" data-restore="${r.name}">Restore</button>`:""}</div></li>`)}</ul>
      ${e.backups.length>u.length?o`<button class="link small" data-more-backups>Show all ${e.backups.length}</button>`:""}
      ${t.length?o`<p class="notice">${t.length} older ${t.length===1?"copy also holds":"copies also hold"} the long list of files on your Mac: ${l(t.reduce((r,h)=>r+h.size,0))} in all. Diwan can read that list again at any time. <button class="btn small" data-shrink>Make them smaller</button></p>`:""}`:o`<p class="empty small">No copies yet. Press Back up now to make the first one.</p>`}`.toString(),i.querySelector("[data-more-backups]")?.addEventListener("click",()=>{M=!0,g(a)}),i.querySelector("[data-shrink]")?.addEventListener("click",async r=>{if(await k({title:"Make the older copies smaller?",body:o`<p>Every job, update, rule, setting, chat and file linked by hand stays in each copy, and each one is checked before it takes the place of the old one. Only the list of files that Diwan found by itself is left out. This cannot be undone.</p>`,confirmLabel:"Make them smaller"})){r.target.disabled=!0,r.target.textContent="Working…";try{const b=await p("POST","/api/backups/shrink",{});c(`${l(b.saved)} free again.${b.failed?` ${b.failed} could not be made smaller and stay as they were.`:""}`)}catch(b){c(b.message,null,"error")}g(a)}}),i.querySelectorAll("[data-restore]").forEach(r=>r.onclick=async()=>{const h=e.backups.find(f=>f.name===r.dataset.restore),b="undo"in r.dataset;if(await k({title:b?"Undo the restore?":`Go back to ${v(h.at)}, ${S(h.at)}?`,body:o`<p>${b?"Diwan goes back to how it was just before the restore. What you changed since then is kept in a new copy.":o`Diwan goes back to how it was then: ${h.jobs} jobs, ${h.open} open. Jobs, updates, rules, settings and chats from after that time leave Diwan.`}</p>
        <p>First I keep a copy of what you have now, so you can undo this here. Your own files are not touched: files Diwan moved or renamed stay where they are.</p>`,confirmLabel:b?"Undo the restore":"Restore",tone:"red"})){i.querySelectorAll("button").forEach(f=>f.disabled=!0),r.textContent="Restoring…";try{await p("POST","/api/restore",{name:h.name}),location.hash="#/settings/backups",location.reload()}catch(f){c(f.message,null,"error"),g(a)}}})}const R=new Set(["me","client"]);function _(a={}){const i=R.has(a.id);return o`<div class="qa-row" data-id="${a.id||""}">
    <input data-f="name" value="${a.name||""}" placeholder="Name" dir="auto" aria-label="Name">
    <input data-f="org" value="${a.org||""}" placeholder="${i?"":"e.g. Agency, Client"}" dir="auto" aria-label="Works at" ${a.id==="client"?y('disabled title="Each job uses its own client"'):""}>
    <input data-f="role" value="${a.role||""}" placeholder="e.g. Medical reviewer" dir="auto" aria-label="What they do">
    <span class="qa-ctl">${i?o`<span class="muted small" title="Always there">built in</span>`:o`<button class="link danger" data-remove title="Remove">Remove</button>`}</span>
  </div>`}function j(a,i){return o`<div class="qa-row act" data-id="${a.id||""}">
    <input data-f="label" value="${a.label||""}" placeholder="e.g. Approval" dir="auto" aria-label="Button">
    <select data-f="stage" aria-label="Job goes to">${i.stages.map(e=>o`<option value="${e.id}" ${e.id===(a.stage||"same")?y("selected"):""}>${e.label}</option>`)}</select>
    <select data-f="who" aria-label="Then it is on"><option value="">Nobody in particular</option>${i.people.map(e=>o`<option value="${e.id}" ${e.id===a.who?y("selected"):""}>${e.name}${e.org&&e.id!=="client"?` · ${e.org}`:""}</option>`)}</select>
    <span class="qa-ctl"><button class="icon-btn" data-up title="Move up" aria-label="Move up">↑</button><button class="link danger" data-remove>Remove</button></span>
  </div>`}function O(a,i){const e=a.querySelector("[data-people]"),s=a.querySelector("[data-actions]"),n=(t,l)=>{t.insertAdjacentHTML("beforeend",l.toString()),t.lastElementChild.querySelector("input")?.focus()},d=(t,l)=>[...t.querySelectorAll(".qa-row:not(.qa-headrow)")].map(u=>Object.fromEntries([["id",u.dataset.id],...l.map(r=>[r,u.querySelector(`[data-f="${r}"]`).value])]));a.querySelector('[data-action="add-person"]').onclick=()=>n(e,_()),a.querySelector('[data-action="add-quick"]').onclick=()=>n(s,j({stage:"same"},i)),a.querySelector("#quick").addEventListener("click",t=>{const l=t.target.closest(".qa-row");if(t.target.closest("[data-remove]")&&(t.preventDefault(),l.remove()),t.target.closest("[data-up]")){t.preventDefault();const u=l.previousElementSibling;u&&!u.classList.contains("qa-headrow")&&l.parentNode.insertBefore(l,u)}}),a.querySelector('[data-action="save-quick"]').onclick=async()=>{const t=d(e,["name","org","role"]);try{await p("POST","/api/settings",{people:t,quick_actions:d(s,["label","stage","who"])}),await D(),c("Saved. Your quick actions are on every job."),await m()}catch(l){c(l.message,null,"error")}}}function A(a,i){return o`<div class="qa-row act st-row" data-id="${a.id||""}">
    <input data-f="label" value="${a.label||""}" placeholder="e.g. Waiting for the printer" dir="auto" aria-label="Status">
    <select data-f="base" aria-label="Kind">${i.status_bases.map(e=>o`<option value="${e.id}" ${e.id===(a.base||"in_progress")?y("selected"):""}>${e.label}</option>`)}</select>
    <select data-f="color" aria-label="Color" class="color-sel clr-${a.color||"gray"}">${(i.colors||[]).map(e=>o`<option value="${e}" ${e===(a.color||"gray")?y("selected"):""}>${e}</option>`)}</select>
    <span class="qa-ctl"><button class="icon-btn" data-up title="Move up" aria-label="Move up">↑</button><button class="link danger" data-remove>Remove</button></span>
  </div>`}function B(a,i){const e=a.querySelector("[data-statuses]");a.querySelector('[data-action="add-status"]').onclick=()=>{e.insertAdjacentHTML("beforeend",A({},i).toString()),e.lastElementChild.querySelector("input").focus()},a.querySelector("#statuses").addEventListener("change",s=>{const n=s.target.closest(".color-sel");n&&(n.className=`color-sel clr-${n.value}`)}),a.querySelector("#statuses").addEventListener("click",s=>{const n=s.target.closest(".qa-row");if(s.target.closest("[data-remove]")&&(s.preventDefault(),n.remove()),s.target.closest("[data-up]")){s.preventDefault();const d=n.previousElementSibling;d&&!d.classList.contains("qa-headrow")&&n.parentNode.insertBefore(n,d)}}),a.querySelector('[data-action="save-statuses"]').onclick=async()=>{const s=[...e.querySelectorAll(".qa-row:not(.qa-headrow)")].map(n=>({id:n.dataset.id,label:n.querySelector('[data-f="label"]').value,base:n.querySelector('[data-f="base"]').value,color:n.querySelector('[data-f="color"]').value}));try{await p("POST","/api/settings",{job_statuses:s}),await D(),c("Saved. Click any status to use them."),await m()}catch(n){c(n.message,null,"error")}}}
