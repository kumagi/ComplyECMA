/*---
description: njs async_try_catch_expression.js
info: source=njs license=BSD-2-Clause rev=
includes: [t262-assert.js, t262-compareArray.js]
flags: [noStrict, async]
---*/

let stages = [];

async function af() {
    try {
        await ({}).a.a();

        $DONOTEVALUATE();
    }
    catch (v) {
        stages.push('catch');
    }
    finally {
        stages.push('finally');
    }

    return "end";
};

af().then(v => {
    stages.push(v);
    assert.compareArray(stages, ['catch', 'finally', 'end']);
})
.then($DONE, $DONE)
