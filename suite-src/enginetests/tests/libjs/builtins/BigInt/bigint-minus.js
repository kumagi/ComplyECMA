/*---
description: libjs builtins/BigInt/bigint-minus.js
info: source=libjs license=BSD-2-Clause rev=
includes: [host.js, libjs.js]
flags: [noStrict]
---*/
describe("minus behavior", () => {
    test("the basics", () => {
        expect(3n - 4n).toBe(-1n);
        expect(3n - -4n).toBe(7n);
        expect(-3n - -4n).toBe(1n);
        expect(-3n - 4n).toBe(-7n);
    });
});

;__ce.end(undefined);
