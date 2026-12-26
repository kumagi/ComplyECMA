/*---
description: jint ClassReEvaluationTests::SuperAndHomeObjectStayPerEvaluation
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkEval((function () {
    function make(base) {
        return class extends base { hello() { return 'sub-' + super.hello(); } };
    }
    class B1 { hello() { return 'one'; } }
    class B2 { hello() { return 'two'; } }
    const S1 = make(B1), S2 = make(B2);
    return new S1().hello() + '|' + new S2().hello();
})(), "sub-one|sub-two");

;__ce.end(undefined);
