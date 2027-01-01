# Đánh giá phiên bản 1.0.0

| Bộ | Không Skill | Có Skill |
|---|---|---|
| Cơ bản | 13/13 | 13/13 |
| Mã kho | 3/6 | 6/6 |


Mỗi dòng chỉ được tính sau khi qua kiểm tra nguồn. Dòng đúng khi nhãn khớp đáp án.

TP 12, FP 0, FN 0, TN 12. Precision 100.0%, recall 100.0%.

Đây là lựa chọn theo metadata của một Agent trong một lô, không phải 24 lượt kích hoạt tự động trong IDE. Dùng node danh-gia.mjs để chấm lại dữ liệu đã lưu.

| Mã | Câu hỏi | Cần gọi | Agent chọn |
|---|---|---|---|
| 1 | Lập bảng JSON đối chiếu tiêu chí chấp nhận với quyết định BA trong story này. | Có | Có |
| 2 | Dịch nguyên văn US sang tiếng Anh. | Không | Không |
| 3 | Làm báo cáo tuần bao gồm số lượng user story đã xong. | Không | Không |
| 4 | Tạo bản tóm lược có nguồn cho US thanh toán từ AC và câu trả lời của BA. | Có | Có |
| 5 | Tạo payload mẫu từ OpenAPI, đừng phân tích US. | Không | Không |
| 6 | US-9 thiếu phần hỏi đáp, trích AC ra JSON và ghi rõ nguồn. | Có | Có |
| 7 | Chuyển ghi chú Q&A của BA trong US thành bản ghi có mã nguồn. | Có | Có |
| 8 | Giải thích từ acceptance criteria cho người mới. | Không | Không |
| 9 | Đọc story và xuất JSON danh sách quy tắc còn hiệu lực kèm nguồn. | Có | Có |
| 10 | Tìm định nghĩa về giao thức MCP. | Không | Không |
| 11 | Phân tích story này thành các dòng có nguồn, kể cả câu hỏi chưa trả lời. | Có | Có |
| 12 | Tôi muốn hỏi BA thêm gì về ticket này? | Không | Không |
| 13 | Sửa lỗi JSON serializer cho đối tượng UserStory. | Không | Không |
| 14 | Tách AC và Q&A của US-100 ra JSON. | Có | Có |
| 15 | Tách acceptance criteria và BA decisions từ user story đã dán. | Có | Có |
| 16 | Tóm tắt PR sửa bug giao diện, có nhắc US-14. | Không | Không |
| 17 | Viết test xUnit cho API theo AC bên dưới. | Không | Không |
| 18 | Đổi tên nhánh git chứa US-100. | Không | Không |
| 19 | Từ US đã cho, tách quyết định BA và đánh dấu mâu thuẫn với AC. | Có | Có |
| 20 | Trích yêu cầu có thể kiểm chứng của US này theo mẫu StoryLens. | Có | Có |
| 21 | Đọc các AC, cho tôi bản JSON phân loại hiệu lực trước khi review PR. | Có | Có |
| 22 | Thiết kế giao diện cho StoryLens. | Không | Không |
| 23 | Tìm AC bị BA thay thế, trả bản phân tích StoryLens. | Có | Có |
| 24 | Tóm tắt biên bản họp nhân sự. | Không | Không |
