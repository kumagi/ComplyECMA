/*---
description: libjs builtins/Number/Number.parseFloat.js
info: source=libjs license=BSD-2-Clause rev=
includes: [host.js, libjs.js]
flags: [noStrict]
---*/
test("basic functionality", () => {
    // Ensuring it's the same function as the global
    // parseFloat() is enough as that already has tests :^)
    expect(Number.parseFloat).toBe(parseFloat);
});

;__ce.end(undefined);
