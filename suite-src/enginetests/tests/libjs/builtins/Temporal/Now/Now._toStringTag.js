/*---
description: libjs builtins/Temporal/Now/Now.@@toStringTag.js
info: source=libjs license=BSD-2-Clause rev=
includes: [host.js, libjs.js]
flags: [noStrict]
---*/
test("basic functionality", () => {
    expect(Temporal.Now[Symbol.toStringTag]).toBe("Temporal.Now");
});

;__ce.end(undefined);
