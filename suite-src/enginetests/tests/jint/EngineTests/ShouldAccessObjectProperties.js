/*---
description: jint EngineTests::ShouldAccessObjectProperties
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
function assert(ok) { if (!ok) throw new Error('assert'); }
function equal(a, b) { if (JSON.stringify(a) !== JSON.stringify(b)) throw new Error('equal: ' + a + ' and ' + b); }

                var o = {};
                o.Foo = 'bar';
                o.Baz = 42;
                o.Blah = o.Foo + o.Baz;
                assert(o.Blah == 'bar42');
            
;checkEval('ran', "ran");

;__ce.end(undefined);
