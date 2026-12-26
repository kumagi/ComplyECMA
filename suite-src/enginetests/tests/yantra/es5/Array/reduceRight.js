/*---
description: yantra es5/Array/reduceRight.js
info: source=yantra license=Apache-2.0 rev=
includes: [host.js, zoo-assert.js]
flags: [noStrict]
---*/
const array1 = [[0, 1], [2, 3], [4, 5]].reduceRight(
    (accumulator, currentValue) => accumulator.concat(currentValue)
);
assert.strictEqual(array1.toString(), "4,5,2,3,0,1");
;__ce.end(undefined);
