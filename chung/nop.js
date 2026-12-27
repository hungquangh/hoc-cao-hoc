/* Đọc bài nộp: ảnh, PDF (mỗi trang thành một ảnh), Word .docx (chữ, công thức, ảnh trong bài). Dùng: await docBai(file, toiDa) -> {anh:[Blob], chu, canh:[String]} */
const docBai=(()=>{
const CDN='https://cdnjs.cloudflare.com/ajax/libs/',MB=30;
const tai={};
const nap=u=>tai[u]??=new Promise((ok,no)=>{const s=document.createElement('script');s.src=CDN+u;s.onload=ok;s.onerror=()=>{delete tai[u];s.remove();no(new Error('Chưa tải được bộ đọc file. Kiểm tra mạng rồi chọn lại.'))};document.head.append(s)});
const jpg=c=>new Promise((ok,no)=>c.toBlob(b=>b?ok(b):no(new Error('Không đọc được ảnh này.')),'image/jpeg',.88));

async function anh(f){
  let b;try{b=await createImageBitmap(f)}catch{throw new Error('Trình duyệt không mở được ảnh này. Đổi sang JPG hoặc PNG rồi chọn lại.')}
  const k=Math.min(1,1700/Math.max(b.width,b.height)),c=document.createElement('canvas');c.width=Math.max(1,b.width*k);c.height=Math.max(1,b.height*k);
  const x=c.getContext('2d');x.fillStyle='#fff';x.fillRect(0,0,c.width,c.height);x.drawImage(b,0,0,c.width,c.height);b.close();return jpg(c);
}

async function pdf(f,max){
  await nap('pdf.js/3.11.174/pdf.min.js');
  pdfjsLib.GlobalWorkerOptions.workerSrc=CDN+'pdf.js/3.11.174/pdf.worker.min.js';
  let d;try{d=await pdfjsLib.getDocument({data:await f.arrayBuffer(),isEvalSupported:false}).promise}
  catch(e){throw new Error(e?.name==='PasswordException'?'File PDF có mật khẩu. Bỏ mật khẩu rồi chọn lại.':'Không mở được file PDF này.')}
  const ds=[],n=Math.min(d.numPages,max);
  for(let i=1;i<=n;i++){
    const p=await d.getPage(i),v=p.getViewport({scale:1}),w=p.getViewport({scale:1700/Math.max(v.width,v.height)}),c=document.createElement('canvas');
    c.width=w.width;c.height=w.height;await p.render({canvasContext:c.getContext('2d'),viewport:w}).promise;ds.push(await jpg(c));
  }
  const canh=d.numPages>n?[`File có ${d.numPages} trang, chỉ lấy được ${n} trang đầu. Tách phần còn lại ra file khác để chấm riêng.`]:[];
  d.destroy();return{anh:ds,chu:'',canh};
}

/* công thức Word (OMML) sang LaTeX gọn */
const con=(e,n)=>[...(e?.children||[])].find(x=>x.localName===n);
const val=(e,...p)=>{for(const n of p)e=con(e,n);return e?[...e.attributes].find(a=>a.localName==='val')?.value??'':null};
const TOAN={'∑':'\\sum','∫':'\\int','∮':'\\oint','∏':'\\prod','∬':'\\iint','∭':'\\iiint'};
const DAU={'\u0302':'\\hat','\u20d7':'\\vec','\u0305':'\\bar','\u0307':'\\dot','\u0308':'\\ddot','\u0303':'\\tilde','¯':'\\bar','^':'\\hat','→':'\\vec'};
const O=e=>[...(e?.children||[])].map(o).join('');
function o(e){
  const g=n=>O(con(e,n));
  switch(e.localName){
    case 't':return e.textContent;
    case 'f':return`\\frac{${g('num')}}{${g('den')}}`;
    case 'sSup':return`{${g('e')}}^{${g('sup')}}`;
    case 'sSub':return`{${g('e')}}_{${g('sub')}}`;
    case 'sSubSup':return`{${g('e')}}_{${g('sub')}}^{${g('sup')}}`;
    case 'sPre':return`{}_{${g('sub')}}^{${g('sup')}}{${g('e')}}`;
    case 'rad':{const d=g('deg');return`\\sqrt${d?`[${d}]`:''}{${g('e')}}`}
    case 'nary':{const c=val(e,'naryPr','chr')??'∫',a=g('sub'),b=g('sup');return`${TOAN[c]||c}${a&&`_{${a}}`}${b&&`^{${b}}`} ${g('e')}`}
    case 'd':{const s=val(e,'dPr','sepChr')??'|';return(val(e,'dPr','begChr')??'(')+[...e.children].filter(x=>x.localName==='e').map(O).join(s)+(val(e,'dPr','endChr')??')')}
    case 'func':return`\\operatorname{${g('fName')}} ${g('e')}`;
    case 'acc':return`${DAU[val(e,'accPr','chr')??'\u0302']||'\\hat'}{${g('e')}}`;
    case 'bar':return`\\${val(e,'barPr','pos')==='top'?'over':'under'}line{${g('e')}}`;
    case 'limLow':return`{${g('e')}}_{${g('lim')}}`;
    case 'limUpp':return`{${g('e')}}^{${g('lim')}}`;
    case 'eqArr':return[...e.children].filter(x=>x.localName==='e').map(O).join(' ; ');
    case 'm':return'['+[...e.children].filter(x=>x.localName==='mr').map(r=>[...r.children].map(O).join(' , ')).join(' ; ')+']';
    default:return e.localName.endsWith('Pr')?'':O(e);
  }
}

async function word(f,max){
  await nap('jszip/3.10.1/jszip.min.js');
  let z,x,rel={};
  const xml=async p=>{const t=await z.file(p)?.async('string');return t&&new DOMParser().parseFromString(t,'application/xml')};
  try{z=await JSZip.loadAsync(f);x=await xml('word/document.xml')}catch{}
  if(!x)throw new Error('Không mở được file Word này. Lưu lại dạng .docx hoặc PDF rồi chọn lại.');
  for(const r of (await xml('word/_rels/document.xml.rels'))?.getElementsByTagName('Relationship')||[])rel[r.getAttribute('Id')]=r.getAttribute('Target');
  const ds=[],canh=new Set();let hong=0;
  async function hinh(id){
    const t=rel[id],m=/\.(png|jpe?g|gif|webp|bmp)$/i.exec(t||''),q=m&&z.file(t[0]==='/'?t.slice(1):'word/'+t);
    if(!q){hong++;return' [công thức hoặc hình không đọc được] '}
    if(ds.length>=max){canh.add(`File có quá nhiều hình, chỉ lấy được ${max} hình đầu.`);return' [hình bị bỏ bớt] '}
    try{ds.push(await anh(new Blob([await q.async('blob')],{type:'image/'+m[1].toLowerCase().replace('jpg','jpeg')})));return` [hình ${ds.length} của file Word] `}catch{hong++;return' [hình không đọc được] '}
  }
  async function di(e){
    const n=e.localName;
    if(n==='Fallback'||n==='instrText'||n==='del')return'';
    if(n==='oMath')return` $${o(e)}$ `;
    if(n==='t')return e.textContent;
    if(n==='tab')return e.parentNode.localName==='r'?'\t':'';
    if(n==='br'||n==='cr')return'\n';
    if(n==='sym'){hong++;return' [kí tự không đọc được] '}
    if(n==='blip')return hinh([...e.attributes].find(a=>a.localName==='embed')?.value);
    if(n==='imagedata')return hinh([...e.attributes].find(a=>a.localName==='id'&&a.prefix)?.value);
    let s='';for(const c of e.children)s+=await di(c);
    if(n==='r'){const v=val(e,'rPr','vertAlign');if(s.trim()&&v==='superscript')return`^{${s}}`;if(s.trim()&&v==='subscript')return`_{${s}}`}
    return n==='p'?s+'\n':n==='tc'?s.trim()+' | ':n==='tr'?s+'\n':s;
  }
  const chu=(await di(x.documentElement)).replace(/\n{3,}/g,'\n\n').trim();
  if(hong)canh.add(`Có ${hong} công thức hoặc hình trong file Word không đọc được (thường là MathType). Lưu file thành PDF rồi nộp lại để được chấm đủ.`);
  return{anh:ds,chu,canh:[...canh]};
}

return async(f,max)=>{
  const t=f.name.toLowerCase();
  if(f.size>MB*2**20)throw new Error(`File lớn hơn ${MB} MB. Giảm dung lượng rồi chọn lại.`);
  if(t.endsWith('.pdf')||f.type==='application/pdf')return pdf(f,max);
  if(t.endsWith('.docx'))return word(f,max);
  if(t.endsWith('.doc'))throw new Error('File .doc đời cũ chưa đọc được. Trong Word chọn Lưu thành .docx hoặc PDF.');
  if(f.type.startsWith('image/')||/\.(jpe?g|png|webp|heic)$/.test(t))return{anh:[await anh(f)],chu:'',canh:[]};
  throw new Error('Chỉ nhận ảnh, PDF hoặc Word (.docx).');
};
})();
