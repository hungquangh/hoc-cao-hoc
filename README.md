# Học cao học

Các trang tự ôn cho việc học cao học, mỗi môn một thư mục, dùng chung một máy chủ chấm bài.

| Môn | Thư mục |
|---|---|
| Vật lí hiện đại | `vat-li-hien-dai/` |

`index.html` ở gốc là trang chọn môn. Phần chạy trang và giao diện nằm trong `chung/`, thư mục môn chỉ chứa nội dung.

## Vật lí hiện đại

Trang tự ôn bài tập Vật lí hiện đại: chương 1 (Hạt và trường) và chương 2 (Thuyết tương đối).

- 102 bài tập có gợi ý, lời giải; bài tính số có ô kiểm tra đáp số
- Công thức, cách làm và chỗ hay mất điểm theo 10 dạng bài
- 3 đề thử tự luận tính giờ, có thang điểm từng bước
- Lộ trình theo chặng, mỗi trạm một ngày, mở trạm là thấy bài cần làm
- Trang đầu môn đưa ra ngay bài nên làm tiếp; tiến độ vẽ trên giản đồ không-thời gian, so với lịch 15 ngày
- Bài trọng tâm đã nắm được nhắc làm lại sau 2 ngày, rồi 5 ngày
- Che công thức để tự kiểm tra; nền sáng và nền tối

## Chạy trên máy

Trang là HTML, CSS và JavaScript thuần, không cần cài đặt hay build. Tải mã về rồi mở `index.html` bằng trình duyệt. Cần có mạng để tải KaTeX và phông chữ.

## Đưa lên GitHub Pages

Vào Settings, Pages, chọn Deploy from a branch, nhánh `main`, thư mục `/ (root)`, rồi bấm Save.

## Các tệp

| Tệp | Nội dung |
|---|---|
| `index.html`, `cac-mon.js` | Trang chọn môn và danh sách môn |
| `chung/app.js` | Lộ trình, bài tập, công thức, đề thử, tiến độ |
| `chung/nop.js` | Đọc bài nộp: ảnh, PDF, Word |
| `chung/hinh.js`, `chung/chung.css` | Đầu trang có nút Học cao học cho mọi môn, hình minh hoạ, giao diện |
| `chung/may-chu.js` | Địa chỉ máy chủ chấm |
| `chung/tao-de-bai.js` | Tạo `de-bai.json` cho máy chủ chấm |
| `<môn>/index.html` | Khung trang của môn |
| `<môn>/mon.js` | Tên môn, ngày bắt đầu, ngày kiểm tra, các chặng của lộ trình |
| `<môn>/c1.js`, `c2.js` | Đề, gợi ý, lời giải |
| `<môn>/dang.js` | Các dạng bài kèm ngày học, công thức, đề thử |
| `<môn>/de-bai.json` | Tạo tự động, không sửa tay |
| `supabase/` | Máy chủ chấm bài và bảng đếm lượt |

Sửa tệp `.js` hoặc `.css` nào thì tăng số `?v=` của tệp đó trong các `index.html`. Muốn đổi lịch, sửa `ngay` trong `dang.js` và các mốc trong `mon.js`.

## Thêm môn

1. Chép thư mục `vat-li-hien-dai/` thành thư mục mới, thay nội dung `c1.js`, `c2.js`, `dang.js`, `mon.js` và tên môn trong `index.html`. Đặt `luu` khác các môn khác để tiến độ không lẫn nhau.
2. Đứng trong thư mục đó chạy `node ../chung/tao-de-bai.js`.
3. Thêm một dòng vào `cac-mon.js`.
4. Thêm một dòng vào `MON` trong `supabase/functions/cham/index.ts` rồi triển khai lại hàm.

## Chấm bài

Máy chủ là Edge Function `cham` trên Supabase, dùng chung cho nhiều môn. Nó giữ khoá API, chỉ chấm các bài có trong `de-bai.json`, không lưu bài làm. Các biến cần đặt trong Edge Functions secrets:

| Biến | Ý nghĩa |
|---|---|
| `GEMINI_API_KEY` | Bắt buộc. Tạo trong dự án chưa bật thanh toán thì không mất phí |
| `GEMINI_MODEL` | Các mô hình, cách nhau dấu phẩy; hết lượt cái đầu thì dùng cái sau |
| `LUOT_MOI_NGUOI`, `LUOT_MOI_NGAY` | Trần mỗi ngày cho một địa chỉ mạng (mặc định 5) và cho cả trang (mặc định 50) |

## Lưu ý

- Bài nộp trên web được gửi cho Google (Gemini bậc miễn phí); Google có thể dùng để cải thiện sản phẩm.

- Tiến độ lưu trong trình duyệt đang dùng, không đồng bộ giữa các máy.
- Đề của 102 bài lấy từ giáo trình Vật lí hiện đại dùng trong học phần; quyền đối với phần đó thuộc về tác giả giáo trình. Ba đề thử là tự soạn, cấu trúc đề là giả định.
