/*---
description: libjs builtins/Object/Object.getPrototypeOf.js
info: source=libjs license=BSD-2-Clause rev=
includes: [host.js, libjs.js]
flags: [noStrict]
---*/
test("basic functionality", () => {
    let o1 = new Object();
    let o2 = {};

    expect(Object.getPrototypeOf(o1)).toBe(Object.getPrototypeOf(o2));
    expect(Object.getPrototypeOf(Object.getPrototypeOf(o1))).toBeNull();

    Object.setPrototypeOf(o1, o2);
    expect(Object.getPrototypeOf(o1)).toBe(o2);
});

;__ce.end(undefined);
