/*---
description: libjs builtins/BigInt/BigInt.prototype.@@toStringTag.js
info: source=libjs license=BSD-2-Clause rev=
includes: [host.js, libjs.js]
flags: [noStrict]
---*/
test("basic functionality", () => {
    expect(BigInt.prototype[Symbol.toStringTag]).toBe("BigInt");
});

;__ce.end(undefined);
