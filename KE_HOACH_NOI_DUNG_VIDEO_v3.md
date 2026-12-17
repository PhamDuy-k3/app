# KẾ HOẠCH NỘI DUNG & QUY CHUẨN XÂY DỰNG VIDEO MÔ PHỎNG (AI RULES) — v3

> **Hướng dẫn cho AI:** Khi tạo mới hoặc chỉnh sửa bất kỳ file HTML5 Canvas / Web Audio mô phỏng nào cho dự án này, hãy **tuân thủ nghiêm ngặt** toàn bộ quy chuẩn về thẩm mỹ, âm thanh, vật lý, cấu trúc 9:16, **thời lượng 30–60 giây** và **công thức tò mò – giữ chân** dưới đây.
>
> **Mục tiêu cuối cùng:** người xem tò mò về kết quả, sẵn sàng ngồi xem đến cuối, xem lại và chia sẻ. Mọi video đều phải là **mô phỏng vật lý, oddly satisfying hoặc magic**.

---

## 1. Định vị Kênh & Quy chuẩn Thương hiệu (Bắt buộc)

- **Tỉ lệ khung hình:** Luôn thiết kế khung dọc **9:16** chuẩn Reels/TikTok (ví dụ `max-width: 390px; aspect-ratio: 9 / 16;`), căn giữa màn hình.
- **Thẩm mỹ (Dark Luxury Aesthetic):**
  - **Nền:** Đen sâu `#05070c` hoặc xanh đêm `#07090f`.
  - **Màu sắc:** Tối đa **2–3 màu/video**. Ưu tiên:
    - _Vàng đồng - Trắng ngà_ (`#fbbf24`, `#fef3c7`)
    - _Xanh băng - Tím nhạt_ (`#38bdf8`, `#c084fc`)
    - _Đỏ rượu - Xanh biển sâu_ (`#f43f5e`, `#0ea5e9`)
  - **Hiệu ứng:** Vệt mờ chuyển động (motion trail) mảnh và dài, hào quang phát sáng nhẹ (`shadowBlur`). Tránh chớp giật (flash) quá gắt gây chói mắt.
- **Thiết kế Âm thanh (Web Audio API - Trầm lặng & Chuyên nghiệp):**
  - **Nhạc cụ:** Piano điện tử trầm, marimba/kalimba gỗ, chuông gió ngân dài hoặc ambient nhẹ. Dùng thang âm ngũ cung (Pentatonic) hoặc hợp âm thứ/trưởng du dương.
  - **Quy luật:** Chậm rãi ở đầu -> nhanh dần khi cao trào nhưng **luôn giới hạn âm lượng/rate-limit để êm dịu, không rè/chói** -> kết thúc bằng **1 hợp âm ngân dài (reverb/decay mượt)** khi hoàn thành.
  - **Âm thanh phản ứng theo vật lý:** mỗi va chạm/sự kiện phát một nốt pentatonic (cao độ theo kích thước hoặc vị trí), để tiếng động luôn "đúng" với hình ảnh.
  - **Bản quyền nhạc:** Chỉ dùng giai điệu **public domain** hoặc **tự sáng tác**. Không dùng giai điệu còn bản quyền (Interstellar, Last Christmas, River Flows in You, Happy New Year...).
- **Điều khiển (Controls):**
  - Nút bấm (**Start/Restart, Sound ON/OFF, Speed 1x/1.5x/2x**) và **bảng debug thời lượng** phải đặt **bên ngoài khung 9:16**.
  - **Chỉ quay màn hình ở tốc độ 1x.**

### Quy chuẩn Vật lý "Thật" (Physics Authenticity)

Người xem tinh ý sẽ rời đi nếu thấy chuyển động bị "dàn dựng". Vì vậy:

