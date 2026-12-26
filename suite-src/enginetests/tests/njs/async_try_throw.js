/*---
description: njs async_try_throw.js
info: source=njs license=BSD-2-Clause rev=
includes: [t262-assert.js, t262-compareArray.js]
flags: [noStrict, async]
---*/

let stages = [];

async function af() {
    try {
        throw "try";

        $DONOTEVALUATE();
    }
    finally {
        stages.push("finally");
    }

    return "shouldn't happen: end";
};

af()
.then(v => $DONOTEVALUATE())
.catch(v => {
    stages.push(v);
    assert.compareArray(stages, ['finally', 'try']);
})
.then($DONE, $DONE)
