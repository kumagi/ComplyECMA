/*---
description: libjs functions/function-this-in-arguments.js
info: source=libjs license=BSD-2-Clause rev=
includes: [host.js, libjs.js]
flags: [noStrict]
---*/
test("basic functionality", () => {
    expect(typeof this).toBe("object");
    expect(this).toBe(globalThis);
});

test("this inside instantiated functions is not globalThis", () => {
    let functionThis;
    function Foo() {
        this.x = 5;
        functionThis = this;
    }

    new Foo();
    expect(typeof functionThis).toBe("object");
    expect(functionThis.x).toBe(5);
});

;__ce.end(undefined);
