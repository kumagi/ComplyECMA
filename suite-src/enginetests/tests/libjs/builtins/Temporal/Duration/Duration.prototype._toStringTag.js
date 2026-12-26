/*---
description: libjs builtins/Temporal/Duration/Duration.prototype.@@toStringTag.js
info: source=libjs license=BSD-2-Clause rev=
includes: [host.js, libjs.js]
flags: [noStrict]
---*/
test("basic functionality", () => {
    expect(Temporal.Duration.prototype[Symbol.toStringTag]).toBe("Temporal.Duration");
});

;__ce.end(undefined);
