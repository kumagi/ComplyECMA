/*---
description: jint StringConcatReceiverTests::ConcatOnANonStringReceiverIsUnaffected
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
String.prototype.concat.call(12, '3')
;
checkEval(String.prototype.concat.call(true, '!'), "true!");

;__ce.end(undefined);
