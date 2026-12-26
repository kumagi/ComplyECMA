/*---
description: libjs builtins/Intl/Locale/Locale.@@toStringTag.js
info: source=libjs license=BSD-2-Clause rev=
includes: [host.js, libjs.js]
flags: [noStrict]
---*/
test("basic functionality", () => {
    expect(Intl.Locale.prototype[Symbol.toStringTag]).toBe("Intl.Locale");
});

;__ce.end(undefined);
