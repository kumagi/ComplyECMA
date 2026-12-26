/*---
description: njs promise_catch_throw.js
info: source=njs license=BSD-2-Clause rev=
includes: [t262-assert.js]
flags: [noStrict, async]
---*/

Promise.resolve()
.then(() => {nonExsisting()})
.catch(() => {nonExsistingInCatch()})
.catch(v => assert.sameValue(v.constructor, ReferenceError))
.then($DONE, $DONE);
