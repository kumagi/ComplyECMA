/*---
description: jint RegExpEngineRegressionTests::FirstCharactersSeeThroughGroups
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
checkEval(/(?:abc|def|ghi)+\d*/.exec('xx-defabc12-')[0] === 'defabc12', "true");
});

testCase(1, function () {
checkEval(/(https?):\/\/([^\/\s]+)/i.exec('see HTTPS://host/x')[2] === 'host'
, "true");
});

testCase(2, function () {
checkEval(/(?:(?=b)|a)c/.exec('xbac')[0] === 'ac', "true");
});

testCase(3, function () {
checkEval(/(?:x?)+y/.exec('aay')[0] === 'y', "true");
});

testCase(4, function () {
checkEval(/(?<=a)b/.exec('cbab').index === 3, "true");
});

testCase(5, function () {
checkEval(/(a)\1|z/.exec('qaa')[0] === 'aa', "true");
});

;__ce.end(undefined);
