# KẾ HOẠCH NỘI DUNG & QUY CHUẨN XÂY DỰNG VIDEO MÔ PHỎNG (AI RULES) — v4

> **Hướng dẫn cho AI:** Khi tạo mới hoặc chỉnh sửa bất kỳ file HTML5 Canvas / WebGL / Web Audio mô phỏng nào cho dự án này, hãy **tuân thủ nghiêm ngặt** toàn bộ quy chuẩn về thẩm mỹ, âm thanh, vật lý, **hiệu năng 60fps**, khung 9:16, **thời lượng 30–60 giây**, **Beat Grid** và **công thức tò mò – giữ chân** dưới đây.
>
> **Mục tiêu cuối cùng:** người xem tò mò về kết quả, **không muốn lướt qua**, xem đến cuối, xem lại và chia sẻ. Mọi video đều là **mô phỏng vật lý, oddly satisfying hoặc magic**.
>
> Không có công thức nào bảo đảm viral. Tài liệu này nhằm **tăng xác suất** xem hết, xem lại, bình luận, chia sẻ (các tín hiệu thuật toán ưu tiên). Mọi con số mục tiêu là **tham khảo**, hãy hiệu chỉnh bằng dữ liệu thật của kênh (mục 7).

---

## 0. Thay đổi v3 → v4 (tóm tắt)

| Hạng mục        | v3                 | v4                                                                                               |
| :-------------- | :----------------- | :----------------------------------------------------------------------------------------------- |
| Tiến trình      | Bộ đếm số          | **Độ đầy / mức tiến trình nhìn thấy được** là thanh tiến trình chính (bộ đếm số là phụ)          |
| Nhịp giữ chân   | 1 midpoint re-hook | **Beat Grid:** không đoạn "phẳng" quá 7 giây                                                     |
| Cuối video      | Near-miss → Payoff | **Warning → Near-miss → Payoff → Loop-back**                                                     |
| Hook            | Ở giây 0–3         | Chữ hiện **≤ 0.3s**, khung đầu **đã chuyển động**, hook phải **trung thực**                      |
| Hiệu năng       | Chỉ nói "mượt"     | **Ngân sách hiệu năng bắt buộc** (sprite, spatial hash, nội suy render, cấm shadowBlur từng hạt) |
| Chất lượng quay | Chỉ quay 1x        | 1x + **1080×1920, 60fps, bitrate cao**, Record Mode                                              |
| Template        | 6                  | **7** (thêm `07_Fill_And_Burst`)                                                                 |
| Thời lượng      | Nhiều video 60s    | Dồn về **38–55s**, đổi theo dữ liệu; mọi video **tổng ≤ 60s kể cả outro**                        |
| Đo lường        | Bảng chỉ số        | **Chẩn đoán đồ thị retention + vòng lặp thử nghiệm hằng tuần**                                   |
| Lịch 30 ngày    | Danh sách ý tưởng  | Thêm cột cơ chế giữ chân, hook rút gọn, mốc theo mùa                                             |

---

## 1. Sáu nguyên tắc giữ chân (khung chung cho MỌI thể loại)

> **Quan trọng:** đây là **bộ khung chung** cho mọi template và mọi ý tưởng mô phỏng, **không gắn với bi tròn hay "bình đầy rồi vỡ"**. Mỗi nguyên tắc nêu **mục đích**; cách thể hiện đổi theo thể loại (xem **bảng thích ứng 8.1**). Nếu một ý tưởng không khớp từng chữ (ví dụ video thư giãn không có "vỡ"), dùng **cơ chế tương đương** ở bảng 8.1 và ghi rõ ở Bước 1, **không ép** hiệu ứng không hợp.
>
> **Phần bắt buộc với mọi video:** khung 9:16, thời lượng 30–60s, fixed timestep + seed, hook trung thực, tiến trình nhìn thấy được, Beat Grid, payoff ở 10% cuối, âm thanh đúng luật, mượt 60fps. **Phần thích ứng theo thể loại:** hình dạng của tiến trình, cảnh báo, near-miss, payoff, loop-back.

1. **Tiến trình phải nhìn thấy được.** _Mục đích:_ người xem luôn biết "đang ở đâu, còn bao xa". _Thể hiện tùy thể loại:_ bể đầy dần, vòng vỡ dần, hình hiện dần, điểm 2 phe, số lần va chạm, vị trí trên chu kỳ, tiến độ bản nhạc, kim đồng hồ. Số đếm chỉ bổ trợ.
2. **Không có đoạn phẳng quá 7 giây (Beat Grid).** Cứ 5–7 giây phải có ít nhất 1 "beat": đổi màu, qua mốc 25/50/75%, đổi tốc độ, đổi hợp âm, xuất hiện vật mới.
3. **Hình trước, âm sau.** Phần lớn người xem lướt khi tắt tiếng. Video phải hiểu được và hấp dẫn chỉ bằng hình + 1 dòng chữ luật. Âm thanh là phần thưởng cho người bật tiếng.
4. **Tích tụ rồi mới giải tỏa.** _Mục đích:_ tạo căng trước payoff. _Thể loại hành động_ (đối kháng, phá hủy, vật lý): Warning → Near-miss → Payoff. _Thể loại thư giãn/loop/nhạc/tụ hình_: dùng "sắp khớp, sắp đồng pha, sắp ra hình" (chuyển động chậm lại, nhạc lắng, các phần tử tiến sát vị trí) rồi mới khớp. Căng không nhất thiết là "nguy hiểm".
5. **Mượt là điều kiện cần.** Giật lag làm người xem rời đi nhanh hơn kịch bản dở. Chưa đạt 60fps ổn định thì **chưa được đăng** (mục 3).
6. **Cuối nối về đầu (Loop).** Khung cuối nối liền mạch (hoặc gần giống) khung đầu để video tự lặp, tăng rewatch. Bắt buộc với Ca Tối, khuyến khích với Ca Sáng (có thể thay bằng 1 dòng chữ kết quả).

---

## 2. Định vị Kênh & Quy chuẩn Thương hiệu (Bắt buộc)

### 2.1. Khung hình & vùng an toàn

- **Tỉ lệ:** luôn **9:16**. Chế độ thường: `max-width: 390px; aspect-ratio: 9 / 16;` căn giữa.
- **Record Mode (khi quay):** khung được phóng to tối đa theo màn hình `width: min(100vw, calc(100vh * 9 / 16))`, **ẩn** toàn bộ nút điều khiển và bảng debug để quay sạch. Vẫn giữ đúng 9:16.
- **Vùng an toàn cho chữ/bộ đếm (tham khảo giao diện TikTok/Reels):** chừa **~12% phía trên**, **~22% phía dưới**, **~14% bên phải**. Chữ hook đặt ở khoảng 18–30% chiều cao khung. Chủ thể chính (vòng tròn, hình ẩn) nằm giữa khung.
- **Chủ thể phải to:** thường chiếm **≥ 70% chiều ngang** khung. Bố cục đặc thù (đồng hồ, chữ, đường đua dọc, domino dài) được phép khác, nhưng phải lấp đầy khung theo chiều còn lại và nêu lý do ở Bước 1. Tránh chủ thể nhỏ lọt giữa khung trống.

### 2.2. Thẩm mỹ (Dark Luxury Aesthetic)

- **Nền:** đen sâu `#05070c` hoặc xanh đêm `#07090f`.
- **Màu sắc:** tại mọi thời điểm chỉ có **tối đa 2–3 màu chủ đạo**. Chọn 1 bảng màu gốc:
  - _Vàng đồng - Trắng ngà_ (`#fbbf24`, `#fef3c7`)
  - _Xanh băng - Tím nhạt_ (`#38bdf8`, `#c084fc`)
  - _Đỏ rượu - Xanh biển sâu_ (`#f43f5e`, `#0ea5e9`)
  - Màu cảnh báo dùng chung: đỏ `#f43f5e` cho viền/rim ở giai đoạn Warning.
