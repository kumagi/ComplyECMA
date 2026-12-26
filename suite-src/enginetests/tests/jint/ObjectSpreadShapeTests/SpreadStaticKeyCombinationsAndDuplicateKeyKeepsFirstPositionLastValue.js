/*---
description: jint ObjectSpreadShapeTests::SpreadStaticKeyCombinationsAndDuplicateKeyKeepsFirstPositionLastValue
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkEval((function () {
    var src = { b: 2, c: 3 };
    var before = { x: 1, ...src };
    var after = { ...src, x: 1 };
    // CreateDataProperty on an existing shape key overwrites in place: last value wins,
    // first-occurrence position kept.
    var dup = { a: 1, ...{ a: 2 } };
    return JSON.stringify({
        before: Object.keys(before),
        after: Object.keys(after),
        dupKeys: Object.keys(dup),
        dupValue: dup.a
    });
})(), "{\"before\":[\"x\",\"b\",\"c\"],\"after\":[\"b\",\"c\",\"x\"],\"dupKeys\":[\"a\"],\"dupValue\":2}");

;__ce.end(undefined);
