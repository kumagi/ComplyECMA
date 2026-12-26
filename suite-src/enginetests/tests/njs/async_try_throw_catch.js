/*---
description: njs async_try_throw_catch.js
info: source=njs license=BSD-2-Clause rev=
includes: [t262-assert.js, t262-compareArray.js]
flags: [noStrict, async]
---*/

let stage = [];

async function af() {
    try {
        throw "try";

        $DONOTEVALUATE();
    }
    catch (v) {
        stage.push(v);
    }
    finally {
        stage.push("finally");
    }

    return "end";
};

af().then(v => {
    stage.push(v);
    assert.compareArray(stage, ['try', 'finally', 'end'])
}).then($DONE, $DONE);
