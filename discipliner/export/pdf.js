const l=new TextEncoder,t=a=>+(+a).toFixed(2),_=a=>String(a).replace(/([()\\])/g,"\\$1"),S=a=>`<FEFF${[...String(a)].map(p=>p.codePointAt(0).toString(16).padStart(p.codePointAt(0)>65535?5:4,"0")).join("")}>`;async function Z(a){if(typeof CompressionStream>"u")return null;const p=new Blob([a]).stream().pipeThrough(new CompressionStream("deflate"));return new Uint8Array(await new Response(p).arrayBuffer())}export async function buildPdf({title:a="",lang:p="en",pages:O,pad:z=4,meta:v=null}){const c=[],r=n=>c.push(n),T=()=>(c.push(null),c.length),f=(n,s)=>({dict:n,data:typeof s=="string"?l.encode(s):s}),w=T(),M=T(),J=r(`<< /Title ${S(a)} /Producer (Discipliner)${v?` /Keywords ${S(`discipliner:${JSON.stringify(v)}`)}`:""} >>`),E=r("<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica >>"),F=[],g=[],j=[],A=new Map;let K=0;const o=O.flatMap(n=>n.boxes)[0]?.w||14,u=z,H=`[${-u} ${-u} ${t(o+u)} ${t(o+u)}]`,Q=r(f(`/Type /XObject /Subtype /Form /BBox ${H}`,"q Q")),U=r(f(`/Type /XObject /Subtype /Form /BBox ${H}`,`q 0.90 0.96 0.93 rg 0.06 0.42 0.31 RG ${t(o*.1)} w 0 0 ${t(o)} ${t(o)} re B 0.06 0.42 0.31 RG ${t(o*.14)} w 1 J 1 j ${t(o*.2)} ${t(o*.52)} m ${t(o*.42)} ${t(o*.26)} l ${t(o*.8)} ${t(o*.76)} l S Q`)),W=(n,s)=>{const $=`${t(n)}x${t(s)}`;return A.has($)||A.set($,r(f(`/Type /XObject /Subtype /Form /BBox [0 0 ${t(n)} ${t(s)}] /Resources << /Font << /Helv ${E} 0 R >> >>`,"/Tx BMC EMC"))),A.get($)};for(const n of O){const{w:s,h:$,canvas:y}=n,V=y.getContext("2d"),P=y.width,C=y.height,h=V.getImageData(0,0,P,C).data,m=new Uint8Array(P*C*3);for(let e=0,i=0;e<h.length;e+=4)m[i++]=h[e],m[i++]=h[e+1],m[i++]=h[e+2];let x,X="/FlateDecode";x=await Z(m),x||(X="/DCTDecode",x=new Uint8Array(await(await new Promise(e=>y.toBlob(e,"image/jpeg",.93))).arrayBuffer()));const L=r(f(`/Type /XObject /Subtype /Image /Width ${P} /Height ${C} /ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter ${X}`,x)),k=r(f("",`q ${t(s)} 0 0 ${t($)} 0 0 cm /Im0 Do Q`)),b=T(),R=[];for(const e of n.boxes){const i=r(`<< /Type /Annot /Subtype /Widget /FT /Btn /T ${S(e.name||`c${++K}`)} /V /Off /AS /Off /F 4 /Rect [${t(e.x)} ${t($-e.y-e.h)} ${t(e.x+e.w)} ${t($-e.y)}] /P ${b} 0 R /MK << /CA (4) >> /AP << /N << /Yes ${U} 0 R /Off ${Q} 0 R >> >> >>`);R.push(`${i} 0 R`),g.push(`${i} 0 R`)}for(const e of n.texts||[]){const i=e.sum?` /AA << /C << /S /JavaScript /JS (${_(`AFSimple_Calculate("SUM", new Array(${e.sum.map(Y=>`"${Y}"`).join(", ")}));`)}) >> >>`:"",D=r(`<< /Type /Annot /Subtype /Widget /FT /Tx /T ${S(e.name)} /V () /DA (/Helv ${t(e.size||11)} Tf 0.06 0.42 0.31 rg) /Q ${e.align??1} /F 4 /Rect [${t(e.x)} ${t($-e.y-e.h)} ${t(e.x+e.w)} ${t($-e.y)}] /P ${b} 0 R /MK << >> /AP << /N ${W(e.w,e.h)} 0 R >>${i} >>`);R.push(`${D} 0 R`),g.push(`${D} 0 R`),e.sum&&j.push(`${D} 0 R`)}c[b-1]=`<< /Type /Page /Parent ${w} 0 R /MediaBox [0 0 ${t(s)} ${t($)}] /Resources << /XObject << /Im0 ${L} 0 R >> >> /Contents ${k} 0 R${R.length?` /Annots [${R.join(" ")}]`:""} >>`,F.push(b)}const q=r(`<< /Fields [${g.join(" ")}] /DA (/Helv 0 Tf 0 g) /NeedAppearances true${j.length?` /CO [${j.join(" ")}]`:""} /DR << /Font << /Helv ${E} 0 R >> >> >>`);c[w-1]=`<< /Type /Pages /Kids [${F.map(n=>`${n} 0 R`).join(" ")}] /Count ${F.length} >>`,c[M-1]=`<< /Type /Catalog /Pages ${w} 0 R${g.length?` /AcroForm ${q} 0 R`:""} /Lang (${p}) /ViewerPreferences << /DisplayDocTitle true >> >>`;const B=[l.encode(`%PDF-1.7
%âãÏÓ
`)],N=[];let I=B[0].length;const d=n=>{B.push(n),I+=n.length};c.forEach((n,s)=>{N.push(I),n&&typeof n=="object"?(d(l.encode(`${s+1} 0 obj
<< ${n.dict} /Length ${n.data.length}>>
stream
`)),d(n.data),d(l.encode(`
endstream
endobj
`))):d(l.encode(`${s+1} 0 obj
${n}
endobj
`))});const G=I;return d(l.encode(`xref
0 ${c.length+1}
0000000000 65535 f 
${N.map(n=>`${String(n).padStart(10,"0")} 00000 n 
`).join("")}trailer
<< /Size ${c.length+1} /Root ${M} 0 R /Info ${J} 0 R >>
startxref
${G}
%%EOF
`)),new Blob(B,{type:"application/pdf"})}
