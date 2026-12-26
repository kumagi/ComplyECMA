/*---
description: jint EngineTests::DateCtorShouldAcceptDate
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
function assert(ok) { if (!ok) throw new Error('assert'); }
function equal(a, b) { if (JSON.stringify(a) !== JSON.stringify(b)) throw new Error('equal: ' + a + ' and ' + b); }

                var a = new Date();
                var b = new Date(a);
                assert(String(a) === String(b));
            
;checkEval('ran', "ran");

;__ce.end(undefined);
