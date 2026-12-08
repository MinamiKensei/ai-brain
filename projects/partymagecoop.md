# PartyMageCoop (cập nhật 2026-12-08)

Mục tiêu duy nhất hiện tại. Game phép thuật co-op hỗn loạn, UE 5.8 C++, Listen Server, friendly fire.
Code: `D:\Train_Video\PartyMageCoop`; kế hoạch: `Docs/ROADMAP_1_NAM.md`.

- Phạm vi: 8 người, Steam $5, hạn ~11/2027 (học 12/2026-2/2027, làm 3-11/2027). Muốn 100 phép, nhiều map.
- Nhặt trang phép vào Spellbook; lượt dùng Common 5 / Rare 3 / Legendary 2 / Mythical 1. Hết phép chỉ còn đẩy. Ghost + bia mộ hồi sinh.
- 5 nguyên tố Fire/Water/Lightning/Wind/Oil, 15 combo (`Docs/ComboMatrix.json`).
- Mythical: không combo, một đòn hạ địch (không hại đồng đội), có cutscene; tên và hình ảnh phải tự sáng tạo.
- Build đã pass. Còn thiếu: ragdoll thật, Niagara VFX, cấu hình Steam.
- Còn mở: sự kiện thứ 3; phong cách hình (low-poly hay anime cel-shade).
- 2026-11-28: người dùng sợ game Unreal nặng với máy người chơi, đã nhờ chỉnh `Config/DefaultEngine.ini` cho nhẹ (TAA thay TSR, tắt motion blur, Nanite, SSR). Lumen và Virtual Shadow Maps vốn tắt sẵn. Chạy `-game -nullrhi` thấy cấu hình được nạp; **chưa đo FPS** (dự án chưa có map/Content), chưa commit trong repo game.
- 2026-11-28: cân nhắc Unity. Claude đề xuất ở lại Unreal, xét lại cuối 1/2027 bằng bản thử 2 người chơi qua mạng + đo FPS trên máy yếu (người dùng chưa chốt). Điểm nghiêng về Unity: nhẹ máy hơn, code dạng chữ nên AI làm việc dễ hơn.
- Phí Unreal (xem trang EULA 2026-11-28): 5% phần doanh thu gộp trọn đời vượt $1 triệu mỗi game (gộp trước phí Steam, không tính VAT/thuế bán hàng); miễn quý nào game thu dưới $10.000 và doanh thu trên Epic Games Store; 3,5% nếu đạt điều kiện "Launch Everywhere with Epic".
- 2026-12-01: lịch đổi theo yêu cầu: học 12/2026-1/2027, Xưởng game trong PartyMageCoop 2/2027, làm game theo lộ trình từ 3/2027 (đã ghi vào ROADMAP_1_NAM.md, chưa commit repo game).
- 2026-12-02: train VFX trong project thử riêng `D:\Train_Video\VFXTrain` (không đụng game). Có 12 Niagara (cầu lửa + trail, nổ, sét, hồi máu, aura, vòng phép, mưa GPU, khói, tia lửa, băng, hit flash, flipbook), 9 material (glow, dissolve, khiên fresnel, heat haze, decal vòng phép...) và C++ spawn/pool/multicast đã chạy thử Listen Server. Skill: `ue5-editor-mcp-automation`, `ue5-niagara-mcp-builder`, `ue5-vfx-materials-mcp`, `ue5-vfx-cpp-netcode` trong `~/.claude/skills_library`. Thêm 7 chiêu kiểu anime tự thiết kế (vụ nổ khổng lồ nhiều lớp lấy cảm hứng Explosion của Megumin, chém lưỡi liềm, pháo năng lượng, cổng triệu hồi, cầu xoáy, hào quang, mưa thiên thạch) + rung camera C++, skill `ue5-anime-spell-vfx`. Vòng 2: thêm 8 chiêu nguyên tố (sét, băng, lửa, gió, nước, hố đen, thiên thạch) và mưa thiên thạch C++ chạm đất đúng giờ (0.80–0.82 s / kế hoạch 0.80 s). Tắt emitter theo chất lượng chạy được trong PIE. Tắt theo khoảng cách ở mức emitter chưa đáng tin.
- 2026-12-02: cài thử riêng Claude Code Game Studios 1.3.0 (MIT) ở `D:\ClaudeGameStudios`, tách khỏi PartyMageCoop. Đã quét script và chạy thử 7 hook (exit 0); chưa chạy phiên Claude thật trong đó. Khuyên chưa gộp vào game, xét lại ở tháng 2/2027.

- 2026-12-08: làm lại hệ ma pháp từ đầu, **đã duyệt thiết kế** ở `Docs/HE_THONG_MA_PHAP.md` + sơ đồ ở `Docs/SO_DO_HE_MA_PHAP.md`:
  - 2 nhóm, 11 hệ: Tấn công 7 (Lôi, Hỏa, Băng, Phong, Thủy, Thổ, Quang) + Hỗ trợ 4 (Chữa trị, Tâm Linh, Thực Vật/Mộc, Chúc Phúc); bỏ Dầu & Chaos.
  - Sách phép tối đa 3 nhánh/người (nhặt hệ thứ 4 phải bỏ 1 nhánh rơi ra cho đồng đội), mỗi nhánh 3 bậc gắn với độ hiếm: Sơ/Common (5 lượt) → Trung/Rare (3 lượt) → Cao/Legendary (2 lượt); hết lượt giữ bậc. Mythical (5 lá, 1 lượt) là phép tủ boss map nằm ngoài cây.
  - Combo: 19 phản ứng (Mộc+Hỏa=Cháy lan, Hỏa+Thủy=Sương mù...), cơ chế chung trạng thái + nguyên tố, thêm Hợp thể 2 người (trúng cùng điểm trong 0.4 s). Chốt phép **Phong bậc Trung (Rare): bay 15 s** (`MOVE_Flying` trên `UPartyMageMovementComponent`); phép bắn tia kiểu **Zoltraak hạ xuống bậc Trung (Rare)** nhánh Quang (tự đặt tên gốc); **Mythical** chỉ dành cho đại chiêu hủy diệt quy mô lớn của boss map.
  - Đọc bài X @rewind02 'Build a Game in UE with Claude Opus 5.5' → tóm tắt quy trình cho dự án ở `Docs/CLAUDE_UE_MCP_WORKFLOW.md` (nối MCP chính thức UE 5.8, prompt 1 hệ/lần + Done means + cấm lách lặng lẽ, lộ trình 8 cổng cho hệ ma pháp, test 2 người Listen Server, sửa hỏng 2 lần thì rollback). Repo game chưa commit nhiều thay đổi và chưa có `.mcp.json`: cần làm trước buổi Claude thứ Năm.
