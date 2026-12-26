/*---
description: jint RegExpConstructionPathTests::ALiteralEvaluatedRepeatedlyYieldsDistinctObjectsOfTheSamePattern
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
function f() { return /ab+/g; }
;
checkEval(f() !== f(), "true");
checkEval(f().exec('xabbb')[0], "abbb");
var a = f(); a.compile('c+', 'i');
;
checkEval(a.source, "c+");
checkEval(f().source, "ab+");
checkEval(f().test('xabbb'), "true");

;__ce.end(undefined);
