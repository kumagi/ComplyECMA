/*---
description: jint StringConcatReceiverTests::ConcatOnAnArrayElementReceiver
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
var a = ['a']; a[0] += 'b'; a[0] += 'c'; a[0].concat('!')
;
var a = ['a']; a[0] += 'b'; a[0] += 'c'; a[0].concat('!'); checkEval(a[0], "abc");

;__ce.end(undefined);
