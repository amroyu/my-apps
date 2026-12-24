import{api as n,html as s,run as v,toast as u,fmtWhen as p,fmtSize as g,jobOptions as f,jobChip as b}from"../app.js";let i="";export async function renderFiles(l,[o]){const c=o==="unlinked",a=await n("GET",`/api/files?limit=200${i?`&q=${encodeURIComponent(i)}`:""}${c?"&unlinked=1":""}`),h=await n("GET","/api/settings"),$=a.counts.reduce((e,t)=>e+t.n,0);l.innerHTML=s`
  <div class="page files">
    <header class="page-head"><div><h1>Files</h1><p class="lede">An index of your work folders. Diwan reads names, sizes and dates; it never moves, renames or deletes a file.</p></div>
      <button class="btn" data-action="rescan">${a.scan.running?"Scanning…":"Rescan now"}</button></header>
    <div class="roots">${h.roots.map(e=>{const t=a.counts.find(m=>m.root===e.path);return s`<div class="root ${e.exists?"":"missing"}">
      <span class="mono small" dir="auto">${e.path.replace(/^\/Users\/[^/]+/,"~")}</span>
      <span>${e.exists?s`${(t?.n||0).toLocaleString()} files · ${(t?.unlinked||0).toLocaleString()} not linked`:"folder not found"}</span></div>`})}
      <p class="muted small">${a.scan.last?`Last scan ${p(a.scan.last)}`:"First scan running…"}${a.scan.result?` · ${(a.scan.result.ms/1e3).toFixed(1)} s`:""} · Change folders in <a href="#/settings">Settings</a>.</p></div>
    <div class="toolbar">
      <div class="seg"><a class="${c?"":"on"}" href="#/files">All</a><a class="${c?"on":""}" href="#/files/unlinked">Not linked to a job</a></div>
      <input class="search" type="search" placeholder="Search file names" value="${i}" data-q dir="auto">
    </div>
    ${a.files.length?s`<table class="table files-table"><colgroup><col class="c-name"><col class="c-folder"><col class="c-mod"><col class="c-size"><col class="c-job"><col class="c-act"></colgroup><thead><tr><th>Name</th><th>Folder</th><th>Modified</th><th class="num">Size</th><th>Job</th><th></th></tr></thead><tbody>
      ${a.files.map(e=>s`<tr>
        <td><div class="name-cell"><span class="file-name" dir="auto">${e.name}</span>${e.version?s`<span class="pill">V${e.version}</span>`:""}${e.dup?s`<span class="pill amber" title="Browser duplicate">(${e.dup})</span>`:""}</div></td>
        <td class="muted small folder" dir="auto" title="${e.dir==="."?"":e.dir}">${e.dir==="."?s`<span class="muted">${e.root.split("/").pop()}</span>`:e.dir}</td>
        <td class="nowrap">${p(e.mtime)}</td><td class="num nowrap">${g(e.size)}</td>
        <td>${e.job_id?b(e.job_id,e.job_title,e.job_code,"/files"):s`<select class="mini" data-link="${e.id}">${f("",{noneLabel:"Link to…"})}</select>`}</td>
        <td><button class="link" data-reveal="${e.id}">Show</button></td></tr>`)}
    </tbody></table>${a.files.length>=200?s`<p class="muted small">Showing the 200 most recent. Search to narrow down.</p>`:""}`:s`<p class="empty">${$?"No files match.":"No files indexed yet. Check your work folders in Settings."}</p>`}
  </div>`.toString(),l.querySelector('[data-action="rescan"]').onclick=async e=>{e.target.textContent="Scanning…";const t=await n("POST","/api/files/rescan");u(`Scanned ${t.files.toLocaleString()} files: ${t.added} new, ${t.removed} gone`),renderFiles(l,[o])};const d=l.querySelector("[data-q]");let r;d.oninput=()=>{clearTimeout(r),r=setTimeout(()=>{i=d.value.trim(),renderFiles(l,[o]).then(()=>{const e=l.querySelector("[data-q]");e.focus(),e.setSelectionRange(e.value.length,e.value.length)})},250)},l.querySelectorAll("[data-link]").forEach(e=>e.onchange=()=>{e.value&&v("link_files",{file_ids:[Number(e.dataset.link)],job_id:Number(e.value)})}),l.querySelectorAll("[data-reveal]").forEach(e=>e.onclick=async()=>{const t=await n("POST",`/api/files/${e.dataset.reveal}/reveal`);t.note&&u(t.note)})}