- **Palette Shift (mới):** cho phép **đổi tông chủ đạo theo từng giai đoạn** để mỗi đoạn có cảm giác mới (như video mẫu: cam → xanh → xanh ngọc → tím → kem). Điều kiện: chuyển bằng **gradient mượt 1–1.5s** (không đổi đột ngột), tối đa 4–5 tông trong cả video, và tại mỗi thời điểm vẫn ≤ 3 màu chủ đạo.
- **Hiệu ứng:** vệt mờ (motion trail) mảnh và dài, hào quang nhẹ. **Không chớp giật gắt**, không flash trắng toàn màn hình.
- **Chữ:** 1 font đậm sans-serif, màu trắng ngà, tối đa **2 loại chữ/khung** (hook + nhãn nhỏ). Chữ hiện bằng fade 0.2–0.3s.

### 2.3. Thiết kế Âm thanh (Web Audio API: trầm, êm, chuyên nghiệp)

- **Nhạc cụ:** piano điện tử trầm, marimba/kalimba gỗ, chuông gió ngân dài, ambient pad nhẹ. Thang âm ngũ cung (Pentatonic) hoặc hợp âm thứ/trưởng du dương.
- **Nốt đầu tiên ≤ 0.5s** sau khi video bắt đầu (một nốt/pad rõ), để giây đầu không câm.
- **Âm thanh phản ứng theo vật lý:** mỗi va chạm/sự kiện = 1 nốt pentatonic (cao độ theo kích thước/vị trí/độ cao).
- **Âm thanh theo tiến trình (mới):**
  - Lớp nền (pad/drone) **tăng dần độ sáng** theo `p` (mở low-pass filter, thêm bè).
  - **Beat âm thanh** trùng với beat hình (đổi hợp âm, thêm lớp nốt).
  - Giai đoạn Warning: nhạc **mỏng lại** (cắt bass, thêm tremolo nhẹ).
  - Trước payoff: **khoảng lặng/hít vào 0.4–0.8s**, rồi payoff.
  - Kết thúc: **1 hợp âm ngân dài** (reverb/decay mượt).
- **Giới hạn:** master gain + compressor/limiter, **rate-limit số nốt/giây** (giảm dần khi dày), không clip, không rè, không chói.
- **Bản quyền:** chỉ dùng giai điệu **public domain** hoặc **tự sáng tác**, và **tự tổng hợp bằng Web Audio** (không sample từ bản thu âm có bản quyền). Không dùng Interstellar, Last Christmas, River Flows in You, Happy New Year...
- **Chỉ phát âm sau khi bấm Start** (chính sách autoplay).

### 2.4. Điều khiển (Controls)

- Nút (**Start/Restart, Sound ON/OFF, Speed 1x/1.5x/2x, Record Mode**) và **bảng debug** đặt **bên ngoài khung 9:16**.
- Bảng debug hiển thị: `Elapsed / Target`, `p`, **FPS trung bình/thấp nhất**, **frame time p95**, số hạt, thời gian mỗi step (ms), seed, danh sách beat đã bắn. Chuyển đỏ nếu ngoài 30–60s **hoặc** FPS < 55.
- **Chỉ quay ở tốc độ 1x.**

---

## 3. Vật lý "Thật" & Hiệu năng (Bắt buộc)

### 3.1. Vật lý thật (Physics Authenticity)

Người xem tinh ý sẽ rời đi nếu thấy chuyển động bị "dàn dựng".

1. **Fixed timestep (1/60s) + accumulator**, tích phân ổn định (Verlet / semi-implicit Euler / position-based dynamics). Sub-step cho vật chạy nhanh. **Giới hạn vận tốc** sao cho không vật nào đi quá 1 bán kính mỗi sub-step (chống xuyên thủng).
2. Va chạm bảo toàn động lượng, hệ số đàn hồi hợp lý. Với mô phỏng dày hạt (chất lỏng/hạt), dùng **position-based dynamics** (2–4 vòng nới lỏng ràng buộc) để hạt xếp gọn, ổn định, thay vì lò xo cứng gây rung và nổ.
3. **Không ép quỹ đạo.** Pacing Controller chỉ chỉnh **thông số nền** (tốc độ sinh, độ cứng, lực hút, sát thương, tốc độ cánh gạt), không dịch chuyển trực tiếp vật thể.
4. Chỗ cố ý "phá luật" (đảo trọng lực, slow-mo) phải có **thông báo trên màn hình** (`GRAVITY FLIPPED`) để thành twist chứ không giống lỗi.
5. **Seed chọn lọc:** chạy thử nhiều seed rồi chọn seed kịch tính nhất (mục 4.4). Khi đó vật lý và thời lượng vẫn "thật".

### 3.2. Ngân sách hiệu năng (bắt buộc, đây là chỗ nhiều bản làm chưa mượt)

> **Phạm vi:** áp dụng cho **mọi thể loại**. Các dòng về hạt, sprite, spatial hash dùng khi có **nhiều vật thể (≳ 300)**. Với ít vật thể (con lắc, bánh răng, Fourier, bóng nhảy nhạc) vẫn **bắt buộc**: fixed timestep, nội suy `alpha`, layer cache, không cấp phát object trong vòng lặp, không tạo gradient mỗi frame. Với ≤ ~50 vật thể có thể dùng `shadowBlur`, nhưng phải đo FPS (mục 9) và chuyển sang sprite/layer cache nếu p95 > 20ms.

| Hạng mục               | Quy chuẩn                                                                                                                                                                       |
| :--------------------- | :------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| **Mục tiêu**           | 60fps ổn định trên điện thoại tầm trung; **frame time p95 ≤ 20ms**; không rớt quá 3 frame liên tiếp                                                                             |
| **Vẽ hạt**             | Dựng **sprite sẵn** trên offscreen canvas rồi `drawImage`. **Cấm** `shadowBlur`, tạo gradient, `ctx.save/restore` trên từng hạt trong vòng lặp                                  |
| **Glow**               | Vẽ glow của vật cố định (vòng, cánh gạt) **một lần** vào layer cache. Glow hạt bằng sprite có sẵn quầng sáng, hoặc `globalCompositeOperation='lighter'` chỉ cho một tập hạt nhỏ |
| **Gom draw call**      | Quy màu hạt về ≤ 16 bucket màu, vẽ theo nhóm để đổi `fillStyle`/sprite ít nhất                                                                                                  |
| **Trail**              | Dùng `fillRect(0,0,w,h)` với `rgba(5,7,12,0.12–0.25)` mỗi frame, **không** lưu lịch sử vị trí để vẽ đuôi                                                                        |
| **Va chạm**            | **Spatial hash grid** (ô ≈ 2× bán kính lớn nhất), độ phức tạp ~O(n). **Cấm** va chạm O(n²)                                                                                      |
| **Bộ nhớ**             | Dùng `Float32Array` cho x, y, vx, vy; **không cấp phát object trong vòng lặp**                                                                                                  |
| **Số hạt (Canvas 2D)** | Tham khảo: ≤ ~3.000 hạt va chạm đầy đủ. Cần 5.000+ thì dùng **WebGL (instanced/point sprites)** hoặc tách hạt trang trí không va chạm                                           |
| **Render nội suy**     | `render(alpha)` với `alpha = accumulator / DT` để chuyển động mượt dù tần số quét màn hình lệch 60Hz                                                                            |
| **Chống tụt**          | Kẹp `frameDt ≤ 0.1s`; tối đa 4–5 step mỗi frame (tránh "xoắn ốc chết")                                                                                                          |
| **DPR**                | Canvas = kích thước CSS × `min(devicePixelRatio, 2)` khi xem thường; Record Mode: độ phân giải ngang **1080px**                                                                 |
| **Quality tier**       | Tier thấp/cao **chỉ đổi phần render** (độ dày trail, glow, số lớp hậu kỳ), **không** đổi số hạt/vật lý (để giữ nguyên kết quả theo seed)                                        |
| **Layer cache**        | Nền, vòng tường, vạch chia, chữ tĩnh vẽ một lần vào canvas phụ rồi `drawImage` mỗi frame                                                                                        |

