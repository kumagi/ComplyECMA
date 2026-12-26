/*---
description: jint JsonTests::CanParseNestedArrays
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
var a = JSON.parse('[[1,2,3],[4,5,[6,7,[8]]],9]');
checkEval(JSON.stringify(a) === '[[1,2,3],[4,5,[6,7,[8]]],9]', "true");

;__ce.end(undefined);