1. Dùng **fixed timestep** và tích phân ổn định (Verlet / semi-implicit Euler, sub-step nếu vật chạy nhanh). Va chạm bảo toàn động lượng, có hệ số đàn hồi hợp lý.
2. **Không ép quỹ đạo.** Pacing Controller (mục 2) chỉ điều chỉnh **thông số nền** (độ cứng gạch, tốc độ sinh vật thể, lực hút, tỉ lệ hồi phục), không dịch chuyển trực tiếp vật thể.
3. Chỗ nào cố ý "phá luật" (đảo trọng lực, thời gian chậm) phải có **thông báo trên màn hình** (`GRAVITY FLIPPED`) để thành một cú twist chứ không giống lỗi.
4. Có thể bật **seed chọn lọc**: chạy thử nhiều seed rồi chọn seed cho kết quả kịch tính nhất. Khi đó cả vật lý lẫn thời lượng đều giữ nguyên tính thật.

---

## 2. QUY TẮC THỜI LƯỢNG 30–60 GIÂY (Bắt buộc)

### 2.1. Khung thời lượng

| Hạng           | Thời lượng | Dùng cho                       |
| :------------- | :--------- | :----------------------------- |
| **A – Nhẹ**    | 30–40s     | Loop thôi miên ngắn            |
| **B – Chuẩn**  | 40–50s     | Đa số video Ca Tối             |
| **C – Sử thi** | 50–60s     | Video Ca Sáng cần hóng kết quả |

- **Cứng:** Tổng thời lượng ở 1x **không bao giờ < 30s và không bao giờ > 60s** (tính cả 2–3s ngân hợp âm cuối).
- Mỗi file HTML khai báo ở đầu code:

```js
const DURATION = { min: 30, target: 55, max: 60 }; // giây, ở tốc độ 1x
```

### 2.2. Pacing Controller

1. **Thời gian mô phỏng, không dùng số frame.** `simTime += dt * speed` với fixed timestep. Kết quả giống nhau ở 60Hz và 120Hz.
2. **Tiến trình điều khiển bởi đường cong:** `p = easeCurve(simTime / DURATION.target)`. Các thông số nền là hàm của `p`; vật lý vẫn chạy thật.
3. **Anti-early-finish:** Nếu sắp hoàn thành trước `DURATION.min`, giữ lại "1 viên/1 hạt/1 máu cuối" bằng một cú near-miss.
4. **Anti-overtime:** Tại `simTime >= max - 8s` mà chưa vào payoff, bật Finale Mode (tăng sát thương, tốc độ nhân bản, lực hút...).
5. **Seeded RNG:** PRNG có seed cố định để mỗi lần quay cho kịch bản và thời lượng giống nhau.
6. **Bảng debug ngoài khung:** hiển thị `Elapsed / Target`, chuyển đỏ nếu ngoài 30–60s; ghi console `[DURATION] finished at XX.Xs (OK)`.

### 2.3. Cấu trúc giữ chân theo phần trăm

| Giai đoạn                    | % thời lượng | Ví dụ 55s | Nhiệm vụ                                               |
| :--------------------------- | :----------- | :-------- | :----------------------------------------------------- |
| **Hook**                     | 0–6%         | 0–3s      | Một khung hình tối giản + **câu hỏi trên màn hình**    |
| **Setup**                    | 6–20%        | 3–11s     | Lộ luật chơi, hiện bộ đếm                              |
| **Escalation 1**             | 20–50%       | 11–27s    | Tiến trình đều, nhạc tăng nhịp                         |
| **Midpoint re-hook**         | ~50%         | ~27s      | Sự kiện đổi nhịp (`HALFWAY`, đảo chiều, đổi hợp âm)    |
| **Escalation 2**             | 50–78%       | 27–43s    | Nhanh hơn, căng hơn                                    |
| **Near-miss / False ending** | 78–90%       | 43–50s    | Tưởng sắp xong nhưng chưa; slow-mo, nhạc lắng một nhịp |
| **Payoff**                   | 90–100%      | 50–55s    | Kết quả lộ ra, hiệu ứng đẹp                            |
| **Outro**                    | +2–3s        | 55–58s    | Giữ khung đẹp + hợp âm ngân dài                        |

### 2.4. Checklist QA trước khi đăng

- [ ] Quay ở 1x, thời lượng trong 30–60s
- [ ] Chạy thử 3 seed, thời lượng đều hợp lệ
- [ ] Có câu hỏi ở giây 0–3 và bộ đếm xuyên suốt
- [ ] Có midpoint re-hook và near-miss
- [ ] **Ảnh bìa/khung đầu không lộ kết quả**
- [ ] Âm lượng không clip; kết bằng hợp âm ngân dài
- [ ] UI điều khiển nằm ngoài khung 9:16
- [ ] Nhạc là public domain hoặc tự sáng tác

