/*---
description: libjs builtins/Object/Object.getOwnPropertySymbols.js
info: source=libjs license=BSD-2-Clause rev=
includes: [host.js, libjs.js]
flags: [noStrict]
---*/
test("use with array", () => {
    let names = Object.getOwnPropertySymbols([1, 2, 3]);
    expect(names).toEqual([]);
});

test("use with object", () => {
    let names = Object.getOwnPropertySymbols({ [Symbol.iterator]: 1, [Symbol.species]: 2 });
    expect(names).toEqual([Symbol.iterator, Symbol.species]);
});

test("use with object with string keys", () => {
    let symbol = Symbol("bar");
    let names = Object.getOwnPropertySymbols({ foo: 1, [symbol]: 2, baz: 3 });
    expect(names).toEqual([symbol]);
});

;__ce.end(undefined);
