/*---
description: njs promise_s20.js
info: source=njs license=BSD-2-Clause rev=
includes: [t262-assert.js]
flags: [noStrict, async]
---*/

var returnValue = null;
var value = {};
var poisonedThen = Object.defineProperty({}, 'then', {
    get: function() {
        throw value;
    }
});
var promise = new Promise(function(resolve) {
    returnValue = resolve(poisonedThen);
});

assert.sameValue(returnValue, undefined);

promise
.then(
    v => $DONOTEVALUATE(),
    e => {
        assert.sameValue(e, value, 'The promise should be fulfilled with the provided value.');
})
.then($DONE, $DONE);
