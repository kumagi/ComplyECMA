/*---
description: njs promise_s06.js
info: source=njs license=BSD-2-Clause rev=
includes: [t262-assert.js]
flags: [noStrict, async]
---*/

var p = Promise.resolve([1,2,3]);
p.then(function(v) {
    assert.sameValue(v[0], 1);
})
.then($DONE, $DONE);
