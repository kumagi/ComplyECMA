/*---
description: jint EvalTests::NestedSelfEvalKeepsActivationsSeparate
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
var results = [];
var depth = 0;
var src = "var x = 'a'; x += 'b'; if (depth++ < 3) { eval(src); } results.push(x);";
eval(src);
;
checkEval(results.join(','), "ab,ab,ab,ab");

;__ce.end(undefined);
