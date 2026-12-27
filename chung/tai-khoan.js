/* Đăng nhập Google và đồng bộ tiến độ qua Supabase, dùng chung cho trang chủ và mọi môn.
   Dữ liệu luôn ghi vào trình duyệt trước, có mạng thì gửi lên; hai máy khác nhau thì mục mới hơn thắng.
   Mỗi tài khoản có ngăn lưu riêng trên máy (luu@uid-…), chưa đăng nhập thì dùng luu-… */
{
const $=(s,r=document)=>r.querySelector(s),esc=s=>String(s).replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
const doc=k=>{try{return JSON.parse(localStorage.getItem(k))||{}}catch{return{}}},ghi=(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v));return true}catch{return false}};
const GOC=new URL(MAY_CHU.url).origin,KEY=MAY_CHU.key,FILE=new URL('supabase.js',document.currentScript.src).href;
const q=new URLSearchParams(location.search),veTuGoogle=q.has('code'),loiGoogle=q.get('error_description')||q.get('error');
const nut=$('#tk');let sb,phien=null,loi='',xong=0,cho=new Set,hen;

const nap=()=>sb||=new Promise((ok,no)=>{const s=document.createElement('script');s.src=FILE;s.onload=()=>ok(supabase.createClient(GOC,KEY,{auth:{flowType:'pkce'}}));s.onerror=()=>{sb=null;no(new Error('mang'))};document.head.append(s)});
const bao=()=>{TK.khiBao?.();ve()};
Object.assign(TK,{
 nap,
 loiNhan:()=>!TK.uid?'Tiến độ đang lưu trên trình duyệt này.':loi||(xong?'Đã lưu vào tài khoản, mở trên máy khác vẫn còn.':'Đang đồng bộ với tài khoản…'),
 moDuoc:()=>!nut.hidden&&!TK.uid,
 mo:()=>{hop.showModal()},
 /* một mục của môn đang mở vừa đổi */
 day:id=>{if(!TK.uid)return;cho.add(id);clearTimeout(hen);hen=setTimeout(gui,700)},
 /* kéo về, trộn, rồi gửi lên các mục máy này có bản mới hơn */
 dongBo:async m=>{
  const c=await nap(),{data,error}=await c.from('tien_do').select('ma,gia_tri,luc').eq('mon',m.ma);if(error)throw error;
  const k=TK.dau(m.luu)+'tien-do',a=doc(k),co={};let doi=false,lich=false;
  for(const r of data){co[r.ma]=r.luc;if(!a[r.ma]||r.luc>a[r.ma].t){a[r.ma]={...r.gia_tri,t:r.luc};doi=true;if(r.ma==='lich')lich=true}}
  if(doi)ghi(k,a);
  await len(m.ma,Object.fromEntries(Object.entries(a).filter(([id,v])=>v.t>(co[id]||0))));
  return{doi,lich};
 }
});
async function len(mon,muc){const c=await nap(),e=Object.entries(muc);for(let i=0;i<e.length;i+=400){const{error}=await c.rpc('ghi_tien_do',{p_mon:mon,p_muc:Object.fromEntries(e.slice(i,i+400))});if(error)throw error}}
const HONG='Chưa gửi được lên tài khoản. Tiến độ vẫn lưu trên máy này và sẽ gửi lại sau.';
async function gui(){
 clearTimeout(hen);if(!phien||!cho.size||!window.MON)return;const ds=[...cho],a=doc(TK.dau(MON.luu)+'tien-do');cho.clear();
 try{await len(MON.ma,Object.fromEntries(ds.filter(id=>a[id]).map(id=>[id,a[id]])));loi='';xong=Date.now()}catch{ds.forEach(id=>cho.add(id));loi=HONG}bao();
}
async function tatCa(){
 const ds=window.MON?[CAC_MON.find(m=>m.ma===MON.ma)]:CAC_MON.filter(m=>!m.an);
 try{const r=await Promise.all(ds.map(TK.dongBo));loi='';xong=Date.now();if(r.some(x=>x.doi))TK.khiDoi?.(r.some(x=>x.lich))}catch{loi=HONG}bao();
}
/* đưa tiến độ lúc chưa đăng nhập vào ngăn của tài khoản */
function chuyen(uid){
 for(const m of CAC_MON)for(const k of Object.keys(localStorage)){
  const s=k.startsWith(m.luu+'-')?k.slice(m.luu.length+1):'';if(!/^(tien-do|nhap|cham|loc|che|gio-\d+)$/.test(s))continue;
  const moi=`${m.luu}@${uid}-${s}`,cu=localStorage.getItem(k);let ok=true;
  if(s==='tien-do'){const a=doc(moi),b=doc(k);for(const i in b)if(!a[i]||b[i].t>a[i].t)a[i]=b[i];ok=ghi(moi,a)}
  else if(s==='nhap'||s==='cham')ok=ghi(moi,{...doc(k),...doc(moi)});
  else if(localStorage.getItem(moi)==null)try{localStorage.setItem(moi,cu)}catch{ok=false}
  if(ok)localStorage.removeItem(k);
 }
}
const sachURL=()=>{let h=location.hash;try{h=sessionStorage.getItem('hch-ve')||(/^#(error|access_token)/.test(h)?'':h);sessionStorage.removeItem('hch-ve')}catch{}history.replaceState(null,'',location.pathname+h)};
const quen=()=>{localStorage.removeItem('hch-uid');localStorage.removeItem('hch-ai')};
/* có phiên: đúng người đang mở thì đồng bộ, người khác thì đổi ngăn lưu rồi tải lại trang */
TK.nhan=s=>{
 phien=s;const u=s.user,ai={ten:u.user_metadata?.full_name||u.user_metadata?.name||u.email||'',email:u.email||''};
 if(u.id!==TK.uid){chuyen(u.id);localStorage.setItem('hch-uid',u.id);ghi('hch-ai',ai);location.reload();return}
 ghi('hch-ai',ai);ve();return tatCa();
};
const vao=async e=>{
 const b=e.currentTarget;b.disabled=true;
 try{sessionStorage.setItem('hch-ve',location.hash)}catch{}
 try{const c=await nap(),{error}=await c.auth.signInWithOAuth({provider:'google',options:{redirectTo:location.origin+location.pathname,queryParams:{prompt:'select_account'}}});if(error)throw error}
 catch{b.disabled=false;$('.bao-loi',hop).textContent='Chưa mở được trang đăng nhập. Kiểm tra mạng rồi thử lại.'}
};
const ra=async()=>{await gui();try{await(await nap()).auth.signOut({scope:'local'})}catch{}quen();location.reload()};
const xoa=async e=>{
 const b=e.currentTarget;if(!b.dataset.chac){b.dataset.chac=1;b.textContent='Bấm lần nữa để xoá hẳn';return}
 b.disabled=true;const c=await nap().catch(()=>null),r=c&&await c.rpc('xoa_tai_khoan');
 if(!r||r.error){b.disabled=false;$('.bao-loi',hop).textContent='Chưa xoá được. Kiểm tra mạng rồi thử lại.';return}
 for(const k of Object.keys(localStorage))if(k.includes('@'+TK.uid+'-'))localStorage.removeItem(k);
 try{await c.auth.signOut({scope:'local'})}catch{}quen();location.reload();
};
const G='<svg viewBox="0 0 48 48" width="20" height="20" aria-hidden="true"><path fill="#EA4335" d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5z"/><path fill="#4285F4" d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.78 7.18l7.73 6c4.51-4.18 7.09-10.36 7.09-17.65z"/><path fill="#FBBC05" d="M10.53 28.59c-.48-1.45-.76-2.99-.76-4.59s.27-3.14.76-4.59l-7.98-6.19C.92 16.46 0 20.12 0 24c0 3.88.92 7.54 2.56 10.78l7.97-6.19z"/><path fill="#34A853" d="M24 48c6.48 0 11.93-2.13 15.89-5.81l-7.73-6c-2.15 1.45-4.92 2.3-8.16 2.3-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48z"/></svg>';
const hop=document.createElement('dialog');hop.className='hop';hop.id='hop-tk';document.body.append(hop);
hop.onclick=e=>{if(e.target===hop)hop.close()};
function ve(){
 const ai=doc('hch-ai'),trong=/Zalo|FBAN|FBAV|FB_IAB|Instagram|Line\//.test(navigator.userAgent),het=TK.uid&&!phien&&loi;
 nut.innerHTML=TK.uid?`<b>${esc((ai.ten||'?').trim()[0]||'?').toUpperCase()}</b>`:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 12a4.5 4.5 0 1 0 0-9 4.5 4.5 0 0 0 0 9Zm0 2.2c-4.6 0-8.4 2.4-8.4 5.4V21h16.8v-1.4c0-3-3.8-5.4-8.4-5.4Z"/></svg><span>Đăng nhập</span>';
 nut.title=TK.uid?'Tài khoản':'Đăng nhập';nut.setAttribute('aria-label',nut.title);
 if(hop.querySelector('[data-chac]'))return;
 const nutG=`<button class="gg">${G}Đăng nhập bằng Google</button>`,canh=trong?'<p class="bad">Google không cho đăng nhập trong Zalo, Facebook. Mở trang này bằng Chrome hoặc Safari rồi đăng nhập.</p>':'';
 hop.innerHTML=`<form method="dialog"><button class="dong" aria-label="Đóng">Đóng</button></form>${TK.uid?`<h2>${esc(ai.ten)}</h2><p class="soft">${esc(ai.email)}</p><p aria-live="polite">${TK.loiNhan()}</p>${het?canh+nutG:''}<div class="row"><button class="ra">Đăng xuất</button><button class="nho xoa">Xoá tài khoản và tiến độ</button></div>`
  :`<h2>Lưu lộ trình của bạn</h2><p>Lộ trình, ngày kiểm tra và các bài đã nắm đi theo tài khoản, mở trên máy nào cũng có. Tiến độ đang có trên máy này sẽ được đưa vào tài khoản.</p>${canh}${nutG}<p class="soft sm">Trang chỉ nhận tên, email và ảnh đại diện từ Google. Không đăng nhập vẫn học được bình thường. <a href="${window.MON?'../':'./'}quyen-rieng-tu.html">Quyền riêng tư</a></p>`}<p class="bad bao-loi" aria-live="polite">${loiGoogle&&!TK.uid?'Chưa đăng nhập được. Bạn thử lại nhé.':''}</p>`;
 const gan=(s,f)=>{const e=$(s,hop);if(e)e.onclick=f};gan('.gg',vao);gan('.ra',ra);gan('.xoa',xoa);
}
nut.onclick=TK.mo;ve();
(async()=>{
 if(loiGoogle)sachURL();
 if(veTuGoogle||TK.uid){
  nut.hidden=false;
  let s=null,mang=false;try{s=(await(await nap()).auth.getSession()).data.session}catch{mang=true}
  if(veTuGoogle)sachURL();
  if(s)return TK.nhan(s);
  if(TK.uid){loi=mang||!navigator.onLine?HONG:'Phiên đăng nhập đã hết. Đăng nhập lại để đồng bộ, tiến độ vẫn lưu trên máy này.';bao();return}
  if(veTuGoogle){ve();$('.bao-loi',hop).textContent='Chưa đăng nhập được. Bạn thử lại nhé.';hop.showModal();return}
 }
 /* chỉ hiện nút khi máy chủ đã bật đăng nhập Google */
 try{const r=await fetch(GOC+'/auth/v1/settings',{headers:{apikey:KEY}}),j=await r.json();nut.hidden=!j.external?.google}catch{}
 bao();if(loiGoogle&&!nut.hidden)hop.showModal();
})();
const lai=()=>{if(phien&&Date.now()-xong>6e4)tatCa()};
addEventListener('online',()=>phien?tatCa():TK.uid&&location.reload());document.addEventListener('visibilitychange',()=>{if(document.hidden)gui();else lai()});
}
