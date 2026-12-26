/*---
description: njs promise_finally_throw_catch.js
info: source=njs license=BSD-2-Clause rev=
includes: [t262-assert.js]
flags: [noStrict, async]
---*/

Promise.resolve()
.finally(() => {nonExsistingInFinally()})
.catch(e => {})
.then($DONE, $DONE);
