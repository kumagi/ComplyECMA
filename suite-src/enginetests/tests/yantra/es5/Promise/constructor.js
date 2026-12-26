/*---
description: yantra es5/Promise/constructor.js
info: source=yantra license=Apache-2.0 rev=
includes: [host.js, zoo-assert.js]
flags: [noStrict, async]
---*/
var p = new Promise((resolve, reject) => {

    setTimeout(() => {
        resolve(1);
    }, 100);

});

p.then((r) => {
    assert.strictEqual(1, r);
});
;__ce.end(undefined, $DONE);
