/*---
description: njs async_closure_share.js
info: source=njs license=BSD-2-Clause rev=
includes: [t262-assert.js]
flags: [noStrict, async]
---*/

async function f() {
    await 1;
    var v = 'f';

    function g() {
        v += ':g';
        return v;
    }

    function s() {
        v += ':s';
        return v;
    }

    return [g, s];
}

f().then(pair => {
    pair[0]();
    var v = pair[1]();
    assert.sameValue(v, 'f:g:s');
})
.then($DONE, $DONE);
