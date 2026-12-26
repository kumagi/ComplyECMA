/*---
description: libjs builtins/Intl/ListFormat/ListFormat.@@toStringTag.js
info: source=libjs license=BSD-2-Clause rev=
includes: [host.js, libjs.js]
flags: [noStrict]
---*/
test("basic functionality", () => {
    expect(Intl.ListFormat.prototype[Symbol.toStringTag]).toBe("Intl.ListFormat");
});

;__ce.end(undefined);
