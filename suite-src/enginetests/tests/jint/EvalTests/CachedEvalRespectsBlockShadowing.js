/*---
description: jint EvalTests::CachedEvalRespectsBlockShadowing
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
var log = [];
function h() {
    var x = 'h';
    eval("x += '!'");
    eval("x += '!'");
    { let x = 'q'; log.push(eval("x += '!'")); }
    log.push(x);
}
h();
;
checkEval(log.join(','), "q!,h!!");

;__ce.end(undefined);
