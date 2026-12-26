/*---
description: jint StringTests::TemplateLiteralsWithArrays
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
var a = [1,2,'three',true];
;
checkEval('test ' + a, "test 1,2,three,true");
checkEval(`test ${a}`, "test 1,2,three,true");

;__ce.end(undefined);
