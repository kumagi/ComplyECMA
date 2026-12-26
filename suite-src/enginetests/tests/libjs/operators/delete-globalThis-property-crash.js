/*---
description: libjs operators/delete-globalThis-property-crash.js
info: source=libjs license=BSD-2-Clause rev=
includes: [host.js, libjs.js]
flags: [noStrict]
---*/
a = 1;

test("basic functionality", () => {
    expect(delete globalThis.a).toBeTrue();
    expect(() => {
        a = 2;
    }).not.toThrow();
});

;__ce.end(undefined);
