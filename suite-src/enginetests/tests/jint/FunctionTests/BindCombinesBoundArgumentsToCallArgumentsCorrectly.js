/*---
description: jint FunctionTests::BindCombinesBoundArgumentsToCallArgumentsCorrectly
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
var testFunc = function (a, b, c) { return a + ', ' + b + ', ' + c + ', ' + JSON.stringify(arguments); }
;
checkEval(testFunc('a', 1, 'a'), "a, 1, a, {\"0\":\"a\",\"1\":1,\"2\":\"a\"}");
checkEval(testFunc.bind('anything')('a', 1, 'a'), "a, 1, a, {\"0\":\"a\",\"1\":1,\"2\":\"a\"}");

;__ce.end(undefined);
