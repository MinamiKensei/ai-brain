# PKBN — Công cụ mã nguồn mở để AI điều khiển Unity

Cập nhật: `2026-12-21` (rút gọn từ tài liệu 19 trang *"PKBN: công cụ mã nguồn mở để AI điều khiển Unity"*, ngày 19/12/2026).

## Kiến trúc 2 đường (cả hai gọi chung `com.pkbn.bridge`)
1. **Editor đang mở (live):** AI gọi `MCP for Unity` (CoplayDev, MIT) hoặc chế độ live của PKBN (`localhost`) để sửa scene/prefab/script và xem console trực tiếp.
2. **Editor đóng / chạy song song:** AI gọi `pkbn` (Python 3.10+ CLI & MCP server `pkbn mcp`). `pkbn` mở Unity batchmode trên **git worktree riêng** (nhánh `ai/...`), chạy `-executeMethod` vào `PKBN.Bridge`, trả về **1 khối JSON ngắn** (cắt tối đa 20 lỗi; full log nằm ở `Logs/ai/`).
- **Không dùng Unity MCP chính thức** (cần Unity Cloud + gói thuê bao Unity AI sau 14 ngày dùng thử).
- **Test dòng lệnh:** `-runTests -testPlatform EditMode|PlayMode -testFilter ... -testResults ...` (không thêm `-quit` khi chạy test).

## Ranh giới quyền ("phần của bạn" vs "AI được sửa")
- **Chỉ đọc / Cấm AI ghi (`paths.protected`):** `Assets/Game/Gameplay`, `Assets/Game/Monsters`, `Assets/Game/Characters`, `Assets/Game/Rules/SpellRules.asset`. Nếu AI cần đổi thì ghi đề xuất vào `Docs/AI_DeXuat.md`.
- **AI được ghi (`paths.writable`):** `Assets/_AI/Spells`, `Assets/_AI/Buildings`, `Assets/_AI/Props`, `Assets/_AI/Tests`, `Assets/_Greybox`, `Builds`.
- **An toàn git:** làm việc trên nhánh `ai/...`, chặn commit sửa `protected` bằng pre-commit hook; tạo mốc git trước khi sửa; asset bị thay dời vào `Assets/_AI/_Trash` (không xóa thật); **không tự gộp vào `main`**.

## Tích hợp công cụ phụ & lệnh chính
- **Bob (`kit bob`):** prop tĩnh cứng (tường, cầu vòm, bàn ghế, đạo cụ) xuất GLB + checks → nhập Unity bằng glTFast (đã qua `bob eval --json`). Nhân vật/quái/cây có xương vẫn làm bằng Blender.
- **TsubuNova (`kit vfx`):** VFX 3D xuất Unity 6 URP qua MCP; ưu tiên **Particle System** (không dùng VFX Graph cho máy yếu), kiểm tra bằng `pkbn perf`.
- **Lệnh lõi:** `pkbn spec`, `status`, `index`, `check`, `compile`, `test`, `validate`, `greybox apply`, `spell new`, `house new`, `model check|smooth`, `shot` (`512 px`), `import-glb`, `build --target win64`.
- **Cấu hình gốc:** `pkbn.toml` (`unity.version = "6000.7"`, `paths.writable/protected`, `kits.enabled`, `rules.SpellDefinition`, `[update] mode = "patch"`).
