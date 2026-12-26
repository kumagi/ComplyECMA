/*---
description: njs async_bind.js
info: source=njs license=BSD-2-Clause rev=
includes: [t262-assert.js, t262-compareArray.js]
flags: [noStrict, async]
---*/

async function f(a1, a2, a3) {
    var v = await a1;
    return [a1, a2, a3];
}

f.bind(null,1,2)('a')
.then(v => assert.compareArray(v, [1, 2, 'a']))
.then($DONE, $DONE);
