/*---
description: njs promise_then_throw_finally_catch.js
info: source=njs license=BSD-2-Clause rev=
includes: [t262-assert.js]
flags: [noStrict, async]
---*/

let called = false;

Promise.resolve()
.then(() => {nonExsisting()})
.finally(() => {})
.catch(() => {called = true;})
.then(v => assert.sameValue(called, true))
.then($DONE, $DONE);
