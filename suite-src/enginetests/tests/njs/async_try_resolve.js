/*---
description: njs async_try_resolve.js
info: source=njs license=BSD-2-Clause rev=
includes: [t262-assert.js]
flags: [noStrict, async]
---*/

async function af() {
    let key;

    try {
        key = await Promise.resolve("key");
        key += ": resolve";

    } catch (e) {
        key += ": exception";
    }

    return key;
};

af().then(v => {
    assert.sameValue(v, "key: resolve");
})
.then($DONE, $DONE);
