/*---
description: libjs builtins/String/String.prototype.js
info: source=libjs license=BSD-2-Clause rev=
includes: [host.js, libjs.js]
flags: [noStrict]
---*/
test("basic functionality", () => {
    expect(String.prototype).toHaveLength(0);

    expect(typeof Object.getPrototypeOf("")).toBe("object");
    expect(Object.getPrototypeOf("").valueOf()).toBe("");

    expect(typeof String.prototype).toBe("object");
    expect(String.prototype.valueOf()).toBe("");
});

;__ce.end(undefined);
