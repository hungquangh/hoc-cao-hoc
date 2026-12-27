# Học cao học

Các trang tự ôn cho việc học cao học, mỗi môn một thư mục, dùng chung một máy chủ chấm bài.

| Môn | Thư mục |
|---|---|
| Vật lí hiện đại | `vat-li-hien-dai/` |

`index.html` ở gốc mở thẳng vào môn đang có.

## Vật lí hiện đại

Trang tự ôn bài tập Vật lí hiện đại: chương 1 (Hạt và trường) và chương 2 (Thuyết tương đối).

- 102 bài tập có gợi ý, lời giải; bài tính số có ô kiểm tra đáp số
- Công thức, cách làm và chỗ hay mất điểm theo 10 dạng bài
- 3 đề thử tự luận tính giờ, có thang điểm từng bước
- Trang đầu đưa ra ngay bài nên làm tiếp; tiến độ vẽ trên giản đồ không-thời gian, so với lịch 15 ngày
- Bài trọng tâm đã nắm được nhắc làm lại sau 2 ngày, rồi 5 ngày
- Che công thức để tự kiểm tra; nền sáng và nền tối

## Chạy trên máy

Trang là HTML, CSS và JavaScript thuần, không cần cài đặt hay build. Tải mã về rồi mở `vat-li-hien-dai/index.html` bằng trình duyệt. Cần có mạng để tải KaTeX và phông chữ.

## Đưa lên GitHub Pages

Vào Settings, Pages, chọn Deploy from a branch, nhánh `main`, thư mục `/ (root)`, rồi bấm Save.

## Các tệp

Trong `vat-li-hien-dai/`, trừ `supabase/` ở gốc:

| Tệp | Nội dung |
|---|---|
| `index.html` | Khung trang và giao diện; sửa tệp `.js` nào thì tăng số `?v=` ở cuối trang |
| `app.js` | Điều hướng, tiến độ, đề thử, kiểm tra đáp số |
| `c1.js`, `c2.js` | Đề, gợi ý, lời giải của từng chương |
| `dang.js` | 10 dạng bài, lịch ôn, công thức, đề thử |
| `nop.js` | Đọc bài nộp: ảnh, PDF, Word |
| `tao-de-bai.js`, `de-bai.json` | Đề và đáp án cho máy chủ chấm; đứng trong thư mục môn, chạy `node tao-de-bai.js` mỗi khi sửa bài |
| `supabase/` | Máy chủ chấm bài và bảng đếm lượt |

Muốn đổi lịch ôn, sửa `ngay` của từng dạng trong `dang.js` và các mốc ngày trong `app.js`.

## Chấm bài

Máy chủ là Edge Function `cham` trên Supabase, dùng chung cho nhiều môn. Nó giữ khoá API, chỉ chấm các bài có trong `de-bai.json`, không lưu bài làm. Các biến cần đặt trong Edge Functions secrets:

| Biến | Ý nghĩa |
|---|---|
| `GEMINI_API_KEY` | Bắt buộc. Tạo trong dự án chưa bật thanh toán thì không mất phí |
| `GEMINI_MODEL` | Các mô hình, cách nhau dấu phẩy; hết lượt cái đầu thì dùng cái sau |
| `LUOT_MOI_NGUOI`, `LUOT_MOI_NGAY` | Trần mỗi ngày cho một địa chỉ mạng (mặc định 5) và cho cả trang (mặc định 50) |

Thêm môn: tạo thư mục cho môn, tạo `de-bai.json` trong đó, thêm một dòng vào `MON` trong `index.ts`, rồi đặt `mon` tương ứng trong `window.MAY_CHU` của trang.

## Lưu ý

- Bài nộp trên web được gửi cho Google (Gemini bậc miễn phí); Google có thể dùng để cải thiện sản phẩm.

- Tiến độ lưu trong trình duyệt đang dùng, không đồng bộ giữa các máy.
- Đề của 102 bài lấy từ giáo trình Vật lí hiện đại dùng trong học phần; quyền đối với phần đó thuộc về tác giả giáo trình. Ba đề thử là tự soạn, cấu trúc đề là giả định.
