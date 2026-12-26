/*---
description: jint ObjectSpreadShapeTests::SpreadBeyondInlineCapacityKeepsLayout
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkEval((function () {
    var src = { a: 1, b: 2, c: 3, d: 4, e: 5, f: 6 };
    var o = { ...src };
    return Object.keys(o).join() + '|' + Object.values(o).join();
})(), "a,b,c,d,e,f|1,2,3,4,5,6");

;__ce.end(undefined);