---

## 3. CÔNG THỨC TÒ MÒ – GIỮ CHÂN – VIRAL (Bắt buộc)

> Không có công thức nào bảo đảm viral. Những quy tắc dưới đây nhằm **tăng tỉ lệ xem hết, xem lại, bình luận và chia sẻ**, đó là các tín hiệu thuật toán ưu tiên.

### 3.1. Bảy kiểu "khoảng trống tò mò" (Curiosity Gap)

Mỗi video chọn **1 kiểu chính** (có thể kèm 1 kiểu phụ):

| #   | Kiểu                           | Cách hoạt động                                      | Câu hỏi hiện trên màn hình (ví dụ)     |
| :-- | :----------------------------- | :-------------------------------------------------- | :------------------------------------- |
| 1   | **Kết quả chưa biết**          | Người xem không đoán được điểm kết                  | `WHICH SLOT WINS?`                     |
| 2   | **Trông có vẻ bất khả thi**    | Cảnh đầu cho thấy việc rất khó/vô lý                | `CAN THIS TINY DOMINO TOPPLE A TOWER?` |
| 3   | **Sắp xong nhưng chưa**        | Số đếm tiến sát đích rồi chậm lại                   | `99.2% FILLED`                         |
| 4   | **Cược / dự đoán**             | Người xem chọn bên và chờ xem mình đúng không       | `PICK A OR B`                          |
| 5   | **Đồng hồ thật**               | Đếm ngược thật; kịp hay không là điều bí ẩn         | `00:12 LEFT`                           |
| 6   | **Hình dạng ẩn**               | Hạt hỗn loạn tụ dần, "nó đang trở thành gì?"        | `WHAT IS IT FORMING?`                  |
| 7   | **Hiện tượng lạ của tự nhiên** | Quy luật hiện ra từ ngẫu nhiên (chuông Gauss, số π) | `WATCH THE PATTERN EMERGE`             |

### 3.2. Năm đòn bẩy giữ chân

1. **Bộ đếm sống:** luôn có số/thanh tiến trình đổi liên tục (`RINGS 12/50`, `FILLED 87%`, `π = 3.14`).
2. **Midpoint re-hook:** ở ~50% phải có một sự kiện bất ngờ ("giữ chân nửa sau").
3. **Near-miss:** gần cuối cho cảm giác sắp hỏng/sắp thắng rồi mới tới kết quả.
4. **Payoff có nghi thức:** slow-mo, zoom nhẹ, nhạc lắng rồi hợp âm ngân. Kết quả chỉ lộ ở **10% cuối**.
5. **Tối ưu xem lại (rewatch):**
   - Khung cuối **giống khung đầu** hoặc nối liền mạch (loop) để video tự lặp.
   - Giấu **1 chi tiết nhỏ** (một hạt đổi màu, một nốt lạ) để người xem xem lại tìm thử.

### 3.3. Kích hoạt bình luận & chia sẻ

- **Pinned comment** ngay khi đăng, đặt câu hỏi dự đoán (ví dụ: `Which color wins? Comment before you watch the end 👇`).
- Một vài video mỗi tuần dùng **kèo do khán giả chọn** (chọn ô Plinko, chọn phe...). Video sau công bố "kèo từ comment của bạn".
- Mỗi video có **một khoảnh khắc đáng gửi bạn bè** ("nhìn cái này đi"): cú vừa khít, cú vỡ, cú tụ hình.

### 3.4. Series & thói quen xem

- Đặt tên series có số tập để người xem lùng cả chuỗi: `PLINKO #3`, `WILL IT FIT? #5`, `CHAOS LAB #2`.
- Ca Sáng = **câu hỏi**; Ca Tối = **sự bình yên / magic**. Có thể nhắc chéo ("Tonight: something calm.") để kéo người xem quay lại buổi tối.
- Mỗi tuần có **1 chủ đề** cho trải nghiệm nhất quán, và **1 video "hero"** (đầu tư nhất, đăng vào Ngày 7/14/21/28... để thử nghiệm thuật toán).

