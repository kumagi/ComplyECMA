/*---
description: njs promise_s07.js
info: source=njs license=BSD-2-Clause rev=
includes: [t262-assert.js]
flags: [noStrict, async]
---*/

var p1 = Promise.resolve({
    then: function(onFulfill, onReject) { onFulfill('fulfilled!'); }
});

p1.then(
    function(v) { assert.sameValue(v, 'fulfilled!'); },
    function(e) { $DONOTEVALUATE() },
)
.then(() => assert.sameValue(p1 instanceof Promise, true))
.then($DONE, $DONE);
