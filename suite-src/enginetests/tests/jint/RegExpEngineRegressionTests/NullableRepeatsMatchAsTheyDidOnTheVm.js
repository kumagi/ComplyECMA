/*---
description: jint RegExpEngineRegressionTests::NullableRepeatsMatchAsTheyDidOnTheVm
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
checkEval(JSON.stringify('a , b,c ,d, e'.split(/\s*,\s*/)), "[\"a\",\"b\",\"c\",\"d\",\"e\"]");
});

testCase(1, function () {
checkEval('x  ,  y'.match(/\s*,\s*/)[0], "  ,  ");
});

testCase(2, function () {
checkEval(String('x y, z'.match(/\s*,\s*/).index), "3");
});

testCase(3, function () {
checkEval(String((function () { var re = /\s*,/g; re.lastIndex = 2; return re.exec('a , b ,c').index; })()), "2");
});

testCase(4, function () {
checkEval(String(/\s*,\s*/y.exec('a ,b')), "null");
});

testCase(5, function () {
checkEval((function () { var re = /\s*,\s*/y; re.lastIndex = 1; return re.exec('a ,b')[0]; })(), " ,");
});

testCase(6, function () {
checkEval(/[a-c]*d/.exec('xxabcabdz')[0], "abcabd");
});

testCase(7, function () {
checkEval(/x?y/.exec('aaxyz')[0], "xy");
});

testCase(8, function () {
checkEval(String(/^\s*$/.test(' x ')), "false");
});

;__ce.end(undefined);
