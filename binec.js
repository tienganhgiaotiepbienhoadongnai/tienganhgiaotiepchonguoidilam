const DATA=window.SITE_DATA;
const fields=DATA.fields, majors=DATA.majors;
const $=s=>document.querySelector(s)||document.createElement('input');
const slug=t=>t.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/đ/g,'d').replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'');
const majorUrl=c=>'/nganh-'+slug(majors.find(m=>m.code===c).vi)+'-tieng-anh-giao-tiep-cho-nguoi-di-lam';
const careerUrl=x=>'/nghe-'+slug(x.title)+'-tieng-anh-giao-tiep-cho-nguoi-di-lam';
let activeField='all';
const savedKey='binec2_saved_majors';
const getSaved=()=>{try{return JSON.parse(localStorage.getItem(savedKey)||'[]')}catch(e){return []}};
const setSaved=a=>{try{localStorage.setItem(savedKey,JSON.stringify(a))}catch(e){}};
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
function renderFields(){
 let html=`<button class="field-btn ${activeField==='all'?'active':''}" data-field="all">Tất cả lĩnh vực · All fields<small>${majors.length} ngành có dữ liệu</small></button>`;
 for(const f of fields){const n=majors.filter(m=>m.field===f.code).length;html+=`<button class="field-btn ${activeField===f.code?'active':''}" data-field="${esc(f.code)}">${esc(f.vi)}<small>${esc(f.en)} · ${n} ngành / lộ trình</small></button>`}
 $('#fieldList').innerHTML=html;
 document.querySelectorAll('[data-field]').forEach(b=>b.onclick=()=>{activeField=b.dataset.field;$('#detail').classList.add('hidden');renderFields();renderMajors()});
}
function renderMajors(){
 const q=$('#search').value.toLocaleLowerCase('vi').trim();
 const level=$('#levelFilter')?.value||'',type=$('#typeFilter')?.value||'';
 let list=majors.filter(m=>(activeField==='all'||m.field===activeField)&&(!level||m.level===level)&&(!type||(m[type]||[]).length>0)&&[m.vi,m.en,m.code,m.description,m.description_en,m.level,...(m.core||[]),...(m.specializations||[]),...(m.careers||[]).map(c=>c.title+' '+c.department),...(m.vocabulary||[]).flatMap(v=>[v.term,v.vi,v.example]),...(m.expressions||[]).flatMap(v=>[v.en,v.vi]),...(m.dialogues||[]).flatMap(d=>[d.title,d.title_en,...(d.lines||[]).flatMap(l=>[l.en,l.vi])])].join(' ').toLocaleLowerCase('vi').includes(q));
 list.sort((a,b)=>$('#sort').value==='code'?a.code.localeCompare(b.code):a.vi.localeCompare(b.vi,'vi'));
 $('#resultCount').textContent=`Hiển thị ${list.length}/${majors.length} ngành và lộ trình · ${getSaved().length} mục đã lưu`;
 const f=fields.find(x=>x.code===activeField);
 $('#sectionTitle').innerHTML=activeField==='all'?'Tất cả ngành đào tạo · All available majors':`${esc(f.vi)} <span class="translation">· ${esc(f.en)}</span>`;
 $('#fieldDescription').textContent=activeField==='all'?'Tìm kiếm là tùy chọn. Bạn cũng có thể chọn trực tiếp lĩnh vực và thẻ ngành bên dưới.':(f.description||'')+' '+(f.description_en||'');
 $('#fieldMeta').innerHTML=activeField!=='all'&&f?.groups?.length?`<div class="field-focus"><b>Nhóm chuyên môn và trọng tâm học tập · Study areas</b><div class="chips">${f.groups.map(x=>`<span class="chip">${esc(x)}</span>`).join('')}</div></div>`:'';
 $('#majorGrid').innerHTML=list.length?list.map(m=>`<article class="major-card" role="button" tabindex="0" data-major="${esc(m.code)}"><span class="code">${m.official_code===false?'MÃ THAM CHIẾU · REFERENCE ID:':'MÃ NGÀNH · MAJOR CODE:'} ${esc(m.code)}</span><h4>${esc(m.vi)}</h4><p class="major-en">${esc(m.en)}</p><p>${esc(m.description)}</p><p>${esc((m.specializations||[]).slice(0,3).join(' · '))}</p><p class="translation">${(m.vocabulary||[]).length} từ · ${(m.dialogues||[]).length} hội thoại · ${(m.practice||[]).length} câu hỏi</p><span class="open-hint">Mở chương học · Open chapter →</span></article>`).join(''):'<div class="empty">Không tìm thấy kết quả · No results found. Hãy xóa từ khóa hoặc chọn lĩnh vực khác.</div>';
 document.querySelectorAll('[data-major]').forEach(c=>{c.onclick=()=>location.href=majorUrl(c.dataset.major);c.onkeydown=e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();location.href=majorUrl(c.dataset.major)}}});
}
function showMajor(code){
 const m=majors.find(x=>x.code===code);if(!m)return;
 const f=fields.find(x=>x.code===m.field);
 const outcomes=(m.learning_outcomes||[]).map(x=>`<li>${esc(x.vi)} <span class="translation">· ${esc(x.en)}</span></li>`).join('');
 const contexts=(m.workplace_contexts||[]).map(x=>`<div class="context"><b>${esc(x.title||x.vi||'')}</b><p>${esc(x.description||x.vi_description||x.en||'')}</p></div>`).join('');
 const careers=(m.careers||[]).map(c=>`<div class="career"><b>${esc(c.title)}</b><br><span class="translation">Phòng ban · Department: ${esc(c.department)}</span></div>`).join('');
 const vocab=(m.vocabulary||[]).map(v=>`<tr><td><b>${esc(v.term)}</b></td><td class="ipa">${esc(v.ipa)}</td><td>${esc(v.vi)}</td><td>${esc(v.example)}<br><span class="translation">${esc(v.translation)}</span></td></tr>`).join('');
 const expressions=(m.expressions||[]).map(x=>`<div class="expression"><div class="en">${esc(x.en)}</div><div>${esc(x.vi)}</div><small class="translation">Ngữ cảnh · Usage: ${esc(x.use)}</small></div>`).join('');
 const dialogues=(m.dialogues||[]).map(d=>`<div class="dialogue"><b>${esc(d.title)} <span class="translation">· ${esc(d.title_en||'Practical conversation')}</span></b><p class="translation">${esc(d.scene)}</p>${(d.lines||[]).map(l=>`<p><span class="speaker">${esc(l.speaker)}:</span> ${esc(l.en)}<br><span class="translation">${esc(l.vi)}</span></p>`).join('')}</div>`).join('');
 const situations=(m.situations||[]).map(s=>`<div class="situation"><b>${esc(s.title)}</b><p>${esc(s.task)}</p><ul>${(s.useful||[]).map(x=>`<li>${esc(x)}</li>`).join('')}</ul></div>`).join('');
 const practice=(m.practice||[]).map((p,i)=>`<div class="situation"><b>Câu hỏi ${i+1} · Question ${i+1}: ${esc(p.question)}</b><div class="answer">${(p.options||[]).map((o,j)=>`<label style="display:block;margin:5px 0"><input type="radio" name="q${i}" value="${j}"> ${esc(o)}</label>`).join('')}</div><button type="button" data-check="${i}">Kiểm tra đáp án · Check answer</button><p id="feedback${i}" aria-live="polite"></p></div>`).join('');
 $('#detail').classList.remove('hidden');
 $('#detail').innerHTML=`<button class="back" id="back" type="button">← Quay lại danh sách · Back to catalogue</button><div><span class="code">${m.official_code===false?'MÃ THAM CHIẾU · REFERENCE ID':'MÃ NGÀNH · MAJOR CODE'} ${esc(m.code)} · ${esc(f?.vi||'')} / ${esc(f?.en||'')}</span><h2>${esc(m.vi)} <span class="translation">· ${esc(m.en)}</span></h2><p>${esc(m.description)}</p><p class="translation">${esc(m.description_en||'')}</p><p><b>Trình độ tiếng Anh đề xuất · Suggested English level:</b> <span class="level-pill">${esc(m.level)}</span></p></div>
 <div class="detail-actions"><button type="button" id="saveMajor" class="${getSaved().includes(m.code)?'saved':''}">${getSaved().includes(m.code)?'★ Đã lưu':'☆ Lưu học liệu'}</button><button type="button" id="printMajor">In / lưu PDF</button><button type="button" id="shareMajor">Chia sẻ bài học</button></div>
 <h3>1. Giới thiệu ngành · Introduction</h3><p>${esc(m.description)}</p><p class="translation">${esc(m.description_en||'')}</p>
 <h3>Kết quả học tập · Learning outcomes</h3><ul>${outcomes||'<li>Nội dung đang được cập nhật.</li>'}</ul>
 <h3>Kiến thức cốt lõi · Core knowledge</h3><div class="chips">${(m.core||[]).map(x=>`<span class="chip">${esc(x)}</span>`).join('')}</div>
 <h3>Chuyên môn / chuyên ngành · Specializations</h3><div class="chips">${(m.specializations||[]).map(x=>`<span class="chip">${esc(x)}</span>`).join('')}</div>
 <h3>Vị trí việc làm sau tốt nghiệp · Career opportunities</h3><p>Ví dụ về phòng ban và chức danh phù hợp. Examples of relevant departments and job titles.</p>${careers}
 <h3>Kiến thức và bối cảnh nơi làm việc · Workplace contexts</h3>${contexts||'<p class="translation">Nội dung đang được cập nhật.</p>'}
 <h3>2. Từ vựng chuyên ngành · Professional vocabulary</h3><p>Mỗi mục gồm từ tiếng Anh, phiên âm IPA, nghĩa tiếng Việt và ví dụ song ngữ.</p><div class="vocab-wrap"><table class="vocab"><thead><tr><th>Tiếng Anh · English</th><th>Phiên âm · IPA</th><th>Nghĩa tiếng Việt · Vietnamese meaning</th><th>Ví dụ · Example</th></tr></thead><tbody>${vocab}</tbody></table></div>
 <h3>3. Mẫu câu giao tiếp · Common expressions</h3><p>Các câu mẫu có thể sử dụng trong môi trường làm việc. Useful expressions for everyday workplace communication.</p>${expressions}
 <h3>4. Hội thoại thực tế · Practical conversations</h3>${dialogues}
 <h3>5. Tình huống thực tế · Real-life workplace situations</h3>${situations}
 <h3>6. Luyện tập và ôn tập · Practice & review</h3>${practice}
 <p class="translation">Ghi chú học thuật · Academic note: Các lộ trình bổ sung là chương học tham khảo được biên soạn để hỗ trợ học tiếng Anh chuyên ngành; mã REF là mã nội bộ, không thay thế mã ngành tuyển sinh. Nội dung cần được đối chiếu với chương trình đào tạo và quy định chuyên môn của từng cơ sở trước khi sử dụng như tài liệu chính thức.</p>`;
 $('#back').onclick=()=>{if(document.body.dataset.pm){location.href='/thu-vien-tieng-anh-giao-tiep-cho-nguoi-di-lam';return}$('#detail').classList.add('hidden');$('#majorGrid').scrollIntoView({behavior:'smooth',block:'start'})};
 $('#saveMajor').onclick=()=>{let a=getSaved();a=a.includes(m.code)?a.filter(x=>x!==m.code):[...a,m.code];setSaved(a);$('#saveMajor').classList.toggle('saved',a.includes(m.code));$('#saveMajor').textContent=a.includes(m.code)?'★ Đã lưu':'☆ Lưu học liệu';$('#resultCount').textContent=`Hiển thị ${document.querySelectorAll('.major-card').length}/${majors.length} ngành và lộ trình · ${a.length} mục đã lưu`;};
 $('#printMajor').onclick=()=>window.print();
 $('#shareMajor').onclick=async()=>{const url=location.origin+majorUrl(m.code);try{if(navigator.share)await navigator.share({title:m.vi+' · '+m.en,text:'Học liệu BINEC: '+m.vi+' / '+m.en,url});else if(navigator.clipboard){await navigator.clipboard.writeText(url);$('#shareMajor').textContent='Đã sao chép liên kết';}}catch(e){}};
 document.querySelectorAll('[data-check]').forEach(b=>b.onclick=()=>{const i=+b.dataset.check,p=m.practice[i],v=document.querySelector(`input[name="q${i}"]:checked`);$('#feedback'+i).textContent=!v?'Hãy chọn một đáp án · Please select an answer.':(+v.value===p.answer?'Chính xác · Correct! ':'Chưa chính xác · Not quite. ')+(p.explanation||'');});
 $('#detail').scrollIntoView({behavior:'smooth',block:'start'});
}

