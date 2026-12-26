/*---
description: jint RegExpFusedReplaceBufferTests::ARepeatedReplaceThatFindsNothingKeepsTheBuffer
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
'xaby'.replace(/(a)b/g, 'b$1')
;
checkEval('xyz'.replace(/(a)b/g, 'b$1'), "xyz");

;__ce.end(undefined);
