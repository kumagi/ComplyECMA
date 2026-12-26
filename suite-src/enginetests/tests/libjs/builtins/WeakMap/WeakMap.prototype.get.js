/*---
description: libjs builtins/WeakMap/WeakMap.prototype.get.js
info: source=libjs license=BSD-2-Clause rev=
includes: [host.js, libjs.js]
flags: [noStrict]
---*/
test("basic functionality", () => {
    expect(WeakMap.prototype.get).toHaveLength(1);

    var original = [
        [{ a: 1 }, 1],
        [{ a: 2 }, 2],
        [{ a: 3 }, 3],
        [Symbol("foo"), "bar"],
    ];
    const weakMap = new WeakMap(original);
    expect(weakMap.get(original[0][0])).toBe(original[0][1]);
    expect(weakMap.get(original[3][0])).toBe(original[3][1]);
    expect(weakMap.get(null)).toBe(undefined);
});

;__ce.end(undefined);
