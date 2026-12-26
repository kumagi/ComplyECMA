/*---
description: jint ObjectSpreadShapeTests::SpreadCloneHasIndependentSlotStorageInlineAndOverflow
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkEval((function () {
    var src = { a: 1, b: 2, c: 3, d: 4, e: 5, f: 6, nested: { v: 1 } };
    var t = { ...src };
    t.a = 99;   // inline slot
    t.f = 88;   // overflow slot
    t.nested.v = 42; // shallow: mutates the shared referent
    return JSON.stringify({
        srcA: src.a, srcF: src.f, tA: t.a, tF: t.f,
        sharedNested: src.nested.v, sameNestedRef: src.nested === t.nested
    });
})(), "{\"srcA\":1,\"srcF\":6,\"tA\":99,\"tF\":88,\"sharedNested\":42,\"sameNestedRef\":true}");

;__ce.end(undefined);
