/* Tạo de-bai.json (đề và đáp án cho máy chủ chấm) từ các tệp nội dung mà index.html của môn nạp.
   Đứng trong thư mục môn, chạy lại mỗi khi sửa bài: node ../chung/tao-de-bai.js */
const fs=require('fs'),vm=require('vm'),w={};w.window=w;vm.createContext(w);
for(const [,f] of fs.readFileSync('index.html','utf8').matchAll(/src="((?:\.\.\/)?[\w-]+\.js)/g))vm.runInContext(fs.readFileSync(f,'utf8'),w);
const {MON,DE,ten}=vm.runInContext('({MON,DE:window.DE||[],ten:CAC_MON.find(m=>m.ma===MON.ma).ten})',w),r={};
for(const t of (MON.bai||'').split(/^#/m).slice(1)){
  const d=t.trim().split('\n'),so=d[0].split(' ')[0];let k='q';const p={q:'',s:'',h:'',a:''};
  for(const l of d.slice(1)){const m=/^>([hsa]) (.*)/.exec(l);if(m){k=m[1];p[k]=m[2]}else p[k]+=(p[k]?'\n':'')+l}
  r['b-'+so.replace('.','-')]={q:p.q,s:p.s,th:10};
}
const diem=c=>Math.round(c.b.reduce((s,x)=>s+x[0],0)*100)/100,chu=x=>String(x).replace('.',',');
DE.forEach((d,i)=>{const tt=c=>c.b.map(x=>x[0]+' điểm: '+x[1]).join('\n');
  d.cau.forEach((c,j)=>r[`de-${i+1}-${j+1}`]={q:c.q,s:tt(c),th:diem(c)});
  r[`de-${i+1}-0`]={ca:true,th:Math.round(d.cau.reduce((s,c)=>s+diem(c),0)*100)/100,q:d.cau.map((c,j)=>`Bài ${j+1} (${chu(diem(c))} điểm). ${c.q}`).join('\n\n'),s:d.cau.map((c,j)=>`Bài ${j+1}:\n${tt(c)}`).join('\n\n')}});
if(Object.values(r).some(x=>!x.q||!x.s))throw new Error('Có bài thiếu đề hoặc đáp án');
fs.writeFileSync('de-bai.json',JSON.stringify({ten,bai:r},null,1));console.log(Object.keys(r).length,'mục');
