/*---
description: libjs builtins/Math/Math.cosh.js
info: source=libjs license=BSD-2-Clause rev=
includes: [host.js, libjs.js]
flags: [noStrict]
---*/
describe("basic functionality", () => {
    test("length", () => {
        expect(Math.cosh).toHaveLength(1);
    });

    test("simple values", () => {
        expect(Math.cosh(1)).toBeCloseTo(1.5430806348152437);
        expect(Math.cosh(-1)).toBeCloseTo(1.5430806348152437);
    });

    test("special values", () => {
        expect(Math.cosh(0)).toBe(1);
        expect(Math.cosh(-0.0)).toBe(1);

        expect(Math.cosh(NaN)).toBeNaN();
        expect(Math.cosh(Infinity)).toBe(Infinity);
        expect(Math.cosh(-Infinity)).toBe(Infinity);
    });
});

;__ce.end(undefined);
