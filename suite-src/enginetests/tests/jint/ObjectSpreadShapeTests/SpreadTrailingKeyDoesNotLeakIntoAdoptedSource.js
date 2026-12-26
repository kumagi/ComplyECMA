/*---
description: jint ObjectSpreadShapeTests::SpreadTrailingKeyDoesNotLeakIntoAdoptedSource
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkEval((function () {
    var src = { a: 1, b: 2 };
    var o = { ...src, c: 3 };
    return JSON.stringify({
        cloneKeys: Object.keys(o),
        srcKeys: Object.keys(src),
        srcHasC: Object.prototype.hasOwnProperty.call(src, 'c')
    });
})(), "{\"cloneKeys\":[\"a\",\"b\",\"c\"],\"srcKeys\":[\"a\",\"b\"],\"srcHasC\":false}");

;__ce.end(undefined);
