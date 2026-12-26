/*---
description: libjs builtins/AsyncDisposableStack/AsyncDisposableStack.prototype.@@asyncDispose.js
info: source=libjs license=BSD-2-Clause rev=
includes: [host.js, libjs.js]
flags: [noStrict]
---*/
test("length is 0", () => {
    expect(AsyncDisposableStack.prototype[Symbol.asyncDispose]).toHaveLength(0);
});

test("is the same as disposeAsync", () => {
    expect(AsyncDisposableStack.prototype[Symbol.asyncDispose]).toBe(AsyncDisposableStack.prototype.disposeAsync);
});

;__ce.end(undefined);
