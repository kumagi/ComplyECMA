/*---
description: jint EvalTests::SloppyEvalVarInjectionShadowsOuterBinding
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
var results = [];
function outer() {
    var s = 'A';
    { function mid(code) { eval(code); s += '!'; results.push(s); } }
    mid('');
    mid("var s = 'B';");
    results.push('outerS=' + s);
}
outer();
;
checkEval(results.join(','), "A!,B!,outerS=A!");

;__ce.end(undefined);
