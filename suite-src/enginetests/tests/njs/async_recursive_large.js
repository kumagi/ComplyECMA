/*---
description: njs async_recursive_large.js
info: source=njs license=BSD-2-Clause rev=
includes: [t262-assert.js, t262-compareArray.js]
flags: [noStrict, async]
---*/

let stages = [];

async function f(v) {
    if (v == 1000) {
        return;
    }

    stages.push(`f>${v}`);

    await "X";

    await f(v + 1);

    stages.push(`f<${v}`);
}

f(0)
.then(v => {
    assert.sameValue(stages.length, 2000);
})
.then($DONE, $DONE);
