/*---
description: libjs builtins/Promise/Promise.prototype.@@toStringTag.js
info: source=libjs license=BSD-2-Clause rev=
includes: [host.js, libjs.js]
flags: [noStrict, async]
---*/
test("basic functionality", () => {
    expect(Promise.prototype[Symbol.toStringTag]).toBe("Promise");
});

;__ce.end(undefined, $DONE);
