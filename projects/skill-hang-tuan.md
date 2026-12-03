# Kênh tạo skill hàng tuần

Từ 2026-12-03: một kênh chat riêng, mỗi tuần làm một skill. Thư mục làm việc: `D:\học tập\skill-hang-tuan\` (mỗi tuần một thư mục con).

## Tuần 1-3 — Explosion (Megumin, KonoSuba) — bản đầu 2026-12-03, user kéo dài 2-3 tuần để làm hoàn hảo nhất có thể
- Skill: `~/.claude/skills_library/ue5-megumin-explosion/` (SKILL.md, scripts, C++ nhân vật test, SPEC, LESSONS). Bản làm việc + ảnh: `D:\học tập\skill-hang-tuan\tuan-1-explosion-megumin\`.
- UE 5.8 Niagara qua editor MCP trong sandbox `D:\Train_Video\VFXTrain`: 6 hệ `NS_MG_*` (5 ở điểm nổ + 1 ở người niệm), vật liệu `M_MegCircle2`, `M_MegGlowDisc`, `M_MegFire3`, `M_MegSmoke2`, `M_MegGlowFX`.
- Chuẩn so sánh: GIF movie người dùng gửi (tháp 7 vòng đỏ dưới vòng đỉnh lớn, cột sáng, tia giáng, impact frame đỏ, vòm → cầu lửa).
- Test: map `/Game/VFX_Train/Maps/L_MeguminTest` (editor mở thẳng map này), nhân vật `AMeguminTestCharacter` (WASD, chuột, Space, chuột trái/E niệm), ngã gục 3 s sau khi nổ như anime.
- Quyết định của người dùng: giống bản gốc nhất có thể; không chớp trắng/đen toàn màn hình; 7 vòng đỏ; 7 vòng ngắm; tham số `POWER` để sau ghép skill tăng sức công phá.
- Đợt 2 (2026-12-03 chiều, theo 2 video game người dùng gửi): impact frame chiếu thẳng lên màn hình người chơi (camera modifier C++ `UMeguminImpactFrame` + vật liệu hậu kỳ `M_MegImpactPP`: khung mực trắng-đen → khung đỏ của movie → mờ, ~0.4 s, tắt được); cột lửa anime phóng lên trời sau vụ nổ (`NS_MG_Column`, `M_MegFireColumn`); nhân vật làm trong Blender 5.3 (`blender_megumin.py`: rig 25 xương tên kiểu UE, clip Idle/Run/Cast 10 s khớp mốc nổ: niệm, chĩa gậy 4.6 s, bị hất 5.0 s, ngã sấp 5.6 s, đứng dậy 9.8 s), quả cầu phép gắn xương `gem` đầu gậy (`NS_MG_StaffOrb`). Kiểm chứng PIE quay chậm 20 lần, ảnh `shots10/`.
- Còn mở: cột lửa vẫn mảnh/yếu hơn video v10 vì vòm nổ sáng trắng che chân cột; mảng đỏ trên cầu lửa; âm thanh. User muốn cài agent-desktop (Vercel Labs) nhưng `npm install -g` bị chặn bởi bộ phân loại quyền → user tự chạy lệnh.
