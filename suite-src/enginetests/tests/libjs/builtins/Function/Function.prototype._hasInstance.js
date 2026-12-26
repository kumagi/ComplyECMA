/*---
description: libjs builtins/Function/Function.prototype.@@hasInstance.js
info: source=libjs license=BSD-2-Clause rev=
includes: [host.js, libjs.js]
flags: [noStrict]
---*/
test("basic functionality", () => {
    expect(Function.prototype[Symbol.hasInstance]).toHaveLength(1);

    function Foo() {}
    const foo = new Foo();

    expect(Function.prototype[Symbol.hasInstance].call(Foo, foo)).toBeTrue();
});

;__ce.end(undefined);
