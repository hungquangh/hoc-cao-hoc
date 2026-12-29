# Học cao học

Các trang tự ôn cho việc học cao học, mỗi môn một thư mục, dùng chung một máy chủ chấm bài.

| Môn | Thư mục |
|---|---|
| Vật lí hiện đại | `vat-li-hien-dai/` |

`index.html` ở gốc là trang chọn môn. Phần chạy trang và giao diện nằm trong `chung/`, thư mục môn chỉ chứa nội dung.

## Vật lí hiện đại

Trang tự ôn bài tập Vật lí hiện đại: chương 1 (Hạt và trường) và chương 2 (Thuyết tương đối).

- 102 bài tập có giảng từng bước, gợi ý, lời giải; bài tính số có ô kiểm tra đáp số
- Công thức, cách làm và chỗ hay mất điểm theo 10 dạng bài
- 3 đề thử tính giờ cho bài kiểm tra điều kiện (60 phút), có thang điểm từng bước
- Mục cho bài thi kết thúc học phần (tự luận, đề đóng, 90 phút), chưa có nội dung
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
| `index.html` | Trang chọn môn |
| `cac-mon.js` | Danh sách môn: tên, các bài kiểm tra, hình thức, thời gian, ngày |
| `chung/kiem-tra.js` | Bốn hình thức kiểm tra: bài tập, tự luận, thuyết trình, tiểu luận; các bước chuẩn bị mặc định |
| `mau-mon/` | Môn mẫu để chép, không hiện ở trang chủ |
| `chung/app.js` | Lộ trình, bài tập, công thức, đề thử, tiến độ |
| `chung/nop.js` | Đọc bài nộp: ảnh, PDF, Word |
| `chung/hinh.js`, `chung/chung.css` | Đầu trang có nút Học cao học cho mọi môn, hình minh hoạ, giao diện |
| `chung/may-chu.js` | Địa chỉ máy chủ chấm |
| `chung/tao-de-bai.js` | Tạo `de-bai.json` cho máy chủ chấm |
| `<môn>/index.html` | Khung trang của môn |
| `<môn>/mon.js` | Ngày bắt đầu, các chặng của lộ trình, câu hỏi lí thuyết |
| `<môn>/c1.js`, `c2.js` | Đề, gợi ý, lời giải |
| `<môn>/giang1.js`, `giang2.js` | Bài giảng từng bước |
| `<môn>/dang.js` | Các dạng bài kèm ngày học, công thức, đề thử |
| `<môn>/de-bai.json` | Tạo tự động, không sửa tay |
| `supabase/` | Máy chủ chấm bài và bảng đếm lượt |

Sửa tệp `.js` hoặc `.css` nào thì tăng số `?v=` của tệp đó trong các `index.html`. Muốn đổi lịch, sửa `ngay` trong `dang.js` và các chặng trong `mon.js`; ngày kiểm tra sửa trong `cac-mon.js`.

## Thêm môn

1. Chép thư mục `mau-mon/` thành thư mục mới, tên chỉ gồm chữ thường không dấu, số và dấu gạch ngang.
2. Thêm một mục vào `cac-mon.js`: tên môn và các bài kiểm tra. Mỗi bài kiểm tra chọn một `loai`: `bai-tap`, `tu-luan`, `thuyet-trinh`, `tieu-luan`.
3. Sửa `ma` trong `mon.js`, tên môn trong `index.html`, rồi điền `noi-dung.js`. Phần nào môn không có thì bỏ trống, mục đó tự ẩn.
4. Đứng trong thư mục môn chạy `node ../chung/tao-de-bai.js`. Máy chủ chấm tự nhận môn mới, không cần triển khai lại.

Có `ngay` thì trang tự đếm ngược và xếp lộ trình; các bước làm thuyết trình, tiểu luận tự lùi ngày theo hạn.

## Giảng từng bước

Mỗi bài tập có thể kèm một bài giảng soạn sẵn. Trang hỏi một câu, người học nghĩ, bấm Xem lời giảng mới hiện lời giảng, rồi sang bước tiếp. Trang nhớ bước đang học trên từng máy. Cách soạn, trong chuỗi `GIANG`:

```
#1.8
? Câu hỏi cho người học nghĩ
! Lời giảng, được nhiều dòng, công thức viết trong $...$
? Câu hỏi bước sau
! Lời giảng
= Điều cần nhớ
```

Bài nào không có trong `GIANG` thì nút Giảng từng bước tự ẩn.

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

## Tài khoản và lộ trình riêng

Đăng nhập Google qua Supabase Auth (`chung/tai-khoan.js`), không bắt buộc. Nút đăng nhập chỉ hiện khi máy chủ đã bật Google.

- Bảng `tien_do` lưu tiến độ, bước đã làm và ngày tự đặt. Mỗi người chỉ đọc được dòng của mình; ghi qua hàm `ghi_tien_do`, bản mới hơn thắng. Bản nháp và ảnh bài làm chỉ nằm trên máy người học.
- "Đặt lộ trình của tôi" lưu thành mục `lich`: `bd` ngày bắt đầu, `ngay` ngày kiểm tra, `muc` mức điểm (7, 8.5; bỏ trống là 10), `bo` các dạng bỏ qua, `nghi` các thứ nghỉ (0 là chủ nhật), `lt` thứ tự và ngày từng dạng.
- Mức điểm chọn bài theo cờ của bài: 7 là bài trọng tâm (`c`), 8,5 thêm bài thường, 10 thêm bài khó (`s`). Môn mới có cờ là dùng được ngay.
- Không có `lt` thì lịch soạn sẵn co giãn theo khoảng ngày; có `lt` thì bài rải theo thứ tự riêng và đề thử dồn về mấy ngày cuối.
- Người học tự xoá được tài khoản, tiến độ xoá theo.

Bật đăng nhập trong Supabase: Authentication → Sign In / Providers → Google (Client ID, Client Secret tạo ở Google Cloud; Authorized redirect URI là `https://arqcedpbszkfzvhgfyqr.supabase.co/auth/v1/callback`), và Authentication → URL Configuration (Site URL `https://hungquangh.github.io/hoc-cao-hoc/`, Redirect URLs `https://hungquangh.github.io/hoc-cao-hoc/**`). Client Secret chỉ dán vào Supabase, không đưa vào kho.

## Gõ công thức

`chung/soan.js` là ô "Gõ lời giải": công thức hiện ngay trong bài, bấm vào để sửa, lưu và gửi chấm dưới dạng LaTeX trong `$...$`. Bộ gõ là MathLive 0.111.4 (MIT) đặt ở `chung/mathlive/`, chỉ tải khi mở. Thêm nút kí hiệu cho môn khác: sửa bảng `NHOM`.

Khi soạn nội dung cứ viết `\frac` như thường: trang tự vẽ phân số trong dòng chữ cỡ đủ.
