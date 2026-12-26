/*---
description: jint EngineTests::EvalFunctionWithTargetNewParse
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
function assert(ok) { if (!ok) throw new Error('assert'); }
function equal(a, b) { if (JSON.stringify(a) !== JSON.stringify(b)) throw new Error('equal: ' + a + ' and ' + b); }

                const code = `function MyClass() {
                   if (!new.target) throw new Error('Use MyClass as constructor!');
                }`;
                eval(code);
                const code2 = `var x = function () {
                   if (!new.target) throw new Error('Use as constructor!');
                }`;
                eval(code2);
            
;checkEval('ran', "ran");

;__ce.end(undefined);
