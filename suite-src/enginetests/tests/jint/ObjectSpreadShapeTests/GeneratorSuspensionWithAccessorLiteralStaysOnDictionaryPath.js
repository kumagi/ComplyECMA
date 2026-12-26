/*---
description: jint ObjectSpreadShapeTests::GeneratorSuspensionWithAccessorLiteralStaysOnDictionaryPath
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkEval((function () {
    function* g() {
        return { ...{ x: 1 }, get y() { return this.x + 1; }, z: yield 'p' };
    }
    var it = g();
    it.next();
    var res = it.next(9).value;
    return JSON.stringify({ keys: Object.keys(res), x: res.x, y: res.y, z: res.z });
})(), "{\"keys\":[\"x\",\"y\",\"z\"],\"x\":1,\"y\":2,\"z\":9}");

;__ce.end(undefined);
