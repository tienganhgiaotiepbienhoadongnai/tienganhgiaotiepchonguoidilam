const fs=require('fs'),crypto=require('crypto'),{JSDOM}=require('jsdom');
const X2=require('./content.js'),S=X2.S;
const C=require('./seo.config.json'),tpl=fs.readFileSync('template.html','utf8');
const js=fs.readFileSync('data.js','utf8')+fs.readFileSync('binec.js','utf8');
const dom=new JSDOM(tpl,{runScripts:'outside-only',url:C.url+'/'}),w=dom.window;
w.Element.prototype.scrollIntoView=()=>{};
w.eval(js+';window.X={fields,majors,rows:careerRows(),slug,majorUrl,careerUrl,showMajor,showCareer,field:c=>{activeField=c;renderFields();renderMajors()}}');
const X=w.X,base=w.document.documentElement.outerHTML;
const cut=(t,n)=>t.length<=n?t:t.slice(0,n-1).replace(/\s+\S*$/,'')+'…';
const addr=`${C.street}, ${C.city}`;
const pages=C.tabs.map(t=>({...t,path:t.slug?'/'+t.slug+S:'/'}));
const add=(o)=>pages.push(o),seen=new Set();
const meta=(kind,name,extra)=>{let t=`${kind} ${name}`;t=cut(t,60);if(seen.has(t))t=cut(name,52)+' '+seen.size;seen.add(t);
 return{title:t,desc:cut(`${extra}: ${name}. Học tiếng Anh giao tiếp song ngữ Việt – Anh cho người đi làm, từ vựng và mẫu câu công việc. Lớp tại Biên Hoà: ${C.phone}.`,158),keywords:`tiếng anh ${name.toLowerCase()}, ${C.keywords}`,tags:'#'+X.slug(name).replace(/(^|-)(\w)/g,(m,a,b)=>b.toUpperCase())}};
