/*---
description: njs async_try_catch_call.js
info: source=njs license=BSD-2-Clause rev=
includes: [t262-assert.js, t262-compareArray.js]
flags: [noStrict, async]
---*/

let stages = [];
const fn = async () => { throw new Error('Oops') };

async function af() {
    try {
        await fn();

        $DONOTEVALUATE();
    }
    catch (v) {
        stages.push(`catch:${v}`);
    }
    finally {
        stages.push('finally');
    }

    return "end";
};

af().then(v => {
    stages.push(v);
    assert.compareArray(stages, ['catch:Error: Oops', 'finally', 'end']);
})
.then($DONE, $DONE)
