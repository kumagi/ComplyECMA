/*---
description: libjs classes/class-accessor-enumerable.js
info: source=libjs license=BSD-2-Clause rev=
includes: [host.js, libjs.js]
flags: [noStrict]
---*/
test("class accessor should be non-enumerable", () => {
    class C {
        get x() {
            return 1;
        }
        set x(v) {}
    }

    const desc = Object.getOwnPropertyDescriptor(C.prototype, "x");
    expect(desc.enumerable).toBeFalse();
    expect(Object.keys(C.prototype).includes("x")).toBeFalse();
});

;__ce.end(undefined);
