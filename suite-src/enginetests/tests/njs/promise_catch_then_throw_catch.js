/*---
description: njs promise_catch_then_throw_catch.js
info: source=njs license=BSD-2-Clause rev=
includes: [t262-assert.js]
flags: [noStrict, async]
---*/

let called = false;

Promise.resolve()
.then(() => {})
.catch(() => {})
.then(() => {nonExsisting()})
.catch(() => { called = true; })
.then(() => assert.sameValue(called, true))
.then($DONE, $DONE);
