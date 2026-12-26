/*---
description: jint FastCallLaneTests::AWrongBrandReceiverStillThrowsTypeError
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
let message = "";
try { Date.prototype.getUTCFullYear.call({}); }
catch (e) { message = e.constructor.name; }
checkEval(message, "TypeError");

;__ce.end(undefined);
