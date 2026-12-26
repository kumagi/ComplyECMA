/*---
description: jint EqualityLaneTests::EqualityLaneWorksInValuePositions
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkEval((function () {
    var a = 2, b = 2, c = 3;
    var r1 = (a === b), r2 = (a !== c), r3 = (a == b), r4 = (a != c);
    return r1 && r2 && r3 && r4;
})(), "true");

;__ce.end(undefined);
