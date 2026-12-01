# HocApp (app tự học C++/Unreal, cập nhật 2026-11-26)

Code: `D:\học tập\HocApp`; chạy bằng `start.bat` → http://127.0.0.1:5174/. Sửa bài trong `data/w1-w4.js` xong thì chạy `python tools/check.py`.

- App chỉ chạy khi cửa sổ chạy `start.bat` còn mở (đã gặp 2026-11-26: mở lại app Claude làm tắt máy chủ đang chạy trong tab terminal của nó). `start.bat` tự bật Ollama nếu đang tắt.
- 2026-11-26: người dùng muốn hỏi bài ngay trong app, không phải chuyển tab. Đã thêm trợ giảng (`tutor.js`, `POST /ask`) dùng Ollama `qwen2.5:7b` chạy trên máy.
- Model 7B không tự phân biệt tốt "gợi ý" với "xin lời giải" nên `server.js` tự chọn chế độ (`wantsSolution`). Model vẫn có thể nói sai kiến thức C++.
- 2026-12-01: làm lại web (theo ý tưởng DeepTutor): 42 bài = 12/2026 (22) + 1/2027 (20). Luật qua bài nằm trong `mastery.js` (test: `node tools/test_mastery.js`): cổng đúng 100%, xem lời giải thì hôm đó không tính, bỏ qua không tính là đã học, ôn sau 2/7/21 ngày. Tháng 2 là Xưởng game (`data/xuong.js`). Tiến độ lưu thêm ở `tien-do.json`. Bản cũ nằm ở `_ban_cu/`.
- Code C++ bài tuần 5-8 kiểm bằng `python tools/verify_ue.py` (build thử bằng UE 5.8, đã đạt 2026-12-01). Phần làm trong Editor chưa được chạy thử. Bài C++ thuần: `python tools/check.py`.
- 2026-12-01: cài DeepTutor 1.7.4 ở `D:\DeepTutor` (chạy `start.bat`, http://127.0.0.1:3782), dùng Ollama `qwen2.5-7b-16k`, đã tắt chạy lệnh trên máy. Mặc định nó mở `0.0.0.0` không đăng nhập: đã sửa `runtime/launcher.py` thành 127.0.0.1 (nâng cấp sẽ mất chỗ sửa, `start.bat` tự chặn). Thử 4 câu cơ bản với model này: sai `7/2` (cả 2 lần), có câu lẫn tiếng Trung; chưa đủ tin để dạy. Chưa cài model embedding nên chưa nạp giáo trình; chưa thử Mastery Path.
