# Đầu tư công và năng lực thẩm định

[English](README.md) · [Français](README.fr.md) · [Nederlands](README.nl.md) · **Tiếng Việt**

[Kim Phuc Tran](https://sites.google.com/view/kim-phuc-tran) · ENSAIT, Université de Lille · GEMTEX

## Mở khóa nguồn vốn chưa dùng có giúp đưa thêm dịch vụ AI vào vận hành không?

Một quỹ công đồng tài trợ 20 dự án AI thí điểm. Mỗi dịch vụ đã triển khai cần có chứng nhận đủ điều kiện còn hiệu lực. So sánh hai quy tắc xử lý vốn cam kết chưa dùng khi chuyên viên giải quyết hồ sơ tồn đọng và một số chứng nhận hết hạn.

[Mở phòng thí nghiệm](https://kimphuctran.github.io/public-investment-lab/?lang=vi) · [Tải bản chạy ngoại tuyến](https://github.com/kimphuctran/public-investment-lab/raw/refs/heads/master/index.html) · [Xem cách tính](model.js) · [Kiểm tra ví dụ](model.test.js)

## Bản thảo liên quan

*Public investment under revocable qualification: Co-financing, commitment release and review capacity*  
Kim Phuc Tran · **Đang phản biện**

[![Dịch vụ đủ điều kiện theo hai quy tắc quyết toán](preview.webp)](https://kimphuctran.github.io/public-investment-lab/?lang=vi)

### Bối cảnh nghiên cứu

Từ **2020**, Kim Phuc Tran tham gia đánh giá dự án nghiên cứu và đổi mới ở Wallonie. Sau khi cấp kinh phí, bao nhiêu dịch vụ có thể duy trì hoạt động nếu giấy phép cần được xét lại định kỳ?

## Thí nghiệm đầu tiên

Trong kịch bản đầu, giảm năng lực thẩm định xuống một lượt và so sánh hai đường biểu diễn số dịch vụ đủ điều kiện. Đặt lại năm lượt, giảm tỷ lệ hết hạn về 0 và giải thích khi nào vốn cam kết chưa dùng ảnh hưởng đến dịch vụ.

Chọn **Ghim để so sánh** trước khi thay đổi tham số. Đối chiếu giá trị đã lưu với giá trị hiện tại phía trên đồ thị. Chọn **Xem kết quả dạng số** để đọc từng điểm, **Xuất CSV** để lưu chuỗi hiện tại và **Lưu JSON** để lưu chi tiết so sánh.

| Kịch bản | Vốn được mở khóa | Hoạt động khi mở khóa vốn | Dịch vụ tăng thêm | Diễn giải |
|---|---:|---:|---:|---|
| Mở khóa vốn có tác động | 12.00 | 10.30 | 46.45 | Mở khóa vốn làm tăng tổng dịch vụ tích lũy |
| Thiếu người thẩm định | 12.00 | 5.72 | 0 | Số lượt thẩm định giới hạn dịch vụ theo cả hai quy tắc |
| Vốn đối ứng đầy đủ | 0 | 4.34 | 0 | Khi đối ứng đầy đủ, không còn vốn để mở khóa |

Trong 15.20 đơn vị tương đương đã triển khai, có 4.38 đơn vị hoạt động trong quý 12 khi vốn bị giữ lại và 10.30 khi mở khóa vốn. Sau khi mở khóa, còn 0 đơn vị vốn khả dụng.

## Câu hỏi nghiên cứu và giả định

Đầu tư công khi chứng nhận có thể bị thu hồi đòi hỏi phân biệt công suất đã lắp đặt với dịch vụ có thể sử dụng. Nhóm dự án đơn giản hóa này minh họa tác động đồng thời của các cam kết có điều kiện và năng lực thẩm định đến dịch vụ theo thời gian.

[Kho nghiên cứu đầu tư công](https://github.com/kimphuctran/ai-investment-qualification) chứa mô hình gốc và tài liệu tái lập. Kịch bản ở đây dùng các giả định riêng.

```text
Reviews = min(slots, free funds, installed − still qualified)   ·   Active = still qualified + reviews
```

| Tham số | Phạm vi | Giá trị ban đầu |
|---|---:|---:|
| Ngân sách công ban đầu | 40–120 units | 60 units |
| Đóng góp của đối tác | 0–100 % | 40 % |
| Số lượt thẩm định mỗi quý | 0–12 lượt | 5 lượt |
| Tỷ lệ chứng nhận hết hạn | 0–40 % | 15 % |

Quỹ dành trước 40 đơn vị. Mỗi dự án nhận một đơn vị cộng khoản đối ứng bằng tỷ lệ đóng góp e của đối tác, nên còn 20(1 − e) đơn vị chưa dùng. Khoản này được mở khóa từ quý 1 hoặc bị giữ lại trong cả 12 quý. Giả định công suất đã triển khai là 12 + 8e trong cả hai trường hợp.

Ban đầu chưa có dịch vụ nào được chứng nhận. Mỗi quý, một tỷ lệ cố định các chứng nhận cũ hết hạn trước khi thẩm định. Một lượt thẩm định tốn một đơn vị và cấp chứng nhận cho một dịch vụ. Đơn vị dịch vụ tương đương có thể nhận giá trị lẻ để biểu diễn nhóm có thể chia nhỏ. Ví dụ này giữ nguyên các khoản đóng góp và bỏ qua phản ứng chiến lược, biến động bàn giao và đợt cấp vốn mới.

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

## Các thí nghiệm liên quan trong kho này

- [AI có trách nhiệm trong giáo dục đại học](https://kimphuctran.github.io/public-investment-lab/experiments/responsible-ai-education/?lang=vi) · Sinh viên có thể nâng cao kỹ năng AI trong khi việc giám sát học phần bị chậm nhịp không? [Mã nguồn và giả định](https://github.com/kimphuctran/public-investment-lab/tree/master/experiments/responsible-ai-education)  
  Bản thảo liên quan · [*From AI literacy to responsible AI capability in higher education: Institutional conditions, human agency, and a testable framework*](https://github.com/kimphuctran/public-investment-lab/tree/master/experiments/responsible-ai-education#related-manuscript)  
  Kim Duc Tran, Thi Anh Dao Nguyen và Kim Phuc Tran

[Xem cả 17 phòng thí nghiệm tương tác](https://kimphuctran.github.io/public-investment-lab/experiments/?lang=vi)
