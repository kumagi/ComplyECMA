/*---
description: njs async_add.js
info: source=njs license=BSD-2-Clause rev=
includes: [t262-assert.js]
flags: [noStrict, async]
---*/

async function af(x) {
    const y = await new Promise(resolve => {resolve(x + 10)});

    return x + y;
}

af(50).then(v => {
    assert.sameValue(v, 110);
})
.then($DONE, $DONE);
