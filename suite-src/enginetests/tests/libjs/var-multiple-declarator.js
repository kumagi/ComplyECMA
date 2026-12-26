/*---
description: libjs var-multiple-declarator.js
info: source=libjs license=BSD-2-Clause rev=
includes: [host.js, libjs.js]
flags: [noStrict]
---*/
test("basic functionality", () => {
    var a = 1,
        b = 2,
        c = a + b;
    expect(a).toBe(1);
    expect(b).toBe(2);
    expect(c).toBe(3);
});

;__ce.end(undefined);