### 3.3. Quay & xuất video

- Độ phân giải **1080×1920**, **60fps**, bitrate quay **≥ 15–20 Mbps** (nền tảng sẽ nén lại, nguồn tốt giúp hình nét). Video tham khảo chỉ 576×1024, 30fps, ~2.9 Mbps; bản của kênh phải hơn hẳn.
- Đóng các tab/ứng dụng khác, cắm điện, tắt chế độ tiết kiệm pin. Quay bằng Record Mode ở **1x**. Nếu bị rớt frame khi quay, **giảm số hạt/glow rồi quay lại**, không tăng tốc độ.
- Xuất H.264, giữ 60fps (hoặc 30fps nếu hậu kỳ buộc phải); âm thanh AAC 192kbps, **không clip** (đỉnh ≤ −1 dBFS).

---

## 4. QUY TẮC THỜI LƯỢNG 30–60 GIÂY & PACING (Bắt buộc)

### 4.1. Khung thời lượng

| Hạng           | Thời lượng | Dùng cho                                   |
| :------------- | :--------- | :----------------------------------------- |
| **A – Nhẹ**    | 30–38s     | Loop thôi miên ngắn, hình ẩn đơn giản      |
| **B – Chuẩn**  | 38–48s     | **Mặc định cho đa số video**               |
| **C – Sử thi** | 48–58s     | Video "hero" hoặc Ca Sáng cần hóng kết quả |

- **Cứng:** tổng thời lượng ở 1x **không bao giờ < 30s và không bao giờ > 60s**, **tính cả outro 2–3s**. Vì vậy `DURATION.target ≤ 56`.
- **Nguyên tắc chọn:** nội dung đủ ý ở 40s thì **không kéo lên 60s**. Mỗi giây thừa là cơ hội rớt người xem. Hạng C chỉ khi có thật sự ≥ 5 beat khác biệt.
- Mỗi file HTML khai báo ở đầu code:

```js
const DURATION = { min: 30, target: 45, max: 60 }; // giây, ở tốc độ 1x
```

### 4.2. Pacing Controller

1. **Thời gian mô phỏng, không dùng số frame.** Fixed timestep; kết quả giống nhau ở 60Hz và 120Hz.
2. **Tiến trình điều khiển bởi đường cong:** `p = easeCurve(simTime / DURATION.target)`. Các thông số nền là hàm của `p`; vật lý vẫn chạy thật.
3. **Giây đầu không được "chết":** ngay `simTime = 0` phải có chuyển động nhìn thấy được (hạt đầu tiên, cánh gạt quay, bóng thả). Không để khung trống tĩnh quá 1 giây.
4. **Anti-early-finish:** nếu sắp hoàn thành trước `DURATION.min`, giữ lại "1 viên/1 hạt/1 máu cuối" bằng một cú near-miss.
5. **Anti-overtime:** tại `simTime >= max - 8s` mà chưa vào payoff, bật **Finale Mode** (tăng sát thương, tốc độ sinh, lực hút...).
6. **Seeded RNG:** PRNG có seed cố định (ví dụ `mulberry32`), có biến `SEED` dễ đổi và đọc được từ URL `?seed=`.
7. **Bảng debug ngoài khung** (mục 2.4); ghi console `[DURATION] finished at XX.Xs (OK)`.

### 4.3. Beat Grid (mới, quan trọng nhất)

**Quy tắc:** trên trục thời gian, **khoảng cách giữa 2 beat liên tiếp ≤ 7s**, và **càng về sau beat càng dày** (đầu video 6–7s/beat, cuối video 2–3s/beat).

| Loại beat     | Ví dụ                                                                                      |
| :------------ | :----------------------------------------------------------------------------------------- |
| **Hình**      | Palette Shift, hạt đặc biệt xuất hiện, hình dạng đổi, camera zoom nhẹ                      |
| **Mốc đếm**   | 25% / 50% / 75% (`25%`, `HALFWAY`, `ALMOST`)                                               |
| **Luật chơi** | Cánh gạt đổi hướng, tốc độ tăng, thêm 1 vật cản, trọng lực đổi                             |
| **Âm**        | Đổi hợp âm, thêm lớp nốt, riser nhẹ, khoảng lặng trước payoff                              |
| **Chữ nhỏ**   | `FASTER`, `HALFWAY`, `DON'T BLINK` (tối đa 1 popup / 8s, không phải beat nào cũng cần chữ) |

**Mỗi kịch bản phải liệt kê Beat Grid theo giây** (ví dụ: `6s palette→xanh`, `12s mốc 25%`, `19s cánh đổi hướng`, ...) và AI phải tự kiểm tra không có khoảng trống > 7s.

### 4.4. Cấu trúc giữ chân theo phần trăm

| Giai đoạn                    | % thời lượng | Ví dụ 40s | Ví dụ 55s | Nhiệm vụ                                                                                                          |
| :--------------------------- | :----------- | :-------- | :-------- | :---------------------------------------------------------------------------------------------------------------- |
| **Hook**                     | 0–6%         | 0–2.5s    | 0–3.3s    | Khung đã chuyển động + **chữ hook** (≤ 0.3s xuất hiện)                                                            |
| **Setup**                    | 6–18%        | 2.5–7s    | 3.3–10s   | Lộ luật bằng hình + 1 dòng chữ, hiện tiến trình                                                                   |
| **Escalation 1**             | 18–48%       | 7–19s     | 10–26s    | Tiến trình đều, beat mỗi 6–7s, nhạc tăng nhịp                                                                     |
| **Midpoint re-hook**         | 48–52%       | ~19–21s   | ~26–29s   | Sự kiện đổi nhịp lớn (`HALFWAY`, đổi luật, đổi hợp âm)                                                            |
| **Escalation 2**             | 52–72%       | 21–29s    | 29–40s    | Nhanh hơn, dày beat hơn (3–4s/beat)                                                                               |
| **Warning**                  | 72–82%       | 29–33s    | 40–45s    | Báo hiệu _sắp có chuyện_ (hành động: viền đỏ, rung, nhạc mỏng lại; thư giãn/tụ hình: chậm lại, sắp khớp; xem 8.1) |
| **Near-miss / False ending** | 82–92%       | 33–37s    | 45–50s    | Tưởng sắp xong nhưng chưa; slow-mo (0.4–0.6x), nhạc lắng                                                          |
| **Payoff**                   | 92–100%      | 37–40s    | 50–55s    | Kết quả lộ ra, hiệu ứng đẹp. **Kết quả chỉ lộ ở 10% cuối**                                                        |
| **Outro / Loop-back**        | +2–3s        | 40–42s    | 55–58s    | Giữ khung đẹp + hợp âm ngân dài, rồi **chuyển mượt (≈0.6s) về trạng thái khung đầu**                              |

**Seed chọn lọc (cách làm):** chạy mô phỏng không render với 20–50 seed, chấm điểm theo: (a) thời lượng hoàn thành trong 92–100% target, (b) số lần đảo chiều/near-miss đạt yêu cầu template, (c) không xuyên thủng/NaN, (d) kết quả sát nút. Chọn seed điểm cao nhất, rồi **chạy lại 3 seed tốt nhất** để chắc chắn thời lượng hợp lệ.

---

## 5. CÔNG THỨC TÒ MÒ – GIỮ CHÂN – VIRAL (Bắt buộc)

### 5.1. Chín kiểu "khoảng trống tò mò" (Curiosity Gap)

