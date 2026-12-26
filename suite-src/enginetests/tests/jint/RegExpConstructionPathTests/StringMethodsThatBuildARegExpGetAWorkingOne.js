/*---
description: jint RegExpConstructionPathTests::StringMethodsThatBuildARegExpGetAWorkingOne
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
checkEval('a.b'.match('.')[0], "a");
});

testCase(1, function () {
checkEval('a1b2'.match('\\d')[0], "1");
});

testCase(2, function () {
checkEval('ab12'.search('\\d'), "2");
});

testCase(3, function () {
checkEval('a1b2'.matchAll('\\d').next().value[0], "1");
});

testCase(4, function () {
checkEval('a,b,c'.split(/,/).join('|'), "a|b|c");
});

testCase(5, function () {
checkEval('a,b,c'.split(new (class extends RegExp {})(',')).join('|'), "a|b|c");
});

testCase(6, function () {
checkEval('a1b2'.replace(/\d/g, '#'), "a#b#");
});

testCase(7, function () {
checkEval('a1b2'.replaceAll(/\d/g, '#'), "a#b#");
});

;__ce.end(undefined);
