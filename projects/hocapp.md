# HocApp (app tự học C++/Unreal, cập nhật 2026-11-26)

Code: `D:\học tập\HocApp`; chạy bằng `start.bat` → http://127.0.0.1:5174/. Sửa bài trong `data/w1-w4.js` xong thì chạy `python tools/check.py`.

- App chỉ chạy khi cửa sổ chạy `start.bat` còn mở (đã gặp 2026-11-26: mở lại app Claude làm tắt máy chủ đang chạy trong tab terminal của nó). `start.bat` tự bật Ollama nếu đang tắt.
- 2026-11-26: người dùng muốn hỏi bài ngay trong app, không phải chuyển tab. Đã thêm trợ giảng (`tutor.js`, `POST /ask`) dùng Ollama `qwen2.5:7b` chạy trên máy.
- Model 7B không tự phân biệt tốt "gợi ý" với "xin lời giải" nên `server.js` tự chọn chế độ (`wantsSolution`). Model vẫn có thể nói sai kiến thức C++.
