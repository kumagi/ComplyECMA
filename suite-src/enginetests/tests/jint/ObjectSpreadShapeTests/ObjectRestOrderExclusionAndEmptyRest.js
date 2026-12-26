/*---
description: jint ObjectSpreadShapeTests::ObjectRestOrderExclusionAndEmptyRest
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkEval((function () {
    var { a, ...rest } = { a: 1, b: 2, c: 3 };
    var { x, ...empty } = { x: 1 };
    return JSON.stringify({
        keys: Object.keys(rest),
        b: rest.b,
        c: rest.c,
        hasA: 'a' in rest,
        emptyKeys: Object.keys(empty),
        emptyIsObject: typeof empty === 'object'
    });
})(), "{\"keys\":[\"b\",\"c\"],\"b\":2,\"c\":3,\"hasA\":false,\"emptyKeys\":[],\"emptyIsObject\":true}");

;__ce.end(undefined);