function setupFilters(){
 const levels=[...new Set(majors.map(m=>m.level).filter(Boolean))].sort();
 $('#levelFilter').innerHTML='<option value="">Tất cả trình độ</option>'+levels.map(x=>`<option value="${esc(x)}">${esc(x)}</option>`).join('');
}
let activeCareerIndex=-1;
function careerRows(){
 const rows=[];
 majors.forEach(m=>(m.careers||[]).forEach(c=>rows.push({title:c.title,department:c.department||'',major:m.vi,majorEn:m.en,code:m.code,field:m.field,description:m.description||'',specializations:m.specializations||[],contexts:m.workplace_contexts||[],outcomes:m.learning_outcomes||[],level:m.level||'B1–B2',vocabulary:m.vocabulary||[],expressions:m.expressions||[],dialogues:m.dialogues||[],career:c})));
 return rows;
}
function careerEnglishTitle(title){
 const parts=String(title||'').split('/');
 return parts.length>1?parts.slice(1).join('/').trim():'Professional role';
}
function careerLevel(row){
 const lv=String(row.level||'').toUpperCase();
 if(lv.includes('C1'))return 'B2–C1';
 if(lv.includes('B2'))return 'B1–B2';
 if(lv.includes('B1'))return 'B1';
 return 'A2–B1';
}
function renderCareers(){
 const q=($('#careerSearch')?.value||'').toLocaleLowerCase('vi').trim();
 const field=$('#careerFieldFilter')?.value||'',level=$('#careerLevelFilter')?.value||'';
 const rows=careerRows();
 const filtered=rows.filter(x=>{
  const hay=[x.title,x.department,x.major,x.majorEn,x.code,x.description,...x.specializations,...x.contexts.flatMap(c=>[c.vi,c.en,c.description]),...x.outcomes.flatMap(o=>[o.vi,o.en])].join(' ').toLocaleLowerCase('vi');
  const inferred=careerLevel(x);
  return (!q||hay.includes(q))&&(!field||x.field===field)&&(!level||inferred===level||x.level.toUpperCase().includes(level.replace('–','-')));
 });
 $('#careerCount').textContent=`${filtered.length} hồ sơ phù hợp · ${rows.length} vị trí nghề nghiệp từ ${majors.length} ngành/lộ trình`;
 $('#careerGrid').innerHTML=filtered.length?filtered.map(x=>{
  const idx=rows.indexOf(x), en=careerEnglishTitle(x.title);
  return `<article class="career-card ${idx===activeCareerIndex?'active':''}" role="button" tabindex="0" data-career="${idx}">
   <span class="code">${esc(x.department||'CAREER PATHWAY')} · ${esc(x.code)}</span>
   <b class="career-title">${esc(x.title)}</b><span class="career-en">${esc(en)}</span>
   <p>${esc(x.major)} · ${esc(x.majorEn)}</p>
   <div class="career-tags"><span>${esc(careerLevel(x))}</span><span>${x.vocabulary.length} thuật ngữ</span><span>${x.dialogues.length} hội thoại ngành</span></div>
   <span class="open-hint">Mở hồ sơ nghề nghiệp →</span></article>`;
 }).join(''):'<div class="empty-state">Không tìm thấy vị trí phù hợp. Hãy thử từ khóa rộng hơn hoặc bỏ bộ lọc.</div>';
 document.querySelectorAll('[data-career]').forEach(el=>{
  const open=()=>location.href=careerUrl(careerRows()[+el.dataset.career]);
  el.onclick=open;el.onkeydown=e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();open();}};
 });
}
function showCareer(index){
 const rows=careerRows(),x=rows[index];if(!x)return;activeCareerIndex=index;
 const role=careerEnglishTitle(x.title),field=fields.find(f=>f.code===x.field);
 const responsibilities=x.contexts.length?x.contexts.map(c=>`<div class="detail-box"><b>${esc(c.vi||c.title||'Workplace task')} · ${esc(c.en||'')}</b><p>${esc(c.description||c.vi_description||'Tình huống giao tiếp cần được điều chỉnh theo quy trình của đơn vị.')}</p></div>`).join(''):'<div class="detail-box"><b>Phạm vi công việc</b><p>Đối chiếu bản mô tả công việc thực tế để xác định nhiệm vụ chính, người phối hợp và tiêu chuẩn bàn giao.</p></div>';
 const phrases=(x.expressions||[]).slice(0,5).map(e=>`<div class="sample-line"><b>${esc(e.en)}</b><br><span class="translation">${esc(e.vi)}</span><br><small>${esc(e.use||'Professional communication')}</small></div>`).join('');
 const vocab=(x.vocabulary||[]).slice(0,12).map(v=>`<tr><td><b>${esc(v.term)}</b><br><small>${esc(v.ipa||'')}</small></td><td>${esc(v.vi)}</td><td>${esc(v.example||'')}<br><span class="translation">${esc(v.translation||'')}</span></td></tr>`).join('');
 const dialogue=(x.dialogues||[]).slice(0,2).map(d=>`<div class="detail-box"><b>${esc(d.title)} · ${esc(d.title_en||'Workplace dialogue')}</b><p>${esc(d.scene||'')}</p>${(d.lines||[]).map(l=>`<p><b>${esc(l.speaker)}:</b> ${esc(l.en)}<br><span class="translation">${esc(l.vi)}</span></p>`).join('')}</div>`).join('');
 const outcomes=x.outcomes.map(o=>`<li>${esc(o.vi)} <span class="translation">· ${esc(o.en)}</span></li>`).join('');
 $('#careerDetail').classList.remove('hidden');
 $('#careerDetail').innerHTML=`<button type="button" class="back" id="careerBack">← Đóng hồ sơ / Close profile</button>
 <span class="code">${esc(field?.vi||'Lĩnh vực chuyên môn')} · ${esc(field?.en||'Professional field')} · ${esc(x.code)}</span>
 <h2>${esc(x.title)} <span class="translation">· ${esc(role)}</span></h2>
 <p class="detail-lead">${esc(x.description)}</p>
 <p><b>Ngành/lộ trình liên quan:</b> ${esc(x.major)} · ${esc(x.majorEn)} &nbsp; <span class="level-pill">${esc(careerLevel(x))} · English learning target</span></p>
 <div class="detail-columns">
  <div class="detail-box"><b>Vai trò học tập · Role focus</b><p>Phát triển khả năng tiếp nhận yêu cầu, trao đổi thông tin, giải thích vấn đề, phối hợp với đồng nghiệp/khách hàng và báo cáo kết quả trong bối cảnh ${esc(x.major.toLowerCase())}.</p></div>
  <div class="detail-box"><b>Phòng ban / môi trường · Work setting</b><p>${esc(x.department)}. Người học cần xác minh quy trình, công cụ, tiêu chuẩn và phạm vi trách nhiệm theo nơi làm việc thực tế.</p></div>
 </div>
 <h3>1. Năng lực và kết quả cần đạt · Competencies</h3><ul>${outcomes||'<li>Đọc mô tả công việc thực tế và chuyển thành mục tiêu ngôn ngữ cụ thể.</li>'}</ul>
 <h3>2. Nhiệm vụ giao tiếp tại nơi làm việc · Communication tasks</h3><div class="detail-columns">${responsibilities}</div>
 <h3>3. Bản đồ luyện tập đồng đều 4 kỹ năng · Four-skill map</h3><div class="detail-columns">
  <div class="detail-box"><b>🎧 Listening · Nghe</b><p>Nghe chỉ dẫn, trao đổi nhóm, cập nhật tiến độ hoặc phản hồi của khách hàng. Ghi mục đích, dữ kiện, vấn đề, thời hạn và hành động cần làm.</p><p><b>Sản phẩm:</b> bảng ghi chú và bản tóm tắt miệng.</p></div>
  <div class="detail-box"><b>🗣️ Speaking · Nói</b><p>Đặt câu hỏi làm rõ, xác nhận lại thông tin, trình bày tiến độ, giải thích lựa chọn và xử lý câu hỏi tiếp nối.</p><p><b>Sản phẩm:</b> role-play/ghi âm 2–3 phút.</p></div>
  <div class="detail-box"><b>📖 Reading · Đọc</b><p>Đọc email, biểu mẫu, hướng dẫn, quy trình hoặc tài liệu chuyên môn phù hợp trình độ; tìm thông tin, điều kiện và điểm cần xác minh.</p><p><b>Sản phẩm:</b> bản tóm tắt có trích dẫn dữ kiện.</p></div>
  <div class="detail-box"><b>✍️ Writing · Viết</b><p>Viết email xác nhận, ghi chú bàn giao, báo cáo ngắn hoặc đề xuất hành động; dùng bố cục rõ và giọng điệu phù hợp.</p><p><b>Sản phẩm:</b> văn bản hoàn chỉnh có tự biên tập.</p></div>
 </div>
 <h3>4. Ngôn ngữ nghề nghiệp · Useful language</h3>${phrases||'<p>Học cụm từ từ mục từ vựng và hội thoại trong hồ sơ ngành liên quan; đặt câu mới theo tình huống thực tế.</p>'}
 <h3>5. Từ vựng cốt lõi trong hồ sơ ngành · Vocabulary from source data</h3>${vocab?`<div class="vocab-wrap"><table class="vocab"><thead><tr><th>English / IPA</th><th>Nghĩa tiếng Việt</th><th>Ví dụ sử dụng</th></tr></thead><tbody>${vocab}</tbody></table></div>`:'<p>Chưa có danh sách từ vựng riêng gắn trực tiếp với vị trí này; tham khảo từ điển và hồ sơ ngành liên quan.</p>'}
 <h3>6. Hội thoại tham khảo · Workplace dialogues</h3><div class="detail-columns">${dialogue||'<div class="detail-box"><p>Chọn hội thoại trong hồ sơ ngành liên quan, phân vai, đổi thông tin và thực hiện lại không nhìn văn bản.</p></div>'}</div>
 <h3>7. Bài tập dự án nghề nghiệp · Performance task</h3><div class="detail-box"><b>Tình huống</b><p>Bạn nhận được một yêu cầu công việc có một số thông tin chưa rõ. Hãy đọc yêu cầu, nghe/đọc phần cập nhật, đặt câu hỏi để xác nhận, đề xuất bước xử lý và viết email tóm tắt thỏa thuận.</p><b>Tiêu chí hoàn thành</b><ul><li>Thông tin chính xác và không tự suy diễn dữ kiện còn thiếu.</li><li>Câu hỏi rõ ràng, lịch sự; phản hồi đúng trọng tâm.</li><li>Bài nói có cấu trúc, dễ theo dõi.</li><li>Email nêu rõ việc cần làm, người phụ trách và thời hạn nếu đã được cung cấp.</li></ul></div>
 <p class="site-note">Lưu ý: hồ sơ nghề nghiệp là lộ trình học tiếng Anh ứng dụng được phát triển từ dữ liệu ngành hiện có. Nhiệm vụ minh họa cần được chuyên gia nghề nghiệp/đơn vị sử dụng lao động thẩm định trước khi dùng như mô tả công việc chính thức.</p>`;
 $('#careerBack').onclick=()=>{if(document.body.dataset.pc){location.href='/nghe-nghiep-tieng-anh-giao-tiep-cho-nguoi-di-lam';return}$('#careerDetail').classList.add('hidden');activeCareerIndex=-1;renderCareers();$('#careerGrid').scrollIntoView({behavior:'smooth',block:'start'});};
 $('#careerDetail').scrollIntoView({behavior:'smooth',block:'start'});
}
function setupCareerFilters(){
 const sel=$('#careerFieldFilter');
 sel.innerHTML='<option value="">Tất cả lĩnh vực</option>'+fields.map(f=>`<option value="${esc(f.code)}">${esc(f.vi)}</option>`).join('');
 $('#careerSearch').addEventListener('input',renderCareers);
 $('#careerFieldFilter').addEventListener('change',renderCareers);
 $('#careerLevelFilter').addEventListener('change',renderCareers);
}
function renderDictionary(){
 const q=($('#dictionarySearch')?.value||'').toLocaleLowerCase('vi').trim();const rows=[];
 majors.forEach(m=>(m.vocabulary||[]).forEach(v=>rows.push({...v,major:m.vi,code:m.code})));
 const filtered=rows.filter(x=>(x.term+' '+x.vi+' '+x.ipa+' '+x.example+' '+x.translation+' '+x.major).toLocaleLowerCase('vi').includes(q));
 $('#dictionaryCount').textContent=`${filtered.length} thuật ngữ phù hợp · ${rows.length} mục từ vựng trong dữ liệu hiện tại`;
 $('#dictionaryGrid').innerHTML=filtered.length?filtered.slice(0,180).map(x=>`<article class="directory-item"><b>${esc(x.term)} <span class="translation">${esc(x.ipa||'')}</span></b><small>${esc(x.vi)} · ${esc(x.major)}</small><p><i>${esc(x.example||'')}</i><br>${esc(x.translation||'')}</p></article>`).join(''):'<div class="empty-state">Không tìm thấy thuật ngữ phù hợp.</div>';
 if(filtered.length>180)$('#dictionaryCount').textContent+=` · Đang hiển thị 180 mục đầu tiên; hãy nhập thêm từ khóa để thu hẹp kết quả.`;
}

