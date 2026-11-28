/**
 * Real cylindrical rotation for the official V7 can photos.
 *
 * The product shots are front views of a cylinder. At load time we "unwrap"
 * the visible arc of the label into a flat strip (inverse projection: column
 * u on the strip ↔ angle φ ↔ photo column cx + r·sin φ). Each frame we
 * re-project that strip onto the cylinder for the current rotation angle:
 * screen column x shows strip column (asin((x - cx) / r) + spin) · r.
 *
 * That is ~240 one-pixel drawImage calls on a 400×640 canvas per frame, which
 * is GPU-accelerated and far lighter than a 3D engine or a video sequence.
 */

/** Geometry of the brand's 400×640 product cut-outs. */
const W = 400;
const H = 640;
const CX = 198.5;
const R = 118.5;
/** Rows below this are the metal base, which is rotationally symmetric. */
const BASE_Y = 566;
/** Usable half-angle of the front photo (edges are too foreshortened). */
const HALF_ARC = (74 * Math.PI) / 180;

const ARC_W = Math.round(R * 2 * HALF_ARC);
/** Two label faces side by side. */
const STRIP_W = ARC_W * 2;
/** Rotation (radians) after which the strip repeats. */
export const SPIN_PERIOD = STRIP_W / R;

export const CAN_CANVAS = { width: W, height: H } as const;

export interface CanTexture {
  photo: HTMLImageElement;
  strip: HTMLCanvasElement;
}

const cache = new Map<string, Promise<CanTexture>>();

/** Load (once) and unwrap a can photo. Cross-origin images are fine: we never read pixels back. */
export function loadCanTexture(url: string): Promise<CanTexture> {
  let pending = cache.get(url);
  if (!pending) {
    pending = (async () => {
      const photo = new Image();
      photo.decoding = 'async';
      photo.src = url;
      await photo.decode();

      const strip = document.createElement('canvas');
      strip.width = STRIP_W;
      strip.height = BASE_Y;
      const ctx = strip.getContext('2d')!;
      for (let face = 0; face < 2; face++) {
        for (let u = 0; u < ARC_W; u++) {
          const phi = -HALF_ARC + ((u + 0.5) / ARC_W) * 2 * HALF_ARC;
          const sx = CX + R * Math.sin(phi);
          ctx.drawImage(photo, sx - 0.5, 0, 1, BASE_Y, face * ARC_W + u, 0, 1, BASE_Y);
        }
      }
      return { photo, strip };
    })();
    pending.catch(() => cache.delete(url));
    cache.set(url, pending);
  }
  return pending;
}

const shadeCache = new WeakMap<CanvasRenderingContext2D, CanvasGradient>();

function shade(ctx: CanvasRenderingContext2D): CanvasGradient {
  let g = shadeCache.get(ctx);
  if (!g) {
    g = ctx.createLinearGradient(CX - R, 0, CX + R, 0);
    g.addColorStop(0, 'rgba(0,0,0,.3)');
    g.addColorStop(0.12, 'rgba(0,0,0,0)');
    g.addColorStop(0.28, 'rgba(255,255,255,.22)');
    g.addColorStop(0.42, 'rgba(255,255,255,0)');
    g.addColorStop(0.85, 'rgba(0,0,0,.06)');
    g.addColorStop(1, 'rgba(0,0,0,.35)');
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
    // + ARC_W / 2 so that spin = 0 faces the center of the front label.
    let u = ((Math.asin(s) + spin) * R + ARC_W / 2) % STRIP_W;
    if (u < 0) u += STRIP_W;
    ctx.drawImage(strip, u, 0, 1, BASE_Y, x, 0, 1, BASE_Y);
  }
  // Static metal base, then clip everything to the real can silhouette.
  ctx.drawImage(photo, 0, BASE_Y, W, H - BASE_Y, 0, BASE_Y, W, H - BASE_Y);
  ctx.globalCompositeOperation = 'destination-in';
  ctx.drawImage(photo, 0, 0);
  // Fixed studio lighting so the highlight stays put while the label turns.
  ctx.globalCompositeOperation = 'source-atop';
  ctx.fillStyle = shade(ctx);
  ctx.fillRect(0, 0, W, H);
  ctx.globalCompositeOperation = 'source-over';
}

/** Fallback before the strip is ready: the untouched product photo. */
export function drawPhoto(ctx: CanvasRenderingContext2D, photo: HTMLImageElement): void {
  ctx.clearRect(0, 0, W, H);
  ctx.drawImage(photo, 0, 0, W, H);
}
