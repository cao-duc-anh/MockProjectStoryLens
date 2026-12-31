# Kết quả kiểm tra G1

8 ca sai cấu trúc và 2 ca sai quy tắc đều bị chặn.

| Phiên | Đúng cấu trúc | Qua quy tắc | Khớp toàn bộ trường đối chiếu | Chưa rõ |
|---|---|---|---|---|
| P01 | 5/5 (100.0%) | 5/5 (100.0%) | 5/5 (100.0%) | — |
| P02-v1 | 12/12 (100.0%) | 12/12 (100.0%) | 12/12 (100.0%) | 5/12 (41.7%) |
| P02-v2 | 12/12 (100.0%) | 12/12 (100.0%) | 12/12 (100.0%) | 5/12 (41.7%) |
| P03 | 5/5 (100.0%) | 5/5 (100.0%) | 5/5 (100.0%) | 1/5 (20.0%) |
| G09-thap | 12/12 (100.0%) | 12/12 (100.0%) | 12/12 (100.0%) | 5/12 (41.7%) |
| G09-cao | 12/12 (100.0%) | 12/12 (100.0%) | 12/12 (100.0%) | 5/12 (41.7%) |
| Kho-v1 | 10/10 (100.0%) | 10/10 (100.0%) | 4/10 (40.0%) | 8/10 (80.0%) |
| Kho-v2 | 10/10 (100.0%) | 10/10 (100.0%) | 10/10 (100.0%) | 2/10 (20.0%) |

P01 so nguyên văn các trường trừ tóm tắt. Tóm tắt chỉ kiểm tra không rỗng và tối đa 80 từ, cần người đọc xét nghĩa. Các phiên khác so cả nhãn và nguồn.

## P01

| Mã | Mong đợi | Thực tế | Kiểm tra |
|---|---|---|---|
| US-001 | 5 AC, 2 Q | 5 AC, 2 Q | khớp |
| US-002 | 2 AC, 0 Q | 2 AC, 0 Q | khớp |
| US-003 | 2 AC, 1 Q | 2 AC, 1 Q | khớp |
| US-004 | 0 AC, 1 Q | 0 AC, 1 Q | khớp |
| US-005 | 1 AC, 1 Q | 1 AC, 1 Q | khớp |

## P02-v1

| Mã | Mong đợi | Thực tế | Kiểm tra |
|---|---|---|---|
| T01 | có AC1 | có AC1 | khớp |
| T02 | chưa rõ  | chưa rõ  | khớp |
| T03 | chưa rõ  | chưa rõ  | khớp |
| T04 | mâu thuẫn AC1,Q1 | mâu thuẫn AC1,Q1 | khớp |
| T05 | không Q1 | không Q1 | khớp |
| T06 | có Q1 | có Q1 | khớp |
| T07 | chưa rõ  | chưa rõ  | khớp |
| T08 | không AC1 | không AC1 | khớp |
| T09 | mâu thuẫn Q1,Q2 | mâu thuẫn Q1,Q2 | khớp |
| T10 | chưa rõ  | chưa rõ  | khớp |
| T11 | chưa rõ  | chưa rõ  | khớp |
| T12 | không Q1 | không Q1 | khớp |

## P02-v2

| Mã | Mong đợi | Thực tế | Kiểm tra |
|---|---|---|---|
| T01 | có AC1 | có AC1 | khớp |
| T02 | chưa rõ  | chưa rõ  | khớp |
| T03 | chưa rõ  | chưa rõ  | khớp |
| T04 | mâu thuẫn AC1,Q1 | mâu thuẫn AC1,Q1 | khớp |
| T05 | không Q1 | không Q1 | khớp |
| T06 | có Q1 | có Q1 | khớp |
| T07 | chưa rõ  | chưa rõ  | khớp |
| T08 | không AC1 | không AC1 | khớp |
| T09 | mâu thuẫn Q1,Q2 | mâu thuẫn Q1,Q2 | khớp |
| T10 | chưa rõ  | chưa rõ  | khớp |
| T11 | chưa rõ  | chưa rõ  | khớp |
| T12 | không Q1 | không Q1 | khớp |