Mỗi video chọn **1 kiểu chính** (có thể kèm 1 kiểu phụ):

| #   | Kiểu                           | Cách hoạt động                                              | Hook ví dụ                   |
| :-- | :----------------------------- | :---------------------------------------------------------- | :--------------------------- |
| 1   | **Kết quả chưa biết**          | Người xem không đoán được điểm kết                          | `WHICH SLOT WINS?`           |
| 2   | **Trông có vẻ bất khả thi**    | Cảnh đầu cho thấy việc rất khó/vô lý                        | `TINY DOMINO. HUGE TOWER.`   |
| 3   | **Sắp xong nhưng chưa**        | Số đếm tiến sát đích rồi chậm lại                           | `99.2% FILLED`               |
| 4   | **Cược / dự đoán**             | Người xem chọn bên và chờ xem mình đúng không               | `PICK YOUR MARBLE`           |
| 5   | **Đồng hồ thật**               | Đếm ngược thật; kịp hay không là bí ẩn                      | `00:12 LEFT`                 |
| 6   | **Hình dạng ẩn**               | Hạt hỗn loạn tụ dần, "nó đang thành gì?"                    | `WHAT IS IT FORMING?`        |
| 7   | **Hiện tượng lạ của tự nhiên** | Quy luật hiện ra từ ngẫu nhiên                              | `WATCH THE PATTERN APPEAR`   |
| 8   | **Sắp tràn / sắp vỡ (mới)**    | Thứ gì đó đầy dần, người xem chờ khoảnh khắc vỡ             | `WHEN DOES THE GLASS BREAK?` |
| 9   | **Cảm xúc / buông bỏ (mới)**   | Mệnh lệnh nhẹ, hợp video thư giãn, người xem tự gán ý nghĩa | `LET IT ALL GO`              |

### 5.2. Quy tắc chữ hook (giây 0–3)

1. **≤ 5 từ**, mỗi dòng ≤ ~28 ký tự, tiếng Anh, đọc xong trong **≤ 1.5s**.
2. Xuất hiện **trong ≤ 0.3s**, biến mất (fade) ở khoảng 2.5–3s.
3. **Trung thực:** con số/lời hứa trong hook phải đúng với video (hook `45 SECONDS OF CALM` thì video phải ~45s; `500 BOMBS` thì thật sự ~500).
4. **Không spoil** kết quả. Ảnh bìa/khung đầu không lộ kết quả.
5. Chọn 1 trong 6 công thức:

| Công thức            | Mẫu                         | Ví dụ                     |
| :------------------- | :-------------------------- | :------------------------ |
| Số + vật             | `<N> <VẬT>. <1 RÀNG BUỘC>.` | `50 RINGS. ONE BALL.`     |
| Câu hỏi có/không     | `CAN IT …?` / `WILL IT …?`  | `WILL IT JAM?`            |
| Mệnh lệnh cảm xúc    | Động từ + đại từ            | `BREATHE WITH IT`         |
| Đối đầu              | `A vs B`                    | `2026 vs 2027`            |
| Thử thách            | Mệnh lệnh ngắn              | `DON'T BLINK`             |
| Tiết lộ có điều kiện | `WAIT FOR …`                | `WAIT FOR THE LAST GRAIN` |

6. **A/B hằng tuần:** cùng 1 mô phỏng, 2 hook ở 2 ngày khác nhau, giữ bản thắng (mục 7).

### 5.3. Tám đòn bẩy giữ chân

1. **Tiến trình nhìn thấy được:** tùy thể loại (bể đầy, vòng vỡ, hình hiện dần, điểm 2 phe, vị trí trên chu kỳ...); số đếm (`RINGS 12/50`, `FILLED 87%`) là phụ.
2. **Beat Grid:** không đoạn phẳng > 7s (mục 4.3).
3. **Midpoint re-hook:** sự kiện bất ngờ ở ~50%.
4. **Tích tụ → Near-miss:** hành động dùng Warning (viền đỏ, rung, nhạc mỏng lại); thư giãn/loop/tụ hình dùng "sắp khớp" (chậm lại, nhạc lắng). Sau đó mới "gần xong nhưng chưa" (xem 8.1).
5. **Payoff có nghi thức:** slow-mo, zoom nhẹ, nhạc lắng 0.4–0.8s rồi hợp âm ngân.
6. **Một khoảnh khắc "gửi bạn bè":** cú vừa khít, cú vỡ, cú tụ hình (mục 6.3).
7. **Xem lại (rewatch):** khung cuối nối về khung đầu (loop-back ≈ 0.6s); giấu **1 chi tiết nhỏ** (một hạt đổi màu, một nốt lạ) để người xem xem lại tìm thử.
8. **Hiểu được khi tắt tiếng:** có 1 dòng chữ luật ở Setup, tiến trình nhìn thấy được, không phụ thuộc âm thanh để hiểu.

### 5.4. Khung đầu & ảnh bìa

- **Khung đầu (frame 0):** đẹp và đã chuyển động (hoặc sắp chuyển động trong < 0.3s). Không trống đen hoàn toàn.
- **Ảnh bìa:** chọn khung ~65–80% (căng, đẹp, dày hạt, viền đỏ báo hiệu) nhưng **không lộ kết quả**. Có thể thêm 1 dòng chữ hook lên bìa.

---

## 6. Bình luận, chia sẻ & Series

### 6.1. Kích hoạt bình luận

- **Pinned comment** ngay khi đăng, đặt câu hỏi dự đoán có thể trả lời **bằng 1 từ/1 số** (ví dụ: `Which color wins? Comment before the last 10 seconds 👇`, `What % do you think it fills? Closest guess gets pinned.`).
- Một vài video mỗi tuần dùng **kèo do khán giả chọn** (chọn ô Plinko, chọn phe...). Video sau công bố "kèo từ comment của bạn" và ghim tên người thắng.
- Trả lời comment trong 1 giờ đầu bằng cách đặt câu hỏi tiếp theo (không chỉ cảm ơn).

### 6.2. Series & thói quen xem

- Đặt tên series có số tập: `PLINKO #3`, `WILL IT FIT? #5`, `CHAOS LAB #2`, `FILL & BURST #1`.
- Ca Sáng = **câu hỏi**; Ca Tối = **bình yên / magic**. Nhắc chéo ("Tonight: something calm.") để kéo người xem quay lại buổi tối.
- Mỗi tuần có **1 chủ đề** nhất quán và **1 video "hero"** (đầu tư nhất, đăng Ngày 7/14/21/28).

### 6.3. Khoảnh khắc đáng chia sẻ

Mỗi video có **một khoảnh khắc "nhìn cái này đi"** (cú vừa khít, cú vỡ, cú tụ hình, cú đồng pha). Ghi rõ khoảnh khắc đó ở Bước 1 của kịch bản và đặt nó ở **Payoff hoặc Near-miss**.

---

## 7. Đo lường & Vòng lặp cải tiến

### 7.1. Chỉ số theo dõi (mục tiêu tham khảo, không phải cam kết)

| Chỉ số                     | Mục tiêu tham khảo | Cách cải thiện nếu thấp                      |
| :------------------------- | :----------------- | :------------------------------------------- |
| Giữ chân 3 giây đầu        | ≥ 70%              | Đổi hook, thêm chuyển động giây 0, rút Setup |
| Thời gian xem trung bình   | ≥ 80% độ dài       | Thêm beat, rút đoạn lặp                      |
| Tỉ lệ xem hết              | ≥ 45–50%           | Rút độ dài, tăng Warning/Near-miss           |
| Xem lại (rewatch)          | Càng cao càng tốt  | Loop-back liền mạch, giấu chi tiết           |
| Bình luận / 1.000 lượt xem | Theo dõi xu hướng  | Pinned comment dạng dự đoán                  |
| Chia sẻ / 1.000 lượt xem   | Theo dõi xu hướng  | Tăng khoảnh khắc "gửi bạn bè"                |

