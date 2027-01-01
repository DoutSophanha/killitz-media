// Small drawing tools every film uses. Nothing here remembers anything: the same time always gives the same picture.

export const clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
export const mix = (a, b, k) => a + (b - a) * k;
/** How far `t` is between `a` and `b`, from 0 to 1. */
export const span = (t, a, b) => clamp((t - a) / (b - a));
/** A random-looking number from 0 to 1 that is always the same for the same `n`. */
export const rand = (n) => {
  const x = Math.sin(n * 127.1 + 311.7) * 43758.5453;
  return x - Math.floor(x);
};

export const ease = {
  /** Fast start, very soft landing. The default for things that arrive. */
  out: (x) => (x >= 1 ? 1 : 1 - 2 ** (-10 * x)),
  soft: (x) => 1 - (1 - x) ** 3,
  in: (x) => x ** 4,
  inOut: (x) => (x < 0.5 ? 8 * x ** 4 : 1 - (-2 * x + 2) ** 4 / 2),
  /** Goes a little too far and comes back. For small pops. */
  back: (x) => 1 + 2.4 * (x - 1) ** 3 + 1.4 * (x - 1) ** 2,
};
/** `ease(span(t, a, b))` in one call. */
export const move = (t, a, b, e = ease.out) => e(span(t, a, b));
/** A spring that starts at `at` and ends at 1. */
export const spring = (t, at, speed = 9, bounce = 0.35) => {
  const x = t - at;
  return x <= 0 ? 0 : 1 - Math.exp(-speed * (1 - bounce) * x) * Math.cos(speed * 1.6 * bounce * 2 * x);
};

export const font = (ctx, size, weight = 600, family = "Geist", track = -0.035) => {
  ctx.font = `${weight} ${size}px ${family}`;
  ctx.letterSpacing = `${(track * size).toFixed(2)}px`;
};

/** A filled rectangle with round corners. */
export const box = (ctx, x, y, w, h, r, fill) => {
  ctx.beginPath();
  ctx.roundRect(x, y, w, h, r);
  if (fill) {
    ctx.fillStyle = fill;
    ctx.fill();
  }
};
export const dot = (ctx, x, y, r, fill) => {
  ctx.beginPath();
  ctx.arc(x, y, Math.max(0, r), 0, 7);
  ctx.fillStyle = fill;
  ctx.fill();
};

/**
 * A caption. Words rise into place one after another, and leave upward together.
 * Lines are separated by "\n". A word between *stars* gets the accent color.
 */
export const words = (ctx, t, text, o) => {
  const { x, y, size, at, out = 99, color = "#fff", accent = color, align = "center", weight = 600, family = "Geist", track = -0.035, lead = 1.08, gap = 0.075, speed = 0.5 } = o;
  if (t < at || t > out + 0.25) return;
  const leave = move(t, out, out + 0.25, ease.in);
  const lines = text.split("\n");
  ctx.save();
  font(ctx, size, weight, family, track);
  ctx.textBaseline = "alphabetic";
  ctx.textAlign = "left";
  let n = 0;
  lines.forEach((line, row) => {
    const list = line.split(" ").map((w) => ({ hot: /\*/.test(w), word: w.replaceAll("*", "") }));
    const space = size * 0.235;
    const widths = list.map((w) => ctx.measureText(w.word).width);
    const total = widths.reduce((a, b) => a + b, 0) + space * (list.length - 1);
    let left = align === "center" ? x - total / 2 : align === "right" ? x - total : x;
    const base = y + row * size * lead;
    list.forEach((w, i) => {
      const k = move(t, at + n * gap, at + n * gap + speed);
      n++;
      if (k > 0) {
        const blur = (1 - k) * size * 0.1 + leave * size * 0.08;
        ctx.filter = blur > 0.4 ? `blur(${blur.toFixed(1)}px)` : "none";
        ctx.globalAlpha = clamp(k * 1.6) * (1 - leave);
        ctx.fillStyle = w.hot ? accent : color;
        ctx.fillText(w.word, left, base + (1 - k) * size * 0.45 - leave * size * 0.4);
      }
      left += widths[i] + space;
    });
  });
  ctx.restore();
};

/** Text that fits a width exactly. Returns the size it used. */
export const fit = (ctx, text, width, weight = 700, family = "Geist", track = -0.045) => {
  font(ctx, 100, weight, family, track);
  const m = ctx.measureText(text);
  return (100 * width) / (m.actualBoundingBoxRight + m.actualBoundingBoxLeft);
};

let shapes;
export const loadBrand = async () => (shapes ??= await (await fetch("/kit/assets/brand.json")).json());
/** The Killitz logo, centered on x, y. */
export const mark = (ctx, x, y, size, color, heavy = size < 120) => {
  ctx.save();
  ctx.translate(x - size / 2, y - size / 2);
  ctx.scale(size / 760, size / 760);
  ctx.translate(-220, -220);
  ctx.fillStyle = color;
  ctx.fill(new Path2D(heavy ? shapes.small : shapes.mark));
  ctx.restore();
};
/** The logo with "Killitz Media" next to it, centered on x, y. `h` is the height of the logo. */
export const lockup = (ctx, x, y, h, color, second = color) => {
  const k = (h * 0.1) / 108, gap = h * 0.185, space = 190 * k;
  const w = h + gap + shapes.killitz.width * k + space + shapes.media.width * k;
  mark(ctx, x - w / 2 + h / 2, y, h, color, true);
  ctx.save();
  ctx.translate(x - w / 2 + h + gap, y + h * 0.329);
  ctx.scale(k, k);
  ctx.fillStyle = color;
  ctx.fill(new Path2D(shapes.killitz.d));
  ctx.translate(shapes.killitz.width + 190, 0);
  ctx.fillStyle = second;
  ctx.fill(new Path2D(shapes.media.d));
  ctx.restore();
};
/** The Killitz Media logo at the end of every sample. Big enough to read on a phone. */
export const signoff = (ctx, env, t, at, color) => {
  const k = move(t, at, at + 0.7);
  if (!k) return;
  ctx.save();
  ctx.globalAlpha = k;
  lockup(ctx, env.W / 2, (env.tall ? 1500 : env.H - 66) + (1 - k) * 14, env.tall ? 84 : 58, color);
  ctx.restore();
};
