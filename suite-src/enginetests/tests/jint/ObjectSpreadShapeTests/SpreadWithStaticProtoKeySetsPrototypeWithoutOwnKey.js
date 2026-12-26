/*---
description: jint ObjectSpreadShapeTests::SpreadWithStaticProtoKeySetsPrototypeWithoutOwnKey
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkEval((function () {
    var p = { inherited: 'yes' };
    var o = { ...{ a: 1 }, __proto__: p };
    return JSON.stringify({
        keys: Object.keys(o),
        protoOk: Object.getPrototypeOf(o) === p,
        ownProto: Object.prototype.hasOwnProperty.call(o, '__proto__'),
        inherited: o.inherited
    });
})(), "{\"keys\":[\"a\"],\"protoOk\":true,\"ownProto\":false,\"inherited\":\"yes\"}");

;__ce.end(undefined);