### 3.5. Chỉ số theo dõi (mục tiêu tham khảo, không phải cam kết)

| Chỉ số                     | Mục tiêu tham khảo | Cách cải thiện nếu thấp              |
| :------------------------- | :----------------- | :----------------------------------- |
| Giữ chân 3 giây đầu        | ≥ 70%              | Đổi câu hỏi hook, rút ngắn Setup     |
| Thời gian xem trung bình   | ≥ 80% độ dài       | Thêm midpoint re-hook, giảm đoạn lặp |
| Tỉ lệ xem hết              | ≥ 45–50%           | Giảm độ dài hoặc tăng near-miss      |
| Xem lại (rewatch)          | Càng cao càng tốt  | Làm loop liền mạch, giấu chi tiết    |
| Bình luận / 1.000 lượt xem | Theo dõi xu hướng  | Pinned comment dạng dự đoán          |

Mỗi tuần thử **A/B 2 câu hook** cho cùng một mô phỏng ở hai ngày khác nhau, giữ lại bản thắng.

---

## 4. Cấu trúc 6 Master Templates

Mỗi khi được yêu cầu tạo video mới, xác định nó thuộc template nào (tất cả phải tích hợp Pacing Controller ở mục 2):

1. `01_SwarmWar.html` — **Đối kháng / Nhân bản:** 2+ phe chạm tường nhân bản, va chạm đổi màu, tích hợp **Balanced Comeback** & **Underdog Boost**. Bắt buộc **đảo chiều dẫn đầu ≥ 3 lần**, kết quả sát nút. _Chỉ dùng tối đa 4 video/tháng để tránh lặp._
2. `02_Destruction_Rings.html` — **Phá hủy / Leo thang:** bóng tăng tốc phá từng lớp vòng đồng tâm, gạch pha lê, giáp, khiên, mê cung.
3. `03_Music_Bounce.html` — **Âm nhạc / Đồng bộ:** bóng nảy tới các thanh chắn/quỹ đạo tính toán trước để phát đúng giai điệu (public domain/tự sáng tác). Độ dài = độ dài đoạn nhạc, nằm trong 30–60s.
4. `04_Particle_Morph.html` — **Magic / Tụ hình:** hàng nghìn hạt bay hỗn loạn rồi tụ thành hình. Tụ **từng phần** để kéo dài chờ đợi; ưu tiên kiểu "hình dạng ẩn".
5. `05_Physics_Lab.html` — **Phòng thí nghiệm vật lý thật:** Plinko/Galton, va chạm khối đếm π, bài toán 3 vật thể, phản ứng dây chuyền, núi cát, phễu tắc, domino khuếch đại, trọng lực biến thiên, nén hộp. Tập trung vào _quy luật nổi lên từ ngẫu nhiên_.
6. `06_Hypnotic_Loops.html` — **Thôi miên / Chu kỳ:** con lắc, sóng nước, spirograph, bánh răng, quỹ đạo, chuỗi Fourier, loop neon. Nhịp đều, đẹp, hợp để xem lại.

Nhãn dùng trong bảng: 🔬 **Vật lý** · 👁 **Satisfying** · ✨ **Magic**.

---

## 5. Lịch đăng chi tiết 30 Ngày (2 Video/Ngày = 60 Video)

- **Ca Sáng (07:30 – 09:00 VN):** _Hóng kết quả_: vật lý/satisfying có câu hỏi rõ. Mục tiêu 50–60s.
- **Ca Tối (20:00 – 22:00 VN):** _Thư giãn & Thôi miên_: magic/loop/âm nhạc. Mục tiêu 40–60s.
- Ký hiệu: ⏱ thời lượng · 🎯 **chữ hiện trên màn hình ở giây 0–3** (kiểu tò mò) · nhãn 🔬/👁/✨.

### Tuần 1: Quy luật bí ẩn (làm quen với chuỗi tò mò)

