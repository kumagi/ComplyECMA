/*---
description: libjs builtins/Math/Math.expm1.js
info: source=libjs license=BSD-2-Clause rev=
includes: [host.js, libjs.js]
flags: [noStrict]
---*/
test("basic functionality", () => {
    expect(Math.expm1).toHaveLength(1);

    expect(Math.expm1(0)).toBe(0);
    expect(Math.expm1(-2)).toBeCloseTo(-0.864664);
    expect(Math.expm1(-1)).toBeCloseTo(-0.63212);
    expect(Math.expm1(1)).toBeCloseTo(1.718281);
    expect(Math.expm1(2)).toBeCloseTo(6.389056);

    expect(Math.expm1()).toBeNaN();
    expect(Math.expm1(undefined)).toBeNaN();
    expect(Math.expm1("foo")).toBeNaN();
});

;__ce.end(undefined);
