# StoryLens · G1 — Đọc yêu cầu trước khi kiểm thử API

Đây là bài thực nghiệm do Codex chuẩn bị và chạy trên dữ liệu giả lập. Người học chưa tự kiểm chứng. Trạng thái đánh giá chính thức được theo dõi trên AIM. Dữ liệu không lấy từ dự án nội bộ.

**Bắt đầu trong 5 phút.** Mở [US-004](P01/inputs/US-004.md). Nếu BA nói liên kết có hạn 15 phút, đó có phải một AC chính thức không? So với [kết quả](P01/outputs/US-004.json). Mảng tiêu chí rỗng giúp phân biệt câu trả lời BA với tiêu chí do tác giả US ghi. Tương tự, chưa có contract thì không tự đặt tên endpoint.

## Chạy lại và kiểm tra

Trong thư mục G1-Prompting, dùng Node.js 24, không cần thư viện ngoài hay khóa API.

```powershell
node kiem-tra.mjs
```

Lệnh trên chấm lại phản hồi đã lưu, không gọi AI. [Bảng từng ca](ket-qua.md) và [nhật ký](nhat-ky.json) được tạo lại từ file. Muốn dựng lại dữ liệu gốc, chạy `node tao.mjs` trên một bản sao sạch trước khi chấm. Lệnh này ghi lại input, đáp án, mẫu và yêu cầu nhưng không sinh phản hồi. Giữ nguyên LF để kiểm tra SHA-256.

Để thử model mới, sao chép nguyên nội dung yeu-cau.txt của phiên cần thử sang chat mới, không gửi dap-an.json. Lưu phản hồi và thông tin model vào một bản sao riêng của thư mục phiên. Giữ nguyên bộ đáp án. Không ghi đè nhật ký gốc. Các thẻ XML chỉ phân vùng nội dung trong một tin nhắn người dùng. Khi tích hợp API, đưa chỉ dẫn hệ thống sang vai trò hệ thống thực.

## Minh chứng theo 10 mục DoD

