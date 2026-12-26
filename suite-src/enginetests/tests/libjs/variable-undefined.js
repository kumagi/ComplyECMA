/*---
description: libjs variable-undefined.js
info: source=libjs license=BSD-2-Clause rev=
includes: [host.js, libjs.js]
flags: [noStrict]
---*/
test("basic functionality", () => {
    function foo(a) {
        return a;
    }

    var x = undefined;
    expect(x).toBeUndefined();
    expect(foo(x)).toBeUndefined();

    var o = {};
    o.x = x;
    expect(o.x).toBeUndefined();
    expect(o.x).toBe(x);
});

;__ce.end(undefined);
