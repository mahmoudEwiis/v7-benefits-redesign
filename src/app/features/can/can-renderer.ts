/**
 * Real cylindrical rotation for the official V7 can photos.
 *
 * The product shots are front views of a cylinder, so at load time we
 * "unwrap" the visible arc into a flat label strip and, every frame, project
 * that strip back onto the cylinder for the current rotation angle.
 *
 *  - Horizontal: screen column x shows strip column (asin((x − cx) / r) + spin) · r.
 *  - Vertical: rings of the can (cap, label edges, base) are ellipses in the
 *    photo. A point at height h on the can appears at y = h·(1 + S·cosφ) + C0·cosφ,
 *    an affine map per column, so the unwrap removes it and the draw re-applies
 *    it for the new angle. This keeps the cap and base round while turning.
 *  - Lighting: the photo's baked studio lighting is normalised per column so the
 *    label is evenly lit while it travels; a fixed highlight is painted on top.
 *  - The photo only shows the front, so the strip holds two faces whose joins
 *    are crossfaded using the extra content beyond the usable arc.
 *
 * Per frame this is ~240 one-pixel drawImage calls on a 400×640 canvas.
 */

const W = 400;
const H = 640;
const CX = 198.5;
const R = 118.5;

/** Ellipse depth of the can's rings: -24px at the cap (y=25) → +35px at the base (y=617). */
const Y_TOP = 25;
const K_TOP = -24;
const Y_BOTTOM = 617;
const K_BOTTOM = 35;
const S = (K_BOTTOM - K_TOP) / (Y_BOTTOM - Y_TOP);
const C0 = K_TOP - S * Y_TOP;

/** Usable half-angle of each face and the crossfade overlap at the joins. */
const HALF_ARC = (70 * Math.PI) / 180;
const OVERLAP = (12 * Math.PI) / 180;

const ARC_W = Math.round(R * 2 * HALF_ARC);
const STRIP_W = ARC_W * 2;
const OVERLAP_W = Math.round(R * OVERLAP);

/** Rotation (radians) after which the strip repeats. */
export const SPIN_PERIOD = STRIP_W / R;
export const CAN_CANVAS = { width: W, height: H } as const;

export interface CanTexture {
  photo: HTMLImageElement;
  strip: HTMLCanvasElement;
}

const cache = new Map<string, Promise<CanTexture>>();

/** Load (once) and unwrap a can photo. Photos must be same-origin (public/assets). */
export function loadCanTexture(url: string): Promise<CanTexture> {
  let pending = cache.get(url);
  if (!pending) {
    pending = (async () => {
      const photo = new Image();
      photo.decoding = 'async';
      photo.src = url;
      await photo.decode();
      return { photo, strip: unwrap(photo) };
    })();
    pending.catch(() => cache.delete(url));
    cache.set(url, pending);
  }
  return pending;
}

