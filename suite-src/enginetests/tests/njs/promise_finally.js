/*---
description: njs promise_finally.js
info: source=njs license=BSD-2-Clause rev=
includes: [t262-assert.js]
flags: [noStrict, async]
---*/

Promise.resolve('here')
.finally(() => {'nope'})
.then(v => assert.sameValue(v, 'here'));

Promise.resolve('here')
.finally(() => {throw 'nope'})
.then(v => $DONOTEVALUATE())
.catch(v => assert.sameValue(v, 'nope'))
.then($DONE, $DONE);
