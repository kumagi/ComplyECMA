/*---
description: libjs builtins/Math/Math.trunc.js
info: source=libjs license=BSD-2-Clause rev=
includes: [host.js, libjs.js]
flags: [noStrict]
---*/
test("basic functionality", () => {
    expect(Math.trunc).toHaveLength(1);

    expect(Math.trunc(13.37)).toBe(13);
    expect(Math.trunc(42.84)).toBe(42);
    expect(Math.trunc(0.123)).toBe(0);
    expect(Math.trunc(-0.123)).toBe(-0);

    expect(Math.trunc(NaN)).toBeNaN();
    expect(Math.trunc("foo")).toBeNaN();
    expect(Math.trunc()).toBeNaN();
});

;__ce.end(undefined);
