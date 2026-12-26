/*---
description: libjs math/integer-overflow-basic.js
info: source=libjs license=BSD-2-Clause rev=
includes: [host.js, libjs.js]
flags: [noStrict]
---*/
test("basic integer overflow correctness", () => {
    expect(2147483647 + 1).toBe(2147483648);
    expect(2147483648 - 1).toBe(2147483647);
    expect(0 - 2147483647).toBe(-2147483647);
    expect(0 - 2147483648).toBe(-2147483648);
    expect(0 - -2147483647).toBe(2147483647);
    expect(0 - -2147483648).toBe(2147483648);
    expect(0 + -2147483647).toBe(-2147483647);
    expect(0 + -2147483648).toBe(-2147483648);
});

;__ce.end(undefined);
