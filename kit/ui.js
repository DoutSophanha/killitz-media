// Parts of an interface, drawn by hand: cards, text, a cursor, a tick, a face. For ads about software.
import { box, clamp, dot, font, mix, span } from "./util.js";

/** Draws `f` in its own place: moved to x, y, then scaled and turned. */
export const at = (ctx, x, y, scale, f, { turn = 0, alpha = 1 } = {}) => {
  if (scale <= 0 || alpha <= 0) return;
  ctx.save();
  ctx.translate(x, y);
  if (turn) ctx.rotate(turn);
  ctx.scale(scale, scale);
  ctx.globalAlpha *= clamp(alpha);
  f();
  ctx.restore();
};
/** A card with a soft shadow. x, y is its middle. */
export const panel = (ctx, x, y, w, h, r, fill, { blur = 50, drop = 22, shade = "rgba(20,16,40,.16)" } = {}) => {
  ctx.save();
  ctx.shadowColor = shade;
  ctx.shadowBlur = blur;
  ctx.shadowOffsetY = drop;
  box(ctx, x - w / 2, y - h / 2, w, h, r, fill);
  ctx.restore();
};
export const label = (ctx, text, x, y, size, color, { weight = 600, align = "left", family = "Geist", track = family === "Geist" ? -0.03 : 0 } = {}) => {
  font(ctx, size, weight, family, track);
  ctx.textAlign = align;
  ctx.textBaseline = "alphabetic";
  ctx.fillStyle = color;
  ctx.fillText(text, x, y);
};
/** The part of a text that is already typed at time `t`. */
export const typed = (text, t, from, speed = 16) => text.slice(0, Math.max(0, Math.floor((t - from) * speed)));
const ARROW = "M0 0L0 46L12 35L20.5 54L30 50L21.5 31.5L38 31Z";
export const cursor = (ctx, x, y, size, fill = "#15131a", edge = "#fff") => at(ctx, x, y, size, () => {
  const p = new Path2D(ARROW);
  ctx.shadowColor = "rgba(0,0,0,.3)";
  ctx.shadowBlur = 20;
  ctx.shadowOffsetY = 8;
  ctx.fillStyle = fill;
  ctx.fill(p);
  ctx.shadowColor = "transparent";
  ctx.strokeStyle = edge;
  ctx.lineWidth = 3.4;
  ctx.lineJoin = "round";
  ctx.stroke(p);
});
/** A tick that draws itself while k goes from 0 to 1. */
export const tick = (ctx, x, y, size, color, k = 1, width = size * 0.17) => {
  if (k <= 0) return;
  ctx.strokeStyle = color;
  ctx.lineWidth = width;
  ctx.lineCap = ctx.lineJoin = "round";
  const a = span(k, 0, 0.4), b = span(k, 0.4, 1), p = [[-0.36, 0.02], [-0.1, 0.28], [0.38, -0.27]].map(([u, v]) => [x + u * size, y + v * size]);
  ctx.beginPath();
  ctx.moveTo(...p[0]);
  ctx.lineTo(mix(p[0][0], p[1][0], a), mix(p[0][1], p[1][1], a));
  if (b) ctx.lineTo(mix(p[1][0], p[2][0], b), mix(p[1][1], p[2][1], b));
  ctx.stroke();
};
/** A small round portrait. */
export const face = (ctx, x, y, r, { back = "#ffd9c2", skin = "#b97a56", hair = "#2a1b18", shirt = "#3b5bff", long = false } = {}) => {
  ctx.save();
  ctx.beginPath();
  ctx.arc(x, y, r, 0, 7);
  ctx.clip();
  ctx.fillStyle = back;
  ctx.fillRect(x - r, y - r, r * 2, r * 2);
  if (long) box(ctx, x - r * 0.52, y - r * 0.5, r * 1.04, r * 1.1, r * 0.4, hair);
  ctx.beginPath();
  ctx.ellipse(x, y + r * 1.05, r * 0.78, r * 0.6, 0, 0, 7);
  ctx.fillStyle = shirt;
  ctx.fill();
  box(ctx, x - r * 0.15, y + r * 0.2, r * 0.3, r * 0.4, r * 0.1, skin);
  dot(ctx, x, y - r * 0.06, r * 0.4, skin);
  ctx.beginPath();
  ctx.arc(x, y - r * 0.14, r * 0.43, Math.PI * 1.02, Math.PI * 1.98);
  ctx.fillStyle = hair;
  ctx.fill();
  ctx.restore();
};
/** A point on a soft curve between two points, like a hanging cable. k is from 0 to 1. */
export const wire = (a, b, k, bend = Math.max(90, Math.abs(b[0] - a[0]) * 0.5), sag = 0) => {
  const q = 1 - k, f = (i, c1, c2) => q ** 3 * a[i] + 3 * q * q * k * c1 + 3 * q * k * k * c2 + k ** 3 * b[i];
  return [f(0, a[0] + bend, b[0] - bend), f(1, a[1] + sag, b[1] + sag)];
};
