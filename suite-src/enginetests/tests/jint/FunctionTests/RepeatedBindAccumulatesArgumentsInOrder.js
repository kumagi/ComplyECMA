/*---
description: jint FunctionTests::RepeatedBindAccumulatesArgumentsInOrder
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkEval((function () {
    function f() { return Array.prototype.join.call(arguments, ','); }
    return f.bind(null, 'a').bind(null, 'b').bind(null, 'c')('d');
})(), "a,b,c,d");

;__ce.end(undefined);
