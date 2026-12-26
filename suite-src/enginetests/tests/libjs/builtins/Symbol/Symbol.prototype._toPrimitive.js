/*---
description: libjs builtins/Symbol/Symbol.prototype.@@toPrimitive.js
info: source=libjs license=BSD-2-Clause rev=
includes: [host.js, libjs.js]
flags: [noStrict]
---*/
test("basic functionality", () => {
    const s = Symbol();
    expect(s[Symbol.toPrimitive]("string")).toBe(s);
    expect(s[Symbol.toPrimitive]("number")).toBe(s);
});

;__ce.end(undefined);