| Ngày                | Ca Sáng (Hóng kết quả)                                                                                                                              | Ca Tối (Trầm lặng & Thôi miên)                                                                                                           |
| :------------------ | :-------------------------------------------------------------------------------------------------------------------------------------------------- | :--------------------------------------------------------------------------------------------------------------------------------------- |
| **Ngày 1**          | **Phá 50 vòng tròn đồng tâm** — bóng tăng tốc theo từng lớp, marimba tăng nhịp, `RINGS 0/50`. 🔬👁 ⏱ 55s 🎯 `50 RINGS. ONE BALL.` done              | **Pendulum Wave 16 quả vàng đồng** — thiết kế tái đồng pha đúng giây 60, piano trầm. 🔬✨ ⏱ 60s 🎯 `WATCH THEM ALIGN`                    |
| **Ngày 2**          | **Plinko 2.000 bi: ô nào thắng?** — bi rơi qua đinh, đường cong chuông Gauss hiện dần, ô giữa đầy lên. 🔬 ⏱ 60s 🎯 `WHICH SLOT WINS?`               | **"Jingle Bells" bóng chơi nhạc** (public domain, Lo-fi), trọn 2 vòng điệp khúc. 👁 ⏱ 45s 🎯 `TURN THE SOUND ON`                         |
| **Ngày 3**          | **Escaping the Circle** — vòng có khe nhỏ xoay chậm, bóng xanh băng lướt sát khe nhiều lần mới lọt, `ESCAPE CHANCE`. 🔬👁 ⏱ 50s 🎯 `CAN IT ESCAPE?` | **1.000 hạt tụ thành hình ẩn (Bông tuyết)** — tụ lần lượt 6 nhánh, không báo trước hình gì. ✨ ⏱ 40s 🎯 `WHAT IS IT FORMING?`            |
| **Ngày 4**          | **Lấp khung bằng bi giảm dần kích thước (Circle Packing)** — `FILLED 0% → 99.9%`, bi cuối vừa khít. 👁 ⏱ 60s 🎯 `WILL IT FIT PERFECTLY?`            | **Fourier vẽ hình ẩn** — chuỗi epicycle thêm dần, đường vẽ thành hình bướm ở cuối. ✨🔬 ⏱ 50s 🎯 `ONE LINE. WHAT SHAPE?`                 |
| **Ngày 5**          | **Domino khuếch đại** — quân đầu 5mm, mỗi quân to hơn 1,5 lần, quân cuối như tòa nhà. 🔬 ⏱ 55s 🎯 `CAN A TINY DOMINO TOPPLE A TOWER?`               | **Hộp nhạc 2 bóng 2 quỹ đạo hòa âm** — mỗi vòng thêm một lớp nốt. 👁✨ ⏱ 50s 🎯 `TWO ORBITS. ONE MELODY.`                                |
| **Ngày 6**          | **Va chạm khối đếm số π** — khối nặng gấp 100ⁿ lần đẩy khối nhẹ vào tường, đếm số lần va chạm = các chữ số π. 🔬 ⏱ 60s 🎯 `COUNT THE COLLISIONS`    | **"Silent Night" bóng chơi nhạc** (public domain), vệt sáng dài, trọn một verse. 👁 ⏱ 50s 🎯 `30 SECONDS OF CALM`                        |
| **Ngày 7** _(hero)_ | **Nhân bản cấp số nhân (1 → 1024) trong hộp kính** — hộp dần chật, nhạc tăng nhịp, vỡ kính ở đỉnh. 🔬👁 ⏱ 45s 🎯 `1 → 1024. WHEN DOES IT BREAK?`    | **Hạt sắt từ trường nhảy theo bass trầm** (kiểu ferrofluid) — gai nhọn mọc rồi lặng theo nhịp, 4 chu kỳ. ✨👁 ⏱ 40s 🎯 `BREATHE WITH IT` |

### Tuần 2: Hỗn loạn & Trật tự (nín thở chờ đợi)

