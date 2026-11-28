import { CanStop, flavorAt, poseAt } from './can-stops';

const pose = (x: number, opacity = 1) => ({ x, y: 0.5, scale: 1, rot: 0, opacity });

describe('can stops', () => {
  const stops: CanStop[] = [
    { at: 0, pose: pose(0.2), flavor: 'a' },
    { at: 1000, pose: pose(0.8), flavor: 'b' },
    { at: 2000, pose: pose(0.8, 0) },
    { at: 3000, pose: pose(0.4), flavor: 'c' },
  ];

  it('clamps before the first and after the last stop', () => {
    expect(poseAt(stops, -50).x).toBe(0.2);
    expect(poseAt(stops, 9999).x).toBe(0.4);
  });

  it('interpolates with smoothstep between stops', () => {
    expect(poseAt(stops, 500).x).toBeCloseTo(0.5, 5);
    expect(poseAt(stops, 250).x).toBeLessThan(0.2 + 0.25 * 0.6);
    expect(poseAt(stops, 2500).opacity).toBeCloseTo(0.5, 5);
  });

  it('returns a neutral pose when there are no stops', () => {
    expect(poseAt([], 100)).toEqual({ x: 0.5, y: 0.5, scale: 1, rot: 0, opacity: 1 });
  });

  it('keeps the last declared flavor and honours look-ahead', () => {
    expect(flavorAt(stops, 0, 0)).toBe('a');
    expect(flavorAt(stops, 700, 0)).toBe('a');
    expect(flavorAt(stops, 700, 350)).toBe('b');
    expect(flavorAt(stops, 2500, 0)).toBe('b');
    expect(flavorAt(stops, 3000, 0)).toBe('c');
  });
});
