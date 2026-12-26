/*---
description: libjs builtins/Intl/PluralRules/PluralRules.@@toStringTag.js
info: source=libjs license=BSD-2-Clause rev=
includes: [host.js, libjs.js]
flags: [noStrict]
---*/
test("basic functionality", () => {
    expect(Intl.PluralRules.prototype[Symbol.toStringTag]).toBe("Intl.PluralRules");
});

;__ce.end(undefined);
