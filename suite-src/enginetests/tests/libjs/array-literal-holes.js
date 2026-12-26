/*---
description: libjs array-literal-holes.js
info: source=libjs license=BSD-2-Clause rev=
includes: [host.js, libjs.js]
flags: [noStrict]
---*/
test("a hole between explicit undefined values in a dynamic array literal", () => {
    function makeArray(value) {
        return [value, undefined, , undefined, value];
    }

    const array = makeArray(42);
    expect(array).toHaveLength(5);
    expect(array[0]).toBe(42);
    expect(array[4]).toBe(42);
    expect(Object.keys(array)).toEqual(["0", "1", "3", "4"]);
    array[2] = undefined;
    expect(Object.keys(array)).toEqual(["0", "1", "2", "3", "4"]);
});

;__ce.end(undefined);
