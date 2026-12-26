/*---
description: jint RegExpConstructionPathTests::AThrowingPatternConversionAbandonsTheAllocation
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
try { new RegExp({ toString() { throw new RangeError('boom'); } }); 'no error' } catch (e) { e.constructor === RangeError }
;
checkEval(new RegExp('a+').exec('baa')[0], "aa");

;__ce.end(undefined);