### 7.2. Chẩn đoán từ đồ thị retention

| Điểm rơi trên đồ thị           | Nguyên nhân thường gặp                               | Cách sửa                                                |
| :----------------------------- | :--------------------------------------------------- | :------------------------------------------------------ |
| Rơi mạnh 0–1.5s                | Khung đầu trống/tĩnh; hook mờ hoặc chậm; chủ thể nhỏ | Chuyển động từ giây 0, hook ≤ 0.3s, phóng to chủ thể    |
| Rơi 2–6s                       | Setup dài, không hiểu luật                           | Rút Setup, thêm 1 dòng chữ luật, đưa tiến trình lên sớm |
| Rơi đều ở 30–60%               | Escalation phẳng                                     | Thêm beat, rút khoảng cách beat còn 4–5s                |
| Rơi mạnh ở 70–90%              | Near-miss quá dài/giả, người xem đoán được kết       | Cảnh báo thật hơn, near-miss ≤ 5s, đổi seed             |
| Xem hết cao nhưng rewatch thấp | Không loop                                           | Loop-back + chi tiết giấu                               |
| Nhiều bình luận "lag/giật"     | Hiệu năng                                            | Rà lại mục 3.2, giảm hạt/glow, quay lại                 |
| Chia sẻ thấp                   | Thiếu khoảnh khắc gửi bạn                            | Thiết kế lại Payoff, thêm cú vỡ/vừa khít                |

### 7.3. Vòng lặp thử nghiệm hằng tuần

1. Ghi log mỗi video: `ID, template, hook, DURATION.target, seed, giữ chân 3s, avg watch %, xem hết %, rewatch, bình luận/1k, chia sẻ/1k`.
2. Mỗi tuần **A/B 2 hook** cho cùng một mô phỏng.
3. Sau 7 ngày: **nhân bản** (làm tập tiếp theo) cho template/cơ chế nằm trong top 20%; **đổi hoặc dừng** template dưới ngưỡng sau 3 lần thử.
4. Cập nhật tài liệu này (v4.x) khi có phát hiện chắc chắn.

---

## 8. Cấu trúc 7 Master Templates

Mỗi khi được yêu cầu tạo video mới, xác định nó thuộc template nào (tất cả phải tích hợp Pacing Controller + Beat Grid + ngân sách hiệu năng):

1. `01_SwarmWar.html` — **Đối kháng / Nhân bản:** 2+ phe chạm tường nhân bản, va chạm đổi màu, **Balanced Comeback** & **Underdog Boost**. Bắt buộc **đảo chiều dẫn đầu ≥ 3 lần**, kết quả sát nút. _Tối đa 4 video/tháng để tránh lặp._
2. `02_Destruction_Rings.html` — **Phá hủy / Leo thang:** bóng tăng tốc phá vòng đồng tâm, gạch pha lê, giáp, khiên, mê cung, cửa xoay.
3. `03_Music_Bounce.html` — **Âm nhạc / Đồng bộ:** bóng nảy tới thanh chắn/quỹ đạo tính trước để phát đúng giai điệu (public domain/tự sáng tác, tự tổng hợp). Độ dài = độ dài đoạn nhạc, trong 30–60s.
4. `04_Particle_Morph.html` — **Magic / Tụ hình:** hàng nghìn hạt bay hỗn loạn rồi tụ thành hình, **tụ từng phần** để kéo dài chờ đợi; ưu tiên "hình dạng ẩn".
5. `05_Physics_Lab.html` — **Phòng thí nghiệm vật lý thật:** Plinko/Galton, va chạm đếm π, 3 vật thể, phản ứng dây chuyền, núi cát, phễu tắc, domino khuếch đại, trọng lực biến thiên. Tập trung _quy luật nổi lên từ ngẫu nhiên_.
6. `06_Hypnotic_Loops.html` — **Thôi miên / Chu kỳ:** con lắc, sóng nước, spirograph, bánh răng, quỹ đạo, Fourier, loop neon. Nhịp đều, đẹp, hợp để xem lại.
7. `07_Fill_And_Burst.html` — **Đầy dần rồi vỡ (mới):** một "bình chứa" (vòng tròn, hộp, đồng hồ cát) được lấp đầy bằng **hàng nghìn hạt đồng nhất** do 1–2 cánh gạt/cánh quạt xoay đẩy như chất lỏng. Bắt buộc có:
   - **Độ đầy** = thanh tiến trình chính (tùy chọn thêm `FILLED %`).
   - **Palette Shift** theo mức đầy (mỗi ~20–25% một tông mới).
   - **Hạt đồng nhất, xếp gọn** (position-based dynamics + spatial hash), cùng một sprite.
   - **Warning** (từ ~72%): viền chuyển đỏ, vòng méo/rung nhẹ theo áp suất hạt.
   - **Near-miss:** vòng tưởng sắp vỡ nhưng chịu được 1–2 lần (cánh gạt đổi hướng, áp suất giảm tạm thời do vật lý, không do ép).
   - **Burst (Payoff):** vòng vỡ, hạt tràn ra, camera zoom nhẹ, hợp âm ngân.
   - **Loop-back:** hạt lắng/thoát ra rồi bình trống trở lại khung đầu.
   - _Lưu ý bản quyền thương hiệu:_ chỉ học **cơ chế** từ video tham khảo; **không** sao chép tên, chữ, logo, kiểu cánh gạt/biểu tượng đặc trưng của kênh khác.

### 8.1. Bảng thích ứng theo thể loại (cách thể hiện khác nhau, mục đích giữ nguyên)

Khi một nguyên tắc ở mục 1 không khớp từng chữ với ý tưởng, **dùng dòng tương ứng của template** và ghi rõ ở Bước 1. Không ép viền đỏ, "vỡ" hay "đầy" vào video không cần.

| Template          | Tiến trình nhìn thấy                                                | Warning / "sắp khớp"                           | Near-miss                                   | Payoff                                | Loop-back / Rewatch                     |
| :---------------- | :------------------------------------------------------------------ | :--------------------------------------------- | :------------------------------------------ | :------------------------------------ | :-------------------------------------- |
| **T1 SwarmWar**   | Thanh tỉ lệ 2 phe / điểm                                            | Cách biệt ≤ 5%, nhạc dồn, 2 phe cùng sáng viền | Đảo chiều phút chót, hơn kém 1–2 điểm       | Phe thắng lấp khung/phát sáng, hợp âm | Reset về 1 hạt mỗi phe                  |
| **T2 Rings**      | Số vòng/lớp còn lại                                                 | Lớp cuối dày hơn, bóng chậm lại                | Bóng sượt/kẹt 1 lần                         | Vòng cuối vỡ, tia sáng                | Vòng tự dựng lại                        |
| **T3 Music**      | Tiến độ bản nhạc / số nốt đã chơi                                   | Ritardando, nốt thưa dần                       | Bóng suýt trượt nốt cuối, dừng 1 nhịp       | Nốt cuối + hợp âm ngân                | Nhạc lặp đúng nốt đầu (seamless)        |
| **T4 Morph**      | % hạt vào đúng vị trí, hình rõ dần                                  | Chỉ còn 1 mảng chưa tụ, hạt chậm lại           | Hình gần rõ nhưng thiếu chi tiết quyết định | Lộ hình trọn vẹn + sáng nhẹ           | Hạt tan về hỗn loạn lại                 |
| **T5 Lab**        | Đại lượng của quy luật (bin, π, G, hạt rơi...), đường cong hiện dần | Đại lượng gần ngưỡng (99%), tốc độ giảm        | Hạt/va chạm cuối cùng chưa chắc             | Quy luật hiện rõ ở đỉnh               | Reset thí nghiệm, trạng thái đầu        |
| **T6 Loops**      | Vị trí trên chu kỳ / phần hình đã vẽ / số lớp                       | Chậm dần, tiến sát khớp                        | 1 phần tử lệch rồi kịp khớp                 | Đồng pha / hình hoàn thiện + hợp âm   | **Liền mạch bắt buộc**; giấu 1 chi tiết |
| **T7 Fill&Burst** | Độ đầy                                                              | Viền đỏ, rung theo áp suất                     | Chịu được 1–2 lần                           | Vỡ, tràn, zoom nhẹ                    | Bình trống trở lại                      |

