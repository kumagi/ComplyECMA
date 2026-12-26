/*---
description: libjs builtins/Intl/DateTimeFormat/DateTimeFormat.@@toStringTag.js
info: source=libjs license=BSD-2-Clause rev=
includes: [host.js, libjs.js]
flags: [noStrict]
---*/
test("basic functionality", () => {
    expect(Intl.DateTimeFormat.prototype[Symbol.toStringTag]).toBe("Intl.DateTimeFormat");
});

;__ce.end(undefined);
