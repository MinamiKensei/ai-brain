# Luật làm model 3D — PartyMageCoop (Unity 6.7 LTS, URP, cel phẳng)

Cập nhật: `2026-12-21` (rút gọn từ tài liệu 26 trang *"Bộ luật làm model 3D cho game (Tripo + Charakuru)"*). Con số đánh dấu *(đề xuất)* sẽ chỉnh sau khi đo FPS thật.

## Bối cảnh
- Game co-op 5 người, góc nhìn thứ nhất, anime cel phẳng/unlit, bóng blob.
- Máy tối thiểu: **Intel UHD 620 + 8 GB RAM, 720p Low, 30 FPS**.
- Thiết kế nhân vật và quái là của người dùng; AI chỉ sửa kỹ thuật, không đổi thiết kế khi chưa hỏi.
- Công cụ: **Tripo Studio (MCP)**, **Charakuru** (ảnh → VRM 1.0, ~100k polygon), **Blender**, **Bob** (prop tĩnh, GLB).

## Ngân sách (tris LOD0 / texture cao, Low / xương)
- **Người chơi:** `4.000–6.000` / `1024²`, `512²` / Humanoid + `≤20` xương lắc, `≤2` vật liệu.
- **Tay góc nhìn thứ nhất:** `1.500–3.000` / `1024²`, `512²`.
- **Boss:** `6.000–10.000` / `2048²`, `1024²` / `≤60` xương *(đề xuất)*.
- **Quái thường:** `1.500–3.000` / `512²`, `256²` / `≤25` xương *(đề xuất)*.
- **NPC:** `2.000–4.000` / `512²`, `256²` / Humanoid, không xương lắc *(đề xuất)*.
- **Vũ khí rơi:** `300–1.500`; prop nhỏ `50–500`; prop vừa `300–1.500`; module công trình `200–2.000`, atlas/trim sheet chung *(đề xuất)*.
- Đếm tris trong **Unity (Stats)**, không đếm trong Blender.

## Quy trình bắt buộc
1. Không model AI nào vào thẳng Unity; luôn qua **Blender** và chạy script kiểm tra (`model_check.py`).
2. **Charakuru** xuất `~100k` polygon: giữ VRM làm bản gốc, làm bản game `5–6k` tris (retopo, giữ khung xương, Data Transfer weight, bake atlas).
3. **Tripo:** Smart Mesh P2.0, `quad` cho thứ cần rig (`số quad = nửa số tris mục tiêu`); `tri` cho prop; texture `2K`, tắt PBR; bật Smart UV khi retopo.
4. **Rig người:** preset `Unity Humanoid Compatible`; quái không phải người: `Others/Generic`.
5. **Báo credit Tripo ước tính và chờ người dùng đồng ý trước mỗi lệnh tốn credit.** Ghi `task ID` vào `LICENSE.md`.
6. Không cài plugin, gói Unity, phần mềm khi chưa được đồng ý. Không ghi đè file trong `ArtSource/`; luôn lưu phiên bản mới (`_v001`, `_v002`...).

### Đo hình bằng OpenCV khi có ảnh mẫu *(thêm 2026-12-31, chưa chạy thử trong dự án)*
Áp dụng khi dựng/sửa model theo ảnh mẫu, để sửa theo số đo thay vì ước lượng bằng mắt. Bổ sung cho `model_check.py`, không thay danh sách kiểm tra cuối.
1. **Trước khi sửa:** gom đủ ảnh mẫu (trước, nghiêng, sau; video xoay nếu có). Chừa riêng 2–3 góc/ánh sáng **không dùng khi sửa**, chỉ để nghiệm thu.
2. **Cố định** camera, tiêu cự, độ phân giải, ánh sáng, tư thế; căn ảnh render khớp ảnh mẫu. Lệch thì kiểm tra **tư thế trước, hình khối sau**.
3. **Mỗi vòng sửa**, script Python tự làm trên máy: tách bóng đen trắng, tính `IoU` và độ lệch viền; bản đồ nhiệt chỗ lệch; cắt phóng to chỗ lỗi trước/sau; ghép 4 góc (trước, 45°, nghiêng, sau).
4. **Sửa chính model.** Cấm đổi camera hay che chỗ lỗi để tăng điểm.
5. Chỉ giữ bản mới khi chỗ cần sửa tốt lên **và** góc khác không xấu đi. `IoU` chỉ đo viền ngoài: mặt, tóc, vải vẫn phải xem ảnh cận cảnh.
6. **Tiết kiệm token:** AI chỉ xem 1–2 ảnh ghép mỗi vòng; đặt trước số vòng tối đa, hết vòng mà chưa đạt thì dừng và báo.
7. Cần `opencv-python` (máy chưa cài lúc 2026-12-31): hỏi người dùng trước khi cài. Lưu ảnh render, ảnh đo và số đo từng vòng.