**Hai cách payoff:** _payoff mạnh_ (T1, T2, T5, T7, đa số Ca Sáng) có hiệu ứng bùng nổ vừa phải, không flash gắt; _payoff mềm_ (T3, T4, T6, đa số Ca Tối) là sáng dần, hợp âm ngân, giữ khung đẹp. Cả hai đều đi qua đủ: tích tụ → near-miss → khoảng lặng → payoff.

Nhãn dùng trong bảng: 🔬 **Vật lý** · 👁 **Satisfying** · ✨ **Magic**.

---

## 9. Checklist QA trước khi đăng

**Nội dung & giữ chân**

- [ ] Thời lượng 30–60s ở 1x **tính cả outro**; chạy thử 3 seed đều hợp lệ
- [ ] Khung đầu đã chuyển động; chữ hook ≤ 5 từ, hiện ≤ 0.3s, **trung thực**
- [ ] Tiến trình nhìn thấy được **suốt video**
- [ ] **Beat Grid:** không khoảng trống > 7s; có midpoint re-hook (~50%)
- [ ] Có Warning (72–82%) và Near-miss (82–92%) **hoặc cơ chế tương đương theo bảng 8.1**; kết quả chỉ lộ ở 10% cuối
- [ ] Ảnh bìa/khung đầu không lộ kết quả
- [ ] Có khoảnh khắc "gửi bạn bè"
- [ ] Loop-back về khung đầu (Ca Tối bắt buộc; Ca Sáng khuyến khích) + 1 chi tiết giấu (nếu hợp)
- [ ] Hiểu được khi tắt tiếng (có dòng chữ luật + tiến trình)

**Hiệu năng & kỹ thuật**

- [ ] FPS ≥ 58 trung bình, frame time p95 ≤ 20ms (thử cả khi CPU throttle 4x hoặc trên máy trung bình)
- [ ] Không `shadowBlur`/gradient/`save-restore` trên từng hạt; có sprite cache + spatial hash
- [ ] Render nội suy `alpha`; kẹp dt; DPR xử lý đúng
- [ ] Seed cố định, lặp lại kết quả giống nhau
- [ ] UI điều khiển và bảng debug nằm ngoài khung 9:16; Record Mode ẩn sạch

**Âm thanh & bản quyền**

- [ ] Nốt đầu ≤ 0.5s; âm không clip, không rè; kết bằng hợp âm ngân dài
- [ ] Nhạc public domain hoặc tự sáng tác, tự tổng hợp (không dùng bản thu)

**Xuất bản**

- [ ] Quay 1080×1920, 60fps, 1x, bitrate cao; không rớt frame
- [ ] Có caption, pinned comment, hashtag (mục 11)

---

## 10. Lịch đăng chi tiết 30 Ngày (2 Video/Ngày = 60 Video)

- **Ca Sáng (07:30 – 09:00 VN):** _Hóng kết quả_: vật lý/satisfying, câu hỏi rõ. Mục tiêu **45–55s**.
- **Ca Tối (20:00 – 22:00 VN):** _Thư giãn & Thôi miên_: magic/loop/âm nhạc. Mục tiêu **40–55s**.
- Ký hiệu: **Tpl** = template (T1 SwarmWar · T2 Rings · T3 Music · T4 Morph · T5 Lab · T6 Loops · T7 Fill&Burst) · ⏱ thời lượng mục tiêu · **Hook** = chữ giây 0–3 · ✅ = đã đăng.
- Mỗi video ngoài cơ chế riêng vẫn phải tuân thủ Beat Grid, Warning, Near-miss, Payoff (mục 4).

### Neo theo mùa (đăng đúng dịp, hoán đổi ngày nếu cần)

| Video                                                         | Neo vào           | Ghi chú                                                                                      |
| :------------------------------------------------------------ | :---------------- | :------------------------------------------------------------------------------------------- |
| Jingle Bells, Silent Night, Cây thông Noel                    | **24–25/12**      | Nếu lịch của bạn đã qua Giáng sinh, dời sang năm sau hoặc thay bằng video khác cùng template |
| Auld Lang Syne, Sugar Plum Fairy                              | **27–31/12**      | Ca Tối trước Giao thừa                                                                       |
| Phá 2026 → 2027, "2027" tụ hạt, 2026 vs 2027, đồng hồ nửa đêm | **29/12 – 01/01** | Cụm cao trào Giao thừa; gom lại cho sát ngày                                                 |
| Bình yên đầu năm                                              | **01–03/01**      | Ca Tối ngày đầu năm                                                                          |

### Tuần 1: Quy luật bí ẩn (làm quen với chuỗi tò mò)

| Ngày     | Ca   | Ý tưởng & cơ chế giữ chân                                                                                          | Tpl    | Nhãn | ⏱   | Hook                         |
| :------- | :--- | :----------------------------------------------------------------------------------------------------------------- | :----- | :--- | :-- | :--------------------------- |
| 1        | Sáng | Phá 50 vòng đồng tâm; bóng tăng tốc theo từng lớp; marimba tăng nhịp; `RINGS 0/50`; lớp 40+ chậm lại cho near-miss | T2     | 🔬👁 | 55  | `50 RINGS. ONE BALL.` ✅     |
| 1        | Tối  | Pendulum Wave 16 quả vàng đồng; **tái đồng pha ở giây ~56**, outro tới ≤ 59s; piano trầm                           | T6     | 🔬✨ | 59  | `WATCH THEM ALIGN` ✅        |
| 2        | Sáng | Plinko 2.000 bi; đường cong chuông Gauss hiện dần; ô giữa đầy lên; đếm theo ô                                      | T5     | 🔬   | 55  | `WHICH SLOT WINS?` ✅        |
| 2        | Tối  | "Jingle Bells" bóng chơi nhạc (public domain, lo-fi), trọn 2 vòng điệp khúc                                        | T3     | 👁   | 45  | `TURN THE SOUND ON` ✅       |
| 3        | Sáng | Escaping the Circle; vòng có khe nhỏ xoay chậm; bóng xanh băng lướt sát khe nhiều lần mới lọt; `ESCAPE CHANCE`     | T5     | 🔬👁 | 50  | `CAN IT ESCAPE?` ✅          |
| 3        | Tối  | 1.000 hạt tụ thành hình ẩn (bông tuyết), tụ từng nhánh một (6 nhánh), không báo trước hình gì                      | T4     | ✨   | 40  | `WHAT IS IT FORMING?`        |
| 4        | Sáng | Circle Packing: bi nhỏ dần lấp khung; `FILLED 0% → 99.9%`; bi cuối vừa khít                                        | T5     | 👁   | 55  | `WILL IT FIT PERFECTLY?`     |
| 4        | Tối  | Fourier: epicycle thêm dần, đường vẽ thành hình bướm ở cuối                                                        | T6     | ✨🔬 | 45  | `ONE LINE. WHAT SHAPE?`      |
| 5        | Sáng | Domino khuếch đại: quân đầu 5mm, mỗi quân lớn 1,5 lần, quân cuối như tòa nhà; camera zoom out theo                 | T5     | 🔬   | 55  | `TINY DOMINO. HUGE TOWER.`   |
| 5        | Tối  | Hộp nhạc 2 bóng 2 quỹ đạo hòa âm; mỗi vòng thêm một lớp nốt                                                        | T3     | 👁✨ | 45  | `TWO ORBITS. ONE MELODY.`    |
| 6        | Sáng | Va chạm khối đếm π: khối nặng 100^n đẩy khối nhẹ vào tường; số va chạm = chữ số π                                  | T5     | 🔬   | 55  | `COUNT THE COLLISIONS`       |
| 6        | Tối  | "Silent Night" bóng chơi nhạc (public domain), vệt sáng dài, một verse                                             | T3     | 👁   | 45  | `45 SECONDS OF CALM`         |
| 7 (hero) | Sáng | Nhân bản 1 → 1024 trong hộp kính; hộp dần chật; nhạc tăng nhịp; viền đỏ rồi **vỡ kính** ở đỉnh                     | **T7** | 🔬👁 | 50  | `WHEN DOES THE GLASS BREAK?` |
| 7 (hero) | Tối  | Hạt sắt từ trường nhảy theo bass trầm (kiểu ferrofluid); gai mọc rồi lặng theo nhịp, 4 chu kỳ                      | T6     | ✨👁 | 40  | `BREATHE WITH IT`            |

