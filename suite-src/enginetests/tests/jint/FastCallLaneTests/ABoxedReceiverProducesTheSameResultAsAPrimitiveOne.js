/*---
description: jint FastCallLaneTests::ABoxedReceiverProducesTheSameResultAsAPrimitiveOne
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
function take(s) { return s.charCodeAt(1) + "|" + s.charAt(1) + "|" + s.substring(0, 2); }
checkEval(take("abc") === take(new String("abc")), "true");

;__ce.end(undefined);
