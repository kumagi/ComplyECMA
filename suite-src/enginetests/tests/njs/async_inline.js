/*---
description: njs async_inline.js
info: source=njs license=BSD-2-Clause rev=
includes: [t262-assert.js]
flags: [noStrict, async]
---*/

function pr(x) {
    return new Promise(resolve => {resolve(x)});
}

async function add() {
    const a = pr(20);
    const b = pr(50);
    return await a + await b;
}

add().then(v => {
    assert.sameValue(v, 70);
}).then($DONE, $DONE);
