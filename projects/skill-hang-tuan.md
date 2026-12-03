# Kênh tạo skill hàng tuần

Từ 2026-12-03: một kênh chat riêng, mỗi tuần làm một skill. Thư mục làm việc: `D:\học tập\skill-hang-tuan\` (mỗi tuần một thư mục con).

## Tuần 1 — Explosion (Megumin, KonoSuba) — xong 2026-12-03
- Skill: `~/.claude/skills_library/ue5-megumin-explosion/` (SKILL.md, scripts, C++ nhân vật test, SPEC, LESSONS). Bản làm việc + ảnh: `D:\học tập\skill-hang-tuan\tuan-1-explosion-megumin\`.
- UE 5.8 Niagara qua editor MCP trong sandbox `D:\Train_Video\VFXTrain`: 6 hệ `NS_MG_*` (5 ở điểm nổ + 1 ở người niệm), vật liệu `M_MegCircle2`, `M_MegGlowDisc`, `M_MegFire3`, `M_MegSmoke2`, `M_MegGlowFX`.
- Chuẩn so sánh: GIF movie người dùng gửi (tháp 7 vòng đỏ dưới vòng đỉnh lớn, cột sáng, tia giáng, impact frame đỏ, vòm → cầu lửa).
- Test: map `/Game/VFX_Train/Maps/L_MeguminTest` (editor mở thẳng map này), nhân vật `AMeguminTestCharacter` (WASD, chuột, Space, chuột trái/E niệm), ngã gục 3 s sau khi nổ như anime.
- Quyết định của người dùng: giống bản gốc nhất có thể; không chớp trắng/đen toàn màn hình; 7 vòng đỏ; 7 vòng ngắm; tham số `POWER` để sau ghép skill tăng sức công phá.
- Còn mở: mảng đỏ trên cầu lửa chưa hiện rõ (lửa additive đè lên); nhân vật test dùng vật liệu caro mặc định (người dùng nói không cần đẹp); âm thanh (ý tưởng từ video /sfx-designer) chưa làm.
