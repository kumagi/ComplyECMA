/*---
description: jint EngineTests::ShouldUseReplaceMarkers
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
function assert(ok) { if (!ok) throw new Error('assert'); }
function equal(a, b) { if (JSON.stringify(a) !== JSON.stringify(b)) throw new Error('equal: ' + a + ' and ' + b); }

                var re = /a/g;
                var str = 'abab';
                var newstr = str.replace(re, '$\'x');
                equal('babxbbxb', newstr);
            
;checkEval('ran', "ran");

;__ce.end(undefined);
