/*---
description: njs async_try_finally.js
info: source=njs license=BSD-2-Clause rev=
includes: [t262-assert.js]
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
    finally {
        await new Promise(function(resolve, reject) {
            reject("finally reject");
        });

        $DONOTEVALUATE();
    }

    return "shouldn't happen: end";
};

af()
.then(v => $DONOTEVALUATE())
.catch(v => {
    assert.sameValue(v, "finally reject");
})
.then($DONE, $DONE);
