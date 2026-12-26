/*---
description: jint StringTests::SliceCoercesEndEvenWhenStartIsInfinite
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
var seen = false;
var end = { valueOf: function () { seen = true; return 3; } };
checkEval('abcdef'.slice(Infinity, end) + '|' + seen, "|true");

;__ce.end(undefined);
