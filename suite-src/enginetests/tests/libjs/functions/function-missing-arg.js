/*---
description: libjs functions/function-missing-arg.js
info: source=libjs license=BSD-2-Clause rev=
includes: [host.js, libjs.js]
flags: [noStrict]
---*/
test("basic functionality", () => {
    function foo(a, b) {
        return a + b;
    }

    expect(foo()).toBeNaN();
    expect(foo(1)).toBeNaN();
    expect(foo(2, 3)).toBe(5);
    expect(foo(2, 3, 4)).toBe(5);
});

;__ce.end(undefined);
