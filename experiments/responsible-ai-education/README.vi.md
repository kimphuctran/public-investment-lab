# AI có trách nhiệm trong giáo dục đại học

[English](README.md) · [Français](README.fr.md) · [Nederlands](README.nl.md) · **Tiếng Việt**

Kim Duc Tran · Thi Anh Dao Nguyen · [Kim Phuc Tran](https://sites.google.com/view/kim-phuc-tran)

## Sinh viên có thể nâng cao kỹ năng AI trong khi việc giám sát học phần bị chậm nhịp không?

Sinh viên đối chiếu thiết kế do AI tạo với yêu cầu kỹ thuật. Giảng viên đưa các bước kiểm tra tương tự vào bảng tiêu chí đánh giá. So sánh những gì mỗi nhóm duy trì được khi có cùng cơ hội đào tạo.

[Mở phòng thí nghiệm](https://kimphuctran.github.io/public-investment-lab/experiments/responsible-ai-education/?lang=vi) · [Tải bản chạy ngoại tuyến](https://github.com/kimphuctran/public-investment-lab/raw/refs/heads/master/experiments/responsible-ai-education/index.html) · [Xem cách tính](model.js) · [Kiểm tra ví dụ](model.test.js)

## Bản thảo liên quan

*From AI literacy to responsible AI capability in higher education: Institutional conditions, human agency, and a testable framework*  
Kim Duc Tran, Thi Anh Dao Nguyen và Kim Phuc Tran · **Đang phản biện** · [Bản thảo trên SSRN](https://doi.org/10.2139/ssrn.7571959)

[![Năng lực trong bài làm của sinh viên và đánh giá của chương trình](preview.webp)](https://kimphuctran.github.io/public-investment-lab/experiments/responsible-ai-education/?lang=vi)

### Bối cảnh nghiên cứu

Năm **2021**, Kim Phuc Tran chủ trì xây dựng chương trình kỹ sư AI và khoa học dữ liệu tại Đại học Đông Á. Nghiên cứu theo dõi việc sinh viên thực hành xác minh và cách giảng viên đưa kỹ năng này vào đánh giá.

## Thí nghiệm đầu tiên

Bắt đầu với mức áp dụng không đồng đều và tăng cơ hội học tập lên 100%. Thực hành của giảng viên có thể cải thiện không? Khôi phục thiết lập ban đầu và xác định mức tích hợp đầu tiên của giảng viên tạo ra tăng trưởng.

Chọn **Ghim để so sánh** trước khi thay đổi tham số. Đối chiếu giá trị đã lưu với giá trị hiện tại phía trên đồ thị. Chọn **Xem kết quả dạng số** để đọc từng điểm, **Xuất CSV** để lưu chuỗi hiện tại và **Lưu JSON** để lưu chi tiết so sánh.

| Kịch bản | Thực hành của sinh viên | Đánh giá của chương trình | Chênh lệch năng lực | Diễn giải |
|---|---:|---:|---:|---|
| Mức áp dụng không đồng đều | 52.0 điểm | 25.3 điểm | 26.7 điểm | Hai nhóm phát triển theo hai hướng khác nhau |
| Thực hành phối hợp | 52.0 điểm | 46.7 điểm | 5.3 điểm | Cả hai nhóm đều tăng năng lực |
| Chương trình quá tải | 33.6 điểm | 30.4 điểm | 3.2 điểm | Cả hai nhóm đều giảm năng lực |

Năng lực của sinh viên tăng và năng lực của chương trình giảm. Mỗi nhóm cần tích của mức áp dụng và cơ hội học tập lớn hơn 0.50 để vượt mức 40 điểm ban đầu.

## Câu hỏi nghiên cứu và giả định

Bài báo đặt cận trên cho năng lực. Bài tập dùng một phương trình đơn giản hơn, không có cận trên, để so sánh hai nhóm. Mục tiêu là xem cơ hội học AI, mức áp dụng vào công việc hằng ngày và các rào cản đối với việc sử dụng có trách nhiệm cùng tác động đến năng lực theo thời gian như thế nào.

```text
R = χI / (D + 0.20)   •   dC/dt = 4R − 0.10C
```

| Tham số | Phạm vi | Giá trị ban đầu |
|---|---:|---:|
| Cơ hội học tập | 0–100 % | 80 % |
| Thực hành của sinh viên | 0–100 % | 85 % |
| Mức tích hợp của giảng viên | 0–100 % | 35 % |
| Rào cản chung | 0–100 % | 30 % |

Dùng tỷ lệ dạng thập phân cho cơ hội I, mức áp dụng χ và rào cản D. Sinh viên thực hiện các bước kiểm tra trong bài làm. Giảng viên đưa các bước này vào đánh giá, đại diện cho thực hành ở cấp cơ sở đào tạo. Khối lượng công việc và quy định chưa rõ ràng cản trở cả hai nhóm. Số hạng 0,20 giữ mẫu số luôn dương.

Mỗi chỉ số năng lực C bắt đầu ở 40 điểm. Khi đầu vào cố định, chỉ số tiến đến 40R, nên tỷ số sẵn sàng R lớn hơn 1 đồng nghĩa với tăng trưởng so với ban đầu. Chỉ số có thể vượt 100. Đây là quỹ đạo giả định của hai nhóm, không phù hợp để chấm điểm sinh viên hay xếp hạng cơ sở đào tạo.

Các số liệu đến từ những kịch bản mô phỏng nhằm minh họa câu hỏi nghiên cứu. Chúng không phải là ước lượng thực nghiệm và chưa chứng minh hiệu quả trong thực tế.

## Chạy và kiểm tra

Lưu `index.html` và mở bằng trình duyệt. Mọi phép tính và thao tác xuất kết quả đều chạy trên máy. Sau khi tải tệp, bạn không cần cài đặt, tạo tài khoản, kết nối Internet hay tải dữ liệu lên máy chủ.

Dùng Node.js từ phiên bản 18 để kiểm tra mô hình, ba kịch bản có sẵn và 81 tổ hợp tham số.

```bash
node model.test.js
node scenarios.test.js
```

Trang ngoại tuyến dùng cùng phép tính với `model.js`. Sau khi sửa mô hình, chạy `node sync.js` để cập nhật bản nhúng. Bảng và ảnh giao diện trong README thể hiện cấu hình ban đầu.

[Khám phá bộ phần mềm nghiên cứu](https://sites.google.com/view/kim-phuc-tran#h.sgnovtza0enc)

[Xem cả 17 phòng thí nghiệm tương tác](https://kimphuctran.github.io/public-investment-lab/experiments/?lang=vi)