for(const m of X.majors)add({...meta('Tiếng Anh ngành',m.vi,'Bài học ngành'),path:X.majorUrl(m.code),pm:m.code,type:'Course',field:m.field,name:m.vi});
for(const f of X.fields.filter(f=>X.majors.some(m=>m.field===f.code)))add({...meta('Lĩnh vực',f.vi,'Chuyên mục'),path:'/linh-vuc-'+X.slug(f.vi)+S,pf:f.code,field:f.code,name:f.vi});
const cnt={};X.rows.forEach(x=>cnt[x.title]=(cnt[x.title]||0)+1);
const done=new Set();for(const x of X.rows)if(!done.has(x.title)&&done.add(x.title))add({...meta('Tiếng Anh nghề',x.title,'Bài viết nghề'),path:X.careerUrl(x),pc:X.careerUrl(x),type:'Article',field:x.field,name:x.title});
if(new Set(pages.map(p=>p.path)).size!==pages.length)throw Error('Trùng URL');
const navMap={};C.tabs.forEach(t=>t.sections.forEach(s=>navMap['#'+s]=t.slug?'/'+t.slug+S:'/'));
let old={};try{old=require('./lastmod.json')}catch{}
const today=new Date().toISOString().slice(0,10),lm={};
(async()=>{for(const p of pages){
 await new Promise(r=>setImmediate(r));
 const d=new JSDOM(base,{url:C.url+p.path}),q=d.window.document,$=s=>q.querySelector(s);
 const keep=p.sections||(p.pc?['careers']:['library']);
 q.querySelectorAll('main>*').forEach(s=>{if(s.tagName==='SECTION'?!keep.includes(s.id):p.path!=='/')s.remove()});
 if(p.pm||p.pc||p.pf){
  if(p.pf)X.field(p.pf); else if(p.pm)X.showMajor(p.pm); else X.showCareer(X.rows.findIndex(x=>X.careerUrl(x)===p.pc));
  if(p.pf){for(const id of ['fieldList','majorGrid','sectionTitle','fieldMeta']){const e=$('#'+id);if(e)e.innerHTML=w.document.getElementById(id).innerHTML}X.field('all')}
  else{const id=p.pm?'detail':'careerDetail',e=$('#'+id);e.innerHTML=w.document.getElementById(id).innerHTML;e.classList.remove('hidden');
   for(let n=e;n.tagName!=='SECTION';n=n.parentElement)[...n.parentElement.children].forEach(c=>{if(c!==n)c.remove()});}
  Object.assign(q.body.dataset,p.pm?{pm:p.pm}:p.pc?{pc:p.pc}:{pf:p.pf});
 }
 if(p.path!=='/'){const h=(p.pm||p.pc)?$('main h2, main h3'):$('main h2');const n=q.createElement('h1');n.className='as-h2';
  if(p.pf){n.textContent='Tiếng Anh lĩnh vực '+p.name;$('main section').prepend(n)}else if(h){n.innerHTML=h.innerHTML;h.replaceWith(n)}}
 q.querySelectorAll('main h1').forEach((h,i)=>{if(i){const n=q.createElement('h2');n.innerHTML=h.innerHTML;h.replaceWith(n)}});
 q.querySelectorAll('a[href^="#"]').forEach(a=>{const u=navMap[a.getAttribute('href')];if(u)a.setAttribute('href',u)});
 q.querySelectorAll('[href],[src]').forEach(e=>['href','src'].forEach(k=>{const v=e.getAttribute(k);if(v&&!/^([a-z]+:|\/|#)/i.test(v))e.setAttribute(k,'/'+v)}));
 const rel=pages.filter(o=>o!==p&&(p.field?o.field===p.field:o.sections));
 const more=(p.path==='/'?pages.filter(o=>o.sections&&o!==p):[...rel.slice(0,12),...pages.filter(o=>o.sections&&o!==p&&p.field)]);
 const hubs=['/thu-vien'+S,'/nghe-nghiep'+S].includes(p.path)?pages.filter(o=>p.path==='/thu-vien'+S?o.pm||o.pf:o.pc):[];
 const label=o=>o.name||(o.slug===''?'Trang chủ':o.title);
 const extra=p.path==='/'?X2.links:p.slug==='lop-hoc'?X2.lop:p.pm?X2.major(p.path.slice(7,-S.length)):'';if(extra)$('main').insertAdjacentHTML('beforeend',extra);
 $('main').insertAdjacentHTML('beforeend',`<section class="block"><div class="wrap">${p.path==='/'?'':`<nav aria-label="Breadcrumb"><a href="/">Trang chủ</a> / ${label(p)}</nav>`}<h2>Khám phá thêm</h2><ul>${[...new Set([...more,...hubs])].map(o=>`<li><a href="${o.path}">${label(o)}</a></li>`).join('')}</ul><p><b>${C.name}</b> – ${addr} – <a href="tel:${C.phone.replace(/ /g,'')}">${C.phone}</a></p><p>${C.hashtags} ${p.tags}</p></div></section>`);
 q.head.querySelectorAll('title,meta[name=description],meta[name=keywords],meta[name^=twitter],meta[property^="og:"],link[rel=canonical],script[type="application/ld+json"]').forEach(e=>e.remove());
 const url=C.url+p.path,a=s=>s.replace(/&/g,'&amp;').replace(/"/g,'&quot;');
 const org={'@type':['Organization','LocalBusiness'],'@id':C.url+'/#org',name:C.name,url:C.url+'/',telephone:'+84903774745',image:C.url+'/og.jpg',address:{'@type':'PostalAddress',streetAddress:C.street,addressLocality:C.city,addressCountry:'VN'},areaServed:'Biên Hoà',geo:{'@type':'GeoCoordinates',latitude:10.967727,longitude:106.893912},sameAs:['https://zalo.me/0903774745']};
 const g=[org,{'@type':'WebSite','@id':C.url+'/#web',name:C.name,url:C.url+'/'},{'@type':'WebPage',url,name:p.title,description:p.desc,inLanguage:'vi',isPartOf:{'@id':C.url+'/#web'}},{'@type':'BreadcrumbList',itemListElement:[['Trang chủ',C.url+'/'],...(p.path==='/'?[]:[[label(p),url]])].map(([name,item],i)=>({'@type':'ListItem',position:i+1,name,item}))}];
 if(p.type==='Course')g.push({'@type':'Course',name:p.title,description:p.desc,provider:{'@id':C.url+'/#org'}});
 if(p.type==='Article')g.push({'@type':'Article',headline:p.title,description:p.desc,image:C.url+'/og.jpg',author:{'@id':C.url+'/#org'}});
 if((p.slug==='lien-he'||p.slug==='lop-hoc')){const f=[...q.querySelectorAll('#join details')].map(x=>({'@type':'Question',name:x.querySelector('summary').textContent.trim(),acceptedAnswer:{'@type':'Answer',text:x.textContent.replace(x.querySelector('summary').textContent,'').trim()}}));if(f.length)g.push({'@type':'FAQPage',mainEntity:f})}
 const og=[['og:title',p.title],['og:description',p.desc],['og:url',url],['og:type',p.type==='Article'?'article':'website'],['og:image',C.url+'/og.jpg'],['og:locale','vi_VN']];
 q.head.insertAdjacentHTML('beforeend',`<title>${a(p.title)}</title><meta name="description" content="${a(p.desc)}"><link rel="canonical" href="${url}">${og.map(([k,v])=>`<meta property="${k}" content="${a(v)}">`).join('')}<meta name="twitter:card" content="summary_large_image"><meta name="twitter:title" content="${a(p.title)}"><meta name="twitter:description" content="${a(p.desc)}"><meta name="twitter:image" content="${C.url}/og.jpg"><script type="application/ld+json">${JSON.stringify({'@context':'https://schema.org','@graph':g})}</script>`);
 if(p.path==='/')q.head.insertAdjacentHTML('afterbegin',`<script>(()=>{const m=${JSON.stringify(navMap)},s=new URLSearchParams(location.search),h=location.hash;if(s.get('q'))location.replace('/thu-vien-tieng-anh-giao-tiep-cho-nguoi-di-lam'+location.search);else if(s.get('major'))location.replace('/thu-vien-tieng-anh-giao-tiep-cho-nguoi-di-lam'+location.search);else if(m[h]&&m[h]!=='/')location.replace(m[h])})()</script>`);
 let html='<!doctype html>\n'+q.documentElement.outerHTML.replace(/(Số )?19\/6 Đường Thầy Trần, khu phố 6, phường Long Bình, (thành phố|tp|TP) Đồng Nai/gi,addr).replace(/href="\/(hoc-thu|thu-vien|nghe-nghiep|tu-dien|ky-nang|giang-vien|gioi-thieu|lien-he)(?=["?#])/g,(m,a)=>`href="/${a}${S}`).replace(/Biên Hòa/g,'Biên Hoà').replace(/0903[ .]?774[ .]?745(?![^<]*")/g,m=>m)+'\n';
 fs.writeFileSync((p.path.slice(1)||'index')+'.html',html);
 const h=crypto.createHash('md5').update(html).digest('hex');
 lm[p.path]=old[p.path]?.h===h?old[p.path]:{h,d:today};
 d.window.close();
}
fs.writeFileSync('lastmod.json',JSON.stringify(lm,null,1));
fs.writeFileSync('sitemap.xml','<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n'+pages.map(p=>`<url><loc>${C.url+p.path}</loc><lastmod>${lm[p.path].d}</lastmod></url>`).join('\n')+'\n</urlset>\n');
fs.writeFileSync('llms.txt',`# ${C.name}\n${addr} – ${C.phone}\n\n`+pages.map(p=>`- [${p.title}](${C.url+p.path})`).join('\n')+'\n');
fs.writeFileSync('_redirects','/template / 301\n/template.html / 301\n'+[...new Set([...C.tabs.filter(t=>t.slug&&t.slug!=='lop-hoc').map(t=>`/${t.slug} /${t.slug}${S} 301`),...X.majors.map(m=>X.majorUrl(m.code)).map(u=>`${u.slice(0,-S.length)} ${u} 301`),...pages.filter(o=>o.pf).map(o=>`${o.path.slice(0,-S.length)} ${o.path} 301`),...X.rows.map(x=>`/nghe-${X.slug(x.title+' '+x.code)} ${X.careerUrl(x)} 301`)])].join('\n')+'\n');
})();
