/*---
description: libjs custom-@@hasInstance.js
info: source=libjs license=BSD-2-Clause rev=
includes: [host.js, libjs.js]
flags: [noStrict]
---*/
test("basic functionality", () => {
    function Foo() {}
    Object.defineProperty(Foo, Symbol.hasInstance, {
        value: instance => instance === 2,
    });

    expect(new Foo() instanceof Foo).toBeFalse();
    expect(2 instanceof Foo).toBeTrue();
});

;__ce.end(undefined);
