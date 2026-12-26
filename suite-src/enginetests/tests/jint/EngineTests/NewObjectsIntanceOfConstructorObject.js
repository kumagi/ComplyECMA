/*---
description: jint EngineTests::NewObjectsIntanceOfConstructorObject
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
function assert(ok) { if (!ok) throw new Error('assert'); }
function equal(a, b) { if (JSON.stringify(a) !== JSON.stringify(b)) throw new Error('equal: ' + a + ' and ' + b); }

                var o = new Object();
                assert(o instanceof Object);
            
;checkEval('ran', "ran");

;__ce.end(undefined);
