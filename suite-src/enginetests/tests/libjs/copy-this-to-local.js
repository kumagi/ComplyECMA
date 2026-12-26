/*---
description: libjs copy-this-to-local.js
info: source=libjs license=BSD-2-Clause rev=
includes: [host.js, libjs.js]
flags: [noStrict]
---*/
test("copy this to a local", () => {
    const foo = {
        foo() {
            let thisCopy = this;
            thisCopy = "oops";
            return this;
        },
    };
    expect(foo.foo()).toBe(foo);
});

;__ce.end(undefined);
