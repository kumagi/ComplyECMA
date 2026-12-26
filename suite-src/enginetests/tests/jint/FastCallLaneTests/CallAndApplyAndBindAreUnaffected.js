/*---
description: jint FastCallLaneTests::CallAndApplyAndBindAreUnaffected
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
const cc = String.prototype.charCodeAt;
const bound = cc.bind("abc");
checkEval(cc.call("abc", 0) + "," + cc.apply("abc", [1]) + "," + bound(2), "97,98,99");

;__ce.end(undefined);
