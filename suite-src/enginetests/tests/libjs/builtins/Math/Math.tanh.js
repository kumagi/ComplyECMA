/*---
description: libjs builtins/Math/Math.tanh.js
info: source=libjs license=BSD-2-Clause rev=
includes: [host.js, libjs.js]
flags: [noStrict]
---*/
test("basic functionality", () => {
    expect(Math.tanh).toHaveLength(1);

    expect(Math.tanh(0)).toBe(0);
    expect(Math.tanh(Infinity)).toBe(1);
    expect(Math.tanh(-Infinity)).toBe(-1);
    expect(Math.tanh(1)).toBeCloseTo(0.7615941559557649);
    expect(Math.tanh(NaN)).toBe(NaN);
    expect(Math.tanh(-0.0)).toBe(-0.0);
});

;__ce.end(undefined);
