/*---
description: jint RegExpEngineRegressionTests::StringPrefiltersFindEveryMatch
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
checkEval(/agggtaaa|tttaccct/i.exec('xxAgGgTaAaxx').index === 2, "true");
});

testCase(1, function () {
checkEval('xCgggtaaaxTTTACCCgx'.match(/[cgt]gggtaaa|tttaccc[acg]/ig).join() === 'Cgggtaaa,TTTACCCg', "true");
});

testCase(2, function () {
checkEval('GGGTAAAc'.match(/[cgt]gggtaaa|tttaccc[acg]/ig) === null, "true");
});

testCase(3, function () {
checkEval(/kk/iu.test('KK'), "true");
});

testCase(4, function () {
checkEval(/ss/iu.test('ſs'), "true");
});

testCase(5, function () {
checkEval(/kk/i.test('KK'), "false");
});

testCase(6, function () {
checkEval(/(?:ab|cd)\b/i.exec('xx CD yy').index === 3, "true");
});

;__ce.end(undefined);