### Tuần 2: Hỗn loạn & Trật tự (nín thở chờ đợi)

| Ngày      | Ca   | Ý tưởng & cơ chế giữ chân                                                                                   | Tpl    | Nhãn | ⏱   | Hook                         |
| :-------- | :--- | :---------------------------------------------------------------------------------------------------------- | :----- | :--- | :-- | :--------------------------- |
| 8         | Sáng | Vượt 10 lớp mê cung xoay tròn; `LAYER 1/10`; mỗi lớp nhanh hơn; 2 lần kẹt rồi thoát                         | T2     | 🔬👁 | 55  | `10 LAYERS. 1 EXIT.`         |
| 8         | Tối  | "Clair de Lune" (Debussy, public domain, tự tổng hợp), piano trầm                                           | T3     | 👁✨ | 55  | `HEADPHONES ON`              |
| 9         | Sáng | Bóng trong đa giác xoay; mỗi lần chạm thêm 1 cạnh; `SIDES 3 → ∞`                                            | T5     | 🔬👁 | 55  | `EVERY BOUNCE ADDS A SIDE`   |
| 9         | Tối  | Đồng hồ cát hạt sáng; 5.000 hạt chảy qua khe; hạt cuối rơi cùng tiếng chuông                                | T5     | 🔬✨ | 45  | `WAIT FOR THE LAST GRAIN`    |
| 10        | Sáng | Trọng lực +10% mỗi lần chạm viền; `G-FORCE 1.0x → 5x`; bóng nảy thấp dần rồi dính đáy                       | T5     | 🔬   | 50  | `GRAVITY GROWS EVERY BOUNCE` |
| 10        | Tối  | 5 hành tinh vẽ ngôi sao 5 cánh; vệt quỹ đạo tích lũy; hoàn thiện đúng giây cuối                             | T6     | 🔬✨ | 50  | `WHAT DO THE ORBITS DRAW?`   |
| 11        | Sáng | Phản ứng dây chuyền: 1 tia lửa châm 500 quả bom; mạng sáng lan theo sóng; xác suất cháy tính từ khoảng cách | T5     | 🔬👁 | 50  | `ONE SPARK. 500 BOMBS.`      |
| 11        | Tối  | Sóng nước giao thoa; 3 nguồn bật lần lượt; hoa văn nổi lên                                                  | T6     | 🔬✨ | 40  | `WATCH THE PATTERN APPEAR`   |
| 12        | Sáng | Marble Race (Vàng, Bạc, Đồng, Bạch kim); đường đua zigzag đinh–dốc; đảo hạng liên tục; photo finish slow-mo | T5     | 🔬👁 | 55  | `PICK YOUR MARBLE`           |
| 12        | Tối  | 1.000 hạt tụ thành cây thông Noel vàng ấm; tụ từng tầng; ngôi sao sáng cuối cùng                            | T4     | ✨   | 45  | `WHAT IS IT FORMING?`        |
| 13        | Sáng | Bài toán 3 vật thể; `ORBIT 0:00`; bao lâu thì 1 sao bị văng khỏi hệ                                         | T5     | 🔬   | 55  | `3 STARS. HOW LONG?`         |
| 13        | Tối  | "Greensleeves" music box xanh đêm (public domain)                                                           | T3     | 👁✨ | 50  | `LET THE CHAOS SETTLE`       |
| 14 (hero) | Sáng | Hộp thu nhỏ ép 40 quả bóng; hộp co 100% → 0%; bóng bị nén; viền đỏ; **nổ tung** ở cuối                      | **T7** | 🔬👁 | 55  | `40 BALLS. SHRINKING BOX.`   |
| 14 (hero) | Tối  | Vòng tròn neon quay ngược chiều (Perfect Loop); 2 chu kỳ nối liền mạch                                      | T6     | 👁✨ | 40  | `WATCH THE LOOP CLOSE`       |

### Tuần 3: Không thể tin được (Impossible)

| Ngày      | Ca   | Ý tưởng & cơ chế giữ chân                                                                                | Tpl | Nhãn | ⏱   | Hook                            |
| :-------- | :--- | :------------------------------------------------------------------------------------------------------- | :-- | :--- | :-- | :------------------------------ |
| 15        | Sáng | Swarm War Balanced: Đỏ rượu vs Xanh băng đến 200; đảo chiều dẫn ≥ 3 lần; 10 giây cuối cách nhau 1–2 điểm | T1  | 👁🔬 | 55  | `WHO HITS 200 FIRST?`           |
| 15        | Tối  | Bánh răng đồng hồ phát sáng; khớp dần kèm tiếng tích tắc; cuối cả hệ quay                                | T6  | 🔬👁 | 50  | `ONE GEAR AT A TIME`            |
| 16        | Sáng | Đảo trọng lực ở giây ~25: bóng gần chạm đáy thì trọng lực đảo, bay vút lên trần; hiện `GRAVITY FLIPPED`  | T5  | 🔬   | 50  | `DON'T BLINK`                   |
| 16        | Tối  | "Moonlight Sonata" chương 1 (Beethoven, public domain, tự tổng hợp), piano trầm                          | T3  | 👁✨ | 55  | `JUST LISTEN`                   |
| 17        | Sáng | Bóng trắng khổng lồ (giáp 100 mảnh) vs 100 chấm xanh; `ARMOR 100 → 0`; mảnh giáp cuối cứng nhất          | T1  | 🔬👁 | 55  | `1 vs 100`                      |
| 17        | Tối  | String art cardioid; thêm 200 sợi dây thành trái tim                                                     | T6  | ✨👁 | 45  | `WHAT ARE THE STRINGS DRAWING?` |
| 18        | Sáng | Tốc độ giảm dần đến khi đóng băng giữa không trung ở ~giây 50; `SPEED 100% → 0%`; nhạc hạ cao độ theo    | T5  | 🔬✨ | 55  | `EVERYTHING SLOWS DOWN`         |
| 18        | Tối  | Mưa ánh sáng (Neon Rain) kalimba; mỗi giọt là một nốt pentatonic; dày dần rồi thưa                       | T3  | ✨👁 | 45  | `RAIN YOU CAN HEAR`             |
| 19        | Sáng | Chùm tia quét xóa gạch cùng màu; lưới 12×20, 5 màu; còn đúng 1 viên cuối                                 | T2  | 👁   | 50  | `WHICH BRICK SURVIVES?`         |
| 19        | Tối  | Quả cầu pha lê 3D kinh tuyến xoay chậm; kinh tuyến sáng dần                                              | T6  | ✨👁 | 40  | `SLOW. SMOOTH. PERFECT.`        |
| 20        | Sáng | Phễu tắc nghẽn 5.000 bi; bi chảy rồi tạo "vòm" làm tắc; `FLOW RATE ↓`                                    | T5  | 🔬   | 55  | `WILL IT JAM?`                  |
| 20        | Tối  | "Canon in D" music box (Pachelbel, public domain, seamless loop)                                         | T3  | 👁✨ | 55  | `WATCH UNTIL IT LOOPS`          |
| 21 (hero) | Sáng | Cuộc đua 2 quy luật: Nhân bản đều vs Tăng kích thước; ai lấp đầy khung trước; đảo chiều ≥ 2 lần          | T1  | 🔬👁 | 55  | `COPY vs GROW`                  |
| 21 (hero) | Tối  | Hạt ánh sáng tụ thành mặt trăng khuyết; ambient cực trầm                                                 | T4  | ✨   | 45  | `WHAT IS IT FORMING?`           |

