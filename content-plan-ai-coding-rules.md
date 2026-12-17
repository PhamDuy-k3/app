# KẾ HOẠCH NỘI DUNG & QUY CHUẨN XÂY DỰNG VIDEO MÔ PHỎNG (AI RULES)

> **Hướng dẫn cho AI:** Khi tạo mới hoặc chỉnh sửa bất kỳ file HTML5 Canvas / Web Audio mô phỏng nào cho dự án này, hãy **tuân thủ nghiêm ngặt** toàn bộ quy chuẩn về thẩm mỹ, âm thanh, vật lý và cấu trúc 9:16 dưới đây.

---

## 1. Định vị Kênh & Quy chuẩn Thương hiệu (Bắt buộc)

* **Tỉ lệ khung hình:** Luôn thiết kế khung dọc **9:16** chuẩn Reels/TikTok (ví dụ `max-width: 390px; aspect-ratio: 9 / 16;`), căn giữa màn hình.
* **Thẩm mỹ (Dark Luxury Aesthetic):**
  * **Nền:** Đen sâu `#05070c` hoặc xanh đêm `#07090f`.
  * **Màu sắc:** Tối đa **2–3 màu/video** để giữ sự sang trọng, không rối mắt. Ưu tiên:
    * *Vàng đồng - Trắng ngà* (`#fbbf24`, `#fef3c7`)
    * *Xanh băng - Tím nhạt* (`#38bdf8`, `#c084fc`)
    * *Đỏ rượu - Xanh biển sâu* (`#f43f5e`, `#0ea5e9`)
  * **Hiệu ứng:** Vệt mờ chuyển động (motion trail) mảnh và dài, hào quang phát sáng nhẹ (`shadowBlur`). Tránh chớp giật (flash) quá gắt gây chói mắt.
* **Thiết kế Âm thanh (Web Audio API - Trầm lặng & Chuyên nghiệp):**
  * **Nhạc cụ:** Piano điện tử trầm, marimba/kalimba gỗ, chuông gió ngân dài hoặc ambient nhẹ. Dùng thang âm ngũ cung (Pentatonic) hoặc hợp âm thứ/trưởng du dương.
  * **Quy luật:** Chậm rãi ở đầu -> nhanh dần khi cao trào nhưng **luôn giới hạn âm lượng/rate-limit để êm dịu, không rè/chói** -> kết thúc bằng **1 hợp âm ngân dài (reverb/decay mượt)** khi hoàn thành.
* **Cấu trúc giữ chân (Tension Arc trong 20–30 giây):**
  * **0s – 3s (Hook):** Tối giản, tĩnh lặng (1 quả bóng, 1 hạt sáng, 1 đường kẻ).
  * **4s – 18s (Escalation):** Quy luật rõ ràng + **bộ đếm/thanh tiến trình** (`TOTAL: 20 / 200`, `12/50`, `45%`) để người xem chờ đợi kết quả.
  * **19s – 25s (Payoff):** Vỡ hoàn hảo, lấp đầy khít, tụ hình đối xứng hoặc thoát khỏi lồng.
* **Điều khiển (Controls):**
  * Các nút bấm (**Start/Restart, Sound ON/OFF, Speed 1x/1.5x/2x**) phải đặt **bên ngoài khung 9:16** để khi quay màn hình không bị dính UI thừa.

---

## 2. Cấu trúc 4 Master Templates

Mỗi khi được yêu cầu tạo video mới, hãy xác định nó thuộc template nào dưới đây:

1. `01_SwarmWar.html` — **Đối kháng / Nhân bản:** 2 hoặc nhiều phe chạm tường nhân bản, va chạm đổi màu/nuốt nhau, tích hợp **Balanced Comeback** & **Underdog Boost** để giằng co sát nút đến khi vỡ hộp.
2. `02_Destruction_Rings.html` — **Phá hủy / Leo thang:** 1 hoặc nhiều quả bóng tăng tốc phá dần từng lớp vòng tròn đồng tâm hoặc gạch pha lê.
3. `03_Music_Bounce.html` — **Âm nhạc / Đồng bộ:** Bóng nảy qua các thanh chắn hoặc quỹ đạo tính toán trước để phát đúng giai điệu bài hát.
4. `04_Particle_Morph.html` — **Magic / Tụ hình:** Hàng nghìn hạt ánh sáng bay hỗn loạn rồi tụ lại thành hình đối xứng, chữ hoặc biểu tượng.

