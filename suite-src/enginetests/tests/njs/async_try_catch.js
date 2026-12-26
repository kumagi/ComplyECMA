/*---
description: njs async_try_catch.js
info: source=njs license=BSD-2-Clause rev=
includes: [t262-assert.js, t262-compareArray.js]
flags: [noStrict, async]
---*/

let stages = [];

async function af() {
    try {
        await new Promise(function(resolve, reject) {
            reject("reject");
        });

        $DONOTEVALUATE();
    }
    catch (v) {
        stages.push(v);
    }
    finally {
        stages.push('finally');
    }

    return "end";
};

af().then(v => {
    stages.push(v);
    assert.compareArray(stages, ['reject', 'finally', 'end']);
})
.then($DONE, $DONE)
