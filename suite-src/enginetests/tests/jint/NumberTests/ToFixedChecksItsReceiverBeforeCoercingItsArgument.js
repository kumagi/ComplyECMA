/*---
description: jint NumberTests::ToFixedChecksItsReceiverBeforeCoercingItsArgument
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
var argumentWasCoerced = false;
var poisoned = { valueOf: function () { argumentWasCoerced = true; throw new Error('argument'); } };
var message;
try { Number.prototype.toFixed.call(null, poisoned); message = 'did not throw'; }
catch (e) { message = e.constructor.name; }
checkEval(message + ' ' + argumentWasCoerced, "TypeError false");

;__ce.end(undefined);
