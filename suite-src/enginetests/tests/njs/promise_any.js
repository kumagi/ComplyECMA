/*---
description: njs promise_any.js
info: source=njs license=BSD-2-Clause rev=
includes: [t262-assert.js]
flags: [noStrict, async]
---*/

var p0 = Promise.resolve().then(() => { throw 'foo' });
var p1 = Promise.reject(2).catch(v => v * 2);
var p2 = Promise.resolve(1).then(v => v + 1);

Promise.any([]).then(
    () => $DONOTEVALUATE(),
    e => {
        assert.sameValue(e.constructor, AggregateError);
        assert.sameValue(e.errors.length, 0);
    },
).then(() => Promise.any([p0, p1, p2]).then(
        v => assert.sameValue(v, 4),
        v => $DONOTEVALUATE(),
    ))
.then($DONE, $DONE);
