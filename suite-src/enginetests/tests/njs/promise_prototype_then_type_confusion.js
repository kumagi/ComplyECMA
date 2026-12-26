/*---
description: njs promise_prototype_then_type_confusion.js
info: source=njs license=BSD-2-Clause rev=
includes: [t262-assert.js]
flags: [noStrict, async]
---*/

Symbol.__proto__ = new Promise(()=>{});

Promise.resolve(Symbol)
.then(v => $DONOTEVALUATE())
.catch(err => assert.sameValue(err.name, 'TypeError'))
.then($DONE, $DONE);
