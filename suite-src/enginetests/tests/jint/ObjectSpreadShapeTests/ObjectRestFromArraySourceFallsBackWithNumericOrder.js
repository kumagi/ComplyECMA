/*---
description: jint ObjectSpreadShapeTests::ObjectRestFromArraySourceFallsBackWithNumericOrder
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkEval((function () {
    var { 0: first, ...rest } = ['x', 'y', 'z'];
    return JSON.stringify({ first: first, keys: Object.keys(rest), one: rest[1], two: rest[2] });
})(), "{\"first\":\"x\",\"keys\":[\"1\",\"2\"],\"one\":\"y\",\"two\":\"z\"}");

;__ce.end(undefined);
