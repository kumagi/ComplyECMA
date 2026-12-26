/*---
description: njs promise_s12.js
info: source=njs license=BSD-2-Clause rev=
includes: [t262-assert.js]
flags: [noStrict, async]
---*/

let called = false;

var thenable = new Promise(function() {});

var p = new Promise(function(resolve) {
    resolve();
    throw thenable;
});

p.then(function() {
    called = true;
})
.then(() => assert.sameValue(called, true))
.then($DONE, $DONE);
