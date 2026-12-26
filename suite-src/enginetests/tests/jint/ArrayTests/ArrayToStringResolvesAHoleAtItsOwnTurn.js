/*---
description: jint ArrayTests::ArrayToStringResolvesAHoleAtItsOwnTurn
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
var funky = { toString: function () { Object.prototype[3] = 'fnord'; return 'funky'; } };
checkEval([0, funky, , ,].toString(), "0,funky,,fnord");

;__ce.end(undefined);
