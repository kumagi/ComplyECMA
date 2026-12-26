/*---
description: jint StringConcatReceiverTests::ConcatOnAFlatReceiverIsUnaffected
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
'ab'.concat('c')
;
checkEval('ab'.concat('c', 'd'), "abcd");
checkEval('ab'.concat(), "ab");
var s = 'ab'; s.concat('c'); checkEval(s, "ab");

;__ce.end(undefined);
