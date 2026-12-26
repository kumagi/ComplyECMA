/*---
description: libjs builtins/Intl/NumberFormat/NumberFormat.@@toStringTag.js
info: source=libjs license=BSD-2-Clause rev=
includes: [host.js, libjs.js]
flags: [noStrict]
---*/
test("basic functionality", () => {
    expect(Intl.NumberFormat.prototype[Symbol.toStringTag]).toBe("Intl.NumberFormat");
});

;__ce.end(undefined);
