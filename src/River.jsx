import { useEffect, useRef } from "react";

// Only repaint the water, using the island artwork's 800 × 400 coordinates.
function drawWater(ctx, seconds) {
  ctx.clearRect(350, 220, 110, 180);
  ctx.save();
  ctx.beginPath();
  ctx.moveTo(393, 244);
  ctx.quadraticCurveTo(418, 222, 451, 242);
  ctx.lineTo(414, 273);
  ctx.lineTo(374, 273);
  ctx.closePath();
  ctx.clip();
  ctx.strokeStyle = "#d8ffff";
  ctx.lineCap = "round";
  for (let i = 0; i < 30; i++) {
    const t = (seconds * (.48 + .035 * (i % 5)) + i * .618) % 1;
    const x = 423 - 30 * t + 17 * Math.sin(i * 28 + t * 2);
    const y = 233 + t * 40;
    ctx.globalAlpha = Math.sin(t * Math.PI) * (.18 + .12 * Math.sin(i + seconds * 5));
    ctx.lineWidth = .55 + .22 * (i % 4);
    ctx.beginPath();
    ctx.moveTo(x - 3, y);
    ctx.quadraticCurveTo(x, y + 1.4, x + 2 + i % 5, y);
    ctx.stroke();
  }
  ctx.restore();

  // The current stretches into fine strands as it accelerates over the edge.
  for (let i = 0; i < 56; i++) {
    const t = (seconds * (1.02 + .08 * (i % 6)) + i * .618) % 1;
    const y = 272 + 119 * t * (.38 + .62 * t);
    const x = 394 + ((i * 13) % 37 - 18) * (1 - .15 * t) + Math.sin(seconds * 4 + i);
    const length = (3 + i % 9) * (.5 + 2 * t);
    ctx.globalAlpha = (.18 + .12 * Math.cos(i * 7)) * Math.min(1, t * 12, (1 - t) * 4);
    ctx.fillStyle = i % 3 ? "#e7ffff" : "#36cddf";
    ctx.fillRect(x, y, .7 + (i % 4) * .38, length);
  }
  ctx.fillStyle = "white";
  for (let i = 0; i < 32; i++) {
    const t = (seconds * 1.55 + i * .618) % 1;
    const x = 394 + Math.sin(i * 17) * (11 + 21 * t);
    const y = 382 - (9 + i % 15) * Math.sin(Math.PI * t) + t * 15;
    ctx.globalAlpha = .63 * Math.sin(Math.PI * t);
    ctx.beginPath();
    ctx.arc(x, y, .5 + t, 0, 2 * Math.PI);
    ctx.fill();
  }
}

export function River({ paused }) {
  const canvas = useRef(null);
  const time = useRef(0);
  useEffect(() => {
    if (paused) return;
    const ctx = canvas.current.getContext("2d");
    ctx.setTransform(3, 0, 0, 3, -350 * 3, -220 * 3);
    let frame;
    let last = performance.now();
    function paint(now) {
      if (now - last >= 30) {
        time.current += Math.min(70, now - last) / 1000;
        last = now;
        drawWater(ctx, time.current);
      }
      frame = requestAnimationFrame(paint);
    }
    frame = requestAnimationFrame(paint);
    return () => cancelAnimationFrame(frame);
  }, [paused]);
  return <canvas className="river" ref={canvas} aria-hidden="true" width="330" height="540" />;
}
