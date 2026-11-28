/** Pose of the can relative to the viewport. */
export interface CanPose {
  /** Horizontal center, as a fraction of viewport width (0 = left). */
  x: number;
  /** Vertical center, as a fraction of viewport height (0 = top). */
  y: number;
  scale: number;
  /** Z rotation in degrees. */
  rot: number;
  opacity: number;
}

export interface CanStop {
  /** Scroll offset (px) at which this pose is fully reached. */
  at: number;
  pose: CanPose;
  flavor?: string;
}

const MOBILE_QUERY = '(max-width: 860px)';

/** Fraction of the viewport ahead of the scroll position at which a flavor swaps. */
export const LOOK_AHEAD = 0.35;

const num = (value: string | undefined, fallback: number) => {
  const n = value === undefined ? NaN : Number(value);
  return Number.isFinite(n) ? n : fallback;
};

/**
 * Reads choreography from the DOM. Any element can declare a stop:
 *
 *   <section data-can-stop data-can-x="0.3" data-can-y="0.5" data-can-scale="1"
 *            data-can-rot="-8" data-can-opacity="1" data-can-flavor="blueberry"
 *            data-can-mx="0.5" ...>            (m-prefixed = mobile overrides)
 *
 * Layout is read once here (on load/resize), never inside the scroll frame.
 */
export function readStops(root: ParentNode = document): CanStop[] {
  const mobile = typeof matchMedia === 'function' && matchMedia(MOBILE_QUERY).matches;
  // Poses are authored for the Arabic (RTL) layout; mirror them for LTR so the
  // can always sits opposite the copy.
  const ltr = document.documentElement.dir === 'ltr';
  const mirrorX = (x: number) => (ltr ? 1 - x : x);
  const mirrorRot = (r: number) => (ltr ? -r : r);
  const vh = innerHeight;
  const maxScroll = Math.max(0, document.documentElement.scrollHeight - vh);
  const pick = (d: DOMStringMap, key: string) =>
    (mobile ? d[`canM${key}`] : undefined) ?? d[`can${key[0].toUpperCase()}${key.slice(1)}`];

  return Array.from(root.querySelectorAll<HTMLElement>('[data-can-stop]'))
    .map((el) => {
      const d = el.dataset;
      const top = el.getBoundingClientRect().top + scrollY;
      const offset = num(d['canOffset'], 0) * vh;
      return {
        at: Math.min(maxScroll, Math.max(0, top - offset)),
        flavor: d['canFlavor'],
        pose: {
          x: mirrorX(num(pick(d, 'x'), 0.5)),
          y: num(pick(d, 'y'), 0.5),
          scale: num(pick(d, 'scale'), 1),
          rot: mirrorRot(num(pick(d, 'rot'), 0)),
          opacity: num(pick(d, 'opacity'), 1),
        },
      } satisfies CanStop;
    })
    .sort((a, b) => a.at - b.at);
}

const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
const ease = (t: number) => t * t * (3 - 2 * t); // smoothstep

/** Interpolated pose for a given scroll offset. */
export function poseAt(stops: CanStop[], y: number): CanPose {
  if (!stops.length) return { x: 0.5, y: 0.5, scale: 1, rot: 0, opacity: 1 };
  if (y <= stops[0].at) return stops[0].pose;
  for (let i = 0; i < stops.length - 1; i++) {
    const a = stops[i];
    const b = stops[i + 1];
    if (y > b.at) continue;
    const t = ease(b.at === a.at ? 1 : (y - a.at) / (b.at - a.at));
    return {
      x: lerp(a.pose.x, b.pose.x, t),
      y: lerp(a.pose.y, b.pose.y, t),
      scale: lerp(a.pose.scale, b.pose.scale, t),
      rot: lerp(a.pose.rot, b.pose.rot, t),
      opacity: lerp(a.pose.opacity, b.pose.opacity, t),
    };
  }
  return stops[stops.length - 1].pose;
}

/** Flavor of the last stop reached (with a look-ahead so it swaps mid-transition). */
export function flavorAt(stops: CanStop[], y: number, lookAhead: number): string | undefined {
  let flavor: string | undefined;
  for (const stop of stops) {
    if (stop.at > y + lookAhead) break;
    flavor = stop.flavor ?? flavor;
  }
  return flavor;
}
