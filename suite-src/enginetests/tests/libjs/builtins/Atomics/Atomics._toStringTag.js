/*---
description: libjs builtins/Atomics/Atomics.@@toStringTag.js
info: source=libjs license=BSD-2-Clause rev=
includes: [host.js, libjs.js]
flags: [noStrict]
---*/
test("basic functionality", () => {
    expect(Atomics[Symbol.toStringTag]).toBe("Atomics");
    expect(Atomics.toString()).toBe("[object Atomics]");
});

;__ce.end(undefined);