---

## 3. Lịch đăng chi tiết 30 Ngày (2 Video/Ngày = 60 Video)

* **Ca Sáng (07:30 – 09:00 VN):** Nhóm Kịch tính có kiểm soát (*Destruction / Escaping / Balanced War*).
* **Ca Tối (20:00 – 22:00 VN):** Nhóm Thư giãn & Thôi miên (*Music / Particle Magic / Pendulum*).

### Tuần 1: Định hình Phong cách & Không khí Cuối năm

| Ngày | Ca Sáng (Chờ đợi kết quả) | Ca Tối (Trầm lặng & Thôi miên) |
| :--- | :--- | :--- |
| **Ngày 1** | Phá 50 vòng tròn đồng tâm (nhạc marimba gỗ tăng nhịp) | Con lắc sóng (Pendulum Wave) 16 quả cầu vàng đồng (piano trầm) |
| **Ngày 2** | Escaping the Circle: Bóng xanh băng to dần đến khi thoát ra | Bóng chơi nhạc "Jingle Bells" (phiên bản Lo-fi trầm ấm) |
| **Ngày 3** | Swarm War (Balanced): Đỏ rượu vs Xanh băng đến mốc 200 vỡ khung | 1.000 hạt ánh sáng tụ thành hình Bông tuyết đối xứng |
| **Ngày 4** | Lấp đầy khung vuông bằng bi nhiều kích thước không kẽ hở | Spirograph Toán học (chuỗi Fourier) kèm ambient không gian |
| **Ngày 5** | 1 Quả bóng vàng vs 30 Lớp gạch pha lê | Hộp nhạc 2 quả bóng đi 2 quỹ đạo tạo hòa âm |
| **Ngày 6** | Cầu trượt vô tận (Marble Sorting) phân loại cột màu | Bóng chơi nhạc "Silent Night" nhịp chậm, vệt sáng dài |
| **Ngày 7** | Nhân bản cấp số nhân (1 -> 2 -> 4 -> 8...) trong hộp kính | Khối lập phương 3D điểm sáng thở theo nhịp bass trầm |

### Tuần 2: Đẩy mạnh Cảm giác "Nín thở chờ đợi"

| Ngày | Ca Sáng (Chờ đợi kết quả) | Ca Tối (Trầm lặng & Thôi miên) |
| :--- | :--- | :--- |
| **Ngày 8** | Vượt qua 10 lớp mê cung xoay tròn | Bóng chơi nhạc "Interstellar" (Main Theme) |
| **Ngày 9** | Swarm War: Santa vs Grinch (Đỏ đậm vs Xanh lục bảo, mốc 150) | Hạt cát phát sáng chảy qua khe hẹp (đồng hồ cát) |
| **Ngày 10** | Trọng lực tăng dần 10% mỗi lần chạm viền | Vũ điệu quỹ đạo 5 hành tinh vẽ ngôi sao 5 cánh |
| **Ngày 11** | Phá vỡ khiên bảo vệ trước khi đồng hồ về 00:00 | Sóng âm thanh nước (Ripple Simulation) giao thoa |
| **Ngày 12** | Đua bi tối giản (Vàng, Bạc, Đồng, Bạch kim) | 1.000 hạt ánh sáng tụ hình Cây thông Noel vàng ấm |
| **Ngày 13** | Hệ sinh thái: 3 chấm Đỏ (săn mồi) vs 60 chấm Trắng (con mồi) | Bóng chơi nhạc "Last Christmas" (Music box, xanh đêm) |
| **Ngày 14** | Chiếc hộp thu nhỏ ép chặt 40 quả bóng đến khi nổ tung | Vòng tròn neon quay ngược chiều thôi miên (Perfect Loop) |

