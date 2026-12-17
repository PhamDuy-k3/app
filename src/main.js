import './style.css';
import { unlock, drop, boom } from './audio.js';

const GAP = 1.0;     // độ rộng khe (radian), to hơn thì rơi nhiều hơn
const SPIN = 0.014;  // tốc độ quay của khe
const GRAVITY = 0.13;
const LIMIT = 2000;  // đạt số này thì nổ

const canvas = document.getElementById('game');
const c = canvas.getContext('2d');
const ui = document.getElementById('ui');
const button = document.getElementById('start');
c.scale(2, 2);
document.querySelector('h1').textContent = 'Một hộp quà rơi ra, hai hộp quà trở lại.';
button.style.animation = 'none';

const X = 270, Y = 500, R = 240, T = Math.PI * 2;
const SHAPES = [4, 6, 3]; // 4: hộp quà, 6: bông tuyết, 3: cây thông
const SHAPE_NAMES = ['Hộp quà', 'Bông tuyết', 'Cây thông'];
const GIFT_STYLES = [
  { color: '#e63946', ribbon: '#ffd166' }, // hộp đỏ ruy băng vàng
  { color: '#2a9d8f', ribbon: '#ffd166' }, // hộp xanh ruy băng vàng
  { color: '#2d6a4f', ribbon: '#e63946' }, // hộp xanh thông ruy băng đỏ
  { color: '#f4c430', ribbon: '#d62828' }, // hộp vàng ruy băng đỏ
  { color: '#a8dadc', ribbon: '#e63946' }, // hộp xanh băng ruy băng đỏ
  { color: '#f1faee', ribbon: '#d62828' }, // hộp trắng ruy băng đỏ
];
const LIGHT_COLORS = ['#ffd166', '#ff595e', '#8ac926', '#4cc9f0'];
let round = 0;

// tuyết rơi nhẹ ở nền
const snow = Array.from({ length: 48 }, () => ({
  x: Math.random() * 540,
  y: Math.random() * 960,
  r: 1 + Math.random() * 2.2,
  vy: 0.35 + Math.random() * 0.75,
  phase: Math.random() * T,
}));

// hướng vuông góc với cạnh nằm ở góc a
function normalAngle(a, n) {
  if (!n) return a;
  const step = T / n;
  return Math.PI / 2 + Math.round((a - Math.PI / 2) / step) * step;
}
// khoảng cách từ tâm ra thành theo góc a
function edge(a, n) {
  if (!n) return R;
  return (R * Math.cos(Math.PI / n)) / Math.cos(a - normalAngle(a, n));
}

let balls, falling, running = false, blastAt = 0;
let gap = 0, santaAngle = -Math.PI / 2;

function makeBall() {
  const a = Math.random() * T;
  const style = GIFT_STYLES[Math.floor(Math.random() * GIFT_STYLES.length)];
  return {
    x: X + (Math.random() - 0.5) * 80,
    y: Y - 80 + (Math.random() - 0.5) * 60,
    vx: Math.cos(a) * 3,
    vy: Math.sin(a) * 3,
    color: style.color,
    ribbon: style.ribbon,
  };
}

function reset() {
  balls = [makeBall()];
  falling = [];
  blastAt = 0;
  gap = Math.PI;
}

function move(p, k) {
  p.vy += GRAVITY * k;
  p.x += p.vx * k;
  p.y += p.vy * k;
}

// bóng va vào nhau (chia lưới để vẫn mượt khi đông)
function collide(list, r) {
  const size = r * 2, grid = new Map();
  for (const p of list) {
    const gx = Math.floor(p.x / size), gy = Math.floor(p.y / size);
    for (let i = gx - 1; i <= gx + 1; i++) {
      for (let j = gy - 1; j <= gy + 1; j++) {
        for (const q of grid.get(i * 1000 + j) || []) {
          const dx = p.x - q.x, dy = p.y - q.y, d = Math.hypot(dx, dy);
          if (!d || d >= size) continue;
          const nx = dx / d, ny = dy / d, push = (size - d) / 2;
          p.x += nx * push; p.y += ny * push;
          q.x -= nx * push; q.y -= ny * push;
          const v = (p.vx - q.vx) * nx + (p.vy - q.vy) * ny;
          if (v < 0) {
            p.vx -= v * nx; p.vy -= v * ny;
            q.vx += v * nx; q.vy += v * ny;
          }
        }
      }
    }
    const key = gx * 1000 + gy;
    if (!grid.has(key)) grid.set(key, []);
    grid.get(key).push(p);
  }
}

