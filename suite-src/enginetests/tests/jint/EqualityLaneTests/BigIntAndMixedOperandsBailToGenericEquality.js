/*---
description: jint EqualityLaneTests::BigIntAndMixedOperandsBailToGenericEquality
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkEval((function () {
    var big = 1n, other = 1n, num = 1, str = '1', undef;
    return [
        big === other, big !== other, big == num, big === num,
        str == num, str === num,
        undef == null, undef === null
    ].join(',');
})(), "true,false,true,false,true,false,true,false");

;__ce.end(undefined);
