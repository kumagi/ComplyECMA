/*---
description: njs async_blank.js
info: source=njs license=BSD-2-Clause rev=
includes: [t262-assert.js]
flags: [noStrict, async]
---*/

async function af(x) {
    return x;
}

af(12345).then(v => {
    assert.sameValue(v, 12345)
})
.then($DONE, $DONE);