function dot(p, r) {
  const s = r * 0.9;
  const rw = Math.max(0.9, r * 0.2);

  // thân hộp quà
  c.fillStyle = p.color;
  c.fillRect(p.x - s, p.y - s, s * 2, s * 2);

  // dây ruy băng chữ thập
  c.fillStyle = p.ribbon;
  c.fillRect(p.x - rw, p.y - s, rw * 2, s * 2);
  c.fillRect(p.x - s, p.y - rw, s * 2, rw * 2);

  // nơ nhỏ trên nắp hộp khi kích thước đủ lớn
  if (r > 5) {
    c.beginPath();
    c.arc(p.x - r * 0.28, p.y - s - r * 0.12, r * 0.22, 0, T);
    c.arc(p.x + r * 0.28, p.y - s - r * 0.12, r * 0.22, 0, T);
    c.fill();
  }
}

function drawSnow(k, now) {
  c.fillStyle = 'rgba(240, 248, 255, 0.55)';
  for (const s of snow) {
    s.y += s.vy * k;
    s.x += Math.sin(now * 0.001 + s.phase) * 0.25 * k;
    if (s.y > 965) { s.y = -5; s.x = Math.random() * 540; }
    if (s.x < 0) s.x += 540;
    if (s.x > 540) s.x -= 540;
    c.beginPath();
    c.arc(s.x, s.y, s.r, 0, T);
    c.fill();
  }
}

function drawStar(cx, cy, outerR, color) {
  const innerR = outerR * 0.45;
  c.fillStyle = color;
  c.beginPath();
  for (let i = 0; i < 10; i++) {
    const r = i % 2 === 0 ? outerR : innerR;
    const a = -Math.PI / 2 + (i * Math.PI) / 5;
    const px = cx + Math.cos(a) * r;
    const py = cy + Math.sin(a) * r;
    if (i === 0) c.moveTo(px, py);
    else c.lineTo(px, py);
  }
  c.closePath();
  c.fill();
}

