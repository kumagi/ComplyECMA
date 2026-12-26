/*---
description: jint RegExpFusedReplaceBufferTests::AReplacerThatThrowsLeavesTheNextReplaceWorking
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
'aaa'.replace(/(a)/g, '[$1]')
;
checkEval(evalText("try { 'aaa'.replace(/(a)/g, function() { throw new RangeError('x'); }); 'no error' } catch (e) { e.name }"), "RangeError");
});

testCase(1, function () {
'aaa'.replace(/(a)/g, '[$1]')
;
checkEval('aaa'.replace(/(a)/g, function(m, g, i) { return g + i; }), "a0a1a2");
});

;__ce.end(undefined);
