/*---
description: njs promise_s17.js
info: source=njs license=BSD-2-Clause rev=
includes: [t262-assert.js]
flags: [noStrict, async]
---*/

/* Duplicate of s16. */

var obj = {};
var p = Promise.reject(obj);

p.then(undefined, undefined)
.then(
    v => DONOTEVALUATE(),
    e => {
        assert.sameValue(e, obj,
                         'Expected resolution object to be passed through, got ' + e);
})
.then($DONE, $DONE);
