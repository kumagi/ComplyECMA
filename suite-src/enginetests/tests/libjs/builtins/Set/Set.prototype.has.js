/*---
description: libjs builtins/Set/Set.prototype.has.js
info: source=libjs license=BSD-2-Clause rev=
includes: [host.js, libjs.js]
flags: [noStrict]
---*/
test("length is 1", () => {
    expect(Set.prototype.has).toHaveLength(1);
});

test("basic functionality", () => {
    var set = new Set(["hello", "friends", 1, 2, false]);

    expect(new Set().has()).toBeFalse();
    expect(new Set([undefined]).has()).toBeTrue();
    expect(set.has("hello")).toBeTrue();
    expect(set.has(1)).toBeTrue();
    expect(set.has("serenity")).toBeFalse();
});

test("NaN differentiation", () => {
    const set = new Set();
    set.add(NaN);

    expect(set.has(0 / 0)).toBeTrue();
    expect(set.has(0 * Infinity)).toBeTrue();
    expect(set.has(Infinity - Infinity)).toBeTrue();
});

;__ce.end(undefined);
