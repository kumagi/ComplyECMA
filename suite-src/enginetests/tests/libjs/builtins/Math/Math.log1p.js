/*---
description: libjs builtins/Math/Math.log1p.js
info: source=libjs license=BSD-2-Clause rev=
includes: [host.js, libjs.js]
flags: [noStrict]
---*/
test("basic functionality", () => {
    expect(Math.log1p).toHaveLength(1);

    expect(Math.log1p(-2)).toBeNaN();
    expect(Math.log1p(-1)).toBe(-Infinity);
    expect(Math.log1p(0)).toBe(0);
    expect(Math.log1p(1)).toBeCloseTo(0.693147);
    expect(Math.log1p(NaN)).toBe(NaN);
    expect(Math.log1p(-0.0)).toBe(-0.0);
    expect(Math.log1p(Number.POSITIVE_INFINITY)).toBe(Number.POSITIVE_INFINITY);
});

;__ce.end(undefined);
