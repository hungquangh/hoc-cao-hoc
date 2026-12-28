/* Ô gõ lời giải có công thức kiểu MathType. Công thức nằm trong bài như một chữ, bấm vào để sửa.
   Dùng: const s=soan(khung,{id,giaTri,doi,tex}); s.value là chữ thường, công thức đặt trong $...$.
   Bộ gõ công thức là MathLive 0.111.4 (giấy phép MIT), chỉ tải khi mở lần đầu. */
window.soan=(()=>{
const GOC=new URL('mathlive/',document.currentScript.src).href;
/* [mã chèn, tên đọc, mặt nút nếu khác]; #@ là phần đang chọn hoặc vừa gõ, #? là ô trống */
const NHOM=[
 ['Cơ bản',[['\\frac{#@}{#?}','phân số','\\frac{a}{b}'],['#@^{#?}','số mũ','x^{n}'],['#@_{#?}','chỉ số dưới','x_{n}'],['#@_{#?}^{#?}','chỉ số trên và dưới','x_{n}^{m}'],['\\sqrt{#@}','căn bậc hai','\\sqrt{x}'],['\\sqrt[#?]{#@}','căn bậc n','\\sqrt[n]{x}'],['\\left(#@\\right)','ngoặc tròn','(x)'],['\\left[#@\\right]','ngoặc vuông','[x]'],['\\left|#@\\right|','giá trị tuyệt đối','|x|'],['\\cdot','nhân chấm'],['\\times','nhân chéo'],['\\pm','cộng trừ'],['\\sin','sin'],['\\cos','cos'],['\\tan','tan'],['\\ln','ln'],['e^{#?}','e mũ','e^{x}']]],
 ['Giải tích',[['\\int #?\\,d#?','tích phân','\\int'],['\\int_{#?}^{#?}#?\\,d#?','tích phân có cận','\\int_{a}^{b}'],['\\iint_{#?}','tích phân hai lớp','\\iint'],['\\iiint_{#?}','tích phân ba lớp','\\iiint'],['\\oint_{#?}','tích phân kín','\\oint'],['\\frac{d#?}{d#?}','đạo hàm','\\frac{df}{dx}'],['\\frac{d^{2}#?}{d#?^{2}}','đạo hàm bậc hai','\\frac{d^2f}{dx^2}'],['\\frac{\\partial #?}{\\partial #?}','đạo hàm riêng','\\frac{\\partial f}{\\partial x}'],['\\frac{\\partial^{2}#?}{\\partial #?^{2}}','đạo hàm riêng bậc hai','\\frac{\\partial^2f}{\\partial x^2}'],['\\partial','d tròn'],['\\sum_{#?}^{#?}','tổng','\\sum_{i}^{n}'],['\\lim_{#?\\to #?}','giới hạn','\\lim_{x\\to 0}'],['\\left.#@\\right|_{#?}^{#?}','thế cận','\\big|_{a}^{b}'],['\\dot{#@}','đạo hàm theo thời gian','\\dot{q}'],['\\ddot{#@}','đạo hàm bậc hai theo thời gian','\\ddot{q}']]],
 ['Vectơ',[['\\vec{#@}','vectơ mũi tên','\\vec{a}'],['\\mathbf{#@}','vectơ chữ đậm','\\mathbf{a}'],['\\hat{\\mathbf{#@}}','vectơ đơn vị','\\hat{\\mathbf{r}}'],['\\nabla','nabla'],['\\nabla\\cdot','div','\\nabla\\cdot'],['\\nabla\\times','rot','\\nabla\\times'],['\\nabla^{2}','Laplace','\\nabla^2'],['\\cdot','tích vô hướng'],['\\times','tích có hướng'],['\\parallel','song song'],['\\perp','vuông góc'],['\\left|\\vec{#@}\\right|','độ lớn vectơ','|\\vec{a}|'],['\\begin{pmatrix}#? & #?\\\\ #? & #?\\end{pmatrix}','ma trận 2×2','\\begin{pmatrix}a&b\\\\c&d\\end{pmatrix}'],['\\begin{vmatrix}#? & #? & #?\\\\ #? & #? & #?\\\\ #? & #? & #?\\end{vmatrix}','định thức 3×3','\\det']]],
 ['Hy Lạp',['alpha','beta','gamma','delta','varepsilon','eta','theta','kappa','lambda','mu','nu','xi','pi','rho','sigma','tau','varphi','phi','chi','psi','omega','Gamma','Delta','Theta','Lambda','Sigma','Phi','Psi','Omega'].map(x=>['\\'+x,x])],
 ['Kí hiệu',[['=','bằng'],['\\ne','khác'],['\\approx','xấp xỉ'],['\\le','nhỏ hơn hoặc bằng'],['\\ge','lớn hơn hoặc bằng'],['\\ll','rất nhỏ hơn'],['\\gg','rất lớn hơn'],['\\sim','cỡ'],['\\propto','tỉ lệ với'],['\\equiv','đồng nhất'],['\\infty','vô cùng'],['\\to','tiến tới'],['\\Rightarrow','suy ra'],['\\Leftrightarrow','tương đương'],['\\in','thuộc'],['\\hbar','h gạch'],['\\ell','l viết'],['\\varepsilon_0','epsilon không'],['\\mu_0','muy không'],['^{\\circ}','độ','{}^{\\circ}'],['\\cdot10^{#?}','nhân 10 mũ','{\\cdot}10^{n}'],['\\text{#?}','chữ thường, đơn vị','\\text{chữ}']]]
];
let nap;
const tai=()=>nap||=new Promise((ok,no)=>{const s=document.createElement('script');s.src=GOC+'mathlive.min.js';s.onerror=()=>{nap=null;no(new Error('mang'))};
 s.onload=()=>{const M=window.MathfieldElement;M.fontsDirectory=GOC+'fonts';M.soundsDirectory=null;M.decimalSeparator=',';ok()};document.head.append(s)});
/* mã riêng của MathLive về LaTeX thông thường để trang vẽ được và máy chấm đọc được */
const gon=t=>t.replace(/\\(?:mleft|left)(?![a-zA-Z])/g,'\\left').replace(/\\(?:mright|right)(?![a-zA-Z])/g,'\\right').replace(/\\(differentialD|capitalDifferentialD|exponentialE|imaginaryI|imaginaryJ)(?![a-zA-Z])\s*/g,(_,x)=>({differentialD:'d',capitalDifferentialD:'D',exponentialE:'e',imaginaryI:'i',imaginaryJ:'j'})[x]).replace(/\$/g,'').replace(/\s+/g,' ').trim();

return(k,{id,giaTri='',doi,tex})=>{
 k.innerHTML=`<div class="cong"><button type="button" class="mo-ct" title="Alt và dấu =">Chèn công thức</button><span class="soft sm">Bấm vào công thức đã chèn để sửa.</span></div>
 <div class="soan" id="t-${id}" contenteditable="true" role="textbox" aria-multiline="true" aria-label="Lời giải của bạn" data-moi="Gõ lời giải ở đây"></div>
 <div class="bo-go" hidden role="group" aria-label="Bộ gõ công thức"><div class="o-ct"></div><p class="bad sm" aria-live="polite"></p><div class="row"><button type="button" class="pri chen">Chèn vào bài</button><button type="button" class="thoi">Huỷ</button><button type="button" class="nho xoa-ct" hidden>Xoá công thức</button></div><div class="nhom" role="tablist" aria-label="Nhóm kí hiệu">${NHOM.map((n,i)=>`<button type="button" role="tab" aria-selected="${!i}" data-n="${i}">${n[0]}</button>`).join('')}</div><div class="phim"></div></div>`;
 const $=s=>k.querySelector(s),o=$('.soan'),b=$('.bo-go'),loi=$('.bad');let mf,dang=null,cho=null;

 const the=t=>{const e=document.createElement('span');e.className='ct-the';e.contentEditable='false';e.tabIndex=0;e.setAttribute('role','button');dat(e,t);return e};
 const dat=(e,t)=>{e.dataset.tex=t;e.innerHTML=tex(t,false);e.setAttribute('aria-label','Sửa công thức '+t)};
 const manh=s=>{const f=document.createDocumentFragment();s.split(/(\$\$[^$]+\$\$|\$[^$\n]+\$)/).forEach((p,i)=>{if(i%2)f.append(the(p.replace(/^\$+|\$+$/g,'')));else if(p)f.append(p)});if(f.lastChild?.nodeType===1)f.append('\u200b');return f};
 const doc=()=>{
  const d=[''];let co=false,sau=false;
  const di=n=>{for(const c of n.childNodes){
   if(c.nodeType===3){const t=c.data.replace(/[\u200b\ufeff]/g,'').replace(/\u00a0/g,' ');if(!t)continue;if(sau){d.push('');sau=false}co=true;const l=t.split('\n');d[d.length-1]+=l[0];d.push(...l.slice(1))}
   else if(c.nodeType!==1)continue;
   else if(c.classList.contains('ct-the')){if(sau){d.push('');sau=false}co=true;d[d.length-1]+='$'+c.dataset.tex+'$'}
   else if(c.tagName==='BR'){if(sau){d.push('');sau=false}if(c.nextSibling){d.push('');co=true}}
   else if(/^(DIV|P|LI)$/.test(c.tagName)){if(co||sau)d.push('');co=true;sau=false;di(c);sau=true}
   else di(c)}};
  di(o);return d.join('\n').replace(/\s+$/,'')};
 const luu=()=>{const v=doc();o.classList.toggle('trong',!v&&!o.querySelector('.ct-the')&&o.textContent.replace(/\u200b/g,'')==='');doi(v)};
 const nho=()=>{const s=getSelection();if(s.rangeCount&&(b.hidden||s.isCollapsed)&&o.contains(s.getRangeAt(0).commonAncestorContainer))cho=s.getRangeAt(0).cloneRange()};
 const tro=r=>{const s=getSelection();s.removeAllRanges();s.addRange(r);cho=r.cloneRange()};
 const chen=f=>{let r=cho;if(!r||!o.contains(r.commonAncestorContainer)){r=document.createRange();r.selectNodeContents(o);r.collapse(false)}r.deleteContents();const cuoi=f.lastChild;r.insertNode(f);const m=document.createRange();if(cuoi.nodeType===3)m.setStart(cuoi,cuoi.data.length);else m.setStartAfter(cuoi);m.collapse(true);o.focus({preventScroll:true});tro(m);luu()};

 o.append(manh(giaTri));o.classList.toggle('trong',!giaTri);
 o.oninput=()=>{luu();nho()};o.onkeyup=o.onmouseup=o.onblur=nho;
 o.addEventListener('beforeinput',e=>{if(/^format|^insertFromDrop/.test(e.inputType))e.preventDefault()});
 o.onpaste=e=>{e.preventDefault();nho();const t=e.clipboardData.getData('text/plain').replace(/\r/g,'');if(t)chen(manh(t))};
 const chep=e=>{const s=getSelection();if(!s.rangeCount||s.isCollapsed)return;const t=document.createElement('div');t.append(s.getRangeAt(0).cloneContents());t.querySelectorAll('.ct-the').forEach(x=>x.replaceWith('$'+x.dataset.tex+'$'));t.querySelectorAll('br').forEach(x=>x.replaceWith('\n'));t.querySelectorAll('div,p').forEach(x=>x.prepend('\n'));e.clipboardData.setData('text/plain',t.textContent.replace(/\u200b/g,''));e.preventDefault();if(e.type==='cut'){s.getRangeAt(0).deleteContents();luu()}};
 o.oncopy=o.oncut=chep;
 o.onclick=e=>{const t=e.target.closest('.ct-the');if(t)mo(t)};
 o.onkeydown=e=>{const t=e.target.closest?.('.ct-the');if(t&&(e.key==='Enter'||e.key===' ')){e.preventDefault();mo(t)}else if(e.altKey&&e.key==='='){e.preventDefault();nho();mo()}};

 async function mo(t=null){
  /* đang gõ dở: bấm lại thì giữ nguyên, bấm công thức khác thì chèn cái đang gõ trước */
  if(!b.hidden&&mf){if(t===dang){mf.focus();return}if(gon(mf.value)){xong();if(!b.hidden)return}}
  if(dang)dang.classList.remove('dang');dang=t;if(t){t.classList.add('dang');cho=document.createRange();cho.setStartAfter(t);cho.collapse(true)}loi.textContent='';b.hidden=false;
  $('.chen').textContent=t?'Cập nhật':'Chèn vào bài';$('.xoa-ct').hidden=!t;
  /* mỗi lần mở là một ô mới: dùng lại ô cũ thì có lúc nó tưởng vẫn đang có con trỏ */
   if(!window.MathfieldElement)$('.o-ct').textContent='Đang mở bộ gõ…';
   try{await tai()}catch{$('.o-ct').textContent='';loi.textContent='Chưa tải được bộ gõ. Kiểm tra mạng rồi bấm "Chèn công thức" lần nữa.';return}
   if(b.hidden||dang!==t)return;
   mf=document.createElement('math-field');mf.setAttribute('aria-label','Công thức');mf.mathVirtualKeyboardPolicy=matchMedia('(pointer:coarse)').matches?'auto':'manual';mf.smartFence=true;mf.defaultMode='math';
    $('.o-ct').replaceChildren(mf);mf.menuItems=[];
    /* gõ dx/dt phải ra một phân số: bỏ các phím tắt coi d là toán tử riêng */
    mf.inlineShortcuts=Object.fromEntries(Object.entries(mf.inlineShortcuts).filter(([,v])=>!/differentialD/.test(typeof v==='string'?v:v?.value||'')));
    mf.addEventListener('keydown',e=>{if(e.key==='Enter'){e.preventDefault();e.stopPropagation();xong()}else if(e.key==='Escape'&&mf.mode!=='latex'){e.preventDefault();dong()}},true);if(!$('.phim').children.length)bang(0);
  mf.value=dang?.dataset.tex||'';mf.focus();b.scrollIntoView({block:'nearest'});
 }
 const dong=()=>{window.mathVirtualKeyboard?.hide?.();mf?.remove();mf=null;if(dang)dang.classList.remove('dang');dang=null;b.hidden=true;o.focus({preventScroll:true});if(cho&&o.contains(cho.startContainer))tro(cho)};
 function xong(){
  const v=gon(mf.value);
  if(/\\placeholder/.test(v)){loi.textContent='Công thức còn ô trống. Điền nốt hoặc xoá ô đó.';mf.focus();return}
  if(!v){if(dang)bo();else dong();return}
  if(dang){dat(dang,v);const r=document.createRange();r.setStartAfter(dang);r.collapse(true);cho=r;luu();dong()}
  else{const f=document.createDocumentFragment();f.append(the(v),' ');chen(f);dong()}
 }
 function bo(){const t=dang;const r=document.createRange();r.setStartBefore(t);r.collapse(true);cho=r;t.remove();luu();dong()}
 const bang=i=>{b.querySelectorAll('[role=tab]').forEach((x,j)=>x.setAttribute('aria-selected',i===j));$('.phim').innerHTML=NHOM[i][1].map(([c,ten,mat],j)=>`<button type="button" data-p="${i}-${j}" title="${ten}" aria-label="${ten}">${tex(mat||c,false)}</button>`).join('')};
 b.addEventListener('pointerdown',e=>{if(e.target.closest('.nhom button,.phim button'))e.preventDefault()});
 b.addEventListener('mousedown',e=>{if(e.target.closest('.nhom button,.phim button'))e.preventDefault()});
 $('.nhom').onclick=e=>{const x=e.target.closest('button');if(x)bang(+x.dataset.n)};
 $('.phim').onclick=e=>{const x=e.target.closest('button');if(!x||!mf)return;const[i,j]=x.dataset.p.split('-');loi.textContent='';mf.insert(NHOM[i][1][j][0],{focus:true,selectionMode:'placeholder',insertionMode:'replaceSelection'});mf.focus()};
 $('.mo-ct').onmousedown=e=>{if(b.hidden)nho();else e.preventDefault()};$('.mo-ct').onclick=()=>mo();$('.chen').onclick=xong;$('.thoi').onclick=dong;$('.xoa-ct').onclick=bo;
 /* công thức đang gõ dở mà bấm Chấm bài thì đưa luôn vào bài; trả về false khi còn ô trống */
 return{get value(){return doc()},chot:()=>{if(!b.hidden&&mf&&gon(mf.value))xong();else if(!b.hidden)dong();return b.hidden}};
};
})();
