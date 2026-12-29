/* Bài tập, công thức, đề thử. Xoá phần nào môn không có: thiếu bài tập thì mục Bài tập tự ẩn, thiếu công thức thì mục Công thức tự ẩn. */
const R=String.raw;
/* Bài tập:  #số-bài mã-dạng cờ   (cờ c: trọng tâm, s: khó)
   >h gợi ý   >s lời giải   >a tên ô|đáp số|đơn vị, nhiều ô cách nhau bằng " ; " */
window.BAI_TAP=R`
#1.1 A c
Bài mẫu: vật chuyển động đều với tốc độ $5$ m/s trong $4$ s. Tính quãng đường.
>h Dùng $s=vt$.
>s $s=vt=5\cdot4=20$ m.
>a $s$|20|m
`;
/* Giảng từng bước, có thể bỏ:  #số-bài   "? câu hỏi cho người học nghĩ"   "! lời giảng", được nhiều dòng   "= điều cần nhớ" ở cuối */
window.GIANG=R`
#1.1
? Đề cho gì, hỏi gì?
! Cho tốc độ $v=5$ m/s và thời gian $t=4$ s, hỏi quãng đường.
? Ba đại lượng này liên hệ với nhau thế nào?
! Chuyển động đều nên $s=vt=5\cdot4=20$ m.
= Viết ra đại lượng đã biết và cần tìm trước khi chọn công thức.
`;
/* Dạng bài: ngay là ngày học trong lộ trình, để trống nếu chưa xếp lịch */
window.DANG={
 A:{ten:'Dạng mẫu',ngay:'',ct:[['Quãng đường',R`s=vt`]],lam:['Đổi đơn vị trước khi thay số.'],bay:['Quên ghi đơn vị.']},
};
/* Đề thử: kt là mã bài kiểm tra trong cac-mon.js; b là thang điểm [điểm, bước], điểm của bài là tổng các bước */
window.DE=[
 {ten:'Đề thử 1',kt:'dieu-kien',ngay:'',cau:[
  {q:R`Câu mẫu: tính quãng đường khi $v=10$ m/s, $t=3$ s.`,b:[[4,R`Viết $s=vt$.`],[6,R`$s=30$ m.`]]},
 ]},
];
