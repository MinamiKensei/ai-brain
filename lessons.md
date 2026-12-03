# Kinh nghiệm

Mỗi dòng: `YYYY-MM-DD - bài học`.
2026-11-30 - Blender 5.3 headless: tránh gọi `read_factory_settings()` vì làm tắt extension VRM; bật `render.compositor_device = 'GPU'`, `cycles.denoiser = 'OPTIX'` và tắt `visible_diffuse/glossy/transmission/shadow` trên hộp Volume để giảm hơn một nửa thời gian render Cycles; tham khảo bộ skill `EL4CTEO/blender-skills` cho API 5.3.
2026-12-03 - UE 5.8 editor MCP (VFXTrain): sau khi dựng vài hệ Niagara qua MCP, editor phình ~22 GB/32 GB và lần Simulate đầu treo 10-35 phút; khởi động lại editor sau khi dựng thì còn ~3 GB và chụp đúng mốc.
2026-12-03 - UE editor MCP: `AssetTools.delete` hay trả false vài phút sau khi mở editor/sau Simulate, force-delete Niagara từng treo editor; cách chắc là tắt editor, xoá file .uasset do mình tạo, mở lại rồi dựng mới. Không vá tại chỗ hệ đã Simulate (compile sạch nhưng không vẽ gì).
2026-12-03 - Niagara VFX: sprite additive dùng vật liệu glow có hệ số Glow riêng → vài trăm hạt cộng thành trắng kem; dùng vật liệu lửa Glow thấp (lõi vàng ít xanh dương → viền cam) + lớp thân alpha-blend unlit màu bão hoà phía sau. Sprite sát đất bị sàn cắt nửa → vật liệu tắt depth test hoặc mesh phẳng nằm trên đất.
2026-12-03 - Kiểm chứng VFX: mỗi CaptureViewport chặn ~0.3 s làm mô phỏng trễ dần → chụp 1 khung mỗi lần Simulate; CaptureViewport trong PIE chụp thế giới editor, muốn thấy góc người chơi thì chụp màn hình desktop (cua-driver get_desktop_state).
