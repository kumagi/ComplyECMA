/*---
description: yantra es6/Syntax/generators/all.delegate.js
info: source=yantra license=Apache-2.0 rev=
includes: [host.js, zoo-assert.js]
flags: [noStrict]
---*/
function* g1() {
    yield 1;
    yield* g2();
    yield 5;
}

function* g2() {
    yield 2;
    yield 3;
    yield 4;
}

const a1 = Array.from(g1());
assert.strictEqual("1,2,3,4,5", a1.join(","));
;__ce.end(undefined);
