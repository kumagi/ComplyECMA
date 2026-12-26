/*---
description: jint ObjectSpreadShapeTests::AssignInvokesInheritedProtoSetterWithoutOwnKey
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkEval((function () {
    var p = { marker: 'proto' };
    var src = { ['__proto__']: p };
    var srcOwn = Object.prototype.hasOwnProperty.call(src, '__proto__');
    var o = Object.assign({}, src);
    return JSON.stringify({
        srcOwn: srcOwn,
        protoOk: Object.getPrototypeOf(o) === p,
        ownProto: Object.prototype.hasOwnProperty.call(o, '__proto__'),
        marker: o.marker,
        keys: Object.keys(o)
    });
})(), "{\"srcOwn\":true,\"protoOk\":true,\"ownProto\":false,\"marker\":\"proto\",\"keys\":[]}");

;__ce.end(undefined);
