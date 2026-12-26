/*---
description: jint TypedArrayConstructorBoundsTests::MisalignedByteOffsetIsReportedBeforeTheLengthIsCoerced
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
var lengthWasCoerced = false;
var poisoned = { valueOf: function () { lengthWasCoerced = true; throw new Error('length'); } };
var name;
try { new Int32Array(new ArrayBuffer(8), 1, poisoned); name = 'did not throw'; }
catch (e) { name = e.constructor.name; }
checkEval(name + ' ' + lengthWasCoerced, "RangeError false");

;__ce.end(undefined);