function drawWreath(now, sides, t) {
  const steps = 180;
  const tracePath = () => {
    c.beginPath();
    for (let i = 0; i <= steps; i++) {
      const a = gap + GAP + ((T - GAP) * i) / steps;
      const d = edge(a, sides) + t * 200;
      const px = X + Math.cos(a) * d;
      const py = Y + Math.sin(a) * d;
      if (i === 0) c.moveTo(px, py);
      else c.lineTo(px, py);
    }
  };

  c.lineCap = 'round';
  c.lineJoin = 'round';

  // vòng lá thông đậm bên ngoài
  c.strokeStyle = '#133827';
  c.lineWidth = 16;
  tracePath();
  c.stroke();

  // lớp tán thông xanh sáng hơn ở giữa
  c.strokeStyle = '#235c43';
  c.lineWidth = 10;
  tracePath();
  c.stroke();

  // dải ruy băng đỏ xoắn kiểu kẹo gậy Giáng Sinh dọc theo tán thông
  c.save();
  c.setLineDash([12, 18]);
  c.strokeStyle = 'rgba(214, 40, 40, 0.85)';
  c.lineWidth = 4.5;
  tracePath();
  c.stroke();
  c.restore();

  // viền ánh kim vàng giúp mép va chạm sắc nét
  c.strokeStyle = 'rgba(255, 209, 102, 0.88)';
  c.lineWidth = 2.5;
  tracePath();
  c.stroke();

  // chùm quả tầm gửi đỏ và đèn Giáng Sinh tỏa sáng dọc theo viền
  const baseAlpha = Math.max(0, 1 - t);
  for (let i = 6; i < steps; i += 14) {
    const a = gap + GAP + ((T - GAP) * i) / steps;
    const d = edge(a, sides) + t * 200;
    const px = X + Math.cos(a) * d;
    const py = Y + Math.sin(a) * d;
    if ((i / 14) % 2 === 0) {
      // chùm 3 quả tầm gửi đỏ
      c.fillStyle = '#e63946';
      c.beginPath();
      c.arc(px - 2.2, py + 1.2, 2.2, 0, T);
      c.arc(px + 2.2, py + 1.2, 2.2, 0, T);
      c.arc(px, py - 2.1, 2.3, 0, T);
      c.fill();
    } else {
      const glow = 0.45 + 0.55 * Math.sin(now * 0.005 + i);
      const col = LIGHT_COLORS[(i >> 1) % LIGHT_COLORS.length];
      c.fillStyle = col;
      c.globalAlpha = baseAlpha * glow * 0.3;
      c.beginPath();
      c.arc(px, py, 6.5, 0, T);
      c.fill();
      c.globalAlpha = baseAlpha * glow;
      c.beginPath();
      c.arc(px, py, 2.8, 0, T);
      c.fill();
      c.globalAlpha = baseAlpha;
    }
  }

  // ngôi sao vàng trang trí ở các đỉnh góc của khung
  if (sides) {
    const step = T / sides;
    for (let i = 0; i < sides; i++) {
      const va = Math.PI / 2 + (i + 0.5) * step;
      if ((va - gap + T * 2) % T < GAP) continue;
      const vd = R + t * 200;
      const vx = X + Math.cos(va) * vd;
      const vy = Y + Math.sin(va) * vd;
      c.globalAlpha = baseAlpha * 0.35;
      c.fillStyle = '#ffd166';
      c.beginPath();
      c.arc(vx, vy, 11, 0, T);
      c.fill();
      c.globalAlpha = baseAlpha;
      drawStar(vx, vy, 7.5, '#ffd166');
    }
  }
}

