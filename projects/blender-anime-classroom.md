# Blender Anime Classroom (cập nhật 2026-11-29)

Clip anime 15 s (360 frame, 1080p, 24 fps): lớp học Nhật lúc hoàng hôn, camera góc nhìn thứ nhất đi vào lớp, nữ sinh bên cửa sổ quay đầu nhìn camera.
Thư mục: `D:\học tập\blender_anime_classroom`. Script chính: `anime_classroom_scene.py`. Hướng dẫn: `HUONG_DAN.md`.

- Máy có Blender 4.5 LTS và 5.3. Add-on Blender Lab MCP (cổng 9876) và VRM format được cài trên 5.3. Mở 5.3 với `--online-mode` thì MCP tự khởi động.
- Nhân vật `D:\học tập\blender_anime_classroom\girl.vrm` đã được dựng tự động bằng script `C:\Users\TUF GAMING\.gemini\antigravity\scratch\anime_schoolgirl_model\build_schoolgirl_model.py` (tùy biến trên base `AvatarSample_A.vrm` + VRM Add-on 4.10.5): tóc ngang vai xanh đen vểnh đuôi (`soto-hane`, 24 xương `HairJoint`), mắt xanh ngọc, blazer xám than viền xanh dương + cúc vàng, gile xám viền trắng, cà vạt 3D sọc xanh gắn xương `UpperChest`, váy xếp ly caro xanh và đủ 57 blendshape chớp mắt/biểu cảm.
- Bài học:
  - Particle Newton có mass nhỏ (0.02) bị nổ tung thành NaN. Dùng mass 1.
  - Instance collection phải đặt ở gốc tọa độ, rồi exclude collection đó.
  - Mặt trời thấp 10° dễ bị nhà xa hoặc tán cây che. Phải chừa khoảng trống theo hướng nắng.
  - `bake_all` bake theo khoảng frame của scene, nên muốn có đoạn chạy trước thì đặt `frame_start` âm lúc bake.
  - Armature VRM dùng quaternion, nên đặt `rotation_mode='XYZ'` trước khi xoay.
  - Phụ kiện ngực (cà vạt 3D) trên VRM phải gán weight vào `J_Bip_C_UpperChest`/`Chest`, tránh `DataTransfer` dính `Neck` làm xoắn cà vạt khi quay đầu; xóa hẳn các mặt `alpha < 0.05` trên mesh áo VRoid để xuất `.glb` không lộ mũ/viền ẩn.
