/*---
description: libjs builtins/Intl/Intl.@@toStringTag.js
info: source=libjs license=BSD-2-Clause rev=
includes: [host.js, libjs.js]
flags: [noStrict]
---*/
test("basic functionality", () => {
    expect(Intl[Symbol.toStringTag]).toBe("Intl");
});

;__ce.end(undefined);
