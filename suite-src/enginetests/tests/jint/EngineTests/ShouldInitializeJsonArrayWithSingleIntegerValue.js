/*---
description: jint EngineTests::ShouldInitializeJsonArrayWithSingleIntegerValue
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
function assert(ok) { if (!ok) throw new Error('assert'); }
function equal(a, b) { if (JSON.stringify(a) !== JSON.stringify(b)) throw new Error('equal: ' + a + ' and ' + b); }

                var a = JSON.parse('[3]');
                assert(a.length === 1);
                assert(a[0] === 3);
            
;checkEval('ran', "ran");

;__ce.end(undefined);
