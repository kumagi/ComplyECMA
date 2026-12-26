/*---
description: libjs builtins/BigInt/BigInt.prototype.valueOf.js
info: source=libjs license=BSD-2-Clause rev=
includes: [host.js, libjs.js]
flags: [noStrict]
---*/
test("basic functionality", () => {
    expect(BigInt.prototype.valueOf).toHaveLength(0);
    expect(typeof BigInt(123).valueOf()).toBe("bigint");
    expect(typeof Object(123n).valueOf()).toBe("bigint");
});

test("calling with non-BigInt |this|", () => {
    expect(() => {
        BigInt.prototype.valueOf.call("foo");
    }).toThrowWithMessage(TypeError, "Not an object of type BigInt");
});

;__ce.end(undefined);
