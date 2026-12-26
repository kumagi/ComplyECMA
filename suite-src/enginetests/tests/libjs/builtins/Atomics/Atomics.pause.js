/*---
description: libjs builtins/Atomics/Atomics.pause.js
info: source=libjs license=BSD-2-Clause rev=
includes: [host.js, libjs.js]
flags: [noStrict]
---*/
test("invariants", () => {
    expect(Atomics.pause).toHaveLength(0);
});

test("basic functionality", () => {
    expect(Atomics.pause()).toBeUndefined();
});

;__ce.end(undefined);
