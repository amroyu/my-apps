import{api as v,html as n,fmtWhen as m,tierDot as r,undoJournal as g,jobChip as f}from"../app.js";let u=!1,l="",i="",s=300;const w=[["","All"],["user","By you"],["assistant","By the assistant"]];export async function renderJournal(e){const p=await v("GET",`/api/journal?limit=${s+1}${u?"&maps=1":""}${l?`&by=${l}`:""}${i?`&q=${encodeURIComponent(i)}`:""}`),h=p.slice(0,s),d=new Map;for(const t of h){const o=new Date(t.at).toLocaleDateString("en-GB",{weekday:"long",day:"numeric",month:"long"});d.has(o)||d.set(o,[]),d.get(o).push(t)}const b=t=>t==="assistant"?"Assistant, approved by you":t==="diwan"?"Diwan":"You";e.innerHTML=n`
  <div class="page journal">
    <header class="page-head"><div><h1>Actions</h1><p class="lede">Everything you or the assistant changed in Diwan, newest first. Undo cancels an action. If something changed the same item later, undo that one first.</p></div></header>
    <div class="actions-bar">
      <div class="seg" role="group" aria-label="Who did it">${w.map(([t,o])=>n`<button type="button" class="${l===t?"on":""}" data-by="${t}">${o}</button>`)}</div>
      <input type="search" data-q dir="auto" placeholder="Find an action, then press Enter" aria-label="Find an action" value="${i}">
    </div>
    <p class="legend">${r("amber")} you confirmed it · ${r("red")} you decided it explicitly · <button class="link" data-with-maps>${u?"Hide":"Show"} the small steps in mind maps</button></p>
    ${h.length?n`${[...d].map(([t,o])=>n`<h3 class="section-title">${t}</h3>
      <ul class="items journal">${o.map(a=>n`<li class="item ${a.undone_at?"undone":""}">
        <div class="item-main">${r(a.tier)} <span dir="auto">${a.summary}</span>
          <div class="item-meta"><span>${b(a.actor)}</span><span>${m(a.at)}</span>${a.job_id?f(a.job_id,a.job_title,a.job_code):""}${a.undone_at?n`<span>undone ${m(a.undone_at)}</span>`:""}</div></div>
        <div class="item-actions">${!a.undone_at&&!["undo","seed"].includes(a.capability)?n`<button class="btn small" data-undo="${a.id}">Undo</button>`:""}</div>
      </li>`)}</ul>`)}`:n`<p class="empty">${i||l?"No action matches.":"Nothing yet."}</p>`}
    ${p.length>s?n`<button type="button" class="btn" data-older>Show older actions</button>`:""}
  </div>`.toString(),e.querySelectorAll("[data-by]").forEach(t=>t.onclick=()=>{l=t.dataset.by,s=300,renderJournal(e)});const c=e.querySelector("[data-q]"),y=()=>{c.value.trim()!==i&&(i=c.value.trim(),s=300,renderJournal(e))};c.onchange=y,c.onsearch=y;const $=e.querySelector("[data-older]");$&&($.onclick=()=>{s=Math.min(s+300,4999),renderJournal(e)}),e.querySelector("[data-with-maps]").onclick=()=>{u=!u,renderJournal(e)},e.querySelectorAll("[data-undo]").forEach(t=>t.onclick=()=>g(Number(t.dataset.undo)))}
