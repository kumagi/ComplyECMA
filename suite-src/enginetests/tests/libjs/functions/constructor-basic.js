/*---
description: libjs functions/constructor-basic.js
info: source=libjs license=BSD-2-Clause rev=
includes: [host.js, libjs.js]
flags: [noStrict]
---*/
test("basic functionality", () => {
    function Foo() {
        this.x = 123;
    }

    expect(Foo.prototype.constructor).toBe(Foo);

    const foo = new Foo();
    expect(foo.constructor).toBe(Foo);
    expect(foo.x).toBe(123);
});

;__ce.end(undefined);
