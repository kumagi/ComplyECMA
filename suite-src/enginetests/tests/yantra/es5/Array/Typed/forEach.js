/*---
description: yantra es5/Array/Typed/forEach.js
info: source=yantra license=Apache-2.0 rev=
includes: [host.js, zoo-assert.js]
flags: [noStrict]
---*/
function forEachTest(value, index, array) { array[index] = value + 1 }
array = new Int8Array([1, 2, 3]);
array.forEach(forEachTest);
assert.strictEqual("2,3,4", array.toString());

array = new Int8Array([1, 2, 3]);
assert.throws(() => {
    array.forEach(true);
});

array = new Int8Array([1, 2, 3]);
assert.throws(() => {
    array.forEach(1);
});

array = new Int8Array([1, 2, 3]);
assert.throws(() => {
    array.forEach({});
});
;__ce.end(undefined);
