/*---
description: njs promise_s08.js
info: source=njs license=BSD-2-Clause rev=
includes: [t262-assert.js]
flags: [noStrict, async]
---*/

let called = false;

var thenable = {
    then: function(resolve) {
        called = true;
        resolve();
    }
};

function executor(resolve, reject) {
    resolve(thenable);
    throw new Error('ignored');
}

new Promise(executor)
.then(() => assert.sameValue(called, true))
.then($DONE, $DONE);
