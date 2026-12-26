/*---
description: njs async_recursive_last.js
info: source=njs license=BSD-2-Clause rev=
includes: [t262-assert.js, t262-compareArray.js]
flags: [noStrict, async]
---*/

let stages = [];

async function f(v) {
    if (v == 3) {
        return;
    }

    stages.push(`f>${v}`);

    f(v + 1);

    stages.push(`f<${v}`);

    await "X";
}

f(0)
.then(v => {
    assert.compareArray(stages, ['f>0', 'f>1', 'f>2', 'f<2', 'f<1', 'f<0']);
})
.then($DONE, $DONE);
