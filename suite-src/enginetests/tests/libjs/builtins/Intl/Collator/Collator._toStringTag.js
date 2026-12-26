/*---
description: libjs builtins/Intl/Collator/Collator.@@toStringTag.js
info: source=libjs license=BSD-2-Clause rev=
includes: [host.js, libjs.js]
flags: [noStrict]
---*/
test("basic functionality", () => {
    expect(Intl.Collator.prototype[Symbol.toStringTag]).toBe("Intl.Collator");
});

;__ce.end(undefined);
