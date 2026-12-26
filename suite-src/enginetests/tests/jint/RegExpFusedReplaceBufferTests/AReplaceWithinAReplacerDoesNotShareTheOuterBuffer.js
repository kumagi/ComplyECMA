/*---
description: jint RegExpFusedReplaceBufferTests::AReplaceWithinAReplacerDoesNotShareTheOuterBuffer
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkEval('abcabc'.replace(/(a)(b)(c)/g, function(m, a, b, c) { return 'xyzxyz'.replace(/(x)(y)(z)/g, '$3$2$1') + a + b + c; }), "zyxzyxabczyxzyxabc");

;__ce.end(undefined);
