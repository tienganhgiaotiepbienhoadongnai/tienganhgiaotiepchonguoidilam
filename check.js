const fs=require('fs'),{JSDOM}=require('jsdom');
const files=fs.readdirSync('.').filter(f=>f.endsWith('.html')&&!/^(template|google|yandex)/.test(f));
const T=new Set,D=new Set;let dt=0,dd=0,bad=0,err=[];
for(const f of files){const q=new JSDOM(fs.readFileSync(f,'utf8')).window.document,m=n=>q.querySelector(`meta[name=${n}]`)?.content||'';
 const t=q.title,d=m('description');dt+=T.has(t);dd+=D.has(d);T.add(t);D.add(d);
 if(t.length>60||d.length<120||d.length>158||q.querySelectorAll('h1').length!==1||!q.body.textContent.includes('#'))err.push(`${f} t=${t.length} d=${d.length} h1=${q.querySelectorAll('h1').length}`);
 q.querySelectorAll('a[href^="/"],link[href^="/"],script[src^="/"]').forEach(e=>{const u=(e.getAttribute('href')||e.getAttribute('src')).split(/[?#]/)[0].slice(1)||'index';if(!fs.existsSync(u)&&!fs.existsSync(u+'.html')){bad++;console.log(f,u)}})}
console.log({pages:files.length,dupTitle:dt,dupDesc:dd,broken:bad,errors:err.length,sample:err.slice(0,5)});
process.exit(dt||dd||bad||err.length?1:0);
