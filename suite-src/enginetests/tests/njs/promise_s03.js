/*---
description: njs promise_s03.js
info: source=njs license=BSD-2-Clause rev=
includes: [t262-assert.js, t262-compareArray.js]
flags: [noStrict, async]
---*/

let stages = [];

var promise = new Promise(function(resolve, reject) {
    stages.push('One');
    reject(42);
});

stages.push('Two');

promise.then(
    v => $DONOTEVALUATE(),
    v => assert.sameValue(v, 42))
.then(() => assert.compareArray(stages, ['One', 'Two', 'Three']))
.then($DONE, $DONE);

stages.push('Three');
