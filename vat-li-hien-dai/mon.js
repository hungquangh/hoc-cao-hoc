/* Nội dung riêng của môn; tên môn và các bài kiểm tra nằm ở ../cac-mon.js */
window.MON={
 ma:'vat-li-hien-dai',            // trùng tên thư mục và mã môn trong ../cac-mon.js
 bai:C1+C2,
 giang:window.GIANG,              // giảng từng bước, xem đầu tệp giang1.js; bài nào không có thì nút tự ẩn
 batDau:'2026-12-27',
 tach:{J:'2027-01-05'},           // phần không trọng tâm của dạng J học ngày này
 chang:[{ten:'Chương 1: Hạt và trường',tu:'2026-12-27'},{ten:'Chương 2: Thuyết tương đối',tu:'2027-01-01'},{ten:'Sửa bài và thi thử',tu:'2027-01-06'}],
 hangSo:[['Hằng số vật lí',String.raw`c=3\cdot10^8\text{ m/s},\;h=6,63\cdot10^{-34}\text{ J}{\cdot}\text{s},\;hc=1240\text{ eV}{\cdot}\text{nm}`],['Năng lượng nghỉ',String.raw`m_ec^2=0,511,\;m_\mu c^2=105,7,\;m_{\pi^\pm}c^2=139,6,\;m_{\pi^0}c^2=135,0,\;m_pc^2=938,3\text{ (MeV)}`],['Đổi đơn vị',String.raw`1\text{ eV}=1,6\cdot10^{-19}\text{ J},\quad1\text{ MeV}/c=5,34\cdot10^{-22}\text{ kg}{\cdot}\text{m/s}`]],
 cauHoi:{'ket-thuc':[]}            // câu hỏi lí thuyết theo mã bài kiểm tra: {q:'câu hỏi',a:'ý cần có'}
};
