import{api as b,html as o,raw as y,toast as d,dialog as k,fmtWhen as $,rerenderCurrent as m,refreshBoot as T}from"../app.js";import{choosePlaces as C}from"../picker.js";export async function renderSettings(t,[i]=[]){const e=await b("GET","/api/settings"),s=e.providers.find(a=>a.id===e.provider);t.innerHTML=o`
  <div class="page settings">
    <header class="page-head"><div><h1>Settings</h1></div></header>

    <section class="panel mac-only">
      <h2>Assistant model</h2>
      <p class="muted">Diwan's assistant uses your own API key, kept in the ${e.key_store}. API use is billed by the provider, separately from any chat subscription.</p>
      <div class="seg provider-seg">${e.providers.map(a=>o`<button class="${a.id===e.provider?"on":""}" data-provider="${a.id}">${a.label}</button>`)}</div>
      ${s.notice?o`<p class="notice" dir="auto">${s.notice}</p>`:""}
      <div class="row">
        <span>${s.label} key: ${e.api_keys[s.id]?o`<span class="mono">${e.api_keys[s.id]}</span>`:o`<strong>not set</strong>`}</span>
        ${e.api_keys[s.id]?o`<button class="btn small" data-action="test">Test connection</button><button class="link danger" data-action="remove-key">Remove</button>`:o`<span class="muted small">Get one at ${s.console}</span>`}
      </div>
      <form class="inline-form" data-form="key"><input name="key" type="password" placeholder="${s.keyHint}" autocomplete="off" class="grow" required><button class="btn primary">${e.api_keys[s.id]?"Replace key":"Save key"}</button></form>
      <label class="field"><span>Model</span><select data-model>${s.models.map(a=>o`<option value="${a.id}" ${a.id===s.model?y("selected"):""}>${a.label}</option>`)}</select></label>
    </section>

    <section class="panel mac-only">
      <h2>Work folders</h2>
      <p class="muted">Diwan indexes these folders read-only. The first one is where new job folders are created.</p>
      <ul class="items">${e.roots.map((a,r)=>o`<li class="item"><div class="item-main"><span class="mono" dir="auto">${a.path}</span><div class="item-meta">${r===0?o`<span>main work folder</span>`:""}${a.exists?"":o`<span class="pill red">not found</span>`}</div></div>
        <div class="item-actions">${r>0?o`<button class="link" data-main="${r}">Make main</button>`:""}${e.roots.length>1?o`<button class="link danger" data-remove-root="${r}">Remove</button>`:""}</div></li>`)}</ul>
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
        ${e.people.map(a=>L(a))}
      </div>
      <button class="link" data-action="add-person">+ Add person</button>
      <p class="muted small">Save after adding someone, then pick them for a quick action.</p>
      <h3>Quick actions</h3>
      <div class="qa-table" data-actions>
        <div class="qa-row qa-headrow act"><span>Button</span><span>Job goes to</span><span>Then it is on</span><span></span></div>
        ${e.quick_actions.map(a=>E(a,e))}
      </div>
      <button class="link" data-action="add-quick">+ Add quick action</button>
      <div class="row end"><button class="btn primary" data-action="save-quick">Save people and actions</button></div>
    </section>

    <section class="panel" id="statuses">
      <h2>Job statuses</h2>
      <p class="muted">Your statuses: Running, Pending, Closed, Refused, and any you add. Click the status on any job to pick one. The tab decides where the job sits on the Dashboard: Active, Pending or Finished. Who has the job is separate.</p>
      <div class="qa-table" data-statuses>
        <div class="qa-row act st-row qa-headrow"><span>Status</span><span>Tab</span><span>Color</span><span></span></div>
        ${e.job_statuses.map(a=>_(a,e))}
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
  </div>`.toString();const l=async(a,r)=>{try{await b("POST","/api/settings",a),d(r),await m()}catch(p){d(p.message,null,"error")}};t.querySelector('[data-form="key"]').onsubmit=async a=>{a.preventDefault();try{await b("POST","/api/settings/api-key",{key:new FormData(a.target).get("key"),provider:s.id}),d(`${s.label} key saved`),await m()}catch(r){d(r.message,null,"error")}},t.querySelector('[data-action="test"]')?.addEventListener("click",async a=>{a.target.textContent="Testing…";try{const r=await b("POST","/api/settings/test-key");d(`Connected: ${r.provider}, ${r.model}`)}catch(r){d(r.message,null,"error")}a.target.textContent="Test connection"}),t.querySelector('[data-action="remove-key"]')?.addEventListener("click",async()=>{await b("DELETE",`/api/settings/api-key?provider=${s.id}`),d("Key removed"),m()}),t.querySelector("[data-model]").onchange=a=>l({model:a.target.value,model_provider:s.id},"Model saved"),t.querySelectorAll("[data-provider]").forEach(a=>a.onclick=()=>{a.dataset.provider!==e.provider&&l({provider:a.dataset.provider},`The assistant now uses ${e.providers.find(r=>r.id===a.dataset.provider).label}`)});const c=e.roots.map(a=>a.path);t.querySelector("[data-name-job-folder]").onchange=a=>l({name_with_job_folder:a.target.checked},a.target.checked?"Job names include the job folder":"Job names stop at the file type"),t.querySelector('[data-form="root"]').onsubmit=a=>{a.preventDefault(),l({roots:[...c,new FormData(a.target).get("path")]},"Folder added; scanning")},t.querySelector("[data-pick-root]").onclick=async()=>{const[a]=await C({label:"Work folder",what:"folder"});a&&l({roots:[...c,a]},"Folder added; scanning")},t.querySelectorAll("[data-remove-root]").forEach(a=>a.onclick=()=>l({roots:c.filter((r,p)=>p!==Number(a.dataset.removeRoot))},"Folder removed from the index")),t.querySelectorAll("[data-main]").forEach(a=>a.onclick=()=>{const r=Number(a.dataset.main);l({roots:[c[r],...c.filter((p,n)=>n!==r)]},"Main folder changed")}),t.querySelector('[data-action="save-mask"]').onclick=()=>l({masking:{names:t.querySelector("[data-names]").value.split(`
`),doctors:t.querySelector("[data-doctors]").checked}},"Masking saved"),t.querySelector('[data-action="save-workflow"]').onclick=()=>l({workflow:t.querySelector("[data-workflow]").value},"Saved. The assistant follows it from your next message."),A(t,e),R(t,e),i==="statuses"&&setTimeout(()=>t.querySelector("#statuses")?.scrollIntoView({block:"start"}),60),i==="quick"&&setTimeout(()=>t.querySelector("#quick")?.scrollIntoView({block:"start"}),60),g(t),w(t),i==="phone"&&setTimeout(()=>t.querySelector("#phone")?.scrollIntoView({block:"start"}),160),i==="backups"&&setTimeout(()=>t.querySelector("#backups")?.scrollIntoView({block:"start"}),60),t.querySelector('[data-form="backup"]').onsubmit=a=>{a.preventDefault(),l({backup_dir:new FormData(a.target).get("dir")},"Backup folder saved")},t.querySelector('[data-action="backup-now"]').onclick=async()=>{try{const a=await b("POST","/api/backup");d(a.copied?"Backed up and copied":"Backed up"),m()}catch(a){d(a.message,null,"error")}}}const D={otherPassword:"The copy in your cloud is locked with another password. Type that password, or replace the copy with the records on this Mac.",noKey:"This Mac no longer has the key. Type the password of your iPhone copy again.",newer:"The copy in your cloud was made by a newer Diwan. Update Diwan on this Mac.",badData:"The copy in your cloud looks damaged, so nothing was changed here. Replace it with the records on this Mac."};async function w(t,i=!1){const e=t.querySelector("[data-phone-copy]");let s;try{s=await b("GET","/api/phone-copy")}catch{return}if(s.web){e.hidden=!1,e.innerHTML=o`<h2>This device</h2><p class="muted">The records are locked on this device and in your cloud.${s.kept?" Diwan opens here without asking for its password.":" Diwan asks for its password every time it opens."} You choose the password on your Mac.</p>
      ${s.kept?o`<div class="row end"><button class="btn" data-lock>Lock Diwan now</button></div>`:""}`.toString(),e.querySelector("[data-lock]")?.addEventListener("click",()=>b("POST","/api/phone-copy/lock"));return}const l=!s.on||i||["otherPassword","noKey"].includes(s.problem),c=["otherPassword","noKey"].includes(s.problem);e.hidden=!1,e.innerHTML=o`<h2>iPhone copy</h2>
    <p class="muted">Use Diwan on your iPhone, also when this Mac is off. Your records are locked here with a password only you know, and only the locked copy goes to your own cloud. Your files, the assistant and the pictures in mind maps stay on this Mac.</p>
    ${D[s.problem]?o`<p class="notice">${D[s.problem]}</p>`:s.on?o`<p>${s.at?`On. Last in step ${$(s.at)}.`:"On. The first copy goes out within a minute, while Bawaba is open and logged in to the Cloud."}</p>`:""}
    ${l?o`<form data-form="phone" class="phone-form">
      <label class="field"><span>${c?"Password":i?"New password":"Choose a password"}</span><input name="one" type="password" minlength="10" required autocomplete="new-password" dir="ltr"></label>
      ${c?"":o`<label class="field"><span>The same again</span><input name="two" type="password" minlength="10" required autocomplete="new-password" dir="ltr"></label>
        <p class="muted small">At least 10 characters, different from your cloud login. A few words in a row work well. Nobody can recover it, but you can always choose a new one here: this Mac keeps all your records.</p>`}
      <div class="row end">${i?o`<button type="button" class="btn ghost" data-phone="keep">Cancel</button>`:""}<button class="btn primary">${c?"Unlock":i?"Change the password":"Turn on"}</button></div></form>`:""}
    ${s.on&&!i?o`<div class="row">${l?"":o`<button class="btn" data-phone="change">Change the password</button>`}${["otherPassword","badData"].includes(s.problem)?o`<button class="btn" data-phone="replace">Replace the cloud copy</button>`:""}<button class="link danger" data-phone="off">Turn off</button></div>`:""}`.toString();const a=async(n,u,h)=>{try{await b("POST",`/api/phone-copy/${n}`,u),d(h),await w(t)}catch(S){d(S.message,null,"error")}},r=e.querySelector("form");r&&(r.onsubmit=async n=>{n.preventDefault();const u=new FormData(r);if(!c&&u.get("one")!==u.get("two"))return d("The two passwords are not the same",null,"error");r.querySelector(".primary").disabled=!0,await a("on",{password:u.get("one")},c?"Unlocked":i?"Password changed. Your iPhone will ask for the new one.":"iPhone copy is on");const h=r.querySelector(".primary");h&&(h.disabled=!1)});const p={change:()=>w(t,!0),keep:()=>w(t),replace:async()=>{await k({title:"Replace the cloud copy?",body:o`<p>The records on this Mac go over the copy in your cloud. Changes made on the iPhone that never reached this Mac are lost.</p>`,confirmLabel:"Replace",tone:"red"})&&a("replace",{},"The cloud copy will be replaced within a minute")},off:async()=>{await k({title:"Turn off the iPhone copy?",body:o`<p>The locked copy is removed from your cloud. Your records on this Mac stay as they are. Wait for “In step” on the iPhone first, if you changed something there.</p>`,confirmLabel:"Turn off",tone:"red"})&&a("off",{},"iPhone copy is off")}};e.querySelectorAll("[data-phone]").forEach(n=>n.onclick=p[n.dataset.phone])}const v=t=>new Date(t).toLocaleDateString("en-GB",{weekday:"short",day:"numeric",month:"short",year:"numeric"}),q=t=>new Date(t).toLocaleTimeString("en-GB",{hour:"2-digit",minute:"2-digit"}),P={daily:"","before-restore":"kept before a restore","before-update":"kept before an update","before-phone":"kept before changes from the iPhone"};let M=!1;async function g(t){const i=t.querySelector("[data-backups]");let e;try{e=await b("GET","/api/backups")}catch(n){i.innerHTML=o`<p class="empty error">${n.message}</p>`.toString();return}const s=e.last_restore,l=s&&e.backups.find(n=>n.name===s.safety&&n.ok),c=s&&e.backups.find(n=>n.name===s.from),a=e.backups.filter(n=>n.big&&n.ok),r=n=>n>1e9?`${(n/1e9).toFixed(1)} GB`:`${Math.round(n/1e6)} MB`,p=M?e.backups:e.backups.slice(0,7);i.innerHTML=o`
    ${l?o`<p class="notice">You went back to ${c?o`the copy of ${v(c.at)}`:"an older copy"} on ${v(s.at)} at ${q(s.at)}. <button class="btn small" data-restore="${l.name}" data-undo>Undo the restore</button></p>`:""}
    <h3 class="bk-h">Go back to a copy</h3>
    ${e.backups.length?o`<ul class="items">${p.map(n=>o`<li class="item"><div class="item-main"><span>${v(n.at)}, ${q(n.at)}</span><div class="item-meta">${P[n.kind]?o`<span>${P[n.kind]}</span>`:""}${n.ok?o`<span>${n.jobs} jobs, ${n.open} open</span>`:o`<span class="tone-red">cannot be read</span>`}<span>${(n.size/1048576).toFixed(1)} MB</span></div></div>
      <div class="item-actions">${n.ok?o`<button class="btn small" data-restore="${n.name}">Restore</button>`:""}</div></li>`)}</ul>
      ${e.backups.length>p.length?o`<button class="link small" data-more-backups>Show all ${e.backups.length}</button>`:""}
      ${a.length?o`<p class="notice">${a.length} older ${a.length===1?"copy also holds":"copies also hold"} the long list of files on your Mac: ${r(a.reduce((n,u)=>n+u.size,0))} in all. Diwan can read that list again at any time. <button class="btn small" data-shrink>Make them smaller</button></p>`:""}`:o`<p class="empty small">No copies yet. Press Back up now to make the first one.</p>`}`.toString(),i.querySelector("[data-more-backups]")?.addEventListener("click",()=>{M=!0,g(t)}),i.querySelector("[data-shrink]")?.addEventListener("click",async n=>{if(await k({title:"Make the older copies smaller?",body:o`<p>Every job, update, rule, setting, chat and file linked by hand stays in each copy, and each one is checked before it takes the place of the old one. Only the list of files that Diwan found by itself is left out. This cannot be undone.</p>`,confirmLabel:"Make them smaller"})){n.target.disabled=!0,n.target.textContent="Working…";try{const h=await b("POST","/api/backups/shrink",{});d(`${r(h.saved)} free again.${h.failed?` ${h.failed} could not be made smaller and stay as they were.`:""}`)}catch(h){d(h.message,null,"error")}g(t)}}),i.querySelectorAll("[data-restore]").forEach(n=>n.onclick=async()=>{const u=e.backups.find(f=>f.name===n.dataset.restore),h="undo"in n.dataset;if(await k({title:h?"Undo the restore?":`Go back to ${v(u.at)}, ${q(u.at)}?`,body:o`<p>${h?"Diwan goes back to how it was just before the restore. What you changed since then is kept in a new copy.":o`Diwan goes back to how it was then: ${u.jobs} jobs, ${u.open} open. Jobs, updates, rules, settings and chats from after that time leave Diwan.`}</p>
        <p>First I keep a copy of what you have now, so you can undo this here. Your own files are not touched: files Diwan moved or renamed stay where they are.</p>`,confirmLabel:h?"Undo the restore":"Restore",tone:"red"})){i.querySelectorAll("button").forEach(f=>f.disabled=!0),n.textContent="Restoring…";try{await b("POST","/api/restore",{name:u.name}),location.hash="#/settings/backups",location.reload()}catch(f){d(f.message,null,"error"),g(t)}}})}const j=new Set(["me","client"]);function L(t={}){const i=j.has(t.id);return o`<div class="qa-row" data-id="${t.id||""}">
    <input data-f="name" value="${t.name||""}" placeholder="Name" dir="auto" aria-label="Name">
    <input data-f="org" value="${t.org||""}" placeholder="${i?"":"e.g. Agency, Client"}" dir="auto" aria-label="Works at" ${t.id==="client"?y('disabled title="Each job uses its own client"'):""}>
    <input data-f="role" value="${t.role||""}" placeholder="e.g. Medical reviewer" dir="auto" aria-label="What they do">
    <span class="qa-ctl">${i?o`<span class="muted small" title="Always there">built in</span>`:o`<button class="link danger" data-remove title="Remove">Remove</button>`}</span>
  </div>`}function E(t,i){return o`<div class="qa-row act" data-id="${t.id||""}">
    <input data-f="label" value="${t.label||""}" placeholder="e.g. Approval" dir="auto" aria-label="Button">
    <select data-f="stage" aria-label="Job goes to">${i.stages.map(e=>o`<option value="${e.id}" ${e.id===(t.stage||"same")?y("selected"):""}>${e.label}</option>`)}</select>
    <select data-f="who" aria-label="Then it is on"><option value="">Nobody in particular</option>${i.people.map(e=>o`<option value="${e.id}" ${e.id===t.who?y("selected"):""}>${e.name}${e.org&&e.id!=="client"?` · ${e.org}`:""}</option>`)}</select>
    <span class="qa-ctl"><button class="icon-btn" data-up title="Move up" aria-label="Move up">↑</button><button class="link danger" data-remove>Remove</button></span>
  </div>`}function A(t,i){const e=t.querySelector("[data-people]"),s=t.querySelector("[data-actions]"),l=(a,r)=>{a.insertAdjacentHTML("beforeend",r.toString()),a.lastElementChild.querySelector("input")?.focus()},c=(a,r)=>[...a.querySelectorAll(".qa-row:not(.qa-headrow)")].map(p=>Object.fromEntries([["id",p.dataset.id],...r.map(n=>[n,p.querySelector(`[data-f="${n}"]`).value])]));t.querySelector('[data-action="add-person"]').onclick=()=>l(e,L()),t.querySelector('[data-action="add-quick"]').onclick=()=>l(s,E({stage:"same"},i)),t.querySelector("#quick").addEventListener("click",a=>{const r=a.target.closest(".qa-row");if(a.target.closest("[data-remove]")&&(a.preventDefault(),r.remove()),a.target.closest("[data-up]")){a.preventDefault();const p=r.previousElementSibling;p&&!p.classList.contains("qa-headrow")&&r.parentNode.insertBefore(r,p)}}),t.querySelector('[data-action="save-quick"]').onclick=async()=>{const a=c(e,["name","org","role"]);try{await b("POST","/api/settings",{people:a,quick_actions:c(s,["label","stage","who"])}),await T(),d("Saved. Your quick actions are on every job."),await m()}catch(r){d(r.message,null,"error")}}}function _(t,i){return o`<div class="qa-row act st-row" data-id="${t.id||""}">
    <input data-f="label" value="${t.label||""}" placeholder="e.g. Waiting for the printer" dir="auto" aria-label="Status">
    <select data-f="base" aria-label="Kind">${i.status_bases.map(e=>o`<option value="${e.id}" ${e.id===(t.base||"in_progress")?y("selected"):""}>${e.label}</option>`)}</select>
    <select data-f="color" aria-label="Color" class="color-sel clr-${t.color||"gray"}">${(i.colors||[]).map(e=>o`<option value="${e}" ${e===(t.color||"gray")?y("selected"):""}>${e}</option>`)}</select>
    <span class="qa-ctl"><button class="icon-btn" data-up title="Move up" aria-label="Move up">↑</button><button class="link danger" data-remove>Remove</button></span>
  </div>`}function R(t,i){const e=t.querySelector("[data-statuses]");t.querySelector('[data-action="add-status"]').onclick=()=>{e.insertAdjacentHTML("beforeend",_({},i).toString()),e.lastElementChild.querySelector("input").focus()},t.querySelector("#statuses").addEventListener("change",s=>{const l=s.target.closest(".color-sel");l&&(l.className=`color-sel clr-${l.value}`)}),t.querySelector("#statuses").addEventListener("click",s=>{const l=s.target.closest(".qa-row");if(s.target.closest("[data-remove]")&&(s.preventDefault(),l.remove()),s.target.closest("[data-up]")){s.preventDefault();const c=l.previousElementSibling;c&&!c.classList.contains("qa-headrow")&&l.parentNode.insertBefore(l,c)}}),t.querySelector('[data-action="save-statuses"]').onclick=async()=>{const s=[...e.querySelectorAll(".qa-row:not(.qa-headrow)")].map(l=>({id:l.dataset.id,label:l.querySelector('[data-f="label"]').value,base:l.querySelector('[data-f="base"]').value,color:l.querySelector('[data-f="color"]').value}));try{await b("POST","/api/settings",{job_statuses:s}),await T(),d("Saved. Click any status to use them."),await m()}catch(l){d(l.message,null,"error")}}}