const SKILL_CONTENT={
 listening:{title:'Listening · Nghe hiểu chủ động',intro:'Nghe để hiểu mục đích, chọn lọc thông tin và phản hồi phù hợp; không chỉ nghe để nhận ra từ đơn lẻ.',steps:[['1. Pre-listening · Chuẩn bị','Xác định người nói, bối cảnh, mục đích; dự đoán từ khóa và loại thông tin cần nghe. Không đọc trước toàn bộ transcript.'],['2. Gist listening · Nghe ý chính','Nghe lượt đầu để trả lời: Ai đang nói? Vấn đề gì? Mục đích của cuộc trao đổi là gì? Bỏ qua từ chưa biết nếu không ảnh hưởng ý chính.'],['3. Detail listening · Nghe chi tiết','Nghe lượt hai để ghi tên, số liệu, thời hạn, điều kiện, nguyên nhân, đề xuất và hành động tiếp theo. Dùng bảng ghi chú thay vì chép từng câu.'],['4. Infer & respond · Suy luận và phản hồi','Nhận diện thái độ, mức độ chắc chắn, hàm ý và điểm chưa rõ; chuẩn bị câu hỏi xác nhận hoặc tóm tắt lại.'],['5. Transcript & shadowing','Chỉ mở transcript sau khi đã nghe; đánh dấu chỗ nghe sai, nối âm, trọng âm và cụm từ; nghe lại và shadowing từng đoạn ngắn.']],practice:'Nghe một cuộc trao đổi 1–3 phút trong bối cảnh đã chọn. Ghi 5 ý chính, 5 dữ kiện, 2 điều chưa rõ; sau đó nói lại nội dung trong 60–90 giây.',output:'Bảng ghi chú có cấu trúc + bản tóm tắt ghi âm + danh sách lỗi nghe cần khắc phục.',check:['Tôi xác định được mục đích trước khi nghe.','Tôi phân biệt được ý chính và chi tiết.','Tôi nhận ra thông tin cần xác nhận.','Tôi có thể tóm tắt mà không nhìn transcript.']},
 speaking:{title:'Speaking · Nói và tương tác',intro:'Mục tiêu là giao tiếp để hoàn thành nhiệm vụ: diễn đạt, hỏi lại, phản hồi, thương lượng và xử lý khi không hiểu.',steps:[['1. Plan · Chuẩn bị ý','Xác định người nghe, mục đích và thông điệp chính; lập dàn ý 3 điểm; chọn từ khóa thay vì viết sẵn toàn bộ bài nói.'],['2. Build fluency · Tăng độ trôi chảy','Luyện nói theo cụm từ và khung câu; dùng signposting như First, The main point is…, To summarise…; ưu tiên truyền đạt rõ trước khi tối ưu độ phức tạp.'],['3. Interact · Tương tác hai chiều','Luyện mở đầu, đặt câu hỏi mở/đóng, xác nhận, diễn đạt lại, đồng tình/không đồng tình lịch sự và mời người khác phát biểu.'],['4. Repair · Xử lý khi giao tiếp đứt quãng','Dùng Could you repeat that? / Let me rephrase that. / Do you mean…?; không giả vờ đã hiểu khi thông tin chưa rõ.'],['5. Record & refine · Ghi âm và cải thiện','Ghi âm 1–3 phút; tự chấm độ rõ, cấu trúc, từ vựng, ngữ pháp, phát âm và tương tác; ghi lại một mục tiêu sửa cho lần nói sau.']],practice:'Thực hiện role-play theo ngữ cảnh đã chọn: tiếp nhận yêu cầu, hỏi làm rõ, trình bày phương án và thống nhất bước tiếp theo. Đổi vai để luyện cả hai phía.',output:'Bản ghi âm/video nói + bảng tự đánh giá + phản hồi của bạn học/giảng viên.',check:['Tôi nói có mở đầu, triển khai và kết luận.','Tôi đặt câu hỏi và phản hồi đúng lúc.','Tôi biết diễn đạt lại khi người nghe chưa hiểu.','Tôi kiểm soát tốc độ, âm cuối và trọng âm câu.']},
 reading:{title:'Reading · Đọc hiểu có chiến lược',intro:'Đọc để lấy thông tin, hiểu cấu trúc, đánh giá độ tin cậy và chuyển nội dung thành hành động hoặc phản hồi.',steps:[['1. Preview · Khảo sát văn bản','Đọc tiêu đề, mục, định dạng, người viết và ngày tháng; xác định loại văn bản, đối tượng đọc và mục đích.'],['2. Skimming · Đọc lướt','Đọc nhanh câu chủ đề, đoạn mở/kết và tiêu đề phụ để nắm luận điểm hoặc cấu trúc tổng thể.'],['3. Scanning · Đọc quét','Tìm tên riêng, số liệu, ngày, điều kiện, yêu cầu, từ khóa hoặc thông tin cần thiết; dùng câu hỏi dẫn đường.'],['4. Intensive reading · Đọc sâu','Phân tích quan hệ nguyên nhân – kết quả, đối chiếu, điều kiện, tham chiếu đại từ, từ nối, quan điểm và bằng chứng.'],['5. Evaluate & summarise · Đánh giá và tóm tắt','Phân biệt dữ kiện và ý kiến; nhận diện thông tin thiếu; tóm tắt bằng lời của mình và ghi nguồn khi sử dụng thông tin.']],practice:'Đọc email, hướng dẫn hoặc văn bản ngắn phù hợp trình độ. Viết một câu nêu ý chính, liệt kê 5 dữ kiện, 2 điểm cần xác minh và tóm tắt 80–120 từ.',output:'Văn bản có chú giải + bảng thông tin cần thiết + bản tóm tắt ngắn.',check:['Tôi xác định được mục đích và cấu trúc văn bản.','Tôi tìm được thông tin cụ thể nhanh.','Tôi suy luận có căn cứ từ ngữ cảnh.','Tôi phân biệt ý kiến, dữ kiện và điều chưa rõ.']},
 writing:{title:'Writing · Viết chính xác và có mục đích',intro:'Viết để người đọc hiểu và hành động: đúng đối tượng, đủ thông tin, mạch lạc, lịch sự và được biên tập kỹ.',steps:[['1. Analyse · Phân tích yêu cầu','Xác định người đọc, mục đích, định dạng, độ dài, giọng điệu và hành động mong muốn; thu thập dữ kiện đã được xác minh.'],['2. Plan · Lập dàn ý','Sắp xếp thông tin theo mức độ quan trọng; dùng bố cục mở đầu – nội dung – hành động tiếp theo; tránh đưa quá nhiều ý vào một đoạn.'],['3. Draft · Viết bản nháp','Viết câu chủ đề rõ; dùng từ nối hợp lý; ưu tiên câu ngắn, chủ động và chính xác; tránh dịch từng chữ từ tiếng Việt.'],['4. Revise · Rà soát nội dung','Kiểm tra đủ ý, logic, thứ tự, tính nhất quán, số liệu/tên riêng và mức độ phù hợp với người đọc.'],['5. Edit & proofread · Biên tập','Kiểm tra ngữ pháp, chính tả, dấu câu, collocations, mạo từ, thì, hòa hợp chủ-vị và định dạng; đọc lại như người nhận.']],practice:'Viết email 120–180 từ trong bối cảnh đã chọn: nêu mục đích, bối cảnh, thông tin chính, đề xuất/ yêu cầu và bước tiếp theo. Sau đó tự biên tập bằng checklist.',output:'Bản nháp và bản cuối + checklist lỗi đã sửa + phản hồi đồng đẳng.',check:['Tôi xác định rõ người đọc và mục đích.','Mỗi đoạn có một trọng tâm.','Thông tin và yêu cầu được trình bày rõ.','Tôi đã biên tập nội dung và ngôn ngữ trước khi gửi.']},
 integration:{title:'Integrated practice · Học tích hợp bốn kỹ năng',intro:'Một nhiệm vụ thực tế phải buộc người học tiếp nhận thông tin, xử lý, trao đổi và tạo sản phẩm; không luyện bốn kỹ năng như bốn môn tách biệt.',steps:[['Giai đoạn 1 · Input','Nghe một cập nhật ngắn và đọc một email/tài liệu cùng chủ đề. Ghi lại dữ kiện, mục đích, vấn đề và những điểm chưa thống nhất.'],['Giai đoạn 2 · Process','So sánh hai nguồn; xác định điểm giống/khác; chọn bằng chứng; lập danh sách câu hỏi cần xác minh.'],['Giai đoạn 3 · Interaction','Thảo luận theo cặp/nhóm; hỏi làm rõ; giải thích lựa chọn; phản hồi quan điểm khác và thống nhất phương án.'],['Giai đoạn 4 · Output','Viết email, biên bản, bản tóm tắt hoặc đề xuất; trình bày miệng sản phẩm và trả lời câu hỏi.'],['Giai đoạn 5 · Feedback & repeat','Dùng rubric chấm bốn kỹ năng; sửa sản phẩm; thực hiện lại một phần với dữ liệu mới để kiểm tra khả năng chuyển giao.']],practice:'Dự án mẫu: nhận yêu cầu từ quản lý/khách hàng, đọc tài liệu nền, nghe cập nhật, họp để làm rõ và viết email xác nhận kế hoạch.',output:'Một bộ hồ sơ gồm ghi chú nghe, chú giải đọc, ghi âm thảo luận và văn bản bàn giao/báo cáo.',check:['Tôi dùng thông tin từ nghe và đọc để chuẩn bị nói/viết.','Tôi không tự thêm dữ kiện không có trong nguồn.','Tôi hoàn thành sản phẩm phù hợp mục đích.','Tôi sửa sản phẩm sau phản hồi.']}
};
const CONTEXT_LABEL={daily:'đời sống hằng ngày',work:'công việc và nghề nghiệp',study:'học tập và nghiên cứu',service:'dịch vụ và khách hàng'};
let activeSkill='listening';
function renderSkillWorkspace(){
 const d=SKILL_CONTENT[activeSkill],level=$('#skillLevel').value,context=CONTEXT_LABEL[$('#skillContext').value];
 const levelNote={A1:'Dùng câu ngắn, tốc độ chậm, chủ đề quen thuộc; cung cấp mẫu câu và từ khóa.',A2:'Dùng đoạn ngắn, cấu trúc quen thuộc; giảm dần gợi ý và tăng câu hỏi follow-up.',B1:'Dùng nội dung rõ ràng, nhiệm vụ độc lập; yêu cầu giải thích và tóm tắt bằng lời của mình.',B2:'Tăng độ dài, tốc độ và độ phức tạp; yêu cầu lập luận, lựa chọn và phản hồi linh hoạt.',C1:'Dùng nguồn dài, nhiều quan điểm và sắc thái; yêu cầu tổng hợp, đánh giá và diễn đạt chính xác.'}[level];
 $('#skillWorkspace').innerHTML=`<h3>${d.title}</h3><p class="skill-intro">${d.intro}</p><div class="site-note"><b>Điều chỉnh hiện tại:</b> ${esc(level)} · Ngữ cảnh ${esc(context)}. ${esc(levelNote)}</div><div class="skill-columns" style="margin-top:14px">${d.steps.map((x,i)=>`<article class="skill-task"><b>${esc(x[0])}</b><p>${esc(x[1])}</p></article>`).join('')}</div><div class="skill-output"><b>Nhiệm vụ thực hành:</b> ${esc(d.practice)}<br><br><b>Sản phẩm cần nộp:</b> ${esc(d.output)}</div><div class="skill-task" style="margin-top:13px"><b>Checklist tự đánh giá</b>${d.check.map((x,i)=>`<label style="display:flex;gap:8px;margin:8px 0;font-size:11px"><input type="checkbox" class="local-skill-check"> ${esc(x)}</label>`).join('')}</div>`;
 document.querySelectorAll('.skill-tab').forEach(b=>{const on=b.dataset.skill===activeSkill;b.classList.toggle('active',on);b.setAttribute('aria-selected',String(on));});
}
function updateSkillProgress(){
 const boxes=[...document.querySelectorAll('.skill-check')],done=boxes.filter(b=>b.checked).length,pct=Math.round(done/boxes.length*100);
 $('#skillProgressText').textContent=`${done}/${boxes.length} nhiệm vụ hoàn thành`;$ ('#skillProgressPct').textContent=pct+'%';$('#skillProgressBar').style.width=pct+'%';
}
$('#search').addEventListener('input',renderMajors);
$('#levelFilter').addEventListener('change',renderMajors);$('#typeFilter').addEventListener('change',renderMajors);
$('#clearFilters').onclick=()=>{$('#search').value='';$('#levelFilter').value='';$('#typeFilter').value='';activeField='all';renderFields();renderMajors()};
setupCareerFilters();$('#dictionarySearch').addEventListener('input',renderDictionary);
$('#sort').onchange=renderMajors;
$('#menuBtn').onclick=()=>{const open=$('#navLinks').classList.toggle('open');$('#menuBtn').setAttribute('aria-expanded',String(open));};
document.querySelectorAll('#navLinks a').forEach(a=>a.addEventListener('click',()=>{$('#navLinks').classList.remove('open');$('#menuBtn').setAttribute('aria-expanded','false')}));
document.querySelectorAll('.skill-tab').forEach(b=>b.addEventListener('click',()=>{activeSkill=b.dataset.skill;renderSkillWorkspace()}));
$('#skillLevel').addEventListener('change',renderSkillWorkspace);$('#skillContext').addEventListener('change',renderSkillWorkspace);
document.querySelectorAll('.skill-check').forEach(b=>b.addEventListener('change',updateSkillProgress));
$('#resetSkillChecks').onclick=()=>{document.querySelectorAll('.skill-check').forEach(b=>b.checked=false);updateSkillProgress()};
renderSkillWorkspace();updateSkillProgress();
$('#fieldCount').textContent=fields.length;$('#majorCount').textContent=majors.length;
setupFilters();renderFields();renderMajors();renderCareers();renderDictionary();
// Support search links from external pages while keeping the page usable without JavaScript.
const params=new URLSearchParams(location.search);if(params.get('q')){$('#search').value=params.get('q');renderMajors();document.querySelector('#library').scrollIntoView();}if(params.get('major')){const target=majors.find(m=>m.code===params.get('major'));if(target){activeField='all';renderFields();renderMajors();showMajor(target.code);}}

