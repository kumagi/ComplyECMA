/*---
description: jint EvalTests::ReentrantSameSourceEvalKeepsCallLocalsSeparate
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
var n = 0;
var results = [];
var src = 'var local = n; n = n + 1; if (n < 3) { run(); } results.push(local);';
function run() { eval(src); }
;
run();
;
checkEval(results.join(','), "2,1,0");
n = 0; results = []; run();
;
checkEval(results.join(','), "2,1,0");

;__ce.end(undefined);
