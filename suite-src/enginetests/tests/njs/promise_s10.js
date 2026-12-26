/*---
description: njs promise_s10.js
info: source=njs license=BSD-2-Clause rev=
includes: [t262-assert.js, t262-compareArray.js]
flags: [noStrict, async]
---*/

let stages = [];

var promise = new Promise(function(resolve, reject) {
    stages.push('One');
    reject('Oh no');
});

stages.push('Two');

promise.then(() => {stages.push('Three')})
.catch((v) => {stages.push(v)})
.then(() => assert.compareArray(stages, ['One', 'Two', 'Three', 'Oh no']))
.then($DONE, $DONE);

stages.push('Three');
