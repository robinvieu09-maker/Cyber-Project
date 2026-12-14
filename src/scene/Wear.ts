import { CanvasTexture, RepeatWrapping } from "three";
// Fine abrasion and scattered grooves in the coating of the machinery.
const canvas = document.createElement("canvas");
canvas.width = canvas.height = 512;
const ctx = canvas.getContext("2d")!;
ctx.fillStyle = "#dedede";
ctx.fillRect(0, 0, 512, 512);
for (let i = 0; i < 27000; i++) {
  const x = Math.random() * 512,
    y = Math.random() * 512;
  ctx.fillStyle = i % 2 ? "#ffffff98" : "#35353568";
  ctx.fillRect(x, y, Math.random() * 3, Math.random() * 3);
  if (i % 27 === 0) {
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.lineTo(x + Math.random() * 28, y + Math.random() * 12);
    ctx.strokeStyle = i % 3 ? "#13131372" : "#ffffffae";
    ctx.stroke();
  }
}
export const wear = new CanvasTexture(canvas);
wear.wrapS = wear.wrapT = RepeatWrapping;
wear.anisotropy = 4;
