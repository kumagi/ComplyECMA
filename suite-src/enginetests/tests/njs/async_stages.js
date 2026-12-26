/*---
description: njs async_stages.js
info: source=njs license=BSD-2-Clause rev=
includes: [t262-assert.js, t262-compareArray.js]
flags: [noStrict, async]
---*/

function pr(x) {
    return new Promise(resolve => {resolve(x)})
    .then(v => v).then(v => v);
}

let stage = [];

async function f() {
    let sum = 0;

    stage.push(2);

    const a1 = await pr(10);

    stage.push(4);

    const a2 = await pr(20);

    stage.push(5);

    return a1 + a2;
}

stage.push(1);

f().then(v => {
    stage.push(v);
    assert.compareArray(stage, [1, 2, 3, 4, 5, 30]);
}).then($DONE, $DONE);

stage.push(3);
