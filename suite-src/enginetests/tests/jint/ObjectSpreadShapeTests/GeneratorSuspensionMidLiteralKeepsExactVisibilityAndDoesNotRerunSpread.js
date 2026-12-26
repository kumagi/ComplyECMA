/*---
description: jint ObjectSpreadShapeTests::GeneratorSuspensionMidLiteralKeepsExactVisibilityAndDoesNotRerunSpread
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkEval((function () {
    var src = { a: 1 };
    function* g() {
        return { ...src, b: yield 'suspended', c: 3 };
    }
    var it = g();
    var first = it.next().value;
    src.late = 'nope'; // mutated while suspended — must not be re-copied
    var res = it.next(2).value;
    return JSON.stringify({
        first: first,
        keys: Object.keys(res),
        a: res.a, b: res.b, c: res.c,
        late: 'late' in res
    });
})(), "{\"first\":\"suspended\",\"keys\":[\"a\",\"b\",\"c\"],\"a\":1,\"b\":2,\"c\":3,\"late\":false}");

;__ce.end(undefined);
