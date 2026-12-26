/*---
description: jint ObjectSpreadShapeTests::SpreadOfOwnProtoDataPropertyCreatesOwnKeyWithoutChangingPrototype
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkEval((function () {
    var p = { marker: 'proto' };
    var src = { ['__proto__']: p };
    var o = { ...src };
    return JSON.stringify({
        ownProto: Object.prototype.hasOwnProperty.call(o, '__proto__'),
        protoUnchanged: Object.getPrototypeOf(o) === Object.prototype,
        value: o['__proto__'] === p
    });
})(), "{\"ownProto\":true,\"protoUnchanged\":true,\"value\":true}");

;__ce.end(undefined);
