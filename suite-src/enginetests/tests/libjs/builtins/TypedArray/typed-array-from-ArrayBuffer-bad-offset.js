/*---
description: libjs builtins/TypedArray/typed-array-from-ArrayBuffer-bad-offset.js
info: source=libjs license=BSD-2-Clause rev=
includes: [host.js, libjs.js]
flags: [noStrict]
---*/
test("construct Uint32Array with zero-length ArrayBuffer and overflowing offset", () => {
    expect(() => new Uint32Array(new ArrayBuffer(0), 4, 1024 * 1024 * 1024 - 1)).toThrow(RangeError);
});

;__ce.end(undefined);