| Ngày                 | Ca Sáng (Hóng kết quả)                                                                                                                                         | Ca Tối (Trầm lặng & Thôi miên)                                                                                                     |
| :------------------- | :------------------------------------------------------------------------------------------------------------------------------------------------------------- | :--------------------------------------------------------------------------------------------------------------------------------- |
| **Ngày 8**           | **Vượt 10 lớp mê cung xoay tròn** — `LAYER 1/10`, mỗi lớp xoay nhanh hơn, 2 lần kẹt rồi thoát. 🔬👁 ⏱ 60s 🎯 `10 LAYERS. 1 EXIT.`                              | **"Clair de Lune" bóng chơi nhạc** (Debussy, public domain), piano trầm. 👁✨ ⏱ 60s 🎯 `HEADPHONES ON`                             |
| **Ngày 9**           | **Bóng trong đa giác xoay: mỗi lần chạm thêm 1 cạnh** — tam giác → vòng tròn, `SIDES 3 → ∞`. 🔬👁 ⏱ 55s 🎯 `EVERY BOUNCE ADDS A SIDE`                          | **Đồng hồ cát hạt sáng** — 5.000 hạt chảy qua khe, hạt cuối rơi cùng tiếng chuông. 🔬✨ ⏱ 45s 🎯 `WAIT FOR THE LAST GRAIN`         |
| **Ngày 10**          | **Trọng lực +10% mỗi lần chạm viền** — `G-FORCE 1.0x → 5x`, bóng nảy thấp dần rồi dính đáy. 🔬 ⏱ 50s 🎯 `GRAVITY GROWS EVERY BOUNCE`                           | **5 hành tinh vẽ ngôi sao 5 cánh** — vệt quỹ đạo tích lũy, hoàn thiện đúng giây cuối. 🔬✨ ⏱ 55s 🎯 `WHAT DO THE ORBITS DRAW?`     |
| **Ngày 11**          | **Phản ứng dây chuyền: 1 tia lửa châm 500 quả bom** — mạng lưới sáng lan theo sóng, tỉ lệ cháy được tính từ khoảng cách. 🔬👁 ⏱ 55s 🎯 `ONE SPARK. 500 BOMBS.` | **Sóng nước giao thoa (Ripple)** — 3 nguồn sóng bật lần lượt, hoa văn nổi lên. 🔬✨ ⏱ 40s 🎯 `WATCH THE PATTERN APPEAR`            |
| **Ngày 12**          | **Marble Race (Vàng, Bạc, Đồng, Bạch kim)** — đường đua zigzag đinh – dốc, đảo hạng liên tục, photo finish slow-mo. 🔬👁 ⏱ 55s 🎯 `PICK YOUR MARBLE`           | **1.000 hạt tụ thành hình ẩn (Cây thông Noel vàng ấm)** — tụ từng tầng, ngôi sao sáng cuối cùng. ✨ ⏱ 45s 🎯 `WHAT IS IT FORMING?` |
| **Ngày 13**          | **Bài toán 3 vật thể (Three-Body)** — 3 sao, vệt quỹ đạo, bao lâu thì 1 sao bị văng khỏi hệ, `ORBIT 0:00`. 🔬 ⏱ 60s 🎯 `HOW LONG CAN 3 STARS SURVIVE?`         | **"Greensleeves" Music box xanh đêm** (public domain). 👁✨ ⏱ 50s 🎯 `LET THE CHAOS SETTLE`                                        |
| **Ngày 14** _(hero)_ | **Hộp thu nhỏ ép 40 quả bóng** — hộp co lại 100% → 0%, bóng bị nén, nổ tung ở cuối. 🔬👁 ⏱ 55s 🎯 `40 BALLS. SHRINKING BOX.`                                   | **Vòng tròn neon quay ngược chiều (Perfect Loop)** — 2 chu kỳ 20s nối liền mạch. 👁✨ ⏱ 40s 🎯 `WATCH THE LOOP CLOSE`              |

### Tuần 3: Không thể tin được (Impossible)