function drawSantaAndReindeer(now, sides, t) {
  const ringPoint = (a) => {
    const overGap = (a - gap + T * 2) % T;
    const leap = overGap < GAP ? Math.sin((overGap / GAP) * Math.PI) * 14 : 0;
    const d = edge(a, sides) + 10 + leap + t * 200;
    return {
      x: X + Math.cos(a) * d,
      y: Y + Math.sin(a) * d,
      angle: normalAngle(a, sides) + Math.PI / 2,
    };
  };

  const deer = ringPoint(santaAngle);
  const santa = ringPoint((santaAngle - 0.16 + T) % T);

  // dây cương vàng nối từ tay ông già Noel tới chú tuần lộc
  c.strokeStyle = 'rgba(255, 209, 102, 0.85)';
  c.lineWidth = 1.4;
  c.beginPath();
  c.moveTo(
    santa.x + Math.sin(santa.angle) * 11,
    santa.y - Math.cos(santa.angle) * 11,
  );
  c.lineTo(
    deer.x + Math.sin(deer.angle) * 10,
    deer.y - Math.cos(deer.angle) * 10,
  );
  c.stroke();

  // ông già Noel trên xe trượt tuyết nhỏ
  c.save();
  c.translate(santa.x, santa.y);
  c.rotate(santa.angle);

  // thanh trượt vàng
  c.strokeStyle = '#ffd166';
  c.lineWidth = 2;
  c.lineCap = 'round';
  c.beginPath();
  c.moveTo(-13, -1);
  c.lineTo(11, -1);
  c.quadraticCurveTo(15, -1, 16, -5);
  c.stroke();

  // túi quà xanh phía sau xe
  c.fillStyle = '#2d6a4f';
  c.beginPath();
  c.arc(-7, -9, 5, 0, T);
  c.fill();

  // thân ông già Noel
  c.fillStyle = '#e63946';
  c.beginPath();
  c.arc(2, -10, 5.5, 0, T);
  c.fill();

  // đầu, râu trắng và mũ đỏ
  c.fillStyle = '#ffd6ba';
  c.beginPath();
  c.arc(3, -16, 3.6, 0, T);
  c.fill();
  c.fillStyle = '#ffffff';
  c.beginPath();
  c.arc(4.8, -14.5, 3, 0, T);
  c.fill();
  c.fillStyle = '#e63946';
  c.beginPath();
  c.moveTo(-1, -18);
  c.lineTo(6.5, -18);
  c.lineTo(-2, -23);
  c.closePath();
  c.fill();
  c.fillStyle = '#ffffff';
  c.beginPath();
  c.arc(-2.5, -23, 1.8, 0, T);
  c.fill();

  // thân xe trượt tuyết đỏ viền vàng
  c.fillStyle = '#c1121f';
  c.beginPath();
  c.moveTo(-12, -3);
  c.lineTo(11, -3);
  c.lineTo(13, -9);
  c.lineTo(-10, -8);
  c.closePath();
  c.fill();
  c.strokeStyle = '#ffd166';
  c.lineWidth = 1.2;
  c.stroke();
  c.restore();

  // chú tuần lộc Rudolph chạy phía trước
  c.save();
  c.translate(deer.x, deer.y);
  c.rotate(deer.angle);
  const stride = Math.sin(now * 0.01) * 4.5;
  const hop = -Math.abs(Math.cos(now * 0.01)) * 2;
  c.translate(0, hop);

  // 4 chân đang phi nước đại
  c.strokeStyle = '#7f4f24';
  c.lineWidth = 2.2;
  c.lineCap = 'round';
  c.beginPath();
  c.moveTo(-6, -6); c.lineTo(-7 - stride, 0);
  c.moveTo(-4, -6); c.lineTo(-3 - stride * 0.5, 0);
  c.moveTo(5, -6); c.lineTo(6 + stride, 0);
  c.moveTo(7, -6); c.lineTo(8 + stride * 0.5, 0);
  c.stroke();

  // đuôi nhỏ
  c.fillStyle = '#ede0d4';
  c.beginPath();
  c.arc(-10, -9, 2, 0, T);
  c.fill();

  // thân & cổ tuần lộc
  c.fillStyle = '#9c6644';
  c.beginPath();
  c.ellipse(0, -8, 9, 4.5, 0, 0, T);
  c.fill();
  c.beginPath();
  c.moveTo(5, -9);
  c.lineTo(10, -16);
  c.lineTo(13, -14);
  c.lineTo(8, -7);
  c.closePath();
  c.fill();

  // vòng cổ vàng
  c.strokeStyle = '#ffd166';
  c.lineWidth = 1.8;
  c.beginPath();
  c.moveTo(6.5, -9.5);
  c.lineTo(9.5, -7.5);
  c.stroke();

  // đầu tuần lộc
  c.fillStyle = '#9c6644';
  c.beginPath();
  c.ellipse(12, -16, 4.5, 3.2, 0.2, 0, T);
  c.fill();

  // gạc tuần lộc
  c.strokeStyle = '#ddb892';
  c.lineWidth = 1.6;
  c.beginPath();
  c.moveTo(10, -18.5);
  c.lineTo(8, -24);
  c.moveTo(9, -21.5);
  c.lineTo(12, -23.5);
  c.stroke();

  // mũi đỏ phát sáng của Rudolph
  c.fillStyle = 'rgba(255, 42, 42, 0.35)';
  c.beginPath();
  c.arc(16.5, -15.5, 4, 0, T);
  c.fill();
  c.fillStyle = '#ff2a2a';
  c.beginPath();
  c.arc(16.5, -15.5, 2, 0, T);
  c.fill();
  c.restore();
}

