/*---
description: jint EngineTests::JsonParserShouldParseNegativeNumber
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
function assert(ok) { if (!ok) throw new Error('assert'); }
function equal(a, b) { if (JSON.stringify(a) !== JSON.stringify(b)) throw new Error('equal: ' + a + ' and ' + b); }

                var a = JSON.parse('{ "x":-1 }');
                assert(a.x === -1);

                var b = JSON.parse('{ "x": -1 }');
                assert(b.x === -1);
            
;checkEval('ran', "ran");

;__ce.end(undefined);
