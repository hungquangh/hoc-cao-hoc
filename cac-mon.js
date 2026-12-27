/* Danh sách môn. Mỗi môn một mục, trang chủ và trang của môn đều đọc từ đây.
   ma: tên thư mục    luu: tiền tố lưu tiến độ, mỗi môn một chữ khác nhau    soBai: tổng số bài tập
   an: true thì không hiện ở trang chủ
   kiemTra: các bài kiểm tra của môn, mỗi bài một dòng
     ma    'dieu-kien', 'ket-thuc' hoặc mã tự đặt, không trùng nhau trong một môn
     loai  'bai-tap'       chỉ làm bài tập
           'tu-luan'       thi tự luận; dong: true là đề đóng, dong: false là được dùng tài liệu
           'thuyet-trinh'  bài thuyết trình
           'tieu-luan'     bài tiểu luận
     phut  thời gian làm bài hoặc thời gian nói
     ngay  'năm-tháng-ngày', để '' nếu chưa có
     ghi   một câu ghi chú, có thể bỏ */
window.CAC_MON=[
 {ma:'vat-li-hien-dai',ten:'Vật lí hiện đại',luu:'vlhd',soBai:102,moTa:'Hạt và trường, Thuyết tương đối.',kiemTra:[
  {ma:'dieu-kien',loai:'bai-tap',ten:'Kiểm tra điều kiện',phut:60,ngay:'2027-01-10',ghi:'Đề thử tự soạn theo các dạng trong giáo trình, mỗi đề 5 bài, mỗi bài 2 điểm. Số bài là giả định vì chưa có đề mẫu.'},
  {ma:'ket-thuc',loai:'tu-luan',ten:'Thi kết thúc học phần',phut:90,dong:true,ngay:''},
 ]},
 {ma:'mau-mon',ten:'Môn mẫu',luu:'mau',an:true,soBai:1,moTa:'Trang mẫu để chép khi thêm môn.',kiemTra:[
  {ma:'dieu-kien',loai:'bai-tap',ten:'Kiểm tra điều kiện',phut:60,ngay:''},
  {ma:'ket-thuc',loai:'tu-luan',ten:'Thi kết thúc học phần',phut:90,dong:true,ngay:''},
  {ma:'thuyet-trinh',loai:'thuyet-trinh',ten:'Bài thuyết trình',phut:15,ngay:''},
  {ma:'tieu-luan',loai:'tieu-luan',ten:'Bài tiểu luận',ngay:''},
 ]},
];
