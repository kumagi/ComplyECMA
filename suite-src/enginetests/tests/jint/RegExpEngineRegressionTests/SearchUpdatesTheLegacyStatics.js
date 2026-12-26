/*---
description: jint RegExpEngineRegressionTests::SearchUpdatesTheLegacyStatics
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
'zzq'.match(/(z)/); 'xaby'.search(/(a)(b)/); checkEval(RegExp.$1 + RegExp.$2 + '|' + RegExp.lastMatch, "ab|ab");
});

testCase(1, function () {
'zzq'.match(/(z)/); 'xaby'.search(/b/); checkEval(JSON.stringify(RegExp.$1) + '|' + RegExp.lastMatch + '|' + RegExp.leftContext, "\"\"|b|xa");
});

testCase(2, function () {
'zzq'.match(/(z)/); 'xaby'.search(/nope/); checkEval(RegExp.$1, "z");
});

;__ce.end(undefined);
