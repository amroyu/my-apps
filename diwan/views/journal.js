import{api as p,html as e,fmtWhen as c,tierDot as d,undoJournal as h,jobChip as m}from"../app.js";let i=!1;export async function renderJournal(s){const l=await p("GET",`/api/journal?limit=300${i?"&maps=1":""}`),o=new Map;for(const t of l){const n=new Date(t.at).toLocaleDateString("en-GB",{weekday:"long",day:"numeric",month:"long"});o.has(n)||o.set(n,[]),o.get(n).push(t)}const u=t=>t==="assistant"?"Assistant, approved by you":t==="diwan"?"Diwan":"You";s.innerHTML=e`
  <div class="page journal">
    <header class="page-head"><div><h1>Journal</h1><p class="lede">Every change, by you or by the assistant, with the exact before and after. Undo works as long as nothing changed the same item since.</p></div></header>
    <p class="legend">${d("amber")} you confirmed it · ${d("red")} you decided it explicitly · <button class="link" data-with-maps>${i?"Hide":"Show"} the small steps in mind maps</button></p>
    ${l.length?e`${[...o].map(([t,n])=>e`<h3 class="section-title">${t}</h3>
      <ul class="items journal">${n.map(a=>e`<li class="item ${a.undone_at?"undone":""}">
        <div class="item-main">${d(a.tier)} <span dir="auto">${a.summary}</span>
          <div class="item-meta"><span>${u(a.actor)}</span><span>${c(a.at)}</span>${a.job_id?m(a.job_id,a.job_title,a.job_code):""}${a.undone_at?e`<span>undone ${c(a.undone_at)}</span>`:""}</div></div>
        <div class="item-actions">${!a.undone_at&&!["undo","seed"].includes(a.capability)?e`<button class="link" data-undo="${a.id}">Undo</button>`:""}</div>
      </li>`)}</ul>`)}`:e`<p class="empty">Nothing yet.</p>`}
  </div>`.toString(),s.querySelector("[data-with-maps]").onclick=()=>{i=!i,renderJournal(s)},s.querySelectorAll("[data-undo]").forEach(t=>t.onclick=()=>h(Number(t.dataset.undo)))}
