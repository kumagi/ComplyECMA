/*---
description: njs promise_s05.js
info: source=njs license=BSD-2-Clause rev=
includes: [t262-assert.js]
flags: [noStrict, async]
---*/

let called = false;

Promise.resolve('Success')
.then(
    function(value) {
        assert.sameValue(value, 'Success');
        called = true;
    },
    function(value) {
        $DONOTEVALUATE()
})
.then(() => assert.sameValue(called, true))
.then($DONE, $DONE);
