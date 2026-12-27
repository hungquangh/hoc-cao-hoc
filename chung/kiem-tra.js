/* Các hình thức kiểm tra, dùng chung cho trang chủ và mọi môn.
   viec: các bước chuẩn bị [tên bước, nên xong trước hạn mấy ngày]; môn nào cần khác thì ghi viec trong mục kiemTra của môn đó */
window.LOAI={
 'bai-tap':{ten:'chỉ làm bài tập',ngan:'Kiểm tra',thi:true},
 'tu-luan':{ten:'tự luận',ngan:'Thi',thi:true,hoi:true},
 'thuyet-trinh':{ten:'thuyết trình',ngan:'Thuyết trình',han:'buổi thuyết trình',noi:true,viec:[
  ['Chốt đề tài và câu hỏi chính cần trả lời',14],['Đọc tài liệu, ghi nguồn từng ý sẽ dùng',11],['Viết dàn ý: mở đầu, 2 đến 4 ý chính, kết luận',9],
  ['Làm slide, mỗi slide một ý',6],['Viết ý cần nói cho từng slide',5],['Tập nói có bấm giờ, cắt cho vừa thời gian',3],['Soạn câu trả lời cho các câu có thể bị hỏi',2],['Tập lại trọn bài, kiểm tra file và máy chiếu',1]]},
 'tieu-luan':{ten:'tiểu luận',ngan:'Nộp bài',han:'hạn nộp tiểu luận',viec:[
  ['Chốt đề tài và phạm vi',28],['Tìm và đọc tài liệu, ghi nguồn đầy đủ',21],['Viết đề cương chi tiết',17],['Viết bản nháp phần nội dung',10],
  ['Viết mở đầu và kết luận',7],['Kiểm tra trích dẫn và danh mục tài liệu tham khảo',5],['Sửa lập luận, câu chữ, số liệu',3],['Trình bày đúng mẫu của trường, xuất file',2],['Nộp bài',0]]}
};
/* người đang đăng nhập trên máy này và ngăn lưu của người đó; phần đăng nhập nằm ở tai-khoan.js */
window.TK={uid:(()=>{try{return localStorage.getItem('hch-uid')||''}catch{return''}})(),dau:luu=>TK.uid?`${luu}@${TK.uid}-`:luu+'-'};
{
const day=s=>{const[y,m,d]=s.split('-').map(Number);return new Date(y,m-1,d)},nay=()=>{const t=new Date;return new Date(t.getFullYear(),t.getMonth(),t.getDate())};
window.KT={
 day,
 /* ngày tự đặt của người học đè lên ngày gốc; k.goc giữ ngày gốc */
 apLich:()=>{for(const m of CAC_MON){let l;try{l=JSON.parse(localStorage.getItem(TK.dau(m.luu)+'tien-do'))?.lich}catch{}m.lich=l||{};for(const k of m.kiemTra){k.goc??=k.ngay;k.ngay=l?.ngay?.[k.ma]||k.goc}}},
 con:k=>k.ngay?Math.round((day(k.ngay)-nay())/864e5):null,
 /* bài kiểm tra đang nhắm tới: bài có ngày gần nhất chưa qua, không có thì bài đã qua gần nhất */
 nham:ds=>{const a=ds.filter(k=>k.ngay).sort((x,y)=>x.ngay<y.ngay?-1:1);return a.find(k=>KT.con(k)>=0)||a.at(-1)||null},
 hinhThuc:k=>[LOAI[k.loai].ten,k.dong===true?'không dùng tài liệu':k.dong===false?'được dùng tài liệu':'',k.phut?k.phut+' phút':''].filter(Boolean).join(', '),
 khiNao:k=>{const c=KT.con(k);if(c==null)return'chưa có ngày';const d=day(k.ngay),n=d.getDate()+'/'+(d.getMonth()+1);return c>0?`${n}, còn ${c} ngày`:c===0?'hôm nay':`${n}, đã qua`},
 /* các bước chuẩn bị kèm ngày nên xong */
 viec:k=>(k.viec||LOAI[k.loai].viec||[]).map(([ten,truoc],i)=>{let ngay='';if(k.ngay&&truoc!=null){const d=day(k.ngay);d.setDate(d.getDate()-truoc);ngay=`${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`}return{id:`v-${k.ma}-${i+1}`,ten,ngay,k}})
};
KT.apLich();
if(window.MON)Object.assign(MON,CAC_MON.find(m=>m.ma===MON.ma),MON);
}
