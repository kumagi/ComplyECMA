/*---
description: yantra es6/Async/resolved.js
info: source=yantra license=Apache-2.0 rev=
includes: [host.js, zoo-assert.js]
flags: [noStrict, async]
---*/
function resolved() {
    return Promise.resolve(1);
}

async function awaiter() {
    await resolved();
    return 4;
}

awaiter().then((n) => {
    assert.strictEqual(4, n);
});
;__ce.end(undefined, $DONE);
