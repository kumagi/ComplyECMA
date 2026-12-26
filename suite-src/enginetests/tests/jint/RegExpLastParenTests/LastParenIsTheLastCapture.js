/*---
description: jint RegExpLastParenTests::LastParenIsTheLastCapture
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
/(a)(b)?/.exec('xa'); checkEval(RegExp.lastParen === RegExp['$+'], "true");

;__ce.end(undefined);
