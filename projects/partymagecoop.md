# PartyMageCoop (cập nhật 2026-12-01)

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
- 2026-12-02: cài thử riêng Claude Code Game Studios 1.3.0 (MIT) ở `D:\ClaudeGameStudios`, tách khỏi PartyMageCoop. Đã quét script và chạy thử 7 hook (exit 0); chưa chạy phiên Claude thật trong đó. Khuyên chưa gộp vào game, xét lại ở tháng 2/2027.
