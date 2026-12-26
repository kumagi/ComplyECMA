/*---
description: jint RegExpEngineRegressionTests::AGreedyRunGivesCharactersBackOneAtATime
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
/a.*a/.exec('xabcabcx')[0]
;
checkEval(/^(\w*)(\w)$/.exec('abc').slice(1).join(), "ab,c");
checkEval(/(\d{2,4})(\d)/.exec('123456').slice(1).join(), "1234,5");
checkEval(/.*\uD83D\uDE00/u.exec('a\u{1F600}b\u{1F600}c')[0], "a\ud83d\ude00b\ud83d\ude00");
checkEval(/x[\s\S]*?y/.exec('x1y2y')[0], "x1y");

;__ce.end(undefined);
