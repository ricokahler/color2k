import parseToHsla from './parseToHsla';
import hsla from './hsla';

/**
 * Rotates a color's hue by the given number of degrees and returns the result
 * as an `hsla` string.
 *
 * The hue wraps around the color wheel in either direction. Since v2.2.0,
 * a negative result wraps into the same range as a positive one, so you
 * can pass the returned string back into color2k.
 *
 * ```js
 * adjustHue('red', 180); // 'hsla(180, 100%, 50%, 1)'
 * adjustHue('red', -120); // 'hsla(240, 100%, 50%, 1)'
 * ```
 *
 * @param color The input color.
 * @param degrees The number of degrees to rotate the hue.
 * @returns The adjusted color as an `hsla` string.
 */
function adjustHue(color: string, degrees: number): string {
  const [h, s, l, a] = parseToHsla(color);
  return hsla(h + degrees, s, l, a);
}

export default adjustHue;
