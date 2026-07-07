# AI PROMPT LOG - TECHBANK TRANSACTION OPTIMIZATION
**Project**: TechBank End-of-Day Transaction Processing System  
**Engineer**: Data Engineer (Junior)  
**Mentor**: Senior Developer ("Senpai")  
**Date**: 2026-07-07  

---

## 📝 Mục tiêu (Objective)
Ghi lại nhật ký các câu lệnh (Prompts) đã sử dụng để phân tích mã nguồn cũ, lên phương án thiết kế và triển khai tối ưu hóa luồng dữ liệu mảng giao dịch. Mục tiêu cốt lõi là áp dụng linh hoạt bộ ba vòng lặp (`for`, `while`, `do-while`) để tự động hóa xử lý, tối ưu tài nguyên CPU bằng lệnh ngắt sớm (`break`) và tăng độ chống chịu của hệ thống mạng bằng cơ chế thử lại (`retry`).

---

## ⏱️ Chi tiết lịch sử câu lệnh (Prompt History)

### 🔹 Prompt 1: Gửi bối cảnh ngân hàng & Yêu cầu phân tích kiến trúc dữ liệu
* **Mục đích**: Cung cấp đoạn mã cũ đang viết tay thủ công của TechBank, yêu cầu AI hướng dẫn ánh xạ (Mapping) 3 bài toán nghiệp vụ (Tính tổng, Lọc gian lận, Kết nối mạng) tương ứng với 3 loại vòng lặp phù hợp nhất.
* **Nội dung Prompt**:
    > *"Bạn là một Data Engineer cao cấp đóng vai Senpai... Hệ thống thanh toán cuối ngày của ngân hàng TechBank đang bị quá tải và liên tục treo (crash). Nguyên nhân do lập trình viên cũ xử lý mảng dữ liệu hàng ngàn giao dịch bằng cách viết các đoạn code lặp lại thủ công... [Đính kèm toàn bộ mô tả yêu cầu Bước 1 đến Bước 4 và đoạn mã nguồn cũ của TechBank]. Giúp em giải bài này."*

### 🔹 Prompt 2: Yêu cầu xuất báo cáo kiểm thử trên đa tập dữ liệu (Stress Test)
* **Mục đích**: Yêu cầu AI tạo file báo cáo `test_report.txt` chạy trên 3 tập dữ liệu biên khác nhau để chứng minh thuật toán hoạt động hoàn hảo, không dính lỗi crash hay trôi nổi giá trị `undefined` khi gặp mảng trống `[]`.
* **Nội dung Prompt**:
    > *"Tạo File test_report.txt: Ghi log kết quả console (in ra Tổng tiền, trạng thái Gian lận, và số lần thử kết nối) dựa trên ít nhất 3 tập mảng dữ liệu đầu vào khác nhau (Mảng bình thường, mảng toàn số âm, mảng rỗng [])"*

### 🔹 Prompt 3: Đóng gói nhật ký hội thoại dự án ngân hàng
* **Mục đích**: Lưu lại toàn bộ lịch sử các câu lệnh hỏi đáp mang tính tư duy cấu trúc vào một file tài liệu Markdown để hoàn thiện quy trình bàn giao task kỹ thuật.
* **Nội dung Prompt**:
    > *"File ai_prompt_log.md: Lưu lịch sử các câu hỏi đã thảo luận với AI."*

---

## 💡 Bài học thực chiến đắt giá từ Senpai
1. **Chọn đúng công cụ (Vòng lặp phù hợp)**: Vòng lặp `for` sinh ra cho tập hợp cố định biết trước số phần tử; `while` tối ưu cho các điều kiện tìm kiếm động cần ngắt sớm; và `do-while` là giải pháp độc quyền cho các tác vụ cần thử nghiệm thực thi trước khi check điều kiện như mạng lưới kết nối DB/API.
2. **Tối ưu hóa tài nguyên (CPU Resource)**: Tư duy đặt lệnh `break` ngay khi phát hiện giao dịch đáng ngờ giúp hệ thống ngân hàng tiết kiệm hàng triệu phép toán vô nghĩa khi mảng dữ liệu phình to lên cuối ngày.
3. **Phòng vệ dữ liệu biên (Defensive Programming)**: Kiểm thử kỹ càng với mảng rỗng `[]` và mảng số âm giúp Kỹ sư dữ liệu luôn làm chủ mọi tình huống dữ liệu lỗi truyền về từ Core Banking, đảm bảo server đạt trạng thái Crash-free.