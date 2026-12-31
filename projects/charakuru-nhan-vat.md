# Nhân vật Charakuru: từ ghép đầu tới nhảy không lỗi

Cập nhật: `2026-12-25`. Rút từ hai nhân vật: **phù thủy** (kit 1.1.0) và **gái gà** `c_i0xx0tef` (kit 2.0.0). Đọc kèm `model-3d-rules.md`.
Nhật ký gốc của phù thủy: `E:\charakuru\walk-review\KET-QUA*.md`, `E:\charakuru\phu-thuy-nhay\`.

## Quan trọng nhất
1. **Số đo đạt chưa phải là xong.** Mỗi phép đo chỉ thấy đúng một loại lỗi. Gái gà từng hết xuyên áo (cắt áo giảm 91%) nhưng tóc lại chĩa khỏi lưng 30°, người dùng nhìn một cái là thấy.
2. Thử bằng **điệu nhảy thật** của người dùng (`.vrma`), cộng bài tư thế: tay buông, quay đầu nhanh ±40°, ngửa, cúi đầu, cúi gập, tay đưa trước, đi bộ.
3. Xem **cả bài nhảy**, mỗi giây một khung, ít nhất hai góc (trước và hông), đặt cạnh bản trước. Nhìn từ hông mới thấy tóc hở lưng. Lỗi tóc vắt qua mặt cũng chỉ lộ ra khi xem kiểu này.
4. Phép đo phải cho số xấu trên bản lỗi trước đã.
5. Sửa gốc lỗi: lưới và vị trí trước, xương thứ hai, thông số lắc sau cùng. Thông số không cứu được lọn tóc nằm sẵn trong áo.

## Tóc dài
- **Lưới trước khi gắn xương:** lọn trước nằm hẳn *trước* áo khoác, phần còn lại *sau* vai. Dời nguyên cả lọn bằng một trường dịch chuyển mượt, không đẩy từng đỉnh (đẩy từng đỉnh làm lọn gãy khúc). Dời ra vừa đủ hở `6–12 mm`, dời quá là tóc phồng khỏi lưng.
- **Xóa lọn nằm hẳn trong thân.** Đứng yên không thấy, cử động là thò ra.
- **Lọn trước gắn vào `neck`, không gắn `head`.** Gắn vào đầu thì quay đầu là lọn văng ngang thành vòng hoặc quấn cổ như khăn.
- **Tóc sau, tóc bên gắn `head`, 6 đốt, đốt gần gáy ngắn (`7–8 cm`).** Đốt đầu dài 15 cm sẽ đẩy cả mảng tóc ra sau rồi mới rủ.
- **Cứng ở gốc, nặng ở ngọn.** Hướng tóc phụ thuộc tỉ lệ `stiffness : gravityPower`. Trọng lực gần 0 thì tóc dính cứng theo đầu, cúi là chĩa ngang như gậy. Bộ số đã chạy tốt (gốc → ngọn):

| Chuỗi | stiffness | gravityPower | drag | hitRadius |
|---|---|---|---|---|
| Tóc sau | 0.9 → 0.05 | 0.6 → 3.0 | 0.36 | 0.05 |
| Tóc bên | 2.9 → 0.05 | 0.02 → 3.0 | 0.47 | 0.05 |
| Lọn trước | 2.4 → 0.34 | 0.55 → 2.5 | 0.76 | 0.042 |

- `center` để trống. Đặt `center = head` là mất hết độ lắc.
- Weight mượt: tối đa 2 chuỗi gần nhau, không cạnh nào nhảy quá `0.5`.

## Ống va chạm (collider)
- Đo theo **mặt ngoài quần áo**, không theo da: mỗi tầng ngực, eo, hông một ống nằm ngang, bán kính bằng nửa bề dày trước–sau (gái gà: `0.11–0.135 m`, bản đầu chỉ `0.09` nên tóc lún vào áo).
- Thêm vai, cả bắp tay (`0.068`), cẳng tay (`0.056`), đùi. Tóc bên chỉ va tay cùng bên, tóc sau không va tay.
- **Lọn trước va với ống tay nhỏ riêng (`0.03`).** Dùng ống to thì giơ tay ngang là lọn tóc bị hất lên vắt qua mặt.
- Váy xòe thì **không** cho va với tay (tay nằm trong váy sẽ đẩy phồng váy).
- Va chạm chỉ xảy ra ở khớp, không ở giữa hai khớp. Chỗ hay lún thì thêm khớp.
- Gán `uuid` cho collider khi tạo bằng script, nếu không VRM xuất ra `colliderGroups = 0`.

## Da và quần áo
- **Xóa da bị áo che kín.** Xét bằng tia bắn quanh từng đỉnh, chừa `1–2 cm` ở mép hở. Riêng gấu váy chừa `5 cm`, và thu nhỏ đùi `1.3 cm` ngay trên gấu; xóa sát gấu là lộ khe trống.
- Hai lớp vải chồng nhau phải lấy weight từ cùng một trường mượt.
- Tay chữ T nằm ngang đúng `0°`; nâng tay thì dời nguyên khối bàn tay, không kéo dài đốt ngón.

## Tô màu từ ảnh
- Chỗ ảnh không chiếu tới (gầm tay áo, nách, sườn, mặt trong tay) bị lem hoặc in nhầm da lên áo. Đứng chữ T không thấy, giơ tay mới lộ. Vẽ thử với tay giơ và **ẩn tóc, ẩn áo khoác** để soi.
- Sửa: chép gương từ bên đúng sang, hoặc làm mềm từ vùng màu tốt gần đó.
- Mắt, miệng: tô riêng từng mảnh, không chiếu một ảnh lên cả đầu.

## Ghép đầu, biểu cảm
- Cổ hở khi nhìn từ dưới: kéo dài cổ vào trong đầu, không dời đầu.
- Sửa bản đã hoàn thiện mà giữ biểu cảm: `node scripts/rig.mjs edit <nhân vật>` → sửa → `rig.mjs finish`, phải thấy `expressionsKept: true`.
- Biểu cảm trong VRM phải trỏ đúng tên shape key có thật.

## Cách làm nhanh
- Chạy vật lý của app ngay trong Node: 32 giây nhảy chỉ tốn vài giây, không cần mở app. Công cụ: `tools/do_toc_khi_nhay.mjs` (đo tóc cắt áo và độ chĩa).
  `node tools/do_toc_khi_nhay.mjs E:/charakuru/charakuru-2.0.0 nhan_vat.vrm dieu_nhay.vrma`
  Gái gà: cắt áo `1286 → 382` cạnh (nhìn thấy được `442 → 151`), độ chĩa `27.7° → 10.6°`.
- Thử thông số bằng cách sửa JSON của VRM rồi chạy lại, chấm điểm tự động, để máy dò vài trăm bộ. Điểm phải gồm **cả** cắt áo, độ chĩa, khoảng hở lưng, tóc che mặt, độ giật.
- Script sinh ra bản cuối phải tự kiểm (`assert`). Bản cuối phải đo lại, không tin số của bản nháp.
- Đưa file vào app: đối chiếu hash `project.json` trước khi ghi, sao lưu, kiểm sha256 mọi file, giữ nguyên bước hiện tại của người dùng.

## Kinh nghiệm từ Sakura (2026-12-31, `D:\học tập\sakura_3d`)
- **Ảnh mẫu texture AI vẽ hay lệch khung lưới 5–15%** dù nhìn tưởng khớp. Đo IoU viền rồi co/dịch cho khớp trước khi gửi Tripo (áo `0.67 → 0.96`): `sakura_3d/align_ref.py`.
- Điểm đo thấp thì chồng viền lưới lên ảnh mà xem, đừng vội cho là phép đo sai.
- **Vá lưới sau khi tách mảnh, trước khi phân loại**: sửa FBX đã tách rồi nhận lại bằng `"file"` của `tripo-receive.mjs`. Tay áo furisode hở hai lớp thì khép mép bằng độ dời chỉ phụ thuộc (x, z) để giữ độ dày vải.
- Sửa ảnh trong FBX bằng Blender: phải nạp ảnh mới thay vào node, chỉ `pack()` lại thì ảnh cũ vẫn bị nhúng.
- Lệnh `place` không chỉnh trước–sau: nhìn từ hông rồi tự lùi đầu cho khớp cổ (Sakura lùi `3.4 cm`).
- Tripo không còn trả `model_url`; dùng `tripo_export_model` (fbx, blender, embedded).
- Credit thật tới hết texture: khoảng `580` (lưới, tách, UV `300`; ảnh mẫu `180`; texture khoảng `100`).
- **Bước `weights` nâng tay lên chữ T nhưng mảnh lắc (tay áo) bị bỏ lại**, cánh tay chọc khỏi ống. Tính phép xoay của cánh tay (so lưới trước/sau) rồi áp cho tay áo.
- Váy dài: `16` chuỗi × `6` khớp, collider chân `0.092–0.098`, hitRadius `0.04` thì chân không chọc khi nhảy (`12 × 4` thì chọc). Xóa chân phía trên gấu và cánh tay trong ống tay áo.
- Weight cho mảnh lắc nên là hàm mượt theo vị trí (2 chuỗi gần nhất × 2 khớp): các mảnh rời chạm nhau không bị xé.
- Dựng tự động và xem dáng ngoài app: `sakura_3d/build_springs.py`, `rig/dump.mjs` (vật lý thật của app) + `rig/shot_pose.py` (vẽ ảnh).
- Sau lần `finish` đầu, `import_models(..., {'hair'})` không nhập tóc nữa; nhập thẳng FBX tóc theo `placements`.
- **Miệng Tripo có thể bị dính môi:** đỉnh môi trên và môi dưới bị gộp dù đã có sẵn khoang miệng và lưỡi. Tách đỉnh theo phía mặt rồi mới làm khẩu hình; `transfer_mouth` có sẵn không dùng được, phải tự gán môi trên/dưới (`sakura_3d/expr/mouth.py`).
- Lòng miệng màu da: dời UV sang mảng đỏ sẫm có sẵn trong texture, không cần vẽ lại. Ép vách miệng nằm sau da ở từng khẩu hình để không chọc qua má.
- Mày: da dưới mày phải đi theo mày (nếu không lộ nét mày vẽ trên da) và bắn tia để mày luôn nổi trên da.
- Xem kỹ mọi biểu cảm **trước** khi `register`: đăng ký xong thì muốn sửa phải `complete` rồi mở yêu cầu `expressions-redo`.
- **Đưa VRM vào Unity:** đừng dùng thẳng prefab của file `.vrm` (texture 4096 không nén, 576 MB trong Editor; 14 mesh rời). Dựng prefab riêng bằng `Sakura_Thu/Assets/Sakura/Editor/SakuraBuild.cs`: gộp 1 mesh, vật liệu `PMC/ToonFlat`, texture BC1/BC7, giữ đủ biểu cảm và xương lắc.
- Project Unity mới mà vật liệu URP bị hồng khi build: kiểm tra `GraphicsSettings.currentRenderPipeline` trước, đừng nghi shader.
- **Chân chọc qua váy dài:** phóng to va chạm chân không đủ vì chân rẽ vải sang hai bên. Cách trị: (1) mỗi dải váy có bộ va chạm chân riêng, tâm lùi vào trong `0.2 m` để luôn đẩy vải ra ngoài; (2) gốc mỗi dải xoay theo đùi `80%` bằng `VRMC_node_constraint` (chạy được cả Charakuru lẫn UniVRM). Mẫu: `sakura_3d/rig/patch.py`, hàm `follow`.
- Đo chân lọt váy trên cả bài nhảy bằng `sakura_3d/rig/poke.py`, thử thêm chuyển động khác với bài dùng để chỉnh. Soi vài khung bằng mắt đã từng bỏ sót lỗi.

## Còn hạn chế
- Cúi gập sâu: vài lọn tóc bên vẫn lẹm vào hông áo.
- Tóc không va với đuôi.
