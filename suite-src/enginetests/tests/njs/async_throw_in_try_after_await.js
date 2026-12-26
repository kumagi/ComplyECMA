/*---
description: njs async_throw_in_try_after_await.js
info: source=njs license=BSD-2-Clause rev=
includes: [t262-assert.js]
flags: [noStrict, async]
---*/

function pr(x) {
    return new Promise(resolve => {resolve(x)});
}

async function add(x) {
    try {
        const a = await pr(x);
        throw 'Oops';
        return a + b;

    } catch (e) {
        return `catch: ${e.toString()}`;
    }
}

add(50)
.then(
    v => assert.sameValue(v, 'catch: Oops'),
    v => $DONOTEVALUATE(),
).then($DONE, $DONE);