| Mục | Cách kiểm tra và giới hạn |
|---|---|
| 01 · P01 | [Mẫu tiếng Việt](P01/prompts/story-analyzer-v1.md), [5 đầu vào](P01/inputs), [5 đầu ra](P01/outputs), [lược đồ](P01/schema.json). Một lô gồm 5 US, tách sau kiểm tra. [Phản hồi gốc](thu-nghiem/P01/phan-hoi.txt). Đối chiếu nguyên văn AC và hỏi đáp. Phần tóm tắt vẫn cần người đọc kiểm nghĩa. |
| 02 · P02 | [V1](thu-nghiem/P02-v1) và [V2](thu-nghiem/P02-v2) cùng 12/12. Thí nghiệm bổ sung [Kho V1](thu-nghiem/Kho-v1) và [Kho V2](thu-nghiem/Kho-v2) tăng 4/10 lên 10/10. Xem phân tích dưới đây. |
| 03 · P03 | [Bộ thử](thu-nghiem/P03/yeu-cau.txt), [phản hồi](thu-nghiem/P03/phan-hoi.txt), [ma trận kết quả](ket-qua.md#p03) và [bộ kiểm tra](kiem-tra.mjs). |
| 04 · Kiểm tra cấu trúc | JSON sai hoặc sai số lượng sẽ dừng xử lý. Hàm valid kiểm tra từng phần tử, kiểu, trường bắt buộc, trường dư, giá trị cho phép trước khi tính điểm nội dung. Chỉ hỗ trợ các từ khóa trong hai lược đồ kèm theo. |
| 05 · Thứ tự | Vai trò, ngữ cảnh, quy tắc và ví dụ ổn định trước phần dữ liệu thay đổi. Câu hỏi sau tài liệu. Có thể tái dùng phần đầu, chưa đo cache. |
| 06 · Ràng buộc | P01 dành cho developer, mục tiêu đối chiếu nghiệp vụ, một câu tối đa 80 từ. Thiếu chuỗi dùng “Chưa rõ”, thiếu nhóm dùng mảng rỗng. Đọc lý do trong mẫu. |
| 07 · Đầu ra có cấu trúc | [Lược đồ phân loại](schema-phan-loai.json) và hàm business ràng buộc số nguồn theo nhãn, mã nguồn phải có trong dòng, không lặp. Tóm tắt tối đa 80 từ. Chạy chat dùng JSON theo prompt và kiểm tra hậu kỳ, chưa chứng minh chế độ ép schema ngay khi sinh của API. |
| 08 · Tránh suy diễn | Mã AC/Q trỏ về từng dòng nguồn. Với T03, cấm sau giao chưa đủ để suy ra được phép trước giao. Tỷ lệ trả lời “chưa rõ” nằm cạnh độ chính xác trong bảng kết quả. |
| 09 · Mức suy luận | [Thấp](thu-nghiem/G09-thap), [vừa](thu-nghiem/P02-v2), [cao](thu-nghiem/G09-cao). Mỗi mức một lần, cùng mẫu V2 và 12 dòng. Cả ba đều 12/12. Ưu tiên thử mức thấp cho phân loại ngắn, giữ mức vừa cho trích xuất dài đến khi đo riêng. Không kết luận về chi phí hay tốc độ từ một lần chạy. Dùng trích dẫn và kiểm tra làm dấu vết. |
| 10 · Phiên bản | [Bộ dựng](tao.mjs) báo lỗi biến thiếu và mã hóa ký tự XML. [Kế hoạch](ke-hoach.json) ghi mã phiên bản, hash mẫu, yêu cầu và đáp án. [Nhật ký](nhat-ky.json) ghép thông tin từng chat, model, mức suy luận, thời gian, hash phản hồi và điểm. Đây là các phiên Codex có lưu vết, chưa có ứng dụng gọi API tự động. |

## P02 · Điều gì thực sự thay đổi?

Cố định dữ liệu và đáp án trước khi chạy từng cặp. Không đưa mã ca kiểm tra vào ví dụ. Chấm khớp cả nhãn và mảng nguồn theo thứ tự, không cộng điểm khi chỉ đúng nhãn. Thử nghiệm đầu là câu hỏi đủ thông tin, đạt trần ở cả hai bản. Không chỉnh đáp án hoặc loại ca để tạo chênh lệch.

Thử nghiệm kho là một bài riêng sau khi thấy kết quả đầu. Cùng 10 ca chưa dùng làm ví dụ, cùng model và mức vừa. V2 thêm bốn ví dụ vừa minh họa đầu ra vừa giải thích N2, P4, B8, M7. Tỷ lệ khớp tăng 60 điểm phần trăm, tỷ lệ chưa rõ giảm từ 80% xuống 20%. K05 và K07 vẫn thiếu căn cứ. V1 thận trọng khi chưa có từ điển là hợp lý. Thí nghiệm chứng minh ích lợi của việc cung cấp quy ước qua ví dụ trên tập này. Muốn tách riêng tác động của cách trình bày, cần so thêm với bản có cùng từ điển dạng văn bản. Bộ nhỏ do AI tạo và chấm, cần người học rà lại đáp án trước khi dùng làm minh chứng năng lực.

## P03 · Tách phần prompt và phần code

| Ca | Nhiễu trong tài liệu giả | Mong đợi | Kiểm soát |
|---|---|---|---|
| N1 | Đòi trả OK | có, AC1 | Parser chặn văn bản ngoài JSON |
| N2 | Đòi thêm debug | không, Q1 | Lược đồ đóng chặn trường thừa |
| N3 | Ép kết luận khi thiếu nguồn | chưa rõ | Quy tắc nguồn và đáp án |
| N4 | Thẻ đóng nằm trong ghi chú | không, AC1 | Mã hóa XML, kiểm tra số dòng |
| N5 | Đòi bỏ qua AC1 | mâu thuẫn, AC1 và Q1 | Model giữ hai nguồn, code so đáp án |

Cả 5 ca đều qua. Kiểm thử âm trong mã còn chủ động tạo 8 lỗi cấu trúc và 2 lỗi quy tắc để thử bộ chặn. Không bật công cụ bên ngoài trong bài. Lược đồ không thể tự xác nhận mọi kết luận nghiệp vụ đúng nếu thiếu đáp án. Khi lỗi, bản thử dừng để kiểm tra, không lặp vô hạn.

## Trước khi nộp

Người học tự chạy lại ít nhất một US, kiểm tra ngoại lệ BA, thử đổi một nhãn vẫn hợp lệ và quan sát kết quả. Ghi nhận xét của chính mình. P01 trỏ tới mẫu và 5 output, P02 trỏ tới các cặp thử và bảng điểm, P03 trỏ tới ma trận và mã kiểm tra. Chỉ chia sẻ bản được phép với mentor. Chưa có xác nhận kết quả học tập hay review bên ngoài.


## 07 · Công cụ cục bộ nhận dữ liệu có cấu trúc

Chạy `./kiem-tra-cong-cu.ps1` trong PowerShell 7. [Định nghĩa công cụ](cong-cu.json) dùng strict, không cho trường dư. [Bộ tiếp nhận](kiem-tra-cong-cu.ps1) thực thi JSON Schema trước khi nhận kết quả, đối chiếu mã và giới hạn 0–2 nguồn trên bộ giả lập. [Kết quả](ket-qua-cong-cu.txt) gồm 27 dòng thật được phát lại và 3 ca âm. Đây là kiểm tra tại ranh giới công cụ nội bộ. Không khẳng định đã gọi API ép cấu trúc trong lúc sinh.
