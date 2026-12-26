/*---
description: libjs functions/function-prototype-writable.js
info: source=libjs license=BSD-2-Clause rev=
includes: [host.js, libjs.js]
flags: [noStrict]
---*/
test("a function's prototype property should be writable", () => {
    function x() {}
    var desc = Object.getOwnPropertyDescriptor(x, "prototype");
    expect(desc.writable).toBe(true);
    expect(desc.enumerable).toBe(false);
    expect(desc.configurable).toBe(false);

    x.prototype = 1;
    expect(x.prototype).toBe(1);
});

test("a function's prototype property appears in own property names", () => {
    function x() {
        "use strict";
    }

    expect(Object.getOwnPropertyNames(x)).toEqual(["length", "name", "prototype"]);
});

;__ce.end(undefined);