Nguồn: [路遥](https://x.com/JamesDa55049936/status/2137798269770076571), [すしさん](https://x.com/mamesiva64/status/2137788108565606713).

## Lưới
- Metric, `Unit Scale 1.0`, apply transform, gốc ở giữa hai bàn chân / giữa đáy prop. Nhân vật quay về `-Y` trong Blender (`+Z` Unity).
- Merge by Distance, xóa mặt bên trong khuất, không còn cạnh `non-manifold`, normal hướng ra ngoài.
- Mặt nhìn từ hai phía (mái, vạt áo, cánh) phải có độ dày (`Solidify`) hoặc mặt sau. *(Bài học: mái nhà một mặt bị nhìn xuyên.)*
- `≥3` vòng cạnh ở mỗi khớp vai, khuỷu, hông, gối; giữ vòng cạnh quanh mắt, miệng khi giảm lưới.

## UV, texture, vật liệu
- Một bộ UV, không chồng, lề `4–8 px`. Prop dùng atlas chung.
- Texture phẳng màu anime: xóa bóng/ánh sáng AI vẽ sẵn; không normal, metallic, roughness.
- Base Color sRGB; `BC1` nếu không trong suốt, `BC7` nếu có; mipmap bật.
- Dùng shader cel của dự án (tương thích SRP Batcher). Không dùng Lit/PBR hay MToon trong trận.
- Viền đảo mặt chỉ cho nhân vật/boss, tắt ở Low. Tóc, lá: **Alpha Clip**, không trong suốt mềm.

## Rig, xương lắc & lớp nền chống chạm
- Humanoid `≥15` xương bắt buộc, T-pose, tên rõ và đối xứng, roll thống nhất, không xương IK thừa.
- `≤4` xương ảnh hưởng mỗi đỉnh (`Limit Total = 4` + `Normalize All`).
- Thử tư thế cực: giơ tay, ngồi xổm, bước dài, xoay hông `45°`, cúi gập `60°`, một vòng chạy.
- Vải dài (tà áo, váy, áo choàng): dựng A-pose chân hơi dang, khe hở `1–2 cm` với chân; chuỗi `3–5` xương lắc, `2–3` vòng cạnh mỗi đoạn; weight vải theo `Hips` + xương lắc (**không** theo đùi); collider viên nang ở đùi, gối, bắp chân. *(Bài học: tà áo dài xuyên chân, cứng, xoắn.)*
- Tóc Tripo là khối tĩnh: cần lắc thì thêm xương lắc và collider đầu/cổ/vai/ngực.
- Lớp nền chống chạm: thân nền trong cùng, lớp ngoài không bao giờ nhỏ hơn lớp trong; hở `3–5 mm` (đồ bó, `8–10 mm` ở khớp), `1–2 cm` (áo khoác), `2–5 cm` (váy, áo choàng), `≥5 mm` (tóc); xóa thân bị che kín, giữ dải `2–3 cm` dưới mép áo; đồ bó chép weight từ thân nền (Data Transfer); phụ kiện cứng weight `1.0` cho một xương, cắt đôi nếu qua khớp; collider = `chi + 1–2 cm`; không dùng mẹo shader để che. `model_check.py` phải sạch `C01`/`C02`.

## Animation, xuất & nhập Unity
- Di chuyển tại chỗ, không root motion (Netcode quyết định vị trí). `30 fps`, Loop Pose xanh cho clip lặp.
- Phép niệm dùng layer nửa thân trên với Avatar Mask. Đòn đánh có Animation Event lúc trúng.
- Tay góc nhìn thứ nhất là model riêng, vẽ trên layer riêng, không đổ bóng; gậy gắn ở `Socket_Staff`.
- **FBX:** Apply Scalings `FBX All`, Forward `-Z`, Up `Y`, Apply Transform, tắt `Add Leaf Bones`, Smoothing `Face`, không nhúng texture, animation file riêng.
- **Unity:** `Scale Factor 1`, Convert Units bật, tắt Read/Write, Humanoid + `Create From This Model`, Skin Weights `4`, Optimize Game Objects bật, Extract Materials rồi gán vật liệu cel.
- **Prop:** Generate Mesh LODs, KHÔNG kèm Static Batching. **Nhân vật:** KHÔNG dùng Mesh LOD; LOD1 tự làm, tên `_LOD0`/`_LOD1`.
- **Nhân vật và quái:** `Cast Shadows Off`, bóng blob, một `Skinned Mesh Renderer`.

## Đặt tên, hồ sơ & báo cáo
- Tiền tố: `SK_` (có xương), `SM_` (tĩnh), `T_` (`_D`, `_M`, `_E`), `M_`, `A_`, `P_`. Nhóm: `CH`, `FP`, `MO`, `BO`, `NPC`, `WP`, `PR`, `BL`.
- Nguồn ở `ArtSource/<tên>/{ref,tripo,vrm,blend}`, có `ASSET.md` và `LICENSE.md` (nguồn, `task ID`, gói Tripo lúc tạo, ngày, sửa tay).
- Model tạo bằng gói Tripo miễn phí chỉ để thử, không đưa vào bản phát hành. Không dùng gói Fab chỉ cho Unreal.
- **Báo cáo sau mỗi bước:** ảnh 4 góc + wireframe, số tris (Unity), vật liệu, xương, kết quả `model_check.py` (`0` LỖI), kết quả test EditMode Unity (phải xanh), lỗi còn biết, cổng duyệt hiện tại (`G0–G6`).
