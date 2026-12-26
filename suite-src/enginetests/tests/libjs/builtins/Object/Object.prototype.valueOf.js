/*---
description: libjs builtins/Object/Object.prototype.valueOf.js
info: source=libjs license=BSD-2-Clause rev=
includes: [host.js, libjs.js]
flags: [noStrict]
---*/
test("basic functionality", () => {
    expect(Object.prototype.valueOf).toHaveLength(0);

    const o = {};
    expect(o.valueOf()).toBe(o);

    expect(Object.prototype.valueOf.call(42)).toEqual(new Number(42));
});

;__ce.end(undefined);
