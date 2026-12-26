/*---
description: njs async_throw_catch_async.js
info: source=njs license=BSD-2-Clause rev=
includes: [t262-assert.js]
flags: [noStrict, async]
---*/

function pr(x) {
    return new Promise(resolve => {resolve(x)});
}

async function add(x) {
    const a = await pr(x);

    throw a + 1;

    const b = await pr(x + 10);

    return a + b;
}

add(50)
.then(v => $DONOTEVALUATE())
.catch(v => {
    assert.sameValue(v, 51);
})
.then($DONE, $DONE);