let prev = performance.now();
function frame(now) {
  const k = Math.min(3, (now - prev) / (1000 / 60));
  prev = now;
  gap = (gap + SPIN * k) % T; // khe luôn quay đều một chiều
  santaAngle = (santaAngle + 0.008 * k) % T;
  const r = Math.max(3.5, 11 - Math.log2(balls.length + falling.length) * 0.8);

  c.fillStyle = 'rgba(7, 16, 24, 0.45)';
  c.fillRect(0, 0, 540, 960);
  drawSnow(k, now);

  if (running && !blastAt && balls.length >= LIMIT) {
    blastAt = now;
    boom();
    for (const p of balls) {
      const a = Math.atan2(p.y - Y, p.x - X) + (Math.random() - 0.5) * 0.4;
      const v = 3 + Math.random() * 9;
      p.vx = Math.cos(a) * v;
      p.vy = Math.sin(a) * v;
    }
    falling.push(...balls);
    balls = [];
  }
  if (running) collide(balls, r);

  const inside = [];
  let born = 0;
  for (const p of balls) {
    if (running) move(p, k);
    const dx = p.x - X, dy = p.y - Y, angle = Math.atan2(dy, dx);
    const sides = SHAPES[round % SHAPES.length];
    const face = normalAngle(angle, sides);
    const nx = Math.cos(face), ny = Math.sin(face);
    const wall = (sides ? R * Math.cos(Math.PI / sides) : R) - r;
    const out = dx * nx + dy * ny - wall;
    if (out > 0) {
      if ((angle - gap + T * 2) % T < GAP) {
        falling.push(p);   // rơi ra: quả này đi, 2 quả mới vào
        born += 2;
        drop();
        continue;
      }
      const v = p.vx * nx + p.vy * ny;
      if (v > 0) { p.vx -= 2 * v * nx; p.vy -= 2 * v * ny; }
      p.x -= nx * out;
      p.y -= ny * out;
      // nảy lệch ngẫu nhiên một chút, giữ lực trong khoảng 6 đến 9
      const a = Math.atan2(p.vy, p.vx) + (Math.random() - 0.5) * 0.3;
      const s = Math.min(9, Math.max(6, Math.hypot(p.vx, p.vy) * (0.96 + Math.random() * 0.08)));
      p.vx = Math.cos(a) * s;
      p.vy = Math.sin(a) * s;
    }
    inside.push(p);
    dot(p, r);
  }
  for (let i = 0; i < born; i++) inside.push(makeBall());
  balls = inside;

  falling = falling.filter((p) => {
    move(p, k);
    dot(p, r);
    return p.y < 980 && p.x > -20 && p.x < 560;
  });

  // khi nổ, vòng giãn ra và mờ dần
  const t = blastAt ? (now - blastAt) / 1000 : 0;
  c.globalAlpha = Math.max(0, 1 - t);
  const sides = SHAPES[round % SHAPES.length];
  drawWreath(now, sides, t);
  drawSantaAndReindeer(now, sides, t);
  c.globalAlpha = 1;

  c.textAlign = 'center';
  c.fillStyle = 'rgba(255, 209, 102, 0.78)';
  c.font = '600 16px system-ui';
  c.fillText(SHAPE_NAMES[round % SHAPE_NAMES.length].toUpperCase(), X, 118);
  c.fillStyle = 'rgba(255, 248, 231, 0.94)';
  c.font = '300 64px system-ui';
  c.fillText(blastAt ? LIMIT + '+' : balls.length, X, 180);
  if (blastAt && now - blastAt > 5000) { round++; reset(); }

  requestAnimationFrame(frame);
}

button.addEventListener('click', (e) => {
  e.stopPropagation();
  unlock();
  reset();
  running = true;
  button.textContent = 'Chạy lại';
  ui.classList.remove('intro');
  ui.classList.add('hide');
});

let hideTimer;
canvas.addEventListener('click', () => {
  ui.classList.remove('hide');
  clearTimeout(hideTimer);
  hideTimer = setTimeout(() => running && ui.classList.add('hide'), 2500);
});

reset();
requestAnimationFrame(frame);