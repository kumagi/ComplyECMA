/*---
description: libjs builtins/Number/Number.prototype.js
info: source=libjs license=BSD-2-Clause rev=
includes: [host.js, libjs.js]
flags: [noStrict]
---*/
test("basic functionality", () => {
    expect(typeof Number.prototype).toBe("object");
    expect(Number.prototype.valueOf()).toBe(0);
});

;__ce.end(undefined);
