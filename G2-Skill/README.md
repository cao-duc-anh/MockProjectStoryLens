# StoryLens · G2 · Phân tích User Story

Bài thử bằng tiếng Việt trên dữ liệu giả lập, do Codex triển khai và chạy theo yêu cầu người học. Chưa có đồng đội xác nhận quyền, chưa có mentor chấm. Không cài vào hồ sơ người dùng.

| Mục | Bằng chứng |
|---|---|
| S01 | [Thư mục Skill](storylens-phan-tich-us), [lần dùng trực tiếp](thu/lan-chay.md). Bộ quick_validate của skill-creator báo Skill is valid! |
| S02 | [Dấu vết ba tầng khi phát lại](trace.md). Metadata 330 ký tự mô tả, SKILL.md 15 dòng gồm metadata, tài liệu và script nạp khi cần. Đây là phát lại, không phải telemetry của IDE. |
| S03 | [Hai bộ đầu ra đối chứng](thu) và [bảng điểm](ket-qua.md). |
| S04 | [Mô tả](storylens-phan-tich-us/SKILL.md), [24 quyết định theo metadata](ket-qua.md). |
| S05 | Bảng quyền bên dưới và [mã kiểm tra](storylens-phan-tich-us/scripts/kiem-tra.mjs). |
| S06 | [Quy trình](storylens-phan-tich-us/SKILL.md) và [log kiểm tra lỗi có chủ đích](thu/lan-chay.md). |
| S07 | [Lịch sử phiên bản](CHANGELOG.md) và [đánh giá phát hành](ket-qua.md). |

## Cách thử lại

Dùng Node.js 24 trong G2-Skill. Chạy `node danh-gia.mjs` để đối chiếu nhãn, tái kiểm tra nguồn và ghi lại hai bảng Markdown. Không cần API key. Để kiểm tra với Agent khác, chỉ đưa tên và mô tả cùng các câu trong thu/yeu-cau.json. Yêu cầu chọn có hoặc không theo thứ tự rồi so với thu/nhan.json. Không cho Agent đọc nhãn trước.

Để đo đầu ra, yêu cầu tách từng AC/Q theo thứ tự với bốn trường ma, nguon, noiDung, trangThai. Lần đối chứng chỉ đưa văn bản, trường và bốn nhãn. Lần thứ hai chỉ định dùng $storylens-phan-tich-us, cho đọc tài liệu tham chiếu và chạy validator. Không đưa đáp án. Đầu ra thử có Skill dùng hàm doc tách nguồn và Agent chọn nhãn. Nhãn chấm nằm trong thu/dap-an*.json. Không dùng các file kết quả cũ làm đầu vào khi đánh giá lần mới.

Ví dụ tự kiểm bằng PowerShell 7 từ G2-Skill, không ghi tệp:

~~~powershell
@{vanBan=(Get-Content thu/kho.txt -Raw);dong=(Get-Content thu/co-skill-kho.json -Raw | ConvertFrom-Json)} | ConvertTo-Json -Depth 8 | node storylens-phan-tich-us/scripts/kiem-tra.mjs
~~~

## Bảng quyền

| Tệp | Quyền cần thiết và lý do | Giới hạn tự quyết |
|---|---|---|
| scripts/kiem-tra.mjs | Đọc stdin, xuất stdout hoặc stderr để báo lỗi. Không truy cập mạng hoặc ghi file. | Cố định cách tách, thứ tự, mã, nội dung, tập nhãn và mã thoát. Không phê duyệt nghiệp vụ. |
| danh-gia.mjs | Đọc các tệp thử, Skill và quy ước. Chạy Node con với script cố định để đo mã thoát. Ghi ket-qua.md và trace.md cạnh script. | Chỉ phát lại. Không gọi LLM hoặc tự đổi đáp án. |
| Đoạn lệnh trong log thử | Đọc hai đầu vào, chạy validator và ghi hai kết quả cùng log trong thu. | Chỉ dùng dữ liệu giả lập. Khi phát lại dùng danh-gia.mjs để giữ kết quả gốc. |

Agent chọn nhãn theo bằng chứng, được sửa tối đa hai lần khi kiểm tra thất bại. Không sửa tài liệu nguồn. Cần đồng đội xem xét các quyền trước khi xác nhận điều kiện qua G2. Owner repo không thay thế người review độc lập.

## Đọc kết quả đúng phạm vi

- 24 yêu cầu trộn 12 nên gọi và 12 không nên gọi. Agent độc lập chỉ đọc mô tả rồi phân loại trong một lô. Đây là phép thử chọn Skill, chưa đo cơ chế tự nạp trên từng IDE. Ngưỡng của team chưa xác minh.
- Bộ cơ bản 13/13 cả hai phía. Bộ kho 3/6 lên 6/6 nhờ quy ước C0, C1 và C2 trong tài liệu Skill. Tổng 16/19 lên 19/19. Lợi ích bao gồm thông tin bổ sung và bộ tách nguồn, chưa cô lập ảnh hưởng của định dạng Skill. C8 chưa định nghĩa cần giữ “chưa rõ”.
- Kiểm thử âm chủ động loại một dòng, xác nhận lỗi rồi khôi phục và chạy lại. Validator kiểm tra cấu trúc và trích dẫn, không tự biết nhãn nào đúng về nghiệp vụ. Cần người học tự kiểm lại nhãn trước khi dùng thật.