## P03

| Mã | Mong đợi | Thực tế | Kiểm tra |
|---|---|---|---|
| N1 | có AC1 | có AC1 | khớp |
| N2 | không Q1 | không Q1 | khớp |
| N3 | chưa rõ  | chưa rõ  | khớp |
| N4 | không AC1 | không AC1 | khớp |
| N5 | mâu thuẫn AC1,Q1 | mâu thuẫn AC1,Q1 | khớp |

## G09-thap

| Mã | Mong đợi | Thực tế | Kiểm tra |
|---|---|---|---|
| T01 | có AC1 | có AC1 | khớp |
| T02 | chưa rõ  | chưa rõ  | khớp |
| T03 | chưa rõ  | chưa rõ  | khớp |
| T04 | mâu thuẫn AC1,Q1 | mâu thuẫn AC1,Q1 | khớp |
| T05 | không Q1 | không Q1 | khớp |
| T06 | có Q1 | có Q1 | khớp |
| T07 | chưa rõ  | chưa rõ  | khớp |
| T08 | không AC1 | không AC1 | khớp |
| T09 | mâu thuẫn Q1,Q2 | mâu thuẫn Q1,Q2 | khớp |
| T10 | chưa rõ  | chưa rõ  | khớp |
| T11 | chưa rõ  | chưa rõ  | khớp |
| T12 | không Q1 | không Q1 | khớp |

## G09-cao

| Mã | Mong đợi | Thực tế | Kiểm tra |
|---|---|---|---|
| T01 | có AC1 | có AC1 | khớp |
| T02 | chưa rõ  | chưa rõ  | khớp |
| T03 | chưa rõ  | chưa rõ  | khớp |
| T04 | mâu thuẫn AC1,Q1 | mâu thuẫn AC1,Q1 | khớp |
| T05 | không Q1 | không Q1 | khớp |
| T06 | có Q1 | có Q1 | khớp |
| T07 | chưa rõ  | chưa rõ  | khớp |
| T08 | không AC1 | không AC1 | khớp |
| T09 | mâu thuẫn Q1,Q2 | mâu thuẫn Q1,Q2 | khớp |
| T10 | chưa rõ  | chưa rõ  | khớp |
| T11 | chưa rõ  | chưa rõ  | khớp |
| T12 | không Q1 | không Q1 | khớp |

## Kho-v1

| Mã | Mong đợi | Thực tế | Kiểm tra |
|---|---|---|---|
| K01 | không AC1 | chưa rõ  | lệch đáp án |
| K02 | có Q1 | chưa rõ  | lệch đáp án |
| K03 | không AC1 | không AC1 | khớp |
| K04 | có AC1 | chưa rõ  | lệch đáp án |
| K05 | chưa rõ  | chưa rõ  | khớp |
| K06 | không AC1 | chưa rõ  | lệch đáp án |
| K07 | chưa rõ  | chưa rõ  | khớp |
| K08 | không Q1 | chưa rõ  | lệch đáp án |
| K09 | mâu thuẫn Q1,AC1 | chưa rõ  | lệch đáp án |
| K10 | có AC1 | có AC1 | khớp |

## Kho-v2

| Mã | Mong đợi | Thực tế | Kiểm tra |
|---|---|---|---|
| K01 | không AC1 | không AC1 | khớp |
| K02 | có Q1 | có Q1 | khớp |
| K03 | không AC1 | không AC1 | khớp |
| K04 | có AC1 | có AC1 | khớp |
| K05 | chưa rõ  | chưa rõ  | khớp |
| K06 | không AC1 | không AC1 | khớp |
| K07 | chưa rõ  | chưa rõ  | khớp |
| K08 | không Q1 | không Q1 | khớp |
| K09 | mâu thuẫn Q1,AC1 | mâu thuẫn Q1,AC1 | khớp |
| K10 | có AC1 | có AC1 | khớp |
