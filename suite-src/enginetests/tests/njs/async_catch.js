/*---
description: njs async_catch.js
info: source=njs license=BSD-2-Clause rev=
includes: [t262-assert.js]
flags: [noStrict, async]
---*/

async function add(x) {
    return await new Promise((resolve, reject) => {reject(x)}).catch(v => v + 1);
}

add(50).then(v => {
    assert.sameValue(v, 51);
})
.then($DONE, $DONE);
