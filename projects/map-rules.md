# Luật làm bản đồ game — Chống "mùi AI" (2D & 3D Unity)

Cập nhật: `2026-12-21` (từ cuộc trò chuyện *Kế Hoạch Game*, Turn 52). Áp dụng khi vẽ bản đồ 2D bằng AI hoặc dựng map 3D bằng script trong Unity (Claude Code / Antigravity).

## 1. Bản đồ 2D bằng AI (minimap, layout, blueprint)
- **Cấm chữ & ký hiệu chú thích:** Luôn chốt `no text, no labels, no compass numbers, no watermark` — tự gõ tên địa danh sau.
- **Khóa góc nhìn:** Ghi rõ `strict 90-degree top-down orthographic blueprint, flat 2D` (tránh AI tự bẻ nghiêng 3/4 làm lệch tỉ lệ).
- **Khoảng thở (Negative Space 30–40%):** Chừa mảng trống sạch (đồng cỏ, mặt hồ, sân rộng) để mắt tập trung vào đường và công trình chính.
- **Tự nhiên & hạ tầng có lý do:**
  - Sông suối chảy từ cao xuống thấp, không vòng kín vô lý (trừ hào thành nhân tạo).
  - Mọi đường chính nối từ Điểm A → Điểm B (Cổng → Quảng trường → Lâu đài; Ngã 5 → Rừng → Pháo đài), không vẽ đường cụt đâm vách đá.
- **Màu phẳng & tiết chế:** Bỏ hiệu ứng HDR/khói mù bóng bẩy; khóa `flat color`, `hand-inked parchment / vintage RPG atlas`, tối đa **4–5 tông màu**.
- **Layout-first:** Phác khung tay thô (Paint/sơ đồ) làm ảnh tham khảo trước khi cho AI tô chi tiết để giữ 100% bố cục.

## 2. Dựng map 3D bằng script trong Unity (chống "mùi code")
- **Jitter có kiểm soát (phá sự hoàn hảo):**
  - Nhà dân không xếp hàng/vòng tròn góc `0° / 90°`: xoay lệch `±3°–8°`, dịch vào/ra mép đường `±0.5–1.5 m`, chênh tỷ lệ `±10–15%`.
  - Đường mòn uốn lượn theo địa hình (né đá/đồi, mở rộng ở ngã ba/bãi cắm trại), không thẳng tắp hay sin đều.
- **Clustering (Big–Medium–Small), cấm rải `Random.Range` đều:**
  - 1 cây cổ thụ to → 2–3 cây vừa → 4–6 bụi cỏ/đá nhỏ/nấm → rồi đến khoảng đất trống sạch.
- **Công trình phải sống được:**
  - Cửa chính nhà dân & cửa hàng quay mặt ra trục đường/quảng trường, có khoảng đệm trống trước cửa (không cây/đá/tường chặn).
  - Props có lý do: thùng gỗ/xe đẩy sát hông Quán Ăn, Hội Mạo Hiểm Giả; đèn Tinh thể ở ngã ba, bậc thang, hai bên cổng.
- **Điểm nhấn dẫn mắt mỗi `20–30 s`:** Ở tốc độ chạy `6 m/s` ≈ `120–180 m`. Cây đổ qua suối, tàn tích cột đá, biển gỗ nghiêng, trại cướp bỏ hoang… để định hướng không cần minimap.
- **Verticality (tầng lớp độ cao):** Không phẳng lì `y = 0`; gò đất nhấp nhô `±1–3 m`, lối mòn hơi lõm, trại cướp/đền cổ hơi nhô cao.
- **Tỉ lệ theo mắt người chơi (`~1.6–1.7 m`):**
  - Cửa cao `≥ 2.4–3 m`; hẻm rộng `3–4 m`; đường chính `6–10 m`.
  - Bậc thang cao `≤ 0.2–0.3 m`, sâu `0.35–0.5 m`.
- **Rừng để thám hiểm (Luật 9, HTML 21/12):** Đường lớn chỉ tới bìa rừng. Trong rừng chỉ có vệt mòn mờ, đứt quãng; rương, sự kiện và trại nằm xa vệt mòn để người chơi tự băng rừng.
- **Sương rừng & tầm vẽ (Luật 11, HTML 21/12 — kiểu Silent Hill):** `Exponential Squared` (`FogProfile_Forest`: `dayDensity 0.075`, `nightDensity 0.09`, `FogDome.shader`, `_PMC_FogGrade 0.35`; `FogProfile_Open`: tắt sương ngoài đồng). Trong rừng nhìn rõ `8 m`, mờ dần tới `22 m`, cắt vẽ khoảng `30–31 m` (lưu ý: mốc cũ cho UHD 620 — có thể nới khi chốt GTX 1060). Load trọn scene 1 lần vào RAM, chỉ cắt Render ở GPU.
- **Map seed (nếu dùng):** Ghép mảng **Modular Chunks** & Dungeon thay vì random 100% địa hình rừng núi.

## 3. Prompt mẫu vẽ bản đồ 2D
```text
Strict 90-degree top-down 2D game map layout, clean hand-inked vintage fantasy cartography style, flat muted colors (4-5 tones only), clear negative space around roads and clearings, functional connected roads from gate to landmarks, natural winding rivers. NO text, NO letters, NO numbers, NO UI labels, NO glowing HDR effects, NO 3D perspective tilt, NO random dead-end paths, NO cluttered micro-details.
```