### Tuần 4: Cao trào Giao thừa & Tổng kết Thương hiệu

| Ngày      | Ca   | Ý tưởng & cơ chế giữ chân                                                                                                    | Tpl    | Nhãn   | ⏱   | Hook                            |
| :-------- | :--- | :--------------------------------------------------------------------------------------------------------------------------- | :----- | :----- | :-- | :------------------------------ |
| 22        | Sáng | Núi cát: thêm từng hạt, khi nào sập?; `GRAINS 0 → 3000`; lần sạt lớn ở cuối                                                  | T5     | 🔬👁   | 55  | `ONE GRAIN. TOTAL COLLAPSE?`    |
| 22        | Tối  | Pháo hoa vật lý slow-mo kèm chuông ngân; 5 quả leo thang, quả cuối nhiều tầng                                                | T5     | 🔬✨   | 50  | `SLOW MOTION. BIG FINALE.`      |
| 23        | Sáng | Lỗ đen hút 200 hạt theo quỹ đạo xoắn ốc; `CONSUMED 0/200`; quỹ đạo thu hẹp dần                                               | T5     | 🔬✨   | 50  | `NOTHING ESCAPES`               |
| 23        | Tối  | "Auld Lang Syne" bóng chơi nhạc (public domain, vàng đồng–đen)                                                               | T3     | 👁✨   | 50  | `ONE LAST SONG OF THE YEAR`     |
| 24        | Sáng | Vượt 10 cánh cửa vòng tròn quay ngược chiều; `DOOR 1/10`; bóng chờ đúng khe                                                  | T2     | 🔬👁   | 55  | `10 DOORS. 1 CHANCE.`           |
| 24        | Tối  | Con lắc kép (Double Pendulum) vẽ quỹ đạo hỗn loạn, vệt 2 màu tích lũy                                                        | T5     | 🔬✨   | 55  | `ORDER FROM CHAOS?`             |
| 25        | Sáng | Plinko kèo theo comment: người xem chọn ô A/B/C, bóng rơi vào ô nào thì ghim tên "người thắng"                               | T5     | 🔬     | 55  | `YOUR COMMENT PICKED THE SLOT`  |
| 25        | Tối  | Hồ ánh sáng vô cực trôi như dải ngân hà, loop liền mạch                                                                      | T6     | ✨👁   | 55  | `FALL INTO THE LIGHT`           |
| 26        | Sáng | Phá số 2026 để lộ 2027 bên trong; 2026 từ ~300 viên gạch; `REVEAL 0% → 100%`                                                 | T2     | 🔬👁✨ | 55  | `WHAT'S INSIDE 2026?`           |
| 26        | Tối  | "Dance of the Sugar Plum Fairy" (celesta; Tchaikovsky, public domain, tự tổng hợp)                                           | T3     | ✨👁   | 50  | `MAGIC IN 50 SECONDS`           |
| 27        | Sáng | Bức tường domino ánh sáng xoắn ốc; ~400 quân đổ lan từ ngoài vào tâm, tâm sáng lên                                           | T5     | 🔬👁   | 55  | `ONE PUSH. 400 DOMINOES.`       |
| 27        | Tối  | 1.500 hạt tụ thành chữ "2027"; tụ từng chữ số                                                                                | T4     | ✨     | 45  | `WHAT IS IT FORMING?`           |
| 28 (hero) | Sáng | Swarm War chốt năm: Team 2026 vs Team 2027; giằng co sát nút, 2027 thắng ở khoảnh khắc cuối                                  | T1     | 👁🔬   | 55  | `2026 vs 2027`                  |
| 28 (hero) | Tối  | Đồng hồ cơ học phát sáng; kim chạy **về 12 giờ đúng giây ~52** (đồng hồ "đếm ngược" 52 tích tắc), outro ≤ 56s; tích tắc trầm | T6     | 🔬✨   | 56  | `WATCH IT HIT MIDNIGHT`         |
| 29        | Sáng | Perfect Fit: khối 3D xếp vào hộp; `FIT 0% → 100%`; khối cuối vừa khít                                                        | T5     | 👁🔬   | 55  | `DOES THE LAST PIECE FIT?`      |
| 29        | Tối  | Tuyển tập 3 vòng lặp đẹp nhất tháng; 3 đoạn ~17s cross-fade; piano liền mạch                                                 | T6     | 👁✨   | 55  | `THE 3 BEST LOOPS OF THE MONTH` |
| 30        | Sáng | Stress Test: 300 quả bóng vào 1 vòng tròn; `BALLS 0/300`; vòng đầy dần rồi nở ra/vỡ                                          | **T7** | 🔬👁   | 55  | `WHICH BALL BREAKS IT?`         |
| 30        | Tối  | Bình yên đầu năm: 1 quả cầu sáng nảy cực chậm, tiếng chuông, outro dài                                                       | T3     | ✨👁   | 55  | `START THE YEAR SLOW`           |

### Slot dự phòng cho `07_Fill_And_Burst` (hoán đổi khi một video bị yếu)

1. Bể tròn được cánh gạt xoay lấp đầy bằng hàng nghìn hạt tim nhỏ, đổi tông theo mức đầy (hook `LET IT ALL GO`).
2. Đồng hồ cát lớn bị lấp đầy từ trên, kính nứt dần rồi vỡ (hook `HOW MUCH CAN IT HOLD?`).
3. Hộp kính nhận hạt từ 3 ống, 3 màu; hạt trộn thành một màu mới ở cuối (hook `WHAT COLOR WILL IT MAKE?`).
4. Quả bóng cao su phồng dần bằng hạt, viền mỏng dần rồi vỡ (hook `99% FULL`).

---

## 11. Quy chuẩn Caption, Pinned Comment & Hashtag

- **Caption:** ≤ 12 từ, có một lời hứa hoặc câu hỏi, không spoil.
- **Ca Sáng (Hóng kết quả) – caption:**
  - _"Wait for the final layer. ⏳"_
  - _"Will it break before the timer hits zero?"_
  - _"Stay until the end. It's closer than you think."_
  - _"Guess before it ends. Were you right?"_
- **Ca Sáng – pinned comment (mẫu):**
  - _"Which one wins? Comment your guess before the last 10 seconds 👇"_
  - _"What % do you think it fills? I'll pin the closest guess."_
  - _"A, B or C? Winner gets pinned in the next video."_
- **Ca Tối (Thư giãn / Âm nhạc) – caption:**
  - _"Put your headphones on. Let the chaos settle. 🎧"_
  - _"Turn the sound on. One minute of calm."_
  - _"Watch until everything aligns."_
  - _"Let it loop. Did you spot the hidden detail?"_
- **Ca Tối – pinned comment (mẫu):**
  - _"Did you spot the hidden detail? Tell me the second you saw it 👇"_
  - _"What did you see in the shape before it formed? 👇"_
- **Bộ Hashtag cố định:** `#oddlysatisfying #physics #simulation #ambient #darkaesthetic #visualasmr #satisfyingvideo`
- **Hashtag theo nhãn (chọn 1–2):** 🔬 `#physicsexperiment #science` · 👁 `#satisfying #asmr` · ✨ `#magic #relaxing`
