/*---
description: libjs arguments-callee.js
info: source=libjs license=BSD-2-Clause rev=
includes: [host.js, libjs.js]
flags: [noStrict]
---*/
test("basic arguments.callee", () => {
    var foo = function () {
        return arguments.callee;
    };
    expect(foo()).toBe(foo);
});

;__ce.end(undefined);
