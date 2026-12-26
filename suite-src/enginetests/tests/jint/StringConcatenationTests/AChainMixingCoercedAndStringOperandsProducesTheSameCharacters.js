/*---
description: jint StringConcatenationTests::AChainMixingCoercedAndStringOperandsProducesTheSameCharacters
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
var y = 2007, m = 11, d = 29;
;
checkEval(y + '-' + m, "2007-11");
});

testCase(1, function () {
var y = 2007, m = 11, d = 29;
;
checkEval('[' + y + ']' + m, "[2007]11");
});

testCase(2, function () {
var y = 2007, m = 11, d = 29;
;
checkEval(y + '-' + m + '-' + d, "2007-11-29");
});

testCase(3, function () {
var y = 2007, m = 11, d = 29;
;
checkEval(y + '-' + m + '-' + d + ' ' + y + ':' + m + ':' + d, "2007-11-29 2007:11:29");
});

testCase(4, function () {
var y = 2007, m = 11, d = 29;
;
checkEval('' + y + m + d, "20071129");
});

testCase(6, function () {
var y = 2007, m = 11, d = 29;
;
checkEval(y + '-' + m + '-' + d + '!', "2007-11-29!");
});

;__ce.end(undefined);
