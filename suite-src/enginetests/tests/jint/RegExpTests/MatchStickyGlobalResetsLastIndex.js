/*---
description: jint RegExpTests::MatchStickyGlobalResetsLastIndex
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
var r = /a/gy; r.lastIndex = 2; checkEval(JSON.stringify(['aaa'.match(r), r.lastIndex]), "[[\"a\",\"a\",\"a\"],0]");

;__ce.end(undefined);
