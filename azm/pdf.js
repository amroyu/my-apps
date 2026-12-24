const l=new TextEncoder,t=r=>+(+r).toFixed(2),Y=r=>String(r).replace(/([()\\])/g,"\\$1"),S=r=>`<FEFF${[...String(r)].map(f=>f.codePointAt(0).toString(16).padStart(f.codePointAt(0)>65535?5:4,"0")).join("")}>`;async function _(r){if(typeof CompressionStream>"u")return null;const f=new Blob([r]).stream().pipeThrough(new CompressionStream("deflate"));return new Uint8Array(await new Response(f).arrayBuffer())}export async function buildPdf({title:r="",lang:f="en",pages:D,pad:N=4,meta:O=null,jpeg:X=!1}){const c=[],a=n=>c.push(n),T=()=>(c.push(null),c.length),d=(n,s)=>({dict:n,data:typeof s=="string"?l.encode(s):s}),w=T(),v=T(),J=a(`<< /Title ${S(r)} /Producer (Azm)${O?` /Keywords ${S(`azm:${JSON.stringify(O)}`)}`:""} >>`),M=a("<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica >>"),F=[],y=[],A=[],j=new Map;let K=0;const o=D.flatMap(n=>n.boxes)[0]?.w||14,m=N,E=`[${-m} ${-m} ${t(o+m)} ${t(o+m)}]`,Q=a(d(`/Type /XObject /Subtype /Form /BBox ${E}`,"q Q")),U=a(d(`/Type /XObject /Subtype /Form /BBox ${E}`,`q 0.90 0.96 0.93 rg 0.06 0.42 0.31 RG ${t(o*.1)} w 0 0 ${t(o)} ${t(o)} re B 0.06 0.42 0.31 RG ${t(o*.14)} w 1 J 1 j ${t(o*.2)} ${t(o*.52)} m ${t(o*.42)} ${t(o*.26)} l ${t(o*.8)} ${t(o*.76)} l S Q`)),W=(n,s)=>{const $=`${t(n)}x${t(s)}`;return j.has($)||j.set($,a(d(`/Type /XObject /Subtype /Form /BBox [0 0 ${t(n)} ${t(s)}] /Resources << /Font << /Helv ${M} 0 R >> >>`,"/Tx BMC EMC"))),j.get($)};for(const n of D){const{w:s,h:$,canvas:h}=n,V=h.getContext("2d"),P=h.width,C=h.height;let x,z="/FlateDecode";if(!X){const e=V.getImageData(0,0,P,C).data,i=new Uint8Array(P*C*3);for(let p=0,u=0;p<e.length;p+=4)i[u++]=e[p],i[u++]=e[p+1],i[u++]=e[p+2];x=await _(i)}x||(z="/DCTDecode",x=new Uint8Array(await(await new Promise(e=>h.toBlob(e,"image/jpeg",.93))).arrayBuffer()));const L=a(d(`/Type /XObject /Subtype /Image /Width ${P} /Height ${C} /ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter ${z}`,x)),k=a(d("",`q ${t(s)} 0 0 ${t($)} 0 0 cm /Im0 Do Q`)),b=T(),R=[];for(const e of n.boxes){const i=a(`<< /Type /Annot /Subtype /Widget /FT /Btn /T ${S(e.name||`c${++K}`)} /V /Off /AS /Off /F 4 /Rect [${t(e.x)} ${t($-e.y-e.h)} ${t(e.x+e.w)} ${t($-e.y)}] /P ${b} 0 R /MK << /CA (4) >> /AP << /N << /Yes ${U} 0 R /Off ${Q} 0 R >> >> >>`);R.push(`${i} 0 R`),y.push(`${i} 0 R`)}for(const e of n.texts||[]){const i=e.sum?` /AA << /C << /S /JavaScript /JS (${Y(`AFSimple_Calculate("SUM", new Array(${e.sum.map(u=>`"${u}"`).join(", ")}));`)}) >> >>`:"",p=a(`<< /Type /Annot /Subtype /Widget /FT /Tx /T ${S(e.name)} /V () /DA (/Helv ${t(e.size||11)} Tf 0.06 0.42 0.31 rg) /Q ${e.align??1} /F 4 /Rect [${t(e.x)} ${t($-e.y-e.h)} ${t(e.x+e.w)} ${t($-e.y)}] /P ${b} 0 R /MK << >> /AP << /N ${W(e.w,e.h)} 0 R >>${i} >>`);R.push(`${p} 0 R`),y.push(`${p} 0 R`),e.sum&&A.push(`${p} 0 R`)}c[b-1]=`<< /Type /Page /Parent ${w} 0 R /MediaBox [0 0 ${t(s)} ${t($)}] /Resources << /XObject << /Im0 ${L} 0 R >> >> /Contents ${k} 0 R${R.length?` /Annots [${R.join(" ")}]`:""} >>`,F.push(b)}const q=a(`<< /Fields [${y.join(" ")}] /DA (/Helv 0 Tf 0 g) /NeedAppearances true${A.length?` /CO [${A.join(" ")}]`:""} /DR << /Font << /Helv ${M} 0 R >> >> >>`);c[w-1]=`<< /Type /Pages /Kids [${F.map(n=>`${n} 0 R`).join(" ")}] /Count ${F.length} >>`,c[v-1]=`<< /Type /Catalog /Pages ${w} 0 R${y.length?` /AcroForm ${q} 0 R`:""} /Lang (${f}) /ViewerPreferences << /DisplayDocTitle true >> >>`;const B=[l.encode(`%PDF-1.7
%âãÏÓ
`)],H=[];let I=B[0].length;const g=n=>{B.push(n),I+=n.length};c.forEach((n,s)=>{H.push(I),n&&typeof n=="object"?(g(l.encode(`${s+1} 0 obj
<< ${n.dict} /Length ${n.data.length}>>
stream
`)),g(n.data),g(l.encode(`
endstream
endobj
`))):g(l.encode(`${s+1} 0 obj
${n}
endobj
`))});const G=I;return g(l.encode(`xref
0 ${c.length+1}
0000000000 65535 f 
${H.map(n=>`${String(n).padStart(10,"0")} 00000 n 
`).join("")}trailer
<< /Size ${c.length+1} /Root ${v} 0 R /Info ${J} 0 R >>
startxref
${G}
%%EOF
`)),new Blob(B,{type:"application/pdf"})}