function unwrap(photo: HTMLImageElement): HTMLCanvasElement {
  const read = document.createElement('canvas');
  read.width = W;
  read.height = H;
  const readCtx = read.getContext('2d', { willReadFrequently: true })!;
  readCtx.drawImage(photo, 0, 0, W, H);
  const src = readCtx.getImageData(0, 0, W, H).data;

  const strip = document.createElement('canvas');
  strip.width = STRIP_W;
  strip.height = H;
  const stripCtx = strip.getContext('2d')!;
  const out = stripCtx.createImageData(STRIP_W, H);
  const dst = out.data;

  const colA = new Float32Array(H * 4);
  const colB = new Float32Array(H * 4);
  const lum: number[] = [];

  /** Sample the photo column at angle φ into `col`, flattened and light-normalised. */
  const sample = (phi: number, col: Float32Array) => {
    const c = Math.cos(phi);
    const sx = Math.min(W - 1, Math.max(0, Math.round(CX + R * Math.sin(phi) - 0.5)));
    for (let h = 0; h < H; h++) {
      const ys = Math.round(h * (1 + S * c) + C0 * c);
      const o = h * 4;
      if (ys < 0 || ys >= H) {
        col[o] = col[o + 1] = col[o + 2] = col[o + 3] = 0;
        continue;
      }
      const i = (ys * W + sx) * 4;
      col[o] = src[i];
      col[o + 1] = src[i + 1];
      col[o + 2] = src[i + 2];
      col[o + 3] = src[i + 3];
    }
    lum.length = 0;
    for (let h = 60; h < 560; h++) {
      const o = h * 4;
      if (col[o + 3] > 200) lum.push((col[o] + col[o + 1] + col[o + 2]) / 3);
    }
    if (!lum.length) return;
    lum.sort((a, b) => a - b);
    const gain = 245 / Math.max(1, lum[Math.floor(0.96 * (lum.length - 1))]);
    for (let h = 0; h < H; h++) {
      const o = h * 4;
      col[o] *= gain;
      col[o + 1] *= gain;
      col[o + 2] *= gain;
    }
  };

  const write = (x: number, col: Float32Array) => {
    for (let h = 0; h < H; h++) {
      const o = h * 4;
      const i = (h * STRIP_W + x) * 4;
      dst[i] = col[o];
      dst[i + 1] = col[o + 1];
      dst[i + 2] = col[o + 2];
      dst[i + 3] = col[o + 3];
    }
  };

  for (let face = 0; face < 2; face++) {
    for (let u = 0; u < ARC_W; u++) {
      sample(-HALF_ARC + ((u + 0.5) / ARC_W) * 2 * HALF_ARC, colA);
      write(face * ARC_W + u, colA);
    }
  }

  // Crossfade each join, continuing the previous face past its end and the
  // next face before its start.
  for (let face = 0; face < 2; face++) {
    const join = (face + 1) * ARC_W;
    for (let k = -OVERLAP_W; k < OVERLAP_W; k++) {
      let w = (k + OVERLAP_W + 0.5) / (2 * OVERLAP_W);
      w = w * w * (3 - 2 * w);
      sample(HALF_ARC + (k + 0.5) / R, colA);
      sample(-HALF_ARC + (k + 0.5) / R, colB);
      for (let j = 0; j < colA.length; j++) colA[j] = colA[j] * (1 - w) + colB[j] * w;
      write((((join + k) % STRIP_W) + STRIP_W) % STRIP_W, colA);
    }
  }

  stripCtx.putImageData(out, 0, 0);
  return strip;
}

const shadeCache = new WeakMap<CanvasRenderingContext2D, CanvasGradient>();

function shade(ctx: CanvasRenderingContext2D): CanvasGradient {
  let g = shadeCache.get(ctx);
  if (!g) {
    g = ctx.createLinearGradient(CX - R, 0, CX + R, 0);
    g.addColorStop(0, 'rgba(0,0,0,.34)');
    g.addColorStop(0.14, 'rgba(0,0,0,.04)');
    g.addColorStop(0.3, 'rgba(255,255,255,.2)');
    g.addColorStop(0.42, 'rgba(255,255,255,0)');
    g.addColorStop(0.8, 'rgba(0,0,0,.05)');
    g.addColorStop(1, 'rgba(0,0,0,.36)');
    shadeCache.set(ctx, g);
  }
  return g;
}

/** Paint the can rotated by `spin` radians. */
export function drawCan(ctx: CanvasRenderingContext2D, texture: CanTexture, spin: number): void {
  const { photo, strip } = texture;
  ctx.globalCompositeOperation = 'source-over';
  ctx.clearRect(0, 0, W, H);

  for (let x = Math.floor(CX - R); x < Math.ceil(CX + R); x++) {
    const s = Math.max(-1, Math.min(1, (x + 0.5 - CX) / R));
    const theta = Math.asin(s);
    const c = Math.cos(theta);
    // + ARC_W / 2 so that spin = 0 faces the center of the front label.
    let u = ((theta + spin) * R + ARC_W / 2) % STRIP_W;
    if (u < 0) u += STRIP_W;
    ctx.drawImage(strip, Math.floor(u), 0, 1, H, x, C0 * c, 1, H * (1 + S * c));
  }
  // Clip to the real can silhouette, then add fixed studio lighting.
  ctx.globalCompositeOperation = 'destination-in';
  ctx.drawImage(photo, 0, 0);
  ctx.globalCompositeOperation = 'source-atop';
  ctx.fillStyle = shade(ctx);
  ctx.fillRect(0, 0, W, H);
  ctx.globalCompositeOperation = 'source-over';
}
