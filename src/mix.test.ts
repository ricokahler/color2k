import mix from './mix';

test('mix unequal alpha at a non-half weight', () => {
  expect(mix('red', 'rgba(0, 0, 255, 0.5)', 0.25)).toBe(
    'rgba(230, 0, 26, 0.875)'
  );
});

test('preserve endpoint colors with unequal alpha', () => {
  expect(mix('red', 'rgba(0, 0, 255, 0.5)', 1)).toBe('rgba(0, 0, 255, 0.5)');
  expect(mix('rgba(255, 0, 0, 0.5)', 'blue', 0)).toBe('rgba(255, 0, 0, 0.5)');
});

test('rounds an exact half up', () => {
  // Halfway between 34 and 203 is 118.5.
  expect(mix('#222', '#cbcbcb', 0.5)).toBe('rgba(119, 119, 119, 1)');
});

test.each([5, 30, 50, 90])(
  'rounds every pair of channel values correctly at %i%%',
  (percent) => {
    const wrong = [];

    for (let from = 0; from < 256; from++) {
      for (let to = 0; to < 256; to++) {
        // Integer math, so there is no float error in the expected value.
        const hundredths = from * (100 - percent) + to * percent;
        const expected = Math.floor((hundredths + 50) / 100);
        const mixed = mix(
          `rgb(${from}, 0, 0)`,
          `rgb(${to}, 0, 0)`,
          percent / 100
        );

        if (mixed !== `rgba(${expected}, 0, 0, 1)`) wrong.push([from, to]);
      }
    }

    expect(wrong).toEqual([]);
  }
);

test('rounds an exact half up when the alphas differ', () => {
  // The red channel is exactly 78.5.
  expect(
    mix('rgba(38, 132, 136, 0.27)', 'rgba(104, 53, 211, 0.08)', 0.7)
  ).toMatch(/^rgba\(79, 84, 182, /);
});

test('mix red with white', () => {
  expect(mix('red', 'white', 0.5)).toMatchInlineSnapshot(
    `"rgba(255, 128, 128, 1)"`
  );
});

test('mix with red with black', () => {
  expect(mix('red', 'black', 0.5)).toMatchInlineSnapshot(
    `"rgba(128, 0, 0, 1)"`
  );
});

test('mix red with blue', () => {
  expect(mix('red', 'blue', 0.5)).toMatchInlineSnapshot(
    `"rgba(128, 0, 128, 1)"`
  );
});

test('weight 100%', () => {
  expect(mix('red', 'blue', 1)).toMatchInlineSnapshot(`"rgba(0, 0, 255, 1)"`);
});

test('weight 0%', () => {
  expect(mix('red', 'blue', 0)).toMatchInlineSnapshot(`"rgba(255, 0, 0, 1)"`);
});

test('mix with transparent', () => {
  expect(mix('red', 'transparent', 0.5)).toMatchInlineSnapshot(
    `"rgba(255, 0, 0, 0.5)"`
  );
});

test('mix with transparent', () => {
  expect(mix('rgba(255, 0, 0, 0)', 'blue', 0.5)).toMatchInlineSnapshot(
    `"rgba(0, 0, 255, 0.5)"`
  );
});

test('mix blue and green', () => {
  expect(mix('blue', 'green', 0)).toMatchInlineSnapshot(`"rgba(0, 0, 255, 1)"`);
  expect(mix('blue', 'green', 0.25)).toMatchInlineSnapshot(
    `"rgba(0, 32, 191, 1)"`
  );
  expect(mix('blue', 'green', 0.5)).toMatchInlineSnapshot(
    `"rgba(0, 64, 128, 1)"`
  );
  expect(mix('blue', 'green', 0.75)).toMatchInlineSnapshot(
    `"rgba(0, 96, 64, 1)"`
  );
  expect(mix('blue', 'green', 1)).toMatchInlineSnapshot(`"rgba(0, 128, 0, 1)"`);
});

test('mix with transparent and weight 0%', () => {
  expect(mix('transparent', 'blue', 0)).toMatchInlineSnapshot(
    `"rgba(0, 0, 0, 0)"`
  );
});

test('mix with transparent and weight 100%', () => {
  expect(mix('red', 'rgba(255, 0, 0, 0)', 1)).toMatchInlineSnapshot(
    `"rgba(255, 0, 0, 0)"`
  );
});
