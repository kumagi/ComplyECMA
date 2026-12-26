/*---
description: libjs builtins/AsyncDisposableStack/AsyncDisposableStack.prototype.@@toStringTag.js
info: source=libjs license=BSD-2-Clause rev=
includes: [host.js, libjs.js]
flags: [noStrict]
---*/
test("basic functionality", () => {
    expect(AsyncDisposableStack.prototype[Symbol.toStringTag]).toBe("AsyncDisposableStack");
});

;__ce.end(undefined);
