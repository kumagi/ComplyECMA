/*---
description: jint ArrayTests::JoinOfAPackedArrayIgnoresPrototypePollution
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
var funky = { toString: function () { Object.prototype[3] = 'fnord'; return 'funky'; } };
checkEval([0, funky, 1, 2].join(''), "0funky12");

;__ce.end(undefined);
