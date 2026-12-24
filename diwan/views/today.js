import{api as u,html as s,fmtDate as f,dueTone as w,fmtWhen as b,jobName as o,jobChip as y}from"../app.js";function k(){const t=new Date().getHours();return t<12?"Good morning":t<17?"Good afternoon":"Good evening"}const r=(t,a,n=`${a}s`)=>`${t} ${t===1?a:n}`,c=6;function p({title:t,hint:a,rows:n,row:l,more:i="#/jobs"}){return n.length?s`<section class="panel today-sec">
    <h2>${t} <span class="n">${n.length}</span></h2>
    ${a?s`<p class="sec-hint">${a}</p>`:""}
    <ul class="list jobs-list">${n.slice(0,c).map(l)}</ul>
    ${n.length>c?s`<a class="more-link" href="${i}">and ${n.length-c} more</a>`:""}
  </section>`:""}export async function renderToday(t){const[a,n]=await Promise.all([u("GET","/api/today"),u("GET","/api/settings")]),l=Object.values(a.unconfirmed).reduce((e,g)=>e+g,0),i=[];n.api_key||i.push(s`<a href="#/settings">Add your ${n.providers.find(e=>e.id===n.provider)?.label||"assistant"} API key</a>`),l&&i.push(s`<a href="#/confirm">Check ${l} items I pre-loaded from your past chats</a>`),n.masking.names.length||i.push(s`<a href="#/settings">Add patient names to the masking list</a>`),n.roots.some(e=>!e.exists)&&i.push(s`<a href="#/settings">A work folder is missing</a>`);const{dueSoon:d,blocked:h,waiting:m}=a,$=!d.length&&!h.length&&!m.length&&!a.review.length;t.innerHTML=s`
  <div class="page today">
    <header class="today-head">
      <p class="eyebrow">${new Date().toLocaleDateString("en-GB",{weekday:"long",day:"numeric",month:"long"})}</p>
      <h1>${k()}</h1>
      ${a.headline.length?s`<ul class="headline">${a.headline.map(e=>s`<li class="tone-${e.tone}"><a href="#/job/${e.job_id}" dir="auto">${e.text}</a></li>`)}</ul>`:""}
    </header>

    ${i.length?s`<section class="setup"><strong>Finish setting up</strong>${i.map(e=>s`<span class="setup-item">${e}</span>`)}</section>`:""}

    ${$?s`<p class="lede calm">Nothing is due this week, nothing is stuck and nobody is waiting. <a href="#/jobs">See all jobs</a>.</p>`:""}

    <div class="today-stack">
      ${p({title:"Due this week",rows:d,row:e=>s`<li>${o(e)}<span class="meta"><span class="due tone-${w(e.due_date)}">${f(e.due_date)}</span></span></li>`})}
      ${p({title:"Can’t be released yet",hint:"Problems found in the material. Open a job to see and fix them.",rows:h,row:e=>s`<li>${o(e,"/flags")}<span class="meta"><span class="pill red">${r(e.open_blockers,"problem")} to fix</span></span></li>`})}
      ${p({title:"Waiting on someone else",rows:m,row:e=>s`<li>${o(e)}<span class="meta">${e.waiting_on?s`<span class="who" dir="auto">${e.waiting_on}</span>`:s`<span class="who">${e.status==="on_hold"?"On hold":"With the client"}</span>`}</span></li>`})}
      ${p({title:"Reviewer comments to apply",rows:a.review,row:e=>s`<li>${o(e,"/review")}<span class="meta"><span class="pill">${r(e.open_review,"comment")}</span></span></li>`})}
    </div>

    ${a.newFiles.length?s`<details class="panel new-files">
      <summary><h2>New files in your folders <span class="n">${a.newFiles.length}</span></h2><span class="muted">last 3 days</span></summary>
      <ul class="list files">${a.newFiles.slice(0,12).map(e=>s`<li>
        <span class="file-name" dir="auto" title="${e.name}">${e.name}</span>
        <span class="meta">${e.job_id?y(e.job_id,e.job_title,e.job_code,"/files"):s`<a class="chip ghost" href="#/files/unlinked">Not linked to a job</a>`}<span class="muted">${b(e.mtime)}</span></span>
      </li>`)}</ul>
    </details>`:""}
    <p class="footnote">${r(a.activeJobs,"active job")} · <a href="#/jobs">all jobs</a></p>
  </div>`.toString()}
