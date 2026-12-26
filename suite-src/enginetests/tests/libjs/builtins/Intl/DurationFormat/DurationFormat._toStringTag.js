/*---
description: libjs builtins/Intl/DurationFormat/DurationFormat.@@toStringTag.js
info: source=libjs license=BSD-2-Clause rev=
includes: [host.js, libjs.js]
flags: [noStrict]
---*/
test("basic functionality", () => {
    expect(Intl.DurationFormat.prototype[Symbol.toStringTag]).toBe("Intl.DurationFormat");
});

;__ce.end(undefined);
