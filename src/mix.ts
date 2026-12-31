import parseToRgba from './parseToRgba';
import rgba from './rgba';

/**
 * Mixes two colors together using the Sass mix algorithm and returns an `rgba`
 * color string.
 *
 * ```js
 * mix('red', 'blue', 0.5); // 'rgba(128, 0, 128, 1)'
 * ```
 *
 * @param color1 The first color.
 * @param color2 The second color.
 * @param weight The mix weight as a decimal between 0 and 1.
 * @returns The mixed color as an `rgba` string.
 */
function mix(color1: string, color2: string, weight: number): string {
  const [r1, g1, b1, a1] = parseToRgba(color1);
  const [r2, g2, b2, a2] = parseToRgba(color2);

  // The formula is copied from the original Sass implementation:
  // http://sass-lang.com/documentation/Sass/Script/Functions.html#mix-instance_method
  const alphaDelta = a2 - a1;
  const normalizedWeight = weight * 2 - 1;
  const combinedWeight =
    normalizedWeight * alphaDelta === -1
      ? normalizedWeight
      : (normalizedWeight + alphaDelta) / (1 + normalizedWeight * alphaDelta);
  const weight2 = (combinedWeight + 1) / 2;
  const weight1 = 1 - weight2;

  // Float error can leave an exact half a hair low, like 118.49999999999999.
  // The nudge makes sure halves round up.
  const channel = (c1: number, c2: number) =>
    c1 * weight1 + c2 * weight2 + 1e-9;
  const a = a2 * weight + a1 * (1 - weight);

  return rgba(channel(r1, r2), channel(g1, g2), channel(b1, b2), a);
}

export default mix;
