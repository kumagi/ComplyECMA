/*---
description: jint ObjectSpreadShapeTests::SpreadOfCustomPrototypeSourceDeclinesAndResultHasObjectPrototype
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkEval((function () {
    var proto = { inheritedKey: 'p' };
    var src = Object.create(proto);
    src.a = 1;
    src.b = 2;
    var o = { ...src };
    return JSON.stringify({
        keys: Object.keys(o),
        hasInheritedOwn: Object.prototype.hasOwnProperty.call(o, 'inheritedKey'),
        protoIsObjectProto: Object.getPrototypeOf(o) === Object.prototype,
        a: o.a, b: o.b
    });
})(), "{\"keys\":[\"a\",\"b\"],\"hasInheritedOwn\":false,\"protoIsObjectProto\":true,\"a\":1,\"b\":2}");

;__ce.end(undefined);
