import{api as y,html as n,raw as _,state as x,run as u,dialog as A,unconfirmedBadge as N}from"../app.js";const $=["compliance","brand","naming","style","process"],g={compliance:"Compliance",brand:"Brand",naming:"Naming",style:"Style",process:"Process"};export async function renderRules(o,[t="global",l=""]){const c=x.boot,v=t==="unconfirmed"?"unconfirmed=1":`scope=${t}${l?`&scope_id=${l}`:""}`,d=await y("GET",`/api/rules?${v}`),m=await y("GET","/api/rules"),r=(e,a)=>m.filter(i=>i.scope===e&&(a==null||i.scope_id===a)).length,w=t==="global"?"All work":t==="unconfirmed"?"Waiting for your confirmation":t==="client"?c.clients.find(e=>e.id===Number(l))?.name:t==="brand"?(()=>{const e=c.brands.find(a=>a.id===Number(l));return e?`${e.client_name} / ${e.name}`:""})():"Job rules",h=new Map($.map(e=>[e,[]]));for(const e of d)h.get(e.category)?.push(e);const f=d.filter(e=>!e.confirmed);o.innerHTML=n`
  <div class="page rules">
    <header class="page-head"><div><h1>Rulebook</h1><p class="lede">What every piece for a client or brand must respect. Diwan's assistant reads these before it acts.</p></div></header>
    <div class="split">
      <nav class="tree">
        <a href="#/rules/global" class="${t==="global"?"on":""}">All work <em>${r("global")}</em></a>
        ${m.some(e=>!e.confirmed)?n`<a href="#/rules/unconfirmed" class="${t==="unconfirmed"?"on":""} warn">To confirm <em>${m.filter(e=>!e.confirmed).length}</em></a>`:""}
        ${c.clients.map(e=>n`
          <a href="#/rules/client/${e.id}" class="client ${t==="client"&&Number(l)===e.id?"on":""}">${e.name} ${r("client",e.id)?n`<em>${r("client",e.id)}</em>`:""}</a>
          ${c.brands.filter(a=>a.client_id===e.id).map(a=>n`<a href="#/rules/brand/${a.id}" class="brand ${t==="brand"&&Number(l)===a.id?"on":""}">${a.name} ${r("brand",a.id)?n`<em>${r("brand",a.id)}</em>`:""}</a>`)}`)}
        <a href="#/rules/job" class="${t==="job"?"on":""}">Job-only rules <em>${r("job")}</em></a>
      </nav>
      <section class="rules-body">
        <div class="rules-head"><h2>${w}</h2>${f.length?n`<button class="btn small" data-action="confirm-all">Confirm all ${f.length} shown</button>`:""}</div>
        ${t!=="unconfirmed"&&t!=="job"?n`<form class="inline-form" data-form="rule">
          <input name="text" placeholder="Add a rule, e.g. Adverse-event email is safety@company.com" required class="grow" dir="auto">
          <select name="category" class="w-sm">${$.map(e=>n`<option value="${e}">${g[e]}</option>`)}</select>
          <button class="btn primary">Add</button></form>`:""}
        ${d.length?n`${[...h].filter(([,e])=>e.length).map(([e,a])=>n`
          <h3 class="section-title">${g[e]}</h3>
          <ul class="items">${a.map(i=>n`<li class="item">
            <div class="item-main"><span dir="auto">${i.text}</span>
              <div class="item-meta">${t==="unconfirmed"||t==="job"?n`<span>${i.scope_label}</span>`:""}${i.source?n`<span dir="auto">${i.source}</span>`:""} ${N(i,"rules")}</div></div>
            <div class="item-actions"><button class="link" data-action="edit" data-id="${i.id}">Edit</button><button class="link danger" data-action="off" data-id="${i.id}">Switch off</button></div>
          </li>`)}</ul>`)}`:n`<p class="empty">No rules here yet.${t!=="unconfirmed"?" When you correct the assistant, it offers to save the correction as a rule.":""}</p>`}
      </section>
    </div>
  </div>`.toString();const b=o.querySelector('[data-form="rule"]');b&&(b.onsubmit=async e=>{e.preventDefault();const a=Object.fromEntries(new FormData(b));await u("add_rule",{scope:t,scope_id:t==="global"?void 0:Number(l),text:a.text,category:a.category})}),o.querySelectorAll('[data-action="edit"]').forEach(e=>e.onclick=async()=>{const a=d.find(s=>s.id===Number(e.dataset.id)),i=await A({title:"Edit rule",fields:[{name:"text",label:"Rule",type:"textarea",value:a.text,required:!0},{name:"category",label:"Category",type:"select",options:n`${$.map(s=>n`<option value="${s}" ${s===a.category?_("selected"):""}>${g[s]}</option>`)}`}]});i&&await u("update_rule",{rule_id:a.id,text:i.text,category:i.category})}),o.querySelectorAll('[data-action="off"]').forEach(e=>e.onclick=()=>u("update_rule",{rule_id:Number(e.dataset.id),active:!1}));const p=o.querySelector('[data-action="confirm-all"]');p&&(p.onclick=()=>u("confirm_items",{items:f.map(e=>({table:"rules",id:e.id}))}))}
