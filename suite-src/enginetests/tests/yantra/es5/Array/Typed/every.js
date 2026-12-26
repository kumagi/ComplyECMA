/*---
description: yantra es5/Array/Typed/every.js
info: source=yantra license=Apache-2.0 rev=
includes: [host.js, zoo-assert.js]
flags: [noStrict]
---*/
function isNegative(element, index, array) {
    return element < 0;
}

let int8 = new Int8Array([-10, -20, -30, -40, -50]);

//console.log(int8.every(isNegative));
assert.strictEqual(true,int8.every(isNegative));
// expected output: true
;__ce.end(undefined);