| Ngày                 | Ca Sáng (Hóng kết quả)                                                                                                                                      | Ca Tối (Trầm lặng & Thôi miên)                                                                                                        |
| :------------------- | :---------------------------------------------------------------------------------------------------------------------------------------------------------- | :------------------------------------------------------------------------------------------------------------------------------------ |
| **Ngày 15**          | **Swarm War Balanced: Đỏ rượu vs Xanh băng đến 200** — đảo chiều dẫn ≥ 3 lần, 10 giây cuối cách nhau 1–2 điểm. 👁🔬 ⏱ 60s 🎯 `WHO HITS 200 FIRST?`          | **Bánh răng đồng hồ phát sáng** — các bánh răng khớp dần kèm tiếng tích tắc, cuối cùng cả hệ quay. 🔬👁 ⏱ 50s 🎯 `ONE GEAR AT A TIME` |
| **Ngày 16**          | **Cú Twist đảo trọng lực ở giây ~25** — bóng rơi gần chạm đáy thì trọng lực đảo, bay vút lên trần; thông báo `GRAVITY FLIPPED`. 🔬 ⏱ 50s 🎯 `DON'T BLINK`   | **"Moonlight Sonata" (chương 1) bóng chơi nhạc** (Beethoven, public domain), piano trầm. 👁✨ ⏱ 60s 🎯 `JUST LISTEN`                  |
| **Ngày 17**          | **Bóng trắng khổng lồ (giáp 100 mảnh) vs 100 chấm xanh** — `ARMOR 100 → 0`, mảnh giáp cuối cứng nhất. 🔬👁 ⏱ 60s 🎯 `1 vs 100`                              | **Dây đàn xoay vẽ trái tim (string art cardioid)** — thêm 200 sợi dây. ✨👁 ⏱ 50s 🎯 `WHAT ARE THE STRINGS DRAWING?`                  |
| **Ngày 18**          | **Tốc độ giảm dần đến khi đóng băng giữa không trung đúng giây ~55** — `SPEED 100% → 0%`, nhạc hạ cao độ theo. 🔬✨ ⏱ 55s 🎯 `EVERYTHING SLOWS DOWN`        | **Mưa ánh sáng (Neon Rain) kalimba** — mỗi giọt là một nốt pentatonic, dày dần rồi thưa. ✨👁 ⏱ 45s 🎯 `RAIN YOU CAN HEAR`            |
| **Ngày 19**          | **Chùm tia quét xóa gạch cùng màu** — lưới 12×20 gạch 5 màu, quét lần lượt từng màu, còn đúng 1 viên cuối. 👁 ⏱ 55s 🎯 `WHICH BRICK SURVIVES?`              | **Quả cầu pha lê 3D kinh tuyến xoay chậm** — kinh tuyến sáng dần. ✨👁 ⏱ 40s 🎯 `SLOW. SMOOTH. PERFECT.`                              |
| **Ngày 20**          | **Phễu tắc nghẽn: 5.000 bi chảy qua cổ phễu** — bi chảy, rồi hình thành "vòm" làm tắc. Có tắc không, tắc lúc nào? `FLOW RATE ↓`. 🔬 ⏱ 60s 🎯 `WILL IT JAM?` | **"Canon in D" Music box** (Pachelbel, public domain, seamless loop). 👁✨ ⏱ 60s 🎯 `WATCH UNTIL IT LOOPS`                            |
| **Ngày 21** _(hero)_ | **Cuộc đua 2 quy luật: Nhân bản đều vs Tăng kích thước** — ai lấp đầy khung trước, đảo chiều ≥ 2 lần. 🔬👁 ⏱ 55s 🎯 `COPY vs GROW`                          | **Hạt ánh sáng tụ thành hình ẩn (Mặt trăng khuyết)** — ambient cực trầm. ✨ ⏱ 45s 🎯 `WHAT IS IT FORMING?`                            |

### Tuần 4: Cao trào Giao thừa & Tổng kết Thương hiệu

