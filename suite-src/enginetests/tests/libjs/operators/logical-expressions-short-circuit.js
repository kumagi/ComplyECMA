/*---
description: libjs operators/logical-expressions-short-circuit.js
info: source=libjs license=BSD-2-Clause rev=
includes: [host.js, libjs.js]
flags: [noStrict]
---*/
test("basic functionality", () => {
    let foo = 1;
    false && (foo = 2);
    expect(foo).toBe(1);

    foo = 1;
    true || (foo = 2);
    expect(foo).toBe(1);

    foo = 1;
    true ?? (foo = 2);
    expect(foo).toBe(1);
});

;__ce.end(undefined);
