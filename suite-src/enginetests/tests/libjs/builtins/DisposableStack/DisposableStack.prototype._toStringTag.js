/*---
description: libjs builtins/DisposableStack/DisposableStack.prototype.@@toStringTag.js
info: source=libjs license=BSD-2-Clause rev=
includes: [host.js, libjs.js]
flags: [noStrict]
---*/
test("basic functionality", () => {
    expect(DisposableStack.prototype[Symbol.toStringTag]).toBe("DisposableStack");
});

;__ce.end(undefined);