/* ===== BINEC additions: free level check, sample lesson, audio, tabs a11y, optional class info ===== */
// Điền thông tin thật vào đây để hiển thị trong mục "Học cùng Thầy Trần"; để trống thì mục tương ứng tự ẩn.
const SITE_PROFILE={teacherBio:'',schedule:'',fees:'',testimonials:[]};
const canSpeak='speechSynthesis' in window;
const spk=t=>canSpeak?`<button type="button" class="spk" data-say="${esc(t)}" aria-label="Nghe phát âm: ${esc(t)}">🔊</button>`:'';
document.addEventListener('click',e=>{const b=e.target.closest('.spk');if(!b)return;try{speechSynthesis.cancel();const u=new SpeechSynthesisUtterance(b.dataset.say);u.lang='en-US';u.rate=.9;speechSynthesis.speak(u)}catch(_){}});
const LEVEL_Q=[['She ___ in a bank.',['work','works','working'],1],['I ___ to the office yesterday.',['go','went','gone'],1],['Could you ___ me the report, please?',['send','sending','sent to'],0],['If the client ___ the deal, we will celebrate.',['sign','signs','will sign'],1],['The meeting has been ___ until Friday.',['postponed','postpone','postponing'],0],['I look forward to ___ from you.',['hear','hearing','heard'],1],['By the time we arrived, the manager ___ the presentation.',['finished','has finished','had finished'],2],['Sales fell sharply; ___, we must cut costs.',['however','consequently','although'],1],['Had we known the risks, we ___ the contract.',['would not have signed','did not sign','will not sign'],0],['The proposal is ___ to approval by the board.',['subject','depend','due of'],0]];
function renderLevelCheck(){
 const box=$('#levelCheck');let i=0,score=0;box.setAttribute('aria-live','polite');
 const ask=()=>{const q=LEVEL_Q[i];box.innerHTML=`<h3>Kiểm tra trình độ nhanh</h3><p class="try-meta">Câu ${i+1}/${LEVEL_Q.length}</p><p class="try-q">${esc(q[0])}</p><div class="try-opts">${q[1].map((o,j)=>`<button type="button" class="try-opt" data-j="${j}">${esc(o)}</button>`).join('')}</div>`;
  box.querySelectorAll('.try-opt').forEach(b=>b.onclick=()=>{if(+b.dataset.j===q[2])score++;i++;i<LEVEL_Q.length?ask():done()})};
 const done=()=>{const band=score<=2?'A1':score<=4?'A2':score<=6?'B1':score<=8?'B2':'C1';
  box.innerHTML=`<h3>Kết quả tham khảo</h3><p class="try-result">${band}</p><p>Bạn đúng ${score}/${LEVEL_Q.length} câu. Đây là ước lượng nhanh theo khung CEFR, không phải chứng chỉ hay đánh giá chính thức.</p><div class="try-actions"><button type="button" class="btn primary" id="useLevel">Xem lộ trình ${band}</button><a class="btn ghost" href="https://zalo.me/0903774745" target="_blank" rel="noopener noreferrer">Nhắn Zalo xin tư vấn lớp</a><button type="button" class="btn ghost" id="retryLevel">Làm lại</button></div>`;
  $('#useLevel').onclick=()=>{$('#skillLevel').value=band;renderSkillWorkspace();$('#skills').scrollIntoView({behavior:'smooth'})};
  $('#retryLevel').onclick=()=>{i=0;score=0;ask()}};
 box.innerHTML='<h3>Kiểm tra trình độ nhanh</h3><p>10 câu trắc nghiệm, khoảng 3 phút, không cần đăng nhập. Kết quả cho bạn mức A1–C1 tham khảo và lộ trình gợi ý.</p><div class="try-actions"><button type="button" class="btn primary" id="startLevel">Bắt đầu</button></div>';
 $('#startLevel').onclick=ask;
}
function renderSample(){
 const m=majors[0],box=$('#sampleLesson');if(!m)return;const d=(m.dialogues||[])[0],p=(m.practice||[])[0];
 box.innerHTML=`<h3>Bài mẫu: ${esc(m.vi)} <span class="translation">· ${esc(m.en)}</span></h3><h4>5 từ vựng đầu tiên</h4><ul class="try-vocab">${(m.vocabulary||[]).slice(0,5).map(v=>`<li><b>${esc(v.term)}</b> <span class="ipa">${esc(v.ipa)}</span> ${spk(v.term)}<br>${esc(v.vi)} · <i>${esc(v.example)}</i></li>`).join('')}</ul>`
 +(d?`<h4>Hội thoại: ${esc(d.title)}</h4>${(d.lines||[]).slice(0,4).map(l=>`<p class="try-line"><b>${esc(l.speaker)}:</b> ${esc(l.en)} ${spk(l.en)}<br><span class="translation">${esc(l.vi)}</span></p>`).join('')}`:'')
 +(p?`<h4>Thử một câu hỏi</h4><fieldset class="try-fs" style="border:0;padding:0;margin:0"><legend class="try-q" style="font-size:15px">${esc(p.question)}</legend>${(p.options||[]).map((o,j)=>`<label style="display:block;margin:6px 0"><input type="radio" name="tryq" value="${j}"> ${esc(o)}</label>`).join('')}</fieldset><button type="button" class="btn ghost" id="tryCheck">Kiểm tra đáp án</button><p class="try-fb" id="tryFb" aria-live="polite"></p>`:'')
 +'<div class="try-actions"><button type="button" class="btn primary" id="openSample">Mở toàn bộ bài học</button></div>';
 $('#openSample').onclick=()=>{location.href=majorUrl(m.code)};
 if(p)$('#tryCheck').onclick=()=>{const v=document.querySelector('input[name="tryq"]:checked');$('#tryFb').textContent=!v?'Hãy chọn một đáp án.':(+v.value===p.answer?'Chính xác. ':'Chưa chính xác. ')+p.explanation};
}
function renderClassInfo(){
 const c=[];const S=SITE_PROFILE;
 if(S.teacherBio)c.push(['Giới thiệu giảng viên',S.teacherBio]);if(S.schedule)c.push(['Lịch học',S.schedule]);if(S.fees)c.push(['Học phí',S.fees]);
 (S.testimonials||[]).forEach(t=>c.push([t.name||'Học viên','“'+t.text+'”']));
 $('#classInfo').innerHTML=c.map(([h,t])=>`<article class="feature"><h3>${esc(h)}</h3><p>${esc(t)}</p></article>`).join('');
}
$('.skill-tabs').addEventListener('keydown',e=>{const t=[...document.querySelectorAll('.skill-tab')],i=t.indexOf(document.activeElement);if(i<0||!['ArrowRight','ArrowLeft'].includes(e.key))return;e.preventDefault();const n=t[(i+(e.key==='ArrowRight'?1:t.length-1))%t.length];n.focus();n.click()});
if(canSpeak){const g=$('#dictionaryGrid');const add=()=>g.querySelectorAll('.directory-item>b:not([data-a])').forEach(b=>{b.dataset.a=1;b.insertAdjacentHTML('beforeend',' '+spk(b.firstChild.textContent.trim()))});new MutationObserver(add).observe(g,{childList:true});add()}
renderLevelCheck();renderSample();renderClassInfo();

;(()=>{const d=document.body.dataset,p=Element.prototype,sv=p.scrollIntoView;p.scrollIntoView=()=>{};
if(d.pf){activeField=d.pf;renderFields();renderMajors()}
if(d.pm)showMajor(d.pm);
if(d.pc)showCareer(careerRows().findIndex(x=>careerUrl(x)===d.pc));
p.scrollIntoView=sv;})();