| Ngày                 | Ca Sáng (Hóng kết quả)                                                                                                                                           | Ca Tối (Trầm lặng & Thôi miên)                                                                                                       |
| :------------------- | :--------------------------------------------------------------------------------------------------------------------------------------------------------------- | :----------------------------------------------------------------------------------------------------------------------------------- |
| **Ngày 22**          | **Núi cát: thêm từng hạt, khi nào sập?** — tuyết lở tự tổ chức, `GRAINS 0 → 3000`, lần sạt lớn ở cuối. 🔬👁 ⏱ 60s 🎯 `WHICH GRAIN TRIGGERS THE COLLAPSE?`        | **Pháo hoa vật lý (Slow-mo)** kèm tiếng chuông ngân — 5 quả leo thang, quả cuối nhiều tầng. 🔬✨ ⏱ 50s 🎯 `SLOW MOTION. BIG FINALE.` |
| **Ngày 23**          | **Lỗ đen hút 200 hạt theo quỹ đạo xoắn ốc** — `CONSUMED 0/200`, quỹ đạo thu hẹp dần. 🔬✨ ⏱ 55s 🎯 `NOTHING ESCAPES`                                             | **"Auld Lang Syne" bóng chơi nhạc** (public domain, vàng đồng - đen). 👁✨ ⏱ 55s 🎯 `ONE LAST SONG OF THE YEAR`                      |
| **Ngày 24**          | **Vượt 10 cánh cửa vòng tròn quay ngược chiều** — `DOOR 1/10`, bóng chờ đúng khe. 🔬👁 ⏱ 60s 🎯 `10 DOORS. 1 CHANCE.`                                            | **Con lắc kép (Double Pendulum)** vẽ quỹ đạo hỗn loạn, vệt 2 màu tích lũy. 🔬✨ ⏱ 60s 🎯 `ORDER FROM CHAOS?`                         |
| **Ngày 25**          | **Plinko kèo theo comment** — người xem chọn ô A/B/C ở bình luận, bóng rơi vào ô nào thì "người thắng" được ghim tên. 🔬 ⏱ 60s 🎯 `YOUR COMMENT PICKED THE SLOT` | **Hồ ánh sáng vô cực** trôi mượt như dải ngân hà, loop liền mạch. ✨👁 ⏱ 60s 🎯 `FALL INTO THE LIGHT`                                |
| **Ngày 26**          | **Phá số 2026 để lộ 2027 bên trong** — 2026 làm từ ~300 viên gạch, `REVEAL 0% → 100%`. 🔬👁✨ ⏱ 55s 🎯 `WHAT'S INSIDE 2026?`                                     | **"Dance of the Sugar Plum Fairy" (celesta)** (Tchaikovsky, public domain). ✨👁 ⏱ 50s 🎯 `MAGIC IN 50 SECONDS`                      |
| **Ngày 27**          | **Bức tường Domino ánh sáng xoắn ốc** — ~400 quân đổ lan từ ngoài vào tâm, tâm sáng lên. 🔬👁 ⏱ 60s 🎯 `ONE PUSH. 400 DOMINOES.`                                 | **1.500 hạt tụ thành chữ "2027"** — tụ từng chữ số. ✨ ⏱ 45s 🎯 `WHAT IS IT FORMING?`                                                |
| **Ngày 28** _(hero)_ | **Swarm War chốt năm: Team 2026 vs Team 2027** — giằng co sát nút, 2027 thắng ở khoảnh khắc cuối. 👁🔬 ⏱ 60s 🎯 `2026 vs 2027`                                   | **Đồng hồ cơ học phát sáng** — kim giây chạy đúng 60s về 12 giờ, tích tắc trầm. 🔬✨ ⏱ 60s 🎯 `WATCH IT HIT MIDNIGHT`                |
| **Ngày 29**          | **Perfect Fit: khối 3D xếp vào hộp** — `FIT 0% → 100%`, khối cuối vừa khít. 👁🔬 ⏱ 55s 🎯 `DOES THE LAST PIECE FIT?`                                             | **Tuyển tập 3 vòng lặp đẹp nhất tháng** — 3 đoạn × 20s cross-fade, piano liền mạch. 👁✨ ⏱ 60s 🎯 `THE 3 BEST LOOPS OF THE MONTH`    |
| **Ngày 30**          | **Stress Test: 300 quả bóng vào 1 vòng tròn** — `BALLS 0/300`, vòng đầy dần rồi nở ra/vỡ. 🔬👁 ⏱ 60s 🎯 `WHICH BALL BREAKS IT?`                                  | **Bình yên đầu năm:** 1 quả cầu sáng nảy cực chậm, tiếng chuông, outro dài. ✨👁 ⏱ 60s 🎯 `START THE YEAR SLOW`                      |

---

## 6. Quy chuẩn Caption, Pinned Comment & Hashtag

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
- **Bộ Hashtag cố định:** `#oddlysatisfying #physics #simulation #ambient #darkaesthetic #visualasmr #satisfyingvideo`
- **Hashtag theo nhãn (chọn 1–2):** 🔬 `#physicsexperiment #science` · 👁 `#satisfying #asmr` · ✨ `#magic #relaxing`
