/*---
description: libjs builtins/Number/Number.parseInt.js
info: source=libjs license=BSD-2-Clause rev=
includes: [host.js, libjs.js]
flags: [noStrict]
---*/
test("basic functionality", () => {
    // Ensuring it's the same function as the global
    // parseInt() is enough as that already has tests :^)
    expect(Number.parseInt).toBe(parseInt);
});

;__ce.end(undefined);
