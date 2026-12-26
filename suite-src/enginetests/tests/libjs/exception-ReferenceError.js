/*---
description: libjs exception-ReferenceError.js
info: source=libjs license=BSD-2-Clause rev=
includes: [host.js, libjs.js]
flags: [noStrict]
---*/
test("unknown variable produces ReferenceError", () => {
    expect(new Function("i < 3")).toThrow(ReferenceError);
});

;__ce.end(undefined);
