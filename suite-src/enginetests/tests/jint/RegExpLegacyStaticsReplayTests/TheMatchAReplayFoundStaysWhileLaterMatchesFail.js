/*---
description: jint RegExpLegacyStaticsReplayTests::TheMatchAReplayFoundStaysWhileLaterMatchesFail
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
/(b)(c)?/.test('abc')
;
checkEval([RegExp.$1, RegExp.$2, RegExp.lastParen, RegExp.leftContext, RegExp.rightContext].join(), "b,c,c,a,");
/(q)/.test('abc'); checkEval([RegExp.$1, RegExp.$2, RegExp.lastParen, RegExp.lastMatch].join(), "b,c,c,bc");

;__ce.end(undefined);
