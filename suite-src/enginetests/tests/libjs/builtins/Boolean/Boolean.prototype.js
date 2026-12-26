/*---
description: libjs builtins/Boolean/Boolean.prototype.js
info: source=libjs license=BSD-2-Clause rev=
includes: [host.js, libjs.js]
flags: [noStrict]
---*/
test("basic functionality", () => {
    expect(typeof Boolean.prototype).toBe("object");
    expect(Boolean.prototype.valueOf()).toBeFalse();
    expect(Boolean.prototype).not.toHaveProperty("length");
});

;__ce.end(undefined);
