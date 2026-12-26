/*---
description: jint ObjectSpreadShapeTests::ObjectRestNestedPatternAndMemberExpressionTarget
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkEval((function () {
    var { x: { y, ...inner }, ...outer } = { x: { y: 1, z: 2, w: 3 }, q: 4 };
    var a;
    var target = {};
    ({ a, ...target.rest } = { a: 1, b: 2, c: 3 });
    return JSON.stringify({
        inner: Object.keys(inner),
        outer: Object.keys(outer),
        z: inner.z,
        q: outer.q,
        member: Object.keys(target.rest),
        memberB: target.rest.b
    });
})(), "{\"inner\":[\"z\",\"w\"],\"outer\":[\"q\"],\"z\":2,\"q\":4,\"member\":[\"b\",\"c\"],\"memberB\":2}");

;__ce.end(undefined);
