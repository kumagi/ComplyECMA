/*---
description: njs promise_any_all_rejected.js
info: source=njs license=BSD-2-Clause rev=
includes: [t262-assert.js]
flags: [noStrict, async]
---*/

var p0 = Promise.reject(1);
var p1 = Promise.reject(2);

Promise.any([p0, p1]).then(
    v => $DONOTEVALUATE(),
    v => assert.sameValue(v.constructor, AggregateError),
)
.then($DONE, $DONE);
