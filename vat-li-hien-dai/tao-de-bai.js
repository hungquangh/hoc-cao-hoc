/* Tạo de-bai.json (đề và đáp án cho máy chủ chấm) từ c1.js, c2.js, dang.js. Chạy lại mỗi khi sửa bài: node tao-de-bai.js */
const fs=require('fs'),vm=require('vm'),w={};w.window=w;vm.createContext(w);
for(const f of ['c1.js','c2.js','dang.js'])vm.runInContext(fs.readFileSync(f,'utf8'),w);
const {C1,C2,DE}=vm.runInContext('({C1,C2,DE})',w),r={};
for(const t of (C1+C2).split(/^#/m).slice(1)){
  const d=t.trim().split('\n'),so=d[0].split(' ')[0];let k='q';const p={q:'',s:'',h:'',a:''};
  for(const l of d.slice(1)){const m=/^>([hsa]) (.*)/.exec(l);if(m){k=m[1];p[k]=m[2]}else p[k]+=(p[k]?'\n':'')+l}
  r['b-'+so.replace('.','-')]={q:p.q,s:p.s,th:10};
}
DE.forEach((d,i)=>{const tt=c=>c.b.map(x=>x[0]+' điểm: '+x[1]).join('\n');
  d.cau.forEach((c,j)=>r[`de-${i+1}-${j+1}`]={q:c.q,s:tt(c),th:2});
  r[`de-${i+1}-0`]={ca:true,th:10,q:d.cau.map((c,j)=>`Bài ${j+1} (2 điểm). ${c.q}`).join('\n\n'),s:d.cau.map((c,j)=>`Bài ${j+1}:\n${tt(c)}`).join('\n\n')}});
if(Object.values(r).some(x=>!x.q||!x.s))throw new Error('Có bài thiếu đề hoặc đáp án');
fs.writeFileSync('de-bai.json',JSON.stringify({ten:'Vật lí hiện đại',bai:r},null,1));console.log(Object.keys(r).length,'mục');
