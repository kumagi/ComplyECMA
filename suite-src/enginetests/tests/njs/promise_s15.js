/*---
description: njs promise_s15.js
info: source=njs license=BSD-2-Clause rev=
includes: [t262-assert.js]
flags: [noStrict, async]
---*/

var obj = {};
var p = Promise.resolve(obj);

p.then(undefined, undefined)
.then(
    v => {
        assert.sameValue(v, obj,
                         'Expected resolution object to be passed through, got ' + v);
    },
    e => $DONOTEVALUATE())
.then($DONE, $DONE);
