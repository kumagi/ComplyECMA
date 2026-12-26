/*---
description: njs promise_reject_catch.js
info: source=njs license=BSD-2-Clause rev=
includes: [t262-assert.js]
flags: [noStrict, async]
---*/

Promise.reject("test")
.catch(v => assert.sameValue(v, "test"))
.then($DONE, $DONE);