### Tuần 3: Đổi luật & Cú Twist Bất ngờ

| Ngày | Ca Sáng (Chờ đợi kết quả) | Ca Tối (Trầm lặng & Thôi miên) |
| :--- | :--- | :--- |
| **Ngày 15** | Swarm War 4 phe (Vàng, Tím, Xanh băng, Đỏ rượu) | Cơ chế Bánh răng đồng hồ phát sáng kèm tiếng tích tắc |
| **Ngày 16** | Cú Twist: Giây 12 đảo ngược trọng lực bay lên trần | Bóng chơi nhạc "River Flows in You" (Piano trầm) |
| **Ngày 17** | 1 Quả bóng trắng khổng lồ vs 100 chấm xanh phá giáp | Vẽ hình học bằng dây đàn xoay tạo hình trái tim |
| **Ngày 18** | Tốc độ giảm 5% mỗi giây đến khi đóng băng giữa không trung | Mưa ánh sáng (Neon Rain) phát âm thanh kalimba |
| **Ngày 19** | Chùm tia quét xóa gạch cùng màu | Quả cầu pha lê 3D kinh tuyến xoay chậm |
| **Ngày 20** | Thử thách mắt: 30 bóng trắng, 1 quả đổi vàng ở giây 3 | Bóng chơi nhạc "Canon in D" (Music Box, seamless loop) |
| **Ngày 21** | Cuộc đua 2 quy luật: Nhân bản đều vs Tăng kích thước | Hạt ánh sáng tụ hình Mặt trăng khuyết (ambient cực trầm) |

### Tuần 4: Cao trào Giao thừa & Tổng kết Thương hiệu

| Ngày | Ca Sáng (Chờ đợi kết quả) | Ca Tối (Trầm lặng & Thôi miên) |
| :--- | :--- | :--- |
| **Ngày 22** | Ronaldo vs Messi (Minimal Edition, số 7 và 10 sắc nét) | Pháo hoa Vật lý (Slow-mo) kèm tiếng chuông ngân |
| **Ngày 23** | Lỗ đen ở giữa hút 200 hạt sáng theo quỹ đạo xoắn ốc | Bóng chơi nhạc "Auld Lang Syne" (vàng đồng - đen) |
| **Ngày 24** | Vượt qua 10 cánh cửa vòng tròn quay ngược chiều | Con lắc kép (Double Pendulum) vẽ quỹ đạo hỗn loạn |
| **Ngày 25** | Kèo theo comment khán giả (Balanced War) | Hồ ánh sáng vô cực trôi mượt như dải ngân hà |
| **Ngày 26** | Phá hủy số 2026 để lộ ra số 2027 bên trong | Bóng chơi nhạc "Happy New Year" (Piano trầm) |
| **Ngày 27** | Bức tường Domino ánh sáng hình xoắn ốc | 1.500 hạt ánh sáng tụ thành chữ "2027" |
| **Ngày 28** | Swarm War chốt năm: Team 2026 vs Team 2027 | Đồng hồ cơ học phát sáng kèm tiếng tích tắc trầm |
| **Ngày 29** | Cân bằng hoàn hảo (Perfect Fit) các khối hình học 3D | Tuyển tập 3 vòng lặp đẹp nhất tháng (30s piano liền mạch) |
| **Ngày 30** | Stress Test: Thả liên tục 300 quả bóng vào 1 vòng tròn | Bình yên đầu năm: 1 quả cầu sáng nảy cực chậm, tiếng chuông |

---

## 4. Quy chuẩn Caption & Hashtag

* **Ca Sáng (Chờ kết quả):**
  * *"Wait for the final layer. ⏳"*
  * *"Will it break before the timer hits zero?"*
  * *"Balanced till the very last frame."*
* **Ca Tối (Thư giãn / Âm nhạc):**
  * *"Put your headphones on. Let the chaos settle. 🎧"*
  * *"Turn the sound on. 30 seconds of calm."*
  * *"Watch until everything aligns."*
* **Bộ Hashtag cố định:** `#oddlysatisfying #physics #simulation #ambient #darkaesthetic #visualasmr #satisfyingvideo`